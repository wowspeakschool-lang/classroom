"""Ручная вырезка 54, 73, 78, 101 (подпись вплотную к рисунку) и 24 без каракуль."""
import numpy as np,glob
from PIL import Image,ImageFilter
from scipy.ndimage import label,find_objects
I='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/'
def cut(img,box,n,kill=None,top=None):
    a=np.array(Image.open(f'{I}{img}.webp').convert('RGBA').crop(box)); rgb=a[...,:3].astype(int)
    if kill: x0,y0,x1,y1=[kill[k]-box[k%2] for k in range(4)]
    lab,_=label(a[...,3]>40); A=a[...,3].copy()
    A[lab==0]=0
    for j,o in enumerate(find_objects(lab),1):
        w=lab[o]==j; cy,cx=(o[0].start+o[0].stop)/2,(o[1].start+o[1].stop)/2; c=np.median((rgb[o].max(2)-rgb[o].min(2))[w])
        bad=w.sum()<12 or (top and o[0].start+box[1]>=top and c<25) or (kill and x0<cx<x1 and y0<cy<y1)
        if bad: A[o][w]=0
    a[...,3]=np.clip((A.astype(float)-24)/207,0,1)*255; ys,xs=np.where(a[...,3]>30)
    q=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]).convert('RGBa'); f=488/max(q.size)
    q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS).convert('RGBA'); al=q.getchannel('A')
    q=q.convert('RGB').filter(ImageFilter.UnsharpMask(1.6,80,2)); q.putalpha(al)
    o=Image.new('RGBA',(512,512),(255,255,255,0)); o.paste(q,((512-q.width)//2,(512-q.height)//2)); o.save(glob.glob(f'out/s9m7_{n:03d}_*')[0],quality=88,method=5)
cut(247,(1062,70,1395,350),54)
cut(238,(690,20,1064,440),73,top=370)
cut(238,(700,500,1045,805),78)
cut(241,(60,0,540,367),101)
cut(244,(1050,40,1385,362),24,kill=(1180,165,1290,302))
if __name__=='__main__':
    L=[54,73,78,101,24,84,6,32,7,37,93,23]; S=Image.new('RGB',(2048,1536),(150,195,230))
    for i,n in enumerate(L): im=Image.open(glob.glob(f'out/s9m7_{n:03d}_*')[0]).convert('RGBA'); S.paste(im,(i%4*512,i//4*512),im)
    S.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/z.jpg',quality=90)
