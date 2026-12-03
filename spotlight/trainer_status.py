# -*- coding: utf-8 -*-
"""Статус уроков тренажёра: Тренажёр_статус.xlsx — что нужно сделать, что готово и ждёт вычитки, что готово полностью.

    python3 spotlight/trainer_status.py
Источник статусов — trainer/status.json; список уроков — тот же, что в каталоге (catalog.py).
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
from build import D, header, body, modnum, lesnum
from matrix import load_units, group, load_links, status_fn, link_text

OUT = os.path.join(D, 'Тренажёр_статус.xlsx')
TODO, READ, DONE, LINK = 'Нужно сделать', 'Готово — вычитать', 'Готово', 'Ссылка (своего урока нет)'
FILL = {TODO: PatternFill('solid', fgColor='F4CCCC'), READ: PatternFill('solid', fgColor='FFE599'),
        DONE: PatternFill('solid', fgColor='B6D7A8'), LINK: PatternFill('solid', fgColor='E7E6E6')}
VFILL = {'видео': 'B6D7A8', 'вебинар': 'FFE599', 'материалы': 'F9CB9C', 'нет': 'F4CCCC'}


def main():
    st_data = json.load(open(os.path.join(D, 'trainer', 'status.json')))
    done = {}
    for L in st_data['lessons']:
        for s in L['subtopics']:
            done[(L['grade'], s)] = L
    units, links = load_units(), load_links()
    vstatus = status_fn(links)
    seen = {}
    for n, u in units.items():
        if u['block'] != 'Грамматика':
            continue
        for g, es in u['cells'].items():
            for e in es:
                k = (g, e['module'], n)
                if k not in seen:
                    seen[k] = {'g': g, 'm': e['module'], 'les': e['lesson'] or '', 't': u['topic'], 'n': n}
    items = sorted(seen.values(), key=lambda x: (x['g'], modnum(x['m']), lesnum(x['les']), x['t'], x['n']))
    used = set()
    rows = []
    for x in items:
        g, n = x['g'], x['n']
        v, _ = vstatus(n, group(g))
        L = done.get((g, n))
        if L:
            st = DONE if L['status'] == 'готово' else READ
            used.add((g, n))
        elif v == 'ссылка':
            st = LINK
        else:
            st = TODO
        name = n if n.startswith('Сравнение: ') else n.split(': ', 1)[-1]
        if v == 'ссылка':
            name += '\n' + link_text(links[n])
        rows.append([g, x['m'], x['t'], name, v, st, (L['title'] + ' — ' + L['file']) if L else ''])
    missing = [(L['id'], s) for L in st_data['lessons'] for s in L['subtopics'] if (L['grade'], s) not in used]
    if missing:
        sys.exit(f'status.json: подтемы не найдены в каталоге: {missing}')

    wb = Workbook()
    ws = wb.active; ws.title = 'Как читать'
    for line in ['Тренажёр грамматики Spotlight — статус уроков', '',
                 'Красный «Нужно сделать» — урока ещё нет.',
                 'Жёлтый «Готово — вычитать» — урок сделан, структура одобрена, текст нужно вычитать. После вычитки скажите — переведу в «Готово».',
                 'Зелёный «Готово» — урок вычитан, можно давать ученикам.',
                 'Серый «Ссылка» — правило уже есть уроком в другой теме (решение 30.11), своего урока не будет.',
                 'Один урок тренажёра может закрывать несколько подтем — тогда у них одинаковый файл в последнем столбце.',
                 'Лист «Сводка» — счёт по классам; «Сделанные уроки» — список файлов; «Все уроки» — полный список с фильтром.']:
        ws.append([line])
    ws['A1'].font = Font(bold=True, size=14); ws.column_dimensions['A'].width = 120

    s = wb.create_sheet('Сводка')
    header(s, ['Класс', 'Группа', 'Всего уроков', TODO, READ, DONE, 'Ссылок'], [12, 8, 10, 14, 16, 10, 9])
    for g in sorted({r[0] for r in rows}):
        rs = [r for r in rows if r[0] == g]
        c = lambda k: sum(1 for r in rs if r[5] == k)
        s.append([f'Spotlight {g}', group(g), len(rs) - c(LINK), c(TODO), c(READ), c(DONE), c(LINK)])
    tot = ['Итого', '', '=SUM(C2:C{0})', '=SUM(D2:D{0})', '=SUM(E2:E{0})', '=SUM(F2:F{0})', '=SUM(G2:G{0})']
    n = s.max_row
    s.append([t.format(n) for t in tot])
    body(s)
    for i, k in ((4, TODO), (5, READ), (6, DONE)):
        s.cell(row=1, column=i).fill = FILL[k]; s.cell(row=1, column=i).font = Font(bold=True)
    for c in s[s.max_row]:
        c.font = Font(bold=True)

    d = wb.create_sheet('Сделанные уроки')
    header(d, ['Класс', 'Урок тренажёра', 'Статус', 'Сделан', 'Файл', 'Какие подтемы закрывает'], [8, 44, 16, 11, 46, 70])
    for L in sorted(st_data['lessons'], key=lambda L: (L['grade'], L['id'])):
        st = DONE if L['status'] == 'готово' else READ
        d.append([L['grade'], L['title'], st, L['since'], L['file'], '\n'.join(L['subtopics'])])
        d.cell(row=d.max_row, column=3).fill = FILL[st]
    body(d)

    a = wb.create_sheet('Все уроки')
    header(a, ['Класс', 'Модуль', 'Тема', 'Урок (подтема)', 'Видео', 'Статус', 'Урок тренажёра / файл'], [7, 28, 26, 52, 11, 22, 50])
    a.freeze_panes = 'D2'
    for r in rows:
        a.append(r)
        i = a.max_row
        a.cell(row=i, column=6).fill = FILL[r[5]]
        if r[4] in VFILL:
            a.cell(row=i, column=5).fill = PatternFill('solid', fgColor=VFILL[r[4]])
        if r[5] == LINK:
            for c in a[i]:
                c.font = Font(italic=True, color='666666')
    body(a)
    a.auto_filter.ref = a.dimensions
    wb.save(OUT)
    print(OUT, {k: sum(1 for r in rows if r[5] == k) for k in (TODO, READ, DONE, LINK)})


if __name__ == '__main__':
    main()
