-- Где большинство учеников ошибается одинаково: чаще всего это дефект задания, а не ребёнка
-- (неверный ключ, неразборчивый звук, картинка спорит с ключом). Проверять глазами и на слух.
with s as (select x.enrollment_id, x.answers, b.type, b.payload p, l.id lid, c.slug||' ю'||u.sort_order||' '||l.title||' б'||(b.sort_order+1) gde
 from classroom_submissions x join classroom_blocks b on b.id=x.block_id join classroom_lessons l on l.id=b.lesson_id
 join classroom_units u on u.id=l.unit_id join classroom_courses c on c.id=u.course_id
 where b.type in ('quiz','truefalse','match','hotspot','sort','exact_input','gaps')),
q as (select gde,lid,type,r.key::int i, count(distinct enrollment_id) n, count(distinct enrollment_id) filter (where r.value='false'::jsonb) neverno,
 mode() within group (order by answers->>r.key) filter (where r.value='false'::jsonb) chasto
 from s, jsonb_each(case when jsonb_typeof(answers->'__results')='object' then answers->'__results' else '{}' end) r group by 1,2,3,4)
select gde,type,i+1 punkt,n uchenikov,neverno,chasto,'https://app.wowteach.ru/?run='||lid||'&preview=1' ssylka
from q where n>=4 and neverno::numeric/n>=0.6 order by neverno::numeric/n desc, n desc;
