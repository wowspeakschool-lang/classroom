"""Переделка Spotlight 8 и 9 под вид Spotlight 6–7/10 (Анна, 11.12.2026: «да», «переделываем»).
Темы по смыслу — plan/g{8,9}_topics_{0,1}.json (раскладка помощниками по урокам, как Spotlight 10).
Колода «<урок> · <тема>»; «@тема» — подпапка «Другие слова» модуля (до 8 слов — одна колода в папке модуля).
Урок без названия в учебнике-плане — название по виду работы (SKILL), пока Анна не пришлёт Contents.
Слова переносятся (words.deck_id), не пересоздаются: старая колода и порядок — из plan/g{g}_plan.tsv.
Выход: plan/g{g}_restructure.tsv и sql/g{g}r_*.sql."""
import csv, os, json, collections, re
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
SKILL = {'a': 'Reading & Vocabulary', 'b': 'Listening & Speaking', 'c': 'Grammar in Use', 'd': 'Literature',
         'e': 'Writing', 'f': 'English in Use'}
SUF = (' Phrasals & Phrases', ' Phrasal verbs', ' Phrases', ' Idioms', ' Words often confused')
AUTHOR = 'd0912d22-5cf7-4273-8113-33b42ad2cdf9'
q = lambda s: "'" + s.replace("'", "''") + "'"
def lesson(s):
    for x in SUF: s = s.replace(x, '')
    if re.fullmatch(r'\d+[a-f]', s): return f'{s} {SKILL[s[-1]]}'
    return s
for g in (8, 9):
    plan = list(csv.DictReader(open(f'plan/g{g}_plan.tsv'), delimiter='\t'))
    src = [(i, r) for i, r in enumerate(csv.DictReader(open(f'tsv/grade_{g}.tsv'), delimiter='\t'), 1) if r['term'].strip()]
    top = {x['i']: x['topic'] for a in (0, 1) for x in json.load(open(f'plan/g{g}_topics_{a}.json'))}
    oldord = collections.Counter(); out = []; bag = collections.defaultdict(list)
    for (i, r), p in zip(src, plan):
        assert r['term'].strip() == p['term'].strip()
        k = (p['folder'], p['deck']); oldord[k] += 1
        n = int(r['module'].split()[1]); les = lesson(p['section']); t = top[i]
        row = {'folder': p['folder'], 'old_sub': p['subfolder'], 'old_deck': p['deck'], 'old_order': oldord[k],
               'term': p['term'], 'translation': p['translation'], 'sub': '', 'deck': ''}
        if t.startswith('@'): bag[n].append((t[1:], row))
        else: row['deck'] = les + (' · ' + t if t else '')
        out.append(row)
    for n, items in bag.items():
        groups = collections.OrderedDict()
        for t, row in items: groups.setdefault(t, []).append(row)
        for t, rows in groups.items():
            for row in rows:
                if len(items) <= 8: row['deck'] = f'Module {n} · другие слова'
                else: row['sub'], row['deck'] = 'Другие слова', f'Module {n} · другие слова · {t}'
    w = csv.DictWriter(open(f'plan/g{g}_restructure.tsv', 'w'), fieldnames=list(out[0]), delimiter='\t', lineterminator='\n')
    w.writeheader(); w.writerows(out)
    G = f"(select id from deck_folders where title='Spotlight {g}' and deleted_at is null)"
    FOLD = lambda f, s: (f"(select m.id from deck_folders m where m.parent_folder_id={G} and m.title={q(f)} and m.deleted_at is null)" if not s else
        f"(select s.id from deck_folders s join deck_folders m on m.id=s.parent_folder_id where m.parent_folder_id={G} and m.title={q(f)} and s.title={q(s)} and s.deleted_at is null and m.deleted_at is null)")
    subs = sorted({r['folder'] for r in out if r['sub']})
    s1 = f"""insert into deck_folders (title, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
select 'Другие слова', m.id, '🧺', '{AUTHOR}', true, 99 from deck_folders m where m.parent_folder_id={G} and m.deleted_at is null
 and m.title in ({', '.join(q(f) for f in subs)})
 and not exists (select 1 from deck_folders x where x.parent_folder_id=m.id and x.title='Другие слова' and x.deleted_at is null)"""
    decks = list(dict.fromkeys((r['folder'], r['sub'], r['deck']) for r in out))
    s2 = "insert into word_decks (title, level, cover_emoji, author_id, is_school_library, folder_id, sort_order) values\n" + ',\n'.join(
        f"({q(d)}, 'A1', '📚', '{AUTHOR}', true, {FOLD(f, s)}, {100000 + 10 * j})" for j, (f, s, d) in enumerate(decks, 1))
    # перенос: временная метка в sort_order 100000+ отличает новые колоды от старых с тем же названием
    vals = [f"({q(r['folder'])}, {q(r['old_sub'])}, {q(r['old_deck'])}, {r['old_order']}, {q(r['term'])}, {q(r['sub'])}, {q(r['deck'])})" for r in out]
    def s3(part): return f"""update words w set deck_id = nd.id
from (values {', '.join(part)}) v(f, os, od, oo, t, ns, nd_)
join deck_folders m on m.parent_folder_id={G} and m.title=v.f and m.deleted_at is null
left join deck_folders osf on osf.parent_folder_id=m.id and osf.title=v.os and osf.deleted_at is null
left join deck_folders nsf on nsf.parent_folder_id=m.id and nsf.title=v.ns and nsf.deleted_at is null
join word_decks od on od.folder_id = case when v.os='' then m.id else osf.id end and od.title=v.od and od.deleted_at is null and od.sort_order < 100000
join word_decks nd on nd.folder_id = case when v.ns='' then m.id else nsf.id end and nd.title=v.nd_ and nd.deleted_at is null and nd.sort_order >= 100000
where w.deck_id = od.id and w.term = v.t and w."order" = v.oo"""
    os.makedirs('sql', exist_ok=True)
    open(f'sql/g{g}r_1.sql', 'w').write(s1); open(f'sql/g{g}r_2.sql', 'w').write(s2)
    for j in range(0, len(vals), 300): open(f'sql/g{g}r_3_{j // 300 + 1}.sql', 'w').write(s3(vals[j:j + 300]))
    c = collections.Counter((r['folder'], r['sub'], r['deck']) for r in out)
    print(g, len(out), 'колод', len(decks), 'подпапок', len(subs), 'кусков', (len(vals) + 299) // 300, 'мелких', [k for k, v in c.items() if v < 4])
