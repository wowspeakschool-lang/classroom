import json,sys
from PIL import Image,ImageDraw,ImageFont
from measure import path
L={x[0]:x for x in json.load(open('list.json'))}; M=json.load(open('metrics.json'))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
def sheet(us,out,T=150,c=13,key='sharp',bg=(205,220,240)):
    S=Image.new('RGB',(c*T,(len(us)+c-1)//c*(T+24)),'white'); d=ImageDraw.Draw(S)
    for i,u in enumerate(us):
        im=Image.open(path(u)).convert('RGBA'); im.thumbnail((T-4,T-4)); X,Y=i%c*T,i//c*(T+24); S.paste(bg,(X,Y,X+T-4,Y+T-4)); S.paste(im,(X,Y),im)
        d.text((X,Y+T-3),f'{L[u][2]}'[:22],fill='black',font=F); d.text((X,Y+T+8),f"{M[u].get(key)} {L[u][4][0].split(' / ')[-1]}"[:24],fill=(90,90,90),font=F)
    S.save(out,quality=84)
