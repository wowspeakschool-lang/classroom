# -*- coding: utf-8 -*-
"""Проверяем, помогает ли точка: синтезируем слово без точки и с точкой, распознаём."""
import subprocess, wave, os, json
import numpy as np
from faster_whisper import WhisperModel

SLOVA = [('zip','amy'), ('vet','alba'), ('tube','alba'), ('shop','amy'), ('five','amy'),
         ('park','alba'), ('ring','amy'), ('kick','alba'), ('sock','alba'), ('jam','amy'),
         ('jet','amy'), ('dance','alba'), ('cube','alba'), ('ship','amy'), ('she','alba'),
         ('tree','alba'), ('sing','amy'), ('chin','alba')]
MODEL = {'amy': 'amy.onnx', 'alba': 'alba.onnx'}
m = WhisperModel('small.en', device='cpu', compute_type='int8')
os.makedirs('proby', exist_ok=True)

def sintez(tekst, golos, out):
    p = subprocess.run(['./venv/bin/piper', '-m', MODEL[golos], '-f', out],
                       input=tekst.encode(), capture_output=True)
    if p.returncode:
        raise RuntimeError(p.stderr.decode()[:200])

def slushat(wav_path):
    with wave.open(wav_path) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    segs, _ = m.transcribe(a.astype(np.float32) / 32768.0, language='en',
                           beam_size=5, condition_on_previous_text=False)
    return ' '.join(s.text for s in segs).strip()

itog = []
for slovo, golos in SLOVA:
    row = {'slovo': slovo, 'golos': golos}
    for metka, tekst in (('bez', slovo), ('tochka', slovo + '.')):
        w = 'proby/%s_%s.wav' % (slovo, metka)
        sintez(tekst, golos, w)
        row[metka] = slushat(w)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w,
                        '-codec:a', 'libmp3lame', '-q:a', '4',
                        'proby/%s_%s.mp3' % (slovo, metka)], check=True)
    pom = '✔ точка помогла' if row['tochka'].lower().strip('.!?').replace('.','') == slovo.lower() \
          and row['bez'].lower().strip('.!?').replace('.','') != slovo.lower() else ''
    itog.append(row)
    print('%-7s %-5s без точки → %-22s с точкой → %-22s %s' %
          (slovo, golos, row['bez'], row['tochka'], pom))

json.dump(itog, open('proby.json', 'w'), ensure_ascii=False, indent=1)
