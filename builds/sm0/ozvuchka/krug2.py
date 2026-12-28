# -*- coding: utf-8 -*-
"""Второй круг: слова, которым точка не помогла. Пробуем написание и голос."""
import subprocess, wave, os, json
import numpy as np
from faster_whisper import WhisperModel

VAR = {
 'zip':  [('zip.','amy'), ('zipp.','amy'), ('zihp.','amy'), ('zip.','alba')],
 'tube': [('tube.','alba'), ('tube.','amy'), ('toob.','amy'), ('tyoob.','amy')],
 'shop': [('shop.','amy'), ('shopp.','amy'), ('shawp.','amy'), ('shop.','alba')],
 'jam':  [('jam.','amy'), ('jamm.','amy'), ('jahm.','amy'), ('jam.','alba')],
 'cube': [('cube.','alba'), ('cube.','amy'), ('kyoob.','amy'), ('kewb.','amy')],
 'sock': [('sock.','alba'), ('sock.','amy'), ('sok.','amy'), ('sawk.','amy')],
}
MODEL = {'amy': 'amy.onnx', 'alba': 'alba.onnx'}
m = WhisperModel('small.en', device='cpu', compute_type='int8')
os.makedirs('krug2', exist_ok=True)

def sintez(tekst, golos, out):
    p = subprocess.run(['./venv/bin/piper', '-m', MODEL[golos], '-f', out],
                       input=tekst.encode(), capture_output=True)
    if p.returncode:
        raise RuntimeError(p.stderr.decode()[:200])

def slushat(w):
    with wave.open(w) as f:
        a = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16)
    segs, _ = m.transcribe(a.astype(np.float32)/32768.0, language='en',
                           beam_size=5, condition_on_previous_text=False)
    return ' '.join(s.text for s in segs).strip()

itog = {}
for slovo, varianty in VAR.items():
    itog[slovo] = []
    print('\n=== %s' % slovo)
    for i, (tekst, golos) in enumerate(varianty, 1):
        w = 'krug2/%s_%d.wav' % (slovo, i)
        sintez(tekst, golos, w)
        uslyshano = slushat(w)
        chisto = ''.join(c for c in uslyshano.lower() if c.isalpha())
        ok = chisto == slovo
        itog[slovo].append({'nomer': i, 'napisanie': tekst, 'golos': golos,
                            'uslyshano': uslyshano, 'ok': ok})
        print('  %d. %-8s %-5s → %-22s %s' % (i, tekst, golos, uslyshano, '✔' if ok else ''))

json.dump(itog, open('krug2.json', 'w'), ensure_ascii=False, indent=1)
