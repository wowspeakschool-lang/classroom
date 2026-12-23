"""Итог шага 2: для каждой картинки — вырезка по белому (bg), модель (ml) или оставить (просмотрено 24.12.2026)."""
import json,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw
O='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'
BADML=set(map(int,'1 5 12 13 14 17 18 21 23 38 39 48 51 55 63 68 73 81 98 106 108 117 118 120 122 124 127 128 129 130 131 135 136 137 138 139 141 142 143 144 145 146 147 148 149 150 151 152 159 161 165 169 178 210 212 220 223 224 225 229 232 234 237 247 251 264 265 266 267 275 281 285 293 294 296 298 299 300 301 303 305 306 307 308 309 310 311 312 314 316 319 321 322 324 325 326 328 329 336 340 342 344 346 350 351 353 356 358 366'.split()))
R=json.load(open('dirty.json')); D=[r for r in R if r[2]>=.02]; out=[]; keep=[]
for r in R:
    if r[2]<.02: out.append([r[0],r[1]])
for n,r in enumerate(D,1):
    if n not in BADML: out.append([r[0],'ml_'+r[1]])
    elif r[2]<.1: out.append([r[0],r[1]])
    else: keep.append(r[0])
def f(x):
    a=np.array(Image.open(O+x[1]).convert('RGBA')).astype(int); al=a[...,3]; return x[1],round(float(((al>2)&(al<60)&(a[...,:3].max(2)<12)).sum()/max(1,(al>200).sum())),3)
if __name__=='__main__':
    json.dump(out,open('final_bg.json','w')); print('меняем',len(out),'оставляем',len(keep),keep[:60])
    with ProcessPoolExecutor() as ex: S=sorted(ex.map(f,[x for x in out if x[1][:3]!='ml_'],chunksize=40),key=lambda x:-x[1])
    print([s for s in S if s[1]>.02][:8],sum(s[1]>.03 for s in S)); sh=Image.new('RGB',(12*160,8*160),(120,170,215))
    for i,s in enumerate(S[:96]): im=Image.open(O+s[0]).convert('RGBA').resize((158,158)); sh.paste(im,(i%12*160,i//12*160),im); ImageDraw.Draw(sh).text((i%12*160+2,i//12*160+2),str(i),fill='red')
    sh.save(O+'../z.jpg',quality=90); json.dump([s[0] for s in S[:96]],open('sh.json','w'))
