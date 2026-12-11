"""Какой лист Spotlight 10 на картинке: tesseract читает чёрные подписи, лист — с наибольшим числом совпавших слов.
python3 identify.py <папка> → drive_map.json {файл: [msg, k]}; неуверенные печатает."""
import os, sys, json, re
import numpy as np
from PIL import Image
import pytesseract
D = sys.argv[1]
SH = json.load(open('all_sheets.json'))
def norm(w): return re.sub(r"[^a-z']", '', w.lower())
res = {}
for f in sorted(os.listdir(D)):
    if not f.endswith('.png'): continue
    im = Image.open(os.path.join(D, f)).convert('RGBA')
    wb = Image.new('RGBA', im.size, (255, 255, 255, 255)); wb.alpha_composite(im)
    a = np.array(wb.convert('RGB')).astype(int)
    txt = Image.fromarray(np.where(a.max(2) < 70, 0, 255).astype('uint8'))
    words = set(norm(w) for w in pytesseract.image_to_string(txt, config='--psm 11').split())
    words.discard('')
    best = []
    for s in SH:
        toks = [norm(w) for t in s['terms'] for w in t.split() if len(norm(w)) > 2]
        sc = sum(1 for w in set(toks) if w in words) / max(1, len(set(toks)))
        best.append((sc, s['msg'], s['k']))
    best.sort(reverse=True)
    res[f] = [best[0][1], best[0][2]]
    if best[0][0] < 0.5 or best[0][0] - best[1][0] < 0.2:
        print('UNSURE', f, best[:3])
json.dump(res, open('drive_map.json', 'w'), indent=0)
print('ok', len(res))
