import json,os
A=json.load(open('pick.json')); C=json.load(open('cand2.json'))
K={1:1,5:1,9:2,10:1,12:1,15:1,16:2,18:3,19:1,22:2,23:1,25:5,27:2,28:1,29:1,31:3,32:1,33:1,35:1,37:1,41:1,44:3,46:3,47:1,52:1,53:2,54:1,58:1,60:1,64:2,65:1,66:1,67:1,68:1,69:2,70:2,74:1,75:1,76:1,77:1,78:2,79:1,80:1,81:2,82:2,88:2,89:1,90:1,91:1,93:1,94:1,98:1,102:2,103:1,104:2,105:1,106:4,109:1,113:1,116:1,117:2,119:3,120:1,121:1,122:1,123:4,126:1,127:4,128:2,131:2,133:3,134:5,135:1,139:2,140:4,141:5,142:3}
short=C[16][2][0][0]; print('short',C[16][2][0])
M=[]; left=[]
for n,u,v,ws in A:
    for w in ws:
        if n==138 and 'верхом' in w[2]: left.append([u,[w]]); continue
        M.append([w[0], short if (n==86 and w[2]=='невысокий') else v])
for i,(u,ws,c) in enumerate(C,1):
    if i in K: M+=[[w[0],c[K[i]-1][0]] for w in ws]
    else: left.append([u,ws])
json.dump(M,open('map1.json','w')); json.dump(left,open('left1.json','w'),ensure_ascii=False)
print('слов',len(M),'осталось рисовать',len(left),sum(len(x[1]) for x in left))
json.dump(sorted({v for a,v in M}),open('newurls.json','w'))
