"""Временные клипы для пробного звонка пингвинёнку (zvonok_demo.html): оживляем готовые картинки сдвигом пикселей.
Когда будут настоящие ролики — положить их в media/zvonok под теми же именами, страница не меняется.
python3 tools/build_zvonok.py
"""
import os, subprocess, sys
import numpy as np, cv2
from PIL import Image, ImageFilter
from concurrent.futures import ProcessPoolExecutor

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
L, OUT = os.path.join(R, 'media/lesson'), os.path.join(R, 'media/zvonok')
W, H, FPS, K = 720, 640, 25, .98
YY, XX = np.mgrid[0:738, 0:720].astype(np.float32)


def load(n):
    a = np.asarray(Image.open(f'{L}/{n}.webp').convert('RGBA')).astype(np.float32) / 255
    a = a.copy(); a[:, :, :3] *= a[:, :, 3:]
    return a


def bg():
    im = Image.open(os.path.join(R, 'media/games/vanna/d7.webp')).convert('RGB').crop((330, 0, 330 + 1059, 941)).resize((W, H), Image.LANCZOS)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255


def poly(pts, s):
    m = np.zeros((738, 720), np.float32); cv2.fillPoly(m, [np.array(pts)], 1); return cv2.GaussianBlur(m, (0, 0), s)


def blob(x, y, sx, sy): return np.exp(-((XX - x) / sx) ** 2 - ((YY - y) / sy) ** 2)


def seg(x0, y0, x1, y1, r0, r1):
    t = np.clip(((XX - x0) * (x1 - x0) + (YY - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2), 0, 1)
    d = np.hypot(XX - x0 - t * (x1 - x0), YY - y0 - t * (y1 - y0)); k = np.clip((r1 - d) / (r1 - r0), 0, 1)
    return k * k * (3 - 2 * k)


def rot(px, py, deg):
    c, s = np.cos(np.radians(deg)), np.sin(np.radians(deg))
    return (XX - px) * (c - 1) - (YY - py) * s, (XX - px) * s + (YY - py) * (c - 1)


ARM_L = poly([(35, 130), (150, 150), (262, 330), (235, 400), (170, 400), (60, 290)], 16)
HAP_L = poly([(35, 130), (130, 150), (200, 300), (190, 390), (130, 380), (40, 230)], 14)
HAP_R = HAP_L[:, ::-1]
BR = seg(80, 318, 350, 250, 40, 105)
sn = lambda t, per: np.sin(2 * np.pi * t / per)
talk = lambda t, end: abs(np.sin(np.pi * t * 3.6)) * np.clip(min(t * 8, (end - t) * 8), 0, 1)

# имя: картинка, моргание, длина цикла, моменты морганий, движение(t) -> dx, dy, зум
def m_hello(t):
    a = 9 * sn(t, 1.0); dx, dy = rot(238, 345, a); j = blob(372, 278, 34, 20) * 8 * talk(t, 1.9)
    return dx * ARM_L, dy * ARM_L + j, 1 + .008 * sn(t, 2)
def m_show(t):
    e = seg(105, 150, 165, 420, 45, 95); j = blob(368, 282, 34, 20) * 8 * talk(t, 1.9)
    dx, dy = rot(190, 420, 6 * sn(t, 1.0)); return dx * e, dy * e + j, 1 + .008 * sn(t, 2)
def m_up(t): return BR * 0, BR * 17 * sn(t, .625), 1 + .006 * sn(t, 1.25)
def m_round(t): return BR * 13 * np.cos(2 * np.pi * t / .625), BR * 13 * sn(t, .625), 1 + .006 * sn(t, 1.25)
def m_great(t):
    a = 11 * sn(t, .5); x1, y1 = rot(185, 370, a); x2, y2 = rot(535, 370, -a)
    return x1 * HAP_L + x2 * HAP_R, y1 * HAP_L + y2 * HAP_R + blob(352, 285, 34, 20) * 6 * talk(t, 1.7), 1 + .025 * abs(sn(t, 1.0))
def m_five(t):  # крылышко тянется к камере и возвращается
    k = np.sin(np.pi * np.clip((t - .5) / 1.6, 0, 1)) ** 2; w = blob(105, 225, 105, 115) * k
    return (XX - 150) * w * .42 + w * 40, (YY - 300) * w * .42 + blob(372, 278, 34, 20) * 7 * talk(t, 1.1), 1 + .10 * k

CL = {'hello': ('p_wave_hd', 'p_wave_blink', 4, (2.6,), m_hello), 'show': ('ph_stand_hd', 'ph_stand_blink', 4, (2.4, 3.3), m_show),
      'updown': ('ph_brush3_hd', 'ph_brush3_blink', 2.5, (1.4,), m_up), 'round': ('ph_brush3_hd', 'ph_brush3_blink', 2.5, (.9,), m_round),
      'great': ('p_happy_hd', None, 2, (), m_great), 'five': ('p_wave_hd', 'p_wave_blink', 3, (2.5,), m_five)}


def make(n):
    cv2.setNumThreads(1)
    p, bl, dur, blinks, mv = CL[n]; a = load(p); b = load(bl) if bl else a; B = bg(); N = round(dur * FPS); raw = []
    for i in range(N):
        t = i / FPS; dx, dy, z = mv(t); src = b if any(0 <= t - x < .16 for x in blinks) else a
        # итерация обратного сдвига, чтобы при больших движениях не рвалось
        u, v = XX - dx, YY - dy
        for _ in range(3):
            ddx, ddy = cv2.remap(dx.astype(np.float32), u.astype(np.float32), v.astype(np.float32), 1), cv2.remap(dy.astype(np.float32), u.astype(np.float32), v.astype(np.float32), 1)
            u, v = XX - ddx, YY - ddy
        f = cv2.remap(src, u.astype(np.float32), v.astype(np.float32), cv2.INTER_LINEAR, borderValue=0)
        k = K * z; M = np.float32([[k, 0, 360 - 360 * k], [0, k, 18 + 723 * (1 - z)]])
        f = cv2.warpAffine(f, M, (W, H), flags=cv2.INTER_LINEAR)
        raw.append((np.clip(f[:, :, :3] + B * (1 - f[:, :, 3:]), 0, 1) * 255).astype(np.uint8).tobytes())
    raw = b''.join(raw)
    for ext, c in (('mp4', ['-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']),
                   ('webm', ['-c:v', 'libvpx-vp9', '-crf', '32', '-b:v', '0', '-cpu-used', '4', '-pix_fmt', 'yuv420p'])):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', *c, f'{OUT}/{n}.{ext}'], input=raw, check=True)
    return n


if __name__ == '__main__':
    with ProcessPoolExecutor(max_workers=max(1, min(3, (os.cpu_count() or 2) - 1))) as ex:
        print(list(ex.map(make, sys.argv[1:] or CL)))
