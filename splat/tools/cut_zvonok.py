"""Сцены пробного звонка (zvonok_demo.html) из двух роликов генератора: media/zvonok/src/razgovor.mp4 и chistka.mp4.
python3 tools/cut_zvonok.py  → media/zvonok/v3/{hello,show,up,rnd,great,bye}.mp4/.webm/.mp3
Разговор — как снято; чистка — «кукла» из tools/rig_zvonok.py; паузы, пока ребёнок делает, — спокойный кусочек туда-обратно.
"""
import os, subprocess, sys
import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
import rig_zvonok as rig

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(R, 'media/zvonok/v3'); os.makedirs(OUT, exist_ok=True)
FPS, S, NA = 24, 720, len(rig.A)
F = np.concatenate([rig.A, rig.B]); b = lambda i: NA + i  # кадры чистки идут следом за разговором
SRC = {'a': f'{R}/media/zvonok/src/razgovor.mp4', 'b': f'{R}/media/zvonok/src/chistka.mp4'}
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


def fade(p, q, n): return [cv2.addWeighted(p, 1 - (i + 1) / (n + 1), q, (i + 1) / (n + 1), 0) for i in range(n)]


EY = {i: rig.eyes(i) for i in (85, 86)}; BL = [85, 86, 86, 86, 85]  # моргание


def brush(kind, sec):  # чистка: первые полсекунды размах нарастает
    o = []
    for i in range(int(sec * FPS)):
        t = i / FPS; r = min(1, t / .5); m = (rig.UP if kind == 'up' else rig.RD)(t); j = (i - 40) % 84
        o.append(rig.frame(*(r * v for v in m), EY[BL[j]] if i >= 40 and j < len(BL) else None))
    return o


def joint(a, b, n=6): return [mid(a, b, (i + 1) / (n + 1)) for i in range(n)]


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
    raw = b''.join(f.tobytes() for f in fr)
    for ext, c in (('mp4', ['-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']), ('webm', ['-c:v', 'libvpx-vp9', '-crf', '33', '-b:v', '0', '-deadline', 'realtime', '-cpu-used', '5', '-row-mt', '1', '-pix_fmt', 'yuv420p'])):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S}', '-r', str(FPS), '-i', '-', *c, f'{OUT}/{name}.{ext}'], input=raw, check=True)
    print(name, round(len(fr) / FPS, 2), 'с')


cv2.setNumThreads(1)
STILL = rig.frame(0, 0, 0)
CL = {
    'hello': lambda: (run(0, 66), 'a', [(0, 2.7)]),
    'show': lambda: (run(80, 138) + pend(138, 158, 8, .4), 'a', [(80 / 24, 5.75)]),
    'up': lambda: (run(b(0), b(40)) + run(b(40), b(60), 2) + fade(F[b(60)], STILL, 4) + brush('up', 13), 'b', [(0, 1.5)]),
    'rnd': lambda: (fade(STILL, F[b(60)], 3) + run(b(40), b(60), 3)[::-1] + run(b(29), b(40))[::-1] + fade(F[b(29)], F[b(8)], 3) + run(b(8), b(40)) + run(b(40), b(60), 2) + fade(F[b(60)], STILL, 4) + brush('rnd', 13), 'b', [0.86, (5.88, 7.4)]),
    'great': lambda: (run(162, 206), 'a', [(162 / 24, 8.4)]),
    'bye': lambda: (run(204, 242) + pend(239, 241, .6, .1), 'a', [(204 / 24, 10.08)]),
}


def make(n): fr, s, p = CL[n](); snd(s, p, n); vid(fr, n)


if __name__ == '__main__':
    if len(sys.argv) > 1: make(sys.argv[1])
    else:  # каждая сцена — своим процессом
        with ThreadPoolExecutor(3) as ex: list(ex.map(lambda n: subprocess.run([sys.executable, __file__, n], check=True), ('up', 'rnd', 'hello', 'show', 'great', 'bye')))
