"""Генерация картинок этапа 11. python3 gen.py <папка куда> <имя> [имя…]   (или «all»)
Задания - jobs.py: имя -> dict(p=промпт, ref=[файлы media], w, h, seed). С ref - flux-2-klein-4b (по образцу), без - flux-1-schnell."""
import sys,os,json,base64,re,io,uuid,urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__)); root=os.path.abspath(here+'/../../..')
ACC=re.search(r'[0-9a-f]{32}',open(root+'/tools/cf_gen.py').read())[0]; U=f'https://api.cloudflare.com/client/v4/accounts/{ACC}/ai/run/'
sys.path.insert(0,here); from jobs import J
def png(p):
    im=Image.open(p if p[0]=='/' else root+'/media/'+p).convert('RGBA'); bg=Image.new('RGBA',im.size,'white'); bg.alpha_composite(im); im=bg.convert('RGB'); im.thumbnail((512,512),Image.LANCZOS)
    s=Image.new('RGB',(max(im.size),)*2,'white') if not J.get('_nopad') else im
    s.paste(im,((s.width-im.width)//2,(s.height-im.height)//2)); b=io.BytesIO(); s.save(b,'PNG'); return b.getvalue()
def run(a):
    n,out=a; j=J[n]
    if j.get('ref'):
        B=uuid.uuid4().hex; f=[('prompt',j['p']),('width',str(j.get('w',1024))),('height',str(j.get('h',1024)))]+([('seed',str(j['seed']))] if 'seed' in j else [])
        d=b''.join(f'--{B}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k,v in f)
        for i,r in enumerate(j['ref']): d+=f'--{B}\r\nContent-Disposition: form-data; name="input_image_{i}"; filename="{i}.png"\r\nContent-Type: image/png\r\n\r\n'.encode()+png(r)+b'\r\n'
        d+=f'--{B}--\r\n'.encode(); m,ct='@cf/black-forest-labs/flux-2-klein-4b','multipart/form-data; boundary='+B
    else: m,ct='@cf/black-forest-labs/flux-1-schnell','application/json'; d=json.dumps({'prompt':j['p'],'steps':8,**({'seed':j['seed']} if 'seed' in j else {})}).encode()
    try:
        r=json.load(urllib.request.urlopen(urllib.request.Request(U+m,data=d,headers={'Authorization':'Bearer dummy','Content-Type':ct}),timeout=100))
        open(f'{out}/{n}.jpg','wb').write(base64.b64decode(r['result']['image'])); return n,'ok'
    except urllib.error.HTTPError as e: return n,f'{e.code} {e.read()[:160]}'
    except Exception as e: return n,repr(e)[:160]
if __name__=='__main__':
    out=sys.argv[1]; os.makedirs(out,exist_ok=True); L=[k for k in J if k[0]!='_'] if sys.argv[2]=='all' else sys.argv[2:]
    with ThreadPoolExecutor(6) as p:
        for r in p.map(run,[(n,out) for n in L]): print(*r,flush=True)
