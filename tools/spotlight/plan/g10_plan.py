"""Spotlight 10: план колод и картинок (11.12.2026, вид Spotlight 6–7 — Анна «да»).
tsv/grade_10.tsv + plan/g10_topics.json (темы по смыслу, раскладка помощниками по урокам) → plan/g10_plan.tsv.
Картинки: r — слово тренажёра с тем же смыслом (общий корень перевода, как g8_match); s — помощник сверил смысл
с картинкой тренажёра при другом переводе (sp10gpt/out_N.json, kind=reuse); n:<url> — нарисовано (Диск, папка «4»
и переделка); пусто — без картинки (kind=skip).
Колода: «<урок> · <тема>»; урок ≤ 12 слов — без темы; «@тема» — подпапка «Другие слова» модуля
(до 8 слов на модуль — одна колода «Module N · другие слова» прямо в папке модуля)."""
import csv, os, json, collections, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
sys.path.insert(0, '../vocab-images'); from lib import fname
MOD = {1: 'Strong ties', 2: 'Living & Spending', 3: 'Schooldays & Work', 4: 'Earth Alert!', 5: 'Holidays',
       6: 'Food & Health', 7: "Let's have fun", 8: 'Technology'}
# уроки — по содержанию учебника (Contents, стр. iii–vi), тема чтения/лексики
LESSON = {'1a': 'Teenagers', '1b': 'Character qualities', '1c': 'Grammar in Use', '1d': 'Little Women', '1e': 'An informal letter',
          '2a': "Britain's young consumers", '2b': 'Hobbies & personalities', '2c': 'Grammar in Use',
          '2d': 'The Railway Children', '2e': 'Short messages',
          '3a': 'Schools Around the World', '3b': 'Jobs', '3c': 'Hairdressers happiest at work', '3d': 'The Darling',
          '3e': 'CV & letter of application',
          '4a': 'Use less stuff', '4b': 'Environmental issues', '4c': 'Environmental awareness', '4d': 'The Lost World',
          '4e': 'Should cars be banned from city centres?',
          '5a': 'Beautiful Nepal', '5b': 'Holiday problems & complaints', '5c': 'Travel idioms',
          '5d': 'Around the World in 80 Days', '5e': 'A perfect day for a carnival',
          '6a': 'Rainbow of food', '6b': 'Problems related to diet', '6c': 'Grammar in Use', '6d': 'Oliver Twist',
          '6e': 'An Asian food court',
          '7a': 'A square-eyed generation?', '7b': 'Types of performances', '7c': 'London Imax Cinema',
          '7d': 'The Phantom of the Opera', '7e': 'Reviews',
          '8a': "3 Things I Couldn't Live Without", '8b': 'Electronic equipment & problems', '8c': 'Grammar in Use',
          '8d': 'The Time Machine', '8e': 'Mobile Phones in Schools'}
CC = {1: 'Teenage fashion in the UK', 2: 'Great British Sporting Events!', 3: 'American High Schools',
      4: 'The Great Barrier Reef', 5: 'The River Thames', 6: 'A Night For All Scots!', 7: 'Madame Tussauds',
      8: 'The Best of British Inventions'}
AC = {1: 'Citizenship: Put an end to discrimination!', 2: 'PSHE: How responsible are you with your money?',
      3: 'Citizenship: My friend needs a teacher', 4: 'Science: Photosynthesis', 5: 'Geography: Weather',
      6: 'Science: Teeth', 7: 'Music: The triumph of the amateurs', 8: 'Science: Heating things up'}
GG = {1: 'The recycling loop', 2: 'Clean Air at Home', 3: 'Endangered Species', 4: 'Tropical Rainforests',
      5: 'Marine Litter', 6: 'Why organic farming?', 7: 'Paper', 8: 'Alternative Energy'}
SUF = (' Phrasal verbs', ' Phrases', ' Idioms', ' Words often confused')
def lesson(sec, n):
    b = sec
    for s in SUF: b = b.replace(s, '')
    if b in LESSON: return f'{b} {LESSON[b]}'
    if b.startswith('Culture Corner'): return f'Culture Corner {n} – {CC[n]}'
    if b.startswith('Across the Curriculum'): return f'Across the Curriculum {n} – {AC[n]}'
    if b.startswith('Going Green'): return f'Going Green {n} – {GG[n]}'
    if b.startswith('Spotlight on Exams'): return f'Spotlight on Exams {n}'
    return b
# картинки
G = '../vocab-images/sp10gpt'
inrows = {x['row'] for m in range(1, 9) for x in json.load(open(f'{G}/in_{m}.json'))}
outk = {x['row']: x for m in range(1, 9) for x in json.load(open(f'{G}/out_{m}.json'))}
newurl = {x[0]: x[1] for x in json.load(open(f'{G}/export_rows.json'))} if os.path.exists(f'{G}/export_rows.json') else {}
top = {x['i']: x['topic'] for a in range(4) for x in json.load(open(f'plan/g10_topics_{a}.json'))}
out, bag = [], collections.defaultdict(list)
for i, r in enumerate(csv.DictReader(open('tsv/grade_10.tsv'), delimiter='\t'), 1):
    term = r['term'].strip()
    if not term: continue
    n = int(r['module'].split()[1]); folder = f"Module {n}: {MOD[n]}"
    if i not in inrows: img = 'r'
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
w = csv.writer(open('plan/g10_plan.tsv', 'w'), delimiter='\t', lineterminator='\n')
w.writerow(['folder', 'subfolder', 'deck', 'module', 'section', 'term', 'translation', 'image', 'row']); w.writerows(out)
print('модуль | колод | слов | есть картинка | рисовано | без картинки | нет файла')
for m in dict.fromkeys(x[0] for x in out):
    xs = [x for x in out if x[0] == m]; c = collections.Counter(x[7][:1] or '-' for x in xs)
    print(m, '|', len({x[2] for x in xs}), '|', len(xs), '|', c['r'] + c['s'], '|', c['n'], '|', c['-'], '|', c['m'])
small = collections.Counter((x[0], x[2]) for x in out)
print('колоды < 4:', [k for k, v in small.items() if v < 4])
