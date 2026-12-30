"""Склейка: words.pkl (лучшее слово) → dz/*.mp3 и les/*.mp3"""
import json,os,pickle,re,sys; from vo import *
D='/home/user/classroom/builds/fonika_10_12/v2/'; slug=lambda t:re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_'); SR=22050
def res(a,sr): return a if sr==SR else np.interp(np.arange(0,len(a),sr/SR),np.arange(len(a)),a).astype(np.float32)
def lev(a): return a/np.sqrt((a[np.abs(a)>.02*np.abs(a).max()]**2).mean())*.12
OV=json.load(open('ov.json')) if os.path.exists('ov.json') else {}
def word(w):
    C=[]
    for x in (w,w.lower(),w.capitalize()):
        f=f'best/{x}.pkl'
        if os.path.exists(f) and os.path.exists(f'best/{x}.js'):
            P0=pickle.load(open(f,'rb'))
            for r in json.load(open(f'best/{x}.js')):
                if 'P#' not in r[7]: c=P0[r[1]]; C.append((r[0],c[4],c[5],r[7],r[2:7]))
        f=f'best2/{x}.pkl'
        if os.path.exists(f):
            for r in pickle.load(open(f,'rb')):
                if r[6]!='alba1.5' and len(r[7])<1.1*r[8]: C.append((r[0],r[7],r[8],r[6],r[1:6]))
    f=f'phr/{slug(w)}.pkl'
    if os.path.exists(f):
        b=pickle.load(open(f,'rb')); C.append((9 if b[0]==3 else 4 if b[0]==2 else 0,b[5],b[6],b[1]+'фраза',b[3:5]))
    if w.lower() in OV:
        a=rd(OV[w.lower()]); return trim(a,16000),16000,'голос Анны',10,''
    if not C: raise KeyError(w)
    C.sort(key=lambda c:-c[0]); c=C[0]; return c[1],c[2],c[3],c[0],c[4]
