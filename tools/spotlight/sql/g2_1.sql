with r as (select id from deck_folders where title='Spotlight' and parent_folder_id is null and deleted_at is null),
g as (insert into deck_folders (title, description, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
  select 'Spotlight 2', '2 класс', (select id from r), '📗', 'd0912d22-5cf7-4273-8113-33b42ad2cdf9', true, 6
  where not exists (select 1 from deck_folders where title='Spotlight 2' and deleted_at is null) returning id)
insert into deck_folders (title, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
select v.t, g.id, '📘', 'd0912d22-5cf7-4273-8113-33b42ad2cdf9', true, v.o from g, (values ('Starter Module', 7), ('Module 1', 6), ('Module 2', 5), ('Module 3', 4), ('Module 4', 3), ('Module 5', 2), ('Другие разделы', 1)) v(t, o)
returning id, title;