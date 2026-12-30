import json,wave,re,subprocess,sys,numpy as np,difflib
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
n=int(sys.argv[1]); b={0:13,1:12,3:13,5:13}[n]
V=PiperVoice.load('../zvuk/alba.onnx'); M=[WhisperModel(m,compute_type='int8',cpu_threads=1) for m in('base.en','small.en')]
W=lambda t:re.sub(r"[^a-z0-9 ]",'',t.lower().replace('’','').replace("'",'').replace('seventeen','17').replace('é','e').replace('practises','practices')).split()
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
def sr_(s,h): return difflib.SequenceMatcher(None,''.join(W(s)),''.join(W(h))).ratio()
T=json.load(open(f'/home/user/classroom/builds/gg4/wb/u{n}/u{n}.json'))['listening']; A=[]; plo=[]
for ab in T.split('\n'):
    if not ab.strip(): continue
    for s in re.split(r'(?<=[.!?])\s+',ab.strip()):
        best=None
        for d,ls in enumerate((1.18,1.18,1.25,1.12,1.3)):
            w=f'rass/t{n}.wav'
            with wave.open(w,'wb') as o: V.synthesize_wav(s,o,syn_config=SynthesisConfig(length_scale=ls))
            with wave.open(w) as o: sr=o.getframerate(); a=np.frombuffer(o.readframes(o.getnframes()),np.int16)
            x=rd(w); h=[' '.join(q.text for q in m.transcribe(x,beam_size=5,language='en')[0]).strip() for m in M]; k=sum(sr_(s,y) for y in h)
            if best is None or k>best[0]: best=(k,a,h)
            if k>1.96: break
        A+=[best[1],np.zeros(int(.45*sr),np.int16)]
        if best[0]<1.96: plo.append((s,best[2],round(best[0],2)))
    A.append(np.zeros(int(.7*sr),np.int16))
x=np.concatenate([np.zeros(int(.4*sr),np.int16)]+A); f=f'rass/gg4_u{n}_test_b{b}'
with wave.open(f+'.wav','wb') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(x.tobytes())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f+'.wav','-af','loudnorm=I=-17:TP=-1.5','-ar','44100','-codec:a','libmp3lame','-q:a','3',f+'.mp3'],check=True)
print(n,round(len(x)/sr),'с, неясных',len(plo))
for q in plo: print('  ',q)
