do $z$ declare v uuid := 'd171817a-bc42-4c9b-a540-60a5d5f876dd'; n int; begin
create table if not exists classroom_backup_splat79a_hw_20261223 as select * from classroom_blocks where lesson_id=v;
delete from classroom_blocks where lesson_id=v and type='order' and payload->>'title'='Составь предложения';
get diagnostics n = row_count; if n<>1 then raise exception 'удалено %', n; end if;
update classroom_blocks set sort_order=sort_order+1000 where lesson_id=v and sort_order>3;
update classroom_blocks set sort_order=sort_order-1001 where lesson_id=v and sort_order>=1000;
update classroom_blocks set payload=jsonb_set(payload,'{bank}','["reporter","soap","germs","myth","sugar","fact"]') where lesson_id=v and type='gaps';
end $z$;
