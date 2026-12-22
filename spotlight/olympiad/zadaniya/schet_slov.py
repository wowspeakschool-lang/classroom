"""Подсчёт слов в письме по правилам 06_kriterii_pisma.md (раздел 3) и решение по объёму.
Слова считает скрипт, а не ИИ: ИИ на глаз ошибается на несколько слов, а от этого зависит «0 за работу».
  python3 schet_slov.py 6 pismo.txt
"""
import re, sys
GR = {5: (50, 60), 6: (60, 70), 7: (50, 60), 8: (60, 80), 9: (100, 120)}
SLOVO = re.compile(r"[^\W_]+(?:['’‘`.\-][^\W_]+)*")

def razbor(grade, text):
    lo, hi = GR[grade]
    m = list(SLOVO.finditer(text))
    n, porog, verh = len(m), -(-lo * 9 // 10), hi * 11 // 10
    if n < porog:
        return dict(words=n, status='zero', text='')
    if n > verh:
        return dict(words=n, status='cut', text=text[:m[hi - 1].end()])
    return dict(words=n, status='ok', text=text)

if __name__ == '__main__':
    r = razbor(int(sys.argv[1]), open(sys.argv[2], encoding='utf-8').read())
    print(r['words'], r['status']); print(r['text'])
