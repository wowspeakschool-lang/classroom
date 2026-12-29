import json,sys; sys.path.insert(0,'.')
from privet import P; from pisma import D,Z,SEQ
J=json.dumps(dict(p=P,d=D,z=Z,s=SEQ),ensure_ascii=False); assert '$d$' not in J
q=f'''create table if not exists classroom_backup_gg3_pravki_20261229 as
select b.* from classroom_blocks b join classroom_lessons l on l.id=b.lesson_id join classroom_units u on u.id=l.unit_id join classroom_courses c on c.id=u.course_id where c.slug='gg3';
alter table classroom_backup_gg3_pravki_20261229 enable row level security;
do $m$ declare j jsonb := $d${J}$d$::jsonb; k text; v jsonb; b record; lid uuid; h text; n int:=0; it jsonb; i int;
begin
 for k,v in select * from jsonb_each(j->'p') loop
  select l.id into strict lid from classroom_lessons l join classroom_units u on u.id=l.unit_id join classroom_courses c on c.id=u.course_id
   where c.slug='gg3' and l.kind='homework' and u.sort_order=split_part(k,'.',1)::int and l.title='Homework '||split_part(k,'.',2);
  -- приветствие
  select id,payload->>'html' ph into strict b from classroom_blocks where lesson_id=lid and sort_order=0 and type='text';
  if b.ph !~ '^<p><img[^>]*></p><h2>[^<]*</h2><p>' then raise exception 'приветствие %',k; end if;
  h := substring(b.ph from '^(.*</h2>)')||'<p>'||(v->>0)||'</p>';
  update classroom_blocks set payload=jsonb_set(payload,'{{html}}',to_jsonb(h)) where id=b.id; n:=n+1;
  -- прощание
  select id,payload->>'html' ph into strict b from classroom_blocks where lesson_id=lid and type='text' order by sort_order desc limit 1;
  if b.ph !~ '^<p><img[^>]*></p><p>' then raise exception 'прощание %',k; end if;
  h := substring(b.ph from '^(<p><img[^>]*></p>)')||'<p>'||(v->>1)||'</p>';
  update classroom_blocks set payload=jsonb_set(payload,'{{html}}',to_jsonb(h)) where id=b.id; n:=n+1;
  -- письмо
  if j->'d' ? k or j->'z' ? k then
   select id,payload into strict b from classroom_blocks where lesson_id=lid and type='task';
   if b.payload->>'html' like '%border-left:4px solid #2F6FB8%' then raise exception 'образец уже есть %',k; end if;
   if j->'d' ? k then update classroom_blocks set payload=jsonb_set(payload,'{{html}}',to_jsonb((payload->>'html')||(j->'d'->>k))) where id=b.id;
   else update classroom_blocks set payload=payload||jsonb_build_object('title',j->'z'->k->>0,'html',j->'z'->k->>1) where id=b.id; end if; n:=n+1;
  end if;
  -- кто говорит
  if j->'s' ? k then
   select id,payload into strict b from classroom_blocks where lesson_id=lid and type='sequence';
   if b.payload->'items'->0->>'text' ~ '^[A-Z][a-z ]+: ' then raise exception 'имена уже есть %',k; end if;
   select jsonb_agg(x.e||jsonb_build_object('text',(j->'s'->k->>((x.o-1)%2)::int)||': '||(x.e->>'text')) order by x.o) into it from jsonb_array_elements(b.payload->'items') with ordinality x(e,o);
   update classroom_blocks set payload=jsonb_set(payload,'{{items}}',it) where id=b.id; n:=n+1;
  end if;
 end loop;
 if n<>{len(P)*2+len(D)+len(Z)+len(SEQ)} then raise exception 'вышло %',n; end if;
 -- юнит 2 ДЗ 3: карточки сразу после мини-диктанта, табличка за ними
 lid:='e5d38360-04c5-4ec6-8052-c890343bb6d3';
 if (select type from classroom_blocks where lesson_id=lid and sort_order=3)<>'flashcards' then raise exception 'ю2 дз3'; end if;
 update classroom_blocks set sort_order=1002 where lesson_id=lid and sort_order=3;
 update classroom_blocks set sort_order=3 where lesson_id=lid and sort_order=2;
 update classroom_blocks set sort_order=2 where lesson_id=lid and sort_order=1002;
end $m$;
'''
open('zalit_teksty_20261229.sql','w').write(q); print(len(q))
