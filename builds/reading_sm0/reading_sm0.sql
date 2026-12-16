-- Курс «Reading 7–9 (SM0)» — чтение из домашек SM0 без лексики.
-- SM0 не меняется: его блоки только читаются и копируются.
-- Всё черновиками, курс последним в списке. После заливки нужна
-- «Озвучить пачкой»: у добранных заданий звук размечен пометками *_tts.
do $mig$
declare
  v_course uuid; v_unit uuid; v_les uuid; v_sm0 uuid; v_old uuid;
begin
  if not exists (select 1 from classroom_courses where slug = 'reading-sm0') then
    insert into classroom_courses (slug, title, sort_order)
    values ('reading-sm0', 'Reading 7–9 (SM0)', 11);
  end if;
  select id into v_course from classroom_courses where slug = 'reading-sm0';
  select id into v_sm0 from classroom_courses where slug = 'sm0';


  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = 0) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, $$Unit 0 · Буквы s a t p i n d e r k$$, 0);
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 0
   order by created_at limit 1;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 1$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 1$$, 'homework', 0, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 1$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы s и a</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Распредели буквы: большие или маленькие", "groups": [{"name": "БОЛЬШИЕ"}, {"name": "маленькие"}], "cards": [{"text": "S", "group": 0}, {"text": "A", "group": 0}, {"text": "s", "group": 1}, {"text": "a", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">s&nbsp; a&nbsp; as&nbsp; sa</p>"}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 2$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 2$$, 'homework', 1, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 2$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы t и p</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "at.", "voice": "en_US-amy"}, "options": [{"text": "at"}, {"text": "sat"}, {"text": "tap"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "sat.", "voice": "en_US-amy"}, "options": [{"text": "pat"}, {"text": "sap"}, {"text": "sat"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "tap.", "voice": "en_US-amy"}, "options": [{"text": "at"}, {"text": "sap"}, {"text": "tap"}], "correct": [2]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["s", "a", "t"], "sentence": "s a t", "audio": "", "audio_tts": {"text": "sat.", "voice": "en_US-amy"}}, {"words": ["t", "a", "p"], "sentence": "t a p", "audio": "", "audio_tts": {"text": "tap.", "voice": "en_US-amy"}}, {"words": ["p", "a", "t"], "sentence": "p a t", "audio": "", "audio_tts": {"text": "pat.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "p__a__t\nt__a__p\ns__a__p", "line_audio_tts": [{"text": "pat.", "voice": "en_US-amy"}, {"text": "tap.", "voice": "en_US-amy"}, {"text": "sap.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 3$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 3$$, 'homework', 2, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 3$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы i и n</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "pin.", "voice": "en_US-amy"}, "options": [{"text": "pan"}, {"text": "pin"}, {"text": "tin"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "pan.", "voice": "en_US-amy"}, "options": [{"text": "pan"}, {"text": "pit"}, {"text": "tan"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "tin.", "voice": "en_US-amy"}, "options": [{"text": "pin"}, {"text": "tan"}, {"text": "tin"}], "correct": [2]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["p", "i", "n"], "sentence": "p i n", "audio": "", "audio_tts": {"text": "pin.", "voice": "en_US-amy"}}, {"words": ["n", "a", "p"], "sentence": "n a p", "audio": "", "audio_tts": {"text": "nap.", "voice": "en_US-amy"}}, {"words": ["t", "a", "n"], "sentence": "t a n", "audio": "", "audio_tts": {"text": "tan.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "p__i__n\nn__a__p\ns__i__t", "line_audio_tts": [{"text": "pin.", "voice": "en_US-amy"}, {"text": "nap.", "voice": "en_US-amy"}, {"text": "sit.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 8 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 6
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 4$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 4$$, 'homework', 3, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 4$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы d и e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "den.", "voice": "en_US-amy"}, "options": [{"text": "dad"}, {"text": "den"}, {"text": "pen"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "dad.", "voice": "en_US-amy"}, "options": [{"text": "dad"}, {"text": "did"}, {"text": "pad"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "pen.", "voice": "en_US-amy"}, "options": [{"text": "den"}, {"text": "pad"}, {"text": "pen"}], "correct": [2]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["t", "e", "n"], "sentence": "t e n", "audio": "", "audio_tts": {"text": "ten.", "voice": "en_US-amy"}}, {"words": ["n", "e", "t"], "sentence": "n e t", "audio": "", "audio_tts": {"text": "net.", "voice": "en_US-amy"}}, {"words": ["s", "a", "d"], "sentence": "s a d", "audio": "", "audio_tts": {"text": "sad.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "p__e__n\nn__e__t\nd__a__d", "line_audio_tts": [{"text": "pen.", "voice": "en_US-amy"}, {"text": "net.", "voice": "en_US-amy"}, {"text": "dad.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 8 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 5$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 5$$, 'homework', 4, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 5$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы r и k</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Послушай звук в столбике и перетащи туда слова, в которых он есть", "groups": [{"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1788808314749_rec_1788808314748.webm"}, {"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1788808327805_rec_1788808327805.webm"}], "cards": [{"text": "rat", "group": 0}, {"text": "ran", "group": 0}, {"text": "red", "group": 0}, {"text": "rip", "group": 0}, {"text": "kit", "group": 1}, {"text": "kid", "group": 1}, {"text": "kin", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "red.", "voice": "en_US-amy"}, "options": [{"text": "red"}, {"text": "rip"}, {"text": "rat"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "kit.", "voice": "en_US-amy"}, "options": [{"text": "kid"}, {"text": "kin"}, {"text": "kit"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "ran.", "voice": "en_US-amy"}, "options": [{"text": "ran"}, {"text": "rat"}, {"text": "red"}], "correct": [0]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 6
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 8 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 7
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = 1) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, $$Unit 1 · Буквы m h l o g b f u c w v x$$, 1);
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 1
   order by created_at limit 1;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 1$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 1$$, 'homework', 0, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 1$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы m и h</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Послушай звук в столбике и перетащи туда слова, в которых он есть", "groups": [{"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1788892242511_rec_1788892242510.webm"}, {"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1788892233889_rec_1788892233889.webm"}], "cards": [{"text": "man", "group": 0}, {"text": "mat", "group": 0}, {"text": "mad", "group": 0}, {"text": "map", "group": 0}, {"text": "ham", "group": 1}, {"text": "hat", "group": 1}, {"text": "hen", "group": 1}, {"text": "hit", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "hen.", "voice": "en_US-amy"}, "options": [{"text": "man"}, {"text": "hen"}, {"text": "mad"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "ham.", "voice": "en_US-amy"}, "options": [{"text": "hat"}, {"text": "hip"}, {"text": "ham"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "mat.", "voice": "en_US-amy"}, "options": [{"text": "men"}, {"text": "mat"}, {"text": "him"}], "correct": [1]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "h__a__t\nm__a__p\nh__e__n", "line_audio_tts": [{"text": "hat.", "voice": "en_US-amy"}, {"text": "map.", "voice": "en_US-amy"}, {"text": "hen.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 8 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 6
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 2$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 2$$, 'homework', 1, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 2$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы l и o</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "lot.", "voice": "en_US-amy"}, "options": [{"text": "hot"}, {"text": "lip"}, {"text": "lot"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "hot.", "voice": "en_US-amy"}, "options": [{"text": "hop"}, {"text": "hot"}, {"text": "pot"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "lip.", "voice": "en_US-amy"}, "options": [{"text": "hop"}, {"text": "lip"}, {"text": "lot"}], "correct": [1]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["m", "o", "p"], "sentence": "m o p", "audio": "", "audio_tts": {"text": "mop.", "voice": "en_US-amy"}}, {"words": ["t", "o", "p"], "sentence": "t o p", "audio": "", "audio_tts": {"text": "top.", "voice": "en_US-amy"}}, {"words": ["l", "i", "d"], "sentence": "l i d", "audio": "", "audio_tts": {"text": "lid.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">lip&nbsp; dot&nbsp; mop</p>"}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "t__o__p\nl__i__d\nh__o__t", "line_audio_tts": [{"text": "top.", "voice": "en_US-amy"}, {"text": "lid.", "voice": "en_US-amy"}, {"text": "hot.", "voice": "en_US-amy"}]}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 3$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 3$$, 'homework', 2, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 3$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы g и b</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "bag.", "voice": "en_US-amy"}, "options": [{"text": "bag"}, {"text": "bat"}, {"text": "big"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "big.", "voice": "en_US-amy"}, "options": [{"text": "big"}, {"text": "bit"}, {"text": "dig"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "bat.", "voice": "en_US-amy"}, "options": [{"text": "bag"}, {"text": "bat"}, {"text": "bit"}], "correct": [1]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["b", "a", "g"], "sentence": "b a g", "audio": "", "audio_tts": {"text": "bag.", "voice": "en_US-amy"}}, {"words": ["d", "o", "g"], "sentence": "d o g", "audio": "", "audio_tts": {"text": "dog.", "voice": "en_US-amy"}}, {"words": ["b", "e", "d"], "sentence": "b e d", "audio": "", "audio_tts": {"text": "bed.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">big&nbsp; leg&nbsp; dig</p>"}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "b__i__n\ng__a__p\nd__o__g", "line_audio_tts": [{"text": "bin.", "voice": "en_US-amy"}, {"text": "gap.", "voice": "en_US-amy"}, {"text": "dog.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 8 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 4$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 4$$, 'homework', 3, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 4$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы f и u</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "fun.", "voice": "en_US-amy"}, "options": [{"text": "fat"}, {"text": "fun"}, {"text": "sun"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "sun.", "voice": "en_US-amy"}, "options": [{"text": "bug"}, {"text": "fit"}, {"text": "sun"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "fat.", "voice": "en_US-amy"}, "options": [{"text": "fat"}, {"text": "fit"}, {"text": "fun"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "hug.", "voice": "en_US-amy"}, "options": [{"text": "fat"}, {"text": "fit"}, {"text": "hug"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "nut.", "voice": "en_US-amy"}, "options": [{"text": "nut"}, {"text": "fun"}, {"text": "mud"}], "correct": [0]}]}$blk$::jsonb, 3)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">fun&nbsp; sun&nbsp; bug</p>"}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["s", "u", "n"], "sentence": "s u n", "audio": "", "audio_tts": {"text": "sun.", "voice": "en_US-amy"}}, {"words": ["n", "u", "t"], "sentence": "n u t", "audio": "", "audio_tts": {"text": "nut.", "voice": "en_US-amy"}}, {"words": ["f", "a", "n"], "sentence": "f a n", "audio": "", "audio_tts": {"text": "fan.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "s__u__n\nf__a__n\nb__u__g", "line_audio_tts": [{"text": "sun.", "voice": "en_US-amy"}, {"text": "fan.", "voice": "en_US-amy"}, {"text": "bug.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 5$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 5$$, 'homework', 4, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 5$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы c и w</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cat.", "voice": "en_US-amy"}, "options": [{"text": "cap"}, {"text": "cat"}, {"text": "wet"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cap.", "voice": "en_US-amy"}, "options": [{"text": "can"}, {"text": "cap"}, {"text": "win"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "wet.", "voice": "en_US-amy"}, "options": [{"text": "cat"}, {"text": "wet"}, {"text": "win"}], "correct": [1]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["c", "a", "t"], "sentence": "c a t", "audio": "", "audio_tts": {"text": "cat.", "voice": "en_US-amy"}}, {"words": ["w", "e", "b"], "sentence": "w e b", "audio": "", "audio_tts": {"text": "web.", "voice": "en_US-amy"}}, {"words": ["c", "u", "p"], "sentence": "c u p", "audio": "", "audio_tts": {"text": "cup.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">wig&nbsp; can&nbsp; wet</p>"}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "c__u__t\nw__i__g\nw__e__b", "line_audio_tts": [{"text": "cut.", "voice": "en_US-amy"}, {"text": "wig.", "voice": "en_US-amy"}, {"text": "web.", "voice": "en_US-amy"}]}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 6$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 6$$, 'homework', 5, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 6$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы v и x</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "six.", "voice": "en_US-amy"}, "options": [{"text": "box"}, {"text": "six"}, {"text": "van"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "box.", "voice": "en_US-amy"}, "options": [{"text": "box"}, {"text": "fox"}, {"text": "vet"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "van.", "voice": "en_US-amy"}, "options": [{"text": "six"}, {"text": "van"}, {"text": "vet"}], "correct": [1]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["v", "a", "n"], "sentence": "v a n", "audio": "", "audio_tts": {"text": "van.", "voice": "en_US-amy"}}, {"words": ["b", "o", "x"], "sentence": "b o x", "audio": "", "audio_tts": {"text": "box.", "voice": "en_US-amy"}}, {"words": ["f", "o", "x"], "sentence": "f o x", "audio": "", "audio_tts": {"text": "fox.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "v__e__t\nm__i__x\nb__o__x", "line_audio_tts": [{"text": "vet.", "voice": "en_US-amy"}, {"text": "mix.", "voice": "en_US-amy"}, {"text": "box.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">six&nbsp; fox&nbsp; vet</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = 2) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, $$Unit 2 · Буквы y z j qu, алфавит и волшебная e$$, 2);
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 2
   order by created_at limit 1;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 1$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 1$$, 'homework', 0, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 1$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы y и z</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Послушай звук в столбике и перетащи туда слова, в которых он есть", "groups": [{"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1788982029524_rec_1788982029524.webm"}, {"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1788982098605_rec_1788982098605.webm"}], "cards": [{"text": "yes", "group": 0}, {"text": "yet", "group": 0}, {"text": "yak", "group": 0}, {"text": "zip", "group": 1}, {"text": "zap", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["z", "i", "p"], "sentence": "z i p", "audio": "", "audio_tts": {"text": "zip.", "voice": "en_US-amy"}}, {"words": ["y", "a", "k"], "sentence": "y a k", "audio": "", "audio_tts": {"text": "yak.", "voice": "en_US-amy"}}, {"words": ["y", "e", "s"], "sentence": "y e s", "audio": "", "audio_tts": {"text": "yes.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "zap.", "voice": "en_US-amy"}, "options": [{"text": "yes"}, {"text": "zap"}, {"text": "yak"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "yet.", "voice": "en_US-amy"}, "options": [{"text": "zip"}, {"text": "yet"}, {"text": "zap"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "zip.", "voice": "en_US-amy"}, "options": [{"text": "yes"}, {"text": "yak"}, {"text": "zip"}], "correct": [2]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">yes&nbsp; yet&nbsp; yak&nbsp; zip&nbsp; zap</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 2$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 2$$, 'homework', 1, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 2$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>буквы j и qu</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 6
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 7
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["j", "a", "m"], "sentence": "j a m", "audio": "", "audio_tts": {"text": "jam.", "voice": "en_US-amy"}}, {"words": ["j", "e", "t"], "sentence": "j e t", "audio": "", "audio_tts": {"text": "jet.", "voice": "en_US-amy"}}, {"words": ["j", "u", "g"], "sentence": "j u g", "audio": "", "audio_tts": {"text": "jug.", "voice": "en_US-amy"}}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">jam&nbsp; jet&nbsp; jug&nbsp; job&nbsp; quiz&nbsp; quilt</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 3$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 3$$, 'homework', 2, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 3$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>алфавит</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Прочитай буквы и распредели: гласные или согласные", "groups": [{"name": "гласные"}, {"name": "согласные"}], "cards": [{"text": "a", "group": 0}, {"text": "e", "group": 0}, {"text": "i", "group": 0}, {"text": "o", "group": 0}, {"text": "u", "group": 0}, {"text": "b", "group": 1}, {"text": "c", "group": 1}, {"text": "d", "group": 1}, {"text": "f", "group": 1}, {"text": "g", "group": 1}]}$blk$::jsonb, 3)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Расставь буквы по алфавиту", "items": [{"words": ["e", "f", "g", "h"], "sentence": "e f g h", "prompt": "четыре буквы подряд"}, {"words": ["l", "m", "n", "o"], "sentence": "l m n o", "prompt": "четыре буквы подряд"}, {"words": ["s", "t", "u", "v"], "sentence": "s t u v", "prompt": "четыре буквы подряд"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай и выбери правильный ответ.", "questions": [{"q": "Какая буква идёт <b>после c</b>?", "options": [{"text": "b"}, {"text": "d"}, {"text": "e"}], "correct": [1]}, {"q": "Какая буква идёт <b>перед m</b>?", "options": [{"text": "n"}, {"text": "l"}, {"text": "k"}], "correct": [1]}, {"q": "Какая буква идёт <b>после r</b>?", "options": [{"text": "q"}, {"text": "s"}, {"text": "t"}], "correct": [1]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Буква <b>B</b> идёт после <b>A</b>.", "correct": true}, {"text": "Буква <b>Z</b> первая в алфавите.", "correct": false}, {"text": "Буква <b>E</b> — гласная.", "correct": true}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай алфавит вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">a b c d e f g&nbsp; h i j k l m n&nbsp; o p q r s t u&nbsp; v w x y z</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 4$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 4$$, 'homework', 3, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 4$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>алфавит по порядку</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Прочитай буквы и распредели: большие или маленькие", "groups": [{"name": "БОЛЬШИЕ"}, {"name": "маленькие"}], "cards": [{"text": "K", "group": 0}, {"text": "M", "group": 0}, {"text": "R", "group": 0}, {"text": "W", "group": 0}, {"text": "k", "group": 1}, {"text": "m", "group": 1}, {"text": "r", "group": 1}, {"text": "w", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай и выбери правильный ответ.", "questions": [{"q": "Какая буква идёт <b>после f</b>?", "options": [{"text": "e"}, {"text": "g"}, {"text": "h"}], "correct": [1]}, {"q": "Какая буква идёт <b>перед t</b>?", "options": [{"text": "s"}, {"text": "u"}, {"text": "r"}], "correct": [0]}, {"q": "Какая буква <b>последняя</b> в алфавите?", "options": [{"text": "y"}, {"text": "x"}, {"text": "z"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай буквы вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">j k l m n&nbsp; o p q r s&nbsp; t u v w x</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 5$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 5$$, 'homework', 4, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 5$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>волшебная e: a_e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cake.", "voice": "en_US-amy"}, "options": [{"text": "cake"}, {"text": "cap"}, {"text": "cat"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "gate.", "voice": "en_US-amy"}, "options": [{"text": "gate"}, {"text": "get"}, {"text": "got"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "name.", "voice": "en_US-amy"}, "options": [{"text": "name"}, {"text": "nap"}, {"text": "net"}], "correct": [0]}]}$blk$::jsonb, 1)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["c", "a", "k", "e"], "sentence": "c a k e", "audio": "", "audio_tts": {"text": "cake.", "voice": "en_US-amy"}}, {"words": ["g", "a", "t", "e"], "sentence": "g a t e", "audio": "", "audio_tts": {"text": "gate.", "voice": "en_US-amy"}}, {"words": ["n", "a", "m", "e"], "sentence": "n a m e", "audio": "", "audio_tts": {"text": "name.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "ca__k__e\nc__a__t\nta__p__e", "line_audio_tts": [{"text": "cake.", "voice": "en_US-amy"}, {"text": "cat.", "voice": "en_US-amy"}, {"text": "tape.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 6$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 6$$, 'homework', 5, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 6$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>волшебная e: a_e и i_e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "pine.", "voice": "en_US-amy"}, "options": [{"text": "pin"}, {"text": "pine"}, {"text": "pit"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cape.", "voice": "en_US-amy"}, "options": [{"text": "cap"}, {"text": "cat"}, {"text": "cape"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "kite.", "voice": "en_US-amy"}, "options": [{"text": "kit"}, {"text": "kite"}, {"text": "kid"}], "correct": [1]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "pi__n__e\nki__t__e\nca__p__e", "line_audio_tts": [{"text": "pine.", "voice": "en_US-amy"}, {"text": "kite.", "voice": "en_US-amy"}, {"text": "cape.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 7
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = 3) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, $$Unit 3 · Волшебная e, ee, th, sh, ch$$, 3);
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 3
   order by created_at limit 1;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 1$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 1$$, 'homework', 0, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 1$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>волшебная e: o_e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 6
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "hope.", "voice": "en_US-amy"}, "options": [{"text": "hop"}, {"text": "hope"}, {"text": "hot"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "note.", "voice": "en_US-amy"}, "options": [{"text": "not"}, {"text": "note"}, {"text": "nod"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "rob.", "voice": "en_US-amy"}, "options": [{"text": "rose"}, {"text": "robe"}, {"text": "rob"}], "correct": [2]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">nose&nbsp; home&nbsp; rose&nbsp; note&nbsp; hot&nbsp; hop</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 2$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 2$$, 'homework', 1, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 2$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>волшебная e: u_e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["c", "u", "b", "e"], "sentence": "c u b e", "audio": "", "audio_tts": {"text": "cube.", "voice": "en_US-amy"}}, {"words": ["t", "u", "b", "e"], "sentence": "t u b e", "audio": "", "audio_tts": {"text": "tube.", "voice": "en_US-amy"}}, {"words": ["c", "u", "t", "e"], "sentence": "c u t e", "audio": "", "audio_tts": {"text": "cute.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cube.", "voice": "en_US-amy"}, "options": [{"text": "cub"}, {"text": "cube"}, {"text": "cup"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "tube.", "voice": "en_US-amy"}, "options": [{"text": "tub"}, {"text": "tube"}, {"text": "tug"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cut.", "voice": "en_US-amy"}, "options": [{"text": "cute"}, {"text": "use"}, {"text": "cut"}], "correct": [2]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">cube&nbsp; tube&nbsp; cute&nbsp; cub&nbsp; cup&nbsp; sun</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 3$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 3$$, 'homework', 2, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 3$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ee</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["t", "r", "e", "e"], "sentence": "t r e e", "audio": "", "audio_tts": {"text": "tree.", "voice": "en_US-amy"}}, {"words": ["f", "e", "e", "t"], "sentence": "f e e t", "audio": "", "audio_tts": {"text": "feet.", "voice": "en_US-amy"}}, {"words": ["w", "e", "e", "k"], "sentence": "w e e k", "audio": "", "audio_tts": {"text": "week.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "bee.", "voice": "en_US-amy"}, "options": [{"text": "bed"}, {"text": "bee"}, {"text": "bet"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "see.", "voice": "en_US-amy"}, "options": [{"text": "set"}, {"text": "see"}, {"text": "sit"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "red.", "voice": "en_US-amy"}, "options": [{"text": "tree"}, {"text": "green"}, {"text": "red"}], "correct": [2]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">see&nbsp; bee&nbsp; tree&nbsp; green&nbsp; feet&nbsp; week</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 4$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 4$$, 'homework', 3, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 4$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук th</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "this.", "voice": "en_US-amy"}, "options": [{"text": "tap"}, {"text": "this"}, {"text": "tip"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "three.", "voice": "en_US-amy"}, "options": [{"text": "top"}, {"text": "three"}, {"text": "tree"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "bat.", "voice": "en_US-amy"}, "options": [{"text": "that"}, {"text": "bath"}, {"text": "bat"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "th__i__s\nt__o__p\nba__t__h", "line_audio_tts": [{"text": "this.", "voice": "en_US-amy"}, {"text": "top.", "voice": "en_US-amy"}, {"text": "bath.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">this&nbsp; that&nbsp; three&nbsp; bath&nbsp; with&nbsp; thin</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 5$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 5$$, 'homework', 4, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 5$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук sh</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["s", "h", "i", "p"], "sentence": "s h i p", "audio": "", "audio_tts": {"text": "ship.", "voice": "en_US-amy"}}, {"words": ["f", "i", "s", "h"], "sentence": "f i s h", "audio": "", "audio_tts": {"text": "fish.", "voice": "en_US-amy"}}, {"words": ["s", "h", "o", "p"], "sentence": "s h o p", "audio": "", "audio_tts": {"text": "shop.", "voice": "en_US-amy"}}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "shin.", "voice": "en_US-amy"}, "options": [{"text": "sit"}, {"text": "shin"}, {"text": "sin"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "fish.", "voice": "en_US-amy"}, "options": [{"text": "shop"}, {"text": "fish"}, {"text": "ship"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "see.", "voice": "en_US-amy"}, "options": [{"text": "she"}, {"text": "shed"}, {"text": "see"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "sh__i__p\ns__u__n\nfi__s__h", "line_audio_tts": [{"text": "ship.", "voice": "en_US-amy"}, {"text": "sun.", "voice": "en_US-amy"}, {"text": "fish.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 6$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 6$$, 'homework', 5, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 6$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ch</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["c", "h", "i", "n"], "sentence": "c h i n", "audio": "", "audio_tts": {"text": "chin.", "voice": "en_US-amy"}}, {"words": ["c", "h", "i", "p"], "sentence": "c h i p", "audio": "", "audio_tts": {"text": "chip.", "voice": "en_US-amy"}}, {"words": ["c", "h", "o", "p"], "sentence": "c h o p", "audio": "", "audio_tts": {"text": "chop.", "voice": "en_US-amy"}}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "chin.", "voice": "en_US-amy"}, "options": [{"text": "chin"}, {"text": "chip"}, {"text": "ship"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "chop.", "voice": "en_US-amy"}, "options": [{"text": "shop"}, {"text": "chop"}, {"text": "chip"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "chip.", "voice": "en_US-amy"}, "options": [{"text": "ship"}, {"text": "chip"}, {"text": "chin"}], "correct": [1]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 7
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = 4) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, $$Unit 4 · Звуки ar, ck, ng, ai, ay, ea$$, 4);
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 4
   order by created_at limit 1;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 1$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 1$$, 'homework', 0, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 1$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ar</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "car.", "voice": "en_US-amy"}, "options": [{"text": "car"}, {"text": "cat"}, {"text": "park"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "park.", "voice": "en_US-amy"}, "options": [{"text": "cap"}, {"text": "park"}, {"text": "star"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cat.", "voice": "en_US-amy"}, "options": [{"text": "cap"}, {"text": "car"}, {"text": "cat"}], "correct": [2]}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["c", "a", "r", "d"], "sentence": "c a r d", "audio": "", "audio_tts": {"text": "card.", "voice": "en_US-amy"}}, {"words": ["b", "a", "r"], "sentence": "b a r", "audio": "", "audio_tts": {"text": "bar.", "voice": "en_US-amy"}}, {"words": ["s", "t", "o", "p"], "sentence": "s t o p", "audio": "", "audio_tts": {"text": "stop.", "voice": "en_US-amy"}}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "c__a__r\nc__a__p\npa__r__k", "line_audio_tts": [{"text": "car.", "voice": "en_US-amy"}, {"text": "cap.", "voice": "en_US-amy"}, {"text": "park.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">car&nbsp; park&nbsp; star&nbsp; far&nbsp; arm&nbsp; card</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 2$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 2$$, 'homework', 1, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 2$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ck</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "duck.", "voice": "en_US-amy"}, "options": [{"text": "duck"}, {"text": "park"}, {"text": "sick"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "sick.", "voice": "en_US-amy"}, "options": [{"text": "milk"}, {"text": "sick"}, {"text": "sock"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "park.", "voice": "en_US-amy"}, "options": [{"text": "duck"}, {"text": "milk"}, {"text": "park"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "rock.", "voice": "en_US-amy"}, "options": [{"text": "cat"}, {"text": "rock"}, {"text": "car"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "back.", "voice": "en_US-amy"}, "options": [{"text": "milk"}, {"text": "back"}, {"text": "bark"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "lot.", "voice": "en_US-amy"}, "options": [{"text": "neck"}, {"text": "lock"}, {"text": "lot"}], "correct": [2]}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["d", "u", "c", "k"], "sentence": "d u c k", "audio": "", "audio_tts": {"text": "duck.", "voice": "en_US-amy"}}, {"words": ["s", "o", "c", "k"], "sentence": "s o c k", "audio": "", "audio_tts": {"text": "sock.", "voice": "en_US-amy"}}, {"words": ["k", "i", "c", "k"], "sentence": "k i c k", "audio": "", "audio_tts": {"text": "kick.", "voice": "en_US-amy"}}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "du__c__k\npa__r__k\nso__c__k", "line_audio_tts": [{"text": "duck.", "voice": "en_US-amy"}, {"text": "park.", "voice": "en_US-amy"}, {"text": "sock.", "voice": "en_US-amy"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">duck&nbsp; sock&nbsp; kick&nbsp; sick&nbsp; rock&nbsp; neck</p>"}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 3$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 3$$, 'homework', 2, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 3$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ng</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "king.", "voice": "en_US-amy"}, "options": [{"text": "king"}, {"text": "ring"}, {"text": "sink"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "ring.", "voice": "en_US-amy"}, "options": [{"text": "ring"}, {"text": "rink"}, {"text": "sing"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "sink.", "voice": "en_US-amy"}, "options": [{"text": "king"}, {"text": "rink"}, {"text": "sink"}], "correct": [2]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "rock.", "voice": "en_US-amy"}, "options": [{"text": "ring"}, {"text": "long"}, {"text": "rock"}], "correct": [2]}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["k", "i", "n", "g"], "sentence": "k i n g", "audio": "", "audio_tts": {"text": "king.", "voice": "en_US-amy"}}, {"words": ["r", "i", "n", "g"], "sentence": "r i n g", "audio": "", "audio_tts": {"text": "ring.", "voice": "en_US-amy"}}, {"words": ["s", "i", "n", "g"], "sentence": "s i n g", "audio": "", "audio_tts": {"text": "sing.", "voice": "en_US-amy"}}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "si__n__g\npi__n__k\nri__n__g", "line_audio_tts": [{"text": "sing.", "voice": "en_US-amy"}, {"text": "pink.", "voice": "en_US-amy"}, {"text": "ring.", "voice": "en_US-amy"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">king&nbsp; ring&nbsp; sing&nbsp; sink&nbsp; pink&nbsp; long</p>"}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 4$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 4$$, 'homework', 3, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 4$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ai</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "rain.", "voice": "en_US-amy"}, "options": [{"text": "rat"}, {"text": "rain"}, {"text": "ran"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "tail.", "voice": "en_US-amy"}, "options": [{"text": "tap"}, {"text": "tail"}, {"text": "tan"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "sad.", "voice": "en_US-amy"}, "options": [{"text": "train"}, {"text": "sail"}, {"text": "sad"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "ra__i__n\nr__a__n\ntr__a__in", "line_audio_tts": [{"text": "rain.", "voice": "en_US-amy"}, {"text": "ran.", "voice": "en_US-amy"}, {"text": "train.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">rain&nbsp; train&nbsp; tail&nbsp; sail&nbsp; mail&nbsp; pain</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 5$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 5$$, 'homework', 4, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 5$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ay</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'sort', $blk${"title": "Послушай звук в столбике и перетащи туда слова, в которых он есть", "groups": [{"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1789152661782_rec_1789152661781.webm"}, {"name": "🔊", "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/uploads/1789152279428_rec_1789152279428.webm"}], "cards": [{"text": "rain", "group": 0}, {"text": "train", "group": 0}, {"text": "tail", "group": 0}, {"text": "sail", "group": 0}, {"text": "day", "group": 1}, {"text": "play", "group": 1}, {"text": "say", "group": 1}, {"text": "way", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["d", "a", "y"], "sentence": "d a y", "audio": "", "audio_tts": {"text": "day.", "voice": "en_US-amy"}}, {"words": ["p", "l", "a", "y"], "sentence": "p l a y", "audio": "", "audio_tts": {"text": "play.", "voice": "en_US-amy"}}, {"words": ["s", "a", "y"], "sentence": "s a y", "audio": "", "audio_tts": {"text": "say.", "voice": "en_US-amy"}}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "say.", "voice": "en_US-amy"}, "options": [{"text": "sad"}, {"text": "say"}, {"text": "sat"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "play.", "voice": "en_US-amy"}, "options": [{"text": "rain"}, {"text": "play"}, {"text": "park"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "win.", "voice": "en_US-amy"}, "options": [{"text": "day"}, {"text": "way"}, {"text": "win"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "pl__a__y\nra__i__n\nd__a__y", "line_audio_tts": [{"text": "play.", "voice": "en_US-amy"}, {"text": "rain.", "voice": "en_US-amy"}, {"text": "day.", "voice": "en_US-amy"}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 6$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 6$$, 'homework', 5, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 6$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>звук ea и чтение текста</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 6
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "sea.", "voice": "en_US-amy"}, "options": [{"text": "sea"}, {"text": "say"}, {"text": "set"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "eat.", "voice": "en_US-amy"}, "options": [{"text": "eat"}, {"text": "at"}, {"text": "ate"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "tea.", "voice": "en_US-amy"}, "options": [{"text": "tea"}, {"text": "ten"}, {"text": "tie"}], "correct": [0]}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  -- 16.12.2026: уникальных индексов на classroom_units/lessons нет (только по id),
  -- поэтому «on conflict do nothing» ничего не ловил и повторная заливка
  -- создавала второй юнит и второй урок с тем же названием. Проверяем сами.
  if not exists (select 1 from classroom_units
                  where course_id = v_course and sort_order = 5) then
    insert into classroom_units (course_id, title, sort_order)
    values (v_course, $$Final Revision · Повторяем чтение$$, 5);
  end if;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 5
   order by created_at limit 1;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 1$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 1$$, 'homework', 0, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 5
     and l.title = $$Homework 1$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>повторяем чтение: буквы и волшебная e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cake.", "voice": "en_US-amy"}, "options": [{"text": "bike"}, {"text": "cake"}, {"text": "cat"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "bike.", "voice": "en_US-amy"}, "options": [{"text": "bike"}, {"text": "nose"}, {"text": "pin"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cat.", "voice": "en_US-amy"}, "options": [{"text": "cake"}, {"text": "cat"}, {"text": "pin"}], "correct": [1]}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 4 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Послушай слово и собери его из букв 🔤", "items": [{"words": ["f", "i", "s", "h"], "sentence": "f i s h", "audio": "", "audio_tts": {"text": "fish.", "voice": "en_US-amy"}}, {"words": ["k", "i", "n", "g"], "sentence": "k i n g", "audio": "", "audio_tts": {"text": "king.", "voice": "en_US-amy"}}, {"words": ["t", "r", "a", "i", "n"], "sentence": "t r a i n", "audio": "", "audio_tts": {"text": "train.", "voice": "en_US-amy"}}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "sh__o__p\npi__n__e\nri__n__g", "line_audio_tts": [{"text": "shop.", "voice": "en_US-amy"}, {"text": "pine.", "voice": "en_US-amy"}, {"text": "ring.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">cake&nbsp; bike&nbsp; nose&nbsp; fish&nbsp; king&nbsp; train</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  if not exists (select 1 from classroom_lessons
                  where unit_id = v_unit and title = $$Homework 2$$) then
    insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
    values (v_unit, $$Homework 2$$, 'homework', 1, false);
  end if;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$
   order by created_at limit 1;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 5
     and l.title = $$Homework 2$$ and l.kind = 'homework';

  delete from classroom_blocks where lesson_id = v_les;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>повторяем чтение: звуки и слова</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 1 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 1
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 2 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Послушай слово и выбери, как оно пишется", "questions": [{"q": "", "type": "single", "audio": "", "audio_tts": {"text": "cape.", "voice": "en_US-amy"}, "options": [{"text": "cape"}, {"text": "kite"}, {"text": "note"}], "correct": [0]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "kite.", "voice": "en_US-amy"}, "options": [{"text": "cape"}, {"text": "kite"}, {"text": "note"}], "correct": [1]}, {"q": "", "type": "single", "audio": "", "audio_tts": {"text": "note.", "voice": "en_US-amy"}, "options": [{"text": "cape"}, {"text": "kite"}, {"text": "note"}], "correct": [2]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'gaps', $blk${"title": "Послушай слово и впиши пропущенную букву", "mode": "drag", "text": "ch__i__n\nc__a__r\nso__c__k", "line_audio_tts": [{"text": "chin.", "voice": "en_US-amy"}, {"text": "car.", "voice": "en_US-amy"}, {"text": "sock.", "voice": "en_US-amy"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">chin&nbsp; shop&nbsp; car&nbsp; duck&nbsp; day&nbsp; sea</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  raise notice 'уроков: %, блоков: %',
    (select count(*) from classroom_lessons l
       join classroom_units u on u.id = l.unit_id where u.course_id = v_course),
    (select count(*) from classroom_blocks b
       join classroom_lessons l on l.id = b.lesson_id
       join classroom_units u on u.id = l.unit_id where u.course_id = v_course);
end $mig$;