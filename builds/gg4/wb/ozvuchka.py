import sys,wave,re,subprocess,json,os,numpy as np
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
p,n=map(int,sys.argv[1:3]); Z='../zvuk/'
V={k:PiperVoice.load(Z+k+'.onnx') for k in('alba','amy')}
M=[WhisperModel(m,compute_type='int8',cpu_threads=1) for m in('base.en','small.en')]
D={'organized':'organised','favorite':'favourite','color':'colour','jewelry':'jewellery','theater':'theatre','practice':'practise','center':'centre','neighbor':'neighbour'}
def nr(t):
    t=t.lower()
    for a,b in D.items(): t=t.replace(a,b)
    return re.sub('[^a-z0-9]','',t)
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
out=open(f'r{p}.jsonl','a'); done={json.loads(l)['f'] for l in open(f'r{p}.jsonl')}
for t,v,f,u in json.load(open('L.json'))[p::n]:
    if f in done: continue
    g0=v.split('-')[1]; best=None; short=len(t)<25
    P=[(g0,1.1),(g0,1.1),(g0,1.25),('amy' if g0=='alba' else 'alba',1.1),('amy' if g0=='alba' else 'alba',1.2)] if short else [(g0,1.1),(g0,1.1)]
    for i,(g,ls) in enumerate(P):
        w=f'w/{f}_{i}.wav'
        with wave.open(w,'wb') as o: V[g].synthesize_wav(t,o,syn_config=SynthesisConfig(length_scale=ls))
        a=rd(w); h=[]
        for m in M:
            h.append(' '.join(s.text for s in m.transcribe(a,beam_size=5,language='en')[0]).strip())
        k=sum(nr(x)==nr(t) for x in h)
        if best is None or k>best['k']: best=dict(k=k,g=g,h=h,w=w,f=f,t=t,u=u,ls=ls)
        if k==2: break
    out.write(json.dumps(best,ensure_ascii=False)+'\n'); out.flush()
