"""Папка звонка для app.wowteach.ru: python3 tools/build_zvonok_app.py <куда>  (…/lessons/zvonok).
Все файлы лежат рядом со страницей: картинку с чужого адреса браузер не даёт записать в видео."""
import os, shutil, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); out = sys.argv[1]; os.makedirs(f'{out}/v5', exist_ok=True)
s = open(f'{R}/zvonok_demo.html', encoding='utf-8').read()
for a, b in (('media/zvonok/v5/', 'v5/'), ('brand/', 'v5/')): assert a in s, a; s = s.replace(a, b)
assert 'media/' not in s
open(f'{out}/zvonok.html', 'w', encoding='utf-8').write(s)
open(f'{out}/zvuk.html', 'w', encoding='utf-8').write(open(f'{R}/zvonok_zvuk.html', encoding='utf-8').read().replace('media/zvonok/v5/', 'v5/'))  # временная проверка звука
for f in os.listdir(f'{R}/media/zvonok/v5'): shutil.copy(f'{R}/media/zvonok/v5/{f}', f'{out}/v5/{f}')
for f in ('splat_kids_logo.png', 'wowspeak_logo.png'): shutil.copy(f'{R}/brand/{f}', f'{out}/v5/{f}')
print(sum(len(x[2]) for x in os.walk(out)), 'файлов')
