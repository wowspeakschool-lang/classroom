import sys; sys.path.insert(0,'.')
from hand28 import poly
q=lambda n,P: poly('fr',n,[(x/1774,y/887) for x,y in P])
q(46,[(0,440),(366,440),(366,590),(352,625),(347,700),(340,812),(0,812)])
q(47,[(367,440),(700,440),(686,812),(341,812),(348,700),(353,625),(367,590)])
q(48,[(686,440),(1075,440),(1075,700),(1075,806),(686,806)])
q(49,[(1077,440),(1382,440),(1382,560),(1374,806),(1077,806)])
q(38,[(710,440),(1060,440),(1040,640),(988,770),(998,814),(710,814)])
q(39,[(1061,440),(1450,440),(1428,700),(1434,814),(985,814),(985,775),(1041,640)])
import numpy as np
from PIL import Image
from scipy.ndimage import label
from hand28 import P as PP,save
for n in(38,39,47,49):
    p=PP('fr',n); a=np.array(Image.open(p).convert('RGBA')); lb,k=label(a[...,3]>12,np.ones((3,3))); z=np.bincount(lb.ravel()); m=z[1:].max()
    for i in range(1,k+1):
        if z[i]<.01*m: a[lb==i]=0
    save(a,p)
