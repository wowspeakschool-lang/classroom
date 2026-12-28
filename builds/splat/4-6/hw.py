"""Домашка «Healthy Smile Homework · 4–6» → zalit_hw.sql (черновик, идемпотентно). Звук слов — те же 4 записи, что в уроке."""
import os, json
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); M = D + '/../../../media/splat/4-6/'; O = M + 'hw/'; os.makedirs(O, exist_ok=True)
S = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; I = S + 'site/media/splat/4-6/hw/'; SH = S + 'site/media/shared/'
def obj(src, rot=0):
    im = Image.open(M + src + '.webp').convert('RGBA')
    if rot: im = im.rotate(rot, Image.BICUBIC, expand=True)
    return im.crop(im.getbbox())
def fit(im, w, h):
    k = min(w / im.width, h / im.height, 1.35); return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
SRC = dict(tooth=('magic_tooth', 0), toothbrush=('brush', -32), toothpaste=('tube', -14), cup=('cup', 0), cake=('cake', 0), candy=('candy', 0), soda=('soda', 0))
for n, (s, r) in SRC.items():                                   # квадрат 520 с полем 9 %, фон прозрачный
    q = Image.new('RGBA', (520, 520), (0, 0, 0, 0)); im = fit(obj(s, r), 426, 426); q.paste(im, ((520 - im.width) // 2, (520 - im.height) // 2), im); q.save(O + n + '.webp', quality=90, method=6)
q = Image.new('RGBA', (1400, 460), (0, 0, 0, 0))                 # «назови, что видишь»: порядок другой, чем в карточках
for i, n in enumerate(['cup', 'toothpaste', 'tooth', 'toothbrush']):
    im = Image.open(O + n + '.webp').resize((350, 350), Image.LANCZOS); q.paste(im, (i * 350, 55), im)
q.save(O + 'say_all.webp', quality=90, method=6)
q = Image.new('RGBA', (900, 620), (0, 0, 0, 0))
def duo(name, a, b):
    c = Image.new('RGBA', (900, 600), (0, 0, 0, 0))
    for s, x, h in ((a, 240, 500), (b, 660, 540)):
        im = Image.open(M + s + '.webp').convert('RGBA'); im = im.crop(im.getbbox()); im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS); c.paste(im, (x - im.width // 2, 590 - h), im)
    c.save(O + name + '.webp', quality=88, method=6)
duo('hello', 'p_wave', 'd_wave'); duo('bye', 'p_happy', 'd_happy')
W = ['tooth', 'toothbrush', 'toothpaste', 'cup']
im = lambda n: I + n + '.webp'
def au(k, w): return {k: S + f'splat/4-6/{w}.mp3', k + '_tts': {'text': w + '.', 'voice': 'en_US-amy'}}
q3 = lambda w, opts: {'q': '', 'type': 'single', **au('audio', w), 'correct': [opts.index(w)], 'options': [{'text': o, 'image': im(o)} for o in opts]}
yn = lambda w, pic: {'q': '', 'type': 'single', **au('audio', w), 'image': im(pic), 'correct': [0 if w == pic else 1],
                     'options': [{'text': 'Yes', 'image': SH + 'yes_thumb_up_sm.webp'}, {'text': 'No', 'image': SH + 'no_thumb_down_sm.webp'}]}
pic = lambda n: f'<p><img src="{im(n)}" alt="" style="width:300px;height:auto"></p>'
BL = [
 ('text', {'html': f'<h2>Healthy Smile · 4–6 лет</h2>{pic("hello")}<p>Привет! Пингвинёнок и Дракоша ждут тебя. Вспомним слова из урока и немного поиграем.</p><p>Начинаем!</p>'}),
 ('flashcards', {'title': 'Повторяем слова урока. Нажми на карточку — услышишь слово и повтори его.', 'cards': [{'text': w, 'translation': t, 'image': im(w), **au('audio', w)} for w, t in zip(W, ['зуб', 'зубная щётка', 'зубная паста', 'стаканчик'])]}),
 ('quiz', {'title': '🔊 Послушай и выбери картинку', 'questions': [q3('toothbrush', ['cup', 'toothbrush', 'tooth']), q3('cup', ['toothpaste', 'tooth', 'cup']), q3('tooth', ['tooth', 'toothbrush', 'toothpaste']), q3('toothpaste', ['toothbrush', 'toothpaste', 'cup'])]}),
 ('match', {'title': '🔊 Нажми на динамик слева, послушай слово и найди его картинку справа', 'pairs': [{'left': '🔊', 'right': w, 'right_image': im(w), **au('left_audio', w)} for w in W]}),
 ('quiz', {'title': '🔊 Послушай слово и посмотри на картинку. Подходит — нажми 👍, не подходит — нажми 👎', 'questions': [yn('tooth', 'tooth'), yn('cup', 'toothbrush'), yn('toothpaste', 'toothpaste'), yn('toothbrush', 'toothpaste'), yn('cup', 'cup')]}),
 ('sort', {'title': 'Что полезно для зубов, а что любят микробы? Разложи картинки', 'groups': [
     {'name': '😁 Полезно для зубов', 'items': [{'image': im(n)} for n in ('toothbrush', 'toothpaste', 'cup')]},
     {'name': '🦠 Любят микробы', 'items': [{'image': im(n)} for n in ('cake', 'candy', 'soda')]}]}),
 ('speaking', {'title': '🎤 Что ты видишь?', 'html': '<p>Нажми на запись и назови по-английски всё, что видишь на картинке.</p>', 'image': im('say_all'), 'needs_review': True}),
 ('text', {'html': f'<p style="text-align:center"><img src="{im("bye")}" alt="" style="width:420px;max-width:100%;height:auto"></p><p><b>Молодец! Вся домашняя работа сделана.</b></p><p>Пингвинёнок и Дракоша очень рады: ты помнишь все слова, а микробы убежали!</p><p>Не забывай чистить зубки утром и вечером. Увидимся на уроке 👋</p>'}),
]
# проверка перед заливкой
for t, p in BL:
    for x in p.get('questions', []): assert len({o['text'] for o in x['options']}) == len(x['options'])
    if t == 'match': assert len({x['right'] for x in p['pairs']}) == len(p['pairs'])
s = """do $z$ declare v_u uuid; v_l uuid; begin
select u.id into strict v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='Healthy Smile';
select id into v_l from classroom_lessons where unit_id=v_u and title='Healthy Smile Homework · 4–6' order by created_at limit 1;
if v_l is null then insert into classroom_lessons(unit_id,title,sort_order,kind,is_published) values (v_u,'Healthy Smile Homework · 4–6',10,'homework',false) returning id into v_l; end if;
"""
for i, (t, p) in enumerate(BL):
    s += f"insert into classroom_blocks(lesson_id,type,payload,sort_order) values (v_l,'{t}',$b${json.dumps(p, ensure_ascii=False)}$b$::jsonb,{i}) on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload;\n"
open(D + '/zalit_hw.sql', 'w').write(s + 'end $z$;\n'); print(len(s), 'блоков', len(BL))
