"""Озвучка слов тренажёра: Эмма (Kokoro bf_emma, Apache 2.0, выбор Анны 29.12.2026), после каждого слова точка — как в домашках.
Папка голоса с kokoro.onnx и voices.bin — Эмма; иначе — Piper en_GB-alba-medium (отвергнут: неразборчив на одиночных словах).
python trainer_tts.py main.json <папка голоса> <куда> [часть/всего] → <slug>.mp3; двойное чтение — <slug>--<метка>.mp3.
Правила VARIANTS повторены в платформе, src/features/trainer/speech.ts: меняете здесь — меняйте там."""
import json,re,sys,os,subprocess,unicodedata,numpy as np
# чтение, которое голос по умолчанию угадывает неверно: слово → фонемы
WORD={'live':'lˈɪv','use':'jˈuːz','tear':'tˈeə','graduate':'ɡɹˈædʒuːˌeɪt','estimate':'ˈɛstɪmˌeɪt','decrease':'dɪkɹˈiːs','increase':'ɪnkɹˈiːs','insult':'ɪnsˈʌlt','export':'ɪkspˈɔːt','progress':'pɹəɡɹˈɛs','separate':'sˈɛpəɹˌeɪt','abuse':'ɐbjˈuːz','décor':'dˈeɪkɔː','decor':'dˈeɪkɔː'}
# слово: [(регулярка перевода, метка, фонемы)] — второе чтение
VARIANTS={'live':[('эфир','air','lˈaɪv')],'lead':[('свинец','metal','lˈɛd')],'content':[('доволь','happy','kəntˈɛnt')],'present':[('дарить|представл','verb','pɹɪzˈɛnt')],
 'project':[('демонстр|проец|представл','verb','pɹədʒˈɛkt')],'graduate':[('выпускник','noun','ɡɹˈædʒuːət')],'contrast':[('сравнивать','verb','kəntɹˈɑːst')],'contract':[('сужаться','verb','kəntɹˈækt')],
 'permit':[('разрешать','verb','pəmˈɪt')],'record':[('записывать','verb','ɹɪkˈɔːd')],'suspect':[('подозревать','verb','səspˈɛkt')],'transfer':[('перевозить|передавать','verb','tɹænsfˈɜː')],'transport':[('перевозить','verb','tɹænspˈɔːt')]}
# внутри фраз
PHRASE=[(r'^live (abroad|high|on)\b','live','lˈɪv'),(r'^use your','use','jˈuːz'),(r'^object to','object','ɒbdʒˈɛkt'),(r'^Present it|^present plays','present','pɹɪzˈɛnt'),(r'^record (an|bird)','record','ɹɪkˈɔːd'),
 (r'^tear ','tear','tˈeə'),(r'^graduate from','graduate','ɡɹˈædʒuːˌeɪt'),(r'^blazing row','row','ɹˈaʊ'),(r'^Excuse me','Excuse','ɪkskjˈuːz')]
def slug(t):
    t=''.join(c for c in unicodedata.normalize('NFD',t) if not '\u0300'<=c<='\u036f'); return re.sub(r'[^A-Za-z0-9]+','-',t).strip('-')
def spoken(t):
    s=t.replace('’',"'").replace('®','').replace('£6.00','six pounds').replace('+ ing','I N G').replace('...',' ').replace('…',' ')
    s=re.sub(r"\b(sb|smb)\.?('s)?(?!\w)",lambda m:'somebody'+(m[2] or ''),s); s=re.sub(r'\b(sth|smth)\b\.?','something',s); s=re.sub(r'\betc\b\.?','etcetera',s)
    s=re.sub(r'(\d) ?(pm|am)\b',r'\1 \2',s); s=re.sub(r'\b(pm|am)\b(?=[ ?.!]|$)',lambda m:' '.join(m[1].upper()),s) if re.search(r'\d',s) else s
    s=re.sub(r'\bSt\.? (?=[A-Z])','Saint ',s).replace('P.E.','P E').replace('I.T.','I T').replace('Ms','Miz').replace('B & B','B and B').replace(' & ',' and ').replace('3d','three D').replace('CO2','C O 2').replace('MP3','M P 3')
    s=re.sub(r'\b(AD|CD|DJ|DVD|ICT|ID|IT|PC|PDA|PE|PSHE|TV|UK|USA|USB|DC)\b',lambda m:' '.join(m[1]),s).replace('OK','okay')
    s=re.sub(r' ?/ ?',', ',s); s=re.sub(r'\ba, (the|two)\b',r'\1',s) if s.startswith('a, ') else s
    for rx,w,p in PHRASE:
        if re.search(rx,t): s=re.sub(r'\b'+w+r'\b',f'[[{p}]]',s,count=1)
    if t in WORD: s=f'[[{WORD[t]}]]'
    s=re.sub(r'\s+',' ',s); s=re.sub(r'\s+([.,!?])',r'\1',s); s=re.sub(r'^[—\s,.]+|[—\s,]+$','',s); s=re.sub(r'\.\.+','.',s)
    return s if s[-1] in '.!?' else s+'.'
def jobs(M):
    J={}
    for t in M:
        k=slug(t); x=spoken(t)
        if k in J and J[k]!=x: print('СТОЛКНУЛИСЬ',k,'|',J[k],'|',x)
        J.setdefault(k,x)
        for _,tag,p in VARIANTS.get(t,[]): J[f'{k}--{tag}']=f'[[{p}]].'
    return J
def engine(voice,speed=1.1):
    if os.path.exists(f'{voice}/kokoro.onnx'):
        from kokoro_onnx import Kokoro
        k=Kokoro(f'{voice}/kokoro.onnx',f'{voice}/voices.bin'); ph=lambda s: k.tokenizer.phonemize(s,'en-gb') if s.strip() else ''
        def say(x):
            if '[[' not in x: return k.create(x,voice='bf_emma',speed=speed,lang='en-gb')[0]
            o=[p if i%2 else ph(p.strip()) if re.search(r'\w',p) else p.strip() for i,p in enumerate(re.split(r'\[\[(.*?)\]\]',x))]
            return k.create(re.sub(r' +([.,!?])',r'\1',' '.join(q for q in o if q)),voice='bf_emma',speed=speed,lang='en-gb',is_phonemes=True)[0]
        return say,24000
    from piper_tts import PiperVoice
    t=PiperVoice.load(f'{voice}/en_GB-alba-medium.onnx'); return (lambda x:np.concatenate([c.audio_float_array for c in t.synthesize(x)])),t.config.sample_rate
def main():
    M,voice,dst=json.load(open(sys.argv[1])),sys.argv[2],sys.argv[3]; a,b=(int(x) for x in (sys.argv[4] if len(sys.argv)>4 else '1/1').split('/')); os.makedirs(dst,exist_ok=True)
    say,sr=engine(voice); J=sorted(jobs(M).items())[a-1::b]; bad=[]
    for k,x in J:
        p=f'{dst}/{k}.mp3'
        if os.path.exists(p): continue
        w=say(x); m=np.abs(w).max()
        i=np.where(np.abs(w)>.015*m)[0]; w=w[max(0,i[0]-int(.04*sr)):i[-1]+int(.08*sr)]/m*.85; n=int(.02*sr); w[-n:]*=np.linspace(1,0,n)
        d=len(w)/sr
        if d<.25 or d>1.2+.13*len(x): bad.append((k,round(d,2)))
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','48k',p],input=w.astype('float32').tobytes(),check=True)
    print(a,len(J),'странная длина',bad[:40])
if __name__=='__main__': main()
