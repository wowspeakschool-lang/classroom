# python rasp.py <модель> <список> <i> <n> <выход.jsonl> — можно прерывать и продолжать
import sys,json,subprocess,os,re,numpy as np
from faster_whisper import WhisperModel
mod,sp,i,n,vy=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
gotovo=set()
if os.path.exists(vy): gotovo={json.loads(l)[0] for l in open(vy)}
fs=[f for f in open(sp).read().split('\n') if f][i::n]
m=WhisperModel(mod,device='cpu',compute_type='int8',cpu_threads=1)
with open(vy,'a') as o:
    for f in fs:
        if f in gotovo: continue
        p='snd/'+re.sub(r'[/%]','_',f)
        b=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout
        a=np.frombuffer(b,np.float32)
        if len(a)<800: o.write(json.dumps([f,None,round(len(a)/16000,2),0,0])+'\n'); continue
        s,_=m.transcribe(a,beam_size=1 if 'base' in mod else 5,language='en',temperature=0,condition_on_previous_text=False)
        s=list(s)
        o.write(json.dumps([f,' '.join(x.text.strip() for x in s),round(len(a)/16000,2),round(float(np.abs(a).max()),3),round(min([x.avg_logprob for x in s] or [0]),2)])+'\n'); o.flush()
