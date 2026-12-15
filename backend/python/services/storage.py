"""Persistent storage for contact requests.

* Primary store: SQLite (stdlib `sqlite3`), one row per accepted request.
* Audit log: append-only JSON Lines file with the same record.

Both writes are serialised with a process-wide lock; SQLite runs in WAL mode
with a busy timeout so several worker processes can share the same file.

Both files hold personal data (Ley 1581 de 2012), so they are created
owner-only: directories 0700, files 0600.
"""

import json
import logging
import os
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
    marketing_opt_in INTEGER NOT NULL DEFAULT 0,
    elapsed_ms  INTEGER NOT NULL,
    page        TEXT NOT NULL DEFAULT '',
    ip_hash     TEXT NOT NULL,
    user_agent  TEXT NOT NULL DEFAULT '',
    origin      TEXT NOT NULL DEFAULT '',
    status      TEXT NOT NULL DEFAULT 'nuevo'
);
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON contact_submissions (created_at);
"""

#: Columns added after the first release: (name, DDL). Applied with ALTER TABLE
#: on start-up so existing databases keep working.
_MIGRATIONS = (("marketing_opt_in", "INTEGER NOT NULL DEFAULT 0"),)

_BOOL_COLUMNS = ("consent", "marketing_opt_in")

_DIR_MODE = 0o700
_FILE_MODE = 0o600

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
    "marketing_opt_in",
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


def _touch_private(path: Path) -> None:
    """Create `path` if missing and make sure it is readable by the owner only."""
    try:
        fd = os.open(path, os.O_WRONLY | os.O_CREAT, _FILE_MODE)
        os.close(fd)
        os.chmod(path, _FILE_MODE)
    except OSError:
        logger.warning("Could not restrict permissions of %s", path, exc_info=True)


class ContactStore:
    def __init__(self, db_path: Path, log_path: Path) -> None:
        self.db_path = Path(db_path)
        self.log_path = Path(log_path)
        self._lock = threading.Lock()
        for directory in {self.db_path.parent, self.log_path.parent}:
            directory.mkdir(mode=_DIR_MODE, parents=True, exist_ok=True)
        # Create the database file owner-only before SQLite opens it; SQLite
        # gives the -wal / -shm side files the same permissions.
        _touch_private(self.db_path)
        _touch_private(self.log_path)
        conn = self._connect()
        try:
            conn.execute("PRAGMA journal_mode=WAL")
            conn.executescript(_SCHEMA)
            existing = {row["name"] for row in conn.execute("PRAGMA table_info(contact_submissions)")}
            for name, ddl in _MIGRATIONS:
                if name not in existing:
                    conn.execute(f"ALTER TABLE contact_submissions ADD COLUMN {name} {ddl}")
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
        for col in _BOOL_COLUMNS:
            record[col] = 1 if record.get(col) else 0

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
                fd = os.open(self.log_path, os.O_WRONLY | os.O_APPEND | os.O_CREAT, _FILE_MODE)
                with os.fdopen(fd, "a", encoding="utf-8") as fh:
                    audit = {col: record.get(col, "") for col in _COLUMNS}
                    audit["event"] = "contact.created"
                    fh.write(json.dumps(audit, ensure_ascii=False) + "\n")
            except OSError:
                # The row is already in SQLite; a failing audit log must not lose it.
                logger.exception("Could not append to audit log %s", self.log_path)

        for col in _BOOL_COLUMNS:
            record[col] = bool(record[col])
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
            for col in _BOOL_COLUMNS:
                item[col] = bool(item[col])
            items.append(item)
        return items

    def count(self) -> int:
        conn = self._connect()
        try:
            return int(conn.execute("SELECT COUNT(*) FROM contact_submissions").fetchone()[0])
        finally:
            conn.close()
