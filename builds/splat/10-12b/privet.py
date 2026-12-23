"""Приветствия стран на родном языке: Kokoro по фонемам, голосом того же героя. Взяты: saudi_1, india_1, korea_1, australia_0 (hi2), japan_b0, spain_b0→spain_0, finland — hi.py. Кладутся в папку звука как h_<страна>.mp3. ОБЫЧНЫЙ golosa.py эти ключи не генерировать — выйдет по-английски."""
import sys,subprocess,numpy as np;sys.path.insert(0,'/home/user/classroom/builds/splat');import golosa,soundfile as sf
from faster_whisper import WhisperModel
K=golosa.kokoro('pip');m=WhisperModel('small',compute_type='int8',cpu_threads=4)
V={'saudi':('am_echo',1.14,'ar',['mˈɑɾhɑbɑ!','mˈɑːɹhɑːbˌɑː!']),'india':('af_nova',1.0,'hi',['nəməstˈeɪ!','nˌʌməstˈeː!']),'japan':('af_sarah',1.1,'ja',['koʊnnˈiːtʃiwˌɑ!','kˌɔnːˈiːtʃiːwˌɑː!']),'finland':('bm_fable',1.14,'fi',['mˈɔɪ!','mˈɔi!']),'spain':('bf_lily',1.06,'es',['ˈolɑ!','ˈəʊlɑː!']),'korea':('am_puck',1.12,'ko',['ˈɑːnjɔŋ!','ˌɑnnjˈʌŋ!']),'australia':('am_michael',1.14,'en',['ɡədˈAɪ!','ɡədˈaɪ!','ɡədˈAt!'])}
for k,(v,up,wl,ps) in V.items():
    for i,p in enumerate(ps):
        for sp in(.8,):
            a,sr=K.create(p,voice=v,speed=sp/up,lang='en-us',is_phonemes=True);f=f'hi/{k}_{i}';sf.write(f+'.wav',a,sr)
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f+'.wav','-af',f'asetrate={sr}*{up},aresample={sr},silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-17:TP=-1.5,aresample=24000,apad=pad_dur=0.12','-q:a','3',f+'.mp3'],check=True)
            r=subprocess.run(['ffmpeg','-loglevel','error','-i',f+'.mp3','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(r,np.float32)
            t=lambda l:' '.join(q.text for q in m.transcribe(x,language=l,beam_size=3)[0]).strip()
            print(k,i,p,round(len(x)/16000,1),'→',t(wl),'|',t('en'),flush=True)
