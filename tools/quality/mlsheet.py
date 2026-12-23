import json,os
from PIL import Image,ImageDraw,ImageFont
O='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
D=[r for r in json.load(open('dirty.json')) if r[2]>=.02]; T=134
for pg in range((len(D)+97)//98+0):
    ch=D[pg*98:pg*98+98]; S=Image.new('RGB',(14*T,7*(T+13)),(120,170,215)); d=ImageDraw.Draw(S)
    for i,r in enumerate(ch):
        X,Y=i%14*T,i//14*(T+13); p=O+'ml_'+r[1]
        if os.path.exists(p): im=Image.open(p).convert('RGBA').resize((T-3,T-3)); S.paste(im,(X,Y),im)
        d.text((X,Y+T-3),str(pg*98+i+1),fill='black',font=F)
    S.save(O+f'../m{pg+1}.jpg',quality=90)
print(pg+1,len(D))
