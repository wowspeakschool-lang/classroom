#!/usr/bin/env python3
"""Загрузка картинок в хранилище платформы (решение Анны 01.12.2026: всё — на app.wowteach.ru).

Картинки домашек лежат в бакете classroom-media, папка site/ — тот же путь, что
в репозитории: media/sm2/u1/chair.webp → site/media/sm2/u1/chair.webp, ссылка
https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm2/u1/chair.webp

Запись в бакет закрыта; на время загрузки нужна узкая политика (см. CLAUDE.md,
раздел «Картинки»). Ключ — публичный publishable, в репозиторий не кладём:
передаётся файлом.

    python3 tools/media_upload.py <файл с ключом> media/sm2/u1/chair.webp media/sm2/u1/desk.webp
    python3 tools/media_upload.py <файл с ключом> media/gg3/u2/          # вся папка

Уже загруженный файл не перезаписывается (ответ «уже есть»): перерисованную
картинку кладём под новым именем (…_v2.webp).
"""
import os, sys, urllib.request, urllib.parse, urllib.error, concurrent.futures as cf

BASE = 'https://api.wowteach.ru/storage/v1/object/classroom-media/site/'
PUBLIC = 'https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/'
CT = {'webp': 'image/webp', 'svg': 'image/svg+xml', 'png': 'image/png', 'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg', 'json': 'application/json', 'mp3': 'audio/mpeg', 'woff2': 'font/woff2',
      'pdf': 'application/pdf', 'txt': 'text/plain',
      'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}


def files_of(args):
    for a in args:
        if os.path.isdir(a):
            for root, _, fs in os.walk(a):
                for f in sorted(fs):
                    yield os.path.relpath(os.path.join(root, f))
        else:
            yield os.path.relpath(a)


def upload(key, rel):
    rel = rel.replace(os.sep, '/')
    data = open(rel, 'rb').read()
    req = urllib.request.Request(BASE + urllib.parse.quote(rel), data=data, method='POST', headers={
        'apikey': key, 'Authorization': 'Bearer ' + key,
        'Content-Type': CT.get(rel.rsplit('.', 1)[-1].lower(), 'application/octet-stream')})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return rel, 'загружено' if r.status == 200 else str(r.status)
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors='ignore')
        if 'already exists' in body or 'Duplicate' in body:
            return rel, 'уже есть'
        return rel, f'ОШИБКА {e.code} {body[:150]}'


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    key = open(sys.argv[1]).read().strip()
    todo = list(files_of(sys.argv[2:]))
    bad = 0
    with cf.ThreadPoolExecutor(8) as ex:
        for rel, st in ex.map(lambda r: upload(key, r), todo):
            print(st, PUBLIC + rel)
            bad += st.startswith('ОШИБКА')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
