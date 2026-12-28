"""Сборка интерактивного урока New Year 10–12 «Home Alone» (beginners и advanced).
template.html + CSS из lessons/halloween/4-6.html + план урока → lessons/newyear/10-12_beginners.html, 10-12_advanced.html
Запуск: python3 builds/newyear/10-12/build.py"""
import re, json, os, glob
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
hw = open(R + '/lessons/halloween/4-6.html').read()
css = re.search(r'<style>\n(.*?)</style>', hw, re.S).group(1)
T = open(H + '/template.html').read()
# кнопка Skip в New Year ждёт отдельного слова Анны (23.12.2026 «пока не надо»): без SKIP=1 собираем с прежней стрелкой
SKIP = os.environ.get('SKIP')
if not SKIP:
    a = '<button class="nav-skip" id="navFwd" title="Пропустить задание">Skip</button>'; assert T.count(a) == 1; T = T.replace(a, '<button class="nav-arrow" id="navFwd" title="skip">&#8594;</button>')
LESSON_KEY = lambda adv: '10-12_' + ('advanced' if adv else 'beginners')

def plan_new(adv=None):
    import sys, os
    here = os.path.dirname(os.path.abspath(__file__))
    sys.path[:0] = [here, os.path.dirname(here)]
    import importlib.util, plan_v2
    spec = importlib.util.spec_from_file_location('plan_data_' + os.path.basename(here).replace('-', '_'), os.path.join(here, 'plan_data.py'))
    pd = importlib.util.module_from_spec(spec); spec.loader.exec_module(pd)
    P = pd.data() if adv is None else pd.data(adv)
    return plan_v2.page(P, LESSON_KEY(adv))


M = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/'
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/newyear/'
A = {os.path.basename(p)[:-5]: M + 'newyear/10-12/' + os.path.basename(p) for p in sorted(glob.glob(R + '/media/newyear/10-12/*.webp'))}
# scenes in full size (…_hd.webp) where there is one: the 1400 px copies were soft on big screens
for k in list(A):
    if k.endswith('_hd'):
        A[k[:-3]] = A.pop(k)
for k in ['tree_big', 'w_star', 'bell_gold', 'bell_red', 'bell_blue', 'bell_silver', 'w_lights']:
    A['n79_' + k] = M + 'newyear/7-9/' + k + '.webp'
for k in A:
    assert os.path.exists(R + '/media/' + A[k].replace(M, '')), k
BEG = ['door', 'window', 'lamp', 'bell', 'balloon', 'snowball', 'phone', 'house']
ADVW = ['burglar', 'bucket', 'feathers', 'rug', 'toy', 'net', 'stairs', 'police']
WORD_AUDIO = {w: ST + 'words/' + w + '.mp3' for w in BEG + ADVW}
MUSIC = ST + 'music_10-12_13.mp3'
VIDEO = [ST + '10-12/ny_10-12_v1_zavyazka.mp4', ST + '10-12/ny_10-12_v2_final.mp4']


def row(pg, task, tl):
    return f'<tr><td class="pg">{pg}</td><td>{task}</td><td class="tl">{tl}</td></tr>\n'


D = ' Кружочки вверху показывают раунды.'
C = ' Задание выполнено — часы в углу переводятся на 10 минут вперёд (в 9:00 придут воры). С 8:40 часы тикают и мигают красным.'


def plan(adv):
    words = ', '.join(ADVW if adv else BEG)
    r = []
    p = 1
    r.append(row(p, '<b>How are you?</b> Три лица мальчика: весёлый, грустный, сердитый. Ученик выбирает и отвечает.', '"Hello! How are you?" "I\'m happy!"')); p += 1
    r.append(row(p, '<b>Видео — завязка.</b> Мальчик остался дома один. После видео — вопросы на экране: <i>Who do you celebrate New Year with? Would you like to be home alone?</i>' + (' <i>Why?</i>' if adv else '') + ' Если видео не грузится — кнопка «Видео не грузится? → картинка»: мальчик один в гостиной, учитель рассказывает сам.', '"Who do you celebrate New Year with?" "With my family!" "Would you like to be home alone?"')); p += 1
    r.append(row(p, '<b>Семья уезжает (комикс).</b> Три кадра, Next или нажатие — следующий: семья в спешке выбегает с чемоданами (<i>Quick! The plane is at ten o’clock!</i>), машина уезжает (<i>Bye-bye, house!</i>), у двери остался герой: <i>Hey! Wait! I’m here! …Home alone?</i> Учитель спрашивает: <i>Who is in the car? Where are they going? Who is at home?</i>', '"Look! Where are they going?" "Who is at home?"')); p += 1
    r.append(row(p, '<b>What can you see?</b> Дом в разрезе, в нём горит свет. Золотая рамка по очереди выделяет комнату: гостиная, кухня, прихожая, спальня, детская, ванная. '
             + ('Название комнаты написано сверху. Ученик называет комнату и всё, что в ней видит.' if adv else 'Учитель называет комнату, ученик повторяет и называет, что видит (можно по-русски, учитель даёт английское слово).') +
             ' Следующая комната — Next или нажатие на картинку.', '"What room is it?" "What can you see in the kitchen?" "I can see a ..."')); p += 1
    r.append(row(p, '<b>Decorate the tree.</b> Гостиная, посередине голая ёлка в корзине. Справа украшения: звезда, колокольчики (красный, золотой, синий, серебряный), гирлянда. '
             + ('Задание на экране: <i>Put two red bells on it!</i> Ученик перетаскивает украшения на ёлку и говорит, что вешает.' if adv else 'Учитель говорит, что повесить, ученик перетаскивает украшение на ёлку.') +
             ' Звезда встаёт на макушку сама. Когда есть звезда и два украшения, ёлка начинает светиться. Next вешает одно украшение за ученика.', '"Put the star on top of the tree!" "Put a red bell on the tree."')); p += 1
    r.append(row(p, '<b>What\'s on the tree?</b> Ёлка, которую нарядил ученик. '
             + ('Утверждения про ёлку — <i>True</i> или <i>False</i>: <i>There are two red bells on the tree.</i> Ученик читает и проверяет по своей ёлке.' if adv else 'Учитель задаёт четыре вопроса, на экране подсказка-картинка: <i>What\'s at the top of the tree? How many bells are there? What colour are the bells? Are there lights on the tree?</i>') +
             '', '"How many bells are there?" "There are three bells."')); p += 1
    r.append(row(p, '<b>Сообщение.</b> Вечер, тёмный дом. На телефон приходит сообщение: <i>' + ('We know you are home alone. We are going to come to your house at 9 o\'clock!' if adv else 'We are coming to your house at 9 o\'clock!') + '</i> и фото двух воров. В углу появляются часы — 8:00. Учитель: <i>«До девяти час. Готовим дом!»</i>', '"Look! A message!" "Who are they?" "Burglars!" "Oh no!"')); p += 1
    r.append(row(p, '<b>Обход дома с фонариком — новые слова.</b> Дом тёмный. Водите мышкой (пальцем) — фонарик светит, где указатель. В луче видны огоньки: нажмите на огонёк — карточка, урок произносит слово, ученик повторяет, а комната, где нашли вещь, загорается. Нажатие на карточку её закрывает. Нашли всё — светится весь дом.' + C + D, '"What\'s this?" "It\'s a ' + ('bucket' if adv else 'bell') + '!" "Say it!"')); p += 1
    if adv:
        r.append(row(p, '<b>Магазин ловушек.</b> Слева список покупок (a bucket, feathers, a rug, toys, a net). Ученик читает пункт и находит вещь на полке, учитель нажимает — вещь летит в корзину, пункт зачёркивается, из кошелька уходят две монетки. В конце — чек со всеми покупками: <i>How much is the rug? How much is it all?</i>' + C + D, '"What\'s on the list?" "A bucket!" "How much is it?" "Two coins." "Ten coins!"'))
    else:
        r.append(row(p, '<b>Магазин ловушек.</b> Сверху надпись <i>Buy: …</i>: не читает — голос говорит слово (жёлтая кнопка «🔊 Listen» повторяет), читает — слово написано, без звука. Ученик находит вещь на полке, учитель нажимает — вещь летит в корзину мальчика, из кошелька уходят две монетки. Неверно — вещь качается. В конце — чек с покупками: считаем монетки вслух.' + C + D, '"Listen! What do we buy?" "A bell!" "Here it is!"'))
    p += 1
    r.append(row(p, '<b>Расставь ловушки.</b> Дом в разрезе, справа ловушки: ведро с перьями, колокольчик, липкий коврик, шары, гирлянда-сеть, пищащие игрушки, снежки. Мигающие кружки — места (над дверью, на двери, у порога, за дверью, у лестницы, на полу, у окон). Перетащите ловушку в кружок (или просто нажмите на неё — встанет на своё место). Поставленную можно передвинуть в другой кружок, вытащить за пределы — снимется. Ученик решает сам, куда что ставить. Поставленная ловушка оживает: колокольчик звенит, шары покачиваются, игрушки пищат, гирлянда мигает.' + (' Ловушка встаёт на место, и внизу появляется фраза <i>I\'m going to put the bell … the door.</i> У каждого места один верный предлог (над дверью — over, на двери — on, рядом с дверью — next to, под ёлкой — under, под столом — under, на лестнице — on, у окна — next to). Ученик выбирает предлог: верный загорается зелёным и фраза собирается, неверный краснеет и качается.' if adv else ' Называет ловушку: <i>A bell! Balloons!</i>') + ' Next ставит за ученика следующую ловушку; когда стоят все семь — идём дальше (пропустить — стрелка →).' + C, '"Where do we put the bell?" "On the door!"' + (' "I\'m going to put the balloons behind the door."' if adv else ''))); p += 1
    r.append(row(p, '<b>Свет и музыка.</b> Дом снаружи, окна тёмные, в каждом окне — картинка. ' + ('Вверху написано слово' if adv else 'Не читает — урок говорит слово (🔊 Listen повторяет); читает — слово написано') + ', ученик находит окно, учитель нажимает — окно загорается, в нём танцуют гости. Пять окон — дом выглядит полным, вечеринка!' + C + D, '"Which window?" "This one!" "Look! A party!"')); p += 1
    r.append(row(p, '<b>Поймай!</b> Внизу мальчик с корзиной — водите мышкой (пальцем) влево-вправо. Сверху падают вещи. ' + ('Сверху написано, что ловить.' if adv else 'Не читает — голос говорит, что ловить (🔊 Listen повторяет); читает — слово написано.') + ' Ловим только названное: шесть поймали — готово. Поймал не то два раза подряд — минус одно очко. Next ловит за ученика по одной.' + C, '"Catch the ' + ('net' if adv else 'balloon') + '!" "Left! Right!" "Got it!"')); p += 1
    r.append(row(p, '<b>Без пяти девять.</b> Музыка стихает. По дорожке к дому идут две тени, слышны шаги, скрипит ручка, стук в дверь — и на весь экран «9:00!». Учитель шёпотом: <i>«Shh! Listen! Who is it?»</i> (Next — пропустить ожидание.)', '"Shh! Listen!" "Who is it?" "The burglars!"')); p += 1
    r.append(row(p, '<b>Ловушки сработали — комикс.</b> Четыре кадра, тёмные и размытые, текущий в жёлтой рамке. Ученик всматривается и называет ловушку (' + ('bucket and feathers, sticky rug, balloons, net' if adv else 'перья, коврик, шары, сеть — как может') + '), потом выбирает её внизу из четырёх картинок — кадр открывается со звуком: вор в перьях, прилип к коврику, шары лопаются, запутались в гирлянде. Неверная картинка качается.' + D, '"Look! What\'s the trap?" "Feathers!" "Pop! Pop!"')); p += 1
    r.append(row(p, '<b>Звони в полицию.</b> Телефон: наберите 1-0-2 (цифры подсвечены) и нажмите «📞 Call». Ученик говорит: <i>' + ('Help! Police! Two burglars are in my house!' if adv else 'Help! Police!') + '</i> Гудки, сирена, подъезжает полицейская машина.', '"Call the police!" "One, oh, two!" "Help! Police!"')); p += 1
    r.append(row(p, '<b>Видео — финал.</b> Полиция увозит воров. Вопрос на экране: ' + ('<i>What happened to the burglars? Where are they going?</i>' if adv else '<i>Bye-bye, burglars!</i>') + ' Если видео не грузится — картинка: полицейский сажает воров в машину.', '"Bye-bye, burglars!" "Well done!"')); p += 1
    if adv:
        r.append(row(p, '<b>Отчёт для полиции.</b> Слева два кадра (перья, сеть), справа текст с пропусками. Ученик читает вслух, выбирает слово внизу — учитель нажимает на слово, потом на пропуск (любое слово в любой пропуск, нажатие на пропуск убирает слово). Заполнили — «✓ Check»: верные зеленеют, неверные возвращаются.', '"Read the report." "What\'s the missing word?" "Feathers!"')); p += 1
    r.append(row(p, '<b>Финал.</b> Дом сияет, гости танцуют, салют, мальчик прыгает: <i>Happy New Year!</i>', '"We did it!" "Happy New Year!"')); p += 1
    r.append(row(p, '<b>Бонусные игры (если есть время).</b> Любые, в любом порядке, или сразу <b>Finish 🏁</b>. «🎮 ←» — к списку.<br>'
             '• <b>Снежки</b> — воры выглядывают из окон и из двери, у каждого над головой картинка. ' + ('Слово написано' if adv else 'Голос говорит слово (читающим — написано)') + ', ученик ищет вора с этой вещью, учитель нажимает — снежок летит, вор пугается и прячется. Не успели — воры прячутся и выглядывают в других окнах. Шесть попаданий.<br>'
             '• <b>Найди отличия</b> — два дома в разрезе рядом, на правом семь отличий: синий диван, нет луны, зелёный бант на крыше, синий коврик у двери, утёнок, шарик, телефон. Ученик находит и называет: <i>' + ('The sofa is blue. There is a phone on the table.' if adv else 'A phone! A balloon!') + '</i> Нажатие на вещь (в любой из картинок) обводит её на обеих. Не могут найти — кнопка «💡 Hint» внизу слева: одно ещё не найденное отличие мигает жёлтым кружком на обеих картинках.<br>'
             '• <b>Тень за шторой</b> — в окне за шторой силуэт. Ученик угадывает: <i>Is it a ' + ('bucket' if adv else 'phone') + '?</i> Нажатие — шторы раздвигаются, предмет в цвете' + ('' if adv else ', урок произносит слово (читающим — слово написано)') + '. Ещё нажатие — следующий.<br>'
             '• <b>New Year bucket list</b> — 12 карточек-дел (нарядить ёлку, кататься на коньках, салют, загадать желание, санки, какао…). Ученик выбирает, что хочет сделать в Новый год, — пункт появляется в списке справа; своё можно вписать. Вопросы: <i>What do you want to do this New Year? Why?</i>', '"Throw a snowball!" "What\'s different?" "What is it?" "What do you want to do?"')); p += 1
    r.append(row(p, '<b>Сертификат «Home Alone Hero».</b> Впишите имя — сертификат с героем, которого выбрали на старте (мальчик, девочка или оба). «Save» — скачать и отправить.', '"You are a hero!" "Happy New Year!" "Goodbye!"'))
    lvl = 'advanced' if adv else 'beginners'
    meta = (f'<b>Цель:</b> слова {words}' + ('; be going to, предлоги on / under / behind / next to / over, чтение отчёта' if adv else '') +
            '. &nbsp; <b>Длительность:</b> 40–45 мин. &nbsp; <b>Уровень:</b> 10–12, ' +
            ('продолжающие — читают, задания с текстом.' if adv else 'нулевой. <b>Перед стартом выберите на первом экране: ребёнок читает или нет.</b> Не читает — слова говорит урок, на экране картинки. Читает — слова написаны, без звука.') +
            ' &nbsp; <b>Герой:</b> на первом экране выберите мальчик, девочка или оба (для группы) — герой будет на всех экранах и в сертификате.' + ' &nbsp; <b>Сюжет:</b> ты дома один, в 9 вечера придут двое воров — готовим дом: покупаем и расставляем ловушки, зажигаем свет, звоним в полицию. Часы в углу показывают, сколько осталось.')
    return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — New Year 10-12 ' + lvl + '</title>\n<style>\n'
            "body{font-family:'Segoe UI',Arial,sans-serif;background:#eef3fb;color:#1d2a50;padding:24px;max-width:1000px;margin:0 auto;line-height:1.5}\n"
            'h1{color:#2c4fa8;font-size:26px}\n.meta{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.meta b{color:#2c4fa8}\n'
            'table{width:100%;border-collapse:collapse;margin:14px 0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.1)}\n'
            'th{background:#2c6bed;color:#fff;padding:10px 12px;text-align:left;font-size:14px}\ntd{padding:10px 12px;border-bottom:1px solid #eee;vertical-align:top;font-size:14px}\n'
            'tr:nth-child(even){background:#f6f9ff}\n.pg{font-weight:700;color:#e8403b;font-size:18px;text-align:center;width:50px}\n.tl{color:#1a7a3a;font-style:italic}\n'
            '.voc{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n</style></head><body>\n'
            '<h1>🏠 План урока: New Year — Home Alone (10–12 лет, ' + lvl + ')</h1>\n'
            '<div class="meta">' + meta + '</div>\n'
            '<table>\n<tr><th>Стр.</th><th>Задание и инструкция</th><th>Teacher\'s language (англ.)</th></tr>\n' + ''.join(r) + '</table>\n'
            '<div class="voc"><b>🗂️ Лексика урока:</b> ' + words + ' • happy, sad, angry • "Help! Police!", "Happy New Year!"' + (' • I\'m going to put … on / under / behind / next to / over …' if adv else '') + '</div>\n'
            '<div class="voc" style="font-size:13px;color:#777"><b>Навигация:</b> стрелки ← → внизу — вернуться или пропустить страницу; центральная кнопка Next загорается, когда задание выполнено, а до этого делает один шаг за ученика. '
            'Номера страниц внизу справа совпадают с этой таблицей. 📋 — этот план, 🎵 — музыка (на видео выключается сама).</div>\n</body></html>\n')


def preload(urls):
    return ('<div id="hwPre" style="position:fixed;inset:0;z-index:99999;background:#0e1a3a;color:#e9f1ff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px Arial,sans-serif;gap:14px">'
            '<div>Loading…</div><div style="width:260px;height:10px;border-radius:6px;background:#263a6e;overflow:hidden"><div id="hwPreBar" style="height:100%;width:0;background:#ffc63a"></div></div></div>'
            '<script>window.__blob={};window.B=function(u){return (u&&window.__blob[u])||u};(function(){var U=' + json.dumps(urls) + ',n=0,done=false;'
            'function fin(){if(done)return;done=true;var e=document.getElementById("hwPre");if(e)e.remove();}'
            'function one(){n++;var b=document.getElementById("hwPreBar");if(b)b.style.width=Math.round(100*n/U.length)+"%";if(n>=U.length)fin();}'
            'U.forEach(function(u){fetch(u,{mode:"cors"}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){window.__blob[u]=URL.createObjectURL(b);'
            'if(b.type.indexOf("image")===0){var i=new Image();i.src=window.__blob[u];return (i.decode?i.decode():Promise.resolve()).catch(function(){})}}).then(one,one)});'
            'if(!U.length)fin();setTimeout(fin,25000);})();</script>')


os.makedirs(R + '/lessons/newyear', exist_ok=True)
for lvl in ['beginners', 'advanced']:
    adv = lvl == 'advanced'
    wa = {w: WORD_AUDIO[w] for w in (ADVW if adv else BEG)}
    t = T.replace('/*HW_CSS*/', css, 1).replace('<!--PRELOAD-->', preload(sorted(set(A.values())) + sorted(set(wa.values())) + [MUSIC]), 1)
    t = t.replace('/*LEVEL*/', lvl).replace('/*LEVELJS*/', json.dumps('adv' if adv else 'beg'), 1)
    t = t.replace('/*ASSETS*/', json.dumps(A), 1).replace('/*MUSIC*/', json.dumps(MUSIC), 1).replace('/*VIDEO*/', json.dumps(VIDEO), 1)
    t = t.replace('/*WORDAUDIO*/', json.dumps(wa), 1)
    t = t.replace('/*PLAN*/', json.dumps(plan_new(adv)).replace('</', '<\\/'), 1)
    for ph in ['/*HW_CSS*/', '/*ASSETS*/', '/*PLAN*/', '<!--PRELOAD-->', '/*LEVEL', '/*VIDEO', '/*WORDAUDIO', '/*MUSIC']:
        assert ph not in t, ph
    assert 'classroom.wowteach.ru' not in t
    open(R + f'/lessons/newyear/10-12_{lvl}.html', 'w').write(t)
    print(lvl, len(t))
