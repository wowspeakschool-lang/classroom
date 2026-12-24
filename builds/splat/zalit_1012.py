"""Уроки Splat 10–12 черновиками (is_published=false) и обновлённые планы 7–9 → zalit_1012.sql"""
import json, os, sys, importlib.util
D = os.path.dirname(os.path.abspath(__file__)); S = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
sys.path.insert(0, D + '/../newyear'); import plan_v2
def plan(d):
    s = importlib.util.spec_from_file_location('pd_' + d.replace('-', '_'), f'{D}/{d}/plan_data.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.data()
def lesson(age, lv, d, v):
    N = f'splat_healthy_smile_{age}_{lv}_{v}'; F = S + 'site/lessons/splat/plans/' + N; URL = f'https://app.wowteach.ru/lessons/splat/{age}_{lv}.html'; P = plan(d); P['dl'] = F
    ch = 'один ученик или команда, читает или не читает' if d == '7-9b' else 'один ученик или команда'
    how = f'''<div style="padding:16px 18px;background:#eef3fb;border-radius:14px;border:2px solid #b9cdf0">
<h3 style="margin:0 0 6px;color:#2c4fa8">⭐ Как провести урок</h3>
<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b> и включите «Совместно использовать звук».</p>
<p style="margin:0 0 8px">Первым откроется экран преподавателя: выберите, {ch}, и нажмите «Начать урок». План есть там же и ниже на этой странице. Скачать план: <a href="{F}.docx">Word</a> · <a href="{F}.pdf">PDF</a>.</p>
<p style="margin:0">Если удобнее отдельной вкладкой: <a href="{URL}">открыть урок</a>.</p>
</div>'''
    for e in ('docx', 'pdf'): assert os.path.exists(f'{D}/../../lessons/splat/plans/{N}.{e}')
    return [('embed', {'url': URL}, 'shared'), ('text', {'html': how}, 'teacher'), ('text', {'html': plan_v2.render(P, S + f'site/media/splat/plan/{d}/')}, 'teacher')]
s = """do $z$ declare v_u uuid; v_l uuid; begin
select u.id into strict v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='Healthy Smile';
"""
for title, so, bl in (('Healthy Smile · 7–9 beginners', 1, lesson('7-9', 'beginners', '7-9b', 'v3')), ('Healthy Smile · 7–9 advanced', 2, lesson('7-9', 'advanced', '7-9a', 'v4')),
                      ('Healthy Smile · 10–12 beginners', 3, lesson('10-12', 'beginners', '10-12b', 'v2')), ('Healthy Smile · 10–12 advanced', 4, lesson('10-12', 'advanced', '10-12a', 'v3'))):
    s += f"v_l:=null; select id into v_l from classroom_lessons where unit_id=v_u and title='{title}' order by created_at limit 1;\nif v_l is null then insert into classroom_lessons(unit_id,title,sort_order,kind,is_published) values (v_u,'{title}',{so},'lesson',false) returning id into v_l; end if;\n"
    for i, (t, p, a) in enumerate(bl):
        j = json.dumps(p, ensure_ascii=False); assert '$b$' not in j and 'classroom.wowteach.ru' not in j and 'url(' not in j, title
        s += f"insert into classroom_blocks(lesson_id,type,payload,sort_order,audience) values (v_l,'{t}',$b${j}$b$::jsonb,{i},'{a}') on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload,audience=excluded.audience;\n"
open(D + '/zalit_1012.sql', 'w').write(s + 'end $z$;\n'); print(len(s.encode()))
