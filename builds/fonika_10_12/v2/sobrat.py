# Сборка страниц v2: python3 sobrat.py 2 [3 …]  → lessons/reading10/v2/uN.html (на сайт едет как uN.html)
# uroki/uN.js: сверху `const D = {…};`, строка //----, ниже — экраны по порядку. mehaniki/*.js подключаются те, чьи M['…'] зовёт урок.
import os, re, sys, json
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..'); rd = lambda p: open(os.path.join(H, p), encoding='utf-8').read()
def frame():
    t = open(R + '/lessons/reading10/u10.html', encoding='utf-8').read() if not os.path.exists(H + '/telo.html') else rd('telo.html')
    if not os.path.exists(H + '/telo.html'):
        b = t[t.index('<body>') + 6:t.index('<script>')]; open(H + '/telo.html', 'w', encoding='utf-8').write(re.sub(r'Mission \d+', 'Mission @@N@@', b)); return rd('telo.html')
    return t
def build(n):
    d, s = rd(f'uroki/u{n}.js').split('//----', 1)
    ms = {}
    for f in sorted(os.listdir(H + '/mehaniki')):
        if f.endswith('.js'):
            j = rd('mehaniki/' + f)
            for k in re.findall(r"^M\['([^']+)'\]", j, re.M): assert k not in ms, f'дубль механики {k}'; ms[k] = f
    use = set(re.findall(r"M\['([^']+)'\]\(", s)); miss = use - set(ms); assert not miss, f'урок {n}: нет механик {miss}'
    fs = sorted({ms[k] for k in use}); js = '\n'.join(rd('mehaniki/' + f) for f in fs)
    css = rd('baza.css') + rd('karkas.css') + '\n'.join(rd('mehaniki/' + f[:-3] + '.css') for f in fs if os.path.exists(H + '/mehaniki/' + f[:-3] + '.css'))
    allp = set(re.findall(r"['\"]((?:geroi|sceny|obj|u3t|u3|frazy|rekv)/[a-z0-9_]+)['\"]", d + js + s + rd("karkas.js")))
    wait = sorted(p for p in allp if not os.path.exists(f'{R}/media/reading10/{p}.webp'))
    title = re.search(r"title: '([^']+)'", d).group(1)
    code = d + f'const WAIT = {json.dumps(wait)};\n' + rd('karkas.js') + js + s + rd('dvizhok.js')
    out = f'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>Reading Club 10+ · Mission {n} · {title}</title>\n<style>\n{css}</style>\n</head>\n<body>{frame().replace("@@N@@", str(n))}<script>\n{code}</script>\n</body>\n</html>\n'
    out = out.replace('../../media/', 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/')
    os.makedirs(R + '/lessons/reading10/v2', exist_ok=True); open(f'{R}/lessons/reading10/v2/u{n}.html', 'w', encoding='utf-8').write(out)
    print(f'u{n}: {len(out)//1024} КБ, механик {len(use)}' + (f', ждём картинки: {wait}' if wait else ''))
if __name__ == '__main__':
    for n in sys.argv[1:]: build(int(n))
