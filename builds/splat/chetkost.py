"""Чёткость спрайтов: python chetkost.py <папка webp> <куда>. Нужны onnxruntime, scipy и m.onnx рядом с местом запуска
(huggingface.co/imgdesignart/realesrgan-x4-onnx, onnx/model.onnx). Около 9 секунд на картинку."""
import sys,time,os,numpy as np,onnxruntime as ort
from PIL import Image,ImageFilter
from scipy import ndimage
so=ort.SessionOptions();so.intra_op_num_threads=4
S=ort.InferenceSession('m.onnx',so,providers=['CPUExecutionProvider']);I=S.get_inputs()[0]
def x4(rgb,P=8,skip=None):
    T=64-2*P;h,w=rgb.shape[:2];H=-(-h//T)*T;W=-(-w//T)*T;o=np.zeros((H*4,W*4,3),np.float32)
    a=np.pad(rgb,((P,P+H-h),(P,P+W-w),(0,0)),'edge').astype(np.float32)/255
    for y in range(0,h,T):
        for x in range(0,w,T):
            if skip is not None and not skip[y:y+T,x:x+T].any(): continue
            r=S.run(None,{I.name:a[y:y+64,x:x+64].transpose(2,0,1)[None]})[0][0].transpose(1,2,0)
            o[y*4:(y+T)*4,x*4:(x+T)*4]=r[P*4:-P*4,P*4:-P*4]
    return (o[:h*4,:w*4].clip(0,1)*255).round().astype(np.uint8)
def sprite(p,out,k):
    im=Image.open(p).convert('RGBA');a=np.array(im);al=a[...,3]
    # цвет под прозрачностью — от ближайшей плотной точки, чтобы край не темнел
    idx=ndimage.distance_transform_edt(al<235,return_distances=False,return_indices=True);rgb=a[...,:3][idx[0],idx[1]]
    r=Image.fromarray(x4(rgb,skip=ndimage.binary_dilation(al>0,iterations=4)));z=(round(im.width*k),round(im.height*k));r=np.array(r.resize(z,Image.LANCZOS))
    A=np.array(Image.fromarray(al).resize(z,Image.BICUBIC),float);A=np.array(Image.fromarray(A.clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(k*.35)),float);A=(np.clip((A-60)/(205-60),0,1)*255).astype(np.uint8)
    q=Image.fromarray(np.dstack([r,A]))
    q.save(out,quality=88,method=5);return q.size
if __name__=='__main__':
    d,out=sys.argv[1:3];os.makedirs(out,exist_ok=True)
    for n in sorted(os.listdir(d),key=lambda n:(n[:3] not in ('boy','gir','ed_','den','sci','coa','blo','ger','cat'),n)):
        if n.startswith(('bg_','logo_')) or os.path.exists(out+'/'+n) or not n.endswith('.webp'): continue
        t=time.time();h=Image.open(d+'/'+n).size;k=min(3,1150/max(h));print(n,sprite(d+'/'+n,out+'/'+n,k),round(time.time()-t,1),flush=True)
    print('ГОТОВО',flush=True)
