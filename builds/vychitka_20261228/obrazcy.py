from PIL import Image,ImageDraw,ImageFont
import pathlib,sys
M=pathlib.Path(__file__).resolve().parents[2]/'media'; F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
L={'wd':[['cheetah_fast','snail_slow','wheel','water_bottle','car_pink','26eaa8b0ceac'],['5572a198f077','1e254d97c974','aed3dbaa7377','shoes_purple_flat',None,'1624260a7909'],['ee6b82d12858','a03eb0399eb7','270e4debc8a2','76bbf6f8984f','2c8f53139cbf','skewer'],['c7949ac1a18b','strip_hw76_monstriki@0,0,.333,1','strip_hw76_monstriki@.333,0,.667,1','strip_hw76_monstriki@.667,0,1,1','strip_hw52_kanikuly@.75,0,1,1','dragon_friendly']],
'sm':[['t_girl_seven','move_sideways','move_he_runs_sideways','body_arms','sea_diving_gear','f_chin'],['town_bus_station_v2','pair_tv_watch','objects_set@.38,.04,.7,.31','objects_set@.02,.02,.36,.33','objects_set@.15,.59,.44,.98',None],['dreams@.008,0,.357,1','dreams@.53,.44,1,1','dreams@.37,0,.8,.54']],
'gg':[['hair_wavy','tf_girl_ten','body_eyes','body_mouth','photo_space_camp_v2','book_game_ads_v2'],['hotel_v2','jazz_v2','rock_v2','basement'],['book_street_v2'],['superdug_beach','mandy_phone']]}
Z={'wd':'Wow Dragon','sm':'Super Minds','gg':'Go Getter'}
for k,v in L.items():
    for n,x in enumerate(v,1):
        c=min(3,len(x)); r=(len(x)+c-1)//c; w,h={1:(1380,920),2:(690,560)}.get(c,(460,420))  # мало картинок - клетки крупнее
        o=Image.new('RGB',(c*w,r*h+70),'white'); d=ImageDraw.Draw(o); d.text((20,18),f'{Z[k]} · ОБРАЗЕЦ К ЛИСТУ {n}',font=F(30),fill='black')
        for i,y in enumerate(x):
            X,Y=i%c*w,70+i//c*h; d.rectangle((X+4,Y+4,X+w-4,Y+h-4),outline='#ccc'); d.text((X+14,Y+10),str(i+1),font=F(30),fill='#B82E5B')
            if y:
                y,_,box=y.partition('@'); p=sorted(M.glob(f'**/{y}.webp'))[0]; m=Image.open(p).convert('RGBA')
                if box: b=[float(q) for q in box.split(',')]; m=m.crop((int(b[0]*m.width),int(b[1]*m.height),int(b[2]*m.width),int(b[3]*m.height)))
                q=min((w-70)/m.width,(h-70)/m.height); m=m.resize((int(m.width*q),int(m.height*q)),Image.LANCZOS)
                o.paste(m,(X+50+(w-60-m.width)//2,Y+40+(h-50-m.height)//2),m)
            elif i<5: d.text((X+90,Y+h//2-20),'без образца,',font=F(26),fill='#777'); d.text((X+90,Y+h//2+15),'см. список',font=F(26),fill='#777')
        o.save(f'{sys.argv[1]}/{k}_list_{n:02d}_obrazec.png')
