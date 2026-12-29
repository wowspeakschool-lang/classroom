import sys,wave,re,subprocess,json,numpy as np
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
sys.path.insert(0,'.'); from slova import S
Z='/tmp/claude-0/s/505581203606/scratchpad/'; O=Z+'gg3snd/'; subprocess.run(['mkdir','-p',O])
part,n=int(sys.argv[1]),int(sys.argv[2])
V={k:PiperVoice.load(Z+f'zvuk/{k}.onnx') for k in('alba','amy')}
M=[WhisperModel(m,compute_type='int8',cpu_threads=1) for m in('base.en','small.en')]
nr=lambda t:re.sub(r'[^a-z]','',t.lower().replace('organized','organised'))
def rd(f):
    a=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(a,np.float32)
W=[w for v in S.values() for w,_ in v][part::n]; R={}
for w in W:
    fn=re.sub('[^a-z]+','_',w.lower()); best=None
    for g,ls in(('alba',1.1),('alba',1.1),('alba',1.25),('amy',1.1),('amy',1.1),('amy',1.25)):
        t=w+'.'; f=f'{O}{fn}_{g}_{ls}.wav'
        with wave.open(f,'wb') as o: V[g].synthesize_wav(t,o,syn_config=SynthesisConfig(length_scale=ls))
        a=rd(f); h=[' '.join(s.text for s in m.transcribe(a,beam_size=5,language='en')[0]).strip() for m in M]
        k=sum(nr(x)==nr(w) for x in h)
        if best is None or k>best[0]:
            best=(k,g,h); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-codec:a','libmp3lame','-q:a','3',O+fn+'.mp3'])
        if k==2: break
    R[w]=best; print(w,best,flush=True)
json.dump(R,open(O+f'r{part}.json','w'))
