"""Картинки, которые собираются из готовых: полоски Wow Dragon и чистка краёв. Кладём под новыми именами *_v2"""
from PIL import Image,ImageDraw
import pathlib,numpy as np
M=pathlib.Path(__file__).resolve().parents[2]/'media'
def f(x): return sorted(M.glob(f'wow-dragon-*/*/{x}*.webp'))[0]
def im(x):
    if x=='kv_sin':   # синий квадрат из розового того же рисунка
        i=im('0858978ee8ad'); a=np.array(i); m=(a[...,0]>200)&(a[...,3]>0); a[m,:3]=(98,180,255); return Image.fromarray(a)
    i=Image.open(f(x)).convert('RGBA'); a=np.array(i)
    if a[...,3].min()>250:
        b=(a[...,:3]>244).all(-1)   # белый фон -> прозрачный только снаружи
        w=Image.fromarray((b*255).astype('uint8')); w2=Image.new('L',(w.width+2,w.height+2),255); w2.paste(w,(1,1)); ImageDraw.floodfill(w2,(0,0),128); m=np.array(w2)[1:-1,1:-1]==128; a[m,3]=0; i=Image.fromarray(a)
    return i.crop(i.getchannel('A').point(lambda v:255*(v>20)).getbbox())
def strip(imya,*x,cell=400):
    o=Image.new('RGBA',(cell*len(x),cell),(255,255,255,0)); s=int(cell*.82)
    for n,y in enumerate(x):
        i=im(y); k=min(s/i.width,s/i.height,1.5); i=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS)
        o.alpha_composite(i,(n*cell+(cell-i.width)//2,(cell-i.height)//2))
    o.save(M/imya,quality=90); return imya
G=[strip('wow-dragon-1/new/strip_hw8_babochki_v2.webp','6deb5177dacf','6deb5177dacf'),
strip('wow-dragon-1/new/strip_hw30_predmety_v2.webp','1a775e12f4e9','4e35a4a12bb8','cbf8012714c0'),
strip('wow-dragon-1/new/strip_hw34_est_u_drakoshi_v2.webp','1a775e12f4e9','2026acf18fe8','cbf8012714c0'),
strip('wow-dragon-1/new/strip_hw35_podelka_v2.webp','7dc90b1160e4','30cdae6b1a86','fee1a3a2a82b'),
strip('wow-dragon-1/new/strip_hw41_odezhda_v2.webp','55cd907d876c','2942926f93f8','shoes_purple_flat'),
strip('wow-dragon-1/new/strip_hw46_figury_v2.webp','0858978ee8ad','2da77e88dfa2','0cf8eda10681'),
strip('wow-dragon-1/new/strip_hw50_figury4_v2.webp','47bb72934615','cd0c2f33438d','kv_sin','48416b5d872c') ,
strip('wow-dragon-2/new/oranges_1.webp','57e6948133e1'),strip('wow-dragon-2/new/oranges_2.webp','57e6948133e1','57e6948133e1'),strip('wow-dragon-2/new/oranges_3.webp',*['57e6948133e1']*3),
strip('wow-dragon-2/new/strip_hw56_chasti_rakety_v2.webp','26eba2cff048','d2832581d228','5fd8a3c5c3aa'),
strip('wow-dragon-2/new/strip_hw63_plany_v2.webp','8fc4cbbb3e5a','41d90fed9189','girl_somersault'),
strip('wow-dragon-2/new/strip_hw65_eda_v_kosmose_v2.webp','97eea687f59f','9dca2c63742a','3fdfe1753731')]
# чистка: бледные штрихи под драконом, серая линия над стопами, обрывок у художника, кривые края скана
d=np.array(Image.open(M/'wow-dragon-1/new/dragon_friendly.webp').convert('RGB')); h=d.shape[0]; z=d[int(h*.8):]; z[z.min(-1)>200]=255
nog=int(h*.8)+np.where((z.min(-1)<120).any(1))[0].max()+4; d[nog:]=255; Image.fromarray(d).save(M/'wow-dragon-1/new/dragon_friendly_v2.webp',quality=92)
for x in ('body_foot','body_feet'):
    i=Image.open(M/f'gg1/u4/{x}.webp').convert('RGB'); i.crop((0,4,i.width,i.height)).save(M/f'gg1/u4/{x}_v2.webp',quality=92)
i=Image.open(M/'sm3/u0/act_painting.webp').convert('RGB'); a=np.array(i); a[:,i.width-14:]=255; Image.fromarray(a).save(M/'sm3/u0/act_painting_v2.webp',quality=92)
i=Image.open(M/'gg1/u8/dug_autograph.webp').convert('RGB'); i.crop((14,14,i.width-20,i.height-24)).save(M/'gg1/u8/dug_autograph_v2.webp',quality=92)
# счёт (SM1 ю4 ДЗ 5 б7): поле слева под кружки; точки после замены - x=6 у всех пяти
s=Image.open(sorted(M.glob('**/6e398e647694.webp'))[0]).convert('RGB'); o=Image.new('RGB',(int(s.width*1.16),s.height),'white'); o.paste(s,(o.width-s.width,0)); o.save(M/'sm1/new/count_teens_v2.webp',quality=92)
# щёки: две красные стрелки; маленький мяч рядом с большим
def strelka(d,x1,x2,y,t=11,g=26):
    k=1 if x2>x1 else -1; d.polygon([(x1,y-t),(x2-k*g,y-t),(x2-k*g,y-g),(x2,y),(x2-k*g,y+g),(x2-k*g,y+t),(x1,y+t)],fill=(214,40,40))
c=Image.open(M/'sm2/u6/f_cheeks.webp').convert('RGB'); o=Image.new('RGB',(c.width+260,c.height+40),'white'); o.paste(c,(130,20)); d=ImageDraw.Draw(o); y=20+int(c.height*.42)
strelka(d,14,130+int(c.width*.2),y); strelka(d,o.width-14,130+int(c.width*.8),y); o.save(M/'sm2/u6/f_cheeks_v2.webp',quality=92)
b=Image.open(M/'sm1/new/u2_small_red_ball.webp').convert('RGB'); a=np.array(b); m=(a.min(-1)<235); ys,xs=np.where(m); k=b.crop((xs.min()-2,ys.min()-2,xs.max()+3,ys.max()+3)); o=Image.new('RGB',(900,520),'white')
B=k.resize((int(k.width*2.6),int(k.height*2.6)),Image.LANCZOS); o.paste(B,(480,520-B.height-60)); o.paste(k,(170,520-k.height-60)); d=ImageDraw.Draw(o); cx=170+k.width//2; y2=520-k.height-75; d.polygon([(cx-11,y2-120),(cx+11,y2-120),(cx+11,y2-26),(cx+26,y2-26),(cx,y2),(cx-26,y2-26),(cx-11,y2-26)],fill=(30,110,220)); o.save(M/'sm1/new/u2_small_red_ball_v2.webp',quality=92)
