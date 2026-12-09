"""Contact form submission endpoint sending inquiries to Bipin's inbox."""

from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings, get_settings
from app.models import ContactRequest, ContactResponse
from app.services.email_service import (
    EmailConfigError,
    EmailDeliveryError,
    send_contact_email,
)


router = APIRouter(prefix="/api", tags=["Contact"])


@router.post("/contact", response_model=ContactResponse)
async def submit_contact_message(
    payload: ContactRequest,
    settings: Settings = Depends(get_settings),
) -> ContactResponse:
    """
    Validate incoming portfolio contact inquiries and forward them via Resend.
    """
    try:
        await send_contact_email(settings=settings, payload=payload)
    except EmailConfigError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc
    except EmailDeliveryError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(exc),
        ) from exc

    return ContactResponse(
        status="sent",
        message=(
            f"Thank you, {payload.name}! Your message regarding "
            f"'{payload.subject}' has been sent directly to Bipin's inbox."
        ),
    )
