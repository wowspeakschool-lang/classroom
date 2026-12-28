"""Нарезка 5 листов 5×2 (Анна, 22.12.2026) по клеткам; каждая картинка кадрируется по альфе."""
from PIL import Image
import numpy as np, sys
M='media/splat/7-9a/'
L={248:['water','milk','juice','sandwich','sandwich_fallen','hands_dirty','hands_wet','hands_soap','hands_clean','share'],
249:['germ_green','germ_purple','germ_orange','germ_blue','n_hard','n_change','n_cold','n_floor','n_juice','n_twice'],
250:['boy_wave','boy_cam','boy_think','ed_panic','ed_happy','girl_wave','girl_cam','girl_think','den_show','den_brush'],
251:['sci_show','sci_loupe','coach','coach_water','cat','blog_cool','blog_nervous','blog_sorry','detector','coffee'],
252:['newspaper','check','brush_new','brush_old','camera','mic','press','coin','phone','stopwatch']}
if __name__=='__main__':
    I=sys.argv[1]
    for n,names in L.items():
        im=Image.open(I+f'{n}.webp').convert('RGBA');a=np.array(im);print(n,im.size,'прозрачн',(a[...,3]<10).mean().round(2))
        h,w=a.shape[:2]
        for c,nm in enumerate(names):
            b=a[(c//5)*h//2:(c//5+1)*h//2,(c%5)*w//5:(c%5+1)*w//5]
            e=np.r_[b[0,:,3],b[-1,:,3],b[:,0,3],b[:,-1,3]].max()
            if e>30: print('!! касается границы клетки',nm,e)
            b=b.copy();b[b[...,3]<12]=0
            p=Image.fromarray(b);p=p.crop(p.getbbox());pad=max(4,round(max(p.size)*.02));q=Image.new('RGBA',(p.width+2*pad,p.height+2*pad),(0,0,0,0));q.paste(p,(pad,pad));q.save(M+nm+'.webp',quality=92,method=6);print(' ',nm,q.size,end='')
        print()
