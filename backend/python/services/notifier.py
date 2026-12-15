"""Optional e-mail notification of new contact requests (SMTP, stdlib only).

Runs inside a FastAPI BackgroundTask after the response is sent. It is a no-op
when SMTP is not configured, and every failure is logged and swallowed so it
can never break or delay the request.
"""

import logging
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formataddr, make_msgid
from typing import Any

from core.config import Settings

logger = logging.getLogger("ajsystem.notifier")


def build_message(settings: Settings, record: dict[str, Any]) -> EmailMessage:
    sender = settings.smtp_from or settings.smtp_user
    msg = EmailMessage()
    msg["Subject"] = f"Nueva solicitud de contacto {record['id']} - {record['company']}"[:200]
    msg["From"] = sender
    msg["To"] = ", ".join(settings.notify_to)
    msg["Reply-To"] = formataddr((record["full_name"], record["email"]))
    msg["Message-ID"] = make_msgid(domain=sender.split("@")[-1] if "@" in sender else None)

    lines = [
        "Se recibió una nueva solicitud desde el formulario del sitio web.",
        "",
        f"Referencia:        {record['id']}",
        f"Fecha (UTC):       {record['created_at']}",
        f"Nombre completo:   {record['full_name']}",
        f"Empresa:           {record['company']}",
        f"Cargo:             {record.get('position') or '-'}",
        f"Correo:            {record['email']}",
        f"Teléfono:          {record['phone']}",
        f"Servicio:          {record['service']}",
        f"Página de origen:  {record.get('page') or '-'}",
        "",
        "Descripción de la necesidad:",
        record["message"],
        "",
        "Autorización de tratamiento de datos (Ley 1581 de 2012): Sí",
        "Acepta recibir información comercial: " + ("Sí" if record.get("marketing_opt_in") else "No"),
        "",
        "Responde directamente a este correo para contactar al solicitante.",
    ]
    msg.set_content("\n".join(lines))
    return msg


def send_notification(settings: Settings, record: dict[str, Any]) -> bool:
    """Send the notification. Returns True on success; never raises."""
    if not settings.smtp_enabled:
        return False
    try:
        msg = build_message(settings, record)
        context = ssl.create_default_context()
        timeout = settings.smtp_timeout_seconds
        if settings.smtp_ssl:
            server: smtplib.SMTP = smtplib.SMTP_SSL(
                settings.smtp_host, settings.smtp_port, timeout=timeout, context=context
            )
        else:
            server = smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=timeout)
        with server:
            if settings.smtp_starttls and not settings.smtp_ssl:
                server.starttls(context=context)
            if settings.smtp_user:
                server.login(settings.smtp_user, settings.smtp_password)
            server.send_message(msg)
        logger.info("Notification sent for %s", record.get("id"))
        return True
    except Exception:  # noqa: BLE001 - must never propagate
        logger.exception("Could not send notification for %s", record.get("id"))
        return False
