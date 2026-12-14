"""Страница-прослушка: все слова и фразы игр челленджа одним файлом (14.12.2026).
python3 splat/tools/build_proslushka.py ПУТЬ.html"""
import os, sys, base64, html, importlib.util
ROOT = os.path.join(os.path.dirname(__file__), '..')
spec = importlib.util.spec_from_file_location('tts', os.path.join(os.path.dirname(__file__), 'tts.py'))
T = importlib.util.module_from_spec(spec); spec.loader.exec_module(T)
DAYS = {
 '4–6 лет': [['toothbrush', 'toothpaste', 'cup'], ['soap'], ['towel'], ['water'], ['sponge'], ['comb'], ['shampoo']],
 '7–9 лет': [['toothbrush', 'toothpaste', 'cup'], ['soap'], ['towel'], ['comb'], ['sponge'], ['hairbrush'], ['floss']],
 '10–12 лет': [['toothbrush', 'toothpaste', 'cup', 'towel'], ['floss'], ['mouthwash'], ['shampoo'], ['tissues'], ['hairbrush'], ['shower_gel']]}
def a(k):
    return 'data:audio/mpeg;base64,' + base64.b64encode(open(os.path.join(ROOT, 'audio', k + '.mp3'), 'rb').read()).decode()
def row(k, label, note=''):
    return f'<div class="r"><button onclick="p(this)" data-s="{a(k)}">▶</button><span class="t">{html.escape(label)}</span><span class="n">{html.escape(note)}</span></div>'
out = []
for age, days in DAYS.items():
    out.append(f'<h2>Слова · {age}</h2>')
    for i, ws in enumerate(days):
        for w in ws: out.append(row(w, T.EN.get(w, w), f'день {i + 1}'))
out.append('<h2>Еда · «Дай только полезное» (4–6)</h2>')
for w in ['apple', 'carrot', 'cheese', 'milk', 'broccoli', 'strawberry']: out.append(row(w, T.EN[w], 'полезное'))
for w in ['lollipop', 'donut', 'chocolate', 'chips', 'cookie', 'gummy_bears']: out.append(row(w, T.EN[w], 'сладкое'))
out.append('<h2>Похвала</h2>' + row('p_welldone', 'Well done!', '«Слепи снеговика», снеговик готов'))
out.append('<h2>Правда или ложь (10–12, день 6)</h2>')
for t in T.SENT:
    if t.startswith('The ') and not t.startswith('The thief'): out.append(row(T.skey(t), t))
out.append('<h2>Следы воришки (10–12, день 7)</h2>')
for w, t in T.CLUE.items(): out.append(row(T.skey(t), t, w))
for t in ['Look! Footprints!', 'The thief is a snowman! He wanted to be clean too.']: out.append(row(T.skey(t), t))
page = '''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Челлендж — все слова и фразы</title><style>
body{font-family:system-ui,sans-serif;max-width:760px;margin:0 auto;padding:16px;background:#f4f8ff;color:#123}
h1{font-size:22px}h2{font-size:18px;margin:26px 0 8px;color:#1d5fd0}.r{display:flex;align-items:center;gap:12px;background:#fff;border-radius:10px;padding:8px 12px;margin:5px 0}
button{width:40px;height:40px;border:0;border-radius:50%;background:#1d5fd0;color:#fff;font-size:16px;cursor:pointer;flex:none}.t{font-size:17px;flex:1}.n{color:#678;font-size:13px}
.r.on{outline:2px solid #1d5fd0}</style></head><body><h1>Челлендж «7 дней здоровой улыбки» — все слова и фразы</h1>
<p>Всё озвучено одним голосом. Нажмите ▶. Если слово звучит неправильно — напишите его, перезапишем или заменим.</p>
''' + '\n'.join(out) + '''<script>let au=new Audio();function p(b){document.querySelectorAll('.r.on').forEach(e=>e.classList.remove('on'));b.parentNode.classList.add('on');au.pause();au=new Audio(b.dataset.s);au.play()}</script></body></html>'''
open(sys.argv[1], 'w', encoding='utf-8').write(page)
print('ok', len(page) // 1024, 'КБ', len(out), 'строк')
