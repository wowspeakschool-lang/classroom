"""have a fight: убрать обрывок стула из соседней клетки."""
from PIL import Image
import numpy as np
a=np.array(Image.open('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/294.webp').convert('RGBA'))[540:890,15:490].copy()
a[190:,442:,3]=0
m=a[...,3]>40; ys,xs=np.where(m); im=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]); k=488/max(im.size); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
S=Image.new('RGBA',(512,512),(0,0,0,0)); S.paste(im,((512-im.width)//2,(512-im.height)//2)); S.save('out/s10m1b_056_have_a_fight.webp',quality=88,method=5)
B=Image.new('RGB',(512,512),(165,200,230)); B.paste(S,(0,0),S); B.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/z.jpg')
