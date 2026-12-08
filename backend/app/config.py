"""
Application configuration loader for the Bipin.dev backend.

Uses Pydantic Settings so environment variables from `backend/.env` are
validated automatically and never hardcoded in source files.
"""

from functools import lru_cache
from pathlib import Path
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


# Resolve backend/.env regardless of the directory where uvicorn is launched
BACKEND_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    """Typed environment settings for the portfolio API."""

    app_name: str = "Bipin.dev Portfolio API"
    app_version: str = "1.0.0"
    app_env: str = Field(default="development")

    # Comma-separated list of allowed frontend origins for CORS
    cors_origins: str = Field(
        default="http://localhost:5173,http://127.0.0.1:5173"
    )

    model_config = SettingsConfigDict(
        env_file=str(BACKEND_DIR / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        """Convert comma-separated CORS_ORIGINS into a clean list of URLs."""
        return [
            origin.strip()
            for origin in self.cors_origins.split(",")
            if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    """Return a cached Settings instance so .env is parsed once per process."""
    return Settings()
