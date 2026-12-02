from PIL import Image, ImageDraw, ImageFilter, ImageFont
O='/home/user/classroom/media/mvu_46/obj/'
HOLE={'red':.25,'blue':.414,'green':.582,'yellow':.751}; HY=.71
GOLD=(255,205,60)
def base(): 
    c=Image.open(O+'chest_closed.webp').convert('RGBA')
    return c.resize((c.width*2,c.height*2),Image.LANCZOS)
def pos(c,k): return int(c.width*HOLE[k]), int(c.height*HY)
done=['red','blue']
def glow(c,x,y,r,col,blur):
    g=Image.new('RGBA',c.size,(0,0,0,0)); d=ImageDraw.Draw(g)
    d.ellipse([x-r,y-r*1.25,x+r,y+r*1.25],fill=col)
    return Image.alpha_composite(c,g.filter(ImageFilter.GaussianBlur(blur)))
# A — головка ключа торчит из скважины
a=base()
for k in done:
    x,y=pos(a,k); key=Image.open(O+f'key_{k}.webp').convert('RGBA').crop((28,28,190,253))  # кольцо-головка
    s=int(a.width*.105); key=key.resize((s,int(s*key.height/key.width)),Image.LANCZOS)
    a.alpha_composite(key,(x-key.width//2,y-key.height//2-int(s*.15)))
# B — скважина светится золотом изнутри + искорки
b=base()
for k in done:
    x,y=pos(b,k); b=glow(b,x,y,58,(255,225,110,200),22); b=glow(b,x,y,30,(255,245,170,255),6)
    d=ImageDraw.Draw(b)
    for dx,dy,r in [(-40,-58,7),(44,-50,5),(40,40,6)]:
        d.polygon([(x+dx,y+dy-r*2),(x+dx+r*.5,y+dy-r*.5),(x+dx+r*2,y+dy),(x+dx+r*.5,y+dy+r*.5),(x+dx,y+dy+r*2),(x+dx-r*.5,y+dy+r*.5),(x+dx-r*2,y+dy),(x+dx-r*.5,y+dy-r*.5)],fill=(255,250,200))
# C — золотой ободок + зелёная галочка
cc=base()
for k in done:
    x,y=pos(cc,k); d=ImageDraw.Draw(cc)
    w,h=int(cc.width*.075),int(cc.height*.13)
    d.rounded_rectangle([x-w-2,y-h-14,x+w+2,y+h-22],radius=w,outline=GOLD,width=8)
    r=26; bx,by=x+w-2,y-h-10
    d.ellipse([bx-r,by-r,bx+r,by+r],fill=(60,190,100),outline='white',width=5)
    d.line([(bx-12,by),(bx-3,by+10),(bx+13,by-10)],fill='white',width=7)
def lab(im,t):
    W=im.width; out=Image.new('RGB',(W,im.height+70),'white'); out.paste(Image.alpha_composite(Image.new('RGBA',im.size,(250,240,220,255)),im).convert('RGB'),(0,70))
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',34); ImageDraw.Draw(out).text((20,16),t,fill='black',font=f); return out
ims=[lab(a,'А — ключ остаётся в скважине'),lab(b,'Б — скважина светится'),lab(cc,'В — рамка и галочка')]
W=sum(i.width for i in ims)+40; sheet=Image.new('RGB',(W,ims[0].height+20),'white'); x=10
for i in ims: sheet.paste(i,(x,10)); x+=i.width+10
sheet.save('skvazhiny.png'); print(sheet.size)
