import json,pickle,numpy as np; from vo import rs; from faster_whisper import WhisperModel; from chist import SR
O=json.load(open('opt5.json')); m=WhisperModel('small.en',compute_type='int8',cpu_threads=2); sl=lambda t:np.zeros(int(16000*t),np.float32)
E={}
import sys
for w,V in O.items():
    if w not in sys.argv[1]: continue
    V=[f'{a}:{b}' for a,b in V]; V=V+[x for x in E.get(w,[]) if x not in V]
    for x in V:
        t,i=x.split(':'); c=pickle.load(open(f'w6/{w}_{t}.pkl','rb'))
        if int(i)>=len(c): continue
        c=c[int(i)]; a=rs(c[2]/np.abs(c[2]).max()*.6,SR); r=[' '.join(s.text.strip() for s in m.transcribe(z,language='en',beam_size=1)[0]) for z in (np.r_[sl(.3),a,sl(.5)],np.r_[sl(.2),a,sl(.3),a,sl(.3),a,sl(.4)])]
        print(w,x,c[1],r,flush=True)
