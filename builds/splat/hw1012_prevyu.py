"""Превью домашек 10–12 одним файлом (картинки и звук внутри): python3 hw1012_prevyu.py <куда.html> <mp3 advanced> <mp3 урока beginners>"""
import sys, json, re, os, base64, html
D = os.path.dirname(os.path.abspath(__file__)); d = json.load(open(D + '/hw1012.json')); out, ma, mb = sys.argv[1:4]
def data(u):
    p = u.split('classroom-media/')[1]
    f = f'{D}/../../{p[5:]}' if p.startswith('site/') else (f'{ma}/' if '/hw/' in p else f'{mb}/') + p.split('/')[-1]
    return ('data:image/webp;base64,' if f.endswith('webp') else 'data:audio/mpeg;base64,') + base64.b64encode(open(f, 'rb').read()).decode()
M = {}
def r(u): return M.setdefault(u, f'm{len(M)}')
im = lambda u, w=120: f'<img data-m="{r(u)}" style="width:{w}px">' if u else ''
au = lambda u: f'<button class="s" data-a="{r(u)}">🔊</button>' if u else ''
def block(t, p):
    if t == 'text': return re.sub(r'src="([^"]+)"', lambda m: f'data-m="{r(m[1])}"', p['html'])
    h = f'<h3>{p["title"]}</h3>' + (f'<div class="mt">{p["material"]}</div>' if p.get('material') else '')
    if t == 'flashcards': h += '<div class="g">' + ''.join(f'<div class="c">{im(x["image"])}<b>{x["text"]}</b><span>{x["translation"]}</span>{au(x["audio"])}</div>' for x in p['cards']) + '</div>'
    if t == 'match': h += '<div class="g">' + ''.join(f'<div class="c">{au(x["left_audio"])}{im(x["right_image"], 90)}</div>' for x in p['pairs']) + '</div><p class="k">Здесь пары стоят верно, у ученика они перемешаны.</p>'
    if t == 'quiz':
        for i, x in enumerate(p['questions']): h += f'<div class="q"><b>{i + 1}. {x["q"]}</b> {au(x.get("audio"))}<div>{im(x.get("image"), 130)}</div><div class="o">' + ''.join(f'<i class="{"ok" if j in x["correct"] else ""}">{im(o.get("image"), 110)}<br>{o["text"]}</i>' for j, o in enumerate(x['options'])) + '</div></div>'
    if t == 'sequence': h += au(p.get('audio')) + '<div class="g">' + ''.join(f'<div class="c"><small>{i + 1}</small>{im(x["image"], 110)}<b>{x.get("text", "")}</b></div>' for i, x in enumerate(p['items'])) + '</div><p class="k">Это верный порядок, у ученика картинки перемешаны.</p>'
    if t == 'gaps': h += '<p class="bank">' + ' '.join(f'<i>{w}</i>' for w in p['bank']) + '</p><p style="line-height:2.1">' + re.sub(r'__([^_]+)__', r'<u>\1</u>', p['text']).replace('\n', '<br>') + '</p>'
    if t == 'speaking': h += p['html'] + im(p['image'], 420 if 'future' in p['image'] else 160)
    return h
body = ''
for lv, name in (('beginners', '10–12 beginners · Атлас улыбок'), ('advanced', '10–12 advanced · Машина времени')):
    body += f'<h1>{name}</h1>' + ''.join(f'<section><small class="n">Блок {i + 1}</small>{block(t, p)}</section>' for i, (t, p) in enumerate(d[lv]))
s = '''<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Домашки Splat 10–12 — превью</title><style>body{margin:0;background:#eef2f9;color:#1d2a50;font:16px/1.5 'Segoe UI',Arial,sans-serif}main{max-width:860px;margin:auto;padding:16px}h1{font-size:26px;margin:28px 0 12px}h3{margin:4px 0 12px}section{background:#fff;border-radius:16px;padding:18px;margin:0 0 14px;box-shadow:0 2px 8px #0001}.n{color:#8390ad}.g{display:flex;flex-wrap:wrap;gap:12px}.c{border:1px solid #dbe2f0;border-radius:12px;padding:10px;width:150px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}.c span,.k{color:#6b7896;font-size:14px}.s{border:0;border-radius:99px;background:#2c6bed;color:#fff;font-size:18px;padding:6px 14px;cursor:pointer}.q{border-top:1px solid #e6ebf5;padding:12px 0}.o{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}.o i{font-style:normal;border:2px solid #dbe2f0;border-radius:12px;padding:6px 14px;text-align:center}.o .ok,.bank i,u{border-color:#22a35a;background:#e8f8ee}.bank i{font-style:normal;border:1px solid #22a35a;border-radius:99px;padding:3px 12px}u{text-decoration:none;padding:2px 10px;border-radius:8px}.mt{background:#f6f8fd;border-radius:12px;padding:8px 16px;margin-bottom:12px}.mt p{margin:6px 0}img{max-width:100%;height:auto}</style></head><body><main><p>Зелёным отмечены верные ответы.</p>''' + body + '</main><script>const M=' + json.dumps({k: data(u) for u, k in M.items()}) + ''';document.querySelectorAll('[data-m]').forEach(e=>e.src=M[e.dataset.m]);let A;document.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>{A&&A.pause();A=new Audio(M[e.dataset.a]);A.play()})</script></body></html>'''
open(out, 'w').write(s); print(len(s) >> 10, 'КБ')
