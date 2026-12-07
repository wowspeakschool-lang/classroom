-- Курс «Reading 7–9 (SM0)» — чтение из домашек SM0 без лексики.
-- SM0 не меняется: его блоки только читаются и копируются.
-- Всё черновиками, курс последним в списке. Озвучка не нужна: у копий звук
-- уже записан, добранные задания читаются глазами.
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


  insert into classroom_units (course_id, title, sort_order)
  values (v_course, $$Unit 0 · Буквы s a t p i n d e r k$$, 0) on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 0;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 1$$, 'homework', 0, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 1$$ and l.kind = 'homework';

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
  values (v_les, 'quiz', $blk${"title": "Прочитай и выбери правильный ответ.", "questions": [{"q": "Где написано <b>as</b>?", "options": [{"text": "as"}, {"text": "sa"}, {"text": "aa"}], "correct": [0]}, {"q": "Где написано <b>sa</b>?", "options": [{"text": "as"}, {"text": "sa"}, {"text": "ss"}], "correct": [1]}, {"q": "Где большая буква <b>S</b>?", "options": [{"text": "s"}, {"text": "S"}, {"text": "A"}], "correct": [1]}]}$blk$::jsonb, 4)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 2$$, 'homework', 1, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 2$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: на какую букву слово заканчивается", "groups": [{"name": "заканчивается на t"}, {"name": "заканчивается на p"}], "cards": [{"text": "at", "group": 0}, {"text": "sat", "group": 0}, {"text": "pat", "group": 0}, {"text": "tap", "group": 1}, {"text": "sap", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["s", "a", "t"], "sentence": "s a t", "prompt": "сидел"}, {"words": ["t", "a", "p"], "sentence": "t a p", "prompt": "кран"}, {"words": ["p", "a", "t"], "sentence": "p a t", "prompt": "погладь"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>p</b>?", "options": [{"text": "sat"}, {"text": "pat"}, {"text": "at"}], "correct": [1]}, {"q": "В каком слове есть буква <b>t</b>?", "options": [{"text": "sap"}, {"text": "as"}, {"text": "tap"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>p</b>?", "options": [{"text": "sat"}, {"text": "sap"}, {"text": "pat"}], "correct": [1]}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 3$$, 'homework', 2, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 3$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: с какой буквы они начинаются", "groups": [{"name": "на букву p"}, {"name": "на букву t"}], "cards": [{"text": "pin", "group": 0}, {"text": "pan", "group": 0}, {"text": "pit", "group": 0}, {"text": "tin", "group": 1}, {"text": "tan", "group": 1}, {"text": "tip", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть буква <b>i</b>?", "options": [{"text": "pan"}, {"text": "pin"}, {"text": "tan"}], "correct": [1]}, {"q": "Какое слово начинается на <b>n</b>?", "options": [{"text": "pin"}, {"text": "nap"}, {"text": "tin"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>n</b>?", "options": [{"text": "sit"}, {"text": "tip"}, {"text": "tan"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>pin</b> есть буква <b>i</b>.", "correct": true}, {"text": "Слово <b>nap</b> начинается на <b>p</b>.", "correct": false}, {"text": "В слове <b>sit</b> три буквы.", "correct": true}]}$blk$::jsonb, 7)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 4$$, 'homework', 3, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 4$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: с какой буквы они начинаются", "groups": [{"name": "на букву d"}, {"name": "на букву p"}], "cards": [{"text": "den", "group": 0}, {"text": "dad", "group": 0}, {"text": "did", "group": 0}, {"text": "dip", "group": 0}, {"text": "pen", "group": 1}, {"text": "pad", "group": 1}, {"text": "pat", "group": 1}, {"text": "pin", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["t", "e", "n"], "sentence": "t e n", "prompt": "десять"}, {"words": ["n", "e", "t"], "sentence": "n e t", "prompt": "сеть"}, {"words": ["s", "a", "d"], "sentence": "s a d", "prompt": "грустный"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть буква <b>e</b>?", "options": [{"text": "sad"}, {"text": "pen"}, {"text": "did"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>t</b>?", "options": [{"text": "den"}, {"text": "net"}, {"text": "dad"}], "correct": [1]}, {"q": "Какое слово начинается на <b>d</b>?", "options": [{"text": "pen"}, {"text": "ten"}, {"text": "dad"}], "correct": [2]}]}$blk$::jsonb, 7)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 5$$, 'homework', 4, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 0
     and l.title = $$Homework 5$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: с какой буквы они начинаются", "groups": [{"name": "на букву r"}, {"name": "на букву k"}], "cards": [{"text": "rat", "group": 0}, {"text": "ran", "group": 0}, {"text": "red", "group": 0}, {"text": "rip", "group": 0}, {"text": "kit", "group": 1}, {"text": "kid", "group": 1}, {"text": "kin", "group": 1}]}$blk$::jsonb, 4)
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

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, $$Unit 1 · Буквы m h l o g b f u c w v x$$, 1) on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 1;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 1$$, 'homework', 0, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 1$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: с какой буквы они начинаются", "groups": [{"name": "на букву m"}, {"name": "на букву h"}], "cards": [{"text": "man", "group": 0}, {"text": "mat", "group": 0}, {"text": "mad", "group": 0}, {"text": "map", "group": 0}, {"text": "ham", "group": 1}, {"text": "hat", "group": 1}, {"text": "hen", "group": 1}, {"text": "hit", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>h</b>?", "options": [{"text": "man"}, {"text": "hen"}, {"text": "mad"}], "correct": [1]}, {"q": "В каком слове есть буква <b>m</b>?", "options": [{"text": "hat"}, {"text": "hip"}, {"text": "ham"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>t</b>?", "options": [{"text": "men"}, {"text": "mat"}, {"text": "him"}], "correct": [1]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Слово <b>hat</b> начинается на <b>h</b>.", "correct": true}, {"text": "В слове <b>map</b> есть буква <b>e</b>.", "correct": false}, {"text": "Слово <b>hen</b> заканчивается на <b>n</b>.", "correct": true}]}$blk$::jsonb, 7)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 2$$, 'homework', 1, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 2$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: на какую букву слово заканчивается", "groups": [{"name": "заканчивается на t"}, {"name": "заканчивается на p"}], "cards": [{"text": "lot", "group": 0}, {"text": "hot", "group": 0}, {"text": "pot", "group": 0}, {"text": "dot", "group": 0}, {"text": "lip", "group": 1}, {"text": "hop", "group": 1}, {"text": "mop", "group": 1}, {"text": "top", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["m", "o", "p"], "sentence": "m o p", "prompt": "швабра"}, {"words": ["t", "o", "p"], "sentence": "t o p", "prompt": "верх"}, {"words": ["l", "i", "d"], "sentence": "l i d", "prompt": "крышка"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>l</b>?", "options": [{"text": "hot"}, {"text": "lip"}, {"text": "pot"}], "correct": [1]}, {"q": "В каком слове есть буква <b>o</b>?", "options": [{"text": "lid"}, {"text": "lip"}, {"text": "dot"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>p</b>?", "options": [{"text": "not"}, {"text": "mop"}, {"text": "lot"}], "correct": [1]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>top</b> есть буква <b>o</b>.", "correct": true}, {"text": "Слово <b>lid</b> начинается на <b>d</b>.", "correct": false}, {"text": "Слово <b>hot</b> заканчивается на <b>t</b>.", "correct": true}]}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 3$$, 'homework', 2, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 3$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: на какую букву слово заканчивается", "groups": [{"name": "заканчивается на g"}, {"name": "заканчивается на t"}], "cards": [{"text": "bag", "group": 0}, {"text": "big", "group": 0}, {"text": "dig", "group": 0}, {"text": "leg", "group": 0}, {"text": "bat", "group": 1}, {"text": "bit", "group": 1}, {"text": "hot", "group": 1}, {"text": "lot", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["b", "a", "g"], "sentence": "b a g", "prompt": "сумка"}, {"words": ["d", "o", "g"], "sentence": "d o g", "prompt": "собака"}, {"words": ["b", "e", "d"], "sentence": "b e d", "prompt": "кровать"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>b</b>?", "options": [{"text": "dig"}, {"text": "bin"}, {"text": "leg"}], "correct": [1]}, {"q": "В каком слове есть буква <b>g</b>?", "options": [{"text": "bed"}, {"text": "bit"}, {"text": "gap"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>g</b>?", "options": [{"text": "bat"}, {"text": "dog"}, {"text": "bed"}], "correct": [1]}]}$blk$::jsonb, 7)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 4$$, 'homework', 3, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 4$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: есть ли в слове буква u", "groups": [{"name": "есть буква u"}, {"name": "нет буквы u"}], "cards": [{"text": "fun", "group": 0}, {"text": "sun", "group": 0}, {"text": "bug", "group": 0}, {"text": "hug", "group": 0}, {"text": "mud", "group": 0}, {"text": "nut", "group": 0}, {"text": "fat", "group": 1}, {"text": "fit", "group": 1}, {"text": "fan", "group": 1}, {"text": "big", "group": 1}]}$blk$::jsonb, 3)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'match', $blk${"title": "Соедини слово и букву, с которой оно начинается", "pairs": [{"left": "fun", "right": "f"}, {"left": "sun", "right": "s"}, {"left": "bug", "right": "b"}, {"left": "mud", "right": "m"}, {"left": "nut", "right": "n"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["s", "u", "n"], "sentence": "s u n", "prompt": "солнце"}, {"words": ["n", "u", "t"], "sentence": "n u t", "prompt": "орех"}, {"words": ["f", "a", "n"], "sentence": "f a n", "prompt": "вентилятор"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 5
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>f</b>?", "options": [{"text": "sun"}, {"text": "fun"}, {"text": "bug"}], "correct": [1]}, {"q": "В каком слове есть буква <b>u</b>?", "options": [{"text": "fat"}, {"text": "fit"}, {"text": "hug"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>t</b>?", "options": [{"text": "nut"}, {"text": "fun"}, {"text": "mud"}], "correct": [0]}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>sun</b> есть буква <b>u</b>.", "correct": true}, {"text": "Слово <b>fan</b> начинается на <b>u</b>.", "correct": false}, {"text": "В слове <b>bug</b> три буквы.", "correct": true}]}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 5$$, 'homework', 4, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 5$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: с какой буквы они начинаются", "groups": [{"name": "на букву c"}, {"name": "на букву w"}], "cards": [{"text": "cat", "group": 0}, {"text": "cap", "group": 0}, {"text": "can", "group": 0}, {"text": "cot", "group": 0}, {"text": "cut", "group": 0}, {"text": "wet", "group": 1}, {"text": "win", "group": 1}, {"text": "wig", "group": 1}, {"text": "web", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["c", "a", "t"], "sentence": "c a t", "prompt": "кот"}, {"words": ["w", "e", "b"], "sentence": "w e b", "prompt": "паутина"}, {"words": ["c", "u", "p"], "sentence": "c u p", "prompt": "чашка"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>w</b>?", "options": [{"text": "cat"}, {"text": "wig"}, {"text": "cot"}], "correct": [1]}, {"q": "В каком слове есть буква <b>c</b>?", "options": [{"text": "web"}, {"text": "win"}, {"text": "can"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>t</b>?", "options": [{"text": "cap"}, {"text": "wet"}, {"text": "win"}], "correct": [1]}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Слово <b>cut</b> начинается на <b>c</b>.", "correct": true}, {"text": "В слове <b>wig</b> есть буква <b>c</b>.", "correct": false}, {"text": "Слово <b>web</b> заканчивается на <b>b</b>.", "correct": true}]}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 6$$, 'homework', 5, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 1
     and l.title = $$Homework 6$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: какая буква есть в слове", "groups": [{"name": "есть буква x"}, {"name": "есть буква v"}], "cards": [{"text": "six", "group": 0}, {"text": "box", "group": 0}, {"text": "fox", "group": 0}, {"text": "fix", "group": 0}, {"text": "mix", "group": 0}, {"text": "van", "group": 1}, {"text": "vet", "group": 1}, {"text": "vest", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["v", "a", "n"], "sentence": "v a n", "prompt": "фургон"}, {"words": ["b", "o", "x"], "sentence": "b o x", "prompt": "коробка"}, {"words": ["f", "o", "x"], "sentence": "f o x", "prompt": "лиса"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>v</b>?", "options": [{"text": "six"}, {"text": "vet"}, {"text": "fox"}], "correct": [1]}, {"q": "В каком слове есть буква <b>x</b>?", "options": [{"text": "van"}, {"text": "vest"}, {"text": "mix"}], "correct": [2]}, {"q": "Какое слово заканчивается на <b>x</b>?", "options": [{"text": "van"}, {"text": "box"}, {"text": "vet"}], "correct": [1]}]}$blk$::jsonb, 7)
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

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, $$Unit 2 · Буквы y z j qu, алфавит и волшебная e$$, 2) on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 2;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 1$$, 'homework', 0, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 1$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: с какой буквы они начинаются", "groups": [{"name": "на букву y"}, {"name": "на букву z"}], "cards": [{"text": "yes", "group": 0}, {"text": "yet", "group": 0}, {"text": "yak", "group": 0}, {"text": "zip", "group": 1}, {"text": "zap", "group": 1}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["z", "i", "p"], "sentence": "z i p", "prompt": "молния"}, {"words": ["y", "a", "k"], "sentence": "y a k", "prompt": "як"}, {"words": ["y", "e", "s"], "sentence": "y e s", "prompt": "да"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "Какое слово начинается на <b>z</b>?", "options": [{"text": "yes"}, {"text": "zap"}, {"text": "yak"}], "correct": [1]}, {"q": "В каком слове есть буква <b>y</b>?", "options": [{"text": "zip"}, {"text": "yet"}, {"text": "zap"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>p</b>?", "options": [{"text": "yes"}, {"text": "yak"}, {"text": "zip"}], "correct": [2]}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 2$$, 'homework', 1, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 2$$ and l.kind = 'homework';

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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["j", "a", "m"], "sentence": "j a m", "prompt": "варенье"}, {"words": ["j", "e", "t"], "sentence": "j e t", "prompt": "самолёт"}, {"words": ["j", "u", "g"], "sentence": "j u g", "prompt": "кувшин"}]}$blk$::jsonb, 7)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 3$$, 'homework', 2, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 3$$ and l.kind = 'homework';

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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 4$$, 'homework', 3, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 4$$ and l.kind = 'homework';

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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 5$$, 'homework', 4, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 5$$ and l.kind = 'homework';

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Привет! 👋", "html": "<p>Сегодня читаем: <b>волшебная e: a_e</b>. Слушай задание, читай сам и нажимай «Дальше».</p>"}$blk$::jsonb, 0)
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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["c", "a", "k", "e"], "sentence": "c a k e", "prompt": "торт"}, {"words": ["g", "a", "t", "e"], "sentence": "g a t e", "prompt": "ворота"}, {"words": ["n", "a", "m", "e"], "sentence": "n a m e", "prompt": "имя"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>cake</b> есть волшебная <b>e</b>.", "correct": true}, {"text": "В слове <b>cat</b> буква <b>a</b> говорит своё имя.", "correct": false}, {"text": "В слове <b>tape</b> буква <b>a</b> говорит своё имя.", "correct": true}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 6$$, 'homework', 5, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 2
     and l.title = $$Homework 6$$ and l.kind = 'homework';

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
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове буква <b>i</b> говорит своё имя?", "options": [{"text": "pin"}, {"text": "pine"}, {"text": "pit"}], "correct": [1]}, {"q": "В каком слове буква <b>a</b> говорит своё имя?", "options": [{"text": "cap"}, {"text": "cat"}, {"text": "cape"}], "correct": [2]}, {"q": "Какое слово читается с волшебной <b>e</b>?", "options": [{"text": "kit"}, {"text": "kite"}, {"text": "kid"}], "correct": [1]}]}$blk$::jsonb, 5)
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

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, $$Unit 3 · Волшебная e, ee, th, sh, ch$$, 3) on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 3;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 1$$, 'homework', 0, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 1$$ and l.kind = 'homework';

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
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове буква <b>o</b> говорит своё имя?", "options": [{"text": "hop"}, {"text": "hope"}, {"text": "hot"}], "correct": [1]}, {"q": "Какое слово читается с волшебной <b>e</b>?", "options": [{"text": "not"}, {"text": "note"}, {"text": "nod"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> волшебной e?", "options": [{"text": "rose"}, {"text": "robe"}, {"text": "rob"}], "correct": [2]}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 2$$, 'homework', 1, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 2$$ and l.kind = 'homework';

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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["c", "u", "b", "e"], "sentence": "c u b e", "prompt": "кубик"}, {"words": ["t", "u", "b", "e"], "sentence": "t u b e", "prompt": "трубка"}, {"words": ["c", "u", "t", "e"], "sentence": "c u t e", "prompt": "милый"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове буква <b>u</b> говорит своё имя?", "options": [{"text": "cub"}, {"text": "cube"}, {"text": "cup"}], "correct": [1]}, {"q": "Какое слово читается с волшебной <b>e</b>?", "options": [{"text": "tub"}, {"text": "tube"}, {"text": "tug"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> волшебной e?", "options": [{"text": "cute"}, {"text": "use"}, {"text": "cut"}], "correct": [2]}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 3$$, 'homework', 2, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 3$$ and l.kind = 'homework';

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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["t", "r", "e", "e"], "sentence": "t r e e", "prompt": "дерево"}, {"words": ["f", "e", "e", "t"], "sentence": "f e e t", "prompt": "ноги"}, {"words": ["w", "e", "e", "k"], "sentence": "w e e k", "prompt": "неделя"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ee</b>?", "options": [{"text": "bed"}, {"text": "bee"}, {"text": "bet"}], "correct": [1]}, {"q": "Какое слово читается с долгим звуком?", "options": [{"text": "set"}, {"text": "see"}, {"text": "sit"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>ee</b>?", "options": [{"text": "tree"}, {"text": "green"}, {"text": "red"}], "correct": [2]}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 4$$, 'homework', 3, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 4$$ and l.kind = 'homework';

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
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>th</b>?", "options": [{"text": "tap"}, {"text": "this"}, {"text": "tip"}], "correct": [1]}, {"q": "Какое слово начинается на <b>th</b>?", "options": [{"text": "top"}, {"text": "three"}, {"text": "tree"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>th</b>?", "options": [{"text": "that"}, {"text": "bath"}, {"text": "bat"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Слово <b>this</b> начинается на <b>th</b>.", "correct": true}, {"text": "В слове <b>top</b> есть <b>th</b>.", "correct": false}, {"text": "Слово <b>bath</b> заканчивается на <b>th</b>.", "correct": true}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 5$$, 'homework', 4, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 5$$ and l.kind = 'homework';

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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["s", "h", "i", "p"], "sentence": "s h i p", "prompt": "корабль"}, {"words": ["f", "i", "s", "h"], "sentence": "f i s h", "prompt": "рыба"}, {"words": ["s", "h", "o", "p"], "sentence": "s h o p", "prompt": "магазин"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>sh</b>?", "options": [{"text": "sit"}, {"text": "shin"}, {"text": "sin"}], "correct": [1]}, {"q": "Какое слово <b>заканчивается</b> на <b>sh</b>?", "options": [{"text": "shop"}, {"text": "fish"}, {"text": "ship"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>sh</b>?", "options": [{"text": "she"}, {"text": "shed"}, {"text": "see"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Слово <b>ship</b> начинается на <b>sh</b>.", "correct": true}, {"text": "В слове <b>sun</b> есть <b>sh</b>.", "correct": false}, {"text": "Слово <b>fish</b> заканчивается на <b>sh</b>.", "correct": true}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 6$$, 'homework', 5, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 3
     and l.title = $$Homework 6$$ and l.kind = 'homework';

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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["c", "h", "i", "n"], "sentence": "c h i n", "prompt": "подбородок"}, {"words": ["c", "h", "i", "p"], "sentence": "c h i p", "prompt": "чипсы"}, {"words": ["c", "h", "o", "p"], "sentence": "c h o p", "prompt": "рубить"}]}$blk$::jsonb, 4)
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
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 7
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, $$Unit 4 · Звуки ar, ck, ng, ai, ay, ea$$, 4) on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 4;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 1$$, 'homework', 0, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 1$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: есть ли в слове <b>ar</b>", "groups": [{"name": "есть ar"}, {"name": "нет ar"}], "cards": [{"text": "car", "group": 0}, {"text": "park", "group": 0}, {"text": "star", "group": 0}, {"text": "bar", "group": 0}, {"text": "cat", "group": 1}, {"text": "cap", "group": 1}, {"text": "sit", "group": 1}, {"text": "cup", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ar</b>?", "options": [{"text": "cat"}, {"text": "card"}, {"text": "cut"}], "correct": [1]}, {"q": "Какое слово читается с долгим <b>ar</b>?", "options": [{"text": "bat"}, {"text": "bar"}, {"text": "big"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>ar</b>?", "options": [{"text": "star"}, {"text": "park"}, {"text": "stop"}], "correct": [2]}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>car</b> есть <b>ar</b>.", "correct": true}, {"text": "Слово <b>cap</b> читается с долгим <b>ar</b>.", "correct": false}, {"text": "В слове <b>park</b> есть <b>ar</b>.", "correct": true}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 2$$, 'homework', 1, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 2$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: чем слово заканчивается", "groups": [{"name": "заканчивается на ck"}, {"name": "заканчивается на k"}], "cards": [{"text": "duck", "group": 0}, {"text": "sick", "group": 0}, {"text": "sock", "group": 0}, {"text": "kick", "group": 0}, {"text": "park", "group": 1}, {"text": "milk", "group": 1}, {"text": "book", "group": 1}, {"text": "dark", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["d", "u", "c", "k"], "sentence": "d u c k", "prompt": "утка"}, {"words": ["s", "o", "c", "k"], "sentence": "s o c k", "prompt": "носок"}, {"words": ["k", "i", "c", "k"], "sentence": "k i c k", "prompt": "пинать"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ck</b>?", "options": [{"text": "cat"}, {"text": "rock"}, {"text": "car"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>ck</b>?", "options": [{"text": "milk"}, {"text": "back"}, {"text": "bark"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>ck</b>?", "options": [{"text": "neck"}, {"text": "lock"}, {"text": "lot"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Слово <b>duck</b> заканчивается на <b>ck</b>.", "correct": true}, {"text": "В слове <b>park</b> есть <b>ck</b>.", "correct": false}, {"text": "В слове <b>sock</b> есть <b>ck</b>.", "correct": true}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">duck&nbsp; sock&nbsp; kick&nbsp; sick&nbsp; rock&nbsp; neck</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 3$$, 'homework', 2, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 3$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 3$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: чем слово заканчивается", "groups": [{"name": "заканчивается на ng"}, {"name": "заканчивается на nk"}], "cards": [{"text": "king", "group": 0}, {"text": "ring", "group": 0}, {"text": "sing", "group": 0}, {"text": "long", "group": 0}, {"text": "sink", "group": 1}, {"text": "rink", "group": 1}, {"text": "pink", "group": 1}, {"text": "bank", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["k", "i", "n", "g"], "sentence": "k i n g", "prompt": "король"}, {"words": ["r", "i", "n", "g"], "sentence": "r i n g", "prompt": "кольцо"}, {"words": ["s", "i", "n", "g"], "sentence": "s i n g", "prompt": "петь"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ng</b>?", "options": [{"text": "kid"}, {"text": "king"}, {"text": "kit"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>nk</b>?", "options": [{"text": "sing"}, {"text": "sink"}, {"text": "six"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>ng</b>?", "options": [{"text": "ring"}, {"text": "long"}, {"text": "rock"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "Слово <b>sing</b> заканчивается на <b>ng</b>.", "correct": true}, {"text": "В слове <b>pink</b> есть <b>ng</b>.", "correct": false}, {"text": "Слово <b>ring</b> заканчивается на <b>ng</b>.", "correct": true}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'speaking', $blk${"title": "Прочитай слова вслух 🎤", "needs_review": true, "html": "<p style=\"font-size:22px;letter-spacing:1px;text-align:center\">king&nbsp; ring&nbsp; sing&nbsp; sink&nbsp; pink&nbsp; long</p>"}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 4$$, 'homework', 3, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 4$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 4$$ and l.kind = 'homework';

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
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ai</b>?", "options": [{"text": "rat"}, {"text": "rain"}, {"text": "ran"}], "correct": [1]}, {"q": "Какое слово читается с долгим звуком?", "options": [{"text": "tap"}, {"text": "tail"}, {"text": "tan"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>ai</b>?", "options": [{"text": "train"}, {"text": "sail"}, {"text": "sad"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>rain</b> есть <b>ai</b>.", "correct": true}, {"text": "Слово <b>ran</b> читается так же, как <b>rain</b>.", "correct": false}, {"text": "В слове <b>train</b> есть <b>ai</b>.", "correct": true}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 5$$, 'homework', 4, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 5$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 5$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: <b>ai</b> или <b>ay</b>", "groups": [{"name": "пишется ai"}, {"name": "пишется ay"}], "cards": [{"text": "rain", "group": 0}, {"text": "train", "group": 0}, {"text": "tail", "group": 0}, {"text": "sail", "group": 0}, {"text": "day", "group": 1}, {"text": "play", "group": 1}, {"text": "say", "group": 1}, {"text": "way", "group": 1}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 3 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 2
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["d", "a", "y"], "sentence": "d a y", "prompt": "день"}, {"words": ["p", "l", "a", "y"], "sentence": "p l a y", "prompt": "играть"}, {"words": ["s", "a", "y"], "sentence": "s a y", "prompt": "сказать"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ay</b>?", "options": [{"text": "sad"}, {"text": "say"}, {"text": "sat"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>ay</b>?", "options": [{"text": "rain"}, {"text": "play"}, {"text": "park"}], "correct": [1]}, {"q": "В каком слове <b>нет</b> <b>ay</b>?", "options": [{"text": "day"}, {"text": "way"}, {"text": "win"}], "correct": [2]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 6 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 3
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'truefalse', $blk${"title": "Прочитай и реши: верно или неверно?", "statements": [{"text": "В слове <b>play</b> есть <b>ay</b>.", "correct": true}, {"text": "Слово <b>rain</b> заканчивается на <b>ay</b>.", "correct": false}, {"text": "В слове <b>day</b> две буквы.", "correct": false}]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 6$$, 'homework', 5, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 6$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 4
     and l.title = $$Homework 6$$ and l.kind = 'homework';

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
  select v_les, b.type, b.payload, 7 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 7
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'text', $blk${"title": "Молодец! 🌟", "html": "<p>Ты прочитал все слова этой домашки. Так и растёт чтение — по чуть-чуть каждый урок!</p>"}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, $$Final Revision · Повторяем чтение$$, 5) on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and sort_order = 5;

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 1$$, 'homework', 0, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 1$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 5
     and l.title = $$Homework 1$$ and l.kind = 'homework';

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
  values (v_les, 'sort', $blk${"title": "Прочитай слова и распредели: волшебная <b>e</b> или короткий звук", "groups": [{"name": "с волшебной e"}, {"name": "без волшебной e"}], "cards": [{"text": "cake", "group": 0}, {"text": "bike", "group": 0}, {"text": "nose", "group": 0}, {"text": "cube", "group": 0}, {"text": "cat", "group": 1}, {"text": "pin", "group": 1}, {"text": "hot", "group": 1}, {"text": "cup", "group": 1}]}$blk$::jsonb, 2)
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
  values (v_les, 'order', $blk${"title": "Собери слово из букв", "items": [{"words": ["f", "i", "s", "h"], "sentence": "f i s h", "prompt": "рыба"}, {"words": ["k", "i", "n", "g"], "sentence": "k i n g", "prompt": "король"}, {"words": ["t", "r", "a", "i", "n"], "sentence": "t r a i n", "prompt": "поезд"}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>sh</b>?", "options": [{"text": "six"}, {"text": "shop"}, {"text": "sock"}], "correct": [1]}, {"q": "В каком слове буква <b>i</b> говорит своё имя?", "options": [{"text": "pin"}, {"text": "pine"}, {"text": "ping"}], "correct": [1]}, {"q": "В каком слове есть <b>ng</b>?", "options": [{"text": "rain"}, {"text": "ring"}, {"text": "rock"}], "correct": [1]}]}$blk$::jsonb, 6)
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

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, $$Homework 2$$, 'homework', 1, false) on conflict do nothing;
  select id into v_les from classroom_lessons
   where unit_id = v_unit and title = $$Homework 2$$;
  select l.id into v_old from classroom_lessons l
    join classroom_units u on u.id = l.unit_id
   where u.course_id = v_sm0 and u.sort_order = 5
     and l.title = $$Homework 2$$ and l.kind = 'homework';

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
  values (v_les, 'match', $blk${"title": "Соедини слово без волшебной e и слово с волшебной e", "pairs": [{"left": "cap", "right": "cape"}, {"left": "kit", "right": "kite"}, {"left": "not", "right": "note"}, {"left": "cub", "right": "cube"}, {"left": "tap", "right": "tape"}]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  select v_les, b.type, b.payload, 5 from classroom_blocks b
   where b.lesson_id = v_old and b.sort_order = 4
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_les, 'quiz', $blk${"title": "Прочитай слова и выбери нужное.", "questions": [{"q": "В каком слове есть <b>ch</b>?", "options": [{"text": "ship"}, {"text": "chin"}, {"text": "sing"}], "correct": [1]}, {"q": "В каком слове есть <b>ar</b>?", "options": [{"text": "cat"}, {"text": "car"}, {"text": "cut"}], "correct": [1]}, {"q": "Какое слово заканчивается на <b>ck</b>?", "options": [{"text": "sock"}, {"text": "sing"}, {"text": "star"}], "correct": [0]}]}$blk$::jsonb, 6)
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