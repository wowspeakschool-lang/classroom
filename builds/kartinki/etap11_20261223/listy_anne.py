"""Три общих промпта для Анны (23.12.2026): лист -> задания генератору в порядке клеток + образцы (клетка: картинки; 0 - только стиль). Тексты - prompty_anne.md."""
import os,sys
from PIL import Image,ImageDraw,ImageFont
from vse_jobs import load
W1,W2='wow-dragon-1/','wow-dragon-2/'
L={
('wd',1):(['dragon_writing','dragon_rocket_window','dragon_put_together','granny_tie'],{1:[W1+'new/dragon_on_time.webp'],2:[W2+'legacy/de0e7f5e6b11.webp'],3:[W2+'new/obj_rocket_body.webp',W2+'new/obj_rocket_engine.webp'],4:[W2+'new/granny_stuffing.webp']}),
('wd',2):(['dog_growl','doll_running_v2','girl_flying','train_dumbbells','monster_six_arms','pterosaur'],{1:[W1+'legacy/41aaf00ac81f.webp'],2:[W1+'legacy/9ec75d9495d9.webp',W1+'new/doll_running.webp'],3:[W2+'legacy/e0642936852e.webp'],4:[W2+'legacy/41d90fed9189.webp'],5:[W2+'legacy/956fa4ff8afe.webp'],6:[W2+'legacy/b2c9fd033035.webp']}),
('wd',3):(['pizza_slice','berries_red','palette','sock_blue_striped','genes','swing_flat'],{1:[W1+'legacy/d2e240a287ad.webp'],2:[W1+'legacy/92a7cd9b7083.webp'],3:[W1+'legacy/f48cc750447c.webp'],4:[W2+'new/granny_stuffing.webp'],6:[W1+'legacy/7c2ca990d569.webp']}),
('wd',4):(['route','capital','astronomy_book','blog','asteroid','berry_next_to_nest'],{2:[W2+'legacy/a71020dc5aff.webp'],3:[W2+'legacy/2026acf18fe8.webp'],6:[W2+'legacy/4fbb8c412ed2.webp']}),
('wd',5):(['solar_system','house_strange','bike3_pink','bike3_old'],{1:[W2+'legacy/681ff7772ab5.webp'],2:[W1+'legacy/c06f9be7018e.webp',W1+'legacy/2e66583f3cf0.webp'],3:[W1+'legacy/5572a198f077.webp'],4:[W1+'legacy/1e254d97c974.webp']}),
('wd',6):(['dragon_cant_see','crowded_street'],{1:[W1+'legacy/30f787178c40.webp',W1+'legacy/4770c6a6e787.webp'],2:[W2+'legacy/359f59359a1b.webp']}),
('sm',1):(['emma_singing','boy_singing','touch_cat','raw_boy_backwards','raw_girl_jumps_backwards','emma_hide'],{1:['sm1/u7/emma_singing.webp'],2:['sm1/u7/boy_singing.webp'],3:['sm1/legacy/e41f138c52a8.webp','sm1/u3/animal_cat.webp'],4:['sm1/u8/move_backwards.webp'],5:['sm1/u8/move_she_jumps_backwards.webp'],6:['sm1/u5/hw5_emma_hide.webp']}),
('sm',2):(['raw_mila_tv','raw_mila_football','raw_mila_reading'],{0:['sm1/new/u5_girl_hello.webp']}),
('sm',3):(['sm2_a_dancing','sm2_a_swimming','sm2_a_tennis','sm2_a_football','sm2_a_hockey'],{0:['sm2/u8/i_ballet.webp','sm2/u8/i_swim.webp','sm2/u8/s_tennis.webp','sm2/u8/s_football.webp','sm2/u8/s_hockey_v2.webp']}),
('sm',4):(['sm2_emo_cloud','sm2_emo_tree','sm2_emo_fire_angry','sm2_emo_drop','sm2_emo_fire_excited','sm3_sea_seal'],{0:['sm3/u5/sea_dolphin.webp']}),
('sm',5):(['sm2_h_your','sm2_chip_boy','sm2_chip_girl','sm2_chip_bird','sm2_chip_flowers','sm2_two_lemons'],{1:['sm2/u6/h_your.webp'],2:['sm2/u6/e_happy.webp'],3:['sm2/u7/k_asking.webp'],6:['sm2/u4/f_lemon.webp']}),
('sm',6):(['sm2_dad_sandwich','sm2_mime','sm3_mouse_near_tv','sm3_tidy_up'],{3:['sm3/u4/prep_mouse_near_tv.webp'],4:['sm3/u3/chore_tidy_up.webp']}),
('sm',7):(['sm2_sundial','sm3_weather_foggy'],{2:['sm3/u9/weather_windy.webp']}),
('sm',8):(['sm2_portrait_collage','sm2_portrait_pencil'],{}),
('sm',9):(['sm3_i_spy'],{'one':['sm3/u2/scene_i_spy.webp']}),
('gg',1):(['gg1_nancy_show','gg1_mums_friends','gg1_jacket_too_big','gg1_windsurfing','gg1_broken_cup'],{1:['shared/gg/hello_girl_laptop.webp'],3:['gg1/u2/adj_too_big.webp','shared/gg/hello_teen_wave.webp'],4:['shared/gg/hello_wave_boy.webp'],5:['shared/gg/hello_two_friends.webp']}),
('gg',2):(['gg1_iguana','gg1_nose','gg1_teeth','gg1_rollerblades'],{1:['gg1/u7/animal_iguana.webp'],3:['gg1/u4/body_mouth.webp']}),
('gg',3):(['gg2_dictionary','gg2_pencil_case','gg2_calculator','gg2_ruler'],{}),
('gg',4):(['gg2_daisy_walks_to_school','gg2_we_are_dancing','gg2_take_selfie','gg2_dad_phone'],{0:['gg2/u3/book_download_song.webp','gg2/u3/book_video_chat.webp']}),
('gg',5):(['gg2_text_friend','gg2_surf_internet','gg2_video_chat'],{3:['gg2/u3/book_video_chat.webp']}),
('gg',6):(['gg2_giraffe_hippo_elephant','gg2_lion_dog_monkey'],{1:['gg2/u4/book_giraffe_hippo_elephant.webp'],2:['gg2/u4/book_lion_dog_monkey.webp']}),
('gg',7):(['gg3_fam_bed','gg3_fam_dishes','gg3_fam_cat','gg3_chop','gg3_runny_nose','gg3_blocked_nose'],{2:['gg3/u1/fam_dishes.webp'],3:['gg3/u1/fam_cat.webp'],4:['gg3/u6/chop_wb.webp'],6:['gg3/u5/a_blocked_nose.webp']}),
('gg',8):(['gg2_take_bus','gg2_hall','gg2_concert','gg3_go_snorkelling'],{}),
('gg',9):(['gg2_dog_opposite'],{0:['gg2/u5/book_dog_3.webp','gg2/u5/book_dog_5.webp']}),
}
if __name__=='__main__':
    ALL={}
    for c in ['wow-dragon-1','wow-dragon-2','sm1','sm2','sm3','gg1','gg2','gg3']:
        for n,v in load(c).items(): ALL.setdefault(n,v)
    al=[n for v in L.values() for n in v[0]]; assert len(al)==len(set(al))==96 and all(n in ALL for n in al)
    out=sys.argv[1]; os.makedirs(out,exist_ok=True); M='/home/user/classroom/media/'
    F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
    def op(r):
        m=Image.open(M+r).convert('RGBA'); b=Image.new('RGBA',m.size,'white'); b.alpha_composite(m); return b.convert('RGB')
    H=70
    for (g,k),(names,R) in L.items():
        if not R: continue
        t=f'ОБРАЗЕЦ К ЛИСТУ {k}'
        if 'one' in R:
            m=op(R['one'][0]); o=Image.new('RGB',(m.width,m.height+H),'white'); o.paste(m,(0,H)); ImageDraw.Draw(o).text((12,12),t,font=F(40),fill='black')
        else:
            c=[(0,[r]) for r in R[0]] if 0 in R else list(R.items())
            cols=min(3,len(c)); W=560; o=Image.new('RGB',(max(cols*W,700),H-(-len(c)//cols)*460),'white'); d=ImageDraw.Draw(o); d.text((12,12),t,font=F(40),fill='black')
            for q,(i,rs) in enumerate(c):
                X,Y=q%cols*W,H+q//cols*460; d.rectangle((X+2,Y+2,X+W-3,Y+457),outline='#999',width=2)
                if i: d.text((X+12,Y+6),str(i),font=F(40),fill='black')
                w=(W-20)//len(rs)
                for z,r in enumerate(rs):
                    b=op(r); s=min((w-10)/b.width,390/b.height); b=b.resize((int(b.width*s),int(b.height*s)),Image.LANCZOS); o.paste(b,(X+10+z*w+(w-b.width)//2,Y+56+(390-b.height)//2))
        o.save(f'{out}/{g}_list_{k:02}_obrazec.png')
