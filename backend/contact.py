"""POST /api/contact — preview mirror of the Cloudflare Pages Function.

Same validation, honeypot, Turnstile and Resend logic as
frontend/functions/api/contact.js. No database: nothing is stored;
email delivery goes to CONTACT_TO_EMAIL via Resend when configured.
"""
import logging
import os
import re
import time
from html import escape as html_escape
from collections import defaultdict
from datetime import datetime, timedelta, timezone

import requests as http
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api")

SERVICES = {"AI Agents", "Workflow Automation", "ERPNext & Frappe", "Custom Business Software", "Not sure yet"}
METHODS = {"email", "whatsapp", "call"}
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
PHONE_RE = re.compile(r"^\+?[0-9][0-9\s()\-]{5,19}$")
MIN_INTERVAL = 20  # seconds between submissions from one IP

_last_hit: dict[str, float] = defaultdict(float)


class ContactIn(BaseModel):
    name: str = ""
    email: str = ""
    company: str = ""
    phone: str = ""
    service: str = ""
    message: str = ""
    contact_method: str = "email"
    consent: bool = False
    website: str = ""  # honeypot
    turnstile_token: str = ""


def _clean(v: str, mx: int) -> str:
    return (v or "").strip()[:mx]


def _client_ip(request: Request) -> str:
    return request.headers.get("x-forwarded-for", "").split(",")[0].strip() or "local"


def _validate(d: ContactIn) -> dict:
    errors = {}
    if len(_clean(d.name, 100)) < 2:
        errors["name"] = "Please enter your name."
    if not EMAIL_RE.match(_clean(d.email, 200)):
        errors["email"] = "Please enter a valid business email."
    if len(_clean(d.company, 150)) < 2:
        errors["company"] = "Please enter your company."
    phone = _clean(d.phone, 30)
    if phone and not PHONE_RE.match(phone):
        errors["phone"] = "Please enter a valid phone number, or leave it blank."
    if _clean(d.service, 100) not in SERVICES:
        errors["service"] = "Please choose the service you need."
    msg = _clean(d.message, 4000)
    if len(msg) < 10 or len(d.message) > 4000:
        errors["message"] = "Please describe your project in a sentence or two."
    if d.contact_method not in METHODS:
        errors["contact_method"] = "Please choose how we should reply."
    if not d.consent:
        errors["consent"] = "Please tick the consent box to continue."
    return errors


def _verify_turnstile(token: str, ip: str) -> bool:
    secret = os.environ.get("TURNSTILE_SECRET_KEY", "")
    if not secret:
        return True  # not configured yet — honeypot + validation still active
    if not token:
        return False
    try:
        r = http.post(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            data={"secret": secret, "response": token, "remoteip": ip},
            timeout=8,
        )
        return bool(r.json().get("success"))
    except Exception:
        logger.exception("turnstile siteverify failed")
        return False


def _email_body(d: ContactIn) -> tuple[str, str]:
    ist = datetime.now(timezone(timedelta(hours=5, minutes=30)))
    submitted = ist.strftime("%d %b %Y, %H:%M IST")
    method = {"email": "Email", "whatsapp": "WhatsApp", "call": "Phone call"}.get(d.contact_method, d.contact_method)
    rows = [
        ("Full name", _clean(d.name, 100)),
        ("Business email", _clean(d.email, 200)),
        ("Company", _clean(d.company, 150)),
        ("Phone number", _clean(d.phone, 30) or "—"),
        ("Service required", _clean(d.service, 100)),
        ("Preferred contact method", method),
        ("Submitted", submitted),
    ]
    text = "New Website Enquiry — Cengen AI\n\n" + "\n".join(f"{k}: {v}" for k, v in rows)
    text += f"\n\nProject description:\n{_clean(d.message, 4000)}"
    trs = "".join(
    f"<tr><td style='padding:6px 14px 6px 0;color:#64748b;font-family:Arial,sans-serif;font-size:13px'>{html_escape(str(k), quote=True)}</td>"
    f"<td style='padding:6px 0;color:#0f172a;font-family:Arial,sans-serif;font-size:13px;font-weight:bold'>{html_escape(str(v), quote=True)}</td></tr>"
    for k, v in rows
)
    
    desc = _clean(d.message, 4000).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    html = (
        "<div style='font-family:Arial,sans-serif;max-width:560px'>"
        "<h2 style='color:#0f172a;font-size:18px'>New Website Enquiry — Cengen AI</h2>"
        f"<table style='border-collapse:collapse'>{trs}</table>"
        "<p style='margin:16px 0 4px;color:#64748b;font-size:13px'>Project description</p>"
        f"<p style='white-space:pre-wrap;color:#0f172a;font-size:14px;line-height:1.6'>{desc}</p>"
        "</div>"
    )
    return text, html


def _send_email(d: ContactIn) -> dict:
    api_key = os.environ.get("RESEND_API_KEY", "")
    to = os.environ.get("CONTACT_TO_EMAIL", "hello@cengenai.in")
    from_addr = os.environ.get("CONTACT_FROM_EMAIL", "")
    if not api_key or not from_addr:
      logger.error("Contact form unavailable: email service is not configured.")

      raise HTTPException(
        status_code=503,
        detail={
            "message": (
                "Our enquiry form is temporarily unavailable. "
                "Please contact us directly at hello@cengenai.in "
                "or through WhatsApp."
            )
        }
    )
    text, html = _email_body(d)
    r = http.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
        json={
            "from": from_addr,
            "to": [to],
            "subject": "New Website Enquiry — Cengen AI",
            "text": text,
            "html": html,
        },
        timeout=10,
    )
    if r.status_code >= 400:
        logger.error("resend rejected enquiry: %s %s", r.status_code, r.text[:300])
        raise HTTPException(status_code=502, detail={"message": "Email delivery failed — please try again or use WhatsApp."})
    return {"delivered": True, "mode": "email"}


@router.post("/contact")
async def submit_contact(payload: ContactIn, request: Request):
    ip = _client_ip(request)

    # honeypot: bots get a fake success, nothing is sent
    if _clean(payload.website, 200):
        return {"ok": True, "delivered": False, "mode": "suppressed"}

    errors = _validate(payload)
    if errors:
        raise HTTPException(status_code=400, detail={"message": "Please fix the highlighted fields.", "errors": errors})

    now = time.monotonic()
    if now - _last_hit[ip] < MIN_INTERVAL:
        raise HTTPException(status_code=429, detail={"message": "Duplicate submission — please wait a moment before sending again."})
    _last_hit[ip] = now

    if not _verify_turnstile(payload.turnstile_token, ip):
        raise HTTPException(status_code=400, detail={"message": "Spam check failed — please retry the verification box."})

    return {"ok": True, **_send_email(payload)}
