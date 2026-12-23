"""Этап 12: картинки data: из базы → файлы trainer/media/db/<md5>.webp, байт в байт. Источник — кэш проверки, сверка по md5 с базой."""
import json,re,hashlib,glob,os,shutil,sys
R='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/tool-results/toolu_01Dt6Yun9Svopd9xqfCSD89K.txt'
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'
s=json.load(open(R))['result']; L=json.loads(re.search(r'(\[\{"n":.*\}\])\s*</untrusted',s,re.S).group(1))[0]['l']
have={hashlib.md5(open(f,'rb').read()).hexdigest():f for f in glob.glob(C+'data_*')}
miss=[i for h,i,c in L if h not in have]; print(len(L),sum(c for *_,c in L),'есть',len(L)-len(miss),'нет',len(miss)); print(','.join(map(str,miss)))
if not miss and '--copy' in sys.argv:
    for d in('/home/user/wowspeak-platform/public/trainer/media/db/','/home/user/gp/trainer/media/db/'):
        os.makedirs(d,exist_ok=True); [shutil.copyfile(have[h],d+h+'.webp') for h,*_ in L]; print(d,len(os.listdir(d)),sum(os.path.getsize(d+f) for f in os.listdir(d))/1e6)
