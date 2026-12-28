from pravki import *
k=Kurs('gg2')
k.rep(1,6,2,('I need my __trainers__ (t…) for P.E.','I wear __trainers__ (t…) on my feet in P.E.')); k.acc(1,3,2,1,'pencil case','a pencil case')
k.rep(1,5,8,(' (в тексте этих ответов нет)','')); k.rep(1,6,10,('My favourite weekday is','My favourite day is'))
k.rep(1,5,5,('with laptops','with computers')); k.rep(1,5,6,('We use laptops','We use computers'))
for no in (6,8): k.rep(2,6,no,('you are coming to stay at my house this weekend','you can stay at my house this weekend'))
k.rep(2,6,6,('do the shopping (2) ___ she wants to know what food you like','do the shopping today (2) ___ please tell me what food you like'),('Mum wants to do the shopping ___ she wants to know what food you like.','Mum wants to do the shopping today, ___ please tell me what food you like.'))
k.rep(2,6,8,('Mum wants to do the shopping so she wants to know what food you like','Mum wants to do the shopping today, so please tell me what food you like'))
k.rep(2,3,6,("We're making pancakes.","Let's make pancakes."))
p=k.b(2,7,9); p['text']+='\n(dip — обмакнуть, a frying pan — сковорода)'
k.rep(2,7,7,('Waiter:','Seller:')); k.rep(2,4,3,('пачка сока','пакет сока')); k.rep(2,1,8,("because it's dad's","because it's Dad's")); k.rep(2,2,13,('Does mum want','Does Mum want')); k.rep(2,6,5,('please, dad?','please, Dad?'))
k.rep(3,1,7,('watching videos on the big __screen__','watching videos on its big __screen__'),('__laptop__ to the __TV__!','__laptop__ to the __TV__ in the living room!'))
for no in (7,8): k.rep(3,5,no,("The longest river is the Golo – it's 90 kilometres long.",'There is a big river, the Golo.'),('but Mum says the sea is better.','but Mum likes the sea.'),("it's the coolest town on the island","it's my favourite town on the island"))
k.rep(3,5,7,('How long is the Golo river?',"What's the name of the big river?"))
k.rep(3,4,4,('She is happy.','My friend is sad.')); k.b(3,1,11)['items'][6]['prompt']='написать другу сообщение (t…)'
c=k.b(3,1,3)['cards'][4]; ton(c,'audio','Take a selfie. Take a photo.','en_GB-alba')
k.rep(3,2,10,('It was a good day, full of new technologies.',"It's a good day, full of new technologies."))
k.rep(4,7,10,('The boy with the tablet','The boy in the red T-shirt'),('The dog is playing __in the river|in the water|in water|in a river__.','The dog is swimming in the r__iver|river__.'),
  ('The yellow boat is __the biggest|the biggest boat|the biggest one|the biggest of all|the biggest of all boats|the biggest of all the boats__.','The yellow boat is __the biggest|biggest__ (big) of all.'))
it=k.b(4,3,2)['items']
def osh(o,pr,slovo,pol): o['prompt']=pr; o['accept']=[slovo,slovo[0].upper()+slovo[1:],pol,pol.rstrip('.?!')]
osh(it[1],'This rivver is longer than the Volga.','river','This river is longer than the Volga.'); osh(it[3],'The laik is colder than the sea.','lake','The lake is colder than the sea.')
g=k.b(4,3,5)['groups'][0]; assert g['name']=='Короткие: + -er'; g['name']='Короткие: -er / -ier'
k.rep(5,2,6,('Lucas came on time to the cinema.','Lucas was on time.'),('Lucas had a new bike.','Lucas has got a new bike.'),('They went to the pizzeria after the film.','After the film they were at the pizzeria.'))
k.rep(5,2,7,('Where did they want to go after the cinema?','Where were they after the film?'))
q=k.b(5,8,4)['questions']; q[3]['options'][1]['text']='bank'; q[4]['options'][1]['text']='theatre'
k.acc(6,8,2,1,'cook','a cook'); k.acc(6,8,2,5,'a policeman','policewoman','a policewoman')
k.rep(6,6,4,('How much money did Dad get for one job?','Dad got ___ for one job.'),('What did Dad buy with his money?','Dad bought ___ with his money.'),("He didn't want any money.",'His family was rich.'))
k.rep(6,7,6,('What three places did he go to?','Matt was at these three places: ___.'))
k.rep(6,8,9,("Emma didn't like the soup, but the cake was great!","The soup wasn't good, but the cake was great!"),('Where did they go in the morning?','In the morning they went ___.'),("What didn't Emma like?","What wasn't good?"),('Who did Emma phone in the evening?','In the evening Emma phoned ___.'))
osh(k.b(6,3,2)['items'][0],'The docter helped my grandma.','doctor','The doctor helped my grandma.')
k.rep(6,6,8,('An artist emptied the bin.','A farmer painted the door.'))
met=('the underground','metro','the metro','subway','the subway','tube','the tube'); sam=('aeroplane','an aeroplane','airplane','an airplane')
k.acc(7,4,2,3,*sam); k.acc(7,4,2,4,*met); k.acc(7,7,2,1,'motorcycle','a motorcycle'); k.acc(7,7,2,2,*met); k.acc(7,7,2,4,'cab','a cab'); k.acc(7,4,2,5,'a bicycle')
p=k.b(7,1,9); k.rep(7,1,9,('and arrives in Manhattan','and __arrives__ in Manhattan'),('Enzo __gets on__ another','Enzo gets on another')); p=k.b(7,1,9); p['bank'][p['bank'].index('gets on')]='arrives'
k.rep(7,1,8,('It is very long and it has lots of wheels. It runs on streets.',"It is long and it runs on streets, but it isn't a bus or a car."))
i=k.b(7,3,2)['items']; osh(i[0],"We didn't go to Spain by plaen.",'plane',"We didn't go to Spain by plane."); osh(i[2],"The bus didn't ariv at six.",'arrive',"The bus didn't arrive at six.")
k.rep(7,7,14,('<p>Расскажи, как','<p>Напиши, как')); k.rep(7,5,11,('From: Russia','From: Moscow'))
p=k.b(8,2,8)['pairs']; assert p[4]['right']=='for a sleepover this weekend.'; p[4]['left']="Kate is going to sleep at my house this weekend. It's"; p[4]['right']='a sleepover!'
k.acc(8,7,2,2,'talent show','a talent show'); k.acc(8,7,2,3,'fancy dress','costume party','a costume party')
for i,w in ((10,'a talent show'),(6,'a costume party'),(1,'a bbq')): k.b(8,1,10)['items'][i-1]['accept'].append(w)
k.b(8,6,9)['material']=k.b(8,6,7)['material']
if __name__=='__main__':
    s,n=sql([k],'vych28_gg2_20261228'); open('gg2.sql','w').write(s); print(n,len(SINT),*SINT.values())
