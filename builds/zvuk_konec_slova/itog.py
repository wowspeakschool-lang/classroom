import json,glob,re
D={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten'}
def nm(s):
    s=re.sub(r'\[\[.*?\]\]','',s.lower()); s=' '.join(D.get(w.strip('.,!?'),w) for w in s.split()); return re.sub('[^a-z0-9]','',s)
if __name__=='__main__':
    R=[json.loads(l) for k in glob.glob('rasp_*.jsonl') for l in open(k)]
    ok=[];hu=[];plo=[]
    for r in R:
        t,a,b=nm(r['t']),nm(r['do']),nm(r['po'])
        if b==t or r['do']=='-': ok.append(r)
        elif a==b: ok.append(r)          # слышится так же, как до чистки
        elif a==t: hu.append(r)          # было верно - стало хуже
        else: plo.append(r)              # и до, и после не узнано
    print(len(R),'ok',len(ok),'huzhe',len(hu),'neyasno',len(plo))
    for n,X in(('HUZHE',hu),('NEYASNO',plo)):
        print(n); print('; '.join(f"{r['t']} [{r['do']} > {r['po']}]" for r in sorted(X,key=lambda r:r['t'].lower())))
