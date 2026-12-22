# -*- coding: utf-8 -*-
"""Расшифровка живых записей SM0: тест юнита 2 и юнит 3."""
import json, os, subprocess, sys, wave
import numpy as np
from faster_whisper import WhisperModel

KORNI = os.path.dirname(os.path.abspath(__file__))
model = WhisperModel('small.en', device='cpu', compute_type='int8')

def v_massiv(put):
    wav = put.rsplit('.', 1)[0] + '.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', put,
                    '-ar', '16000', '-ac', '1', wav], check=True)
    with wave.open(wav) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    return a.astype(np.float32) / 32768.0

itog = []
for stroka in open(os.path.join(KORNI, 'spisok.txt'), encoding='utf-8'):
    ident, klyuch, put = stroka.rstrip('\n').split('\t')
    fayl = os.path.join(KORNI, 'zvuk', ident + '.' + put.rsplit('.', 1)[1])
    a = v_massiv(fayl)
    segmenty, _ = model.transcribe(a, language='en', beam_size=5)
    tekst = ' '.join(s.text.strip() for s in segmenty).strip()
    itog.append({'id': ident, 'klyuch': klyuch,
                 'slyshno': tekst, 'sek': round(len(a) / 16000, 2)})
    print('%-12s %-18s %5.1f с  %s' % (ident, klyuch, itog[-1]['sek'], tekst[:150]),
          flush=True)

json.dump(itog, open(os.path.join(KORNI, 'rasshifrovka.json'), 'w'),
          ensure_ascii=False, indent=1)
