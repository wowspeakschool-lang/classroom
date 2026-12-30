# -*- coding: utf-8 -*-
"""Промпты на все картинки курса: собирает KARTINKI юнитов в листы и пишет архивы для Анны.
python3 builds/gg4/wb/listy.py <куда> <образец.png>   → N_….zip (ПРОМПТ.txt + ОБРАЗЕЦ_СТИЛЯ.png) и listy.json (что где лежит, для нарезки)"""
import json, sys, zipfile, os
KUDA, OBR = sys.argv[1], sys.argv[2]
ARH = [('1_Go_Getter_4_юниты_0_1', [0, 1]), ('2_Go_Getter_4_юниты_2_3', [2, 3]), ('3_Go_Getter_4_юниты_4_5', [4, 5]), ('4_Go_Getter_4_юниты_6_7', [6, 7]), ('5_Go_Getter_4_юнит_8', [8])]
SETKA = {'predmet': 9, 'chelovek': 9, 'portret': 6, 'scena': 4, 'scena2': 2, 'komiks': 1}
PODP = {'predmet': 'предметы по одному, без людей, если они не названы', 'chelovek': 'люди, фигуры видны целиком', 'portret': 'портреты до плеч, лица крупно', 'scena': 'сцены с фоном, ФОН НУЖЕН, широкие белые полосы между ними', 'scena2': 'две широкие подробные сцены, ФОН НУЖЕН, широкая белая полоса между ними', 'komiks': 'комикс: четыре кадра одной истории, ФОН НУЖЕН'}
RZ = {1: (1, 1), 2: (2, 1), 3: (3, 1), 4: (2, 2), 5: (3, 2), 6: (3, 2), 7: (4, 2), 8: (4, 2), 9: (3, 3)}
def delit(n, m):
    """n картинок на листы не больше m, поровну"""
    k = -(-n // m); return [n // k + (i < n % k) for i in range(k)]
OBSH = '''Мне нужны {L} листов с картинками для карточек по английскому для подростков 12–14 лет. Ниже все листы сразу.
Каждый ЛИСТ — это одно изображение: сетка из нескольких картинок. Не делай картинки по одной, только целыми листами. Состав и порядок картинок строго как в списке.
Если не можешь сделать все листы сразу, делай лист за листом, пока не дойдёшь до ЛИСТА {L}. Не пропускай листы.
Если можешь, отдай всё одним ZIP-архивом: list_01.png, list_02.png … list_{L:02d}.png.

К промпту приложен файл ОБРАЗЕЦ_СТИЛЯ.png. Всё должно выглядеть так, будто это нарисовал тот же художник: те же пропорции, лица, ткань, свет. Сами картинки с образца не копируй.

Правила для каждого листа:
Максимальное разрешение. Строгая ровная сетка, широкие пустые промежутки, ничего не касается соседних картинок и не обрезано краем листа.
Стиль: semi-realistic 3D render, natural proportions, detailed fabric and hair, bright cheerful colours, colourful clothes, warm sunny lighting, realistic teenage proportions, natural small eyes, not a cartoon, no exaggerated features.
Подростки 12–14 лет, не малыши. Чередуй мальчиков и девочек, одежда разная. Все прилично одеты.
Смысл каждой картинки понятен с первого взгляда, без подписи.
{FON}
БЕЗ ПОДПИСЕЙ: ни одной буквы, цифры, логотипа или надписи. Экраны, обложки, вывески и циферблаты пустые или с простым рисунком.
Обычная анатомия: у каждого человека две руки, по пять пальцев, один нос.
'''
PLAN = []; os.makedirs(KUDA, exist_ok=True)
for naz, un in ARH:
    K = {}
    for u in un:
        f = f'builds/gg4/wb/u{u}/u{u}.json'
        if not os.path.exists(f): print('нет', f); continue
        for n, v, o in json.load(open(f))['kartinki']: K.setdefault('scena2' if v == 'scena' and n.startswith('scene_') else v, []).append((u, n, o))
    L = []
    for v in ('predmet', 'chelovek', 'portret', 'scena', 'scena2', 'komiks'):
        x = K.get(v, [])
        for q in (delit(len(x), SETKA[v]) if x else []): L.append((v, x[:q])); x = x[q:]
    if not L: continue
    T = ''; s_fonom = []
    for i, (v, x) in enumerate(L, 1):
        if v in ('scena', 'scena2', 'komiks'): s_fonom.append(i)
        if v == 'komiks':
            u, n, o = x[0]; T += f'\nЛИСТ {i} (сетка 2×2, {PODP[v]}, порядок кадров: слева направо, сверху вниз, ровные прямоугольные края, широкие белые промежутки между кадрами, без облачков с речью).\n{o.rstrip(".")}.\n'
            PLAN.append(dict(arh=naz, list=i, vid=v, setka=[2, 2], kart=[f'u{u}/{n}'])); continue
        a, b = RZ[len(x)]; T += f'\nЛИСТ {i} (сетка {a}×{b}, картинок: {len(x)}; {PODP[v]}).\n'
        for r in range(b):
            row = x[r*a:(r+1)*a]
            if row: T += f'Ряд {r+1}: ' + '; '.join(f'{r*a+k+1}. {o.strip().rstrip(".")}' for k, (_, _, o) in enumerate(row)) + '.\n'
        if len(x) < a*b: T += 'Последнее место пустое, ничего там не рисуй.\n'
        PLAN.append(dict(arh=naz, list=i, vid=v, setka=[a, b], kart=[f'u{u}/{n}' for u, n, _ in x]))
    bez = len(L) - len(s_fonom)
    fon = f'БЕЗ ЗАДНЕГО ФОНА на ЛИСТАХ 1–{bez}: transparent background, no background at all, cut-out PNG with alpha channel, no floor, no wall, no shadow on the ground.' + (f' На ЛИСТАХ {s_fonom[0]}–{s_fonom[-1]} фон нужен.' if len(s_fonom) > 1 else f' На ЛИСТЕ {s_fonom[0]} фон нужен.' if s_fonom else '')
    txt = OBSH.format(L=len(L), FON=fon) + T
    open(f'builds/gg4/wb/prompty/{naz}.txt', 'w', encoding='utf8').write(txt) if os.path.isdir('builds/gg4/wb/prompty') else (os.makedirs('builds/gg4/wb/prompty'), open(f'builds/gg4/wb/prompty/{naz}.txt', 'w', encoding='utf8').write(txt))
    with zipfile.ZipFile(f'{KUDA}/{naz}.zip', 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('ПРОМПТ.txt', ('\ufeff' + txt).replace('\n', '\r\n').encode()); z.write(OBR, 'ОБРАЗЕЦ_СТИЛЯ.png')
    print(naz, 'листов', len(L), 'картинок', sum(len(x) for _, x in L), 'знаков', len(txt))
json.dump(PLAN, open('builds/gg4/wb/prompty/listy.json', 'w'), ensure_ascii=False, indent=1)
