from pravki import *
k=Kurs('gg3')
k.acc(1,4,2,1,'make my bed','make your bed'); k.acc(1,4,2,5,'iron the T-shirt','iron the T shirt','iron the tshirt'); k.acc(1,4,2,3,'feed the dog','feed my dog')
k.acc(1,7,2,4,'put away the clothes','put away clothes','put the clothes away','put away your clothes'); k.acc(1,7,2,1,'vacuum the room','vacuum my living room')
k.rep(1,6,2,('After dinner we __clear__ (c…) the table.','Dinner is over. Let’s __clear|clean__ (c…) the table and load the dishwasher.'))
k.rep(1,2,2,('lode the washing machine','loed the washing machine')); k.rep(5,2,2,('a soar throat','a sor throat'))
p=k.b(2,4,4)['pairs']; x=[a for a in p if a['left']=='Do you have']; assert x[0]['right']=='this in a small?'; x[0]['left']='Do you have this'; x[0]['right']='in a small?'
k.acc(2,4,2,4,'bank card','a bank card','credit card','a credit card'); k.acc(2,7,2,1,'a basket'); k.acc(2,7,2,3,'a trolley')
k.acc(3,1,7,1,'ride a bike','riding a bike','cycle','go for a bike ride'); k.acc(3,1,7,3,'go snorkeling','snorkeling'); k.acc(3,4,2,4,'ride a bike','riding a bike','cycle','cycling')
k.acc(4,1,4,1,'a smart TV'); k.acc(5,1,7,3,'a stomach ache')
k.obr(5,4,9,"Why don't you put a plaster on it?",'I think you should see the dentist.')
k.acc(6,4,2,5,'to peel')
for i,w in enumerate(('bake','roast','fry','mix'),1): k.acc(6,7,2,i,'to '+w)
k.rep(7,4,6,("I'd __love__ __to__","I'd __love|like__ __to__"))
k.rep(7,1,5,('B: They live ___ a city.','A: My grandparents live ___ a city.'))
c=k.b(7,1,2)['cards']; n={'text':'a basement','translation':'подвал','image':I('gg3/u7/basement.webp')}; ton(n,'audio','a basement.','en_GB-alba'); c.insert(12,n); assert c[11]['text']=='an attic'
k.rep(7,3,9,('use the computer after ___ p.m.','stop using the computer at ___ p.m.'))
k.rep(8,7,2,('быть здоровым','иметь крепкое здоровье')); k.acc(8,7,2,4,'be healthy'); k.acc(8,4,2,2,'learn to drive a car','learn how to drive')
if __name__=='__main__':
    s,n=sql([k],'vych28_gg3_20261228'); open('gg3.sql','w').write(s); print(n,len(SINT),*SINT.values())
