"""Озвучка режима «Не читает» 7–9: тексты с экрана → nr_texts.json {текст: [ключ, голос, что произносим]} и mp3.
Тексты собирает обход урока (nrmiss_*.json, строки как на экране). venv/bin/python nr_zvuk.py <папка pip> <7-9a|7-9b> <куда mp3> <файлы с текстами…>"""
import sys, json, re, hashlib, os
from concurrent.futures import ProcessPoolExecutor as T
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D); import golosa
N = 'k:af_heart@0.9'  # проба распознаванием 23.12: 19 из 20; Emma добавляет хвост («toothbrush-y»), у alba soap звучит как soup
def norm(t):
    t = re.sub(r'<[^>]+>|[✓✗]', ' ', t).replace('\u00a0', ' ').split('·')[0]; t = re.sub(r'[“”"]', '', t).replace('’', "'").replace('‘', "'")
    return re.sub(r' ([.,!?])', r'\1', re.sub(r'\s+', ' ', t)).strip().lower()
SKIP = re.compile(r'^(← games|hm …|hello, |only water …|\d+ points|\d new stories)|^[^a-z]*$')
OV = {"what does the expert say? you should / shouldn't …": 'What does the expert say?', "you should … / you shouldn't …": "Should, or shouldn't?", "where do you want to go? let's go to …!": 'Where do you want to go?', "i think it's a …!": 'Is it a fact, or a myth?',
      "i think it's a fact / a myth!": "Is it a fact, or a myth?", 'i think the … is lying!': 'Which bottle is lying?', "look! is it true? yes, it is! / no, it isn't!": 'Look! Is it true?', 'find six funny mistakes! there is … / there are …': 'Find six funny mistakes!',
      "what are your names? / what's your team's name?": 'What are your names?', "fact or myth? i think it's a …!": 'Is it a fact, or a myth?', "say it fast! you should … / you shouldn't …": "Say it fast! Should, or shouldn't?", 'say: yes! / no!': 'Say yes, or no!', "good evening! i'm": "Good evening! I'm", 'go! go! →': 'Go! Go!', '← go back!': 'Go back!'}
def tts(n, t):
    if n in OV: return OV[n]
    t = re.sub(r'<[^>]+>|[✓✗“”"]', ' ', t).replace('’', "'").split('·')[0]; t = re.sub(r'^You … ', '', t.strip()); t = t.replace(' + ', ' and ').replace(' — ', ', ').replace('…', '')
    t = re.sub(r'\s+', ' ', t).strip(); t = t[0].upper() + t[1:]
    return t if t[-1] in '.!?' else t + '.'
def job(a): golosa.one(*a)
if __name__ == '__main__':
    P, d, o, *fs = sys.argv[1:]; Z = golosa.load(d); have = {norm(t).strip('.'): k for k, (v, t) in Z.items() if k[:2] in ('w_', 'n0', 'n1', 'n2', 'n3')}
    f = f'{D}/{d}/nr_texts.json'; R = {}
    if '+' in fs: fs.remove('+'); R = json.load(open(f))
    for x in fs:
        for n, t in json.load(open(x)).items():
            n = norm(t)
            if SKIP.search(n) or n in R: continue
            if n.strip('.') in have: R[n] = [have[n.strip('.')], '', '']; continue
            v = N; s = tts(n, t); R[n] = ['x' + hashlib.md5((v + s).encode()).hexdigest()[:8], v, s]
    json.dump(R, open(f, 'w'), ensure_ascii=False, indent=0); os.makedirs(o, exist_ok=True)
    J = sorted({(P, v, s, f'{o}/{k}.mp3') for k, v, s in R.values() if v and not os.path.exists(f'{o}/{k}.mp3')})
    print(d, 'текстов', len(R), 'синтез', len(J), flush=True)
    with T(4) as e: list(e.map(job, J, chunksize=6))
