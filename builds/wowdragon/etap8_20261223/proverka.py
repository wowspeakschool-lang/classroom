new=lambda x:x['p']!=x['old']
les=set(); ed=[]; held=lambda x:'/etap8/' in json.dumps(x['p']); hid=[]
def pair(o,w):
    if isinstance(o,dict):
        for k,v in o.items():
            if k.endswith('_tts') and v: assert o.get(k[:-4]),(w,k,v); assert v['text'].strip()[-1] in '.!?',(w,v)
        [pair(v,w) for v in o.values()]
    elif isinstance(o,list): [pair(v,w) for v in o]
for h,l in A.items():
    for i,x in enumerate(l):
        w=(h,x['was'],x['type']); mv=i+1!=x['was']
        if new(x) or mv: les.add(x['les'])
        if not new(x): continue
        ed.append(w); p=x['p']; j=json.dumps(p,ensure_ascii=False); assert '@@' not in j,w; pair(p,w)
        if x['type']=='quiz':
            for q in p['questions']:
                s=[json.dumps(o,sort_keys=True) for o in q['options']]; assert len(set(s))==len(s) and all(c<len(s) for c in q['correct']) and q['correct'],w
                im=[o.get('image') for o in q['options'] if o.get('image')]; assert len(set(im))==len(im),(w,im)
        if x['type']=='match': r=[c['right'] for c in p['pairs']]; assert len(set(r))==len(r) and all(r) and all(c.get('right_image') for c in p['pairs']),w
        if x['type']=='sort': im=[i['image'] for g in p['groups'] for i in g['items']]; assert len(set(im))==len(im),w
        if x['type']=='sequence': im=[i['image'] for i in p['items']]; assert len(set(im))==len(im) and p.get('audio'),w
ds=[x for l in A.values() for x in l]; assert len(ds)==len(R)
print(len(ed),'заданий;',len(les),'уроков; новых записей',len(synth)); print(json.dumps(list(synth.values()),ensure_ascii=False))
json.dump(synth,open(D+'/synth.json','w'),ensure_ascii=False)
open(D+'/urls.txt','w').write('\n'.join(sorted({u for x in ds if new(x) for u in re.findall(r'https://[^"\\ ]+\.(?:mp3|webm|webp|jpg)',json.dumps(x['p'])) if '/etap8/' not in u})))
json.dump([[r[0],r[1],r[2],r[3],l[0]['les'],i+1,x['type'],x['id'],x['p'],True] for l in A.values() for r in [next(r for r in R if r[4]==l[0]['les'])] for i,x in enumerate(l)],open(D+'/posle.json','w'),ensure_ascii=False)
json.dump([w for w in ed],open(D+'/ed.json','w'))
q=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"; ls=','.join(f"'{x}'" for x in sorted(les))
grd=lambda ids,c:f"do $m$ begin if exists (select 1 from classroom_blocks where {c} in ({ids}) and updated_at > '{T0}') then raise exception 'uroki pravili posle vygruzki'; end if; end $m$;"
o=[grd(ls,'lesson_id'),f"create table classroom_backup_vychitka_e8_20261223 as select * from classroom_blocks where lesson_id in ({ls});"]; o2=[]
for x in ds:
    if new(x): (o2 if held(x) else o).append(f"update classroom_blocks set payload={q(x['p'])} where id='{x['id']}';")
for h,l in A.items():
    if [z['was'] for z in l]!=list(range(1,len(l)+1)):
        o.append(f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{l[0]['les']}';")
        o+=[f"update classroom_blocks set sort_order={i} where id='{z['id']}';" for i,z in enumerate(l)]
ids=','.join(f"'{x['id']}'" for x in ds if new(x) and held(x))
open('zalit_1.sql','w').write('\n'.join(o)+'\n'); open('zalit_2.sql','w').write('\n'.join([grd(ids,'id')]+o2)+'\n')
print('часть 1:',len(ed)-len(o2),'часть 2:',len(o2),[w for w in ed for x in [next(z for z in A[w[0]] if z['was']==w[1])] if held(x)])
