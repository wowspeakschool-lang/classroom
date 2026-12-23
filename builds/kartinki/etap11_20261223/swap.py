import json,hashlib,os,urllib.request
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; M='@site/media/'
W1=M+'wow-dragon-1/'; W2=M+'wow-dragon-2/'; s1=M+'sm1/'; s2=M+'sm2/'; s3=M+'sm3/'; g1=M+'gg1/'
# курс, юнит(None=любой), ДЗ, блоки(None=все), было, станет
SW=[('wow-dragon-1','49',[2],W1+'legacy/4c9e44677f69.webp',W1+'legacy/0149c0282760.webp'),
('wow-dragon-1','77',[6],W1+'legacy/088bb20318d1.webp',W1+'legacy/03073aaae67a.webp'),
('wow-dragon-1','77',[9],W1+'legacy/7c2ca990d569.webp',W1+'new/snail_slow.webp'),
('wow-dragon-1','78',[3],W1+'new/napkin.webp',W1+'legacy/819ec5f1287f.webp'),
('wow-dragon-1','78',None,W1+'legacy/e893a6b7b83a.webp',W1+'legacy/30cdae6b1a86.webp'),
('wow-dragon-1','72',[2],W1+'new/hot.webp',W1+'legacy/92050366bc2c.webp'),
('wow-dragon-1','72',[2],W1+'new/cold.webp',W1+'legacy/03073aaae67a.webp'),
('wow-dragon-1','40',[4],W1+'legacy/1f4a27ab578c.webp',W1+'legacy/bc59dc9e655b.webp'),
('wow-dragon-1','40',[4],W1+'legacy/01d4af576b7f.webp',W1+'legacy/5bffc6112af0.webp'),
('wow-dragon-2','36',[2,4],W2+'legacy/7764a4641be5.webp',W2+'legacy/b4867b54bd19.webp'),
('wow-dragon-2','49',None,W2+'legacy/10b25e3d0a32.webp',W2+'new/toothpicks.webp'),
('wow-dragon-2','51',None,W2+'legacy/10b25e3d0a32.webp',W2+'new/toothpicks.webp'),
('wow-dragon-2','8',None,W2+'legacy/e893a6b7b83a.webp',W2+'legacy/30cdae6b1a86.webp'),
('wow-dragon-2','67',[4],W2+'legacy/c7fa6f00b265.webp',W2+'legacy/2942926f93f8.webp'),
('wow-dragon-2',None,None,W2+'legacy/5042ef644b95.webp',W2+'legacy/0cb5c27edb3c.webp'),
('gg1','3:4',[7],g1+'u3/kids_at_door.webp',g1+'u3/scene_guests_door.webp'),
('gg1','8:5',None,g1+'u8/life_have_friends.webp',g1+'u6/da_hang_out_with_friends.webp'),
('gg1','8:7',None,g1+'u8/life_have_friends.webp',g1+'u6/da_hang_out_with_friends.webp'),
('gg1','4:1',[10],g1+'u4/kid_long_black.webp',g1+'u4/hair_straight.webp'),
('sm1','0:3',[8],s1+'old/color_blue.webp',s1+'u1/school_bag.webp'),
('sm1','4:7',[2],s1+'legacy/c37c042b7522.webp',s3+'u2/food_peas.webp'),
('sm1','4:6',[1],s1+'legacy/887a768d628a.webp',s1+'legacy/19057ea62e4f.webp'),
('sm1','8:5',None,s1+'u8/forum_alice.webp',s1+'u2/girl_fiona.webp'),
('sm1','8:5',None,s1+'u8/forum_harry.webp',s1+'legacy/df0ea8b0d65c.webp'),
('sm1','8:5',None,s1+'u8/forum_sally.webp',s1+'u2/girl_lisa.webp'),
('sm1','8:5',None,s1+'u8/forum_dog_photo.webp',s1+'u8/t_dog_football.webp'),
('sm1','1:6',[7],'@uploads/1792774661239_watch_tv.jpg',s1+'u5/act_watch_tv.webp'),
('sm2','7:2',[7],s2+'u7/t_boat.webp',s2+'u7/p_sailboat.webp'),
('sm2','6:2',[7],s2+'u6/th_angry.webp',s2+'u6/e_angry.webp'),
('sm2','9:2',[7],s2+'u9/k_swim.webp',s2+'u9/y_swim.webp'),
('sm2','7:7',[10],s2+'u7/d_boat.webp',s2+'u7/p_sailboat.webp'),
('sm2','8:3',[9],s2+'u8/ex_tennis_photo.webp',s2+'u8/s_tennis.webp'),
('holidays',None,None,M+'splat/7-9a/hw/n_soap.webp',M+'splat/7-9a/hw/wash.webp')]
def loc(u):
    p='img/'+hashlib.md5(u.encode()).hexdigest()[:12]+'.'+u.rsplit('.',1)[1].lower()
    if not os.path.exists(p): open(p,'wb').write(urllib.request.urlopen(S+u[1:],timeout=40).read()); print('dl',u)
    return p
R=json.load(open('dz.json'))
def hit(s,r): 
    if r[10]!=s[0]: return False
    if s[1]:
        a=s[1].split(':'); 
        if r[2]!='Homework '+a[-1] or (len(a)>1 and r[0]!=int(a[0])): return False
    return (s[2] is None or r[5] in s[2]) and s[3] in json.dumps(r[8],ensure_ascii=False)
if __name__=='__main__':
    list(ThreadPoolExecutor(8).map(loc,{x for s in SW for x in s[3:5]}))
    o=[]
    for k,s in enumerate(SW):
        h=[r for r in R if hit(s,r)]; print(k,s[0],s[1],s[3][-28:],'->',s[4][-28:],[(r[0],r[2][9:],r[5],r[6]) for r in h],'NET' if not h else '')
    for part in range(2):
        L=SW[part*18:part*18+18]; c=Image.new('RGB',(6*260,6*290//2+10),'white'); c=Image.new('RGB',(6*300,3*200),'#eaf3ff'); d=ImageDraw.Draw(c)
        for k,s in enumerate(L):
            X,Y=k%6*300,k//6*200; d.text((X+4,Y+2),f'{part*18+k} {s[0]} {s[1]}',fill='red')
            for j in (0,1):
                i=Image.open(loc(s[3+j])).convert('RGBA'); i.thumbnail((142,175)); c.paste(i,(X+4+j*148,Y+18),i)
            d.rectangle((X,Y,X+299,Y+199),outline='#999')
        c.save(f'v/swap{part}.png')
