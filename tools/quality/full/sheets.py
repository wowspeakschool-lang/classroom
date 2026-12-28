"""Листы для полного просмотра: каждая картинка с английским словом и русским переводом (все разные значения, для которых она стоит).
python3 sheets.py с по → scratchpad/v<NNN>.jpg, 13×9; list.json: [[файл, [[id,слово,перевод,путь],…]],…]"""
import json,sys,collections,os,re
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont
M='/home/user/gp/trainer/media/'; D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'
if not os.path.exists('list.json'):
    s=json.load(open('/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/tool-results/mcp-Supabase-execute_sql-qzzxbhjfsxsp.txt'))['result']; a=s.index('[{"json_agg'); R=json.loads(s[a:s.rindex(']')+1])[0]['json_agg']
    G=collections.OrderedDict(); [G.setdefault(r[4],[]).append([r[0],r[2],r[3],r[1]]) for r in R]; json.dump(list(G.items()),open('list.json','w'),ensure_ascii=False)
L=json.load(open('list.json')); c,rw,T=13,9,150; per=c*rw; H=T+40
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',11); G_=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
def fit(d,t,f,w):
    while d.textlength(t,font=f)>w: t=t[:-1]
    return t
def page(p):
    S=Image.new('RGB',(c*T,rw*H),'white'); d=ImageDraw.Draw(S)
    for i,(f,ws) in enumerate(L[p*per:p*per+per]):
        x,y=i%c*T,i//c*H; im=Image.open(M+f).convert('RGBA').resize((T-6,T-6),Image.LANCZOS); S.paste(im,(x+2,y),im); d.rectangle((x,y,x+T-1,y+H-2),outline=(215,215,215))
        en=list(dict.fromkeys(w[1] for w in ws)); ru=list(dict.fromkeys(w[2].strip().lower() for w in ws)); t='; '.join(ru)
        d.text((x+3,y+T-6),fit(d,f'{p*per+i+1} '+'/'.join(en),F,T-5),fill='black',font=F)
        a=fit(d,t,G_,T-5); d.text((x+3,y+T+7),a,fill=(170,30,30),font=G_); d.text((x+3,y+T+20),fit(d,t[len(a):],G_,T-5),fill=(170,30,30),font=G_)
    S.save(D+f'v{p+1:03d}.jpg',quality=80); return p
if __name__=='__main__':
    n=-(-len(L)//per); a,b=(int(x) for x in sys.argv[1:3]); print(len(L),'картинок',n,'листов',sum(len(w) for _,w in L))
    with ProcessPoolExecutor(4) as ex: list(ex.map(page,range(a-1,min(b,n))))
