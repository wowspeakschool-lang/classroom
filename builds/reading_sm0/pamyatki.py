# -*- coding: utf-8 -*-
"""Памятки перед новым звуком — курс «Reading 7–9 (SM0)».

Форма согласована Анной 18.12.2026 («265 супер, добавляй»): блок `text` сразу после
приветствия — правило по-русски, кнопка «Послушай звук», три слова урока с переводом
и своим плеером, внизу розовой плашкой частая ошибка.

Звук буквы и буквосочетания — записи Анны (курс 10+ или её записи в SM0);
три звука, которых нет нигде, — синтез Piper, написание выбрала Анна по пробам
18.12.2026 («o_e — 2, u_e — 2, i_e — никакой: дай озвучим букву I»).
Слова озвучены синтезом заранее и лежат в хранилище, «Озвучить пачкой» для памяток не нужна.
"""
import json, io

ZV10 = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading10/zvuki/'
ZVSM = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading-sm0/zvuki/'
UPL  = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/'

# записи Анны, найденные в SM0: звук /eɪ/ (ai, ay, a_e) и звук /ŋ/ (ng)
ZV_EJ = UPL + '1789152279428_rec_1789152279428.webm'
ZV_NG = UPL + '1789151346937_rec_1789151346937.webm'

SER, SIN = '#6B6B6B', '#4C6FD6'

PAM = [
 dict(lesson='79fdc6fd-37fc-408a-8f28-cd4ec6da6219', urok='Юнит 2 · ДЗ 5',
      zagolovok='Волшебная <b>e</b>: a_e', zvuk=ZV_EJ, zvuk_podpis='звук «эй»',
      pravilo='Буква <b>e</b> в конце слова сама не читается, но она волшебная: '
              'гласная перед ней начинает говорить <b>своё имя</b>. '
              '<b>a</b> без неё — «э» (cap), а с ней — «эй» (cape).',
      gde='Волшебная <b>e</b> всегда стоит в самом конце слова.',
      slova=[('cap','кепка'),('cape','плащ'),('cake','торт')],
      oshibka='Саму <b>e</b> на конце не произносим — она только командует гласной.'),

 dict(lesson='c248b018-8c74-41b8-9e93-9d478465e877', urok='Юнит 2 · ДЗ 6',
      zagolovok='Волшебная <b>e</b>: i_e', zvuk=ZV10 + 'i.mp3', zvuk_podpis='имя буквы i',
      pravilo='Та же волшебная <b>e</b>, только теперь перед ней <b>i</b>. '
              'Без волшебной e буква <b>i</b> читается «и» (big), '
              'а с ней говорит <b>своё имя</b> — «ай» (bike).',
      gde='Сравни: big — bike, kit — kite.',
      slova=[('big','большой'),('bike','велосипед'),('kite','воздушный змей')],
      oshibka='<b>e</b> на конце молчит: bike — «байк», а не «байке».'),

 dict(lesson='e42ba98f-28c7-4f93-9fd3-cb6c7bd6556a', urok='Юнит 3 · ДЗ 1',
      zagolovok='Волшебная <b>e</b>: o_e', zvuk=ZVSM + 'zvuk_o_e.mp3', zvuk_podpis='звук «оу»',
      pravilo='Перед волшебной <b>e</b> буква <b>o</b> говорит <b>своё имя</b> — «оу». '
              'Без неё она читается коротко: «о» (hop).',
      gde='Сравни: hop — home, not — note.',
      slova=[('nose','нос'),('home','дом'),('note','записка')],
      oshibka='Это один звук «оу», а не два отдельных: nose — «ноуз».'),

 dict(lesson='a0b72ccf-e1be-4fba-863a-d56902ef3cd7', urok='Юнит 3 · ДЗ 2',
      zagolovok='Волшебная <b>e</b>: u_e', zvuk=ZVSM + 'zvuk_u_e.mp3', zvuk_podpis='звук «ю»',
      pravilo='Перед волшебной <b>e</b> буква <b>u</b> говорит <b>своё имя</b> — «ю». '
              'Без неё она читается «а» (cub — медвежонок).',
      gde='Сравни: cub — cube, tub — tube.',
      slova=[('cube','кубик'),('tube','трубочка'),('cute','милый')],
      oshibka='Не «у», а «ю»: cute — «кьют».'),

 dict(lesson='5d208d18-776b-4106-96a4-f4190236225f', urok='Юнит 3 · ДЗ 3',
      zagolovok='Новый звук: <b>ee</b>', zvuk=ZV10 + 'ee.mp3', zvuk_podpis='звук «ии»',
      pravilo='Две буквы <b>e</b> подряд дают один <b>долгий</b> звук — «и-и». '
              'Губы растягиваем в улыбку и тянем.',
      gde='Бывает в середине и в конце слова.',
      slova=[('see','видеть'),('bee','пчела'),('tree','дерево')],
      oshibka='Не читаем две буквы по очереди — это один долгий звук.'),

 dict(lesson='5f2ecee9-eb64-4ff3-bb7e-8747cb69decd', urok='Юнит 3 · ДЗ 4',
      zagolovok='Новый звук: <b>th</b>', zvuk=ZV10 + 'th_this.mp3', zvuk_podpis='звонкий th',
      zvuk2=ZV10 + 'th_thin.mp3', zvuk2_podpis='глухой th',
      pravilo='Буквы <b>t</b> и <b>h</b> вместе дают один звук, которого нет в русском: '
              'кончик языка кладём <b>между зубами</b> и выдыхаем. '
              'В <b>this</b> и <b>that</b> он звонкий, в <b>three</b> — глухой.',
      gde='Бывает в начале слова и в конце (bath).',
      slova=[('this','это'),('that','то'),('three','три')],
      oshibka='Не заменяем на «з» или «с» — язык обязательно между зубами.'),

 dict(lesson='ff611b58-c66e-4531-8224-f7ede79827cc', urok='Юнит 3 · ДЗ 5',
      zagolovok='Новый звук: <b>sh</b>', zvuk=ZV10 + 'sh.mp3', zvuk_podpis='звук «ш»',
      pravilo='Две буквы <b>s</b> и <b>h</b> вместе читаются одним звуком — <b>ш</b>. '
              'Губы вытягиваем трубочкой и тянем: ш-ш-ш.',
      gde='Бывает в начале слова и в конце.',
      slova=[('ship','корабль'),('shop','магазин'),('fish','рыба')],
      oshibka='Не читаем по отдельности «с» и «х» — только один звук <b>ш</b>.'),

 dict(lesson='7b8d627e-7bad-4625-baa8-6eca21be211d', urok='Юнит 3 · ДЗ 6',
      zagolovok='Новый звук: <b>ch</b>', zvuk=ZV10 + 'ch.mp3', zvuk_podpis='звук «ч»',
      pravilo='Буквы <b>c</b> и <b>h</b> вместе читаются одним звуком — <b>ч</b>. '
              'Не путай с <b>sh</b>: там «ш», а здесь «ч».',
      gde='Бывает в начале слова и в конце (lunch).',
      slova=[('chin','подбородок'),('chip','ломтик'),('chop','рубить')],
      oshibka='<b>c</b> отдельно здесь не читается: chin — «чин», а не «кчин».'),

 dict(lesson='32e52add-63da-47b4-8848-89c463d5ae5d', urok='Юнит 4 · ДЗ 1',
      zagolovok='Новый звук: <b>ar</b>', zvuk=ZV10 + 'ar.mp3', zvuk_podpis='звук «аа»',
      pravilo='Буквы <b>a</b> и <b>r</b> вместе дают один <b>долгий</b> звук — «а-а». '
              'Рот открываем широко и тянем.',
      gde='Чаще всего в середине или в конце слова.',
      slova=[('car','машина'),('star','звезда'),('park','парк')],
      oshibka='Звук <b>р</b> не произносим — тянем только «а-а».'),

 dict(lesson='a8dc9388-f604-491e-8d7b-b8c931d9f8bc', urok='Юнит 4 · ДЗ 2',
      zagolovok='Новый звук: <b>ck</b>', zvuk=ZV10 + 'k.mp3', zvuk_podpis='звук «к»',
      pravilo='Две буквы <b>c</b> и <b>k</b> вместе читаются одним коротким звуком — <b>к</b>.',
      gde='Всегда в конце слова, после короткой гласной.',
      slova=[('duck','утка'),('sock','носок'),('kick','пинать')],
      oshibka='Два раза «к» не говорим: duck — «дак», а не «дакк».'),

 dict(lesson='c31d98b9-68f2-46f0-9904-8d485522a473', urok='Юнит 4 · ДЗ 3',
      zagolovok='Новый звук: <b>ng</b>', zvuk=ZV_NG, zvuk_podpis='звук «нг»',
      pravilo='Буквы <b>n</b> и <b>g</b> вместе дают один <b>носовой</b> звук. '
              'Рот открыт, язык поднят к нёбу, звук идёт через нос.',
      gde='Всегда в конце слова или перед другой буквой (pink).',
      slova=[('king','король'),('ring','кольцо'),('sing','петь')],
      oshibka='Букву <b>г</b> на конце не произносим: king — «кин(г)», а не «кинг» с чётким «г».'),

 dict(lesson='65dad5fc-ead1-4fc4-a8f0-9bacee56ff35', urok='Юнит 4 · ДЗ 4',
      zagolovok='Новый звук: <b>ai</b>', zvuk=ZV_EJ, zvuk_podpis='звук «эй»',
      pravilo='Буквы <b>a</b> и <b>i</b> вместе дают один звук — «эй». '
              'Это тот же звук, что у <b>a</b> с волшебной e (cake).',
      gde='Стоит в середине слова.',
      slova=[('rain','дождь'),('train','поезд'),('tail','хвост')],
      oshibka='Читаем не две буквы по очереди, а один звук: rain — «рэйн».'),

 dict(lesson='876f9b1a-498c-4ab4-b69d-653d7f795604', urok='Юнит 4 · ДЗ 5',
      zagolovok='Новый звук: <b>ay</b>', zvuk=ZV_EJ, zvuk_podpis='звук «эй»',
      pravilo='Буквы <b>a</b> и <b>y</b> дают тот же звук «эй», что и <b>ai</b>. '
              'Разница только в месте: <b>ai</b> — в середине слова, <b>ay</b> — в конце.',
      gde='Всегда в конце слова.',
      slova=[('day','день'),('play','играть'),('say','сказать')],
      oshibka='<b>y</b> на конце не читается как «и»: day — «дэй».'),

 dict(lesson='f79c6792-5e23-46ba-aa8d-a5dc20a478bd', urok='Юнит 4 · ДЗ 6',
      zagolovok='Новый звук: <b>ea</b>', zvuk=ZV10 + 'ee.mp3', zvuk_podpis='звук «ии»',
      pravilo='Буквы <b>e</b> и <b>a</b> вместе чаще всего дают долгий звук «и-и» — '
              'тот же, что и <b>ee</b> (see, tree).',
      gde='Бывает в середине и в конце слова.',
      slova=[('sea','море'),('tea','чай'),('eat','есть')],
      oshibka='Не читаем «эа» — это один долгий звук «и-и».'),
]

# ─── тексты для чтения: сначала послушать, потом прочитать вслух ───────────
TEKSTY = [
 dict(block='621671e6-42f7-4d0a-b165-a10b1f17221c', urok='Юнит 3 · ДЗ 6',
      zvuk=ZVSM + 'tekst_u3hw6.mp3',
      stroki=['This is Tom.', "He's a vet.", "He's got a big dog.", '',
              'This is Kate.', "She's a teacher.", "She's got three books."]),
 dict(block='3afd8577-4ac2-4b29-9a93-6206a146bfcd', urok='Юнит 4 · ДЗ 6',
      zvuk=ZVSM + 'tekst_u4hw6.mp3',
      stroki=['This is Ann.', "She's got a red ball.", "She's playing football.", '',
              'This is Sam.', "He's reading a big book.", "He's got a cat."]),
]


def pleer(src):
    return ('<audio controls preload="none" src="%s" '
            'style="height:32px;vertical-align:middle"></audio>' % src)


def kartochka(p):
    H = ['<div style="max-width:680px;margin:0 auto 10px;border:1px solid #E6E1DA;'
         'border-radius:14px;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,sans-serif;'
         'font-size:15px;line-height:1.55;color:#2B2B2B;background:#fff">']
    H.append('<div style="background:#EEF1FB;padding:10px 14px;font-weight:700;font-size:16px">%s</div>'
             % p['zagolovok'])
    H.append('<div style="padding:12px 14px">')
    H.append('<p style="margin:0 0 10px">%s</p>' % p['pravilo'])
    zv = ['<p style="margin:0 0 10px;background:#F7F5F2;border-radius:10px;padding:8px 10px">'
          '<b>Послушай звук:</b> %s' % pleer(p['zvuk'])]
    if p.get('zvuk2'):
        zv.append(' %s' % pleer(p['zvuk2']))
    zv.append('</p>')
    H.append(''.join(zv))
    H.append('<p style="margin:0 0 8px;color:%s;font-size:13px">%s</p>' % (SER, p['gde']))
    for sl, per in p['slova']:
        H.append('<p style="margin:0 0 6px;display:flex;align-items:center;gap:8px">'
                 '<b style="color:%s;font-size:17px;min-width:86px">%s</b>'
                 '<span style="color:%s;font-size:14px;min-width:96px">%s</span>%s</p>'
                 % (SIN, sl, SER, per, pleer(ZVSM + sl + '.mp3')))
    if p.get('oshibka'):
        H.append('<p style="margin:10px 0 0;background:#FDF0F3;border-radius:10px;padding:8px 10px;'
                 'font-size:14px">⚠️ %s</p>' % p['oshibka'])
    H.append('</div></div>')
    return ''.join(H)


def tekst_blok(t):
    H = ['<h3 style="margin:0 0 8px">Прочитай текст</h3>',
         '<p style="margin:0 0 10px;background:#F7F5F2;border-radius:10px;padding:8px 10px;'
         'font-size:14px"><b>Сначала послушай, потом прочитай вслух сам:</b> %s</p>' % pleer(t['zvuk']),
         "<p style='font-size:1.3em; line-height:1.8'>%s</p>"
         % '<br>'.join(s if s else '<br>' for s in t['stroki'])]
    return ''.join(H)


# ─── проверка вёрстки ──────────────────────────────────────────────────────
import re
RAZRESHENO = {'div', 'p', 'b', 'span', 'audio', 'h3', 'br', 'i', 'u', 'img'}

def proverit(h, gde):
    beda = []
    for teg in set(re.findall(r'<\s*/?\s*([a-zA-Z0-9]+)', h)):
        if teg.lower() not in RAZRESHENO:
            beda.append('чужой тег <%s>' % teg)
    if re.search(r'style\s*=\s*"[^"]*url\s*\(', h):
        beda.append('url() в style')
    if 'max-width:680px' not in h and 'Прочитай текст' not in h:
        beda.append('нет ширины 680px')
    for m in re.findall(r'src="([^"]+)"', h):
        if not m.startswith('https://api.wowteach.ru/'):
            beda.append('ссылка мимо хранилища: ' + m[:60])
    if 'classroom.wowteach.ru' in h:
        beda.append('ссылка на classroom.wowteach.ru')
    for b in beda:
        print('  ✗ %s: %s' % (gde, b))
    return not beda


# ─── сборка ────────────────────────────────────────────────────────────────
vse_horosho = True
gotovo = []
for p in PAM:
    h = kartochka(p)
    vse_horosho &= proverit(h, p['urok'])
    gotovo.append((p, h))

teksty = []
for t in TEKSTY:
    h = tekst_blok(t)
    vse_horosho &= proverit(h, t['urok'] + ' (текст)')
    teksty.append((t, h))

print('памяток: %d, текстов: %d, вёрстка: %s'
      % (len(gotovo), len(teksty), 'чисто' if vse_horosho else 'ЕСТЬ ЗАМЕЧАНИЯ'))

# превью
P = ["""<!doctype html><html lang="ru"><meta charset="utf-8"><title>Памятки — Reading 7–9</title>
<body style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#FAF8F5;margin:0;padding:22px 16px">
<div style="max-width:720px;margin:0 auto">
<h1 style="font-size:20px;margin:0 0 14px">Памятки курса «Reading 7–9 (SM0)» — 14 уроков</h1>"""]
for p, h in gotovo:
    P.append('<p style="font-size:13px;color:#6B6B6B;margin:18px 0 6px">%s</p>' % p['urok'])
    P.append(h)
P.append('<h2 style="font-size:17px;margin:26px 0 10px">Тексты для чтения — с записью</h2>')
for t, h in teksty:
    P.append('<p style="font-size:13px;color:#6B6B6B;margin:18px 0 6px">%s</p>' % t['urok'])
    P.append('<div style="max-width:680px;margin:0 auto 10px;border:1px solid #E6E1DA;border-radius:14px;'
             'background:#fff;padding:12px 14px">%s</div>' % h)
P.append('</div></body></html>')
open('builds/reading_sm0/pamyatki_preview.html', 'w', encoding='utf-8').write('\n'.join(P))

# SQL
S = io.StringIO()
S.write('-- Памятки перед новым звуком, курс «Reading 7–9 (SM0)» — 18.12.2026\n')
S.write('-- Форма согласована Анной («265 супер, добавляй»). Блок встаёт вторым, сразу после приветствия.\n')
S.write('-- Идемпотентно: прежняя памятка урока удаляется, блоки перенумеровываются заново.\n\n')
S.write("""create table if not exists classroom_backup_pamyatki_20261218 as
select * from classroom_blocks where lesson_id in (%s);\n\n"""
        % ', '.join("'%s'" % p['lesson'] for p in PAM))
S.write('do $pam$\ndeclare v_les uuid;\nbegin\n')
for p, h in gotovo:
    pl = json.dumps({'html': h}, ensure_ascii=False)
    S.write("  v_les := '%s';  -- %s\n" % (p['lesson'], p['urok']))
    S.write("  delete from classroom_blocks where lesson_id = v_les and type = 'text'\n"
            "    and payload->>'html' like '%Послушай звук:%';\n")
    S.write('  update classroom_blocks set sort_order = sort_order + 1000 where lesson_id = v_les;\n')
    S.write("  insert into classroom_blocks (lesson_id, type, payload, sort_order)\n"
            "    values (v_les, 'text', $blk$%s$blk$::jsonb, 1);\n" % pl)
    S.write("""  with n as (select id, row_number() over (order by sort_order) as nom
               from classroom_blocks where lesson_id = v_les and sort_order >= 1000)
  update classroom_blocks b
     set sort_order = case when n.nom = 1 then 0 else n.nom end
    from n where b.id = n.id;   -- приветствие остаётся нулевым, памятка занимает 1\n\n""")
S.write('end $pam$;\n\n')
S.write('-- Тексты для чтения: запись перед текстом\n')
for t, h in teksty:
    pl = json.dumps(h, ensure_ascii=False)
    S.write("update classroom_blocks set payload = jsonb_set(payload, '{html}', %s::jsonb)\n"
            " where id = '%s';  -- %s\n" % ("$blk$%s$blk$" % pl, t['block'], t['urok']))
open('builds/reading_sm0/pamyatki_20261218.sql', 'w', encoding='utf-8').write(S.getvalue())
print('SQL:', len(S.getvalue()), 'байт')
