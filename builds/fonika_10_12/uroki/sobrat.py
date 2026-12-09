# Сборка интерактивных уроков Reading Club 10+ с урока 4: python3 builds/fonika_10_12/uroki/sobrat.py 4 5
# Каркас (сюжетные экраны, помощники, навигация, штамп DECODED, fit()) — общий с уроками 1–2:
# берётся из sobrat_u1_u2.py (а через него из lessons/reading10/u3.html) и здесь не дублируется.
# Тренировка и ⭐ Extra у каждого урока свои: META[n]['train'] и META[n]['extra'] — имена экранов
# из реестров TR и XT ниже (Анна 09.12.2026, «50 ок»: наборы не повторяются, хорошую механику —
# «под разным соусом»). Тексты — teksty/dannye.py; картинки — PIC.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sobrat_u1_u2 as B  # build там не запускается: только при прямом вызове
from dannye import L
ROOT = B.ROOT

PIC = dict(B.PIC)
for w in ('hat bus bag leg jam bed hen log hug fox van web zip box jet tin top pit tap').split():
    PIC[w] = 'obj/' + w
for w in ('cat cup dog pen pig pot map pan rat sun kid ten'.split()):
    PIC[w] = 'u3t/' + w

META = {
 4: dict(title='The Big Red Bus', scene_msg='sceny/u4_msg', scene_story='sceny/u4_story',
         msg_from='📍 At the bus stop', words='70+', next='🗺️ Next mission: what is in the bag?',
         read=[['He is on the bus.', 'sceny/u4_story'], ['She is at the bus stop.', 'sceny/u4_msg'], ['Run to the bus!', 'geroi/man_run']],
         can=['read hat, bus, jam…', 'read he, she, is, to'],
         train=['Hear it', 'write', 'Word building', 'Blending', 'Sound sort', 'tricky', 'Sentence builder', 'dict'],
         extra=['Code breaker', 'Rhyme pairs', 'Bingo'],
         sort=dict(cols=['b', 'd'], words=['bed', 'dog', 'bag', 'dig', 'bus', 'dad', 'bun', 'den']),
         sb=[['a big red bus', 'obj/bus'], ['a hen in a hat', 'obj/hen'], ['a bag on a bed', 'obj/bed'], ['He is on the bus.', 'sceny/u4_story']],
         cb=['hat', 'bus', 'fun', 'leg', 'jam', 'bed'],
         rhyme=[['hat', 'bat'], ['bug', 'hug'], ['fun', 'bun'], ['leg', 'beg'], ['log', 'dog'], ['hen', 'ten']],
         bingo=['hat', 'bus', 'fun', 'leg', 'jam', 'bed', 'hen', 'log', 'bag']),
 5: dict(title='The Box in the Van', scene_msg='sceny/u5_msg', scene_story='sceny/u5_story',
         msg_from='📦 On the van', words='100+', next='🗺️ Next mission: the master key!',
         read=[['My van.', 'obj/van'], ['Go, go, go!', 'geroi/man_run'], ['It was in the box.', 'obj/box_zip']],
         can=['read van, box, quiz…', 'read was, my, go, no'],
         train=['Odd one out', 'write', 'Word chain', 'Blending', 'tricky', 'Sentence fixer', 'Bingo', 'dict'],
         extra=['Memory', 'Spot the mistake', 'Word search'],
         odd=[[['van', 'vet', 'web', 'vat'], 'web'], [['wig', 'win', 'yes', 'wet'], 'yes'], [['zip', 'zap', 'fox', 'zest'], 'fox'], [['quiz', 'quit', 'yum', 'quick'], 'yum']],
         sf=['Zip up the box.', 'The fox is in the box.', 'My dog is wet.', 'Go to the van!'],
         bingo=['van', 'wet', 'box', 'yes', 'zip', 'web', 'fox', 'jet', 'wig'],
         memory=['van', 'box', 'zip', 'web'],
         fix=[['van', 'vun'], ['box', 'bix'], ['fox', 'fux'], ['web', 'wib'], ['zip', 'zep']],
         ws=dict(g=['vanyf', 'boxwo', 'zipex', 'quybk', 'hglmd'], w=['van', 'box', 'zip', 'web', 'fox'])),
}

CSS = B.CSS + r'''
/* урок 4: Blending «лифт»; урок 5: Blending «кодовый замок», Sentence fixer */
.lift{display:flex;justify-content:center;gap:14px;height:250px;align-items:flex-start;border-top:6px solid var(--pur);padding-top:16px;width:560px;max-width:100%;margin:0 auto}
.lift .lc{width:100px;display:flex;flex-direction:column;align-items:center}
.lift .lb{font:800 104px/1 Lexend;color:#CFC8E4;transform:translateY(118px);transition:transform .7s cubic-bezier(.3,1.25,.5,1),color .3s}
.lift .lb.up{transform:translateY(0);color:var(--ink)}
.lift.read .lb{color:var(--pur)}
.lock{display:flex;justify-content:center;gap:12px;padding:18px 22px;background:#2B2540;border-radius:24px;box-shadow:inset 0 4px 12px rgba(0,0,0,.4)}
.lock .lw{width:104px;height:124px;border-radius:16px;background:#14111F;display:grid;place-items:center;font:800 70px Lexend;color:#5E5680;transition:background .3s}
.lock .lw.on{background:#fff;color:var(--ink);animation:roll .45s}
.lock.open .lw{background:var(--ok-s);color:var(--ok)}
@keyframes roll{0%{transform:rotateX(90deg)}100%{transform:rotateX(0)}}
.chip.swp{border-color:var(--or);background:var(--or-s)}
.sbtn.chg{border-color:var(--pink);background:var(--pink-s);animation:pulse 1s infinite}
@keyframes pulse{50%{transform:scale(1.08)}}
.ac.sm{width:88px;padding:6px 4px}
.htile{width:150px;cursor:pointer;position:relative}
.tfstory.long{white-space:normal;flex:0 1 52%}.tfq{min-width:430px}
.htile .mk{position:absolute;top:6px;right:10px;font-size:34px}
'''

JS_TRAIN = r'''
// ===== Тренировка уроков 4+ — реестр экранов, порядок задаёт D.train (sobrat.py, META) =====
const nextBtn = (id, W, show) => { document.getElementById(id).onclick = () => { if (n_[id] === W.length - 1) { go(i + 1); return; } n_[id]++; show(n_[id]); if (n_[id] === W.length - 1) document.getElementById(id).textContent = '✔ Done →'; }; n_[id] = 0; show(0); };
const n_ = {};
const TR = {
 write: writeIt, tricky: trickyRead, dict: dictation,
 // Hear it «лови звук»: картинки, нажатие — слово звучит; есть звук — зелёная галочка, нет — красная
 'Hear it': () => add({ t: 'Hear it', html: () => `${lab('Hear it')}<h1>Tap the pictures with ${D.hear[0]}!</h1>
  <div class="row" style="gap:14px">${D.hear[1].map(([w, y]) => `<div class="tile htile" ${y ? 'data-step' : ''} onclick="htAns(this,'${w}',${y})"><span class="mk"></span>${pic(w, 'max-height:120px;max-width:120px')}</div>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn soft" onclick="sound(D.hear[0].replace(/\\//g,''))">🔊 ${D.hear[0]}</button></div><div class="fb" id="htf"></div>` }),
 // Word building «по шифру»: слово показано значками шифра, ученик набирает его магнитами
 'Word building': () => add({ t: 'Word building', html: () => `${lab('Word building')}<h1>Read the code. Make the word.</h1>
  <div class="row" style="gap:30px;align-items:center"><div id="wbp" style="width:260px;display:grid;place-items:center;min-height:200px"></div><div><div class="row" id="wbs"></div><div class="row" id="wbt" style="margin-top:16px"></div><div class="fb" id="wbf"></div>
  <div class="row"><button class="btn soft" id="wbn" data-step="r">Next →</button></div></div></div>`,
  after: () => { const W = D.build, C = ['#B8322A', '#1F3352', '#C08A2E', '#3C8A5A', '#2F6E7A']; let got = [];
   const draw = n => { const w = W[n]; document.getElementById('wbp').innerHTML = coded(w, 'wbx', 76, []); got = [];
    const extra2 = [...OLD, ...NEW].filter(x => !w.includes(x)).sort(() => Math.random() - .5).slice(0, 2);
    document.getElementById('wbt').innerHTML = [...w, ...extra2].sort(() => Math.random() - .5).map((l, k) => `<button class="mag" data-l="${l}" style="background:${C[k % 5]}">${l}</button>`).join('');
    document.querySelectorAll('#wbt .mag').forEach(t => t.onclick = () => { if (got.length >= w.length) return; t.dataset.used = got.length; got.push(t.dataset.l); t.style.visibility = 'hidden'; sound(t.dataset.l); upd(n); }); upd(n); };
   const upd = n => { const w = W[n]; document.getElementById('wbs').innerHTML = [...w].map((_, k) => `<div class="slot" data-k="${k}">${got[k] || ''}</div>`).join('');
    document.querySelectorAll('#wbs .slot').forEach(s => s.onclick = () => { const k = +s.dataset.k; if (k !== got.length - 1) return; got.pop(); const t = [...document.querySelectorAll('#wbt .mag')].find(t => t.dataset.used == k); if (t) { t.style.visibility = 'visible'; delete t.dataset.used; } upd(n); });
    const f = document.getElementById('wbf'), ok = got.join('') === w;
    if (got.length === w.length) f.innerHTML = ok ? `<span class="good">✔ ${w}!</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`;
    if (ok) { say(w); document.querySelectorAll('#wbx .gl').forEach(g => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); }); if (allPic(W)) document.getElementById('wbp').insertAdjacentHTML('beforeend', pic(w, 'max-height:130px;margin-top:8px')); } };
   nextBtn('wbn', W, draw); } }),
 // Sound sort «по первому звуку»: две колонки-буквы, слово — в ту, с какого звука оно начинается
 'Sound sort': () => add({ t: 'Sound sort', html: () => `${lab('Sound sort')}<h1>Read. ${D.sort.cols.join(' or ')}? Sort by the first sound.</h1>
  <div class="row" id="ssw" style="gap:10px;margin-bottom:18px">${D.sort.words.map(w => `<button class="chip" data-w="${w}">${w}</button>`).join('')}</div>
  <div class="row" style="gap:24px;align-items:stretch">${D.sort.cols.map(c => `<div class="tile ssc" data-c="${c}" style="width:320px;min-height:210px;cursor:pointer"><div style="font:800 80px/1 Lexend;color:var(--pur)">${c.toUpperCase()}${c}</div><button class="btn soft" style="margin-top:6px" onclick="event.stopPropagation();sound('${c}')">🔊 /${c}/</button><div class="row ssl" style="gap:8px;margin-top:12px"></div></div>`).join('')}</div>
  <div class="row"><button class="btn soft" id="ssa" data-step="r">👁 Show one</button></div>`,
  after: () => { let sel = null; const col = w => w[0].toLowerCase();
   const put = x => { const c = document.querySelector(`.ssc[data-c="${col(x.dataset.w)}"] .ssl`); x.classList.remove('sel'); x.classList.add('hit'); x.onclick = null; c.appendChild(x); say(x.dataset.w); sel = null; if (!document.querySelector('#ssw .chip')) document.getElementById('ssa').textContent = '✔ Done →'; };
   document.querySelectorAll('#ssw .chip').forEach(x => x.onclick = () => { document.querySelectorAll('#ssw .chip').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); sel = x; });
   document.querySelectorAll('.ssc').forEach(c => c.onclick = () => { if (!sel) return; if (col(sel.dataset.w) === c.dataset.c) put(sel); else { c.classList.add('miss'); setTimeout(() => c.classList.remove('miss'), 600); } });
   document.getElementById('ssa').onclick = () => { const x = document.querySelector('#ssw .chip'); if (x) put(x); else go(i + 1); }; } }),
 'Sentence builder': () => add({ t: 'Sentence builder', html: () => `${lab('Sentence builder')}<h1>Make the sentence.</h1>
  <div class="row" style="gap:30px;align-items:center"><div id="sbp" style="width:260px;display:grid;place-items:center"></div><div style="max-width:720px"><div class="row" id="sbs" style="gap:8px;min-height:84px"></div><div class="row" id="sbt" style="margin-top:16px;gap:10px"></div><div class="fb" id="sbf"></div>
  <div class="row"><button class="btn soft" id="sba" data-step>👁 Answer</button><button class="btn soft" id="sbn" data-step="r">Next →</button></div></div></div>`,
  after: () => { const W = D.sb, P = W.every(x => x[1]); let got = [];
   const draw = n => { const [s, im] = W[n], toks = s.split(' '); got = []; document.getElementById('sbp').innerHTML = P ? img(im, 'max-width:250px;max-height:230px') : ''; document.getElementById('sba').classList.remove('stepped');
    document.getElementById('sbt').innerHTML = toks.map((t, k) => [t, k]).sort(() => Math.random() - .5).map(([t, k]) => `<button class="chip" data-k="${k}">${t}</button>`).join('');
    document.querySelectorAll('#sbt .chip').forEach(t => t.onclick = () => { got.push(t); t.style.visibility = 'hidden'; upd(n); }); upd(n); };
   const upd = n => { const [s] = W[n], toks = s.split(' '); document.getElementById('sbs').innerHTML = got.map((t, k) => `<button class="chip on" data-k="${k}">${t.textContent}</button>`).join('') || '<span class="fb">…</span>';
    document.querySelectorAll('#sbs .chip').forEach(x => x.onclick = () => { if (+x.dataset.k !== got.length - 1) return; got.pop().style.visibility = 'visible'; upd(n); });
    const f = document.getElementById('sbf'), ok = got.map(t => t.textContent).join(' ') === s; if (got.length === toks.length) f.innerHTML = ok ? `<span class="good">✔ ${s}</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`; if (ok) say(s); };
   document.getElementById('sba').onclick = () => { const n = n_.sbn, toks = W[n][0].split(' '); got.forEach(t => t.style.visibility = 'visible'); got = []; const pool = [...document.querySelectorAll('#sbt .chip')]; toks.forEach((_, k) => { const t = pool.find(x => +x.dataset.k === k); got.push(t); t.style.visibility = 'hidden'; }); upd(n); };
   nextBtn('sbn', W, draw); } }),
 // Odd one out «по первому звуку»
 'Odd one out': () => add({ t: 'Odd one out', html: () => `${lab('Odd one out')}<h1>Read. Which one starts with a different sound?</h1>
  <div style="max-width:860px;margin:0 auto">${D.odd.map(([ws, odd], k) => `<div class="row" style="justify-content:center;gap:12px;margin:10px 0"><b style="font:800 24px Lexend;color:var(--mute);width:34px">${k + 1}</b>${ws.map(w => `<button class="chip" ${w === odd ? 'data-step' : ''} onclick="oddAns(this,'${w}','${odd}')">${w}</button>`).join('')}</div>`).join('')}</div>` }),
 // Word chain «переверни букву»: буква, которая меняется, мигает; нажатие — она переворачивается со звуком
 'Word chain': () => add({ t: 'Word chain', html: () => `${lab('Word chain')}<h1>Tap the pink letter. Read the new word!</h1>
  <div class="tile" style="max-width:620px;margin:0 auto;padding:26px"><div class="row" id="wc" style="gap:10px"></div><div class="fb" id="wcf"></div>
  <div class="row" style="margin-top:8px"><button class="btn soft" id="wcn" data-step="r">Next →</button></div></div>`,
  after: () => { const CH = D.chain;
   const show = n => { const w = CH[n], nx = CH[n + 1], el = document.getElementById('wc'); el.innerHTML = [...w].map((c, k) => `<button class="sbtn ${nx && nx[k] !== c ? 'chg' : ''}" ${nx && nx[k] !== c ? 'data-step' : ''} data-k="${k}">${c}</button>`).join('');
    document.getElementById('wcf').textContent = `${n + 1} / ${CH.length - 1}`; say(w);
    const b = el.querySelector('.chg'); if (b) b.onclick = () => { if (!b.classList.contains('chg')) return; b.classList.remove('chg'); b.classList.add('hit'); b.textContent = nx[+b.dataset.k]; sound(nx[+b.dataset.k]); setTimeout(() => say(nx), 700); document.getElementById('wcf').innerHTML = `<span class="good">${w} → ${nx}</span>`; }; };
   nextBtn('wcn', CH.slice(0, -1), show); } }),
 // Sentence fixer: два слова стоят не на своих местах — нажать на оба, они меняются местами
 'Sentence fixer': () => add({ t: 'Sentence fixer', html: () => `${lab('Sentence fixer')}<h1>Two words are mixed up. Tap them to swap!</h1>
  <div class="tile" style="max-width:860px;margin:0 auto;padding:26px"><div class="row" id="sfx" style="gap:10px;min-height:90px"></div><div class="fb" id="sff" style="min-height:50px"></div>
  <div class="row"><button class="btn soft" id="sfa" data-step>👁 Answer</button><button class="btn soft" id="sfn" data-step="r">Next →</button></div></div>`,
  after: () => { const W = D.sf; let t = [], sel = null; const norm = s => s.toLowerCase().replace(/[.!?,]/g, '');
   const draw = n => { const r = norm(W[n]).split(' '); let a, b; do { a = Math.floor(Math.random() * r.length); b = Math.floor(Math.random() * r.length); } while (a === b || r[a] === r[b]); t = [...r]; [t[a], t[b]] = [t[b], t[a]]; sel = null; document.getElementById('sfa').classList.remove('stepped'); render(n); };
   const render = n => { const el = document.getElementById('sfx'), ok = t.join(' ') === norm(W[n]); el.innerHTML = t.map((w, k) => `<button class="chip ${ok ? 'hit' : ''}" data-k="${k}">${w}</button>`).join('');
    document.getElementById('sff').innerHTML = ok ? `<span class="good">✔ ${W[n]}</span>` : `${n + 1} / ${W.length}`; if (ok) { say(W[n]); return; }
    el.querySelectorAll('.chip').forEach(x => x.onclick = () => { const k = +x.dataset.k; if (sel === null) { sel = k; x.classList.add('swp'); return; } [t[sel], t[k]] = [t[k], t[sel]]; sel = null; render(n); }); };
   document.getElementById('sfa').onclick = () => { t = norm(W[n_.sfn]).split(' '); render(n_.sfn); };
   nextBtn('sfn', W, draw); } }),
 // Bingo «по шифру»: слово приходит значками шифра — ученик расшифровывает и находит его в сетке
 'Bingo': () => add({ t: 'Bingo', html: () => `${lab('Bingo')}<h1>Read the code. Find it. Bingo!</h1>
  <div class="row" style="gap:34px;align-items:center"><div id="bg" style="display:grid;grid-template-columns:repeat(3,160px);gap:12px">${D.bingo.map(w => `<button class="chip" data-w="${w}" style="height:96px;font-size:40px">${w}</button>`).join('')}</div>
  <div style="width:290px;text-align:center"><div id="bgx" style="min-height:96px;display:grid;place-items:center"></div><button class="btn" id="bgc" data-step="r" style="font-size:22px;padding:12px 24px">🔐 New code</button><div class="fb" id="bgf" style="margin-top:12px;min-height:60px"></div></div></div>`,
  after: () => { const g = document.getElementById('bg'), f = document.getElementById('bgf'), c = document.getElementById('bgc'); const order = [...D.bingo].sort(() => Math.random() - .5); let k = -1, bingo = false;
   const cell = w => g.querySelector(`[data-w="${w}"]`);
   const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
   const check = () => { const hit = [...g.children].map(x => x.classList.contains('hit')); if (!bingo && lines.some(l => l.every(j => hit[j]))) { bingo = true; f.innerHTML = '<span class="good" style="font-size:34px">BINGO! 🎉</span>'; } };
   c.onclick = () => { if (k >= 0 && k < order.length && !cell(order[k]).classList.contains('hit')) { cell(order[k]).classList.add('hit', 'shown'); say(order[k]); check(); } k++; if (k >= order.length) { c.textContent = '🏁'; c.disabled = true; document.getElementById('bgx').innerHTML = ''; return; } document.getElementById('bgx').innerHTML = coded(order[k], 'bgw', 62, []); if (!bingo) f.textContent = `${k + 1} / ${order.length}`; };
   g.querySelectorAll('.chip').forEach(x => x.onclick = () => { if (k < 0 || k >= order.length || x.classList.contains('hit')) return; if (x.dataset.w === order[k]) { x.classList.add('hit'); say(x.dataset.w); document.querySelectorAll('#bgw .gl').forEach(q => { q.querySelector('.lt').textContent = q.dataset.c; q.classList.add('done'); }); check(); } else { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 600); } }); } }),
};
// Blending — каждый урок своя механика (Анна 09.12.2026): урок 4 «лифт», урок 5 «кодовый замок»
TR.Blending = D.n === 4 ? () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Lift the letters. Blend. Read!</h1>
 <div class="tile" style="max-width:900px;margin:0 auto;padding:24px 28px;display:flex;gap:24px;align-items:center;justify-content:center">
  <div><div class="lift" id="lf"></div><div class="row" style="margin-top:10px"><button class="btn" id="lfb" data-step>⬆ Lift</button><button class="btn soft" id="lfn" data-step="r">Next word →</button></div><div class="fb" id="lfc"></div></div>
  <div id="lfp" class="blp"></div></div>`,
 after: () => { const W = D.blend; let k = 0, cur = 0; const el = document.getElementById('lf'), b = document.getElementById('lfb'), p = document.getElementById('lfp');
  const show = n => { cur = n; k = 0; el.className = 'lift'; el.innerHTML = [...W[n]].map(l => `<div class="lc"><span class="lb">${l}</span></div>`).join(''); p.innerHTML = '?'; p.classList.remove('on'); b.textContent = '⬆ Lift'; b.classList.remove('stepped'); document.getElementById('lfc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Ls = el.querySelectorAll('.lb'); if (k < Ls.length) { Ls[k].classList.add('up'); sound(W[cur][k].toLowerCase()); k++; b.textContent = k < Ls.length ? '⬆ Lift' : '🔊 Read!'; keep(b); return; }
   if (!p.classList.contains('on')) { el.classList.add('read'); p.classList.add('on'); p.innerHTML = allPic(W) ? pic(W[cur].toLowerCase(), 'max-width:180px') : '<span class="good" style="font-size:70px">✔</span>'; say(W[cur].toLowerCase()); b.textContent = '✔ ' + W[cur]; } };
  nextBtn('lfn', W, show); } })
 : () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Crack the lock. Blend. Read!</h1>
 <div class="tile" style="max-width:820px;margin:0 auto;padding:26px 30px"><div class="row" style="gap:18px;align-items:center"><div style="font-size:72px" id="lkk">🔒</div><div class="lock" id="lk"></div></div>
  <div class="row" style="margin-top:22px"><button class="btn" id="lkb" data-step>🔢 Click</button><button class="btn soft" id="lkn" data-step="r">Next word →</button></div><div class="fb" id="lkc"></div></div>`,
 after: () => { const W = D.blend; let k = 0, cur = 0, U = []; const el = document.getElementById('lk'), b = document.getElementById('lkb');
  const show = n => { cur = n; k = 0; U = W[n].match(/qu|./g); el.className = 'lock'; el.innerHTML = U.map(() => `<span class="lw">?</span>`).join(''); document.getElementById('lkk').textContent = '🔒'; b.textContent = '🔢 Click'; b.classList.remove('stepped'); document.getElementById('lkc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Ls = el.querySelectorAll('.lw'); if (k < Ls.length) { Ls[k].textContent = U[k]; Ls[k].classList.add('on'); sound(U[k]); k++; b.textContent = k < Ls.length ? '🔢 Click' : '🔓 Open!'; keep(b); return; }
   if (!el.classList.contains('open')) { el.classList.add('open'); document.getElementById('lkk').textContent = '🔓'; say(W[cur]); b.textContent = '✔ ' + W[cur]; } };
  nextBtn('lkn', W, show); } });
function htAns(t, w, y) { say(w); if (t.classList.contains('hit')) return; if (y) { t.classList.add('hit'); t.style.borderColor = 'var(--ok)'; t.style.background = 'var(--ok-s)'; t.querySelector('.mk').textContent = '✔'; } else { t.querySelector('.mk').textContent = '✘'; t.style.borderColor = 'var(--red)'; setTimeout(() => { t.style.borderColor = ''; t.querySelector('.mk').textContent = ''; }, 800); }
 const left = [...document.querySelectorAll('.htile[data-step]')].filter(x => !x.classList.contains('hit')).length; document.getElementById('htf').innerHTML = left ? '' : '<span class="good">✔ All found!</span>'; }
D.train.forEach(k => TR[k]());
'''

JS_EXTRA = r'''
const XT = {
 'Code breaker': () => X.push({ t: 'Code breaker', html: () => `${lab('⭐ Extra', 'x')}<h1>Code breaker!</h1>
  <div class="tile" style="max-width:560px;margin:0 auto;padding:24px"><div id="cbw" style="min-height:80px"></div><div class="timer" id="cbt">0.0 s</div><input id="cbi" autocomplete="off" style="font:800 34px Lexend;width:220px;text-align:center;border:3px solid var(--line);border-radius:18px;padding:8px;margin-top:10px"><div class="fb" id="cbf"></div></div>`,
  after: () => { const W = D.cb; let n = 0, t0 = Date.now(); window._tm = setInterval(() => document.getElementById('cbt').textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s', 100);
   const show = () => { document.getElementById('cbw').innerHTML = coded(W[n], 'cbx', 58); const inp = document.getElementById('cbi'); inp.value = ''; inp.focus(); document.getElementById('cbf').textContent = `${n + 1} / ${W.length}`; };
   document.getElementById('cbi').oninput = e => { if (e.target.value.trim().toLowerCase() === W[n]) { say(W[n]); n++; if (n >= W.length) { clearInterval(window._tm); document.getElementById('cbw').innerHTML = '<div class="big">🏁</div>'; document.getElementById('cbf').innerHTML = `<span class="good">${W.length} / ${W.length} — cracked!</span>`; } else show(); } }; show(); } }),
 'Rhyme pairs': () => X.push({ t: 'Rhyme pairs', html: () => `${lab('⭐ Extra', 'x')}<h1>Find the rhymes!</h1><div id="rh" class="rh" style="display:grid;grid-template-columns:repeat(4,150px);gap:12px;justify-content:center"></div><div class="fb" id="rhf"></div>`,
  after: () => { const c = []; D.rhyme.forEach(([a, b], k) => { c.push({ key: k, w: a, html: `<span style="font:800 40px Lexend">${a}</span>` }); c.push({ key: k, w: b, html: `<span style="font:800 40px Lexend">${b}</span>` }); });
   pairGame('rh', c.sort(() => Math.random() - .5), d => { document.getElementById('rhf').innerHTML = `<span class="good">${d} / ${D.rhyme.length}</span>`; }); } }),
 // Bingo на слух (в Extra урока 4): учитель или 🔊 называет слово
 'Bingo': () => X.push({ t: 'Bingo', html: () => `${lab('⭐ Extra', 'x')}<h1>Listen. Find it. Bingo!</h1>
  <div class="row" style="gap:34px;align-items:center"><div id="bg" style="display:grid;grid-template-columns:repeat(3,160px);gap:12px">${D.bingo.map(w => `<button class="chip" data-w="${w}" style="height:96px;font-size:40px">${w}</button>`).join('')}</div>
  <div style="width:250px;text-align:center"><button class="btn" id="bgc" data-step="r" style="font-size:24px;padding:14px 26px">🔊 Call</button><div class="row" style="margin-top:10px"><button class="btn soft" id="bgr">🔁 Again</button></div><div class="fb" id="bgf" style="margin-top:14px;min-height:70px"></div></div></div>`,
  after: () => { const g = document.getElementById('bg'), f = document.getElementById('bgf'), c = document.getElementById('bgc'); const order = [...D.bingo].sort(() => Math.random() - .5); let k = -1, bingo = false;
   const cell = w => g.querySelector(`[data-w="${w}"]`);
   const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
   const check = () => { const hit = [...g.children].map(x => x.classList.contains('hit')); if (!bingo && lines.some(l => l.every(j => hit[j]))) { bingo = true; f.innerHTML = '<span class="good" style="font-size:34px">BINGO! 🎉</span>'; } };
   c.onclick = () => { if (k >= 0 && k < order.length && !cell(order[k]).classList.contains('hit')) { cell(order[k]).classList.add('hit', 'shown'); check(); } k++; if (k >= order.length) { c.textContent = '🏁'; c.disabled = true; return; } say(order[k]); if (!bingo) f.textContent = `${k + 1} / ${order.length}`; };
   document.getElementById('bgr').onclick = () => { if (k >= 0 && k < order.length) say(order[k]); };
   g.querySelectorAll('.chip').forEach(x => x.onclick = () => { if (k < 0 || x.classList.contains('hit')) return; if (x.dataset.w === order[k]) { x.classList.add('hit'); say(x.dataset.w); check(); } else { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 600); } }); } }),
 'Memory': () => X.push({ t: 'Memory', html: () => `${lab('⭐ Extra', 'x')}<h1>Memory: word + picture</h1><div id="mm" style="display:grid;grid-template-columns:repeat(4,150px);gap:12px;justify-content:center"></div><div class="fb" id="mmf"></div>`,
  after: () => { const c = []; D.memory.forEach(w => { c.push({ key: w, w, html: `<span style="font:800 40px Lexend">${w}</span>` }); c.push({ key: w, w: '', html: img(PIC[w], 'max-width:130px;max-height:130px') }); });
   pairGame('mm', c.sort(() => Math.random() - .5), d => { document.getElementById('mmf').innerHTML = `<span class="good">${d} / ${D.memory.length}</span>`; }); } }),
 'Spot the mistake': () => X.push({ t: 'Spot the mistake', html: () => `${lab('⭐ Extra', 'x')}<h1>Spot the mistake! Tap the wrong letter.</h1><div style="max-width:700px;margin:0 auto">
  ${D.fix.map(([w, bad]) => `<div class="tf" style="grid-template-columns:110px 1fr 60px;padding-top:4px;padding-bottom:4px"><span>${img(PIC[w], 'max-height:72px;max-width:96px')}</span><span class="row" style="justify-content:flex-start;gap:8px">${[...bad].map((l, k) => `<button class="sbtn" style="height:64px;min-width:62px;font-size:40px" onclick="fixAns(this,${k},'${w}','${bad}')">${l}</button>`).join('')}</span><span class="fb"></span></div>`).join('')}</div>` }),
 'Word search': () => X.push({ t: 'Word search', html: () => `${lab('⭐ Extra', 'x')}<h1>Find ${D.ws.w.length} words!</h1><div class="row" style="gap:30px"><div class="ws" id="ws"></div><div class="word" style="font-size:28px;line-height:1.5" id="wsl">${D.ws.w.join('<br>')}</div></div><div class="fb" id="wsf"></div>`, after: () => wsInit() }),
};
D.extra.forEach(k => XT[k]());
'''

def js():
    J = B.JS
    head = J[:J.index("if (D.n === 1) {\n add({ t: 'Hear it'")]
    plot = J[J.index('// ===== сюжет'):J.index('const X = [];')]
    helpers = J[J.index('const X = [];'):J.index("if (D.n === 1) {\n X.push")]
    fix = J[J.index('function fixAns'):]
    # Qu qu — одна «буква» урока 5: показываем парой, звук qu; в остальном код общий
    head = head.replace("const ANCHOR = D.anchor, PIC = D.pic;",
                        "const ANCHOR = D.anchor, PIC = D.pic;\nconst UP = l => l === 'q' ? 'Qu' : l.toUpperCase(), LO = l => l === 'q' ? 'qu' : l;")
    rep = [("`New code · ${n + 1} / 5`", "`New code · ${n + 1} / ${NEW.length}`"),
           ("<div class=\"nc-big\">${l.toUpperCase()}<span>${l}</span></div>", "<div class=\"nc-big\">${UP(l)}<span>${LO(l)}</span></div>"),
           ("Big <b>${l.toUpperCase()}</b>, small <b>${l}</b>.", "Big <b>${UP(l)}</b>, small <b>${LO(l)}</b>."),
           ("<span style=\"color:var(--red)\">${ANCHOR[l][0][0]}</span>${ANCHOR[l][0].slice(1)}", "<span style=\"color:var(--red)\">${ANCHOR[l][0].slice(0, LO(l).length)}</span>${ANCHOR[l][0].slice(LO(l).length)}"),
           # картинки во фразах Read — у всех или ни у одной (Анна 09.12.2026)
           ("${img(im, 'max-width:170px;max-height:220px')}", "${D.read.every(r => r[1]) ? img(im, 'max-width:200px;max-height:200px') : ''}")]
    for a, b in rep:
        assert a in head, a
        head = head.replace(a, b)
    plot = plot.replace("['read ' + NEW.join(', ')", "['read ' + NEW.map(LO).join(', ')")
    a = 'style="width:min(420px,100%);border-radius:22px'; assert a in plot
    plot = plot.replace(a, 'style="width:min(${D.story.length > 5 ? 300 : 420}px,100%);border-radius:22px')
    # длинная история (урок 4 — 7 строк) в True or false переносится, иначе вопросы сжимаются в столбик
    a = '<div class="story tfstory">'; assert a in plot
    plot = plot.replace(a, '<div class="story tfstory${D.story.join(\'\').length > 160 ? \' long\' : \'\'}">')
    # Agent check: с урока 5 в ключе 20+ значков — плитки мельче, чтобы влезли в два ряда
    a = "<button class=\"ac\" data-step data-l=\"${l}\">${glyph(l, 84)}"; assert a in head, a
    head = head.replace(a, a.replace('glyph(l, 84)', 'glyph(l, OLD.length > 15 ? 60 : 84)').replace('class="ac"', 'class="ac${OLD.length > 15 ? \' sm\' : \'\'}"'))
    return head + JS_TRAIN + plot + helpers + JS_EXTRA + fix

def build(n):
    d = L[n]; m = META[n]
    tricky_all = sorted({w.lower() for w in d['tricky'] + d['tricky_old']} | {'the', 'a', 'i'})
    new = d['new'].replace('qu', 'q').replace(' ', '')
    old = ''.join(sorted(set(''.join(L[k]['new'].replace('qu', 'q').replace(' ', '') for k in L if k < n and k <= 5)) | set('ckeur'),
                         key='satpinmdogckeurhbfljvwxyzq'.index))
    data = dict(n=n, title=m['title'], old=old, new=new,
        anchor={(l if l != 'qu' else 'q'): [w, None, s.strip('/')] for l, w, s in d['anchors']}, pic=PIC,
        trickyAll=tricky_all, tricky=d['tricky'], trickyOld=d['tricky_old'],
        message=d['message'], sceneMsg=m['scene_msg'], sceneStory=m['scene_story'], msgFrom=m['msg_from'],
        chantOld=(d['chant_old'] or '').replace(' / ', '<br>'), chant=d['chant'].replace(' / ', '<br>'),
        speed=d['speed'], hear=d['hear'], copy=d['copy'], copyMore=d['copy_more'], blend=d['blend'],
        chain=d['chain'], fake=d['fake'], build=d['build'], read=m['read'], dict=d['dict'], dictPlus=d['dict_plus'],
        story=d['story'], tf=d['tf'], can=m['can'], words=m['words'], next=m['next'], hwTasks=m.get('hw_tasks', HW_TASKS.get(n, 10)),
        train=m['train'], extra=m['extra'], ws=m.get('ws', dict(g=['xxxxx'], w=[])),
        **{k: m[k] for k in ('sort', 'sb', 'cb', 'rhyme', 'bingo', 'odd', 'sf', 'memory', 'fix') if k in m})
    s = B.SRC
    s = s.replace('<title>Reading Club 10+ · Mission 3 · The Red Cup</title>', f'<title>Reading Club 10+ · Mission {n} · {m["title"]}</title>')
    s = s.replace('<span class="pill">Mission 3</span>', f'<span class="pill">Mission {n}</span>')
    a = s.index("const SND = "); b = s.index("function hearAns")
    s = s[:a] + js().replace('__D__', json.dumps(data, ensure_ascii=False)).lstrip('\n') + '\n' + s[b:]
    k = s.index('</style>'); s = s[:k] + CSS + s[k:]
    s = s.replace("const G = ['catpo', 'mupen', 'cupso', 'sunig', 'redmt'];", "const G = D.ws.g;")
    s = s.replace("el.style.gridTemplateColumns = 'repeat(5,52px)'", "el.style.gridTemplateColumns = `repeat(${G[0].length},52px)`")
    s = s.replace("const w = ['cat', 'pen', 'sun', 'red', 'cup'].find(", "const w = D.ws.w.find(")
    s = s.replace("document.getElementById('wsl').innerHTML = ['cat', 'sun', 'red', 'cup', 'pen'].map(", "document.getElementById('wsl').innerHTML = D.ws.w.map(")
    s = s.replace("`<span class=\"good\">${found.size} / 5</span>`", "`<span class=\"good\">${found.size} / ${D.ws.w.length}</span>`")
    a = s.index("setTimeout(() => {\n const L = [...'satpinmdogckeur']"); b = s.index("}, 300);", a)
    pre = ("setTimeout(() => {\n const L = [...OLD, ...NEW].map(l => CIP + l + '.webp')\n"
           "  .concat([...new Set([D.sceneMsg, D.sceneStory, ...Object.values(PIC), ...D.read.map(r => r[1]), ...(D.sb || []).map(r => r[1]).filter(Boolean), 'u3t/sam_wave', 'u3t/dan_wave'])].map(f => MED + f + '.webp'))\n"
           "  .concat(NEW.map(l => MED + 'write2/' + l + '.svg'));\n"
           " window._pre = L.map(u => { const im = new Image(); im.src = u; return im; });\n")
    s = s[:a] + pre + s[b:]
    for bad in ('Mission 3', 'rc10_best_u3', 'Red Cup', "'catpo'"):
        assert bad not in s, (n, bad)
    # Агента X с лицом не показываем: единственное упоминание — экран урока 1 (ветка D.n === 1, здесь не работает)
    assert s.count('agx_') <= 1 and 'agx_' not in json.dumps(data), n
    # данные: только пройденные буквы и слова-исключения в том, что ученик читает
    known = set(old + new)
    tr = set(tricky_all) | {'sam', 'dan'}
    seen = [x[0] for x in m.get('sb', [])] + [x[0] for x in m['read']] + m.get('sort', {}).get('words', []) + m.get('cb', []) \
        + [w for p in m.get('rhyme', []) for w in p] + m.get('bingo', []) + [w for r, _ in m.get('odd', []) for w in r] + m.get('sf', []) \
        + m.get('memory', []) + [w for w, _ in m.get('fix', [])] + m.get('ws', {}).get('w', []) + m.get('ws', {}).get('g', []) \
        + d['blend'] + d['build'] + d['chain'] + [w for w, _ in d['hear'][1]] + d['dict'] + [d['dict_plus']]
    import re
    for t in seen:
        for x in re.findall(r'[A-Za-z]+', t):
            if x.lower() in tr: continue
            assert set(x.lower()) <= known, (n, x, t)
    for key in ('memory',):
        for w in m.get(key, []): assert w in PIC, w
    for w, _ in m.get('fix', []): assert w in PIC, w
    for r in m['ws']['w'] if 'ws' in m else []:
        g = m['ws']['g']; lines = g + [''.join(x) for x in zip(*g)]
        assert any(r in l or r[::-1] in l for l in lines), r
    open(os.path.join(ROOT, f'lessons/reading10/u{n}.html'), 'w', encoding='utf-8').write(s)
    print(f'u{n}.html', len(s))

HW_TASKS = {4: 10, 5: 10}  # сверяется с plan_dz.py

if __name__ == '__main__':
    for n in (int(x) for x in sys.argv[1:] or ['4', '5']): build(n)
