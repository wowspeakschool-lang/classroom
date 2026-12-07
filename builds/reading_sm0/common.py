# -*- coding: utf-8 -*-
"""Кирпичики для курса «Reading 7–9 (SM0)» — добор заданий на чтение.

Все добранные задания читаются ГЛАЗАМИ: ни звука, ни картинок им не нужно,
поэтому «Озвучить пачкой» для курса не понадобится. Звук есть только в
заданиях, скопированных из SM0 (там он уже записан).
"""

def sort2(zag, g1, s1, g2, s2):
    """Распредели написанные слова по двум группам."""
    return 'sort', {
        'title': zag,
        'groups': [{'name': g1}, {'name': g2}],
        'cards': [{'text': w, 'group': 0} for w in s1]
                 + [{'text': w, 'group': 1} for w in s2]}


def quiz_read(zag, voprosy):
    """voprosy: [(вопрос, [варианты], номер верного)]"""
    return 'quiz', {
        'title': zag,
        'questions': [{'q': q, 'options': [{'text': t} for t in o], 'correct': [k]}
                      for q, o, k in voprosy]}


def tf(zag, utv):
    """utv: [(утверждение, True/False)]"""
    return 'truefalse', {
        'title': zag,
        'statements': [{'text': t, 'correct': v} for t, v in utv]}


def order_slova(zag, punkty):
    """punkty: [(слово, подсказка по-русски)] — ребёнок собирает слово из букв."""
    return 'order', {
        'title': zag,
        'items': [{'words': list(w), 'sentence': ' '.join(list(w)), 'prompt': p}
                  for w, p in punkty]}


def match_pary(zag, pary):
    """pary: [(слева, справа)] — соединяем написанное с написанным."""
    return 'match', {'title': zag,
                     'pairs': [{'left': a, 'right': b} for a, b in pary]}


def chitay(zag, slova):
    """Прочитай вслух: слова через пробел, запись проверяет преподаватель."""
    return 'speaking', {
        'title': zag, 'needs_review': True,
        'html': '<p style="font-size:22px;letter-spacing:1px;text-align:center">'
                + '&nbsp; '.join(slova) + '</p>'}


def privet(html):
    return 'text', {'title': 'Привет! 👋', 'html': html}


def poka(html):
    return 'text', {'title': 'Молодец! 🌟', 'html': html}
