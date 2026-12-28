"""Разовый патч: правки Анны 22.12.2026 (pravki.md). Уже применён к template.html, оставлен как запись."""
p='template.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# --- тюбик Splat
s=s.replace("'d_hold'","'d_hold_v2'").replace("'d_brush'","'d_brush_v2'")
# --- фон по бокам, загрузка, кнопки
rep("#stage{position:relative;","""#bdrop{position:fixed;inset:-5vmax;background:#bfe0f5 center/cover no-repeat;filter:blur(28px) brightness(.92);transition:background-image .7s;z-index:0}
#load{position:absolute;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*2);background:linear-gradient(180deg,#d9efff,#f4fbff);transition:opacity .5s}
#load .logo{--lh:calc(var(--u)*7)}#load b{font-family:var(--disp);font-size:calc(var(--u)*2.4);color:var(--sky-d)}
#load .bar{width:calc(var(--u)*34);height:calc(var(--u)*1.6);border-radius:999px;background:#fff;overflow:hidden;box-shadow:inset 0 0 0 calc(var(--u)*.2) #bfe0f5}#load .bar i{display:block;height:100%;width:0;border-radius:999px;background:linear-gradient(90deg,#4fb3ff,#33c7b0);transition:width .25s}
#tr{display:flex;gap:calc(var(--u)*.6)}.tb{display:inline-flex;align-items:center;gap:calc(var(--u)*.5)}.tb svg{width:calc(var(--u)*1.9);height:calc(var(--u)*1.9);fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.btn.skip{font-size:calc(var(--u)*1.5);padding:calc(var(--u)*.6) calc(var(--u)*1.5);color:var(--ink);background:#fff;box-shadow:0 calc(var(--u)*.35) 0 #a9c4da;z-index:20}
.btn.next{z-index:20}
.ic{width:1.15em;height:1.15em;fill:currentColor;stroke:currentColor;vertical-align:-.2em}
#stage{position:relative;z-index:1;""")
rep('<body>\n<div id="stage">','''<body>
<div id="bdrop"></div>
<div id="stage">
  <div id="load"><div class="logo"><span class="sk"></span><span class="x">×</span><span class="ws"></span></div><b>Loading…</b><div class="bar"><i></i></div></div>''')
rep('<div><button class="tb" id="bFull">⛶</button></div>','''<div id="tr"><button class="tb" id="bPlan" title="План урока"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 10h7M8.5 14h7M8.5 18h4"/></svg>План</button><button class="tb" id="bFull" title="На весь экран"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>''')
rep('<button id="bSkip" title="пропустить">→</button>','')
rep("$('#bSkip').onclick = () => go(cur + 1);","""
const PLAN = /*PLAN*/'';
$('#bPlan').onclick = () => {
  const W = Math.min(1250, screen.availWidth - 80), H = Math.min(900, screen.availHeight - 80);
  const w = window.open('', 'splat_plan', `popup=yes,width=${W},height=${H},left=${screen.availWidth - W - 20},top=30,resizable=yes,scrollbars=yes`);
  if (!w) { alert('Разрешите всплывающие окна, чтобы открыть план урока.'); return; }
  w.document.write(PLAN); w.document.close();
};""")
rep("bgFront = 3 - bgFront;","bgFront = 3 - bgFront; $('#bdrop').style.backgroundImage = `url(${U(name)})`;")
rep("nb.classList.add('next'); ctx.nb = nb; }","""nb.classList.add('next'); ctx.nb = nb;
    // Skip — задание пропускается целиком; из бонус-игры возвращает к выбору игр
    if (n < TOTAL) btn('Skip', 82.5, 91, 'skip', () => { ac(); if (ctx.skip && ctx.skip()) return; go(cur + 1); }); }""")
rep(":scope > :not(.next)",":scope > :not(.next):not(.skip)")
rep(".btn:not(.next)",".btn:not(.next):not(.skip)")
# загрузка
cut("Promise.all(ALL.map","</script>","""{ let ok = 0; const all = [...ALL.map(U), M + 'logo_splat.webp', M + 'logo_wowspeak.webp'].filter(x => !(IMG && x.startsWith(M)));
  const bar = $('#load .bar i');
  Promise.all([...all.map(u => new Promise(r => { const i = new Image(), t = setTimeout(r, 20000); i.onload = i.onerror = () => { clearTimeout(t); r(); }; i.src = u; (window._keep ||= []).push(i); })),
    ...Object.keys(WORDS).map(w => new Promise(r => { const a = audio[w] = new Audio(AUD ? AUD[w] : A + w + '.mp3'); a.preload = 'auto'; a.oncanplaythrough = a.onerror = r; setTimeout(r, 6000); a.load(); }))
  ].map(p => p.then(() => { bar.style.width = ++ok / (all.length + 4) * 100 + '%'; }))).then(() => { go(1); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 550); }); }
""")
# --- динамик картинкой
s=s.replace("const IMG =","const SPK = '<svg class=\"ic\" viewBox=\"0 0 24 24\"><path d=\"M4 9.5v5h3.6L12.5 19V5L7.6 9.5z\" stroke-width=\"1\"/><path d=\"M15.5 9a4.2 4.2 0 0 1 0 6M18 6.4a8 8 0 0 1 0 11.2\" fill=\"none\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>';\nconst IMG =",1)
rep('<button class="say">🔊</button>','<button class="say">${SPK}</button>')
rep("btn('🔊', ","btn(SPK, ",2)
rep("btn('✋ Stop!', 80","btn('Stop!', 80")
# --- при знакомстве слово говорит учитель
rep("  later(() => say(w), 450);\n  return c;","  return c;")
rep("слово говорит учитель и звучит по 🔊 (решение Анны 22.10.2026)","слово говорит учитель; запись — только по кнопке (22.10 и 22.12.2026)")
# --- лента
cut("// 21. «Стоп!»","// 22. Show","""// 21. «Стоп!» на слух: звучит слово; «Stop!» — когда в рамке ИМЕННО эта вещь (Анна 22.12.2026)
S[21] = { bg: 'snow_meadow', go(n, c) {
  const words = ['tooth', 'toothbrush', 'toothpaste', 'cup'], order = shuffle(words);
  let r = 0, last = '', since = 0, running = true, auto = false, spawnIn = 1300, t1 = performance.now();
  const want = () => order[r];
  // нужная вещь — не реже чем каждая третья; одинаковые подряд не едут
  const nextWord = () => {
    let w = want();
    if (w === last || (since < 2 && Math.random() < .55)) { const o = words.filter(x => x !== want() && x !== last); w = o[Math.random() * o.length | 0]; }
    since = w === want() ? 0 : since + 1; last = w; return w;
  };
  pengAt('ph_stand', 13, 42, 29, '', true);          // стоит за лентой
  const belt = el('div', 'belt', '<div class="frame"></div>');
  const dots = el('div', 'dots', words.map(w => `<i data-w="${w}"><img src="${U(WORDS[w])}"></i>`).join(''));
  const items = [];
  function spawn(x) {
    const w = nextWord(), im = el('img', 'item', null, belt); im.src = U(WORDS[w]); im.dataset.w = w; im.dataset.x = x;
    im.style.height = sz(w) / sz('toothbrush') * 82 + '%';   // на ленте — реальные пропорции
    im.style.top = 92 - sz(w) / sz('toothbrush') * 41 + '%';   // все стоят на ленте
    im.style.left = x + '%'; items.push(im);
  }
  spawn(26); spawn(9);
  const inFrame = () => items.filter(im => Math.abs(+im.dataset.x - 50) < 9).sort((a, b) => Math.abs(+a.dataset.x - 50) - Math.abs(+b.dataset.x - 50))[0];
  (function f(t) {
    if (!belt.isConnected) return;
    const dt = Math.min(t - t1, 50) * (auto ? 3.5 : 1); t1 = t;   // вкладка была в фоне — не «перепрыгиваем»
    if (running) {
      spawnIn -= dt; if (spawnIn <= 0) { spawn(-8); spawnIn += 2600; }
      items.forEach(im => { im.dataset.x = +im.dataset.x + dt * .0065; im.style.left = im.dataset.x + '%'; if (+im.dataset.x > 112) im.remove(); });
      for (let k = items.length - 1; k >= 0; k--) if (!items[k].isConnected) items.splice(k, 1);
      if (auto) { const it = inFrame(); if (it && it.dataset.w === want() && Math.abs(+it.dataset.x - 50) < 2.5) stop(); }
    }
    requestAnimationFrame(f);
  })(t1);
  btn(SPK, 41, 31, 'pink', () => say(want()));
  const b = btn('Stop!', 53, 31, 'pink', stop);
  function stop() {
    if (!running || r >= order.length) return;
    const it = inFrame();
    if (!it || it.dataset.w !== want()) { wobble(b); if (it) wobble(it); sfx.no(); return; }   // другая вещь — лента едет дальше
    running = false; auto = false; it.style.filter = 'drop-shadow(0 0 14px #ffd23f)'; sfx.ok();
    dots.querySelector(`[data-w="${it.dataset.w}"]`).classList.add('got'); r++;
    if (r === order.length) { b.remove(); c.done(true, 3000); return; }
    since = 1; later(() => { it.style.filter = ''; running = true; say(want()); }, 1900);
  }
  for (let k = 0; k < 4; k++) c.step(() => { if (r < order.length) auto = true; });   // Next сам дожидается нужной вещи
  later(() => say(want()), 700);
} };
""")
# --- бонус: зубки
cut("  // 1. Почисти зубки Дракоше","  // 2. Снежки","""  // 1. Поймай микробов на зубках Дракоши: выскакивают по одному, one — four, последний — главный (Анна 22.12.2026)
  function teeth() {
    setBg('castle_lights');
    const H = 205, IW = 1022 / 1538 * H * 9 / 16, L = 50 - IW * .492, T = 50 - H * .475;   // крупно мордочка
    const face = sp('d_open', 50, 50, H, '', layer, 'h'); face.style.left = L + IW / 2 + '%'; face.style.top = T + H / 2 + '%';
    const P = TEETH.map(([x, y]) => [L + IW * x, T + H * y]);
    const bar = el('div', 'rounds cnt', '<b></b>'.repeat(4));
    const spots = P.map(([x, y]) => { const d = el('div', 'stain'); d.style.left = x + '%'; d.style.top = y + '%'; d.style.opacity = 0; return d; });
    const LIST = [['germ_green', 1, 11], ['germ_purple', 2, 11], ['germ_orange', 2, 11], ['boss', 3, 19]];   // имя, сколько раз чистим, размер
    let k = 0, hits = 0, at = -1, g = null, busy = true, hopT = 0;
    const br = sph('brush', 86, 62, 44); br.style.zIndex = 7; br.style.transition = 'left .45s, top .45s, rotate .4s'; br.style.transformOrigin = '50% 12%'; br.style.translate = '0 38%';
    const free = () => shuffle([0, 1, 2, 3].filter(i => i !== at))[0];
    const place = i => { at = i; const [x, y] = P[i]; g.style.left = x + '%'; g.style.top = y + '%'; later(guard(() => { spots[i].style.opacity = 1; }), 350); };
    const tease = () => { clearTimeout(hopT); hopT = later(guard(() => { if (!busy) { hop(); tease(); } }), 4500); };   // долго не ловят — перескакивает сам
    function hop() { sfx.jump(); g.animate([{ translate: '0 0' }, { translate: '0 -70%' }, { translate: '0 0' }], { duration: 420, easing: 'ease-in-out' }); place(free()); }
    function out() {
      const [im, , h] = LIST[k]; hits = 0; at = -1;
      const i = free(); g = sph(im, 50, 50, h, 'click pop'); g.style.zIndex = 5; g.style.transition = 'left .4s, top .4s, height .4s'; place(i);
      if (im === 'boss') { spots.forEach(d => { d.style.opacity = 1; }); sfx.grow(); } else sfx.pop();
      g.onclick = hit; later(guard(() => { g.classList.remove('pop'); g.classList.add('wiggle2'); busy = false; tease(); }), 550);
    }
    function hit() {
      if (busy) return; busy = true; clearTimeout(hopT);
      const i = at, [x, y] = P[i], need = LIST[k][1], me = g;
      br.src = U('brush_back'); br.style.left = x + '%'; br.style.top = y + '%'; br.style.rotate = i % 2 ? '-32deg' : '32deg';   // щетина — к зубам
      later(guard(() => {
        br.classList.add('rub'); [0, .22, .44].forEach(t => noise(t, .16, .09, 2600));
        for (let q = 0; q < 10; q++) later(guard(() => { const f = el('div', 'foam'); f.style.left = x + (Math.random() - .5) * 7 + '%'; f.style.top = y + (Math.random() - .5) * 9 + '%'; later(() => f.remove(), 900); }), q * 60);
        spots[i].style.opacity = 0; hits++;
        if (hits < need) { if (k === 3) { me.style.height = 19 - hits * 4 + '%'; sfx.shrink(); } hop(); }   // ускользнул на другой зубик
      }), 460);
      later(guard(() => {
        br.classList.remove('rub');
        const st = el('div', 'shine pop', '✦'); st.style.left = x + (i % 2 ? 1.6 : -1.6) + '%'; st.style.top = y - 2 + '%'; later(() => st.remove(), 1300);
        if (hits < need) { busy = false; tease(); return; }
        me.classList.remove('wiggle2'); poof(me); later(() => me.remove(), 750);
        const b = bar.children[k++]; b.textContent = k; b.classList.add('on', 'pop'); sfx.ok();
        if (k < 4) return later(guard(() => { rest(); out(); }), 1000);
        rest(); spots.forEach(d => { d.style.opacity = 0; });
        P.forEach(([px, py], q) => later(guard(() => { const z = el('div', 'shine pop', '✦'); z.style.left = px + (q % 2 ? 1.6 : -1.6) + '%'; z.style.top = py - 2 + '%'; sfx.magic(); }), 250 + q * 220));
        over('teeth');
      }), 1250);
    }
    const rest = () => { br.src = U('brush'); br.style.left = '86%'; br.style.top = '62%'; br.style.rotate = '0deg'; };
    const step = () => { hit(); c.steps.push(step); };
    c.steps = [step]; later(guard(out), 700);
  }
""")
rep(".rub{animation",".cnt{gap:calc(var(--u)*1);z-index:8}.cnt b{width:calc(var(--u)*4);height:calc(var(--u)*4);display:flex;align-items:center;justify-content:center;font-family:var(--disp);font-size:calc(var(--u)*2.4);color:#fff}\n.wiggle2{animation:wiggle 1.1s ease-in-out infinite}\n.rub{animation")
# --- бонус: снежки
cut("  // 2. Снежки в микробов","  // 3. Найди пару","""  // 2. Снежки в микробов: у микроба украденная вещь; ребёнок называет её — пингвинёнок кидает снежок из лапки
  function balls() {
    setBg('snow_meadow');
    const X = [[32, 64], [47, 70], [63, 62], [77, 68]], MASK = 5;      // MASK — нижний край окошка: прячется за снегом
    const RD = roundsBar(8), ME = [11, 70, 32], me = pengAt('p_jump', ...ME);
    pengAt('d_fly', 92, 34, 24, 'bob', true);
    const ws = [...shuffle(Object.keys(WORDS)), ...shuffle(Object.keys(WORDS))];
    let r = 0, cur = null, lastX = -1, ball = null;
    X.forEach(([x, y], i) => { const m = sp(i % 2 ? 'mound2' : 'mound1', x, y + 6, 16); m.style.zIndex = 3; });
    // где кончик правой лапки, если пингвинёнка наклонить на a градусов (доли картинки p_jump: .95, .45)
    const paw = a => {
      const h = ME[2] * 9, w = h * 432 / 471, dx = (.95 - .5) * w, dy = (.45 - .5) * h, q = a * Math.PI / 180;   // сцена 1600×900
      return [ME[0] + (dx * Math.cos(q) - dy * Math.sin(q)) / 16, ME[1] + (dx * Math.sin(q) + dy * Math.cos(q)) / 9];
    };
    const hold = () => { const [x, y] = paw(0); ball = sph('snowball', x, y - 1.5, 7, 'pop'); ball.style.zIndex = 9; };
    function up() {
      let i; do i = Math.random() * 4 | 0; while (i === lastX); lastX = i;
      const [x, y] = X[i], g = el('div', 'hole'); g.style.left = x + '%'; g.style.top = y + MASK + '%';
      g.innerHTML = `<img class="g" src="${U(GERMS[r % 4])}" alt=""><div class="chipin"><img src="${U(WORDS[ws[r]])}" alt=""></div>`;
      requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('up')));
      snowBurst(x, y - 2, .25, 7); sfx.pop(); cur = { g, x, y: y - 6 };
      later(guard(() => { g.classList.add('show'); g.onclick = hit; }), 420);
    }
    function hit() {
      if (!cur || cur.busy || !ball || !cur.g.classList.contains('show')) return; const t = cur, b = ball; t.busy = true; ball = null;
      b.classList.remove('pop'); const live = guard(() => 1), t0 = performance.now(), WIND = 300, SW = 130, FLY = 460;
      let rel = null;
      (function f(now) {
        if (!b.isConnected) { me.style.rotate = ''; return; }
        const d = now - t0;
        if (d < WIND + SW) {                                        // замах назад — и вперёд
          const a = d < WIND ? -20 * Math.sin(d / WIND * Math.PI / 2) : -20 + 32 * (d - WIND) / SW;
          me.style.rotate = a + 'deg'; const [px, py] = paw(a); b.style.left = px + '%'; b.style.top = py - 1.5 + '%';
          return requestAnimationFrame(f);
        }
        if (!rel) { rel = [parseFloat(b.style.left), parseFloat(b.style.top)]; sfx.jump(); }
        const k = Math.min(1, (d - WIND - SW) / FLY);
        me.style.rotate = 12 * (1 - k) + 'deg';
        b.style.left = rel[0] + (t.x - rel[0]) * k + '%'; b.style.top = rel[1] + (t.y - rel[1]) * k - Math.sin(Math.PI * k) * 20 + '%';
        if (k < 1) return requestAnimationFrame(f);
        b.remove(); me.style.rotate = ''; if (!t.g.isConnected) return;
        snowBurst(t.x, t.y, 1, 16); sfx.ok(); say(ws[r]); RD.tick(); t.g.classList.remove('show', 'up'); later(() => t.g.remove(), 600);
        cur = null; r++; if (r < 8) { later(guard(hold), 450); later(guard(up), 1150); } else over('balls');
      })(t0);
    }
    const step = () => { hit(); c.steps.push(step); };
    c.steps = [step]; later(guard(hold), 200); later(guard(up), 700);
  }
""")
cut(".peek{position",".mem{position",""".hole{position:absolute;transform:translate(-50%,-100%);width:16%;height:46%;overflow:hidden;z-index:2;cursor:pointer}
.hole .g{position:absolute;left:50%;bottom:0;height:calc(var(--u)*10.5);width:auto;transform:translate(-50%,115%);transition:transform .42s cubic-bezier(.3,1.5,.5,1)}
.hole.up .g{transform:translate(-50%,8%)}
.hole .chipin{position:absolute;left:50%;bottom:calc(var(--u)*10.4);width:calc(var(--u)*8);height:calc(var(--u)*8);margin-left:calc(var(--u)*-4);border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(59,45,92,.25);scale:0;opacity:0;transition:scale .3s cubic-bezier(.3,1.6,.5,1),opacity .2s}
.hole.show .chipin{scale:1;opacity:1}.hole .chipin img{width:76%;height:76%;object-fit:contain}
""")
# Skip в бонусах
rep("cd.onclick = () => { ac(); wipe(); ({ teeth, balls, pairs })[id](); back(); };","cd.onclick = () => { ac(); wipe(); inGame = true; ({ teeth, balls, pairs })[id](); back(); };")
rep("  function menu() {\n    wipe();","  let inGame = false; c.skip = () => { if (!inGame) return false; menu(); return true; };\n  function menu() {\n    wipe(); inGame = false;")
# --- прощание
cut("// 30. Прощание","/* ---------- навигация","""// 31. Прощание и рисунок (карточку «7 дней» Анна убрала 22.12.2026: никого пока не зазываем)
S[31] = { bg: 'castle_lights', go(n) {
  pengAt('p_wave', 39, 67, 40, 'bob'); pengAt('d_wave', 62, 67, 40, 'bob');
  const b = el('div', 'card pop draw', `<div class="sheet"><img src="${U('p_wave')}" alt=""><img src="${U('d_wave')}" alt=""></div>
    <svg class="pen" viewBox="0 0 120 30"><path d="M4 15 26 5v20z" fill="#f6cfa0"/><path d="M4 15l8-3.6v7.2z" fill="#e3262f"/><path d="M26 5h74v20H26z" fill="#ff5a5f"/><path d="M26 12h74v6H26z" fill="#ff8a8d"/><path d="M100 5h8v20h-8z" fill="#c9d3df"/><path d="M108 5h4a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-4z" fill="#ffb3c1"/></svg>
    <b>Нарисуй пингвинёнка<br>и Дракошу</b>`);
  b.style.left = '83%'; b.style.top = '48%';
  sfx.win();
} };

""")
rep("/* сертификат */",""".card.draw{padding:calc(var(--u)*1.4) calc(var(--u)*1.6);cursor:default}.card.draw b{font-family:var(--disp);font-size:calc(var(--u)*1.7);text-align:center;margin-top:calc(var(--u)*.8)}
.card.draw .sheet{display:flex;align-items:flex-end;justify-content:center;gap:calc(var(--u)*.4);width:calc(var(--u)*16);height:calc(var(--u)*11);background:#fffdf4;border:calc(var(--u)*.25) dashed #9fc3e6;border-radius:calc(var(--u)*.8);padding:calc(var(--u)*.8);rotate:-2deg}
.card.draw .sheet img{height:calc(var(--u)*8);width:auto;filter:grayscale(1) contrast(1.5) brightness(1.25);opacity:.75}
.card.draw .pen{position:absolute;width:calc(var(--u)*9);right:calc(var(--u)*-.6);top:calc(var(--u)*9.4);rotate:-32deg}
/* сертификат */""")
rep("'ph_brush',\n","'ph_brush','brush_back',\n")
# сугроб у кнопки Skip
rep("[65, 70], [82, 78]]","[65, 70], [82, 74]]")
open(p,'w').write(s)
