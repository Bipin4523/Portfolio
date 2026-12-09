"""
Pydantic request and response schemas for Bipin.dev API endpoints.

All incoming API payloads are validated here to ensure safe input bounds
and clear 422 validation errors.
"""

import re
from typing import Literal
from pydantic import BaseModel, Field, field_validator


EMAIL_REGEX = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")


class HealthResponse(BaseModel):
    """Backend health check payload (never reveals API keys)."""

    status: Literal["ok"]
    app_name: str
    version: str
    email_configured: bool


class ContactRequest(BaseModel):
    """Validated contact form submission from the portfolio website."""

    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    subject: str = Field(..., min_length=3, max_length=150)
    message: str = Field(..., min_length=10, max_length=2000)

    @field_validator("name", "subject", "message")
    @classmethod
    def strip_text_fields(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot contain only whitespace.")
        return cleaned

    @field_validator("email")
    @classmethod
    def validate_email_format(cls, value: str) -> str:
        cleaned = value.strip()
        if not EMAIL_REGEX.match(cleaned):
            raise ValueError("Please provide a valid email address.")
        return cleaned


class ContactResponse(BaseModel):
    """Confirmation returned after contact email delivery succeeds."""

    status: Literal["sent"]
    message: str
