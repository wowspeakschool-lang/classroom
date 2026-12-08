/* ───────── сцены ВУ 10–12 · Mystery ───────── */
const EVIMG = { key: 'obj/key_v2', gloves: 'obj/gloves_v2', mask: 'obj/mask_v2', glasses: 'obj/glasses_v2', cap: 'obj/cap_v2', candy: 'obj/candy_v2', formula: 'obj/formula_v2' }; const evImg = k => EVIMG[k] || 'obj/' + k;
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
  } });
  // 1. Кража формулы
  add({ id: 'theft', bg: 'bg/theft', next: 'key', render(n) { title(n, 'The secret formula is gone!', 'left:50%;max-width:70%'); } });
  // 2. Детектив находит ключ — ключ улетает в строку улик
  add({ id: 'key', bg: 'bg/key_street', keysBar: true, next: 'diff', render(n) {
    title(n, 'A clue!', 'left:40%');
    const k = put(n, evImg('key'), 31, 92, 11, 'glow bounce', () => {
      if (S.ev.key) return; SND.key(); confetti();
      flyTo(k, $('#keys').children[0].getBoundingClientRect(), () => gotEv(['key']));
    });
    if (S.ev.key) k.style.visibility = 'hidden';
    steps([() => { if (S.ev.key || k.style.visibility === 'hidden') return false; k.onclick(); }]);
  } });
  // 3. «What’s different?» — лаборатория до и после; нашли отличие — улики встают в ряд под фотографиями
  // До кражи на столе стоит формула; сейчас её нет, зато преступник оставил вещи. Кнопка переключает «Before / Now».
  const BEFORE = [['formula', 46, 47.5, 15]];
  const NOW = [ // [улика, x, низ, высота] — в % сцены
    ['gloves', 17, 89, 13], ['mask', 31, 48, 9], ['glasses', 63, 47.5, 7.5], ['cap', 87.5, 59.5, 11], ['candy', 58, 91, 6.5]];
  add({ id: 'diff', bg: 'bg/lab_day', keysBar: true, next: 'interrogation', render(n) {
    title(n, 'What’s different?');
    const lay = () => el('div', { style: 'position:absolute;inset:0;transition:opacity .35s ease' });
    const LB = lay(), LN = lay(); n.append(LB, LN); LB.style.opacity = 0;
    BEFORE.forEach(([k, x, y, h]) => put(LB, evImg(k), x, y, h, 'gift'));
    NOW.forEach(([k, x, y, h]) => put(LN, evImg(k), x, y, h, ''));
    const tag = el('div', { cls: 'whentag' }, 'NOW'); n.append(tag);
    let before = false;
    const flip = () => { before = !before; LB.style.opacity = before ? 1 : 0; LN.style.opacity = before ? 0 : 1; LN.style.pointerEvents = before ? 'none' : ''; tag.textContent = before ? 'BEFORE' : 'NOW'; tag.classList.toggle('bef', before); sw.textContent = before ? '👁 Now' : '👁 Before'; SND.whoosh(); };
    const sw = el('button', { cls: 'btn pur hear', style: 'top:auto;bottom:3%;left:10%' }, '👁 Before'); sw.onclick = flip; n.append(sw);
    let found = 0;
    const hits = NOW.map(([k, x, y, h]) => {
      const r = Math.max(h * 9 / 16 * 1.5, 6);
      const sp = el('button', { cls: 'spot dspot', style: `left:${x}%;top:${y - h / 2}%;width:${r}%;height:${r * 16 / 9}%` }); LN.append(sp);
      const hit = () => { if (sp.dataset.t) return; if (before) flip(); found++; sp.dataset.t = 1; sp.classList.add('found'); SND.ok(); gotEv([k]); if (found === NOW.length) { $('.title').textContent = 'Well done, detective!'; setTimeout(() => confetti(), 300); } };
      sp.onclick = hit; return hit;
    });
    let peeked = false;
    steps([() => { if (peeked) return false; peeked = true; if (!before) flip(); }, () => { if (!before) return false; flip(); }, ...hits.map((h, i) => () => n.querySelectorAll('.dspot')[i].dataset.t ? false : h())]);
  } });
  // 4. Комната допроса: «Make the questions!» — вопрос из перемешанных слов
  add({ id: 'interrogation', bg: 'bg/interrogation_v2', keysBar: true, skip: 'answers', next: 'answers', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Make the questions!');
    const card = el('div', { cls: 'ucard' }); n.append(card);
    let q = 0, done = false;
    function render() {
      const words = D.unjumble[q].q.split(' '); let pos = 0, clean = true, auto = false;
      card.innerHTML = '';
      card.append(el('div', { cls: 'qn' }, `${q + 1} / ${D.unjumble.length}`));
      const line = el('div', { cls: 'uline' }), bank = el('div', { cls: 'ubank' }); card.append(line, bank);
      words.forEach(() => line.append(el('span', { cls: 'uslot' })));
      const tiles = shuffle(words.map((w, i) => ({ w, i }))).map(({ w }) => { const b = el('button', { cls: 'tile' }, w); b.onclick = () => tap(b); bank.append(b); return b; });
      function tap(b, isAuto) {
        if (b.dataset.used || done) return;
        if (b.textContent !== words[pos]) { clean = false; b.classList.remove('shake2'); void b.offsetWidth; b.classList.add('shake2'); SND.bad(); return; }
        if (isAuto) auto = true;
        b.dataset.used = 1; b.style.visibility = 'hidden'; line.children[pos].textContent = words[pos]; line.children[pos].classList.add('on'); pos++; SND.pop();
        if (pos === words.length) { line.classList.add('good'); SND.ok(); if (!auto) D.unjumble[q].topics.forEach(t => autoMark(t, clean)); setTimeout(() => { q++; if (q < D.unjumble.length) render(); else finish(); }, 1300); }
      }
      card.step = () => { if (pos >= words.length) return true; const b = tiles.find(t => !t.dataset.used && t.textContent === words[pos]); tap(b, true); return true; };
      MW.refresh();
    }
    function finish() { done = true; card.innerHTML = ''; card.append(el('div', { cls: 'big', style: 'color:#4f2a9a;text-shadow:none;text-align:center' }, 'Well done!')); confetti(); }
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
      SND.pop(); MW.refresh();
    };
    scr.append(el('div', { cls: 'mtag' }, 'CASE FILE'), el('div', { cls: 'mq' }, 'Who are you?'));
    SCREENS[cur].step = () => { if (k >= D.answers.length - 1) return false; k++; showK(); return true; };
  } });
  // 6. Сейф: код из цифр — верный ответ даёт цифру, цифра летит в ячейку
  add({ id: 'safe', bg: 'bg/office', keysBar: true, skip: 'password', next: 'password', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Crack the code!');
    const cells = el('div', { cls: 'code' }); n.append(cells);
    D.quiz.forEach(() => cells.append(el('span', {})));
    S.code = S.code || [];
    S.code.forEach((d, i) => { if (d != null) { cells.children[i].textContent = d; cells.children[i].classList.add('on'); } });
    let q = 0, done = false, first = true, busy = false;
    while (q < D.quiz.length && S.code[q] != null) q++;
    const card = el('div', { cls: 'qcard', style: 'top:58%' }); n.append(card);
    function render() {
      const Q = D.quiz[q]; first = true; busy = false; card.innerHTML = ''; card.classList.remove('hide');
      card.append(el('div', { cls: 'qn' }, `${q + 1} / ${D.quiz.length} · ${Q.q}`));
      const body = el('div', { cls: 'qb' }, el('img', { cls: 'qimg ' + (Q.wide ? 'wide' : 'ctn'), src: img(Q.img) }));
      const opts = el('div', { cls: 'qo' }); body.append(opts); card.append(body);
      Q.opts.forEach((t, i) => { const b = el('button', { cls: 'opt' }, el('b', {}, 'ABC'[i]), t); b.onclick = () => answer(i, b); opts.append(b); });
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
    function finish() { done = true; card.remove(); confetti(); put(n, 'obj/safe_v2', 50, 95, 46, 'popin glow'); }
    if (q < D.quiz.length) render(); else finish();
    SCREENS[cur].step = () => { if (done) return false; if (busy) return true; const b = card.querySelectorAll('.opt')[D.quiz[q].ok]; b.dataset.auto = '1'; answer(D.quiz[q].ok, b); return true; };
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
  add({ id: 'lineup', bg: 'bg/lineup_v2', keysBar: true, next: 'portrait', render(n) {
    title(n, 'Who is the criminal?', 'top:1%');
    const hear = el('button', { cls: 'btn pur hear', style: 'top:auto;bottom:3%;left:9%' }, '🔊 Listen'); n.append(hear);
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
  add({ id: 'portrait', bg: 'bg/interrogation_v2', keysBar: true, skip: 'formula', next: 'formula', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Answer for the criminal!');
    const b = el('div', { cls: 'bubble' }); n.append(b);
    let k = 0;
    const showK = () => { b.innerHTML = ''; b.append(el('div', { cls: 'qn' }, `${k + 1} / ${D.portrait.length}`), el('div', { cls: 'bq popin' }, D.portrait[k])); SND.pop(); };
    showK();
    SCREENS[cur].step = () => { if (k >= D.portrait.length - 1) return false; k++; showK(); return true; };
  } });
  // 10. Формула найдена: преступник отдаёт очки, перчатки, конфету; в сейфе флакон, фейерверк, звёзды уроку
  add({ id: 'formula', bg: 'bg/lab_night', keysBar: true, next: 'bye', render(n) {
    title(n, 'We found him!');
    const sf = put(n, 'obj/safe_open_v2', 50, 96, 66, '');
    let stage = 0, sbox = null;
    const give = () => { stage = 1; [['glasses', 8], ['gloves', 13], ['candy', 10]].forEach(([k, h], i) => setTimeout(() => { const d = put(n, evImg(k), 110, 62, h, 'gift'); d.style.transition = 'left .8s cubic-bezier(.3,1.3,.5,1)'; requestAnimationFrame(() => requestAnimationFrame(() => { d.style.left = [12, 24, 33][i] + '%'; })); SND.whoosh(); }, i * 350)); };
    const formula = () => { stage = 2; $('.title').textContent = 'The formula!'; put(n, evImg('formula'), 45.5, 72, 26, 'popin glow'); SND.key(); confetti(); };
    SCREENS[cur].step = () => { if (stage === 0) { give(); return true; } if (stage === 1) { formula(); return true; } if (!sbox) { sbox = starsBox(n); stage = 3; return true; } return false; };
  } });
  // 11. Финал
  add({ id: 'bye', bg: 'bg/bye', render(n) {
    title(n, 'Case closed! Well done, detective!', 'top:16%;left:25%;max-width:46%;font-size:3.2em');
    confetti();
  } });
}
