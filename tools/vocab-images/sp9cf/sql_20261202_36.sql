with recursive t as (select id from deck_folders where title='Spotlight 9' and deleted_at is null
 union all select f.id from deck_folders f join t on f.parent_folder_id=t.id where f.deleted_at is null),
u as (update words w set image_url=v.u from (values
('banging','громкий стук, шум','https://app.wowteach.ru/trainer/media/spotlight9/banging.webp'),
('let','позволять, разрешать','https://app.wowteach.ru/trainer/media/spotlight9/let.webp'),
('lay','класть, положить','https://app.wowteach.ru/trainer/media/spotlight9/lay.webp'),
('top','главный, высший','https://app.wowteach.ru/trainer/media/spotlight9/top.webp'),
('dishwasher','посудомоечная машина','https://app.wowteach.ru/trainer/media/spotlight9/dishwasher.webp'),
('feature','особенность','https://app.wowteach.ru/trainer/media/spotlight9/feature.webp'),
('tray','лоток','https://app.wowteach.ru/trainer/media/spotlight9/tray.webp'),
('treasure hunt','«охота за сокровищами»','https://app.wowteach.ru/trainer/media/spotlight9/treasure_hunt.webp'),
('sweep the floor','подметать пол','https://app.wowteach.ru/trainer/media/spotlight9/sweep_the_floor.webp'),
('get off the phone','прекратить разговаривать по телефону','https://app.wowteach.ru/trainer/media/spotlight9/get_off_the_phone.webp'),
('Have had enough','С меня хватит','https://app.wowteach.ru/trainer/media/spotlight9/Have_had_enough.webp'),
('bedbug','клоп','https://app.wowteach.ru/trainer/media/spotlight9/bedbug.webp'),
('cockroach','таракан','https://app.wowteach.ru/trainer/media/spotlight9/cockroach.webp'),
('dust mite','пылевой клещ','https://app.wowteach.ru/trainer/media/spotlight9/dust_mite.webp'),
('feed on','питаться','https://app.wowteach.ru/trainer/media/spotlight9/feed_on.webp'),
('pest','вредитель, паразит','https://app.wowteach.ru/trainer/media/spotlight9/pest.webp'),
('sleep tight','крепко спать','https://app.wowteach.ru/trainer/media/spotlight9/sleep_tight.webp')) v(term,tr,u), word_decks d
where w.deck_id=d.id and d.deleted_at is null and d.folder_id in (select id from t) and w.term=v.term and w.translation=v.tr and w.image_url is null returning 1)
select count(*) from u;
