#!/usr/bin/env python3
"""Проверка данных тренажёра Spotlight.

    python3 spotlight/trainer/check_lessons.py          # проверить все уроки
    python3 spotlight/trainer/check_lessons.py --show   # плюс список исправлений в заданиях fix — глазами

Что проверяется (ENGINE_SPEC.md): у каждого задания есть ответ; у каждого неверного варианта choice,
dialogue, odd и у каждого утверждения truefalse — своё объяснение; ответы gap/transform не пустые; order
склеивается в предложение; индексы highlight в пределах текста; нет дублей вариантов; у каждого задания
есть retry того же вида; правило «Разнообразие» (число и чередование типов). Плюс: объём урока по возрасту, модуль и тема есть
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
TYPES = {'choice', 'gap', 'transform', 'order', 'match', 'sort', 'fix',
         'truefalse', 'highlight', 'dialogue', 'odd'}
TYPING = {'gap', 'transform'}
# Правило «Разнообразие» (ENGINE_SPEC.md) действует для уроков, сделанных после него.
# Уроки, написанные раньше, по нему только предупреждаются — их содержание не трогаем.
LEGACY_VARIETY = {'sp2-a-an', 'sp3-a-an', 'sp3-to-be-negatives-questions',
                  'sp7-pp-already-just-yet', 'sp7-relative-clauses'}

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


def check_opts(w, opts, lo, hi, cards=False):
    """Варианты вида [{t, ok, why}]: lo–hi штук, ровно один ok, у каждого why, без дублей."""
    one, many, gen = ('карточка', 'карточек', 'карточки') if cards else ('вариант', 'вариантов', 'варианта')
    if not lo <= len(opts) <= hi:
        err(w, '%s должно быть %d–%d, сейчас %d' % (many, lo, hi, len(opts)))
    oks = [o for o in opts if o.get('ok')]
    if len(oks) != 1:
        err(w, 'ok: true должно быть ровно у одного (%s), сейчас у %d' % (one, len(oks)))
    for o in opts:
        if not nonempty(o.get('t')):
            err(w, 'пустая %s' % one if cards else 'пустой вариант')
        if not nonempty(o.get('why')):
            err(w, 'у %s %r нет объяснения why' % (gen, o.get('t')))
    ts = [norm(o.get('t')) for o in opts]
    if len(set(ts)) != len(ts):
        err(w, 'дубли среди %s: %s' % (many, ts))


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
    elif t == 'truefalse':
        rows = it.get('rows') or []
        if not 3 <= len(rows) <= 6:
            err(w, 'утверждений должно быть 3–6, сейчас %d' % len(rows))
        for r in rows:
            if not nonempty(r.get('s')):
                err(w, 'пустое утверждение')
            if not isinstance(r.get('ok'), bool):
                err(w, 'у утверждения %r нет ответа ok: true/false' % r.get('s'))
            if not nonempty(r.get('why')):
                err(w, 'у утверждения %r нет why (объяснение при ошибке)' % r.get('s'))
            if 'brief' in r and not nonempty(r.get('brief')):
                err(w, 'пустой brief у %r' % r.get('s'))
        ss = [norm(r.get('s')) for r in rows]
        if len(set(ss)) != len(ss):
            err(w, 'дубли утверждений')
        if rows and len({r.get('ok') for r in rows}) < 2:
            warn(w, 'все ответы одинаковые (%s) — так угадывается' % ('Верно' if rows[0].get('ok') else 'Неверно'))
        lab = it.get('labels')
        if lab is not None and not (isinstance(lab, list) and len(lab) == 2 and all(nonempty(x) for x in lab)):
            err(w, 'labels — две непустые надписи кнопок')
    elif t == 'highlight':
        toks = (it.get('text') or '').split(' ')
        if not nonempty(it.get('text')):
            err(w, 'нет text')
            return
        if '  ' in it['text']:
            err(w, 'двойной пробел в text — индексы слов съедут')
        ok = it.get('ok')
        if not isinstance(ok, list) or not ok:
            err(w, 'нет ok — индексов слов, которые надо отметить')
            return
        if not all(isinstance(i, int) and 0 <= i < len(toks) for i in ok):
            err(w, 'индексы ok вне текста (слов %d, индексы с 0): %s' % (len(toks), ok))
            return
        if len(set(ok)) != len(ok):
            err(w, 'дубли в ok')
        if len(ok) == len(toks):
            err(w, 'отмечать надо все слова — задание бессмысленно')
        for k, v in (it.get('notes') or {}).items():
            if not re.fullmatch(r'\d+', str(k)) or not 0 <= int(k) < len(toks):
                err(w, 'notes[%r] — такого слова нет (слов %d)' % (k, len(toks)))
            if not nonempty(v):
                err(w, 'пустое объяснение notes[%r]' % k)
        if not nonempty(it.get('why')):
            err(w, 'нет why (общее объяснение)')
        if not nonempty(it.get('task')):
            warn(w, 'нет task — инструкция возьмётся только из say задания')
        nsent = len(re.findall(r'[.?!](\s|$)', it['text']))
        if not 2 <= nsent <= 5:
            warn(w, 'в тексте %d предложений, по ТЗ 2–5' % nsent)
        if show:
            print('   highlight %s: %s' % (w.split(' ', 1)[-1], ', '.join(toks[i] for i in ok)))
    elif t == 'dialogue':
        names = it.get('names') or []
        if len(names) != 2 or not all(nonempty(n) for n in names) or names[0] == names[1]:
            err(w, 'names — два разных имени')
        lines = it.get('lines') or []
        if len(lines) < 2:
            err(w, 'реплик меньше двух')
        n_gaps = 0
        for k, ln in enumerate(lines, 1):
            if ln.get('who') not in (0, 1):
                err(w, 'реплика %d: who должно быть 0 или 1' % k)
            text = ln.get('t') or ''
            if not nonempty(text):
                err(w, 'реплика %d пустая' % k)
            if 'opts' in ln:
                n_gaps += 1
                if text.count('___') != 1:
                    err(w, 'реплика %d с вариантами: нужен ровно один пропуск ___' % k)
                check_opts('%s реплика %d' % (w, k), ln.get('opts') or [], 2, 3)
            elif '___' in text:
                err(w, 'реплика %d: пропуск ___ без вариантов opts' % k)
        if not n_gaps:
            err(w, 'нет ни одной реплики с выбором (opts)')
        if lines and len({ln.get('who') for ln in lines}) < 2:
            err(w, 'говорит только один собеседник')
    elif t == 'odd':
        check_opts(w, it.get('cards') or [], 4, 5, cards=True)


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
    # «Разнообразие»: 10+ — не меньше 6 разных типов, 7–9 — не меньше 5; один тип — не больше двух раз
    # и никогда два задания одного типа подряд. Старые уроки (LEGACY_VARIETY) — только предупреждение.
    variety = []
    need = 5 if group == '7-9' else 6
    if len(set(types)) < need:
        variety.append('разных типов %d, нужно не меньше %d' % (len(set(types)), need))
    many = sorted(t for t in set(types) if types.count(t) > 2)
    if many:
        variety.append('больше двух раз: %s' % ', '.join('%s ×%d' % (t, types.count(t)) for t in many))
    row = sorted({types[i] for i in range(1, len(types)) if types[i] == types[i - 1]})
    if row:
        variety.append('два задания подряд одного типа: %s' % ', '.join(row))
    if variety:
        if L.get('id') in LEGACY_VARIETY:
            if len(set(types)) < 3:
                err(rel, 'разных типов заданий меньше 3')
            warn(rel, 'урок до правила «Разнообразие»: ' + '; '.join(variety))
        else:
            for v in variety:
                err(rel, 'Разнообразие: ' + v)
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
            if r.get('type', it.get('type', t)) != it.get('type', t):
                err(w, 'retry другого типа (%s), а нужен %s' % (r.get('type'), it.get('type', t)))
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
