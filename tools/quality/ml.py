"""Вырезка моделью isnet-general-use для картинок с белым фоном и тенями: python3 ml.py часть всего"""
import json,sys,os,numpy as np,onnxruntime as ort
from PIL import Image
from measure import path
O='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'
D=[r for r in json.load(open('dirty.json')) if r[2]>=.02]; k,n=int(sys.argv[1]),int(sys.argv[2]); lim=int(sys.argv[3]) if len(sys.argv)>3 else 10**9
so=ort.SessionOptions(); so.intra_op_num_threads=1; s=ort.InferenceSession('/tmp/m/isnet.onnx',so); nm=s.get_inputs()[0].name
for u,f,q in D[k::n][:lim]:
    out=O+'ml_'+f
    if os.path.exists(out): continue
    im=Image.open(path(u)).convert('RGBA'); w=Image.new('RGBA',im.size,'white'); w.alpha_composite(im); rgb=np.array(w.convert('RGB')).astype(float)
    x=np.array(w.convert('RGB').resize((1024,1024),Image.BILINEAR)).astype('float32')/255-.5
    m=s.run(None,{nm:x.transpose(2,0,1)[None]})[0][0,0]; m=(m-m.min())/(m.max()-m.min()+1e-6)
    A=np.array(Image.fromarray((m*255).astype('uint8')).resize(im.size,Image.LANCZOS)).astype(float)/255; A=np.clip((A-.08)/.84,0,1); A=np.minimum(A,np.array(im)[...,3]/255)
    kk=np.maximum(A,.15)[...,None]; dec=np.clip((rgb-255*(1-kk))/kk,0,255); e=((A>0)&(A<1))[...,None]; rgb=np.where(e,dec,rgb)
    Image.fromarray(np.dstack([rgb,A*255]).round().astype('uint8')).save(out,quality=90,method=4)
