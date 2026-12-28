"""Домашки New Year: картинка расходится с фразой (23.12.2026). Часы на 12:00, салют, сеть на лестнице. Запуск: python (PIL, cv2) sobrat.py <превью.png>"""
import sys,cv2,numpy as np,math
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
R='/home/user/classroom/media/newyear/';o=lambda n:Image.open(R+n+'.webp').convert('RGBA')
# 1. часы: стереть стрелки, поставить 12:00
q=o('13/act_stay_up');k=2;q=q.resize((q.width*k,q.height*k),Image.LANCZOS);cx,cy,r=(226+488/12)*k,(274+550/12)*k,30*k
a=np.array(q);m=np.zeros(a.shape[:2],'uint8')
for x,y in((290,400),(690,395)):cv2.line(m,(int(cx),int(cy)),(int((226+x/12)*k),int((274+y/12)*k)),255,9)
cv2.circle(m,(int(cx),int(cy)),8,255,-1);a[...,:3]=cv2.inpaint(a[...,:3].copy(),m,5,cv2.INPAINT_TELEA);q=Image.fromarray(a)
s=4;L=Image.new('RGBA',(q.width*s,q.height*s) if 0 else (300*s//s*s,300),(0,0,0,0));L=Image.new('RGBA',(160*s,160*s));d=ImageDraw.Draw(L);c=80*s;col=(24,20,20,255)
for h in range(12):
    t=math.radians(h*30);r0,r1=(42,50) if h%3==0 else (46,50);d.line([c+r0*s*math.sin(t),c-r0*s*math.cos(t),c+r1*s*math.sin(t),c-r1*s*math.cos(t)],fill=(60,52,48,255),width=int((3.4 if h%3==0 else 1.8)*s))
d.rounded_rectangle([c-3.4*s,c-27*s,c+3.4*s,c],3*s,fill=col);d.polygon([(c-1.7*s,c),(c-1.3*s,c-45*s),(c+1.3*s,c-45*s),(c+1.7*s,c)],fill=col);d.ellipse([c-5*s,c-5*s,c+5*s,c+5*s],fill=col)
L=L.resize((160,160),Image.LANCZOS);q.alpha_composite(L,(int(cx)-80,int(cy)-80));q=q.crop(q.getbbox());b=Image.new('RGBA',(q.width+60,q.height+60));b.paste(q,(30,30),q);b.save(R+'13/act_stay_up_v2.webp',quality=92,method=6)
# 2. салют за спиной
f=o('13/w_fireworks').resize((1000,1000),Image.LANCZOS);w=o('13/act_watch_fireworks');w=w.crop(w.getbbox());w=w.resize((int(w.width*2.05),int(w.height*2.05)),Image.LANCZOS);print('boy',w.size)
g=Image.new('RGBA',f.size,(8,8,24,255));g.alpha_composite(f);z=w.copy();rgb=ImageEnhance.Brightness(z.convert('RGB')).enhance(1.03).convert('RGBA');rgb.putalpha(z.getchannel('A'))
gl=Image.new('RGBA',f.size);al=Image.new('L',f.size);al.paste(rgb.getchannel('A'),(60,300));gl.paste((5,5,20,210),(0,0),al.filter(ImageFilter.GaussianBlur(16)));g.alpha_composite(gl)
t=Image.new('RGBA',f.size);t.paste(rgb,(60,300),rgb);g.alpha_composite(t);g.convert('RGB').save(R+'13/act_watch_fireworks_v2.webp',quality=90,method=6)
# 3. сеть на лестнице
st=o('10-12/w_stairs').resize((1096,1096),Image.LANCZOS);n=np.array(o('10-12/w_net').resize((1280,944),Image.LANCZOS));h,wn=n.shape[:2]
M=cv2.getPerspectiveTransform(np.float32([[40,40],[wn-40,40],[wn-20,h-60],[20,h-60]]),np.float32([[372,400],[850,415],[765,905],[120,885]]))
pm=n.astype('float32');pm[...,:3]*=pm[...,3:]/255;nw=cv2.warpPerspective(pm,M,(1096,1096),flags=cv2.INTER_AREA);A=nw[...,3:];nw[...,:3]/=np.maximum(A/255,.01);N=Image.fromarray(nw.clip(0,255).astype('uint8'))
sh=Image.new('RGBA',st.size);sa=Image.new('L',st.size);sa.paste(N.getchannel('A'),(6,14));sh.paste((25,8,0,150),(0,0),sa.filter(ImageFilter.GaussianBlur(5)));clip=Image.new('RGBA',st.size);clip.paste(sh,(0,0),st.getchannel('A'));T=st.copy();T.alpha_composite(clip);T.alpha_composite(N)
bg=Image.open(R+'10-12/s10_boy_alone_hd.webp').convert('RGB').crop((0,0,560,315)).resize((1400,788)).filter(ImageFilter.GaussianBlur(22)).point(lambda v:int(v*.62)).convert('RGBA');T=T.crop(T.getbbox());T.thumbnail((900,740),Image.LANCZOS)
e=Image.new('RGBA',bg.size);ImageDraw.Draw(e).ellipse([700-T.width//2-20,700,700+T.width//2+20,775],fill=(0,0,0,150));bg.alpha_composite(e.filter(ImageFilter.GaussianBlur(14)));bg.alpha_composite(T,(700-T.width//2,765-T.height));bg.convert('RGB').save(R+'10-12/net_on_stairs.webp',quality=90,method=6)
P=Image.new('RGB',(1900,760),'white');x=10
for p,wd in((R+'13/act_stay_up_v2.webp',470),(R+'13/act_watch_fireworks_v2.webp',560),(R+'10-12/net_on_stairs.webp',820)):
    i=Image.open(p).convert('RGBA');i.thumbnail((wd,740),Image.LANCZOS);P.paste(i,(x,10),i);x+=wd+15
P.save(sys.argv[1])
