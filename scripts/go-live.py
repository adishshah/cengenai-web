#!/usr/bin/env python3
"""Run ONLY after the domain is registered and connected to Cloudflare Pages.
Usage: python3 scripts/go-live.py https://cengenai.in   (run from the repo root)
Sets SITE_URL, canonical/Open Graph/Twitter URLs, sitemap.xml and robots.txt
for the React build (edits frontend/public/, then rebuild)."""
import re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
pub = root / "frontend" / "public"

url = (sys.argv[1] if len(sys.argv) > 1 else "").rstrip("/")
if not re.fullmatch(r"https://[a-z0-9.-]+\.[a-z]{2,}", url):
    sys.exit("Usage: python3 scripts/go-live.py https://cengenai.in")

h = pub / "index.html"
s = h.read_text(encoding="utf-8")
tags = (
    f'<link rel="canonical" href="{url}/">\n'
    f'<meta property="og:url" content="{url}/">\n'
    f'<meta property="og:image" content="{url}/og.png">\n'
    f'<meta name="twitter:image" content="{url}/og.png">'
)
if "<!--SEO-->" in s:
    s = re.sub(r"<!--SEO-->.*?<!--/SEO-->", lambda m: f"<!--SEO-->\n{tags}\n<!--/SEO-->", s, flags=re.S)
else:
    s = s.replace("</head>", f"{tags}\n</head>")
h.write_text(s, encoding="utf-8")

# keep src/config.js in sync
cfg = root / "frontend" / "src" / "config.js"
c = cfg.read_text(encoding="utf-8")
c = re.sub(r'SITE_URL: ".*?"', f'SITE_URL: "{url}"', c)
cfg.write_text(c, encoding="utf-8")

(pub / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    f"  <url><loc>{url}/</loc></url>\n"
    "</urlset>\n",
    encoding="utf-8",
)
(pub / "robots.txt").write_text(
    f"User-agent: *\nAllow: /\n\nSitemap: {url}/sitemap.xml\n", encoding="utf-8"
)
print("Done. Rebuild the frontend (yarn build) and redeploy.")
print("Ensure og.png (1200x630) exists in frontend/public/.")
