"""Стрелки на картинках тестов GG3: plug in / unplug, ящик, кран. python3 strelki.py -> media/gg3/.../*_strelka.webp и prevyu.png"""
from PIL import Image,ImageDraw,ImageFont
import math
M='../../../media/gg3/'; K=4
def arrow(src,dst,p0,p1,w):
    i=Image.open(M+src+'.webp').convert('RGBA'); W,H=i.size; S=900/max(W,H); i=i.resize((round(W*S),round(H*S)),Image.LANCZOS)
    pad=70; c=Image.new('RGBA',(i.width+2*pad,i.height+2*pad),(255,255,255,255)); c.alpha_composite(i,(pad,pad))
    L=Image.new('RGBA',(c.width*2,c.height*2),(0,0,0,0)); d=ImageDraw.Draw(L)
    a=[(2*(pad+x*S)) for x in (p0[0],p0[1])]; b=[(2*(pad+x*S)) for x in (p1[0],p1[1])]
    an=math.atan2(b[1]-a[1],b[0]-a[0]); u=(math.cos(an),math.sin(an)); n=(-u[1],u[0]); ln=math.dist(a,b)
    def poly(e,w,h):
        q=lambda t,s:(a[0]+u[0]*t+n[0]*s,a[1]+u[1]*t+n[1]*s); hl=h
        return [q(-e,w/2+e),q(ln-hl,w/2+e),q(ln-hl-e*.4,w*1.25+e*1.6),q(ln+e*1.8,0),q(ln-hl-e*.4,-w*1.25-e*1.6),q(ln-hl,-w/2-e),q(-e,-w/2-e)]
    d.polygon(poly(16,w,w*2),fill=(255,255,255,255)); d.polygon(poly(0,w,w*2),fill=(224,36,36,255))
    c.alpha_composite(L.resize(c.size,Image.LANCZOS)); c.convert('RGB').save(M+dst+'.webp',quality=90); return c.convert('RGB')
R=[('plug in: вилку вставляют',arrow('u4/plug_in','u4/plug_in_strelka',(285,231),(378,231),30)),
   ('unplug: вилку вынимают',arrow('u4/unplug','u4/unplug_strelka',(284,304),(216,304),26)),
   ('drawer: именно ящик, не комод',arrow('u7/drawer','u7/drawer_strelka',(345,55),(290,138),26)),
   ('tap: именно кран, не раковина',arrow('u7/tap','u7/tap_strelka',(60,150),(190,95),44))]
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26); o=Image.new('RGB',(1240,1330),'white'); d=ImageDraw.Draw(o)
for k,(t,i) in enumerate(R):
    i.thumbnail((590,590)); x,y=20+k%2*610,10+k//2*660; d.text((x,y),t,font=f,fill='black'); o.paste(i,(x,y+40)); d.rectangle((x,y+38,x+592,y+632),outline='#ccc')
o.save('prevyu.png')
