# SM3, юниты 5–9 — находки (28.12.2026)

## Общее для нескольких домашек: пропуски без режима (`gaps`, поле mode не задано)
Проверено по коду платформы (`origin/main`, GapsBlock): фишки (`bank`) показываются только при `mode: "drag"`. Если режима нет — ребёнок видит пустые клеточки/поле и печатает сам, списка слов на экране НЕТ (на листах вычитки подпись «фишки» есть, у ученика — нет). Отсюда два разных вреда, места ниже помечены «(режим)»:
1) ответ нельзя угадать без списка; 2) в ключе только типографский апостроф `’`, а с клавиатуры печатают прямой `'` — `classroom__norm` апострофы не приравнивает, верный ответ засчитывается ошибкой. Плюс клеточек ровно по числу букв (was 3, were 4, wasn’t 6, weren’t 7) — ответ виден по длине.
Лечится одинаково: поставить `mode: "drag"` (список уже лежит в блоке) или `"choice"`.

## Юнит 5 · Under the sea
- [A] ю5 ДЗ 5 · 4(1) · «The next letter is in the giant shell.» помечено «Верно», а в истории Бен отвечает «No, I don’t think so», букву складывают рыбы; задание 6(2) той же домашки говорит «No, there isn’t.» → ключ «Неверно» (correct [1]).
- [A] ю5 ДЗ 2 · 6 · (режим) пропуски с клавиатуры: ключи `weren’t`, `wasn’t` только с типографским апострофом → `mode: "drag"` и убрать из bank лишние «wasn't», «weren't» с прямым апострофом (иначе две одинаковые на вид фишки, одна из них «неверная»); если оставить ввод — `__weren’t|weren't|were not__`, `__wasn’t|wasn't|was not__`.
- [A] ю5 ДЗ 4 · 7 · то же (режим): `wasn’t`, `weren’t`, `weren’t` → `mode: "drag"`, из bank убрать «wasn't», «weren't» с прямым апострофом.
- [A] ю5 ДЗ 3 · 4 · то же (режим): `they weren’t` → `mode: "drag"` (bank уже годится: лишние it wasn’t, there weren’t).
- [A] ю5 ДЗ 7 · 4 · то же (режим): `isn’t`, `aren’t`, `isn’t` → `mode: "drag"`.
- [A] ю5 ДЗ 7 · 4(2, 4, 8) · «Посмотри на картинки»: ни одного человека на картинках нет, а ключ «People were in the sea», «Paul was happy», «Paul isn’t happy». По картинке верно «People weren’t in the sea». Paul нигде не представлен → заменить строки: 2. «The sea __was__ blue.» 4. «There __were__ dolphins in the sea.» (а в 3 оставить «There __were__ fish in the sea too.») 8. «The sky __isn’t__ blue.» Либо перерисовать обе половины с одним и тем же мальчиком и купающимися людьми слева · beach_then_now.webp
- [B] ю5 ДЗ 1 · 2, 4(10), 7(10) · к «to dive / нырять» нарисованы маска, трубка и ласты — предметы, а не действие; в «напиши слово» по такой картинке догадаться нельзя → нарисовать мальчика, ныряющего под водой в маске и ластах (в media другой картинки нет: gg1/u5/verb_dive.webp — тоже снаряжение); до замены в 7(10) дать подсказку «нырять» · sea_diving_gear.webp
- [B] ю5 ДЗ 2 · 5(3) · «Mathew was sick yesterday, so he ___ in the hospital.» — имя с ошибкой, и рядом в задании 4 «in hospital» без артикля → «Matthew was ill yesterday, so he ___ in hospital.»
- [B] ю5 ДЗ 3 · 2(3) · «I found a beautiful shel…» — found (неправильное прошедшее) ещё не проходили, в юните только was/were → «There is a beautiful shel on the beach.», ключ shell и полная фраза «There is a beautiful shell on the beach».
- [B] ю5 ДЗ 6 · 1 · домашка начинается сразу английской строкой «Read the story:», без приветствия и русской инструкции → «Привет! Прочитай рассказ о том, как дельфины спасли девочку. Дальше будут задания по нему.»
- [B] ю5 ДЗ 6 · 3 и 7 · «Прочитай историю…», «Прочитай историю ещё раз…», а текста на экране задания нет (у соседних 4, 5 и 8 он в «Материале») → добавить material с story_dolphins_1.webp и story_dolphins_2.webp.
- [B] ю5 ДЗ 8 · 6 · у говорения нет ни заголовка, ни вопросов → title «Расскажи о морском животном 🎤», в текст: «Нажми на микрофон и ответь: What is it? What colour is it? Where does it live? What does it eat?»
- [D] ю5 ДЗ 3 · 1 · «Сначала послушай песню, а потом дополни предложения», а первым идёт мини-диктант → «Сначала небольшой диктант, потом песня.»
- [D] ю5 ДЗ 8 · 3 · в материале строка «Read the text:» по-английски → убрать, инструкция уже в заголовке.

## Юнит 6 · Gadgets
- [A] ю6 ДЗ 3 · 5 · (режим) ребёнку надо напечатать «see everything», «have fun», «feel colder», «phone someone», а списка слов он не видит — угадать невозможно → `mode: "drag"` (bank с лишними «the quietest», «the happiest», «digital radio» уже лежит; «digital radio» лучше заменить на «lift» — слова нет в юните).
- [A] ю6 ДЗ 6 · 5(3) · (режим) «Where is the bicycle? — ___»: принимается только «Behind the tree», а естественные «It’s behind the tree», «It is behind the tree» — ошибка; в 5(4) «walkie talkies» без дефиса тоже ошибка → `mode: "drag"` с bank [three, two, T-shirt, Behind the tree, On the table, Walkie-talkies]; либо добавить варианты `it's behind the tree|it’s behind the tree|it is behind the tree`.
- [B] ю6 ДЗ 2 · 5(1) · предложение «A TV is more expensive than a watch», а на картинке только телевизор, часов нет (в остальных четырёх пунктах нарисованы оба предмета) → дорисовать наручные часы рядом с телевизором · pair_tv_watch.webp
- [B] ю6 ДЗ 2 · 7 · «две собачки — Lucky и Mister», но кто из них кто, нигде не сказано → дописать «Lucky — маленькая белая, Mister — большой коричневый» · scene_two_dogs.webp
- [B] ю6 ДЗ 2 · 6(4) · «PE is funnier than Maths» по-английски значит «физкультура смешнее» → «PE is ___ than Maths.»: easier ✔ / more easy / easyer.
- [B] ю6 ДЗ 4 · 7 · заголовок с маленькой буквы «ответь на вопросы письменно», а текст начинается с обрывка «Но если сделаешь, будешь нереально крут и получишь ⭐» → заголовок «Ответь на вопросы письменно», обрывок убрать.
- [B] ю6 ДЗ 4 · 6 · (режим) «The best (good)»: форма-исключение нигде в домашке не дана, ребёнок напишет «the goodest» → `mode: "drag"` или дописать в заголовок «good → the best».
- [B] ю6 ДЗ 4 · 4 · «Составь предложения» из двух-трёх карточек («I’m | the strongest!») решается по заглавной букве и знаку, думать не надо → «Hammy | is | the fastest | of | all.» по ролику нельзя обещать, поэтому: «The blue whale | is | the biggest | animal | in | the world.» и «This | is | the most | interesting | book | in | the shop.»
- [B] ю6 ДЗ 5 · 1 и 8 · обещано «крутое интерактивное видео», «учитель прикрепил его в твоём личном кабинете» — в домашке видео нет, на платформе «личного кабинета» с ним тоже → из 1 убрать «а ещё крутое интерактивное видео», 8 заменить на «Отлично! Увидимся на занятии!»
- [B] ю6 ДЗ 6 · 4 · весь английский текст про приставки (шесть предложений) стоит в заголовке задания → заголовок «Прочитай текст и выбери слово в каждый пропуск», текст — в «Материал задания».
- [B] ю6 ДЗ 7 · 5(1) · «giraffes are thousands of years old and live in the desert» — бессмыслица (жирафам тысячи лет) → «It tells us that there were giraffes in the desert thousands of years ago.»
- [D] ю6 ДЗ 1 · 4 · (режим) ввод числа работает, но список фишек повторяет ответы дважды; если включать drag — bank [325, 200, 20, 115, 95, 35].
- [D] ю6 ДЗ 1 · 5(1, 7) · «phone» и «game console» здесь не принимаются, а в мини-диктантах того же юнита принимаются → добавить в accept.
- [D] ю6 ДЗ 3 · 1, ДЗ 4 · 1, ДЗ 6 · 1 · «Послушай песню и исправь предложения», «Для начала посмотри видео ниже и ответь на вопрос», «Начнём с аудирования» — а следующим экраном идёт мини-диктант → «Сначала мини-диктант, потом песня / видео / аудирование»; вопрос «Who is the fastest…?» перенести в заголовок видео (блок 3).
- [D] ю6 ДЗ 6 · 6(3) · «Who gave it to you?» — gave будет только в юните 7 → «Is it a present?»

## Юнит 7 · At the doctor’s
- [A] ю7 ДЗ 6 · 5 · (режим) слова надо печатать, а список в заголовке обманывает: «среди слов есть лишние — help · visit · say · feel · learn» — лишних там нет, шестого глагола remember в списке не хватает; «learnt» (так написано в соседнем задании 4) не засчитывается → `mode: "drag"`, bank [felt, said, visited, helped, learned, remembered, feels, helps, visit], заголовок «Вставь глаголы в краткое содержание. Три слова лишние»; если оставить ввод — `__learned|learnt__`.
- [B] ю7 ДЗ 5 · 3, 4, 5, 6 · история обрывается на 6-м кадре: кадров, где входит доктор и дети уходят, нет, а про них спрашивают пара «At that moment — the doctor came in», «Lucy and Ben said, ‘Bye, bye,’ — and went out of the room» и пункты 6–7 задания 6 → добавить кадры 7–8 разворота (в media их нет, нужен скан учебника); до этого убрать эти две пары и пункты 6–7 · story_hospital_1_4.webp, story_hospital_2.webp
- [B] ю7 ДЗ 5 · 1 · «каким был номер палаты, в которой лежал дедушка Бена?» — дедушки в больнице не было, это ловушка Хоракса → «в какую палату доктор привёл Бена и Люси?»
- [B] ю7 ДЗ 6 · 3 · текст, который просят прочитать, обрывается на середине («Jasper was her new best friend»): конца с наградой и газетой нет, он есть только в материале заданий 4–6 → вставить в блок 3 тот же полный текст, что в материале.
- [B] ю7 ДЗ 1 · 5 · принимаются только слова без артикля: «a headache», «a cold», «stomach ache», «a doctor» — ошибка, хотя в мини-диктантах ДЗ 4, 5, 7 принимаются → взять те же списки accept, что в ДЗ 7 · 2; под картинки дать подсказку по-русски (боль в ухе и т. д.).
- [B] ю7 ДЗ 2 · 6 · вместо инструкции заголовок «для самых больших умников» → «Напиши, что было на футбольном матче».
- [B] ю7 ДЗ 7 · 8–9 · просят написать свой рассказ «из жизни или выдуманный», а образец в отдельном блоке ПОСЛЕ задания и заканчивается другим заданием — «дальше досочиняешь ты: что случилось с Томом» → образец перенести в «Материал задания» 8 и закончить его: «Tom hurt his head. He was in hospital for three weeks. Now he is fine, and he always looks at the water first.» Последнюю строку про досочинение убрать.
- [B] ю7 ДЗ 7 · 4 · «It gets me outdoors.» ↔ кроссовки с рюкзаком: слова outdoors в курсе не было, и пикник на траве подходит не хуже → «I walk to school every day.»
- [D] ю7 ДЗ 7 · 6 · номер стоит дважды («1) 1. What’s the matter?») → убрать цифры из текста вопросов.
- [D] ю7 ДЗ 5 · 6 · «подсказки — пролистай наверх»: предыдущих заданий на экране нет → «Подсказки — в материале к заданию.»
- [D] ю7 ДЗ 1 и 3, 7 · слово пишется то «stomachache», то «stomach-ache» → везде «stomachache», как в карточке (ДЗ 3 · 3, ДЗ 6 · 6, ДЗ 7 · 7).
- [D] ю7 ДЗ 2 · 1, ДЗ 3 · 1, ДЗ 4 · 1, ДЗ 6 · 1 · «Для начала посмотри видео ниже / послушай песню / прочитай текст», а первым идёт мини-диктант → «Сначала мини-диктант, потом видео / песня / текст».

## Юнит 8 · Countries
- [A] ю8 ДЗ 6 · 3 · (режим) вписывают с клавиатуры, а верные по тексту ответы не принимаются: 7 «Max was ill for three days» (в тексте «very ill» и «felt sick» рядом), 2 «saw some / saw big rocks», 4 «didn't read» и 6 «didn't have» с прямым апострофом → `mode: "drag"` (bank уже годится: лишние were, read, happy); если оставить ввод — `__sick|ill__`, `__visited some|visited|saw some|saw__`, `__didn’t read|didn't read|did not read__`, `__didn’t have|didn't have|did not have__`.
- [B] ю8 ДЗ 6 · 5 · просят рассказ о путешествии Дэвида, а из машины времени выходит девочка в тёплой куртке и перчатках, мальчик её встречает → «Посмотри на картинку: Лиза вернулась из путешествия на машине времени. … Начни так: Lisa went to Greenland in the time machine …»; заголовок с большой буквы: «Напиши рассказ о путешествии Лизы» · story_david_time_machine.webp
- [B] ю8 ДЗ 7 · 8 · «I went to the sea but …» одинаково хорошо кончается и «I didn’t have fun!», и «there wasn’t any sun!»; ролик про Грега, откуда фразы, лежит в другой домашке (ДЗ 2 · 4) → вложить видео sm3_u8_hw7_b8.mp4 в «Материал задания», а пары сделать однозначными: «I went to the sea but — I didn’t swim.», «I didn’t want to swim because — there wasn’t any sun.», «I took my camera but — I didn’t take any photos.»
- [B] ю8 ДЗ 7 · 1 · «How many new wonders are there in the world? Прочитай текст и проверь себя!» — в тексте нет ни слова о числе новых чудес → «How many wonders of the world can you see on the map?» (ответ 7).
- [B] ю8 ДЗ 7 · 4 · описания заметно выше уровня: apart from, pollution, climate change, in danger в подсказке не объяснены → добавить в «Слова, которые помогут»: apart from — кроме; is in danger — в опасности; pollution — загрязнение; climate change — изменение климата.
- [B] ю8 ДЗ 2 · 4 · второе видео «каникулы Грега» стоит без задания: посмотрел и дальше; задание по нему в ДЗ 7 → перенести блок в ДЗ 7 перед заданием 8.
- [D] ю8 ДЗ 7 · 5(2) · вариант «2.300» по-английски читается как 2,3 → «2,300»; в вопросах 1–5 и в ДЗ 2 · 6, ДЗ 3 · 3, ДЗ 7 · 9 номер стоит дважды («1) 1.») → убрать цифры из текста.
- [D] ю8 ДЗ 7 · 3 · факты пронумерованы 1–7, и фотографии на карте тоже 1–7, но в другом порядке (1 на карте — Northern Lights, 1 в тексте — Grand Canyon) → в тексте поставить точки вместо номеров · reading_wonders_1.webp
- [D] ю8 ДЗ 1 · 5 · в двух заданиях с флагами нет Австралии, хотя она есть в карточках → добавить пару «Australia ↔ flag_australia.webp» (файл готов).
- [D] ю8 ДЗ 2 · 7, ДЗ 6 · 5, ДЗ 7 · 11 · заголовки с маленькой буквы → «Перепиши…», «Напиши…».
- [D] ю8 ДЗ 2, 3, 4, 5, 7 · 1 · «Прежде чем начать, посмотри видео», «Послушай песню», «Начни с того, что прочитай историю», а первым идёт мини-диктант → «Сначала мини-диктант, потом…».

## Юнит 9 · Weather
- [A] ю9 ДЗ 2 · 7 · (режим) надо напечатать со слуха целые фразы, списка не видно, а «cook», «cook dinner» (так этот же план назван в ДЗ 3 · 4) вместо «cook food» — ошибка → `mode: "drag"`; в bank лишние «a river», «the sea», «puppet show» после «I’m going to» не подходят по грамматике и отбрасываются без слушания → заменить на «go swimming», «play football», «read a book».
- [?A] ю9 ДЗ 1 · 3(1) · на картинке грозы идёт сильный дождь, а среди вариантов есть «rainy» — тоже верно → заменить «rainy» на «foggy» · weather_thunderstorm.webp
- [B] ю9 ДЗ 1 · 2, ДЗ 7 · 2(1) · thunderstorm переведено «шторм», на картинке гроза → «гроза» (и в карточке, и в подсказке диктанта) · weather_thunderstorm.webp
- [B] ю9 ДЗ 1 · 6(1, 6, 7) · «a thunderstorm», «a raincoat», «an umbrella» здесь ошибка, а в мини-диктантах ДЗ 4, 5 и 7 принимаются → взять те же списки accept; под картинки погоды дать подсказки по-русски (гроза, молния, дождливо, облачно): тучи на них похожи.
- [B] ю9 ДЗ 7 · 3 · «electric train» → No и «flip-flops» → No: ни того, ни другого в тексте нет, слова flip-flops в курсе не было вовсе → заменить на «sunglasses» (в тексте «they didn’t wear sunglasses») и «mobile phone».
- [B] ю9 ДЗ 4 · 6 · вместо инструкции заголовок «для самых больших умников!», а пример «Are you going to read a book?» — готовое предложение из предыдущего задания 5(4) → заголовок «Напиши вопросы одноклассникам об их каникулах», пример «Are you going to ride a horse?»
- [?B] ю9 ДЗ 4 · 5(1) · «snorkelling» больше нигде в домашках курса не встречается и не переведено → если слова нет в ролике, заменить на «Are you going to swim in the sea?»
- [B] ю9 ДЗ 3 · 1 · «Послушай песню и исправь предложения» — исправлять ничего не просят, задание 3 «выбери, как поётся» → «Сначала мини-диктант, потом послушаем песню и выберем слова из неё.»
- [D] ю9 ДЗ 1 · 5 · лишние фишки «game», «hear», «treasure» — из другой домашки, отбрасываются сразу → «windy», «sunny».
- [D] ю9 ДЗ 2 · 8 · заголовок с маленькой буквы «напиши о своих планах на неделю» → «Напиши…», а текст начать с «Напиши 3–4 предложения…».
- [D] ю9 ДЗ 5 · 1 · «выполни два упражнения», их четыре, и первым мини-диктант → «Сначала мини-диктант, потом история и задания к ней.» То же «для начала видео / текст» в ДЗ 4 · 1 и ДЗ 6 · 1.
- [D] ю9 ДЗ 7 · 4 · «Ты почти справился с домашним заданием» — это четвёртый блок из тринадцати; фишки «swimming boots» и «cart» лежат дважды → заголовок «Прочитай письмо и заполни пропуски», вместо дублей «steam train», «sunglasses».
- [D] ю9 ДЗ 7 · 12 · четыре вопроса из пяти дословно повторяют задания 10 и 11 → оставить, но 2–3 заменить: «Are you going to fly a kite this weekend?», «What are you going to eat for dinner?»
- [D] ю9 ДЗ 3 · 3 · номер стоит дважды («1) 1.») → убрать цифры из текста вопросов.

## Роли домашек
Теме своего юнита соответствуют 36 домашек из 37, исключение — ю6 ДЗ 7. Нумерация ролей сдвинута одинаково во всех юнитах 5–9: ДЗ 2 — грамматика, ДЗ 3 — песня на ту же грамматику, **ДЗ 4 — вторая грамматика (не история)**, **ДЗ 5 — история (не навыки)**, **ДЗ 6 — текст для чтения и аудирование (не межпредметное)**, ДЗ 7 — межпредметное. Похоже на порядок уроков учебника, двигать не предлагаю. Отдельно:
- ю5 ДЗ 7 — экология моря, ДЗ 8 — вымершие животные: повторения всего юнита (морские животные + was/were) перед тестом нет.
- ю6 ДЗ 7 — наскальная живопись (charcoal, twig, rock powder), с гаджетами связи нет; повторение — в ДЗ 8, но сравнительной и превосходной степени в нём нет ни в одном задании, кроме диалога.
- ю7 ДЗ 7 — здоровый образ жизни и разговор у врача; Past Simple только в письме, заданий с ключом на него нет.
- ю8 ДЗ 7 и ю9 ДЗ 7 — межпредметное и повторение в одной домашке, по 9 заданий (у остальных 4–7); в ю8 два письма подряд по объёму (6 и 11).

## Короткие домашки (меньше 6 заданий) — по два добора
Формат: **а)** и **б)**; верный ответ после «→». Слова и грамматика только этого урока.
- ю5 ДЗ 3 (4): **а)** Выбери was или were: «The seal ___ on the beach.» → was; «The dolphins ___ happy.» → were; «The shell ___ big.» → was; «The jellyfish (одна) ___ blue.» → was. **б)** Соедини вопрос и ответ: Was the octopus sad? → Yes, it was. · Were the starfish scared? → Yes, they were. · Was the turtle bad? → No, it wasn’t. · Were its teeth short? → No, they weren’t.
- ю5 ДЗ 7 (5): **а)** Составь предложения: The sea was clean in 1990. · There were a lot of fish. · The sea isn’t clean today. **б)** Распредели: Yesterday / Today — was, were, wasn’t / is, are, isn’t.
- ю5 ДЗ 8 (4): **а)** Напиши was или were: «Megalodons ___ very big.» → were; «A megalodon ___ a shark.» → was; «Its teeth ___ long.» → were. **б)** Верно или неверно: There are megalodons in the sea now. → неверно; Megalodons were big. → верно; A seahorse is bigger than a megalodon. → неверно.
- ю6 ДЗ 1 (4): **а)** Прочитай и выбери гаджет: «It’s dark. I can’t see.» → torch; «I’m very hot.» → electric fan; «I live on the tenth floor.» → lift; «I want to clean my teeth.» → electric toothbrush. **б)** Распредели: можно положить в карман / нельзя — mobile phone, torch, walkie-talkie / lift, electric fan, games console.
- ю6 ДЗ 2 (5): **а)** Впиши слово в сравнительной степени: big → bigger; fast → faster; funny → funnier; expensive → more expensive; interesting → more interesting. **б)** Найди верное предложение: A lift is bigger than a torch. ✔ / A lift is more big than a torch. / A lift is biger than a torch.
- ю6 ДЗ 3 (4): **а)** Соедини гаджет и действие: electric fan → I feel colder. · torch → I see everything. · walkie-talkie → I talk to my friend. · games console → I play and have fun. **б)** Составь предложения: The torch comes on. · My laptop is faster than your tablet. · What happens when you press the button?
- ю6 ДЗ 4 (5): **а)** Выбери форму: «This is ___ lift in the city.» → the fastest / faster / fastest than; «It’s ___ book in the shop.» → the most interesting / most interesting / the interestingest; «She’s ___ girl in our class.» → the funniest / the most funny / funnier. **б)** Соедини: good → the best; big → the biggest; happy → the happiest; expensive → the most expensive.
- ю6 ДЗ 5 (4): **а)** Верно или неверно: Buster makes the scary noise. → верно; Lucy asks about a walkie-talkie. → верно; Horax wants to find the kids. → верно. **б)** Составь предложения: Have you got a walkie-talkie? · The torch was a good idea. · Buster is the best dog in the world.
- ю6 ДЗ 6 (5): **а)** Соедини: You take it to a dark cellar. → torch · You use it when you are hot. → electric fan · You play games on it. → games console · You go up in it. → lift. **б)** Составь предложения: My tablet is bigger than my phone. · This games console is the most expensive.
- ю6 ДЗ 7 (5): **а)** Послушай слово и найди картинку (match, 🔊 слева): charcoal, twig, lamp, rock powder, cave ceiling — картинки из задания 3. Тогда задание 3 — глазами, это — на слух. **б)** Выбери: «Charcoal is ___.» → black / blue / green; «A twig comes from a ___.» → tree / lamp / camel; «Cave paintings are ___ than our pictures.» → older / the oldest / more old.
- ю6 ДЗ 8 (4): **а)** Выбери форму: «A laptop is ___ than a torch.» → bigger; «This is ___ phone in the shop.» → the cheapest; «A games console is ___ than a toothbrush.» → more expensive. **б)** Составь предложения: How much is the green torch? · The blue one is cheaper. · Can I buy the electric fan, please?
- ю7 ДЗ 1 (4): **а)** Послушай и выбери картинку: earache, toothache, cough, cold, nurse. **б)** Распредели: People / Problems — doctor, nurse / cold, cough, headache, toothache.
- ю7 ДЗ 2 (4): **а)** Впиши прошедшее время: look → looked; shout → shouted; visit → visited; smile → smiled; listen → listened. **б)** Составь предложения: I visited my grandma yesterday. · She listened to music on Sunday. · We were in the park.
- ю7 ДЗ 3 (4): **а)** Соедини: is → was; are → were; get → got; swallow → swallowed. **б)** Выбери: «The girl ___ in the kitchen yesterday.» → was / were / is; «She ___ a stomachache.» → got / get / gets; «Her friends ___ at home.» → were / was / are.
- ю7 ДЗ 5 (4): **а)** Впиши прошедшее время (по истории): get → got; say → said; want → wanted; find → found. **б)** Составь предложения: Ben got a text message. · It was a trick. · They found Horax in the room.
- ю7 ДЗ 6 (4): **а)** Верно или неверно: Emma had a bad toothache. → неверно; Her parents took her to hospital. → верно; Jasper was the biggest dog. → верно; Jasper was a cat. → неверно. **б)** Соедини: take → took; have → had; feel → felt; say → said.
- ю8 ДЗ 1 (5): **а)** Послушай страну и найди флаг: Egypt, Turkey, China, Brazil, Australia (флаг Австралии готов, в заданиях его нет). **б)** Распредели: How many letters? 5 / 6 / 9 — Egypt, Chile, China, Spain, India / Mexico, Brazil, Turkey / Argentina, Australia.
- ю8 ДЗ 2 (4): **а)** Выбери: «We didn’t ___ to the beach.» → go / went; «She didn’t ___ a horse.» → ride / rode; «He didn’t ___ goodbye.» → say / said; «I didn’t ___ happy.» → feel / felt. **б)** Составь предложения: I didn’t go to Spain. · We didn’t see any elephants. · She didn’t give me an apple.
- ю8 ДЗ 3 (4): **а)** Соедини страну и предложение: China → I didn’t see the Great Wall. · Egypt → I didn’t see the Pyramids. · Australia → I didn’t see any kangaroos. · India → I didn’t see any tigers. **б)** Составь предложения: I went to Spain last year. · We didn’t see the sun. · They went to Mexico but they didn’t swim.
- ю8 ДЗ 4 (5): **а)** Выбери вопросительное слово: «___ did you go? — To Turkey.» → Where; «___ did you stay? — For two weeks.» → How long; «___ did you go with? — With my mum.» → Who; «___ did you get up? — At 8 o’clock.» → When.
  **б)** Выбери короткий ответ: Did you go to Chile? 👍 → Yes, I did.; Did she see the sea? 👎 → No, she didn’t.; Did they have fun? 👍 → Yes, they did.
- ю8 ДЗ 6 (4): **а)** Верно или неверно: The family went to Chile. → верно; Max was ill for a week. → неверно (три дня); They saw big rocks. → верно. **б)** Соедини: see → saw; eat → ate; have → had; go → went.
- ю9 ДЗ 1 (4): **а)** Распредели: Weather / Clothes and things — rainy, cloudy, windy, foggy / boots, raincoat, umbrella. **б)** Выбери по смыслу: «It’s raining. Put on your ___.» → raincoat; «It’s ___. Let’s fly a kite!» → windy; «I can’t see the road. It’s ___.» → foggy.
- ю9 ДЗ 4 (4): **а)** Выбери короткий ответ: Are you going to swim? 👍 → Yes, I am.; Is she going to read? 👎 → No, she isn’t.; Are they going to play tennis? 👍 → Yes, they are. **б)** Впиши Are или Is: «___ you going to take photos?» → Are; «___ he going to fly a kite?» → Is; «___ they going to sing?» → Are; «___ your mum going to cook?» → Is.
- ю9 ДЗ 5 (4): **а)** Верно или неверно: Horax is the librarian. → верно; The magic word is ‘finders’. → неверно (friends); Ben and Lucy find the treasure. → верно. **б)** Составь предложения: The door has a message. · They are going to find the treasure. · Horax isn’t going to go in.
- ю9 ДЗ 6 (4): **а)** Выбери: «Liam is going to ___ in Florida.» (план в начале) → swim / ski / ride a horse; «There’s going to be a lot of ___.» → rain / snow / sun; «It isn’t going to be ___.» → sunny / windy / rainy. **б)** Составь предложения: Tomorrow I’m going to swim in the sea. · It’s going to be cold and windy. · We’re going to play a game.

## Вне моей части — тот же дефект «режим не задан»
sm3 ю2 ДЗ 6 · 7, ю4 ДЗ 5 · 8; sm1 ю7 ДЗ 2 · 12, ДЗ 3 · 13, ДЗ 4 · 8, ДЗ 6 · 8, ДЗ 7 · 8. В остальных курсах таких блоков нет. Проверить каждый: видит ли ребёнок слова, из которых выбирает.

## Итог
- Открыто листов: 96 из 96 (ю5 — 22, ю6 — 19, ю7 — 18, ю8 — 17, ю9 — 20), 37 домашек. Тестов и Final Test среди листов нет.
- Находок 66: A — 12 (одна под вопросом), B — 33 (одна под вопросом), C — 0, D — 21. Предложений добора — 25 домашек.
- Без находок: ю6 ДЗ 8. Только замечание к приветствию: ю7 ДЗ 4, ю8 ДЗ 4, ю8 ДЗ 5.
- Проверить не удалось: записи и ролики (доступа к ним при вычитке не было). Ключи на слух не сверены: песни ДЗ 3 всех юнитов; ю6 ДЗ 6 · 3; ю6 ДЗ 8 · 3; ю7 ДЗ 6 · 6; ю8 ДЗ 6 · 4; ю9 ДЗ 2 · 7; ю9 ДЗ 6 · 6; задания по роликам (ю7 ДЗ 2 · 4, ю8 ДЗ 4 · 4, ю9 ДЗ 4 · 4); образцы говорения-записи ю8 ДЗ 4 · 7 и ю9 ДЗ 7 · 12.
- Планов уроков SM3 не было: «незнакомое слово» значит «нет в карточках и в более ранних домашках курса».
