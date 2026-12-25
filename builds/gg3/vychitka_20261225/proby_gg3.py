# -*- coding: utf-8 -*-
"""Страница для выбора произношения: слушаем варианты, отмечаем, копируем ответ."""
import base64, subprocess, os, json, shutil

# (слово, пояснение, [(файл-источник, подпись)]). Вариант 1 — запись, которая стоит на платформе сейчас.
NABOR = [('cashier', 'кассир', [('cashier.mp3', 'как сейчас в уроке'), ('cashier_2.wav', 'британский голос, чуть иначе'), ('cashier_3.wav', 'британский голос, ещё вариант')]), ('card', 'банковская карта', [('card.mp3', 'как сейчас в уроке'), ('card_2.wav', 'американский голос'), ('card_3.wav', 'британский голос, новая запись')]), ('queue', 'очередь', [('queue.mp3', 'как сейчас в уроке'), ('queue_2.wav', 'британский голос, новая запись'), ('queue_3.wav', 'американский голос')]), ('app', 'приложение', [('app.mp3', 'как сейчас в уроке'), ('app_2.wav', 'американский голос'), ('app_3.wav', 'американский голос, чуть иначе')]), ('a cold', 'простуда', [('a_cold.mp3', 'как сейчас в уроке'), ('a_cold_2.wav', 'американский голос'), ('a_cold_3.wav', 'американский голос, чуть иначе')]), ('earache', 'боль в ухе', [('earache.mp3', 'как сейчас в уроке'), ('earache_2.wav', 'американский голос'), ('earache_3.wav', 'американский голос, чуть иначе')]), ('toothache', 'зубная боль', [('toothache.mp3', 'как сейчас в уроке'), ('toothache_2.wav', 'американский голос'), ('toothache_3.wav', 'британский голос, чуть иначе')]), ('peel', 'чистить от кожуры', [('peel.mp3', 'как сейчас в уроке'), ('peel_2.wav', 'американский голос'), ('peel_3.wav', 'американский голос, чуть иначе')]), ('add', 'добавлять', [('add.mp3', 'как сейчас в уроке'), ('add_2.wav', 'американский голос'), ('add_3.wav', 'американский голос, чуть иначе')]), ('mix', 'смешивать', [('mix.mp3', 'как сейчас в уроке'), ('mix_2.wav', 'британский голос, новая запись'), ('mix_3.wav', 'американский голос')]), ('bake', 'печь', [('bake.mp3', 'как сейчас в уроке'), ('bake_2.wav', 'британский голос, новая запись'), ('bake_3.wav', 'американский голос')]), ('a pot', 'кастрюля', [('a_pot.mp3', 'как сейчас в уроке'), ('a_pot_2.wav', 'американский голос'), ('a_pot_3.wav', 'британский голос, новая запись')]), ('a bowl', 'миска', [('a_bowl.mp3', 'как сейчас в уроке'), ('a_bowl_2.wav', 'американский голос'), ('a_bowl_3.wav', 'американский голос, чуть иначе')])]

def mp3_base64(istochnik, mp3):
    """Выбранный файл уйдёт в урок как есть, поэтому mp3 делаем один раз и храним."""
    if istochnik.endswith('.mp3'):
        shutil.copy(istochnik, mp3)
    else:
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', istochnik,
                        '-codec:a', 'libmp3lame', '-q:a', '2', mp3], check=True)
    return base64.b64encode(open(mp3, 'rb').read()).decode()

os.makedirs('varianty', exist_ok=True)
bloki = []
for slovo, beda, opisaniya in NABOR:
    varianty = []
    for i, (fayl, opis) in enumerate(opisaniya, 1):
        mp3 = 'varianty/%s_%d.mp3' % (slovo.replace(' ', '_'), i)
        varianty.append(
            '<div class="v">'
            '<button class="play" data-a="a_%s_%d">▶</button>'
            '<label><input type="radio" name="%s" value="%d"> '
            '<b>%d.</b> %s</label>'
            '<audio id="a_%s_%d" src="data:audio/mpeg;base64,%s"></audio>'
            '</div>' % (slovo, i, slovo, i, i, opis, slovo, i, mp3_base64(fayl, mp3)))
    bloki.append(
        '<section><h2>%s <span class="beda">%s</span></h2>%s'
        '<div class="net"><label><input type="radio" name="%s" value="0"> '
        'ни один не подходит</label></div></section>'
        % (slovo, beda, ''.join(varianty), slovo))

html = """<!doctype html>
<html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Произношение GG3</title>
<style>
 :root { --fon:#FBFAF8; --ramka:#E8E4DE; --text:#2B2724; --seryy:#857F78; --akcent:#2F6F4E; }
 body { margin:0; padding:24px 16px 120px; background:var(--fon); color:var(--text);
        font:16px/1.5 -apple-system, "Segoe UI", Roboto, sans-serif; }
 .obertka { max-width:680px; margin:0 auto; }
 h1 { font-size:22px; margin:0 0 6px; }
 .podzag { color:var(--seryy); font-size:15px; margin:0 0 22px; }
 section { background:#fff; border:1px solid var(--ramka); border-radius:12px;
           padding:14px 16px; margin-bottom:14px; }
 h2 { font-size:19px; margin:0 0 10px; }
 .beda { font-size:14px; font-weight:400; color:var(--seryy); }
 .v { display:flex; align-items:center; gap:10px; padding:5px 0; }
 .v label { flex:1; cursor:pointer; }
 .net { padding-top:6px; border-top:1px dashed var(--ramka); margin-top:8px;
        color:var(--seryy); font-size:15px; }
 button.play { border:1px solid var(--ramka); background:#F7F5F2; border-radius:8px;
               width:38px; height:34px; font-size:15px; cursor:pointer; }
 button.play:active { background:#ECE8E2; }
 .itog { position:fixed; left:0; right:0; bottom:0; background:#fff;
         border-top:1px solid var(--ramka); padding:12px 16px; }
 .itog .obertka { display:flex; gap:10px; align-items:center; }
 #stroka { flex:1; font:15px ui-monospace, Menlo, Consolas, monospace;
           padding:9px 10px; border:1px solid var(--ramka); border-radius:8px;
           background:#F7F5F2; color:var(--text); }
 #kopi { background:var(--akcent); color:#fff; border:0; border-radius:8px;
         padding:10px 16px; font-size:15px; cursor:pointer; white-space:nowrap; }
 @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
   --fon:#1B1A18; --ramka:#36332F; --text:#F2EFEA; --seryy:#A8A29A; --akcent:#4E9B73; }
   :root:not([data-theme="light"]) section, :root:not([data-theme="light"]) .itog { background:#232120; }
   :root:not([data-theme="light"]) button.play, :root:not([data-theme="light"]) #stroka { background:#2C2A28; color:#F2EFEA; }
 }
</style></head><body><div class="obertka">
<h1>Как произносить слова в Go Getter 3</h1>
<p class="podzag">Тринадцать слов из карточек. Нажмите ▶, послушайте варианты и отметьте тот, что звучит правильно.
Внизу соберётся строка с номерами — её можно скопировать и прислать в чат.</p>
__BLOKI__
</div>
<div class="itog"><div class="obertka">
  <input id="stroka" readonly value="282 ">
  <button id="kopi">Скопировать</button>
</div></div>
<script>
 document.querySelectorAll('button.play').forEach(function (b) {
   b.addEventListener('click', function () {
     document.querySelectorAll('audio').forEach(function (a) { a.pause(); a.currentTime = 0; });
     document.getElementById(b.dataset.a).play();
   });
 });
 var slova = __SLOVA__;
 function sobrat() {
   var chasti = [];
   slova.forEach(function (s) {
     var v = document.querySelector('input[name="' + s + '"]:checked');
     if (v) chasti.push(s + ' ' + (v.value === '0' ? 'ни один' : v.value));
   });
   document.getElementById('stroka').value = '282 ' + chasti.join(', ');
 }
 document.querySelectorAll('input[type=radio]').forEach(function (r) {
   r.addEventListener('change', sobrat);
 });
 document.getElementById('kopi').addEventListener('click', function () {
   var p = document.getElementById('stroka');
   p.select(); p.setSelectionRange(0, 999);
   try { document.execCommand('copy'); } catch (e) {}
   if (navigator.clipboard) { navigator.clipboard.writeText(p.value).catch(function () {}); }
   var b = document.getElementById('kopi'), t = b.textContent;
   b.textContent = 'Скопировано'; setTimeout(function () { b.textContent = t; }, 1500);
 });
</script></body></html>
"""
html = html.replace('__BLOKI__', '\n'.join(bloki))
html = html.replace('__SLOVA__', json.dumps([s for s, _, _ in NABOR]))
put = 'Произношение GG3 — 13 слов.html'
open(put, 'w', encoding='utf-8').write(html)
print('готово: %s, %d КБ' % (put, len(html.encode()) // 1024))
