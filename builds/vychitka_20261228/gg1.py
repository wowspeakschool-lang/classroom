from pravki import *
k=Kurs('gg1')
def nums(b):
    for q in b['questions']: q['q']=re.sub(r'^\d+\.\s*','',q['q'])
nums(k.b(0,3,12)); nums(k.b(0,3,14))
x=[a for a in k.b(0,3,16)['pairs'] if a['left']=='Read the text on'][0]; x['left']='Stand'; x['right']='up!'
k.acc(1,7,2,1,'dad','a dad'); k.acc(1,7,2,2,'granny','a granny','a grandma')
k.rep(1,4,8,('Thomas:','Kate:'))
q=k.b(1,2,5)['questions']; q[1]['q']="It ___ Kate's birthday today."; assert q[4]['image'].endswith('they_school.webp'); q[4]['image']=I('gg1/u1/tf_boy_backpack.webp')
q=k.b(1,6,3)['questions'][5]; q['image']=I('gg1/u1/rob_mel_holiday.webp')
def osh(o,pr,slovo,pol): o['prompt']=pr; o['accept']=[slovo,slovo[0].upper()+slovo[1:],pol,pol.rstrip('.?!')]
i=k.b(1,3,2)['items']; osh(i[2],'My uncel is from Poland.','uncle','My uncle is from Poland.'); osh(i[3],'Her sone is ten.','son','Her son is ten.')
p=k.b(2,6,2); k.rep(2,6,2,('These __trainers__ (t…) are for P.E.','These __trainers__ (t…) are cool shoes.'),('(s…) is long and warm','(sc…) is long and warm'),('первая буква дана в скобках','первые буквы даны в скобках'))
k.acc(2,5,6,6,'bag','a bag','school bag','a school bag','rucksack','a rucksack')
for i,(t,ws) in enumerate((('куртка',['a jacket']),('юбка',['a skirt']),('брюки',[]),('свитер',['a jumper','a sweater']),('шарф',['a scarf']),('спортивный костюм',['a tracksuit'])),1):
    k.b(2,7,8)['items'][i-1]['prompt']=t; k.acc(2,7,8,i,*ws)
p=k.b(3,1,16); p['text']="I live in a big __house__ with my mum and dad. My favourite room is the __living room__. The __TV__ is on the wall. My cat is on the __sofa__. My dad's car is in the __garage__. The trees and flowers are in the __garden__."; p['bank']=['house','living room','TV','sofa','garage','garden','window','wardrobe']
k.rep(3,1,15,('The boy brushes his teeth in the bathroom.','The bath is in the bathroom.'),('The girl does her homework in the garage.','The girl is in the garage.'))
for no in (8,17):
    for i,o in enumerate(k.b(3,1,no)['items'],1): k.acc(3,1,no,i,'a '+o['accept'][0])
for i,o in enumerate(k.b(3,7,8)['items'],1): k.acc(3,7,8,i,('an ' if o['accept'][0][0] in 'aeiou' else 'a ')+o['accept'][0])
for q,t in zip(k.b(3,5,6)['questions'],("It's on the floor. It's big and warm.",'There are films and cartoons on it.',"It's a big picture on the wall.","It's on my desk. It's my light.","It's green. It's next to the window."),strict=True): q['q']=t
k.b(3,7,6).pop('image')
q=k.b(3,7,2)['questions']; q[0]['q']="Where is the red book? It's ___ the shelf."; q[2]['q']="Where are the fish? They're ___ the small table."
o=[x for x in k.b(3,2,10)['questions'][5]['options'] if x['text']=='between'][0]; o['text']='under'
it=k.b(3,3,8)['items'][0]; it['words']=['Is','there','a sofa','in','the living room?']
k.rep(4,4,10,("That's __all right__","That's __all right|fine__"),("I'm __fine__","I'm __fine|all right__"))
k.rep(4,6,2,("It’s __straight__ (s…)","It’s __straight__ (st…)"),('первая буква дана в скобках','первые буквы даны в скобках'))
k.rep(4,2,2,('strait hair','straght hair'))
p=k.b(4,7,4); p['bank'][p['bank'].index('feet')]='neck'; k.rep(4,7,4,('got big __ears__','got two __ears__'))
p=k.b(4,6,9); p['html']="<ol><li>What has Minnie got?</li><li>Who are her best friends?</li><li>Is she nice?</li></ol>"
a,z=p['material'].split('<p><i>',1); p['material']=a+"<p><i>My favourite cartoon character is Minnie Mouse. She's a mouse. She's got big black ears and a small nose. She's got a red dress, white gloves and yellow shoes. Her best friends are Mickey Mouse, Donald Duck and Goofy. She's friendly and very nice.</i></p>"
k.b(4,4,11)['html']="<p>Представь, что бы ты сказал в этих случаях. Нажми на микрофон и ответь по-английски:</p><ol><li>Ты разбил мамину чашку.</li><li>Ты забыл позвонить другу.</li><li>Ты опоздал в школу.</li><li>Ты не купил другу подарок.</li></ol><p><i>Пример: ты открыл посылку сестры. — Sorry, my mistake!</i></p>"
k.rep(4,3,8,('Have Zog and Bob got green skin?','Have Zog and Bob got green hands?'))
it=k.b(4,3,9)['items'][3]; it['sentence']='Have they got green hands?'; it['words']=['Have','they','got','green','hands?']
# 5
p=k.b(5,7,4); p['title']='Мини-диктант 📝 Посмотри на картинку и напиши глагол'
for o,t in zip(p['items'],('летать','прыгать','писать','лазать, карабкаться','готовить еду','кататься на скейтборде'),strict=True): o['prompt']=t
k.b(5,6,9)['html']="<p>Напиши короткое объявление о школьном кружке (40–60 слов). Расскажи, какой это кружок, чем там занимаются и кто может прийти.</p><p><i>Пример: Come to the Football Club! You can play football and have fun with friends. Boys and girls can come. We can run, jump and play together. See you there!</i></p>"
o=[x for x in k.b(5,2,2)['questions'][0]['options'] if x['text']=='clime'][0]; o['text']='climm'
q=k.b(5,2,5)['questions']; q[0]['q']='Oliver can climb.'; q[2]['q']='Oliver can sing.'; assert q[2]['correct']==[0]; q[2]['correct']=[1]
p=k.b(5,1,6); p['points']=[x for x in p['points'] if x['text']!='jump']; assert len(p['points'])==7
def ubr(u,dz,no,*w):
    b=k.b(u,dz,no)['bank']
    for x in w: b.remove(x)
for dz,no in ((2,6),(2,8),(3,6),(7,6),(7,7)): ubr(5,dz,no,'could',"couldn't")
ubr(5,1,9,'swam'); ubr(5,2,7,'swam')
q=k.b(5,7,2)['questions'][2]; assert q['q']=='___ a cupcake'; q['q']='___ cupcakes'
# 6
for dz,no in ((1,7),(7,4)): ubr(6,dz,no,'had',"haven't"); k.b(6,dz,no)['bank']+=['listen','tidy']
ubr(6,2,8,'got'); q=k.b(6,7,8)['questions'][4]; q['q']='My lessons finish at three. I play football ___ lessons.'
# 7
o=[x for x in k.b(7,5,4)['questions'][3]['options'] if x['text']=='cute'][0]; o['text']='fast'
q=k.b(7,5,6)['questions'][0]; q['q']="It's dangerous."; assert q['correct']==[0]; q['correct']=[1]
o=[x for x in k.b(7,4,4)['questions'][4]['options'] if x['text']=="They're"][0]; o['text']='Here is'
k.rep(7,3,11,('Do you sing well? Do you speak any foreign languages? Does your best friend like playing with you?','Do you sing well? Do you speak French? Does your brother play football?'))
k.rep(7,2,12,("I don't read a magazine before sleeping.","I don't read magazines before bed."))
ubr(7,6,8,'looked'); k.rep(7,6,9,('He likes running and playing in the park.','He can run fast and he plays in the park.'))
k.rep(7,1,9,("It's black and white. It likes bamboo. It's big and cute. It can climb trees.","It's black and white. It's big and cute. It eats plants. It can climb trees."))
k.b(7,2,7)['questions'][1]['q']+=' (grass — трава)'
q=k.b(7,7,7)['questions']; q[0]['q']+=' (desert — пустыня)'; q[3]['q']+=' (wings — крылья)'; q[5]['q']+=' (leaves — листья)'
i=k.b(7,7,9)['items']; i[1]['prompt']+=' (jungle — джунгли)'; i[2]['prompt']+=' (grass — трава)'
k.b(7,3,2)['items'][0]['prompt']+=' (leaves — листья)'
# 8
k.acc(8,3,2,3,'table tennis'); b=k.b(8,2,9)['bank']; b[b.index('liked')]='liking'
o=[x for x in k.b(8,3,9)['questions'][3]['options'] if x['text']=='Why'][0]; o['text']='Where'
ubr(8,7,8,'Why','How','How much'); ubr(8,7,6,'got')
a=k.b(8,7,7)['items'][0]['accept']; a+=[x.replace('roller skating','roller-skating') for x in list(a)]+[x.replace('roller skating','rollerskating') for x in list(a)]
a=k.b(8,4,2)['items'][0]['accept']; a.remove('a football'); a.remove('A football')
if __name__=='__main__':
    s,n=sql([k],'vych28_gg1_20261228'); open('gg1.sql','w').write(s); print(n,len(SINT),*SINT.values())
