import json,sys,wave,os
sys.argv=['x','0','1']+sys.argv[1:]
from faster_whisper import WhisperModel
from piper import PiperVoice, SynthesisConfig
import numpy as np,subprocess
from sverka import n
i=int(sys.argv[3])
P={'bag.':['[[bˈæɡ]].','[[bˈæːɡ]].','[[bˈæɡə]].'],'peas.':['[[pˈiːz]].','[[pˈiːzz]].','[[pˈiːːz]].'],'toy.':['[[tˈɔɪ]].','[[tˈɔːɪ]].','[[tʰˈɔɪ]].'],
'ride.':['[[ɹˈaɪd]].','[[ɹˈaːɪd]].','[[ɹˈaɪdd]].'],'leg.':['[[lˈɛɡ]].','[[lˈɛːɡ]].','[[lˈeɡ]].'],'hall.':['[[hˈɔːl]].','[[hˈɔːːl]].','[[hˈɔl]].'],
'canape.':['[[kˈænəpˌeɪ]].','[[kˈænəpeɪ]].','can a pay.'],"a canape.":['[[ɐ kˈænəpˌeɪ]].','[[ɐ kˈænəpeɪ]].'],"It's my canape!":["It's my [[kˈænəpˌeɪ]]!"],"It's a canape.":["It's a [[kˈænəpˌeɪ]]."],
'seasick.':['[[sˈiːsˌɪk]].','sea sick.','sea-sick.'],'zoo.':['[[zˈuː]].','[[zzˈuː]].','[[zˈuːː]].'],'tents.':['[[tˈɛnts]].','[[tʰˈɛntts]].'],'café.':['[[kˈæfeɪ]].','cafay.','[[kˈafeɪ]].'],
"Flash writes 'Stop'.":['Flash writes: Stop.','Flash writes, stop.'],'see a dolphin.':['[[sˈiː ɐ dˈɒlfɪn]].','to see a dolphin.'],'berry next to the nest.':['[[bˈɛɹi]] next to the nest.'],'kat.':['cat.','[[kʰˈæt]].'],'a knot.':['[[ɐ nˈɒt]].']}
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1); V={s:PiperVoice.load(f'../zvuk/{s}.onnx') for s in('amy','alba')}
o=open(f'syn/k2_{i}.jsonl','w'); os.makedirs('syn2',exist_ok=True)
for e in list(P)[i::4]:
    for s in V:
        for j,t in enumerate(P[e]):
            for ls in (1.0,1.15,1.3):
                p=f"syn2/{abs(hash((e,s,j,ls)))}.wav"
                with wave.open(p,'wb') as w: V[s].synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=ls))
                a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
                h=' '.join(x.text.strip() for x in m.transcribe(a,beam_size=5,language='en',temperature=0,condition_on_previous_text=False)[0])
                o.write(json.dumps([e,s,t,ls,p,h],ensure_ascii=False)+'\n'); o.flush()
