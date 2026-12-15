import json
from pathlib import Path

import pytest

from core.config import Settings
from services import notifier
from services.rate_limit import RateLimiter
from tests.conftest import ADMIN_KEY, valid_payload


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
    res = client.get("/contact/submissions?limit=1", headers={"X-API-Key": ADMIN_KEY})
    assert res.status_code == 200
    body = res.json()
    assert body["count"] == 1
    assert body["items"][0]["id"] == second
    full = client.get("/contact/submissions", headers={"X-API-Key": ADMIN_KEY}).json()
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


# --------------------------------------------------------------------------
# Marketing opt-in (optional, separate from the mandatory consent)
# --------------------------------------------------------------------------
def test_marketing_opt_in_defaults_to_false(client, db_rows, tmp_paths):
    assert client.post("/contact", json=valid_payload()).status_code == 200
    assert db_rows()[0]["marketing_opt_in"] == 0
    audit = json.loads(Path(tmp_paths["log"]).read_text(encoding="utf-8").strip())
    assert audit["marketing_opt_in"] == 0


def test_marketing_opt_in_is_stored(client, db_rows):
    res = client.post("/contact", json=valid_payload(marketing_opt_in=True))
    assert res.status_code == 200
    assert db_rows()[0]["marketing_opt_in"] == 1
    items = client.get("/contact/submissions", headers={"X-API-Key": ADMIN_KEY}).json()["items"]
    assert items[0]["marketing_opt_in"] is True
    assert items[0]["consent"] is True


def test_marketing_opt_in_must_be_boolean(client, db_rows):
    res = client.post("/contact", json=valid_payload(marketing_opt_in="yes"))
    assert res.status_code == 422
    assert "marketing_opt_in" in [e["field"] for e in res.json()["errors"]]
    assert db_rows() == []


def test_notification_includes_marketing_opt_in():
    settings = Settings(smtp_host="smtp.example.com", notify_to=["a@example.com"], smtp_from="web@example.com")
    record = {
        "id": "AJS-2",
        "created_at": "2026-01-01T00:00:00+00:00",
        "full_name": "Ana",
        "company": "ACME",
        "email": "ana@example.com",
        "phone": "3001234567",
        "service": "Otro",
        "message": "Hola mundo de prueba",
        "marketing_opt_in": True,
    }
    assert "Acepta recibir información comercial: Sí" in notifier.build_message(settings, record).get_content()


def test_existing_database_is_migrated(tmp_paths, make_client, db_rows):
    import sqlite3

    conn = sqlite3.connect(tmp_paths["db"])
    conn.executescript(
        """
        CREATE TABLE contact_submissions (
            id TEXT PRIMARY KEY, created_at TEXT NOT NULL, full_name TEXT NOT NULL, company TEXT NOT NULL,
            position TEXT NOT NULL DEFAULT '', email TEXT NOT NULL, phone TEXT NOT NULL, service TEXT NOT NULL,
            message TEXT NOT NULL, consent INTEGER NOT NULL, consent_at TEXT NOT NULL, elapsed_ms INTEGER NOT NULL,
            page TEXT NOT NULL DEFAULT '', ip_hash TEXT NOT NULL, user_agent TEXT NOT NULL DEFAULT '',
            origin TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'nuevo'
        );
        """
    )
    conn.close()
    c = make_client()
    assert c.post("/contact", json=valid_payload(marketing_opt_in=True)).status_code == 200
    assert db_rows()[0]["marketing_opt_in"] == 1


# --------------------------------------------------------------------------
# Strict types (Ley 1581: consent must be an explicit JSON true)
# --------------------------------------------------------------------------
@pytest.mark.parametrize("value", ["true", "yes", 1, "on"])
def test_consent_requires_json_true(client, db_rows, value):
    res = client.post("/contact", json=valid_payload(consent=value))
    assert res.status_code == 422
    err = next(e for e in res.json()["errors"] if e["field"] == "consent")
    assert "tratamiento" in err["message"]
    assert db_rows() == []


def test_elapsed_ms_rejects_strings(client, db_rows):
    res = client.post("/contact", json=valid_payload(elapsed_ms="12500"))
    assert res.status_code == 422
    assert db_rows() == []


def test_elapsed_ms_is_clamped_not_rejected(client, db_rows):
    """A tab left open for days must still be able to submit."""
    res = client.post("/contact", json=valid_payload(elapsed_ms=90_000_000))
    assert res.status_code == 200, res.text
    assert db_rows()[0]["elapsed_ms"] == 86_400_000


# --------------------------------------------------------------------------
# Client IP behind proxies (rate-limit bypass protection)
# --------------------------------------------------------------------------
def test_spoofed_forwarded_for_shares_bucket(make_client):
    c = make_client(TRUSTED_PROXY_HOPS="1", RATE_LIMIT_MAX="2")
    codes = [
        c.post(
            "/contact",
            json=valid_payload(),
            headers={"X-Forwarded-For": f"1.2.3.{i}, 203.0.113.7"},
        ).status_code
        for i in range(4)
    ]
    assert codes == [200, 200, 429, 429]


def test_forwarded_for_distinguishes_real_clients(make_client):
    c = make_client(TRUSTED_PROXY_HOPS="1", RATE_LIMIT_MAX="1")
    assert c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "203.0.113.7"}).status_code == 200
    assert c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "203.0.113.8"}).status_code == 200
    assert c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "203.0.113.8"}).status_code == 429


def test_forwarded_for_ignored_without_trusted_proxies(make_client):
    c = make_client(RATE_LIMIT_MAX="1")
    assert c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "1.1.1.1"}).status_code == 200
    assert c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "2.2.2.2"}).status_code == 429


def test_legacy_trust_proxy_headers_means_one_hop(make_client):
    c = make_client(TRUST_PROXY_HEADERS="true")
    assert c.app.state.settings.trusted_proxy_hops == 1


def test_ipv6_clients_bucketed_by_prefix(make_client):
    c = make_client(TRUSTED_PROXY_HOPS="1", RATE_LIMIT_MAX="1")
    assert c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "2001:db8:1:2::1"}).status_code == 200
    res = c.post("/contact", json=valid_payload(), headers={"X-Forwarded-For": "2001:db8:1:2::ffff"})
    assert res.status_code == 429


def test_rate_limiter_memory_is_bounded():
    now = [0.0]
    rl = RateLimiter(5, 600, clock=lambda: now[0], max_keys=3)
    for i in range(10):
        assert rl.hit(f"k{i}")[0]
    assert len(rl._hits) <= 3
    assert "k9" in rl._hits  # most recent clients are kept


def test_rate_limiter_check_does_not_register():
    rl = RateLimiter(1, 60, clock=lambda: 0.0)
    assert rl.check("a") == (True, 0)
    assert rl.check("a") == (True, 0)
    assert rl.hit("a")[0]
    assert rl.check("a")[0] is False


# --------------------------------------------------------------------------
# Storage failures & file permissions
# --------------------------------------------------------------------------
def test_storage_failure_returns_json_503_with_cors(make_client, monkeypatch, db_rows):
    c = make_client(CORS_ORIGINS="https://ajsystem.com")

    def boom(*a, **k):
        raise RuntimeError("disk full")

    monkeypatch.setattr("routes.contact.save_contact", boom)
    res = c.post("/contact", json=valid_payload(), headers={"Origin": "https://ajsystem.com"})
    assert res.status_code == 503
    assert res.json()["ok"] is False
    assert res.headers["access-control-allow-origin"] == "https://ajsystem.com"


@pytest.mark.skipif(not hasattr(__import__("os"), "getuid"), reason="POSIX permissions only")
def test_data_files_are_owner_only(client, tmp_paths):
    import stat

    assert client.post("/contact", json=valid_payload()).status_code == 200
    for path in (tmp_paths["db"], tmp_paths["log"]):
        mode = stat.S_IMODE(Path(path).stat().st_mode)
        assert mode & 0o077 == 0, f"{path} is {oct(mode)}"


def test_data_directory_is_created_owner_only(tmp_path):
    import stat

    from services.storage import ContactStore

    store = ContactStore(tmp_path / "nuevo" / "c.db", tmp_path / "nuevo" / "c.log.jsonl")
    assert store.count() == 0
    assert stat.S_IMODE((tmp_path / "nuevo").stat().st_mode) & 0o077 == 0


# --------------------------------------------------------------------------
# Admin hardening & docs
# --------------------------------------------------------------------------
def test_admin_disabled_with_weak_key(make_client):
    c = make_client(ADMIN_API_KEY="1234")
    assert c.get("/contact/submissions", headers={"X-API-Key": "1234"}).status_code == 404


def test_admin_brute_force_is_throttled(make_client):
    c = make_client(ADMIN_API_KEY=ADMIN_KEY, ADMIN_RATE_LIMIT_MAX="3")
    for _ in range(3):
        assert c.get("/contact/submissions", headers={"X-API-Key": "wrong"}).status_code == 401
    res = c.get("/contact/submissions", headers={"X-API-Key": "wrong"})
    assert res.status_code == 429
    assert int(res.headers["Retry-After"]) > 0
    # Even the right key is refused while the client is locked out.
    assert c.get("/contact/submissions", headers={"X-API-Key": ADMIN_KEY}).status_code == 429


def test_admin_successful_requests_are_not_throttled(make_client):
    c = make_client(ADMIN_API_KEY=ADMIN_KEY, ADMIN_RATE_LIMIT_MAX="2")
    for _ in range(5):
        assert c.get("/contact/submissions", headers={"X-API-Key": ADMIN_KEY}).status_code == 200


def test_docs_disabled_by_default(make_client):
    c = make_client()
    assert c.get("/docs").status_code == 404
    assert c.get("/openapi.json").status_code == 404
    enabled = make_client(ENABLE_DOCS="true")
    assert enabled.get("/openapi.json").status_code == 200
