/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-comparatives-adverbs",
 "grade": 9,
 "group": "10+",
 "module": "Module 5 · Art & Literature",
 "topic": "Comparatives & Superlatives",
 "title": "faster, more beautifully, better: сравниваем наречия",
 "video": "10+/10+/Adverb comparatives  + landmarks/17.07 Adverb comparatives  + landmarks.mp4",
 "memo": {
  "rule": "Наречия (отвечают на «как?»: fast, slowly, well) тоже сравнивают. Наречия без -ly (hard, fast, early, late) получают -er / -est, наречия на -ly — more / most, а *well* и *badly* — особые.",
  "table": {
   "head": [
    "",
    "Двоих\n(… than)",
    "Из всех\n(the …)"
   ],
   "rows": [
    [
     "без -ly:\nhard, fast, early, late, high, long",
     "hard{o:er}\nусерднее",
     "{b:the} hard{o:est}\nусерднее всех"
    ],
    [
     "на -ly:\nslowly, carefully",
     "{o:more} slowly\nмедленнее",
     "{b:the} {o:most} slowly\nмедленнее всех"
    ],
    [
     "{p:well}\nхорошо",
     "{p:better}\nлучше",
     "{b:the} {p:best}\nлучше всех"
    ],
    [
     "{p:badly}\nплохо",
     "{p:worse}\nхуже",
     "{b:the} {p:worst}\nхуже всех"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "more fast",
    "good": "faster",
    "why": "fast — без -ly: -er."
   },
   {
    "bad": "slowlier",
    "good": "more slowly",
    "why": "Наречие на -ly — more."
   },
   {
    "bad": "She sings more well.",
    "good": "She sings better.",
    "why": "well → better → the best."
   }
  ],
  "remember": "Без -ly (hard, fast, early, late) — *-er / -est*; на -ly — *more / most*; well → better → the best, badly → worse → the worst.",
  "note": "*early* кончается на -ly, но это не «слово + ly»: earlier, the earliest (y → i). *hardly* — совсем другое слово: «едва, почти не».",
  "examples": [
   {
    "en": "Leo practises harder than his brother.",
    "ru": "Лео занимается усерднее, чем его брат."
   },
   {
    "en": "Please speak more slowly.",
    "ru": "Пожалуйста, говорите медленнее."
   },
   {
    "en": "Our class performed better than last year.",
    "ru": "Наш класс выступил лучше, чем в прошлом году."
   },
   {
    "en": "Who arrived the earliest?",
    "ru": "Кто пришёл раньше всех?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как сравнить?",
   "say": "Разложи наречия: как они образуют степени сравнения?",
   "hint": "Наречия без -ly — *-er / -est*; на -ly — *more / most*; well и badly — особые формы.",
   "items": [
    {
     "cols": [
      "-er / -est",
      "more / most",
      "особые"
     ],
     "cards": [
      {
       "t": "hard",
       "c": 0,
       "why": "*hard* — без -ly: harder, the hardest."
      },
      {
       "t": "slowly",
       "c": 1,
       "why": "*slowly* — на -ly: more slowly, the most slowly."
      },
      {
       "t": "well",
       "c": 2,
       "why": "*well* — особое: better, the best."
      },
      {
       "t": "fast",
       "c": 0,
       "why": "*fast* — без -ly: faster, the fastest."
      },
      {
       "t": "carefully",
       "c": 1,
       "why": "*carefully* — на -ly: more carefully, the most carefully."
      },
      {
       "t": "badly",
       "c": 2,
       "why": "*badly* — особое: worse, the worst."
      }
     ],
     "why": "Без -ly — -er / -est; на -ly — more / most; well → better, badly → worse.",
     "retry": {
      "cols": [
       "-er / -est",
       "more / most",
       "особые"
      ],
      "cards": [
       {
        "t": "early",
        "c": 0,
        "why": "*early* — не «слово + ly»: earlier, the earliest."
       },
       {
        "t": "beautifully",
        "c": 1,
        "why": "*beautifully* — на -ly: more beautifully, the most beautifully."
       },
       {
        "t": "badly",
        "c": 2,
        "why": "*badly* — особое: worse, the worst."
       },
       {
        "t": "high",
        "c": 0,
        "why": "*high* — без -ly: higher, the highest."
       },
       {
        "t": "clearly",
        "c": 1,
        "why": "*clearly* — на -ly: more clearly, the most clearly."
       },
       {
        "t": "well",
        "c": 2,
        "why": "*well* — особое: better, the best."
       }
      ],
      "why": "Без -ly — -er / -est; на -ly — more / most; well → better, badly → worse."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "hard, fast, early, late — *-er*; на -ly — *more*; well → better → the best; badly → worse → the worst.",
   "items": [
    {
     "q": "Sam runs ___ than anyone in our class.",
     "opts": [
      {
       "t": "faster",
       "ok": true,
       "why": "*fast* — наречие без -ly: faster than."
      },
      {
       "t": "more fast",
       "why": "fast — без -ly, у него -er: *faster*."
      },
      {
       "t": "fastly",
       "why": "Слова fastly нет: наречие — просто fast. «Быстрее» — *faster*."
      }
     ],
     "retry": {
      "q": "My dad works ___ than me.",
      "opts": [
       {
        "t": "harder",
        "ok": true,
        "why": "*hard* — наречие без -ly: harder than."
       },
       {
        "t": "more hard",
        "why": "hard — без -ly, у него -er: *harder*."
       },
       {
        "t": "hardly",
        "why": "*hardly* — «едва, почти не», это другое слово. «Усерднее» — *harder*."
       }
      ]
     }
    },
    {
     "q": "Can you play the piece a bit ___, please? It's too fast.",
     "opts": [
      {
       "t": "more slowly",
       "ok": true,
       "why": "*slowly* — на -ly: more slowly."
      },
      {
       "t": "slowlier",
       "why": "Наречие на -ly — *more slowly*, -er к нему не добавляют."
      },
      {
       "t": "the most slowly",
       "why": "Сравниваем с тем, как играли сейчас, — сравнительная степень: *more slowly*."
      }
     ],
     "retry": {
      "q": "Please write ___ — I can't read your handwriting.",
      "opts": [
       {
        "t": "more clearly",
        "ok": true,
        "why": "*clearly* — на -ly: more clearly."
       },
       {
        "t": "clearlier",
        "why": "Наречие на -ly — *more clearly*, -er к нему не добавляют."
       },
       {
        "t": "the most clearly",
        "why": "Сравниваем с тем, как пишут сейчас, — сравнительная степень: *more clearly*."
       }
      ]
     }
    },
    {
     "q": "Of all the actors, Emma played her part ___.",
     "opts": [
      {
       "t": "the best",
       "ok": true,
       "why": "Лучше всех — *the best*: well → better → the best."
      },
      {
       "t": "the most well",
       "why": "well — особое слово: *the best*."
      },
      {
       "t": "the better",
       "why": "«Из всех актёров» — превосходная степень: *the best*."
      }
     ],
     "retry": {
      "q": "Our team played ___ of all the teams in the festival — we came last.",
      "opts": [
       {
        "t": "the worst",
        "ok": true,
        "why": "Хуже всех — *the worst*: badly → worse → the worst."
       },
       {
        "t": "the most badly",
        "why": "badly — особое слово: *the worst*."
       },
       {
        "t": "the worse",
        "why": "«Из всех команд» — превосходная степень: *the worst*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь слово в нужную форму",
   "say": "Поставь слово из скобок в нужную форму.",
   "hint": "well → better, badly → worse; без -ly — -er; на -ly — more + наречие.",
   "items": [
    {
     "q": "Lucy draws ___ (well) than me.",
     "answers": [
      "better"
     ],
     "why": "well — особое: *better* than.",
     "wrong": [
      {
       "a": [
        "weller",
        "more well"
       ],
       "why": "well — особое слово: *better*."
      },
      {
       "a": [
        "best",
        "the best"
       ],
       "why": "Дальше *than* — сравниваем двоих: *better*."
      }
     ],
     "other": "well — особое слово. Дальше than.",
     "retry": {
      "q": "My brother sings ___ (well) than my sister.",
      "answers": [
       "better"
      ],
      "why": "well — особое: *better* than.",
      "wrong": [
       {
        "a": [
         "weller",
         "more well"
        ],
        "why": "well — особое слово: *better*."
       },
       {
        "a": [
         "best",
         "the best"
        ],
        "why": "Дальше *than* — сравниваем двоих: *better*."
       }
      ],
      "other": "well — особое слово. Дальше than."
     }
    },
    {
     "q": "Tom sang ___ (badly) than ever at the concert.",
     "answers": [
      "worse"
     ],
     "why": "badly — особое: *worse* than ever.",
     "wrong": [
      {
       "a": [
        "badlier",
        "more badly",
        "badder"
       ],
       "why": "badly — особое слово: *worse*."
      },
      {
       "a": [
        "worst",
        "the worst"
       ],
       "why": "Дальше *than* — сравниваем: *worse*."
      }
     ],
     "other": "badly — особое слово. Дальше than.",
     "retry": {
      "q": "I played ___ (badly) today than yesterday.",
      "answers": [
       "worse"
      ],
      "why": "badly — особое: *worse* than.",
      "wrong": [
       {
        "a": [
         "badlier",
         "more badly",
         "badder"
        ],
        "why": "badly — особое слово: *worse*."
       },
       {
        "a": [
         "worst",
         "the worst"
        ],
        "why": "Дальше *than* — сравниваем двоих: *worse*."
       }
      ],
      "other": "badly — особое слово. Дальше than."
     }
    },
    {
     "q": "This time I read the poem ___ (carefully) than before.",
     "answers": [
      "more carefully"
     ],
     "why": "carefully — на -ly: *more carefully*.",
     "wrong": [
      {
       "a": [
        "carefullier",
        "carefuller"
       ],
       "why": "Наречие на -ly — *more carefully*, -er не добавляют."
      },
      {
       "a": [
        "most carefully",
        "the most carefully"
       ],
       "why": "Дальше *than* — сравниваем двоих: *more carefully*."
      }
     ],
     "other": "Наречие на -ly. Дальше than.",
     "retry": {
      "q": "The pianist played ___ (beautifully) than ever.",
      "answers": [
       "more beautifully"
      ],
      "why": "beautifully — на -ly: *more beautifully*.",
      "wrong": [
       {
        "a": [
         "beautifullier",
         "beautifuller"
        ],
        "why": "Наречие на -ly — *more beautifully*, -er не добавляют."
       },
       {
        "a": [
         "most beautifully",
         "the most beautifully"
        ],
        "why": "Дальше *than* — сравниваем: *more beautifully*."
       }
      ],
      "other": "Наречие на -ly. Дальше than."
     }
    },
    {
     "q": "Kate got up ___ (early) than everyone else.",
     "answers": [
      "earlier"
     ],
     "why": "early → *earlier*: y → i.",
     "wrong": [
      {
       "a": [
        "more early"
       ],
       "why": "early — не «слово + ly», у него -er: *earlier*."
      },
      {
       "a": [
        "earlyer"
       ],
       "why": "y меняется на i: earl*ier*."
      }
     ],
     "other": "early — не «слово + ly». y → i.",
     "retry": {
      "q": "The concert finished ___ (late) than we expected.",
      "answers": [
       "later"
      ],
      "why": "late — без -ly: *later*.",
      "wrong": [
       {
        "a": [
         "more late"
        ],
        "why": "late — без -ly, у него -er: *later*."
       },
       {
        "a": [
         "latter"
        ],
        "why": "*latter* — «последний из двух», это другое слово. «Позже» — *later*."
       }
      ],
      "other": "late — без -ly. Кончается на -e."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кто лучше?",
   "hint": "Ищи формы сравнения наречий: -er / -est (faster, latest), better / best, worse / worst и слово more перед наречием на -ly.",
   "items": [
    {
     "task": "Нажми на все слова, которые сравнивают, *как* кто-то что-то делает: -er / -est, better, best, worse, worst и more.",
     "text": "Our class is preparing a play. Mia learns her lines faster than anyone. Leo speaks more clearly than last year. Ben sings worse than the others, but he dances the best.",
     "ok": [
      10,
      15,
      22,
      30
     ],
     "notes": {
      "10": "*faster* — «быстрее» (fast).",
      "15": "*more clearly* — «чётче»: more перед наречием на -ly.",
      "22": "*worse* — «хуже» (badly).",
      "30": "*the best* — «лучше всех» (well).",
      "16": "*clearly* — само наречие. Сравнение делает *more* перед ним.",
      "28": "*dances* — глагол, а сравнение — следующее слово."
     },
     "why": "Сравнивают: -er / -est (faster), more + наречие на -ly (more clearly), better / best, worse / worst.",
     "retry": {
      "task": "Нажми на все слова, которые сравнивают, *как* кто-то что-то делает: -er / -est, better, best, worse, worst и more.",
      "text": "The school concert was great. Anna played the piano better than last year. The choir sang more beautifully than ever. Jack arrived the latest, but he played harder than anyone. Everyone clapped loudly.",
      "ok": [
       9,
       16,
       23,
       27
      ],
      "notes": {
       "9": "*better* — «лучше» (well).",
       "16": "*more beautifully* — «красивее»: more перед наречием на -ly.",
       "23": "*the latest* — «позже всех» (late).",
       "27": "*harder* — «усерднее» (hard).",
       "17": "*beautifully* — само наречие. Сравнение делает *more* перед ним.",
       "32": "*loudly* — обычное наречие, без сравнения."
      },
      "why": "Сравнивают: -er / -est (latest, harder), more + наречие на -ly (more beautifully), better / best, worse / worst."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После спектакля",
   "hint": "Без -ly — -er; на -ly — more; well → better → the best; badly → worse.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт и Лео обсуждают школьный спектакль после премьеры.",
     "lines": [
      {
       "who": 0,
       "t": "You were great tonight! You spoke ___ than at the rehearsal.",
       "opts": [
        {
         "t": "more clearly",
         "ok": true,
         "why": "*clearly* — на -ly: more clearly."
        },
        {
         "t": "clearlier",
         "why": "Наречие на -ly — *more clearly*, -er не добавляют."
        },
        {
         "t": "the most clearly",
         "why": "Сравниваем с репетицией через than — сравнительная степень: *more clearly*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! I practised ___ than ever this week.",
       "opts": [
        {
         "t": "harder",
         "ok": true,
         "why": "*hard* — без -ly: harder."
        },
        {
         "t": "more hard",
         "why": "hard — без -ly, у него -er: *harder*."
        },
        {
         "t": "hardly",
         "why": "*hardly* — «едва, почти не». «Усерднее» — *harder*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Mia danced ___ of all of us.",
       "opts": [
        {
         "t": "the best",
         "ok": true,
         "why": "Лучше всех — *the best*: well → better → the best."
        },
        {
         "t": "the most well",
         "why": "well — особое слово: *the best*."
        },
        {
         "t": "better",
         "why": "«Из всех нас» — превосходная степень: *the best*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! Ben sang ___ than usual — he forgot the words.",
       "opts": [
        {
         "t": "worse",
         "ok": true,
         "why": "«Хуже, чем обычно» — *worse*: badly → worse."
        },
        {
         "t": "badlier",
         "why": "badly — особое слово: *worse*."
        },
        {
         "t": "worst",
         "why": "Сравниваем с обычным разом через than — сравнительная степень: *worse*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Never mind. Next time let's start ___ — at five, not six.",
       "opts": [
        {
         "t": "earlier",
         "ok": true,
         "why": "*early* → earlier (y → i)."
        },
        {
         "t": "more early",
         "why": "early — не «слово + ly», у него -er: *earlier*."
        },
        {
         "t": "earlyer",
         "why": "y меняется на i: earl*ier*."
        }
       ]
      }
     ],
     "why": "more clearly, harder, the best, worse, earlier.",
     "retry": {
      "names": [
       "Jack",
       "Mia"
      ],
      "scene": "Джек и Миа готовятся к школьному конкурсу чтецов.",
      "lines": [
       {
        "who": 0,
        "t": "Can you read the poem a bit ___? I can't follow.",
        "opts": [
         {
          "t": "more slowly",
          "ok": true,
          "why": "*slowly* — на -ly: more slowly."
         },
         {
          "t": "slowlier",
          "why": "Наречие на -ly — *more slowly*, -er не добавляют."
         },
         {
          "t": "the most slowly",
          "why": "Сравниваем с тем, как читали, — сравнительная степень: *more slowly*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry! I always read ___ when I'm nervous.",
        "opts": [
         {
          "t": "faster",
          "ok": true,
          "why": "*fast* — без -ly: faster."
         },
         {
          "t": "more fast",
          "why": "fast — без -ly, у него -er: *faster*."
         },
         {
          "t": "fastly",
          "why": "Слова fastly нет. «Быстрее» — *faster*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's OK. You read much ___ than last week.",
        "opts": [
         {
          "t": "better",
          "ok": true,
          "why": "«Намного лучше» — much *better*: well → better."
         },
         {
          "t": "weller",
          "why": "well — особое слово: *better*."
         },
         {
          "t": "more well",
          "why": "well — особое слово: *better*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks. Who do you think will read ___ of all?",
        "opts": [
         {
          "t": "the best",
          "ok": true,
          "why": "Лучше всех — *the best*."
         },
         {
          "t": "the most well",
          "why": "well — особое слово: *the best*."
         },
         {
          "t": "better",
          "why": "«Из всех» — превосходная степень: *the best*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Emma, I think. But she always arrives ___ than everyone. She might be late!",
        "opts": [
         {
          "t": "later",
          "ok": true,
          "why": "*late* — без -ly: later."
         },
         {
          "t": "more late",
          "why": "late — без -ly, у него -er: *later*."
         },
         {
          "t": "latest",
          "why": "Сравниваем со всеми через than — сравнительная степень: *later*."
         }
        ]
       }
      ],
      "why": "more slowly, faster, better, the best, later."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "«A не делает так хорошо, как B» = «B делает лучше, чем A». Никто не … так, как X = X … the -est.",
   "items": [
    {
     "src": "Ben doesn't draw as well as Lucy.",
     "task": "Начни с *Lucy* и используй сравнительную степень.",
     "answers": [
      "Lucy draws better than Ben."
     ],
     "why": "Бен рисует не так хорошо → Люси рисует *лучше*: Lucy draws better than Ben.",
     "wrong": [
      {
       "a": [
        "Lucy draws weller than Ben.",
        "Lucy draws more well than Ben."
       ],
       "why": "well — особое слово: *better*."
      },
      {
       "a": [
        "Lucy draws best than Ben.",
        "Lucy draws the best than Ben."
       ],
       "why": "Сравниваем двоих с than — *better*."
      },
      {
       "a": [
        "Lucy draw better than Ben."
       ],
       "why": "Lucy — она, в Present Simple нужен -s: *draws*."
      }
     ],
     "other": "Схема: Lucy draws + better + than Ben.",
     "retry": {
      "src": "Max doesn't sing as well as Anna.",
      "task": "Начни с *Anna* и используй сравнительную степень.",
      "answers": [
       "Anna sings better than Max."
      ],
      "why": "Макс поёт не так хорошо → Анна поёт *лучше*: Anna sings better than Max.",
      "wrong": [
       {
        "a": [
         "Anna sings weller than Max.",
         "Anna sings more well than Max."
        ],
        "why": "well — особое слово: *better*."
       },
       {
        "a": [
         "Anna sings best than Max.",
         "Anna sings the best than Max."
        ],
        "why": "Сравниваем двоих с than — *better*."
       },
       {
        "a": [
         "Anna sing better than Max."
        ],
        "why": "Anna — она, в Present Simple нужен -s: *sings*."
       }
      ],
      "other": "Схема: Anna sings + better + than Max."
     }
    },
    {
     "src": "Tom doesn't paint as carefully as his sister.",
     "task": "Начни с *His sister* и используй сравнительную степень.",
     "answers": [
      "His sister paints more carefully than Tom.",
      "His sister paints more carefully than Tom does."
     ],
     "why": "Том рисует не так аккуратно → сестра рисует *аккуратнее*: more carefully.",
     "wrong": [
      {
       "a": [
        "His sister paints carefullier than Tom.",
        "His sister paints carefuller than Tom."
       ],
       "why": "Наречие на -ly — *more carefully*."
      },
      {
       "a": [
        "His sister paints more careful than Tom."
       ],
       "why": "«Как?» — наречие: carefully. More careful — это «более аккуратный»."
      },
      {
       "a": [
        "His sister paints the most carefully than Tom."
       ],
       "why": "Сравниваем двоих с than — *more carefully*."
      }
     ],
     "other": "Схема: His sister paints + more carefully + than Tom.",
     "retry": {
      "src": "I don't write as neatly as my friend.",
      "task": "Начни с *My friend* и используй сравнительную степень.",
      "answers": [
       "My friend writes more neatly than me.",
       "My friend writes more neatly than I do."
      ],
      "why": "Я пишу не так аккуратно → друг пишет *аккуратнее*: more neatly.",
      "wrong": [
       {
        "a": [
         "My friend writes neatlier than me.",
         "My friend writes neatlier than I do."
        ],
        "why": "Наречие на -ly — *more neatly*."
       },
       {
        "a": [
         "My friend writes more neat than me.",
         "My friend writes more neat than I do."
        ],
        "why": "«Как?» — наречие: *neatly*."
       },
       {
        "a": [
         "My friend writes the most neatly than me."
        ],
        "why": "Сравниваем двоих с than — *more neatly*."
       }
      ],
      "other": "Схема: My friend writes + more neatly + than me."
     }
    },
    {
     "src": "Nobody in the class works as hard as Kate.",
     "task": "Начни с *Kate* и используй превосходную степень.",
     "answers": [
      "Kate works the hardest in the class.",
      "Kate works hardest in the class."
     ],
     "why": "Никто не работает так усердно → Кейт работает *усерднее всех*: the hardest.",
     "wrong": [
      {
       "a": [
        "Kate works the most hard in the class.",
        "Kate works most hard in the class."
       ],
       "why": "hard — без -ly, у него -est: *the hardest*."
      },
      {
       "a": [
        "Kate works harder in the class."
       ],
       "why": "«Усерднее всех в классе» — превосходная степень: *the hardest*."
      },
      {
       "a": [
        "Kate works the hardly in the class."
       ],
       "why": "*hardly* — «едва, почти не». Нужно *the hardest*."
      }
     ],
     "other": "Схема: Kate works + the hardest + in the class.",
     "retry": {
      "src": "Nobody in the team runs as fast as Sam.",
      "task": "Начни с *Sam* и используй превосходную степень.",
      "answers": [
       "Sam runs the fastest in the team.",
       "Sam runs fastest in the team."
      ],
      "why": "Никто не бегает так быстро → Сэм бегает *быстрее всех*: the fastest.",
      "wrong": [
       {
        "a": [
         "Sam runs the most fast in the team.",
         "Sam runs most fast in the team."
        ],
        "why": "fast — без -ly, у него -est: *the fastest*."
       },
       {
        "a": [
         "Sam runs faster in the team."
        ],
        "why": "«Быстрее всех в команде» — превосходная степень: *the fastest*."
       }
      ],
      "other": "Схема: Sam runs + the fastest + in the team."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Наречия без -ly (hard, fast, early, late, high, long, near) — *-er / -est*. На -ly — *more / most*.",
   "items": [
    {
     "q": "Три наречия получают -er, одно — more. Какое лишнее?",
     "cards": [
      {
       "t": "slowly",
       "ok": true,
       "why": "*slowly* — на -ly: more slowly. Это слово лишнее."
      },
      {
       "t": "fast",
       "why": "fast → faster."
      },
      {
       "t": "hard",
       "why": "hard → harder."
      },
      {
       "t": "late",
       "why": "late → later."
      }
     ],
     "why": "Без -ly — *-er*: faster, harder, later. На -ly — *more*: more slowly.",
     "retry": {
      "q": "Три наречия получают -er, одно — more. Какое лишнее?",
      "cards": [
       {
        "t": "carefully",
        "ok": true,
        "why": "*carefully* — на -ly: more carefully. Это слово лишнее."
       },
       {
        "t": "high",
        "why": "high → higher."
       },
       {
        "t": "long",
        "why": "long → longer."
       },
       {
        "t": "near",
        "why": "near → nearer."
       }
      ],
      "why": "Без -ly — *-er*: higher, longer, nearer. На -ly — *more*: more carefully."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "«Как?» — наречие. На -ly — more + наречие; well → better; badly → worse; early → earlier.",
   "items": [
    {
     "s": "Can you speak more slow, please?",
     "bad": 4,
     "fix": [
      "slowly"
     ],
     "why": "«Как говорить?» — наречие на -ly: more *slowly*.",
     "pick": {
      "3": "*more* на месте: наречие на -ly сравнивают с more. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Please drive more careful in town.",
      "bad": 3,
      "fix": [
       "carefully"
      ],
      "why": "«Как ехать?» — наречие на -ly: more *carefully*.",
      "pick": {
       "2": "*more* на месте: наречие на -ly сравнивают с more. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "She plays the guitar weller than me.",
     "bad": 4,
     "fix": [
      "better"
     ],
     "why": "well — особое слово: *better* than.",
     "pick": {
      "5": "*than* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "He dances gooder than his partner.",
      "bad": 2,
      "fix": [
       "better"
      ],
      "why": "«Танцует лучше» — *better*: well → better.",
      "pick": {
       "3": "*than* на месте. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "I arrived earlyer than my friends.",
     "bad": 2,
     "fix": [
      "earlier"
     ],
     "why": "early → *earlier*: y меняется на i.",
     "pick": {
      "3": "*than* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Our team played badlier than last time.",
      "bad": 3,
      "fix": [
       "worse"
      ],
      "why": "badly — особое слово: *worse* than.",
      "pick": {
       "4": "*than* на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Без -ly — -er / -est; на -ly — more / most; well → better → the best; badly → worse → the worst.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Sam runs faster than his brother.",
       "ok": true,
       "why": "Всё верно: fast → faster.",
       "brief": "faster — верно."
      },
      {
       "s": "Please speak more quick.",
       "ok": false,
       "why": "«Как?» — наречие: more *quickly*.",
       "brief": "Нужно more quickly."
      },
      {
       "s": "Emma sings the best in our choir.",
       "ok": true,
       "why": "Всё верно: well → the best.",
       "brief": "the best — верно."
      },
      {
       "s": "I did the test badlier than last time.",
       "ok": false,
       "why": "badly — особое слово: *worse*.",
       "brief": "Нужно worse."
      },
      {
       "s": "Leo works harder than anyone in the class.",
       "ok": true,
       "why": "Всё верно: hard → harder.",
       "brief": "harder — верно."
      },
      {
       "s": "The play started more late than we expected.",
       "ok": false,
       "why": "late — без -ly: *later*.",
       "brief": "Нужно later."
      }
     ],
     "why": "Без -ly — -er / -est; на -ly — more / most; well → better, badly → worse.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Can you play more quietly, please?",
        "ok": true,
        "why": "Всё верно: quietly — на -ly, more quietly.",
        "brief": "more quietly — верно."
       },
       {
        "s": "My grandad walks slowlier than me.",
        "ok": false,
        "why": "Наречие на -ly — *more slowly*.",
        "brief": "Нужно more slowly."
       },
       {
        "s": "Anna dances better than her sister.",
        "ok": true,
        "why": "Всё верно: well → better.",
        "brief": "better — верно."
       },
       {
        "s": "He did the worse of all the students.",
        "ok": false,
        "why": "«Хуже всех» — *the worst*.",
        "brief": "Нужно the worst."
       },
       {
        "s": "We got up earlier than usual.",
        "ok": true,
        "why": "Всё верно: early → earlier.",
        "brief": "earlier — верно."
       },
       {
        "s": "The bird flew more high than the trees.",
        "ok": false,
        "why": "high — без -ly: *higher*.",
        "brief": "Нужно higher."
       }
      ],
      "why": "Без -ly — -er / -est; на -ly — more / most; well → better, badly → worse."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "well → better, badly → worse; на -ly — more + наречие. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мой брат играет на гитаре лучше меня.",
     "words": [
      "my",
      "brother",
      "plays",
      "the",
      "guitar",
      "better",
      "than",
      "me"
     ],
     "extra": [
      "well"
     ],
     "answer": "My brother plays the guitar better than me.",
     "why": "«Лучше, чем» — *better than*: well → better.",
     "wrong": [
      {
       "a": "My brother plays better the guitar than me.",
       "why": "*better* ставят после того, что играют: plays the guitar better."
      }
     ],
     "extraWhy": {
      "well": "*well* — «хорошо». «Лучше» — *better*."
     },
     "other": "Начни с My brother plays the guitar, потом better than me.",
     "retry": {
      "ru": "Наша команда играла хуже, чем в прошлом году.",
      "words": [
       "our",
       "team",
       "played",
       "worse",
       "than",
       "last",
       "year"
      ],
      "extra": [
       "badly"
      ],
      "answer": "Our team played worse than last year.",
      "why": "«Хуже, чем» — *worse than*: badly → worse.",
      "wrong": [
       {
        "a": "Our team worse played than last year.",
        "why": "*worse* стоит после глагола: played worse."
       }
      ],
      "extraWhy": {
       "badly": "*badly* — «плохо». «Хуже» — *worse*."
      },
      "other": "Начни с Our team played, потом worse than last year."
     }
    },
    {
     "ru": "Не могли бы вы говорить медленнее?",
     "words": [
      "could",
      "you",
      "speak",
      "more",
      "slowly"
     ],
     "extra": [
      "slowlier"
     ],
     "answer": "Could you speak more slowly?",
     "why": "«Медленнее» — *more slowly*: наречие на -ly.",
     "wrong": [
      {
       "a": "Could you more slowly speak?",
       "why": "*more slowly* стоит после глагола: speak more slowly."
      }
     ],
     "extraWhy": {
      "slowlier": "Такого слова нет: наречие на -ly — *more slowly*."
     },
     "other": "Начни с Could you speak, потом more slowly.",
     "retry": {
      "ru": "Не могли бы вы писать аккуратнее?",
      "words": [
       "could",
       "you",
       "write",
       "more",
       "carefully"
      ],
      "extra": [
       "carefuller"
      ],
      "answer": "Could you write more carefully?",
      "why": "«Аккуратнее» — *more carefully*: наречие на -ly.",
      "wrong": [
       {
        "a": "Could you more carefully write?",
        "why": "*more carefully* стоит после глагола: write more carefully."
       }
      ],
      "extraWhy": {
       "carefuller": "Такого слова нет: наречие на -ly — *more carefully*."
      },
      "other": "Начни с Could you write, потом more carefully."
     }
    }
   ]
  }
 ]
};
