"""
Transactional email delivery service using the Resend REST API.

Sends validated portfolio contact form inquiries directly to Bipin's email
inbox while keeping the Resend API key strictly on the backend.
"""

import html
import httpx

from app.config import Settings
from app.models import ContactRequest


RESEND_EMAILS_ENDPOINT = "https://api.resend.com/emails"
PLACEHOLDER_PREFIXES = ("your_", "replace_", "example", "changeme")


class EmailConfigError(Exception):
    """Raised when Resend API configuration is missing."""


class EmailDeliveryError(Exception):
    """Raised when Resend fails to accept or deliver the email."""


def has_configured_email(settings: Settings) -> bool:
    """Return True only when a non-placeholder Resend API key is present."""
    key = settings.resend_api_key.strip()
    if not key:
        return False
    lowered = key.lower()
    return not any(lowered.startswith(prefix) for prefix in PLACEHOLDER_PREFIXES)


def _build_html_body(payload: ContactRequest) -> str:
    """Build a clean, XSS-safe HTML email body for the contact inquiry."""
    safe_name = html.escape(payload.name)
    safe_email = html.escape(payload.email)
    safe_subject = html.escape(payload.subject)
    safe_message = html.escape(payload.message).replace("\n", "<br />")

    return (
        "<div style=\"font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;\">"
        "<h2 style=\"color: #2563eb; margin-bottom: 12px;\">New Message from Bipin.dev Portfolio</h2>"
        "<table style=\"width: 100%; border-collapse: collapse; margin-bottom: 16px;\">"
        f"<tr><td style=\"padding: 6px 0; font-weight: bold; width: 90px;\">From:</td><td>{safe_name}</td></tr>"
        f"<tr><td style=\"padding: 6px 0; font-weight: bold;\">Email:</td><td><a href=\"mailto:{safe_email}\">{safe_email}</a></td></tr>"
        f"<tr><td style=\"padding: 6px 0; font-weight: bold;\">Subject:</td><td>{safe_subject}</td></tr>"
        "</table>"
        "<div style=\"background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px;\">"
        f"<p style=\"margin: 0;\">{safe_message}</p>"
        "</div>"
        "<p style=\"margin-top: 16px; font-size: 12px; color: #64748b;\">"
        "Tip: Click Reply in your inbox to respond directly to the sender."
        "</p>"
        "</div>"
    )


async def send_contact_email(
    settings: Settings, payload: ContactRequest
) -> str:
    """
    Send the contact inquiry through Resend and return the Resend message ID.
    """
    if not has_configured_email(settings):
        raise EmailConfigError(
            "Email service is not configured. Set RESEND_API_KEY in backend/.env."
        )

    plain_text = (
        f"New message from Bipin.dev Portfolio\n\n"
        f"From: {payload.name} <{payload.email}>\n"
        f"Subject: {payload.subject}\n\n"
        f"Message:\n{payload.message}\n"
    )

    body = {
        "from": settings.resend_from_email.strip(),
        "to": [settings.contact_to_email.strip()],
        "reply_to": payload.email,
        "subject": f"[Bipin.dev] {payload.subject}",
        "html": _build_html_body(payload),
        "text": plain_text,
    }

    headers = {
        "Authorization": f"Bearer {settings.resend_api_key.strip()}",
        "Content-Type": "application/json",
    }

    try:
        async with httpx.AsyncClient(
            timeout=settings.email_timeout_seconds
        ) as client:
            response = await client.post(
                RESEND_EMAILS_ENDPOINT, json=body, headers=headers
            )
            response.raise_for_status()
            data = response.json()
    except httpx.TimeoutException as exc:
        raise EmailDeliveryError(
            "Email service timed out. Please try again in a moment."
        ) from exc
    except httpx.HTTPStatusError as exc:
        detail = ""
        try:
            err_json = exc.response.json()
            detail = err_json.get("message", "")
        except ValueError:
            detail = ""
        suffix = f" ({detail})" if detail else ""
        raise EmailDeliveryError(
            f"Email provider rejected the request with status {exc.response.status_code}{suffix}."
        ) from exc
    except httpx.RequestError as exc:
        raise EmailDeliveryError(
            "Unable to reach the email delivery service."
        ) from exc
    except ValueError as exc:
        raise EmailDeliveryError(
            "Received an unexpected response from the email provider."
        ) from exc

    return str(data.get("id", "queued"))
