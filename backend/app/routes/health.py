"""Health check endpoint so the frontend can verify backend status."""

from fastapi import APIRouter, Depends

from app.config import Settings, get_settings
from app.models import HealthResponse


router = APIRouter(prefix="/api", tags=["Health"])


@router.get("/health", response_model=HealthResponse)
async def health_check(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Return service status and version."""
    return HealthResponse(
        status="ok",
        app_name=settings.app_name,
        version=settings.app_version,
    )
