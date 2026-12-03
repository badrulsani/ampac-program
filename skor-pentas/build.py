#!/usr/bin/env python3
"""Bina skor-pentas/index.html: masukkan logo dan gambar sebagai data URI."""
import base64, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"

def data_uri(name, mime="image/webp"):
    return f"data:{mime};base64," + base64.b64encode((SRC / name).read_bytes()).decode()

html = (SRC / "template.html").read_text(encoding="utf-8")
html = html.replace("{{LOGO}}", data_uri("logo.webp")).replace("{{PHOTO}}", data_uri("photo.webp"))
assert "{{" not in html, "placeholder tertinggal"
(ROOT / "index.html").write_text(html, encoding="utf-8")
print("index.html", len(html.encode()), "bytes")

# Versi untuk web hosting sendiri (cPanel): dokumen penuh + alamat API Apps Script.
API = "https://script.google.com/macros/s/AKfycbybOopc2w5Z0IhnC_skrUDv8qEStUJnF7FEHFGPzOqVzEDG3agXnPnucIZ-plYBHhjz/exec"
hosted = ('<!DOCTYPE html>\n<html lang="ms">\n<head>\n<meta charset="utf-8">\n'
          '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
          '<meta name="robots" content="noindex">\n'
          f'<script>window.__API="{API}";</script>\n</head>\n<body>\n' + html + '\n</body>\n</html>\n')
out = ROOT / "hosting" / "skorpentas" / "index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(hosted, encoding="utf-8")
print("hosting/skorpentas/index.html", len(hosted.encode()), "bytes")
