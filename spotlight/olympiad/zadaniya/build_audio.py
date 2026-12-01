"""Озвучка аудирований олимпиады: каждый текст звучит дважды с паузой.

Синтез — Piper, британский голос en_GB-alba (тот же, что на школьном сервере озвучки).
Запуск: python3 build_audio.py <папка с piper и моделью> [классы]
  python3 build_audio.py /tmp/claude-0/piper 5 6 7 8 9
Результат: audio/g<класс>_l<номер задания>.mp3
"""
import json, os, subprocess, sys, tempfile

PIPER_DIR = sys.argv[1]
GRADES = [int(g) for g in sys.argv[2:]] or [5, 6, 7, 8, 9]
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'audio')
os.makedirs(OUT, exist_ok=True)
PIPER = os.path.join(PIPER_DIR, 'venv', 'bin', 'piper')
MODEL = os.path.join(PIPER_DIR, 'en_GB-alba-medium.onnx')
PAUSE = 4  # секунд между первым и вторым прослушиванием
# Аббревиатуры синтез читает как слово («IT» — «ит»), поэтому в озвучке — по буквам
SAY = {'IT': 'I T', 'PE': 'P E', 'UK': 'U K', 'TV': 'T V', 'DJ': 'D J', 'MP3': 'M P three'}


def synth(text, wav, slow):
    import re
    text = re.sub(r'\b(' + '|'.join(SAY) + r')\b', lambda m: SAY[m.group(1)], text)
    subprocess.run([PIPER, '-m', MODEL, '-f', wav, '--length_scale', str(slow),
                    '--sentence_silence', '0.5'], input=text.encode(), check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


for g in GRADES:
    d = json.load(open(os.path.join(HERE, f'g{g}.json')))
    slow = 1.15 if g <= 6 else 1.05  # младшим чуть медленнее
    lis = [s for s in d['sections'] if s['id'] == 'listening'][0]
    for i, t in enumerate(lis['tasks'], 1):
        with tempfile.TemporaryDirectory() as tmp:
            wav = os.path.join(tmp, 'a.wav')
            synth(t['script'], wav, slow)
            mp3 = os.path.join(OUT, f'g{g}_l{i}.mp3')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-i', wav,
                            '-filter_complex',
                            f'[0:a]apad=pad_dur={PAUSE}[a0];[a0][1:a]concat=n=2:v=0:a=1',
                            '-codec:a', 'libmp3lame', '-q:a', '5', mp3], check=True)
            dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                  '-of', 'csv=p=0', mp3], capture_output=True, text=True).stdout.strip()
            print(f'g{g}_l{i}.mp3  {float(dur):.0f} c')
