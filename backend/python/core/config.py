"""Runtime configuration, read from environment variables (optionally a .env file).

Every variable is documented in `.env.example`.
"""

import logging
import os
import secrets
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv

logger = logging.getLogger("ajsystem.config")


def _str(key: str, default: str = "") -> str:
    value = os.getenv(key)
    return value.strip() if value is not None and value.strip() else default


def _int(key: str, default: int) -> int:
    raw = _str(key)
    if not raw:
        return default
    try:
        return int(raw)
    except ValueError:
        logger.warning("Invalid integer for %s=%r, using default %s", key, raw, default)
        return default


def _bool(key: str, default: bool) -> bool:
    raw = _str(key).lower()
    if not raw:
        return default
    return raw in {"1", "true", "yes", "on", "si", "sí"}


def _list(key: str, default: str = "") -> list[str]:
    return [item.strip() for item in _str(key, default).split(",") if item.strip()]


#: Minimum length of ADMIN_API_KEY; shorter keys leave the admin endpoint disabled.
ADMIN_KEY_MIN_LENGTH = 32


def _proxy_hops() -> int:
    """TRUSTED_PROXY_HOPS, with backwards compatibility for TRUST_PROXY_HEADERS=true (= 1 hop)."""
    hops = _int("TRUSTED_PROXY_HOPS", -1)
    if hops >= 0:
        return min(hops, 10)
    if _bool("TRUST_PROXY_HEADERS", False):
        logger.warning("TRUST_PROXY_HEADERS is deprecated: use TRUSTED_PROXY_HOPS=1 (one reverse proxy).")
        return 1
    return 0


@dataclass
class Settings:
    # --- HTTP -----------------------------------------------------------------
    cors_origins: list[str] = field(default_factory=lambda: ["http://localhost:3000"])
    max_body_bytes: int = 16_384
    # Number of trusted reverse proxies in front of the API that append the
    # client address to X-Forwarded-For. 0 = ignore the header (API exposed
    # directly). See `_client_ip` in routes/contact.py.
    trusted_proxy_hops: int = 0
    enable_docs: bool = False

    # --- Storage ----------------------------------------------------------------
    contact_db_path: Path = Path("./data/contact.db")
    contact_log_path: Path = Path("./data/contact.log.jsonl")
    ip_hash_salt: str = ""

    # --- Anti-abuse -------------------------------------------------------------
    rate_limit_max: int = 5
    rate_limit_window_seconds: int = 600
    min_elapsed_ms: int = 3_000

    # --- Copy -------------------------------------------------------------------
    response_time: str = "24 horas hábiles"

    # --- Email notification (optional) -----------------------------------------
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_from: str = ""
    smtp_starttls: bool = True
    smtp_ssl: bool = False
    smtp_timeout_seconds: int = 15
    notify_to: list[str] = field(default_factory=list)

    # --- Admin ------------------------------------------------------------------
    admin_api_key: str = ""
    admin_rate_limit_max: int = 10
    admin_rate_limit_window_seconds: int = 600

    @classmethod
    def from_env(cls) -> "Settings":
        settings = cls(
            cors_origins=_list("CORS_ORIGINS", "http://localhost:3000"),
            max_body_bytes=max(1_024, _int("MAX_BODY_BYTES", 16_384)),
            trusted_proxy_hops=_proxy_hops(),
            enable_docs=_bool("ENABLE_DOCS", False),
            contact_db_path=Path(_str("CONTACT_DB_PATH", "./data/contact.db")),
            contact_log_path=Path(_str("CONTACT_LOG_PATH", "./data/contact.log.jsonl")),
            ip_hash_salt=_str("IP_HASH_SALT"),
            rate_limit_max=max(1, _int("RATE_LIMIT_MAX", 5)),
            rate_limit_window_seconds=max(1, _int("RATE_LIMIT_WINDOW_SECONDS", 600)),
            min_elapsed_ms=max(0, _int("MIN_ELAPSED_MS", 3_000)),
            response_time=_str("CONTACT_RESPONSE_TIME", "24 horas hábiles"),
            smtp_host=_str("SMTP_HOST"),
            smtp_port=_int("SMTP_PORT", 587),
            smtp_user=_str("SMTP_USER"),
            smtp_password=os.getenv("SMTP_PASSWORD", ""),
            smtp_from=_str("SMTP_FROM"),
            smtp_starttls=_bool("SMTP_STARTTLS", True),
            smtp_ssl=_bool("SMTP_SSL", False),
            smtp_timeout_seconds=max(1, _int("SMTP_TIMEOUT_SECONDS", 15)),
            notify_to=_list("NOTIFY_TO"),
            admin_api_key=_str("ADMIN_API_KEY"),
            admin_rate_limit_max=max(1, _int("ADMIN_RATE_LIMIT_MAX", 10)),
            admin_rate_limit_window_seconds=max(1, _int("ADMIN_RATE_LIMIT_WINDOW_SECONDS", 600)),
        )
        return settings

    def __post_init__(self) -> None:
        if not self.ip_hash_salt:
            # Hashes stay consistent for the life of the process only.
            self.ip_hash_salt = secrets.token_hex(16)
            self._ephemeral_salt = True
        else:
            self._ephemeral_salt = False

    @property
    def ephemeral_salt(self) -> bool:
        return self._ephemeral_salt

    @property
    def smtp_enabled(self) -> bool:
        return bool(self.smtp_host and self.notify_to and (self.smtp_from or self.smtp_user))

    @property
    def admin_key_too_short(self) -> bool:
        return bool(self.admin_api_key) and len(self.admin_api_key) < ADMIN_KEY_MIN_LENGTH

    @property
    def admin_enabled(self) -> bool:
        return bool(self.admin_api_key) and not self.admin_key_too_short


@lru_cache
def get_settings() -> Settings:
    load_dotenv()
    return Settings.from_env()
