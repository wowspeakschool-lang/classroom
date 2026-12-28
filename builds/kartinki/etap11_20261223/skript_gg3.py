"""Этап 11, Go Getter 3: 43 карточки, где предмет занимал 35-68 % холста, - обрезка до поля 8,5 % и центровка. python3 skript_gg3.py
Пишет media/gg3/uN/<имя>_v2.webp (или _v3), прежние файлы не трогает. Увеличение не больше чем в 1,5 раза."""
import os,re,numpy as np
from PIL import Image,ImageFilter
M=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../media/gg3')+'/'; POLE=.085
L={'u2':'shopping_list shopping_trolley shopping_basket shopping_bag card cash change receipt bakers bookshop chemists_wb clothes_shop department_store_wb greengrocers_wb newsagents shoe_shop sports_shop',
'u3':'go_to_the_beach_v2','u4':'smart_tv_wb remote_control games_console_wb dvd_player microwave_oven electric_toothbrush hairdryer_wb blender_wb toaster_wb usb_stick_wb portable_charger battery app ringtone',
'u5':'a_temperature_v2','u6':'pot_wb frying_pan cake_tin_wb bowl_wb','u7':'cottage_wb detached_house semi_detached_house terraced_house block_of_flats_wb','u8':'learn_to_drive_v2'}
novoe=lambda n:re.sub(r'_v2$','',n)+('_v3' if n.endswith('_v2') else '_v2')
def karta(p):
    im=Image.open(M+p+'.webp'); rgba=im.mode=='RGBA'
    if rgba:
        a=np.array(im,float); al=np.clip((a[...,3]-10)*255/245,0,255); m=al>24
    else:
        a=np.array(im.convert('RGB'),float); al=np.full(a.shape[:2],255.); m=a.min(2)<244
    # отдельные пылинки в рамку предмета не берём
    k=np.array(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)))>0; ys,xs=np.where(k); b=[max(xs.min()-3,0),max(ys.min()-3,0),min(xs.max()+4,im.width),min(ys.max()+4,im.height)]
    c=np.dstack([a[...,:3]*al[...,None]/255,al])[b[1]:b[3],b[0]:b[2]]; h,w=c.shape[:2]; s=min(1.5,760*(1-2*POLE)/max(w,h)); z=(round(w*s),round(h*s))
    c=np.dstack([np.array(Image.fromarray(c[...,i].astype(np.float32)).resize(z,Image.LANCZOS)) for i in range(4)]); A=c[...,3:].clip(0,255); rgb=(c[...,:3]*255/np.maximum(A,1)).clip(0,255)
    if p=='u2/receipt':
        # светлый чек сливался с белой карточкой: темнее бумага и строки, серый контур
        rgb=(255-(255-rgb)*1.3).clip(0,255); g=rgb.mean(2,keepdims=True); rgb=np.where(g<196,rgb*.6,rgb)
        e=np.array(Image.fromarray(A[...,0].astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(.8)),float)[...,None]/255; rgb=rgb*e+np.array([120,124,134.])*(1-e)
    q=np.dstack([rgb,A]).round().astype(np.uint8); n=round(max(z)/(1-2*POLE)); o=Image.new('RGBA' if rgba else 'RGB',(n,n),(255,255,255,0) if rgba else 'white'); q=Image.fromarray(q if rgba else q[...,:3]); o.paste(q,((n-z[0])//2,(n-z[1])//2))
    u,f=p.split('/'); o.save(M+u+'/'+novoe(f)+'.webp',quality=90,method=6); return max(w,h)/760,s,n
if __name__=='__main__':
    for u,x in L.items():
        for f in x.split(): print(u+'/'+f,'->',novoe(f),'было %.0f %%, x%.2f, холст %d'%((lambda r:(r[0]*100,r[1],r[2]))(karta(u+'/'+f))))
