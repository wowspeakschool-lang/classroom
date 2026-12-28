"""Прозрачные места внутри предметов: python3 find.py → cand.json [[файл, слов, слово, перевод, доля дыр, частей]].
Дыра = прозрачное, отрезанное от края, если сузить щели на 5 px. Листы с настоящим альфа-каналом (ChatGPT) пропускаем."""
import json,re,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import label,binary_dilation,distance_transform_edt
M='/home/user/gp/trainer/media/'
def pockets(al,gap=5):
    H,W=al.shape; t=al<90; d=distance_transform_edt(np.pad(t,1,constant_values=True))[1:-1,1:-1]; core=t&(d>gap)
    lab,_=label(np.pad(core,1,constant_values=True)); lab=lab[1:-1,1:-1]; out=np.bincount(lab.ravel()); edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))
    # полностью замкнутые
    l2,_=label(np.pad(t,1,constant_values=True)); l2=l2[1:-1,1:-1]; o0=label(np.pad(t,1,constant_values=True))[0][0,0]
    enc=t&(l2!=o0); pk=np.zeros_like(t)
    outer=label(np.pad(core,1,constant_values=True))[0][0,0]
    inn=core&(lab!=outer)
    if inn.any(): 
        dg=distance_transform_edt(~inn); do=distance_transform_edt(~(core&(lab==outer))); pk=t&(dg<=gap+1.5)&(dg<do)
    pk|=enc; l3,n=label(pk); s=np.bincount(l3.ravel()); keep=np.zeros_like(pk)
    for i in range(1,n+1):
        if s[i]>=.0009*H*W: keep|=l3==i
    return keep,int((s[1:]>=.0009*H*W).sum())
def f(x):
    try: a=np.array(Image.open(M+x[0]).convert('RGBA'))[...,3]
    except FileNotFoundError: return x+[-1,0]
    k,n=pockets(a); return x+[round(float(k.mean()),4),n]
if __name__=='__main__':
    s=json.load(open('/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/tool-results/mcp-Supabase-execute_sql-lbztxrcswntx.txt'))['result']; a=s.index('[{"json_agg'); L=json.loads(s[a:s.rindex(']')+1])[0]['json_agg']
    tr=re.compile(r'^fixes/(s9m|s9b|s10|s11|d1_|c1_|c2_|td_|redo)'); A=[x for x in L if not tr.match(x[0])]; print(len(L),'проверяем',len(A))
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(f,A,chunksize=40))
    C=[r for r in R if r[5]]; json.dump(sorted(C,key=lambda r:-r[4]),open('cand.json','w'),ensure_ascii=False); print('нет файла',sum(r[4]<0 for r in R),'кандидатов',len(C))
    import collections; print(collections.Counter(r[0].split('/')[0] for r in C)); print(np.percentile([r[4] for r in C],[10,25,50,75,90]))
