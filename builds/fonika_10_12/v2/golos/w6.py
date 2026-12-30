import sys,pickle,time,glob; from vo import *; from best import segs,adj; from chist import clean,SR; from asm import res,lev; from shum import rd44
s=sess(1); vo_PV=['amy','alba','jenny','hfc','lessac','cori','lj','ryan']
Q={'it':['i','t'],'thin':['θ','i','n'],'volcano':None,'A':['ei'],'G':['dʒ','ee'],'I':['ai'],'J':['dʒ','ei']}
import phon; phon.SPEC['volcano']='v o l k ei n ou'; Q['volcano']=ph('volcano')
TX={'it':['It. It. It.','[[ˈɪt]]. [[ˈɪt]]. [[ˈɪt]].'],'thin':['Thin. Thin. Thin.','[[θˈɪn]]. [[θˈɪn]]. [[θˈɪn]].'],'volcano':['Volcano. Volcano.','[[vɒlkˈeɪnəʊ]]. [[vɒlkˈeɪnəʊ]].'],'A':['[[ˈeɪ]]. [[ˈeɪ]]. [[ˈeɪ]].'],'G':['[[dʒˈiː]]. [[dʒˈiː]]. [[dʒˈiː]].'],'I':['[[ˈaɪ]]. [[ˈaɪ]]. [[ˈaɪ]].'],'J':['[[dʒˈeɪ]]. [[dʒˈeɪ]]. [[dʒˈeɪ]].']}
KO={'it':'It. It. It.','thin':'Thin. Thin. Thin.','volcano':'Volcano. Volcano.','A':'A. A. A.','G':'G. G. G.','I':'I. I. I.','J':'J. J. J.'}
def mm(a,q): return float(np.mean([adj(logits(s,rs(np.r_[np.zeros(z,np.float32),a],SR)),q)[0] for z in (0,1100)]))
def add(C,a,sr,q,w,nm):
    x=lev(res(a,sr)); 
    try: b,rep=clean(x,w if len(w)>1 else 'oh')
    except Exception as e: print(nm,e); return
    if not .25*SR<len(b)<1.6*SR: return
    C.append([mm(b,q),nm,b,greedy(logits(s,rs(b,SR))),rep,round(len(b)/SR,2)])
def run(V,ws,tag):
    for w in ws:
        q=Q[w]; C=[]
        for v in V:
            if v=='john':
                for f in sorted(glob.glob(f'sk5/{w}_*.mp3')):
                    a=rd44(f); S_=segs(a,SR)
                    if f.split('_')[1][0]=='1' and w in('A','G','I','J'): S_=S_[:1]
                    for x in S_: add(C,x,SR,q,w,'john '+f[4:-4])
            elif v[:2] in('bf','af','bm'):
                for t in ([KO[w]] if w!='volcano' else ['Volcano.']):
                    a,sr=koko(t,v,.75)
                    for x in (segs(a,sr) or [a]): add(C,x,sr,q,w,v)
            else:
                for t in TX[w]:
                    a,sr=syn.piper(t,v,1.4)
                    for j,x in enumerate(segs(a,sr) or [a]): add(C,x,sr,q,w,f'{v}{"P" if t[0]=="[" else ""}{j}')
        C.sort(key=lambda c:-c[0]); pickle.dump(C,open(f'w6/{w}_{tag}.pkl','wb')); print(w,tag,[(round(c[0],1),c[1],c[3],c[5]) for c in C[:5]],flush=True)
run(sys.argv[2].split(','),sys.argv[1].split(','),sys.argv[3])
