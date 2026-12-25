# Итоговый тест Reading Club 10+ (kind=test, «Final Test», sort_order 20) → sql/final_test.sql
# Запуск: python3 builds/fonika_10_12/uroki/final_test.py
# Порядок по правилу тестов (Анна 05.11.2026): приветствие → диктант → лексика и звуки → чтение → аудирование → говорение → прощание.
# У каждого задания skill. Аудирование синтезом не озвучиваем: audio пустой, текст — test/audirovanie.md, файл reading10_final_b<N>.mp3.
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import plan_dz as P
img, tts, PIC = P.img, P.tts, P.PIC
TRICKY = P.TRICKY[10]

LISTEN = ['Sam and Dan go to the shop.', 'Sam gets fish and chips.', 'Dan has no chips. Dan gets a cake.',
          'Pat is at the park. Pat has a red kite.', 'Then Pat gets a green kite. The red kite is in a tree!',
          'At noon Sam, Dan and Pat meet in the park.']
READ = ['Sam and Dan go to the Code Club.', 'The club is in a big hut in the park.', 'Agent X has a box.',
        'In the box is a code: “Meet at the tree at noon!”', 'Sam and Dan run to the tree.', 'A sheep is at the tree!',
        'The sheep has a card: “You did it!”']

def blocks():
    B = []
    B.append(('text', {'html': f'<p><img src="{img("geroi/agx_wave")}" alt="" style="height:auto;max-width:160px;float:right;margin:0 0 8px 12px"><b>Итоговый тест, агент!</b></p>'
                       '<p>Ты прошёл весь шифр: буквы от a до z, волшебную e и двойные коды. Покажи Агенту X, что умеешь: пиши, читай, слушай и говори. Не торопись — у тебя всё получится!</p>'}))
    D = [('fish', 'рыба'), ('bike', 'велосипед'), ('tree', 'дерево'), ('cake', 'торт'), ('moon', 'луна')]
    B.append(('exact_input', {'title': 'Диктант. Посмотри на картинку и напиши слово по-английски.', 'skill': 'writing',
      'items': [{'prompt': ru, 'image': img(PIC[w]), 'accept': [w, w.capitalize()]} for w, ru in D]}))
    B.append(('match', {'title': 'Прочитай слово и найди его картинку.', 'skill': 'vocabulary',
      'pairs': [{'left': w, 'right': w, 'right_image': img(PIC[w])} for w in ['hat', 'bus', 'jet', 'box', 'kite', 'chips']]}))
    Q = [('ship', ['ch', 'sh', 'th']), ('chin', ['ch', 'th', 'sh']), ('thumb', ['sh', 'ch', 'th']), ('tree', ['oo', 'ee', 'ar']), ('book', ['oo', 'ar', 'ee']), ('park', ['ee', 'oo', 'ar'])]
    ans = {'ship': 'sh', 'chin': 'ch', 'thumb': 'th', 'tree': 'ee', 'book': 'oo', 'park': 'ar'}
    B.append(('quiz', {'title': 'Послушай слово. Какой двойной код ты слышишь?', 'skill': 'reading',
      'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(w), 'correct': [o.index(ans[w])], 'options': [{'text': x} for x in o]} for w, o in Q]}))
    Q = [('pin', ['pen', 'pin', 'pan']), ('dog', ['dog', 'dig', 'dug']), ('hug', ['hog', 'bug', 'hug']), ('web', ['wet', 'web', 'wed']), ('van', ['van', 'fan', 'man'])]
    B.append(('quiz', {'title': 'Послушай слово и выбери, как оно пишется.', 'skill': 'reading',
      'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(w), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in Q]}))
    Q = [('cake', ['cap', 'cake', 'cat']), ('kite', ['kite', 'kit', 'bite']), ('bone', ['bun', 'bin', 'bone']), ('cube', ['cub', 'cube', 'cut']), ('tape', ['tape', 'tap', 'top'])]
    B.append(('quiz', {'title': 'Посмотри на картинку и выбери слово. Помни про волшебную e.', 'skill': 'reading',
      'questions': [{'q': '', 'type': 'single', 'image': img(PIC[w]), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in Q]}))
    B.append(('sort', {'title': 'Прочитай слова. Настоящее слово или выдуманное? Разложи.', 'skill': 'reading',
      'groups': [{'name': '✅ настоящее'}, {'name': '❌ выдуманное'}],
      'items': [{'text': w, 'group': 0} for w in ['ship', 'cake', 'park', 'kite']] + [{'text': w, 'group': 1} for w in ['chup', 'moop', 'thab', 'zeep']]}))
    B.append(('truefalse', {'title': 'Прочитай текст и ответь: верно или неверно?', 'skill': 'reading',
      'material': '<p style="font-size:1.25em;line-height:1.6">' + '<br>'.join(READ) + '</p>',
      'statements': [{'text': t, 'correct': y} for t, y in [('Sam and Dan go to the Code Club.', True), ('The club is in a big van.', False),
                                                             ('The code is: “Meet at the tree at noon!”', True), ('A cat is at the tree.', False)]]}))
    nb = len(B) + 1  # номер блока как в редакторе
    B.append(('quiz', {'title': 'LISTENING 🎧 Послушай рассказ и закончи строку.', 'skill': 'listening', 'audio': 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading10/reading10_final_b9.mp3',
      'questions': [{'q': q, 'type': 'single', 'correct': [o.index(a)], 'options': [{'text': x} for x in o]} for q, a, o in [
        ('Sam gets …', 'fish and chips', ['a cake', 'fish and chips', 'a kite']),
        ('Dan gets …', 'a cake', ['chips', 'a kite', 'a cake']),
        ('The red kite is …', 'in a tree', ['in a tree', 'in the shop', 'with Dan']),
        ('At noon Sam, Dan and Pat meet …', 'in the park', ['at the shop', 'in a tree', 'in the park'])]]}))
    SAY = 'ship · cake · moon · fox · park · chips · tree · bike'
    B.append(('speaking', {'title': 'SPEAKING 🎤 Прочитай вслух и запиши себя', 'skill': 'speaking', 'needs_review': True,
      'html': f'<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">{SAY}</p><p style="font-size:1.3em;line-height:1.6">Who are you? I am an agent!<br>Come to the Code Club!</p>',
      'sample': '', 'sample_tts': tts('ship, cake, moon, fox, park, chips, tree, bike. Who are you? I am an agent! Come to the Code Club!')}))
    B.append(('text', {'html': f'<p><img src="{img("geroi/agx_card")}" alt="" style="height:auto;max-width:140px;float:right;margin:0 0 8px 12px"><b>Тест пройден!</b></p><p>Спасибо, агент! Ты дешифровщик — добро пожаловать в Code Club.</p>'}))
    return B, nb

def check(B):
    words = []
    for t, p in B:
        if t in ('text',): continue
        assert re.search('[А-Яа-я]', p['title']) and p.get('skill') in ('grammar', 'vocabulary', 'speaking', 'listening', 'reading', 'writing'), p.get('title')
        if t == 'quiz':
            for q in p['questions']:
                assert 0 <= q['correct'][0] < len(q['options']); ks = [o['text'] for o in q['options']]; assert len(set(ks)) == len(ks)
                words += ks + [q['q']]
            assert len({bool(q.get('image')) for q in p['questions']}) == 1
        if t == 'match': assert len({x['right'] for x in p['pairs']}) == len(p['pairs'])
        if t == 'exact_input': words += [i['accept'][0] for i in p['items']]
        if t == 'truefalse': words += [s['text'] for s in p['statements']]
        if t == 'sort': words += [x['text'] for x in p['items'] if x['group'] == 0]
    for m in re.finditer(r'"text": "([^"]*)", "voice": "([^"]*)"', json.dumps(B, ensure_ascii=False)):
        assert m.group(1).endswith(('.', '!', '?')) and m.group(2) == P.V
    for u in re.findall(r'site/media/reading10/([a-z0-9_/]+\.webp)', json.dumps(B)):
        assert os.path.exists(os.path.join(HERE, '../../../media/reading10', u)), u
    for w in re.findall(r'[A-Za-z]+', ' '.join(words + READ + LISTEN)):
        if w.lower() in TRICKY or w.lower() in ('sam', 'dan', 'pat', 'x', 'am', 'an'): continue
        assert set(w.lower()) <= P.LEARNED[10], w
    # аудирование: каждый вариант ответа звучит в записи
    lis = ' '.join(LISTEN).lower()
    for t, p in B:
        if p.get('skill') == 'listening':
            assert 'audio_tts' not in json.dumps(p)
            for q in p['questions']:
                for o in q['options']: assert re.sub(r'^(a|in a|in the|at the|with) ', '', o['text'].lower()) in lis, o

if __name__ == '__main__':
    B, nb = blocks(); check(B)
    rows = ',\n'.join(f"  (v_test, '{t}', $blk${json.dumps(p, ensure_ascii=False)}$blk$::jsonb, {k})" for k, (t, p) in enumerate(B))
    sql = ("-- Reading Club 10+ · Final Test (kind=test). Черновик (is_published=false), без порога. Повторный запуск идемпотентен.\n"
           "do $$\ndeclare v_unit uuid := '20fab441-430d-432f-b515-cb3575d424b0'; v_test uuid;\nbegin\n"
           "  if not exists (select 1 from classroom_units where id = v_unit) then raise exception 'нет юнита'; end if;\n"
           "  select id into v_test from classroom_lessons where unit_id = v_unit and sort_order = 20 and kind = 'test';\n"
           "  if v_test is null then\n    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published) values (v_unit, 'Final Test', 'test', 20, false) returning id into v_test;\n  end if;\n"
           f"  insert into classroom_blocks (lesson_id, type, payload, sort_order) values\n{rows}\n"
           "  on conflict (lesson_id, sort_order) do update set type = excluded.type, payload = excluded.payload;\nend $$;\n")
    open(os.path.join(HERE, 'sql', 'final_test.sql'), 'w').write(sql)
    print('блоков', len(B), '· аудирование — блок', nb, '→ reading10_final_b%d.mp3' % nb, '·', len(sql), 'байт')
