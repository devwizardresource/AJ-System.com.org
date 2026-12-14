import json
from pathlib import Path

import pytest

from core.config import Settings
from services import notifier
from services.rate_limit import RateLimiter
from tests.conftest import valid_payload


def test_health(client):
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}


# --------------------------------------------------------------------------
# Happy path: the request is really stored (SQLite + JSONL audit log)
# --------------------------------------------------------------------------
def test_valid_submission_is_stored(client, db_rows, tmp_paths):
    res = client.post("/contact", json=valid_payload(), headers={"User-Agent": "pytest-agent"})
    assert res.status_code == 200, res.text
    body = res.json()
    assert body["ok"] is True
    assert body["id"].startswith("AJS-")
    assert "24 horas hábiles" in body["message"]

    rows = db_rows()
    assert len(rows) == 1
    row = rows[0]
    assert row["id"] == body["id"]
    assert row["full_name"] == "María Fernanda Gómez"  # whitespace normalised
    assert row["email"] == "maria.gomez@example.com"  # lower-cased
    assert row["phone"] == "+57 300 123 4567"  # separators normalised
    assert row["message"] == "Necesitamos 40 equipos todo en uno\ncon instalación en sitio."
    assert row["consent"] == 1
    assert row["consent_at"]
    assert row["user_agent"] == "pytest-agent"
    assert row["page"] == "/contacto/"
    assert row["created_at"]
    # IP is pseudonymised (sha256 hex), never stored raw
    assert len(row["ip_hash"]) == 64
    assert "testclient" not in row["ip_hash"]

    lines = Path(tmp_paths["log"]).read_text(encoding="utf-8").strip().splitlines()
    assert len(lines) == 1
    audit = json.loads(lines[0])
    assert audit["id"] == body["id"]
    assert audit["event"] == "contact.created"


def test_position_is_optional(client, db_rows):
    payload = valid_payload()
    del payload["position"]
    res = client.post("/contact", json=payload)
    assert res.status_code == 200
    assert db_rows()[0]["position"] == ""


# --------------------------------------------------------------------------
# Validation (422)
# --------------------------------------------------------------------------
@pytest.mark.parametrize(
    "overrides, field",
    [
        ({"email": "no-es-un-correo"}, "email"),
        ({"phone": "abc123"}, "phone"),
        ({"phone": "12345"}, "phone"),
        ({"phone": "+57 300 123 4567 8901 2345"}, "phone"),
        ({"message": "corto"}, "message"),
        ({"message": "x" * 4001}, "message"),
        ({"full_name": ""}, "full_name"),
        ({"company": " "}, "company"),
        ({"elapsed_ms": -1}, "elapsed_ms"),
    ],
)
def test_validation_errors(client, db_rows, overrides, field):
    res = client.post("/contact", json=valid_payload(**overrides))
    assert res.status_code == 422, res.text
    body = res.json()
    assert body["ok"] is False
    assert field in [e["field"] for e in body["errors"]]
    assert db_rows() == []


def test_missing_required_fields(client, db_rows):
    res = client.post("/contact", json={"email": "a@b.co"})
    assert res.status_code == 422
    fields = {e["field"] for e in res.json()["errors"]}
    assert {"full_name", "company", "phone", "service", "message", "consent", "elapsed_ms"} <= fields
    assert db_rows() == []


def test_invalid_json_body(client):
    res = client.post("/contact", content=b"{not json", headers={"Content-Type": "application/json"})
    assert res.status_code == 422


def test_consent_false_is_rejected(client, db_rows):
    res = client.post("/contact", json=valid_payload(consent=False))
    assert res.status_code == 422
    errors = res.json()["errors"]
    assert errors[0]["field"] == "consent"
    assert "tratamiento" in errors[0]["message"]
    assert db_rows() == []


# --------------------------------------------------------------------------
# Anti-bot: silent success, nothing stored
# --------------------------------------------------------------------------
def test_honeypot_is_silently_discarded(client, db_rows, tmp_paths):
    res = client.post("/contact", json=valid_payload(website="https://spam.example"))
    assert res.status_code == 200
    body = res.json()
    assert body["ok"] is True and body["id"].startswith("AJS-")
    assert db_rows() == []
    assert not Path(tmp_paths["log"]).exists() or Path(tmp_paths["log"]).read_text() == ""


def test_time_trap_is_silently_discarded(client, db_rows):
    res = client.post("/contact", json=valid_payload(elapsed_ms=1200))
    assert res.status_code == 200
    assert res.json()["ok"] is True
    assert db_rows() == []


def test_time_trap_threshold_is_configurable(make_client, db_rows):
    c = make_client(MIN_ELAPSED_MS="500")
    assert c.post("/contact", json=valid_payload(elapsed_ms=1200)).status_code == 200
    assert len(db_rows()) == 1


# --------------------------------------------------------------------------
# Rate limit & payload size
# --------------------------------------------------------------------------
def test_rate_limit(make_client, db_rows):
    c = make_client(RATE_LIMIT_MAX="3", RATE_LIMIT_WINDOW_SECONDS="600")
    for _ in range(3):
        assert c.post("/contact", json=valid_payload()).status_code == 200
    res = c.post("/contact", json=valid_payload())
    assert res.status_code == 429
    assert int(res.headers["Retry-After"]) > 0
    assert res.json()["ok"] is False
    assert len(db_rows()) == 3


def test_rate_limiter_window_expires():
    now = [1000.0]
    rl = RateLimiter(2, 60, clock=lambda: now[0])
    assert rl.hit("a")[0] and rl.hit("a")[0]
    allowed, retry = rl.hit("a")
    assert not allowed and 0 < retry <= 60
    assert rl.hit("b")[0]  # other clients unaffected
    now[0] += 61
    assert rl.hit("a")[0]


def test_payload_too_large(make_client, db_rows):
    c = make_client(MAX_BODY_BYTES="2048")
    res = c.post("/contact", json=valid_payload(message="x" * 3000))
    assert res.status_code == 413
    assert db_rows() == []


def test_cors_preflight(make_client):
    c = make_client(CORS_ORIGINS="https://ajsystem.com")
    res = c.options(
        "/contact",
        headers={"Origin": "https://ajsystem.com", "Access-Control-Request-Method": "POST"},
    )
    assert res.status_code == 200
    assert res.headers["access-control-allow-origin"] == "https://ajsystem.com"
    bad = c.options(
        "/contact",
        headers={"Origin": "https://evil.example", "Access-Control-Request-Method": "POST"},
    )
    assert "access-control-allow-origin" not in bad.headers


# --------------------------------------------------------------------------
# Admin endpoint
# --------------------------------------------------------------------------
def test_admin_requires_api_key(client):
    client.post("/contact", json=valid_payload())
    assert client.get("/contact/submissions").status_code == 401
    assert client.get("/contact/submissions", headers={"X-API-Key": "wrong"}).status_code == 401


def test_admin_lists_latest(client):
    first = client.post("/contact", json=valid_payload(company="Primera S.A.S.")).json()["id"]
    second = client.post("/contact", json=valid_payload(company="Segunda S.A.S.")).json()["id"]
    res = client.get("/contact/submissions?limit=1", headers={"X-API-Key": "secret-key"})
    assert res.status_code == 200
    body = res.json()
    assert body["count"] == 1
    assert body["items"][0]["id"] == second
    full = client.get("/contact/submissions", headers={"X-API-Key": "secret-key"}).json()
    assert [i["id"] for i in full["items"]] == [second, first]


def test_admin_disabled_without_key(make_client):
    c = make_client()  # ADMIN_API_KEY unset
    assert c.get("/contact/submissions", headers={"X-API-Key": "anything"}).status_code == 404


# --------------------------------------------------------------------------
# Email notification
# --------------------------------------------------------------------------
def test_notification_runs_in_background_when_configured(make_client, monkeypatch, db_rows):
    sent: list[dict] = []
    monkeypatch.setattr("routes.contact.send_notification", lambda s, r: sent.append(r))
    c = make_client(SMTP_HOST="smtp.example.com", NOTIFY_TO="ventas@example.com", SMTP_FROM="web@example.com")
    res = c.post("/contact", json=valid_payload())
    assert res.status_code == 200
    assert len(sent) == 1 and sent[0]["id"] == res.json()["id"]


def test_notification_not_sent_when_disabled(client, monkeypatch):
    sent: list[dict] = []
    monkeypatch.setattr("routes.contact.send_notification", lambda s, r: sent.append(r))
    assert client.post("/contact", json=valid_payload()).status_code == 200
    assert sent == []


def test_notification_failure_never_raises(monkeypatch):
    settings = Settings(smtp_host="127.0.0.1", smtp_port=1, notify_to=["a@example.com"], smtp_from="web@example.com")

    class Boom:
        def __init__(self, *a, **k):
            raise OSError("connection refused")

    monkeypatch.setattr(notifier.smtplib, "SMTP", Boom)
    record = {
        "id": "AJS-1",
        "created_at": "2026-01-01T00:00:00+00:00",
        "full_name": "Ana",
        "company": "ACME",
        "position": "",
        "email": "ana@example.com",
        "phone": "3001234567",
        "service": "Otro",
        "message": "Hola mundo de prueba",
        "page": "",
    }
    assert notifier.send_notification(settings, record) is False
    msg = notifier.build_message(settings, record)
    assert msg["Reply-To"] == "Ana <ana@example.com>"
    assert "AJS-1" in msg["Subject"]
