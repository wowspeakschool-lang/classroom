import sys; sys.argv=['x','0','1']
src=open('phr4.py').read().split('for s,t in L:')[0]; exec(src)
t='“Run! Get the red cup!” said Sam.'
C=[]
for x in ('Run! Get the red cup, said Sam.','Run! Get the red cup! [[sˈɛdd sˈæm]].','Run! Get the red cup... [[sˈɛːd]] Sam.','Run! Get the red cup! Said, Sam.'):
    for ls in (1.3,1.45):
        a,sr=syn.piper(x,'amy',ls); a=trim(a,sr); r=rs(a,sr); h1,h2=hear(r,m),hear(r,B); C.append(((nz(h1)==nz(t))*2+(nz(h2)==nz(t)),'amy',ls,h1,h2,a,sr)); print(C[-1][:5],x,flush=True)
C.sort(key=lambda c:-c[0]); pickle.dump(C[:2],open('p4/run_get_the_red_cup_said_sam.pkl','wb'))
