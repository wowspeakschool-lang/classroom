/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-so-such",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "so / such",
 "title": "so и such: so tired, such a nice day",
 "memo": {
  "rule": "*so* и *such* — «так, такой». Что выбрать, зависит от того, что идёт дальше: {b:прилагательное} или {o:существительное}.",
  "table": {
   "head": [
    "Слово + что после",
    "Пример"
   ],
   "rows": [
    [
     "{b:so} + прил. / нареч.",
     "The test was {b:so} difficult!\nКонтрольная была такая трудная!"
    ],
    [
     "{b:so much / many / few / little}\n+ сущ.",
     "I've got {b:so much} homework!\nУ меня так много домашки!"
    ],
    [
     "{o:such a / an} + (прил.)\n+ сущ. ед. ч.",
     "She's {o:such a} kind person.\nОна такой добрый человек."
    ],
    [
     "{o:such} + (прил.)\n+ сущ. мн. ч. / неисчисл.",
     "They're {o:such} nice people.\nОни такие милые люди."
    ],
    [
     "{o:such a lot of} + сущ.",
     "We had {o:such a lot of} fun.\nНам было так весело."
    ],
    [
     "{p:so} + прил. + {p:a / an} + сущ.\n(книжное)",
     "It's {p:so popular a} café.\n= such a popular café\nЭто такое популярное кафе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Результат: так …, что",
    "head": [
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "{b:so} … {g:that}",
      "I was {b:so} tired {g:that} I fell asleep at once.\nЯ так устал, что сразу уснул."
     ],
     [
      "{o:such} … {g:that}",
      "It was {o:such} a long film {g:that} I fell asleep.\nФильм был такой длинный, что я уснул."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It was so a nice day.",
    "good": "It was such a nice day.",
    "why": "Перед a / an + существительное — *such*."
   },
   {
    "bad": "She is such kind.",
    "good": "She is so kind.",
    "why": "Перед одним прилагательным (без существительного) — *so*."
   },
   {
    "bad": "We had such much fun.",
    "good": "We had so much fun.",
    "why": "*so much / many / few / little*; или *such a lot of* fun."
   }
  ],
  "remember": "{b:so} + прилагательное (so nice); {o:such} + существительное (such a nice day). Но: {b:so much / many / few / little} + сущ.",
  "note": "*such a* — только с исчисляемым в ед. ч.: such a nice day, но such nice *weather*, such nice *people*. that после so / such в разговоре можно опустить: I was so tired (that) I fell asleep.",
  "examples": [
   {
    "en": "Mrs Abbot is such a good teacher that all her students love her.",
    "ru": "Миссис Эббот такая хорошая учительница, что её любят все ученики."
   },
   {
    "en": "They're such nice people that everybody likes them.",
    "ru": "Они такие милые люди, что их все любят."
   },
   {
    "en": "The exam was so hard that nobody finished it.",
    "ru": "Экзамен был такой трудный, что никто его не закончил."
   },
   {
    "en": "There were so many people that we couldn't see the stage.",
    "ru": "Было так много людей, что мы не видели сцену."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "so или such?",
   "hint": "Посмотри на слово после пропуска: прилагательное или наречие — *so*; a / an + существительное — *such*; much / many — *so*.",
   "items": [
    {
     "q": "Mrs Abbot is ___ a good teacher that all her students love her.",
     "opts": [
      {
       "t": "such",
       "ok": true,
       "why": "Дальше a + прилагательное + существительное (a good teacher): *such*."
      },
      {
       "t": "so",
       "why": "so не ставят перед a + существительное. Нужно *such* a good teacher."
      },
      {
       "t": "very",
       "why": "very не употребляют с that «так…, что». Нужно *such* a good teacher … that."
      }
     ],
     "retry": {
      "q": "It was ___ a boring lesson that I nearly fell asleep.",
      "opts": [
       {
        "t": "such",
        "ok": true,
        "why": "Дальше a + прилагательное + существительное (a boring lesson): *such*."
       },
       {
        "t": "so",
        "why": "so не ставят перед a + существительное. Нужно *such* a boring lesson."
       },
       {
        "t": "very",
        "why": "very не употребляют с that «так…, что». Нужно *such* a boring lesson … that."
       }
      ]
     }
    },
    {
     "q": "The exam was ___ difficult that nobody finished it.",
     "opts": [
      {
       "t": "so",
       "ok": true,
       "why": "Дальше только прилагательное (difficult): *so*."
      },
      {
       "t": "such",
       "why": "such ставят перед существительным. Перед одним прилагательным — *so*."
      },
      {
       "t": "such a",
       "why": "such a ставят перед существительным в ед. ч. Тут только прилагательное — *so*."
      }
     ],
     "retry": {
      "q": "I was ___ nervous that I couldn't eat breakfast.",
      "opts": [
       {
        "t": "so",
        "ok": true,
        "why": "Дальше только прилагательное (nervous): *so*."
       },
       {
        "t": "such",
        "why": "such ставят перед существительным. Перед одним прилагательным — *so*."
       },
       {
        "t": "such a",
        "why": "such a ставят перед существительным в ед. ч. Тут только прилагательное — *so*."
       }
      ]
     }
    },
    {
     "q": "There were ___ many people at the concert that we couldn't see the stage.",
     "opts": [
      {
       "t": "so",
       "ok": true,
       "why": "Перед many — *so*: so many people."
      },
      {
       "t": "such",
       "why": "Перед many / much / few / little — только *so*."
      },
      {
       "t": "such a lot",
       "why": "Можно such a lot *of* people, но тут уже есть many — нужно *so* many."
      }
     ],
     "retry": {
      "q": "I've got ___ much homework that I can't go out.",
      "opts": [
       {
        "t": "so",
        "ok": true,
        "why": "Перед much — *so*: so much homework."
       },
       {
        "t": "such",
        "why": "Перед many / much / few / little — только *so*."
       },
       {
        "t": "such a lot",
        "why": "Можно such a lot *of* homework, но тут уже есть much — нужно *so* much."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "so или such?",
   "hint": "*so* — перед прилагательным, наречием и much / many / few / little. *such* — перед существительным (с прилагательным или без).",
   "items": [
    {
     "cols": [
      "so …",
      "such …"
     ],
     "why": "so + прил. / нареч. / much, many; such + (a) + существительное.",
     "cards": [
      {
       "t": "… tired",
       "c": 0,
       "why": "Только прилагательное — *so* tired."
      },
      {
       "t": "… a nice day",
       "c": 1,
       "why": "a + существительное — *such* a nice day."
      },
      {
       "t": "… many books",
       "c": 0,
       "why": "Перед many — *so* many books."
      },
      {
       "t": "… awful weather",
       "c": 1,
       "why": "Существительное (неисчисляемое) — *such* awful weather."
      },
      {
       "t": "… quickly",
       "c": 0,
       "why": "Наречие — *so* quickly."
      },
      {
       "t": "… a lot of fun",
       "c": 1,
       "why": "*such* a lot of fun."
      }
     ],
     "retry": {
      "cols": [
       "so …",
       "such …"
      ],
      "why": "so + прил. / нареч. / little, few; such + (a/an) + существительное.",
      "cards": [
       {
        "t": "… expensive",
        "c": 0,
        "why": "Только прилагательное — *so* expensive."
       },
       {
        "t": "… an interesting film",
        "c": 1,
        "why": "an + существительное — *such* an interesting film."
       },
       {
        "t": "… little time",
        "c": 0,
        "why": "Перед little — *so* little time."
       },
       {
        "t": "… friendly people",
        "c": 1,
        "why": "Существительное во мн. ч. — *such* friendly people."
       },
       {
        "t": "… slowly",
        "c": 0,
        "why": "Наречие — *so* slowly."
       },
       {
        "t": "… good advice",
        "c": 1,
        "why": "Существительное (неисчисляемое) — *such* good advice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши so, such или such a",
   "say": "Впиши so, such или such a.",
   "hint": "Только прилагательное или наречие, much / many / little — *so*. Сущ. в ед. ч. — *such a*. Сущ. во мн. ч. или неисчисляемое — *such*.",
   "items": [
    {
     "q": "They're ___ nice people that everybody likes them.",
     "answers": [
      "such"
     ],
     "why": "people — мн. ч., поэтому *such* без a.",
     "wrong": [
      {
       "a": [
        "so"
       ],
       "why": "Перед прилагательным + существительным — *such*."
      },
      {
       "a": [
        "such a"
       ],
       "why": "people — мн. ч., a не нужен: *such* nice people."
      }
     ],
     "other": "После пропуска — прилагательное и существительное во мн. ч.",
     "retry": {
      "q": "We had ___ terrible weather that we stayed in the hotel.",
      "answers": [
       "such"
      ],
      "why": "weather — неисчисляемое, поэтому *such* без a.",
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "Перед прилагательным + существительным — *such*."
       },
       {
        "a": [
         "such a"
        ],
        "why": "weather — неисчисляемое, a не ставят: *such* terrible weather."
       }
      ],
      "other": "После пропуска — прилагательное и неисчисляемое существительное."
     }
    },
    {
     "q": "It was ___ cold day that the lake froze.",
     "answers": [
      "such a"
     ],
     "why": "day — ед. ч., поэтому *such a* cold day.",
     "wrong": [
      {
       "a": [
        "so"
       ],
       "why": "Перед прилагательным + существительным — *such a*: such a cold day."
      },
      {
       "a": [
        "such"
       ],
       "why": "day — исчисляемое в ед. ч., нужен a: *such a* cold day."
      }
     ],
     "other": "После пропуска — прилагательное и существительное в ед. ч.",
     "retry": {
      "q": "He's ___ funny boy that everyone laughs at his jokes.",
      "answers": [
       "such a"
      ],
      "why": "boy — ед. ч., поэтому *such a* funny boy.",
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "Перед прилагательным + существительным — *such a*: such a funny boy."
       },
       {
        "a": [
         "such"
        ],
        "why": "boy — исчисляемое в ед. ч., нужен a: *such a* funny boy."
       }
      ],
      "other": "После пропуска — прилагательное и существительное в ед. ч."
     }
    },
    {
     "q": "She speaks ___ fast that I can't understand her.",
     "answers": [
      "so"
     ],
     "why": "fast — наречие, поэтому *so*.",
     "wrong": [
      {
       "a": [
        "such",
        "such a"
       ],
       "why": "Существительного нет — перед наречием *so*."
      }
     ],
     "other": "После пропуска — одно слово, существительного нет.",
     "retry": {
      "q": "There was ___ little food that we were still hungry.",
      "answers": [
       "so"
      ],
      "why": "Перед little — *so*: so little food.",
      "wrong": [
       {
        "a": [
         "such",
         "such a"
        ],
        "why": "Перед much / many / few / little — только *so*."
       }
      ],
      "other": "Перед little — какое слово?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После поездки",
   "hint": "a / an + существительное — *such*; одно прилагательное или наречие — *so*; much / many / little — *so*.",
   "items": [
    {
     "names": [
      "Alice",
      "Ben"
     ],
     "scene": "Alice has just come back from a school trip to Edinburgh.",
     "lines": [
      {
       "who": 1,
       "t": "How was the trip, Alice?"
      },
      {
       "who": 0,
       "t": "Amazing! It's ___ a beautiful city!",
       "opts": [
        {
         "t": "such",
         "ok": true,
         "why": "Дальше a + прилагательное + существительное: *such* a beautiful city."
        },
        {
         "t": "so",
         "why": "so не ставят перед a + существительное: *such* a beautiful city."
        },
        {
         "t": "such an",
         "why": "an уже не нужен — в предложении есть a. Нужно просто *such*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you see the castle?"
      },
      {
       "who": 0,
       "t": "Yes, but there were ___ many tourists that we had to queue for an hour.",
       "opts": [
        {
         "t": "so",
         "ok": true,
         "why": "Перед many — *so*."
        },
        {
         "t": "such",
         "why": "Перед many / much / few / little — только *so*."
        },
        {
         "t": "such a lot",
         "why": "Можно such a lot *of* tourists, но тут уже есть many — нужно *so*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Was the weather OK?"
      },
      {
       "who": 0,
       "t": "It was ___ windy that I lost my hat!",
       "opts": [
        {
         "t": "so",
         "ok": true,
         "why": "Только прилагательное (windy) — *so*."
        },
        {
         "t": "such",
         "why": "such ставят перед существительным. Перед одним прилагательным — *so*."
        },
        {
         "t": "such a",
         "why": "Существительного нет — нужно *so* windy."
        }
       ]
      },
      {
       "who": 0,
       "t": "But we had ___ fun that I didn't want to come home.",
       "opts": [
        {
         "t": "so much",
         "ok": true,
         "why": "fun — неисчисляемое: *so much* fun (или such a lot of fun)."
        },
        {
         "t": "such many",
         "why": "Перед many / much — только *so*, а fun неисчисляемое: *so much* fun."
        },
        {
         "t": "so many",
         "why": "many — для исчисляемых во мн. ч. fun неисчисляемое — *so much*."
        }
       ]
      }
     ],
     "why": "such + (a) + существительное; so + прилагательное / наречие; so many + мн. ч., so much + неисчисляемое.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Lily asks Max about the new café near their school.",
      "lines": [
       {
        "who": 0,
        "t": "Have you been to the new café yet?"
       },
       {
        "who": 1,
        "t": "Yes! It's ___ a cosy place!",
        "opts": [
         {
          "t": "such",
          "ok": true,
          "why": "Дальше a + прилагательное + существительное: *such* a cosy place."
         },
         {
          "t": "so",
          "why": "so не ставят перед a + существительное: *such* a cosy place."
         },
         {
          "t": "such an",
          "why": "an уже не нужен — в предложении есть a. Нужно просто *such*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it expensive?"
       },
       {
        "who": 1,
        "t": "No, and the portions are ___ big that I couldn't finish mine.",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "Только прилагательное (big) — *so*."
         },
         {
          "t": "such",
          "why": "such ставят перед существительным. Перед одним прилагательным — *so*."
         },
         {
          "t": "such a",
          "why": "Существительного нет — нужно *so* big."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's ___ popular a café that you need to book a table.",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "Книжный вариант: *so* + прилагательное + a + существительное (= such a popular café)."
         },
         {
          "t": "such",
          "why": "После such прилагательное не ставят перед a. Либо such a popular café, либо *so* popular a café."
         },
         {
          "t": "very",
          "why": "very не употребляют с that «так…, что». Нужно *so* popular a café."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, I'll go at the weekend. I've got ___ little free time these days.",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "Перед little — *so*."
         },
         {
          "t": "such",
          "why": "Перед much / many / few / little — только *so*."
         },
         {
          "t": "such a",
          "why": "Перед little — только *so*: so little free time."
         }
        ]
       }
      ],
      "why": "such a + сущ.; so + прилагательное; so + прил. + a + сущ. (книжное); so little / much / many."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "such (a) + существительное … that; so + прилагательное … that. Одно слово лишнее.",
   "items": [
    {
     "ru": "Это был такой интересный фильм, что я посмотрел его дважды.",
     "words": [
      "It",
      "was",
      "such",
      "an",
      "interesting",
      "film",
      "that",
      "I",
      "watched",
      "it",
      "twice"
     ],
     "extra": [
      "so"
     ],
     "answer": "It was such an interesting film that I watched it twice.",
     "alt": [],
     "why": "an + прилагательное + существительное — *such* an interesting film.",
     "extraWhy": {
      "so": "Перед an + существительным — such, а не so."
     },
     "wrong": [],
     "retry": {
      "ru": "Это была такая трудная задача, что никто её не решил.",
      "words": [
       "It",
       "was",
       "such",
       "a",
       "difficult",
       "task",
       "that",
       "nobody",
       "solved",
       "it"
      ],
      "extra": [
       "so"
      ],
      "answer": "It was such a difficult task that nobody solved it.",
      "alt": [],
      "why": "a + прилагательное + существительное — *such* a difficult task.",
      "extraWhy": {
       "so": "Перед a + существительным — such, а не so."
      },
      "wrong": []
     }
    },
    {
     "ru": "Я так устал, что сразу уснул.",
     "words": [
      "I",
      "was",
      "so",
      "tired",
      "that",
      "I",
      "fell",
      "asleep",
      "at",
      "once"
     ],
     "extra": [
      "such"
     ],
     "answer": "I was so tired that I fell asleep at once.",
     "alt": [],
     "why": "Только прилагательное — *so* tired.",
     "extraWhy": {
      "such": "Перед одним прилагательным — so, а не such."
     },
     "wrong": [],
     "retry": {
      "ru": "Она бежала так быстро, что выиграла гонку.",
      "words": [
       "She",
       "ran",
       "so",
       "fast",
       "that",
       "she",
       "won",
       "the",
       "race"
      ],
      "extra": [
       "such"
      ],
      "answer": "She ran so fast that she won the race.",
      "alt": [],
      "why": "Наречие — *so* fast.",
      "extraWhy": {
       "such": "Перед наречием — so, а не such."
      },
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "so + прилагательное; such + (a) + существительное; so much / many / few / little.",
   "items": [
    {
     "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "such a nice day",
       "why": "Верно: such a + прил. + сущ. ед. ч."
      },
      {
       "t": "so nice",
       "why": "Верно: so + прилагательное."
      },
      {
       "t": "such nice weather",
       "why": "Верно: such + прил. + неисчисляемое."
      },
      {
       "t": "so a nice day",
       "ok": true,
       "why": "Ошибка: перед a + существительным — *such* a nice day."
      }
     ],
     "why": "so + прилагательное; such (a) + существительное.",
     "retry": {
      "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "such an old house",
        "why": "Верно: such an + прил. + сущ. ед. ч."
       },
       {
        "t": "such old",
        "ok": true,
        "why": "Ошибка: без существительного — *so* old."
       },
       {
        "t": "so old",
        "why": "Верно: so + прилагательное."
       },
       {
        "t": "such old houses",
        "why": "Верно: such + прил. + сущ. мн. ч."
       }
      ],
      "why": "so + прилагательное; such (a / an) + существительное."
     }
    },
    {
     "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "so much homework",
       "why": "Верно: so much + неисчисляемое."
      },
      {
       "t": "so many books",
       "why": "Верно: so many + мн. ч."
      },
      {
       "t": "such much homework",
       "ok": true,
       "why": "Ошибка: перед much — только *so*: so much homework."
      },
      {
       "t": "such a lot of books",
       "why": "Верно: such a lot of + сущ."
      }
     ],
     "why": "Перед much / many / few / little — so; such a lot of + существительное.",
     "retry": {
      "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "such many friends",
        "ok": true,
        "why": "Ошибка: перед many — только *so*: so many friends."
       },
       {
        "t": "so few friends",
        "why": "Верно: so few + мн. ч."
       },
       {
        "t": "so little money",
        "why": "Верно: so little + неисчисляемое."
       },
       {
        "t": "such a lot of money",
        "why": "Верно: such a lot of + сущ."
       }
      ],
      "why": "Перед much / many / few / little — so; such a lot of + существительное."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перефразируй",
   "hint": "so + прил. → such (a / an) + прил. + сущ. Перед мн. ч. и неисчисляемым — без a. Книжный вариант: so + прил. + a + сущ.",
   "items": [
    {
     "src": "The film was so boring.",
     "task": "Начни с It was such…",
     "answers": [
      "It was such a boring film."
     ],
     "why": "film — ед. ч.: *such a* boring film.",
     "wrong": [
      {
       "a": [
        "It was such boring film.",
        "It was so a boring film."
       ],
       "why": "Перед прил. + сущ. в ед. ч. — *such a*."
      }
     ],
     "other": "It was such … film.",
     "retry": {
      "src": "The question was so easy.",
      "task": "Начни с It was such…",
      "answers": [
       "It was such an easy question."
      ],
      "why": "question — ед. ч., easy начинается с гласной: *such an* easy question.",
      "wrong": [
       {
        "a": [
         "It was such a easy question."
        ],
        "why": "easy начинается с гласного звука — нужен *an*: such an easy question."
       },
       {
        "a": [
         "It was such easy question.",
         "It was so an easy question."
        ],
        "why": "Перед прил. + сущ. в ед. ч. — *such an*."
       }
      ],
      "other": "It was such … question."
     }
    },
    {
     "src": "The weather was so bad that we stayed in.",
     "task": "Начни с It was such…",
     "answers": [
      "It was such bad weather that we stayed in."
     ],
     "why": "weather — неисчисляемое: *such* bad weather, без a.",
     "wrong": [
      {
       "a": [
        "It was such a bad weather that we stayed in."
       ],
       "why": "weather — неисчисляемое, a не ставят: *such* bad weather."
      }
     ],
     "other": "It was such … weather that we stayed in.",
     "retry": {
      "src": "The people were so friendly that we felt at home.",
      "task": "Начни с They were such…",
      "answers": [
       "They were such friendly people that we felt at home."
      ],
      "why": "people — мн. ч.: *such* friendly people, без a.",
      "wrong": [
       {
        "a": [
         "They were such a friendly people that we felt at home."
        ],
        "why": "people — мн. ч., a не ставят: *such* friendly people."
       }
      ],
      "other": "They were such … people that we felt at home."
     }
    },
    {
     "src": "It was such a popular restaurant that we couldn't get a table.",
     "task": "Перепиши с so (книжный вариант).",
     "answers": [
      "It was so popular a restaurant that we couldn't get a table.",
      "It was so popular a restaurant that we could not get a table."
     ],
     "why": "so + прил. + a + сущ.: *so popular a restaurant*.",
     "wrong": [
      {
       "a": [
        "It was so a popular restaurant that we couldn't get a table."
       ],
       "why": "После so сначала прилагательное, потом a: *so popular a* restaurant."
      }
     ],
     "other": "It was so popular … restaurant that…",
     "retry": {
      "src": "She is such a talented singer that she won the contest.",
      "task": "Перепиши с so (книжный вариант).",
      "answers": [
       "She is so talented a singer that she won the contest.",
       "She's so talented a singer that she won the contest."
      ],
      "why": "so + прил. + a + сущ.: *so talented a singer*.",
      "wrong": [
       {
        "a": [
         "She is so a talented singer that she won the contest."
        ],
        "why": "После so сначала прилагательное, потом a: *so talented a* singer."
       }
      ],
      "other": "She is so talented … singer that…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Проверь, что после so / such: прилагательное или существительное; нужен ли a.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "It was such a long day that I went to bed at eight.",
       "ok": true,
       "why": "Верно: such a + прил. + сущ. ед. ч.",
       "brief": "such a + сущ. ед. ч."
      },
      {
       "s": "The test was such easy that I finished early.",
       "ok": false,
       "why": "Без существительного — *so* easy.",
       "brief": "Да: нужно so easy."
      },
      {
       "s": "We had such a lot of homework that we couldn't go out.",
       "ok": true,
       "why": "Верно: such a lot of + сущ.",
       "brief": "such a lot of + сущ."
      },
      {
       "s": "They gave us such a useful advice.",
       "ok": false,
       "why": "advice — неисчисляемое, a не ставят: *such* useful advice.",
       "brief": "Да: such useful advice."
      },
      {
       "s": "There were so few students that the lesson was cancelled.",
       "ok": true,
       "why": "Верно: so few + мн. ч.",
       "brief": "so few + мн. ч."
      },
      {
       "s": "It was so an exciting match!",
       "ok": false,
       "why": "Перед an + существительным — *such* an exciting match.",
       "brief": "Да: such an exciting match."
      }
     ],
     "why": "so + прил. / few, little, much, many; such a + сущ. ед. ч.; such + неисчисляемое / мн. ч.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "She's such a clever girl that she always gets top marks.",
        "ok": true,
        "why": "Верно: such a + прил. + сущ. ед. ч.",
        "brief": "such a + сущ. ед. ч."
       },
       {
        "s": "The water was such cold that we didn't swim.",
        "ok": false,
        "why": "Без существительного — *so* cold.",
        "brief": "Да: нужно so cold."
       },
       {
        "s": "I've got so many friends in this town.",
        "ok": true,
        "why": "Верно: so many + мн. ч.",
        "brief": "so many + мн. ч."
       },
       {
        "s": "We had such a terrible weather last week.",
        "ok": false,
        "why": "weather — неисчисляемое, a не ставят: *such* terrible weather.",
        "brief": "Да: such terrible weather."
       },
       {
        "s": "It was so beautiful a view that I took lots of photos.",
        "ok": true,
        "why": "Верно: книжный вариант so + прил. + a + сущ.",
        "brief": "so + прил. + a + сущ."
       },
       {
        "s": "He drives such fast that I'm scared.",
        "ok": false,
        "why": "fast — наречие: *so* fast.",
        "brief": "Да: нужно so fast."
       }
      ],
      "why": "so + прил. / нареч. / many; such a + сущ. ед. ч.; such + неисчисляемое; so + прил. + a + сущ."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "a / an + существительное — such; прилагательное без существительного — so; much / many — so.",
   "items": [
    {
     "s": "It was so a lovely evening.",
     "bad": 2,
     "fix": [
      "such"
     ],
     "why": "Перед a + существительным — *such*.",
     "wrong": [
      {
       "a": [
        "such a"
       ],
       "why": "a уже есть в предложении — замени только so на *such*."
      }
     ],
     "retry": {
      "s": "He is so an honest man.",
      "bad": 2,
      "fix": [
       "such"
      ],
      "why": "Перед an + существительным — *such*.",
      "wrong": [
       {
        "a": [
         "such an"
        ],
        "why": "an уже есть в предложении — замени только so на *such*."
       }
      ]
     }
    },
    {
     "s": "This soup is such hot that I can't eat it.",
     "bad": 3,
     "fix": [
      "so"
     ],
     "why": "Без существительного — *so* hot.",
     "wrong": [
      {
       "a": [
        "such a",
        "very"
       ],
       "why": "Перед прилагательным с that — *so*."
      }
     ],
     "retry": {
      "s": "The music was such loud that we couldn't talk.",
      "bad": 3,
      "fix": [
       "so"
      ],
      "why": "Без существительного — *so* loud.",
      "wrong": [
       {
        "a": [
         "such a",
         "very"
        ],
        "why": "Перед прилагательным с that — *so*."
       }
      ]
     }
    },
    {
     "s": "I have such much work this week.",
     "bad": 2,
     "fix": [
      "so"
     ],
     "why": "Перед much — *so*: so much work.",
     "wrong": [
      {
       "a": [
        "such a"
       ],
       "why": "Перед much — только *so*."
      }
     ],
     "retry": {
      "s": "There were such many cars on the road.",
      "bad": 2,
      "fix": [
       "so"
      ],
      "why": "Перед many — *so*: so many cars.",
      "wrong": [
       {
        "a": [
         "such a"
        ],
        "why": "Перед many — только *so*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "so — перед прилагательным, наречием, much / many; such — перед (a) + существительным.",
   "items": [
    {
     "task": "Нажми на все so и such, которые стоят НЕ на своём месте.",
     "text": "Last summer we had so a great holiday in Scotland. The mountains were so beautiful that I took hundreds of photos. We met such friendly people everywhere. But there were such many mosquitoes that we stayed inside in the evenings!",
     "ok": [
      4,
      30
     ],
     "notes": {
      "13": "*so beautiful* — верно: so + прилагательное.",
      "23": "*such friendly people* — верно: such + прил. + сущ. мн. ч."
     },
     "why": "Ошибки: so a great holiday → *such* a great holiday; such many → *so* many.",
     "retry": {
      "task": "Нажми на все so и such, которые стоят НЕ на своём месте.",
      "text": "Yesterday was so a busy day for me. I had so much homework that I worked until ten. My sister made such a delicious pizza for dinner. But the film after dinner was such boring that I fell asleep.",
      "ok": [
       2,
       33
      ],
      "notes": {
       "10": "*so much homework* — верно: so much + сущ.",
       "21": "*such a delicious pizza* — верно: such a + прил. + сущ."
      },
      "why": "Ошибки: so a busy day → *such* a busy day; such boring → *so* boring."
     }
    }
   ]
  }
 ]
};
