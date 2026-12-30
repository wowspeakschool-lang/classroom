# Картинки к фразам из готовых предметов (замечание 11): на картинке всё, что во фразе.
from PIL import Image
M='/home/user/classroom/media/reading10/'
def L(p):
    a=Image.open(M+p+'.webp').convert('RGBA'); return a.crop(a.getchannel('A').getbbox())
def H(p,h):
    a=L(p); return a.resize((round(a.width*h/a.height),h),Image.LANCZOS)
def mk(name,size,items):
    c=Image.new('RGBA',size,(0,0,0,0))
    for im,x,y in items: c.alpha_composite(im,(x,y))
    b=c.getchannel('A').getbbox(); c=c.crop(b); p=round(max(c.size)*.04); o=Image.new('RGBA',(c.width+2*p,c.height+2*p),(0,0,0,0)); o.alpha_composite(c,(p,p)); o.save(M+f'frazy/{name}.webp',quality=90); print(name,o.size)
m=H('geroi/man_walk',620); d=H('u3t/dog',300); mk('man_dog',(1100,640),[(d,0,330),(m,d.width+20,10)])
h=H('geroi/man_run',520); b=H('obj/bus',470); mk('run_bus',(1700,560),[(h,0,30),(b,h.width+30,70)])
k=H('obj/cake',420); q=H('obj/cube',380); mk('cake_cube',(1200,460),[(k,0,10),(q,k.width+50,50)])
bed=H('obj/bed',460); bag=H('obj/bag',170); mk('bag_bed',(1100,520),[(bed,0,40),(bag,round(bed.width*.28),70)])
hen=H('obj/hen',560); hat=H('obj/hat',150); mk('hen_hat',(900,760),[(hen,100,150),(hat,0,0)])
bk=Image.open(M+'sceny/u9_msg.webp').convert('RGBA'); s=H('obj/sheep',round(bk.height*.34)); bk.alpha_composite(s,(round(bk.width*.06),round(bk.height*.62))); bk.convert('RGB').save(M+'frazy/sheep_park.webp',quality=86)
