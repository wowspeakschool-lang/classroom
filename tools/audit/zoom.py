"""python3 zoom.py s8 out.jpg n n n … — крупные плитки по номерам индекса, на сером (видно дыры вырезки)."""
import json,sys,hashlib
from PIL import Image,ImageDraw,ImageFont
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'
I={x[0]:x for x in json.load(open(sys.argv[1]+'_index.json'))}; L=[int(a) for a in sys.argv[3:]]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14); T=250; c=10
S=Image.new('RGB',(c*T,(len(L)+c-1)//c*(T+20)),'white'); d=ImageDraw.Draw(S)
for i,n in enumerate(L):
    x=I[n]; im=Image.open(C+(f'data_{x[1]}' if x[5]=='data' else 'u_'+hashlib.md5(x[5].encode()).hexdigest()[:14])).convert('RGBA'); im.thumbnail((T-6,T-6))
    X,Y=i%c*T,i//c*(T+20); S.paste((205,215,235),(X,Y,X+T-6,Y+T-6)); S.paste(im,(X+(T-6-im.width)//2,Y+(T-6-im.height)//2),im); d.text((X,Y+T-5),f'{n} {x[3]}'[:30],fill='black',font=F)
S.save(sys.argv[2],quality=85)
