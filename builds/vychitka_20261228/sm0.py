from pravki import *
k=Kurs('sm0')
p=k.b(0,1,4)['questions']
for q in p: q['options']=q['options'][:2]; assert max(q['correct'])<2
for no,a,b in ((10,'Three cars.','Seven.'),(11,'Four cats.','Four.'),(12,'Two dogs.','Two.')): k.obr(0,3,no,a,b)
k.obr(1,1,10,'My nose.','My head.')
it=k.b(2,1,10)['items']; assert it[2]['accept'][0]=='brother'; del it[2]
ton(k.b(2,3,6)['questions'][3],'audio','This is my brother.')
p=k.b(3,3,4); p['text']=p['text'].replace('thr__e|E____e|E__','tr__e|E____e|E__'); assert 'tr__e' in p['text']
i=p['text'].split('\n').index('tr__e|E____e|E__'); o={'a':''}; ton(o,'a','tree.','en_GB-alba'); p['line_audio'][i]=o['a']; p['line_audio_tts'][i]=o['a_tts']
q=k.b(3,3,5)['questions'][1]; q['options'][0]['text']='green'; q['options'][1]['text']='fet'; q['options'][2]['text']='bee'
for u,dz,no,t in ((3,4,7,'Послушай вопрос. Про кого спрашивают? Выбери картинку.'),(3,6,8,'Послушай вопрос. Про кого спрашивают? Выбери картинку.'),(4,4,8,'Послушай вопрос. Кому его задают? Выбери картинку.')):
    for q in k.b(u,dz,no)['questions']: q['q']=t
q=k.b(3,5,3)['questions']; q[0]['options'][2]['text']='fit'; q[1]['options'][2]['text']='stop'
o=k.b(3,6,4)['questions'][0]['options'][4]; assert o['text']=='chair'; o['text']='chip'
k.obr(4,1,10,'Swim.','Run.')
p=k.b(5,1,14); p['html']=p['html'].replace('<p>Сначала послушай моё аудио ▶</p><p>Потом нажми на микрофон и расскажи про монстрика так же, как я.</p>','<p>Сначала послушай, как рассказывает о себе другой монстрик ▶</p><p>Потом нажми на микрофон и расскажи про монстрика на картинке: сколько у него глаз, рук и ног.</p>'); assert 'другой монстрик' in p['html']
ton(p,'audio',"I've got two arms. I've got three eyes.")
ton(k.b(5,2,12),'audio','She is a teacher. He is a doctor.')
ton(k.b(5,2,13),'audio','Are you swimming? Are you running?')
if __name__=='__main__':
    s,n=sql([k],'vych28_sm0_20261228'); open('sm0.sql','w').write(s); print(n,len(SINT),*SINT.values())
