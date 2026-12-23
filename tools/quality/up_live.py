import json,sys,subprocess,collections
from concurrent.futures import ThreadPoolExecutor
F=[x[1] for x in json.load(open(f'x2_{sys.argv[1]}.json'))]
g=lambda f:subprocess.run(['curl','-s','-o','/dev/null','-m','20','-w','%{content_type}',f'https://app.wowteach.ru/trainer/media/x2/{f}?t={sys.argv[2]}'],capture_output=True,text=True).stdout
with ThreadPoolExecutor(24) as ex: print(collections.Counter(ex.map(g,F)))
