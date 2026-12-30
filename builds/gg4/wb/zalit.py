# -*- coding: utf-8 -*-
"""Весь курс Go Getter 4 -> SQL для заливки черновиками (просьба Анны 30.12.2026).
Звук слов и фраз берётся из zvuki.json: текст пометки -> [файл, голос]. python3 builds/gg4/wb/zalit.py <выход.sql>
Только insert: если в курсе уже есть уроки, скрипт останавливается и ничего не меняет."""
import json, sys, runpy, io, contextlib, os
D = os.path.dirname(os.path.abspath(__file__)) + '/'
A = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/gg4/'
ZV = json.load(open(D + 'zvuki.json')); net = set()
RASS = {0: 13, 1: 12, 3: 13, 5: 13}
YU = ['Unit 0 · Get started!', 'Unit 1 · Who we are', 'Unit 2 · Working hard', 'Unit 3 · That’s exciting!', 'Unit 4 · A good story', 'Unit 5 · Don’t stop the music!', 'Unit 6 · Protect the planet', 'Unit 7 · Material world', 'Unit 8 · That’s life', 'Final Test']

def zvuk(x):
    if isinstance(x, list): [zvuk(y) for y in x]
    if isinstance(x, dict):
        for k in list(x):
            if k.endswith('_tts') and isinstance(x[k], dict) and not x.get(k[:-4]):
                z = ZV.get(x[k]['text'])
                if z: x[k[:-4]] = A + 'slova/' + z[0] + '.mp3'; x[k] = {'text': x[k]['text'], 'voice': z[1]}
                else: net.add(x[k]['text'])
            else: zvuk(x[k])

def tests7():
    with contextlib.redirect_stdout(io.StringIO()): return runpy.run_path(D + '../u7/build.py')['BLOKI']

R = []; n_b = 0
for n, yu in enumerate(YU):
    j = json.load(open(D + f'u{n}/u{n}.json')); U = [(t, 'homework', i, b) for i, (t, b) in enumerate(j['uroki'])]
    test = tests7() if n == 7 else j['test']
    U.append(('Final Test', 'test', 0, test) if n == 9 else (f'Unit {n} Test', 'test', 0 if n == 0 else 10, test))
    if n in RASS:
        p = test[RASS[n] - 1][1]; assert p.get('audio') == '', n
        p['audio'] = A + f'u{n}/gg4_u{n}_test_b{RASS[n]}_v2.mp3'
    zvuk([b for u in U for b in u[3]])
    R.append(dict(t=yu, y=n, u=[dict(t=t, k=k, s=s, b=[dict(t=a, p=p) for a, p in b]) for t, k, s, b in U])); n_b += sum(len(u[3]) for u in U)
s = json.dumps(R, ensure_ascii=False, separators=(',', ':')); assert '$gg4$' not in s and 'classroom.wowteach.ru' not in s and 'supabase.co' not in s and 'data:' not in s
n_u = sum(len(r['u']) for r in R)
open(sys.argv[1], 'w').write(f'''-- Go Getter 4: {n_u} уроков, {n_b} блоков, всё черновиками. Собрано builds/gg4/wb/zalit.py
do $z$
declare d jsonb := $gg4${s}$gg4$::jsonb; c uuid; v uuid; l uuid; y jsonb; u jsonb; a int; b int;
begin
  if exists (select 1 from classroom_courses where slug = 'gg4') then raise exception 'курс gg4 уже есть'; end if;
  update classroom_courses set sort_order = sort_order + 1 where sort_order >= 7;
  insert into classroom_courses (slug, title, sort_order) values ('gg4', 'Go Getter 4', 7) returning id into c;
  for y in select * from jsonb_array_elements(d) loop
    insert into classroom_units (course_id, title, sort_order) values (c, y->>'t', (y->>'y')::int) returning id into v;
    for u in select * from jsonb_array_elements(y->'u') loop
      insert into classroom_lessons (unit_id, title, kind, sort_order, is_published) values (v, u->>'t', u->>'k', (u->>'s')::int, false) returning id into l;
      insert into classroom_blocks (lesson_id, type, payload, sort_order)
      select l, x->>'t', x->'p', i - 1 from jsonb_array_elements(u->'b') with ordinality z(x, i);
    end loop;
  end loop;
  select count(distinct le.id), count(bl.id) into a, b from classroom_units un join classroom_lessons le on le.unit_id = un.id join classroom_blocks bl on bl.lesson_id = le.id where un.course_id = c;
  if a <> {n_u} or b <> {n_b} then raise exception 'ожидали {n_u} уроков и {n_b} блоков, вышло % и %', a, b; end if;
end $z$;
''')
print('уроков', n_u, 'блоков', n_b, 'КБ', os.path.getsize(sys.argv[1]) // 1024, 'без звука:', len(net), sorted(net)[:5])
