"""cut/*.png → out/*.webp с прозрачным фоном: прозрачно только белое, связанное с краем кадра; белое внутри рисунка остаётся.
python3 alpha.py <префикс>. Полупрозрачный край — чтобы на цветном фоне не было белой каймы."""
import sys,glob,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageFilter
from scipy.ndimage import label,binary_dilation
pre=sys.argv[1]; os.makedirs('out',exist_ok=True)
def one(p):
    a=np.array(Image.open(p).convert('RGB')).astype(float); mn=a.min(2)
    lab,_=label((mn>232)&(a.max(2)-mn<16)); e=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}; bg=np.isin(lab,list(e))
    near=binary_dilation(bg,iterations=2)&~bg; al=np.where(bg,0,255.); al=np.where(near,np.clip((250-mn)/70,0,1)*255,al)
    k=np.maximum(al/255,.05)[...,None]; c=np.where(near[...,None],(a-255*(1-k))/k,a).clip(0,255); c[bg]=255
    o='out/'+pre+os.path.basename(p)[:-4]+'.webp'; Image.fromarray(np.dstack([c,al]).astype('uint8'),'RGBA').save(o,quality=86,method=5); return bg.mean()
if __name__=='__main__':
    L=sorted(glob.glob('cut/*.png'))
    with ProcessPoolExecutor(4) as ex: r=list(ex.map(one,L))
    print(len(L),'фон мин/макс',round(min(r),2),round(max(r),2))
    L=sorted(glob.glob('out/*.webp')); n=len(L); S=Image.new('RGB',(18*140,(n+17)//18*140),(120,170,210))
    for i,p in enumerate(L): im=Image.open(p).resize((138,138)); S.paste(im,(i%18*140,i//18*140),im)
    S.save('alpha_check.jpg',quality=85); print(round(sum(os.path.getsize(p) for p in L)/1e6,1),'МБ')
