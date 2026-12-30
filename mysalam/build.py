"""Gabung src/ menjadi satu fail index.html. Guna: python3 mysalam/build.py"""
import base64, pathlib
d = pathlib.Path(__file__).parent; s = d / 'src'
r = lambda n: (s / n).read_text(encoding='utf8')
img = lambda n: 'data:image/webp;base64,' + base64.b64encode((s / n).read_bytes()).decode()
h = r('page.html')
for a, b in [('/*CSS*/', r('style.css')), ('/*DATA*/', '\n' + r('data.js')), ('/*ENGINE*/', r('engine.js')), ('/*UI*/', r('ui.js')), ('{{AMPAC}}', img('ampac.webp')), ('{{CHIBI}}', img('chibi.webp'))]:
    h = h.replace(a, b)
(d / 'index.html').write_text(h, encoding='utf8'); print('index.html', len(h) // 1024, 'KB')
