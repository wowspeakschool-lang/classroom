import wave,subprocess,numpy as np,os,re
from piper import PiperVoice, SynthesisConfig
_v={}
def piper(t,voice='alba',ls=1.15):
    v=_v.setdefault(voice,PiperVoice.load(voice+'.onnx'))
    a=np.concatenate([c.audio_float_array for c in v.synthesize(t,syn_config=SynthesisConfig(length_scale=ls))]); return a,v.config.sample_rate
_k=None
def koko(t,sp=.85,name='bf_emma',ph=False):
    global _k
    from kokoro_onnx import Kokoro
    if _k is None:
        np.savez('voices.npz',bf_emma=np.fromfile('bf_emma.bin',np.float32).reshape(-1,1,256)); _k=Kokoro('model.onnx','voices.npz')
    return _k.create(t,voice=name,speed=sp,lang='en-gb',is_phonemes=ph)
def save(a,sr,f):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','loudnorm=I=-17:TP=-1.5','-ar','44100','-codec:a','libmp3lame','-q:a','3',f],input=np.asarray(a,np.float32).tobytes(),check=True)
