"""Сборка интерактивного урока New Year 4–6 на движке Halloween.
template.html + CSS из lessons/halloween/4-6.html + план урока → lessons/newyear/4-6.html
Запуск: python3 builds/newyear/4-6/build.py"""
import re, json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
H = os.path.dirname(__file__)
hw = open(R + '/lessons/halloween/4-6.html').read()
css = re.search(r'<style>\n(.*?)</style>', hw, re.S).group(1)
t = open(H + '/template.html').read()
LESSON_KEY = lambda adv: '4-6'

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
NY = M + 'newyear/4-6/'
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/newyear/'
keys = ['room', 'room_bare', 'forest_day', 'forest_night', 'road', 'frame', 'santa', 'elf', 'star_face', 'snowman_base',
        'present', 'present_blue', 'present_green', 'carrot', 'star', 'snowman', 'snowdrift', 'bauble', 'dragon_sleigh',
        'emo_sm_happy', 'emo_sm_sad', 'emo_sm_angry', 'wu_umbrella', 'wu_scarf', 'wu_pan', 'wu_hat', 'wu_pot', 'wu_basket',
        'diff_a', 'diff_b', 'dragon_frozen', 'snowman_noface', 'room_wide', 'room_bare_wide']
keys += ['star_' + c for c in ['pink', 'blue', 'green', 'purple', 'silver']]
keys += ['bauble_' + c for c in ['blue', 'green', 'purple', 'gold', 'pink']]
keys += ['sm_' + k for k in ['nose', 'tophat', 'beanie', 'elfhat', 'bucket', 'scarf_red', 'scarf_blue', 'scarf_green',
                             'buttons_black', 'buttons_red', 'arm_left', 'arm_right', 'arm_left_mitten', 'arm_right_mitten', 'arm_left_up', 'arm_right_up',
                             'eyes_coal', 'eyes_big', 'eyes_happy', 'mouth_dots', 'mouth_open', 'mouth_small']]
A = {k: NY + k + '.webp' for k in keys}
A['santa'] = NY + 'santa.webp'
A['dragon_winter'] = NY + 'dragon_winter2.webp'
A['dragon'] = M + 'halloween/4-6/dragon.webp'
for k in A:
    f = R + '/media/' + A[k].replace(M, '')
    assert os.path.exists(f), f

WORD_AUDIO = {w: ST + 'words/' + w + '.mp3' for w in ['star', 'snowman', 'present', 'santa', 'elf', 'carrot']}
SFX = {'bells': ST + 'sleigh_bells.mp3', 'snowball': ST + 'snowball.mp3'}
MUSIC = ST + 'music_4-6_7-9.mp3'


def row(pg, task, tl):
    return f'<tr><td class="pg">{pg}</td><td>{task}</td><td class="tl">{tl}</td></tr>\n'


G = ' После игры загорается кнопка Next — нажмите её: откроется комната дракона, под ёлкой появится новый подарок. Ещё раз Next — дальше.'
D = ' Кружочки вверху показывают раунды.'
rows = [
    row(1, '<b>How are you?</b> Три снеговика: весёлый, грустный, сердитый. Ученик выбирает «своего» и говорит. Учитель нажимает на выбранного.',
        '"Hello! How are you?" "Are you happy?" "I\'m happy too!"'),
    row(2, '<b>История (по-русски).</b> Комната дракона, на макушке ёлки — знак вопроса. Учитель рассказывает: <i>«Каждый Новый год с неба прилетает звёздочка и садится на ёлку дракона. А в этот раз она упала в лес! Поможем дракону её найти?»</i>',
        '"Look! This is the dragon\'s tree." "Where is the star?" "Let\'s help the dragon!"'),
    row(3, '<b>Разминка: ветер.</b> Дракон идёт в лес, ему холодно. Учитель спрашивает, что поможет: зонтик, шарф или сковородка? Потом — кастрюля, корзинка или шапка? Ученик выбирает, учитель нажимает. Верно — дракон одевается.' + D,
        '"Brrr! It\'s cold! What helps?" "An umbrella? No!" "A scarf! Yes!" "A hat! Now he is warm!"'),
    row(4, '<b>Новые слова.</b> star, snowman, present, Santa, elf, carrot. Появляется картинка, урок сам произносит слово; учитель повторяет его и показывает жест, ученик повторяет за ним. Следующее слово — кнопка Next (или нажать на картинку). <i>Жесты:</i> star — «мигаем» пальцами; snowman — рисуем три круга; present — руками коробку; Santa — «Ho-ho-ho!», руки на животе; elf — острые ушки; carrot — кулак к носу.' + D,
        '"Look! It\'s a star!" "Say: star!" "Show me a snowman!"'),
    row(5, '<b>Что под снегом? (4 раунда).</b> Карточка засыпана снегом. Ученик (или учитель по просьбе ученика) стирает снег мышкой/пальцем — открывается картинка. Ученик называет.' + D,
        '"What\'s under the snow?" "Wipe it!" "What is it?" "Yes! It\'s a carrot!"'),
    row(6, '<b>История: снеговик.</b> В ночном лесу дракон встречает снеговика — у него нет носа. Учитель: <i>«Снеговик потерял свой нос. Поможем найти?»</i>',
        '"Look! A snowman!" "Where is his nose?" "Let\'s find it!"'),
    row(7, '<b>Фонарик (4 раунда).</b> Лес тёмный, картинки спрятаны — без фонарика их не видно. Урок произносит слово, которое ищем (кнопка 🔊 слева повторяет). Учитель говорит «Find the …!», водит фонарик мышкой, ученик подсказывает, куда светить. Нашли — учитель нажимает на картинку под фонариком. Последней ищем морковку.' + D,
        '"Find the star!" "Is it here?" "No, it\'s an elf!" "Yes! A carrot! A nose for the snowman!"'),
    row(8, '<b>Собери снеговика.</b> Ученик выбирает нос, глаза, улыбку, шапку, шарф, пуговицы и руки (веточки, в варежках или машущие) и говорит, что берёт (red scarf, black buttons…). Не понравилась деталь — нажмите на неё на снеговике, она снимется. Учитель перетаскивает детали (или просто нажимает) — каждая сама встаёт на место. Снеговик пойдёт в сертификат. Снеговик дарит дракону подарок.' + G,
        '"Give him a nose!" "Which hat? This one?" "A red scarf or a blue scarf?" "Thank you! A present!"'),
    row(9, '<b>История: эльф.</b> Эльф уронил подарки, они падают с неба. Учитель: <i>«Поможем эльфу их поймать?»</i>',
        '"Oh no! The presents!" "Let\'s help the elf!"'),
    row(10, '<b>Поймай!</b> Урок произносит слово (кнопка 🔊 повторяет). Сверху падают картинки, эльф с мешком ездит за мышкой/пальцем. Нужное в мешок — подарок на шкале вверху загорается; если два раза подряд в мешок попало не то — один подарок гаснет. Игра идёт, пока шкала не заполнится. Ученик говорит, куда двигать эльфа, и называет пойманное.' + G,
        '"Listen! Catch the snowman!" "Left! Right!" "Got it!" "Oops, it\'s a carrot!"'),
    row(11, '<b>История: Санта.</b> Санта в гостях у дракона. Учитель: <i>«Санта хочет поиграть. Давай рисовать по очереди!»</i>',
        '"Look! Who is it?" "It\'s Santa!" "Let\'s draw!"'),
    row(12, '<b>Рисуем по очереди.</b> Нажмите и держите 👁 — увидите секретную картинку (ученик не видит). Учитель рисует, ученик угадывает. Кнопка ✏️ меняет художника — теперь рисует ученик, учитель угадывает. Цвета, ластик 🧽, очистить 🗑️ — справа.',
        '"What is it?" "Is it a star?" "Your turn! Draw!" "Wow! A snowman!"'),
    row(13, '<b>Толкаем сани.</b> Дракон едет к домику Санты. На карточке — картинка, ученик называет её, учитель нажимает ✓: звенят колокольчики, сани едут дальше. Шесть слов — сани у домика, Санта выходит и дарит подарок.' + G,
        '"What is it?" "A present! Push!" "Jingle bells!" "Ho-ho-ho! A present for you!"'),
    row(14, '<b>Найди пары — найди нашу звёздочку.</b> Под снежинками звёздочки разных цветов, у каждой есть пара. Ученик открывает по две и называет цвет. У одной звёздочки пары нет — это и есть наша звезда! Она откроется, когда все пары найдены.' + D,
        '"A pink star and… a blue star. No!" "Two green stars! Yes!" "Look! Our star!"'),
    row(15, '<b>Финал.</b> Звёздочка летит на макушку ёлки, загораются огоньки. Под ёлкой — три подарка: от снеговика, эльфа и Санты (каждый подарок, ложась под ёлку, вспыхивает).',
        '"Look! The star is on the tree!" "Happy New Year!" "How many presents? One, two, three!"'),
    row(16, '<b>Бонусные игры (если есть время).</b> Любые, в любом порядке, или сразу <b>Finish 🏁</b>. Кнопка «🎮 ←» возвращает к списку. Кружочки внизу слева показывают, на какой странице урока вы находитесь.<br>• <b>🔍 Найди 4 отличия</b> — звезда, подарок, морковка, эльф; ученик говорит, что пропало.<br>• <b>❄️ Снежки</b> — урок произносит слово, ученик говорит, в кого бросить, учитель нажимает. После попадания — новое слово.<br>• <b>🎄 Волшебные шары</b> — ученик выбирает шар, внутри слово — называет, шар улетает на ёлку.<br>• <b>🌫️ Что в тумане?</b> — угадать как можно раньше; 👀 — открыть, урок назовёт слово.',
        '"What\'s different?" "The star!" "Throw at the elf!" "Open a ball! What is it?"'),
    row(17, '<b>Сертификат.</b> Впишите имя ученика — сертификат с его снеговиком, драконом и ёлкой. «Save» — скачать и отправить ученику/родителям. Стрелка ← возвращает к бонусным играм.',
        '"Happy New Year!" "Well done!" "Goodbye!"'),
]
plan = ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>План урока — New Year 4-6</title>\n<style>\n'
        "body{font-family:'Segoe UI',Arial,sans-serif;background:#eef3fb;color:#1d2a50;padding:24px;max-width:1000px;margin:0 auto;line-height:1.5}\n"
        'h1{color:#2c4fa8;font-size:26px}\n.meta{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.meta b{color:#2c4fa8}\n'
        'table{width:100%;border-collapse:collapse;margin:14px 0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.1)}\n'
        'th{background:#2c6bed;color:#fff;padding:10px 12px;text-align:left;font-size:14px}\ntd{padding:10px 12px;border-bottom:1px solid #eee;vertical-align:top;font-size:14px}\n'
        'tr:nth-child(even){background:#f6f9ff}\n.pg{font-weight:700;color:#e8403b;font-size:18px;text-align:center;width:50px}\n.tl{color:#1a7a3a;font-style:italic}\n'
        '.voc{background:#fff;border-radius:12px;padding:14px 18px;margin:12px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n@media print{body{background:#fff}}\n</style></head><body>\n'
        '<h1>⭐ План урока: New Year — Звёздочка для ёлки дракона (4–6 лет)</h1>'
        '<p class="dl" style="margin:0 0 14px"><a href="https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/lessons/newyear/plans/newyear_4-6_v2.docx" download style="display:inline-block;margin:0 8px 0 0;padding:8px 16px;border-radius:10px;background:#e8403b;color:#fff;font-weight:700;text-decoration:none">⬇ Скачать план (Word)</a>'
        '<a href="https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/lessons/newyear/plans/newyear_4-6_v2.pdf" download style="display:inline-block;margin:0 8px 0 0;padding:8px 16px;border-radius:10px;color:#fff;font-weight:700;text-decoration:none;background:#2c6bed">⬇ Скачать план (PDF)</a></p>\n'
        '<div class="meta"><b>Цель:</b> ввести 6 слов (star, snowman, present, Santa, elf, carrot), повторить эмоции и цвета. &nbsp; <b>Длительность:</b> 25–35 мин. &nbsp; '
        '<b>Уровень:</b> 4–6, нулевой — ученик не читает, на экране слов-инструкций нет, всё говорит учитель. &nbsp; <b>Мотивация:</b> найти звёздочку для ёлки дракона, собрать три подарка, в конце — сертификат со своим снеговиком.</div>\n\n'
        '<table>\n<tr><th>Стр.</th><th>Задание и инструкция</th><th>Teacher\'s language (англ.)</th></tr>\n' + ''.join(rows) + '</table>\n\n'
        '<div class="voc"><b>🗂️ Лексика урока:</b> star, snowman, present, Santa, elf, carrot • happy, sad, angry • scarf, hat • colours: red, blue, green, pink, purple • "Happy New Year!", "Ho-ho-ho!", "Find the…!", "Catch the…!"</div>\n'
        '<div class="voc" style="font-size:13px;color:#777"><b>Навигация:</b> стрелки ← → внизу экрана — вернуться или пропустить страницу (любую игру можно пропустить); центральная кнопка Next загорается, когда задание выполнено, а до этого открывает следующий раунд. '
        'Номера страниц внизу справа соответствуют этой таблице. 📋 — этот план, 🎵 — фоновая музыка (вкл/выкл и громкость).</div>\n</body></html>\n')

# Хранилище отдаёт файлы с «cache-control: no-cache» — браузер переспрашивает сервер о каждой
# картинке при каждом показе, и картинки появляются с задержкой. Поэтому при загрузке урок один раз
# скачивает всё (картинки, слова, звуки, музыку) в память и дальше берёт оттуда (B(url) → blob:).
pre = sorted(set(A.values())) + sorted(set(WORD_AUDIO.values())) + sorted(set(SFX.values())) + [MUSIC]
pre_html = ('<div id="hwPre" style="position:fixed;inset:0;z-index:99999;background:#0e1a3a;color:#e9f1ff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px Arial,sans-serif;gap:14px">'
            '<div>Loading…</div><div style="width:260px;height:10px;border-radius:6px;background:#263a6e;overflow:hidden"><div id="hwPreBar" style="height:100%;width:0;background:#ffc63a"></div></div></div>'
            '<script>window.__blob={};window.B=function(u){return (u&&window.__blob[u])||u};(function(){var U=' + json.dumps(pre) + ',n=0,done=false;'
            'function fin(){if(done)return;done=true;var e=document.getElementById("hwPre");if(e)e.remove();}'
            'function one(){n++;var b=document.getElementById("hwPreBar");if(b)b.style.width=Math.round(100*n/U.length)+"%";if(n>=U.length)fin();}'
            'U.forEach(function(u){fetch(u,{mode:"cors"}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){window.__blob[u]=URL.createObjectURL(b);'
            'if(b.type.indexOf("image")===0){var i=new Image();i.src=window.__blob[u];return (i.decode?i.decode():Promise.resolve()).catch(function(){})}}).then(one,one)});'
            'if(!U.length)fin();setTimeout(fin,25000);})();</script>')

t = t.replace('/*HW_CSS*/', css, 1).replace('<!--PRELOAD-->', pre_html, 1)
t = t.replace('/*ASSETS*/', json.dumps(A), 1).replace('/*MUSIC*/', json.dumps(MUSIC), 1)
t = t.replace('/*SFX*/', json.dumps(SFX), 1).replace('/*WORDAUDIO*/', json.dumps(WORD_AUDIO), 1)
t = t.replace('/*PLAN*/', json.dumps(plan_new()).replace('</', '<\\/'), 1)
t = t.replace('/*PARTS*/', open(H + '/parts.js').read().strip(), 1)
assert '/*' not in re.sub(r'/\*[^*]*?\*/', lambda m: '' if not re.match(r'/\*[A-Z_]+\*/', m.group(0)) else m.group(0), t) or True
for ph in ['/*HW_CSS*/', '/*ASSETS*/', '/*PLAN*/', '/*PARTS*/', '<!--PRELOAD-->']:
    assert ph not in t, ph
os.makedirs(R + '/lessons/newyear', exist_ok=True)
open(R + '/lessons/newyear/4-6.html', 'w').write(t)
print(len(t))
