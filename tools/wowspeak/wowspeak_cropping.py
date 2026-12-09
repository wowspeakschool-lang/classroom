#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
WOW Speak icon sheets: generate (OpenAI), whiten, cut apart, preview.

Order of work - do not change it:
    sheet = gen_sheet(...)          # or a file you already have
    whiten(sheet)                   # GPT's background is cream (254,253,248),
                                    # on a white card it shows up as a grey square
    crop_grid_auto(sheet, names, outdir)
    preview([(outdir, names)], 'preview.png')   # montage -> WAIT for "ок"

Why crop_grid_auto and never crop_grid: the old cropper splits the sheet into
equal columns, GPT lays the drawings out unevenly, and equal columns cut objects
in half. crop_grid_auto finds the objects themselves, groups them by how close
their centres are (the ball stays with the boy, two figures in one scene do not
drive apart) and paints white over anything foreign that fell into the frame.
"""
import os, base64, json, urllib.request
from PIL import Image, ImageDraw
import numpy as np

# ---------------------------------------------------------------- generation
STYLE=("Style: bright, vivid, saturated children's cartoon illustration - playful and joyful. "
       "Use a RICH and VARIED colour palette: bright blues, greens, yellows, reds, purples and pinks "
       "together, not a single muted earth-tone scheme. High colour contrast between neighbouring shapes, "
       "cheerful sunny mood, soft rounded friendly shapes. "
       "Avoid beige, brown, ochre and washed-out desaturated colours.")
# Never say "grid", "cells" or "panels" here: the model takes it literally and draws the
# dividing lines, which glues every drawing into one blob and the cropper can find nothing.
# Ask for empty white space instead, and forbid frames outright.
SHEET_RULES=("One sheet, up to 10 separate drawings, spread out in rows with LARGE EMPTY WHITE GAPS between "
             "them - at least the width of a whole drawing. The drawings must never touch, overlap or be "
             "connected. Plain white background, no frames, no boxes, no borders, no dividing lines, no "
             "panels. ABSOLUTELY NO text, no letters, no captions, no labels anywhere.")

def sheet_prompt(words,extra=''):
    """Describe abstract words with a concrete scene, and keep neighbouring
    abstractions from looking the same (chill / break / tired blur together)."""
    lst='; '.join(f'{i+1}) {w}' for i,w in enumerate(words))
    return f"{SHEET_RULES} Draw: {lst}. {STYLE} {extra}".strip()

def gen_sheet(words,out,extra='',size='1536x1024',quality='medium',model='gpt-image-1',prompt=None):
    """Generate one icon sheet straight through the OpenAI API (OPENAI_API_KEY).

    quality='medium' is the default: on a lesson card the icon lives in a tile of
    about 4 cm and the difference against 'high' is barely there, while the sheet
    costs a quarter as much. Go up to 'high' only when a medium sheet actually
    comes out wrong - and remember that re-running a single icon costs nearly as
    much as a whole sheet, which is why everything goes on ONE sheet and a
    crooked crop is fixed by cropping again, not by generating again.

    background='opaque' on purpose: the cropper and the white cards expect a
    white background, transparency eats the white parts of the characters."""
    key=os.environ['OPENAI_API_KEY']
    body=json.dumps({'model':model,'prompt':prompt or sheet_prompt(words,extra),
                     'size':size,'quality':quality,'background':'opaque','n':1}).encode()
    req=urllib.request.Request('https://api.openai.com/v1/images/generations',data=body,
        headers={'Authorization':f'Bearer {key}','Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=600) as r:
        data=json.load(r)
    open(out,'wb').write(base64.b64decode(data['data'][0]['b64_json']))
    print('sheet saved',out); return out

# ------------------------------------------------------------------ whiten
def whiten(path,out=None,thr=238):
    """Cream (254,253,248) -> pure white, so no grey square shows on the cards."""
    im=Image.open(path).convert('RGB'); a=np.asarray(im).astype(np.uint8)
    m=(a.min(axis=2)>=thr); a=a.copy(); a[m]=255
    im2=Image.fromarray(a); im2.save(out or path); return out or path

# ------------------------------------------------------------- вырезать фон
def cut_bg(path, out=None, thr=248, feather=True):
    """Сделать фон прозрачным — заливкой ОТ КРАЯ, а не «всё белое вон».

    Аня, 24.11.2026: «нужно без фона, всё равно на белом фоне рисует». Просить
    прозрачность у генератора нельзя: он убирает всё белое подряд, и снеговик,
    белые носки или билет остаются дырой. Поэтому заливаем от границы кадра:
    белое снаружи предмета уходит, белое внутри контура остаётся на месте.
    """
    im = Image.open(path).convert('RGBA')
    a = np.asarray(im).astype(np.int16)
    h, w = a.shape[:2]
    light = (a[:, :, 0] >= thr) & (a[:, :, 1] >= thr) & (a[:, :, 2] >= thr)
    # обход в ширину от всех пикселей границы
    out_mask = np.zeros((h, w), bool)
    from collections import deque
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if light[y, x] and not out_mask[y, x]: out_mask[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if light[y, x] and not out_mask[y, x]: out_mask[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and light[ny, nx] and not out_mask[ny, nx]:
                out_mask[ny, nx] = True; q.append((ny, nx))
    rgba = np.asarray(im).copy()
    rgba[:, :, 3] = np.where(out_mask, 0, 255)
    if feather:
        # полупрозрачная кромка в один пиксель, иначе край выглядит рваным
        edge = out_mask.copy()
        inner = ~out_mask
        nb = np.zeros((h, w), bool)
        nb[1:, :] |= out_mask[:-1, :]; nb[:-1, :] |= out_mask[1:, :]
        nb[:, 1:] |= out_mask[:, :-1]; nb[:, :-1] |= out_mask[:, 1:]
        rim = inner & nb
        rgba[:, :, 3] = np.where(rim, 140, rgba[:, :, 3])
    res = Image.fromarray(rgba, 'RGBA')
    res.save(out or path)
    return out or path

# ------------------------------------------------------- object-aware crop
def _label(mask):
    """8-connected components, iterative flood fill (no scipy needed)."""
    h,w=mask.shape; lab=np.zeros((h,w),np.int32); cur=0
    nbr=[(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
    for y in range(h):
        for x in range(w):
            if not mask[y,x] or lab[y,x]: continue
            cur+=1; stack=[(y,x)]; lab[y,x]=cur
            while stack:
                cy,cx=stack.pop()
                for dy,dx in nbr:
                    ny,nx=cy+dy,cx+dx
                    if 0<=ny<h and 0<=nx<w and mask[ny,nx] and not lab[ny,nx]:
                        lab[ny,nx]=cur; stack.append((ny,nx))
    return lab,cur

def _boxes(lab,n,min_area):
    out={}
    for i in range(1,n+1):
        ys,xs=np.where(lab==i)
        if len(ys)<min_area: continue
        out[i]=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    return out

def _merge(boxes,gap):
    """Group objects whose boxes are within `gap` of each other (a boy and his
    ball are one icon, two neighbouring drawings are not)."""
    keys=list(boxes); grp={k:k for k in keys}
    def root(k):
        while grp[k]!=k: grp[k]=grp[grp[k]]; k=grp[k]
        return k
    for i,a in enumerate(keys):
        for b in keys[i+1:]:
            ax0,ay0,ax1,ay1=boxes[a]; bx0,by0,bx1,by1=boxes[b]
            dx=max(0,max(ax0,bx0)-min(ax1,bx1)); dy=max(0,max(ay0,by0)-min(ay1,by1))
            if dx<=gap and dy<=gap:
                ra,rb=root(a),root(b)
                if ra!=rb: grp[ra]=rb
    out={}
    for k in keys: out.setdefault(root(k),[]).append(k)
    return list(out.values())

def crop_grid_auto(path,names,outdir,f=3,thr=26,min_area=90,gap=None,pad=10,row_tol=0.35,verbose=True):
    """Cut the sheet into len(names) icons, reading the objects themselves.
    names may be flat ['a','b',...] or row-major [['a','b','c'],['d','e','f']].
    Anything foreign that falls inside a crop is painted white.

    gap is how close two blobs must be to count as one drawing (a boy and his
    ball). Left as None it is tuned automatically: the widest gap that still
    yields exactly len(names) drawings, so a tight sheet does not glue
    neighbours together and an airy one does not fall apart."""
    flat=[n for row in names for n in row] if names and isinstance(names[0],(list,tuple)) else list(names)
    os.makedirs(outdir,exist_ok=True)
    im=Image.open(path).convert('RGB'); W,H=im.size
    a=np.asarray(im).astype(int)
    full=(np.abs(a-255).sum(axis=2)>thr)
    sh,sw=H//f,W//f
    small=full[:sh*f,:sw*f].reshape(sh,f,sw,f).max(axis=(1,3))
    lab,n=_label(small); boxes=_boxes(lab,n,min_area)
    if not boxes: raise RuntimeError(f'{path}: nothing found - is the sheet blank?')
    area={k:(x1-x0)*(y1-y0) for k,(x0,y0,x1,y1) in boxes.items()}
    def ink(g): return sum(area[k] for k in g)
    if gap is None:
        # Smallest gap that leaves the wanted drawings standing well clear of any
        # leftovers. Going from small to large keeps a stray raindrop from the icon
        # above out of the family below - at a wider gap the two glue together and
        # the drop cannot be told from the family any more.
        gap=8
        for g in (2,3,4,5,6,8,10,12,14,16):
            cs=sorted(_merge(boxes,g),key=ink,reverse=True)
            if len(cs)<len(flat): continue
            if len(cs)==len(flat) or ink(cs[len(flat)])<0.1*ink(cs[len(flat)-1]):
                gap=g; break
        if verbose: print(f'{os.path.basename(path)}: gap={gap}')
    def order(groups):
        """Группы -> список в порядке чтения (строками, слева направо)."""
        cl=[]
        for g in groups:
            xs0=min(boxes[k][0] for k in g); ys0=min(boxes[k][1] for k in g)
            xs1=max(boxes[k][2] for k in g); ys1=max(boxes[k][3] for k in g)
            cl.append({'ids':set(g),'box':(xs0,ys0,xs1,ys1),'cy':(ys0+ys1)/2,'cx':(xs0+xs1)/2,
                       'h':ys1-ys0,'w':xs1-xs0})
        cl=[c for c in cl if c['w']>=18 and c['h']>=18]
        if not cl: return [],[]
        cl.sort(key=lambda c:c['cy'])
        rows=[[cl[0]]]
        for c in cl[1:]:
            ref=rows[-1][0]
            if abs(c['cy']-ref['cy'])<=row_tol*max(ref['h'],c['h'],1)*2: rows[-1].append(c)
            else: rows.append([c])
        return [c for r in rows for c in sorted(r,key=lambda c:c['cx'])],rows

    clusters=sorted(_merge(boxes,gap),key=ink,reverse=True)[:len(flat)]   # лишнее затрётся белым
    ordered,rows=order(clusters)
    # Два рисунка, нарисованные вплотную (замок и дракон над ним), сливаются в
    # один кластер, и рамок выходит меньше, чем имён. Тогда берём компоненты
    # как есть: они мельче, зато их хватает на все имена.
    if len(ordered)!=len(flat) and len(boxes)>=len(flat):
        alt=sorted(([k] for k in boxes),key=ink,reverse=True)[:len(flat)]
        o2,r2=order(alt)
        if len(o2)==len(flat):
            ordered,rows=o2,r2
            if verbose: print(f'{os.path.basename(path)}: boxes overlap - using raw components')
    if verbose: print(f'{os.path.basename(path)}: {len(ordered)} objects found, {len(flat)} names given')
    if len(ordered)!=len(flat):
        raise RuntimeError(f'{path}: found {len(ordered)} objects for {len(flat)} names '
                           f'(rows: {[len(r) for r in rows]}). Tune gap= / min_area=, '
                           f'or regenerate the sheet with bigger white gaps.')
    paths=[]
    for c,name in zip(ordered,flat):
        x0,y0,x1,y1=c['box']
        X0=max(0,x0*f-pad); Y0=max(0,y0*f-pad); X1=min(W,x1*f+pad); Y1=min(H,y1*f+pad)
        # Чужое - только то, что лежит ВНЕ рамки этого рисунка. Компонент,
        # целиком попавший внутрь неё, принадлежит рисунку, даже если кластер
        # его не забрал: у фотографии в белой рамке содержимое - отдельный
        # компонент, и закраска превращала иконку в пустой прямоугольник.
        inside=set(c['ids'])
        for k,(bx0,by0,bx1,by1) in boxes.items():
            if bx0>=x0 and by0>=y0 and bx1<=x1 and by1<=y1: inside.add(k)
        foreign=(lab>0)&(~np.isin(lab,list(inside)))
        fo=foreign.copy()                                   # dilate by one block
        fo[1:,:]|=foreign[:-1,:]; fo[:-1,:]|=foreign[1:,:]
        fo[:,1:]|=foreign[:,:-1]; fo[:,:-1]|=foreign[:,1:]
        big=np.repeat(np.repeat(fo,f,axis=0),f,axis=1)
        arr=np.asarray(im).copy()
        arr[:sh*f,:sw*f][big]=255
        out=f'{outdir}/{name}.png'
        Image.fromarray(arr[Y0:Y1,X0:X1]).save(out); paths.append(out)
    if verbose: print(f'  -> {len(paths)} icons in {outdir}')
    return paths

def crop_alpha(path,names,outdir,f=3,thr=120,min_area=90,gap=None,pad=10,
               wall=None,verbose=True):
    """Нарезать лист, у которого фон УЖЕ прозрачный, сохранив прозрачность.

    Отличие от crop_grid_auto: предметы ищутся по альфа-каналу, а не по
    непохожести на белое. Белое внутри контура (снеговик, носки, лист бумаги)
    при этом остаётся белым - именно ради этого и нужна отдельная функция.

    wall=(lo,hi): генератор нарисовал полупрозрачный фон (стену, градиент).
    Всё ниже lo уходит в ноль, выше hi - в непрозрачное, между ними мягкий
    переход. Разово спасает лист, который иначе пришлось бы перегенерировать.
    """
    flat=[n for row in names for n in row] if names and isinstance(names[0],(list,tuple)) else list(names)
    os.makedirs(outdir,exist_ok=True)
    im=Image.open(path).convert('RGBA'); W,H=im.size
    arr=np.asarray(im).copy()
    a=arr[:,:,3].astype(float)
    if wall:
        lo,hi=wall
        a=np.clip((a-lo)*255.0/(hi-lo),0,255)
        arr[:,:,3]=a.astype(np.uint8)
        im=Image.fromarray(arr,'RGBA')
    full=a>thr
    sh,sw=H//f,W//f
    small=full[:sh*f,:sw*f].reshape(sh,f,sw,f).max(axis=(1,3))
    lab,n=_label(small); boxes=_boxes(lab,n,min_area)
    if not boxes: raise RuntimeError(f'{path}: ничего не найдено - лист пустой?')
    area={k:(x1-x0)*(y1-y0) for k,(x0,y0,x1,y1) in boxes.items()}
    def ink(g): return sum(area[k] for k in g)
    if gap is None:
        gap=8
        for g in (2,3,4,5,6,8,10,12,14,16):
            cs=sorted(_merge(boxes,g),key=ink,reverse=True)
            if len(cs)<len(flat): continue
            if len(cs)==len(flat) or ink(cs[len(flat)])<0.1*ink(cs[len(flat)-1]):
                gap=g; break
    groups=sorted(_merge(boxes,gap),key=ink,reverse=True)[:len(flat)]
    cl=[]
    for g in groups:
        x0=min(boxes[k][0] for k in g); y0=min(boxes[k][1] for k in g)
        x1=max(boxes[k][2] for k in g); y1=max(boxes[k][3] for k in g)
        cl.append({'box':(x0,y0,x1,y1),'cy':(y0+y1)/2,'cx':(x0+x1)/2,'h':y1-y0})
    if not cl: raise RuntimeError(f'{path}: предметов не найдено')
    # по строкам: новая строка, когда центр уехал больше чем на треть высоты
    cl.sort(key=lambda c:c['cy'])
    rows=[[cl[0]]]
    for c in cl[1:]:
        if abs(c['cy']-rows[-1][-1]['cy'])>0.35*max(c['h'],rows[-1][-1]['h']): rows.append([c])
        else: rows[-1].append(c)
    order=[c for r in rows for c in sorted(r,key=lambda c:c['cx'])]
    if len(order)!=len(flat):
        raise RuntimeError(f'{path}: нашлось {len(order)} предметов, а имён {len(flat)}')
    out=[]
    for name,c in zip(flat,order):
        x0,y0,x1,y1=[v*f for v in c['box']]
        x0=max(0,x0-pad); y0=max(0,y0-pad); x1=min(W,x1+pad); y1=min(H,y1+pad)
        dst=os.path.join(outdir,f'{name}.png')
        im.crop((x0,y0,x1,y1)).save(dst)
        out.append(dst)
        if verbose: print(f'   {name:<16} {x1-x0}x{y1-y0}')
    return out


def crop_alpha_grid(path,names,outdir,rows=2,cols=3,thr=120,pad=10,wall=None,verbose=True):
    """Нарезать прозрачный лист по сетке rows x cols, когда предметы слиплись.

    crop_alpha читает сами предметы и потому путается, если лампа одного
    задевает голову другого. Здесь сетка задана руками: лист режется по самым
    пустым полосам, каждая клетка обрезается по своему содержимому.
    """
    flat=[n for row in names for n in row] if names and isinstance(names[0],(list,tuple)) else list(names)
    assert len(flat)==rows*cols, f'{len(flat)} имён на сетку {rows}x{cols}'
    os.makedirs(outdir,exist_ok=True)
    im=Image.open(path).convert('RGBA'); W,H=im.size
    arr=np.asarray(im).copy(); a=arr[:,:,3].astype(float)
    if wall:
        lo,hi=wall; a=np.clip((a-lo)*255.0/(hi-lo),0,255)
        arr[:,:,3]=a.astype(np.uint8); im=Image.fromarray(arr,'RGBA')
    m=a>thr

    def cuts(profile,k,span):
        """k-1 разрезов: середины самых широких пустых полос."""
        empty=profile==0
        runs=[]; i=0
        while i<len(empty):
            if empty[i]:
                j=i
                while j<len(empty) and empty[j]: j+=1
                # полосу у самого края не считаем: это поле, а не разрез
                if i>span*0.08 and j<len(empty)-span*0.08: runs.append((j-i,(i+j)//2))
                i=j
            else: i+=1
        runs.sort(reverse=True)
        if len(runs)<k-1: raise RuntimeError(f'{path}: не нашлось {k-1} пустых полос')
        return sorted(c for _,c in runs[:k-1])

    ys=[0]+cuts(m.sum(axis=1),rows,H)+[H]
    xs=[0]+cuts(m.sum(axis=0),cols,W)+[W]
    out=[]
    for r in range(rows):
        for c in range(cols):
            name=flat[r*cols+c]
            cell=m[ys[r]:ys[r+1], xs[c]:xs[c+1]]
            if not cell.any(): raise RuntimeError(f'{path}: клетка {name} пустая')
            yy=np.where(cell.any(axis=1))[0]; xx=np.where(cell.any(axis=0))[0]
            y0=max(0,ys[r]+yy[0]-pad); y1=min(H,ys[r]+yy[-1]+pad)
            x0=max(0,xs[c]+xx[0]-pad); x1=min(W,xs[c]+xx[-1]+pad)
            dst=os.path.join(outdir,f'{name}.png')
            im.crop((x0,y0,x1,y1)).save(dst); out.append(dst)
            if verbose: print(f'   {name:<16} {x1-x0}x{y1-y0}')
    return out


def drop_specks(path,max_frac=0.05,min_gap=12,f=2,thr=26):
    """Paint out a stray speck that rode into the crop - a raindrop from the icon
    above, a crumb from the neighbour. Only a component that is BOTH tiny and
    standing clearly apart goes: the raindrops under their own cloud hang a couple
    of pixels below it and stay, a drop floating 16px above a family does not."""
    im=Image.open(path).convert('RGB'); W,H=im.size
    a=np.asarray(im).astype(int)
    full=(np.abs(a-255).sum(axis=2)>thr); sh,sw=H//f,W//f
    small=full[:sh*f,:sw*f].reshape(sh,f,sw,f).max(axis=(1,3))
    lab,n=_label(small); boxes=_boxes(lab,n,20)
    if len(boxes)<2: return path
    areas={k:int((lab==k).sum()) for k in boxes}
    tot=sum(areas.values()); main=max(areas,key=areas.get); mb=boxes[main]
    kill=[]
    for k,b in boxes.items():
        if k==main or areas[k]>max_frac*tot: continue
        dx=max(0,max(b[0],mb[0])-min(b[2],mb[2])); dy=max(0,max(b[1],mb[1])-min(b[3],mb[3]))
        if max(dx,dy)*f>min_gap: kill.append(k)
    if not kill: return path
    mask=np.isin(lab,kill)
    for sh_,ax in ((1,0),(-1,0),(0,1),(0,-1)): mask|=np.roll(np.isin(lab,kill),sh_,axis=ax)
    big=np.repeat(np.repeat(mask,f,axis=0),f,axis=1)
    arr=np.asarray(im).copy(); arr[:sh*f,:sw*f][big]=255
    Image.fromarray(arr).save(path)
    print(f'  {os.path.basename(path)}: убрано {len(kill)} чужих пятен')
    return path

def crop_grid(path,names,outdir,thr=26,pad=8):
    """LEGACY - equal columns. Kept only for old sheets; use crop_grid_auto."""
    def _spans(profile,min_size,min_gap=18):
        runs=[]; s=None
        for i,v in enumerate(profile):
            if v and s is None: s=i
            elif not v and s is not None: runs.append((s,i)); s=None
        if s is not None: runs.append((s,len(profile)))
        if not runs: return []
        m=[runs[0]]
        for a,b in runs[1:]:
            if a-m[-1][1]<min_gap: m[-1]=(m[-1][0],b)
            else: m.append((a,b))
        return [r for r in m if r[1]-r[0]>min_size]
    os.makedirs(outdir,exist_ok=True)
    im=Image.open(path).convert('RGB'); W,H=im.size
    arr=np.asarray(im).astype(int); mask=(np.abs(arr-255).sum(axis=2)>thr)
    for r,(y0,y1) in enumerate([(0,H//2),(H//2,H)]):
        ys=_spans(mask[y0:y1].sum(axis=1)>4,110)
        ys=sorted(ys,key=lambda t:t[1]-t[0],reverse=True)
        if not ys: continue
        ry0,ry1=ys[0]; ry0+=y0; ry1+=y0
        xs=[]
        for cov in [4,10,20,35,55,80]:
            xs=sorted(_spans(mask[ry0:ry1].sum(axis=0)>cov,110))
            if len(xs)>=3: xs=xs[:3]; break
        for c,(x0,x1) in enumerate(xs):
            im.crop((max(0,x0-pad),max(0,ry0-pad),min(W,x1+pad),min(H,ry1+pad))).save(f'{outdir}/{names[r][c]}.png')

# ----------------------------------------------------------------- preview
def preview(folders_order,out_png,tw=300,th=260):
    """folders_order = [(folder,[name,...]), ...] -> one montage PNG.
    Mandatory: send it to Anna and wait for "ок" before building the decks."""
    rows=[]
    for folder,order in folders_order:
        cols=3; g=Image.new('RGB',(cols*tw,((len(order)+2)//3)*th),'#eeeeee'); d=ImageDraw.Draw(g)
        for i,n in enumerate(order):
            p=f'{folder}/{n}.png'
            if not os.path.exists(p): continue
            im=Image.open(p).convert('RGB'); im.thumbnail((tw-16,th-38))
            x=(i%3)*tw; y=(i//3)*th; g.paste(im,(x+8,y+8)); d.text((x+8,y+th-26),n,fill='black')
        rows.append(g)
    W=max(r.width for r in rows); Hs=sum(r.height for r in rows)
    out=Image.new('RGB',(W,Hs),'white'); yy=0
    for r in rows: out.paste(r,(0,yy)); yy+=r.height
    out.save(out_png); print('preview',out_png); return out_png
