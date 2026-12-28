import json,subprocess,collections
from concurrent.futures import ThreadPoolExecutor
F=sorted({b for _,b in json.load(open('map28.json'))})
g=lambda f:(f,subprocess.run(['curl','-s','-o','/dev/null','-m','20','-w','%{content_type}',f'https://app.wowteach.ru/trainer/media/fixes/{f}?3'],capture_output=True,text=True).stdout)
with ThreadPoolExecutor(32) as ex: R=list(ex.map(g,F))
print(collections.Counter(t for _,t in R),[f for f,t in R if t!='image/webp'][:10])
