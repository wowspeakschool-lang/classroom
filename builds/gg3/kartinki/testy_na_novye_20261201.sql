create table if not exists classroom_backup_gg3_testy_kartinki_20261201 as
select * from classroom_blocks b join classroom_lessons l on l.id=b.lesson_id
join classroom_units u on u.id=l.unit_id join classroom_courses c on c.id=u.course_id
where c.slug='gg3' and l.kind='test';

update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u2/cashier.webp', '/site/media/gg3/u2/cashier_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u2/cashier.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u2/chemists.webp', '/site/media/gg3/u2/chemists_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u2/chemists.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u2/department_store.webp', '/site/media/gg3/u2/department_store_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u2/department_store.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u2/greengrocers.webp', '/site/media/gg3/u2/greengrocers_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u2/greengrocers.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u2/queue.webp', '/site/media/gg3/u2/queue_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u2/queue.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u3/get_bored.webp', '/site/media/gg3/u3/get_bored_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u3/get_bored.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u4/blender.webp', '/site/media/gg3/u4/blender_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u4/blender.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u4/games_console.webp', '/site/media/gg3/u4/games_console_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u4/games_console.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u4/hairdryer.webp', '/site/media/gg3/u4/hairdryer_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u4/hairdryer.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u4/smart_tv.webp', '/site/media/gg3/u4/smart_tv_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u4/smart_tv.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u4/toaster.webp', '/site/media/gg3/u4/toaster_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u4/toaster.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u4/usb_stick.webp', '/site/media/gg3/u4/usb_stick_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u4/usb_stick.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u5/earache.webp', '/site/media/gg3/u5/earache_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u5/earache.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u5/toothache.webp', '/site/media/gg3/u5/toothache_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u5/toothache.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/bake.webp', '/site/media/gg3/u6/bake_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/bake.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/bowl.webp', '/site/media/gg3/u6/bowl_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/bowl.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/cake_tin.webp', '/site/media/gg3/u6/cake_tin_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/cake_tin.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/chop.webp', '/site/media/gg3/u6/chop_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/chop.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/fry.webp', '/site/media/gg3/u6/fry_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/fry.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/mix.webp', '/site/media/gg3/u6/mix_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/mix.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/peel.webp', '/site/media/gg3/u6/peel_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/peel.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/pot.webp', '/site/media/gg3/u6/pot_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/pot.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u6/slice.webp', '/site/media/gg3/u6/slice_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u6/slice.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u7/block_of_flats.webp', '/site/media/gg3/u7/block_of_flats_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u7/block_of_flats.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u7/cottage.webp', '/site/media/gg3/u7/cottage_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u7/cottage.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u7/stairs.webp', '/site/media/gg3/u7/stairs_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u7/stairs.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u8/be_famous.webp', '/site/media/gg3/u8/be_famous_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u8/be_famous.webp%';
update classroom_blocks set payload = replace(payload::text,
 '/site/media/gg3/u8/be_rich.webp', '/site/media/gg3/u8/be_rich_wb.webp')::jsonb
 where payload::text like '%/site/media/gg3/u8/be_rich.webp%';