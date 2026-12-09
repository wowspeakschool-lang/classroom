# -*- coding: utf-8 -*-
"""Видеоурок «слайды + диктор»: сценарий (JSON) → mp4.

    python3 -I spotlight/videos/make_video.py spotlight/videos/scripts/a-an.json OUT_DIR

Сценарий: {"title", "slides":[{"html": "...", "steps":[{"show": N, "say":[["ru"|"en", "текст"] | ["pause", сек]]}]}]}.
В html элементы с data-step="k" появляются на шаге k (на шаге show видны все с k <= show).
Голос — Yandex SpeechKit v3 (ключ подставляет прокси среды), ru — marina, en — john.
В русских репликах ставить ударение «+» перед ударной гласной во всех словах, где диктор может ошибиться.
Английское — целыми фразами (It's a cat.), не отдельными словами «a.»: так ударение и интонация верные.
Готовый mp4 — в Supabase Storage, не в репозиторий.
"""
import base64, json, os, subprocess, sys, urllib.parse, urllib.request

SPEECH = 'https://tts.api.cloud.yandex.net/tts/v3/utteranceSynthesis'
VOICE = {'ru': 'marina', 'en': 'john'}
SPEED = {'ru': 0.95, 'en': 0.85}
W, H = 1280, 720

CSS = """
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;font-family:'DejaVu Sans',sans-serif;background:#FFF8EC;color:#2B2D42;overflow:hidden}
.slide{position:absolute;inset:0;padding:56px 80px;display:flex;flex-direction:column;gap:28px}
h1{font-size:64px;color:#E4572E}
h2{font-size:48px;color:#3D5A80}
p{font-size:36px;line-height:1.35}
.row{display:flex;gap:28px;flex-wrap:wrap;align-items:center}
.card{font-size:46px;font-weight:bold;padding:18px 34px;border-radius:22px;background:#fff;box-shadow:0 6px 0 #E0D5C3;border:4px solid #3D5A80}
.card.a{border-color:#2A9D8F}.card.an{border-color:#E9A23B}.card.no{border-color:#C0392B;text-decoration:line-through;color:#C0392B}
.card.ok{border-color:#2A9D8F;background:#E8F6F3}
.art{color:#E4572E}
.big{font-size:120px;font-weight:bold;color:#E4572E}
.note{font-size:32px;background:#FFE8A3;border-radius:18px;padding:16px 28px}
.corner{position:absolute;right:40px;bottom:28px;font-size:22px;color:#9A8C7A}
[data-step]{visibility:hidden}
"""

def tts(lang, text, out):
    """SpeechKit API v3. В русском тексте ударение — «+» перед ударной гласной."""
    voice = VOICE[lang]
    body = {'text': text, 'outputAudioSpec': {'containerAudio': {'containerAudioType': 'WAV'}},
            'hints': [{'voice': voice}, {'speed': SPEED[lang]}], 'loudnessNormalizationType': 'LUFS'}
    req = urllib.request.Request(SPEECH, data=json.dumps(body).encode(),
                                 headers={'Authorization': 'Api-Key proxy-injected', 'x-folder-id': os.environ['YANDEX_FOLDER_ID']})
    with urllib.request.urlopen(req, timeout=60) as r:
        raw = r.read().decode()
    data = b''.join(base64.b64decode(json.loads(l)['result']['audioChunk']['data']) for l in raw.splitlines() if l.strip())
    open(out, 'wb').write(data)

def run(*a):
    subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))

def main(script, out_dir):
    S = json.load(open(script))
    os.makedirs(out_dir, exist_ok=True)
    tmp = os.path.join(out_dir, 'tmp'); os.makedirs(tmp, exist_ok=True)
    # 1) кадры
    pages, frames = [], []
    for si, sl in enumerate(S['slides']):
        html = f"<!doctype html><meta charset=utf-8><style>{CSS}</style><div class=slide>{sl['html']}</div><div class=corner>{S.get('corner','')}</div>"
        for st in sl['steps']:
            png = os.path.join(tmp, f's{si:02d}_{len(frames):03d}.png')
            frames.append((html, st['show'], png, st['say']))
    js = os.path.join(tmp, 'shot.js')
    json.dump([[h, n, p] for h, n, p, _ in frames], open(os.path.join(tmp, 'frames.json'), 'w'))
    open(js, 'w').write("""const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const fr=JSON.parse(fs.readFileSync(process.argv[2]));const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
for(const [h,n,png] of fr){await p.setContent(h);await p.evaluate(n=>document.querySelectorAll('[data-step]').forEach(e=>{if(+e.dataset.step<=n)e.style.visibility='visible'}),n);await p.screenshot({path:png});}
await b.close();})();""")
    run('node', js, os.path.join(tmp, 'frames.json'))
    # 2) звук и куски видео
    parts = []
    for i, (_, _, png, say) in enumerate(frames):
        auds = []
        for j, (kind, val) in enumerate(say):
            a = os.path.join(tmp, f'a{i:03d}_{j}.wav')
            if kind == 'pause':
                run('ffmpeg', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-t', str(val), a)
            else:
                raw = a[:-4] + '_raw.wav'; tts(kind, val, raw)
                run('ffmpeg', '-y', '-i', raw, '-ar', '48000', '-ac', '1', '-af', 'apad=pad_dur=0.35', a)
            auds.append(a)
        lst = os.path.join(tmp, f'l{i:03d}.txt'); open(lst, 'w').write(''.join(f"file '{x}'\n" for x in auds))
        wav = os.path.join(tmp, f'st{i:03d}.wav')
        run('ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-af', 'apad=pad_dur=0.6', wav)
        mp4 = os.path.join(tmp, f'v{i:03d}.mp4')
        run('ffmpeg', '-y', '-loop', '1', '-framerate', '25', '-i', png, '-i', wav, '-t', f'{dur(wav):.3f}',
            '-c:v', 'libx264', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-r', '25', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', mp4)
        parts.append(mp4)
    lst = os.path.join(tmp, 'all.txt'); open(lst, 'w').write(''.join(f"file '{x}'\n" for x in parts))
    out = os.path.join(out_dir, S['file'])
    run('ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', out)
    print(out, f'{dur(out):.0f} с', f'{os.path.getsize(out)//1024} КБ')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
