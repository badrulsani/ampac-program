"""Gabung src/ menjadi satu fail index.html. Guna: python3 mysalam/build.py"""
import base64, pathlib
d = pathlib.Path(__file__).parent; s = d / 'src'
r = lambda n: (s / n).read_text(encoding='utf8')
uri = lambda n, m: f'data:{m};base64,' + base64.b64encode((s / n).read_bytes()).decode()
fonts = ''.join(f"@font-face{{font-family:Poppins;font-weight:{w};font-display:swap;src:url({uri(f'poppins-latin-{w}-normal.woff2', 'font/woff2')}) format('woff2')}}\n" for w in (400, 500, 600, 700))
h = r('page.html')
for a, b in [('/*CSS*/', r('style.css')), ('{{FONTS}}', fonts), ('/*DATA*/', '\n' + r('data.js')), ('/*ENGINE*/', r('engine.js')), ('/*SUARA*/', r('suara.js')), ('/*UI*/', r('ui.js')), ('/*MB*/', r('mediabunny.js')),
             ('{{LOGO}}', uri('logo.webp', 'image/webp')), ('{{ICON}}', uri('appicon.png', 'image/png')), ('{{SONGLEN}}', str(len(base64.b64encode((s / 'lagu.mp3').read_bytes())))), ('{{LAGU}}', base64.b64encode((s / 'lagu.mp3').read_bytes()).decode())]:
    h = h.replace(a, b)
(d / 'index.html').write_text(h, encoding='utf8'); print('index.html', len(h) // 1024, 'KB')
