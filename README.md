# Cengen AI — Pre-launch Implementation

React (CRA + CRACO) + Tailwind + Framer Motion + Lenis, deployed on Cloudflare Pages.

## Contact & enquiry

- Central config: `frontend/src/config.js` — `hello@cengenai.in`, WhatsApp `917041793183`.
  `SITE_URL`, `BOOKING_URL`, `LINKEDIN_URL` stay empty until verified; empty values hide their UI.
- Enquiry form posts to `POST /api/contact` (no mailto). Production endpoint:
  Cloudflare Pages Function at `frontend/functions/api/contact.js`.
  Preview mirror: FastAPI at `backend/contact.py`. No database anywhere — enquiries are
  delivered to `hello@cengenai.in` by email (Resend) only.

## Environment variables (Cloudflare Pages → Settings → Environment variables)

| Variable | Value | Notes |
|---|---|---|
| `RESEND_API_KEY` | `re_…` | Resend dashboard → API Keys |
| `CONTACT_TO_EMAIL` | `hello@cengenai.in` | |
| `CONTACT_FROM_EMAIL` | `enquiries@cengenai.in` | must be on a domain verified with Resend |
| `TURNSTILE_SECRET_KEY` | `0x…` | optional; Turnstile activates when set |

Add `REACT_APP_TURNSTILE_SITE_KEY` to the **build** environment (and `REACT_APP_BACKEND_URL`
is only used by the preview; production posts to same-origin `/api/contact`).

For local Wrangler testing: `cp frontend/.dev.vars.example frontend/.dev.vars`, edit values.
`.dev.vars` is git-ignored.

## Resend setup

1. Sign up at resend.com → **Domains → Add Domain** → `cengenai.in`.
2. Add the DNS records Resend shows (SPF: TXT `send` subdomain; DKIM: TXT `resend._domainkey`;
   DMARC: TXT `_dmarc`; optional MX for `send.cengenai.in`). Wait for status **Verified**.
3. **API Keys → Create API Key** → `re_…` → set as `RESEND_API_KEY` in Cloudflare.
4. Set `CONTACT_FROM_EMAIL` to any address on the verified domain, e.g.
   `enquiries@cengenai.in` (it does not need to be a real mailbox; replies go to the
   visitor's own email address in the form data).

## Cloudflare Turnstile setup

1. dash.cloudflare.com → **Turnstile → Add site** → hostname `cengenai.in` (+ preview domain if desired).
2. Copy the **Site Key** → Cloudflare Pages build env var `REACT_APP_TURNSTILE_SITE_KEY`.
3. Copy the **Secret Key** → Pages env var `TURNSTILE_SECRET_KEY` (and `frontend/.dev.vars` locally).
4. Leave both unset to run with honeypot + server-side validation only.

## Deployment (Cloudflare Pages)

- Pages project root: `frontend/`
- Build command: `yarn build`
- Build output directory: `build`
- Functions: auto-detected from `frontend/functions/` (serves `POST /api/contact`)
- `public/_headers` ships the CSP/security headers. CSP already allows Turnstile
  (`challenges.cloudflare.com` in `script-src`, `frame-src`, `connect-src`).

Local function test:

```bash
cd frontend
npx wrangler pages dev build --compatibility-date=2024-01-01
# then: curl -X POST http://127.0.0.1:8788/api/contact -H 'Content-Type: application/json' -d '{"name":"A B","email":"a@b.co","company":"C","service":"AI Agents","message":"Tell us more please","contact_method":"email","consent":true}'
```

## SEO / brand assets

- `public/favicon.svg` (official mark), `public/assets/brand/apple-touch-icon.png`,
  `public/og.png` (1200×630, built from the official logo).
- Canonical/`og:url`/sitemap stay unset until `cengenai.in` is connected — then set
  `SITE_URL` in `frontend/src/config.js` and update `public/sitemap.xml` + `index.html`.

## Security

See `SECURITY.md` (repo root). Secrets never enter the React bundle; only
`REACT_APP_*` build vars do, and only the Turnstile **site** key belongs there.
