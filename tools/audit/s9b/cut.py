"""9-Б, лист из 9 картинок: клетки неравной ширины, границы найдены по пустотам."""
import numpy as np
from PIL import Image,ImageFilter,ImageDraw
from scipy.ndimage import label,find_objects
a0=Image.open('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/249.webp').convert('RGBA')
X1=[(0,310),(311,585),(586,903),(904,1318),(1319,1500)]; X2=[(0,363),(364,668),(669,1110),(1111,1500)]
B=[(x,0,y,297) for x,y in X1]+[(x,348,y,688) for x,y in X2]
N=['cheer','doubt','sight','orchestra','peep','get_off_the_phone','have_a_point','official_function','big_deal']
S=Image.new('RGB',(1536,1536),(150,195,230))
for i,(b,n) in enumerate(zip(B,N)):
    a=np.array(a0.crop(b)); lab,_=label(a[...,3]>40); 
    for j,o in enumerate(find_objects(lab),1):
        w=lab[o]==j
        if w.sum()<10: a[...,3][o][w]=0
    a[...,3]=np.clip((a[...,3].astype(float)-24)/207,0,1)*255; ys,xs=np.where(a[...,3]>30)
    q=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]).convert('RGBa'); f=488/max(q.size)
    q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS).convert('RGBA'); al=q.getchannel('A'); q=q.convert('RGB').filter(ImageFilter.UnsharpMask(1.6,80,2)); q.putalpha(al)
    o=Image.new('RGBA',(512,512),(255,255,255,0)); o.paste(q,((512-q.width)//2,(512-q.height)//2)); o.save(f'out/s9b2_{n}.webp',quality=88,method=5); print(n,round(f,2)); S.paste(o,(i%3*512,i//3*512),o)
S.save('preview.jpg',quality=88)
# official_function: шампанское перекрашено в сок отдельной правкой (окна y 240–254, x 161/226/285 ±6)
