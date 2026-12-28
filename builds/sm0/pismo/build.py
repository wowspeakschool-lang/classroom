# -*- coding: utf-8 -*-
"""SM0: по одному заданию на письмо в каждую домашку юнитов 2–5, где его не было.

Решение Анны 21.12.2026 («275 да») по обращению родителя (Unit 3, Jobs).
Слова — только из лексики своего урока, буквы — только пройденные
(docs/vychitka/sm0_bukvy.md). Задание встаёт перед первым блоком speaking.
"""
import json

MEDIA = ('https://api.wowteach.ru/storage/v1/object/public/'
         'classroom-media/site/media/')
GOLOS = 'en_US-amy'


def kartinka(put):
    return MEDIA + put if put else None


def vpishi(punkty, kartinki=None):
    """punkty: [(слово, индекс прячемой буквы или среза (i, j), русская подпись)]"""
    stroki, zvuk = [], []
    for slovo, mesto, _ in punkty:
        i, j = (mesto, mesto + 1) if isinstance(mesto, int) else mesto
        skryto = slovo[i:j]
        stroki.append('%s__%s|%s__%s' % (slovo[:i], skryto, skryto.upper(), slovo[j:]))
        zvuk.append({'text': slovo + '.', 'voice': GOLOS})
    p = {'mode': 'type',
         'title': 'Послушай слово и впиши пропущенную букву',
         'text': '\n'.join(stroki),
         'line_audio_tts': zvuk}
    if kartinki:
        p['line_image'] = [kartinka(k) for k in kartinki]
    return 'gaps', p


def napishi(punkty):
    """punkty: [(слово, русская подсказка, картинка)]"""
    items = []
    for slovo, podskazka, kart in punkty:
        # звука у диктанта по картинке нет — правило Анны от 18.10.2026
        items.append({'image': kartinka(kart), 'prompt': podskazka,
                      'accept': [slovo, slovo.capitalize(), slovo.upper()]})
    return 'exact_input', {'title': 'Посмотри на картинку и напиши слово',
                           'items': items}


# ───────────────────────── что в какую домашку ─────────────────────────
PLAN = [
    # (юнит, название урока, блок)
    (2, 'Homework 1', napishi([('mum', 'мама', 'sm0/new/mum.webp'),
                               ('dad', 'папа', 'sm0/new/dad.webp'),
                               ('zip', 'молния', 'sm0/u2/word_zip.webp')])),
    (2, 'Homework 2', vpishi([('sister', 2, 'сестра'), ('grandma', 3, 'бабушка'),
                              ('jam', 1, 'варенье')],
                             ['sm0/new/sister.webp', 'sm0/new/grandma.webp',
                              'sm0/new/jam.webp'])),
    (2, 'Homework 3', vpishi([('brother', 2, 'брат'), ('grandpa', 3, 'дедушка'),
                              ('family', 1, 'семья')],
                             ['sm0/new/brother.webp', 'sm0/new/grandpa.webp',
                              'sm0/new/family.webp'])),
    (2, 'Homework 4', vpishi([('yak', 1, 'як'), ('sip', 1, 'глоток'),
                              ('jug', 1, 'кувшин')])),
    (2, 'Homework 5', vpishi([('cake', 1, 'торт'), ('gate', 1, 'ворота'),
                              ('name', 1, 'имя')],
                             ['sm0/u2/word_cake.webp', 'sm0/u2/word_gate.webp',
                              'sm0/u2/word_name.webp'])),
    (3, 'Homework 5', vpishi([('ship', 2, 'корабль'), ('fish', 1, 'рыба'),
                              ('shop', 2, 'магазин')])),
    (3, 'Homework 6', vpishi([('chin', 2, 'подбородок'), ('chip', 2, 'чипсы'),
                              ('lunch', 1, 'обед')])),
    (4, 'Homework 1', vpishi([('car', (1, 3), 'машина'), ('park', (1, 3), 'парк'),
                              ('star', (2, 4), 'звезда')])),
    (4, 'Homework 3', vpishi([('king', 1, 'король'), ('ring', 1, 'кольцо'),
                              ('sing', 1, 'петь')])),
    (4, 'Homework 5', vpishi([('day', (1, 3), 'день'), ('play', (2, 4), 'играть'),
                              ('say', (1, 3), 'говорить')])),
    (4, 'Homework 6', vpishi([('sea', (1, 3), 'море'), ('tea', (1, 3), 'чай'),
                              ('eat', (0, 2), 'есть')])),
    (5, 'Homework 1', napishi([('nose', 'нос', 'sm0/new/nose.webp'),
                               ('eyes', 'глаза', 'sm0/new/eyes.webp'),
                               ('legs', 'ноги', 'sm0/new/legs.webp')])),
    (5, 'Homework 2', vpishi([('vet', 1, 'ветеринар'), ('doctor', 1, 'врач'),
                              ('teacher', (1, 3), 'учитель')],
                             ['sm0/new/vet.webp', 'sm0/new/doctor.webp',
                              'sm0/new/teacher.webp'])),
]


def sql():
    out = ["-- SM0: письмо в домашки юнитов 2–5 (решение Анны 21.12.2026, «275 да»)",
           "-- Сборка: builds/sm0/pismo/build.py",
           "",
           "create table if not exists classroom_backup_sm0_pismo_20261221 as",
           "select b.* from classroom_blocks b",
           "join classroom_lessons l on l.id = b.lesson_id",
           "join classroom_units u on u.id = l.unit_id",
           "join classroom_courses c on c.id = u.course_id",
           "where c.slug = 'sm0' and u.sort_order between 2 and 5 and l.kind = 'homework';",
           "", "do $pismo$", "declare v_les uuid; v_poz int;", "begin"]

    for yunit, urok, (tip, payload) in PLAN:
        js = json.dumps(payload, ensure_ascii=False).replace('$', '')
        out += [
            "",
            "  -- юнит %d, %s" % (yunit, urok),
            "  select l.id into v_les from classroom_lessons l",
            "    join classroom_units u on u.id = l.unit_id",
            "    join classroom_courses c on c.id = u.course_id",
            "   where c.slug = 'sm0' and u.sort_order = %d and l.title = '%s'"
            % (yunit, urok),
            "     and l.kind = 'homework';",
            "  if v_les is null then raise exception 'не найден урок %s юнита %d';"
            % (urok, yunit),
            "  end if;",
            "  -- место: перед первым блоком говорения",
            "  select min(sort_order) into v_poz from classroom_blocks",
            "   where lesson_id = v_les and type = 'speaking';",
            "  if v_poz is null then",
            "    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;",
            "  end if;",
            "  -- уже залито? тогда ничего не делаем",
            "  if exists (select 1 from classroom_blocks where lesson_id = v_les",
            "               and type = '%s' and payload->>'title' = %s) then" % (
                tip, "'" + payload['title'].replace("'", "''") + "'"),
            "    raise notice 'юнит %d %s: задание уже есть, пропускаю';" % (yunit, urok),
            "  else",
            "    update classroom_blocks set sort_order = sort_order + 1000",
            "     where lesson_id = v_les and sort_order >= v_poz;",
            "    insert into classroom_blocks (lesson_id, type, payload, sort_order)",
            "    values (v_les, '%s', $blk$%s$blk$::jsonb, v_poz);" % (tip, js),
            "    update classroom_blocks set sort_order = sort_order - 999",
            "     where lesson_id = v_les and sort_order >= 1000;",
            "  end if;",
        ]

    out += ["end $pismo$;", ""]
    return '\n'.join(out)


if __name__ == '__main__':
    tekst = sql()
    open('pismo.sql', 'w', encoding='utf-8').write(tekst)
    print('pismo.sql: %d КБ, заданий %d' % (len(tekst.encode()) // 1024, len(PLAN)))
    # самопроверка: сколько пропусков и все ли картинки существуют
    import os, re
    for yunit, urok, (tip, p) in PLAN:
        if tip == 'gaps':
            n = len(re.findall(r'__[^_]+__', p['text']))
            assert n == 3, (yunit, urok, n)
            for u in p.get('line_image', []):
                f = 'media/' + u.split('/media/')[1]
                assert os.path.exists('../../../' + f), f
        else:
            for it in p['items']:
                f = 'media/' + it['image'].split('/media/')[1]
                assert os.path.exists('../../../' + f), f
    print('проверка: пропусков по 3 в каждом gaps, все картинки на месте')
