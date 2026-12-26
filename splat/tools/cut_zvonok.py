"""Нарезка одного 10-секундного ролика из генератора на сцены звонка (zvonok_demo.html).
python3 tools/cut_zvonok.py ролик.mp4  → media/zvonok/v2/{hello,show,up,rnd,great,bye}.mp4/.webm/.mp3
Речь замедляем (SLOW), паузы, пока ребёнок делает, — спокойный кусочек туда-обратно; стыки сглаживаем по движению.
"""
import os, subprocess, sys
import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(R, 'media/zvonok/v2'); os.makedirs(OUT, exist_ok=True)
SRC, FPS, SLOW, S = sys.argv[1], 24, .86, 720
raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', SRC, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, S, S, 3)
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


def run(a, b, sp=SLOW):  # кадры a..b со скоростью sp
    n = int(round((b - a) / sp)); o = []
    for i in range(n): x = a + i * sp; j = int(x); o.append(mid(j, min(j + 1, len(F) - 1), x - j))
    return o


def joint(a, b, n=6): return [mid(a, b, (i + 1) / (n + 1)) for i in range(n)]


def pend(a, b, sec, sp):  # спокойно туда-обратно
    o = []; w = b - a
    for i in range(int(sec * FPS)):
        x = a + w * (.5 - .5 * np.cos(np.pi * i * sp / w)); j = int(x); o.append(mid(j, j + 1, x - j))
    return o


def snd(parts, name):  # parts: (с, по) в секундах ролика или число — пауза
    fl, lb = [], []
    for i, p in enumerate(parts):
        if isinstance(p, tuple): fl.append(f'[0:a]atrim={p[0]}:{p[1]},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,afade=t=in:d=0.02,areverse,afade=t=in:d=0.05,areverse,atempo={SLOW}[p{i}]')
        else: fl.append(f'anullsrc=r=44100:cl=mono,atrim=0:{p}[p{i}]')
        lb.append(f'[p{i}]')
    fl.append(''.join(lb) + (f'concat=n={len(parts)}:v=0:a=1,' if len(parts) > 1 else '') + 'volume={V}dB[o]')
    v = subprocess.run(['ffmpeg', '-nostdin', '-i', SRC, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    top = float(v.split('max_volume:')[1].split('dB')[0])
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', SRC, '-filter_complex', ';'.join(fl).replace('{V}', f'{-1.5 - top:.1f}'), '-map', '[o]', '-b:a', '128k', f'{OUT}/{name}.mp3'], check=True)


def vid(fr, name):
    raw = b''.join(f.tobytes() for f in fr)
    for ext, c in (('mp4', ['-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']), ('webm', ['-c:v', 'libvpx-vp9', '-crf', '33', '-b:v', '0', '-deadline', 'realtime', '-cpu-used', '5', '-row-mt', '1', '-pix_fmt', 'yuv420p'])):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S}', '-r', str(FPS), '-i', '-', *c, f'{OUT}/{name}.{ext}'], input=raw, check=True)
    print(name, round(len(fr) / FPS, 2), 'с')


J = 6 / FPS  # длина сглаженного стыка
CL = {
    'hello': (run(0, 44) + pend(43, 45, .6, .1), [(0, 1.85)]),
    'show': (run(47, 84) + joint(84, 202, 7) + pend(202, 209, 6.5, .35), [(47 / 24, 3.55)]),
    'up': (run(85, 124) + joint(124, 103, 4) + run(103, 126) + joint(126, 124, 2) + pend(124, 135, 11, .8), [(85 / 24, 124 / 24), 4 / FPS, (4.08, 5.2)]),
    'rnd': (run(134, 173) + joint(173, 134, 4) + run(134, 173) + pend(166, 176, 11, .8), [(134 / 24, 173 / 24), 4 / FPS, (134 / 24, 173 / 24)]),
    'great': (run(176, 213), [(176 / 24, 8.85)]),
    'bye': (run(210, 242) + pend(238, 241, .5, .1), [(210 / 24, 10.08)]),
}
if __name__ == '__main__':
    with ThreadPoolExecutor(3) as ex:
        only = sys.argv[2:]  # «sound» — пересобрать только звук
        list(ex.map(lambda n: (snd(CL[n][1], n), None if 'sound' in only else vid(CL[n][0], n)), CL))
