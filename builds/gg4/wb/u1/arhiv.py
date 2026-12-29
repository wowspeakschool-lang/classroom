# Архив для Анны: промпт и образец стиля. python3 arhiv.py <куда> <образец.png>
import sys, zipfile
with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('ПРОМПТ.txt', ('\ufeff' + open('PROMPT.txt', encoding='utf8').read()).replace('\n', '\r\n').encode()); z.write(sys.argv[2], 'ОБРАЗЕЦ_СТИЛЯ.png')
