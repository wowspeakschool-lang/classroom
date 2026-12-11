"""Названия уроков Spotlight 8 и 9 по Contents (присланы Анной 11.12.2026): тема чтения, а где чтения нет — тема лексики.
Меняет временные названия по виду работы («1a Reading & Vocabulary») → sql/g89_names.sql. В Spotlight 9 уже
утверждённые названия по лексике («1a Festivals & Celebrations») не трогаем."""
import csv, re
SKILL = {'a': 'Reading & Vocabulary', 'b': 'Listening & Speaking', 'c': 'Grammar in Use', 'd': 'Literature',
         'e': 'Writing', 'f': 'English in Use'}
N8 = {'1a': 'Breaking the Ice', '1b': 'Meeting a neighbour', '1c': 'A strip cartoon', '1d': 'Physical appearance',
      '1e': 'A get-well card', '1f': 'English in Use',
      '2a': 'Obento – a tasty tradition', '2b': 'Shopping', '2c': 'Buy Nothing Day', '2d': 'Cheese & ham triangles',
      '2e': 'A visit to a London market', '2f': 'English in Use',
      '3a': 'Animals in the air', '3b': 'Work & jobs', '3c': 'Mistakes that worked', '3d': 'Marie Curie',
      '3e': 'An Unusual Gallery', '3f': 'English in Use',
      '4a': 'Do you feel at home in your body?', '4b': 'Fashion & clothes', '4c': 'CATS', '4d': 'Altered Images',
      '4e': 'A letter of advice', '4f': 'English in Use',
      '5a': 'Tsunami disaster', '5b': 'Global concerns', '5c': 'Psychic animals', '5d': 'Red sky at night…',
      '5e': 'Reducing traffic in our city', '5f': 'English in Use',
      '6a': 'The World is your Oyster', '6b': 'Travel experiences', '6c': 'Tips for Solo Travellers',
      '6d': 'Full steam ahead', '6e': 'A thank-you letter', '6f': 'English in Use',
      '7a': 'Generation M', '7b': 'Exams', '7c': 'The Italian Conti Academy', '7d': 'Koala Mum Rescued',
      '7e': 'The Internet as a Homework Tool', '7f': 'English in Use',
      '8a': 'Interests & hobbies', '8b': 'Sports', '8c': 'Jokes', '8d': 'FIFA World Cup', '8e': 'Applications',
      '8f': 'English in Use'}
N9 = {'1c': 'A postcard', '1e': 'Hogmanay', '1f': 'English in Use', '2b': 'Household chores', '2c': 'Sleep Tight',
      '2e': 'House Elves', '2f': 'English in Use', '3c': 'What a Coincidence!', '3d': 'Just an Illusion',
      '3e': 'The Ghostly Inn', '3f': 'English in Use', '4c': 'An informal letter giving news',
      '4e': 'Opinion essays', '4f': 'English in Use', '5c': 'Classical Music Quiz', '5e': 'A book review',
      '5f': 'English in Use', '6c': 'The Leaning Tower of Pisa', '6e': 'A school trip', '6f': 'English in Use',
      '7c': 'Wishes & regrets', '7e': 'Computer games', '7f': 'English in Use', '8c': 'Reporting an accident',
      '8e': 'A letter of application', '8f': 'English in Use',
      '1a': None, '1b': None, '2a': None, '2d': None, '3a': None, '3b': None, '4a': None, '4b': None, '4d': None,
      '5a': None, '5b': None, '5d': None, '6a': None, '6b': None, '6d': None, '7a': None, '7b': None, '7d': None,
      '8a': None, '8b': None, '8d': None}
q = lambda s: "'" + s.replace("'", "''") + "'"
out = []
for g, N in ((8, N8), (9, N9)):
    pairs = [(f'{k} {SKILL[k[-1]]}', f'{k} {v}') for k, v in N.items() if v]
    vals = ', '.join(f'({q(a)}, {q(b)})' for a, b in pairs)
    out.append(f"""with recursive t as (select id from deck_folders where title='Spotlight {g}' and deleted_at is null
 union all select f.id from deck_folders f join t on f.parent_folder_id=t.id where f.deleted_at is null)
update word_decks d set title = v.b || substr(d.title, length(v.a) + 1)
from (values {vals}) v(a, b)
where d.deleted_at is null and d.folder_id in (select id from t) and (d.title = v.a or d.title like v.a || ' · %')""")
open('sql/g89_names.sql', 'w').write(';\n'.join(out) + ';\n')
print(open('sql/g89_names.sql').read()[:600])
