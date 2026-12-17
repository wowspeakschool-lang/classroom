with r as (select id from deck_folders where title='Spotlight' and parent_folder_id is null and deleted_at is null),
g as (insert into deck_folders (title, description, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
  select 'Spotlight 3', '3 класс', (select id from r), '📗', 'd0912d22-5cf7-4273-8113-33b42ad2cdf9', true, 5
  where not exists (select 1 from deck_folders where title='Spotlight 3' and deleted_at is null) returning id)
insert into deck_folders (title, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
select v.t, g.id, '📘', 'd0912d22-5cf7-4273-8113-33b42ad2cdf9', true, v.o from g, (values ('Module 1', 9), ('Module 2', 8), ('Module 3', 7), ('Module 4', 6), ('Module 5', 5), ('Module 6', 4), ('Module 7', 3), ('Module 8', 2), ('Другие разделы', 1)) v(t, o)
returning id, title;