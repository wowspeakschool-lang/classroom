import json
from PIL import Image,ImageDraw,ImageFont
from sheets import L,M,D
O=dict(json.load(open('map.json'))); P=[(82,'red — рыжие'),(4235,'oil — масляная краска'),(5742,'gown — мантия'),(7674,'file — файл'),(6121,'outside — на улице'),(3381,'rule — правление'),(1583,'lie on the beach'),(7058,'top — топ'),(6311,'lamb — ягнёнок'),(10,'brother — брат'),(6648,'tusk — бивень'),(10280,'calf — телёнок'),(9565,'toes — пальцы ног'),(6059,'north — север'),(7852,'fist — кулак'),(10002,'one hundred — сто'),(1257,'go sailing'),(1205,'get up'),(1857,'penguin — пингвин'),(6862,'medium — средний')]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',17); T=210; W=2*T+36; H=T+36; S=Image.new('RGB',(4*W,5*H+30),(238,240,246)); d=ImageDraw.Draw(S); d.text((10,5),'Слева было, справа стало',fill=(90,60,160),font=F)
for i,(n,t) in enumerate(P):
    x,y=i%4*W+6,i//4*H+30; new=next(O[w[0]] for w in L[n-1][1] if w[0] in O)
    d.rounded_rectangle((x,y,x+W-12,y+H-8),12,fill='white')
    for k,f in enumerate((L[n-1][0],new)): im=Image.open(M+f).convert('RGBA').resize((T-14,T-14),Image.LANCZOS); S.paste(im,(x+6+k*(T+8),y+4),im)
    d.text((x+T-8,y+T//2-16),'→',fill=(90,60,160),font=ImageFont.truetype(F.path,24)); d.text((x+10,y+T-6),t,fill=(40,40,60),font=F)
S.save('/home/user/classroom/docs/Тренажёр_полный_просмотр_было_стало.jpg',quality=88)
