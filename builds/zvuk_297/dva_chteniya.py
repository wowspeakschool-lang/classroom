import json,re
from piper import PiperVoice
V=PiperVoice.load('../zvuk/alba.onnx')
R=json.load(open('../vsezv/rows.json'));print(len(R))
W=r'\b(live|read|close|closed|wind|tears?|bow|use|used|lead|minute|present|record|object|row|content|wound|sow|dove|bass|polish|refuse|excuse|perfect|hoo?ray|hurray)\b'
S={}
for r in R:
    x=(r[9] or '').strip()
    if x and re.search(W,x,re.I): S.setdefault(x,set()).add(f'{r[0]} ю{r[1]} {r[2]} б{r[5]}')
P={}
for x,m in S.items():
    for s in re.split(r'(?<=[.!?])\s+',x):
        if re.search(W,s,re.I): P.setdefault(s,set()).update(m)
for s in sorted(P,key=lambda s:(re.search(W,s,re.I).group(0).lower(),s)):
    print(re.search(W,s,re.I).group(0).lower(),'|',s[:70],'|',' '.join(''.join(p) for p in V.phonemize(s))[:80],'|',len(P[s]),sorted(P[s])[0])
