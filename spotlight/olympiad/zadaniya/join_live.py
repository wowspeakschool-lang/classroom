"""Живая озвучка (присланная методистом, audio/src/gN_lM.mp3, текст звучит один раз) →
audio/gN_lM.mp3: тот же текст дважды с паузой 4 секунды, как в олимпиадных аудированиях.
Запуск: python3 join_live.py"""
import glob, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
for src in sorted(glob.glob(os.path.join(HERE, 'audio', 'src', 'g*_l*.mp3'))):
    dst = os.path.join(HERE, 'audio', os.path.basename(src))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-i', src, '-filter_complex',
                    '[0:a]apad=pad_dur=4[a0];[a0][1:a]concat=n=2:v=0:a=1', '-ar', '44100',
                    '-codec:a', 'libmp3lame', '-q:a', '3', dst], check=True)
    print(os.path.basename(dst))
