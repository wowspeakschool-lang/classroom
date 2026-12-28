# -*- coding: utf-8 -*-
"""Мини-диктанты из слов ДЗ 1 в ДЗ 2-7: пробный юнит GG3 Unit 2 (24.12.2026)."""
import json,re
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
A={'trolley':'1795857084357_tts_1795857084357','basket':'1795857086437_tts_1795857086437','bag':'1795857088551_tts_1795857088551','offer':'1795857090615_tts_1795857090615','change':'1795857096147_tts_1795857096147','price':'1795857098574_tts_1795857098574','receipt':'1795857101341_tts_1795857101341','queue':'1795857103297_tts_1795857103297'}
F={'trolley':'shopping trolley','basket':'shopping basket','bag':'shopping bag','offer':'special offer'}
zv=lambda w:{'audio':S+f'uploads/{A[w]}.mp3','audio_tts':{'text':F.get(w,w)+'.','voice':'en_GB-alba'}}
acc=lambda *w:[x for y in w for x in (y,y[0].upper()+y[1:])]
im=lambda f:S+'site/media/gg3/u2/'+f
T='Мини-диктант 📝 '
D={
2:('151f58d2-3a64-40e3-aeb2-007cfd4b5ccc','quiz',{'title':T+'Послушай и выбери, как это пишется','questions':[dict(q='',type='single',options=[{'text':o} for o in ops],correct=[k],**zv(w)) for w,ops,k in [
 ('receipt',['reciept','receipt','receit'],1),('queue',['queue','quene','queu'],0),('trolley',['shopping troley','shopping trolly','shopping trolley'],2),('change',['chenge','change','chainge'],1),('basket',['shopping basket','shoping basket','shopping bascket'],0)]]}),
3:('e5d38360-04c5-4ec6-8052-c890343bb6d3','exact_input',{'title':T+'Найди в каждом предложении слово с ошибкой и напиши только это слово, но правильно','items':[
 {'prompt':'Write a shopping lisst before you go to the supermarket.','accept':acc('list','shopping list')},{'prompt':"What's the prise of this backpack?",'accept':acc('price')},{'prompt':'This shoping bag is too small for all these things.','accept':acc('shopping','shopping bag')},{'prompt':'Look at this speshal offer: two T-shirts for £10.','accept':acc('special','special offer')},{'prompt':'The casheer in this shop is very friendly.','accept':acc('cashier')}]}),
4:('160d97ff-9e16-4efe-ac34-2c5a8d791e6f','exact_input',{'title':T+'Посмотри на картинку и напиши слово','items':[
 {'image':im('queue_wb.webp'),'prompt':'очередь','accept':acc('queue','a queue')},{'image':im('cash_v2.webp'),'prompt':'наличные','accept':acc('cash')},{'image':im('receipt_v2.webp'),'prompt':'чек','accept':acc('receipt','a receipt')},{'image':im('card_v2.webp'),'prompt':'банковская карта','accept':acc('card','a card')},{'image':im('shopping_list_v2.webp'),'prompt':'список покупок','accept':acc('shopping list','a shopping list')}]}),
5:('07ce714e-3f10-4ff6-896d-f902106e5403','exact_input',{'title':T+'Послушай и напиши','items':[dict(prompt=p,accept=acc(F.get(w,w)),**zv(w)) for w,p in [('price','одно слово'),('bag','два слова'),('change','одно слово'),('offer','два слова'),('basket','два слова')]]}),
6:('1150560b-3a50-4fff-b7cb-d117964d0bcc','gaps',{'mode':'type','title':T+'Впиши слово по смыслу, первая буква дана в скобках','text':"The __cashier__ (c…) took our money and gave us the receipt.\nWe needed a lot of food, so we took a shopping __trolley__ (t…), not a basket.\nI haven't got any cash. Can I pay by __card__ (c…)?\nThese trainers are only £20 this week. It's a special __offer__ (o…).\nThere were ten people in the __queue__ (q…), so we waited for a long time."}),
7:('5009a28c-4777-427b-9db6-fa60fd370a09','exact_input',{'title':T+'Посмотри на картинку и напиши слово, как в тесте','items':[
 {'image':im('shopping_basket_v2.webp'),'prompt':'корзина для покупок','accept':acc('basket','shopping basket','a shopping basket')},{'image':im('change_v2.webp'),'prompt':'сдача','accept':acc('change')},{'image':im('shopping_trolley_v2.webp'),'prompt':'тележка для покупок','accept':acc('trolley','shopping trolley','a shopping trolley')},{'image':im('cash_v2.webp'),'prompt':'наличные','accept':acc('cash')},{'image':im('receipt_v2.webp'),'prompt':'чек','accept':acc('receipt','a receipt')}]}),
}
if __name__=='__main__':
    al=','.join(f"'{v[0]}'" for v in D.values()); o=['do $q$ begin',f'create table classroom_backup_gg3_u2_diktanty_20261224 as select * from classroom_blocks where lesson_id in ({al});','alter table classroom_backup_gg3_u2_diktanty_20261224 enable row level security;']
    for h,(l,t,p) in D.items():
        j=json.dumps(p,ensure_ascii=False); assert '$b$' not in j
        if h==7: o.append(f"update classroom_blocks set payload=$b${j}$b$::jsonb where id='94fc4b42-52ac-4c8f-a805-fc2d09acc05d' and lesson_id='{l}' and type='{t}'; if not found then raise exception 'dz7'; end if;"); continue
        o+= [f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{l}' and sort_order>=1;",f"insert into classroom_blocks(lesson_id,type,payload,sort_order) values ('{l}','{t}',$b${j}$b$::jsonb,1);",f"update classroom_blocks set sort_order=sort_order-999 where lesson_id='{l}' and sort_order>=1000;"]
    o.append('end $q$;'); open('gg3_u2.sql','w').write('\n'.join(o)+'\n')
    import urllib.request as r
    for u in sorted(set(re.findall(r'https://[^"]+\.(?:webp|mp3)','\n'.join(o)))): assert r.urlopen(r.Request(u,method='HEAD')).status==200,u
    print('ok',len('\n'.join(o)))
