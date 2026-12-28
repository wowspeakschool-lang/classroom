"""Разовый патч 22.12.2026: исходный урок «Пингвинёнок идёт домой» → история с Дракошей + три бонус-игры."""
p='template.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)

# --- Дракоша: стоит справа, смотрит на пингвинёнка; поза зависит от слайда
rep("const sidePeng = (pose, n, cls = '') => pengAt(peng(pose, n), SIDE[0], SIDE[1], SIDE[2], cls);",
"""const sidePeng = (pose, n, cls = '') => pengAt(peng(pose, n), SIDE[0], SIDE[1], SIDE[2], cls);
/* ---------- Дракоша: друг пингвинёнка. Живёт в том же слое и по тем же правилам ---------- */
const drag = (pose, n) => pose === 'stand' ? (n < 15 ? 'd_wave' : 'd_hold') : 'd_' + pose;
const DSIDE = [91, 68, 31];
const sideDrag = (pose, n, cls = '') => pengAt(drag(pose, n), DSIDE[0], DSIDE[1], DSIDE[2], cls);
// все герои слайда меняют позу разом: старые плавно гаснут, новые проявляются
function repose(fn) {
  [...PL.children].forEach(e => { e.dataset.stale = 1; }); fn();
  [...PL.children].forEach(e => { if (e.dataset.stale) { delete e.dataset.stale; fadeOut(e); } });
}
/* Дракоша дует тёплым воздухом: поза «дует», золотистое облачко летит к цели, потом fn() */
const BLOW = [10, 68, 34];
function blowAt(x, y, fn, back = 'd_think') {
  repose(() => pengAt('d_blow', ...BLOW));
  noise(0, .8, .07, 500);
  for (let k = 0; k < 5; k++) later(() => {
    const w = el('div', 'warm'); w.style.left = '20%'; w.style.top = '60%';
    requestAnimationFrame(() => requestAnimationFrame(() => { w.style.left = x + '%'; w.style.top = y + '%'; w.style.opacity = 0; w.style.scale = 2.4; }));
    later(() => w.remove(), 1100);
  }, 250 + k * 110);
  later(fn, 950);
  if (back) later(() => repose(() => pengAt(back, ...BLOW)), 1500);
}""")
rep(".flake{position:absolute;", """.warm{position:absolute;width:calc(var(--u)*5);height:calc(var(--u)*5);margin:calc(var(--u)*-2.5);border-radius:50%;pointer-events:none;z-index:6;background:radial-gradient(circle,rgba(255,226,140,.95),rgba(255,190,90,.5) 50%,rgba(255,190,90,0) 72%);transition:left .85s ease-out,top .85s ease-out,scale .85s,opacity .9s ease-in}
.flake{position:absolute;""")
rep(".layer>.flake{pointer-events:none}", ".layer>.flake,.layer>.warm{pointer-events:none}")

# --- слайды истории
rep("S[1] = { bg: 'snow_meadow', go(n) { pengAt(peng('stand', n), 50, 58, 52, 'bob'); } };\nS[2] = { bg: 'snow_meadow', go(n) { pengAt(peng('happy', n), 50, 58, 52, 'bob'); } };",
"""S[1] = { bg: 'snow_meadow', go(n) { pengAt(peng('stand', n), 50, 58, 52, 'bob'); } };
// 2. К пингвинёнку в гости прилетает Дракоша
S[2] = { bg: 'snow_meadow', go(n, c) {
  pengAt(peng('happy', n), 34, 60, 48);
  let here = false;
  const land = () => {
    if (here) return; here = true;
    const f = sph('d_fly', 112, 14, 40);
    f.style.transition = 'left 1.5s ease-out, top 1.5s ease-in-out'; sfx.magic();
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.left = '67%'; f.style.top = '54%'; }));
    later(() => { fadeOut(f); pengAt('d_wave', 67, 60, 48); sfx.land(); }, 1550);
  };
  c.step(land);
  PL.querySelectorAll('img.peng').forEach(e => { e.classList.add('click'); e.onclick = land; });
} };""")
rep("gateGerms(); sidePeng('sad', n); } };","gateGerms(); sidePeng('sad', n); sideDrag('sad', n); } };")
rep("function drawFloes(withChest, chestOpen) {","const SKY = [89, 31, 27];                                 // Дракоша летит над сундуком и показывает на него лапкой\nfunction drawFloes(withChest, chestOpen) {\n  pengAt('d_fly', ...SKY, 'bob', true);")
rep("    const g = gateGerms();\n    const target = g.small[killed];\n    sidePeng('stand', n);","    const g = gateGerms();\n    const target = g.small[killed];\n    sidePeng('stand', n); sideDrag('stand', n);")
rep("        await sleep(400); poof(target);","        await sleep(400); poof(target); repose(() => { sidePeng('happy', n); sideDrag('happy', n); });")
# 9 сугробы — игра Дракоши
rep("  const pos = [[24, 70], [42, 78], [60, 70], [80, 78]];\n  sidePeng('think', n);","  const pos = [[33, 70], [49, 80], [65, 70], [82, 78]];\n  pengAt('d_think', ...BLOW);")
rep("""    snowBurst(pos[i][0], pos[i][1] - 4, i % 2 ? 1 : -1);
    m.style.transition = 'all .6s ease'; m.style.opacity = 0; m.style.transform = 'translate(-50%,-30%) scale(.6)';
    const h = sz(it, 1.6); gsph(it, pos[i][0], pos[i][1] + 6 - h / 2, h, 'rise');   // низ вещи — на снегу, где стоял сугроб
    if (++opened === items.length) later(() => c.done(), 2600);   // оценку даёт ребёнок сам — урок не отмечает""",
"""    blowAt(pos[i][0], pos[i][1] - 4, () => {
      m.style.transition = 'all .8s ease-in'; m.style.opacity = 0; m.style.transform = 'translate(-50%,-20%) scale(1.05,.35)';   // сугроб тает
      const h = sz(it, 1.6); gsph(it, pos[i][0], pos[i][1] + 6 - h / 2, h, 'rise');   // низ вещи — на снегу, где стоял сугроб
      if (++opened === items.length) later(() => c.done(), 2600);   // оценку даёт ребёнок сам — урок не отмечает
    }, ok ? 'd_happy' : 'd_think');""")
rep("wordcard('toothbrush'); sidePeng('stand', n); }","wordcard('toothbrush'); sidePeng('stand', n); sideDrag('happy', n); }")
rep("  sph('germ_purple', 84, 34, 18, 'bob');\n  const RD","  sph('germ_purple', 84, 32, 18, 'bob');\n  sidePeng('stand', n); sideDrag('think', n);\n  const RD")
rep("y.style.left = '30%'; y.style.top = '50%'","y.style.left = '31%'; y.style.top = '50%'")
rep("wordcard('toothpaste'); sidePeng('stand', n); }","wordcard('toothpaste'); sidePeng('stand', n); sideDrag('wow', n); }")
# 16 снежок тает от дыхания Дракоши
rep("  let round = 0, ball = null, cards = [];\n  sidePeng('think', n);","  let round = 0, ball = null, cards = [];\n  pengAt('d_think', ...BLOW);")
rep("  const X = [30, 50, 70];\n  const order","  const X = [36, 56, 76];\n  const order")
rep("""    snowBurst(X[i], 60, 1, 18); ball.remove();
    cards[i].style.opacity = 1; cards[i].classList.add('good'); sfx.ok(); say(words[i]); RD.tick();
    round++;
    if (round < 3) later(lay, 1800); else later(() => c.done(), 1500);""",
"""    const b = ball;
    blowAt(X[i], 60, () => {
      snowBurst(X[i], 60, 1, 14); b.style.transition = 'all .5s'; b.style.opacity = 0; b.style.scale = .5; later(() => b.remove(), 500);
      cards[i].style.opacity = 1; cards[i].classList.add('good'); sfx.ok(); say(words[i]); RD.tick();
      round++;
      if (round < 3) later(lay, 2000); else later(() => c.done(), 1500);
    }, 'd_happy');""")
rep("  let i = 0, tick = null;\n  sidePeng('think', n);","  let i = 0, tick = null;\n  sidePeng('think', n); sideDrag('think', n);")
# 19 горка: дует Дракоша вместе с ребёнком
rep("S[19] = { bg: 'ice_hill', go(n, c) {\n  sidePeng('stand', n);","S[19] = { bg: 'ice_hill', go(n, c) {\n  pengAt('d_think', ...BLOW);")
rep("""    snowBurst(51, 42, 1, 40);
    pile.style.transition = 'all .9s ease-out'; pile.style.opacity = 0; pile.style.transform = 'translate(-30%,-50%) scale(.5,.3)';
    later(() => sfx.ok(), 500);
    later(() => c.done(), 1600);""","""    blowAt(51, 42, () => {
      snowBurst(51, 42, 1, 40);
      pile.style.transition = 'all .9s ease-out'; pile.style.opacity = 0; pile.style.transform = 'translate(-30%,-50%) scale(.5,.3)';
      later(() => sfx.ok(), 500);
      later(() => c.done(), 1600);
    }, 'd_happy');""")
rep("wordcard('cup'); sidePeng('stand', n); }","wordcard('cup'); sidePeng('stand', n); sideDrag('stand', n); }")
rep("  const belt = el('div', 'belt',","  pengAt('ph_stand', 13, 42, 29, '', true);          // стоит за лентой\n  const belt = el('div', 'belt',")
rep("S[22] = { bg: 'snow_meadow', go(n) {\n","S[22] = { bg: 'snow_meadow', go(n) {\n  pengAt('ph_stand', 8, 70, 27); pengAt('d_hold', 92, 70, 27);\n")
rep("S[24] = { bg: 'castle_dark', go(n, c) {\n  sidePeng('stand', n);","S[24] = { bg: 'castle_dark', go(n, c) {\n  sidePeng('stand', n); sideDrag('stand', n);")
rep("sph('germ_sack', 76, 72, 24, 'click')","sph('germ_sack', 74, 72, 24, 'click')")
rep("S[25] = { bg: 'castle_dark', go(n, c) {\n  sidePeng('stand', n);","S[25] = { bg: 'castle_dark', go(n, c) {\n  sidePeng('stand', n); sideDrag('stand', n);")
rep("later(() => { [...PL.children].forEach(e => { e.dataset.stale = 1; }); sidePeng('happy', n); [...PL.children].forEach(e => { if (e.dataset.stale) { delete e.dataset.stale; fadeOut(e); } }); }, 1500);","later(() => repose(() => { sidePeng('happy', n); sideDrag('happy', n); }), 1500);")
# 26–27
rep("const FIN = [50, 66, 44];","const FIN = [37, 67, 42], FIND = [64, 67, 42];")
rep("S[26] = { bg: 'castle_lights', go(n) { pengAt('ph_jump', FIN[0], FIN[1], FIN[2], 'bob'); sfx.win(); } };","S[26] = { bg: 'castle_lights', go(n) { pengAt('ph_jump', ...FIN, 'bob'); pengAt('d_happy', ...FIND, 'bob'); sfx.win(); } };")
rep("[['Take a toothbrush!', 'pb_stand'], ['Take some toothpaste!', 'ph_stand'], ['Brush, brush, brush!', 'ph_brush'], ['Smile!', 'ph_jump']]","[['Take a toothbrush!', 'pb_stand', 'd_wow'], ['Take some toothpaste!', 'ph_stand', 'd_hold'], ['Brush, brush, brush!', 'ph_brush', 'd_brush'], ['Smile!', 'ph_jump', 'd_happy']]")
rep("  let p = pengAt('p_wave', FIN[0], FIN[1], FIN[2], 'click');\n  let k = 0;\n  p.onclick = next;","  let k = 0;\n  const both = (a, b) => [pengAt(a, ...FIN, 'click'), pengAt(b, ...FIND, 'click')].forEach(e => { e.onclick = next; });\n  both('p_wave', 'd_think');                      // Дракоша ещё не умеет чистить зубы — думает, с чего начать")
rep("    const [, img] = steps[k];","    const [, img, dr] = steps[k];")
rep("""    [...PL.querySelectorAll('img.peng'), ...PL.querySelectorAll('.pshadow')].forEach(e => { e.dataset.stale = 1; });
    p = pengAt(img, FIN[0], FIN[1], FIN[2], 'click'); p.onclick = next;
    [...PL.children].forEach(e => { if (e.dataset.stale) { delete e.dataset.stale; fadeOut(e); } });""","    repose(() => both(img, dr));")

# --- нумерация: 28 — бонусы, дальше сдвиг
rep("S[30] = {","S[31] = {"); rep("S[29] = {","S[30] = {"); rep("S[28] = {","S[29] = {")
rep("const TOTAL = 30;","const TOTAL = 31;")
rep("const GAME = new Set([5,","const GAME = new Set([2, 28, 5,")
rep("  const pi = el('img', 'peng', null, cd); pi.src = U('ph_jump');","  const pi = el('img', 'peng', null, cd); pi.src = U('ph_jump');\n  const di = el('img', 'peng dr', null, cd); di.src = U('d_happy');")
rep(".cert .peng{position:absolute;left:calc(var(--u)*1.5);bottom:calc(var(--u)*2);width:calc(var(--u)*15);height:auto}",".cert .peng{position:absolute;left:calc(var(--u)*1.2);bottom:calc(var(--u)*2);width:calc(var(--u)*15);height:auto}\n.cert .peng.dr{left:auto;right:calc(var(--u)*.6);width:calc(var(--u)*15.5)}")
rep("padding:calc(var(--u)*2) calc(var(--u)*3) calc(var(--u)*2) calc(var(--u)*17);","padding:calc(var(--u)*2) calc(var(--u)*15) calc(var(--u)*2) calc(var(--u)*15);")
rep("go(n) { pengAt('ph_stand', FIN[0], FIN[1], FIN[2]); } };","go(n) { pengAt('ph_stand', ...FIN); pengAt('d_hold', ...FIND); } };")
rep("  pengAt('ph_jump', FIN[0], FIN[1], FIN[2], 'bob');\n  const a =","  pengAt('p_wave', 39, 67, 40, 'bob'); pengAt('d_wave', 62, 67, 40, 'bob');\n  const a =")
rep("Нарисуй<br>пингвинёнка</b>","Нарисуй пингвинёнка<br>и Дракошу</b>")

# --- бонусы
rep("// 28. Сертификат","""// 28. Если осталось время: три игры на выбор. Next в меню — к сертификату, в игре — следующее действие
const BON = { teeth: false, balls: false, pairs: false };
S[28] = { bg: 'snow_meadow', go(n, c) {
  let run = 0;                                    // номер запуска: старые таймеры закрытой игры ничего не делают
  const wipe = () => { run++; layer.querySelectorAll(':scope > :not(.next)').forEach(e => e.remove()); repose(() => {}); c.steps = []; c.nb.classList.remove('ready'); };
  const guard = fn => { const r = run; return (...a) => { if (r === run) fn(...a); }; };
  const over = id => { BON[id] = true; sfx.win(); later(guard(menu), 2600); };
  const back = () => { const b = btn('← Games', 9, 91, 'pink', menu); b.classList.add('next'); b.classList.remove('next'); };
  function menu() {
    wipe(); setBg('snow_meadow');
    pengAt('ph_jump', 13, 68, 34); pengAt('d_happy', 88, 68, 34);
    [['teeth', 'd_open'], ['balls', 'germ_green'], ['pairs', 'magic_tooth']].forEach(([id, im], i) => {
      const cd = el('div', 'card bon pop' + (BON[id] ? ' good' : ''), `<img src="${U(im)}" alt="">` + (id === 'balls' ? `<img class="mini" src="${U('snowball')}" alt="">` : id === 'pairs' ? `<img class="mini" src="${U('brush')}" alt="">` : ''));
      cd.style.left = 31 + i * 19 + '%'; cd.style.top = '48%';
      cd.onclick = () => { ac(); wipe(); ({ teeth, balls, pairs })[id](); back(); };
    });
  }
  // 1. Почисти зубки Дракоше: четыре зуба, one — four
  function teeth() {
    setBg('castle_lights');
    const H = 205, IW = 1022 / 1538 * H * 9 / 16, L = 50 - IW * .492, T = 50 - H * .475;   // крупно мордочка
    const face = sp('d_open', 50, 50, H, '', layer, 'h'); face.style.left = L + IW / 2 + '%'; face.style.top = T + H / 2 + '%';
    const P = TEETH.map(([x, y]) => [L + IW * x, T + H * y]);
    const G = [[-13, -9], [13, -9], [-13, 11], [13, 11]];
    let k = 0, busy = false;
    const spots = P.map(([x, y], i) => { const d = el('div', 'stain'); d.style.left = x + '%'; d.style.top = y + '%'; d.onclick = () => scrub(i); return d; });
    const germs = P.map(([x, y], i) => { const g = sph(GERMS[i], x + G[i][0], y + G[i][1], 15, 'click bob'); g.onclick = () => scrub(i); return g; });
    const br = sph('brush', 84, 60, 44); br.style.zIndex = 7; br.style.transition = 'left .5s, top .5s, rotate .4s'; br.style.transformOrigin = '50% 12%'; br.style.translate = '0 38%';
    function scrub(i) {
      if (busy || spots[i].dataset.ok) return; busy = true; spots[i].dataset.ok = 1;
      const [x, y] = P[i]; br.style.left = x + '%'; br.style.top = y + '%'; br.style.rotate = i % 2 ? '-35deg' : '35deg';
      later(guard(() => {
        br.classList.add('rub'); [0, .22, .44].forEach(t => noise(t, .16, .09, 2600));
        for (let q = 0; q < 9; q++) later(guard(() => { const f = el('div', 'foam'); f.style.left = x + (Math.random() - .5) * 6 + '%'; f.style.top = y + (Math.random() - .5) * 8 + '%'; later(() => f.remove(), 900); }), q * 70);
        spots[i].style.opacity = 0;
      }), 520);
      later(guard(() => {
        br.classList.remove('rub'); poof(germs[i]); k++;
        const m = el('div', 'num pop', String(k)); m.style.left = x + G[i][0] + '%'; m.style.top = y + G[i][1] + '%';
        const st = el('div', 'shine pop', '✦'); st.style.left = x + (i % 2 ? 1.6 : -1.6) + '%'; st.style.top = y - 2 + '%';
        busy = false;
        if (k === 4) { br.style.left = '84%'; br.style.top = '60%'; br.style.rotate = '0deg'; over('teeth'); }
      }), 1350);
    }
    const step = () => { const i = spots.findIndex(d => !d.dataset.ok); if (i >= 0) scrub(i); if (k < 3) c.steps.push(step); };
    c.steps = [step];
  }
  // 2. Снежки в микробов: у микроба украденная вещь; ребёнок называет её — летит снежок
  function balls() {
    setBg('snow_meadow');
    const X = [[30, 66], [47, 74], [64, 66], [80, 75]];
    const RD = roundsBar(8), me = pengAt('p_jump', 11, 70, 32);
    pengAt('d_happy', 93, 38, 22, 'bob', true);
    const ws = [...shuffle(Object.keys(WORDS)), ...shuffle(Object.keys(WORDS))];
    let r = 0, cur = null, lastX = -1;
    const mounds = X.map(([x, y], i) => { const m = sp(i % 2 ? 'mound2' : 'mound1', x, y + 6, 17); m.style.zIndex = 3; return m; });
    function up() {
      let i; do i = Math.random() * 4 | 0; while (i === lastX); lastX = i;
      const [x, y] = X[i], g = el('div', 'peek'); g.style.left = x + '%'; g.style.top = y + 6 + '%';
      g.innerHTML = `<div class="chipin"><img src="${U(WORDS[ws[r]])}" alt=""></div><img class="g" src="${U(GERMS[r % 4])}" alt="">`;
      requestAnimationFrame(() => requestAnimationFrame(() => { g.style.top = y - 9 + '%'; }));
      sfx.pop(); g.onclick = hit; cur = { g, x, y: y - 7 };
    }
    function hit() {
      if (!cur || cur.busy) return; const t = cur; t.busy = true;
      const b = sph('snowball', 15, 62, 9); b.style.zIndex = 9; sfx.jump();
      const x0 = 15, y0 = 62, t0 = performance.now();
      (function f(now) {
        const k = Math.min(1, (now - t0) / 480); b.style.left = x0 + (t.x - x0) * k + '%'; b.style.top = y0 + (t.y - y0) * k - Math.sin(Math.PI * k) * 22 + '%';
        if (k < 1) return requestAnimationFrame(f);
        b.remove(); if (!t.g.isConnected) return;
        snowBurst(t.x, t.y, 1, 16); sfx.ok(); say(ws[r]); RD.tick(); t.g.classList.add('poof'); later(() => t.g.remove(), 700);
        cur = null; r++; if (r < 8) later(guard(up), 1100); else over('balls');
      })(t0);
    }
    const step = () => { hit(); if (r < 7) c.steps.push(step); };
    c.steps = [step]; later(guard(up), 500);
  }
  // 3. Найди пару: четыре вещи и два друга
  function pairs() {
    setBg('snow_meadow');
    const kinds = ['tooth', 'toothbrush', 'toothpaste', 'cup', 'peng', 'drag'], pic = { peng: 'p_wave', drag: 'd_wave' };
    const deck = shuffle([...kinds, ...kinds]); let open = [], got = 0, lock = false;
    const cs = deck.map((w, i) => {
      const q = el('div', 'mem', `<div class="in"><div class="bk"><img src="${U('snowball')}" alt=""></div><div class="fr"><img src="${U(pic[w] || WORDS[w])}" alt=""></div></div>`);
      q.style.left = 20 + (i % 6) * 12 + '%'; q.style.top = (i < 6 ? 37 : 65) + '%'; q.dataset.w = w; q.onclick = () => flip(q); return q;
    });
    function flip(q) {
      if (lock || q.classList.contains('on')) return;
      q.classList.add('on'); sfx.tick(); open.push(q); if (open.length < 2) return;
      const [a, b] = open; open = []; lock = true;
      if (a.dataset.w === b.dataset.w) later(guard(() => { [a, b].forEach(e => e.classList.add('ok')); sfx.ok(); if (AW.has(a.dataset.w)) say(a.dataset.w); lock = false; if (++got === 6) over('pairs'); }), 500);
      else later(guard(() => { [a, b].forEach(e => e.classList.remove('on')); lock = false; }), 1300);
    }
    // Next: открывает одну пару
    const step = () => { if (!lock) { const a = open[0] || cs.find(q => !q.classList.contains('on')); const b = a && cs.find(q => q !== a && q.dataset.w === a.dataset.w); if (b) { if (!open[0]) flip(a); flip(b); } } if (got < 5) c.steps.push(step); };
    c.steps = [step];
  }
  later(menu, 0);
} };
const AW = new Set(Object.keys(WORDS)), TEETH = [[.447, .486], [.535, .486], [.464, .520], [.518, .520]];   // центры зубов на d_open, доли картинки

// 29. Сертификат""")
rep("/* сертификат */","""/* бонусы */
.card.bon{padding:calc(var(--u)*1.2)}.card.bon img{height:calc(var(--u)*14);width:calc(var(--u)*13)}.card.bon:hover{scale:1.05}
.card.bon .mini{position:absolute;right:calc(var(--u)*.6);bottom:calc(var(--u)*.6);width:calc(var(--u)*5);height:calc(var(--u)*6.5)}
.stain{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*2.6);height:calc(var(--u)*2.6);border-radius:50%;background:radial-gradient(circle,rgba(150,125,40,.9),rgba(170,150,60,.75) 55%,rgba(170,150,60,0) 75%);cursor:pointer;transition:opacity .7s;z-index:4}
.foam{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*1.7);height:calc(var(--u)*1.7);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e9f6ff 70%);box-shadow:0 0 4px rgba(120,170,210,.6);animation:pop .3s both;pointer-events:none;z-index:6}
.shine{position:absolute;transform:translate(-50%,-50%);color:#fff;font-size:calc(var(--u)*2.6);text-shadow:0 0 calc(var(--u)*.8) #ffe27a,0 0 4px #ffc93c;pointer-events:none;z-index:6}
.rub{animation:rub .16s linear infinite}@keyframes rub{0%,100%{translate:-6% 38%}50%{translate:6% 36%}}
.peek{position:absolute;transform:translate(-50%,-50%);z-index:2;cursor:pointer;transition:top .45s cubic-bezier(.3,1.5,.5,1);display:flex;flex-direction:column;align-items:center}
.peek .g{height:calc(var(--u)*10);width:auto}.peek .chipin{width:calc(var(--u)*8);height:calc(var(--u)*8);border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(59,45,92,.25);margin-bottom:calc(var(--u)*.3)}
.peek .chipin img{width:76%;height:76%;object-fit:contain}
.mem{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*10.6);height:calc(var(--u)*13);perspective:900px;cursor:pointer}
.mem .in{position:absolute;inset:0;transition:transform .45s;transform-style:preserve-3d}.mem.on .in{transform:rotateY(180deg)}
.mem .bk,.mem .fr{position:absolute;inset:0;border-radius:calc(var(--u)*1.4);backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*.4) calc(var(--u)*1.2) rgba(59,45,92,.22)}
.mem .bk{background:linear-gradient(160deg,#8fd3ff,#4fb3ff);border:calc(var(--u)*.4) solid #fff}.mem .bk img{width:52%}.mem .fr{background:#fff;transform:rotateY(180deg)}.mem .fr img{width:80%;height:80%;object-fit:contain}
.mem.ok .fr{outline:calc(var(--u)*.4) solid var(--mint)}
/* сертификат */""")
rep("const ALL = [","const ALL = ['d_wave','d_happy','d_sad','d_wow','d_fly','d_blow','d_think','d_hold','d_brush','d_open',")
# стрелки «назад» и «пропустить» рядом с номером слайда
rep('  <div id="pageno"></div>','  <div id="pageno"><button id="bPrev" title="назад">←</button><span></span><button id="bSkip" title="пропустить">→</button></div>')
rep("$('#pageno').textContent =","$('#pageno span').textContent =")
rep("$('#bFull').onclick","$('#bPrev').onclick = () => go(cur - 1); $('#bSkip').onclick = () => go(cur + 1);\n$('#bFull').onclick")
rep("/* общие элементы */","#pageno{display:flex;align-items:center;gap:calc(var(--u)*.6)}#pageno button{border:none;background:none;font:inherit;color:inherit;cursor:pointer;padding:0 calc(var(--u)*.4)}\n\n/* общие элементы */")
rep("<title>Пингвинёнок идёт домой — Splat Kids × WowSpeak</title>","<title>Пингвинёнок и Дракоша — Splat Kids × WowSpeak</title>")
open(p,'w').write(s)
