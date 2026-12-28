"""Сверка подписей на листах с планом: python3 ocr28.py 10-2 … — печатает только расхождения."""
import sys,json,re,subprocess,difflib,io,os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/d28/'
P={x['code']:x for x in json.load(open('s1011_plan.json'))}
def words(p):
    im=Image.open(p).convert('RGBA'); w=Image.new('RGB',im.size,'white'); w.paste(im,(0,0),im); b=io.BytesIO(); w.save(b,'PNG')
    t=subprocess.run(['tesseract','-','-','--psm','11','-l','eng'],input=b.getvalue(),capture_output=True,env={**os.environ,'OMP_THREAD_LIMIT':'1'}).stdout.decode(errors='ignore')
    return im.size,[re.sub(r'[^a-z]','',l.lower()) for l in t.split('\n') if len(re.sub(r'[^A-Za-z]','',l))>2]
def job(a):
    c,s=a; p=f'{D}{c}_{s:02d}.png'
    if not os.path.exists(p): return c,s,None,['НЕТ ФАЙЛА']
    sz,W=words(p); J=''.join(W); bad=[]
    for t,_ in P[c]['terms'][(s-1)*10:s*10]:
        k=re.sub(r'[^a-z]','',t.lower())
        if k in J: continue
        k2=re.sub(r'[^a-z]','',re.sub(r'\(.*?\)','',t.lower()))
        if k2 and k2 in J: continue
        if not difflib.get_close_matches(k,W,1,.72): bad.append(t)
    return c,s,sz,(bad+['| прочитано:']+W if bad else [])
if __name__=='__main__':
    J=[(c,s) for c in sys.argv[1:] for s in range(1,-(-len(P[c]['terms'])//10)+1)]
    with ThreadPoolExecutor(4) as ex: R=list(ex.map(job,J))
    print({r[2] for r in R}); [print(r[0],r[1],r[3]) for r in R if r[3]]; print('листов',len(R),'чистых',sum(not r[3] for r in R))
