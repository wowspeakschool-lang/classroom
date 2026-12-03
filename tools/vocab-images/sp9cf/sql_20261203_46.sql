with recursive t as (select id from deck_folders where title='Spotlight 9' and deleted_at is null
 union all select f.id from deck_folders f join t on f.parent_folder_id=t.id where f.deleted_at is null),
u as (update words w set image_url=v.u from (values
('skin','кожа','https://app.wowteach.ru/trainer/media/spotlight9/skin.webp'),
('lucky charm','счастливый талисман','https://app.wowteach.ru/trainer/media/spotlight9/lucky_charm.webp'),
('make the beds','заправлять кровать','https://app.wowteach.ru/trainer/media/spotlight9/make_the_beds.webp'),
('press against','давить, надавливать','https://app.wowteach.ru/trainer/media/spotlight9/press_against.webp'),
('keep a room tidy','поддерживать чистоту в комнате','https://app.wowteach.ru/trainer/media/spotlight9/keep_a_room_tidy.webp'),
('make it up to sb','мириться с кем-либо','https://app.wowteach.ru/trainer/media/spotlight9/make_it_up_to_sb.webp'),
('bug','докучать, надоедать','https://app.wowteach.ru/trainer/media/spotlight9/bug.webp'),
('can''t help','быть не в состоянии контролировать свои чувства и поведение','https://app.wowteach.ru/trainer/media/spotlight9/can_t_help.webp'),
('washing-up','мойка посуды','https://app.wowteach.ru/trainer/media/spotlight9/washing_up.webp'),
('babysit','присматривать за детьми','https://app.wowteach.ru/trainer/media/spotlight9/babysit.webp'),
('embarrass','смущать','https://app.wowteach.ru/trainer/media/spotlight9/embarrass.webp'),
('embarrass','смущать, приводить в замешательство','https://app.wowteach.ru/trainer/media/spotlight9/embarrass.webp'),
('resident','житель','https://app.wowteach.ru/trainer/media/spotlight9/resident.webp'),
('work out','упражняться, тренироваться','https://app.wowteach.ru/trainer/media/spotlight9/work_out.webp'),
('reproach','упрекать','https://app.wowteach.ru/trainer/media/spotlight9/reproach.webp'),
('keep one''s word','сдержать слово','https://app.wowteach.ru/trainer/media/spotlight9/keep_one_s_word.webp'),
('keep up','продолжать','https://app.wowteach.ru/trainer/media/spotlight9/keep_up.webp'),
('arrogant','высокомерный, надменный','https://app.wowteach.ru/trainer/media/spotlight9/arrogant.webp'),
('caravan','трейлер','https://app.wowteach.ru/trainer/media/spotlight9/caravan.webp'),
('vacuum','пылесосить','https://app.wowteach.ru/trainer/media/spotlight9/vacuum.webp')) v(term,tr,u), word_decks d
where w.deck_id=d.id and d.deleted_at is null and d.folder_id in (select id from t) and w.term=v.term and w.translation=v.tr and w.image_url is null returning 1)
select count(*) from u;
