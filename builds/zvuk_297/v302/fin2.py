import wave,numpy as np
from piper import PiperVoice, SynthesisConfig
V=PiperVoice.load('../zvuk/amy.onnx')
def rd(f): w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2'),w.getframerate()
P=[]
for i,t in(('p1',"Look! It's a prize!"),('p3',"We win. We win. Let's celebrate.")):
    with wave.open(i+'.wav','wb') as w: V.synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=1.05))
a,r=rd('p1.wav');h,r2=rd('205_amy_3_0.wav');c,_=rd('p3.wav');assert r==r2
s=np.zeros(int(r*.25),'<i2');o=np.concatenate([a,s,h,s,c])
print([round(float(np.sqrt((x.astype(float)**2).mean()))) for x in(a,h,c)],len(o)/r)
with wave.open('full.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(r);w.writeframes(o.tobytes())
from faster_whisper import WhisperModel
M=WhisperModel('small.en',compute_type='int8',cpu_threads=4);x=np.interp(np.arange(0,len(o),r/16000),np.arange(len(o)),o).astype('f4')/32768
print(''.join(k.text for k in M.transcribe(x,beam_size=5,language='en')[0]))
