from PIL import Image, ImageFilter
import numpy as np
A=np.load('rez/cake8.npy').astype(float); B=A.copy()
cream=A[340:346,208:214].reshape(-1,4).mean(0); cream[3]=255
for y in range(262,349):
    for x in range(227,270):
        X=(x-60)*4; Y=(y-230)*4
        plat=590+(Y-160)*.52                          # край платья
        krem=230+(394+(X-690)*.13)/4                  # верх крема
        if y<krem:
            lim=max(plat,672) if Y<330 else max(plat,664)
            k=min(1,max(0,(lim-X)/6+.5)); B[y,x,3]=A[y,x,3]*k
            f=min(1,max(0,krem-y))
            if f<1 and x>=232: B[y,x]=cream*(1-f)+B[y,x]*f if k>.5 else cream; B[y,x,3]=255*(1-f) if k<=.5 else 255
        elif x>=233 and x<=256:
            t=max(0,(x-253)/4); B[y,x]=cream*(1-t)+A[y,x]*t if y>340 else cream; B[y,x,3]=255
im=Image.fromarray(B.clip(0,255).astype('uint8')); im.save('rez/cake7.png')
def z(m): 
    o=Image.new('RGB',m.size,'white'); o.paste(m,(0,0),m); return o.crop((60,230,300,400)).resize((960,680),Image.LANCZOS)
o=Image.new('RGB',(1500,700),'white'); o.paste(z(im),(0,0)); f=Image.new('RGB',im.size,'white'); f.paste(im,(0,0),im); o.paste(f.resize((450,677)),(1000,10)); o.save('c7.png')
