# -*- coding: utf-8 -*-
"""Правки по вычитке 28.12.2026: меняем payload в памяти, на выходе SQL с копией и сверкой прежнего содержимого.
Выгрузка уроков — /tmp/.../vych/<курс>.json (в репозиторий не кладём)."""
import json, copy, sys, pathlib
V = pathlib.Path('/tmp/claude-0/s/505581203606/scratchpad/vych')
class Kurs:
    def __init__(s, k):
        s.k = k; s.d = json.load(open(V/f'{k}.json')); s.new = {}
        for b in s.d:
            if isinstance(b['p'], str): b['p'] = json.loads(b['p'])
    def b(s, u, dz, no, typ=None):
        """u — юнит, dz — номер домашки, no — номер как в редакторе"""
        r = [b for b in s.d if b['u'] == u and b['l'].split()[-1] == str(dz) and b['no'] == no]
        assert len(r) == 1, (s.k, u, dz, no, len(r))
        b = r[0]
        if typ: assert b['type'] == typ, (u, dz, no, b['type'])
        if b['id'] not in s.new: s.new[b['id']] = (b, copy.deepcopy(b['p']))
        return s.new[b['id']][1]
    def rep(s, u, dz, no, *pary):
        """замена текста по всему payload: каждая пара (было, стало) обязана найтись"""
        p = s.b(u, dz, no); t = json.dumps(p, ensure_ascii=False)
        for a, z in pary:
            a1 = json.dumps(a, ensure_ascii=False)[1:-1]; z1 = json.dumps(z, ensure_ascii=False)[1:-1]
            assert a1 in t, ('нет текста', s.k, u, dz, no, a)
            t = t.replace(a1, z1)
        n = json.loads(t); p.clear(); p.update(n)
    def acc(s, u, dz, no, i, *slova):
        """добавить варианты ответа в пункт i (с единицы)"""
        a = s.b(u, dz, no, 'exact_input')['items'][i-1]['accept']
        for w in slova:
            for x in (w, w[0].upper()+w[1:]):
                if x not in a: a.append(x)
def sql(kursy, imya):
    ch = [(b, p) for k in kursy for b, p in k.new.values() if p != b['p']]
    ids = ','.join(f"'{b['id']}'" for b, _ in ch)
    o = [f'create table if not exists classroom_backup_{imya} as select * from classroom_blocks where id in ({ids});']
    q = lambda x: '$pl$' + json.dumps(x, ensure_ascii=False) + '$pl$::jsonb'
    for b, p in ch:
        assert '$pl$' not in json.dumps(p)
        o.append(f"do $u$ begin update classroom_blocks set payload = {q(p)} where id = '{b['id']}' and payload = {q(b['p'])};\n"
                 f"if not found then raise exception 'блок изменился: {b['u']} {b['l']} {b['no']}'; end if; end $u$;")
    return '\n'.join(o) + '\n', len(ch)
import re, hashlib
API='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
_z={}
def _idx():
    for f in V.glob('*.json'):
        if f.stem not in 'sm0 sm1 sm2 sm3 gg1 gg2 gg3 wd1 wd2 prochee'.split(): continue
        for b in json.load(open(f)):
            p=b['p'] if isinstance(b['p'],dict) else json.loads(b['p'])
            def w(o):
                if isinstance(o,dict):
                    for k,v in o.items():
                        if k.endswith('_tts') and isinstance(v,dict) and o.get(k[:-4]) and isinstance(o[k[:-4]],str): _z.setdefault((v.get('text'),v.get('voice')),o[k[:-4]])
                        w(v)
                elif isinstance(o,list): [w(x) for x in o]
            w(p)
SINT={}   # что синтезировать: путь -> (текст, голос)
def ton(o, key, text, voice='en_US-amy'):
    if not _z: _idx()
    u=_z.get((text,voice))
    if not u:
        s=re.sub(r'[^a-z0-9]+','_',text.lower()).strip('_')[:50]+'_'+hashlib.md5((text+voice).encode()).hexdigest()[:4]+('' if 'amy' in voice else '_gb')
        u=API+f'vych28/{s}.mp3'; SINT[f'vych28/{s}.mp3']=(text,voice)
    o[key]=u; o[key+'_tts']={'text':text,'voice':voice}
def _obr(s,u,dz,no,old,new,voice=None):
    p=s.b(u,dz,no); t=p.get('sample_tts'); t=t if isinstance(t,dict) else {'text':t}
    assert t['text']==old,(s.k,u,dz,no,t['text']); ton(p,'sample',new,voice or t.get('voice') or 'en_US-amy')
Kurs.obr=_obr
def _img(s,u,dz,no,a,z,n=None):
    """заменить картинку a на z (имя файла в media) в блоке; n — сколько раз должна встретиться"""
    p=s.b(u,dz,no); t=json.dumps(p); c=len(re.findall(r'[^"]*/'+re.escape(a),t)); assert c and (n is None or c==n),(s.k,u,dz,no,a,c)
    assert (pathlib.Path('/home/user/classroom/media')/z).exists() or z.startswith('vych28/'),z
    t=re.sub(r'(?<=")[^"]*/'+re.escape(a)+'(?=")',API+'site/media/'+z,t); p2=json.loads(t); p.clear(); p.update(p2)
Kurs.img=_img
I=lambda f: API+'site/media/'+f
def F(imya, papki=('wow-dragon-1','wow-dragon-2')):
    M=pathlib.Path('/home/user/classroom/media')
    r=[p for d in papki for p in (M/d).rglob(imya+'*')]; assert r,imya
    return str(r[0].relative_to(M))
def opt(p,qi,oi,text,img,snd,voice='en_US-amy'):
    o=p['questions'][qi]['options'][oi]; o['text']=text; o['image']=I(img)
    if snd: ton(o,'audio',snd,voice)
def oimg(b,qi,a,z):
    o=[x for x in b['questions'][qi]['options'] if a in (x.get('image') or '')]; assert len(o)==1,(a,len(o)); o[0]['image']=I(z)
def gimg(b,gi,a,z):
    o=[x for x in b['groups'][gi]['items'] if a in x['image']]; assert len(o)==1,(a,len(o)); o[0]['image']=I(z)
