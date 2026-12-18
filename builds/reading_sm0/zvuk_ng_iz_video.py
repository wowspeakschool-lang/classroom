# -*- coding: utf-8 -*-
"""Вырезаю только носовой звук: с 5,80 (после паузы) до 6,25 — без взрывного «к» на 5,58."""
import numpy as np, wave

with wave.open('zvuk.wav') as w:
    sr = w.getframerate()
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)/32768.0

ot, do = 5.796, 6.252
x = a[int(ot*sr):int(do*sr)].copy()

# мягкие края: 12 мс на входе, 30 мс на выходе
vh, vy = int(0.012*sr), int(0.030*sr)
x[:vh]  *= np.linspace(0, 1, vh)**0.5
x[-vy:] *= np.linspace(1, 0, vy)**0.5

x *= 0.92/np.abs(x).max()          # выравниваю громкость

with wave.open('ng_odin.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((x*32767).astype(np.int16).tobytes())

# проверка: нет ли в первых 60 мс широкополосного всплеска (признак «к»)
win, hop = 320, 80
f = np.fft.rfftfreq(win, 1/sr)
print('длина: %.2f с' % (len(x)/sr))
print(' время  громк  низ/сред   (у «к» отношение < 0.5)')
for i in range((int(0.08*sr)-win)//hop + 1):
    seg = x[i*hop:i*hop+win]*np.hanning(win)
    S = np.abs(np.fft.rfft(seg))
    niz = S[(f>150)&(f<500)].sum(); sred = S[(f>=500)&(f<3000)].sum()
    print('%6.3f  %5.3f  %7.2f' % (i*hop/sr, np.sqrt((seg**2).mean()), niz/max(sred,1e-9)))
