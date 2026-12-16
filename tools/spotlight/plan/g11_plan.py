"""Spotlight 11: план колод и картинок (11.12.2026, вид Spotlight 6–7 — Анна «да»).
tsv/grade_11.tsv + plan/g11_topics.json (темы по смыслу, раскладка помощниками по урокам) → plan/g11_plan.tsv.
Картинки: r — слово тренажёра с тем же смыслом (общий корень перевода, как g8_match); s — помощник сверил смысл
с картинкой тренажёра при другом переводе (sp11gpt/out_N.json, kind=reuse); n:<url> — нарисовано (Диск, папка «4»
и переделка); пусто — без картинки (kind=skip).
Колода: «<урок> · <тема>»; урок ≤ 12 слов — без темы; «@тема» — подпапка «Другие слова» модуля
(до 8 слов на модуль — одна колода «Module N · другие слова» прямо в папке модуля)."""
import csv, os, json, collections, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
sys.path.insert(0, '../vocab-images'); from lib import fname
# Contents нет (Анна 16.12.2026: «собирай колоды» без него) — модули «Module N», уроки по номеру
SUF = (' Phrasal verbs', ' Phrases', ' Idioms', ' Words often confused')
def lesson(sec, n):
    b = sec
    for s in SUF: b = b.replace(s, '')
    if b.lower().startswith('across the curriculum'): return 'Across the Curriculum' + b[len('Across the curriculum'):]
    return b
# картинки
G = '../vocab-images/sp11gpt'
inrows = {x['row'] for m in range(1, 9) for x in json.load(open(f'{G}/in_{m}.json'))}
outk = {x['row']: x for m in range(1, 9) for x in json.load(open(f'{G}/out_{m}.json'))}
newurl = {x[0]: x[1] for x in json.load(open(f'{G}/export_rows.json'))} if os.path.exists(f'{G}/export_rows.json') else {}
top = {x['i']: x['topic'] for a in range(4) for x in json.load(open(f'plan/g11_topics_{a}.json'))}
out, bag = [], collections.defaultdict(list)
for i, r in enumerate(csv.DictReader(open('tsv/grade_11.tsv'), delimiter='\t'), 1):
    term = r['term'].strip()
    if not term: continue
    n = int(r['module'].split()[1]); folder = f"Module {n}"
    if i not in inrows: img = 'r'   # готовая картинка или повтор слова внутри класса
    else:
        k = outk[i]['kind']
        img = 's' if k == 'reuse' else ('' if k == 'skip' else ('n:' + newurl[i] if i in newurl else 'missing'))
    les = lesson(r['section'], n); t = top[i]
    row = [folder, '', '', r['module'], les, term, r['translation'].strip(), img, i]
    if t.startswith('@'): bag[n].append((t[1:], row))
    else: row[2] = les + (' · ' + t if t else '')
    out.append(row)
for n, items in bag.items():
    groups = collections.OrderedDict()
    for g, row in items: groups.setdefault(g, []).append(row)
    if len(items) <= 8:
        for rows in groups.values():
            for row in rows: row[2] = f'Module {n} · другие слова'
        continue
    for g, rows in groups.items():
        for row in rows: row[1], row[2] = 'Другие слова', f'Module {n} · другие слова · {g}'
w = csv.writer(open('plan/g11_plan.tsv', 'w'), delimiter='\t', lineterminator='\n')
w.writerow(['folder', 'subfolder', 'deck', 'module', 'section', 'term', 'translation', 'image', 'row']); w.writerows(out)
print('модуль | колод | слов | есть картинка | рисовано | без картинки | нет файла')
for m in dict.fromkeys(x[0] for x in out):
    xs = [x for x in out if x[0] == m]; c = collections.Counter(x[7][:1] or '-' for x in xs)
    print(m, '|', len({x[2] for x in xs}), '|', len(xs), '|', c['r'] + c['s'], '|', c['n'], '|', c['-'], '|', c['m'])
small = collections.Counter((x[0], x[2]) for x in out)
print('колоды < 4:', [k for k, v in small.items() if v < 4])
