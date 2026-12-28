import json,copy,os,re
F='/tmp/claude-0/s/329328240487/scratchpad/f4/'; S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; M=S+'site/media/'
R=json.load(open(F+'b.json')); T=json.load(open('/home/user/classroom/builds/gg1/etap6_20261223/tablichki.json')); B={(r[0],r[1],r[2].split()[-1] if r[2].startswith('Home') else 'T',r[3]):r for r in R}
new={}
def P(*k):
    r=B[k]; new.setdefault(k,copy.deepcopy(r[6])); return new[k]
def zam(k,a,b):
    p=P(*k); j=json.dumps(p,ensure_ascii=False); assert a in j,(k,a); new[k]=json.loads(j.replace(a,b)); return new[k]
# 117
q=P('wow-dragon-1',1,'14',7)['questions']; q[0]['image']=M+'wow-dragon-1/new/row_hw14_dino.webp'; q[1]['image']=M+'wow-dragon-1/new/row_hw14_cat.webp'
# 130
w='wow-dragon-2'; old=M+w+'/legacy/aeccdef06700.webp'; t=lambda n:f'{M}{w}/new/ticket_{n}.webp'
for x in P(w,200,'37',7)['questions']:
    assert [o['image'][-17:] for o in x['options']]==['11ac836c7da7.webp','92ff2710dcfe.webp','7115cd6c844a.webp']
    for n,o in enumerate(x['options'],1): o['image']=t(n)
zam((w,200,'37',9),old,t(1))
for b in(2,3,4,5,8): zam((w,200,'39',b),old,t(1))
for n in(1,3,5): 
    for i in P(w,200,'42',8)['items']: i['image']=i['image'].replace(f'hw42_k{n}.webp',f'hw42_k{n}_v2.webp')
for i in P(w,300,'55',6)['groups'][1]['items']: i['image']=i['image'].replace('/legacy/','/new/small_')
# 136
for f in('plug_in','unplug'): zam(('gg3',4,'T',3),f'gg3/u4/{f}.webp',f'gg3/u4/{f}_strelka.webp')
for f in('drawer','tap'): zam(('gg3',7,'T',2),f'gg3/u7/{f}.webp',f'gg3/u7/{f}_strelka.webp')
# 120
g='gg1'
def img(p,key,name,na=''):
    r=re.compile(r'<p><img src="[^"]*'+re.escape(name)+r'"[^>]*></p>'); assert len(r.findall(p[key]))==1,(name,p[key][:200]); p[key]=r.sub(lambda m:na,p[key])
img(P(g,0,'1',1),'html','card_greetings.webp',T['greetings'])
img(P(g,0,'2',1),'html','card_colours.webp')
img(P(g,0,'3',1),'html','card_in_my_bag.webp')
p=P(g,0,'3',10); img(p,'html','look_a_an.webp'); img(p,'html','card_a_an.webp',T['a_an'])
p=P(g,0,'3',12); img(p,'html','look_its_theyre.webp',T['its_theyre']); p['html']=p['html'].replace('посмотри на рамку','посмотри на табличку')
img(P(g,1,'1',1),'html','card_family.webp')
def mat(k,h):
    p=P(*k); p['material']=(p.get('material') or '')+h; p.pop('image',None); return p
p=mat((g,3,'6',7),T['apostrofy']); assert 'используй картинку с правилом' in p['title']; p['title']=p['title'].replace('используй картинку с правилом','правило — в материале задания')
mat((g,4,'7',8),T['possess'])
p=P(g,6,'6',6); p['html']='<p>Правило: <b>before</b> и <b>after</b>.</p>'+T['before_after']
p=P(g,6,'6',9); img(p,'material','before_after.webp',T['before_after']); p['material']=p['material'].replace('<p><b>Правило: before (до) и after (после)</b></p>','')
p=P(g,7,'2',10); assert p['image'].endswith('table_routines.webp'); p.pop('image'); a,b=p['html'].split('</p>',1); p['html']=a+'</p>'+T['routines']+b
p=mat((g,8,'2',10),T['object']); p['title']='Заполни пропуски в предложениях. Правило — в материале задания'
img(P(g,8,'6',8),'html','may_table.webp',T['may'])
mat((g,8,'7',5),B[(g,8,'4',2)][6]['html'])
p=mat((g,8,'7',9),T['question']+'<p></p>'+T['object']); p['title']='Вставь вопросительные слова и местоимения. Правило — в материале задания'
new={k:v for k,v in new.items() if v!=B[k][6]}
FAIL=sorted({u.split('classroom-media/')[1] for v in new.values() for u in re.findall(r'https://[^"\\]+?\.webp',json.dumps(v))}); 
if __name__=='__main__':
    print(len(new)); 
    for k in new: print(k,'image' in B[k][6],'->','image' in new[k])
    print('net fajla',[f for f in FAIL if f.startswith('site/') and not os.path.exists('/home/user/classroom/'+f[5:])])
    J=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"; ids=','.join(f"'{B[k][5]}'" for k in new)
    o=[f"create table classroom_backup_chetyre_20261224 as select * from classroom_blocks where id in ({ids});","do $q$ declare n int; begin"]
    for k,v in new.items(): o.append(f"update classroom_blocks set payload={J(v)} where id='{B[k][5]}' and md5(payload::text)='{B[k][7]}'; get diagnostics n=row_count; if n<>1 then raise exception 'izmenilsya {B[k][5]}'; end if;")
    o.append("end $q$;"); d='/home/user/classroom/builds/kartinki/etap11_20261223/zalit_chetyre_20261224.sql'; open(d,'w').write('\n'.join(o)+'\n'); print(os.path.getsize(d))
    for c,u,h,ws in((g,0,'3',['book','pencil','sandwich']),(g,1,'1',['brother','sister','family'])):
        for r in R:
            if r[0]==c and r[1]==u and r[2]=='Homework '+h and r[3]>1:
                j=re.sub(r'https?://[^"]+','',json.dumps(r[6],ensure_ascii=False)); z=[x for x in ws if re.search(r'\b'+x+r's?\b',j)]
                if z: print(h,r[3],r[4],z,j[:260])
