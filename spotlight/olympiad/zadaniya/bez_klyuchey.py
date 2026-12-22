"""Копии заданий для страницы ученика: без ключей, текстов записей и ссылок на учебник.
python3 bez_klyuchey.py <папка>  — кладёт туда g5.json … g9.json. На сайт ученику отдавать только их."""
import json, sys, os
UBRAT_ITEM = ('answer', 'accept', 'source')
UBRAT_TASK = ('script', 'source')
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for g in range(5, 10):
    d = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'g{g}.json')))
    for k in ('coverage', 'notes'): d.pop(k, None)
    for s in d['sections']:
        for t in s['tasks']:
            for k in UBRAT_TASK: t.pop(k, None)
            for i in t.get('items', []):
                for k in UBRAT_ITEM: i.pop(k, None)
                if i.get('image'): i.pop('image_desc', None)  # описание картинки часто называет ответ
    json.dump(d, open(f'{out}/g{g}.json', 'w'), ensure_ascii=False, indent=2)
