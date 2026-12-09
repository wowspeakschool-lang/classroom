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
   phr=['I sat.', 'TAP IT!', 'Pat it.', 'I SIT.', 'I tap.'], story_title='Записка Агента X'),
 2: dict(title='Dig in the Pit', learned='satpinmdog', old='satpi', tricky={'i', 'the', 'a'},
   hello=('sam_peek', 'Агент, ключ пополнился!', 'Сегодня ты открыл пять новых символов: <b>n m d o g</b>. Потренируйся, пока не пришло новое сообщение от Агента X.'),
   bye=('geroi/dan_top', 'Новое сообщение Агента X придёт на следующем уроке. До встречи, агент!'),
   upper='nmdogsat', quiz=[('n', 'mnd'), ('m', 'mng'), ('d', 'tdp'), ('o', 'aio'), ('g', 'gdp')],
   match=['dog', 'MAP', 'pig', 'pot', 'TIN', 'man'], sort=('o', ['dog', 'pot', 'top', 'mop'], 'i', ['dig', 'pig', 'pin', 'tin']),
   order=['dog', 'pig', 'map', 'pot'], gaps=['dog', 'map', 'pig', 'top', 'tin'],
   readw=['dog', 'MAN', 'map', 'POT', 'dig', 'PIG', 'mop', 'TOP', 'pin', 'NOD', 'and', 'SAND'],
   phr=['Sam and Dan', 'A PIG IN A PIT', 'Dig in the pit!', 'the dog', 'THE MAN AND THE DOG'], story_title=None),
}
SND = {'s': 's', 'a': 'æ', 't': 't', 'p': 'p', 'i': 'ɪ', 'n': 'n', 'm': 'm', 'd': 'd', 'o': 'ɒ', 'g': 'g'}

def homework(n):
    d, c = L[n], C[n]; new = d['new'].split(); HW = []
    h = c['hello']
    HW.append(('text', {'html': f'<p><img src="{img("geroi/" + h[0])}" alt="" style="height:auto;max-width:160px;float:right;margin:0 0 8px 12px">'
      f'<b>{h[1]}</b></p><p>{h[2]}</p>'}))
    # буквы
    HW.append(('flashcards', {'title': 'Новые буквы — большая и маленькая. Нажми на карточку — услышишь звук буквы.',
      'cards': [{'text': '', 'image': img('hw/hw_letter_' + l), 'audio': Z + l + '.mp3', 'translation': f'звук /{SND[l]}/'} for l in new]}))
    HW.append(('match', {'title': 'Соедини большую и маленькую букву.', 'pairs': [{'left': l.upper(), 'right': l} for l in c['upper']]}))
    HW.append(('quiz', {'title': 'Послушай звук и выбери букву.',
      'questions': [{'q': '', 'type': 'single', 'audio': Z + s + '.mp3', 'correct': [o.index(s)], 'options': [{'text': x} for x in o]} for s, o in c['quiz']]}))
    # слова
    HW.append(('flashcards', {'title': 'Слова на новые буквы. Нажми на карточку — услышишь слово и увидишь перевод.',
      'cards': [{'text': '', 'image': img('hw/hw_word_' + l), 'audio': '', 'audio_tts': tts(w), 'translation': RU[w]} for l, w, _ in d['anchors']]}))
    HW.append(('match', {'title': 'Прочитай слово и найди его картинку.',
      'pairs': [{'left': w, 'right': 'картинка ' + w.lower(), 'right_image': img(PIC[w.lower()])} for w in c['match']]}))
    a, A, b, B = c['sort']
    HW.append(('sort', {'title': f'Прочитай слова и распредели их: в каком слове звук /{SND[a]}/, а в каком — звук /{SND[b]}/?',
      'groups': [{'name': a, 'items': [{'text': w} for w in A]}, {'name': b, 'items': [{'text': w} for w in B]}]}))
    HW.append(('order', {'title': 'Посмотри на картинку и собери слово из букв.',
      'items': [{'words': list(w), 'sentence': w, 'image': img(PIC[w])} for w in c['order']]}))
    G = c['gaps']
    HW.append(('gaps', {'title': 'Послушай слово и впиши пропущенную букву.', 'mode': 'type',
      'text': '\n'.join(f'{w[0]}__{w[1]}__{w[2]}' for w in G),
      'line_audio': ['' for _ in G], 'line_audio_tts': [tts(w) for w in G], 'line_image': [img(PIC[w]) for w in G]}))
    HW.append(('speaking', {'title': 'Прочитай слова вслух и запиши себя 🎤',
      'html': '<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">' + ' · '.join(c['readw']) + '</p>',
      'sample': '', 'sample_tts': tts(', '.join(w.lower() for w in c['readw'])), 'needs_review': True}))
    # фразы и текст
    HW.append(('speaking', {'title': 'Прочитай фразы вслух и запиши себя 🎤',
      'html': '<p style="font-size:1.4em;line-height:1.8">' + '<br>'.join(c['phr']) + '</p>',
      'sample': '', 'sample_tts': tts('. '.join((p.capitalize() if p.isupper() else p[0].upper() + p[1:]).rstrip('.!') for p in c['phr'])), 'needs_review': True}))
    note = n == 1
    body = '<br>'.join(d['story'])
    STORY = (f'<p><img src="{img("sceny/u%d_story" % n)}" alt="" style="height:auto;max-width:100%;border-radius:12px"></p>'
      + (f'<p style="font-size:1.25em;line-height:1.6;background:#FFFDF6;border:2px dashed #D9C9A8;border-radius:14px;padding:12px 16px">{body}<br><i>— Agent X</i></p>' if note
         else f'<p style="font-size:1.25em;line-height:1.6">{body}</p>'))
    HW.append(('quiz', {'title': ('Прочитай записку Агента X' if note else 'Прочитай историю') + ' и ответь: верно или неверно?', 'material': STORY,
      'questions': [{'q': q, 'type': 'single', 'correct': [0 if y else 1], 'options': [{'text': 'Верно'}, {'text': 'Неверно'}]} for q, y in d['tf']]}))
    HW.append(('speaking', {'title': ('Прочитай записку вслух' if note else 'Прочитай историю вслух') + ' и запиши себя 🎤',
      'html': STORY, 'sample': '', 'sample_tts': tts(' '.join(d['story'])), 'needs_review': True}))
    chant = d['chant'].replace(' / ', '\n')
    HW.append(('speaking', {'title': 'Прочитай вслух скороговорку и запиши себя 🎤',
      'html': '<p style="font-size:1.3em;line-height:1.6">' + chant.replace('\n', '<br>') + '</p>',
      'sample': '', 'sample_tts': tts(chant.replace('\n', ' ')), 'needs_review': True}))
    HW.append(('text', {'html': f'<p><img src="{img(c["bye"][0])}" alt="" style="height:auto;max-width:140px;float:right;margin:0 0 8px 12px">'
      f'<b>Миссия выполнена!</b></p><p>{c["bye"][1]}</p>'}))
    # проверки
    learned = set(c['learned'])
    for t, p in HW:
        if t == 'quiz':
            for q in p['questions']: assert 0 <= q['correct'][0] < len(q['options']); assert len({o['text'] for o in q['options']}) == len(q['options'])
        if t == 'match': assert len({x['right'] for x in p['pairs']}) == len(p['pairs'])
        if t == 'order':
            for it in p['items']: assert ''.join(it['words']) == it['sentence']
        if t == 'gaps': assert len(re.findall(r'__[^_]+__', p['text'])) == len(G)
    for s, o in c['quiz']: assert set(o) <= learned
    texts = ' '.join(d['story'] + c['phr'] + c['readw'] + c['match'] + A + B + c['order'] + G + [q for q, _ in d['tf']] + [d['chant']])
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
               ('4 · Chant', '0,5', 'Скороговорка урока 1.', '"Read slowly… now fast!"', '"' + d['chant_old'].replace(' / ', ' ') + '"', 'Ученик читает сам: сначала медленно, потом быстро. Подсветки слов нет.'),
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
    s('Hear it', '1,5', f'Фонематический слух: есть ли звук {d["hear"][0]}.', f'"Listen. Do you hear {d["hear"][0]}?"', '"Yes!" / "No!"', f'{hearw}. Затем устно разделить на звуки 2–3 слова.')
    s('Write it', '1,5', 'Письмо новых букв по прописям.', f'"Look. Start at 1. Follow the arrows. Write {new[0]} — three times."', '(пишет, говорит звук)', 'Ученик пишет и одновременно произносит звук — так буква запоминается быстрее.')
    s('Copy', '1', 'Списать слова.', f'"Copy: {", ".join(d["copy"])}. Show me!"', '(показывает тетрадь)', '—')
    s('+ Copy more', '+2', 'Списать ещё 3 слова.', '"Copy and check."', ', '.join(d['copy_more']))
    s('Blending', '3', 'Слияние звуков в слово.', '"Tap the letters. Say the sounds. Blend. Read!"', f'"{d["blend"][0][0]}-{d["blend"][0][1]}… {d["blend"][0]}!"',
      'Приём «слияние» — см. «Приёмы» выше. ' + ('Это первое слияние в курсе: сначала покажите сами (I do), потом вместе. ' if n == 1 else 'Имена Sam, Dan — с большой буквы: звуки те же. ') + 'После последнего слова — «✔ Done →».')
    s('Word chain', '1,5', 'Цепочка: меняется одна буква.', '"One letter is new. Read!"', ' → '.join(d['chain']), 'Новая буква — розовая. Самый сильный приём на внимание к каждой букве.')
    s('+ Real or fake?', '+3', 'Чтение без угадывания.', '"Read it. Real or fake?"', f'"{[w for w, r in d["fake"] if not r][0].capitalize()} — fake!"', 'Выдуманные слова тоже читаются вслух.')
    s('Word building', '1,5', 'Собрать слово из букв-магнитов.', '"Make the word."', '-'.join(d['build'][0]), 'Ошибся — нажать на последнюю букву в слове.')
    s('Tricky words', '1', 'Новые слова-исключения.' if len(d['tricky']) > 1 else 'Новое слово-исключение.', '"This word is tricky. Remember it!"' if n == 1 else '"These words are tricky. Remember them!"',
      f'"{" · ".join(d["tricky"])}"', 'По-русски: «читается не по правилам, запоминаем целиком». I — всегда большая буква.' if n == 1 else 'По-русски: «читаются не по правилам, запоминаем целиком». the — «зэ», a — короткое «э».')
    s('Read', '0,5', 'Слова-исключения во фразе.', '"Read."', ' · '.join(d['read_tricky']))
    s('Dictation', '3', 'Письмо на слух.', '"Listen and write."', ' · '.join(d['dict']), 'Приём «звуки на пальцах»: ученик говорит слово, отгибает палец на каждый звук, пишет по звуку. Check — сверка.')
    s('+ Dictation', '+2', 'Фраза на слух.', '"Listen and write."', d['dict_plus'])
    s('Phrases', '0,5', 'Чтение фраз.', '"Read."', ' · '.join(d['phrases']))
    s('Decode', '1', 'Расшифровка: ' + ('ученик открывает значки и читает записку.' if n == 1 else 'старые буквы вписаны, новые открывает ученик.'), '"Tap the code. Read the message!"' if n == 1 else '"Tap the new code. Read the message!"',
      f'"{d["message"]}"', 'Слова-исключения стоят в сообщении целиком.')
    s('Story', '1,5', 'Чтение текста.', '"Read the note from Agent X."' if n == 1 else '"Read the story."', f'(читает {len(d["story"])} строки)' if len(d['story']) < 5 else f'(читает {len(d["story"])} строк)',
      'Записка написана от лица самого Агента X: в ней только I и пять букв урока.' if n == 1 else 'Перед чтением по-русски: ребята прочитали надпись и копают в яме — что они найдут?')
    s('True or false?', '0,5', 'Понимание.', '"True or false?"', '"True!" / "False!"')
    s('Chant', '0,5', f'Скороговорка урока {n}.', '"Read slowly… now fast!"', '"' + d['chant'].replace(' / ', ' ') + '"', 'Повторим в начале следующего урока.')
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
    ml = ', '.join({1: ['s_t', 't_p', 's_p', 'p_t'], 2: ['d_g', 'm_p', 'p_g', 'p_t']}[n])
    goal = {1: 'называет звуки s a t p i, сливает их в слова (sat, tap, pit), пишет их на слух, читает записку Агента X.',
            2: 'называет звуки n m d o g, читает слова из десяти пройденных букв, пишет их на слух, читает 5 строк истории.'}[n]
    PLAN = [
     ('embed', {'url': f'https://app.wowteach.ru/lessons/reading10/u{n}.html'}),
     ('text', {'html': '<div style="padding:16px 18px;background:#F2FAFE;border-radius:14px;border:2px solid #CFE6F4">'
       '<h3 style="margin:0 0 6px;color:#0A5C86">🔐 Как провести урок</h3>'
       '<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>. На экране ученика — только короткие инструкции по-английски: историю, задания и объяснения даёт учитель по этому плану.</p>'
       '<p style="margin:0 0 8px">Вверху справа выберите <b>30</b> или <b>40</b> минут — в режиме 40 появятся дополнительные экраны (розовые точки внизу). '
       '<b>⭐ Extra</b> — игры «If time», если осталось время: Code breaker, What\'s missing?, Find 5 words. Листать можно стрелками на клавиатуре.</p>'
       '<p style="margin:0">Ученику к уроку нужны <b>тетрадь и ручка</b> — напомните заранее. Звуки букв играют по нажатию; слова можно произносить самому.</p></div>'}),
     ('text', {'html': f'<h3>План урока · Lesson {n} · {T}</h3>'
       '<div style="background:#fff;border:1px solid #CFE6F4;border-radius:12px;padding:12px 16px;margin:10px 0">'
       f'<b>Пройдено:</b> {old}{" · I" if n == 2 else ""}. &nbsp; <b>Новое:</b> {new} · {tw}. &nbsp; '
       f'<b>Длительность:</b> 30 мин (40 — с экранами «+»). &nbsp; <b>История:</b> {d["plot"]} Сообщение: «{d["message"]}» &nbsp; <b>К концу урока ученик:</b> {goal} &nbsp; <b>Материалы:</b> тетрадь и ручка у ученика.</div>'
       + PRIEMY +
       f'<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th {th}>Этап</th><th {th}>Что делаем</th><th {th}>Teacher\'s language</th><th {th}>Student\'s language</th><th {th}>Примечания</th></tr>{rows}</table>'
       f'<p style="margin-top:10px"><b>If time (⭐ Extra):</b> Code breaker — слово символами, ввести на время · What\'s missing? — {ml} (у каждой строки картинка: она подсказывает, какое слово) · Find 5 words — сетка букв.</p>'}),
     ('text', {'html': f'<h3>Домашнее задание</h3><p>Материал <b>«Homework {n} · {T}»</b> в этом же юните. Три блока от простого к сложному: <b>буквы</b> (карточки, большая ↔ маленькая, звук → буква) → '
       f'<b>слова</b> (карточки, слово ↔ картинка, сортировка /{SND[C[n]["sort"][0]]}/ и /{SND[C[n]["sort"][2]]}/, собери слово, впиши букву, слова вслух) → '
       f'<b>фразы и текст</b> (фразы вслух, {"записка" if n == 1 else "история"} «верно / неверно», {"записка" if n == 1 else "история"} вслух, скороговорка вслух). В ДЗ много чтения вслух. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'}),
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
  on conflict (lesson_id, sort_order) do update set type = excluded.type, payload = excluded.payload;""")
MROOT = os.path.join(HERE, '../../../media/reading10')
miss = [u for u in used if not os.path.exists(os.path.join(MROOT, u))]
assert not miss, miss
sql = ("-- Reading Club 10+ · уроки 1 и 2: план (kind=lesson) и ДЗ (kind=homework). Черновики. Урок 3 не трогает.\n"
       "do $$\ndeclare v_unit uuid; v_plan uuid; v_hw uuid;\nbegin\n"
       "  select u.id into v_unit from classroom_units u join classroom_courses c on c.id = u.course_id where c.slug = 'reading10' and u.sort_order = 1;\n"
       "  if v_unit is null then raise exception 'нет юнита Module 1'; end if;\n" + '\n'.join(parts) + "\nend $$;\n")
open(os.path.join(HERE, 'sql', 'u1_u2.sql'), 'w').write(sql); print(len(sql), 'байт; картинок', len(used))
print(sorted(used))
