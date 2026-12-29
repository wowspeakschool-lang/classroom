import wave,json,numpy as np
from piper import PiperVoice, SynthesisConfig
R=json.load(open('../vsezv/rows.json'))
for r in R:
    if (r[9] or '').lower().startswith(('close your bag','live on my','hooray','live abroad')): print(r[0],r[1],r[2],r[3],'б',r[5],r[6],r[7],r[8],r[9],r[10])
V={v:PiperVoice.load(f'../zvuk/{v}.onnx') for v in('alba','amy')}
print([''.join(x) for x in V['amy'].phonemize('Close your bag, please.')])
K=[('own','alba','[[lˈɪv ˌɒn maɪ ˈəʊn]].',1.05),('close_amy','amy','[[klˈoʊz jʊɹ bˈæɡ, plˈiːz]].',1.05),('close_alba','alba','[[klˈəʊz jɔː bˈæɡ, plˈiːz]].',1.05)]
from faster_whisper import WhisperModel
def rd(f):
    w=wave.open(f);a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f4')/32768;return np.interp(np.arange(0,len(a),w.getframerate()/16000),np.arange(len(a)),a).astype('f4')
for i,v,t,s in K:
    for d in range(4):
        with wave.open(f'{i}_{d}.wav','wb') as w: V[v].synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=s))
for m in('base.en','small.en'):
    M=WhisperModel(m,compute_type='int8',cpu_threads=4)
    for i,*_ in K: print(m,i,[''.join(s.text for s in M.transcribe(rd(f'{i}_{d}.wav'),beam_size=3,language='en')[0]).strip() for d in range(4)],flush=True)
