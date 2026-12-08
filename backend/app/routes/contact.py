"""Contact form submission endpoint with Pydantic validation."""

from fastapi import APIRouter

from app.models import ContactRequest, ContactResponse


router = APIRouter(prefix="/api", tags=["Contact"])


@router.post("/contact", response_model=ContactResponse)
async def submit_contact_message(payload: ContactRequest) -> ContactResponse:
    """
    Validate incoming portfolio contact inquiries.

    Note for deployment: You can connect an email provider (such as Resend,
    SendGrid, or SMTP via environment variables) right inside this handler.
    """
    return ContactResponse(
        status="received",
        message=(
            f"Thank you, {payload.name}! Your inquiry regarding "
            f"'{payload.subject}' has been validated and received."
        ),
    )
