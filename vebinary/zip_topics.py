# По архиву на тему: vyhod/<MONTH>/<группа>/<Тема>/ → <out>/<Тема> <группа>.zip (внутри папка темы с 4 файлами)
import os, sys, zipfile
root, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
for grp in sorted(os.listdir(root)):
    for topic in sorted(os.listdir(os.path.join(root, grp))):
        d = os.path.join(root, grp, topic)
        files = sorted(f for f in os.listdir(d) if f.endswith(('.pptx', '.docx', '.pdf')))
        g = '7-9' if grp == '7-9' else '10+'
        z = os.path.join(out, f'{topic} {g}.zip')
        with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as zf:
            for f in files:
                zf.write(os.path.join(d, f), f'{topic}/{f}')
        with zipfile.ZipFile(z) as zf:
            assert zf.testzip() is None and len(zf.namelist()) == 4, (z, zf.namelist())
        print(os.path.basename(z), len(files), round(os.path.getsize(z) / 1e6, 1), 'MB')
