from PIL import Image,ImageDraw,ImageFont
import pathlib,sys
M=pathlib.Path(__file__).resolve().parents[2]/'media'; F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
L={'wd':[['cheetah_fast','snail_slow','wheel','water_bottle','car_pink','26eaa8b0ceac'],['5572a198f077','1e254d97c974','aed3dbaa7377','shoes_purple_flat',None,'1624260a7909'],['ee6b82d12858','a03eb0399eb7','270e4debc8a2','76bbf6f8984f','2c8f53139cbf','skewer'],['c7949ac1a18b','strip_hw76_monstriki','strip_hw76_monstriki','strip_hw76_monstriki','strip_hw52_kanikuly','dragon_friendly']],
'sm':[['t_girl_seven','move_sideways','move_he_runs_sideways','body_arms','sea_diving_gear','f_chin'],['town_bus_station_v2','pair_tv_watch','objects_set','objects_set','objects_set',None],['dreams','dreams','dreams']],
'gg':[['hair_wavy','tf_girl_ten','body_eyes','body_mouth','photo_space_camp_v2','book_game_ads_v2'],['hotel_v2','jazz_v2','rock_v2','basement'],['book_street_v2'],['superdug_beach','mandy_phone']]}
Z={'wd':'Wow Dragon','sm':'Super Minds','gg':'Go Getter'}
for k,v in L.items():
    for n,x in enumerate(v,1):
        c=min(3,len(x)); r=(len(x)+c-1)//c; o=Image.new('RGB',(c*460,r*420+70),'white'); d=ImageDraw.Draw(o); d.text((20,18),f'{Z[k]} · ОБРАЗЕЦ К ЛИСТУ {n}',font=F(30),fill='black')
        for i,y in enumerate(x):
            X,Y=i%c*460,70+i//c*420; d.rectangle((X+4,Y+4,X+456,Y+416),outline='#ccc'); d.text((X+14,Y+10),str(i+1),font=F(30),fill='#B82E5B')
            if y:
                p=sorted(M.glob(f'**/{y}.webp'))[0]; m=Image.open(p).convert('RGBA'); m.thumbnail((390,350)); 
                if m.width<390 and m.height<350: q=min(390/m.width,350/m.height); m=m.resize((int(m.width*q),int(m.height*q)))
                o.paste(m,(X+50+(400-m.width)//2,Y+40+(370-m.height)//2),m)
        o.save(f'{sys.argv[1]}/{k}_list_{n:02d}_obrazec.png')
