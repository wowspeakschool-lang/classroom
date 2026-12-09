# -*- coding: utf-8 -*-
"""Один файл со всем тренажёром: главная + все уроки внутри (переходы по #lesson/<id>).

    python3 -I build_single.py [путь_вывода]
Движок, стили, каталог и данные уроков вклеиваются в один HTML; видео грузится из Supabase.
"""
import json, os, sys, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check_lessons import read_js_object

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'Тренажёр_все_уроки.html')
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
router = r'''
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
