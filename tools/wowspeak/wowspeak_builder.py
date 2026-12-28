#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
WOW Speak Speaking-Club deck builder (v3).

Changes vs build_v2.py:
  * Wordwall is gone. The vocabulary game is built INSIDE the .pptx by
    wowspeak_games.py (cfg['games']).
  * The video link hangs on a button SHAPE (click_action.hyperlink.address),
    never on a text run - editors repaint linked runs blue+underlined and only
    the text stays clickable.
  * A local video file (cfg['video_file']) is embedded with add_movie.
  * No hard-coded theme emoji anywhere: title / farewell read cfg['emoji'].
  * save() writes exactly where you ask (prs.save(out)); no /mnt/... copying.

Public helpers (wowspeak_games.py builds on them):
    PASTELS, BLOB, DARK/HOTPINK/GOLD/WHITE/INK/RED/TEAL, TF/BF
    C, set_bg, blob, shadow, card, text, lnk, fit, logo, band, new_slide
"""
import os, re
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
from PIL import Image

PASTELS={'pink':'FFE4F0','blue':'D4ECFF','yellow':'FFF7D4','lavender':'EDE4FA','mint':'D4F5E6','peach':'FFE6D0'}
DARK='2C2040'; HOTPINK='E91E8C'; GOLD='FFD700'; WHITE='FFFFFF'; INK='3A2E55'; RED='D32F2F'; TEAL='1E9E7A'
BLOB=['FFB6D9','A9D6FF','FFE89A','C9B3F0','9EE9C6','FFC79E']; TF='Trebuchet MS'; BF='Calibri'
SLIDE_W=13.3333; SLIDE_H=7.5

def C(h): return RGBColor.from_string(h)
def set_bg(s,h):
    f=s.background.fill; f.solid(); f.fore_color.rgb=C(h)
def _al(el,p): el.append(el.makeelement(qn('a:alpha'),{'val':str(int(p*1000))}))
def blob(s,cx,cy,sz,col,al=40):
    sh=s.shapes.add_shape(MSO_SHAPE.OVAL,Inches(cx-sz/2),Inches(cy-sz/2),Inches(sz),Inches(sz))
    sh.line.fill.background(); sh.fill.solid(); sh.fill.fore_color.rgb=C(col)
    g=sh.fill.fore_color._xFill.find(qn('a:srgbClr'))
    if g is not None:_al(g,al)
    sh.shadow.inherit=False
    return sh
def shadow(sh):
    sp=sh._element.spPr
    for e in sp.findall(qn('a:effectLst')): sp.remove(e)
    eff=sp.makeelement(qn('a:effectLst'),{}); o=eff.makeelement(qn('a:outerShdw'),{'blurRad':'90000','dist':'45000','dir':'5400000','rotWithShape':'0'})
    c=o.makeelement(qn('a:srgbClr'),{'val':'6A4E8C'}); c.append(c.makeelement(qn('a:alpha'),{'val':'30000'})); o.append(c); eff.append(o); sp.append(eff)
def card(s,x,y,w,h,fill=WHITE,rad=0.1,sh=True):
    r=s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h))
    try:r.adjustments[0]=rad
    except:pass
    r.fill.solid(); r.fill.fore_color.rgb=C(fill); r.line.fill.background(); r.shadow.inherit=False
    if sh: shadow(r)
    return r
_FIT_FONT=None
def _fitfont(sz):
    """Метрики для подгонки размера. Берём реальный шрифт: без измерения текст
    в PowerPoint переносится иначе, чем в предпросмотре, и вылезает за рамку."""
    global _FIT_FONT
    from PIL import ImageFont
    if _FIT_FONT is None:
        for cand in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
                     '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'):
            if os.path.exists(cand): _FIT_FONT=cand; break
    return ImageFont.truetype(_FIT_FONT,int(round(sz*4))) if _FIT_FONT else None

def _needed_height(runs,w_pt,scale=1.0,ls=1.0,sa=6):
    """Сколько пунктов по высоте займёт текст при переносе по словам."""
    total=0.0
    for para in runs:
        sz=max([r[1] for r in para] or [12])*scale
        f=_fitfont(sz)
        txt=''.join(r[0] for r in para)
        if f is None: lines=max(1,int(len(txt)*sz*0.5/max(w_pt,1))+1)
        else:
            lines=0; line=''
            for word in txt.split(' '):
                t=(line+' '+word).strip()
                if f.getlength(t)/4.0<=w_pt-8 or not line: line=t
                else: lines+=1; line=word
            lines+=1
        total+=lines*sz*1.28*max(ls,1.0)+sa
    return total

def text(s,x,y,w,h,runs,align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.TOP,sa=6,ls=1.0,fit=True):
    # если текст не помещается, уменьшаем кегль, а не выпускаем его за рамку
    scale=1.0
    if fit and runs and h*72>14 and w*72>40:
        for k in (1.0,0.94,0.88,0.82,0.76,0.7,0.64,0.58):
            if _needed_height(runs,w*72,k,ls,sa)<=h*72+1: scale=k; break
        else: scale=0.58
        if scale<1.0:
            runs=[[(t,max(9.0,round(sz*scale,1)),*rest) for (t,sz,*rest) in para] for para in runs]
    tb=s.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=tb.text_frame
    tf.word_wrap=True; tf.vertical_anchor=anchor
    for m in ('left','right','top','bottom'): setattr(tf,f'margin_{m}',Pt(2))
    first=True
    for para in runs:
        p=tf.paragraphs[0] if first else tf.add_paragraph(); first=False
        p.alignment=align; p.space_after=Pt(sa); p.space_before=Pt(0); p.line_spacing=ls
        for (t,sz,col,b,fn,*rest) in para:
            it=rest[0] if rest else False
            r=p.add_run(); r.text=t; r.font.size=Pt(sz); r.font.bold=b; r.font.italic=it; r.font.name=fn; r.font.color.rgb=C(col)
    return tb
def lnk(p,t,url,sz,col,fn=BF,b=False):
    r=p.add_run(); r.text=t; r.font.size=Pt(sz); r.font.bold=b; r.font.name=fn; r.font.color.rgb=C(col); r.hyperlink.address=url
def fit(s,path,x,y,w,h):
    """Place a picture inside the box (x,y,w,h) keeping its aspect ratio."""
    iw,ih=Image.open(path).size; ar=iw/ih; bar=w/h
    if ar>bar: dw=w; dh=w/ar
    else: dh=h; dw=h*ar
    return s.shapes.add_picture(path,Inches(x+(w-dw)/2),Inches(y+(h-dh)/2),Inches(dw),Inches(dh))
def logo(s,dark=False):
    col=GOLD if dark else HOTPINK; h='💛' if dark else '💜'
    tb=s.shapes.add_textbox(Inches(11.55),Inches(6.95),Inches(1.7),Inches(0.45)); tf=tb.text_frame; tf.word_wrap=False
    p=tf.paragraphs[0]; p.alignment=PP_ALIGN.RIGHT
    r=p.add_run(); r.text='WOW Speak '; r.font.size=Pt(14); r.font.bold=True; r.font.name=TF; r.font.color.rgb=C(col)
    r2=p.add_run(); r2.text=h; r2.font.size=Pt(14); r2.font.name=BF
def band(s,t,dark=False,y=0.45,size=32):
    col=GOLD if dark else HOTPINK
    if dark: text(s,0.7,y,11.9,1.0,[[(t,size,col,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    else:
        card(s,1.4,y,10.5,1.05,fill=WHITE,rad=0.5); text(s,1.5,y,10.3,1.05,[[(t,size,col,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)

def new_presentation():
    prs=Presentation(); prs.slide_width=Emu(12192000); prs.slide_height=Emu(6858000); return prs
def new_slide(prs,bg):
    sl=prs.slides.add_slide(prs.slide_layouts[6]); set_bg(sl,bg); return sl

# Reusable Advanced discussion toolbox (same across all Advanced decks)
USEFUL=[('💬 Give your opinion','In my opinion… / I think… / If you ask me…'),
        ('👍 Agree','I agree because… / Good point! / Exactly!'),
        ('🤔 Disagree','I’m not sure… / I see your point, but… / On the other hand…'),
        ('💭 React & ask','Really? / That’s interesting! / Why do you think so?')]

GAME_NOTE=('Игры встроены в презентацию. Работают ТОЛЬКО в режиме показа (F5). '
           'Клик мимо кнопки НЕ листает слайд — дальше переходи стрелкой →. '
           'Подписи под картинками в играх убраны специально: иначе задание проверяет чтение, а не знание слова. '
           'Экраны «Correct / Try again» лежат в конце файла — листая урок стрелками, ты их не увидишь.')

# --------------------------------------------------------------- props
# Слайд-реквизит: то, на что ссылается задание. Если проект говорит «веди по
# карте» или «спроси цену», карта и цены должны быть НА ЭКРАНЕ, иначе ученику
# нечем пользоваться и задание рассыпается.
def prop_slide(prs,cfg):
    pr=cfg.get('prop')
    if not pr: return None
    kind=pr.get('kind'); vocab=cfg.get('vocab') or []
    pics=dict(pr.get('pics') or {})
    pics.update({w:p for w,p in vocab if isinstance(p,str) and os.path.exists(p)})
    s=new_slide(prs,PASTELS[pr.get('bg','mint')])
    blob(s,0.4,0.5,3.0,BLOB[1]); blob(s,13.0,7.1,3.0,BLOB[0])
    band(s,pr.get('title','🗺️ Look at this!'),size=30)

    if kind=='route':
        # лента шагов с пустыми местами плюс полоска картинок словаря внизу
        steps=pr.get('steps',['Start','Stop 1','Stop 2','Stop 3','Destination'])
        # ширина шага считается от их числа: пять остановок маршрута и двенадцать
        # месяцев года должны уместиться в одну и ту же ленту
        n=len(steps); cw=min(1.95,(12.1-(n-1)*0.18)/n); gap=(12.1-n*cw)/max(1,n-1)
        # strip: [] - явный отказ от полоски словаря (на ленте года она лишняя)
        words=[] if pr.get('strip')==[] else (pr.get('strip') or [w for w,_ in vocab][:6])
        # на двенадцати месяцах номер шага дублирует подпись и только мешает
        nums=pr.get('numbers', n<=8)
        ch=1.6 if words else 2.4; top=2.1 if words else 2.9
        card(s,0.9,top+(0.75 if nums else ch/2-0.06),11.5,0.12,fill='C9BFE4',rad=0.02,sh=False)
        for i,st in enumerate(steps):
            x=0.6+i*(cw+gap)
            card(s,x,top,cw,ch,fill=WHITE,rad=0.5)
            if nums:
                text(s,x,top,cw,0.8,[[(str(i+1),26,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
            text(s,x+0.03,top+(0.75 if nums else 0.45),cw-0.06,0.7,
                 [[(st,14 if n<=6 else 12,INK,True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
            text(s,x+0.03,top+ch-0.85,cw-0.06,0.6,[[('______',16 if n<=6 else 11,'9A8FB5',False,BF)]],
                 align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        bx=(SLIDE_W-(6*1.85+5*0.18))/2
        for i,w in enumerate(words[:6]):
            x=bx+i*(1.85+0.18); card(s,x,4.75,1.85,1.65,fill=WHITE,rad=0.12)
            img=pics.get(w)
            if img: fit(s,img,x+0.25,4.85,1.35,1.0)
            text(s,x,5.9,1.85,0.4,[[(w,12,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        text(s,0.6,6.8,12.13,0.5,[[(pr.get('hint','Fill in the steps out loud - use the words below.' if words
             else 'Say one sentence about every step - then pick your best one.'),15,'5A4A7A',True,BF)]],align=PP_ALIGN.CENTER)

    elif kind=='week':
        # расписание на неделю: у каждого свои занятые дни. Без такой сетки
        # «договоритесь о встрече» заканчивается за десять секунд - спорить не о
        # чем, пока не видно, кто когда занят.
        people=pr.get('people') or ['A','B','C','D']
        days=pr.get('days') or ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
        busy=pr.get('busy') or {}
        card(s,0.7,1.5,11.93,4.9,fill=WHITE,rad=0.08)
        x0=3.0; cw=(11.9-(x0-0.7)-0.3)/len(days)
        for k,d in enumerate(days):
            text(s,x0+k*cw,1.62,cw,0.5,[[(d,14,'9A8FB5',True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        rh=min(0.95,3.8/max(1,len(people)))
        for i,who in enumerate(people[:5]):
            y=2.2+i*rh
            card(s,1.0,y,1.9,rh-0.12,fill=PASTELS[pr.get('row_bg','lavender')],rad=0.3,sh=False)
            text(s,1.05,y,1.8,rh-0.12,[[(who,15,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
            for k,d in enumerate(days):
                taken=d in (busy.get(who) or [])
                card(s,x0+k*cw+0.08,y,cw-0.16,rh-0.12,fill='E2D6F2' if taken else 'F4F2F8',rad=0.18,sh=False)
                if taken:
                    text(s,x0+k*cw+0.08,y,cw-0.16,rh-0.12,[[('✖',15,'7C6BA0',True,BF)]],
                         align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        text(s,0.6,6.62,12.13,0.5,[[(pr.get('hint','Crosses are busy days. Find a day that works for everyone - then agree where to go.'),15,'5A4A7A',True,BF)]],align=PP_ALIGN.CENTER)

    elif kind=='image':
        # готовая иллюстрация-реквизит (карта города, лента времени, рамки).
        # Подписи идут НАД картинкой, а не поверх неё: текст на картинке
        # перекрывает рисунок и выглядит как ошибка вёрстки.
        chips=pr.get('chips') or []
        caps=pr.get('captions') or []
        top=2.32 if caps else 1.38
        ih=(4.05 if chips else 4.5) if caps else (4.55 if chips else 5.15)
        src=pr['src']; pic=None
        if os.path.exists(src): pic=fit(s,src,0.7,top,11.93,ih)
        if pic is not None and caps:
            px,py=pic.left/914400.0,pic.top/914400.0
            pw=pic.width/914400.0
            for (txt,fx,_fy) in caps:
                w=min(4.0,max(2.4,pw*0.4))
                x=min(max(0.6,px+pw*fx-w/2),SLIDE_W-0.6-w)
                card(s,x,py-0.72,w,0.62,fill=WHITE,rad=0.3)
                text(s,x,py-0.72,w,0.62,[[(txt,16,HOTPINK,True,TF)]],
                     align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        if chips:
            n=len(chips); cw=min(1.85,(11.9-(n-1)*0.16)/n); gx=(SLIDE_W-(n*cw+(n-1)*0.16))/2
            for i,(label,word) in enumerate(chips):
                x=gx+i*(cw+0.16); card(s,x,6.1,cw,0.72,fill=WHITE,rad=0.3)
                text(s,x+0.04,6.1,cw-0.08,0.72,[[(label,13,HOTPINK,True,TF)]],
                     align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        text(s,0.6,6.92,10.6,0.45,[[(pr.get('hint',''),14,'5A4A7A',True,BF)]],align=PP_ALIGN.CENTER)

    elif kind in ('menu','pricelist'):
        rows=pr['rows']                            # [(слово, цена/размер)]
        card(s,1.5,1.6,10.33,4.9,fill=WHITE,rad=0.1)
        for i,(word,price) in enumerate(rows[:6]):
            r=i//2; c=i%2
            x=1.9+c*5.1; y=1.95+r*1.5
            img=pics.get(word)
            if img: fit(s,img,x,y,1.15,1.15)
            text(s,x+1.3,y+0.1,2.4,0.55,[[(word,17,HOTPINK,True,TF)]],align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.MIDDLE)
            text(s,x+1.3,y+0.62,2.4,0.5,[[(price,16,TEAL,True,BF)]],align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.MIDDLE)
        text(s,0.6,6.8,10.6,0.5,[[(pr.get('hint','Order from this list - and ask how much it is.'),15,'5A4A7A',True,BF)]],align=PP_ALIGN.CENTER)

    elif kind=='scale':
        # бланк опроса: шесть строк и пять колонок под ответы. Опрос без бланка
        # превращается в «кто что крикнул», с бланком класс докладывает цифрами.
        rows=pr.get('rows') or [w for w,_ in vocab][:6]
        card(s,0.7,1.5,11.93,5.0,fill=WHITE,rad=0.08)
        heads=pr.get('heads') or ['1','2','3','4','5']
        x0=5.0; cw=1.42
        text(s,1.0,1.65,3.8,0.5,[[(pr.get('left_title','Quality'),15,'9A8FB5',True,BF)]],anchor=MSO_ANCHOR.MIDDLE)
        for k,h in enumerate(heads):
            text(s,x0+k*cw,1.65,cw,0.5,[[(h,15,'9A8FB5',True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        for i,w in enumerate(rows[:6]):
            y=2.25+i*0.72
            card(s,1.0,y,3.8,0.62,fill=PASTELS[pr.get('row_bg','lavender')],rad=0.3,sh=False)
            text(s,1.1,y,3.6,0.62,[[(w,16,HOTPINK,True,TF)]],anchor=MSO_ANCHOR.MIDDLE)
            for k in range(len(heads)):
                card(s,x0+k*cw+0.12,y,cw-0.24,0.62,fill='F2F0F7',rad=0.2,sh=False)
        text(s,0.6,6.72,12.13,0.5,[[(pr.get('hint','Ask five people, tick a box for every answer - then report the numbers.'),15,'5A4A7A',True,BF)]],align=PP_ALIGN.CENTER)

    elif kind=='wall':
        # стена картинок без подписей: ученик выбирает номер и описывает.
        # Подписи здесь были бы ответом - он должен назвать это сам.
        words=pr.get('words') or [w for w,_ in vocab][:6]
        cols=3; cw=3.75; gap=0.3; gx=(SLIDE_W-(cols*cw+(cols-1)*gap))/2
        for i,w in enumerate(words[:6]):
            r=i//cols; c=i%cols; x=gx+c*(cw+gap); y=1.55+r*2.52
            card(s,x,y,cw,2.4,fill=WHITE,rad=0.12)
            img=pics.get(w)
            if img: fit(s,img,x+0.45,y+0.12,cw-0.9,2.16)
            n=card(s,x+0.1,y+0.1,0.55,0.55,fill=GOLD,rad=0.5)
            text_in_shape(n,str(i+1),16,DARK,True,TF)
        text(s,0.6,6.72,12.13,0.5,[[(pr.get('hint','Pick a number and tell us what you can see.'),15,'5A4A7A',True,BF)]],align=PP_ALIGN.CENTER)
    logo(s)
    return s

def speaker(sl,txt):
    """Заметка в поле «Заметки к слайду» - преподаватель видит её под слайдом
    и в режиме докладчика. Аня, 25.11.2026: инструкции нужны на каждый слайд."""
    if not txt: return
    sl.notes_slide.notes_text_frame.text=txt

def build(cfg,out):
    """Render one deck. cfg schema: see HANDOFF.md §6."""
    import wowspeak_games as G
    import wowspeak_notes as N
    K=cfg.get('kinds') or {}
    lvl=cfg['level']  # 'beg' or 'adv'
    prs=new_presentation()
    def ns(bg): return new_slide(prs,bg)
    T=cfg['theme']; EM=cfg['emoji']
    helpers=[]

    # S1 title
    s=ns(cfg['title_bg'])
    blob(s,0.4,0.6,3.2,BLOB[2]); blob(s,12.8,7.0,3.6,BLOB[1]); blob(s,12.6,0.3,2.4,BLOB[0],35)
    text(s,0.6,0.5,3.0,1.3,[[(EM[0],80,INK,False,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    tw_=min(10.4,3.2+len(T)*0.42); tx=(SLIDE_W-tw_)/2
    card(s,tx,2.2,tw_,1.9,fill=WHITE,rad=0.18)
    text(s,tx,2.3,tw_,1.5,[[(EM[1]+' ',34,HOTPINK,True,BF),(T,36,HOTPINK,True,TF),(' '+EM[2],34,HOTPINK,True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    card(s,3.9,4.45,5.53,0.9,fill=WHITE,rad=0.5)
    text(s,4.0,4.45,5.33,0.9,[[('🗣️ ',20,INK,False,BF),(cfg['subtitle'],22,'7A5C9E',True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    text(s,1.5,5.6,10.3,0.8,[[(' '.join(EM[3]),34,INK,False,BF)]],align=PP_ALIGN.CENTER)
    logo(s); speaker(s,N.TITLE)

    # S2 teacher notes - the slide is reserved here, the text is written at the
    # very end, when the real slide numbers are known (rule 9).
    s_notes=ns(DARK); speaker(s_notes,N.NOTES_SLIDE)

    # S3 mood
    s=ns(PASTELS['blue'])
    blob(s,0.4,7.1,3.0,BLOB[4]); blob(s,13.0,0.4,2.8,BLOB[2])
    band(s,cfg.get('mood_band','😊 How are you today? 😊'),size=34)
    text(s,1.0,1.65,11.3,0.5,[[(cfg['mood_q'],18,'7A5C9E',True,TF)]],align=PP_ALIGN.CENTER)
    moods=cfg['moods']
    n=5; gap=0.35; cw=(11.6-(n-1)*gap)/n; gx=(SLIDE_W-(n*cw+(n-1)*gap))/2; gy=2.5; ch=2.3
    for i,(e,l) in enumerate(moods):
        x=gx+i*(cw+gap); card(s,x,gy,cw,ch,fill=WHITE,rad=0.2)
        text(s,x,gy+0.2,cw,1.1,[[(e,46,INK,False,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        text(s,x,gy+1.4,cw,0.6,[[(l,16,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    logo(s); speaker(s,N.MOOD.get(K.get('mood'),N.MOOD['emoji']))

    # S4 LEAD-IN
    s=ns(PASTELS['yellow'])
    blob(s,0.3,0.4,2.8,BLOB[0]); blob(s,13.1,7.2,3.2,BLOB[3])
    band(s,cfg.get('lead_band','💬 Lead-in – let’s talk! ')+EM[0],size=30)
    card(s,1.2,1.75,10.93,4.95,fill=WHITE,rad=0.06)
    runs=[[('🗨️ ',18,TEAL,True,BF),(cfg.get('lead_hint','Discuss with your teacher:'),19,TEAL,True,TF)]]
    for q,e in cfg['lead_in']:
        runs.append([(e+'  ',15.5,INK,False,BF),(q,15.5,INK,False,BF)])
    text(s,1.6,2.05,10.1,4.4,runs,align=PP_ALIGN.LEFT,sa=8,ls=1.05)
    speaker(s,N.LEAD.get(K.get('lead'),N.LEAD['questions']))
    logo(s)

    # S5 NEW WORDS - the ONLY slide where the pictures carry captions
    s=ns(PASTELS['mint'])
    blob(s,0.4,0.5,3.0,BLOB[1]); blob(s,13.0,7.1,3.0,BLOB[0])
    band(s,cfg['vocab_title'],size=32)
    vocab=cfg['vocab']
    if lvl=='beg':
        cols=3; gap=0.35; cw=(11.4-(cols-1)*gap)/cols; gx=(SLIDE_W-(cols*cw+(cols-1)*gap))/2; gy=1.9; ch=2.3
        for i,(word,img) in enumerate(vocab):
            r=i//cols; c=i%cols; x=gx+c*(cw+gap); y=gy+r*(ch+0.2)
            card(s,x,y,cw,ch,fill=WHITE,rad=0.12)
            if img and os.path.exists(img): fit(s,img,x+0.15,y+0.12,cw-0.3,ch-0.75)
            text(s,x+0.05,y+ch-0.6,cw-0.1,0.5,[[(word,15,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    else:
        cols=3; gap=0.35; cw=(11.7-(cols-1)*gap)/cols; gx=(SLIDE_W-(cols*cw+(cols-1)*gap))/2; gy=1.9; ch=2.3
        for i,(word,defn) in enumerate(vocab):
            r=i//cols; c=i%cols; x=gx+c*(cw+gap); y=gy+r*(ch+0.2)
            card(s,x,y,cw,ch,fill=WHITE,rad=0.1)
            text(s,x+0.1,y+0.2,cw-0.2,0.55,[[(word,18,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
            text(s,x+0.16,y+0.82,cw-0.32,ch-1.0,[[(defn,14,INK,False,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.TOP,ls=1.02)
    logo(s); speaker(s,N.VOCAB_BEG if lvl=='beg' else N.VOCAB_ADV)

    # S6 TALK WITH THE WORDS
    if lvl=='beg':
        s=ns(PASTELS['peach'])
        blob(s,0.4,0.5,3.0,BLOB[3]); blob(s,13.0,7.1,3.0,BLOB[5])
        mini=cfg['mini']
        band(s,mini['title'],size=30)
        card(s,1.4,1.8,10.5,4.9,fill=WHITE,rad=0.06)
        text(s,1.7,2.05,9.9,0.6,[[('🗣️ Say: ',17,TEAL,True,BF),(mini['frame'],17,TEAL,True,TF)]],align=PP_ALIGN.LEFT)
        items=mini['items']
        half=(len(items)+1)//2
        r1=[[(e+'  ',16,HOTPINK,True,BF),(t,16,INK,False,BF)] for t,e in items[:half]]
        r2=[[(e+'  ',16,HOTPINK,True,BF),(t,16,INK,False,BF)] for t,e in items[half:]]
        text(s,1.9,2.9,4.9,3.5,r1,align=PP_ALIGN.LEFT,sa=13,ls=1.05)
        text(s,7.0,2.9,4.7,3.5,r2,align=PP_ALIGN.LEFT,sa=13,ls=1.05)
        logo(s); speaker(s,N.MINI.get(K.get('mini'),N.MINI['finish']))
    else:
        s=ns(PASTELS['peach'])
        blob(s,0.4,0.5,3.0,BLOB[3]); blob(s,13.0,7.1,3.0,BLOB[5])
        band(s,cfg.get('useful_title','💬 Useful language for discussion 🗣️'),size=28)
        gx=1.4; gy=1.95; cw=5.15; ch=2.15; gapx=0.55; gapy=0.35
        for i,(hd,ph) in enumerate(cfg.get('useful') or USEFUL):
            r=i//2; c=i%2; x=gx+c*(cw+gapx); y=gy+r*(ch+gapy)
            card(s,x,y,cw,ch,fill=WHITE,rad=0.1)
            text(s,x+0.25,y+0.2,cw-0.5,0.6,[[(hd,18,HOTPINK,True,TF)]],align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.MIDDLE)
            text(s,x+0.3,y+0.85,cw-0.6,ch-1.0,[[(ph,15,INK,False,BF)]],align=PP_ALIGN.LEFT,anchor=MSO_ANCHOR.TOP,ls=1.1)
        logo(s); speaker(s,N.USEFUL)

    # GAMES (built into the deck; no Wordwall)
    before={sl.slide_id for sl in prs.slides}
    for spec in cfg.get('games',[]):
        was={sl.slide_id for sl in prs.slides}
        helpers+=G.play(prs,spec,cfg)
        note=N.GAMES.get(spec.get('type',''))
        hid_now={sl.slide_id for sl in helpers}
        fresh=[sl for sl in prs.slides if sl.slide_id not in was and sl.slide_id not in hid_now]
        # полная инструкция на первом экране игры, дальше короткая пометка:
        # семь одинаковых абзацев подряд преподаватель просто перестаёт читать
        def _counter(sl):
            """Счётчик «3/6» с самого слайда. Считать раунды по числу новых
            слайдов нельзя: у игры есть ещё финальный экран, и заметка писала
            «round 2 of 7» там, где на экране стояло 2/6."""
            for sh in sl.shapes:
                if not sh.has_text_frame: continue
                m=re.fullmatch(r'(\d+)/(\d+)',sh.text_frame.text.strip())
                if m: return int(m.group(1)),int(m.group(2))
            return None
        for k,sl in enumerate(fresh):
            if k==0: speaker(sl,note)
            else:
                head=re.split(r'[.?]',(note or 'GAME').split('\n')[0])[0].strip()
                c=_counter(sl)
                if c: speaker(sl,f'{head} — round {c[0]} of {c[1]}. Same rules.')
                else: speaker(sl,f'{head} — last screen of the game.')
    hid={sl.slide_id for sl in helpers}
    game_slides=[sl for sl in prs.slides if sl.slide_id not in before and sl.slide_id not in hid]

    # video + discussion
    s=s_video=ns(DARK)
    blob(s,0.3,0.4,2.6,'5A4A7A',50); blob(s,13.0,7.2,3.0,'5A4A7A',50)
    band(s,'🎬 Watch the Video! 🍿',dark=True,size=34)
    vf=cfg.get('video_file')
    if vf and os.path.exists(vf):
        # local file embedded straight into the slide
        s.shapes.add_movie(vf,Inches(3.5),Inches(1.75),Inches(6.33),Inches(2.7),
                           poster_frame_image=cfg.get('video_poster'),mime_type='video/mp4')
    else:
        card(s,3.5,1.75,6.33,2.7,fill='000000',rad=0.05)
        text(s,3.6,1.75,6.13,2.7,[[('🎬',70,'6A5A8A',False,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    url=cfg.get('video_url')
    if url:
        # the link lives on the BUTTON SHAPE, not on a text run
        b=card(s,4.4,4.6,4.53,0.75,fill=GOLD,rad=0.5)
        text_in_shape(b,'▶️  Open the video',18,DARK,True,TF)
        b.click_action.hyperlink.address=url
    runs=[[(cfg.get('video_hint','💬 After watching, discuss:'),16,GOLD,True,TF)]]
    for q,e in cfg['video_qs']:
        runs.append([(e+'  ',14.5,'F2ECFF',False,BF),(q,14.5,'F2ECFF',False,BF)])
    text(s,2.3,5.5,8.73,1.5,runs,align=PP_ALIGN.LEFT,sa=6,ls=1.03)
    logo(s,dark=True); speaker(s,N.VIDEO.get(K.get('video'),N.VIDEO['after']))

    # слайд-реквизит: то, на что ссылается финальное задание
    s_prop=prop_slide(prs,cfg)
    if s_prop is not None: speaker(s_prop,cfg.get('prop_note_en') or N.PROP)

    # MAIN SPEAKING
    if lvl=='beg':
        s=s_speak=ns(PASTELS['lavender'])
        blob(s,0.3,0.4,2.8,BLOB[4]); blob(s,13.1,7.2,3.0,BLOB[1])
        band(s,cfg['speak_title'],size=30)
        card(s,1.4,1.75,10.5,5.0,fill=WHITE,rad=0.06)
        text(s,1.8,2.0,9.8,0.5,[[('💡 ',15,'C2722A',True,BF),(cfg['frame_hint'],15,'C2722A',True,BF)]],align=PP_ALIGN.LEFT)
        runs=[[('• ',18,HOTPINK,True,BF),(fr,18,INK,False,BF)] for fr in cfg['frames']]
        text(s,2.0,2.7,9.4,3.9,runs,align=PP_ALIGN.LEFT,sa=14,ls=1.05)
        logo(s); speaker(s,cfg.get('speak_note_en') or N.SPEAK_BEG)
    else:
        s=s_speak=ns(PASTELS['lavender'])
        blob(s,0.3,0.4,2.8,BLOB[4]); blob(s,13.1,7.2,3.0,BLOB[1])
        d=cfg['disc']
        band(s,'🗣️ '+d['headline'],size=30)
        card(s,1.6,1.7,10.13,1.15,fill='FFF0F7',rad=0.18)
        text(s,1.8,1.7,9.73,1.15,[[(d['statement'],21,HOTPINK,True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
        yy=3.05
        if d.get('options'):
            opts=d['options']; n=len(opts); ow=min(3.2,(10.5-(n-1)*0.4)/n); tot=n*ow+(n-1)*0.4; ox=(SLIDE_W-tot)/2
            for i,op in enumerate(opts):
                x=ox+i*(ow+0.4); card(s,x,yy,ow,0.75,fill=WHITE,rad=0.4)
                text(s,x,yy,ow,0.75,[[(op,16,INK,True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
            yy+=1.0
        card(s,1.6,yy,10.13,6.55-yy,fill=WHITE,rad=0.06)
        runs=[[('📋 ',17,TEAL,True,BF),('Your task:',18,TEAL,True,TF)]]
        for i,tk in enumerate(d['tasks']):
            runs.append([(f'{i+1}. ',16,HOTPINK,True,BF),(tk,16,INK,False,BF)])
        text(s,1.95,yy+0.2,9.4,6.35-yy,runs,align=PP_ALIGN.LEFT,sa=10,ls=1.04)
        logo(s); speaker(s,cfg.get('speak_note_en') or N.SPEAK_ADV)

    # thank you
    s=ns(PASTELS['pink'])
    blob(s,0.4,0.5,3.6,BLOB[1]); blob(s,12.9,7.0,3.8,BLOB[2]); blob(s,12.7,0.4,2.6,BLOB[3],35)
    card(s,2.7,2.6,7.93,2.3,fill=WHITE,rad=0.3)
    text(s,2.8,2.6,7.73,1.5,[[('🎉 ',48,HOTPINK,True,BF),('Thank you!',52,HOTPINK,True,TF),(' '+EM[1],48,HOTPINK,True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    text(s,2.8,3.95,7.73,0.7,[[(cfg['bye'],22,'7A5C9E',True,TF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    text(s,1.5,5.1,10.3,0.8,[[(' '.join(EM[3])+' ✨',40,INK,False,BF)]],align=PP_ALIGN.CENTER)
    logo(s); speaker(s,N.BYE)

    G.finish(prs,helpers)          # service screens go to the very end of the file
    for sl in helpers: speaker(sl,N.SERVICE)
    def pos(sl): return prs.slides.index(sl)+1
    nums=[pos(sl) for sl in game_slides]
    games_txt=(f'{min(nums)}-{max(nums)}' if len(nums)>1 else (str(nums[0]) if nums else '-'))
    render_notes(s_notes,cfg,{'GAMES':games_txt,'VIDEO':str(pos(s_video)),'SPEAKING':str(pos(s_speak)),
                              'PROP':(str(pos(s_prop)) if s_prop is not None else '-'),
                              'SERVICE':(f'{len(prs.slides._sldIdLst)-len(helpers)+1}-{len(prs.slides._sldIdLst)}' if helpers else '-')})
    prs.save(out)
    print('saved',os.path.basename(out),'|',len(prs.slides._sldIdLst),'slides |',
          (f'games {games_txt}, service screens at the end' if nums else 'no games'))
    return prs

def render_notes(s,cfg,tokens):
    """Teacher notes. {GAMES} / {VIDEO} / {SPEAKING} / {SERVICE} in any note text
    are replaced with the real slide numbers, so the notes can never drift."""
    def sub(t):
        for k,v in tokens.items(): t=t.replace('{'+k+'}',v)
        return t
    blob(s,0.3,0.4,2.6,'5A4A7A',50); blob(s,13.0,7.2,3.0,'5A4A7A',50)
    text(s,0.7,0.35,11.9,0.9,[[('🔒 ',30,GOLD,True,BF),('ONLY FOR THE TEACHER!!!!! ',30,GOLD,True,TF),('👩\u200d🏫',30,GOLD,True,BF)]],align=PP_ALIGN.CENTER,anchor=MSO_ANCHOR.MIDDLE)
    card(s,0.7,1.35,11.93,5.4,fill='3A2E55',rad=0.05,sh=False)
    tb=s.shapes.add_textbox(Inches(1.0),Inches(1.5),Inches(11.3),Inches(5.1)); tf=tb.text_frame
    tf.word_wrap=True; tf.vertical_anchor=MSO_ANCHOR.TOP
    tf.margin_left=Pt(4); tf.margin_right=Pt(4); tf.margin_top=Pt(4)
    notes=list(cfg['notes'])
    if cfg.get('games') and not any('{GAMES}' in n.get('label','')+n.get('text','') for n in notes):
        notes.append({'label':f'SLIDES {tokens["GAMES"]}:','text':GAME_NOTE})
    first=True
    for nt in notes:
        p=tf.paragraphs[0] if first else tf.add_paragraph(); first=False
        p.space_after=Pt(5); p.line_spacing=1.0
        r=p.add_run(); r.text=sub(nt['label'])+' '; r.font.size=Pt(11.5); r.font.bold=True; r.font.name=BF; r.font.color.rgb=C(GOLD)
        r=p.add_run(); r.text=sub(nt['text']); r.font.size=Pt(11.5); r.font.name=BF; r.font.color.rgb=C('F2ECFF')
        if nt.get('url'):
            p.add_run().text=' '; lnk(p,nt['url'],nt['url'],11.5,'9EC9FF',BF)
        if nt.get('tail'):
            r=p.add_run(); r.text=sub(nt['tail']); r.font.size=Pt(11.5); r.font.name=BF; r.font.color.rgb=C('F2ECFF')
        if nt.get('red'):
            r=p.add_run(); r.text='  🟥 '+sub(nt['red']); r.font.size=Pt(11.5); r.font.bold=True; r.font.name=BF; r.font.color.rgb=C('FF6B6B')
    logo(s,dark=True)

def text_in_shape(sh,txt,size,col,bold=True,font=TF):
    """Put the text INSIDE the shape - never a separate textbox on top of it
    (a textbox on top swallows the click and kills the centre of the button)."""
    tf=sh.text_frame; tf.word_wrap=True; tf.vertical_anchor=MSO_ANCHOR.MIDDLE
    for m in ('left','right','top','bottom'): setattr(tf,f'margin_{m}',Pt(3))
    p=tf.paragraphs[0]; p.alignment=PP_ALIGN.CENTER
    r=p.add_run(); r.text=txt; r.font.size=Pt(size); r.font.bold=bold; r.font.name=font; r.font.color.rgb=C(col)
    return sh
