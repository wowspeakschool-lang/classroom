-- Пункт 291 (Анна, 29.12.2026: «1 видео с хомячком, задание 3 не подходит. Его просто убрать»):
-- SM3 юнит 8 ДЗ 2, ролик юнита 7 про хомяков. Копия урока - classroom_backup_sm3u8hw2_291_20261229.
do $$
declare n int; v uuid := 'e8e20c31-571c-4394-a478-9e7ea781a8a7';
begin
  select count(*) into n from classroom_blocks where id='20bb5cef-d081-476e-b8f8-5ee64d4e04c7' and lesson_id=v
    and sort_order=2 and type='video' and payload->>'url' like '%/sm3_u8_hw2_b2.mp4';
  if n<>1 then raise exception 'блок не тот'; end if;
  create table classroom_backup_sm3u8hw2_291_20261229 as select * from classroom_blocks where lesson_id=v;
  alter table classroom_backup_sm3u8hw2_291_20261229 enable row level security;
  delete from classroom_blocks where id='20bb5cef-d081-476e-b8f8-5ee64d4e04c7';
  update classroom_blocks set sort_order=sort_order+1000 where lesson_id=v and sort_order>2;
  update classroom_blocks set sort_order=sort_order-1001 where lesson_id=v and sort_order>1000;
  select count(*) into n from classroom_blocks where lesson_id=v and sort_order between 0 and 6;
  if n<>7 or (select count(*) from classroom_blocks where lesson_id=v)<>7 then raise exception 'нумерация: %', n; end if;
end $$;
