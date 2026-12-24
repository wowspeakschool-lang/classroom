"""Splat 10–12: две домашки («Атлас улыбок» beginners, «Машина времени» advanced) → hw1012.json, zalit_hw1012.sql (черновики, идемпотентно).
python3.13 hw1012.py                     картинки media/splat/10-12*/hw/ + SQL
python hw1012.py zvuk <pip> <куда>       озвучка слов advanced (Kokoro af_heart); слова beginners — записи самого урока"""
import os, sys, json, re
D = os.path.dirname(os.path.abspath(__file__)); R = D + '/../../'; S = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
V = 'en_US-amy'
SAY = {'stick': 'a stick.', 'powder': 'powder.', 'bristles': 'bristles.', 'handle': 'a handle.', 'bone': 'a bone.', 'tube': 'a tube.', 'chew': 'chew.', 'steal': 'steal.', 'invent': 'invent.'}
if sys.argv[1:2] == ['zvuk']:
    sys.path.insert(0, D); import golosa
    P, o = sys.argv[2:4]; os.makedirs(o, exist_ok=True)
    for k, t in SAY.items(): golosa.one(P, 'k:af_nova@0.85' if k == 'chew' else 'k:af_heart@0.9', t[0].upper() + t[1:], f'{o}/{k}.mp3')
    sys.exit(print(len(os.listdir(o))))
from PIL import Image
src = lambda d, n: R + f'media/splat/{d}/{n}.webp'
def obj(d, n, rot=0):
    im = Image.open(src(d, n)).convert('RGBA')
    if rot: im = im.rotate(rot, Image.BICUBIC, expand=True)
    return im.crop(im.getbbox())
def sq(d, name, im, side=600, pad=50):
    k = min((side - 2 * pad) / im.width, (side - 2 * pad) / im.height, 1.35); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    q = Image.new('RGBA', (side, side), (0, 0, 0, 0)); q.paste(im, ((side - im.width) // 2, (side - im.height) // 2), im); q.save(R + f'media/splat/{d}/hw/{name}.webp', quality=90, method=6)
def group(d, name, W, H, *a):                                             # фигуры на одной линии пола
    c = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for s, x, h in a: im = obj(d, s); im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS); c.paste(im, (x - im.width // 2, H - 10 - h), im)
    c.crop(c.getbbox()).save(R + f'media/splat/{d}/hw/{name}.webp', quality=88, method=6)
for d in ('10-12a', '10-12b'): os.makedirs(R + f'media/splat/{d}/hw', exist_ok=True)
for n, f in dict(box='box', stick='stick', tooth='tooth', tongue='tongue', gum='gum', pillow='pillow', mouse='mouse_go', roof='roof',
                 kang='kang_brush', sugar='sugar', key='key', brush='brush_new').items(): sq('10-12b', n, obj('10-12b', f))
for n in ('go', 'write', 'eat', 'brush'):                                  # день Юки: по пояс, иначе «пишет» и «ест» на телефоне не различить
    im = obj('10-12b', f'day_{n}_v2'); sq('10-12b', 'd_' + n, im.crop((0, 0, im.width, round(im.height * .5))), pad=30)
for n, f in dict(stick='stick', powder='powder', bristles='bristles', handle='handle', bone='bone', tube='tube_v2', steal='thief_run_v2', invent='addis_happy_v3', china='brush_china', england='brush_bone', nylon='brush_nylon', dentures='dentures', candle='candle').items(): sq('10-12a', n, obj('10-12a', f))
sq('10-12a', 'chew', obj('10-12a', 'chew'), pad=30)
group('10-12b', 'hello', 900, 700, ('boy_wave', 300, 640), ('girl_wave', 610, 640)); group('10-12b', 'bye', 1000, 700, ('boy_win', 300, 660), ('girl_win', 660, 660))
group('10-12a', 'hello', 900, 700, ('boy_wave_v2', 300, 640), ('girl_wave_v2', 610, 640)); group('10-12a', 'bye', 1100, 720, ('boy_wave_v2', 210, 600), ('dir_happy_v3', 540, 690), ('girl_wave_v2', 860, 600))
c = Image.new('RGBA', (1080, 380), (0, 0, 0, 0))                           # три щётки будущего из урока
for i, n in enumerate(('f_solar', 'f_fly', 'f_flower')):
    im = obj('10-12a', n); k = min(330 / im.width, 350 / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c.paste(im, (i * 360 + (360 - im.width) // 2, (380 - im.height) // 2), im)
c.save(R + 'media/splat/10-12a/hw/future.webp', quality=90, method=6)

T = lambda s: s.rstrip('.')
class K:                                                                    # картинки и звук одного урока
    def __init__(s, d, au, say): s.d, s.au, s.say = d, au, say
    def im(s, n): return S + f'site/media/splat/{s.d}/hw/{n}.webp'
    def a(s, k, w): return {k: s.au(w), k + '_tts': {'text': s.say[w], 'voice': V}}
    def cards(s, ws): return ('flashcards', {'title': 'Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод. Повтори слово.', 'cards': [{'text': T(s.say[w]), 'translation': t, 'image': s.im(w), **s.a('audio', w)} for w, t in ws]})
    def match(s, ws): return ('match', {'title': '🔊 Нажми на динамик слева, послушай и найди картинку справа', 'pairs': [{'left': '🔊', 'right': T(s.say[w]), 'right_image': s.im(w), **s.a('left_audio', w)} for w in ws]})
    def hello(s, t): return ('text', {'html': f'<h2>Healthy Smile · 10–12 лет</h2><p><img src="{s.im("hello")}" alt="" style="width:320px;max-width:100%;height:auto"></p><p>{t}</p><p>Начинаем!</p>'})
    def bye(s, t): return ('text', {'html': f'<p style="text-align:center"><img src="{s.im("bye")}" alt="" style="width:420px;max-width:100%;height:auto"></p><p><b>Молодец! Вся домашняя работа сделана.</b></p><p>{t}</p><p>Не забывай чистить зубы утром и вечером. Увидимся на уроке 👋</p>'})
SB = {w: ('gum.' if w == 'gum' else f'a {w}.') for w in ('box', 'stick', 'tooth', 'tongue', 'gum', 'pillow', 'mouse', 'roof')}
b = K('10-12b', lambda w: S + f'splat/10-12b/w_{w}.mp3', SB); a = K('10-12a', lambda w: S + f'splat/10-12a/hw/{w}.mp3', SAY)
KID = dict(omar=('Omar', 'saudi'), priya=('Priya', 'india'), yuki=('Yuki', 'japan'), elias=('Elias', 'finland'), lucia=('Lucia', 'spain'), minho=('Minho', 'korea'))
def who(key, *o): return {'q': '', 'type': 'single', 'audio': S + f'splat/10-12b/{key}.mp3', 'correct': [o.index(re.match(r'[a-z]+', key)[0])], 'options': [{'text': KID[x][0], 'image': S + f'site/media/splat/10-12b/k_{KID[x][1]}.webp'} for x in o]}
def ch(k, q, o, ok, p=None): return {'q': q, 'type': 'single', **({'image': k.im(p)} if p else {}), 'correct': [ok], 'options': [{'text': x} for x in o]}
TJ = ('It’s true!', 'It’s a joke!'); FM = ('It’s a fact!', 'It’s a myth!')
B = [b.hello('Привет, исследователь! Дети из семи стран снова на связи. Вспомним слова и проверим наш атлас улыбок.'),
     b.cards([('box', 'коробка'), ('stick', 'палочка'), ('tooth', 'зуб'), ('tongue', 'язык'), ('gum', 'жвачка'), ('pillow', 'подушка'), ('mouse', 'мышь'), ('roof', 'крыша')]),
     b.match(['roof', 'gum', 'tooth', 'mouse', 'box', 'tongue', 'pillow', 'stick']),
     ('quiz', {'title': '🔊 Послушай. Кто это говорит? Выбери фотографию', 'questions': [who('omar2', 'minho', 'omar', 'elias'), who('lucia2', 'lucia', 'yuki', 'priya'), who('minho2', 'elias', 'omar', 'minho'), who('priya2', 'yuki', 'priya', 'lucia'), who('elias2', 'elias', 'minho', 'omar')]}),
     ('sequence', {'title': '🔊 Послушай, как проходит день Юки, и расставь картинки по порядку', 'audio': S + 'splat/10-12b/yuki2.mp3', 'items': [{'image': b.im(n)} for n in ('d_go', 'd_write', 'd_eat', 'd_brush')]}),
     ('quiz', {'title': 'Прочитай и реши: это правда или шутка?', 'questions': [ch(b, 'In Japan, children brush their teeth at school.', TJ, 0, 'd_brush'), ch(b, 'A kangaroo gives Jack a new toothbrush.', TJ, 1, 'kang'), ch(b, 'Omar brushes his teeth with a key.', TJ, 1, 'key'), ch(b, 'In Spain, children put a tooth under the pillow.', TJ, 0, 'pillow'), ch(b, 'Sugar is good for your teeth.', TJ, 1, 'sugar'), ch(b, 'In South Korea, children throw a tooth on the roof.', TJ, 0, 'roof')]}),
     ('gaps', {'title': 'Прочитай страницу атласа и поставь слова на места', 'mode': 'drag', 'text': 'Omar brushes his teeth with a __stick__.\nPriya cleans her __tongue__ every morning.\nElias likes white __gum__ with no sugar.\nLucia’s tooth is under the __pillow__.\nA little __mouse__ takes it at night!\nMinho throws his tooth on the __roof__.', 'bank': ['stick', 'tongue', 'gum', 'pillow', 'mouse', 'roof']}),
     ('speaking', {'title': '🎤 Расскажи о своей зубной щётке для атласа', 'html': '<p>Какого цвета твоя щётка? Где она стоит? Когда ты чистишь зубы? Нажми на запись и расскажи по-английски.</p><p><i>My toothbrush is … It is in … I brush my teeth …</i></p>', 'image': b.im('brush'), 'needs_review': True}),
     b.bye('Доктор Роуз довольна: твоя страница в атласе готова!')]
A = [a.hello('Привет, путешественник во времени! Музей снова ждёт тебя. Вспомним слова и проверим, что было на самом деле.'),
     a.cards([('stick', 'палочка'), ('powder', 'порошок'), ('bristles', 'щетинки'), ('handle', 'ручка'), ('bone', 'кость'), ('tube', 'тюбик'), ('chew', 'жевать'), ('steal', 'красть'), ('invent', 'изобретать')]),
     a.match(['tube', 'steal', 'powder', 'handle', 'invent', 'bristles', 'chew', 'bone']),
     ('quiz', {'title': 'Прочитай объяснение и выбери слово', 'questions': [ch(a, 'You hold it in your hand when you brush your teeth.', ('a tube', 'a handle', 'a bone'), 1), ch(a, 'It is dry and soft. People in Egypt cleaned their teeth with it.', ('powder', 'a stick', 'bristles'), 0), ch(a, 'You do it with your teeth when you eat.', ('steal', 'invent', 'chew'), 2), ch(a, 'They are the hair of a toothbrush.', ('bones', 'bristles', 'sticks'), 1), ch(a, 'To take things that aren’t yours.', ('steal', 'chew', 'invent'), 0), ch(a, 'To make something new.', ('chew', 'steal', 'invent'), 2)]}),
     ('sequence', {'title': 'Помоги музею: расставь экспонаты от самого старого к самому новому', 'items': [{'text': t, 'image': a.im(p)} for t, p in (('People chewed sticks.', 'stick'), ('People used powder.', 'powder'), ('They made a brush with pig hair.', 'china'), ('William Addis used a bone.', 'england'), ('Toothpaste came in a tube.', 'tube'), ('People made a nylon toothbrush.', 'nylon'))]}),
     ('quiz', {'title': 'Прочитай и реши: это факт или миф?', 'questions': [ch(a, 'George Washington’s teeth were made of wood.', FM, 1, 'dentures'), ch(a, 'The first brush with bristles was made in China.', FM, 0, 'china'), ch(a, 'William Addis made his toothbrush from a candle.', FM, 1, 'candle'), ch(a, 'Many people use chewing sticks today.', FM, 0, 'stick'), ch(a, 'People in Babylon had toothpaste in a tube.', FM, 1, 'tube'), ch(a, 'The first nylon toothbrush was made in 1938.', FM, 0, 'nylon')]}),
     ('gaps', {'title': 'Вор написал письмо в музей. Прочитай и поставь слова на места', 'mode': 'drag', 'text': 'I am sorry! I know it is wrong to __steal__. Here are your treasures.\nPeople in Babylon chewed the end of this __stick__.\nThis white __powder__ is from Egypt. There is salt and mint in it.\nThe Chinese brush has got __bristles__ made of pig hair.\nWilliam Addis made his toothbrush from a __bone__.\nThe toothpaste from the old shop is in a __tube__.\nNow I want to __invent__ a toothbrush of the future!', 'bank': ['steal', 'stick', 'powder', 'bristles', 'bone', 'tube', 'invent']}),
     ('speaking', {'title': '🎤 Придумай зубную щётку будущего и расскажи о ней', 'html': '<p>Посмотри на щётки из урока и придумай свою. Из чего она сделана? Как она работает? Что она умеет? Почему она понравится людям? Нажми на запись и расскажи по-английски.</p><p><i>It is made of … It works with … It can … People will love it because …</i></p>', 'image': a.im('future'), 'needs_review': True}),
     a.bye('Директор музея довольна: все экспонаты на своих местах!')]
def check(bl):
    for t, p in bl:
        assert t == 'text' or re.search('[А-Яа-я]', p['title'])
        for x in p.get('questions', []): assert len({o['text'] for o in x['options']}) == len(x['options']) and len(x['correct']) == 1
        if t == 'match': assert len({x['right'] for x in p['pairs']}) == len(p['pairs']) <= 8
        if t == 'gaps': assert sorted(re.findall(r'__([^_]+)__', p['text'])) == sorted(p['bank']) and len(set(p['bank'])) == len(p['bank'])
        for u in re.findall(r'site/(media/[^"\\]+\.webp)', json.dumps(p)): assert os.path.exists(R + u), u
check(A); check(B); json.dump({'beginners': B, 'advanced': A}, open(D + '/hw1012.json', 'w'), ensure_ascii=False, indent=1)
s = """do $z$ declare v_u uuid; v_l uuid; begin
select u.id into strict v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='Healthy Smile';
"""
for lv, so, bl in (('beginners', 13, B), ('advanced', 14, A)):
    title = f'Healthy Smile Homework · 10–12 · {lv}'
    s += f"v_l:=null; select id into v_l from classroom_lessons where unit_id=v_u and title='{title}' order by created_at limit 1;\nif v_l is null then insert into classroom_lessons(unit_id,title,sort_order,kind,is_published) values (v_u,'{title}',{so},'homework',false) returning id into v_l; end if;\n"
    for i, (t, p) in enumerate(bl):
        j = json.dumps(p, ensure_ascii=False); assert '$b$' not in j and 'classroom.wowteach.ru' not in j and 'url(' not in j
        s += f"insert into classroom_blocks(lesson_id,type,payload,sort_order) values (v_l,'{t}',$b${j}$b$::jsonb,{i}) on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload;\n"
    # в план урока — строка о домашке
    h = json.dumps({'html': f'<h3>Домашнее задание</h3><p>Материал <b>«{title}»</b> в этом же разделе. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'}, ensure_ascii=False)
    s += f"insert into classroom_blocks(lesson_id,type,payload,sort_order,audience) select id,'text',$b${h}$b$::jsonb,3,'teacher' from classroom_lessons where unit_id=v_u and title='Healthy Smile · 10–12 {lv}' on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload,audience=excluded.audience;\n"
open(D + '/zalit_hw1012.sql', 'w').write(s + 'end $z$;\n'); print(len(s.encode()), 'байт', len(B), len(A))
