-- Reading 7–9 (SM0), юнит 2 ДЗ 3 «Алфавит», блок 7 — «Прочитай и реши: верно или неверно?».
-- Анна 18.12.2026: «Это выглядит ужасно, вообще надо убрать это».
-- Платформа в `truefalse` показывает текст утверждения КАК ЕСТЬ, без HTML,
-- поэтому <b>B</b> выводились сырыми тегами. Другого такого места в базе нет.
-- Блок удаляем, урок перенумеровываем (9 блоков → 8). Копий учеников у курса нет.
do $mig$
declare v_les uuid; n int;
begin
  select l.id into v_les
    from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'reading-sm0' and u.sort_order = 2 and l.title = 'Homework 3';

  create table if not exists classroom_backup_reading_tf_20261218 as
  select * from classroom_blocks where lesson_id = v_les;

  delete from classroom_blocks
   where lesson_id = v_les and type = 'truefalse' and payload::text like '%<b>%';
  get diagnostics n = row_count;

  update classroom_blocks set sort_order = sort_order + 1000 where lesson_id = v_les;
  with p as (select id, row_number() over (order by sort_order) - 1 as novyj
               from classroom_blocks where lesson_id = v_les)
  update classroom_blocks b set sort_order = p.novyj from p where p.id = b.id;

  raise notice 'удалено блоков: %, осталось: %', n,
    (select count(*) from classroom_blocks where lesson_id = v_les);
end $mig$;
