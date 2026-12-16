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
// пингвинёнок-герой: только картинка, на нажатия не реагирует
const peng = (n, name, x, y, h = 28, cls = '') => { const d = put(n, name, x, y, h, 'peng ' + cls); d.style.pointerEvents = 'none'; return d; };
function popIn(d) { d.style.visibility = 'visible'; d.classList.remove('popin'); void d.offsetWidth; d.classList.add('popin'); SND.pop(); }

function build() {
  // 16.12: маленький парный знак «Splat Kids × WowSpeak» — в верхней панели справа, на всех экранах
  if (!$('#topbar .brand')) $('#topbar').prepend(el('img', { cls: 'brand', src: img('obj/logo_pair'), alt: 'Splat Kids × WowSpeak' }));
  if (!$('#brandfix')) $('#topbar').after(el('img', { id: 'brandfix', cls: 'brand', src: img('obj/logo_pair'), alt: 'Splat Kids × WowSpeak' }));   // на остальных экранах панель скрыта — знак остаётся
  // 0. Привет
  add({ id: 'hello', bg: 'bg/map', next: 'sign', render(n) {
    n.append(el('div', { cls: 'dim' }));
    title(n, 'Treasure Hunt', 'top:16%;font-size:3.6em');
    n.append(el('div', { cls: 'pbub', style: 'left:8%;top:40%;width:50%' }, 'I’ve got a map of the magic town! There’s a lost treasure. Help me find it!'));
    peng(n, 'hero/p_map', 76, 96, 56, 'sway');
  } });
  // 1. Указатель — проверка чтения: буквы, слова, предложение появляются по одному
  add({ id: 'sign', bg: 'bg/sign', next: 'count', render(n) {
    textOn(n, 'magic land', 46, 32.5, 'boardtxt', 'transform:translate(-50%,-50%) rotate(-2deg)');
    textOn(n, 'home', 51, 52, 'boardtxt');
    peng(n, 'hero/p_point2', 13, 90, 30, 'sway');
    const sc = el('div', { cls: 'scrollbox tall', style: 'left:81%;top:3%;width:34%;height:92%' }, el('img', { src: img('obj/scroll') }));
    const inner = el('div', { cls: 'sc' }); sc.append(inner); n.append(sc);
    const L = [el('div', { cls: 'sl letters' }, 'A  C  R  W'),
      el('div', { cls: 'sl words' }, ...['cat', 'pine', 'tree', 'house'].map(w => el('div', {}, w))),
      el('div', { cls: 'sl sent' }, 'Go left to the', el('br'), el('span', { style: 'white-space:nowrap' }, 'magic land!'))];
    L.forEach(x => { x.style.visibility = 'hidden'; inner.append(x); });
    let k = 0; const more = () => { if (k >= L.length) return false; popIn(L[k++]); return true; };
    sc.onclick = more; SCREENS[cur].step = more;
  } });
  // 2. Карта: считаем домики
  const BLUE = [[31, 28.5], [33.8, 27.5], [37.3, 29], [31.5, 33.5], [39, 34]], YEL = [[62.5, 50], [65.5, 47.5], [70.5, 45.5], [69.5, 53], [75.5, 49]];   // Splat-карта: 5 синих домиков и 5 домиков в деревне
  add({ id: 'count', bg: 'bg/map', next: 'map', render(n) {
    title(n, 'How many houses?');
    peng(n, 'hero/p_point2', 9, 90, 28, 'sway');
    const mk = (arr, cls) => { let c = 0; return arr.map(([x, y]) => { const b = el('button', { cls: 'cnt ' + cls, style: `left:${x}%;top:${y}%` }); b.onclick = () => { if (b.dataset.n) return; b.dataset.n = ++c; b.textContent = c; b.classList.add('on'); SND.pop(); }; n.append(b); return b; }); };
    const bs = [...mk(BLUE, 'blue'), ...mk(YEL, 'yel')];
    steps(bs.map(b => () => b.dataset.n ? false : b.onclick()));
  } });
  // 3. Карта: места по порядку; подсветки нет — подсказка с прошлого места показана карточкой сбоку, ребёнок сам выбирает место
  const PL = { castle: [19, 47, 10], town: [34.5, 30, 10], forest: [27, 76, 12], wizard: [77, 21, 10], river: [58, 86, 11] };   // перемерено по Splat-карте 16.12
  const ORDER = ['castle', 'town', 'forest', 'wizard', 'river'];
  const GO = { castle: 'library', town: 'town', forest: 'forest', wizard: 'wizard', river: 'river' };
  const CLUE = { town: 'obj/clue_house_v3', forest: 'obj/clue_tree_v3', wizard: 'obj/clue_wizard', river: 'obj/clue_skates' };
  const NEXTP = () => ORDER.find(p => !S.done[p]) || 'river';
  add({ id: 'map', bg: 'bg/map', keysBar: true, render(n) {
    let busy = false;
    const nx = NEXTP();
    peng(n, 'hero/p_point2', 9, 90, 28, 'sway');
    if (CLUE[nx]) n.append(el('div', { cls: 'cluecard' }, el('div', { cls: 'cl' }, 'A clue!'), el('img', { src: img(CLUE[nx]) })));
    Object.entries(PL).forEach(([k, [x, y, r]]) => {
      const b = el('button', { cls: 'place', style: `left:${x}%;top:${y}%;width:${r}%;height:${r * 1.6}%`, title: k });
      if (S.done[k]) b.append(el('span', { cls: 'ok' }, '✓'));
      b.onclick = () => (S.done[k] || k === nx) ? go(k) : no(b);
      n.append(b);
    });
    function no(b) {
      if (busy) return; SND.bad(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
      const t = el('span', { cls: 'nothere' }, 'Not here!'); b.append(t); setTimeout(() => { t.remove(); b.classList.remove('no'); }, 1200);
    }
    function go(k) {
      if (busy) return; busy = true; SND.whoosh(); S.at = k; save();
      const [x, y] = PL[k];
      n.style.transformOrigin = `${x}% ${y}%`; n.style.transition = 'transform 1s cubic-bezier(.45,0,.25,1), opacity .3s ease .75s';
      requestAnimationFrame(() => requestAnimationFrame(() => { n.style.transform = 'scale(3)'; n.style.opacity = 0; }));
      setTimeout(() => show(GO[k]), 1000);
    }
    SCREENS[cur].step = () => { go(nx); return true; };
  } });

  // 4. Замок, библиотека: бутылка → «Match!» — слово на обложку книги; все десять слов сразу (просьба Анны 04.12), картинки на обложках
  const LIB = [['dog', 'frog', 'bird', 'cake', 'egg'], ['ball', 'kite', 'kitchen', 'bedroom', 'house']];
  // обложки книг на фоне library_books (px в 1672×941): x0, y0, x1, y1
  // 16.12: золотые рамки обложек на Splat-фоне (сетка с увеличением)
  const COV = [[437, 310, 550, 470], [598, 310, 710, 470], [752, 310, 862, 470], [485, 537, 617, 710], [690, 537, 818, 710],
               [1012, 310, 1125, 470], [1175, 310, 1287, 470], [1330, 310, 1447, 470], [1068, 537, 1200, 710], [1275, 537, 1405, 710]];
  const cx = c => (c[0] + c[2]) / 2 / 16.72, ch = c => (c[3] - c[1]) / 9.41, cy = (c, f) => (c[1] + (c[3] - c[1]) * f) / 9.41;
  add({ id: 'library', bg: 'bg/library_books', keysBar: true, mapBtn: true, skip: 'clue_house', next: 'clue_house', render(n) {
    title(n, 'The castle library');
    peng(n, 'hero/p_happy', 94.5, 86, 20, 'sway');
    let round = -1, sel = null, books = [];
    const words = LIB.flat();
    const pics = words.map((w, i) => { const c = COV[i]; const p = put(n, 'obj/' + w, cx(c), cy(c, .67), ch(c) * .54, 'pic', () => pick(p)); p.dataset.w = w; p.style.pointerEvents = 'auto'; return p; });
    const bot = bottle(n, 12, 96, 10, el('div', { cls: 'nbig' }, 'Match!'), () => startRound());
    function startRound() {
      round++; if (round > 0) { $('.title').textContent = 'Well done!'; return; }
      $('.title').textContent = 'Match!';
      pics.forEach(p => p.classList.add('glow'));
      books = shuffle(words).map((w, i) => { const b = el('button', { cls: 'book c' + (i % 5), style: `left:${20 + (i % 5) * 11.5}%;top:${i < 5 ? 86.5 : 94.5}%` }, w); b.dataset.w = w; b.onclick = () => { if (b.dataset.done) return; books.forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); SND.pop(); }; n.append(b); return b; });
    }
    function pick(p) {
      if (p.dataset.done || !sel || round !== 0) return;
      if (sel.dataset.w !== p.dataset.w) { p.classList.add('shake'); sel.classList.add('shake'); SND.bad(); const s = sel; setTimeout(() => { p.classList.remove('shake'); s.classList.remove('shake'); }, 500); return; }
      place(sel, p);
    }
    function place(b, p) {
      b.dataset.done = 1; p.dataset.done = 1; b.classList.remove('sel'); sel = null; SND.ok(); p.classList.remove('glow');
      const c = COV[words.indexOf(b.dataset.w)];
      b.style.transition = 'left .6s ease, top .6s ease, transform .6s ease, font-size .6s ease'; b.style.zIndex = 30;
      b.style.left = cx(c) + '%'; b.style.top = cy(c, .84) + '%';
      b.classList.add('tag'); if (b.dataset.w.length > 5) b.classList.add('long');
      if (books.every(x => x.dataset.done)) setTimeout(startRound, 900);
    }
    SCREENS[cur].step = () => {
      if (round < 0) return bot();
      if (round > 0) return false;
      const b = books.find(x => !x.dataset.done); if (!b) return true;
      place(b, pics.find(p => p.dataset.w === b.dataset.w)); return true;
    };
  } });
  // подсказка: большая картинка, «A clue! What is it?»; Next — место пройдено, на карту
  const clueScreen = (id, bg, pic, place, h = 46, tt = 'A clue!') => add({ id, bg, keysBar: true, next: () => { S.done[place] = true; save(); SND.key(); return 'map'; }, render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, tt);
    put(n, pic, 50, 90, h, 'glow bounce');
    peng(n, 'hero/p_happy', 82, 92, 34, 'sway');
  } });
  clueScreen('clue_house', 'bg/library_books', 'obj/clue_house_v3', 'castle');

  // 5. Город (town_v2): сначала весь город (преподаватель сам обводит предметы в Zoom и спрашивает); Next — бутылка на крыше → «Find Tom!» → сразу «Где Том?» (замечание Анны 04.12)
  add({ id: 'town', bg: 'bg/town_v3', keysBar: true, mapBtn: true, next: 'tom', render(n) {
    title(n, 'The town');
    peng(n, 'hero/p_point2', 64.5, 99, 20, 'sway');
    let shown = false;
    const bot = bottle(n, 72, 20, 7.5, el('div', { cls: 'nbig' }, 'Find Tom!'), () => { if (SCREENS[cur].id === 'town') show('tom'); });
    const bEl = n.lastElementChild; bEl.style.visibility = 'hidden';
    const showBottle = () => { shown = true; bEl.style.visibility = 'visible'; bEl.style.opacity = 0; bEl.style.transition = 'opacity .4s ease'; requestAnimationFrame(() => requestAnimationFrame(() => { bEl.style.opacity = 1; })); SND.pop(); };
    SCREENS[cur].step = () => { if (!shown) { showBottle(); return true; } return bot(); };
  } });
  // Где Том? Описание на слух, три мальчика — у других те же цвета в другом сочетании
  add({ id: 'tom', bg: 'bg/town_v3', keysBar: true, mapBtn: true, skip: 'clue_tree', next: 'clue_tree', render(n) {
    title(n, 'Find Tom!');
    peng(n, 'hero/p_happy', 89, 86, 22, 'sway');
    const hear = el('button', { cls: 'btn pur hear' }, '🔊 Listen'); n.append(hear);
    let heard = false, found = false, first = true;
    const play = () => { heard = true; say('tom'); hear.classList.remove('hp'); void hear.offsetWidth; hear.classList.add('hp'); };
    hear.onclick = play;
    const xs = shuffle([13, 35.5, 64.5]);
    const boys = ['tom', 'boy_green_hat', 'boy_blue_jacket'].map((b, i) => { const d = put(n, 'obj/' + b + '_v3', xs[i], 99.5, 23, 'glow', () => pick(d, b === 'tom')); return d; });
    function pick(d, ok, auto) {
      if (found) return;
      if (!ok) { first = false; d.classList.add('shake'); SND.bad(); setTimeout(() => d.classList.remove('shake'), 500); return; }
      found = true; if (!auto) autoMark('hasgot', first); SND.ok(); confetti(); boys.forEach(b => b.classList.remove('glow')); d.classList.add('bounce');
    }
    setTimeout(() => { if (SCREENS[cur].id === 'tom') play(); }, 600);
    SCREENS[cur].step = () => { if (!heard) { play(); return true; } if (!found) { pick(boys[0], true, true); return true; } return false; };
  } });
  clueScreen('clue_tree', 'bg/town_v3', 'obj/clue_tree_v3', 'town');

  // 6. Лес: бутылка у дерева → квиз на тропинке, за верный ответ загорается камень
  add({ id: 'forest', bg: 'bg/forest', keysBar: true, mapBtn: true, next: 'quiz', render(n) {
    title(n, 'The forest');
    peng(n, 'hero/p_point2', 14, 90, 28, 'sway');
    const bot = bottle(n, 70.5, 72, 8, el('div', { cls: 'nbig' }, 'Answer!'), () => next());
    SCREENS[cur].step = bot;
  } });
  const STONES = [[63, 86], [49, 79], [37, 70], [33, 61], [40, 53], [47, 46], [54, 41], [58, 37], [56, 34], [54, 31.5]];
  add({ id: 'quiz', bg: 'bg/forest', keysBar: true, mapBtn: true, skip: 'clue_wizard', next: 'clue_wizard', render(n) {
    peng(n, 'hero/p_happy', 94.5, 86, 20, 'sway');
    const st = STONES.map(([x, y], i) => { const s = el('div', { cls: 'stone', style: `left:${x}%;top:${y}%;width:${9 - i * .6}%;height:${(9 - i * .6) * .6 * 16 / 9}%` }); n.append(s); return s; });
    let q = 0, done = false, first = true, busy = false;
    const card = el('div', { cls: 'qcard' }); n.append(card);
    function render() {
      const Q = D.quiz[q]; first = true; busy = false; card.innerHTML = ''; card.classList.remove('hide');
      card.append(el('div', { cls: 'qn' }, `${q + 1} / ${D.quiz.length}`));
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
    function finish() { done = true; card.remove(); confetti(); }
    S.quizAt = 0; render();
    SCREENS[cur].step = () => { if (done) return false; if (busy) return true; const bs = card.querySelectorAll('.opt'); const b = bs[D.quiz[q].ok]; b.dataset.auto = '1'; answer(D.quiz[q].ok, b); return true; };
  } });
  clueScreen('clue_wizard', 'bg/forest', 'obj/clue_wizard', 'forest');

  // 7. Дом волшебника: дракончик дышит огнём, мультфильм в зеркале
  const MIRROR = 'left:35.8%;top:18.9%;width:38.2%;height:38.7%';
  add({ id: 'wizard', bg: 'bg/wizard', keysBar: true, mapBtn: true, next: 'pets', render(n) {
    title(n, 'The wizard’s house');
    let fire = false, tapped = false;   // Splat: пингвинёнок по нажатию чистит зубы
    const d = put(n, 'obj/peng_v2', 52, 97, 36, 'glow', () => { tapped = true; fire = !fire; swap(d, fire ? 'obj/peng_brush_v2' : 'obj/peng_v2'); SND.pop(); d.classList.remove('glow'); });
    const box = el('div', { cls: 'mirror', style: MIRROR },
      el('button', { cls: 'btn vbtn', onclick: () => show('pets') }, '▶ The Secret Life of Pets'),
      el('button', { cls: 'btn pur vbtn', onclick: () => show('shrek') }, '▶ Shrek'));
    n.append(box);
    SCREENS[cur].step = () => { if (!tapped) { d.onclick(); return true; } return false; };
  } });
  ['pets', 'shrek'].forEach(v => add({ id: v, bg: 'bg/wizard', keysBar: true, mapBtn: true, next: 'clue_skates', render(n) {
    const vd = el('video', { cls: 'mvid', style: MIRROR, src: D.video[v], controls: '', preload: 'auto', playsinline: '' }); n.append(vd);
    peng(n, 'hero/p_happy', 24, 92, 28, 'sway');
    vd.play().catch(() => {});
  } }));
  clueScreen('clue_skates', 'bg/wizard', 'obj/clue_skates', 'wizard', 46, 'The last clue!');

  // 8. Река: сундук на дне, монеты считаем, звёзды уроку
  add({ id: 'river', bg: 'bg/underwater', keysBar: true, mapBtn: true, next: 'bye', render(n) {
    // 16.12: сначала замёрзшая река — пингвинёнок катается на коньках, лёд трескается, сокровище подо льдом
    title(n, 'The frozen river!');
    let stage = 0, ice = 0; const coins = [];
    const ch = put(n, 'obj/chest_closed', 50, 84, 36, '', () => { if (ice === 2) openChest(); });
    const sheet = el('div', { cls: 'ice' }); n.append(sheet);
    const sk = peng(n, 'hero/p_skate', 30, 86, 40, 'skate');
    sheet.onclick = () => iceStep();
    function iceStep() {
      if (ice === 0) {
        ice = 1; SND.bad(); $('.title').textContent = 'Crack!';
        sheet.append(el('div', { cls: 'cracks', html: '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="50,55 44,40 47,28 38,12"/><polyline points="50,55 62,46 70,30 83,22"/><polyline points="50,55 58,68 56,82 64,96"/><polyline points="50,55 36,62 24,60 10,72"/><polyline points="44,40 30,36"/><polyline points="62,46 72,52 88,50"/></svg>' }));
        sk.classList.add('shake');
        return true;
      }
      if (ice === 1) {
        ice = 2; SND.whoosh(); sheet.classList.add('gone'); sk.classList.add('away');
        setTimeout(() => { sheet.remove(); sk.remove(); peng(n, 'hero/p_happy', 88, 52, 22, 'sway'); }, 800);
        $('.title').textContent = 'The treasure!'; ch.classList.add('glow');
        return true;
      }
      return false;
    }
    const N = S.coins || (S.coins = 6 + Math.floor(Math.random() * 4)); save();
    const POS = [[22, 70], [32, 80], [68, 80], [78, 70], [28, 92], [72, 92], [15, 84], [85, 84], [40, 94]];
    function openChest() {
      if (stage) return; stage = 1; ch.classList.remove('glow');
      // открытый сундук — своей картинкой и своей высотой: ширина и низ те же, что у закрытого (замечание Анны 04.12 — сундук сужался)
      const op = put(n, 'obj/chest_open', 50, 84, 40.6); op.style.opacity = 0; op.style.transition = 'opacity .45s ease';
      ch.style.transition = 'opacity .45s ease'; requestAnimationFrame(() => requestAnimationFrame(() => { op.style.opacity = 1; ch.style.opacity = 0; }));
      SND.key(); confetti();
      let c = 0;
      POS.slice(0, N).forEach(([x, y], i) => setTimeout(() => {
        const k = put(n, 'obj/tube', 50, 70, 13, 'coin', () => { if (k.dataset.n) return; k.dataset.n = ++c; k.append(el('span', { cls: 'cn' }, c)); SND.pop(); if (c === N) setTimeout(stars, 700); });
        k.style.pointerEvents = 'auto'; k.style.transition = 'left .7s cubic-bezier(.3,1.4,.5,1), top .7s cubic-bezier(.3,1.4,.5,1)';
        requestAnimationFrame(() => requestAnimationFrame(() => { k.style.left = x + '%'; k.style.top = y + '%'; })); coins.push(k); SND.pop();
      }, 400 + i * 160));
    }
    let sbox = null;
    function stars() {
      if (sbox) return; stage = 2;
      sbox = el('div', { cls: 'stars' }); n.append(sbox);
      [1, 2, 3, 4, 5].forEach(i => { const b = el('button', {}, '★'); b.onclick = () => { S.rating = i; save(); SND.ok(); sbox.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j < i)); MW.refresh(); }; sbox.append(b); });
    }
    SCREENS[cur].step = () => {
      if (ice < 2) return iceStep();
      if (stage === 0) { openChest(); return true; }
      if (stage === 1) { const k = coins.find(x => !x.dataset.n); if (k) { k.onclick(); return true; } if (coins.length < N) return true; stars(); return true; }
      return false;
    };
  } });
  // 9. Финал
  add({ id: 'bye', bg: 'bg/map', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Well done! See you soon!', 'top:20%;font-size:2.8em');
    put(n, 'obj/chest_open', 42, 92, 44, 'bounce');
    peng(n, 'hero/ph_jump', 74, 94, 40, 'sway');
    confetti();
  } });
}
