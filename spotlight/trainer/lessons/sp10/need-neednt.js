/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-need-neednt",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "need/needn't",
 "title": "need to, needn't, don't need to",
 "memo": {
  "rule": "{g:need to} + V — «нужно, надо» (как must). А если делать *не обязательно* — {r:needn't} + V или {r:don't / doesn't need to} + V: «не нужно».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Нужно",
     "{g:need to} + V\n{g:needs to} — he, she, it",
     "We {g:need to} *save* water.\nНам нужно беречь воду."
    ],
    [
     "Не нужно",
     "{r:needn't} + V\n(для всех, без to)",
     "You {r:needn't} *bring* a bag.\nСумку приносить не нужно."
    ],
    [
     "Не нужно",
     "{r:don't / doesn't need to} + V",
     "She {r:doesn't need to} *buy* water.\nЕй не нужно покупать воду."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не путай: needn't и mustn't",
    "head": [
     "",
     "Значит",
     "Пример"
    ],
    "rows": [
     [
      "{r:needn't}",
      "не нужно,\nно *можно*",
      "You {r:needn't} *hurry*.\nМожно не спешить."
     ],
     [
      "{p:mustn't}",
      "*нельзя*",
      "You {p:mustn't} *feed* the animals.\nКормить животных нельзя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You needn't to bring food.",
    "good": "You needn't bring food.",
    "why": "После needn't — без *to*."
   },
   {
    "bad": "He doesn't need take a bag.",
    "good": "He doesn't need to take a bag.",
    "why": "После don't / doesn't need — *to*."
   },
   {
    "bad": "He need to recycle more.",
    "good": "He needs to recycle more.",
    "why": "need to с he / she / it — *needs to*."
   }
  ],
  "remember": "{r:needn't} — без to: needn't *go*. {r:don't need} — с to: don't need *to go*. Смысл один: «не нужно».",
  "note": "needn't одинаково для всех: I / he / they needn't. Так говорят о настоящем и будущем: You needn't come tomorrow. Need to = must: We must / need to protect wildlife.",
  "examples": [
   {
    "en": "We need to protect endangered animals.",
    "ru": "Нам нужно защищать животных, которым грозит исчезновение."
   },
   {
    "en": "You needn't print the email. Just read it on your phone.",
    "ru": "Не нужно распечатывать письмо. Просто прочитай его в телефоне."
   },
   {
    "en": "Ann doesn't need to buy bottled water. The tap water is clean.",
    "ru": "Энн не нужно покупать воду в бутылках. Вода из-под крана чистая."
   },
   {
    "en": "Our town needs to build more cycle paths.",
    "ru": "Нашему городу нужно построить больше велодорожек."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Собираемся на уборку пляжа",
   "hint": "Нужно — *need to* (he / she / it — *needs to*). Не нужно — *needn't* + V (без to) или *don't / doesn't need to* + V.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Завтра уборка пляжа. Бен спрашивает Кейт, что взять с собой.",
     "lines": [
      {
       "who": 0,
       "t": "Are you coming to the beach clean-up tomorrow?"
      },
      {
       "who": 1,
       "t": "Yes! Do I need to take gloves?"
      },
      {
       "who": 0,
       "t": "No, you ___ take gloves. They give everyone a pair.",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "Перчатки выдадут — брать их «не нужно»: *needn't* + V."
        },
        {
         "t": "needn't to",
         "why": "После needn't — без to: needn't *take*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Брать перчатки можно, просто не нужно: *needn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. And what about food?"
      },
      {
       "who": 0,
       "t": "You ___ bring your own lunch. There aren't any cafés on the beach.",
       "opts": [
        {
         "t": "need to",
         "ok": true,
         "why": "Кафе нет — обед взять «нужно»: *need to* + V."
        },
        {
         "t": "needn't",
         "why": "*needn't* — «не нужно». Но кафе нет, значит, обед взять нужно: *need to*."
        },
        {
         "t": "need",
         "why": "«Нужно» — need *to* + V: need to bring."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Does my little sister need to come at nine too?"
      },
      {
       "who": 0,
       "t": "No, she ___ come so early. The younger kids start at eleven.",
       "opts": [
        {
         "t": "doesn't need to",
         "ok": true,
         "why": "she — значит *doesn't need to*: ей не нужно приходить так рано."
        },
        {
         "t": "don't need to",
         "why": "С she — *doesn't*: she doesn't need to."
        },
        {
         "t": "doesn't need",
         "why": "После doesn't need — *to*: doesn't need to come."
        }
       ]
      }
     ],
     "why": "need to — нужно; needn't (без to) и don't / doesn't need to — не нужно.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "В субботу класс сажает деревья. Том спрашивает Люси, что нужно сделать.",
      "lines": [
       {
        "who": 1,
        "t": "Lucy, do I need to buy a spade for Saturday?"
       },
       {
        "who": 0,
        "t": "No, you ___ buy one. The school has got lots of spades.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Лопаты есть в школе — покупать «не нужно»: *needn't* + V."
         },
         {
          "t": "needn't to",
          "why": "После needn't — без to: needn't *buy*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». Купить лопату можно, просто не нужно: *needn't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. What time do we start?"
       },
       {
        "who": 0,
        "t": "At eight. We ___ be there on time — the trees arrive at eight too.",
        "opts": [
         {
          "t": "need to",
          "ok": true,
          "why": "Опаздывать нельзя — прийти вовремя «нужно»: *need to* + V."
         },
         {
          "t": "needn't",
          "why": "*needn't* — «не нужно». А прийти вовремя как раз нужно: *need to*."
         },
         {
          "t": "need",
          "why": "«Нужно» — need *to* + V: need to be."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my brother? He's only seven."
       },
       {
        "who": 0,
        "t": "He ___ come at eight. Little kids start at ten.",
        "opts": [
         {
          "t": "doesn't need to",
          "ok": true,
          "why": "he — значит *doesn't need to*: ему не нужно приходить к восьми."
         },
         {
          "t": "don't need to",
          "why": "С he — *doesn't*: he doesn't need to."
         },
         {
          "t": "doesn't need",
          "why": "После doesn't need — *to*: doesn't need to come."
         }
        ]
       }
      ],
      "why": "need to — нужно; needn't (без to) и don't / doesn't need to — не нужно."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Нужно — *need to / needs to*. Не нужно — *needn't* (без to) или *don't / doesn't need to*. *mustn't* — это «нельзя».",
   "items": [
    {
     "q": "Our planet is in danger. We ___ protect it.",
     "opts": [
      {
       "t": "need to",
       "ok": true,
       "why": "Защищать планету «нужно»: *need to* + V."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». А планета в опасности — защищать нужно: *need to*."
      },
      {
       "t": "need",
       "why": "«Нужно» — need *to* + V: need to protect."
      }
     ],
     "retry": {
      "q": "Factories ___ stop polluting our rivers.",
      "opts": [
       {
        "t": "need to",
        "ok": true,
        "why": "Factories — они (they): *need to* + V."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно». А перестать загрязнять реки нужно: *need to*."
       },
       {
        "t": "needs to",
        "why": "Factories — их много (they), поэтому без -s: *need to*."
       }
      ]
     }
    },
    {
     "q": "You ___ buy a new bag. You can use this old one.",
     "opts": [
      {
       "t": "needn't",
       "ok": true,
       "why": "Есть старая сумка — новую покупать «не нужно»: *needn't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». Купить сумку можно, просто не нужно: *needn't*."
      },
      {
       "t": "need to",
       "why": "*need to* — «нужно». Но старая сумка подходит, значит, покупать не нужно: *needn't*."
      }
     ],
     "retry": {
      "q": "You ___ turn on the heating. It's warm today.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "Тепло — включать отопление «не нужно»: *needn't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». Включить отопление можно, просто не нужно: *needn't*."
       },
       {
        "t": "need to",
        "why": "*need to* — «нужно». Но сегодня тепло, значит, не нужно: *needn't*."
       }
      ]
     }
    },
    {
     "q": "My sister ___ take the bus to school. She can walk.",
     "opts": [
      {
       "t": "doesn't need to",
       "ok": true,
       "why": "My sister = she: *doesn't need to* + V."
      },
      {
       "t": "don't need to",
       "why": "С she — *doesn't*: doesn't need to."
      },
      {
       "t": "needn't to",
       "why": "После needn't — без to: needn't *take*."
      }
     ],
     "retry": {
      "q": "Dad ___ drive to work. He can cycle.",
      "opts": [
       {
        "t": "doesn't need to",
        "ok": true,
        "why": "Dad = he: *doesn't need to* + V."
       },
       {
        "t": "don't need to",
        "why": "С he — *doesn't*: doesn't need to."
       },
       {
        "t": "needn't to",
        "why": "После needn't — без to: needn't *drive*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужно или не нужно?",
   "say": "Разложи предложения по столбикам.",
   "hint": "*need to / needs to* — нужно. *needn't*, *don't / doesn't need to* — не нужно.",
   "items": [
    {
     "cols": [
      "Нужно",
      "Не нужно"
     ],
     "cards": [
      {
       "t": "We need to save energy.",
       "c": 0,
       "why": "*need to* — нужно."
      },
      {
       "t": "He needs to recycle his old phone.",
       "c": 0,
       "why": "*needs to* — нужно (he)."
      },
      {
       "t": "Factories need to stop polluting the air.",
       "c": 0,
       "why": "*need to* — нужно."
      },
      {
       "t": "You needn't print this email.",
       "c": 1,
       "why": "*needn't* — не нужно."
      },
      {
       "t": "She doesn't need to buy bottled water.",
       "c": 1,
       "why": "*doesn't need to* — не нужно."
      },
      {
       "t": "We don't need to use the car today.",
       "c": 1,
       "why": "*don't need to* — не нужно."
      }
     ],
     "why": "need to / needs to — нужно; needn't и don't / doesn't need to — не нужно.",
     "retry": {
      "cols": [
       "Нужно",
       "Не нужно"
      ],
      "cards": [
       {
        "t": "Everyone needs to help the planet.",
        "c": 0,
        "why": "*needs to* — нужно."
       },
       {
        "t": "We need to plant more trees.",
        "c": 0,
        "why": "*need to* — нужно."
       },
       {
        "t": "Tom needs to fix his bike.",
        "c": 0,
        "why": "*needs to* — нужно (he)."
       },
       {
        "t": "You needn't switch on the light.",
        "c": 1,
        "why": "*needn't* — не нужно."
       },
       {
        "t": "Ann doesn't need to come early.",
        "c": 1,
        "why": "*doesn't need to* — не нужно."
       },
       {
        "t": "They don't need to buy new books.",
        "c": 1,
        "why": "*don't need to* — не нужно."
       }
      ],
      "why": "need to / needs to — нужно; needn't и don't / doesn't need to — не нужно."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Нужно или не нужно?",
   "say": "Впиши need / needs to, needn't или don't / doesn't need to — по подсказке в скобках.",
   "hint": "Нужно — *need to* (he / she / it — *needs to*). Не нужно — *needn't* без to или *don't / doesn't need to*.",
   "items": [
    {
     "q": "The tap water here is clean, so you ___ (не нужно) buy bottled water.",
     "answers": [
      "needn't",
      "need not",
      "don't need to",
      "do not need to"
     ],
     "why": "«Не нужно» — *needn't* или *don't need to*: you needn't buy / you don't need to buy.",
     "wrong": [
      {
       "a": [
        "needn't to"
       ],
       "why": "После needn't — без to: needn't *buy*."
      },
      {
       "a": [
        "don't need",
        "do not need"
       ],
       "why": "После don't need — *to*: don't need to buy."
      },
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». Купить воду можно, просто не нужно."
      },
      {
       "a": [
        "need to"
       ],
       "why": "*need to* — «нужно». А по подсказке — «не нужно»."
      }
     ],
     "other": "Нужно needn't или don't need to.",
     "retry": {
      "q": "It's a short walk, so we ___ (не нужно) take a taxi.",
      "answers": [
       "needn't",
       "need not",
       "don't need to",
       "do not need to"
      ],
      "why": "«Не нужно» — *needn't* или *don't need to*: we needn't take / we don't need to take.",
      "wrong": [
       {
        "a": [
         "needn't to"
        ],
        "why": "После needn't — без to: needn't *take*."
       },
       {
        "a": [
         "don't need",
         "do not need"
        ],
        "why": "После don't need — *to*: don't need to take."
       },
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». Взять такси можно, просто не нужно."
       },
       {
        "a": [
         "need to"
        ],
        "why": "*need to* — «нужно». А по подсказке — «не нужно»."
       }
      ],
      "other": "Нужно needn't или don't need to."
     }
    },
    {
     "q": "Tom ___ (не нужно) bring his laptop tomorrow. We've got computers at the club.",
     "answers": [
      "needn't",
      "need not",
      "doesn't need to",
      "does not need to"
     ],
     "why": "Tom = he: *needn't* или *doesn't need to*.",
     "wrong": [
      {
       "a": [
        "don't need to",
        "do not need to"
       ],
       "why": "С he — *doesn't*: doesn't need to."
      },
      {
       "a": [
        "needn't to"
       ],
       "why": "После needn't — без to: needn't *bring*."
      },
      {
       "a": [
        "doesn't need",
        "does not need"
       ],
       "why": "После doesn't need — *to*: doesn't need to bring."
      },
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». Принести ноутбук можно, просто не нужно."
      }
     ],
     "other": "Нужно needn't или doesn't need to.",
     "retry": {
      "q": "Emma ___ (не нужно) wash the dishes tonight. We've got a dishwasher.",
      "answers": [
       "needn't",
       "need not",
       "doesn't need to",
       "does not need to"
      ],
      "why": "Emma = she: *needn't* или *doesn't need to*.",
      "wrong": [
       {
        "a": [
         "don't need to",
         "do not need to"
        ],
        "why": "С she — *doesn't*: doesn't need to."
       },
       {
        "a": [
         "needn't to"
        ],
        "why": "После needn't — без to: needn't *wash*."
       },
       {
        "a": [
         "doesn't need",
         "does not need"
        ],
        "why": "После doesn't need — *to*: doesn't need to wash."
       },
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». Помыть посуду можно, просто не нужно."
       }
      ],
      "other": "Нужно needn't или doesn't need to."
     }
    },
    {
     "q": "The air in our city is dirty. We ___ (нужно) plant more trees.",
     "answers": [
      "need to"
     ],
     "why": "«Нужно» с we — *need to*.",
     "wrong": [
      {
       "a": [
        "needs to"
       ],
       "why": "С we — без -s: *need to*."
      },
      {
       "a": [
        "need"
       ],
       "why": "«Нужно» — need *to* + V: need to plant."
      },
      {
       "a": [
        "needn't",
        "need not"
       ],
       "why": "*needn't* — «не нужно». А по подсказке — «нужно»."
      }
     ],
     "other": "Нужно need to.",
     "retry": {
      "q": "There's too much plastic in the sea. People ___ (нужно) use fewer plastic bags.",
      "answers": [
       "need to"
      ],
      "why": "«Нужно» с people (they) — *need to*.",
      "wrong": [
       {
        "a": [
         "needs to"
        ],
        "why": "People — они (they), без -s: *need to*."
       },
       {
        "a": [
         "need"
        ],
        "why": "«Нужно» — need *to* + V: need to use."
       },
       {
        "a": [
         "needn't",
         "need not"
        ],
        "why": "*needn't* — «не нужно». А по подсказке — «нужно»."
       }
      ],
      "other": "Нужно need to."
     }
    },
    {
     "q": "Sophie ___ (нужно) take her old batteries to the recycling centre.",
     "answers": [
      "needs to"
     ],
     "why": "Sophie = she: *needs to*.",
     "wrong": [
      {
       "a": [
        "need to"
       ],
       "why": "С she — *needs to* (окончание -s)."
      },
      {
       "a": [
        "needs",
        "need"
       ],
       "why": "«Нужно» — need *to* + V: needs to take."
      },
      {
       "a": [
        "needn't",
        "need not"
       ],
       "why": "*needn't* — «не нужно». А по подсказке — «нужно»."
      }
     ],
     "other": "Нужно needs to.",
     "retry": {
      "q": "My brother ___ (нужно) switch off his computer at night.",
      "answers": [
       "needs to"
      ],
      "why": "My brother = he: *needs to*.",
      "wrong": [
       {
        "a": [
         "need to"
        ],
        "why": "С he — *needs to* (окончание -s)."
       },
       {
        "a": [
         "needs",
         "need"
        ],
        "why": "«Нужно» — need *to* + V: needs to switch."
       },
       {
        "a": [
         "needn't",
         "need not"
        ],
        "why": "*needn't* — «не нужно». А по подсказке — «нужно»."
       }
      ],
      "other": "Нужно needs to."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что можно не делать?",
   "hint": "После *needn't* и *don't / doesn't need to* — то, что делать не нужно. После *need to* — то, что нужно.",
   "items": [
    {
     "task": "Нажми на все действия, которые делать НЕ нужно.",
     "text": "Good news for the clean-up team! You need to come at nine, but you needn't bring any tools. Ann doesn't need to bring food because we've got sandwiches for everyone. You need to wear old clothes. And you needn't worry about the weather.",
     "ok": [
      15,
      22,
      39
     ],
     "notes": {
      "9": "need to come — приходить к девяти *нужно*.",
      "15": "needn't bring — инструменты приносить не нужно.",
      "22": "doesn't need to bring — Энн не нужно приносить еду.",
      "33": "need to wear — старую одежду надеть *нужно*.",
      "39": "needn't worry — волноваться о погоде не нужно."
     },
     "why": "Не нужно — то, что стоит после *needn't* и *doesn't need to*. После *need to* — то, что сделать нужно.",
     "retry": {
      "task": "Нажми на все действия, которые делать НЕ нужно.",
      "text": "Here are the rules for our eco trip. You need to take a raincoat. You needn't take a tent because we're staying in a hostel. Ben doesn't need to pay because his mum has already paid. We all need to bring reusable bottles.",
      "ok": [
       16,
       29
      ],
      "notes": {
       "11": "need to take — плащ взять *нужно*.",
       "16": "needn't take — палатку брать не нужно.",
       "29": "doesn't need to pay — Бену не нужно платить.",
       "40": "need to bring — бутылки принести *нужно*."
      },
      "why": "Не нужно — то, что стоит после *needn't* и *doesn't need to*. После *need to* — то, что сделать нужно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "needn't + V = don't / doesn't need to + V. must + V = need to + V (he / she / it — needs to).",
   "items": [
    {
     "src": "You needn't take an umbrella.",
     "task": "Скажи то же с don't need to: You …",
     "answers": [
      "You don't need to take an umbrella.",
      "You do not need to take an umbrella."
     ],
     "why": "needn't = *don't need to*: You don't need to take…",
     "wrong": [
      {
       "a": [
        "You don't need take an umbrella.",
        "You do not need take an umbrella."
       ],
       "why": "После don't need — *to*: don't need to take."
      },
      {
       "a": [
        "You doesn't need to take an umbrella.",
        "You does not need to take an umbrella."
       ],
       "why": "С you — *don't*: you don't need to."
      }
     ],
     "other": "Нужно: You don't need to take an umbrella.",
     "retry": {
      "src": "We needn't hurry.",
      "task": "Скажи то же с don't need to: We …",
      "answers": [
       "We don't need to hurry.",
       "We do not need to hurry."
      ],
      "why": "needn't = *don't need to*: We don't need to hurry.",
      "wrong": [
       {
        "a": [
         "We don't need hurry.",
         "We do not need hurry."
        ],
        "why": "После don't need — *to*: don't need to hurry."
       },
       {
        "a": [
         "We doesn't need to hurry.",
         "We does not need to hurry."
        ],
        "why": "С we — *don't*: we don't need to."
       }
      ],
      "other": "Нужно: We don't need to hurry."
     }
    },
    {
     "src": "Kate doesn't need to buy a new coat.",
     "task": "Скажи то же с needn't: Kate …",
     "answers": [
      "Kate needn't buy a new coat.",
      "Kate need not buy a new coat."
     ],
     "why": "doesn't need to = *needn't*, без to: Kate needn't buy…",
     "wrong": [
      {
       "a": [
        "Kate needn't to buy a new coat."
       ],
       "why": "После needn't — без to: needn't *buy*."
      },
      {
       "a": [
        "Kate needn't buys a new coat."
       ],
       "why": "После needn't глагол в начальной форме: buy, без -s."
      },
      {
       "a": [
        "Kate needsn't buy a new coat."
       ],
       "why": "У needn't нет -s: Kate *needn't*."
      }
     ],
     "other": "Нужно: Kate needn't buy a new coat.",
     "retry": {
      "src": "My brother doesn't need to get up early tomorrow.",
      "task": "Скажи то же с needn't: My brother …",
      "answers": [
       "My brother needn't get up early tomorrow.",
       "My brother need not get up early tomorrow."
      ],
      "why": "doesn't need to = *needn't*, без to: My brother needn't get up…",
      "wrong": [
       {
        "a": [
         "My brother needn't to get up early tomorrow."
        ],
        "why": "После needn't — без to: needn't *get*."
       },
       {
        "a": [
         "My brother needn't gets up early tomorrow."
        ],
        "why": "После needn't глагол в начальной форме: get, без -s."
       },
       {
        "a": [
         "My brother needsn't get up early tomorrow."
        ],
        "why": "У needn't нет -s: my brother *needn't*."
       }
      ],
      "other": "Нужно: My brother needn't get up early tomorrow."
     }
    },
    {
     "src": "We must protect endangered animals.",
     "task": "Скажи то же с need: We …",
     "answers": [
      "We need to protect endangered animals."
     ],
     "why": "must = *need to*: We need to protect…",
     "wrong": [
      {
       "a": [
        "We need protect endangered animals."
       ],
       "why": "«Нужно» — need *to* + V: need to protect."
      },
      {
       "a": [
        "We needs to protect endangered animals."
       ],
       "why": "С we — без -s: *need to*."
      },
      {
       "a": [
        "We needn't protect endangered animals.",
        "We don't need to protect endangered animals."
       ],
       "why": "Это «не нужно» — смысл стал противоположным. must = *need to*."
      }
     ],
     "other": "Нужно: We need to protect endangered animals.",
     "retry": {
      "src": "Our town must build more cycle paths.",
      "task": "Скажи то же с need: Our town …",
      "answers": [
       "Our town needs to build more cycle paths."
      ],
      "why": "must = *need to*; our town = it, поэтому *needs to*.",
      "wrong": [
       {
        "a": [
         "Our town need to build more cycle paths."
        ],
        "why": "Our town = it: *needs to*."
       },
       {
        "a": [
         "Our town needs build more cycle paths.",
         "Our town need build more cycle paths."
        ],
        "why": "«Нужно» — need *to* + V: needs to build."
       },
       {
        "a": [
         "Our town needn't build more cycle paths.",
         "Our town doesn't need to build more cycle paths."
        ],
        "why": "Это «не нужно» — смысл стал противоположным. must = *needs to*."
       }
      ],
      "other": "Нужно: Our town needs to build more cycle paths."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери ответ к ситуации",
   "say": "Соедини ситуацию и подходящую фразу.",
   "hint": "Если делать не обязательно — *needn't* / *don't need to*. Если обязательно — *need to*.",
   "items": [
    {
     "pairs": [
      {
       "l": "The sun is shining.",
       "r": "You needn't take an umbrella.",
       "why": "Солнце — зонт брать *не нужно*."
      },
      {
       "l": "The lake is full of rubbish.",
       "r": "We need to clean it.",
       "why": "Озеро грязное — убрать его *нужно*."
      },
      {
       "l": "The station is only five minutes away.",
       "r": "We don't need to take a taxi.",
       "why": "Вокзал близко — такси *не нужно*."
      },
      {
       "l": "Our old car uses too much petrol.",
       "r": "We need to buy a greener one.",
       "why": "Машина тратит много бензина — *нужно* купить экологичнее."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've already done the shopping.",
        "r": "You needn't go to the shop.",
        "why": "Покупки уже сделаны — в магазин *не нужно*."
       },
       {
        "l": "The river is polluted.",
        "r": "The factory needs to stop polluting it.",
        "why": "Река грязная — заводу *нужно* перестать её загрязнять."
       },
       {
        "l": "Tomorrow is Sunday.",
        "r": "We don't need to get up early.",
        "why": "Воскресенье — рано вставать *не нужно*."
       },
       {
        "l": "Your bike has got a flat tyre.",
        "r": "You need to fix it.",
        "why": "Шина спущена — велосипед *нужно* починить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "С he / she / it — *needs to*. После doesn't — *need*. *mustn't* — «нельзя», а «не нужно» — *needn't*.",
   "items": [
    {
     "s": "He need to recycle more paper.",
     "bad": 1,
     "fix": [
      "needs"
     ],
     "why": "С he — *needs to* (окончание -s).",
     "wrong": [
      {
       "a": [
        "needn't"
       ],
       "why": "*needn't* — «не нужно», смысл другой. Нужно *needs*: he needs to recycle."
      }
     ],
     "pick": {
      "2": "to — верно: need *to* + V.",
      "3": "recycle — верно: после need to глагол в начальной форме."
     },
     "retry": {
      "s": "Our school need to save more energy.",
      "bad": 2,
      "fix": [
       "needs"
      ],
      "why": "Our school = it, поэтому *needs to*.",
      "wrong": [
       {
        "a": [
         "needn't"
        ],
        "why": "*needn't* — «не нужно», смысл другой. Нужно *needs*: our school needs to save."
       }
      ],
      "pick": {
       "3": "to — верно: need *to* + V.",
       "4": "save — верно: после need to глагол в начальной форме."
      }
     }
    },
    {
     "s": "She doesn't needs to buy a new bottle.",
     "bad": 2,
     "fix": [
      "need"
     ],
     "why": "После doesn't — начальная форма: doesn't *need* to.",
     "wrong": [
      {
       "a": [
        "needn't"
       ],
       "why": "doesn't уже есть — нужно просто *need*: doesn't need to."
      }
     ],
     "pick": {
      "1": "doesn't — верно: she doesn't.",
      "4": "buy — верно: после need to глагол в начальной форме."
     },
     "retry": {
      "s": "Tom doesn't needs to come early.",
      "bad": 2,
      "fix": [
       "need"
      ],
      "why": "После doesn't — начальная форма: doesn't *need* to.",
      "wrong": [
       {
        "a": [
         "needn't"
        ],
        "why": "doesn't уже есть — нужно просто *need*: doesn't need to."
       }
      ],
      "pick": {
       "1": "doesn't — верно: Tom doesn't.",
       "4": "come — верно: после need to глагол в начальной форме."
      }
     }
    },
    {
     "s": "You mustn't buy bread. We've got lots at home.",
     "bad": 1,
     "fix": [
      "needn't",
      "don't need to",
      "need not",
      "do not need to"
     ],
     "why": "Хлеба много — покупать «не нужно», но не «нельзя»: *needn't* (или don't need to).",
     "wrong": [
      {
       "a": [
        "need to",
        "must"
       ],
       "why": "Это «нужно». А хлеб дома есть — покупать *не нужно*: needn't."
      }
     ],
     "pick": {
      "2": "buy — верно: после needn't глагол в начальной форме.",
      "4": "We've got lots — верно: «у нас много»."
     },
     "retry": {
      "s": "You mustn't cook tonight. We're going to a restaurant.",
      "bad": 1,
      "fix": [
       "needn't",
       "don't need to",
       "need not",
       "do not need to"
      ],
      "why": "Идём в ресторан — готовить «не нужно», но не «нельзя»: *needn't* (или don't need to).",
      "wrong": [
       {
        "a": [
         "need to",
         "must"
        ],
        "why": "Это «нужно». А идём в ресторан — готовить *не нужно*: needn't."
       }
      ],
      "pick": {
       "2": "cook — верно: после needn't глагол в начальной форме.",
       "4": "We're going — верно: «мы идём»."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "*needn't* — без to. *don't / doesn't need* — с to. need to с he / she / it — *needs to*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "You needn't wear a uniform tomorrow.",
       "ok": true,
       "why": "needn't + глагол без to — верно.",
       "brief": "needn't wear — верно."
      },
      {
       "s": "She needn't to come.",
       "ok": false,
       "why": "После needn't — без to: She needn't *come*.",
       "brief": "needn't без to."
      },
      {
       "s": "He doesn't need to pay.",
       "ok": true,
       "why": "doesn't need to + глагол — верно.",
       "brief": "doesn't need to pay — верно."
      },
      {
       "s": "We need recycle more.",
       "ok": false,
       "why": "«Нужно» — need *to*: We need to recycle more.",
       "brief": "Нужно need to."
      },
      {
       "s": "They doesn't need to wait.",
       "ok": false,
       "why": "С they — *don't*: They don't need to wait.",
       "brief": "they → don't."
      },
      {
       "s": "Tom needs to clean his room.",
       "ok": true,
       "why": "Tom = he: needs to + глагол — верно.",
       "brief": "needs to clean — верно."
      }
     ],
     "why": "needn't + V (без to); don't / doesn't need to + V; need to / needs to + V.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We needn't take the car.",
        "ok": true,
        "why": "needn't + глагол без to — верно.",
        "brief": "needn't take — верно."
       },
       {
        "s": "He needn't goes there.",
        "ok": false,
        "why": "После needn't — начальная форма: He needn't *go* there.",
        "brief": "needn't go, без -s."
       },
       {
        "s": "I don't need to buy a ticket.",
        "ok": true,
        "why": "don't need to + глагол — верно.",
        "brief": "don't need to buy — верно."
       },
       {
        "s": "She need to save money.",
        "ok": false,
        "why": "С she — *needs to*: She needs to save money.",
        "brief": "she → needs to."
       },
       {
        "s": "You don't need bring anything.",
        "ok": false,
        "why": "После don't need — *to*: You don't need to bring anything.",
        "brief": "don't need *to*."
       },
       {
        "s": "People need to use less water.",
        "ok": true,
        "why": "People — они: need to + глагол — верно.",
        "brief": "need to use — верно."
       }
      ],
      "why": "needn't + V (без to); don't / doesn't need to + V; need to / needs to + V."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "needn't + глагол (без to). don't / doesn't need *to* + глагол. need to с he / she / it — *needs to*.",
   "items": [
    {
     "ru": "Тебе не нужно покупать пластиковые пакеты.",
     "words": [
      "you",
      "needn't",
      "buy",
      "plastic",
      "bags"
     ],
     "extra": [
      "to"
     ],
     "answer": "You needn't buy plastic bags.",
     "why": "*needn't* + глагол без to.",
     "extraWhy": {
      "to": "После needn't — без to."
     },
     "other": "Начни с You, потом needn't и глагол.",
     "retry": {
      "ru": "Тебе не нужно звонить мне завтра.",
      "words": [
       "you",
       "needn't",
       "call",
       "me",
       "tomorrow"
      ],
      "extra": [
       "to"
      ],
      "answer": "You needn't call me tomorrow.",
      "why": "*needn't* + глагол без to.",
      "extraWhy": {
       "to": "После needn't — без to."
      },
      "other": "Начни с You, потом needn't и глагол."
     }
    },
    {
     "ru": "Ей нужно выключать свет.",
     "words": [
      "she",
      "needs",
      "to",
      "switch",
      "off",
      "the",
      "lights"
     ],
     "extra": [
      "need"
     ],
     "answer": "She needs to switch off the lights.",
     "alt": [
      "She needs to switch the lights off."
     ],
     "why": "she — *needs to* + глагол.",
     "extraWhy": {
      "need": "С she — *needs*, с окончанием -s."
     },
     "other": "She + needs to + глагол.",
     "retry": {
      "ru": "Ему нужно сажать больше деревьев.",
      "words": [
       "he",
       "needs",
       "to",
       "plant",
       "more",
       "trees"
      ],
      "extra": [
       "need"
      ],
      "answer": "He needs to plant more trees.",
      "why": "he — *needs to* + глагол.",
      "extraWhy": {
       "need": "С he — *needs*, с окончанием -s."
      },
      "other": "He + needs to + глагол."
     }
    },
    {
     "ru": "Нам не нужно ехать на машине.",
     "words": [
      "we",
      "don't",
      "need",
      "to",
      "go",
      "by",
      "car"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "We don't need to go by car.",
     "why": "we — *don't need to* + глагол.",
     "extraWhy": {
      "doesn't": "С we — *don't*, а не doesn't."
     },
     "other": "We + don't need to + глагол.",
     "retry": {
      "ru": "Им не нужно покупать новые книги.",
      "words": [
       "they",
       "don't",
       "need",
       "to",
       "buy",
       "new",
       "books"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "They don't need to buy new books.",
      "why": "they — *don't need to* + глагол.",
      "extraWhy": {
       "doesn't": "С they — *don't*, а не doesn't."
      },
      "other": "They + don't need to + глагол."
     }
    }
   ]
  }
 ]
};
