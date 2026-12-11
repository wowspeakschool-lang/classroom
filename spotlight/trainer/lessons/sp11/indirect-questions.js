/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-indirect-questions",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported questions / Indirect questions",
 "title": "Could you tell me…? I wonder…: косвенные вопросы",
 "video": "10+/10+/Indirect Questions+Neighbours/Webinar 10+ 09.10 Indirect questions+Neighbours.mp4",
 "memo": {
  "rule": "Вежливо спрашиваем — начинаем с {b:Could you tell me…? / Do you know…?}, а дальше порядок как в *утверждении*: кто + глагол. После {p:I wonder / I want to know / I doubt} порядок тот же, но в конце — *точка*.",
  "table": {
   "head": [
    "Прямой вопрос",
    "Косвенный вопрос"
   ],
   "rows": [
    [
     "Where {r:is} the station?\nГде вокзал?",
     "{b:Could you tell me} where the station {g:is}?\nНе подскажете, где вокзал?"
    ],
    [
     "What time {r:does} the show {r:start}?\nВо сколько начинается шоу?",
     "{b:Do you know} what time the show {g:starts}?\nВы не знаете, во сколько начинается шоу?"
    ],
    [
     "Why {r:did} she {r:leave}?\nПочему она ушла?",
     "{p:I wonder} why she {g:left}.\nИнтересно, почему она ушла."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что в конце: ? или точка",
    "head": [
     "",
     "Начало фразы"
    ],
    "rows": [
     [
      "В конце {b:?}\n(спрашиваем)",
      "Could you tell me…\nCan you tell me…\nDo you know…"
     ],
     [
      "В конце {o:точка}\n(сообщаем)",
      "I wonder… — Интересно…\nI want to know… — Хочу знать…\nI doubt… — Сомневаюсь…"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Could you tell me where is the bank?",
    "good": "Could you tell me where the bank is?",
    "why": "После where — сначала *что*, потом глагол."
   },
   {
    "bad": "Do you know what time does the bus leave?",
    "good": "Do you know what time the bus leaves?",
    "why": "does исчезает, а глагол получает *-s*."
   },
   {
    "bad": "I wonder where she lives?",
    "good": "I wonder where she lives.",
    "why": "После I wonder — *точка*."
   }
  ],
  "remember": "do / does / did *исчезают*: does she live → she {g:lives}, did he go → he {g:went}. Порядок: вопросительное слово + *кто* + глагол.",
  "note": "Если в вопросе нет вопросительного слова (Can I…? Is he…?), ставим {b:if}: I wonder {b:if} I can come. — Интересно, можно ли мне прийти.",
  "examples": [
   {
    "en": "Could you tell me where the radio station is?",
    "ru": "Не подскажете, где радиостанция?"
   },
   {
    "en": "Do you know what this word means?",
    "ru": "Вы не знаете, что значит это слово?"
   },
   {
    "en": "I wonder who sent me this message.",
    "ru": "Интересно, кто прислал мне это сообщение."
   },
   {
    "en": "I doubt if he knows the answer.",
    "ru": "Сомневаюсь, что он знает ответ."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "В косвенном вопросе — порядок как в утверждении: *кто/что* + глагол. do / does / did исчезают, глагол сам показывает -s или прошедшее время.",
   "items": [
    {
     "q": "Excuse me, could you tell me where ___?",
     "opts": [
      {
       "t": "the radio station is",
       "ok": true,
       "why": "Порядок как в утверждении: сначала что (the radio station), потом глагол (is)."
      },
      {
       "t": "is the radio station",
       "why": "Это порядок прямого вопроса. В косвенном — сначала the radio station, потом is."
      },
      {
       "t": "the radio station",
       "why": "Без глагола нельзя: where the radio station *is*."
      }
     ],
     "retry": {
      "q": "Excuse me, do you know where ___?",
      "opts": [
       {
        "t": "the nearest phone shop is",
        "ok": true,
        "why": "Порядок как в утверждении: сначала что (the nearest phone shop), потом глагол (is)."
       },
       {
        "t": "is the nearest phone shop",
        "why": "Это порядок прямого вопроса. В косвенном — сначала the nearest phone shop, потом is."
       },
       {
        "t": "the nearest phone shop",
        "why": "Без глагола нельзя: where the nearest phone shop *is*."
       }
      ]
     }
    },
    {
     "q": "Do you know what time the news ___ on Channel 4?",
     "opts": [
      {
       "t": "starts",
       "ok": true,
       "why": "does исчезает, но -s остаётся у глагола: the news *starts* (news — it)."
      },
      {
       "t": "does start",
       "why": "В косвенном вопросе does не нужен: the news *starts*."
      },
      {
       "t": "start",
       "why": "does исчез, но -s переходит к глаголу: the news *starts*."
      }
     ],
     "retry": {
      "q": "Could you tell me how often the bus ___ to the TV centre?",
      "opts": [
       {
        "t": "goes",
        "ok": true,
        "why": "does исчезает, но -s остаётся у глагола: the bus *goes*."
       },
       {
        "t": "does go",
        "why": "В косвенном вопросе does не нужен: the bus *goes*."
       },
       {
        "t": "go",
        "why": "does исчез, но -s переходит к глаголу: the bus *goes*."
       }
      ]
     }
    },
    {
     "q": "I wonder when Max ___ me that message.",
     "opts": [
      {
       "t": "sent",
       "ok": true,
       "why": "did исчезает, прошедшее время показывает сам глагол: *sent*."
      },
      {
       "t": "did send",
       "why": "В косвенном вопросе did не нужен: Max *sent*."
      },
      {
       "t": "send",
       "why": "did исчез — значит, прошедшее время показывает глагол: *sent*."
      }
     ],
     "retry": {
      "q": "I want to know where Kate ___ her new phone.",
      "opts": [
       {
        "t": "bought",
        "ok": true,
        "why": "did исчезает, прошедшее время показывает сам глагол: *bought*."
       },
       {
        "t": "did buy",
        "why": "В косвенном вопросе did не нужен: Kate *bought*."
       },
       {
        "t": "buy",
        "why": "did исчез — значит, прошедшее время показывает глагол: *bought*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вопросительный знак или точка?",
   "say": "Какой знак нужен в конце? Разложи по столбикам.",
   "hint": "Could you tell me / Can you tell me / Do you know — *?*. I wonder / I want to know / I doubt — *точка*.",
   "items": [
    {
     "cols": [
      "В конце ?",
      "В конце точка"
     ],
     "cards": [
      {
       "t": "Could you tell me where the studio is",
       "c": 0,
       "why": "Could you tell me… — спрашиваем: *?*."
      },
      {
       "t": "Do you know when the film starts",
       "c": 0,
       "why": "Do you know… — спрашиваем: *?*."
      },
      {
       "t": "Can you tell me how much this costs",
       "c": 0,
       "why": "Can you tell me… — спрашиваем: *?*."
      },
      {
       "t": "I wonder who sent this letter",
       "c": 1,
       "why": "I wonder… — «интересно…»: *точка*."
      },
      {
       "t": "I want to know why you're late",
       "c": 1,
       "why": "I want to know… — «хочу знать…»: *точка*."
      },
      {
       "t": "I doubt if he speaks Welsh",
       "c": 1,
       "why": "I doubt… — «сомневаюсь…»: *точка*."
      }
     ],
     "why": "Could you tell me / Can you tell me / Do you know — это вопрос, ставим ?. I wonder / I want to know / I doubt — утверждение, ставим точку.",
     "retry": {
      "cols": [
       "В конце ?",
       "В конце точка"
      ],
      "cards": [
       {
        "t": "Do you know what this word means",
        "c": 0,
        "why": "Do you know… — спрашиваем: *?*."
       },
       {
        "t": "Could you tell me how this phone works",
        "c": 0,
        "why": "Could you tell me… — спрашиваем: *?*."
       },
       {
        "t": "Can you tell me where I can buy a ticket",
        "c": 0,
        "why": "Can you tell me… — спрашиваем: *?*."
       },
       {
        "t": "I wonder what aliens look like",
        "c": 1,
        "why": "I wonder… — «интересно…»: *точка*."
       },
       {
        "t": "I want to know who broke the window",
        "c": 1,
        "why": "I want to know… — «хочу знать…»: *точка*."
       },
       {
        "t": "I doubt if she knows the answer",
        "c": 1,
        "why": "I doubt… — «сомневаюсь…»: *точка*."
       }
      ],
      "why": "Could you tell me / Can you tell me / Do you know — это вопрос, ставим ?. I wonder / I want to know / I doubt — утверждение, ставим точку."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Спроси вежливо",
   "say": "Перепиши вопрос, начав с данных слов.",
   "hint": "После вопросительного слова — *кто* + глагол. do / does / did убираем: глагол сам получает -s или вторую форму.",
   "items": [
    {
     "src": "Where is the library?",
     "task": "Начни так: Could you tell me …",
     "answers": [
      "Could you tell me where the library is?"
     ],
     "why": "Порядок как в утверждении: where + *the library is*.",
     "wrong": [
      {
       "a": [
        "Could you tell me where is the library?"
       ],
       "why": "Это порядок прямого вопроса. Нужно: where the library *is*."
      }
     ],
     "other": "Нужно: Could you tell me where the library is?",
     "retry": {
      "src": "Where is the bus stop?",
      "task": "Начни так: Could you tell me …",
      "answers": [
       "Could you tell me where the bus stop is?"
      ],
      "why": "Порядок как в утверждении: where + *the bus stop is*.",
      "wrong": [
       {
        "a": [
         "Could you tell me where is the bus stop?"
        ],
        "why": "Это порядок прямого вопроса. Нужно: where the bus stop *is*."
       }
      ],
      "other": "Нужно: Could you tell me where the bus stop is?"
     }
    },
    {
     "src": "When does the concert start?",
     "task": "Начни так: Do you know …",
     "answers": [
      "Do you know when the concert starts?"
     ],
     "why": "does исчезает, -s у глагола: when the concert *starts*.",
     "wrong": [
      {
       "a": [
        "Do you know when does the concert start?"
       ],
       "why": "does в косвенном вопросе не нужен: when the concert starts."
      },
      {
       "a": [
        "Do you know when the concert start?"
       ],
       "why": "does исчез, но -s переходит к глаголу: the concert *starts*."
      }
     ],
     "other": "Нужно: Do you know when the concert starts?",
     "retry": {
      "src": "What time does the museum open?",
      "task": "Начни так: Do you know …",
      "answers": [
       "Do you know what time the museum opens?"
      ],
      "why": "does исчезает, -s у глагола: what time the museum *opens*.",
      "wrong": [
       {
        "a": [
         "Do you know what time does the museum open?"
        ],
        "why": "does в косвенном вопросе не нужен: what time the museum opens."
       },
       {
        "a": [
         "Do you know what time the museum open?"
        ],
        "why": "does исчез, но -s переходит к глаголу: the museum *opens*."
       }
      ],
      "other": "Нужно: Do you know what time the museum opens?"
     }
    },
    {
     "src": "Why did she leave the party?",
     "task": "Начни так: I wonder …",
     "answers": [
      "I wonder why she left the party."
     ],
     "why": "did исчезает, глагол во второй форме: why she *left*.",
     "wrong": [
      {
       "a": [
        "I wonder why did she leave the party."
       ],
       "why": "did в косвенном вопросе не нужен: why she left."
      },
      {
       "a": [
        "I wonder why she leave the party.",
        "I wonder why she leaves the party."
       ],
       "why": "did исчез — прошлое показывает сам глагол: she *left*."
      }
     ],
     "other": "Нужно: I wonder why she left the party.",
     "retry": {
      "src": "What did Tom say?",
      "task": "Начни так: I want to know …",
      "answers": [
       "I want to know what Tom said."
      ],
      "why": "did исчезает, глагол во второй форме: what Tom *said*.",
      "wrong": [
       {
        "a": [
         "I want to know what did Tom say."
        ],
        "why": "did в косвенном вопросе не нужен: what Tom said."
       },
       {
        "a": [
         "I want to know what Tom say.",
         "I want to know what Tom says."
        ],
        "why": "did исчез — прошлое показывает сам глагол: Tom *said*."
       }
      ],
      "other": "Нужно: I want to know what Tom said."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экскурсия на радио",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении. Без вопросительного слова — *if*.",
   "items": [
    {
     "names": [
      "Mia",
      "George"
     ],
     "scene": "Мия пришла на экскурсию на радиостанцию и спрашивает охранника Джорджа.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me, could you tell me ___?",
       "opts": [
        {
         "t": "where the studio tour starts",
         "ok": true,
         "why": "Порядок как в утверждении: кто/что + глагол — *where the studio tour starts*."
        },
        {
         "t": "where does the studio tour start",
         "why": "Это порядок прямого вопроса. В косвенном does не нужен: where the studio tour starts."
        },
        {
         "t": "where the studio tour start",
         "why": "does исчез, но -s переходит к глаголу: where the studio tour starts."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. It starts on the second floor, next to the lift."
      },
      {
       "who": 0,
       "t": "Thanks. And do you know ___?",
       "opts": [
        {
         "t": "how long the tour takes",
         "ok": true,
         "why": "Порядок как в утверждении: the tour + takes."
        },
        {
         "t": "how long does the tour take",
         "why": "Это порядок прямого вопроса. В косвенном does не нужен: how long the tour takes."
        },
        {
         "t": "how long takes the tour",
         "why": "Глагол не ставят перед тем, кто действует: how long the tour *takes*."
        }
       ]
      },
      {
       "who": 1,
       "t": "About an hour. You'll see the newsroom too."
      },
      {
       "who": 0,
       "t": "Great! I wonder ___.",
       "opts": [
        {
         "t": "if I can meet a real DJ",
         "ok": true,
         "why": "Вопрос без вопросительного слова — ставим *if*, дальше как в утверждении: if I can meet a real DJ."
        },
        {
         "t": "can I meet a real DJ",
         "why": "Это порядок прямого вопроса. После I wonder нужно if + утверждение: if I can meet a real DJ."
        },
        {
         "t": "if can I meet a real DJ",
         "why": "После if — порядок как в утверждении: I can, а не can I."
        }
       ]
      },
      {
       "who": 1,
       "t": "Maybe! Ask the guide."
      }
     ],
     "why": "Could you tell me / Do you know / I wonder + порядок как в утверждении; без вопросительного слова — if.",
     "retry": {
      "names": [
       "Ben",
       "Alice"
      ],
      "scene": "Бен звонит в языковую школу, чтобы узнать о курсах. Ему отвечает администратор Элис.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! Could you tell me ___?",
        "opts": [
         {
          "t": "when the Spanish course starts",
          "ok": true,
          "why": "Порядок как в утверждении: кто/что + глагол — *when the Spanish course starts*."
         },
         {
          "t": "when does the Spanish course start",
          "why": "Это порядок прямого вопроса. В косвенном does не нужен: when the Spanish course starts."
         },
         {
          "t": "when the Spanish course start",
          "why": "does исчез, но -s переходит к глаголу: when the Spanish course starts."
         }
        ]
       },
       {
        "who": 1,
        "t": "On the fifth of September."
       },
       {
        "who": 0,
        "t": "And do you know ___?",
        "opts": [
         {
          "t": "how much the course costs",
          "ok": true,
          "why": "Порядок как в утверждении: the course + costs."
         },
         {
          "t": "how much does the course cost",
          "why": "Это порядок прямого вопроса. В косвенном does не нужен: how much the course costs."
         },
         {
          "t": "how much costs the course",
          "why": "Глагол не ставят перед тем, кто действует: how much the course *costs*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Two hundred pounds for ten weeks."
       },
       {
        "who": 0,
        "t": "I see. I wonder ___.",
        "opts": [
         {
          "t": "if I can pay by card",
          "ok": true,
          "why": "Вопрос без вопросительного слова — ставим *if*, дальше как в утверждении: if I can pay by card."
         },
         {
          "t": "can I pay by card",
          "why": "Это порядок прямого вопроса. После I wonder нужно if + утверждение: if I can pay by card."
         },
         {
          "t": "if can I pay by card",
          "why": "После if — порядок как в утверждении: I can, а не can I."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, of course you can."
       }
      ],
      "why": "Could you tell me / Do you know / I wonder + порядок как в утверждении; без вопросительного слова — if."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Куда делся does?",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "do / does / did в косвенном вопросе нет. Глагол сам показывает -s (настоящее) или вторую форму (прошлое).",
   "items": [
    {
     "q": "Do you know what time the last train ___ (leave)?",
     "answers": [
      "leaves"
     ],
     "why": "does исчезает, -s у глагола: the train *leaves*.",
     "wrong": [
      {
       "a": [
        "does leave"
       ],
       "why": "В косвенном вопросе does не нужен: the train leaves."
      },
      {
       "a": [
        "leave"
       ],
       "why": "the train — it: глагол с -s, *leaves*."
      }
     ],
     "other": "Нужно leaves.",
     "retry": {
      "q": "Could you tell me how much this phone ___ (cost)?",
      "answers": [
       "costs"
      ],
      "why": "does исчезает, -s у глагола: this phone *costs*.",
      "wrong": [
       {
        "a": [
         "does cost"
        ],
        "why": "В косвенном вопросе does не нужен: this phone costs."
       },
       {
        "a": [
         "cost"
        ],
        "why": "this phone — it: глагол с -s, *costs*."
       }
      ],
      "other": "Нужно costs."
     }
    },
    {
     "q": "I wonder where Anna ___ (go) yesterday.",
     "answers": [
      "went"
     ],
     "why": "did исчезает, прошлое показывает глагол: Anna *went*.",
     "wrong": [
      {
       "a": [
        "did go"
       ],
       "why": "В косвенном вопросе did не нужен: Anna went."
      },
      {
       "a": [
        "go",
        "goes"
       ],
       "why": "yesterday — это прошлое: *went*."
      },
      {
       "a": [
        "goed"
       ],
       "why": "go — неправильный глагол: *went*."
      }
     ],
     "other": "Нужно went.",
     "retry": {
      "q": "I want to know who Dan ___ (meet) at the party last night.",
      "answers": [
       "met"
      ],
      "why": "did исчезает, прошлое показывает глагол: Dan *met*.",
      "wrong": [
       {
        "a": [
         "did meet"
        ],
        "why": "В косвенном вопросе did не нужен: Dan met."
       },
       {
        "a": [
         "meet",
         "meets"
        ],
        "why": "last night — это прошлое: *met*."
       },
       {
        "a": [
         "meeted"
        ],
        "why": "meet — неправильный глагол: *met*."
       }
      ],
      "other": "Нужно met."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Начало (Could you tell me / I wonder…) + вопросительное слово + *кто/что* + глагол.",
   "items": [
    {
     "ru": "Не подскажете, где ближайший банкомат?",
     "words": [
      "could",
      "you",
      "tell",
      "me",
      "where",
      "the",
      "nearest",
      "cash",
      "machine",
      "is"
     ],
     "extra": [
      "does"
     ],
     "answer": "Could you tell me where the nearest cash machine is?",
     "why": "Could you tell me + where + что + *is*.",
     "extraWhy": {
      "does": "does здесь не нужен."
     },
     "other": "Could you tell me where + что + is?",
     "retry": {
      "ru": "Вы не знаете, где здесь можно купить сим-карту?",
      "words": [
       "do",
       "you",
       "know",
       "where",
       "I",
       "can",
       "buy",
       "a",
       "SIM",
       "card"
      ],
      "extra": [
       "does"
      ],
      "answer": "Do you know where I can buy a SIM card?",
      "why": "Do you know + where + *I can* buy…",
      "extraWhy": {
       "does": "does здесь не нужен."
      },
      "other": "Do you know where + I can + buy + что?"
     }
    },
    {
     "ru": "Интересно, кто написал это сообщение.",
     "words": [
      "I",
      "wonder",
      "who",
      "wrote",
      "this",
      "message"
     ],
     "extra": [
      "did"
     ],
     "answer": "I wonder who wrote this message.",
     "why": "I wonder + who + *wrote*…",
     "extraWhy": {
      "did": "did здесь не нужен: who wrote."
     },
     "other": "I wonder who + wrote + что.",
     "retry": {
      "ru": "Я хочу знать, что значит это слово.",
      "words": [
       "I",
       "want",
       "to",
       "know",
       "what",
       "this",
       "word",
       "means"
      ],
      "extra": [
       "does"
      ],
      "answer": "I want to know what this word means.",
      "why": "I want to know + what + *this word means*.",
      "extraWhy": {
       "does": "does здесь не нужен: what this word means."
      },
      "other": "I want to know what + что + means."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Проверь порядок слов и знак в конце.",
   "hint": "Порядок — как в утверждении. Could you tell me / Do you know — в конце ?. I wonder / I want to know / I doubt — точка.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Could you tell me where the bank is?",
       "ok": true,
       "why": "where + the bank is, в конце ? — верно.",
       "brief": "Верно."
      },
      {
       "s": "Do you know where does Tom live?",
       "ok": false,
       "why": "does не нужен: Do you know where Tom *lives*?",
       "brief": "where Tom lives."
      },
      {
       "s": "I wonder what she is doing.",
       "ok": true,
       "why": "what + she is doing, в конце точка — верно.",
       "brief": "Верно."
      },
      {
       "s": "I want to know why you are late?",
       "ok": false,
       "why": "После I want to know — точка: I want to know why you are late.",
       "brief": "Нужна точка."
      },
      {
       "s": "Can you tell me how much this costs?",
       "ok": true,
       "why": "how much + this costs, в конце ? — верно.",
       "brief": "Верно."
      },
      {
       "s": "I doubt if he knows the answer?",
       "ok": false,
       "why": "После I doubt — точка: I doubt if he knows the answer.",
       "brief": "Нужна точка."
      }
     ],
     "why": "Порядок как в утверждении; ? после Could you tell me / Do you know; точка после I wonder / I want to know / I doubt.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Do you know when the shop closes?",
        "ok": true,
        "why": "when + the shop closes, в конце ? — верно.",
        "brief": "Верно."
       },
       {
        "s": "Could you tell me where is the station?",
        "ok": false,
        "why": "Порядок как в утверждении: where the station *is*.",
        "brief": "where the station is."
       },
       {
        "s": "I wonder why she didn't call me.",
        "ok": true,
        "why": "why + she didn't call me, в конце точка — верно.",
        "brief": "Верно."
       },
       {
        "s": "I wonder where they live?",
        "ok": false,
        "why": "После I wonder — точка: I wonder where they live.",
        "brief": "Нужна точка."
       },
       {
        "s": "Do you know what this sign means?",
        "ok": true,
        "why": "what + this sign means, в конце ? — верно.",
        "brief": "Верно."
       },
       {
        "s": "I want to know when did they arrive.",
        "ok": false,
        "why": "did не нужен: I want to know when they *arrived*.",
        "brief": "when they arrived."
       }
      ],
      "why": "Порядок как в утверждении; ? после Could you tell me / Do you know; точка после I wonder / I want to know / I doubt."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сообщение с ошибками",
   "hint": "Ищи глагол, который стоит *перед* тем, кто действует, и лишние do / does.",
   "items": [
    {
     "task": "Бен пишет Кейт. В трёх вопросах ошибка в порядке слов. Нажми на слово, которое стоит не на месте или лишнее.",
     "text": "Hi Kate! Do you know where is the new cinema? Could you tell me what time the film starts? I wonder how much do the tickets cost. And I want to know if can I bring my little brother.",
     "ok": [
      6,
      23,
      33
     ],
     "notes": {
      "6": "is — не на месте: where the new cinema *is*.",
      "18": "starts — верно: what time + the film starts.",
      "23": "do — лишнее: how much the tickets cost.",
      "33": "can — не на месте: if *I can* bring."
     },
     "why": "В косвенном вопросе глагол стоит *после* того, кто действует, а do / does / did не нужны.",
     "retry": {
      "task": "В трёх вопросах ошибка в порядке слов. Нажми на слово, которое стоит не на месте или лишнее.",
      "text": "Hello! Could you tell me when does the museum open? Do you know where I can park my car? I wonder what is the café's name. And I want to know how much costs a ticket.",
      "ok": [
       6,
       22,
       33
      ],
      "notes": {
       "6": "does — лишнее: when the museum *opens*.",
       "16": "park — верно: where + I can park.",
       "22": "is — не на месте: what the café's name *is*.",
       "33": "costs — не на месте: how much a ticket *costs*."
      },
      "why": "В косвенном вопросе глагол стоит *после* того, кто действует, а do / does / did не нужны."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "do / does / did ушли — значит, глагол сам получает -s (настоящее) или вторую форму (прошлое).",
   "items": [
    {
     "s": "Could you tell me where your sister work now?",
     "bad": 7,
     "fix": [
      "works"
     ],
     "why": "does исчезает, но -s остаётся у глагола: your sister *works*.",
     "wrong": [
      {
       "a": [
        "does work"
       ],
       "why": "В косвенном вопросе does не нужен: your sister works."
      },
      {
       "a": [
        "worked"
       ],
       "why": "Речь о настоящем (now): your sister *works*."
      }
     ],
     "pick": {
      "4": "where — верно: вопросительное слово остаётся.",
      "5": "your — верно."
     },
     "retry": {
      "s": "Do you know what time the library close today?",
      "bad": 7,
      "fix": [
       "closes"
      ],
      "why": "does исчезает, но -s остаётся у глагола: the library *closes*.",
      "wrong": [
       {
        "a": [
         "does close"
        ],
        "why": "В косвенном вопросе does не нужен: the library closes."
       },
       {
        "a": [
         "closed"
        ],
        "why": "Речь о сегодняшнем расписании (today): the library *closes*."
       }
      ],
      "pick": {
       "3": "what time — верно: вопросительное слово остаётся.",
       "6": "library — верно."
      }
     }
    },
    {
     "s": "I wonder where Max buy his new laptop last week.",
     "bad": 4,
     "fix": [
      "bought"
     ],
     "why": "did исчезает, прошлое показывает сам глагол: Max *bought*.",
     "wrong": [
      {
       "a": [
        "buyed"
       ],
       "why": "buy — неправильный глагол: *bought*."
      },
      {
       "a": [
        "did buy"
       ],
       "why": "В косвенном вопросе did не нужен: Max bought."
      }
     ],
     "pick": {
      "1": "wonder — верно: I wonder…",
      "7": "laptop — верно."
     },
     "retry": {
      "s": "I want to know when the parcel arrive yesterday.",
      "bad": 7,
      "fix": [
       "arrived"
      ],
      "why": "did исчезает, прошлое показывает сам глагол: the parcel *arrived*.",
      "wrong": [
       {
        "a": [
         "did arrive"
        ],
        "why": "В косвенном вопросе did не нужен: the parcel arrived."
       },
       {
        "a": [
         "arrives"
        ],
        "why": "yesterday — прошлое: *arrived*."
       }
      ],
      "pick": {
       "3": "know — верно: I want to know…",
       "6": "parcel — верно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После вопросительного слова — *кто/что* + глагол, без do / does / did.",
   "items": [
    {
     "q": "Четыре вопроса составлены правильно. В одном ошибка. Найди его.",
     "cards": [
      {
       "t": "Do you know where the café is?",
       "why": "Подходит: where + the café is — верно."
      },
      {
       "t": "Could you tell me what time it is?",
       "why": "Подходит: what time + it is — верно."
      },
      {
       "t": "Can you tell me where the toilets are?",
       "why": "Подходит: where + the toilets are — верно."
      },
      {
       "t": "Do you know where does she work?",
       "ok": true,
       "why": "Лишнее — здесь ошибка: does не нужен. Правильно: Do you know where she works?"
      },
      {
       "t": "Could you tell me how this machine works?",
       "why": "Подходит: how + this machine works — верно."
      }
     ],
     "why": "В косвенном вопросе — порядок как в утверждении, без do / does / did.",
     "retry": {
      "q": "Четыре предложения составлены правильно. В одном ошибка. Найди его.",
      "cards": [
       {
        "t": "I wonder who that man is.",
        "why": "Подходит: who + that man is — верно."
       },
       {
        "t": "I want to know why the bus is late.",
        "why": "Подходит: why + the bus is late — верно."
       },
       {
        "t": "I wonder what did he mean.",
        "ok": true,
        "why": "Лишнее — здесь ошибка: did не нужен. Правильно: I wonder what he meant."
       },
       {
        "t": "I doubt if she will come.",
        "why": "Подходит: if + she will come — верно."
       },
       {
        "t": "I want to know where you bought that hat.",
        "why": "Подходит: where + you bought — верно."
       }
      ],
      "why": "В косвенном вопросе — порядок как в утверждении, без do / does / did."
     }
    }
   ]
  }
 ]
};
