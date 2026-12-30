"""Кандидаты: синтез слова голосом v в режиме r (iso — одно слово, car — вслед за вводной фразой, вырезано по паузе)"""
import os,numpy as np,syn,onnxruntime as ort
from phon import *
PV=['amy','alba','jenny','hfc','lessac']
_k=[None]
def koko(t,v,sp,ph=False):
    from kokoro_onnx import Kokoro
    if _k[0] is None:
        if not os.path.exists('vall.npz'): np.savez('vall.tmp.npz',**{x:np.fromfile(x+'.bin',np.float32).reshape(-1,1,256) for x in ('bf_emma','bf_isabella','af_heart','af_bella','bm_george','am_michael')}); os.replace('vall.tmp.npz','vall.npz')
        o=ort.SessionOptions(); o.intra_op_num_threads=1; o.log_severity_level=3
        _k[0]=Kokoro.from_session(ort.InferenceSession('model.onnx',o),'vall.npz') if hasattr(Kokoro,'from_session') else Kokoro('model.onnx','vall.npz')
    return _k[0].create(t,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us',is_phonemes=ph)
def env(a,sr):
    h=int(sr*.01); return np.array([np.sqrt((a[i:i+h]**2).mean()) for i in range(0,len(a)-h,h)]),h
def tail(a,sr):  # после самой длинной паузы (>120 мс) во второй половине
    e,h=env(a,sr); g=e>e.max()*.02; k=np.where(g)[0]; 
    if not len(k): return a
    best=(0,0); st=None
    for i in range(k[0],k[-1]+1):
        if not g[i]: st=i if st is None else st
        elif st is not None:
            if i-st>best[0] : best=(i-st,i)
            st=None
    return a[max(0,best[1]*h-int(.04*sr)):] if best[0]>=12 else None
def trim(a,sr):
    e,h=env(a,sr); g=np.where(e>e.max()*.02)[0]; a=a[max(0,g[0]*h-int(.03*sr)):min(len(a),(g[-1]+1)*h+int(.06*sr))].copy(); n=int(.008*sr); q=int(.04*sr); a[:n]*=np.linspace(0,1,n); a[-q:]*=np.linspace(1,0,q); return a
def make(w,v,r,sp=1.0,txt=None):
    t=txt or w
    if r=='car': t='Listen to the word... '+t[:1].upper()+t[1:] if t[0]!='[' else 'Listen to the word... '+t
    if v in PV: a,sr=syn.piper(t+'.',v,1.3/sp)
    else: a,sr=koko(t+'.',v,.8*sp)
    if r=='car':
        a=tail(a,sr)
        if a is None: return None
    return trim(a,sr),sr
def rs(a,sr): return np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32)
