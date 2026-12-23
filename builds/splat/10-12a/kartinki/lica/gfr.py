import numpy as np,cv2,onnxruntime as ort
from PIL import Image
D='/tmp/claude-0/s/974123487972/scratchpad/';M='/home/user/classroom/media/splat/10-12a/'
T=np.float32([[192.98,239.95],[318.9,240.19],[256.63,314.02],[201.26,371.41],[313.09,371.15]])
L={'seller':[[67.7,36.7],[83.8,33],[75.6,42.3],[74,55],[89.7,53.6]],'dir_panic':[[95,58],[115,57.7],[107,68.5],[98.8,84.6],[111.5,83.8]],'addis_think':[[45.7,34.7],[61.3,31.3],[59.3,40.7],[50.7,48.7],[65,45.7]],'addis_happy':[[93.1,47.4],[107.2,49],[101.5,55.1],[92.6,60.5],[105.4,63.6]],'dir_happy':[[168,48.5],[185.8,45.4],[179.2,57],[171.9,68.5],[189.2,65.4]]}
so=ort.SessionOptions();so.intra_op_num_threads=4
S={n:ort.InferenceSession(D+f'gf/{n}.onnx',so) for n in('gfpgan_1.4','codeformer')}
out=Image.new('RGB',(2000,1640),(120,85,60))
for i,(n,l) in enumerate(L.items()):
    o=Image.open(D+'old/'+n+'.webp').convert('RGBA');c=Image.open(M+n+'.webp').convert('RGBA');W,H=c.size;k=np.array([W/o.width,H/o.height])
    def comp(im):
        b=Image.new('RGBA',im.size,(150,140,130,255));b.alpha_composite(im);return np.array(b.convert('RGB'))
    lz=comp(o.resize((W,H),Image.LANCZOS));sr=comp(c);src=(lz*.65+sr*.35).astype('uint8');pts=np.float32(l)*k
    A,_=cv2.estimateAffinePartial2D(pts.astype('float32'),T,method=cv2.LMEDS);f=cv2.warpAffine(src,A,(512,512),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    x=((f/255.-.5)/.5).transpose(2,0,1)[None].astype('float32');rs=[('исх',c)]
    for m,s in S.items():
        fd={s.get_inputs()[0].name:x}
        if len(s.get_inputs())>1:fd[s.get_inputs()[1].name]=np.array([.9],dtype=np.double if 'double' in s.get_inputs()[1].type else np.float32)
        y=s.run(None,fd)[0][0].transpose(1,2,0);y=(np.clip(y,-1,1)+1)*127.5
        mk=np.zeros((512,512),'float32');cv2.ellipse(mk,(256,290),(135,165),0,0,360,1,-1);mk=cv2.GaussianBlur(mk,(0,0),22)
        Ai=cv2.invertAffineTransform(A);yb=cv2.warpAffine(y.astype('float32'),Ai,(W,H),flags=cv2.INTER_AREA);mb=cv2.warpAffine(mk,Ai,(W,H))[...,None]
        a=np.array(c).astype('float32');a[...,:3]=a[...,:3]*(1-mb)+yb*mb;r=Image.fromarray(a.clip(0,255).astype('uint8'));r.save(D+f'gf/{n}_{m[:4]}.png');rs.append((m,r))
    cx,cy=pts.mean(0);R=np.linalg.norm(pts[0]-pts[1])*2.6
    for j,(m,r) in enumerate(rs):
        q=Image.new('RGBA',r.size,(120,85,60,255));q.alpha_composite(r);out.paste(q.crop((int(cx-R),int(cy-R),int(cx+R),int(cy+R))).resize((395,540),3).convert('RGB') if 0 else q.crop((int(cx-R),int(cy-R*1.1),int(cx+R),int(cy+R*1.1))).resize((395,435),3).convert('RGB'),(i*400,j*445))
out.crop((0,0,2000,1340)).save(D+'t1.png')
