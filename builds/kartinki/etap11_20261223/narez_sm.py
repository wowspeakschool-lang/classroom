"""Нарезка листов Анны (Super Minds, 23.12.2026): listy_anny/sm_0N.webp -> media/sm*/…  Потом: python3 skript_sm1.py nazad mila"""
import os,sys,math,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from listy_anne import L
from vse_jobs import load
from narez_wd import scale
J={}; [J.setdefault(n,v) for c in ('sm1','sm2','sm3') for n,v in load(c).items()]
H=os.path.dirname(os.path.abspath(__file__)); M=os.path.abspath(H+'/../../../media'); LZ=Image.LANCZOS
# лист: граница рядов и границы колонок в каждом ряду
S={1:(512,[(490,945),(480,945)]),2:(9999,[(800,1400)]),3:(524,[(460,1070),(650,)]),4:(493,[(505,1040),(440,892)]),5:(571,[(512,1010),(490,990)]),6:(514,[(755,),(785,)])}
def list_(k): return Image.open(f'{H}/listy_anny/sm_{k:02}.webp')
def komp(i,yb,cols):
    a=np.array(i); al=a[...,3]; m=(al>40).astype(np.uint8); n,lab,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((3,3),np.uint8)),connectivity=8); kl=np.full(n,-1)
    for q in range(1,n):
        z=lab==q
        if m[z].sum()<40 or (a[z][:,:3].min(1)[al[z]>40]<235).mean()<.05: continue
        r=int(ce[q][1]>yb); kl[q]=r*10+sum(ce[q][0]>x for x in cols[r])
    out=[]
    for r,c in enumerate(cols):
        for x in range(len(c)+1):
            b=a.copy(); b[...,3]=np.where(np.isin(lab,np.where(kl==r*10+x)[0]),al,0); y,z=np.where(b[...,3]>40); out.append(Image.fromarray(b).crop((max(0,z.min()-1),max(0,y.min()-1),z.max()+2,y.max()+2)))
    return out
def put(i,p,pole=.08,niz=True):
    k=max(1,760/max(i.size)); i=scale(i,k) if i.mode=='RGBA' else i; m=round(max(i.size)*pole); c=Image.new('RGBA',(i.width+2*m,i.height+m+(m if niz else 0)),(255,255,255,0)); c.alpha_composite(i,(m,m)); f=f'{M}/{p}'; os.makedirs(os.path.dirname(f),exist_ok=True); c.save(f,'WEBP',quality=90,method=4); print(p,c.size)
def rgb(i,p): f=f'{M}/{p}'; i.convert('RGB').save(f,'WEBP',quality=90,method=4); print(p,i.size)
P={}
def nazvat():
    for k,(yb,c) in S.items():
        for n,i in zip(L[('sm',k)][0],komp(list_(k).convert('RGBA'),yb,c)): P[n]=i
def emocii():
    o=Image.new('RGB',(1800,1056),'white')
    for n,x,y in (('sm2_emo_cloud',16,25),('sm2_emo_tree',50,25),('sm2_emo_fire_angry',84,25),('sm2_emo_drop',16,75),('sm2_emo_fire_excited',50,75)):
        i=P[n]; i=scale(i,min(520/i.width,490/i.height)); o.paste(i,(round(x*18-i.width/2),round(y*10.56-i.height/2)),i)
    rgb(o,'sm2/u6/emotions5_v2.webp')
def portrety():
    i=list_(8).convert('RGB'); o=Image.open(M+'/sm2/u6/portraits4.webp').convert('RGB'); o=o.resize((1354,916),LZ)
    for box,x in (((0,172,790,707),0),((800,125,1536,624),677)): o.paste(i.crop(box).resize((677,458),LZ),(x,458))
    rgb(o,'sm2/u6/portraits4_v2.webp')
def ramka(i,x0,x1):
    a=np.array(i.convert('RGB'))[:,x0:x1]; v=a.min(2)<247; ys=np.where(v.mean(1)>.5)[0]; xs=np.where(v.mean(0)>.3)[0]; return i.convert('RGB').crop((x0+xs.min()+3,ys.min()+3,x0+xs.max()-2,ys.max()-2))
def chasy():
    i=list_(7); f=ramka(i,0,887); print('rama',f.size); a=np.array(f); X0,Y0=24+3,24+3
    cx,cy,rx,ry=445-X0,481-Y0,207,110; h,w=a.shape[:2]; yy,xx=np.mgrid[:h,:w]; r=np.hypot((xx-cx)/rx,(yy-cy)/ry); g=cv2.cvtColor(a,cv2.COLOR_RGB2HSV).astype(int)
    zol=cv2.dilate(((g[...,1]>110)&(xx>340)&(xx<455)&(yy>270)&(yy<485)).astype(np.uint8),np.ones((5,5),np.uint8))>0
    rd=np.hypot((xx-418)/262,(yy-467)/131); bl=cv2.medianBlur(a,41).astype(int); m=((r>.8)&(r<1.2)&(np.array(a).astype(int).sum(2)<bl.sum(2)-45)&~zol&(rd<.955)).astype(np.uint8); m=cv2.dilate(m,np.ones((7,7),np.uint8)); m[zol|(rd>=.965)]=0
    a=cv2.inpaint(a,m,7,cv2.INPAINT_TELEA); z=4; R=207*z; q=Image.new('L',(R*3,R*3),0); F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf',37*z)
    for k,t in enumerate('XII I II III IV V VI VII VIII IX X XI'.split()):
        u=Image.new('L',(80*z*2,50*z*2),0); ImageDraw.Draw(u).text((80*z,50*z),t,font=F,fill=255,anchor='mm'); an=k*30; u=u.rotate(-an if not 90<an<270 else 180-an,expand=True,resample=Image.BICUBIC); ug=math.radians(an-90); x=R*1.5+R*.93*math.cos(ug); y=R*1.5+R*.93*math.sin(ug); q.paste(255,(round(x-u.width/2),round(y-u.height/2)),u)
    q=q.resize((round(R*3/z),round(R*3/z*ry/rx)),LZ); al=Image.new('L',(w,h),0); al.paste(q,(cx-q.width//2,cy-q.height//2)); al=np.array(al)/255.*.88; al[zol]=0
    a=a*(1-al[...,None])+np.array([62,54,50])*al[...,None]; rgb(Image.fromarray(a.astype(np.uint8)),J['sm2_sundial']['kuda'])
    rgb(ramka(i,887,i.width),J['sm3_weather_foggy']['kuda'])
def mysh():
    o=Image.open(M+'/sm3/u4/prep_mouse_near_tv.webp').convert('RGB'); a=np.array(o); v,n=np.median(a[4:40,4:60],(0,1)),np.median(a[-30:-6,-120:-6],(0,1)); W,Hh=900,785; t=np.linspace(0,1,Hh)[:,None]; g=v*(1-t)+n*t; c=Image.fromarray(np.repeat(g[:,None],W,1).astype(np.uint8))
    i=P['sm3_mouse_near_tv']; i=scale(i,800/i.width); t=Image.new('L',(W,Hh),0); d=ImageDraw.Draw(t); y=60+i.height+40
    d.ellipse((60,y-36,270,y+14),fill=95); d.ellipse((330,y-40,860,y+16),fill=95); c.paste(Image.new('RGB',(W,Hh),(70,45,120)),(0,0),t.filter(ImageFilter.GaussianBlur(11))); c.paste(i,(50,y-i.height),i); rgb(c,J['sm3_mouse_near_tv']['kuda'])
def spy():
    i=list_(9).convert('RGB'); z=3; o=Image.new('RGBA',(i.width*z,i.height*z),(0,0,0,0)); d=ImageDraw.Draw(o); C=(18,160,170,255); F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',34*z)
    def dug(a,b,c):   # дуга a -> c через b, на конце стрелка
        pt=[((1-t)**2*a[0]+2*t*(1-t)*b[0]+t*t*c[0],(1-t)**2*a[1]+2*t*(1-t)*b[1]+t*t*c[1]) for t in np.linspace(0,1,40)]
        an=math.atan2(c[1]-pt[-8][1],c[0]-pt[-8][0]); g=26; tri=[c]+[(c[0]-g*math.cos(an+s),c[1]-g*math.sin(an+s)) for s in (.5,-.5)]; k=[(x*z,y*z) for x,y in pt[:-6]]
        for col,w,e in (((255,255,255,255),15,7),(C,8,0)):
            d.line(k,fill=col,width=w*z,joint='curve'); q=[(x*z,y*z) for x,y in tri]; d.polygon(q,fill=col)
            if e: d.line(q+q[:2],fill=col,width=e*z,joint='curve')
    for (x,y),a,b,c,t in (((300,232),(400,232),(395,190),(438,172),''),((640,330),(740,330),(775,275),(832,272),''),((60,862),(150,862),(195,800),(150,762),''),((405,800),(500,800),(520,740),(494,668),''),((870,596),(1000,640),(1075,660),(1062,728),''),((1130,872),(1130,898),(1100,905),(1052,898),''),((1330,850),(1450,850),(1480,770),(1428,690),'bike')):
        dug(a,b,c); d.rounded_rectangle((x*z,y*z,(x+185)*z,(y+54)*z),10*z,fill='white',outline=(150,160,170,255),width=2*z); d.line((( x+16)*z,(y+44)*z,(x+169)*z,(y+44)*z),fill=(40,40,60,255),width=3*z)
        if t: d.text(((x+92)*z,(y+41)*z),t,font=F,fill=(30,40,130,255),anchor='mb')
    o=o.resize(i.size,LZ); i.paste(o,(0,0),o); rgb(i,J['sm3_i_spy']['kuda'])
if __name__=="__main__":
    nazvat()
    for n,i in P.items():
        if n.startswith('sm2_emo') or n=='sm3_mouse_near_tv': continue
        put(i,J[n]['kuda'],niz=n!='sm2_dad_sandwich')
    emocii(); portrety(); chasy(); mysh(); spy()
