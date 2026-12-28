import json,copy,os,sys,re
H='/home/user/classroom/builds/kartinki/etap11_20261223'; sys.path.insert(0,H)
import svod
from vse_jobs import load
from listy_anne import L
S=svod.S; K={}
for c,u,v in json.load(open('../e11/kart.json')): K.setdefault(c,[]).append(u)
Z=[]
for x in json.load(open('zamena_posle_wow-dragon-1.json')): Z.append(dict(kurs='wow-dragon-1',n=x['n'],old=x['old'],new=x['new'],gde=x['gde'],chto=x['chto']))
have={x['new'].split('/')[-1] for x in Z}
J=load('wow-dragon-2'); names=[n for (g,k),v in L.items() if g=='wd' for n in v[0] if n in J]
for n in names:
    if n=='berry_next_to_nest' or n in J:
        v=J[n]
        for q in v['n']: Z.append(dict(kurs='wow-dragon-2',n=q,old=K['wow-dragon-2'][q-1],new='@site/media/'+v['kuda'],gde=v['gde'],chto=v['klyuch']))
for x in Z:
    if x['n']==442: x['gde']=[g for g in x['gde'] if str(g[1])!='63']
    if x['n']==468: x['gde']=[g for g in x['gde'] if str(g[1])=='63']
Z.append(dict(kurs='wow-dragon-2',n=567,old=K['wow-dragon-2'][566],new='@site/media/wow-dragon-2/new/asteroid_shadow.webp',gde='all',chto='тень астероида'))
OST={507,510,511,516,526,546,547,561,585,385}   # старая чёткая и уже в этой же манере - не меняем
Z=[x for x in Z if not (x['kurs']=='wow-dragon-1' and x['n'] in OST)]
for x in Z:
    if x['kurs']=='wow-dragon-1' and x['n']==509: x['gde']=[['3','80','9']]   # в ДЗ 65 и 68 звучит berries: там остаются три ягоды
cur={i:dict(b,old=copy.deepcopy(b['p']),p=copy.deepcopy(b['p'])) for i,b in svod.B.items() if b['k'][0].startswith('wow-dragon')}
used={}
for i,b in cur.items():
    j=json.dumps(b['p'],ensure_ascii=False); P=[]
    for z,x in enumerate(Z):
        o=S+x['old'].lstrip('@') if x['old'].startswith('@') else x['old']
        if x['kurs']!=b['k'][0] or o not in j: continue
        if x['gde']!='all' and not any(str(g[1])==b['k'][2] and int(g[2])==b['k'][3] for g in x['gde']): continue
        P.append((o,S+x['new'][1:],z))
    for q,(o,_,z) in enumerate(P): j=j.replace(o,f'§{q}§'); used[z]=used.get(z,0)+1
    for q,(_,nw,_) in enumerate(P): j=j.replace(f'§{q}§',nw)
    b['p']=json.loads(j)
ed=[(i,b) for i,b in cur.items() if b['p']!=b['old']]
if __name__=='__main__':
    print(len(Z),len(ed),'не использованы',[(x['kurs'][-1],x['n'],x['old'][-22:],x['new'].split('/')[-1],x['gde']) for z,x in enumerate(Z) if z not in used])
    for z,x in enumerate(Z): print(x['kurs'][-1],x['n'],x['old'][-20:],x['new'].split('/')[-1],used.get(z), '' if x['gde']=='all' else len(x['gde']))
    n=sorted({x['new'] for x in Z}); print(len(n),[x for x in n if not os.path.exists('/home/user/classroom/media/'+x.split('site/media/')[1])]); json.dump(n,open('novye_wd.json','w')); json.dump(Z,open(H+'/zamena_anna_wd.json','w'),ensure_ascii=False,indent=0)
    im=lambda o:re.findall(r'"(?:image|left_image|right_image)": "([^"]+)"',json.dumps(o))
    for i,b in ed:
        if len(set(im(b['p'])))<len(set(im(b['old']))): print('СЛИЛИСЬ',b['k'])
    J2=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"; ids=','.join(f"'{i}'" for i,_ in ed)
    o=[f"create table classroom_backup_e11_anna_wd_20261223 as select * from classroom_blocks where id in ({ids});","do $q$ declare n int; begin"]
    for i,b in ed: o.append(f"update classroom_blocks set payload={J2(b['p'])} where id='{i}' and md5(payload::text)=(select md5({J2(b['old'])}::text)); get diagnostics n=row_count; if n<>1 then raise exception 'izmenilsya {i}'; end if;")
    o.append("end $q$;"); open(H+'/zalit_anna_wd.sql','w').write('\n'.join(o)+'\n'); print(os.path.getsize(H+'/zalit_anna_wd.sql'))
