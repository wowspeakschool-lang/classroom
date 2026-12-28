import sys, wave, numpy as np
from faster_whisper import WhisperModel
n,k=int(sys.argv[1]),int(sys.argv[2])
import glob
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=1)
for f in sorted(glob.glob('z/*.wav'))[k::n]:
    w=wave.open(f); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    s,_=m.transcribe(a,language='en',beam_size=5)
    t=' '.join(x.text.strip() for x in s); slovo=f[2:-4].split('_')[0]
    ok=''.join(c for c in t.lower() if c.isalpha())==slovo.lower()
    print(('ok ' if ok else 'XX ')+f[2:-4],'|',t,flush=True)
