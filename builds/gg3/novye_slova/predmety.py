import re,sys
src=open('arhiv.py').read(); exec(src[:src.index("f=['u1")]); exec(src[src.index('def st('):src.index('b=kv')])
import numpy as np
sys.path.insert(0,Z); from list import lst
def lev(a,lo,hi): # светло-серый фон -> белый
    x=np.asarray(a.convert('RGB')).astype(float); m=x.min(2,keepdims=True); k=np.clip((m-lo)/(hi-lo),0,1); return Image.fromarray((x*(1-k)+255*k).astype('uint8'))
P={'u6/glass_wb':('glass',246,254),'u6/mug_wb':('mug',228,240),'u6/plate_wb':('plate',0,0),'u6/sweet_wb':('sweet',246,254),'u6/salty_wb':('salty',246,254),'u6/sour_wb':('sour',246,254),'u6/spicy_wb':('spicy',246,254),
'u7/bookcase_wb':('bookcase',240,249),'u5/blood_wb':('blood',246,254),'u5/brain_wb':('brain',246,254),'u5/heart_wb':('heart',246,254),'u3/get_dark_wb':('get_dark',0,0),'u4/wifi_wb':('wifi',225,236)}
out=[]
for k,(s,lo,hi) in P.items():
    a=Image.open(Z+f'out/{s}.jpg').convert('RGB'); W=a.width
    if s=='plate': # круглая маска по тарелке
        d=np.asarray(a).astype(float); m=Image.new('L',a.size,0); from PIL import ImageFilter
        ImageDraw.Draw(m).ellipse([int(W*t) for t in(.105,.13,.885,.86)],fill=255); m=m.filter(ImageFilter.GaussianBlur(1.2)); b=Image.new('RGB',a.size,'white'); b.paste(a,(0,0),m); a=b
    elif s=='wifi':
        a=lev(a,lo,hi)
        x=np.asarray(a).astype(int).copy(); y0,y1,x0,x1=[int(W*t) for t in(.60,.665,.36,.67)]
        r=x[y0:y1,x0:x1]; med=np.median(r,axis=1,keepdims=True); bad=(np.abs(r-med).max(2)>5)
        from PIL import ImageFilter
        bm=np.asarray(Image.fromarray((bad*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0
        x[y0:y1,x0:x1]=np.where(bm[...,None],med,r); a=Image.fromarray(x.astype('uint8'))
    elif hi: a=lev(a,lo,hi)
    if s=='sour':
        h=np.asarray(a.convert('HSV')).copy(); m=(h[...,1]>40)&(h[...,0]>18)&(h[...,0]<48); h[...,0][m]=np.clip(h[...,0][m].astype(int)+8,0,44); a=Image.fromarray(h,'HSV').convert('RGB')
    if s!='get_dark':
        g=np.asarray(a.convert('L'))<250; ys,xs=np.where(g); c=(xs.min(),ys.min(),xs.max()+1,ys.max()+1); a=kv(a.crop(c),620,.09)
    else: a=a.resize((620,620),Image.LANCZOS)
    a.save(M+k+'.webp',quality=90); out.append(M+k+'.webp')
D=Image.open(M+'u7/block_of_flats_wb_v2.webp').convert('RGBA'); D=D.crop(D.getchannel('A').getbbox()) if D.getchannel('A').getextrema()[0]<255 else D
b=kv(D,700,.08); b0=Image.open(Z+'dom.png'); b=b0.crop((175,95,535,605)); b=b.resize((round(360*1.32),round(510*1.32)),Image.LANCZOS)
for nm,y1,y2 in(('ground_floor',528,571),('first_floor',481,527),('top_floor',146,194)):
    S=Image.new('RGB',(700,700),'white'); S.paste(b,(200,14)); d=ImageDraw.Draw(S); f=lambda x,y:(200+(x-175)*1.32,14+(y-95)*1.32)
    d.rounded_rectangle([*f(219,y1),*f(497,y2)],8,outline=(214,32,39),width=7); st(d,20,f(0,(y1+y2)/2)[1],f(212,0)[0],f(0,(y1+y2)/2)[1],18)
    S.save(M+f'u7/{nm}_wb.webp',quality=90); out.append(M+f'u7/{nm}_wb.webp')
lst(out,Z+'pred.png',6,330)
