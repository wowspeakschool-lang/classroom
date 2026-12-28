# -*- coding: utf-8 -*-
"""Склеиваем пробы в один mp3 на слово: варианты подряд с паузой."""
import subprocess, os, wave, struct
NABOR = {
 'zip':  [('как сейчас (Эми, без точки)', 'mp3/zip.mp3'),
          ('Эми с точкой',   ('zip.',  'amy')),
          ('британский голос с точкой', ('zip.', 'alba'))],
 'jam':  [('как сейчас (Эми, без точки)', 'mp3/jam.mp3'),
          ('Эми с точкой',   ('jam.',  'amy')),
          ('британский голос с точкой', ('jam.', 'alba'))],
 'shop': [('как сейчас (Эми, без точки)', 'mp3/shop.mp3'),
          ('Эми с точкой',   ('shop.', 'amy')),
          ('написание shawp, Эми', ('shawp.', 'amy')),
          ('британский голос с точкой', ('shop.', 'alba'))],
 'tube': [('как сейчас (британский, без точки)', 'mp3/tube.mp3'),
          ('Эми с точкой',   ('tube.', 'amy'))],
 'cube': [('как сейчас (британский, без точки)', 'mp3/cube.mp3'),
          ('тот же голос, но с точкой', ('cube.', 'alba'))],
}
MODEL = {'amy': 'amy.onnx', 'alba': 'alba.onnx'}
os.makedirs('dlya_anny', exist_ok=True)

def wav_iz(src, out):
    if isinstance(src, tuple):
        t, g = src
        p = subprocess.run(['./venv/bin/piper', '-m', MODEL[g], '-f', out],
                           input=t.encode(), capture_output=True)
        if p.returncode:
            raise RuntimeError(p.stderr.decode()[:200])
    else:
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src,
                        '-ar', '22050', '-ac', '1', out], check=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out,
                    '-ar', '22050', '-ac', '1', out + '.n.wav'], check=True)
    os.replace(out + '.n.wav', out)

for slovo, varianty in NABOR.items():
    chasti = []
    for i, (_, src) in enumerate(varianty, 1):
        w = 'dlya_anny/%s_%d.wav' % (slovo, i)
        wav_iz(src, w)
        chasti.append(w)
    pauza = 'dlya_anny/pauza.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi',
                    '-i', 'anullsrc=r=22050:cl=mono', '-t', '0.8', pauza], check=True)
    spisok = 'dlya_anny/%s.txt' % slovo
    with open(spisok, 'w') as f:
        for i, c in enumerate(chasti):
            if i:
                f.write("file '%s'\n" % os.path.basename(pauza))
            f.write("file '%s'\n" % os.path.basename(c))
    out = 'dlya_anny/Проба %s.mp3' % slovo
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat',
                    '-safe', '0', '-i', os.path.basename(spisok),
                    '-codec:a', 'libmp3lame', '-q:a', '4', os.path.basename(out)],
                   cwd='dlya_anny', check=True)
    print('%s: %d вариантов → %s' % (slovo, len(varianty), out))
    for i, (opis, _) in enumerate(varianty, 1):
        print('   %d. %s' % (i, opis))
