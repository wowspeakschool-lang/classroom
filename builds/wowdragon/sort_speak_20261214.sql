-- Wow Dragon: «Назови, что разложил» переезжает в поле speak своей сортировки (14.12.2026).
-- ТЗ — docs/tz_platforma_sort_nazovi.md. Платформа: wowspeak-platform 22704aa.
-- Берём speaking «Назови…» сразу после sort, без своей картинки (3 блока с image+sample
-- остаются отдельными заданиями). Отдельный блок удаляется, урок перенумеровывается.
-- Замороженные копии учеников не трогаем. Идемпотентно: повторный запуск пар не найдёт.
do $mig$
declare n_pairs int; n_upd int; n_del int;
begin
  create temp table _pr on commit drop as
  select b.id sid, p.id pid, b.lesson_id, b.payload sp
  from classroom_blocks b
  join classroom_blocks p on p.lesson_id = b.lesson_id and p.sort_order = b.sort_order - 1 and p.type = 'sort'
  where b.type = 'speaking' and b.payload->>'title' ilike 'назови%'
    and not b.payload ? 'image' and not (p.payload ? 'speak');
  select count(*) into n_pairs from _pr;

  create table if not exists classroom_backup_wd_sort_speak_20261214 as
  select * from classroom_blocks where lesson_id in (select lesson_id from _pr);

  update classroom_blocks x
     set payload = x.payload || jsonb_build_object('speak',
           (_pr.sp - 'sample' - 'sample_tts') || jsonb_build_object('needs_review', true))
    from _pr where x.id = _pr.pid;
  get diagnostics n_upd = row_count;

  delete from classroom_blocks where id in (select sid from _pr);
  get diagnostics n_del = row_count;

  update classroom_blocks set sort_order = sort_order + 1000
   where lesson_id in (select lesson_id from _pr);
  update classroom_blocks x set sort_order = r.rn - 1
    from (select id, row_number() over (partition by lesson_id order by sort_order) rn
            from classroom_blocks where lesson_id in (select lesson_id from _pr)) r
   where x.id = r.id;

  if n_upd <> n_pairs or n_del <> n_pairs then
    raise exception 'pairs %, updated %, deleted %', n_pairs, n_upd, n_del;
  end if;
  raise notice 'pairs %, updated %, deleted %', n_pairs, n_upd, n_del;
end $mig$;
