import json,re,glob,copy,sys,os
sys.path.insert(0,'../e11')
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
R=json.load(open('../e11/dz.json'))
def full(p):
    f=json.dumps(p,ensure_ascii=False).replace('@site/media/',S+'site/media/').replace('@uploads/',S+'uploads/'); return json.loads(re.sub(r'(["\'])@(?=[A-Za-z0-9%_ +-]+/)',lambda m:m[1]+S,f))
A={tuple(k):p for k,l,p in json.load(open('../e11/partA.json'))}
DEL={'ddaf99ac-5fc9-4b44-bbb1-134412a9f529','8b0921c6-11b9-4f09-9d1d-99a35f50fff9','1065150c-f717-4971-8bb0-0b004325c526'}
B={}
for r in R:
    if r[7] in DEL: continue
    k=(r[10],r[0],r[2].replace('Homework ',''),r[5]); o=A.get(k) or full(r[8]); B[r[7]]={'k':k,'les':r[4],'title':r[2],'old':o,'p':copy.deepcopy(o)}
Z=[]
for f in sorted(glob.glob('zamena_*.json')):
    if 'posle' in f: continue
    for x in json.load(open(f)):
        if 'ticket_1' in x['new']: continue
        if x['new'].endswith('body_toes_v2.webp') and x['kurs']=='sm1': x['new']='@site/media/sm1/u8/body_toes_strelki.webp'
        Z.append(x)
used={}
def names(k,t): return {k[2],t,t.replace('Homework ','')}
tx={}
for f in glob.glob('teksty_*.json'):
    for t in json.load(open(f)):
        if 'ТОЛЬКО ПОСЛЕ' in t['chto']: continue
        tx[t['block_id']]=full(t['payload'])
for i,b in B.items():
    if i in tx: b['p']=tx[i]
    j=json.dumps(b['p'],ensure_ascii=False)
    pairs=[]
    for n,x in enumerate(Z):
        if x['kurs']!=b['k'][0]: continue
        o=S+x['old'][1:]
        if o not in j: continue
        if x['gde']!='all' and not any(str(g[0])==str(b['k'][1]) and str(g[1]).replace('ДЗ','').replace('Homework','').strip() in names(b['k'],b['title']) and int(g[2])==b['k'][3] for g in x['gde']): continue
        pairs.append((o,S+x['new'][1:],n))
    for q,(o,nw,n) in enumerate(pairs): j=j.replace(o+'"',f'§{q}§"').replace(o+'\\"',f'§{q}§\\"').replace(o+"'",f"§{q}§'"); 
    for q,(o,nw,n) in enumerate(pairs):
        if f'§{q}§' in j: used[n]=used.get(n,0)+1
        j=j.replace(f'§{q}§',nw)
    assert '§' not in j; b['p']=json.loads(j)
AU=S+'etap11/'
def obr(c,u,h,n,f,text):
    b=[b for b in B.values() if b['k']==(c,u,h,n)][0]; b['p']['sample']=AU+f+'.mp3'; b['p']['sample_tts']['text']=text; return b['p']
obr('sm2',8,'5',8,'sm2_u8_hw5_b8_obrazec','He is playing tennis.')
obr('sm2',4,'1',10,'sm2_u4_hw1_b10_obrazec','In my basket there is some bread and some milk.')
obr('sm1',3,'3',10,'sm1_u3_hw3_b10_obrazec',"I like frogs. I don't like snakes. What about you?")
p=obr('sm1',3,'7',10,'sm1_u3_hw7_b10_obrazec','The lizard is in the bag.'); assert 'The frog is on the books.' in p['html']; p['html']=p['html'].replace('The frog is on the books.','The lizard is in the bag.')
ed=[(i,b) for i,b in B.items() if b['p']!=b['old']]
if __name__=='__main__':
    from collections import Counter
    print(len(ed),Counter(b['k'][0] for _,b in ed)); print('не использованы:',[(x['kurs'],x['n'],x['new'][-34:],x['gde']) for n,x in enumerate(Z) if n not in used])
    im=lambda o:re.findall(r'"(?:image|left_image|right_image)": "([^"]+)"',json.dumps(o))
    for i,b in ed:
        assert '"@' not in json.dumps(b['p']) 
        a,c=im(b['old']),im(b['p'])
        if len(set(c))<len(set(a)): print('СЛИЛИСЬ',b['k'],len(set(a)),len(set(c)))
    new=sorted({x['new'] for x in Z}|{'@'+u[len(S):] for i in tx for u in re.findall(re.escape(S)+r'site/media/[^"\\ ]+',json.dumps(tx[i]))})
    json.dump(new,open('novye.json','w')); print('файлов в карте',len(new))
    J=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"
    ids=','.join(f"'{i}'" for i,_ in ed)
    o=[f"create table classroom_backup_vychitka_e11b_20261223 as select * from classroom_blocks where id in ({ids});","do $q$ declare n int; begin"]
    for i,b in ed: o.append(f"update classroom_blocks set payload={J(b['p'])} where id='{i}' and md5(payload::text)=(select md5({J(b['old'])}::text)); get diagnostics n=row_count; if n<>1 then raise exception 'izmenilsya {i}'; end if;")
    body=o[2:]; h=len(body)//3+1
    for t in range(3): open(f'partB{t+1}.sql','w').write('\n'.join(([o[0]] if t==0 else [])+[o[1]]+body[t*h:t*h+h]+['end $q$;'])+'\n'); print(os.path.getsize(f'partB{t+1}.sql'))
