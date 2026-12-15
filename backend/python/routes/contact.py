"""Contact endpoints.

POST /contact               Public. Validates, stores and (optionally) notifies.
GET  /contact/submissions   Admin. Latest submissions; requires `X-API-Key`.

Anti-bot behaviour (intentional): when the honeypot field `website` is filled
or the form was submitted faster than MIN_ELAPSED_MS, the API answers exactly
like a successful submission (HTTP 200, ok=true, a reference id) but the
request is NOT stored nor notified. Answering with an error would tell the bot
which check it failed.
"""

import hmac
import ipaddress
import logging
from typing import Annotated

from fastapi import APIRouter, BackgroundTasks, Header, HTTPException, Query, Request
from fastapi.responses import JSONResponse

from core.config import Settings
from models.contact import ContactIn, ContactOut, ContactRecord, SubmissionsOut
from services.contact_service import bot_reason, decoy_reference, hash_ip, save_contact
from services.notifier import send_notification
from services.rate_limit import RateLimiter
from services.storage import ContactStore

logger = logging.getLogger("ajsystem.contact")

router = APIRouter(tags=["contact"])


def _client_ip(request: Request, settings: Settings) -> str:
    """Client address used for rate limiting.

    Proxies APPEND the address they saw to X-Forwarded-For, so only the right
    end of the list is trustworthy: with N trusted proxies the real client is
    `parts[-N]`. Anything to its left is whatever the client chose to send.
    """
    direct = request.client.host if request.client else "unknown"
    hops = settings.trusted_proxy_hops
    if hops <= 0:
        return direct
    parts = [p.strip() for p in request.headers.get("x-forwarded-for", "").split(",") if p.strip()]
    if len(parts) < hops:
        return direct
    return parts[-hops]


def _rate_key(ip: str) -> str:
    """Bucket IPv6 clients by /64 (one subscriber usually owns the whole prefix)."""
    try:
        addr = ipaddress.ip_address(ip)
    except ValueError:
        return ip
    if isinstance(addr, ipaddress.IPv6Address):
        if addr.ipv4_mapped is not None:
            return str(addr.ipv4_mapped)
        return str(ipaddress.ip_network(f"{addr}/64", strict=False))
    return str(addr)


def _success_message(settings: Settings) -> str:
    return (
        "Recibimos tu solicitud. Nuestro equipo la revisará y te responderá "
        f"en un plazo estimado de {settings.response_time}."
    )


@router.post(
    "/contact",
    response_model=ContactOut,
    responses={
        422: {"description": "Datos inválidos"},
        429: {"description": "Demasiadas solicitudes"},
        413: {"description": "Solicitud demasiado grande"},
        503: {"description": "No fue posible almacenar la solicitud"},
    },
)
def post_contact(payload: ContactIn, request: Request, background: BackgroundTasks):
    settings: Settings = request.app.state.settings
    store: ContactStore = request.app.state.store
    limiter: RateLimiter = request.app.state.limiter

    ip_hash = hash_ip(_rate_key(_client_ip(request, settings)), settings.ip_hash_salt)

    allowed, retry_after = limiter.hit(ip_hash)
    if not allowed:
        return JSONResponse(
            status_code=429,
            content={
                "ok": False,
                "message": "Recibimos varias solicitudes desde tu conexión. Intenta de nuevo en unos minutos "
                "o escríbenos directamente por correo o WhatsApp.",
            },
            headers={"Retry-After": str(retry_after)},
        )

    reason = bot_reason(payload, settings)
    if reason:
        logger.info("Discarded automated submission (%s) ip=%s", reason, ip_hash[:12])
        return ContactOut(ok=True, id=decoy_reference(), message=_success_message(settings))

    try:
        record = save_contact(
            store,
            payload,
            ip_hash=ip_hash,
            user_agent=request.headers.get("user-agent", ""),
            origin=request.headers.get("origin") or request.headers.get("referer", ""),
        )
    except Exception:  # noqa: BLE001 - answer from inside the app so CORS headers are kept
        logger.exception("Could not store contact request")
        return JSONResponse(
            status_code=503,
            content={
                "ok": False,
                "message": "No pudimos registrar tu solicitud en este momento. Inténtalo de nuevo en unos "
                "minutos o escríbenos directamente por correo o WhatsApp.",
            },
        )
    logger.info("Stored contact request %s", record["id"])

    if settings.smtp_enabled:
        background.add_task(send_notification, settings, record)

    return ContactOut(ok=True, id=record["id"], message=_success_message(settings))


@router.get("/contact/submissions", response_model=SubmissionsOut)
def list_submissions(
    request: Request,
    limit: Annotated[int, Query(ge=1, le=500)] = 50,
    x_api_key: Annotated[str | None, Header()] = None,
) -> SubmissionsOut:
    settings: Settings = request.app.state.settings
    if not settings.admin_enabled:
        # Endpoint disabled when ADMIN_API_KEY is not configured.
        raise HTTPException(status_code=404, detail="Not Found")

    # Brute-force guard: only failed attempts count, so a legitimate admin
    # polling the endpoint is never locked out.
    admin_limiter: RateLimiter = request.app.state.admin_limiter
    key = "admin:" + hash_ip(_rate_key(_client_ip(request, settings)), settings.ip_hash_salt)
    allowed, retry_after = admin_limiter.check(key)
    if not allowed:
        raise HTTPException(
            status_code=429,
            detail="Demasiados intentos fallidos. Intenta de nuevo más tarde.",
            headers={"Retry-After": str(retry_after)},
        )
    if not x_api_key or not hmac.compare_digest(
        x_api_key.encode("utf-8"), settings.admin_api_key.encode("utf-8")
    ):
        admin_limiter.hit(key)
        raise HTTPException(status_code=401, detail="API key inválida o ausente.")

    store: ContactStore = request.app.state.store
    items = [ContactRecord(**row) for row in store.latest(limit)]
    return SubmissionsOut(ok=True, count=len(items), items=items)
