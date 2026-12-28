"""Публикация 28.12.2026: 23 папки листов с Диска, без переделок → media/fixes + map28.json; предпросмотры пересобираются с пометкой."""
import json,glob,shutil,os
from PIL import Image,ImageDraw,ImageFont
SKIP={'s10m2':[75,76,78],'s10m3':[55,67],'s10m4':[36],'s10m8b':[30,31,54],'s11m1':[4,74],'s11m2':[84],'s11m4a':[9,38,78],'s11m4b':[61],'s11m5':[15],'s11m6':[23],'s11m8a':[36],'c1':[25]}
D='s10m2 s10m3 s10m4 s10m5a s10m5b s10m6a s10m6b s10m7 s10m8a s10m8b s10d s11m1 s11m2 s11m3 s11m4a s11m4b s11m5 s11m6 s11m7 s11m8a s11m8b td c1 c2'.split()
if __name__=='__main__':
    v=[]; redo=[]; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15); files=0
    for d in D:
        P=json.load(open(d+'/plan.json')); L=[glob.glob(f'{d}/out/{d}_{n:03d}_*')[0] for n in range(1,len(P['ids'])+1)]
        for n,(f,i,t) in enumerate(zip(L,P['ids'],P['terms']),1):
            if n in SKIP.get(d,[]): redo.append([d,n,t[0],t[1],i]); continue
            files+=1; v+=[[k,os.path.basename(f)] for k in i]
            for q in('/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/'): shutil.copy(f,q)
        for pg in range((len(L)+39)//40):
            ch=L[pg*40:pg*40+40]; S=Image.new('RGB',(8*246,(len(ch)+7)//8*284),(150,195,230)); R=ImageDraw.Draw(S)
            for i,p in enumerate(ch):
                x,y=i%8*246,i//8*284; im=Image.open(p).resize((242,242)); S.paste(im,(x,y),im); N=pg*40+i; b=N+1 in SKIP.get(d,[]); R.text((x+2,y+243),f'{N+1}. {P["terms"][N][0]}'[:28]+'\n'+P['terms'][N][1][:28],fill=(200,0,0) if b else 'black',font=F)
                if b: R.rectangle((x+1,y+1,x+241,y+240),outline=(220,0,0),width=4)
            S.save(f'{d}/preview_{pg+1}.jpg',quality=88)
    json.dump(v,open('map28.json','w')); json.dump(redo,open('redo28.json','w'),ensure_ascii=False,indent=0)
    print(files,len(v),len({a for a,_ in v}),len(redo)); [print(r) for r in redo]
