import importlib.util,sys,os
def load(kurs):
    s=importlib.util.spec_from_file_location('j_'+kurs.replace('-','_'),os.path.dirname(os.path.abspath(__file__))+f'/jobs_{kurs}.py'); m=importlib.util.module_from_spec(s); s.loader.exec_module(m)
    return next(v for k,v in vars(m).items() if isinstance(v,dict) and v and not k.startswith('__') and all(isinstance(x,dict) and 'p' in x for x in v.values()))
if __name__=='__main__':
    for f in sys.argv[1:]:
        print('#####',f)
        for k,v in load(f).items(): print('\n*',k,v.get('w'),v.get('h'),'ZAPAS' if v.get('zapas') else '','| REF',v.get('ref'),'| #',v.get('n'),v.get('gde'),'| K',v.get('klyuch'),'| P',v['p'][:380])
