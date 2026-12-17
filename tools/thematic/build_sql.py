"""Тематические колоды → sql/them_*.sql. Картинки из data: переносятся файлами в trainer/media/thematic/.
Корень «Тематические» в школьной библиотеке, раздел = папка, тема = колода. Слова без картинки — null (рисуются)."""
import json, os, sys, re
from PIL import Image
sys.path.insert(0, '../vocab-images'); from lib import fname
S = '/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/them/'
DST = ['/home/user/wowspeak-platform/public/trainer/media/thematic/', '/home/user/gp/trainer/media/thematic/']
URL = 'https://app.wowteach.ru/trainer/media/thematic/'
AUTHOR = 'd0912d22-5cf7-4273-8113-33b42ad2cdf9'
p = json.load(open('work/plan.json'))
for d in DST: os.makedirs(d, exist_ok=True)
used = {}
for o in p:
    u = o['img']
    if u.startswith('data:'):
        stem = fname(o['term'])[:-4]
        if stem in used and used[stem] != u: stem += '_' + u[5:]
        used[stem] = u
        im = Image.open(S + 'data_' + u[5:] + '.png').convert('RGBA'); im.thumbnail((512, 512))
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
        for d in DST: bg.convert('RGB').save(d + stem + '.webp', 'WEBP', quality=82, method=4)
        o['url'] = URL + stem + '.webp'
    elif u == 'draw': o['url'] = None
    else: o['url'] = u
json.dump(p, open('work/plan.json', 'w'), ensure_ascii=False, indent=0)
q = lambda s: "'" + s.replace("'", "''") + "'"
secs = list(dict.fromkeys(o['s'] for o in p))
decks = list(dict.fromkeys((o['s'], o['t']) for o in p))
os.makedirs('sql', exist_ok=True)
s1 = f"""with g as (insert into deck_folders (title, description, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
  select 'Тематические', 'Слова по темам, для любого возраста', null, '🗂️', '{AUTHOR}', true, 6
  where not exists (select 1 from deck_folders where title='Тематические' and parent_folder_id is null and deleted_at is null) returning id)
insert into deck_folders (title, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
select v.t, g.id, '📂', '{AUTHOR}', true, v.o from g, (values {', '.join(f"({q(s)}, {len(secs) - i})" for i, s in enumerate(secs))}) v(t, o)
returning id, title;"""
G = "(select id from deck_folders where title='Тематические' and parent_folder_id is null and deleted_at is null)"
s2 = f"""insert into word_decks (title, level, cover_emoji, author_id, is_school_library, folder_id, sort_order)
select v.d, 'A1', '📚', '{AUTHOR}', true, f.id, v.o
from (values {', '.join(f"({q(s)}, {q(t)}, {10 * i})" for i, (s, t) in enumerate(decks, 1))}) v(s, d, o)
join deck_folders f on f.title = v.s and f.parent_folder_id = {G} and f.deleted_at is null
returning id;"""
wv = [f"({q(o['s'])}, {q(o['t'])}, {q(o['term'])}, {q(o['tr'])}, {o['i'] + 1}, {q(o['url']) if o['url'] else 'null'})" for o in p]
def s3(part): return f"""insert into words (deck_id, term, translation, "order", image_url)
select d.id, v.term, v.tr, v.o, v.u
from (values {', '.join(part)}) v(s, dk, term, tr, o, u)
join deck_folders f on f.title = v.s and f.parent_folder_id = {G} and f.deleted_at is null
join word_decks d on d.folder_id = f.id and d.title = v.dk and d.deleted_at is null
where not exists (select 1 from words y where y.deck_id = d.id and y.term = v.term and y."order" = v.o)
returning id;"""
s4 = f"""update word_decks d set word_count = (select count(*) from words w where w.deck_id = d.id)
where d.folder_id in (select id from deck_folders where parent_folder_id = {G}) returning id;"""
open('sql/them_1.sql', 'w').write(s1); open('sql/them_2.sql', 'w').write(s2); open('sql/them_4.sql', 'w').write(s4)
for i in range(0, len(wv), 420): open(f'sql/them_3_{i // 420 + 1}.sql', 'w').write(s3(wv[i:i + 420]))
print(len(secs), len(decks), len(wv), len(used), sum(o['url'] is None for o in p))
