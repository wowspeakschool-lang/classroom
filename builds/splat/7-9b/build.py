"""Splat 7–9 beginners «Breaking News»: файлы ../7-9a + упрощения patch.py → lessons/splat/7-9_beginners.html;
с аргументами — автономный файл: python3 build.py <куда.html> <папка с mp3>."""
import re, sys, json, base64, os
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(D + '/../../..')
B = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; A = D + '/../7-9a/'; rd = lambda f: open(A + f).read()
sys.path.insert(0, D); import patch
BODY = '''<body><div id="bdrop"></div><div id="stage"><div id="load"><div class="logo"><span class="sk"></span><span class="x">×</span><span class="ws"></span></div><b>BREAKING NEWS</b><div class="bar"><i></i></div></div>
<div id="layer"></div>
<div id="top"><div class="logo"><span class="sk"></span><span class="x">×</span><span class="ws"></span></div>
<div id="hud"><span class="hud oa off" id="hAir"><i></i><b style="font-weight:400"></b></span><span class="hud off" id="hCoin"><img src="@@COIN@@" alt=""><b>0</b></span><span class="hud off" id="hTooth">@@TOOTH@@<b></b></span></div>
<div id="tr"><button class="tb" id="bPlan" title="План урока"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 10h7M8.5 14h7M8.5 18h4"/></svg>План</button><button class="tb" id="bFull" title="На весь экран"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div></div>
<div id="pageno"><button id="bPrev" title="назад">←</button><span></span></div><div id="navR"><button class="btn w" id="bSkip" title="Пропустить задание">Skip</button><button class="btn" id="bNext">Next</button></div></div>
<script>
'''
VT = json.dumps({k: v[0] for k, v in json.load(open(D + '/nr_texts.json')).items()}, ensure_ascii=False) if os.path.exists(D + '/nr_texts.json') else '{}'
js = patch.core(rd('core.js')) + rd('fx.js') + rd('../find.js') + rd('../nr.js').replace('/*VT*/{}', VT) + patch.scenes(rd('scenes.js')) + patch.tail(rd('tail.js'))
MED = R + '/media/splat/7-9a/'; names = sorted(f[:-5] for f in os.listdir(MED) if f.endswith('.webp') and not f.startswith('logo_'))
used = [n for n in names if re.search(r"['\"]%s['\"]" % n, js) or n.split('_')[0] in ('boy', 'girl')]
tooth = re.search(r"const TOOTH='(.*?)';", js)[1]
t = rd('head.html').replace('/*FIND*/', rd('../find.css') + rd('../nr.css') + open(D + '/extra.css').read()) + BODY.replace('@@TOOTH@@', tooth) + js.replace('/*ALL*/[]', json.dumps(used)) + '\n</script></body></html>\n'
plan = ''
if os.path.exists(D + '/plan_data.py'):
    sys.path[:0] = [R + '/builds/newyear', D]; import plan_v2, plan_data
    P = plan_data.data(); TH = R + '/media/splat/plan/7-9b/'; FILE = 'splat_healthy_smile_7-9_beginners_v2'
    def plan_page(th, dl):
        P['dl'] = dl
        return ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>План урока — ' + P['title'] + '</title></head><body style="margin:0;background:#f6f8fc;color:#1d2a50;font:15px/1.5 \'Segoe UI\',Arial,sans-serif"><div style="max-width:1240px;margin:0 auto;padding:20px 16px">' + plan_v2.render(P, th) + '</div></body></html>')
    plan = 1
jsn = lambda h: json.dumps(h, ensure_ascii=False).replace('</', '<\\/')
o = t.replace("/*PLAN*/''", jsn(plan_page(B + 'site/media/splat/plan/7-9b/', B + 'site/lessons/splat/plans/' + FILE)) if plan else "''")
open(R + '/lessons/splat/7-9_beginners.html', 'w').write(o.replace('@@COIN@@', '@@M@@coin.webp').replace('@@M@@', B + 'site/media/splat/7-9a/').replace('@@A@@', B + 'splat/7-9b/'))
print('картинок', len(used), '| лишние:', sorted(set(names) - set(used)))
if len(sys.argv) > 2:
    b64 = lambda p, m: 'data:%s;base64,%s' % (m, base64.b64encode(open(p, 'rb').read()).decode())
    s = re.sub(r'@@M@@(logo_\w+|bg_studio)\.webp', lambda m: b64(MED + m[1] + '.webp', 'image/webp'), t).replace('@@COIN@@', b64(MED + 'coin.webp', 'image/webp'))
    s = s.replace('/*IMG*/null', json.dumps({n: b64(MED + n + '.webp', 'image/webp') for n in used})).replace('/*AUD*/null', json.dumps({f[:-4]: b64(sys.argv[2] + '/' + f, 'audio/mpeg') for f in os.listdir(sys.argv[2]) if f.endswith('.mp3')}))
    if plan:
        h = re.sub(r'@@TH@@(\w+)\.webp', lambda m: b64(TH + m[1] + '.webp', 'image/webp') if os.path.exists(TH + m[1] + '.webp') else '', plan_page('@@TH@@', '@@DL@@'))
        for e, m in (('docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'), ('pdf', 'application/pdf')):
            f = f'{R}/lessons/splat/plans/{FILE}.{e}'
            if os.path.exists(f): h = h.replace(f'"@@DL@@.{e}" download', f'"{b64(f, m)}" download="Breaking News 7-9 beginners — план.{e}"')
        s = s.replace("/*PLAN*/''", jsn(h))
    open(sys.argv[1], 'w').write(s); print('автономный', len(s) // 1024, 'КБ')
