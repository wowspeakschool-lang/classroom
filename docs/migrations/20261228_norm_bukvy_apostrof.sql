-- 28.12.2026, решение Анны («296 засчитывать»): русская буква-двойник, вид апострофа, пробел перед знаком и смайлик - не ошибка.
-- СТАТУС: НЕ ПРИМЕНЕНО. 28.12 запрос завис на подтверждении и в базу не записался. Имя миграции: classroom_norm_bukvy_apostrof_20261228.
-- Проверено примеркой: 7757 вариантов ответов, разные слова нигде не сливаются; 72 пункта у 32 учеников,
-- 34 уже поправили учителя (их отметки не трогаем), пересчитать 38.
create table if not exists classroom_backup_norm_bukvy_func_20261228 as
select p.proname, pg_get_functiondef(p.oid) def, now() saved_at from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname='classroom__norm';
alter table classroom_backup_norm_bukvy_func_20261228 enable row level security;

-- 1. ответы, которые прежняя проверка не засчитала
create temp table t_kand on commit drop as
select * from (
select x.id, x.enrollment_id, b.lesson_id, r.key k, x.answers->>r.key otv,
  case when b.type='exact_input' then b.payload->'items'->(r.key::int)->'accept' else public.classroom__gaps_accept(b.payload->>'text')->(r.key::int) end acc
from classroom_submissions x join classroom_blocks lb on lb.id=x.block_id and lb.type in ('exact_input','gaps'),
 lateral public.classroom__enr_block(x.enrollment_id,x.block_id) b,
 lateral jsonb_each(case when jsonb_typeof(x.answers->'__results')='object' then x.answers->'__results' else '{}' end) r
where b.type in ('exact_input','gaps') and r.value='false'::jsonb and coalesce(x.answers->>r.key,'')<>'' and not (coalesce(x.overrides,'{}'::jsonb) ? r.key)) q
where not exists (select 1 from jsonb_array_elements_text(acc) a where public.classroom__norm(a)=public.classroom__norm(otv));

-- 2. новая проверка
create or replace function public.classroom__norm(p text) returns text language sql immutable as $f$
  -- 26.12.2026: точка в конце ответа не ошибка. 28.12.2026: русские буквы-двойники (е, о, а…), любой апостроф
  -- (и запятая вместо него: can,t), пробел перед ? ! . , и смайлик рядом со словом - тоже не ошибка.
  -- Русский текст не переводим: двойники меняем, только если других русских букв в строке нет.
  select nullif(coalesce(nullif(regexp_replace(z, '[ .]+$', ''), ''), z), '') from (
    select btrim(regexp_replace(regexp_replace(e, '\s+', ' ', 'g'), ' +([?!.,])', '\1', 'g')) z from (
      select case when em ~ '[[:alnum:]]' then em else a end e from (
        select a, regexp_replace(a, '[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u20E3]', '', 'g') em from (
          select regexp_replace(regexp_replace(lower(case when h ~ '[а-яёА-ЯЁ]' then t else h end),
                   '[’‘`´ʼ′]', '''', 'g'), '([a-z]),(t|s|m|re|ve|ll|d)(?![a-z])', '\1''\2', 'g') a from (
            select coalesce(p, '') t, translate(coalesce(p, ''), 'АВЕКМНОРСТХУасеорхукіѕј', 'ABEKMHOPCTXYaceopxykisj') h) q0) q1) q2) q3) q4;
$f$;

-- 3. что из них засчитывается теперь; число сверить с примеркой (38 на 28.12, новые ответы могут добавиться)
create temp table t_norm on commit drop as
select * from t_kand where exists (select 1 from jsonb_array_elements_text(acc) a where public.classroom__norm(a)=public.classroom__norm(otv));
do $$ declare n int := (select count(*) from t_norm); begin if n < 38 or n > 45 then raise exception 'ждали около 38 пунктов, вышло %', n; end if; end $$;

create table classroom_backup_norm_bukvy_otvety_20261228 as select s.*, now() saved_at from classroom_submissions s where s.id in (select id from t_norm);
create table classroom_backup_norm_bukvy_progress_20261228 as
select g.*, public.classroom__lesson_auto_score(g.enrollment_id,g.lesson_id) do_pravki, now() saved_at from classroom_progress g
where exists (select 1 from t_norm t where t.enrollment_id=g.enrollment_id and t.lesson_id=g.lesson_id);
alter table classroom_backup_norm_bukvy_otvety_20261228 enable row level security;
alter table classroom_backup_norm_bukvy_progress_20261228 enable row level security;

-- 4. пересчёт: балл может только вырасти, оценка учителя и его отметки не меняются
update classroom_submissions s set answers = jsonb_set(s.answers,'{__results}', (s.answers->'__results')||z.r)
from (select id, jsonb_object_agg(k,true) r from t_norm group by id) z where z.id=s.id;
update classroom_submissions s set auto_score = (select round(count(*) filter (where value='true'::jsonb)*100.0/count(*)) from jsonb_each(s.answers->'__results'))
where s.id in (select id from t_norm);
update classroom_progress g set auto_score = z.n, score = case when g.teacher_score is null and g.score is not null and g.score=g.auto_score then z.n else g.score end
from (select b.id, public.classroom__lesson_auto_score(b.enrollment_id,b.lesson_id) n from classroom_backup_norm_bukvy_progress_20261228 b where b.auto_score is not null and b.auto_score=b.do_pravki) z
where z.id=g.id and z.n > g.auto_score;
