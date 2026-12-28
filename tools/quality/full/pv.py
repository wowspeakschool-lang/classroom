import json
from PIL import Image,ImageDraw,ImageFont
from sheets import L,M,D
O=dict(json.load(open('map.json'))); W={w[0]:w for _,ws in L for w in ws}; seen={}
for i,u in O.items():
    if 'full_' in u: continue
    seen.setdefault((u,W[i][1].lower(),W[i][2].lower()),i)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11); T=150; C=12; its=list(seen); R=-(-len(its)//C)
S=Image.new('RGB',(C*T,R*(T+28)),'white'); d=ImageDraw.Draw(S)
for i,(u,t,r) in enumerate(its):
    x,y=i%C*T,i//C*(T+28); im=Image.open(M+u).convert('RGBA').resize((T-4,T-4)); S.paste(im,(x,y),im); d.text((x+2,y+T-3),t[:22],fill='black',font=F); d.text((x+2,y+T+10),r[:22],fill=(170,30,30),font=F)
S.save(D+'pv.jpg',quality=85); print(len(its),S.size)
