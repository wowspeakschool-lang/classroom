"""Приветствия на родном языке: Supertonic 3 (pip install supertonic + faster-whisper для проверки). Выход o/<страна>_<голос>.mp3; выбранный кладём в папку звука как h_<страна>.mp3.
ВЫБОР АННЫ 24.12.2026: Омар 1, Прия 5, Юки 2, Элиас 2, Лусия 2, Минхо 3 (saudi_1, india_5, japan_2, finland_2, spain_2, korea_3); громкость при укладке: +3, +1.6, +1.2, -0.6, -3.7, -0.9 дБ с ограничителем .84 — средняя около -17 дБ."""
import subprocess,numpy as np,soundfile as sf,os
from supertonic import TTS
from faster_whisper import WhisperModel
t=TTS(auto_download=True);m=WhisperModel('small',compute_type='int8',cpu_threads=4);os.makedirs('o',exist_ok=True)
W={'saudi':('ar','مَرْحَبًا!','M'),'india':('hi','नमस्ते!','F'),'japan':('ja','こんにちは！','F'),'finland':('fi','Moi!','M'),'spain':('es','¡Hola!','F'),'korea':('ko','안녕!','M')}
for k,(l,tx,g) in W.items():
    for i in range(1,6):
        up=1.12 if g=='F' else 1.2
        a,_=t.synthesize(tx,voice_style=t.get_voice_style(voice_name=f'{g}{i}'),lang=l,total_steps=16,speed=.95/up)
        f=f'o/{k}_{i}';sf.write(f+'.wav',a[0],44100)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f+'.wav','-af',f'asetrate={int(44100*up)},aresample=44100,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-17:TP=-1.5,aresample=24000,adelay=60,apad=pad_dur=0.15','-q:a','3',f+'.mp3'],check=True)
        x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f+'.mp3','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
        print(k,i,round(len(x)/16000,2),''.join(q.text for q in m.transcribe(x,language=l,beam_size=3)[0]).strip(),flush=True)
