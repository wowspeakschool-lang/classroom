"""Последний согласный до и после чистки (только он), среднее по трём сдвигам"""
import sys,json; from shum import rd44; from phon import *; from vo import rs; from chist import stop,SR
s=sess(1); k,n=int(sys.argv[1]),int(sys.argv[2]); W=[l.split(' ')[0] for l in open('shum.txt')]; W=[w for w in W if not w.startswith('name') and stop(w)]; R=[]
def fm(a,q):
    r=[]
    for z in (0,700,1500):
        L=logits(s,rs(np.r_[np.zeros(z,np.float32),a],SR)); b=ctc(L,q); r.append(min((b-ctc(L,x),nm) for x,nm in nb(q) if (len(x)<len(q) and x==q[:-1]) or (len(x)==len(q) and x[:-1]==q[:-1])))
    return round(float(np.mean([x[0] for x in r])),1),r[1][1]
W=[w for w in W if w in sys.argv[3].split(',')] if len(sys.argv)>3 else W
for w in W[k::n]:
    try: q=ph(w); a=fm(rd44(f'les4/{w}.mp3'),q); b=fm(rd44(f'les5/{w}.mp3'),q); R.append((w,a,b))
    except KeyError: pass
json.dump(R,open(f'f6_{k}.json','w'))
