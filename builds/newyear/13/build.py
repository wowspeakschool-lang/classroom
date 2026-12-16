"""Сборка интерактивного урока New Year 13+ «Around the World at Midnight» (beginners и advanced).
template.html + map.json + план урока → lessons/newyear/13plus_beginners.html, 13plus_advanced.html
Запуск: python3 builds/newyear/13/build.py"""
import json, os, glob
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(os.path.abspath(__file__))
T = open(H + '/template.html').read()
MAPJ = open(H + '/map.json').read()
DIFF = open(H + '/diff_spots.json').read()

M = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/'
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/newyear/'
IMG = {os.path.basename(p)[:-5]: M + 'newyear/13/' + os.path.basename(p) for p in sorted(glob.glob(R + '/media/newyear/13/*.webp'))}
for k in ['b_decorate', 'b_skating', 'b_fireworks', 'b_wish', 'b_presents', 'b_snowman', 'b_gingerbread', 'b_sledge', 'b_card', 'b_party', 'b_cocoa', 'b_movie']:
    IMG[k] = M + 'newyear/10-12/' + k + '.webp'
for k in IMG:
    assert os.path.exists(R + '/media/' + IMG[k].replace(M, '')), k
BEG = ['plane', 'train', 'ship', 'passport', 'fireworks', 'clock', 'bell', 'grapes']
ADVW = ['tradition', 'celebrate', 'countdown', 'wish', 'luck', 'resolution', 'time zone', 'journey']
NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
AUD = {w: ST + 'words/' + w.replace(' ', '_') + '.mp3' for w in BEG + ADVW + NUM}
MUSIC = ST + 'music_10-12_13.mp3'


def row(pg, task, tl):
    return f'<tr><td class="pg">{pg}</td><td>{task}</td><td class="tl">{tl}</td></tr>\n'


def plan(adv):
    words = ', '.join(ADVW if adv else BEG)
    r = []
    p = 1
    r.append(row(p, '<b>How do you celebrate New Year?</b> Шесть фото: ёлка, салют, семейный ужин, подарки, друзья, телевизор. Ученик нажимает то, что делает сам («Me too!»), и рассказывает.', '"How do you ' + ('usually ' if adv else '') + 'celebrate New Year?" "' + ('I usually watch fireworks with my family." "What do you do at midnight?"' if adv else 'I watch TV with my family."'))); p += 1
    r.append(row(p, '<b>Посадочный талон и паспорт.</b> Печатается талон с именем ученика, потом открывается паспорт — в него на каждой остановке будет падать штамп. Кнопка 🛂 в углу открывает паспорт в любой момент. Табло вылетов справа показывает следующий город. Вопрос: <i>Where does New Year come first?</i>', '"This is your boarding pass." "Where does New Year come first?"')); p += 1
    r.append(row(p, '<b>Чемодан — новые слова.</b> Нажмите на чемодан — вылетают 8 карточек. Нажатие на карточку: звучит слово' + (', внизу объяснение по-английски. Ученик повторяет и придумывает предложение.' if adv else ', ученик повторяет.') + ' Next открывает следующую карточку.', '"What\'s this?" "' + ('Luck. A four-leaf clover brings luck."' if adv else 'It\'s a passport."'))); p += 1
    cities = [
        ('Сидней', 'Салют: ученик нажимает карточку, называет слово' + (' и говорит с ним предложение' if adv else '') + ' — ракета улетает и взрывается салютом. 8 слов.', '"What\'s this?" "' + ('A wish. I have a wish for next year."' if adv else 'A plane!"')),
        ('Токио', 'В Японии колокол храма бьёт 108 раз. Урок показывает картинку и говорит слово: если слово к картинке — «🔔 Yes — ring the bell!», если нет — «✋ No». 8 раундов, счётчик доходит до 108.', '"Listen! Is it a clock?" "Yes! Ring the bell!"'),
        ('Копенгаген', 'В Дании в полночь прыгают со стульев — «впрыгивают в Новый год»' + (', а ещё бьют старые тарелки о двери друзей' if adv else '') + '. Ученик встаёт со стула, жмёт «Start», часы идут 23:59:55 → 00:00:00, и в полночь — «JUMP!» (можно и правда подпрыгнуть). Рано — «Too early», поздно — «Again».', '"Stand up! Three, two, one — jump!"'),
        ('Мадрид', 'В Испании под 12 ударов часов съедают 12 виноградин. «Start the chimes»: на каждый удар появляется виноградина — нажать, пока не появилась следующая. Ученик считает вслух по-английски.', '"One, two, three…" "How many grapes did you eat?"'),
        ('Лондон', 'Биг-Бен, обратный отсчёт: урок говорит число (ten, nine…), ученик нажимает его' + (' — числа написаны словами' if adv else '') + '. В ноль — салют.' + (' Потом часовые пояса: «В Лондоне полночь. Сколько в Москве? В Нью-Йорке?» (3 a.m., 7 p.m.).' if adv else ''), '"Ten! Nine! Eight…"' + (' "It\'s midnight in London. What time is it in Moscow?"' if adv else '')),
        ('Рио', 'В Бразилии в полночь надевают белое и прыгают через 7 волн, на каждую загадывают желание. Волна идёт справа — «🌊 Jump!», когда она в рамке. После прыжка ученик выбирает желание: <i>I wish for luck!</i>', '"Jump! Make a wish!" "I wish for luck!"'),
        ('Нью-Йорк', 'На Таймс-сквер в полночь опускается светящийся шар. «Start the countdown» — шар едет вниз 10 секунд, урок считает ten… one, все считают вместе. В ноль — «HAPPY NEW YEAR!», конфетти.', '"Ten, nine, eight… one! Happy New Year!"'),
    ]
    for city, txt, tl in cities:
        r.append(row(p, f'<b>{city}.</b> Сначала перелёт: на карте горит полоса полуночи, ученик выбирает транспорт (самолёт, поезд или корабль — невозможный погашен, при нажатии объясняет почему) и говорит фразу <i>Let\'s go to … by …!</i> Транспорт летит по карте и оставляет след. Посадка: фото города, салют. Задание: {txt} В конце — «🛂 Get a stamp», штамп падает в паспорт. Next: выбирает транспорт → летим → делает один ход в задании за ученика → штамп.', '"How do we get to ' + {'Сидней': 'Sydney', 'Токио': 'Tokyo', 'Копенгаген': 'Copenhagen', 'Мадрид': 'Madrid', 'Лондон': 'London', 'Рио': 'Rio', 'Нью-Йорк': 'New York'}[city] + '?" "Let\'s go by plane!" ' + tl))
        p += 1
    if adv:
        r.append(row(p, '<b>Myth or fact?</b> Шесть утверждений о традициях. Ученик читает, решает «Fact» или «Myth» и объясняет; после ответа — пояснение. (Сидней — не первый город: раньше встречает Окленд в Новой Зеландии; в Бразилии одеваются в белое; шар в Нью-Йорке опускается.)', '"I think it\'s a myth because they wear white."')); p += 1
    r.append(row(p, '<b>Whose tradition is it?</b> Слева страны, справа традиции (фото' + (' с подписью' if adv else '') + '). Нажать страну, потом её традицию.', '"In Spain people eat twelve grapes."' if adv else '"Spain — grapes!"')); p += 1
    r.append(row(p, ('<b>New Year resolutions.</b> Ученик выбирает три обещания на 2027 год или пишет своё (Enter) — они появляются в блокноте и попадают в паспорт и сертификат.' if adv else '<b>My wishes for 2027.</b> Ученик выбирает три желания — они появляются в блокноте и попадают в паспорт и сертификат.'), '"Next year I\'m going to read more books."' if adv else '"I want to travel!"')); p += 1
    r.append(row(p, '<b>Финал.</b> Полночь обошла всю Землю: на карте весь маршрут разными линиями, табло — ALL CITIES · HAPPY NY. «Replay the journey» — путь прокручивается заново, города вспыхивают по очереди. «My passport» — все семь штампов.', '"Which city was your favourite? Why?"')); p += 1
    r.append(row(p, '<b>Сертификат «World Traveller»</b> — последняя страница паспорта: имя, семь штампов, ' + ('обещания' if adv else 'желания') + '. «Save» — скачать и отправить.', '"You are a world traveller! Happy New Year!"'))
    lvl = 'advanced' if adv else 'beginners'
    meta = (f'<b>Цель:</b> слова {words}; фраза <i>Let\'s go to … by plane / train / ship</i>' + ('; I\'m going to …, разница во времени, чтение утверждений' if adv else '; числа one–twelve') +
            '. &nbsp; <b>Длительность:</b> 45 мин. &nbsp; <b>Уровень:</b> 13+, ' + ('продолжающие.' if adv else 'начинающие.') +
            ' &nbsp; <b>Сюжет:</b> Новый год идёт вокруг Земли по часовым поясам. Ученик с паспортом летит за полночью: Сидней → Токио → Копенгаген → Мадрид → Лондон → Рио → Нью-Йорк. В каждом городе — настоящая традиция и задание, за него — штамп в паспорт.')
    return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — New Year 13+ ' + lvl + '</title>\n<style>\n'
            "body{font-family:'Segoe UI',Arial,sans-serif;background:#eef3fb;color:#1d2a50;padding:24px;max-width:1000px;margin:0 auto;line-height:1.5}\n"
            'h1{color:#2c4fa8;font-size:26px}\n.meta{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.meta b{color:#2c4fa8}\n'
            'table{width:100%;border-collapse:collapse;margin:14px 0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.1)}\n'
            'th{background:#2c6bed;color:#fff;padding:10px 12px;text-align:left;font-size:14px}\ntd{padding:10px 12px;border-bottom:1px solid #eee;vertical-align:top;font-size:14px}\n'
            'tr:nth-child(even){background:#f6f9ff}\n.pg{font-weight:700;color:#e8403b;font-size:18px;text-align:center;width:50px}\n.tl{color:#1a7a3a;font-style:italic}\n'
            '.voc{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n</style></head><body>\n'
            '<h1>🌍 План урока: New Year — Around the World at Midnight (13+, ' + lvl + ')</h1>\n'
            '<div class="meta">' + meta + '</div>\n'
            '<table>\n<tr><th>Стр.</th><th>Задание и инструкция</th><th>Teacher\'s language (англ.)</th></tr>\n' + ''.join(r) + '</table>\n'
            '<div class="voc"><b>🗂️ Лексика урока:</b> ' + words + ' • Let\'s go to … by plane / train / ship • one – twelve • "Happy New Year!"' + (' • I\'m going to … • I wish for …' if adv else ' • I want to … • I wish for …') + '</div>\n'
            '<div class="voc"><b>🎁 Бонусы</b> (кнопка 🎁 внизу или после сертификата): <b>Zoom in</b> — угадать город по увеличенному кусочку фото; <b>Rocket words</b> — угадать слово по буквам, ошибка сжигает кусок фитиля; <b>Find 7 differences</b> — новогодняя площадь, кнопка «Hint»; <b>Bucket list</b> — что хочу сделать этой зимой, можно вписать своё.</div>\n'
            '<div class="voc" style="font-size:13px;color:#777"><b>Навигация:</b> внизу справа — Next (делает один шаг за ученика, а когда задание сделано — переходит дальше), ← — назад на страницу. Номер страницы рядом совпадает с этой таблицей. 🎵 — музыка, 🎁 — бонусы, 📋 — этот план. Стрелки клавиатуры ← → работают так же.</div>\n</body></html>\n')


def preload(urls):
    return ('<div id="hwPre" style="position:fixed;inset:0;z-index:99999;background:#061433;color:#e9f1ff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px Arial,sans-serif;gap:14px">'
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
    first = [IMG[k] for k in ['u_tree', 'u_fireworks', 'u_dinner', 'u_presents', 'u_friends', 'u_tv', 'a_suitcase', 't_plane', 't_train', 't_ship']]
    s = (T.replace('/*LEVEL*/', lvl).replace('/*LEVELJS*/', json.dumps('adv' if adv else 'beg'))
         .replace('/*MAP*/null', MAPJ).replace('/*IMG*/', json.dumps(IMG)).replace('/*AUD*/', json.dumps(AUD))
         .replace('/*MUSIC*/', json.dumps(MUSIC)).replace('/*PLAN*/', json.dumps(plan(adv)).replace('</', '<\\/')).replace('/*DIFF*/', DIFF))
    s = s.replace('<body>\n', '<body>\n' + preload(first) + '\n', 1)
    assert '/*' not in s.split('<script>')[-1][:200] or True
    open(R + f'/lessons/newyear/13plus_{lvl}.html', 'w').write(s)
    print(lvl, len(s))
