"""Уроки New Year 13+ (beginners, advanced) в базу черновиками: юнит «New Year» курса holidays,
kind='lesson': embed с уроком (shared), «как провести», план и домашка (teacher).
Запуск: python3 builds/newyear/13/db.py → builds/newyear/sql/17_newyear_13.sql"""
import os, re, json, importlib.util
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../..')
spec = importlib.util.spec_from_file_location('b2', H + '/build2.py'); b2 = importlib.util.module_from_spec(spec); spec.loader.exec_module(b2)


def inline(html):
    html = html.replace('<td class="pg">', '<td style="padding:8px 10px;border-bottom:1px solid #eee;font-weight:700;color:#e8403b;text-align:center;vertical-align:top">')
    html = html.replace('<td class="tl">', '<td style="padding:8px 10px;border-bottom:1px solid #eee;vertical-align:top;color:#1a7a3a;font-style:italic">')
    html = html.replace('<td>', '<td style="padding:8px 10px;border-bottom:1px solid #eee;vertical-align:top">')
    html = html.replace('<th>', '<th style="padding:8px 10px;text-align:left">')
    return html


def q(o): return '$blk$' + json.dumps(o, ensure_ascii=False) + '$blk$'


BOX = '<div style="background:#fff;border:1px solid #d9e3f5;border-radius:12px;padding:12px 16px;margin:10px 0">'
parts = []
for i, lvl in enumerate(['beginners', 'advanced']):
    adv = lvl == 'advanced'
    full = b2.plan(adv)
    meta = re.search(r'<div class="meta">(.*?)</div>', full, re.S).group(1)
    table = re.search(r'<table>(.*?)</table>', full, re.S).group(1)
    vocs = re.findall(r'<div class="voc"[^>]*>(.*?)</div>', full, re.S)
    url = f'https://app.wowteach.ru/lessons/newyear/13plus_{lvl}.html'
    how = ('<div style="padding:16px 18px;background:#eef3fb;border-radius:14px;border:2px solid #b9cdf0">\n'
           '<h3 style="margin:0 0 6px;color:#2c4fa8">❄️ Как провести урок</h3>\n'
           '<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>, а не весь экран.</p>\n'
           '<p style="margin:0 0 8px"><b>На первом экране выберите, сколько путешественников (1–4)</b> — столько будет паспортов, имена ученики впишут сразу после посадочного талона.</p>\n'
           '<p style="margin:0 0 8px"><b>Не успеваете?</b> Кнопка <b>Finish</b> внизу слева — после любого города сразу к концу истории (любимый город, открытка, сертификат). <b>Skip</b> внизу справа пропускает текущее задание.</p>\n'
           '<p style="margin:0 0 8px">План урока — кнопка 📋 внизу справа внутри урока (откроется отдельным окном) или ниже на этой странице.</p>\n'
           f'<p style="margin:0">Если удобнее отдельной вкладкой: <a href="{url}">открыть урок</a>. Нужен интернет: картинки, звук и музыка загружаются с сервера.</p></div>')
    plan = ('<h3>План урока</h3>\n' + BOX + meta + '</div>\n'
            '<table style="width:100%;border-collapse:collapse;font-size:14px">' + inline(table).replace('<tr><th', '<tr style="background:#2c6bed;color:#fff"><th', 1) + '</table>\n'
            + ''.join(BOX + v + '</div>\n' for v in vocs))
    hw = f'<h3>Домашнее задание</h3><p>Материал <b>«New Year Homework · 13+ · {lvl}»</b> в этом же юните. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'
    for x in (how, plan, hw):
        assert 'url(' not in x and 'classroom.wowteach.ru' not in x and 'class="' not in x
    title = f'New Year · 13+ {lvl}'
    parts.append(f"""
  if not exists (select 1 from classroom_lessons where unit_id = v_unit and title = '{title}') then
    insert into classroom_lessons (unit_id, title, summary, sort_order, is_published, kind)
    values (v_unit, '{title}', 'Урок-игра для 13+ ({lvl}): Around the World at Midnight — Новый год в семи городах мира', {i + 5}, false, 'lesson') returning id into v_lesson;
    insert into classroom_blocks (lesson_id, type, payload, sort_order, audience) values
      (v_lesson, 'embed', {q({'url': url})}::jsonb, 0, 'shared'),
      (v_lesson, 'text', {q({'html': how})}::jsonb, 1, 'teacher'),
      (v_lesson, 'text', {q({'html': plan})}::jsonb, 2, 'teacher'),
      (v_lesson, 'text', {q({'html': hw})}::jsonb, 3, 'teacher');
  end if;""")
sql = ("-- HOLIDAYS · New Year · 13+ beginners и advanced (черновики)\ndo $mig$\ndeclare v_unit uuid; v_lesson uuid;\nbegin\n"
       "  select u.id into v_unit from classroom_units u join classroom_courses c on c.id = u.course_id where c.slug = 'holidays' and u.title = 'New Year';\n"
       "  if v_unit is null then raise exception 'unit New Year not found'; end if;" + ''.join(parts) + "\nend $mig$;\n")
open(R + '/builds/newyear/sql/17_newyear_13.sql', 'w').write(sql)
print(len(sql))
