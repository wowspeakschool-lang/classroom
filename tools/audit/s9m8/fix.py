"""Логотипы, флажки и обрывки: закраска цветом окружения."""
import glob,numpy as np
from PIL import Image
def P(n): return glob.glob(f'out/s9m8_{n:03d}_*')[0]
def L(n): return np.array(Image.open(P(n)).convert('RGBA'))
def S(n,a): Image.fromarray(a).save(P(n),quality=90,method=5)
def inpaint(a,cx,cy,rx,ry):
    y,x=np.ogrid[:512,:512]; m=((x-cx)/rx)**2+((y-cy)/ry)**2<=1; f=a[...,:3].astype(float)
    ring=(((x-cx)/(rx+4))**2+((y-cy)/(ry+4))**2<=1)&~m; f[m]=np.median(f[ring],0)
    for _ in range(400):
        g=(np.roll(f,1,0)+np.roll(f,-1,0)+np.roll(f,1,1)+np.roll(f,-1,1))/4; f[m]=g[m]
    a[...,:3]=f.clip(0,255).astype('uint8'); return a
a=L(27); a[430:470,45:58,3]=0; S(27,a)
a=L(29); a[235:275,444:464,3]=0; S(29,a)
S(9,inpaint(L(9),381,152,18,11)); S(99,inpaint(L(99),355,216,13,10)); S(14,inpaint(L(14),163,172,13,17))
a=L(4); a[55:81,364:405,3]=0; S(4,a)
s=Image.new('RGB',(1800,1200),(150,195,230))
for i,(n,box) in enumerate([(9,(260,60,480,280)),(99,(220,80,440,300)),(14,(60,80,280,300)),(4,(300,30,500,230)),(27,(20,0,512,492)),(29,(20,0,512,492))]): c=Image.open(P(n)).convert('RGBA').crop(box).resize((600,600)); s.paste(c,(i%3*600,i//3*600),c)
s.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/z2.jpg')
