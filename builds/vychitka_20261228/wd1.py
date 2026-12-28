from pravki import *
k=Kurs('wd1'); L='wow-dragon-1/legacy/'; N='wow-dragon-1/new/'
I=lambda f:API+'site/media/'+f
# модуль 1
k.obr(1,2,9,'Dragon is happy.','Teddy bear is happy.')
k.obr(1,5,9,'Blue.','Red.')
p=k.b(1,13,6); par=[]
for w,(m,b) in {'dog':('b1bac8f644b7','21a618ef6268'),'car':('7db28ef355ce','90fbe27bcf35'),'doll':('89a3eb5e4bbc','c640b9b1a70a')}.items():
    for r,f in (('small',m),('big',b)):
        q={'left':'🔊','right':f'{r} {w}','right_image':I(L+f+'.webp')}; ton(q,'left_audio',f'a {r} {w}.'); par.append(q)
p['pairs']=[par[i] for i in (0,3,4,1,2,5)]; p['title']='Послушай и найди картинку: big или small?'
def opt(p,qi,oi,text,img,snd):
    o=p['questions'][qi]['options'][oi]; o['text']=text; o['image']=I(img)
    if snd: ton(o,'audio',snd)
p=k.b(1,16,8); opt(p,0,1,'toy fish',L+'a62ed63bcb05.webp','toy fish.'); opt(p,1,2,'toy dog',L+'c6bb77bc0143.webp','toy dog.')
k.obr(1,16,10,'It is a toy fish.',"It is a toy fish. It's small.")
for n,no in ((1,10),(2,11)): k.b(1,12,no)['title']=f'Повтори вопрос и ответ 🎤 ({n} из 2)'
k.b(1,14,7)['title']='Послушай, какой зверь безобразничает, и соедини его с таким же милым зверем.'
k.obr(1,14,12,'It is a bad fish.','It is a cute cat.')
a={n:(k.b(1,21,n)['sample'],dict(k.b(1,21,n)['sample_tts'])) for n in (10,11,12)}
for n,src in ((10,12),(11,10),(12,11)): k.b(1,21,n)['sample'],k.b(1,21,n)['sample_tts']=a[src]
opt(k.b(1,22,7),1,1,'broccoli lemonade',L+'b104b10386bd.webp','broccoli lemonade.')
opt(k.b(1,23,10),0,0,'pizza',L+'d2e240a287ad.webp','pizza.')
ton(k.b(1,23,6)['questions'][2],'audio',"It's a pizza cake.")
q=k.b(1,25,6)['questions'][2]; assert q['options'][1]['text']=='swim'; del q['options'][1]; q['correct']=[1]
ton(k.b(1,26,6)['questions'][1],'audio',"It's a broccoli ice cream."); ton(k.b(1,26,6)['questions'][2],'audio',"It's a fish cake.")
# модуль 2
k.img(2,36,6,'ac7e77446fa6.webp',L+'c776a71c13cd.webp',1)
k.b(2,36,6)['speak'].update(title='Скажи, во что одеты ребята из группы «в школу» 🎤',html='<p>Нажми на микрофон и скажи по-английски, во что они одеты.</p>')
k.obr(2,52,11,'I have a jacket.','They are jeans. I like jeans.')
k.rep(2,43,11,('Нарисуй и расскажи','Покажи поделку и расскажи'))
for dz,no,x,y in ((30,11,"It's a pen.","It's a ball."),(34,9,'I have a pen.','I have a pencil.'),(35,11,'Scizors.','A book.'),(37,10,"It's a T-shirt.","It's a bag."),
  (41,10,"I have a jacket. I don't have a skirt.","I have a T-shirt. I don't have a skirt."),(43,10,"It's a green skirt.","It's a red jacket."),(47,11,"It's a pink square.","It's a green square."),
  (49,10,"A cat can run. A cat can't fly.","A dog can run. A dog can't fly."),(50,11,'One orange circle.','Two red squares.'),(51,9,'A pink circle.','A blue square.'),
  (39,12,'My favourite is the green skirt.','My favourite skirt is green.')): k.obr(2,dz,no,x,y)
for no in (3,4,7,9): k.img(2,40,no,'lc_u.webp',L+'0f02bfd29b5f.webp')
k.rep(2,42,3,('туфли','обувь'))
# модуль 3
k.b(3,56,6)['speak'].update(title='Назови комнаты, в которые ты всё разложил 🎤',html='<p>Нажми на микрофон и назови комнаты по-английски.</p>')
opt(k.b(3,58,7),2,0,'clean teddy bear',L+'ecb2a5e66437.webp','clean teddy bear.')
k.obr(3,59,12,"It's a sofa.","It's a bed.")
def oimg(b,qi,a,z):
    o=[x for x in b['questions'][qi]['options'] if x['image'].endswith(a)]; assert len(o)==1; o[0]['image']=I(z)
oimg(k.b(3,60,2),2,'cf9c336727fc.webp',L+'a0f1f0b58768.webp'); oimg(k.b(3,61,2),4,'cfbf2b93f908.webp',L+'a0f1f0b58768.webp')
oimg(k.b(3,62,2),4,'3c66f143dbea.webp',L+'c0c9309cbf59.webp'); oimg(k.b(3,73,2),3,'9d00edc88d31.webp',N+'weather_snowy.webp')
g=k.b(3,60,6)['groups'][0]; assert g['items'][2]['image'].endswith('be8e6ea047a3.webp'); del g['items'][2]
for dz,no in ((57,3),(59,3)):
    for c in k.b(3,dz,no)['cards']:
        if c['text']=='bag': c['translation']='рюкзак, сумка'
        if 'shelf' in c['text'] and c.get('translation')=='книжная полка': c['translation']='книжный шкаф'
for dz,no,i in ((65,6,2),(69,7,1)):
    q=k.b(3,dz,no)['questions'][i]; assert q['image'].endswith('41093a2a71f7.webp') and q['options'][3]['audio_tts']['text']=='next to.' and q['correct']==[2]; del q['options'][3]
g=k.b(3,74,5)['groups'][0]; assert g['items'][1]['image'].endswith('c42f4241078b.webp'); g['items'][1]['image']=I(N+'cheetah_fast.webp')
for dz,no in ((74,6),(76,4)):
    q=k.b(3,dz,no)['questions']; assert q[3]['image'].endswith('c42f4241078b.webp'); del q[3]
k.b(3,74,3)['title']='Новые слова. Нажми на карточку и повтори слово за голосом.'
q=k.b(3,75,4)['questions'][2]['options'][2]; q['text']='tent'; q['image']=I(L+'9ca164086d92.webp')
for dz,no,x,y in ((63,12,'We need a skirt.','We need a jacket.'),(65,11,'a mountin.','a tree.'),(69,12,"I like the mountins. I don't like the jungle.","I like the river. I don't like the jungle."),
  (70,12,"I have a triplet. It's pink with blue wheels.","I have a triplet. It's green with orange wheels."),(70,13,"It's a blue car with pink wheels.","It's a red car with green wheels."),
  (71,12,"We need a triplet. We don't need a book.","We need a bottle of water. We don't need a book."),(73,12,'I like purple glasses.','I like red glasses.'),
  (77,13,'I like the jungle.','I like the forest.'),(78,12,"It's a prize. It's big and yellow.","It's a prize. It's small and pink.")): k.obr(3,dz,no,x,y)
g=k.b(2,46,7)['groups']; g[1]['name']='🔺'; g[2]['name']='🟦'
for dz,no in ((43,9),(51,8)):
    g=k.b(2,dz,no)['groups'][1]; assert g['audio_tts']['text']=='tools.'; ton(g,'audio','Cut, glue, colour.')
k.obr(3,79,13,'I like my bedroom.','I like my kitchen.')
k.b(3,77,8)['speak']['title']='Скажи про каждую картинку: win или lose 🎤'
if __name__=='__main__':
    s,n=sql([k],'vych28_wd1_20261228'); open('wd1.sql','w').write(s); print(n,len(s),len(SINT)); [print(a,b) for a,b in SINT.items()]
