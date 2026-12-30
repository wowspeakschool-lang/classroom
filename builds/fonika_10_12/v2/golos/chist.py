"""Чистка записи: «вдох» до слова, шум в паузах, лишний выдох после конечной t k p d g b (вариант А, утверждён 29.12)."""
import re,numpy as np
from scipy.signal import butter,sosfilt
SR=22050; H=110
_hp=butter(2,70,'hp',fs=SR,output='sos')
def env(a):
    n=len(a)//H; r=np.sqrt((a[:n*H].reshape(n,H)**2).mean(1)); r=np.convolve(r,np.ones(3)/3,'same'); return 20*np.log10(r/r.max()+1e-6)
STOP=re.compile(r'([tdpbg]|ck|[^c]k)e?$'); NE=re.compile(r'(th|ng|sh|ch|gh|ph|e[dg]e)$')
def stop(w): w=re.sub(r"[^a-z]","",w.lower()); return bool(STOP.search(w)) and not NE.search(w) and len(w)>1
def soft(w): return re.match(r'[fshvzwmnlry]|th|ch|c[ei]|x',w.lower()) is not None
def groups(d,th=-38,gap=24):   # куски речи, разделённые паузой ≥120 мс
    on=d>th; s=[]; st=None
    for k,v in enumerate(list(on)+[False]):
        if v and st is None: st=k
        if not v and st is not None:
            s.append([st,k]); st=None
    s=[q for q in s if q[1]-q[0]>=2]; g=[]
    for q in s:
        if g and q[0]-g[-1][-1][1]<gap: g[-1].append(q)
        else: g.append([q])
    return g
LEV=[None,(70,.6),(100,.8),(130,1)]   # 0 — конец не трогать, 1 — вариант А, дальше мягче
def one(a,first,last,rep,lev=1):   # один кусок речи без пауз
    d=env(a); i=int(np.argmax(d>-18)); 
    lim=-40 if soft(first) else -30
    j=i
    while j>0 and d[j-1]>lim: j-=1
    if j*5>(60 if not soft(first) else 120): rep.append(f'вдох {j*5}')
    b=a[max(0,j*H-int(.012*SR)):].copy(); k=int(.008*SR); b[:k]*=np.linspace(0,1,k)
    d=env(b); e=int(np.where(d>-36)[0][-1])+1
    if stop(last) and LEV[lev]:
        ms,g0=LEV[lev]; v=int(np.where(d>-6)[0][-1])
        if e-v>8:
            r=d[v:e]; c=None   # смычка: провал ≥8 дБ перед взрывом
            for x in range(1,len(r)-5):
                if r[x]==r[max(0,x-3):x+4].min() and r[x+1:].max()-r[x]>=8 and r[x]<-14 and (c is None or r[x]<r[c]): c=x
            if c is not None:
                pk=c+int(np.argmax(r[c:])); s=pk
                while s>c and r[s-1]>r[pk]-12: s-=1
                st=(v+s)*H; L=(e-v-s)*5; n=min(int(ms/1000*SR),len(b)-st)
                if L>=30:
                    h=int(.4*n); g=np.concatenate([np.ones(h),np.linspace(1,0,n-h)**1.3]); b=b[:st+n].copy(); b[st:]*=g0*g
                    rep.append(f'выдох {L}→{min(L,ms)}'); return b
    n=min(len(b),e*H+int(.05*SR)); b=b[:n].copy(); q=int(.07*SR); b[-q:]*=np.linspace(1,0,q)**1.5; return b
GLUH=re.compile(r'([tp]|ck|k)e?$')
def clean(a,text,rep=None,lev=None):   # lev=None — глухому концу мягко (3), звонкому сильно (1)
    if lev is None: lev=3 if GLUH.search(re.sub(r'[^a-z]+$','',text.lower())) else 1
    rep=rep if rep is not None else []; a=sosfilt(_hp,a).astype(np.float32); d=env(a); G=groups(d)
    # отбросить тихие посторонние куски, стоящие отдельно
    K=[]
    for x,g in enumerate(G):
        if max(d[q[0]:q[1]].max() for q in g)<-22 and not (K and g[0][0]-K[-1][-1][1]<40): rep.append(f'мусор {(g[-1][1]-g[0][0])*5}'); continue
        K.append(g)
    P=[re.findall(r"[A-Za-z']+",x) for x in re.split(r'[.!?,;:—–]+',text)]; P=[x for x in P if x]
    out=[]; 
    # склеить взрыв, отделённый длинной смычкой, с предыдущим словом
    M=[]
    for g in K:
        if M and (g[-1][1]-g[0][0])*5<=260 and d[g[0][0]:g[-1][1]].max()<-7 and g[0][0]-M[-1][-1][1]<40: M[-1]+=g
        else: M.append(g)
    ok=len(P)==len(M); W=sum(P,[]) or ['x']
    for i,g in enumerate(M):
        s=max(0,g[0][0]*H-int(.03*SR)); e=min(len(a),g[-1][1]*H+int(.09*SR))
        if i and s<pe: s=pe
        f=P[i][0] if ok else (W[0] if i==0 else 's'); l=P[i][-1] if ok else (W[-1] if i==len(M)-1 else 'x')
        if i: out.append(np.zeros(max(int(.1*SR),g[0][0]*H-M[i-1][-1][1]*H-int(.05*SR)),np.float32))
        out.append(one(a[s:e],f,l,rep,lev)); pe=e
    return np.concatenate([np.zeros(int(.09*SR),np.float32)]+out+[np.zeros(int(.12*SR),np.float32)]).astype(np.float32),rep
