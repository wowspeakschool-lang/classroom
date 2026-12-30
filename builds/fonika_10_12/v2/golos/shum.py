import glob,sys,numpy as np; sys.path.insert(0,'/home/user/classroom/builds/zvuk_konec_slova')
from asm import *; from phon import *
import subprocess
def rd44(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','22050','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def env5(a): h=110; n=len(a)//h; r=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1)); return 20*np.log10(r/r.max()+1e-6)
if __name__=='__main__':
    R=[]
    for f in sorted(glob.glob('les4/*.mp3')):
        a=rd44(f); d=env5(a); on=d>-40; s=[]; st=None
        for k,v in enumerate(list(on)+[False]):
            if v and st is None: st=k
            if not v and st is not None: s.append((st*5,k*5,round(float(d[st:k].max())))); st=None
        R.append((f[5:-4],len(d)*5,s))
    for w,n,s in R:
        if '_' not in w or w.startswith('name'): print(w,n,s)
