/* ───────── сцены ВУ 10–12 · Mystery ───────── */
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
  add({ id: 'hello', bg: 'bg/street', next: 'theft', render(n) {
    n.append(el('div', { cls: 'dim' }));
    title(n, 'Mystery', 'top:30%;left:38%;max-width:60%;font-size:5em');
    put(n, 'obj/detective', 76, 100, 78, 'breathe');
  } });
  // 1. Кража формулы
  add({ id: 'theft', bg: 'bg/theft', next: 'key', render(n) { title(n, 'The secret formula is gone!', 'left:50%;max-width:70%'); } });
  // 2. Детектив находит ключ — ключ улетает в строку улик
  add({ id: 'key', bg: 'bg/street', keysBar: true, next: 'diff', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'A clue!');
    const ph = put(n, 'obj/key_found', 34, 94, 76, ''); ph.querySelector('img').style.cssText = 'border-radius:1em;box-shadow:0 .5em 2em rgba(0,0,0,.6)';
    const k = put(n, 'obj/key', 76, 62, 16, 'glow bounce', () => {
      if (S.ev.key) return; SND.key(); confetti();
      flyTo(k, $('#keys').children[0].getBoundingClientRect(), () => gotEv(['key']));
    });
    if (S.ev.key) k.style.visibility = 'hidden';
    steps([() => { if (S.ev.key || k.style.visibility === 'hidden') return false; k.onclick(); }]);
  } });
  // 3. «What’s different?» — лаборатория до и после; нашли отличие — улики встают в ряд под фотографиями
  const LA = 1.5, LB = 50.5, LW = 48, LT = 21, LH = 47.8;
  const DIFF = [ // [доля x, доля y, радиус в % ширины, улики]
    [.09, .87, 9, ['gloves']], [.63, .56, 7, ['mask', 'glasses']], [.50, .55, 5.5, ['cap']], [.62, .86, 4.5, ['candy']]];
  add({ id: 'diff', bg: 'bg/lab_dark', keysBar: true, next: 'interrogation', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'What’s different?');
    [['bg/lab_a', LA, '1'], ['bg/lab_b', LB, '2']].forEach(([p, x, t]) => n.append(el('div', { cls: 'labpic', style: `left:${x}%;top:${LT}%;width:${LW}%;height:${LH}%` }, el('img', { src: img(p) }), el('span', {}, t))));
    const row = el('div', { cls: 'evrow' }); n.append(row);
    const EV = ['gloves', 'mask', 'glasses', 'cap', 'candy'], cells = {};
    EV.forEach(k => { const c = el('div', { cls: 'evc', style: 'visibility:hidden' }, el('img', { src: img('obj/' + k) })); cells[k] = c; row.append(c); });
    let found = 0, det = null;
    const spots = DIFF.map(([fx, fy, r, ev]) => {
      const pair = [LA, LB].map(x0 => { const s = el('button', { cls: 'spot dspot', style: `left:${x0 + fx * LW}%;top:${LT + fy * LH}%;width:${r}%;height:${r * 16 / 9}%` }); s.onclick = () => hit(); n.append(s); return s; });
      const hit = () => { if (pair[0].dataset.t) return; found++; pair.forEach(s => { s.dataset.t = 1; s.classList.add('found'); }); SND.ok(); ev.forEach(k => popIn(cells[k])); gotEv(ev); if (found === DIFF.length) setTimeout(() => confetti(), 400); };
      return hit;
    });
    steps([...spots.map((h, i) => () => n.querySelectorAll('.dspot')[i * 2].dataset.t ? false : h()),
      () => { if (det) return false; det = put(n, 'obj/detective', 91, 104, 40, 'popin'); SND.whoosh(); }]);
  } });
  // 4. Комната допроса: «Make the questions!» — вопрос из перемешанных слов
  add({ id: 'interrogation', bg: 'bg/interrogation', keysBar: true, skip: 'answers', next: 'answers', render(n) {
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
  add({ id: 'answers', bg: 'bg/lab_dark', keysBar: true, next: 'safe', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Answer for the suspect!');
    put(n, 'obj/monitor', 50, 99, 84, '');
    const scr = el('div', { cls: 'mscreen' }); n.append(scr);
    let k = -1;
    const showK = () => {
      const A = D.answers[k]; scr.innerHTML = '';
      scr.append(el('div', { cls: 'mq' }, el('span', { cls: 'mn' }, `${k + 1}/${D.answers.length}`), A.q),
        el('div', { cls: 'mpics popin' }, ...A.img.map(p => el('img', { src: img(p) }))));
      SND.pop(); MW.refresh();
    };
    scr.append(el('div', { cls: 'mq', style: 'margin-top:20%' }, 'Who are you?'));
    SCREENS[cur].step = () => { if (k >= D.answers.length - 1) return false; k++; showK(); return true; };
  } });
  // 6. Сейф: код из цифр — верный ответ даёт цифру, цифра летит в ячейку
  add({ id: 'safe', bg: 'bg/lab_dark', keysBar: true, skip: 'password', next: 'password', render(n) {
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
    function finish() { done = true; card.remove(); confetti(); put(n, 'obj/safe', 50, 92, 44, 'popin glow'); }
    if (q < D.quiz.length) render(); else finish();
    SCREENS[cur].step = () => { if (done) return false; if (busy) return true; const b = card.querySelectorAll('.opt')[D.quiz[q].ok]; b.dataset.auto = '1'; answer(D.quiz[q].ok, b); return true; };
  } });
  // 7. «Enter a password» — код набирается на клавиатуре сейфа, замок отлетает, сейф открывается
  add({ id: 'password', bg: 'bg/lab_dark', keysBar: true, next: 'lineup', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Enter a password');
    const sf = put(n, 'obj/safe', 34, 90, 50, '');
    const lk = put(n, 'obj/padlock', 31, 66, 20, ''); lk.style.transition = 'transform 1s cubic-bezier(.4,0,.6,1), opacity 1s ease .3s';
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
      lk.style.transform = 'translate(-50%,-100%) translate(-6em,-14em) rotate(-200deg)'; lk.style.opacity = 0;
      setTimeout(() => {
        const op = put(n, 'obj/safe_open', 39.5, 93, 67); op.style.opacity = 0; op.style.transition = 'opacity .5s ease';
        sf.style.transition = 'opacity .5s ease'; requestAnimationFrame(() => requestAnimationFrame(() => { op.style.opacity = 1; sf.style.opacity = 0; }));
        confetti(); SND.ok();
      }, 700);
    }
    SCREENS[cur].step = () => { if (open) return false; if (typed.length < CODE.length && CODE.startsWith(typed)) { press(CODE[typed.length]); return true; } typed = ''; draw(); return true; };
  } });
  // 8. Кто преступник? — описание на слух, трое у ростомера (верный — справа, в очках и красной куртке)
  const MEN = [[21.5, 'm1'], [46, 'm2'], [73, 'crim']];
  add({ id: 'lineup', bg: 'bg/lineup', keysBar: true, next: 'portrait', render(n) {
    title(n, 'Who is the criminal?', 'top:1%');
    const hear = el('button', { cls: 'btn pur hear', style: 'top:auto;bottom:3%' }, '🔊 Listen'); n.append(hear);
    let heard = false, found = false, first = true;
    const play = () => { heard = true; say('criminal'); hear.classList.remove('hp'); void hear.offsetWidth; hear.classList.add('hp'); };
    hear.onclick = play;
    const zones = MEN.map(([x, id]) => { const z = el('button', { cls: 'man', style: `left:${x}%` }); z.onclick = () => pick(z, id === 'crim'); n.append(z); return z; });
    function pick(z, ok, auto) {
      if (found) return;
      if (!ok) { first = false; z.classList.remove('no'); void z.offsetWidth; z.classList.add('no'); SND.bad(); return; }
      found = true; if (!auto) autoMark('appearance', first); z.classList.add('yes'); z.append(el('span', { cls: 'gotit' }, 'Got him!')); SND.ok(); confetti();
    }
    SCREENS[cur].step = () => { if (!heard) { play(); return true; } if (!found) { pick(zones[2], true, true); return true; } return false; };
  } });
  // 9. Психологический портрет — только сильным (Skip): вопросы по одному, ребёнок отвечает за преступника
  add({ id: 'portrait', bg: 'bg/interrogation', keysBar: true, skip: 'formula', next: 'formula', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Answer for the criminal!');
    const b = el('div', { cls: 'bubble' }); n.append(b);
    let k = 0;
    const showK = () => { b.innerHTML = ''; b.append(el('div', { cls: 'qn' }, `${k + 1} / ${D.portrait.length}`), el('div', { cls: 'bq popin' }, D.portrait[k])); SND.pop(); };
    showK();
    SCREENS[cur].step = () => { if (k >= D.portrait.length - 1) return false; k++; showK(); return true; };
  } });
  // 10. Формула найдена: преступник отдаёт очки, перчатки, конфету; в сейфе флакон, фейерверк, звёзды уроку
  add({ id: 'formula', bg: 'bg/lab_dark', keysBar: true, next: 'bye', render(n) {
    title(n, 'We found him!');
    const sf = put(n, 'obj/safe_open', 50, 95, 66, '');
    let stage = 0, sbox = null;
    const give = () => { stage = 1; [['glasses', 6], ['gloves', 10], ['candy', 8]].forEach(([k, h], i) => setTimeout(() => { const d = put(n, 'obj/' + k, 110, 62, h, 'gift'); d.style.transition = 'left .8s cubic-bezier(.3,1.3,.5,1)'; requestAnimationFrame(() => requestAnimationFrame(() => { d.style.left = [12, 24, 33][i] + '%'; })); SND.whoosh(); }, i * 350)); };
    const formula = () => { stage = 2; $('.title').textContent = 'The formula!'; put(n, 'obj/fireworks', 20, 60, 50, 'popin'); put(n, 'obj/fireworks', 82, 55, 46, 'popin'); put(n, 'obj/formula', 45.5, 74, 30, 'popin glow'); SND.key(); confetti(); };
    SCREENS[cur].step = () => { if (stage === 0) { give(); return true; } if (stage === 1) { formula(); return true; } if (!sbox) { sbox = starsBox(n); stage = 3; return true; } return false; };
  } });
  // 11. Финал
  add({ id: 'bye', bg: 'bg/street', render(n) {
    n.append(el('div', { cls: 'dim' })); title(n, 'Case closed! Well done, detective!', 'top:22%;left:40%;max-width:60%;font-size:3em');
    put(n, 'obj/detective', 78, 100, 74, 'breathe'); put(n, 'obj/formula', 30, 92, 36, 'bounce');
    confetti();
  } });
}
