"""Contact / lead request schemas."""

import re
import unicodedata
from typing import Annotated

from pydantic import BaseModel, BeforeValidator, ConfigDict, EmailStr, Field, StrictBool, field_validator

_CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f​-‏  ﻿]")
_WHITESPACE = re.compile(r"\s+")
_PHONE_ALLOWED = re.compile(r"^\+?\d[\d ]*\d$")
_PHONE_SEPARATORS = re.compile(r"[-().]")

#: Upper bound for `elapsed_ms`. Larger values (a tab left open for days) are
#: clamped instead of rejected: the value is only a bot heuristic.
ELAPSED_MS_MAX = 86_400_000


def _single_line(value: object) -> object:
    """NFC-normalise, drop control chars and collapse whitespace into single spaces."""
    if not isinstance(value, str):
        return value
    value = unicodedata.normalize("NFC", value)
    value = _CONTROL_CHARS.sub("", value)
    return _WHITESPACE.sub(" ", value).strip()


def _multi_line(value: object) -> object:
    """Like `_single_line` but keeps line breaks (max two consecutive)."""
    if not isinstance(value, str):
        return value
    value = unicodedata.normalize("NFC", value).replace("\r\n", "\n").replace("\r", "\n")
    value = _CONTROL_CHARS.sub("", value).replace("\t", " ")
    lines = [re.sub(r" {2,}", " ", line).strip() for line in value.split("\n")]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()


SingleLine = Annotated[str, BeforeValidator(_single_line)]
MultiLine = Annotated[str, BeforeValidator(_multi_line)]


class ContactIn(BaseModel):
    """Payload sent by the website contact form."""

    model_config = ConfigDict(extra="ignore", str_strip_whitespace=True)

    full_name: SingleLine = Field(min_length=3, max_length=120)
    company: SingleLine = Field(min_length=2, max_length=160)
    position: SingleLine = Field(default="", max_length=120)
    email: EmailStr = Field(max_length=254)
    phone: SingleLine = Field(min_length=7, max_length=20)
    service: SingleLine = Field(min_length=2, max_length=160)
    message: MultiLine = Field(min_length=10, max_length=4000)
    # Strict booleans: the record must show an explicit JSON `true` (Ley 1581),
    # never a coerced "true" / "yes" / 1.
    consent: StrictBool
    # Optional, separate authorisation to receive commercial information.
    marketing_opt_in: StrictBool = False
    # Anti-bot fields -----------------------------------------------------------
    # `website` is a honeypot: humans never see it, so it must stay empty.
    website: SingleLine = Field(default="", max_length=500)
    # Milliseconds between the form being rendered and submitted (time-trap).
    elapsed_ms: int = Field(ge=0, strict=True)
    # Optional: page the form was sent from (for attribution).
    page: SingleLine = Field(default="", max_length=300)

    @field_validator("elapsed_ms", mode="before")
    @classmethod
    def _clamp_elapsed(cls, value: object) -> object:
        if isinstance(value, int) and not isinstance(value, bool) and value > ELAPSED_MS_MAX:
            return ELAPSED_MS_MAX
        return value

    @field_validator("email", mode="before")
    @classmethod
    def _normalise_email(cls, value: object) -> object:
        return value.strip().lower() if isinstance(value, str) else value

    @field_validator("phone")
    @classmethod
    def _validate_phone(cls, value: str) -> str:
        cleaned = _PHONE_SEPARATORS.sub(" ", value)
        cleaned = _WHITESPACE.sub(" ", cleaned).strip()
        digits = sum(ch.isdigit() for ch in cleaned)
        if not _PHONE_ALLOWED.match(cleaned) or not 7 <= digits <= 15 or len(cleaned) > 20:
            raise ValueError("Ingresa un teléfono válido (solo números, espacios y +; entre 7 y 15 dígitos).")
        return cleaned

    @field_validator("consent")
    @classmethod
    def _require_consent(cls, value: bool) -> bool:
        if value is not True:
            raise ValueError("Debes autorizar el tratamiento de tus datos personales para continuar.")
        return value


class ContactOut(BaseModel):
    ok: bool
    id: str
    message: str


class ContactRecord(BaseModel):
    """A stored submission (admin listing)."""

    id: str
    created_at: str
    full_name: str
    company: str
    position: str
    email: str
    phone: str
    service: str
    message: str
    consent: bool
    consent_at: str = ""
    marketing_opt_in: bool = False
    elapsed_ms: int
    page: str
    ip_hash: str
    user_agent: str
    origin: str
    status: str


class SubmissionsOut(BaseModel):
    ok: bool
    count: int
    items: list[ContactRecord]
