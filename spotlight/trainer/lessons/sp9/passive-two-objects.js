/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-passive-two-objects",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Passive Voice",
 "title": "Пассив: I was given a prize; Who was it written by?",
 "memo": {
  "rule": "У *give, send, offer, show, tell, teach, lend, promise* два дополнения — {b:кому} и {o:что}. Поэтому пассив можно начать с любого из них, но чаще начинают с человека: {b:Tom} *was given* a medal.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Обычное",
     "The mayor gave {b:Tom} {o:a medal}.\nМэр вручил Тому медаль."
    ],
    [
     "Пассив:\nначинаем с {b:кому}\n(чаще)",
     "{b:Tom} was given {o:a medal}.\nТому вручили медаль."
    ],
    [
     "Пассив:\nначинаем с {o:что}",
     "{o:A medal} was given {g:to} {b:Tom}.\nМедаль вручили Тому."
    ]
   ]
  },
  "tables": [
   {
    "title": "Кем? — by в конце вопроса",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:Who} … {p:by}?",
      "{p:Who} was the bridge built {p:by}?\nКем построен мост?"
     ],
     [
      "{p:Which} … {p:by}?",
      "{p:Which} artist was it painted {p:by}?\nКаким художником она написана?"
     ],
     [
      "{p:By whom} …?\nофициально",
      "{p:By whom} was the letter signed?\nКем подписано письмо?"
     ]
    ]
   },
   {
    "title": "Глаголы без пассива",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:нет} «кого / что»:\nhappen, arrive, die",
      "The accident {r:happened} at night.\nАвария случилась ночью."
     ],
     [
      "{r:нет} пассива:\nhave, fit, suit,\nresemble, exist,\nseem, lack",
      "These shoes don't {r:fit} me.\nЭти туфли мне не по размеру."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "A medal was given Tom.",
    "good": "A medal was given to Tom.",
    "why": "Начали с «что» — перед человеком нужен *to*."
   },
   {
    "bad": "Who was the bridge built?",
    "good": "Who was the bridge built by?",
    "why": "Спрашиваем «кем?» — *by* в конце."
   },
   {
    "bad": "The accident was happened at night.",
    "good": "The accident happened at night.",
    "why": "*happen* — без пассива."
   }
  ],
  "remember": "Пассив бывает только там, где есть «кого / что». У *happen, arrive* их нет, а *have, fit, suit, resemble* в пассив не ставят никогда — всегда обычная форма.",
  "note": "Начать с человека — естественнее: *I was offered a job* звучит лучше, чем *A job was offered to me*.",
  "examples": [
   {
    "en": "Every volunteer was given a free T-shirt.",
    "ru": "Каждому волонтёру дали бесплатную футболку."
   },
   {
    "en": "A thank-you letter was sent to all the volunteers.",
    "ru": "Всем волонтёрам отправили благодарственное письмо."
   },
   {
    "en": "We were shown the new community centre.",
    "ru": "Нам показали новый общественный центр."
   },
   {
    "en": "Who was the town hall designed by?",
    "ru": "Кто спроектировал здание мэрии?"
   },
   {
    "en": "My brother really resembles our grandad.",
    "ru": "Мой брат очень похож на нашего дедушку."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Начали с человека — *was given* + что. Начали с предмета — *was given to* + кому. Вопрос «кем?» — *by* в конце.",
   "items": [
    {
     "q": "The brave firefighter saved three people. A medal was given ___ him by the mayor.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "Начали с «что» (*A medal*) — перед человеком *to*: given *to him*."
      },
      {
       "t": "for",
       "why": "*for* здесь не подходит: «кому дали» — *to him*."
      },
      {
       "t": "with",
       "why": "*with* — «чем», а здесь «кому»: given *to him*."
      }
     ],
     "retry": {
      "q": "Emma won the essay competition. A certificate was handed ___ her by the head teacher.",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "Начали с «что» (*A certificate*) — перед человеком *to*: handed *to her*."
       },
       {
        "t": "for",
        "why": "*for* здесь не подходит: «кому вручили» — *to her*."
       },
       {
        "t": "with",
        "why": "*with* — «чем», а здесь «кому»: handed *to her*."
       }
      ]
     }
    },
    {
     "q": "At the community centre we ___ how to give first aid.",
     "opts": [
      {
       "t": "were taught",
       "ok": true,
       "why": "Нас учили — пассив, начали с человека: *we were taught*."
      },
      {
       "t": "taught",
       "why": "*We taught* — «мы учили (кого-то)». А нас учили: *were taught*."
      },
      {
       "t": "was taught",
       "why": "*we* — нас много: *were*, а не was."
      }
     ],
     "retry": {
      "q": "On their first day, the new students ___ around the school.",
      "opts": [
       {
        "t": "were shown",
        "ok": true,
        "why": "Студентам показывали — пассив: *were shown* around."
       },
       {
        "t": "showed",
        "why": "*The students showed* — «студенты показывали». А им показывали: *were shown*."
       },
       {
        "t": "was shown",
        "why": "*the students* — их много: *were*, а не was."
       }
      ]
     }
    },
    {
     "q": "This bridge is amazing! Who was it ___?",
     "opts": [
      {
       "t": "designed by",
       "ok": true,
       "why": "Вопрос «кем?» в пассиве — *by* в конце: Who was it *designed by*?"
      },
      {
       "t": "designed",
       "why": "Без *by* вопрос значит «кого спроектировали?». Нужно: *designed by*."
      },
      {
       "t": "designed from",
       "why": "«Кем?» — это *by*, а не from: *designed by*."
      }
     ],
     "retry": {
      "q": "What a beautiful painting! Which artist was it ___?",
      "opts": [
       {
        "t": "painted by",
        "ok": true,
        "why": "Вопрос «каким художником?» — *by* в конце: *painted by*?"
       },
       {
        "t": "painted",
        "why": "Без *by* вопрос не закончен. Нужно: *painted by*."
       },
       {
        "t": "painted with",
        "why": "*with* — «чем» (кистью, краской). «Кем?» — *by*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой в пассив",
   "hint": "Начни с того слова, что дано. Начали с человека — *was / were + V3 + что*. С предмета — *was / were + V3 + to + кому*. Вопрос «кем?» — *by* в конце.",
   "items": [
    {
     "src": "The council sent every family a letter.",
     "task": "Перестрой в пассив. Начни: Every family…",
     "answers": [
      "Every family was sent a letter.",
      "Every family was sent a letter by the council."
     ],
     "why": "Начали с человека: Every family *was sent* a letter (send – sent – sent).",
     "wrong": [
      {
       "a": [
        "Every family was sent to a letter.",
        "Every family was sent to a letter by the council."
       ],
       "why": "Начали с человека — *to* не нужен: was sent *a letter*."
      },
      {
       "a": [
        "Every family were sent a letter.",
        "Every family were sent a letter by the council."
       ],
       "why": "*every family* — в единственном числе: *was*."
      },
      {
       "a": [
        "Every family was send a letter.",
        "Every family was send a letter by the council."
       ],
       "why": "После *was* — 3-я форма: send – sent – *sent*."
      }
     ],
     "other": "Схема: Every family + was + V3 + a letter.",
     "retry": {
      "src": "They offered my sister a job at the library.",
      "task": "Перестрой в пассив (кто делает — не называй). Начни: My sister…",
      "answers": [
       "My sister was offered a job at the library."
      ],
      "why": "Начали с человека: My sister *was offered* a job.",
      "wrong": [
       {
        "a": [
         "My sister was offered to a job at the library."
        ],
        "why": "Начали с человека — *to* не нужен: was offered *a job*."
       },
       {
        "a": [
         "My sister offered a job at the library."
        ],
        "why": "*My sister offered* — «сестра предложила». А ей предложили: *was offered*."
       },
       {
        "a": [
         "My sister was offered a job at the library by them."
        ],
        "why": "*by them* лишнее: кто именно — неважно."
       }
      ],
      "other": "Схема: My sister + was + V3 + a job."
     }
    },
    {
     "src": "The guide showed us the old castle.",
     "task": "Перестрой в пассив. Начни: The old castle…",
     "answers": [
      "The old castle was shown to us.",
      "The old castle was shown to us by the guide."
     ],
     "why": "Начали с предмета — перед человеком *to*: The old castle was shown *to us*.",
     "wrong": [
      {
       "a": [
        "The old castle was shown us.",
        "The old castle was shown us by the guide."
       ],
       "why": "Начали с предмета — перед человеком нужен *to*: shown *to us*."
      },
      {
       "a": [
        "The old castle was shown to we.",
        "The old castle was shown to we by the guide."
       ],
       "why": "После *to* — *us*, а не we."
      }
     ],
     "other": "Схема: The old castle + was + V3 + to us.",
     "retry": {
      "src": "Our neighbour lent us a ladder.",
      "task": "Перестрой в пассив. Начни: A ladder…",
      "answers": [
       "A ladder was lent to us by our neighbour.",
       "A ladder was lent to us."
      ],
      "why": "Начали с предмета — перед человеком *to*: A ladder was lent *to us* (lend – lent – lent).",
      "wrong": [
       {
        "a": [
         "A ladder was lent us by our neighbour.",
         "A ladder was lent us."
        ],
        "why": "Начали с предмета — перед человеком нужен *to*: lent *to us*."
       },
       {
        "a": [
         "A ladder was lend to us by our neighbour.",
         "A ladder was lended to us by our neighbour."
        ],
        "why": "*lend* — неправильный глагол: lend – lent – *lent*."
       }
      ],
      "other": "Схема: A ladder + was + V3 + to us (+ by our neighbour)."
     }
    },
    {
     "src": "Who painted this mural?",
     "task": "Задай тот же вопрос в пассиве. Начни: Who was…",
     "answers": [
      "Who was this mural painted by?",
      "By whom was this mural painted?"
     ],
     "why": "Вопрос «кем?» в пассиве: Who *was* this mural *painted by*?",
     "wrong": [
      {
       "a": [
        "Who was this mural painted?"
       ],
       "why": "Не хватает *by* в конце: painted *by*?"
      },
      {
       "a": [
        "Who was painted this mural by?"
       ],
       "why": "Порядок: Who + was + *this mural* + painted by?"
      }
     ],
     "other": "Схема: Who + was + this mural + V3 + by?",
     "retry": {
      "src": "Which company built the new sports centre?",
      "task": "Задай тот же вопрос в пассиве. Начни: Which company was…",
      "answers": [
       "Which company was the new sports centre built by?",
       "By which company was the new sports centre built?"
      ],
      "why": "Вопрос «кем?» в пассиве: Which company *was* the new sports centre *built by*?",
      "wrong": [
       {
        "a": [
         "Which company was the new sports centre built?"
        ],
        "why": "Не хватает *by* в конце: built *by*?"
       },
       {
        "a": [
         "Which company was built the new sports centre by?"
        ],
        "why": "Порядок: Which company + was + *the new sports centre* + built by?"
       }
      ],
      "other": "Схема: Which company + was + the new sports centre + V3 + by?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "hint": "Начали с человека — дальше «что» без *to*. Начали с предмета — *to* + кому. «Кем?» — *by* в конце.",
   "items": [
    {
     "pairs": [
      {
       "l": "Tom was given",
       "r": "a medal for bravery.",
       "why": "Начали с человека — дальше «что»: Tom was given *a medal*."
      },
      {
       "l": "A medal was given",
       "r": "to Tom for bravery.",
       "why": "Начали с предмета — дальше *to* + кому: *to Tom*."
      },
      {
       "l": "Who was the bridge",
       "r": "designed by?",
       "why": "Вопрос «кем?» — *by* в конце: Who was the bridge designed *by*?"
      },
      {
       "l": "The bridge was designed",
       "r": "by a famous engineer.",
       "why": "Кем — *by*: designed *by a famous engineer*."
      },
      {
       "l": "These new shoes don't",
       "r": "fit me.",
       "why": "*fit* — без пассива: These shoes don't *fit* me."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The children were taught",
        "r": "a new song.",
        "why": "Начали с людей — дальше «что»: were taught *a new song*."
       },
       {
        "l": "A new song was taught",
        "r": "to the children.",
        "why": "Начали с предмета — дальше *to* + кому: *to the children*."
       },
       {
        "l": "Which architect was the museum",
        "r": "designed by?",
        "why": "Вопрос «каким архитектором?» — *by* в конце."
       },
       {
        "l": "The museum was designed",
        "r": "by a young architect.",
        "why": "Кем — *by*: designed *by a young architect*."
       },
       {
        "l": "My little brother really",
        "r": "resembles our dad.",
        "why": "*resemble* — без пассива: He *resembles* our dad."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово или форму",
   "hint": "Глагол из скобок: пассив, если есть «кого / что» и действие совершают над ним. *happen, arrive* — без пассива. «Кем?» — *by*.",
   "items": [
    {
     "q": "Who was the Eiffel Tower designed ___?",
     "answers": [
      "by"
     ],
     "why": "Вопрос «кем?» в пассиве — *by* в конце.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "«Кем?» — *by*, а не from."
      },
      {
       "a": [
        "with"
       ],
       "why": "*with* — «чем», а здесь «кем?»: *by*."
      }
     ],
     "other": "Нужен предлог, который значит «кем».",
     "retry": {
      "q": "Which author was this book written ___?",
      "answers": [
       "by"
      ],
      "why": "Вопрос «каким автором?» в пассиве — *by* в конце.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "«Кем?» — *by*, а не from."
       },
       {
        "a": [
         "with"
        ],
        "why": "*with* — «чем», а здесь «кем?»: *by*."
       }
      ],
      "other": "Нужен предлог, который значит «кем»."
     }
    },
    {
     "q": "The accident ___ (happen) late at night near the bridge.",
     "answers": [
      "happened"
     ],
     "why": "*happen* — без пассива: The accident *happened*.",
     "wrong": [
      {
       "a": [
        "was happened"
       ],
       "why": "*happen* не бывает в пассиве: просто *happened*."
      },
      {
       "a": [
        "happen",
        "happens"
       ],
       "why": "Это было в прошлом: *happened*."
      }
     ],
     "other": "Нужна обычная форма в прошедшем времени.",
     "retry": {
      "q": "Our train ___ (arrive) twenty minutes late.",
      "answers": [
       "arrived"
      ],
      "why": "*arrive* — без пассива: The train *arrived*.",
      "wrong": [
       {
        "a": [
         "was arrived"
        ],
        "why": "*arrive* не бывает в пассиве: просто *arrived*."
       },
       {
        "a": [
         "arrive",
         "arrives"
        ],
        "why": "Это было в прошлом: *arrived*."
       }
      ],
      "other": "Нужна обычная форма в прошедшем времени."
     }
    },
    {
     "q": "Last month the firefighters ___ (give) an award by the town council.",
     "answers": [
      "were given"
     ],
     "why": "Пожарным вручили — пассив: The firefighters *were given* an award.",
     "wrong": [
      {
       "a": [
        "gave"
       ],
       "why": "*The firefighters gave* — «пожарные вручили». А им вручили: *were given*."
      },
      {
       "a": [
        "was given"
       ],
       "why": "*the firefighters* — их много: *were*."
      },
      {
       "a": [
        "were give",
        "were gave"
       ],
       "why": "После *were* — 3-я форма: give – gave – *given*."
      }
     ],
     "other": "Нужно were + 3-я форма.",
     "retry": {
      "q": "Yesterday I ___ (send) a thank-you letter by the mayor!",
      "answers": [
       "was sent"
      ],
      "why": "Мне прислали — пассив: I *was sent* a letter.",
      "wrong": [
       {
        "a": [
         "sent"
        ],
        "why": "*I sent* — «я отправил». А мне прислали: *was sent*."
       },
       {
        "a": [
         "were sent"
        ],
        "why": "*I* — *was*, а не were."
       },
       {
        "a": [
         "was send",
         "was sended"
        ],
        "why": "После *was* — 3-я форма: send – sent – *sent*."
       }
      ],
      "other": "Нужно was + 3-я форма."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В городском музее",
   "hint": "Кому + что: *was given / were offered*. «Кем?» — *by* в конце. *resemble, have, suit* — без пассива.",
   "items": [
    {
     "names": [
      "Lily",
      "Sam"
     ],
     "scene": "Лили и Сэм на экскурсии в городском музее.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this old map of our town! Who ___?",
       "opts": [
        {
         "t": "was it drawn by",
         "ok": true,
         "why": "Вопрос «кем?» в пассиве — *by* в конце: Who was it drawn *by*?"
        },
        {
         "t": "was it drawn",
         "why": "Без *by* вопрос значит «кого нарисовали?». Нужно: drawn *by*."
        },
        {
         "t": "drew it by",
         "why": "Здесь *by* лишнее: либо Who *drew it*?, либо Who *was it drawn by*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "By a local artist. And this photo shows the opening of the town hall. The key ___ the mayor.",
       "opts": [
        {
         "t": "was handed to",
         "ok": true,
         "why": "Начали с предмета (*The key*) — перед человеком *to*: was handed *to* the mayor."
        },
        {
         "t": "was handed",
         "why": "Начали с предмета — перед человеком нужен *to*: handed *to* the mayor."
        },
        {
         "t": "handed to",
         "why": "Ключ не сам вручал — его вручили: *was handed to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wait! The mayor ___ your grandad!",
       "opts": [
        {
         "t": "resembles",
         "ok": true,
         "why": "*resemble* — без пассива: The mayor *resembles* your grandad."
        },
        {
         "t": "is resembled",
         "why": "*resemble* не бывает в пассиве: просто *resembles*."
        },
        {
         "t": "is resembling",
         "why": "*resemble* — «быть похожим», в форме -ing обычно не употребляется: *resembles*."
        }
       ]
      },
      {
       "who": 1,
       "t": "He's my great-great-grandfather! Look at the sign: all visitors ___ a free guidebook.",
       "opts": [
        {
         "t": "are offered",
         "ok": true,
         "why": "Начали с людей: visitors *are offered* a guidebook — *to* не нужен."
        },
        {
         "t": "are offered to",
         "why": "Начали с людей — *to* не нужен: are offered *a guidebook*."
        },
        {
         "t": "offer",
         "why": "Посетители не предлагают — им предлагают: *are offered*."
        }
       ]
      }
     ],
     "why": "Кому + что: are offered a guidebook; что + to + кому: was handed to the mayor. Who was it drawn by? resemble — без пассива.",
     "retry": {
      "names": [
       "Lucy",
       "Max"
      ],
      "scene": "Люси рассказывает Максу о школьном спектакле.",
      "lines": [
       {
        "who": 0,
        "t": "Max, guess what? I ___ the main part in the school play!",
        "opts": [
         {
          "t": "was given",
          "ok": true,
          "why": "Мне дали роль — пассив: I *was given* the main part."
         },
         {
          "t": "gave",
          "why": "*I gave* — «я дала». А тебе дали: *was given*."
         },
         {
          "t": "was given to",
          "why": "Начали с человека — *to* не нужен: was given *the main part*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! Who ___?",
        "opts": [
         {
          "t": "was the play written by",
          "ok": true,
          "why": "Вопрос «кем?» в пассиве — *by* в конце: written *by*?"
         },
         {
          "t": "was the play written",
          "why": "Без *by* вопрос не закончен: written *by*?"
         },
         {
          "t": "wrote the play by",
          "why": "Здесь *by* лишнее: либо Who *wrote the play*?, либо Who *was the play written by*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "By our English teacher. And the costumes ___ to us by the theatre in town.",
        "opts": [
         {
          "t": "were lent",
          "ok": true,
          "why": "Костюмы дали на время — пассив: *were lent* to us (lend – lent – lent)."
         },
         {
          "t": "lent",
          "why": "Костюмы не сами одалживали: нужен пассив — *were lent*."
         },
         {
          "t": "were lend",
          "why": "После *were* — 3-я форма: lend – lent – *lent*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What colour is your dress? I hope it ___ you!",
        "opts": [
         {
          "t": "suits",
          "ok": true,
          "why": "*suit* «идти, быть к лицу» — без пассива: it *suits* you."
         },
         {
          "t": "is suited",
          "why": "*suit* в значении «идти» в пассиве не бывает: просто *suits*."
         },
         {
          "t": "suit",
          "why": "*it* — он, она, оно: *suits*, с -s."
         }
        ]
       }
      ],
      "why": "I was given the main part; the costumes were lent to us; Who was the play written by? suit — без пассива."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Бывает пассив или нет?",
   "hint": "Пассив возможен, если после глагола есть «кого / что» (give smb smth, send smth). *happen, arrive, die, have, fit, suit, resemble, exist, seem, lack* — без пассива.",
   "items": [
    {
     "cols": [
      "Пассив бывает",
      "Пассива нет"
     ],
     "cards": [
      {
       "t": "give",
       "c": 0,
       "why": "give smb smth — есть «кому / что»: *I was given* a prize."
      },
      {
       "t": "happen",
       "c": 1,
       "why": "*happen* — «случиться», нет «кого / что»: пассива нет."
      },
      {
       "t": "send",
       "c": 0,
       "why": "send smb smth: *We were sent* a letter."
      },
      {
       "t": "resemble",
       "c": 1,
       "why": "*resemble* — «быть похожим»: пассива нет."
      },
      {
       "t": "offer",
       "c": 0,
       "why": "offer smb smth: *She was offered* a job."
      },
      {
       "t": "arrive",
       "c": 1,
       "why": "*arrive* — «прибыть», нет «кого / что»: пассива нет."
      },
      {
       "t": "teach",
       "c": 0,
       "why": "teach smb smth: *We were taught* first aid."
      },
      {
       "t": "suit (идти, быть к лицу)",
       "c": 1,
       "why": "*suit* в значении «идти»: пассива нет — This colour *suits* you."
      }
     ],
     "why": "Пассив — только у глаголов с «кого / что». happen, arrive, resemble, suit — без пассива.",
     "retry": {
      "cols": [
       "Пассив бывает",
       "Пассива нет"
      ],
      "cards": [
       {
        "t": "show",
        "c": 0,
        "why": "show smb smth: *We were shown* the museum."
       },
       {
        "t": "die",
        "c": 1,
        "why": "*die* — «умереть», нет «кого / что»: пассива нет."
       },
       {
        "t": "lend",
        "c": 0,
        "why": "lend smb smth: *I was lent* a bike."
       },
       {
        "t": "exist",
        "c": 1,
        "why": "*exist* — «существовать»: пассива нет."
       },
       {
        "t": "tell",
        "c": 0,
        "why": "tell smb smth: *We were told* the news."
       },
       {
        "t": "have (иметь)",
        "c": 1,
        "why": "*have* — «иметь»: пассива нет — We *have* a new library."
       },
       {
        "t": "promise",
        "c": 0,
        "why": "promise smb smth: *He was promised* a reward."
       },
       {
        "t": "seem",
        "c": 1,
        "why": "*seem* — «казаться»: пассива нет."
       }
      ],
      "why": "Пассив — только у глаголов с «кого / что». die, exist, have, seem — без пассива."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: после *was / were* — 3-я форма; «кому» после предмета — *to*; «кем?» — *by*.",
   "items": [
    {
     "s": "The first prize was given at Kate.",
     "bad": 5,
     "fix": [
      "to"
     ],
     "why": "Начали с предмета — перед человеком *to*: given *to* Kate.",
     "wrong": [
      {
       "a": [
        "for"
       ],
       "why": "«Кому вручили» — *to* Kate, не for."
      },
      {
       "a": [
        "by"
       ],
       "why": "*by Kate* — «Кейт вручила». А вручили ей: *to* Kate."
      }
     ],
     "pick": {
      "4": "*given* — 3-я форма, верно. Ошибка в предлоге."
     },
     "retry": {
      "s": "Free tea was offered for all the volunteers.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "why": "Начали с предмета — перед людьми *to*: offered *to* all the volunteers.",
      "wrong": [
       {
        "a": [
         "by"
        ],
        "why": "*by the volunteers* — «волонтёры предложили». А предложили им: *to*."
       },
       {
        "a": [
         "at"
        ],
        "why": "«Кому» — *to*, не at."
       }
      ],
      "pick": {
       "3": "*offered* — 3-я форма, верно. Ошибка в предлоге."
      }
     }
    },
    {
     "s": "Who was the castle built from?",
     "bad": 5,
     "fix": [
      "by"
     ],
     "why": "Вопрос «кем?» в пассиве — *by* в конце.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — «чем», а здесь «кем?»: *by*."
      }
     ],
     "pick": {
      "4": "*built* — 3-я форма, верно. Ошибка в предлоге."
     },
     "retry": {
      "s": "Which architect was the theatre designed with?",
      "bad": 6,
      "fix": [
       "by"
      ],
      "why": "Вопрос «каким архитектором?» в пассиве — *by* в конце.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "«Кем?» — *by*, а не from."
       }
      ],
      "pick": {
       "5": "*designed* — 3-я форма, верно. Ошибка в предлоге."
      }
     }
    },
    {
     "s": "I was gave a map at the tourist office.",
     "bad": 2,
     "fix": [
      "given"
     ],
     "why": "После *was* — 3-я форма: give – gave – *given*.",
     "wrong": [
      {
       "a": [
        "give"
       ],
       "why": "После *was* — 3-я форма: *given*."
      }
     ],
     "pick": {
      "1": "*was* на месте: I was given. Ошибка в форме глагола."
     },
     "retry": {
      "s": "We were tell the news by our teacher.",
      "bad": 2,
      "fix": [
       "told"
      ],
      "why": "После *were* — 3-я форма: tell – told – *told*.",
      "wrong": [
       {
        "a": [
         "telled"
        ],
        "why": "*tell* — неправильный глагол: tell – told – *told*."
       }
      ],
      "pick": {
       "1": "*were* на месте: We were told. Ошибка в форме глагола."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Новость о памятнике",
   "hint": "Пассив бывает только у глаголов с «кого / что». *happen, arrive, resemble, exist* — всегда в обычной форме.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые зря поставлены в пассив.",
     "text": "Last Saturday something funny was happened in our town. A new statue was given to the town by a local artist. At the opening, the mayor was shown the statue, and everyone laughed: the statue is resembled him! Later the artist was offered a job at the museum.",
     "ok": [
      5,
      36
     ],
     "notes": {
      "13": "*was given to the town* — верно: give smth to smb.",
      "27": "*was shown the statue* — верно: show smb smth.",
      "42": "*was offered a job* — верно: offer smb smth."
     },
     "why": "Ошибки: *was happened* → *happened*, *is resembled* → *resembles*. У happen и resemble пассива нет.",
     "retry": {
      "task": "Нажми на все глаголы, которые зря поставлены в пассив.",
      "text": "Our new library was opened last week. Lots of people were arrived early. Every child was given a free book, and a story was read to them by a famous writer. Sadly, the old library is not existed any more.",
      "ok": [
       11,
       37
      ],
      "notes": {
       "4": "*was opened* — верно: библиотеку открыли.",
       "16": "*was given a free book* — верно: give smb smth.",
       "24": "*was read to them* — верно: read smth to smb."
      },
      "why": "Ошибки: *were arrived* → *arrived*, *is not existed* → *doesn't exist*. У arrive и exist пассива нет."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*happen, arrive, resemble, fit, suit* — без пассива. Предмет + *to* + кому. «Кем?» — *by* в конце.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The accident was happened at night.",
       "ok": false,
       "why": "*happen* — без пассива: The accident *happened*.",
       "brief": "Правильно: happened."
      },
      {
       "s": "This dress really suits you.",
       "ok": true,
       "why": "Да: *suit* — без пассива, обычная форма.",
       "brief": "suits — верно."
      },
      {
       "s": "I was sent a postcard from Paris.",
       "ok": true,
       "why": "Да: начали с человека — *was sent* + что.",
       "brief": "was sent a postcard — верно."
      },
      {
       "s": "Who was this song written by?",
       "ok": true,
       "why": "Да: вопрос «кем?» — *by* в конце.",
       "brief": "written by — верно."
      },
      {
       "s": "Tom is resembled his dad.",
       "ok": false,
       "why": "*resemble* — без пассива: Tom *resembles* his dad.",
       "brief": "Правильно: resembles."
      }
     ],
     "why": "happen, resemble — без пассива; I was sent…; Who … by?",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The bus was arrived late.",
        "ok": false,
        "why": "*arrive* — без пассива: The bus *arrived* late.",
        "brief": "Правильно: arrived."
       },
       {
        "s": "These shoes don't fit me.",
        "ok": true,
        "why": "Да: *fit* — без пассива.",
        "brief": "don't fit — верно."
       },
       {
        "s": "A letter was sent to every family.",
        "ok": true,
        "why": "Да: начали с предмета — *to* + кому.",
        "brief": "sent to every family — верно."
       },
       {
        "s": "Who was the bridge built?",
        "ok": false,
        "why": "Вопрос «кем?» — нужно *by* в конце: built *by*?",
        "brief": "Правильно: built by?"
       },
       {
        "s": "My sister was offered a job.",
        "ok": true,
        "why": "Да: начали с человека — *was offered* + что.",
        "brief": "was offered a job — верно."
       }
      ],
      "why": "arrive, fit — без пассива; кому + что; Who … by?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Начали с человека — *to* не нужен. Вопрос «кем?» — *by* в конце.",
   "items": [
    {
     "ru": "Каждому бегуну дали медаль.",
     "words": [
      "Every",
      "runner",
      "was",
      "given",
      "a",
      "medal"
     ],
     "extra": [
      "to"
     ],
     "answer": "Every runner was given a medal.",
     "why": "Начали с человека: Every runner *was given* a medal.",
     "extraWhy": {
      "to": "Начали с человека — *to* не нужен."
     },
     "wrong": [
      {
       "a": "Every runner given was a medal.",
       "why": "Пассив: *was given*, а не given was."
      }
     ],
     "retry": {
      "ru": "Нам показали новый спортивный центр.",
      "words": [
       "We",
       "were",
       "shown",
       "the",
       "new",
       "sports",
       "centre"
      ],
      "extra": [
       "to"
      ],
      "answer": "We were shown the new sports centre.",
      "why": "Начали с человека: We *were shown* the new sports centre.",
      "extraWhy": {
       "to": "Начали с человека — *to* не нужен."
      },
      "wrong": [
       {
        "a": "We shown were the new sports centre.",
        "why": "Пассив: *were shown*, а не shown were."
       }
      ]
     }
    },
    {
     "ru": "Кем был построен этот мост?",
     "words": [
      "Who",
      "was",
      "this",
      "bridge",
      "built",
      "by"
     ],
     "extra": [
      "from"
     ],
     "answer": "Who was this bridge built by?",
     "why": "Вопрос «кем?»: Who + was + this bridge + built + *by*?",
     "extraWhy": {
      "from": "«Кем?» — *by*, а не from."
     },
     "wrong": [
      {
       "a": "Who was built this bridge by?",
       "why": "Порядок: Who was *this bridge* built by?"
      }
     ],
     "retry": {
      "ru": "Каким архитектором был спроектирован этот театр?",
      "words": [
       "Which",
       "architect",
       "was",
       "this",
       "theatre",
       "designed",
       "by"
      ],
      "extra": [
       "with"
      ],
      "answer": "Which architect was this theatre designed by?",
      "why": "Вопрос «кем?»: Which architect + was + this theatre + designed + *by*?",
      "extraWhy": {
       "with": "*with* — «чем», а «кем?» — *by*."
      },
      "wrong": [
       {
        "a": "Which architect was designed this theatre by?",
        "why": "Порядок: Which architect was *this theatre* designed by?"
       }
      ]
     }
    }
   ]
  }
 ]
};
