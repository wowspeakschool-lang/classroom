with g as (insert into deck_folders (title, description, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
  select 'Тематические', 'Слова по темам, для любого возраста', null, '🗂️', 'd0912d22-5cf7-4273-8113-33b42ad2cdf9', true, 6
  where not exists (select 1 from deck_folders where title='Тематические' and parent_folder_id is null and deleted_at is null) returning id)
insert into deck_folders (title, parent_folder_id, cover_emoji, author_id, is_school_library, "order")
select v.t, g.id, '📂', 'd0912d22-5cf7-4273-8113-33b42ad2cdf9', true, v.o from g, (values ('Время и календарь', 14), ('Я и люди', 13), ('Дом и быт', 12), ('Еда', 11), ('Одежда', 10), ('Природа', 9), ('Город и транспорт', 8), ('Школа', 7), ('Досуг', 6), ('Тело и здоровье', 5), ('Техника', 4), ('Базовое', 3), ('Мир', 2), ('Собирательные слова', 1)) v(t, o)
returning id, title;