"""Превью к пункту 94: три мальчика в карандашной манере (лист Анны 129) на новом городе town_v2."""
import sys
from PIL import Image, ImageDraw, ImageFont
M = 'media/mvu_79/'
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
# (имя, центр x в долях, низ y в долях); высота фигуры в долях высоты фона
POS = [(a[0], float(a[1]), float(a[2])) for a in (x.split(':') for x in sys.argv[2:])] or [
    ('boy_green_hat_v2', .30, .97), ('tom_v2', .50, .97), ('boy_blue_jacket_v2', .70, .97)]
H_FIG = float(sys.argv[1]) if len(sys.argv) > 1 else .22

im = Image.open(M + 'bg/town_v2.webp').convert('RGBA'); W, H = im.size
for n, x, y in POS:
    o = Image.open(M + 'obj/' + n + '.webp').convert('RGBA'); o = o.crop(o.getbbox())
    h = int(H * H_FIG); o = o.resize((int(o.width * h / o.height), h), Image.LANCZOS)
    im.alpha_composite(o, (int(W * x - o.width / 2), int(H * y - h)))
im.convert('RGB').save('builds/mvu_79/prevyu/gorod_v2_malchiki.png'); print(im.size)
