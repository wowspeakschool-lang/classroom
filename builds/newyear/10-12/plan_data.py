"""Содержание плана New Year 10–12 «Home Alone» в новом оформлении (builds/newyear/plan_v2.py).
Сверено с builds/newyear/10-12/template.html 19.12.2026."""

BEG_W = ['door', 'window', 'lamp', 'bell', 'balloon', 'snowball', 'phone', 'house']
ADV_W = ['burglar', 'bucket', 'feathers', 'rug', 'toy', 'net', 'stairs', 'police']


def data(adv):
    """Skip или прежняя стрелка «→» — как собран сам урок (SKIP=1, см. build.py)."""
    import os
    sw = lambda x: (x.replace('← и Skip возвращают', '← и → возвращают').replace('<b>Skip</b>', '<b>→</b>') if isinstance(x, str) else
                    tuple(('→' if y == 'Skip' else sw(y)) for y in x) if isinstance(x, tuple) else [sw(y) for y in x] if isinstance(x, list) else {k: sw(v) for k, v in x.items()} if isinstance(x, dict) else x)
    return _data(adv) if os.environ.get('SKIP') else sw(_data(adv))


def _data(adv):
    lvl = 'advanced' if adv else 'beginners'
    A = lambda a, b: a if adv else b
    words = ADV_W if adv else BEG_W
    # how the word to find is given (shop, lights, catch, shadow): beginners depend on the start choice
    ASK = A('Слово написано на экране, без звука.',
            'Не читает — урок говорит слово (🔊 Listen повторяет); читает — слово написано, без звука.')
    rows = [
        dict(section='🏠 Дом перед праздником', sub=f'экраны 1–6'),
        dict(n='1', name='How are you?', th='emo',
             what='Три лица героя: весёлое, грустное, сердитое (при «оба» — шесть). Ученик нажимает своё и отвечает.',
             say=['Hello! How are you today?', A('Why are you happy?', 'Are you happy or sad?')],
             ans=[A("I'm happy because it's almost New Year!", "I'm happy!"), A("I'm a bit sad. I'm tired.", "I'm fine, thank you.")],
             note='Звука нет — вопрос задаёт учитель. Next сразу активен.', cut='Один вопрос — и дальше.',
             group='Каждый нажимает своё лицо и отвечает; остальные: «Me too!»'),
        dict(n='2', name='Видео — завязка', th='video1',
             what='Мальчик остаётся дома один. Видео запускает учитель (кнопка ▶). Под видео вопрос'
                  + A(': <i>Who do you celebrate New Year with? Would you like to be home alone? Why?</i>',
                      ': <i>Who do you celebrate New Year with? Would you like to be home alone?</i>'),
             say=['Let\'s watch!', 'Who do you celebrate New Year with?', 'Would you like to be home alone?'] + A(['Why? Why not?'], []),
             ans=['With my family!', A("No, I wouldn't. It's boring alone.", 'Yes! / No!')],
             note='Музыка на видео выключается сама. Не грузится — кнопка «Видео не грузится? → картинка»: мальчик один в гостиной, учитель рассказывает сам.',
             cut='Видео можно не досматривать — перейти Next.', group='Отвечает каждый, по кругу.'),
        dict(n='3', name='Семья уезжает (комикс)', th='family',
             what='Три кадра, следующий — нажатием или Next: семья выбегает с чемоданами (<i>Quick! The plane is at ten o’clock!</i>), '
                  'машина уезжает (<i>Bye-bye, house!</i>), герой у двери: <i>Hey! Wait! I’m here! …Home alone?</i>',
             say=['Look! Who is in the car?', 'Where are they going?', 'Who is at home?'],
             ans=[A('His family is in the car.', 'Mum and dad!'), A("They're going to the airport.", 'To the plane!'), A('The boy is at home alone.', 'The boy!')],
             note='Подписи кадров — маленькой плашкой внизу слева; их можно прочитать вслух.', cut='Пролистать кадры Next без вопросов.',
             group='Каждый отвечает на один вопрос.'),
        dict(n='4', name='What can you see?', th='look',
             what='Дом в разрезе. Золотая рамка по очереди выделяет шесть комнат: гостиная, кухня, прихожая, спальня, детская, ванная. '
                  + A('Название комнаты написано; ученик говорит, что видит: <i>There is… / There are…</i>',
                      'Читающим название комнаты написано. Ученик называет, что видит.')
                  + ' Следующая комната — нажатие на картинку или Next.',
             say=['What room is it?', 'What can you see in the kitchen?'] + A(['What else is there?'], []),
             ans=[A('There is a big table in the kitchen.', 'I can see a table.'), A('There is a bed in the bedroom.', 'A sofa! A lamp!')],
             note=A('Следите за is / are.', 'Слово не знает — пусть скажет по-русски, учитель даёт английское, ученик повторяет.'),
             cut='3 комнаты, остальные — Next.', group='Комнаты по очереди: каждый называет 2 вещи.'),
        dict(n='5', name='Decorate the tree', th='tree',
             what='Голая ёлка в корзине, справа украшения: звезда, четыре колокольчика (красный, золотой, синий, серебряный), гирлянда. '
                  'Перетащить на ёлку (или просто нажать — повиснет само). Звезда встаёт на макушку. '
                  'Наряжает как хочет — сколько и каких игрушек, решает сам. '
                  'Звезда и две игрушки — ёлка светится; звезда и четыре игрушки — готово.',
             say=A(['What are you going to put on the tree?', 'What colour is it?'], ['Put the star on top!', 'What colour is the bell?']),
             ans=A(["I'm going to put a gold bell on the tree.", "It's red."], ['A red bell!', 'The star!']),
             note='Снятая с ёлки игрушка (перетащить в сторону) исчезает. Следующий экран спрашивает именно про эту ёлку.',
             cut='Next вешает игрушку за ученика: 4–5 нажатий.', group='Каждый вешает одну игрушку и говорит, какую.'),
        dict(n='6', name="What's on the tree?", th='treeq',
             what=A('Ёлка ученика и четыре утверждения про неё — нажать <b>✓ True</b> или <b>✗ False</b>. Утверждения строятся по тому, что ученик повесил.',
                    'Ёлка ученика и четыре вопроса по очереди с картинкой-подсказкой. Кнопок ответа нет — ученик отвечает устно, следующий вопрос — Next.'),
             say=A(['Read and check. True or false?', 'Look at your tree.'], ["What's at the top of the tree?", 'How many bells are there?', 'What colour are the bells?', 'Are there lights on the tree?']),
             ans=A(["It's true. There is a star at the top.", "It's false. There is one gold bell."], ['A star!', 'Three bells.', 'Red and gold.', 'Yes, there are.']),
             note=A('Неверный ответ — кнопка качается. Next пропускает утверждение.', 'Можно отвечать одним словом, учитель повторяет целой фразой.'),
             cut='Два вопроса, остальные — Next.', group=A('Читают по очереди, ответ — голосованием.', 'Каждый отвечает на один вопрос.')),
        dict(section='⏰ Готовимся к 9:00', sub='экраны 7–12; часы в углу: каждое задание +10 минут, с 8:40 они тикают и мигают красным'),
        dict(n='7', name='Сообщение от воров', th='msg',
             what='Вечер, тёмный дом. Звук сообщения, на телефоне: <i>'
                  + A("We know you are home alone. We are going to come to your house at 9 o'clock!", "We are coming to your house at 9 o'clock!")
                  + '</i> и фото двух воров; герой отвечает: <i>' + A("Oh no! I'm going to get ready!", 'Oh no!') + '</i> В углу часы — 8:00.',
             say=['Look! A message!', 'Who are they?', 'What time are they coming?'],
             ans=[A("They're burglars!", 'Burglars!'), A("At nine o'clock.", 'At nine!')],
             note=A('Слово <b>burglar</b> — сегодня новое, дальше оно на карточке.', 'Скажите: «Час до девяти — готовим дом!»'),
             cut='Не сокращать — завязка сюжета (Next пропускает ожидание сообщения).'),
        dict(n='8', name='Обход дома с фонариком — новые слова', th='dark',
             what='Тёмный дом. Водите мышкой или пальцем — фонарик светит туда. В луче огоньки: нажатие — карточка с картинкой'
                  + A(' и словом (без звука — ученик читает сам)', ': не читает — урок произносит слово; читает — слово написано, без звука') + ', комната загорается. '
                  'Нажатие на карточку закрывает её. Нашли все 8 — светится весь дом.',
             say=["What's this?", 'Say it!', 'Again, all together!'], ans=[A("It's a bucket!", "It's a bell!")],
             note='Слова урока: ' + ', '.join(words) + '. ' + A('Ученик читает слово вслух, учитель поправляет произношение.', 'Не читает — повторяет за голосом; читает — читает слово вслух сам.'),
             cut='Не сокращать — это все новые слова урока. Next открывает следующее слово.', group='Каждый светит фонариком по очереди; слово повторяют хором.'),
        dict(n='9', name='Магазин ловушек', th='shop',
             what=A('Слева список <i>Shopping list</i>: a bucket, feathers, a rug, toys, a net. Ученик читает пункт и находит вещь на полке, нажатие — вещь летит в корзину, пункт зачёркивается.',
                    'Сверху <i>Buy: …</i> — пять вещей по очереди. ' + ASK + ' Ученик находит вещь на полке и нажимает — вещь летит в корзину.')
                  + ' Каждая вещь — 2 монетки из кошелька, неверная качается. В конце — чек: ' + A('<i>How much is the … ? How much is it all?</i>', '<i>How many coins?</i>'),
             say=A(["What's on the list?", 'How much is the rug?', 'How much is it all?'], ['Listen! What do we buy?', 'Where is the bell?', 'How many coins?']),
             ans=A(['A bucket!', "It's two coins.", "It's ten coins."], ['A bell!', 'Here it is!', 'Ten coins!']),
             note='Чек со всеми покупками: считаем монетки вслух.', cut='Next покупает вещь за ученика; чек можно не обсуждать.',
             group='Каждый покупает одну вещь.'),
        dict(n='10', name='Расставь ловушки', th='traps_v2',
             what='Дом в разрезе, вверху семь ловушек: ведро с перьями, колокольчик, липкий коврик, шары, гирлянда-сеть, пищащие игрушки, снежки. '
                  'Перетащить в любое место дома, куда захочет ученик, даже на крышу (нажатие — ловушка встаёт сама). Поставленная ловушка оживает со звуком; её можно передвинуть, а если унести за дом — вернётся наверх. '
                  + A('Внизу фраза <i>I’m going to put the … … the …</i> — выбрать предлог. Предмет в фразе подставляется сам — тот, рядом с которым стоит ловушка; верный предлог зависит от места (on / in / under / over / next to). Пока предлог не выбран, следующую ловушку не взять.', 'Ученик называет ловушку.'),
             say=['Where do we put the bell?'] + A(['Make a sentence: I\'m going to…'], ['What is it?']),
             ans=A(["I'm going to put the bell on the door.", "I'm going to put the balloons in the bath."], ['A bell! On the door!', 'Balloons!']),
             note=A('Ловушка засчитывается только с выбранным предлогом: задание готово, когда стоят все семь и у каждой выбран предлог. Передвинул ловушку на другое место — предлог выбирается заново.', 'Куда что ставить, ученик решает сам.'),
             cut=A('Next ставит ловушку за ученика сразу с верным предлогом, по одной (если предлог не выбран — выбирает его).', 'Next ставит ловушку за ученика, по одной.'), group='Каждый ставит одну ловушку и говорит, куда.'),
        dict(n='11', name='Свет и музыка', th='lights',
             what='Дом снаружи, окна тёмные, в каждом картинка. ' + A('Вверху <i>Find: …</i> — слово написано.', ASK)
                  + ' Ученик находит окно — оно загорается, в нём гости. Пять окон — вечеринка: дом выглядит полным.',
             say=['Which window?', 'Find the ' + A('net', 'phone') + '!', 'Look! A party!'], ans=['This one!', A("It's the net!", 'Phone!')],
             note='Неверное окно качается.', cut='Next зажигает окно за ученика.', group='Окна по очереди.'),
        dict(n='12', name='Поймай!', th='catch',
             what='Внизу герой с корзиной — водите мышкой или пальцем. Сверху падают вещи. Вверху <i>Catch: …</i> — ' + A('слово написано.', ASK)
                  + ' Ловим только названное: шесть — готово. Поймал не то два раза подряд — минус одно очко.',
             say=['Catch the ' + A('bucket', 'balloon') + '!', 'Left! Right! Quick!'], ans=['Got it!', A("That's a rug, not a bucket!", 'No! Bell!')],
             note='Часы тикают и мигают — до воров 10 минут. При «оба» корзину держат по очереди.',
             cut='Next засчитывает одну вещь за ученика.', group='Ловит один, остальные подсказывают: «Left! Right!» — и меняются.'),
        dict(section='🦹 9:00 — воры пришли', sub=A('экраны 13–17', 'экраны 13–16')),
        dict(n='13', name='Без пяти девять', th='arrive',
             what='Музыка стихает. Две тени идут к двери: шаги, скрип ручки, стук — и на весь экран «9:00!».',
             say=['Shh! Listen!', 'Who is it?'], ans=[A("It's the burglars!", 'Burglars!')],
             note='Говорите шёпотом — это напряжённый момент.', cut='Next пропускает ожидание.', group='Все замирают и слушают.'),
        dict(n='14', name='Ловушки сработали — комикс', th='comic',
             what='Четыре тёмных размытых кадра, текущий в жёлтой рамке. Ученик угадывает ловушку и выбирает её внизу из четырёх картинок — кадр открывается со звуком: вор в перьях, прилип к коврику, шары лопаются, запутались в гирлянде. Неверная картинка качается.',
             say=["Look! What's the trap?", 'What happened?'],
             ans=A(['A bucket of feathers fell on him!', 'He is on the sticky rug!'], ['Feathers!', 'Pop! Pop!']),
             note='Звуки: WHOOSH, SPLAT, POP, звон гирлянды — можно повторять за ними.', cut='Next открывает кадр за ученика.',
             group='Каждый открывает один кадр.'),
        dict(n='15', name='Звони в полицию', th='police',
             what='Телефон: набрать 1-0-2 (цифры подсвечены) и нажать «📞 Call». Внизу фраза: <i>'
                  + A('Help! Police! Two burglars are in my house!', 'Help! Police!') + '</i> Гудки, сирена, подъезжает полицейская машина.',
             say=['Call the police!', "What's the number?", 'Say it!'],
             ans=['One, oh, two!', A('Help! Police! Two burglars are in my house!', 'Help! Police!')],
             note='Неверный номер сбрасывается.', cut='Next набирает 102 и звонит.', group='Один набирает, все хором: «Help! Police!»'),
        dict(n='16', name='Видео — финал', th='video2',
             what='Полиция увозит воров. Вопрос под видео: ' + A('<i>What happened to the burglars? Where are they going?</i>', '<i>Bye-bye, burglars! Well done!</i>'),
             say=A(['What happened to the burglars?', 'Where are they going?'], ['Bye-bye, burglars!', 'Well done!']),
             ans=A(['The police took them away.', "They're going to the police station."], ['Bye-bye, burglars!']),
             note='Не грузится — картинка: полицейский сажает воров в машину.', cut='Видео можно не досматривать.',
             group='Машут ворам хором.'),
    ]
    if adv:
        rows.append(dict(n='17', name='Отчёт для полиции', th='report',
                         what='Слева два кадра (перья, сеть), справа рассказ с восемью пропусками. Нажать слово внизу, потом пропуск (нажатие на заполненный пропуск убирает слово). «✓ Check» — верные зеленеют, неверные возвращаются.',
                         say=['Read the report aloud.', "What's the missing word?", 'Now check!'],
                         ans=['A bucket of feathers fell on the tall burglar.', 'Feathers!'],
                         note='Слова: burglars, bucket, feathers, rug, toys, net, stairs, police.',
                         cut='Next вписывает слово за ученика; можно заполнить половину и дочитать учителю.',
                         group='Читают по предложению, слово выбирает читающий.'))
    k = 18 if adv else 17
    rows += [
        dict(n=str(k), name='Финал', th='finale', what='Дом сияет, гости танцуют, салют, герой прыгает: <i>Happy New Year!</i>',
             say=['We did it!', 'Happy New Year!'], ans=['Happy New Year!']),
        dict(n=str(k + 1), name='Бонусы — если есть время', th='iftime',
             what='Четыре игры в любом порядке (описание — ниже, «Бонусы») или сразу <b>Finish 🏁</b>.',
             say=['Do you want to play one more game?'], ans=['Yes! Snowballs!'],
             note='Внутри игры кнопки Next нет; ← и Skip возвращают к списку, «🎮 ←» — тоже.', cut='Сразу Finish 🏁.'),
        dict(n=str(k + 2), name='Сертификат «Home Alone Hero»', what='Вписать имя — сертификат с героем (мальчик, девочка или оба), ворами и полицейским. «💾 Save» — скачать.',
             say=['You are a Home Alone hero!', 'Happy New Year! Goodbye!'], ans=['Thank you! Happy New Year!'],
             group='Имена через запятую или сохранить сертификат на каждого.'),
    ]
    return dict(
        title=f'New Year — Home Alone (10–12, {lvl})',
        sub='Урок-история: герой остался дома один, в 9 вечера придут двое воров — готовим дом и ловим их',
        goal_chips=words,
        goal_extra=A('There is / There are · <i>be going to</i> · предлоги on / over / next to / under · чтение отчёта',
                     'How are you? · What can you see? · Help! Police! · числа до 10'),
        dur='40–45 мин', level=f'10–12, {A("продолжающие", "начинающие")}', screens=A('20', '19'),
        story='Семья улетает, герой остаётся дома один. Вечером приходит сообщение: в 9 часов придут двое воров. Нужно успеть: найти слова с фонариком, '
              'купить и расставить ловушки, зажечь свет в окнах. Часы в углу показывают, сколько осталось. В 9:00 ловушки срабатывают, звоним в полицию — и празднуем.',
        short='<b>Skip</b> внизу пропускает экран, <b>Next</b> делает шаг за ученика. Бонусы можно не открывать — сразу <b>Finish 🏁</b> к сертификату. '
              + ('' if adv else 'Перед стартом выберите на первом экране: ребёнок читает или нет. ')
              + 'Там же — герой: мальчик, девочка или оба (для группы). Что ещё сократить — столбик «Если мало времени».',
        pron=A([('burglar', '/ˈbɜːɡlə/'), ('bucket', '/ˈbʌkɪt/'), ('feathers', '/ˈfeðəz/'), ('rug', '/rʌɡ/'), ('stairs', '/steəz/'), ('police', '/pəˈliːs/')],
               [('balloon', '/bəˈluːn/'), ('burglar', '/ˈbɜːɡlə/'), ('police', '/pəˈliːs/')]),
        rows=rows,
        vocab=[('Слова урока', words),
               ('Фразы', ["How are you?", "I'm happy / sad / angry", 'What can you see?', 'Help! Police!', 'Happy New Year!']
                + A(["I'm going to put … on / over / next to / under …", 'There is… / There are…'], [])),
               ('Ловушки — знакомство, не заучивание', ['a bucket of feathers', 'a sticky rug', 'balloons', 'a net of lights', 'squeaky toys', 'snowballs', 'a bell'])],
        bonus=[('Снежки', 'воры выглядывают из окон и двери, у каждого рядом картинка. ' + A('Слово написано', 'Голос говорит слово (читающим — написано)')
                + ' — попасть снежком в вора с этой вещью, он пугается и прячется. Шесть попаданий'),
               ('Найди отличия', 'два дома рядом, семь отличий: синий диван, нет луны, зелёный бант, синий коврик, утёнок, шарик, телефон. '
                + A('<i>The sofa is blue.</i>', '<i>A phone!</i>') + ' «💡 Hint» подсвечивает одно отличие'),
               ('Тень за шторой', 'угадать предмет по силуэту: <i>Is it a ' + A('bucket', 'phone') + '?</i> Нажатие — шторы раздвигаются'
                + A(', слово написано', ', урок говорит слово (читающим — написано)')),
               ('New Year bucket list', '12 карточек-дел: выбрать, что хочется сделать, или вписать своё. <i>What do you want to do this New Year? Why?</i>')],
        nav=[('Next 👉', 'задание не сделано — один шаг за ученика; сделано (кнопка горит) — дальше'), ('Skip', 'пропустить экран'),
             ('←', 'назад'), ('🔊 Listen', 'повторить слово'), ('Finish 🏁', 'на экране бонусов — к сертификату'),
             ('📋 🎵', 'этот план; музыка и громкость (на видео и в «9:00» стихает сама)')],
        hw=f'После урока задайте «New Year Homework · 10–12 · {lvl}» в этом же юните — в нём слова урока'
           + A(', предлоги ловушек и рассказ для полиции.', ' на слух и по картинкам и «How are you?».'),
    )
