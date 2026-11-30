# Карточки ДЗ: буквы (большая + маленькая) и слова со значком (первая буква красная). Рисует браузер — шрифт Montserrat.
import json, sys
W = {'c': 'cat', 'k': 'key', 'e': 'egg', 'u': 'umbrella', 'r': 'rocket'}
cards = ''.join(f'<div class="c" id="L{l}"><span>{l.upper()}</span><span>{l}</span></div>' for l in W)
cards += ''.join(f'<div class="c w" id="W{l}"><img src="../cipher/{l}.webp"><div><b>{w[0]}</b>{w[1:]}</div></div>' for l, w in W.items())
html = f'''<html><head><style>
@font-face{{font-family:M;font-weight:900;src:url(../fonts/montserrat-latin-900-normal.woff2)}}
body{{margin:0;background:transparent}} .c{{width:600px;height:600px;display:flex;align-items:center;justify-content:center;gap:28px;font:900 260px M;color:#1F1A3D}}
.w{{flex-direction:column;gap:6px}} .w img{{width:360px;height:360px;object-fit:contain}} .w div{{font:900 {110}px M;color:#1F1A3D}} .w b{{color:#E5484D}}
</style></head><body>{cards}</body></html>'''
open(sys.argv[1], 'w').write(html)
