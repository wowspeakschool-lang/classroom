import sys; from pravki import *
k=Kurs(sys.argv[1]); 
def sh(o):
    s=json.dumps(o,ensure_ascii=False)
    return s.replace('https://api.wowteach.ru/storage/v1/object/public/classroom-media/','@/').replace('"en_US-amy"','amy').replace('"en_GB-alba"','alba')
for a in sys.argv[2:]:
    u,dz,no=a.split('.'); 
    try: p=k.b(int(u),dz,int(no)); print(f'## {a}', sh(p)[:2600])
    except AssertionError as e: print('!!',a,e)
