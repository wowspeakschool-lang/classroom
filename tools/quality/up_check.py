"""Проверка партии: насколько новая 512 отличается от старой 300 (на белом). Лист худших: старая | новая."""
import sys,json,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont
from up_loc import loc
import hashlib
O='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/up/'; name=lambda u:'x_'+hashlib.md5(u.encode()).hexdigest()[:16]+'.webp'
def W(im,s): im=im.convert('RGBA'); w=Image.new('RGBA',im.size,'white'); w.alpha_composite(im); return w.convert('RGB').resize((s,s),Image.LANCZOS)
def f(x):
    a,b=Image.open(loc(x[0])),Image.open(O+name(x[0])); p,q=(np.array(W(i,75)).astype(float) for i in(a,b)); d=abs(p-q).mean(2)
    A,B=(np.array(i.convert('RGBA').getchannel('A').resize((75,75))).astype(float) for i in(a,b))
    return x[0],x[1],round(float(d.mean()),2),round(float(np.sort(d.ravel())[-150:].mean()),1),round(float(abs(A-B).mean()),2)
if __name__=='__main__':
    L=[x for g in sys.argv[2:] for x in json.load(open('up_list.json')) if x[2]==g]
    with ProcessPoolExecutor(3) as ex: R=list(ex.map(f,L,chunksize=20))
    print(len(R),'средн',np.percentile([r[2] for r in R],[50,90,99,100]),'пик',np.percentile([r[3] for r in R],[50,90,99,100]),'альфа',np.percentile([r[4] for r in R],[50,90,99,100]))
    S=sorted(R,key=lambda r:-(r[3]+2*r[4]))[:40]; T=250; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13); H=Image.new('RGB',(8*T,10*(T+18)),(165,200,230)); d=ImageDraw.Draw(H)
    for i,r in enumerate(S):
        X,Y=i%4*2*T,i//4*(T+18)
        for j,p in enumerate((loc(r[0]),O+name(r[0]))): im=Image.open(p).convert('RGBA').resize((T-3,T-3),Image.LANCZOS); H.paste(im,(X+j*T,Y),im)
        d.text((X+3,Y+T),f'{i+1}. {r[1]} {r[3]} {r[4]}',fill='black',font=F)
    H.save(f'/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/{sys.argv[1]}.jpg',quality=88); json.dump([r[0] for r in S],open('/tmp/m/worst.json','w'))
