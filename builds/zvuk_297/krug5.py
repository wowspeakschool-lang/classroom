# добор: запись должны узнать обе программы. python krug5.py <i>
import json,sys,wave,subprocess,glob,os,numpy as np
i=int(sys.argv[1]); sys.argv=['x']
from faster_whisper import WhisperModel
from piper import PiperVoice, SynthesisConfig
from itog import nn
Z={z['no']:z for z in json.load(open('zameny.json'))}
P=[json.loads(l) for f in glob.glob('syn/p2_*.jsonl') for l in open(f)]
B=sorted(r[0] for r in P if nn(r[1])!=nn(r[2]))
S=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1);M=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=1)
V={s:PiperVoice.load(f'../zvuk/{s}.onnx') for s in('amy','alba')}
F={'bag.':'[[bˈæːɡ]].','zoo.':'[[zzˈuː]].','seasick.':'sea sick.','café.':'cafay.','cafe.':'cafay.'}
def hear(m,a): return ' '.join(x.text.strip() for x in m.transcribe(a,beam_size=5,language='en',temperature=0,condition_on_previous_text=False)[0])
o=open(f'syn/k5_{i}.jsonl','w')
for no in B[i::4]:
    z=Z[no]; e=z['text']; g=z['golos'][-4:].strip('-') ; g='amy' if g.endswith('amy') else 'alba'; g2='alba' if g=='amy' else 'amy'; ok=None; log=[]
    for k,(s,ls) in enumerate([(g,1.0),(g,1.15),(g,1.3),(g,1.0),(g,1.2),(g2,1.0),(g2,1.15),(g2,1.3),(g2,1.0)]):
        t=F.get(e) if s=='amy' and e in F else e.replace('canape','canapé')
        p=f'syn2/k5_{no}_{k}.wav'
        with wave.open(p,'wb') as w: V[s].synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=ls))
        a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
        b=hear(M,a); log.append(b)
        if nn(b)==nn(e) and nn(hear(S,a))==nn(e): ok=[p,s];break
        os.remove(p)
    o.write(json.dumps([no,e,ok,log],ensure_ascii=False)+'\n');o.flush()
