"""Сборка вводного урока 7–9 (Treasure Hunt) → lessons/mvu_79_splat/index.html + план в lessons/mvu_79_splat/plans/.
python3 builds/mvu_79_splat/build.py            — урок и html плана
python3 builds/mvu_79_splat/build.py --docs     — ещё Word (LibreOffice) и PDF (Playwright)
Урок никуда не выкладываем сами: готовый HTML отдаём Анне файлом (решение 03.12.2026).
"""
import json, os, re, sys, html, base64, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(REPO, 'lessons', 'mvu_79_splat'); os.makedirs(OUT + '/plans', exist_ok=True)
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/'
SITE = ST + 'lessons/mvu_79_splat/'
MEDIA = ST + 'media/mvu_79_splat/'
VIDEO = {'pets': ST + 'lessons/mvu_79/video/pets_20261203_v2.mp4', 'shrek': ST + 'lessons/mvu_79/video/shrek_20261203_v2.mp4'}
PLAN_DOCX, PLAN_PDF = SITE + 'plans/mvu_79_splat_plan_20261216c.docx', SITE + 'plans/mvu_79_splat_plan_20261216c.pdf'

# ── чек-лист Анны (Demo 7-9 Assessment chart): SM1 Unit 0 и девять модулей SM1–SM3 ──
CHECKLIST = [
    ('SM1 · Unit 0', 'Super Minds 1, Unit 0', [('read', 'Умеет читать самые простые слова'), ('colours', 'Знает названия цветов'), ('count', 'Знает счёт 1–10')]),
    ('SM1 · Units 1–3', 'Super Minds 1, Units 1–3', [('toys', 'Школьные вещи, игрушки'), ('prep', 'In / on / under'), ('like', 'I like / I don’t like')]),
    ('SM1 · Units 4–6', 'Super Minds 1, Units 4–6', [('num20', 'Числа 11–20'), ('psiyou', 'Present Simple (I, you)'), ('there', 'There is / are (утверждения), have got')]),
    ('SM1 · Units 7–9', 'Super Minds 1, Units 7–9', [('hasgot', 'Has got, одежда'), ('pcont', 'Present Continuous'), ('body', 'Части тела')]),
    ('SM2 · Units 0–3', 'Super Minds 2, Units 0–3', [('routine', 'Повседневные дела, can / can’t'), ('pshe', 'Present Simple (he, she, it)'), ('places', 'Места в городе')]),
    ('SM2 · Units 4–6', 'Super Minds 2, Units 4–6', [('furniture', 'Мебель'), ('face', 'Лицо'), ('wouldlike', 'Would like')]),
    ('SM2 · Units 7–9', 'Super Minds 2, Units 7–9', [('transport', 'Транспорт'), ('likeing', 'Like + -ing'), ('sport', 'Спорт')]),
    ('SM3 · Units 0–3', 'Super Minds 3, Units 0–3', [('daily', 'Повседневные дела'), ('haveto', 'Have to'), ('freq', 'Наречия частоты действия')]),
    ('SM3 · Units 4–6', 'Super Minds 3, Units 4–6', [('waswere', 'Was / were'), ('compar', 'Comparatives and superlatives'), ('goingto', 'Going to')]),
    ('SM3 · Units 7–9', 'Super Minds 3, Units 7–9', [('pastreg', 'Past Simple regular'), ('pastirr', 'Past Simple irregular'), ('weather', 'Weather')]),
]
TOPIC_RU = {'read': 'чтение простых слов', 'colours': 'цвета', 'count': 'счёт 1–10', 'toys': 'школьные вещи и игрушки', 'prep': 'in / on / under',
            'like': 'I like / I don’t like', 'num20': 'числа 11–20', 'psiyou': 'Present Simple (I, you)', 'there': 'there is / are, have got',
            'hasgot': 'has got, одежда', 'pcont': 'Present Continuous', 'body': 'части тела', 'routine': 'повседневные дела, can / can’t',
            'pshe': 'Present Simple (he, she, it)', 'places': 'места в городе', 'furniture': 'мебель', 'face': 'лицо', 'wouldlike': 'would like',
            'transport': 'транспорт', 'likeing': 'like + -ing', 'sport': 'спорт', 'daily': 'повседневные дела (SM3)', 'haveto': 'have to',
            'freq': 'наречия частоты', 'waswere': 'was / were', 'compar': 'сравнительная и превосходная степень', 'goingto': 'going to',
            'pastreg': 'Past Simple (правильные глаголы)', 'pastirr': 'Past Simple (неправильные глаголы)', 'weather': 'погода'}
PASS = 4   # модуль пройден, если 4 из 6 и больше — как в 4–6 и 13+

# ── квиз в лесу (игра Анны «Demo 7-9», вопрос 10 про лицо добавлен 03.12, «76 вопрос в квизе») ──
QUIZ = [
    ('quiz/q1_cakes12', ['Eleven cakes.', 'Twenty cakes.', 'Twelve cakes.'], 2, ['num20']),
    ('quiz/q2_football', ['I play football on Mondays.', 'I plays football on Mondays.', 'I play volleyball on Mondays.'], 0, ['psiyou', 'sport']),
    ('quiz/q3_monsters', ['There is three monsters on the sofa.', 'There are three monsters on the sofa.', 'There are three monsters on the bed.'], 1, ['there', 'furniture']),
    ('quiz/q4_shorts', ['They are wearing shorts and T-shirts.', 'They are wearing shorts and dresses.', 'They are wearing jackets and sweaters.'], 0, ['hasgot']),
    ('quiz/q5_game', ['Is they play a game now?', 'Are they play a game now?', 'Are they playing a game now?'], 2, ['pcont']),
    ('quiz/q6_monster', ['The blue monster has got three legs and one eye.', 'The blue monster has got three eyes and two heads.', 'The blue monster has got one arm and two fingers.'], 0, ['body']),
    ('quiz/q7_getup', ['She gets up at 8 o’clock.', 'She has breakfast at 8 o’clock.', 'She gets dressed at 8 o’clock.'], 0, ['routine', 'pshe']),
    ('quiz/q8_bed', ['He goes to bed at 8 o’clock.', 'He go to bed at 8 o’clock.', 'He doesn’t go to bed at 8 o’clock.'], 2, ['pshe']),
    ('quiz/q10_face', ['She has got green eyes and a big nose.', 'She has got blue eyes and a small nose.', 'She has got blue eyes and big ears.'], 1, ['face']),
    ('quiz/q9_playground', ['It’s a hospital.', 'It’s a playground.', 'It’s a swimming pool.'], 1, ['places']),
]
AUTO = {t for q in QUIZ for t in q[3]} | {'hasgot'}

SCREEN_RU = {'hello': 'Привет', 'sign': 'Указатель: чтение', 'count': 'Карта: считаем домики', 'map': 'Карта',
             'library': 'Замок: библиотека', 'clue_house': 'Подсказка: домик', 'town': 'Город', 'tom': 'Город: где Том?',
             'clue_tree': 'Подсказка: ёлочка', 'forest': 'Лес', 'quiz': 'Лес: квиз', 'clue_wizard': 'Подсказка: дом волшебника',
             'wizard': 'Дом волшебника', 'pets': 'Мультфильм: Pets (слабым)', 'shrek': 'Мультфильм: Shrek (сильным, SM3)',
             'clue_skates': 'Подсказка: коньки', 'river': 'Замёрзшая река: сокровище', 'bye': 'Финал'}
P = lambda q, a='', *t: dict(q=q, a=a, topics=list(t))
PROMPTS = {
    'hello': [P('This is Penguin! He’s got a map of the magic town. There’s a lost treasure — a whole year of Splat toothpaste! Let’s help him find it! На экране только карта и пингвинёнок — историю рассказываете вы.', '—'),
              P('Hi! What’s your name? How old are you? How are you?', 'I’m Masha. / I’m eight. / I’m fine.')],
    'sign': [P('Do you know English letters? Read! (Next — появятся буквы)', 'A, C, R, W'),
             P('Read the words! (Next — слова; одно из четырёх — нет базовых навыков чтения)', 'cat, pine, tree, house', 'read'),
             P('Read! Where do we go — left or right? (Next — предложение)', 'Go left to the magic land! / Left!', 'read')],
    'count': [P('What is it? (на карте: a bird, a cat, a house)', 'It’s a house. / It’s a bird.'),
              P('What colour are the houses? (blue, yellow)', 'Blue. / Yellow.', 'colours'),
              P('How many blue houses? How many houses are there in the village? (нажимайте на домики — появится число)', 'Five. / Five.', 'count')],
    'map': [P('Penguin says: Where do we go next? Look at the clue! (подсказка — картинка на карточке справа; ребёнок догадывается и нажимает место на карте, Next — туда)', 'To the town! / To the forest!')],
    'library': [P('Look, a bottle! Open the bottle! Read! Let’s match the words and the books! (Next — бутылка открывается, на записке 📚: внизу появятся слова-таблички, их кладём на книги)', '—'),
                P('What is it? Read! (сначала прочитать все слова)', 'Dog, frog, bird…', 'read', 'toys'),
                P('Have you got a pet? Have you got a cat? A dog? A frog?', 'Yes, I have. / I’ve got a dog.', 'there'),
                P('Has your friend got a cat? A dog?', 'Yes, he has. / She has got a dog.', 'hasgot'),
                P('Can you swim? Can the bird / dog / frog swim?', 'Yes, I can. / No, it can’t.', 'routine'),
                P('Do you like eggs? What food do you like?', 'Yes, I do. / I like cake.', 'like'),
                P('Would you like a cake?', 'Yes, please. / I’d like a cake.', 'wouldlike')],
    'clue_house': [P('Look! A clue! What is it? Where do we go? (на экране домик: идём в город)', 'A house! To the town!')],
    'town': [P('What is it? (book, pencil) — обведите в Zoom', 'It’s a book. / It’s a pencil.', 'toys'),
             P('Do you like this book? Do you like cats? Dogs?', 'I like cats. / I don’t like dogs.', 'like'),
             P('Where is the ball? Is it in the water? Where is the dog — on the chair or under the chair?', 'In the water. / On the chair.', 'prep'),
             P('What is it doing? (кошка, уточка, птичка)', 'It’s eating. / It’s swimming. / It’s drinking.', 'pcont'),
             P('What do you like doing?', 'I like swimming.', 'likeing'),
             P('What is it? How do you go to school? What is the girl doing? (обведите автобус, машину, девочку на велосипеде)', 'It’s a bus. / By car. / She’s riding a bike.', 'transport'),
             P('Next — на крыше бутылка. Where is the bottle? Open it! Let’s find Tom! (на записке 🔍)', 'On the roof. / On the house.', 'prep')],
    'tom': [P('Listen! Where is Tom? (в записи только описание; 🔊 — ещё раз; ребёнок показывает мальчика)', 'Урок считает сам.'),
            P('What’s he wearing? (про других мальчиков)', 'He’s wearing a green hat and a red jacket.', 'hasgot')],
    'clue_tree': [P('Tom gives us a clue! What is it? Where do we go? (на экране ёлочка: идём в лес)', 'A tree! To the forest!')],
    'forest': [P('This is the forest! Where is the bottle? Open it! The forest is dark! Answer the questions and find the way! (на записке ❓)', 'Behind the tree. / Next to the tree.', 'prep')],
    'quiz': [P('Read the answers! Which one is right? (A, B или C — ребёнок называет или нажимает)', 'Баллы ставит игра.', 'read'),
             P('Do you play football? What sport do you like?', 'Yes, I do. / I like swimming.', 'sport'),
             P('What can you see in your room? (sofa, bed, chair)', 'There is a bed.', 'furniture')],
    'clue_wizard': [P('Look! A clue! What is it? Who lives there? (на экране дом волшебника)', 'A wizard’s house! A wizard!')],
    'wizard': [P('This is the wizard’s house! Look, Penguin is brushing his teeth! Do you brush your teeth? Is Penguin big or small? (нажмите на пингвинёнка — чистит зубы)', 'Yes, I do. / He’s small.'),
               P('What can you see in the room? (armchair, rug, mirror, fireplace)', 'It’s an armchair.', 'furniture'),
               P('Which cartoon? «Pets» — слабым, «Shrek» — сильным (темы SM3).', '—')],
    'pets': [P('What colour is it? What is it? Is he happy or sad? Big or small? How many…?', 'It’s white. / It’s a dog. / He’s happy.', 'colours'),
             P('Has she got a …? Have you got a …?', 'Yes, she has. / I’ve got a cat.', 'hasgot'),
             P('Do you like cats? Do you like spiders?', 'I like cats. / I don’t like spiders.', 'like'),
             P('Has he got big eyes? (лица героев)', 'Yes, he has.', 'face'),
             P('Не обязательно смотреть целиком: после мультфильма Next — последняя подсказка.', '—')],
    'shrek': [P('(0:29) What does Shrek do in the morning? What do you have to do in the morning?', 'He has a shower. / I have to get up.', 'daily', 'haveto'),
              P('How often do you brush your teeth?', 'Twice a day. / Always.', 'freq'),
              P('(0:31–0:50) Was Shrek in the forest? Was he in the house?', 'Yes, he was. / No, he wasn’t.', 'waswere'),
              P('Who is funnier — Donkey or Shrek? Who is the tallest character?', 'Donkey is funnier. / Shrek is the tallest.', 'compar'),
              P('(0:51–1:10) What is the dragon going to do? What is Shrek going to do with the princess?', 'It’s going to fly.', 'goingto'),
              P('(1:10–1:30) What did Shrek do? — после показа действий', 'He ate / ran / walked / fought.', 'pastreg', 'pastirr'),
              P('(1:30–конец) What’s the weather like in this scene?', 'It’s sunny.', 'weather')],
    'clue_skates': [P('The last clue! What is it? Where do we go? (на экране коньки: идём на замёрзшую реку)', 'Skates! To the river!')],
    'river': [P('The river is frozen! What is Penguin doing? (катается на коньках рядом с сундуком) Can you skate?', 'He’s skating. / Yes, I can.'),
              P('Look! Penguin’s treasure is on the ice! Open the box! Are you happy? (нажатие на сундук или Next — открывается)', 'Yes, I am!'),
              P('How many toothpastes? Let’s count!', 'Seven!', 'count'),
              P('Would you like a toothpaste?', 'Yes, please!', 'wouldlike'),
              P('Did you like the lesson? Give it stars! (ребёнок сам нажимает звёзды)', '—')],
    'bye': [P('Well done! See you soon! Did you like it? (по-русски: что понравилось, что нет). Позовите родителя!', '—')],
}
NOTE = {'map': 'Порядок: замок → город → лес → дом волшебника → река. Ничего не светится: справа карточка с подсказкой, ребёнок сам догадывается, куда идти. Не то место — оно качается, появляется ✗ (скажите: Not here!). Пройденные — с галочкой. Next ведёт в верное место.',
        'quiz': 'Квиз урок считает сам: верно с первой попытки — балл. Слабым можно сразу «⏭ Skip» — подсказка выдастся.',
        'tom': 'Тома урок считает сам: угадал с первой попытки — балл за одежду.',
        'shrek': 'Задавайте по порядку, пока ребёнок отвечает; не знает темы — дальше не продолжайте.'}
ALL = {t for _, _, ts in CHECKLIST for t, _ in ts}
used = {t for ps in PROMPTS.values() for p in ps for t in p['topics']} | AUTO
if ALL - used: sys.exit('!! темы без вопроса: ' + str(ALL - used))

# ── картинки: всё, что упомянуто в шаблоне и квизе, должно лежать в media/mvu_79_splat ──
tpl = open(os.path.join(HERE, 'template.html')).read()
names = set(re.findall(r"'((?:bg|obj|quiz)/[a-z0-9_]+)'", tpl)) | {q[0] for q in QUIZ}
names |= {'obj/' + w for w in 'dog frog bird cake egg ball kite kitchen bedroom house tom_v3 boy_green_hat_v3 boy_blue_jacket_v3'.split()}
names = {n for n in names if not n.endswith('_')}
missing = sorted(n for n in names if not os.path.exists(os.path.join(REPO, 'media', 'mvu_79_splat', n + '.webp')))
if missing: sys.exit('!! нет картинок: ' + str(missing))
AUD = os.path.join(HERE, 'audio')
audio = {f[:-4]: 'data:audio/mpeg;base64,' + base64.b64encode(open(os.path.join(AUD, f), 'rb').read()).decode() for f in sorted(os.listdir(AUD)) if f.endswith('.mp3')}

# ── план урока ──
rows = []
PLAN_TOPICS = {'Указатель': ['read'], 'Карта: домики': ['colours', 'count'], 'Библиотека': ['read', 'toys', 'there', 'hasgot', 'routine', 'like', 'wouldlike'],
               'Город': ['prep', 'toys', 'like', 'pcont', 'likeing', 'transport'], 'Где Том?': ['hasgot'],
               'Квиз на тропинке': ['read', 'num20', 'psiyou', 'sport', 'there', 'furniture', 'hasgot', 'pcont', 'body', 'routine', 'pshe', 'face', 'places'],
               'Мультфильм: Pets': ['colours', 'hasgot', 'like', 'face'],
               'Мультфильм: Shrek': ['daily', 'haveto', 'freq', 'waswere', 'compar', 'goingto', 'pastreg', 'pastirr', 'weather'],
               'Сокровище': ['count', 'wouldlike']}
TNAME = {t: n for _, _, ts in CHECKLIST for t, n in ts}
plan_cov = set()
def row(step, do, tl, ru, exp):
    ts = PLAN_TOPICS.get(step, []); plan_cov.update(ts)
    chk = ('<div class="chk">✅ Чек-лист: ' + ' · '.join(TNAME[t] for t in ts) + '</div>') if ts else ''
    rows.append(f'<tr><td class="st">{step}</td><td>{do}{chk}</td><td class="tl">{tl}</td><td class="sa">{exp}</td></tr>')
def part(t): rows.append(f'<tr class="part"><td colspan="4">{t}</td></tr>')
N = '<b>Next:</b> '
row('1. Привет', 'На экране пингвинёнок с картой, текста на экране нет — историю рассказываете вы: пингвинёнок нашёл карту волшебного города, там спрятано сокровище, и он просит помочь его найти. Пингвинёнок будет с нами на каждом экране. Поздоровайтесь, узнайте имя. Скажите, что сегодня урок-приключение и оценок не будет; если ребёнок чего-то не знает, можно сказать «I don’t know». Узнайте, с чего он занимается: телефон, планшет, компьютер. Включите демонстрацию экрана со звуком.',
    'This is Penguin! He’s got a map of the magic town. Let’s help him find the treasure! Hi! My name is … What’s your name? How old are you? How are you?', 'Это пингвинёнок! У него карта волшебного города. Поможем ему найти сокровище! Привет! Меня зовут … Как тебя зовут? Сколько тебе лет? Как дела?', 'I’m Masha. I’m eight. I’m fine.')
row('Указатель', 'Проверяем чтение. Спросите, знает ли ребёнок английские буквы и умеет ли читать. ' + N + 'по очереди появляются буквы, слова и предложение. Прочитал одно слово из четырёх — базовых навыков чтения нет: ставьте 0 и дальше ведите урок в обучающем стиле (см. рамку вверху).',
    'Do you know English letters? Read! Read the words! Where do we go — left or right?', 'Ты знаешь английские буквы? Прочитай! Прочитай слова! Куда нам идти — налево или направо?', 'A, C, R, W. Cat, pine, tree, house. Go left to the magic land!')
row('Карта: домики', 'Рассмотрите карту волшебной страны. Ребёнок считает домики — нажмите на домик, над ним появится число. ' + N + 'следующий домик.',
    'Look! What is it? What colour is it? How many blue houses? How many houses are there in the village? How many pink houses?', 'Что это? Какого цвета? Сколько синих домиков? Сколько домиков в деревне? А розовых?', 'It’s a house. Blue. Five. Five. Two.')
part('🗺 КАРТА — порядок мест: замок → город → лес → дом волшебника → река')
row('Карта', 'Подсветки нет. Справа карточка с подсказкой, полученной на прошлом месте (в начале её нет — идём в замок). Спросите, куда идти дальше: ребёнок догадывается по картинке и нажимает место на карте. Верное — карта приближается, неверное — место качается, появляется ✗ (скажите: Not here!). Пройденные места — с галочкой, подсказки собираются в строку вверху слева. ' + N + 'в верное место. Кнопка «🗺 Map» внизу слева в любой момент возвращает на карту.',
    'Where is Penguin’s treasure? Let’s go! Look at the clue! Where do we go next?', '', 'To the castle! To the town!')
part('🏰 1. ЗАМОК — подсказка: домик')
row('Библиотека', 'На полу бутылка с запиской: ребёнок «открывает» её (нажатие), на записке 📚. Скажите: Let’s match the words and the books! Объясните задание: в двух шкафах стоят книги с картинками на обложках, на ковре лежат слова — каждое слово ставим названием на свою книгу. Сначала попросите прочитать все слова. Все десять слов лежат на ковре сразу: ребёнок нажимает слово, потом книгу. Задавайте вопросы по словам. Когда все слова на местах — конфетти, скажите: Well done! '
    + N + 'открыть бутылку, закрыть записку, потом следующая книга встаёт на место. «⏭ Skip» — сразу к подсказке.',
    'Look, a bottle! Open the bottle! What is it? Read! Have you got a pet? Has your friend got a dog? Can you swim? Can a frog swim? Do you like eggs? Would you like a cake?',
    'Смотри, бутылка! Открой её! Что это? Прочитай! У тебя есть питомец? А у друга? Ты умеешь плавать? А лягушка? Ты любишь яйца? Хочешь торт?',
    'Dog, frog… I’ve got a cat. Yes, I can. It can swim. I like eggs. Yes, please.')
row('Подсказка', 'На экране крупно подсказка — домик. Скажите: A clue! ' + N + 'на карту, эта картинка будет на карточке справа — идём в город.', 'Look! A clue! What is it? Where do we go?', '', 'A house! To the town!')
part('🏘 2. ГОРОД — подсказка: ёлочка')
row('Город', 'Сначала рассматриваем весь город: на экране ничего не подсвечивается — обводите предметы, зверей и транспорт сами (комментирование в Zoom) и спрашивайте про каждого: мяч, уточка, собака, кошка, птичка, книга, карандаш, автобус, машина, девочка на велосипеде. Когда закончили — Next: на крыше появляется бутылка, ребёнок говорит, где она, и открывает. На записке 🔍: скажите (Find Tom!), что здесь живёт мальчик Том, он знает дорогу к сокровищу; урок сам переходит к заданию «Где Том?». '
    + N + 'показать бутылку, открыть её, закрыть записку — и сразу «Где Том?».',
    'Where is the bottle? What is it? Do you like this book? Do you like cats? Where is the ball? Where is the dog? What is it doing? What do you like doing? What is it? How do you go to school? What is the girl doing?',
    '',
    'On the roof. It’s a book. I like cats. In the water. On the chair. It’s eating / swimming / drinking. I like swimming. It’s a bus. By car. She’s riding a bike.')
row('Где Том?', 'Сначала скажите сами: «Listen! Where is Tom?» — звучит запись: «Tom is wearing a red hat and a green jacket». Три мальчика лепят снеговиков; у двух других те же цвета, но в другом сочетании — по одному цвету не угадать. Ребёнок показывает Тома (🔊 — послушать ещё раз). Урок считает сам: угадал с первой попытки — балл за одежду. Спросите, во что одеты другие мальчики. '
    + N + 'послушать, ещё Next — показать Тома. «⏭ Skip» — сразу к подсказке.',
    'Listen! Where is Tom? What’s he wearing?', 'Послушай! Где Том? Во что он одет?', 'Here! He’s wearing a green hat and a red jacket.')
row('Подсказка', 'На экране крупно подсказка — ёлочка в снегу. ' + N + 'на карту: идём в лес.', 'Tom gives us a clue! What is it? Where do we go?', '', 'A tree! To the forest!')
part('🌲 3. ЛЕС — подсказка: дом волшебника')
row('Лес', 'Бутылка у большого дерева. На записке ❓: скажите (This is the forest!), что в лесу темно, верные ответы освещают дорогу. ' + N + 'бутылка, записка, потом квиз.',
    'Where is the bottle? Open it! The forest is dark! Answer the questions and find the way!', '', 'Behind the tree. / Next to the tree.')
row('Квиз на тропинке', 'Десять вопросов: картинка и три ответа A, B, C. Ребёнок сам читает варианты и выбирает — нажатием, через удалённое управление или называет букву. За верный ответ на тропинке загорается камень. Урок считает баллы сам: верно с первой попытки. После квиза — подсказка. '
    + N + 'показать верный ответ (без балла). Ребёнку трудно — «⏭ Skip»: сразу к подсказке.',
    'Read the answers! Which one is right? Do you play football? What sport do you like? What can you see in your room?',
    'Прочитай ответы! Какой правильный? Ты играешь в футбол? Какой спорт любишь? Что есть у тебя в комнате?',
    'Nineteen cakes. I play football on Mondays. … It’s a playground.')
row('Подсказка', 'На экране крупно подсказка — дом волшебника. ' + N + 'на карту: идём к волшебнику.', 'Look! A clue! What is it? Who lives there?', 'Подсказка! Что это? Кто там живёт?', 'A wizard’s house! A wizard!')
part('🧙 4. ДОМ ВОЛШЕБНИКА — подсказка: коньки')
row('Дом волшебника', 'Пингвинёнок зашёл к волшебнику и чистит зубы пастой Splat — нажмите на него. В волшебном зеркале два мультфильма — выберите один. ' + N + 'пингвинёнок чистит зубы, потом «Pets».',
    'This is the wizard’s house! Look at Penguin! Is he big or small? What is he doing? He’s brushing his teeth! What can you see in the room? Let’s see what pets do when their owners go out!',
    'Посмотри на пингвинёнка! Он большой или маленький? Что он делает? Чистит зубы! Что есть в комнате? Посмотрим, что делают питомцы, когда хозяев нет дома!',
    'It’s small. He’s brushing his teeth. It’s an armchair.')
row('Мультфильм: Pets', 'Вариант для слабых. Останавливайте видео и задавайте только те вопросы, на которые ребёнок может ответить. Смотреть до конца не нужно. ' + N + 'к подсказке.',
    'What colour is it? What is it? Is he happy or sad? Big or small? How many…? Has she got a …? Have you got a …? Do you like cats? Do you like spiders?',
    'Какого цвета? Что это? Он весёлый или грустный? Большой или маленький? Сколько? У неё есть…? А у тебя? Ты любишь кошек? А пауков?',
    'It’s white. It’s a dog. He’s happy. Yes, she has. I like cats.')
row('Мультфильм: Shrek', 'Вариант для сильных — проверяет темы SM3; подходит и если ребёнок быстро прошёл основное. Идите по вопросам по порядку; когда понятно, что темы ребёнок не знает, дальше не продолжайте. ' + N + 'к подсказке.',
    '(0:29) What does Shrek do in the morning? What do you have to do in the morning? How often do you brush your teeth? (0:31–0:50) Was Shrek in the forest? Was he in the house? Who is funnier — Donkey or Shrek? Who is the tallest? (0:51–1:10) What is the dragon going to do? (1:10–1:30) What did Shrek do? (1:30–конец) What’s the weather like?',
    'Что Шрек делает утром? Что ты должен делать утром? Как часто чистишь зубы? Шрек был в лесу? Кто смешнее? Кто самый высокий? Что собирается сделать дракон? Что делал Шрек? Какая погода?',
    'He has a shower. I have to get up. Twice a day. Yes, he was. Donkey is funnier. It’s going to fly. He ran. It’s sunny.')
row('Подсказка', 'На экране крупно подсказка — коньки. ' + N + 'на карту: идём на замёрзшую реку.', 'The last clue! What is it? Where do we go?', 'Последняя подсказка! Что это? Куда идём?', 'Skates! To the river!')
part('⛸ 5. ЗАМЁРЗШАЯ РЕКА — сокровище: годовой запас Splat Kids')
row('Замёрзшая река', 'Река замёрзла, лёд крепкий. Посередине на льду стоит подарочный сундук — сокровище пингвинёнка, годовой запас Splat Kids; пингвинёнок катается рядом на коньках. Спросите, что он делает и умеет ли ребёнок кататься. Нажмите на сундук — откроется, тюбики пасты вылетают из него по одному, на каждом сразу цифра — считайте вместе с вылетом (One, two, three…). Потом ребёнок сам ставит уроку от 1 до 5 звёзд. ' + N + 'открыть сундук (тюбики вылетят сами, с цифрами), потом звёзды.',
    'The river is frozen! What is Penguin doing? Can you skate? Look! Penguin’s treasure! A year of Splat Kids! Are you happy? How many toothpastes? Let’s count! Would you like a toothpaste? Did you like the lesson? Give it stars!',
    'Река замёрзла! Что делает пингвинёнок? Ты умеешь кататься на коньках? Смотри, сокровище пингвинёнка — паста Splat Kids на целый год! Ты рад? Сколько тюбиков? Считаем! Хочешь тюбик? Тебе понравился урок? Поставь звёзды!',
    'He’s skating. Yes, I can. Yes, I am! Seven! Yes, please!')
row('🎉 Финал', 'Спросите по-русски, что понравилось и что нет. Обязательно позовите родителя — родитель может подключиться к Zoom, если его нет дома. Отчёт — внизу окна ✅. Дальше — продающая часть.',
    'Well done! You found Penguin’s treasure! Brush your teeth every day! Bye-bye!', 'Молодец! Ты нашёл сокровище пингвинёнка! Чисти зубы каждый день! Пока!', '—')
if ALL - plan_cov: sys.exit('!! темы чек-листа, которых нет в плане: ' + str([TNAME[t] for t in ALL - plan_cov]))
MUST = [
    ('Окна', 'На первом экране вверху две кнопки: ✅ открывает чек-лист, 📋 — этот план. Откройте оба до начала урока — дальше кнопок на экране нет, чтобы не мешать ребёнку. Окна отдельные: держите их у себя, ученику показывайте только экран урока (демонстрация экрана со звуком). Закрыли окно посреди урока — нажмите на клавиатуре C (чек-лист) или P (план), раскладка любая. В чек-листе сразу впишите имя, пол и возраст — они попадут в отчёт.'),
    ('Как идёт урок', 'Ищем сокровище пингвинёнка — годовой запас пасты и щёток Splat Kids — в зимней волшебной стране. Главный герой — пингвинёнок: он нашёл карту волшебного города и просит помочь найти сокровище; он есть на каждом экране. Места строго по порядку: замок → город → лес → дом волшебника → река. На карте ничего не светится: справа карточка с последней подсказкой (домик, ёлочка, дом волшебника, коньки), ребёнок сам догадывается, куда идти. На экранах нет надписей и инструкций — всё, что говорить, есть в этом плане. В каждом месте бутылка с запиской — на ней только значок (📚, 🔍, ❓); само задание объясняете вы. Все вопросы и реплики — в этом плане и в рамке «Сейчас на экране» окна ✅.'),
    ('Кнопка Next', 'Ведите урок кнопкой Next — она делает следующий шаг в сцене: открывает бутылку, ставит слово на книгу, показывает верный ответ в квизе. Можно нажимать и на сами предметы — тогда Next пропустит сделанное. В плане у каждого шага написано, что делает Next.'),
    ('Кнопка Skip', 'Кнопка «⏭ Skip» внизу слева есть на каждом экране, кроме приветствия и прощания. Она пропускает весь текущий экран целиком: подсказка выдаётся сразу, урок идёт дальше. В чек-лист пропущенное не идёт — тема остаётся неотмеченной, как будто её не спрашивали. Нужна, когда не хватает времени или видно, что ребёнок тему не знает.'),
    ('Если ребёнок не читает', 'Чтение проверяем на указателе, на книгах в библиотеке и в квизе. Если ребёнок не читает, все остальные задания всё равно проходим, но в обучающем стиле: вы сами читаете и задаёте вопросы, помогаете. Если ребёнок не с нуля (минимум Super Minds 1, Unit 4), но не читает — отчёт сам добавит: перед основной программой Reading Course Module 1.'),
    ('Слабый ученик', 'Если ребёнок совсем ничего не знает, не мучаем: проходим ту же историю в обучающем формате — вместо заданий спрашиваем про цвета (What colour is the house?), числа, простые слова, можно выучить названия мест на карте (castle, town, forest, river). Переключиться можно в любой момент. Сокровище находим всегда — даже с самыми слабыми.'),
    ('Мультфильм', 'В доме волшебника два мультфильма в зеркале: «Pets» — для слабых (простые вопросы), «Shrek» — для сильных (темы SM3). Показываем один, выбирает преподаватель. Вопросы с таймкодами — в рамке «Сейчас на экране» окна ✅.'),
    ('Летние курсы', 'Если менеджер передал, что ребёнок пришёл на летние курсы, проверяйте то, что в фокусе курса: курс чтения — везде просите прочитать слова; курс грамматики — просите озвучивать грамматические конструкции.'),
    ('Баллы', 'Устные ответы оцениваете вы: вверху чек-листа рамка «Сейчас на экране» — вопрос, ожидаемый ответ и кнопки 0 / 1 / 2. Квиз в лесу и «Где Том?» урок считает сам. Любой балл можно поменять прямо в таблице — ваш заменит посчитанный.'),
    ('Отчёт', 'Отчёт — внизу окна ✅: что ребёнок знает уверенно, с чем знаком, чего пока не знает и какой модуль ему рекомендуется (модуль пройден при 4 из 6 баллов и больше), а также звёзды, которые ребёнок поставил уроку. Отчёт можно править прямо в окне, потом «Скопировать отчёт». Обязательно позовите родителя.'),
]
PLAN_INNER = (
    '<h1 style="color:#4f2a9a;margin:4px 0 10px">🗺 План урока: Treasure Hunt (вводный урок 7–9)</h1>'
    f'<p class="dl"><a href="{PLAN_DOCX}" download>⬇ Скачать план (Word)</a><a class="pdf" href="{PLAN_PDF}" download>⬇ Скачать план (PDF)</a></p>'
    '<div class="must"><h2>❗ Как работать с уроком — прочитайте обязательно</h2>' + ''.join(f'<p><b>{h}.</b> {x}</p>' for h, x in MUST) + '</div>'
    '<table class="plan"><tr><th>Шаг</th><th>Что делать</th><th>Teacher’s language</th><th>Ожидаемые ответы</th></tr>' + ''.join(rows) + '</table>'
)
PLAN_STYLE = ('.must{background:#fff0ee;border:3px solid #d32f2f;border-radius:12px;padding:8px 18px 6px;margin:10px 0 16px}.must h2{margin:4px 0 8px;color:#c62828;font-size:18px}.must p{margin:6px 0;line-height:1.45}.ru{color:#555;font-style:normal}'
              'table.plan td.st{font-weight:700;white-space:nowrap}table.plan td.tl{color:#5a2d9a;font-style:italic;width:28%}'
              'table.plan td.sa{color:#1f5fa8;width:18%}table.plan tr.part td{background:#4f2a9a;color:#ffe07a;font-weight:700}.chk{margin-top:6px;font-size:12px;color:#4f2a9a;font-weight:600}')
PLAN_HEAD = ("body{font-family:'Segoe UI',Arial,sans-serif;background:#f4effb;color:#2a1a3a;padding:18px 22px;max-width:1200px;margin:0 auto;font-size:14px}"
             'table{border-collapse:collapse;width:100%;background:#fff}th,td{border:1px solid #d8cbee;padding:5px 8px;vertical-align:top}th{background:#7b4bd6;color:#fff;text-align:left}'
             '.dl a{display:inline-block;margin:0 8px 10px 0;padding:8px 16px;border-radius:10px;background:#7b4bd6;color:#fff;font-weight:700;text-decoration:none}.dl a.pdf{background:#e8631a}')

D = dict(media=MEDIA, v2=[], audio=audio, video=VIDEO, pass_=PASS,
         quiz=[dict(img=i, opts=o, ok=k, topics=t) for i, o, k, t in QUIZ],
         checklist=[dict(title=t, prog=p, topics=[[i, n] for i, n in ts]) for t, p, ts in CHECKLIST],
         topic_ru=TOPIC_RU, prompts=PROMPTS, screen_ru=SCREEN_RU, note=NOTE, preload=sorted(names))
D['pass'] = D.pop('pass_')
AW = {}
for q in QUIZ:
    for t in q[3]: AW.setdefault(t, []).append('quiz')
AW.setdefault('hasgot', []).append('tom')
D['autowhere'] = {t: sorted(set(v)) for t, v in AW.items()}
D['mw_html'] = open(os.path.join(HERE, 'manager.html')).read()
D['plan_html'] = ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — Treasure Hunt 7–9</title><style>'
                  + PLAN_HEAD + PLAN_STYLE + '</style></head><body>' + PLAN_INNER + '</body></html>')
page = tpl.replace('/*DATA*/null', json.dumps(D, ensure_ascii=False).replace('</', '<\\/'))
open(os.path.join(OUT, 'index.html'), 'w').write(page)
print('index.html', len(page) // 1024, 'KB,', len(names), 'картинок,', len(audio), 'фраз')

plan_html = ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — Treasure Hunt 7–9</title><style>'
             'body{font-family:Arial,sans-serif;color:#2a1a3a;font-size:11pt}table{border-collapse:collapse;width:100%}'
             'th,td{border:1px solid #bfb3d6;padding:4px 6px;vertical-align:top}th{background:#7b4bd6;color:#fff}' + PLAN_STYLE + '</style></head><body>'
             + re.sub(r'<p class="dl">.*?</p>', '', PLAN_INNER) + '</body></html>')
open(os.path.join(OUT, 'plans', 'mvu_79_splat_plan_20261216c.html'), 'w').write(plan_html)
if '--docs' in sys.argv:
    d = os.path.join(OUT, 'plans')
    subprocess.run(['soffice', '--headless', '--convert-to', 'docx:MS Word 2007 XML', '--outdir', d, os.path.join(d, 'mvu_79_splat_plan_20261216c.html')], check=True, capture_output=True)
    js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();"
          f"await p.goto('file://{d}/mvu_79_splat_plan_20261216c.html');await p.pdf({{path:'{d}/mvu_79_splat_plan_20261216c.pdf',format:'A4',landscape:true,printBackground:true,"
          "margin:{top:'10mm',bottom:'10mm',left:'10mm',right:'10mm'}});await b.close();})();")
    subprocess.run(['node', '-e', js], check=True)
    print(sorted(os.listdir(d)))
