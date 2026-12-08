/* Cloudflare Pages Function — POST /api/contact
   Lives at frontend/functions/api/contact.js so the Pages project root is the
   frontend/ directory (build command `yarn build`, output `build`).

   Env vars (Cloudflare dashboard → Pages → Settings → Environment variables,
   and locally in frontend/.dev.vars — git-ignored):
     RESEND_API_KEY        required to send email
     CONTACT_TO_EMAIL      hello@cengenai.in
     CONTACT_FROM_EMAIL    a sender on a domain verified with Resend
     TURNSTILE_SECRET_KEY  optional — verification activates when set

   No database. Nothing is stored. */

const SERVICES = ["AI Agents", "Workflow Automation", "ERPNext & Frappe", "Custom Business Software", "Not sure yet"];
const METHODS = ["email", "whatsapp", "call"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s()\-]{5,19}$/;
const MIN_INTERVAL = 20; // seconds per IP

// Per-isolate memory: a light second layer; Turnstile is the primary abuse control.
const lastHit = new Map();

const clean = (v, mx) => String(v ?? "").trim().slice(0, mx);

function validate(d) {
  const errors = {};
  if (clean(d.name, 100).length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(clean(d.email, 200))) errors.email = "Please enter a valid business email.";
  if (clean(d.company, 150).length < 2) errors.company = "Please enter your company.";
  const phone = clean(d.phone, 30);
  if (phone && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number, or leave it blank.";
  if (!SERVICES.includes(clean(d.service, 100))) errors.service = "Please choose the service you need.";
  const msg = clean(d.message, 4000);
  if (msg.length < 10 || String(d.message ?? "").length > 4000)
    errors.message = "Please describe your project in a sentence or two.";
  if (!METHODS.includes(d.contact_method)) errors.contact_method = "Please choose how we should reply.";
  if (!d.consent) errors.consent = "Please tick the consent box to continue.";
  return errors;
}

async function verifyTurnstile(token, ip, env) {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured — honeypot + validation stay active
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = await res.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function emailBody(d) {
  const submitted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date());
  const method = { email: "Email", whatsapp: "WhatsApp", call: "Phone call" }[d.contact_method] || d.contact_method;
  const rows = [
    ["Full name", clean(d.name, 100)],
    ["Business email", clean(d.email, 200)],
    ["Company", clean(d.company, 150)],
    ["Phone number", clean(d.phone, 30) || "—"],
    ["Service required", clean(d.service, 100)],
    ["Preferred contact method", method],
    ["Submitted", submitted],
  ];
  const text =
    "New Website Enquiry — Cengen AI\n\n" +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nProject description:\n${clean(d.message, 4000)}`;
  const trs = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#64748b;font-family:Arial,sans-serif;font-size:13px">${k}</td>` +
        `<td style="padding:6px 0;color:#0f172a;font-family:Arial,sans-serif;font-size:13px;font-weight:bold">${escapeHtml(v)}</td></tr>`
    )
    .join("");
  const html =
    "<div style='font-family:Arial,sans-serif;max-width:560px'>" +
    "<h2 style='color:#0f172a;font-size:18px'>New Website Enquiry — Cengen AI</h2>" +
    `<table style="border-collapse:collapse">${trs}</table>` +
    "<p style='margin:16px 0 4px;color:#64748b;font-size:13px'>Project description</p>" +
    `<p style='white-space:pre-wrap;color:#0f172a;font-size:14px;line-height:1.6'>${escapeHtml(clean(d.message, 4000))}</p>` +
    "</div>";
  return { text, html };
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const json = (status, body) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json(400, { ok: false, detail: { message: "Invalid request." } });
  }

  // honeypot: bots get a fake success, nothing is sent
  if (clean(payload.website, 200)) return json(200, { ok: true, delivered: false, mode: "suppressed" });

  const errors = validate(payload);
  if (Object.keys(errors).length)
    return json(400, { ok: false, detail: { message: "Please fix the highlighted fields.", errors } });

  const now = Date.now();
  const last = lastHit.get(ip) || 0;
  if (now - last < MIN_INTERVAL * 1000)
    return json(429, { ok: false, detail: { message: "Duplicate submission — please wait a moment before sending again." } });
  lastHit.set(ip, now);

  if (!(await verifyTurnstile(payload.turnstile_token, ip, env)))
    return json(400, { ok: false, detail: { message: "Spam check failed — please retry the verification box." } });

  const apiKey = env.RESEND_API_KEY;
const to = env.CONTACT_TO_EMAIL || "hello@cengenai.in";
const from = env.CONTACT_FROM_EMAIL;

if (!apiKey || !from) {
  console.error("Contact form unavailable: email service is not configured.");

  return json(503, {
    ok: false,
    detail: {
      message:
        "Our enquiry form is temporarily unavailable. Please contact us directly at hello@cengenai.in or through WhatsApp."
    }
  });
}

  const { text, html } = emailBody(payload);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: "New Website Enquiry — Cengen AI",
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("resend rejected enquiry:", res.status, (await res.text()).slice(0, 300));
    return json(502, { ok: false, detail: { message: "Email delivery failed — please try again or use WhatsApp." } });
  }
  return json(200, { ok: true, delivered: true, mode: "email" });
}
