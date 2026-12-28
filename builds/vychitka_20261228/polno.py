import sys,re
from pravki import *
k=Kurs(sys.argv[1])
for a in sys.argv[2:]:
    u,d,n=a.split('.'); h=k.b(int(u),d,int(n))['html']
    print('==',a,' | '.join(x for x in re.findall(r'>([^<>]+)<',h) if x.strip()))
