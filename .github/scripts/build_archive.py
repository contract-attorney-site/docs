#!/usr/bin/env python3
"""Rebuild archive.html for sa.arabiccontracts.com from the live sitemap."""
import html
import re
import urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE = "https://legal.arabiccontracts.com"
UA = {"User-Agent": "Mozilla/5.0 (archive-builder)"}
SKIP = {"", "404.html", "testimonials.html", "types.html"}


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode("utf-8", "ignore")


def title(url):
    try:
        h = get(url)
        m = re.search(r"<title>(.*?)</title>", h, re.S)
        t = m.group(1).split("|")[0].strip() if m else url.rsplit("/", 1)[-1]
        return (t, url)
    except Exception:
        return (url.rsplit("/", 1)[-1], url)


def main():
    sm = get(BASE + "/sitemap.xml")
    locs = [u for u in re.findall(r"<loc>(.*?)</loc>", sm) if "sitemap" not in u]
    names = {u.rsplit("/", 1)[-1] for u in locs}
    locs = [u for u in locs if u.rsplit("/", 1)[-1] not in SKIP]
    with ThreadPoolExecutor(10) as ex:
        items = sorted(ex.map(title, locs), key=lambda x: x[0])
    out = [
        '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        "<title>أرشيف المقالات | محامي عقود</title>",
        "<style>body{font-family:Tahoma,Arial,sans-serif;line-height:1.9;margin:0;background:#f7f5f0;color:#12263A}",
        ".wrap{max-width:900px;margin:0 auto;padding:24px 16px}h1{font-size:1.5rem}h2{font-size:1.15rem;margin-top:28px}",
        "ol{padding-inline-start:22px}a{color:#1a5c2e}</style>",
        '<div class="wrap">',
        "<h1>أرشيف المقالات</h1>",
        "<p>إجمالي المقالات: %d</p>" % len(items),
        "<ol>",
    ]
    for t, u in items:
        out.append('<li><a href="%s">%s</a></li>' % (u, html.escape(html.unescape(t))))
    out += ["</ol>", '<p><a href="/">العودة إلى الصفحة الرئيسية</a></p>', "</div></body></html>"]
    with open("archive.html", "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")
    print("archive.html rebuilt with %d items (sitemap had %d)" % (len(items), len(names)))


if __name__ == "__main__":
    main()
