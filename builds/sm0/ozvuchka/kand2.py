# -*- coding: utf-8 -*-
"""Кандидаты произношения коротких слов SM0: запись с платформы + новые написания. Аргумент: N k."""
import subprocess, wave, os, json, sys
import numpy as np
from faster_whisper import WhisperModel
N,k=int(sys.argv[1]),int(sys.argv[2])
S={'zip':['zip.','zipp.','Zip!'],'jam':['jam.','jamm.','Jam!'],'jet':['jet.','jett.','Jet!'],
 'sip':['sip.','sipp.','Sip!'],'yak':['yak.','yack.','Yak!'],'vet':['vet.','vett.','Vet!'],
 'cube':['cube.','kyube.','Cube!'],'sock':['sock.','sok.','Sock!']}
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1)
def slushat(w):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',w,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
    s,_=m.transcribe(a,language='en',beam_size=5,condition_on_previous_text=False)
    return ' '.join(x.text for x in s).strip()
out=[]
for n,(sl,nap) in enumerate(S.items()):
    if n%N!=k: continue
    out.append((sl,'platforma','',sl+'.mp3',slushat(sl+'.mp3')))
    for g in ('amy','alba'):
        for j,t in enumerate(nap,1):
            w='%s_%s_%d.wav'%(sl,g,j)
            subprocess.run(['../venv/bin/piper','-m','../%s.onnx'%g,'-f',w],input=t.encode(),capture_output=True,check=True)
            out.append((sl,g,t,w,slushat(w)))
json.dump(out,open('kand_%d.json'%k,'w'),ensure_ascii=False)
for o in out: print(*o,sep=' | ')
