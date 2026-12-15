"""AJ System API — contact intake for the corporate website."""

import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from core.config import ADMIN_KEY_MIN_LENGTH, Settings, get_settings
from middleware.body_limit import BodySizeLimitMiddleware
from routes.contact import router as contact_router
from services.rate_limit import RateLimiter
from services.storage import ContactStore

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("ajsystem")

_FIELD_LABELS = {
    "full_name": "Nombre completo",
    "company": "Empresa",
    "position": "Cargo",
    "email": "Correo electrónico",
    "phone": "Teléfono",
    "service": "Servicio de interés",
    "message": "Descripción de la necesidad",
    "consent": "Autorización de tratamiento de datos",
    "marketing_opt_in": "Autorización de información comercial",
    "elapsed_ms": "Formulario",
}


def _error_message(err: dict) -> str:
    kind = err.get("type", "")
    ctx = err.get("ctx") or {}
    field = str(err.get("loc", ("",))[-1])
    if kind == "missing":
        return "Este campo es obligatorio."
    if kind == "string_too_short":
        return f"Debe tener al menos {ctx.get('min_length')} caracteres."
    if kind == "string_too_long":
        return f"Debe tener máximo {ctx.get('max_length')} caracteres."
    if field == "email":
        return "Ingresa un correo electrónico válido."
    if field == "consent":
        return "Debes autorizar el tratamiento de tus datos personales para continuar."
    if kind == "value_error":
        return str(err.get("msg", "")).removeprefix("Value error, ") or "Valor inválido."
    if kind == "json_invalid":
        return "El cuerpo de la solicitud no es JSON válido."
    return "Valor inválido."


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or get_settings()

    app = FastAPI(
        title="AJ System API",
        version="1.0.0",
        description="Backend del sitio corporativo de AJ System: recepción y almacenamiento de solicitudes de contacto.",
        docs_url="/docs" if settings.enable_docs else None,
        redoc_url=None,
        openapi_url="/openapi.json" if settings.enable_docs else None,
    )
    app.state.settings = settings
    app.state.store = ContactStore(settings.contact_db_path, settings.contact_log_path)
    app.state.limiter = RateLimiter(settings.rate_limit_max, settings.rate_limit_window_seconds)
    app.state.admin_limiter = RateLimiter(settings.admin_rate_limit_max, settings.admin_rate_limit_window_seconds)

    if settings.ephemeral_salt:
        logger.warning("IP_HASH_SALT is not set: using a random per-process salt.")
    if settings.admin_key_too_short:
        logger.warning(
            "ADMIN_API_KEY is shorter than %s characters: the admin endpoint stays disabled.",
            ADMIN_KEY_MIN_LENGTH,
        )
    if not settings.smtp_enabled:
        logger.info("SMTP notifications disabled (SMTP_HOST / NOTIFY_TO not configured).")

    # Order matters: the last middleware added is the outermost one, so CORS
    # headers are also applied to 413 responses from the body limit.
    app.add_middleware(BodySizeLimitMiddleware, max_bytes=settings.max_body_bytes)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "X-API-Key"],
        max_age=600,
    )

    @app.exception_handler(RequestValidationError)
    async def validation_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
        errors = []
        for err in exc.errors():
            loc = [str(p) for p in err.get("loc", ()) if p != "body"]
            field = loc[-1] if loc else ""
            errors.append({"field": field, "label": _FIELD_LABELS.get(field, field), "message": _error_message(err)})
        return JSONResponse(
            status_code=422,
            content={"ok": False, "message": "Revisa los datos del formulario.", "errors": errors},
        )

    @app.get("/health", tags=["health"])
    def health() -> dict[str, str]:
        return {"status": "ok"}

    app.include_router(contact_router)
    return app


app = create_app()
