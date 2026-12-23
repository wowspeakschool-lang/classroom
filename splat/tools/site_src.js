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
  else if (kidOf()) { const b = el('button', 'tb kidb', null, r); b.textContent = `👤 ${nm || 'Кто играет'} ▾`; b.onclick = kidMenu; }
  el('div', 'pill', `📋 ${daysDone()}/7`, r).title = 'Печати в трекере «7 дней здоровой улыбки»';
  if (kidOf()) el('button', 'tb', '🔔 Напоминания', r).onclick = botPanel;   // бот WowSpeak (Анна, 23.12.2026)
  el('button', 'tb', '📤 Поделиться', r).onclick = share;
  // заголовок, который цепляет маму (Анна, 17.12.2026: вариант 1), ниже мельче — что дарим
  // заголовок-стикер в стиле WowSpeak: розовая плашка (жёлтый овал убран — Анна, 17.12.2026: «обведено криво»), ярлык возраста (Анна, 17.12.2026, превью v2)
  el('div', 'headline', '<span class="agetag">4–12 лет</span><b class="hbig">Через 7 дней ребёнок сам покажет вам ванную —<br>и назовёт всё <span class="plq">по-английски</span></b>Индивидуальный урок в подарок от WowSpeak и SPLAT Kids + неделя весёлых заданий&nbsp;🎁');
  // одна главная кнопка «Играть»; урок, тетрадка и конкурс — внутри челленджа, на карте (Анна, 17.12.2026)
  btn('🎮 Играть', 50, 91, 'big ready playmain', home);   // внизу, с отступом от края — закрывает только лапки (Анна, 17.12.2026)
  ping();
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
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
const kidOf = () => LS('splat_kid');
/* несколько детей на одном устройстве (Анна, 23.12.2026): splat_kids — все, splat_kid — кто играет сейчас.
   n — номер ребёнка (от него зависит, где лежит прогресс), k — личный код из письма (для бота и второго ребёнка) */
const kidsOf = () => { const a = LS('splat_kids'), k = kidOf(); return a && a.length ? a : k ? [Object.assign({ n: 0 }, k)] : []; };
function putKid(kid) { const a = kidsOf(), i = a.findIndex(x => x.n === kid.n); if (i < 0) a.push(kid); else a[i] = kid; LS('splat_kids', a); LS('splat_kid', kid); }
const newN = a => a.length ? Math.max(...a.map(x => x.n)) + 1 : 0;
const API = 'https://app.wowspeak-online.ru/api/splat/';
const api = (path, body) => fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ tz: Intl.DateTimeFormat().resolvedOptions().timeZone }, body)) }).then(r => r.json());
const closedForNew = () => Date.now() > new Date('2027-02-03T23:59:59+03:00');
// сколько дней пройдено и играл ли сегодня — чтобы бот не напоминал зря; в ответ — имя и подключён ли бот
function ping() {
  const kid = kidOf(); if (isDev() || !kid || !kid.k) return;
  const n = daysDone();
  api('progress', { k: kid.k, days: n, today: !!n && DD()[n] === dayNo() }).then(j => {
    const now = kidOf(); if (!j.ok || !now || now.k !== kid.k) return;
    putKid(Object.assign(now, { bot: j.bot, child: now.child || j.child }));
    const b = document.querySelector('.kidb'); if (b) b.textContent = `👤 ${now.child} ▾`;
  }).catch(() => {});
}
function takeKid() {
  const q = new URLSearchParams(location.search), a = +q.get('age'), k = q.get('k'); let kid = kidOf();
  if (a >= 4 && a <= 12) {
    const read = q.get('read') === '1', all = kidsOf(), same = x => x.age === a && !!x.read === read;
    const old = all.find(x => k && x.k === k) || all.find(x => same(x) && (!k || !x.k));
    const was = kid ? kid.n || 0 : 0; kid = Object.assign({ n: newN(all) }, old, { age: a, read }, k ? { k } : {}); putKid(kid);
    history.replaceState(null, '', location.pathname);   // личный код не остаётся в адресе
    if (kid.n !== was) { location.reload(); return null; }   // прогресс другого ребёнка читается при загрузке
  }
  if (!kid || !(kid.age >= 4 && kid.age <= 12)) return false;
  ST.age = kid.age < 7 ? '4-6' : kid.age < 10 ? '7-9' : '10-12'; ST.read = !!kid.read; ST.ageSet = true; save(); return true;
}
const YRS = n => n + (n === 4 ? ' года' : ' лет');
const kidDays = x => { const s = LS('splat_ch2_proto' + (x.n ? '_' + x.n : '')) || {}, d = (s.done || {})[x.age < 7 ? '4-6' : x.age < 10 ? '7-9' : '10-12'] || {}; let n = 0; while (n < 7 && d[n + 1]) n++; return n; };
function sitePanel(title) {
  const dim = el('div', 'dim'), p = el('div', 'panel kp', null, dim); dim.onclick = e => { if (e.target === dim) dim.remove(); };
  const x = el('button', 'x', '✕', p); x.setAttribute('aria-label', 'Закрыть'); x.onclick = () => dim.remove(); el('h2', '', title, p); return p;
}
function kidMenu() {
  const p = sitePanel('Кто играет?'), box = el('div', 'nv', null, p), cur = kidOf().n || 0;
  kidsOf().forEach(x => { const b = el('button', 'btn pb' + (x.n === cur ? '' : ' w'), null, box); b.textContent = `${x.child || 'Ребёнок'}, ${YRS(x.age)} · ${kidDays(x)}/7`;
    b.onclick = () => { if (x.n === cur) return p.parentNode.remove(); LS('splat_kids', kidsOf()); LS('splat_kid', x); location.reload(); }; });
  if (!closedForNew()) el('button', 'btn pb p', '+ Добавить ребёнка', box).onclick = () => { p.parentNode.remove(); addKid(); };
}
function addKid() {
  const fam = kidsOf().find(x => x.k); if (!fam) return location.href = 'start.html#zapis';   // кода семьи нет — обычная запись
  const p = sitePanel('Добавить ребёнка'), f = el('form', 'nv', null, p);
  const nm = el('input', 'kf', null, f); nm.placeholder = 'Имя ребёнка'; nm.maxLength = 40; nm.autocomplete = 'off'; nm.setAttribute('aria-label', 'Имя ребёнка');
  const ag = el('select', 'kf', '<option value="">Возраст</option>' + [4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => `<option value="${n}">${YRS(n)}</option>`).join(''), f); ag.setAttribute('aria-label', 'Возраст ребёнка');
  const rd = el('select', 'kf', '<option value="">Уже читает по-английски?</option><option value="1">Да, читает</option><option value="0">Пока не читает</option>', f); rd.setAttribute('aria-label', 'Уже читает по-английски?'); rd.hidden = true;
  const mid = () => ag.value >= 7 && ag.value <= 9 && ag.value !== ''; ag.onchange = () => { rd.hidden = !mid(); };
  const er = el('p', 'ker', '', f); er.setAttribute('role', 'alert'); const go = el('button', 'btn pb p', 'Добавить', f); f.noValidate = true;
  f.oninput = () => { er.textContent = ''; };
  f.onsubmit = async e => { e.preventDefault(); const child = nm.value.trim(), age = +ag.value;
    if (child.length < 2) { er.textContent = 'Напишите имя ребёнка'; return nm.focus(); } if (!age) { er.textContent = 'Выберите возраст'; return ag.focus(); }
    if (mid() && !rd.value) { er.textContent = 'Отметьте, читает ли ребёнок'; return rd.focus(); }
    const read = age > 9 || (mid() && rd.value === '1'); go.disabled = true;
    try { const j = await api('register', { sibling: fam.k, child, age, read }); if (!j.ok) throw j;
      const all = kidsOf(), old = all.find(x => x.k === j.k); LS('splat_kids', all); putKid(Object.assign({ n: newN(all) }, old, { child, age, read, k: j.k })); location.reload();
    } catch (x) { go.disabled = false; er.textContent = (x && x.error) || 'Не получилось. Проверьте интернет и нажмите ещё раз'; } };
}
/* напоминания в боте WowSpeak — подключает родитель (Анна, 23.12.2026) */
const botLink = (app, k) => (app === 'tg' ? 'https://t.me/wowspeakschool_clients_bot' : 'https://max.ru/id503012208764_2_bot') + '?start=spl_' + k;
function botPanel() {
  const kid = kidOf(), p = sitePanel(kid.bot ? 'Напоминания включены' : 'Напомнить поиграть?'), t = el('p', 'np', null, p);
  if (!kid.k) { t.textContent = 'Откройте челлендж по ссылке из письма WowSpeak — тогда бот узнает, кому напоминать.'; return; }
  t.textContent = kid.bot ? 'Бот WowSpeak пишет каждый день в 18:00, если ребёнок ещё не играл. Отключить — команда /stop в боте.'
    : `Бот WowSpeak напишет родителю каждый день в 18:00, если сегодня ещё не играли. Участник: ${kid.child || 'ваш ребёнок'}`;
  const box = el('div', 'nv', null, p); if (kid.bot) return el('button', 'btn pb', 'Хорошо', box).onclick = () => p.parentNode.remove();
  [['tg', 'Telegram', ''], ['max', 'MAX', ' p']].forEach(([a, n, c]) => { const l = el('a', 'btn pb' + c, n, box); l.href = botLink(a, kid.k); l.target = '_blank'; l.rel = 'noopener'; l.onclick = () => p.parentNode.remove(); });
}
function siteStart() {
  if (PAGE_Q === 'lesson' || PAGE_Q === 'contest') {
    PAGE_BACK = () => { window.close(); siteHome(); };
    return PAGE_Q === 'lesson' ? lessonPage() : contest();
  }
  if (isDev()) return ST.ageSet ? siteHome() : ageGate(false);
  if (Date.now() < new Date('2027-01-20T00:00:00+03:00')) return location.replace('start.html');   // игры открываются 20 января
  // начать можно до 3 февраля включительно; кто начал — доигрывает и после (Анна, 22.12.2026)
  const had = ST.ageSet || kidsOf().some(x => kidDays(x));
  if (!had && Date.now() > new Date('2027-02-03T23:59:59+03:00')) return startClosed();
  const took = takeKid(); if (took === null) return;
  if (took || had) return siteHome();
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
