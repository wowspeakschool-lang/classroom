// Каркас уроков Reading Club 10+, версия 2 (замечания Анны 1–19, 30.12.2026). До него — `const D = {…}` урока.
// Описание для сборщиков — README.md рядом.
const MED = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/reading10/';
const SNDURL = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading10/zvuki_v2/';
const VOX = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading10/slova/v6/';
const VOX2 = new Set(['log', 'hide']);   // перезаписанные слова: файл <слово>_2.mp3 (выбор Анны 30.12.2026)
const CIP = MED + 'cipher/';
const ALPHA = 'abcdefghijklmnopqrstuvwxyz'.split('');
const OLD = (D.old || '').split(''), NEW = (D.new || '').split('');
const UP = l => l === 'q' ? 'Qu' : l.toUpperCase(), LO = l => l === 'q' ? 'qu' : l;
const TRICKY = ['i', 'the', 'a', ...(D.trickyOld || []), ...(D.tricky || [])].map(w => w.toLowerCase());
const DGS = D.dgAll || [];
const THIS = ['this', 'that', 'then', 'them', 'than', 'the'], OOB = ['book', 'look', 'cook', 'good', 'took', 'foot', 'wood', 'hook', 'looks'];
let mode = 40, extra = false, i = 0, opened = new Set(OLD);
try { mode = +(localStorage.getItem('rc10_mode') || 40); } catch (e) {}
const $ = id => document.getElementById(id), $$ = s => [...document.querySelectorAll('#scr ' + s)];
const S = [], X = [], add = o => S.push(o), bonus = o => X.push(o);

// ---------- звук ----------
let cur, spkEl;
const VOICE = new Set();                                   // всё, что должно быть озвучено: vo('dog', …) при создании экрана
const slug = t => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const vo = (...a) => { a.flat(9).filter(Boolean).forEach(t => VOICE.add(t)); };
function play(src, el) { try { if (cur) cur.pause(); if (spkEl) spkEl.classList.remove('spk'); cur = new Audio(src); spkEl = el || null; if (el) { el.classList.add('spk'); const off = () => el.classList.remove('spk'); cur.onended = off; cur.onerror = off; } cur.play().catch(() => { if (el) setTimeout(() => el.classList.remove('spk'), 900); }); return cur; } catch (e) {} }
const sound = (l, el) => play(SNDURL + (l === 'q' ? 'qu' : l) + '.mp3', el);           // ЗВУК буквы или сочетания (записи Анны)
const say = (t, el) => { if (!VOICE.has(t)) console.error('нет vo(): ' + t); return play(VOX + slug(t) + (VOX2.has(slug(t)) ? '_2' : '') + '.mp3', el); };   // слово или фраза; el — что подсветить
const nm = (l, el) => say('name ' + l.toLowerCase(), el);   // ИМЯ буквы: vo('name a')
const voName = ls => vo([...ls].map(l => 'name ' + l.toLowerCase()));
function spell(w, els = []) { let k = 0; const L = [...w.toLowerCase()], one = () => { if (k >= L.length) return; const a = nm(L[k], els[k]); k++; if (a) { const f = a.onended; a.onended = () => { f && f(); setTimeout(one, 160); }; } }; one(); }
const units = w => w.toLowerCase().match(new RegExp((DGS.length ? DGS.join('|') + '|' : '') + 'qu|.', 'g'));   // c-a-t, sh-i-p, qu-i-z
const unitSound = (u, w = '') => u === 'th' ? (THIS.includes(w.toLowerCase()) ? 'th_this' : 'th_thin') : u === 'oo' ? (OOB.includes(w.toLowerCase()) ? 'oo_book' : 'oo_moon') : u;

// ---------- значки и мелочи ----------
const IC = {
 ear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4.500-4 8a2.500 2.500 0 0 1-4.500 1.500M10 9a2 2 0 0 1 4 0c0 1.500-1.500 2-2 3"/>',
 tap: '<path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V11m0-1.500a1.500 1.500 0 0 1 3 0V11m0-.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1c-2 0-3.500-1-4.500-2.500L4 14.500c-.8-1.500 1-2.500 2-1.500l3 2.500V9"/>',
 read: '<path d="M12 6c-2-1.500-5-2-9-1.500V18c4-.5 7 0 9 1.500 2-1.500 5-2 9-1.500V4.500C17 4 14 4.500 12 6zM12 6v13.500"/>',
 write: '<path d="M4 20l1-4L16.500 4.500a2 2 0 0 1 3 3L8 19l-4 1zM14.500 6.500l3 3"/>',
 speak: '<path d="M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5"/>',
 drag: '<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
 look: '<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 snd: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
 order: '<path d="M4 6h3v3H4zM4 15h3v3H4zM11 7.500h9M11 16.500h9"/>',
 fast: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 13.500V9M10 3h4M12 3v3"/>',
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
// инструкция на экране — значками: ins('ear','tap'); третий вид — короткое слово, которое ребёнок уже читает: ins('ear','write','=Tap it!')
const ins = (...a) => `<div class="ins">${a.map((k, n) => k[0] === '=' ? `<b class="tx">${k.slice(1)}</b>` : (n && a[n - 1][0] !== '=' ? '<span class="ar">→</span>' : '') + `<span class="ic">${svg(k)}</span>`).join('')}</div>`;
const lab = (t, c = '') => `<span class="lab ${c}">${t}</span>`;
const sndBtn = (js, c = '', st = '') => `<button class="snd ${c}" ${st} onclick="event.stopPropagation();${js}">${svg('snd')}</button>`;
const glyph = (ch, s = 44) => `<img src="${CIP}${s <= 56 ? 'sm/' : ''}${ch.toLowerCase()}.webp" alt="" style="width:${s}px;height:${s}px;object-fit:contain">`;
const img = (p, st = '') => `<img class="pic" draggable="false" style="${st}" src="${MED}${p}.webp" alt="">`;
const has = p => !!p && !WAIT.includes(p);                 // картинка уже есть (WAIT — ждём от генератора)
const prop = (p, st, alt) => has(p) ? img(p, st) : alt;     // реквизит: картинка или запасная вёрстка
const PIC = D.pic || {};
const pic = (w, st = 'max-height:220px') => { if (!PIC[w.toLowerCase()]) throw new Error('нет картинки: ' + w); return img(PIC[w.toLowerCase()], 'object-fit:contain;' + st); };
const allPic = ws => ws.every(w => PIC[w.toLowerCase()]);
const tw = t => t.split(' ').map(w => TRICKY.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? `<b style="color:var(--pur-d)">${w}</b>` : w).join(' ');
const shuf = (a, seed = 7) => { a = [...a]; let s = seed * 9301 + 49297; for (let k = a.length - 1; k > 0; k--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
const hit = el => { el.classList.remove('missd', 'pick'); el.classList.add('hit'); }, miss = el => { el.classList.add('missd'); el.classList.remove('stepped'); setTimeout(() => el.classList.remove('stepped'), 0); setTimeout(() => el.classList.remove('missd'), 600); };
const keep = b => b.classList.remove('stepped');            // Next нажмёт этот элемент ещё раз

// ---------- шифр ----------
let coded = (text, id, size = 46, known = []) => `<div class="coded" id="${id}">` + text.split(' ').map(w => TRICKY.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? `<span class="w"><span class="tw" style="font-family:Lexend;font-weight:800;font-size:${Math.round(size * .62)}px;background:#fff;border-radius:10px;padding:2px 10px;color:var(--pur-d)">${w}</span></span>` : `<span class="w">` + [...w].map(ch => /[a-z]/i.test(ch)
  ? `<span class="gl ${known.includes(ch.toLowerCase()) ? 'kn' : 'nw'}" data-l="${ch.toLowerCase()}" data-c="${ch}"><span class="lt">${known.includes(ch.toLowerCase()) ? ch : ''}</span>${glyph(ch, size)}</span>` : `<span class="p">${ch}</span>`).join('') + `</span>`).join('') + `</div>`;
if (DGS.length) { const c0 = coded; coded = (...a) => { const t = document.createElement('template'); t.innerHTML = c0(...a);
 t.content.querySelectorAll('.w').forEach(w => { const gs = [...w.children]; for (let k = 0; k < gs.length - 1; k++) { const p = gs[k], q = gs[k + 1]; if (p.classList.contains('gl') && q.classList.contains('gl') && DGS.includes(p.dataset.l + q.dataset.l)) { const s = document.createElement('span'); s.className = 'dg'; s.dataset.dg = p.dataset.l + q.dataset.l; p.before(s); s.append(p, q); k++; } } }); return t.innerHTML; }; }
function renderKey(fresh = []) { $('key').innerHTML = ALPHA.map(ch => opened.has(ch) ? `<div class="k ${fresh.includes(ch) ? 'new' : ''}">${glyph(ch, 28)}<b>${ch}</b></div>` : `<div class="k off"><div class="q">?</div><b>&nbsp;</b></div>`).join(''); }

// короткая инструкция словами рядом со значками (просьба Анны 30.12.2026: «короткую инструкцию по типу catch the sound, look right можно оставить»)
const TXT = {'Meet': 'Say hello', 'Mission': 'Look right', 'Secret note': 'Look right', 'The key': 'Look at the key', 'Hear it': 'Catch the sound', 'Write it': 'Write the letter', 'Blending': 'Blend the word', 'Bingo': 'Find the word', 'Invisible ink': 'Rub and read', 'New tricky words': 'Tap and say', 'Tricky words': 'Read fast', 'Read': 'Read it', 'Dictation': 'Listen and write', 'Decode': 'Read the code', 'Story': 'Read the story', 'New chant': 'Read it with me', 'Chant': 'Read it with me', 'Now I can': 'Tick it', 'Homework': 'Look right', 'Feedback': 'Tap a star', 'Homework check': 'Show me', 'Memory': 'Find a pair', 'Tic-tac-toe': 'Read and tap', 'Break the code': 'Break the code', 'Flashlight': 'Find and read', 'Odd one out': 'Find the odd one', 'Dig!': 'Listen and dig', 'Sound sort': 'Catch the sound', 'Same or not?': 'Same or not?', 'Rhymes': 'Find the rhyme', 'Secret word': 'Guess the word', 'Spot the mistake': 'Find the mistake', 'Stopwatch': 'Read fast', 'Two doors': 'Catch the sound', 'Word chain': 'Read the chain', 'Three cups': 'Find the word', 'Finish the line': 'Listen and finish', 'Word search': 'Find the word', 'Missing letter': 'Find the letter', 'Domino': 'Match the sound', 'Drums': 'Drum the word', 'Listen': 'Catch the first sound', 'Code to word': 'Read the code', 'Bus driver': 'Listen and drive', 'Listen. Put in order': 'Put in order', 'Story route': 'Listen and order', 'Sea battle': 'Read and shoot', 'Bus race': 'Roll and read', 'Quiz show': 'Pick a card', 'Fly swatter': 'Hit the word', 'Match the sound': 'Match the sound', 'Zip box': 'Unzip and read', 'Fix it': 'Fix the line', 'Crossword': 'Listen and write', 'Where is it?': 'Listen and match', 'Real or fake': 'Real or fake?', 'Fishing': 'Catch and read', 'Open the safe': 'Read and open', 'Name or sound?': 'Name or sound?', 'Five vowels': 'Find the letter', 'ABC dots': 'Join the dots', 'Big and small': 'Find a pair', 'TV, PE, DJ': 'Say the names', 'My secret word': 'Make a word', 'Find the wrong word': 'Find the wrong word', 'Noughts and crosses': 'Read and tap', 'Crack the code': 'Crack it fast', 'Catch the rhyme': 'Catch the rhyme', 'What is missing?': 'Find the letter', 'Five names': 'Say the name', 'Out of the fog': 'Read it', 'Magic e': 'Add magic e', 'Switch the e': 'Switch and read', 'Which road?': 'Catch the sound', 'Magic e hunt': 'Find magic e', 'Lie detector': 'Same or not?', 'Dominoes': 'Listen and match', 'Word snake': 'Find the word', 'Vanishing word': 'Look and write', 'ABC order': 'Put in order', 'Waiter': 'Read and bring', 'Who did it?': 'Listen and tap', 'Missing letters': 'Find the letters', 'Pop!': 'Pop the balloon', 'ABC names': 'Find the letter', 'Metro': 'Catch the sound', 'Foggy window': 'Read and clean', 'Mixed message': 'Put in order', 'Find the line': 'Listen and find', 'Road to the park': 'Roll and read', 'Same word': 'Find the same word', 'Mistake in the message': 'Find the mistake', 'Word wheel': 'Spin and read', 'A to Z': 'Say the ABC', 'My name': 'Spell your name', 'Code review': 'Say the sound', 'Word ladder': 'Change and read', 'My secret message': 'Write in code', 'Dictation +': 'Listen and write', 'Agent X': 'Look right', 'Our story': 'Listen and find', 'Certificate': 'Well done!', 'Quiz board': 'Pick a card'};
const caption = t => { const e = document.querySelector('#fit>.ins'); if (!e || e.querySelector('.tx')) return; const k = Object.keys(TXT).find(x => t === x) || (/^New code/.test(t) ? 'Listen and say' : /^Name and sound/.test(t) ? 'Name and sound' : ''); const s = TXT[k] || k; if (!s) return console.error('нет инструкции: ' + t); e.insertAdjacentHTML('beforeend', `<b class="tx">${s}</b>`); };
// ---------- одно задание на экран ----------
// seq({t, label, ins:[…], items, view(it,k) → html, on(it, box, k, done), plus, extra})
// items показываются ПО ОДНОМУ; done() — пункт выполнен (точка зелёная). Next: сначала шаги data-step пункта, потом следующий пункт.
function seq(o) {
 (o.extra ? bonus : add)({ t: o.t, plus: o.plus, html: () => `${lab(o.label || o.t, o.extra ? 'x' : o.plus ? 'plus' : '')}${ins(...o.ins)}<div class="sq" id="sq"></div><div class="sqn"><div class="sqc">${o.items.length > 1 ? o.items.map(() => '<i></i>').join('') : ''}</div><button class="btn soft" id="sqb" data-step="r">→</button></div>`,
  after: () => { let k = 0; const ds = $$('.sqc i');
   const show = () => { const it = o.items[k], box = $('sq'); clearInterval(window._tm); delete $('fit').dataset.z; box.innerHTML = o.view(it, k); ds.forEach((d, j) => d.classList.toggle('on', j === k)); const last = k === o.items.length - 1; $('sqb').style.display = last ? 'none' : ''; if (last) delete $('sqb').dataset.step;
    if (last && !o.on && ds[k]) ds[k].classList.add('d');
    if (o.on) o.on(it, box, k, () => ds[k] && ds[k].classList.add('d')); };
   $('sqb').onclick = () => { ds[k] && ds[k].classList.add('d'); if (k < o.items.length - 1) { k++; show(); } }; show(); } });
}
// перетаскивание: dnd(карточки, цели, (карточка, цель) → true, если подошло). Работает и мышью/пальцем, и «нажал — нажал».
function dnd(src, dst, drop) {
 let sel = null; const go1 = (a, b) => { sel = null; src().forEach(x => x.classList.remove('pick')); if (drop(a, b) === false) miss(b); };
 const live = a => src().includes(a);
 src().forEach(a => { a.style.touchAction = 'none'; a.addEventListener('pointerdown', e => { if (!live(a)) return; e.preventDefault(); const r = a.getBoundingClientRect(), sx = e.clientX, sy = e.clientY; let c = null, over = null;
   const mv = v => { if (!c && Math.hypot(v.clientX - sx, v.clientY - sy) < 6) return; if (!c) { c = a.cloneNode(true); c.removeAttribute('id'); c.classList.add('drg'); document.body.appendChild(c); const w = c.getBoundingClientRect(); const z = r.width / w.width; c.style.zoom = z; c._z = z; a.classList.add('ghost'); }
    c.style.left = (v.clientX - (sx - r.left)) / c._z + 'px'; c.style.top = (v.clientY - (sy - r.top)) / c._z + 'px';
    const t = dst().find(b => { const q = b.getBoundingClientRect(); return v.clientX > q.left - 8 && v.clientX < q.right + 8 && v.clientY > q.top - 8 && v.clientY < q.bottom + 8; }); if (over !== t) { over && over.classList.remove('over'); t && t.classList.add('over'); over = t; } };
   const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); a.classList.remove('ghost'); if (c) { c.remove(); if (over) { over.classList.remove('over'); go1(a, over); } } else { src().forEach(x => x.classList.toggle('pick', x === a)); sel = a; } };
   addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); }); });
 dst().forEach(b => b.addEventListener('click', () => { if (sel && live(sel)) go1(sel, b); }));
}
// Next выполняет верный ответ: el.dataset.step = '1'…; для перетаскивания — auto(el, () => …) вешает «сделай сам»; вернул false — Next попробует ещё раз
const auto = (el, f, n = 1) => { el.dataset.step = n; el.addEventListener('click', e => { if (!e.isTrusted) { if (f() === false) setTimeout(() => keep(el), 0); e.stopImmediatePropagation(); } else setTimeout(() => keep(el), 0); }, true); };

// ---------- общие экраны урока ----------
const C = {
 mission() { add({ t: 'Mission', html: () => `${lab('Mission ' + D.n)}${ins('look', 'read')}
  <div class="row" style="gap:30px;align-items:center">${img(D.sceneMsg, 'width:430px;max-width:none;aspect-ratio:auto;flex:none;border-radius:24px;box-shadow:var(--sh)')}
  <div class="phone" style="width:min(${D.message.length > 44 ? 520 : D.message.length > 20 ? 460 : 340}px,100%)"><div class="bub">${coded(D.message, 'brief', D.message.length > 20 ? 34 : 42, D.n >= 6 ? [] : OLD)}</div></div></div>`,
  after: () => $$('#brief .gl').forEach(g => { if (!OLD.includes(g.dataset.l)) { g.classList.add('dim'); g.classList.remove('nw'); } }) }); },
 // слова-исключения прошлых уроков: по одному; нажал — звучит и подсвечено
 trickyOld(ws = D.trickyOld) { vo(ws); seq({ t: 'Tricky words', ins: ['read'], items: ws, view: w => `<button class="tile bigw" id="tk" data-step style="padding:34px 60px;color:var(--pur-d)">${w}</button>`, on: (w, b, k, done) => { $('tk').onclick = () => { say(w, $('tk')); done(); }; } }); },
 hwCheck() { add({ t: 'Homework check', html: () => `${lab('Homework check')}${ins('look')}<div class="row">${prop('rekv/tetrad', 'height:220px', '<div style="font-size:150px">📝</div>')}</div>` }); },
 // новая буква: сейф с замком
 newCode() { vo(NEW.map(l => D.anchor[l][0])); NEW.forEach((l, n) => add({ t: 'New code · ' + l, newl: l, html: () => `${lab(`New code · ${n + 1} / ${NEW.length}`)}${ins('tap', 'ear', 'speak')}
  <div class="nc2" id="nc" data-step><div class="tile nc-pic"><div class="sym" id="sym">${glyph(l, 230)}</div></div>
  <div class="nc-safe"><div class="nc-lock"><div class="lk">🔒</div><div class="qq">?</div></div><div class="nc-op"><div class="nc-big">${UP(l)}<span>${LO(l)}</span></div>
  <div class="row" style="gap:14px;margin-top:16px">${sndBtn(`sound('${l}',this)`)}</div></div></div></div>`,
  after: () => { const nc = $('nc'); nc.onclick = () => { if (nc.classList.contains('open')) return; nc.classList.add('open'); $('sym').classList.add('unlock'); sound(l, $$('.nc-big')[0]); opened.add(l); flyToKey(l); }; } })); },
 writeIt(ls = NEW) { seq({ t: 'Write it', ins: ['look', 'write'], items: ls, view: l => `<div class="tile w1" style="padding:10px"><img src="${MED}write2/${l}.svg" alt=""></div>` }); },
 // новые слова-исключения: все на экране, звучащее подсвечено
 trickyNew(ws = D.tricky) { vo(ws); add({ t: 'New tricky words', html: () => `${lab('New tricky words')}${ins('tap', 'ear', 'speak')}<div class="row" style="gap:24px">${ws.map(w => `<button class="tile word" data-step style="min-width:200px;padding:30px;color:var(--pur-d)" onclick="say('${w}',this)">${w}</button>`).join('')}</div>` }); },
 // фразы с новыми словами: по одной, картинка показывает ВСЁ, что во фразе (замечание 11), или картинок нет ни у одной
 phrases(rows = D.read) { vo(rows.map(r => r[0])); const pics = rows.every(r => has(r[1])); seq({ t: 'Read', ins: ['read'], items: rows, view: ([p, im]) => `<div style="display:grid;place-items:center;gap:14px">${pics ? img(im, 'max-width:460px;max-height:230px;border-radius:18px') : ''}<button class="tile midw" id="ph" data-step style="padding:16px 34px">${tw(p)}</button></div>`, on: ([p], b, k, done) => { $('ph').onclick = () => { say(p, $('ph')); done(); }; } }); },
 decode() { const G6 = D.n >= 6; if (G6) vo(D.message.split(' ').map(w => w.replace(/[^a-z]/gi, '')).filter(w => !TRICKY.includes(w.toLowerCase())));
  add({ t: 'Decode', html: () => `${lab('Decode')}${ins('tap', 'read')}<div class="tile" style="padding:34px;background:var(--pur-s);border-color:#DCD3FF">${coded(D.message, 'msg', G6 ? 54 : 66, G6 ? [] : OLD)}</div><div class="fb" id="msgf"></div>`,
  after: () => { const L = $$('#msg .gl.nw'); L.forEach(g => { if (!G6 || g === g.closest('.w').querySelector('.gl')) g.dataset.step = ''; g.onclick = () => { const gs = G6 ? [...g.closest('.w').querySelectorAll('.gl')] : [g]; gs.forEach(x => { x.querySelector('.lt').textContent = x.dataset.c; x.classList.add('done'); }); if (G6) say(gs.map(x => x.dataset.c).join(''), g.closest('.w')); else sound(g.dataset.l, g); if (!$$('#msg .gl.nw:not(.done)').length) $('msgf').innerHTML = '<span style="font-size:44px">🔓</span>'; }; }); } }); },
 // история по кусочкам: D.parts = [[картинка, [строки]], …], предыдущий кусок исчезает
 story() { seq({ t: 'Story', ins: ['read'], items: D.parts, view: ([im, ls]) => `<div class="stp2">${img(im)}<div class="story">${ls.map(tw).join('<br>')}</div></div>` }); },
 // «То же самое?» вместо True or false (30.12.2026: понимать текст нулевому ребёнку рано): items = [[что написано, что звучит], …]
 tf(items = D.tf) { vo(items.map(r => r[1])); seq({ t: 'Same or not?', ins: ['read', 'ear', 'tap'], items: items.map(([q, h]) => [q, +(q === h), h]), view: ([q, y, h]) => `<div class="tfd one"><div class="q"><div class="s">${tw(q)}</div><div style="margin:18px 0;display:grid;place-items:center">${sndBtn(`say('${h}',this)`, '', 'data-step="1"')}</div><button class="btn ok" ${y ? 'data-step="2"' : ''} data-v="1">✓</button><button class="btn no" ${y ? '' : 'data-step="2"'} data-v="0">✗</button></div></div>`,
  on: ([q, y], box, k, done) => box.querySelectorAll('.btn').forEach(b => b.onclick = () => { if (+b.dataset.v === y) { box.querySelector('.q').classList.add('hit'); box.querySelectorAll('.btn').forEach(x => { x.classList.add('stepped'); if (x !== b) x.style.opacity = .3; }); done(); } else miss(box.querySelector('.q')); }) }); },
 // скороговорка: how — подача урока (together / roles / gaps / whisper), сами слова — D.chant / D.chantOld
 chant(text, how = 'together', t = 'Chant') { const L = text.split('<br>'); add({ t, html: () => `${lab('Chant')}${ins('read', 'speak')}<div class="chant${L.some(l => l.length > 30) ? ' long' : ''}" id="cht">${how === 'roles' ? L.map((l, k) => `<div style="display:flex;gap:18px;align-items:center;justify-content:center;margin:8px 0">${img(k % 2 ? 'u3t/dan_wave' : 'u3t/sam_wave', 'height:110px')}<span>${l}</span></div>`).join('') : how === 'whisper' ? L.map((l, k) => `<div style="${k % 2 ? 'font-size:1.15em' : 'font-size:.72em;opacity:.7'};margin:12px 0">${l}</div>`).join('') : how === 'gaps' ? L.map(l => { const w = l.split(' '), g = w.findLastIndex(x => /[a-z]/i.test(x)); return w.map((x, j) => j === g ? `<button class="cgp" data-step data-w="${x}" style="font:inherit;min-width:2.2em;border-bottom:6px solid var(--or);color:transparent">${x}</button>` : x).join(' '); }).join('<br>') : L.join('<br>')}</div>`,
  after: () => $$('.cgp').forEach(b => b.onclick = () => { b.style.color = 'var(--pink)'; }) }); },
 nowICan(ls = D.can) { add({ t: 'Now I can', html: () => `${lab('Now I can', 'ok')}<h1>Now I can…</h1><div class="row" style="gap:26px;align-items:center"><div style="max-width:560px;width:100%">${ls.map(t => `<button class="tile" data-step style="display:flex;align-items:center;gap:14px;width:100%;margin:8px 0;text-align:left;font-size:26px;font-weight:700" onclick="this.querySelector('.ck').textContent='✅'"><span class="ck" style="font-size:30px">⬜</span>${t}</button>`).join('')}</div>
  <div class="tile" style="padding:26px 40px;text-align:center"><div class="big" style="color:var(--pur)">${D.words}</div><div class="row" style="margin-top:12px;gap:6px">${(D.show || NEW).map(l => l.length > 1 && l !== 'qu' ? `<span class="dg">${[...l].map(c => glyph(c, 40)).join('')}</span>` : glyph(l[0], 44)).join('')}</div></div></div>` }); },
 homework() { add({ t: 'Homework', html: () => `${lab('Homework')}${ins('look')}<div class="row" style="align-items:center">${has('rekv/phone') ? `<div style="position:relative">${img('rekv/phone', 'height:360px')}<div style="position:absolute;inset:13% 11% 9%;display:grid;place-content:center;justify-items:center;gap:14px;text-align:center;font:800 21px/1.2 Lexend"><span style="font-size:64px;line-height:1">📝</span><span>Homework<br><b style="font-size:52px;line-height:1.1">${D.n}</b></span></div></div>` : `<div style="font-size:150px">📲</div><div class="tile" style="padding:28px 40px;font:800 34px Lexend">Homework ${D.n}</div>`}</div>` }); },
 feedback() { add({ t: 'Feedback', html: () => `${lab('Feedback')}<div class="row" style="gap:12px;margin:10px 0 26px" id="stars">${[1, 2, 3, 4, 5].map(k => `<button style="font-size:72px;filter:grayscale(1);opacity:.45" onclick="[...this.parentElement.children].forEach((b,j)=>{b.style.filter=j<${k}?'none':'grayscale(1)';b.style.opacity=j<${k}?1:.45})">⭐</button>`).join('')}</div>
  <div class="row" style="gap:18px">${['😎', '🙂', '🤯'].map(e => `<button class="tile" style="width:150px;font-size:68px" onclick="[...this.parentElement.children].forEach(b=>b.style.borderColor='');this.style.borderColor='var(--pur)'">${e}</button>`).join('')}</div>
  <div class="row" style="gap:40px;margin-top:22px;align-items:flex-end">${img('u3t/sam_wave', 'height:180px')}${img('u3t/dan_wave', 'height:180px')}</div>` }); },
};
function flyToKey(l) { const src = document.querySelector('#sym img'), slot = $('key').children[ALPHA.indexOf(l)]; if (!src || !slot) { renderKey([l]); return; }
 const a = src.getBoundingClientRect(), b = slot.getBoundingClientRect(), c = src.cloneNode(); c.className = 'flyc'; Object.assign(c.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', zIndex: 50, transition: 'all .9s cubic-bezier(.5,-0.2,.3,1)', pointerEvents: 'none' }); document.body.appendChild(c);
 setTimeout(() => Object.assign(c.style, { left: (b.left + b.width / 2 - 17) + 'px', top: (b.top + 4) + 'px', width: '34px', height: '34px', opacity: .9 }), 350); setTimeout(() => { c.remove(); renderKey([l]); }, 1300); }
const M = {};   // механики: mehaniki/*.js дописывают сюда M['имя'] = настройки => экран
