"""Ручная вырезка: python3 crop_one.py лист.png x0 y0 x1 y1 out.png — фон от краёв рамки, без подписи."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import label
sys.path.insert(0, '../../vocab-images'); from lib import to_square
p, x0, y0, x1, y1, out = sys.argv[1], *map(int, sys.argv[2:6]), sys.argv[6]
a = np.array(Image.open(p).convert('RGBA').crop((x0, y0, x1, y1))).astype(int)
al = a[..., 3:4] / 255; rgb = a[..., :3] * al + 255 * (1 - al)
light = (rgb.min(2) > 215) & (rgb.max(2) - rgb.min(2) < 18)
lab, _ = label(light); edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
fg = ~np.isin(lab, list(edge)); ys, xs = np.where(fg)
crop = np.dstack([rgb, np.where(fg, 255, 0)]).astype('uint8')[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
to_square(Image.fromarray(crop, 'RGBA'), size=512, pad=12).save(out)
