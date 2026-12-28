-- Звуки букв в SM0 и в «Reading 7–9 (SM0)» переводим на записи курса 10+.
-- Решение Анны 18.12.2026 («268 заменить записи букв на новые из курса 10+,
-- чего нет в 10+ — оставить»). Новые записи лежат в бакете, папка
-- classroom-media/reading10/zvuki/, ссылку пишем на api.wowteach.ru.
--
-- Карту «какая запись = какая буква» берём из самих блоков: вопрос про звук,
-- верный ответ — одна-две буквы. Заменяем ВСЕ вхождения такой записи в обоих
-- курсах (она же стоит в сортировках и карточках), поэтому идём циклом.
do $mig$
declare
  NOVYJ constant text := 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/reading10/zvuki/';
  r record; n int; vsego int := 0; bukv int := 0;
begin
  create temp table karta as
  with b as (
    select bl.payload
    from classroom_blocks bl
    join classroom_lessons l on l.id = bl.lesson_id
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
    where c.slug in ('sm0', 'reading-sm0')
  ), q as (
    select coalesce(nullif(x->>'q',''), b.payload->>'title') as vopros,
           lower((x->'options'->(x->'correct'->>0)::int)->>'text') as bukva,
           x->>'audio' as staryj
    from b, lateral jsonb_array_elements(b.payload->'questions') x
    where coalesce(x->>'audio','') <> ''
  )
  select distinct staryj,
         case when bukva = 'gg' then 'g' when bukva = 'q' then 'qu' else bukva end as fayl
    from q
   where vopros ilike '%звук%' and length(bukva) between 1 and 2;

  -- в 10+ есть файл не для каждой буквы: чего нет — не трогаем
  delete from karta k where not exists (
    select 1 from storage.objects o
     where o.bucket_id = 'classroom-media' and o.name = 'reading10/zvuki/' || k.fayl || '.mp3');

  create table if not exists classroom_backup_zvuki_bukv_20261218 as
  select bl.* from classroom_blocks bl
   where exists (select 1 from karta k where position(k.staryj in bl.payload::text) > 0);

  for r in select * from karta loop
    update classroom_blocks bl
       set payload = replace(bl.payload::text, r.staryj, NOVYJ || r.fayl || '.mp3')::jsonb
     where position(r.staryj in bl.payload::text) > 0;
    get diagnostics n = row_count;
    vsego := vsego + n;
    if n > 0 then bukv := bukv + 1; end if;
  end loop;

  raise notice 'букв заменено: %, правок в блоках: %', bukv, vsego;
end $mig$;
