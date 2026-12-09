# -*- coding: utf-8 -*-
"""Один файл со всем тренажёром: главная + все уроки внутри (переходы по #lesson/<id>).

    python3 -I build_single.py            → spotlight/Тренажёр_Spotlight.html (как видит ученик) — ЕДИНСТВЕННЫЙ файл для методиста
    python3 -I build_single.py [путь] [--teacher|--review]  — служебные варианты, методисту не отправлять
--student — версия для ученика: без пометки группы (7–9 / 10+); главная — только список классов,
класс и урок открываются каждый в новом окне (вкладке).
--review — файл для методиста: только уроки со статусом «вычитать» (status.json), каждый один раз,
с видео и подтемами; урок открывается в новом окне.
Движок, стили, каталог и данные уроков вклеиваются в один HTML; видео грузится из Supabase.
"""
import json, os, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check_lessons import read_js_object

STUDENT = '--teacher' not in sys.argv and '--review' not in sys.argv  # по умолчанию — как видит ученик (решение 09.12)
REVIEW = '--review' in sys.argv
args = [a for a in sys.argv[1:] if not a.startswith('--')]
OUT = args[0] if args else os.path.join(HERE, '..', 'Тренажёр_Spotlight.html')
css = open(os.path.join(HERE, 'engine', 'trainer.css'), encoding='utf-8').read()
js = open(os.path.join(HERE, 'engine', 'trainer.js'), encoding='utf-8').read()
cat = read_js_object(os.path.join(HERE, 'catalog.js'), 'TRAINER_CATALOG')
lessons = {}
for f in sorted(glob.glob(os.path.join(HERE, 'lessons', 'sp*', '*.js'))):
    L = read_js_object(f, 'LESSON'); lessons[L['id']] = L
for g in cat['grades'].values():
    for m in g['modules']:
        for t in m['topics']:
            for l in t['lessons']:
                assert l['id'] in lessons, l['id']
                l['href'] = '#lesson/' + l['id']
safe = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/')
TEACHER_ROUTER = r'''
(function () {
  var root = document.getElementById('app');
  function route() {
    var hsh = location.hash, m = hsh.match(/^#lesson\/(.+)$/);
    document.body.className = '';
    if (m && window.ALL_LESSONS[m[1]]) {
      var L = window.ALL_LESSONS[m[1]];
      Trainer.mountLesson(root, L);
      var b = root.querySelector('.back'); if (b) b.setAttribute('href', '#sp' + L.grade);
      window.scrollTo(0, 0);
    } else {
      document.title = 'Тренажёр грамматики Spotlight';
      Trainer.mountIndex(root);
      [].forEach.call(root.querySelectorAll('a[href^="sp"]'), function (a) { a.setAttribute('href', '#' + a.getAttribute('href').replace('.html', '')); });
      var t = hsh && document.getElementById(hsh.slice(1));
      if (t) t.scrollIntoView(); else window.scrollTo(0, 0);
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();
'''
STUDENT_ROUTER = r'''
(function () {
  var root = document.getElementById('app');
  function tidy() {
    // ученику не показываем группу; класс и урок — в новом окне
    [].forEach.call(root.querySelectorAll('.tag'), function (t) { if (/группа/.test(t.textContent)) t.remove(); });
    [].forEach.call(root.querySelectorAll('a[href^="#sp"], a[href^="#lesson/"]'), function (a) { a.setAttribute('target', '_blank'); });
  }
  function route() {
    var hsh = location.hash, m = hsh.match(/^#lesson\/(.+)$/), g = hsh.match(/^#sp(\d+)$/);
    document.body.className = '';
    window.scrollTo(0, 0);
    if (m && window.ALL_LESSONS[m[1]]) {
      var L = window.ALL_LESSONS[m[1]];
      Trainer.mountLesson(root, L);
      var b = root.querySelector('.back'); if (b) { b.setAttribute('href', '#sp' + L.grade); b.textContent = '← Spotlight ' + L.grade; }
    } else if (g) {
      Trainer.mountClass(root, Number(g[1]));
      document.title = 'Spotlight ' + g[1] + ' — тренажёр грамматики';
      var b2 = root.querySelector('.back'); if (b2) b2.setAttribute('href', '#');
    } else {
      document.title = 'Тренажёр грамматики Spotlight';
      Trainer.mountIndex(root);
      [].forEach.call(root.querySelectorAll('section.module'), function (x) { x.remove(); });
    }
    tidy();
  }
  window.addEventListener('hashchange', route);
  route();
})();
'''
status = json.load(open(os.path.join(HERE, 'status.json'), encoding='utf-8'))
review = []
for st in status['lessons']:
    if st['status'] != 'вычитать' or st['id'] not in lessons:
        continue
    L = lessons[st['id']]
    review.append({'id': L['id'], 'grade': L['grade'], 'group': L['group'], 'module': L['module'], 'topic': L['topic'], 'title': L['title'],
                   'video': L.get('video', ''), 'subtopics': st['subtopics'], 'proof': st.get('proof', ''),
                   'tasks': len(L.get('tasks', L.get('exercises', [])))})
review.sort(key=lambda r: (r['grade'], r['id']))
REVIEW_ROUTER = r'''
(function () {
  var root = document.getElementById('app'), R = window.REVIEW;
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function route() {
    var m = location.hash.match(/^#lesson\/(.+)$/);
    document.body.className = ''; window.scrollTo(0, 0);
    if (m && window.ALL_LESSONS[m[1]]) {
      Trainer.mountLesson(root, window.ALL_LESSONS[m[1]]);
      var b = root.querySelector('.back'); if (b) { b.setAttribute('href', '#'); b.textContent = '← К списку проверки'; }
      return;
    }
    document.title = 'Проверка уроков тренажёра';
    document.body.classList.add('age-teen');
    root.innerHTML = '';
    var hd = el('header', 'lesson-head'); hd.appendChild(el('div', 'crumbs', 'Тренажёр Spotlight · для методиста'));
    hd.appendChild(el('h1', null, 'На проверку: ' + R.length + ' уроков'));
    hd.appendChild(el('p', null, 'Ответы, грамматику, орфографию и лексику я уже вычитала. Вам — подходит ли видео к теме и адекватны ли задания. Урок открывается в новом окне.'));
    root.appendChild(hd);
    R.forEach(function (r, i) {
      var s = el('section', 'module');
      var h2 = el('h2'); var a = el('a', null, (i + 1) + '. ' + r.title); a.href = '#lesson/' + r.id; a.target = '_blank'; h2.appendChild(a); s.appendChild(h2);
      s.appendChild(el('h3', null, 'Spotlight ' + r.grade + ' · ' + r.module + ' · группа ' + r.group.replace('-', '–')));
      var ul = el('ul', 'lesson-list');
      var li1 = el('li'); li1.appendChild(el('b', null, 'Видео: ')); li1.appendChild(document.createTextNode(r.video ? r.video.split('/').pop().replace(/\.mp4$/, '') : 'нет')); ul.appendChild(li1);
      var li2 = el('li'); li2.appendChild(el('b', null, 'Что в уроке: ')); li2.appendChild(document.createTextNode(r.subtopics.map(function (x) { return x.split(': ').slice(1).join(': ') || x; }).join('; '))); ul.appendChild(li2);
      var li3 = el('li'); li3.appendChild(el('b', null, 'Заданий: ')); li3.appendChild(document.createTextNode(r.tasks + (r.proof ? ' · вычитано мной ' + r.proof : ''))); ul.appendChild(li3);
      s.appendChild(ul); root.appendChild(s);
    });
  }
  window.addEventListener('hashchange', route);
  route();
})();
'''
router = REVIEW_ROUTER if REVIEW else STUDENT_ROUTER if STUDENT else TEACHER_ROUTER
html = f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Тренажёр грамматики Spotlight</title>
<style>
{css}
</style>
</head>
<body>
<div id="app" data-page="single"></div>
<script>window.TRAINER_CATALOG = {safe(cat)};
window.ALL_LESSONS = {safe(lessons)};
window.REVIEW = {safe(review)};</script>
<script>
{js}
</script>
<script>{router}</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf-8').write(html)
print(OUT, len(lessons), 'уроков', round(len(html) / 1024), 'КБ')
