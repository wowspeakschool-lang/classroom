# dz.json → dz.sql: копия, пересборка блоков домашек и теста (курс не опубликован, учеников нет)
import json; from dz import *
for n,ws in CARD.items():
    for x in ws: w(x)
q=lambda o:'$j$'+json.dumps(o,ensure_ascii=False)+'$j$::jsonb'
S=['do $do$ declare v uuid; n int; begin',
 "if exists (select 1 from classroom_lesson_snapshots s where s.lesson_id in ("+','.join(f"'{x}'" for x in L.values())+")) then raise exception 'есть начавшие ученики'; end if;",
 "create table classroom_backup_reading10_dz_20261230 as select b.* from classroom_blocks b where b.lesson_id in ("+','.join(f"'{x}'" for x in L.values())+"); alter table classroom_backup_reading10_dz_20261230 enable row level security;",
 'create temp table nb(lid uuid,o int,t text,p jsonb) on commit drop;']
for k,bl in H.items():
    lid=L[k]
    for o,b in enumerate(bl):
        if b[0] in('keep','names'):
            n=b[1]; e='b.payload'; kw=b[2] if len(b)>2 else {}
            if 'html' in kw: e=f"jsonb_set({e},'{{html}}',to_jsonb(replace(b.payload->>'html',$j${kw['html'][0]}$j$,$j${kw['html'][1]}$j$)))"
            if 'sample' in kw: e=f"{e}||{q({'sample':kw['sample'],'sample_tts':kw['sample_tts']})}"
            cards=None
            if b[0]=='names': cards=[name(x) for x in 'aeiou']
            elif CARDN.get(k)==n: cards=[w(x) for x in CARD[k]]
            for i,c in enumerate(cards or []): e=f"jsonb_set({e},'{{cards,{i}}}',b.payload->'cards'->{i}||{q(c)})"
            if k==8 and n==2: e=f"jsonb_set({e},'{{cards,2}}',b.payload->'cards'->2||{q({'image':M+'hw/hw_dg_th_thin2.webp','translation':'звук /θ/ — thin, тонкий'})})"
            S.append(f"insert into nb select '{lid}',{o},b.type,{e} from classroom_blocks b where b.lesson_id='{lid}' and b.sort_order={n-1};")
        else: S.append(f"insert into nb values('{lid}',{o},'{b[0]}',{q(b[1])});")
S.append(f"select count(*) into n from nb; if n<>{sum(map(len,H.values()))} then raise exception 'блоков %',n; end if;")
S.append("delete from classroom_blocks where lesson_id in (select distinct lid from nb);")
S.append("insert into classroom_blocks(lesson_id,type,payload,sort_order) select lid,t,replace(p::text,'/reading10/zvuki/','/reading10/zvuki_v2/')::jsonb,o from nb; end $do$;")
open('dz.sql','w').write('\n'.join(S)); print(len('\n'.join(S))//1024,'КБ',sum(map(len,H.values())),'блоков')
