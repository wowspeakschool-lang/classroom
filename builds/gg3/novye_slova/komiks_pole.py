# Обрезка белых полей у комиксов (29.12.2026): стоят в payload.material - картинка блока в «расставь реплики» не выше 260 px, кадры мелкие.
from PIL import Image
import numpy as np
M='/home/user/classroom/media/gg3/'
for f in ['u1/komiks_mama','u2/komiks_magazin','u3/komiks_papa','u4/komiks_telefon','u7/komiks_myach']:
    a=Image.open(M+f+'.webp').convert('RGB'); x=np.asarray(a).min(2)<243
    r=np.where(x.mean(1)>.3)[0]; c=np.where(x.mean(0)>.3)[0]
    a.crop((int(c[0])-6,int(r[0])-6,int(c[-1])+7,int(r[-1])+7)).save(M+f+'_v2.webp',quality=90)
