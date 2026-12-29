# подбор чистой записи: python podbor.py <i> <n>. Уже готовая -> тот же голос -> другой голос; проверка small.en
import json,sys,os,re,wave,subprocess,hashlib,numpy as np
from faster_whisper import WhisperModel
from piper import PiperVoice, SynthesisConfig
from sverka import n
i,N=int(sys.argv[1]),int(sys.argv[2]); T=json.load(open('t2.json')); K={}
for f,t in T.items():
    if t['st'] in ('есть','синтез') : K.setdefault((t['e'],t['v']),t.get('new'))
AMY=set('map earth soup tube tail shop shopping shoes bank trauzers lamp mouth hair cook whale cute sailing skiing mouse town museum chef grey shorts short'.split())
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1); V={}
def v(name):
    s='amy' if name.endswith('amy') else 'alba'
    if s not in V: V[s]=PiperVoice.load(f'../zvuk/{s}.onnx')
    return V[s]
def hear(a):
    s=list(m.transcribe(a,beam_size=5,language='en',temperature=0,condition_on_previous_text=False)[0]); return ' '.join(x.text.strip() for x in s)
def wav16(p): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
vy=f'syn/r{i}.jsonl'; got={tuple(json.loads(l)[:2]) for l in open(vy)} if os.path.exists(vy) else set()
o=open(vy,'a')
for (e,g),new in sorted(K.items(),key=str)[i::N]:
    if (e,g) in got: continue
    if len(e)>150: continue
    r=None; slysh=[]
    if new:
        h=hear(wav16('snd/'+re.sub(r'[/%]','_',new)))
        if n(h)==n(e): r=['есть',new,h]
        slysh.append('было:'+h)
    w=e.lower().strip(' .!?'); txt=e if w!='cook' else 'kuhk.'; g0=g or 'en_US-amy'
    if w in AMY or w=='cook': g0='en_US-amy'
    g1='en_GB-alba' if g0.endswith('amy') else 'en_US-amy'
    if not r:
        for gg,ls in [(g0,1.0),(g0,1.12),(g0,1.0),(g0,1.2),(g0,1.12),(g1,1.0),(g1,1.12),(g1,1.0),(g1,1.2)]:
            p='syn/'+hashlib.md5(f'{e}{gg}'.encode()).hexdigest()[:10]+f'_{len(slysh)}.wav'
            with wave.open(p,'wb') as wf: v(gg).synthesize_wav(txt,wf,syn_config=SynthesisConfig(length_scale=ls))
            h=hear(wav16(p)); slysh.append(gg[-4:]+':'+h)
            if n(h)==n(e): r=['синтез',p,h,gg,ls]; break
            os.remove(p)
    o.write(json.dumps([e,g,r,slysh],ensure_ascii=False)+'\n'); o.flush()
