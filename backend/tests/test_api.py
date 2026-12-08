"""Automated API tests for the Bipin.dev portfolio backend."""

from fastapi.testclient import TestClient

from app.main import create_app


client = TestClient(create_app())


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    payload = response.json()
    assert payload["health"] == "/api/health"


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["app_name"] == "Bipin.dev Portfolio API"


def test_contact_endpoint_valid_submission():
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
    assert payload["status"] == "received"
    assert "Recruiter Name" in payload["message"]


def test_contact_endpoint_validation_errors():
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
