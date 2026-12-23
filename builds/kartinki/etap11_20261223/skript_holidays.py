"""Этап 11, Halloween и Healthy Smile (New Year правит другой чат). python3 skript_holidays.py -> media/…_v2.webp + e11b/zamena_holidays.json"""
import cv2
import obshee_sm as o
from obshee_sm import *
o.KURS='holidays'
def reporter():
    im=src('splat/7-9a/hw/hello.webp').convert('RGBA'); a=np.asarray(im).copy(); n,l,st,ce=cv2.connectedComponentsWithStats((a[...,3]>40).astype(np.uint8)); big=1+np.argsort(-st[1:,4])[:2]
    k=min(big,key=lambda k:ce[k][0]); r=[k2 for k2 in big if k2!=k][0]; D=lambda z,i:cv2.dilate((l==z).astype(np.uint8),np.ones((3,3),np.uint8),iterations=i)>0
    m=D(k,2)&~D(r,1); a[~m]=0; q=Image.fromarray(a); q=q.crop(q.getbbox()); print('фигур',n,q.size)
    W=round(max(q.size)*1.16); c=Image.new('RGBA',(W,W),(0,0,0,0)); c.paste(q,((W-q.width)//2,(W-q.height)//2))
    save(c,'splat/7-9a/hw/reporter_v2.webp','splat/7-9a/hw/reporter.webp',149,'all','репортёр с микрофоном вместо фотоаппарата')
def kromka():
    im=src('halloween/13/hw_scene_b.webp').convert('RGB'); save(im.crop((2,0,im.width,im.height)),'halloween/13/hw_scene_b_v2.webp','halloween/13/hw_scene_b.webp',43,'all','срезана светлая линия слева')
    im=src('halloween/10-12/hw_suspect.webp').convert('RGB'); save(im.crop((0,2,im.width,im.height)),'halloween/10-12/hw_suspect_v2.webp','halloween/10-12/hw_suspect.webp',36,'all','срезана светлая линия сверху')
def ruki():
    im=src('splat/7-9a/hw/n_cold.webp').convert('RGBA'); b=im.getbbox(); a=np.asarray(im)[...,3]; xs=np.nonzero((a>200).sum(0)>20)[0]; print(b,xs.max())
    m=48; r=xs.max()-1; c=Image.new('RGBA',(r-b[0]+m,b[3]-b[1]+2*m),(0,0,0,0)); c.paste(im.crop((b[0],b[1],r,b[3])),(m,m)); save(c,'splat/7-9a/hw/n_cold_v2.webp','splat/7-9a/hw/n_cold.webp',152,'all','рукава уходят за край картинки, а не обрываются посреди поля')
if __name__=='__main__':
    reporter(); kromka(); ruki(); finish()
