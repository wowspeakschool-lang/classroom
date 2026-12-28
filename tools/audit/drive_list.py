"""Список картинок сегодняшней папки «тренажер» на Диске: папка → лист → id. Собирается из ответов поиска в транскрипте. → drive_1228.json"""
import json,re,collections
B='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd'
S=open(B+'/tool-results/mcp-Google_Drive-search_files-wfolchimmmmj.txt').read()
for l in open(B+'.jsonl'):
    if 'googledrive://' in l and '2026-12-28T06:' in l: S+=l.replace('\\"','"')
F={}
for m in re.finditer(r'"createdTime":"2026-12-28T06:[^{]*?\{\}[^{]*?"fileSize":"(\d+)","id":"([\w-]+)".*?"mimeType":"image/png".*?"parentId":"([\w-]+)".*?"title":"([^"]+)"',S): F[m[2]]=(m[3],m[4],int(m[1]))
D={}
for m in re.finditer(r'"id":"([\w-]+)","inheritedPermissionsDisabled":false,"mimeType":"application/vnd.google-apps.folder".{0,400}?"title":"([^"]+)"',S): D[m[1]]=m[2]
O=collections.defaultdict(dict)
for i,(p,t,s) in F.items(): O[D.get(p,p)][t]=[i,s]
json.dump(O,open('/home/user/classroom/tools/audit/drive_1228.json','w'),ensure_ascii=False,indent=0)
print(len(F)); [print(k,len(v),sorted(v)) for k,v in sorted(O.items())]
