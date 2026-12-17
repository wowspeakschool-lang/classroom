"""Spotlight 3: план колод и картинок (17.12.2026, единый вид; Contents нет — «Module N»).
tsv/grade_3.tsv → plan/g3_plan.tsv. Картинки: r — то же слово в тренажёре с тем же смыслом (только
рисованные, без фото Spotlight 9–11; список reuse.json из базы), s — смысл сверен вручную при другом переводе,
n:<url> — нарисовано (sp3), '' — без картинки, 'draw' — ещё рисуется."""
import csv, os, json, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
sys.path.insert(0, '../vocab-images/sp3'); from desc import D
R = json.load(open('../vocab-images/sp3/reuse.json'))
NEW = {x[0]: x[1] for x in json.load(open('../vocab-images/sp3/export_rows.json'))} if os.path.exists('../vocab-images/sp3/export_rows.json') else {}
SPLIT = {  # большой юнит — по темам
 'Unit 9: Cows are funny!': {'тело и внешность': {223,225,226,228,229,230,231,232,234,235,236,237,239}, 'животные и поезд': {224,227,233,238}},
 'Fun at school': {'счёт, фигуры и время': {103,107,113,119,120,123,125,127,129},
                   'животные': {108,110,124,130,131,132},
                   'семья, книги и картины': {104,105,106,109,111,112,114,115,116,117,118,121,122,126,128}},
 'Unit 10: Clever animals!': {'животные': set(range(240, 248)), 'числа': set(range(248, 257))},
}
OTHER = 'Другие разделы'
out = []
for i, r in enumerate(csv.DictReader(open('tsv/grade_3.tsv'), delimiter='\t'), 1):
    m, s, t = r['module'], r['section'], r['term'].strip()
    if m.startswith('Module'):
        folder, deck = m, s
        for top, ids in SPLIT.get(s, {}).items():
            if i in ids: deck = f'{s} · {top}'
    elif m.startswith(('Cultural', 'Spotlight on Russia')):
        n, title = s.split('. ', 1)
        folder = f'Module {n}'; deck = ('Culture Corner' if m.startswith('Cultural') else 'Spotlight on Russia') + f' {n}: {title}'
    else:
        folder, deck = OTHER, m
        for top, ids in SPLIT.get(m, {}).items():
            if i in ids: deck = f'{m} · {top}'
    if i in R['reuse']: img = 'r'
    elif i in R['same']: img = 's'
    elif D.get(i, ('skip',))[0] == 'skip': img = ''
    else: img = 'n:' + NEW[i] if i in NEW else 'draw'
    out.append([folder, '', deck, m, s, t, r['translation'].strip(), img, i])
w = csv.writer(open('plan/g3_plan.tsv', 'w'), delimiter='\t', lineterminator='\n')
w.writerow(['folder', 'subfolder', 'deck', 'module', 'section', 'term', 'translation', 'image', 'row']); w.writerows(out)
import collections
for f in dict.fromkeys(x[0] for x in out):
    for d in dict.fromkeys(x[2] for x in out if x[0] == f):
        xs = [x for x in out if x[0] == f and x[2] == d]; c = collections.Counter(x[7][:1] or '-' for x in xs)
        print(f, '|', d, '|', len(xs), '|', c['r'] + c['s'], '|', c['d'] + c['n'], '|', c['-'])
