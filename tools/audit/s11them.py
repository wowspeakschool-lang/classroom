"""Этап 11: тематические колоды целиком, 98 плиток на лист (14×7), колоды подряд."""
import json,re,hashlib,os,subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
R='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/tool-results/mcp-Supabase-execute_sql-pkovqublfqiv.txt'
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'
s=json.load(open(R))['result']; r=json.loads(re.search(r'\[\{"json_agg":(.*)\}\]\s*</untrusted',s,re.S).group(1)); json.dump(r,open('s11t_rows.json','w'),ensure_ascii=False)
print(len(r),'без картинки',[(x[2],x[3]) for x in r if not x[4]]); r=[x for x in r if x[4]]
print('колод',len({x[1] for x in r}),'фото',[x[2] for x in r if re.search('/(spotlight9|spotlight9g|spotlight10g|spotlight11g)/',x[4])])
import collections
d=collections.defaultdict(list); [d[x[1],x[4]].append(x[2]) for x in r]; print('одна картинка дважды в колоде',[(k[0][-30:],v) for k,v in d.items() if len(v)>1])
def p(u):
    q=C+(u if u.startswith('data') else 'u_'+hashlib.md5(u.encode()).hexdigest()[:14])
    if not os.path.exists(q) and not u.startswith('data'): subprocess.run(['curl','-sf','-o',q,u])
    return q
with ThreadPoolExecutor(12) as e: P=list(e.map(p,[x[4] for x in r]))
miss=[(x[0],x[2],x[4]) for x,q in zip(r,P) if not os.path.exists(q)]; print('нет файла',miss)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11); T=140;c=14;n=98; sm=[]
for g in range(0,len(r),n):
    S=Image.new('RGB',(c*T,7*(T+26)),'white'); D=ImageDraw.Draw(S); last=''
    for k,(x,q) in enumerate(zip(r[g:g+n],P[g:g+n])):
        X,Y=k%c*T,k//c*(T+26); col=(215,225,240) if sorted({y[1] for y in r}).index(x[1])%2 else (240,228,212)
        S.paste(col,(X,Y,X+T-3,Y+T-3))
        try:
            im=Image.open(q).convert('RGBA'); 
            if min(im.size)<330: sm.append((g+k+1,x[2],im.size))
            im.thumbnail((T-4,T-4)); S.paste(im,(X+(T-im.width)//2-2,Y+(T-im.height)//2-2),im)
        except Exception: D.text((X,Y+60),'НЕТ',fill='red',font=F)
        D.text((X,Y+T-3),f'{g+k+1} {x[2]}'[:22],fill='black',font=F); D.text((X,Y+T+9),x[3][:21],fill=(95,95,95),font=F)
    S.save(f's11t_{g//n+1}.jpg',quality=84)
print('мелкие',len(sm),sm[:200])
