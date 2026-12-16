# -*- coding: utf-8 -*-
# Темы видео для NotebookLM: группирует уроки без видео, одно видео на повторяющуюся тему.
# Запуск из spotlight/: python3 -I trainer/video_themes.py  → Видео_для_NotebookLM.xlsx, data/video_themes.json
import sys, json, glob, re, collections
sys.path.insert(0, 'trainer')
from check_lessons import read_js_object
L = []
for f in sorted(glob.glob('trainer/lessons/sp*/*.js')):
    x = read_js_object(f, 'LESSON')
    if not x.get('video'):
        L.append(x)
# (код, группа, название, что покрыть, правило: topic-regex, title-regex|None, grades|None)
T = [
# ---- младшая группа
('J1','7–9','to be и местоимения: I am, he is, My name is…','I, you, he, she, it, we, they; am / is / are; I\'m + имя, My name is…', r'to be \(Present\)', None, [2]),
('J2','7–9','a / an','a — один предмет, который можно посчитать; a перед согласной, an перед гласной; без a: milk, juice', r'^a/an$', None, [2,3]),
('J3','7–9','Числа 1–12: How old are you?','one … twelve; How old are you? — I\'m seven', r'Cardinal', None, [2]),
('J4','7–9','Прилагательные: a red chair · It\'s red','прилагательное перед существительным и после is', r'Adjectives \(before', None, [2]),
('J5','7–9','Команды и Let\'s: Sit down! Let\'s play!','повелительное наклонение; Let\'s + глагол', r'Imperative|Let\'s', None, [2]),
('J6','7–9','Погода: It\'s sunny! It\'s hot!','It\'s + погода', r'Impersonal it', None, [2]),
('J7','7–9','Present Simple: I like / he likes','I like / he likes, don\'t / doesn\'t, Do you like…?; окончание -s/-es: как пишется и звучит; I like swimming; every day', r'^Present Simple$|Infinitive / -ing form$', None, [2,3,4]),
('J8','7–9','can: умею, не умею; Can I…?','can / can\'t — умение; Can I have…, please? Can I…? — просьба и разрешение', r'^can ', None, [2,3]),
('J9','7–9','Is there…? Are there…?','вопросы с there is / there are и краткие ответы', r'There is', None, [2,3]),
('J10','7–9','some и any','There is some… / There isn\'t any…; исчисляемые и неисчисляемые', r'a/an/some/any', None, [3]),
('J11','7–9','Предлоги места: near, opposite, between','near, beside, opposite, between', r'Prepositions of place', None, [2,4]),
('J12','7–9','Present Continuous: I\'m wearing, I\'m not playing, Are you…?','утверждение, отрицание, вопросы и краткие ответы', r'^Present Continuous$', None, [2,3,4]),
('J13','7–9','have got / has got','I\'ve got, she has got, haven\'t got — у меня есть', r'have got', None, [3]),
('J14','7–9','this, that, these, those','близко и далеко, один и много', r'Demonstratives', None, [3]),
('J15','7–9','men, children, teeth, mice, sheep','неправильное множественное число', r'Plurals \(irregular', None, [3]),
('J16','7–9','Past Simple: -ed, didn\'t go, Did you see?','-ed: как пишется и как звучит (/t/, /d/, /ɪd/); отрицание и вопросы', r'^Past Simple$', None, [3,4]),
('J17','7–9','much, many, a lot of: How much? How many?','исчисляемые и неисчисляемые; much / many / a lot of; краткие ответы', r'much/many|Countable', None, [4]),
('J18','7–9','bigger, the biggest, the most beautiful','сравнительная и превосходная степень, правописание', r'Comparatives', None, [4]),
('J19','7–9','Будущее: will и be going to','I\'ll help, won\'t, Will you…?; I\'m (not) going to, Are you going to…?', r'Future Simple|be going to', None, [4]),
('J20','7–9','have to: don\'t have to, Do you have to…?','have to, don\'t have to — не нужно; вопросы', r'^have to$', None, [4]),
('J21','7–9','first, second, third','порядковые числа, -th, даты', r'Ordinal', None, [4]),
# ---- старшая группа
('S1','10+','to be: am / is / are и was / were','формы, отрицание, вопросы и краткие ответы в настоящем и прошедшем', r'to be', None, None),
('S2','10+','Местоимения: I, me, my','личные, объектные, притяжательные (my, your…); с частями тела и родственниками', r'Personal pronouns|Object pronouns|Possessive adjectives', None, None),
('S3','10+','Притяжательный падеж: Linda\'s, James\'s, at the baker\'s','\'s и апостроф, имена на -s, at the baker\'s, Whose…?', r'Possessive case', None, None),
('S4','10+','have got','утверждение, отрицание, вопросы; внешность и родственники', r'have got', None, None),
('S5','10+','Множественное число: -s, -es, -ies, -ves','правила и исключения (photos, videos)', r'Plurals \(regular', None, None),
('S6','10+','Артикли: a, the или без артикля','первое упоминание, известный предмет, общее значение', r'Articles', r'a, the или без', None),
('S7','10+','Артикли: the Thames, the Ritz, twice a week','the и нулевой артикль с названиями, фамилии, the rich; a = «в» (twice a week, £2 a kilo); a cold, но flu', r'Articles', None, None),
('S8','10+','a/an или some/any; Would you like some…?','исчисляемые и неисчисляемые; some в просьбах и предложениях; как переводить some', r'a/an/some/any', None, None),
('S9','10+','this / these, that / those','этот, эти, тот, те', r'Demonstratives', None, None),
('S10','10+','can: умею; Can you help me?','умение: can / can\'t, вопросы; просьбы Can you…? / Can I have…?; предложение помощи Can I help you?', r'^can \(ability|^can \(permission', r'help|I can ride|I can swim|Can you help', None),
('S11','10+','Разрешение и запрет: Can I…? May I…? You can\'t, mustn\'t','can и may; can\'t и mustn\'t; Shall I…? Would you like…?', r'^can \(permission', None, None),
('S12','10+','Повелительное наклонение','приказ, инструкция, угощение (Have some cake), просьба с please', r'Imperative', None, None),
('S13','10+','Предлоги места','in, on, under, next to, behind, opposite, between; at home, in London, in bed, on the left', r'Prepositions of place', None, None),
('S14','10+','Предлоги времени: at, on, in','at 5 o\'clock, on Monday, in May; on 6th May, on Monday morning; in an hour', r'Prepositions of time', None, None),
('S15','10+','Present Simple: форма','-s / -es: как пишется и звучит; don\'t / doesn\'t; Do / Does…? и краткие ответы', r'^Present Simple$', r'утвержд|-s|don\'t|he works|I talk|I live —|I get up, he|celebrates', None),
('S16','10+','Present Simple: когда употребляем','привычки, постоянное, факты и законы природы; расписание; чувства; репортаж и Here comes…!', r'^Present Simple$', None, None),
('S17','10+','Present Continuous: форма','am / is / are + -ing, правописание -ing, отрицание, вопросы', r'^Present Continuous$', r'I\'m writing|I\'m cooking|I\'m reading|isn\'t|I\'m not|wrapping|am/is/are|I\'m writing', None),
('S18','10+','Present Continuous: перемены и раздражение','It\'s getting colder; He\'s always losing his keys!', r'^Present Continuous$', None, None),
('S19','10+','Present Simple или Present Continuous','обычно или сейчас, постоянно или временно, these days; будущее: расписание или договорённость', r'Present Simple vs|Future forms', None, None),
('S20','10+','Глаголы состояния: I think или I\'m thinking?','think, have, see, taste в двух значениях; look, feel, hurt, ache; enjoy в Continuous', r'Stative', None, None),
('S21','10+','Наречия частоты: always … never','значения и шкала в %, место в предложении, seldom, rarely', r'Adverbs of frequency', None, None),
('S22','10+','Степени сравнения','-er / -est и правописание, more / most, good — better — best, further, elder, cleverer / more clever; the same as, twice as … as', r'Comparatives|Types of comparison', None, None),
('S23','10+','Past Simple: форма','-ed: правописание; was / were; didn\'t, Did…? и краткие ответы; неправильные глаголы', r'^Past Simple$', r'-ed|didn|Did|правильные|отрицание|вопросы', None),
('S24','10+','Past Simple: значения','законченное действие, привычки в прошлом, цепочка действий', r'^Past Simple$', None, None),
('S25','10+','Past Simple или Past Continuous','walked или was walking; фон в рассказе', r'Past Simple vs|Past Continuous', None, None),
('S26','10+','used to, would, be / get used to','used to и Past Simple; would о прошлых привычках; be / get used to + -ing', r'used to|would \(past|Infinitive / -ing form$', r'used to|would,', None),
('S27','10+','Present Perfect: форма и значения','have / has + V3; результат, just, неуказанное время, today / this week / so far, сколько раз', r'^Present Perfect$', None, None),
('S28','10+','has gone to / has been to / has been in','уехал или побывал; находится там', r'gone to|Present Perfect vs Past', r'gone to', None),
('S29','10+','Present Perfect или Past Simple','указанное время или нет; закончилось или длится', r'Present Perfect vs Past', None, None),
('S30','10+','Present Perfect Continuous','длительность до настоящего, видимый результат, снова и снова, раздражение; I\'ve known, а не been knowing', r'Present Perfect Continuous|Present Perfect vs Present Perfect Cont', None, None),
('S31','10+','Past Perfect: результат в прошлом','had lost; had been raining — видимый результат', r'Past Perfect', None, None),
('S32','10+','will и be going to','will: обещания, надежды, страхи, предложения, неизбежное; be going to: решение уже принято; отрицание и вопросы', r'Future Simple|be going to', None, None),
('S33','10+','Future Continuous: Will you be using…?','вежливый вопрос о планах; по распорядку', r'Future Continuous', None, None),
('S34','10+','I wonder if he will… / If he comes…','когда после if / when ставим will, а когда нет', r'Time clauses', None, None),
('S35','10+','Условные 1 типа: when, unless, If…, call me!','when вместо if, unless = if not, повелительное и can / must в главной части, запятая', r'Conditionals \(Type 1', None, None),
('S36','10+','Условные 2 типа: If I were you…','were для всех лиц, If I were you — совет; If it wasn\'t raining…', r'Conditionals \(Type 2', r'Type 2', None),
('S37','10+','Условные с Continuous: If it wasn\'t raining…, If I hadn\'t been running…','If + Past Continuous, If + Past Perfect Continuous', r'Conditionals \(Type [23]', None, None),
('S38','10+','unless, provided, as long as, even if, otherwise','условные связки: unless, provided, as long as, on condition, what if, supposing, even if, but for, otherwise, or else', r'Conditional linkers|linking words', r'unless|provided|even if', None),
('S39','10+','Условные без if: Should you…, Were I…, Had I known…','инверсия в условных; only if; will / would / should в if-части', r'Conditional linkers|linking words|Inversion', r'Should|Were I|If you should', None),
('S40','10+','I wish / If only','о настоящем, о прошлом, I wish you would…', r'Wishes', None, None),
('S41','10+','Модальные глаголы: форма и формы инфинитива','без -s и to; вопросы и отрицания; must go / must be doing / must have done', r'Modal verbs \((general|overview)', r'форм|form|must go|Must|He can swim|must be doing|must be, must', None),
('S42','10+','Модальные глаголы: обзор значений','что значит каждый: can, must, should, may…; заменители need, have to, had better, be able to', r'Modal verbs \((general|overview|revision)', None, None),
('S43','10+','can, may, might, could: возможность','«так бывает» и «может быть»; в вопросах не may', r'may/might', None, None),
('S44','10+','Выводы о настоящем: must be, might be, can\'t be','уверенность, вероятность, невозможность; will (100%) и should / ought to (90%)', r'deduction', r'must be|It must be|probability|He must be', None),
('S45','10+','Модальные + have done: must have, could have, should have','выводы о прошлом; было возможно, но не случилось; упрёк', r'deduction|criticism', None, None),
('S46','10+','could или was able to','умел и смог; be able to в разных временах', r'can/could', None, None),
('S47','10+','must, have to, need: нужно и не нужно','must и have to; had to, didn\'t have to; needn\'t, don\'t need to; needn\'t have done; have got to', r'have to|need/needn|must/mustn', None, None),
('S48','10+','should, ought to, had better','совет; Shall I…?', r'should/shouldn', None, None),
('S49','10+','Пассив: как образуется','be + V3 во всех временах, с модальными; by и with; Who was it written by?; get вместо be', r'Passive', r'is made|is being|has been|must be|can be|by или with|by or with|Passive with modals|Пассив с модальными|is built', None),
('S50','10+','Пассив: когда и зачем','исполнитель неизвестен или неважен; новости, вежливость, Mistakes were made; I was given…; глаголы без пассива; got hurt', r'Passive', None, None),
('S51','10+','have something done','I had my hair cut; во всех временах; get done; had his bike stolen', r'Causative', None, None),
('S53','10+','say, tell, speak, talk','said to me / told me; talk about; tell the truth, say goodbye', r'Reported Speech$', r'\bsay\b', None),
('S55','10+','Косвенная речь: приказы и просьбы','told me to…, asked me not to…, advised, suggested going', r'Reported commands|Reported Speech \((commands|orders)|Reported Speech$', r'commands|Reported commands', None),
('S56','10+','Косвенные вопросы','asked if…, asked where I lived; wanted to know, wondered; Could you tell me…?', r'Reported questions|Reported Speech \(questions|Reported Speech$', r'question', None),
('S52','10+','Косвенная речь: утверждения','said (that), сдвиг времён, местоимения, now → then; когда время не сдвигаем', r'Reported Speech$', r'said|шаг|сдвиг|now → then|tomorrow|когда время|He said|без шага', None),
('S54','10+','Косвенная речь: модальные глаголы','can → could, may → might, will → would, must → had to, needn\'t → didn\'t need to; что не меняется', r'Reported Speech$|Modal verbs in Reported|Reported Speech \(modals|Reported Speech: modal', None, None),
('S57','10+','Глаголы пересказа: refused to, accused of, explained','+ to, + sb + to, + -ing, + that, explain / wonder + what to do', r'Reporting verbs|introductory verbs', None, None),
('S61','10+','to или -ing с разным смыслом: remember to / remember doing','remember, forget, stop, try, regret, mean, go on, hate, be sorry, be afraid; begin / start, allow / advise + -ing или + sb to; need / want + -ing', r'difference in meaning|Infinitive / -ing form$', r'remember|try|stop|mean|hate|begin|start|allow|need|sorry|afraid', None),
('S58','10+','-ing как подлежащее: Swimming is fun','-ing в роли подлежащего; spend / waste time doing', r'Infinitive / -ing form$', r'-ing form', None),
('S59','10+','Инфинитив с to: the first to arrive, too young to…','would like to; the first / last to; too / enough; what to do; stay in and watch; to be honest; only to find', r'Infinitive / -ing form$|too / enough', r'to-infinitive|Инфинитив с to|Вопросительное|to \+ V|what to|too|first to|enough', None),
('S60','10+','Инфинитив без to: made me laugh, had better','после модальных, had better, would rather; make / let / see + кто + V; was made to; help (to), dare; go and have; saw him cross / crossing', r'Infinitive / -ing form$', None, None),
('S63','10+','Цель: to, so that, in case','to / in order to / so as to; so that + can / could; in case, for fear of, lest; for + -ing, with the aim of, prevent from', r'purpose', None, None),
('S64','10+','so / such; причина и результат','so / such (…that), as a result, therefore; because, due to, the reason', r'so / such|Clauses of (reason|result)', None, None),
('S65','10+','Relative clauses: запятые, which, most of whom','defining и non-defining; that не после запятой; which обо всём предложении; to whom, of which, most of whom', r'Relative', None, None),
('S66','10+','Возвратные местоимения: myself, Help yourself!','«сам»; wash, dress, meet без -self; после be / feel, после предлогов; устойчивые выражения', r'Reflexive', None, None),
('S67','10+','anyone, everybody, each, every','any = любой; everybody + ед. ч.; each of / every one of; each и every', r'Indefinite pronouns|every', None, None),
('S68','10+','both, either, neither, all, none, whole','о двух и о многих; all и whole', r'both/either', None, None),
('S69','10+','Исчисляемые и неисчисляемые: ловушки','advice, news, luggage; maths, flu; Bread is…; ten miles is…; a pity; a bottle of, a loaf of', r'Countable|Partitives', None, None),
('S70','10+','much, many, a lot of, few, little, several','much / many / a lot of, How much / many; few / a few, little / a little; a couple of, several, plenty of, a great deal of', r'much/many|a few/a little|Quantifiers', None, None),
('S71','10+','Прилагательные: место и порядок','перед существительным и после look, smell…; порядок: мнение – размер – возраст – цвет – материал', r'Adjectives', None, None),
('S72','10+','What a day! How beautiful!','восклицания', r'Exclamations', None, None),
('S73','10+','prefer, would rather, I\'d prefer to','общее и конкретное предпочтение', r'preference', None, None),
('S74','10+','like или as','works like a dog, works as a clerk', r'Like / As', None, None),
('S75','10+','Инверсия: Never have I…, So angry was he…','после never, rarely, hardly, no sooner, not only, only then; So / Such в начале; There goes the bus; said Bill', r'Inversion', None, None),
('S76','10+','So do I, Neither can I','согласие с утверждением и отрицанием; as did his parents', r'So / Neither', None, None),
('S77','10+','Разделительные вопросы: isn\'t it?','образование хвоста; That\'s…, isn\'t it?; have', r'Question tags', None, None),
('S78','10+','There is / There are','утверждение, отрицание, вопросы, some / any', r'There is', None, None),
('S79','10+','Порядковые числа: first, twelfth, the 21st','образование, правописание, даты', r'Ordinal', None, None),
]
assign = collections.OrderedDict((t[0], []) for t in T)
miss = []
for x in L:
    junior = x['grade'] <= 4
    hit = None
    for code, grp, name, cover, trx, tlx, gr in T:
        if (grp == '7–9') != junior: continue
        if gr and x['grade'] not in gr: continue
        if not re.search(trx, x['topic']): continue
        if tlx and not re.search(tlx, x['title']): continue
        hit = code; break
    if hit: assign[hit].append(x)
    else: miss.append(x)
print('lessons', len(L), 'missing', len(miss))
for x in miss: print('MISS', x['grade'], x['topic'], '|', x['title'])
import openpyxl
from openpyxl.styles import Font, Alignment, PatternFill
wb = openpyxl.Workbook(); ws = wb.active; ws.title = 'Видео для NotebookLM'
H = ['№', 'код', 'группа', 'тема видео', 'что должно быть в видео', 'уроков', 'классы', 'уроки (класс: название)']
ws.append(H)
n = 0
for code, grp, name, cover, *_ in T:
    a = assign[code]; n += 1
    ws.append([n, code, grp, name, cover, len(a), ', '.join(str(g) for g in sorted({x['grade'] for x in a})),
               '\n'.join(f"{x['grade']}: {x['title']}" for x in sorted(a, key=lambda x: x['grade']))])
ws2 = wb.create_sheet('Урок → видео')
ws2.append(['класс', 'модуль', 'урок', 'код видео', 'тема видео'])
name = {t[0]: t[2] for t in T}
rows = [(x['grade'], x.get('module', ''), x['title'], k, name[k]) for k, v in assign.items() for x in v]
for r in sorted(rows, key=lambda r: (r[0], r[1], r[2])): ws2.append(list(r))
for w in (ws, ws2):
    for c in w[1]: c.font = Font(bold=True); c.fill = PatternFill('solid', fgColor='DDEBF7')
    w.freeze_panes = 'A2'
    for row in w.iter_rows(min_row=2):
        for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
for col, wd in zip('ABCDEFGH', [5, 6, 7, 42, 60, 7, 12, 60]): ws.column_dimensions[col].width = wd
for col, wd in zip('ABCDE', [7, 30, 55, 9, 45]): ws2.column_dimensions[col].width = wd
wb.save('Видео_для_NotebookLM.xlsx')
print('videos', n, 'junior', sum(1 for t in T if t[1]=='7–9'), 'senior', sum(1 for t in T if t[1]=='10+'), 'lessons', len(rows))
for t in T:
    a = assign[t[0]]
    print(t[0], len(a), t[2], '<-', '; '.join(f"{x['grade']}:{x['title'][:45]}" for x in a))
json.dump({'T': T, 'assign': {k: [x['id'] for x in v] for k, v in assign.items()}}, open('data/video_themes.json', 'w'), ensure_ascii=False)
