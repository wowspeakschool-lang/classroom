-- Тест Go Getter 4, Unit 7 «Material world». Согласован Анной 03.12.2026 («252 ок»).
-- Курс заводится здесь же: gg4 встаёт sort_order 7, следующие курсы сдвигаются.
-- Урок черновиком (is_published = false), порога нет, kind = 'test'.
do $mig$
declare
  v_course uuid; v_unit uuid; v_lesson uuid;
begin
  if not exists (select 1 from classroom_courses where slug = 'gg4') then
    update classroom_courses set sort_order = sort_order + 1000 where sort_order >= 7;
    update classroom_courses set sort_order = sort_order - 999 where sort_order >= 1000;
    insert into classroom_courses (slug, title, sort_order) values ('gg4', 'Go Getter 4', 7);
  end if;
  select id into v_course from classroom_courses where slug = 'gg4';

  insert into classroom_units (course_id, title, sort_order)
  values (v_course, 'Unit 7 · Material world', 7)
  on conflict do nothing;
  select id into v_unit from classroom_units
   where course_id = v_course and title = 'Unit 7 · Material world';

  insert into classroom_lessons (unit_id, title, kind, sort_order, is_published)
  values (v_unit, 'Unit 7 Test', 'test', 10, false)
  on conflict do nothing;
  select id into v_lesson from classroom_lessons
   where unit_id = v_unit and title = 'Unit 7 Test';

  -- идемпотентно без delete: он зависает на подтверждении в MCP (см. CLAUDE.md)

  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'text', $blk${"title": "Hello! 👋", "html": "<p><img src=\"https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/shared/gg/hello_teen_wave.webp\" alt=\"\" style=\"max-width:260px;height:auto\"></p><p>This is your Unit 7 test — <b>Material world</b>. Do all the tasks, then press «Сдать».</p>"}$blk$::jsonb, 0)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'exact_input', $blk${"title": "Look at the picture and write the word.", "skill": "writing", "items": [{"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/gold.webp", "accept": ["gold", "Gold"], "prompt": "золото"}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/leather.webp", "accept": ["leather", "Leather"], "prompt": "кожа"}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/wool.webp", "accept": ["wool", "Wool"], "prompt": "шерсть"}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/silver.webp", "accept": ["silver", "Silver"], "prompt": "серебро"}, {"image": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/plastic.webp", "accept": ["plastic", "Plastic"], "prompt": "пластик"}]}$blk$::jsonb, 1)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'match', $blk${"title": "Match the object and the material it is made of.", "skill": "vocabulary", "pairs": [{"left": "a jumper", "right": "wool"}, {"left": "a window", "right": "glass"}, {"left": "a ring", "right": "gold"}, {"left": "a notebook", "right": "paper"}, {"left": "a school bag", "right": "leather"}, {"left": "a spoon", "right": "metal"}, {"left": "a bottle", "right": "plastic"}, {"left": "a chair", "right": "wood"}]}$blk$::jsonb, 2)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'quiz', $blk${"title": "Read and choose the correct adjective.", "skill": "vocabulary", "questions": [{"q": "You can see through it. It’s …", "options": [{"text": "transparent"}, {"text": "heavy"}, {"text": "soft"}], "correct": [0]}, {"q": "It isn’t heavy at all. It’s …", "options": [{"text": "hard"}, {"text": "light"}, {"text": "strong"}], "correct": [1]}, {"q": "It shines in the sun. It’s …", "options": [{"text": "shiny"}, {"text": "transparent"}, {"text": "soft"}], "correct": [0]}, {"q": "You can’t break it easily. It’s …", "options": [{"text": "light"}, {"text": "shiny"}, {"text": "strong"}], "correct": [2]}]}$blk$::jsonb, 3)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'gaps', $blk${"title": "Choose the correct word.", "skill": "vocabulary", "mode": "choice", "text": "1. A diamond is very __hard__.\n2. My new jumper is really __soft__.\n3. This box is made of metal, so it’s __heavy__.", "choices": [["soft", "light"], ["shiny", "strong"], ["light", "transparent"]]}$blk$::jsonb, 4)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'quiz', $blk${"title": "Choose the correct verb.", "skill": "vocabulary", "questions": [{"q": "Scientists … new technologies.", "options": [{"text": "invent"}, {"text": "paint"}, {"text": "compose"}], "correct": [0]}, {"q": "Architects … buildings.", "options": [{"text": "compose"}, {"text": "design"}, {"text": "produce"}], "correct": [1]}, {"q": "Musicians … songs.", "options": [{"text": "compose"}, {"text": "invent"}, {"text": "discover"}], "correct": [0]}, {"q": "Factories … cars.", "options": [{"text": "discover"}, {"text": "paint"}, {"text": "produce"}], "correct": [2]}, {"q": "Astronomers … new planets.", "options": [{"text": "discover"}, {"text": "produce"}, {"text": "design"}], "correct": [0]}]}$blk$::jsonb, 5)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'match', $blk${"title": "Match the verb and the noun.", "skill": "vocabulary", "pairs": [{"left": "charge", "right": "a battery"}, {"left": "download", "right": "an app"}, {"left": "connect to", "right": "the Internet"}, {"left": "switch off", "right": "the TV"}, {"left": "turn up", "right": "the volume"}, {"left": "click on", "right": "an icon"}]}$blk$::jsonb, 6)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'gaps', $blk${"title": "Complete the sentences with up or down.", "skill": "vocabulary", "mode": "choice", "text": "1. Don’t ride your bike so fast. Slow __down__!\n2. Can you turn __down__ the music? It’s too loud!\n3. I can’t hear it. Turn __up__ the volume, please!\n4. We haven’t got much time. We need to speed __up__.\n5. Remember to cool __down__ after jogging.", "choices": [["up"], ["up"], ["down"], ["down"], ["up"]]}$blk$::jsonb, 7)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'gaps', $blk${"title": "Complete the dialogue.", "skill": "vocabulary", "mode": "choice", "text": "Josh: I’m making a drone for my school project.\nDad: Sorry, __could you explain, please?__\nJosh: I connect these parts and switch it on. __Are you following me?__\nDad: No, sorry. __Can you say that again?__\nJosh: Sure. Your password is 3-4-1-6-9-7. __Did you get that?__", "choices": [["did you get that?", "are you following me?"], ["Can you repeat that, please?", "What do you mean?"], ["Did you understand that?", "Did you get that?"], ["Could you explain, please?", "What do you mean?"]]}$blk$::jsonb, 8)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'gaps', $blk${"title": "Write the verb in the Present Simple passive or the Past Simple passive.", "skill": "grammar", "mode": "type", "text": "1. Cotton __is grown__ (grow) in China and India.\n2. The vase __was made__ (make) in China 700 years ago.\n3. Glass __is made__ (make) from sand.\n4. The photo __was taken__ (take) by Mac yesterday.\n5. Spiders __are eaten__ (eat) in Cambodia.\n6. America __was discovered__ (discover) in 1492.\n7. Rice __isn’t grown|isn't grown|is not grown__ (not grow) in the UK.\n8. The first electric toaster __was invented__ (invent) in England in 1893."}$blk$::jsonb, 9)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'order', $blk${"title": "Make the questions.", "skill": "grammar", "items": [{"words": ["Who", "was", "the Mona Lisa", "painted", "by?"], "sentence": "Who was the Mona Lisa painted by?"}, {"words": ["When", "were", "the first video game consoles", "produced?"], "sentence": "When were the first video game consoles produced?"}, {"words": ["What sport", "is", "played", "at Wimbledon?"], "sentence": "What sport is played at Wimbledon?"}]}$blk$::jsonb, 10)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'quiz', $blk${"title": "Read the text and answer the questions.", "skill": "reading", "questions": [{"q": "When could people first buy the phone in a shop?", "options": [{"text": "In 1973"}, {"text": "In 1983"}, {"text": "In 1993"}], "correct": [1]}, {"q": "In “it only worked for twenty minutes”, what does <i>it</i> mean?", "options": [{"text": "the battery"}, {"text": "the shop"}, {"text": "the company"}], "correct": [0]}, {"q": "Why did only businessmen buy the first phone?", "options": [{"text": "Because it was very expensive."}, {"text": "Because it was very light."}, {"text": "Because it was made of glass."}], "correct": [0]}, {"q": "“More than a small car at that time” tells us that the phone was…", "options": [{"text": "surprisingly expensive"}, {"text": "quite cheap"}, {"text": "very popular"}], "correct": [0]}, {"q": "Which sentence about phones today is true?", "options": [{"text": "They are made of different materials from the first phone."}, {"text": "They are heavier than the first phone."}, {"text": "Their batteries are charged for ten hours."}], "correct": [0]}], "material": "<p><b>The first mobile phone</b></p><p>The first mobile phone was produced in 1973 by an American company. It was made of metal and plastic and it weighed almost one kilo. The battery was charged for ten hours, but it only worked for twenty minutes. The phone wasn’t sold in shops for ten more years, and when it finally arrived, it cost almost 4,000 dollars — more than a small car at that time, so only businessmen bought it. Today phones are made of glass and aluminium. They are light and strong, and they are used for everything: we download apps, connect to the Internet and take photos with them.</p>"}$blk$::jsonb, 11)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'task', $blk${"title": "WRITING ✍️ Write 4–5 sentences about a popular product. You can invent it — it doesn’t have to be real.", "skill": "writing", "needs_review": true, "html": "<p>Answer these questions and use the passive:</p><ol><li>When and where was it invented?</li><li>What is it made of?</li><li>Why is it popular today?</li></ol>"}$blk$::jsonb, 12)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'quiz', $blk${"title": "Listen and choose the correct answer.", "skill": "listening", "questions": [{"q": "Whose thing was made by a family member?", "options": [{"text": "Tom’s watch"}, {"text": "Ella’s bag"}, {"text": "Ben’s skateboard"}], "correct": [1]}, {"q": "What is Ella’s bag made of?", "options": [{"text": "leather"}, {"text": "silver"}, {"text": "plastic"}], "correct": [0]}, {"q": "What can’t Ben’s gadget do?", "options": [{"text": "play music"}, {"text": "wake him up"}, {"text": "take photos"}], "correct": [2]}], "audio": "https://api.wowteach.ru/storage/v1/object/public/classroom-media/gg4/u7/gg4_u7_test_b14.mp3"}$blk$::jsonb, 13)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'speaking', $blk${"title": "SPEAKING 🎤 Choose one picture and describe it. Record your answer.", "skill": "speaking", "needs_review": true, "html": "<p><img src=\"https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/camera.webp\" alt=\"\" style=\"max-width:30%;height:auto\"><img src=\"https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/bicycle.webp\" alt=\"\" style=\"max-width:30%;height:auto\"><img src=\"https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg4/u7/radio.webp\" alt=\"\" style=\"max-width:30%;height:auto\"></p><p>Answer these questions:</p><ol><li>What is it?</li><li>What is it made of?</li><li>When was it invented?</li><li>Why do people like it?</li></ol>"}$blk$::jsonb, 14)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;
  insert into classroom_blocks (lesson_id, type, payload, sort_order)
  values (v_lesson, 'text', $blk${"title": "Well done! 🎉", "html": "<p><img src=\"https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/shared/gg/bye_trophy.webp\" alt=\"\" style=\"max-width:260px;height:auto\"></p><p>Press «Сдать» — your teacher will check your work.</p>"}$blk$::jsonb, 15)
  on conflict (lesson_id, sort_order) do update
     set type = excluded.type, payload = excluded.payload;

  raise notice 'блоков: %', (select count(*) from classroom_blocks where lesson_id = v_lesson);
end $mig$;
