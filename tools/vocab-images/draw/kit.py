"""Рисовалка «детская книжка» на SVG: человечки, руки, причёски, эмоции. Клетка 500×500."""
import math, itertools
INK='#4a2817'; _id=itertools.count()
def shade(c,k):
    r,g,b=[int(c[i:i+2],16) for i in (1,3,5)]
    f=(lambda v:int(v*k)) if k<=1 else (lambda v:int(v+(255-v)*(k-1)))
    return '#%02x%02x%02x'%(f(r),f(g),f(b))
def P(d,fill,w=6,extra=''): return f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {extra}/>'
def L(d,w=5,c=INK,extra=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def E(x,y,rx,ry,fill,w=0,extra=''): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" '+(f'stroke="{INK}" stroke-width="{w}"' if w else '')+f' {extra}/>'
def G(s,x=0,y=0,rot=0,sc=1,sx=None): return f'<g transform="translate({x} {y}) rotate({rot}) scale({sx if sx is not None else sc} {sc})">{s}</g>'
def S(d,fill,inner='',w=6,dark=.80,dx=-16,dy=-14):
    """Фигура с объёмом: тень справа-снизу, свет слева-сверху."""
    i=f'c{next(_id)}'
    return (f'<clipPath id="{i}"><path d="{d}"/></clipPath><path d="{d}" fill="{shade(fill,dark)}"/>'
      f'<g clip-path="url(#{i})"><path d="{d}" fill="{fill}" transform="translate({dx} {dy})" filter="url(#soft)"/>{inner}</g>'
      f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round"/>')
def limb(d,c,w=36,o=6):
    return L(d,w+2*o)+L(d,w,shade(c,.82))+f'<g transform="translate(-3 -3)">{L(d,w-9,c)}</g>'
def arm(d,c,jx,jy,w=40):
    """Рукав: у плеча (начало d) обводка стёрта, рукав срастается с туловищем; (jx,jy) — куда к туловищу."""
    import re
    x,y=map(float,re.match(r'M(-?[\d.]+),(-?[\d.]+)',d).groups())
    return limb(d,c,w)+f'<g filter="url(#soft2)">{L(f"M{x+jx*.25},{y+jy*.25} L{x+jx},{y+jy}",w-6,c)}</g>'
def hand(x,y,rot,skin,pose='open',sc=1,flip=1):
    """Кисть: запястье в (0,0), пальцы вверх (−y). Большой палец — со стороны flip."""
    if pose=='fist':
        s=S('M-19,4 C-26,-12 -22,-34 -4,-36 C16,-38 25,-24 21,-8 C19,4 10,9 0,9 C-8,9 -15,9 -19,4Z',skin,w=5,dx=-5,dy=-5)
        s+=L('M-8,-33 L-9,-20 M3,-34 L3,-21 M13,-30 L13,-19',3.5)+L('M-18,-8 C-8,-15 4,-13 8,-6',4)
        return G(s,x,y,rot,sc,sc*flip)
    f=[(-14,-24,-24,-52),(-5,-28,-8,-61),(5,-28,8,-60),(14,-24,22,-51)] if pose=='open' else [(-13,-22,-14,-47),(-4,-26,-4,-55),(5,-26,5,-54),(13,-22,14,-46)]
    th='M15,-6 L33,-22' if pose=='open' else 'M14,-4 L25,-22'
    fs=[f'M{a},{b} L{c},{d}' for a,b,c,d in f]+[th]
    s=''.join(L(q,20) for q in fs)+P('M-18,6 C-23,-8 -22,-26 -16,-29 L15,-29 C21,-24 21,-6 16,6Z',skin,5)
    s+=''.join(L(q,11,skin) for q in fs)+E(0,-12,14,14,skin)
    if pose!='open': s+=L('M-9,-27 L-9,-40 M0,-29 L0,-43 M9,-27 L9,-40',2.5,shade(skin,.7))
    return G(s,x,y,rot,sc,sc*flip)
HEAD='M-78,-12 C-80,-72 -42,-94 0,-94 C42,-94 80,-72 78,-12 C77,30 46,76 0,78 C-46,76 -77,30 -78,-12Z'
def eye(x,kind,look,iris):
    dx,dy=look
    if kind=='closed': return L(f'M{x-17},2 C{x-9},13 {x+9},13 {x+17},2',5.5)
    if kind=='happy': return L(f'M{x-17},8 C{x-9},-10 {x+9},-10 {x+17},8',6)
    if kind=='squeeze': 
        k=1 if x<0 else -1
        return L(f'M{x-14*k},-9 L{x+12*k},1 L{x-14*k},11',5.5)
    ry={'wide':27,'open':22}.get(kind,20); rx={'wide':22}.get(kind,17); ir={'wide':9}.get(kind,13)
    i=f'e{next(_id)}'
    s=f'<clipPath id="{i}"><ellipse cx="{x}" cy="0" rx="{rx}" ry="{ry}"/></clipPath>'+E(x,0,rx,ry,'#fffdf8',4.5)
    s+=f'<g clip-path="url(#{i})">'+E(x+dx,dy+1,ir,ir+3,iris)+E(x+dx,dy+1,ir*.55,ir*.62,'#24140c')+E(x+dx-4,dy-5,ir*.33,ir*.36,'#fff')
    if kind=='half': s+=f'<rect x="{x-24}" y="-30" width="48" height="29" fill="LID"/>'+L(f'M{x-20},-1 L{x+20},-1',6)
    return s+'</g>'+(E(x,0,rx,ry,'none',4.5) if kind=='half' else L(f'M{x-rx},-6 C{x-rx+4},{-ry-4} {x+rx-4},{-ry-4} {x+rx},-6',6.5))
def mouth(k):
    return {'smile':L('M-22,42 C-10,56 10,56 22,42',6),
     'grin':P('M-30,36 C-12,42 12,42 30,36 C28,66 -28,66 -30,36Z','#8c2b2b',5)+E(0,60,14,7,'#ef7f7f')+P('M-25,38 C-10,43 10,43 25,38 L23,46 C8,49 -8,49 -23,46Z','#fff',2),
     'frown':L('M-22,56 C-12,42 12,42 22,56',6),
     'angry':L('M-24,56 C-14,43 12,43 24,54 M-28,60 L-23,53 M29,58 L23,52',6),
     'flat':L('M-18,50 C-6,46 8,50 18,47',6),
     'wavy':L('M-22,50 C-15,42 -9,42 -4,49 C1,56 8,55 12,48 C15,43 20,43 23,48',5.5),
     'yawn':P('M-21,50 C-23,27 23,27 21,50 C21,75 -21,75 -21,50Z','#7d2626',5.5)+E(0,64,13,8,'#ef7f7f')+P('M-12,35 C-4,31 4,31 12,35 L10,40 L-10,40Z','#fff',2),
     'none':''}[k]
def head(x,y,skin,hair,expr,rot=0,sc=1,iris='#7a4a22'):
    """hair=(зад, перед); expr: eyes, look, brow=(наклон, высота), mouth, blush."""
    back,front=hair; b,by=expr.get('brow',(0,-36))
    s=back
    for k in (-1,1): s+=G(S('M0,-18 C20,-24 26,14 4,20 C-4,20 -6,-14 0,-18Z',skin,w=5.5,dx=-4,dy=-4)+L('M8,-8 C15,-6 14,6 7,9',3.5,shade(skin,.65)),74*k,4,0,1,k)
    bl=expr.get('blush',.42)
    s+=S(HEAD,skin,''.join(E(k*50,34,19,13,'#f0605a',0,f'opacity="{bl}" filter="url(#soft)"') for k in (-1,1)),dark=.86,dx=-12,dy=-9)
    s+=''.join(eye(k*33,expr['eyes'],expr.get('look',(0,0)),iris) for k in (-1,1)).replace('LID',shade(skin,.92))
    s+=L('M-5,24 C-2,31 6,31 8,24',4.5,shade(skin,.55))+mouth(expr['mouth'])
    s+=front
    for k in (-1,1): s+=L(f'M{k*50},{by+b*-.35} Q{k*34},{by-7} {k*17},{by+b}',8,expr.get('browc','#5a3018'))
    return G(s,x,y,rot,sc)
def strands(c,ds): return ''.join(L(d,3.5,shade(c,.62)) for d in ds)
def boyhair(c,up=0):
    t=S(f'M-84,2 C-96,-40 -92,-84 -58,-104 C-60,-118 -48,{-126-up} -36,{-128-up} C-32,-120 -26,-117 -18,-118 C-10,{-136-up} 14,{-140-up} 30,{-130-up} C24,-124 26,-120 32,-118 C66,-116 96,-76 84,2 C78,-8 74,-24 70,-42 C60,-46 52,-56 48,-68 C42,-52 26,-44 10,-46 C18,-54 20,-62 18,-70 C2,-46 -28,-38 -52,-42 C-46,-48 -44,-54 -44,-60 C-60,-48 -74,-26 -84,2Z',c)
    return '',t+strands(c,['M-50,-92 C-40,-80 -34,-72 -20,-66','M-8,-106 C4,-98 10,-88 14,-78','M36,-104 C50,-94 58,-80 62,-62'])
def bangs(c): return S('M-83,14 C-98,-52 -72,-118 0,-118 C72,-118 98,-52 83,14 C74,-2 70,-24 66,-42 C44,-44 18,-58 6,-80 C-8,-54 -42,-40 -66,-40 C-70,-22 -76,-2 -83,14Z',c)+strands(c,['M-4,-108 C-22,-88 -44,-70 -64,-58','M14,-106 C30,-86 48,-70 66,-58','M-34,-104 C-52,-90 -66,-72 -74,-48'])
def longhair(c,band=None):
    b=S('M-88,-20 C-104,40 -116,96 -98,142 C-72,154 -46,140 -34,120 L34,120 C46,140 72,154 98,142 C116,96 104,40 88,-20 C70,-100 -70,-100 -88,-20Z',c,strands(c,['M-86,30 C-94,70 -92,104 -84,134','M86,30 C96,70 94,104 84,134','M-68,60 C-74,90 -72,112 -66,130','M70,60 C76,90 74,112 68,130']))
    return b, bangs(c)+(L('M-80,-52 C-62,-108 62,-108 80,-52',19)+L('M-80,-52 C-62,-108 62,-108 80,-52',9,band) if band else '')
def bow(x,y,c,r=0): return G(S('M0,0 C-14,-22 -38,-22 -34,0 C-38,20 -14,20 0,0 C14,-22 38,-22 34,0 C38,20 14,20 0,0Z',c,w=5,dx=-4,dy=-5)+E(0,0,8,9,c,5),x,y,r)
def pony(c,b):
    t=''
    for k in (-1,1): t+=G(S('M70,-46 C120,-72 150,-20 138,34 C134,60 126,76 112,86 C112,66 98,40 84,18 C74,0 66,-24 70,-46Z',c,strands(c,['M88,-38 C116,-30 124,6 118,52','M80,-26 C100,-10 106,14 108,44'])),0,0,0,1,k)
    return t, bangs(c)+bow(-82,-44,b,-30)+bow(82,-44,b,30)
def braids(c,b):
    t=''
    for k in (-1,1):
        q=''.join(S(f'M66,{y} C62,{y-20} 114,{y-20} 110,{y} C112,{y+24} 96,{y+32} 88,{y+34} C78,{y+32} 62,{y+22} 66,{y}Z',c,strands(c,[f'M88,{y-8} C84,{y+6} 78,{y+12} 74,{y+14}']),w=5.5) for y in (30,60,90,120))
        q+=S('M80,156 C70,172 70,184 88,196 C106,184 106,172 96,156Z',c,w=5)+L('M76,154 L100,154',14)+L('M77,154 L99,154',6,b); t+=G(q,0,0,0,1,k)
    return t, bangs(c)
def curly(c):
    pts=[(-86,24,30),(-96,-16,34),(-84,-60,36),(-52,-94,36),(-8,-108,38),(38,-100,36),(76,-68,36),(96,-22,34),(88,24,30),(-80,58,24),(82,58,24)]
    b=''.join(E(x,y,r+3,r+3,INK) for x,y,r in pts)+''.join(E(x,y,r-3,r-3,shade(c,.84))+E(x-5,y-6,r-9,r-9,c) for x,y,r in pts)+''.join(L(f'M{x-10},{y+4} C{x-12},{y-14} {x+12},{y-14} {x+8},{y+4}',3.5,shade(c,.6)) for x,y,r in pts)
    f=[(-58,-58,26),(-26,-74,27),(10,-76,27),(44,-64,27),(68,-38,20),(-74,-32,19)]
    return b,''.join(E(x,y,r+3,r+3,INK) for x,y,r in f)+''.join(E(x,y,r-2,r-2,c) for x,y,r in f)+''.join(E(x*.96,y-14,r*.9,r*.75,c) for x,y,r in f)+''.join(L(f'M{x-9},{y+6} C{x-10},{y-10} {x+10},{y-10} {x+7},{y+4}',3.5,shade(c,.6)) for x,y,r in f)
def shoe(x,y,rot,c,flip=1,sc=1): return G(S('M-20,-22 L16,-22 C18,-8 46,-8 50,10 L50,16 L-22,16 C-26,4 -24,-12 -20,-22Z',c,w=5.5,dx=-5,dy=-6)+P('M-23,14 L51,14 L50,25 L-22,25Z','#fff',5)+L('M14,-12 L26,-4 M22,-16 L33,-3',4,'#fff'),x,y,rot,sc,sc*flip)
DEFS='''<defs><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="book" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".35 .5" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .17  0 0 0 0 .08  1.1 0 0 0 -.52" result="g"/><feComposite in="g" in2="d" operator="in" result="gg"/><feMerge><feMergeNode in="d"/><feMergeNode in="gg"/></feMerge></filter></defs>'''
