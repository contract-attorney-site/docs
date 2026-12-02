# sa.arabiccontracts.com — موقع صياغة العقود

Static site (GitHub Pages) for the contract-drafting service. Arabic RTL, no build step on the server.

## Generators (never hand-edit built HTML)

- `/tmp/g/gen3.py` — generates all 70 pages + `style.css` + `site.js` + `sitemap.xml` + `robots.txt` + `CNAME`. Run FIRST.
- `/tmp/g/genlib.py` — generates `library.html` (1046-entry legal library), injects the library nav link into all pages, patches sitemap. Run SECOND.
- `/tmp/g/check.py` — smoke test + internal link checker. Run after the generators; must print ALL CHECKS PASS.

## Design tokens

- Navy `#12203d` / `#1d3560`, gold `#e8a020` / `#f5b73f`, ink `#1a2238`, muted `#4a5468`, bg `#f4f6fb`.
- Font: Tajawal self-hosted in `/fonts/` (woff2, arabic+latin subsets, weights 400/700/800), `font-display:swap`.
- Card images: `/img/*.jpg` + `.webp` (picture element, width/height 400×400, lazy). Baked Arabic titles in images must match card labels.

## Conventions

- USD-only claims; no licence/SAR/delivery-time/translation/secure-payment claims; no fake reviews; men only in people imagery.
- WhatsApp float button: 50px circle bottom-start, safe-area aware, pulse ×3, never covers content.
- Cache-bust: bump `STYLEV` in gen3.py on every CSS/JS change (it versions style.css and site.js).
- After push, GitHub Pages takes ~20-30s; verify with `?v=N` and a DOM marker before screenshots.

## Analytics

GoatCounter (`mashroo1`), path-prefixed `/sa`. View counter only on homepage. `site.js` sends a `wa-click` event for WhatsApp CTA clicks.
