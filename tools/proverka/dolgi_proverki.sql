-- Непроверенные домашки по преподавателям: сколько ждёт, сколько старше 3 и 7 дней, самая ранняя.
-- Отпуск смотреть обязательно: тому, кто в отпуске, не пишем. Ученик мог сменить преподавателя - сверять с последними уроками.
with w as (select p.submitted_at, e.student_id, coalesce((select a.assigned_teacher_id from classroom_assignments a
  where a.lesson_id=p.lesson_id and a.target_type='student' and a.target_id=e.student_id and a.assigned_teacher_id is not null
  order by a.assigned_at desc limit 1), e.teacher_id) tid
 from classroom_progress p join classroom_enrollments e on e.id=p.enrollment_id where p.status='submitted')
select t.name, t.status::text, count(*) vsego, count(*) filter (where submitted_at<now()-interval '3 days') starshe3,
 count(*) filter (where submitted_at<now()-interval '7 days') starshe7, min(submitted_at)::date samaya_rannyaya,
 (select max(p.reviewed_at)::date from classroom_progress p where p.reviewed_by=t.user_id) proveryal,
 (select string_agg(v.start_date||' - '||v.end_date, '; ') from vacations v where v.teacher_id=t.id and v.status='approved'
   and v.deleted_at is null and v.end_date>=current_date and v.start_date<=current_date+7) otpusk
from w left join teachers t on t.id=w.tid group by t.id having count(*) filter (where submitted_at<now()-interval '7 days')>0
 or count(*) filter (where submitted_at<now()-interval '3 days')>=5 order by starshe7 desc, starshe3 desc;
