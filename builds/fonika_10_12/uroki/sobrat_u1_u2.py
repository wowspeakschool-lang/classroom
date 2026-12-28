# Сборка интерактивных уроков 1 и 2 Reading Club 10+ по образцу lessons/reading10/u3.html.
# Оформление, помощники, навигация, штамп DECODED, fit() — берутся из u3.html как есть;
# заменяются только данные урока и список экранов. Тексты — teksty/dannye.py (L[1], L[2]).
# Запуск: python3 builds/fonika_10_12/uroki/sobrat_u1_u2.py
import json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'builds/fonika_10_12/teksty'))
from dannye import L

SRC = open(os.path.join(ROOT, 'lessons/reading10/u3.html'), encoding='utf-8').read()

# картинки: слово → путь внутри site/media/reading10/ (без .webp); нет картинки — показываем слово
PIC = {
 'tap': 'obj/tap', 'pit': 'obj/pit', 'top': 'obj/top', 'tin': 'obj/tin', 'pond': 'obj/pond',
 'sit': 'geroi/sam_sit', 'sat': 'geroi/sam_sit', 'sip': 'geroi/sam_sip', 'dig': 'geroi/dan_dig',
 'man': 'geroi/man_stand', 'dog': 'u3t/dog', 'map': 'u3t/map', 'pot': 'u3t/pot', 'pig': 'u3t/pig',
 'pan': 'u3t/pan', 'sam': 'u3t/sam_stand', 'dan': 'u3t/dan_stand',
}
META = {
 1: dict(title='The Secret Note', old='', scene_msg='sceny/u1_msg', scene_story='sceny/u1_story',
         msg_from='Agent X · now', words='20+', next='🗺️ Next mission: a message on the wall!',
         phrases=[['I sat.', 'geroi/sam_sit'], ['Tap it!', 'sceny/u1_story'], ['Pat it.', 'u3t/dog']],
         read=[['I sit.', 'geroi/sam_sit'], ['I tap.', 'sceny/u1_story']],
         cb=['sat', 'tap', 'pit', 'sip', 'tip', 'pat'],
         ml=[['s_t', 'i', 'sit'], ['t_p', 'a', 'tap'], ['s_p', 'i', 'sip'], ['p_t', 'i', 'pit']],
         ws=dict(g=['satpa', 'itaps', 'pitsi', 'tipat', 'sipta'], w=['sat', 'tap', 'pit', 'tip', 'sip']),
         can=['read sat, tap, pit…'], hw_tasks=9,
         lc=[['sit', ['sit', 'sat', 'sip']], ['tap', ['tip', 'tap', 'pat']], ['pit', ['pat', 'tip', 'pit']], ['sip', ['sat', 'sip', 'tip']], ['pat', ['pit', 'tap', 'pat']]],
         bingo=['sat', 'tap', 'pit', 'tip', 'pat', 'sit', 'sip', 'at', 'it'],
         memory=['tap', 'pit', 'sit', 'sip'], secret=['tip', 'pat', 'sat', 'tap', 'sit']),
 2: dict(title='Dig in the Pit', old='satpi', scene_msg='sceny/u2_msg', scene_story='sceny/u2_story',
         msg_from='📍 On the wall', words='40+', next='🗺️ Next mission: what is in the cup?',
         phrases=[['Sam and Dan', None], ['a pig in a pit', 'u3t/pig'], ['Dig in the pit!', 'geroi/dan_dig']],
         read=[['the dog', 'u3t/dog'], ['a map', 'u3t/map'], ['the man and the dog', 'geroi/man_walk']],
         cb=['dog', 'man', 'map', 'pig', 'top', 'dig'],
         ml=[['d_g', 'o', 'dog'], ['m_p', 'a', 'map'], ['p_g', 'i', 'pig'], ['p_t', 'o', 'pot']],
         ws=dict(g=['dogsi', 'maptn', 'pigod', 'mansa', 'topig'], w=['dog', 'map', 'pig', 'man', 'top']),
         can=['read dog, man, map…'], hw_tasks=10,
         odd=[[['dog', 'top', 'pig', 'pot'], 'pig'], [['man', 'map', 'pan', 'pot'], 'pot'], [['pin', 'dig', 'map', 'tin'], 'map'], [['mop', 'dot', 'sit', 'nod'], 'sit']],
         sort=dict(cols=['o', 'a'], words=['dog', 'man', 'pot', 'map', 'top', 'pan', 'mop', 'Dan']),
         sb=[['Dig in the pit!', 'geroi/dan_dig'], ['the man and the dog', 'geroi/man_walk'], ['a pig in a pit', 'u3t/pig'], ['Sam and Dan', None]],
         rhyme=[['pot', 'dot'], ['pin', 'tin'], ['man', 'pan'], ['map', 'tap'], ['dig', 'pig'], ['top', 'mop']],
         fix=[['dog', 'dig'], ['map', 'mop'], ['pig', 'pog'], ['pot', 'pit'], ['man', 'mon']]),
}

CSS = r'''
/* уроки 1–2: новые механики тренировки (Анна 09.12.2026, «50 ок») */
.chip{border-radius:18px;padding:12px 22px;background:#FAF8FE;border:2.5px solid var(--line);font-family:Lexend;font-weight:800;font-size:32px;color:var(--ink)}
.chip.sel{border-color:var(--pur);background:var(--pur-s)}
.chip.on{background:#fff;border-color:var(--pur)}
.chip.hit,.sbtn.hit,.mem.hit{background:var(--ok-s);border-color:var(--ok)}
.chip.shown{background:var(--pink-s);border-color:var(--pink)}
.chip.miss,.sbtn.miss,.ssc.miss{background:var(--red-s);border-color:var(--red)}
.sl{display:flex;justify-content:center;align-items:flex-end;gap:54px;min-height:160px;transition:gap .7s ease}
.sl.join{gap:2px}
.sll{display:flex;flex-direction:column;align-items:center;font:800 120px/1 Lexend;color:#CFC8E4;transition:color .3s}
.sll.on{color:var(--ink)}.sl.join .sll{color:var(--pur)}
.sll i{font-style:normal;font-size:34px;color:var(--pink);visibility:hidden}.sll.cur i{visibility:visible}
.train{display:flex;align-items:flex-end;min-height:130px;width:560px;overflow:hidden}
.eng{font-size:104px;line-height:1}
.wag{display:inline-grid;place-items:center;width:96px;height:96px;margin-left:6px;background:#EFEAFB;border:4px dashed #CFC8E4;border-radius:16px;font:800 64px Lexend;color:#B8B0D4;transition:transform .7s cubic-bezier(.3,1.3,.5,1)}
.wag.on{background:#fff;border:4px solid var(--pur);color:var(--ink)}
.mem{height:150px;border-radius:20px;background:var(--pur-s);border:2.5px solid #DCD3FF;font-size:46px;display:grid;place-items:center}
.mem.on{background:#fff}
.rh .mem{height:104px}
'''

JS = r'''
const MED = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/reading10/';
const SND = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading10/zvuki/';
const IMG = MED + 'u3t/';
const CIP = MED + 'cipher/';
const D = __D__;
const OLD = D.old.split(''), NEW = D.new.split(''), ALPHA = 'abcdefghijklmnopqrstuvwxyz'.split('');
const ANCHOR = D.anchor, PIC = D.pic;
let mode = 40, extra = false, i = 0, opened = new Set(OLD);
try { mode = +(localStorage.getItem('rc10_mode') || 40); } catch (e) {}

const glyph = (ch, s = 44) => `<img src="${CIP}${s <= 56 ? 'sm/' : ''}${ch.toLowerCase()}.webp" alt="" style="width:${s}px;height:${s}px;object-fit:contain">`;
const TRICKY = D.trickyAll;
function coded(text, id, size = 46, known = []) {
  return `<div class="coded" id="${id}">` + text.split(' ').map(w => TRICKY.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? `<span class="w"><span class="tw" style="font-family:Lexend;font-weight:800;font-size:${Math.round(size * .62)}px;background:#fff;border-radius:10px;padding:2px 10px;color:var(--pur-d)">${w}</span></span>` : `<span class="w">` + [...w].map(ch => /[a-z]/i.test(ch)
    ? `<span class="gl ${known.includes(ch.toLowerCase()) ? 'kn' : 'nw'}" data-l="${ch.toLowerCase()}" data-c="${ch}"><span class="lt">${known.includes(ch.toLowerCase()) ? ch : ''}</span>${glyph(ch, size)}</span>` : `<span class="p">${ch}</span>`).join('') + `</span>`).join('') + `</div>`;
}
function renderKey(fresh = []) {
  document.getElementById('key').innerHTML = ALPHA.map(ch => opened.has(ch)
    ? `<div class="k ${fresh.includes(ch) ? 'new' : ''}">${glyph(ch, 28)}<b>${ch}</b></div>`
    : `<div class="k off"><div class="q">?</div><b>&nbsp;</b></div>`).join('');
}
let cur;
function play(src) { try { if (cur) cur.pause(); cur = new Audio(src); cur.play().catch(() => {}); } catch (e) {} }
const sound = l => play(SND + (l === 'q' ? 'qu' : l) + '.mp3');
function say(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .85; const v = speechSynthesis.getVoices().find(v => /en-GB/.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }
// картинки урока лежат в разных папках (obj/, geroi/, u3t/) — путь берём из PIC; нет картинки — крупное слово
const img = (p, st = '') => `<img class="pic" style="${st}" src="${MED}${p}.webp" alt="" onerror="this.outerHTML='<div class=&quot;ph&quot;>🖼️</div>'">`;
const pic = (w, st = '') => PIC[w] ? img(PIC[w], 'max-height:200px;object-fit:contain;' + st) : `<div class="word" style="font-size:clamp(56px,7vw,92px);color:var(--pur-d);padding:20px 0">${w}</div>`;
const lab = (t, c = '') => `<span class="lab ${c}">${t}</span>`;
function beat(id, ms) { const el = document.getElementById(id); if (!el.dataset.w) { el.innerHTML = el.innerHTML.split('<br>').map(l => l.split(' ').map(w => `<span>${w}</span>`).join(' ')).join('<br>'); el.dataset.w = 1; } const sp = [...el.querySelectorAll('span')]; let k = 0; clearInterval(window._bt); window._bt = setInterval(() => { sp.forEach(s => s.classList.remove('hl')); if (k >= sp.length) { clearInterval(window._bt); return; } sp[k++].classList.add('hl'); }, ms); }
// 🐢/⚡ с подсветкой слов убраны (Анна 09.12.2026): сначала медленно, потом быстро — без караоке
const chantBtns = id => '';
const allPic = ws => ws.every(w => PIC[w.toLowerCase()]); // картинки у всех слов задания или ни у одного (Анна 09.12.2026)
const tw = t => t.split(' ').map(w => TRICKY.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? `<b style="color:var(--pur-d)">${w}</b>` : w).join(' ');
const SD = h => `<div style="display:flex;justify-content:center;gap:4px"><img src="${IMG}sam_stand.webp" alt="" style="height:${h}px"><img src="${IMG}dan_stand.webp" alt="" style="height:${h}px"></div>`;

const S = [], add = o => S.push(o);
add({ t: 'Mission', html: () => `${lab('🔐 Mission ' + D.n)}<h1>${D.n === 1 ? 'A secret note!' : 'A new message!'}</h1>
 <div class="row" style="gap:26px;align-items:center">
  <img src="${MED}${D.sceneMsg}.webp" alt="" style="width:min(460px,100%);border-radius:24px;box-shadow:var(--sh)">
  <div class="phone" style="width:min(${D.message.length > 20 ? 480 : 340}px,100%)"><div class="from">${D.msgFrom}</div><div class="bub">${coded(D.message, 'brief', D.message.length > 20 ? 30 : 34, OLD)}</div></div>
 </div>`, after: () => document.querySelectorAll('#brief .gl').forEach(g => { if (!OLD.includes(g.dataset.l)) { g.classList.add('dim'); g.classList.remove('nw'); } }) });
if (D.n === 1) {
 // Урок 1: брифинг длиннее — кто такой Агент X, что такое шифр и ключ (dannye.py, note урока 1)
 add({ t: 'Agent X', html: () => `${lab('🕵️ Briefing')}<h1>Who is Agent X?</h1>
  <div class="row" style="gap:34px;align-items:center"><div style="position:relative;width:340px;padding:44px 26px 30px;background:#fffdf4;border-radius:6px;box-shadow:var(--sh);transform:rotate(-3deg)"><div style="position:absolute;top:-14px;left:50%;width:110px;height:30px;margin-left:-55px;background:rgba(200,200,190,.75);transform:rotate(2deg)"></div><div id="axn" style="text-align:center">${coded(D.message, 'axn2', 30, OLD)}</div><div style="margin-top:22px;text-align:right;font:800 40px Lexend;color:var(--pur)">— X</div></div>
  <div style="max-width:460px;width:100%">${[['🕵️', 'a secret agent'], ['✉️', 'writes in code'], ['🔑', 'gives you the key'], ['🧑‍🤝‍🧑', 'needs new agents — you!']].map(([e, t]) => `<button class="tile" data-step style="display:flex;align-items:center;gap:16px;width:100%;margin:8px 0;text-align:left;font-size:24px;font-weight:700" onclick="this.style.borderColor='var(--pur)'"><span style="font-size:34px">${e}</span>${t}</button>`).join('')}</div></div>` });
 add({ t: 'Code and key', html: () => `${lab('🕵️ Briefing')}<h1>Code → key → letter</h1>
  <div class="row" style="gap:18px">${NEW.map(l => `<button class="tile" data-step style="width:150px;padding:14px" onclick="this.querySelector('.lt').textContent='${l}';sound('${l}')">${glyph(l, 96)}<div style="font:800 26px Lexend;color:var(--mute)">↓</div><div class="lt word" style="min-height:58px;color:var(--pur)">?</div></button>`).join('')}</div>
  <div class="row" style="margin-top:18px;font-size:22px;font-weight:700;color:var(--mute)">🔑 The key is at the bottom. Every mission — new letters!</div>` });
} else {
 add({ t: 'Agent check', html: () => `${lab('⏱ Agent check')}<h1>Say the sounds!</h1>
 <div class="row" style="gap:14px">${OLD.map(l => `<button class="ac" data-step data-l="${l}">${glyph(l, 84)}<div class="lt"></div></button>`).join('')}</div>
 <div class="fb" id="acf"></div>`,
 after: () => { const upd = () => { const all = [...document.querySelectorAll('.ac')]; const ok = all.filter(b => b.classList.contains('ok')).length, er = all.filter(b => b.classList.contains('err')).length; document.getElementById('acf').innerHTML = ok + er ? `<span class="good">✔ ${ok}</span> &nbsp; <span class="bad">✘ ${er}</span>` : ''; };
  document.querySelectorAll('.ac').forEach(b => b.onclick = () => { const l = b.dataset.l; if (!b.classList.contains('ok') && !b.classList.contains('err')) { b.classList.add('ok'); b.querySelector('.lt').textContent = l.toUpperCase() + l; sound(l); } else if (b.classList.contains('ok')) { b.classList.replace('ok', 'err'); } else { b.classList.remove('err'); b.querySelector('.lt').textContent = ''; } upd(); }); } });
 add({ t: 'Tricky words', html: () => `${lab('Tricky words')}<h1>Read.</h1>
 <div class="row" style="gap:20px">${D.trickyOld.map(w => `<button class="tile word" data-step style="min-width:170px;padding:26px" onclick="say('${w}')">${w}</button>`).join('')}</div>` });
 add({ t: 'Chant', html: () => `${lab('Chant')}<h1>Read. Slow… then fast!</h1>
 <div class="chant${D.chantOld.split('<br>').some(l => l.length > 32) ? ' long' : ''}" id="ch2">${D.chantOld}</div>${chantBtns('ch2')}` });
 const SR = D.speed;
 add({ t: 'Speed run', plus: true, html: () => `${lab('+ Speed run', 'plus')}<h1>Read fast!</h1>
 <div class="tile" style="max-width:520px;margin:0 auto;padding:24px"><div class="big" id="sr" style="min-height:120px">⏱</div><div class="timer" id="srt">0.0 s</div>
 <div class="row" style="margin-top:14px"><button class="btn" id="srb" data-step="r">Start</button></div><div class="fb" id="srf"></div></div>
 <div class="row" style="margin-top:34px"><button class="btn soft" id="sra" style="display:none;font-size:18px;padding:10px 20px">↺ Again</button></div>`,
 after: () => { let n = -1, t0; const b = document.getElementById('srb'), w = document.getElementById('sr'), tt = document.getElementById('srt'), f = document.getElementById('srf'), ag = document.getElementById('sra');
  let best = null; try { best = +localStorage.getItem('rc10_best_u' + D.n) || null; } catch (e) {} if (best) f.textContent = '🏆 Best: ' + best.toFixed(1) + ' s';
  b.onclick = () => { if (n < 0) { b.dataset.step = 'r'; t0 = Date.now(); window._tm = setInterval(() => tt.textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s', 100); b.textContent = 'Next'; }
   n++; if (n < SR.length) { w.textContent = SR[n]; return; }
   clearInterval(window._tm); const sec = Math.round((Date.now() - t0) / 100) / 10; tt.textContent = sec.toFixed(1) + ' s'; w.textContent = '🏁';
   if (!best || sec < best) { best = sec; try { localStorage.setItem('rc10_best_u' + D.n, sec); } catch (e) {} f.innerHTML = `<span class="good">🏆 New record: ${sec.toFixed(1)} s!</span>`; } else f.textContent = `${sec.toFixed(1)} s · best ${best.toFixed(1)} s`;
   b.style.display = 'none'; ag.style.display = ''; n = -1; };
  ag.onclick = () => { ag.style.display = 'none'; b.style.display = ''; b.textContent = 'Start'; b.dataset.step = 'r'; w.textContent = '⏱'; tt.textContent = '0.0 s'; }; } });
 add({ t: 'Homework', html: () => `${lab('Homework')}<h1>Homework check ✔</h1><div class="row"><div style="font-size:120px">📝</div></div>` });
}
NEW.forEach((l, n) => add({ t: 'New code · ' + l, newl: l, html: () => `${lab(`New code · ${n + 1} / 5`)}<h1>Tap to unlock!</h1>
 <div class="nc2" id="nc" data-step>
  <div class="tile nc-pic"><div class="sym" id="sym">${glyph(l, 230)}</div></div>
  <div class="nc-safe"><div class="nc-lock"><div class="lk">🔒</div><div class="qq">?</div></div>
   <div class="nc-op"><div class="nc-big">${l.toUpperCase()}<span>${l}</span></div>
    <div class="nc-say">Big <b>${l.toUpperCase()}</b>, small <b>${l}</b>. Sound <b>/${ANCHOR[l][2]}/</b>.</div>
    <div class="word" style="font-size:${ANCHOR[l][0].length > 8 ? '44px' : 'clamp(40px,4.6vw,60px)'}"><span style="color:var(--red)">${ANCHOR[l][0][0]}</span>${ANCHOR[l][0].slice(1)}</div>
    <button class="btn soft" style="margin-top:8px" onclick="event.stopPropagation();sound('${l}')">🔊 /${ANCHOR[l][2]}/</button></div></div>
 </div>`, after: () => { const nc = document.getElementById('nc'); nc.onclick = () => { if (nc.classList.contains('open')) return; nc.classList.add('open'); document.getElementById('sym').classList.add('unlock'); sound(l); opened.add(l); flyToKey(l); }; } }));
function flyToKey(l) {
 const src = document.querySelector('#sym img'), slot = document.getElementById('key').children[ALPHA.indexOf(l)];
 if (!src || !slot) { renderKey([l]); return; }
 const a = src.getBoundingClientRect(), b = slot.getBoundingClientRect(), c = src.cloneNode();
 Object.assign(c.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', zIndex: 50, transition: 'all .9s cubic-bezier(.5,-0.2,.3,1)', pointerEvents: 'none' });
 document.body.appendChild(c);
 setTimeout(() => Object.assign(c.style, { left: (b.left + b.width / 2 - 17) + 'px', top: (b.top + 4) + 'px', width: '34px', height: '34px', opacity: .9 }), 350);
 setTimeout(() => { c.remove(); renderKey([l]); }, 1300);
}
// ===== Тренировка — своя в каждом уроке (Анна 09.12.2026, «50 ок»): уроки 1, 2 и 3 не повторяют набор =====
const writeIt = () => add({ t: 'Write it', html: () => `${lab('Write it')}<h1>Look. Write.</h1>
 <div class="row" style="gap:12px">${NEW.map(l => `<div class="tile" style="padding:6px;width:min(220px,18.5%)"><img src="${MED}write2/${l}.svg" alt="" style="width:100%;border-radius:10px"></div>`).join('')}</div>` });
const copyScreen = (t, plus, words, id) => add({ t, plus, html: () => `${lab(plus ? '+ Write it' : 'Write it', plus ? 'plus' : '')}<h1>Read. Write.</h1>
 <div class="tile" id="${id}" data-step style="max-width:420px;margin:0 auto;padding:22px;cursor:pointer"><div class="word" id="${id}w" style="font-size:clamp(56px,7vw,92px)"></div><div id="${id}p" style="min-height:170px;margin-top:8px;display:grid;place-items:center"><span class="fb">Tap to check</span></div></div>
 <div class="row"><button class="btn soft" id="${id}n" data-step="r">Next word →</button></div><div class="fb" id="${id}c"></div>`,
 after: () => { let n = 0; const $ = k => document.getElementById(id + k), usePic = allPic(words);
  const show = () => { $('w').textContent = words[n]; $('p').innerHTML = '<span class="fb">Tap to check</span>'; document.getElementById(id).classList.remove('stepped'); $('c').textContent = `${n + 1} / ${words.length}`; if (n === words.length - 1) $('n').textContent = '✔ Done →'; };
  document.getElementById(id).onclick = () => { $('p').innerHTML = usePic ? pic(words[n].toLowerCase(), 'max-width:170px') : '<span class="good" style="font-size:40px">✔</span>'; say(words[n].toLowerCase()); };
  $('n').onclick = () => { if (n === words.length - 1) { go(i + 1); return; } n++; show(); }; show(); } });
const dictation = () => {
 add({ t: 'Dictation', html: () => `${lab('Dictation')}<h1>Listen and write.</h1>
 <div class="row">${D.dict.map((w, k) => `<div class="tile" style="width:210px"><button class="btn soft" data-step="1" onclick="say('${w}')">🔊 ${k + 1}</button><div class="dw" style="min-height:220px;margin-top:10px"></div><button class="btn" data-step="2" onclick="this.previousElementSibling.innerHTML=(allPic(D.dict)?pic('${w}'):'')+'<div class=&quot;word&quot;>${w}</div>'">Check</button></div>`).join('')}</div>` });
 add({ t: 'Dictation +', plus: true, html: () => `${lab('+ Dictation', 'plus')}<h1>Listen and write.</h1>
 <div class="tile" style="max-width:520px;margin:0 auto;padding:24px"><button class="btn soft" data-step="1" onclick="say(D.dictPlus)">🔊</button><div id="phr" style="min-height:90px;display:grid;place-items:center"></div><button class="btn" data-step="2" onclick="document.getElementById('phr').innerHTML='<div class=&quot;word&quot;>'+D.dictPlus+'</div>'">Check</button></div>` });
};
const trickyRead = () => {
 add({ t: 'Tricky words', html: () => `${lab('New tricky words')}<h1>Remember!</h1>
 <div class="row" style="gap:20px">${D.tricky.map(w => `<button class="tile word" data-step style="min-width:190px;padding:26px;color:var(--pur-d)" onclick="say('${w}')">${w}</button>`).join('')}</div>` });
 add({ t: 'Read', html: () => `${lab('New tricky words')}<h1>Read.</h1>
 <div class="row" style="gap:18px">${D.read.map(([p, im]) => `<div class="tile" style="width:290px">${img(im, 'max-width:170px;max-height:220px')}<div class="word" style="font-size:36px">${tw(p)}</div></div>`).join('')}</div>` });
};
// повтор с одним и тем же шагом: Next жмёт кнопку снова, пока задание не закончено
const keep = b => b.classList.remove('stepped');

if (D.n === 1) {
 add({ t: 'Hear it', html: () => { const W = D.hear[1];
  return `${lab('Hear it')}<h1>Catch the sound ${D.hear[0]}!</h1>
 <div class="row">${W.map(([w, y], k) => `<div class="tile" style="width:150px"><button class="btn soft" data-step onclick="say('${w}')">🔊 ${k + 1}</button>
  <div class="row" style="margin-top:10px;gap:8px"><button class="btn ok" style="padding:10px 14px" onclick="hearAns(this,${y},1,'${w}')">✔</button><button class="btn no" style="padding:10px 14px" onclick="hearAns(this,${y},0,'${w}')">✘</button></div><div class="fb"></div></div>`).join('')}</div>`; } });
 writeIt();
 // Listen & choose: слово звучит — ученик выбирает его из трёх написанных
 add({ t: 'Listen & choose', html: () => `${lab('Listen & choose')}<h1>Listen. Tap the word.</h1>
 <div style="max-width:820px;margin:0 auto">${D.lc.map(([w, o], k) => `<div class="tf" style="grid-template-columns:auto 1fr"><button class="btn soft" data-step="${2 * k + 1}" onclick="say('${w}')">🔊 ${k + 1}</button><span class="row" style="justify-content:flex-start;gap:12px">${o.map(x => `<button class="chip" ${x === w ? `data-step="${2 * k + 2}"` : ''} onclick="lcAns(this,'${x}','${w}')">${x}</button>`).join('')}</span></div>`).join('')}</div>` });
 copyScreen('Copy', false, D.copy, 'cp');
 copyScreen('Copy more', true, D.copyMore, 'cm');
 // Blending «слайдер»: стрелка идёт по буквам, каждая загорается со звуком, потом буквы съезжаются в слово
 add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Slide. Blend. Read.</h1>
 <div class="tile" style="max-width:820px;margin:0 auto;padding:26px 30px"><div class="sl" id="sl"></div>
  <div class="row" style="margin-top:22px"><button class="btn" id="slb" data-step>▶ Slide</button><button class="btn soft" id="sln" data-step="r">Next word →</button></div><div class="fb" id="slc"></div></div>`,
  after: () => { const W = D.blend; let n = 0, k = 0; const el = document.getElementById('sl'), b = document.getElementById('slb');
   const show = () => { k = 0; el.className = 'sl'; el.innerHTML = [...W[n]].map(l => `<span class="sll"><b>${l}</b><i>▲</i></span>`).join(''); b.textContent = '▶ Slide'; b.classList.remove('stepped'); document.getElementById('slc').textContent = `${n + 1} / ${W.length}`; };
   b.onclick = () => { const L = el.querySelectorAll('.sll'); if (k < L.length) { L.forEach(x => x.classList.remove('cur')); L[k].classList.add('on', 'cur'); sound(W[n][k].toLowerCase()); k++; b.textContent = k < L.length ? '▶ Slide' : '⇢ Blend!'; keep(b); return; }
    if (!el.classList.contains('join')) { L.forEach(x => x.classList.remove('cur')); el.classList.add('join'); say(W[n].toLowerCase()); b.textContent = '✔ ' + W[n]; } };
   document.getElementById('sln').onclick = () => { if (n === W.length - 1) { go(i + 1); return; } n++; show(); if (n === W.length - 1) document.getElementById('sln').textContent = '✔ Done →'; }; show(); } });
 trickyRead();
 // Bingo: учитель (или кнопка 🔊) называет слово, ученик находит его в сетке 3×3
 add({ t: 'Bingo', html: () => `${lab('Bingo')}<h1>Listen. Find it. Bingo!</h1>
 <div class="row" style="gap:34px;align-items:center"><div id="bg" style="display:grid;grid-template-columns:repeat(3,160px);gap:12px">${D.bingo.map(w => `<button class="chip" data-w="${w}" style="height:96px;font-size:40px;padding:0">${w}</button>`).join('')}</div>
 <div style="width:250px;text-align:center"><button class="btn" id="bgc" data-step="r" style="font-size:24px;padding:14px 26px">🔊 Call</button><div class="row" style="margin-top:10px"><button class="btn soft" id="bgr">🔁 Again</button></div><div class="fb" id="bgf" style="margin-top:14px;min-height:70px"></div></div></div>`,
  after: () => { const g = document.getElementById('bg'), f = document.getElementById('bgf'), c = document.getElementById('bgc'); const order = [...D.bingo].sort(() => Math.random() - .5); let k = -1, bingo = false;
   const cell = w => g.querySelector(`[data-w="${w}"]`);
   const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
   const check = () => { const hit = [...g.children].map(x => x.classList.contains('hit')); if (!bingo && lines.some(l => l.every(j => hit[j]))) { bingo = true; f.innerHTML = '<span class="good" style="font-size:34px">BINGO! 🎉</span>'; } };
   c.onclick = () => { if (k >= 0 && k < order.length && !cell(order[k]).classList.contains('hit')) { cell(order[k]).classList.add('hit', 'shown'); check(); } k++; if (k >= order.length) { c.textContent = '🏁'; c.disabled = true; return; } say(order[k]); if (!bingo) f.textContent = `${k + 1} / ${order.length}`; };
   document.getElementById('bgr').onclick = () => { if (k >= 0 && k < order.length) say(order[k]); };
   g.querySelectorAll('.chip').forEach(x => x.onclick = () => { if (k < 0 || x.classList.contains('hit')) return; if (x.dataset.w === order[k]) { x.classList.add('hit'); say(x.dataset.w); check(); } else { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 600); } }); } });
 dictation();
} else {
 // Odd one out: в строке одно слово с другим гласным звуком
 add({ t: 'Odd one out', html: () => `${lab('Odd one out')}<h1>Read. Which one is different?</h1>
 <div style="max-width:860px;margin:0 auto">${D.odd.map(([ws, odd], k) => `<div class="row" style="justify-content:center;gap:12px;margin:10px 0"><b style="font:800 24px Lexend;color:var(--mute);width:34px">${k + 1}</b>${ws.map(w => `<button class="chip" ${w === odd ? 'data-step' : ''} onclick="oddAns(this,'${w}','${odd}')">${w}</button>`).join('')}</div>`).join('')}</div>` });
 writeIt();
 add({ t: 'Word building', html: () => `${lab('Word building')}<h1>Make the word.</h1>
 <div class="row" style="gap:30px"><div id="wbp" style="width:220px"></div><div><div class="row" id="wbs"></div><div class="row" id="wbt" style="margin-top:16px"></div><div class="fb" id="wbf"></div>
 <div class="row"><button class="btn soft" id="wbn" data-step="r">Next →</button></div></div></div>`,
  after: () => { const W = D.build, C = ['#B8322A', '#1F3352', '#C08A2E', '#3C8A5A', '#2F6E7A']; let n = 0, got = [];
   const draw = () => { const w = W[n]; document.getElementById('wbp').innerHTML = pic(w); got = [];
    const extra2 = [...OLD, ...NEW].filter(x => !w.includes(x)).sort(() => Math.random() - .5).slice(0, 2);
    const pool = [...w, ...extra2].sort(() => Math.random() - .5);
    document.getElementById('wbt').innerHTML = pool.map((l, k) => `<button class="mag" data-l="${l}" style="background:${C[k % 5]}">${l}</button>`).join('');
    document.querySelectorAll('#wbt .mag').forEach(t => t.onclick = () => { if (got.length >= w.length) return; t.dataset.used = got.length; got.push(t.dataset.l); t.style.visibility = 'hidden'; sound(t.dataset.l); upd(); }); upd(); };
   const upd = () => { const w = W[n]; document.getElementById('wbs').innerHTML = [...w].map((_, k) => `<div class="slot" data-k="${k}">${got[k] || ''}</div>`).join('');
    document.querySelectorAll('#wbs .slot').forEach(s => s.onclick = () => { const k = +s.dataset.k; if (k !== got.length - 1) return; got.pop(); const t = [...document.querySelectorAll('#wbt .mag')].find(t => t.dataset.used == k); if (t) { t.style.visibility = 'visible'; delete t.dataset.used; } upd(); });
    const f = document.getElementById('wbf'); if (got.length === w.length) f.innerHTML = got.join('') === w ? `<span class="good">✔ ${w}!</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = ''; if (got.join('') === w) say(w); };
   document.getElementById('wbn').onclick = () => { if (n === W.length - 1) { go(i + 1); return; } n++; draw(); if (n === W.length - 1) document.getElementById('wbn').textContent = '✔ Done →'; }; draw(); } });
 // Blending «поезд»: вагоны-буквы подъезжают и сцепляются со звуком, потом поезд читает слово
 add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Hook the cars. Read!</h1>
 <div class="tile" style="max-width:900px;margin:0 auto;padding:24px 28px;display:flex;gap:24px;align-items:center;justify-content:center">
  <div><div class="train" id="tr"></div><div class="row" style="margin-top:20px"><button class="btn" id="trb" data-step>🔗 Hook</button><button class="btn soft" id="trn" data-step="r">Next word →</button></div><div class="fb" id="trc"></div></div>
  <div id="trp" class="blp"></div></div>`,
  after: () => { const W = D.blend; let n = 0, k = 0; const el = document.getElementById('tr'), b = document.getElementById('trb'), p = document.getElementById('trp');
   const show = () => { k = 0; el.innerHTML = '<span class="eng">🚂</span>' + [...W[n]].map((l, j) => `<span class="wag" style="transform:translateX(${70 + j * 46}px)">${l}</span>`).join(''); p.innerHTML = '?'; p.classList.remove('on'); b.textContent = '🔗 Hook'; b.classList.remove('stepped'); document.getElementById('trc').textContent = `${n + 1} / ${W.length}`; };
   b.onclick = () => { const L = el.querySelectorAll('.wag'); if (k < L.length) { L[k].style.transform = 'translateX(0)'; L[k].classList.add('on'); sound(W[n][k].toLowerCase()); k++; b.textContent = k < L.length ? '🔗 Hook' : '🚂 Read!'; keep(b); return; }
    if (!p.classList.contains('on')) { p.classList.add('on'); p.innerHTML = allPic(W) ? pic(W[n].toLowerCase(), 'max-width:180px') : '<span class="good" style="font-size:70px">✔</span>'; say(W[n].toLowerCase()); b.textContent = '✔ ' + W[n]; } };
   document.getElementById('trn').onclick = () => { if (n === W.length - 1) { go(i + 1); return; } n++; show(); if (n === W.length - 1) document.getElementById('trn').textContent = '✔ Done →'; }; show(); } });
 // Sound sort: две колонки по гласному звуку — выбрать слово, нажать на колонку
 add({ t: 'Sound sort', html: () => `${lab('Sound sort')}<h1>Read. Sort by sound.</h1>
 <div class="row" id="ssw" style="gap:10px;margin-bottom:18px">${D.sort.words.map(w => `<button class="chip" data-w="${w}">${w}</button>`).join('')}</div>
 <div class="row" style="gap:24px;align-items:stretch">${D.sort.cols.map(c => `<div class="tile ssc" data-c="${c}" style="width:320px;min-height:200px;cursor:pointer"><button class="btn soft" style="font:800 34px Lexend;padding:6px 22px" onclick="event.stopPropagation();sound('${c}')">${c} 🔊</button><div class="row ssl" style="gap:8px;margin-top:12px"></div></div>`).join('')}</div>
 <div class="row"><button class="btn soft" id="ssa" data-step="r">👁 Show one</button></div>`,
  after: () => { let sel = null; const col = w => D.sort.cols.find(c => w.includes(c));
   const put = x => { const c = document.querySelector(`.ssc[data-c="${col(x.dataset.w)}"] .ssl`); x.classList.remove('sel'); x.classList.add('hit'); x.onclick = null; c.appendChild(x); say(x.dataset.w); sel = null; if (!document.querySelector('#ssw .chip')) { document.getElementById('ssa').textContent = '✔ Done →'; } };
   document.querySelectorAll('#ssw .chip').forEach(x => x.onclick = () => { document.querySelectorAll('#ssw .chip').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); sel = x; });
   document.querySelectorAll('.ssc').forEach(c => c.onclick = () => { if (!sel) return; if (col(sel.dataset.w) === c.dataset.c) put(sel); else { c.classList.add('miss'); setTimeout(() => c.classList.remove('miss'), 600); } });
   document.getElementById('ssa').onclick = () => { const x = document.querySelector('#ssw .chip'); if (x) put(x); else go(i + 1); }; } });
 trickyRead();
 // Sentence builder: собрать фразу из слов-карточек
 add({ t: 'Sentence builder', html: () => `${lab('Sentence builder')}<h1>Make the sentence.</h1>
 <div class="row" style="gap:30px;align-items:center"><div id="sbp" style="width:240px;display:grid;place-items:center"></div><div style="max-width:720px"><div class="row" id="sbs" style="gap:8px;min-height:84px"></div><div class="row" id="sbt" style="margin-top:16px;gap:10px"></div><div class="fb" id="sbf"></div>
 <div class="row"><button class="btn soft" id="sba" data-step>👁 Answer</button><button class="btn soft" id="sbn" data-step="r">Next →</button></div></div></div>`,
  after: () => { const W = D.sb; let n = 0, got = [];
   const draw = () => { const [s, im] = W[n], toks = s.split(' '); got = []; document.getElementById('sbp').innerHTML = im ? img(im, 'max-width:230px;max-height:230px') : SD(200); document.getElementById('sba').classList.remove('stepped');
    document.getElementById('sbt').innerHTML = toks.map((t, k) => [t, k]).sort(() => Math.random() - .5).map(([t, k]) => `<button class="chip" data-k="${k}">${t}</button>`).join('');
    document.querySelectorAll('#sbt .chip').forEach(t => t.onclick = () => { got.push(t); t.style.visibility = 'hidden'; upd(); }); upd(); };
   const upd = () => { const [s] = W[n], toks = s.split(' '); document.getElementById('sbs').innerHTML = got.map((t, k) => `<button class="chip on" data-k="${k}">${t.textContent}</button>`).join('') || '<span class="fb">…</span>';
    document.querySelectorAll('#sbs .chip').forEach(x => x.onclick = () => { if (+x.dataset.k !== got.length - 1) return; got.pop().style.visibility = 'visible'; upd(); });
    const f = document.getElementById('sbf'), ok = got.map(t => t.textContent).join(' ') === s; if (got.length === toks.length) f.innerHTML = ok ? `<span class="good">✔ ${s}</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`; if (ok) say(s); };
   document.getElementById('sba').onclick = () => { const toks = W[n][0].split(' '); got.forEach(t => t.style.visibility = 'visible'); got = []; const pool = [...document.querySelectorAll('#sbt .chip')]; toks.forEach((_, k) => { const t = pool.find(x => +x.dataset.k === k); got.push(t); t.style.visibility = 'hidden'; }); upd(); };
   document.getElementById('sbn').onclick = () => { if (n === W.length - 1) { go(i + 1); return; } n++; draw(); if (n === W.length - 1) document.getElementById('sbn').textContent = '✔ Done →'; }; draw(); } });
 dictation();
}
// ===== сюжет — одинаковый во всех уроках =====
add({ t: 'Decode', html: () => `${lab('🔐 Decode')}<h1>${D.n > 5 ? 'Tap the code. Read!' : 'Tap the new code. Read!'}</h1>
 <div class="tile" style="padding:30px;background:var(--pur-s);border-color:#DCD3FF">${coded(D.message, 'msg', 58, OLD)}</div><div class="fb" id="msgf"></div>`,
 after: () => { const left = () => document.querySelectorAll('#msg .gl.nw:not(.done)').length;
  document.querySelectorAll('#msg .gl.nw').forEach(g => g.dataset.step = ''); document.querySelectorAll('#msg .gl.nw').forEach(g => g.onclick = () => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); sound(g.dataset.l); if (!left()) document.getElementById('msgf').innerHTML = '<span class="good" style="font-size:26px">🔓 Read the message!</span>'; }); } });
add({ t: 'Story', html: () => `${lab('Story')}<h1>${D.n === 1 ? 'Read the note from Agent X.' : 'Read the story.'}</h1>
 <div class="row" style="gap:28px;align-items:center"><img src="${MED}${D.sceneStory}.webp" alt="" style="width:min(420px,100%);border-radius:22px;box-shadow:var(--sh)">
 <div class="story" style="flex:1;min-width:280px${D.n === 1 ? ';background:#FFFDF6;border:2px dashed #D9C9A8;border-radius:18px;padding:18px 24px;transform:rotate(-1deg)' : ''}">${D.story.map(tw).join('<br>')}${D.n === 1 ? '<div style="text-align:right;font-size:.7em;color:var(--mute);margin-top:6px">— Agent X</div>' : ''}</div></div>` });
add({ t: 'True or false?', html: () => `${lab('Story')}<h1>True or false?</h1><div class="tfwrap"><div class="story tfstory">${D.story.map(tw).join('<br>')}</div><div class="tfq">
 ${D.tf.map(([q, y]) => `<div class="tf"><span>${q}</span><button class="btn ok" ${y ? 'data-step' : ''} onclick="tfAns(this,${y},1)">True</button><button class="btn no" ${y ? '' : 'data-step'} onclick="tfAns(this,${y},0)">False</button></div>`).join('')}</div></div>` });
add({ t: 'Chant', html: () => `${lab('Chant')}<h1>Read. Slow… then fast!</h1><div class="chant${D.chant.split('<br>').slice(0, 2).some(l => l.length > 32) ? ' long' : ''}" id="ch3">${D.chant.split('<br>').slice(0, 2).join('<br>')}</div>${chantBtns('ch3')}` });
add({ t: 'Now I can', html: () => `${lab('✔ Mission complete', 'ok')}<h1>Now I can…</h1>
 <div class="row" style="gap:26px;align-items:center">
  <div style="max-width:560px;width:100%">${['read ' + NEW.join(', '), ...D.can, 'write new letters and words', 'decode a secret message'].map(t => `<button class="tile" data-step style="display:flex;align-items:center;gap:14px;width:100%;margin:8px 0;text-align:left;font-size:24px;font-weight:700" onclick="this.querySelector('.ck').textContent='✅'"><span class="ck" style="font-size:30px">⬜</span>I can ${t}</button>`).join('')}</div>
  <div class="tile" style="padding:22px 30px;text-align:center"><div style="font-weight:700;color:var(--mute)">Now you can read</div><div class="big" style="color:var(--pur)">${D.words}</div><div style="font-weight:700;color:var(--mute)">words</div><div class="row" style="margin-top:12px;gap:6px">${NEW.map(l => glyph(l, 40)).join('')}</div></div>
 </div>` });
add({ t: 'Homework', html: () => `${lab('Homework')}<h1>Your homework</h1>
 <div class="row" style="gap:26px"><div style="font-size:130px">📲</div><div class="tile" style="padding:24px 30px;text-align:left;font-size:24px;font-weight:700;line-height:1.7">Mission ${D.n} · ${D.title}<br><span style="color:var(--mute);font-weight:500">${D.hwTasks} tasks · new code · read · write</span></div></div>` });
add({ t: 'Feedback', html: () => `${lab('Feedback')}<h1>How was the mission?</h1>
 <div class="row" style="gap:12px;margin-bottom:22px" id="stars">${[1, 2, 3, 4, 5].map(k => `<button style="font-size:64px;filter:grayscale(1);opacity:.45" onclick="[...this.parentElement.children].forEach((b,j)=>{b.style.filter=j<${k}?'none':'grayscale(1)';b.style.opacity=j<${k}?1:.45})">⭐</button>`).join('')}</div>
 <div class="row" style="gap:16px">${[['😎', 'Easy'], ['🙂', 'OK'], ['🤯', 'Hard']].map(([e, t]) => `<button class="tile" style="width:150px;font-size:56px" onclick="[...this.parentElement.children].forEach(b=>b.style.borderColor='');this.style.borderColor='var(--pur)'">${e}<div style="font-size:20px;font-weight:800">${t}</div></button>`).join('')}</div>
 <div class="row" style="gap:20px;margin-top:20px;align-items:flex-end"><img src="${IMG}sam_wave.webp" alt="" style="height:150px"><div style="text-align:center"><div class="word" style="color:var(--pur)">Bye, agent!</div><div style="font-weight:700;color:var(--mute);font-size:18px;margin-top:4px">${D.next}</div></div><img src="${IMG}dan_wave.webp" alt="" style="height:150px"></div>` });

const X = [];
function lcAns(b, x, w) { const r = b.parentElement; if (x === w) { b.classList.add('hit'); r.querySelectorAll('.chip').forEach(y => { y.disabled = true; y.classList.add('stepped'); }); say(w); } else { b.classList.add('miss'); setTimeout(() => b.classList.remove('miss'), 600); } }
function oddAns(b, w, odd) { const r = b.parentElement; if (w === odd) { b.classList.add('hit'); r.querySelectorAll('.chip').forEach(y => { y.disabled = true; y.classList.add('stepped'); if (y !== b) y.style.opacity = .45; }); say(w); } else { say(w); b.classList.add('miss'); setTimeout(() => b.classList.remove('miss'), 600); } }
// Пары-«мемори» и рифмы: открыть две карточки, совпали — остаются
function pairGame(id, cards, onPair) { const el = document.getElementById(id); let open = [], done = 0;
 el.innerHTML = cards.map((c, k) => `<button class="mem" data-k="${k}">🔐</button>`).join('');
 el.querySelectorAll('.mem').forEach(b => b.onclick = () => { const c = cards[+b.dataset.k]; if (b.classList.contains('hit') || open.includes(b) || open.length === 2) return; b.innerHTML = c.html; b.classList.add('on'); if (c.w) say(c.w); open.push(b);
  if (open.length === 2) { const [a, z] = open, ca = cards[+a.dataset.k], cz = cards[+z.dataset.k];
   if (ca.key === cz.key) { a.classList.add('hit'); z.classList.add('hit'); open = []; done++; if (onPair) onPair(done); }
   else setTimeout(() => { [a, z].forEach(x => { x.innerHTML = '🔐'; x.classList.remove('on'); }); open = []; }, 1000); } }); }
if (D.n === 1) {
 X.push({ t: 'Memory', html: () => `${lab('⭐ Extra', 'x')}<h1>Memory: word + picture</h1><div id="mm" style="display:grid;grid-template-columns:repeat(4,150px);gap:12px;justify-content:center"></div><div class="fb" id="mmf"></div>`,
  after: () => { const c = []; D.memory.forEach(w => { c.push({ key: w, w, html: `<span style="font:800 40px Lexend">${w}</span>` }); c.push({ key: w, w: '', html: img(PIC[w], 'max-width:130px;max-height:130px') }); });
   pairGame('mm', c.sort(() => Math.random() - .5), d => { document.getElementById('mmf').innerHTML = `<span class="good">${d} / ${D.memory.length}</span>`; }); } });
 // Secret word: слово целиком зашифровано — ученик открывает значки по одному и читает
 X.push({ t: 'Secret word', html: () => `${lab('⭐ Extra', 'x')}<h1>Secret word! Tap. Read.</h1>
 <div class="tile" style="max-width:640px;margin:0 auto;padding:28px;background:var(--pur-s);border-color:#DCD3FF"><div id="sw"></div><div class="fb" id="swf" style="min-height:50px"></div>
 <div class="row"><button class="btn soft" id="swn" data-step="r">Next word →</button></div></div>`,
  after: () => { const W = D.secret; let n = 0;
   const show = () => { document.getElementById('sw').innerHTML = coded(W[n], 'swx', 96, []); document.getElementById('swf').textContent = `${n + 1} / ${W.length}`;
    document.querySelectorAll('#swx .gl').forEach(g => g.onclick = () => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); sound(g.dataset.l); if (!document.querySelector('#swx .gl:not(.done)')) { document.getElementById('swf').innerHTML = `<span class="good" style="font-size:34px">🔓 ${W[n]}</span>`; say(W[n]); } }); };
   document.getElementById('swn').onclick = () => { if (n === W.length - 1) { go(0); return; } n++; show(); if (n === W.length - 1) document.getElementById('swn').textContent = '✔ Done'; }; show(); } });
 X.push({ t: 'Real or fake?', html: () => `${lab('⭐ Extra', 'x')}<h1>Read. Real or fake?</h1>
 <div class="tile" style="max-width:520px;margin:0 auto;padding:24px"><div class="big" id="rf">—</div>
 <div class="row" style="margin-top:16px"><button class="btn ok" onclick="rfAns(1)">✔ Real</button><button class="btn no" onclick="rfAns(0)">✘ Fake</button><button class="btn soft" id="rfa" data-step="r" onclick="rfAns(RF[rfN][1])">👁 Answer</button></div><div class="fb" id="rff"></div></div>`,
  after: () => { window.RF = D.fake; window.rfN = 0; window.rfOk = 0; document.getElementById('rf').textContent = RF[0][0]; } });
} else {
 X.push({ t: 'Rhyme pairs', html: () => `${lab('⭐ Extra', 'x')}<h1>Find the rhymes!</h1><div id="rh" class="rh" style="display:grid;grid-template-columns:repeat(4,150px);gap:12px;justify-content:center"></div><div class="fb" id="rhf"></div>`,
  after: () => { const c = []; D.rhyme.forEach(([a, b], k) => { c.push({ key: k, w: a, html: `<span style="font:800 40px Lexend">${a}</span>` }); c.push({ key: k, w: b, html: `<span style="font:800 40px Lexend">${b}</span>` }); });
   pairGame('rh', c.sort(() => Math.random() - .5), d => { document.getElementById('rhf').innerHTML = `<span class="good">${d} / ${D.rhyme.length}</span>`; }); } });
 // Spot the mistake: в слове под картинкой одна буква неверная — найди и исправь
 X.push({ t: 'Spot the mistake', html: () => `${lab('⭐ Extra', 'x')}<h1>Spot the mistake! Tap the wrong letter.</h1><div style="max-width:700px;margin:0 auto">
 ${D.fix.map(([w, bad]) => `<div class="tf" style="grid-template-columns:110px 1fr 60px;padding-top:4px;padding-bottom:4px"><span>${img(PIC[w], 'max-height:72px;max-width:96px')}</span><span class="row" style="justify-content:flex-start;gap:8px">${[...bad].map((l, k) => `<button class="sbtn" style="height:64px;min-width:62px;font-size:40px" onclick="fixAns(this,${k},'${w}','${bad}')">${l}</button>`).join('')}</span><span class="fb"></span></div>`).join('')}</div>` });
 X.push({ t: 'Word chain', html: () => `${lab('⭐ Extra', 'x')}<h1>Change one letter. Read!</h1>
 <div class="tile" style="max-width:620px;margin:0 auto;padding:26px"><div class="big" id="wc" style="letter-spacing:.06em"></div><div class="fb" id="wcf"></div>
 <div class="row" style="margin-top:8px"><button class="btn" id="wcn" data-step="r">Next →</button></div></div>`,
  after: () => { const CH = D.chain; let n = 0; const show = () => { const w = CH[n], pr = CH[n - 1]; document.getElementById('wc').innerHTML = [...w].map((c, k) => `<span style="color:${pr && pr[k] !== c ? 'var(--pink)' : 'var(--ink)'}">${c}</span>`).join(''); document.getElementById('wcf').textContent = `${n + 1} / ${CH.length}`; say(w); };
   document.getElementById('wcn').onclick = () => { if (n === CH.length - 1) { go(0); return; } n++; show(); if (n === CH.length - 1) document.getElementById('wcn').textContent = '✔ Done'; }; show(); } });
}
function fixAns(b, k, w, bad) { const row = b.closest('.tf'); if (w[k] !== bad[k]) { b.textContent = w[k]; b.classList.add('hit'); row.querySelectorAll('.sbtn').forEach(x => x.disabled = true); row.querySelector('.fb').innerHTML = '<span class="good">✔</span>'; say(w); } else { b.classList.add('miss'); setTimeout(() => b.classList.remove('miss'), 600); } }
'''

def build(n):
    d = L[n]; m = META[n]
    tricky_all = sorted({w.lower() for w in d['tricky'] + d['tricky_old']})
    data = dict(n=n, title=m['title'], old=m['old'], new=d['new'].replace(' ', ''),
        anchor={l: [w, None, s.strip('/')] for l, w, s in d['anchors']}, pic=PIC,
        trickyAll=tricky_all, tricky=d['tricky'], trickyOld=d['tricky_old'],
        message=d['message'], sceneMsg=m['scene_msg'], sceneStory=m['scene_story'], msgFrom=m['msg_from'],
        chantOld=(d['chant_old'] or '').replace(' / ', '<br>'), chant=d['chant'].replace(' / ', '<br>'),
        speed=d['speed'], hear=d['hear'], copy=d['copy'], copyMore=d['copy_more'], blend=d['blend'],
        chain=d['chain'], fake=d['fake'], build=d['build'], read=m['read'], dict=d['dict'], dictPlus=d['dict_plus'],
        story=d['story'], tf=d['tf'], can=m['can'], words=m['words'], next=m['next'],
        cb=m['cb'], ml=m['ml'], ws=m['ws'], hwTasks=m['hw_tasks'],
        **{k: m[k] for k in ('lc', 'bingo', 'memory', 'secret', 'odd', 'sort', 'sb', 'rhyme', 'fix') if k in m}, vowels=[v for v in 'aeiou' if v in m['old'] + d['new'].replace(' ', '')])
    js = JS.replace('__D__', json.dumps(data, ensure_ascii=False))
    s = SRC
    s = s.replace('<title>Reading Club 10+ · Mission 3 · The Red Cup</title>', f'<title>Reading Club 10+ · Mission {n} · {m["title"]}</title>')
    s = s.replace('<span class="pill">Mission 3</span>', f'<span class="pill">Mission {n}</span>')
    a = s.index("const SND = "); b = s.index("function hearAns")
    s = s[:a] + js.lstrip('\n') + '\n' + s[b:]
    k = s.index('</style>'); s = s[:k] + CSS + s[k:]
    # поиск слов: сетка и список — из данных урока
    s = s.replace("const G = ['catpo', 'mupen', 'cupso', 'sunig', 'redmt'];", "const G = D.ws.g;")
    s = s.replace("const w = ['cat', 'pen', 'sun', 'red', 'cup'].find(", "const w = D.ws.w.find(")
    s = s.replace("document.getElementById('wsl').innerHTML = ['cat', 'sun', 'red', 'cup', 'pen'].map(", "document.getElementById('wsl').innerHTML = D.ws.w.map(")
    # предзагрузка — картинки этого урока
    a = s.index("setTimeout(() => {\n const L = [...'satpinmdogckeur']"); b = s.index("}, 300);", a)
    pre = ("setTimeout(() => {\n const L = [...'satpinmdog'].map(l => CIP + l + '.webp')\n"
           "  .concat([...new Set([D.sceneMsg, D.sceneStory, ...Object.values(PIC), ...D.read.map(r => r[1]), ...(D.sb || []).map(r => r[1]).filter(Boolean), 'u3t/sam_wave', 'u3t/dan_wave'])].map(f => MED + f + '.webp'))\n"
           "  .concat(NEW.map(l => MED + 'write2/' + l + '.svg'));\n"
           " window._pre = L.map(u => { const im = new Image(); im.src = u; return im; });\n")
    s = s[:a] + pre + s[b:]
    for bad in ('Mission 3', 'rc10_best_u3', 'Red Cup', "'catpo'"):
        assert bad not in s, (n, bad)
    open(os.path.join(ROOT, f'lessons/reading10/u{n}.html'), 'w', encoding='utf-8').write(s)
    print(f'u{n}.html', len(s))

if __name__ == '__main__':
    for n in (1, 2): build(n)
