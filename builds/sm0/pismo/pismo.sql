-- SM0: письмо в домашки юнитов 2–5 (решение Анны 21.12.2026, «275 да»)
-- Сборка: builds/sm0/pismo/build.py

create table if not exists classroom_backup_sm0_pismo_20261221 as
select b.* from classroom_blocks b
join classroom_lessons l on l.id = b.lesson_id
join classroom_units u on u.id = l.unit_id
join classroom_courses c on c.id = u.course_id
where c.slug = 'sm0' and u.sort_order between 2 and 5 and l.kind = 'homework';

do $pismo$
declare v_les uuid; v_poz int;
begin

  -- юнит 2, Homework 1
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 2 and l.title = 'Homework 1'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 1 юнита 2';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'exact_input' and payload->>'title' = 'Посмотри на картинку и напиши слово') then
    raise notice 'юнит 2 Homework 1: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'exact_input', $blk${"title": "Посмотри на картинку и напиши слово", "items": [{"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/mum.webp", "prompt": "мама", "accept": ["mum", "Mum", "MUM"]}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/dad.webp", "prompt": "папа", "accept": ["dad", "Dad", "DAD"]}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/u2/word_zip.webp", "prompt": "молния", "accept": ["zip", "Zip", "ZIP"]}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 2, Homework 2
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 2 and l.title = 'Homework 2'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 2 юнита 2';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 2 Homework 2: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "si__s|S__ter\ngra__n|N__dma\nj__a|A__m", "line_audio_tts": [{"text": "sister.", "voice": "en_US-amy"}, {"text": "grandma.", "voice": "en_US-amy"}, {"text": "jam.", "voice": "en_US-amy"}], "line_image": ["https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/sister.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/grandma.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/jam.webp"]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 2, Homework 3
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 2 and l.title = 'Homework 3'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 3 юнита 2';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 2 Homework 3: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "br__o|O__ther\ngra__n|N__dpa\nf__a|A__mily", "line_audio_tts": [{"text": "brother.", "voice": "en_US-amy"}, {"text": "grandpa.", "voice": "en_US-amy"}, {"text": "family.", "voice": "en_US-amy"}], "line_image": ["https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/brother.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/grandpa.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/family.webp"]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 2, Homework 4
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 2 and l.title = 'Homework 4'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 4 юнита 2';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 2 Homework 4: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "y__a|A__k\ns__i|I__p\nj__u|U__g", "line_audio_tts": [{"text": "yak.", "voice": "en_US-amy"}, {"text": "sip.", "voice": "en_US-amy"}, {"text": "jug.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 2, Homework 5
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 2 and l.title = 'Homework 5'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 5 юнита 2';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 2 Homework 5: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "c__a|A__ke\ng__a|A__te\nn__a|A__me", "line_audio_tts": [{"text": "cake.", "voice": "en_US-amy"}, {"text": "gate.", "voice": "en_US-amy"}, {"text": "name.", "voice": "en_US-amy"}], "line_image": ["https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/u2/word_cake.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/u2/word_gate.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/u2/word_name.webp"]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 3, Homework 5
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 3 and l.title = 'Homework 5'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 5 юнита 3';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 3 Homework 5: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "sh__i|I__p\nf__i|I__sh\nsh__o|O__p", "line_audio_tts": [{"text": "ship.", "voice": "en_US-amy"}, {"text": "fish.", "voice": "en_US-amy"}, {"text": "shop.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 3, Homework 6
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 3 and l.title = 'Homework 6'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 6 юнита 3';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 3 Homework 6: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "ch__i|I__n\nch__i|I__p\nl__u|U__nch", "line_audio_tts": [{"text": "chin.", "voice": "en_US-amy"}, {"text": "chip.", "voice": "en_US-amy"}, {"text": "lunch.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 4, Homework 1
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 4 and l.title = 'Homework 1'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 1 юнита 4';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 4 Homework 1: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "c__ar|AR__\np__ar|AR__k\nst__ar|AR__", "line_audio_tts": [{"text": "car.", "voice": "en_US-amy"}, {"text": "park.", "voice": "en_US-amy"}, {"text": "star.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 4, Homework 3
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 4 and l.title = 'Homework 3'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 3 юнита 4';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 4 Homework 3: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "k__i|I__ng\nr__i|I__ng\ns__i|I__ng", "line_audio_tts": [{"text": "king.", "voice": "en_US-amy"}, {"text": "ring.", "voice": "en_US-amy"}, {"text": "sing.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 4, Homework 5
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 4 and l.title = 'Homework 5'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 5 юнита 4';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 4 Homework 5: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "d__ay|AY__\npl__ay|AY__\ns__ay|AY__", "line_audio_tts": [{"text": "day.", "voice": "en_US-amy"}, {"text": "play.", "voice": "en_US-amy"}, {"text": "say.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 4, Homework 6
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 4 and l.title = 'Homework 6'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 6 юнита 4';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 4 Homework 6: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "s__ea|EA__\nt__ea|EA__\n__ea|EA__t", "line_audio_tts": [{"text": "sea.", "voice": "en_US-amy"}, {"text": "tea.", "voice": "en_US-amy"}, {"text": "eat.", "voice": "en_US-amy"}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 5, Homework 1
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 5 and l.title = 'Homework 1'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 1 юнита 5';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'exact_input' and payload->>'title' = 'Посмотри на картинку и напиши слово') then
    raise notice 'юнит 5 Homework 1: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'exact_input', $blk${"title": "Посмотри на картинку и напиши слово", "items": [{"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/nose.webp", "prompt": "нос", "accept": ["nose", "Nose", "NOSE"]}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/eyes.webp", "prompt": "глаза", "accept": ["eyes", "Eyes", "EYES"]}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/legs.webp", "prompt": "ноги", "accept": ["legs", "Legs", "LEGS"]}]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;

  -- юнит 5, Homework 2
  select l.id into v_les from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
    join classroom_courses c on c.id = u.course_id
   where c.slug = 'sm0' and u.sort_order = 5 and l.title = 'Homework 2'
     and l.kind = 'homework';
  if v_les is null then raise exception 'не найден урок Homework 2 юнита 5';
  end if;
  -- место: перед первым блоком говорения
  select min(sort_order) into v_poz from classroom_blocks
   where lesson_id = v_les and type = 'speaking';
  if v_poz is null then
    select max(sort_order) into v_poz from classroom_blocks where lesson_id = v_les;
  end if;
  -- уже залито? тогда ничего не делаем
  if exists (select 1 from classroom_blocks where lesson_id = v_les
               and type = 'gaps' and payload->>'title' = 'Послушай слово и впиши пропущенную букву') then
    raise notice 'юнит 5 Homework 2: задание уже есть, пропускаю';
  else
    update classroom_blocks set sort_order = sort_order + 1000
     where lesson_id = v_les and sort_order >= v_poz;
    insert into classroom_blocks (lesson_id, type, payload, sort_order)
    values (v_les, 'gaps', $blk${"mode": "type", "title": "Послушай слово и впиши пропущенную букву", "text": "v__e|E__t\nd__o|O__ctor\nt__ea|EA__cher", "line_audio_tts": [{"text": "vet.", "voice": "en_US-amy"}, {"text": "doctor.", "voice": "en_US-amy"}, {"text": "teacher.", "voice": "en_US-amy"}], "line_image": ["https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/vet.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/doctor.webp", "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm0/new/teacher.webp"]}$blk$::jsonb, v_poz);
    update classroom_blocks set sort_order = sort_order - 999
     where lesson_id = v_les and sort_order >= 1000;
  end if;
end $pismo$;
