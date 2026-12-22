"""Рисовалка v3: стиль готовых картинок тренажёра — жирный контур, матовая краска, пухлые лица, волосы острыми прядями.
Берёт геометрию из kit2, заменяет фильтры, голову, волосы, руки."""
from kit2 import *
import kit2
INK='#2b1509'
def _v(i,s,o,dx=9,op=.42): return f'''<filter id="v{i}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="{s}" result="b"/><feOffset in="b" dx="{-dx}" dy="{-dx}" result="b1"/><feComposite in="SourceAlpha" in2="b1" operator="out" result="sh"/><feFlood flood-color="#6b1f2e" flood-opacity="{op}"/><feComposite in2="sh" operator="in" result="sh1"/>
<feOffset in="b" dx="{dx*.8}" dy="{dx*.8}" result="b2"/><feComposite in="SourceAlpha" in2="b2" operator="out" result="hl"/><feFlood flood-color="#fff2c8" flood-opacity=".30"/><feComposite in2="hl" operator="in" result="hl1"/>
<feMerge result="c"><feMergeNode in="SourceGraphic"/><feMergeNode in="hl1"/><feMergeNode in="sh1"/></feMerge>
<feMorphology in="SourceAlpha" operator="dilate" radius="{o}" result="m"/><feGaussianBlur in="m" stdDeviation="1.1" result="m1"/><feComponentTransfer in="m1" result="oc"><feFuncA type="linear" slope="4" intercept="-1.4"/></feComponentTransfer><feFlood flood-color="{INK}"/><feComposite in2="oc" operator="in" result="ink"/><feMerge><feMergeNode in="ink"/><feMergeNode in="c"/></feMerge></filter>'''
DEFS='<defs><filter id="b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>'+_v(1,13,4,11)+_v(2,5,3.2,5,.36)+_v(3,9,3.8,9,.34)+'''<filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b9" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="paper" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".016" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".22 .75" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .28  0 0 0 0 .12  0 0 0 0 .08  1 0 0 0 -.50" result="g"/><feComposite in="g" in2="d" operator="in" result="gg"/>
<feTurbulence type="fractalNoise" baseFrequency=".16 .6" numOctaves="3" seed="21"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .96  0 0 0 0 .8  1 0 0 0 -.52" result="w"/><feComposite in="w" in2="d" operator="in" result="ww"/><feMerge><feMergeNode in="d"/><feMergeNode in="gg"/><feMergeNode in="ww"/></feMerge><feColorMatrix type="saturate" values="1.22"/><feComponentTransfer><feFuncR type="gamma" exponent=".9"/><feFuncG type="gamma" exponent=".9"/><feFuncB type="gamma" exponent=".92"/></feComponentTransfer></filter></defs>'''
def FG(d,c,k1=1.06,k2=.95): return kit2.FG(d,c,k1,k2)
def cloth(d,c,inner='',arms='',folds=()): return vol(F(d,c)+clip(d,inner+''.join(br(p,w,shade(c,.45),.6) for p,w in folds))+arms,1)
def sleeve(pts,ws,c,over=None,start=.36,inner='',crease=True):
    """Рукав того же цвета, что туловище: у плеча линии нет, она начинается от подмышки."""
    if start<.36 and over: start=.36
    d=tp(pts,ws); cc,t,l,r,w=sides(pts,ws); n=len(cc); a=int(n*start); s=F(d,c)
    low=l if l[a:,1].mean()>r[a:,1].mean() else r
    mid=[tuple(p*.62+q*.38) for p,q in zip(low[a::4],cc[a::4])]
    if len(mid)>2: s+=clip(d,inner+F(tp(mid,[2]+[9]*3+[7]),'#6b1f2e',f'opacity=".26" {B4}'))
    side=1 if pts[0][0]>300 else -1
    for e in (l,r):
        z=a
        if start>=.36:   # пока край рукава лежит на туловище, линии нет
            z=next((i for i in range(n) if (e[i][0]-pts[0][0])*side>-4 and i>=a*.7),a); z=max(z,a)
        s+=br([tuple(p) for p in e[z::5]]+[tuple(e[-1])],3.7)
    if crease:
        m=int(n*.52)
        for k,q in ((-6,.55),(0,.8),(6,.5)):
            i=max(0,min(n-1,m+k)); s+=br([tuple(low[i]*.96+cc[i]*.04),tuple(low[i]*(1-q*.5)+cc[i]*q*.5+t[i]*3),tuple(low[i]*(1-q)+cc[i]*q-t[i]*2)],2.2,shade(c,.42),.7)
    return s
PO={'open':([[(-12,-24),(-20,-42),(-25,-55)],[(-4,-28),(-8,-50),(-10,-65)],[(5,-28),(7,-49),(9,-63)],[(13,-24),(19,-40),(24,-51)]],[(11,-6),(27,-16),(37,-28)]),
 'relax':([[(-12,-22),(-15,-38),(-13,-49)],[(-4,-26),(-6,-46),(-3,-57)],[(5,-26),(4,-44),(7,-55)],[(13,-22),(13,-36),(15,-45)]],[(11,-6),(24,-15),(26,-28)]),
 'curl':([[(-13,-20),(-17,-33),(-11,-40)],[(-4,-24),(-7,-38),(0,-46)],[(5,-24),(3,-38),(10,-45)],[(13,-20),(13,-32),(19,-38)]],[(11,-6),(23,-13),(26,-24)]),
 'pinch':([[(-12,-20),(-20,-33),(-12,-43)],[(-3,-24),(-8,-40),(4,-50)],[(6,-24),(4,-40),(14,-49)],[(12,-20),(14,-35),(24,-43)]],[(11,-6),(27,-14),(31,-34)])}
def hand(x,y,rot,sk,pose='relax',sc=1,fl=1,nails=False):
    ln=shade(sk,.42); st=f'stroke="{ln}" stroke-width="2.4"'
    if pose=='fist':
        s=F(tp([(0,8),(0,-10),(1,-22)],[15,23,22]),sk)
        for i,a in enumerate((-16,-5,6,16)): s+=F(tp([(a,-34+abs(i-1.3)*2),(a+1,-12)],[8,6.5]),sk,st)
        s+=F(tp([(20,-2),(9,-9),(-6,-8)],[8.5,8,7]),sk,st)+E(18,4,8,8,sk)
    else:
        fs,th=PO[pose]
        s=''.join(F(tp(p,[8.8,8.6,7]),sk,st) for p in fs)+F(tp([(0,8),(0,-8),(0,-20)],[14.5,20.5,19.5]),sk)+F(tp(th,[10,8.8,7]),sk,st)+E(8,-7,11,11,sk)+E(0,-8,14,11,sk)
    return vol(G(s,x,y,rot,sc,fl),2)
def cuff(pts,ws,c,k=.88,ln=13):
    cc,t,l,r,w=sides(pts,ws); e,d,h=cc[-1],t[-1],w[-1]*1.06; nn=np.array([-d[1],d[0]]); q=lambda u,v: tuple(e+nn*u*h+d*v)
    A=[q(-1,-8),q(-.5,-5),q(0,-4),q(.5,-5),q(1,-8)]; B=[q(.98,6),q(.5,9),q(0,10.5),q(-.5,9),q(-.98,6)]
    return vol(F(D([tuple(p) for p in cr(A,16)]+[tuple(p) for p in cr(B,16)]),shade(c,k),f'stroke="{shade(c,k)}" stroke-width="4" stroke-linejoin="round"')+''.join(br([q(u,-4),q(u,8)],1.4,shade(c,.42),.7) for u in (-.6,-.2,.2,.6)),2)
def ah(pts,ws,c,sk,pose,over=None,add=0,fl=1,sc=1,start=.36,inner='',gap=5,cf=.88):
    cc,t,_,_,_=sides(pts,ws); e,d=cc[-1],t[-1]; rot=math.degrees(math.atan2(d[0],-d[1]))
    return sleeve(pts,ws,c,over,start,inner), hand(e[0]+d[0]*gap,e[1]+d[1]*gap,rot+add,sk,pose,sc,fl)+cuff(pts,ws,c,cf)
# ---------- голова ----------
def face_d(t):
    c=t*16; a=t*7
    return f'M-90,-16 C-96,-104 96,-104 90,-16 C{94+a},{6} {101+a},{26} {97+a},{46} C{92+a},{74} {54+c},{98} {c},{98} C{-54+c},{98} {-92+a},{74} {-97+a},{46} C{-101+a},{26} {-94+a},{6} -90,-16Z'
def eye(x,y,kind,look,iris,sx,sk,side,ld=0,girl=True):
    o=side; g=''
    def lash(p,w=5.2):
        e=p[0] if o<0 else p[-1]; m=p[1] if o<0 else p[-2]
        return br(p,w,a=.35)+((br([e,(e[0]+o*9,e[1]-7)],3,a=.35)+br([((e[0]*2+m[0])/3,(e[1]*2+m[1])/3),(e[0]+o*4,e[1]-11)],2.6,a=.3)) if girl else '')
    if kind=='closed': return G(br([(-21,1),(-9,9),(6,10),(21,1)],4.6,a=.35)+((br([(o*20,2),(o*28,7)],2.8,a=.3)+br([(o*13,8),(o*19,15)],2.8,a=.3)) if girl else ''),x,y+4,0,1,sx)
    if kind=='happy': return G(br([(-21,9),(-10,-8),(9,-9),(21,8)],5.4,a=.35)+(br([(o*20,7),(o*28,2)],2.8,a=.3) if girl else ''),x,y,0,1,sx)
    rx,ry,ir={'wide':(24,29,10),'open':(20,24,14.5),'half':(20,21,13.5),'down':(20,20,13)}[kind]; dx,dy=look
    d=f'M{-rx},{3} C{-rx},{-ry*1.25} {rx},{-ry*1.25} {rx},{3} C{rx},{ry*1.2} {-rx},{ry*1.2} {-rx},{3}Z'
    q=F(d,'#fffdf8')+E(dx,dy+1,ir,ir+2.5,shade(iris,.5))+E(dx,dy+3,ir*.75,ir*.8,shade(iris,.95),f'opacity=".6"')+E(dx,dy-1,ir*.72,ir*.8,'#170b06')+E(dx-ir*.32,dy-ir*.42,ir*.34,ir*.38,'#fff')+E(dx+ir*.36,dy+ir*.5,ir*.15,ir*.16,'#fff','opacity=".9"')
    top=[(-rx,2),(-rx*.62,-ry*.78),(rx*.55,-ry*.8),(rx,2)]
    if kind in('half','down'):
        h={'half':-3,'down':1}[kind]+ld; q+=F(f'M{-rx-4},-40 L{rx+4},-40 L{rx+4},{h+3} C{rx*.4},{h-5} {-rx*.4},{h-5} {-rx-4},{h+3}Z',sk)
        top=[(-rx-2,h+3),(-rx*.45,h-4),(rx*.45,h-4),(rx+2,h+3)]; g=br([(-rx*.7,h-15),(0,h-19),(rx*.7,h-15)],1.8,shade(sk,.5),.75)
    return G(clip(d,q)+F(d,'none',f'stroke="{INK}" stroke-width="1.7"') if kind=='wide' else clip(d,q)+br([(-rx+1,ry*.35),(-rx*.4,ry*.86),(rx*.4,ry*.86),(rx-1,ry*.35)],1.9,a=.3),x,y,0,1.08,sx)+G(g+lash(top),x,y,0,1.08,sx)
def mouth(k,sk):
    dk='#5f1417'
    def op(d,tongue,teeth=''): return F(d,dk)+clip(d,E(*tongue,'#ee6f66')+teeth)+F(d,'none',f'stroke="{INK}" stroke-width="4" stroke-linejoin="round"')
    if k=='grin': return op('M-37,-10 C-16,-3 16,-3 37,-10 C36,32 -36,32 -37,-10Z',(0,24,22,13),F('M-36,-10 C-14,-3 14,-3 36,-10 L31,1 C12,7 -12,7 -31,1Z','#fffdf5'))+br([(-43,-14),(-37,-10),(-36,-3)],2.4)+br([(43,-14),(37,-10),(36,-3)],2.4)
    if k=='yawn': return op('M-22,2 C-26,-36 26,-36 22,2 C24,34 -24,34 -22,2Z',(0,24,18,14),F('M-16,-24 C-6,-28 6,-28 16,-24 L13,-15 C4,-12 -4,-12 -13,-15Z','#fffdf5'))
    if k=='smile': return br([(-27,-7),(-11,5),(11,5),(27,-7)],4)
    if k=='frown': return br([(-23,9),(-10,-2),(10,-2),(23,9)],4.4,a=.3)+br([(-8,15),(0,13),(8,15)],1.8,shade(sk,.5),.7)
    if k=='pout': return br([(-27,12),(-13,-3),(11,-4),(27,9)],5,a=.3)+br([(-10,16),(0,13),(11,15)],2.2,shade(sk,.45),.8)
    if k=='flat': return br([(-20,3),(-6,-1),(8,1),(22,-4)],4.2,a=.3)+br([(23,-9),(26,-4),(23,2)],2)
    if k=='wavy': return br([(-24,4),(-14,-5),(-5,3),(4,-4),(13,4),(24,-3)],4.2,a=.3)
    return ''
def head(x,y,sk,hair,eyes='open',look=(0,0),mth='smile',brow=(0,0),t=0,rot=0,sc=1,iris='#7b4a24',blush=.5,freck=False,bc=None,nose=1,my=0,ld=0,girl=True):
    bk,fr,hc=hair(t); bc=bc or shade(hc,.6); fx=t*30; ln=shade(sk,.42); s=bk
    for k in (-1,1):
        if t*k>.24: continue
        e=F('M-6,-24 C20,-36 36,-8 25,13 C18,27 4,30 -6,20Z',sk)+E(11,1,8,12,'#d9604f',f'opacity=".5" {B4}')+br([(6,-15),(18,-11),(17,3),(9,8)],2.2,ln,.85)+br([(9,8),(6,2),(10,-3)],1.8,ln,.7)
        s+=vol(G(e,k*91-t*10,22,k*5,1,k),2)
    d=face_d(t)
    a=E(-54+fx,46,27,19,'#f0554d',f'opacity="{blush}" {B9}')+E(54+fx,46,27,19,'#f0554d',f'opacity="{blush}" {B9}')+E(0,-70,104,34,'#9a4425',f'opacity=".34" {B9}')
    a+=''.join(br([(k*56+fx+i*8-8,42+i*2),(k*56+fx+i*8-13,51+i*2)],1.3,'#c8433c',.35) for k in (-1,1) for i in range(3))
    s+=vol(F(d,sk)+clip(d,a),1); far=1 if t>0 else -1; q=''
    for k in (-1,1):
        w=1-abs(t)*.3*(k==far); X=fx+k*(41-abs(t)*8*(k==far)); q+=eye(X,10,eyes,look,iris,w,sk,k,ld,girl)
        b,u=brow; Y=-32-u; W=1.25 if not girl else 1
        q+=F(tp([(X+k*23*w,Y+4-b*.5),(X+k*4*w,Y-6-b*.05),(X-k*18*w,Y+b)],[1.4,4.6*W,3.4*W]),bc)
    nx=fx*1.5; f=1 if t>=0 else -1
    q+=E(nx+f*2,37,13,9,'#ee6a52',f'opacity=".38" {B4}')+br([(nx-f*7,41),(nx+f*3,44),(nx+f*10,38),(nx+f*7,31)],2.9,ln,.95,a=.3)
    if freck: q+=''.join(E(fx+a,b,2.1,1.8,shade(sk,.6),'opacity=".8"') for a,b in ((-62,36),(-52,42),(-43,36),(-55,30),(43,36),(52,42),(62,36),(54,30)))
    q+=G(mouth(mth,sk),fx*1.2,69+my,0,1,1-abs(t)*.12)
    return G(s+q+fr,x,y,rot,sc)
# ---------- волосы: тонкие острые пряди ----------
def ln_(p,w,c,R,tone=None):
    k=tone or R.uniform(.86,1.1); d=tp(p,[w*.7,w,w*.6,.6]); cc=cr(p,18); s=F(d,shade(c,k))
    s+=br([tuple(v+np.array([w*.5,.5])) for v in cc[2:17:4]],1.5,shade(c,.42),.75)
    if R.random()<.6: s+=br([tuple(v-np.array([w*.2,.5])) for v in cc[4:14:3]],max(1,w*.16),shade(c,1.45) if sum(int(c[i:i+2],16) for i in (1,3,5))>200 else '#7d5a48',.7)
    return s
def boy(c,up=0,sweep=1,seed=1,messy=1):
    def f(t):
        R=random.Random(seed); wx,wy=-20*sweep+t*12,-104; s=F('M-98,14 C-116,-80 -76,-124 0,-124 C76,-124 116,-80 98,14 C94,-10 90,-30 82,-46 C40,-66 -40,-66 -82,-46 C-90,-30 -94,-10 -98,14Z',shade(c,.82))
        for k in (-1,1):
            for i in range(7):
                y=-70+i*13; s+=ln_([(k*(60-i*2),-98+i*5),(k*(92+i),y-10),(k*(104-i*2.4),y+12),(k*(108-i*4+R.uniform(-3,4)),y+30)],9,c,R)
        for j,a in enumerate(np.linspace(-86,86,19)):
            q=math.radians(a-90); g=q+(.26+R.uniform(-.06,.1))*sweep; L=122+R.uniform(0,16)*messy+up*max(0,1-abs(a)/75)*R.uniform(.75,1.1)
            s+=ln_([(70*math.cos(q),72*math.sin(q)-4),(102*math.cos(q),104*math.sin(q)-2),((L-9)*math.cos(g-.12*sweep),(L-9)*math.sin(g-.12*sweep)),(L*math.cos(g+.05*sweep),L*math.sin(g+.05*sweep))],11.5,c,R)
        for i,u in enumerate(np.linspace(-1,1,17)):
            ex=u*90*sweep+t*10; ey=-50+30*abs(u)**2.6+R.uniform(-9,9)+(7 if i%4==1 else 0); b=(ex-wx)
            s+=ln_([(wx+u*12*sweep,wy+abs(u)*4),(wx+b*.50-7*sweep,wy+10+abs(u)*10),(ex-9*sweep,ey-26),(ex+R.uniform(-2,5)*sweep,ey)],10.5,c,R)
        return '',vol(s,3),c
    return f
def part(c,px,R,t,low=14,n=11,fringe=True):
    s=F('M-96,14 C-114,-80 -76,-126 0,-126 C76,-126 114,-80 96,14 C93,-10 90,-30 82,-46 C60,-66 30,-68 %d,-76 C-30,-68 -62,-66 -82,-46 C-90,-30 -93,-10 -96,14Z'%px,shade(c,.84))
    for k in (-1,1):
        for i in range(n):
            u=i/(n-1); s+=ln_([(px+k*u*22,-122+u*5),(px+k*(24+u*42),-114+u*22),(k*(60+u*38)+px*.3,-80+u*34),(k*(84+u*18)+R.uniform(-3,3),-40+u*(low+44))],11,c,R)
    if fringe:
        for i,u in enumerate(np.linspace(-1,1,11)): s+=ln_([(px+u*10,-118),(px+u*34,-96),(px*.6+u*60,-68+14*abs(u)),(px*.4+u*72+R.uniform(-4,4),-46+20*abs(u)**2+R.uniform(-5,6))],9.5,c,R)
    return s+br([(px,-124),(px-2,-110),(px+1,-98)],2.4,shade(c,.38),.9)
def longh(c,band=None,px=-14,seed=2,L=150,wave=8):
    def f(t):
        R=random.Random(seed); b=F(f'M-86,-60 C-122,20 -118,90 -100,{L} C-50,{L+12} 50,{L+12} 100,{L} C118,90 122,20 86,-60Z',shade(c,.66))
        for k in (-1,1):
            for i in range(15):
                x=k*(112-i*7); w=wave*math.sin(i*1.3); e=L+R.uniform(-14,26); b+=ln_([(k*(80-i*4),-70),(x+w*.4,0),(x-w,L*.55),(x+w*.6+k*3,e-16),(x-k*R.uniform(-4,8),e)],8.5,c,R)
        s=part(c,px,R,t,low=36,fringe=True)
        if band:
            p=[(-95,-38),(-70,-92),(0,-119),(70,-92),(95,-38)]; s+=F(tp(p,[7,9,10,9,7]),band,f'stroke="{INK}" stroke-width="3.4"')+br([(-64,-97),(-22,-118),(26,-118)],2.4,shade(band,1.6),.9)
        return vol(b,3),vol(s,3),c
    return f
def pony(c,b,seed=3,px=6):
    def f(t):
        R=random.Random(seed); s=''
        for k in (-1,1):
            for i in range(13): s+=ln_([(k*84,-54),(k*(116+i*4),-74+i*6),(k*(146-i*1.6),-18+i*7),(k*(146-i*4),30+i*4),(k*(150-i*6+R.uniform(-4,4)),62+R.uniform(-14,16))],8.5,c,R)
        return vol(s,3),vol(part(c,px,R,t,low=2),3)+bow(-93,-60,b,-34,1.0)+bow(93,-60,b,34,1.0),c
    return f
def braid(c,b,seed=4,px=0):
    def f(t):
        R=random.Random(seed); s=''
        for k in (-1,1):
            X=k*104
            for i in range(7):
                y=30+i*23; w=17-i*.9
                for sd,dy,tn in ((1,0,1.12),(-1,11,.95)):
                    p=[(X+sd*17,y-12+dy),(X+sd*11,y+3+dy),(X-sd*3,y+16+dy),(X-sd*13,y+20+dy)]; s+=F(tp(p,[w*.5,w*.75,w*.6,2]),shade(c,tn*1.1),f'stroke="{shade(c,.4)}" stroke-width="2"')+br([(a-2,q-1) for a,q in p[:3]],1.7,'#8a6350',.6)
            for i in range(7): s+=ln_([(X-9+i*3,190),(X-13+i*4.4,204),(X-13+i*4.4,216),(X-9+i*3+R.uniform(-4,4),230+R.uniform(-6,6))],5.5,c,R)
        e=''.join(vol(F(tp([(k*104-11,190),(k*104+11,190)],[7,7],8),b),2) for k in (-1,1))
        return vol(s,2)+e,vol(part(c,px,R,t,low=30,fringe=False),3),c
    return f
def curls(c,seed=5):
    def f(t):
        R=random.Random(seed)
        def blob(x,y,r):
            a0=R.uniform(0,6); q=[(x+r*.66*(1-j/17)*math.cos(a0+j*.55),y+r*.66*(1-j/17)*math.sin(a0+j*.55)) for j in range(15)]
            o=[(x+r*(1+.10*math.sin(3*a+a0))*math.cos(a),y+r*(1+.10*math.sin(3*a+a0))*math.sin(a)) for a in np.linspace(0,2*math.pi,24,endpoint=False)]
            return F(D(o),shade(c,R.uniform(.88,1.12)))+br(q,2.6,shade(c,.4),.85)+br([(x-r*.55,y-r*.2),(x-r*.3,y-r*.55),(x+r*.1,y-r*.66)],2.2,shade(c,1.6),.7)
        b=E(0,-20,114,104,shade(c,.62))+''.join(blob(120*math.cos(a)+R.uniform(-4,4),-18+112*math.sin(a)+R.uniform(-4,4),R.uniform(17,27)) for a in np.linspace(math.radians(140),math.radians(400),22))
        s=''.join(blob(97*math.cos(a),-20+92*math.sin(a),R.uniform(18,25)) for a in np.linspace(math.radians(190),math.radians(350),12))
        s+=''.join(blob(x+R.uniform(-4,4),-66-16*(1-(x/80)**2)+R.uniform(-6,8),R.uniform(15,21)) for x in np.linspace(-80,80,9))
        for x in (-97,97): s+=blob(x,-20,17)+blob(x*1.04,8,13)
        return vol(b,3),vol(s,3),c
    return f

def drop(x,y,sc=1,r=0): return G(F('M0,-20 C10,-4 14,3 10,12 C5,20 -5,20 -10,12 C-14,3 -10,-4 0,-20Z','#7fd0fb',f'stroke="{INK}" stroke-width="3.4" stroke-linejoin="round"')+E(-3,7,3,5,'#fff','opacity=".9"'),x,y,r,sc)
