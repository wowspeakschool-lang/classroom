from pravki import *
k=Kurs('wd2')
def ov(o,key,t,v='en_US-amy'): ton(o,key,t,v)
# модуль 0
p=k.b(0,3,5); n0=len(p['pairs']); p['pairs']=[x for x in p['pairs'] if '9536c3dbfa99' not in x['left_image']]; assert len(p['pairs'])==n0-1
k.obr(0,3,11,"I like dogs. I don't like spiders.","I like dogs. I don't like bats.")
k.obr(0,4,12,'This is my bedroom. I have a bed and a wardrobe.','This is my kitchen. I have a fridge and a table.')
# модуль 1
k.obr(100,5,12,'This is my family. This is my mum.','This is my family. This is my mother.')
p=k.b(100,7,9); p['image']=I(F('pair_different')); p['html']='<p>Посмотри на картинку. Они одинаковые? Нажми на микрофон и ответь.</p>'
for q in k.b(100,10,4)['questions']:
    for o in q['options']: ov(o,'audio',o['text']+'.')
k.b(100,10,11)['image']=I(F('65f8a4ed66b0'))
k.b(100,12,12)['image']=I(F('dragon_family_all'))
ov(k.b(100,12,4)['questions'][1],'audio','This is a house.')
b=k.b(100,15,2); oimg(b,0,'dragon_brother',F('beafa809a615')); oimg(b,0,'dragon_father',F('2abe206ef400'))
q=k.b(100,15,5)['questions'][2]; o=q['options'][0]; assert o['text']=='looking'; o['text']='smiling'; o['image']=I(F('c4392991a7c5'))
if o.get('audio_tts') or o.get('audio'): ov(o,'audio','smiling.')
k.obr(100,15,10,'He is looking at the dog.','She is looking at the dog.')
k.obr(100,15,11,'Give her the lemon.','Give her the teapot.')
q=k.b(100,14,4)['questions'][1]; assert q['correct']==[1] and q['options'][3]['text']=='swimming'; del q['options'][3]
q=k.b(100,20,6)['questions'][3]; assert q['correct']==[1] and q['options'][2]['text']=='running'; del q['options'][2]
k.obr(100,21,12,'I have a ball. We should play with a ball!','I have a doll. We should play with a doll!')
k.b(100,23,8)['title']='Нажми на наушники, послушай слово и найди картинку.'
oimg(k.b(100,24,2),0,'c4392991a7c5',F('2abe206ef400'))
k.obr(100,24,12,'I have a green stegosaurus. It is big.','I have a red T-Rex. It is big.')
k.obr(100,25,11,'This is my teddy bear. It is cute!','This is my doll. It is cute!')
k.obr(100,27,11,'I have a teddy bear. It can hug!','I have a T-Rex. It can roar!')
k.obr(100,28,12,'This is my teddy bear. It can hug.','This is my doll. It can dance.')
ov(k.b(100,27,4)['questions'][1],'audio','The T-Rex can fly.')
g=k.b(100,28,6)['groups'][0]; m=len(g['items']); g['items']=[x for x in g['items'] if '68aa77cdcd12' not in x['image']]; assert len(g['items'])==m-1
# модуль 2
k.obr(200,37,10,'I want to buy a ticket for a plane.','I want to buy a ticket for a train.')
gimg(k.b(200,38,7),1,'36cccaf588ed',F('cfbf2b93f908'))
k.obr(200,43,10,'I go hiking. I have a rope.','I go hiking. I have a backpack.')
oimg(k.b(200,43,4),1,'f9bb3ea93cac',F('18285740119f'))
ov(k.b(200,44,9)['questions'][1],'audio',"It's for playing.",'en_GB-alba')
oimg(k.b(200,45,8),0,'0f6e4154d9a0',F('b2600dd2a8f6'))
for dz,no,z in ((48,7,'✅❌'),(51,7,'🍰🧂'),(52,7,'🧳🏛🍎'),(53,6,'🧳🍎🏛')):
    for g,e in zip(k.b(200,dz,no)['groups'],z,strict=True): g['name']=e+' '+g['name'].strip()
g=k.b(200,50,7)['groups'][0]; m=len(g['items']); g['items']=[x for x in g['items'] if '9100a81a131b' not in x['image']]; assert len(g['items'])==m-1
k.obr(200,51,10,"Can I have a cupcake, please? I'll take a juice.","Can I have a pizza, please? I'll take a lemonade.")
k.obr(200,53,11,"I want to travel by plane. I need a yellow ticket. Let's go west!",'I want to go to London. I want to buy stickers.')
k.obr(200,49,9,'An apple.','A banana.'); k.obr(200,50,12,'Look at the painting! It is beautiful!','Look at the dinosaur! It is beautiful!'); k.obr(200,53,10,'I have a camera.','I have a map.')
# модуль 3
gimg(k.b(300,54,7),1,'astronomy_book',F('2026acf18fe8'))
gimg(k.b(300,57,7),0,'0149c0282760',F('f26f047d0041'))
k.b(300,58,9)['groups'][0]['name']='🚀'
for q in k.b(300,59,7)['questions']: q['q']='Вспомни задание 6. Послушай и выбери, кто это говорит.'
b=k.b(300,61,7); ov(b['groups'][1],'audio','rocket.'); gimg(b,1,'111561cd0a74',F('5fd8a3c5c3aa'))
q=k.b(300,69,8)['questions'][1]; q['image']=I(F('97eea687f59f')); ov(q,'audio',"It's a tube.")
q=k.b(300,75,12)['questions'][0]; assert q['correct']==[1]; ov(q,'audio','A shoe, a shirt and socks.'); q['correct']=[0]
gimg(k.b(300,78,7),0,'03d2b3f9c0d7',F('girl_somersault.webp'))
for i,x in enumerate(k.b(300,78,5)['pairs']): x['right_image']=API+f'site/media/shared/listen/n{i+1}.webp'
for dz,no,a,b in ((54,10,"This is my science project. It's the Solar system.","This is my science project. It's a rocket."),(63,10,"I'm going to do yoga.","I'm going to ride on a merry-go-round."),
 (65,10,'I want to take soup in a tube. Yummy!','I want to take an apple. Yummy!'),(69,9,'I am going to do yoga. I want to run and jump.','I am going to ride on a merry-go-round. I want to fly.'),
 (77,11,'This is space food. Soup in a tube. It is yummy!','This is space food. It is an apple. It is yummy!'),(73,10,'The sun is hot. Solar panels give us energy.','The sun is big.')): k.obr(300,dz,no,a,b)
for dz,no,z in ((60,8,'🪐🚀'),(61,7,'🪐🚀'),(62,7,'✅❌'),(75,6,'🔊🔊')):
    for g,e in zip(k.b(300,dz,no)['groups'],z,strict=True): g['name']=e
for dz,no in ((68,8),(76,7)): k.b(300,dz,no)['title']='Разложи: что бывает на Земле, а что в космосе.'
ov(k.b(300,77,9)['questions'][0],'audio','A canape, juice and a cupcake.')
if __name__=='__main__':
    s,n=sql([k],'vych28_wd2_20261228'); open('wd2.sql','w').write(s); print(n,len(s),len(SINT)); print(*[t for t,_ in SINT.values()],sep=' | ')
