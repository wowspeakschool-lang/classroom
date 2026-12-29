# -*- coding: utf-8 -*-
"""SQL заливки табличек SM3 («Ставь таблички SM3», 29.12.2026): 21 вставка, 3 замены правила."""
import json, pathlib
P = pathlib.Path('builds/sm3/tablichki')
C = json.loads((P / 'tablichki.json').read_text(encoding='utf-8'))
ids = ','.join(f"'{v['lid']}'" for v in C.values())
o = [f"""-- копия всех блоков 24 домашек; повторный запуск останавливается сам
create table classroom_backup_sm3_tablichki_20261229 as
select * from classroom_blocks where lesson_id in ({ids});
alter table classroom_backup_sm3_tablichki_20261229 enable row level security;
do $chk$ begin
  if exists (select 1 from classroom_blocks where lesson_id in ({ids}) and payload->>'html' like '%max-width:680px%')
  then raise exception 'таблички уже стоят'; end if;
end $chk$;"""]
for k, v in C.items():
    n, l = v['mesto'] - 1, v['lid']
    pl = f"$blk${json.dumps({'html': v['html']}, ensure_ascii=False)}$blk$::jsonb"
    if v['zamena']:
        o.append(f"""-- {k}: вместо прежнего правила
do $z$ begin
  update classroom_blocks set payload = {pl}
   where lesson_id = '{l}' and sort_order = {n} and type = 'text' and payload->>'html' ~ '(правило|Куда и зачем)';
  if not found then raise exception '{k}: на месте не правило'; end if;
end $z$;""")
    else:
        o.append(f"""-- {k}
update classroom_blocks set sort_order = sort_order + 1000 where lesson_id = '{l}' and sort_order >= {n};
insert into classroom_blocks (lesson_id, type, payload, sort_order) values ('{l}', 'text', {pl}, {n});
update classroom_blocks set sort_order = sort_order - 999 where lesson_id = '{l}' and sort_order >= 1000;""")
(P / 'zalit_20261229.sql').write_text('\n'.join(o), encoding='utf-8')
