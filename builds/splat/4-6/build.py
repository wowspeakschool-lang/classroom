"""Splat 4–6 «Пингвинёнок и Дракоша»: template.html → lessons/splat/4-6.html (картинки и звук из хранилища)
и, если задан аргумент, автономный файл для проверки: python3 build.py <куда.html> <папка с 4 mp3>."""
import re, sys, json, base64, os
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(D + '/../../..')
B = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
t = open(D + '/template.html').read()
MED = R + '/media/splat/4-6/'
names = {f[:-5] for f in os.listdir(MED) if f.endswith('.webp')}
used = {n for n in names if re.search(r"['\"]%s['\"]" % n, t)}
os.makedirs(R + '/lessons/splat', exist_ok=True)
open(R + '/lessons/splat/4-6.html', 'w').write(t.replace('@@M@@', B + 'site/media/splat/4-6/').replace('@@A@@', B + 'splat/4-6/'))
print('картинок в уроке', len(used), '| не используются:', sorted(names - used))
if len(sys.argv) > 2:
    b64 = lambda p, m: 'data:%s;base64,%s' % (m, base64.b64encode(open(p, 'rb').read()).decode())
    s = re.sub(r'@@M@@(logo_\w+)\.webp', lambda m: b64(MED + m[1] + '.webp', 'image/webp'), t)
    s = s.replace('/*IMG*/null', json.dumps({n: b64(MED + n + '.webp', 'image/webp') for n in sorted(used)}))
    s = s.replace('/*AUD*/null', json.dumps({w: b64(f'{sys.argv[2]}/{w}.mp3', 'audio/mpeg') for w in ('tooth', 'toothbrush', 'toothpaste', 'cup')}))
    open(sys.argv[1], 'w').write(s); print('автономный', len(s) // 1024, 'КБ')
