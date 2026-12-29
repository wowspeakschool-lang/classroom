import json,sys,wave,subprocess,os,hashlib,numpy as np
i=int(sys.argv[1]); sys.argv=['x']
from faster_whisper import WhisperModel
from piper import PiperVoice, SynthesisConfig
from itog import nn
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1); V={s:PiperVoice.load(f'../zvuk/{s}.onnx') for s in('amy','alba')}
C=[('toy.','amy','[[tʰˈɔɪ]].',(1.0,1.15)),('tents.','amy','[[tʰˈɛntts]].',(1.15,1.0)),('leg.','amy','[[lˈɛːɡ]].',(1.15,1.0)),('bag.','amy','[[bˈæːɡ]].',(1.3,1.4)),('kat.','amy','cat.',(1.0,1.15)),('zoo.','amy','[[zzˈuː]].',(1.3,1.4)),('hall.','amy','[[hˈɔl]].',(1.0,)),
('seasick.','amy','sea sick.',(1.0,1.15)),('café.','alba','café.',(1.0,1.12)),('café.','amy','cafay.',(1.0,)),
("It's my canape!",'alba',"It's my canape!",(1.0,1.12)),("It's a canape.",'alba',"It's a canapé.",(1.0,1.12)),('canape.','alba','canapé.',(1.0,1.12)),('a canape.','alba','a canapé.',(1.0,1.12)),
("It's my canape! I have a kiwi and an apple.",'alba',"It's my canape! I have a kiwi and an apple.",(1.0,1.12)),('Can I have a canape, a juice and a cupcake, please?','alba','Can I have a canape, a juice and a cupcake, please?',(1.0,1.12)),
("It's a canape.",'amy',"It's a canapé.",(1.0,1.12)),('canape.','amy','canapé.',(1.0,1.12)),('a canape.','amy','a canapé.',(1.0,1.12))]
o=open(f'syn/k3_{i}.jsonl','w')
for e,s,t,LS in C[i::4]:
    log=[];ok=None
    for k in range(9):
        ls=LS[k%len(LS)]; p='syn2/k3_'+hashlib.md5((e+s).encode()).hexdigest()[:8]+f'_{k}.wav'
        with wave.open(p,'wb') as w: V[s].synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=ls))
        a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
        h=' '.join(x.text.strip() for x in m.transcribe(a,beam_size=5,language='en',temperature=0,condition_on_previous_text=False)[0]); log.append(h)
        if nn(h).replace('see','sea')==nn(e if e!='kat.' else 'cat').replace('see','sea') or (e=='seasick.' and nn(h) in('seasick',nn('see sick'))): ok=p;break
    o.write(json.dumps([e,s,ok,log],ensure_ascii=False)+'\n');o.flush()
