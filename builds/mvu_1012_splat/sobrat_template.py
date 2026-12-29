"""Одноразово: шаблон ВУ 10–12 = ядро шаблона ВУ 4–6 (экраны, Next, окно преподавателя) + сцены 10–12 (scenes.js)."""
import os, re
H = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(H, '..', 'mvu_46', 'template.html')).read().split('\n')
_c = next(i for i, l in enumerate(src) if l.startswith('const title = (node')) + 1  # конец ядра — по метке, а не по номеру строки
_t = next(i for i, l in enumerate(src) if l.startswith('/* ───────── окно преподавателя')) - 1
core = '\n'.join(src[:_c]); tail = '\n'.join(src[_t:])
def R(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:60]); return s.replace(a, b)
core = R(core, "node.append(el('div', { cls: 'title', style: st + (keep ? '' : ';display:none') }, t));", "node.append(el('div', { cls: 'title', style: st }, t));")  # в 7–9 и 10–12 инструкции на экране остаются; прячем их только в 4–6 (Анна 29.12)
core = R(core, '<title>Wow Dragon — Treasure Quest</title>', '<title>Mystery — 10–12</title>')
core = R(core, "localStorage.setItem('mvu46'", "localStorage.setItem('mvu1012s'")
core = R(core, "localStorage.getItem('mvu46')", "localStorage.getItem('mvu1012s')")
core = R(core, "localStorage.removeItem('mvu46')", "localStorage.removeItem('mvu1012s')")
core = R(core, "keys: {}, visited: {}, stars: 5 + Math.floor(Math.random() * 4), comment: '', repEdit: null, at: 'start'", "keys: {}, ev: {}, code: [], comment: '', repEdit: null, rating: null, at: 'start'")
core = R(core, "const KEYS = ['red', 'blue', 'green', 'yellow'];", "const EVID = ['key', 'gloves', 'mask', 'glasses', 'cap', 'candy'];")
core = R(core, "KEYS.forEach(c => k.append(el('span', { cls: S.keys[c] ? 'got' : '' }, S.keys[c] ? el('img', { src: img('obj/key_' + c) }) : null)));",
               "EVID.forEach(p => k.append(el('span', { cls: S.ev[p] ? 'got' : '' }, S.ev[p] ? el('img', { src: img(evImg(p)) }) : null)));")
core = R(core, "Ключи и баллы чек-листа будут сброшены", "Пройденные места и баллы чек-листа будут сброшены")
CSS = """.screen{animation:scrin .4s ease}
@keyframes scrin{from{opacity:0}to{opacity:1}}
.title{text-shadow:0 .08em .3em rgba(0,0,0,.8);left:62%;max-width:52%}
#keys span{width:3.6em;height:2.6em}
.gift{filter:drop-shadow(0 0 .35em #fff) drop-shadow(0 0 .2em #fff)}
.popin{animation:popin .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes popin{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}
.it.popin{animation:itpop .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes itpop{from{transform:translate(-50%,-100%) scale(.2);opacity:0}to{transform:translate(-50%,-100%) scale(1);opacity:1}}
.hp{animation:hp 1s ease 2}
@keyframes hp{50%{transform:translateX(-50%) scale(1.12)}}
.hear{position:absolute;left:50%;top:13%;transform:translateX(-50%);z-index:31;font-size:1.6em}
.whentag{position:absolute;left:1.5%;top:2.5%;z-index:31;font-weight:800;font-size:1.3em;letter-spacing:.12em;color:#fff;background:#d23a3a;padding:.15em .7em;border-radius:.4em;box-shadow:0 .2em .6em rgba(0,0,0,.5)}
.whentag.bef{background:#3a7bd2}
.labpic{position:absolute;box-sizing:border-box;border:.25em solid #fff;border-radius:.6em;overflow:hidden;box-shadow:0 .5em 1.5em rgba(0,0,0,.6)}
.labpic > img{width:100%;height:100%;display:block;object-fit:cover}
.labpic span{position:absolute;left:.4em;top:.3em;background:#ffc93c;color:#2a1a3a;font-weight:800;font-size:1.6em;border-radius:50%;width:1.6em;height:1.6em;display:flex;align-items:center;justify-content:center}
.spot{position:absolute;transform:translate(-50%,-50%);border-radius:50%;border:0;background:transparent;padding:0;z-index:5}
.spot.found{border:.3em solid #ff3b3b;box-shadow:0 0 1em rgba(255,60,60,.8);animation:pop .4s}
.evrow{position:absolute;left:50%;top:72%;transform:translateX(-50%);display:flex;gap:1.2em;z-index:6}
.evc{width:9.5em;height:7em;background:rgba(255,255,255,.92);border-radius:.8em;display:flex;align-items:center;justify-content:center;padding:.4em;box-shadow:0 .3em .8em rgba(0,0,0,.4)}
.evc img{max-width:100%;max-height:100%;object-fit:contain}
#keys span{background:#fff}
.ucard{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:80%;background:rgba(255,255,255,.96);border-radius:1.2em;padding:1em 1.4em 1.4em;z-index:35;box-shadow:0 .6em 2em rgba(0,0,0,.5)}
.uline{display:flex;flex-wrap:wrap;gap:.5em;justify-content:center;min-height:3.4em;margin:.4em 0 1.2em;padding:.5em;border-radius:.8em;background:#f2edf9}
.uline.good{background:#d9f5e2}
.uslot{min-width:4em;height:2em;border-bottom:.18em solid #b9a6dc;font-size:1.9em;font-weight:800;color:#2a1a3a;text-align:center;line-height:2em}
.uslot.on{border-color:transparent;animation:pop .3s}
.ubank{display:flex;flex-wrap:wrap;gap:.7em;justify-content:center}
.tile{border:0;border-radius:.6em;background:linear-gradient(180deg,#ffe07a,#ffc93c);box-shadow:0 .2em 0 #c98d00;font-size:1.9em;font-weight:800;color:#2a1a3a;padding:.2em .8em}
.shake2{animation:shake2 .45s}
@keyframes shake2{25%{transform:translateX(-.4em)}75%{transform:translateX(.4em)}}
.mscreen{position:absolute;left:24%;top:16%;width:52%;height:70%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6em;z-index:5;background:#f3e6c8;border-radius:.4em .4em .8em .8em;box-shadow:0 .6em 2.4em rgba(0,0,0,.7),inset 0 0 3em rgba(140,100,40,.35);border-top:1.4em solid #c89a55;padding:1em 2em;box-sizing:border-box}
.mtxt{font-size:5em;font-weight:900;color:#b3261e;border:.1em solid #b3261e;border-radius:.25em;padding:0 .3em;transform:rotate(-8deg);line-height:1.1}
.sfile{position:absolute;left:84%;top:66%;transform:translate(-50%,-50%) rotate(-5deg);z-index:20;width:11em;height:8em;border:0;border-radius:.3em .3em .6em .6em;border-top:1.2em solid #b07a3a;background:#e3c48c;box-shadow:0 .5em 1.5em rgba(0,0,0,.6);font-weight:900;font-size:1.1em;letter-spacing:.06em;color:#7a1f14;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.2em;cursor:pointer;animation:sfb 2.4s ease-in-out infinite}
@keyframes sfb{50%{transform:translate(-50%,-50%) rotate(-5deg) scale(1.05)}}
.sfile span{font-size:2em}
.sfile:hover{filter:brightness(1.1)}
.mtag{position:absolute;top:.5em;right:1em;color:#b3261e;border:.15em solid #b3261e;border-radius:.3em;padding:.1em .5em;font-weight:800;letter-spacing:.1em;transform:rotate(-6deg);opacity:.85}
.mq{font-size:2.3em;font-weight:800;color:#2a1a3a;text-align:center;line-height:1.1}
.mn{display:inline-block;margin-right:.6em;font-size:.6em;color:#7b4bd6;vertical-align:middle}
.mpics{display:flex;gap:1em;align-items:center;justify-content:center;height:68%}
.mpics img{max-height:100%;max-width:19em;object-fit:contain;border-radius:.5em}
.code{position:absolute;left:50%;top:13%;transform:translateX(-50%);display:flex;gap:.5em;z-index:36}
.code span{width:2.3em;height:2.8em;border-radius:.4em;background:rgba(255,255,255,.18);border:.18em dashed #fff;color:#2a1a3a;font-size:1.8em;font-weight:800;display:flex;align-items:center;justify-content:center}
.code span.on{background:#ffc93c;border:.18em solid #ffc93c;animation:pop .4s}
.qcard{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:78%;background:rgba(255,255,255,.96);border-radius:1.2em;padding:1em 1.4em;z-index:35;box-shadow:0 .6em 2em rgba(0,0,0,.35);transition:opacity .5s,transform .5s}
.qcard.hide{opacity:0}
.qn{font-weight:800;color:#4f2a9a;font-size:1.4em;margin-bottom:.5em}
.qnav{float:right;display:flex;gap:.4em}
.qarr{font-size:1.3em;font-weight:900;width:2em;height:1.6em;border:0;border-radius:.5em;background:#7b4bd6;color:#fff;cursor:pointer;line-height:1}
.qarr:disabled{opacity:.25;cursor:default}
.gq{font-size:2.1em;font-weight:800;color:#2a1a3a;text-align:center;margin:.3em 0 .6em}
.gslot{display:inline-block;min-width:3.2em;margin:0 .25em;padding:0 .3em;border-bottom:.12em solid #7b4bd6;color:#b9a6dc;text-align:center}
.gslot.on{color:#1f8a4c;border-color:#1f8a4c}
.qo.grow{display:grid;grid-template-columns:repeat(3,1fr);gap:.6em}
.qo.grow .opt{text-align:center}
.mnav{position:absolute;right:3%;bottom:4%;float:none;z-index:6}
.qb{display:flex;gap:1.4em;align-items:center}
.qimg{height:19em;width:19em;object-fit:contain;border-radius:.9em;flex:none;background:#eee6f7}
.qimg.wide{width:30em;object-fit:cover}
.qo{display:flex;flex-direction:column;gap:.7em;flex:1}
.opt{position:relative;text-align:left;border:.15em solid #d8cbee;background:#faf7ff;border-radius:.8em;padding:.55em .8em;font-size:1.45em;font-weight:700;color:#2a1a3a}
.opt b{display:inline-block;width:1.6em;color:#7b4bd6}
.opt.good{background:#3fbf6a;color:#fff;border-color:#3fbf6a}.opt.good b{color:#fff}
.opt.bad{background:#fde3e3;border-color:#e25555;animation:shake2 .5s}
.digit{position:absolute;right:.4em;top:50%;transform:translateY(-50%);background:#ffc93c;color:#2a1a3a;border-radius:.4em;padding:0 .45em;font-size:1.4em;animation:pop .4s}
.fdig{position:absolute;z-index:70;background:#ffc93c;color:#2a1a3a;font-weight:800;font-size:2.4em;border-radius:.3em;padding:0 .35em;transition:left .8s cubic-bezier(.45,0,.25,1),top .8s cubic-bezier(.45,0,.25,1);pointer-events:none}
.pbox{position:absolute;left:62%;top:20%;width:31%;background:rgba(30,30,40,.92);border:.25em solid #888;border-radius:1em;padding:1em;z-index:20;box-shadow:0 .5em 1.5em rgba(0,0,0,.6)}
.pdisp{display:flex;gap:.3em;justify-content:center;margin-bottom:.8em}
.pdisp span{width:1.7em;height:2.1em;background:#0e2a17;color:#58ff8c;font-family:monospace;font-size:1.9em;font-weight:800;border-radius:.25em;display:flex;align-items:center;justify-content:center}
.pdisp.good span{background:#1f6b36;color:#fff}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:.5em}
.pad .key{font-size:2em;font-weight:800;border:0;border-radius:.4em;background:linear-gradient(180deg,#f4f4f4,#c8c8c8);box-shadow:0 .15em 0 #777;padding:.15em 0}
.pad .key:nth-child(11){grid-column:2}
.man{position:absolute;top:12%;height:86%;width:21%;transform:translateX(-50%);border:0;background:transparent;border-radius:1em;z-index:5}
.man:hover{box-shadow:inset 0 0 0 .25em rgba(255,215,90,.8)}
.man.no{box-shadow:inset 0 0 0 .3em #e25555;animation:shake2 .45s}
.man.yes{box-shadow:inset 0 0 0 .35em #3fbf6a,0 0 2em rgba(63,191,106,.8)}
.gotit{position:absolute;left:50%;top:4%;transform:translateX(-50%);background:#3fbf6a;color:#fff;font-weight:800;font-size:2em;padding:.1em .7em;border-radius:.6em;white-space:nowrap}
.bubble{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%);width:70%;min-height:40%;background:#fff;border:.3em solid #2a1a3a;border-radius:2.5em;padding:1.2em 2em;z-index:20;display:flex;flex-direction:column;justify-content:center;box-shadow:.6em .6em 0 rgba(0,0,0,.45)}
.bq{font-size:2.7em;font-weight:800;line-height:1.2;color:#2a1a3a;text-align:center}
.stars{position:absolute;left:50%;top:13%;transform:translateX(-50%);display:flex;gap:.4em;background:rgba(255,255,255,.88);border-radius:1em;padding:.2em .8em;z-index:31}
.stars button{border:0;background:transparent;font-size:3.2em;color:#cfc6dd;line-height:1}.stars button.on{color:#ffc93c;text-shadow:0 0 .2em #ffb300}
"""
core = R(core, '.hl{outline', CSS + '.hl{outline')
scenes = open(os.path.join(H, 'scenes.js')).read()
REP = r'''function report() {
  const RU = D.topic_ru, by = { 2: [], 1: [], 0: [] }, mods = [];
  D.checklist.forEach(m => { let sum = 0, filled = 0; m.topics.forEach(([id]) => { const v = topicScore(id).v; if (v !== null) { by[v].push(RU[id]); sum += v; filled++; } }); mods.push({ name: m.title, prog: m.prog, sum, filled, extra: m.extra }); });
  const fi = mods.findIndex(m => !m.extra && m.sum < D.pass), first = fi >= 0 ? mods[fi] : null;
  const list = a => a.length ? a.join(', ') : '—';
  const st = S.student || {}, f = st.gender === 'f';
  const age = String(st.age || '').trim(), yrs = n => { n = +n; const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? 'год' : d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'года' : 'лет'; };
  const who = [(st.name || '').trim(), age ? (/^\d+$/.test(age) ? `${age} ${yrs(age)}` : age) : ''].filter(Boolean).join(', ');
  const lines = [
    ...(who ? [`${f ? 'Ученица' : 'Ученик'}: ${who}.`] : []),
    `Уверенно знает темы: ${list(by[2])}. ${f ? 'Знакома' : 'Знаком'} с темами: ${list(by[1])}. Пока не знает: ${list(by[0])}.`,
    `Рекомендованная программа: ${first ? first.prog : 'Go Getter 3 пройден целиком — следующая ступень (Go Getter 4)'}.`,
  ];
  // правило чек-листа: не читает — сначала Reading Course Module 1
  const rd = topicScore('read').v;
  if (rd === 0) lines.push(`Читать ${f ? 'не умеет' : 'не умеет'}: перед основной программой — Reading Course Module 1.`);
  if (S.rating) lines.push(`Оценка урока ${f ? 'ученицей' : 'учеником'}: ${'★'.repeat(S.rating)} (${S.rating} из 5).`);
  if ((S.comment || '').trim()) lines.push(`Комментарий преподавателя: ${S.comment.trim()}`);
  return lines.join('\n');
}'''
tail = re.sub(r'function report\(\) \{.*?\n\}', lambda m: REP, tail, count=1, flags=re.S)
tail = R(tail, "r.push({ id: sid, name: D.screen_ru[sid] || sid }); }); return r; }", "r.push({ id: sid, name: D.screen_ru[sid] || sid }); }); ((D.autowhere || {})[t] || []).forEach(sid => { if (!r.some(x => x.id === sid)) r.push({ id: sid, name: D.screen_ru[sid] || sid }); }); return r; }")
tail = R(tail, "'wowspeak_mvu46'", "'wowspeak_mvu1012s'")
tail = R(tail, "'wowspeak_mvu46_plan'", "'wowspeak_mvu1012s_plan'")
out = core + '\n' + scenes + '\n' + tail
# Splat: парный знак «Splat Kids × WowSpeak» маленький на каждом экране, справа вверху (замечания 1 и 27);
# на «Привет» вверху справа кнопки преподавателя — знак встаёт под них. Кнопка Listen не прыгает (замечание 17).
out = R(out, '<div id="topbar">', '<img id="brandLogo" alt="Splat Kids × WowSpeak"><div id="topbar">')
out = R(out, "$('#checkBtn').style.display = $('#planBtn').style.display = s.id === 'hello' ? '' : 'none';", "$('#checkBtn').style.display = $('#planBtn').style.display = s.id === 'hello' ? '' : 'none'; $('#brandLogo').classList.add('low');")  # 💻 Zoom в углу на всех экранах — логотип всегда ниже
out = R(out, "function build() {", "function build() {\n  $('#brandLogo').src = img('obj/logo_pair');")
out = R(out, '.hl{outline', """#brandLogo{position:absolute;right:1%;top:1.5%;height:5.2%;z-index:58;background:rgba(255,255,255,.88);border-radius:.6em;padding:.3em .55em;box-shadow:0 .15em .5em rgba(0,0,0,.25);pointer-events:none}
#brandLogo.low{top:10%}
.hear:active{transform:translateX(-50%) translateY(.1em)}
.hl{outline""")
open(os.path.join(H, 'template.html'), 'w').write(out)
man = open(os.path.join(H, '..', 'mvu_46', 'manager.html')).read()
man = R(man, 'Чек-лист — Wow Dragon 4–6', 'Чек-лист — Mystery 10–12')
man = R(man, '✅ Чек-лист · Wow Dragon 4–6', '✅ Чек-лист · Mystery 10–12')
man = R(man, 'Еду в игре «Покорми бабушку» урок считает сам.', 'Вопросы на допросе, код сейфа и «Кто преступник?» урок считает сам.')
open(os.path.join(H, 'manager.html'), 'w').write(man)
print('ok', len(core + scenes + tail))
