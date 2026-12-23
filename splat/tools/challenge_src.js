/* ===== Челлендж v2: прототип игр по возрастам (14.12.2026) =====
   Источник для splat/challenge.html — собирается splat/tools/build_challenge.py вместе с общей частью index.html.
   Решения Анны — splat/docs/resheniya.md и mehaniki_igr.md: слово дня = пропавшая вещь из ванной пингвинёнка;
   день = рюкзак с новым словом → разминка на все слова → игра дня; подсказка-лампочка показывает слово на 2 с. */

const GIMG = new Set(GAME_FILES);
const SITE_IMG = new Set(['map_sea', 'castle_room_night', 'castle_night', 'ice_cube', 'gift', 'teeth', 'contest_example']);
const BIMG = /*IMG*/null/*IMG_END*/, BAUD = /*AUD*/null/*AUD_END*/;   // заполняются при сборке одним файлом (--bundle)
const U = n => BIMG ? (BIMG[n] || '') : n.startsWith('vanna_') ? 'media/games/vanna/' + n.slice(6) + '.webp' : n.startsWith('garderob_') ? 'media/games/garderob/' + n.slice(9) + '.webp' : (GIMG.has(n) ? 'media/games/' : SITE_IMG.has(n) ? 'media/site/' : 'media/lesson/') + n + '.webp';
const PIC = { toothbrush: 'brush', toothpaste: 'tube', cup: 'cup', tooth: 'magic_tooth', penguin: 'p_happy', shower_gel: 'shower_gel', gummy_bears: 'gummy_bears' };
const pic = w => PIC[w] || w;
const TXT = w => w.replace('_', ' ');
const HYG = ['toothbrush', 'toothpaste', 'cup', 'soap', 'towel', 'water', 'sponge', 'comb', 'shampoo', 'floss', 'mouthwash', 'tissues', 'hairbrush', 'shower_gel'];
const GOOD = ['apple', 'carrot', 'cheese', 'milk', 'broccoli', 'strawberry'], BAD = ['lollipop', 'donut', 'chocolate', 'chips', 'cookie', 'gummy_bears'];

/* ---------- возрасты: слова по дням и игры дня (вариант 4 слов, раскладка игр — mehaniki_igr.md) ---------- */
const AGES = {
  '4-6': { title: '4–6 лет', mode: 'pic',
    days: [['toothbrush', 'toothpaste', 'cup'], ['soap'], ['towel'], ['water'], ['sponge'], ['comb'], ['shampoo']],
    games: [['catch'], ['teeth'], ['cubes'], ['shadows'], ['drifts'], ['torch'], ['bubbles']] },
  '7-9': { title: '7–9 лет', mode: 'cap',
    days: [['toothbrush', 'toothpaste', 'cup'], ['soap'], ['towel'], ['comb'], ['sponge'], ['hairbrush'], ['floss']],
    games: [['catch'], ['moles'], ['diff'], ['puzzle'], ['hidden'], ['chain'], ['sled']] },
  '10-12': { title: '10–12 лет', mode: 'word',
    days: [['toothbrush', 'toothpaste', 'cup', 'towel'], ['floss'], ['mouthwash'], ['shampoo'], ['tissues'], ['hairbrush'], ['shower_gel']],
    games: [['catch'], ['molesFast'], ['wrong'], ['letters'], ['snowman'], ['truefalse'], ['quest']] },
};
const GNAME = { catch: 'Рюкзак и «Лови!»', teeth: 'Почисти зубки + Дай только полезное', cubes: 'Ледяные кубики', shadows: 'Чьи тени?',
  drifts: 'Сугробы', torch: 'Фонарик', bubbles: 'Мыльные пузыри', moles: 'Кроты-снежки', molesFast: 'Кроты на скорость',
  diff: 'Найди отличия', puzzle: 'Собери пазл', hidden: 'Найди спрятанное по списку', chain: 'Повтори цепочку', sled: 'Санки',
  letters: 'Ледяные буквы', wrong: 'Что не так?', snowman: 'Слепи снеговика', describe: 'Найди по описанию', truefalse: 'Правда или ложь', quest: 'Шифр снеговика' };
const WARM = [null, null, 'listen', 'pairs', 'missing', 'yesno', 'cabinet', 'places'];
const WNAME = { listen: 'Послушай и выбери', pairs: 'Соедини пары', missing: 'Что пропало?', yesno: 'Да или нет', cabinet: 'Что в шкафчике?', places: 'Разложи по местам' };

/* ванная по дням: готовые картинки, каждая — вчерашняя + вещь дня (решение Анны 14.12.2026, media/games/vanna) */
const VAN = { '4-6': ['a1', 'a2', 'a3', 'b4', 'b5', 'b6', 'b7'], '7-9': ['a1', 'a2', 'a3', 'c4', 'c5', 'c6', 'c7'], '10-12': ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'] };
const VBOX = {"a1":{"cup":[21.9,50.2,27.9,58.7],"toothbrush":[28.9,45.2,30.3,59.2],"toothpaste":[20.5,56.6,28.1,61.2]},"a2":{"toothbrush":[23.6,45.4,24.8,58.7],"cup":[25.7,51.0,31.0,57.9],"toothpaste":[25.4,56.0,32.6,59.5],"soap":[5.0,56.7,11.5,61.5]},"a3":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9]},"b4":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"water":[69.1,50.8,72.9,59.6]},"b5":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"water":[69.1,50.8,72.9,59.6],"sponge":[87.9,56.9,93.2,63.1]},"b6":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"water":[69.1,50.8,72.9,59.6],"sponge":[87.9,56.9,93.2,63.1],"comb":[64.6,41.0,71.1,44.4]},"b7":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"water":[69.1,50.8,72.9,59.6],"sponge":[87.9,56.9,93.2,63.1],"comb":[64.6,41.0,71.1,44.4],"shampoo":[64.8,25.6,68.2,35.3]},"c4":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"comb":[62.8,41.1,71.4,44.5]},"c5":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"comb":[62.8,41.1,71.4,44.5],"sponge":[87.8,57.3,93.4,62.8]},"c6":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"comb":[62.8,41.1,71.4,44.5],"sponge":[87.8,57.3,93.4,62.8],"hairbrush":[71.8,40.8,78.9,44.4]},"c7":{"cup":[17.9,53.1,22.4,59.0],"toothbrush":[23.4,45.4,24.8,59.5],"toothpaste":[17.3,57.6,23.5,60.8],"soap":[5.0,56.7,11.5,61.5],"towel":[26.0,40.1,33.1,65.9],"comb":[62.8,41.1,71.4,44.5],"sponge":[87.8,57.3,93.4,62.8],"hairbrush":[71.7,40.8,78.8,44.4],"floss":[79.1,41.0,81.8,47.7]},"d1":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2]},"d2":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2],"floss":[75.4,38.8,79.3,45.7]},"d3":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2],"floss":[75.4,38.8,79.3,45.7],"mouthwash":[74.7,26.4,78.1,35.9]},"d4":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2],"floss":[75.4,38.8,79.3,45.7],"mouthwash":[74.7,26.4,78.1,35.9],"shampoo":[64.6,26.2,67.9,35.8]},"d5":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2],"floss":[75.4,38.8,79.3,45.7],"mouthwash":[74.7,26.4,78.1,35.9],"shampoo":[64.6,26.2,67.9,35.8],"tissues":[62.3,38.5,67.2,45.7]},"d6":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2],"floss":[75.4,38.8,79.3,45.7],"mouthwash":[74.7,26.4,78.1,35.9],"shampoo":[64.6,26.2,67.9,35.8],"tissues":[62.3,38.5,67.2,45.7],"hairbrush":[68.2,41.0,74.2,45.7]},"d7":{"toothbrush":[9.7,48.0,11.8,55.5],"cup":[9.9,54.6,13.3,61.6],"toothpaste":[16.1,55.6,24.3,61.0],"towel":[25.4,41.7,32.7,67.2],"floss":[75.4,38.8,79.3,45.7],"mouthwash":[74.7,26.4,78.1,35.9],"shampoo":[64.6,26.2,67.9,35.8],"tissues":[62.3,38.5,67.2,45.7],"hairbrush":[68.2,41.0,74.2,45.7],"shower_gel":[69.6,26.6,73.1,35.8]}};   // где на картинке ванной лежит каждая вещь, % (x0, y0, x1, y1)
const vanImg = n => n ? 'vanna_' + VAN[ST.age][n - 1] : 'bathroom_empty';
const daysDone = () => { let n = 0; while (n < 7 && DONE()[n + 1]) n++; return n; };
/* места вещей в ванной (bathroom_empty): x, низ вещи (поверхность), высота — в % сцены */
const SLOT = {
  soap: [7.6, 61.5, 7], cup: [26.8, 61.5, 11], toothbrush: [30.4, 61.5, 15], towel: [28, 50.5, 9.5],
  toothpaste: [64.4, 34.6, 8.5], shampoo: [68.4, 34.6, 13], shower_gel: [72.8, 34.6, 12.5], mouthwash: [77.2, 34.6, 11],
  comb: [64.8, 44.3, 8.5], hairbrush: [69, 44.3, 9.5], floss: [73.4, 44.3, 7], tissues: [77.5, 44.3, 7.5],
  sponge: [73, 58.5, 8], water: [82, 58.5, 11],
};

/* ---------- звук: всё одним голосом SpeechKit — слова audio/<слово>.mp3, предложения audio/s_<текст>.mp3 (решение Анны 14.12.2026) ---------- */
const audio = {}, buf = {};
const AFILE = { penguin: 'penguin' };
const src = w => BAUD ? (BAUD[w] || '') : `audio/${AFILE[w] || w}.mp3`;
function load(ws) {
  ws.forEach(w => { if (buf[w]) return; buf[w] = 1;
    fetch(src(w)).then(r => r.arrayBuffer()).then(d => new Promise((ok, no) => ac().decodeAudioData(d, ok, no))).then(b => { buf[w] = b; }).catch(() => { buf[w] = 0; }); });
}
function say(w) {
  const b = buf[w];
  if (b && b !== 1 && AC && AC.state === 'running') { const s = AC.createBufferSource(); s.buffer = b; s.connect(AC.destination); s.start(); return; }
  const a = audio[w] || (audio[w] = new Audio(src(w))); a.currentTime = 0; a.play().catch(() => {});
}
const skey = t => 's_' + t.toLowerCase().replace(/[^a-z]+/g, '_').replace(/^_+|_+$/g, '');
function speak(t) { say(skey(t)); }
['pointerdown', 'touchend', 'click'].forEach(t => document.addEventListener(t, () => { ac(); load([...HYG, ...GOOD, ...BAD]); }, { passive: true }));

/* ---------- состояние прототипа ---------- */
const KEY = 'splat_ch2_proto' + (typeof kidOf === 'function' && kidOf() && kidOf().n ? '_' + kidOf().n : '');   // у каждого ребёнка свой прогресс
let ST = { age: '7-9', read: true, done: {} };
try { ST = Object.assign(ST, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
// сколько сторис уже засчитано (вещей у пингвинёнка) — по возрасту, как и дни; не больше одной за пройденный день
const STORIES = () => (ST.stories || (ST.stories = {}))[ST.age] || 0;
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
const A = () => AGES[ST.age];
const DONE = () => ST.done[ST.age] || (ST.done[ST.age] = {});
// режим показа слова: pic — только картинка и звук (4–6), cap — картинка, звук и подпись, ear — 7–9 «пока не читаю», word — только слово (10–12)
const MODE = () => ST.age === '7-9' ? (ST.read ? 'cap' : 'ear') : A().mode;
const reads = () => ['cap', 'word'].includes(MODE());
const wordsTo = d => A().days.slice(0, d).flat();      // все слова к концу дня d
const collected = () => { const r = []; A().days.forEach((ws, i) => { if (DONE()[i + 1]) r.push(...ws); }); return r; };

/* ---------- общие кусочки ---------- */
function frame(total, onDone) {
  const pr = el('div', 'prog', '<b>❄️</b>'.repeat(total)); let k = 0;
  return { step() { const b = pr.children[k++]; if (b) b.classList.add('on'); if (k === total) later(onDone, 900); return k; } };
}
// карточка со словом: картинка + подпись (в режимах, где ребёнок читает)
function card(w, x, y, s = .7, opt = {}) {
  const cap = opt.cap != null ? opt.cap : reads();
  const c = el('div', 'card' + (opt.cls ? ' ' + opt.cls : ''), (opt.noPic ? '' : `<img src="${U(pic(w))}" alt="">`) + (cap ? `<span class="cap">${TXT(w)}</span>` : ''));
  c.style.left = x + '%'; c.style.top = y + '%'; c.style.scale = s; c.dataset.w = w; return c;
}
// задание: в 4–6 и «пока не читаю» — звук, у читающих — звук и слово, в 10–12 — только слово (звук после ответа)
let askEl = null;
function ask(w, text) {
  if (askEl) askEl.remove();
  const m = ASK_HEAR ? 'ear' : MODE();
  askEl = el('div', 'ask');
  if (m !== 'word') { const b = el('button', 'sayb', '🔊', askEl); b.onclick = e => { e.stopPropagation(); say(w); }; later(() => say(w), 350); }
  if (m === 'cap' || m === 'word') el('b', '', text || TXT(w), askEl);
  if (m === 'pic' || m === 'ear') el('span', '', 'Слушай', askEl);
}
function lamp(word, x = 92, y = 20) {
  const b = el('button', 'lamp', `<img src="${U('bulb')}" alt="">`); b.style.left = x + '%'; b.style.top = y + '%';
  b.onclick = e => { e.stopPropagation(); sfx.ding(); scr.querySelectorAll('.lampw').forEach(q => q.remove()); const t = el('div', 'lampw', TXT(word())); const c = scr.querySelector('.spellcard'); if (c) t.style.left = c.style.left; later(() => t.remove(), 1000); };   // слово видно 1 с (Анна, 14.12.2026)
  return b;
}
function praise(x = 50, y = 50) { sfx.ok(); sparkle(x, y, 12); }
// одна подсказка на экране: новая заменяет прежнюю, а не ложится поверх (Анна, 14.12.2026)
function hint1(t) { scr.querySelectorAll('.hint').forEach(h => h.remove()); return hint(t); }
function topBar(title, back) { el('button', 'tb close', '✕').onclick = back || home; if (title) hint1(title); }
function next(fn) { return () => { clear(); fn(); }; }

/* ---------- карта «7 льдинок до замка», как на сайте (Анна, 14.12.2026): день открывается, когда пройден прошлый ---------- */
const FLOES = [null, [12, 85, 15], [29, 80, 13.5], [44, 74, 12], [55, 67, 10.5], [63, 60, 9.4], [70, 53.5, 8.4], [76, 47, 7.4]];
const ALL = /[?&]all\b/.test(location.search);
// на сайте ребёнку не видны переключатели возраста, «Пропустить» и кнопки проверки; ?dev — включить их (15.12.2026)
let PAGE_BACK = null;
const SITE = typeof siteHome === 'function', DEV = !SITE || /[?&]dev\b/.test(location.search) || !!BIMG;
/* ---------- жизни и календарь (Анна, 14.12 и 17.12.2026, №276 «да»):
   один день челленджа = один календарный день; пропустил день — тает одна жизнь (два подряд — две);
   жизни кончились и снова пропуск — начинаем с 1-го дня: ванная пустеет, вещи пингвинёнка и слова остаются.
   Даты — по часам телефона; для проверки у коллег кнопка «🌙 +1 день» сдвигает «сегодня». ---------- */
const DAYMS = 864e5;
const dayNo = () => Math.floor((Date.now() + (ST.off || 0) * DAYMS - new Date().getTimezoneOffset() * 6e4) / DAYMS);
const DD = () => (ST.dd = ST.dd || {})[ST.age] || (ST.dd[ST.age] = {});
const LIVES = () => { ST.lives = ST.lives || {}; if (ST.lives[ST.age] == null) ST.lives[ST.age] = 3; return ST.lives[ST.age]; };
const lastDone = () => { const n = daysDone(); return n ? DD()[n] : null; };
// следующий день открывается только завтра — кроме «все дни открыты» у коллег
const today_ok = d => d === 1 || ALL || ST.all || !DD()[d - 1] || dayNo() > DD()[d - 1];
const unlocked = d => d === 1 || ALL || ST.all || !!DONE()[d - 1];
function checkLives() {
  if (ALL || ST.all) return null;
  const n = daysDone(), last = lastDone(); if (!n || n >= 7 || last == null) return null;
  const missed = Math.max(0, dayNo() - last - 1); ST.lost = ST.lost || {};
  const fresh = missed - (ST.lost[ST.age] || 0); if (fresh <= 0) return null;
  ST.lost[ST.age] = missed; const L0 = LIVES(); ST.lives[ST.age] = L0 - fresh;
  if (ST.lives[ST.age] < 0) { ST.done[ST.age] = {}; ST.dd[ST.age] = {}; ST.lives[ST.age] = 3; ST.lost[ST.age] = 0; save(); return 'restart'; }
  save(); return fresh;
}
function livesPanel(r) {
  const dim = el('div', 'dim'), p = el('div', 'panel', null, dim);
  if (r === 'restart') { el('h2', '', 'Начинаем заново ❄️', p);
    el('p', '', 'Жизни закончились, и ванная пингвинёнка опустела. Но все слова, которые ты выучил, остались с тобой, и вещи пингвинёнка тоже! Попробуем ещё раз?', p); }
  else { el('h2', '', r > 1 ? `Ой! Ты пропустил ${r} дня 💔` : 'Ой! Ты пропустил день 💔', p);
    const L = LIVES(); el('p', '', (r > 1 ? 'Растаяли две жизни' : 'Одна жизнь растаяла') + ` — ${L ? 'осталось ' + ['', 'одна', 'две', 'три'][L] : 'больше жизней нет, не пропускай!'}. Продолжаем с того же места: почисти зубки и поиграй!`, p); }
  el('button', 'btn pb', r === 'restart' ? 'Начать с 1-го дня ▶' : 'Продолжить ▶', el('div', 'row', null, p)).onclick = () => dim.remove();
}
function tomorrowPanel() {
  const dim = el('div', 'dim'), p = el('div', 'panel', null, dim); dim.onclick = e => { if (e.target === dim) dim.remove(); };
  el('h2', '', 'На сегодня всё! 🌙', p);
  el('p', '', 'Следующая льдинка откроется завтра. Почисти зубки перед сном — и до встречи!', p);
  el('button', 'btn pb', 'Хорошо ▶', el('div', 'row', null, p)).onclick = () => dim.remove();
}
const gamesOf = d => A().games[d - 1].filter(g => !(g === 'letters' && MODE() === 'ear'));
function home() {
  clear(); setBg('map_sea'); askEl = null;
  const t = el('div', 'top');
  if (SITE) el('button', 'tb', '← Домой', t).onclick = siteHome;
  if (SITE) el('div', 'mapttl', '7 дней <span class="plq">здоровой</span> улыбки', t);
  if (DEV) {
  // переключатели для коллег — внизу слева, чтобы верхняя строка помещалась целиком (17.12.2026)
  const dsw = el('div', 'devsw');
  const sw = el('div', 'agesw', null, dsw);
  Object.keys(AGES).forEach(k => { const b = el('button', ST.age === k ? 'on' : '', AGES[k].title, sw); b.onclick = () => { ST.age = k; save(); home(); }; });
  // переключатель режима 7–9: слева «читаю», справа «не читаю» — видно сразу, какой включён (Анна, 14.12.2026)
  if (ST.age === '7-9') { const rs = el('div', 'agesw', null, dsw); rs.title = 'Режим выбирает родитель';
    [[true, '📖 читаю'], [false, '👂 не читаю']].forEach(([v, txt]) => { el('button', ST.read === v ? 'on' : '', txt, rs).onclick = () => { ST.read = v; save(); home(); }; }); }
  }
  const lr = checkLives(), L = LIVES();
  el('div', 'pill', '❤️'.repeat(L) + '🤍'.repeat(3 - L) + ` <small>${['нет жизней', '1 жизнь', '2 жизни', '3 жизни'][L]}</small>`, t);
  // короткие подписи — чтобы верхняя строка помещалась на любом экране (17.12.2026)
  el('button', 'tb', '🛁 Ванная', t).onclick = bathroom;
  el('button', 'tb', '🧣 Комната', t).onclick = room;
  // для проверки прототипа: открыть все дни и начать заново
  if (DEV) { const dev = el('div', 'dev');
  el('button', 'tb', ST.all ? '🔓 все дни открыты' : '🔒 дни по порядку', dev).onclick = () => { ST.all = !ST.all; save(); home(); };
  el('button', 'tb', '↺ Сначала', dev).onclick = () => { ST.done[ST.age] = {}; DD(); ST.dd[ST.age] = {}; LIVES(); ST.lives[ST.age] = 3; (ST.lost = ST.lost || {})[ST.age] = 0; save(); home(); };
  // проверка жизней: «прошли сутки» — завтра откроется следующий день, а без игры два раза подряд тает жизнь
  el('button', 'tb', '🌙 +1 день', dev).onclick = () => { ST.off = (ST.off || 0) + 1; save(); home(); }; }
  // на главной одна кнопка «Играть», остальное — здесь, внутри челленджа (Анна, 17.12.2026)
  if (SITE) { const sb = el('div', 'sidebtns');
    const go = f => () => { PAGE_BACK = home; f(); };   // «← Назад» со страницы возвращает на карту
    el('button', 'tb sun', '🎁 Урок в подарок', sb).onclick = () => openWin('lesson');
    el('button', 'tb', '📒 Тетрадка', sb).onclick = go(() => notebook());
    // продукция SPLAT — в новой вкладке, игра не закрывается (Анна, 22.12.2026)
    el('button', 'tb spl', '<img src="media/lesson/tube.webp" alt="">Продукция SPLAT', sb).onclick = splatShop;
    // конкурс — на самом замке и только когда все 7 дней пройдены (Анна, 17.12.2026)
    if (contestOpen()) { const c = el('button', 'btn sun ready castlebtn', '🏆 Конкурс'); c.style.left = '79%'; c.style.top = '24%'; c.onclick = () => openWin('contest'); } }
  let cur = 0; for (let n = 1; n <= 7; n++) if (DONE()[n]) cur = n;
  let marked = false;
  for (let n = 1; n <= 7; n++) {
    const [x, y, w] = FLOES[n], open = unlocked(n), done = DONE()[n];
    const f = el('div', 'floe' + (done ? ' done' : '') + (open ? '' : ' lock'));
    f.style.left = x + '%'; f.style.top = y + '%'; f.style.width = w + '%';
    f.innerHTML = `<img src="${U(n % 2 ? 'floe1' : 'floe2')}" alt=""><span class="n" style="font-size:calc(var(--u)*${(w / 6.5).toFixed(2)})">${done ? '⭐' : open ? n : '🔒'}</span>`;
    if (open && !done && !marked) { marked = true; f.classList.add('today'); }
    f.onclick = () => {
      if (open && !done && !today_ok(n)) return tomorrowPanel();
      if (open) return dayPanel(n);
      re(f, 'shake'); sfx.no();
      const m = el('div', 'lockmsg', `Сначала пройди день ${n - 1} ❄️`); m.style.left = x + '%'; m.style.top = y - 4 + '%'; later(() => m.remove(), 1800);
    };
  }
  const [px, py, pw] = FLOES[cur || 1];
  sp(cur === 7 ? 'ph_jump' : 'ph_stand', px + pw * .2, py - pw * 1.0, pw * 1.8, 'bob').style.zIndex = 6;
  if (SITE && !ST.onb) later(onboard, 500);
  else if (lr) later(() => livesPanel(lr), 400);
}

/* подсказки при первом входе на карту (Анна, 17.12.2026, №258 «ок»): 6 шагов, кружок на нужном месте
   и облачко с текстом; «Дальше» / «Пропустить». Показываются один раз. */
function onboard() {
  const byText = t => [...scr.querySelectorAll('.tb')].find(b => b.textContent.includes(t));
  const S = [
    [() => scr.querySelector('.floe.today') || scr.querySelector('.floe'), 'Каждый день — новая льдинка. Почисти зубки, отметь галочку и поиграй!'],
    // шаг про жизни (Анна, 18.12.2026: «не хватает пояснения про жизни»)
    [() => scr.querySelector('.lives') || [...scr.querySelectorAll('.pill')].find(p => p.textContent.includes('жизн')), 'Это твои 3 жизни ❤️ Один день — одна льдинка. Пропустил день — тает одна жизнь. Растаяли все и снова пропуск — начинаем с 1-го дня.'],
    [() => byText('Ванная'), 'Здесь ванная пингвинёнка: каждая найденная вещь возвращается на своё место.'],
    [() => byText('Комната'), 'Выложите сторис — и в коробке-сюрпризе будет вещь для пингвинёнка.'],
    [() => null, 'Пройди все 7 дней — и на замке откроется конкурс рисунков 🏆', [79, 30]],
    [() => scr.querySelector('.sidebtns'), 'Тетрадка для печати и индивидуальный урок в подарок — здесь.'],
  ];
  let i = 0;
  const dim = el('div', 'onb'), ring = el('div', 'onbring', null, dim), tip = el('div', 'onbtip', null, dim);
  function show() {
    const [get, text, at] = S[i], t = get(), R = scr.getBoundingClientRect();
    let cx, cy, w, h;
    if (t) { const r = t.getBoundingClientRect(); cx = (r.left + r.width / 2 - R.left) / R.width * 100; cy = (r.top + r.height / 2 - R.top) / R.height * 100; w = r.width / R.width * 100 + 2; h = r.height / R.height * 100 + 3; }
    else { [cx, cy] = at; w = 16; h = 26; }
    Object.assign(ring.style, { left: cx + '%', top: cy + '%', width: w + '%', height: h + '%' });
    tip.innerHTML = `<small>${i + 1} из ${S.length}</small><p>${text}</p>`;
    const row = el('div', 'row', null, tip);
    if (i < S.length - 1) el('button', 'onbskip', 'Пропустить', row).onclick = end;
    el('button', 'btn pb', i < S.length - 1 ? 'Дальше ▶' : 'Поехали! ▶', row).onclick = () => { if (++i < S.length) show(); else end(); };
    // облачко — с той стороны от кружка, где больше места
    tip.style.left = Math.min(70, Math.max(30, cx)) + '%';
    tip.style.top = (cy > 50 ? cy - h / 2 - 2 : cy + h / 2 + 2) + '%';
    tip.style.transform = `translate(-50%,${cy > 50 ? '-100%' : '0'})`;
  }
  function end() { ST.onb = 1; save(); dim.remove(); }
  show();
}

/* ванная пингвинёнка = словарик: найденные вещи на местах, нажал — слово звучит и видно 2 секунды */
function bathroom() {
  const n = daysDone(); clear(); setBg(vanImg(n));
  el('button', 'tb close', '← На карту').onclick = home;
  sp(n === 7 ? 'ph_jump' : 'ph_stand', 50, 70, 26, 'bob');
  hotspots(n);
  el('button', 'tb trkbtn', `📋 Мой трекер ${n}/7`).onclick = () => tracker(n, 0);
  hint1(n ? 'Нажми на вещь — услышишь слово' : 'Ванная пустая — найдём пропавшие вещи!');
}
/* словарик = сама ванная: нажал на вещь на картинке — слово звучит и видно 2 секунды (Анна, 14.12.2026) */
function hotspots(n, glow = []) {
  if (!n) return;
  const bx = VBOX[VAN[ST.age][n - 1]];
  Object.entries(bx).forEach(([w, [x0, y0, x1, y1]]) => {
    const h = el('div', 'hot' + (glow.includes(w) ? ' on' : '')); h.style.cssText += `left:${x0 - .8}%;top:${y0 - 1.2}%;width:${x1 - x0 + 1.6}%;height:${y1 - y0 + 2.4}%`;
    h.onclick = e => { e.stopPropagation(); say(w); re(h, 'on'); scr.querySelectorAll('.tag').forEach(t => t.remove());
      if (reads()) { const t = el('div', 'tag', TXT(w)); t.style.left = (x0 + x1) / 2 + '%'; t.style.top = Math.max(6, y0 - 4) + '%'; later(() => t.remove(), 2000); } };   // 4–6 не читают — без подписи (Анна, 14.12.2026)
  });
}

function dayPanel(d) {
  const dim = el('div', 'dim'); dim.onclick = e => { if (e.target === dim) dim.remove(); };
  const p = el('div', 'panel', null, dim);
  el('button', 'x', '✕', p).onclick = () => dim.remove();
  el('h2', '', `День ${d}`, p);
  el('p', '', 'Почисти зубки — и найдём ещё одну вещь для ванной пингвинёнка!', p);
  // галочку отмечаем перед каждой игрой; без неё «Играть» неактивна (как на сайте, Анна 22.10.2026)
  let ok = false;
  const ch = el('div', 'check', '<span class="box"></span>☀️ Утром почистили зубки', p);
  const row = el('div', 'row', null, p);
  const go = el('button', 'btn pb off', DONE()[d] ? '↻ Ещё раз' : '▶ Играть', row);
  ch.onclick = () => { ok = !ok; ch.classList.toggle('on', ok); ch.querySelector('.box').textContent = ok ? '✔' : ''; go.classList.toggle('off', !ok); go.classList.toggle('ready', ok); if (ok) sfx.ok(); };
  go.onclick = () => { if (!ok) { re(ch, 'shake'); sfx.no(); return; } dim.remove(); startDay(d); };
  if (DONE()[d]) el('p', '', '⭐ Звезда этого дня уже твоя!', p).style.color = '#5c6a8a';
}

// день: рюкзак → разминка → игры дня по очереди (если игр две — обе, решение Анны 14.12.2026) → вещь в ванную
function startDay(d) {
  load(wordsTo(d));
  const steps = [cb => intro(d, cb)];
  // перед каждой разминкой и игрой — окно-заставка и отсчёт 3-2-1 (Анна, 17.12.2026: «это же дети, у них истерика будет»)
  if (WARM[d]) steps.push(cb => gameIntro(WARM[d], () => WARMS[WARM[d]](wordsTo(d), cb)));
  gamesOf(d).forEach(g => steps.push(cb => gameIntro(g, () => GAMES[g](wordsTo(d), A().days[d - 1], cb))));
  // «Пропустить» у каждого шага — только для прототипа, чтобы смотреть игры без прохождения (Анна, 14.12.2026)
  let cur = -1;
  const run = i => { cur = i; clear(); topBar(); if (i >= steps.length) return dayDone(d);
    const go = () => { if (cur === i) run(i + 1); };
    steps[i](go); if (DEV) { const k = el('button', 'tb skip', '⏭ Пропустить'); k.onclick = go; } };
  run(0);
}

/* окно-заставка перед игрой (Анна, 17.12.2026): название, картинка, 1–2 строки, что делать, большая «▶ Играть»;
   окно не озвучивается (Анна, 17.12.2026: «я же просила не озвучивать») — текст читают родители.
   После «Играть» — 3… 2… 1… «Поехали!», и только тогда игра начинается. Второй раз — коротко: название и «Играть». */
/* тексты окна — под каждую игру и под то, как она идёт в этом возрасте (Анна, 17.12.2026: «проверь, чтобы инструкция
   соответствовала игре»). m — режим: pic (4–6) и ear (7–9 не читает) — слово звучит; cap (7–9 читает) — звучит и написано;
   word (10–12) — только написано. В «Лови», «Снежках» и «Санках» слово всегда только звучит — читать на бегу тяжело. */
/* Отсчёт 3-2-1 — только там, где надо быстро реагировать или запоминать (Анна, 17.12.2026); в спокойных играх сразу начинаем */
const CD_GAMES = ['catch', 'moles', 'molesFast', 'sled', 'bubbles', 'cabinet', 'missing'];
const HEAR_GAMES = ['catch', 'moles', 'molesFast', 'sled'];
/* Скорость в играх на быстроту (Анна, 18.12.2026, «Б + 1»): в окне перед игрой три карточки 🐢/🐧/🚀,
   во время игры — плашка в углу с выпадающим списком; смена скорости начинает игру заново с 3-2-1.
   Выбор запоминается (ST.speed), по умолчанию «Средне» = прежняя скорость. */
const SPEED_GAMES = ['catch', 'moles', 'molesFast', 'sled', 'bubbles'];
// множители подобраны на ?lab (Анна, 18.12.2026: «2, 3, 5» — легко ×0,85, средне ×1, сложно ×1,45)
const SPEEDS = [['🐢', 'Легко', 'медленно', .85], ['🐧', 'Средне', 'как обычно', 1], ['🚀', 'Сложно', 'быстро', 1.45]];
const SPD = () => LAB != null ? LAB : SPEEDS[ST.speed != null ? ST.speed : 1][3];
/* Подбор скоростей (Анна, 18.12.2026): ?lab — пять скоростей на каждую игру, сыграть и отметить,
   какая будет «Легко», «Средне», «Сложно». Только для подбора, детям не видно. */
let LAB = null;
const LABV = [.7, .85, 1, 1.2, 1.45];
const LABG = [['catch', '🧺 Лови!'], ['moles', '❄️ Снежки'], ['molesFast', '⏱ Снежки на скорость'], ['sled', '🛷 Санки'], ['bubbles', '🫧 Пузыри']];
let LABT = {}; try { LABT = JSON.parse(localStorage.getItem('splat_lab')) || {}; } catch (e) {}
const LABN = ['', 'Легко', 'Средне', 'Сложно'];
function labHome() {
  clear(); LAB = null; setBg('snow_meadow'); askEl = null;
  const dim = el('div', 'dim labdim'), p = el('div', 'panel lab', null, dim);
  el('h2', '', 'Подбор скорости', p);
  el('p', 'labtip', 'Нажми ▶, чтобы сыграть на этой скорости (3 — как сейчас «Средне»). Нажимай на плашку под ▶, чтобы отметить: Легко → Средне → Сложно. Внизу — готовый текст, его можно скопировать и прислать.', p);
  const ag = el('div', 'agesw labage', null, p);
  ['4-6', '7-9', '10-12'].forEach(a => { const b = el('button', ST.age === a ? 'on' : '', a + ' лет', ag); b.onclick = () => { ST.age = a; save(); labHome(); }; });
  const tb = el('table', 'labt', null, p), hr = el('tr', '', '<th></th>', tb);
  LABV.forEach((v, i) => el('th', '', `${i + 1}<small>×${String(v).replace('.', ',')}</small>`, hr));
  LABG.forEach(([g, name]) => {
    const r = el('tr', '', `<td class="gn">${name}</td>`, tb);
    LABV.forEach((v, i) => { const td = el('td', '', null, r);
      el('button', 'labplay', '▶', td).onclick = () => labPlay(g, v, i + 1, name);
      const k = g + i, t = el('button', 'labtag t' + (LABT[k] || 0), LABN[LABT[k] || 0] || '·', td);
      t.onclick = () => { LABT[k] = ((LABT[k] || 0) + 1) % 4; t.className = 'labtag t' + LABT[k]; t.textContent = LABN[LABT[k]] || '·'; ta.value = OUT(); try { localStorage.setItem('splat_lab', JSON.stringify(LABT)); } catch (e) {} }; });
  });
  const OUT = () => LABG.map(([g, name]) => name.replace(/^\S+ /, '') + ': ' + [1, 2, 3].map(n => { const all = LABV.map((_, j) => j).filter(j => LABT[g + j] === n).map(j => j + 1); return LABN[n].toLowerCase() + ' ' + (all.length ? all.join(' или ') : '?'); }).join(', ')).join('\n');
  const ta = el('textarea', 'labout', null, p); ta.value = OUT(); ta.readOnly = true; ta.rows = 5;
  el('button', 'tb', '📋 Скопировать, чтобы прислать', p).onclick = e => { ta.select(); try { navigator.clipboard.writeText(ta.value); } catch (x) { document.execCommand('copy'); } e.target.textContent = '✓ Скопировано'; };
}
function labPlay(g, v, n, name) {
  clear(); LAB = v; ASK_HEAR = HEAR_GAMES.includes(g);
  countdown(() => {
    GAMES[g](A().days.flat().slice(0, 6), [], () => later(labHome, 400));
    el('div', 'labbadge', `${name} · скорость ${n}`);
    el('button', 'tb labback', '← К выбору скорости').onclick = labHome;
  });
}
function speedChip(restart) {
  const cur = () => SPEEDS[ST.speed != null ? ST.speed : 1];
  const chip = el('button', 'spchip', `<i>${cur()[0]}</i><span>${cur()[1]}</span> ▾`), pop = el('div', 'sppop');
  SPEEDS.forEach((L, k) => { const b = el('button', k === (ST.speed != null ? ST.speed : 1) ? 'on' : '', `<i>${L[0]}</i>${L[1]}`, pop);
    b.onclick = e => { e.stopPropagation(); pop.classList.remove('on'); if (k === (ST.speed != null ? ST.speed : 1)) return; ST.speed = k; save(); restart(); }; });
  el('small', '', 'Выберешь — игра начнётся заново: 3… 2… 1…', pop);
  [chip, pop].forEach(x => x.onpointerdown = x.onpointermove = e => e.stopPropagation());   // нажатие на плашку не двигает пингвинёнка
  chip.onclick = e => { e.stopPropagation(); pop.classList.toggle('on'); };
}
let ASK_HEAR = false;
const SPK = 'Не расслышал — нажми 🔊.';
const INTRO = {
  listen: ['🔊', 'Послушай и выбери', m => m === 'word' ? 'Прочитай слово и нажми на эту вещь.' : 'Послушай слово и нажми на эту вещь. ' + SPK],
  pairs: ['🧩', 'Найди пары', m => ['cap', 'word'].includes(m) ? 'Нажми на картинку слева, потом на её слово справа.' : 'Нажми на картинку слева, потом на её тень справа.'],
  missing: ['🙈', 'Что пропало?', m => 'Запомни вещи и нажми «Готово». Пингвинёнок закроет глаза, и одна вещь пропадёт. Назови её и нажми на ' + (m === 'word' ? 'её слово' : 'неё') + ' внизу.'],
  yesno: ['✔️', 'Правда или нет?', m => m === 'word' ? 'Подходит ли слово к картинке? Да — нажми ✔, нет — ✖.' : 'Послушай слово. Подходит к картинке — нажми ✔, нет — ✖. ' + SPK],
  cabinet: ['🚪', 'Что в шкафчике?', m => 'Шкафчик откроется на пару секунд — запомни, что в нём. Потом выбери эту вещь внизу. Не успел — нажми на шкафчик, он откроется ещё раз.'],
  places: ['🛁', 'Поставь на место', m => m === 'word' ? 'Прочитай слово внизу и нажми на место этой вещи в ванной.' : 'Послушай слово и нажми на место этой вещи в ванной. ' + SPK],
  catch: ['🧺', 'Лови!', m => 'Послушай, что назовут, и води пальцем — пингвинёнок поймает эту вещь. Снежки и другие вещи пропускай. ' + SPK],
  moles: ['❄️', 'Снежки', m => 'Послушай, что назовут. Когда эта вещь выглянет из сугроба — нажми на неё, и пингвинёнок кинет снежок. ' + SPK],
  molesFast: ['❄️', 'Снежки на скорость', m => 'Послушай, что назовут. Когда эта вещь выглянет — скорее нажми на неё! Считаем время. ' + SPK],
  diff: ['🔍', 'Найди отличия', m => 'Найди 5 отличий. Нажми на отличие сначала на левой картинке, потом на правой. Не можешь найти — нажми на лампочку.'],
  puzzle: ['🧩', 'Собери пазл', m => 'Нажми на два кусочка — они поменяются местами. Собери картинку целиком.'],
  hidden: ['🔎', 'Найди спрятанное', m => m === 'ear' ? 'Справа — вещи, которые спрятались. Найди каждую на картинке и нажми на неё. Не можешь найти — нажми на лампочку.' : 'Справа — список слов. Найди эти вещи на картинке и нажми на них. Не можешь найти — нажми на лампочку.'],
  chain: ['🔗', 'Повтори цепочку', m => 'Нажми «▶ Слушать» и запомни, что назовут. Потом нажми вещи в том же порядке. Ошибся — цепочка прозвучит ещё раз.'],
  sled: ['🛷', 'Санки', m => 'Послушай, что назовут, и собирай эту вещь. Всё остальное перепрыгивай — нажми на экран. ' + SPK],
  letters: ['🧊', 'Ледяные буквы', m => 'Посмотри на картинку и собери слово из букв — первая уже стоит. Послушать слово — 🔊, забыл, как пишется, — лампочка.'],
  snowman: ['⛄', 'Слепи снеговика', m => 'Посмотри на картинку и собери слово из букв — первая уже стоит. Каждое слово — новая часть снеговика. Забыл, как пишется, — нажми на лампочку.'],
  wrong: ['🏠', 'Что не так?', m => 'В доме всё перепуталось! Найди 8 вещей не на своём месте и нажми на них. Не можешь найти — нажми на лампочку.'],
  truefalse: ['✔️', 'True or false?', m => 'Подходит ли слово к картинке? Подходит — нажми True, нет — False.'],
  quest: ['🗝️', 'Шифр снеговика', m => 'Каждой букве — свой значок, ключ внизу. Расшифруй слово, нажми на его картинку и получи ключик. С 4 ключиками открой двери — за одной следы снеговика!'],
  teeth: ['🦷', 'Полезное для зубок', m => 'Дай пингвинёнку только то, что полезно для зубок. Вредное не давай!'],
  cubes: ['🎲', 'Найди пары', m => 'Открывай кубики по два и находи одинаковые картинки. Слушай и повторяй слово.'],
  shadows: ['👤', 'Найди тень', m => 'Перетащи каждую вещь на её тень. Слушай и повторяй слово.'],
  drifts: ['❄️', 'Сугробы', m => 'Нажми на сугроб — что в нём спряталось? Назови вещь и слушай, как она звучит.'],
  torch: ['🔦', 'Фонарик', m => 'Стало темно! Послушай слово, води фонариком и нажми на эту вещь. ' + SPK],
  bubbles: ['🫧', 'Пузыри', m => 'Послушай слово и лопни пузырь с этой вещью. ' + SPK],
};
// окно показывается каждый раз (Анна, 17.12.2026: «инструкция должна быть всегда»)
function gameIntro(key, start) {
  const I = INTRO[key]; if (!I) return start();
  const [emo, title, txt] = I, text = txt(HEAR_GAMES.includes(key) ? 'ear' : MODE());
  const dim = el('div', 'dim gi'), p = el('div', 'panel gip', null, dim);
  el('div', 'gipic', `<span>${emo}</span>`, p);
  el('h2', '', title, p);
  el('p', 'gitext', text, p);
  const fast = SPEED_GAMES.includes(key);
  if (fast) { const cs = el('div', 'spcards', null, p);
    SPEEDS.forEach((L, k) => { const b = el('button', k === (ST.speed != null ? ST.speed : 1) ? 'on' : '', `<i>${L[0]}</i>${L[1]}<small>${L[2]}</small>`, cs);
      b.onclick = () => { ST.speed = k; save(); sfx.pop(); cs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }; });
    el('p', 'spnote', 'Скорость можно поменять и в игре — кнопка справа вверху ↗', p); }
  const go = () => { ASK_HEAR = HEAR_GAMES.includes(key); start(); if (fast) speedChip(() => { clear(); countdown(go); }); };
  el('button', 'btn pb big', '▶ Играть', el('div', 'row', null, p)).onclick = () => {
    dim.remove(); if (CD_GAMES.includes(key)) countdown(go); else go(); };
}
/* 3… 2… 1… «Поехали!» на плотном фоне; на «Поехали!» игра уже рисуется под ним, и фон плавно растворяется —
   без резкого скачка картинки (Анна, 17.12.2026) */
/* отсчёт 3-2-1 — три вида на выбор (Анна, 17.12.2026: «раньше была более приятная картинка»), ?cd=a|b|c:
   a — как раньше: лёгкая синяя дымка поверх окна, белые цифры; b — морозное стекло со снежинками, цифры в белом круге;
   c — розово-жёлтый: цифры в жёлтом кружке. Во всех: на «Поехали!» экран мягко заливается светом, под ним
   рисуется игра, и свет растворяется — без резкого скачка. */
const CDV = 'a';
function countdown(start) {
  const c = el('div', 'cdown cd' + CDV); const n = ['3', '2', '1', 'Поехали!']; let i = 0;
  if (CDV === 'b') for (let k = 0; k < 14; k++) { const f = el('i', 'cdflake', '❄', c); f.style.left = Math.random() * 100 + '%'; f.style.animationDelay = -Math.random() * 3 + 's'; }
  const tick = () => {
    c.querySelectorAll('b').forEach(x => x.remove());
    const d = el('b', i === n.length - 1 ? 'go' : '', n[i], c); re(d, 'pop'); sfx.pop();
    if (++i < n.length) return later(tick, 700);
    later(() => { c.classList.add('veil');
      later(() => { start(); scr.appendChild(c); c.querySelectorAll('b,.cdflake').forEach(x => x.remove()); c.classList.add('out'); later(() => c.remove(), 550); }, 260); }, 420);
  };
  tick();
}

function dayDone(d) {
  clear(); if (!DONE()[d]) { DD()[d] = dayNo(); (ST.lost = ST.lost || {})[ST.age] = 0; } DONE()[d] = true; save(); if (typeof ping === 'function') ping();
  setBg(vanImg(d - 1));            // вчерашняя ванная…
  const pen = sp('ph_jump', 50, 70, 26, 'bob');
  const NWd = A().days[d - 1];
  // …найденные сегодня вещи по очереди: появляется один раз крупно со словом, летит на своё место в ванной,
  // там искорки; когда все на местах — фон тихо сменяется на сегодняшний, вещи светятся (Анна, 14.12.2026: без белой вспышки и рывков)
  const BX = VBOX[VAN[ST.age][d - 1]] || {}, flying = [];
  NWd.forEach((w, k) => {
    const i = sp(pic(w), 50, 30, 22); i.style.zIndex = 30; i.style.opacity = 0; flying.push(i);
    later(() => {
      i.style.opacity = 1; re(i, 'pop'); say(w);
      if (reads()) { const t = el('div', 'tag', TXT(w)); t.style.left = '50%'; t.style.top = '46%'; later(() => t.remove(), 1100); }
      const bx = BX[w]; if (!bx) return;
      const [x0, y0, x1, y1] = bx, tx = (x0 + x1) / 2, ty = (y0 + y1) / 2, th = y1 - y0;
      later(() => { i.classList.remove('pop'); i.style.transition = 'left .8s cubic-bezier(.4,0,.3,1),top .8s cubic-bezier(.3,-.3,.4,1),height .8s ease-in-out';
        i.style.left = tx + '%'; i.style.top = ty + '%'; i.style.height = th + '%';
        later(() => { sfx.pop(); sparkle(tx, ty, 12, '✨'); }, 820); }, 1300);
    }, 400 + k * 2300);
  });
  const swapAt = 400 + (NWd.length - 1) * 2300 + 2300;
  later(() => {   // фон: сегодняшняя ванная проступает поверх вчерашней за 0,3 с
    const nb = el('img', 'bgx'); scr.prepend(nb); nb.src = U(vanImg(d));
    const go = () => { requestAnimationFrame(() => nb.classList.add('on'));
      later(() => { setBg(vanImg(d)); nb.remove(); flying.forEach(f => f.remove()); sfx.magic(); hotspots(d, NWd);
        NWd.forEach(w => { const bx = BX[w]; if (bx) sparkle((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2, 8, '⭐'); }); }, 350); };
    nb.complete ? go() : nb.addEventListener('load', go, { once: true });
  }, swapAt);
  const last = swapAt + 2600;
  later(() => tracker(d, d, panel), last);   // трекер выезжает, на сегодняшний день ставится печать (Анна, 15.12.2026)
  function panel() {
    // запасной выход: если окно закроют, на экране остаётся «На карту» (17.12.2026)
    if (!scr.querySelector('.close')) el('button', 'tb close', '← На карту').onclick = home;
    sfx.win(); confetti();
    const dim = el('div', 'dim'); const p = el('div', 'panel', null, dim);
    el('h2', '', d === 7 ? 'Ванная собрана! 🎉' : 'Молодец! 🎉', p);
    el('div', 'bigstar', '⭐', p);
    el('p', '', d === 7 ? 'Пингвинёнок чистит зубки в своей ванной. Теперь тебя ждёт конкурс рисунков! 🎨' : `Вещь «${A().days[d - 1].map(TXT).join(', ')}» вернулась в ванную пингвинёнка`, p);
    el('div', 'moon', '🌙 Не забудь почистить зубки вечером!', p);
    // Day 1 vs Day 7 — видео остаётся у мамы в телефоне, платформа только подсказывает (Анна, 17.12.2026)
    if (d === 1) el('p', 'vidtip', '📱 Для родителей: снимите на телефон, как ребёнок называет первое слово, и сохраните видео. На седьмой день снимем второе — будет «было / стало».', p);
    if (d === 7) el('p', 'vidtip', '📱 Для родителей: снимите, как ребёнок идёт в свою ванную, показывает на настоящие вещи и называет их по-английски. Выложите в сторис рядом с видео первого дня!', p);
    const row = el('div', 'row', null, p);
    el('button', 'btn pb blue', '🛁 В ванную', row).onclick = bathroom;
    el('button', 'btn pb blue', '📸 Сторис-сюрприз', row).onclick = () => { dim.remove(); storyAsk(room, panel); };
    // после 7-го дня ясно, куда дальше: главная кнопка — конкурс (Анна, 17.12.2026: «не понимаю, куда нажимать»)
    if (d === 7 && SITE) { el('button', 'btn pb blue', 'На карту', row).onclick = home; el('button', 'btn pb sun ready', '🏆 К конкурсу ▶', row).onclick = () => openWin('contest'); }
    else el('button', 'btn pb', 'На карту ▶', row).onclick = home;
    if (d === 7) { pen.src = U('ph_brush'); }
  }
}

/* комната пингвинёнка с гардеробом (Анна, 16.12.2026): за каждый день — одна вещь из коробки-сюрприза.
   Вещи надеваются цепочкой: картинка дня N = пингвинёнок во всех вещах 1…N (garderob/pN.webp), без склеек. */
const CLOTHES = [['🦺', 'Курточка'], ['🧣', 'Шарф'], ['🧤', 'Варежки'], ['⛸️', 'Коньки'], ['🎧', 'Наушники'], ['🤓', 'Очки-звёздочки'], ['☕', 'Какао с зефирками']];
function room() {
  const n = STORIES(); clear(); setBg('garderob_room_closed');
  // шкаф закрыт; нажал — открывается (Анна, 17.12.2026)
  const wd = el('div', 'hot wdhot'); wd.style.cssText += 'left:72%;top:20%;width:23%;height:58%';
  wd.onclick = () => { wd.remove(); sfx.magic(); const nb = el('img', 'bgx'); scr.prepend(nb); nb.src = U('garderob_room_open');
    nb.onload = () => requestAnimationFrame(() => nb.classList.add('on')); };
  el('button', 'tb close', '← На карту').onclick = home;
  const pen = sp('garderob_p' + n, 50, 52, 64, 'bob'); pen.style.zIndex = 5;
  const sh = el('div', 'wardrobe');
  CLOTHES.forEach(([e, t], k) => {
    const c = el('div', 'wcell' + (k < n ? ' got' : ''), k < n ? e : '🔒', sh);
    c.title = k < n ? t : 'Сторис ' + (k + 1);
    if (k >= n) el('small', '', '📸 ' + (k + 1), c);
  });
  if (n < 7) el('button', 'tb sun storybtn', '📸 Сторис-сюрприз').onclick = () => storyAsk(room);
  // для коллег — открыть следующую коробку сразу, без окна (Анна, 17.12.2026)
  if (n < 7 && (DEV || ALL)) el('button', 'tb blue devget', '🎁 Получить (для коллег)').onclick = () => giftBox(n + 1, () => { ST.stories[ST.age] = n + 1; save(); room(); });
  hint1(n ? 'Пингвинёнок надел всё, что ты для него получил!' : 'Выложи сторис — и в коробке-сюрпризе будет вещь для пингвинёнка');
}
/* вещи — за сторис (Анна, 17.12.2026): проверить сторис сайт не может, поэтому верим на слово.
   Одна вещь за один пройденный день, чтобы за вечер не «выложить» все семь. */
function storyAsk(back, cancel) {
  // закрыли окно, не открыв коробку, — возвращаемся туда, откуда пришли, иначе экран остаётся без кнопок (17.12.2026)
  const n = STORIES(), dim = el('div', 'dim'), shut = () => { dim.remove(); (cancel || back)(); };
  dim.onclick = e => { if (e.target === dim) shut(); };
  const p = el('div', 'panel', null, dim);
  el('button', 'x', '✕', p).onclick = shut;
  if (n >= 7) { el('h2', '', 'Все вещи собраны! 🎉', p); el('p', '', 'Пингвинёнок одет с головы до лап.', p); return; }
  // у коллег все дни открыты — сторис тоже без ограничения (Анна, 17.12.2026)
  if (n >= (DEV || ALL ? 7 : daysDone())) {
    el('h2', '', 'Сначала пройди день ❄️', p);
    el('p', '', 'Одна сторис — одна вещь за каждый пройденный день. Пройди следующий день — и снова выкладывай!', p);
    el('button', 'btn pb', 'На карту ▶', el('div', 'row', null, p)).onclick = () => { dim.remove(); home(); };
    return;
  }
  // сторис по хештегу (Анна, 17.12.2026): мама выкладывает сторис с #wowsplat, SMM отвечает в директ и просит
  // почту регистрации, подарок выдаётся не сразу — до выдачи ребёнок видит «Ждём ⏳». Кодовые слова больше не нужны.
  // Выдачу по почте делает сервисная страница SMM (пока не делаем — Анна, 17.12.2026). Для коллег — «Получить» сразу.
  const open = () => { dim.remove(); if (ST.wait) delete ST.wait[ST.age]; giftBox(n + 1, () => { ST.stories[ST.age] = n + 1; save(); back(); }); };
  el('h2', '', 'Сторис — <span class="plq">сюрприз</span> для пингвинёнка', p);
  // для коллег «Получить» — первым, сразу видно (Анна, 17.12.2026: «нету кнопочки Получить»)
  if (DEV || ALL) { const d = el('div', 'devnote', '👀 Для коллег: ждать ответа не нужно — ', p);
    el('button', 'btn pb blue', '🎁 Получить', d).onclick = open; }
  // шаги короче и понятнее (Анна, 17.12.2026: «непонятные инструкции»)
  el('ol', 'storysteps', `<li>Сфотографируйте, как ребёнок чистит зубы, или возьмите нашу картинку.</li><li>Выложите сторис с <span class="hashtag">${STORY_HASHTAG}</span> и отметьте ${STORY_TAGS}.</li><li>Мы напишем вам в директ — и подарок появится в комнате пингвинёнка.</li>`, p);
  const waiting = ST.wait && ST.wait[ST.age] === n + 1;
  if (waiting) el('p', 'hand waitnote', 'ждём ответа в директе ⏳', p);
  const row = el('div', 'row', null, p);
  el('button', 'btn pb blue', 'Позже', row).onclick = shut;
  el('button', 'btn pb', '🖼 Наша картинка', row).onclick = () => storyCard(n + 1);
  if (!waiting) el('button', 'btn pb sun', '✅ Выложили', el('div', 'row', null, p)).onclick = () => {
    ST.wait = ST.wait || {}; ST.wait[ST.age] = n + 1; save(); toast('Ждём ответа в директе ⏳'); dim.remove(); back(); };
  // для коллег окно такое же, как у детей, плюс пояснение и «Получить» без ожидания (Анна, 17.12.2026)
}
/* коробка-сюрприз после дня: три коробки, ребёнок выбирает любую — в ней следующая вещь, она надевается на пингвинёнка */
/* готовая сторис (Анна, 17.12.2026): картинка 1080×1920 — «DAY d OF 7», ванная этого дня, слова дня,
   логотипы и строка «пройди челлендж бесплатно». Мама сохраняет и выкладывает, ничего не придумывая.
   Ники для отметки пока заглушка (Анна, 17.12.2026: «пока оставь с заглушкой»). */
const STORY_TAGS = '@wowspeak_online · @splat_global';
const STORY_HASHTAG = '#wowsplat';
// всплывающая подсказка: в сборке её не было (toast жил только в site_base), кнопка «🔒 Конкурс» молчала (17.12.2026)
function toast(t) { const e = el('div', 'toast', t); setTimeout(() => e.remove(), 2200); }
const CURATOR = '@wowspeak_curator (контакт — заглушка)';
// кодовое слово для каждой сторис по порядку (сторис 1 → курточка …); куратор присылает его после проверки
const STORY_CODES = ['SNOWFLAKE', 'ICEBERG', 'IGLOO', 'SNOWBALL', 'BLIZZARD', 'ICICLE', 'COCOA'];
function storyCard(d) {
  d = Math.max(1, Math.min(7, d || daysDone() || 1));
  const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), words = A().days[d - 1] || [];
  const srcs = { bath: U(vanImg(d)), pen: U('garderob_p' + STORIES()), sk: 'brand/splat_kids_logo.png', ws: 'brand/wowspeak_logo.png' };
  words.forEach(w => srcs['w_' + w] = U(pic(w)));
  const imgs = {}, keys = Object.keys(srcs);
  Promise.all(keys.map(k => new Promise(ok => { const i = new Image(); i.onload = () => { imgs[k] = i; ok(); }; i.onerror = ok; i.src = srcs[k]; })))
  .then(() => document.fonts.ready).then(() => {
    const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
    const fit = (im, x, y, w, h) => { if (!im) return; const k = Math.min(w / im.width, h / im.height); g.drawImage(im, x + (w - im.width * k) / 2, y + (h - im.height * k) / 2, im.width * k, im.height * k); };
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#9fd8ff'); bg.addColorStop(1, '#e8f6ff'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { g.globalAlpha = .5; g.beginPath(); g.arc((i * 397) % W, (i * 811) % H, 4 + i % 7, 0, 7); g.fill(); } g.globalAlpha = 1;
    // логотипы
    g.fillStyle = '#fff'; rr(150, 60, 780, 170, 85); g.fill();
    fit(imgs.sk, 200, 80, 150, 130); g.fillStyle = '#2d3a5c'; g.font = '900 64px Nunito'; g.textAlign = 'center'; g.fillText('×', 430, 170); fit(imgs.ws, 500, 80, 390, 130);
    // день
    g.fillStyle = '#2d3a5c'; g.font = '700 120px Fredoka'; g.fillText(`DAY ${d} OF 7`, W / 2, 380);
    g.font = '800 48px Nunito'; g.fillStyle = '#1c7ed6'; g.fillText('7 дней здоровой улыбки', W / 2, 450);
    // ванная и пингвинёнок
    g.save(); rr(60, 500, 960, 540, 48); g.clip(); fit(imgs.bath, 60, 500, 960, 540); g.restore();
    g.lineWidth = 12; g.strokeStyle = '#fff'; rr(60, 500, 960, 540, 48); g.stroke();
    fit(imgs.pen, 690, 760, 360, 480);
    // слова дня
    g.fillStyle = '#fff'; rr(60, 1100, 960, 430, 48); g.fill();
    g.fillStyle = '#2d3a5c'; g.font = '700 52px Fredoka'; g.fillText(words.length > 1 ? 'Today I learned:' : 'Today I learned the word:', W / 2, 1180);
    const n = words.length || 1, cw = 900 / n;
    words.forEach((w, i) => { const x = 90 + cw * i; fit(imgs['w_' + w], x + 10, 1210, cw - 20, n > 2 ? 170 : 210);
      g.fillStyle = '#1c7ed6'; let fs = n > 2 ? 56 : 72; do { g.font = `700 ${fs}px Fredoka`; fs -= 2; } while (g.measureText(TXT(w)).width > cw - 24 && fs > 24); g.fillText(TXT(w), x + cw / 2, 1490); });
    // призыв
    g.fillStyle = '#ffd43b'; rr(60, 1580, 960, 260, 48); g.fill();
    g.fillStyle = '#2d3a5c'; g.font = '900 58px Nunito'; g.fillText('Пройди челлендж бесплатно!', W / 2, 1665);
    g.font = '600 44px Nunito'; g.fillText('classroom.wowteach.ru/splat', W / 2, 1735); g.fillText(STORY_HASHTAG + '  ' + STORY_TAGS, W / 2, 1800);
    c.toBlob(blob => {
      const url = URL.createObjectURL(blob), name = `splat_day${d}.png`;
      const dim = el('div', 'dim'), p = el('div', 'panel storyp', null, dim);
      el('button', 'x', '✕', p).onclick = () => dim.remove();
      el('h2', '', 'Картинка для сторис 📸', p);
      const im = el('img', 'storyimg', null, p); im.src = url;
      const row = el('div', 'row', null, p);
      const file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] }))
        el('button', 'btn pb', '📤 Поделиться', row).onclick = () => navigator.share({ files: [file] }).catch(() => {});
      const a = el('a', 'btn pb blue', '⬇ Сохранить', row); a.href = url; a.download = name;
    }, 'image/png');
  });
}
function giftBox(d, next) {
  const dim = el('div', 'dim'), p = el('div', 'panel boxp', null, dim);
  el('h2', '', 'Сюрприз для пингвинёнка! 🎁', p);
  // одна коробка: вещи идут цепочкой, выбор из трёх был бы ненастоящим (Анна, 17.12.2026)
  el('p', '', 'Нажми на коробку!', p);
  const row = el('div', 'boxes', null, p);
  let opened = false;
  ['#ff6b6b'].forEach(col => {
    const b = el('button', 'gbox', '🎁', row); b.style.background = col;
    b.onclick = () => {
      if (opened) return; opened = true; sfx.magic(); re(b, 'hop');
      row.querySelectorAll('.gbox').forEach(o => { if (o !== b) o.classList.add('dimmed'); });
      const [e, t] = CLOTHES[d - 1];
      later(() => { b.textContent = e; b.classList.add('open'); sparkle(50, 45, 12, '✨'); }, 450);
      later(() => {
        p.innerHTML = '';
        el('h2', '', t + '! ✨', p);
        const st = el('div', 'dress', null, p);
        const a = el('img', '', null, st); a.src = U('garderob_p' + (d - 1));
        const z = el('img', 'nw', null, st); z.src = U('garderob_p' + d);
        later(() => { z.classList.add('on'); sfx.pop(); }, 500);
        el('p', '', 'Пингвинёнок надел обновку. Все вещи — в его комнате 🧸', p);
        el('button', 'btn pb', 'Дальше ▶', el('div', 'row', null, p)).onclick = () => { dim.remove(); next(); };
      }, 1700);
    };
  });
}

/* трекер «7 дней здоровой улыбки» живёт в ванной (Анна, 15.12.2026): после дня выезжает карточка,
   штамп опускается на сегодняшний кружок — «хоп» — и остаётся оттиск. В ванной — кнопка «Мой трекер». */
function tracker(n, today, onClose) {
  const dim = el('div', 'dim trkdim'), card = el('div', 'trk', null, dim);
  el('h2', '', '7 дней здоровой улыбки', card);
  const row = el('div', 'trow', null, card), cells = [];
  for (let k = 1; k <= 7; k++) {
    const c = el('div', 'tday' + (k === today ? ' now' : ''), null, row);
    const o = el('div', 'tc', null, c); cells.push(o);
    el('b', '', (k === 7 ? '🏆 ' : '') + 'DAY ' + k, c);
    if (k <= n && k !== today) print(o, false);
  }
  const close = () => { dim.remove(); onClose && onClose(); };
  function print(o, anim) {
    const i = el('img', 'tprint', null, o); i.src = U('stamp_print'); i.style.rotate = (Math.random() * 30 - 18).toFixed(0) + 'deg';
    if (anim) i.animate([{ transform: 'scale(1.35)', opacity: 0 }, { transform: 'scale(.95)', opacity: 1, offset: .6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 380, easing: 'ease-out' });
  }
  function finish() {
    const br = el('div', 'row', null, card);
    if (n >= 7) {
      card.classList.add('full'); sfx.win(); confetti(); sparkle(50, 50, 24, '⭐');
      el('button', 'btn pb sun', '🏆 К конкурсу', br).onclick = () => (SITE ? openWin('contest') : toast('Здесь на сайте откроется страница конкурса'));
    }
    el('button', 'btn pb', today ? 'Дальше ▶' : 'Закрыть', br).onclick = close;
  }
  if (!today) return finish();
  const o = cells[today - 1];
  later(() => {   // штамп опускается, сжимается при ударе, оттиск, штамп уходит вверх
    const t = el('img', 'ttool', null, o); t.src = U('stamp_tool');
    t.animate([{ transform: 'translate(-50%,-160%) rotate(-8deg)', opacity: 0 }, { transform: 'translate(-50%,-130%) rotate(-8deg)', opacity: 1, offset: .35 },
      { transform: 'translate(-50%,-62%) scaleY(1)', offset: .78 }, { transform: 'translate(-50%,-58%) scaleY(.86)', offset: .86 }, { transform: 'translate(-50%,-62%) scaleY(1)' }],
      { duration: 900, easing: 'ease-in', fill: 'forwards' });
    later(() => { noise(0, .12, .35, 200); tone(90, 0, .18, 'sine', .3, 50); print(o, true); o.parentNode.classList.remove('now'); re(o, 'thud');
      const r = o.getBoundingClientRect(), st = stage.getBoundingClientRect();
      sparkle((r.left + r.width / 2 - st.left) / st.width * 100, (r.top + r.height / 2 - st.top) / st.height * 100, 10, '⭐'); }, 790);
    later(() => t.animate([{ transform: 'translate(-50%,-62%)', opacity: 1 }, { transform: 'translate(-50%,-190%) rotate(6deg)', opacity: 0 }], { duration: 500, easing: 'ease-in', fill: 'forwards' }), 1150);
    later(finish, 1700);
  }, 700);
}

/* ---------- рюкзак: из него выпрыгивают новые слова ---------- */
function intro(d, done) {
  setBg('snow_meadow');
  const ws = A().days[d - 1];
  sp('p_wave', 13, 60, 46, 'bob');
  const bag = sp('backpack', 52, 80, 26, 'click');
  let h = hint1(d === 1 ? 'Нажми на рюкзак: что пропало из ванной пингвинёнка?' : 'Нажми на рюкзак: какая вещь нашлась сегодня?');
  const xs = ws.length === 1 ? [50] : ws.map((_, i) => 50 + (i - (ws.length - 1) / 2) * 18);
  let i = 0, busy = false;
  bag.onclick = () => {
    if (busy || i >= ws.length) return; busy = true; re(bag, 'hop'); sfx.pop();
    const w = ws[i], x = xs[i]; i++;
    const c = card(w, 52, 76, .3); c.style.opacity = 0; c.onclick = () => { say(w); re(c, 'hop'); };
    if (MODE() === 'word' || MODE() === 'cap') c.querySelector('.cap') || el('span', 'cap', TXT(w), c);
    requestAnimationFrame(() => requestAnimationFrame(() => { c.style.left = x + '%'; c.style.top = '34%'; c.style.scale = ws.length > 3 ? .7 : .85; c.style.opacity = 1; }));
    later(() => {
      say(w); busy = false;
      if (i === ws.length) { h.remove(); h = hint1('Нажимай на картинки, слушай и повторяй'); bag.classList.remove('click'); btn('Дальше ▶', 87, 91, 'sun ready', done); }   // «Дальше» — в правом нижнем углу, не на рюкзаке (Анна, 17.12.2026)
    }, 650);
  };
}

/* =================== разминки (на все слова, что уже есть) =================== */
const WARMS = {
  // Послушай и выбери: 4 раза по 3 картинки
  listen(W, done) {
    setBg('snow_meadow');
    const fr = frame(4, done); let r = 0;
    function round() {
      scr.querySelectorAll('.card').forEach(c => c.remove());
      const opts = shuffle(W).slice(0, 3), t = pick(opts); ask(t);
      opts.forEach((w, i) => { const c = card(w, 28 + i * 22, 60, .8, { cap: false }); c.onclick = () => {
        if (w !== t) { sfx.no(); re(c, 'shake'); return; }
        praise(28 + i * 22, 55); fr.step(); if (++r < 4) later(round, 1100); }; });   // без повтора слова (Анна, 14.12.2026)
    }
    round();
  },
  // Соедини пары: картинка ↔ слово (кто читает) или картинка ↔ тень (4–6 и «пока не читаю»)
  pairs(W, done) {
    setBg('snow_meadow');
    const ws = shuffle(W).slice(0, 4), fr = frame(4, done); let sel = null;
    const R = shuffle(ws);
    ws.forEach((w, i) => {
      const c = card(w, 30, 22 + i * 19, .5, { cap: false }); c.onclick = () => { if (c._ok) return; scr.querySelectorAll('.card.sel').forEach(x => x.classList.remove('sel')); sel = c; c.classList.add('sel'); say(w); };
      const w2 = R[i]; const r = reads() ? card(w2, 70, 22 + i * 19, .5, { noPic: true, cap: true, cls: 'wordonly' }) : card(w2, 70, 22 + i * 19, .5, { cap: false, cls: 'shadowc' });
      r.onclick = () => {
        if (!sel || r._ok) return;
        if (sel.dataset.w !== w2) { sfx.no(); re(r, 'shake'); return; }
        sel._ok = r._ok = true; sel.classList.remove('sel'); sel.classList.add('ok'); r.classList.add('ok'); r.classList.remove('shadowc'); praise(70, 22 + i * 19); say(w2); sel = null; fr.step();
      };
    });
  },
  // Чего не стало?: 4 вещи, пингвинёнок закрывает глаза, одна пропадает
  missing(W, done) {
    setBg('snow_meadow');
    const fr = frame(2, done); let r = 0;
    function round() {
      scr.querySelectorAll('.card,.sp.tmp,.btn').forEach(c => c.remove());
      const ws = shuffle(W).slice(0, 4), gone = pick(ws);
      const cs = ws.map((w, i) => card(w, 20 + i * 20, 45, .65, { cap: false }));
      btn('Готово, запомнил! ▶', 50, 85, 'sun ready', () => {
        scr.querySelectorAll('.btn').forEach(b => b.remove());
        const pen = sp('pn_hide', 50, 50, 50, 'pop tmp'); pen.style.zIndex = 30; sfx.snow();
        later(() => {
          pen.remove(); cs[ws.indexOf(gone)].style.opacity = 0; hint1('Что пропало? Назови, потом проверь');
          const opts = shuffle([gone, ...shuffle(W.filter(w => !ws.includes(w) || w !== gone)).filter(w => w !== gone).slice(0, 2)]);
          opts.forEach((w, i) => { const c = card(w, 30 + i * 20, 82, .45, { cap: MODE() === 'word', noPic: MODE() === 'word', cls: MODE() === 'word' ? 'wordonly' : '' }); c.onclick = () => {
            if (w !== gone) { sfx.no(); re(c, 'shake'); return; }
            const g = cs[ws.indexOf(gone)]; g.style.opacity = 1; re(g, 'pop'); praise(30 + i * 20, 80); say(w); fr.step(); if (++r < 2) later(round, 1300); }; });
        }, 1600);
      });
    }
    round();
  },
  // Да или нет: картинка и слово — совпадают?
  yesno(W, done) {
    setBg('snow_meadow');
    const fr = frame(5, done); let r = 0;
    function round() {
      scr.querySelectorAll('.card,.yn').forEach(c => c.remove());
      const w = pick(W), right = Math.random() < .5, sw = right ? w : pick(W.filter(x => x !== w));
      card(w, 50, 46, .95, { cap: false });
      const m = MODE(); if (m !== 'word') later(() => say(sw), 400);
      const s = el('div', 'yn'); s.style.cssText = 'position:absolute;left:50%;top:76%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--u)*3);align-items:center;z-index:25';
      if (m !== 'pic' && m !== 'ear') el('b', 'ynword', TXT(sw), s);
      if (m !== 'word') { const b = el('button', 'sayb', '🔊', s); b.onclick = () => say(sw); }
      [['✔', true], ['✖', false]].forEach(([t, v]) => { const b = el('button', 'ynb ' + (v ? 'y' : 'n'), t, s); b.onclick = () => {
        if (v !== right) { sfx.no(); re(b, 'shake'); return; }
        praise(50, 46); if (m === 'word') say(sw); fr.step(); if (++r < 5) later(round, 900); }; });
    }
    round();
  },
  // Что в шкафчике?: шкафчик открывается на миг — что там?
  cabinet(W, done) {
    setBg('bathroom_empty');
    const fr = frame(3, done); let r = 0;
    // свой шкафчик стоит на полу по центру, крупно (Анна, 14.12.2026): закрыт → открылся на миг → закрылся
    const CX = 51.5, CH = 46, CY = 75 - CH / 2;
    const cab = sp('cabinet2_closed', CX, CY, CH); cab.style.zIndex = 5;
    // открыт дольше (2,5 с), а закрытый шкафчик можно открыть ещё раз на 3 с (Анна, 17.12.2026: «не успела сообразить»)
    let cur = null, busy = false;
    const peek = (ms, after) => { busy = true; cab.src = U('cabinet2_open'); sfx.pop();
      const it = sp(pic(cur), CX, CY - CH * .09, CH * .25, 'tmp pop glow'); it.style.zIndex = 6;
      later(() => { it.remove(); cab.src = U('cabinet2_closed'); sfx.freeze(); busy = false; if (after) after(); }, ms); };
    cab.classList.add('click'); cab.onclick = () => { if (!busy && cur) peek(3000); };
    function round() {
      scr.querySelectorAll('.card,.tmp').forEach(c => c.remove());
      const w = cur = pick(W);
      later(() => peek(2500, () => {
        const opts = shuffle([w, ...shuffle(W.filter(x => x !== w)).slice(0, 2)]);
        opts.forEach((o, i) => { const c = card(o, 35 + i * 15, 86, .5, { cap: MODE() === 'word', noPic: MODE() === 'word', cls: MODE() === 'word' ? 'wordonly' : '' }); c.style.zIndex = 20; c.onclick = () => {
          if (o !== w) { sfx.no(); re(c, 'shake'); return; }
          cur = null; praise(35 + i * 15, 80); say(o); fr.step(); if (++r < 3) later(round, 1000); }; });
      }), 700);
    }
    round();
  },
  // Разложи по местам: вещь — на свою тень в ванной
  places(W, done) {
    setBg('bathroom_empty');
    const ws = shuffle(W), fr = frame(ws.length, done); let k = 0;
    const sh = {};
    ws.forEach(w => { const [x, yb, h] = SLOT[w]; const s = sp(pic(w), x, yb - h / 2, h, 'click shadow'); sh[w] = s;
      s.onclick = () => { const cur = ws[k]; if (!cur) return;
        if (w !== cur) { sfx.no(); re(s, 'shake'); return; }
        s.classList.add('filled'); praise(x, yb - h / 2); fr.step(); k++; scr.querySelectorAll('.card').forEach(c => c.remove()); if (k < ws.length) later(show, 1000); }; });
    function show() { const c = card(ws[k], 50, 78, .62); if (MODE() !== 'word') later(() => say(ws[k]), 300); c.onclick = () => say(ws[k]); }
    show();
  },
};

/* =================== игры дня =================== */
const GAMES = {};

/* «Лови!» — названная вещь падает, пингвинёнок ловит; снежки и другие вещи не ловим */
GAMES.catch = (W, NW, done) => {
  setBg('snow_meadow');
  
  let playing = true;
  const fr = frame(5, () => { playing = false; done(); });
  const pen = sp('p_happy', 50, 80, 30); pen.style.zIndex = 8;
  let px = 50, tx = 50, target = pick(W), items = [], spawnT = 300, since = 0, caught = 0;
  ask(target);
  scr.onpointermove = scr.onpointerdown = e => { tx = Math.max(8, Math.min(92, pt(e).x)); };
  loop(dt => {
    if (!playing) return;
    px += (tx - px) * Math.min(1, dt / 120); pen.style.left = px + '%';
    spawnT -= dt;
    // проще (Анна, 17.12.2026: «много всего падает, летит быстро»): на экране не больше 3 вещей, падают медленнее,
    // скорость чуть растёт только к концу — с каждой пойманной
    const alive = items.filter(o => !o.hit && o.y < 80).length;
    if (spawnT <= 0 && alive < 3) {
      spawnT = (ST.age === '10-12' ? 1700 : 2100) / SPD(); since++;
      let w; if (since >= 2 || Math.random() < .4) { w = target; since = 0; } else w = Math.random() < .4 ? 'snowball' : pick(W.filter(x => x !== target));
      const x = 10 + Math.random() * 80, it = sp(w === 'snowball' ? 'snowball' : pic(w), x, -10, w === 'snowball' ? 9 : 14); it.style.zIndex = 9;
      items.push({ it, w, x, y: -10, v: ((ST.age === '10-12' ? .0095 : .0075) + Math.random() * .0015) * (1 + caught * .08) * SPD(), r: (Math.random() - .5) * .05 });
    }
    items.forEach(o => {
      if (o.bounce) { o.v += .00006 * dt; o.x += o.bounce * .03 * dt; o.it.style.left = o.x + '%'; }
      o.y += o.v * dt; o.it.style.top = o.y + '%'; o.it.style.rotate = (o.r * o.y * 10) + 'deg';
      if (!o.hit && o.y > 64 && o.y < 76 && Math.abs(o.x - px) < 9) {
        o.hit = true;
        if (o.w === target) {
          sfx.ok(); o.it.style.transition = 'scale .3s,opacity .3s'; o.it.style.scale = .3; o.it.style.opacity = 0; sparkle(px, 66, 10); re(pen, 'hop');
          caught++; if (fr.step() < 5) { const prev = target; target = pick(W.filter(x => x !== prev)); since = 2; later(() => ask(target), 1000); }
        } else {
          sfx.no(); pen.src = U('p_surprised'); re(pen, 'dust'); later(() => { pen.src = U('p_happy'); }, 900);
          if (o.w === 'snowball') { o.it.style.opacity = 0; sfx.snow(); sparkle(px, 62, 18, '❄'); } else { o.bounce = (o.x < px ? -1 : 1); o.v = -.02; }
        }
      }
    });
    items = items.filter(o => { if (o.y > 110) { o.it.remove(); return false; } return true; });
  });
};

/* бросок снежка: короткая дуга с вращением, 0,22 с (Анна, 14.12.2026: «летели долго и коряво») */
function throwBall(x0, y0, x1, y1, ms = 220) {
  const s = sp('snowball', x0, y0, 6); s.style.zIndex = 25; s.style.transition = 'none';
  const t0 = performance.now(), lift = 8 + Math.abs(x1 - x0) * .12;
  return new Promise(ok => { (function step(t) {
    const k = Math.min(1, (t - t0) / ms), e = k * (2 - k);
    s.style.left = x0 + (x1 - x0) * e + '%'; s.style.top = y0 + (y1 - y0) * e - lift * 4 * k * (1 - k) + '%';
    s.style.rotate = k * 540 + 'deg'; s.style.scale = 1 - k * .35;
    if (k < 1) requestAnimationFrame(step); else { s.remove(); ok(); }
  })(t0); });
}
/* Кроты-снежки: вещи выскакивают из лунок, кидаем снежок в названную */
const HOLES = [[26.6, 39, 15], [50.2, 39, 15], [73.6, 39, 15], [23.3, 55, 17], [50.2, 55, 17], [77.2, 55, 17], [17.3, 75, 20], [50.2, 75, 20], [82.8, 75, 20]];
function moles(W, done, fast) {
  setBg('ice_field_holes');
  
  const N = fast ? 8 : 6; let playing = true, t0 = performance.now();
  const timer = fast ? el('div', 'timer', '0.0 с') : null;
  const fr = frame(N, () => { playing = false; if (timer) { const s = ((performance.now() - t0) / 1000).toFixed(1); hint1(`Твоё время: ${s} с`); } later(done, 900); });
  const pen = sp('pn_throw', 93, 86, 24); pen.style.zIndex = 20;
  let target = pick(W), since = 0; ask(target);
  const busy = new Set();
  const stay = (fast ? 1100 : 1900) / SPD(), gap = (fast ? 450 : 800) / SPD();
  function pop() {
    if (!playing) return;
    const free = HOLES.map((_, i) => i).filter(i => !busy.has(i)); if (!free.length) return later(pop, gap);
    const hi = pick(free), [x, y, w] = HOLES[hi]; busy.add(hi);
    since++; const it = (since >= 3 || Math.random() < .4) ? (since = 0, target) : pick(W.filter(v => v !== target));
    const box = el('div', 'hole'); box.style.left = x + '%'; box.style.top = y + w * .18 + '%'; box.style.width = w + '%'; box.style.height = w * 1.25 + '%';
    const im = el('img', '', null, box); im.src = U(pic(it)); im.alt = '';
    if (reads() && !fast) {}
    requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('up')));
    let gone = false;
    const hide = () => { if (gone) return; gone = true; box.classList.remove('up'); setTimeout(() => { box.remove(); busy.delete(hi); }, 300); };
    box.onclick = () => {
      if (gone || !playing) return;
      sfx.pop(); pen.style.rotate = '-10deg'; later(() => pen.style.rotate = '', 220);
      throwBall(88, 74, x, y - w * .5).then(() => {
        if (!box.isConnected && !gone) return;   // игру начали заново, пока снежок летел
        sfx.snow(); sparkle(x, y - w * .5, 10, '❄');
        if (it === target) { praise(x, y - w * .5); hide(); if (fr.step() < N) { const p = target; target = pick(W.filter(v => v !== p)); since = 2; later(() => ask(target), 1000); } }
        else { sfx.no(); re(box, 'shake'); }
      });
    };
    later(hide, stay);
    later(pop, gap);
  }
  if (timer) loop(() => { if (playing) timer.textContent = ((performance.now() - t0) / 1000).toFixed(1) + ' с'; });
  later(pop, 900);
}
GAMES.moles = (W, NW, done) => moles(W, done, false);
GAMES.molesFast = (W, NW, done) => moles(W, done, true);

/* поиск мест на готовой картинке («Что не так?», «Найди отличия»): нажал — красный кружок; лампочка подсвечивает
   одно ненайденное место на 2 с, без ограничений; если 20 с ничего не найдено — подсвечивает сама (Анна, 14.12.2026) */
const IW = 1672, IH = 941;
function spots(panes, Z, onFound, lx = 94, ly = 20) {
  let idle = 0;
  const zs = Z.map(z => ({ ...z, els: panes.map(pane => { const [x0, y0, x1, y1] = z.b, m = 1.2;
    const e = el('div', 'zone', null, pane); e.style.left = (x0 + x1) / 2 / IW * 100 + '%'; e.style.top = (y0 + y1) / 2 / IH * 100 + '%';
    e.style.width = (x1 - x0) / IW * 100 + m * 2 + '%'; e.style.height = (y1 - y0) / IH * 100 + m * 3 + '%'; return e; }) }));
  // «Найди отличия» (Анна, 17.12.2026, №260): у отличия своя фраза на каждой картинке (red scarf / green scarf),
  // ребёнок нажимает сначала на левой, потом на правой — и слышит обе
  zs.forEach(z => z.els.forEach((e, pi) => e.onclick = ev => { ev.stopPropagation(); if (z.found) return; idle = 0;
    if (z.say) {
      if (pi === 0) { if (!z.half) { z.half = true; e.classList.add('ring', 'half'); sfx.ok(); } say(z.say[0]); return; }
      if (!z.half) { sfx.no(); re(e, 'shake'); toast('Сначала нажми на левой картинке 👈'); return; }
    }
    z.found = true;
    zs.filter(q => q !== z && q.w && q.w === z.w).forEach(q => { q.found = true; q.els.forEach(e2 => e2.classList.add('ring')); });   // одна вещь нарисована дважды — засчитываем обе
    z.els.forEach(q => { q.classList.remove('pulse'); q.classList.add('ring'); });
    sfx.ok(); const e0 = z.els[z.els.length - 1], r = e0.getBoundingClientRect(), S = scr.getBoundingClientRect();
    const tx = (r.left + r.width / 2 - S.left) / S.width * 100, ty = (r.top - S.top) / S.height * 100;
    say(z.say ? z.say[1] : (z.w || z.s)); sparkle(tx, ty + 4, 10); onFound(z); }));
  panes.forEach(p => p.onclick = () => { sfx.no(); });
  const show = () => { const z = zs.find(q => !q.found); if (!z) return; z.els.forEach(q => { re(q, 'pulse'); later(() => q.classList.remove('pulse'), 2000); }); };
  const b = el('button', 'lamp', `<img src="${U('bulb')}" alt="">`); b.style.left = lx + '%'; b.style.top = ly + '%';
  b.onclick = e => { e.stopPropagation(); sfx.ding(); idle = 0; show(); };
  loop(dt => { idle += dt; if (idle > 20000) { idle = 0; show(); } });
}

/* Найди отличия (7–9, день 3): «Зимний поход», две картинки, 5 отличий (Анна, 14.12.2026) */
GAMES.diff = (W, NW, done) => {
  setBg('snow_meadow');
  
  const P = [[1.5, 'hike_a'], [51, 'hike_b']];
  const pans = P.map(([l, img]) => { const d = el('div', 'pane'); d.style.cssText += `left:${l}%;top:22%;width:47.5%;height:47.5%`; el('img', '', null, d).src = U(img); return d; });
  const Z = [{ b: [1320, 127, 1569, 444], w: 'towel', say: ['towel', 'no_towel'] }, { b: [1017, 483, 1196, 632], w: 'cup', say: ['blue_cup', 'red_cup'] },
    { b: [1263, 506, 1448, 652], w: 'soap', say: ['soap', 'no_soap'] },
    { b: [552, 410, 913, 704], s: 'green_scarf', say: ['red_scarf', 'green_scarf'] }, { b: [258, 297, 455, 510], s: 'snowman', say: ['one_snowman', 'two_snowmen'] }];
  const fr = frame(5, done);
  spots(pans, Z, () => fr.step(), 50, 85);
};

/* Собери пазл: картинка вещи разрезана на 9 кусочков — меняй местами два кусочка */
GAMES.puzzle = (W, NW, done) => {
  setBg('snow_meadow');
  
  const list = [NW[0], pick(W.filter(w => w !== NW[0]))]; let r = 0;
  const fr = frame(2, done);
  sp('pb_stand', 88, 64, 42, 'bob');
  function round() {
    scr.querySelectorAll('.pz,.card').forEach(e => e.remove());
    const w = list[r], img = new Image(); img.src = U(pic(w));
    img.onload = () => {
      const S = 600, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
      g.fillStyle = '#e8f5ff'; g.fillRect(0, 0, S, S);
      const k = Math.min((S * .86) / img.width, (S * .86) / img.height); g.drawImage(img, (S - img.width * k) / 2, (S - img.height * k) / 2, img.width * k, img.height * k);
      const url = cv.toDataURL();
      // пустые кусочки (один фон) одинаковые: их взаимный порядок не важен — иначе собранный пазл не засчитывался (Анна, 14.12.2026)
      const blank = [...Array(9)].map((_, v) => { const d = g.getImageData((v % 3) * 200, Math.floor(v / 3) * 200, 200, 200).data;
        for (let q = 0; q < d.length; q += 16) if (Math.abs(d[q] - 232) + Math.abs(d[q + 1] - 245) + Math.abs(d[q + 2] - 255) > 24) return false; return true; });
      const solved = () => order.every((v, j) => v === j || (blank[v] && blank[j]));
      const box = el('div', 'pz'); let order = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]); while (solved()) order = shuffle(order);
      let sel = null;
      const draw = () => { box.innerHTML = ''; order.forEach((v, i) => { const t = el('div', 'tile' + (sel === i ? ' sel' : ''), null, box); t.style.backgroundImage = `url(${url})`; t.style.backgroundPosition = `${(v % 3) * 50}% ${Math.floor(v / 3) * 50}%`;
        t.onclick = () => { if (sel === null) { sel = i; sfx.pop(); draw(); return; } [order[sel], order[i]] = [order[i], order[sel]]; sel = null; sfx.crack(); draw();
          if (solved()) { box.classList.add('solved'); praise(40, 50); say(w); if (reads()) { const c = el('div', 'tag big', TXT(w)); c.style.left = '40%'; c.style.top = '90%'; } fr.step(); if (++r < 2) later(round, 1800); } }; }); };
      draw();
    };
  }
  round();
};

/* Найди предметы (7–9, день 5; Анна, 14.12.2026): большая картинка-праздник с кучей предметов, среди них 7 наших вещей.
   Внизу список (словами или картинками для «не читаю»), нашёл — кружок и слово, лампочка подсвечивает одну вещь.
   Полотенце на картинке нарисовано дважды — засчитывается любое. */
GAMES.hidden = (W, NW, done) => {
  setBg('hidden_scene');
  
  const Z = [{ b: [70, 515, 115, 640], w: 'toothbrush' }, { b: [205, 700, 290, 805], w: 'toothpaste' }, { b: [1195, 388, 1270, 458], w: 'cup' },
    { b: [1040, 730, 1170, 800], w: 'soap' }, { b: [383, 272, 465, 412], w: 'towel' }, { b: [1538, 212, 1642, 412], w: 'towel' },
    { b: [982, 236, 1052, 302], w: 'comb' }, { b: [512, 672, 618, 748], w: 'sponge' }].filter(z => W.includes(z.w));
  const targets = [...new Set(Z.map(z => z.w))], fr = frame(targets.length, done);
  const list = el('div', 'list');
  const chip = {}; targets.forEach(w => { chip[w] = el('div', 'li', MODE() === 'ear' ? `<img src="${U(pic(w))}" alt="">` : TXT(w), list); if (MODE() === 'ear') chip[w].onclick = () => say(w); });
  const pane = el('div', 'pane flat'); pane.style.cssText += 'left:0;top:0;width:100%;height:100%';
  spots([pane], Z, z => { chip[z.w].classList.add('got'); fr.step(); }, 94, 86);   // лампочка внизу: вверху справа она закрывала полотенце
};

/* Повтори цепочку: пингвинёнок называет 2–4 вещи — нажми их в том же порядке */
GAMES.chain = (W, NW, done) => {
  setBg('snow_meadow');
  
  const LEN = [2, 3, 3, 4]; let r = 0, seq = [], k = 0, lock = true;
  const fr = frame(4, done);
  // пингвинёнок стоит спокойно, радуется только за всю цепочку (Анна, 14.12.2026)
  const pen = sp('pb_stand', 12, 60, 40);
  const ws = shuffle(W).slice(0, 6), cs = {};
  ws.forEach((w, i) => { const c = cs[w] = card(w, 32 + (i % 3) * 22, i < 3 ? 38 : 72, .6, { cap: false }); c.onclick = () => {
    if (lock) return; say(w);
    if (w !== seq[k]) { sfx.no(); re(c, 'shake'); k = 0; lock = true; later(play, 900); return; }
    re(c, 'hop'); sparkle(32 + (i % 3) * 22, i < 3 ? 38 : 72, 6);
    if (++k === seq.length) { lock = true; praise(50, 50); pen.src = U('p_happy'); re(pen, 'hop'); later(() => pen.src = U('pb_stand'), 1100); fr.step(); if (++r < 4) later(round, 1200); }
  }; });
  // цепочка звучит только по «▶ Слушать», названная вещь подсвечивается — для всех возрастов (Анна, 17.12.2026, №261)
  let go = null, again = null;
  function round() { seq = []; for (let i = 0; i < LEN[r]; i++) seq.push(pick(ws.filter(w => w !== seq[i - 1])));
    if (again) again.remove(); again = null;
    go = btn('▶ Слушать', 12, 88, 'sun ready', () => { go.remove(); go = null; play(); }); }
  function play() { lock = true; k = 0;
    seq.forEach((w, i) => later(() => { say(w); const c = cs[w]; c.classList.add('lit'); later(() => c.classList.remove('lit'), 850); }, 600 + i * 1100));
    later(() => { lock = false; if (!again) again = btn('🔊 Ещё раз', 12, 88, 'blue', () => { if (!lock) play(); }); }, 600 + seq.length * 1100); }
  round();
};

/* Санки: пингвинёнок едет с горки; названное собирает, всё остальное перепрыгивает (нажми, чтобы прыгнуть) */
GAMES.sled = (W, NW, done) => {
  // Бесконечный спуск (Анна, 14.12.2026: «чтобы он ехал, ехал и ехал», не начинал заново): небо медленно плывёт,
  // по снежным холмам пингвинёнок едет без остановок. Нужное собираем в рюкзак, остальное перепрыгиваем:
  // прыжок ~0,8 с и чуть вперёд; засчитан, если пингвинёнок был в воздухе хоть миг, пока вещь проезжала под ним;
  // перед лишней вещью — стрелочка ⬆; перепрыгнутые остаются лежать и уезжают назад.
  bg.src = ''; document.getElementById('bgfill').src = U('snow_meadow');
  const sky = el('div', 'sledsky'); sky.style.backgroundImage = `url("${U('sled_bg')}")`;
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'sledground');
  svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
  svg.innerHTML = '<defs><linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e9fb"/></linearGradient>' +
    '<linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9ff"/><stop offset="1" stop-color="#cfe2f6"/></linearGradient></defs>' +
    '<path id="hb" fill="url(#sg2)" opacity=".9"/><path id="hf" fill="url(#sg1)" stroke="#bcd8f3" stroke-width=".35" vector-effect="non-scaling-stroke"/>';
  scr.appendChild(svg); const hb = svg.querySelector('#hb'), hf = svg.querySelector('#hf');
  const g = X => 70 + 5.5 * Math.sin(X / 21) + 2.6 * Math.sin(X / 8.3 + 1.3);            // линия снега спереди
  const gb = X => 58 + 4 * Math.sin(X / 17 + 2) + 2 * Math.sin(X / 6.1);                 // дальние холмы
  const path = (fn, o) => { let d = `M0 100 L0 ${fn(o).toFixed(2)}`; for (let x = 2; x <= 100; x += 2) d += ` L${x} ${fn(o + x).toFixed(2)}`; return d + ' L100 100 Z'; };
  // подсказки на экране нет — хватает окна перед игрой (Анна, 17.12.2026)
  const N = 6; let got = 0;
  const fr = frame(N, () => { playing = false; later(done, 600); });
  const PX = 22, SIZE = 6, ZONE = 3.6, G = .000175, JV = -.07, V = .012 * SPD();   // чуть быстрее (Анна, 14.12.2026)
  let off = 0, jump = 0, jv = 0, items = [], nextX = 70, target = pick(W), streak = 0, playing = true, tt = 0;
  ask(target);
  const bag = sp('backpack', 7, 88, 14); bag.style.zIndex = 16;
  const pen = sp('pn_sled', PX, 50, 20); pen.style.zIndex = 15;
  function spawn() {
    while (nextX - off < 115) {
      const w = Math.random() < .42 ? target : pick(['cake', 'candy', 'soda', ...W.filter(v => v !== target)]);
      const i = sp(['cake', 'candy', 'soda'].includes(w) ? w : pic(w), 120, 50, SIZE); i.style.zIndex = 12;
      items.push({ i, w, X: nextX }); nextX += 28 + Math.random() * 14;   // стрелочки убраны (Анна, 14.12.2026)
    }
  }
  scr.onpointerdown = e => { if (e.target.closest('button')) return; if (playing && jump === 0) { jv = JV; jump = -.001; tone(300, 0, .2, 'sine', .14, 700); } };
  loop(dt => {
    if (!playing) return;
    tt += dt; off += dt * V; spawn();
    sky.style.backgroundPositionX = -off * .25 / 100 * sky.clientWidth + 'px';
    hb.setAttribute('d', path(gb, off * .55)); hf.setAttribute('d', path(g, off));
    if (jump) { jump += jv * dt; jv += G * dt; if (jump >= 0) { jump = 0; jv = 0; } }
    const air = jump < -2.5, lean = jump ? 2.5 : 0, gy = g(off + PX), slope = (g(off + PX + 1) - g(off + PX - 1)) / 2;
    pen.style.left = PX + lean + '%'; pen.style.top = gy - 8 + jump + '%';
    pen.style.rotate = (jump ? 2 : 8 + slope * 9 + Math.sin(tt / 140) * 2) + 'deg';
    if (Math.random() < .04 && !jump) sparkle(PX - 6, gy - 1, 3, '❄');
    items = items.filter(o => {
      if (o.flying) return true;
      const x = o.X - off, y = g(o.X) - SIZE / 2;
      o.i.style.left = x + '%'; o.i.style.top = y + '%';
      if (!o.done) {
        const dx = x - PX;
        if (Math.abs(dx) < ZONE && air) o.cleared = true;
        if (o.w === target) {
          if (Math.abs(dx) < 2.5 && !air) {   // собрал — вещь летит в рюкзак
            o.done = o.flying = true; sfx.ok(); o.i.style.zIndex = 17;
            fly(o.i, 7, 84, .4, 550).then(() => { o.i.remove(); re(bag, 'hop'); sfx.pop(); });
            fr.step(); got++;
            if (++streak >= 2) { streak = 0; const p = target; target = pick(W.filter(v => v !== p)); }
            if (got < N) later(() => ask(target), 1000);   // слово звучит перед каждой вещью, даже если та же (Анна, 14.12.2026)
          } else if (dx < -ZONE) o.done = true;
        } else if (Math.abs(dx) < 1 && !air && !o.cleared) { o.done = true; sfx.no(); re(pen, 'shake'); o.i.style.opacity = .35; }
        else if (dx < -ZONE) { o.done = true; if (o.cleared) sfx.ding(); }
      }
      if (x < -10) { o.i.remove(); return false; }
      return true;
    });
  });
};

/* письмо по буквам (Ледяные буквы и Слепи снеговика): первая буква дана, неверная отскакивает, лампочка — слово на 1 с */
function spell(W, done, opt) {
  setBg(opt.bg || 'snow_meadow');
  
  const cx = opt.cx || 50;   // ось столбика: картинка → клеточки → буквы (Анна, 14.12.2026: «коряво расположено»)
  const ws = shuffle(W).slice(0, opt.n); let r = 0, w, pos, slots;
  const fr = frame(opt.n, () => later(done, opt.end || 0));
  lamp(() => w, cx + 14, 31);
  const card = el('div', 'spellcard'); card.style.left = cx + '%';
  const picEl = sp('brush', cx, 31, 26, 'pop'); picEl.style.zIndex = 21;
  const sb = sayBtn(cx - 14, 31, () => say(w)); sb.style.zIndex = 21;
  function round() {
    scr.querySelectorAll('.ltrow,.slotrow,.lampw').forEach(e => e.remove());
    w = ws[r]; picEl.src = U(pic(w)); re(picEl, 'pop'); const word = TXT(w);
    const row = el('div', 'slotrow'); row.style.left = cx + '%';
    slots = [...word].map((ch, i) => el('div', 'slot' + (ch === ' ' ? ' sp' : '') + (i === 0 ? ' given' : ''), i === 0 || ch === ' ' ? ch : '', row));
    pos = 1; while (word[pos] === ' ') pos++;
    const need = [...word].filter((c, i) => i > 0 && c !== ' ');
    const extra = shuffle('abcdeghilmnoprstuw'.split('').filter(c => !need.includes(c))).slice(0, opt.extra);
    const lr = el('div', 'ltrow'); lr.style.left = cx + '%';
    shuffle([...need, ...extra]).forEach(ch => { const t = el('button', 'lt', ch, lr);
      t.onclick = () => {
        if (t._u) return;
        if (ch !== word[pos]) { sfx.no(); re(t, 'shake'); return; }
        t._u = true; sfx.crack(); t.classList.add('used'); slots[pos].textContent = ch; slots[pos].classList.add('on'); re(slots[pos], 'pop');
        pos++; while (word[pos] === ' ') pos++;
        if (pos >= word.length) { praise(cx, 52); say(w); opt.onWord && opt.onWord(r); fr.step(); if (++r < ws.length) later(round, 1300); }
      }; });
  }
  round();
}
GAMES.letters = (W, NW, done) => spell(W, done, { title: 'Ледяные буквы: собери слово', n: 5, extra: 2 });
GAMES.snowman = (W, NW, done) => {
  let st = 0; const sm = sp('build_1', 15, 60, 50); sm.style.opacity = .3; sm.style.transition = 'opacity .4s';
  spell(W, done, { title: 'Напиши слово — снеговик вырастет!', n: 6, extra: 3, cx: 60, end: 1500,
    onWord() { st++; sm.style.opacity = 1; sm.src = U('build_' + st); re(sm, 'pop'); sfx.snow(); if (st === 6) { sparkle(15, 52, 24, '❄'); sfx.magic(); } } });
};

/* Что не так? (10–12, день 3): открытый дом, 4 комнаты, 8 вещей не на своих местах (Анна, 14.12.2026) */
GAMES.wrong = (W, NW, done) => {
  setBg('scene_house');
  
  const Z = [{ b: [1180, 668, 1250, 812], w: 'toothbrush' }, { b: [520, 640, 700, 720], w: 'toothpaste' }, { b: [1425, 520, 1515, 590], w: 'cup' },
    { b: [1222, 550, 1335, 670], w: 'towel' }, { b: [330, 262, 412, 368], w: 'mouthwash' }, { b: [880, 675, 975, 760], w: 'floss' },
    { b: [1205, 325, 1515, 470], s: 'bed' }, { b: [225, 650, 500, 860], s: 'bathtub' }];
  const fr = frame(8, done);
  const pane = el('div', 'pane flat'); pane.style.cssText += 'left:0;top:0;width:100%;height:100%';
  spots([pane], Z, () => fr.step());
};

/* места в ванной для «описания» и «правды или лжи» */
const PLACES = [
  { n: 'on the shelf', pts: [[65, 31], [70, 31], [75, 31]], h: 12 }, { n: 'in the bathtub', pts: [[78, 55], [86, 55]], h: 12 },
  { n: 'in the sink', pts: [[14, 56], [20, 56]], h: 10 }, { n: 'on the floor', pts: [[30, 86], [66, 88]], h: 13 },
  { n: 'in the cabinet', pts: [[86.5, 33]], h: 10 }, { n: 'under the window', pts: [[47, 62], [53, 62]], h: 10 },
];
/* Найди по описанию: одна и та же вещь в двух местах — найди ту, о которой написано */
GAMES.describe = (W, NW, done) => {
  setBg('bathroom_empty');
  const fr = frame(6, done); let r = 0;
  function round() {
    scr.querySelectorAll('.sp,.ask,.desc').forEach(e => e.remove());
    const t = pick(W), pl = shuffle(PLACES).slice(0, 4), right = pl[0];
    const d = el('div', 'desc'); const sb = el('button', 'sayb', '🔊', d); el('span', '', `Find the <b>${TXT(t)}</b> ${right.n}.`, d); sb.onclick = () => speak(`Find the ${TXT(t)} ${right.n}.`);
    pl.forEach((p, i) => {
      const [x, y] = pick(p.pts), w = i < 2 ? t : pick(W.filter(v => v !== t)); const it = sp(pic(w), x, y, p.h, 'click pop');
      if (p.n === 'in the cabinet') { it.style.zIndex = 2; }
      it.onclick = () => {
        if (i !== 0) { sfx.no(); re(it, 'shake'); return; }
        it.classList.add('glow'); praise(x, y); say(t); fr.step(); if (++r < 6) later(round, 1200);
      };
    });
  }
  round();
};
/* Правда или ложь по словам (10–12, день 6; Анна, 14.12.2026: без предложений): картинка + слово — подходит? */
GAMES.truefalse = (W, NW, done) => {
  setBg('bathroom_empty');
  
  const fr = frame(6, done); let r = 0;
  function round() {
    scr.querySelectorAll('.card,.tf,.tfw').forEach(e => e.remove());
    const w = pick(W), truth = Math.random() < .5, sw = truth ? w : pick(W.filter(x => x !== w));
    card(w, 50, 40, 1, { cap: false });
    const d = el('div', 'tfw'); const sb = el('button', 'sayb', '🔊', d); el('b', '', TXT(sw), d); sb.onclick = () => say(sw);
    const b = el('div', 'tf');
    [['True ✔', true], ['False ✖', false]].forEach(([t, v]) => { const x = el('button', 'ynb ' + (v ? 'y' : 'n'), t, b); x.onclick = () => {
      if (v !== truth) { sfx.no(); re(x, 'shake'); return; }
      praise(50, 40); fr.step(); if (++r < 6) later(round, 900); }; });
  }
  round();
};

/* Шифр снеговика (10–12, день 7; Анна, 14.12.2026): снеговик унёс вещи и оставил записки значками.
   Внизу ключ «значок → буква» (только буквы из слов игры). Собрал слово — выбрал картинку — получил ключик 🗝.
   4 ключика — сам выбираешь, какую из 4 арок коридора открыть; за одной следы. Нажал на следы — нас «затягивает»
   в арку, и мы в ванной, где снеговик-воришка. Лампочка подсвечивает в ключе нужный значок. */
const SYM = ['🦷', '🪥', '🧼', '🫧', '🧴', '🛁', '🧽', '💧', '❄️', '⛄', '🧣', '🧤', '🐧', '🌙', '⭐', '🌲', '🍎', '🎁', '🔔', '🧊', '🍪', '🐟'];
const ARCH = [[14.7, 24.0, 31.0, 68.5], [42.9, 30.0, 53.1, 63.8], [61.1, 33.8, 68.0, 60.1], [73.1, 36.7, 77.9, 57.4]];   // двери на corridor_locked (картинка Анны 14.12.2026), % сцены
GAMES.quest = (W, NW, done) => {
  setBg('corridor_locked');
  const ws = shuffle(W.filter(w => !w.includes('_') && w.length <= 9)).slice(0, 4);
  const letters = [...new Set(ws.join('').toUpperCase())].sort(), sym = {}; shuffle(SYM).slice(0, letters.length).forEach((g, i) => sym[letters[i]] = g);
  const fr = frame(4, () => {}); let r = 0, pos = 0, word = '', cells = [], keys = {}, got = 0;
  const kbar = el('div', 'kbar'); const ks = ws.map(() => el('span', '', '🗝', kbar));
  const doors = ARCH.map(([x0, y0, x1, y1]) => { const d = el('div', 'adoor', '<b></b>'); d.style.cssText += `left:${x0}%;top:${y0}%;width:${x1 - x0}%;height:${y1 - y0}%`; return d; });
  const key = el('div', 'ckey'); key.style.gridTemplateColumns = `repeat(${Math.ceil(letters.length / 2)}, 1fr)`;
  letters.forEach(L => { const k = el('button', 'ck', `<span>${sym[L]}</span><b>${L}</b>`, key); keys[L] = k; k.onclick = () => press(L, k); });
  const lb = lamp(() => '', 94, 22); lb.onclick = e => { e.stopPropagation(); sfx.ding(); const L = word[pos]; if (L && keys[L]) { re(keys[L], 'pulse'); later(() => keys[L].classList.remove('pulse'), 2000); } };
  function note() {
    scr.querySelectorAll('.cnote,.card').forEach(e => e.remove());
    if (r) hint1(r ? 'Следующая записка! Расшифруй слово' : 'Снеговик унёс вещи и запер двери. Расшифруй записки — получишь ключики!');
    word = ws[r].toUpperCase(); pos = 0;
    const n = el('div', 'cnote'); cells = [...word].map(L => el('div', 'cc', `<b></b><span>${sym[L]}</span>`, n));
    cells[0].classList.add('cur');
  }
  function press(L, k) {
    if (pos >= word.length) return;
    if (L !== word[pos]) { sfx.no(); re(k, 'shake'); return; }
    sfx.pop(); cells[pos].querySelector('b').textContent = L; cells[pos].classList.remove('cur'); cells[pos].classList.add('ok'); pos++;
    if (pos < word.length) { cells[pos].classList.add('cur'); return; }
    sfx.ok(); later(choose, 500);
  }
  function choose() {
    const need = ws[r];
    hint1('Что это? Нажми на картинку');
    key.style.visibility = 'hidden';
    shuffle([need, ...shuffle(W.filter(v => v !== need)).slice(0, 2)]).forEach((w, i) => { const c = card(w, 34 + i * 16, 50, .6, { cap: false }); c.style.zIndex = 22; c.onclick = () => {
      if (c._d) return;
      if (w !== need) { sfx.no(); re(c, 'shake'); return; }
      c._d = true; c.classList.add('sel'); say(w); praise(34 + i * 16, 50); fr.step();
      ks[got].classList.add('on'); re(ks[got], 'pop'); got++; sfx.chest();   // ключик
      r++; later(() => { key.style.visibility = ''; r < ws.length ? note() : pickDoor(); }, 1500);
    }; });
  }
  function pickDoor() {
    scr.querySelectorAll('.cnote,.card,.ckey,.lamp').forEach(e => e.remove());
    hint1('4 ключика! Выбери дверь и открой — за какой спрятались следы?');
    const steps = Math.floor(Math.random() * 4); let left = 4;
    doors.forEach((d, i) => { d.classList.add('can'); d.onclick = () => {
      if (d._o || !left) return; d._o = true; left--; ks[left].classList.remove('on'); sfx.crack();
      d.classList.add('open');
      if (i !== steps) { d.querySelector('b').textContent = '❄'; hint1('Пусто… Попробуй другую дверь'); return; }
      doors.forEach(q => q.classList.remove('can'));
      d.querySelector('b').innerHTML = '<i>👣</i><i>👣</i><i>👣</i>'; d.classList.add('steps'); sfx.magic();
      hint1('Следы! Нажми на них — пойдём за снеговиком');
      d.onclick = () => { d.onclick = null; dive(i); };
    }; });
  }
  function dive(i) {   // «затягивает» в арку: приближаемся к ней, потом ванная
    const [x0, y0, x1, y1] = ARCH[i], ox = (x0 + x1) / 2, oy = (y0 + y1) / 2;
    [bg, scr].forEach(e => { e.style.transformOrigin = `${ox}% ${oy}%`; e.style.transition = 'transform .9s cubic-bezier(.5,0,.8,.4), opacity .9s'; e.style.transform = 'scale(6)'; });
    sfx.snow();
    later(() => { [bg, scr].forEach(e => { e.style.transition = 'none'; e.style.transform = ''; }); final(); }, 900);
  }
  function final() {
    scr.querySelectorAll('.adoor,.kbar').forEach(e => e.remove());
    setBg('vanna_' + VAN[ST.age][6]); hint1('Следы привели в ванную…');
    const sm = sp('build_6', 50, 62, 46, 'pop'); sm.style.opacity = 0;
    later(() => { sm.style.opacity = 1; re(sm, 'pop'); sfx.magic(); sparkle(50, 50, 20, '🫧'); hint1('Воришка — снеговик! Он тоже хотел помыться 🛁'); }, 700);
    later(done, 4200);
  }
  note();
};

/* ===== 4–6 лет: игры сайта на словах дня (код перенесён из index.html, слова — из дня) ===== */
GAMES.teeth = (W, NW, done) => gTeeth(() => { clear(); topBar(); healthy(done); });

/* Дай только полезное: пингвинёнку — полезное, сладкое — нет */
function healthy(done) {
  setBg('snow_meadow');
  
  const pen = sp('p_happy', 16, 60, 46, 'bob');
  const fr = frame(4, done); let fed = 0;
  const g = shuffle(GOOD).slice(0, 4), b = shuffle(BAD).slice(0, 4), all = shuffle([...g, ...b]);
  all.forEach((w, i) => {
    const x = 40 + (i % 4) * 15, y = i < 4 ? 38 : 70; const c = card(w, x, y, .55, { cap: false });
    c.onclick = () => {
      if (c._d) return; say(w);
      if (BAD.includes(w)) { later(sfx.no, 300); re(c, 'shake'); pen.src = U('p_sad'); re(pen, 'shake'); later(() => pen.src = U('p_happy'), 900); c.style.filter = 'grayscale(.7)'; return; }
      c._d = true; fly(c, 18, 52, .2, 600).then(() => { c.remove(); pen.src = U('ph_jump'); re(pen, 'hop'); sfx.pop(); later(() => pen.src = U('p_happy'), 700); fr.step(); });
    };
  });
}

GAMES.cubes = (W, NW, done) => {
  setBg('snow_meadow');
  const pen = sp('pb_stand', 90, 62, 46, 'bob');
  
  const five = [NW[0], ...shuffle(W.filter(w => w !== NW[0])).slice(0, 4)];
  const fr = frame(5, done);
  const deck = shuffle([...five, ...five]);
  let open = [], lock = false;
  deck.forEach((w, i) => {
    const x = 10 + (i % 5) * 15, y = i < 5 ? 38 : 72;
    const c = el('div', 'cube'); c.style.left = x + '%'; c.style.top = y + '%';
    c.innerHTML = `<img class="ice" src="${U('ice_cube')}" alt=""><img class="it" src="${U(pic(w))}" alt="">`;
    c.onclick = () => {
      if (lock || c.classList.contains('open')) return;
      c.classList.add('open'); sfx.crack(); say(w); open.push({ c, w });
      if (open.length < 2) return;
      lock = true; const [a, b] = open; open = [];
      if (a.w === b.w) later(() => { sfx.ok(); re(pen, 'hop'); [a, b].forEach(o => { o.c.style.transition = 'left .6s ease-in,top .6s ease-in,scale .6s,opacity .6s'; o.c.style.left = '90%'; o.c.style.top = '55%'; o.c.style.scale = .3; o.c.style.opacity = 0; o.c.style.pointerEvents = 'none'; }); fr.step(); lock = false; }, 700);
      else later(() => { a.c.classList.remove('open'); b.c.classList.remove('open'); sfx.freeze(); lock = false; }, 1300);
    };
  });
};

GAMES.shadows = (W, NW, done) => {
  setBg('snow_meadow');
  
  const fr = frame(8, done);
  let round = 0;
  function play() {
    scr.querySelectorAll('.shadow,.drag,.placed').forEach(e => e.remove());
    const ws = round ? shuffle(W).slice(0, 4) : [NW[0], ...shuffle(W.filter(w => w !== NW[0])).slice(0, 3)];
    const xs = shuffle([18, 39, 61, 82]), ys = shuffle([18, 39, 61, 82]);
    let left = 4;
    ws.forEach((w, i) => {
      const sx = xs[i], sy = 40, ix = ys[i], iy = 78, H = w === 'toothbrush' || w === 'comb' ? 22 : 15;
      const sh = sp(pic(w), sx, sy, H, 'shadow pop');
      const it = sp(pic(w), ix, iy, H, 'drag pop');
      let held = false, ox = 0, oy = 0;
      it.onpointerdown = e => { if (it._done) return; e.preventDefault(); e.stopPropagation(); it.setPointerCapture(e.pointerId); held = true; it.classList.add('held'); say(w);
        const p = pt(e); ox = parseFloat(it.style.left) - p.x; oy = parseFloat(it.style.top) - p.y; it.style.transition = 'none'; };
      it.onpointermove = e => { if (!held) return; const p = pt(e); it.style.left = p.x + ox + '%'; it.style.top = p.y + oy + '%'; };
      it.onpointerup = it.onpointercancel = () => {
        if (!held) return; held = false; it.classList.remove('held');
        const x = parseFloat(it.style.left), y = parseFloat(it.style.top), dx = sx - x, dy = (sy - y) * 9 / 16;
        it.style.transition = 'left .35s ease-out,top .35s ease-out';
        if (dx * dx + dy * dy < 120) { it.style.left = sx + '%'; it.style.top = sy + '%'; it._done = true; it.classList.remove('drag'); it.classList.add('placed'); setTimeout(() => { sh.classList.add('filled'); it.style.opacity = 0; }, 350); sfx.ok(); sparkle(sx, sy, 12); say(w); fr.step(); if (--left === 0 && ++round < 2) later(play, 1400); }
        else { it.style.left = ix + '%'; it.style.top = iy + '%'; }
      };
    });
  }
  play();
};

GAMES.drifts = (W, NW, done) => {
  setBg('snow_meadow');
  
  const fr = frame(10, done);
  let round = 0;
  function play() {
    scr.querySelectorAll('.drift,.hid').forEach(e => e.remove());
    const ws = round ? shuffle(W).slice(0, 5) : [NW[0], ...shuffle(W.filter(w => w !== NW[0])).slice(0, 4)]; let left = 5;
    shuffle(ws).forEach((w, i) => {
      const x = 12 + i * 19, y = 70;
      const it = sp(pic(w), x, y - 9, 18, 'hid'); it.style.zIndex = 10 + 2 * i; it.style.rotate = (round ? 180 : 0) + 'deg';
      const m = sp(i % 2 ? 'mound2' : 'mound1', x, y, 27, 'click drift'); m.style.zIndex = 11 + 2 * i;
      m.onclick = () => {
        if (m._open) return; m._open = true; sfx.snow(); sparkle(x, y - 6, 16, '❄'); m.style.transition = 'opacity .5s,scale .5s'; m.style.opacity = 0; m.style.scale = 1.2;
        it.style.zIndex = 30; it.style.transition = 'top .5s cubic-bezier(.3,1.5,.5,1),rotate .5s'; it.style.top = y - 8 + '%'; it.style.rotate = '0deg';
        later(() => { say(w); sfx.ok(); sparkle(x, y - 10, 10); re(it, 'hop'); }, 450);
        fr.step(); if (--left === 0 && ++round < 2) later(play, 2200);
      };
    });
  }
  play();
};

GAMES.torch = (W, NW, done) => {
  setBg('castle_room_night');
  const POS = [[23, 60, 10], [78, 30, 11], [86, 55, 11], [52, 47, 9], [40, 82, 10]];
  const ws = [NW[0], ...shuffle(W.filter(w => w !== NW[0])).slice(0, 4)], its = {};
  shuffle(ws).forEach((w, i) => { const [x, y, h] = POS[i]; its[w] = sp(pic(w), x, y, h, 'click'); its[w].style.zIndex = 5; its[w]._p = [x, y]; });
  const dark = el('div'); dark.id = 'dark';
  let lx = 50, ly = 55;
  const paint = () => { dark.style.background = `radial-gradient(circle calc(var(--u)*11) at ${lx}% ${ly}%, rgba(8,12,35,0) 0, rgba(8,12,35,0) 60%, rgba(8,12,35,.95) 100%)`; };
  paint();
  scr.onpointermove = scr.onpointerdown = e => { const p = pt(e); lx = p.x; ly = p.y; paint(); };
  let h = { remove() {} };
  const fr = frame(5, () => {});
  const order = shuffle(ws); let r = 0, target = order[0];
  sayBtn(7, 22, () => say(target)); later(() => say(target), 800);
  ws.forEach(w => its[w].onclick = () => {
    if (its[w]._found || r >= order.length) return;
    if (w !== target) { sfx.no(); re(its[w], 'shake'); return; }
    its[w]._found = true; its[w].classList.add('glow'); sfx.ding(); sparkle(its[w]._p[0], its[w]._p[1], 12); r++; fr.step();
    if (r < order.length) { target = order[r]; later(() => say(target), 1200); }
    else later(() => { dark.style.opacity = 0; sfx.magic(); h.remove(); hint1('Ура! Свет включился!'); later(done, 2000); }, 900);
  });
};

GAMES.bubbles = (W, NW, done) => {
  setBg('snow_meadow');
  const P0 = { x: 50, y: 80 };
  const pen = sp('ph_stand', P0.x, P0.y, 30); pen.style.zIndex = 12;
  
  let target = pick(W), playing = true, bubs = [], spawnT = 300, since = 0;
  const fr = frame(5, () => { playing = false; later(done, 600); });
  sayBtn(7, 22, () => say(target)); later(() => say(target), 700);
  loop((dt, t) => {
    if (!playing) return;
    spawnT -= dt;
    if (spawnT <= 0 && bubs.length < 6) {
      spawnT = 1300 / SPD(); since++;
      let w; if (since >= 3 || Math.random() < .35) { w = target; since = 0; } else w = pick(W.filter(x => x !== target));
      const x = 10 + Math.random() * 80;
      const b = el('div', 'bub', `<img src="${U(pic(w))}" alt="">`); b.style.left = x + '%'; b.style.top = '108%';
      const o = { b, w, x, y: 108, vx: (Math.random() - .5) * .02, vy: -(.008 + Math.random() * .003) * SPD(), ph: Math.random() * 6 };
      b.onclick = () => {
        if (!playing || o.dead) return;
        if (w === target) { o.dead = true; sfx.pop(); sparkle(o.x, o.y, 14, '🫧'); b.style.transition = 'scale .25s,opacity .25s'; b.style.scale = 1.5; b.style.opacity = 0; setTimeout(() => b.remove(), 300);
          pen.src = U('ph_jump'); re(pen, 'hop'); later(() => { pen.src = U('ph_stand'); }, 600);
          if (fr.step() < 5) { const prev = target; target = pick(W.filter(x => x !== prev)); since = 2; later(() => say(target), 1100); } }
        else { sfx.no(); re(b, 'shake'); re(pen, 'shake'); }
      };
      bubs.push(o);
    }
    bubs.forEach(o => { if (o.dead) return; o.y += o.vy * dt; o.x += o.vx * dt + Math.sin(t / 700 + o.ph) * .02; if (o.x < 8 || o.x > 92) o.vx = -o.vx; o.b.style.left = o.x + '%'; o.b.style.top = o.y + '%'; if (o.y < -12) { o.dead = true; o.b.remove(); } });
    bubs = bubs.filter(o => !o.dead);
  });
};

/* «Почисти зубки» сайта — без изменений (слова tooth/toothbrush/toothpaste/cup) */
function gTeeth(done) {
  setBg('snow_meadow');
  const pen = sp('p_happy', 9, 62, 40, 'bob');
  const TX = 54, TY = 40, TW = 60, th = TW * 265 / 700 * 16 / 9;
  const teeth = sp('teeth', TX, TY, th);
  let h = hint1('Слушай, повторяй и найди картинку внизу');
  const fr = frame(9, () => {});
  ['toothbrush', 'toothpaste', 'tooth', 'cup'].forEach((w, j) => { const c = el('div', 'card', `<img src="${U(pic(w))}" alt="">`); c.style.left = 35 + j * 13 + '%'; c.style.top = '87%'; c.style.scale = .55; c.onclick = () => pickTool(w, c); });
  const steps = ['toothbrush', 'toothpaste', 'BRUSH', 'cup']; let st = 0, phase = 'pick', brush = null;
  const askT = () => later(() => say(steps[st]), 500);
  sayBtn(7, 22, () => { if (phase === 'pick') say(steps[st]); });
  askT();
  function pickTool(w, c) {
    if (phase !== 'pick') return;
    if (w !== steps[st]) { sfx.no(); re(c, 'shake'); later(() => say(steps[st]), 500); return; }
    sfx.ok(); fr.step(); phase = 'wait';
    if (w === 'toothbrush') { brush = sp('brush', 86, 62, 34, 'pop'); later(nx, 1300); }
    else if (w === 'toothpaste') { brush.src = U('brush_paste'); brush.style.height = '26%'; re(brush, 'pop'); sfx.pop(); later(nx, 1300); }
    else if (w === 'cup') rinse();
    c.style.transition = 'opacity .4s'; c.style.opacity = .35; c.style.pointerEvents = 'none';
  }
  function nx() { st++; if (steps[st] === 'BRUSH') { phase = 'brush'; h.remove(); h = hint1('Почисти зубки щёткой'); return; } phase = 'pick'; h.remove(); h = hint1('Слушай, повторяй и найди картинку внизу'); askT(); }
  const TC = [.15, .30, .45, .60, .745, .89].map(f => TX - TW / 2 + TW * f), spots = [];
  TC.forEach((x, t) => { for (let k = 0; k < 2; k++) { const s = el('div', 'spot'); const sx = x + (k ? 1.7 : -1.7), sy = TY - th / 2 + th * (.17 + .26 * k); s.style.cssText += `left:${sx}%;top:${sy}%;width:4.4%;height:${4.4 * 16 / 9}%;opacity:1`; spots.push({ s, x: sx, y: sy, t, dirt: 1 }); } });
  const clean = [0, 0, 0, 0, 0, 0]; let nClean = 0, down = false, last = 0;
  function mv(e) {
    if (phase !== 'brush') return; const p = pt(e);
    brush.style.left = p.x + 6.5 + '%'; brush.style.top = p.y - 8 + '%'; brush.style.zIndex = 9;
    if (!down && e.pointerType !== 'mouse') return;
    spots.forEach(o => { if (o.dirt <= 0) return; const dx = o.x - p.x, dy = (o.y - p.y) * 9 / 16;
      if (dx * dx + dy * dy < 14) { o.dirt -= .09; if (o.dirt < .15) o.dirt = 0; o.s.style.opacity = o.dirt; if (performance.now() - last > 80) { last = performance.now(); sfx.scrub(); }
        if (o.dirt <= 0 && !clean[o.t] && !spots.some(q => q.t === o.t && q.dirt > 0)) { clean[o.t] = 1; sfx.ding(); sparkle(TC[o.t], TY - th * .15, 10); fr.step();
          if (++nClean === 6) { phase = 'wait'; later(() => { brush.style.opacity = 0; nx(); }, 1200); } } } });
  }
  scr.onpointerdown = e => { down = true; mv(e); }; scr.onpointerup = () => { down = false; }; scr.onpointermove = mv;
  function rinse() {
    const cup = sp('cup', 82, 62, 18, 'pop'); sfx.water();
    later(() => { cup.style.transition = 'rotate .5s'; cup.style.rotate = '-35deg'; }, 400);
    later(() => { teeth.classList.add('glow'); pen.src = U('ph_jump'); re(pen, 'hop'); sparkle(TX, TY, 22); sfx.magic(); }, 1200);
    later(done, 2800);
  }
}

if (new URLSearchParams(location.search).has('lab')) labHome(); else home();
