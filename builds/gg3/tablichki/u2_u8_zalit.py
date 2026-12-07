# -*- coding: utf-8 -*-
"""Таблички GG3, юниты 2–8: превью и SQL заливки.

    cd /home/user/classroom && python3.13 builds/gg3/tablichki/u2_u8_zalit.py

Собирает карточки из json-файлов (их пишут сборщики u2_u3_v2.py и т. д.),
отрисовывает preview_u2_u8.html и готовит zalit_u2_u8.sql: табличка встаёт
блоком 2 каждой домашки, остальные блоки сдвигаются (+1000, потом −999 —
иначе уникальный ключ (lesson_id, sort_order) ломается на первой же паре).
"""
import io, json, os, re

BAZA = os.path.dirname(os.path.abspath(__file__))

# lesson_id домашек GG3 юнитов 2–8 (взяты из базы 07.12.2026)
UROKI = {
    ('u2', 'hw2'): ('151f58d2-3a64-40e3-aeb2-007cfd4b5ccc', 'Юнит 2 · ДЗ 2'),
    ('u2', 'hw3'): ('e5d38360-04c5-4ec6-8052-c890343bb6d3', 'Юнит 2 · ДЗ 3'),
    ('u2', 'hw4'): ('160d97ff-9e16-4efe-ac34-2c5a8d791e6f', 'Юнит 2 · ДЗ 4'),
    ('u3', 'hw2'): ('fb19d402-d6e8-4ce0-891d-6ec34a192545', 'Юнит 3 · ДЗ 2'),
    ('u3', 'hw3'): ('93cfcc6f-5c08-4172-b52d-a20a25955054', 'Юнит 3 · ДЗ 3'),
    ('u3', 'hw4'): ('c0285263-a1bb-41f8-8d5f-088cb284505b', 'Юнит 3 · ДЗ 4'),
    ('u4', 'hw2'): ('5fb7546c-35db-439c-bfbc-b5284dabc502', 'Юнит 4 · ДЗ 2'),
    ('u4', 'hw3'): ('2c068ce3-6a53-49e7-b35f-592f717414d3', 'Юнит 4 · ДЗ 3'),
    ('u4', 'hw4'): ('6d6e6f45-e300-408c-83ba-c21ffa601136', 'Юнит 4 · ДЗ 4'),
    ('u5', 'hw2'): ('a80af37e-cb36-4705-a9fa-c2fa11724dd6', 'Юнит 5 · ДЗ 2'),
    ('u5', 'hw3'): ('7de62d09-e2ab-4052-9bba-bead189288ed', 'Юнит 5 · ДЗ 3'),
    ('u5', 'hw4'): ('c4414d73-9fe9-4617-9908-4234f1df90fd', 'Юнит 5 · ДЗ 4'),
    ('u6', 'hw2'): ('0ec42261-5b31-428a-9933-84ac303a3a1c', 'Юнит 6 · ДЗ 2'),
    ('u6', 'hw3'): ('187d7f7f-436e-4a61-8e2c-fc85ca5227ae', 'Юнит 6 · ДЗ 3'),
    ('u6', 'hw4'): ('0688534c-d2f0-4cbf-997e-cdee616e5af8', 'Юнит 6 · ДЗ 4'),
    ('u7', 'hw2'): ('41fbe612-4f63-498d-a3f8-e7ee76f9a258', 'Юнит 7 · ДЗ 2'),
    ('u7', 'hw3'): ('0f11e14a-905c-4b81-9ff6-6657728107ee', 'Юнит 7 · ДЗ 3'),
    ('u7', 'hw4'): ('ceb10a00-5a91-4f4f-9e5f-802da1f97b0c', 'Юнит 7 · ДЗ 4'),
    ('u8', 'hw2'): ('43d10177-c96f-4ff2-b282-8d6e036c5824', 'Юнит 8 · ДЗ 2'),
    ('u8', 'hw3'): ('6eaee98b-a4b1-4ebe-8776-f045f4ef53ea', 'Юнит 8 · ДЗ 3'),
    ('u8', 'hw4'): ('ae67294b-508f-4e5f-ba9f-867b9413c590', 'Юнит 8 · ДЗ 4'),
}
PORYADOK = [k for k in UROKI]

# ───────────────────────────── проверка вёрстки ─────────────────────────────
TEGI = set('p div span br b strong i em u s mark sup sub small h1 h2 h3 h4 h5 h6 '
           'ul ol li blockquote hr table thead tbody tfoot tr td th caption '
           'img audio source a figure figcaption'.split())


def proverit(kl, html):
    osh = []
    if 'url(' in html:
        osh.append('в style есть url() — платформа снимет весь style')
    for t in set(re.findall(r'</?([a-zA-Z0-9]+)', html)):
        if t.lower() not in TEGI:
            osh.append('тег вне белого списка: ' + t)
    if 'max-width:680px' not in html:
        osh.append('нет ширины 680 px — карточка собрана не kartochka()')
    if '&#39;' in html or "&#x27;" in html:
        osh.append('апостроф сущностью вместо ’')
    if 'font-size:15px' not in html:
        osh.append('нет базового шрифта 15 px')
    return ['%s %s: %s' % (kl[0], kl[1], o) for o in osh]


def karty():
    out = {}
    for f in ('u2_u3_v2.json', 'u4_u5_v2.json', 'u6_u7_v2.json', 'u8_v2.json'):
        p = os.path.join(BAZA, f)
        if not os.path.exists(p):
            print('нет файла', f)
            continue
        for k, v in json.load(io.open(p, encoding='utf-8')).items():
            u, hw = k.split(':')
            out[(u, hw)] = v
    return out


def preview(K):
    H = []
    for k in PORYADOK:
        if k not in K:
            continue
        H.append('<p style="margin:26px 0 8px;font-size:13px;color:#6B6B6B">%s</p>%s'
                 % (UROKI[k][1], K[k]))
    return ("""<!doctype html><html lang="ru"><meta charset="utf-8">
<title>Таблички GG3, юниты 2–8</title>
<body style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#FAF8F5;
margin:0;padding:24px 16px;color:#2B2B2B">
<div style="max-width:720px;margin:0 auto">
<h1 style="font-size:20px;margin:0 0 4px">Таблички-правила, Go Getter 3</h1>
<p style="font-size:14px;color:#6B6B6B;margin:0 0 10px">%d карточек: ДЗ 2, 3 и 4
юнитов 2–8. Каждая встанет блоком 2 — сразу после приветствия, до заданий.</p>
%s
</div></body></html>""" % (len(H), ''.join(H)))


def sql(K):
    D = '$' + 'blk' + '$'
    out = ['-- Таблички GG3 юнитов 2–8: блок 2 каждой домашки.',
           '-- Сдвиг в два захода: +1000, вставка, −999 (ключ (lesson_id, sort_order) уникален).']
    for k in PORYADOK:
        if k not in K:
            continue
        les = UROKI[k][0]
        payload = json.dumps({'html': K[k]}, ensure_ascii=False)
        out.append("""
-- %s
update classroom_blocks set sort_order = sort_order + 1000
 where lesson_id = '%s' and sort_order >= 1;
insert into classroom_blocks (lesson_id, type, payload, sort_order)
values ('%s', 'text', %s%s%s::jsonb, 1);
update classroom_blocks set sort_order = sort_order - 999
 where lesson_id = '%s' and sort_order >= 1000;""" % (
            UROKI[k][1], les, les, D, payload, D, les))
    return '\n'.join(out)


if __name__ == '__main__':
    K = karty()
    osh = []
    for k, v in K.items():
        osh += proverit(k, v)
    print('карточек:', len(K), 'из', len(UROKI))
    print('\n'.join(osh) if osh else 'вёрстка чистая')
    io.open(os.path.join(BAZA, 'preview_u2_u8.html'), 'w', encoding='utf-8').write(preview(K))
    io.open(os.path.join(BAZA, 'zalit_u2_u8.sql'), 'w', encoding='utf-8').write(sql(K))
    print('превью и SQL записаны')
