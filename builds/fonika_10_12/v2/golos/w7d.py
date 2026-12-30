import sys,pickle,time,glob; from vo import *; from best import segs,adj; from chist import clean,SR; from asm import res,lev; from shum import rd44
s=sess(1); vo_PV=['amy','alba','jenny','hfc','lessac','cori','lj','ryan']
Q={'it':['i','t'],'thin':['θ','i','n'],'volcano':None,'A':['ei'],'G':['dʒ','ee'],'I':['ai'],'J':['dʒ','ei']}
import phon; phon.SPEC['volcano']='v o l k ei n ou'; Q['volcano']=ph('volcano'); Q['dog']=['d','o','g']
TX={'it':['It. It. It.','[[ˈɪt]]. [[ˈɪt]]. [[ˈɪt]].'],'thin':['Thin. Thin. Thin.','[[θˈɪn]]. [[θˈɪn]]. [[θˈɪn]].'],'volcano':['Volcano. Volcano.','[[vɒlkˈeɪnəʊ]]. [[vɒlkˈeɪnəʊ]].'],'A':['[[ˈeɪ]]. [[ˈeɪ]]. [[ˈeɪ]].'],'G':['[[dʒˈiː]]. [[dʒˈiː]]. [[dʒˈiː]].'],'I':['[[ˈaɪ]]. [[ˈaɪ]]. [[ˈaɪ]].'],'J':['[[dʒˈeɪ]]. [[dʒˈeɪ]]. [[dʒˈeɪ]].']}
KO={'it':'It. It. It.','thin':'Thin. Thin. Thin.','volcano':'Volcano. Volcano.','A':'A. A. A.','G':'G. G. G.','I':'I. I. I.','J':'J. J. J.'}
def mm(a,q): return float(np.mean([adj(logits(s,rs(np.r_[np.zeros(z,np.float32),a],SR)),q)[0] for z in (0,1100)]))
def add(C,a,sr,q,w,nm):
    x=lev(res(a,sr)); 
    try: b,rep=clean(x,w if len(w)>1 else 'oh',lev=3)
    except Exception as e: print(nm,e); return
    if not .25*SR<len(b)<1.6*SR: return
    C.append([mm(b,q),nm,b,greedy(logits(s,rs(b,SR))),rep,round(len(b)/SR,2)])
PH={'dog':'dˈɒɡ','it':'ˈɪt','thin':'θˈɪn','volcano':'vɒlkˈeɪnəʊ','A':'ˈeɪ','G':'dʒˈiː','I':'ˈaɪ','J':'dʒˈeɪ'}
SP={'dog':'Dog','A':'Ay','G':'Gee','I':'Eye','J':'Jay','it':'It','thin':'Thin','volcano':'Volcano'}
w,V,tag=sys.argv[1:4]; q=Q[w]; C=[]
for v in V.split(','):
    if v[0] in 'ab' and v[1:2] in('f','m') and v[2]=='_':
        J=[(koko(p+e,v,sp,ph),f'{v} {sp}{"P" if ph else ""}{e}') for p,ph in ((PH[w],True),(SP[w],False)) for e in ('.','!') for sp in (.7,.85)]
    else: J=[(syn.piper(p+'.',v,ls),f'{v} {ls} {p}') for p in (f'[[{PH[w]}]]',SP[w]) for ls in (1.25,1.5)]
    for (a,sr),nm in J: add(C,trim(a,sr),sr,q,w,nm)
C.sort(key=lambda c:-c[0]); pickle.dump(C,open(f'w6/{w}_{tag}.pkl','wb')); print(w,tag,[(round(c[0],1),c[1],c[3],c[5]) for c in C[:6]],flush=True)
