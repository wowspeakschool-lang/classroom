"""Картинки ВУ 10–12 из презентации Анны → media/mvu_1012_splat (webp). Запуск: python3 media_prep.py <папка ppt/media>"""
import os, sys
from PIL import Image
SRC = sys.argv[1]
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(H, '..', '..', 'media', 'mvu_1012_splat')
def src(i):
    for e in ('png', 'jpg'):
        p = os.path.join(SRC, f'image{i}.{e}')
        if os.path.exists(p): return Image.open(p)
def save(im, name, mx=900, q=82):
    im = im.copy(); im.thumbnail((mx, mx)); p = os.path.join(OUT, name + '.webp'); os.makedirs(os.path.dirname(p), exist_ok=True)
    im.save(p, 'WEBP', quality=q); print(name, im.size, im.mode)
def trim(im, pad=.04, th=8):
    im = im.convert('RGBA'); bb = im.getchannel('A').point(lambda a: 255 if a > th else 0).getbbox(); im = im.crop(bb)
    w, h = im.size; p = int(max(w, h) * pad); c = Image.new('RGBA', (w + 2 * p, h + 2 * p), (0, 0, 0, 0)); c.paste(im, (p, p)); return c
# фоны
save(src(55).convert('RGB'), 'bg/street', 1600, 80)
save(src(18).convert('RGB'), 'bg/theft', 1600, 80)
save(src(17).convert('RGB'), 'bg/lab_dark', 1600, 80)
save(src(40).convert('RGB'), 'bg/interrogation', 1200, 80)
save(src(60).convert('RGB'), 'bg/lineup', 1600, 82)
save(src(20).convert('RGB'), 'obj/key_found', 900, 82)
# лаборатория до и после: одна основа, улики поверх (координаты — слайд 7, увеличены в 1,6 раза)
base = src(25).convert('RGBA'); W, Hh = base.size
def lab(items):
    im = base.copy()
    for i, cx, cy, w, rot in items:
        o = trim(src(i)); o = o.resize((int(W * w), int(W * w * o.height / o.width)), Image.LANCZOS)
        if rot: o = o.rotate(rot, expand=True, resample=Image.BICUBIC)
        im.alpha_composite(o, (int(W * cx - o.width / 2), int(Hh * cy - o.height / 2)))
    return im.convert('RGB')
# доли основы: перчатки у левого края на полу, маска/очки на столе, кепка на столе справа, конфета под столом
A = [(29, .045, .86, .09, 0), (29, .095, .885, .09, 0), (30, .15, .88, .10, 0), (38, .63, .555, .085, 0)]
B = [(31, .045, .86, .09, 0), (31, .11, .875, .09, 0), (28, .63, .565, .11, 0), (35, .50, .55, .07, 8), (33, .62, .86, .05, 63)]
save(lab(A), 'bg/lab_a', 1100, 84); save(lab(B), 'bg/lab_b', 1100, 84)
# улики и прочие предметы
for i, n in [(38, 'mask'), (28, 'glasses'), (32, 'gloves'), (35, 'cap'), (34, 'candy'), (36, 'detective'), (41, 'monitor'),
             (54, 'safe'), (59, 'safe_open'), (57, 'padlock'), (62, 'formula'), (61, 'fireworks'), (44, 'a_flag'), (45, 'a_cake'),
             (51, 'a_yes'), (11, 'wow'), (27, 'magnifier')]:
    save(trim(src(i)), 'obj/' + n, 900, 86)
save(src(50).convert('RGB'), 'obj/a_lab', 600, 84); save(src(52).convert('RGB'), 'obj/a_farm', 600, 84)

save(trim(src(22), th=200), 'obj/key', 900, 86)
