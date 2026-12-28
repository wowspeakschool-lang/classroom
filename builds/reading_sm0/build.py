# -*- coding: utf-8 -*-
"""Курс «Reading 7–9 (SM0)»: SQL заливки и превью добранных заданий.

    python3.13 build.py          # -> reading_sm0.sql, preview.html

Копии блоков SM0 не трогают оригинал: SELECT из блоков SM0 и INSERT в новый
урок. Добранные задания (версия 2 от 10.12.2026) построены на связке
«звучит → написано»: послушай слово и выбери написание / собери из букв /
впиши букву, послушай звук и разложи слова. Им нужна «Озвучить пачкой».
"""
import io, json, sys
sys.path.insert(0, '.')
from uroki import U

KURS, NAZV, SORT = 'reading-sm0', 'Reading 7–9 (SM0)', 11
YUNITY = {
    0: 'Unit 0 · Буквы s a t p i n d e r k',
    1: 'Unit 1 · Буквы m h l o g b f u c w v x',
    2: 'Unit 2 · Буквы y z j qu, алфавит и волшебная e',
    3: 'Unit 3 · Волшебная e, ee, th, sh, ch',
    4: 'Unit 4 · Звуки ar, ck, ng, ai, ay, ea',
    5: 'Final Revision · Повторяем чтение',
}
D = '$' + '$'          # доллары для SQL-кавычек, чтобы не путались в питоне
BLK = '$' + 'blk' + '$'
MIG = '$' + 'mig' + '$'


def v_gruppy(p):
    """sort: карточки из плоского cards кладём внутрь групп, иначе платформа их не различает (28.12.2026)."""
    if 'cards' not in p or 'groups' not in p:
        return p
    q = {k: v for k, v in p.items() if k != 'cards'}
    q['groups'] = [dict(g, items=[{k: v for k, v in c.items() if k != 'group'}
                                  for c in p['cards'] if c['group'] == n])
                   for n, g in enumerate(p['groups'])]
    return q


def privet(x):
    return 'text', {'title': 'Привет! 👋', 'html':
                    '<p>Сегодня читаем: <b>%s</b>. Слушай задание, читай сам '
                    'и нажимай «Дальше».</p>' % x['tema'].lower()}


def poka(x):
    return 'text', {'title': 'Молодец! 🌟', 'html':
                    '<p>Ты прочитал все слова этой домашки. Так и растёт чтение — '
                    'по чуть-чуть каждый урок!</p>'}


def sql():
    out = ["""-- Курс «Reading 7–9 (SM0)» — чтение из домашек SM0 без лексики.
-- SM0 не меняется: его блоки только читаются и копируются.
-- Всё черновиками, курс последним в списке. После заливки нужна
-- «Озвучить пачкой»: у добранных заданий звук размечен пометками *_tts.
do {M}
declare
  v_course uuid; v_unit uuid; v_les uuid; v_sm0 uuid; v_old uuid;
begin
  if not exists (select 1 from classroom_courses where slug = '{k}') then
    insert into classroom_courses (slug, title, sort_order)
    values ('{k}', '{n}', {s});
  end if;
  select id into v_course from classroom_courses where slug = '{k}';
  select id into v_sm0 from classroom_courses where slug = 'sm0';
""".format(D=D, M=MIG, k=KURS, n=NAZV, s=SORT)]
    ua = None
    for x in U:
        if x['u'] != ua:
            ua = x['u']
            out.append("""
  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = {u}) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, {D}{t}{D}, {u});
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = {u}
   order by created_at limit 1;""".format(
                D=D, t=YUNITY[x['u']], u=x['u']))
        nomer = [y for y in U if y['u'] == x['u']].index(x)
        out.append("""
  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = {D}{hw}{D}) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, {D}{hw}{D}, 'homework', {ls}, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = {D}{hw}{D}
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = {u}
     and l.title = {D}{hw}{D} and l.kind = 'homework';""".format(
            D=D, hw=x['hw'], ls=nomer, u=x['u']))
        poryadok = ['privet'] + x['poryadok'] + ['poka']
        # пересобираем урок целиком: в версии 2 часть заданий заменена, и
        # число блоков у трёх уроков изменилось. Копий учеников нет — курс
        # черновик, никто его не начинал (проверено по classroom_lesson_snapshots).
        out.append("""
  delete from classroom_blocks where lesson_id = v_les;""")
        for i, tok in enumerate(poryadok):
            if tok.startswith('k'):
                out.append("""
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, {i} from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = {n}
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;""".format(
                    i=i, n=int(tok[1:]) - 1))
                continue
            if tok == 'privet':
                t, p = privet(x)
            elif tok == 'poka':
                t, p = poka(x)
            else:
                t, p = x['novye'][int(tok[1:])]
            out.append("""
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, '{t}', {B}{j}{B}::jsonb, {i})
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;""".format(
                t=t, B=BLK, j=json.dumps(v_gruppy(p), ensure_ascii=False), i=i))
    out.append("""
  raise notice 'уроков: %, блоков: %',
    (select count(*) from classroom_lessons l
       join classroom_units u on u.id = l.unit_id where u.course_id = v_course),
    (select count(*) from classroom_blocks b
       join classroom_lessons l on l.id = b.lesson_id
       join classroom_units u on u.id = l.unit_id where u.course_id = v_course);
end {M};""".format(M=MIG))
    return '\n'.join(out)


# ───────────────────────────── превью добранных заданий ─────────────────────
SER, ZEL, ORANZH = '#6B6B6B', '#1E7A46', '#B4530F'


def karta(zag, telo_, tip):
    return ('<div style="border:1px solid #E6E0D8;border-radius:12px;background:#fff;'
            'margin:0 0 10px;overflow:hidden">'
            '<div style="background:#F7F5F2;padding:7px 14px;font-size:12px;color:%s">%s</div>'
            '<div style="padding:12px 14px;font-size:15px;line-height:1.5">'
            '<p style="margin:0 0 8px;font-weight:700">%s</p>%s</div></div>'
            % (SER, tip, zag, telo_))


def telo(t, p):
    if t == 'sort':
        return ''.join(
            '<p style="margin:6px 0 2px;font-weight:600">%s</p><p style="margin:0">%s</p>'
            % (g['name'] + (' (запись звука голосом Анны)' if g.get('audio') else ''), ' · '.join(c['text'] for c in p['cards'] if c['group'] == i))
            for i, g in enumerate(p['groups']))
    if t == 'gaps':
        zv = p.get('line_audio_tts', [])
        return ''.join(
            '<p style="margin:6px 0 0">🔊 <i>%s</i> → <b style="color:%s">%s</b></p>'
            % (zv[i]['text'] if i < len(zv) else '', ZEL, stroka)
            for i, stroka in enumerate(p['text'].split('\n')))
    if t == 'quiz':
        return ''.join(
            '<p style="margin:6px 0 0">%s<br>%s</p>'
            % (q['q'] or ('🔊 <i>%s</i>' % q['audio_tts']['text']
                          if q.get('audio_tts') else ''), ' · '.join(
                ('<b style="color:%s">%s</b>' % (ZEL, o['text'])) if j in q['correct']
                else o['text'] for j, o in enumerate(q['options'])))
            for q in p['questions'])
    if t == 'truefalse':
        return ''.join('<p style="margin:6px 0 0">%s — <b style="color:%s">%s</b></p>'
                       % (s['text'], ZEL, 'верно' if s['correct'] else 'неверно')
                       for s in p['statements'])
    if t == 'order':
        return ''.join('<p style="margin:6px 0 0">%s %s → <b style="color:%s">%s</b></p>'
                       % (('🔊 <i>%s</i>' % i['audio_tts']['text'])
                          if i.get('audio_tts') else (i.get('prompt', '') + ':'),
                          ' / '.join(i['words']), ZEL, ''.join(i['words']))
                       for i in p['items'])
    if t == 'match':
        return ''.join('<p style="margin:6px 0 0">%s → <b style="color:%s">%s</b></p>'
                       % (x['left'], ZEL, x['right']) for x in p['pairs'])
    if t == 'speaking':
        return p['html']
    return ''


def preview():
    H = []
    for x in U:
        H.append('<h3 style="margin:22px 0 8px;font-size:16px">Юнит %d · %s — %s</h3>'
                 % (x['u'], x['hw'], x['tema']))
        for i, tok in enumerate(x['poryadok'], 1):
            if tok.startswith('k'):
                H.append('<p style="margin:0 0 10px;color:%s;font-size:13px">'
                         '%d. ← копия из SM0, блок %s</p>' % (SER, i, tok[1:]))
            else:
                t, p = x['novye'][int(tok[1:])]
                H.append(karta('%d. %s' % (i, p['title']), telo(t, p),
                               'новое задание · ' + t))
    vsego = sum(len(x['poryadok']) for x in U)
    nov = sum(len(x['novye']) for x in U)
    return """<!doctype html><html lang="ru"><meta charset="utf-8">
<title>Reading 7–9 (SM0) — добранные задания</title>
<body style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#FAF8F5;margin:0;padding:24px 16px;color:#2B2B2B">
<div style="max-width:780px;margin:0 auto">
<h1 style="font-size:20px;margin:0 0 6px">Reading 7–9 (SM0)</h1>
<p style="font-size:14px;color:%s;margin:0 0 4px">%d домашек, по 7 заданий в каждой — всего %d:
копии чтения из SM0 и <b>%d новых</b>. Новые показаны целиком, ключи зелёным;
копии — строкой с номером блока в SM0.</p>
<p style="font-size:14px;color:%s;margin:0 0 18px">Версия 2 от 10.12.2026: заданий «найди буквы
глазами» и «переведи слово» в курсе нет. Всё на связке «звучит → написано»: 🔊 — то, что ребёнок
слышит. Нужна «Озвучить пачкой»; в заданиях «послушай звук» стоят записи голосом Анны из SM0.</p>
%s
</div></body></html>""" % (SER, len(U), vsego, nov, ORANZH, ''.join(H))


io.open('reading_sm0.sql', 'w', encoding='utf-8').write(sql())
io.open('preview.html', 'w', encoding='utf-8').write(preview())
print('уроков', len(U), '· блоков всего', sum(len(x['poryadok']) + 2 for x in U),
      '· добрано', sum(len(x['novye']) for x in U))
