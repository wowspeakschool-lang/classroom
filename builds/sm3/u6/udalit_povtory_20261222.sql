-- SM3 Unit 6: два экрана повторяют задание («99 да», 22.12.2026). ДЗ 2 блок 7 - картинка с собачками, ДЗ 8 блок 4 - образец рассказа.
create table if not exists classroom_backup_sm3_u6_povtory_20261222 as
select * from classroom_blocks where lesson_id in ('cf4b0d3f-5a4c-4f62-af3a-85dbda0ef4dd','118fc01c-b291-4e9f-a0db-1c3771a1f2cb');
alter table classroom_backup_sm3_u6_povtory_20261222 enable row level security;
delete from classroom_blocks where type='text' and
 ((id='9dba422d-fb7e-4919-955a-14ba0e1b431e' and lesson_id='cf4b0d3f-5a4c-4f62-af3a-85dbda0ef4dd') or (id='5d3a77ba-7112-493f-b5b5-a9d46b7e557b' and lesson_id='118fc01c-b291-4e9f-a0db-1c3771a1f2cb'));
update classroom_blocks set sort_order=6 where lesson_id='cf4b0d3f-5a4c-4f62-af3a-85dbda0ef4dd' and sort_order=7;
update classroom_blocks set sort_order=3 where lesson_id='118fc01c-b291-4e9f-a0db-1c3771a1f2cb' and sort_order=4;
update classroom_blocks set sort_order=4 where lesson_id='118fc01c-b291-4e9f-a0db-1c3771a1f2cb' and sort_order=5;
