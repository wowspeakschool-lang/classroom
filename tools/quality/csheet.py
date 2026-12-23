import json
from PIL import Image,ImageDraw,ImageFont
from measure import path
D=[x for x in json.load(open('cand.json')) if x[2]]; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12); T=128; G=5*T+20
for pg in range((len(D)+44)//45):
    ch=D[pg*45:pg*45+45]; S=Image.new('RGB',(3*G,15*(T+18)),(150,195,230)); d=ImageDraw.Draw(S)
    for i,(u,ws,c) in enumerate(ch):
        X,Y=i%3*G,i//3*(T+18)
        for k,v in enumerate([u]+c):
            try: im=Image.open(path(v)).convert('RGBA'); im.thumbnail((T-4,T-4)); S.paste(im,(X+k*T+(6 if k else 0),Y),im)
            except Exception: pass
        d.rectangle((X,Y,X+T-3,Y+T-3),outline='red',width=2); d.text((X+2,Y+T),f'{pg*45+i+1}. {ws[0][1]} — {ws[0][2]}'[:75],fill='black',font=F)
    S.save(f'/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/c{pg+1}.jpg',quality=85)
print(pg+1,len(D))
