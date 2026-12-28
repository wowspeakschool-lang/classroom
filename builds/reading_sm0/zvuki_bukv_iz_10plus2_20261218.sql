-- Второй проход: звуки, которые стоят не в «выбери букву», а в заданиях
-- «выбери слова с этим звуком». Какой это звук — определено по верным ответам
-- (car + star + park → /ar/, duck + sock + kick → /k/ и так далее).
-- Что есть в курсе 10+ — заменяем; ng, ai и ay там не записаны, их не трогаем.
do $mig$
declare
  r record; n int; vsego int := 0;
  pary text[][] := array[
    ['uploads/1788459694262_rec_1788459694261.webm', 't'],
    ['uploads/1788459890618_rec_1788459890618.webm', 'p'],
    ['uploads/1789071480361_rec_1789071480361.webm', 'sh'],
    ['uploads/1789071503526_sh.webm',                'sh'],
    ['uploads/1789071508403_sh.webm',                'sh'],
    ['uploads/1789153514931_rec_1789153514931.webm', 'sh'],
    ['uploads/1789072087625_rec_1789072087625.webm', 'ch'],
    ['uploads/1789073542352_tts_1789073542352.mp3',  'ar'],
    ['uploads/1789154002884_rec_1789154002884.webm', 'ar'],
    ['uploads/1789152689369_rec_1789152689369.webm', 'a'],
    ['uploads/1789152707343_rec_1789152707343.webm', 'u'],
    ['uploads/1789154008200_rec_1789154008200.webm', 'k']];
  i int;
begin
  create table if not exists classroom_backup_zvuki_bukv2_20261218 as
  select bl.* from classroom_blocks bl
   where exists (select 1 from unnest(pary[:][1:1]) s
                  where position(s in bl.payload::text) > 0);

  for i in 1 .. array_length(pary, 1) loop
    update classroom_blocks bl
       set payload = replace(bl.payload::text, pary[i][1],
                             'reading10/zvuki/' || pary[i][2] || '.mp3')::jsonb
     where position(pary[i][1] in bl.payload::text) > 0;
    get diagnostics n = row_count;
    vsego := vsego + n;
    raise notice '% → %: % блоков', pary[i][1], pary[i][2], n;
  end loop;
  raise notice 'всего правок: %', vsego;
end $mig$;
