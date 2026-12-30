"""Рассказ теста голосом Kokoro (Piper длинные тексты читает как робот - Анна, 30.12.2026).
pip install kokoro-onnx; модель и голоса - huggingface onnx-community/Kokoro-82M-v1.0-ONNX (onnx/model.onnx, voices/bf_emma.bin ...).
python k.py <юнит> bf_emma 0.88 2 : абзац целиком, между абзацами 0,75 с, проверка двумя моделями whisper."""
import sys,json,re,subprocess,numpy as np,time,difflib,os
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
n,v,sp=int(sys.argv[1]),sys.argv[2],float(sys.argv[3])
if not os.path.exists('voices.npz'): np.savez('voices.npz',**{x:np.fromfile(x+'.bin',np.float32).reshape(-1,1,256) for x in('bf_emma','bf_isabella','bm_george','bm_fable')})
K=Kokoro('model.onnx','voices.npz')
T=json.load(open(f'/home/user/classroom/builds/gg4/wb/u{n}/u{n}.json'))['listening']; A=[]; t0=time.time()
for ab in [x.strip() for x in T.split('\n') if x.strip()]:
    a,sr=K.create(ab,voice=v,speed=sp,lang='en-gb'); A+=[a,np.zeros(int(.75*sr),np.float32)]
x=np.concatenate([np.zeros(int(.3*sr),np.float32)]+A); f=f'u{n}_{v}'
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-17:TP=-1.5','-ar','44100','-codec:a','libmp3lame','-q:a','2',f+'.mp3'],input=x.astype(np.float32).tobytes(),check=True)
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f+'.mp3','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
W=lambda t:re.sub(r"[^a-z0-9 ]",'',t.lower().replace('’','').replace("'",'').replace('\n',' ').replace('practises','practices').replace('é','e')).split()
for m in('base.en','small.en')[:int(sys.argv[4])]:
    h=' '.join(s.text for s in WhisperModel(m,compute_type='int8',cpu_threads=2).transcribe(a,beam_size=5,language='en')[0]); p,q=W(T),W(h)
    print(n,v,m,round(len(x)/sr),'с',[(' '.join(p[i:j]),' '.join(q[k:l])) for o,i,j,k,l in difflib.SequenceMatcher(None,p,q).get_opcodes() if o!='equal'],flush=True)
