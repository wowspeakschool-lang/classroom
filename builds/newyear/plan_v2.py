"""Новое оформление плана урока (макет 19.12.2026, просьба Анны: «чтобы было читабельно,
слова учителя выделены, комментарии отдельным столбиком»).

Только инлайн-стили и разрешённые платформой теги — тот же HTML идёт и в базу
(блок «План урока»), и в кнопку 📋 внутри урока.

render(P) — P = dict(title, sub, goal_chips, goal_extra, dur, level, story, short,
                     rows=[...], vocab=[(label, chips)], bonus=[(name, text)], nav=[...])
row: ('n', 'Название', 'что делаем', ['слова учителя', ...], 'комментарий')
     или ('section', 'Заголовок раздела', 'подпись')
"""
import html as H

C_BLUE = '#2c4fa8'; C_LINE = '#e3e9f5'; C_GREEN = '#1a7a3a'; C_GREEN_BG = '#eaf7ee'
C_NOTE = '#6b6255'; C_NOTE_BG = '#fbf7ee'; C_RED = '#e8403b'


def chip(t, bg='#eef3fb', fg=C_BLUE):
    return (f'<span style="display:inline-block;background:{bg};color:{fg};border-radius:999px;'
            f'padding:2px 10px;margin:2px 4px 2px 0;font-size:13px;font-weight:600">{t}</span>')


def say(lines):
    return ''.join(f'<div style="background:{C_GREEN_BG};color:{C_GREEN};border-radius:10px;padding:4px 9px;'
                   f'margin:0 0 4px;font-style:italic">{l}</div>' for l in lines)


def tile(icon, label, body, w='24%'):
    return (f'<td style="width:{w};vertical-align:top;background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 12px">'
            f'<div style="font-size:12px;font-weight:700;color:#7a86a8;text-transform:uppercase;letter-spacing:.04em">{icon} {label}</div>'
            f'<div style="margin-top:4px">{body}</div></td>')


def render(P):
    o = []
    o.append(f'<h3 style="margin:0 0 2px;color:{C_BLUE};font-size:22px">📋 {P["title"]}</h3>')
    o.append(f'<div style="color:#7a86a8;margin:0 0 10px">{P["sub"]}</div>')
    # карточки «цель · время · уровень»
    o.append('<table style="width:100%;border-collapse:separate;border-spacing:8px 0;margin:0 -8px 10px"><tr>')
    o.append(tile('🎯', 'Цель', ''.join(chip(c) for c in P['goal_chips'])
                  + (f'<div style="font-size:13px;margin-top:4px">{P["goal_extra"]}</div>' if P.get('goal_extra') else ''), '52%'))
    o.append(tile('⏱', 'Длительность', f'<b style="font-size:18px">{P["dur"]}</b>', '16%'))
    o.append(tile('👥', 'Уровень', f'<b style="font-size:15px">{P["level"]}</b>', '16%'))
    o.append(tile('🧭', 'Экранов', f'<b style="font-size:18px">{P["screens"]}</b>', '16%'))
    o.append('</tr></table>')
    o.append(f'<div style="background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 14px;margin:0 0 10px">'
             f'<div style="font-size:12px;font-weight:700;color:#7a86a8;text-transform:uppercase;letter-spacing:.04em">📖 Сюжет</div>'
             f'<div style="margin-top:4px">{P["story"]}</div></div>')
    o.append(f'<div style="background:#fff6d8;border-left:5px solid #f2b705;border-radius:10px;padding:10px 14px;margin:0 0 14px">'
             f'<b>⏳ Не успеваете?</b> {P["short"]}</div>')
    # таблица
    th = 'padding:9px 10px;text-align:left;font-size:13px;font-weight:700'
    o.append('<table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.45">')
    o.append(f'<tr style="background:#2c6bed;color:#fff"><th style="{th};width:44px">№</th><th style="{th}">Что делаем</th>'
             f'<th style="{th};width:25%">🗣 Слова учителя</th><th style="{th};width:24%">💡 Комментарий</th></tr>')
    td = f'padding:9px 10px;border-bottom:1px solid {C_LINE};vertical-align:top'
    for r in P['rows']:
        if r[0] == 'section':
            o.append(f'<tr><td colspan="4" style="padding:10px 12px;background:#eef3fb;color:{C_BLUE};font-weight:700;'
                     f'border-bottom:1px solid {C_LINE}">{r[1]}<span style="font-weight:400;color:#5b6890"> — {r[2]}</span></td></tr>')
            continue
        n, name, what, lines, note = r
        o.append(f'<tr><td style="{td};font-weight:700;color:{C_RED};text-align:center">{n}</td>'
                 f'<td style="{td}"><b>{name}</b><br>{what}</td>'
                 f'<td style="{td}">{say(lines)}</td>'
                 f'<td style="{td};color:{C_NOTE};background:{C_NOTE_BG};font-size:13px">{note}</td></tr>')
    o.append('</table>')
    # лексика
    for label, chips in P['vocab']:
        o.append(f'<div style="background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 14px;margin:12px 0 0">'
                 f'<div style="font-size:12px;font-weight:700;color:#7a86a8;text-transform:uppercase;letter-spacing:.04em">{label}</div>'
                 f'<div style="margin-top:4px">{"".join(chip(c) for c in chips)}</div></div>')
    if P.get('bonus'):
        items = ''.join(f'<div style="margin:3px 0">🎁 <b>{a}</b> — {b}</div>' for a, b in P['bonus'])
        o.append(f'<div style="background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 14px;margin:12px 0 0">'
                 f'<div style="font-size:12px;font-weight:700;color:#7a86a8;text-transform:uppercase;letter-spacing:.04em">Бонусы — если осталось время</div>{items}</div>')
    if P.get('nav'):
        key = lambda k: f'<span style="display:inline-block;background:#1d2a50;color:#fff;border-radius:6px;padding:1px 8px;font-size:12px;font-weight:700">{k}</span>'
        items = ''.join(f'<div style="margin:3px 0">{key(k)} {t}</div>' for k, t in P['nav'])
        o.append(f'<div style="background:#fff;border:1px solid {C_LINE};border-radius:12px;padding:10px 14px;margin:12px 0 0">'
                 f'<div style="font-size:12px;font-weight:700;color:#7a86a8;text-transform:uppercase;letter-spacing:.04em">Кнопки</div>{items}</div>')
    return '\n'.join(o)
