"""Собирает папку сайта для splat.wowspeak-online.ru и архив к ней.

python3 splat/tools/build_release.py <куда>     → <куда>/site и <куда>/splat_site.zip
index.html — лендинг (start.html), igra.html — челлендж, tetradka.html, konkurs.html. Исходники не меняются.
"""
import os, re, shutil, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(sys.argv[1], 'site')
HOST = 'splat.wowspeak-online.ru'
PAGES = {'start.html': 'index.html', 'index.html': 'igra.html', 'tetradka_demo.html': 'tetradka.html', 'konkurs_demo.html': 'konkurs.html'}

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
for src, dst in PAGES.items():
    s = open(os.path.join(ROOT, src), encoding='utf-8').read()
    for old, new in PAGES.items():
        if old.endswith('_demo.html'):
            s = s.replace(old, new)
    s = s.replace('href="./"', 'href="igra.html"').replace("href='./'", "href='igra.html'")
    s = s.replace("location.replace('start.html", "location.replace('./")
    s = s.replace("location.href = 'start.html", "location.href = './")
    s = s.replace('https://classroom.wowteach.ru/splat/', f'https://{HOST}/').replace('classroom.wowteach.ru/splat', HOST)
    s = s.replace('location.origin + location.pathname', "location.origin + '/'")   # «Поделиться» ведёт на лендинг
    assert 'classroom.wowteach.ru' not in s and 'start.html' not in s and not re.search(r'(tetradka|konkurs|landing)_demo', s), src
    open(os.path.join(OUT, dst), 'w', encoding='utf-8').write(s)
shutil.copy(os.path.join(ROOT, 'blink.js'), OUT)
skip = shutil.ignore_patterns('*.png.bak', '.*')
for d in ('audio', 'brand'):
    shutil.copytree(os.path.join(ROOT, d), os.path.join(OUT, d), ignore=skip)
for d in os.listdir(os.path.join(ROOT, 'media')):
    if d not in ('print', 'promo'):   # исходники распечаток и реклама сайту не нужны
        p = os.path.join(ROOT, 'media', d)
        (shutil.copytree if os.path.isdir(p) else shutil.copy)(p, os.path.join(OUT, 'media', d))
v2 = os.path.join(ROOT, 'print', 'v2')
shutil.copytree(v2, os.path.join(OUT, 'print', 'v2'), ignore=lambda d, fs: [f for f in fs if f.endswith('.png')])
shutil.make_archive(os.path.join(sys.argv[1], 'splat_site'), 'zip', OUT)
print('готово:', OUT)
