"""Сборка интерактивного урока New Year 7–9 «Inside the Snow Globe» (beginners и advanced).
template.html + CSS из lessons/halloween/4-6.html + план урока → lessons/newyear/7-9_beginners.html, 7-9_advanced.html
Запуск: python3 builds/newyear/7-9/build.py"""
import re, json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(__file__)
hw = open(R + '/lessons/halloween/4-6.html').read()
css = re.search(r'<style>\n(.*?)</style>', hw, re.S).group(1)
T = open(H + '/template.html').read()
LESSON_KEY = lambda adv: '7-9_' + ('advanced' if adv else 'beginners')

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
N7 = M + 'newyear/7-9/'
N4 = M + 'newyear/4-6/'
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/newyear/'
k7 = ['square_dark', 'square_lit', 'globe_desk', 'guide_wave_f', 'guide_point_f', 'guide_jump_f', 'w_snowflake', 'postcard_town',
      'street_closed', 'street_open', 'street_sky', 'tree_big', 'forest_hop', 'cam_back', 'ico_hockey', 'ico_camera',
      'square_notree', 'rink_nogoal', 'hk_goal', 'goalie', 'w_gingerhouse',
      'g_fort', 'g_gift', 'g_candy', 'g_gingerman', 'g_lamp', 'g_sled', 'g_skates', 'g_deer', 'g_owl', 'parcel_red_v2', 'parcel_green_v2', 'parcel_blue_v2', 'mail_sack_v2', 'rink', 'puck', 'ice_spot', 'street_evening',
      'g_globe', 'g_house_red', 'g_house_blue', 'g_house_yellow', 'g_tree', 'g_tree_lights', 'g_snowman', 'g_snowman_hat', 'g_star']
k7 += ['w_' + w for w in ['house', 'tree', 'star', 'bell', 'snowman', 'snow', 'window', 'lights']]
k7 += ['bell_' + c for c in ['gold', 'silver', 'red', 'blue', 'green', 'purple']]
k7 += ['drift_%d' % i for i in range(1, 7)]
A = {k: N7 + k + '.webp' for k in k7}
for k in ['emo_sm_happy', 'emo_sm_sad', 'emo_sm_angry', 'snowball', 'frame']:
    A[k] = N4 + k + '.webp'
for k in A:
    f = R + '/media/' + A[k].replace(M, '')
    assert os.path.exists(f), f
WORD_AUDIO = {w: ST + 'words/' + w + '.mp3' for w in ['snow', 'house', 'tree', 'star', 'bell', 'snowman', 'window', 'lights']}
WORD_AUDIO.update({'to_' + c: ST + 'words/to_' + c + '.mp3' for c in ['red', 'blue', 'yellow']})
ADV_AUDIO = {'Christmas tree': ST + 'words/christmas_tree.mp3', 'gingerbread house': ST + 'words/gingerbread_house.mp3', 'snowflake': ST + 'words/snowflake.mp3'}
SFX = {}
MUSIC = ST + 'music_4-6_7-9.mp3'


def row(pg, task, tl):
    return f'<tr><td class="pg">{pg}</td><td>{task}</td><td class="tl">{tl}</td></tr>\n'


D = ' Кружочки вверху показывают раунды.'
L = ' Когда задание выполнено, на шкале огоньков вверху загорается новый огонёк.'


def plan(adv):
    words = 'snowflake, gingerbread house, Christmas tree, star, bell, snowman, window, lights' if adv else 'snow, house, tree, star, bell, snowman'
    r = []
    p = 1
    r.append(row(p, '<b>How are you?</b> Три снеговика: весёлый, грустный, сердитый. Ученик выбирает «своего» и отвечает.', '"Hello! How are you?" "I\'m happy!"')); p += 1
    r.append(row(p, '<b>Снежный шар (история по-русски).</b> На столе — снежный шар с крошечным городком. Учитель: <i>«Давай потрясём шар!»</i> Ученик водит мышкой/пальцем влево-вправо над шаром — шар трясётся, снег кружится всё сильнее. Натрясли — в шаре открывается светящаяся воронка, нас затягивает внутрь, вспышка — и мы на тёмной площади городка: огни погасли.', '"Look! A snow globe!" "Shake it! Shake, shake, shake!" "Oh! Where are we?"')); p += 1
    r.append(row(p, '<b>Что-то светится — новые слова.</b> В темноте мерцает огонёк. Нажмите на него — появляется картинка, урок произносит слово. Учитель повторяет со жестом, ученик повторяет. Нажмите на картинку или Next — следующий огонёк. <i>Жесты:</i> ' + ('snowflake — пальцы «кружатся и падают»; gingerbread house — «откусываем» от домика из ладоней; Christmas tree — руки треугольником; star — «мигаем»; bell — качаем кулачком «динь-дон»; snowman — три круга; window — рисуем квадрат; lights — сжимаем и разжимаем пальцы' if adv else 'snow — пальцы «падают»; house — руки домиком; tree — руки треугольником; star — «мигаем»; bell — качаем кулачком «динь-дон»; snowman — три круга') + '. Учитель: <i>«Чтобы выбраться, надо запомнить эти слова — из них мы сложим заклинание»</i>.' + D, '"What\'s this?" "It\'s a house!" "Say: snow!"')); p += 1
    if adv:
        r.append(row(p, '<b>Накатай снеговика.</b> Картинка и слово, в котором пропущена буква (<i>sn_wman</i>). Ученик называет букву, учитель нажимает её. Каждый верный ответ — ком катится и растёт; два ответа — ком готов. Три кома — снеговик готов, и он оживает: это наш проводник, снеговик.' + L + D, '"What letter is missing?" "O! Snowman!" "Look! The snowball is big!"'))
    else:
        r.append(row(p, '<b>Накатай снеговика.</b> Не читает: урок произносит слово (жёлтая кнопка «🔊 Listen» вверху повторяет), ученик выбирает картинку из трёх. Читает: показана картинка, ученик выбирает написанное слово из трёх, звука нет. Учитель нажимает. Каждый верный ответ — ком катится и растёт; два ответа — ком готов. Три кома — снеговик готов, и он оживает: это наш проводник, снеговик.' + L + D, '"Listen! Which one?" "The tree!" "Look! The snowball is big!"'))
    p += 1
    r.append(row(p, '<b>Снеговик-проводник (история).</b> Снеговик показывает на тёмную ёлку: <i>«Я зажигаю огни городка, но они погасли, и ворота закрылись. Зажжём шесть огоньков — и ворота откроются!»</i>', '"Hello, snowman!" "Let\'s light the lights!"')); p += 1
    if adv:
        r.append(row(p, '<b>Окошки.</b> Пять домиков разного цвета, ставни закрыты. Учитель: <i>«Open the red house!»</i> — ученик выбирает, учитель нажимает на окно: внутри один, два или три предмета. Ученик говорит предложение: <i>There is a star in the red house. / There are two bells in the blue house.</i>' + L + D, '"Open the green house!" "What\'s in the window?" "How many?" "There are three bells!"'))
    else:
        r.append(row(p, '<b>Окошки.</b> Пять домиков разного цвета, ставни закрыты. Ученик выбирает дом (<i>«Red!»</i>), учитель нажимает на окно — внутри картинка, ученик сам её называет (урок не подсказывает голосом).' + L + D, '"Which house?" "Red!" "What\'s in the window?" "A star!"'))
    p += 1
    r.append(row(p, '<b>Где звенит?</b> Под одним из сугробов звенит колокольчик — сугроб пару секунд качается и светится, над ним вылетают нотки; если не нашли, через несколько секунд звенит снова. Ученик показывает, где звенит, учитель нажимает. Найденный колокольчик встаёт в ряд справа.' + (' В конце: <i>How many bells? What colour?</i>' if adv else '') + L + D, '"Listen! Where is the bell?" "Here!" "A gold bell!"' + (' "How many bells? Six!"' if adv else ''))); p += 1
    r.append(row(p, '<b>Почта по домам.</b> Внизу три тёмных домика — красный, синий, жёлтый, слева мешок с посылками. Из мешка выскакивает посылка, на ярлыке — картинка. ' + ('Сверху написан адрес: <i>To the blue house</i>. Ученик читает адрес и называет, что в посылке.' if adv else 'Не читает — голос говорит адрес: <i>To the red house!</i> (жёлтая кнопка «🔊 Listen» вверху повторяет), картинки-подсказки нет. Читает — сверху надпись <i>To the red house</i>, без звука. Ученик называет, что на ярлыке.') + ' Ученик (или учитель) перетаскивает посылку к нужному дому или нажимает на дом — в доме загораются окна.' + L + D, '"What\'s in the parcel?" "A bell!" "Which house?" "To the red house!"')); p += 1
    r.append(row(p, '<b>Укрась ёлку.</b> Большая ёлка на площади городка. Справа — звезда, колокольчики, гирлянда. Учитель говорит, что повесить: <i>«Put the star on the tree! Put a red bell on the tree!»</i> Ученик (или учитель по его подсказке) перетаскивает предмет на ёлку или просто нажимает на него. Повешенную игрушку можно передвинуть; утащили с ёлки — она снимается. Гирлянда — линия мигающих огоньков: ложится поперёк ёлки там, куда её отпустили, её тоже можно передвинуть или утащить с ёлки. Next сам ничего не вешает: можно оставить одну гирлянду или не наряжать вовсе. Звезда встаёт на макушку сама. Нарядили — ёлка загорается.' + (' Потом: <i>How many bells are there?</i>' if adv else '') + L, '"Put the star on the tree!" "Where? Here?" "Put two bells on the tree!"')); p += 1
    r.append(row(p, '<b>Заклинание (чант).</b> Ученик проговаривает слова, учитель на каждое слово нажимает Next (или на картинку) — загорается следующая картинка. Темп задаёт ученик: можно подождать, повторить. Строка кончилась — следующая строка: <i>' + ('Snowflake, snowflake, Christmas tree, gingerbread house! / Bell, bell, star, snowman! / Window, window, lights, lights!' if adv else 'Snow, snow, tree, house! / Bell, bell, star, snowman!') + '</i> Последний огонёк — и ворота открываются!' + L, '"Let\'s say the spell!" "Louder!" "One more time!"')); p += 1
    r.append(row(p, '<b>Финал.</b> Загораются все огни городка, ворота открыты, снеговик прыгает от радости. Вспышка — и ребёнок снова дома, у снежного шара.', '"Look! The lights are on!" "Happy New Year!" "We are home!"')); p += 1
    if adv:
        r.append(row(p, '<b>Открытка из городка.</b> Слева картинка площади, на ней есть всё, о чём открытка: ёлка со звездой и колокольчиками, огоньки, пряничный домик с двумя окнами, снеговик в зелёной шапке, снежинки. Справа открытка с пропусками. Ученик читает вслух, выбирает слово внизу — учитель нажимает на слово, потом на пропуск (слово можно поставить в любой пропуск, нажатие на пропуск убирает слово). Заполнили — «✓ Check»: верные слова зеленеют, неверные возвращаются вниз.', '"Read the postcard." "What\'s the missing word?" "Christmas tree!"')); p += 1
    r.append(row(p, '<b>Мой снежный шар.</b> Комната, на столе пустой снежный шар. Справа — домики, ёлки, снеговики, звезда, сугроб' + (', пряничный домик, фонарь, санки, коньки, олень, сова, подарок, конфета-трость' if adv else ', снежная крепость, подарок, конфета-трость, пряничный человечек') + '. Ученик перетаскивает в шар что хочет и сколько хочет (хоть три домика) и называет: <i>' + ('There are two houses and a big tree.' if adv else 'A blue house! A snowman!') + '</i> Предмет в шаре можно двигать; нажали на него — кнопки «⇧» «⇩» (на шаг вперёд/назад), «−» «+» (меньше/больше) и «✕» (убрать). Новый предмет встаёт впереди остальных. Next сам ничего в шар не кладёт. Вытащили за край шара — предмет убирается. Шар пойдёт в сертификат.', '"What do you want in your snow globe?" "Make it bigger!" "What a beautiful snow globe!"')); p += 1
    r.append(row(p, '<b>Бонусные игры (если есть время).</b> Любые, в любом порядке, или сразу <b>Finish 🏁</b>. «🎮 ←» — к списку.<br>• <b>Хоккей</b> — на льду точки с картинками, у дальнего борта ворота, перед ними катается вратарь-снеговик. Ученик выбирает точку и называет картинку (' + ('или учитель говорит номер: <i>Number four!</i>' if adv else 'учитель помогает') + '), учитель нажимает — шайба встаёт на точку. Наводите мышку — голубая пунктирная линия показывает, куда полетит шайба (можно с отскоком от борта). Нажали — удар. Шайба летит быстро, с отскоками, и почти всегда в ворота; раз-другой за игру вратарь-снеговик её ловит (SAVE!). Гол — ворота переезжают на новое место. Поймал — бьём ещё раз.<br>• <b>Фотоохота</b> — учитель водит фотоаппаратом по улице, на экране фотоаппарата видна улица под ним, мигает REC. Урок называет слово, ученик говорит «Now!», учитель ловит предмет в экран и нажимает — щелчок, вспышка, снимок летит в альбом.<br>• <b>Следы в метели</b> — снеговик потерял дорогу к домику друзей, видны только следы. На каждой развилке две тропинки с картинками. ' + ('Вверху написано слово — ученик читает его' if adv else 'Не читает — урок говорит слово (жёлтая кнопка «🔊 Listen» вверху повторяет); читает — вверху написано слово, без звука') + ', ученик выбирает тропинку, учитель нажимает. Верно — снеговик идёт по следам, метель стихает; неверно — метель заметает следы. Шесть развилок — домик.' + (' Advanced подсказывают сами: <i>Left! Right!</i>' if adv else ''), '"Which one?" "Shoot!" "Goal!" "Take a photo!" "Left or right?"')); p += 1
    r.append(row(p, '<b>Сертификат.</b> Впишите имя — сертификат с шаром ученика и снеговиком. «Save» — скачать и отправить.', '"Happy New Year!" "Well done!" "Goodbye!"'))
    lvl = 'advanced' if adv else 'beginners'
    meta = (f'<b>Цель:</b> слова {words}' + ('; There is / There are, How many…?, чтение открытки' if adv else '') +
            '. &nbsp; <b>Длительность:</b> 35–40 мин. &nbsp; <b>Уровень:</b> 7–9, ' +
            ('продолжающие — читают, задания с текстом.' if adv else 'нулевой. <b>Перед стартом выберите на первом экране: ребёнок читает или нет.</b> Не читает — на экране только картинки, всё говорит учитель. Читает — под картинками появляются слова, в «Накатай снеговика» он выбирает написанное слово, в «Почте по домам» видит адрес, в заклинании — подписи.') +
            ' &nbsp; <b>Мотивация:</b> зажечь шесть огоньков, чтобы выбраться из снежного шара; в конце — сертификат со своим шаром.')
    return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — New Year 7-9 ' + lvl + '</title>\n<style>\n'
            "body{font-family:'Segoe UI',Arial,sans-serif;background:#eef3fb;color:#1d2a50;padding:24px;max-width:1000px;margin:0 auto;line-height:1.5}\n"
            'h1{color:#2c4fa8;font-size:26px}\n.meta{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.meta b{color:#2c4fa8}\n'
            'table{width:100%;border-collapse:collapse;margin:14px 0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.1)}\n'
            'th{background:#2c6bed;color:#fff;padding:10px 12px;text-align:left;font-size:14px}\ntd{padding:10px 12px;border-bottom:1px solid #eee;vertical-align:top;font-size:14px}\n'
            'tr:nth-child(even){background:#f6f9ff}\n.pg{font-weight:700;color:#e8403b;font-size:18px;text-align:center;width:50px}\n.tl{color:#1a7a3a;font-style:italic}\n'
            '.voc{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n</style></head><body>\n'
            '<h1>❄️ План урока: New Year — Внутри снежного шара (7–9 лет, ' + lvl + ')</h1>\n'
            '<p class="dl" style="margin:0 0 14px"><a href="https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/lessons/newyear/plans/newyear_7-9_' + lvl + '_v2.docx" download style="display:inline-block;margin:0 8px 0 0;padding:8px 16px;border-radius:10px;background:#e8403b;color:#fff;font-weight:700;text-decoration:none">⬇ Скачать план (Word)</a>'
            '<a href="https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/lessons/newyear/plans/newyear_7-9_' + lvl + '_v2.pdf" download style="display:inline-block;margin:0 8px 0 0;padding:8px 16px;border-radius:10px;color:#fff;font-weight:700;text-decoration:none;background:#2c6bed">⬇ Скачать план (PDF)</a></p>\n'

            '<div class="meta">' + meta + '</div>\n'
            '<table>\n<tr><th>Стр.</th><th>Задание и инструкция</th><th>Teacher\'s language (англ.)</th></tr>\n' + ''.join(r) + '</table>\n'
            '<div class="voc"><b>🗂️ Лексика урока:</b> ' + words + ' • happy, sad, angry • colours • "Shake it!", "Open the … house!", "Put the … on the tree!", "Happy New Year!"</div>\n'
            '<div class="voc" style="font-size:13px;color:#777"><b>Навигация:</b> стрелки ← → внизу — вернуться или пропустить страницу; центральная кнопка Next загорается, когда задание выполнено, а до этого открывает следующий раунд. '
            'Номера страниц внизу справа совпадают с этой таблицей. 📋 — этот план, 🎵 — музыка.</div>\n</body></html>\n')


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
    wa = dict({k: v for k, v in WORD_AUDIO.items() if not k.startswith('to_') and k not in ('snow', 'house', 'tree')}, **ADV_AUDIO) if adv else {k: v for k, v in WORD_AUDIO.items() if k not in ('window', 'lights')}
    t = T.replace('/*HW_CSS*/', css, 1).replace('<!--PRELOAD-->', preload(sorted(set(A.values())) + sorted(set(wa.values())) + [MUSIC]), 1)
    t = t.replace('/*LEVEL*/', lvl).replace('/*LEVELJS*/', json.dumps('adv' if adv else 'beg'), 1)
    t = t.replace('/*ASSETS*/', json.dumps(A), 1).replace('/*MUSIC*/', json.dumps(MUSIC), 1)
    t = t.replace('/*SFX*/', json.dumps(SFX), 1).replace('/*WORDAUDIO*/', json.dumps(wa), 1)
    t = t.replace('/*PLAN*/', json.dumps(plan_new(adv)).replace('</', '<\\/'), 1)
    for ph in ['/*HW_CSS*/', '/*ASSETS*/', '/*PLAN*/', '<!--PRELOAD-->', '/*LEVEL']:
        assert ph not in t, ph
    assert 'classroom.wowteach.ru' not in t
    open(R + f'/lessons/newyear/7-9_{lvl}.html', 'w').write(t)
    print(lvl, len(t))
