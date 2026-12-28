# вторая проверка новых записей другой моделью (base.en) 
import json,sys,subprocess,numpy as np
i=int(sys.argv[1]); sys.argv=['x']
from faster_whisper import WhisperModel
Z=json.load(open('zameny.json')); m=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=1)
o=open(f'syn/p2_{i}.jsonl','w')
for z in Z[i::4]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',z['novaya'],'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
    h=' '.join(x.text.strip() for x in m.transcribe(a,beam_size=5,language='en',temperature=0,condition_on_previous_text=False)[0])
    o.write(json.dumps([z['no'],z['text'],h,len(a)/16000,float(np.abs(a).max()),float(np.sqrt((a**2).mean()))],ensure_ascii=False)+'\n'); o.flush()
