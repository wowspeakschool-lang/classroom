import sys,pickle,re; from vo import *; from best import segs; import phon; from chist import clean,SR; from asm import res,lev; from shum import rd44; from faster_whisper import WhisperModel; import subprocess
PH={'dog':'dˈɒɡ','log':'lˈɒɡ','did':'dˈɪd','said':'sˈɛd','code':'kˈəʊd','hug':'hˈʌɡ','bug':'bˈʌɡ','cub':'kˈʌb','bed':'bˈɛd','wig':'wˈɪɡ','hide':'hˈaɪd','kid':'kˈɪd','cube':'kjˈuːb','egg':'ˈɛɡ'}
QQ={'said':'s e d','code':'k ou d','hide':'h ai d','cube':'k j uu b','egg':'e g'}
s=sess(1); m=WhisperModel('small.en',compute_type='int8',cpu_threads=1); sl=lambda t:np.zeros(int(16000*t),np.float32)
def fin(a,q):   # последний согласный: нужный против глухого/пропавшего
    r=[]
    for z in (0,900):
        L=logits(s,rs(np.r_[np.zeros(z,np.float32),a],SR)); b=ctc(L,q); r.append(min(b-ctc(L,x) for x,_ in nb(q) if x==q[:-1] or (len(x)==len(q) and x[:-1]==q[:-1])))
    return float(np.mean(r))
def hear(a): x=rs(a/np.abs(a).max()*.6,SR); return ' '.join(t.text.strip() for t in m.transcribe(np.r_[sl(.3),x,sl(.4),x,sl(.5)],language='en',beam_size=2)[0])
for w in sys.argv[1:]:
    p=PH[w]; lg=re.sub(r'([ɒɪɛʌ])(?=[ɡdb]$)',r'\1ː',p); T=w.capitalize(); q=QQ[w].split() if w in QQ else ph(w); J=[]
    for v in ('alba','cori','jenny','hfc','lj','amy','lessac'):
        for t in dict.fromkeys((T+'.',f'[[{p}]].',f'[[{lg}]].')):
            for ls in (1.3,1.55): J.append((v,t,ls))
    C=[]
    def add(a,sr,nm):
        try: b,_=clean(lev(res(trim(a,sr),sr)),w,lev=3)
        except Exception: return
        if .3*SR<len(b)<1.3*SR: C.append([fin(b,q),nm,b])
    for i,t in enumerate((T+'.',f'{T}. {T}. {T}.',f'a {w}.')):
        f=f'w8/{w}_j{i}.mp3'
        subprocess.run(['curl','-s','-m','20','-o',f,'-X','POST','https://tts.api.cloud.yandex.net/speech/v1/tts:synthesize','--data-urlencode','text='+t,'-d','lang=en-US','-d','voice=john','-d','speed=0.8','-d','format=mp3'])
        a=rd44(f); 
        for x in (segs(a,SR) or [a]): add(x,SR,f'john{i}')
    for v,t,ls in J:
        a,sr=syn.piper(t,v,ls); add(a,sr,f'{v} {ls} {t}')
    C.sort(key=lambda c:-c[0]); R=[]; k={}
    for c in C:
        v=c[1].split()[0][:4]
        if k.get(v,0)>=2 or len(R)>=11: continue
        k[v]=k.get(v,0)+1; c.append(hear(c[2])); c.append(re.sub(r'[^a-z]','',c[3].lower()) in (w*2,w)); R.append(c)
    R.sort(key=lambda c:(-c[4],-c[0])); pickle.dump(R,open(f'w8/{w}.pkl','wb')); print(w,[(round(c[0],1),c[1],c[3]) for c in R[:7]],flush=True)
