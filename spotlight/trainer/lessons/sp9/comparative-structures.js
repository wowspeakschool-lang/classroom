/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-comparative-structures",
 "grade": 9,
 "group": "10+",
 "module": "Module 5 · Art & Literature",
 "topic": "Comparatives & Superlatives",
 "title": "as … as, less … than, much better: сравниваем точнее",
 "video": "10+/Comparison extended+famous people.mp4",
 "memo": {
  "rule": "Сравнивать можно точнее. «Такой же, как» — *as … as*, «не такой, как» — *not as / not so … as*, «менее, чем» — *less … than*, «наименее» — *the least*. А «намного» или «чуть-чуть» — словом перед сравнительной формой.",
  "table": {
   "head": [
    "Как сказать",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{g:as} … {g:as}",
     "*такой же …, как*",
     "The sequel is {g:as} exciting {g:as} the first film.\nПродолжение такое же захватывающее, как первый фильм."
    ],
    [
     "{r:not as} … {g:as}\n{r:not so} … {g:as}",
     "*не такой …, как*",
     "This novel {r:isn't so} long {g:as} that one.\nЭтот роман не такой длинный, как тот."
    ],
    [
     "{r:less} … {b:than}",
     "*менее …, чем*",
     "Sculpture is {r:less} popular {b:than} painting.\nСкульптура менее популярна, чем живопись."
    ],
    [
     "{b:the} {r:least} … {p:of / in}",
     "*наименее …*\n(из всех)",
     "It's {b:the} {r:least} famous painting {p:in} the gallery.\nЭто наименее известная картина в галерее."
    ]
   ]
  },
  "tables": [
   {
    "title": "Насколько? Слово — перед сравнительной формой",
    "head": [
     "",
     "Слова",
     "Пример"
    ],
    "rows": [
     [
      "{o:Намного}",
      "{o:much}\n{o:a lot}\n{o:far}",
      "The book is {o:far} better than the film.\nКнига гораздо лучше фильма."
     ],
     [
      "{b:Чуть-чуть}",
      "{b:a bit}\n{b:a little bit}\n{b:slightly}",
      "The tickets were {b:slightly} cheaper.\nБилеты были чуть-чуть дешевле."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "as better as",
    "good": "as good as",
    "why": "Между *as … as* — обычная форма слова."
   },
   {
    "bad": "very more interesting",
    "good": "much more interesting",
    "why": "*very* со сравнительной формой не ставят."
   },
   {
    "bad": "less popular as",
    "good": "less popular than",
    "why": "После *less* … в конце — *than*."
   }
  ],
  "remember": "*as* + обычная форма + *as*; *less* + обычная форма + *than*; «намного» — *much, a lot, far*, «чуть-чуть» — *a bit, a little bit, slightly*: они стоят перед -er или more.",
  "note": "*the least … of* — из числа (of all, of the three), *the least … in* — в месте или группе (in the gallery, in our class).",
  "examples": [
   {
    "en": "Her second novel is as good as her first.",
    "ru": "Её второй роман такой же хороший, как первый."
   },
   {
    "en": "The museum isn't as crowded as the gallery.",
    "ru": "В музее не так людно, как в галерее."
   },
   {
    "en": "For me, opera is less interesting than ballet.",
    "ru": "Для меня опера менее интересна, чем балет."
   },
   {
    "en": "This portrait is a lot more expensive than that landscape.",
    "ru": "Этот портрет намного дороже того пейзажа."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "*as … as* — «такой же, как»; *the least* — «наименее из всех»; «намного» — *much / far / a lot*, а не very.",
   "items": [
    {
     "q": "The new exhibition is as interesting ___ the last one.",
     "opts": [
      {
       "t": "as",
       "ok": true,
       "why": "Конструкция *as … as*: as interesting *as* — «такая же интересная, как»."
      },
      {
       "t": "than",
       "why": "*than* ставим после сравнительной формы или после *less*. Здесь в начале стоит *as* — значит, и в конце *as*."
      },
      {
       "t": "that",
       "why": "*that* в этой конструкции не используют. Пара к *as* — снова *as*."
      }
     ],
     "retry": {
      "q": "Is the film as funny ___ the book?",
      "opts": [
       {
        "t": "as",
        "ok": true,
        "why": "Конструкция *as … as*: as funny *as* — «такой же смешной, как»."
       },
       {
        "t": "than",
        "why": "*than* ставим после сравнительной формы или после *less*. Здесь в начале стоит *as* — значит, и в конце *as*."
       },
       {
        "t": "like",
        "why": "*like* — «как, похожий на», но в паре с первым *as* вторым словом идёт тоже *as*."
       }
      ]
     }
    },
    {
     "q": "This sculpture is ___ older than that one — it's two thousand years old!",
     "opts": [
      {
       "t": "much",
       "ok": true,
       "why": "«Намного старше» — *much* + сравнительная форма: much older."
      },
      {
       "t": "very",
       "why": "*very* со сравнительной формой не ставят. «Намного» — *much, far* или *a lot*."
      },
      {
       "t": "as",
       "why": "*as … as* — «такой же», а здесь older than — «старше». «Намного старше» — *much older*."
      }
     ],
     "retry": {
      "q": "The new concert hall is ___ bigger than our school hall.",
      "opts": [
       {
        "t": "far",
        "ok": true,
        "why": "«Гораздо больше» — *far* + сравнительная форма: far bigger."
       },
       {
        "t": "very",
        "why": "*very* со сравнительной формой не ставят. «Намного» — *far, much* или *a lot*."
       },
       {
        "t": "more",
        "why": "*bigger* — уже сравнительная форма, *more bigger* нельзя. «Намного больше» — *far bigger*."
       }
      ]
     }
    },
    {
     "q": "This is the ___ popular of all his plays.",
     "opts": [
      {
       "t": "least",
       "ok": true,
       "why": "«Наименее популярная из всех его пьес» — *the least* … of."
      },
      {
       "t": "less",
       "why": "*less* — «менее», когда сравниваем двоих с than. С *the* и of all — *least*."
      },
      {
       "t": "little",
       "why": "*little* — «маленький, мало». «Наименее» — *the least*."
      }
     ],
     "retry": {
      "q": "It's the ___ expensive seat in the theatre.",
      "opts": [
       {
        "t": "least",
        "ok": true,
        "why": "«Наименее дорогое место во всём театре» — *the least* … in."
       },
       {
        "t": "less",
        "why": "*less* — «менее», когда сравниваем двоих с than. С *the* и in the theatre — *least*."
       },
       {
        "t": "little",
        "why": "*little* — «маленький, мало». «Наименее» — *the least*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское предложение с его смыслом.",
   "hint": "*as … as* — одинаково; *not as … as* и *less … than* — меньше; *much / far* — намного; *slightly / a bit* — чуть-чуть.",
   "items": [
    {
     "pairs": [
      {
       "l": "The play is as long as the film.",
       "r": "Спектакль и фильм одинаковой длины.",
       "why": "*as long as* — «такой же длинный, как»."
      },
      {
       "l": "The play isn't as long as the film.",
       "r": "Фильм длиннее спектакля.",
       "why": "*isn't as long as* — «не такой длинный, как», значит фильм длиннее."
      },
      {
       "l": "The play is far longer than the film.",
       "r": "Спектакль гораздо длиннее фильма.",
       "why": "*far longer* — «гораздо длиннее»."
      },
      {
       "l": "The play is slightly longer than the film.",
       "r": "Спектакль чуть-чуть длиннее фильма.",
       "why": "*slightly longer* — «чуть-чуть длиннее»."
      },
      {
       "l": "The play is less exciting than the film.",
       "r": "Фильм увлекательнее спектакля.",
       "why": "*less exciting* — «менее увлекательный», значит фильм увлекательнее."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The portrait is as valuable as the landscape.",
        "r": "Портрет и пейзаж одинаково ценные.",
        "why": "*as valuable as* — «такой же ценный, как»."
       },
       {
        "l": "The portrait isn't as valuable as the landscape.",
        "r": "Пейзаж ценнее портрета.",
        "why": "*isn't as valuable as* — «не такой ценный, как», значит пейзаж ценнее."
       },
       {
        "l": "The portrait is much more valuable than the landscape.",
        "r": "Портрет намного ценнее пейзажа.",
        "why": "*much more valuable* — «намного ценнее»."
       },
       {
        "l": "The portrait is a bit more valuable than the landscape.",
        "r": "Портрет чуть-чуть ценнее пейзажа.",
        "why": "*a bit more valuable* — «чуть-чуть ценнее»."
       },
       {
        "l": "The portrait is the least valuable painting in the collection.",
        "r": "В коллекции портрет — наименее ценная картина.",
        "why": "*the least valuable … in the collection* — «наименее ценная в коллекции»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Если подходят два слова, засчитаем любое.",
   "hint": "«Не такой, как» — *not as / so … as*; «менее, чем» — *less … than*; «наименее» — *the least*; «намного» — *much / far*.",
   "items": [
    {
     "q": "My poem isn't ___ good as yours.",
     "answers": [
      "as",
      "so"
     ],
     "why": "«Не такое хорошее, как» — *not as (so) … as*.",
     "wrong": [
      {
       "a": [
        "than"
       ],
       "why": "*than* — после сравнительной формы или less. Здесь в конце стоит *as*: not as (so) … as."
      },
      {
       "a": [
        "more",
        "less"
       ],
       "why": "После *more / less* нужно *than*, а в конце стоит *as*. Значит, перед good — *as* или *so*."
      }
     ],
     "other": "В конце стоит *as*. Какое слово парное к нему?",
     "retry": {
      "q": "The second part of the trilogy isn't ___ exciting as the first.",
      "answers": [
       "as",
       "so"
      ],
      "why": "«Не такая захватывающая, как» — *not as (so) … as*.",
      "wrong": [
       {
        "a": [
         "than"
        ],
        "why": "*than* — после сравнительной формы или less. Здесь в конце стоит *as*: not as (so) … as."
       },
       {
        "a": [
         "more",
         "less"
        ],
        "why": "После *more / less* нужно *than*, а в конце стоит *as*. Значит, перед exciting — *as* или *so*."
       }
      ],
      "other": "В конце стоит *as*. Какое слово парное к нему?"
     }
    },
    {
     "q": "I find ballet boring, so for me it's ___ interesting than opera.",
     "answers": [
      "less"
     ],
     "why": "Балет скучный — значит, он *менее* интересный: *less … than*.",
     "wrong": [
      {
       "a": [
        "more"
       ],
       "why": "Балет скучный — значит, он *менее* интересный, а не более: *less*."
      },
      {
       "a": [
        "least"
       ],
       "why": "*least* — «наименее из всех», с the. С than сравниваем двоих — *less*."
      },
      {
       "a": [
        "as",
        "so"
       ],
       "why": "*as / so* — пара к *as*, а здесь в конце *than*. «Менее» — *less*."
      }
     ],
     "other": "В конце *than*, и балет — скучный. «Менее» — какое слово?",
     "retry": {
      "q": "Nobody bought tickets for the new play. It's ___ popular than the old one.",
      "answers": [
       "less"
      ],
      "why": "Билеты никто не купил — пьеса *менее* популярная: *less … than*.",
      "wrong": [
       {
        "a": [
         "more"
        ],
        "why": "Билеты никто не купил — значит, пьеса *менее* популярная, а не более: *less*."
       },
       {
        "a": [
         "least"
        ],
        "why": "*least* — «наименее из всех», с the. С than сравниваем двоих — *less*."
       },
       {
        "a": [
         "as",
         "so"
        ],
        "why": "*as / so* — пара к *as*, а здесь в конце *than*. «Менее» — *less*."
       }
      ],
      "other": "В конце *than*, и билеты никто не купил. «Менее» — какое слово?"
     }
    },
    {
     "q": "Of all the books on the list, this is the ___ difficult. You can read it in a day.",
     "answers": [
      "least"
     ],
     "why": "Книгу можно прочитать за день — она *наименее* трудная из всех: *the least*.",
     "wrong": [
      {
       "a": [
        "less"
       ],
       "why": "*less* — «менее», с than. После *the*, когда выбираем из всех, — *least*."
      },
      {
       "a": [
        "most"
       ],
       "why": "Книгу можно прочитать за день — значит, она *наименее* трудная, а не самая трудная: *least*."
      }
     ],
     "other": "Перед словом *the*, выбираем из всех книг, и книга лёгкая.",
     "retry": {
      "q": "This is the ___ crowded room in the museum, so we can see the paintings easily.",
      "answers": [
       "least"
      ],
      "why": "Картины видно легко — в зале *меньше всего* людей: *the least crowded*.",
      "wrong": [
       {
        "a": [
         "less"
        ],
        "why": "*less* — «менее», с than. После *the*, когда выбираем из всех залов, — *least*."
       },
       {
        "a": [
         "most"
        ],
        "why": "Картины видно легко — значит, людей меньше всего: *least*, а не most."
       }
      ],
      "other": "Перед словом *the*, выбираем из всех залов, и картины видно легко."
     }
    },
    {
     "q": "This version of the song is ___ better than the original!",
     "answers": [
      "much",
      "far"
     ],
     "why": "«Намного лучше» — *much / far* + сравнительная форма.",
     "wrong": [
      {
       "a": [
        "very"
       ],
       "why": "*very* со сравнительной формой не ставят. «Намного» — *much* или *far*."
      },
      {
       "a": [
        "more"
       ],
       "why": "*better* — уже сравнительная форма, *more better* нельзя. «Намного» — *much* или *far*."
      }
     ],
     "other": "Нужно слово «намного». Подойдёт *much* или *far* (a lot — два слова).",
     "retry": {
      "q": "The special effects in the new film are ___ more impressive.",
      "answers": [
       "much",
       "far"
      ],
      "why": "«Намного эффектнее» — *much / far* + more impressive.",
      "wrong": [
       {
        "a": [
         "very"
        ],
        "why": "*very* со сравнительной формой не ставят. «Намного» — *much* или *far*."
       },
       {
        "a": [
         "most"
        ],
        "why": "*most* — для превосходной степени (the most …). Перед more impressive нужно «намного»: *much* или *far*."
       }
      ],
      "other": "Нужно слово «намного». Подойдёт *much* или *far* (a lot — два слова)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Насколько?",
   "hint": "Ищи слова *перед сравнительной формой* (-er или more): они показывают, намного или чуть-чуть.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, *насколько* больше или меньше (much, far, slightly…).",
     "text": "Yesterday our class went to the new art gallery. It is far bigger than the old one, and the paintings are much more interesting. The tickets were slightly cheaper too. Our teacher said the café was very nice.",
     "ok": [
      11,
      21,
      27
     ],
     "notes": {
      "11": "*far* bigger — «гораздо больше».",
      "21": "*much* more interesting — «намного интереснее».",
      "27": "*slightly* cheaper — «чуть-чуть дешевле».",
      "22": "*more* — часть сравнительной формы (more interesting), а не слово «насколько».",
      "12": "*bigger* — сама сравнительная форма. Отмечать нужно слово перед ней.",
      "36": "*very* стоит перед обычной формой nice, это не сравнение."
     },
     "why": "«Намного» — *much, far, a lot*, «чуть-чуть» — *a bit, a little bit, slightly*. Они стоят перед сравнительной формой. *very* со сравнительной формой не ставят.",
     "retry": {
      "task": "Нажми на все слова, которые показывают, *насколько* больше или меньше (much, far, slightly…).",
      "text": "My sister and I went to a jazz concert last weekend. The band was far louder than on their album, but the music was much better live. The second singer was slightly younger than the first. Everyone said the evening was really special.",
      "ok": [
       14,
       24,
       31
      ],
      "notes": {
       "14": "*far* louder — «гораздо громче».",
       "24": "*much* better — «намного лучше».",
       "31": "*slightly* younger — «чуть-чуть моложе».",
       "15": "*louder* — сама сравнительная форма. Отмечать нужно слово перед ней.",
       "25": "*better* — сама сравнительная форма. Отмечать нужно слово перед ней.",
       "41": "*really* стоит перед обычной формой special, это не сравнение."
      },
      "why": "«Намного» — *much, far, a lot*, «чуть-чуть» — *a bit, a little bit, slightly*. Они стоят перед сравнительной формой. *really, very* — перед обычной формой."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Меняем местами, кого сравниваем: «A популярнее B» = «B не такой популярный, как A» = «B менее популярный, чем A».",
   "items": [
    {
     "src": "Painting is more popular than sculpture.",
     "task": "Начни с *Sculpture* и используй *not as … as*.",
     "answers": [
      "Sculpture isn't as popular as painting.",
      "Sculpture is not as popular as painting.",
      "Sculpture isn't so popular as painting.",
      "Sculpture is not so popular as painting."
     ],
     "why": "Живопись популярнее → скульптура *не такая популярная, как* живопись: isn't as popular as.",
     "wrong": [
      {
       "a": [
        "Sculpture isn't as more popular as painting.",
        "Sculpture is not as more popular as painting."
       ],
       "why": "Между *as … as* — обычная форма: as *popular* as, без more."
      },
      {
       "a": [
        "Sculpture isn't as popular than painting.",
        "Sculpture is not as popular than painting."
       ],
       "why": "После *as …* в конце снова *as*, а не than."
      },
      {
       "a": [
        "Sculpture is as popular as painting."
       ],
       "why": "Без *not* получится «такая же популярная», а живопись популярнее."
      }
     ],
     "other": "Схема: Sculpture + isn't + as + popular + as + painting.",
     "retry": {
      "src": "The novel is longer than the film.",
      "task": "Начни с *The film* и используй *not as … as*.",
      "answers": [
       "The film isn't as long as the novel.",
       "The film is not as long as the novel.",
       "The film isn't so long as the novel.",
       "The film is not so long as the novel."
      ],
      "why": "Роман длиннее → фильм *не такой длинный, как* роман: isn't as long as.",
      "wrong": [
       {
        "a": [
         "The film isn't as longer as the novel.",
         "The film is not as longer as the novel."
        ],
        "why": "Между *as … as* — обычная форма: as *long* as, без -er."
       },
       {
        "a": [
         "The film isn't as long than the novel.",
         "The film is not as long than the novel."
        ],
        "why": "После *as …* в конце снова *as*, а не than."
       },
       {
        "a": [
         "The film is as long as the novel."
        ],
        "why": "Без *not* получится «такой же длинный», а роман длиннее."
       }
      ],
      "other": "Схема: The film + isn't + as + long + as + the novel."
     }
    },
    {
     "src": "The first album was more exciting than the second one.",
     "task": "Начни с *The second album* и используй *less … than*.",
     "answers": [
      "The second album was less exciting than the first one.",
      "The second album was less exciting than the first."
     ],
     "why": "Первый альбом интереснее → второй *менее захватывающий, чем* первый: less exciting than.",
     "wrong": [
      {
       "a": [
        "The second album was least exciting than the first one.",
        "The second album was least exciting than the first."
       ],
       "why": "*least* — «наименее из всех», с the. Когда сравниваем двоих — *less … than*."
      },
      {
       "a": [
        "The second album was less exciting as the first one.",
        "The second album was less exciting as the first."
       ],
       "why": "После *less …* в конце — *than*, а не as."
      },
      {
       "a": [
        "The second album was less more exciting than the first one.",
        "The second album was less more exciting than the first."
       ],
       "why": "После *less* — обычная форма: less *exciting*, без more."
      }
     ],
     "other": "Схема: The second album + was + less + exciting + than + the first one.",
     "retry": {
      "src": "The theatre is more expensive than the cinema.",
      "task": "Начни с *The cinema* и используй *less … than*.",
      "answers": [
       "The cinema is less expensive than the theatre."
      ],
      "why": "Театр дороже → кино *менее дорогое, чем* театр: less expensive than.",
      "wrong": [
       {
        "a": [
         "The cinema is least expensive than the theatre."
        ],
        "why": "*least* — «наименее из всех», с the. Когда сравниваем двоих — *less … than*."
       },
       {
        "a": [
         "The cinema is less expensive as the theatre."
        ],
        "why": "После *less …* в конце — *than*, а не as."
       },
       {
        "a": [
         "The cinema is less more expensive than the theatre."
        ],
        "why": "После *less* — обычная форма: less *expensive*, без more."
       }
      ],
      "other": "Схема: The cinema + is + less + expensive + than + the theatre."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В галерее",
   "hint": "*as … as* — «такой же»; *so … as* — только с not. *less … than* — «менее»; *the least* — «наименее из всех». «Намного» — much, «чуть-чуть» — slightly.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт и Бен с классом на экскурсии в художественной галерее.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this landscape. It's ___ beautiful as the one in our textbook!",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "«Такой же красивый, как» — *as … as*."
        },
        {
         "t": "so",
         "why": "*so … as* бывает только с not: not so … as. В утверждении — *as … as*."
        },
        {
         "t": "than",
         "why": "*than* ставим после сравнительной формы или после *less*. Здесь в начале стоит *as* — значит, и в конце *as*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, but it's ___ famous than the portraits upstairs. Nobody's looking at it.",
       "opts": [
        {
         "t": "less",
         "ok": true,
         "why": "Никто на него не смотрит — значит, он *менее* известный: less … than."
        },
        {
         "t": "least",
         "why": "*least* — «наименее из всех», нужен the. Здесь сравниваем с портретами через than: *less*."
        },
        {
         "t": "more",
         "why": "Никто на него не смотрит — значит, он *менее* известный, а не более: *less*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Have you seen the portrait of the old man? It's the ___ colourful painting in the room, but I love it.",
       "opts": [
        {
         "t": "least",
         "ok": true,
         "why": "«Наименее яркая картина в зале» — *the least* … in."
        },
        {
         "t": "less",
         "why": "*less* — «менее», с than. После *the*, когда сравниваем со всеми картинами зала, — *least*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Me too. And it's ___ more interesting than the bright ones.",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "«Намного интереснее» — *much* more interesting."
        },
        {
         "t": "very",
         "why": "*very* со сравнительной формой не ставят. «Намного» — *much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's go to the gallery shop. The postcards there are ___ cheaper than in the museum — just ten pence less.",
       "opts": [
        {
         "t": "slightly",
         "ok": true,
         "why": "Разница всего десять пенсов — это *чуть-чуть*: slightly cheaper."
        },
        {
         "t": "much",
         "why": "*much* — «намного». А разница всего десять пенсов — это чуть-чуть: *slightly*."
        }
       ]
      }
     ],
     "why": "*as … as* — такой же; *less … than* — менее; *the least* — наименее из всех; *much* — намного, *slightly* — чуть-чуть.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Миа и Джек выходят из кинотеатра и обсуждают новый фильм.",
      "lines": [
       {
        "who": 0,
        "t": "I think the new film was ___ good as the first one.",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "«Такой же хороший, как» — *as … as*."
         },
         {
          "t": "so",
          "why": "*so … as* бывает только с not: not so … as. В утверждении — *as … as*."
         },
         {
          "t": "than",
          "why": "*than* ставим после сравнительной формы или после *less*. Здесь в начале стоит *as* — значит, и в конце *as*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? I was bored. The plot was ___ interesting than in the first film.",
        "opts": [
         {
          "t": "less",
          "ok": true,
          "why": "Джеку было скучно — сюжет *менее* интересный: less … than."
         },
         {
          "t": "least",
          "why": "*least* — «наименее из всех», нужен the. Здесь сравниваем с первым фильмом через than: *less*."
         },
         {
          "t": "more",
          "why": "Джеку было скучно — значит, сюжет *менее* интересный, а не более: *less*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, Max Hill was the ___ talented actor in it, I agree.",
        "opts": [
         {
          "t": "least",
          "ok": true,
          "why": "«Наименее талантливый актёр в фильме» — *the least* … in."
         },
         {
          "t": "less",
          "why": "*less* — «менее», с than. После *the*, когда сравниваем со всеми актёрами, — *least*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But the special effects were ___ better than last time!",
        "opts": [
         {
          "t": "far",
          "ok": true,
          "why": "«Гораздо лучше» — *far* better."
         },
         {
          "t": "very",
          "why": "*very* со сравнительной формой не ставят. «Намного» — *far, much, a lot*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and the tickets were ___ cheaper — only twenty pence less.",
        "opts": [
         {
          "t": "slightly",
          "ok": true,
          "why": "Разница всего двадцать пенсов — это *чуть-чуть*: slightly cheaper."
         },
         {
          "t": "much",
          "why": "*much* — «намного». А разница всего двадцать пенсов — это чуть-чуть: *slightly*."
         }
        ]
       }
      ],
      "why": "*as … as* — такой же; *less … than* — менее; *the least* — наименее из всех; *far* — гораздо, *slightly* — чуть-чуть."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Намного или чуть-чуть?",
   "hint": "«Намного» — *much, far, a lot*; «чуть-чуть» — *a bit, a little bit, slightly*.",
   "items": [
    {
     "cols": [
      "Намного",
      "Чуть-чуть"
     ],
     "cards": [
      {
       "t": "much more famous",
       "c": 0,
       "why": "*much* — «намного»: намного известнее."
      },
      {
       "t": "slightly longer",
       "c": 1,
       "why": "*slightly* — «чуть-чуть»: чуть-чуть длиннее."
      },
      {
       "t": "far older",
       "c": 0,
       "why": "*far* — «гораздо»: гораздо старше."
      },
      {
       "t": "a bit cheaper",
       "c": 1,
       "why": "*a bit* — «немного, чуть-чуть»: чуть-чуть дешевле."
      },
      {
       "t": "a lot better",
       "c": 0,
       "why": "*a lot* — «намного»: намного лучше."
      },
      {
       "t": "a little bit louder",
       "c": 1,
       "why": "*a little bit* — «чуточку»: чуть-чуть громче."
      }
     ],
     "why": "«Намного» — much, far, a lot. «Чуть-чуть» — a bit, a little bit, slightly.",
     "retry": {
      "cols": [
       "Намного",
       "Чуть-чуть"
      ],
      "cards": [
       {
        "t": "a lot more exciting",
        "c": 0,
        "why": "*a lot* — «намного»: намного увлекательнее."
       },
       {
        "t": "a bit shorter",
        "c": 1,
        "why": "*a bit* — «немного, чуть-чуть»: чуть-чуть короче."
       },
       {
        "t": "much bigger",
        "c": 0,
        "why": "*much* — «намного»: намного больше."
       },
       {
        "t": "slightly older",
        "c": 1,
        "why": "*slightly* — «чуть-чуть»: чуть-чуть старше."
       },
       {
        "t": "far more expensive",
        "c": 0,
        "why": "*far* — «гораздо»: гораздо дороже."
       },
       {
        "t": "a little bit funnier",
        "c": 1,
        "why": "*a little bit* — «чуточку»: чуть-чуть смешнее."
       }
      ],
      "why": "«Намного» — much, far, a lot. «Чуть-чуть» — a bit, a little bit, slightly."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Между *as … as* — обычная форма; после *less …* — *than*; *very* со сравнительной формой не ставят.",
   "items": [
    {
     "s": "This poem is as longer as that one.",
     "bad": 4,
     "fix": [
      "long"
     ],
     "why": "Между *as … as* — обычная форма: as *long* as.",
     "pick": {
      "3": "*as* на месте: это пара as … as. Ошибка в слове между ними."
     },
     "retry": {
      "s": "Her new song is as better as her old one.",
      "bad": 5,
      "fix": [
       "good"
      ],
      "why": "Между *as … as* — обычная форма: as *good* as.",
      "pick": {
       "4": "*as* на месте: это пара as … as. Ошибка в слове между ними."
      }
     }
    },
    {
     "s": "The sequel is very more exciting than the first film.",
     "bad": 3,
     "fix": [
      "much",
      "far"
     ],
     "why": "«Намного» перед сравнительной формой — *much* или *far* (a lot). *very* со сравнительной формой не ставят.",
     "wrong": [
      {
       "a": [
        "a lot"
       ],
       "why": "*a lot* по смыслу подходит, но это два слова. Впиши одно: *much* или *far*."
      }
     ],
     "pick": {
      "4": "*more exciting* — правильная сравнительная форма. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "The tickets for the ballet were very cheaper this year.",
      "bad": 6,
      "fix": [
       "much",
       "far"
      ],
      "why": "«Намного дешевле» — *much* или *far* cheaper. *very* со сравнительной формой не ставят.",
      "wrong": [
       {
        "a": [
         "a lot"
        ],
        "why": "*a lot* по смыслу подходит, но это два слова. Впиши одно: *much* или *far*."
       }
      ],
      "pick": {
       "7": "*cheaper* — правильная сравнительная форма. Ошибка в слове перед ней."
      }
     }
    },
    {
     "s": "Watching a film at home is less exciting as at the cinema.",
     "bad": 8,
     "fix": [
      "than"
     ],
     "why": "После *less …* в конце — *than*: less exciting *than*.",
     "pick": {
      "6": "*less* на месте: «менее увлекательно». Ошибка дальше.",
      "7": "*exciting* на месте: после less — обычная форма. Ошибка дальше."
     },
     "retry": {
      "s": "In our town, opera is less popular as ballet.",
      "bad": 7,
      "fix": [
       "than"
      ],
      "why": "После *less …* в конце — *than*: less popular *than*.",
      "pick": {
       "5": "*less* на месте: «менее популярна». Ошибка дальше.",
       "6": "*popular* на месте: после less — обычная форма. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь пары: *as … as*, *less … than*. «Намного» — much / far / a lot; «наименее из всех» — *the least*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The theatre isn't so big as the cinema.",
       "ok": true,
       "why": "Всё верно: в отрицании можно *not so … as* — то же, что not as … as.",
       "brief": "not so … as — можно."
      },
      {
       "s": "Sculpture is as popular than painting.",
       "ok": false,
       "why": "После *as …* снова *as*: as popular *as*.",
       "brief": "Пара: as … as."
      },
      {
       "s": "This novel is a lot more interesting than the film.",
       "ok": true,
       "why": "Всё верно: *a lot* — «намного» перед сравнительной формой.",
       "brief": "a lot — «намного»."
      },
      {
       "s": "It's the less famous painting in the gallery.",
       "ok": false,
       "why": "«Наименее» из всех картин галереи — *the least*: the least famous. less — с than, когда сравниваем двоих.",
       "brief": "Нужно the least."
      },
      {
       "s": "My cousin is slightly older than me.",
       "ok": true,
       "why": "Всё верно: *slightly older* — «чуть-чуть старше».",
       "brief": "slightly — «чуть-чуть»."
      },
      {
       "s": "Jazz is less popular as rock in our school.",
       "ok": false,
       "why": "После *less …* — *than*: less popular *than* rock.",
       "brief": "less … than."
      }
     ],
     "why": "*as … as* (в отрицании можно not so … as); *less … than*; *the least … in / of*; much, far, a lot, slightly — перед сравнительной формой.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The book isn't so exciting as the film.",
        "ok": true,
        "why": "Всё верно: в отрицании можно *not so … as*.",
        "brief": "not so … as — можно."
       },
       {
        "s": "My drawing is as good than yours.",
        "ok": false,
        "why": "После *as …* снова *as*: as good *as*.",
        "brief": "Пара: as … as."
       },
       {
        "s": "The new gallery is far bigger than the old one.",
        "ok": true,
        "why": "Всё верно: *far bigger* — «гораздо больше».",
        "brief": "far — «гораздо»."
       },
       {
        "s": "He's the less talented singer in the band.",
        "ok": false,
        "why": "«Наименее» из всех певцов группы — *the least*: the least talented. less — с than.",
        "brief": "Нужно the least."
       },
       {
        "s": "This ticket is a bit cheaper than that one.",
        "ok": true,
        "why": "Всё верно: *a bit cheaper* — «чуть-чуть дешевле».",
        "brief": "a bit — «чуть-чуть»."
       },
       {
        "s": "This song is less famous as their first hit.",
        "ok": false,
        "why": "После *less …* — *than*: less famous *than*.",
        "brief": "less … than."
       }
      ],
      "why": "*as … as* (в отрицании можно not so … as); *less … than*; *the least … in / of*; much, far, a lot, slightly — перед сравнительной формой."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*as* + слово + *as*; *less* + слово + *than*; much / far — перед сравнительной формой. Одно слово лишнее.",
   "items": [
    {
     "ru": "Этот роман не такой интересный, как его первая книга.",
     "words": [
      "this",
      "novel",
      "isn't",
      "as",
      "interesting",
      "as",
      "his",
      "first",
      "book"
     ],
     "extra": [
      "than"
     ],
     "answer": "This novel isn't as interesting as his first book.",
     "why": "«Не такой интересный, как» — *isn't as interesting as*.",
     "wrong": [
      {
       "a": "This novel isn't as interesting than his first book.",
       "why": "После *as …* в конце снова *as*, а не than."
      }
     ],
     "extraWhy": {
      "than": "*than* — после сравнительной формы. Здесь пара *as … as*."
     },
     "other": "Начни с This novel isn't, потом as interesting as и his first book.",
     "retry": {
      "ru": "Этот мюзикл не такой длинный, как опера.",
      "words": [
       "this",
       "musical",
       "isn't",
       "as",
       "long",
       "as",
       "the",
       "opera"
      ],
      "extra": [
       "than"
      ],
      "answer": "This musical isn't as long as the opera.",
      "why": "«Не такой длинный, как» — *isn't as long as*.",
      "wrong": [
       {
        "a": "This musical isn't as long than the opera.",
        "why": "После *as …* в конце снова *as*, а не than."
       }
      ],
      "extraWhy": {
       "than": "*than* — после сравнительной формы. Здесь пара *as … as*."
      },
      "other": "Начни с This musical isn't, потом as long as и the opera."
     }
    },
    {
     "ru": "Скульптура в парке намного старше музея.",
     "words": [
      "the",
      "sculpture",
      "in",
      "the",
      "park",
      "is",
      "much",
      "older",
      "than",
      "the",
      "museum"
     ],
     "extra": [
      "very"
     ],
     "answer": "The sculpture in the park is much older than the museum.",
     "why": "«Намного старше» — *much older*: much стоит перед сравнительной формой.",
     "wrong": [
      {
       "a": "The sculpture in the park is older much than the museum.",
       "why": "*much* стоит *перед* сравнительной формой: much older."
      }
     ],
     "extraWhy": {
      "very": "*very* со сравнительной формой не ставят. «Намного» — *much*."
     },
     "other": "Начни с The sculpture in the park is, потом much older и than the museum.",
     "retry": {
      "ru": "Новый концертный зал намного больше старого.",
      "words": [
       "the",
       "new",
       "concert",
       "hall",
       "is",
       "much",
       "bigger",
       "than",
       "the",
       "old",
       "one"
      ],
      "extra": [
       "very"
      ],
      "answer": "The new concert hall is much bigger than the old one.",
      "why": "«Намного больше» — *much bigger*: much стоит перед сравнительной формой.",
      "wrong": [
       {
        "a": "The new concert hall is bigger much than the old one.",
        "why": "*much* стоит *перед* сравнительной формой: much bigger."
       }
      ],
      "extraWhy": {
       "very": "*very* со сравнительной формой не ставят. «Намного» — *much*."
      },
      "other": "Начни с The new concert hall is, потом much bigger и than the old one."
     }
    }
   ]
  }
 ]
};
