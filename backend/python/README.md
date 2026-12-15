# AJ System — Backend (Python / FastAPI)

API for the corporate website: receives, validates, **stores** and (optionally)
e-mails the requests sent from the contact form.

- FastAPI + Pydantic v2, Python 3.12 – 3.14
- Storage: SQLite (stdlib `sqlite3`) + append-only JSON Lines audit log
- Anti-abuse: per-IP rate limit, honeypot, time-trap, body size limit, CORS allow-list
- Optional SMTP notification (background task)
- Admin listing protected by API key

## Setup

```bash
cd backend/python
python3 -m venv .venv            # needs the python3.X-venv apt package on Debian/Ubuntu
source .venv/bin/activate
pip install -r requirements.txt  # requirements-dev.txt adds pytest + httpx
cp .env.example .env             # then edit the values
```

## Run

```bash
uvicorn main:app --reload --port 8000
```

Then build the website with `NEXT_PUBLIC_API_URL=https://api.your-domain` (no
trailing slash) so the form posts to `${NEXT_PUBLIC_API_URL}/contact`. Add
the website origin to `CORS_ORIGINS`. Without `NEXT_PUBLIC_API_URL` the
static site falls back to opening the visitor's e-mail client (`mailto:`):
nothing is stored and no reference number is issued (the GitHub Pages
workflow prints a warning when `API_URL` is not set).

## Endpoints

| Method | Path                   | Description                                                   |
| ------ | ---------------------- | ------------------------------------------------------------- |
| GET    | `/health`              | Liveness check → `{"status":"ok"}`                            |
| POST   | `/contact`             | Contact request (JSON, see below) → `{ok, id, message}`        |
| GET    | `/contact/submissions` | Latest N requests (`?limit=1..500`, default 50). Header `X-API-Key` |
| GET    | `/docs`                | OpenAPI UI — off by default, enable locally with `ENABLE_DOCS=true` |

### `POST /contact`

```json
{
  "full_name": "Nombre Apellido",
  "company": "Empresa S.A.S.",
  "position": "Director(a) de TI",
  "email": "nombre@empresa.com",
  "phone": "+57 300 000 0000",
  "service": "Venta y suministro de equipos tecnológicos",
  "message": "Descripción de la necesidad (10–4000 caracteres)",
  "consent": true,
  "marketing_opt_in": false,
  "website": "",
  "elapsed_ms": 15342,
  "page": "/contacto/"
}
```

| Field        | Rules                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| `full_name`  | required, 3–120 chars, whitespace collapsed                              |
| `company`    | required, 2–160                                                          |
| `position`   | optional, ≤120                                                           |
| `email`      | required, valid e-mail (lower-cased)                                     |
| `phone`      | required, digits / `+` / spaces (`-().` tolerated), 7–15 digits, ≤20 chars |
| `service`    | required, 2–160                                                          |
| `message`    | required, 10–4000, line breaks kept                                      |
| `consent`    | must be JSON `true` (authorisation under Ley 1581 de 2012); strings/numbers are rejected |
| `marketing_opt_in` | optional JSON boolean, default `false`: separate authorisation to receive commercial information |
| `website`    | honeypot — must be empty                                                 |
| `elapsed_ms` | JSON integer ≥ 0, ms between form render and submit (values above 24 h are clamped, not rejected) |
| `page`       | optional, ≤300                                                           |

Responses:

- `200 {"ok": true, "id": "AJS-20261213-7F3A9C", "message": "..."}` — stored.
- `422 {"ok": false, "message": "...", "errors": [{"field", "label", "message"}]}` — Spanish messages per field.
- `429` with `Retry-After` header — rate limit exceeded.
- `413` — body larger than `MAX_BODY_BYTES`.
- `503 {"ok": false, "message": "..."}` — the request could not be stored (disk/DB error). It is
  answered from inside the app, so the browser still gets CORS headers and the form can offer
  the e-mail / WhatsApp fallback.

#### Silent bot rejection (by design)

If the honeypot `website` is filled, or `elapsed_ms < MIN_ELAPSED_MS`, the API
answers **exactly like a success** (200, `ok: true`, a reference-like id) but
the request is **not stored and not notified**. Returning an error would tell
the bot which check it failed. These events are only logged (with the IP hash).

## Storage

- SQLite table `contact_submissions` at `CONTACT_DB_PATH` (default
  `./data/contact.db`, WAL mode): id (reference), created_at (UTC ISO-8601),
  all form fields, consent + consent_at, marketing_opt_in, elapsed_ms, page, `ip_hash`
  (sha256 of `IP_HASH_SALT:ip` — the raw IP is never stored), user_agent,
  origin, status (`nuevo`).
- Audit log at `CONTACT_LOG_PATH` (JSON Lines, one line per stored request).
- Writes are serialised with a lock (thread-safe); SQLite's busy timeout
  covers several worker processes.
- New columns are added automatically to an existing database on start-up.
- The data directory is created `0700` and both files `0600` (owner only).
- `./data/` is git-ignored. Back it up and restrict access: it contains
  personal data subject to Ley 1581 de 2012.

Quick look at the data:

```bash
sqlite3 data/contact.db "SELECT id, created_at, company, email, service FROM contact_submissions ORDER BY created_at DESC LIMIT 20;"
curl -H "X-API-Key: $ADMIN_API_KEY" "http://localhost:8000/contact/submissions?limit=20"
```

## Anti-abuse notes

- The rate limiter is in memory and per process (default 5 requests / 10 min
  per IP). With several workers or instances, prefer also limiting at the
  reverse proxy.
- Behind reverse proxies set `TRUSTED_PROXY_HOPS` to the number of proxies that
  append to `X-Forwarded-For` (usually `1`). The client IP is read from the
  right end of the header, so values a client injects on the left cannot
  bypass the limit. Keep it `0` when the API is exposed directly.
  (`TRUST_PROXY_HEADERS=true` is still accepted and means one hop.)
- IPv6 clients are rate-limited per /64 prefix. The limiter's memory is
  bounded (least recently seen clients are evicted first).
- Admin endpoint: `ADMIN_API_KEY` must be at least 32 characters (shorter keys
  keep it disabled) and failed attempts are throttled
  (`ADMIN_RATE_LIMIT_MAX` per `ADMIN_RATE_LIMIT_WINDOW_SECONDS`, then 429).

## E-mail notification

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`,
`NOTIFY_TO` (comma-separated) and `SMTP_STARTTLS` / `SMTP_SSL`. The mail is
sent after the response in a FastAPI `BackgroundTask`, with `Reply-To` set to
the visitor. Failures are logged and never affect the request (the request is
already stored).

## Tests

```bash
pip install -r requirements-dev.txt
python -m pytest -q
```

Without a virtualenv (e.g. when `python3 -m venv` is unavailable):

```bash
python3 -m pip install --target /tmp/ajs-pydeps -r requirements-dev.txt
PYTHONPATH=/tmp/ajs-pydeps:. python3 -m pytest -q
```

Tests use temporary DB/log paths and never touch `./data` or SMTP.
