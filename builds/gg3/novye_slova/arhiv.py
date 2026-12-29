import zipfile,sys
from PIL import Image,ImageDraw
Z='/tmp/claude-0/s/505581203606/scratchpad/gg3img/'; M='/home/user/classroom/media/gg3/'
def kv(im,k=620,p=.08):
    im=im.convert('RGBA'); s=k*(1-2*p); r=min(s/im.width,s/im.height); im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS)
    S=Image.new('RGB',(k,k),'white'); S.paste(im,((k-im.width)//2,(k-im.height)//2),im); return S
f=['u1/chore_cook_lunch','u1/chore_wash_the_dishes','u3/get_bored_wb','u1/chore_iron_my_tshirt','u3/go_to_the_beach_v2','u8/learn_to_drive_v2']
S=Image.new('RGB',(1860,1240),'white')
for i,x in enumerate(f): S.paste(kv(Image.open(M+x+'.webp')),(i%3*620,i//3*620))
S.save(Z+'OBR.png')
with zipfile.ZipFile(Z+'Go_Getter_3_новые_слова.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('ПРОМПТ.txt',('\ufeff'+open('PROMPT.txt',encoding='utf8').read()).replace('\n','\r\n').encode()); z.write(Z+'OBR.png','ОБРАЗЕЦ_СТИЛЯ.png')
def st(d,x1,y1,x2,y2,w=16):
    import math
    a=math.atan2(y2-y1,x2-x1); L=w*2.8
    def P(ww,LL,e):
        bx,by=x2-LL*math.cos(a),y2-LL*math.sin(a); n=(-math.sin(a),math.cos(a))
        return [(x1+n[0]*ww/2-e*math.cos(a),y1+n[1]*ww/2-e*math.sin(a)),(bx+n[0]*ww/2,by+n[1]*ww/2),(bx+n[0]*ww*1.4,by+n[1]*ww*1.4),(x2+e*1.6*math.cos(a),y2+e*1.6*math.sin(a)),(bx-n[0]*ww*1.4,by-n[1]*ww*1.4),(bx-n[0]*ww/2,by-n[1]*ww/2),(x1-n[0]*ww/2-e*math.cos(a),y1-n[1]*ww/2-e*math.sin(a))]
    d.polygon(P(w+10,L,6),fill='white'); d.polygon(P(w,L,0),fill=(214,32,39))
b=kv(Image.open(M+'u7/block_of_flats_wb_v2.webp'),700); b.save(Z+'dom.png'); print(b.size)
