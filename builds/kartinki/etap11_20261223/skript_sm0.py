"""Этап 11, картинки SM0 и пропись Reading 7-9: обрезка кадров историй, линия склейки, поля. python3 skript_sm0.py"""
import io, sys
from skript_sm1 import *
def url(u): return Image.open(io.BytesIO(urllib.request.urlopen(S + u, timeout=40).read()))
def ugly(im, r=11):
    """скруглённые углы кадра, как у соседних"""
    z = 4; m = Image.new('L', (im.width * z, im.height * z), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width * z - 1, im.height * z - 1), radius=r * z, fill=255); o = Image.new('RGB', im.size, 'white'); o.paste(im, (0, 0), m.resize(im.size, Image.LANCZOS)); return o
def kadr(p, l=0, t=0, r=0, b=0, f=None):
    im = O(f'sm0/{p}.webp'); im = f(im) if f else im; save(ugly(im.crop((l, t, im.width - r, im.height - b))), f'sm0/{p}_v2.webp')
def u4():
    for n in 'bac': kadr('u4/story_' + n, r=47)
def u3():
    def f6(im):
        return dyra(im, (0, 0, 60, 46), [(0, 0), (41, 0), (41, 33), (30, 40), (18, 46), (0, 46)])
    def f1(im): return dyra(im, (24, 0, 60, 24), [(30, 0), (44, 0), (44, 13), (30, 13)])
    kadr('u3/story_6', f=f6); kadr('u3/story_1', f=f1); kadr('u3/story_8', b=9)
def u0():
    for n in (1, 3, 5): kadr(f'u0/story_{n}', t=38)
def u2():
    def f8(im):
        a = np.array(im); a[:35, :40] = a[:35, 40:80][:, ::-1]; im = Image.fromarray(a); return dyra(im, (140, 180, 222, 238), [(148, 186), (214, 186), (214, 232), (148, 232)])
    kadr('u2/story_8', f=f8)
    for n in (1, 3, 4): kadr(f'u2/story_{n}', b=5)
def propisi():
    a = np.array(O('sm0/u0/propisi_s_a.webp')); y = np.where(a.mean((1, 2)) < 60)[0]; print('линия', y); a[y[0] - 3:y[-1] + 4] = 255; im = Image.fromarray(a); c = Image.new('RGB', (im.width + 24, im.height + 16), 'white'); c.paste(im, (8, 8)); save(c, 'sm0/u0/propisi_s_a_v2.webp')
    for u, n in PR:
        im = url(u).convert('RGBA'); c = Image.new('RGBA', (im.width + 44, im.height + 24), (255, 255, 255, 0)); c.paste(im, (12, 12)); save(c, n)
PR = [('uploads/1788460439722________1.png', 'sm0/u0/propisi_p_t.webp'), ('uploads/1788806260911________1.png', 'sm0/u0/propisi_i_n.webp'), ('uploads/1788895403833________6.png', 'sm0/u1/propisi_c_w.webp')]
if __name__ == '__main__':
    for f in (u4, u3, u0, u2, propisi): f()
