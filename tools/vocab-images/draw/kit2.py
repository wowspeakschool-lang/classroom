"""Рисовалка v2: «живописная» детская книжка на SVG. Клетка 600×600.
Приём: части рисуются без обводки, группа проходит фильтр vol — он сам даёт объём (свет сверху-слева) и единый контур."""
import math, random, itertools
import numpy as np
INK='#43230f'; _n=itertools.count()
def shade(c,k):
    v=[int(c[i:i+2],16) for i in (1,3,5)]
    return '#%02x%02x%02x'%tuple(max(0,min(255,int(a*k if k<=1 else a+(255-a)*(k-1)))) for a in v)
def mix(a,b,t):
    A=[int(a[i:i+2],16) for i in (1,3,5)];B=[int(b[i:i+2],16) for i in (1,3,5)]
    return '#%02x%02x%02x'%tuple(int(x+(y-x)*t) for x,y in zip(A,B))
def cr(pts,n=36):
    p=np.array(pts,float)
    if len(p)==2: return np.linspace(p[0],p[1],n)
    q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); out=[]; m=len(p)-1; k=max(6,n//m)
    for i in range(m):
        a,b,c,d=q[i:i+4]
        for t in np.linspace(0,1,k,endpoint=False): out.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.vstack(out+[p[-1]])
def sides(pts,ws,n=36):
    c=cr(pts,n); u=np.linspace(0,1,len(c)); w=np.interp(u,np.linspace(0,1,len(ws)),ws)
    t=np.gradient(c,axis=0); t/=np.maximum(1e-6,np.linalg.norm(t,axis=1))[:,None]; nn=np.c_[-t[:,1],t[:,0]]
    return c,t,c+nn*w[:,None],c-nn*w[:,None],w
def D(p,close=True): return 'M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in p)+('Z' if close else '')
def tp(pts,ws,n=36):
    """Полоса переменной ширины (полуширины ws) со скруглёнными концами."""
    c,t,l,r,w=sides(pts,ws,n)
    def cap(o,d,rad,s): 
        a=math.atan2(d[1],d[0]); return [(o[0]+rad*math.cos(a+s*x),o[1]+rad*math.sin(a+s*x)) for x in np.linspace(math.pi/2,-math.pi/2,9)]
    return D(list(l)+cap(c[-1],t[-1],w[-1],1)+list(r[::-1])+cap(c[0],-t[0],w[0],1))
def F(d,fill,ex=''): return f'<path d="{d}" fill="{fill}" {ex}/>'
def br(pts,w=3,c=INK,op=1,ex='',a=.0):
    """Мазок кистью: тонкий на концах, толстый в середине."""
    n=9; ws=[max(.35,w*(a+(1-a)*math.sin(math.pi*i/(n-1))**.7)) for i in range(n)]
    return F(tp(pts,ws,30),c,f'opacity="{op}" {ex}')
def E(x,y,a,b,f,ex=''): return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{a:.1f}" ry="{b:.1f}" fill="{f}" {ex}/>'
def G(s,x=0,y=0,r=0,sc=1,fl=1,ex=''): return f'<g transform="translate({x} {y}) rotate({r}) scale({sc*fl} {sc})" {ex}>{s}</g>'
def vol(s,k=1): return f'<g filter="url(#v{k})">{s}</g>'
def clip(d,s):
    i=f'c{next(_n)}'; return f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{s}</g>'
def grad(c1,c2,x1=0,y1=0,x2=0,y2=1,c3=None):
    i=f'g{next(_n)}'
    return i,f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{c1}"/>'+(f'<stop offset=".5" stop-color="{c3}"/>' if c3 else '')+f'<stop offset="1" stop-color="{c2}"/></linearGradient>'
def FG(d,c,k1=1.12,k2=.9): 
    i,s=grad(shade(c,k1),shade(c,k2),.2,0,.8,1); return s+F(d,f'url(#{i})')
B4='filter="url(#b4)"'; B9='filter="url(#b9)"'
def _v(i,s,ss,o,dc=1.18): return f'''<filter id="v{i}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="{s}" result="b"/><feDiffuseLighting in="b" surfaceScale="{ss}" diffuseConstant="{dc}" lighting-color="#fff" result="l"><feDistantLight azimuth="238" elevation="54"/></feDiffuseLighting>
<feComponentTransfer in="l" result="l2"><feFuncR type="table" tableValues=".52 .64 .80 .94 1"/><feFuncG type="table" tableValues=".36 .48 .68 .90 1"/><feFuncB type="table" tableValues=".40 .52 .70 .90 .98"/></feComponentTransfer>
<feBlend mode="multiply" in="SourceGraphic" in2="l2" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="c"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="{o}" result="oa"/><feOffset in="oa" dx="{o*.35}" dy="{o*.45}" result="ob"/><feComponentTransfer in="ob" result="oc"><feFuncA type="linear" slope="9" intercept="-.75"/></feComponentTransfer>
<feFlood flood-color="{INK}"/><feComposite in2="oc" operator="in" result="ink"/><feMerge><feMergeNode in="ink"/><feMergeNode in="c"/></feMerge></filter>'''
DEFS='<defs>'+_v(1,15,16,3.3)+_v(2,5,5.5,2.5)+_v(3,9,9,3.0)+'''<filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b9" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="paper" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".013" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".03 .045" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .8  0.9 0 0 0 -.50" result="w"/><feComposite in="w" in2="d" operator="in" result="ww"/>
<feTurbulence type="fractalNoise" baseFrequency=".5 .7" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .14  0 0 0 0 .1  .6 0 0 0 -.27" result="g"/><feComposite in="g" in2="d" operator="in" result="gg"/><feMerge><feMergeNode in="d"/><feMergeNode in="gg"/></feMerge><feColorMatrix type="saturate" values="1.16"/></filter></defs>'''
# ---------- кисти рук ----------
POSE={'open':([[(-12,-28),(-19,-48),(-25,-66)],[(-4,-32),(-7,-56),(-9,-76)],[(5,-32),(7,-55),(9,-73)],[(13,-28),(19,-45),(24,-60)]],[(11,-6),(28,-19),(40,-34)]),
 'relax':([[(-12,-26),(-15,-44),(-13,-59)],[(-4,-30),(-6,-52),(-3,-68)],[(5,-30),(4,-50),(7,-65)],[(13,-25),(13,-41),(16,-53)]],[(11,-6),(24,-18),(27,-35)]),
 'curl':([[(-13,-24),(-18,-39),(-11,-48)],[(-4,-28),(-8,-45),(0,-55)],[(5,-28),(3,-44),(11,-53)],[(13,-23),(13,-37),(20,-44)]],[(11,-6),(24,-15),(27,-28)]),
 'pinch':([[(-12,-24),(-20,-38),(-12,-50)],[(-3,-28),(-8,-46),(4,-58)],[(6,-28),(4,-46),(14,-57)],[(12,-22),(14,-40),(24,-50)]],[(11,-6),(28,-16),(32,-40)])}
def hand(x,y,rot,sk,pose='relax',sc=1,fl=1,nails=True):
    ln=shade(sk,.62)
    if pose=='fist':
        s=F(tp([(0,8),(0,-10),(1,-24)],[13,21,21]),sk)
        for i,a in enumerate((-15,-5,6,16)): s+=F(tp([(a,-34+abs(i-1.3)*2),(a+1,-14)],[6.6,5.6]),shade(sk,1.06),f'stroke="{ln}" stroke-width="2"')
        s+=F(tp([(18,-2),(8,-10),(-6,-9)],[7,6.5,6]),shade(sk,1.04),f'stroke="{ln}" stroke-width="2"')
        return vol(G(s,x,y,rot,sc,fl),2)
    fs,th=POSE[pose]
    s=''.join(F(tp(p,[7.4,6.8,5.4]),sk,f'stroke="{ln}" stroke-width="2"') for p in fs)
    s+=F(tp([(0,8),(0,-10),(0,-24)],[12.5,18.5,18]),sk)+F(tp(th,[8.5,7,5.2]),sk,f'stroke="{ln}" stroke-width="1.6"')+E(8,-8,9,9,sk)
    if nails: s+=''.join(E(p[-1][0],p[-1][1]-1,2.9,3.4,shade(mix(sk,'#ff9a9a',.35),1.35)) for p in fs)
    s+=''.join(br([(a,-31),(a*1.12,-23)],1.4,ln,.7) for a in (-8,1,10))
    return vol(G(s,x,y,rot,sc,fl),2)
# ---------- одежда ----------
def torso(x,y,hw,h,neck=24):
    return (f'M{x-neck},{y-6} C{x-neck-22},{y+3} {x-hw+10},{y+8} {x-hw},{y+44} C{x-hw-5},{y+88} {x-hw+7},{y+h*.7} {x-hw+5},{y+h} C{x-32},{y+h+11} {x+32},{y+h+11} {x+hw-5},{y+h} C{x+hw-7},{y+h*.7} {x+hw+5},{y+88} {x+hw},{y+44} C{x+hw-10},{y+8} {x+neck+22},{y+3} {x+neck},{y-6} C{x+12},{y+9} {x-12},{y+9} {x-neck},{y-6}Z')
def cloth(d,c,inner='',arms='',folds=()):
    """Туловище одежды + рукава одной группой: общий контур без швов."""
    s=FG(d,c)+clip(d,inner+''.join(br(p,w,shade(c,.55),.45) for p,w in folds))
    return vol(s+arms,1)
def sleeve(pts,ws,c,over=None,start=.25,inner='',crease=True):
    """Рукав: over — контур туловища для мягкой тени от руки."""
    d=tp(pts,ws); cc,t,l,r,w=sides(pts,ws); n=len(cc); a=int(n*start)
    s=clip(over,F(d,'#3a1420',f'opacity=".38" transform="translate(7 12)" {B4}')) if over else ''
    s+=FG(d,c,1.1,.92)+clip(d,inner+F(tp([tuple(p) for p in cc[::6]-np.array([5,5])],[max(2,v*.42) for v in w[::6]]),shade(c,1.4),f'opacity=".5" {B4}'))
    for e in (l,r): s+=br([tuple(p) for p in e[a::5]]+[tuple(e[-1])],2.6)
    if crease:
        m=n//2; v=cc[m]; 
        for k,q in ((-.5,.2),(.1,.75),(.7,.1)): 
            z=cc[min(n-1,m+int(k*9))]; s+=br([tuple(l[min(n-1,m+int(k*9))]*.92+z*.08),tuple(z*.6+r[m]*.4+np.array([q*4,3])),tuple(z*.35+r[m]*.65)],1.7,shade(c,.5),.55)
    return s
def cuff(pts,ws,c,k=.9,ln=13):
    cc,t,l,r,w=sides(pts,ws); e,d,h=cc[-1],t[-1],w[-1]
    nn=np.array([-d[1],d[0]]); h=h*1.04; q=lambda u,v: tuple(e+nn*u*h+d*v)
    A=[q(-1,-7),q(-.5,-4),q(0,-3),q(.5,-4),q(1,-7)]; B=[q(.98,6),q(.5,9.5),q(0,11),q(-.5,9.5),q(-.98,6)]
    s=F(D([tuple(p) for p in cr(A,16)]+[tuple(p) for p in cr(B,16)]),shade(c,k),f'stroke="{shade(c,k)}" stroke-width="4" stroke-linejoin="round"')+''.join(br([q(u,-3),q(u,8)],1.1,shade(c,.5),.55) for u in (-.6,-.2,.2,.6))
    return vol(s,2)
def ah(pts,ws,c,sk,pose,over=None,add=0,fl=1,sc=1,start=.25,inner='',gap=6,cf=.88):
    """Рука целиком → (рукав в группу одежды, кисть+манжета поверх)."""
    cc,t,_,_,_=sides(pts,ws); e,d=cc[-1],t[-1]; rot=math.degrees(math.atan2(d[0],-d[1]))
    h=hand(e[0]+d[0]*gap,e[1]+d[1]*gap,rot+add,sk,pose,sc,fl)
    return sleeve(pts,ws,c,over,start,inner), h+cuff(pts,ws,c,cf)
def neck(x,y,sk,w=24): 
    d=f'M{x-w},{y-34} C{x-w+3},{y-10} {x-w-1},{y+4} {x-w-8},{y+12} C{x-10},{y+26} {x+10},{y+26} {x+w+8},{y+12} C{x+w+1},{y+4} {x+w-3},{y-10} {x+w},{y-34}Z'
    return vol(F(d,sk)+clip(d,E(x+3,y-20,w+14,26,'#8a3a2a',f'opacity=".5" {B4}')),2)
# ---------- голова ----------
def face_d(t): 
    c=t*13
    return f'M-86,-18 C-94,-96 94,-96 86,-18 C{88+t*3},{12} {80+t*5},{36} {60+c*.6},{58} C{42+c},{80} {20+c},{91} {c},{91} C{-20+c},{91} {-42+c},{80} {-60+c*.6},{58} C{-80+t*5},{36} {-88+t*3},{12} -86,-18Z'
def eye(x,y,kind,look,iris,sx,sk,side,ld=0,girl=True):
    """side: −1 левый, +1 правый (внешний угол)."""
    o=side; g=''
    def lash(p,w=4.6): return br(p,w*(1 if girl else .85))+('' if not girl else '')+(br([p[0] if o<0 else p[-1],((p[0] if o<0 else p[-1])[0]+o*8,(p[0] if o<0 else p[-1])[1]-7)],2.4,a=.3) if girl else '')
    if kind=='closed': return G(lash([(-20,2),(-10,10),(4,12),(20,3)])+br([(-15,-14),(0,-18),(15,-13)],1.5,shade(sk,.6),.7)+(br([(-o*2,12),(-o*0,18)],1.8,a=.3)+br([(o*8,10),(o*12,16)],1.8,a=.3) if girl else ''),x,y,0,1,sx)
    if kind=='happy': return G(lash([(-20,9),(-9,-7),(8,-8),(20,8)],5)+br([(-13,14),(0,17),(13,13)],1.4,shade(sk,.6),.6),x,y,0,1,sx)
    rx,ry,ir={'wide':(23,28,10.5),'open':(20,24,15),'half':(20,22,14.5),'down':(20,20,14)}[kind]; dx,dy=look
    d=f'M{-rx},{2} C{-rx+1},{-ry*1.15} {rx-1},{-ry*1.15} {rx},{2} C{rx-2},{ry*1.05} {-rx+2},{ry*1.05} {-rx},{2}Z'
    i=f'r{next(_n)}'
    g+=f'<radialGradient id="{i}" cx=".5" cy=".78" r=".75"><stop offset="0" stop-color="{shade(iris,1.55)}"/><stop offset=".55" stop-color="{iris}"/><stop offset="1" stop-color="{shade(iris,.45)}"/></radialGradient>'
    q=F(d,'#fffaf2')+E(dx,dy,ir+1.6,ir+3.6,shade(iris,.35))+E(dx,dy,ir,ir+2,f'url(#{i})')+E(dx,dy,ir*.5,ir*.58,'#1d0f0a')
    q+=F(d,'#7a4a5a',f'opacity=".28" transform="translate(0 {-ry*1.55})" {B4}')
    q+=E(dx-ir*.36,dy-ir*.5,ir*.33,ir*.37,'#fff')+E(dx+ir*.38,dy+ir*.5,ir*.16,ir*.18,'#fff','opacity=".85"')
    top=[(-rx-1,1),(-rx*.55,-ry*.75),(rx*.5,-ry*.77),(rx+1,1)]
    if kind in('half','down'):
        h={'half':-2,'down':2}[kind]+ld; lid=f'M{-rx-4},-40 L{rx+4},-40 L{rx+4},{h+2} C{rx*.4},{h-5} {-rx*.4},{h-5} {-rx-4},{h+2}Z'
        q+=F(lid,shade(sk,.93))+br([(-rx,h-10),(0,h-15),(rx,h-10)],1.3,shade(sk,.6),.6); top=[(-rx-1,h+2),(-rx*.45,h-4),(rx*.45,h-4),(rx+1,h+2)]
    g+=clip(d,q)+br([(-rx+3,ry*.55),(0,ry*.83),(rx-3,ry*.55)],1.5,shade(sk,.45),.8)+lash(top)
    if kind in('open','wide'): g+=br([(-rx*.75,-ry-1),(0,-ry-7),(rx*.75,-ry-1)],1.4,shade(sk,.6),.6)
    return G(g,x,y,0,1.14,sx)
def mouth(k,sk):
    lip=shade(mix(sk,'#d2504a',.55),.85); dk='#6e1d1f'
    def op(d,tongue,teeth=''): return F(d,dk)+clip(d,E(*tongue,'#e8706c')+E(tongue[0]-4,tongue[1]-3,tongue[2]*.5,tongue[3]*.4,'#f7a19a')+teeth)+F(d,'none',f'stroke="{INK}" stroke-width="3.2" stroke-linejoin="round"')
    if k=='grin': 
        d='M-34,-9 C-14,-3 14,-3 34,-9 C33,26 -33,26 -34,-9Z'; return op(d,(0,20,19,11),F('M-31,-8 C-12,-2 12,-2 31,-8 L28,0 C10,6 -10,6 -28,0Z','#fffdf5'))+br([(-39,-13),(-34,-9),(-32,-4)],2)+br([(39,-13),(34,-9),(32,-4)],2)
    if k=='yawn':
        d='M-19,4 C-23,-32 23,-32 19,4 C20,30 -20,30 -19,4Z'; return op(d,(0,22,15,13),F('M-14,-21 C-5,-25 5,-25 14,-21 L12,-13 C4,-10 -4,-10 -12,-13Z','#fffdf5'))+br([(-10,33),(0,36),(10,33)],1.4,shade(sk,.6),.7)
    if k=='gasp':
        d='M-12,2 C-14,-15 14,-15 12,2 C12,17 -12,17 -12,2Z'; return op(d,(0,12,9,6))
    if k=='smile': return br([(-25,-6),(-10,5),(10,5),(25,-6)],3.4)+br([(-9,14),(0,16),(9,14)],1.4,lip,.7)+br([(-29,-10),(-25,-6),(-24,-2)],1.6)+br([(29,-10),(25,-6),(24,-2)],1.6)
    if k=='frown': return br([(-23,9),(-10,-1),(10,-1),(23,9)],3.6)+br([(-9,11),(0,8),(9,11)],2,lip,.7)
    if k=='pout': return br([(-26,11),(-13,-3),(10,-4),(27,9)],4.2)+br([(-10,13),(0,9),(11,12)],2.6,lip,.85)+br([(-31,8),(-27,12),(-27,17)],1.7)+br([(32,6),(28,10),(29,15)],1.7)
    if k=='flat': return br([(-20,2),(-6,-2),(8,1),(22,-3)],3.4)+br([(-7,10),(2,12),(10,9)],1.5,lip,.7)+br([(22,-8),(24,-3),(22,2)],1.5)
    if k=='wavy': return br([(-23,4),(-14,-4),(-5,3),(4,-3),(13,4),(23,-2)],3.4)+br([(-7,12),(1,13),(9,11)],1.5,lip,.7)
    return ''
def head(x,y,sk,hair,eyes='open',look=(0,0),mth='smile',brow=(0,0),t=0,rot=0,sc=1,iris='#7b4a24',blush=.5,freck=False,bc=None,nose=1,my=0,ld=0,girl=True):
    """hair(t) → (зад, перед, цвет). brow=(наклон внутрь вниз>0, подъём)."""
    bk,fr,hc=hair(t); bc=bc or shade(hc,.72); fx=t*22
    s=bk
    for k in (-1,1):
        if t*k>.55: continue
        e=F('M-2,-20 C18,-30 30,-6 20,10 C15,22 4,26 -2,18Z',sk)+br([(6,-14),(15,-9),(12,4),(6,10)],1.8,shade(sk,.55),.8)+E(9,0,5,8,shade(mix(sk,'#d2504a',.3),.9),f'opacity=".6" {B4}')
        s+=vol(G(e,k*83-t*6,8,k*4,1,k),2)
    d=face_d(t)
    a=E(-46+fx,40,23,16,'#ef5b55',f'opacity="{blush}" {B9}')+E(46+fx,40,23,16,'#ef5b55',f'opacity="{blush}" {B9}')+E(fx*1.5+2,33,11,7,'#ef5b55',f'opacity=".28" {B4}')
    a+=E(0,-78,100,42,'#7a2f22',f'opacity=".42" {B9}')+E(-26+fx,-18,34,22,'#fff3dd',f'opacity=".35" {B9}')
    s+=vol(F(d,sk)+clip(d,a),1)
    far=1 if t>0 else -1; q=''
    for k in (-1,1):
        w=1-abs(t)*.26*(k==far); X=fx+k*(37-abs(t)*7*(k==far)); q+=eye(X,4,eyes,look,iris,w,sk,k,ld,girl)
        b,u=brow; Y=-37-u
        q+=F(tp([(X+k*20*w,Y+3-b*.45),(X+k*4*w,Y-6),(X-k*17*w,Y+b)],[1.6,4.4,3.7]),bc,f'stroke="{shade(bc,.6)}" stroke-width="1"')
    nx=fx*1.55; q+=br([(nx-5+t*5,24),(nx+7*(1 if t>=0 else -1),32),(nx-3,37)],2.3,shade(sk,.42),.9) if abs(t)>.2 else br([(nx-8,33),(nx,37.5),(nx+8,33)],2.4,shade(sk,.42),.9)
    q+=E(nx-2,27,3.4,2.6,'#fff',f'opacity=".6"')
    if freck: q+=''.join(E(fx+a,b,1.9,1.6,shade(sk,.62),'opacity=".75"') for a,b in ((-52,30),(-43,35),(-35,29),(-46,24),(36,29),(44,35),(53,30),(46,24)))
    q+=G(mouth(mth,sk),fx*1.25,60+my,0,1,1-abs(t)*.1)
    return G(s+q+fr,x,y,rot,sc)
# ---------- причёски ----------
def lock(pts,w,c,tone=1,rnd=random):
    k=tone*rnd.uniform(.93,1.0) if tone<=1 else tone
    d=tp(pts,[w*.55,w,w*.72,1.2]); c1=shade(c,k)
    cc=cr(pts,20); hl=[tuple(p) for p in cc[4:15:3]]
    return F(d,c1,f'stroke="{shade(c,.55)}" stroke-width="1.7" stroke-linejoin="round"')+br(hl,w*.26,shade(c,1.38) if sum(int(c[i:i+2],16) for i in (1,3,5))>240 else mix(c,'#8a6a5a',.45),.5)+br([tuple(p+np.array([w*.32,1])) for p in cc[5:18:4]],1.1,shade(c,.5),.6)
def boy(c,up=0,sweep=1,seed=1,messy=1):
    """Пряди расходятся из макушки: сзади — вихры по силуэту, спереди — косая чёлка острыми прядями."""
    def f(t):
        R=random.Random(seed); wx,wy=-26*sweep+t*10,-112; s=F('M-92,0 C-106,-74 -70,-120 0,-120 C70,-120 106,-74 92,0 C90,-18 87,-32 80,-54 C40,-76 -40,-76 -80,-54 C-87,-32 -90,-18 -92,0Z',shade(c,.82))
        for k in (-1,1):   # виски
            for i in range(3): s+=lock([(wx+k*20,wy+4),(k*(78-i*4),-84+i*8),(k*(97-i*3),-40),(k*(83-i*6),16-i*13)],19,c,R.uniform(.86,.95),R)
        for j,a in enumerate([-74,-50,-26,0,26,50,74]):   # силуэт
            q=math.radians(a-90); g=q+.30*sweep; L=(118+R.uniform(2,11)*messy+up*max(0,1-abs(a)/70))
            s+=lock([(74*math.cos(q),74*math.sin(q)-6),(100*math.cos(q),100*math.sin(q)-6),((L-5)*math.cos(g-.1*sweep),(L-5)*math.sin(g-.1*sweep)-4),(L*math.cos(g+.06*sweep),L*math.sin(g+.06*sweep)-2)],25,c,R.uniform(.88,.97),R)
        ends=[(-80,-28),(-54,-44),(-26,-53),(4,-53),(35,-47),(64,-34),(86,-12)]
        if sweep<0: ends=[(-x,y) for x,y in ends]
        for i,(ex,ey) in enumerate(ends):
            ex+=t*8; ey+=R.uniform(-5,5); b=(ex-wx)*.5
            s+=lock([(wx,wy),(wx+b*.62-10*sweep,wy+16+i*1.5),(ex-13*sweep,ey-24),(ex,ey)],25,c,R.uniform(.93,1),R)
        return '',vol(s,3),c
    return f
def part(c,px,R,t,low=14,n=6,sidew=1):
    s=F('M-91,8 C-108,-74 -72,-124 0,-124 C72,-124 108,-74 91,8 C88,-14 84,-30 78,-40 C60,-64 30,-60 %d,-70 C-30,-60 -62,-62 -78,-38 C-86,-26 -89,-10 -91,8Z'%px,shade(c,.8))
    for k in (-1,1):
        for i in range(n):
            u=i/(n-1); top=(px+k*2+k*u*20,-120+u*3)
            s+=lock([top,(px+k*(26+u*36),-112+u*18),(k*(62+u*30)+px*.3,-74+u*24),(k*(80+u*14),-34+u*(low+34))],19-3*u,c,R.uniform(.9,1),R)
    return s+br([(px,-122),(px-2,-104),(px,-90)],1.8,shade(c,.45),.8)
def longh(c,band=None,px=-14,seed=2,L=150,wave=9):
    def f(t):
        R=random.Random(seed); b=F(f'M-84,-60 C-120,20 -112,90 -96,{L} C-50,{L+14} 50,{L+14} 96,{L} C112,90 120,20 84,-60Z',shade(c,.66))
        for k in (-1,1):
            for i in range(7):
                x=k*(104-i*13); w=wave*(1 if i%2 else -1)
                b+=lock([(k*(72-i*7),-70),(x+w*.4,0),(x-w,L*.55),(x+w*.6+k*4,L+R.uniform(-6,20)),(x-k*5,L+26+R.uniform(-14,10))][:5],15,c,R.uniform(.82,.98),R)
        s=part(c,px,R,t,low=30)
        if band:
            p=[(-88,-34),(-66,-86),(0,-112),(66,-86),(88,-34)]; s+=F(tp(p,[6,8,8.5,8,6]),band,f'stroke="{shade(band,.5)}" stroke-width="2.4"')+br([(-60,-90),(-20,-111),(25,-111)],2.2,shade(band,1.6),.8)
        return vol(b,3),vol(s,3),c
    return f
def bow(x,y,c,r=0,sc=1):
    s=''.join(G(F('M0,0 C-12,-22 -40,-28 -40,-4 C-42,20 -14,20 0,0Z',c)+br([(-6,-2),(-20,-9),(-31,-9)],1.8,shade(c,.5),.7)+br([(-8,3),(-20,6),(-28,5)],1.5,shade(c,.5),.6),0,0,0,1,k) for k in (1,-1))
    return vol(G(s+E(0,0,8.5,10,shade(c,.92)),x,y,r,sc),2)
def pony(c,b,seed=3,px=6):
    def f(t):
        R=random.Random(seed); s=''
        for k in (-1,1):
            for i in range(6): s+=lock([(k*82,-52),(k*(112+i*7),-66+i*11),(k*(134+i*3-(i*2)),-14+i*13),(k*(138-i*6),34+i*6),(k*(140-i*10),62+R.uniform(-10,12))],15,c,R.uniform(.84,1),R)
        return vol(s,3),vol(part(c,px,R,t,low=2),3)+bow(-90,-58,b,-34,.95)+bow(90,-58,b,34,.95),c
    return f
def braid(c,b,seed=4,px=0):
    def f(t):
        R=random.Random(seed); s=''
        for k in (-1,1):
            for i in range(6):
                y=34+i*25; w=19-i*1.2
                s+=lock([(k*(98)+17,y-12),(k*98+10,y+4),(k*98-4,y+17),(k*98-14,y+22)],w*.72,c,.95,R)+lock([(k*98-17,y-2),(k*98-10,y+12),(k*98+3,y+25),(k*98+13,y+30)],w*.72,c,.88,R)
            for i in range(4): s+=lock([(k*98-5+i*3,186),(k*98-10+i*7,200),(k*98-10+i*7,214),(k*98-5+i*4,228)],8,c,.95,R)
        e=''.join(vol(F(tp([(k*98-12,186),(k*98+12,186)],[7,7],8),b),2) for k in (-1,1))
        return vol(s,2)+e,vol(part(c,px,R,t,low=26),3),c
    return f
def curls(c,seed=5):
    def f(t):
        R=random.Random(seed)
        def blob(x,y,r):
            q=[(x+r*.62*(1-j/15)*math.cos(j*.62+1),y+r*.62*(1-j/15)*math.sin(j*.62+1)) for j in range(14)]
            return E(x,y,r,r*.96,shade(c,R.uniform(.86,1)),f'stroke="{shade(c,.5)}" stroke-width="1.6"')+E(x-r*.3,y-r*.36,r*.42,r*.28,shade(c,1.4),f'opacity=".45" {B4}')+br(q,2.0,shade(c,.5),.8)
        b=E(0,-24,112,104,shade(c,.62))+''.join(blob(116*math.cos(a),-22+108*math.sin(a),24+R.uniform(-3,4)) for a in np.linspace(math.radians(148),math.radians(392),15))
        s=''
        for a in np.linspace(math.radians(196),math.radians(344),9): s+=blob(94*math.cos(a),-22+90*math.sin(a),24)
        for i,x in enumerate(np.linspace(-72,72,7)): s+=blob(x,-62-16*(1-(x/72)**2)+R.uniform(-5,5),20)
        for x in (-92,92): s+=blob(x,-22,18)+blob(x*1.02,10,15)
        return vol(b,3),vol(s,3),c
    return f
# ---------- мелочи ----------
def wood(d,c,lines,k=1): return vol(FG(d,c,1.1,.88)+clip(d,''.join(br(p,w,shade(c,.62),.55) for p,w in lines)+''.join(br([(a+3,b+3) for a,b in p],w*.8,shade(c,1.4),.4) for p,w in lines)),k)
def shoe(x,y,r,c,fl=1,sc=1):
    u='M-22,-26 C-10,-32 8,-32 16,-24 C20,-10 48,-8 56,8 L55,17 L-24,17 C-28,2 -27,-14 -22,-26Z'
    s=F(u,c)+clip(u,F('M30,-12 C46,-6 58,4 58,20 L38,20 C40,8 36,-4 30,-12Z','#fff8ea')+E(-4,-8,14,8,shade(c,1.4),f'opacity=".6" {B4}'))+F('M-27,14 C0,18 30,18 57,13 C60,20 58,27 54,28 L-24,28 C-29,26 -29,19 -27,14Z','#fff8ea')+br([(-24,21),(15,24),(55,20)],1.5,c)
    s+=''.join(br([(8+i*8,-22+i*6),(17+i*8,-14+i*6),(24+i*7,-17+i*7)],2,'#fff8ea') for i in range(3))
    return vol(G(s,x,y,r,sc,fl),2)
def star(x,y,r,c='#ffc93a',rot=12):
    p=[((r if i%2==0 else r*.48)*math.sin(i*math.pi/5),-(r if i%2==0 else r*.48)*math.cos(i*math.pi/5)) for i in range(10)]
    return G(vol(F(D(p),c,f'stroke="{c}" stroke-width="5" stroke-linejoin="round"')+E(-r*.2,-r*.25,r*.25,r*.2,'#fff4c0',B4),2),x,y,rot)
def drop(x,y,sc=1,r=0): return G(vol(F('M0,-20 C10,-4 14,3 10,12 C5,20 -5,20 -10,12 C-14,3 -10,-4 0,-20Z','#8fd4f7')+E(-3,6,3,5,'#fff','opacity=".8"'),2),x,y,r,sc)
