#!/usr/bin/env python3
"""Optional: bundle the project into one self-contained file (dist/portfolio.html)."""
import base64, pathlib, re

root = pathlib.Path(__file__).parent
read = lambda p: (root / p).read_text(encoding="utf-8")
html = read("index.html")
html = html.replace('<link rel="stylesheet" href="css/styles.css">', f"<style>\n{read('css/styles.css')}</style>")

MIME = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml"}

def data_uri(match):
    """Embed any asset named in config.js that exists on disk."""
    path = root / match.group(1)
    if not path.is_file() or path.suffix.lower() not in MIME:
        return match.group(0)
    return f'"data:{MIME[path.suffix.lower()]};base64,{base64.b64encode(path.read_bytes()).decode()}"'

def inline(match):
    js = read(match.group(1))
    if match.group(1) == "js/config.js":
        js = re.sub(r'"(assets/[^"]+)"', data_uri, js)
    js = re.sub(r'"(assets/[^"]+\.pdf)"', r'"../\1"', js)
    return f"<script>\n{js}</script>"

html = re.sub(r'<script src="(js/[^"]+)"></script>', inline, html)
(root / "dist").mkdir(exist_ok=True)
(root / "dist/portfolio.html").write_text(html, encoding="utf-8")
print("Wrote dist/portfolio.html")
