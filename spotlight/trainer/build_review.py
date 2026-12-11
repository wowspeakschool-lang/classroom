# -*- coding: utf-8 -*-
"""Файл «Что проверить» для методиста (пункт 60): все уроки со статусом «вычитать» в одном HTML.

    python3 -I build_review.py [путь]   → spotlight/Что_проверить.html

Уроки сгруппированы по теме: тема показана один раз, под ней — уроки всех классов, где она есть.
У каждого урока галочка «вычитано»; у видео, которое стоит в нескольких уроках, — одна общая галочка
«видео проверено» (ставится один раз и видна во всех этих уроках). Отметки хранятся в браузере
(localStorage), их можно выгрузить файлом и загрузить обратно. Рядом с уроком — спорные места
из doubts.md. Урок открывается в том же окне (колёсиком — в новой вкладке).
"""
import json, os, re, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check_lessons import read_js_object

args = [a for a in sys.argv[1:] if not a.startswith('--')]
OUT = args[0] if args else os.path.join(HERE, '..', 'Что_проверить.html')
css = open(os.path.join(HERE, 'engine', 'trainer.css'), encoding='utf-8').read()
js = open(os.path.join(HERE, 'engine', 'trainer.js'), encoding='utf-8').read()
cat = read_js_object(os.path.join(HERE, 'catalog.js'), 'TRAINER_CATALOG')
status = {l['id']: l for l in json.load(open(os.path.join(HERE, 'status.json'), encoding='utf-8'))['lessons']}

lessons = {}
for f in sorted(glob.glob(os.path.join(HERE, 'lessons', 'sp*', '*.js'))):
    L = read_js_object(f, 'LESSON'); lessons[L['id']] = L

# порядок уроков — как в каталоге (класс → модуль → урок)
order = []
for gk in sorted(cat['grades'], key=lambda k: int(re.sub(r'\D', '', k) or 0)):
    for m in cat['grades'][gk]['modules']:
        for t in m['topics']:
            for l in t['lessons']:
                if l['id'] not in order:
                    order.append(l['id'])
todo = [i for i in order if status.get(i, {}).get('status') == 'вычитать']

slug = lambda i: i.split('-', 1)[1]
by_grade = {}
for i in todo:
    by_grade.setdefault(lessons[i]['grade'], []).append(i)

# спорные места: привязываем строку к урокам по слагу (класс — из «spN» в строке или из заголовка)
doubts, general = {}, []
grade_ctx = None
for line in open(os.path.join(HERE, 'doubts.md'), encoding='utf-8'):
    line = line.rstrip()
    h = re.match(r'^## Spotlight (\d+)\s*$', line)
    if line.startswith('## '):
        grade_ctx = int(h.group(1)) if h else None
        continue
    if not line.startswith('- '):
        continue
    text = line[2:]
    grades = [int(g) for g in re.findall(r'\bsp(\d+)\b', text)]
    if not grades:
        m = re.match(r'^(\d+)(?:–\d+)? ·', text)
        grades = [int(m.group(1))] if m else ([grade_ctx] if grade_ctx else [])
    hits = []
    for g in grades:
        for i in by_grade.get(g, []):
            if re.search(r'(?<![a-z-])' + re.escape(slug(i)) + r'(?![a-z])', text):
                hits.append(i)
    clean = re.sub(r'^sp\d+\s+', '', text)
    if hits:
        for i in hits:
            doubts.setdefault(i, []).append(clean)
    else:
        general.append(text)

# темы: одна тема — один раздел, внутри уроки всех классов
topics, video_use = [], {}
for i in todo:
    L = lessons[i]
    t = L.get('topic') or L['title']
    for tp in topics:
        if tp['name'] == t:
            break
    else:
        tp = {'name': t, 'items': []}; topics.append(tp)
    st = status[i]
    tp['items'].append({'id': i, 'grade': L['grade'], 'module': L['module'], 'title': L['title'],
                        'video': L.get('video') or '', 'tasks': len(L['exercises']),
                        'subtopics': [s.split(': ', 1)[-1] for s in st.get('subtopics', [])],
                        'doubts': doubts.get(i, [])})
    if L.get('video'):
        video_use.setdefault(L['video'], []).append(i)
for tp in topics:
    tp['grades'] = sorted({x['grade'] for x in tp['items']})

REVIEW = {'topics': topics, 'videoUse': video_use, 'general': general, 'total': len(todo),
          'videos': len(video_use)}
safe = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/')

EXTRA_CSS = r'''
.rv-bar{position:sticky;top:0;z-index:5;background:var(--card,#fff);border-bottom:1px solid #0001;padding:10px 0;margin-bottom:8px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.rv-count{font-weight:700;margin-right:auto}
.rv-bar button,.rv-bar label.btn{font:inherit;font-size:14px;padding:6px 10px;border-radius:8px;border:1px solid #0002;background:#fff;cursor:pointer;color:inherit}
.rv-bar select{font:inherit;font-size:14px;padding:5px 6px;border-radius:8px;border:1px solid #0002;max-width:100%}
.rv-progress{height:6px;border-radius:3px;background:#0001;width:100%;overflow:hidden}
.rv-progress i{display:block;height:100%;background:#2e9d5b;width:0}
.rv-topic{margin:18px 0 6px}
.rv-topic h2{margin:0 0 2px;font-size:20px}
.rv-topic .where{color:#666;font-size:14px}
.rv-item{border:1px solid #0001;border-radius:12px;padding:10px 12px;margin:8px 0;background:#fff}
.rv-item.done{background:#eef8f1;border-color:#2e9d5b55}
.rv-item .top{display:flex;gap:10px;align-items:flex-start}
.rv-item .top>div{min-width:0;flex:1;overflow-wrap:anywhere}
.rv-item .top input{width:22px;height:22px;flex:none;margin-top:2px}
.rv-item a.t{font-weight:700;word-break:break-word}
.rv-item .meta{color:#666;font-size:13px;margin:2px 0 6px}
.rv-item ul{margin:4px 0 0;padding-left:18px;font-size:14px}
.rv-item li{margin:2px 0}
.rv-vid{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.rv-vid label{font-size:13px;color:#2e6d9d;display:inline-flex;gap:4px;align-items:center;cursor:pointer}
.rv-doubt{background:#fff6dc;border-radius:8px;padding:6px 8px;margin-top:6px;font-size:14px}
.rv-doubt b{display:block;margin-bottom:2px}
.rv-general{background:#fff6dc;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px}
.rv-general summary{font-weight:700;cursor:pointer}
.rv-hidden{display:none}
@media (prefers-color-scheme: dark){.rv-item,.rv-bar button,.rv-bar label.btn,.rv-bar select{background:#1e1e1e;color:#eee}.rv-item.done{background:#183324}.rv-doubt,.rv-general{background:#3a3016;color:#eee}.rv-bar{background:#121212}}
'''

ROUTER = r'''
(function () {
  var root = document.getElementById('app'), R = window.REVIEW, KEY = 'spotlight-review-v1';
  var marks = { lessons: {}, videos: {} };
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.lessons) marks = { lessons: s.lessons || {}, videos: s.videos || {} }; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(marks)); } catch (e) {} }
  var onlyTodo = false, gradeFilter = '', lastAnchor = '';
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function vname(v) { return v.split('/').pop().replace(/\.mp4$/, ''); }
  function doneCount() { var n = 0; R.topics.forEach(function (tp) { tp.items.forEach(function (it) { if (marks.lessons[it.id]) n++; }); }); return n; }

  function renderList() {
    document.title = 'Что проверить — тренажёр Spotlight';
    document.body.className = 'age-teen';
    root.innerHTML = '';
    var hd = el('header', 'lesson-head');
    hd.appendChild(el('div', 'crumbs', 'Тренажёр Spotlight · для методиста'));
    hd.appendChild(el('h1', null, 'Что проверить'));
    hd.appendChild(el('p', null, 'Ответы, грамматику, орфографию и лексику я уже вычитала. Здесь вы смотрите, подходит ли видео к теме и адекватны ли задания. Тема показана один раз, под ней — уроки всех классов, где она есть. Видео, которое стоит в нескольких уроках, отмечается один раз. Отметки сохраняются в этом браузере; кнопка «Сохранить отметки» выгружает их файлом.'));
    root.appendChild(hd);

    var bar = el('div', 'rv-bar');
    var cnt = el('span', 'rv-count'); bar.appendChild(cnt);
    var sel = el('select'); sel.appendChild(new Option('Все классы', ''));
    var gs = {}; R.topics.forEach(function (tp) { tp.grades.forEach(function (g) { gs[g] = 1; }); });
    Object.keys(gs).sort(function (a, b) { return a - b; }).forEach(function (g) { sel.appendChild(new Option('Spotlight ' + g, g)); });
    sel.value = gradeFilter; sel.onchange = function () { gradeFilter = sel.value; apply(); };
    bar.appendChild(sel);
    var tg = el('button', null, onlyTodo ? 'Показать все' : 'Только невычитанные');
    tg.onclick = function () { onlyTodo = !onlyTodo; tg.textContent = onlyTodo ? 'Показать все' : 'Только невычитанные'; apply(); };
    bar.appendChild(tg);
    var sv = el('button', null, 'Сохранить отметки');
    sv.onclick = function () {
      var data = JSON.stringify({ saved: new Date().toISOString(), lessons: Object.keys(marks.lessons).filter(function (k) { return marks.lessons[k]; }), videos: Object.keys(marks.videos).filter(function (k) { return marks.videos[k]; }) }, null, 1);
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      a.download = 'отметки_вычитки_' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove();
    };
    bar.appendChild(sv);
    var ld = el('label', 'btn', 'Загрузить отметки'); var fi = document.createElement('input'); fi.type = 'file'; fi.accept = '.json,application/json'; fi.style.display = 'none';
    fi.onchange = function () {
      var f = fi.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { try { var d = JSON.parse(rd.result); (d.lessons || []).forEach(function (k) { marks.lessons[k] = 1; }); (d.videos || []).forEach(function (k) { marks.videos[k] = 1; }); save(); renderList(); } catch (e) { alert('Не получилось прочитать файл отметок'); } };
      rd.readAsText(f);
    };
    ld.appendChild(fi); bar.appendChild(ld);
    var pr = el('div', 'rv-progress'); var pi = el('i'); pr.appendChild(pi); bar.appendChild(pr);
    root.appendChild(bar);

    if (R.general.length) {
      var gd = el('details', 'rv-general'); gd.appendChild(el('summary', null, 'Общие спорные места (' + R.general.length + ')'));
      var ul0 = el('ul'); R.general.forEach(function (t) { ul0.appendChild(el('li', null, t)); }); gd.appendChild(ul0); root.appendChild(gd);
    }

    var nodes = [];
    R.topics.forEach(function (tp, ti) {
      var sec = el('section', 'rv-topic'); sec.id = 't' + ti;
      sec.appendChild(el('h2', null, tp.name));
      sec.appendChild(el('div', 'where', 'Встречается: ' + tp.grades.map(function (g) { return g + ' кл.'; }).join(', ')));
      var items = [];
      tp.items.forEach(function (it) {
        var box = el('div', 'rv-item'); box.id = 'l-' + it.id;
        var top = el('div', 'top');
        var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!marks.lessons[it.id]; cb.title = 'вычитано';
        cb.onchange = function () { if (cb.checked) marks.lessons[it.id] = 1; else delete marks.lessons[it.id]; save(); box.classList.toggle('done', cb.checked); count(); if (onlyTodo) apply(); };
        top.appendChild(cb);
        var w = el('div');
        var a = el('a', 't', it.title); a.href = '#lesson/' + it.id; a.onclick = function () { lastAnchor = 'l-' + it.id; };
        w.appendChild(a);
        w.appendChild(el('div', 'meta', 'Spotlight ' + it.grade + ' · ' + it.module + ' · заданий: ' + it.tasks));
        var ul = el('ul');
        var lv = el('li'); var vd = el('span', 'rv-vid'); vd.appendChild(el('b', null, 'Видео:'));
        if (it.video) {
          vd.appendChild(document.createTextNode(' ' + vname(it.video)));
          var uses = R.videoUse[it.video].length;
          var vl = el('label'); var vc = document.createElement('input'); vc.type = 'checkbox'; vc.className = 'vchk'; vc.dataset.v = it.video; vc.checked = !!marks.videos[it.video];
          vc.onchange = function () { if (vc.checked) marks.videos[it.video] = 1; else delete marks.videos[it.video]; save(); [].forEach.call(document.querySelectorAll('.vchk'), function (x) { if (x.dataset.v === it.video) x.checked = vc.checked; }); };
          vl.appendChild(vc); vl.appendChild(document.createTextNode(uses > 1 ? 'видео проверено (оно же ещё в ' + (uses - 1) + ' ур.)' : 'видео проверено'));
          vd.appendChild(vl);
        } else vd.appendChild(document.createTextNode(' нет'));
        lv.appendChild(vd); ul.appendChild(lv);
        var ls = el('li'); ls.appendChild(el('b', null, 'Что в уроке: ')); ls.appendChild(document.createTextNode(it.subtopics.join('; '))); ul.appendChild(ls);
        w.appendChild(ul);
        if (it.doubts.length) {
          var dd = el('div', 'rv-doubt'); dd.appendChild(el('b', null, 'Спорное — решите вы:'));
          var du = el('ul'); it.doubts.forEach(function (t) { du.appendChild(el('li', null, t)); }); dd.appendChild(du); w.appendChild(dd);
        }
        top.appendChild(w); box.appendChild(top);
        if (cb.checked) box.classList.add('done');
        sec.appendChild(box); items.push({ node: box, it: it });
      });
      root.appendChild(sec); nodes.push({ sec: sec, items: items });
    });

    function count() { var d = doneCount(); cnt.textContent = 'Вычитано ' + d + ' из ' + R.total; pi.style.width = (100 * d / R.total) + '%'; }
    function apply() {
      nodes.forEach(function (n) {
        var vis = 0;
        n.items.forEach(function (x) {
          var hide = (onlyTodo && marks.lessons[x.it.id]) || (gradeFilter && String(x.it.grade) !== gradeFilter);
          x.node.classList.toggle('rv-hidden', !!hide); if (!hide) vis++;
        });
        n.sec.classList.toggle('rv-hidden', !vis);
      });
    }
    count(); apply();
  }

  function route() {
    var m = location.hash.match(/^#lesson\/(.+)$/);
    if (m && window.ALL_LESSONS[m[1]]) {
      document.body.className = '';
      Trainer.mountLesson(root, window.ALL_LESSONS[m[1]]);
      var b = root.querySelector('.back'); if (b) { b.setAttribute('href', '#'); b.textContent = '← К списку проверки'; }
      window.scrollTo(0, 0);
      return;
    }
    renderList();
    var t = lastAnchor && document.getElementById(lastAnchor);
    if (t) t.scrollIntoView({ block: 'center' }); else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
'''

used = set(todo)
html = f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Что проверить — тренажёр Spotlight</title>
<style>
{css}
{EXTRA_CSS}
</style>
</head>
<body>
<div id="app" data-page="single"></div>
<script>window.TRAINER_CATALOG = {safe(cat)};
window.ALL_LESSONS = {safe({k: v for k, v in lessons.items() if k in used})};
window.REVIEW = {safe(REVIEW)};</script>
<script>
{js}
</script>
<script>{ROUTER}</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf-8').write(html)
nd = sum(len(v) for v in doubts.values())
print(OUT, len(todo), 'уроков,', len(topics), 'тем,', len(video_use), 'видео,',
      nd, 'спорных мест у уроков,', len(general), 'общих,', round(len(html) / 1024), 'КБ')
