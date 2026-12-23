"""Этап 11, картинки SM1, SM0 и пропись Reading: правки без генерации. python3 skript_sm1.py [имя…]
Берёт исходники из media/, кладёт новые файлы рядом, старые не трогает."""
import os, sys, math, urllib.request
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../media') + '/'
S = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
Q = 90
KRASNYJ = (226, 48, 48)

def O(p): return Image.open(R + p).convert('RGB')
def save(im, p):
    os.makedirs(os.path.dirname(R + p), exist_ok=True); im.save(R + p, 'WEBP', quality=Q, method=6); print(p, im.size)
def belyj(im, t=250):
    """фон, связанный с краем, - в чистый белый"""
    a = np.array(im); m = (a.min(2) >= t).astype(np.uint8); h, w = m.shape
    p = np.pad(m, 1, constant_values=1); ff = np.zeros((h + 4, w + 4), np.uint8); cv2.floodFill(p, ff, (0, 0), 2)
    a[p[1:-1, 1:-1] == 2] = 255; return Image.fromarray(a)
def ramka(im, t=247):
    a = np.array(im).min(2) < t; y = np.where(a.sum(1) > 1)[0]; x = np.where(a.sum(0) > 1)[0]; return x[0], y[0], x[-1] + 1, y[-1] + 1
def pole(im, d=.08, obrez=True):
    """по предмету + белое поле 8 % от большей стороны"""
    im = belyj(im); im = im.crop(ramka(im)) if obrez else im; k = round(max(im.size) * d); c = Image.new('RGB', (im.width + 2 * k, im.height + 2 * k), 'white'); c.paste(im, (k, k)); return c
def uv(im, s):
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
def vyrez(im, t=240, kraj=2, vyp=False):
    """предмет с белого листа -> RGBA без белой каймы"""
    a = np.array(im.convert('RGB')); m = (a.min(2) >= t).astype(np.uint8); h, w = m.shape
    p = np.pad(m, 1, constant_values=1); ff = np.zeros((h + 4, w + 4), np.uint8); cv2.floodFill(p, ff, (0, 0), 2)
    k = (p[1:-1, 1:-1] != 2).astype(np.uint8)
    n, l, st, _ = cv2.connectedComponentsWithStats(k); k = np.isin(l, [i for i in range(1, n) if st[i, 4] > 60]).astype(np.uint8)
    if vyp:   # тарелка, стакан: край белый на белом, берём выпуклую оболочку
        y, x = np.where(k); k = cv2.fillConvexPoly(np.zeros_like(k), cv2.convexHull(np.dstack([x, y])[0].astype(np.int32)), 1)
    if kraj: k = cv2.erode(k, np.ones((3, 3), np.uint8), iterations=kraj)
    al = cv2.GaussianBlur(k * 255., (0, 0), .8)
    # цвет края берём изнутри предмета, чтобы не было белой каймы
    ins = cv2.erode(k, np.ones((3, 3), np.uint8)); b = cv2.inpaint(a, ((ins == 0) & (al > 0)).astype(np.uint8), 2, cv2.INPAINT_TELEA)
    o = Image.fromarray(np.dstack([b, al.astype(np.uint8)]), 'RGBA'); return o.crop(o.getbbox())
def ten(c, x0, y0, x1, y1, sila=90, bl=6, cvet=(60, 40, 20)):
    """мягкая тень-эллипс на картинке c"""
    m = Image.new('L', c.size, 0); ImageDraw.Draw(m).ellipse((x0, y0, x1, y1), fill=sila); m = m.filter(ImageFilter.GaussianBlur(bl)); c.paste(Image.new('RGB', c.size, cvet), (0, 0), m)
def cvet(im, hue, s=1., v=1., vg=1., tol=None):
    """перекраска цветных мест (серое и белое не трогаем); hue 0-360"""
    a = np.array(im); h = cv2.cvtColor(a, cv2.COLOR_RGB2HSV).astype(float); w = np.clip((h[..., 1] - 25) / 45, 0, 1)[..., None]
    n = h.copy(); n[..., 0] = hue / 2; n[..., 1] = np.clip(h[..., 1] * s, 0, 255); n[..., 2] = np.clip(255 * (h[..., 2] / 255) ** vg * v, 0, 255)
    b = cv2.cvtColor(n.astype(np.uint8), cv2.COLOR_HSV2RGB); return Image.fromarray((b * w + a * (1 - w)).round().astype(np.uint8))
def garm(a, m, it=400):
    """гладкая заливка дыры m по её краям (уравнение Лапласа, с пирамидой)"""
    a = a.astype(np.float32); h, w = m.shape
    if min(h, w) > 24:
        k = (~m).astype(np.float32); s = (max(2, w // 2), max(2, h // 2)); ks = cv2.resize(k, s, interpolation=cv2.INTER_AREA)
        b = cv2.resize(a * k[..., None], s, interpolation=cv2.INTER_AREA) / np.maximum(ks, 1e-3)[..., None]
        b = cv2.resize(garm(b, ks < .01, it), (w, h), interpolation=cv2.INTER_LINEAR); a = np.where(m[..., None], b, a)
    else: a = np.where(m[..., None], a[~m].mean(0) if (~m).any() else 200, a)
    ker = np.float32([[0, 1, 0], [1, 0, 1], [0, 1, 0]]) / 4
    for _ in range(it // 8 if min(h, w) > 200 else it): a = np.where(m[..., None], cv2.filter2D(a, -1, ker, borderType=cv2.BORDER_REPLICATE), a)
    return a
def dyra(im, box, mask_poly):
    """стереть многоугольник гладкой заливкой, глядя только внутрь box"""
    x0, y0, x1, y1 = box; a = np.array(im); m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon(mask_poly, fill=1); m = np.array(m)[y0:y1, x0:x1] > 0
    g = garm(a[y0:y1, x0:x1], m); g += np.random.default_rng(1).normal(0, .8, g.shape[:2] + (1,)) * m[..., None]; a[y0:y1, x0:x1] = np.clip(g, 0, 255).round(); return Image.fromarray(a)
def strelka(d, a, b, cvet, sh, gol):
    dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy); ux, uy = dx / l, dy / l; h = (b[0] - ux * gol * 1.6, b[1] - uy * gol * 1.6); px, py = -uy, ux
    d.line([a, h], fill=cvet, width=sh); d.polygon([(h[0] + px * gol, h[1] + py * gol), (h[0] - px * gol, h[1] - py * gol), b], fill=cvet)
def strelki(im, L, k=1.):
    """красные стрелки с белой обводкой, сглаженные"""
    z = 4; c = Image.new('RGBA', (im.width * z, im.height * z), (255, 255, 255, 0)); d = ImageDraw.Draw(c)
    for cv, sh, g in (((255, 255, 255, 255), 16, 15), (KRASNYJ + (255,), 8, 10)):
        for a, b in L: strelka(d, (a[0] * z, a[1] * z), (b[0] * z, b[1] * z), cv, round(sh * k * z), g * k * z)
    c = c.resize(im.size, Image.LANCZOS); im = im.copy(); im.paste(c, (0, 0), c); return im
def imya(im, t, cx, cy, size):
    """имя на белой плашке, центр cx, cy"""
    z = 3; f = ImageFont.truetype(F, size * z); w = f.getlength(t) + size * z * .8; h = size * z * 1.45; p = Image.new('RGBA', (round(w), round(h)), (0, 0, 0, 0)); d = ImageDraw.Draw(p)
    d.rounded_rectangle((3, 3, p.width - 4, p.height - 4), radius=h * .3, fill='white', outline=(70, 70, 90), width=2 * z); d.text((p.width / 2, p.height / 2), t, font=f, fill=(25, 25, 35), anchor='mm')
    p = p.resize((p.width // z, p.height // z), Image.LANCZOS); im.paste(p, (round(cx - p.width / 2), round(cy - p.height / 2)), p)
def sotri(im, *b):
    for x in b: im.paste('white', x)
    return im

J = {}
def job(f): J[f.__name__] = f; return f

@job
def smell(): save(pole(sotri(O('sm1/legacy/9dace9a4a412.webp'), (0, 225, 16, 330))), 'sm1/new/u1_smell.webp')
@job
def look():
    im = belyj(sotri(O('sm1/legacy/6fbc9faae947.webp'), (0, 180, 27, 310))); c = Image.new('RGB', (im.width + 12, im.height), 'white'); c.paste(im, (0, 0)); a = np.array(c)
    # локоть был срезан краем кадра: докругляем
    ys = [y for y in range(150, 290) if im.getpixel((481, y))[2] < 235]; y0, y1 = ys[0], ys[-1]
    for y in range(y0, y1 + 1):
        t = (y - y0) / max(1, y1 - y0); n = 5 * math.sin(math.pi * t); s = a[y, 478].astype(float)
        for i in range(12): k = np.clip(n - i, 0, 1); a[y, 482 + i] = s * k + 255 * (1 - k)
    save(pole(Image.fromarray(a)), 'sm1/new/u1_look.webp')
@job
def listen(): save(pole(sotri(O('sm1/legacy/b73a1825b0e6.webp'), (368, 200, 370, 250), (357, 313, 370, 340))), 'sm1/new/u1_listen.webp')
@job
def bike(): save(pole(sotri(O('sm1/u5/act_ride_bike.webp'), (0, 95, 40, 165))), 'sm1/u5/act_ride_bike_v2.webp')
@job
def girl_hi():
    a = np.array(O('sm1/legacy/42c98ee56e4e.webp')); b = a[:250, 312:].astype(int); m = cv2.dilate((b[..., 2] >= b[..., 0] - 2).astype(np.uint8), np.ones((2, 2), np.uint8)) > 0
    b[m] = 255; a[:250, 312:] = b; a[:, 474:] = 255
    save(pole(Image.fromarray(a)), 'sm1/new/u5_girl_hello.webp')
@job
def pole_zveri():
    for p, q in (('sm1/u7/pic_rabbit.webp', 'sm1/u7/pic_rabbit_v2.webp'), ('gg1/u5/coll_ride_horse.webp', 'sm1/u3/horse_v2.webp'), ('sm1/old/u3_hw2_snake.webp', 'sm1/new/u3_snake.webp')): save(pole(O(p), obrez='rabbit' not in p), q)
@job
def ryukzaki():
    b = O('sm1/u1/school_bag.webp')
    for n, h, s, v, g in (('green', 128, .92, .92, .95), ('purple', 276, .82, .95, .85), ('red', 357, .97, 1., .95)): save(cvet(b, h, s, v, g), f'sm1/u1/school_bag_{n}.webp')
@job
def toes():
    k = 1.45; im = uv(belyj(O('sm1/u8/body_toes.webp')), k); L, T = 60, 110; c = Image.new('RGB', (im.width + L + 100, im.height + T + 30), 'white'); c.paste(im, (L, T))
    tip = [((61, 19), (0, -1)), ((130, 30), (.05, -1)), ((176, 54), (.3, -1)), ((210, 84), (.65, -1)), ((242, 121), (1.1, -1))]; o = []
    for (x, y), (dx, dy) in tip:
        l = math.hypot(dx, dy); dx /= l; dy /= l; b = (L + x * k + dx * 6, T + y * k + dy * 6); o.append(((b[0] + dx * 74, b[1] + dy * 74), b))
    save(strelki(c, o, 1.25), 'sm1/u8/body_toes_v2.webp')
@job
def para():
    a, b = [belyj(O('sm1/u7/char_' + n + '.webp')) for n in ('boy_blue_sweater', 'girl_green_sweater')]; a, b = [i.crop(ramka(i)) for i in (a, b)]; h = 760; a = uv(a, h / a.height); b = uv(b, h * .97 / b.height)
    c = Image.new('RGB', (a.width + b.width + 70 + 140, h + 120), 'white'); c.paste(a, (70, 60)); c.paste(b, (140 + a.width, 60 + h - b.height)); save(c, 'sm1/u7/kids_full_length.webp')
@job
def devochki():
    im = belyj(O('sm1/u7/hw6_three_girls.webp')); c = Image.new('RGB', (1400, 970), 'white'); c.paste(im, (0, -20))
    for t, x in (('Anna', 291), ('Lily', 706), ('Kate', 1135)): imya(c, t, x, 905, 56)
    save(c, 'sm1/u7/hw6_three_girls_v2.webp')
@job
def party():
    im = O('sm1/u7/party_scene_names.webp')
    for t, x, y in (('Emma', 446, 112), ('Ken', 934, 158), ('Paul', 1160, 160)): imya(im, t, x, y, 44)
    save(im, 'sm1/u7/party_scene_names_v2.webp')
@job
def plyazh():
    im = O('sm1/u9/hw5_beach_objects.webp'); b = uv(vyrez(O('sm1/u1/school_bag_orange.webp')), 1); q = np.array(b); h = q[:q.shape[0] // 4]; h[cv2.dilate((h[..., :3].min(2) > 225).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0, 3] = 0; b = uv(Image.fromarray(q, 'RGBA'), .42); x, y = 1168, 792 - b.height
    ten(im, x + 4, 772, x + b.width + 14, 804, 120, 6, (120, 80, 30)); im.paste(b, (x, y), b); save(im, 'sm1/u9/hw5_beach_objects_v2.webp')
@job
def pauk_kniga():
    a = np.array(O('sm1/u3/hw5_spider_under_book.webp')).astype(int); r, g, b = [a[..., i] for i in range(3)]; m = Image.new('L', (482, 251), 0)
    ImageDraw.Draw(m).polygon([(160, 97), (176, 115), (240, 115), (240, 97)], fill=1); m = np.array(m) > 0; lil = (r > g + 14) & (b > g + 14)   # паук не трогаем
    k = m & ~lil; sin = np.array([20, 44, 84.]); X = np.arange(482)[None, :, None]; a[k] = (np.zeros_like(a) + sin + (X - 160) / 80 * (np.array([8, 30, 78.]) - sin))[k]
    z = np.zeros_like(m); z[115:134, 172:196] = 1; a[z & (r > b + 6) & ~lil] = 254
    n = np.full((251, 482 + 40, 3), 255, int); n[:, :482] = a; p = a[:, 478].astype(float); ser = (p.max(1) - p.min(1) < 14) & (np.arange(251) > 190)   # тень от книги обрывалась по прямой
    for i in range(-8, 40): t = np.clip(1 - (i + 8) / 40, 0, 1) * np.clip((np.where(ser)[0] - np.where(ser)[0][0] - i / 3) / 14, 0, 1)[:, None]; n[ser, 482 + i] = np.minimum(255, 255 - (255 - p[ser]) * t) if i >= 0 else n[ser, 482 + i]
    save(pole(Image.fromarray(n.astype(np.uint8))), 'sm1/u3/hw5_spider_under_book_v2.webp')
@job
def pauk_sumka(): save(pole(sotri(O('sm1/u3/hw5_spider_in_bag.webp'), (0, 0, 60, 423))), 'sm1/u3/hw5_spider_in_bag_v2.webp')
@job
def dom():
    im = O('sm1/u9/hw3_house.webp')
    for y0, y1 in ((206, 219), (219, 240), (240, 249)): im = dyra(im, (168, y0, 266, y1), [(176, y0 - 1), (258, y0 - 1), (258, y1), (176, y1)])
    ImageDraw.Draw(im).line([(219, 219), (219, 238)], fill=(222, 196, 186), width=2)
    z = uv(vyrez(O('sm1/u3/animal_lizard.webp')), .185); ten(im, 180, 240, 256, 252, 110, 3, (150, 60, 80)); im.paste(z, (217 - z.width // 2, 249 - z.height), z); save(im, 'sm1/u9/hw3_house_v2.webp')
@job
def ozero():
    P = [(37, 738), (62, 722), (180, 722), (430, 735), (635, 750), (640, 720), (665, 685), (710, 676), (765, 690), (773, 725), (765, 765), (782, 780), (780, 800), (765, 812), (803, 810), (806, 828), (792, 845), (815, 860), (812, 872), (795, 876), (788, 892), (745, 897), (735, 870), (722, 865), (735, 880), (700, 915), (636, 940), (560, 935), (330, 915), (115, 888), (100, 870), (60, 790), (45, 760)]
    k = 864 / 390; im = O('sm1/u9/hw5_beach_objects.webp').crop((900, 20, 1290, 190)); z = 4; m = Image.new('L', (390 * z, 170 * z), 0); ImageDraw.Draw(m).polygon([((x - 8) / k * z, (y - 648) / k * z) for x, y in P], fill=255)
    m = m.resize(im.size, Image.LANCZOS); im.putalpha(m); b = uv(im.crop(im.getbbox()), .52); c = O('sm1/u9/place_lake.webp'); x, y = 285, 345
    o = np.array(b.transpose(Image.FLIP_TOP_BOTTOM).resize((b.width, b.height // 2))).astype(float); o[..., 3] *= np.linspace(.45, 0, o.shape[0])[:, None]; o = Image.fromarray(o.astype(np.uint8), 'RGBA')
    ten(c, x + 8, y + b.height - 14, x + b.width - 20, y + b.height + 6, 90, 4, (0, 50, 90)); c.paste(o, (x, y + b.height - 6), o); c.paste(b, (x, y), b); save(c, 'sm1/u9/place_lake_boat.webp')
@job
def myach():
    b = cvet(belyj(O('sm1/legacy/732bcd2ad4f9.webp').crop((60, 130, 300, 330))), 357, 1.02, .93, 1.15); c = Image.new('RGB', (520, 300), 'white'); b = uv(b, .85); c.paste(b, (260 - b.width // 2, 60)); save(c, 'sm1/new/u2_small_red_ball.webp')
@job
def keksy():
    im = O('sm1/legacy/ed52ad6ee4e2.webp'); a = np.array(im); c = a.copy(); c[1000:] = 255; ys = []
    s = a[1000:1140, 40:125].astype(float); w = s.min(2) < 235; yy = np.where(w.any(1))[0]; k = s[yy[0]:yy[-1] + 1]; h = k.shape[0]; os_ = 91.8 - 40   # ось кекса
    n = np.full((h, 100, 3), 255.); n[:, :k.shape[1]] = k; kon = np.where((k.min(2) < 200).sum(0) > 20)[0][-1] - 3   # до линии среза
    for x in range(kon - 8, 100):
        xs = 2 * os_ - x; i = int(math.floor(xs)); f = xs - i
        if i < 0: continue
        z = k[:, i] * (1 - f) + k[:, i + 1] * f; t = np.clip((x - (kon - 8)) / 8, 0, 1); t = np.where(np.arange(h) < 28, 0 if x <= kon + 6 else 1, t)[:, None]   # хвостик вишни не зеркалим
        if x > kon: t = np.where(np.arange(h)[:, None] < 28, t, 1)
        n[:, x] = n[:, x] * (1 - t) + z * t
    n = n.round().astype(np.uint8)
    # места - как в исходнике: ряды 6 и 5
    pol = (a[1000:].min(2) < 235); r = np.where(pol.any(1))[0] + 1000; r2 = [y for y in r if y > 1160][0]; r1 = r[0]
    for y in (r1, r2):
        q = pol[y - 1000:y - 1000 + h].any(0); st = [i for i in range(1, len(q)) if q[i] and not q[i - 1]]; x0 = np.where(k.min(2).min(0) < 235)[0][0]
        for x in st:
            t = c[y:y + h, x - x0:x - x0 + 100]; t[:] = np.minimum(t, n[:, :t.shape[1]])
        print(len(st), end=' ')
    save(Image.fromarray(c), 'sm1/new/u4_count_food.webp')
@job
def flagi():
    z = 4; W, H = 760, 400; im = Image.new('RGB', (W * z, H * z), 'white'); d = ImageDraw.Draw(im); s = H * z / 13; w = W * z
    for i in range(0, 13, 2): d.rectangle((0, round(i * s), w, round((i + 1) * s) - 1), fill=(178, 34, 52))
    kw, kh = .76 * H * z, 7 * s; d.rectangle((0, 0, round(kw), round(kh) - 1), fill=(60, 59, 110)); R0 = .0616 * H * z / 2; r = R0 * math.sin(math.pi / 10) / math.sin(math.pi * 7 / 10); n = 0
    for j in range(9):
        for i in range(6 if j % 2 == 0 else 5):
            x = kw / 12 * (2 * i + 1 + j % 2); y = kh / 10 * (j + 1); n += 1
            d.polygon([(x + (R0 if q % 2 == 0 else r) * math.sin(q * math.pi / 5), y - (R0 if q % 2 == 0 else r) * math.cos(q * math.pi / 5)) for q in range(10)], fill='white')
    assert n == 50; save(im.resize((W, H), Image.LANCZOS), 'sm1/u9/flag_usa_v2.webp')
    # ЮАР 3:2 по официальной сетке 90x60
    W, H = 600, 400; Y, X = np.mgrid[0:H * z, 0:W * z]; k = 90 / (W * z); X = (X + .5) * k; Y = (Y + .5) * k; L = math.hypot(45, 30); a = (30 * X - 45 * Y) / L; b = (30 * X - 45 * (60 - Y)) / L   # расстояния до диагоналей, >0 - наружу
    o = np.zeros(X.shape + (3,), np.uint8); o[:] = (0, 119, 73)
    o[(Y < 24) & (a > 6)] = 255; o[(Y > 36) & (b > 6)] = 255; o[(Y < 20) & (a > 10)] = (224, 60, 49); o[(Y > 40) & (b > 10)] = (0, 20, 137); o[(a < -6) & (b < -6)] = (255, 184, 28); o[(a < -10) & (b < -10)] = (0, 0, 0)
    save(Image.fromarray(o).resize((W, H), Image.LANCZOS), 'sm1/u9/flag_sa_v2.webp')
@job
def mashina():
    a = np.array(O('sm1/u3/hw5_rat_under_car.webp')); Y, X = np.mgrid[0:506, 0:597]; kol = [(148, 385.5), (441, 387.5)]; r = 58; up = 48; R1 = 76; S_ = 1.15
    kr = [np.hypot(X - x, Y - y) for x, y in kol]; a[(Y >= 373) & (X > 150) & (X < 440) & (kr[0] > r + 1) & (kr[1] > r + 1)] = 255; a[Y > 447] = 255
    t = a.copy()
    for q in kr: t[q < r + 1.5] = (34, 28, 32); t[(q < r + 1.5) & (Y > 394)] = 255
    c = np.full((506 + 60, 597, 3), 255, np.uint8); c[60 - up:60 - up + 506] = t; c = Image.fromarray(c)
    for x, y in kol:
        x_, y_ = kol[0]; w = Image.fromarray(a).crop((round(x_ - r), round(y_ - r), round(x_ + r), round(y_ + r))); w = uv(w, R1 / r); m = Image.new('L', (w.width * 4,) * 2, 0); ImageDraw.Draw(m).ellipse((5, 5, w.width * 4 - 6, w.width * 4 - 6), fill=255); m = m.resize(w.size, Image.LANCZOS); c.paste(w, (round(x - R1), 60 + 445 - 2 * R1), m)
    c = vyrez(uv(c, S_)); W, H = 1400, 650; o = Image.new('RGB', (W, H), 'white'); zem = 600; d = ImageDraw.Draw(o); x0 = 700 - c.width // 2; y0 = zem - c.height
    el = vyrez(O('sm1/u3/animal_elephant.webp')); el = uv(el, 130 / el.height); kot = vyrez(O('sm1/u3/animal_cat.webp')); kot = uv(kot, 215 / kot.height); ut = vyrez(O('sm1/u3/animal_duck.webp')); ut = uv(ut, 190 / ut.height); lg = vyrez(O('sm1/u3/animal_frog.webp')); lg = uv(lg, 190 / lg.height)
    ex = x0 + round(294 * S_) - el.width // 2 - 8; L = [(kot, 28), (ut, 205), (lg, W - 40 - lg.width), (el, ex)]
    for i, x in L: ten(o, x + 5, zem - 10, x + i.width - 5, zem + 12, 70, 5, (70, 70, 80))
    for x in kol: ten(o, x0 + (x[0] - R1 - 12) * S_, zem - 8, x0 + (x[0] + R1 - 12) * S_, zem + 14, 90, 6, (60, 60, 70))
    o.paste(c, (x0, y0 + 4), c)
    for i, x in L: o.paste(i, (x, zem - i.height + 6), i)
    save(o, 'sm1/new/u3_car_animals.webp')
@job
def holodilnik():
    im = O('sm1/u4/fridge.webp'); g = lambda L: [(x - 8, y - 28) for x, y in L]; B = lambda *b: (b[0] - 8, b[1] - 28, b[2] - 8, b[3] - 28)
    # сосиски, горох, рыба, сок: стенка и стекло полки по отдельности
    for b, p in ((B(272, 380, 612, 520), [(274, 404), (596, 404), (596, 521), (274, 521)]), (B(244, 440, 274, 530), [(258, 470), (275, 470), (275, 531), (254, 531)]), (B(250, 520, 612, 541), [(256, 519), (594, 519), (594, 542), (256, 542)]),
                 (B(272, 585, 545, 722), [(274, 604), (536, 604), (536, 723), (274, 723)]), (B(240, 590, 274, 730), [(256, 612), (275, 612), (275, 731), (256, 731)]), (B(250, 722, 536, 762), [(254, 721), (528, 721), (528, 763), (254, 763)]),
                 (B(240, 778, 850, 980), [(246, 862), (676, 862), (676, 777), (828, 777), (828, 981), (246, 981)]), (B(240, 980, 850, 1046), [(246, 979), (832, 979), (832, 1040), (246, 1040)])): im = dyra(im, b, g(p))
    def st(i, x, y, h=None, w=None):
        i = uv(i, h / i.height if h else w / i.width); x -= 8; y -= 28; ten(im, x + 8, y - 12, x + i.width - 4, y + 5, 95, 6, (90, 80, 80)); im.paste(i, (x, y - i.height), i)
    st(vyrez(O('sm2/u4/f_cake.webp')), 330, 538, h=158); mo = vyrez(O('sm1/u4/food_milk.webp'), 250, 3, True); st(mo, 350, 757, h=158)
    st(vyrez(O('sm1/u4/food_sausage.webp'), 252, 2, True), 250, 1034, w=292); st(vyrez(O('sm1/u4/food_steak.webp'), 252, 2, True), 550, 1034, w=292)
    save(im, 'sm1/new/u4_fridge_food.webp')

def strelka_vbok(d, x0, x1, y, h, col=(10, 122, 245)):
    """синяя стрелка влево, как на соседних картинках"""
    g = h * .95; d.polygon([(x0, y), (x0 + g, y - h / 2), (x0 + g, y - h * .22), (x1, y - h * .22), (x1, y + h * .22), (x0 + g, y + h * .22), (x0 + g, y + h / 2)], fill=col)
def gotov(*p):
    n = [q for q in p if not os.path.exists(R + q)]
    if n: print('ждёт генератора:', *n)
    return not n
def raw(p):
    f = Image.open(R + p).convert('RGBA'); return f.crop(f.getbbox())   # листы Анны уже без фона
@job
def nazad():
    """после jobs_sm1: мальчик (профиль, лицом вправо) + стрелка влево; он же - вторая фигура плаката"""
    p = 'sm1/new/raw_boy_backwards.webp'
    if gotov(p):
        f = raw(p); b = uv(f, 620 / f.height); W = max(b.width, 420) + 120; z = 4; c = Image.new('RGB', (W * z, 840 * z), 'white'); strelka_vbok(ImageDraw.Draw(c), W * z // 2 - 130 * z, W * z // 2 + 130 * z, 755 * z, 84 * z); c = c.resize((W, 840), Image.LANCZOS)
        ten(c, W // 2 - b.width // 3, 662, W // 2 + b.width // 3, 684, 60, 6, (70, 70, 80)); c.paste(b, (W // 2 - b.width // 2, 50), b); save(c, 'sm1/u8/move_backwards_v2.webp')
        c = O('sm1/u8/vocab_moves.webp'); d = ImageDraw.Draw(c); d.rectangle((300, 0, 672, 699), fill='white'); b = uv(f, 515 / f.height); z = 4; q = Image.new('RGB', (200 * z, 80 * z), 'white'); strelka_vbok(ImageDraw.Draw(q), 5 * z, 195 * z, 40 * z, 66 * z); c.paste(q.resize((200, 80), Image.LANCZOS), (365, 570)); c.paste(b, (465 - b.width // 2, 40), b); save(c, 'sm1/u8/vocab_moves_v2.webp')
    p = 'sm1/new/raw_girl_jumps_backwards.webp'
    if gotov(p):
        f = raw(p); b = uv(f, min(480 / f.height, 560 / f.width)); z = 4; c = Image.new('RGB', (700 * z, 740 * z), 'white'); strelka_vbok(ImageDraw.Draw(c), 220 * z, 480 * z, 655 * z, 84 * z); c = c.resize((700, 740), Image.LANCZOS)
        ten(c, 230, 575, 470, 595, 60, 8, (70, 70, 80)); c.paste(b, (350 - b.width // 2, 530 - b.height), b); save(c, 'sm1/u8/move_she_jumps_backwards_v2.webp')
@job
def mila():
    p = ['sm1/new/raw_mila_tv.webp', 'sm1/new/raw_mila_football.webp', 'sm1/new/raw_mila_reading.webp']
    if gotov(*p):
        c = Image.new('RGB', (1400, 480), 'white')
        for i, q in enumerate(p): f = raw(q); f = uv(f, min(430 / f.width, 430 / f.height)); c.paste(f, (233 + 467 * i - f.width // 2, 455 - f.height), f)
        save(c, 'sm1/u5/hw5_mila_pics_v2.webp')

if __name__ == '__main__':
    for k in sys.argv[1:] or J: J[k]()
