# -*- coding: utf-8 -*-
"""Вписать картинки в карточки лексики GG3, юниты 2-8.

Имя файла подбирается по тексту карточки; где имя совпало с картинкой теста,
лежит версия с суффиксом _wb. Пишет SQL в builds/gg3/kartinki/v_kartochki.sql.
"""
import json, os, re, sys

MEDIA = 'https://classroom.wowteach.ru/media/'
BLOKI = [
 (2, 'e9b11a9f-007f-4b43-9910-2904753f6375', 'u2'),
 (2, 'fecbf813-bcec-4339-9606-c388819d33e6', 'u2'),
 (3, '851fa5e7-fe24-4cbf-a29e-dfa5368995aa', 'u3'),
 (4, '96ae4903-c6d5-404d-8a50-38c2001ad8e8', 'u4'),
 (5, '59b653c4-9014-4d42-b52f-c45001d929d4', 'u5'),
 (6, '91b57925-71f5-45c8-84df-234c9e70cb4f', 'u6'),
 (7, '7cce2763-f076-4a65-9d4e-875517bb892d', 'u7'),
 (8, '2f8ae7a1-3adf-426e-b168-43935c617922', 'u8'),
]
SLOVA = json.load(open(sys.argv[1], encoding='utf-8')) if len(sys.argv) > 1 else None


def varianty(t):
    t = t.lower().replace("'", '').replace('-', '_')
    baza = re.sub(r'[^a-z0-9]+', '_', t).strip('_')
    out = [baza]
    for art in ('a_', 'an_', 'the_', 'to_', 'be_', 'have_', 'go_', 'learn_', 'live_'):
        if baza.startswith(art):
            out.append(baza[len(art):])
    return out


def nayti(unit, text):
    papka = os.path.join('media/gg3', unit)
    for v in varianty(text):
        for imya in (v + '_wb.webp', v + '.webp'):
            if os.path.exists(os.path.join(papka, imya)):
                return f'gg3/{unit}/{imya}'
    return None


if __name__ == '__main__':
    karta = {b[1]: (b[0], b[2]) for b in BLOKI}
    sql = ["-- Картинки в карточки лексики GG3, юниты 2-8 (превью согласовано 01.12.2026)",
           "create table if not exists classroom_backup_gg3_kartochki_20261201 as",
           "select * from classroom_blocks where id in ("
           + ','.join(f"'{b[1]}'" for b in BLOKI) + ");", ""]
    net = []
    for blok in SLOVA:
        bid = blok['id']
        unit = karta[bid][1]
        for i, slovo in enumerate(blok['slova']):
            p = nayti(unit, slovo)
            if not p:
                net.append((unit, slovo)); continue
            sql.append(f"update classroom_blocks set payload = jsonb_set(payload, "
                       f"'{{cards,{i},image}}', to_jsonb('{MEDIA}{p}'::text)) where id = '{bid}';")
    sql.append("")
    open('builds/gg3/kartinki/v_kartochki.sql', 'w', encoding='utf-8').write('\n'.join(sql))
    print('строк update:', sum(1 for s in sql if s.startswith('update')))
    print('без картинки:', net)
