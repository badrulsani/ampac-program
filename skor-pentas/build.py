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
