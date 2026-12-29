# -*- coding: utf-8 -*-
"""Превью карточек новых слов и комиксов GG3 (пункт 309). python3 prevyu.py <папка>"""
import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
from slova import S
from narezka import L,KOM,M
Z=sys.argv[1]; new={n for v in L.values() for n in v[2]}
F=lambda n,b='-Bold':ImageFont.truetype(f'/usr/share/fonts/truetype/dejavu/DejaVuSans{b}.ttf',n)
P=[]
for k,v in S.items():
    if k=='2.1': P+=[('u2/special_offer','special offer','акция, скидка','2.1'),('u2/price','price','цена','2.1')]
    if k=='8.3': P.append(('u8/ambition','ambition','мечта, цель в жизни','8.1'))
    for w,t in v:
        f=f"u{k[0]}/{w.replace(' ','_').replace('-','_')}"
        if f in new: P.append((f,w,t,k))
assert len(P)==len(new)==59,(len(P),len(new),new-{p[0] for p in P})
W,H=520,620
for i in range(0,59,12):
    q=P[i:i+12]; A=Image.new('RGB',(W*3,H*-(-len(q)//3)),'white'); d=ImageDraw.Draw(A)
    for j,(f,w,t,k) in enumerate(q):
        x,y=j%3*W,j//3*H; A.paste(Image.open(M+f+'_wb.webp').resize((W-10,W-10),3),(x+5,y+5)); d.rectangle([x+3,y+3,x+W-4,y+H-6],outline='#c8c8c8',width=2)
        d.ellipse([x+12,y+12,x+72,y+72],fill='#d8202a'); d.text((x+42,y+41),str(i+j+1),font=F(28),fill='white',anchor='mm')
        d.text((x+W/2,y+W+18),w,font=F(27),fill='#111',anchor='mm'); d.text((x+W/2,y+W+48),t,font=F(20,''),fill='#444',anchor='mm'); d.text((x+W/2,y+W+76),f'юнит {k[0]}, ДЗ {k[2]}',font=F(17,''),fill='#888',anchor='mm')
    A.save(f'{Z}/Карточки GG3 — лист {i//12+1}.png')
K=[('u1/komiks_mama','сын и мама'),('u2/komiks_magazin','в магазине одежды'),('u3/komiks_papa','сын и папа'),('u4/komiks_telefon','Сэм и подруга'),('u7/komiks_myach','Вики и Микки, футбол')]
A=Image.new('RGB',(1560,2460),'white'); d=ImageDraw.Draw(A)
for j,(f,t) in enumerate(K):
    x,y=j%2*780,j//2*820; A.paste(Image.open(M+f+'.webp').resize((770,770),3),(x+5,y+45)); d.text((x+30,y+34),f'{60+j}. Юнит {f[1]}, ДЗ 4: {t}',font=F(28),fill='#d8202a',anchor='ls' if 0 else 'lm')
A.save(f'{Z}/Комиксы GG3.png')
