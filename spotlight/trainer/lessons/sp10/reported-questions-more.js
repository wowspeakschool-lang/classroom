/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-questions-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported questions",
 "title": "Reported questions: wanted to know, wondered — сдвиг времён",
 "memo": {
  "rule": "В пересказанном вопросе сдвигается всё, как в обычном пересказе: *время*, *местоимения*, *слова времени*. А начать можно не только с asked.",
  "table": {
   "head": [
    "Спросили",
    "Пересказываем"
   ],
   "rows": [
    [
     "\"Are you {b:using} it?\"",
     "He asked if I {o:was using} it.\nОн спросил, пользуюсь ли я им."
    ],
    [
     "\"Do you {b:like} it?\"",
     "He asked if I {o:liked} it.\nОн спросил, нравится ли мне это."
    ],
    [
     "\"Have you {b:finished}?\"\n\"Did you {b:finish}?\"",
     "She asked if I {o:had finished}.\nОна спросила, закончил ли я."
    ],
    [
     "\"Will you {b:help} me?\"",
     "She asked if I {o:would help} her.\nОна спросила, помогу ли я ей."
    ]
   ]
  },
  "tables": [
   {
    "title": "Местоимения и слова времени",
    "head": [
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "{b:you}, {b:your}",
      "{o:I}, {o:my} / {o:he}, {o:his}… — смотря кого спросили"
     ],
     [
      "{b:today}, {b:tonight}, {b:now}",
      "{o:that day}, {o:that night}, {o:then}"
     ],
     [
      "{b:tomorrow}, {b:next week}",
      "{o:the next day}, {o:the following week}"
     ],
     [
      "{b:yesterday}, {b:last week}, {b:ago}",
      "{o:the day before}, {o:the week before}, {o:before}"
     ]
    ]
   },
   {
    "title": "Чем начать",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{p:asked} (me)",
      "She asked me where I lived.\nОна спросила меня, где я живу."
     ],
     [
      "{p:wanted to know}",
      "He wanted to know if I had a laptop.\nОн хотел узнать, есть ли у меня ноутбук."
     ],
     [
      "{p:wondered}",
      "I wondered why the screen was black.\nМне было интересно, почему экран чёрный."
     ],
     [
      "{p:inquired}\n(официально)",
      "The man inquired when the shop opened.\nМужчина осведомился, когда открывается магазин."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She asked if I have finished.",
    "good": "She asked if I had finished.",
    "why": "have finished → *had finished*."
   },
   {
    "bad": "He asked what I will do tomorrow.",
    "good": "He asked what I would do the next day.",
    "why": "will → *would*, tomorrow → *the next day*."
   },
   {
    "bad": "She wanted to know where did I live.",
    "good": "She wanted to know where I lived.",
    "why": "Без did, порядок прямой."
   }
  ],
  "remember": "Глагол — на шаг в прошлое: is → {o:was}, like → {o:liked}, did / have done → {o:had done}, will → {o:would}. Начать можно с {p:asked}, {p:wanted to know}, {p:wondered}, {p:inquired}.",
  "note": "Did you…? можно пересказать и с had done, и с простым прошедшим: asked if I *had bought* it / if I *bought* it. После wanted to know, wondered, inquired тоже нет «?» в конце.",
  "examples": [
   {
    "en": "\"Have you charged your phone?\" → Mum asked if I had charged my phone.",
    "ru": "Мама спросила, зарядил ли я телефон."
   },
   {
    "en": "\"What will you do tomorrow?\" → Kate asked me what I would do the next day.",
    "ru": "Кейт спросила, что я буду делать завтра."
   },
   {
    "en": "\"Where were you yesterday?\" → Dad wanted to know where I had been the day before.",
    "ru": "Папа хотел узнать, где я был накануне."
   },
   {
    "en": "\"How does this robot work?\" → Dan wondered how the robot worked.",
    "ru": "Дэну было интересно, как работает этот робот."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "q": "\"Have you finished your project?\" Mr Harris asked me. → Mr Harris asked me if I ___ my project.",
     "opts": [
      {
       "t": "had finished",
       "ok": true,
       "why": "have finished → *had finished*: время сдвигается на шаг в прошлое."
      },
      {
       "t": "have finished",
       "why": "После asked время сдвигается: have finished → *had finished*."
      },
      {
       "t": "has finished",
       "why": "С I не бывает has, и время не сдвинуто. Нужно *had finished*."
      }
     ],
     "retry": {
      "q": "\"Have you seen my headphones?\" Laura asked us. → Laura asked us if we ___ her headphones.",
      "opts": [
       {
        "t": "had seen",
        "ok": true,
        "why": "have seen → *had seen*: время сдвигается на шаг в прошлое."
       },
       {
        "t": "have seen",
        "why": "После asked время сдвигается: have seen → *had seen*."
       },
       {
        "t": "will see",
        "why": "В вопросе было have seen, а не will. Нужно *had seen*."
       }
      ]
     }
    },
    {
     "q": "\"What will you do tomorrow?\" Kate asked me. → Kate asked me what I would do ___.",
     "opts": [
      {
       "t": "the next day",
       "ok": true,
       "why": "tomorrow → *the next day*."
      },
      {
       "t": "tomorrow",
       "why": "Слова времени при пересказе сдвигаются: tomorrow → *the next day*."
      },
      {
       "t": "the day before",
       "why": "*the day before* — это вместо yesterday. tomorrow → *the next day*."
      }
     ],
     "retry": {
      "q": "\"Where were you yesterday?\" Dad asked me. → Dad asked me where I had been ___.",
      "opts": [
       {
        "t": "the day before",
        "ok": true,
        "why": "yesterday → *the day before*."
       },
       {
        "t": "yesterday",
        "why": "Слова времени при пересказе сдвигаются: yesterday → *the day before*."
       },
       {
        "t": "the next day",
        "why": "*the next day* — это вместо tomorrow. yesterday → *the day before*."
       }
      ]
     }
    },
    {
     "q": "Steve ___ if the shop sold second-hand laptops.",
     "opts": [
      {
       "t": "wanted to know",
       "ok": true,
       "why": "*wanted to know* — «хотел узнать»: так можно начать пересказ вопроса."
      },
      {
       "t": "told",
       "why": "*told* вводит утверждение или просьбу, а не вопрос. Нужно *wanted to know* (или asked)."
      },
      {
       "t": "said",
       "why": "*said* вводит утверждение, а не вопрос. Нужно *wanted to know* (или asked)."
      }
     ],
     "retry": {
      "q": "Emma ___ where the new IT teacher was from.",
      "opts": [
       {
        "t": "wondered",
        "ok": true,
        "why": "*wondered* — «ей было интересно»: так можно начать пересказ вопроса."
       },
       {
        "t": "told",
        "why": "*told* вводит утверждение или просьбу, а не вопрос. Нужно *wondered* (или asked)."
       },
       {
        "t": "said",
        "why": "*said* вводит утверждение, а не вопрос. Нужно *wondered* (или asked)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слова времени",
   "say": "Соедини слово из вопроса с тем, чем его заменят при пересказе.",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "pairs": [
      {
       "l": "today",
       "r": "that day",
       "why": "today → that day."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "tomorrow → the next day."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "yesterday → the day before."
      },
      {
       "l": "now",
       "r": "then",
       "why": "now → then."
      },
      {
       "l": "here",
       "r": "there",
       "why": "here → there."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "this week",
        "r": "that week",
        "why": "this week → that week."
       },
       {
        "l": "next week",
        "r": "the following week",
        "why": "next week → the following week."
       },
       {
        "l": "last week",
        "r": "the week before",
        "why": "last week → the week before."
       },
       {
        "l": "two days ago",
        "r": "two days before",
        "why": "ago → before."
       },
       {
        "l": "tonight",
        "r": "that night",
        "why": "tonight → that night."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол в нужной форме (1–2 слова).",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "q": "\"Are you using the computer?\" → My sister asked if I ___ the computer.",
     "answers": [
      "was using"
     ],
     "why": "am using → *was using*.",
     "wrong": [
      {
       "a": [
        "am using"
       ],
       "why": "После asked время сдвигается: am using → *was using*."
      },
      {
       "a": [
        "were using"
       ],
       "why": "С I — was: *was using*."
      },
      {
       "a": [
        "used",
        "use"
       ],
       "why": "В вопросе было «прямо сейчас» (are using) — сохраняем: *was using*."
      }
     ],
     "other": "am / is / are + -ing → was / were + -ing.",
     "retry": {
      "q": "\"Is it raining?\" → Mum asked if it ___.",
      "answers": [
       "was raining"
      ],
      "why": "is raining → *was raining*.",
      "wrong": [
       {
        "a": [
         "is raining"
        ],
        "why": "После asked время сдвигается: is raining → *was raining*."
       },
       {
        "a": [
         "were raining"
        ],
        "why": "С it — was: *was raining*."
       },
       {
        "a": [
         "rained",
         "rains"
        ],
        "why": "В вопросе было «прямо сейчас» (is raining) — сохраняем: *was raining*."
       }
      ],
      "other": "am / is / are + -ing → was / were + -ing."
     }
    },
    {
     "q": "\"Did you download the app?\" → Mark asked me if I ___ the app.",
     "answers": [
      "had downloaded",
      "downloaded"
     ],
     "why": "did download → *had downloaded* (можно и downloaded).",
     "wrong": [
      {
       "a": [
        "did download",
        "did downloaded"
       ],
       "why": "did при пересказе пропадает: *had downloaded*."
      },
      {
       "a": [
        "download",
        "downloads"
       ],
       "why": "Вопрос был о прошлом. Нужно *had downloaded*."
      },
      {
       "a": [
        "have downloaded"
       ],
       "why": "После asked — had, а не have: *had downloaded*."
      }
     ],
     "other": "Did you…? → had + V3 (или прошедшее).",
     "retry": {
      "q": "\"Did you call Grandma?\" → Mum asked me if I ___ Grandma.",
      "answers": [
       "had called",
       "called"
      ],
      "why": "did call → *had called* (можно и called).",
      "wrong": [
       {
        "a": [
         "did call",
         "did called"
        ],
        "why": "did при пересказе пропадает: *had called*."
       },
       {
        "a": [
         "call",
         "calls"
        ],
        "why": "Вопрос был о прошлом. Нужно *had called*."
       },
       {
        "a": [
         "have called"
        ],
        "why": "После asked — had, а не have: *had called*."
       }
      ],
      "other": "Did you…? → had + V3 (или прошедшее)."
     }
    },
    {
     "q": "\"Will you lend me your tablet?\" → Kate asked me if I ___ her my tablet.",
     "answers": [
      "would lend"
     ],
     "why": "will → *would*: would lend.",
     "wrong": [
      {
       "a": [
        "will lend"
       ],
       "why": "После asked will → *would*: would lend."
      },
      {
       "a": [
        "lend",
        "lent"
       ],
       "why": "В вопросе было will — при пересказе *would lend*."
      }
     ],
     "other": "will → would.",
     "retry": {
      "q": "\"Will the shop be open?\" → Dad wondered if the shop ___ open.",
      "answers": [
       "would be"
      ],
      "why": "will → *would*: would be.",
      "wrong": [
       {
        "a": [
         "will be"
        ],
        "why": "После wondered will → *would*: would be."
       },
       {
        "a": [
         "was",
         "is"
        ],
        "why": "В вопросе было will — при пересказе *would be*."
       }
      ],
      "other": "will → would."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собеседование",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "names": [
      "Emma",
      "Mark"
     ],
     "scene": "Марк ходил на собеседование: летом он хочет поработать в компьютерном магазине. Эмма расспрашивает его.",
     "lines": [
      {
       "who": 0,
       "t": "How was your interview at the computer shop?"
      },
      {
       "who": 1,
       "t": "Fine! First the manager asked me how old ___.",
       "opts": [
        {
         "t": "I was",
         "ok": true,
         "why": "Прямой порядок и сдвиг: *I was*."
        },
        {
         "t": "am I",
         "why": "Это порядок вопроса, и время не сдвинуто. Нужно *I was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then she wanted to know if I ___ in a shop before.",
       "opts": [
        {
         "t": "had worked",
         "ok": true,
         "why": "Have you worked…? → *had worked*."
        },
        {
         "t": "have worked",
         "why": "После wanted to know время сдвигается: *had worked*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What else did she ask?"
      },
      {
       "who": 1,
       "t": "She asked what ___ favourite gadget was.",
       "opts": [
        {
         "t": "my",
         "ok": true,
         "why": "Спрашивали меня — пересказываю от себя: your → *my*."
        },
        {
         "t": "your",
         "why": "your при пересказе меняется: Марк говорит о себе — *my*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And she wondered if I ___ able to work on Saturdays.",
       "opts": [
        {
         "t": "would be",
         "ok": true,
         "why": "Will you be…? → *would be*."
        },
        {
         "t": "will be",
         "why": "После wondered will → *would*: would be."
        }
       ]
      }
     ],
     "why": "Время сдвигается на шаг в прошлое, your → my, порядок прямой.",
     "retry": {
      "names": [
       "Dan",
       "Laura"
      ],
      "scene": "Лора показала бабушке свой новый телефон. Дэн спрашивает, что бабушка о нём спрашивала.",
      "lines": [
       {
        "who": 0,
        "t": "Did your grandma like your new phone?"
       },
       {
        "who": 1,
        "t": "Yes! She asked me where I ___ it.",
        "opts": [
         {
          "t": "had bought",
          "ok": true,
          "why": "Where did you buy…? → *had bought*."
         },
         {
          "t": "have bought",
          "why": "После asked — had, а не have: *had bought*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She wanted to know if it ___ take good photos.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Can it…? → *could*."
         },
         {
          "t": "can",
          "why": "После wanted to know can → *could*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did she ask anything else?"
       },
       {
        "who": 1,
        "t": "She asked if I ___ show her how to use it.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Will you show me…? → *would*."
         },
         {
          "t": "will",
          "why": "После asked will → *would*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And she wondered why young people ___ so much time on their phones.",
        "opts": [
         {
          "t": "spent",
          "ok": true,
          "why": "Why do young people spend…? → прямой порядок и сдвиг: *spent*."
         },
         {
          "t": "did they spend",
          "why": "Это порядок вопроса. При пересказе: why young people *spent*."
         }
        ]
       }
      ],
      "why": "Время сдвигается на шаг в прошлое, порядок прямой."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи вопрос",
   "say": "Перепиши в косвенной речи. Поменяй время, местоимения и слова времени.",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "src": "\"Where did you buy your laptop?\" Steve asked me.",
     "task": "Начни так: Steve asked me …",
     "answers": [
      "Steve asked me where I had bought my laptop.",
      "Steve asked me where I bought my laptop."
     ],
     "why": "did buy → *had bought*; you → I, your → my; порядок прямой.",
     "wrong": [
      {
       "a": [
        "Steve asked me where did I buy my laptop.",
        "Steve asked me where had I bought my laptop."
       ],
       "why": "Это порядок вопроса. Нужно: where *I had bought*."
      },
      {
       "a": [
        "Steve asked me where I had bought your laptop."
       ],
       "why": "your меняется: спрашивали меня — *my* laptop."
      }
     ],
     "other": "where + кто + had + V3.",
     "retry": {
      "src": "\"Where did you find your phone?\" Mum asked me.",
      "task": "Начни так: Mum asked me …",
      "answers": [
       "Mum asked me where I had found my phone.",
       "Mum asked me where I found my phone."
      ],
      "why": "did find → *had found*; you → I, your → my; порядок прямой.",
      "wrong": [
       {
        "a": [
         "Mum asked me where did I find my phone.",
         "Mum asked me where had I found my phone."
        ],
        "why": "Это порядок вопроса. Нужно: where *I had found*."
       },
       {
        "a": [
         "Mum asked me where I had found your phone."
        ],
        "why": "your меняется: спрашивали меня — *my* phone."
       }
      ],
      "other": "where + кто + had + V3."
     }
    },
    {
     "src": "\"Are you coming to the computer club tomorrow?\" Mark asked Kate.",
     "task": "Начни так: Mark asked Kate …",
     "answers": [
      "Mark asked Kate if she was coming to the computer club the next day.",
      "Mark asked Kate whether she was coming to the computer club the next day.",
      "Mark asked Kate if she was coming to the computer club the following day.",
      "Mark asked Kate whether she was coming to the computer club the following day."
     ],
     "why": "are coming → *was coming*; you → *she*; tomorrow → *the next day*.",
     "wrong": [
      {
       "a": [
        "Mark asked Kate if she was coming to the computer club tomorrow.",
        "Mark asked Kate whether she was coming to the computer club tomorrow."
       ],
       "why": "tomorrow при пересказе → *the next day*."
      },
      {
       "a": [
        "Mark asked Kate if she is coming to the computer club the next day.",
        "Mark asked Kate if you were coming to the computer club the next day."
       ],
       "why": "Нужно: she *was* coming (you → she, are → was)."
      }
     ],
     "other": "if + кто + was / were + -ing; tomorrow → the next day.",
     "retry": {
      "src": "\"Are you working today?\" Dad asked Mum.",
      "task": "Начни так: Dad asked Mum …",
      "answers": [
       "Dad asked Mum if she was working that day.",
       "Dad asked Mum whether she was working that day."
      ],
      "why": "are working → *was working*; you → *she*; today → *that day*.",
      "wrong": [
       {
        "a": [
         "Dad asked Mum if she was working today.",
         "Dad asked Mum whether she was working today."
        ],
        "why": "today при пересказе → *that day*."
       },
       {
        "a": [
         "Dad asked Mum if she is working that day.",
         "Dad asked Mum if you were working that day."
        ],
        "why": "Нужно: she *was* working (you → she, are → was)."
       }
      ],
      "other": "if + кто + was / were + -ing; today → that day."
     }
    },
    {
     "src": "\"What time does the museum open?\" Emma wondered.",
     "task": "Начни так: Emma wondered …",
     "answers": [
      "Emma wondered what time the museum opened."
     ],
     "why": "does open → *opened*; порядок прямой.",
     "wrong": [
      {
       "a": [
        "Emma wondered what time did the museum open.",
        "Emma wondered what time does the museum open."
       ],
       "why": "Это порядок вопроса. Нужно: what time *the museum opened*."
      },
      {
       "a": [
        "Emma wondered what time the museum opens."
       ],
       "why": "После wondered время сдвигается: opens → *opened*."
      }
     ],
     "other": "what time + что + глагол в прошедшем.",
     "retry": {
      "src": "\"How does this robot work?\" Dan wanted to know.",
      "task": "Начни так: Dan wanted to know …",
      "answers": [
       "Dan wanted to know how the robot worked.",
       "Dan wanted to know how that robot worked."
      ],
      "why": "does work → *worked*; this → the / that; порядок прямой.",
      "wrong": [
       {
        "a": [
         "Dan wanted to know how did the robot work.",
         "Dan wanted to know how does this robot work."
        ],
        "why": "Это порядок вопроса. Нужно: how *the robot worked*."
       },
       {
        "a": [
         "Dan wanted to know how the robot works.",
         "Dan wanted to know how this robot works."
        ],
        "why": "После wanted to know время сдвигается: works → *worked*."
       }
      ],
      "other": "how + что + глагол в прошедшем."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "q": "Какой глагол НЕ подходит, чтобы пересказать вопрос?",
     "cards": [
      {
       "t": "asked",
       "why": "Подходит: asked if / where…"
      },
      {
       "t": "wanted to know",
       "why": "Подходит: wanted to know if / where…"
      },
      {
       "t": "wondered",
       "why": "Подходит: wondered if / why…"
      },
      {
       "t": "inquired",
       "why": "Подходит: inquired when / if… (официально)."
      },
      {
       "t": "told",
       "ok": true,
       "why": "Лишнее: told вводит утверждение или просьбу (told me that…, told me to…), а не вопрос."
      }
     ],
     "why": "Вопрос пересказывают с asked, wanted to know, wondered, inquired.",
     "retry": {
      "q": "Каким глаголом НЕЛЬЗЯ начать пересказ вопроса?",
      "cards": [
       {
        "t": "asked me",
        "why": "Подходит: asked me if / where…"
       },
       {
        "t": "inquired",
        "why": "Подходит: inquired when / if… (официально)."
       },
       {
        "t": "wondered",
        "why": "Подходит: wondered if / why…"
       },
       {
        "t": "wanted to know",
        "why": "Подходит: wanted to know if / where…"
       },
       {
        "t": "said to me",
        "ok": true,
        "why": "Лишнее: said вводит утверждение, а не вопрос."
       }
      ],
      "why": "Вопрос пересказывают с asked, wanted to know, wondered, inquired."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "s": "She asked me if I have finished my essay.",
     "bad": 5,
     "fix": [
      "had"
     ],
     "why": "have finished → *had finished*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После asked — *had*."
      }
     ],
     "pick": {
      "6": "finished стоит правильно: had + V3.",
      "1": "asked стоит правильно."
     },
     "retry": {
      "s": "He asked me if I have seen his charger.",
      "bad": 5,
      "fix": [
       "had"
      ],
      "why": "have seen → *had seen*.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "После asked — *had*."
       }
      ],
      "pick": {
       "6": "seen стоит правильно: had + V3.",
       "7": "his стоит правильно: это его зарядка."
      }
     }
    },
    {
     "s": "Mark asked me what I will do at the weekend.",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "will → *would*.",
     "wrong": [
      {
       "a": [
        "shall"
       ],
       "why": "После asked will → *would*."
      }
     ],
     "pick": {
      "3": "what стоит правильно: вопросительное слово сохраняется.",
      "6": "do стоит правильно: would + глагол."
     },
     "retry": {
      "s": "Kate wondered when the new phone will come out.",
      "bad": 6,
      "fix": [
       "would"
      ],
      "why": "will → *would*.",
      "wrong": [
       {
        "a": [
         "shall"
        ],
        "why": "После wondered will → *would*."
       }
      ],
      "pick": {
       "2": "when стоит правильно: вопросительное слово сохраняется.",
       "7": "come стоит правильно: would + глагол."
      }
     }
    },
    {
     "s": "Steve asked if I was free tomorrow.",
     "bad": 6,
     "fix": [
      "the next day",
      "the following day"
     ],
     "why": "tomorrow → *the next day*.",
     "wrong": [
      {
       "a": [
        "the day before",
        "yesterday"
       ],
       "why": "Это о прошлом. tomorrow → *the next day*."
      }
     ],
     "pick": {
      "4": "was стоит правильно: время сдвинуто.",
      "5": "free стоит правильно."
     },
     "retry": {
      "s": "Dad asked me where I had been yesterday.",
      "bad": 7,
      "fix": [
       "the day before",
       "the previous day"
      ],
      "why": "yesterday → *the day before*.",
      "wrong": [
       {
        "a": [
         "the next day",
         "tomorrow"
        ],
        "why": "Это о будущем. yesterday → *the day before*."
       }
      ],
      "pick": {
       "5": "had стоит правильно: Where were you…? → had been.",
       "6": "been стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как сдвинется время?",
   "say": "Разложи вопросы: какая форма глагола будет в пересказе?",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "cols": [
      "was / were",
      "had + V3",
      "would"
     ],
     "why": "am / is / are → was / were; have done, did → had done; will → would.",
     "cards": [
      {
       "t": "Are you ready?",
       "c": 0,
       "why": "are → asked if I *was* ready."
      },
      {
       "t": "Is it working?",
       "c": 0,
       "why": "is working → asked if it *was* working."
      },
      {
       "t": "Have you charged it?",
       "c": 1,
       "why": "have charged → asked if I *had charged* it."
      },
      {
       "t": "Did you send it?",
       "c": 1,
       "why": "did send → asked if I *had sent* it."
      },
      {
       "t": "Will you come?",
       "c": 2,
       "why": "will → asked if I *would* come."
      },
      {
       "t": "Will it rain?",
       "c": 2,
       "why": "will → asked if it *would* rain."
      }
     ],
     "retry": {
      "cols": [
       "was / were",
       "had + V3",
       "would"
      ],
      "why": "am / is / are → was / were; have done, did → had done; will → would.",
      "cards": [
       {
        "t": "Is she online?",
        "c": 0,
        "why": "is → asked if she *was* online."
       },
       {
        "t": "Are they playing?",
        "c": 0,
        "why": "are playing → asked if they *were* playing."
       },
       {
        "t": "Has he called?",
        "c": 1,
        "why": "has called → asked if he *had called*."
       },
       {
        "t": "Did they win?",
        "c": 1,
        "why": "did win → asked if they *had won*."
       },
       {
        "t": "Will you help me?",
        "c": 2,
        "why": "will → asked if I *would* help."
       },
       {
        "t": "Will it work?",
        "c": 2,
        "why": "will → asked if it *would* work."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "q": "Правильно ли пересказан вопрос?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Время — на шаг в прошлое, слова времени сдвигаются, порядок прямой.",
     "rows": [
      {
       "s": "\"Have you eaten?\" → She asked if I had eaten.",
       "ok": true,
       "why": "have eaten → had eaten. Верно.",
       "brief": "had + V3."
      },
      {
       "s": "\"Will you call me?\" → He asked if I will call him.",
       "ok": false,
       "why": "will → *would*: He asked if I would call him.",
       "brief": "will → would."
      },
      {
       "s": "\"Is it here?\" → She wondered if it was there.",
       "ok": true,
       "why": "is → was, here → there. Верно.",
       "brief": "here → there."
      },
      {
       "s": "\"Where are you now?\" → He asked where I was now.",
       "ok": false,
       "why": "now → *then*: He asked where I was then.",
       "brief": "now → then."
      },
      {
       "s": "\"Do you like it?\" → She wanted to know if I liked it.",
       "ok": true,
       "why": "do like → liked. Верно.",
       "brief": "like → liked."
      }
     ],
     "retry": {
      "q": "Правильно ли пересказан вопрос?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Время — на шаг в прошлое, слова времени сдвигаются, порядок прямой.",
      "rows": [
       {
        "s": "\"Can you swim?\" → He asked if I could swim.",
        "ok": true,
        "why": "can → could. Верно.",
        "brief": "can → could."
       },
       {
        "s": "\"Did you see it yesterday?\" → She asked if I had seen it yesterday.",
        "ok": false,
        "why": "yesterday → *the day before*: She asked if I had seen it the day before.",
        "brief": "yesterday → the day before."
       },
       {
        "s": "\"Are you busy?\" → Dad wondered if I was busy.",
        "ok": true,
        "why": "are → was. Верно.",
        "brief": "are → was."
       },
       {
        "s": "\"What have you done?\" → Mum asked what had I done.",
        "ok": false,
        "why": "Порядок прямой: Mum asked what *I had* done.",
        "brief": "what I had done."
       },
       {
        "s": "\"Will it be cold tomorrow?\" → He asked if it would be cold the next day.",
        "ok": true,
        "why": "will → would, tomorrow → the next day. Верно.",
        "brief": "would, the next day."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "После asked / wanted to know / wondered / inquired всё сдвигается «на шаг в прошлое»: is → *was*, like → *liked*, did / have done → *had done*, will → *would*. you → I / he / she…, today → *that day*, tomorrow → *the next day*, yesterday → *the day before*. Порядок слов прямой.",
   "items": [
    {
     "ru": "Она хотела узнать, где я купил телефон.",
     "words": [
      "she",
      "wanted",
      "to",
      "know",
      "where",
      "I",
      "had",
      "bought",
      "my",
      "phone"
     ],
     "extra": [
      "did"
     ],
     "answer": "She wanted to know where I had bought my phone.",
     "why": "Where did you buy…? → where I *had bought*.",
     "extraWhy": {
      "did": "did при пересказе пропадает."
     },
     "other": "wanted to know + where + кто + had + V3.",
     "retry": {
      "ru": "Он хотел узнать, где мы были накануне.",
      "words": [
       "he",
       "wanted",
       "to",
       "know",
       "where",
       "we",
       "had",
       "been",
       "the",
       "day",
       "before"
      ],
      "extra": [
       "yesterday"
      ],
      "answer": "He wanted to know where we had been the day before.",
      "why": "Where were you yesterday? → where we *had been the day before*.",
      "extraWhy": {
       "yesterday": "yesterday при пересказе → the day before."
      },
      "other": "wanted to know + where + кто + had + V3."
     }
    },
    {
     "ru": "Администратор поинтересовался, почему я опоздал.",
     "words": [
      "the",
      "receptionist",
      "inquired",
      "why",
      "I",
      "was",
      "late"
     ],
     "extra": [
      "am"
     ],
     "answer": "The receptionist inquired why I was late.",
     "why": "Why are you late? → inquired why I *was* late.",
     "extraWhy": {
      "am": "После inquired время сдвигается: am → was."
     },
     "other": "inquired + why + кто + глагол.",
     "retry": {
      "ru": "Кейт гадала, работает ли вайфай.",
      "words": [
       "Kate",
       "wondered",
       "if",
       "the",
       "Wi-Fi",
       "was",
       "working"
      ],
      "extra": [
       "is"
      ],
      "answer": "Kate wondered if the Wi-Fi was working.",
      "why": "Is the Wi-Fi working? → wondered if the Wi-Fi *was* working.",
      "extraWhy": {
       "is": "После wondered время сдвигается: is → was."
      },
      "other": "wondered if + что + глагол."
     }
    }
   ]
  }
 ]
};
