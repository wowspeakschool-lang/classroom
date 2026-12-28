"""Тексты для ElevenLabs: один файл записи на голос, реплики двух уроков Splat через паузу 2,5 с (Анна, 23.12.2026).
Ключ реплики — как в zvuk.py (a: 7–9 advanced, b: 10–12 advanced). Запуск: python3 ozvuchka_eleven.py <куда.html>; нарезка — по паузам + сверка распознаванием."""
import importlib.util, sys, os, html, json
D = os.path.dirname(os.path.abspath(__file__))
def Z(d):
    s = importlib.util.spec_from_file_location('z' + d.replace('-', ''), f'{D}/{d}/zvuk.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return {k: v[1] for k, v in m.Z.items()}
A, B = Z('7-9a'), Z('10-12a')
B |= {'pha0': 'Mmm! Let me try it. Aah, aah!', 'thi4': 'Thank you! I will never steal again!'}
# файл, кто, какой голос, что взять, реплики
G = [('v1_editor', 'Редактор новостей и продавец в магазине', 'мужчина 50+, громкий, смешной, быстро паникует', 'Bill', ['a:ed1', 'a:ed2', 'a:ed3', 'a:ed4', 'a:ed5', 'a:ed6', 'b:sel1', 'b:sel2']),
('v2_dentist', 'Стоматолог и бутылка воды', 'молодая женщина, добрая, улыбается', 'Sarah', ['a:den0', 'a:den1', 'a:den2', 'a:den3', 'a:den4', 'a:bw']),
('v3_scientist', 'Учёный в лаборатории, бутылка молока и мистер Аддис', 'молодой мужчина, увлечённый, чуть чудак', 'Will', ['a:sci0', 'a:sci1', 'a:sci2', 'a:sci3', 'a:bm', 'b:add1', 'b:add2']),
('v4_coach', 'Тренер', 'женщина, бодрая, спортивная', 'Laura', ['a:co0', 'a:co1']),
('v5_rocky', 'Блогер Рокки и бутылка сока', 'парень 20 лет, хвастун, как у видеоблогеров', 'Liam', ['a:bl0', 'a:bl1', 'a:bl2', 'a:bl3', 'a:bl4', 'a:bl5', 'a:bl6', 'a:bl7', 'a:bj', 'a:bj2']),
('v6_director', 'Директор музея', 'женщина 60+, британка, интеллигентная', 'Alice', ['b:dir1', 'b:dir2', 'b:dir3', 'b:dir4', 'b:dir5', 'b:dir6']),
('v7_machine', 'Машина времени и два робота', 'мужчина, ровный спокойный голос. Эффект робота добавлю сам', 'Daniel', ['b:mach1', 'b:mach2', 'b:mach3', 'b:mach4', 'b:rob1', 'b:rob2']),
('v8_merchant', 'Торговец из Вавилона и актёр-фараон', 'мужчина 45+, хитрый, театральный', 'Callum', ['b:mer1', 'b:mer2', 'b:mer3', 'b:mer4', 'b:pha0', 'b:pha1']),
('v9_scribe', 'Египетский писец', 'мужчина 30 лет, мягкий, дружелюбный', 'Eric', ['b:scr1', 'b:scr2', 'b:scr3', 'b:scr4', 'b:scr5', 'b:scr6']),
('v10_master', 'Китайский мастер и вор из будущего', 'мужчина 50+, низкий спокойный голос', 'Brian', ['b:mas1', 'b:mas2', 'b:thi1', 'b:thi2', 'b:thi3', 'b:thi4']),
('v11_kid', 'Мальчик Тим (звонок в эфир) и розовый робот', 'ребёнок или очень молодой высокий голос', 'Jessica', ['a:call', 'b:rob3'])]
used = [k for g in G for k in g[4]]
assert len(used) == len(set(used)) and {'a:' + k for k in A} | {'b:' + k for k in B} == set(used), {'a:' + k for k in A} | {'b:' + k for k in B} ^ set(used)
get = lambda k: (A if k[0] == 'a' else B)[k[2:]]
P = '\n\n<break time="2.5s" />\n\n'
if __name__ == '__main__':
    cards = ''.join(f'''<section><h2>{i}. {html.escape(w)}</h2><p><b>Какой голос:</b> {t}. <b>Попробуйте:</b> {v}. <b>Реплик:</b> {len(ks)}. <b>Назовите файл:</b> <code>{f}.mp3</code></p>
<textarea readonly rows="{min(16, 3 * len(ks))}">{html.escape(P.join(get(k) for k in ks))}</textarea><button>Скопировать</button></section>''' for i, (f, w, t, v, ks) in enumerate(G, 1))
    open(sys.argv[1], 'w').write('''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Озвучка Splat для ElevenLabs</title><style>
body{font:17px/1.5 system-ui,sans-serif;max-width:820px;margin:0 auto;padding:20px 16px 60px;background:#f4f6fb;color:#1b2440}h1{font-size:26px;margin:.2em 0}h2{font-size:20px;margin:0 0 6px}section,.how{background:#fff;border-radius:14px;padding:16px 18px;margin:16px 0;box-shadow:0 2px 10px rgba(20,40,90,.08)}p{margin:.3em 0 .7em}textarea{width:100%;box-sizing:border-box;font:15px/1.45 ui-monospace,monospace;border:1px solid #cfd7ea;border-radius:10px;padding:10px;background:#fafbff;color:inherit}button{margin-top:8px;font:600 16px system-ui;background:#4333a8;color:#fff;border:0;border-radius:10px;padding:10px 18px;cursor:pointer}button.ok{background:#1f9d57}code{background:#eef1fa;padding:2px 6px;border-radius:6px}ol{margin:.3em 0;padding-left:1.3em}</style></head><body>
<h1>Озвучка Splat для ElevenLabs</h1><p>Breaking News (7–9 advanced) и The Time Machine (10–12 advanced): ''' + f'{len(G)} голосов, {len(used)} реплик.' + '''</p><div class="how"><b>Как записать</b><ol><li>Модель — <b>Multilingual v2</b>: она понимает паузы в тексте.</li><li>Скорость — около <b>0.9</b>, чтобы дети успевали.</li><li>Выбрать голос, вставить текст целиком, скачать один mp3 и назвать, как написано в карточке.</li><li>Прислать файлы в чат. На реплики я их нарежу сам.</li></ol><p>Имена голосов — это стандартные голоса ElevenLabs, предлагаю на пробу. Нравится другой — берите его, важен только характер.</p></div>''' + cards + '''
<script>document.querySelectorAll('section button').forEach(b=>b.onclick=()=>{const t=b.previousElementSibling;t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(()=>document.execCommand('copy'));b.textContent='Скопировано';b.classList.add('ok')})</script></body></html>''')
    print(len(G), 'голосов', len(used), 'реплик')
