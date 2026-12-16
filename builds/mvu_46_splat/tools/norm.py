"""Splat 4–6: кадры одного героя — в одну рамку и один масштаб (замечание Анны 16.12: «сначала
расплющенный, потом нормальный» и разный рост на разных экранах).
Исходники — media/mvu_46_splat/hero/<имя>.webp (не меняются), результат — hero/n_<имя>.webp
(новое имя: хранилище не перезаписывает загруженные файлы).
Масштаб внутри группы выравнивается по размеру головы: листы генерировались в разном масштабе."""
import os, glob
from PIL import Image
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'media', 'mvu_46_splat', 'hero')
def crop(p):
    im = Image.open(p).convert('RGBA'); a = im.split()[3].point(lambda v: 255 if v > 24 else 0); return im.crop(a.getbbox())
EAT = 'pizza broccoli icecream fish cake apple banana carrot'.split()
SCALE = {'dragon_wave2': .9, 'granny_stand': .8, 'granny_eat': .8, **{f'granny_eat_{x}': .8 for x in EAT}}
SKIP = {'dragon_crouch', 'dragon_walk2'}   # старые кадры, в уроке не используются
GROUPS = {'dragon': 'dragon_*', 'granny': 'granny_*', 'peng': '[p]*_*'}
for g, pat in GROUPS.items():
    ims = {}
    for f in sorted(glob.glob(os.path.join(H, pat + '.webp'))):
        n = os.path.basename(f)[:-5]
        if n.startswith('n_') or n in SKIP: continue
        im = crop(f); k = SCALE.get(n, 1)
        if k != 1: im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        ims[n] = im
    W = max(i.width for i in ims.values()); Hh = max(i.height for i in ims.values()); m = int(max(W, Hh) * .04)
    for n, im in ims.items():
        c = Image.new('RGBA', (W + 2 * m, Hh + 2 * m), (0, 0, 0, 0)); c.paste(im, (m + (W - im.width) // 2, m + Hh - im.height))
        c.save(os.path.join(H, 'n_' + n + '.webp'), quality=88, method=6)
    print(g, len(ims), 'кадров, холст', (W + 2 * m, Hh + 2 * m), {n: round(i.height / (Hh + 2 * m), 3) for n, i in ims.items() if n in ('dragon_wave1', 'granny_sad', 'ph_stand', 'granny_eat')})
