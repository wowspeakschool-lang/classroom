# SM1 Unit 3 ДЗ 3 блок 6: к картинке животного добавляем значок 👍 / 👎,
# чтобы фразу I like / I don't like можно было сопоставить с картинкой.
from PIL import Image
R='media/'
up=Image.open(R+'shared/yes_thumb_up.webp').convert('RGBA')
dn=Image.open(R+'shared/no_thumb_down.webp').convert('RGBA')
def clear_white(im):
    # белый фон вокруг круглого значка делаем прозрачным, иначе он закрывает животное
    px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=px[x,y]
            if r>235 and g>235 and b>235: px[x,y]=(r,g,b,0)
    return im
up=clear_white(up); dn=clear_white(dn)
items=[('sm1/legacy/00ed73c3cfde.webp',dn,'like_frog_no'),('sm1/u3/animal_dog.webp',up,'like_dog_yes'),
       ('sm1/u3/animal_cat.webp',up,'like_cat_yes'),('sm1/u3/animal_spider.webp',dn,'like_spider_no')]
for src,icon,name in items:
    a=Image.open(R+src).convert('RGB')
    S=600; c=Image.new('RGB',(S,S),'white')
    a.thumbnail((int(S*0.74),int(S*0.74))); c.paste(a,((S-a.width)//2-50,(S-a.height)//2-30))
    ic=icon.copy(); ic.thumbnail((170,170))
    c.paste(ic,(S-ic.width-14,S-ic.height-14),ic)
    c.save(R+'sm1/u3/'+name+'.webp','WEBP',quality=88)
    print(name, c.size)
