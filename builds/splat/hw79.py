"""Splat 7–9 «Breaking News»: два урока и две домашки в библиотеку (черновики, идемпотентно) → zalit_79.sql.
python3 hw79.py            картинки media/splat/7-9a/hw/ + SQL
python hw79.py zvuk <pip> <куда>   озвучка домашек (Kokoro af_heart — голос слов и надписей урока)"""
import os, sys, json, re
D = os.path.dirname(os.path.abspath(__file__)); M = D + '/../../media/splat/7-9a/'; O = M + 'hw/'
S = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; I = S + 'site/media/splat/7-9a/hw/'; SH = S + 'site/media/shared/'; AU = S + 'splat/7-9a/hw/'
V = 'en_US-amy'  # голос пометки — если озвучку когда-нибудь сделают заново кнопкой
SAY = {'germs': 'germs.', 'soap': 'soap.', 'water': 'water.', 'juice': 'juice.', 'toothbrush': 'a toothbrush.', 'sandwich': 'a sandwich.', 'clean': 'clean.', 'dirty': 'dirty.',
       'fact': 'a fact.', 'myth': 'a myth.', 'reporter': 'a reporter.', 'sugar': 'sugar.', 'wash': 'wash your hands.', 'brush': 'brush your teeth.',
       'n_soap': 'Wash your hands with soap.', 'n_juice': 'Juice is good for your teeth.', 'n_floor': 'The sandwich on the floor is clean.', 'n_twice': 'Brush your teeth two times a day.',
       'n_water': 'Water is good for your teeth.', 'n_hands': 'The hands are clean.', 'ex_b': 'I like water! Water is good!'}
if len(sys.argv) > 1:
    sys.path.insert(0, D); import golosa
    P, o = sys.argv[2:4]; os.makedirs(o, exist_ok=True)
    for k, t in SAY.items():
        if not os.path.exists(f'{o}/{k}.mp3'): golosa.one(P, 'k:af_heart@1.0' if k == 'germs' else 'k:af_heart@0.9', t[0].upper() + t[1:], f'{o}/{k}.mp3')
    sys.exit(print(len(os.listdir(o))))
from PIL import Image, ImageDraw
os.makedirs(O, exist_ok=True)
def obj(n, rot=0):
    im = Image.open(M + n + '.webp').convert('RGBA')
    if rot: im = im.rotate(rot, Image.BICUBIC, expand=True)
    return im.crop(im.getbbox())
def fit(im, w, h):
    k = min(w / im.width, h / im.height, 1.35); return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
def sq(name, im):
    q = Image.new('RGBA', (600, 600), (0, 0, 0, 0)); im = fit(im, 500, 500); q.paste(im, ((600 - im.width) // 2, (600 - im.height) // 2), im); q.save(O + name + '.webp', quality=90, method=6)
for n, a in dict(soap=('soap',), water=('water',), juice=('juice',), toothbrush=('brush_new', -32), sandwich=('sandwich',), clean=('hands_clean',), dirty=('hands_dirty',), sugar=('sugar',), reporter=('boy_cam',),
                 wash=('girl_wash',), brush=('n_twice',), milk=('milk',), oldbrush=('brush_old', -32), n_soap=('hands_soap',), n_juice=('n_juice',), n_floor=('n_floor',), n_hard=('n_hard',), n_change=('n_change',), n_cold=('n_cold',)).items(): sq(n, obj(*a))
q = Image.new('RGBA', (900, 620), (0, 0, 0, 0))
for n, x, y, h in (('germ_green', 210, 380, 330), ('germ_orange', 700, 390, 320), ('germ_purple', 455, 290, 420)):
    g = obj(n); g = g.resize((round(g.width * h / g.height), h), Image.LANCZOS); q.paste(g, (x - g.width // 2, y - h // 2), g)
sq('germs', q.crop(q.getbbox()))
def stamp(name, col, ok):                                                   # печать, как в уроке: рамка и знак
    q = Image.new('RGBA', (1000, 1000), (0, 0, 0, 0)); d = ImageDraw.Draw(q); d.rounded_rectangle((60, 60, 940, 940), 150, fill=(255, 255, 255, 255), outline=col, width=60)
    for p in ([[(270, 520), (440, 690), (750, 330)]] if ok else [[(300, 300), (700, 700)], [(700, 300), (300, 700)]]):
        d.line(p, fill=col, width=110, joint='curve')
        for x, y in p: d.ellipse((x - 55, y - 55, x + 55, y + 55), fill=col)
    sq(name, q.rotate(8, Image.BICUBIC, expand=True))
stamp('fact', (22, 128, 60, 255), 1); stamp('myth', (200, 28, 52, 255), 0)
def row(name, ns, c=360):
    q = Image.new('RGBA', (c * len(ns), c + 20), (0, 0, 0, 0))
    for i, n in enumerate(ns): im = Image.open(O + n + '.webp').resize((c, c), Image.LANCZOS); q.paste(im, (i * c, 10), im)
    q.save(O + name + '.webp', quality=90, method=6)
row('news_b', ['soap', 'juice', 'germs', 'sandwich']); row('news_a', ['toothbrush', 'soap', 'juice', 'sandwich'])
def duo(name, *a):
    c = Image.new('RGBA', (900, 700), (0, 0, 0, 0))
    for s, x, h in a: im = obj(s); im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS); c.paste(im, (x - im.width // 2, 690 - h), im)
    c.crop(c.getbbox()).save(O + name + '.webp', quality=88, method=6)
duo('hello', ('boy_wave', 300, 640), ('girl_wave', 610, 640)); duo('bye', ('boy_wave', 190, 600), ('ed_happy', 460, 680), ('girl_wave', 730, 600))

im = lambda n: I + n + '.webp'
def au(k, w): return {k: AU + w + '.mp3', k + '_tts': {'text': SAY[w], 'voice': V}}
txt = lambda w: SAY[w].rstrip('.')
def cards(ws): return ('flashcards', {'title': 'Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод. Повтори слово.', 'cards': [{'text': txt(w), 'translation': t, 'image': im(w), **au('audio', w)} for w, t in ws]})
def match(ws): return ('match', {'title': '🔊 Нажми на динамик слева, послушай и найди картинку справа', 'pairs': [{'left': '🔊', 'right': txt(w), 'right_image': im(w), **au('left_audio', w)} for w in ws]})
hello = lambda t: ('text', {'html': f'<h2>Healthy Smile · 7–9 лет</h2><p><img src="{im("hello")}" alt="" style="width:320px;max-width:100%;height:auto"></p><p>{t}</p><p>Начинаем!</p>'})
bye = lambda t: ('text', {'html': f'<p style="text-align:center"><img src="{im("bye")}" alt="" style="width:420px;max-width:100%;height:auto"></p><p><b>Молодец! Вся домашняя работа сделана.</b></p><p>{t}</p><p>Не забывай чистить зубы утром и вечером и мыть руки с мылом. Увидимся на уроке 👋</p>'})
UP = [{'text': 'Yes', 'image': SH + 'yes_thumb_up_sm.webp'}, {'text': 'No', 'image': SH + 'no_thumb_down_sm.webp'}]
q3 = lambda w, *o: {'q': '', 'type': 'single', **au('audio', w), 'correct': [o.index(w)], 'options': [{'text': txt(x), 'image': im(x)} for x in o]}
yn = lambda w, p, ok: {'q': '', 'type': 'single', **au('audio', w), 'image': im(p), 'correct': [0 if ok else 1], 'options': UP}
fm = lambda t, p, ok: {'q': t, 'type': 'single', 'image': im(p), 'correct': [0 if ok else 1], 'options': [{'text': 'It’s a fact!'}, {'text': 'It’s a myth!'}]}

# ---------- beginners: читать не нужно нигде, инструкции — для родителя ----------
B = [hello('Привет, репортёр! Редактор снова ждёт новости. Вспомним слова из урока и выйдем в эфир.'),
     cards([('germs', 'микробы'), ('soap', 'мыло'), ('water', 'вода'), ('juice', 'сок'), ('toothbrush', 'зубная щётка'), ('sandwich', 'бутерброд'), ('clean', 'чистый'), ('dirty', 'грязный')]),
     ('quiz', {'title': '🔊 Послушай и выбери картинку', 'questions': [q3('soap', 'sandwich', 'soap', 'juice'), q3('dirty', 'dirty', 'clean', 'germs'), q3('water', 'juice', 'soap', 'water'), q3('toothbrush', 'toothbrush', 'sandwich', 'germs'), q3('clean', 'soap', 'dirty', 'clean')]}),
     match(['juice', 'germs', 'toothbrush', 'sandwich', 'soap', 'water']),
     ('quiz', {'title': '🔊 Послушай новость. Это правда — нажми 👍, неправда — нажми 👎', 'questions': [yn('n_soap', 'n_soap', 1), yn('n_juice', 'n_juice', 0), yn('n_water', 'water', 1), yn('n_floor', 'n_floor', 0), yn('n_hands', 'dirty', 0), yn('n_twice', 'brush', 1)]}),
     ('sort', {'title': 'Что полезно для зубов, а что нет? Разложи картинки', 'groups': [{'name': '👍 Полезно для зубов', 'items': [{'image': im(n)} for n in ('water', 'milk', 'toothbrush')]}, {'name': '👎 Вредно для зубов', 'items': [{'image': im(n)} for n in ('juice', 'sugar', 'oldbrush')]}]}),
     ('speaking', {'title': '🎤 Ты — репортёр! Расскажи свою новость', 'html': '<p>Выбери одну картинку. Нажми на запись и скажи по-английски, нравится тебе это или нет, хорошо это или плохо. Сначала послушай пример.</p>', 'image': im('news_b'), 'sample': AU + 'ex_b.mp3', 'sample_tts': {'text': SAY['ex_b'], 'voice': V}, 'needs_review': True}),
     bye('Редактор доволен: новости готовы!')]
# ---------- advanced ----------
OR = ['Wash|your hands|with|soap!', 'Germs|live|on|dirty|hands.', 'There|is|a lot of|sugar|in|juice.', 'You|should|brush|your teeth|two times|a day.', 'You|shouldn’t|eat|food|from|the floor.']
GAPS = ('Good evening! I am a __reporter__.\nListen! You should wash your hands with __soap__.\nVery small __germs__ live on dirty hands.\n'
        'Is hard brushing good for your teeth? No! It’s a __myth__!\nYou shouldn’t drink juice all day. There is a lot of __sugar__ in it.\nDoctor Smile says: change your toothbrush every three or four months! It’s a __fact__!')
A = [hello('Привет, репортёр! Редактор снова ждёт новости. Вспомним слова из урока и проверим, где факт, а где миф.'),
     cards([('fact', 'факт, правда'), ('myth', 'миф, неправда'), ('reporter', 'репортёр'), ('germs', 'микробы'), ('soap', 'мыло'), ('sugar', 'сахар'), ('wash', 'мыть руки'), ('brush', 'чистить зубы')]),
     match(['sugar', 'wash', 'myth', 'germs', 'reporter', 'brush', 'fact', 'soap']),
     ('order', {'title': 'Составь предложения', 'items': [{'words': s.split('|'), 'sentence': s.replace('|', ' ')} for s in OR]}),
     ('quiz', {'title': 'Прочитай новость и реши: это факт или миф?', 'questions': [fm('Brush your teeth very hard!', 'n_hard', 0), fm('Brush your teeth for two minutes.', 'brush', 1), fm('You can’t wash your hands well in cold water.', 'n_cold', 0), fm('Food on the floor is clean for five seconds.', 'n_floor', 0), fm('You should change your toothbrush every three or four months.', 'n_change', 1), fm('Drink juice all day! It is good for your teeth.', 'n_juice', 0)]}),
     ('gaps', {'title': 'Вечерние новости: прочитай и поставь слова на места', 'mode': 'drag', 'text': GAPS, 'bank': ['reporter', 'soap', 'germs', 'myth', 'sugar', 'fact', 'sandwich', 'cat']}),
     ('speaking', {'title': '🎤 Ты — репортёр! Расскажи две новости', 'html': '<p>Посмотри на картинки и придумай две новости: один факт и один миф. Нажми на запись и расскажи их по-английски.</p><p><i>Good evening! I am … You should … It’s a fact! You shouldn’t … Germs are …</i></p>', 'image': im('news_a'), 'needs_review': True}),
     bye('Редактор доволен: все новости проверены!')]
def check(bl):
    for t, p in bl:
        for x in p.get('questions', []): assert len({o['text'] for o in x['options']}) == len(x['options'])
        if t == 'match': assert len({x['right'] for x in p['pairs']}) == len(p['pairs']) <= 8
        for x in p.get('items', []): assert ' '.join(x['words']) == x['sentence'] and len(set(x['words'])) == len(x['words'])
        if t == 'gaps': assert re.findall(r'__([^_]+)__', p['text']) == ['reporter', 'soap', 'germs', 'myth', 'sugar', 'fact']
        for u in re.findall(r'/7-9a/hw/(\w+)\.webp', json.dumps(p)): assert os.path.exists(O + u + '.webp'), u
        for u in re.findall(r'splat/7-9a/hw/(\w+)\.mp3', json.dumps(p)): assert u in SAY, u
check(A); check(B)
# ---------- уроки ----------
sys.path.insert(0, D + '/../newyear'); import plan_v2, importlib.util
def plan(d):
    s = importlib.util.spec_from_file_location('pd' + d[-1], f'{D}/{d}/plan_data.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.data()
def lesson(lv, d, v):
    F = S + f'site/lessons/splat/plans/splat_healthy_smile_7-9_{lv}_{v}'; URL = f'https://app.wowteach.ru/lessons/splat/7-9_{lv}.html'; P = plan(d); P['dl'] = F
    ch = 'один ученик или команда, читает или не читает' if lv == 'beginners' else 'один ученик или команда'
    how = f'''<div style="padding:16px 18px;background:#eef3fb;border-radius:14px;border:2px solid #b9cdf0">
<h3 style="margin:0 0 6px;color:#2c4fa8">⭐ Как провести урок</h3>
<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b> и включите «Совместно использовать звук».</p>
<p style="margin:0 0 8px">Первым откроется экран преподавателя: выберите, {ch}, и нажмите «Начать урок». План есть там же и ниже на этой странице. Скачать план: <a href="{F}.docx">Word</a> · <a href="{F}.pdf">PDF</a>.</p>
<p style="margin:0">Если удобнее отдельной вкладкой: <a href="{URL}">открыть урок</a>.</p>
</div>'''
    for e in ('docx', 'pdf'): assert os.path.exists(f'{D}/../../lessons/splat/plans/splat_healthy_smile_7-9_{lv}_{v}.{e}')
    return [('embed', {'url': URL}, 'shared'), ('text', {'html': how}, 'teacher'), ('text', {'html': plan_v2.render(P, S + f'site/media/splat/plan/{d}/')}, 'teacher'),
            ('text', {'html': f'<h3>Домашнее задание</h3><p>Материал <b>«Healthy Smile Homework · 7–9 · {lv}»</b> в этом же разделе. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'}, 'teacher')]
s = """do $z$ declare v_u uuid; v_l uuid; begin
select u.id into strict v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='Healthy Smile';
"""
for title, so, kind, bl in (('Healthy Smile · 7–9 beginners', 1, 'lesson', lesson('beginners', '7-9b', 'v2')), ('Healthy Smile · 7–9 advanced', 2, 'lesson', lesson('advanced', '7-9a', 'v3')),
                            ('Healthy Smile Homework · 7–9 · beginners', 11, 'homework', B), ('Healthy Smile Homework · 7–9 · advanced', 12, 'homework', A)):
    s += f"v_l:=null; select id into v_l from classroom_lessons where unit_id=v_u and title='{title}' order by created_at limit 1;\nif v_l is null then insert into classroom_lessons(unit_id,title,sort_order,kind,is_published) values (v_u,'{title}',{so},'{kind}',false) returning id into v_l; end if;\n"
    for i, b in enumerate(bl):
        j = json.dumps(b[1], ensure_ascii=False); assert '$b$' not in j and 'classroom.wowteach.ru' not in j and 'url(' not in j, title
        c, v = (',audience', f",'{b[2]}'") if len(b) > 2 else ('', '')
        s += f"insert into classroom_blocks(lesson_id,type,payload,sort_order{c}) values (v_l,'{b[0]}',$b${j}$b$::jsonb,{i}{v}) on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload{',audience=excluded.audience' if c else ''};\n"
open(D + '/zalit_79.sql', 'w').write(s + 'end $z$;\n'); print(len(s.encode()), 'байт; домашки', len(B), len(A), 'картинок', len(os.listdir(O)))
