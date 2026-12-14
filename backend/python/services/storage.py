"""Persistent storage for contact requests.

* Primary store: SQLite (stdlib `sqlite3`), one row per accepted request.
* Audit log: append-only JSON Lines file with the same record.

Both writes are serialised with a process-wide lock; SQLite runs in WAL mode
with a busy timeout so several worker processes can share the same file.
"""

import json
import logging
import secrets
import sqlite3
import threading
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

logger = logging.getLogger("ajsystem.storage")

_SCHEMA = """
CREATE TABLE IF NOT EXISTS contact_submissions (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL,
    full_name   TEXT NOT NULL,
    company     TEXT NOT NULL,
    position    TEXT NOT NULL DEFAULT '',
    email       TEXT NOT NULL,
    phone       TEXT NOT NULL,
    service     TEXT NOT NULL,
    message     TEXT NOT NULL,
    consent     INTEGER NOT NULL,
    consent_at  TEXT NOT NULL,
    elapsed_ms  INTEGER NOT NULL,
    page        TEXT NOT NULL DEFAULT '',
    ip_hash     TEXT NOT NULL,
    user_agent  TEXT NOT NULL DEFAULT '',
    origin      TEXT NOT NULL DEFAULT '',
    status      TEXT NOT NULL DEFAULT 'nuevo'
);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions (created_at);
"""

_COLUMNS = (
    "id",
    "created_at",
    "full_name",
    "company",
    "position",
    "email",
    "phone",
    "service",
    "message",
    "consent",
    "consent_at",
    "elapsed_ms",
    "page",
    "ip_hash",
    "user_agent",
    "origin",
    "status",
)


def new_reference(now: datetime | None = None) -> str:
    """Human-friendly reference, e.g. `AJS-20261213-7F3A9C`."""
    now = now or datetime.now(timezone.utc)
    return f"AJS-{now:%Y%m%d}-{secrets.token_hex(3).upper()}"


class ContactStore:
    def __init__(self, db_path: Path, log_path: Path) -> None:
        self.db_path = Path(db_path)
        self.log_path = Path(log_path)
        self._lock = threading.Lock()
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self.log_path.parent.mkdir(parents=True, exist_ok=True)
        conn = self._connect()
        try:
            conn.execute("PRAGMA journal_mode=WAL")
            conn.executescript(_SCHEMA)
        finally:
            conn.close()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path, timeout=10, isolation_level=None)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA busy_timeout=10000")
        return conn

    def save(self, fields: dict[str, Any]) -> dict[str, Any]:
        """Insert a submission and append it to the audit log. Returns the stored record."""
        now = datetime.now(timezone.utc)
        created_at = now.isoformat(timespec="seconds")
        record: dict[str, Any] = {
            "created_at": created_at,
            "consent_at": created_at,
            "status": "nuevo",
            **fields,
        }
        record["consent"] = 1 if record.get("consent") else 0

        with self._lock:
            conn = self._connect()
            try:
                for _ in range(5):
                    record["id"] = new_reference(now)
                    try:
                        conn.execute(
                            f"INSERT INTO contact_submissions ({', '.join(_COLUMNS)}) "
                            f"VALUES ({', '.join('?' for _ in _COLUMNS)})",
                            [record.get(col, "") for col in _COLUMNS],
                        )
                        break
                    except sqlite3.IntegrityError:
                        continue  # reference collision: try another one
                else:  # pragma: no cover - astronomically unlikely
                    raise RuntimeError("Could not allocate a unique reference id")
            finally:
                conn.close()

            try:
                with self.log_path.open("a", encoding="utf-8") as fh:
                    audit = {col: record.get(col, "") for col in _COLUMNS}
                    audit["event"] = "contact.created"
                    fh.write(json.dumps(audit, ensure_ascii=False) + "\n")
            except OSError:
                # The row is already in SQLite; a failing audit log must not lose it.
                logger.exception("Could not append to audit log %s", self.log_path)

        record["consent"] = bool(record["consent"])
        return record

    def latest(self, limit: int = 50) -> list[dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT * FROM contact_submissions ORDER BY created_at DESC, rowid DESC LIMIT ?",
                (limit,),
            ).fetchall()
        finally:
            conn.close()
        items = []
        for row in rows:
            item = dict(row)
            item["consent"] = bool(item["consent"])
            items.append(item)
        return items

    def count(self) -> int:
        conn = self._connect()
        try:
            return int(conn.execute("SELECT COUNT(*) FROM contact_submissions").fetchone()[0])
        finally:
            conn.close()
