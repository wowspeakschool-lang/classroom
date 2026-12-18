"""Сборка вводного урока 10–12 (Mystery) → lessons/mvu_1012_splat/index.html + план в lessons/mvu_1012_splat/plans/.
python3 builds/mvu_1012_splat/build.py            — урок и html плана
python3 builds/mvu_1012_splat/build.py --docs     — ещё Word (LibreOffice) и PDF (Playwright)
Перед сборкой — python3 builds/mvu_1012_splat/sobrat_template.py (после правки scenes.js).
Урок никуда не выкладываем сами: готовый HTML отдаём Анне файлом (решение 03.12.2026).
"""
import json, os, re, sys, base64, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(REPO, 'lessons', 'mvu_1012_splat'); os.makedirs(OUT + '/plans', exist_ok=True)
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/'
SITE = ST + 'lessons/mvu_1012_splat/'
MEDIA = ST + 'media/mvu_1012_splat/'
PLAN_NAME = 'mvu_1012_splat_plan_20261216b'
PLAN_DOCX, PLAN_PDF = SITE + f'plans/{PLAN_NAME}.docx', SITE + f'plans/{PLAN_NAME}.pdf'

# ── чек-лист Анны (Demo 10-12 Assessment chart): девять блоков GG1–GG3; чтение — отдельной строкой, в выбор программы не идёт ──
CHECKLIST = [
    ('Чтение', 'Reading Course Module 1', [('read', 'Читает вопросы и варианты сам')], True),
    ('GG1 · Units 0–2', 'Go Getter 1, Units 0–2', [('things', 'Everyday things and classroom objects'), ('tobe', 'To be (+ / −)'), ('countries', 'Countries and places')], False),
    ('GG1 · Units 3–5', 'Go Getter 1, Units 3–5', [('appearance', 'Appearance + body parts'), ('there', 'There is / are + prepositions of place'), ('can', 'Can / can’t')], False),
    ('GG1 · Units 6–8', 'Go Getter 1, Units 6–8', [('animals', 'Animals'), ('sport', 'Sport'), ('ps1', 'Present Simple (+ / − / ?)')], False),
    ('GG2 · Units 0–2', 'Go Getter 2, Units 0–2', [('food', 'Food and drink'), ('school', 'Places at school'), ('ps2', 'Present Simple (he / she, вопросы)')], False),
    ('GG2 · Units 3–5', 'Go Getter 2, Units 3–5', [('compar', 'Comparatives and superlatives'), ('pcont', 'Present Continuous'), ('town', 'Places in town + prepositions')], False),
    ('GG2 · Units 6–8', 'Go Getter 2, Units 6–8', [('past', 'Past Simple'), ('jobs', 'Jobs'), ('goingto', 'Be going to')], False),
    ('GG3 · Units 0–2', 'Go Getter 3, Units 0–2', [('psvspc', 'Present Simple vs Present Continuous'), ('shopping', 'Shopping'), ('personality', 'Personality adjectives')], False),
    ('GG3 · Units 3–5', 'Go Getter 3, Units 3–5', [('phones', 'Smartphones'), ('pastcont', 'Past Continuous'), ('tech', 'Technology')], False),
    ('GG3 · Units 6–8', 'Go Getter 3, Units 6–8', [('presperf', 'Present Perfect'), ('will', 'Will for predictions'), ('house', 'In the house')], False),
]
TOPIC_RU = {'read': 'чтение', 'things': 'предметы вокруг и школьные вещи', 'tobe': 'глагол to be', 'countries': 'страны и места',
            'appearance': 'внешность и части тела', 'there': 'there is / are и предлоги места', 'can': 'can / can’t',
            'animals': 'животные', 'sport': 'спорт', 'ps1': 'Present Simple (GG1)', 'food': 'еда и напитки', 'school': 'места в школе',
            'ps2': 'Present Simple (GG2)', 'compar': 'сравнительная и превосходная степень', 'pcont': 'Present Continuous',
            'town': 'места в городе и предлоги', 'past': 'Past Simple', 'jobs': 'профессии', 'goingto': 'be going to',
            'psvspc': 'Present Simple и Present Continuous', 'shopping': 'покупки', 'personality': 'черты характера',
            'phones': 'смартфоны', 'pastcont': 'Past Continuous', 'tech': 'технологии', 'presperf': 'Present Perfect',
            'will': 'will (предсказания)', 'house': 'дом и дела по дому'}
PASS = 4   # блок пройден, если 4 из 6 и больше — как в остальных вводных

# ── допрос: вопросы из слов (игра Анны «Criminal», Unjumble) ──
UNJUMBLE = [  # вопрос с пропуском ___, варианты, верный, темы (решение Анны 14.12: снова пропуски с вариантами)
    ('Where ___ you from?', ['are', 'is', 'do'], 0, ['tobe']), ('How old ___ you?', ['is', 'are', 'am'], 1, ['tobe']),
    ('What ___ your favourite school subject?', ['are', 'do', 'is'], 2, ['tobe']), ('___ you wear glasses?', ['Do', 'Are', 'Does'], 0, ['ps1']),
    ('Where ___ you yesterday?', ['was', 'were', 'did'], 1, ['past']), ('What food ___ you eat yesterday?', ['did', 'do', 'were'], 0, ['past']),
    ('What ___ you do?', ['are', 'does', 'do'], 2, ['ps1']), ('What ___ he like?', ['do', 'does', 'is'], 1, ['ps2'])]
# ── ответы подозреваемого: картинка-подсказка (замена колеса «Answers, answers», решение Анны 07.12) ──
ANSWERS = [('Where are you from?', ['obj/a_flag_v2']), ('How old are you?', ['obj/a_cake_v2', 'txt:26']), ('What is your favourite school subject?', ['obj/a_lab_v2']),
           ('Do you wear glasses?', ['txt:YES!']), ('Where were you yesterday?', ['obj/a_farm_v2']), ('What food did you eat yesterday?', ['obj/candy_v2']),
           ('What do you do?', ['obj/cook']), ('What do you like?', ['obj/elephant', 'obj/basketball'])]
# ── сейф: код из цифр (игра Анны «Crime 2»; «next to» заменено на «opposite», ответ Анны 07.12) ──
QUIZ = [  # картинка, вопрос, варианты, верный, цифра, темы, широкая картинка
    ('obj/runner', 'What is he doing?', ['He am running now.', 'He are running now.', 'He is running now.'], 2, '4', ['pcont'], False),
    ('obj/breakfast', 'Choose the correct sentence.', ['He eated breakfast yesterday.', 'He ate breakfast yesterday.', 'He eat breakfast yesterday.'], 1, '9', ['past'], False),
    ('obj/sleepy', 'What is he going to do?', ['He am going to sleep.', 'He is going to sleep.', 'He is go to sleep.'], 1, '2', ['goingto'], False),
    ('obj/boy_books', 'How many books has he got?', ['He has got a lot of books.', 'He have got many books.', 'He has got a few books.'], 0, '7', ['ps2'], False),
    ('bg/dogs', 'The brown dog is … than the grey dog.', ['taller', 'shorter', 'more tall'], 0, '1', ['compar'], True),
    ('bg/theatre_street', 'Where is the theatre?', ['The theatre is in front of the post office.', 'The theatre is opposite the post office.', 'The theatre is behind the post office.'], 2, '6', ['town'], True),
    ('obj/cat_fish', 'Which is true?', ['This cat can fly.', 'This cat can talk.', 'This cat can catch fish.'], 2, '3', ['can'], False),
    ('obj/elephant', 'Which is true?', ['It has got small ears and a short nose.', 'It has got big ears and a long nose.', 'It have got big ears and a long nose.'], 1, '5', ['appearance'], False),
    ('obj/cook', 'He always smiles and helps people. He is …', ['bossy', 'lazy', 'friendly'], 2, '8', ['personality'], False),
]
# ── психологический портрет (Speaking cards «Demo 10-12», только сильным) ──
PORTRAIT = [('What chores do you usually do at home? What chores do your family members do?', ['house', 'psvspc']),
            ('What are you doing right now? What do you usually do on Saturdays?', ['psvspc']),
            ('Which is better: shopping online or shopping in a mall? Why?', ['shopping']),
            ('Where did you go last summer? What did you do there?', ['past']),
            ('What were you doing yesterday at 7 p.m.? Were you using your phone? How?', ['pastcont', 'phones']),
            ('Have you ever cooked dinner for your family? What did you make?', ['presperf']),
            ('What kind of house would you like to live in?', ['house']),
            ('What will your life be like in 10 years? Will robots help you at home?', ['will', 'tech'])]
AUTO = {t for *_, ts in UNJUMBLE for t in ts} | {t for q in QUIZ for t in q[5]} | {'appearance'}

SCREEN_RU = {'hello': 'Привет', 'theft': 'Кража формулы', 'key': 'Улика: ключ', 'diff': 'What’s different?', 'interrogation': 'Допрос: вопросы',
             'answers': 'Ответы подозреваемого', 'safe': 'Сейф: код', 'password': 'Enter a password', 'lineup': 'Кто преступник?',
             'portrait': 'Портрет (сильным)', 'formula': 'Формула найдена', 'bye': 'Финал'}
P = lambda q, a='', *t: dict(q=q, a=a, topics=list(t))
PROMPTS = {
    'hello': [P('Hello! How are you? How old are you?', 'I’m fine. / I’m eleven.', 'tobe'),
              P('What do you like? What are your hobbies? Do you like detective stories?', 'I like football. / Yes, I do.', 'ps1'),
              P('Do you know Sherlock Holmes?', 'Yes, I do.')],
    'theft': [P('Расскажите историю: злой доктор украл из лаборатории формулу мгновенного изучения английского. Мы детективы — найдём её! Let’s start!', '—')],
    'key': [P('We found a key! What is it? Where is it? (нажмите на ключ — он уйдёт в строку улик)', 'It’s a key. / It’s on the street.', 'things')],
    'diff': [P('Let’s find the differences! Before there was a bottle on the table. Now there isn’t. (кнопка «Before / Now» переключает картинку; ребёнок называет, вы или он нажимаете на вещь; Next — следующий шаг)', 'Now there is a cap on the chair. There are gloves on the floor.', 'there'),
             P('What is it? What colour is it? How many gloves can you see?', 'It’s a cap. It’s black. There are two gloves.', 'things'),
             P('Is the mask in picture 2? Are the glasses in picture 1?', 'No, it isn’t. / No, they aren’t.', 'tobe'),
             P('Where is the candy? Where is the cap?', 'Under the table. / On the table.', 'there'),
             P('Let’s name our clues again! (Next — появится детектив)', 'Gloves, a mask, glasses, a cap, a candy.', 'things')],
    'interrogation': [P('Let’s make questions for the suspects! (нажимайте слова по порядку; неверное слово дрожит; Next — следующее слово, без балла)', 'Баллы ставит игра.'),
                      P('Read the question! (ребёнок читает собранный вопрос вслух)', 'Where are you from?', 'read')],
    'answers': [P('Answer for the suspect! Where are you from? (Next — следующий вопрос и картинка)', 'I’m from the UK.', 'countries'),
                P('How old are you?', 'I’m 26.', 'tobe'),
                P('What is your favourite school subject? Where do you have Chemistry?', 'Chemistry. / In the lab.', 'school'),
                P('Do you wear glasses?', 'Yes, I do.', 'ps1'),
                P('Where were you yesterday? What food did you eat yesterday?', 'I was on a farm. / I ate sweets.', 'past', 'food'),
                P('What do you do?', 'I’m a cook.', 'jobs'),
                P('What do you like? What does the suspect like?', 'I like elephants and basketball. / He likes basketball.', 'animals', 'sport', 'ps2'),
                P('Look at our clues! The suspect eats sweets and likes Chemistry — like our criminal!', '—')],
    'safe': [P('Take a pen and paper! A right answer gives a number — write it down! (ребёнок выбирает A, B или C; Next — показать верный ответ без балла)', 'Баллы ставит игра.'),
             P('Tell me the password!', 'Four, nine, two, seven, one, six, three, five, eight.')],
    'password': [P('Enter the password! (ребёнок набирает код комментированием или диктует вам; Next — следующая цифра)', 'Four, nine, two…')],
    'lineup': [P('Listen! Who is the criminal? (🔊 — ещё раз; урок считает сам)', 'Number three!'),
               P('What is he wearing? Has he got a beard? Is he tall or short?', 'He’s wearing a red jacket. / No, he hasn’t.', 'appearance'),
               P('He looks bossy. What is he like? Is he friendly? Are you bossy?', 'He’s bossy. / I’m friendly.', 'personality')],
    'portrait': [P(q, '—', *t) for q, t in PORTRAIT],
    'formula': [P('We found him! He gives us the glasses, the gloves and the candy! (Next — улики, формула, звёзды)', '—'),
                P('Are you happy? Did you like the lesson? Give it stars!', 'Yes, I am!')],
    'bye': [P('Что понравилось, что нет (по-русски). Позовите родителя!', '—')],
}
NOTE = {'interrogation': 'Вопросы урок считает сам: собран без ошибок — балл. Если ребёнок совсем не может — Next доставляет слова, попросите прочитать вопрос.',
        'safe': 'Код урок считает сам: верно с первой попытки — балл. Неверный ответ цифры не даёт.',
        'lineup': 'Преступника урок считает сам: угадал с первой попытки — балл за внешность.',
        'portrait': 'Только если ребёнок явно сильный и знает GG1–GG2: открывается папкой «🔒 SECRET FILE» на экране формулы.'}
ALL = {t for _, _, ts, _ in CHECKLIST for t, _ in ts}
used = {t for ps in PROMPTS.values() for p in ps for t in p['topics']} | AUTO
if ALL - used: sys.exit('!! темы без вопроса: ' + str(ALL - used))

tpl = open(os.path.join(HERE, 'template.html')).read()
names = set(re.findall(r"'((?:bg|obj)/[a-z0-9_]+)'", tpl)) | {q[0] for q in QUIZ} | {p for _, ps in ANSWERS for p in ps if not p.startswith('txt:')}
names |= {'obj/key_v3'} | {'obj/' + k for k in 'key gloves mask glasses cap candy'.split()}
missing = sorted(n for n in names if not os.path.exists(os.path.join(REPO, 'media', 'mvu_1012_splat', n + '.webp')))
if missing: sys.exit('!! нет картинок: ' + str(missing))
AUD = os.path.join(HERE, 'audio')
audio = {f[:-4]: 'data:audio/mpeg;base64,' + base64.b64encode(open(os.path.join(AUD, f), 'rb').read()).decode() for f in sorted(os.listdir(AUD)) if f.endswith('.mp3')}

# ── план урока ──
rows = []
PLAN_TOPICS = {'1. Привет': ['tobe', 'ps1'], 'Улика: ключ': ['things'], 'What’s different?': ['things', 'tobe', 'there'],
               'Допрос: вопросы': ['read', 'tobe', 'ps1', 'past'], 'Ответы подозреваемого': ['countries', 'tobe', 'school', 'ps1', 'past', 'food', 'jobs', 'animals', 'sport', 'ps2', 'pcont'],
               'Сейф: код': ['read', 'pcont', 'past', 'goingto', 'ps2', 'compar', 'town', 'can'], 'Кто преступник?': ['appearance', 'personality'],
               'Портрет преступника': ['house', 'psvspc', 'shopping', 'past', 'pastcont', 'phones', 'presperf', 'will', 'tech']}
TNAME = {t: n for _, _, ts, _ in CHECKLIST for t, n in ts}
plan_cov = set()
def row(step, do, tl, ru, exp):
    ts = PLAN_TOPICS.get(step, []); plan_cov.update(ts)
    chk = ('<div class="chk">✅ Чек-лист: ' + ' · '.join(TNAME[t] for t in ts) + '</div>') if ts else ''
    tlr = tl + (f'<br><span class="ru">{ru}</span>' if ru else '')
    rows.append(f'<tr><td class="st">{step}</td><td>{do}{chk}</td><td class="tl">{tlr}</td><td class="sa">{exp}</td></tr>')
def part(t): rows.append(f'<tr class="part"><td colspan="4">{t}</td></tr>')
N = '<b>Next:</b> '
part('🕵 НАЧАЛО')
row('1. Привет', 'Поздоровайтесь, назовите себя, узнайте имя. Проговорите, что это не обычный урок, а урок-приключение: оценок не будет, нужно понять, что ребёнок уже знает, и подобрать программу; если чего-то не знает — так и говорит, можно «I don’t know». Узнайте, с чего он занимается: телефон, планшет, компьютер. Если нужно, объясните комментирование в Zoom. Включите демонстрацию экрана со звуком.',
    'Hi! My name is … Today we have an adventure! Hello! How are you? How old are you? What do you like? What are your hobbies? Do you know Sherlock Holmes? Do you like detective stories?',
    'Привет! Меня зовут … Сегодня у нас урок-приключение: мы будем детективами и расследуем преступление!', 'I’m fine. I’m eleven. I like football. Yes, I do.')
row('Кража', 'Расскажите историю: в лаборатории пингвинёнка Splat Kids придумали секретную формулу новой зубной пасты. Её украли — скорее всего, сладкоежка, который не любит чистить зубы. Пингвинёнок грустит. Мы её вернём: выполняем задания, собираем улики и находим преступника. ' + N + 'к ключу.',
    'The secret toothpaste formula is gone! Let’s help Penguin!', 'Секретную формулу пасты украли! Давай поможем пингвинёнку её вернуть.', '—')
row('Улика: ключ', 'Как настоящие детективы, мы нашли ключ от лаборатории — преступник выронил его, когда убегал. Пингвинёнок-помощник показывает на ключ. Нажмите на ключ — он уйдёт в строку улик вверху слева. ' + N + 'ключ в строку улик, потом к лаборатории.',
    'Look! A clue! What is it? Where is it?', 'Смотри, улика! Что это? Где она?', 'It’s a key. It’s on the street.')
part('🔬 ЛАБОРАТОРИЯ')
row('What’s different?', 'Две картинки лаборатории рядом: «Before» — до кражи, «Now» — сейчас. Отличий шесть: формула со стола пропала, а преступник оставил пять вещей — перчатки на полу, маску и очки на столе, кепку на табурете, конфету у стола. Набор для опытов стоит на обеих картинках. Ребёнок называет отличие, нажимаете вы или он сам (комментирование); найденная улика улетает в строку наверху. '
    + N + 'следующее отличие, в конце появляется детектив.',
    'Find 6 differences! In picture 1 there is a mask, in picture 2 there isn’t a mask. What is it? What colour is it? How many gloves can you see? Where is the candy? Let’s name our clues again! Well done, detective!',
    'Найди 6 отличий! Что это? Какого цвета? Сколько перчаток? Где конфета? Назовём улики ещё раз! Молодец, детектив!',
    'There are six gloves in picture 1. There are four gloves in picture 2. There is a cap on the table. There is a candy under the table.')
part('🚨 ДОПРОС')
row('Допрос: вопросы', 'С уликами справились, нашли подозреваемых — их нужно допросить. Составляем вопросы: в вопросе пропуск, ребёнок выбирает слово из трёх (are / is / do, was / were / did…). Неверный вариант краснеет, верный встаёт в пропуск, ребёнок читает вопрос вслух. Восемь вопросов. Стрелками ‹ › можно вернуться к прошлому вопросу и разобрать ошибку. Совсем не получается — Next показывает верный ответ (без балла). '
    + N + 'следующее слово. «⏭ Skip» — сразу к ответам.',
    'Complete the questions! Let’s make the questions for the suspects! Read the question!', 'Дополни вопросы! Составим вопросы для подозреваемых! Прочитай вопрос!',
    'Where are you from? How old are you? What is your favourite school subject? Do you wear glasses? Where were you yesterday? What food did you eat yesterday? What do you do? What do you like?')
row('Ответы подозреваемого', 'Чтобы быть хорошим детективом, нужно встать на место преступника. Вы задаёте вопросы, ребёнок отвечает за подозреваемого полным предложением; подсказка — картинка на экране компьютера (вопрос там же). Сопоставьте с уликами: подозреваемый ел конфеты и любит химию. Затем — новая подсказка: сейф с видеозаписью камер, но у него секретный код. '
    + N + 'следующий вопрос с картинкой.',
    'Answer for the suspect! Where are you from? How old are you? What is your favourite school subject? Do you wear glasses? Where were you yesterday? What food did you eat yesterday? What do you do? What do you like? What does he like?',
    'Ответь за подозреваемого!',
    'I’m from the UK. I’m 26. Chemistry. Yes, I do. I was on a farm. I ate sweets. I’m a cook. I like elephants and basketball. He likes basketball.')
part('🔐 СЕЙФ')
row('Сейф: код', 'Чтобы открыть сейф, нужен код. Возьмите с ребёнком ручку и листок: верный ответ даёт цифру — записываем. Девять вопросов с картинкой и вариантами A, B, C; ребёнок сам читает и выбирает. Верный ответ — на кнопке появляется цифра и улетает в ячейку кода; неверный — кнопка дрожит, цифры нет. При необходимости помогайте наводящими вопросами. Урок считает сам: верно с первой попытки — балл. В конце: «Tell me the password!» '
    + N + 'показать верный ответ (без балла). «⏭ Skip» — сразу к паролю.',
    'Crack the code! Take a pen and paper! Let’s start! What is he doing? What is he going to do? Tell me the password!', 'Разгадай код! Бери ручку и листок! Скажи пароль!',
    'He is running now. He ate breakfast yesterday. He is going to sleep. He has got a lot of books. Taller. Behind the post office. This cat can catch fish. It has got big ears and a long nose. Friendly. — 4 9 2 7 1 6 3 5 8')
row('Enter a password', 'На сейфе клавиатура. Если у ребёнка есть комментирование — пусть наберёт код сам; если нет — диктует, набираете вы (код 492716358). Верно — сейф открывается; неверно — табло дрожит и очищается. ' + N + 'следующая цифра.',
    'Enter the password!', 'Введи пароль!', 'Four, nine, two, seven, one, six, three, five, eight.')
part('🕵 ПРЕСТУПНИК')
row('Кто преступник?', 'В сейфе видеозапись, эксперты составили по ней описание преступника. Нажмите «🔊 Listen» (можно несколько раз): «He is a thin man. He has got brown hair. He hasn’t got a moustache or a beard. He is wearing a blue T-shirt, a red jacket and black trousers. He looks bossy.» Ребёнок выбирает одного из трёх у ростомера — нажатием или называет номер. Урок считает сам: угадал с первой попытки — балл за внешность. Спросите про одежду и характер. '
    + N + 'послушать, ещё Next — показать преступника.',
    'Listen! Who is the criminal? What is he wearing? Has he got a beard? He looks bossy. What is he like? Got him!', 'Послушай! Кто преступник? Во что он одет? Какой он по характеру? Попался!',
    'Number three! He’s wearing a red jacket. No, he hasn’t. He’s bossy.')
row('Формула найдена', 'Ура, мы нашли его! Он отдаёт очки, перчатки и конфету (точно сладкоежка!), а в сейфе — флакон с формулой пасты. Пингвинёнок прыгает от радости. Ребёнок ставит уроку от одной до пяти звёзд — оценка попадёт в отчёт. Справа папка «🔒 SECRET FILE» — бонусные вопросы для сильных (см. ниже). ' + N + 'улики, формула, звёзды.',
    'We found him! Are you happy? Did you like the lesson? Give it stars!', 'Мы его нашли! Ты рад? Поставь уроку звёзды!', 'Yes, I am!')
row('Портрет преступника', '<b>Бонус, только если ребёнок явно сильный и знает материал GG1–GG2.</b> На экране «Формула найдена» лежит папка «🔒 SECRET FILE» — откройте её; остальным просто не нажимайте. «Подожди! Нужно убедиться, что преступник подходит под психологический портрет. Вдруг мы взяли не того? Отвечай на вопросы за него.» Восемь вопросов по одному; когда видно, что темы ребёнок не знает, дальше не продолжайте. Оценки — в окне ✅. '
    + N + 'следующий вопрос; после последнего — обратно к формуле.',
    'Secret file! Wait! Answer the questions for the criminal! What chores do you usually do at home? What are you doing right now? Which is better: shopping online or in a mall? Where did you go last summer? What were you doing yesterday at 7 p.m.? Have you ever cooked dinner? What kind of house would you like? What will your life be like in 10 years?',
    'Секретная папка! Подожди! Отвечай за преступника!', 'I usually tidy my room. I’m talking to you. Online — it’s faster. I went to the sea. I was watching TV. Yes, I have. A big house. I will be a doctor.')
row('🎉 Финал', 'Спросите по-русски, что понравилось и что нет. Обязательно позовите родителя — он может подключиться к Zoom, если его нет дома. Отчёт — внизу окна ✅. Дальше — продающая часть.',
    'Well done, detective! Case closed! Brush your teeth twice a day! Bye!', 'Молодец, детектив! Дело закрыто! Чисти зубы два раза в день!', '—')
if ALL - plan_cov: sys.exit('!! темы чек-листа, которых нет в плане: ' + str([TNAME[t] for t in ALL - plan_cov]))
MUST = [
    ('Окна', 'На первом экране вверху две кнопки: ✅ открывает чек-лист, 📋 — этот план. Откройте оба до начала урока — дальше кнопок на экране нет, чтобы не мешать ребёнку. Окна отдельные: держите их у себя, ученику показывайте только экран урока (демонстрация экрана со звуком). Закрыли окно посреди урока — нажмите на клавиатуре C (чек-лист) или P (план), раскладка любая. В чек-листе сразу впишите имя, пол и возраст — они попадут в отчёт.'),
    ('Как идёт урок', 'Ребёнок — детектив: ищет секретную формулу зубной пасты, украденную из лаборатории пингвинёнка Splat Kids. Пингвинёнок — помощник детектива: в клетчатой шапке, с лупой и тюбиком пасты Splat стоит рядом с детективом на первом экране, у ключа, у открытого сейфа, когда формула найдена, и на последнем экране; грустный — на экране кражи. Ключ → отличия в лаборатории → допрос → ответы подозреваемого → код сейфа → пароль → кто преступник → портрет (сильным) → формула. Улики собираются в строку вверху слева. На экране только названия заданий — все вопросы и реплики в этом плане и в рамке «Сейчас на экране» окна ✅.'),
    ('Кнопка Next', 'Ведите урок кнопкой Next — она делает следующий шаг: показывает следующее отличие, ставит следующее слово вопроса, показывает верный ответ в коде сейфа, набирает цифру пароля. Можно нажимать и на сами предметы — тогда Next пропустит сделанное. В плане у каждого шага написано, что делает Next.'),
    ('Текст на экранах', 'Заголовков и инструкций на экранах нет: всё, что нужно сказать ребёнку, — в колонке «Учитель говорит» этого плана. На экране остаются только сами задания (вопросы, варианты ответа) и метки Before / Now.'),
    ('Кнопка Skip', 'Кнопка «⏭ Skip» внизу слева есть на каждом экране, кроме приветствия и прощания. Она пропускает весь текущий экран целиком: улика выдаётся сразу, урок идёт дальше. В чек-лист пропущенное не идёт — тема остаётся неотмеченной, как будто её не спрашивали. Нужна, когда не хватает времени или видно, что ребёнок тему не знает.'),
    ('Если ребёнок не читает', 'Чтение проверяем на допросе (собранный вопрос ребёнок читает вслух) и в коде сейфа (варианты ответа). Не читает — остальные задания всё равно проходим, вы читаете сами. Отчёт сам добавит: сначала Reading Course Module 1.'),
    ('Слабый ученик', 'Если ребёнок совсем ничего не знает, не мучаем: проходим ту же историю в обучающем формате — спрашиваем про цвета (What colour is the cap?), числа, простые слова, учим названия улик. Переключиться можно в любой момент. Формулу находим всегда — даже с самыми слабыми.'),
    ('Летние курсы', 'Если менеджер передал, что ребёнок пришёл на летние курсы, проверяйте то, что в фокусе курса: курс чтения — везде просите прочитать; курс грамматики — просите озвучивать грамматические конструкции.'),
    ('Баллы', 'Устные ответы оцениваете вы: вверху чек-листа рамка «Сейчас на экране» — вопрос, ожидаемый ответ и кнопки 0 / 1 / 2. Вопросы на допросе, код сейфа и «Кто преступник?» урок считает сам. Любой балл можно поменять прямо в таблице — ваш заменит посчитанный.'),
    ('Отчёт', 'Отчёт — внизу окна ✅: что ребёнок знает уверенно, с чем знаком, чего пока не знает и какой блок Go Getter ему рекомендуется (блок пройден при 4 из 6 баллов и больше), нужен ли сначала Reading Course, а также звёзды, которые ребёнок поставил уроку. Отчёт можно править прямо в окне, потом «Скопировать отчёт». Обязательно позовите родителя.'),
]
PLAN_INNER = (
    '<h1 style="color:#4f2a9a;margin:4px 0 10px">🕵 План урока: Mystery (вводный урок 10–12)</h1>'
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

D = dict(media=MEDIA, v2=[], audio=audio, video={},
         quiz=[dict(img=i, q=q, opts=o, ok=k, digit=d, topics=t, wide=w) for i, q, o, k, d, t, w in QUIZ],
         unjumble=[dict(q=q, opts=o, ok=k, topics=t) for q, o, k, t in UNJUMBLE], answers=[dict(q=q, img=i) for q, i in ANSWERS], portrait=[q for q, _ in PORTRAIT],
         checklist=[dict(title=t, prog=p, extra=x, topics=[[i, n] for i, n in ts]) for t, p, ts, x in CHECKLIST],
         topic_ru=TOPIC_RU, prompts=PROMPTS, screen_ru=SCREEN_RU, note=NOTE, preload=sorted(names))
D['pass'] = PASS
AW = {}
for *_, ts in UNJUMBLE:
    for t in ts: AW.setdefault(t, []).append('interrogation')
for q in QUIZ:
    for t in q[5]: AW.setdefault(t, []).append('safe')
AW.setdefault('appearance', []).append('lineup')
D['autowhere'] = {t: sorted(set(v)) for t, v in AW.items()}
D['mw_html'] = open(os.path.join(HERE, 'manager.html')).read()
D['plan_html'] = ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — Mystery 10–12</title><style>'
                  + PLAN_HEAD + PLAN_STYLE + '</style></head><body>' + PLAN_INNER + '</body></html>')
page = tpl.replace('/*DATA*/null', json.dumps(D, ensure_ascii=False).replace('</', '<\\/'))
open(os.path.join(OUT, 'index.html'), 'w').write(page)
print('index.html', len(page) // 1024, 'KB,', len(names), 'картинок,', len(audio), 'фраз')

plan_html = ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — Mystery 10–12</title><style>'
             'body{font-family:Arial,sans-serif;color:#2a1a3a;font-size:11pt}table{border-collapse:collapse;width:100%}'
             'th,td{border:1px solid #bfb3d6;padding:4px 6px;vertical-align:top}th{background:#7b4bd6;color:#fff}' + PLAN_STYLE + '</style></head><body>'
             + re.sub(r'<p class="dl">.*?</p>', '', PLAN_INNER) + '</body></html>')
open(os.path.join(OUT, 'plans', PLAN_NAME + '.html'), 'w').write(plan_html)
if '--docs' in sys.argv:
    d = os.path.join(OUT, 'plans')
    subprocess.run(['soffice', '--headless', '--convert-to', 'docx:MS Word 2007 XML', '--outdir', d, os.path.join(d, PLAN_NAME + '.html')], check=True, capture_output=True)
    js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();"
          f"await p.goto('file://{d}/{PLAN_NAME}.html');await p.pdf({{path:'{d}/{PLAN_NAME}.pdf',format:'A4',landscape:true,printBackground:true,"
          "margin:{top:'10mm',bottom:'10mm',left:'10mm',right:'10mm'}});await b.close();})();")
    subprocess.run(['node', '-e', js], check=True)
    print(sorted(os.listdir(d)))
