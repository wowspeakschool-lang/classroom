import wave, numpy as np
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
v=PiperVoice.load('/tmp/claude-0/s/505581203606/scratchpad/zvuk/alba.onnx')
m=WhisperModel('small.en',device='cpu',compute_type='int8')
import subprocess
for i,(t,ls) in enumerate([('My little brother often has [[ˈiəɹˌeɪk]].',1.15),('My little brother often has [[ˈiəɹˌeɪk]].',1.25)]):
    with wave.open(f'fr{i}.wav','wb') as w: v.synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=ls,noise_scale=.4,noise_w_scale=.4))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'fr{i}.wav','-ar','16000','-ac','1',f'fr{i}_16.wav'],check=True)
    r=wave.open(f'fr{i}_16.wav'); a=np.frombuffer(r.readframes(r.getnframes()),np.int16).astype(np.float32)/32768
    print(i,ls,round(len(a)/16000,2),' '.join(s.text for s in m.transcribe(a,language='en')[0]))
