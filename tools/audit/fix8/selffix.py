"""Этап 8: убрать полоску/обрывок без перерисовки. Клеим рисунок на белое, стираем указанную зону, берём главный кусок, центрируем."""
import json,hashlib,numpy as np
from PIL import Image
from scipy.ndimage import label,binary_dilation
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'
I={x[0]:x for x in json.load(open('../s8_index.json'))}
# n: (верх, право, лево) — доли кадра, которые стираем
Z={445:(.21,0,0),448:(.27,0,0),466:(.28,0,0),467:(.29,0,0),585:(0,.09,0),1056:(0,0,.13),544:(0,0,0)}
S=Image.new('RGB',(7*300,300)); m=[]
for i,(n,(t,r,l)) in enumerate(Z.items()):
    x=I[n]; im=Image.open(C+(f'data_{x[1]}' if x[5]=='data' else 'u_'+hashlib.md5(x[5].encode()).hexdigest()[:14])).convert('RGBA')
    a=np.array(Image.alpha_composite(Image.new('RGBA',im.size,'white'),im).convert('RGB')); H,W=a.shape[:2]
    a[:int(H*t)]=255; a[:,W-int(W*r):]=255; a[:,:int(W*l)]=255
    lab,k=label(binary_dilation(a.min(2)<246,iterations=2)); big=np.bincount(lab.ravel())[1:].argmax()+1; a[lab!=big]=255
    ys,xs=np.where(lab==big); q=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size); q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
    o=Image.new('RGB',(512,512),'white'); o.paste(q,((512-q.width)//2,(512-q.height)//2)); fn='s8_fix_'+''.join(c if c.isalnum() else '_' for c in x[3])+'.webp'
    o.save('out512/'+fn,quality=84,method=6); m.append([x[1],x[3],x[4],fn]); S.paste(o.resize((296,296)),(i*300,0)); print(n,x[3],im.size)
json.dump(m,open('selffix.json','w'),ensure_ascii=False); S.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/sf8.png')
