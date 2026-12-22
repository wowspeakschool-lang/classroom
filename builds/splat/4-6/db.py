"""Урок «Healthy Smile · 4–6» в библиотеке: курс holidays, юнит Healthy Smile, черновик → zalit_4-6.sql (идемпотентно)."""
import os,sys,json
D=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[D+'/../../newyear',D]
import plan_v2,plan_data
B='https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/';F=B+'lessons/splat/plans/splat_healthy_smile_4-6_v2';URL='https://app.wowteach.ru/lessons/splat/4-6.html'
P=plan_data.data();P['dl']=F
how=f'''<div style="padding:16px 18px;background:#eef3fb;border-radius:14px;border:2px solid #b9cdf0">
<h3 style="margin:0 0 6px;color:#2c4fa8">⭐ Как провести урок</h3>
<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>, а не весь экран.</p>
<p style="margin:0 0 8px">План урока — кнопка «План» вверху справа внутри урока (откроется отдельным окном) или ниже на этой странице. Скачать план: <a href="{F}.docx">Word</a> · <a href="{F}.pdf">PDF</a>.</p>
<p style="margin:0">Если удобнее отдельной вкладкой: <a href="{URL}">открыть урок</a>.</p>
</div>'''
bl=[('embed','shared',{'url':URL}),('text','teacher',{'html':how}),('text','teacher',{'html':plan_v2.render(P,B+'media/splat/plan/4-6/')}),
    ('text','teacher',{'html':'<h3>Домашнее задание</h3><p>Материал <b>«Healthy Smile Homework · 4–6»</b> в этом же разделе. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'})]
s='''do $z$ declare v_c uuid; v_u uuid; v_l uuid; begin
select id into strict v_c from classroom_courses where slug='holidays';
select id into v_u from classroom_units where course_id=v_c and title='Healthy Smile' order by created_at limit 1;
if v_u is null then insert into classroom_units(course_id,title,sort_order) values (v_c,'Healthy Smile',3) returning id into v_u; end if;
select id into v_l from classroom_lessons where unit_id=v_u and title='Healthy Smile · 4–6' order by created_at limit 1;
if v_l is null then insert into classroom_lessons(unit_id,title,sort_order,kind,is_published) values (v_u,'Healthy Smile · 4–6',0,'lesson',false) returning id into v_l; end if;
'''
for i,(t,a,p) in enumerate(bl):
    j=json.dumps(p,ensure_ascii=False);assert '$b$' not in j
    s+=f"insert into classroom_blocks(lesson_id,type,audience,payload,sort_order) values (v_l,'{t}','{a}',$b${j}$b$::jsonb,{i}) on conflict (lesson_id,sort_order) do update set type=excluded.type,audience=excluded.audience,payload=excluded.payload;\n"
open(D+'/zalit_4-6.sql','w').write(s+'end $z$;\n')
