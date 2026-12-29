"""Неузнанные слова (<0.8): ещё три темпа, лучший по распознаванию (среднее по двум разным паузам) → retry/<key>.mp3"""
import sys,json,re,difflib,subprocess,numpy as np
sys.path.insert(0,'/home/user/classroom/tools'); from trainer_tts import engine
import sherpa_onnx as s; from piper_tts import PiperVoice
a,b=(int(x) for x in sys.argv[1].split('/'))
W='sherpa-onnx-whisper-base.en/base.en-'; r=s.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',num_threads=1)
t=PiperVoice.load('pi/vits-piper-en_GB-alba-medium/en_GB-alba-medium.onnx'); ph=lambda x:re.sub(r"[^a-zəɪʊɛæɑɒɔʌɜɐθðʃʒŋɹɡʤʧ]",'',''.join(sum(t.phonemize(x),[])))
def dedup(h):
    w=h.split(); return w[0] if len(w)>3 and len(set(w))<=2 else h
def score(w,sr,x):
    q=[];hh=[]
    for p,e in((.25,.4),(.6,1)):
        st=r.create_stream(); st.accept_waveform(sr,np.concatenate([np.zeros(int(p*sr)),w,np.zeros(int(e*sr))]).astype('float32')); r.decode_stream(st); h=dedup(st.result.text.strip()); hh.append(h); q.append(difflib.SequenceMatcher(None,ph(x),ph(h) if h else '').ratio())
    return round(sum(q)/2,2),hh
A=sorted(x for i in range(1,5) for x in json.load(open(f'asrE_{i}.json')) if x[3]<.8)[a-1::b]; o=[]
say=None
for k,x,_,_ in A:
    w0=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'emma/{k}.mp3','-ar','24000','-ac','1','-f','f32le','-'],capture_output=True).stdout,'float32')
    best=('1.1',)+score(w0,24000,x)+(None,); old=best[1]
    if old<.9:
        for sp in(1.0,.92,1.2):
            say=say or {}; 
            if sp not in say: say[sp]=engine('.',sp)[0]
            w=say[sp](x); m=np.abs(w).max(); i=np.where(np.abs(w)>.015*m)[0]; w=w[max(0,i[0]-960):i[-1]+1920]/m*.85; w[-480:]*=np.linspace(1,0,480)
            z=score(w,24000,x)
            if z[0]>best[1]+.05: best=(str(sp),)+z+(w,)
        if best[3] is not None: subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','-','-b:a','48k',f'retry/{k}.mp3'],input=best[3].astype('float32').tobytes(),check=True)
    o.append([k,x,old,best[0],best[1],best[2]])
json.dump(o,open(f'retry_{a}.json','w'),ensure_ascii=False); print(a,len(o))
