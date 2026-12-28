# Правила для урока (до 4 блоков + отдельное «Запомни») и подробные правила для домашки. Январь 2027.
# rule: [(пример/схема, пояснение)], remember — отдельный блок.
# hw: what — что это; forms — формы с переводом; blocks — [(заголовок, пояснение, [(англ., перевод)])]; remember.
R = {}

R['04.01'] = dict(
    lex=['снежно', 'морозно', 'ветрено', 'туманно', 'солнечно', 'облачно, пасмурно'],
    rule=[("{It's} + погода:  {It's} frosty.  {It's} sunny.", "О погоде говорим через It's — «it» здесь ничего не значит."),
          ("{What's the weather like?}  —  {It's} cloudy.", 'Какая погода? — Облачно.'),
          ("{It's snowing.}  {It's raining.}", 'Снег или дождь идёт прямо сейчас.')],
    remember='snowy — снежно (всё в снегу),  snowing — снег идёт сейчас',
    hw=dict(what="По-русски мы говорим одним словом: «Холодно». По-английски так нельзя: предложение о погоде всегда начинаем с It's. Слово it здесь не переводим.",
            forms_title='Как сказать о погоде',
            forms=[("{It's} cold.", 'Холодно.'), ("{It's} sunny.", 'Солнечно.'), ("{It's} windy.", 'Ветрено.'),
                   ("{It's} foggy.", 'Туманно.'), ("{It's} snowing.", 'Идёт снег.'), ("{It's} raining.", 'Идёт дождь.')],
            blocks=[("{It's} + какая погода", "It's — это коротко It is. Без него предложения нет.", [("{It's} frosty today.", 'Сегодня морозно.')]),
                    ("Спросить о погоде", 'Этот вопрос учим целиком, как одну фразу.', [("{What's the weather like?}", 'Какая сегодня погода?')]),
                    ('Идёт снег, идёт дождь', "Если это происходит прямо сейчас: It's + слово с\u00a0\u2011ing.", [("Look! {It's snowing}!", 'Смотри! Идёт снег!')]),
                    ('Вопрос «да или нет?»', 'Меняем местами: It is → Is it…?', [('{Is it} sunny?  —  Yes, {it is}.', 'Солнечно? — Да.')])],
            remember='snowy — снежно (кругом снег).  snowing — снег идёт прямо сейчас.'))

R['07.01'] = dict(
    lex=['пальто, куртка', 'шапка', 'шарф', 'перчатки', 'ботинки', 'свитер'],
    rule=[("{am / is / are} + {wearing}:  I{'m wearing} a hat.", 'Так говорим о том, что надето сейчас.'),
          ('I — {am}   ·   he, she — {is}   ·   you, we, they — {are}', "She's wearing boots.  They're wearing gloves."),
          ('{What are} you {wearing}?   {What is} he {wearing}?', 'Что на тебе надето? Что на нём надето?')],
    remember='перед wearing всегда стоит am, is или are',
    hw=dict(what='Когда мы говорим, что на человеке надето прямо сейчас, нужны два слова: am / is / are и wearing. Wear — носить, wearing — «сейчас надето».',
            forms_title='am, is или are?',
            forms=[("I {am} wearing…", 'На мне надето…'), ('He {is} wearing…', 'На нём надето…'), ('She {is} wearing…', 'На ней надето…'),
                   ('You {are} wearing…', 'На тебе надето…'), ('We {are} wearing…', 'На нас надето…'), ('They {are} wearing…', 'На них надето…')],
            blocks=[('Кто + {am / is / are} + {wearing} + одежда', 'Порядок слов всегда такой.', [('She {is wearing} a scarf.', 'На ней шарф.')]),
                    ('Коротко', "I am = I'm,  he is = he's,  they are = they're.", [("I{'m wearing} a hat.", 'На мне шапка.')]),
                    ('Спросить «Что надето?»', 'What + am / is / are + кто + wearing?', [('{What are} you {wearing}?', 'Что на тебе надето?'), ('{What is} he {wearing}?', 'Что на нём надето?')]),
                    ('Сказать «не надето»', 'Добавляем not после am / is / are.', [("I{'m not wearing} a hat.", 'На мне нет шапки.')])],
            remember='Нельзя сказать «She wearing boots». Без is предложение сломается: She is wearing boots.'))

R['11.01'] = dict(
    lex=['мама', 'папа', 'брат', 'сестра', 'бабушка', 'друзья'],
    rule=[('Перед глаголом:  [I, he, she, we, they]', 'Кто делает?  [He] likes music.'),
          ('После глагола:  {me, him, her, us, them}', 'Кого? Кому?  I love {him}.  Call {me}!'),
          ('После at, to, with — тоже {me, him, her, us, them}', 'Look at {him}!  Give it to {me}.  Come with {us}!'),
          ('[I] → {me},  [he] → {him},  [she] → {her},  [we] → {us},  [they] → {them}', 'я → меня,  он → его,  она → её,  мы → нас,  они → их')],
    remember='it и you не меняются:  I like it.  I like you.',
    hw=dict(what='По-русски мы меняем слово: «он пришёл», но «я вижу его». По-английски так же: he — он, him — его. Когда на человека направлено действие, берём второе слово из пары.',
            forms_title='Пары слов: кто? → кого?',
            forms=[('I → {me}', 'я → меня, мне'), ('he → {him}', 'он → его, ему'), ('she → {her}', 'она → её, ей'),
                   ('we → {us}', 'мы → нас, нам'), ('they → {them}', 'они → их, им'), ('you → {you}', 'ты → тебя, тебе')],
            blocks=[('Кто делает? — до глагола', 'I, he, she, we, they стоят в начале, перед действием.', [('[She] helps mum.', 'Она помогает маме.')]),
                    ('Кого? Кому? — после глагола', 'После действия берём me, him, her, us, them.', [('I love {her}.', 'Я люблю её.')]),
                    ('После at, to, with', 'После этих маленьких слов — тоже me, him, her, us, them.', [('Look at {him}!', 'Посмотри на него!'), ('Come with {us}!', 'Пойдём с нами!')]),
                    ('Заменяем имя', 'Чтобы не повторять имя, ставим короткое слово.', [('I see Tom. I see {him}.', 'Я вижу Тома. Я вижу его.')])],
            remember='it и you не меняются:  I like it — мне это нравится.  I like you — ты мне нравишься.'))

R['14.01'] = dict(
    lex=['суп', 'сыр', 'курица', 'рис', 'морковь', 'мёд'],
    rule=[('I, you, we, they {like}   ·   he, she, it {likes}', 'I like soup. She likes honey.'),
          ("I, you, we, they {don't like}   ·   he, she, it {doesn't like}", "I don't like rice. He doesn't like cheese."),
          ('{Do} you like soup?   {Does} she like soup?', 'Do — для I, you, we, they.  Does — для he, she, it.'),
          ("Yes, I {do}. / No, I {don't}.   Yes, she {does}. / No, she {doesn't}.", 'Краткий ответ: like не повторяем.')],
    remember="после does и doesn't — like без -s",
    hw=dict(what='Like — нравиться, любить. Если говорим про одного человека (он, она) или животное, добавляем -s: likes. За этой буквой и нужно следить.',
            forms_title='like или likes?',
            forms=[('I {like}', 'мне нравится'), ('you {like}', 'тебе нравится'), ('we {like}', 'нам нравится'), ('they {like}', 'им нравится'),
                   ('he {likes}', 'ему нравится'), ('she {likes}', 'ей нравится')],
            blocks=[('Нравится', 'He, she, it — с буквой -s.', [('I {like} soup. She {likes} honey.', 'Я люблю суп. Она любит мёд.')]),
                    ('Не нравится', "I, you, we, they — don't like. He, she, it — doesn't like.", [("I {don't like} rice.", 'Я не люблю рис.'), ("He {doesn't like} cheese.", 'Он не любит сыр.')]),
                    ('Вопрос', 'Начинаем с Do или Does.', [('{Do} you like soup?', 'Ты любишь суп?'), ('{Does} she like soup?', 'Она любит суп?')]),
                    ('Краткий ответ', 'Повторяем do или does, а like не говорим.', [('Yes, I {do}.  /  No, I {don\'t}.', 'Да. / Нет.'), ("Yes, she {does}.  /  No, she {doesn't}.", 'Да. / Нет.')])],
            remember="После does и doesn't пишем like без -s: She doesn't like rice."))

R['18.01'] = dict(
    lex=['мягкий', 'колючий', 'холодный', 'громкий', 'медленный', 'мокрый'],
    rule=[('Перед предметом:  a {soft} rabbit,  a {slow} snail', 'мягкий кролик, медленная улитка'),
          ('После is / are:  The rabbit {is soft}.', 'Кролик мягкий.'),
          ('После look, sound, feel, smell, taste:  It {looks wet}.', 'Выглядит мокрым.'),
          ('{look} · {sound} · {feel} · {smell} · {taste}', 'выглядеть · звучать · быть на ощупь · пахнуть · быть на вкус')],
    remember='a soft rabbit, а не a rabbit soft',
    hw=dict(what='Прилагательное отвечает на вопрос «какой?»: мягкий, колючий, громкий. В английском у него есть своё место: до предмета или после особых глаголов.',
            forms_title='Глаголы, после которых говорим «какой»',
            forms=[('{is}', 'есть (не переводим)'), ('{looks}', 'выглядит'), ('{sounds}', 'звучит'),
                   ('{feels}', 'на ощупь'), ('{smells}', 'пахнет'), ('{tastes}', 'на вкус')],
            blocks=[('Перед предметом', 'a + какой + кто или что.', [('a {soft} rabbit', 'мягкий кролик')]),
                    ('После is', 'Сначала кто, потом is, потом какой.', [('The snail {is slow}.', 'Улитка медленная.')]),
                    ('После looks, sounds, feels', 'Говорим, что видим, слышим или трогаем. Is здесь не нужно.', [('The lion {sounds loud}.', 'Лев рычит громко.'), ('The hedgehog {feels prickly}.', 'Ёжик на ощупь колючий.')]),
                    ('После smells, tastes', 'Говорим о запахе и вкусе.', [('The cake {smells good}.', 'Торт вкусно пахнет.'), ('It {tastes sweet}.', 'На вкус он сладкий.')])],
            remember='Прилагательное не меняется: a soft cat — мягкий кот, soft cats — мягкие коты.'))

R['21.01'] = dict(
    lex=['кататься на лыжах', 'кататься на сноуборде', 'играть в хоккей', 'кататься на коньках', 'кататься на санках', 'играть в снежки'],
    rule=[('{love} / {enjoy} / {hate} + глагол с {-ing}', 'I love skating. She hates running.'),
          ('he, she → {loves},  {enjoys},  {hates}', 'She enjoys skiing.'),
          ('play → play{ing},   ski → ski{ing}', 'Обычно просто добавляем -ing.'),
          ('skate → skat{ing},   run → run{ning}', 'skate: e уходит.  run: n удваивается.')],
    remember='ski → skiing: две буквы i подряд',
    hw=dict(what='Когда говорим, какое занятие любим или не любим, второе слово пишем с -ing: I love skating. Дословно: «Я люблю катание на коньках».',
            forms_title='Как мы к этому относимся?',
            forms=[('I {love}…', 'я обожаю…'), ('I {enjoy}…', 'мне нравится…'), ('I {hate}…', 'я терпеть не могу…'),
                   ('She {loves}…', 'она обожает…'), ('He {enjoys}…', 'ему нравится…'), ('He {hates}…', 'он терпеть не может…')],
            blocks=[('love / enjoy / hate + {-ing}', 'После этих трёх слов глагол всегда с -ing.', [('I {love} skat{ing}.', 'Я обожаю кататься на коньках.')]),
                    ('Он и она: добавляем -s', 'loves, enjoys, hates. А слово с\u00a0\u2011ing не меняется.', [('She {enjoys} ski{ing}.', 'Ей нравится кататься на лыжах.')]),
                    ('Просто добавляем -ing', 'Так у большинства глаголов.', [('play → play{ing},  ski → ski{ing}', 'играть, кататься на лыжах')]),
                    ('Две хитрости', 'Буква e на конце уходит. В коротких словах последняя буква удваивается.', [('skate → skat{ing},  have → hav{ing}', 'e уходит'), ('run → run{ning},  sit → sit{ting}', 'буква удваивается')])],
            remember='Вопрос: Do you enjoy skating? Здесь enjoy без -s и skating с -ing.'))

R['25.01'] = dict(
    lex=['ходить в кино', 'навещать бабушку', 'играть в настольные игры', 'печь печенье', 'ходить в зоопарк', 'ходить плавать'],
    rule=[('{What} — что?   {Where} — где? куда?   {Who} — кто? кого?   {When} — когда?', 'С этого слова начинаем вопрос.'),
          ('Вопросительное слово + {did} + кто + глагол', '{Where did} you {go}?  {What did} she {do}?'),
          ('После did глагол не меняется:  did you {go}', 'Не говорим: Where did you went?'),
          ('В ответе — прошедшее время:  I [went],  I [played],  I [baked]', 'Where did you go? — I went to the zoo.')],
    remember='go → went,  do → did,  see → saw',
    hw=dict(what='Так мы спрашиваем о том, что уже было: вчера, в субботу, на выходных. Слово did показывает прошедшее время. Само по себе оно не переводится.',
            forms_title='Вопросительные слова',
            forms=[('{What}', 'что?'), ('{Where}', 'где? куда?'), ('{Who}', 'кто? кого?'), ('{When}', 'когда?')],
            blocks=[('Порядок слов в вопросе', 'Вопросительное слово + did + кто + глагол.', [('{Where did} you {go}?', 'Куда ты ходил?')]),
                    ('После did глагол простой', 'Прошедшее время уже есть в did, поэтому go, а не went.', [('{What did} she {do}?', 'Что она делала?')]),
                    ('В ответе did не нужно', 'Меняется сам глагол: go → went, bake → baked.', [('I [went] to the zoo.', 'Я ходил в зоопарк.'), ('She [baked] cookies.', 'Она пекла печенье.')]),
                    ('Кого и когда', 'Отвечать можно коротко.', [('{Who did} you {visit}? — Granny.', 'Кого ты навещал? — Бабушку.'), ('{When did} you {go}? — On Sunday.', 'Когда ты ходил? — В воскресенье.')])],
            remember='После did глагол не меняется: did you go (не went), did they play (не played).'))

R['28.01'] = dict(
    lex=['пенал', 'линейка', 'ластик', 'ножницы', 'клей-карандаш', 'тетрадь'],
    rule=[('[my] → {mine}   [your] → {yours}   [his] → {his}   [her] → {hers}   [our] → {ours}   [their] → {theirs}', 'мой · твой · его · её · наш · их'),
          ('[my] + предмет:  my ruler', 'После my всегда называем предмет.'),
          ("{mine} — без предмета:  It's mine.", "Не говорим: It's mine ruler."),
          ("{Whose} is it?  —  It's {mine}.", 'Чьё это? — Моё.')],
    remember="his не меняется:  his ruler → It's his",
    hw=dict(what='По-русски «моя линейка» и «она моя» — одно и то же слово. В английском слов два: my — вместе с предметом, mine — одно, когда предмет уже понятен.',
            forms_title='С предметом → без предмета',
            forms=[('my → {mine}', 'мой'), ('your → {yours}', 'твой, ваш'), ('his → {his}', 'его'),
                   ('her → {hers}', 'её'), ('our → {ours}', 'наш'), ('their → {theirs}', 'их')],
            blocks=[('my, your, her + предмет', 'После этих слов обязательно называем вещь.', [("It's [my] ruler.", 'Это моя линейка.')]),
                    ('mine, yours, hers — одни', 'Вещь больше не называем, и так понятно.', [("It's {mine}.", 'Она моя.'), ("They're {hers}.", 'Они её.')]),
                    ('Спросить «Чьё это?»', 'Начинаем со слова Whose.', [("{Whose} is it?  —  It's {yours}.", 'Чьё это? — Твоё.')]),
                    ('Буква -s на конце', 'yours, hers, ours, theirs — все с -s. Только mine без неё.', [('The books are {ours}.', 'Книги наши.')])],
            remember="Пишем без апострофа: yours, hers (не your's, her's)."))

R['01.01'] = dict(
    lex=['прийти в форму', 'выучить язык', 'копить деньги', 'больше читать', 'правильно питаться', 'рано ложиться спать'],
    rule=[("Hopes and fears:  I hope I{'ll} get fit.  I'm afraid it {will} rain.", 'Надежды и опасения.'),
          ("Promises, offers, decisions now:  I{'ll} help you!  I{'ll} have tea.", 'Обещания, предложения, решения в момент речи.'),
          ('Things that will happen anyway:  Spring {will} come.', 'То, что случится в любом случае.'),
          ('Form:  {will} + verb:  She {will read} more.', 'После will — глагол без to и без -s.')],
    remember="I will = I'll,  she will = she'll",
    hw=dict(what='Will показывает будущее: то, что ещё не случилось. Его берут не для любого будущего, а когда мы надеемся, обещаем, предлагаем помощь или говорим о неизбежном.',
            forms_title='Полная и короткая форма',
            forms=[("I will = I{'ll}", 'я буду'), ("you will = you{'ll}", 'ты будешь'), ("he will = he{'ll}", 'он будет'),
                   ("she will = she{'ll}", 'она будет'), ("we will = we{'ll}", 'мы будем'), ("they will = they{'ll}", 'они будут')],
            blocks=[('Надежды и опасения', 'После I hope, I think, I’m afraid.', [("I hope I{'ll} get fit.", 'Надеюсь, я приду в форму.'), ("I'm afraid it {will} rain.", 'Боюсь, пойдёт дождь.')]),
                    ('Обещания и помощь', 'Решили прямо сейчас, пока говорим.', [("I promise I{'ll} read more.", 'Обещаю больше читать.'), ("I{'ll} carry your bag!", 'Я понесу твою сумку!')]),
                    ('Неизбежное', 'Это случится, что бы мы ни делали.', [('Spring {will} come.', 'Весна придёт.'), ("I{'ll} be 12 in May.", 'В мае мне будет 12.')]),
                    ('Как построить', 'will + глагол. Для всех одинаково: без to, без -s, без -ing.', [('She {will read} more.', 'Она будет больше читать.')])],
            remember='Не говорим: will to read, will reads, will reading. Только will read.'))

R['05.01'] = dict(
    lex=['кататься на лыжах', 'навещать родственников', 'кататься на коньках', 'смотреть фейерверк', 'оставаться дома', 'кататься на санках'],
    rule=[("Negative:  subject + {didn't} + verb:  I {didn't go}.", "Отрицание: didn't + глагол в начальной форме."),
          ('Question:  {Did} + subject + verb?  {Did} you {go}?', 'Вопрос с ответом «да / нет» начинаем с Did.'),
          ("Short answers:  Yes, I {did}.  /  No, I {didn't}.", 'Сам глагол в ответе не повторяем.')],
    remember="после did и didn't:  go, а не went;  watch, а не watched",
    hw=dict(what='Past Simple — простое прошедшее время: рассказываем о том, что было и закончилось. В отрицаниях и вопросах помогает слово did. Оно одно для всех: I, he, she, they.',
            forms_title='Что происходит с глаголом',
            forms=[("went → {didn't go}", 'ходил → не ходил'), ("watched → {didn't\u00a0watch}", 'смотрел → не смотрел'), ("stayed → {didn't stay}", 'остался → не остался'),
                   ("bought → {didn't buy}", 'купил → не купил'), ("saw → {didn't see}", 'видел → не видел'), ("visited → {didn't visit}", 'навещал → не навещал')],
            blocks=[('Отрицание', "Кто + didn't + глагол. Didn't = did not.", [("I {didn't go} skiing.", 'Я не катался на лыжах.')]),
                    ('Вопрос', 'Did + кто + глагол?', [('{Did} you {watch} the fireworks?', 'Ты смотрел фейерверк?')]),
                    ('Краткий ответ', "Повторяем did или didn't, а глагол не говорим.", [("Yes, I {did}.  /  No, I {didn't}.", 'Да. / Нет.')]),
                    ('А обычное предложение?', 'Без did. Глагол сам стоит в прошедшем времени.', [('I [stayed] at home.', 'Я остался дома.'), ('We [went] sledging.', 'Мы катались на санках.')])],
            remember="Did уже показывает прошлое, поэтому говорим didn't go, а не didn't went."))

R['08.01'] = dict(
    lex=['кататься на велосипеде', 'лазить по деревьям', 'играть с машинками', 'ходить в детский сад', 'собирать наклейки', 'спать днём'],
    rule=[('Habits in the past:  I {often} [climbed] trees.', 'Повторялось много раз: often, always, every day.'),
          ('Finished actions:  I [left] kindergarten {in 2021}.', 'Случилось один раз и закончилось: in 2021, two years ago, last year.'),
          ('Regular verbs:  climb → [climbed],  play → [played]', 'Правильные глаголы: добавляем -ed.'),
          ('Irregular verbs:  go → [went],  have → [had],  ride → [rode],  leave → [left]', 'Неправильные глаголы: запоминаем.')],
    remember='ago стоит в конце:  two years ago — два года назад',
    hw=dict(what='Past Simple — простое прошедшее время. Оно подходит и для привычек из прошлого («часто лазил по деревьям»), и для одного события («научился кататься в 2019 году»).',
            forms_title='Неправильные глаголы: запомни пары',
            forms=[('go → [went]', 'ходить → ходил'), ('have → [had]', 'иметь → имел'), ('ride → [rode]', 'кататься → катался'),
                   ('leave → [left]', 'уходить → ушёл'), ('get → [got]', 'получать → получил'), ('lose → [lost]', 'терять → потерял')],
            blocks=[('Привычка в прошлом', 'Было много раз. Подсказки: often — часто, always — всегда, every day — каждый день.', [('I {often} [climbed] trees.', 'Я часто лазил по деревьям.')]),
                    ('Одно событие', 'Случилось один раз. Подсказки: in 2021, last summer — прошлым летом, ago — назад.', [('I [learned] to ride a bike {in 2019}.', 'Я научился кататься на велосипеде в 2019 году.')]),
                    ('Правильные глаголы', 'Добавляем -ed. Если на конце уже есть e, то только -d.', [('climb → [climbed],  play → [played]', 'лазил, играл')]),
                    ('Неправильные глаголы', 'Правила нет, форму учим наизусть. -ed к ним не добавляем.', [('She [went] to kindergarten.', 'Она ходила в детский сад.')])],
            remember='Слово ago ставим в конец: two years ago — два года назад.'))

R['12.01'] = dict(
    lex=['резать, шинковать', 'смешивать', 'наливать', 'кипятить', 'печь', 'жарить'],
    rule=[('Instructions:  {Chop} the carrots.  {Mix} the eggs.', 'Инструкция: начинаем сразу с глагола.'),
          ("Don't:  {Don't open} the oven!", "Запрет: Don't + глагол."),
          ('Offers:  {Have} some cake!  {Take} a seat!', 'Предлагаем что-то — тоже начинаем с глагола.'),
          ('Polite requests:  {Please} pass the salt.  /  Pass the salt, {please}.', 'Вежливая просьба: please в начале или в конце.')],
    remember='без you и без to:  Chop the carrots.',
    hw=dict(what='Повелительное наклонение — это когда мы говорим кому-то, что сделать: «нарежь», «смешай», «не трогай». По-английски это просто: берём глагол из словаря и ставим его первым.',
            forms_title='Сделай → не делай',
            forms=[("chop → {don't chop}", 'режь → не режь'), ("mix → {don't mix}", 'смешай → не смешивай'), ("pour → {don't pour}", 'налей → не наливай'),
                   ("boil → {don't boil}", 'кипяти → не кипяти'), ("bake → {don't bake}", 'пеки → не пеки'), ("fry → {don't fry}", 'жарь → не жарь')],
            blocks=[('Инструкция', 'Глагол стоит первым. Так пишут рецепты.', [('{Chop} the carrots.', 'Нарежь морковь.')]),
                    ('Запрет', "Don't + глагол. Для всех одинаково.", [("{Don't touch} the pan!", 'Не трогай сковороду!')]),
                    ('Предложение', 'Угощаем или приглашаем. Это не приказ, звучит дружелюбно.', [('{Have} some cake!', 'Угощайся тортом!'), ('{Take} a seat!', 'Садись!')]),
                    ('Вежливая просьба', 'Добавляем please. Если оно в конце, перед ним запятая.', [('Pass the salt, {please}.', 'Передай, пожалуйста, соль.')])],
            remember='Перед глаголом нет ни you, ни to, а на конце нет -s: Mix the eggs.'))

R['15.01'] = dict(
    lex=['суп', 'салат', 'лимонад', 'круассаны', 'маффины, кексы', 'чипсы'],
    rule=[('[a] salad  ·  [an] orange', 'Один предмет: a, а перед гласным звуком — an.'),
          ('{some} crisps  ·  {some} soup', 'some — «немного, несколько»: предметов много или их нельзя посчитать.'),
          ("We haven't got {any} muffins.  Have you got {any} lemonade?", 'any — в отрицаниях и обычных вопросах.'),
          ('Would you like {some} tea?  Can I have {some} water?', 'some в вопросе — когда предлагаем или просим.')],
    remember='some часто не переводим:  some soup — суп',
    hw=dict(what='A, an, some и any стоят перед предметом и показывают, сколько его: один, немного или нисколько. По-русски мы их часто пропускаем, а в английском они нужны.',
            forms_title='Что выбрать?',
            forms=[('[a] salad', 'один салат'), ('[an] orange', 'один апельсин'), ('{some} muffins', 'несколько маффинов'),
                   ('{some} soup', 'немного супа'), ('not {any} muffins', 'нет маффинов'), ('{any} soup?', 'есть ли суп?')],
            blocks=[('a / an — один', 'An — перед гласным звуком: an apple, an orange.', [("I'd like [a] salad.", 'Я бы хотел салат.')]),
                    ('some — немного, несколько', 'Предметов несколько или их нельзя посчитать: суп, вода, хлеб.', [("We've got {some} croissants.", 'У нас есть круассаны.')]),
                    ('any — в «не» и в вопросах', 'Есть haven’t, isn’t, aren’t или спрашиваем «есть ли?».', [("We haven't got {any} muffins.", 'У нас нет маффинов.'), ('Have you got {any} lemonade?', 'У вас есть лимонад?')]),
                    ('some в вопросе', 'Только если предлагаем или просим.', [('Would you like {some} soup?', 'Хочешь супа?'), ('Can I have {some} crisps?', 'Можно мне чипсов?')])],
            remember='Нельзя сказать «a crisps»: crisps — это много. Говорим some crisps.'))

R['19.01'] = dict(
    lex=['краска', 'клей', 'бумага', 'блёстки', 'пуговицы', 'ленты'],
    rule=[('{a few} buttons  ·  {a little} glue', 'a few — считаем, a little — не считаем.'),
          ('{very few} ribbons  ·  {very little} glitter', 'Очень мало, почти нет.'),
          ("{a little} + adjective:  It's {a little} cold.", 'Перед прилагательным: немного холодно.'),
          ('How much paint?  —  {A lot}.  /  {Lots}.', 'Много. В кратком ответе — без of и без предмета.')],
    remember='можно посчитать — few,  нельзя посчитать — little',
    hw=dict(what='Эти слова отвечают на вопрос «сколько?». Выбор зависит от одного: можно ли предмет посчитать поштучно. Пуговицы можно (одна, две, три), а клей нельзя.',
            forms_title='Сколько?',
            forms=[('{a few} buttons', 'несколько пуговиц'), ('{a little} glue', 'немного клея'), ('{very few} buttons', 'очень мало пуговиц'),
                   ('{very little} glue', 'очень мало клея'), ('{a lot} / {lots}', 'много'), ('{a little} cold', 'немного холодно')],
            blocks=[('a few — считаем', 'Предмет во множественном числе, с -s на конце.', [('I need {a few} buttons.', 'Мне нужно несколько пуговиц.')]),
                    ('a little — не считаем', 'Клей, краска, вода, блёстки, бумага.', [('I need {a little} glue.', 'Мне нужно немного клея.')]),
                    ('very few / very little', 'Очень мало, почти не осталось.', [('There is {very little} glue left.', 'Клея почти не осталось.')]),
                    ('Ещё два случая', 'A little перед прилагательным — «немного». A lot — краткий ответ «много».', [("It's {a little} cold.", 'Немного холодно.'), ('How much paint?  —  {A lot}.', 'Сколько краски? — Много.')])],
            remember='Glitter и paper нельзя посчитать: a little glitter, a little paper. А листы можно: a few sheets.'))

R['22.01'] = dict(
    lex=['пить воду', 'есть фастфуд', 'бегать трусцой', 'спать восемь часов', 'пропускать завтрак', 'есть овощи'],
    rule=[('Before the main verb:  I {always} drink water.', 'Перед основным глаголом.'),
          ('After be:  She is {usually} hungry.', 'После am, is, are.'),
          ('After can, have, will:  I can {never} sleep.  She has {always} liked it.', 'Между двумя глаголами.'),
          ('{seldom} = {rarely}:  We {seldom} eat fast food.', 'Редко.')],
    remember='always → usually → often → sometimes → seldom / rarely → never',
    hw=dict(what='Наречия частотности говорят, как часто мы что-то делаем: всегда, часто, редко или никогда. Они отвечают на вопрос How often? — «Как часто?»',
            forms_title='От «всегда» до «никогда»',
            forms=[('{always}', 'всегда'), ('{usually}', 'обычно'), ('{often}', 'часто'), ('{sometimes}', 'иногда'), ('{seldom} / {rarely}', 'редко'), ('{never}', 'никогда')],
            blocks=[('Перед обычным глаголом', 'Кто + как часто + что делает.', [('We {seldom} eat fast food.', 'Мы редко едим фастфуд.')]),
                    ('После am, is, are', 'С глаголом be — наоборот, наречие идёт после него.', [('He is {usually} hungry.', 'Он обычно голодный.')]),
                    ('После can, have / has, will', 'Если глаголов два, наречие встаёт между ними.', [('I can {never} sleep eight hours.', 'Я никогда не могу спать восемь часов.'), ('She has {always} liked jogging.', 'Ей всегда нравились пробежки.')]),
                    ('never — уже «не»', "Второе отрицание не нужно: don't и can't не ставим.", [('I {never} skip breakfast.', 'Я никогда не пропускаю завтрак.')])],
            remember='seldom и rarely значат одно и то же — «редко».'))

R['26.01'] = dict(
    lex=['детектив, сыщик', 'улика, подсказка', 'следы', 'отпечатки пальцев', 'лупа', 'фонарик'],
    rule=[('Strong advice:  You {must} see this film!', 'Настойчивый совет: «обязательно».'),
          ("I'm sure it's true:  He {must be} tired.", 'Вывод: «должно быть, наверняка».'),
          ("Not allowed:  You {mustn't} touch it.", 'Нельзя, запрещено.'),
          ("I'm sure it's not true:  It {can't be} Tom.", 'Не может быть.')],
    remember='после must — глагол без to:  must be, must see',
    hw=dict(what='У слова must два значения. Первое — «обязательно сделай». Второе — «должно быть, наверняка»: мы не видели, но догадались по уликам, как детектив.',
            forms_title='Четыре значения',
            forms=[('{must} see', 'обязательно посмотри'), ('{must be}', 'должно быть, наверняка'), ("{mustn't}", 'нельзя'), ("{can't be}", 'не может быть')],
            blocks=[('Настойчивый совет', 'Нам очень понравилось, и мы советуем другу.', [('You {must} see this film!', 'Ты обязательно должен посмотреть этот фильм!')]),
                    ('Уверенный вывод', 'Есть улика, и мы почти уверены.', [('He worked all night. He {must be} tired.', 'Он работал всю ночь. Он, должно быть, устал.')]),
                    ('Запрет', "Mustn't = must not. Это правило, так делать нельзя.", [("You {mustn't} touch the clues!", 'Улики трогать нельзя!')]),
                    ('Не может быть', "Уверены, что это неправда. Здесь нужно can't, а не mustn't.", [("It {can't be} Tom. He's in London.", 'Это не может быть Том. Он в Лондоне.')])],
            remember='После must, mustn’t и can’t — глагол без to и без -s: He must be (не must to be, не musts be).'))

R['29.01'] = dict(
    lex=['простуда', 'головная боль', 'больное горло', 'зубная боль', 'температура', 'грипп'],
    rule=[('{a} / {an} = per:  twice {a} week,  £2 {a} kilo,  60 km {an} hour', '«В» или «за»: два раза в неделю, 2 фунта за кило.'),
          ('Illnesses with {a}:  {a} cold, {a} headache, {a} sore throat', 'С большинством болезней — a.'),
          ('No article:  She has {flu}.', 'flu (грипп) — без a.'),
          ('{the} + adjective:  {the} rich, {the} young, {the} old', 'Группа людей: богатые, молодые, пожилые.')],
    remember='an — перед гласным звуком:  an hour (h не читается)',
    hw=dict(what='Артикли a, an и the обычно не переводятся. Но есть случаи, когда они помогают сказать «в неделю», назвать болезнь или целую группу людей.',
            forms_title='Полезные выражения',
            forms=[('twice {a} week', 'два раза в неделю'), ('£2 {a} kilo', '2 фунта за кило'), ('60 km {an} hour', '60 км в час'),
                   ('{the} rich', 'богатые'), ('{the} young', 'молодые, молодёжь'), ('{the} old', 'пожилые')],
            blocks=[('a / an = «в», «за»', 'Говорим, как часто, сколько стоит, с какой скоростью.', [('I go swimming twice {a} week.', 'Я хожу плавать два раза в неделю.')]),
                    ('Болезни с a', 'a cold, a headache, a sore throat, a toothache, a temperature.', [('I have {a} headache.', 'У меня болит голова.')]),
                    ('Грипп — без a', 'Говорим просто flu.', [('My sister has {flu}.', 'У моей сестры грипп.')]),
                    ('the + прилагательное', 'Так называем всех людей сразу. Буквы -s на конце нет.', [('{The} rich should help {the} poor.', 'Богатые должны помогать бедным.')])],
            remember='An ставим перед гласным звуком. В слове hour буква h не читается, поэтому an hour.'))


AKC = {'18.01': ('soft', 'prickly', 'cold', 'loud', 'slow', 'wet'), '11.01': ('brother', 'sister'), '26.01': ('clue',),
       '29.01': ('flu',), '01.01': ('get_fit',)}


def apply(S):
    for sp in S:
        r = R[sp['date']]
        sp['rule'], sp['remember'], sp['hw_rule'] = r['rule'], r['remember'], r['hw']
        assert len(r['lex']) == len(sp['lexis']), sp['date']
        sp['lex_ru'] = r['lex']
        # картинки с акцентом на признаке (Анна 28.12): слова, игра, крупная картинка в заданиях
        ak = AKC.get(sp['date'], ())
        sp['lexis'] = [(p + '_akcent' if p in ak else p, c) for p, c in sp['lexis']]
        if 'gone' in sp['game']:
            sp['game']['gone'] = [p + '_akcent' if p in ak else p for p in sp['game']['gone']]
        if sp['date'] == '18.01':
            for d in sp['drills']:
                if d.get('img') in ak:
                    d['img'] += '_akcent'
