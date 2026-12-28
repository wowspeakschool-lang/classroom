"""«Кукла» для чистки зубов в звонке: генератор не умеет водить щёткой вверх-вниз и по кругу,
поэтому крылышко со щёткой вырезаны из его же кадра и двигаются по расчёту (Анна, 27.12.2026).
Координаты вырезки — под ролики media/zvonok/src; для новых роликов их надо снять заново. Собирает tools/cut_zvonok.py.
"""
# «Кукла» для чистки: чистый фон и лицо (кадры роликов) + слой крылышка со щёткой, который двигаем сами
import numpy as np,cv2
from PIL import Image
import os,subprocess
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
def load(n): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',f'{R}media/zvonok/src/{n}.mp4','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True,check=True).stdout,np.uint8).reshape(-1,720,720,3).copy()
A,B=load('razgovor'),load('chistka')
S=720; YY,XX=np.mgrid[0:S,0:S].astype(np.float32)
def tube():
    t=np.median(B[::4],0).astype(np.float32); lg=cv2.resize(np.asarray(Image.open(R+'brand/splat_kids_logo.png').convert('RGB')),(31,27),interpolation=cv2.INTER_AREA); t[201:228,621:652]=lg
    m=np.zeros((S,S),np.float32); m[182:313,597:680]=1; m=cv2.GaussianBlur(m,(0,0),3)[...,None]; s=(slice(168,328),slice(580,696)); md=np.median(A[::4],0).astype(np.float32)
    for V in (A,B):
        for i in range(len(V)):
            f=V[i][s].astype(np.float32); k=m[s]
            if V is A: w=np.linalg.norm(cv2.GaussianBlur(f-md[s],(0,0),1.5),axis=2); k=k*(1-np.clip((w-22)/20,0,1))[...,None]  # крылышко остаётся перед тюбиком
            V[i][s]=(f*(1-k)+t[s]*k).round().astype(np.uint8)
tube(); ref=np.asarray(B[60]).copy(); f32=lambda a:np.asarray(a).astype(np.float32)
g=lambda f:cv2.cvtColor(np.asarray(f),cv2.COLOR_RGB2GRAY); sift=cv2.SIFT_create(3000)
def poly(p,b,ss=4):
    m=np.zeros((S*ss,S*ss),np.uint8); cv2.fillPoly(m,[np.round(np.array(p,float)*ss).astype(int)],255); m=cv2.resize(m,(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    return cv2.GaussianBlur(m,(0,0),b) if b else m
def head(fr):
    hm=np.zeros((S,S),np.uint8); cv2.ellipse(hm,(370,205),(150,130),0,0,360,255,-1); hm[225:330,150:440]=0
    h2=np.zeros((S,S),np.uint8); cv2.ellipse(h2,(370,205),(150,135),0,0,360,255,-1)
    kr,dr=sift.detectAndCompute(g(ref),hm); k,d=sift.detectAndCompute(g(fr),h2); gd=[a for a,b in cv2.BFMatcher().knnMatch(d,dr,k=2) if a.distance<.75*b.distance]
    M,_=cv2.estimateAffinePartial2D(np.float32([k[x.queryIdx].pt for x in gd]),np.float32([kr[x.trainIdx].pt for x in gd]),ransacReprojThreshold=2.5)
    a=g(ref).astype(np.float32); W=np.float32(M)
    try: _,Mi=cv2.findTransformECC(a,g(fr).astype(np.float32),cv2.invertAffineTransform(W).astype(np.float32),cv2.MOTION_EUCLIDEAN,(3,60,1e-4),hm,5); return cv2.warpAffine(np.asarray(fr),Mi,(S,S),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP)
    except cv2.error: return cv2.warpAffine(np.asarray(fr),W,(S,S),flags=cv2.INTER_CUBIC)
H=head(A[92])
P=f32(ref)
k=np.clip((YY-278)/14,0,1)[...,None]; bgL=f32(B[160])*(1-k)+f32(B[156])*k; m=poly([(0,150),(226,150),(226,235),(236,275),(262,318),(230,330),(214,372),(0,372)],3)[...,None]; P=P*(1-m)+bgL*m
m=poly([(222,185),(300,238),(335,205),(385,195),(402,207),(424,229),(446,236),(446,300),(300,312),(262,322),(240,292),(222,240)],4)[...,None]; P=P*(1-m)+f32(H)*m
m=poly([(236,302),(262,308),(300,316),(300,350),(222,350),(228,318)],3)[...,None]; P=P*(1-m)+f32(ref)*m
# слой: крылышко+щётка
brush=poly([(130,293),(134,284),(150,275),(190,269),(268,258),(285,256),(297,257),(330,255),(348,250),(358,243),(375,241.5),(395,243),(406,237),(416,235.5),(423,241),(424,249),(419,257),(422,272),(405,281),(385,285),(368,288),(363,268),(352,266),(330,268),(300,280),(294,285),(250,295),(200,305),(160,313),(143,309),(133,301)],.5)
paw=poly([(166,268),(175,250),(190,238),(210,229),(235,228),(252,236),(263,249),(268,262),(265,276),(256,287),(243,293),(225,292),(190,272)],1.6)
arm=poly([(158,300),(250,293),(256,312),(250,345),(235,380),(205,392),(190,372),(168,350),(156,325)],2.5)
d=np.linalg.norm(cv2.GaussianBlur(f32(ref)-bgL,(0,0),.8),axis=2); mat=np.clip((d-10)/28,0,1)  # край шерсти — по отличию от чистого фона
mat[:,232:]=1; arm*=mat; paw*=np.where(XX<232,np.clip(mat,0,1),1)
al=np.maximum(np.maximum(brush,paw),arm)
lum=f32(ref).mean(2); k=np.clip((lum-120)/45,0,1); q=(XX>338)&(YY<254); al=np.where(q,np.minimum(al,k),al)
L=f32(ref).copy()
# правильные надписи на щётке: генератор их исказил
u=np.clip(L,0,255).astype(np.uint8)
red=(u[:,:,0].astype(int)-u[:,:,1]>28)&(XX>298)&(XX<328)&(YY>253)&(YY<275); u=cv2.inpaint(u,cv2.dilate(red.astype(np.uint8),np.ones((3,3))),4,cv2.INPAINT_TELEA)
for x in range(153,189):  # красим ручку заново под надпись
    tp=np.interp(x,[150,190],[275,269]); bt=np.interp(x,[143,160,200],[309,313,305]); w=np.clip(min((x-152)/4,(189-x)/6),0,1)
    for y in range(int(tp)+1,int(bt)):
        v=(y-tp)/(bt-tp)
        if x>178 and y<np.interp(x,[178,190],[266,274]): continue
        c0=np.mean([cv2.remap(f32(ref),np.float32([[xx]]),np.float32([[np.interp(xx,[134,150],[284,275])+v*(np.interp(xx,[133,143,160],[301,309,313])-np.interp(xx,[134,150],[284,275]))]]),1)[0,0] for xx in (146,149,152)],0)
        u[y,x]=u[y,x]*(1-w)+c0*w
L=f32(u)
def stamp(a,cx,cy,w,ang,col,op):
    global L
    h,wd=a.shape; k=w/wd; a=cv2.GaussianBlur(a,(0,0),max(.01,.35/k)); M=cv2.getRotationMatrix2D((wd/2,h/2),-ang,k); M[0,2]+=cx-wd/2; M[1,2]+=cy-h/2
    m=cv2.warpAffine(a,M,(S,S),flags=cv2.INTER_LINEAR)[...,None]*op; L=L*(1-m)+np.float32(col)*m
lg=np.asarray(Image.open(R+'brand/splat_kids_logo.png').convert('RGB')).astype(np.float32); t=np.clip((lg[196:600,140:1000,1]-90)/120,0,1); stamp(t,160,292.5,40,-9,(250,246,240),.95)
pr=np.asarray(Image.open(R+'media/promo/pingvin_shchetka_spinoj.png').convert('RGB')).astype(np.float32)[470:516,378:428]; e=np.clip((pr[:,:,0]-pr[:,:,1]-35)/70,0,1); e[:,:4]=0; stamp(e,313,263.5,25,5,(205,48,58),.95)

def eyes(i):
    E=f32(head(A[i])); m=np.maximum(np.exp(-(((XX-308)/44)**2+((YY-212)/34)**2)**3),np.exp(-(((XX-441)/36)**2+((YY-205)/34)**2)**3))[...,None]; return P*(1-m)+E*m
def frame(dx,dy,rot,base=None):
    base=P if base is None else base; X,Y=XX.copy(),YY.copy()
    for _ in range(4):
        w=1-np.clip((Y-316)/72,0,1); w=w*w*(3-2*w); a=np.radians(rot)*w; c,s_=np.cos(a),np.sin(a); u,v=XX-dx*w-222,YY-dy*w-262; X,Y=(c*u+s_*v+222).astype(np.float32),(-s_*u+c*v+262).astype(np.float32)
    a=cv2.remap(al.astype(np.float32),X,Y,1); pm=cv2.remap((L*al[...,None]).astype(np.float32),X,Y,cv2.INTER_CUBIC)
    sh=cv2.GaussianBlur(cv2.warpAffine(a,np.float32([[1,0,2],[0,1,7]]),(S,S)),(0,0),6)*np.clip((XX-240)/25,0,1)*np.clip((330-YY)/10,0,1)*.22
    return np.clip(base*(1-sh[...,None])*(1-a[...,None])+pm,0,255).astype(np.uint8)
UP=lambda t:(0,21*np.sin(2*np.pi*t/1.1)+3,4.8*np.sin(2*np.pi*t/1.1))
RD=lambda t:(24*np.cos(2*np.pi*t/1.25)-4,17*np.sin(2*np.pi*t/1.25)+3,3.6*np.sin(2*np.pi*t/1.25))
