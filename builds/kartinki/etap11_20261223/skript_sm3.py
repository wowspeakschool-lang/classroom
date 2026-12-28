"""Этап 11, SM3: картинки, которые чинятся без генерации. python3 skript_sm3.py -> media/sm3/…_v2.webp + e11b/zamena_sm3.json"""
import cv2
import obshee_sm as o
from obshee_sm import *
o.KURS='sm3'
def pesnya():
    """#162: в первом пропуске напечатан ответ"""
    p='sm3/u4/song_lost_in_town.webp'; a=np.asarray(src(p).convert('RGB')).copy(); b=a.astype(np.float32)
    for y in range(37,63):                                  # фон под словом: тянем строки над и под ним вдоль косой полосы фона
        t=(y-36)/27
        for x in range(98,189): u=round(x+.29*(y-35)); v=round(x-.29*(63-y)); b[y,x]=a[33:36,u].mean(0)*(1-t)+a[62:64,v].mean(0)*t
    c=a[54:63,192:214].astype(np.float32); prof=np.median(c,1)-np.median(a[52:54,192:214].astype(np.float32),(0,1))     # профиль черты из уцелевшей части
    for x in range(98,189): bg=b[54:63,x].copy(); b[54:63,x]=np.where(np.abs(prof).max(1)[:,None]>8,bg+prof,b[54:63,x])
    save(Image.fromarray(b.clip(0,255).astype(np.uint8)),'sm3/u4/song_lost_in_town_v2.webp',p,162,'all','стёрт напечатанный ответ Opposite, черта оставлена')
def kosmonavt():
    p='sm3/u3/scene_astronaut_day.webp'; im=src(p).convert('RGB'); d=ImageDraw.Draw(im); d.rectangle((269,38,548,294),fill='white'); d.rectangle((300,38,548,304),fill='white')
    save(im,'sm3/u3/scene_astronaut_day_v2.webp',p,120,'all','стёрты пустая чёрная рамка и линия к ней; размер кадра и точки прежние')
def dnevnik():
    p='sm3/u9/example_holiday_diary.webp'; im=src(p).convert('RGB'); d=ImageDraw.Draw(im); d.rectangle((0,28,150,43),fill='white'); d.rectangle((0,297,8,306),fill='white'); d.rectangle((890,297,900,306),fill='white')
    # клейкую ленту первой карточки (начинается с y=45) не задеваем
    save(im,'sm3/u9/example_holiday_diary_v2.webp',p,318,'all','стёрты обрывки над первой карточкой и точки внизу')
def myach():
    p='sm3/u4/prep_ball_above_table.webp'; a=np.asarray(src(p).convert('RGB')).astype(np.float32); n=44; r=a[0:3].mean(0); L,R=r[100:135].mean(0),r[262:297].mean(0)
    for x in range(135,263): t=(x-135)/127; r[x]=L*(1-t)+R*t
    r=cv2.GaussianBlur(r[None],(0,0),6)[0]; top=np.repeat(r[None],n,0); save(Image.fromarray(np.vstack([top,a]).clip(0,255).astype(np.uint8)),'sm3/u4/prep_ball_above_table_v2.webp',p,170,'all','над мячом дописан фон, мяч больше не упирается в край')
# слева, сверху, справа, снизу
OB={('u4','town_market',146):(1,0,9,0),('u4','town_supermarket',147):(11,0,4,1),('u4','town_bus_station',148):(3,0,9,3),('u4','town_car_park',150):(11,0,5,2),('u4','town_library',145):(5,0,2,0),
 ('u4','prep_cat_under_sofa',155):(4,0,3,2),('u4','prep_cat_dog_opposite',156):(3,0,2,3),('u4','prep_monkey_behind_tree',160):(6,2,5,1),('u4','town_map',144):(0,0,2,0),('u4','arrow_left',153):(2,2,2,2),('u4','arrow_right',154):(2,2,2,2),
 ('u8','wonder_victoria_falls',289):(4,11,4,4),('u8','wonder_reef',288):(2,2,3,4),('u8','wonder_rio',290):(2,2,4,3),('u3','table_family_chores',126):(0,0,2,0),('u7','story_tom_pic2',259):(4,28,4,2)}
def obrezka():
    for (u,f,n),(l,t,r,b) in OB.items():
        p=f'sm3/{u}/{f}.webp'; im=src(p).convert('RGB'); im=im.crop((l,t,im.width-r,im.height-b))
        save(im,f'sm3/{u}/{f}_v2.webp',p,n,'all','срезана тень корешка и пустота сверху' if n==259 else 'срезаны полосы по краям')
if __name__=='__main__':
    pesnya(); kosmonavt(); dnevnik(); myach(); obrezka(); finish()
