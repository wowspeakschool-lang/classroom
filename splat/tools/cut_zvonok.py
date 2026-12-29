"""Сцены пробного звонка (zvonok_demo.html) из двух роликов: media/zvonok/src/razgovor_vdvoem.mp4 и chistka_drakoshe.mp4.
python3 tools/cut_zvonok.py  → media/zvonok/v5/{hi,ready,show,up,rnd,great,bye1,bye2}.mp4/.webm/.mp3 (кадр 1080×960 — ровно верхнее окно звонка)
Чистка повторяется по кругу, пока ребёнок не нажмёт «Готово!», и показана крупнее. Номера кадров — под эти ролики.
После hi, ready и bye1 герои спокойно ждут: ребёнок отвечает Hello! / Yes! / Bye-bye! (Анна, 29.12.2026).
"""
import os, subprocess, sys
import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(R, 'media/zvonok/v5'); os.makedirs(OUT, exist_ok=True)
FPS, S = 24, 1440  # кадры 1440×1440 готовит tools/chetkost_zvonok.py; папка с A2.npy и B2.npy — в переменной SR_DIR
SRC = {'a': f'{R}/media/zvonok/src/razgovor_vdvoem.mp4', 'b': f'{R}/media/zvonok/src/chistka_drakoshe.mp4'}
A, B = (np.load(f"{os.environ['SR_DIR']}/{n}2.npy", mmap_mode='r') for n in 'AB'); NA = len(A); b = lambda i: NA + i  # кадры чистки идут следом за разговором
class Fr:
    def __len__(s): return NA + len(B)
    def __getitem__(s, i): return np.asarray(A[i] if i < NA else B[i - NA])
F = Fr()
dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); g = lambda f: cv2.cvtColor(f, cv2.COLOR_RGB2GRAY)
YY, XX = np.mgrid[0:S, 0:S].astype(np.float32); C = {}


def mid(a, b, k):  # кадр между a и b: сдвиг по движению, а не просто наложение
    k = np.float32(k)
    if k < .04: return F[a]
    if k > .96: return F[b]
    if (a, b) not in C: C[a, b] = (dis.calc(g(F[a]), g(F[b]), None), dis.calc(g(F[b]), g(F[a]), None))
    ab, ba = C[a, b]
    p = cv2.remap(F[a], XX - ab[..., 0] * k, YY - ab[..., 1] * k, 1, borderMode=cv2.BORDER_REPLICATE); q = cv2.remap(F[b], XX - ba[..., 0] * np.float32(1 - k), YY - ba[..., 1] * np.float32(1 - k), 1, borderMode=cv2.BORDER_REPLICATE)
    return cv2.addWeighted(p, 1 - k, q, k, 0)


def run(a, b, sp=1.):  # кадры a..b со скоростью sp
    n = int(round((b - a) / sp)); o = []
    for i in range(n): x = a + i * sp; j = int(x); o.append(mid(j, min(j + 1, len(F) - 1), x - j))
    return o


def loop(i, j, sec, n=4):  # кусок i..j по кругу, стык мягкий
    one = [F[k] for k in range(i, j)]
    for k in range(n): w = (k + 1) / (n + 1); one[-n + k] = mid(j - n + k, i - n + k, w)
    return (one * 20)[:int(sec * FPS)]


FULL, NEAR = np.array([0., 40, 1440, 1280]), np.array([280., 96, 1160, 1031.2])  # окно: x, y, ширина, высота
def crop(fr, w0, w1, t0=0., t1=.01):  # окно плавно переходит от w0 к w1 между секундами t0 и t1
    o = []
    for i, f in enumerate(fr):
        k = min(1, max(0, (i / FPS - t0) / (t1 - t0))); k = k * k * (3 - 2 * k); x, y, w, _ = w0 + (w1 - w0) * k; z = 1080 / w
        o.append(cv2.warpAffine(f, np.float32([[z, 0, -x * z], [0, z, -y * z]]), (1080, 960), flags=cv2.INTER_LINEAR if z > .9 else cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE) if w < 1439.9 else cv2.resize(f[40:1320], (1080, 960), interpolation=cv2.INTER_AREA))
    return o


def pend(a, b, sec, sp):  # спокойно туда-обратно
    o = []; w = b - a
    for i in range(int(sec * FPS)):
        x = a + w * (.5 - .5 * np.cos(np.pi * i * sp / w)); j = int(x); o.append(mid(j, j + 1, x - j))
    return o


def snd(src, parts, name):  # parts: (с, по) в секундах ролика или число — пауза
    fl, lb = [], []
    for i, p in enumerate(parts):
        if isinstance(p, tuple): fl.append(f'[0:a]atrim={p[0]}:{p[1]},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,afade=t=in:d=0.02,areverse,afade=t=in:d=0.05,areverse[p{i}]')
        else: fl.append(f'anullsrc=r=44100:cl=mono,atrim=0:{p}[p{i}]')
        lb.append(f'[p{i}]')
    fl.append(''.join(lb) + (f'concat=n={len(parts)}:v=0:a=1,' if len(parts) > 1 else '') + 'volume={V}dB[o]')
    v = subprocess.run(['ffmpeg', '-nostdin', '-i', SRC[src], '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    top = float(v.split('max_volume:')[1].split('dB')[0])
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', SRC[src], '-filter_complex', ';'.join(fl).replace('{V}', f'{-3 - top:.1f}'), '-map', '[o]', '-b:a', '128k', f'{OUT}/{name}.mp3'], check=True)


def vid(fr, name):
    raw = b''.join(np.ascontiguousarray(f).tobytes() for f in fr)
    for ext, c in (('mp4', ['-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']), ('webm', ['-c:v', 'libvpx-vp9', '-crf', '30', '-b:v', '0', '-deadline', 'realtime', '-cpu-used', '5', '-row-mt', '1', '-pix_fmt', 'yuv420p'])):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x960', '-r', str(FPS), '-i', '-', *c, f'{OUT}/{name}.{ext}'], input=raw, check=True)
    print(name, round(len(fr) / FPS, 2), 'с')


cv2.setNumThreads(1)
CL = {
    'hi': lambda: (crop(run(0, 51) + pend(51, 57, 6, .2), FULL, FULL), 'a', [(0, 2.3)]),
    'ready': lambda: (crop(run(57, 81) + pend(81, 91, 6, .25), FULL, FULL), 'a', [(57 / FPS, 3.6)]),
    'show': lambda: (crop(run(87, 139) + [mid(139, 172, (i + 1) / 8) for i in range(7)] + pend(172, 181, 8, .15), FULL, FULL), 'a', [(87 / FPS, 5.7)]),
    'up': lambda: (crop(run(b(6), b(104)) + loop(b(62), b(104), 11.5), FULL, NEAR, 1.6, 2.5), 'b', [(.25, 2.05)]),  # с 6-го кадра: до него щетинок ещё нет
    'rnd': lambda: (crop(run(b(130), b(236)) + loop(b(199), b(236), 11), NEAR, NEAR), 'b', [(130 / FPS, 7.42)]),
    'great': lambda: (crop(run(144, 179), FULL, FULL), 'a', [(6., 7.3)]),
    'bye1': lambda: (crop(run(180, 209) + pend(209, 212, 6, .15), FULL, FULL), 'a', [(7.5, 8.82)]),
    'bye2': lambda: (crop(run(212, 242), FULL, FULL), 'a', [(212 / FPS, 10.05)]),
}


def make(n): fr, s, p = CL[n](); snd(s, p, n); vid(fr, n)


if __name__ == '__main__':
    if len(sys.argv) > 1: make(sys.argv[1])
    else:  # каждая сцена — своим процессом
        with ThreadPoolExecutor(3) as ex: list(ex.map(lambda n: subprocess.run([sys.executable, __file__, n], check=True), ('up', 'rnd', 'show', 'hi', 'ready', 'great', 'bye1', 'bye2')))
