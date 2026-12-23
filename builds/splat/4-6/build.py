"""Splat 4–6 «Пингвинёнок и Дракоша»: template.html → lessons/splat/4-6.html (картинки и звук из хранилища)
и, если задан аргумент, автономный файл для проверки: python3 build.py <куда.html> <папка с 4 mp3>."""
import re, sys, json, base64, os
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(D + '/../../..')
B = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
t = open(D + '/template.html').read()
sys.path[:0] = [R + '/builds/newyear', D]
import plan_v2, plan_data
P = plan_data.data(); TH = R + '/media/splat/plan/4-6/'; FILE = 'splat_healthy_smile_4-6_v3'
def plan_page(th, dl):
    P['dl'] = dl
    return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>План урока — {P["title"]}</title></head><body style="margin:0;background:#f6f8fc;color:#1d2a50;font:15px/1.5 \'Segoe UI\',Arial,sans-serif">'
            '<div style="max-width:1240px;margin:0 auto;padding:20px 16px">' + plan_v2.render(P, th) + '</div></body></html>')
js = lambda h: json.dumps(h, ensure_ascii=False).replace('</', '<\\/')
MED = R + '/media/splat/4-6/'
names = {f[:-5] for f in os.listdir(MED) if f.endswith('.webp')}
used = {n for n in names if re.search(r"['\"]%s['\"]" % n, t)}
os.makedirs(R + '/lessons/splat', exist_ok=True)
open(R + '/lessons/splat/4-6.html', 'w').write(t.replace("/*PLAN*/''", js(plan_page(B + 'site/media/splat/plan/4-6/', B + 'site/lessons/splat/plans/' + FILE))).replace('@@M@@', B + 'site/media/splat/4-6/').replace('@@A@@', B + 'splat/4-6/'))
print('картинок в уроке', len(used), '| не используются:', sorted(names - used))
if len(sys.argv) > 2:
    b64 = lambda p, m: 'data:%s;base64,%s' % (m, base64.b64encode(open(p, 'rb').read()).decode())
    s = re.sub(r'@@M@@(logo_\w+)\.webp', lambda m: b64(MED + m[1] + '.webp', 'image/webp'), t)
    s = s.replace('/*IMG*/null', json.dumps({n: b64(MED + n + '.webp', 'image/webp') for n in sorted(used)}))
    s = s.replace('/*AUD*/null', json.dumps({w: b64(f'{sys.argv[2]}/{w}.mp3', 'audio/mpeg') for w in ('tooth', 'toothbrush', 'toothpaste', 'cup')}))
    h = plan_page('@@TH@@', '@@DL@@')
    h = re.sub(r'@@TH@@(\w+)\.webp', lambda m: b64(TH + m[1] + '.webp', 'image/webp') if os.path.exists(TH + m[1] + '.webp') else '', h)
    for e, m in (('docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'), ('pdf', 'application/pdf')):
        f = f'{R}/lessons/splat/plans/{FILE}.{e}'
        if os.path.exists(f): h = h.replace(f'"@@DL@@.{e}" download', f'"{b64(f, m)}" download="Healthy Smile 4-6 — план.{e}"')
    s = s.replace("/*PLAN*/''", js(h))
    open(sys.argv[1], 'w').write(s); print('автономный', len(s) // 1024, 'КБ')
