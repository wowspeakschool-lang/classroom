"""Чёткость роликов звонка: python3 tools/chetkost_zvonok.py <ролик 720×720> <кадры.npy>  → кадры 1440×1440.
Модель realesr-general-x4v3.onnx (huggingface.co/Heliosoph/realesrgan-onnx) — путь в переменной SR_MODEL. Около 5 секунд на кадр.
80 % обработанного + 20 % исходного: чтобы не пропадала фактура шёрстки и чешуи."""
import os, subprocess, sys
import cv2, numpy as np, onnxruntime as ort
src, out = sys.argv[1:3]; S = 720
F = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', src, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout, np.uint8).reshape(-1, S, S, 3)
o = ort.SessionOptions(); o.intra_op_num_threads = 2; cv2.setNumThreads(1)
M = ort.InferenceSession(os.environ['SR_MODEL'], o, providers=['CPUExecutionProvider']); name = M.get_inputs()[0].name
R = np.lib.format.open_memmap(out, 'w+', np.uint8, (len(F), 2 * S, 2 * S, 3))
for i, f in enumerate(F):
    r = M.run(None, {name: (f.transpose(2, 0, 1)[None] / 255).astype(np.float32)})[0][0].transpose(1, 2, 0)
    r = cv2.resize((r.clip(0, 1) * 255).astype(np.uint8), (2 * S, 2 * S), interpolation=cv2.INTER_AREA)
    R[i] = cv2.addWeighted(r, .8, cv2.resize(f, (2 * S, 2 * S), interpolation=cv2.INTER_CUBIC), .2, 0)
    if i % 20 == 0: print(i, len(F), flush=True)
R.flush(); print('ГОТОВО', flush=True)
