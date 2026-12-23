"""Публикация партии: python3 up_pub.py tag "Go Getter" … → media/x2/, x2_<tag>.json [[старый url, файл]]; лист 12 случайных 512."""
import sys,json,shutil,random
from PIL import Image
from up_check import O,name
g=sys.argv[2:]; L=[x for x in json.load(open('up_list.json')) if x[2] in g]; import os
SK=set(json.load(open('up_skip.json'))) if os.path.exists('up_skip.json') else set(); L=[x for x in L if x[0] not in SK]
for d in('/home/user/wowspeak-platform/public/trainer/media/x2/','/home/user/gp/trainer/media/x2/'):
    os.makedirs(d,exist_ok=True); [shutil.copy(O+name(x[0]),d) for x in L]
json.dump([[x[0],name(x[0])] for x in L],open(f'x2_{sys.argv[1]}.json','w')); print(len(L),sum(x[3] for x in L))
random.seed(3); S=Image.new('RGB',(2048,1536),(165,200,230))
for i,x in enumerate(random.sample(L,12)): im=Image.open(O+name(x[0])).convert('RGBA'); S.paste(im,(i%4*512,i//4*512),im)
S.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/r.jpg',quality=88)
