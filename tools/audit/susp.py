import json,hashlib,os,subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'
A={x[0]:(x[2],x[3],x[4]) for x in json.load(open('s10_rows_all.json'))}
DUP={14808:1875,15320:1307,12951:4699,13601:1316,13505:4328,14966:2419,15385:4699,14514:6135,15354:2470,13255:2504,14760:2131,15158:1644,14752:2034,13257:1296,15105:2448,14924:2210,13291:4319,13282:1768}
for x in json.load(open('s11_rows_all.json')): A[x[0]]=(x[1],x[2],x[3])
L=[12959,13011,13014,13090,13229,13231,13318,13296,13340,12957,13277,12962,12974,13348,13388,13533,13623,13680,13853,13880,13906,13983,13990,13999,14006,14022,14186,14230,14278,14474,14497,14624,14629,14670,14701,14756,14758,14877,14905,15049,15169,15242,15267,15271,15395,15432]+list(DUP)+[15558,15640,15838,15844,15849,15873,15972,15977,16035,16068,16209,16212,16262,16326,16431,16466,16601,16605,16620,16626,16631,16634,16642,16761,16777,16817,16826,16827,16849,16894,16941,17075,17098,17167,17227,17250,17356,17414,17476,17333]
def p(i):
    u=A[i][2]; u='data_%d'%DUP[i] if i in DUP else u
    q=C+(u if u.startswith('data') else 'u_'+hashlib.md5(u.encode()).hexdigest()[:14])
    if not os.path.exists(q) and not u.startswith('data'): subprocess.run(['curl','-sf','-o',q,u])
    return q
with ThreadPoolExecutor(12) as e: P=list(e.map(p,L))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14); T=200;c=10
for g in range(2):
    ch=list(zip(L,P))[g*55:g*55+55]; S=Image.new('RGB',(c*T,(len(ch)+c-1)//c*(T+38)),'white'); d=ImageDraw.Draw(S)
    for k,(i,q) in enumerate(ch):
        X,Y=k%c*T,k//c*(T+38)
        try: im=Image.open(q).convert('RGBA'); im.thumbnail((T-6,T-6)); S.paste((215,225,240),(X,Y,X+T-6,Y+T-6)); S.paste(im,(X,Y),im)
        except Exception: d.text((X,Y+80),'НЕТ',fill='red',font=F)
        d.text((X,Y+T-5),f'{i} {A[i][0]}'[:24],fill='black',font=F); d.text((X,Y+T+12),A[i][1][:25],fill=(90,90,90),font=F)
    S.save(f'susp_{g+1}.jpg',quality=85)
