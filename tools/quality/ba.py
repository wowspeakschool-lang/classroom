import json,random
from PIL import Image,ImageDraw,ImageFont
from measure import path
P=json.load(open('old_plan.json'))['ok']; M=json.load(open('metrics.json'))
K=sorted(P,key=lambda u:M[u]['sharp']); random.seed(5); K=random.sample(K[:150],15)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',17);T=230
S=Image.new('RGB',(5*(2*T+30),3*(T+40)),'white');d=ImageDraw.Draw(S)
for i,u in enumerate(K):
    X,Y=i%5*(2*T+30),i//5*(T+40)
    for j,v in enumerate((u,P[u][3])):
        im=Image.open(path(v)).convert('RGBA').resize((T,T)); S.paste('white',(X+j*T,Y,X+j*T+T,Y+T)); S.paste(im,(X+j*T,Y),im)
    d.rectangle((X,Y,X+2*T+4,Y+T+30),outline=(170,170,170)); d.text((X+6,Y+T+5),f'{P[u][0]}: сейчас → замена',fill='black',font=F)
S.save('до_после.jpg',quality=88)
