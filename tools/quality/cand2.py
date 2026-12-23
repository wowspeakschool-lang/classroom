import json,re,collections,os,subprocess
from concurrent.futures import ThreadPoolExecutor
exec(open('cand.py').read().split('old=collections')[0]); D=json.load(open('draw.json'))
stop={'a','an','the','to','your','my','up','for','of','in','on','go','get','have','eat','do','with','be','lot','take','at'}
def st(w):
    w=w.lower(); w=re.sub(r'(ies)$','y',w); w=re.sub(r'(oes)$','o',w); w=re.sub(r'(ing|ed|s)$','',w) if len(w)>4 else w; return w[:6]
toks=lambda t:{st(w) for w in re.findall(r"[a-z\-]+",t.lower()) if w not in stop}
rt2=lambda t:{w[:5] for w in re.findall(r'[а-яё]{3,}',t.lower().replace('ё','е'))}
pool=collections.defaultdict(lambda:[set(),set(),''])
for i,t,tr,u,g in rows:
    if '/word-images/' in u or re.search('/media/(spotlight9|spotlight9g|spotlight10g|spotlight11g)/',u): continue
    p=pool[u]; p[0]|=toks(t); p[1]|=rt2(tr); p[2]=p[2] or t
SY={'eraser':'rubber','grandad':'grandpa','cottage':'house','house':'house','wash up':'wash the dishes','clean up':'tidy','box':'box','mug':'cup','bicycle (bike)':'bike'}
out=[]
for u,ws in D:
    t=ws[0][1]; a=toks(t)|toks(SY.get(t,'')); r=set().union(*(rt2(w[2]) for w in ws)); sc=[]
    for v,(b,q,n) in pool.items():
        e=len(a&b); f=len(r&q)
        if (e and f) or f>=2 or (f and len(r)==1 and len(q)==1): sc.append((-(e/max(1,len(a|b))*2+f/max(1,len(r|q))),rank(v),v))
    out.append([u,ws,[[x[2],pool[x[2]][2]] for x in sorted(sc)[:5]]])
json.dump(out,open('cand2.json','w'),ensure_ascii=False)
need={x[0] for o in out for x in o[2]}; miss=[u for u in need if not os.path.exists(path(u))]
with ThreadPoolExecutor(24) as ex: list(ex.map(lambda u:subprocess.run(['curl','-s','-m','30','-o',path(u),u]),miss))
from PIL import Image,ImageDraw,ImageFont
F1=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11); T=112; G=6*T+10
for pg in range(3):
    ch=out[pg*48:pg*48+48]; S=Image.new('RGB',(3*G,16*(T+30)),(150,195,230)); d=ImageDraw.Draw(S)
    for i,(u,ws,c) in enumerate(ch):
        X,Y=i%3*G,i//3*(T+30)
        for k,v in enumerate([u]+[x[0] for x in c]):
            try: im=Image.open(path(v)).convert('RGBA'); im.thumbnail((T-4,T-4)); S.paste(im,(X+k*T,Y),im)
            except Exception: pass
            if k: d.text((X+k*T,Y+T),c[k-1][1][:17],fill=(60,60,120),font=F1)
        d.rectangle((X,Y,X+T-3,Y+T-3),outline='red',width=2); d.text((X+2,Y+T+13),f'{pg*48+i+1}. {ws[0][1]} — {ws[0][2]}'[:70],fill='black',font=F1)
    S.save(f'/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/d{pg+1}.jpg',quality=85)
print(len(miss),sum(1 for o in out if o[2]))
