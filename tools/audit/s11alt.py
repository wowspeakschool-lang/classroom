import json,hashlib,os,subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'
A='https://app.wowteach.ru/trainer/media/'; B='https://api.wowteach.ru/storage/v1/object/public/word-images/'
r=[x for x in json.load(open('s11t_rows.json')) if x[4]]
L=[(f'{n} {r[n-1][2]}',r[n-1][4]) for n in (98,101,106,109,136,163,168,219,292,407,413,463,498,568,576,589,974,1163,1179,1205,362,621,1023,1029,1183,951)]
L+=[('fix dive',A+'fixes/s56_069_dive.webp'),('carton',A+'spotlight4/carton.webp'),('bakers gg3',A+'hw/gg3/u2/bakers.webp'),('bakery p3',A+'prepare3/180/bakery.webp'),('toy_car',A+'hw/sm1/u2/toy_car.webp'),('car wd',A+'hw/wow-dragon-1/legacy/0173e565b364.webp'),('s1_car',A+'fixes/s1_car.webp'),('climb 1923','data_1923'),('exp 1687','data_1687'),('exp gg4',A+'gogetter4/expensive.webp'),('exp api',B+'50/728-1785928850012.webp'),('hotel 1678','data_1678'),('hotel 2123','data_2123'),('hotel gg2',A+'hw/gg2/u5/hotel.webp'),('jam 1871','data_1871'),('karate 2444','data_2444'),('karate',B+'41/487-1781086198098.webp'),('menu 2480','data_2480'),('net s7',A+'spotlight7/net.webp'),('old2251','data_2251'),('old s56',A+'fixes/s56_078_old.webp'),('old api',B+'51/765-1785929117466.webp'),('ride',B+'45/595-1785783324791.webp'),('ride 1508','data_1508'),('ride 4245','data_4245'),('bike 1971','data_1971'),('running1602','data_1602'),('seat2419','data_2419'),('ticket1983','data_1983'),('ticket wd2',A+'hw/wow-dragon-2/legacy/aeccdef06700.webp'),('honest1063','data_1063'),('old1735','data_1735')]
def p(u):
    q=C+(u if u.startswith('data') else 'u_'+hashlib.md5(u.encode()).hexdigest()[:14])
    if not os.path.exists(q) and not u.startswith('data'): subprocess.run(['curl','-sf','-o',q,u])
    return q
with ThreadPoolExecutor(12) as e: P=list(e.map(p,[u for _,u in L]))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14);T=220;c=9
S=Image.new('RGB',(c*T,(len(L)+c-1)//c*(T+18)),'white');d=ImageDraw.Draw(S)
for i,((t,u),q) in enumerate(zip(L,P)):
    X,Y=i%c*T,i//c*(T+18)
    try: im=Image.open(q).convert('RGBA'); w=im.size; im.thumbnail((T-6,T-6)); S.paste((205,220,240),(X,Y,X+T-6,Y+T-6)); S.paste(im,(X,Y),im)
    except Exception as e: w='нет'
    d.text((X,Y+T-5),f'{t} {w}',fill='black',font=F)
S.save('s11alt.jpg',quality=86)
