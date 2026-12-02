"""Проверка озвучки распознаванием: что синтез на самом деле произнёс.

Готовый mp3 (текст звучит дважды) распознаётся Whisper (small.en) и сравнивается со сценарием по словам.
Слова, которые распознаватель услышал иначе или не услышал, помечаются как подозрительные.
Это подсказка, а не приговор: распознаватель тоже ошибается, решает человек на слух.

Запуск: <python с piper и faster-whisper> check_audio.py <папка piper>
Результат: audio_check.json (для страницы proverka_audio.html)
"""
import difflib, json, os, re, subprocess, sys, tempfile

PIPER_DIR = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
from faster_whisper import WhisperModel

PIPER = os.path.join(PIPER_DIR, 'venv', 'bin', 'piper')
MODEL = os.path.join(PIPER_DIR, 'en_GB-alba-medium.onnx')
SAY = {'IT': 'I T', 'PE': 'P E', 'UK': 'U K', 'TV': 'T V', 'DJ': 'D J', 'MP3': 'M P three'}
wm = WhisperModel('small.en', device='cpu', compute_type='int8')
norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
NUM = {'1933': 'nineteen thirty three'}

out = []
for g in range(5, 10):
    d = json.load(open(os.path.join(HERE, f'g{g}.json')))
    slow = 1.15 if g <= 6 else 1.05
    lis = [s for s in d['sections'] if s['id'] == 'listening'][0]
    for i, t in enumerate(lis['tasks'], 1):
        text = t['script']
        tts = re.sub(r'\b(' + '|'.join(SAY) + r')\b', lambda m: SAY[m.group(1)], text)
        with tempfile.TemporaryDirectory() as tmp:
            w16 = os.path.join(tmp, 'b.wav')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(HERE, 'audio', f'g{g}_l{i}.mp3'),
                            '-ar', '16000', '-ac', '1', w16], check=True)
            import wave, numpy as np
            with wave.open(w16) as wf:
                pcm = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
            # wav передаём массивом: av в этой среде не открывает файлы (несовместимая версия)
            # каждый проход распознаём отдельно: на склейке двух проходов Whisper терял начало
            half = int((len(pcm) / 16000 - 4) / 2 * 16000)
            heard_words = []
            for part in (pcm[:half + 8000], pcm[half + 4 * 16000 - 8000:]):
                segs, _ = wm.transcribe(part, language='en', beam_size=5, word_timestamps=True)
                heard_words += [w for s in segs for w in s.words]
        heard = ' '.join(w.word.strip() for w in heard_words)
        # слова сценария с позициями; сравниваем нормализованные
        toks1 = re.findall(r"\S+", text)
        toks = toks1 * 2  # в файле текст звучит дважды
        a = [norm(x) for x in toks]
        hb = []
        for w in heard_words:
            for p in norm(w.word).split() or ['']:
                hb.append(p)
            if '£' in w.word:
                hb.append('pounds')
        # аббревиатуры и числа в сценарии сравниваем с тем, как их произносят
        a_cmp = []
        for x in a:
            up = x.upper()
            if up in SAY: a_cmp.append(SAY[up].lower().replace(' ', ''))
            elif x in NUM: a_cmp.append(NUM[x].replace(' ', ''))
            else: a_cmp.append(x)
        b_cmp = [x for x in hb if x]
        # распознаватель пишет числа цифрами и склеивает «it is» в «it's» — приводим к одному виду
        from num2words import num2words
        def spell(x):
            m = re.fullmatch(r'(\d+)(st|nd|rd|th)?', x)
            if not m: return x
            n = int(m.group(1))
            w = num2words(n, to='ordinal' if m.group(2) else 'cardinal')
            if 1100 <= n <= 2099 and not m.group(2): w = num2words(n, to='year')
            return re.sub(r'[^a-z]', '', w)
        def canon(xs):
            r = []
            for x in xs:
                x = spell(x.replace("'s", '').replace("'", '').replace('-', ''))
                r.append({'oclock': '', 'its': 'itis', 'shes': 'sheis', 'hes': 'heis', 'meghan': 'megan', 'neighborhood': 'neighbourhood', 'favorite': 'favourite', 'color': 'colour'}.get(x, x))
            return [x for x in r if x]
        a_cmp = canon(a_cmp); b_cmp = canon(b_cmp)
        keep = [k for k, x in enumerate(a) if canon([x])]
        sm = difflib.SequenceMatcher(None, a_cmp, b_cmp, autojunk=False)
        flag = [False] * len(toks)
        heardas = [''] * len(toks)
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op == 'equal':
                continue
            # склейку соседних слов («a lot» → «alot») не считаем ошибкой
            if ''.join(a_cmp[i1:i2]) == ''.join(b_cmp[j1:j2]):
                continue
            for k in range(i1, i2):
                flag[keep[k]] = True
                heardas[keep[k]] = ' '.join(b_cmp[j1:j2])
        n = len(toks1)
        words = []
        for k, w in enumerate(toks1):
            f1, f2 = flag[k], flag[k + n]
            h = ' / '.join(x for x in (heardas[k], heardas[k + n]) if x)
            words.append({'w': w, 'sus': f1 or f2, 'as': h, 'both': f1 and f2})
        out.append({'id': f'g{g}_l{i}', 'grade': g, 'task': i, 'title': t.get('title', ''),
                    'audio': f'audio/g{g}_l{i}.mp3', 'heard': heard, 'words': words})
        print(f'g{g}_l{i}: подозрительных слов {sum(x["sus"] for x in words)} из {n}')

json.dump(out, open(os.path.join(HERE, 'audio_check.json'), 'w'), ensure_ascii=False, indent=1)
