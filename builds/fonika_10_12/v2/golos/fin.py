src=open('gen.py').read().split("for s,t in L:")[0]
import sys; sys.argv=['x','0','1']; exec(src)
def rd(f): 
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','22050','-ac','1','-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).copy()
for f,o in (('zipA.webm','zip'),('shA.mp3','shh')):
    a=trim(rd(f),22050); print(o,len(a)/22050,hear(a,22050,m),'|',hear(a,22050,B)); syn.save(a,22050,f'out/{o}.mp3')
