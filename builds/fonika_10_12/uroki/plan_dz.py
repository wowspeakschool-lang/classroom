# План учителя (kind=lesson) + домашка (kind=homework) уроков Reading Club 10+ с урока 4 → sql/u4_u5.sql
# Запуск: python3 builds/fonika_10_12/uroki/plan_dz.py 4 5
# Этапы плана идут по списку тренировки из sobrat.py (META[n]['train']) — план и страница не расходятся.
# Наборы заданий ДЗ свои у каждого урока (Анна 09.12.2026, «50 ок»): общие только карточки новых букв со звуком
# и чтение вслух. Порядок — буквы → слова → фразы и текст (02.12.2026).
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sobrat as S
from dannye import L
MED = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/reading10/'
Z = 'https://vtcxghsqymwkyiogpndf.supabase.co/storage/v1/object/public/classroom-media/reading10/zvuki/'
V = 'en_GB-alba'
img = lambda p: MED + p + '.webp'
tts = lambda t: {'text': t if t.endswith(('.', '!', '?')) else t + '.', 'voice': V}
PIC = S.PIC
RU = {'headphones': 'наушники', 'basketball': 'баскетбольный мяч', 'fire': 'огонь', 'laptop': 'ноутбук', 'jeans': 'джинсы',
      'volcano': 'вулкан', 'watch': 'часы', 'fox': 'лиса', 'yacht': 'яхта', 'zebra': 'зебра', 'queen': 'королева'}
SND = {'h': 'h', 'b': 'b', 'f': 'f', 'l': 'l', 'j': 'dʒ', 'v': 'v', 'w': 'w', 'x': 'ks', 'y': 'j', 'z': 'z', 'qu': 'kw'}
TRICKY = {4: {'i', 'the', 'a', 'said', 'are', 'you', 'is', 'he', 'she', 'to'}}
TRICKY[5] = TRICKY[4] | {'was', 'my', 'go', 'no'}
TRICKY[6] = TRICKY[5]
TRICKY[7] = TRICKY[5] | {'have', 'one'}
LEARNED = {4: set('satpinmdogckeurhbflj'), 5: set('satpinmdogckeurhbfljvwxyzq')}
LEARNED[6] = LEARNED[7] = LEARNED[5]
TRICKY[8] = TRICKY[7] | {'do', 'some', 'come'}
TRICKY[9] = TRICKY[8] | {'your', 'who'}
LEARNED[8] = LEARNED[9] = LEARNED[10] = LEARNED[5]
TRICKY[10] = TRICKY[9]

C = {
 4: dict(hello=('geroi/sam_sit', 'Агент, ключ пополнился!', 'Сегодня ты открыл пять новых символов: <b>h b f l j</b>. Потренируйся — человек в шляпе оставил сумку в автобусе, и скоро мы узнаем, что в ней.'),
   bye=('geroi/dan_bag', 'Сумка у Дэна. Что в ней — узнаем на следующем уроке. До встречи, агент!'),
   sort=[('h', ['hat', 'hen', 'hug']), ('b', ['bed', 'bag', 'bus']), ('l', ['leg', 'log'])],
   pq=[('hat', ['hat', 'hen', 'bus']), ('bus', ['bed', 'bus', 'bag']), ('jam', ['jet', 'leg', 'jam']), ('leg', ['leg', 'log', 'hug']), ('hen', ['hat', 'hen', 'pen'])],
   dict=['bus', 'hat', 'leg', 'jam', 'bed', 'fun'],
   readw=['hat', 'BUS', 'fun', 'LEG', 'jam', 'BED', 'hen', 'LOG', 'bag', 'HUG', 'fin', 'BUN'],
   gch=[('The big red __bus__ is at the stop.', ['bed', 'bun']), ('a hen in a __hat__', ['hit', 'hop']), ('He gets off the __bus__.', ['bun', 'bag']), ('Run to the __bus__ stop!', ['bat', 'bug']), ('a bag on a __bed__', ['bad', 'bud'])]),
 5: dict(hello=('geroi/dan_bike', 'Агент, ключ почти собран!', 'Сегодня ты открыл шесть новых символов: <b>v w x y z qu</b>. В коробке оказался весь алфавит — скоро узнаем, зачем он нам.'),
   bye=('geroi/sam_paper', 'Теперь у тебя весь ключ от A до Z. На следующем уроке — мастер-ключ. До встречи, агент!'),
   lm=[('v', 'van'), ('w', 'web'), ('x', 'box'), ('z', 'zip')],
   rf=(['van', 'box', 'zip', 'web', 'yes', 'wet'], ['wib', 'yed', 'vop', 'zun', 'quan', 'vux']),
   lq=[('van', ['van', 'vet', 'win']), ('wet', ['web', 'wet', 'yet']), ('box', ['fox', 'box', 'bix']), ('zip', ['zap', 'yip', 'zip']), ('quiz', ['quiz', 'quit', 'fizz'])],
   gtype=[('The __fox__ is in the box.', 'obj/fox'), ('Zip up the __box__.', 'obj/box_zip'), ('A __van__ is at the stop.', 'obj/van'), ('A __web__ is wet.', 'obj/web')],
   readw=['van', 'WET', 'box', 'YES', 'zip', 'QUIZ', 'web', 'FOX', 'jet', 'SIX', 'yum', 'ZAP'],
   phr_img=[('a fox in a box', 'obj/fox'), ('Zip up the box.', 'obj/box_zip'), ('My van is red.', 'obj/van')]),
 6: dict(hello=('geroi/sam_paper', 'Агент, у тебя мастер-ключ!', 'В ключе все 26 символов — от A до Z. Сегодня ты узнал, что у каждой буквы есть <b>имя</b> и <b>звук</b>, а пять букв — <b>a e i o u</b> — гласные.'),
   bye=('geroi/dan_bike', 'Теперь ты умеешь диктовать слово по буквам. На следующем уроке гласные скажут свои имена — нас ждёт волшебная e. До встречи, агент!'),
   abc=['a b c d e', 'k l m n o', 'u v w x y z'],
   sq=[('D, O, G', 'dog', ['dog', 'dig', 'dug']), ('B, U, S', 'bus', ['bus', 'bun', 'bat']), ('F, O, X', 'fox', ['fix', 'fox', 'box']), ('J, E, T', 'jet', ['jam', 'net', 'jet']), ('W, E, B', 'web', ['web', 'wet', 'van'])],
   vs=(['a', 'e', 'i', 'o', 'u'], ['b', 'd', 'k', 'm', 's', 't']),
   gv=[('f__o__x', 'obj/fox'), ('j__a__m', 'obj/jam'), ('b__u__s', 'obj/bus'), ('w__e__b', 'obj/web'), ('p__i__g', 'u3t/pig')],
   readw=['van', 'JET', 'box', 'YES', 'zip', 'QUIZ', 'web', 'FOX', 'hug', 'SIX', 'yum', 'BED']),
 7: dict(hello=('geroi/dan_bike', 'Агент, e умеет колдовать!', 'Сегодня ты узнал хитрость немой буквы: <b>e</b> в конце слова молчит, а гласная перед ней говорит своё <b>имя</b>: tap → tape, pin → pine, hop → hope, cub → cube.'),
   bye=('geroi/sam_peek', 'Код спрятан у сосны. Кто придёт за ним — узнаем на следующем уроке. До встречи, агент!'),
   cards=[('a', 'tape', 'a говорит имя: tape — лента'), ('i', 'bike', 'i говорит имя: bike — велосипед'), ('o', 'bone', 'o говорит имя: bone — кость'), ('u', 'cube', 'u говорит имя: cube — кубик')],
   mw=['cake', 'bike', 'bone', 'cube', 'kite', 'home'],
   ss=(['tap', 'pin', 'hop', 'cub', 'kit', 'not'], ['tape', 'pine', 'hope', 'cube', 'kite', 'note']),
   pq=[('cake', ['cake', 'bike', 'cube']), ('kite', ['kit', 'kite', 'cute']), ('bone', ['bone', 'home', 'bike']), ('tape', ['tap', 'tape', 'take']), ('cube', ['cub', 'cute', 'cube'])],
   ei=['bike', 'cake', 'home', 'cube', 'kite'],
   gch=[('I like my __bike__.', ['bit', 'bake']), ('Take the __kite__!', ['cute', 'hide']), ('Sam is at __home__.', ['hop', 'hope']), ('a cute __cube__', ['cut', 'cute']), ('Dan rides to the big __pine__.', ['pin', 'pan'])],
   sq=[('Sam and Dan have one …', 'bike', ['bike', 'kite', 'cake']), ('Dan rides it to the big …', 'pine', ['pin', 'pine', 'home']), ('Sam hides the code in a …', 'hole', ['hole', 'box', 'bag']), ('“At nine — at the …!”', 'pine', ['bike', 'home', 'pine'])],
   readw=['tape', 'BIKE', 'home', 'CUBE', 'nine', 'CAKE', 'kite', 'BONE', 'ride', 'HOPE', 'time', 'NOTE']),
}

# Уроки 8–9: сочетания. Карточки ДЗ — hw/hw_dg_<звук>.webp (kartochki_dg.py), звук — записи сочетаний из zvuki/.
C[8] = dict(hello=('geroi/sam_peek', 'Агент, у шифра появились двойные коды!', 'Сегодня ты узнал: два знакомых значка, склеенные вместе, звучат по-новому — <b>sh</b> (ship), <b>ch</b> (chips), <b>th</b> (thumb и this). Человек в шляпе сидел в кафе — потренируйся, пока мы ищем, куда он убежал.'),
   bye=('geroi/man_run', 'Человек в шляпе убежал. Новое сообщение уже ждёт — встреча в парке. До встречи, агент!'),
   cards=[('sh', 'sh', 'звук /ʃ/ — ship, корабль'), ('ch', 'ch', 'звук /tʃ/ — chips, картошка фри'), ('th_thin', 'th', 'звук /θ/ — thumb, большой палец'), ('th_this', 'th', 'звук /ð/ — this, это')],
   sort=[('sh', ['ship', 'fish']), ('ch', ['chips', 'chin']), ('th', ['bath', 'thumb'])],
   hq=[('ship', 'sh'), ('chop', 'ch'), ('thin', 'th'), ('much', 'ch'), ('fish', 'sh'), ('this', 'th')],
   gdg=[('__sh__ip', 'obj/ship', ['ch', 'th']), ('fi__sh__', 'obj/fish', ['ch', 'th']), ('__ch__ips', 'obj/chips', ['sh', 'th']), ('__ch__in', 'obj/chin', ['sh', 'th']), ('ba__th__', 'obj/bath', ['sh', 'ch']), ('__th__umb', 'obj/thumb', ['sh', 'ch'])],
   dict=['ship', 'chop', 'fish', 'thin', 'much'],
   readw=['ship', 'CHIP', 'fish', 'THIN', 'shop', 'MUCH', 'this', 'CHIN', 'bath', 'THEN', 'chop', 'WISH'],
   phr_img=[('fish and chips', 'obj/chips'), ('a big ship', 'obj/ship'), ('Come to the shop!', 'sceny/u8_msg')])
C[9] = dict(hello=('geroi/dan_bike', 'Агент, ещё три двойных кода!', 'Сегодня ты узнал <b>ee</b> (tree), <b>oo</b> — длинный, как в moon, и короткий, как в book, и <b>ar</b> (car). Встреча в парке состоялась — в зелёной машине сидела девушка с книгой.'),
   bye=('geroi/sam_paper', 'На книге — знак X. Кто она? Узнаем на последней миссии. До встречи, агент!'),
   cards=[('ee', 'ee', 'звук /iː/ — tree, дерево'), ('oo_moon', 'oo', 'длинный звук /uː/ — moon, луна'), ('oo_book', 'oo', 'короткий звук /ʊ/ — book, книга'), ('ar', 'ar', 'звук /ɑː/ — car, машина')],
   mw=['tree', 'sheep', 'moon', 'food', 'book', 'car'],
   oo=(['moon', 'food', 'zoo', 'cool', 'pool'], ['book', 'look', 'good', 'cook', 'foot']),
   pq=[('tree', ['three', 'tree', 'free']), ('moon', ['moon', 'mood', 'noon']), ('car', ['cat', 'cart', 'car']), ('book', ['boot', 'book', 'look']), ('sheep', ['ship', 'shop', 'sheep'])],
   gt=[('tr__ee__', 'obj/tree'), ('m__oo__n', 'obj/moon'), ('c__ar__', 'obj/car'), ('b__oo__k', 'obj/book'), ('sh__ee__p', 'obj/sheep'), ('f__oo__d', 'obj/food')],
   sq=[('Sam and Dan get to the park at …', 'noon', ['nine', 'noon', 'ten']), ('The car is …', 'green', ['red', 'big', 'green']), ('In the car is a teen with a …', 'book', ['book', 'cup', 'map']), ('On the book is a mark: …', 'X', ['Z', 'X', 'Q'])],
   readw=['tree', 'MOON', 'car', 'BOOK', 'see', 'FOOD', 'park', 'LOOK', 'green', 'COOL', 'star', 'GOOD'])

# Урок 10: финал. ДЗ повторяет весь курс своим набором заданий: двойные коды · три группы слов · слово ↔ картинка ·
# послушай — как пишется · выбери слово во фразе · диктант · фраза по картинке · вопросы по истории
C[10] = dict(hello=('geroi/agx_wave', 'Агент, ты справился!', 'Агент X — та самая девушка из зелёной машины. Она ведёт тайный <b>Code Club</b> — клуб дешифровщиков — и позвала туда Сэма, Дэна и тебя. Повтори весь шифр: буквы от a до z, волшебную e и двойные коды.'),
   bye=('geroi/agx_card', 'Добро пожаловать в Code Club, дешифровщик! Ты прочитал весь шифр — от a до z.'),
   cards=[('sh', 'sh', 'звук /ʃ/ — ship'), ('ch', 'ch', 'звук /tʃ/ — chips'), ('th_thin', 'th', 'звук /θ/ — thin'), ('th_this', 'th', 'звук /ð/ — this'),
          ('ee', 'ee', 'звук /iː/ — tree'), ('oo_moon', 'oo', 'звук /uː/ — moon'), ('oo_book', 'oo', 'звук /ʊ/ — book'), ('ar', 'ar', 'звук /ɑː/ — car')],
   s3=[('короткая гласная', ['cat', 'dog', 'sun', 'pig']), ('волшебная e', ['cake', 'bike', 'home', 'cube']), ('двойной код', ['ship', 'tree', 'car', 'moon'])],
   mw=['fox', 'cake', 'chips', 'moon', 'tree', 'car'],
   lq=[('ship', ['chip', 'ship', 'sip']), ('cube', ['cub', 'cute', 'cube']), ('moon', ['moon', 'mood', 'noon']), ('park', ['pack', 'park', 'dark']), ('thin', ['tin', 'chin', 'thin'])],
   gch=[('The __sheep__ is in the park.', 'obj/sheep', ['ship', 'shop']), ('I like my __bike__.', 'obj/bike', ['bake', 'bit']), ('Look at the __moon__!', 'obj/moon', ['mood', 'man']),
        ('fish and __chips__', 'obj/chips', ['ships', 'chops']), ('The __car__ is green.', 'obj/car', ['cat', 'cart'])],
   dict=['fish', 'bike', 'tree', 'box', 'ship'],
   phr_img=[('a cute fox in a box', 'obj/fox'), ('fish and chips at the shop', 'obj/chips'), ('Meet at the park at noon!', 'sceny/u9_msg')],
   sq=[('Agent X is the teen in the …', 'green car', ['red bus', 'green car', 'big van']), ('Sam and Dan get a …', 'card', ['card', 'bike', 'cake']),
       ('The club is the …', 'Code Club', ['Chip Shop', 'Book Club', 'Code Club'])],
   readw=['tree', 'SHIP', 'cake', 'BOX', 'moon', 'CHIP', 'bike', 'VAN', 'park', 'FISH', 'home', 'BOOK'])

def homework10(n, d, c, HW, STORY):
    raise SystemExit('после урока 10 ДЗ нет (Анна 10.12.2026) — homework10 не собирается')
    HW.append(('flashcards', {'title': 'Повторяем двойные коды: две буквы — один звук. Нажми на карточку — услышишь звук.',
      'cards': [{'text': '', 'image': img('hw/hw_dg_' + f), 'audio': Z + f + '.mp3', 'translation': t} for f, _, t in c['cards']]}))
    HW.append(('sort', {'title': 'Прочитай слова вслух и разложи их: короткая гласная, волшебная e или двойной код.',
      'groups': [{'name': g} for g, _ in c['s3']], 'items': [{'text': w, 'group': k} for k, (_, ws) in enumerate(c['s3']) for w in ws]}))
    HW.append(('match', {'title': 'Прочитай слово и найди его картинку.',
      'pairs': [{'left': w, 'right': w, 'right_image': img(PIC[w])} for w in c['mw']]}))
    HW.append(('quiz', {'title': 'Послушай слово и выбери, как оно пишется.',
      'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(w), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in c['lq']]}))
    G = c['gch']
    HW.append(('gaps', {'title': 'Посмотри на картинку и выбери слово, которого не хватает.', 'mode': 'choice',
      'text': '\n'.join(t for t, _, _ in G), 'line_image': [img(p) for _, p, _ in G], 'choices': [ch for _, _, ch in G]}))
    HW.append(('exact_input', {'title': 'Послушай слово и напиши его.',
      'items': [{'prompt': '', 'audio': '', 'audio_tts': tts(w), 'accept': [w, w.capitalize()]} for w in c['dict']]}))
    HW.append(('order', {'title': 'Посмотри на картинку и собери фразу.',
      'items': [{'words': s_.split(' '), 'sentence': s_, 'image': img(im)} for s_, im in c['phr_img']]}))
    HW.append(('quiz', {'title': 'Прочитай историю и закончи строку.', 'material': STORY,
      'questions': [{'q': q, 'type': 'single', 'correct': [o.index(a)], 'options': [{'text': x} for x in o]} for q, a, o in c['sq']]}))

def homework89(n, d, c, HW, STORY):
    HW.append(('flashcards', {'title': 'Двойные коды: две буквы — один звук. Нажми на карточку — услышишь звук.',
      'cards': [{'text': '', 'image': img('hw/hw_dg_' + f), 'audio': Z + f + '.mp3', 'translation': t} for f, _, t in c['cards']]}))
    if n == 8:
        # ДЗ 8: карточки сочетаний · картинки по звуку sh / ch / th · какое сочетание слышишь · впиши сочетание по картинке ·
        # слово на слух · слова вслух · собери фразу по картинке · верно / неверно с историей
        items, groups = [], []
        for g, (dg, ws) in enumerate(c['sort']):
            groups.append({'name': dg, 'audio': Z + ('th_thin' if dg == 'th' else dg) + '.mp3'})
            items += [{'text': '', 'image': img(PIC[w]), 'group': g} for w in ws]
        HW.append(('sort', {'title': 'Скажи, что на картинке. Какой звук в слове: sh, ch или th? Разложи картинки. Нажми 🔊 у столбика — услышишь звук.',
          'groups': groups, 'items': items}))
        HW.append(('quiz', {'title': 'Послушай слово. Какой двойной код ты слышишь?',
          'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(w), 'correct': [['sh', 'ch', 'th'].index(a)], 'options': [{'text': x} for x in ('sh', 'ch', 'th')]} for w, a in c['hq']]}))
        G = c['gdg']
        HW.append(('gaps', {'title': 'Посмотри на картинку и выбери, какого двойного кода не хватает.', 'mode': 'choice',
          'text': '\n'.join(t for t, _, _ in G), 'line_image': [img(p) for _, p, _ in G], 'choices': [ch for _, _, ch in G]}))
        HW.append(('exact_input', {'title': 'Послушай слово и напиши его.',
          'items': [{'prompt': '', 'audio': '', 'audio_tts': tts(w), 'accept': [w, w.capitalize()]} for w in c['dict']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        HW.append(('order', {'title': 'Посмотри на картинку и собери фразу.',
          'items': [{'words': s_.split(' '), 'sentence': s_, 'image': img(im)} for s_, im in c['phr_img']]}))
        HW.append(('truefalse', {'title': 'Прочитай историю и ответь: верно или неверно?', 'material': STORY,
          'statements': [{'text': q, 'correct': bool(y)} for q, y in d['tf']]}))
    else:
        # ДЗ 9: карточки сочетаний · слово ↔ картинка · oo как в moon или как в book · картинка → слово ·
        # впиши сочетание по картинке · слова вслух · строки истории по порядку · вопросы по истории
        HW.append(('match', {'title': 'Прочитай слово и найди его картинку.',
          'pairs': [{'left': w, 'right': w, 'right_image': img(PIC[w])} for w in c['mw']]}))
        a_, b_ = c['oo']
        HW.append(('sort', {'title': 'Прочитай слова вслух. oo звучит длинно, как в moon, или коротко, как в book? Разложи. Нажми 🔊 у столбика — услышишь звук.',
          'groups': [{'name': 'oo — moon', 'audio': Z + 'oo_moon.mp3'}, {'name': 'oo — book', 'audio': Z + 'oo_book.mp3'}],
          'items': [{'text': w, 'group': 0} for w in a_] + [{'text': w, 'group': 1} for w in b_]}))
        HW.append(('quiz', {'title': 'Посмотри на картинку и выбери слово.',
          'questions': [{'q': '', 'type': 'single', 'image': img(PIC[w]), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in c['pq']]}))
        HW.append(('gaps', {'title': 'Посмотри на картинку и впиши двойной код: ee, oo или ar.', 'mode': 'type',
          'text': '\n'.join(t for t, _ in c['gt']), 'line_image': [img(p) for _, p in c['gt']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        HW.append(('sequence', {'title': 'Строки истории перепутались. Прочитай и расставь их по порядку.',
          'items': [{'text': s_} for s_ in d['story']]}))
        HW.append(('quiz', {'title': 'Прочитай историю и закончи строку.', 'material': STORY,
          'questions': [{'q': q, 'type': 'single', 'correct': [o.index(a)], 'options': [{'text': x} for x in o]} for q, a, o in c['sq']]}))

def story_html(n, d):
    body = '<br>'.join(d['story'])
    return (f'<p><img src="{img("sceny/u10_final" if n == 10 else "sceny/u%d_story" % n)}" alt="" style="height:auto;max-width:100%;border-radius:12px"></p>'
            f'<p style="font-size:1.25em;line-height:1.6">{body}</p>')

def homework67(n, d, c, HW, STORY):
    if n == 6:
        # ДЗ 6: гласные — имена · кусочки алфавита по порядку · слово по буквам на слух · гласная или согласная ·
        # впиши гласную по картинке · слова вслух · продиктуй своё имя · верно / неверно с историей
        HW.append(('flashcards', {'title': 'Гласные — пять букв с именами. Нажми на карточку — услышишь имя буквы.',
          'cards': [{'text': '', 'image': img(('u3t/' if l in 'eu' else 'hw/') + 'hw_letter_' + l + ('' if l in 'eu' else '_v2')), 'audio': '', 'audio_tts': tts(l.upper()), 'translation': 'гласная ' + l + ', имя: ' + NAME[l]} for l in 'aeiou']}))
        HW.append(('order', {'title': 'Расставь буквы по алфавиту.',
          'items': [{'words': x.split(), 'sentence': x} for x in c['abc']]}))  # порядок фишек перемешивает платформа
        HW.append(('quiz', {'title': 'Послушай, как слово диктуют по буквам, и выбери это слово.',
          'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(sp), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for sp, w, o in c['sq']]}))
        vw, cs = c['vs']
        HW.append(('sort', {'title': 'Разложи буквы: гласные и согласные.',
          'groups': [{'name': 'гласные'}, {'name': 'согласные'}],
          'items': [{'text': x, 'group': 0} for x in vw] + [{'text': x, 'group': 1} for x in cs]}))
        HW.append(('gaps', {'title': 'Посмотри на картинку и впиши пропущенную гласную.', 'mode': 'type',
          'text': '\n'.join(t for t, _ in c['gv']), 'line_image': [img(p) for _, p in c['gv']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        HW.append(('speaking', {'title': 'Продиктуй по буквам своё имя, как Сэм и Дэн, и запиши себя 🎤',
          'html': '<p style="font-size:1.3em;line-height:1.6">Sam: S-A-M.<br>Dan: D-A-N.<br>And you?</p>',
          'sample': '', 'sample_tts': tts('Sam: S, A, M.'), 'needs_review': True}))
        HW.append(('truefalse', {'title': 'Прочитай историю и ответь: верно или неверно?', 'material': STORY,
          'statements': [{'text': q, 'correct': bool(y)} for q, y in d['tf']]}))
    else:
        # ДЗ 7: карточки «волшебной e» · слово ↔ картинка · короткий звук или волшебная e · картинка → слово ·
        # напиши слово по картинке · слова вслух · выбери слово во фразе · закончи строку истории
        HW.append(('flashcards', {'title': 'Волшебная e: она молчит, а гласная говорит своё имя. Нажми на карточку — услышишь слово.',
          'cards': [{'text': '', 'image': img('hw/hw_magic_' + v), 'audio': '', 'audio_tts': tts(w), 'translation': t} for v, w, t in c['cards']]}))
        HW.append(('match', {'title': 'Прочитай слово и соедини его с картинкой.',
          'pairs': [{'left': w, 'right': w, 'right_image': img(PIC[w])} for w in c['mw']]}))
        short, long_ = c['ss']
        HW.append(('sort', {'title': 'Прочитай слова вслух. Гласная звучит коротко или говорит своё имя? Разложи по группам.',
          'groups': [{'name': 'короткий звук'}, {'name': 'волшебная e'}],
          'items': [{'text': w, 'group': 0} for w in short] + [{'text': w, 'group': 1} for w in long_]}))
        HW.append(('quiz', {'title': 'Посмотри на картинку и выбери слово.',
          'questions': [{'q': '', 'type': 'single', 'image': img(PIC[w]), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in c['pq']]}))
        HW.append(('exact_input', {'title': 'Посмотри на картинку и напиши слово.',
          'items': [{'prompt': '', 'image': img(PIC[w]), 'accept': [w, w.capitalize()]} for w in c['ei']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        G = c['gch']
        HW.append(('gaps', {'title': 'Прочитай фразу и выбери слово, которое подходит.', 'mode': 'choice',
          'text': '\n'.join(t for t, _ in G), 'choices': [ch for _, ch in G]}))
        HW.append(('quiz', {'title': 'Прочитай историю и закончи строку.', 'material': STORY,
          'questions': [{'q': q, 'type': 'single', 'correct': [o.index(a)], 'options': [{'text': x} for x in o]} for q, a, o in c['sq']]}))

NAME = {'a': 'эй', 'e': 'и', 'i': 'ай', 'o': 'оу', 'u': 'ю'}

def homework(n):
    d, c = L[n], C[n]; new = d['new'].split(); HW = []; STORY = story_html(n, d)
    h = c['hello']
    HW.append(('text', {'html': f'<p><img src="{img(h[0])}" alt="" style="height:auto;max-width:160px;float:right;margin:0 0 8px 12px"><b>{h[1]}</b></p><p>{h[2]}</p>'}))
    key = lambda l: 'q' if l == 'qu' else l
    if n == 10: homework10(n, d, c, HW, STORY)
    elif n >= 8: homework89(n, d, c, HW, STORY)
    elif n >= 6: homework67(n, d, c, HW, STORY)
    else: HW.append(('flashcards', {'title': 'Новые буквы — большая и маленькая. Нажми на карточку — услышишь звук буквы.',
      'cards': [{'text': '', 'image': img('hw/hw_letter_' + key(l) + '_v2'), 'audio': Z + l + '.mp3', 'translation': f'звук /{SND[l]}/'} for l in new]}))
    if n >= 6: pass
    elif n == 4:
        # ДЗ 4: слова-опоры · картинки по первому звуку · слово → картинка · диктант на слух · фразы с выбором слова
        HW.append(('flashcards', {'title': 'Слова на новые буквы. Нажми на карточку — услышишь слово и увидишь перевод.',
          'cards': [{'text': '', 'image': img('hw/hw_word_' + l), 'audio': '', 'audio_tts': tts(w), 'translation': RU[w]} for l, w, _ in d['anchors']]}))
        items, groups = [], []
        for g, (l, ws) in enumerate(c['sort']):
            groups.append({'name': l, 'audio': Z + l + '.mp3'})
            items += [{'text': '', 'image': img(PIC[w]), 'group': g} for w in ws]
        HW.append(('sort', {'title': 'Скажи, что на картинке, и разложи картинки по первому звуку. Нажми 🔊 у столбика — услышишь звук.',
          'groups': groups, 'items': items}))
        HW.append(('quiz', {'title': 'Прочитай слово и выбери картинку.',
          'questions': [{'q': w, 'type': 'single', 'correct': [o.index(w)], 'options': [{'text': '', 'image': img(PIC[x])} for x in o]} for w, o in c['pq']]}))
        HW.append(('exact_input', {'title': 'Послушай слово и напиши его.',
          'items': [{'prompt': '', 'audio': '', 'audio_tts': tts(w), 'accept': [w, w.capitalize()]} for w in c['dict']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        G = c['gch']
        HW.append(('gaps', {'title': 'Прочитай фразу и выбери слово, которое подходит.', 'mode': 'choice',
          'text': '\n'.join(t for t, _ in G), 'choices': [ch for _, ch in G]}))
        HW.append(('truefalse', {'title': 'Прочитай историю и ответь: верно или неверно?', 'material': STORY,
          'statements': [{'text': q, 'correct': bool(y)} for q, y in d['tf']]}))
    else:
        # ДЗ 5: буква ↔ картинка · настоящее или выдуманное · послушай, выбери слово · впиши слово по картинке · собери фразу · строки истории по порядку
        HW.append(('match', {'title': 'Соедини букву с картинкой: в каком слове есть эта буква?',
          'pairs': [{'left': l, 'right': w, 'right_image': img(PIC[w])} for l, w in c['lm']]}))
        real, fake = c['rf']
        HW.append(('sort', {'title': 'Прочитай слова вслух. Это настоящее слово или выдуманное? Разложи по группам.',
          'groups': [{'name': '✅ настоящее'}, {'name': '❌ выдуманное'}],
          'items': [{'text': w, 'group': 0} for w in real] + [{'text': w, 'group': 1} for w in fake]}))
        HW.append(('quiz', {'title': 'Послушай слово и выбери, как оно пишется.',
          'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(w), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in c['lq']]}))
        HW.append(('gaps', {'title': 'Посмотри на картинку и впиши пропущенное слово.', 'mode': 'type',
          'text': '\n'.join(t for t, _ in c['gtype']), 'line_image': [img(p) for _, p in c['gtype']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        HW.append(('order', {'title': 'Посмотри на картинку и собери фразу.',
          'items': [{'words': s.split(' '), 'sentence': s, 'image': img(im)} for s, im in c['phr_img']]}))
        HW.append(('sequence', {'title': 'Строки истории перепутались. Прочитай и расставь их по порядку.',
          'items': [{'text': s} for s in d['story']]}))
    HW.append(('speaking', {'title': 'Прочитай историю вслух и запиши себя 🎤', 'html': STORY, 'sample': '',
      'sample_tts': tts(' '.join(d['story'])), 'needs_review': True}))
    chant = d['chant'].replace(' / ', '\n')
    HW.append(('speaking', {'title': 'Прочитай вслух скороговорку и запиши себя 🎤',
      'html': '<p style="font-size:1.3em;line-height:1.6">' + chant.replace('\n', '<br>') + '</p>',
      'sample': '', 'sample_tts': tts(chant.replace('\n', ' ')), 'needs_review': True}))
    HW.append(('text', {'html': f'<p><img src="{img(c["bye"][0])}" alt="" style="height:auto;max-width:140px;float:right;margin:0 0 8px 12px"><b>Миссия выполнена!</b></p><p>{c["bye"][1]}</p>'}))
    check(n, HW)
    return HW

def check(n, HW):
    words = []
    for t, p in HW:
        js = json.dumps(p, ensure_ascii=False)
        if 'title' in p: assert re.search('[А-Яа-я]', p['title']), p['title']  # инструкция по-русски
        if t == 'quiz':
            for q in p['questions']:
                assert 0 <= q['correct'][0] < len(q['options'])
                keys = [o['text'] or o.get('image') for o in q['options']]; assert len(set(keys)) == len(keys), q
                words += [o['text'] for o in q['options']] + [q['q']]
            if any(q.get('image') for q in p['questions']): assert all(q.get('image') for q in p['questions'])
        if t == 'order':
            assert 'audio' not in js  # звук в «Составь предложение» — только в SM0
            for it in p['items']: assert ' '.join(it['words']) == it['sentence']; words.append(it['sentence'])
            assert len({bool(it.get('image')) for it in p['items']}) == 1
        if t == 'gaps':
            k = len(re.findall(r'__[^_]+__', p['text'])); assert k == len(p['text'].split('\n')), p
            if p['mode'] == 'choice':
                assert len(p['choices']) == k
                for ch, a in zip(p['choices'], re.findall(r'__([^_]+)__', p['text'])): assert a not in ch; words += ch
            for key in ('line_image', 'line_audio_tts'):
                if key in p: assert len(p[key]) == k
            words.append(p['text'].replace('_', ' '))
        if t == 'exact_input': words += [it['accept'][0] for it in p['items']]
        if t == 'sequence': words += [x['text'] for x in p['items']]
        if t == 'truefalse': words += [x['text'] for x in p['statements']]
        if t == 'match':
            assert len({x['right'] for x in p['pairs']}) == len(p['pairs'])
        if t == 'sort' and p['items'][0]['text']: words += [x['text'] for x in p['items'] if x['group'] == 0]
    # точка в конце каждой разметки озвучки (Анна 11.11.2026) и британский голос
    for m in re.finditer(r'"text": "([^"]*)", "voice": "([^"]*)"', json.dumps(HW, ensure_ascii=False)):
        assert m.group(1).endswith(('.', '!', '?')) and m.group(2) == V, m.group(0)
    # ссылки на картинки — на существующие файлы
    for u in re.findall(r'site/media/reading10/([a-z0-9_/]+\.webp)', json.dumps(HW)):
        assert os.path.exists(os.path.join(HERE, '../../../media/reading10', u)), u
    d = L[n]
    texts = ' '.join(words + d['story'] + C[n]['readw'] + [d['chant']])
    for w in re.findall(r'[A-Za-z]+', texts):
        lw = w.lower()
        if lw in TRICKY[n] or lw in ('sam', 'dan'): continue
        assert set(lw) <= LEARNED[n], (n, w)

# ---------- план ----------
TRAIN_ROWS = {
 'Hear it': lambda d: ('Hear it', '1,5', f'Фонематический слух: есть ли в слове звук {d["hear"][0]}.', f'"Say the word. Do you hear {d["hear"][0]}?"', '"Hat — yes! Cat — no!"',
     'На экране шесть картинок. Ученик называет предмет и нажимает на те, где слышит звук; верная — зелёная галочка, неверная — красный крестик и гаснет. Картинки озвучиваются по нажатию. Механика урока 1 была «✔ / ✘ под каждым словом» — здесь сами картинки.'),
 'Word building': lambda d: ('Word building', '2', 'Прочитать слово по шифру и собрать его из букв-магнитов.', '"Read the code. Make the word."', '"b-u-s… bus!"',
     'Слово показано значками шифра без букв — ученик расшифровывает его по ключу внизу и собирает из магнитов (два магнита лишние). Ошибся — нажать на последнюю букву в слове. Собрал — значки открываются и появляется картинка.'),
 'Sound sort': lambda d: ('Sound sort', '2', 'Сортировка по первому звуку: /b/ или /d/.', '"Read. b or d?"', '"Bed — b!"',
     'Самая частая путаница — b и d. Ученик выбирает слово и нажимает на колонку; 🔊 у колонки — звук. «👁 Show one» (или Next) ставит следующее слово само. Подсказка: «b — сначала палочка, потом животик».'),
 'Sentence builder': lambda d: ('Sentence builder', '2', 'Собрать фразу из слов-карточек.', '"Make the sentence."', '"A big red bus."', 'Картинка подсказывает смысл. Ошибся — нажать на последнее слово. «👁 Answer» — показать ответ.'),
 'Odd one out': lambda d: ('Odd one out', '1,5', 'Лишнее слово: начинается с другого звука.', '"Read. Which one starts with a different sound?"', '"Web! /w/, not /v/."',
     'В уроке 2 лишнее искали по гласной, здесь — по первому звуку. Ученик читает всю строку вслух и только потом выбирает. Особенно v и w: v — зубы на губе, w — губы трубочкой.'),
 'Word chain': lambda d: ('Word chain', '2', 'Цепочка слов: меняется одна буква.', '"Tap the pink letter. Read the new word!"', '"zip — zap — tap…"',
     'Буква, которая сейчас поменяется, мигает розовым. Нажатие — она переворачивается со звуком, и звучит новое слово. Ученик читает слово до нажатия и после.'),
 'Sentence fixer': lambda d: ('Sentence fixer', '2', 'Найти два слова не на своих местах и поменять их.', '"Two words are mixed up. Fix it!"', '"Zip up the box."',
     'Ученик нажимает на два слова — они меняются местами. Предложение без заглавной буквы и точки, чтобы они не подсказывали. «👁 Answer» — показать ответ.'),
 'Bingo': lambda d: ('Bingo', '2', 'Расшифровать слово и найти его в сетке 3×3.', '"Read the code. Find it. Bingo!"', '"Fox! Bingo!"',
     '«🔐 New code» показывает слово значками шифра — ученик расшифровывает и находит его в сетке. Не нашёл — следующее нажатие подсветит слово само. В уроке 1 бинго было на слух, здесь — по шифру.'),
}
BLEND = {4: ('Слияние звуков в слово — «лифт».', '"Lift the letters. Say the sounds. Read!"',
             'Механика урока 4 — «лифт»: буквы стоят внизу, серые; каждое нажатие ⬆ Lift поднимает следующую букву в строку со звуком, после последней — 🔊 Read!: звучит слово и появляется картинка. Приём тот же (см. «Приёмы»).'),
         5: ('Слияние звуков в слово — «кодовый замок».', '"Crack the lock. Say the sounds. Read!"',
             'Механика урока 5 — «кодовый замок»: в окошках «?»; каждое нажатие 🔢 Click открывает следующую букву со звуком, после последней — 🔓 Open!: замок открывается и звучит слово. qu — одно окошко, один звук /kw/. Картинок нет: читаем по звукам.')}
BLEND[6] = ('Слияние: имя буквы → звук → слово — «поезд».', '"Name the letters. Now the sounds. Read!"',
            'Механика урока 6 — «поезд по именам»: 🗣 Name открывает вагоны по одному, буква звучит именем (J); потом 🔊 Sound — те же буквы звучат звуками (/dʒ/); 🚂 Read! — слово. Так ученик видит: имя для алфавита и диктовки, звук — для чтения.', '"J, E, T… /dʒ/-/e/-/t/… jet!"')
BLEND[7] = ('Слияние + волшебная e — «плитки».', '"Read it. Add e. Read again!"',
            'Механика урока 7 — «плитки»: ▶ Tap открывает звуки короткого слова, 🔊 Read — читаем (tap), ✨ + e — выезжает плитка e, гласная краснеет и звучит именем, e гаснет; 🔊 Read — новое слово (tape). Пары: tap–tape, pin–pine, hop–hope, cub–cube, kit–kite, not–note, can–cane, cut–cute.', '"t-a-p… tap! + e… tape!"')
XDESC = {'Code breaker': 'Code breaker — слово в шифре, ученик набирает его на клавиатуре на время',
         'Secret word': 'Secret word — слово целиком в шифре, ученик открывает значки по одному (звучит имя буквы) и читает',
         'Missing letter': 'Missing letter — какой гласной не хватает (f_x, j_m…), подсказка — картинка',
         'Word chain': 'Word chain — меняется одна буква: bike → like → lime → time…',
         'Rhyme pairs': 'Find the rhymes — пары рифм (hat — bat, fun — bun…)',
         'Bingo': 'Bingo — учитель или 🔊 называет слово, ученик находит его в сетке',
         'Memory': 'Memory — пары «слово ↔ картинка» (van, box, zip, web)',
         'Spot the mistake': 'Spot the mistake — под картинкой слово с одной неверной буквой, нажать на неё (vun → van)',
         'Word search': 'Word search — найти 5 слов в сетке букв'}
PREV = {4: ('урока 3', 'said, are, you', 'cat, RED, sun, CUP…'), 5: ('урока 4', 'is, he, she, to', 'hat, BUS, fun, LEG…')}
TIP = {4: 'Каждую букву даём парой: большая и маленькая, звук один. h — просто выдох, без хрипа («х» не нужен); f — верхние зубы на нижней губе; l — язык за верхними зубами; j — /dʒ/, как «дж», одним звуком; b — губы вместе, без «э».',
       5: 'Каждую букву даём парой: большая и маленькая, звук один. v — верхние зубы на губе, голос; w — губы трубочкой, «уа»; x — два звука /ks/; y — /j/, как «й»; z — звонкое «з»; qu — всегда вместе, /kw/: «кв».'}
GOAL = {4: 'называет звуки h b f l j, читает слова из двадцати пройденных букв (hat, bus, jam), не путает b и d, пишет слова на слух, читает историю из семи строк.',
        5: 'называет звуки v w x y z qu, читает слова на все буквы алфавита (van, box, quiz), пишет их на слух, читает историю из шести строк.'}

# Уроки 6–7: экраны, которых нет в TRAIN_ROWS, — (этап, минуты, что делаем, teacher, student, примечание, сколько экранов)
ROW67 = {
 (6, 'Name and sound'): ('Name and sound ×3', '3', 'Мастер-ключ: у каждой буквы имя и звук. Три экрана: a–i, j–r, s–z.', '"This is A. Its name is A. Its sound is /æ/."', '"A — /æ/. B — /b/…"',
     'Новых звуков нет — урок про имена букв. Ученик нажимает 🗣 — звучит имя, 🔊 — звук. Главная мысль по-русски: «у буквы два лица — имя (как в алфавите) и звук (как в слове)». На уроке 7 это станет правилом волшебной e. Имена звучат синтезом браузера.', 3),
 (6, 'ABC order'): ('ABC order', '1,5', 'Порядок букв: какая пропущена.', '"What letter is missing?"', '"D!"', 'Неверный вариант называет своё имя и краснеет; верный встаёт на место.', 1),
 (6, 'Vowels'): ('Vowels', '1', 'Пять гласных: a e i o u.', '"Find the five vowels!"', '"A, E, I, O, U!"', 'Ученик ищет гласные в алфавите; каждая звучит своим именем. Ошибка — краснеет. Гласные понадобятся на уроке 7.', 1),
 (6, 'Listen & choose'): ('Listen & choose', '1,5', 'Слово на слух — по именам букв.', '"Listen: B, E, D. Tap the word."', '"Bed!"', 'Механика урока 1 «под другим соусом»: слово не звучит целиком — 🔤 диктует его по буквам.', 1),
 (6, 'Copy'): ('Copy', '1', 'Сокращения: TV, PE, DJ — читаем именами букв.', '"Read it. Write it."', '"TV — tee-vee!"', 'Сокращения читаются именами букв — это и есть «имя». Нажатие на карточку — правильное чтение.', 1),
 (6, 'Word building'): ('Word building', '2', 'Собрать слово, которое продиктовали по буквам.', '"Listen to the spelling. Make the word."', '"J, E, T — jet!"', 'В уроке 4 слово давалось шифром, здесь 🔤 Spell диктует его по именам букв. Два магнита лишние. Ошибся — нажать на последнюю букву в слове.', 1),
 (6, 'Real or fake?'): ('Real or fake?', '1,5', 'Настоящее слово или выдуманное — слово приходит шифром.', '"Read the code. Real or fake?"', '"Jux — fake!"', 'В уроке 1 слово было написано буквами, здесь — значками шифра: ученик читает по ключу внизу. «👁 Answer» — открыть ответ.', 1),
 (6, 'Spell dictation'): ('Dictation', '3', 'Диктант по именам букв.', '"Listen: D, O, G. Write."', '"dog"', 'Учитель (или 🔤) диктует буквы именами, ученик пишет и читает слово. Check — сверка.', 1),
 (7, 'Magic e'): ('Magic e ×4', '4', 'Правило волшебной e на всех четырёх гласных.', '"Tap. Add e. Now a says its name: tape!"', '"Tap — tape!"',
     'Одно правило: «e в конце молчит, а гласная говорит своё имя — как в алфавите» (урок 6). Шаг 1 — 🔊 короткое слово; шаг 2 — ✨ Add e: появляется e, гласная краснеет и говорит имя, e гаснет, звучит новое слово. Пары: tap→tape, pin→pine, hop→hope, cub→cube.', 4),
 (7, 'Long or short'): ('Hear it', '1,5', 'Короткий звук или имя гласной — по картинке.', '"Say the word. Short sound or name?"', '"Cake — name! Dog — short!"', 'Картинка озвучивается по нажатию. Ученик сам называет предмет и решает. Слов на экране нет — только слух.', 1),
 (7, 'Sound sort'): ('Sound sort', '2', 'Сортировка по гласной: a_e, i_e, o_e, u_e.', '"Read. Which vowel says its name?"', '"Cake — a_e!"', 'Ученик выбирает слово и нажимает на колонку; 🗣 у колонки — имя гласной. «👁 Show one» (или Next) ставит слово само.', 1),
 (7, 'Odd one out'): ('Odd one out', '1,5', 'Лишнее слово: без волшебной e.', '"Read. Which one has no magic e?"', '"Cap! Cap — short a."', 'Ученик читает всю строку вслух и только потом выбирает. Пары cap/cake, pin/pine — главное отличие урока.', 1),
}
PREV.update({6: ('урока 5', 'was, my, go, no', 'van, WET, box, YES…'), 7: ('урока 6', 'was, my, go, no, said, are, you', 'jet, QUIZ, fox, YES…')})
GOAL.update({6: 'называет буквы алфавита по именам и по звукам, находит гласные a e i o u, диктует и пишет слово по буквам (S-A-M), читает сокращения TV, PE, DJ.',
             7: 'читает слова с волшебной e (tape, bike, home, cube), отличает короткий звук гласной от её имени (tap — tape), пишет такие слова на слух, читает have, one и историю из пяти строк.'})

# Уроки 8–9: экраны со своей механикой — та же форма, что ROW67
ROW67.update({
 (8, 'Double code'): ('Double code ×4', '4', 'Сочетания sh, ch, th: два знакомых значка склеиваются, звук один. У th два звука — thin /θ/ и this /ð/.', '"Two codes — one sound! s + h = sh: ship."', '"sh — ship! ch — chips! th — thumb, th — this."',
     'Новых значков нет: «двойной код» — два знакомых значка, склеенные вместе. Нажатие — значки съезжаются, звучит сочетание, справа слово-опора. По-русски: «sh — как «ш», ch — как «ч», th — язык между зубами: глухо в thin, звонко в this». В шифре дальше сочетание стоит двумя склеенными значками в рамке.', 4),
 (8, 'write'): ('Write it', '1,5', 'Письмо сочетаний sh, ch, th — знакомыми буквами, слитно.', '"Write s and h together: sh. Say /ʃ/."', '(пишет, говорит звук)', 'Прописи — те же буквы, что уже писали; пишем пару слитно и проговариваем один звук.', 1),
 (8, 'Listen & choose'): ('Listen & choose', '1,5', 'Слово на слух: варианты отличаются сочетанием (ship — sip — chip).', '"Listen. Tap the word."', '"Ship!"', 'Учитель или 🔊 говорит слово, ученик выбирает. Неверный вариант — красная вспышка; просите прочитать все три вслух и сравнить.', 1),
 (8, 'Word chain'): ('Word chain', '2', 'Цепочка слов: меняется одна буква, часто — внутри сочетания (shop → ship → chip, chin → thin).', '"Tap the pink letter. Read the new word!"', '"chin — chip — ship — shop…"', 'Розовая буква мигает; нажатие — она переворачивается, звучит новое слово. Обратите внимание: поменялась одна буква — поменялся весь звук сочетания (ch → sh).', 1),
 (8, 'Spot the mistake'): ('Spot the mistake', '1,5', 'Найти ошибку в сочетании: под картинкой слово с неверной буквой (thip → ship, fich → fish).', '"Look at the picture. Tap the wrong letter!"', '"Thip — no! Ship!"', 'Ошибка всегда в двойном коде. Часть ошибочных слов — настоящие слова (ships, bash), но не то, что на картинке: читаем и сверяем со смыслом.', 1),
 (8, 'Bingo'): ('Bingo', '2', 'Бинго по картинке: появляется картинка — найти её слово в сетке 3×3.', '"Look at the picture. Find the word. Bingo!"', '"Chips! Bingo!"', '«🖼 New picture» показывает картинку, ученик читает слова сетки и находит нужное. Не нашёл — следующая картинка откроет предыдущее слово.', 1),
 (9, 'Double code'): ('Double code ×4', '4', 'Сочетания ee, oo, ar. У oo два звука: длинный в moon /uː/ и короткий в book /ʊ/.', '"Two codes — one sound! e + e = ee: tree."', '"ee — tree! oo — moon, oo — book! ar — car!"',
     'Механика урока 8: значки съезжаются и склеиваются. По-русски: «ee — долгое «и», ar — долгое «а» (r не звучит), oo — долгое «у» в moon и короткое в book». Короткое oo встречается в немногих словах: book, look, good, cook, foot.', 4),
 (9, 'write'): ('Write it', '1,5', 'Письмо сочетаний ee, oo, ar.', '"Write e and e together: ee. Say /iː/."', '(пишет, говорит звук)', 'Пишем пару слитно и проговариваем один звук.', 1),
 (9, 'Sound sort'): ('Sound sort', '2', 'Сортировка по звуку: ee, oo (moon), oo (book), ar — четыре столбика с картинкой-опорой.', '"Read. Which sound? Sort the words."', '"Food — like moon! Good — like book!"', 'В каждом столбике картинка-опора и 🔊 звука. Самое трудное — два столбика oo: ученик читает слово вслух и сравнивает с moon и book. «👁 Show one» раскладывает следующее слово.', 1),
 (9, 'Word building'): ('Word building', '2', 'Собрать слово по картинке; двойной код — один магнит.', '"Look. Make the word."', '"t-r-ee — tree!"', 'Сочетание лежит одним магнитом (ee, oo, ar) — ячеек столько, сколько звуков, а не букв. Это и есть главная мысль урока.', 1),
 (9, 'Sentence builder'): ('Sentence builder', '2', 'Карточки фразы пришли шифром: расшифровать каждую и сложить фразу.', '"Read the code. Make the sentence."', '"Look at the moon!"', 'Слова на карточках — значками шифра, сочетания склеены в рамке. Ученик читает карточку по ключу и ставит её на место; в строке ответа слово появляется буквами. Картинка подсказывает смысл.', 1),
 (9, 'Speed run'): ('Speed run 🚀', '1,5', 'Беглость: 12 слов с ee, oo, ar на время — ракета взлетает.', '"Read and tap each word. Go!"', '"tree, moon, car, book…"', 'Ученик читает вслух и нажимает слова по порядку — ракета поднимается. Рекорд сохраняется; ↺ Again — отдельной кнопкой ниже, чтобы не нажать её случайно.', 1),
})
BLEND[8] = ('Слияние со сочетанием — «магнит».', '"Tap. Two letters stick — one sound. Read!"',
            'Механика урока 8 — «магнит»: буквы стоят плитками; 🧲 Tap открывает звуки по одному, а две буквы сочетания при нажатии слипаются в одну красную плитку и звучат одним звуком. Потом 🔊 Read — слово целиком.', '"sh-i-p… ship!"')
BLEND[9] = ('Слияние — «камни через ручей».', '"Hop on the stones. Say the sounds. Read!"',
            'Механика урока 9 — «камни»: агент прыгает с камня на камень, каждый камень — один звук, сочетание — один камень (t-r-ee). В конце — остров: читаем слово целиком.', '"t-r-ee… tree!"')
XDESC.update({'Real or fake?': 'Real or fake? — восемь слов сразу: настоящее или «инопланетное» (shap, thop, chos)'})
PREV.update({8: ('урока 7', 'have, one', 'tape, BIKE, home, CUBE…'), 9: ('урока 8', 'do, some, come', 'ship, CHIP, fish, THIN…')})
GOAL.update({8: 'читает сочетания sh, ch, th (два звука th) в словах (ship, chips, thin, this), отличает их на слух (ship — sip — chip), пишет слова с ними на слух, читает do, some, come и историю из шести строк.',
             9: 'читает сочетания ee, oo (moon и book), ar в словах (tree, moon, book, car), раскладывает слова по звуку, собирает слово по звукам, пишет на слух, читает your, who и историю из шести строк.'})

# Урок 10: финал — повторение по миссиям, Агент X лицом, сертификат
ROW67.update({
 (10, 'Code review'): ('Code review', '2', 'Весь шифр по миссиям: 8 карточек — буквы уроков 1–5, волшебная e, sh ch th, ee oo ar.', '"Tap a mission. Say the sounds!"', '"/s/, /æ/, /t/, /p/, /ɪ/!"',
     'Ученик сначала называет звуки сам, потом нажимает на карточку — под значками появляются буквы и звучат их звуки (у волшебной e — имена гласных). Ошибся — вернуть к уроку этой миссии в ДЗ.', 1),
 (10, 'Real or fake?'): ('Real or fake?', '1,5', 'Настоящее слово или выдуманное — слово приходит шифром.', '"Read the code. Real or fake?"', '"Chup — fake!"', 'Слова на весь курс: ship, cake, park, kite — настоящие; chup, moop, thab, zeep — выдуманные. Ученик читает вслух и только потом решает.', 1),
 (10, 'Word ladder'): ('Word ladder', '2', 'Лестница слов: меняется один значок (двойной код — один значок), hat → hate — добавляется волшебная e.', '"Tap the pink code. Read the new word!"', '"cat — hat — hate — gate…"',
     'Слева растёт лестница из прочитанных слов. Значок, который сейчас поменяется, мигает розовым; нажатие — новый значок со звуком, потом звучит слово. same → shame: s становится sh — один значок. hat → hate: справа появляется «+», нажатие ставит e — она молчит, а a говорит своё имя.', 1),
 (10, 'Word building'): ('Word building', '2', 'Собрать слово по картинке; двойной код — один магнит.', '"Look. Make the word."', '"sh-ee-p — sheep!"', 'Механика урока 9: sheep, cake, fox, chips. Лишние магниты — сочетания и буквы, которых в слове нет.', 1),
 (10, 'Read'): ('Tricky words', '1', 'Все 21 слово-исключение курса и три фразы с ними.', '"Read the tricky words. Now read the sentences."', '"Who are you? Come to the club! You did it!"', 'Нажатие на слово — оно звучит. Фразы — из финальной истории.', 1),
 (10, 'Sentence builder'): ('Sentence builder', '2', 'Карточки фразы пришли шифром: расшифровать каждую и сложить фразу.', '"Read the code. Make the sentence."', '"Fish and chips at the shop."', 'Механика урока 9. Фразы на весь курс: a cute fox in a box (волшебная e), fish and chips at the shop (sh, ch), Meet at the park at noon! (ee, ar, oo).', 1),
})
BLEND[10] = ('Слияние — «штамп».', '"Stamp the sounds. Blend. Read!"',
             'Механика урока 10 — «штамп»: каждое нажатие 🔴 Stamp ставит красную печать — один звук, двойной код — одна печать. У слова с волшебной e буква e серая с самого начала: она молчит, а гласная звучит своим именем (b-i-k → bike). Слова на весь курс: sat, dog, cup, bus, fox, bike, ship, tree.', '"s-a-t… sat! b-I-k… bike!"')
PREV[10] = ('урока 9', 'your, who', 'tree, SHIP, cake, BOX…')
GOAL[10] = 'читает слова на весь шифр — буквы от a до z, волшебную e, сочетания sh, ch, th, ee, oo, ar; читает все 21 слово-исключение; пишет слова на слух; читает финальную историю сам и отвечает на вопросы; получает сертификат дешифровщика.'

def plan(n):
    d, m = L[n], S.META[n]; T = m['title']; new = d['new']
    # Уроки 6–10: все буквы уже известны, на экране сообщение целиком в шифре (вычитка 25.12.2026)
    M1 = (('1 · Mission', '1', 'Мотивация: новое сообщение, часть значков ещё не знаем.', '"A new message! Look — some code is new."', '"We can\'t read it!"',
           'Сюжет по-русски: ' + d['plot'] + ' Старые буквы в сообщении уже вписаны, новые — серые. Прочитаем в конце урока.') if n < 6 else
          ('1 · Mission', '1', 'Мотивация: новое сообщение — целиком в шифре.', '"A new message! It is all in code. Can you crack it?"', '"Yes!" / "Not yet!"',
           ('Сюжет по-русски: ' + d['plot'] if n < 10 else 'Сюжет по-русски: сообщение из зелёной машины, разгадка совсем близко. Кто такой Агент X, пока не говорите — это экран 15.')
           + ' Сообщение показано одними значками' + (', двойные коды — в рамке' if n in (8, 9) else '') + '. Прочитаем его в конце урока.'))
    ST = [M1,
          ('2 · Agent check', '1,5', 'Минутная проверка: ученик называет звуки всех значков в ключе.', '"Say the sounds! Go!"', '/s/, /æ/, /t/…',
           'Нажатие — зелёная рамка и звук. Ошибся — нажмите ещё раз: рамка станет красной. Красные — повторить в уроке и отметить для себя.'),
          ('3 · Tricky words', '0,5', 'Повтор слов-исключений.', '"Read the tricky words."', '"' + ', '.join(d['tricky_old']) + '"', 'Читаются целиком, по звукам не разбираем.'),
          ('4 · Chant', '0,5', f'Скороговорка {PREV[n][0]}.', '"Read slowly… now fast!"', '"' + d['chant_old'].replace(' / ', ' ') + '"', f'Строки 3–4 скороговорки {PREV[n][0]}. Ученик читает сам: сначала медленно, потом быстро. Подсветки слов нет.'),
          ('+ Speed run', '+3', 'Беглость: 18 слов на время.', '"Read fast! Go!"', PREV[n][2], 'Рекорд сохраняется. Сравниваем только с собой. По финишу «↺ Again» — отдельная кнопка ниже карточки.'),
          ('5 · HW check', '1', 'Ошибки ДЗ.', '"Read this word. Sound by sound."', '"r-e-d — red."' if n == 4 else '"b-e-d — bed."', '1–2 слова из «Журнала ДЗ».')]
    k = 6
    if n >= 6: pass  # новых букв нет: вместо New code — экраны урока (ROW67)
    else:
     nl = len(new.split()); a0 = d['anchors'][0]
     ST.append((f'{k}–{k + nl - 1} · New code ×{nl}', '3', f'Новые звуки {", ".join(new.split())} — экран на букву.', f'"Tap to unlock! Big {a0[0].upper()}, small {a0[0]}. Sound {a0[2]}. {a0[1].capitalize()}. Say {a0[2]}."',
               f'"{a0[2]} {a0[2]} {a0[2]} — {a0[1]}."', TIP[n] + ' Слова-опоры: ' + ', '.join(w for _, w, _ in d['anchors']) + '. Значок попадает в ключ внизу.'))
     k += nl
    def s(name, mins, what, tl, sl, note=''):
        nonlocal k
        ST.append((f'{k} · {name}', mins, what, tl, sl, note)); k += 1
    for t in m['train']:
        if (n, t) in ROW67:
            r = ROW67[(n, t)]; nm_ = f'{k}–{k + r[6] - 1} · {r[0]}' if r[6] > 1 else f'{k} · {r[0]}'
            ST.append((nm_,) + r[1:6]); k += r[6]
            if t == 'Spell dictation': ST.append(('+ Dictation', '+2', 'Имена по буквам на слух.', '"S, A, M and D, A, N."', 'Sam and Dan', ''))
        elif t == 'write':
            s('Write it', '1,5', 'Письмо новых букв по прописям.', f'"Look. Start at 1. Follow the arrows. Write {new.split()[0]} — three times."', '(пишет, говорит звук)',
              'Ученик пишет и одновременно произносит звук.' + (' qu пишем вместе: q всегда с u.' if n == 5 else ''))
        elif t == 'tricky':
            s('Tricky words', '1', 'Новые слова-исключения.', '"These words are tricky. Remember them!"', '"' + ' · '.join(d['tricky']) + '"',
              {7: 'По-русски: «читаются не по правилам, запоминаем целиком». have — «хэв» (e молчит, но a не говорит имя — исключение!); one — «уан».',
               4: 'По-русски: «читаются не по правилам, запоминаем целиком». he, she — «хи», «ши»; is — «из»; to — «ту».',
               5: 'По-русски: «читаются не по правилам, запоминаем целиком». was — «уоз»; my — «май»; go, no — «гоу», «ноу».',
               8: 'По-русски: «читаются не по правилам, запоминаем целиком». do — «ду»; some, come — «сам», «кам»: o звучит как «а», e молчит, но это не волшебная e.',
               9: 'По-русски: «читаются не по правилам, запоминаем целиком». your — «йо»; who — «ху»: w не звучит.'}[n])
            s('Read', '0,5', 'Слова-исключения во фразе.', '"Read."', ' · '.join(d['read_tricky']))
        elif t == 'dict':
            s('Dictation', '3', 'Письмо на слух.', '"Listen and write."', ' · '.join(d['dict']), 'Приём «звуки на пальцах»: ученик говорит слово, отгибает палец на каждый звук, пишет по звуку. Check — сверка.')
            ST.append(('+ Dictation', '+2', 'Фраза на слух.', '"Listen and write."', d['dict_plus'], ''))
        elif t == 'Blending':
            b = BLEND[n]; w = d['blend'][0]
            s('Blending', '3', b[0], b[1], b[3] if len(b) > 3 else f'"{"-".join(w)}… {w}!"', b[2])
        else:
            s(*TRAIN_ROWS[t](d))
    s('Decode', '1', 'Расшифровка: старые буквы вписаны, новые открывает ученик.' if n < 6 else 'Расшифровка: ученик открывает значки по одному и читает.', '"Tap the new code. Read the message!"' if n < 6 else '"Tap the code. Read the message!"', f'"{d["message"]}"', 'Слова-исключения стоят в сообщении целиком.')
    if n == 10:
        s('Agent X', '1', 'Раскрытие: кто такой Агент X.', '"Who is Agent X? Tap!"', '"I am Agent X!"',
          'Впервые за курс Агент X показан лицом. До нажатия — тёмный силуэт со знаком «?», нажатие — силуэт оживает и звучит «I am Agent X!». По-русски: «Вспомните зелёную машину и книгу со знаком X — кто это был?»')
    s('Story', '2', 'Чтение текста.', '"Read the story."', f'(читает {len(d["story"])} {"строки" if len(d["story"]) < 5 else "строк"})',
      {4: 'Перед чтением по-русски: ребята прочитали подсказку и садятся в автобус — кто там сидит наверху?',
       5: 'Перед чтением по-русски: у Дэна сумка человека в шляпе, а у остановки фургон — что в нём?',
       6: 'Перед чтением по-русски: в коробке был список — весь алфавит. Сэм и Дэн диктуют свои имена по буквам.',
       7: 'Перед чтением по-русски: сообщение велит спрятать код в девять. Куда Сэм и Дэн его спрячут?',
       8: 'Перед чтением по-русски: код у сосны забрали, а новое сообщение зовёт в кафе «fish and chips». Кто там сидит?',
       10: 'Перед чтением по-русски: экран «Who is Agent X?» уже открыл её лицо — теперь читаем, что она сказала ребятам.',
       9: 'Перед чтением по-русски: встреча в парке в полдень, у зелёной машины. Кто в машине?'}[n])
    s('True or false?', '1', 'Понимание. История — слева на экране.', '"True or false?"', '"True!" / "False!"')
    s('Chant', '0,5', f'Скороговорка урока {n}: строки 1–2.', '"Read slowly… now fast!"', '"' + ' '.join(d['chant'].split(' / ')[:2]) + '"',
      'Строки 3–4 прочитаем в начале следующего урока; целиком скороговорка — в ДЗ. Подсветки слов нет: ученик читает сам.' if n < 10 else 'В этой скороговорке всего две строки. Подсветки слов нет: ученик читает сам.')
    s('Now I can', '1', 'Итог (I CAN).', '"What can you do now?"', {6: '"I can spell: S-A-M!"', 7: '"I can read tape, bike, home!"', 8: '"I can read ship, chips, thin, this!"', 9: '"I can read tree, moon, book, car!"', 10: '"I can read all the code!"'}.get(n, f'"I can read {", ".join(new.split())}!"'), 'Ученик отмечает галочки; счётчик слов. По-русски: что получилось сегодня.')
    if n == 10:
        s('Certificate', '1', 'Сертификат дешифровщика.', '"Write your name. You are a decoder!"', '(пишет имя)',
          'Ученик вписывает имя прямо в сертификат на экране и нажимает «⬇ Save the certificate» — сохранится картинка (PNG) с его именем, Агентом X и печатью DECODED. Если кнопка не сработала, на экране появится «Take a screenshot» — сделайте снимок экрана и отправьте родителям.')
    if n != 10: s('Assign HW', '1', 'Выдать ДЗ.', '"Your homework: read aloud!"', '—', f'«Материалы» → «Задать ДЗ» → «Homework {n} · {T}». Скажите: в ДЗ много чтения вслух.')
    s('Finishing', '2', 'Обратная связь в обе стороны, оценка урока.', '"Well done, agent! How was the mission?"', '"Easy!" / "OK" / "Hard"',
      'Монетки — за что. Что получилось хорошо + над чем поработать. Звёзды. Зацепка: ' + {4: '«Что в сумке человека в шляпе?» — Mission 5.', 5: '«В коробке весь алфавит. Зачем?» — Mission 6.', 6: '«Гласные умеют говорить имена — кто их заставит?» — Mission 7.', 7: '«Кто придёт за кодом у сосны?» — Mission 8.', 8: '«Человек в шляпе убежал. Кто зовёт на встречу в парк?» — Mission 9.', 9: '«Кто девушка в машине и почему на её книге X?» — Mission 10.', 10: 'курс пройден: поздравьте ученика, сертификат он сохранил на экране «Certificate». Дальше — итоговый тест (Final Test в этом же юните).'}[n])
    td = 'style="border:1px solid #CFE6F4;padding:6px 8px;vertical-align:top"'
    th = 'style="background:#0A5C86;color:#fff;padding:7px 8px;text-align:left"'
    rows = ''.join(f'<tr><td {td}><b>{a}</b><br><span style="color:#6F6A8A">{b} мин</span></td><td {td}>{cc}</td><td {td}><i>{dd}</i></td><td {td}>{e}</td><td {td}>{f}</td></tr>' for a, b, cc, dd, e, f in ST)
    PRIEMY = ('<div style="background:#fff;border:1px solid #CFE6F4;border-radius:12px;padding:12px 16px;margin:10px 0">'
     '<b>Приёмы — одинаковые на всех уроках</b>'
     '<p style="margin:6px 0"><b>Слияние (blending).</b> Звуки не «рубим» по одному. Тянущиеся звуки (s, m, n, f, l, v, z, a, e…) тянем и сразу ведём к следующему: «ffu-u-n → fun». Короткие (b, d, g, j, t, p, k) не тянутся — соединяем с гласной: «bu… s → bus». Учитель показывает (I do) → вместе (We do) → ученик сам (You do).</p>'
     '<p style="margin:6px 0"><b>Ошибка.</b> Не называть слово за ученика. Показать на букву: <i>"What sound?"</i> → ученик называет → <i>"Blend again."</i> → читает слово заново. Ошибся в звуке дважды — отметить для «Agent check» следующего урока.</p>'
     '<p style="margin:6px 0"><b>Звуки.</b> Звук, а не имя буквы: «б», а не «би». Без призвука «э» на конце (не «бэ», а «б»).</p>'
     '<p style="margin:6px 0"><b>Экран ученика</b> — только короткие инструкции по-английски. Историю, задания и объяснения даёт учитель.</p></div>')
    XD = dict(XDESC, **({'Secret word': 'Secret word — слово в шифре, сочетания склеены; нажатие открывает значок со звуком, сочетание — целиком', 'Word search': 'Word search — найти 5 слов с sh, ch, th в сетке букв'} if n == 8 else {}),
              **({'Missing letter': 'Missing letter — какого двойного кода не хватает (tr__ → ee), подсказка — картинка'} if n == 9 else {}),
              **({'Spot the mistake': 'Spot the mistake — под картинкой слово с одной неверной буквой, нажать на неё (cike → cake, shep → ship)', 'Code breaker': 'Code breaker — слово на весь курс в шифре (sheep, chips, bike, moon, park, fox), ученик набирает его на клавиатуре на время', 'Bingo': 'Bingo — учитель или 🔊 называет слово, ученик находит его в сетке (ship, moon, cake, fox, tree…)'} if n == 10 else {}), **{'Rhyme pairs': 'Find the rhymes — пары рифм (' + ', '.join(a + ' — ' + b for a, b in m.get('rhyme', [['hat', 'bat'], ['fun', 'bun']])[:2]) + '…)',
                        'Memory': 'Memory — пары «слово ↔ картинка» (' + ', '.join(m.get('memory', [])) + ')'})
    xs = ' · '.join(XD[x] for x in m['extra'])
    old = ' '.join(S.META and ''.join(sorted(set(''.join(L[j]['new'].replace(' ', '') for j in L if j < n and j <= 5)) | set('ckeur'), key='satpinmdogckeurhbfljvwxyzq'.index)))
    hwdesc = {10: '<b>звуки</b> (карточки двойных кодов со звуком, разложи слова: короткая гласная, волшебная e или двойной код) → <b>слова</b> (слово ↔ картинка, послушай — выбери, как пишется, выбери слово во фразе, напиши слово на слух) → <b>фразы и текст</b> (собери фразу по картинке, закончи строку по истории, история вслух, скороговорка вслух).',
              4: '<b>буквы</b> (карточки со звуком, слова-опоры, разложи картинки по первому звуку) → <b>слова</b> (прочитай слово — выбери картинку, послушай — напиши слово, слова вслух) → <b>фразы и текст</b> (выбери слово для фразы, «верно / неверно» с историей слева, история вслух, скороговорка вслух).',
              6: '<b>буквы</b> (гласные с именами, кусочки алфавита по порядку, гласные и согласные) → <b>слова</b> (слово по буквам на слух, впиши гласную по картинке, слова вслух) → <b>фразы и текст</b> (продиктуй своё имя по буквам, «верно / неверно» с историей, история вслух, скороговорка вслух).',
              7: '<b>правило</b> (карточки волшебной e) → <b>слова</b> (слово ↔ картинка, короткий звук или волшебная e, картинка → слово, напиши слово по картинке, слова вслух) → <b>фразы и текст</b> (выбери слово для фразы, закончи строку истории, история вслух, скороговорка вслух).',
              8: '<b>звуки</b> (карточки двойных кодов со звуком, разложи картинки по звуку sh / ch / th, послушай — какой двойной код) → <b>слова</b> (выбери двойной код по картинке, послушай — напиши слово, слова вслух) → <b>фразы и текст</b> (собери фразу по картинке, «верно / неверно» с историей, история вслух, скороговорка вслух).',
              9: '<b>звуки</b> (карточки двойных кодов со звуком) → <b>слова</b> (слово ↔ картинка, oo как в moon или как в book, картинка → слово, впиши двойной код по картинке, слова вслух) → <b>фразы и текст</b> (строки истории по порядку, закончи строку истории, история вслух, скороговорка вслух).',
              5: '<b>буквы</b> (карточки со звуком, соедини букву с картинкой) → <b>слова</b> (настоящее или выдуманное, послушай — выбери, как пишется, впиши слово по картинке, слова вслух) → <b>фразы и текст</b> (собери фразу по картинке, строки истории по порядку, история вслух, скороговорка вслух).'}[n]
    PLAN = [
     ('embed', {'url': f'https://app.wowteach.ru/lessons/reading10/u{n}.html'}),
     ('text', {'html': '<div style="padding:16px 18px;background:#F2FAFE;border-radius:14px;border:2px solid #CFE6F4">'
       '<h3 style="margin:0 0 6px;color:#0A5C86">🔐 Как провести урок</h3>'
       '<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>. На экране ученика — только короткие инструкции по-английски: историю, задания и объяснения даёт учитель по этому плану.</p>'
       '<p style="margin:0 0 8px">Вверху справа выберите <b>30</b> или <b>40</b> минут — в режиме 40 появятся дополнительные экраны (розовые точки внизу). '
       '<b>⭐ Extra</b> — игры «If time», если осталось время: ' + ', '.join({'Rhyme pairs': 'Find the rhymes'}.get(x, x).rstrip('?') for x in m['extra']) + '. Листать можно стрелками на клавиатуре.</p>'
       '<p style="margin:0">Ученику к уроку нужны <b>тетрадь и ручка</b> — напомните заранее. Звуки букв играют по нажатию; слова можно произносить самому.</p></div>'}),
     ('text', {'html': f'<h3>План урока · Lesson {n} · {T}</h3>'
       '<div style="background:#fff;border:1px solid #CFE6F4;border-radius:12px;padding:12px 16px;margin:10px 0">'
       f'<b>Пройдено:</b> {old}{" · sh ch th" if n >= 9 else ""}{" · ee oo ar" if n >= 10 else ""}{" · волшебная e" if n >= 8 else ""} · {", ".join(d["tricky_old"])}. &nbsp; <b>Новое:</b> {new}{" · " + ", ".join(d["tricky"]) if [x for x in d["tricky"] if x.strip(" ·")] else ""}. &nbsp; '
       f'<b>Длительность:</b> 30 мин (40 — с экранами «+»). &nbsp; <b>История:</b> {d["plot"]} Сообщение: «{d["message"]}» &nbsp; <b>К концу урока ученик:</b> {GOAL[n]} &nbsp; <b>Материалы:</b> тетрадь и ручка у ученика.</div>'
       + PRIEMY +
       f'<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th {th}>Этап</th><th {th}>Что делаем</th><th {th}>Teacher\'s language</th><th {th}>Student\'s language</th><th {th}>Примечания</th></tr>{rows}</table>'
       f'<p style="margin-top:10px"><b>If time (⭐ Extra):</b> {xs}</p>'}),
     ('text', {'html': f'<h3>Домашнее задание</h3><p>Материал <b>«Homework {n} · {T}»</b> в этом же юните. От простого к сложному: {hwdesc}'
       ' Набор заданий у каждой домашки свой — домашки не повторяют друг друга. В ДЗ много чтения вслух. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'}
      if n != 10 else  # после урока 10 ДЗ нет (Анна 10.12.2026) — вместо блока ДЗ финал курса
      {'html': '<h3>Финал курса</h3><p>Урок 10 — последний: <b>домашнего задания после него нет</b>. Ученик забирает сертификат дешифровщика (экран «Certificate»). '
       'Итоговый тест курса — материал <b>«Final Test»</b> в этом же юните: «Материалы» → «Задать ДЗ» → «Final Test», если школа проводит тест.</p>'}),
    ]
    return PLAN, ST

def blk(var, rows):
    out = []
    for k, (t, p) in enumerate(rows):
        js = json.dumps(p, ensure_ascii=False); assert '$blk$' not in js
        out.append(f"  ({var}, '{t}', $blk${js}$blk$::jsonb, {k})")
    return ',\n'.join(out)

if __name__ == '__main__':
    NS = [int(x) for x in sys.argv[1:]] or [4, 5]
    parts = []; used = set()
    for n in NS:
        HW = homework(n) if n != 10 else None; PLAN, ST = plan(n); T = S.META[n]['title']  # урок 10 — без ДЗ (Анна 10.12.2026)
        if HW is not None: assert len(HW) - 2 == S.HW_TASKS[n], (n, len(HW) - 2)  # число заданий на экране «Your homework»
        used |= set(re.findall(r'site/media/reading10/([a-z0-9_/]+\.(?:webp|svg))', json.dumps([HW or [], PLAN])))
        print(f'урок {n}: заданий ДЗ {len(HW) - 2 if HW else 0}, этапов плана {len(ST)}')
        hwsel = (f"""  select id into v_hw from classroom_lessons where unit_id = v_unit and sort_order = {10 + n - 1} and kind = 'homework';
  if v_hw is null then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published) values (v_unit, 'Homework {n} · {T}', 'homework', {10 + n - 1}, false) returning id into v_hw;
  end if;
""" if HW is not None else '')
        parts.append(f"""  select id into v_plan from classroom_lessons where unit_id = v_unit and sort_order = {n - 1} and kind = 'lesson';
  if v_plan is null then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published) values (v_unit, 'Lesson {n} · {T}', 'lesson', {n - 1}, false) returning id into v_plan;
  end if;
{hwsel}  insert into classroom_blocks (lesson_id, type, payload, sort_order) values
{blk('v_plan', PLAN)}
  on conflict (lesson_id, sort_order) do update set type = excluded.type, payload = excluded.payload;""" + (f"""
  insert into classroom_blocks (lesson_id, type, payload, sort_order) values
{blk('v_hw', HW)}
  on conflict (lesson_id, sort_order) do update set type = excluded.type, payload = excluded.payload;""" if HW is not None else ''))
    name = 'u' + '_u'.join(map(str, NS))
    sql = (f"-- Reading Club 10+ · уроки {', '.join(map(str, NS))}: план (kind=lesson) и ДЗ (kind=homework). Черновики (is_published=false), без порога.\n"
           "-- Повторный запуск идемпотентен: уроки находятся по (юнит, sort_order, kind), блоки — on conflict (lesson_id, sort_order).\n"
           "do $$\ndeclare v_unit uuid := '20fab441-430d-432f-b515-cb3575d424b0'; v_plan uuid; v_hw uuid;\nbegin\n"
           "  if not exists (select 1 from classroom_units where id = v_unit) then raise exception 'нет юнита'; end if;\n" + '\n'.join(parts) + "\nend $$;\n")
    open(os.path.join(HERE, 'sql', name + '.sql'), 'w').write(sql); print(name + '.sql', len(sql), 'байт; картинок', len(used))
    print(sorted(used))
