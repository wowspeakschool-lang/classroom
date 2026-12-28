import subprocess,numpy as np,wave,warnings;warnings.simplefilter('ignore')
from piper import PiperVoice,SynthesisConfig
V={n:PiperVoice.load(p) for n,p in {'alba':'../zvuk/alba.onnx','amy':'../zvuk/amy.onnx'}.items()}
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4)
for k,(n,t,ls) in enumerate([('amy','[[ˈɪəɹˌeɪk]].',1.0),('amy','[[ˈɪəɹˌeɪk]].',1.25),('amy','[[ˈiəɹeɪk]].',1.25),('alba','[[ˈɪəɹˌeɪk]].',1.3),('alba','[[ˈiəɹˌeɪk]].',1.45),('alba','[[ˈɪəɹˌeɪk]].',1.6)]):
    f=f'ear3/s{k}';w=wave.open(f+'.wav','wb');V[n].synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=ls,noise_scale=.4,noise_w_scale=.4));w.close()
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f+'.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype('f')/32768
    s,_=m.transcribe(np.concatenate([np.zeros(4000,'f'),a,np.zeros(8000,'f')]),language='en')
    e=np.array([np.sqrt((a[i:i+320]**2).mean()) for i in range(0,len(a)-320,160)]);g=np.where(e>.08*e.max())[0];vo=e[g[0]:g[-1]];c=vo[int(len(vo)*.25):int(len(vo)*.6)]
    print(k,n,t,ls,'|',' '.join(x.text for x in s)[:30],'| дл',len(g)/100,'провал',round(float(c.min()/e.max()),2),flush=True)
