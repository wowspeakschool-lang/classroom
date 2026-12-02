"""Halloween: картинки загружаются один раз в память (blob) и дальше берутся оттуда.
Хранилище отдаёт файлы с «cache-control: no-cache», и браузер переспрашивал сервер о каждой
картинке при каждом показе — картинки появлялись с задержкой (замечание Анны 02.12.2026).
Правит готовые lessons/halloween/*.html на месте; повторный запуск ничего не меняет.
Запуск: python3 builds/halloween/blob_preload.py"""
import glob, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
OLD_PRE = ("U.forEach(function(u){var i=Object.assign(new Image(),{crossOrigin:'anonymous'});"
           "i.onload=function(){(i.decode?i.decode():Promise.resolve()).then(one,one)};i.onerror=one;i.src=u;K.push(i);});")
NEW_PRE = ("U.forEach(function(u){fetch(u,{mode:'cors'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){"
           "window.__blob[u]=URL.createObjectURL(b);var i=new Image();i.src=window.__blob[u];K.push(i);"
           "return (i.decode?i.decode():Promise.resolve()).catch(function(){})}).then(one,one)});")
HEAD = "<script>window.__blob={};window.B=function(u){return (u&&window.__blob[u])||u};</script>"
for f in sorted(glob.glob(R + '/lessons/halloween/*.html')):
    s = open(f).read()
    if 'window.__blob' in s:
        print('уже', os.path.basename(f)); continue
    assert s.count(OLD_PRE) == 1, f
    s = s.replace(OLD_PRE, NEW_PRE)
    i = s.index('<div id="hwPre"'); s = s[:i] + HEAD + s[i:]
    n = 0
    for a, b in (('function img(k){return ASSETS[k];}', 'function img(k){return window.B(ASSETS[k]);}'),
                 ('const img=k=>ASSETS[k];', 'const img=k=>window.B(ASSETS[k]);')):
        n += s.count(a); s = s.replace(a, b)
    assert n == 1, (f, n)
    open(f, 'w').write(s); print('готово', os.path.basename(f))
