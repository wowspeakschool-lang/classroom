"""Строгая проверка: какое из похожих слов ближе к записи. margin>0 — модель слышит нужное слово увереннее любого соседа."""
import sys,json,re,subprocess,itertools,os,numpy as np,ctranslate2
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
W='sat sit set sip sap tap tip top pit pat pot pet pin pan pen tin ten tan dog dig dug pig big bag map mop man men nut net not cat cut cot kit kid cap cup cub red rod sun son run ran rat hat hot hut hit hen hop hug leg log lag bus bun bed bad bud bat jam jet job fun fin fan van vet vat wet web win wig wag box fox fix six zip zap yes yet yum quiz quit ship sheep shop chop chip chin thin this fish dish wish much such bath bat bad bone boon cube cute tape tap take type bike bake bite kite kit cake cage home hole hope hop nine pine time tree three free moon noon moan car cat card cart book look boot food foot park bark dark green cool star cook good see hum rob rub pit bit bid fat fit mat mad nap'.split()
W=list(dict.fromkeys(W))
def near(w):  # соседи: та же длина и одна другая буква, либо плюс-минус одна
    r=[]
    for x in W:
        if x==w: continue
        if len(x)==len(w) and sum(a!=b for a,b in zip(x,w))==1 or abs(len(x)-len(w))==1 and any((a[:i]+a[i+1:])==b for a,b in ((max(x,w,key=len),min(x,w,key=len)),) for i in range(len(a))): r.append(x)
    return r
class S:
    def __init__(s,name='small.en',th=2):
        s.m=WhisperModel(name,compute_type='int8',cpu_threads=th); s.t=Tokenizer(s.m.hf_tokenizer,False)
    def enc(s,a16):
        a=np.concatenate([np.zeros(3000,np.float32),a16,np.zeros(8000,np.float32)]); f=s.m.feature_extractor(a); from faster_whisper.audio import pad_or_trim
        return s.m.encode(pad_or_trim(f))
    def lp(s,e,texts):
        out=[]
        for t in texts:
            tk=s.t.encode(' '+t.capitalize()+'.'); r=s.m.model.align(e,s.t.sot_sequence,[tk],100)[0]; out.append(float(np.mean(np.log(np.maximum(r.text_token_probs[:len(tk)-1] or r.text_token_probs,1e-9)))*max(1,len(tk)-1)))
        return out
    def margin(s,a16,w,opts=()):
        n=list(dict.fromkeys([*opts,*near(w)])); n=[x for x in n if x!=w]; e=s.enc(a16); L=s.lp(e,[w]+n)
        if not n: return L[0],L[0],''
        k=int(np.argmax(L[1:])); return L[0]-L[1+k],L[0],n[k]
def rd(f):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).copy()
if __name__=='__main__':
    s=S(); k,n=int(sys.argv[1]),int(sys.argv[2])
    for g,w,u,f in json.load(open('../hw/hw.json'))[k::n]:
        m,l,x=s.margin(rd('../hw/'+f),w); print(f'{m:6.2f} {l:6.2f} {g} {w} ~ {x}',flush=True)
