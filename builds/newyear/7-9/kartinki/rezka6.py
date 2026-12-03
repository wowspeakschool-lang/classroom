"""Шестая партия New Year 7–9 (03.12.2026): лес для «Прыжков снеговика», пеньки, весёлые посылки."""
src=open('/home/user/classroom/builds/newyear/7-9/kartinki/rezka1.py').read()
exec(src.split('# сцены')[0].replace('SRC=sys.argv[1]; ',''))
exec('def runs'+src.split('def runs')[1].split("cut(SRC+'/55")[0])
I='/tmp/claude-0/-home-user-classroom/804eac6d-911f-5112-b4f5-c1e3887b7b56/images/'
save(Image.open(I+'73.webp').convert('RGB'),'forest_hop',84)
cut(I+'74.webp',['parcel_red_v2','parcel_green_v2','parcel_blue_v2','mail_sack_v2'],gap=6)
cut(I+'75.webp',['stump_oak','stump_dark','stump_birch'],gap=3)
