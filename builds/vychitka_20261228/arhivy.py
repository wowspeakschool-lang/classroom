# Архивы для Анны: в каждом ПРОМПТ.txt и образцы к нему. python3 arhivy.py <папка с образцами>
import re,sys,zipfile,pathlib
T=(pathlib.Path(__file__).parent/'prompty_anne.md').read_text(encoding='utf-8')
P=re.findall(r'```\n(.*?)\n```',T,re.S); assert len(P)==3
A=pathlib.Path(sys.argv[1])
K=[('wd','1_Wow_Dragon',4),('sm','2_Super_Minds',3),('gg','3_Go_Getter',4)]
for (k,name,n),p in zip(K,P):
    files=[(f'ОБРАЗЕЦ_ЛИСТ_{i}.png',A/f'{k}_list_{i:02d}_obrazec.png') for i in range(1,n+1)]
    opis=[f'{f} — образец к ЛИСТУ {i}' for i,(f,_) in enumerate(files,1)]
    if k=='wd':
        files.insert(0,('ОБРАЗЕЦ_СТИЛЯ.png',A/'wd_list_00_stil.png')); opis.insert(0,'ОБРАЗЕЦ_СТИЛЯ.png — главный образец, в этой манере рисовать все листы')
        p=p.replace('файл «ОБРАЗЕЦ СТИЛЯ»','файл «ОБРАЗЕЦ_СТИЛЯ.png»').replace('«ОБРАЗЦА СТИЛЯ»','файла «ОБРАЗЕЦ_СТИЛЯ.png»')
    p=p.replace('приложены образцы.','приложены образцы:\n'+'\n'.join(opis),1); assert opis[0] in p
    with zipfile.ZipFile(A/f'{name}.zip','w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('ПРОМПТ.txt',('\ufeff'+p+'\n').replace('\n','\r\n').encode('utf-8'))
        for f,src in files: z.write(src,f)
