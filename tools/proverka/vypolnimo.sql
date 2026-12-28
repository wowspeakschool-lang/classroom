-- «Можно ли задание вообще выполнить»: прогонять после каждой заливки и правки, по всей базе.
-- Пустой ответ = всё в порядке. Завёл 28.12.2026: семь сортировок Reading 7–9 лежали в форме,
-- которую платформа не понимает (карточки в cards, а не внутри groups[].items), и урок нельзя было сдать.
with b as (select c.slug, u.sort_order y, l.title t, l.id lid, l.is_published pub, b.sort_order+1 n, b.type, b.payload p
 from classroom_blocks b join classroom_lessons l on l.id=b.lesson_id join classroom_units u on u.id=l.unit_id
 join classroom_courses c on c.id=u.course_id where l.kind in ('homework','test')),
x as (
select b.*, 'sort: карточки не внутри групп' d from b where type='sort' and (jsonb_array_length(coalesce(p->'cards','[]'))>0 or not exists (select 1 from jsonb_array_elements(p->'groups') g where jsonb_array_length(coalesce(g->'items','[]'))>0))
union all select b.*, 'sort: группа без карточек' from b where type='sort' and exists (select 1 from jsonb_array_elements(p->'groups') g where jsonb_array_length(coalesce(g->'items','[]'))=0)
union all select b.*, 'quiz: нет вопросов' from b where type='quiz' and jsonb_array_length(coalesce(p->'questions','[]'))=0
union all select b.*, 'quiz: ключ пуст, вне диапазона или вариантов меньше двух' from b where type='quiz' and exists (select 1 from jsonb_array_elements(p->'questions') q where coalesce(q->>'type','')<>'text' and (jsonb_typeof(q->'correct') is distinct from 'array' or jsonb_array_length(q->'correct')=0 or jsonb_array_length(coalesce(q->'options','[]'))<2 or exists (select 1 from jsonb_array_elements_text(q->'correct') k where k::int<0 or k::int>=jsonb_array_length(q->'options'))))
union all select b.*, 'quiz: выбрать можно один, а верных несколько' from b where type='quiz' and exists (select 1 from jsonb_array_elements(p->'questions') q where coalesce(q->>'type','single')='single' and jsonb_typeof(q->'correct')='array' and jsonb_array_length(q->'correct')>1)
union all select b.*, 'match: правая сторона пустая или повторяется' from b where type='match' and (select count(distinct classroom__norm(coalesce(nullif(q->>'right',''),'~'))) from jsonb_array_elements(p->'pairs') q)<jsonb_array_length(p->'pairs')
union all select b.*, 'gaps: нет пропусков' from b where type='gaps' and jsonb_array_length(coalesce(classroom__gaps_accept(p->>'text'),'[]'))=0
union all select b.*, 'gaps: фишки все одинаковые, выбирать не из чего' from b where type='gaps' and p->>'mode'='drag' and jsonb_array_length(coalesce(p->'bank','[]'))=0 and (select count(distinct classroom__norm(a->>0)) from jsonb_array_elements(classroom__gaps_accept(p->>'text')) a)=1
union all select b.*, 'gaps: списков не столько, сколько пропусков' from b where type='gaps' and p->>'mode'='choice' and jsonb_array_length(coalesce(p->'choices','[]'))<>jsonb_array_length(classroom__gaps_accept(p->>'text'))
union all select b.*, 'gaps: звуков не столько, сколько строк' from b where type='gaps' and jsonb_array_length(coalesce(p->'line_audio','[]'))>0 and jsonb_array_length(p->'line_audio')<>array_length(string_to_array(p->>'text',E'\n'),1)
union all select b.*, 'order: меньше двух слов' from b where type='order' and ((jsonb_typeof(p->'items')='array' and exists (select 1 from jsonb_array_elements(p->'items') q where jsonb_array_length(coalesce(q->'words','[]'))<2)) or (jsonb_typeof(p->'items') is distinct from 'array' and jsonb_array_length(coalesce(p->'words','[]'))<2))
union all select b.*, 'hotspot: нет точек или картинки, точка за краем, подписи повторяются' from b where type='hotspot' and (jsonb_array_length(coalesce(p->'points','[]'))=0 or coalesce(p->>'image','')='' or (select count(distinct q->>'text') from jsonb_array_elements(p->'points') q)<jsonb_array_length(p->'points') or exists (select 1 from jsonb_array_elements(p->'points') q where (q->>'x')::numeric not between 0 and 100 or (q->>'y')::numeric not between 0 and 100))
union all select b.*, 'sequence: меньше двух строк' from b where type='sequence' and jsonb_array_length(coalesce(p->'items','[]'))<2
union all select b.*, 'truefalse: нет ключа' from b where type='truefalse' and (jsonb_array_length(coalesce(p->'statements','[]'))=0 or exists (select 1 from jsonb_array_elements(p->'statements') q where jsonb_typeof(q->'correct') is distinct from 'boolean'))
union all select b.*, 'exact_input: нет верного ответа' from b where type='exact_input' and (jsonb_array_length(coalesce(p->'items','[]'))=0 or exists (select 1 from jsonb_array_elements(p->'items') q where jsonb_array_length(coalesce(q->'accept','[]'))=0))
union all select b.*, 'video: нет ссылки (урок не сдать)' from b where type='video' and coalesce(p->>'url','')=''
union all select b.*, 'звук размечен, но не записан' from b where jsonb_path_exists(p,'strict $.** ? (exists(@.audio_tts) && @.audio == "")'))
select d, slug, y yunit, t urok, n blok, pub opublikovan, 'https://app.wowteach.ru/?run='||lid||'&preview=1' ssylka from x order by 1,2,3,4,5;
