# -*- coding: utf-8 -*-
"""Кирпичики домашек Go Getter 4 по рабочей тетради.
Отличия от GG3: инструкции по-английски (решение Анны 03.12.2026, «254»), в юните восемь
разделов и восемь домашек. Перевод на карточках, подсказки в диктанте и таблички - по-русски."""
import json, re, sys
B = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
M = B + 'site/media/'
GOLOS, AMY = 'en_GB-alba', 'en_US-amy'
PRIVET = ['hello_wave_boy', 'hello_girl_laptop', 'hello_highfive', 'hello_two_friends']
POKA = ['bye_star', 'bye_trophy', 'bye_medal', 'bye_thumb', 'bye_popper', 'bye_certificate']

def trek(n): return B + f'gg4/WB/GG%20L4%20WkBk%20A{n:02d}.mp3'
def tts(t, v=GOLOS): return {'text': t if t[-1:] in '.?!' else t + '.', 'voice': v}
def im(put): return M + put + '.webp'
def _p(**k): return {a: b for a, b in k.items() if b is not None}
def _kart(k, n, h): return f'<p><img src="{M}shared/gg/{k[n % len(k)]}.webp" alt="" style="height:200px"></p>' + h
def privet(n, zag, t): return 'text', {'html': _kart(PRIVET, n, f'<h2>{zag}</h2><p>{t}</p>')}
def poka(n, t): return 'text', {'html': _kart(POKA, n, f'<p>{t} 👋</p>')}
def tekst(html, audio=None): return 'text', _p(html=html, audio=audio)
def kartochki(title, slova):
    """slova: (слово, перевод, картинка[, голос])"""
    return 'flashcards', {'title': title, 'cards': [
        {'text': s[0], 'translation': s[1], 'image': im(s[2]), 'audio': '', 'audio_tts': tts(s[0], *s[3:])} for s in slova]}
def kviz(title, qs, material=None, audio=None, skill=None):
    """qs: (вопрос, [варианты], верный[, слово на синтез]); вариант 'img:путь' - картинка"""
    out = []
    for q in qs:
        d = {'q': q[0], 'type': 'single', 'correct': [q[2]],
             'options': [{'text': '', 'image': im(o[4:])} if o.startswith('img:') else {'text': o} for o in q[1]]}
        if len(q) > 3: d.update(audio='', audio_tts=tts(q[3]))
        out.append(d)
    return 'quiz', _p(title=title, material=material, audio=audio, skill=skill, questions=out)
def verno(title, st, audio=None, material=None, skill=None):
    return 'truefalse', _p(title=title, audio=audio, material=material, skill=skill, statements=[{'text': t, 'correct': k} for t, k in st])
def pary(title, p, audio=None):
    """p: (левое, правое); левое 'img:путь' - картинка, 'tts:слово' - звук, правое (ключ, путь) - картинка"""
    out = []
    for l, r in p:
        d = {'left': l, 'right': r}
        if l.startswith('img:'): d.update(left='', left_image=im(l[4:]))
        if l.startswith('tts:'): d.update(left='🔊', left_audio='', left_audio_tts=tts(l[4:]))
        if isinstance(r, tuple): d.update(right=r[0], right_image=im(r[1]))
        out.append(d)
    return 'match', _p(title=title, audio=audio, pairs=out)
def propuski(title, text, mode='type', choices=None, material=None, image=None, line_image=None, audio=None):
    return 'gaps', _p(title=title, mode=mode, text=text, choices=choices, material=material, audio=audio,
                      image=image and im(image), line_image=line_image and [im(x) for x in line_image])
def gruppy(title, g, material=None):
    return 'sort', _p(title=title, material=material, groups=[{'name': n, 'items': [{'text': t} for t in it]} for n, it in g])
def sostav(title, items, material=None):
    """items: (подпись, 'фишка|фишка|фишка')"""
    return 'order', _p(title=title, material=material, items=[_p(words=s.split('|'), sentence=s.replace('|', ' '), prompt=p or None) for p, s in items])
def bukvy(title, items):
    """items: (русская подсказка, слово, картинка)"""
    return 'order', {'title': title, 'items': [{'words': list(w), 'sentence': w, 'prompt': p, 'image': im(i)} for p, w, i in items]}
def dialog(title, stroki, komiks=None):
    return 'sequence', _p(title=title, items=[{'text': s} for s in stroki],
        material=komiks and f'<p><img src="{im(komiks)}" alt="" style="width:470px;max-width:100%"></p>')
def vpisat(title, items):
    """items: dict(prompt, accept, image, tts)"""
    out = []
    for i in items:
        d = {'prompt': i.get('ru', ''), 'accept': i['ok']}
        if 'im' in i: d['image'] = im(i['im'])
        if 'tts' in i: d.update(audio='', audio_tts=tts(i['tts']))
        out.append(d)
    return 'exact_input', {'title': title, 'items': out}
def govorenie(title, html, obrazec):
    return 'speaking', {'title': 'SPEAKING 🎤 ' + title, 'needs_review': True, 'html': html, 'sample': '', 'sample_tts': tts(obrazec)}
def pismo(title, html, zag, primer):
    ab = ''.join(f'<p style="margin:0 0 6px">{x}</p>' for x in primer)
    return 'task', {'title': 'WRITING ✍️ ' + title, 'needs_review': True, 'html': html +
        '<div style="background:#F7F5F2;border-left:4px solid #2F6FB8;border-radius:8px;padding:10px 14px;margin:12px 0">'
        f'<p style="margin:0 0 6px"><b>{zag}</b></p>{ab}</div>'}

# ── таблички: те же кирпичики, что в SM3 и GG3 (v3) ──
_s = open('builds/sm3/tablichki/tablichki.py', encoding='utf8').read()
_n = {}; exec(_s[:_s.index('# ═══ Юнит 0')], _n)
S1, S2 = ('#1F4E7A', '#F2F7FC'), ('#B4530F', '#FFF6EF')
ST = _n['SIN_T']
def tablichka(zag, *telo): 
    t = re.sub(r'<b>-(\w+)</b>', r'<b style="white-space:nowrap">-\1</b>', ''.join(telo))
    return _n['kartochka']('#2F6FB8', zag, t)
vved, tabl, oshibka, net_da = _n['vved'], _n['tabl'], _n['oshibka'], _n['net_da']
def sr(a, b, r): return _n['sravnenie']((a,) + S1, (b,) + S2, r)
def pr1(e, r): return _n['primer'](e, r, ST)
def pr2(e, r): return _n['primer'](e, r, _n['ORA_T'])
def fr(*l): return _n['stroki_fraz'](list(l), ST)
def z(t): return f'<p style="margin:14px 0 4px;font-weight:700;color:{ST}">{t}</p>'
def sov(zag, *l): return _n['podskazka'](_n['SIN'], _n['SIN_F'], '💡', zag, '<br>'.join(l))
def mk(*w): return z('Слова-подсказки') + _n['chipy'](list(w), _n['SIN_CH'], ST)

# ── тесты ──
def S(skill, blok):
    """раздел трекера: grammar vocabulary speaking listening reading writing"""
    blok[1]['skill'] = skill; return blok
def test_privet(n, zag, t): return privet(n, zag, t)
def test_poka(n): return 'text', {'html': _kart(POKA, n, '<p>You’ve finished the test! Press «Сдать» — your teacher will check your work.</p>')}
def diktant(items):
    """items: (русское слово, [ответы], картинка); звука нет, буквы не прячем"""
    return S('writing', vpisat('DICTATION ✍️ Look at the picture and write the word in English.', [dict(ru=r, ok=o, im=i) for r, o, i in items]))
def test_govorenie(title, html):
    return 'speaking', {'title': 'SPEAKING 🎤 ' + title, 'needs_review': True, 'skill': 'speaking', 'html': html}
def test_pismo(title, html):
    return 'task', {'title': 'WRITING ✍️ ' + title, 'needs_review': True, 'skill': 'writing', 'html': html}
def chitay(title, t): return f'<h3>{title}</h3>' + ''.join(f'<p>{x}</p>' for x in t)
def sohranit(m):
    import json, os
    n = m['N']; d = f'builds/gg4/wb/u{n}/'
    json.dump({'uroki': m['UROKI'], 'test': m.get('TEST'), 'kartinki': m.get('KARTINKI', []), 'listening': m.get('LISTENING')}, open(d + f'u{n}.json', 'w'), ensure_ascii=False, indent=1)
    print({a: len(b) for a, b in m['UROKI']}, 'тест', len(m.get('TEST') or []), 'картинок', len(m.get('KARTINKI', [])))
