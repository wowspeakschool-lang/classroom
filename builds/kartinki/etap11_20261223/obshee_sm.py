"""Общее для skript_sm2 / skript_sm3 / skript_holidays: чтение оригинала, запись новой картинки, карта замен."""
import json,os,sys,hashlib,urllib.request
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
ROOT=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..'); MED=ROOT+'/media/'
SC=os.environ.get('E11','/tmp/claude-0/s/329328240487/scratchpad'); E11=SC+'/e11/'; OUT=SC+'/e11b/'
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/'
FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
font=lambda s,p=FB:ImageFont.truetype(p,s)
def src(p):
    """оригинал: из хранилища (то, что видит ученик), запасной вариант - media/"""
    f=E11+'img/'+hashlib.md5(('@site/media/'+p).encode()).hexdigest()[:12]+'.webp'
    if not os.path.exists(f): f=MED+p
    if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(S+p,timeout=40).read())
    return Image.open(f)
Z=[]
def save(im,new,old,n,gde,chto):
    os.makedirs(os.path.dirname(MED+new),exist_ok=True); im.save(MED+new,quality=90,method=6)
    Z.append(dict(kurs=KURS,n=n,old='@site/media/'+old,new='@site/media/'+new,gde=gde,chto=chto)); print(n,new,im.size,im.mode)
def zamena(new,old,n,gde,chto): Z.append(dict(kurs=KURS,n=n,old='@site/media/'+old,new='@site/media/'+new,gde=gde,chto=chto))
def finish(): json.dump(Z,open(OUT+f'zamena_{KURS}.json','w'),ensure_ascii=False,indent=1); print(len(Z),'замен')
KURS=''
def sloy(im,box,fn,ss=4):
    """fn(draw,ss,W,H) рисует на прозрачном слое размером box*ss; слой уменьшается и кладётся на im"""
    x0,y0,x1,y1=box; L=Image.new('RGBA',((x1-x0)*ss,(y1-y0)*ss),(0,0,0,0)); fn(ImageDraw.Draw(L),ss,L); L=L.resize((x1-x0,y1-y0),Image.LANCZOS)
    im.paste(L,(x0,y0),L); return im
def pole(im,k=.08):
    """поле k по кругу, чтобы картинка не упиралась в край; фон - прозрачный или белый"""
    m=round(max(im.size)*k); c=Image.new(im.mode,(im.width+2*m,im.height+2*m),(0,0,0,0) if im.mode=='RGBA' else 'white'); c.paste(im,(m,m)); return c
