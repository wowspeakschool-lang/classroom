"""Озвучка уроков Splat: Piper (имя голоса: alan, alba, ryan …) и Kokoro-82M (имя с «k:», живее; Анна 23.12.2026 забраковала amy, joe и alba у тренера).
Голос: 'alan' | 'alan+r' (робот) | 'amy+' (ребёнок) | 'k:am_puck' | 'k:am_puck@1.1' (скорость) | 'k:am_puck^1.12' (выше тоном).
venv/bin/python golosa.py <папка pip> <7-9a|7-9b|10-12a|10-12b> <куда> [ключи]; модель Kokoro — <папка pip>/../kok (HuggingFace onnx-community/Kokoro-82M-v1.0-ONNX)."""
import sys, os, re, subprocess, importlib.util
from concurrent.futures import ThreadPoolExecutor as T
D = os.path.dirname(os.path.abspath(__file__))
def load(d):
    s = importlib.util.spec_from_file_location('z', f'{D}/{d}/zvuk.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.Z
_K = None
def kokoro(P):
    global _K
    if _K is None:
        import numpy as np, glob; from kokoro_onnx import Kokoro
        K = P + '/../kok'; np.savez(K + '/voices.npz', **{os.path.basename(f)[:-4]: np.fromfile(f, np.float32).reshape(-1, 1, 256) for f in glob.glob(K + '/*.bin')}); _K = Kokoro(K + '/model.onnx', K + '/voices.npz')
    return _K
ROBOT = "asetrate=22050*1.08,aresample=22050,flanger=delay=3:depth=1:speed=6,aecho=0.8:0.7:14|23:0.45|0.3,volume=1.3"
def one(P, v, t, out):
    w = out[:-4] + '.wav'; f = []
    if v.startswith('k:'):
        import soundfile as sf
        n = re.match(r'k:(\w+)', v)[1]; sp = float((re.search(r'@([\d.]+)', v) or [0, .95])[1]); up = float((re.search(r'\^([\d.]+)', v) or [0, 1])[1])
        a, sr = kokoro(P).create(t, voice=n, speed=sp / up if up != 1 else sp, lang='en-gb' if n[0] == 'b' else 'en-us'); sf.write(w, a, sr)
        f = ['-af', (f'asetrate={sr}*{up},aresample={sr},' if up != 1 else '') + 'silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-17:TP=-1.5,aresample=24000,apad=pad_dur=0.12']
    else:
        b = v.split('+')[0]; subprocess.run([P + '/v/bin/piper', '-m', f'{P}/{b}.onnx', '-f', w], input=t.encode(), check=True, capture_output=True)
        if v.endswith('+r'): f = ['-af', ROBOT]
        elif v.endswith('+'): f = ['-af', 'asetrate=22050*1.22,aresample=22050,atempo=0.88']
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, *f, '-codec:a', 'libmp3lame', '-q:a', '3', out], check=True); os.remove(w)
if __name__ == '__main__':
    P, d, o = sys.argv[1:4]; Z = load(d); ks = sys.argv[4:] or list(Z); os.makedirs(o, exist_ok=True)
    k = [x for x in ks if Z[x][0].startswith('k:')]; [one(P, *Z[x], f'{o}/{x}.mp3') for x in k]
    with T(4) as e: list(e.map(lambda x: one(P, *Z[x], f'{o}/{x}.mp3'), [x for x in ks if x not in k]))
    print(d, 'Kokoro', len(k), 'Piper', len(ks) - len(k))
