"""Все короткие записи синтеза: найти «вдох» перед словом и призвук в конце, почистить по варианту А (29.12.2026)."""
import json,os,sys,numpy as np
from concurrent.futures import ProcessPoolExecutor
from chistka import rd,wr,db_,SR,H
def nizk(x):   # доля низких частот (голос): у призвука её почти нет
    if len(x)<256: return 0
    F=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2; f=np.fft.rfftfreq(len(x),1/SR)
    return float(F[(f>80)&(f<900)].sum()/(F[f>80].sum()+1e-9))
def one(x):
    f='f/'+x[0].replace('/','_')
    try: a=rd(f)
    except Exception: return None
    if len(a)<3000: return dict(u=x[0],t=x[1],g=x[3],n=x[4],bad='pusto')
    db=db_(a); i=int(np.argmax(db>-20)); j=i; fl=float(np.median(db[:12])); th=min(-38,max(-58,(float(np.median(db[:20])) if i>30 else -70)+6))
    while j>0 and not (db[max(0,j-4):j]<th).all(): j-=1
    vd=fl>-56 and j*5>=90
    b=a
    if vd:
        b=a[max(0,j*H-int(.03*SR)):].copy(); k=int(.025*SR); b[:k]*=np.linspace(0,1,k); b=np.concatenate([np.zeros(int(.08*SR)),b])
    d=db_(b); on=d>-38; seg=[]; s=None
    for k,v in enumerate(list(on)+[False]):
        if v and s is None: s=k
        if not v and s is not None:
            if seg and s-seg[-1][1]<10: seg[-1][1]=k
            else: seg.append([s,k])
            s=None
    seg=[q for q in seg if q[1]-q[0]>=3]; pz=False; L=0
    if len(seg)>1:
        q=seg[-1]; L=float(d[q[0]:q[1]].max()); w=nizk(b[q[0]*H:q[1]*H])
        pz=(q[0]-seg[-2][1])*5>=50 and (q[1]-q[0])*5<=260 and -30<L<-9 and w<.45
        if pz:
            st=q[0]*H; c=b[:st+int(.07*SR)].copy(); t=len(c)-st; p=min(t,int(.015*SR))
            c[st:]*=0.5*np.concatenate([np.ones(p),np.linspace(1,0,t-p)**1.5]); b=np.concatenate([c,np.zeros(int(.12*SR))])
    r=dict(u=x[0],t=x[1],v=x[2],g=x[3],n=x[4],vd=vd,pz=pz,cut=j*5 if vd else 0,fl=round(fl),L=round(L,1))
    if vd or pz:
        o=f'c/{x[0].replace("/","_")}'; wr(b,o); r['o']=o
    return r
if __name__=='__main__':
    os.makedirs('c',exist_ok=True); L=json.load(open('vse.json')); p,n=map(int,sys.argv[1:3]); L=[x for x in L if os.path.exists('f/'+x[0].replace('/','_'))][p::n]
    with ProcessPoolExecutor(4) as e: R=[r for r in e.map(one,L,chunksize=20) if r]
    json.dump(R,open(f'pach_{p}.json','w'),ensure_ascii=False); print(len(R),'vdoh',sum(r.get('vd',0) for r in R),'prizvuk',sum(r.get('pz',0) for r in R))
