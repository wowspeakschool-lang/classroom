create table classroom_backup_ekrany_e11_20261223 as select * from classroom_blocks where lesson_id in ('aed20ec6-499e-43fc-85f4-f9819e34cfae','d6b85e9a-0fdd-41a5-9bb6-e2e51992b993');
delete from classroom_blocks where id in ('ddaf99ac-5fc9-4b44-bbb1-134412a9f529','8b0921c6-11b9-4f09-9d1d-99a35f50fff9','1065150c-f717-4971-8bb0-0b004325c526');
update classroom_blocks set sort_order=sort_order+1000 where lesson_id in ('aed20ec6-499e-43fc-85f4-f9819e34cfae','d6b85e9a-0fdd-41a5-9bb6-e2e51992b993');
update classroom_blocks b set sort_order=x.n from (select id, row_number() over (partition by lesson_id order by sort_order)-1 n from classroom_blocks where lesson_id in ('aed20ec6-499e-43fc-85f4-f9819e34cfae','d6b85e9a-0fdd-41a5-9bb6-e2e51992b993')) x where x.id=b.id;
