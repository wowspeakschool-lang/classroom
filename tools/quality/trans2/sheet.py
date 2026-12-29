import json,sys
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'; M='/home/user/gp/trainer/media/'
W={w[0]:(w[1],w[2],f) for f,ws in json.load(open('../full/list.json')) for w in ws}
for i,u in json.load(open('../full/map.json')): W[i]=(*W[i][:2],u)
P=json.load(open('../full/redraw_plan.json')); 
for i,u in json.load(open('../../audit/fr/map.json')): W[i]=(*W[i][:2],u)
N=[l.rstrip('\n').split('|') for l in open('new.txt') if l[0]!='#']; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12); T=170
no=[(i,t) for i,t in N if int(i) not in W]; print('без картинки',len(no)); json.dump([int(i) for i,_ in no],open('nopic.json','w'))
N=[(int(i),t) for i,t in N if int(i) in W]
for p in range(0,len(N),88):
    q=N[p:p+88]; S=Image.new('RGB',(11*T,-(-len(q)//11)*(T+30)),'white'); d=ImageDraw.Draw(S)
    for k,(i,t) in enumerate(q):
        x,y=k%11*T,k//11*(T+30); im=Image.open(M+W[i][2]).convert('RGBA').resize((T-6,T-6)); S.paste(im,(x+2,y),im); d.text((x+3,y+T-6),W[i][0][:24],fill='black',font=F); d.text((x+3,y+T+9),t[:26],fill=(170,30,30),font=F)
    S.save(D+f'tr{p//88+1}.jpg',quality=82); print(p//88+1,len(q))
