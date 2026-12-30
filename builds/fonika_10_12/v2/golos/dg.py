# слова на -b -d -g: как было (les4), после чистки 1, мягче 2/3 — что слышит распознавание и длина выдоха
import sys,re; from faster_whisper import WhisperModel; import numpy as np; from vo import rs; from shum import rd44; from chist import clean,SR
m=WhisperModel('small.en',compute_type='int8',cpu_threads=1); sl=lambda t:np.zeros(int(16000*t),np.float32)
for w in sys.argv[1:]:
    a=rd44(f'les4/{w}.mp3'); r=[]
    for l in ('было',1,3):
        b=a if l=='было' else clean(a,w,lev=l)[0]; x=rs(b,SR)
        r.append((l,' '.join(s.text.strip() for s in m.transcribe(np.r_[sl(.3),x,sl(.3),x,sl(.5)],language='en',beam_size=2)[0])))
    print(w,r,clean(a,w)[1],flush=True)
