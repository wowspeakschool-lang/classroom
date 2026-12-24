"""kidnapper и low-budget: граница между клетками по x=632."""
from PIL import Image
import numpy as np
a=np.array(Image.open('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/276.webp').convert('RGBA'))
for f,x0,x1 in(('s9b3_007_kidnapper',375,632),('s9b3_008_low_budget',632,1040)):
    c=a[455:785,x0:x1].copy(); m=c[...,3]>40; m[:, :]=m
    ys,xs=np.where(m); im=Image.fromarray(c[ys.min():ys.max()+1,xs.min():xs.max()+1]); k=488/max(im.size); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    S=Image.new('RGBA',(512,512),(0,0,0,0)); S.paste(im,((512-im.width)//2,(512-im.height)//2)); S.save(f'out/{f}.webp',quality=88,method=5); print(f,c.shape,xs.min(),xs.max(),round(k,2))
S=Image.new('RGB',(1024,512),(165,200,230))
for i,f in enumerate(('s9b3_007_kidnapper','s9b3_008_low_budget')): im=Image.open(f'out/{f}.webp'); S.paste(im,(i*512,0),im)
S.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/z.jpg')
