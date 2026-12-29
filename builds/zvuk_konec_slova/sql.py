import json
G=json.load(open('G.json')); o=["-- Чистка коротких записей синтеза (вариант А, пункт 178): «вдох» перед словом и призвук в конце. Меняем только ссылки на звук.",
"create table classroom_chisto29_zameny_20261229 (o text primary key, n text not null);","alter table classroom_chisto29_zameny_20261229 enable row level security;",
"insert into classroom_chisto29_zameny_20261229 (o,n) values\n"+',\n'.join(f"('{r['u']}','{r['novoe']}')" for r in G)+';',
"""do $q$ declare r record; m text; s text; n int:=0; b0 text:='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; begin
create table classroom_backup_chisto29_20261229 as select b.* from classroom_blocks b where exists (select 1 from regexp_matches(b.payload::text,b0||'([^"]+\\.mp3)','g') x join classroom_chisto29_zameny_20261229 z on z.o=x[1]);
alter table classroom_backup_chisto29_20261229 enable row level security;
for r in select id,payload::text p from classroom_backup_chisto29_20261229 loop
 s:=r.p;
 for m in select distinct x[1] from regexp_matches(r.p,b0||'([^"]+\\.mp3)','g') x join classroom_chisto29_zameny_20261229 z on z.o=x[1] loop
  s:=replace(s,'"'||b0||m||'"','"'||b0||(select z.n from classroom_chisto29_zameny_20261229 z where z.o=m)||'"');
 end loop;
 update classroom_blocks set payload=s::jsonb where id=r.id and payload::text=r.p; get diagnostics n=row_count; if n<>1 then raise exception 'blok %',r.id; end if;
end loop; end $q$;"""]
open('zalit.sql','w').write('\n'.join(o)+'\n')
