# -*- coding: utf-8 -*-
"""Собирает data/videos.json и data/planned.json (отметки «есть» / «будет» для плана уроков).

Источники: data/video_subtopics.json (видео 10+ → подтемы), data/remap_7-9_and_october.json
(видео 7-9 и октябрьские вебинары → подтемы), EXCLUDE — решения методиста.

    python3 spotlight/videos_build.py && python3 spotlight/matrix.py
"""
import json, os, sys
from datetime import date
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import D
from matrix import load_units, group

# видео, которые методист решила не засчитывать ни за одну подтему
EXCLUDE = {
    'Get be used to + Global issues': 'не подходит к теме: в материалах только used to, be/get used to нет — не засчитываем',
    'Fashion trends+Causative have': 'в папке запись урока Irregular plurals (тот же файл, что 7–9 «Irregular plurals», чат Zoom про mice/men/children; методист подтвердила 03.12) — записи Causative have нет, остаются материалы',
}


def main():
    units = load_units()
    valid = {g: {n for n, u in units.items() if any(group(x) == g for x in u['cells'])} for g in ('7–9', '10+')}
    videos, planned = {}, {}

    def add(d, s, g, txt):
        cur = d.setdefault(s, {}).get(g, '')
        if txt not in cur.split('\n'):
            d[s][g] = (cur + '\n' if cur else '') + txt

    for v in json.load(open(os.path.join(D, 'data', 'video_subtopics.json'))):
        if v['group'] != '10+' or v['video'] in EXCLUDE:
            continue
        for s in v['subtopics']:
            if s in valid['10+']:
                add(videos, s, '10+', v['video'] + (' (по названию)' if v['confidence'] == 'по названию' else ''))
    for v in json.load(open(os.path.join(D, 'data', 'remap_7-9_and_october.json'))):
        if v['name'] in EXCLUDE:
            continue
        g = '7–9' if v['group'] == '7-9' else '10+'
        for s in v['subtopics']:
            if v['kind'] == 'video':
                add(videos, s, g, v['name'])
            else:
                d = v['kind'].split()[1]
                when = 'проведён, ждём видео' if d < date.today().isoformat() else 'по расписанию'
                add(planned, s, g, f"вебинар {d[8:10]}.{d[5:7]} ({when}): {v['name']}")
    # материалы: папки вебинаров, которые закрывают подтему (с видео и без)
    materials = {}
    folder_of = {(v['group'], v['video']): v['folder'] for v in json.load(open(os.path.join(D, 'data', 'video_map.json')))}
    for v in json.load(open(os.path.join(D, 'data', 'video_subtopics.json'))):
        f = folder_of.get((v['group'], v['video']))
        if v['group'] == '10+' and f and v['video'] not in EXCLUDE:
            for s in v['subtopics']:
                if s in valid['10+']:
                    add(materials, s, '10+', f)
    sched = {(x['group'], x['title']): x['folder'] for x in json.load(open(os.path.join(D, 'data', 'schedule_2026-10.json')))}
    for v in json.load(open(os.path.join(D, 'data', 'remap_7-9_and_october.json'))):
        g = '7–9' if v['group'] == '7-9' else '10+'
        f = folder_of.get((v['group'], v['name'])) if v['kind'] == 'video' else sched.get((v['group'], v['name']))
        if f and v['name'] not in EXCLUDE:
            for s in v['subtopics']:
                add(materials, s, g, f)
    for v in json.load(open(os.path.join(D, 'data', 'folders_materials_only.json'))):
        g = '7–9' if v['group'] == '7-9' else '10+'
        for s in v['subtopics']:
            add(materials, s, g, v['folder'])
    json.dump(materials, open(os.path.join(D, 'data', 'materials.json'), 'w'), ensure_ascii=False, indent=1)
    # расписания с явным списком подтем (с ноября 2026): data/schedule_YYYY-MM.json, поле subtopics
    for fn in sorted(os.listdir(os.path.join(D, 'data'))):
        if not (fn.startswith('schedule_') and fn.endswith('.json')):
            continue
        for x in json.load(open(os.path.join(D, 'data', fn))):
            if 'subtopics' not in x:
                continue
            g = '7–9' if x['group'] == '7-9' else '10+'
            d = x['date']
            when = 'проведён, ждём видео' if d < date.today().isoformat() else 'по расписанию'
            for s in x['subtopics']:
                if s not in valid[g]:
                    raise SystemExit(f'нет такой подтемы в группе {g}: {s}')
                add(planned, s, g, f"вебинар {d[8:10]}.{d[5:7]} ({when}): {x['title']}")
    # видео, найденные позже (data/videos_added_*.json): подтемы берём у вебинара из расписания, по которому записано видео
    import glob as _g
    for fn in sorted(_g.glob(os.path.join(D, 'data', 'videos_added_*.json'))):
        for v in json.load(open(fn)):
            g = '7–9' if v['group'] == '7-9' else '10+'
            subs = [s for s, x in planned.items() if any(l.endswith(': ' + v['webinar']) for l in x.get(g, '').split('\n'))]
            if not subs and v.get('folder'):
                # вебинар шёл по папке, к которой уже было видео: новая запись закрывает те же подтемы
                same = {x['video'] for x in json.load(open(os.path.join(D, 'data', 'video_map.json')))
                        if x['group'] == v['group'] and x['folder'] == v['folder'] and x['video'] != v['video']}
                subs = [s for s, x in videos.items() if any(n.replace(' (по названию)', '') in same for n in x.get(g, '').split('\n'))]
            if not subs:
                print(f"  {v['video']}: не нашла подтем для вебинара «{v['webinar']}»")
            for s in subs:
                add(videos, s, g, v['video'])
    json.dump(videos, open(os.path.join(D, 'data', 'videos.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump(planned, open(os.path.join(D, 'data', 'planned.json'), 'w'), ensure_ascii=False, indent=1)

    # опись: исключённое видео отвязываем от папки, оно уходит в «Видео без папки» с причиной
    p = os.path.join(D, 'data', 'video_map.json')
    m = json.load(open(p))
    for v in m:
        if v['video'] in EXCLUDE:
            v['folder'] = ''
            v['note'] = EXCLUDE[v['video']]
    json.dump(m, open(p, 'w'), ensure_ascii=False, indent=1)
    print('subtopics with video:', len(videos), 'planned:', len(planned), 'with materials:', len(materials))


if __name__ == '__main__':
    main()
