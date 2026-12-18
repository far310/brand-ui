#!/usr/bin/env python3
"""Build a portable review page from a UTF-8 JSON manifest. Python 3.9+."""
import argparse
from html import escape
import json
from pathlib import Path
from urllib.parse import quote

PICTURES = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif'}
VIDEOS = {'.mp4', '.webm'}
LINKS = {'.pdf', '.html', '.zip', '.json', '.css', '.md', '.fig', '.riv', '.txt', '.lottie'}

def field(obj, key):
    value = obj.get(key) if isinstance(obj, dict) else None
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f'Expected a non-empty string for {key}')
    return value.strip()

def items(obj, key):
    value = obj.get(key) if isinstance(obj, dict) else None
    if not isinstance(value, list) or not value:
        raise ValueError(f'Expected a non-empty list for {key}')
    return value

def render(manifest, output):
    root = manifest.parent
    data = json.loads(manifest.read_text(encoding='utf-8-sig'))
    title = escape(field(data, 'title'))
    language = escape(data.get('lang', 'zh-CN'))
    description = escape(data.get('description', ''))
    nav, sections = [], []
    for i, group in enumerate(items(data, 'sections'), 1):
        name = escape(field(group, 'title'))
        nav.append(f'<a href="#s{i}">{name}</a>')
        cards = []
        for asset in items(group, 'items'):
            label = escape(field(asset, 'label'))
            rel = Path(field(asset, 'file'))
            target = (root / rel).resolve()
            if rel.is_absolute() or '..' in rel.parts or not target.is_relative_to(root) or target == output:
                raise ValueError(f'Use a project-relative asset path: {rel}')
            if not target.is_file() or not target.stat().st_size:
                raise ValueError(f'Missing or empty file: {rel}')
            url = quote(rel.as_posix(), safe='/')
            ext = target.suffix.lower()
            media = ''
            if ext in PICTURES:
                media = f'<a href="{url}"><img src="{url}" alt="{label}" loading="lazy"></a>'
            elif ext in VIDEOS:
                media = f'<video controls muted playsinline preload="metadata" aria-label="{label}" src="{url}"></video>'
            elif ext not in LINKS:
                raise ValueError(f'Unsupported file type: {rel}')
            cards.append(f'<article>{media}<a class="caption" href="{url}">{label}<small>{ext[1:].upper()} ↗</small></a></article>')
        cols = 1 if len(cards) == 1 else (3 if len(cards) % 3 == 0 else 2)
        sections.append(f'<section id="s{i}"><h2><span>{i:02}</span> {name}</h2><div style="--n:{cols}">{"".join(cards)}</div></section>')
    return f"""<!doctype html>
<html lang="{language}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><style>{CSS}</style>
<main><header><h1>{title}</h1><p>{description}</p><nav>{"".join(nav)}</nav></header>{"".join(sections)}</main></html>"""

CSS = """
:root{color-scheme:light dark;--bg:#f6f6f4;--paper:white;--text:#15171d;--sub:#555866;--line:#dcdde2}
@media(prefers-color-scheme:dark){:root{--bg:#101115;--paper:#1c1d22;--text:#f8f8fa;--sub:#babcca;--line:#383a42}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}
main{max-width:1260px;margin:auto;padding:clamp(18px,4vw,56px)}h1{font-size:clamp(32px,5vw,60px);line-height:1.2;letter-spacing:-.035em;margin:0}
p,small,span{color:var(--sub)}nav{display:flex;flex-wrap:wrap;gap:10px}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}
nav a{padding:6px 15px;border:1px solid var(--line);border-radius:30px}section{padding-top:28px}
h2{font-size:22px}span{font:14px monospace;margin-right:7px}section>div{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:16px}
article{display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;background:var(--paper);border:1px solid var(--line);border-radius:14px}
article a:first-child{margin-block:auto}img,video{display:block;width:100%;max-height:78vh;object-fit:contain}
.caption{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 17px;font-weight:600}small{white-space:nowrap;font-size:12px}
@media(max-width:720px){section>div{grid-template-columns:minmax(0,1fr)}}
"""

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('manifest', type=Path)
    parser.add_argument('--replace', action='store_true', help='Refresh an existing generated review.html')
    args = parser.parse_args()
    manifest = args.manifest.resolve()
    output = manifest.with_name('review.html')
    if output == manifest or output.is_symlink():
        parser.error('Invalid output path')
    try:
        page = render(manifest, output)
        with output.open('w' if args.replace else 'x', encoding='utf-8') as f:
            f.write(page)
    except (OSError, ValueError, AttributeError, TypeError) as exc:
        parser.error(str(exc))
    print(output)

if __name__ == '__main__':
    main()
