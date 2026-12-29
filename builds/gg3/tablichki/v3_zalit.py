# Замена html у 21 таблички GG3 (юниты 2-8, ДЗ 2-4). Прежний текст сверяется по md5. python3 v3_zalit.py <ответ базы>
import json,re,sys
t=open(sys.argv[1]).read(); L=json.loads(t[t.index('[{"y"'):t.rindex('}]')+2])
C={(v['y'],v['dz']):v for v in json.load(open('builds/gg3/tablichki/v3.json')).values()}
assert len(L)==21==len(C) and all(C[r['y'],r['dz']]['lid']==r['lid'] for r in L)
ids=','.join(f"'{r['id']}'" for r in L); rows=[]
for r in L:
    h=C[r['y'],r['dz']]['html']; assert '$tb$' not in h
    rows.append(f"('{r['id']}'::uuid,'{r['m']}',$tb${h}$tb$)")
q=f'''create table classroom_backup_gg3_tablichki_v3_20261229 as select * from classroom_blocks where id in ({ids});
alter table classroom_backup_gg3_tablichki_v3_20261229 enable row level security;
do $m$ declare n int; begin
with z(id,m,h) as (values
{(","+chr(10)).join(rows)})
update classroom_blocks b set payload=jsonb_set(b.payload,'{{html}}',to_jsonb(z.h)) from z where b.id=z.id and md5(b.payload->>'html')=z.m;
get diagnostics n=row_count; if n<>21 then raise exception 'ожидали 21, вышло %',n; end if; end $m$;
'''
open('builds/gg3/tablichki/v3_zalit_20261229.sql','w').write(q); print(len(q))
