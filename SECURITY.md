# Cengen AI — Security Notes

Status: implemented and reviewed for a static marketing site with a single
email-only enquiry endpoint (no database, no permanent lead storage).
Last review: this pre-launch pass.

## Implemented

**Secrets**
- No API keys, tokens or provider configuration in frontend code. The React
  bundle contains no secrets; `REACT_APP_TURNSTILE_SITE_KEY` (if set) is the
  public Turnstile site key only.
- Resend and Turnstile secret keys live exclusively in Cloudflare Pages
  environment variables (and local `frontend/.dev.vars`, which is git-ignored).

**Enquiry endpoint (`POST /api/contact`)**
- Server-side validation on both implementations (Cloudflare Pages Function
  `frontend/functions/api/contact.js` in production; FastAPI mirror
  `backend/contact.py` in preview): required fields, email format, phone
  format, service whitelist, 10–4000 char description, consent required,
  length caps on every field.
- Honeypot field (`website`) — bots receive a fake success; nothing is sent.
- Cloudflare Turnstile server-side verification (active when
  `TURNSTILE_SECRET_KEY` is set); missing/invalid token → 400.
- Per-IP duplicate-submission throttle (20 s) plus a disabled submit button
  while a request is in flight.
- Submitted content is escaped before being placed in the notification email
  HTML; content is sent only to `CONTACT_TO_EMAIL` via the Resend REST API.
- No database. Nothing is stored; per-IP timestamps live only in memory.
- Failures return structured errors; the Resend API key is never echoed back.

**XSS / injection**
- React escapes rendered strings by default; no `dangerouslySetInnerHTML`
  anywhere in the codebase; no `eval`, no dynamic script insertion. The only
  script loaded dynamically is Cloudflare Turnstile from a fixed HTTPS origin.
- Demo inputs are plain strings, length-limited, and only rendered as text.

**Headers** (`frontend/public/_headers`, applied by Cloudflare Pages)
- `Content-Security-Policy`: `default-src 'self'; script-src 'self'
  https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'
  https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com;
  frame-src https://challenges.cloudflare.com; base-uri 'self'; form-action
  'self'; frame-ancestors 'none'; object-src 'none'`
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`
  (camera/microphone/geolocation/FLoC off), HSTS with `includeSubDomains`.

**Third-party dependencies**
- React ecosystem (react, framer-motion, lenis, lucide-react), Google Fonts,
  and — only when Turnstile is enabled — Cloudflare Turnstile. No analytics,
  no ads. All images self-hosted.

**Animation security**
- The intro is a Canvas-2D engine with no external asset loading and no
  dynamic code evaluation. Nothing is fetched at runtime.

## Known, conscious exceptions

- `style-src 'unsafe-inline'`: framer-motion injects `<style>` tags at runtime;
  nonces are impractical for a static host without edge rewrites. Style
  injection is a low-severity vector; revisit if the threat model grows.
- CSP additions for `challenges.cloudflare.com` are required by Turnstile and
  kept to exactly the three directives the widget needs.
- The per-IP throttle is per-isolate memory; Turnstile (once enabled) is the
  primary abuse control. If abuse becomes a real problem, add a Cloudflare
  WAF rate-limiting rule on `/api/contact`.

## Not implemented / limitations

- No automated security scanning is configured.
- CSP should be re-verified after the first production deploy (headers only
  apply once the `_headers` file reaches Cloudflare Pages).

## Verified during this build

- Production bundle contains no secrets (grep audit of the build output).
- Server-side validation, honeypot, duplicate throttle and Turnstile-failure
  paths tested against the preview mirror (`curl`); Resend delivery tested
  once `RESEND_API_KEY`/`CONTACT_FROM_EMAIL` are configured.
- No `dangerouslySetInnerHTML` / `eval` / `new Function` in `src/` (grep).
