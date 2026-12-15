import os
import sqlite3
import tempfile
from collections.abc import Callable, Iterator
from pathlib import Path

import pytest

# Make sure importing `main` (which builds a module-level app) never touches
# the real ./data directory, a developer .env or a real SMTP server.
_BOOT_DIR = tempfile.mkdtemp(prefix="ajs-test-boot-")
os.environ["CONTACT_DB_PATH"] = str(Path(_BOOT_DIR) / "boot.db")
os.environ["CONTACT_LOG_PATH"] = str(Path(_BOOT_DIR) / "boot.log.jsonl")
os.environ["SMTP_HOST"] = ""
os.environ["NOTIFY_TO"] = ""

from fastapi.testclient import TestClient  # noqa: E402

from core.config import Settings, get_settings  # noqa: E402
from main import create_app  # noqa: E402

ENV_KEYS = (
    "CORS_ORIGINS",
    "CONTACT_DB_PATH",
    "CONTACT_LOG_PATH",
    "IP_HASH_SALT",
    "RATE_LIMIT_MAX",
    "RATE_LIMIT_WINDOW_SECONDS",
    "MIN_ELAPSED_MS",
    "MAX_BODY_BYTES",
    "ADMIN_API_KEY",
    "SMTP_HOST",
    "NOTIFY_TO",
    "SMTP_FROM",
    "SMTP_USER",
    "TRUST_PROXY_HEADERS",
    "TRUSTED_PROXY_HOPS",
    "ENABLE_DOCS",
    "ADMIN_RATE_LIMIT_MAX",
    "ADMIN_RATE_LIMIT_WINDOW_SECONDS",
)

#: Admin key used by the `client` fixture (must be >= ADMIN_KEY_MIN_LENGTH).
ADMIN_KEY = "test-admin-key-0123456789abcdef-xyz"


@pytest.fixture
def tmp_paths(tmp_path: Path) -> dict[str, Path]:
    return {"db": tmp_path / "contact.db", "log": tmp_path / "contact.log.jsonl"}


@pytest.fixture
def make_client(
    monkeypatch: pytest.MonkeyPatch, tmp_paths: dict[str, Path]
) -> Iterator[Callable[..., TestClient]]:
    clients: list[TestClient] = []

    def factory(**env: str) -> TestClient:
        for key in ENV_KEYS:
            monkeypatch.delenv(key, raising=False)
        monkeypatch.setenv("CONTACT_DB_PATH", str(tmp_paths["db"]))
        monkeypatch.setenv("CONTACT_LOG_PATH", str(tmp_paths["log"]))
        monkeypatch.setenv("IP_HASH_SALT", "test-salt")
        monkeypatch.setenv("SMTP_HOST", "")
        for key, value in env.items():
            monkeypatch.setenv(key, value)
        get_settings.cache_clear()
        client = TestClient(create_app(Settings.from_env()))
        clients.append(client)
        return client

    yield factory
    for c in clients:
        c.close()
    get_settings.cache_clear()


@pytest.fixture
def client(make_client: Callable[..., TestClient]) -> TestClient:
    return make_client(ADMIN_API_KEY=ADMIN_KEY)


@pytest.fixture
def db_rows(tmp_paths: dict[str, Path]) -> Callable[[], list[dict]]:
    def read() -> list[dict]:
        conn = sqlite3.connect(tmp_paths["db"])
        conn.row_factory = sqlite3.Row
        try:
            return [dict(r) for r in conn.execute("SELECT * FROM contact_submissions ORDER BY rowid")]
        finally:
            conn.close()

    return read


def valid_payload(**overrides: object) -> dict:
    data: dict = {
        "full_name": "  María   Fernanda Gómez ",
        "company": "Empresa de Prueba S.A.S.",
        "position": "Directora de TI",
        "email": "Maria.Gomez@Example.com",
        "phone": "+57 (300) 123-4567",
        "service": "Venta y suministro de equipos tecnológicos",
        "message": "Necesitamos 40 equipos todo en uno\r\ncon instalación en sitio.",
        "consent": True,
        "website": "",
        "elapsed_ms": 12_500,
        "page": "/contacto/",
    }
    data.update(overrides)
    return data
