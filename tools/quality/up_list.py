"""Список мелких (≤330 px) картинок, стоящих сейчас в тренажёре → up_list.json [url, слово, программа, слов]"""
import json,re,os,sys,subprocess,collections
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from measure import path
F=sys.argv[1]; s=json.load(open(F))['result']; R=json.loads(re.search(r'\[\{"json_agg":(.*)\}\]\s*</untrusted',s,re.S).group(1))
P='https://app.wowteach.ru/trainer/media/'
def loc(u):
    p='/home/user/gp/trainer/media/'+u[len(P):] if u.startswith(P) else ''
    return p if p and os.path.exists(p) else path(u)
if __name__=='__main__':
    miss=[r[0] for r in R if not os.path.exists(loc(r[0]))]; print('всего',len(R),'докачать',len(miss))
    with ThreadPoolExecutor(24) as ex: list(ex.map(lambda u:subprocess.run(['curl','-s','-m','30','-o',path(u),u]),miss))
    out=[]
    for u,t,g,n in R:
        w=max(Image.open(loc(u)).size)
        if w<=330: out.append([u,t,g,n])
    out.sort(key=lambda x:(x[2],x[0])); json.dump(out,open('up_list.json','w'),ensure_ascii=False)
    print(len(out),sum(x[3] for x in out)); print(collections.Counter(x[2] for x in out)); print(collections.Counter(x[0][len(P):].split('/')[0] for x in out))
