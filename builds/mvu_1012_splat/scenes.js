/* ───────── сцены ВУ 10–12 · Mystery ───────── */
const EVIMG = { key: 'obj/key_v3', gloves: 'obj/gloves_v2', mask: 'obj/mask_v2', glasses: 'obj/glasses_v2', cap: 'obj/cap_v2', candy: 'obj/candy_v2', formula: 'obj/formula_v2' }; const evImg = k => EVIMG[k] || 'obj/' + k;
const textOn = (n, t, x, y, cls, st = '') => { const d = el('div', { cls, style: `left:${x}%;top:${y}%;${st}` }, t); n.append(d); return d; };
function popIn(d) { d.style.visibility = 'visible'; d.classList.remove('popin'); void d.offsetWidth; d.classList.add('popin'); SND.pop(); }
function gotEv(names) { names.forEach(k => S.ev[k] = true); save(); renderKeys(); }
function starsBox(n) {
  const sbox = el('div', { cls: 'stars' }); n.append(sbox);
  [1, 2, 3, 4, 5].forEach(i => { const b = el('button', {}, '★'); b.onclick = () => { S.rating = i; save(); SND.ok(); sbox.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j < i)); MW.refresh(); }; sbox.append(b); });
  return sbox;
}

function build() {
  // 0. Привет
  add({ id: 'hello', bg: 'bg/hello', next: 'theft', render(n) {
    title(n, 'Mystery', 'top:30%;left:27%;max-width:50%;font-size:5.5em');
    put(n, 'hero/pd_glass', 38, 97, 42, 'sway');   // пингвинёнок — помощник детектива (замечание 25)
  } });
  // 1. Кража формулы
  add({ id: 'theft', bg: 'bg/theft', next: 'key', render(n) { put(n, 'hero/p_sad_n', 82, 92, 42, ''); } });   // фразу говорит учитель (замечание 13)
  // 2. Детектив находит ключ — ключ улетает в строку улик
  add({ id: 'key', bg: 'bg/key_street', keysBar: true, onSkip: () => gotEv(['key']), next: 'diff', render(n) {
    title(n, 'A clue!', 'left:40%');
    put(n, 'hero/pd_point', 15, 97, 42, '');   // показывает на ключ
    const k = put(n, evImg('key'), 30, 91, 10, 'glow bounce', () => {
      if (S.ev.key) return; SND.key(); confetti();
      flyTo(k, $('#keys').children[0].getBoundingClientRect(), () => gotEv(['key']));
    });
    if (S.ev.key) k.style.visibility = 'hidden';
    steps([() => { if (S.ev.key || k.style.visibility === 'hidden') return false; k.onclick(); }]);
  } });
  // 3. «What’s different?» — лаборатория до и после; нашли отличие — улики встают в ряд под фотографиями
  // До кражи на столе стоит формула; сейчас её нет, зато преступник оставил вещи. Обе картинки рядом, отличие можно нажать на любой.
  const BEFORE = [['formula', 44, 55, 14]];
  const COMMON = [['obj/a_lab_v2', 62, 55, 20]]; // в обеих картинках — чтобы «Before» не была пустой
  const NOW = [ // [улика, x, низ, высота] — в % картинки
    ['gloves', 22, 92, 11], ['mask', 30, 55, 8], ['glasses', 76, 56, 6], ['cap', 83, 62.5, 8], ['candy', 64, 94, 6]];   // замер по bg/lab_day 16.12: стол — верх 49–58 %, табурет — 61 %
  const PW = 49.2, PT = 15, PH = 64, VW = PW * 16 / (PH * 9) / (16 / 9) * 100, X0 = 52.5 - VW / 2; // окно картинки: X0…X0+VW % ширины
  const px = x => (x - X0) / VW * 100;
  add({ id: 'diff', bg: 'bg/lab_night', keysBar: true, onSkip: () => gotEv(['gloves', 'mask', 'glasses', 'cap', 'candy']), next: 'interrogation', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Find 6 differences!');
    const panel = (x, t, cls) => { const d = el('div', { cls: 'labpic', style: `left:${x}%;top:${PT}%;width:${PW}%;height:${PH}%` }, el('img', { src: img('bg/lab_day'), style: `position:absolute;top:0;height:100%;width:${10000 / VW}%;left:${-X0 / VW * 100}%;max-width:none` }), el('div', { cls: 'whentag ' + cls }, t)); n.append(d); return d; };
    const PB = panel(.5, 'BEFORE', 'bef'), PN = panel(100 - PW - .5, 'NOW', '');
    [PB, PN].forEach(P => COMMON.forEach(([src, x, y, h]) => put(P, src, px(x), y, h, '')));
    BEFORE.forEach(([k, x, y, h]) => put(PB, evImg(k), px(x), y, h, ''));
    NOW.forEach(([k, x, y, h]) => put(PN, evImg(k), px(x), y, h, ''));
    let found = 0;
    const DIFFS = [...NOW, ...BEFORE];  // пять улик появились + формула пропала
    const hits = DIFFS.map(([k, x, y, h]) => {
      const r = Math.max(h * PH / PW * 9 / 16 * 1.6, 9);
      const pair = [PB, PN].map(P => { const sp = el('button', { cls: 'spot dspot', style: `left:${px(x)}%;top:${y - h / 2}%;width:${r}%;height:${r * PW / PH * 16 / 9}%` }); P.append(sp); return sp; });
      const hit = () => { if (pair[0].dataset.t) return; found++; pair.forEach(sp => { sp.dataset.t = 1; sp.classList.add('found'); }); SND.ok(); if (k !== 'formula') gotEv([k]); if (found === DIFFS.length) { $('.title').textContent = 'Well done, detective!'; setTimeout(() => confetti(), 300); } };
      pair.forEach(sp => sp.onclick = hit); hit.done = () => !!pair[0].dataset.t; return hit;
    });
    steps(hits.map(h => () => h.done() ? false : h()));
  } });
  // 4. Комната допроса: «Complete the questions!» — пропуск и три варианта (решение Анны 14.12); ‹ › — вернуться к решённым и разобрать
  add({ id: 'interrogation', bg: 'bg/interrogation_v2', keysBar: true, skip: 'answers', next: 'answers', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Complete the questions!');
    const card = el('div', { cls: 'qcard', style: 'top:64%' }); n.append(card);
    const U = D.unjumble, res = U.map(() => null);   // res[i] — какой вариант выбран верным (после ответа)
    let q = 0, done = false, first = true, busy = false;
    const full = (Q, w) => Q.q.replace('___', w);
    function render(v = q) {
      const Q = U[v], past = v < q || res[v] != null; if (!past) { first = true; busy = false; }
      card.innerHTML = ''; card.dataset.v = v;
      const nav = el('div', { cls: 'qnav' });
      const back = el('button', { cls: 'qarr' }, '‹'); back.disabled = v === 0; back.onclick = () => render(v - 1);
      const fwd = el('button', { cls: 'qarr' }, '›'); fwd.disabled = v >= q; fwd.onclick = () => render(v + 1);
      nav.append(back, fwd);
      const line = el('div', { cls: 'gq' });
      Q.q.split('___').forEach((part, i) => { if (i) line.append(el('span', { cls: 'gslot' + (past ? ' on' : '') }, past ? Q.opts[Q.ok] : '?')); line.append(part); });
      card.append(el('div', { cls: 'qn' }, nav, `${v + 1} / ${U.length}`), line);
      const opts = el('div', { cls: 'qo grow' });
      Q.opts.forEach((t, i) => {
        const btn = el('button', { cls: 'opt' }, el('b', {}, 'ABC'[i]), t);
        if (past) { if (i === Q.ok) btn.classList.add('good'); btn.disabled = true; }
        else btn.onclick = () => answer(i, btn);
        opts.append(btn);
      });
      card.append(opts);
      card.step = () => { if (v !== q) { render(q); return true; } if (busy) return true; answer(Q.ok, opts.children[Q.ok], true); return true; };
      MW.refresh();
    }
    function answer(i, btn, auto) {
      const Q = U[q]; if (busy || done) return;
      if (i !== Q.ok) { first = false; btn.classList.add('bad'); btn.disabled = true; SND.bad(); return; }
      busy = true; btn.classList.add('good'); SND.ok(); res[q] = i;
      const slot = card.querySelector('.gslot'); if (slot) { slot.textContent = Q.opts[Q.ok]; slot.classList.add('on'); }
      if (!auto) Q.topics.forEach(t => autoMark(t, first));
      setTimeout(() => { q++; if (q < U.length) render(); else finish(); }, 1200);
    }
    function finish() { done = true; render(U.length - 1); confetti(); }
    render();
    SCREENS[cur].step = () => done ? false : card.step();
  } });
  // 5. Компьютер: ответы подозреваемого — вопрос и картинка, ребёнок отвечает за него
  add({ id: 'answers', bg: 'bg/office', keysBar: true, next: 'safe', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Answer for the suspect!');
    const scr = el('div', { cls: 'mscreen' }); n.append(scr);
    let k = -1;
    const showK = () => {
      const A = D.answers[k]; scr.innerHTML = '';
      scr.append(el('div', { cls: 'mtag' }, 'CASE FILE'), el('div', { cls: 'mq' }, el('span', { cls: 'mn' }, `${k + 1}/${D.answers.length}`), A.q),
        el('div', { cls: 'mpics popin' }, ...A.img.map(p => p.startsWith('txt:') ? el('div', { cls: 'mtxt' }, p.slice(4)) : el('img', { src: img(p) }))));
      const nav = el('div', { cls: 'qnav mnav' });
      const back = el('button', { cls: 'qarr' }, '‹'); back.disabled = k === 0; back.onclick = () => { k--; showK(); };
      const fwd = el('button', { cls: 'qarr' }, '›'); fwd.disabled = k >= D.answers.length - 1; fwd.onclick = () => { k++; showK(); };
      nav.append(back, fwd); scr.append(nav);
      SND.pop(); MW.refresh();
    };
    scr.append(el('div', { cls: 'mtag' }, 'CASE FILE'), el('div', { cls: 'mq' }, 'Who are you?'));
    SCREENS[cur].step = () => { if (k >= D.answers.length - 1) return false; k++; showK(); return true; };
  } });
  // 6. Сейф: код из цифр — верный ответ даёт цифру, цифра летит в ячейку
  add({ id: 'safe', bg: 'bg/office', keysBar: true, onSkip: () => { S.code = D.quiz.map(q => q.digit); save(); }, skip: 'password', next: 'password', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Crack the code!');
    const cells = el('div', { cls: 'code' }); n.append(cells);
    D.quiz.forEach(() => cells.append(el('span', {})));
    S.code = S.code || [];
    S.code.forEach((d, i) => { if (d != null) { cells.children[i].textContent = d; cells.children[i].classList.add('on'); } });
    let q = 0, done = false, first = true, busy = false;
    while (q < D.quiz.length && S.code[q] != null) q++;
    const card = el('div', { cls: 'qcard', style: 'top:58%' }); n.append(card);
    // v — какой вопрос на экране: можно вернуться к уже решённым (просмотр, без нового ответа)
    function render(v = q) {
      const Q = D.quiz[v], past = v < q; if (!past) { first = true; busy = false; }
      card.innerHTML = ''; card.classList.remove('hide'); card.dataset.v = v;
      const nav = el('div', { cls: 'qnav' });
      const back = el('button', { cls: 'qarr' }, '‹'); back.disabled = v === 0; back.onclick = () => render(v - 1);
      const fwd = el('button', { cls: 'qarr' }, '›'); fwd.disabled = v >= q || done && v >= D.quiz.length - 1; fwd.onclick = () => v + 1 < D.quiz.length ? render(v + 1) : (card.classList.add('hide'), card.style.display = 'none');
      nav.append(back, fwd);
      card.append(el('div', { cls: 'qn' }, nav, `${v + 1} / ${D.quiz.length} · ${Q.q}`));
      const body = el('div', { cls: 'qb' }, el('img', { cls: 'qimg ' + (Q.wide ? 'wide' : 'ctn'), src: img(Q.img) }));
      const opts = el('div', { cls: 'qo' }); body.append(opts); card.append(body);
      Q.opts.forEach((t, i) => {
        const b = el('button', { cls: 'opt' }, el('b', {}, 'ABC'[i]), t);
        if (past) { if (i === Q.ok) { b.classList.add('good'); b.append(el('span', { cls: 'digit' }, Q.digit)); } b.disabled = true; }
        else b.onclick = () => answer(i, b);
        opts.append(b);
      });
      MW.refresh();
    }
    function answer(i, b) {
      if (busy || done) return; const Q = D.quiz[q];
      if (i !== Q.ok) { first = false; b.classList.add('bad'); SND.bad(); setTimeout(() => b.classList.remove('bad'), 600); return; }
      busy = true; b.classList.add('good'); SND.ok(); if (b.dataset.auto !== '1') Q.topics.forEach(t => autoMark(t, first));
      const dg = el('span', { cls: 'digit' }, Q.digit); b.append(dg);
      setTimeout(() => {   // цифра летит в ячейку
        const st = $('#stage').getBoundingClientRect(), r = dg.getBoundingClientRect(), c = cells.children[q].getBoundingClientRect();
        const f = el('div', { cls: 'fdig', style: `left:${r.left - st.left}px;top:${r.top - st.top}px` }, Q.digit); $('#stage').append(f);
        requestAnimationFrame(() => requestAnimationFrame(() => { f.style.left = (c.left - st.left + c.width * .2) + 'px'; f.style.top = (c.top - st.top) + 'px'; }));
        setTimeout(() => { f.remove(); cells.children[q].textContent = Q.digit; cells.children[q].classList.add('on'); S.code[q] = Q.digit; save(); SND.pop(); }, 800);
      }, 500);
      setTimeout(() => { q++; if (q < D.quiz.length) render(); else finish(); }, 1900);
    }
    function finish() {
      done = true; card.style.display = 'none'; confetti(); put(n, 'obj/safe_v2', 50, 95, 46, 'popin glow'); put(n, 'hero/pd_glass', 81, 87, 40, 'popin');
      const rv = el('button', { cls: 'btn pur hear', style: 'top:auto;bottom:3%;left:24%' }, '‹ Questions'); n.append(rv);
      rv.onclick = () => { if (card.style.display === 'none') { card.style.display = ''; render(D.quiz.length - 1); } else card.style.display = 'none'; };
    }
    if (q < D.quiz.length) render(); else finish();
    SCREENS[cur].step = () => { if (done) return false; if (busy) return true; if (+card.dataset.v !== q) { render(); return true; } const b = card.querySelectorAll('.opt')[D.quiz[q].ok]; b.dataset.auto = '1'; answer(D.quiz[q].ok, b); return true; };
  } });
  // 7. «Enter a password» — код набирается на клавиатуре сейфа, замок отлетает, сейф открывается
  add({ id: 'password', bg: 'bg/lab_night', keysBar: true, next: 'lineup', render(n) {
    title(n, 'Enter a password');
    const sf = put(n, 'obj/safe_v2', 33, 96, 64, '');
    const CODE = D.quiz.map(q => q.digit).join('');
    let typed = '', open = false;
    const disp = el('div', { cls: 'pdisp' }); for (let i = 0; i < CODE.length; i++) disp.append(el('span', {}));
    const pad = el('div', { cls: 'pad' });
    const draw = () => [...disp.children].forEach((s, i) => { s.textContent = typed[i] || ''; });
    const press = d => { if (open) return; if (d === '⌫') { typed = typed.slice(0, -1); draw(); SND.pop(); return; } if (typed.length >= CODE.length) return; typed += d; draw(); SND.pop(); if (typed.length === CODE.length) setTimeout(check, 350); };
    [...'123456789', '⌫', '0'].forEach(d => { const b = el('button', { cls: 'key' }, d); b.onclick = () => press(d); pad.append(b); });
    n.append(el('div', { cls: 'pbox' }, disp, pad));
    function check() {
      if (typed !== CODE) { disp.classList.remove('shake2'); void disp.offsetWidth; disp.classList.add('shake2'); SND.bad(); setTimeout(() => { typed = ''; draw(); }, 700); return; }
      open = true; disp.classList.add('good'); SND.key();
      setTimeout(() => {
        const op = put(n, 'obj/safe_open_v2', 35, 96, 64); op.style.opacity = 0; op.style.transition = 'opacity .5s ease';
        sf.style.transition = 'opacity .5s ease'; requestAnimationFrame(() => requestAnimationFrame(() => { op.style.opacity = 1; sf.style.opacity = 0; }));
        confetti(); SND.ok();
      }, 700);
    }
    SCREENS[cur].step = () => { if (open) return false; if (typed.length < CODE.length && CODE.startsWith(typed)) { press(CODE[typed.length]); return true; } typed = ''; draw(); return true; };
  } });
  // 8. Кто преступник? — описание на слух, трое у ростомера (верный — справа, в очках и красной куртке)
  const MEN = [[20.5, 'm1', 'obj/sus1'], [50, 'm2', 'obj/sus2'], [80, 'crim', 'obj/sus3']];
  add({ id: 'lineup', bg: 'bg/lineup_v2', keysBar: true, next: 'formula', render(n) {
    title(n, 'Who is the criminal?', 'top:1%');
    const hear = el('button', { cls: 'btn pur hear', style: 'top:auto;bottom:3%;left:15%' }, '🔊 Listen'); n.append(hear);
    let heard = false, found = false, first = true;
    const play = () => { heard = true; say('criminal'); hear.classList.remove('hp'); void hear.offsetWidth; hear.classList.add('hp'); };
    hear.onclick = play;
    MEN.forEach(([x, , p]) => put(n, p, x, 93, 74, ''));
    const zones = MEN.map(([x, id]) => { const z = el('button', { cls: 'man', style: `left:${x}%` }); z.onclick = () => pick(z, id === 'crim'); n.append(z); return z; });
    function pick(z, ok, auto) {
      if (found) return;
      if (!ok) { first = false; z.classList.remove('no'); void z.offsetWidth; z.classList.add('no'); SND.bad(); return; }
      found = true; if (!auto) autoMark('appearance', first); z.classList.add('yes'); z.append(el('span', { cls: 'gotit' }, 'Got him!')); SND.ok(); confetti();
    }
    SCREENS[cur].step = () => { if (!heard) { play(); return true; } if (!found) { pick(zones[2], true, true); return true; } return false; };
  } });
  // 9. Психологический портрет — только сильным (Skip): вопросы по одному, ребёнок отвечает за преступника
  add({ id: 'portrait', bg: 'bg/interrogation_v2', keysBar: true, next: 'formula', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Secret file! Answer for the criminal!', 'max-width:60%;font-size:2.6em');
    const b = el('div', { cls: 'bubble' }); n.append(b);
    let k = 0;
    const showK = () => { b.innerHTML = ''; b.append(el('div', { cls: 'qn' }, `${k + 1} / ${D.portrait.length}`), el('div', { cls: 'bq popin' }, D.portrait[k])); SND.pop(); };
    showK();
    SCREENS[cur].step = () => { if (k >= D.portrait.length - 1) return false; k++; showK(); return true; };
  } });
  // 10. Формула найдена: преступник отдаёт очки, перчатки, конфету; в сейфе флакон, фейерверк, звёзды уроку
  add({ id: 'formula', bg: 'bg/lab_night', keysBar: true, next: 'bye', render(n) {
    put(n, 'obj/safe_open_v2', 50, 96, 66, '');
    let stage = 0, sbox = null;
    const set = v => { stage = v; S.fstage = Math.max(S.fstage || 0, v); save(); };
    const give = quick => { set(1); [['glasses', 8], ['gloves', 13], ['candy', 10]].forEach(([k, h], i) => { if (quick) { put(n, evImg(k), [7, 15.5, 23.5][i], 62, h, 'gift'); return; } setTimeout(() => { const d = put(n, evImg(k), 110, 62, h, 'gift'); d.style.transition = 'left .8s cubic-bezier(.3,1.3,.5,1)'; requestAnimationFrame(() => requestAnimationFrame(() => { d.style.left = [7, 15.5, 23.5][i] + '%'; })); SND.whoosh(); }, i * 350); }); };
    const formula = quick => { set(2); put(n, evImg('formula'), 48.6, 62.4, 15, quick ? 'glow' : 'popin glow'); put(n, 'hero/pd_jump', 14, 97, 33, quick ? 'sway' : 'popin'); if (!quick) { SND.key(); confetti(); } };
    const stars = () => { set(3); sbox = starsBox(n); if (S.rating) sbox.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j < S.rating)); };
    // бонус для сильных: папка открывает вопросы «за преступника», Next с них возвращает сюда
    const sf = el('button', { cls: 'sfile' }, el('span', {}, '🔒'), 'SECRET FILE'); sf.onclick = () => { SND.pop(); show('portrait'); }; n.append(sf);
    const was = S.fstage || 0; if (was >= 1) give(true); if (was >= 2) formula(true); if (was >= 3) stars();
    SCREENS[cur].step = () => { if (stage === 0) { give(); return true; } if (stage === 1) { formula(); return true; } if (!sbox) { stars(); return true; } return false; };
  } });
  // 11. Финал
  add({ id: 'bye', bg: 'bg/bye', render(n) {
    title(n, 'Case closed! Well done, detective!', 'top:16%;left:25%;max-width:46%;font-size:3.2em');
    put(n, 'hero/pd_jump', 22, 97, 42, 'sway');
    confetti();
  } });
}
