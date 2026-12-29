# распознаём запись и сравниваем звучание (фонемы) с тем, что просили: python asr.py часть/всего
import sys,json,re,difflib,subprocess,numpy as np,os
sys.path.insert(0,'/home/user/classroom/tools'); from trainer_tts import jobs
import sherpa_onnx as s; from piper_tts import PiperVoice
a,b=(int(x) for x in sys.argv[1].split('/')); lim=int(sys.argv[2]) if len(sys.argv)>2 else 10**9
W='sherpa-onnx-whisper-base.en/base.en-'; r=s.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',num_threads=1)
t=PiperVoice.load('pi/vits-piper-en_GB-alba-medium/en_GB-alba-medium.onnx'); ph=lambda x:re.sub(r"[^a-zəɪʊɛæɑɒɔʌɜɐθðʃʒŋɹɡʤʧ]",'',''.join(sum(t.phonemize(x),[])))
J=sorted(jobs(json.load(open('main.json'))).items())[a-1::b]; J=[x for x in J if os.path.exists(f'emma/{x[0]}.mp3')][:lim]; o=[]
for k,x in J:
    w=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'emma/{k}.mp3','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,'float32'); w=np.concatenate([np.zeros(4000,'float32'),w,np.zeros(6000,'float32')])
    st=r.create_stream(); st.accept_waveform(16000,w); r.decode_stream(st); h=st.result.text.strip()
    q=difflib.SequenceMatcher(None,ph(x),ph(h) if h else '').ratio(); o.append([k,x,h,round(q,2)])
json.dump(o,open(f'asrE_{a}.json','w'),ensure_ascii=False); print(a,len(o),sum(x[3]<.6 for x in o),[x for x in o if x[3]<.6][:12])
