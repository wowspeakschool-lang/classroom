-- Пункт 290 («290 да», 28.12.2026): 15 повторяющихся блоков в 11 уроках SM1, SM2, SM3.
-- Копия всех блоков этих уроков - classroom_backup_povtory290_20261228. Начатые копии учеников не меняются.
do $$
declare n int; do_ int; posle int;
begin
  -- те ли это блоки: урок, место и тип должны совпасть
  select count(*) into n from (values ('5a18a661-3695-4216-b879-00fd0bf43c35'::uuid,'036693ef-62ce-4a5a-9dbf-fb996b1b86ee'::uuid,3,'match'),('0a399bf3-ded0-4b4e-95b2-d6cee7005815'::uuid,'16a136ff-8db9-4059-bcc8-2883e7d375d3'::uuid,3,'text'),('5f51ec83-782e-4933-b15e-2fdcb3ccf260'::uuid,'16a136ff-8db9-4059-bcc8-2883e7d375d3'::uuid,4,'text'),('fe2db57e-0c47-4d34-9425-0bfefe5a7e6d'::uuid,'16a136ff-8db9-4059-bcc8-2883e7d375d3'::uuid,7,'match'),('14e44c38-27c7-44cc-a4a8-b09f5952bd12'::uuid,'16a136ff-8db9-4059-bcc8-2883e7d375d3'::uuid,9,'text'),('56a189e8-9172-4e9d-86a3-ff60a77c8adf'::uuid,'16a136ff-8db9-4059-bcc8-2883e7d375d3'::uuid,10,'text'),('9003ef8a-ee7e-435e-aa28-81482c36abce'::uuid,'2442b277-0720-4172-8c72-6a99b78ec1c4'::uuid,9,'text'),('936be6da-d8be-4d79-8a7b-edd5af26830d'::uuid,'5137fe5f-1e13-4b8c-bb8d-bef30e98eb15'::uuid,7,'order'),('5128bac3-b260-439d-9e27-40638a3ecc7a'::uuid,'5a94763b-71b5-4165-b17f-8d4942a95b01'::uuid,7,'text'),('77ce720d-25a4-4512-bd01-5765c0aa9529'::uuid,'82b8420e-dccf-4130-a2b5-b4a9d373ad48'::uuid,5,'match'),('e8d18740-91ab-45e9-a8d0-c9bf78c7525b'::uuid,'9068f8af-8b75-457f-9435-a148c545b41d'::uuid,9,'text'),('f7b3b8b7-0505-4a5e-b1b0-6edb7a32f98e'::uuid,'9ad9086c-a2c7-4af7-8a01-92119918e456'::uuid,8,'quiz'),('294c3f5b-5833-4302-a166-2f460eeda1c5'::uuid,'a56bc2b0-cd78-466e-9dcb-da787da7d949'::uuid,5,'match'),('56a7e7e8-2996-4bb1-96bd-6e3cdd8cbbee'::uuid,'d81256ee-163f-412c-9455-177536962eca'::uuid,5,'match'),('01e493d0-e351-4e41-889a-cd000c4a6475'::uuid,'e4fa5dda-573b-4f3a-8303-265af748c7fa'::uuid,8,'text')) z(id,lid,so,t)
    join classroom_blocks b on b.id=z.id and b.lesson_id=z.lid and b.sort_order=z.so and b.type=z.t;
  if n<>15 then raise exception 'совпало % из 15', n; end if;
  create table classroom_backup_povtory290_20261228 as select * from classroom_blocks where lesson_id in ('036693ef-62ce-4a5a-9dbf-fb996b1b86ee', '16a136ff-8db9-4059-bcc8-2883e7d375d3', '2442b277-0720-4172-8c72-6a99b78ec1c4', '5137fe5f-1e13-4b8c-bb8d-bef30e98eb15', '5a94763b-71b5-4165-b17f-8d4942a95b01', '82b8420e-dccf-4130-a2b5-b4a9d373ad48', '9068f8af-8b75-457f-9435-a148c545b41d', '9ad9086c-a2c7-4af7-8a01-92119918e456', 'a56bc2b0-cd78-466e-9dcb-da787da7d949', 'd81256ee-163f-412c-9455-177536962eca', 'e4fa5dda-573b-4f3a-8303-265af748c7fa');
  alter table classroom_backup_povtory290_20261228 enable row level security;
  select count(*) into do_ from classroom_blocks where lesson_id in ('036693ef-62ce-4a5a-9dbf-fb996b1b86ee', '16a136ff-8db9-4059-bcc8-2883e7d375d3', '2442b277-0720-4172-8c72-6a99b78ec1c4', '5137fe5f-1e13-4b8c-bb8d-bef30e98eb15', '5a94763b-71b5-4165-b17f-8d4942a95b01', '82b8420e-dccf-4130-a2b5-b4a9d373ad48', '9068f8af-8b75-457f-9435-a148c545b41d', '9ad9086c-a2c7-4af7-8a01-92119918e456', 'a56bc2b0-cd78-466e-9dcb-da787da7d949', 'd81256ee-163f-412c-9455-177536962eca', 'e4fa5dda-573b-4f3a-8303-265af748c7fa');
  delete from classroom_blocks where id in (
 '5a18a661-3695-4216-b879-00fd0bf43c35',
 '0a399bf3-ded0-4b4e-95b2-d6cee7005815',
 '5f51ec83-782e-4933-b15e-2fdcb3ccf260',
 'fe2db57e-0c47-4d34-9425-0bfefe5a7e6d',
 '14e44c38-27c7-44cc-a4a8-b09f5952bd12',
 '56a189e8-9172-4e9d-86a3-ff60a77c8adf',
 '9003ef8a-ee7e-435e-aa28-81482c36abce',
 '936be6da-d8be-4d79-8a7b-edd5af26830d',
 '5128bac3-b260-439d-9e27-40638a3ecc7a',
 '77ce720d-25a4-4512-bd01-5765c0aa9529',
 'e8d18740-91ab-45e9-a8d0-c9bf78c7525b',
 'f7b3b8b7-0505-4a5e-b1b0-6edb7a32f98e',
 '294c3f5b-5833-4302-a166-2f460eeda1c5',
 '56a7e7e8-2996-4bb1-96bd-6e3cdd8cbbee',
 '01e493d0-e351-4e41-889a-cd000c4a6475');
  get diagnostics n = row_count;
  if n<>15 then raise exception 'удалено %', n; end if;
  update classroom_blocks set sort_order=sort_order+1000 where lesson_id in ('036693ef-62ce-4a5a-9dbf-fb996b1b86ee', '16a136ff-8db9-4059-bcc8-2883e7d375d3', '2442b277-0720-4172-8c72-6a99b78ec1c4', '5137fe5f-1e13-4b8c-bb8d-bef30e98eb15', '5a94763b-71b5-4165-b17f-8d4942a95b01', '82b8420e-dccf-4130-a2b5-b4a9d373ad48', '9068f8af-8b75-457f-9435-a148c545b41d', '9ad9086c-a2c7-4af7-8a01-92119918e456', 'a56bc2b0-cd78-466e-9dcb-da787da7d949', 'd81256ee-163f-412c-9455-177536962eca', 'e4fa5dda-573b-4f3a-8303-265af748c7fa');
  update classroom_blocks b set sort_order=z.r-1 from (select id, row_number() over (partition by lesson_id order by sort_order) r
    from classroom_blocks where lesson_id in ('036693ef-62ce-4a5a-9dbf-fb996b1b86ee', '16a136ff-8db9-4059-bcc8-2883e7d375d3', '2442b277-0720-4172-8c72-6a99b78ec1c4', '5137fe5f-1e13-4b8c-bb8d-bef30e98eb15', '5a94763b-71b5-4165-b17f-8d4942a95b01', '82b8420e-dccf-4130-a2b5-b4a9d373ad48', '9068f8af-8b75-457f-9435-a148c545b41d', '9ad9086c-a2c7-4af7-8a01-92119918e456', 'a56bc2b0-cd78-466e-9dcb-da787da7d949', 'd81256ee-163f-412c-9455-177536962eca', 'e4fa5dda-573b-4f3a-8303-265af748c7fa')) z where z.id=b.id;
  select count(*) into posle from classroom_blocks where lesson_id in ('036693ef-62ce-4a5a-9dbf-fb996b1b86ee', '16a136ff-8db9-4059-bcc8-2883e7d375d3', '2442b277-0720-4172-8c72-6a99b78ec1c4', '5137fe5f-1e13-4b8c-bb8d-bef30e98eb15', '5a94763b-71b5-4165-b17f-8d4942a95b01', '82b8420e-dccf-4130-a2b5-b4a9d373ad48', '9068f8af-8b75-457f-9435-a148c545b41d', '9ad9086c-a2c7-4af7-8a01-92119918e456', 'a56bc2b0-cd78-466e-9dcb-da787da7d949', 'd81256ee-163f-412c-9455-177536962eca', 'e4fa5dda-573b-4f3a-8303-265af748c7fa');
  if posle<>do_-15 then raise exception 'было %, стало %', do_, posle; end if;
end $$;
