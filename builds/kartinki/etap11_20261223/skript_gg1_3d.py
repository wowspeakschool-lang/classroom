"""Маленький трассировщик на numpy: одна коробка и один мяч для шести предлогов (GG1 ю3 ДЗ2), ударная установка для ю5 ДЗ2.
Вызывается из skript_gg1.py. Сцена - список примитивов; земля белая и только ловит тень."""
import numpy as np,cv2
from PIL import Image
N=np.linalg.norm
def unit(v): return v/np.maximum(N(v,axis=-1,keepdims=True),1e-9)
def hashn(p,s):  # гладкий шум 0..1
    q=p*s; i=np.floor(q); f=q-i; f=f*f*(3-2*f); r=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1):
                h=np.sin((i[:,0]+a)*127.1+(i[:,1]+b)*311.7+(i[:,2]+c)*74.7)*43758.5453; h=h-np.floor(h)
                r=r+h*np.where(a,f[:,0],1-f[:,0])*np.where(b,f[:,1],1-f[:,1])*np.where(c,f[:,2],1-f[:,2])
    return r
class Box:  # c - центр, h - полуразмеры, R - строки = оси
    def __init__(s,c,h,mat,R=None): s.c=np.array(c,float); s.h=np.array(h,float); s.mat=mat; s.R=np.eye(3) if R is None else np.array(R,float)
    def hit(s,o,d):
        O=(o-s.c)@s.R.T; D=d@s.R.T; D=np.where(abs(D)<1e-9,1e-9,D); a=(-s.h-O)/D; b=(s.h-O)/D; n=np.minimum(a,b).max(1); f=np.maximum(a,b).min(1)
        return np.where((n<f)&(n>1e-4),n,np.inf)
    def norm(s,p):
        L=(p-s.c)@s.R.T; k=(abs(L)/s.h).argmax(1); e=np.zeros_like(L); e[np.arange(len(L)),k]=np.sign(L[np.arange(len(L)),k]); return e@s.R,L
class Sph:
    def __init__(s,c,r,mat,R=None): s.c=np.array(c,float); s.r=r; s.mat=mat; s.R=np.eye(3) if R is None else np.array(R,float)
    def hit(s,o,d):
        q=o-s.c; b=(q*d).sum(1); c=(q*q).sum(1)-s.r**2; D=b*b-c; t=-b-np.sqrt(np.maximum(D,0)); return np.where((D>0)&(t>1e-4),t,np.inf)
    def norm(s,p): n=(p-s.c)/s.r; return n,n@s.R.T
class Cyl:  # от a до b, радиус r
    def __init__(s,a,b,r,mat): s.a=np.array(a,float); s.b=np.array(b,float); s.H=N(s.b-s.a); s.u=(s.b-s.a)/s.H; s.r=r; s.mat=mat
    def hit(s,o,d):
        q=o-s.a; du=d@s.u; qu=q@s.u; D=d-du[:,None]*s.u; Q=q-qu[:,None]*s.u
        A=np.maximum((D*D).sum(1),1e-12); B=(D*Q).sum(1); C=(Q*Q).sum(1)-s.r**2; K=B*B-A*C; t=(-B-np.sqrt(np.maximum(K,0)))/A; z=qu+t*du
        T=np.where((K>0)&(t>1e-4)&(z>=0)&(z<=s.H),t,np.inf); dd=np.where(abs(du)<1e-9,1e-9,du)
        for h in (0,s.H):
            t=(h-qu)/dd; P=Q+t[:,None]*D; T=np.minimum(T,np.where((t>1e-4)&((P*P).sum(1)<s.r**2),t,np.inf))
        return T
    def norm(s,p):
        q=p-s.a; z=q@s.u; R=q-z[:,None]*s.u; rr=N(R,axis=1); L=np.stack([rr/s.r,z,np.zeros_like(z)],1)
        cap=(z<1e-3)|(z>s.H-1e-3); return np.where(cap[:,None],np.where(z<s.H/2,-1,1)[:,None]*s.u,R/np.maximum(rr,1e-9)[:,None]),L
def karton(o,L,n):
    q=L/o.h; e=np.sort(o.h-abs(L),1)[:,1]; g=.96+.05*hashn(L,9)+.035*hashn(L*np.array([1,1,14]),14); c=np.array([.86,.655,.43])*g[:,None]
    c*=np.where(e<.012,.86,1)[:,None]; return c,n,0
def lenta(o,L,n): return np.tile([.90,.76,.56],(len(L),1)),n,.15
def nutro(o,L,n): return np.tile([.66,.48,.30],(len(L),1))*(.95+.08*hashn(L,9))[:,None],n,0
def myach(o,L,n):
    x,y,z=L.T; w=.030; s=np.minimum(np.minimum(abs(x),abs(y)),np.minimum(abs(abs(x*.92+0*y)-.62-.10*z*z),9)); k=np.clip((s-w*.55)/(w*.5),0,1)[:,None]
    g=np.stack([hashn(L+v,42) for v in (0,7,13)],1)-.5; m=unit(n+.16*g*k); return np.array([.93,.40,.09])*k+np.array([.13,.10,.09])*(1-k),m,.30
def cvet(c,sp=.25): return lambda o,L,n:(np.tile(np.array(c,float),(len(L),1)),n,sp)
LIGHT=np.array([-2.4,-3.6,8.5])
def render(S,look=(0,0,.8),cam=(0,-9.5,4.3),fov=3.1,px=1000,spp=28,seed=1,amb=.62,ten=.42):
    rs=np.random.default_rng(seed); cam=np.array(cam,float); f=unit(np.array(look,float)-cam); r=unit(np.cross(f,[0,0,1.])); u=np.cross(r,f); D=N(np.array(look)-cam)
    Y,X=np.mgrid[0:px,0:px]; acc=np.zeros((px*px,3)); W0=np.zeros(px*px)
    def any_hit(o,d,far=1e9):
        b=np.zeros(len(o),bool)
        for q in S: b|=q.hit(o,d)<far
        return b
    for k in range(spp):
        x=((X.ravel()+rs.random(px*px))/px-.5)*fov; y=(.5-(Y.ravel()+rs.random(px*px))/px)*fov
        d=unit(f*D+x[:,None]*r+y[:,None]*u); o=np.tile(cam,(len(d),1)); T=np.stack([q.hit(o,d) for q in S]); w=T.argmin(0); t=T.min(0)
        tg=np.where(d[:,2]<0,-cam[2]/np.where(d[:,2]<0,d[:,2],-1),np.inf); gr=(tg<t)&np.isfinite(tg); hit=np.isfinite(t)&~gr; col=np.ones((len(d),3))
        def dirs(p,n):
            l=unit(LIGHT+rs.normal(size=(len(p),3))*.9-p); h=unit(n+unit(rs.normal(size=(len(p),3)))); return l,h
        i=np.where(gr)[0]; p=o[i]+tg[i,None]*d[i]; near=N(p[:,:2],axis=1)<4.5; i,p=i[near],p[near]; n=np.tile([0,0,1.],(len(p),1)); p=p+n*1e-3; l,h=dirs(p,n)
        g=1-ten*.62*any_hit(p,l)-ten*.62*any_hit(p,h,1.6); col[i]=g[:,None]*np.array([1,1,1.])
        for j,q in enumerate(S):
            i=np.where(hit&(w==j))[0]
            if not len(i): continue
            p=o[i]+t[i,None]*d[i]; n,L=q.norm(p); n=np.where((n*d[i]).sum(1,keepdims=True)>0,-n,n); c,m,sp=q.mat(q,L,n); e=p+n*2e-3; l,h=dirs(e,n)
            li=np.maximum((m*l).sum(1),0)*~any_hit(e,l); ao=1-.62*any_hit(e,h,1.8); hv=unit(l-d[i]); s=sp*np.maximum((m*hv).sum(1),0)**40*(li>0)
            col[i]=c*(amb*ao+.62*li)[:,None]+s[:,None]
        acc+=np.minimum(col,1.4); W0+=~hit
    a=np.clip(acc/spp,0,1).reshape(px,px,3); m=(W0==spp).reshape(px,px,1).astype('float32'); sg=px/130  # тень сглаживаем отдельно от предметов
    b=cv2.GaussianBlur((a*m).astype('float32'),(0,0),sg)/np.maximum(cv2.GaussianBlur(m,(0,0),sg),1e-4).reshape(px,px,1); a=np.where(m>0,b,a); a=np.where(m>0,np.clip((a-.02)/.965,0,1),a); return Image.fromarray((a*255+.5).astype('uint8'))
def rot(ax,g):
    a=np.radians(g); c,s=np.cos(a),np.sin(a); return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
MR=rot('x',-28)@rot('z',24)@rot('y',14); W,G,H=.78,.60,.56   # полуразмеры коробки
def korobka(z=0): return [Box((0,0,z+H),(W,G,H),karton),Box((0,0,z+2*H),(.085,G+.004,.004),lenta),Box((0,-G,z+2*H-.16),(.085,.004,.16),lenta)]
def ball(c): return Sph(c,.42,myach,MR.T)
def otkrytaya():
    t=.018; S=[Box((0,-G+t,H),(W,t,H),karton),Box((0,G-t,H),(W,t,H),nutro),Box((-W+t,0,H),(t,G,H),nutro),Box((W-t,0,H),(t,G,H),nutro),Box((0,0,t),(W,G,t),nutro)]
    L=.30
    for sx in (-1,1):
        R=rot('y',sx*32); ax=np.array([sx*1.,0,0])@R; S.append(Box(np.array([sx*W,0,2*H])+ax*L,(L,G,.012),karton,R))
    R=rot('x',-38); ay=np.array([0,1.,0])@R; S.append(Box(np.array([0,G,2*H])+ay*L,(W,L,.012),karton,R))
    R=rot('x',-83); ay=np.array([0,-1.,0])@R; S.append(Box(np.array([0,-G,2*H])+ay*L*.8,(W,L*.8,.012),karton,R))
    return S
def predlogi():
    r=.42; op=lambda x:[Box((x,0,.47),(.10,G*.9,.47),cvet((.55,.66,.78),.1))]
    return {'on':korobka()+[ball((0,-.05,2*H+r))],'under':korobka(.94)+op(-W+.10)+op(W-.10)+[ball((0,-.12,r))],'in':otkrytaya()+[ball((0,.02,2*H+.17))],
     'behind':korobka()+[ball((W+.24,G+.50,r))],'next_to':korobka()+[ball((W+r+.30,-.05,r))],'in_front_of':korobka()+[ball((0,-G-r-.42,r))]}
def baraban(c,ax,r,h,shell=(.80,.10,.12)):
    c=np.array(c,float); ax=unit(np.array(ax,float)); w=.05
    return [Cyl(c-ax*(h/2-w),c+ax*(h/2-w),r,cvet(shell,.5)),Cyl(c+ax*(h/2-w),c+ax*(h/2),r*1.04,obod),Cyl(c-ax*(h/2),c-ax*(h/2-w),r*1.04,obod)]
def obod(o,L,n):
    k=((L[:,0]<.90)&((L[:,1]<1e-3)|(L[:,1]>o.H-1e-3)))[:,None]; return np.where(k,np.array([.97,.96,.93]),np.array([.62,.65,.70])),n,.6
def zoloto(o,L,n): return np.array([.93,.70,.22])*(.93+.07*np.sin(L[:,0]*60))[:,None],n,.6
HR=cvet((.55,.58,.63),.6)
def ustanovka():
    S=baraban((0,0,.78),(0,1,0),.78,.75)+baraban((-.42,-.02,1.88),(.10,-.35,1),.36,.42)+baraban((.42,-.02,1.88),(-.10,-.35,1),.36,.42)
    S+=[Cyl((-.2,0,1.4),(-.36,0,1.8),.035,HR),Cyl((.2,0,1.4),(.36,0,1.8),.035,HR)]
    S+=baraban((1.42,-.15,.72),(0,-.12,1),.48,.72)+[Cyl((1.42+a,-.15+b,0),(1.42+a,-.15+b,.8),.025,HR) for a,b in ((-.46,-.18),(.46,-.18),(0,.48))]
    S+=baraban((-1.38,-.25,1.12),(.05,-.22,1),.43,.26,(.80,.82,.86))
    for x,y,z in ((-1.38,-.25,1.0),(-1.62,.45,2.5),(1.55,.45,2.55),(-2.05,-.1,1.45)):
        S+=[Cyl((x,y,.38),(x,y,z),.028,HR)]+[Cyl((x,y,.42),(x+.32*np.cos(g),y+.32*np.sin(g),0.02),.022,HR) for g in (-1.9,.2,2.3)]
    for x,y,z,r,a in ((-1.62,.45,2.5,.58,(.18,-.38,1)),(1.55,.45,2.55,.62,(-.18,-.38,1)),(-2.05,-.1,1.45,.42,(.05,-.28,1))):
        c=np.array([x,y,z]); a=unit(np.array(a,float)); S+=[Cyl(c,c+a*.018,r,zoloto),Cyl(c+a*.018,c+a*.05,r*.2,zoloto),Cyl(c+a*.05,c+a*.13,.03,HR)]
    return S
def _f(a): k,px,spp,kw,out=a; S=predlogi()[k] if k!='drum' else ustanovka(); render(S,px=px,spp=spp,**kw).save(f'{out}/r_{k}.png')
def vse(out,px=760,spp=22):  # 6 предлогов и установка; 4 процесса, несколько минут
    import os; from multiprocessing import Pool; os.makedirs(out,exist_ok=True)
    L=[('drum',640,14,dict(look=(-.2,0,1.25),cam=(-1.5,-11,3.6),fov=5.4),out)]+[(k,px,spp,dict(fov=4.0),out) for k in predlogi()]
    L=[a for a in L if not os.path.exists(f'{out}/r_{a[0]}.png')]
    if L:
        with Pool(4) as p: p.map(_f,L,chunksize=1)
if __name__=='__main__':
    import sys; vse(sys.argv[1])
