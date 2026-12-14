"""Business logic for contact requests (independent of HTTP)."""

import hashlib
import secrets
from datetime import datetime, timezone
from typing import Any

from core.config import Settings
from models.contact import ContactIn
from services.storage import ContactStore


def hash_ip(ip: str, salt: str) -> str:
    """Pseudonymise the client IP (we never store the raw address)."""
    return hashlib.sha256(f"{salt}:{ip}".encode()).hexdigest()


def bot_reason(payload: ContactIn, settings: Settings) -> str | None:
    """Return why the payload looks automated, or None when it looks human."""
    if payload.website:
        return "honeypot"
    if payload.elapsed_ms < settings.min_elapsed_ms:
        return "time-trap"
    return None


def decoy_reference() -> str:
    """Reference id handed to bots: same shape as a real one, never stored."""
    return f"AJS-{datetime.now(timezone.utc):%Y%m%d}-{secrets.token_hex(3).upper()}"


def save_contact(
    store: ContactStore,
    payload: ContactIn,
    *,
    ip_hash: str,
    user_agent: str,
    origin: str,
) -> dict[str, Any]:
    fields = payload.model_dump(exclude={"website"})
    fields.update(
        ip_hash=ip_hash,
        user_agent=user_agent[:400],
        origin=origin[:200],
    )
    return store.save(fields)
