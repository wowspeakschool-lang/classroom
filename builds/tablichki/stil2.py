# -*- coding: utf-8 -*-
"""Таблички-карточки, версия 2 (замечание Анны 01.12.2026).

Было: сплошной текст, строки таблицы без подписей — непонятно, что за слова
always/usually и зачем они. Стало: у каждой строки слева подпись («Когда
говорим», «Как строится», «Слова-маркеры»), слова-маркеры — цветными
плашками, пример отдельной строкой: английское жирным цветом, русское серым.

Только разрешённые платформой теги и `style` без url() — см. STIL.md.
"""

RU = '#6B7280'          # русский перевод
RAMKA = '#E6E0D8'
LINIYA = '#F0ECE6'
PODPIS_FON = '#F7F5F2'  # фон колонки с подписями строк


def kartochka(cvet, zagolovok, telo, shirina=680):
    return (f'<div style="max-width:{shirina}px;border:1px solid {RAMKA};border-radius:14px;'
            'overflow:hidden;font-size:15px;line-height:1.4">'
            f'<div style="background:{cvet};color:#fff;padding:8px 12px;font-weight:700">{zagolovok}</div>'
            f'<div style="padding:12px;background:#fff">{telo}</div></div>')


def chip(slovo, cvet, fon):
    return (f'<span style="display:inline-block;background:{fon};color:{cvet};'
            'border-radius:999px;padding:2px 9px;margin:0 4px 4px 0;font-weight:600;'
            'font-size:14px;white-space:nowrap">' + slovo + '</span>')


def chipy(slova, cvet, fon):
    return ''.join(chip(s, cvet, fon) for s in slova)


def primer(en, ru, cvet):
    return (f'<b style="color:{cvet}">{en}</b><br>'
            f'<span style="color:{RU};font-size:14px">{ru}</span>')


def sravnenie(levo, pravo, stroki):
    """levo/pravo: (название, цвет текста, фон колонки). stroki: [(подпись, левое, правое)]."""
    ln, lc, lf = levo
    pn, pc, pf = pravo
    sh = ('text-align:left;padding:7px 10px;font-size:14px;font-weight:700;'
          'border-bottom:2px solid ' + LINIYA)
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed">',
           f'<tr><th style="{sh};width:21%;background:{PODPIS_FON}"></th>'
           f'<th style="{sh};background:{lf};color:{lc}">{ln}</th>'
           f'<th style="{sh};background:{pf};color:{pc}">{pn}</th></tr>']
    for podpis, l, p in stroki:
        td = f'padding:8px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
        out.append(
            f'<tr><td style="{td};background:{PODPIS_FON};color:#4B5563;font-size:13px;'
            f'font-weight:700">{podpis}</td>'
            f'<td style="{td};background:{lf}">{l}</td>'
            f'<td style="{td};background:{pf}">{p}</td></tr>')
    out.append('</table>')
    return ''.join(out)


def polosa(cvet, tekst):
    """Цветная плашка-подзаголовок внутри карточки."""
    return (f'<div style="background:{cvet};color:#fff;padding:5px 10px;border-radius:8px;'
            f'font-weight:700;margin:14px 0 8px;font-size:14px">{tekst}</div>')


def stroki_fraz(pary, cvet):
    td = f'padding:7px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
    out = ['<table style="width:100%;border-collapse:collapse">']
    for en, ru in pary:
        out.append(f'<tr><td style="{td};width:55%"><b style="color:{cvet}">{en}</b></td>'
                   f'<td style="{td};color:{RU};font-size:14px">{ru}</td></tr>')
    out.append('</table>')
    return ''.join(out)


def podskazka(cvet, fon, znak, zagolovok, tekst):
    return (f'<div style="margin:12px 0 0;padding:9px 11px;background:{fon};'
            f'border-left:4px solid {cvet};border-radius:8px">'
            f'<b style="color:{cvet}">{znak} {zagolovok}</b><br>{tekst}</div>')
