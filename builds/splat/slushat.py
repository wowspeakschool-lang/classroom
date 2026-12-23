"""Страница «Послушать все фразы» (Анна, 23.12.2026): номера, плеер, отметка «не нравится»; голос героя меняем целиком.
python3 slushat.py <куда.html> <mp3 7-9a> <mp3 10-12a> <mp3 7-9b> <mp3 10-12b>"""
import sys, os, html, json, base64
from golosa import load
C = {'a': '7-9a', 'b': '10-12a', 'c': '7-9b', 'd': '10-12b'}; ZZ = {k: load(v) for k, v in C.items()}
N7 = [('Редактор новостей', 'ed'), ('Стоматолог Doctor Smile', 'den'), ('Учёный', 'sci'), ('Тренер', 'co'), ('Бутылка воды', 'bw'), ('Бутылка молока', 'bm'), ('Бутылка сока', 'bj'), ('Блогер Rocky Star', 'bl'), ('Мальчик Тим, звонок в эфир', 'call')]
N10 = [('Директор музея', 'dir'), ('Машина времени', 'mach'), ('Торговец из Вавилона', 'mer'), ('Египетский писец', 'scr'), ('Актёр-фараон', 'pha'), ('Китайский мастер', 'mas'), ('Уильям Аддис', 'add'), ('Продавец в магазине', 'sel'), ('Вор из будущего', 'thi'), ('Серый и жёлтый роботы', 'rob1 rob2'), ('Розовый робот', 'rob3')]
# номера 1–63 (advanced) не меняем: по ним Анна уже отвечала
L = [('Breaking News — 7–9 advanced', 'a', N7), ('The Time Machine — 10–12 advanced', 'b', N10), ('Breaking News — 7–9 beginners', 'c', N7 + [('Диктор новостей', 'n'), ('Слова урока', 'w_')]), ('The Time Machine — 10–12 beginners', 'd', N10 + [('Слова урока', 'w_')])]
o, n, seen = [], 0, set()
for t, l, gs in L:
    Z = ZZ[l]; D = sys.argv['abcd'.index(l) + 2]; o.append(f'<h2>{t}</h2>')
    for who, p in gs:
        ks = [k for k in Z if (k in p.split() if ' ' in p or p == 'rob3' else k.rstrip('0123456789') == p or p == 'w_' and k[:2] == 'w_')]; rows = []
        for k in ks:
            f = f'{D}/{k}.mp3'; seen.add(l + k)
            if not os.path.exists(f): print('без звука:', l, k, Z[k][1]); continue
            n += 1; rows.append(f'<div class="r" data-n="{n}"><b class="n">{n}</b><button class="p" aria-label="Слушать">▶</button><span>{html.escape(Z[k][1])}</span><button class="x">Не нравится</button><audio preload="none" src="data:audio/mpeg;base64,{base64.b64encode(open(f, "rb").read()).decode()}"></audio></div>')
        o.append(f'<section data-w="{who}"><h3>{who} {"<em>новый голос</em>" if Z[ks[0]][0][:2] == "k:" else ""} <small>{len(rows)} {"фраза" if len(rows) == 1 else "фразы" if len(rows) < 5 else "фраз"}</small></h3>{"".join(rows)}<p class="m"></p></section>')
assert seen == {l + k for l in ZZ for k in ZZ[l]}, {l + k for l in ZZ for k in ZZ[l]} ^ seen
open(sys.argv[1], 'w').write('''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Splat: послушать все фразы</title><style>
*{box-sizing:border-box}body{font:17px/1.45 system-ui,sans-serif;max-width:860px;margin:0 auto;padding:20px 16px 190px;background:#f4f6fb;color:#1b2440}h1{font-size:26px;margin:.2em 0}h2{font-size:22px;margin:32px 0 4px}h3{font-size:18px;margin:0 0 8px}em{font:600 13px system-ui;background:#1f9d57;color:#fff;border-radius:99px;padding:3px 10px;vertical-align:2px}small{font-weight:400;color:#5d6a8a}section{background:#fff;border-radius:14px;padding:14px 16px;margin:12px 0;box-shadow:0 2px 10px rgba(20,40,90,.08)}section.on{outline:3px solid #e0a100}
.r{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #edf0f7}.r span{flex:1}.n{min-width:28px;text-align:right;color:#4333a8}button{font:600 15px system-ui;border:0;border-radius:10px;padding:9px 14px;cursor:pointer;background:#e9ecf6;color:#1b2440}.p{background:#4333a8;color:#fff;min-width:46px}.r.bad{background:#fff1f1}.r.bad .x{background:#d7263d;color:#fff}.m{display:none;margin:8px 0 0;background:#fff6d9;border-radius:10px;padding:8px 12px}section.on .m{display:block}
#b{position:fixed;left:0;right:0;bottom:0;background:#fff;box-shadow:0 -4px 20px rgba(20,40,90,.18);padding:12px 16px}#b div{max-width:828px;margin:0 auto;display:flex;gap:12px;align-items:center}#t{flex:1;font:inherit;border:1px solid #cfd7ea;border-radius:10px;padding:8px 10px;height:88px;resize:none;color:inherit;background:#fafbff}#c{background:#1f9d57;color:#fff;padding:14px 18px}@media(max-width:560px){.r{flex-wrap:wrap}.r span{flex:1 1 60%}.x{margin-left:38px}#b div{gap:8px}#c{padding:12px 10px}}</style></head><body>
<h1>Все фразы, которые звучат</h1><p><em>новый голос</em> — озвучил заново другим голосом. Нажмите ▶, чтобы послушать. Не нравится — отметьте. У одного героя голос должен быть один, поэтому страница сама добавит остальные его фразы. Внизу собирается ответ: скопируйте его и пришлите в чат.</p>
''' + '\n'.join(o) + '''
<div id="b"><div><textarea id="t" readonly>Пока ничего не отмечено.</textarea><button id="c">Скопировать</button></div></div>
<script>let cur=null;const Q=(s,r=document)=>[...r.querySelectorAll(s)];function upd(){const a=[];Q('section').forEach(s=>{const all=Q('.r',s).map(r=>r.dataset.n),bad=Q('.bad',s).map(r=>r.dataset.n);s.classList.toggle('on',!!bad.length);if(!bad.length)return;const rest=all.length>1;s.querySelector('.m').textContent=rest?'Новый голос — значит, перезаписываем все фразы героя: '+all.join(', ')+'.':'Перезаписываем эту фразу.';a.push(s.dataset.w+': не нравится '+bad.join(', ')+(rest?' → перезаписать '+all.join(', '):''))});document.getElementById('t').value=a.length?a.join('\\n'):'Пока ничего не отмечено.'}
Q('.r').forEach(r=>{const a=r.querySelector('audio'),p=r.querySelector('.p');p.onclick=()=>{if(cur&&cur!==a){cur.pause();cur.currentTime=0}cur=a;a.paused?a.play():a.pause()};a.onplay=()=>p.textContent='❚❚';a.onpause=a.onended=()=>p.textContent='▶';r.querySelector('.x').onclick=()=>{r.classList.toggle('bad');r.querySelector('.x').textContent=r.classList.contains('bad')?'Отмечено':'Не нравится';upd()}});
document.getElementById('c').onclick=e=>{const t=document.getElementById('t');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(()=>document.execCommand('copy'));e.target.textContent='Скопировано';setTimeout(()=>e.target.textContent='Скопировать',1500)}</script></body></html>''')
print(n, 'фраз')
