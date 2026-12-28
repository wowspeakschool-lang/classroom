"""Splat Healthy Smile 7–9 и 10–12: сценарии четырёх квестов на согласование → «Splat 7-12 — сценарии.html» (22.12.2026 — на согласование Анне)."""
import os
D = os.path.dirname(os.path.abspath(__file__))
Q = [
dict(id='7–9 · beginners', name='Agents: Germ City', ru='Агенты: Город микробов', col='#1f8a5b', style='яркий 3D, как в мультфильме для школьников; без плюша и малышей',
 story='Король Микробов захватил город. Ученик — новый агент. На карте города шесть мест, каждое накрыто зелёным облаком. Прошёл место — облако исчезло, на удостоверении новый значок. В конце — битва с королём.',
 words='soap · water · towel · toothbrush · toothpaste · tissue · germs · hands', phr="It's on the phone! · Wash your hands! · I need a …",
 scr=[('Привет, агент!','Знакомство, выбор героя: мальчик или девочка. Кодовое имя вписывает учитель.','Hello! What is your name? — My name is Agent …'),
 ('Экран тревоги','Город на мониторе, облака микробов, смеётся король. Учитель рассказывает завязку.','Look! Germs! Help the city!'),
 ('Чемодан гаджетов','Чемодан открывается, шесть предметов вылетают по одному. Слово говорит учитель.','soap, water, towel, toothbrush, toothpaste, tissue'),
 ('Проверка агента','Звучит слово — нажать нужный гаджет. 6 слов, каждое один раз.','Where is the soap?'),
 ('Карта города','Шесть мест под облаками. <b>Ученик сам выбирает, куда идти.</b> На карту возвращаемся после каждого места.','Let’s go to the …!'),
 ('Раздевалка: тайный свет','Темно, ученик водит ультрафиолетовым фонариком. Микробы светятся на мяче, телефоне, дверной ручке, сумке. Нашёл — назвал.','It’s on the ball! It’s on the phone!'),
 ('Ванная: мытьё рук','Расставить пять шагов по порядку, потом «тереть» экран: растёт пена, идёт счётчик 20 секунд.','water → soap → wash, wash, wash → water → towel'),
 ('Столовая: летающая еда','Падают яблоко, морковка, вода и конфеты, газировка. Ловим тарелкой полезное.','Yes, an apple! No, candy!'),
 ('Спортзал: А-а-апчхи!','Тренер, девочка и робот по очереди вот-вот чихнут. Успеть бросить салфетку. 6 бросков.','Catch the tissue!'),
 ('Гигантский зуб','Во весь экран зуб в налёте. Чистим щёткой, под налётом открываются спрятанные предметы.','Brush, brush! It’s a …'),
 ('Парк: что лишнее?','Четыре сумки агентов, в каждой одна лишняя вещь. Найти и сказать.','A sandwich? No!'),
 ('Битва с королём','Каждый правильный ответ — мыльный пузырь в короля. 8 пузырей, король сдувается и убегает.','все слова урока'),
 ('Удостоверение агента','Герой, кодовое имя, шесть значков. Можно сохранить картинкой.','I am Agent …')],
 bonus='Найди 5 отличий (грязная и чистая ванная) · Memory · «Чьё это?» — угадай предмет по кусочку',
 facts=[('Руки моем с мылом не меньше 20 секунд; шаги: намочить, намылить, тереть, смыть, вытереть','CDC','https://www.cdc.gov/clean-hands/about/')],
 img=['3 фона-места: раздевалка, ванная, столовая','3 фона-места: спортзал, парк, логово короля','карта города сверху','агент-мальчик и агент-девочка, по 3 позы','Король Микробов, 4 позы (от грозного до сдувшегося)','микробы, 6 штук','предметы: 6 гаджетов, еда, вещи из сумок — 3 листа','гигантский зуб','те, кто чихает: тренер, девочка, робот']),
dict(id='7–9 · advanced', name='Breaking News: Fact or Myth?', ru='Срочный выпуск: правда или миф?', col='#c0392b', style='яркий 3D, телестудия; герои — школьники-репортёры',
 story='До эфира о здоровье 30 минут, а в редакцию пришло шесть советов, и часть из них — выдумка. Ученик — юный репортёр: ездит к специалистам, проверяет каждый совет и сам ведёт выпуск. Самая популярная новость, от известного блогера, окажется мифом.',
 words='news · fact · myth · check · expert · germs · toothbrush · should / shouldn’t', phr='I think it’s a fact / a myth. · You should … · You shouldn’t … · Don’t believe …!',
 scr=[('Привет, репортёр!','Выбор героя, имя на пропуске прессы.','Hello! Are you ready for the news?'),
 ('Редакция','Редактор в панике, загорается ON AIR in 30:00. Каждое место приближает эфир.','We are on air in 30 minutes!'),
 ('Слова репортёра','Знакомство со словами по одному: news, fact, myth, check, expert, germs.','What is a myth?'),
 ('Лента новостей','Как в телефоне: шесть советов. Ученик ставит догадку на каждый. <b>Догадки сохраняются</b>, в конце сравним.','I think it’s a myth!'),
 ('Карта: куда едем?','Пять мест, порядок выбирает ученик.','Let’s go to the dentist!'),
 ('Стоматолог','Интервью: ученик выбирает вопрос, врач отвечает. Две новости получают штамп.','Should we brush hard? — No, you shouldn’t.'),
 ('Лаборатория','Опыт: четыре пары рук — холодная и тёплая вода, с мылом и без. Включаем кран, смотрим под лупой, где остались микробы.','Cold water is OK. Use soap!'),
 ('Столовая','Бутерброд упал! Секундомер и лупа: микробы на нём уже через секунду.','Don’t eat it!'),
 ('Спортзал','Сравнить бутылки: вода, молоко, сок «без добавленного сахара». Что лучше пить между едой?','You should drink water.'),
 ('Ванная блогера','Блогер снимает «Чищу зубы за 5 секунд». Найти на кадре его ошибки.','You should brush for two minutes!'),
 ('Монтажная','Шесть новостей: факты — в выпуск, мифы — в корзину. Доска показывает, сколько догадок совпало.','Fact! Myth!'),
 ('Прямой эфир','Студия, бегущая строка, суфлёр. Ученик ведёт выпуск, три уровня подсказки: полный текст, начало фраз, только картинки.','Good evening! Here is the health news …'),
 ('Пресс-карта','Сертификат Junior Reporter.','')],
 bonus='Найди отличия «Фото или подделка?» · Блиц: 10 советов за минуту · «Придумай заголовок»',
 facts=[('МИФ: «Чем сильнее трёшь, тем чище». Сильное трение вредит эмали и дёснам','Delta Dental','https://www1.deltadentalins.com/wellness/preventive-care/articles/overbrushing.html'),
 ('ФАКТ: «Щётку меняем раз в 3–4 месяца»','рекомендация стоматологов, Yahoo Life','https://www.yahoo.com/lifestyle/worry-brushing-teeth-too-hard-130056464.html'),
 ('МИФ: «Холодной водой руки не отмыть». Холодная и тёплая вода убирают одинаково, важно мыло','CDC','https://www.cdc.gov/clean-hands/faq'),
 ('МИФ (новость блогера): «Правило пяти секунд». Микробы попадают на еду меньше чем за секунду','Университет Ратгерса','https://www.rutgers.edu/news/rutgers-researchers-debunk-five-second-rule-eating-food-floor-isnt-safe'),
 ('МИФ: «Сок без добавленного сахара можно пить весь день». Не больше 150 мл в день и во время еды; лучшие напитки — вода и молоко','NHS','https://www.nhs.uk/healthier-families/food-facts/sugar/'),
 ('ФАКТ: «Чистим зубы дважды в день по две минуты»','NHS','https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/')],
 img=['фоны: редакция, студия эфира, стоматолог','фоны: лаборатория, столовая, спортзал','фон: ванная блогера с ошибками','репортёр-мальчик и репортёр-девочка, по 3 позы','редактор, врач, учёный, блогер — по 2 позы','предметы: микрофон, камера, пропуск, бутылки, бутерброд — 2 листа','руки под краном, 4 варианта']),
dict(id='10–12 · beginners', name='The Atlas of Smiles', ru='Атлас улыбок', col='#2c6bed', style='полуреалистичный 3D, натуральные пропорции, как в New Year 10–12',
 story='Ученик попадает в научную группу. Задание: узнать, как люди в разных странах заботятся о зубах. В лаборатории стоит глобус. Нажал страну — на связь выходит местный ребёнок и показывает свою традицию. В пустом атласе появляется новая страница.',
 words='toothbrush · tongue · stick · gum · lunch · mouse · roof · pillow', phr='In Japan children brush their teeth after lunch. · I brush my teeth … · In my country we …',
 scr=[('Привет, исследователь!','Выбор героя, имя на бейдже.','Hello! Where are you from?'),
 ('Лаборатория','Руководитель группы даёт пустой атлас.','Let’s make an atlas!'),
 ('Слова экспедиции','Восемь слов по одному, картинка во весь экран.','What is it?'),
 ('Глобус','Крутится мышкой. Шесть точек, <b>страну выбирает ученик</b>. К глобусу возвращаемся после каждой.','Let’s call Japan!'),
 ('Саудовская Аравия: палочка мисвак','Снять кору с кончика палочки — волокна распушаются, получается щётка.','It’s a stick. It’s a toothbrush!'),
 ('Индия: чистим язык','Полка с шестью предметами, найти тот, которым чистят язык.','Is it for your tongue?'),
 ('Япония: школьный день','Расставить картинки дня по порядку: урок, обед, чистим зубы, урок.','After lunch they brush their teeth.'),
 ('Финляндия: жвачка после еды','По ленте едут жвачка без сахара, конфеты и печенье. Берём только нужное.','Sugar-free gum? Yes!'),
 ('Испания: мышонок Перес','Ночная комната, фонарик. Найти мышонка, зуб под подушкой и монетку.','Where is the mouse? Under the pillow!'),
 ('Южная Корея: зуб на крышу','Выбрать силу броска и закинуть зуб на крышу, сорока приносит новый.','Throw it on the roof!'),
 ('Чья это традиция?','Связать шесть детей и шесть традиций.','Children in India …'),
 ('Моя страница','Ученик собирает страницу своей страны: когда чистит зубы, чем, что делают с выпавшим зубом. Рассказывает.','I brush my teeth in the morning and in the evening.'),
 ('Атлас готов','Листаем все страницы, сертификат Junior Explorer. Атлас сохраняется картинкой.','')],
 bonus='Memory со страницами атласа · «Найди на глобусе» на время · Правда или нет: 8 фактов',
 facts=[('Мисвак — палочка для зубов, распространена на Аравийском полуострове, в Пакистане, Индии и странах Африки','обзор, PMC','https://pmc.ncbi.nlm.nih.gov/articles/PMC3723367'),
 ('Чистка языка — часть древней индийской традиции, аюрведы','PubMed','https://pubmed.ncbi.nlm.nih.gov/29458938/'),
 ('Во многих японских школах чистят зубы после обеда. Пишем «many schools», не «все»','исследование школ, 2019','https://link.springer.com/10.1186/s12199-019-0832-6'),
 ('Финских школьников приучали к жвачке с ксилитом, больше половины её жевали (опрос 1990-х). Говорим: щётку жвачка не заменяет','PubMed','https://pubmed.ncbi.nlm.nih.gov/10777132/'),
 ('В Испании зуб забирает мышонок Ратонсито Перес','Mental Floss','https://www.mentalfloss.com/culture/7-tooth-fairy-traditions-around-world'),
 ('В Корее зуб бросают на крышу, традиция связана с сорокой','архив фольклора USC','https://folklore.usc.edu/?p=33077')],
 img=['фон: лаборатория с глобусом','дети шести стран: 6 портретов у себя дома, одежда современная','фоны: ночная комната, корейский дом с крышей, японский класс','исследователь-мальчик и исследователь-девочка, по 3 позы; руководитель','мышонок Перес, сорока — по 2 позы','предметы: 8 слов, полка, лента — 3 листа','4 картинки школьного дня']),
dict(id='10–12 · advanced', name='The Time Machine', ru='Машина времени: чем чистили зубы', col='#7a4bd0', style='полуреалистичный 3D, кинематографичный свет, у каждой эпохи свой цвет',
 story='Из музея гигиены исчезли экспонаты: рассыпались по разным эпохам. Ученик запускает машину времени и возвращает их. На каждой остановке — находка и задание, а внизу экрана растёт лента времени.',
 words='stick · powder · bristles · handle · bone · tube · nylon · invent', phr='People used … · They made it from … · It was made of … · In the future people will …',
 scr=[('Привет, путешественник!','Выбор героя, имя на часах-браслете.','Would you like to travel in time?'),
 ('Музей','Пустые витрины. Хранитель просит вернуть семь экспонатов.','Our exhibits are gone!'),
 ('Слова музея','Восемь слов через предметы.','What is it made of?'),
 ('Пульт машины','Набрать год рычагами, вспышка, тоннель времени. Перед каждой эпохой свой год, учитель просит его назвать.','Three thousand five hundred BC!'),
 ('Вавилон, около 3500 года до н. э.','Рынок. Из пяти вещей выбрать ту, из которой делали первую «щётку»: палочка с размягчённым концом.','They used a stick.'),
 ('Египет, IV век','Папирус с рецептом. Положить в ступку соль, мяту, сухой ирис и перец, лишнее не брать, растолочь.','They mixed salt, mint, flowers and pepper.'),
 ('Китай, XV век','Собрать щётку: ручка и щетина. Угадать, чья это шерсть.','The bristles were made of pig hair!'),
 ('Англия, 1780','История Уильяма Аддиса: шесть кадров комикса поставить по порядку.','He made a toothbrush from a bone.'),
 ('Америка, 1789','Миф: «У Джорджа Вашингтона были деревянные зубы». Рассмотреть протез под лупой и решить.','It’s a myth! They were made of ivory.'),
 ('1892 и 1938','Две находки в одном магазине: паста в тюбике и нейлоновая щётка. Найти, чего на полке ещё не могло быть.','In 1938 people started to use nylon.'),
 ('2100 год','Три барабана: материал, функция, форма. Собрать щётку будущего и защитить проект.','It will … It is made of …'),
 ('Музей снова полон','Расставить восемь экспонатов на ленте времени.','First … Then … After that …'),
 ('Диплом','Сертификат Time Traveller.','')],
 bonus='«Два факта и одна ложь» · Кто я? — угадай эпоху по трём подсказкам · Что изменилось в витрине?',
 facts=[('Палочки-щётки в Вавилоне — около 3500 года до н. э. Есть и более поздняя оценка, поэтому везде «about»','Оксфорд, музей Питт-Риверс','https://bodyarts.prm.ox.ac.uk/index.php/temporary-body-arts/toiletries/44-dental-hygiene.html'),
 ('Рецепт на папирусе из Египта, IV век н. э.: соль, мята, сухой ирис, перец. Хранится в Вене','Open Culture','https://www.openculture.com/2016/02/oldest-known-recipe-for-toothpaste.html'),
 ('Щётку из свиной щетины приписывают Китаю, XV век','Colgate','https://www.colgate.com/en-us/oral-health/brushing-and-flossing/history-of-toothbrushes-and-toothpastes'),
 ('Уильям Аддис, Англия, около 1780. История про тюрьму — предание, говорим «The story says …»','History.com','https://www.history.com/articles/who-invented-the-toothbrush'),
 ('Зубы Вашингтона не были деревянными: бивень, зубы животных и человека, металл. Детям говорим «ivory and animal teeth»','музей Маунт-Вернон','https://www.mountvernon.org/george-washington/facts/a-history-of-washingtons-dental-troubles/'),
 ('Паста в тюбике, 1892, Вашингтон Шеффилд (есть и другая версия, 1889): говорим «about 1892»','Connecticut History','https://connecticuthistory.org/?p=50427'),
 ('Нейлоновая щетина — 1938, DuPont','Colgate, со ссылкой на Библиотеку Конгресса','https://www.colgate.com/en-us/oral-health/brushing-and-flossing/history-of-toothbrushes-and-toothpastes')],
 img=['фон: музей с пустыми витринами','фоны эпох: Вавилон, Египет, Китай','фоны эпох: Англия 1780, магазин 1938, город 2100','пульт машины времени','путешественник-мальчик и путешественница-девочка, по 3 позы; хранитель музея','экспонаты: 8 находок и лишние предметы — 3 листа','6 кадров комикса про Аддиса']),
]
o = ['''<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Splat 7–12: сценарии</title><style>
body{margin:0;background:#f4f7fc;color:#1d2a50;font:16px/1.5 'Segoe UI',Arial,sans-serif}main{max-width:1060px;margin:0 auto;padding:24px 16px 60px}h1{font-size:28px;margin:0 0 6px}nav a{display:inline-block;margin:0 8px 8px 0;padding:7px 14px;border-radius:999px;color:#fff;text-decoration:none;font-weight:700;font-size:14px}
section{background:#fff;border-radius:18px;padding:22px 24px;margin:22px 0;border-top:8px solid var(--c)}h2{margin:0;color:var(--c);font-size:25px}.ru{font-weight:700;margin:2px 0 10px}.lab{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#7a86a8;margin:16px 0 4px}
table{width:100%;border-collapse:collapse;font-size:15px}td,th{padding:9px 10px;border-bottom:1px solid #e3e9f5;vertical-align:top;text-align:left}th{background:var(--c);color:#fff;font-size:13px}td:first-child{font-weight:800;color:var(--c);width:26px}td:nth-child(2){font-weight:700;width:23%}td:last-child{width:29%;color:#1a7a3a;font-style:italic}
ul{margin:4px 0;padding-left:20px}.w{display:inline-block;background:#eef3fb;border-radius:999px;padding:3px 12px;margin:2px 4px 2px 0;font-weight:600;font-size:14px}.ph{font-style:italic}a{color:#2c5fc9}@media(max-width:640px){table,tr,td{display:block;width:auto!important;border:0;padding:3px 0}tr{border-bottom:1px solid #e3e9f5;padding:8px 0}th{display:none}}</style><main>
<h1>Healthy Smile: сценарии для 7–9 и 10–12</h1><p>Четыре квеста экран за экраном. В каждом: 13 экранов, карта с выбором места, Next, Skip, «План», три бонус-игры, сертификат. По-английски выделено то, что звучит на уроке.</p><nav>''']
for i, q in enumerate(Q): o.append(f'<a href="#q{i}" style="background:{q["col"]}">{q["id"]}</a>')
o.append('</nav>')
for i, q in enumerate(Q):
    rows = ''.join(f'<tr><td>{k}</td><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for k, (a, b, c) in enumerate(q['scr'], 1))
    o.append(f'''<section id="q{i}" style="--c:{q['col']}"><h2>{q['id']} — {q['name']}</h2><div class="ru">{q['ru']}</div><p>{q['story']}</p>
<div class="lab">Слова урока</div>{''.join(f'<span class="w">{w}</span>' for w in q['words'].split(' · '))}<div class="lab">Фразы</div><div class="ph">{q['phr']}</div>
<div class="lab">Экраны</div><table><tr><th>№</th><th>Экран</th><th>Что происходит</th><th>Что звучит</th></tr>{rows}</table>
<div class="lab">Бонусы, если осталось время</div>{q['bonus']}
<div class="lab">Факты и источники</div><ul>{''.join(f'<li>{a} — <a href="{u}">{s}</a></li>' for a, s, u in q['facts'])}</ul>
<div class="lab">Картинки · {q['style']}</div><ul>{''.join(f'<li>{x}</li>' for x in q['img'])}</ul></section>''')
open(D + '/Splat 7-12 — сценарии.html', 'w').write(''.join(o) + '</main></html>')
for q in Q: print(q['id'], len(q['scr']), 'экранов;', len(q['img']), 'групп картинок')
