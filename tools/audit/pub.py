"""Публикация модуля (из папки модуля): python3 ../pub.py <префикс> [пропустить №,…] → media/fixes + map.json [[id,файл]]"""
import json,glob,shutil,os,sys
P=json.load(open('plan.json')); pre=sys.argv[1]; SK={int(x) for x in sys.argv[2].split(',')} if len(sys.argv)>2 else set(); v=[]
for n,i in enumerate(P['ids'],1):
    if n in SK: continue
    f=glob.glob(f'out/{pre}{n:03d}_*')[0]
    for d in('/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/'): shutil.copy(f,d)
    v+=[[k,os.path.basename(f)] for k in i]
json.dump(v,open('map.json','w')); print(len(v),len({b for a,b in v}))
