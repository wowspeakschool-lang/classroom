-- Чистка дублей курса «Reading 7–9 (SM0)» (16.12.2026).
--
-- Откуда взялись: в заливке стояло «insert … on conflict do nothing», а
-- уникальных индексов на classroom_units и classroom_lessons нет совсем
-- (только по id). Поэтому вторая заливка 10.12 (версия 2 заданий) не нашла
-- конфликта и создала второй комплект юнитов и уроков. Блоки легли в первый
-- комплект, второй остался пустым: 6 юнитов без уроков и 31 урок без блоков.
--
-- Удаляем только пустое и только то, чего никто не касался: без блоков,
-- без выдач, без замороженных копий и без прогресса. Копии — в двух таблицах.
do $mig$
declare
  v_course uuid;
  n_les int; n_uni int;
begin
  select id into v_course from classroom_courses where slug = 'reading-sm0';

  create table if not exists classroom_backup_reading_dubli_20261216_lessons as
  select l.* from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_course
     and not exists (select 1 from classroom_blocks b where b.lesson_id = l.id);

  create table if not exists classroom_backup_reading_dubli_20261216_units as
  select u.* from classroom_units u
   where u.course_id = v_course
     and not exists (select 1 from classroom_lessons l where l.unit_id = u.id);

  delete from classroom_lessons l
   using classroom_units u
   where u.id = l.unit_id
     and u.course_id = v_course
     and not exists (select 1 from classroom_blocks b where b.lesson_id = l.id)
     and not exists (select 1 from classroom_assignments a where a.lesson_id = l.id)
     and not exists (select 1 from classroom_lesson_snapshots s where s.lesson_id = l.id)
     and not exists (select 1 from classroom_progress p where p.lesson_id = l.id)
     and not exists (select 1 from lesson_marks m where m.lesson_id = l.id);
  get diagnostics n_les = row_count;

  delete from classroom_units u
   where u.course_id = v_course
     and not exists (select 1 from classroom_lessons l where l.unit_id = u.id);
  get diagnostics n_uni = row_count;

  raise notice 'удалено пустых уроков: %, пустых юнитов: %', n_les, n_uni;
end $mig$;
