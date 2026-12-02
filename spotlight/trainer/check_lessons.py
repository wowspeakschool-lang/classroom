#!/usr/bin/env python3
"""Проверка данных тренажёра Spotlight.

    python3 spotlight/trainer/check_lessons.py          # проверить все уроки
    python3 spotlight/trainer/check_lessons.py --show   # плюс список исправлений в заданиях fix — глазами

Что проверяется (ENGINE_SPEC.md): у каждого задания есть ответ; у каждого неверного варианта choice —
своё объяснение; ответы gap/transform не пустые; order склеивается в предложение; нет дублей вариантов;
у каждого задания есть retry того же вида. Плюс: объём урока по возрасту, модуль и тема есть
в data/gN.json, страница урока подключает данные и движок, урок есть в catalog.js.
Код выхода 1, если есть ошибки (предупреждения не мешают).
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, '..', 'data')
TYPES = {'choice', 'gap', 'transform', 'order', 'match', 'sort', 'fix'}
TYPING = {'gap', 'transform'}

errors, warnings = [], []


def err(where, msg):
    errors.append('%s: %s' % (where, msg))


def warn(where, msg):
    warnings.append('%s: %s' % (where, msg))


def norm(s):
    """Как norm() в engine/trainer.js."""
    s = re.sub('[‘’ʼ`´]', "'", str(s or '')).lower()
    s = re.sub('[.,!?;:"«»“”]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def read_js_object(path, var):
    text = open(path, encoding='utf-8').read()
    m = re.search(r'^window\.%s\s*=\s*' % re.escape(var), text, re.M)
    if not m:
        raise ValueError('нет "window.%s = "' % var)
    body = text[m.end():].rstrip().rstrip(';')
    return json.loads(body)


def nonempty(x):
    return isinstance(x, str) and x.strip() != ''


def strings(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from strings(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from strings(v)


def check_wrong(w, it, accepted):
    for k, x in enumerate(it.get('wrong', [])):
        if not x.get('a') or not nonempty(x.get('why')):
            err(w, 'wrong[%d]: нужны a и why' % k)
            continue
        alist = x['a'] if isinstance(x['a'], list) else [x['a']]
        for a in alist:
            if norm(a) in accepted:
                err(w, 'вариант %r помечен и верным, и неверным' % a)


def check_item(w, t, it, show):
    if t == 'choice':
        opts = it.get('opts') or []
        if not 2 <= len(opts) <= 4:
            err(w, 'вариантов должно быть 2–4, сейчас %d' % len(opts))
        oks = [o for o in opts if o.get('ok')]
        if len(oks) != 1:
            err(w, 'верных вариантов должно быть ровно 1, сейчас %d' % len(oks))
        for o in opts:
            if not nonempty(o.get('t')):
                err(w, 'пустой вариант')
            if not nonempty(o.get('why')):
                err(w, 'у варианта %r нет объяснения' % o.get('t'))
        ts = [norm(o.get('t')) for o in opts]
        if len(set(ts)) != len(ts):
            err(w, 'дубли среди вариантов: %s' % ts)
        q = it.get('q')
        if q is not None and q.count('___') > 1:
            err(w, 'в q больше одного пропуска ___')
    elif t in ('gap', 'transform'):
        if t == 'gap' and (it.get('q') or '').count('___') != 1:
            err(w, 'в q должен быть ровно один пропуск ___')
        if t == 'transform' and not nonempty(it.get('src')):
            err(w, 'нет src')
        ans = it.get('answers') or []
        if not ans or not all(nonempty(a) for a in ans):
            err(w, 'пустой список answers или пустой ответ')
        na = [norm(a) for a in ans]
        if len(set(na)) != len(na):
            err(w, 'дубли в answers: %s' % ans)
        if not nonempty(it.get('why')):
            err(w, 'нет why (почему так правильно)')
        check_wrong(w, it, set(na))
    elif t == 'order':
        words, ans = it.get('words') or [], it.get('answer') or ''
        if len(words) < 2:
            err(w, 'слишком мало слов')
        if not re.search(r'[.?!]$', ans):
            err(w, 'answer должен кончаться точкой, ? или !')
        if norm(' '.join(words)) != norm(ans):
            err(w, 'слова %r не склеиваются в %r' % (' '.join(words), ans))
        bag = sorted(norm(x) for x in ' '.join(words).split())
        for a in it.get('alt', []):
            if sorted(norm(a).split()) != bag:
                err(w, 'alt %r собран не из тех же слов' % a)
        accepted = {norm(ans)} | {norm(a) for a in it.get('alt', [])}
        for x in it.get('extra', []):
            if norm(x) in {norm(y) for y in words}:
                warn(w, 'лишнее слово %r совпадает с нужным — проверка всё равно сработает, но так путанее' % x)
        for k in (it.get('extraWhy') or {}):
            if k not in it.get('extra', []):
                err(w, 'extraWhy[%r] — такого лишнего слова нет' % k)
        for x in it.get('extra', []):
            if not (it.get('extraWhy') or {}).get(x):
                warn(w, 'нет extraWhy для лишнего слова %r' % x)
        for x in it.get('wrong', []):
            if norm(x.get('a')) in accepted:
                err(w, 'wrong %r совпадает с правильным' % x.get('a'))
            if not nonempty(x.get('why')):
                err(w, 'wrong без why')
        if not nonempty(it.get('why')):
            err(w, 'нет why')
    elif t == 'match':
        pairs = it.get('pairs') or []
        if not 2 <= len(pairs) <= 6:
            err(w, 'пар должно быть 2–6')
        ls = [norm(p.get('l')) for p in pairs]
        rs = [norm(p.get('r')) for p in pairs]
        if len(set(ls)) != len(ls):
            err(w, 'левые значения повторяются')
        if len(set(rs)) != len(rs):
            err(w, 'правые значения повторяются — сопоставление неоднозначно')
        for p in pairs:
            if not (nonempty(p.get('l')) and nonempty(p.get('r')) and nonempty(p.get('why'))):
                err(w, 'у пары нужны l, r, why: %r' % p)
    elif t == 'sort':
        cols, cards = it.get('cols') or [], it.get('cards') or []
        if len(cols) < 2:
            err(w, 'столбиков меньше двух')
        used = set()
        for c in cards:
            if not isinstance(c.get('c'), int) or not 0 <= c['c'] < len(cols):
                err(w, 'карточка %r: неверный столбик' % c.get('t'))
            else:
                used.add(c['c'])
            if not nonempty(c.get('why')):
                err(w, 'карточка %r без why' % c.get('t'))
        if len(used) != len(cols):
            err(w, 'есть пустой столбик')
        ts = [norm(c.get('t')) for c in cards]
        if len(set(ts)) != len(ts):
            err(w, 'дубли карточек')
    elif t == 'fix':
        toks = (it.get('s') or '').split(' ')
        bad = it.get('bad')
        if not isinstance(bad, int) or not 0 <= bad < len(toks):
            err(w, 'bad указывает мимо предложения')
            return
        core = re.sub(r'[.,!?]+$', '', toks[bad])
        fix = it.get('fix') or []
        if not fix or not all(nonempty(f) for f in fix):
            err(w, 'пустой fix')
        if norm(core) in {norm(f) for f in fix}:
            err(w, 'исправление совпадает с ошибочным словом %r' % core)
        if it.get('opts'):
            no = [norm(o) for o in it['opts']]
            if len(set(no)) != len(no):
                err(w, 'дубли в opts')
            if not any(norm(f) in no for f in fix):
                err(w, 'среди opts нет правильного исправления')
            if norm(core) in no:
                err(w, 'в opts есть само ошибочное слово')
        if not nonempty(it.get('why')):
            err(w, 'нет why')
        check_wrong(w, it, {norm(f) for f in fix})
        if show:
            fixed = ' '.join(('[%s → %s]' % (core, fix[0]) if i == bad else x) for i, x in enumerate(toks))
            print('   fix %s: %s' % (w.split(' ', 1)[-1], fixed))


def check_lesson(path, catalog, gdata, ids, show):
    rel = os.path.relpath(path, HERE)
    try:
        L = read_js_object(path, 'LESSON')
    except Exception as e:  # noqa: BLE001
        err(rel, 'не читается как JSON: %s' % e)
        return None
    for k in ('id', 'grade', 'group', 'module', 'topic', 'title', 'memo', 'exercises'):
        if k not in L:
            err(rel, 'нет поля %s' % k)
    if L.get('id') in ids:
        err(rel, 'id %r уже занят' % L.get('id'))
    ids.add(L.get('id'))
    folder = os.path.basename(os.path.dirname(path))
    if folder != 'sp%s' % L.get('grade'):
        err(rel, 'лежит в %s, а grade = %s' % (folder, L.get('grade')))
    group = L.get('group')
    if group not in ('7-9', '10+'):
        err(rel, 'group должен быть "7-9" или "10+"')
    elif (group == '7-9') != (L.get('grade', 0) <= 4):
        warn(rel, 'группа %s для Spotlight %s — по ТЗ 7–9 = Spotlight 2–4' % (group, L.get('grade')))
    if 'video' in L and not (nonempty(L['video']) and L['video'].lower().endswith(('.mp4', '.webm', '.mov'))):
        err(rel, 'video — путь к файлу в бакете или поля нет вовсе')

    # объём — строго по учебнику этого класса
    rows = [r for r in gdata if r.get('grade') == L.get('grade')]
    if not any(r['module'] == L.get('module') and r['topic'] == L.get('topic') for r in rows):
        err(rel, 'в data/g*.json нет строки: класс %s, %r, тема %r' % (L.get('grade'), L.get('module'), L.get('topic')))

    memo = L.get('memo') or {}
    if not nonempty(memo.get('rule')):
        err(rel, 'в памятке нет правила')
    ex_ = memo.get('examples') or []
    if not 3 <= len(ex_) <= 5:
        err(rel, 'примеров в памятке должно быть 3–5, сейчас %d' % len(ex_))
    for e in ex_:
        if not (nonempty(e.get('en')) and nonempty(e.get('ru'))):
            err(rel, 'пример без en/ru: %r' % e)
    tb = memo.get('table')
    if tb and any(len(r) != len(tb['head']) for r in tb['rows']):
        err(rel, 'в таблице памятки строки разной длины')

    exs = L.get('exercises') or []
    lo, hi = (5, 6) if group == '7-9' else (8, 12)
    if not lo <= len(exs) <= hi:
        err(rel, 'заданий для группы %s должно быть %d–%d, сейчас %d' % (group, lo, hi, len(exs)))
    types = [e.get('type') for e in exs]
    if not 3 <= len(set(types)) <= 5:
        err(rel, 'разных типов заданий должно быть 3–5, сейчас %d: %s' % (len(set(types)), sorted(set(types))))
    if group == '7-9':
        typing = [t for t in types if t in TYPING] + [e['type'] for e in exs if e.get('type') == 'fix' and not all(i.get('opts') for i in e['items'])]
        if typing:
            warn(rel, 'группа 7–9: задания с набором текста (%s) — по ТЗ их минимум' % ', '.join(typing))

    n_items = 0
    for ei, ex in enumerate(exs, 1):
        t = ex.get('type')
        wx = '%s задание %d' % (rel, ei)
        if t not in TYPES:
            err(wx, 'неизвестный тип %r' % t)
            continue
        if not nonempty(ex.get('title')):
            err(wx, 'нет title')
        if not nonempty(ex.get('hint')) and not all(nonempty(i.get('hint')) for i in ex.get('items', [])):
            err(wx, 'нет подсказки (hint)')
        items = ex.get('items') or []
        if not items:
            err(wx, 'нет items')
        for ii, it in enumerate(items, 1):
            n_items += 1
            w = '%s.%d' % (wx, ii)
            check_item(w, t, it, show)
            r = it.get('retry')
            if not isinstance(r, dict):
                err(w, 'нет retry (запасного варианта для «Исправь свои ошибки»)')
                continue
            if 'retry' in r:
                err(w, 'у retry не должно быть своего retry')
            if json.dumps(r, sort_keys=True) == json.dumps({k: v for k, v in it.items() if k != 'retry'}, sort_keys=True):
                err(w, 'retry совпадает с самим заданием — нужно другое предложение')
            check_item(w + ' retry', t, r, show)

    for s in strings(L):
        if s.count('*') % 2:
            err(rel, 'непарная звёздочка (жирный) в %r' % s[:60])
        if re.search('[‘’]', s):
            warn(rel, 'типографский апостроф в %r — в данных пишем прямой \'' % s[:60])

    # страница урока
    html = path[:-3] + '.html'
    slug = os.path.basename(path)[:-3]
    if not os.path.exists(html):
        err(rel, 'нет страницы %s' % os.path.basename(html))
    else:
        h = open(html, encoding='utf-8').read()
        if 'src="%s.js"' % slug not in h:
            err(rel, 'страница не подключает %s.js' % slug)
        if '../../engine/trainer.js' not in h or '../../engine/trainer.css' not in h:
            err(rel, 'страница не подключает движок')
        if h.find('src="%s.js"' % slug) > h.find('engine/trainer.js'):
            err(rel, 'данные урока должны подключаться раньше движка')

    # каталог
    href = 'lessons/%s/%s.html' % (folder, slug)
    found = None
    g = (catalog.get('grades') or {}).get(str(L.get('grade'))) or {}
    for m in g.get('modules', []):
        for tp in m.get('topics', []):
            for ls in tp.get('lessons', []):
                if ls.get('id') == L.get('id'):
                    found = (m['module'], tp['topic'], ls)
    if not found:
        err(rel, 'урока нет в catalog.js')
    else:
        mod, top, ls = found
        if ls.get('href') != href:
            err(rel, 'в catalog.js href %r, а должен быть %r' % (ls.get('href'), href))
        if ls.get('title') != L.get('title'):
            err(rel, 'в catalog.js другое название: %r' % ls.get('title'))
        if mod != L.get('module') or top != L.get('topic'):
            err(rel, 'в catalog.js урок лежит в %r / %r' % (mod, top))
        if bool(ls.get('video')) != bool(L.get('video')):
            err(rel, 'в catalog.js отметка video не совпадает с уроком')
        if g.get('group') != group:
            err(rel, 'в catalog.js у класса группа %r' % g.get('group'))

    print('ok  %-52s %2d заданий, %2d пунктов · %s%s' % (
        rel, len(exs), n_items, ', '.join(types), ' · видео' if L.get('video') else ''))
    return L


def main():
    show = '--show' in sys.argv
    try:
        catalog = read_js_object(os.path.join(HERE, 'catalog.js'), 'TRAINER_CATALOG')
    except Exception as e:  # noqa: BLE001
        err('catalog.js', 'не читается: %s' % e)
        catalog = {}
    gdata = []
    for f in glob.glob(os.path.join(DATA, 'g*.json')):
        if re.search(r'g\d+(_\d+)?\.json$', f):
            gdata.extend(json.load(open(f, encoding='utf-8')))
    ids = set()
    files = sorted(glob.glob(os.path.join(HERE, 'lessons', 'sp*', '*.js')))
    for path in files:
        check_lesson(path, catalog, gdata, ids, show)
    for gr, g in (catalog.get('grades') or {}).items():
        for m in g.get('modules', []):
            for tp in m.get('topics', []):
                for ls in tp.get('lessons', []):
                    if ls.get('id') not in ids:
                        err('catalog.js', 'урок %r есть в каталоге, но файла нет' % ls.get('id'))
                    if not os.path.exists(os.path.join(HERE, ls.get('href', ''))):
                        err('catalog.js', 'нет страницы %r' % ls.get('href'))
        if not os.path.exists(os.path.join(HERE, 'sp%s.html' % gr)):
            err('catalog.js', 'нет страницы класса sp%s.html' % gr)
    for w in warnings:
        print('WARN', w)
    for e in errors:
        print('ERR ', e)
    print('уроков: %d, ошибок: %d, предупреждений: %d' % (len(files), len(errors), len(warnings)))
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
