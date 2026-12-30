# -*- coding: utf-8 -*-
"""Весь курс GG4 одной страницей для чтения. python3 builds/gg4/wb/vse_prevyu.py <выход.html>"""
import subprocess, sys, re, os, tempfile
T = ['Get started!', 'Who we are', 'Working hard', 'That’s exciting!', 'A good story', 'Don’t stop the music!', 'Protect the planet', 'Material world', 'That’s life', '']
H = ''; css = ''
for n in range(10):
    f = tempfile.mktemp(); subprocess.run(['python3', 'builds/gg4/wb/prevyu.py', str(n), f], check=True, stdout=subprocess.DEVNULL); s = open(f).read()
    css = re.search(r'<style>(.*?)</style>', s, re.S)[1]; body = s[s.index('<nav>'):]
    body = body.replace('href="#d', f'href="#u{n}d').replace('id="d', f'id="u{n}d')
    naz = 'Итоговый тест' if n == 9 else f'Юнит {n} · {T[n]}'
    H += f'<details class="yu"><summary>{naz}</summary>{body}</details>'
open(sys.argv[1], 'w').write('<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Go Getter 4 — весь курс</title><style>' + css + '.yu>summary{cursor:pointer;font-weight:700;font-size:20px;padding:14px 16px;margin:10px 0;border-radius:10px;background:#E8F0FA;color:#1F4E7A}nav{line-height:2}</style><h1>Go Getter 4: домашки и тесты</h1><p>Нажмите на юнит, чтобы открыть его. Верные ответы зелёным. Серые прямоугольники — картинки, которых пока нет.</p>' + H)
print(os.path.getsize(sys.argv[1]) // 1024, 'КБ')
