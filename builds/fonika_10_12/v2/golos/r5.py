import sys,json,re,glob,os; from faster_whisper import WhisperModel; from phon import rd
import numpy as np
k,n=int(sys.argv[1]),int(sys.argv[2]); T=json.load(open('texts.json')); A=json.load(open('/home/user/classroom/builds/fonika_10_12/v2/dz/audio.json'))
L=[(f.replace('les4','les5'),f,t) for f,t in T.items()]
for f,(c,*t) in A.items():
    if c=='f': continue
    L.append((f'dz5/{f}.mp3',f'dz4/{f}_2.mp3' if os.path.exists(f'dz4/{f}_2.mp3') else f'dz/{f}.mp3',' '.join(t if c=='l' else t*2 if c=='w' else [t[0]])))
m=WhisperModel('small.en',compute_type='int8',cpu_threads=1); N=lambda s:re.sub(r'[^a-z]+','',s.lower())
h=lambda f:' '.join(x.text.strip() for x in m.transcribe(np.r_[np.zeros(4000,np.float32),rd(f),np.zeros(6000,np.float32)],language='en',beam_size=2)[0])
R=[]
for new,old,t in L[k::n]:
    x=h(new); 
    if N(x)!=N(t): R.append((new,t,'СТАЛО',x,'БЫЛО',h(old)))
json.dump(R,open(f'r5_{k}.json','w'),ensure_ascii=False)
