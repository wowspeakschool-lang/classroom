# -*- coding: utf-8 -*-
import subprocess, wave, os, json
import numpy as np
from faster_whisper import WhisperModel
VAR = {
 'zip': [('zip.','amy'), ('zzip.','amy'), ('zipp.','alba'), ('zzip.','alba'), ('a zip.','amy')],
 'jam': [('jam.','amy'), ('djam.','amy'), ('jyam.','amy'), ('jamm.','alba'), ('a jam.','amy')],
}
MODEL = {'amy': 'amy.onnx', 'alba': 'alba.onnx'}
m = WhisperModel('small.en', device='cpu', compute_type='int8')
os.makedirs('krug3', exist_ok=True)
def sintez(t, g, out):
    p = subprocess.run(['./venv/bin/piper','-m',MODEL[g],'-f',out], input=t.encode(), capture_output=True)
    if p.returncode: raise RuntimeError(p.stderr.decode()[:200])
def slushat(w):
    with wave.open(w) as f:
        a = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16)
    segs,_ = m.transcribe(a.astype(np.float32)/32768.0, language='en', beam_size=5, condition_on_previous_text=False)
    return ' '.join(s.text for s in segs).strip()
for slovo, varianty in VAR.items():
    print('=== %s' % slovo)
    for i,(t,g) in enumerate(varianty,1):
        w='krug3/%s_%d.wav'%(slovo,i); sintez(t,g,w)
        print('  %d. %-8s %-5s → %s' % (i,t,g,slushat(w)))
