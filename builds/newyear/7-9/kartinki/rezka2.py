"""Вторая партия New Year 7–9 (03.12.2026): улица, колокольчики, морозное окно, сугробы."""
import sys
sys.argv=[sys.argv[0],'/dev/null']
exec(open('/home/user/classroom/builds/newyear/7-9/kartinki/rezka1.py').read().split('# сцены')[0])
exec('def runs'+open('/home/user/classroom/builds/newyear/7-9/kartinki/rezka1.py').read().split('def runs')[1].split("cut(SRC+'/55")[0])
B='/tmp/claude-0/-home-user-classroom/804eac6d-911f-5112-b4f5-c1e3887b7b56/scratchpad/b2/'
from PIL import ImageChops
a=Image.open(B+'0.webp').convert('RGB'); b=Image.open(B+'1.webp').convert('RGB').resize(a.size)
print('street diff share>40',(np.asarray(ImageChops.difference(a,b).convert('L'))>40).mean().round(3))
save(a,'street_closed',84); save(b,'street_open',84)
save(Image.open(B+'3.webp').convert('RGB'),'frost_window',84)
cut(B+'2.webp',rows=2,names=['bell_gold','bell_silver','bell_red','bell_blue','bell_green','bell_purple'])
cut(B+'4.webp',rows=2,names=['drift_1','drift_2','drift_3','drift_4','drift_5','drift_6'])
