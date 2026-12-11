/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-comparative-structures",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Types of comparison",
 "title": "Comparative structures: as tall as, less than, much bigger",
 "video": "10+/Comparison extended+famous people.mp4",
 "memo": {
  "rule": "Сравнивать можно не только словами «больше / лучше». Можно сказать «такой же, как», «не такой, как», «менее…», а ещё показать, *насколько* велика разница.",
  "table": {
   "head": [
    "Как сказать",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{g:as} + слово + {g:as}",
     "такой же, как",
     "Tom is {g:as tall as} his dad.\nТом такой же высокий, как папа."
    ],
    [
     "{r:not as} (so) +\nслово + {r:as}",
     "не такой, как",
     "Maths {r:isn't as hard as} Physics.\nМатематика не такая трудная, как физика."
    ],
    [
     "{r:less} + слово + {r:than}",
     "менее …, чем",
     "This job is {r:less stressful than} that one.\nЭта работа менее напряжённая, чем та."
    ],
    [
     "the {r:least} + слово\n+ of / in",
     "наименее …",
     "the {r:least} popular subject {p:in} our school\nсамый непопулярный предмет в нашей школе"
    ]
   ]
  },
  "tables": [
   {
    "title": "Насколько больше?",
    "head": [
     "",
     "Слова",
     "Пример"
    ],
    "rows": [
     [
      "Намного",
      "{b:much, a lot, far}",
      "University is {b:much harder} than school.\nВ университете намного труднее, чем в школе."
     ],
     [
      "Чуть-чуть",
      "{o:a bit, slightly}",
      "My bag is {o:slightly heavier} than yours.\nМоя сумка чуть тяжелее твоей."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My room is as big than yours.",
    "good": "My room is as big as yours.",
    "why": "as … *as* — с двух сторон as, than здесь не ставят."
   },
   {
    "bad": "This test is very easier than the last one.",
    "good": "This test is much easier than the last one.",
    "why": "very перед сравнительной степенью не ставят: *much / far / a lot*."
   },
   {
    "bad": "Biology is less difficult as Chemistry.",
    "good": "Biology is less difficult than Chemistry.",
    "why": "После less — *than*."
   }
  ],
  "remember": "Между {g:as … as} слово в *обычной* форме: as tall as (не as taller as). Перед сравнительной степенью — {b:much / a lot / far} или {o:a bit / slightly}, но *не very*.",
  "note": "not so … as = not as … as. the least + *of* — из группы (of all the subjects), + *in* — в месте (in our school). Вместо a bit можно сказать a little: a little older.",
  "examples": [
   {
    "en": "My sister is as clever as me.",
    "ru": "Моя сестра такая же умная, как я."
   },
   {
    "en": "Geography isn't as difficult as Physics.",
    "ru": "География не такая трудная, как физика."
   },
   {
    "en": "Being a librarian is less stressful than being a doctor.",
    "ru": "Работа библиотекаря менее напряжённая, чем работа врача."
   },
   {
    "en": "The final exam was a lot harder than the mock exam.",
    "ru": "Выпускной экзамен был намного труднее пробного."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "as … as — слово в обычной форме. Перед сравнительной — much / far / a lot / a bit / slightly, но не very. «Наименее из всех» — the least.",
   "items": [
    {
     "q": "Our new classroom is as ___ as the old one.",
     "opts": [
      {
       "t": "big",
       "ok": true,
       "why": "Между as … as — слово в *обычной* форме: as *big* as."
      },
      {
       "t": "bigger",
       "why": "Между as … as сравнительную степень не ставят: as *big* as."
      },
      {
       "t": "biggest",
       "why": "Между as … as превосходную степень не ставят: as *big* as."
      }
     ],
     "retry": {
      "q": "Is Biology as ___ as Chemistry?",
      "opts": [
       {
        "t": "difficult",
        "ok": true,
        "why": "Между as … as — слово в *обычной* форме: as *difficult* as."
       },
       {
        "t": "more difficult",
        "why": "Между as … as more не ставят: as *difficult* as."
       },
       {
        "t": "most difficult",
        "why": "Между as … as most не ставят: as *difficult* as."
       }
      ]
     }
    },
    {
     "q": "The second exam was ___ easier than the first one — I finished it in twenty minutes!",
     "opts": [
      {
       "t": "much",
       "ok": true,
       "why": "«Намного легче» — *much* + сравнительная степень."
      },
      {
       "t": "very",
       "why": "*very* перед сравнительной степенью не ставят. «Намного» — *much / far / a lot*."
      },
      {
       "t": "more",
       "why": "easier — уже сравнительная, more к ней не добавляют. «Намного» — *much*."
      }
     ],
     "retry": {
      "q": "A firefighter's job is ___ more dangerous than an office job.",
      "opts": [
       {
        "t": "far",
        "ok": true,
        "why": "«Намного опаснее» — *far* + сравнительная степень."
       },
       {
        "t": "very",
        "why": "*very* перед сравнительной степенью не ставят. «Намного» — *far / much / a lot*."
       },
       {
        "t": "such",
        "why": "*such* перед сравнительной степенью не ставят. «Намного» — *far / much / a lot*."
       }
      ]
     }
    },
    {
     "q": "History is the ___ popular subject in our class — nobody likes it!",
     "opts": [
      {
       "t": "least",
       "ok": true,
       "why": "«Самый непопулярный в классе» — *the least* + in."
      },
      {
       "t": "less",
       "why": "*less* — «менее, чем» (с than). С the и in our class — *the least*."
      },
      {
       "t": "most",
       "why": "*the most popular* — «самый популярный». Но его никто не любит: *the least*."
      }
     ],
     "retry": {
      "q": "This is the ___ expensive laptop in the shop — it costs only £200.",
      "opts": [
       {
        "t": "least",
        "ok": true,
        "why": "«Самый недорогой в магазине» — *the least* + in."
       },
       {
        "t": "less",
        "why": "*less* — «менее, чем» (с than). С the и in the shop — *the least*."
       },
       {
        "t": "most",
        "why": "*the most expensive* — «самый дорогой». Но он стоит всего £200: *the least*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с его смыслом.",
   "hint": "as … as — одинаково; not as … as — второй больше; much / far — намного; slightly / a bit — чуть-чуть; less — меньше.",
   "items": [
    {
     "pairs": [
      {
       "l": "Green School is as big as Hill School.",
       "r": "Школы одного размера.",
       "why": "as big as — «такая же большая»."
      },
      {
       "l": "Green School isn't as big as Hill School.",
       "r": "Hill School больше.",
       "why": "not as big as — «не такая большая», значит, Hill School больше."
      },
      {
       "l": "Green School is much bigger than Hill School.",
       "r": "Green School намного больше.",
       "why": "much bigger — «намного больше»."
      },
      {
       "l": "Green School is slightly bigger than Hill School.",
       "r": "Green School чуть-чуть больше.",
       "why": "slightly bigger — «чуть-чуть больше»."
      },
      {
       "l": "Green School is less expensive than Hill School.",
       "r": "В Green School учиться дешевле.",
       "why": "less expensive — «менее дорогая», то есть дешевле."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My job is as tiring as yours.",
        "r": "Наши работы одинаково утомительные.",
        "why": "as tiring as — «такая же утомительная»."
       },
       {
        "l": "My job isn't as tiring as yours.",
        "r": "Твоя работа утомительнее.",
        "why": "not as tiring as — «не такая утомительная», значит, твоя утомительнее."
       },
       {
        "l": "My job is far more tiring than yours.",
        "r": "Моя работа намного утомительнее.",
        "why": "far more tiring — «намного утомительнее»."
       },
       {
        "l": "My job is a bit more tiring than yours.",
        "r": "Моя работа чуть утомительнее.",
        "why": "a bit more tiring — «чуть-чуть утомительнее»."
       },
       {
        "l": "My job is less stressful than yours.",
        "r": "Моя работа спокойнее.",
        "why": "less stressful — «менее напряжённая», то есть спокойнее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "as или than? Подумай, что стоит перед пропуском.",
   "hint": "as … *as*, not as / not so … *as*. После сравнительной степени и после less — *than*.",
   "items": [
    {
     "q": "Tom is ___ clever as his brother — they both get top marks.",
     "answers": [
      "as"
     ],
     "why": "«Такой же умный, как» — *as* clever *as*.",
     "wrong": [
      {
       "a": [
        "so"
       ],
       "why": "*so … as* бывает только в отрицании (not so … as). Здесь утверждение: *as* clever as."
      },
      {
       "a": [
        "more",
        "than"
       ],
       "why": "Дальше стоит as — значит, конструкция *as … as*."
      }
     ],
     "other": "Нужно первое слово конструкции «такой же, как».",
     "retry": {
      "q": "Our school canteen is just ___ good as a restaurant!",
      "answers": [
       "as"
      ],
      "why": "«Такая же хорошая, как» — *as* good *as*.",
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "*so … as* бывает только в отрицании. Здесь утверждение: *as* good as."
       },
       {
        "a": [
         "more",
         "than"
        ],
        "why": "Дальше стоит as — значит, конструкция *as … as*."
       }
      ],
      "other": "Нужно первое слово конструкции «такой же, как»."
     }
    },
    {
     "q": "Physics isn't as easy ___ Maths.",
     "answers": [
      "as"
     ],
     "why": "not as … *as* — «не такой, как».",
     "wrong": [
      {
       "a": [
        "than",
        "then"
       ],
       "why": "*than* — после сравнительной степени (easier than). После as easy — *as*."
      },
      {
       "a": [
        "like"
       ],
       "why": "После as easy нужно *as*: not as … as."
      }
     ],
     "other": "Вторая часть конструкции not as … as.",
     "retry": {
      "q": "This film isn't so exciting ___ the book.",
      "answers": [
       "as"
      ],
      "why": "not so … *as* — «не такой, как».",
      "wrong": [
       {
        "a": [
         "than",
         "then"
        ],
        "why": "*than* — после сравнительной степени. После so exciting — *as*."
       },
       {
        "a": [
         "like"
        ],
        "why": "После so exciting нужно *as*: not so … as."
       }
      ],
      "other": "Вторая часть конструкции not so … as."
     }
    },
    {
     "q": "Being a teacher is less stressful ___ being a doctor.",
     "answers": [
      "than"
     ],
     "why": "После *less* — *than*: less stressful than.",
     "wrong": [
      {
       "a": [
        "as"
       ],
       "why": "*as* — в конструкции as … as. После less — *than*."
      },
      {
       "a": [
        "then"
       ],
       "why": "*then* — «потом». Сравнение — *than*."
      }
     ],
     "other": "После less нужно слово «чем».",
     "retry": {
      "q": "Online lessons are less interesting ___ real ones.",
      "answers": [
       "than"
      ],
      "why": "После *less* — *than*: less interesting than.",
      "wrong": [
       {
        "a": [
         "as"
        ],
        "why": "*as* — в конструкции as … as. После less — *than*."
       },
       {
        "a": [
         "then"
        ],
        "why": "*then* — «потом». Сравнение — *than*."
       }
      ],
      "other": "После less нужно слово «чем»."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Насколько?",
   "hint": "«Намного» — much, a lot, far; «чуть-чуть» — a bit, slightly. Они стоят прямо перед сравнительной степенью. very со сравнительной не ставят.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, *насколько* больше разница: «намного» или «чуть-чуть». Если это два слова (a lot) — отметь оба.",
     "text": "My new school is much bigger than my old one, and the classrooms are a lot brighter. The lessons are slightly longer, and the homework is far more difficult. But the teachers are very friendly, and the canteen food is a bit better!",
     "ok": [
      4,
      14,
      15,
      20,
      26,
      40,
      41
     ],
     "notes": {
      "33": "very — «очень», стоит перед обычным словом friendly. Со сравнительной степенью very не ставят.",
      "27": "more — часть формы more difficult, а «намного» здесь — far.",
      "4": "much bigger — «намного больше».",
      "20": "slightly longer — «чуть длиннее».",
      "26": "far more difficult — «намного труднее».",
      "15": "a lot brighter — «намного светлее».",
      "41": "a bit better — «чуть лучше»."
     },
     "why": "Насколько: much, a lot, slightly, far, a bit. very friendly — просто «очень дружелюбные», без сравнения.",
     "retry": {
      "task": "Нажми на все слова, которые показывают, *насколько* больше разница: «намного» или «чуть-чуть». Если это два слова (a lot) — отметь оба.",
      "text": "Life at university is far more interesting than at school, but it's a lot harder too. My sister says the exams are much longer and the books are slightly more expensive. Her room is very small, but it's a bit cheaper than a flat.",
      "ok": [
       4,
       12,
       13,
       22,
       28,
       38,
       39
      ],
      "notes": {
       "34": "very — «очень», стоит перед обычным словом small. Со сравнительной степенью very не ставят.",
       "4": "far more interesting — «намного интереснее».",
       "13": "a lot harder — «намного труднее».",
       "22": "much longer — «намного длиннее».",
       "28": "slightly more expensive — «чуть дороже».",
       "39": "a bit cheaper — «чуть дешевле»."
      },
      "why": "Насколько: far, a lot, much, slightly, a bit. very small — просто «очень маленькая»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "not as … as — «не такой, как». «Намного» — much перед сравнительной степенью.",
   "items": [
    {
     "ru": "Эта работа не такая скучная, как моя прошлая.",
     "words": [
      "This",
      "job",
      "isn't",
      "as",
      "boring",
      "as",
      "my",
      "last",
      "one"
     ],
     "extra": [
      "than"
     ],
     "answer": "This job isn't as boring as my last one.",
     "alt": [],
     "why": "not as + слово + as: isn't *as boring as*.",
     "extraWhy": {
      "than": "После not as boring — *as*, than здесь не нужен."
     },
     "other": "Начни с This job isn't …",
     "retry": {
      "ru": "Мой брат не такой высокий, как я.",
      "words": [
       "My",
       "brother",
       "isn't",
       "as",
       "tall",
       "as",
       "me"
      ],
      "extra": [
       "than"
      ],
      "answer": "My brother isn't as tall as me.",
      "alt": [],
      "why": "not as + слово + as: isn't *as tall as*.",
      "extraWhy": {
       "than": "После not as tall — *as*, than здесь не нужен."
      },
      "other": "Начни с My brother isn't …"
     }
    },
    {
     "ru": "Экзамен по химии был намного труднее, чем по биологии.",
     "words": [
      "The",
      "Chemistry",
      "exam",
      "was",
      "much",
      "harder",
      "than",
      "the",
      "Biology",
      "one"
     ],
     "extra": [
      "very"
     ],
     "answer": "The Chemistry exam was much harder than the Biology one.",
     "alt": [],
     "why": "«Намного труднее» — *much harder* + than.",
     "extraWhy": {
      "very": "very со сравнительной степенью не ставят. «Намного» — *much*."
     },
     "other": "Начни с The Chemistry exam …",
     "retry": {
      "ru": "Новый учебник чуть-чуть дороже старого.",
      "words": [
       "The",
       "new",
       "textbook",
       "is",
       "slightly",
       "more",
       "expensive",
       "than",
       "the",
       "old",
       "one"
      ],
      "extra": [
       "very"
      ],
      "answer": "The new textbook is slightly more expensive than the old one.",
      "alt": [],
      "why": "«Чуть дороже» — *slightly more expensive* + than.",
      "extraWhy": {
       "very": "very со сравнительной степенью не ставят. «Чуть-чуть» — *slightly*."
      },
      "other": "Начни с The new textbook …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Летняя подработка",
   "hint": "as … as; not as … as; less … than; much — намного, slightly — чуть-чуть; very со сравнительной не ставят.",
   "items": [
    {
     "names": [
      "Ryan",
      "Lucy"
     ],
     "scene": "Люси и Райан выбирают летнюю подработку: в кафе или в книжном магазине.",
     "lines": [
      {
       "who": 0,
       "t": "So, which job are you going to apply for — the café or the bookshop?"
      },
      {
       "who": 1,
       "t": "The bookshop. It's ___ tiring than the café.",
       "opts": [
        {
         "t": "less",
         "ok": true,
         "why": "«Менее утомительная, чем» — *less* … than."
        },
        {
         "t": "least",
         "why": "*the least* — «наименее из всех». Здесь сравниваем два места (than): *less*."
        },
        {
         "t": "not as",
         "why": "not as … *as*, а здесь дальше than. Нужно *less* … than."
        }
       ]
      },
      {
       "who": 0,
       "t": "But the café pays ___ better! Ten pounds an hour!",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "«Намного лучше» — *much* better."
        },
        {
         "t": "very",
         "why": "*very* перед сравнительной степенью не ставят: *much* better."
        },
        {
         "t": "more",
         "why": "better — уже сравнительная, more не нужен: *much* better."
        }
       ]
      },
      {
       "who": 1,
       "t": "The bookshop pays nine pounds. That's only ___ less.",
       "opts": [
        {
         "t": "slightly",
         "ok": true,
         "why": "Разница всего фунт — «чуть-чуть меньше»: *slightly* less."
        },
        {
         "t": "far",
         "why": "*far* — «намного». А разница всего один фунт: *slightly*."
        },
        {
         "t": "very",
         "why": "*very* перед сравнительной степенью не ставят."
        }
       ]
      },
      {
       "who": 0,
       "t": "True. And the café is ___ busy as a train station at lunchtime!",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "«Такое же оживлённое, как» — *as* busy *as*."
        },
        {
         "t": "so",
         "why": "*so … as* бывает только в отрицании. Здесь утверждение: *as* busy as."
        },
        {
         "t": "more",
         "why": "Дальше стоит as, значит, нужно *as … as*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Exactly! The bookshop isn't as noisy ___ the café.",
       "opts": [
        {
         "t": "as",
         "ok": true,
         "why": "not as … *as* — «не такой шумный, как»."
        },
        {
         "t": "than",
         "why": "*than* — после сравнительной степени. После as noisy — *as*."
        },
        {
         "t": "that",
         "why": "После as noisy нужно *as*: not as … as."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, you've convinced me. Let's both apply!"
      }
     ],
     "why": "less … than; much better; slightly less; as … as; not as … as.",
     "retry": {
      "names": [
       "Sam",
       "Mia"
      ],
      "scene": "Миа и Сэм сравнивают свою новую школу со старой.",
      "lines": [
       {
        "who": 0,
        "t": "Do you like our new school?"
       },
       {
        "who": 1,
        "t": "Yes! It's ___ bigger than our old one.",
        "opts": [
         {
          "t": "a lot",
          "ok": true,
          "why": "«Намного больше» — *a lot* bigger."
         },
         {
          "t": "very",
          "why": "*very* перед сравнительной степенью не ставят: *a lot* bigger."
         },
         {
          "t": "more",
          "why": "bigger — уже сравнительная, more не нужен."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the teachers are just ___ friendly as before.",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "«Такие же дружелюбные, как» — *as* friendly *as*."
         },
         {
          "t": "so",
          "why": "*so … as* бывает только в отрицании. Здесь утверждение: *as* friendly as."
         },
         {
          "t": "more",
          "why": "Дальше стоит as, значит, нужно *as … as*."
         }
        ]
       },
       {
        "who": 1,
        "t": "True. But the homework isn't as easy ___ it was.",
        "opts": [
         {
          "t": "as",
          "ok": true,
          "why": "not as … *as* — «не такая лёгкая, как»."
         },
         {
          "t": "than",
          "why": "*than* — после сравнительной степени. После as easy — *as*."
         },
         {
          "t": "that",
          "why": "После as easy нужно *as*: not as … as."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, Maths is ___ difficult than last year. Mr Hill explains everything so well.",
        "opts": [
         {
          "t": "less",
          "ok": true,
          "why": "«Менее трудная, чем» — *less* … than."
         },
         {
          "t": "least",
          "why": "*the least* — «наименее из всех». Здесь сравнение с прошлым годом (than): *less*."
         },
         {
          "t": "not as",
          "why": "not as … *as*, а здесь дальше than. Нужно *less*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the canteen food is ___ better — but only a little!",
        "opts": [
         {
          "t": "slightly",
          "ok": true,
          "why": "«Чуть-чуть лучше» — *slightly* better."
         },
         {
          "t": "far",
          "why": "*far* — «намного». А Миа говорит «only a little»: *slightly*."
         },
         {
          "t": "very",
          "why": "*very* перед сравнительной степенью не ставят."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha, I agree!"
       }
      ],
      "why": "a lot bigger; as … as; not as … as; less … than; slightly better."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Смысл должен остаться тем же. Сокращения (isn't) тоже засчитаем.",
   "hint": "«A выше, чем B» = «B не такой высокий, как A»: not as + обычная форма + as. «A интереснее B» = «B менее интересный, чем A»: less … than.",
   "items": [
    {
     "src": "Kate is taller than Ann.",
     "task": "Начни так: Ann isn't …",
     "answers": [
      "Ann isn't as tall as Kate.",
      "Ann isn't as tall as Kate is.",
      "Ann isn't so tall as Kate.",
      "Ann isn't so tall as Kate is.",
      "Ann is not as tall as Kate.",
      "Ann is not as tall as Kate is.",
      "Ann is not so tall as Kate.",
      "Ann is not so tall as Kate is."
     ],
     "why": "«Кейт выше» = «Энн не такая высокая, как Кейт»: not as *tall* as.",
     "wrong": [
      {
       "a": [
        "Ann isn't as taller as Kate.",
        "Ann isn't so taller as Kate."
       ],
       "why": "Между as … as — обычная форма: as *tall* as."
      },
      {
       "a": [
        "Ann isn't as tall than Kate.",
        "Ann isn't so tall than Kate."
       ],
       "why": "Вторая часть — *as*, а не than: not as tall *as*."
      },
      {
       "a": [
        "Ann isn't taller than Kate."
       ],
       "why": "Так смысл меняется: возможно, они одного роста. Нужно: Ann isn't *as tall as* Kate."
      }
     ],
     "other": "Используй not as … as.",
     "retry": {
      "src": "This textbook is more expensive than that one.",
      "task": "Начни так: That textbook isn't …",
      "answers": [
       "That textbook isn't as expensive as this one.",
       "That textbook isn't as expensive as this one is.",
       "That textbook isn't so expensive as this one.",
       "That textbook isn't so expensive as this one is.",
       "That textbook is not as expensive as this one.",
       "That textbook is not as expensive as this one is.",
       "That textbook is not so expensive as this one.",
       "That textbook is not so expensive as this one is."
      ],
      "why": "«Этот дороже» = «тот не такой дорогой, как этот»: not as *expensive* as.",
      "wrong": [
       {
        "a": [
         "That textbook isn't as more expensive as this one.",
         "That textbook isn't so more expensive as this one."
        ],
        "why": "Между as … as — обычная форма: as *expensive* as."
       },
       {
        "a": [
         "That textbook isn't as expensive than this one.",
         "That textbook isn't so expensive than this one."
        ],
        "why": "Вторая часть — *as*: not as expensive *as*."
       },
       {
        "a": [
         "That textbook isn't more expensive than this one."
        ],
        "why": "Так смысл меняется: возможно, они стоят одинаково. Нужно: isn't *as expensive as*."
       }
      ],
      "other": "Используй not as … as."
     }
    },
    {
     "src": "Maths is more difficult than Art.",
     "task": "Начни так: Art is less …",
     "answers": [
      "Art is less difficult than Maths."
     ],
     "why": "«Математика труднее» = «рисование менее трудное»: *less difficult than*.",
     "wrong": [
      {
       "a": [
        "Art is less difficult as Maths."
       ],
       "why": "После less — *than*, а не as."
      },
      {
       "a": [
        "Art is the least difficult than Maths.",
        "Art is least difficult than Maths."
       ],
       "why": "*the least* — «наименее из всех». Здесь два предмета: *less*."
      }
     ],
     "other": "less + слово + than.",
     "retry": {
      "src": "A doctor's job is more stressful than a librarian's.",
      "task": "Начни так: A librarian's job is less …",
      "answers": [
       "A librarian's job is less stressful than a doctor's.",
       "A librarian's job is less stressful than a doctor's job."
      ],
      "why": "«У врача напряжённее» = «у библиотекаря менее напряжённо»: *less stressful than*.",
      "wrong": [
       {
        "a": [
         "A librarian's job is less stressful as a doctor's.",
         "A librarian's job is less stressful as a doctor's job."
        ],
        "why": "После less — *than*, а не as."
       },
       {
        "a": [
         "A librarian's job is the least stressful than a doctor's.",
         "A librarian's job is least stressful than a doctor's."
        ],
        "why": "*the least* — «наименее из всех». Здесь две работы: *less*."
       }
      ],
      "other": "less + слово + than."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Перед сравнительной степенью можно поставить «намного» или «чуть-чуть». very и too — только с обычной формой.",
   "items": [
    {
     "q": "Четыре слова можно поставить перед сравнительной степенью: ___ bigger. Одно — нельзя. Найди его.",
     "cards": [
      {
       "t": "much",
       "why": "Подходит: *much* bigger — намного больше."
      },
      {
       "t": "a lot",
       "why": "Подходит: *a lot* bigger — намного больше."
      },
      {
       "t": "far",
       "why": "Подходит: *far* bigger — намного больше."
      },
      {
       "t": "slightly",
       "why": "Подходит: *slightly* bigger — чуть больше."
      },
      {
       "t": "very",
       "why": "Лишнее: *very* ставят только с обычной формой (very big). very bigger — ошибка.",
       "ok": true
      }
     ],
     "why": "much, a lot, far, slightly — перед сравнительной степенью. very — только перед обычной формой.",
     "retry": {
      "q": "Четыре слова можно поставить перед сравнительной степенью: ___ older. Одно — нельзя. Найди его.",
      "cards": [
       {
        "t": "a bit",
        "why": "Подходит: *a bit* older — чуть старше."
       },
       {
        "t": "much",
        "why": "Подходит: *much* older — намного старше."
       },
       {
        "t": "far",
        "why": "Подходит: *far* older — намного старше."
       },
       {
        "t": "a lot",
        "why": "Подходит: *a lot* older — намного старше."
       },
       {
        "t": "too",
        "why": "Лишнее: *too* — «слишком», ставят с обычной формой (too old). too older — ошибка.",
        "ok": true
       }
      ],
      "why": "a bit, much, far, a lot — перед сравнительной степенью. too — только перед обычной формой."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь: между as … as — обычная форма; перед сравнительной — не very; после less — than.",
   "items": [
    {
     "s": "My phone is as cheaper as yours.",
     "bad": 4,
     "fix": [
      "cheap"
     ],
     "why": "Между as … as — обычная форма: as *cheap* as.",
     "wrong": [
      {
       "a": [
        "cheapest",
        "more cheap"
       ],
       "why": "Между as … as ставят слово в обычной форме: *cheap*."
      }
     ],
     "pick": {
      "3": "*as* стоит правильно: as … as. Ошибка — в слове между ними.",
      "6": "yours — верно."
     },
     "retry": {
      "s": "Our school isn't as older as yours.",
      "bad": 4,
      "fix": [
       "old"
      ],
      "why": "Между as … as — обычная форма: as *old* as.",
      "wrong": [
       {
        "a": [
         "oldest",
         "elder"
        ],
        "why": "Между as … as ставят слово в обычной форме: *old*."
       }
      ],
      "pick": {
       "3": "*as* стоит правильно: as … as. Ошибка — в слове между ними.",
       "2": "isn't — верно: not as … as."
      }
     }
    },
    {
     "s": "This year's exams were very harder than last year's.",
     "bad": 4,
     "fix": [
      "much",
      "far",
      "a lot",
      "slightly",
      "a bit",
      "a little"
     ],
     "why": "Перед сравнительной степенью — *much / far / a lot* (или a bit / slightly), но не very.",
     "wrong": [
      {
       "a": [
        "more",
        "so",
        "too"
       ],
       "why": "Перед сравнительной степенью — *much / far / a lot* или *a bit / slightly*."
      }
     ],
     "pick": {
      "5": "harder — верно, сравнительная степень с than.",
      "6": "*than* стоит правильно."
     },
     "retry": {
      "s": "The new canteen is very better than the old one.",
      "bad": 4,
      "fix": [
       "much",
       "far",
       "a lot",
       "slightly",
       "a bit",
       "a little"
      ],
      "why": "Перед сравнительной степенью — *much / far / a lot* (или a bit / slightly), но не very.",
      "wrong": [
       {
        "a": [
         "more",
         "so",
         "too"
        ],
        "why": "Перед сравнительной степенью — *much / far / a lot* или *a bit / slightly*."
       }
      ],
      "pick": {
       "5": "better — верно, сравнительная степень с than.",
       "6": "*than* стоит правильно."
      }
     }
    },
    {
     "s": "Biology is less difficult as Chemistry.",
     "bad": 4,
     "fix": [
      "than"
     ],
     "why": "После less — *than*.",
     "wrong": [
      {
       "a": [
        "then",
        "that"
       ],
       "why": "«Чем» в сравнении — *than*."
      }
     ],
     "pick": {
      "2": "*less* — «менее», стоит правильно. Ошибка дальше.",
      "3": "difficult — верно."
     },
     "retry": {
      "s": "Living in a village is less exciting as living in a city.",
      "bad": 7,
      "fix": [
       "than"
      ],
      "why": "После less — *than*.",
      "wrong": [
       {
        "a": [
         "then",
         "that"
        ],
        "why": "«Чем» в сравнении — *than*."
       }
      ],
      "pick": {
       "5": "*less* — «менее», стоит правильно. Ошибка дальше.",
       "6": "exciting — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Без ошибок?",
   "hint": "as … as — обычная форма и as с двух сторон. less — с than. very со сравнительной не ставят.",
   "items": [
    {
     "q": "Ребята сравнивают школы и предметы. Правильно ли составлено каждое предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "as clever as; the least … in; much / far, а не very; not as … as.",
     "rows": [
      {
       "s": "My sister is as clever as me.",
       "ok": true,
       "why": "as + обычная форма + as — верно.",
       "brief": "as clever as — верно."
      },
      {
       "s": "This laptop is the least expensive in the shop.",
       "ok": true,
       "why": "the least + in (место) — верно.",
       "brief": "the least … in — верно."
      },
      {
       "s": "The test was very easier than I thought.",
       "ok": false,
       "why": "very со сравнительной не ставят: *much / far / a lot* easier.",
       "brief": "Нужно much easier."
      },
      {
       "s": "Tom isn't as fast than his brother.",
       "ok": false,
       "why": "not as … *as*: Tom isn't as fast *as* his brother.",
       "brief": "Нужно as, а не than."
      },
      {
       "s": "Your essay is a bit longer than mine.",
       "ok": true,
       "why": "a bit + сравнительная — «чуть длиннее», верно.",
       "brief": "a bit longer — верно."
      }
     ],
     "retry": {
      "q": "Ещё несколько сравнений. Правильно ли составлено каждое предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "not so … as; the least … of; far + сравнительная; as … as — обычная форма; less … than.",
      "rows": [
       {
        "s": "Physics isn't so hard as Chemistry.",
        "ok": true,
        "why": "not so … as = not as … as — верно.",
        "brief": "not so … as — верно."
       },
       {
        "s": "Art is the least popular subject of all.",
        "ok": true,
        "why": "the least + of (из группы) — верно.",
        "brief": "the least … of — верно."
       },
       {
        "s": "Our new teacher is far nicer than the old one.",
        "ok": true,
        "why": "far + сравнительная — «намного приятнее», верно.",
        "brief": "far nicer — верно."
       },
       {
        "s": "My bag is as heavier as yours.",
        "ok": false,
        "why": "Между as … as — обычная форма: as *heavy* as.",
        "brief": "Нужно as heavy as."
       },
       {
        "s": "This job is less boring as my last one.",
        "ok": false,
        "why": "После less — *than*: less boring *than* my last one.",
        "brief": "Нужно than."
       }
      ]
     }
    }
   ]
  }
 ]
};
