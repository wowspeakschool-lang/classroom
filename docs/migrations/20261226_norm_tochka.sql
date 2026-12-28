-- 26.12.2026, решение Анны («160 да»): точка в конце ответа не ошибка.
-- Прежняя функция - classroom_backup_functions_norm_20261226.
create or replace function public.classroom__norm(p text) returns text language sql immutable as $f$
  select nullif(coalesce(nullif(regexp_replace(t, '[ .]+$', ''), ''), t), '')
    from (select btrim(regexp_replace(lower(coalesce(p, '')), '\s+', ' ', 'g')) t) x;
$f$;
