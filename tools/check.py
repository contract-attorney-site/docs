#!/usr/bin/env python3
"""Run from repo root: python3 tools/check.py"""
import re, pathlib, html
rows=[];bad=[]
for f in sorted(pathlib.Path(".").glob("*.html")):
    s=f.read_text(encoding="utf-8"); tot=0
    for m in re.finditer(r'srcset="(/img/[^"?]+)',s):
        p=pathlib.Path("."+m.group(1)); tot+=p.stat().st_size if p.exists() else 0
    t=html.unescape(re.search(r"<title>(.*?)</title>",s).group(1)); d=html.unescape(re.search(r'<meta name="description" content="([^"]*)"',s).group(1))
    if len(t)>65 or not 110<=len(d)<=155: bad.append((f.name,len(t),len(d)))
    if 'tajawal' in s.lower() or 'Tajawal' in s: bad.append((f.name,'tajawal'))
    rows.append((tot,f.name))
rows.sort(reverse=True); print("heaviest image bytes:",[(n,round(t/1e6,2)) for t,n in rows[:3]])
print("title/desc/font problems:",bad or "none")
