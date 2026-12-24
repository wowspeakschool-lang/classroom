do $q$ declare l uuid := '2c2e193f-d67c-467f-88da-c30a5cf592cb'; n int; begin
create table classroom_backup_gg2_u6hw2_video_20261224 as select * from classroom_blocks where lesson_id=l;
alter table classroom_backup_gg2_u6hw2_video_20261224 enable row level security;
delete from classroom_blocks where lesson_id=l and id in ('b4f4a9bf-6fd9-4065-b68d-761487a00346','8550f69d-4f59-4765-adae-4b9398c340ca','c0e9e651-c095-4b70-8acd-260fa97422a2') and payload::text like '%gg2_u6_hw2_b2.mp4%';
get diagnostics n = row_count; if n<>3 then raise exception 'udaleno %', n; end if;
insert into classroom_blocks(lesson_id,type,payload,sort_order) values (l,'order',$j${"title":"Составь предложения в прошедшем времени","items":[
{"words":["We","watched","a film","last night."],"sentence":"We watched a film last night."},
{"words":["My brother","tidied","his room","yesterday."],"sentence":"My brother tidied his room yesterday."},
{"words":["Grandma","cooked","dinner","for us."],"sentence":"Grandma cooked dinner for us."},
{"words":["The bus","arrived","at","seven o'clock."],"sentence":"The bus arrived at seven o'clock."},
{"words":["They","played","tennis","on Sunday."],"sentence":"They played tennis on Sunday."}]}$j$::jsonb,5);
update classroom_blocks set sort_order=sort_order+1000 where lesson_id=l;
update classroom_blocks b set sort_order=x.k from (select id,row_number() over (order by sort_order)-1 k from classroom_blocks where lesson_id=l) x where x.id=b.id;
end $q$;
