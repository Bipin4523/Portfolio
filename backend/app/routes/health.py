"""Health check endpoint so the frontend can verify backend status."""

from fastapi import APIRouter, Depends

from app.config import Settings, get_settings
from app.models import HealthResponse
from app.services.email_service import has_configured_email


router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health", response_model=HealthResponse)
async def health_check(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Return service status and email readiness without exposing secrets."""
    return HealthResponse(
        status="ok",
        app_name=settings.app_name,
        version=settings.app_version,
        email_configured=has_configured_email(settings),
    )
