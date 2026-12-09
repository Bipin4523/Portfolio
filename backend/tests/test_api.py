"""Automated API tests for the Bipin.dev portfolio backend."""

from fastapi.testclient import TestClient

from app.config import Settings, get_settings
from app.main import create_app
from app.services.email_service import EmailDeliveryError


def _make_client(settings_override: Settings | None = None) -> TestClient:
    app = create_app()
    if settings_override is not None:
        app.dependency_overrides[get_settings] = lambda: settings_override
    return TestClient(app)


def test_root_endpoint():
    client = _make_client()
    response = client.get("/")
    assert response.status_code == 200
    payload = response.json()
    assert payload["health"] == "/api/health"


def test_health_endpoint():
    client = _make_client(Settings(resend_api_key=""))
    response = client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["app_name"] == "Bipin.dev Portfolio API"
    assert payload["email_configured"] is False


def test_contact_endpoint_sends_email_when_configured(monkeypatch):
    captured = {}

    async def mock_send_email(settings, payload):
        captured["to"] = settings.contact_to_email
        captured["from_visitor"] = payload.email
        return "mock_email_id_123"

    monkeypatch.setattr(
        "app.routes.contact.send_contact_email",
        mock_send_email,
    )

    client = _make_client(
        Settings(
            resend_api_key="re_test_mock_key",
            contact_to_email="pusuluribipin@gmail.com",
        )
    )
    response = client.post(
        "/api/contact",
        json={
            "name": "Recruiter Name",
            "email": "recruiter@company.com",
            "subject": "Internship Opportunity",
            "message": "Hello Bipin, we reviewed your portfolio and would like to connect.",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "sent"
    assert "Recruiter Name" in payload["message"]
    assert captured["to"] == "pusuluribipin@gmail.com"
    assert captured["from_visitor"] == "recruiter@company.com"


def test_contact_endpoint_missing_api_key_returns_503():
    client = _make_client(Settings(resend_api_key=""))
    response = client.post(
        "/api/contact",
        json={
            "name": "Recruiter Name",
            "email": "recruiter@company.com",
            "subject": "Internship Opportunity",
            "message": "Hello Bipin, testing missing API key handling.",
        },
    )
    assert response.status_code == 503
    assert "not configured" in response.json()["detail"].lower()


def test_contact_endpoint_provider_error_returns_502(monkeypatch):
    async def mock_failing_send(settings, payload):
        raise EmailDeliveryError("Email provider rejected the request with status 403.")

    monkeypatch.setattr(
        "app.routes.contact.send_contact_email",
        mock_failing_send,
    )

    client = _make_client(Settings(resend_api_key="re_test_mock_key"))
    response = client.post(
        "/api/contact",
        json={
            "name": "Recruiter Name",
            "email": "recruiter@company.com",
            "subject": "Internship Opportunity",
            "message": "Hello Bipin, testing provider failure handling.",
        },
    )
    assert response.status_code == 502
    assert "rejected" in response.json()["detail"].lower()


def test_contact_endpoint_validation_errors():
    client = _make_client()

    invalid_email = client.post(
        "/api/contact",
        json={
            "name": "Recruiter",
            "email": "not-an-email",
            "subject": "Hello",
            "message": "Valid length message here.",
        },
    )
    assert invalid_email.status_code == 422

    blank_message = client.post(
        "/api/contact",
        json={
            "name": "Recruiter",
            "email": "recruiter@company.com",
            "subject": "Hello",
            "message": "   ",
        },
    )
    assert blank_message.status_code == 422
