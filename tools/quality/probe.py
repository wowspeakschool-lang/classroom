import json,random,time,re
from PIL import Image,ImageDraw,ImageFont
from measure import path
import up
M=json.load(open('metrics.json')); L={x[0]:x for x in json.load(open('list.json'))}; random.seed(11)
G=['@db/','@db/','@db/','@prepare4','@prepare5','@prepare6','@prepare7','@prepare3','@spotlight4','@spotlight5']
U=[random.choice([u for u,v in M.items() if u.startswith(g) and v and max(v['W'],v['H'])<=320 and v['bg']!='сцена']) for g in G]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',22); T=512; S=Image.new('RGB',(4*(T+14),5*(T+44)),(232,240,250)); d=ImageDraw.Draw(S); t=time.time()
for i,u in enumerate(U):
    im=Image.open(path(u)).convert('RGBA'); new=up.up(im); print(u,round(time.time()-t,1),flush=True); new.save(f'/tmp/m/p{i}.png')
    X,Y=(i%2)*2*(T+14),i//2*(T+44)
    for j,q in enumerate((im.resize((T,T),Image.BILINEAR),new)): S.paste(q,(X+j*(T+14),Y),q); d.text((X+j*(T+14)+6,Y+T+8),f"{L[u][2]}: "+('сейчас (300×300)','после (512×512)')[j],fill='black',font=F)
S.save('проба_крупнее.jpg',quality=90)
