"""Кнопка Skip вместо бледной стрелки → в New Year 4–6, 7–9, 10–12 и во всех Halloween (Анна, «213 ок»). Разовый патч."""
import re, glob
CSS = ('.nav-skip{font-family:var(--disp,var(--ui));font-weight:800;font-size:19px;line-height:1;color:#2b2350;background:#fff;border:none;border-radius:999px;height:44px;padding:0 24px;'
       'cursor:pointer;pointer-events:auto;box-shadow:0 4px 0 rgba(0,0,0,.28);transition:transform .1s}.nav-skip:hover{background:#fff3c4}.nav-skip:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(0,0,0,.28)}'
       '@media(max-width:560px){.nav-skip{font-size:16px;padding:0 15px}}\n')
def patch(p):
    s = open(p).read()
    s, n = re.subn(r'<button class="(?:nav-arrow|arrow)" id="navFwd"[^>]*>(?:&#8594;|→)</button>', '<button class="nav-skip" id="navFwd" title="Пропустить задание">Skip</button>', s)
    assert n == 1, (p, n)
    if '.nav-skip{' not in s:
        m = re.search(r'^\.(?:nav-arrow|arrow)\{', s, re.M)
        if m: s = s[:m.start()] + CSS + s[m.start():]
    # строка «Навигация» во вшитом плане Halloween
    s = s.replace('← → — назад / пропустить', '← — назад, Skip — пропустить задание').replace('стрелки ← → внизу экрана — вернуться или пропу', '← и Skip внизу экрана — вернуться или пропу')
    open(p, 'w').write(s); print(p, 'css' if '.nav-skip{' in s else 'css из Halloween')
for p in sorted(glob.glob('lessons/halloween/*.html')) + [f'builds/newyear/{k}/template.html' for k in ('4-6', '7-9', '10-12')]: patch(p)
for k in ('4-6', '7-9', '10-12'):
    p = f'builds/newyear/{k}/plan_data.py'; s = open(p).read()
    for a, b in [('Стрелка <b>→</b> внизу', 'Кнопка <b>Skip</b> внизу'), ('стрелкой →', 'кнопкой Skip'), ('или сразу →.', 'или сразу Skip.'), ("('→',", "('Skip',"), ('<b>→</b> внизу пропускает', '<b>Skip</b> внизу пропускает'),
                 ('<b>→</b> пропускает', '<b>Skip</b> пропускает'), ('ещё → — дальше', 'ещё Skip — дальше'), ('← и → возвращают', '← и Skip возвращают')]: s = s.replace(a, b)
    open(p, 'w').write(s); print(p, [x[:60] for x in re.findall(r'.{30}→.{20}', s)])
p = 'builds/newyear/plan_v2.py'; s = open(p).read()
s = s.replace("DL_VER_LESSON = {'7-9_beginners': '_v4'}", "DL_VER_LESSON = {'4-6': '_v4', '7-9_beginners': '_v5', '7-9_advanced': '_v4', '10-12_beginners': '_v4', '10-12_advanced': '_v4'}"); open(p, 'w').write(s)
