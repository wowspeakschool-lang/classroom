"""Превью к вопросу 91: два варианта полок библиотеки (а — табличка на краю полки, б — книги с картинками)."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
M = 'media/mvu_79/'
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
WORDS = ['dog', 'frog', 'bird', 'cake', 'egg']
DONE = {'dog', 'bird', 'egg'}           # для примера три слова уже на месте
COL = [(217, 83, 79), (59, 130, 196), (63, 165, 91), (142, 91, 209), (224, 138, 30)]

def base():
    return Image.open(M + 'bg/library.webp').convert('RGBA')

def obj(name, h):
    o = Image.open(M + 'obj/' + name + '.webp').convert('RGBA'); o = o.crop(o.getbbox())
    return o.resize((int(o.width * h / o.height), h), Image.LANCZOS)

def books_on_carpet(im, d, W, H):
    left = [w for w in WORDS if w not in DONE]
    for i, w in enumerate(left):
        f = F(int(H * .034)); tw = d.textlength(w, font=f); bw, bh = tw + H * .05, H * .06
        x, y = W * (.40 + i * .12), H * .88
        d.rounded_rectangle([x - bw / 2, y - bh / 2, x + bw / 2, y + bh / 2], int(H * .012), fill=COL[WORDS.index(w)])
        d.rectangle([x - bw / 2, y - bh / 2, x - bw / 2 + H * .012, y + bh / 2], fill=(0, 0, 0, 60))
        d.text((x, y), w, font=f, fill='white', anchor='mm')

# слоты: (центр x, низ y = верх доски) в долях; левый шкаф
SLOTS = [(.395, .462), (.48, .462), (.565, .462), (.435, .622), (.525, .622)]

def var_a():
    im = base(); W, H = im.size; d = ImageDraw.Draw(im)
    for (x, y), w in zip(SLOTS, WORDS):
        o = obj(w, int(H * .12)); im.alpha_composite(o, (int(W * x - o.width / 2), int(H * y - o.height)))
        pw, ph = W * .072, H * .036; px, py = W * x, H * y + H * .022
        if w in DONE:
            d.rounded_rectangle([px - pw / 2, py - ph / 2, px + pw / 2, py + ph / 2], 6, fill=(236, 190, 70), outline=(150, 100, 20), width=3)
            d.text((px, py), w, font=F(int(H * .026)), fill=(90, 50, 10), anchor='mm')
        else:
            d.rounded_rectangle([px - pw / 2, py - ph / 2, px + pw / 2, py + ph / 2], 6, fill=(210, 170, 90, 150), outline=(150, 100, 20), width=2)
    books_on_carpet(im, d, W, H)
    return im

def var_b():
    im = base(); W, H = im.size; d = ImageDraw.Draw(im)
    for (x, y), w, c in zip(SLOTS, WORDS, COL):
        bw, bh = W * .07, H * .145; x0, y1 = W * x - bw / 2, H * y
        d.rounded_rectangle([x0, y1 - bh, x0 + bw, y1], 8, fill=c, outline=(60, 30, 10), width=3)
        d.rectangle([x0, y1 - bh, x0 + bw * .12, y1], fill=(0, 0, 0, 70))
        d.rounded_rectangle([x0 + bw * .2, y1 - bh * .9, x0 + bw * .92, y1 - bh * .32], 6, fill=(255, 250, 235))
        o = obj(w, int(bh * .5)); im.alpha_composite(o, (int(x0 + bw * .56 - o.width / 2), int(y1 - bh * .88)))
        if w in DONE: d.text((x0 + bw * .56, y1 - bh * .16), w, font=F(int(H * .024)), fill='white', anchor='mm')
    books_on_carpet(im, d, W, H)
    return im

a, b = var_a(), var_b()
def crop(im): W, H = im.size; return im.crop((int(W * .2), 0, int(W * .8), H))
ca, cb = crop(a), crop(b)
s = Image.new('RGB', (ca.width * 2 + 30, ca.height + 70), 'white'); d = ImageDraw.Draw(s)
s.paste(ca.convert('RGB'), (0, 70)); s.paste(cb.convert('RGB'), (ca.width + 30, 70))
d.text((10, 18), 'а — табличка на краю полки', font=F(34), fill='black')
d.text((ca.width + 40, 18), 'б — книги с картинками на обложках', font=F(34), fill='black')
s.save('builds/mvu_79/prevyu/polki_91.png'); print(s.size)
