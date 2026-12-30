import json,re,pickle
D='/home/user/classroom/builds/fonika_10_12/v2/'; slug=lambda t:re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_')
A=json.load(open(D+'dz/audio.json')); HW={a[1] for a in A.values() if a[0]=='f'}; LS={}
for i in range(1,11):
    for t in json.load(open(f'{D}uroki/u{i}.voice.json')):
        if ' ' in t and not t.startswith('name '): LS.setdefault(t,[]).append(i)
v=lambda t:pickle.load(open(f'phr/{slug(t)}.pkl','rb'))[1]
heard={slug(t) for t in HW}
ae=set('sam dan tap taps pat cat map man bag hat van sand stand am back black crack jam pan fan nap cap mad sad ran sat vans chats has have bath'.split())
W=lambda t:set(re.findall('[a-z]+',t.lower()))
todo={}
for t in sorted(HW|set(LS)):
    if v(t)=='amy': continue
    if W(t)&{'sam','tap','taps'} or (slug(t) not in heard and W(t)&ae): todo.setdefault(slug(t),t)
todo.setdefault(slug('A, B, C, D — from A to Z!'),'A, B, C, D — from A to Z!')
if __name__=='__main__': print(len(todo)); print(*todo.values(),sep='\n')
