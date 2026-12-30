// Механики урока 10 — финал: повтор всего кода, имя агента, секретное сообщение, раскрытие Агента X, сертификат, три игры.
// Реквизит, который ставит каркас: 'rekv/tetrad' — упомянут здесь, чтобы sobrat.py внёс его в WAIT, пока файла нет.
const magic = w => /^[^aeiou]*[aiou][^aeiou]e$/.test(w.toLowerCase());   // bike: e молчит, гласная говорит имя
const live10 = el => document.body.contains(el);                            // экран ещё на доске (для таймеров)
let AGENT = '';                                                             // имя ребёнка: карточка агента → сертификат

// 21 слово-исключение: колода, одно слово — одно нажатие Next; звук — кнопкой, для проверки
M['u10 tricky deck'] = (c) => { vo(c.items); seq({ t: 'Tricky words', ins: ['read', 'fast'], items: c.items,
 view: (w, k) => `<div style="display:flex;align-items:center;gap:40px"><div class="deck10" style="--n:${Math.min(4, c.items.length - 1 - k)}"><button class="tile bigw" id="tk" style="color:var(--pur-d)">${w}</button></div>${sndBtn(`say('${w}',$('tk'))`, 's')}</div>`,
 on: (w, b, k, done) => { $('tk').onclick = () => { say(w, $('tk')); done(); }; if (k === c.items.length - 1) $('tk').dataset.step = 1; } }); };

// колесо слов: крутится → слово крупно → ребёнок читает → звук для проверки
M['u10 word wheel'] = (c) => { vo(c.items); const N = c.items.length, A = 360 / N, ORD = shuf(c.items.map((_, k) => k), 4), CL = ['#B8322A', '#1F3352', '#C08A2E', '#2F6E7A'];
 add({ t: 'Word wheel', plus: c.plus, html: () => `${lab('Word wheel', 'plus')}${ins('tap', 'read')}<div style="display:flex;align-items:center;justify-content:center;gap:60px">
  <div class="whl10"><i class="whp"></i><div class="whd" id="whd" style="background:conic-gradient(from ${-A / 2}deg,${c.items.map((_, k) => `${CL[k % 4]} ${k * A}deg ${(k + 1) * A}deg`).join(',')})">${c.items.map((w, k) => `<span style="transform:rotate(${k * A}deg)"><b>${w}</b></span>`).join('')}</div><button class="whb" id="whb" data-step>${svg('tap')}</button></div>
  <button class="tile bigw" id="ww" style="width:460px;height:200px;font-size:104px">?</button></div>`,
 after: () => { let n = -1, st = 'say', turn = 0; const b = $('whb'), d = $('whd'), w = $('ww'), sp = [...d.children]; let tm;
  const land = fast => { clearTimeout(tm); if (st !== 'spin' || !live10(b)) return; st = 'read'; if (fast === true) d.style.transition = 'none'; w.textContent = c.items[ORD[n]]; sp.forEach((s, k) => s.classList.toggle('cur', k === ORD[n])); };
  w.onclick = () => { if (st === 'read') { st = 'say'; sp[ORD[n]].classList.add('dn'); if (n === N - 1) { b.classList.add('stepped'); b.disabled = true; } } if (n >= 0 && st === 'say') say(c.items[ORD[n]], w); };
  b.onclick = () => { if (st === 'spin') land(true); else if (st === 'read') w.onclick(); else { n++; st = 'spin'; w.textContent = '?'; w.classList.remove('spk'); const to = -ORD[n] * A; let r = to; while (r < turn + 540) r += 360; turn = r; d.offsetWidth; d.style.transition = ''; d.style.transform = `rotate(${r}deg)`; tm = setTimeout(land, 1700); } if (!(n === N - 1 && st === 'say')) keep(b); }; } }); };

// весь алфавит на время: Next — следующая буква, ребёнок называет ИМЕНА; звук — только кнопкой
M['u10 alphabet race'] = () => { voName(ALPHA); add({ t: 'A to Z', html: () => `${lab('A to Z')}${ins('fast', 'speak')}<div style="display:grid;gap:24px;place-items:center"><div style="display:flex;align-items:center;gap:34px"><div class="clk10" id="clk">0</div><button class="tile bigw" id="azb" data-step style="width:360px;height:180px;font-size:112px;color:var(--pur)">▶</button><button class="snd s" id="azs" style="opacity:0">${svg('snd')}</button></div>
  <div class="az10">${ALPHA.map(l => `<button data-l="${l}">${l}</button>`).join('')}</div><button class="btn soft" id="aza" style="visibility:hidden;justify-self:start;font-size:22px">↺</button></div>`,
 after: () => { let n = -1, t0; const b = $('azb'), Z = $$('.az10 button'); const sec = () => Math.floor((Date.now() - t0) / 1000);
  Z.forEach(z => z.onclick = () => nm(z.dataset.l, z)); $('azs').onclick = () => n >= 0 && n < 26 && nm(ALPHA[n], b);
  b.onclick = () => { n++; if (n > 26) return; if (!n) { t0 = Date.now(); clearInterval(window._tm); window._tm = setInterval(() => $('clk') && ($('clk').textContent = sec()), 1000); $('azs').style.opacity = 1; $('aza').style.visibility = 'hidden'; }
   if (n) Z[n - 1].classList.add('d'); Z.forEach((z, k) => z.classList.toggle('on', k === n));
   if (n < 26) { b.innerHTML = `${ALPHA[n].toUpperCase()}<span style="margin-left:22px;font-size:.8em;color:var(--mute)">${ALPHA[n]}</span>`; keep(b); setTimeout(() => keep(b), 0); } else { clearInterval(window._tm); $('clk').textContent = sec(); $('clk').classList.add('fin'); b.textContent = '🏁'; $('azs').style.opacity = 0; $('aza').style.visibility = 'visible'; } };
  $('aza').onclick = () => { n = -1; Z.forEach(z => z.classList.remove('d', 'on')); $('clk').classList.remove('fin'); $('clk').textContent = 0; b.textContent = '▶'; keep(b); $('aza').style.visibility = 'hidden'; }; } }); };

// карточка агента: ребёнок называет своё имя по буквам, буквы нажимает учитель или ребёнок (и с клавиатуры); Next вписывает пример
M['u10 agent name'] = (c) => { voName(ALPHA); add({ t: 'My name', html: () => `${lab('My name')}${ins('speak', 'tap')}<div style="display:grid;gap:20px;place-items:center"><div style="display:flex;align-items:center;gap:26px"><div class="agc10" id="agc"><div class="aph" id="agp"></div><div><div class="aag">AGENT</div><div class="anm" id="agn"></div><div class="acd" id="agd"></div></div><i class="bar"></i></div><button class="snd s" id="ags">${svg('snd')}</button></div>
  <div class="az10 kbd">${ALPHA.map(l => `<button data-l="${l}">${l}</button>`).join('')}</div><button class="btn soft" id="agb" style="justify-self:end;font-size:24px;margin-top:-8px">⌫</button></div>`,
 after: () => { let v = AGENT, demo = false; const cap = s => s && s[0].toUpperCase() + s.slice(1);
  const draw = () => { const L = [...v]; $('agp').innerHTML = L.length ? glyph(L[0], 120) : '?'; $('agn').innerHTML = [...cap(v), ...(L.length < 3 ? Array(3 - L.length).fill('') : [])].map(x => `<span class="${x ? '' : 'e'}">${x}</span>`).join(''); $('agd').innerHTML = L.map(l => glyph(l, 46)).join(''); };
  const put = l => { if (v.length >= 10) return; v += l; draw(); const s = $('agn').children[v.length - 1]; nm(l, s); };
  const user = l => { if (demo) { demo = false; v = ''; } $('agc').classList.add('stepped'); put(l); AGENT = cap(v); };
  const back = () => { demo = false; v = v.slice(0, -1); AGENT = cap(v); draw(); };
  $$('.kbd button').forEach(b => b.onclick = () => user(b.dataset.l)); $('agb').onclick = back; $('ags').onclick = () => v && spell(v, [...$('agn').children]);
  const kd = e => { if (!$('agc')) return document.removeEventListener('keydown', kd); if (e.ctrlKey || e.metaKey || e.altKey) return; if (/^[a-z]$/i.test(e.key)) user(e.key.toLowerCase()); else if (e.key === 'Backspace') { e.preventDefault(); back(); } }; document.addEventListener('keydown', kd);
  v = v.toLowerCase(); draw(); if (!v) { const DM = c.demo.toLowerCase(); auto($('agc'), () => { demo = true; put(DM[v.length]); return v.length === DM.length; }); } } }); };

// весь код по миссиям: один символ на экран; нажатие открывает букву и звук, следующий символ приходит сам
M['u10 code belt'] = (c) => { const T = c.groups.flatMap(([m, s], g) => s.split(' ').map(u => ({ m, u, g }))); voName('aiou');
 const sym = (u, s) => u.includes('_') ? `${glyph(u[0], s)}<b class="gp">_</b>${glyph('e', s)}` : [...u].map(ch => glyph(ch, s)).join(''), SN = u => u === 'th' ? ['th_thin', 'th_this'] : u === 'oo' ? ['oo_moon', 'oo_book'] : [u];
 const hear = (u, el) => { if (u.includes('_')) return nm(u[0], el); const L = SN(u), a = sound(L[0], el); if (L[1] && a) { const f = a.onended; a.onended = () => { f && f(); setTimeout(() => live10(el) && sound(L[1], el), 200); }; } };
 add({ t: 'Code review', html: () => `${lab('Code review')}${ins('look', 'speak', 'fast')}<div style="display:grid;gap:18px;place-items:center"><div class="mis10">${c.groups.map(([m]) => `<i>${m}</i>`).join('')}</div><button class="belt10" id="blt" data-step></button><div class="row" id="blo" style="gap:12px;min-height:86px"></div></div>`,
 after: () => { let n = 0, open = false, tm; const b = $('blt'), M10 = $$('.mis10 i');
  const show = () => { const x = T[n]; open = false; if (n && T[n - 1].g !== x.g) $('blo').innerHTML = ''; b.classList.remove('op', 'in'); b.offsetWidth; b.classList.add('in'); b.innerHTML = `<span class="s ${x.u.length > 1 ? 'two' : ''}">${sym(x.u, x.u.length > 1 ? 150 : 210)}</span><span class="l">${x.u === 'q' ? 'qu' : x.u}</span>`; M10.forEach((m, k) => { m.classList.toggle('on', k === x.g); m.classList.toggle('d', k < x.g); }); keep(b); };
  const next = () => { clearTimeout(tm); if (!live10(b) || !open || n === T.length - 1) return; n++; show(); };
  b.onclick = () => { if (open) { next(); setTimeout(() => keep(b), 0); return; } open = true; const x = T[n]; b.classList.add('op'); hear(x.u, b); const s = document.createElement('button'); s.className = 'ltr'; s.style.cssText = 'height:80px;min-width:80px;font-size:44px'; s.textContent = x.u === 'q' ? 'qu' : x.u; s.onclick = () => hear(x.u, s); $('blo').append(s);
   if (n < T.length - 1) { setTimeout(() => keep(b), 0); tm = setTimeout(next, SN(x.u)[1] ? 2100 : 1100); } else M10.forEach(m => m.className = 'd'); }; show(); } }); };

// Blending «штамп»: нажатие ставит печать — один звук; немая e бледная; потом слово целиком и картинка
M['u10 stamp blend'] = (c) => { vo(c.items); voName('aiou'); const pics = allPic(c.items); seq({ t: 'Blending', ins: ['tap', 'speak', 'read'], items: c.items,
 view: w => { const U = units(w), m = magic(w); return `<div style="display:flex;align-items:center;gap:38px"><div class="stm10" id="stm">${U.map((u, j) => `<span class="su ${m && j === U.length - 1 ? 'mute' : ''}">${u}</span>`).join('')}</div><button class="stb10" id="stb" data-step><i></i><b></b></button><div class="stp10" id="stq">?</div></div>`; },
 on: (w, box, k, done) => { const U = units(w), m = magic(w), W = [...box.querySelectorAll('.su:not(.mute)')], b = $('stb'); let n = 0;
  b.onclick = () => { if (n > W.length) return say(w, $('stm')); b.classList.remove('hitb'); b.offsetWidth; b.classList.add('hitb'); if (n < W.length) { W[n].classList.add('on'); thud(); const u = U[n], el = W[n]; setTimeout(() => m && 'aiou'.includes(u) ? nm(u, el) : sound(unitSound(u, w), el), 120); n++; setTimeout(() => keep(b), 0); return; }
   n++; $('stm').classList.add('all'); say(w, $('stm')); $('stq').innerHTML = pics ? pic(w, 'max-height:190px;max-width:230px') : '✔'; done(); }; } }); };

// лестница слов: мигает символ, который меняется; ребёнок читает новое слово сам, звук — кнопкой для проверки
M['u10 word ladder'] = (c) => { vo(c.items); const W = c.items, SY = u => [...u].map(ch => glyph(ch, 56)).join('');
 add({ t: 'Word ladder', plus: c.plus, html: () => `${lab('Word ladder', 'plus')}${ins('tap', 'read')}<div style="display:flex;align-items:center;justify-content:center;gap:70px"><div class="lad10">${W.map((w, k) => `<div data-k="${k}"></div>`).reverse().join('')}</div><div style="display:grid;gap:26px;place-items:center;min-width:680px"><div class="row" id="lwt" style="gap:12px;flex-wrap:nowrap"></div><button class="snd s" id="lws">${svg('snd')}</button></div></div>`,
 after: () => { let n = 0; const rung = k => $$('.lad10 div').find(d => +d.dataset.k === k);
  $('lws').onclick = () => say(W[n], $('lwt'));
  const draw = (fresh = -1) => { const U = units(W[n]), V = W[n + 1] ? units(W[n + 1]) : null, grow = V && V.length > U.length, at = V && !grow ? U.findIndex((u, j) => u !== V[j]) : -1;
   $('lwt').classList.remove('spk'); $('lwt').innerHTML = U.map((u, j) => `<button class="lt10 ${j === at ? 'chg' : ''} ${j === fresh ? 'new' : ''}" ${j === at ? 'data-step' : ''}><i>${SY(u)}</i>${u}</button>`).join('') + (grow ? '<button class="lt10 chg plus" data-step>+</button>' : '');
   $$('.lad10 div').forEach(d => d.classList.toggle('cur', +d.dataset.k === n));
   const b = $$('#lwt .chg')[0]; if (b) b.onclick = () => { rung(n).textContent = W[n]; n++; draw(grow ? units(W[n]).length - 1 : at); }; else { $('lws').dataset.step = 1; $('lws').addEventListener('click', () => { rung(n).textContent = W[n]; }); } };
  draw(); } }); };

// особенное: моё секретное сообщение. Символы без букв + готовые слова-исключения; перетащить или нажать; 🔓 — проверка: буквы под символами
M['u10 secret message'] = (c) => { add({ t: 'My secret message', html: () => `${lab('My secret message')}${ins('drag', 'read')}<div style="display:grid;gap:14px;place-items:center;width:100%"><div class="env10" id="env"></div>
  <div class="row" style="gap:12px;width:1010px;justify-content:space-between"><div class="row" style="gap:8px">${c.ready.map(w => `<button class="k10 w" data-w="${w}">${w}</button>`).join('')}</div></div>
  <div class="sy10">${ALPHA.map(l => `<button class="k10" data-l="${l}">${glyph(l, 52)}</button>`).join('')}</div>
  <div class="row" style="gap:16px"><button class="btn soft" id="enc">↺</button><button class="k10 sp" id="ens" data-sp="1">␣</button><button class="btn soft" id="enb">⌫</button><button class="btn" id="eno" style="font-size:28px">🔓</button></div></div>`,
 after: () => { let T = [], demo = false, op = false; const E = $('env');
  const draw = () => { const out = []; let cur = null; T.forEach((x, k) => { if (x.w) { out.push({ w: x.w, k }); cur = null; } else if (x.sp) cur = null; else { if (!cur) out.push(cur = { l: '', k0: k }); cur.l += x.l; } });
   const s = T.length > 26 ? 34 : T.length > 15 ? 48 : 64; E.classList.toggle('op', op);
   E.innerHTML = out.map((o, n) => { const c1 = n ? x => x : x => x && x[0].toUpperCase() + x.slice(1); if (o.w) return `<span class="ew" data-k="${o.k}" style="font-size:${s * .62}px">${c1(o.w)}</span>`; let k = o.k0, f = true; return `<span class="el">${units(o.l).map(u => `<span class="eu ${u.length > 1 && u !== 'qu' ? 'dg' : ''}">${[...u].map(ch => { const h = `<span class="eg" data-k="${k++}">${glyph(ch, s)}<b style="font-size:${s * .5}px">${op ? (f && !n ? ch.toUpperCase() : ch) : ''}</b></span>`; f = false; return h; }).join('')}</span>`).join('')}</span>`; }).join('') || '<i class="eph"></i>'; };
  const add1 = x => { if (T.length >= 40) return; op = false; T.push(x); draw(); }, of = b => b.dataset.w ? { w: b.dataset.w } : b.dataset.sp ? { sp: 1 } : { l: b.dataset.l };
  const user = x => { if (demo) { demo = false; T = []; } E.classList.add('stepped'); $('eno').dataset.step = 2; keep($('eno')); add1(x); };
  // нажал на символ в сообщении — убрать его; захват раньше dnd, чтобы «нажал — нажал» не дублировало
  E.addEventListener('click', e => { if (!e.isTrusted) return; e.stopImmediatePropagation(); const g = e.target.closest('[data-k]'); if (g) { demo = false; T.splice(+g.dataset.k, 1); op = false; draw(); } }, true);
  dnd(() => $$('.k10'), () => [E], a => user(of(a)));
  $$('.k10').forEach(b => b.addEventListener('click', e => { b.classList.remove('pick'); user(of(b)); }));
  $('enb').onclick = () => { demo = false; T.pop(); op = false; draw(); }; $('enc').onclick = () => { demo = false; T = []; op = false; draw(); $('eno').classList.remove('stepped'); };
  $('eno').onclick = () => { op = T.length > 0; draw(); };
  const DM = c.demo.split(' ').map(x => x === '_' ? { sp: 1 } : x.length === 1 && x !== 'a' && x !== 'I' ? { l: x } : c.ready.includes(x.toLowerCase()) && x !== 'a' ? { w: x.toLowerCase() } : { l: x });
  auto(E, () => { demo = true; add1(DM[T.length]); if (T.length < DM.length) return false; $('eno').dataset.step = 2; }); draw(); } }); };

// диктант: целая фраза звучит, ребёнок пишет на бумаге, проверка — открываем по слову
M['u10 paper phrase'] = (c) => { vo(c.phrase); const W = c.phrase.split(' '); add({ t: c.plus ? 'Dictation +' : 'Dictation', plus: c.plus, html: () => `${lab('Dictation', c.plus ? 'plus' : '')}${ins('ear', 'write', 'look')}<div style="display:flex;align-items:center;justify-content:center;gap:50px">${sndBtn(`say('${c.phrase}',this)`, 'xl10', 'data-step="1"')}<div class="pap10" id="pap">${W.map((w, k) => `<button data-step="${k + 2}" onclick="this.classList.add('op')"><span>${tw(w)}</span></button>`).join('')}</div></div>` }); };

// кто такой Агент X: три улики, вопрос «Who are you?», силуэт оживает
M['u10 agent x'] = () => { vo('Who are you?', 'I am Agent X!'); add({ t: 'Agent X', html: () => `${lab('Agent X')}${ins('look', 'read', 'tap')}<div style="display:flex;align-items:center;justify-content:center;gap:56px"><button class="tile axr" id="axr" data-step="5"><img src="${MED}geroi/agx_arms.webp" alt=""><span class="axq">?</span></button>
  <div style="display:grid;gap:30px;place-items:center"><div class="row" style="gap:20px">${['sceny/u1_story', 'obj/car', 'obj/book'].map((p, k) => `<button class="clu10 k${k}" data-step="${k + 1}" onclick="this.classList.add('op')"><i>${svg('look')}</i>${img(p)}${k === 2 ? '<b>X</b>' : ''}</button>`).join('')}</div><button class="tile midw" id="axw" data-step="4" style="padding:18px 40px;min-width:520px">${tw('Who are you?')}</button></div></div>`,
 after: () => { const b = $('axr'), w = $('axw'); let o = false; w.onclick = () => say(o ? 'I am Agent X!' : 'Who are you?', w); b.onclick = () => { b.classList.add('open'); o = true; w.innerHTML = tw('I am Agent X!'); say('I am Agent X!', w); }; } }); };

// вся история курса: прочитал строку — выбрал кадр — он встал в киноплёнку; в конце плёнка целиком, ребёнок рассказывает
M['u10 course film'] = (c) => { vo(c.items.map(r => r[1])); const F = c.items.map(r => r[0]); let got = 0;
 seq({ t: 'Our story', ins: ['read', 'ear', 'tap'], items: c.items,
 view: ([p, s, ...o], k) => { got = k; return `<div style="display:grid;gap:20px;place-items:center"><button class="tile midw" id="fls" data-step="0" style="padding:14px 36px;font-size:46px">${tw(s)} <span style="display:inline-block;width:44px;color:var(--pur);vertical-align:-8px">${svg('snd')}</span></button><div class="row" style="gap:22px;flex-wrap:nowrap">${shuf([p, ...o], k + 11).map(x => `<button class="flp10" data-p="${x}" ${x === p ? 'data-step' : ''}>${img(x)}</button>`).join('')}</div><div class="flm10">${F.map((x, j) => `<i>${j < k ? img(x) : `<b>${j + 1}</b>`}</i>`).join('')}</div></div>`; },
 on: ([p, s], box, k, done) => { let ok = false; $('fls').onclick = () => say(s, $('fls'));
  box.querySelectorAll('.flp10').forEach(b => b.onclick = () => { if (ok) return; if (b.dataset.p !== p) return miss(b); ok = true; hit(b); box.querySelectorAll('.flp10').forEach(x => { if (x !== b) x.style.opacity = .25; }); box.querySelectorAll('.flm10 i')[k].innerHTML = img(p); say(s, $('fls')); done();
   if (k === F.length - 1) setTimeout(() => { if (!live10(b)) return; delete $('fit').dataset.z; box.innerHTML = `<div class="flg10">${c.items.map(([x, t], j) => `<button data-j="${j}">${img(x)}<b>${j + 1}</b></button>`).join('')}</div>`; box.querySelectorAll('.flg10 button').forEach(q => q.onclick = () => say(c.items[q.dataset.j][1], q)); }, 2600); }); } }); };

// сертификат: имя приходит с карточки агента, картинка сохраняется
M['u10 certificate'] = () => add({ t: 'Certificate', html: () => `${lab('Code Club', 'ok')}<h1 style="margin:0 0 10px;text-align:center;width:100%">You are a decoder!</h1><div class="cert"><img src="${MED}geroi/agx_card.webp" alt="" class="cimg"><div class="cbody"><div class="ct1">Reading Club 10+ · Code Club</div><div class="ct2">Certificate</div><div class="ct3">Agent <input id="cname" value="${AGENT.replace(/["<>&]/g, '')}" placeholder="your name" autocomplete="off" maxlength="22"></div><div class="ct4">is a <b>DECODER</b></div><div class="ct5">can read ${D.words} words<br>a – z · magic e · sh ch th · ee oo ar</div></div><div class="cstamp">DECODED</div></div><div class="row" style="margin-top:14px"><button class="btn" id="cdl">⬇ Save</button><span id="cdf" style="font-size:26px"></span></div>`,
 after: () => { $('cname').oninput = e => { AGENT = e.target.value.trim(); }; $('cdl').onclick = certSave; } });
function certSave() { const c = document.createElement('canvas'); c.width = 1600; c.height = 900; const x = c.getContext('2d'), nmv = ($('cname').value || '').trim() || 'Agent', im = Object.assign(new Image(), { crossOrigin: 'anonymous' });
 const draw = ok => { const g = x.createLinearGradient(0, 0, 1600, 900); g.addColorStop(0, '#FFF8E8'); g.addColorStop(1, '#EFE6FF'); x.fillStyle = g; x.fillRect(0, 0, 1600, 900); x.strokeStyle = '#5B3FB0'; x.lineWidth = 14; x.strokeRect(30, 30, 1540, 840); x.strokeStyle = '#C08A2E'; x.lineWidth = 4; x.strokeRect(58, 58, 1484, 784);
  if (ok) { const h = 720, w = h * im.width / im.height; x.drawImage(im, 1500 - w, 110, w, h); }
  const t = (f, col, s, y) => { x.font = f + 'px Lexend, sans-serif'; x.fillStyle = col; x.fillText(s, 120, y); };
  t('700 44', '#5B3FB0', 'Reading Club 10+ · Code Club', 180); t('800 110', '#1F1A33', 'CERTIFICATE', 320); t('700 50', '#1F1A33', 'Agent ' + nmv, 450); t('800 74', '#B8322A', 'is a DECODER', 560); t('600 36', '#6F6A8A', 'can read ' + D.words + ' words', 650); t('600 36', '#6F6A8A', 'a – z · magic e · sh ch th · ee oo ar', 705); t('500 30', '#6F6A8A', new Date().toLocaleDateString('en-GB'), 800);
  x.save(); x.translate(860, 760); x.rotate(-.18); x.strokeStyle = '#B8322A'; x.lineWidth = 8; x.strokeRect(-170, -56, 340, 100); x.fillStyle = '#B8322A'; x.font = '800 60px Lexend, sans-serif'; x.textAlign = 'center'; x.fillText('DECODED', 0, 18); x.restore();
  try { const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'Decoder_' + nmv.replace(/[^\wА-Яа-яЁё]+/g, '_') + '.png'; a.click(); $('cdf').textContent = '✅'; } catch (e) { $('cdf').textContent = '📸'; } };
 im.onload = () => draw(true); im.onerror = () => draw(false); im.src = MED + 'geroi/agx_card.webp'; }

// Bingo на прочитанных словах: из мешка — слово БОЛЬШИМИ буквами; прочитал — есть оно на карточке или нет (✗)
M['u10 bingo'] = (c) => { vo(c.items.flatMap(x => x.balls.map(w => w.toLowerCase()))); const LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
 seq({ t: 'Bingo', extra: c.extra, ins: ['read', 'look', 'tap'], items: c.items,
 view: x => `<div style="display:flex;align-items:center;gap:70px"><div style="display:grid;gap:22px;place-items:center"><button class="bal10" id="bal"></button><button class="btn no" id="bno" style="font-size:40px;padding:10px 40px">✗</button></div><div class="bng10" id="bng">${x.card.map(w => `<button data-w="${w}">${w}</button>`).join('')}</div></div>`,
 on: (x, box, k, done) => { let n = 0, win = false, wait = false, tm; const B = [...box.querySelectorAll('#bng button')], no = $('bno'), bal = $('bal'), low = () => x.balls[n].toLowerCase();
  const show = () => { clearTimeout(tm); if (!live10(bal)) return; wait = false; bal.textContent = x.balls[n]; bal.classList.remove('in'); bal.offsetWidth; bal.classList.add('in'); [...B, no, bal].forEach(b => { delete b.dataset.step; keep(b); }); (B.find(b => b.dataset.w === low() && !b.classList.contains('hit')) || no).dataset.step = 1; };
  const next = () => { say(low(), bal); [...B, no].forEach(b => delete b.dataset.step); if (win) return; wait = true; n++; bal.dataset.step = 1; keep(bal); tm = setTimeout(show, 1200); };
  bal.onclick = () => wait ? show() : say(low(), bal);
  B.forEach(b => b.onclick = () => { if (win || wait || b.classList.contains('hit')) return; if (b.dataset.w !== low()) return miss(b); hit(b); const l = LN.find(l => l.every(j => B[j].classList.contains('hit'))); if (l) { win = true; l.forEach(j => B[j].classList.add('win')); no.outerHTML = '<div class="midw" style="color:var(--red)">BINGO!</div>'; done(); } next(); });
  no.onclick = () => { if (win || wait) return; if (B.some(b => b.dataset.w === low())) return miss(no); next(); }; show(); } }); };

// кроссворд: слово звучит, ребёнок находит его среди полосок, ставит на место — открывается картинка
M['u10 crossword'] = (c) => { vo(c.items.map(r => r[0])); const IT = c.items;
 bonus({ t: 'Crossword', html: () => `${lab('Crossword', 'x')}${ins('ear', 'read', 'drag')}<div style="display:flex;align-items:center;justify-content:center;gap:50px"><div class="crw10" id="crw" style="grid-template-columns:repeat(${c.w},78px);grid-template-rows:repeat(${c.h},78px)"></div>
  <div style="display:grid;gap:20px;place-items:center;width:430px"><div style="display:flex;gap:24px;align-items:center"><b class="cn10" id="crn">1</b><button class="snd" id="crs">${svg('snd')}</button><span id="crp" class="crp10">?</span></div><div class="row" id="crt" style="gap:12px">${shuf(IT.map(r => r[0]), 5).map(w => `<button class="ltr cs10" data-w="${w}">${w}</button>`).join('')}</div></div></div>`,
 after: () => { let n = 0; const G = $('crw'), cell = {};
  IT.forEach(([w, x, y, d], k) => units(w).forEach((u, j) => { const a = d ? x : x + j, b = d ? y + j : y, id = a + '_' + b; let q = cell[id]; if (!q) { q = cell[id] = document.createElement('div'); q.style.gridColumn = a + 1; q.style.gridRow = b + 1; q.ks = []; q.innerHTML = '<b></b>'; G.append(q); } q.ks.push(k); if (!j) q.insertAdjacentHTML('beforeend', `<i>${k + 1}</i>`); }));
  const Q = Object.values(cell), mark = () => { Q.forEach(q => q.classList.toggle('cur', n < IT.length && q.ks.includes(n))); if (n < IT.length) $('crn').textContent = n + 1; };
  const put = (a, b) => { if (n >= IT.length || !b.ks.includes(n) || a.dataset.w !== IT[n][0]) return false; const [w, x, y, d] = IT[n]; units(w).forEach((u, j) => { const q = cell[(d ? x : x + j) + '_' + (d ? y + j : y)]; q.firstChild.textContent = u; q.classList.add('full'); }); a.style.visibility = 'hidden'; $('crp').innerHTML = pic(w, 'max-height:120px;max-width:140px'); say(w, $('crn')); n++; setTimeout(() => { if (live10(G)) mark(); }, 900); if (n < IT.length) { keep($('crs')); } };
  $('crs').onclick = () => { if (n < IT.length) { $('crn').textContent = n + 1; $('crp').innerHTML = '?'; mark(); say(IT[n][0], $('crs')); } }; $('crs').dataset.step = 1;
  const src = () => $$('.cs10').filter(s => s.style.visibility !== 'hidden'); dnd(src, () => Q, put); auto(G, () => { if (n >= IT.length) return; put(src().find(s => s.dataset.w === IT[n][0]), Q.find(q => q.ks.includes(n))); return n >= IT.length; }, 2); mark(); } }); };

// «своя игра» по всему курсу: прочитай / расшифруй / напиши на слух; очки получает Сэм или Дэн (ученик и учитель, два ученика)
M['u10 quiz board'] = (c) => { vo(c.cols.flatMap(x => x[1])); const PT = [100, 200, 300]; let sc = [0, 0], used = {};
 bonus({ t: 'Quiz board', html: () => `${lab('Quiz board', 'x')}${ins('tap', 'read', 'write')}<div style="display:flex;align-items:center;justify-content:center;gap:40px;width:100%"><div class="pl10" id="pl0">${img('u3t/sam_wave')}<b>0</b></div><div id="qb" style="width:760px;height:400px;display:grid;place-items:center"></div><div class="pl10" id="pl1">${img('u3t/dan_wave')}<b>0</b></div></div>`,
 after: () => { sc = [0, 0]; used = {}; const box = $('qb'), P = [$('pl0'), $('pl1')]; let turn = 0;
  const board = () => { if (Object.keys(used).length === 9) { box.innerHTML = '<div style="font-size:220px">🏆</div>'; P[sc[0] >= sc[1] ? 0 : 1].classList.add('win'); if (sc[0] === sc[1]) P[1].classList.add('win'); return; } box.innerHTML = `<div class="qb10">${c.cols.map(([ic]) => `<i>${svg(ic)}</i>`).join('')}${PT.map((p, r) => c.cols.map((_, k) => `<button data-r="${r}" data-k="${k}" ${used[k + '' + r] ? 'disabled style="visibility:hidden"' : 'data-step'}>${p}</button>`).join('')).join('')}</div>`; box.querySelectorAll('button').forEach(b => b.onclick = () => ask(+b.dataset.k, +b.dataset.r)); };
  const ask = (k, r) => { used[k + '' + r] = 1; const [ic, qs] = c.cols[k], q = qs[r], big = q.length > 8 ? 'midw' : 'bigw';
   box.innerHTML = `<div style="display:grid;gap:30px;place-items:center"><div id="qq">${ic === 'read' ? `<div class="tile ${big}" id="qt" style="padding:26px 44px">${tw(q)}</div>` : ic === 'look' ? `<div class="tile" id="qt" style="padding:26px 34px;background:var(--pur-s)">${coded(q, 'qc', q.length > 8 ? 62 : 110)}</div>` : `<div style="display:flex;gap:36px;align-items:center">${sndBtn(`say('${q}',this)`, 'xl10', 'data-step="1"')}<div class="tile ${big}" id="qt" style="padding:26px 44px;min-width:340px"><span style="visibility:hidden">${tw(q)}</span></div></div>`}</div><button class="btn soft" id="qo" data-step="2" style="font-size:30px">${ic === 'read' ? svg('snd').replace('<svg', '<svg width="34" height="34"') : '🔓'}</button></div>`;
   $('qo').onclick = () => { if (ic === 'look') box.querySelectorAll('.gl').forEach(g => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); }); if (ic === 'write') $('qt').firstChild.style.visibility = 'visible'; say(q, $('qt'));
    P.forEach((p, j) => { p.classList.add('can'); if (j === turn) { p.dataset.step = 3; keep(p); } p.onclick = () => { sc[j] += PT[r]; p.querySelector('b').textContent = sc[j]; P.forEach(x => { x.classList.remove('can'); x.onclick = null; delete x.dataset.step; }); turn = 1 - turn; board(); }; }); }; };
  board(); } }); };
