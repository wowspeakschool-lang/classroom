-- Сколько слов Spotlight 9 с картинкой по модулям (для отчёта Анне после каждой выкладки)
with recursive t as (select f.id, f.title mod from deck_folders f where f.parent_folder_id=(select id from deck_folders where title='Spotlight 9' and deleted_at is null) and f.deleted_at is null
 union all select f.id, t.mod from deck_folders f join t on f.parent_folder_id=t.id where f.deleted_at is null)
select t.mod, count(*) words, count(w.image_url) with_img, count(*)-count(w.image_url) no_img
from t join word_decks d on d.folder_id=t.id and d.deleted_at is null join words w on w.deck_id=d.id group by t.mod order by t.mod;
