/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-comparatives-adverbs",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Comparatives & Superlatives",
 "title": "Adverb comparatives: faster, more carefully, better",
 "video": "10+/10+/Adverb comparatives  + landmarks/17.07 Adverb comparatives  + landmarks.mp4",
 "memo": {
  "rule": "Наречия отвечают на вопрос *как?*: fast, carefully, well. Как их сравнивать, зависит от вида наречия: короткое без -ly, на -ly или особое.",
  "table": {
   "head": [
    "Наречие",
    "Сравнение с одним",
    "Лучше всех"
   ],
   "rows": [
    [
     "fast, hard, late,\nhigh, long, near",
     "fast{b:er}, hard{b:er}\nбыстрее, усерднее",
     "the fast{o:est}\nбыстрее всех"
    ],
    [
     "early",
     "earl{b:ier}\nраньше",
     "the earl{o:iest}\nраньше всех"
    ],
    [
     "на -ly:\nslowly, carefully",
     "{b:more} carefully\nаккуратнее",
     "the {o:most} carefully\nаккуратнее всех"
    ],
    [
     "well\nхорошо",
     "{p:better}\nлучше",
     "the {p:best}\nлучше всех"
    ],
    [
     "badly\nплохо",
     "{p:worse}\nхуже",
     "the {p:worst}\nхуже всех"
    ]
   ]
  },
  "tables": [
   {
    "title": "Какой? или как?",
    "head": [
     "",
     "Вопрос",
     "Пример"
    ],
    "rows": [
     [
      "прилагательное",
      "*какой?*",
      "Kate is a {b:faster} runner.\nКейт — более быстрая бегунья."
     ],
     [
      "наречие",
      "*как?*",
      "Kate runs {b:faster}.\nКейт бегает быстрее."
     ],
     [
      "прилагательное",
      "*какой?*",
      "Tom is a {b:more careful} driver.\nТом — более аккуратный водитель."
     ],
     [
      "наречие",
      "*как?*",
      "Tom drives {b:more carefully}.\nТом водит аккуратнее."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She runs more fast than me.",
    "good": "She runs faster than me.",
    "why": "fast — без -ly: *faster*, а не more fast."
   },
   {
    "bad": "Please speak more clear.",
    "good": "Please speak more clearly.",
    "why": "*Как* говорить? — нужно наречие: *more clearly*."
   },
   {
    "bad": "He did the test more well than last time.",
    "good": "He did the test better than last time.",
    "why": "well — особое: *better*, без more."
   }
  ],
  "remember": "Наречие на {b:-ly} → *more / most* (more slowly). Без -ly (fast, hard, early) → {b:-er / -est}. {p:well} → better → best, {p:badly} → worse → worst.",
  "note": "hardly — не «усердно», а «едва», lately — «в последнее время»: это другие слова. Перед превосходной степенью наречия the можно не ставить: Who works (the) hardest?",
  "examples": [
   {
    "en": "Our teacher speaks more slowly than the TV presenter.",
    "ru": "Наш учитель говорит медленнее, чем телеведущий."
   },
   {
    "en": "Kate works the hardest in our class.",
    "ru": "Кейт трудится усерднее всех в нашем классе."
   },
   {
    "en": "I did better in the test than last time.",
    "ru": "Я написал тест лучше, чем в прошлый раз."
   },
   {
    "en": "Tom arrived later than everyone else.",
    "ru": "Том пришёл позже всех остальных."
   }
  ]
 },
 "exercises": [
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши наречие в нужной форме (иногда нужно два слова).",
   "hint": "Короткое наречие без -ly — -er / -est (early → earlier). Наречие на -ly — more / most. well и badly — особые.",
   "items": [
    {
     "q": "Lucy types ___ (fast) than anyone else in the office.",
     "answers": [
      "faster"
     ],
     "why": "fast — без -ly, есть *than*: *faster*.",
     "wrong": [
      {
       "a": [
        "more fast"
       ],
       "why": "fast — короткое наречие без -ly: добавляем -er — *faster*."
      },
      {
       "a": [
        "fastest",
        "the fastest"
       ],
       "why": "Есть *than* — сравнение с одним: *faster*, а не fastest."
      }
     ],
     "other": "Нужна сравнительная степень от fast.",
     "retry": {
      "q": "My brother gets up ___ (early) than me on school days.",
      "answers": [
       "earlier"
      ],
      "why": "early — без суффикса -ly, есть *than*: y → i + -er — *earlier*.",
      "wrong": [
       {
        "a": [
         "more early",
         "earlyer"
        ],
        "why": "early сравнивается как короткое слово: y → i + -er — *earlier*."
       },
       {
        "a": [
         "earliest",
         "the earliest"
        ],
        "why": "Есть *than* — сравнение с одним: *earlier*."
       }
      ],
      "other": "Нужна сравнительная степень от early."
     }
    },
    {
     "q": "Could you speak ___ (slowly), please? I can't understand you.",
     "answers": [
      "more slowly"
     ],
     "why": "slowly — на -ly: *more slowly*.",
     "wrong": [
      {
       "a": [
        "slowlier",
        "slowlyer"
       ],
       "why": "К наречиям на -ly -er не добавляют: *more slowly*."
      },
      {
       "a": [
        "slower"
       ],
       "why": "В разговоре так иногда говорят, но по правилу наречие на -ly сравнивается с more: *more slowly*."
      },
      {
       "a": [
        "most slowly",
        "the most slowly"
       ],
       "why": "Здесь «помедленнее» (чем сейчас), а не «медленнее всех»: *more slowly*."
      }
     ],
     "other": "Наречие на -ly + more.",
     "retry": {
      "q": "Please write ___ (carefully) in the exam — your handwriting is hard to read.",
      "answers": [
       "more carefully"
      ],
      "why": "carefully — на -ly: *more carefully*.",
      "wrong": [
       {
        "a": [
         "carefullier",
         "carefuller",
         "more careful"
        ],
        "why": "carefully — наречие на -ly: *more carefully*."
       },
       {
        "a": [
         "most carefully",
         "the most carefully"
        ],
        "why": "Здесь «аккуратнее, чем сейчас», а не «аккуратнее всех»: *more carefully*."
       }
      ],
      "other": "Наречие на -ly + more."
     }
    },
    {
     "q": "Who did the ___ (well) in the Maths exam?",
     "answers": [
      "best"
     ],
     "why": "Есть *the* — «лучше всех»: well → *best*.",
     "wrong": [
      {
       "a": [
        "better"
       ],
       "why": "*better* — «лучше, чем…». С the — «лучше всех»: *best*."
      },
      {
       "a": [
        "weller",
        "wellest",
        "most well",
        "goodest"
       ],
       "why": "well — особое наречие: better — *best*."
      }
     ],
     "other": "Нужна превосходная степень от well.",
     "retry": {
      "q": "Of all the candidates, Jim did the ___ (badly) in the interview.",
      "answers": [
       "worst"
      ],
      "why": "Есть *the* и «из всех» — «хуже всех»: badly → *worst*.",
      "wrong": [
       {
        "a": [
         "worse"
        ],
        "why": "*worse* — «хуже, чем…». С the — «хуже всех»: *worst*."
       },
       {
        "a": [
         "badliest",
         "most badly",
         "baddest"
        ],
        "why": "badly — особое наречие: worse — *worst*."
       }
      ],
      "other": "Нужна превосходная степень от badly."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Наречия на -ly сравниваются с more / most. Короткие без -ly получают -er / -est.",
   "items": [
    {
     "q": "Четыре наречия сравниваются с more / most. Одно — с -er / -est. Найди его.",
     "cards": [
      {
       "t": "carefully",
       "why": "Подходит: на -ly — *more carefully*."
      },
      {
       "t": "slowly",
       "why": "Подходит: на -ly — *more slowly*."
      },
      {
       "t": "quietly",
       "why": "Подходит: на -ly — *more quietly*."
      },
      {
       "t": "clearly",
       "why": "Подходит: на -ly — *more clearly*."
      },
      {
       "t": "hard",
       "why": "Лишнее: hard — короткое, без -ly: *harder, the hardest*.",
       "ok": true
      }
     ],
     "why": "Наречия на -ly — more / most. hard — как прилагательное: harder, hardest.",
     "retry": {
      "q": "Четыре наречия сравниваются с more / most. Одно — с -er / -est. Найди его.",
      "cards": [
       {
        "t": "easily",
        "why": "Подходит: на -ly — *more easily*."
       },
       {
        "t": "seriously",
        "why": "Подходит: на -ly — *more seriously*."
       },
       {
        "t": "politely",
        "why": "Подходит: на -ly — *more politely*."
       },
       {
        "t": "quickly",
        "why": "Подходит: на -ly — *more quickly*."
       },
       {
        "t": "late",
        "why": "Лишнее: late — короткое, без -ly: *later, the latest*.",
        "ok": true
       }
      ],
      "why": "Наречия на -ly — more / most. late — как прилагательное: later, latest."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Спроси себя: какое это наречие — короткое, на -ly или особое (well, badly)? И с кем сравниваем — с одним (than) или со всеми (the)?",
   "items": [
    {
     "q": "Ben always finishes his homework ___ than his friends.",
     "opts": [
      {
       "t": "faster",
       "ok": true,
       "why": "fast — короткое наречие, есть *than*: *faster*."
      },
      {
       "t": "more fast",
       "why": "fast — без -ly, more не нужен: *faster*."
      },
      {
       "t": "fastest",
       "why": "Есть *than* — сравнение с одним: *faster*."
      }
     ],
     "retry": {
      "q": "Our new teacher explains grammar ___ than the old one.",
      "opts": [
       {
        "t": "more clearly",
        "ok": true,
        "why": "*Как* объясняет? — наречие clearly, на -ly: *more clearly*."
       },
       {
        "t": "clearlier",
        "why": "К наречиям на -ly -er не добавляют: *more clearly*."
       },
       {
        "t": "more clear",
        "why": "clear — прилагательное (какой?). А здесь *как?* — нужно наречие: *more clearly*."
       }
      ]
     }
    },
    {
     "q": "Jenny speaks English ___ of all the students in her group.",
     "opts": [
      {
       "t": "the best",
       "ok": true,
       "why": "«Лучше всех» — well → *the best*."
      },
      {
       "t": "the most well",
       "why": "well — особое наречие, most не ставят: *the best*."
      },
      {
       "t": "better",
       "why": "*better* — «лучше, чем…». Здесь «лучше всех в группе»: *the best*."
      }
     ],
     "retry": {
      "q": "Of all the players, Sam played ___ in the final.",
      "opts": [
       {
        "t": "the worst",
        "ok": true,
        "why": "«Хуже всех» — badly → *the worst*."
       },
       {
        "t": "the most badly",
        "why": "badly — особое наречие: *the worst*."
       },
       {
        "t": "worse",
        "why": "*worse* — «хуже, чем…». Здесь «хуже всех игроков»: *the worst*."
       }
      ]
     }
    },
    {
     "q": "You should work ___ if you want to pass your exams.",
     "opts": [
      {
       "t": "harder",
       "ok": true,
       "why": "hard — короткое наречие: *harder* (усерднее)."
      },
      {
       "t": "more hard",
       "why": "hard — без -ly, more не нужен: *harder*."
      },
      {
       "t": "more hardly",
       "why": "*hardly* — другое слово, «едва». «Усерднее» — *harder*."
      }
     ],
     "retry": {
      "q": "The bus came ___ than usual, so I was late for school.",
      "opts": [
       {
        "t": "later",
        "ok": true,
        "why": "late — короткое наречие: *later* (позже)."
       },
       {
        "t": "more late",
        "why": "late — без -ly, more не нужен: *later*."
       },
       {
        "t": "more lately",
        "why": "*lately* — другое слово, «в последнее время». «Позже» — *later*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди наречия в сравнении",
   "hint": "Наречие отвечает на вопрос *как?* (работает как? говорит как?). Сравнение прилагательного (офис какой?) не отмечай.",
   "items": [
    {
     "task": "Нажми на все формы сравнения *наречий*. Если форма из двух слов (more carefully) — отметь оба; *the* не отмечай.",
     "text": "Our new office is bigger than the old one, and everybody works harder now. Mike arrives earlier than the others, and Anna types the fastest of all. Mr Price speaks more slowly than our old boss, and the team does its job better than before.",
     "ok": [
      12,
      16,
      24,
      30,
      31,
      42
     ],
     "notes": {
      "4": "bigger — сравнение прилагательного: офис *какой*? Наречия отвечают на вопрос *как?*",
      "12": "работают *как?* — harder.",
      "16": "приходит *когда / как?* — earlier.",
      "24": "печатает *как?* — the fastest.",
      "30": "more slowly — форма из двух слов, отмечаем оба.",
      "31": "more slowly — наречие на -ly с more.",
      "42": "делает работу *как?* — better (от well)."
     },
     "why": "Наречия в сравнении: harder, earlier, the fastest, more slowly, better. bigger — прилагательное.",
     "retry": {
      "task": "Нажми на все формы сравнения *наречий*. Если форма из двух слов (more carefully) — отметь оба; *the* не отмечай.",
      "text": "Tim's new bike is lighter than his old one, so he rides faster now. He trains harder than his friends and gets up the earliest in his family. In the last race he did better than last year, but his friend Max rode more carefully on the wet road.",
      "ok": [
       12,
       16,
       24,
       34,
       43,
       44
      ],
      "notes": {
       "4": "lighter — сравнение прилагательного: велосипед *какой*? Наречия отвечают на вопрос *как?*",
       "12": "ездит *как?* — faster.",
       "16": "тренируется *как?* — harder.",
       "24": "встаёт *когда?* — the earliest.",
       "34": "выступил *как?* — better (от well).",
       "43": "more carefully — форма из двух слов, отмечаем оба.",
       "44": "more carefully — наречие на -ly с more."
      },
      "why": "Наречия в сравнении: faster, harder, the earliest, better, more carefully. lighter — прилагательное."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Какой? → как?",
   "say": "Перепиши предложение с глаголом: вместо «он лучший пловец» — «он плавает лучше».",
   "hint": "Прилагательное → наречие: good → well → *better*, careful → carefully → *more carefully*, fast → *faster*.",
   "items": [
    {
     "src": "Max is a better swimmer than me.",
     "task": "Начни так: Max swims …",
     "answers": [
      "Max swims better than me.",
      "Max swims better than I do.",
      "Max swims better than I."
     ],
     "why": "Плавает *как?* — well → *better*.",
     "wrong": [
      {
       "a": [
        "Max swims gooder than me.",
        "Max swims more well than me.",
        "Max swims weller than me."
       ],
       "why": "well — особое наречие: *better*."
      },
      {
       "a": [
        "Max swims best than me.",
        "Max swims the best than me."
       ],
       "why": "С than нужна сравнительная: *better*."
      }
     ],
     "other": "Нужна сравнительная степень наречия well + than.",
     "retry": {
      "src": "Lily is a faster runner than her sister.",
      "task": "Начни так: Lily runs …",
      "answers": [
       "Lily runs faster than her sister.",
       "Lily runs faster than her sister does."
      ],
      "why": "Бегает *как?* — fast → *faster*.",
      "wrong": [
       {
        "a": [
         "Lily runs more fast than her sister.",
         "Lily runs more fastly than her sister."
        ],
        "why": "fast — короткое наречие (fastly не бывает): *faster*."
       },
       {
        "a": [
         "Lily runs fastest than her sister.",
         "Lily runs the fastest than her sister."
        ],
        "why": "С than нужна сравнительная: *faster*."
       }
      ],
      "other": "Нужна сравнительная степень наречия fast + than."
     }
    },
    {
     "src": "Mark is a more careful driver than his dad.",
     "task": "Начни так: Mark drives …",
     "answers": [
      "Mark drives more carefully than his dad.",
      "Mark drives more carefully than his dad does."
     ],
     "why": "Водит *как?* — наречие на -ly: *more carefully*.",
     "wrong": [
      {
       "a": [
        "Mark drives more careful than his dad."
       ],
       "why": "careful — прилагательное (какой?). Водит *как?* — *more carefully*."
      },
      {
       "a": [
        "Mark drives carefullier than his dad.",
        "Mark drives carefuller than his dad."
       ],
       "why": "К наречиям на -ly -er не добавляют: *more carefully*."
      }
     ],
     "other": "Наречие на -ly + more + than.",
     "retry": {
      "src": "Ann is a more polite speaker than Tom.",
      "task": "Начни так: Ann speaks …",
      "answers": [
       "Ann speaks more politely than Tom.",
       "Ann speaks more politely than Tom does."
      ],
      "why": "Говорит *как?* — наречие на -ly: *more politely*.",
      "wrong": [
       {
        "a": [
         "Ann speaks more polite than Tom."
        ],
        "why": "polite — прилагательное (какой?). Говорит *как?* — *more politely*."
       },
       {
        "a": [
         "Ann speaks politelier than Tom.",
         "Ann speaks politer than Tom."
        ],
        "why": "К наречиям на -ly -er не добавляют: *more politely*."
       }
      ],
      "other": "Наречие на -ly + more + than."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первая работа",
   "hint": "fast, hard, early → -er / -est; наречия на -ly → more; well → better → the best.",
   "items": [
    {
     "names": [
      "Dad",
      "Jess"
     ],
     "scene": "Джесс неделю подрабатывает в кафе. Папа расспрашивает, как дела.",
     "lines": [
      {
       "who": 0,
       "t": "How was your first week at the café, Jess?"
      },
      {
       "who": 1,
       "t": "Great! I'm learning everything ___ than I expected.",
       "opts": [
        {
         "t": "faster",
         "ok": true,
         "why": "fast — короткое наречие, есть *than*: *faster*."
        },
        {
         "t": "more fast",
         "why": "fast — без -ly: *faster*, а не more fast."
        },
        {
         "t": "fastest",
         "why": "Есть *than* — сравнение с одним: *faster*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is your boss happy with you?"
      },
      {
       "who": 1,
       "t": "Yes! She says I work ___ than the other new waiter.",
       "opts": [
        {
         "t": "harder",
         "ok": true,
         "why": "«Усерднее» — hard → *harder*."
        },
        {
         "t": "more hardly",
         "why": "*hardly* — «едва», другое слово. «Усерднее» — *harder*."
        },
        {
         "t": "hardest",
         "why": "Сравнение с одним официантом (than): *harder*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And how does he talk to the customers?"
      },
      {
       "who": 1,
       "t": "Well, he talks to them ___ than me — some of them complain!",
       "opts": [
        {
         "t": "more rudely",
         "ok": true,
         "why": "Говорит *как?* — наречие rudely, на -ly: *more rudely*."
        },
        {
         "t": "ruder",
         "why": "rude — прилагательное (какой?). Говорит *как?* — наречие на -ly: *more rudely*."
        },
        {
         "t": "rudelier",
         "why": "К наречиям на -ly -er не добавляют: *more rudely*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh dear. And who gets to work ___ — you or him?",
       "opts": [
        {
         "t": "earlier",
         "ok": true,
         "why": "Сравниваем двоих: early → *earlier*."
        },
        {
         "t": "more early",
         "why": "early сравнивается как короткое слово: *earlier*."
        },
        {
         "t": "most early",
         "why": "early сравнивается как короткое слово, и сравниваем двоих: *earlier*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Me, of course! But the cook, Mr Brown, cooks the ___ in town.",
       "opts": [
        {
         "t": "best",
         "ok": true,
         "why": "«Лучше всех в городе» — well → *the best*."
        },
        {
         "t": "most well",
         "why": "well — особое наречие: *the best*."
        },
        {
         "t": "better",
         "why": "*better* — «лучше, чем…». Здесь «лучше всех»: *the best*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then I'll come for lunch on Saturday!"
      }
     ],
     "why": "fast → faster, hard → harder, early → earlier, rudely → more rudely, well → the best.",
     "retry": {
      "names": [
       "Coach",
       "Jake"
      ],
      "scene": "Тренер разговаривает с Джейком после школьного забега и футбольной тренировки.",
      "lines": [
       {
        "who": 0,
        "t": "Well done today, Jake. You ran ___ than last week.",
        "opts": [
         {
          "t": "faster",
          "ok": true,
          "why": "fast — короткое наречие, есть *than*: *faster*."
         },
         {
          "t": "more fast",
          "why": "fast — без -ly: *faster*."
         },
         {
          "t": "fastest",
          "why": "Есть *than* — сравнение с прошлой неделей: *faster*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! I've been training ___ than before.",
        "opts": [
         {
          "t": "harder",
          "ok": true,
          "why": "«Усерднее» — hard → *harder*."
         },
         {
          "t": "more hardly",
          "why": "*hardly* — «едва», другое слово. «Усерднее» — *harder*."
         },
         {
          "t": "hardest",
          "why": "Есть *than* — сравнение с одним: *harder*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I can see that. But try to breathe ___ — don't rush.",
        "opts": [
         {
          "t": "more slowly",
          "ok": true,
          "why": "slowly — на -ly: *more slowly*."
         },
         {
          "t": "slowlier",
          "why": "К наречиям на -ly -er не добавляют: *more slowly*."
         },
         {
          "t": "most slowly",
          "why": "Здесь «помедленнее», а не «медленнее всех»: *more slowly*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Who played the ___ in our team today?",
        "opts": [
         {
          "t": "best",
          "ok": true,
          "why": "«Лучше всех в команде» — well → *the best*."
         },
         {
          "t": "most well",
          "why": "well — особое наречие: *the best*."
         },
         {
          "t": "better",
          "why": "*better* — «лучше, чем…». Здесь «лучше всех»: *the best*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Tom. But you played ___ than him in the first half!",
        "opts": [
         {
          "t": "better",
          "ok": true,
          "why": "Сравнение с Томом (than): well → *better*."
         },
         {
          "t": "best",
          "why": "Есть *than* — сравнение с одним: *better*."
         },
         {
          "t": "more well",
          "why": "well — особое наречие: *better*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! See you on Friday, Coach."
       }
      ],
      "why": "fast → faster, hard → harder, slowly → more slowly, well → better → the best."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может быть из двух слов.",
   "hint": "Проверь наречие в сравнении: на -ly — more / most; fast, hard, early, late — -er / -est; well — better, badly — worse.",
   "items": [
    {
     "s": "Mia sings gooder than her sister.",
     "bad": 2,
     "fix": [
      "better"
     ],
     "why": "Поёт *как?* — well → *better*.",
     "wrong": [
      {
       "a": [
        "weller",
        "more well",
        "more good"
       ],
       "why": "well — особое наречие: *better*."
      }
     ],
     "pick": {
      "3": "*than* стоит правильно — после сравнения с одним.",
      "1": "sings — верно, ошибка в слове после него."
     },
     "retry": {
      "s": "Our team played badder than last year.",
      "bad": 3,
      "fix": [
       "worse"
      ],
      "why": "Играли *как?* — badly → *worse*.",
      "wrong": [
       {
        "a": [
         "more badly",
         "badlier"
        ],
        "why": "badly — особое наречие: *worse*."
       }
      ],
      "pick": {
       "4": "*than* стоит правильно — после сравнения с одним."
      }
     }
    },
    {
     "s": "You should check your answers carefullier next time.",
     "bad": 5,
     "fix": [
      "more carefully"
     ],
     "why": "carefully — на -ly: *more carefully*.",
     "wrong": [
      {
       "a": [
        "carefuller",
        "more careful"
       ],
       "why": "Проверять *как?* — наречие на -ly с more: *more carefully*."
      }
     ],
     "pick": {
      "2": "check — верно, ошибка в наречии.",
      "6": "next time — верно."
     },
     "retry": {
      "s": "You should take your exams seriouslier this year.",
      "bad": 5,
      "fix": [
       "more seriously"
      ],
      "why": "seriously — на -ly: *more seriously*.",
      "wrong": [
       {
        "a": [
         "more serious",
         "seriouser"
        ],
        "why": "Относиться *как?* — наречие на -ly с more: *more seriously*."
       }
      ],
      "pick": {
       "2": "take — верно, ошибка в наречии."
      }
     }
    },
    {
     "s": "Kate gets up earlyer than her brother.",
     "bad": 3,
     "fix": [
      "earlier"
     ],
     "why": "early → y меняем на i + -er: *earlier*.",
     "wrong": [
      {
       "a": [
        "more early"
       ],
       "why": "early сравнивается как короткое слово: *earlier*."
      }
     ],
     "pick": {
      "4": "*than* стоит правильно.",
      "1": "gets up — верно."
     },
     "retry": {
      "s": "Sam came home lately than everyone else.",
      "bad": 3,
      "fix": [
       "later"
      ],
      "why": "«Позже» — late → *later*. lately — «в последнее время», другое слово.",
      "wrong": [
       {
        "a": [
         "more late",
         "more lately"
        ],
        "why": "late — короткое наречие: *later*."
       }
      ],
      "pick": {
       "4": "*than* стоит правильно.",
       "2": "home — верно."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как сравнивать?",
   "say": "Разложи наречия: как образуется их сравнение?",
   "hint": "Наречия без -ly — -er / -est (early → earlier). На -ly — more / most. well, badly, far — особые формы.",
   "items": [
    {
     "cols": [
      "-er / -est",
      "more / most",
      "Особая форма"
     ],
     "why": "Короткие без -ly — -er / -est; на -ly — more / most; well → better, badly → worse, far → further.",
     "cards": [
      {
       "t": "hard",
       "c": 0,
       "why": "hard → *harder* → the hardest."
      },
      {
       "t": "carefully",
       "c": 1,
       "why": "на -ly: *more carefully*."
      },
      {
       "t": "well",
       "c": 2,
       "why": "well → *better* → the best."
      },
      {
       "t": "early",
       "c": 0,
       "why": "early → *earlier* → the earliest (y → i)."
      },
      {
       "t": "slowly",
       "c": 1,
       "why": "на -ly: *more slowly*."
      },
      {
       "t": "badly",
       "c": 2,
       "why": "badly → *worse* → the worst."
      },
      {
       "t": "fast",
       "c": 0,
       "why": "fast → *faster* → the fastest."
      },
      {
       "t": "quietly",
       "c": 1,
       "why": "на -ly: *more quietly*."
      }
     ],
     "retry": {
      "cols": [
       "-er / -est",
       "more / most",
       "Особая форма"
      ],
      "why": "Короткие без -ly — -er / -est; на -ly — more / most; well → better, badly → worse, far → further.",
      "cards": [
       {
        "t": "late",
        "c": 0,
        "why": "late → *later* → the latest."
       },
       {
        "t": "clearly",
        "c": 1,
        "why": "на -ly: *more clearly*."
       },
       {
        "t": "far",
        "c": 2,
        "why": "far → *further / farther* → the furthest."
       },
       {
        "t": "high",
        "c": 0,
        "why": "high → *higher* → the highest."
       },
       {
        "t": "seriously",
        "c": 1,
        "why": "на -ly: *more seriously*."
       },
       {
        "t": "badly",
        "c": 2,
        "why": "badly → *worse* → the worst."
       },
       {
        "t": "long",
        "c": 0,
        "why": "long → *longer* → the longest."
       },
       {
        "t": "politely",
        "c": 1,
        "why": "на -ly: *more politely*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Без ошибок?",
   "hint": "Проверь: на -ly — more; короткие — -er; well → better, badly → worse; hardly и lately — другие слова.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "fast → faster; clearly → more clearly; well → better → the best; early → the earliest.",
     "rows": [
      {
       "s": "Sara swims faster than her brother.",
       "ok": true,
       "why": "fast → faster + than — верно.",
       "brief": "faster than — верно."
      },
      {
       "s": "Could you speak more clear, please?",
       "ok": false,
       "why": "Говорить *как?* — наречие: *more clearly*.",
       "brief": "Нужно more clearly."
      },
      {
       "s": "Of all my friends, Ben draws the best.",
       "ok": true,
       "why": "well → the best — «лучше всех», верно.",
       "brief": "the best — верно."
      },
      {
       "s": "He did the test more well than last time.",
       "ok": false,
       "why": "well — особое: *better* than last time.",
       "brief": "Нужно better."
      },
      {
       "s": "My sister always gets up the earliest in our family.",
       "ok": true,
       "why": "early → the earliest — верно.",
       "brief": "the earliest — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "long → longer; hard → harder (не hardly); badly → worse → the worst; carefully → more carefully.",
      "rows": [
       {
        "s": "I can run longer than my dad.",
        "ok": true,
        "why": "long → longer + than — верно.",
        "brief": "longer than — верно."
       },
       {
        "s": "Paul works more hardly than his brother.",
        "ok": false,
        "why": "hardly — «едва». «Усерднее» — *harder*.",
        "brief": "Нужно harder."
       },
       {
        "s": "Ann did worse in the exam than she expected.",
        "ok": true,
        "why": "badly → worse — верно.",
        "brief": "worse — верно."
       },
       {
        "s": "Please drive more carefully near the school.",
        "ok": true,
        "why": "на -ly → more carefully — верно.",
        "brief": "more carefully — верно."
       },
       {
        "s": "Mike plays tennis the most badly in our class.",
        "ok": false,
        "why": "badly — особое: *the worst*.",
        "brief": "Нужно the worst."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Первая часть говорит, какой человек, вторая — как он это делает.",
   "hint": "good → well → better; bad → badly → worse; careful → carefully → more carefully; fast → faster; early → earlier.",
   "items": [
    {
     "pairs": [
      {
       "l": "Lily is a fast runner — she runs",
       "r": "faster than anyone in our class.",
       "why": "fast → *faster*."
      },
      {
       "l": "Tom is a careful writer — he writes",
       "r": "more carefully than his friends.",
       "why": "careful → carefully → *more carefully*."
      },
      {
       "l": "Kate is a good singer — she sings",
       "r": "better than her sister.",
       "why": "good → well → *better*."
      },
      {
       "l": "Max is a bad cook — he cooks",
       "r": "worse than his little brother.",
       "why": "bad → badly → *worse*."
      },
      {
       "l": "Ann is an early riser — she gets up",
       "r": "earlier than the rest of the family.",
       "why": "early → *earlier*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Jake is a hard worker — he works",
        "r": "harder than the others.",
        "why": "hard → *harder*."
       },
       {
        "l": "Emma is a quiet speaker — she speaks",
        "r": "more quietly than her classmates.",
        "why": "quiet → quietly → *more quietly*."
       },
       {
        "l": "Sam is a good dancer — he dances",
        "r": "better than me.",
        "why": "good → well → *better*."
       },
       {
        "l": "Dan is a bad driver — he drives",
        "r": "worse than his dad.",
        "why": "bad → badly → *worse*."
       },
       {
        "l": "Zoe is a slow eater — she eats",
        "r": "more slowly than everyone at the table.",
        "why": "slow → slowly → *more slowly*."
       }
      ]
     }
    }
   ]
  }
 ]
};
