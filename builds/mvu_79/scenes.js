/* ───────── сцены ВУ 7–9 ───────── */
// бутылка с запиской: светится → пробка вылетает → записка разворачивается в свиток с заданием → закрыли → after()
function bottle(n, x, y, h, text, after) {
  let st = 0, ov = null;
  const b = put(n, 'obj/bottle', x, y, h, 'glow wob', () => open());
  b.style.zIndex = 8;
  function open() {
    if (st) return; st = 1; b.classList.remove('glow', 'wob'); SND.pop();
    const sr = $('#stage').getBoundingClientRect(), r = b.getBoundingClientRect();
    const ck = el('div', { cls: 'fly', style: `left:${r.right - sr.left - r.width * .12}px;top:${r.top - sr.top + r.height * .08}px;height:${r.height * .3}px;transition:transform .7s ease-out,opacity .7s ease .3s` }, el('img', { src: img('obj/cork') }));
    $('#stage').append(ck); swap(b, 'obj/bottle_open');
    requestAnimationFrame(() => requestAnimationFrame(() => { ck.style.transform = 'translate(3em,-6em) rotate(320deg)'; ck.style.opacity = 0; }));
    setTimeout(() => ck.remove(), 1100);
    const nt = el('div', { cls: 'fly', style: `left:${r.left - sr.left + r.width * .3}px;top:${r.top - sr.top + r.height * .25}px;height:${r.height * .5}px;transition:all .8s cubic-bezier(.45,0,.25,1)` }, el('img', { src: img('obj/note') }));
    $('#stage').append(nt);
    setTimeout(() => { nt.style.left = (sr.width * .42) + 'px'; nt.style.top = (sr.height * .38) + 'px'; nt.style.height = (sr.height * .2) + 'px'; }, 350);
    setTimeout(() => {
      nt.remove(); SND.whoosh();
      ov = el('div', { cls: 'ov' }, el('div', { cls: 'scrollbox note unroll' }, el('img', { src: img('obj/scroll') }), el('div', { cls: 'sc' }, text)));
      ov.onclick = () => close(); n.append(ov); st = 2;
    }, 1250);
  }
  function close() { if (st !== 2) return; st = 3; ov.remove(); b.style.opacity = .55; after && after(); }
  return () => st === 0 ? (open(), true) : st === 1 ? true : st === 2 ? (close(), true) : false;
}
// метка-кольцо на предмете фона (нажимается, подпрыгивает)
function spot(n, x, y, r) { const s = el('button', { cls: 'spot', style: `left:${x}%;top:${y}%;width:${r}%;height:${r * 16 / 9}%` }); s.onclick = () => { s.dataset.t = 1; s.classList.remove('hit'); void s.offsetWidth; s.classList.add('hit'); SND.pop(); }; n.append(s); return s; }
const textOn = (n, t, x, y, cls, st = '') => { const d = el('div', { cls, style: `left:${x}%;top:${y}%;${st}` }, t); n.append(d); return d; };
function popIn(d) { d.style.visibility = 'visible'; d.classList.remove('popin'); void d.offsetWidth; d.classList.add('popin'); SND.pop(); }

function build() {
  // 0. Привет
  add({ id: 'hello', bg: 'bg/map', next: 'sign', render(n) {
    n.append(el('div', { cls: 'dim' }));
    title(n, 'Treasure Hunt', 'top:28%;font-size:3.2em');
    title(n, 'Let’s find the treasure in the magic land!', 'top:47%;font-size:1.7em');
  } });
  // 1. Указатель — проверка чтения: буквы, слова, предложение появляются по одному
  add({ id: 'sign', bg: 'bg/sign', next: 'count', render(n) {
    textOn(n, 'magic land', 46, 32.5, 'boardtxt', 'transform:translate(-50%,-50%) rotate(-2deg)');
    textOn(n, 'home', 51, 52, 'boardtxt');
    const sc = el('div', { cls: 'scrollbox', style: 'left:82%;top:3%;width:33%' }, el('img', { src: img('obj/scroll') }));
    const inner = el('div', { cls: 'sc' }); sc.append(inner); n.append(sc);
    const L = [el('div', { cls: 'sl letters' }, 'A   C   R   W'), el('div', { cls: 'sl' }, 'cat   pine   tree   house'), el('div', { cls: 'sl' }, 'Go left to the magic land!')];
    L.forEach(x => { x.style.visibility = 'hidden'; inner.append(x); });
    let k = 0; const more = () => { if (k >= L.length) return false; popIn(L[k++]); return true; };
    sc.onclick = more; SCREENS[cur].step = more;
  } });
  // 2. Карта: считаем домики
  const BLUE = [[31.5, 34], [33.8, 30.5], [37.3, 30.5], [39.5, 34.5]], YEL = [[64.8, 49], [67.7, 46.5], [70.2, 48], [73.2, 45.5], [75.5, 49.5], [72, 52.5]];
  add({ id: 'count', bg: 'bg/map', next: 'map', render(n) {
    title(n, 'How many houses?');
    const mk = (arr, cls) => { let c = 0; return arr.map(([x, y]) => { const b = el('button', { cls: 'cnt ' + cls, style: `left:${x}%;top:${y}%` }); b.onclick = () => { if (b.dataset.n) return; b.dataset.n = ++c; b.textContent = c; b.classList.add('on'); SND.pop(); }; n.append(b); return b; }); };
    const bs = [...mk(BLUE, 'blue'), ...mk(YEL, 'yel')];
    steps(bs.map(b => () => b.dataset.n ? false : b.onclick()));
  } });
  // 3. Карта: места по порядку, светится следующее; подсказка с прошлого места стоит на следующем
  const PL = { castle: [17, 55, 10], town: [35.8, 32, 9], forest: [24, 81, 12], wizard: [76, 24, 9], river: [57, 87, 10] };
  const ORDER = ['castle', 'town', 'forest', 'wizard', 'river'];
  const GO = { castle: 'library', town: 'town', forest: 'forest', wizard: 'wizard', river: 'river' };
  const CLUE = { town: 'obj/clue_house', forest: 'obj/clue_tree', wizard: 'obj/dragon_sit', river: 'obj/clue_fish' };
  const NEXTP = () => ORDER.find(p => !S.done[p]) || 'river';
  add({ id: 'map', bg: 'bg/map', keysBar: true, render(n) {
    let busy = false;
    const open = k => S.done[k] || k === NEXTP();
    Object.entries(PL).forEach(([k, [x, y, r]]) => {
      if (!open(k)) return;
      const b = el('button', { cls: 'place' + (k === NEXTP() && !S.done[k] ? ' lit' : ''), style: `left:${x}%;top:${y}%;width:${r}%;height:${r * 1.6}%`, title: k });
      if (S.done[k]) b.append(el('span', { cls: 'ok' }, '✓'));
      if (CLUE[k]) b.append(el('img', { cls: 'vk', src: img(CLUE[k]) }));
      b.onclick = () => go(k);
      n.append(b);
    });
    function go(k) {
      if (busy) return; busy = true; SND.whoosh(); S.at = k; save();
      const [x, y] = PL[k];
      n.style.transformOrigin = `${x}% ${y}%`; n.style.transition = 'transform 1s cubic-bezier(.45,0,.25,1), opacity .3s ease .75s';
      requestAnimationFrame(() => requestAnimationFrame(() => { n.style.transform = 'scale(3)'; n.style.opacity = 0; }));
      setTimeout(() => show(GO[k]), 1000);
    }
    SCREENS[cur].step = () => { go(NEXTP()); return true; };
  } });

  // 4. Замок, библиотека: бутылка → «расставь книги» — слово к картинке, две полки по пять
  const LIB = [['dog', 'frog', 'bird', 'cake', 'egg'], ['ball', 'kite', 'kitchen', 'bedroom', 'house']];
  const SLOT = [[39.5, 45.5], [48, 45.5], [56.5, 45.5], [43.5, 61.5], [52.5, 61.5]];
  add({ id: 'library', bg: 'bg/library', keysBar: true, mapBtn: true, skip: 'clue_house', next: 'clue_house', render(n) {
    title(n, 'The castle library');
    let round = -1, sel = null, pics = [], books = [];
    const bot = bottle(n, 24, 93, 10, el('div', {}, el('b', {}, 'Put the books on the shelves!'), el('br'), 'Read the words and match them with the pictures.'), () => startRound());
    function startRound() {
      round++; if (round > 1) { $('.title').textContent = 'Well done! 📚'; return; }
      $('.title').textContent = 'Read and match!';
      const ws = LIB[round], dx = round * 30;
      pics = shuffle(ws).map((w, i) => { const [x, y] = SLOT[i]; const p = put(n, 'obj/' + w, x + dx, y, 12.5, 'pic', () => pick(p)); p.dataset.w = w; p.style.pointerEvents = 'auto'; return p; });
      books = shuffle(ws).map((w, i) => { const b = el('button', { cls: 'book c' + i, style: `left:${30 + i * 10}%;top:90%` }, w); b.dataset.w = w; b.onclick = () => { if (b.dataset.done) return; books.forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); SND.pop(); }; n.append(b); return b; });
    }
    function pick(p) {
      if (p.dataset.done || !sel) return;
      if (sel.dataset.w !== p.dataset.w) { p.classList.add('shake'); sel.classList.add('shake'); SND.bad(); const s = sel; setTimeout(() => { p.classList.remove('shake'); s.classList.remove('shake'); }, 500); return; }
      place(sel, p);
    }
    function place(b, p) {
      b.dataset.done = 1; p.dataset.done = 1; b.classList.remove('sel'); sel = null; SND.ok();
      const pr = p.getBoundingClientRect(), sr = n.getBoundingClientRect();
      b.style.transition = 'left .6s ease, top .6s ease, transform .6s ease'; b.style.zIndex = 30;
      b.style.left = ((pr.left + pr.width / 2 - sr.left) / sr.width * 100) + '%'; b.style.top = ((pr.bottom - sr.top) / sr.height * 100 + 1.2) + '%';
      b.classList.add('tag'); p.classList.remove('glow');
      if (books.every(x => x.dataset.done)) setTimeout(startRound, 900);
    }
    SCREENS[cur].step = () => {
      if (round < 0) return bot();
      if (round > 1) return false;
      const b = books.find(x => !x.dataset.done); if (!b) return true;
      place(b, pics.find(p => p.dataset.w === b.dataset.w)); return true;
    };
  } });
  // подсказка: большая картинка, «A clue! What is it?»; Next — место пройдено, на карту
  const clueScreen = (id, bg, pic, place, h = 46) => add({ id, bg, keysBar: true, next: () => { S.done[place] = true; save(); SND.key(); return 'map'; }, render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Look! A clue! What is it?');
    put(n, pic, 50, 90, h, 'glow bounce');
  } });
  clueScreen('clue_house', 'bg/library', 'obj/clue_house', 'castle');

  // 5. Город: бутылка на крыше → предметы и звери → транспорт проезжает
  const SPOTS = [[43.8, 53.8, 6], [55.3, 54.2, 5.5], [12.6, 50, 7], [21.8, 55.3, 6], [69.4, 52, 5], [82.8, 56.3, 6], [88, 58.6, 4]];   // мяч, уточка, собака, кошка, птица, книга, карандаш
  const CARS = [['obj/bus', 27, 76.5, 12], ['obj/bike', 51, 77, 12], ['obj/car', 79, 75.5, 11]];
  add({ id: 'town', bg: 'bg/town', keysBar: true, mapBtn: true, next: 'tom', render(n) {
    title(n, 'In the town');
    let stage = 0;
    const bot = bottle(n, 73, 12.5, 7.5, el('div', {}, el('b', {}, 'Tom lives in this town.'), el('br'), 'He knows the way to the treasure. Find Tom!'), () => { stage = 1; ss.forEach(s => s.classList.add('glow')); cs.forEach(c => c.classList.add('glow')); });
    const ss = SPOTS.map(([x, y, r]) => spot(n, x, y, r));
    const cs = CARS.map(([p, x, y, h]) => { const c = put(n, p, x, y, h, '', () => drive(c)); c.style.pointerEvents = 'auto'; c.style.zIndex = 6; return c; });
    function drive(c) {
      if (c.dataset.go) return; c.dataset.go = 1; c.dataset.t = 1; c.classList.remove('glow'); SND.whoosh();
      c.style.transition = 'left 1.3s ease-in'; const x0 = c.style.left; c.style.left = '120%';
      setTimeout(() => { c.style.transition = 'none'; c.style.left = '-20%'; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = 'left 1.3s ease-out'; c.style.left = x0; })); }, 1350);
      setTimeout(() => delete c.dataset.go, 2800);
    }
    SCREENS[cur].step = () => {
      if (stage === 0) return bot();
      const s = ss.find(x => !x.dataset.t); if (s) { s.onclick(); return true; }
      const c = cs.find(x => !x.dataset.t); if (c) { drive(c); return true; }
      return false;
    };
  } });
  // Где Том? Описание на слух, три мальчика — у других те же цвета в другом сочетании
  add({ id: 'tom', bg: 'bg/town', keysBar: true, mapBtn: true, skip: 'clue_tree', next: 'clue_tree', render(n) {
    title(n, 'Where is Tom? Listen!');
    const hear = el('button', { cls: 'btn pur hear' }, '🔊 Listen'); n.append(hear);
    let heard = false, found = false, first = true;
    const play = () => { heard = true; say('tom'); hear.classList.remove('hp'); void hear.offsetWidth; hear.classList.add('hp'); };
    hear.onclick = play;
    const xs = shuffle([16, 45, 73]);
    const boys = ['tom', 'boy_green_hat', 'boy_blue_jacket'].map((b, i) => { const d = put(n, 'obj/' + b, xs[i], 96, 31, 'glow', () => pick(d, b === 'tom')); return d; });
    function pick(d, ok, auto) {
      if (found) return;
      if (!ok) { first = false; d.classList.add('shake'); SND.bad(); setTimeout(() => d.classList.remove('shake'), 500); return; }
      found = true; if (!auto) autoMark('hasgot', first); SND.ok(); confetti(); boys.forEach(b => b.classList.remove('glow')); d.classList.add('bounce');
      $('.title').textContent = 'Hi! I’m Tom! Go to the forest!';
    }
    setTimeout(() => { if (SCREENS[cur].id === 'tom') play(); }, 600);
    SCREENS[cur].step = () => { if (!heard) { play(); return true; } if (!found) { pick(boys[0], true, true); return true; } return false; };
  } });
  clueScreen('clue_tree', 'bg/town', 'obj/clue_tree', 'town');

  // 6. Лес: бутылка у дерева → квиз на тропинке, за верный ответ загорается камень
  add({ id: 'forest', bg: 'bg/forest', keysBar: true, mapBtn: true, next: 'quiz', render(n) {
    title(n, 'In the forest');
    const bot = bottle(n, 70.5, 72, 8, el('div', {}, el('b', {}, 'The forest is dark!'), el('br'), 'Choose the right answers and find the way.'), () => next());
    SCREENS[cur].step = bot;
  } });
  const STONES = [[63, 86], [49, 79], [37, 70], [33, 61], [40, 53], [47, 46], [54, 41], [58, 37], [56, 34], [54, 31.5]];
  add({ id: 'quiz', bg: 'bg/forest', keysBar: true, mapBtn: true, skip: 'clue_dragon', next: 'clue_dragon', render(n) {
    const st = STONES.map(([x, y], i) => { const s = el('div', { cls: 'stone', style: `left:${x}%;top:${y}%;width:${9 - i * .6}%;height:${(9 - i * .6) * .6 * 16 / 9}%` }); n.append(s); return s; });
    let q = 0, done = false, first = true, busy = false;
    const card = el('div', { cls: 'qcard' }); n.append(card);
    function render() {
      const Q = D.quiz[q]; first = true; busy = false; card.innerHTML = ''; card.classList.remove('hide');
      card.append(el('div', { cls: 'qn' }, `${q + 1} / ${D.quiz.length}  ·  Choose the correct answer.`));
      const body = el('div', { cls: 'qb' }, el('img', { cls: 'qimg', src: img(Q.img) }));
      const opts = el('div', { cls: 'qo' }); body.append(opts); card.append(body);
      Q.opts.forEach((t, i) => { const b = el('button', { cls: 'opt' }, el('b', {}, 'ABC'[i]), t); b.onclick = () => answer(i, b); opts.append(b); });
      MW.refresh();
    }
    function answer(i, b) {
      if (busy || done) return; const Q = D.quiz[q];
      if (i !== Q.ok) { first = false; b.classList.add('bad'); SND.bad(); setTimeout(() => b.classList.remove('bad'), 600); return; }
      busy = true; b.classList.add('good'); SND.ok(); if (b.dataset.auto !== '1') Q.topics.forEach(t => autoMark(t, first));
      setTimeout(() => { card.classList.add('hide'); st[q].classList.add('lit'); }, 700);
      setTimeout(() => { q++; S.quizAt = q; if (q < D.quiz.length) render(); else finish(); }, 1500);
    }
    function finish() { done = true; card.remove(); confetti(); title(n, 'We found the way! Look — a dragon!'); }
    S.quizAt = 0; render();
    SCREENS[cur].step = () => { if (done) return false; if (busy) return true; const bs = card.querySelectorAll('.opt'); const b = bs[D.quiz[q].ok]; b.dataset.auto = '1'; answer(D.quiz[q].ok, b); return true; };
  } });
  clueScreen('clue_dragon', 'bg/forest', 'obj/dragon_sit', 'forest', 50);

  // 7. Дом волшебника: дракончик дышит огнём, мультфильм в зеркале
  const MIRROR = 'left:35.8%;top:18.9%;width:38.2%;height:38.7%';
  add({ id: 'wizard', bg: 'bg/wizard', keysBar: true, mapBtn: true, next: 'pets', render(n) {
    title(n, 'Look! A dragon! It’s a pet!');
    let fire = false, tapped = false;
    const d = put(n, 'obj/dragon_sit', 52, 97, 38, 'glow', () => { tapped = true; fire = !fire; swap(d, fire ? 'obj/dragon_fire' : 'obj/dragon_sit'); fire ? SND.whoosh() : SND.pop(); d.classList.remove('glow'); });
    const box = el('div', { cls: 'mirror', style: MIRROR },
      el('button', { cls: 'btn vbtn', onclick: () => show('pets') }, '▶ The Secret Life of Pets'),
      el('button', { cls: 'btn pur vbtn', onclick: () => show('shrek') }, '▶ Shrek'));
    n.append(box);
    SCREENS[cur].step = () => { if (!tapped) { d.onclick(); return true; } return false; };
  } });
  ['pets', 'shrek'].forEach(v => add({ id: v, bg: 'bg/wizard', keysBar: true, mapBtn: true, next: 'clue_fish', render(n) {
    const vd = el('video', { cls: 'mvid', style: MIRROR, src: D.video[v], controls: '', preload: 'auto', playsinline: '' }); n.append(vd);
    put(n, 'obj/dragon_sit', 22, 99, 30, '');
    vd.play().catch(() => {});
  } }));
  clueScreen('clue_fish', 'bg/wizard', 'obj/clue_fish', 'wizard');

  // 8. Река: сундук на дне, монеты считаем, звёзды уроку
  add({ id: 'river', bg: 'bg/underwater', keysBar: true, mapBtn: true, next: 'bye', render(n) {
    title(n, 'The treasure! Open the chest!');
    let stage = 0; const coins = [];
    const ch = put(n, 'obj/chest_closed', 50, 84, 36, 'glow', () => openChest());
    const N = S.coins || (S.coins = 6 + Math.floor(Math.random() * 4)); save();
    const POS = [[22, 70], [32, 80], [68, 80], [78, 70], [28, 92], [72, 92], [15, 84], [85, 84], [40, 94]];
    function openChest() {
      if (stage) return; stage = 1; ch.classList.remove('glow'); swap(ch, 'obj/chest_open'); SND.key(); confetti();
      $('.title').textContent = 'Hooray! How many coins? Let’s count!';
      let c = 0;
      POS.slice(0, N).forEach(([x, y], i) => setTimeout(() => {
        const k = put(n, 'obj/coin', 50, 70, 8, 'coin', () => { if (k.dataset.n) return; k.dataset.n = ++c; k.append(el('span', { cls: 'cn' }, c)); SND.pop(); if (c === N) setTimeout(stars, 700); });
        k.style.pointerEvents = 'auto'; k.style.transition = 'left .7s cubic-bezier(.3,1.4,.5,1), top .7s cubic-bezier(.3,1.4,.5,1)';
        requestAnimationFrame(() => requestAnimationFrame(() => { k.style.left = x + '%'; k.style.top = y + '%'; })); coins.push(k); SND.pop();
      }, 400 + i * 160));
    }
    let sbox = null;
    function stars() {
      if (sbox) return; stage = 2; $('.title').textContent = 'Did you like the lesson? Give it stars!';
      sbox = el('div', { cls: 'stars' }); n.append(sbox);
      [1, 2, 3, 4, 5].forEach(i => { const b = el('button', {}, '★'); b.onclick = () => { S.rating = i; save(); SND.ok(); sbox.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j < i)); MW.refresh(); }; sbox.append(b); });
    }
    SCREENS[cur].step = () => {
      if (stage === 0) { openChest(); return true; }
      if (stage === 1) { const k = coins.find(x => !x.dataset.n); if (k) { k.onclick(); return true; } if (coins.length < N) return true; stars(); return true; }
      return false;
    };
  } });
  // 9. Финал
  add({ id: 'bye', bg: 'bg/map', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Well done! See you soon!', 'top:20%;font-size:2.8em');
    put(n, 'obj/chest_open', 50, 92, 44, 'bounce');
    confetti();
  } });
}
