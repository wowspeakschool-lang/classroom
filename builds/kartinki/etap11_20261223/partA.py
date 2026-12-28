import json,copy,re
from swap import SW,R,hit,M,loc
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
full=lambda t:re.sub(r'(?<=["\'(])@(?=[a-z0-9])',S,t)
OLD={};B={}
for r in R:
    j=json.dumps(r[8],ensure_ascii=False); f=j.replace('@site/media/',S+'site/media/').replace('@uploads/',S+'uploads/'); f=re.sub(r'(["\'])@(?=[a-z0-9%_ +-]+/)',lambda m:m[1]+S,f); OLD[r[7]]=json.loads(f); B[(r[10],r[0],r[2].replace('Homework ',''),r[5])]=[r[7],copy.deepcopy(OLD[r[7]]),r[4]]
SKIP={(x) for x in ('sm1/old/color_blue.webp',)}
n=0
for s in SW:
    if any(x in s[3] for x in SKIP): continue
    for r in R:
        if hit(s,r):
            k=(r[10],r[0],r[2].replace('Homework ',''),r[5]); a,b=(S+s[3][1:],S+s[4][1:]); B[k][1]=json.loads(json.dumps(B[k][1],ensure_ascii=False).replace(a,b)); n+=1
SUN=S+'site/media/wow-dragon-2/legacy/681ff7772ab5.webp'
K=json.load(open('kart.json')); W=[k[1] for k in K if k[0]=='wow-dragon-2']; suns=[W[i-1] for i in (521,522,528,537,540,541,542,555,558,569,574,575,576)]
import hashlib; assert len({hashlib.md5(open(loc(u),'rb').read()).hexdigest() for u in suns})==1
c=0
for k,v in B.items():
    if k[0]=='wow-dragon-2':
        j=json.dumps(v[1],ensure_ascii=False); q=j
        for u in suns: q=q.replace(S+u[1:],SUN)
        if q!=j: v[1]=json.loads(q); c+=1
print('swap',n,'sun',c)
P=lambda *k:B[k][1]
def rep(k,f,a,b): p=P(*k); assert p[f].count(a)==1,(k,a,p[f].count(a)); p[f]=p[f].replace(a,b)
rep(('sm1',6,'7',8),'html','There are five rooms.','There are six rooms.')
P('sm1',8,'2',7)['questions'][1]['options'][2]['text']='I can swim.'
P('sm1',8,'2',5)['title']='Послушай, что рассказывают о себе ребята и животные, и найди картинку'
q=[x for x in P('sm1',9,'6',7)['pairs'] if x['right']=='We can see lots of trees here.']; q[0]['right']='We can see a little house and flowers here.'
rep(('sm1',3,'7',12),'html','<p><img src="'+S+'site/media/sm1/legacy/82a645a06c34.webp"></p>','')
rep(('sm1',8,'7',1),'html','<p><img src="'+S+'site/media/sm1/u8/vocab_body.webp" alt="" style="max-width:520px"></p>','')
P('sm1',1,'6',8)['questions'][3]['q']='I ___ ice cream.'
z=P('sm1',7,'5',7)['questions']; z[2]['q']='Is Paul reading? — Yes, he ___.'; del z[3]
for x in P('sm2',5,'2',8)['points']:
    if x['text']=='I like those rugs.': x['text']='I like these rugs.'
P('sm2',6,'3',5).pop('image'); P('sm2',5,'3',7).pop('image')
a=[x for x in P('sm2',6,'1',9)['items'] if x['accept']==['ears']][0]['accept']; a+=['ear','an ear']
a=[x for x in P('sm2',1,'4',5)['pairs'] if x['left']=='He plays in the park'][0]; a['left']='He sees his mum'
P('sm2',1,'4',7)['title']='Расскажи историю про Thunder 🎤'; rep(('sm2',1,'4',7),'html','день Громика','день Thunder')
P('sm3',4,'2',4)['questions'][2]['options'][1]['text']='above'
rep(('sm3',4,'7',6),'text','__next to__','__next to|near__'); rep(('sm3',4,'7',6),'text','__near__','__near|next to__')
rep(('sm3',8,'7',2),'material','<p><img src="'+S+'site/media/sm3/u8/reading_wonders_3.webp" alt="Wonders of the world" style="max-width:100%"></p>','')
p=P('sm3',9,'5',5); mk='<p>Можешь записать'; assert p['html'].count(mk)==1
p['html']=p['html'].replace(mk,'<p><b>Шифр:</b></p><p><img src="'+S+'site/media/sm3/u9/cipher_alphabet.webp" alt="" style="max-width:100%"></p><p><b>Послание:</b></p><p><img src="'+S+'site/media/sm3/u9/cipher_text.webp" alt="" style="max-width:100%"></p>'+mk)
h=[k for k in B if k[0]=='holidays' and '10–12' in k[2] and 'advanced' in k[2] and k[1]==1 and k[3]==5][0]
z=P(*h)['questions']; z[0]['q']='She has got a black hat and long dark hair.'; z[1]['q']='He has got short black hair and a black cape.'
ed=[(k,v) for k,v in B.items() if v[1]!=OLD[v[0]]]
def imgs(o): return [m for m in re.findall(r'"(?:image|left_image|right_image)": "([^"]+)"',json.dumps(o))]
for k,v in ed:
    j=json.dumps(v[1],ensure_ascii=False); assert '"@' not in j and '=\\"@' not in j
    old,new=imgs(OLD[v[0]]),imgs(v[1])
    if len(set(new))<len(set(old)): print('СЛИЛИСЬ',k,len(set(old)),len(set(new)))
    if 'pairs' in v[1]: r=[x['right'] for x in v[1]['pairs']]; assert len(set(r))==len(r)
print(len(ed)); 
from collections import Counter; print(Counter(k[0] for k,_ in ed))
J=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"
ids=','.join(f"'{v[0]}'" for _,v in ed)
o=[f"create table classroom_backup_vychitka_e11a_20261223 as select * from classroom_blocks where id in ({ids});","do $q$ declare n int; begin"]
for k,v in ed: o.append(f"update classroom_blocks set payload={J(v[1])} where id='{v[0]}' and payload={J(OLD[v[0]])}; get diagnostics n=row_count; if n<>1 then raise exception 'izmenilsya {v[0]}'; end if;")
o.append("end $q$;"); open('partA.sql','w').write('\n'.join(o)+'\n'); json.dump([[list(k),v[2],v[1]] for k,v in ed],open('partA.json','w'),ensure_ascii=False)
