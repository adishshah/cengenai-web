import pytest
from fastapi.testclient import TestClient
from fastapi import HTTPException
from fastapi import FastAPI

import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
BACKEND_DIR = PROJECT_ROOT / "backend"

sys.path.insert(0, str(BACKEND_DIR))

import contact
from contact import _validate, ContactIn, _verify_turnstile, _send_email
app = FastAPI()
app.include_router(contact.router)
client = TestClient(app)

VALID = dict(
    name="Adish Test", email="test@example.com", company="TestCo",
    phone="+91 98765 43210", service="AI Agents",
    message="We need an AI enquiry assistant for our website.",
    contact_method="email", consent=True,
)


def test_valid_payload_has_no_errors():
    assert _validate(ContactIn(**VALID)) == {}


def test_invalid_email():
    errors = _validate(ContactIn(**{**VALID, "email": "not-an-email"}))
    assert "email" in errors


def test_missing_required_fields():
    errors = _validate(ContactIn(name="", email="", company="", service="", message="", consent=False))
    assert set(errors) == {"name", "email", "company", "service", "message", "consent"}


def test_honeypot_suppresses_submission(monkeypatch):
    monkeypatch.setattr(
        contact,
        "_send_email",
        lambda *a, **k: pytest.fail("Email must not be sent for honeypot submissions")
    )

    payload = {
        **VALID,
        "website": "http://spam.example"
    }

    response = client.post("/api/contact", json=payload)

    assert response.status_code == 200
    assert response.json() == {
        "ok": True,
        "delivered": False,
        "mode": "suppressed"
    }


def test_turnstile_invalid_token(monkeypatch):
    monkeypatch.setenv("TURNSTILE_SECRET_KEY", "2x0000000000000000000000000000000AA")  # always-fail test key
    assert _verify_turnstile("", "1.2.3.4") is False
    assert _verify_turnstile("dummy-token", "1.2.3.4") is False


def test_turnstile_not_configured_passes(monkeypatch):
    monkeypatch.delenv("TURNSTILE_SECRET_KEY", raising=False)
    assert _verify_turnstile("", "1.2.3.4") is True


def test_resend_api_failure(monkeypatch):
    monkeypatch.setenv("RESEND_API_KEY", "re_invalid_key_for_test")
    monkeypatch.setenv("CONTACT_FROM_EMAIL", "enquiries@cengenai.in")

    class R:
        status_code = 401
        text = '{"name":"validation_error","message":"Invalid API key"}'

    monkeypatch.setattr(contact.http, "post", lambda *a, **k: R())
    with pytest.raises(HTTPException) as ei:
        _send_email(ContactIn(**VALID))
    assert ei.value.status_code == 502


def test_missing_email_configuration_returns_503(monkeypatch):
    monkeypatch.delenv("RESEND_API_KEY", raising=False)
    monkeypatch.delenv("CONTACT_FROM_EMAIL", raising=False)

    monkeypatch.setattr(
        contact.http,
        "post",
        lambda *a, **k: pytest.fail("Resend must not be called without credentials")
    )

    with pytest.raises(HTTPException) as exc:
        _send_email(ContactIn(**VALID))

    assert exc.value.status_code == 503


def test_email_body_contains_all_fields():
    text, html = contact._email_body(ContactIn(**VALID))
    for needle in ["Adish Test", "test@example.com", "TestCo", "AI Agents", "Email", "IST"]:
        assert needle in text
        assert needle in html
