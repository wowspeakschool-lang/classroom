/* ===== Сайт с челленджем (15.12.2026): главная, выбор возраста, страницы урока/тетрадки/конкурса =====
   Добавляется сборкой build_challenge.py --site. Регистрации пока нет: при первом входе — «Сколько тебе лет?» (Анна, 15.12.2026). */
const W5 = ['tooth', 'toothbrush', 'toothpaste', 'cup', 'penguin'];
// для коллег (?all) конкурс открыт сразу, будто челлендж пройден (Анна, 16.12.2026)
const contestOpen = () => ALL || daysDone() >= 7;
function siteHome() {
  clear(); setBg('home_hero');
  const top = el('div', 'top'); logo(top);
  const r = el('div', '', null, top); r.style.cssText = 'display:flex;gap:calc(var(--u)*1);align-items:center';
  const nm = (kidOf() || {}).child;
  if (isDev()) el('button', 'tb', '👤 ' + A().title, r).onclick = () => ageGate(true);   // возраст меняют только коллеги
  else if (nm) el('div', 'pill', '', r).textContent = '👤 ' + nm;
  el('div', 'pill', `📋 ${daysDone()}/7`, r).title = 'Печати в трекере «7 дней здоровой улыбки»';
  el('button', 'tb', '📤 Поделиться', r).onclick = share;
  // заголовок, который цепляет маму (Анна, 17.12.2026: вариант 1), ниже мельче — что дарим
  // заголовок-стикер в стиле WowSpeak: розовая плашка (жёлтый овал убран — Анна, 17.12.2026: «обведено криво»), ярлык возраста (Анна, 17.12.2026, превью v2)
  el('div', 'headline', '<span class="agetag">4–12 лет</span><b class="hbig">Через 7 дней ребёнок сам покажет вам ванную —<br>и назовёт всё <span class="plq">по-английски</span></b>Индивидуальный урок в подарок от WowSpeak и SPLAT Kids + неделя весёлых заданий&nbsp;🎁');
  // одна главная кнопка «Играть»; урок, тетрадка и конкурс — внутри челленджа, на карте (Анна, 17.12.2026)
  btn('🎮 Играть', 50, 91, 'big ready playmain', home);   // внизу, с отступом от края — закрывает только лапки (Анна, 17.12.2026)
}
/* выбор возраста вместо регистрации: 4–6, 7–9, 10+; для 7–9 — читает ли ребёнок (режим игр) */
function ageGate(canClose) {
  if (!canClose) { clear(); setBg('home_hero'); }
  const dim = el('div', 'dim'), p = el('div', 'panel', null, dim);
  if (canClose) el('button', 'x', '✕', p).onclick = () => dim.remove();
  el('h2', '', 'Сколько тебе лет?', p);
  const row = el('div', 'row agerow', null, p);
  const extra = el('div', 'agextra', null, p);
  [['4-6', '4–6'], ['7-9', '7–9'], ['10-12', '10+']].forEach(([k, t]) => {
    const b = el('button', 'btn pb' + (ST.age === k && ST.ageSet ? ' blue' : ''), t, row);
    b.onclick = () => {
      ST.age = k; ST.ageSet = true; save(); sfx.ok();
      if (k !== '7-9') { dim.remove(); return siteHome(); }
      // 7–9: сразу под возрастами — «читает / не читает» и кнопка (Анна, 15.12.2026)
      row.querySelectorAll('.btn').forEach(x => x.classList.toggle('blue', x === b));
      extra.innerHTML = '';
      el('p', '', 'Ребёнок уже читает по-английски?', extra);
      const sw = el('div', 'agesw', null, extra);
      const draw = () => { sw.innerHTML = ''; [[true, '📖 читает'], [false, '👂 не читает']].forEach(([v, t2]) => { el('button', ST.read === v ? 'on' : '', t2, sw).onclick = () => { ST.read = v; save(); draw(); }; }); };
      draw();
      el('button', 'btn pb ready', 'Поехали ▶', el('div', 'row agerow', null, extra)).onclick = () => { dim.remove(); siteHome(); };
    };
  });
}
/* урок и конкурс открываются в новом окне (Анна, 17.12.2026); «← Назад» там закрывает окно */
const PAGE_Q = new URLSearchParams(location.search).get('page');
function openWin(page) {
  const q = new URLSearchParams(location.search); q.set('page', page);
  const w = window.open(page === 'contest' ? 'konkurs_demo.html' + (q.has('dev') ? '?dev' : '') : location.pathname + '?' + q.toString(), '_blank');
  if (!w) { PAGE_BACK = home; (page === 'lesson' ? lessonPage : contest)(); }   // окна запрещены — открываем здесь же
}
const splatShop = () => window.open('https://splatglobal.com/brands/youth', '_blank', 'noopener');
/* возраст и «читает» приходят из записи на лендинге или из ссылки в письме (?age=8&read=1), сами не спрашиваем (Анна, 23.12.2026) */
const isDev = () => ALL || /[?&]dev\b/.test(location.search);
const kidOf = () => { try { return JSON.parse(localStorage.getItem('splat_kid')); } catch (e) { return null; } };
function takeKid() {
  const q = new URLSearchParams(location.search), a = +q.get('age'); let k = kidOf();
  if (a >= 4 && a <= 12) { k = Object.assign({}, k, { age: a, read: q.get('read') === '1' }); try { localStorage.setItem('splat_kid', JSON.stringify(k)); } catch (e) {} }
  if (!k || !(k.age >= 4 && k.age <= 12)) return false;
  ST.age = k.age < 7 ? '4-6' : k.age < 10 ? '7-9' : '10-12'; ST.read = !!k.read; ST.ageSet = true; save(); return true;
}
function siteStart() {
  if (PAGE_Q === 'lesson' || PAGE_Q === 'contest') {
    PAGE_BACK = () => { window.close(); siteHome(); };
    return PAGE_Q === 'lesson' ? lessonPage() : contest();
  }
  if (isDev()) return ST.ageSet ? siteHome() : ageGate(false);
  if (Date.now() < new Date('2027-01-20T00:00:00+03:00')) return location.replace('start.html');   // игры открываются 20 января
  // начать можно до 3 февраля включительно; кто начал — доигрывает и после (Анна, 22.12.2026)
  const had = ST.ageSet;
  if (!had && Date.now() > new Date('2027-02-03T23:59:59+03:00')) return startClosed();
  if (takeKid() || had) return siteHome();
  location.replace('start.html#zapis');
}
function startClosed() {
  clear(); setBg('home_hero');
  const p = el('div', 'panel', null, el('div', 'dim'));
  el('h2', '', 'Набор в челлендж закончился', p); el('p', '', 'Начать можно было до 3 февраля. С 11 по 17 февраля голосуйте за рисунки участников!', p);
  const row = el('div', 'row', null, p);
  el('button', 'btn pb', '🏆 Конкурс', row).onclick = () => { try { localStorage.setItem('splat_konkurs_hi', '1'); } catch (e) {} openWin('contest'); };   // без «Ты прошёл челлендж!»
  el('button', 'btn pb sun', '🎁 Урок в подарок', row).onclick = () => openWin('lesson');
}
