"""Увеличение x4 (Real-ESRGAN). Модель - m.onnx (huggingface.co/imgdesignart/realesrgan-x4-onnx, onnx/model.onnx) в папке CHETKOST; там же кэш. Нет модели - Lanczos."""
import os,hashlib,numpy as np
from PIL import Image
_S=None
D=os.environ.get('CHETKOST','/tmp/claude-0/s/329328240487/scratchpad/e11b/gg2/model/')
def x4(im):
    global _S
    rgb=np.array(im.convert('RGB')); f=D+hashlib.md5(rgb.tobytes()+str(rgb.shape).encode()).hexdigest()[:12]+'.png'
    if os.path.exists(f): return Image.open(f).convert('RGB')
    if not os.path.exists(D+'m.onnx'): print('нет модели, Lanczos'); return im.convert('RGB').resize((im.width*4,im.height*4),Image.LANCZOS)
    import onnxruntime as ort
    if _S is None:
        so=ort.SessionOptions(); so.intra_op_num_threads=4; _S=ort.InferenceSession(D+'m.onnx',so,providers=['CPUExecutionProvider'])
    P=8;T=48;h,w=rgb.shape[:2];H=-(-h//T)*T;W=-(-w//T)*T;o=np.zeros((H*4,W*4,3),np.float32); n=_S.get_inputs()[0].name
    a=np.pad(rgb,((P,P+H-h),(P,P+W-w),(0,0)),'edge').astype(np.float32)/255
    for y in range(0,h,T):
        for x in range(0,w,T):
            r=_S.run(None,{n:a[y:y+64,x:x+64].transpose(2,0,1)[None]})[0][0].transpose(1,2,0); o[y*4:(y+T)*4,x*4:(x+T)*4]=r[P*4:-P*4,P*4:-P*4]
    q=Image.fromarray((o[:h*4,:w*4].clip(0,1)*255).round().astype(np.uint8)); q.save(f); return q
