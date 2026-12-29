"""Одноразово: шаблон ВУ 7–9 = ядро шаблона ВУ 4–6 (экраны, Next, окно преподавателя) + сцены 7–9 (scenes.js)."""
import os, re
H = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(H, '..', 'mvu_46', 'template.html')).read().split('\n')
_c = next(i for i, l in enumerate(src) if l.startswith('const title = (node')) + 1  # конец ядра — по метке, а не по номеру строки
_t = next(i for i, l in enumerate(src) if l.startswith('/* ───────── окно преподавателя')) - 1
core = '\n'.join(src[:_c]); tail = '\n'.join(src[_t:])
def R(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:60]); return s.replace(a, b)
core = R(core, "node.append(el('div', { cls: 'title', style: st + (keep ? '' : ';display:none') }, t));", "node.append(el('div', { cls: 'title', style: st }, t));")  # в 7–9 и 10–12 инструкции на экране остаются; прячем их только в 4–6 (Анна 29.12)
core = R(core, '<title>Wow Dragon — Treasure Quest</title>', '<title>Treasure Hunt — 7–9</title>')
core = R(core, "localStorage.setItem('mvu46'", "localStorage.setItem('mvu79s'")
core = R(core, "localStorage.getItem('mvu46')", "localStorage.getItem('mvu79s')")
core = R(core, "localStorage.removeItem('mvu46')", "localStorage.removeItem('mvu79s')")
core = R(core, "keys: {}, visited: {}, stars: 5 + Math.floor(Math.random() * 4), comment: '', repEdit: null, at: 'start'", "keys: {}, done: {}, comment: '', repEdit: null, rating: null, coins: 0, at: 'start'")
core = R(core, "const KEYS = ['red', 'blue', 'green', 'yellow'];", "const CLUES = () => [['castle', CLUEIMG.town], ['town', CLUEIMG.forest], ['forest', CLUEIMG.wizard], ['wizard', CLUEIMG.river]];")
core = R(core, "KEYS.forEach(c => k.append(el('span', { cls: S.keys[c] ? 'got' : '' }, S.keys[c] ? el('img', { src: img('obj/key_' + c) }) : null)));",
               "CLUES().forEach(([p, im]) => k.append(el('span', { cls: S.done[p] ? 'got' : '' }, S.done[p] ? el('img', { src: img(im) }) : null)));")
core = R(core, "Ключи и баллы чек-листа будут сброшены", "Пройденные места и баллы чек-листа будут сброшены")
CSS = """.screen{animation:scrin .4s ease}
@keyframes scrin{from{opacity:0}to{opacity:1}}
.wob img{animation:wob 1.6s ease-in-out infinite,glow 2s ease-in-out infinite}
@keyframes wob{50%{transform:rotate(-7deg)}}
.scrollbox{position:absolute;transform:translateX(-50%);cursor:pointer;z-index:12}
.scrollbox img{width:100%;display:block}
.scrollbox .sc{position:absolute;inset:16% 13% 20% 13%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5em;text-align:center;color:#5a3412;font-weight:800}
.scrollbox.note{position:relative;transform:none;left:auto;width:46%}
.scrollbox.note .sc{font-size:1.9em;line-height:1.25}
.hp{animation:hp 1s ease 2}
@keyframes hp{50%{transform:translateX(-50%) scale(1.12)}}
.unroll{animation:unroll .55s cubic-bezier(.3,1.3,.5,1)}
@keyframes unroll{from{transform:scaleY(.1);opacity:0}to{transform:scaleY(1);opacity:1}}
.sl{font-size:2.1em;line-height:1.15}.sl.letters{font-size:3.1em;letter-spacing:.04em;word-spacing:0}
.scrollbox.tall img{height:100%}.scrollbox.tall .sc{inset:14% 12% 17% 12%;gap:.35em}
.sl.words{font-size:3em;line-height:1.12}.sl.sent{font-size:2.5em;line-height:1.15}
.scrollbox.note .sc .nbig{font-size:2.3em;line-height:1}
.cluecard{position:absolute;right:1.5%;top:14%;width:20%;background:rgba(255,250,235,.96);border:.25em solid #e0a92e;border-radius:1em;padding:.45em;z-index:25;text-align:center;box-shadow:0 .4em 1.2em rgba(0,0,0,.35)}
.cluecard .cl{font-weight:800;font-size:2em;color:#5a3412;margin-bottom:.2em}.cluecard img{width:100%;max-height:13em;object-fit:contain;filter:drop-shadow(0 .2em .3em rgba(0,0,0,.3))}
@keyframes pshake{0%,100%{transform:translate(-50%,-50%) rotate(0)}25%{transform:translate(-50%,-50%) rotate(-8deg)}75%{transform:translate(-50%,-50%) rotate(8deg)}}\n.place.no{animation:pshake .5s;box-shadow:0 0 0 .3em rgba(226,85,85,.9)}
.cluebig{position:absolute;left:27%;top:18%;width:46%;animation:cbob 2.4s ease-in-out infinite;z-index:20;background:rgba(255,250,235,.97);border:.35em solid #e0a92e;border-radius:1.4em;padding:.6em;box-shadow:0 .6em 2em rgba(0,0,0,.4)}
@keyframes cbob{50%{transform:translateY(-3%)}}
.cluebig img{display:block;width:100%;border-radius:1em}
.nothere{position:absolute;left:50%;top:-1.6em;transform:translateX(-50%);background:#e25555;color:#fff;font-weight:800;font-size:1.4em;padding:.15em .6em;border-radius:.6em;white-space:nowrap;z-index:3}
.popin{animation:popin .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes popin{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}
.boardtxt{position:absolute;transform:translate(-50%,-50%);font-size:2.3em;font-weight:800;color:#6b3a12;text-shadow:0 .05em 0 rgba(255,230,180,.7);white-space:nowrap;pointer-events:none}
.cnt{position:absolute;transform:translate(-50%,-50%);width:2.6em;height:2.6em;border-radius:50%;border:.2em dashed #fff;background:rgba(255,255,255,.18);font-size:1.25em;font-weight:800;color:#fff;animation:ring 2s ease-in-out infinite;padding:0}
.cnt.on{border-style:solid;animation:pop .4s}.cnt.blue.on{background:#3b6fd8}.cnt.yel.on{background:#f2b705;color:#4a3200}
.spot{position:absolute;transform:translate(-50%,-50%);border-radius:50%;border:0;background:transparent;padding:0}
.spot.glow{animation:ring 2s ease-in-out infinite}
.spot.hit{animation:hit .7s ease}
@keyframes hit{40%{box-shadow:0 0 0 .4em rgba(255,215,90,.95),0 0 2.4em rgba(255,215,90,.9)}}
.pic.glow img{animation:glow 2s ease-in-out infinite}
.book{position:absolute;transform:translate(-50%,-50%);border:0;border-radius:.35em .6em .6em .35em;padding:.25em .9em;font-size:1.55em;font-weight:800;color:#fff;box-shadow:inset .35em 0 0 rgba(0,0,0,.22),0 .2em .4em rgba(0,0,0,.3);transition:transform .2s;z-index:20}
.book.c0{background:#d9534f}.book.c1{background:#3b82c4}.book.c2{background:#3fa55b}.book.c3{background:#8e5bd1}.book.c4{background:#e08a1e}
.book.sel{transform:translate(-50%,-75%) scale(1.12);outline:.18em solid #ffe07a}
.book.tag{transform:translate(-50%,-50%);cursor:default;background:#fff3d6;color:#5a3412;border:.12em solid #8a5a1e;border-radius:.4em;padding:.05em .45em;font-size:1.3em;box-shadow:0 .1em .25em rgba(0,0,0,.35)}.book.tag.long{font-size:1em}
.hear{position:absolute;left:50%;top:13%;transform:translateX(-50%);z-index:31;font-size:1.6em}
.hear:active{transform:translateX(-50%) translateY(.1em)}
.brand{height:2.9em;width:auto;background:rgba(255,255,255,.9);border-radius:.6em;padding:.25em .45em;box-shadow:0 .1em .3em rgba(0,0,0,.25);pointer-events:none;align-self:center}
.pbub{position:absolute;z-index:30;background:#fff;color:#2a1a3a;border:.18em solid #7b4bd6;border-radius:1.2em;padding:.7em 1em;font-size:2em;font-weight:800;line-height:1.25;box-shadow:0 .3em 1em rgba(0,0,0,.3)}
.pbub::after{content:'';position:absolute;right:-1.1em;top:55%;border:.6em solid transparent;border-left:.8em solid #7b4bd6}
.ice{position:absolute;inset:0;z-index:12;cursor:pointer;background:linear-gradient(170deg,rgba(235,247,255,.97),rgba(190,226,248,.95) 55%,rgba(160,210,240,.95));transition:opacity .8s ease}
.ice::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,0) 0 6%,rgba(255,255,255,.45) 6.5% 7%,rgba(255,255,255,0) 7.5% 19%)}
.ice.gone{opacity:0;pointer-events:none}
.cracks{position:absolute;inset:0;animation:popin .3s ease}.cracks svg{width:100%;height:100%}
.cracks polyline{fill:none;stroke:#3a7bb8;stroke-width:.55;stroke-linejoin:round;vector-effect:none}
.skate{z-index:14;animation:glide 3.2s ease-in-out infinite alternate}
@keyframes glide{from{margin-left:-9%;transform:translate(-50%,-100%) rotate(-4deg)}to{margin-left:9%;transform:translate(-50%,-100%) rotate(4deg)}}
.skate.away{transition:opacity .7s ease;opacity:0}
.peng{z-index:9}
.peng.skate{z-index:14}
#brandfix{position:absolute;right:1%;top:1.5%;z-index:59;display:none}
#topbar[style*="none"] + #brandfix{display:block}
.stone{position:absolute;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;transition:box-shadow .6s,background .6s}
.stone.lit{background:radial-gradient(ellipse at center,rgba(255,236,140,.75),rgba(255,210,60,.25) 60%,rgba(255,210,60,0) 72%);box-shadow:0 0 1.6em .6em rgba(255,220,90,.55)}
.qcard{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:78%;background:rgba(255,255,255,.96);border-radius:1.2em;padding:1em 1.4em;z-index:35;box-shadow:0 .6em 2em rgba(0,0,0,.35);transition:opacity .5s,transform .5s}
.qcard.hide{opacity:0;transform:translate(-50%,-46%)}
.qn{font-weight:800;color:#4f2a9a;font-size:1.3em;margin-bottom:.5em}
.qb{display:flex;gap:1.4em;align-items:center}
.qimg{height:22em;width:22em;object-fit:cover;border-radius:.9em;flex:none}
.qo{display:flex;flex-direction:column;gap:.7em;flex:1}
.opt{text-align:left;border:.15em solid #d8cbee;background:#faf7ff;border-radius:.8em;padding:.55em .8em;font-size:1.45em;font-weight:700;color:#2a1a3a}
.opt b{display:inline-block;width:1.6em;color:#7b4bd6}
.opt.good{background:#3fbf6a;color:#fff;border-color:#3fbf6a}.opt.good b{color:#fff}
.opt.bad{background:#fde3e3;border-color:#e25555;animation:shake .5s}
.mirror{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1em}
.vbtn{font-size:1.5em}
.mvid{position:absolute;object-fit:cover;background:#000;border-radius:.4em}
.coin{z-index:20}.coin .cn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:1.5em;height:1.5em;line-height:1.5em;text-align:center;border-radius:50%;background:#fff;border:.12em solid #f0b400;font-size:1.3em;top:auto;bottom:-.9em;transform:translateX(-50%);font-weight:800;color:#7a4a00;box-shadow:0 .1em .3em rgba(0,0,0,.25)}
.stars{position:absolute;left:50%;top:13%;transform:translateX(-50%);display:flex;gap:.4em;background:rgba(255,255,255,.88);border-radius:1em;padding:.2em .8em;z-index:31}
.stars button{border:0;background:transparent;font-size:3.2em;color:#cfc6dd;line-height:1}.stars button.on{color:#ffc93c;text-shadow:0 0 .2em #ffb300}
"""
core = R(core, '.hl{outline', CSS + '.hl{outline')
scenes = open(os.path.join(H, 'scenes.js')).read()
REP = r'''function report() {
  const RU = D.topic_ru, by = { 2: [], 1: [], 0: [] }, mods = [];
  D.checklist.forEach(m => { let sum = 0, filled = 0; m.topics.forEach(([id]) => { const v = topicScore(id).v; if (v !== null) { by[v].push(RU[id]); sum += v; filled++; } }); mods.push({ name: m.title, prog: m.prog, sum, filled }); });
  const fi = mods.findIndex(m => m.sum < D.pass), first = fi >= 0 ? mods[fi] : null;
  const list = a => a.length ? a.join(', ') : '—';
  const st = S.student || {}, f = st.gender === 'f';
  const age = String(st.age || '').trim(), yrs = n => { n = +n; const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? 'год' : d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'года' : 'лет'; };
  const who = [(st.name || '').trim(), age ? (/^\d+$/.test(age) ? `${age} ${yrs(age)}` : age) : ''].filter(Boolean).join(', ');
  const lines = [
    ...(who ? [`${f ? 'Ученица' : 'Ученик'}: ${who}.`] : []),
    `Уверенно знает темы: ${list(by[2])}. ${f ? 'Знакома' : 'Знаком'} с темами: ${list(by[1])}. Пока не знает: ${list(by[0])}.`,
    `Рекомендованная программа: ${first ? first.prog : 'Super Minds 3 пройден целиком — следующая ступень'}.`,
  ];
  // правило чек-листа: не с нуля (минимум SM1 Unit 4), но не читает — сначала Reading Course Module 1
  const rd = topicScore('read').v;
  if (rd === 0 && fi !== 0 && fi !== 1) lines.push(`Читать ${f ? 'не умеет' : 'не умеет'}: перед основной программой — Reading Course Module 1.`);
  if (S.rating) lines.push(`Оценка урока ${f ? 'ученицей' : 'учеником'}: ${'★'.repeat(S.rating)} (${S.rating} из 5).`);
  if ((S.comment || '').trim()) lines.push(`Комментарий преподавателя: ${S.comment.trim()}`);
  return lines.join('\n');
}'''
tail = re.sub(r'function report\(\) \{.*?\n\}', lambda m: REP, tail, count=1, flags=re.S)
tail = R(tail, "r.push({ id: sid, name: D.screen_ru[sid] || sid }); }); return r; }", "r.push({ id: sid, name: D.screen_ru[sid] || sid }); }); ((D.autowhere || {})[t] || []).forEach(sid => { if (!r.some(x => x.id === sid)) r.push({ id: sid, name: D.screen_ru[sid] || sid }); }); return r; }")
tail = R(tail, "'wowspeak_mvu46'", "'wowspeak_mvu79s'")
tail = R(tail, "'wowspeak_mvu46_plan'", "'wowspeak_mvu79s_plan'")
open(os.path.join(H, 'template.html'), 'w').write(core + '\n' + scenes + '\n' + tail)
man = open(os.path.join(H, '..', 'mvu_46', 'manager.html')).read()
man = R(man, 'Чек-лист — Wow Dragon 4–6', 'Чек-лист — Treasure 7–9')
man = R(man, '✅ Чек-лист · Wow Dragon 4–6', '✅ Чек-лист · Treasure 7–9')
man = R(man, 'Еду в игре «Покорми бабушку» урок считает сам.', 'Квиз в лесу и «Где Том?» урок считает сам.')
open(os.path.join(H, 'manager.html'), 'w').write(man)
print('ok', len(core + scenes + tail))
