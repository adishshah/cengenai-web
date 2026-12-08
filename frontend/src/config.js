/* Central configuration — verified business details.
   An empty string hides the matching button/section entirely.
   SITE_URL stays empty until cengenai.in is connected and verified;
   canonical/og:url/sitemap stay unset until then. */
export const CONFIG = {
  SITE_URL: "",                 // set once https://cengenai.in is live and verified
  BUSINESS_EMAIL: "hello@cengenai.in",
  WHATSAPP_NUMBER: "917041793183",
  BOOKING_URL: "",              // empty hides the booking button
  LINKEDIN_URL: "",             // empty hides the LinkedIn link — add only a verified company profile
  FOUNDER_NAME: "Adish Shah",
  FOUNDER_ROLE: "Founder, Cengen AI",
  FOUNDER_BIO:
    "Adish is a technologist who cares about one thing above all: making businesses run more efficiently. He believes well-built systems can cut operating costs by as much as 20%, and he builds Cengen AI around that goal.",
  FOUNDER_HIGHLIGHTS: [
    { label: "Approach", value: "Leads every engagement personally" },
    { label: "Scope", value: "From the first process map to the live system" },
    { label: "Focus", value: "Efficiency and lower operating cost" },
  ],
  LOCATION: "Surat, Gujarat, India",
};

export const EMAIL_OK = /^\S+@\S+\.\S+$/.test(CONFIG.BUSINESS_EMAIL);
export const WHATSAPP_OK = /^\d{8,}$/.test(CONFIG.WHATSAPP_NUMBER);
export const URL_OK = (u) => /^https:\/\//.test(u);

export const LINKS = {
  email: EMAIL_OK ? `mailto:${CONFIG.BUSINESS_EMAIL}` : "",
  whatsapp: WHATSAPP_OK
    ? `https://wa.me/${CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "")}`
    : "",
  booking: URL_OK(CONFIG.BOOKING_URL) ? CONFIG.BOOKING_URL : "",
  linkedin: URL_OK(CONFIG.LINKEDIN_URL) ? CONFIG.LINKEDIN_URL : "",
};

export const CONTACT_AVAILABLE = Boolean(LINKS.email || LINKS.whatsapp || LINKS.booking);

/* Enquiry form target — the Cloudflare Pages Function (production) or the
   FastAPI mirror (preview) both serve POST /api/contact. */
export const CONTACT_ENDPOINT = `${process.env.REACT_APP_BACKEND_URL || ""}/api/contact`;

/* Optional Cloudflare Turnstile (set REACT_APP_TURNSTILE_SITE_KEY to enable).
   Empty key = widget hidden; honeypot + server validation stay active. */
export const TURNSTILE_SITE_KEY = process.env.REACT_APP_TURNSTILE_SITE_KEY || "";