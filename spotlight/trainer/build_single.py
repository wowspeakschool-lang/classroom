# -*- coding: utf-8 -*-
"""Один файл со всем тренажёром: главная + все уроки внутри (переходы по #lesson/<id>).

    python3 -I build_single.py [путь_вывода] [--student]
--student — версия для ученика: без пометки группы (7–9 / 10+); главная — только список классов,
класс и урок открываются каждый в новом окне (вкладке).
Движок, стили, каталог и данные уроков вклеиваются в один HTML; видео грузится из Supabase.
"""
import json, os, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check_lessons import read_js_object

STUDENT = '--student' in sys.argv
args = [a for a in sys.argv[1:] if a != '--student']
OUT = args[0] if args else os.path.join(HERE, 'Тренажёр_все_уроки.html')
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
router = STUDENT_ROUTER if STUDENT else TEACHER_ROUTER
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
window.ALL_LESSONS = {safe(lessons)};</script>
<script>
{js}
</script>
<script>{router}</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf-8').write(html)
print(OUT, len(lessons), 'уроков', round(len(html) / 1024), 'КБ')
