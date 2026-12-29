"""Слова, которые после чистки узнаются хуже: пробуем мягче - только начало с запасом, только конец слабее."""
import json,glob,re,subprocess,numpy as np,sys,os
from chistka import rd,wr,db_,SR,H
from itog import nm
from faster_whisper import WhisperModel
m=WhisperModel('small.en',compute_type='int8',cpu_threads=1)
R=[json.loads(l) for k in glob.glob('rasp_*.jsonl') for l in open(k)]
X=sorted((r for r in R if r['do']!='-' and nm(r['po'])!=nm(r['t']) and nm(r['do'])!=nm(r['po'])),key=lambda r:r['u'])
E={json.loads(l)['u'] for l in open('gotovo_z.txt')}; X=[r for r in X if r['u'] not in E]
os.makedirs('z',exist_ok=True); p,n=map(int,sys.argv[1:3])
def t(f):
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
    return ' '.join(x.text.strip() for x in m.transcribe(a,beam_size=3,without_timestamps=True)[0])
o=open(f'zapb_{p}.jsonl','w')
for r in X[p::n]:
    a=rd('f/'+r['u'].replace('/','_')); r['res']=None
    for nach,kon in ((90,.7),(90,0),(150,.8)):
        b=a
        if r['vd']:
            c=max(0,int((r['cut']-nach)/1000*SR)); b=a[c:].copy(); k=int(.06*SR); b[:k]*=np.linspace(0,1,k); b=np.concatenate([np.zeros(int(.08*SR)),b])
        if r['pz'] and kon:
            d=db_(b); on=d>-38; e=len(on)-1-int(np.argmax(on[::-1])); s=e
            while s>0 and not (d[max(0,s-6):s]<-38).all(): s-=1
            x=s*H; q=len(b)-x; g=np.concatenate([np.ones(int(.02*SR)),np.linspace(1,.25,max(0,min(q,int(.15*SR))-int(.02*SR)))]); g=np.concatenate([g,np.full(max(0,q-len(g)),.25)])[:q]; b=b.copy(); b[x:]*=kon*g
        elif not r['vd']: continue
        f='z/'+r['u'].replace('/','_'); wr(b.astype(np.float32),f); y=t(f)
        if nm(y)==nm(r['t']): r['res']=(nach,kon); r['o']=f; r['po']=y; break
    o.write(json.dumps(r,ensure_ascii=False)+'\n'); o.flush()
