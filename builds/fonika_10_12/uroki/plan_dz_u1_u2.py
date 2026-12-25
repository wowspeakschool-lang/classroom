# Уроки 1–2 Reading Club 10+: план учителя (kind=lesson) + домашка (kind=homework) → sql/u1_u2.sql
# Образец — урок 3 в базе (urok3/sborka.py + правки в базе: карточки без текста, порядок ДЗ «буквы → слова → фразы и текст»).
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'teksty'))
from dannye import L
MED = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/reading10/'
Z = 'https://vtcxghsqymwkyiogpndf.supabase.co/storage/v1/object/public/classroom-media/reading10/zvuki/'
V = 'en_GB-alba'
img = lambda p: MED + p + '.webp'
tts = lambda t: {'text': t if t.endswith(('.', '!', '?')) else t + '.', 'voice': V}
RU = {'star': 'звезда', 'apple': 'яблоко', 'tiger': 'тигр', 'pizza': 'пицца', 'igloo': 'иглу',
      'nut': 'орех', 'moon': 'луна', 'drone': 'дрон', 'octopus': 'осьминог', 'guitar': 'гитара'}
PIC = {'tap': 'obj/tap', 'pit': 'obj/pit', 'top': 'obj/top', 'tin': 'obj/tin', 'pond': 'obj/pond',
       'sit': 'geroi/sam_sit', 'sat': 'geroi/sam_sit', 'sip': 'geroi/sam_sip', 'dig': 'geroi/dan_dig',
       'man': 'geroi/man_stand', 'dog': 'u3t/dog', 'map': 'u3t/map', 'pot': 'u3t/pot', 'pig': 'u3t/pig', 'pan': 'u3t/pan'}

# ---------- что отличается у уроков ----------
C = {
 1: dict(title='The Secret Note', learned='satpi', old='', tricky={'i'},
   hello=('sam_paper', 'Агент, вот твой ключ!', 'Сегодня ты открыл первые пять символов шифра: <b>s a t p i</b>. Потренируйся — скоро придёт новое сообщение от Агента X.'),
   bye=('u3t/sam_wave', 'Новое сообщение Агента X придёт на следующем уроке. До встречи, агент!'),
   upper='satpi', quiz=[('s', 'stp'), ('a', 'iat'), ('t', 'pst'), ('p', 'pas'), ('i', 'ais')],
   match=['tap', 'PIT', 'sip', 'SIT'], sort=('a', ['sat', 'tap', 'pat', 'sap'], 'i', ['sit', 'pit', 'tip', 'sip']),
   order=['tap', 'pit', 'sip', 'sat'], gaps=['tap', 'pit', 'sip', 'sat'],
   readw=['sat', 'TAP', 'pit', 'SIP', 'tip', 'PAT', 'sit', 'SAP', 'it', 'AT', 'taps', 'PITS'],
   phr=['I sat.', 'TAP IT!', 'Pat it.', 'I SIT.', 'I tap.'], story_title='Записка Агента X',
   snd_order='tsipa',
   lc=[('sit', ['sit', 'sat', 'sip']), ('tap', ['tip', 'tap', 'pat']), ('pit', ['pat', 'tip', 'pit']), ('sip', ['sat', 'sip', 'tip']), ('pat', ['pit', 'tap', 'pat'])],
   drag=['I __tap__ it.', 'I __sit__.', 'I __sip__ it.', 'I __pat__ it.'], bank=['tap', 'sit', 'sip', 'pat', 'pit'],
   drag_img=['sceny/u1_story', 'geroi/sam_sit', 'geroi/sam_sip', 'u3t/dog']),
 2: dict(title='Dig in the Pit', learned='satpinmdog', old='satpi', tricky={'i', 'the', 'a'},
   hello=('sam_peek', 'Агент, ключ пополнился!', 'Сегодня ты открыл пять новых символов: <b>n m d o g</b>. Потренируйся, пока не пришло новое сообщение от Агента X.'),
   bye=('geroi/dan_top', 'Новое сообщение Агента X придёт на следующем уроке. До встречи, агент!'),
   upper='nmdogsat', quiz=[('n', 'mnd'), ('m', 'mng'), ('d', 'tdp'), ('o', 'aio'), ('g', 'gdp')],
   match=['dog', 'MAP', 'pig', 'pot', 'TIN', 'man'], sort=('o', ['dog', 'pot', 'top', 'mop'], 'i', ['dig', 'pig', 'pin', 'tin']),
   order=['dog', 'pig', 'map', 'pot'], gaps=['dog', 'map', 'pig', 'top', 'tin'],
   readw=['dog', 'MAN', 'map', 'POT', 'dig', 'PIG', 'mop', 'TOP', 'pin', 'NOD', 'and', 'SAND'],
   phr=['Sam and Dan', 'A PIG IN A PIT', 'Dig in the pit!', 'the dog', 'THE MAN AND THE DOG'], story_title=None,
   pq=[('dog', ['dig', 'dog', 'pot']), ('map', ['map', 'mop', 'man']), ('pig', ['pin', 'pit', 'pig']), ('pot', ['pot', 'pit', 'top']), ('man', ['map', 'man', 'pan'])],
   gch=['dog', 'pig', 'map', 'pot', 'man'], write=['dog', 'pig', 'map', 'pot'],
   phr_img=[('Dig in the pit!', 'geroi/dan_dig'), ('a pig in a pit', 'u3t/pig'), ('the man and the dog', 'geroi/man_walk')],
   comp=[('Кто копает в яме?', ['Sam and Dan', 'the man', 'the dog']), ('Что в банке (tin)?', ['a top', 'a pig', 'a map']),
         ('Что Dan делает с волчком?', ['Dan spins it.', 'Dan digs it.', 'Dan sips it.'])]),
}
SND = {'s': 's', 'a': 'æ', 't': 't', 'p': 'p', 'i': 'ɪ', 'n': 'n', 'm': 'm', 'd': 'd', 'o': 'ɒ', 'g': 'g'}

def homework(n):
    # Наборы типов заданий у ДЗ 1, 2 и 3 разные (Анна 09.12.2026, «50 ок»): общие только карточки букв
    # со звуком и чтение вслух. Порядок — буквы → слова → фразы и текст.
    d, c = L[n], C[n]; new = d['new'].split(); HW = []
    h = c['hello']
    HW.append(('text', {'html': f'<p><img src="{img("geroi/" + h[0])}" alt="" style="height:auto;max-width:160px;float:right;margin:0 0 8px 12px">'
      f'<b>{h[1]}</b></p><p>{h[2]}</p>'}))
    HW.append(('flashcards', {'title': 'Новые буквы — большая и маленькая. Нажми на карточку — услышишь звук буквы.',
      'cards': [{'text': '', 'image': img('hw/hw_letter_' + l + '_v2'), 'audio': Z + l + '.mp3', 'translation': f'звук /{SND[l]}/'} for l in new]}))
    note = n == 1
    body = '<br>'.join(d['story'])
    STORY = (f'<p><img src="{img("sceny/u%d_story" % n)}" alt="" style="height:auto;max-width:100%;border-radius:12px"></p>'
      + (f'<p style="font-size:1.25em;line-height:1.6;background:#FFFDF6;border:2px dashed #D9C9A8;border-radius:14px;padding:12px 16px">{body}<br><i>— Agent X</i></p>' if note
         else f'<p style="font-size:1.25em;line-height:1.6">{body}</p>'))
    if n == 1:
        HW.append(('exact_input', {'title': 'Послушай звук и напиши букву.',
          'items': [{'prompt': '', 'audio': Z + l + '.mp3', 'accept': [l, l.upper()]} for l in c['snd_order']]}))
        HW.append(('quiz', {'title': 'Послушай слово и выбери, как оно пишется.',
          'questions': [{'q': '', 'type': 'single', 'audio': '', 'audio_tts': tts(w), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in c['lc']]}))
        HW.append(('gaps', {'title': 'Посмотри на картинку и вставь слово. Перетащи его в пропуск.', 'mode': 'drag', 'bank': c['bank'],
          'line_image': [img(x) for x in c['drag_img']],
          'text': '\n'.join(c['drag'])}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        HW.append(('sequence', {'title': 'Послушай записку Агента X и расставь строки по порядку.',
          'audio': 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1797230898821_tts_1797230898821.mp3',
          'items': [{'text': s} for s in d['story']]}))
        HW.append(('truefalse', {'title': 'Прочитай записку Агента X и ответь: верно или неверно?', 'material': STORY,
          'statements': [{'text': q, 'correct': bool(y)} for q, y in d['tf']]}))
    else:
        HW.append(('flashcards', {'title': 'Слова на новые буквы. Нажми на карточку — услышишь слово и увидишь перевод.',
          'cards': [{'text': '', 'image': img('hw/hw_word_' + l), 'audio': '', 'audio_tts': tts(w), 'translation': RU[w]} for l, w, _ in d['anchors']]}))
        HW.append(('quiz', {'title': 'Посмотри на картинку и выбери слово.',
          'questions': [{'q': '', 'type': 'single', 'image': img(PIC[w]), 'correct': [o.index(w)], 'options': [{'text': x} for x in o]} for w, o in c['pq']]}))
        G = c['gch']
        HW.append(('gaps', {'title': 'Послушай слово и выбери пропущенную букву.', 'mode': 'choice',
          'text': '\n'.join(w[0] + f'__{w[1]}__' + w[2] for w in G),
          'choices': [[v for v in 'aio' if v != w[1]] for w in G],
          'line_audio': ['' for _ in G], 'line_audio_tts': [tts(w) for w in G], 'line_image': [img(PIC[w]) for w in G]}))
        HW.append(('exact_input', {'title': 'Посмотри на картинку и напиши слово.',
          'items': [{'prompt': '', 'image': img(PIC[w]), 'accept': [w, w.capitalize()]} for w in c['write']]}))
        HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
          'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
          'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
        HW.append(('order', {'title': 'Посмотри на картинку и собери фразу.',
          'items': [{'words': s.split(' '), 'sentence': s, 'image': img(im)} for s, im in c['phr_img']]}))
        HW.append(('quiz', {'title': 'Прочитай историю и выбери ответ.', 'material': STORY,
          'questions': [{'q': q, 'type': 'single', 'correct': [0], 'options': [{'text': x} for x in o]} for q, o in c['comp']]}))
    HW.append(('speaking', {'title': ('Прочитай записку вслух' if note else 'Прочитай историю вслух') + ' и запиши себя 🎤',
      'html': STORY, 'sample': '', 'sample_tts': tts(' '.join(d['story'])), 'needs_review': True}))
    chant = d['chant'].replace(' / ', '\n')
    HW.append(('speaking', {'title': 'Прочитай вслух скороговорку и запиши себя 🎤',
      'html': '<p style="font-size:1.3em;line-height:1.6">' + chant.replace('\n', '<br>') + '</p>',
      'sample': '', 'sample_tts': tts(chant.replace('\n', ' ')), 'needs_review': True}))
    HW.append(('text', {'html': f'<p><img src="{img(c["bye"][0])}" alt="" style="height:auto;max-width:140px;float:right;margin:0 0 8px 12px">'
      f'<b>Миссия выполнена!</b></p><p>{c["bye"][1]}</p>'}))
    # проверки
    learned = set(c['learned']); words = []
    for t, p in HW:
        if t == 'quiz':
            for q in p['questions']:
                assert 0 <= q['correct'][0] < len(q['options']); assert len({o['text'] for o in q['options']}) == len(q['options'])
                words += [o['text'] for o in q['options']]
            if any(q.get('image') for q in p['questions']): assert all(q.get('image') for q in p['questions'])
        if t == 'order':
            for it in p['items']: assert ' '.join(it['words']) == it['sentence']; words.append(it['sentence'])
            assert 'audio' not in json.dumps(p)
        if t == 'gaps':
            k = len(re.findall(r'__[^_]+__', p['text'])); assert k == len(p['text'].split('\n')), p
            if p['mode'] == 'drag': assert set(re.findall(r'__([^_]+)__', p['text'])) <= set(p['bank'])
            if p['mode'] == 'choice': assert len(p['choices']) == k
            words.append(p['text'].replace('_', ''))
        if t == 'exact_input':
            for it in p['items']: words.append(it['accept'][0])
        if t == 'sequence': words += [x['text'] for x in p['items']]
        if t == 'truefalse': words += [x['text'] for x in p['statements']]
        for v in re.findall(r"'text': \{'text': '([^']*)'|\"audio_tts\": \{\"text\": \"([^\"]*)\"", json.dumps(p, ensure_ascii=False)):
            pass
        for m in re.finditer(r'"(?:audio_tts|sample_tts|line_audio_tts)"', json.dumps(p)): pass
    for x in json.dumps(HW, ensure_ascii=False).split('"text": "')[1:]:
        if '"voice": "en_GB-alba"' in x[:200]: assert x.split('"')[0].endswith(('.', '!', '?')), x[:60]
    texts = ' '.join(words + d['story'] + c['readw'] + [d['chant']])
    for w in re.findall(r'[A-Za-z]+', texts):
        lw = w.lower()
        if lw in c['tricky'] or lw in ('sam', 'dan'): continue
        assert set(lw) <= learned, (n, w)
    return HW

def plan(n):
    d, c = L[n], C[n]; new = d['new']; T = c['title']
    old = ' '.join(c['old']) if c['old'] else '—'
    tw = ', '.join(d['tricky'])
    hearw = ', '.join(w for w, _ in d['hear'][1])
    ST = [('1 · Mission', '1', 'Мотивация: пришло сообщение, значков мы ещё не знаем.' if n == 1 else 'Мотивация: новая надпись, часть значков ещё не знаем.',
           '"A secret note! Look — it\'s in code."' if n == 1 else '"A new message! Look — some code is new."', '"We can\'t read it!"',
           ('Сюжет по-русски: Sam и Dan находят на шкафчике записку из странных значков. Сообщение прочитаем в конце урока.' if n == 1
            else 'Сюжет по-русски: надпись на стене школьного двора. Старые буквы уже вписаны, новые — серые. Прочитаем в конце урока.'))]
    if n == 1:
        ST += [('2 · Briefing: Agent X', '1,5', 'Кто такой Агент X.', '"Who is Agent X? A secret agent. Writes in code. Gives you the key. Needs new agents — you!"', '"Me!"',
                'По-русски: Агент X пишет шифром, ключ к шифру будем собирать по 5 символов за урок. Нажатие на строку — рамка, по одной.'),
               ('3 · Briefing: Code → key', '1,5', 'Как устроен шифр: значок → ключ → буква.', '"Look: code — key — letter. Tap!"', '/s/, /æ/, /t/, /p/, /ɪ/',
                'Нажатие на значок — появляется буква и звучит звук. Ключ — полоска внизу экрана, она будет пополняться каждый урок.')]
        k = 4
    else:
        ST += [('2 · Agent check', '1,5', 'Минутная проверка: ученик называет звуки всех значков в ключе.', '"Say the sounds! Go!"', '/s/, /æ/, /t/, /p/, /ɪ/',
                'Нажатие — зелёная рамка и звук. Ошибся — нажмите ещё раз: рамка станет красной. Красные — повторить в уроке и отметить для себя.'),
               ('3 · Tricky words', '0,5', 'Повтор слова-исключения урока 1.', '"Read the tricky word."', '"I"', 'Читается целиком, по звукам не разбираем.'),
               ('4 · Chant', '0,5', 'Скороговорка урока 1.', '"Read slowly… now fast!"', '"' + d['chant_old'].replace(' / ', ' ') + '"', 'Строки 3–4 скороговорки урока 1. Ученик читает сам: сначала медленно, потом быстро. Подсветки слов нет.'),
               ('+ Speed run', '+3', 'Беглость: 18 слов на время.', '"Read fast! Go!"', 'sat, PIT, tap, SIP…', 'Рекорд сохраняется. Сравниваем только с собой.'),
               ('5 · HW check', '1', 'Ошибки ДЗ.', '"Read this word. Sound by sound."', '"t-a-p — tap."', '1–2 слова из «Журнала ДЗ».')]
        k = 6
    anc = ', '.join(f'{w}' for _, w, _ in d['anchors'])
    ex = {1: 'Big S, small s. Sound /s/. Star. Say /s/.', 2: 'Big N, small n. Sound /n/. Nut. Say /n/.'}[n]
    tip = {1: 'Каждую букву даём парой: большая и маленькая, звук один. a — короткое, между «а» и «э»; i — короткое, ближе к «ы»; t, p — без призвука «э» и чуть с выдохом.',
           2: 'Каждую букву даём парой: большая и маленькая, звук один. o — короткое, рот округлён, почти «о»; m, n — тянем; d, g — без призвука «э».'}[n]
    ST += [(f'{k}–{k + 4} · New code ×5', '3', f'Новые звуки {", ".join(new.split())} — экран на букву.', f'"Tap to unlock! {ex}"', f'"/{SND[new[0]]}/ /{SND[new[0]]}/ /{SND[new[0]]}/ — {d["anchors"][0][1]}."',
            tip + f' Слова-опоры: {anc}. Значок попадает в ключ внизу.')]
    k += 5
    def s(name, mins, what, tl, sl, note=''):
        nonlocal k
        if name.startswith('+'): ST.append((name, mins, what, tl, sl, note)); return
        ST.append((f'{k} · {name}', mins, what, tl, sl, note)); k += 1
    def tricky_read():
        s('Tricky words', '1', 'Новые слова-исключения.' if len(d['tricky']) > 1 else 'Новое слово-исключение.', '"This word is tricky. Remember it!"' if n == 1 else '"These words are tricky. Remember them!"',
          f'"{" · ".join(d["tricky"])}"', 'По-русски: «читается не по правилам, запоминаем целиком». I — всегда большая буква.' if n == 1 else 'По-русски: «читаются не по правилам, запоминаем целиком». the — «зэ», a — короткое «э».')
        s('Read', '0,5', 'Слова-исключения во фразе.', '"Read."', ' · '.join(d['read_tricky']))
    def dictation():
        s('Dictation', '3', 'Письмо на слух.', '"Listen and write."', ' · '.join(d['dict']), 'Приём «звуки на пальцах»: ученик говорит слово, отгибает палец на каждый звук, пишет по звуку. Check — сверка.')
        s('+ Dictation', '+2', 'Фраза на слух.', '"Listen and write."', d['dict_plus'])
    write_it = lambda: s('Write it', '1,5', 'Письмо новых букв по прописям.', f'"Look. Start at 1. Follow the arrows. Write {new[0]} — three times."', '(пишет, говорит звук)', 'Ученик пишет и одновременно произносит звук — так буква запоминается быстрее.')
    if n == 1:
        s('Hear it', '1,5', f'Фонематический слух: есть ли звук {d["hear"][0]}.', f'"Listen. Do you hear {d["hear"][0]}?"', '"Yes!" / "No!"', f'{hearw}. Затем устно разделить на звуки 2–3 слова.')
        write_it()
        s('Listen & choose', '1,5', 'Узнать слово на слух среди похожих.', '"Listen. Tap the word."', '"Sit!"', 'Учитель нажимает 🔊 (или говорит сам), ученик выбирает из трёх написанных: sit / sat / sip. Слова отличаются одной буквой — ученик смотрит на каждую.')
        s('Copy', '1', 'Списать слова.', f'"Copy: {", ".join(d["copy"])}. Show me!"', '(показывает тетрадь)', 'Нажатие на карточку — проверка.')
        s('+ Copy more', '+2', 'Списать ещё 3 слова.', '"Copy and check."', ', '.join(d['copy_more']))
        s('Blending', '3', 'Слияние звуков в слово — «слайдер».', '"Slide. Say the sounds. Blend. Read!"', f'"{d["blend"][0][0]}-{d["blend"][0][1]}… {d["blend"][0]}!"',
          'Механика урока 1 — «слайдер»: каждое нажатие ▶ Slide зажигает следующую букву со звуком (стрелка под ней), после последней — ⇢ Blend!: буквы съезжаются в слово и звучит слово целиком. Это первое слияние в курсе: сначала покажите сами (I do), потом вместе. Приём — см. «Приёмы» выше.')
        tricky_read()
        s('Bingo', '2', 'Найти услышанное слово в сетке 3×3.', '"Listen. Find it. Bingo!"', '"Bingo!"',
          '🔊 Call называет слово (можно говорить самому). Ученик находит его и нажимает. Нажали Call, а слово не найдено, — оно подсветится само (розовым). Три в ряд — BINGO!')
        dictation()
    else:
        s('Odd one out', '1,5', 'Лишнее слово: другой гласный звук.', '"Read. Which one is different?"', '"Pig! /ɪ/, not /ɒ/."', 'Ученик читает всю строку вслух и только потом выбирает. Спросите: почему?')
        write_it()
        s('Word building', '1,5', 'Собрать слово из букв-магнитов.', '"Make the word."', '-'.join(d['build'][0]), 'Ошибся — нажать на последнюю букву в слове.')
        s('Blending', '3', 'Слияние звуков в слово — «поезд».', '"Hook the cars. Say the sounds. Read!"', f'"{d["blend"][0][0]}-{d["blend"][0][1]}-{d["blend"][0][2]}… {d["blend"][0]}!"',
          'Механика урока 2 — «поезд»: вагоны-буквы стоят поодаль; каждое нажатие 🔗 Hook подцепляет следующий вагон к паровозу со звуком, после последнего — 🚂 Read!: появляется картинка и звучит слово. Механика другая, приём тот же (см. «Приёмы»). Имена Sam, Dan — с большой буквы, звуки те же.')
        s('Sound sort', '2', 'Сортировка по гласному: /ɒ/ или /æ/.', '"Read. Sort by sound."', '"Dog — o!"',
          'Ученик выбирает слово и нажимает на колонку. 🔊 у колонки — звук. «👁 Show one» (или Next) ставит следующее слово само.')
        tricky_read()
        s('Sentence builder', '2', 'Собрать фразу из слов-карточек.', '"Make the sentence."', '"Dig in the pit!"', 'Картинка подсказывает смысл. Ошибся — нажать на последнее слово. «👁 Answer» — показать ответ.')
        dictation()
    s('Decode', '1', 'Расшифровка: ' + ('ученик открывает значки и читает записку.' if n == 1 else 'старые буквы вписаны, новые открывает ученик.'), '"Tap the code. Read the message!"' if n == 1 else '"Tap the new code. Read the message!"',
      f'"{d["message"]}"', 'Слова-исключения стоят в сообщении целиком.')
    s('Story', '1,5', 'Чтение текста.', '"Read the note from Agent X."' if n == 1 else '"Read the story."', f'(читает {len(d["story"])} строки)' if len(d['story']) < 5 else f'(читает {len(d["story"])} строк)',
      'Записка написана от лица самого Агента X: в ней только I и пять букв урока.' if n == 1 else 'Перед чтением по-русски: ребята прочитали надпись и копают в яме — что они найдут?')
    s('True or false?', '0,5', 'Понимание.', '"True or false?"', '"True!" / "False!"')
    s('Chant', '0,5', f'Скороговорка урока {n}: строки 1–2.', '"Read slowly… now fast!"', '"' + ' '.join(d['chant'].split(' / ')[:2]) + '"', 'Строки 3–4 прочитаем в начале следующего урока; целиком скороговорка — в ДЗ. Подсветки слов нет: ученик читает сам.')
    s('Now I can', '1', 'Итог (I CAN).', '"What can you do now?"', f'"I can read {", ".join(new.split())}!"', 'Ученик отмечает галочки; счётчик слов. По-русски: что получилось сегодня.')
    s('Assign HW', '1', 'Выдать ДЗ.', '"Your homework: read aloud!"', '—', f'«Материалы» → «Задать ДЗ» → «Homework {n} · {T}». Скажите: в ДЗ много чтения вслух.')
    s('Finishing', '2', 'Обратная связь в обе стороны, оценка урока.', '"Well done, agent! How was the mission?"', '"Easy!" / "OK" / "Hard"',
      'Монетки — за что. Что получилось хорошо + над чем поработать. Что было лёгким и трудным. Звёзды. Зацепка: ' + ('«Новое сообщение — на стене!» — Mission 2.' if n == 1 else '«Что в красной чашке?» — Mission 3.'))
    td = 'style="border:1px solid #CFE6F4;padding:6px 8px;vertical-align:top"'
    th = 'style="background:#0A5C86;color:#fff;padding:7px 8px;text-align:left"'
    rows = ''.join(f'<tr><td {td}><b>{a}</b><br><span style="color:#6F6A8A">{b} мин</span></td><td {td}>{cc}</td><td {td}><i>{dd}</i></td><td {td}>{e}</td><td {td}>{f}</td></tr>' for a, b, cc, dd, e, f in ST)
    PRIEMY = ('<div style="background:#fff;border:1px solid #CFE6F4;border-radius:12px;padding:12px 16px;margin:10px 0">'
     '<b>Приёмы — одинаковые на всех уроках</b>'
     '<p style="margin:6px 0"><b>Слияние (blending).</b> Звуки не «рубим» по одному. Тянущиеся звуки (s, m, n, a, e…) тянем и сразу ведём к следующему: «ssa-a-a-t → sat». Короткие (c, k, t, p, d, g) не тянутся — соединяем с гласной: «ca… t → cat». Учитель показывает (I do) → вместе (We do) → ученик сам (You do).</p>'
     '<p style="margin:6px 0"><b>Ошибка.</b> Не называть слово за ученика. Показать на букву: <i>"What sound?"</i> → ученик называет → <i>"Blend again."</i> → читает слово заново. Ошибся в звуке дважды — отметить для «Agent check» следующего урока.</p>'
     '<p style="margin:6px 0"><b>Звуки.</b> Звук, а не имя буквы: «с», а не «эс». Без призвука «э» на конце (не «пэ», а «п»).</p>'
     '<p style="margin:6px 0"><b>Экран ученика</b> — только короткие инструкции по-английски. Историю, задания и объяснения даёт учитель.</p></div>')
    EXTRA = {1: 'Memory — пары «слово ↔ картинка» (tap, pit, sit, sip) · Secret word — слово целиком в шифре, ученик открывает значки и читает · Real or fake? — настоящее слово или выдуманное, читаем вслух оба',
             2: 'Find the rhymes — пары рифм (pot — dot, man — pan…) · Spot the mistake — под картинкой слово с одной неверной буквой, нажать на неё (dig → dog) · Word chain — цепочка, меняется одна буква'}
    goal = {1: 'называет звуки s a t p i, сливает их в слова (sat, tap, pit), пишет их на слух, читает записку Агента X.',
            2: 'называет звуки n m d o g, читает слова из десяти пройденных букв, пишет их на слух, читает 5 строк истории.'}[n]
    PLAN = [
     ('embed', {'url': f'https://app.wowteach.ru/lessons/reading10/u{n}.html'}),
     ('text', {'html': '<div style="padding:16px 18px;background:#F2FAFE;border-radius:14px;border:2px solid #CFE6F4">'
       '<h3 style="margin:0 0 6px;color:#0A5C86">🔐 Как провести урок</h3>'
       '<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>. На экране ученика — только короткие инструкции по-английски: историю, задания и объяснения даёт учитель по этому плану.</p>'
       '<p style="margin:0 0 8px">Вверху справа выберите <b>30</b> или <b>40</b> минут — в режиме 40 появятся дополнительные экраны (розовые точки внизу). '
       '<b>⭐ Extra</b> — игры «If time», если осталось время: ' + {1: 'Memory, Secret word, Real or fake', 2: 'Find the rhymes, Spot the mistake, Word chain'}[n] + '. Листать можно стрелками на клавиатуре.</p>'
       '<p style="margin:0">Ученику к уроку нужны <b>тетрадь и ручка</b> — напомните заранее. Звуки букв играют по нажатию; слова можно произносить самому.</p></div>'}),
     ('text', {'html': f'<h3>План урока · Lesson {n} · {T}</h3>'
       '<div style="background:#fff;border:1px solid #CFE6F4;border-radius:12px;padding:12px 16px;margin:10px 0">'
       f'<b>Пройдено:</b> {old}{" · I" if n == 2 else ""}. &nbsp; <b>Новое:</b> {new} · {tw}. &nbsp; '
       f'<b>Длительность:</b> 30 мин (40 — с экранами «+»). &nbsp; <b>История:</b> {d["plot"]} Сообщение: «{d["message"]}» &nbsp; <b>К концу урока ученик:</b> {goal} &nbsp; <b>Материалы:</b> тетрадь и ручка у ученика.</div>'
       + PRIEMY +
       f'<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th {th}>Этап</th><th {th}>Что делаем</th><th {th}>Teacher\'s language</th><th {th}>Student\'s language</th><th {th}>Примечания</th></tr>{rows}</table>'
       f'<p style="margin-top:10px"><b>If time (⭐ Extra):</b> {EXTRA[n]}</p>'}),
     ('text', {'html': f'<h3>Домашнее задание</h3><p>Материал <b>«Homework {n} · {T}»</b> в этом же юните. От простого к сложному: '
       + {1: '<b>буквы</b> (карточки со звуком, «послушай звук — напиши букву») → <b>слова</b> («послушай слово — выбери, как пишется», вставь слово во фразу, слова вслух) → <b>фразы и текст</b> (расставь строки записки по порядку, «верно / неверно» с запиской слева, записка вслух, скороговорка вслух).',
          2: '<b>буквы</b> (карточки со звуком) → <b>слова</b> (карточки слов, «посмотри — выбери слово», «послушай — выбери пропущенную букву», «посмотри — напиши слово», слова вслух) → <b>фразы и текст</b> (собери фразу по картинке, вопросы к истории, история вслух, скороговорка вслух).'}[n]
       + ' Набор заданий у каждой домашки свой — ДЗ 1, 2 и 3 не повторяют друг друга. В ДЗ много чтения вслух. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'}),
    ]
    return PLAN, ST

def blk(var, rows):
    out = []
    for k, (t, p) in enumerate(rows):
        js = json.dumps(p, ensure_ascii=False); assert '$blk$' not in js
        out.append(f"  ({var}, '{t}', $blk${js}$blk$::jsonb, {k})")
    return ',\n'.join(out)

parts = []; used = set()
for n in (1, 2):
    HW = homework(n); PLAN, ST = plan(n); T = C[n]['title']
    used |= set(re.findall(r'site/media/reading10/([a-z0-9_/]+\.webp)', json.dumps([HW, PLAN])))
    print(f'урок {n}: заданий ДЗ {len(HW) - 2}, этапов плана {len(ST)}')
    parts.append(f"""  select id into v_plan from classroom_lessons where unit_id = v_unit and sort_order = {n - 1} and kind = 'lesson';
  if v_plan is null then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published) values (v_unit, 'Lesson {n} · {T}', 'lesson', {n - 1}, false) returning id into v_plan;
  end if;
  select id into v_hw from classroom_lessons where unit_id = v_unit and sort_order = {10 + n - 1} and kind = 'homework';
  if v_hw is null then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published) values (v_unit, 'Homework {n} · {T}', 'homework', {10 + n - 1}, false) returning id into v_hw;
  end if;
  insert into classroom_blocks (lesson_id, type, payload, sort_order) values
{blk('v_plan', PLAN)}
  on conflict (lesson_id, sort_order) do update set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order) values
{blk('v_hw', HW)}
  on conflict (lesson_id, sort_order) do update set type = excluded.type, payload = excluded.payload;
  delete from classroom_blocks where lesson_id = v_plan and sort_order >= {len(PLAN)};
  delete from classroom_blocks where lesson_id = v_hw and sort_order >= {len(HW)};""")
MROOT = os.path.join(HERE, '../../../media/reading10')
miss = [u for u in used if not os.path.exists(os.path.join(MROOT, u))]
assert not miss, miss
sql = ("-- Reading Club 10+ · уроки 1 и 2: план (kind=lesson) и ДЗ (kind=homework). Черновики. Урок 3 не трогает.\n"
       "-- 09.12.2026 пересборка по «50 ок»: копия прежних блоков — classroom_backup_reading10_u1u2_20261209 (RLS включён)\n"
       "create table if not exists classroom_backup_reading10_u1u2_20261209 as select * from classroom_blocks where lesson_id in "
       "('4ae9ddf5-0167-4064-901f-aa6ca7aaa824','5a4878b3-b211-45dd-8c4e-6fd812957beb','a92a035e-8dc9-4234-a00a-9c8a2d0a6f4e','29500ff6-98c2-42f5-9f49-8997cdd58e17');\n"
       "alter table classroom_backup_reading10_u1u2_20261209 enable row level security;\n"
       "do $$\ndeclare v_unit uuid; v_plan uuid; v_hw uuid;\nbegin\n"
       "  select u.id into v_unit from classroom_units u join classroom_courses c on c.id = u.course_id where c.slug = 'reading10' and u.sort_order = 1;\n"
       "  if v_unit is null then raise exception 'нет юнита Module 1'; end if;\n" + '\n'.join(parts) + "\nend $$;\n")
open(os.path.join(HERE, 'sql', 'u1_u2.sql'), 'w').write(sql); print(len(sql), 'байт; картинок', len(used))
print(sorted(used))
