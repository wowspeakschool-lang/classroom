import sys; k,n,lim=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); A=list(sys.argv)
import time,os,pickle,json; from vo import *; sys.argv=['x','0','1','0']; from best import segs,adj; import score; from score import S
t0=time.time(); s=sess(1); h=S('small.en',1); score.W=[x for x in score.W if x not in('son','see')]
WL='book box took noon hop cub nut jam kid chip sip thin look wig nod bone hole go do who hides your some van code pig pit sit'.split()
for w in WL[k::n]:
    if os.path.exists(f'best2/{w}.pkl'): continue
    if time.time()-t0>lim: break
    q=ph(w); T=w[0].upper()+w[1:]; C=[]
    for v,t,sp in [('alba',f'{T}. {T}. {T}. {T}.',1.35),('alba',f'{T}? {T}. {T}!',1.6),('alba',f'{T}, {T}, {T}.',1.5),('jenny',f'{T}. {T}. {T}.',1.35),('lessac',f'{T}. {T}. {T}.',1.4),('amy',f'{T}. {T}. {T}. {T}.',1.5)]:
        if v in('amy','lessac') and {'o','ɑ'}&set(q): continue
        a,sr=syn.piper(t,v,sp) if v in PV else koko(t,v,sp)
        for x in (segs(a,sr) if v in PV else [a]):
            if len(x)<.1*sr: continue
            x=trim(x,sr); L=logits(s,rs(x,sr)); m=adj(L,q); C.append((m[0]+(1 if v=='alba' else 0),m[1],greedy(L),v+str(sp),x.astype(np.float32),sr))
    C.sort(key=lambda c:-c[0]); R=[]
    for c in C[:3]:
        m,l,x=h.margin(rs(c[4],c[5]),w); R.append((min(c[0],3)+max(-6,min(m,3)),round(c[0],1),c[1],round(m,1),x,c[2],c[3],c[4],c[5]))
    R.sort(key=lambda r:-r[0]); pickle.dump(R,open(f'best2/{w}.pkl','wb')); print(round(R[0][0],1),w,*R[0][1:7],flush=True)
