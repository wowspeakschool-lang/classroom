"""Spotlight 2: план колод и картинок (17.12.2026, единый вид; Contents нет — «Module N»; Spotlight on the UK/Russia — в «Другие разделы»: номер не совпадает с модулем).
tsv/grade_2.tsv → plan/g2_plan.tsv. Картинки: r — то же слово в тренажёре с тем же смыслом (только
рисованные, без фото Spotlight 9–11; список reuse.json из базы), s — смысл сверен вручную при другом переводе,
n:<url> — нарисовано (sp3), '' — без картинки, 'draw' — ещё рисуется."""
import csv, os, json, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
sys.path.insert(0, '../vocab-images/sp2'); from desc import D
R = json.load(open('../vocab-images/sp2/reuse.json'))
NEW = {x[0]: x[1] for x in json.load(open('../vocab-images/sp2/export_rows.json'))} if os.path.exists('../vocab-images/sp2/export_rows.json') else {}
SPLIT = {  # большой юнит — по темам
 'Unit 4: My Birthday!': {'числа': {74,75,76,79,80,83,84,85,87}, 'праздник': {69,70,71,72,73,77,78,81,82,86}},
}
MERGE = {  # колоды по 2–3 слова сводим по две-три
 ('Spotlight on the UK', '1'): 'Spotlight on the UK 1: Gardens · Crazy about Animals',
 ('Spotlight on the UK', '2'): 'Spotlight on the UK 2–3: Food · Teddy Bear Shops · Great Britain',
 ('Spotlight on the UK', '3'): 'Spotlight on the UK 2–3: Food · Teddy Bear Shops · Great Britain',
 ('Spotlight on Russia', '1'): 'Spotlight on Russia 1: Gardens · Pets',
 ('Spotlight on Russia', '2'): 'Spotlight on Russia 2–3: Food · Souvenirs · Holidays',
 ('Spotlight on Russia', '3'): 'Spotlight on Russia 2–3: Food · Souvenirs · Holidays',
}
OTHER = 'Другие разделы'
out = []
for i, r in enumerate(csv.DictReader(open('tsv/grade_2.tsv'), delimiter='\t'), 1):
    m, s, t = r['module'], r['section'], r['term'].strip()
    if m.startswith(('Module', 'Starter')):
        folder, deck = m, s
        for top, ids in SPLIT.get(s, {}).items():
            if i in ids: deck = f'{s} · {top}'
    elif m.startswith('Spotlight on'):
        n, title = s.split('. ', 1)
        folder, deck = OTHER, MERGE.get((m, n), f'{m} {n}: {title}')
    else:
        folder, deck = OTHER, m
    if i in R['reuse']: img = 'r'
    elif i in R['same']: img = 's'
    elif D.get(i, ('skip',))[0] == 'skip': img = ''
    else: img = 'n:' + NEW[i] if i in NEW else 'draw'
    out.append([folder, '', deck, m, s, t, r['translation'].strip(), img, i])
w = csv.writer(open('plan/g2_plan.tsv', 'w'), delimiter='\t', lineterminator='\n')
w.writerow(['folder', 'subfolder', 'deck', 'module', 'section', 'term', 'translation', 'image', 'row']); w.writerows(out)
import collections
for f in dict.fromkeys(x[0] for x in out):
    for d in dict.fromkeys(x[2] for x in out if x[0] == f):
        xs = [x for x in out if x[0] == f and x[2] == d]; c = collections.Counter(x[7][:1] or '-' for x in xs)
        print(f, '|', d, '|', len(xs), '|', c['r'] + c['s'], '|', c['d'] + c['n'], '|', c['-'])
