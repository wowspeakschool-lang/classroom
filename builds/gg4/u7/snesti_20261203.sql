-- Снести тест GG4 Unit 7 из базы (решение Анны 03.12.2026: «снести»).
-- Залит он был по моей ошибке — Анна просила только показать html.
-- Всё, что удаляем, лежит копиями в classroom_backup_gg4_snos_20261203_*,
-- а собрать заново можно из builds/gg4/u7/build.py → u7_test.sql за минуту.
do $mig$
declare v_course uuid; v_unit uuid; v_lesson uuid;
begin
  select id into v_course from classroom_courses where slug = 'gg4';
  if v_course is null then raise notice 'курса gg4 нет — уже снесён'; return; end if;

  select u.id, l.id into v_unit, v_lesson
    from classroom_units u
    left join classroom_lessons l on l.unit_id = u.id
   where u.course_id = v_course
   limit 1;

  -- копии
  execute 'create table if not exists classroom_backup_gg4_snos_20261203_courses as
           select * from classroom_courses where id = $1' using v_course;
  execute 'create table if not exists classroom_backup_gg4_snos_20261203_units as
           select * from classroom_units where course_id = $1' using v_course;
  execute 'create table if not exists classroom_backup_gg4_snos_20261203_lessons as
           select * from classroom_lessons where unit_id in
             (select id from classroom_units where course_id = $1)' using v_course;
  execute 'create table if not exists classroom_backup_gg4_snos_20261203_blocks as
           select * from classroom_blocks where lesson_id in
             (select l.id from classroom_lessons l join classroom_units u on u.id = l.unit_id
               where u.course_id = $1)' using v_course;

  delete from classroom_blocks where lesson_id in
    (select l.id from classroom_lessons l join classroom_units u on u.id = l.unit_id
      where u.course_id = v_course);
  delete from classroom_lessons where unit_id in
    (select id from classroom_units where course_id = v_course);
  delete from classroom_units where course_id = v_course;
  delete from classroom_courses where id = v_course;

  -- вернуть прежний порядок курсов: Wow Dragon 1 и 2 — 7 и 8, Holidays — 9, Reading Club — 10
  update classroom_courses set sort_order = sort_order + 1000 where sort_order >= 8;
  update classroom_courses set sort_order = sort_order - 1001 where sort_order >= 1000;

  raise notice 'gg4 снесён; курсов осталось: %', (select count(*) from classroom_courses);
end $mig$;
