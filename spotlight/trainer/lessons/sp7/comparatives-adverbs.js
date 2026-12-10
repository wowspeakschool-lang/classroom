/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-comparatives-adverbs",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: наречия — earlier, more slowly, better",
 "video": "10+/10+/Adverb comparatives  + landmarks/17.07 Adverb comparatives  + landmarks.mp4",
 "memo": {
  "rule": "Сравниваем, *как* кто-то что-то делает: быстрее, лучше, медленнее всех? Наречия сравниваются почти как прилагательные: {o:-er / -est}, {o:more / most} или особым словом.",
  "table": {
   "head": [
    "Как?",
    "Сравнение\n(than — чем)",
    "Лучше всех\n(the)"
   ],
   "rows": [
    [
     "{b:fast}\nбыстро",
     "fast{o:er}\nбыстрее",
     "the fast{o:est}\nбыстрее всех"
    ],
    [
     "{b:early}\nрано",
     "earl{o:ier}\nраньше",
     "the earl{o:iest}\nраньше всех"
    ],
    [
     "{b:slowly}\nмедленно",
     "{o:more} slowly\nмедленнее",
     "the {o:most} slowly\nмедленнее всех"
    ],
    [
     "{b:well}\nхорошо",
     "{p:better}\nлучше",
     "the {p:best}\nлучше всех"
    ],
    [
     "{b:badly}\nплохо",
     "{p:worse}\nхуже",
     "the {p:worst}\nхуже всех"
    ]
   ]
  },
  "tables": [
   {
    "title": "Какой способ выбрать?",
    "head": [
     "",
     "Наречия",
     "Как сравнивать"
    ],
    "rows": [
     [
      "без -ly\n+ early",
      "{b:hard, fast, late, early, high, low, long, near, deep, straight, right, wrong}",
      "{o:-er / -est}\nharder, the latest"
     ],
     [
      "на -ly",
      "{b:slowly, carefully, clearly, quietly, beautifully, loudly}",
      "{o:more / most}\nmore carefully"
     ],
     [
      "особые",
      "{p:well, badly}",
      "{p:better / best}\n{p:worse / worst}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She sings more well than me.",
    "good": "She sings better than me.",
    "why": "*well* — особое слово: better, the best."
   },
   {
    "bad": "He drives more fast than his dad.",
    "good": "He drives faster than his dad.",
    "why": "*fast* без -ly — сравниваем через -er."
   },
   {
    "bad": "Please speak slowlier.",
    "good": "Please speak more slowly.",
    "why": "Наречие на -ly — через *more*."
   }
  ],
  "remember": "На {o:-ly} → *more / most* (только *early* → earlier). Без -ly → *-er / -est*. {p:well} → better, best; {p:badly} → worse, worst.",
  "note": "Не путай *good* и *well*: a good singer (какой?), sings well (как?). Но сравниваются они одинаково: better, the best. Так же bad и badly: worse, the worst. После сравнения — *than* (чем), перед «лучше всех» — *the*.",
  "examples": [
   {
    "en": "Kate sings better than her sister.",
    "ru": "Кейт поёт лучше, чем её сестра."
   },
   {
    "en": "Our band practised harder than the other bands.",
    "ru": "Наша группа репетировала усерднее, чем другие группы."
   },
   {
    "en": "Could you speak more slowly, please?",
    "ru": "Не могли бы вы говорить медленнее?"
   },
   {
    "en": "Of all the actors, Mike learnt his lines the fastest.",
    "ru": "Из всех актёров Майк выучил свои слова быстрее всех."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как сравнивать это наречие?",
   "say": "Разложи наречия по столбикам: как из них сделать «быстрее / быстрее всех».",
   "hint": "Смотри на конец слова: есть -ly — скорее всего more / most. Нет -ly — -er / -est. И два особых слова.",
   "items": [
    {
     "cols": [
      "*-er / -est*",
      "*more / most*",
      "особая форма"
     ],
     "why": "Без -ly — *-er / -est*; на -ly — *more / most* (кроме early); well и badly — особые: better / best, worse / worst.",
     "cards": [
      {
       "t": "hard",
       "c": 0,
       "why": "Без -ly: hard → *harder*, the *hardest*."
      },
      {
       "t": "early",
       "c": 0,
       "why": "Хоть и кончается на -ly, это исключение: early → *earlier*, the *earliest*."
      },
      {
       "t": "late",
       "c": 0,
       "why": "Без -ly: late → *later*, the *latest*."
      },
      {
       "t": "high",
       "c": 0,
       "why": "Без -ly: high → *higher*, the *highest*."
      },
      {
       "t": "carefully",
       "c": 1,
       "why": "На -ly: *more* carefully, the *most* carefully."
      },
      {
       "t": "clearly",
       "c": 1,
       "why": "На -ly: *more* clearly, the *most* clearly."
      },
      {
       "t": "slowly",
       "c": 1,
       "why": "На -ly: *more* slowly, the *most* slowly."
      },
      {
       "t": "well",
       "c": 2,
       "why": "Особое слово: well → *better*, the *best*."
      },
      {
       "t": "badly",
       "c": 2,
       "why": "Особое слово: badly → *worse*, the *worst*."
      }
     ],
     "retry": {
      "cols": [
       "*-er / -est*",
       "*more / most*",
       "особая форма"
      ],
      "why": "Без -ly — *-er / -est*; на -ly — *more / most*; well и badly — особые: better / best, worse / worst.",
      "cards": [
       {
        "t": "fast",
        "c": 0,
        "why": "Без -ly: fast → *faster*, the *fastest*."
       },
       {
        "t": "long",
        "c": 0,
        "why": "Без -ly: long → *longer*, the *longest*."
       },
       {
        "t": "near",
        "c": 0,
        "why": "Без -ly: near → *nearer*, the *nearest*."
       },
       {
        "t": "quietly",
        "c": 1,
        "why": "На -ly: *more* quietly, the *most* quietly."
       },
       {
        "t": "beautifully",
        "c": 1,
        "why": "На -ly: *more* beautifully, the *most* beautifully."
       },
       {
        "t": "easily",
        "c": 1,
        "why": "На -ly: *more* easily, the *most* easily."
       },
       {
        "t": "badly",
        "c": 2,
        "why": "Особое слово: badly → *worse*, the *worst*."
       },
       {
        "t": "well",
        "c": 2,
        "why": "Особое слово: well → *better*, the *best*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Есть *than* — нужна форма «-ее» (сравнение). Есть *of all* или «из всех» — нужна форма с *the* (лучше всех).",
   "items": [
    {
     "q": "In the talent show, Lucy danced ___ than everyone else.",
     "opts": [
      {
       "t": "better",
       "ok": true,
       "why": "well → *better*. После него — than."
      },
      {
       "t": "more well",
       "why": "С well слово more не ставят: well — особое, сравнение — *better*."
      },
      {
       "t": "more good",
       "why": "*good* — прилагательное (a good dancer). И сравнение у него тоже особое — *better*, без more."
      }
     ],
     "retry": {
      "q": "Jenny acted ___ than her sister in the school play.",
      "opts": [
       {
        "t": "better",
        "ok": true,
        "why": "well → *better*. После него — than."
       },
       {
        "t": "more well",
        "why": "С well слово more не ставят: well — особое, сравнение — *better*."
       },
       {
        "t": "more better",
        "why": "*better* уже значит «лучше». Добавлять more нельзя."
       }
      ]
     }
    },
    {
     "q": "Could you speak ___, please? I can't understand you.",
     "opts": [
      {
       "t": "more slowly",
       "ok": true,
       "why": "slowly кончается на -ly → *more slowly*."
      },
      {
       "t": "slowlier",
       "why": "К наречиям на -ly окончание -er не добавляют. Нужно *more slowly*."
      },
      {
       "t": "most slowly",
       "why": "*most* — «медленнее всех». Здесь просто «медленнее» — *more slowly*."
      }
     ],
     "retry": {
      "q": "The actor spoke his lines ___ than in his last film.",
      "opts": [
       {
        "t": "more clearly",
        "ok": true,
        "why": "clearly кончается на -ly → *more clearly*. После него — than."
       },
       {
        "t": "clearlier",
        "why": "К наречиям на -ly окончание -er не добавляют. Нужно *more clearly*."
       },
       {
        "t": "most clearly",
        "why": "*most* — «чётче всех». А здесь сравнение с прошлым фильмом и than — *more clearly*."
       }
      ]
     }
    },
    {
     "q": "Our band practised ___ of all the bands before the concert.",
     "opts": [
      {
       "t": "the hardest",
       "ok": true,
       "why": "«Усерднее всех» (of all) — *the hardest*: hard без -ly, поэтому -est."
      },
      {
       "t": "the most hard",
       "why": "hard — без -ly, с most его не сравнивают: *the hardest*."
      },
      {
       "t": "harder",
       "why": "*harder* — «усерднее» (чем кто-то). А of all — «из всех», нужно *the hardest*."
      }
     ],
     "retry": {
      "q": "Of all the actors, Jake arrived at the studio ___.",
      "opts": [
       {
        "t": "the earliest",
        "ok": true,
        "why": "«Раньше всех» — *the earliest*: early сравнивается через -ier / -iest."
       },
       {
        "t": "the most early",
        "why": "early — исключение: хоть и кончается на -ly, сравнивается как короткое слово: *the earliest*."
       },
       {
        "t": "earlier",
        "why": "*earlier* — «раньше» (чем кто-то). А «из всех актёров» — *the earliest*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После концерта",
   "hint": "well → better → the best; badly → worse → the worst. Без -ly — -er, с -ly — more.",
   "items": [
    {
     "names": [
      "Dan",
      "Lucy"
     ],
     "scene": "Вчера в школе был концерт. Дэн спрашивает Люси, как выступила её группа.",
     "lines": [
      {
       "who": 0,
       "t": "Did you enjoy the school concert last night?"
      },
      {
       "who": 1,
       "t": "Not really. Our band played ___ than last year. We made lots of mistakes.",
       "opts": [
        {
         "t": "worse",
         "ok": true,
         "why": "badly → *worse*: «хуже, чем в прошлом году»."
        },
        {
         "t": "badlier",
         "why": "Такой формы нет. badly — особое слово: *worse*."
        },
        {
         "t": "worst",
         "why": "*worst* — «хуже всех», с the. А здесь сравнение с прошлым годом и than — *worse*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? I thought your singer sang ___ of all the singers!",
       "opts": [
        {
         "t": "the best",
         "ok": true,
         "why": "«Лучше всех» (of all) — *the best*."
        },
        {
         "t": "the better",
         "why": "*better* — «лучше» (чем кто-то). «Лучше всех» — *the best*."
        },
        {
         "t": "the most well",
         "why": "С well слово most не ставят. well → better → *the best*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! She practised ___ than all of us.",
       "opts": [
        {
         "t": "harder",
         "ok": true,
         "why": "hard без -ly → *harder*. После него — than."
        },
        {
         "t": "more hard",
         "why": "hard без -ly — сравниваем через -er: *harder*."
        },
        {
         "t": "more harder",
         "why": "В *harder* уже есть «-ее». more лишнее."
        }
       ]
      },
      {
       "who": 0,
       "t": "Next year, start practising ___. You've got lots of time!",
       "opts": [
        {
         "t": "earlier",
         "ok": true,
         "why": "early → *earlier*: «начни раньше»."
        },
        {
         "t": "more early",
         "why": "early — исключение: сравнивается через -ier: *earlier*."
        },
        {
         "t": "earliest",
         "why": "*earliest* — «раньше всех». Здесь просто «раньше» — *earlier*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea! We'll start in September."
      }
     ],
     "why": "well → better → the best; badly → worse → the worst; hard → harder; early → earlier.",
     "retry": {
      "names": [
       "Ella",
       "Max"
      ],
      "scene": "Макс ходил на прослушивание в школьный спектакль. Элла спрашивает, как всё прошло.",
      "lines": [
       {
        "who": 0,
        "t": "How was your audition for the school play?"
       },
       {
        "who": 1,
        "t": "Great! I read my lines ___ than the other boys.",
        "opts": [
         {
          "t": "more clearly",
          "ok": true,
          "why": "clearly кончается на -ly → *more clearly*."
         },
         {
          "t": "clearlier",
          "why": "К наречиям на -ly окончание -er не добавляют: *more clearly*."
         },
         {
          "t": "the most clearly",
          "why": "*the most clearly* — «чётче всех». А здесь сравнение с другими и than — *more clearly*."
         }
        ]
       },
       {
        "who": 0,
        "t": "So did you get the main part?"
       },
       {
        "who": 1,
        "t": "No, Tom did. He acted ___ than me.",
        "opts": [
         {
          "t": "better",
          "ok": true,
          "why": "well → *better*: «сыграл лучше, чем я»."
         },
         {
          "t": "more well",
          "why": "С well слово more не ставят: *better*."
         },
         {
          "t": "best",
          "why": "*best* — «лучше всех», с the. Здесь сравнение двоих и than — *better*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Never mind! Next time you can practise ___.",
        "opts": [
         {
          "t": "harder",
          "ok": true,
          "why": "hard → *harder*: «репетировать усерднее»."
         },
         {
          "t": "hardly",
          "why": "*hardly* — это «едва, почти не». «Усерднее» — *harder*."
         },
         {
          "t": "more hard",
          "why": "hard без -ly — сравниваем через -er: *harder*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. And I'll learn my lines ___. I was the slowest of all!",
        "opts": [
         {
          "t": "faster",
          "ok": true,
          "why": "fast без -ly → *faster*."
         },
         {
          "t": "more fast",
          "why": "fast без -ly — сравниваем через -er: *faster*."
         },
         {
          "t": "fastlier",
          "why": "Слова fastly нет: fast — и прилагательное, и наречие. Сравнение — *faster*."
         }
        ]
       }
      ],
      "why": "clearly → more clearly; well → better; hard → harder; fast → faster."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму наречия",
   "say": "Поставь наречие в скобках в нужную форму. Иногда это два слова (more …) или слово с the.",
   "hint": "than → «-ее»: -er или more. «Из всех» → the -est или the most. well и badly — особые.",
   "items": [
    {
     "q": "Sarah plays the violin ___ (beautifully) than anyone in our class.",
     "answers": [
      "more beautifully"
     ],
     "why": "beautifully на -ly → *more beautifully*.",
     "wrong": [
      {
       "a": [
        "beautifullier",
        "beautifuller"
       ],
       "why": "К наречиям на -ly окончание -er не добавляют: *more beautifully*."
      },
      {
       "a": [
        "most beautifully",
        "the most beautifully"
       ],
       "why": "*most* — «красивее всех». Здесь есть than — нужно *more beautifully*."
      },
      {
       "a": [
        "beautifully"
       ],
       "why": "Есть than — значит, нужна форма сравнения: *more beautifully*."
      }
     ],
     "other": "beautifully кончается на -ly — сравниваем через more.",
     "retry": {
      "q": "Can you explain it ___ (clearly), please? I don't understand.",
      "answers": [
       "more clearly"
      ],
      "why": "clearly на -ly → *more clearly*: «объясни понятнее».",
      "wrong": [
       {
        "a": [
         "clearlier",
         "clearer"
        ],
        "why": "clearly — на -ly, сравниваем через more: *more clearly*."
       },
       {
        "a": [
         "most clearly",
         "the most clearly"
        ],
        "why": "*most* — «понятнее всех». Здесь просто «понятнее» — *more clearly*."
       }
      ],
      "other": "clearly кончается на -ly — сравниваем через more."
     }
    },
    {
     "q": "Who can jump ___ (high) — you or your brother?",
     "answers": [
      "higher"
     ],
     "why": "high без -ly → *higher*. Сравниваем двоих — «выше».",
     "wrong": [
      {
       "a": [
        "more high"
       ],
       "why": "high без -ly — сравниваем через -er: *higher*."
      },
      {
       "a": [
        "highest",
        "the highest"
       ],
       "why": "*the highest* — «выше всех». А сравниваем двоих — *higher*."
      }
     ],
     "other": "high — короткое слово без -ly. Двоих сравниваем через -er.",
     "retry": {
      "q": "My dad works ___ (hard) than anyone I know.",
      "answers": [
       "harder"
      ],
      "why": "hard без -ly → *harder*. После него — than.",
      "wrong": [
       {
        "a": [
         "more hard"
        ],
        "why": "hard без -ly — сравниваем через -er: *harder*."
       },
       {
        "a": [
         "hardly"
        ],
        "why": "*hardly* — «почти не». А нужно «усерднее» — *harder*."
       },
       {
        "a": [
         "hardest",
         "the hardest"
        ],
        "why": "Есть than — нужна форма «-ее»: *harder*."
       }
      ],
      "other": "hard — короткое слово без -ly. С than нужно -er."
     }
    },
    {
     "q": "Our team played ___ (badly) of all the teams in the competition.",
     "answers": [
      "the worst",
      "worst"
     ],
     "why": "«Хуже всех» (of all) — *the worst*.",
     "wrong": [
      {
       "a": [
        "the most badly",
        "most badly"
       ],
       "why": "badly — особое слово: badly → worse → *the worst*."
      },
      {
       "a": [
        "worse",
        "the worse"
       ],
       "why": "*worse* — «хуже» (чем кто-то). «Хуже всех» — *the worst*."
      },
      {
       "a": [
        "the baddest",
        "baddest",
        "badliest"
       ],
       "why": "Такой формы нет. badly → worse → *the worst*."
      }
     ],
     "other": "badly — особое слово, «хуже всех» — особая форма с the.",
     "retry": {
      "q": "Of all the singers, Mia sang ___ (well).",
      "answers": [
       "the best",
       "best"
      ],
      "why": "«Лучше всех» (of all) — *the best*.",
      "wrong": [
       {
        "a": [
         "the most well",
         "most well"
        ],
        "why": "С well слово most не ставят: well → better → *the best*."
       },
       {
        "a": [
         "better",
         "the better"
        ],
        "why": "*better* — «лучше» (чем кто-то). «Лучше всех» — *the best*."
       },
       {
        "a": [
         "the wellest",
         "wellest"
        ],
        "why": "Такой формы нет. well → better → *the best*."
       }
      ],
      "other": "well — особое слово, «лучше всех» — особая форма с the."
     }
    },
    {
     "q": "The bus came ___ (late) than usual, so we missed the start of the film.",
     "answers": [
      "later"
     ],
     "why": "late → *later*: «позже, чем обычно».",
     "wrong": [
      {
       "a": [
        "more late"
       ],
       "why": "late без -ly — сравниваем через -er: *later*."
      },
      {
       "a": [
        "lately"
       ],
       "why": "*lately* — «в последнее время». А нужно «позже» — *later*."
      },
      {
       "a": [
        "latest",
        "the latest"
       ],
       "why": "Есть than — нужна форма «-ее»: *later*."
      }
     ],
     "other": "late — короткое слово без -ly. С than нужно -er.",
     "retry": {
      "q": "I got up ___ (early) than my sister this morning.",
      "answers": [
       "earlier"
      ],
      "why": "early → *earlier*: y меняется на i и + -er.",
      "wrong": [
       {
        "a": [
         "more early"
        ],
        "why": "early — исключение: хоть и на -ly, сравнивается через -er: *earlier*."
       },
       {
        "a": [
         "earlyer"
        ],
        "why": "y после согласной меняется на i: *earlier*."
       },
       {
        "a": [
         "earliest",
         "the earliest"
        ],
        "why": "Есть than — нужна форма «-ее»: *earlier*."
       }
      ],
      "other": "early — исключение: сравнивается как короткое слово, y → i."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди сравнение наречий",
   "hint": "Сравнение действия стоит после глагола и отвечает на вопрос «как?»: danced better, arrived later. Слово после *was* описывает предмет — это прилагательное.",
   "items": [
    {
     "task": "Нажми на все слова, которые сравнивают, *как* герои что-то делают. Если форма из двух слов (more …), нажми оба; the отмечать не нужно.",
     "text": "This year's talent show was bigger than last year's. Mia sang more beautifully than before, and Leo danced better than everyone. The twins arrived later than the others. The drummer played well, but the judges liked Mia best of all.",
     "ok": [
      11,
      12,
      18,
      24,
      37
     ],
     "notes": {
      "5": "*bigger* — прилагательное: описывает шоу (каким оно было?), а не действие.",
      "31": "*well* — «хорошо», просто наречие без сравнения."
     },
     "why": "Сравнения наречий: *more beautifully*, *better*, *later*, *best*. Они говорят, *как* герои пели, танцевали, пришли.",
     "retry": {
      "task": "Нажми на все слова, которые сравнивают, *как* герои что-то делают. Если форма из двух слов (more …), нажми оба; the отмечать не нужно.",
      "text": "The new film was longer than the old one. In it, the hero ran faster than a car and jumped higher than a house! His friend spoke more quietly than him. But the villain acted the worst of all the actors.",
      "ok": [
       14,
       20,
       27,
       28,
       36
      ],
      "notes": {
       "4": "*longer* — прилагательное: описывает фильм (каким он был?), а не действие."
      },
      "why": "Сравнения наречий: *faster*, *higher*, *more quietly*, *worst*. Они говорят, *как* герои бегали, прыгали, говорили, играли."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильную форму (может быть и два слова).",
   "hint": "Проверь форму сравнения: на -ly — more; без -ly — -er; well → better, badly → worse. Есть than — нужна форма «-ее».",
   "items": [
    {
     "s": "Kevin sings gooder than his brother.",
     "bad": 2,
     "fix": [
      "better"
     ],
     "why": "well → *better*. Формы gooder нет.",
     "wrong": [
      {
       "a": [
        "more well",
        "more good"
       ],
       "why": "С well и good слово more не ставят: *better*."
      }
     ],
     "pick": {
      "1": "*sings* — верно: Kevin поёт."
     },
     "retry": {
      "s": "Anna dances best than me.",
      "bad": 2,
      "fix": [
       "better"
      ],
      "why": "Есть than — сравниваем двоих: *better*.",
      "wrong": [
       {
        "a": [
         "more well"
        ],
        "why": "С well слово more не ставят: *better*."
       }
      ],
      "pick": {
       "4": "*me* — верно: than me — «чем я»."
      }
     }
    },
    {
     "s": "Please talk quietlier in the cinema.",
     "bad": 2,
     "fix": [
      "more quietly"
     ],
     "why": "quietly на -ly → *more quietly*.",
     "wrong": [
      {
       "a": [
        "most quietly",
        "the most quietly"
       ],
       "why": "*most* — «тише всех». Здесь просто «тише» — *more quietly*."
      }
     ],
     "other": "quietly кончается на -ly — сравниваем через more.",
     "retry": {
      "s": "The guide spoke slowlier so the tourists could understand him.",
      "bad": 3,
      "fix": [
       "more slowly"
      ],
      "why": "slowly на -ly → *more slowly*.",
      "wrong": [
       {
        "a": [
         "most slowly",
         "the most slowly"
        ],
        "why": "*most* — «медленнее всех». Здесь просто «медленнее» — *more slowly*."
       }
      ],
      "other": "slowly кончается на -ly — сравниваем через more."
     }
    },
    {
     "s": "Our team played worst than last year.",
     "bad": 3,
     "fix": [
      "worse"
     ],
     "why": "Есть than — «хуже, чем»: *worse*. worst — «хуже всех».",
     "wrong": [
      {
       "a": [
        "badlier",
        "more bad",
        "more badly"
       ],
       "why": "badly — особое слово: *worse*."
      }
     ],
     "pick": {
      "2": "*played* — верно: Past Simple."
     },
     "retry": {
      "s": "Jack did worser in the test than Sam.",
      "bad": 2,
      "fix": [
       "worse"
      ],
      "why": "worse уже значит «хуже». Формы worser нет.",
      "wrong": [
       {
        "a": [
         "more bad",
         "more badly"
        ],
        "why": "badly — особое слово: *worse*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Правильно ли составлено предложение?",
   "hint": "Проверь: на -ly — more; без -ly и early — -er; well → better, badly → worse. В одной форме не бывает и more, и -er.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "She runs faster than her brother.",
       "ok": true,
       "why": "fast без -ly → *faster*. Всё верно.",
       "brief": "fast → faster."
      },
      {
       "s": "He drives more carefully than his dad.",
       "ok": true,
       "why": "carefully на -ly → *more carefully*. Всё верно.",
       "brief": "На -ly — more."
      },
      {
       "s": "Dan sings more better than me.",
       "ok": false,
       "why": "*better* уже значит «лучше», more лишнее: Dan sings *better* than me.",
       "brief": "more лишнее: better."
      },
      {
       "s": "Who works the hardest in your family?",
       "ok": true,
       "why": "«Усерднее всех» — *the hardest*. Всё верно.",
       "brief": "hard → the hardest."
      },
      {
       "s": "Ann gets up more early than me.",
       "ok": false,
       "why": "early — исключение: *earlier*. Ann gets up *earlier* than me.",
       "brief": "early → earlier."
      }
     ],
     "why": "На -ly — more / most (кроме early). Без -ly — -er / -est. well → better, badly → worse. more и -er вместе не ставят.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Our new teacher speaks more clearly than the old one.",
        "ok": true,
        "why": "clearly на -ly → *more clearly*. Всё верно.",
        "brief": "На -ly — more."
       },
       {
        "s": "The cat jumped higher than the dog.",
        "ok": true,
        "why": "high без -ly → *higher*. Всё верно.",
        "brief": "high → higher."
       },
       {
        "s": "Ben plays chess the most well in our class.",
        "ok": false,
        "why": "well — особое слово: Ben plays chess *the best* in our class.",
        "brief": "well → the best."
       },
       {
        "s": "My mum sings worse than my dad.",
        "ok": true,
        "why": "badly → *worse*. Всё верно.",
        "brief": "badly → worse."
       },
       {
        "s": "Please drive slowlier!",
        "ok": false,
        "why": "slowly на -ly — через more: Please drive *more slowly*!",
        "brief": "slowly → more slowly."
       }
      ],
      "why": "На -ly — more / most (кроме early). Без -ly — -er / -est. well → better, best; badly → worse, worst."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни героев",
   "say": "Прочитай два (или три) предложения и скажи то же самое одним предложением со сравнением.",
   "hint": "Двоих сравниваем через -er / more … than. «Лучше всех» — the -est / the most, well → the best, badly → the worst.",
   "items": [
    {
     "src": "Kim speaks English clearly. Her brother doesn't speak it so clearly.",
     "task": "Начни так: Kim speaks English …",
     "answers": [
      "Kim speaks English more clearly than her brother.",
      "Kim speaks English more clearly than her brother does."
     ],
     "why": "clearly на -ly → *more clearly than*.",
     "wrong": [
      {
       "a": [
        "Kim speaks English clearlier than her brother.",
        "Kim speaks English clearer than her brother."
       ],
       "why": "clearly — на -ly, сравниваем через more: *more clearly*."
      },
      {
       "a": [
        "Kim speaks English more clearly then her brother."
       ],
       "why": "«Чем» — *than*, через a. then — «потом»."
      }
     ],
     "other": "Нужно: Kim speaks English + more clearly + than + her brother.",
     "retry": {
      "src": "Mike explains things patiently. His sister doesn't explain things so patiently.",
      "task": "Начни так: Mike explains things …",
      "answers": [
       "Mike explains things more patiently than his sister.",
       "Mike explains things more patiently than his sister does."
      ],
      "why": "patiently на -ly → *more patiently than*.",
      "wrong": [
       {
        "a": [
         "Mike explains things patienter than his sister.",
         "Mike explains things patientlier than his sister."
        ],
        "why": "patiently — на -ly, сравниваем через more: *more patiently*."
       }
      ],
      "other": "Нужно: Mike explains things + more patiently + than + his sister."
     }
    },
    {
     "src": "Ben runs fast. Sam runs very, very fast.",
     "task": "Сравни Сэма и Бена. Начни так: Sam runs …",
     "answers": [
      "Sam runs faster than Ben.",
      "Sam runs faster than Ben does."
     ],
     "why": "fast без -ly → *faster than*.",
     "wrong": [
      {
       "a": [
        "Sam runs more fast than Ben."
       ],
       "why": "fast без -ly — сравниваем через -er: *faster*."
      },
      {
       "a": [
        "Sam runs fastest than Ben.",
        "Sam runs the fastest than Ben."
       ],
       "why": "Сравниваем двоих, есть than — *faster*."
      }
     ],
     "other": "Нужно: Sam runs + faster + than + Ben.",
     "retry": {
      "src": "Our bus left at 8 o'clock. Their bus left at 7 o'clock.",
      "task": "Сравни автобусы. Начни так: Their bus left …",
      "answers": [
       "Their bus left earlier than ours.",
       "Their bus left earlier than our bus.",
       "Their bus left earlier than ours did."
      ],
      "why": "early → *earlier than*: их автобус уехал раньше.",
      "wrong": [
       {
        "a": [
         "Their bus left more early than ours.",
         "Their bus left more early than our bus."
        ],
        "why": "early — исключение: *earlier*."
       },
       {
        "a": [
         "Their bus left later than ours.",
         "Their bus left later than our bus."
        ],
        "why": "7 часов раньше, чем 8: их автобус уехал *earlier*."
       }
      ],
      "other": "Нужно: Their bus left + earlier + than + ours."
     }
    },
    {
     "src": "Ann sings well. Liz sings better. Kate sings better than both of them.",
     "task": "Скажи, что Кейт поёт лучше всех. Начни так: Kate sings … of all.",
     "answers": [
      "Kate sings the best of all.",
      "Kate sings best of all."
     ],
     "why": "«Лучше всех» — *the best*.",
     "wrong": [
      {
       "a": [
        "Kate sings the most well of all.",
        "Kate sings most well of all."
       ],
       "why": "С well слово most не ставят: *the best*."
      },
      {
       "a": [
        "Kate sings better of all.",
        "Kate sings the better of all."
       ],
       "why": "*better* — «лучше» (чем кто-то). «Лучше всех» — *the best*."
      }
     ],
     "other": "Нужно: Kate sings + the best + of all.",
     "retry": {
      "src": "Tom drew badly. Max drew worse. Jake drew worse than both of them.",
      "task": "Скажи, что Джейк нарисовал хуже всех. Начни так: Jake drew … of all.",
      "answers": [
       "Jake drew the worst of all.",
       "Jake drew worst of all."
      ],
      "why": "«Хуже всех» — *the worst*.",
      "wrong": [
       {
        "a": [
         "Jake drew the most badly of all.",
         "Jake drew most badly of all."
        ],
        "why": "badly — особое слово: *the worst*."
       },
       {
        "a": [
         "Jake drew worse of all.",
         "Jake drew the worse of all."
        ],
        "why": "*worse* — «хуже» (чем кто-то). «Хуже всех» — *the worst*."
       }
      ],
      "other": "Нужно: Jake drew + the worst + of all."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "«Лучше всех» — the best; «медленнее» — more slowly. Вопрос с who: Who + глагол + …",
   "items": [
    {
     "ru": "Кто сыграл лучше всех в фильме?",
     "words": [
      "who",
      "acted",
      "the",
      "best",
      "in",
      "the",
      "film?"
     ],
     "extra": [
      "better"
     ],
     "answer": "Who acted the best in the film?",
     "why": "«Лучше всех» — *the best*. Who здесь — «кто», поэтому сразу глагол: Who acted…",
     "extraWhy": {
      "better": "*better* — «лучше» (чем кто-то). «Лучше всех» — *the best*."
     },
     "other": "Начни с Who, потом глагол acted и «лучше всех».",
     "retry": {
      "ru": "Кто в твоей семье встаёт раньше всех?",
      "words": [
       "who",
       "gets",
       "up",
       "the",
       "earliest",
       "in",
       "your",
       "family?"
      ],
      "extra": [
       "most"
      ],
      "answer": "Who gets up the earliest in your family?",
      "why": "«Раньше всех» — *the earliest*.",
      "extraWhy": {
       "most": "early сравнивается через -iest: *the earliest*, most не нужно."
      },
      "other": "Начни с Who gets up, потом «раньше всех»."
     }
    },
    {
     "ru": "Говори, пожалуйста, медленнее.",
     "words": [
      "please",
      "speak",
      "more",
      "slowly."
     ],
     "extra": [
      "slowlier"
     ],
     "answer": "Please speak more slowly.",
     "why": "slowly на -ly → *more slowly*.",
     "extraWhy": {
      "slowlier": "Такой формы нет: slowly на -ly → *more slowly*."
     },
     "other": "Начни с Please speak…",
     "alt": [
      "Speak more slowly please."
     ],
     "retry": {
      "ru": "Он рисует хуже меня.",
      "words": [
       "he",
       "draws",
       "worse",
       "than",
       "me."
      ],
      "extra": [
       "badlier"
      ],
      "answer": "He draws worse than me.",
      "why": "badly → *worse*; «чем я» — than me.",
      "extraWhy": {
       "badlier": "Такой формы нет: badly → *worse*."
      },
      "other": "Начни с He draws, потом «хуже, чем я»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь каждую форму: на -ly — more; без -ly и early — -er / -est; well → better, best; badly → worse, worst.",
   "items": [
    {
     "q": "Четыре формы составлены правильно, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "faster",
       "why": "Подходит: fast → faster."
      },
      {
       "t": "more slowly",
       "why": "Подходит: slowly на -ly → more slowly."
      },
      {
       "t": "better",
       "why": "Подходит: well → better."
      },
      {
       "t": "more early",
       "ok": true,
       "why": "Ошибка: early — исключение, правильно *earlier*."
      },
      {
       "t": "the worst",
       "why": "Подходит: badly → worse → the worst."
      }
     ],
     "why": "early хоть и кончается на -ly, сравнивается через -ier: *earlier*, *the earliest*.",
     "retry": {
      "q": "Четыре формы составлены правильно, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "harder",
        "why": "Подходит: hard → harder."
       },
       {
        "t": "more carefully",
        "why": "Подходит: carefully на -ly → more carefully."
       },
       {
        "t": "worse",
        "why": "Подходит: badly → worse."
       },
       {
        "t": "the most well",
        "ok": true,
        "why": "Ошибка: well — особое слово, правильно *the best*."
       },
       {
        "t": "later",
        "why": "Подходит: late → later."
       }
      ],
      "why": "well — особое слово: well → better → *the best*. С more / most его не сравнивают."
     }
    }
   ]
  }
 ]
};
