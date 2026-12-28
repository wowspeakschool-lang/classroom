# Сборка картинок пункта 289: поля, составные картинки. Запуск: python sobrat.py <rez> <листы> <media> <куда>
import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
R,D,M,O=sys.argv[1:5]
op=lambda n: Image.open(f'{R}/{n}.png').convert('RGBA')
def pole(m,p=.08):
    k=round(max(m.size)*p); o=Image.new('RGBA',(m.width+2*k,m.height+2*k),(0,0,0,0)); o.paste(m,(k,k)); return o
def save(m,n): m.save(f'{O}/{n}.webp',quality=90,method=6)
def obrez(m): return m.crop(m.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox())
# 1. одиночные
for a,b in {'cheetah':'cheetah_fast_v3','snail':'snail_slow_v3','wheel':'wheel_v3','bottle':'water_bottle_v3','car':'car_pink_v3','food':'space_food_v3','triplet':'triplet_v3','triplet_old':'triplet_old_v3','shoes':'shoes_v3','kiwi':'kiwi_v3','subway':'subway_v3','wallet':'wallet_v3','hook':'hook_v3','mints':'mints_v3','bill':'bill_v3','canape':'canape_v3','juice':'juice_v3','buy':'buy_v3',
 'sideways':'move_sideways_v3','runs_side':'move_he_runs_sideways_v3','arm':'body_arm_v3','dive':'to_dive_v3','chin':'f_chin_v3','bus_station':'town_bus_station_v3','tv_watch':'pair_tv_watch_v3','wavy':'hair_wavy_v3','party':'tf_girl_ten_v3','eyes':'body_eyes_v3','astro':'photo_space_camp_v3','hotel':'hotel_v3','sax':'jazz_v3','guitar':'rock_v3','basement':'basement_v3','cake8':'t_girl_eight'}.items(): save(pole(op(a)),b)
# 2. рот без носа: срез выше верхней губы, скруглённые мягкие углы
m=op('mouth'); w,h=m.size; t=round(h*.31); m=m.crop((0,t,w,h)); mk=Image.new('L',m.size,0)
ImageDraw.Draw(mk).rounded_rectangle((3,3,m.width-4,m.height+80),46,fill=255); mk=mk.filter(ImageFilter.GaussianBlur(2))
a=np.minimum(np.array(m.getchannel('A')),np.array(mk)); m.putalpha(Image.fromarray(a)); save(pole(m),'body_mouth_v3')
# 3. семь свечей: убрать крайнюю правую (над тортом - прозрачно, на торте - соседний крем)
c=op('cake8'); A=np.array(c); np.save(f'{R}/cake8.npy',A)
# 4. полоски Wow Dragon, белый фон
def leg(n): return obrez(Image.open(f'{M}/wow-dragon-2/legacy/{n}.webp').convert('RGBA'))
def strip(L,n,cell=400,b=330):
    o=Image.new('RGB',(cell*len(L),cell),'white')
    for i,m in enumerate(L):
        m=obrez(m); q=min(b/m.width,b/m.height); m=m.resize((round(m.width*q),round(m.height*q)),Image.LANCZOS)
        o.paste(m,(i*cell+(cell-m.width)//2,(cell-m.height)//2),m)
    save(o,n)
strip([op('mon_green'),op('mon_purple'),op('mon_orange')],'strip_monstriki_v3')
strip([op('sneaker'),op('shirt'),leg('b3f07d218b27')],'strip_odezhda_v3')
strip([leg('7764a4641be5'),leg('1ba82d9dfddf'),leg('178b29f71b05'),op('snowglobe')],'strip_kanikuly_v3')
# 5. SM0: набор предметов - каждый одного цвета
s=Image.open(f'{M}/sm0/new/objects_set.webp').convert('RGB'); W,H=s.size; print('set',s.size)
K=1.5; o=s.resize((round(W*K),round(H*K)),Image.LANCZOS); d=ImageDraw.Draw(o)
def put(box,n):
    x0,y0,x1,y1=[round(v*K) for v in box]; d.rectangle((x0,y0,x1,y1),fill=o.getpixel((4,4))); m=op(n); q=min((x1-x0-10)/m.width,(y1-y0-10)/m.height)
    m=m.resize((round(m.width*q),round(m.height*q)),Image.LANCZOS); o.paste(m,(x0+(x1-x0-m.width)//2,y0+(y1-y0-m.height)//2),m)
put((8,8,168,149),'butterfly'); put((177,14,327,146),'fish'); put((66,276,212,458),'flower'); save(o,'objects_set_v3')
# 6. GG2: вулкан в объявлении
b=Image.open(f'{M}/gg2/u4/book_game_ads_v2.webp').convert('RGB'); print('ads',b.size)
v=Image.open(f'{D}/66.webp').convert('RGBA').crop((1049,541,1516,992)); f=Image.new('RGB',v.size,'#bfe3f7'); f.paste(v,(0,0),v); q=v.height; f=f.crop((0,0,f.width,q))
x0,y0,x1,y1=49,412,339,703; S=(x1-x0,y1-y0); k=max(S[0]/f.width,S[1]/f.height); f=f.resize((round(f.width*k),round(f.height*k)),Image.LANCZOS); f=f.crop(((f.width-S[0])//2,0,(f.width-S[0])//2+S[0],S[1]))
mk=Image.new('L',S,0); ImageDraw.Draw(mk).rounded_rectangle((0,0,S[0]-1,S[1]-1),18,fill=255); b.paste(f,(x0,y0),mk); save(b,'book_game_ads_v3')
# 7. улица: ровное небо между рядами оставляем как есть
save(Image.open(f'{D}/67.webp').convert('RGB'),'book_street_v3')
# 8. мечты: две сверху, одна снизу по центру - на телефоне сцены крупнее
z=Image.open(f'{D}/69.webp').convert('RGB'); C=[z.crop((x,36,x+586,631)) for x in (41,707,1374)]; g=28
o=Image.new('RGB',(586*2+g,595*2+g),'white'); o.paste(C[0],(0,0)); o.paste(C[1],(586+g,0)); o.paste(C[2],((o.width-586)//2,595+g)); save(o,'dreams_v3'); print('dreams',o.size)
save(pole(op('cake7')),'t_girl_seven_v3')
# 9. зубы: красные стрелки, чтобы рядом с карточкой «рот» было видно, о чём речь
t=Image.open(f'{M}/gg1/u4/body_teeth_v2.webp').convert('RGBA'); t=obrez(t); w,h=t.size; k=round(h*.5)
o=Image.new('RGBA',(w+20,h+k+10),(0,0,0,0)); o.paste(t,(10,k),t); S=4; L=Image.new('RGBA',(o.width*S,o.height*S),(0,0,0,0)); d=ImageDraw.Draw(L)
def strela(x0,y0,x1,y1):
    import math
    a=math.atan2(y1-y0,x1-x0)
    for c,g in (('white',6),('#D9001B',0)):
        th=11+g; hd=30+g
        bx,by=x1-math.cos(a)*24,y1-math.sin(a)*24
        d.line([(x0*S-math.cos(a)*g*S/2,y0*S-math.sin(a)*g*S/2),(bx*S,by*S)],fill=c,width=th*S)
        p=[(x1+math.cos(a)*g*.8,y1+math.sin(a)*g*.8)]+[(bx-math.cos(a)*g*.4+math.cos(a+q)*hd*.62,by-math.sin(a)*g*.4+math.sin(a+q)*hd*.62) for q in (math.pi/2,-math.pi/2)]
        d.polygon([(X*S,Y*S) for X,Y in p],fill=c)
strela(w*.30,8,w*.40,k+h*.36); strela(w*.76,8,w*.66,k+h*.36)
o.alpha_composite(L.resize(o.size,Image.LANCZOS)); save(pole(o),'body_teeth_v3'); print('teeth',o.size)
