"""лучшая запись каждого слова: W. W. W. → куски по паузам, оценка по звукам, топ — в whisper-проверку (второй проход)"""
import sys,json,os,time,pickle; from vo import *; from words import W
import re
if __name__=="__main__": k,n,lim=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); s=sess(1)
else: k,n,lim=0,1,0
t0=time.time()
OFF={'final':3.0,'u→a':4.5,'u→ɑ':4.5,'u→o':2,'o→ɑ':0,'i→ee':1.5,'uu→ʊ':2,'ʊ→uu':1.5,'ʊ→u':1.5,'θ→f':2,'a→e':1,'t→tʃ':2}
def adj(L,q):
    b=ctc(L,q); r=[]
    for x,nm in nb(q):
        o=OFF.get(nm,0); 
        if nm in('t→d','d→t','p→b','b→p','k→g','g→k','z→s','s→z','v→f') and x[-1]!=q[-1]: o=3
        r.append((b-ctc(L,x)+o,nm))
    m=min(r); return m
def segs(a,sr):
    e,h=env(a,sr); g=e>e.max()*.025; out=[]; st=None; gap=0
    for i,v in enumerate(list(g)+[False]*20):
        if v: st=i if st is None else st; gap=0; en=i
        elif st is not None:
            gap+=1
            if gap>=13:
                if (en-st)*h>.12*sr: out.append(a[max(0,st*h-int(.03*sr)):(en+1)*h+int(.07*sr)])
                st=None
    return out
for w in (W[k::n] if __name__=="__main__" else []):
    f=f'best/{w}.pkl'
    if os.path.exists(f): continue
    if time.time()-t0>lim: break
    try: q=ph(w); [P[x] for x in q]
    except Exception as e: print('нет разбора',w); pickle.dump(None,open(f,'wb')); continue
    C=[]; brit={'o','ɑ'}&set(q)
    T=w[0].upper()+w[1:]; J=[('alba',f'{T}. {T}. {T}.',1.35),('alba',f'{T}! {T}! {T}!',1.5),('amy',f'{T}. {T}. {T}.',1.35)]
    if 'i' in q:
        p=''.join({'g':'ɡ','r':'ɹ','ɑ':'ɑː','ee':'iː','uu':'uː'}.get(x,x) if x!='i' else 'ˈi' for x in q); J+=[('alba',f'[[{p}]]. [[{p}]]. [[{p}]].',1.35),('amy',f'[[{p}]]. [[{p}]]. [[{p}]].',1.35)]
    for v,t,ls in J:
        a,sr=syn.piper(t,v,ls)
        for j,x in enumerate(segs(a,sr)):
            x=trim(x,sr); L=logits(s,rs(x,sr)); m=adj(L,q); C.append((m[0]+(1 if v=='alba' else 0)-(1.5 if v=='amy' and brit else 0),m[1],greedy(L),f'{v}{ls}{"P" if "[" in t else ""}#{j}',x.astype(np.float32),sr))
    C.sort(key=lambda c:-c[0]); pickle.dump(C[:5],open(f,'wb')); print(w,' | '.join(f'{c[3]} {c[0]:.1f} {c[1]} {c[2]}' for c in C[:3]),flush=True)
