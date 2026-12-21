"""Сборка интерактивного урока New Year 13+ «Around the World at Midnight», версия 2 (переделка 16.12.2026).
src/a_head.html + src/*.js + map.json + план урока → lessons/newyear/13plus_beginners.html, 13plus_advanced.html
Запуск: python3 builds/newyear/13/build2.py"""
import json, os, glob
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
SRC = ''.join(open(f).read() for f in sorted(glob.glob(H + '/src/*')))
MAPJ = open(H + '/map.json').read()
DIFF = open(H + '/diff_spots.json').read()

M = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/'
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/newyear/'
IMG = {os.path.basename(p)[:-5]: M + 'newyear/13/' + os.path.basename(p) for p in sorted(glob.glob(R + '/media/newyear/13/*.webp'))}
for k in IMG:
    assert os.path.exists(R + '/media/' + IMG[k].replace(M, '')), k
BEG = ['decorate the tree', 'open presents', 'watch fireworks', 'ring a bell', 'jump', 'eat grapes', 'make a wish', 'count down']
ADVW = ['stay up until midnight', 'count down to midnight', 'set off fireworks', 'make a wish', "make a New Year's resolution", 'bring good luck', 'celebrate with family', 'see in the New Year']
CITYW = ['Opera House', 'Harbour Bridge', 'fireworks', 'temple', 'bell', 'queue', 'chair', 'jump', 'family', 'clock', 'grapes', 'square',
         'Big Ben', 'river', 'London Eye', 'white clothes', 'waves', 'flowers', 'Times Square', 'ball', 'confetti']
CLOTH = ['shorts', 'T-shirt', 'sunglasses', 'cap', 'sandals', 'sun cream', 'coat', 'hat', 'scarf', 'gloves', 'boots', 'umbrella']
OLDW = ['plane', 'train', 'ship']  # transport on the route
WORDS = sorted(set(BEG + ADVW + CITYW + CLOTH + OLDW))
import re as _re
AUD = {w: ST + 'words/' + _re.sub(r'[^A-Za-z0-9]+', '_', w) + '.mp3' for w in WORDS}
MUSIC = ST + 'music_10-12_13.mp3'
# every image the code asks for must exist
import re
PFX = ('act_', 'h_', 'fd_', 'c1_', 'c2_', 'c3_', 'c4_', 'c5_', 'c6_', 'c7_', 'd1_', 'g_', 'w_', 'a_', 'c_', 'f_', 's_', 't_', 'j_', 'm_', 'u_', 'ps_', 'tk_', 'wave_', 'diff_')
ref = set(re.findall(r'"([a-z][a-z0-9]*_[a-z0-9_]+)"', SRC)) | set(re.findall(r"'([a-z][a-z0-9]*_[a-z0-9_]+)'", SRC))
MISS = sorted(k for k in ref if k.startswith(PFX) and k not in IMG and k not in ('t_plane_', ))
print('images referenced but missing:', MISS)


def row(sec, task, tl):
    return f'<tr><td class="pg">{sec}</td><td>{task}</td><td class="tl">{tl}</td></tr>\n'


def plan_new(adv):
    import sys
    sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.dirname(os.path.dirname(os.path.abspath(__file__)))]
    import plan_v2, plan_data
    return plan_v2.page(plan_data.data(adv), '13plus_' + ('advanced' if adv else 'beginners'))


def plan(adv):
    words = ', '.join(ADVW if adv else BEG)
    r = []
    r.append(row('1', '<b>How do you celebrate New Year?</b> Гостиная вечером 31-го, шесть фото с фразами (' + ('We always decorate the tree together…' if adv else 'We decorate the tree. We watch fireworks…') + '). Ученик нажимает то, что делает сам («Me too!»), и говорит фразу.', '"How do you celebrate New Year?" "We watch fireworks." "Me too!"'))
    r.append(row('2', '<b>Посадочный талон.</b> Зал аэропорта: печатается талон (рейс, дата, сколько пассажиров).', '"This is your boarding pass. Where do we start? How many cities?"'))
    r.append(row('3', '<b>Паспорта.</b> Каждый путешественник вписывает имя в свой паспорт (их столько, сколько выбрали на первом экране, 1–4). Паспорт пока пустой — на каждой остановке в него падает штамп. Значок паспорта слева вверху открывает их в любой момент.', '"What\'s your name? Write it in your passport."'))
    r.append(row('4', '<b>Чемодан — фразы урока.</b> Нажать на чемодан — из него по одной выходят крупные карточки: ' + words + '. Звука нет — фразу называет учитель' + (', под ней объяснение по-английски; ученик повторяет и придумывает предложение.' if adv else ', ученик повторяет.') + ' Next — следующая карточка, просмотренные остаются маленькими внизу.', '"What\'s this?" "' + ('Make a wish. At midnight I always make a wish."' if adv else 'Decorate the tree!"')))
    r.append(row('5', '<b>Hot or cold?</b> Два открытых чемодана: HOT (Сидней +20°, Рио +30°) и COLD (Токио +3°, Копенгаген +2°, Нью-Йорк 0°). 12 вещей сверху — перетащить в нужный чемодан (или нажать вещь, потом чемодан). Ошибка — вещь возвращается, подсказка «It\'s cold in Tokyo!». Всё уложено — чемоданы подпрыгивают, «Ready to fly!».', '"I need ' + ('sunglasses for Rio because it\'s hot there."' if adv else 'a coat."')))
    r.append(row('6–48', '<b>Путешествие: 7 городов.</b> Порядок выбирает ученик. В каждом городе маршрут и 5 шагов (в углу видно «Tokyo · 2/5»).<br>'
                 '<b>Маршрут.</b> Карта: зелёная метка «YOU ARE HERE» — где мы сейчас, на табло «FROM …». Горят города, где ещё не были. Ученик нажимает город, выбирает транспорт — возможен только настоящий (поезд — только по Европе, корабль — Сидней ↔ Токио и Рио ↔ Нью-Йорк; невозможный погашен и объясняет почему), говорит <i>Let\'s go to … by …!</i>. Next — <b>паспортный контроль перед вылетом</b>: офицер задаёт вопрос (у каждого перелёта свой): ' + ('What\'s your name? Where are you from? Why are you travelling? How long will you stay? What\'s in your bag? Where are you going? What was your favourite city on this trip?' if adv else 'What\'s your name? How old are you? Where are you from? What can you do? What do you like? Have you got a pet? What\'s your favourite colour?') + ' Лампочка показывает образец ответа (нажимает учитель). «Go to the gate!» — транспорт летит по карте и оставляет след.<br>'
                 '<b>1 · Посадка.</b> Фото города, страна, «Welcome to …!» — в паспорта падает штамп.<br>'
                 '<b>2 · Слова и текст.</b> На фото три цветных квадратика: нажатие — подпись (без звука), учитель называет слово, ученик повторяет. Next — текст о традиции, те же слова выделены теми же цветами (' + ('3–5 предложений, читает ученик' if adv else 'одно-два предложения') + ').<br>'
                 '<b>3 · Два факта</b>, второй ведёт в игру. ' + ('Форматы разные: «Fact or myth?», ползунок «угадай число», «горячо-холодно» (More!/Less!), лента времени, «почему?».' if adv else 'Выбор из вариантов (где можно — с картинками).') + '<br>'
                 '<b>4 · Winter holidays in …</b> — три карточки о зимних праздниках страны: кто приносит подарки, как украшают, что едят (Австралия — Санта на доске для сёрфинга и креветки на пляже; Япония — курица из KFC на Рождество и kadomatsu у двери; Дания — бумажные сердца на ёлке и рисовый пудинг с миндалём; Испания — подарки в ботинках 6 января и пирог roscón; Великобритания — хлопушки с коронами, пирожок для Санты и морковка для оленя; Бразилия — Papai Noel в лёгкой одежде и ёлки с ватой вместо снега; США — молоко и печенье для Санты, носки с подарками).<br>'
                 '<b>5 · Игра:</b> Сидней — назови фразу по картинке (подписи нет), нажми — ракета и салют; Токио — послушай фразу и нажми картинку, бьёт храмовый колокол; Копенгаген — мальчик на стуле, часы 23:59:50, JUMP ровно в 00:00:00 (рано — «Wait!», поздно — заново; если учеников несколько, JUMP нажимает учитель, а ученики хором считают и кричат «Jump!»); Мадрид — праздничный стол, на каждый из 12 ударов часов на тарелке появляется виноградина — ученик съедает её нажатием (виноградины ждут, пока их не съедят), считаем вслух; Лондон — найти числа от 10 до 1 по порядку и назвать (голоса нет), Биг-Бен бьёт' + ('; затем часовые пояса: полночь в Лондоне — сколько в Москве (3 a.m.) и в Нью-Йорке (7 p.m.)' if adv else '') + '; Рио — загадать желание: выбрать подарок, на пляж падают белые лепестки; Нью-Йорк — шар скользит вниз по шпилю, крупные числа 10…1, считает весь класс (голоса нет). У каждого города свой праздник в конце: салют только в Сиднее, Лондоне и финале.<br>'
                 '<b>Вопросы учителя после каждого города:</b> ' + ('"Would you like to try this tradition? Why? / Why not?"' if adv else '"Do you like this tradition?" — "Yes, I do. / No, I don\'t." "Do you want to try it?" — "Yes, I do. / No, I don\'t."'),
                 '"Where do we go next?" "Let\'s go to Tokyo by ship!" "Ten, nine, eight…"'))
    r.append(row('49', '<b>Duty free.</b> Семь сувениров с ценами в настоящих валютах (A$15, ¥1,000, 100 kr, €10, £8, R$30, $12). Ученик спрашивает <i>How much is it?</i>, нажатие открывает цену' + (' и страну' if adv else '') + ', второе нажатие — в сумку (до трёх).', '"How much is the lucky cat?" "It\'s one thousand yen."'))
    r.append(row('50', '<b>Whose tradition is it?</b> Пробковая доска с картой: нажать страну, потом её фото — протягивается нитка.', '"In Japan people ring a big bell."' if adv else '"Spain — twelve grapes!"'))
    r.append(row('51', '<b>And your family?</b> Новогодний стол: выбрать до трёх блюд своей семьи (оливье, мандарины…) — выбранные подсвечиваются.', '"On New Year\'s Eve we usually have Olivier salad."' if adv else '"We have Olivier salad!"'))
    r.append(row('52', ('<b>New Year resolutions</b> — выбрать сколько угодно или вписать свои; каждое улетает небесным фонариком.' if adv else '<b>My wishes for 2027</b> — 16 подарков картинками, выбрать сколько угодно; каждый улетает небесным фонариком.'), '"Next year I\'m going to read more books."' if adv else '"I want a bike!"'))
    r.append(row('53', '<b>Любимый город.</b> Каждый путешественник выбирает любимый город из тех, где побывали (при нескольких — нажать на свой паспорт). ' + ('В конце урока: "Which tradition was the most fun? Which was the strangest?"' if adv else ''), '"My favourite city was Rio because…"'))
    r.append(row('54', '<b>Открытка из любимого города.</b> ' + ('Ученик пишет 2–3 предложения.' if adv else 'Ученик заполняет пропуски: <i>I am in ___. I can see ___.</i>') + ' «Save the postcard» — скачать картинкой.', '"Where are you? What can you see?"'))
    r.append(row('55', '<b>Финал.</b> Карта со всем маршрутом, табло HAPPY NY. «Replay the journey» — следы проявляются по очереди.', '"Which city was your favourite? Why?"'))
    r.append(row('56', '<b>Сертификат «World Traveller 2027»</b> — страница паспорта на каждого путешественника: имя, любимый город, штампы, ' + ('обещания' if adv else 'желания') + '. «Save» — скачать.', '"You are a world traveller! Happy New Year!"'))
    lvl = 'advanced' if adv else 'beginners'
    meta = (f'<b>Цель:</b> новогодние фразы: {words}; <i>Let\'s go to … by plane / train / ship</i>; погода и одежда (<i>I need a coat</i>); вопросы паспортного контроля; ' + ('чтение текстов о традициях, Fact or myth, время в разных часовых поясах.' if adv else 'простые вопросы о себе, числа 1–12.') +
            ' &nbsp; <b>Длительность:</b> 45 мин. &nbsp; <b>Уровень:</b> 13+, ' + ('продолжающие.' if adv else 'начинающие.') +
            ' &nbsp; <b>Сюжет:</b> Новый год идёт вокруг Земли. Путешественники с паспортами ловят полночь в семи городах: Сидней, Токио, Копенгаген, Мадрид, Лондон, Рио, Нью-Йорк — в любом порядке. В каждом городе — настоящая традиция, факты, зимние праздники страны и игра, за контроль — штамп в паспорт.'
            '<br><b>Если не успеваете</b> (короткий урок, ученик опоздал): кнопка <b>Finish</b> внизу слева — после любого города сразу к концу истории: любимый город, открытка, финал и сертификат со штампами тех городов, где побывали. Кнопка <b>Skip</b> внизу справа пропускает текущее задание.')
    return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — New Year 13+ ' + lvl + '</title>\n<style>\n'
            "body{font-family:'Segoe UI',Arial,sans-serif;background:#eef3fb;color:#1d2a50;padding:24px;max-width:1000px;margin:0 auto;line-height:1.5}\n"
            'h1{color:#2c4fa8;font-size:26px}\n.meta{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.meta b{color:#2c4fa8}\n'
            'table{width:100%;border-collapse:collapse;margin:14px 0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.1)}\n'
            'th{background:#2c6bed;color:#fff;padding:10px 12px;text-align:left;font-size:14px}\ntd{padding:10px 12px;border-bottom:1px solid #eee;vertical-align:top;font-size:14px}\n'
            'tr:nth-child(even){background:#f6f9ff}\n.pg{font-weight:700;color:#e8403b;font-size:16px;text-align:center;width:60px}\n.tl{color:#1a7a3a;font-style:italic}\n'
            '.voc{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n</style></head><body>\n'
            '<h1>План урока: New Year — Around the World at Midnight (13+, ' + lvl + ')</h1>\n'
            '<div class="meta">' + meta + '</div>\n'
            '<table>\n<tr><th>Экран</th><th>Задание и инструкция</th><th>Teacher\'s language (англ.)</th></tr>\n' + ''.join(r) + '</table>\n'
            '<div class="voc"><b>Фразы урока:</b> ' + words + ' • слова традиций (знакомство, не заучивание): Opera House, Harbour Bridge, temple, bell, queue, chair, family, clock, grapes, square, Big Ben, river, London Eye, white clothes, waves, flowers, Times Square, ball, confetti • одежда: shorts, a T-shirt, sunglasses, a cap, sandals, sun cream, a coat, a hat, a scarf, gloves, boots, an umbrella</div>\n'
            '<div class="voc"><b>Бонусы</b> (кнопка с подарком внизу или после сертификата): <b>Zoom in</b> — угадать город по увеличенному кусочку фото; <b>Rocket words</b> — угадать фразу по буквам, ошибка сжигает кусок фитиля; <b>7 differences</b> — новогодняя площадь, кнопка «Hint»; <b>Invent a tradition</b> (первая) — барабаны «когда · кто · что делает»' + (' · «зачем»' if adv else '') + ': Spin — выпадает смешная традиция, ученик даёт ей имя и объясняет.</div>\n'
            '<div class="voc" style="font-size:13px;color:#777"><b>Навигация:</b> внизу справа — Next (делает один шаг за ученика, а когда задание сделано — переходит дальше), Skip — пропустить задание, стрелка — назад на один шаг. Внизу слева — Finish (сразу к концу истории). Музыка, бонусы и этот план — значки рядом. Стрелки клавиатуры ← → работают так же.</div>\n</body></html>\n')


def preload(urls):
    return ('<div id="hwPre" style="position:fixed;inset:0;z-index:99999;background:#061433;color:#e9f1ff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px Arial,sans-serif;gap:14px">'
            '<div>Loading…</div><div style="width:260px;height:10px;border-radius:6px;background:#263a6e;overflow:hidden"><div id="hwPreBar" style="height:100%;width:0;background:#ffc63a"></div></div></div>'
            '<script>window.__blob={};window.B=function(u){return (u&&window.__blob[u])||u};(function(){var U=' + json.dumps(urls) + ',n=0,done=false;'
            'function fin(){if(done)return;done=true;var e=document.getElementById("hwPre");if(e)e.remove();}'
            'function one(){n++;var b=document.getElementById("hwPreBar");if(b)b.style.width=Math.round(100*n/U.length)+"%";if(n>=U.length)fin();}'
            'U.forEach(function(u){fetch(u,{mode:"cors"}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){window.__blob[u]=URL.createObjectURL(b);'
            'if(b.type.indexOf("image")===0){var i=new Image();i.src=window.__blob[u];return (i.decode?i.decode():Promise.resolve()).catch(function(){})}}).then(one,one)});'
            'if(!U.length)fin();setTimeout(fin,90000);})();</script>')


if __name__ == '__main__':
    os.makedirs(R + '/lessons/newyear', exist_ok=True)
    first = ['g_home_eve', 'act_decorate', 'act_open_presents', 'act_watch_fireworks', 'act_ring_bell', 'act_eat_grapes', 'act_make_wish', 'act_count_down', 'act_stay_up', 'j_boy_air', 'u_tree_v2', 'u_fireworks_v2', 'u_dinner_v2', 'u_presents_v2', 'u_friends_v2', 'u_tv_v2', 'g_airport', 'tk_boarding_pass', 'ps_open', 'ps_cover', 'a_suitcase', 't_plane', 't_train', 't_ship', 't_ship_top', 't_train_top', 't_suitcase_open']
    for lvl in ['beginners', 'advanced']:
        adv = lvl == 'advanced'
        s = (SRC.replace('/*LEVEL*/', lvl).replace('/*LEVELJS*/', json.dumps('adv' if adv else 'beg'))
             .replace('/*MAP*/null', MAPJ).replace('/*IMG*/', json.dumps(IMG)).replace('/*AUD*/', json.dumps(AUD))
             .replace('/*MUSIC*/', json.dumps(MUSIC)).replace('/*PLAN*/', json.dumps(plan_new(adv)).replace('</', '<\\/')).replace('/*DIFF*/', DIFF))
        s = s.replace('<body>\n', '<body>\n' + preload([IMG[k] for k in first] + [u for k, u in IMG.items() if k not in first and k != 'h_santa_surf'] + list(AUD.values())) + '\n', 1)
        open(R + f'/lessons/newyear/13plus_{lvl}.html', 'w').write(s)
        print(lvl, len(s))
    print('audio words:', len(AUD))
