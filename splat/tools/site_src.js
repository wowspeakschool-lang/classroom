/* ===== Сайт с челленджем (15.12.2026): главная, выбор возраста, страницы урока/тетрадки/конкурса =====
   Добавляется сборкой build_challenge.py --site. Регистрации пока нет: при первом входе — «Сколько тебе лет?» (Анна, 15.12.2026). */
const W5 = ['tooth', 'toothbrush', 'toothpaste', 'cup', 'penguin'];
// для коллег (?all) конкурс открыт сразу, будто челлендж пройден (Анна, 16.12.2026)
const contestOpen = () => ALL || daysDone() >= 7;
function siteHome() {
  clear(); setBg('home_hero');
  const top = el('div', 'top'); logo(top);
  const r = el('div', '', null, top); r.style.cssText = 'display:flex;gap:calc(var(--u)*1);align-items:center';
  el('button', 'tb', '👤 ' + A().title, r).onclick = () => ageGate(true);
  el('div', 'pill', `📋 ${daysDone()}/7`, r).title = 'Печати в трекере «7 дней здоровой улыбки»';
  el('button', 'tb', '📤 Поделиться', r).onclick = share;
  // заголовок, который цепляет маму (Анна, 17.12.2026: вариант 1), ниже мельче — что дарим
  el('div', 'headline', '<b class="hbig">Через 7 дней ребёнок сам покажет вам ванную — и назовёт всё по-английски</b>Дарим бесплатный урок английского от WowSpeak и SPLAT Kids и челлендж «7&nbsp;дней здоровой улыбки»&nbsp;🎁');
  btn('🎁 Записаться на бесплатный урок', 50, 92.5, 'sun lessonbtn ready', lessonPage);
  const S = (t, x, y) => { const e = el('div', 'sub', t); e.style.left = x + '%'; e.style.top = y + '%'; };
  btn('🎮 Играть', 19, 52, 'big', home);                S('Челлендж: чисти зубки<br>и собирай ванную пингвинёнка', 19, 59.5);
  btn('📒 Тетрадка пингвинёнка', 19, 72, 'big nb', notebook); S('Распечатай и играй', 19, 79);
  // конкурс открывается только после 7 дней челленджа (Анна, 15.12.2026)
  if (contestOpen()) { btn('🏆 Конкурс открыт!', 81, 62, 'big blue', contest); S('Нарисуй рисунок и расскажи по-английски —<br>приз ждёт тебя 🎁', 81, 69); }
  else { btn('🔒 Конкурс', 81, 62, 'big blue lockc', () => toast('Пройди 7 дней челленджа — и конкурс откроется 🏆')); S('Пройди 7 дней челленджа —<br>и конкурс откроется', 81, 69); }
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
function siteStart() { if (ST.ageSet) siteHome(); else ageGate(false); }
