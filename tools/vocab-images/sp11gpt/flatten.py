"""Листы без настоящей прозрачности, но с полупрозрачным фоном (альфа ~205, как 006 = 2.1):
накладываем на белый и делаем непрозрачными — дальше режется по «светлое у края». Переприменяемый."""
import sys, os
import numpy as np
from PIL import Image
D = sys.argv[1]
for f in sorted(os.listdir(D)):
    if not f.endswith('.png'): continue
    im = Image.open(os.path.join(D, f)).convert('RGBA'); a = np.array(im)
    if (a[..., 3] < 24).mean() < 0.2 and a[..., 3].min() < 250:
        bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
        bg.convert('RGB').convert('RGBA').save(os.path.join(D, f)); print('flat', f)
