# -*- coding: utf-8 -*-
"""Тест Go Getter 4, Unit 7 «Material world» -> SQL.

Собран по учебнику (7.1 материалы и прилагательные, 7.2 Present Simple passive,
7.3 Past Simple passive и глаголы созидания, 7.4 переспросы, 7.6 технологические
глаголы и up/down, 7.7 письмо о популярной вещи). Согласован Анной 03.12.2026
(«252 ок»). Инструкции по-английски — исключение для GG4, решение от 03.12.2026.

    python3.13 builds/gg4/u7/build.py > builds/gg4/u7/u7_test.sql
"""
import json

M = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/'
A = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'


def kvz(title, skill, qs, material=None, audio=None):
    p = {'title': title, 'skill': skill,
         'questions': [{'q': q, 'options': [{'text': t} for t in o], 'correct': [k]}
                       for q, o, k in qs]}
    if material: p['material'] = material
    if audio: p['audio'] = audio
    return 'quiz', p


def gaps(title, skill, stroki, rezhim):
    """stroki: (текст с __ответом__, [неверные варианты]) — для choice;
    для type вторым элементом None."""
    p = {'title': title, 'skill': skill, 'mode': rezhim,
         'text': '\n'.join(t for t, _ in stroki)}
    if rezhim == 'choice':
        # строки без пропуска (реплика-подводка) в choices не идут
        p['choices'] = [c for _, c in stroki if c is not None]
    return 'gaps', p


def para(title, skill, pary):
    return 'match', {'title': title, 'skill': skill,
                     'pairs': [{'left': l, 'right': r} for l, r in pary]}


BLOKI = [
 ('text', {'title': 'Hello! 👋',
           'html': '<p><img src="' + M + 'shared/gg/hello_teen_wave.webp" alt="" '
                   'style="max-width:260px;height:auto"></p>'
                   '<p>This is your Unit 7 test — <b>Material world</b>. '
                   'Do all the tasks, then press «Сдать».</p>'}),

 ('exact_input', {'title': 'Look at the picture and write the word.', 'skill': 'writing',
                  'items': [{'image': M + 'gg4/u7/' + f + '.webp',
                             'accept': [s, s.capitalize()], 'prompt': ru}
                            for f, s, ru in [('gold', 'gold', 'золото'),
                                             ('leather', 'leather', 'кожа'),
                                             ('wool', 'wool', 'шерсть'),
                                             ('silver', 'silver', 'серебро'),
                                             ('plastic', 'plastic', 'пластик')]]}),

 para('Match the object and the material it is made of.', 'vocabulary',
      [('a jumper', 'wool'), ('a window', 'glass'), ('a ring', 'gold'),
       ('a notebook', 'paper'), ('a school bag', 'leather'), ('a spoon', 'metal'),
       ('a bottle', 'plastic'), ('a chair', 'wood')]),

 kvz('Read and choose the correct adjective.', 'vocabulary',
     [('You can see through it. It’s …', ['transparent', 'heavy', 'soft'], 0),
      ('It isn’t heavy at all. It’s …', ['hard', 'light', 'strong'], 1),
      ('It shines in the sun. It’s …', ['shiny', 'transparent', 'soft'], 0),
      ('You can’t break it easily. It’s …', ['light', 'shiny', 'strong'], 2)]),

 gaps('Choose the correct word.', 'vocabulary',
      [('1. A diamond is very __hard__.', ['soft', 'light']),
       ('2. My new jumper is really __soft__.', ['shiny', 'strong']),
       ('3. This box is made of metal, so it’s __heavy__.', ['light', 'transparent'])], 'choice'),

 kvz('Choose the correct verb.', 'vocabulary',
     [('Scientists … new technologies.', ['invent', 'paint', 'compose'], 0),
      ('Architects … buildings.', ['compose', 'design', 'produce'], 1),
      ('Musicians … songs.', ['compose', 'invent', 'discover'], 0),
      ('Factories … cars.', ['discover', 'paint', 'produce'], 2),
      ('Astronomers … new planets.', ['discover', 'produce', 'design'], 0)]),

 para('Match the verb and the noun.', 'vocabulary',
      [('charge', 'a battery'), ('download', 'an app'), ('connect to', 'the Internet'),
       ('switch off', 'the TV'), ('turn up', 'the volume'), ('click on', 'an icon')]),

 gaps('Complete the sentences with up or down.', 'vocabulary',
      [('1. Don’t ride your bike so fast. Slow __down__!', ['up']),
       ('2. Can you turn __down__ the music? It’s too loud!', ['up']),
       ('3. I can’t hear it. Turn __up__ the volume, please!', ['down']),
       ('4. We haven’t got much time. We need to speed __up__.', ['down']),
       ('5. Remember to cool __down__ after jogging.', ['up'])], 'choice'),

 gaps('Complete the dialogue.', 'vocabulary',
      [('Josh: I’m making a drone for my school project.', None),
       ('Dad: Sorry, __could you explain, please?__',
        ['did you get that?', 'are you following me?']),
       ('Josh: I connect these parts and switch it on. __Are you following me?__',
        ['Can you repeat that, please?', 'What do you mean?']),
       ('Dad: No, sorry. __Can you say that again?__',
        ['Did you understand that?', 'Did you get that?']),
       ('Josh: Sure. Your password is 3-4-1-6-9-7. __Did you get that?__',
        ['Could you explain, please?', 'What do you mean?'])], 'choice'),

 gaps('Write the verb in the Present Simple passive or the Past Simple passive.', 'grammar',
      [('1. Cotton __is grown__ (grow) in China and India.', None),
       ('2. The vase __was made__ (make) in China 700 years ago.', None),
       ('3. Glass __is made__ (make) from sand.', None),
       ('4. The photo __was taken__ (take) by Mac yesterday.', None),
       ('5. Spiders __are eaten__ (eat) in Cambodia.', None),
       ('6. America __was discovered__ (discover) in 1492.', None),
       ('7. Rice __isn’t grown|isn\'t grown|is not grown__ (not grow) in the UK.', None),
       ('8. The first electric toaster __was invented__ (invent) in England in 1893.', None)], 'type'),

 ('order', {'title': 'Make the questions.', 'skill': 'grammar',
            # слова — в ВЕРНОМ порядке: платформа перемешивает их сама,
            # а ключ читает из payload (classroom_submit_block, ветка order/items)
            'items': [{'words': w, 'sentence': ' '.join(w)} for w in [
                ['Who', 'was', 'the Mona Lisa', 'painted', 'by?'],
                ['When', 'were', 'the first video game consoles', 'produced?'],
                ['What sport', 'is', 'played', 'at Wimbledon?']]]}),

 kvz('Read the text and answer the questions.', 'reading',
     [('When could people first buy the phone in a shop?', ['In 1973', 'In 1983', 'In 1993'], 1),
      ('In “it only worked for twenty minutes”, what does <i>it</i> mean?',
       ['the battery', 'the shop', 'the company'], 0),
      ('Why did only businessmen buy the first phone?',
       ['Because it was very expensive.', 'Because it was very light.',
        'Because it was made of glass.'], 0),
      ('“More than a small car at that time” tells us that the phone was…',
       ['surprisingly expensive', 'quite cheap', 'very popular'], 0),
      ('Which sentence about phones today is true?',
       ['They are made of different materials from the first phone.',
        'They are heavier than the first phone.',
        'Their batteries are charged for ten hours.'], 0)],
     material='<p><b>The first mobile phone</b></p><p>The first mobile phone was produced in 1973 '
              'by an American company. It was made of metal and plastic and it weighed almost one '
              'kilo. The battery was charged for ten hours, but it only worked for twenty minutes. '
              'The phone wasn’t sold in shops for ten more years, and when it finally arrived, it '
              'cost almost 4,000 dollars — more than a small car at that time, so only businessmen '
              'bought it. Today phones are made of glass and aluminium. They are light and strong, '
              'and they are used for everything: we download apps, connect to the Internet and '
              'take photos with them.</p>'),

 ('task', {'title': 'WRITING ✍️ Write 4–5 sentences about a popular product. '
                    'You can invent it — it doesn’t have to be real.',
           'skill': 'writing', 'needs_review': True,
           'html': '<p>Answer these questions and use the passive:</p>'
                   '<ol><li>When and where was it invented?</li>'
                   '<li>What is it made of?</li><li>Why is it popular today?</li></ol>'}),

 kvz('Listen and choose the correct answer.', 'listening',
     [('Whose thing was made by a family member?',
       ['Tom’s watch', 'Ella’s bag', 'Ben’s skateboard'], 1),
      ('What is Ella’s bag made of?', ['leather', 'silver', 'plastic'], 0),
      ('What can’t Ben’s gadget do?', ['play music', 'wake him up', 'take photos'], 2)],
     audio=A + 'gg4/u7/gg4_u7_test_b14.mp3'),

 ('speaking', {'title': 'SPEAKING 🎤 Choose one picture and describe it. Record your answer.',
               'skill': 'speaking', 'needs_review': True,
               'html': '<p>' + ''.join(
                   '<img src="' + M + 'gg4/u7/' + f + '.webp" alt="" '
                   'style="max-width:30%;height:auto">' for f in ['camera', 'bicycle', 'radio'])
                   + '</p><p>Answer these questions:</p>'
                     '<ol><li>What is it?</li><li>What is it made of?</li>'
                     '<li>When was it invented?</li><li>Why do people like it?</li></ol>'}),

 ('text', {'title': 'Well done! 🎉',
           'html': '<p><img src="' + M + 'shared/gg/bye_trophy.webp" alt="" '
                   'style="max-width:260px;height:auto"></p>'
                   '<p>Press «Сдать» — your teacher will check your work.</p>'}),
]


def sql_str(s):
    return "$blk$" + s + "$blk$"


print("""-- Тест Go Getter 4, Unit 7 «Material world». Согласован Анной 03.12.2026 («252 ок»).
-- Курс заводится здесь же: gg4 встаёт sort_order 7, следующие курсы сдвигаются.
-- Урок черновиком (is_published = false), порога нет, kind = 'test'.
do $mig$
declare
  v_course uuid; v_unit uuid; v_lesson uuid;
begin
  if not exists (select 1 from classroom_courses where slug = 'gg4') then
    update classroom_courses set sort_order = sort_order + 1000 where sort_order >= 7;
    update classroom_courses set sort_order = sort_order - 999 where sort_order >= 1000;
    insert into classroom_courses (slug, title, sort_order) values ('gg4', 'Go Getter 4', 7);
  end if;
  select id into v_course from classroom_courses where slug = 'gg4';

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, 'Unit 7 · Material world', 7)
  on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and title = 'Unit 7 · Material world';

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, 'Unit 7 Test', 'test', 10, false)
  on conflict do nothing;
  select id into v_lesson from classroom_lessons
   where unit_id = v_unit and title = 'Unit 7 Test';

  -- идемпотентно без delete: он зависает на подтверждении в MCP (см. CLAUDE.md)
""")

for n, (tip, payload) in enumerate(BLOKI):
    print(f"  insert into classroom_blocks (lesson_id, type, payload, sort_order)\n"
          f"  values (v_lesson, '{tip}', "
          f"{sql_str(json.dumps(payload, ensure_ascii=False))}::jsonb, {n})\n"
          f"  on conflict (lesson_id, sort_order) do update\n"
          f"     set type = excluded.type, payload = excluded.payload;")

print("""
  raise notice 'блоков: %', (select count(*) from classroom_blocks where lesson_id = v_lesson);
end $mig$;""")
