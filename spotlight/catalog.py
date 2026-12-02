# -*- coding: utf-8 -*-
"""Каталог тренажёра: Spotlight_тренажёр_каталог.xlsx — по классам: модуль → тема → урок-подтема.

    python3 spotlight/catalog.py
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from build import D, header, body, modnum, lesnum
from matrix import load_units, group, STFILL, SHORT, load_links, status_fn, link_text

OUT = os.path.join(D, 'Spotlight_тренажёр_каталог.xlsx')


def main():
    units = load_units()
    links = load_links()
    status = status_fn(links)
    rows = []
    for n, u in units.items():
        if u['block'] != 'Грамматика':
            continue
        for g, es in u['cells'].items():
            for e in es:
                rows.append((g, e['module'], e['lesson'], u['topic'], n, e['status'], e.get('detail', '')))
    # одна строка на (класс, модуль, подтема)
    seen = {}
    for g, m, les, t, n, st, det in rows:
        k = (g, m, n)
        if k in seen:
            if les and les not in seen[k]['les']:
                seen[k]['les'].append(les)
            continue
        seen[k] = {'g': g, 'm': m, 'les': [les] if les else [], 't': t, 'n': n, 'st': st, 'det': det}
    items = sorted(seen.values(), key=lambda x: (x['g'], modnum(x['m']), lesnum(x['les'][0] if x['les'] else ''), x['t'], x['n']))
    grades = sorted({x['g'] for x in items})

    wb = Workbook()
    ws = wb.active; ws.title = 'Как читать'
    for line in [
        'Каталог тренажёра грамматики Spotlight',
        '',
        'Лист на каждый класс: модуль → грамматическая тема → урок (подтема). Так будет устроен тренажёр: Spotlight N → модуль → тема → урок.',
        '«В учебнике»: новое — подтема в Spotlight впервые; расш. — была, здесь добавлено; повт. — повторение (в тренажёре — короче, памятка свёрнута).',
        '«Видео»: видео — есть запись вебинара (в урок идёт самая последняя по теме); вебинар — запланирован; материалы — есть только материалы вебинара; нет — ничего. Видео одной группы (7–9 = Spotlight 2–4, 10+ = 5–11) идёт во все классы группы.',
        'Пересечения (решение методиста 30.11): если правило уже есть уроком в другой теме, строка серая — «ссылка → урок», своего урока нет и в счёт уроков она не идёт. Урок-сравнение похожих тем («Сравнение: …») — обычный урок.',
        'Лист «Сводка» — сколько уроков в каждом классе, у скольких есть видео и сколько строк-ссылок.',
    ]:
        ws.append([line])
    ws['A1'].font = Font(bold=True, size=14); ws.column_dimensions['A'].width = 130
    for r in ws.iter_rows(min_row=2):
        r[0].alignment = Alignment(wrap_text=True)

    summ = []
    for g in grades:
        grp = group(g)
        w = wb.create_sheet(f'Spotlight {g}')
        header(w, ['Модуль', 'Урок учебника', 'Тема', 'Урок тренажёра (подтема)', 'В учебнике', 'Видео', 'Видео / вебинар / материалы', 'Что именно в этом классе'],
               [28, 10, 24, 50, 10, 11, 46, 60])
        w.freeze_panes = 'D2'
        prev_m = None
        cnt = {'всего': 0, 'видео': 0, 'вебинар': 0, 'материалы': 0, 'нет': 0, 'ссылка': 0}
        for x in [i for i in items if i['g'] == g]:
            n = x['n']
            st, txt = status(n, grp)
            if st != 'ссылка':
                cnt['всего'] += 1
            cnt[st] += 1
            name = n if n.startswith('Сравнение: ') else n.split(': ', 1)[-1]
            if st == 'ссылка':
                name += '\n' + link_text(links[n])
                p = links[n]['primary']
                pst, ptxt = status(p, grp)
                txt = f'{pst} (у урока, куда ведёт ссылка)' + (f': {ptxt}' if ptxt else '')
            w.append([x['m'] if x['m'] != prev_m else '', ', '.join(x['les']), x['t'], name, SHORT.get(x['st'], x['st']), st,
                      txt.replace('\n', '; '), x['det']])
            r = w.max_row
            w.cell(row=r, column=6).fill = STFILL[st]
            if st == 'ссылка':
                w.cell(row=r, column=4).font = Font(italic=True, color='666666')
            if x['m'] != prev_m:
                w.cell(row=r, column=1).font = Font(bold=True)
            prev_m = x['m']
        body(w)
        w.auto_filter.ref = w.dimensions
        summ.append([f'Spotlight {g}', grp, cnt['всего'], cnt['видео'], cnt['вебинар'], cnt['материалы'], cnt['нет'], cnt['ссылка']])
    s = wb.create_sheet('Сводка', 1)
    header(s, ['Класс', 'Группа', 'Уроков', 'С видео', 'Вебинар запланирован', 'Только материалы', 'Ничего', 'Ссылок на уроки других тем'],
           [14, 8, 9, 9, 12, 12, 9, 14])
    for r in summ:
        s.append(r)
    body(s)
    wb.save(OUT)
    print(OUT, [(r[0], r[2], r[3], r[7]) for r in summ])


if __name__ == '__main__':
    main()
