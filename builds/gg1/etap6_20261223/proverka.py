new=lambda x:x['p']!=x['old'] or x['type']!=x['ot']
ed=[];les=set()
for k,l in A.items():
    if [x['no'] for x in l]!=list(range(1,len(l)+1)) or any(x['les']==next(r[4] for r in R if r[7]==g) for g in GONE for x in l): les.add(l[0]['les'])
    for x in l:
        if not new(x): continue
        ed.append((*k,x['no'],x['type'])); les.add(x['les']); p=x['p']; w=(*k,x['no']); j=json.dumps(p,ensure_ascii=False); assert '@1' not in j,w
        if x['kind']=='test' and x['type'] not in('text','video','flashcards'): assert p.get('skill'),w
        if x['type']=='quiz':
            for q in p['questions']:
                s=[json.dumps(o,sort_keys=True) for o in q['options']]; assert len(set(s))==len(s) and q['correct'] and all(c<len(s) for c in q['correct']),w
        if x['type']=='match': r=[c['right'] for c in p['pairs']]; assert len(set(r))==len(r) and all(r) and len({c.get('left') or c.get('left_image') for c in p['pairs']} )>1,w
        if x['type']=='order':
            for i in p['items']: assert ' '.join(i['words'])==i['sentence'],(w,i)
        if x['type']=='sequence': assert len({i['text'] for i in p['items']})==len(p['items']),w
        if x['type']=='gaps':
            g=[m.split('|') for m in re.findall(r'__([^_]+)__',p['text'])]
            if p['mode']=='choice': assert len(g)==len(p['choices']) and all(a[0] not in c and c for a,c in zip(g,p['choices'])),w
            if p['mode']=='drag':
                b=list(p['bank']) if x['kind']!='test' else [a[0] for a in g]
                for a in g: assert a[0] in b,(w,a); b.remove(a[0])
print(len(ed),'заданий изменено;',len(GONE),'удалено;',len(les),'уроков'); print(ed)
q=lambda p:'$pl$'+json.dumps(p,ensure_ascii=False)+'$pl$::jsonb'; ls=','.join(f"'{x}'" for x in sorted(les))
o=[f"do $m$ begin if exists (select 1 from classroom_blocks where lesson_id in ({ls}) and updated_at > '{T0}') then raise exception 'uroki pravili posle vygruzki'; end if; end $m$;",f"create table {BK} as select * from classroom_blocks where lesson_id in ({ls});" if 'BK' in globals() else f"create table classroom_backup_vychitka_e6_20261223 as select * from classroom_blocks where lesson_id in ({ls});"]
o+=[f"update classroom_blocks set type='{x['type']}', payload={q(x['p'])} where id='{x['id']}';" for l in A.values() for x in l if new(x)]
o+=["delete from classroom_blocks where id in ("+','.join(f"'{g}'" for g in GONE)+");"]
gl=sorted({next(r[4] for r in R if r[7]==g) for g in GONE})
if gl:
    gs=','.join(f"'{g}'" for g in gl)
    o+=[f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id in ({gs});",f"with n as (select id,row_number() over(partition by lesson_id order by sort_order)-1 k from classroom_blocks where lesson_id in ({gs})) update classroom_blocks b set sort_order=n.k from n where n.id=b.id;"]
open('zalit.sql','w').write('\n'.join(o)+'\n')
urls=sorted({u for l in A.values() for x in l if new(x) for u in re.findall(r'https://[^"\\ ]+\.(?:mp3|webm|webp|svg|mp4)',json.dumps(x['p']))}); open(D+'/urls.txt','w').write('\n'.join(urls))
json.dump([[k[0],0,f'Homework {k[1]}' if k[1]!='T' else 'Test',l[0]['kind'],l[0]['les'],i+1,x['type'],x['id'],x['p'],True] for k,l in A.items() for i,x in enumerate(l)],open(D+'/posle.json','w'),ensure_ascii=False)
