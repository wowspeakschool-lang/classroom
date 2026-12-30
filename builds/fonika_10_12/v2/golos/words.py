import json
H='''sat sit pat pit tap tip sap sip at it taps pits dog pig map pot man mop dig top pin nod and sand pan tin Sam Dan nut top cat sun pen cup red kid ten net run kit rat mat rot hat hen hug bed bag bus leg log jam fun fin bun hot lap van web box zip yes quiz wet six fox vet win yum zap jet hop tape pine hope cub cube bike cake kite home nine bone ride time note cute ship shop fish chip chin much thin bath chop chips this then wish dish tree moon car book sheep park food see look green cool star good noon cook'''.split()
L=[t for x,t in json.load(open('list.json')) if not x.startswith('name_') and ' ' not in t]
SK={'z','the','a','shh','i','s','tv','pe','dj'}
W=[]
for w in H+L:
    w=''.join(c for c in w if c.isalpha()); lw=w if w in('Sam','Dan','Pat') else w.lower()
    if lw.lower() in SK or len(lw)<2 or lw.lower() in [x.lower() for x in W]: continue
    W.append(lw)
if __name__=='__main__': print(len(W),W)
