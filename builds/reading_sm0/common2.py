# -*- coding: utf-8 -*-
"""Кирпичики курса «Reading 7–9 (SM0)», версия 2 (10.12.2026).

Решение Анны 10.12.2026 по скриншотам курса: заданий, где ребёнок ищет буквы
ГЛАЗАМИ («Где написано as?», «распредели слова по последней букве»,
«в каком слове есть буква t»), в курсе чтения быть не должно — они проверяют
зоркость, а не чтение. И нельзя опираться на ЗНАЧЕНИЕ слова: перевода в курсе
нет, картинок тоже («мы не вводим слова, ученик их не знает»).

Поэтому все задания сведены к связке «звучит → написано»:
  A. послушай слово → выбери, как оно пишется   (quiz)
  B. послушай слово → собери его из букв        (order)
  C. послушай слово → впиши пропущенную букву   (gaps, звук у каждой строки)
  D. послушай звук → разложи слова по звуку     (sort, запись звука у столбика)
  E. прочитай слова вслух                        (speaking)

Имена функций те же, что в common.py, — план уроков (uroki.py) не меняется.
"""
import re

GOLOS = 'en_US-amy'          # в SM0 новые пометки с ним же
MEDIA = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'

# Записи звуков букв голосом Анны — из блоков SM0 «Послушай звук и выбери букву».
ZVUKI = {
    's': MEDIA + 'sm0/s.mp3',
    'a': MEDIA + 'sm0/A.mp3',
    'k': MEDIA + 'uploads/1788808327805_rec_1788808327805.webm',
    'r': MEDIA + 'uploads/1788808314749_rec_1788808314748.webm',
    'd': MEDIA + 'uploads/1788806780166_rec_1788806780166.webm',
    'e': MEDIA + 'uploads/1788806756568_rec_1788806756568.webm',
    'h': MEDIA + 'uploads/1788892233889_rec_1788892233889.webm',
    'm': MEDIA + 'uploads/1788892242511_rec_1788892242510.webm',
    'l': MEDIA + 'uploads/1788892817464_rec_1788892817463.webm',
    'o': MEDIA + 'uploads/1788892826643_rec_1788892826643.webm',
    'g': MEDIA + 'uploads/1788893395504_rec_1788893395504.webm',
    'v': MEDIA + 'uploads/1788959232223_rec_1788959232222.webm',
    'x': MEDIA + 'uploads/1788959251613_rec_1788959251613.webm',
    'u': MEDIA + 'uploads/1788959485350_rec_1788959485350.webm',
    'b': MEDIA + 'uploads/1788959462924_rec_1788959462923.webm',
    'w': MEDIA + 'uploads/1788959469895_rec_1788959469894.webm',
    'y': MEDIA + 'uploads/1788982029524_rec_1788982029524.webm',
    'z': MEDIA + 'uploads/1788982098605_rec_1788982098605.webm',
    'q': MEDIA + 'uploads/1789064025431_rec_1789064025431.webm',
    'j': MEDIA + 'uploads/1789064017291_rec_1789064017290.webm',
    'sh': MEDIA + 'uploads/1789071480361_rec_1789071480361.webm',
    'ch': MEDIA + 'uploads/1789072087625_rec_1789072087625.webm',
    'ng': MEDIA + 'uploads/1789151346937_rec_1789151346937.webm',
    'ay': MEDIA + 'uploads/1789152279428_rec_1789152279428.webm',
    'ai': MEDIA + 'uploads/1789152661782_rec_1789152661781.webm',
}

SCHET = {'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0, 'алфавит': 0}


def _tts(slovo):
    return {'text': slovo + '.', 'voice': GOLOS}


# ─────────────── A. послушай слово → выбери, как оно пишется ───────────────
def slushay_vybery(zag, punkty):
    """punkty: [(верное слово, [три варианта])]"""
    SCHET['A'] += 1
    return 'quiz', {'title': zag, 'questions': [
        {'q': '', 'type': 'single', 'audio': '', 'audio_tts': _tts(w),
         'options': [{'text': o} for o in opts], 'correct': [opts.index(w)]}
        for w, opts in punkty]}


# ─────────────── B. послушай слово → собери его из букв ────────────────────
def slushay_soberi(zag, slova):
    SCHET['B'] += 1
    return 'order', {'title': zag, 'items': [
        {'words': list(w), 'sentence': ' '.join(list(w)),
         'audio': '', 'audio_tts': _tts(w)} for w in slova]}


# ─────────────── C. послушай слово → впиши пропущенную букву ───────────────
def vpishi_bukvu(zag, punkty):
    """punkty: [(слово, индекс буквы, которую прячем)]"""
    SCHET['C'] += 1
    stroki, zvuk = [], []
    for w, i in punkty:
        stroki.append(w[:i] + '__' + w[i] + '__' + w[i + 1:])
        zvuk.append(_tts(w))
    return 'gaps', {'title': zag, 'mode': 'drag',
                    'text': '\n'.join(stroki), 'line_audio_tts': zvuk}


# ─────────────── D. послушай звук → разложи слова по звуку ─────────────────
def zvuk_po_gruppam(zag, b1, s1, b2, s2):
    """b1, b2 — буква или буквосочетание столбика (должны быть в ZVUKI)."""
    SCHET['D'] += 1
    return 'sort', {
        'title': zag,
        'groups': [{'name': '🔊', 'audio': ZVUKI[b1]},
                   {'name': '🔊', 'audio': ZVUKI[b2]}],
        'cards': [{'text': w, 'group': 0} for w in s1]
                 + [{'text': w, 'group': 1} for w in s2]}


# ─────────────── E. прочитай вслух ─────────────────────────────────────────
def chitay(zag, slova):
    SCHET['E'] += 1
    return 'speaking', {
        'title': zag, 'needs_review': True,
        'html': '<p style="font-size:22px;letter-spacing:1px;text-align:center">'
                + '&nbsp; '.join(slova) + '</p>'}


def privet(html):
    return 'text', {'title': 'Привет! 👋', 'html': html}


def poka(html):
    return 'text', {'title': 'Молодец! 🌟', 'html': html}


# ═══════════ переходники: старые вызовы uroki.py → новые механики ══════════
ALFAVIT = re.compile(r'после|перед|последняя|алфавит|гласн|согласн|БОЛЬШИЕ')


def _chistyj(t):
    return re.sub(r'<[^>]+>', '', t).strip()


def _marker(nazvanie):
    """«на букву p» → p, «есть ar» → ar, «заканчивается на ck» → ck."""
    t = _chistyj(nazvanie).lower()
    m = re.search(r'(?:на букву|есть|заканчивается на|пишется)\s+([a-z]{1,2})\b', t)
    return m.group(1) if m else None


def sort2(zag, g1, s1, g2, s2):
    """Старое «распредели глазами» → звук у столбика, иначе «послушай и выбери»."""
    if ALFAVIT.search(_chistyj(zag) + ' ' + _chistyj(g1)):
        SCHET['алфавит'] += 1
        return 'sort', {'title': zag, 'groups': [{'name': g1}, {'name': g2}],
                        'cards': [{'text': w, 'group': 0} for w in s1]
                                 + [{'text': w, 'group': 1} for w in s2]}
    b1, b2 = _marker(g1), _marker(g2)
    if b1 in ZVUKI and b2 in ZVUKI:
        return zvuk_po_gruppam(
            'Послушай звук в столбике и перетащи туда слова, в которых он есть',
            b1, s1, b2, s2)
    # звука нет — делаем «послушай слово и выбери, как оно пишется»
    punkty = []
    for i, w in enumerate(s1[:2]):
        punkty.append((w, sorted({w, s2[i % len(s2)], s1[(i + 1) % len(s1)]})))
    for i, w in enumerate(s2[:1]):
        punkty.append((w, sorted({w, s1[i % len(s1)], s2[(i + 1) % len(s2)]})))
    punkty = [(w, o) for w, o in punkty if len(o) == 3]
    return slushay_vybery('Послушай слово и выбери, как оно пишется', punkty)


def quiz_read(zag, voprosy):
    """Старое «в каком слове есть буква…» → «послушай слово и выбери написание»."""
    if any(ALFAVIT.search(_chistyj(q)) for q, _, _ in voprosy):
        SCHET['алфавит'] += 1
        return 'quiz', {'title': zag, 'questions': [
            {'q': q, 'options': [{'text': t} for t in o], 'correct': [k]}
            for q, o, k in voprosy]}
    punkty = [(o[k], o) for _, o, k in voprosy if _slovo(o[k])]
    return slushay_vybery('Послушай слово и выбери, как оно пишется', punkty)


KOROTKIE_SLOVA = {'at', 'in', 'on', 'up', 'it', 'is', 'am', 'an', 'as', 'no', 'go', 'me'}


def _slovo(w):
    """Настоящее слово, а не буква и не буквосочетание: синтез их не произносит."""
    if w in KOROTKIE_SLOVA:
        return True
    return len(w) >= 3 and bool(set(w) & set('aeiouy'))


def tf(zag, utv):
    """Старое «верно/неверно про буквы» → «послушай слово и впиши букву»."""
    if any(ALFAVIT.search(_chistyj(t)) for t, _ in utv):
        SCHET['алфавит'] += 1
        return 'truefalse', {'title': zag, 'statements': [
            {'text': t, 'correct': v} for t, v in utv]}
    slova, vidno = [], set()
    for t, _ in utv:
        for w in re.findall(r'<b>([a-z]{2,})</b>', t):
            if w not in vidno and _slovo(w):
                vidno.add(w)
                slova.append(w)
    punkty = [(w, len(w) // 2) for w in slova[:3]]
    return vpishi_bukvu('Послушай слово и впиши пропущенную букву', punkty)


def order_slova(zag, punkty):
    """Русскую подсказку убираем — вместо неё звучит само слово."""
    slova = [w for w, _ in punkty]
    if any(len(w) > 4 and ' ' not in w and not w.isalpha() for w in slova):
        pass
    if all(re.fullmatch(r'[a-z]{4}', w) for w in slova) and 'алфавит' in zag.lower():
        SCHET['алфавит'] += 1
        return 'order', {'title': zag, 'items': [
            {'words': list(w), 'sentence': ' '.join(list(w)), 'prompt': p}
            for w, p in punkty]}
    return slushay_soberi('Послушай слово и собери его из букв 🔤', slova)


def match_pary(zag, pary):
    """Соединение написанного с написанным → «послушай и выбери написание».

    Берём ту сторону пары, где настоящие слова (в «слово ↔ буква» это левая).
    """
    storona = 1 if all(_slovo(b) for _, b in pary) else 0
    slova = [p[storona] for p in pary if _slovo(p[storona])]
    punkty = []
    for i, w in enumerate(slova[:3]):
        drugie = [x for j, x in enumerate(slova) if j != i][:2]
        varianty = sorted({w, *drugie})
        if len(varianty) == 3:
            punkty.append((w, varianty))
    return slushay_vybery('Послушай слово и выбери, как оно пишется', punkty)
