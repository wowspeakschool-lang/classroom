import json,re,wave,sys,os,subprocess,numpy as np
from piper import PiperVoice,SynthesisConfig
from faster_whisper import WhisperModel
from chistka import rd,wr
import pach; from itog import nm
B=json.load(open('B.json')); W=sorted({(r['t'],r['v']) for r in B}); p,n=map(int,sys.argv[1:3]); W=W[p::n]
m=[WhisperModel(k,compute_type='int8',cpu_threads=1) for k in('base.en','small.en')]; os.makedirs('n',exist_ok=True); V={}
def t(k,f):
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
    return ' '.join(x.text.strip() for x in m[k].transcribe(a,beam_size=1,temperature=0,without_timestamps=True)[0])
for w,v in W:
    best=None
    for vv in (v,'en_US-amy' if 'GB' in v else 'en_GB-alba'):
        if vv not in V: V[vv]=PiperVoice.load(f'../tts/{vv}-medium.onnx')
        for k in range(14):
            f=f'n/{re.sub("[^a-z]+","_",w.lower())}{vv[-4:]}_{k}'
            with wave.open(f+'.wav','wb') as o: V[vv].synthesize_wav(w,o,syn_config=SynthesisConfig(length_scale=[1,1.05,.95][k%3]))
            subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f+'.wav','-q:a','4',f+'.mp3']); os.makedirs('f',exist_ok=True)
            u='nov_'+f[2:]+'.mp3'; os.replace(f+'.mp3','f/'+u); r=pach.one([u,w,vv,'',1]); g=r.get('o') or 'f/'+u
            if nm(t(0,g))==nm(w) and nm(t(1,g))==nm(w):
                q=(r['vd']+r['pz'],); 
                if best is None or q<best[0]: best=(q,g,vv)
                if q==(0,): break
        if best: break
    print(json.dumps([w,v,best[1] if best else None,best[2] if best else None]),flush=True)
