# -*- coding: utf-8 -*-
"""Распознаём короткие слова SM0 (синтез без точки) и сверяем с задуманным."""
import subprocess, wave, json, sys, os
import numpy as np
from faster_whisper import WhisperModel

m = WhisperModel('small.en', device='cpu', compute_type='int8')

def wav(path):
    out = path + '.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', path,
                    '-ar', '16000', '-ac', '1', out], check=True)
    with wave.open(out) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    os.remove(out)
    return a.astype(np.float32) / 32768.0

itog = []
for line in open(sys.argv[1], encoding='utf-8'):
    slovo = line.split()[0]
    p = 'mp3/%s.mp3' % slovo
    if not os.path.exists(p):
        continue
    segs, _ = m.transcribe(wav(p), language='en', beam_size=5,
                           condition_on_previous_text=False)
    txt = ' '.join(s.text for s in segs).strip()
    chisto = ''.join(ch for ch in txt.lower() if ch.isalpha() or ch == ' ').strip()
    itog.append({'slovo': slovo, 'uslyshano': txt.strip(),
                 'sovpalo': chisto == slovo.lower()})
    print('%-10s → %-28s %s' % (slovo, txt.strip(), '' if chisto == slovo.lower() else '← РАСХОЖДЕНИЕ'))

json.dump(itog, open('raspoznano.json', 'w'), ensure_ascii=False, indent=1)
plohih = [x for x in itog if not x['sovpalo']]
print('\nвсего: %d, расхождений: %d' % (len(itog), len(plohih)))
