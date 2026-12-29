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
A=sorted(x for i in range(1,5) for x in json.load(open(f"retry_{i}.json")) if x[4]<.7)[a-1::b]; o=[]
from kokoro_onnx import Kokoro
K=Kokoro("kokoro.onnx","voices.bin"); E=K.get_voice_style("bf_emma"); I=K.get_voice_style("bf_isabella")
import os,trainer_tts
class F:
    pass

def mk(style,sp):
    from kokoro_onnx import Kokoro as C
    import inspect
    def f(x):
        old=C.create
        def cr(self,t,voice,speed,**k): return old(self,t,voice=style,speed=speed,**k)
        return x
    return f
import re as _r
gph=lambda q: K.tokenizer.phonemize(q,'en-gb') if q.strip() else ''
def gen(x,v,sp):
    if '[[' not in x: return K.create(x,voice=v,speed=sp,lang='en-gb')[0]
    p=[z if i%2 else gph(z.strip()) if _r.search(r'\w',z) else z.strip() for i,z in enumerate(_r.split(r'\[\[(.*?)\]\]',x))]
    return K.create(_r.sub(r' +([.,!?])',r'\1',' '.join(z for z in p if z)),voice=v,speed=sp,lang='en-gb',is_phonemes=True)[0]
for k,x,old,sp0,cur,hh in A:
    best=(sp0,cur,hh,None)
    for name,v in(('m30',.7*E+.3*I),('m50',.5*E+.5*I)):
        for sp in(1.0,1.15):
            w=gen(x,v.astype('float32'),sp); m=np.abs(w).max(); i=np.where(np.abs(w)>.015*m)[0]; w=w[max(0,i[0]-960):i[-1]+1920]/m*.85; w[-480:]*=np.linspace(1,0,480)
            z=score(w,24000,x)
            if z[0]>best[1]+.08: best=(name+'@'+str(sp),)+z+(w,)
    if best[3] is not None: subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','24000','-ac','1','-i','-','-b:a','48k',f'retry2/{k}.mp3'],input=best[3].astype('float32').tobytes(),check=True)
    o.append([k,x,cur,best[0],best[1],best[2]])
json.dump(o,open(f'retry2_{a}.json','w'),ensure_ascii=False); print(a,len(o))
