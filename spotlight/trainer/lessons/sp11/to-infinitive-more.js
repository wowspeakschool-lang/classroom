/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-to-infinitive-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "too young to vote, old enough to drive, the first to arrive, only to find",
 "memo": {
  "rule": "После этих слов глагол идёт с {b:to}: {p:too} young {b:to vote}, old {p:enough} {b:to drive}, {p:the first} {b:to arrive}, hard {p:for me} {b:to say}, a way {b:to help}.",
  "table": {
   "title": "Слово + to + глагол",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*слишком*",
     "{p:too} + прил.\n+ {b:to} V",
     "He's {p:too} young {b:to vote}.\nОн слишком молод, чтобы голосовать."
    ],
    [
     "*достаточно*",
     "прил. + {p:enough}\n+ {b:to} V",
     "She's old {p:enough} {b:to drive}.\nОна достаточно взрослая, чтобы водить машину."
    ],
    [
     "*хватает чего-то*",
     "{p:enough} + сущ.\n+ {b:to} V",
     "We have {p:enough} time {b:to finish}.\nУ нас хватает времени, чтобы закончить."
    ],
    [
     "*первый, последний*",
     "{p:the first / next / last}\n+ {b:to} V",
     "Amy was {p:the first} {b:to arrive}.\nЭми пришла первой."
    ],
    [
     "*кому-то*",
     "{p:for} + кто\n+ {b:to} V",
     "It's hard {p:for me} {b:to say} no.\nМне трудно отказать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Ещё случаи",
    "head": [
     "",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "*после сущ.*",
      "honour, goal, way\n+ {b:to} V",
      "It's an honour {b:to meet} you.\nДля меня честь познакомиться с вами."
     ],
     [
      "*вежливая просьба*",
      "{p:so} + прил. + {p:as}\n{b:to} V",
      "Would you be {p:so} kind {p:as} {b:to help} me?\nНе будете ли вы так добры помочь мне?"
     ],
     [
      "*а в итоге…*",
      "{p:only} {b:to} V",
      "We ran to the station {p:only} {b:to find} the train had gone.\nМы бежали на вокзал, а поезд уже ушёл."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He isn't enough old to drive.",
    "good": "He isn't old enough to drive.",
    "why": "*enough* — после прилагательного."
   },
   {
    "bad": "It's too cold for swim.",
    "good": "It's too cold to swim.",
    "why": "После *too* + прил. — to + глагол."
   },
   {
    "bad": "The box is too heavy for me carry.",
    "good": "The box is too heavy for me to carry.",
    "why": "После *for* + кто — to + глагол."
   }
  ],
  "remember": "{p:enough} — {o:после} прилагательного (old {p:enough}), но {o:перед} существительным ({p:enough} money).",
  "note": "*only to* = «а оказалось, что…» — неприятная неожиданность в конце.",
  "examples": [
   {
    "en": "Tom is too young to vote.",
    "ru": "Том слишком молод, чтобы голосовать."
   },
   {
    "en": "Are you old enough to stay at home alone?",
    "ru": "Ты уже достаточно взрослый, чтобы оставаться дома один?"
   },
   {
    "en": "Anna was the last to leave the classroom.",
    "ru": "Анна ушла из класса последней."
   },
   {
    "en": "It's important for young people to know their rights.",
    "ru": "Молодым людям важно знать свои права."
   },
   {
    "en": "She drove to the shopping centre only to find it was closed.",
    "ru": "Она доехала до торгового центра, а он оказался закрыт."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*too* — «слишком» (не получится), *enough* — «достаточно» (получится) и стоит после прилагательного. После *the first / last* и *only* — to + глагол.",
   "items": [
    {
     "q": "Tom is 15. He's ___ to vote.",
     "opts": [
      {
       "t": "too young",
       "ok": true,
       "why": "Голосовать нельзя, потому что он *слишком* молод: *too young*."
      },
      {
       "t": "young enough",
       "why": "*young enough* — «достаточно молод»: смысл не тот. Он *слишком* молод: *too young*."
      },
      {
       "t": "enough young",
       "why": "*enough* после прилагательного, и смысл не тот: нужно *too young*."
      }
     ],
     "retry": {
      "q": "Lily is 18 now. She's ___ to vote.",
      "opts": [
       {
        "t": "old enough",
        "ok": true,
        "why": "Ей уже можно: *достаточно* взрослая — *old enough*."
       },
       {
        "t": "enough old",
        "why": "*enough* ставят после прилагательного: *old enough*."
       },
       {
        "t": "too old",
        "why": "*too old* — «слишком стара»: смысл не тот. Нужно *old enough*."
       }
      ]
     }
    },
    {
     "q": "Officer Hill was the first ___ at the crime scene.",
     "opts": [
      {
       "t": "to arrive",
       "ok": true,
       "why": "После *the first* — to + глагол: *to arrive*."
      },
      {
       "t": "arrive",
       "why": "После *the first* нужен to: *to arrive*."
      },
      {
       "t": "arriving",
       "why": "После *the first* — to + глагол, не -ing: *to arrive*."
      }
     ],
     "retry": {
      "q": "Emma was the last ___ the classroom.",
      "opts": [
       {
        "t": "to leave",
        "ok": true,
        "why": "После *the last* — to + глагол: *to leave*."
       },
       {
        "t": "leave",
        "why": "После *the last* нужен to: *to leave*."
       },
       {
        "t": "leaving",
        "why": "После *the last* — to + глагол, не -ing: *to leave*."
       }
      ]
     }
    },
    {
     "q": "We hurried to the museum ___ it was closed.",
     "opts": [
      {
       "t": "only to find",
       "ok": true,
       "why": "*only to* — «а оказалось…»: *only to find*."
      },
      {
       "t": "only finding",
       "why": "В этом значении — *only to* + глагол: *only to find*."
      },
      {
       "t": "only found",
       "why": "В этом значении — *only to* + глагол: *only to find*."
      }
     ],
     "retry": {
      "q": "He studied all night, ___ that the exam had been cancelled.",
      "opts": [
       {
        "t": "only to learn",
        "ok": true,
        "why": "*only to* — «а оказалось…»: *only to learn*."
       },
       {
        "t": "only learning",
        "why": "В этом значении — *only to* + глагол: *only to learn*."
       },
       {
        "t": "only learnt",
        "why": "В этом значении — *only to* + глагол: *only to learn*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "После *too / enough*, *the first / last*, *honour / way*, *so … as* — to + глагол. После *for* + кто — тоже to.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's a great honour",
       "r": "to meet you, sir.",
       "why": "*an honour* + to: It's an honour *to meet* you."
      },
      {
       "l": "Would you be so kind",
       "r": "as to sign our petition?",
       "why": "*so kind as to*: Would you be so kind *as to sign*…?"
      },
      {
       "l": "The lake is too cold",
       "r": "for us to swim in.",
       "why": "*too cold for us to swim* — слишком холодно, чтобы нам плавать."
      },
      {
       "l": "Is there a way",
       "r": "to stop cyberbullying?",
       "why": "*a way* + to: a way *to stop*…"
      },
      {
       "l": "Ann was the last",
       "r": "to hand in her essay.",
       "why": "*the last* + to: the last *to hand in*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm studying law. My goal is",
        "r": "to become a lawyer.",
        "why": "*goal* + to: My goal is *to become*…"
       },
       {
        "l": "We don't have enough money",
        "r": "to buy a new laptop.",
        "why": "*enough* + сущ. + to: enough money *to buy*."
       },
       {
        "l": "This box is too heavy",
        "r": "for me to carry alone.",
        "why": "*too heavy for me to carry* — слишком тяжёлая, чтобы мне нести."
       },
       {
        "l": "Jake was the first",
        "r": "to finish the race.",
        "why": "*the first* + to: the first *to finish*."
       },
       {
        "l": "Would you be so kind",
        "r": "as to show me the way?",
        "why": "*so kind as to*: so kind *as to show*…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши",
   "hint": "После *too*, *for* + кто, *a way* — to + глагол. *enough* — после прилагательного, но перед существительным.",
   "items": [
    {
     "q": "The film is too scary for young children ___ (watch).",
     "answers": [
      "to watch"
     ],
     "why": "*too* + прил. + *for* + кто + to: *to watch*.",
     "wrong": [
      {
       "a": [
        "watch"
       ],
       "why": "После *for children* нужен to: *to watch*."
      },
      {
       "a": [
        "watching"
       ],
       "why": "Здесь нужно to + глагол, не -ing: *to watch*."
      }
     ],
     "other": "Нужно to + глагол: to watch.",
     "retry": {
      "q": "The question was too difficult for me ___ (answer).",
      "answers": [
       "to answer"
      ],
      "why": "*too* + прил. + *for* + кто + to: *to answer*.",
      "wrong": [
       {
        "a": [
         "answer"
        ],
        "why": "После *for me* нужен to: *to answer*."
       },
       {
        "a": [
         "answering"
        ],
        "why": "Здесь нужно to + глагол, не -ing: *to answer*."
       }
      ],
      "other": "Нужно to + глагол: to answer."
     }
    },
    {
     "q": "Is Ben ___ (old / enough) to stay at home alone?",
     "answers": [
      "old enough"
     ],
     "why": "*enough* ставят после прилагательного: *old enough*.",
     "wrong": [
      {
       "a": [
        "enough old"
       ],
       "why": "*enough* — после прилагательного: *old enough*."
      }
     ],
     "other": "Нужно: old enough.",
     "retry": {
      "q": "We don't have ___ (enough / chairs) for everyone.",
      "answers": [
       "enough chairs"
      ],
      "why": "*enough* ставят перед существительным: *enough chairs*.",
      "wrong": [
       {
        "a": [
         "chairs enough"
        ],
        "why": "*enough* — перед существительным: *enough chairs*."
       }
      ],
      "other": "Нужно: enough chairs."
     }
    },
    {
     "q": "There must be a way ___ (solve) this problem.",
     "answers": [
      "to solve"
     ],
     "why": "*a way* + to + глагол: *to solve*.",
     "wrong": [
      {
       "a": [
        "solve"
       ],
       "why": "После *a way* нужен to: *to solve*."
      },
      {
       "a": [
        "solving"
       ],
       "why": "После *a way* — to + глагол: *to solve*."
      }
     ],
     "other": "Нужно to + глагол: to solve.",
     "retry": {
      "q": "Is there a way ___ (protect) our town from floods?",
      "answers": [
       "to protect"
      ],
      "why": "*a way* + to + глагол: *to protect*.",
      "wrong": [
       {
        "a": [
         "protect"
        ],
        "why": "После *a way* нужен to: *to protect*."
       },
       {
        "a": [
         "protecting"
        ],
        "why": "После *a way* — to + глагол: *to protect*."
       }
      ],
      "other": "Нужно to + глагол: to protect."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Петиция",
   "hint": "*so kind as to*, *the first to*, *enough to*, *only to*, *too … to* — везде to + глагол.",
   "items": [
    {
     "names": [
      "Mia",
      "Jack"
     ],
     "scene": "Миа собирает подписи под петицией за новую велодорожку.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, would you be so kind ___ sign our petition?",
       "opts": [
        {
         "t": "as to",
         "ok": true,
         "why": "*so kind as to* + глагол: so kind *as to sign*."
        },
        {
         "t": "to",
         "why": "В этой вежливой просьбе нужно *as to*: so kind *as to*."
        },
        {
         "t": "that",
         "why": "*so kind* + *as to* + глагол, не that."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure! Am I the first ___ it?",
       "opts": [
        {
         "t": "to sign",
         "ok": true,
         "why": "После *the first* — to + глагол: *to sign*."
        },
        {
         "t": "signing",
         "why": "После *the first* — to + глагол, не -ing: *to sign*."
        },
        {
         "t": "sign",
         "why": "После *the first* нужен to: *to sign*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, you're number fifty! We need 500 names. That's enough ___ the council listen to us.",
       "opts": [
        {
         "t": "to make",
         "ok": true,
         "why": "*enough* + to + глагол: enough *to make*."
        },
        {
         "t": "make",
         "why": "После *enough* нужен to: *to make*."
        },
        {
         "t": "making",
         "why": "После *enough* — to + глагол: *to make*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yesterday I went to the council office to ask about it, ___ it was closed!",
       "opts": [
        {
         "t": "only to find",
         "ok": true,
         "why": "*only to* — «а оказалось…»: *only to find*."
        },
        {
         "t": "only finding",
         "why": "В этом значении — *only to* + глагол: *only to find*."
        },
        {
         "t": "only find",
         "why": "В этом значении нужен to: *only to find*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Typical! But it's never too late ___.",
       "opts": [
        {
         "t": "to try",
         "ok": true,
         "why": "*too late* + to + глагол: *to try*."
        },
        {
         "t": "try",
         "why": "После *too late* нужен to: *to try*."
        },
        {
         "t": "trying",
         "why": "После *too late* — to + глагол: *to try*."
        }
       ]
      }
     ],
     "why": "*so kind as to*, *the first to*, *enough to*, *only to*, *too late to* — to + глагол.",
     "retry": {
      "names": [
       "Leo",
       "Kate"
      ],
      "scene": "Лео и Кейт готовятся к благотворительному забегу.",
      "lines": [
       {
        "who": 0,
        "t": "Kate, are you fit enough ___ ten kilometres?",
        "opts": [
         {
          "t": "to run",
          "ok": true,
          "why": "*fit enough* + to: *to run*."
         },
         {
          "t": "run",
          "why": "После *enough* нужен to: *to run*."
         },
         {
          "t": "running",
          "why": "После *enough* — to + глагол: *to run*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I hope so! Last year I was the last ___ the finish line.",
        "opts": [
         {
          "t": "to cross",
          "ok": true,
          "why": "После *the last* — to + глагол: *to cross*."
         },
         {
          "t": "crossing",
          "why": "После *the last* — to + глагол, не -ing: *to cross*."
         },
         {
          "t": "cross",
          "why": "После *the last* нужен to: *to cross*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Never mind. It's important for us ___ money, not to win.",
        "opts": [
         {
          "t": "to raise",
          "ok": true,
          "why": "*for us* + to + глагол: *to raise*."
         },
         {
          "t": "raise",
          "why": "После *for us* нужен to: *to raise*."
         },
         {
          "t": "raising",
          "why": "После *for us* — to + глагол: *to raise*."
         }
        ]
       },
       {
        "who": 1,
        "t": "True. Is there a way ___ donations online?",
        "opts": [
         {
          "t": "to collect",
          "ok": true,
          "why": "*a way* + to + глагол: *to collect*."
         },
         {
          "t": "collect",
          "why": "После *a way* нужен to: *to collect*."
         },
         {
          "t": "collecting",
          "why": "После *a way* — to + глагол: *to collect*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, there is. And it's too late ___ your mind now — the race is tomorrow!",
        "opts": [
         {
          "t": "to change",
          "ok": true,
          "why": "*too late* + to + глагол: *to change*."
         },
         {
          "t": "change",
          "why": "После *too late* нужен to: *to change*."
         },
         {
          "t": "changing",
          "why": "После *too late* — to + глагол: *to change*."
         }
        ]
       }
      ],
      "why": "*enough to*, *the last to*, *for us to*, *a way to*, *too late to* — to + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Получится или нет?",
   "hint": "*too* + прил. — «слишком», значит не получится. Прил. + *enough* — «достаточно», значит получится.",
   "items": [
    {
     "cols": [
      "Не получится (too)",
      "Получится (enough)"
     ],
     "why": "*too* — «слишком»: сделать нельзя. *enough* — «достаточно»: сделать можно.",
     "cards": [
      {
       "t": "too young to vote",
       "c": 0,
       "why": "Слишком молод — голосовать нельзя."
      },
      {
       "t": "old enough to drive",
       "c": 1,
       "why": "Достаточно взрослый — водить можно."
      },
      {
       "t": "too tired to walk",
       "c": 0,
       "why": "Слишком устал — идти не может."
      },
      {
       "t": "strong enough to lift it",
       "c": 1,
       "why": "Достаточно сильный — поднять может."
      },
      {
       "t": "too expensive to buy",
       "c": 0,
       "why": "Слишком дорого — купить не получится."
      },
      {
       "t": "rich enough to buy it",
       "c": 1,
       "why": "Достаточно денег — купить может."
      }
     ],
     "retry": {
      "cols": [
       "Не получится (too)",
       "Получится (enough)"
      ],
      "why": "*too* — «слишком»: сделать нельзя. *enough* — «достаточно»: сделать можно.",
      "cards": [
       {
        "t": "too short to reach the shelf",
        "c": 0,
        "why": "Слишком маленький — до полки не дотянется."
       },
       {
        "t": "tall enough to reach it",
        "c": 1,
        "why": "Достаточно высокий — дотянется."
       },
       {
        "t": "too far to walk",
        "c": 0,
        "why": "Слишком далеко — пешком не дойти."
       },
       {
        "t": "warm enough to swim",
        "c": 1,
        "why": "Достаточно тепло — можно купаться."
       },
       {
        "t": "too dark to see",
        "c": 0,
        "why": "Слишком темно — ничего не видно."
       },
       {
        "t": "brave enough to speak up",
        "c": 1,
        "why": "Достаточно смелый — выскажется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "hint": "*too* + прил. + to; прил. + *enough* + to; *enough* + сущ. + to; *the first / last* + to.",
   "items": [
    {
     "src": "Tom is very young. He can't vote.",
     "task": "Используй too: Tom is …",
     "answers": [
      "Tom is too young to vote."
     ],
     "why": "*too* + прил. + to + глагол: too young *to vote*.",
     "wrong": [
      {
       "a": [
        "Tom is too young for vote."
       ],
       "why": "После *too young* — to + глагол, не for: *to vote*."
      },
      {
       "a": [
        "Tom is too young to voting."
       ],
       "why": "После to — простая форма глагола: *to vote*."
      }
     ],
     "other": "Схема: Tom is too young to + глагол.",
     "retry": {
      "src": "The box is very heavy. I can't lift it.",
      "task": "Используй too … for me: The box is …",
      "answers": [
       "The box is too heavy for me to lift."
      ],
      "why": "*too* + прил. + *for me* + to: too heavy for me *to lift*.",
      "wrong": [
       {
        "a": [
         "The box is too heavy for me lift."
        ],
        "why": "После *for me* нужен to: *to lift*."
       },
       {
        "a": [
         "The box is too heavy for me to lift it."
        ],
        "why": "*it* лишнее: коробка уже названа в начале — too heavy for me *to lift*."
       }
      ],
      "other": "Схема: The box is too heavy for me to + глагол."
     }
    },
    {
     "src": "Kate is 17. She can learn to drive.",
     "task": "Используй enough: Kate is …",
     "answers": [
      "Kate is old enough to learn to drive."
     ],
     "why": "прил. + *enough* + to: old enough *to learn*.",
     "wrong": [
      {
       "a": [
        "Kate is enough old to learn to drive."
       ],
       "why": "*enough* — после прилагательного: *old enough*."
      }
     ],
     "other": "Схема: Kate is old enough to + глагол …",
     "retry": {
      "src": "We have a lot of time. We can finish the project.",
      "task": "Используй enough: We have …",
      "answers": [
       "We have enough time to finish the project."
      ],
      "why": "*enough* + сущ. + to: enough time *to finish*.",
      "wrong": [
       {
        "a": [
         "We have enough time for finish the project."
        ],
        "why": "После *enough time* — to + глагол: *to finish*."
       },
       {
        "a": [
         "We have enough time finish the project."
        ],
        "why": "После *enough time* нужен to: *to finish*."
       }
      ],
      "other": "Схема: We have enough time to + глагол …"
     }
    },
    {
     "src": "Max arrived at school before everyone else.",
     "task": "Используй the first: Max was …",
     "answers": [
      "Max was the first to arrive at school.",
      "Max was the first one to arrive at school."
     ],
     "why": "*the first* + to + глагол: the first *to arrive*.",
     "wrong": [
      {
       "a": [
        "Max was the first arrive at school."
       ],
       "why": "После *the first* нужен to: *to arrive*."
      },
      {
       "a": [
        "Max was the first arriving at school."
       ],
       "why": "После *the first* — to + глагол, не -ing: *to arrive*."
      }
     ],
     "other": "Схема: Max was the first to + глагол …",
     "retry": {
      "src": "Nobody left the party after Anna.",
      "task": "Используй the last: Anna was …",
      "answers": [
       "Anna was the last to leave the party.",
       "Anna was the last one to leave the party."
      ],
      "why": "*the last* + to + глагол: the last *to leave*.",
      "wrong": [
       {
        "a": [
         "Anna was the last leave the party."
        ],
        "why": "После *the last* нужен to: *to leave*."
       },
       {
        "a": [
         "Anna was the last leaving the party."
        ],
        "why": "После *the last* — to + глагол, не -ing: *to leave*."
       }
      ],
      "other": "Схема: Anna was the last to + глагол …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы с to",
   "hint": "Отмечай глагол, перед которым стоит to. А to перед местом или человеком (to school, to the council) — это «куда / кому».",
   "items": [
    {
     "task": "Нажми на все глаголы, перед которыми стоит to. Не путай с to + место.",
     "text": "Lucy was the first to arrive at the meeting. She was too nervous to speak at first, but it was her only chance to ask about the new park. She went back to school only to find an email from the mayor!",
     "ok": [
      5,
      14,
      24,
      36
     ],
     "notes": {
      "33": "to *school* — «куда», это не глагол."
     },
     "why": "Глаголы с to: first *to arrive*, too nervous *to speak*, chance *to ask*, only *to find*. А *to school* — «куда».",
     "retry": {
      "task": "Нажми на все глаголы, перед которыми стоит to. Не путай с to + место.",
      "text": "Our class was the last to hand in the project. We were tired, but we had enough energy to finish it. Is there a way to make parks safer? We sent our ideas to the council.",
      "ok": [
       6,
       19,
       26
      ],
      "notes": {
       "35": "to the *council* — «кому», это не глагол."
      },
      "why": "Глаголы с to: the last *to hand* in, enough energy *to finish*, a way *to make*. А *to the council* — «кому»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *too* + прил. — to, не for. После *the first*, *for* + кто, *so kind as* — to + глагол.",
   "items": [
    {
     "s": "Lucy is too shy for speak in class.",
     "bad": 4,
     "fix": [
      "to"
     ],
     "why": "После *too shy* — to + глагол: too shy *to speak*.",
     "wrong": [
      {
       "a": [
        "for to"
       ],
       "why": "Просто *to*: too shy *to speak*."
      }
     ],
     "pick": {
      "3": "*shy* стоит правильно — ошибка дальше.",
      "5": "*speak* — правильная форма, ошибка перед ним."
     },
     "retry": {
      "s": "Grandpa is too tired for walk any further.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "why": "После *too tired* — to + глагол: too tired *to walk*.",
      "wrong": [
       {
        "a": [
         "for to"
        ],
        "why": "Просто *to*: too tired *to walk*."
       }
      ],
      "pick": {
       "3": "*tired* стоит правильно — ошибка дальше.",
       "5": "*walk* — правильная форма, ошибка перед ним."
      }
     }
    },
    {
     "s": "Anna was the first finishing the test.",
     "bad": 4,
     "fix": [
      "to finish"
     ],
     "why": "После *the first* — to + глагол: *to finish*.",
     "wrong": [
      {
       "a": [
        "finish"
       ],
       "why": "После *the first* нужен to: *to finish*."
      }
     ],
     "pick": {
      "3": "*first* стоит правильно — ошибка в глаголе после него.",
      "6": "*test* стоит правильно."
     },
     "retry": {
      "s": "Would you be so kind as help me?",
      "bad": 6,
      "fix": [
       "to help"
      ],
      "why": "*so kind as to* + глагол: as *to help*.",
      "wrong": [
       {
        "a": [
         "helping"
        ],
        "why": "После *as* — to + глагол: *to help*."
       }
      ],
      "pick": {
       "4": "*kind* стоит правильно — ошибка в глаголе.",
       "5": "*as* стоит правильно: so kind as to…"
      }
     }
    },
    {
     "s": "This bag is too heavy for me carry.",
     "bad": 7,
     "fix": [
      "to carry"
     ],
     "why": "После *for me* — to + глагол: *to carry*.",
     "wrong": [
      {
       "a": [
        "carrying"
       ],
       "why": "После *for me* — to + глагол: *to carry*."
      }
     ],
     "pick": {
      "4": "*heavy* стоит правильно — ошибка в глаголе.",
      "6": "*me* стоит правильно: for me to…"
     },
     "retry": {
      "s": "It's important for us protect nature.",
      "bad": 4,
      "fix": [
       "to protect"
      ],
      "why": "После *for us* — to + глагол: *to protect*.",
      "wrong": [
       {
        "a": [
         "protecting"
        ],
        "why": "После *for us* — to + глагол: *to protect*."
       }
      ],
      "pick": {
       "1": "*important* стоит правильно — ошибка в глаголе.",
       "5": "*nature* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*enough* — после прилагательного. После *too*, *the first / last / next*, *for* + кто — to + глагол.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*enough* — после прилагательного; после *too*, *the first / last*, *for* + кто, *honour* — to + глагол.",
     "rows": [
      {
       "s": "She's too young to drive.",
       "ok": true,
       "why": "*too* + прил. + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "He isn't enough tall to play basketball.",
       "ok": false,
       "why": "*enough* — после прилагательного: He isn't *tall enough*…",
       "brief": "Нужно tall enough."
      },
      {
       "s": "It's an honour to meet you.",
       "ok": true,
       "why": "*honour* + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "Was Tom the last leave?",
       "ok": false,
       "why": "После *the last* нужен to: the last *to leave*.",
       "brief": "Нужно the last to leave."
      },
      {
       "s": "It's difficult for me to say no.",
       "ok": true,
       "why": "*for me* + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "We have enough money to buy tickets.",
       "ok": true,
       "why": "*enough* + сущ. + to — верно.",
       "brief": "Верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*enough* — после прилагательного; после *too*, *the next*, *only*, *for* + кто — to + глагол.",
      "rows": [
       {
        "s": "The tea is too hot to drink.",
        "ok": true,
        "why": "*too* + прил. + to — верно.",
        "brief": "Верно."
       },
       {
        "s": "Are you old enough for vote?",
        "ok": false,
        "why": "После *old enough* — to + глагол: old enough *to vote*.",
        "brief": "Нужно enough to vote."
       },
       {
        "s": "Ben was the next to speak.",
        "ok": true,
        "why": "*the next* + to — верно.",
        "brief": "Верно."
       },
       {
        "s": "We got there only to find it was closed.",
        "ok": true,
        "why": "*only to* — «а оказалось…», верно.",
        "brief": "Верно."
       },
       {
        "s": "The film was too boring for watch.",
        "ok": false,
        "why": "После *too boring* — to + глагол, не for: too boring *to watch*.",
        "brief": "Нужно too boring to watch."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. *enough* — после прилагательного; *too* — «слишком»; *only to* — «а оказалось».",
   "items": [
    {
     "ru": "Ты достаточно взрослый, чтобы это понимать.",
     "words": [
      "You're",
      "old",
      "enough",
      "to",
      "understand",
      "this"
     ],
     "extra": [
      "too"
     ],
     "extraWhy": {
      "too": "*too* — «слишком», а здесь «достаточно» — *enough*."
     },
     "answer": "You're old enough to understand this.",
     "why": "прил. + *enough* + to: old enough *to understand*.",
     "other": "Начни с You're old enough …",
     "retry": {
      "ru": "Он слишком устал, чтобы идти дальше.",
      "words": [
       "He's",
       "too",
       "tired",
       "to",
       "walk",
       "any",
       "further"
      ],
      "extra": [
       "enough"
      ],
      "extraWhy": {
       "enough": "*enough* — «достаточно», а здесь «слишком» — *too*."
      },
      "answer": "He's too tired to walk any further.",
      "why": "*too* + прил. + to: too tired *to walk*.",
      "other": "Начни с He's too tired …"
     }
    },
    {
     "ru": "Мы приехали на стадион, а матч, оказывается, отменили.",
     "words": [
      "We",
      "arrived",
      "at",
      "the",
      "stadium",
      "only",
      "to",
      "find",
      "that",
      "the",
      "match",
      "had",
      "been",
      "cancelled"
     ],
     "extra": [
      "finding"
     ],
     "extraWhy": {
      "finding": "В этом значении — *only to* + глагол: *to find*."
     },
     "answer": "We arrived at the stadium only to find that the match had been cancelled.",
     "why": "*only to* — «а оказалось…»: only *to find*.",
     "other": "Начни с We arrived at the stadium …",
     "retry": {
      "ru": "Она открыла коробку, а та оказалась пустой.",
      "words": [
       "She",
       "opened",
       "the",
       "box",
       "only",
       "to",
       "find",
       "it",
       "was",
       "empty"
      ],
      "extra": [
       "finding"
      ],
      "extraWhy": {
       "finding": "В этом значении — *only to* + глагол: *to find*."
      },
      "answer": "She opened the box only to find it was empty.",
      "why": "*only to* — «а оказалось…»: only *to find*.",
      "other": "Начни с She opened the box …"
     }
    }
   ]
  }
 ]
};
