from PIL import Image,ImageDraw,ImageFont
import pathlib,sys
M=pathlib.Path(__file__).resolve().parents[2]/'media'
P=[l.strip().split('|') for l in open(pathlib.Path(__file__).parent/'zameny_kartinok.txt') if l.strip()]
W,Hc=520,330; f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',19)
def vst(o,p,x,y,w,h):
    i=Image.open(M/p).convert('RGBA'); k=min(w/i.width,h/i.height); i=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS); o.paste(i,(x+(w-i.width)//2,y+(h-i.height)//2),i)
for n in range(0,len(P),9):
    L=P[n:n+9]; r=(len(L)+2)//3; o=Image.new('RGB',(W*3,r*2*Hc//1+r*60),'white'); d=ImageDraw.Draw(o)
    for j,(a,z,t) in enumerate(L):
        x=j%3*W; y=j//3*(2*Hc+60); d.text((x+12,y+8),f'{n+j+1}. {t}',font=f,fill='black'); vst(o,a,x+30,y+45,W-60,Hc-50); vst(o,z,x+30,y+45+Hc,W-60,Hc-40)
        d.text((x+12,y+40),'было',font=f,fill='#B82E5B'); d.text((x+12,y+35+Hc),'стало',font=f,fill='#2E9E4F'); d.rectangle((x+4,y+4,x+W-4,y+2*Hc+54),outline='#ccc')
    o.save(sys.argv[1]+f'/Картинки — было и стало {n//9+1}.png')
