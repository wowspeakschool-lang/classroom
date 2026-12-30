# Увидеть уроки глазами ученика, не заходя на платформу (30.12.2026)

1. `git archive origin/main` платформы -> скретчпад, `npm ci --ignore-scripts`, `.env.local`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_HOSTS` = https://api.wowteach.ru, `VITE_SUPABASE_PUBLISHABLE_KEY=dummy`; в копии `HomeworkRun.tsx` у предпросмотра `'teach'` -> `'doing'`; `npx vite --port 5199`.
2. `b.json` - выгрузка блоков курса `[юнит, урок, kind, № блока, type, payload, lesson_id]`. Запросы к базе `shot.cjs` подменяет ею, картинки берёт из `media/`. В базу ничего не пишет.
3. `node all.cjs 390 0 4` … `3 4` и то же с 1280 (по 4 процесса, около минуты на размер): снимок каждого экрана, выход за край, битые картинки, ошибки. Итог - `otch.py 390`. `td.cjs` - слова, которые не влезают в клетку таблички. Папки в скриптах поправить под свой скретчпад.
