import json,re
from PIL import Image,ImageDraw,ImageFont
from cand import rows
B=json.load(open('bg.json')); M=dict(map(tuple,json.load(open('map1.json'))))
ex=lambda u:u.replace('@','https://app.wowteach.ru/trainer/media/',1) if u[0]=='@' else u.replace('#','https://api.wowteach.ru/storage/v1/object/public/word-images/',1)
use={}
for i,t,tr,u,g in rows: use.setdefault(M.get(i,u),[]).append(t)
R=[[ex(u),n,use[ex(u)][0]] for u,n,p in B if ex(u) in use]; json.dump(R,open('bg_use.json','w'),ensure_ascii=False); print(len(B),len(R),sum(len(use[r[0]]) for r in R))
O='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',10); T=94
for pg in range((len(R)+339)//340):
    ch=R[pg*340:pg*340+340]; S=Image.new('RGB',(20*T,17*(T+12)),(120,170,215)); d=ImageDraw.Draw(S)
    for i,(u,n,t) in enumerate(ch):
        im=Image.open(O+n).convert('RGBA'); im.thumbnail((T-3,T-3)); X,Y=i%20*T,i//20*(T+12); S.paste(im,(X,Y),im); d.text((X,Y+T-2),f'{pg*340+i+1} {t}'[:15],fill='black',font=F)
    S.save(O+f'../b{pg+1}.jpg',quality=88)
print(pg+1)
