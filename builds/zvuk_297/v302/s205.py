import wave,numpy as np
from piper import PiperVoice, SynthesisConfig
V={v:PiperVoice.load(f'../zvuk/{v}.onnx') for v in('alba','amy')}
A='hʊɹˈeɪ'
K=[]
for v in('amy','alba'):
    K+=[(f'205_{v}_1',v,f'[[{A}]]. [[{A}]].',1.1),(f'205_{v}_2',v,f'[[{A}, {A}]].',1.2),(f'205_{v}_3',v,f'[[{A}! {A}!]].',1.15),(f'205_{v}_4',v,'[[həɹˈeɪ, həɹˈeɪ]].',1.2)]
print([''.join(x) for x in V['amy'].phonemize(K[2][2])])
for i,v,t,s in K:
    for d in range(3):
        with wave.open(f'{i}_{d}.wav','wb') as w: V[v].synthesize_wav(t,w,syn_config=SynthesisConfig(length_scale=s))
from faster_whisper import WhisperModel
def rd(f):
    w=wave.open(f);a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f4')/32768;return np.interp(np.arange(0,len(a),w.getframerate()/16000),np.arange(len(a)),a).astype('f4')
for m in('base.en','small.en'):
    M=WhisperModel(m,compute_type='int8',cpu_threads=3)
    for i,*_ in K: print(m,i,[''.join(s.text for s in M.transcribe(rd(f'{i}_{d}.wav'),beam_size=3,language='en')[0]).strip() for d in range(3)],flush=True)
