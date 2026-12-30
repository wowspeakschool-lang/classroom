"""Превью для Анны: 3 в ряд, клетка 520, сквозные номера. python3 prevyu_anne.py <куда> <номер архива> <первый номер>"""
import sys,json,os,textwrap
from PIL import Image,ImageDraw,ImageFont
Z,ar,n0=sys.argv[1],sys.argv[2],int(sys.argv[3]); D=os.path.dirname(os.path.abspath(__file__)); M='/home/user/classroom/media/gg4/'
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',28); os.makedirs(Z,exist_ok=True)
K=[];S=[]   # картинки, которых нет в media (ушли на переделку), пропускаем
for x in json.load(open(D+'/../prompty/listy.json')):
    if x['arh'].startswith(ar+'_'): (S if x['vid'] in('komiks',) or x['vid'].startswith('scena') else K).extend(x['kart'])
K=[k for k in K if os.path.exists(M+k+'.webp')]; S=[k for k in S if os.path.exists(M+k+'.webp')]; nm={}
for i,k in enumerate(K+S): nm[k]=n0+i
def list_(N,c,w,h,f):
    r=-(-len(N)//c); P=Image.new('RGB',(w*c,(h+44)*r),'white'); d=ImageDraw.Draw(P)
    for i,k in enumerate(N):
        a=Image.open(M+k+'.webp').convert('RGB'); a.thumbnail((w-8,h-8),Image.LANCZOS); x,y=i%c*w,i//c*(h+44)
        P.paste(a,(x+(w-a.width)//2,y+(h-a.height)//2)); d.rectangle([x,y,x+w-1,y+h+43],outline='#bbb'); d.text((x+12,y+h+4),f'{nm[k]}. {k.split("/")[1].replace("_"," ")}',font=F,fill='black')
    P.save(f'{Z}/{f}.jpg',quality=88); print(f,P.size,len(N))
for j in range(0,len(K),12): list_(K[j:j+12],3,520,520,f'Архив {ar} - карточки {j//12+1}')
for j in range(0,len(S),6): list_(S[j:j+6],2,900,760,f'Архив {ar} - сцены {j//6+1}')
