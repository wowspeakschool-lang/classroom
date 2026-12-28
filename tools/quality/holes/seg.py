"""Оценка каждой прозрачной области: предмет или просвет. python3 seg.py модель часть всего [предел] → scratchpad/seg_<модель>_<часть>.json {файл:[[x0,y0,x1,y1,площадь,средняя маска],…]}"""
import sys,json,time,numpy as np,onnxruntime as ort
from PIL import Image
from scipy.ndimage import label,find_objects
from find import pockets,M
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'
mdl,p,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); lim=int(sys.argv[4]) if len(sys.argv)>4 else 10**6
so=ort.SessionOptions(); so.intra_op_num_threads=1; s=ort.InferenceSession(f'/tmp/m/{mdl}.onnx',so); nm=s.get_inputs()[0].name; sh=s.get_inputs()[0].shape
C=json.load(open('cand.json'))[:lim][p::n]; out={}; t=time.time()
for r in C:
    im=Image.open(M+r[0]).convert('RGBA'); a=np.array(im); k,_=pockets(a[...,3]); w=Image.new('RGBA',im.size,'white'); w.alpha_composite(im); x=np.array(w.convert('RGB').resize((1024,1024),Image.BILINEAR)).astype('float32')/255
    x=(x-.5)/1 if mdl=='isnet' else (x-[.485,.456,.406])/[.229,.224,.225]
    y=s.run(None,{nm:x.transpose(2,0,1)[None].astype('float32')})[0].squeeze()
    if mdl!='isnet': y=1/(1+np.exp(-y))
    y=(y-y.min())/(y.max()-y.min()+1e-6); y=np.array(Image.fromarray(y.astype('float32')).resize(im.size,Image.BILINEAR)); l,_=label(k); L=[]
    for i,o in enumerate(find_objects(l),1):
        m=l[o]==i
        if m.sum()>=.0009*k.size: L.append([o[1].start,o[0].start,o[1].stop,o[0].stop,int(m.sum()),round(float(y[o][m].mean()),3)])
    out[r[0]]=L; json.dump(out,open(D+f'seg_{mdl}_{p}.json','w'))
print(p,len(out),round((time.time()-t)/max(1,len(out)),2),'с/шт')
