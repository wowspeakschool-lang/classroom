# -*- coding: utf-8 -*-
"""Заменить памятку урока: python3 -I memo_tool.py lessons/spN/x.js memo.json"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_lessons import read_js_object

def write_lesson(path, L):
    text = open(path, encoding='utf-8').read()
    m = re.search(r'^window\.LESSON\s*=\s*', text, re.M)
    open(path, 'w', encoding='utf-8').write(text[:m.end()] + json.dumps(L, ensure_ascii=False, indent=1) + ';\n')

if __name__ == '__main__':
    L = read_js_object(sys.argv[1], 'LESSON')
    L['memo'] = json.load(open(sys.argv[2], encoding='utf-8'))
    write_lesson(sys.argv[1], L)
