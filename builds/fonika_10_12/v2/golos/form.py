import sys,parselmouth,numpy as np; from vo import *
def F(a,sr):
    """форманты в самой громкой части с голосом: медиана 40% кадров вокруг пика энергии"""
    s=parselmouth.Sound(np.asarray(a,float),sr); f=s.to_formant_burg(0.01,5,5500 ,0.025,50); I=s.to_intensity(100,0.01); 
    t=[x for x in f.ts()]; e=np.array([I.get_value(x) or 0 for x in t]); e=np.nan_to_num(e); k=e.argmax(); L=[i for i in range(len(t)) if e[i]>e[k]-6 and abs(t[i]-t[k])<.06]
    g=lambda n:np.nanmedian([f.get_value_at_time(n,t[i]) for i in L]); return g(1),g(2)
if __name__=='__main__':
    for v in sys.argv[1:]:
        r=[]
        for w in ('Sam','man','map','tap','hat','bed','cup','box','stop'):
            a,sr=(syn.piper(w+'.',v,1.35) if v in PV+['cori','lj'] else koko(w+'.',v,.75)); x=F(trim(a,sr),sr); r.append(f'{w} {x[0]:.0f}/{x[1]:.0f}')
        print(v,' '.join(r),flush=True)
