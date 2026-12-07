-- New Year 7–9: кнопки «Скачать план» (Word, PDF); ?v= новый 04.12.2026
update classroom_blocks set payload=$blk${"url": "https://app.wowteach.ru/lessons/newyear/7-9_beginners.html?v=2026120410"}$blk$::jsonb where lesson_id='c3099f27-dcaf-49b9-a5a7-ad85d92917e2' and sort_order=0;
update classroom_blocks set payload=$blk${"url": "https://app.wowteach.ru/lessons/newyear/7-9_advanced.html?v=2026120410"}$blk$::jsonb where lesson_id='7ac0de0c-e32c-4a22-951d-37d47e660398' and sort_order=0;
