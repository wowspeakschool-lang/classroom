"""Закраска дыр: python3 fill.py → scratchpad/hf/f_<md5>.webp, листы результата f<N>.jpg. SEL — всё в картинке; BIG — только самая большая область; REST — всё, кроме неё. Номера — с листов sheet.py."""
import json,hashlib,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import label,binary_dilation,distance_transform_edt,find_objects
from sheet import C,D
from find import pockets,M
SEL='''1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 19 20 21 23 24 25 27 29 30 31 33 34 35 36 37 42 48 50 51 59 61 62 87 94 102 115 119 125 132 133 138 143 146 148 149
156 170 178 181 182 183 186 187 193 195 197 210 211 212 213 219 220 225 228 232 234 236 240 246 257 260 263 265 266 282 295 300 305 308 309 317 327 332 333 334 341 345 351 363 366 368 371 377 380 384 385 391 394 395 397 400 403 404 408 411 415 416 419 424 431 432 433 435 442 445 446 447 451 452 455 456 457 461
465 469 473 474 475 481 482 487 488 490 497 501 505 507 512 513 515 520 521 524 528 535 537 538 539 540 554 555 559 561 564 566 567 568 573 579 580 581 582 585 597 600 601 611 614 615
617 627 628 631 632 633 644 651 657 658 664 665 666 667 669 670 676 678 682 683 685 686 688 689 692 696 699 702 704 705 712 717 718 719 724 730 731 732 735 736 737 739 744 746 747 748 751 753 757 759 761 762 766 768
772 774 784 786 795 796 798 799 801 810 812 813 816 822 825 827 830 832 836 838 839 841 843 847 848 849 853 855 856 857 859 861 869 874 879 888 890 891 892 893 894 895 897 898 900 905 913 918 924
925 926 934 936 940 944 945 947 948 951 955 957 958 960 962 963 965 972 975 978 980 982 988 990 1001 1002 1007 1011 1013 1020 1027 1028 1029 1032 1038 1044 1046 1047 1049 1052 1053 1054 1056 1060 1061 1065 1069 1072 1074 1075
1085 1087 1088 1092 1098 1101 1102 1107 1109 1113 1118 1131 1142 1143 1144 1152 1154 1158 1165 1169 1173 1181 1185 1186 1187 1192 1199 1200 1205 1206 1209 1210 1219 1220 1223 1224 1226 1230
1238 1245 1246 1247 1249 1252 1255 1256 1264 1268 1274 1283 1289 1290 1291 1295 1296 1303 1304 1306 1307 1317 1318 1330 1332 1333 1334 1335 1355 1362 1364 1372 1374 1382 1393 1401 1407 1416 1421 1439 1446 1457'''
BIG='32 46 128 185'; REST='47 52 189'
W={int(n):'A' for n in SEL.split()}|{int(n):'B' for n in BIG.split()}|{int(n):'R' for n in REST.split()}
FULL={7,9,10,16,23,30,309,528,686,1393,148,1088,1092,717,481,482,12,20,178,181,465,501,505,537}   # закрасить всё внутри контура, просветов там нет
SNOW={232,87,119,143,182,225,435,568,611,848,1154,1038}   # снег у края: закрыть и широкие щели
O=D+'hf/'; nm=lambda f:'g_'+hashlib.md5(f.encode()).hexdigest()[:16]+'.webp'
def do(n):
    f=C[n-1][0]; a=np.array(Image.open(M+f).convert('RGBA')); al=a[...,3].astype(float); k,_=pockets(al); l,_=label(k); s=np.bincount(l.ravel()); s[0]=0; b=l==s.argmax()
    k=k if W[n]=='A' else b if W[n]=='B' else k&~b
    if n in SNOW:
        G=34; t0=np.pad(al<90,60,constant_values=True); d0=distance_transform_edt(t0); q,_=label(d0>G); out=distance_transform_edt(~(q==q[0,0]))<=G+1
        k=(al<250)&~out[60:-60,60:-60]
    if n in FULL:
        t0=np.pad(al<90,1,constant_values=True); d0=distance_transform_edt(t0); q,_=label(d0>5); out=(q==q[0,0]); near=(distance_transform_edt(~out)<=6.5)[1:-1,1:-1]
        k=(al<250)&~(near&(al<90)); k&=distance_transform_edt(~(near&(al<90)))>3
    # мелкие крапинки: замкнутые и со всех сторон окружены светлым
    sm=(al<200)&~k; l4,m4=label(sm); R=a[...,:3].astype(int); lt=(R.min(2)>188)&(al>200)|k
    for i,o in enumerate(find_objects(l4),1):
        o2=tuple(slice(max(0,q.start-6),q.stop+6) for q in o); w4=l4[o2]==i; n4=w4.sum()
        if n4<6 or n4>.004*al.size or o2[0].start==0 or o2[1].start==0: continue
        rg=binary_dilation(w4,iterations=5)&~binary_dilation(w4,iterations=2)
        if rg.any() and lt[o2][rg].mean()>.8: k[o2]|=w4
    z=binary_dilation(k,iterations=3)&((al>=90)|k); t=al[...,None]/255; w=(a[...,:3]*t+255*(1-t)).round().astype('uint8'); a[...,:3][z]=w[z]; a[...,3][z]=255
    Image.fromarray(a).save(O+nm(f),quality=90,method=4); return n
if __name__=='__main__':
    os.makedirs(O,exist_ok=True); [os.remove(O+x) for x in os.listdir(O)]; N=sorted(W)
    with ProcessPoolExecutor(4) as ex: list(ex.map(do,N,chunksize=10))
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11); T=138; c=14; per=c*11
    for p in range(-(-len(N)//per)):
        L=N[p*per:p*per+per]; S=Image.new('RGB',(c*T,-(-len(L)//c)*(T+13)),'white'); d=ImageDraw.Draw(S)
        for i,n in enumerate(L):
            x,y=i%c*T,i//c*(T+13); d.rectangle((x,y,x+T-4,y+T-4),fill=(95,165,120)); im=Image.open(O+nm(C[n-1][0])).resize((T-4,T-4),Image.LANCZOS); S.paste(im,(x,y),im); d.text((x+1,y+T-4),f'{n} {C[n-1][2]}'[:21],fill='black',font=F)
        S.save(D+f'f{p+1}.jpg',quality=86)
    print(len(N),sum(C[n-1][1] for n in N))
