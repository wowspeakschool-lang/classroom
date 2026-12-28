"""Новое оформление плана урока New Year (19.12.2026, просьба Анны: читабельно, слова учителя
выделены, комментарии, ответы учеников, сокращение и группа — отдельными столбиками,
маленькая картинка экрана в каждой строке; касается всех новогодних уроков).

Только инлайн-стили и разрешённые платформой теги (img, table, div, span, b, i, h3) —
тот же HTML идёт и в базу (блок «План урока»), и в кнопку 📋 внутри урока.

render(P, thumb_base) — P = dict(title, sub, pron=[(слово, транскрипция)], goal_chips, goal_extra, dur, level, screens,
    story, short, rows, vocab=[(label, chips)], bonus=[(name, text)], nav=[(key, text)], hw)
строка: dict(n, name, what, say=[], ans=[], note='', cut='', group='', th='')
        или dict(section='Заголовок', sub='подпись')
"""

C_BLUE = '#2c4fa8'; C_LINE = '#e3e9f5'; C_GREEN = '#1a7a3a'; C_GREEN_BG = '#eaf7ee'
C_ANS = '#1f5fbf'; C_ANS_BG = '#e9f1ff'; C_NOTE = '#6b6255'; C_RED = '#e8403b'
CAP = 'font-size:12px;font-weight:700;color:#7a86a8;text-transform:uppercase;letter-spacing:.04em'


def chip(t, bg='#eef3fb', fg=C_BLUE):
    return (f'<span style="display:inline-block;background:{bg};color:{fg};border-radius:999px;'
            f'padding:2px 10px;margin:2px 4px 2px 0;font-size:13px;font-weight:600">{t}</span>')


def bubbles(lines, fg, bg):
    return ''.join(f'<div style="background:{bg};color:{fg};border-radius:10px;padding:4px 8px;'
                   f'margin:0 0 4px;font-style:italic">{l}</div>' for l in lines)


def tile(icon, label, body, w):
    return (f'<td style="width:{w};vertical-align:top;background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 12px">'
            f'<div style="{CAP}">{icon} {label}</div><div style="margin-top:4px">{body}</div></td>')


def box(label, body):
    return (f'<div style="background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 14px;margin:12px 0 0">'
            f'<div style="{CAP}">{label}</div><div style="margin-top:4px">{body}</div></div>')


def render(P, thumb_base):
    o = [f'<h3 style="margin:0 0 2px;color:{C_BLUE};font-size:22px">📋 {P["title"]}</h3>',
         (f'<!--dl--><div style="margin:6px 0 8px">'
          f'<a href="{P["dl"]}.docx" download style="display:inline-block;margin:0 8px 6px 0;padding:7px 14px;border-radius:10px;background:#2c6bed;color:#fff;text-decoration:none;font-weight:700;font-size:14px">⬇ Скачать план (Word)</a>'
          f'<a href="{P["dl"]}.pdf" download style="display:inline-block;margin:0 8px 6px 0;padding:7px 14px;border-radius:10px;background:#e8403b;color:#fff;text-decoration:none;font-weight:700;font-size:14px">⬇ Скачать план (PDF)</a>'
          f'</div><!--/dl-->') if P.get('dl') else '',
         f'<div style="color:#7a86a8;margin:0 0 10px">{P["sub"]}</div>',
         '<table style="width:100%;border-collapse:separate;border-spacing:8px 0;margin:0 -8px 10px"><tr>',
         tile('🎯', 'Цель', ''.join(chip(c) for c in P['goal_chips'])
              + (f'<div style="font-size:13px;margin-top:4px">{P["goal_extra"]}</div>' if P.get('goal_extra') else ''), '52%'),
         tile('⏱', 'Длительность', f'<b style="font-size:18px">{P["dur"]}</b>', '16%'),
         tile('👥', 'Уровень', f'<b style="font-size:15px">{P["level"]}</b>', '16%'),
         tile('🧭', 'Экранов', f'<b style="font-size:18px">{P["screens"]}</b>', '16%'),
         '</tr></table>',
         f'<div style="background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 14px;margin:0 0 10px">'
         f'<div style="{CAP}">📖 Сюжет</div><div style="margin-top:4px">{P["story"]}</div></div>',
         f'<div style="background:#fff6d8;border-left:5px solid #f2b705;border-radius:10px;padding:10px 14px;margin:0 0 14px">'
         f'<b>⏳ Не успеваете?</b> {P["short"]}</div>']
    if P.get('pron'):
        cells = ''.join(f'<span style="display:inline-block;min-width:31%;margin:2px 1% 2px 0;white-space:nowrap"><b>{w}</b> '
                        f'<span style="color:#5b6890;font-family:\'Segoe UI\',\'Lucida Sans Unicode\',Arial,sans-serif">{ip}</span></span>' for w, ip in P['pron'])
        o.append(f'<div style="background:#fff;border:1px solid {C_LINE};border-left:5px solid #8a6cff;border-radius:10px;padding:10px 14px;margin:0 0 14px">'
                 f'<div style="{CAP}">🔊 Проверьте произношение</div><div style="margin-top:4px">{cells}</div></div>')
    th = 'padding:8px 8px;text-align:left;font-size:12px;font-weight:700;vertical-align:bottom'
    cols = [('№', '34px'), ('Что делаем', '24%'), ('🗣 Слова учителя', '15%'), ('💬 Suggested answers', '15%'),
            ('💡 Комментарий', '14%'), ('⏳ Если мало времени', '12%'), ('👥 В группе', '12%')]
    o.append('<table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.4">')
    o.append('<tr style="background:#2c6bed;color:#fff">' + ''.join(f'<th style="{th};width:{w}">{t}</th>' for t, w in cols) + '</tr>')
    td = f'padding:8px 8px;border-bottom:1px solid {C_LINE};vertical-align:top'
    for r in P['rows']:
        if 'section' in r:
            o.append(f'<tr><td colspan="7" style="padding:10px 12px;background:#eef3fb;color:{C_BLUE};font-weight:700;'
                     f'border-bottom:1px solid {C_LINE}">{r["section"]}'
                     + (f'<span style="font-weight:400;color:#5b6890"> — {r["sub"]}</span>' if r.get('sub') else '') + '</td></tr>')
            continue
        img = (f'<img src="{thumb_base}{r["th"]}.webp" alt="" width="180" style="width:100%;max-width:180px;height:auto;'
               f'border-radius:8px;display:block;margin:0 0 6px;border:1px solid {C_LINE}">') if r.get('th') else ''
        small = lambda t, bg: f'<td style="{td};color:{C_NOTE};background:{bg};font-size:12.5px">{t or ""}</td>'
        o.append(f'<tr><td style="{td};font-weight:700;color:{C_RED};text-align:center">{r.get("n", "")}</td>'
                 f'<td style="{td}">{img}<b>{r["name"]}</b><br>{r["what"]}</td>'
                 f'<td style="{td}">{bubbles(r.get("say", []), C_GREEN, C_GREEN_BG)}</td>'
                 f'<td style="{td}">{bubbles(r.get("ans", []), C_ANS, C_ANS_BG)}</td>'
                 + small(r.get('note'), '#fbf7ee') + small(r.get('cut'), '#fff6e0') + small(r.get('group'), '#f3f0fb') + '</tr>')
    o.append('</table>')
    for label, chips in P['vocab']:
        o.append(box(label, ''.join(chip(c) for c in chips)))
    if P.get('bonus'):
        o.append(box('Бонусы — если осталось время', ''.join(f'<div style="margin:3px 0">🎁 <b>{a}</b> — {b}</div>' for a, b in P['bonus'])))
    if P.get('nav'):
        key = lambda k: f'<span style="display:inline-block;background:#1d2a50;color:#fff;border-radius:6px;padding:1px 8px;font-size:12px;font-weight:700">{k}</span>'
        o.append(box('Кнопки', ''.join(f'<div style="margin:3px 0">{key(k)} {t}</div>' for k, t in P['nav'])))
    if P.get('hw'):
        o.append(f'<div style="background:#eaf7ee;border-left:5px solid #2fa35a;border-radius:10px;padding:10px 14px;margin:12px 0 0">'
                 f'<b>🏠 Домашнее задание.</b> {P["hw"]}</div>')
    return '\n'.join(o)


STORAGE = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/newyear/plan/'


PLANS = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/lessons/newyear/plans/'
DL_VER = '_v3'
DL_VER_LESSON = {'4-6': '_v4', '7-9_beginners': '_v5', '7-9_advanced': '_v4', '10-12_beginners': '_v4', '10-12_advanced': '_v4'}   # 21.12: «Окошки» без snow — план перевыпущен


def with_dl(P, lesson):
    P = dict(P); P['dl'] = PLANS + 'newyear_' + lesson + DL_VER_LESSON.get(lesson, DL_VER)
    return P


def page(P, lesson):
    """Целая страница для кнопки 📋 внутри урока (открывается отдельным окном)."""
    P = with_dl(P, lesson)
    return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>План урока — {P["title"]}</title></head>'
            '<body style="margin:0;background:#f6f8fc;color:#1d2a50;font:15px/1.5 \'Segoe UI\',Arial,sans-serif">'
            '<div style="max-width:1240px;margin:0 auto;padding:20px 16px">' + render(P, STORAGE + lesson + '/') + '</div></body></html>')


def fragment(P, lesson):
    """Тот же план для блока «План урока» на платформе."""
    return render(with_dl(P, lesson), STORAGE + lesson + '/')
