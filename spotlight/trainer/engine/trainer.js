/* Тренажёр грамматики Spotlight — движок (один на все уроки).
 * Работает с file:// без сервера: данные подключаются тегом <script>, не fetch.
 *
 * Страница урока:  <div id="app"></div> + lessons/spN/<slug>.js (window.LESSON) + этот файл.
 * Страница класса: <div id="app" data-page="class" data-grade="N"> + catalog.js + этот файл.
 * Список классов:  <div id="app" data-page="index"> + catalog.js + этот файл.
 *
 * window.LESSON = {
 *   id, grade, group: "7-9" | "10+", module, topic, title,
 *   video: "7+/файл.mp4"          — путь в бакете Webinars (необязательно; не загрузилось — блок скрыт),
 *   memo: { rule, table: {title?, head:[], rows:[[]]}, tables?: [таблица…], mistakes?: [{bad, good, why?}], remember?, note, examples: [{en, ru}] },
 *     разметка в любом тексте: *жирный*, {g:…} зелёный, {b:…} синий, {o:…} оранжевый, {p:…} фиолетовый, {r:…} красный, {x:…} ошибка (красный, зачёркнуто).
 *     Первая ячейка шапки пустая ('') — первый столбец становится шапкой строк.
 *   exercises: [{ type, title, say, hint, items: [ {...поля типа..., retry: {...то же без retry} } ] }]
 * }
 * В текстах *так* — жирным; ___ — место пропуска. Поля по типам:
 *   choice    {q, opts: [{t, ok: true, why}, {t, why}, ...]}   — q без ___ → варианты-предложения
 *   gap       {q: "... ___ ...", answers: [...], why, wrong: [{a: [...], why}], other}
 *   transform {src, task, answers: [...], why, wrong: [{a: [...], why}], other}
 *   order     {ru, words: [...в правильном порядке], extra: [...лишние], answer, alt: [...],
 *              why, wrong: [{a: "строка", why}], extraWhy: {"слово": why}, other}
 *   match     {pairs: [{l, r, why}]}                  — правые значения уникальны
 *   sort      {cols: [...], cards: [{t, c: индекс столбца, why}], why}
 *   fix       {s, bad: индекс слова, fix: [...], opts: [...] (кнопки вместо ввода), why,
 *              wrong: [{a: [...], why}], pick: {"индекс": why}}
 *   truefalse {q, rows: [{s, ok: true|false, why, brief}], labels: ["Верно","Неверно"], why}
 *              — 3–6 утверждений; why — почему так (показ при ошибке), brief — коротко при верном ответе
 *   highlight {task, text: "слова через пробел", ok: [индексы слов], notes: {"индекс": why}, why}
 *              — индекс = номер слова в text.split(' ') с 0; знаки по краям слова к нему не относятся
 *   dialogue  {names: ["Tom", "Ann"], scene, lines: [{who: 0|1, t}, {who, t: "... ___ ...", opts: [{t, ok: true, why}, {t, why}]}], why}
 *   odd       {q, cards: [{t, ok: true, why: "почему лишнее"}, {t, why: "почему подходит"}, ...], why}
 * Балл за задание: 1 (match/sort/truefalse/dialogue — доля верных; highlight — (попадания − лишние нажатия) / нужные;
 * fix — 0,5, если ошибка найдена, но исправлена неверно), с подсказкой — половина.
 * Ошибки → раунд «Исправь свои ошибки» на item.retry.
 */
(function () {
  'use strict';

  var VIDEO_BASE = 'https://vtcxghsqymwkyiogpndf.supabase.co/storage/v1/object/public/Webinars/';
  var STORE = 'sptrainer.v1.';

  /* ---------- хранилище ---------- */
  function load(id) {
    try { var s = window.localStorage.getItem(STORE + id); return s ? JSON.parse(s) : null; }
    catch (e) { return null; }
  }
  function save(id, v) {
    try { window.localStorage.setItem(STORE + id, JSON.stringify(v)); } catch (e) { /* приватный режим */ }
  }

  /* ---------- утилиты ---------- */
  function h(tag, props) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'html') n.innerHTML = v;
        else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) add(n, arguments[i]);
    return n;
  }
  function add(n, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(n, x); }); return; }
    n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  // *жирный* → <b>; остальное экранируется
  function fmt(s) {
    // *жирный*; цвета: {g:зелёный} {b:синий} {o:оранжевый} {p:фиолетовый} {r:красный} {x:ошибка — красный, зачёркнуто}
    return esc(s == null ? '' : s).replace(/\*([^*]+)\*/g, '<b>$1</b>')
      .replace(/\{([gbopxr]):([^{}]+)\}/g, '<span class="c-$1">$2</span>');
  }
  function apos(s) { return String(s).replace(/[‘’ʼ`´]/g, "'"); }
  // гибкая проверка: регистр, пробелы, знаки препинания, разные апострофы
  function norm(s) {
    return apos(s == null ? '' : s).toLowerCase()
      .replace(/[.,!?;:"«»“”]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function words(s) { var n = norm(s); return n ? n.split(' ') : []; }
  function seedOf(str) {
    var x = 2166136261;
    for (var i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619); }
    return x >>> 0;
  }
  function rng(seed) {
    var a = seed || 1;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // перемешать индексы 0..n-1 так, чтобы порядок не совпал с исходным (если n > 1)
  function shuffled(n, key) {
    var r = rng(seedOf(key)), idx, tries = 0;
    do {
      idx = [];
      for (var i = 0; i < n; i++) idx.push(i);
      for (var j = n - 1; j > 0; j--) {
        var k = Math.floor(r() * (j + 1)); var t = idx[j]; idx[j] = idx[k]; idx[k] = t;
      }
      tries++;
    } while (n > 1 && tries < 20 && idx.every(function (v, i) { return v === i; }));
    return idx;
  }
  // какие элементы a входят в наибольшую общую подпоследовательность с b
  function lcs(a, b) {
    var n = a.length, m = b.length, d = [], i, j;
    for (i = 0; i <= n; i++) { d.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--)
      d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    var keepA = new Array(n).fill(false), keepB = new Array(m).fill(false);
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { keepA[i] = true; keepB[j] = true; i++; j++; }
      else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++;
    }
    return { a: keepA, b: keepB, len: d[0][0] };
  }
  function num(x) {
    var r = Math.round(x * 10) / 10;
    return String(r).replace('.', ',');
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function q(s) { return '«' + esc(s) + '»'; }
  // «ответ» + точка, если в самом ответе нет знака в конце
  function qd(s) { return q(s) + (/[.?!]$/.test(String(s)) ? ' ' : '. '); }

  /* строка обратной связи */
  function line(kind, html) {
    var icon = { ok: '✓', bad: '✗', info: '•' }[kind];
    return h('p', { class: 'fb fb-' + kind }, h('span', { class: 'fb-icon', 'aria-hidden': 'true' }, icon),
      h('span', { html: html }));
  }
  // ответ ученика словами: лишние/неверные слова — красным
  function diffView(user, answer) {
    var uw = String(user).trim().split(/\s+/), aw = words(answer);
    var m = lcs(uw.map(function (w) { return norm(w); }), aw);
    return uw.map(function (w, i) {
      return '<span class="' + (m.a[i] ? 'w-ok' : 'w-bad') + '">' + esc(w) + '</span>';
    }).join(' ');
  }
  function bestAnswer(user, answers) {
    var uw = words(user), best = answers[0], bl = -1;
    answers.forEach(function (a) { var l = lcs(uw, words(a)).len; if (l > bl) { bl = l; best = a; } });
    return best;
  }
  // предложение с пропуском ___ → узлы
  function withGap(text, gapNode) {
    var parts = String(text).split('___');
    var out = [h('span', { html: fmt(parts[0]) })];
    if (parts.length > 1) { out.push(gapNode); out.push(h('span', { html: fmt(parts.slice(1).join('___')) })); }
    return out;
  }

  /* =========================================================
   * Типы заданий. Каждый получает (item, body, ctx) и возвращает
   * { ready(): bool, check(): {frac: 0..1, fb: [узлы]} }.
   * ctx.changed() — ответ изменился; ctx.submit() — Enter.
   * ======================================================= */
  var TYPES = {};

  /* --- choice: выбор варианта --- */
  TYPES.choice = function (it, body, ctx) {
    var sel = -1, locked = false;
    var hasGap = String(it.q || '').indexOf('___') >= 0;
    var gap = h('span', { class: 'gap' }, '…');
    if (it.q) body.appendChild(h('div', { class: 'q' }, hasGap ? withGap(it.q, gap) : h('span', { html: fmt(it.q) })));
    var long = it.opts.some(function (o) { return o.t.length > 18; });
    var box = h('div', { class: 'opts' + (long ? ' opts-long' : '') });
    var btns = [];
    shuffled(it.opts.length, (it.q || '') + it.opts.map(function (o) { return o.t; }).join('|')).forEach(function (i) {
      var b = h('button', { type: 'button', class: 'opt', html: fmt(it.opts[i].t) });
      b.addEventListener('click', function () {
        if (locked) return;
        sel = i;
        btns.forEach(function (x) { if (x) x.classList.toggle('sel', x === b); });
        gap.innerHTML = fmt(it.opts[i].fill !== undefined ? it.opts[i].fill || '—' : it.opts[i].t);
        gap.classList.add('filled');
        ctx.changed();
      });
      btns[i] = b; box.appendChild(b);
    });
    body.appendChild(box);
    return {
      ready: function () { return sel >= 0; },
      check: function () {
        locked = true;
        var ci = it.opts.findIndex(function (o) { return o.ok; });
        var ok = sel === ci;
        btns.forEach(function (b) { b.disabled = true; });
        btns[ci].classList.add('right');
        if (!ok) btns[sel].classList.add('wrong');
        gap.classList.add(ok ? 'right' : 'wrong');
        var c = it.opts[ci], s = it.opts[sel];
        var fb = ok ? [line('ok', fmt(c.why))]
          : [line('bad', 'Твой ответ: ' + qd(s.t) + fmt(s.why)),
             line('ok', 'Правильно: ' + qd(c.t) + fmt(c.why))];
        return { frac: ok ? 1 : 0, fb: fb };
      }
    };
  };

  /* общая проверка введённого текста (gap, transform) */
  function textResult(it, value, input) {
    var v = norm(value);
    var ok = it.answers.some(function (a) { return norm(a) === v; });
    input.readOnly = true;
    input.classList.add(ok ? 'right' : 'wrong');
    var main = it.answers[0];
    var alts = it.answers.slice(1).filter(function (a) { return norm(a) !== norm(main); });
    var altTxt = alts.length ? ' <span class="alt">Можно и так: ' + alts.map(function (a) { return q(a.replace(/\.$/, '')); }).join(', ') + '.</span>' : '';
    if (ok) return { frac: 1, fb: [line('ok', fmt(it.why) + altTxt)] };
    var known = (it.wrong || []).find(function (w) { return w.a.some(function (a) { return norm(a) === v; }); });
    var why = known ? known.why : (it.other || 'Так не получится — сравни с правильным ответом.');
    var target = bestAnswer(value, it.answers);
    return {
      frac: 0,
      fb: [line('bad', 'Твой ответ: <span class="diff">' + diffView(value, target) + '</span>' + (/[.?!]$/.test(value.trim()) ? ' ' : '. ') + fmt(why)),
           line('ok', 'Правильно: ' + qd(main) + fmt(it.why) + altTxt)]
    };
  }

  /* --- gap: вписать слово/форму в пропуск --- */
  TYPES.gap = function (it, body, ctx) {
    var longest = it.answers.reduce(function (m, a) { return Math.max(m, a.length); }, 4);
    var inp = h('input', {
      type: 'text', class: 'gap-input', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off',
      spellcheck: 'false', 'aria-label': 'Ответ', size: String(Math.min(longest + 2, 22))
    });
    inp.addEventListener('input', ctx.changed);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ctx.submit(); });
    body.appendChild(h('div', { class: 'q' }, withGap(it.q, inp)));
    return {
      ready: function () { return inp.value.trim() !== ''; },
      check: function () { return textResult(it, inp.value, inp); }
    };
  };

  /* --- transform: переделать предложение --- */
  TYPES.transform = function (it, body, ctx) {
    body.appendChild(h('div', { class: 'q' }, h('span', { html: fmt(it.src) })));
    if (it.task) body.appendChild(h('div', { class: 'task-note', html: fmt(it.task) }));
    var inp = h('input', {
      type: 'text', class: 'line-input', autocomplete: 'off', autocapitalize: 'sentences', autocorrect: 'off',
      spellcheck: 'false', 'aria-label': 'Твой вариант', placeholder: 'Напиши предложение'
    });
    inp.addEventListener('input', ctx.changed);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ctx.submit(); });
    body.appendChild(inp);
    return {
      ready: function () { return inp.value.trim() !== ''; },
      check: function () { return textResult(it, inp.value, inp); }
    };
  };

  /* --- order: собрать предложение из слов (нажатием, без перетаскивания) --- */
  TYPES.order = function (it, body, ctx) {
    var locked = false;
    var end = (/[.?!]$/.exec(it.answer) || [''])[0];
    var chips = it.words.map(function (t) { return { t: t, extra: false }; })
      .concat((it.extra || []).map(function (t) { return { t: t, extra: true }; }));
    var mix = shuffled(chips.length, it.answer + '|' + chips.length);
    var lineIds = [];
    if (it.ru) body.appendChild(h('div', { class: 'ru-hint', html: fmt(it.ru) }));
    var lineBox = h('div', { class: 'order-line', 'aria-label': 'Твоё предложение' });
    var pool = h('div', { class: 'order-pool' });
    body.appendChild(lineBox); body.appendChild(pool);
    var nodes = chips.map(function (c, i) {
      var b = h('button', { type: 'button', class: 'chip' }, c.t);
      b.addEventListener('click', function () {
        if (locked) return;
        var p = lineIds.indexOf(i);
        if (p >= 0) lineIds.splice(p, 1); else lineIds.push(i);
        draw(); ctx.changed();
      });
      return b;
    });
    var endNode = h('span', { class: 'order-end' }, end);
    var placeholder = h('span', { class: 'order-ph' }, 'Нажимай на слова по порядку');
    function draw() {
      lineBox.innerHTML = ''; pool.innerHTML = '';
      if (!lineIds.length) lineBox.appendChild(placeholder);
      lineIds.forEach(function (id, k) {
        nodes[id].textContent = k === 0 ? cap(chips[id].t) : chips[id].t;
        lineBox.appendChild(nodes[id]);
      });
      if (lineIds.length) lineBox.appendChild(endNode);
      mix.forEach(function (id) {
        if (lineIds.indexOf(id) < 0) { nodes[id].textContent = chips[id].t; pool.appendChild(nodes[id]); }
      });
    }
    draw();
    return {
      ready: function () { return lineIds.length >= it.words.length; },
      check: function () {
        locked = true;
        nodes.forEach(function (n) { n.disabled = true; });
        var user = lineIds.map(function (id) { return chips[id].t; }).join(' ');
        var ok = [it.answer].concat(it.alt || []).some(function (a) { return norm(a) === norm(user); });
        var m = lcs(lineIds.map(function (id) { return norm(chips[id].t); }), it.words.map(norm));
        lineIds.forEach(function (id, k) {
          nodes[id].classList.add(ok || (m.a[k] && !chips[id].extra) ? 'right' : 'wrong');
        });
        lineBox.classList.add(ok ? 'right' : 'wrong');
        var userTxt = cap(user) + end;
        if (ok) return { frac: 1, fb: [line('ok', fmt(it.why))] };
        var known = (it.wrong || []).find(function (w) { return norm(w.a) === norm(user); });
        var usedExtra = lineIds.filter(function (id) { return chips[id].extra; }).map(function (id) { return chips[id].t; });
        var why = known ? known.why
          : usedExtra.length && it.extraWhy && it.extraWhy[usedExtra[0]] ? it.extraWhy[usedExtra[0]]
          : (it.other || 'Слова стоят не в том порядке.');
        return {
          frac: 0,
          fb: [line('bad', 'Твой ответ: ' + qd(userTxt) + fmt(why)),
               line('ok', 'Правильно: ' + qd(it.answer) + fmt(it.why))]
        };
      }
    };
  };

  /* --- match: сопоставить (нажать слева, потом справа) --- */
  TYPES.match = function (it, body, ctx) {
    var n = it.pairs.length, pairOf = new Array(n).fill(-1), act = null, locked = false;
    var order = shuffled(n, it.pairs.map(function (p) { return p.l + p.r; }).join('|'));
    var L = [], R = [];
    body.appendChild(h('div', { class: 'how' }, 'Нажми на левую карточку, потом на подходящую правую.'));
    var colL = h('div', { class: 'm-col' }), colR = h('div', { class: 'm-col' });
    body.appendChild(h('div', { class: 'match' }, colL, colR));
    it.pairs.forEach(function (p, i) {
      L[i] = h('button', { type: 'button', class: 'm-card' }, h('span', { class: 'm-badge' }, String(i + 1)), h('span', { html: fmt(p.l) }));
      L[i].addEventListener('click', function () { tap('l', i); });
      colL.appendChild(L[i]);
    });
    order.forEach(function (j) {
      R[j] = h('button', { type: 'button', class: 'm-card' }, h('span', { class: 'm-badge' }, ''), h('span', { html: fmt(it.pairs[j].r) }));
      R[j].addEventListener('click', function () { tap('r', j); });
      colR.appendChild(R[j]);
    });
    function tap(side, i) {
      if (locked) return;
      if (act && act.side !== side) {
        var l = side === 'l' ? i : act.i, r = side === 'r' ? i : act.i;
        for (var k = 0; k < n; k++) if (pairOf[k] === r) pairOf[k] = -1;
        pairOf[l] = r; act = null;
      } else if (act && act.i === i) act = null;
      else act = { side: side, i: i };
      draw(); ctx.changed();
    }
    function draw() {
      for (var i = 0; i < n; i++) {
        L[i].className = 'm-card' + (pairOf[i] >= 0 ? ' paired p' + (i % 6) : '') + (act && act.side === 'l' && act.i === i ? ' sel' : '');
        var owner = pairOf.indexOf(i);
        R[i].className = 'm-card' + (owner >= 0 ? ' paired p' + (owner % 6) : '') + (act && act.side === 'r' && act.i === i ? ' sel' : '');
        R[i].firstChild.textContent = owner >= 0 ? String(owner + 1) : '';
      }
    }
    draw();
    return {
      ready: function () { return pairOf.every(function (v) { return v >= 0; }); },
      check: function () {
        locked = true;
        var good = 0, fb = [];
        for (var i = 0; i < n; i++) {
          L[i].disabled = true; R[i].disabled = true;
          var ok = pairOf[i] === i;
          if (ok) good++;
          L[i].classList.add(ok ? 'right' : 'wrong');
          R[pairOf[i]].classList.add(ok ? 'right' : 'wrong');
        }
        for (i = 0; i < n; i++) {
          var p = it.pairs[i];
          if (pairOf[i] === i) fb.push(line('ok', '<b>' + fmt(p.l) + '</b> — ' + fmt(p.r) + (/[.?!]$/.test(p.r) ? ' ' : '. ') + fmt(p.why)));
          else fb.push(line('bad', '<b>' + fmt(p.l) + '</b> — не ' + q(it.pairs[pairOf[i]].r.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) +
            ', а ' + q(p.r.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + '. ' + fmt(p.why)));
        }
        return { frac: good / n, fb: fb };
      }
    };
  };

  /* --- sort: разложить по столбикам --- */
  TYPES.sort = function (it, body, ctx) {
    var n = it.cards.length, place = new Array(n).fill(-1), sel = -1, locked = false;
    var mix = shuffled(n, it.cards.map(function (c) { return c.t; }).join('|'));
    body.appendChild(h('div', { class: 'how' }, 'Нажми на карточку, потом на столбик.'));
    var pool = h('div', { class: 's-pool' });
    pool.addEventListener('click', function (e) {
      if (locked || e.target !== pool || sel < 0) return;
      place[sel] = -1; sel = -1; draw(); ctx.changed();
    });
    var cols = it.cols.map(function (name, c) {
      var list = h('div', { class: 's-list' });
      var col = h('div', { class: 's-col', role: 'button', tabindex: '0' },
        h('div', { class: 's-head', html: fmt(name) }), list);
      function drop() {
        if (locked || sel < 0) return;
        place[sel] = c; sel = -1; draw(); ctx.changed();
      }
      col.addEventListener('click', function (e) { if (e.target.closest('.s-card')) return; drop(); });
      col.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(); } });
      return { col: col, list: list };
    });
    var cardNodes = it.cards.map(function (cd, i) {
      var b = h('button', { type: 'button', class: 's-card', html: fmt(cd.t) });
      b.addEventListener('click', function () {
        if (locked) return;
        sel = sel === i ? -1 : i; draw();
      });
      return b;
    });
    body.appendChild(pool);
    body.appendChild(h('div', { class: 's-cols s-cols-' + it.cols.length }, cols.map(function (c) { return c.col; })));
    function draw() {
      mix.forEach(function (i) {
        cardNodes[i].classList.toggle('sel', sel === i);
        (place[i] < 0 ? pool : cols[place[i]].list).appendChild(cardNodes[i]);
      });
      pool.classList.toggle('empty', place.every(function (p) { return p >= 0; }));
      cols.forEach(function (c) { c.col.classList.toggle('target', sel >= 0); });
    }
    draw();
    return {
      ready: function () { return place.every(function (p) { return p >= 0; }); },
      check: function () {
        locked = true;
        var good = 0, bad = [];
        cols.forEach(function (c) { c.col.classList.remove('target'); });
        it.cards.forEach(function (cd, i) {
          cardNodes[i].disabled = true;
          var ok = place[i] === cd.c;
          cardNodes[i].classList.add(ok ? 'right' : 'wrong');
          if (ok) good++; else bad.push(cd);
        });
        var fb = bad.map(function (cd) {
          return line('bad', q(cd.t.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + ' — в столбик ' + q(it.cols[cd.c].replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + '. ' + fmt(cd.why));
        });
        if (!bad.length) fb.push(line('ok', 'Все карточки на своих местах.'));
        if (it.why) fb.push(line('info', fmt(it.why)));
        return { frac: good / n, fb: fb };
      }
    };
  };

  /* --- fix: найти слово-ошибку и исправить --- */
  TYPES.fix = function (it, body, ctx) {
    var toks = it.s.split(' '), sel = -1, opt = -1, locked = false;
    var split = function (t) { var m = /^(.*?)([.,!?]*)$/.exec(t); return { core: m[1], tail: m[2] }; };
    body.appendChild(h('div', { class: 'how' }, 'Нажми на слово с ошибкой, потом исправь его.'));
    var sent = h('div', { class: 'q fix-sent' });
    var tNodes = toks.map(function (t, i) {
      var b = h('button', { type: 'button', class: 'tok' }, t);
      b.addEventListener('click', function () {
        if (locked) return;
        sel = i;
        tNodes.forEach(function (x) { x.classList.toggle('sel', x === b); });
        area.hidden = false;
        label.innerHTML = 'Как правильно вместо ' + q(split(t).core) + '?';
        if (inp) inp.focus();
        ctx.changed();
      });
      sent.appendChild(b); sent.appendChild(document.createTextNode(' '));
      return b;
    });
    body.appendChild(sent);
    var label = h('div', { class: 'fix-label' });
    var area = h('div', { class: 'fix-area', hidden: true }, label);
    var inp = null, oBtns = [];
    if (it.opts) {
      var box = h('div', { class: 'opts' });
      shuffled(it.opts.length, it.s + it.opts.join('|')).forEach(function (i) {
        var b = h('button', { type: 'button', class: 'opt' }, it.opts[i]);
        b.addEventListener('click', function () {
          if (locked) return;
          opt = i; oBtns.forEach(function (x) { if (x) x.classList.toggle('sel', x === b); }); ctx.changed();
        });
        oBtns[i] = b; box.appendChild(b);
      });
      area.appendChild(box);
    } else {
      inp = h('input', { type: 'text', class: 'gap-input', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Исправление', size: '14' });
      inp.addEventListener('input', ctx.changed);
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ctx.submit(); });
      area.appendChild(inp);
    }
    body.appendChild(area);
    function value() { return it.opts ? (opt >= 0 ? it.opts[opt] : '') : inp.value; }
    return {
      ready: function () { return sel >= 0 && value().trim() !== ''; },
      check: function () {
        locked = true;
        tNodes.forEach(function (b) { b.disabled = true; });
        oBtns.forEach(function (b) { if (b) b.disabled = true; });
        if (inp) inp.readOnly = true;
        var v = value(), bad = toks[it.bad], parts = split(bad);
        var fixOk = it.fix.some(function (f) { return norm(f) === norm(v); });
        var fixed = toks.map(function (t, i) { return i === it.bad ? '*' + it.fix[0] + split(t).tail + '*' : t; }).join(' ');
        var fixLine = line('ok', 'Правильно: ' + fmt(fixed) + ' ' + fmt(it.why));
        if (sel === it.bad && fixOk) {
          tNodes[sel].classList.add('right');
          tNodes[sel].textContent = it.fix[0] + parts.tail;
          if (inp) inp.classList.add('right'); else oBtns[opt].classList.add('right');
          return { frac: 1, fb: [fixLine] };
        }
        if (sel === it.bad) {
          tNodes[sel].classList.add('found');
          if (inp) inp.classList.add('wrong'); else oBtns[opt].classList.add('wrong');
          var known = (it.wrong || []).find(function (w) { return w.a.some(function (a) { return norm(a) === norm(v); }); });
          return {
            frac: 0.5,
            fb: [line('bad', 'Ошибку нашёл(-ла) верно, но исправление ' + q(v) + ' не подходит. ' + fmt(known ? known.why : '')),
                 fixLine]
          };
        }
        tNodes[sel].classList.add('wrong');
        tNodes[it.bad].classList.add('missed');
        var pickWhy = it.pick && it.pick[String(sel)] ? ' ' + fmt(it.pick[String(sel)]) : '';
        return {
          frac: 0,
          fb: [line('bad', 'Слово ' + q(split(toks[sel]).core) + ' здесь стоит правильно.' + pickWhy +
                ' Ошибка в слове ' + q(parts.core) + '.'), fixLine]
        };
      }
    };
  };

  /* --- truefalse: серия утверждений «Верно / Неверно» --- */
  TYPES.truefalse = function (it, body, ctx) {
    var labels = it.labels || ['Верно', 'Неверно'];
    var ans = new Array(it.rows.length).fill(null), locked = false, rows = [];
    if (it.q) body.appendChild(h('div', { class: 'q', html: fmt(it.q) }));
    var list = h('div', { class: 'tf-list' });
    it.rows.forEach(function (r, i) {
      var bYes = h('button', { type: 'button', class: 'opt tf-btn tf-yes' }, labels[0]);
      var bNo = h('button', { type: 'button', class: 'opt tf-btn tf-no' }, labels[1]);
      var row = h('div', { class: 'tf-row' },
        h('div', { class: 'tf-s' }, h('span', { class: 'tf-n' }, (i + 1) + '.'), h('span', { html: fmt(r.s) })),
        h('div', { class: 'tf-btns' }, bYes, bNo));
      function pick(v) {
        if (locked) return;
        ans[i] = v;
        bYes.classList.toggle('sel', v === true); bNo.classList.toggle('sel', v === false);
        ctx.changed();
      }
      bYes.addEventListener('click', function () { pick(true); });
      bNo.addEventListener('click', function () { pick(false); });
      rows.push({ row: row, yes: bYes, no: bNo });
      list.appendChild(row);
    });
    body.appendChild(list);
    return {
      ready: function () { return ans.every(function (a) { return a !== null; }); },
      check: function () {
        locked = true;
        var good = 0, fb = [];
        it.rows.forEach(function (r, i) {
          var R = rows[i], ok = ans[i] === !!r.ok;
          R.yes.disabled = true; R.no.disabled = true;
          R.yes.classList.remove('sel'); R.no.classList.remove('sel');
          var picked = ans[i] ? R.yes : R.no, right = r.ok ? R.yes : R.no;
          right.classList.add('right');
          if (!ok) picked.classList.add('wrong');
          R.row.classList.add(ok ? 'tf-ok' : 'tf-bad');
          var truth = r.ok ? labels[0] : labels[1];
          var s = q(r.s.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' '));
          if (ok) { good++; fb.push(line('ok', s + ' — ' + esc(truth.toLowerCase()) + '. ' + fmt(r.brief || r.why))); }
          else fb.push(line('bad', s + ' — не ' + esc(labels[ans[i] ? 0 : 1].toLowerCase()) + ', а <b>' + esc(truth.toLowerCase()) + '</b>. ' + fmt(r.why)));
        });
        if (it.why) fb.push(line('info', fmt(it.why)));
        return { frac: good / it.rows.length, fb: fb };
      }
    };
  };

  /* --- highlight: отметить в тексте все слова по заданию --- */
  // слово текста: «ядро» — кнопка, кавычки/скобки и знаки препинания по краям — просто текст
  function tokParts(t) {
    var m = /^([("«“]*)(.*?)([.,!?;:)»”"]*)$/.exec(t);
    if (!m[2]) return { lead: '', core: t, tail: '' };
    return { lead: m[1], core: m[2], tail: m[3] };
  }
  TYPES.highlight = function (it, body, ctx) {
    var toks = it.text.split(' '), picked = {}, locked = false, nodes = [];
    var okSet = {}; it.ok.forEach(function (i) { okSet[i] = true; });
    var notes = it.notes || {};
    if (it.task) body.appendChild(h('div', { class: 'task-note hl-task', html: fmt(it.task) }));
    body.appendChild(h('div', { class: 'how' }, 'Нажимай на слова. Нажмёшь ещё раз — отметка снимется.'));
    var box = h('div', { class: 'q hl-text' });
    toks.forEach(function (t, i) {
      var p = tokParts(t);
      if (p.lead) box.appendChild(document.createTextNode(p.lead));
      var b = h('button', { type: 'button', class: 'hl-w' }, p.core);
      b.addEventListener('click', function () {
        if (locked) return;
        if (picked[i]) delete picked[i]; else picked[i] = true;
        b.classList.toggle('sel', !!picked[i]);
        b.setAttribute('aria-pressed', picked[i] ? 'true' : 'false');
        ctx.changed();
      });
      nodes[i] = b;
      box.appendChild(b);
      box.appendChild(document.createTextNode(p.tail + (i < toks.length - 1 ? ' ' : '')));
    });
    body.appendChild(box);
    return {
      ready: function () { return Object.keys(picked).length > 0; },
      check: function () {
        locked = true;
        var hits = 0, falseTaps = [], missed = [], fb = [];
        nodes.forEach(function (b, i) {
          b.disabled = true; b.classList.remove('sel');
          if (picked[i] && okSet[i]) { hits++; b.classList.add('right'); }
          else if (picked[i]) { falseTaps.push(i); b.classList.add('wrong'); }
          else if (okSet[i]) { missed.push(i); b.classList.add('missed'); }
        });
        var w = function (i) { return q(tokParts(toks[i]).core); };
        var note = function (i) { return notes[String(i)] ? ' ' + fmt(notes[String(i)]) : ''; };
        falseTaps.forEach(function (i) { fb.push(line('bad', w(i) + ' — отмечать не нужно.' + note(i))); });
        missed.forEach(function (i) { fb.push(line('bad', w(i) + ' — пропущено, его нужно было отметить.' + note(i))); });
        if (!falseTaps.length && !missed.length) fb.push(line('ok', 'Все нужные слова отмечены: ' + it.ok.map(w).join(', ') + '.'));
        else fb.push(line('ok', 'Нужно было отметить: ' + it.ok.map(w).join(', ') + '.'));
        if (it.why) fb.push(line('info', fmt(it.why)));
        var frac = Math.max(0, hits - falseTaps.length) / it.ok.length;
        return { frac: frac, fb: fb };
      }
    };
  };

  /* --- dialogue: мини-диалог в «пузырях», в части реплик — выбор варианта --- */
  TYPES.dialogue = function (it, body, ctx) {
    var gaps = [], locked = false;
    if (it.scene) body.appendChild(h('div', { class: 'ru-hint', html: fmt(it.scene) }));
    var chat = h('div', { class: 'chat' });
    it.lines.forEach(function (ln, li) {
      var who = ln.who === 1 ? 1 : 0, name = it.names[who];
      var bubble = h('div', { class: 'bubble' });
      var msg = h('div', { class: 'msg msg-' + who },
        h('div', { class: 'ava', 'aria-hidden': 'true' }, String(name).charAt(0).toUpperCase()),
        h('div', { class: 'msg-col' }, h('div', { class: 'msg-name' }, name), bubble));
      if (!ln.opts) {
        bubble.appendChild(h('span', { html: fmt(ln.t) }));
      } else {
        var g = { ln: ln, sel: -1, btns: [], node: h('span', { class: 'gap' }, '…'), name: name };
        bubble.appendChild(h('div', { class: 'bubble-t' }, withGap(ln.t, g.node)));
        var box = h('div', { class: 'opts bubble-opts' });
        shuffled(ln.opts.length, ln.t + ln.opts.map(function (o) { return o.t; }).join('|')).forEach(function (i) {
          var b = h('button', { type: 'button', class: 'opt', html: fmt(ln.opts[i].t) });
          b.addEventListener('click', function () {
            if (locked) return;
            g.sel = i;
            g.btns.forEach(function (x) { if (x) x.classList.toggle('sel', x === b); });
            g.node.innerHTML = fmt(ln.opts[i].t);
            g.node.classList.add('filled');
            // краткая форма ('ll, 've…) прижимается к слову перед пропуском
            g.node.style.marginLeft = /^'/.test(ln.opts[i].t) ? '-0.3em' : '';
            ctx.changed();
          });
          g.btns[i] = b; box.appendChild(b);
        });
        bubble.appendChild(box);
        msg.classList.add('has-gap');
        gaps.push(g);
      }
      chat.appendChild(msg);
    });
    body.appendChild(chat);
    return {
      ready: function () { return gaps.every(function (g) { return g.sel >= 0; }); },
      check: function () {
        locked = true;
        var good = 0, fb = [];
        gaps.forEach(function (g) {
          var ci = g.ln.opts.findIndex(function (o) { return o.ok; }), ok = g.sel === ci;
          g.btns.forEach(function (b) { b.disabled = true; b.classList.remove('sel'); });
          g.btns[ci].classList.add('right');
          if (!ok) g.btns[g.sel].classList.add('wrong');
          g.node.classList.add(ok ? 'right' : 'wrong');
          var c = g.ln.opts[ci], s = g.ln.opts[g.sel];
          var ct = c.t.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ');
          // краткая форма ('ll, 've, 's…) прилипает к слову перед пропуском: I'll, а не I 'll
          var full = esc(g.name) + ': ' + fmt(g.ln.t.replace(/^'/.test(ct) ? / ?___/ : '___', function () { return '*' + ct + '*'; }));
          if (ok) { good++; fb.push(line('ok', full + ' — ' + fmt(c.why))); }
          else fb.push(line('bad', esc(g.name) + ': твой ответ ' + qd(s.t.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + fmt(s.why) +
            '<br>Правильно: ' + full + ' — ' + fmt(c.why)));
        });
        if (it.why) fb.push(line('info', fmt(it.why)));
        return { frac: good / gaps.length, fb: fb };
      }
    };
  };

  /* --- odd: найди лишнее (одна карточка не подходит под правило) --- */
  TYPES.odd = function (it, body, ctx) {
    var sel = -1, locked = false, btns = [];
    if (it.q) body.appendChild(h('div', { class: 'q', html: fmt(it.q) }));
    body.appendChild(h('div', { class: 'how' }, 'Нажми на карточку, которая не подходит к остальным.'));
    var grid = h('div', { class: 'odd-grid odd-' + it.cards.length });
    shuffled(it.cards.length, it.cards.map(function (c) { return c.t; }).join('|')).forEach(function (i) {
      var b = h('button', { type: 'button', class: 'odd-card', html: fmt(it.cards[i].t) });
      b.addEventListener('click', function () {
        if (locked) return;
        sel = i;
        btns.forEach(function (x) { if (x) x.classList.toggle('sel', x === b); });
        ctx.changed();
      });
      btns[i] = b; grid.appendChild(b);
    });
    body.appendChild(grid);
    return {
      ready: function () { return sel >= 0; },
      check: function () {
        locked = true;
        var ci = it.cards.findIndex(function (c) { return c.ok; }), ok = sel === ci;
        btns.forEach(function (b) { b.disabled = true; b.classList.remove('sel'); });
        btns[ci].classList.add('right');
        if (!ok) btns[sel].classList.add('wrong');
        var c = it.cards[ci], s = it.cards[sel];
        var fb = ok ? [line('ok', 'Лишнее — ' + qd(c.t.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + fmt(c.why))]
          : [line('bad', 'Ты выбрал(-а) ' + q(s.t.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + ', но оно подходит к остальным. ' + fmt(s.why)),
             line('ok', 'Лишнее — ' + qd(c.t.replace(/\{[a-z]:([^{}]*)\}/g, '$1').replace(/\*/g, '').replace(/\n/g, ' ')) + fmt(c.why))];
        if (it.why) fb.push(line('info', fmt(it.why)));
        return { frac: ok ? 1 : 0, fb: fb };
      }
    };
  };

  /* =========================================================
   * Карточка задания: «Подсказка», «Проверить», закрепление ответа
   * ======================================================= */
  function itemCard(it, ex, label, young, onDone) {
    var type = it.type || ex.type;
    var body = h('div', { class: 'item-body' });
    var hintBox = h('div', { class: 'hint', hidden: true });
    var fb = h('div', { class: 'feedback', hidden: true, 'aria-live': 'polite' });
    var bHint = h('button', { type: 'button', class: 'btn btn-hint' }, '💡 Подсказка');
    var bCheck = h('button', { type: 'button', class: 'btn btn-check', disabled: true }, 'Проверить');
    var ctl = h('div', { class: 'controls' }, bHint, bCheck);
    var card = h('div', { class: 'item item-' + type }, h('div', { class: 'item-num' }, label), body, hintBox, ctl, fb);
    var st = { hinted: false, done: false, frac: 0, score: 0, ok: false };
    var api = TYPES[type](it, body, {
      changed: function () { bCheck.disabled = !api.ready(); },
      submit: function () { if (api.ready()) check(); }
    });
    bHint.addEventListener('click', function () {
      if (st.done) return;
      st.hinted = true; bHint.disabled = true; hintBox.hidden = false;
      hintBox.innerHTML = '<b>Подсказка.</b> ' + fmt(it.hint || ex.hint) +
        ' <span class="half">За это задание будет полбалла.</span>';
    });
    function check() {
      if (st.done || !api.ready()) return;
      var r = api.check();
      st.done = true; st.frac = r.frac; st.ok = r.frac >= 1;
      st.score = r.frac * (st.hinted ? 0.5 : 1);
      ctl.remove();
      card.classList.add('locked', st.ok ? 'is-ok' : (r.frac > 0 ? 'is-part' : 'is-bad'));
      var head = st.ok ? (young ? 'Верно! Молодец!' : 'Верно.')
        : r.frac > 0 ? (young ? 'Почти! Посмотри, где ошибка:' : 'Частично верно.')
        : (young ? 'Ой, ошибка. Давай разберёмся:' : 'Ошибка. Разбор:');
      var pts = num(st.score) + ' из 1' + (st.hinted ? ' (с подсказкой)' : '');
      fb.appendChild(h('div', { class: 'verdict' }, h('b', null, head), h('span', { class: 'pts' }, pts)));
      r.fb.forEach(function (x) { fb.appendChild(x); });
      fb.hidden = false;
      onDone(st);
    }
    bCheck.addEventListener('click', check);
    return { node: card, st: st };
  }

  /* =========================================================
   * Урок
   * ======================================================= */
  function stars(pct) { return pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0; }
  function starStr(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
  function videoUrl(p) { return VIDEO_BASE + String(p).split('/').map(encodeURIComponent).join('/'); }

  function exerciseBlock(ex, n) {
    var sec = h('section', { class: 'exercise' },
      h('h3', null, (n ? 'Задание ' + n + '. ' : '') + ex.title),
      ex.say ? h('p', { class: 'say', html: fmt(ex.say) }) : null);
    return sec;
  }

  function mountLesson(root, L) {
    var young = L.group === '7-9';
    document.body.classList.add(young ? 'age-young' : 'age-teen');
    document.title = L.title + ' — Spotlight ' + L.grade;
    root.innerHTML = '';
    var home = '../../index.html#sp' + L.grade;
    var prev = load(L.id);

    var all = []; // {st}
    var progTxt = h('span', null, '');
    var progBar = h('span', { class: 'bar-fill' });
    var toRes = h('a', { href: '#results', class: 'to-res', hidden: true }, 'Итог ↓');
    var top = h('div', { class: 'topbar' },
      h('a', { href: home, class: 'back' }, '← Все уроки'),
      h('div', { class: 'prog' }, h('span', { class: 'bar' }, progBar), progTxt), toRes);
    root.appendChild(top);

    var head = h('header', { class: 'lesson-head' },
      h('div', { class: 'crumbs' }, 'Spotlight ' + L.grade + ' · ' + L.module),
      h('h1', null, L.title),
      prev && prev.best ? h('div', { class: 'prev' }, 'Твой лучший результат: ' + prev.best.pct + '% ' + starStr(prev.best.stars)) : null);
    root.appendChild(head);

    if (L.video) {
      var v = h('video', { controls: true, preload: 'metadata', playsinline: true, src: videoUrl(L.video) });
      var vs = h('section', { class: 'video' }, h('h2', null, 'Видео'), v);
      v.addEventListener('error', function () { vs.remove(); });
      root.appendChild(vs);
    }

    var m = L.memo;
    var memo = h('section', { class: 'memo' }, h('h2', null, 'Памятка'));
    if (m.rule) memo.appendChild(h('div', { class: 'rule', html: fmt(m.rule).replace(/\n/g, '<br>') }));
    var tables = (m.tables || []).slice();
    if (m.table) tables.unshift(m.table);
    tables.forEach(function (t) {
      if (t.title) memo.appendChild(h('h3', { class: 'memo-t', html: fmt(t.title) }));
      var tb = h('table', { class: 'memo-table' + (t.head && t.head[0] === '' ? ' side' : '') },
        t.head ? h('thead', null, h('tr', null, t.head.map(function (c) { return h('th', { html: fmt(c) }); }))) : null,
        h('tbody', null, t.rows.map(function (r) { return h('tr', null, r.map(function (c) { return h('td', { html: fmt(c).replace(/\n/g, '<br>') }); })); })));
      memo.appendChild(h('div', { class: 'table-wrap' }, tb));
    });
    if (m.mistakes && m.mistakes.length) {
      memo.appendChild(h('h3', { class: 'memo-t' }, 'Так нельзя → так правильно'));
      memo.appendChild(h('ul', { class: 'mistakes' }, m.mistakes.map(function (e) {
        return h('li', null, h('span', { class: 'bad', html: fmt(e.bad) }), h('span', { class: 'arrow' }, '→'),
          h('span', { class: 'good', html: fmt(e.good) }), e.why ? h('span', { class: 'why', html: fmt(e.why) }) : null);
      })));
    }
    if (m.remember) memo.appendChild(h('div', { class: 'remember', html: '<b>Запомни!</b> ' + fmt(m.remember).replace(/\n/g, '<br>') }));
    if (m.note) memo.appendChild(h('p', { class: 'memo-note', html: fmt(m.note) }));
    memo.appendChild(h('h3', { class: 'memo-t' }, 'Примеры'));
    memo.appendChild(h('ul', { class: 'examples' }, m.examples.map(function (e) {
      return h('li', null, h('span', { class: 'en', html: fmt(e.en) }), h('span', { class: 'ru', html: fmt(e.ru) }));
    })));
    root.appendChild(memo);

    var total = 0;
    L.exercises.forEach(function (ex) { total += ex.items.length; });
    var tasksWrap = h('div', { class: 'tasks' });
    root.appendChild(h('h2', { class: 'tasks-title' }, 'Задания'));
    root.appendChild(tasksWrap);
    var results = h('section', { class: 'results', id: 'results', hidden: true });
    root.appendChild(results);

    function updateProg() {
      var done = all.filter(function (x) { return x.st.done; }).length;
      progTxt.textContent = done + ' / ' + total;
      progBar.style.width = (100 * done / total) + '%';
      if (done === total) finish();
    }

    L.exercises.forEach(function (ex, ei) {
      var sec = exerciseBlock(ex, ei + 1);
      ex.items.forEach(function (it, ii) {
        var c = itemCard(it, ex, (ei + 1) + '.' + (ii + 1), young, updateProg);
        c.ex = ex; c.it = it;
        all.push(c);
        sec.appendChild(c.node);
      });
      tasksWrap.appendChild(sec);
    });
    updateProg();

    function finish() {
      var score = all.reduce(function (s, x) { return s + x.st.score; }, 0);
      var pct = Math.round(100 * score / total), st = stars(pct);
      var wrong = all.filter(function (x) { return !x.st.ok; });
      var rec = load(L.id) || { attempts: 0 };
      rec.attempts = (rec.attempts || 0) + 1;
      rec.title = L.title;
      rec.last = { score: score, max: total, pct: pct, stars: st, date: new Date().toISOString().slice(0, 10), fixed: null };
      if (!rec.best || pct >= rec.best.pct) rec.best = rec.last;
      save(L.id, rec);

      results.innerHTML = '';
      results.hidden = false; toRes.hidden = false;
      var msg = pct >= 90 ? (young ? 'Супер! Ты отлично знаешь эту тему!' : 'Отлично — тема усвоена.')
        : pct >= 70 ? (young ? 'Хорошо! Осталось чуть-чуть.' : 'Хороший результат, но есть что подтянуть.')
        : (young ? 'Давай потренируемся ещё — у тебя получится!' : 'Стоит повторить памятку и исправить ошибки.');
      results.appendChild(h('h2', null, 'Итог'));
      results.appendChild(h('div', { class: 'stars', 'aria-label': st + ' из 3 звёзд' }, starStr(st)));
      results.appendChild(h('p', { class: 'score' }, h('b', null, num(score) + ' из ' + total), ' баллов · ' + pct + '%'));
      results.appendChild(h('p', null, msg));
      var btns = h('div', { class: 'res-btns' });
      if (wrong.length) {
        var bFix = h('button', { type: 'button', class: 'btn btn-check' }, 'Исправь свои ошибки (' + wrong.length + ')');
        bFix.addEventListener('click', function () { bFix.remove(); retryRound(wrong, rec); });
        btns.appendChild(bFix);
      }
      var bAgain = h('button', { type: 'button', class: 'btn btn-hint' }, 'Пройти урок заново');
      bAgain.addEventListener('click', function () { mountLesson(root, L); window.scrollTo(0, 0); });
      btns.appendChild(bAgain);
      btns.appendChild(h('a', { class: 'btn btn-link', href: home }, 'К списку уроков'));
      results.appendChild(btns);
    }

    function retryRound(wrong, rec) {
      var sec = h('section', { class: 'retry' }, h('h2', null, 'Исправь свои ошибки'),
        h('p', { class: 'say' }, 'Те же правила, новые предложения. Подсказка, как и раньше, — за полбалла.'));
      var items = [], doneBox = h('div', { class: 'retry-done', hidden: true });
      var lastEx = null, block = null;
      wrong.forEach(function (w, k) {
        if (w.ex !== lastEx) { lastEx = w.ex; block = exerciseBlock(w.ex, 0); sec.appendChild(block); }
        var r = w.it.retry;
        var c = itemCard(r, w.ex, '↻ ' + (k + 1), young, function () {
          if (items.every(function (x) { return x.st.done; })) {
            var ok = items.filter(function (x) { return x.st.ok; }).length;
            rec.last.fixed = { ok: ok, total: items.length };
            save(L.id, rec);
            doneBox.hidden = false;
            doneBox.innerHTML = '';
            doneBox.appendChild(h('p', { class: 'score' }, h('b', null, 'Исправлено: ' + ok + ' из ' + items.length)));
            doneBox.appendChild(h('p', null, ok === items.length ? (young ? 'Ура! Все ошибки исправлены!' : 'Все ошибки исправлены.')
              : 'Перечитай памятку и разбор — и пройди урок ещё раз.'));
          }
        });
        items.push(c); block.appendChild(c.node);
      });
      sec.appendChild(doneBox);
      results.appendChild(sec);
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* =========================================================
   * Страница класса и список классов
   * ======================================================= */
  function lessonStatus(id) {
    var r = load(id);
    if (!r || !r.best) return h('span', { class: 'status status-new' }, 'не пройден');
    var t = r.best.pct + '% ' + starStr(r.best.stars);
    if (r.last && r.last.fixed) t += ' · исправлено ' + r.last.fixed.ok + '/' + r.last.fixed.total;
    return h('span', { class: 'status status-done' + (r.best.pct >= 70 ? ' good' : '') }, t);
  }

  function mountClass(root, grade) {
    var C = window.TRAINER_CATALOG, G = C && C.grades[grade];
    document.body.classList.add(G && G.group === '7-9' ? 'age-young' : 'age-teen');
    root.innerHTML = '';
    root.appendChild(h('div', { class: 'topbar' }, h('a', { href: 'index.html', class: 'back' }, '← Все классы')));
    root.appendChild(h('header', { class: 'lesson-head' },
      h('div', { class: 'crumbs' }, 'Тренажёр грамматики'),
      h('h1', null, 'Spotlight ' + grade)));
    if (!G) { root.appendChild(h('p', null, 'Уроков пока нет.')); return; }
    G.modules.forEach(function (mod) {
      var sec = h('section', { class: 'module' }, h('h2', null, mod.module));
      // заголовки тем (Imperative, have got…) не показываем: их принимали за уроки и пытались нажать
      var items = [];
      mod.topics.forEach(function (tp) { tp.lessons.forEach(function (ls) {
        items.push(h('li', null, h('a', { href: ls.href }, ls.title), ls.video ? h('span', { class: 'tag' }, 'видео') : null, lessonStatus(ls.id)));
      }); });
      sec.appendChild(h('ul', { class: 'lesson-list' }, items));
      root.appendChild(sec);
    });
  }

  function mountIndex(root) {
    // все классы и все уроки на одной странице; сверху — счёт по классам со ссылками-якорями
    var C = window.TRAINER_CATALOG || { grades: {} };
    document.body.classList.add('age-teen');
    root.innerHTML = '';
    root.appendChild(h('header', { class: 'lesson-head' },
      h('div', { class: 'crumbs' }, 'Spotlight'), h('h1', null, 'Тренажёр грамматики')));
    var list = h('ul', { class: 'grade-list' }), secs = [];
    for (var g = 2; g <= 11; g++) {
      var G = C.grades[g];
      if (!G) { list.appendChild(h('li', { class: 'off' }, h('span', null, 'Spotlight ' + g), h('span', { class: 'status' }, 'скоро'))); continue; }
      var ids = [];
      G.modules.forEach(function (m) { m.topics.forEach(function (t) { t.lessons.forEach(function (l) { ids.push(l.id); }); }); });
      var done = ids.filter(function (id) { var r = load(id); return r && r.best; }).length;
      var grp = 'группа ' + G.group.replace('-', '–');
      list.appendChild(h('li', null, h('a', { href: '#sp' + g }, 'Spotlight ' + g),
        h('span', { class: 'tag' }, grp),
        h('span', { class: 'status' + (done ? ' status-done' : '') }, 'пройдено ' + done + ' из ' + ids.length)));
      var sec = h('section', { class: 'module', id: 'sp' + g },
        h('h2', null, h('a', { href: 'sp' + g + '.html' }, 'Spotlight ' + g), ' ', h('span', { class: 'tag' }, grp)));
      G.modules.forEach(function (mod) {
        sec.appendChild(h('h3', null, mod.module));
        mod.topics.forEach(function (tp) {
          sec.appendChild(h('ul', { class: 'lesson-list' }, tp.lessons.map(function (ls) {
            return h('li', null, h('a', { href: ls.href }, ls.title), ls.video ? h('span', { class: 'tag' }, 'видео') : null, lessonStatus(ls.id));
          })));
        });
      });
      secs.push(sec);
    }
    root.appendChild(list);
    secs.forEach(function (x) { root.appendChild(x); });
  }

  window.Trainer = { mountLesson: mountLesson, mountClass: mountClass, mountIndex: mountIndex, norm: norm, TYPES: TYPES };

  // страница урока: данные подключены раньше движка → монтируем сами
  function auto() {
    var root = document.getElementById('app');
    if (!root) return;
    var kind = root.getAttribute('data-page');
    if (kind === 'class') mountClass(root, Number(root.getAttribute('data-grade')));
    else if (kind === 'index') mountIndex(root);
    else if (window.LESSON) mountLesson(root, window.LESSON);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
