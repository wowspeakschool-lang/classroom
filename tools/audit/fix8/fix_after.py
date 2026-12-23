"""Ручные правки после cut8.py: movement, dust mite (вариант 2), sunburnt, march, painkiller."""
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import label,binary_dilation
I='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/'
def sheet(n): im=Image.open(f'{I}{n}.webp').convert('RGBA'); return Image.alpha_composite(Image.new('RGBA',im.size,'white'),im).convert('RGB')
def put(b,fn,main=True):
    a=np.array(b); lab,k=label(binary_dilation(a.min(2)<246,iterations=2))
    if main: a[lab!=np.bincount(lab.ravel())[1:].argmax()+1]=255
    m=a.min(2)<246; ys,xs=np.where(m); q=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size); q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
    o=Image.new('RGB',(512,512),'white'); o.paste(q,((512-q.width)//2,(512-q.height)//2)); o.save('cut/'+fn)
put(sheet(170).crop((1440,10,1774,361)),'045_movement.png')
put(sheet(181).crop((395,85,650,325)),'042_dust_mite.png')
put(sheet(171).crop((365,440,700,807)),'057_sunburnt.png')
h=np.array(Image.open('cut/056_march.png').convert('HSV')).astype(int); y=np.indices(h.shape[:2])[0]      # жёлтый кант на брюках → красный
m=(y>250)&(h[...,0]>18)&(h[...,0]<50)&(h[...,1]>90)&(h[...,2]>110); h[...,0]=np.where(m,2,h[...,0]); h[...,1]=np.where(m,190,h[...,1]); h[...,2]=np.where(m,h[...,2]*.85,h[...,2]); Image.fromarray(h.astype('uint8'),'HSV').convert('RGB').save('cut/056_march.png')
put(sheet(180).crop((70,530,325,723)),'036_a_load_of_rubbish.png')
put(sheet(179).crop((1100,120,1335,322)),'024_painkiller.png')
