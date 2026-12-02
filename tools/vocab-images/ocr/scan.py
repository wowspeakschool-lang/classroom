"""Ищет на картинках тренажёра подписи-ответы. python3 scan.py <папка с картинками> <out.tsv>
Имя файла = слово (подчёркивания → пробелы, хвост _v2 отбрасывается). Tesseract читает текст при 2× увеличении;
строка в выходе: путь, слово, найдено ли само слово (answer), все распознанные слова длиной ≥3."""
import os, re, sys, subprocess, tempfile
from multiprocessing import Pool
from PIL import Image

def norm(s): return re.sub(r'[^a-z]', '', s.lower())

def ocr(path):
    """Два прохода: ×3 разреженный текст и ×4 блоком, серое с автоконтрастом — так читаются вывески (MUSEUM)."""
    from PIL import ImageOps
    try:
        im = Image.open(path).convert('RGBA')
        bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg.convert('L')  # прозрачный фон → белый
        out = ''
        for sc, psm in ((3, '11'), (4, '6')):
            x = ImageOps.autocontrast(im.resize((im.width * sc, im.height * sc), Image.LANCZOS))
            with tempfile.NamedTemporaryFile(suffix='.png') as f:
                x.save(f.name)
                out += ' ' + subprocess.run(['tesseract', f.name, '-', '--psm', psm, '-l', 'eng'], capture_output=True, text=True, timeout=90).stdout
    except Exception as e:
        return path, '', f'ERR {e}'
    return path, out, ''

def term_of(path):
    s = os.path.splitext(os.path.basename(path))[0]
    s = re.sub(r'_v\d+$', '', s)
    if '__' in s: s = s.split('__', 1)[1]  # <id слова>__<слово> — картинки из базы
    return s.replace('_', ' ')

if __name__ == '__main__':
    root, outp = sys.argv[1], sys.argv[2]
    files = sorted(os.path.join(d, f) for d, _, fs in os.walk(root) for f in fs if f.endswith(('.webp', '.png', '.jpg')))
    with Pool(max(1, os.cpu_count())) as p, open(outp, 'w') as o:
        for path, text, err in p.imap_unordered(ocr, files, chunksize=8):
            words = [w for w in re.findall(r'[A-Za-z]{3,}', text)]
            t = term_of(path)
            tw = [norm(x) for x in t.split() if len(norm(x)) >= 3]
            found = {norm(w) for w in words}
            hit = [x for x in tw if x in found or any(x in f for f in found if len(f) >= len(x))]
            o.write(f"{path}\t{t}\t{'ANSWER' if hit else ''}\t{' '.join(words)}\t{err}\n")
