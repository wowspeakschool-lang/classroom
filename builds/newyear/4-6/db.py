"""Урок New Year 4–6 в базу черновиком: юнит «New Year» курса holidays, план урока
(kind='lesson'): embed с уроком (shared), «как провести» и план (teacher).
Запуск: python3 builds/newyear/4-6/db.py → builds/newyear/sql/00_newyear_4_6.sql"""
import os, re, json, importlib.util
H = os.path.dirname(__file__); R = os.path.abspath(H + '/../../..')
src = open(H + '/build.py').read()
rows = re.findall(r"row\((\d+), ('(?:[^'\\]|\\.)*'(?:\s*\+\s*[GD])?),\s*\n?\s*('(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\")\)", src)
G = ' После игры загорается кнопка Next — нажмите её: откроется комната дракона, под ёлкой появится новый подарок. Ещё раз Next — дальше.'
D = ' Кружочки вверху показывают раунды.'
URL = 'https://app.wowteach.ru/lessons/newyear/4-6.html'
ST = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/lessons/newyear/plans/'
tr = []
for i, (pg, task, tl) in enumerate(rows):
    task = eval(task, {'G': G, 'D': D}); tl = eval(tl)
    bg = '#f6f9ff' if i % 2 else '#fff'
    tr.append(f'<tr style="background:{bg}"><td style="padding:8px 10px;border-bottom:1px solid #eee;font-weight:700;color:#e8403b;text-align:center;vertical-align:top">{pg}</td>'
              f'<td style="padding:8px 10px;border-bottom:1px solid #eee;vertical-align:top">{task}</td>'
              f'<td style="padding:8px 10px;border-bottom:1px solid #eee;vertical-align:top;color:#1a7a3a;font-style:italic">{tl}</td></tr>')
assert len(tr) == 17, len(tr)
how = ('<div style="padding:16px 18px;background:#eef3fb;border-radius:14px;border:2px solid #b9cdf0">\n'
       '<h3 style="margin:0 0 6px;color:#2c4fa8">⭐ Как провести урок</h3>\n'
       '<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>, а не весь экран.</p>\n'
       '<p style="margin:0 0 8px">План урока — кнопка 📋 вверху справа внутри урока (откроется отдельным окном) или ниже на этой странице. '
       f'Скачать план: <a href="{ST}newyear_4-6_v2.docx">Word</a> · <a href="{ST}newyear_4-6_v2.pdf">PDF</a>.</p>\n'
       f'<p style="margin:0">Если удобнее отдельной вкладкой: <a href="{URL}">открыть урок</a>. Нужен интернет: картинки, звук и музыка загружаются с сервера.</p></div>')
plan = ('<h3>План урока</h3>\n'
        '<div style="background:#fff;border:1px solid #d9e3f5;border-radius:12px;padding:12px 16px;margin:10px 0"><b>Цель:</b> ввести 6 слов (star, snowman, present, Santa, elf, carrot), повторить эмоции и цвета. &nbsp; '
        '<b>Длительность:</b> 25–35 мин. &nbsp; <b>Уровень:</b> 4–6, нулевой — ученик не читает, на экране слов-инструкций нет, всё говорит учитель. &nbsp; '
        '<b>Мотивация:</b> найти звёздочку для ёлки дракона, собрать три подарка, в конце — сертификат со своим снеговиком.</div>\n'
        '<table style="width:100%;border-collapse:collapse;font-size:14px"><tr style="background:#2c6bed;color:#fff">'
        '<th style="padding:8px 10px;text-align:left">Стр.</th><th style="padding:8px 10px;text-align:left">Задание и инструкция</th><th style="padding:8px 10px;text-align:left">Teacher\'s language</th></tr>\n'
        + '\n'.join(tr) + '</table>\n'
        '<div style="background:#fff;border:1px solid #d9e3f5;border-radius:12px;padding:12px 16px;margin:10px 0"><b>🗂️ Лексика урока:</b> star, snowman, present, Santa, elf, carrot • happy, sad, angry • scarf, hat • colours: red, blue, green, pink, purple • "Happy New Year!", "Ho-ho-ho!", "Find the…!", "Catch the…!"</div>')
assert 'url(' not in how + plan and 'classroom.wowteach.ru' not in how + plan
def q(o): return '$blk$' + json.dumps(o, ensure_ascii=False) + '$blk$'
sql = f"""-- HOLIDAYS · New Year · 4–6 (черновик)
do $mig$
declare v_course uuid; v_unit uuid; v_lesson uuid;
begin
  select id into v_course from classroom_courses where slug = 'holidays';
  if v_course is null then raise exception 'course holidays not found'; end if;
  select id into v_unit from classroom_units where course_id = v_course and title = 'New Year' limit 1;
  if v_unit is null then
    insert into classroom_units (course_id, title, sort_order) values (v_course, 'New Year', 2) returning id into v_unit;
  end if;
  select id into v_lesson from classroom_lessons where unit_id = v_unit and title = 'New Year · 4–6' limit 1;
  if v_lesson is not null then raise exception 'lesson already exists'; end if;
  insert into classroom_lessons (unit_id, title, summary, sort_order, is_published, kind)
  values (v_unit, 'New Year · 4–6', 'Урок-игра для 4–6 лет: звёздочка для ёлки дракона', 0, false, 'lesson') returning id into v_lesson;
  insert into classroom_blocks (lesson_id, type, payload, sort_order, audience) values
    (v_lesson, 'embed', {q({'url': URL})}::jsonb, 0, 'shared'),
    (v_lesson, 'text', {q({'html': how})}::jsonb, 1, 'teacher'),
    (v_lesson, 'text', {q({'html': plan})}::jsonb, 2, 'teacher');
end $mig$;
"""
open(R + '/builds/newyear/sql/00_newyear_4_6.sql', 'w').write(sql)
print(len(sql))
