"""Скачанные с Диска листы (tool-results/*blob*.png) → scratchpad/d28/<код>_<лист>.png, узнаём по размеру файла. Печатает, чего не хватает."""
import json,glob,os,shutil
B='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd'; D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/d28/'; os.makedirs(D,exist_ok=True)
MAP={'vocabulary_01-11':'10-2','vocabulary_01-08':'10-3','vocabulary_01-10':'10-4','travel_vocabulary_01-06':'10-5А','vocabulary_01-06':'10-5Б','food_health_01-06_v2':'10-6А','vocabulary_wink_wholesome':'10-6Б'}
O=json.load(open('/home/user/classroom/tools/audit/drive_1228.json'))
S={v[1]:(MAP.get(k,k),int(t[5:7])) for k,d in O.items() for t,v in d.items()}
for p in glob.glob(B+'/**/*blob*.png',recursive=True):
    s=S.get(os.path.getsize(p))
    if s and not os.path.exists(q:=f'{D}{s[0]}_{s[1]:02d}.png'): shutil.copy(p,q)
miss=[f'{c}_{n:02d}' for c,n in S.values() if not os.path.exists(f'{D}{c}_{n:02d}.png')]
print('есть',len(S)-len(miss),'нет',len(miss),miss[:12])
