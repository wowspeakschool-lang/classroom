/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-good-better-best",
 "grade": 6,
 "group": "10+",
 "module": "Module 8 · Rules & regulations",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: good — better — the best",
 "memo": {
  "rule": "У нескольких слов формы сравнения («лучше», «самый лучший») — *особые*: их не строят через -er или more, а просто запоминают.",
  "table": {
   "head": [
    "Слово",
    "Двух сравниваем\n(… than)",
    "«Самый»\n(the …)"
   ],
   "rows": [
    [
     "{b:good}\nхороший",
     "{o:better}\nлучше",
     "the {p:best}\nсамый лучший"
    ],
    [
     "{b:bad}\nплохой",
     "{o:worse}\nхуже",
     "the {p:worst}\nсамый плохой"
    ],
    [
     "{b:many}, {b:much}\nмного",
     "{o:more}\nбольше",
     "the {p:most}\nбольше всего"
    ],
    [
     "{b:little}\nмало",
     "{o:less}\nменьше",
     "the {p:least}\nменьше всего"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как сказать в предложении",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Двух → *than*",
      "Our team is {o:better} *than* yours.\nНаша команда лучше, чем ваша."
     ],
     [
      "Из всех → *the …*\n+ in / of",
      "It's *the* {p:worst} day *of* the week.\nЭто самый плохой день недели."
     ],
     [
      "Больше / меньше",
      "I've got {o:more} books but {o:less} time *than* you.\nУ меня больше книг, но меньше времени, чем у тебя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This book is gooder than that one.",
    "good": "This book is better than that one.",
    "why": "От *good* нет -er: только *better*."
   },
   {
    "bad": "It's the baddest film.",
    "good": "It's the worst film.",
    "why": "*bad* → worse → *the worst*."
   },
   {
    "bad": "My bike is more better than yours.",
    "good": "My bike is better than yours.",
    "why": "*better* уже значит «лучше» — more не нужен."
   }
  ],
  "remember": "{o:better}, {o:worse}, {o:more}, {o:less} — сравниваем двух (+ *than*). *the* {p:best}, *the* {p:worst}, *the* {p:most}, *the* {p:least} — «самый» из всех.",
  "note": "*many* — с тем, что можно посчитать (books, friends), *much* и *little* — с тем, что посчитать нельзя (time, homework). А *more* и *the most* подходят и к тому, и к другому.",
  "examples": [
   {
    "en": "Fruit is better for you than sweets.",
    "ru": "Фрукты полезнее для тебя, чем сладости."
   },
   {
    "en": "The weather is worse today than yesterday.",
    "ru": "Сегодня погода хуже, чем вчера."
   },
   {
    "en": "Who has got the most books in your class?",
    "ru": "У кого больше всего книг в твоём классе?"
   },
   {
    "en": "I've got less free time on Mondays.",
    "ru": "По понедельникам у меня меньше свободного времени."
   },
   {
    "en": "This is the best day of the holidays!",
    "ru": "Это лучший день каникул!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини слово с его особой формой",
   "hint": "Эти формы не строятся по правилу -er / more — их запоминают: good → better, bad → worse, many → more, little → less.",
   "items": [
    {
     "pairs": [
      {
       "l": "good",
       "r": "better",
       "why": "good → *better* → the best."
      },
      {
       "l": "bad",
       "r": "worse",
       "why": "bad → *worse* → the worst."
      },
      {
       "l": "many",
       "r": "more",
       "why": "many → *more* → the most."
      },
      {
       "l": "little",
       "r": "less",
       "why": "little → *less* → the least."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "better",
        "r": "the best",
        "why": "good → better → *the best*."
       },
       {
        "l": "worse",
        "r": "the worst",
        "why": "bad → worse → *the worst*."
       },
       {
        "l": "more",
        "r": "the most",
        "why": "many / much → more → *the most*."
       },
       {
        "l": "less",
        "r": "the least",
        "why": "little → less → *the least*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Есть than — сравниваем двух: better, worse, more, less. Есть the — «самый»: the best, the worst, the most, the least.",
   "items": [
    {
     "q": "Our football team is ___ than your team. We always win!",
     "opts": [
      {
       "t": "better",
       "ok": true,
       "why": "Сравниваем две команды (than). От good — особая форма *better*."
      },
      {
       "t": "gooder",
       "why": "У good нет формы с -er. «Лучше» — *better*."
      },
      {
       "t": "the best",
       "why": "*the best* — «самая лучшая» из всех. Здесь сравниваем двух (than) — *better*."
      }
     ],
     "retry": {
      "q": "The film is ___ than the book. The book is much more interesting.",
      "opts": [
       {
        "t": "worse",
        "ok": true,
        "why": "Сравниваем двух (than). От bad — особая форма *worse*."
       },
       {
        "t": "badder",
        "why": "У bad нет формы с -er. «Хуже» — *worse*."
       },
       {
        "t": "the worst",
        "why": "*the worst* — «самый плохой» из всех. Здесь сравниваем двух (than) — *worse*."
       }
      ]
     }
    },
    {
     "q": "Sunday is the ___ day of the week.",
     "opts": [
      {
       "t": "best",
       "ok": true,
       "why": "Перед пропуском the, дальше of the week — «самый лучший»: *the best*."
      },
      {
       "t": "better",
       "why": "*better* — «лучше», когда сравниваем двух. Здесь «самый» из всех дней — *the best*."
      },
      {
       "t": "goodest",
       "why": "У good нет формы с -est. «Самый лучший» — *the best*."
      }
     ],
     "retry": {
      "q": "Monday is the ___ day of the week for me.",
      "opts": [
       {
        "t": "worst",
        "ok": true,
        "why": "Перед пропуском the, дальше of the week — «самый плохой»: *the worst*."
       },
       {
        "t": "worse",
        "why": "*worse* — «хуже», когда сравниваем двух. Здесь «самый» из всех дней — *the worst*."
       },
       {
        "t": "baddest",
        "why": "У bad нет формы с -est. «Самый плохой» — *the worst*."
       }
      ]
     }
    },
    {
     "q": "Who has got the ___ books in our class?",
     "opts": [
      {
       "t": "most",
       "ok": true,
       "why": "«Больше всего» из всех — *the most*."
      },
      {
       "t": "more",
       "why": "*more* — «больше», когда сравниваем двух (more … than). После the — *most*."
      },
      {
       "t": "many",
       "why": "*many* — просто «много». «Больше всего» — *the most*."
      }
     ],
     "retry": {
      "q": "My dad has got the ___ free time in our family. He's always busy.",
      "opts": [
       {
        "t": "least",
        "ok": true,
        "why": "«Меньше всего» из всех — *the least*."
       },
       {
        "t": "less",
        "why": "*less* — «меньше», когда сравниваем двух (less … than). После the — *least*."
       },
       {
        "t": "little",
        "why": "*little* — просто «мало». «Меньше всего» — *the least*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму слова в скобках",
   "hint": "good → better → the best, bad → worse → the worst, many / much → more → the most, little → less → the least.",
   "items": [
    {
     "q": "My cold is ___ today than yesterday. I'm staying in bed. (bad)",
     "answers": [
      "worse"
     ],
     "why": "Сравниваем «сегодня» и «вчера» (than): bad → *worse*.",
     "wrong": [
      {
       "a": [
        "badder",
        "more bad"
       ],
       "why": "От bad нет -er и more: только *worse*."
      },
      {
       "a": [
        "worst",
        "the worst"
       ],
       "why": "*the worst* — «самый плохой» из всех. Здесь сравниваем двух (than) — *worse*."
      }
     ],
     "other": "bad — особое слово. Как сказать «хуже»?",
     "retry": {
      "q": "The weather is ___ today than yesterday. It's cold and rainy. (bad)",
      "answers": [
       "worse"
      ],
      "why": "Сравниваем «сегодня» и «вчера» (than): bad → *worse*.",
      "wrong": [
       {
        "a": [
         "badder",
         "more bad"
        ],
        "why": "От bad нет -er и more: только *worse*."
       },
       {
        "a": [
         "worst",
         "the worst"
        ],
        "why": "*the worst* — «самый плохой» из всех. Здесь сравниваем двух (than) — *worse*."
       }
      ],
      "other": "bad — особое слово. Как сказать «хуже»?"
     }
    },
    {
     "q": "This is the ___ pizza in town! (good)",
     "answers": [
      "best"
     ],
     "why": "the … in town — «самая лучшая»: good → *the best*.",
     "wrong": [
      {
       "a": [
        "better"
       ],
       "why": "*better* — «лучше», когда сравниваем двух. Здесь «самая» — *best*."
      },
      {
       "a": [
        "goodest",
        "most good"
       ],
       "why": "От good нет -est и most: только *the best*."
      }
     ],
     "other": "good — особое слово. Как сказать «самый лучший»?",
     "retry": {
      "q": "She's the ___ singer in our school. (good)",
      "answers": [
       "best"
      ],
      "why": "the … in our school — «самая лучшая»: good → *the best*.",
      "wrong": [
       {
        "a": [
         "better"
        ],
        "why": "*better* — «лучше», когда сравниваем двух. Здесь «самая» — *best*."
       },
       {
        "a": [
         "goodest",
         "most good"
        ],
        "why": "От good нет -est и most: только *the best*."
       }
      ],
      "other": "good — особое слово. Как сказать «самый лучший»?"
     }
    },
    {
     "q": "Ann has got ___ friends than me. (many)",
     "answers": [
      "more"
     ],
     "why": "Сравниваем двух (than): many → *more*.",
     "wrong": [
      {
       "a": [
        "manier",
        "more many"
       ],
       "why": "От many нет -er: только *more*."
      },
      {
       "a": [
        "most",
        "the most"
       ],
       "why": "*the most* — «больше всего». Здесь сравниваем двух (than) — *more*."
      }
     ],
     "other": "many — особое слово. Как сказать «больше»?",
     "retry": {
      "q": "I've got ___ free time than my sister. She has got a lot of hobbies. (much)",
      "answers": [
       "more"
      ],
      "why": "Сравниваем двух (than): much → *more*.",
      "wrong": [
       {
        "a": [
         "mucher",
         "more much"
        ],
        "why": "От much нет -er: только *more*."
       },
       {
        "a": [
         "most",
         "the most"
        ],
        "why": "*the most* — «больше всего». Здесь сравниваем двух (than) — *more*."
       }
      ],
      "other": "much — особое слово. Как сказать «больше»?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Куда пойдём?",
   "hint": "Двух сравниваем (than) — better, worse, more, less. «Самый» (the) — the best, the worst, the most, the least.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт и Бен решают, в какое кафе пойти после школы.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go to Pizza Roma. Their pizza is ___ than at Mario's.",
       "opts": [
        {
         "t": "better",
         "ok": true,
         "why": "Сравниваем два кафе (than): *better*."
        },
        {
         "t": "gooder",
         "why": "У good нет формы с -er: *better*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? I think Mario's is the ___ café in town.",
       "opts": [
        {
         "t": "best",
         "ok": true,
         "why": "the … in town — «самое лучшее»: *the best*."
        },
        {
         "t": "better",
         "why": "*better* — «лучше» из двух. Здесь «самое лучшее в городе» — *the best*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But at lunchtime it's always full. It's got the ___ people of all the cafés.",
       "opts": [
        {
         "t": "most",
         "ok": true,
         "why": "«Больше всего» — *the most*."
        },
        {
         "t": "more",
         "why": "*more* — «больше» из двух (more … than). После the — *most*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's true. And the music there is ___ than at Pizza Roma. It's too loud!",
       "opts": [
        {
         "t": "worse",
         "ok": true,
         "why": "Сравниваем двух (than): bad → *worse*."
        },
        {
         "t": "badder",
         "why": "У bad нет формы с -er: *worse*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, Pizza Roma then. There's ___ noise there.",
       "opts": [
        {
         "t": "less",
         "ok": true,
         "why": "«Меньше шума» (по сравнению с Mario's): *less*."
        },
        {
         "t": "least",
         "why": "*the least* — «меньше всего» из всех. Здесь сравниваем два кафе — *less*."
        }
       ]
      }
     ],
     "why": "Двух сравниваем — better, worse, more, less; «самый» — the best, the most.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Бен спрашивает Кейт про футбольный матч школьной команды.",
      "lines": [
       {
        "who": 1,
        "t": "How was the match, Kate?"
       },
       {
        "who": 0,
        "t": "Terrible! It was the ___ match of the year.",
        "opts": [
         {
          "t": "worst",
          "ok": true,
          "why": "the … of the year — «самый плохой»: *the worst*."
         },
         {
          "t": "worse",
          "why": "*worse* — «хуже» из двух. Здесь «самый плохой за год» — *the worst*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? Our team was ___ last week.",
        "opts": [
         {
          "t": "better",
          "ok": true,
          "why": "Сравниваем «сегодня» и «на прошлой неделе»: *better*."
         },
         {
          "t": "best",
          "why": "*the best* — «самый лучший» из всех. Здесь сравниваем два матча — *better*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes. This week they had ___ time for training.",
        "opts": [
         {
          "t": "less",
          "ok": true,
          "why": "Меньше, чем обычно: little → *less*."
         },
         {
          "t": "littler",
          "why": "У little нет формы с -er: *less*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Who scored the ___ goals?",
        "opts": [
         {
          "t": "most",
          "ok": true,
          "why": "«Больше всего голов» — *the most*."
         },
         {
          "t": "more",
          "why": "*more* — «больше» из двух. После the — *most*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Nick, of course. He's the ___ player in our team.",
        "opts": [
         {
          "t": "best",
          "ok": true,
          "why": "the … in our team — «самый лучший»: *the best*."
         },
         {
          "t": "goodest",
          "why": "У good нет формы с -est: *the best*."
         }
        ]
       }
      ],
      "why": "Двух сравниваем — better, less; «самый» — the worst, the most, the best."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди особые формы",
   "hint": "Ищи better, best, worse, worst, more, most, less, least.",
   "items": [
    {
     "task": "Нажми на все особые формы сравнения — от good, bad, many / much, little.",
     "text": "Ann is my best friend. She is better at English than me, but I am better at Maths. Her handwriting is worse than mine. She has got more books than me.",
     "ok": [
      3,
      7,
      15,
      21,
      27
     ],
     "notes": {
      "3": "*best* — от good: my best friend — мой лучший друг.",
      "7": "*better* — от good: лучше.",
      "15": "*better* — от good: лучше.",
      "21": "*worse* — от bad: хуже.",
      "27": "*more* — от many: больше."
     },
     "why": "good → better → best, bad → worse → worst, many → more → most.",
     "retry": {
      "task": "Нажми на все особые формы сравнения — от good, bad, many / much, little.",
      "text": "Yesterday was the worst day of the week. It rained and I had less time for football. Today is better. I've got the most free time on Saturdays!",
      "ok": [
       3,
       13,
       19,
       23
      ],
      "notes": {
       "3": "*worst* — от bad: самый плохой.",
       "13": "*less* — от little: меньше.",
       "19": "*better* — от good: лучше.",
       "23": "*most* — от much: больше всего."
      },
      "why": "bad → worse → worst, little → less → least, good → better → best, much → more → most."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "У good, bad, many, much, little нет форм с -er / -est. Есть than — форма «лучше / хуже»; есть the — «самый».",
   "items": [
    {
     "s": "My new phone is gooder than my old one.",
     "bad": 4,
     "fix": [
      "better"
     ],
     "why": "Сравниваем двух (than): good → *better*.",
     "wrong": [
      {
       "a": [
        "best",
        "the best"
       ],
       "why": "*the best* — «самый лучший». Здесь сравниваем два телефона (than) — *better*."
      }
     ],
     "retry": {
      "s": "This cake is badder than that one.",
      "bad": 3,
      "fix": [
       "worse"
      ],
      "why": "Сравниваем двух (than): bad → *worse*.",
      "wrong": [
       {
        "a": [
         "worst",
         "the worst"
        ],
        "why": "*the worst* — «самый плохой». Здесь сравниваем два торта (than) — *worse*."
       }
      ]
     }
    },
    {
     "s": "It was the baddest day of my holidays.",
     "bad": 3,
     "fix": [
      "worst"
     ],
     "why": "«Самый плохой» — the *worst*.",
     "wrong": [
      {
       "a": [
        "worse"
       ],
       "why": "*worse* — «хуже» из двух. После the — «самый»: *worst*."
      }
     ],
     "retry": {
      "s": "This is the goodest film of the year.",
      "bad": 3,
      "fix": [
       "best"
      ],
      "why": "«Самый лучший» — the *best*.",
      "wrong": [
       {
        "a": [
         "better"
        ],
        "why": "*better* — «лучше» из двух. После the — «самый»: *best*."
       }
      ]
     }
    },
    {
     "s": "I've got littler free time than my sister.",
     "bad": 2,
     "fix": [
      "less"
     ],
     "why": "Сравниваем двух (than): little → *less*.",
     "wrong": [
      {
       "a": [
        "least"
       ],
       "why": "*the least* — «меньше всего». Здесь сравниваем двух (than) — *less*."
      }
     ],
     "retry": {
      "s": "There are manier books in this library than in our school.",
      "bad": 2,
      "fix": [
       "more"
      ],
      "why": "Сравниваем двух (than): many → *more*.",
      "wrong": [
       {
        "a": [
         "most"
        ],
        "why": "*the most* — «больше всего». Здесь сравниваем двух (than) — *more*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "than — better, worse, more, less. the — best, worst, most, least. Форм gooder, badder, littler не бывает.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "For me, summer is better than winter.",
       "ok": true,
       "why": "Здесь всё верно: сравниваем двух (than) — *better*.",
       "brief": "than → better."
      },
      {
       "s": "This is the worse film I know.",
       "ok": false,
       "why": "«Самый плохой» из всех — *the worst*: This is the worst film I know.",
       "brief": "«Самый» — the worst."
      },
      {
       "s": "We've got more lessons on Monday than on Friday.",
       "ok": true,
       "why": "Здесь всё верно: «больше» (than) — *more*.",
       "brief": "than → more."
      },
      {
       "s": "Kate has got the less homework in our class.",
       "ok": false,
       "why": "«Меньше всего» — *the least*: Kate has got the least homework in our class.",
       "brief": "«Меньше всего» — the least."
      },
      {
       "s": "Your English is gooder than mine.",
       "ok": false,
       "why": "У good нет формы с -er: Your English is *better* than mine.",
       "brief": "good → better."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "This is the best café in our town.",
        "ok": true,
        "why": "Здесь всё верно: «самое лучшее» — *the best*.",
        "brief": "«Самое» — the best."
       },
       {
        "s": "My cold is badder today.",
        "ok": false,
        "why": "У bad нет формы с -er: My cold is *worse* today.",
        "brief": "bad → worse."
       },
       {
        "s": "Leo has got the most friends in our class.",
        "ok": true,
        "why": "Здесь всё верно: «больше всего» — *the most*.",
        "brief": "«Больше всего» — the most."
       },
       {
        "s": "I've got least time than you.",
        "ok": false,
        "why": "Сравниваем двух (than) — *less*: I've got less time than you.",
        "brief": "than → less."
       },
       {
        "s": "Ann is the better pupil in the class.",
        "ok": false,
        "why": "«Самая лучшая» из всех в классе — *the best*: Ann is the best pupil in the class.",
        "brief": "«Самая» — the best."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни и напиши",
   "hint": "Двух — особая форма + than (better than, worse than). Из всех — the + особая форма (the most, the least).",
   "items": [
    {
     "src": "Tom's marks are good. Ann's marks are very good.",
     "task": "Сравни оценки. Начни с *Ann's marks* (good).",
     "answers": [
      "Ann's marks are better than Tom's marks.",
      "Ann's marks are better than Tom's."
     ],
     "why": "Сравниваем двух: good → *better* + than.",
     "wrong": [
      {
       "a": [
        "Ann's marks are gooder than Tom's marks.",
        "Ann's marks are gooder than Tom's."
       ],
       "why": "У good нет формы с -er: *better*."
      },
      {
       "a": [
        "Ann's marks are more good than Tom's marks.",
        "Ann's marks are more good than Tom's.",
        "Ann's marks are more better than Tom's."
       ],
       "why": "Особая форма — *better*, без more."
      }
     ],
     "other": "Образец: Ann's marks are … than Tom's marks.",
     "retry": {
      "src": "The weather on Monday was bad. The weather on Tuesday was very bad.",
      "task": "Сравни погоду. Начни с *The weather on Tuesday* (bad).",
      "answers": [
       "The weather on Tuesday was worse than on Monday.",
       "The weather on Tuesday was worse than the weather on Monday."
      ],
      "why": "Сравниваем двух: bad → *worse* + than.",
      "wrong": [
       {
        "a": [
         "The weather on Tuesday was badder than on Monday.",
         "The weather on Tuesday was badder than the weather on Monday."
        ],
        "why": "У bad нет формы с -er: *worse*."
       },
       {
        "a": [
         "The weather on Tuesday was more bad than on Monday.",
         "The weather on Tuesday was worst than on Monday."
        ],
        "why": "Двух сравниваем через особую форму *worse*."
       }
      ],
      "other": "Образец: The weather on Tuesday was … than on Monday."
     }
    },
    {
     "src": "Tom made 5 mistakes in the test. Sam made 8 mistakes. Nick made 12 mistakes.",
     "task": "Скажи, у кого больше всего ошибок. Начни с *Nick made the…*",
     "answers": [
      "Nick made the most mistakes."
     ],
     "why": "Из всех троих — «больше всего»: *the most*.",
     "wrong": [
      {
       "a": [
        "Nick made the more mistakes."
       ],
       "why": "*more* — «больше» из двух. Из всех — *the most*."
      },
      {
       "a": [
        "Nick made the many mistakes.",
        "Nick made the most many mistakes."
       ],
       "why": "«Больше всего» — особая форма *the most*."
      }
     ],
     "other": "Образец: Nick made the … mistakes.",
     "retry": {
      "src": "Tom has got two hours of free time. Sam has got one hour. Nick has got thirty minutes.",
      "task": "Скажи, у кого меньше всего свободного времени. Начни с *Nick has got the…*",
      "answers": [
       "Nick has got the least free time.",
       "Nick has got the least time."
      ],
      "why": "Из всех троих — «меньше всего»: *the least*.",
      "wrong": [
       {
        "a": [
         "Nick has got the less free time.",
         "Nick has got the less time."
        ],
        "why": "*less* — «меньше» из двух. Из всех — *the least*."
       },
       {
        "a": [
         "Nick has got the littlest free time.",
         "Nick has got the littlest time."
        ],
        "why": "У little нет формы с -est: *the least*."
       }
      ],
      "other": "Образец: Nick has got the … free time."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Особые формы есть только у good, bad, many, much, little. Остальные слова сравниваются по правилу: -er / -est или more / the most.",
   "items": [
    {
     "q": "У четырёх слов особые формы сравнения. Какое слово лишнее?",
     "cards": [
      {
       "t": "good",
       "why": "good → better → the best — особые формы. Подходит."
      },
      {
       "t": "bad",
       "why": "bad → worse → the worst — особые формы. Подходит."
      },
      {
       "t": "many",
       "why": "many → more → the most — особые формы. Подходит."
      },
      {
       "t": "little",
       "why": "little → less → the least — особые формы. Подходит."
      },
      {
       "t": "tall",
       "ok": true,
       "why": "tall → taller → the tallest: обычное правило -er / -est, особых форм нет."
      }
     ],
     "why": "good, bad, many, little меняются целиком; tall — по правилу.",
     "retry": {
      "q": "Четыре формы значат «самый …». Какая лишняя?",
      "cards": [
       {
        "t": "the best",
        "why": "*the best* — самый лучший. Подходит."
       },
       {
        "t": "the worst",
        "why": "*the worst* — самый плохой. Подходит."
       },
       {
        "t": "the most",
        "why": "*the most* — больше всего. Подходит."
       },
       {
        "t": "the least",
        "why": "*the least* — меньше всего. Подходит."
       },
       {
        "t": "better",
        "ok": true,
        "why": "*better* — «лучше»: так сравнивают двух, а не выбирают «самый»."
       }
      ],
      "why": "the best, the worst, the most, the least — «самый»; better — сравнение двух."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "«Самый» — the best / the worst; сравниваем двух — more / less + than.",
   "items": [
    {
     "ru": "Это лучший день в моей жизни!",
     "words": [
      "this",
      "is",
      "the",
      "best",
      "day",
      "of",
      "my",
      "life"
     ],
     "extra": [
      "better"
     ],
     "extraWhy": {
      "better": "*better* — «лучше» из двух. «Лучший в жизни» — *the best*."
     },
     "answer": "This is the best day of my life!",
     "why": "«Самый лучший» — *the best* day of my life.",
     "other": "Начни с This is the …",
     "retry": {
      "ru": "Это худший фильм года.",
      "words": [
       "this",
       "is",
       "the",
       "worst",
       "film",
       "of",
       "the",
       "year"
      ],
      "extra": [
       "worse"
      ],
      "extraWhy": {
       "worse": "*worse* — «хуже» из двух. «Худший за год» — *the worst*."
      },
      "answer": "This is the worst film of the year.",
      "why": "«Самый плохой» — *the worst* film of the year.",
      "other": "Начни с This is the …"
     }
    },
    {
     "ru": "У меня меньше домашних заданий, чем у тебя.",
     "words": [
      "I",
      "have",
      "got",
      "less",
      "homework",
      "than",
      "you"
     ],
     "extra": [
      "least"
     ],
     "extraWhy": {
      "least": "*the least* — «меньше всего». Здесь сравниваем двух (than) — *less*."
     },
     "answer": "I have got less homework than you.",
     "why": "Сравниваем двух: *less* homework than you.",
     "other": "Начни с I have got …",
     "retry": {
      "ru": "У Анны больше друзей, чем у Тома.",
      "words": [
       "Ann",
       "has",
       "got",
       "more",
       "friends",
       "than",
       "Tom"
      ],
      "extra": [
       "most"
      ],
      "extraWhy": {
       "most": "*the most* — «больше всего». Здесь сравниваем двух (than) — *more*."
      },
      "answer": "Ann has got more friends than Tom.",
      "why": "Сравниваем двух: *more* friends than Tom.",
      "other": "Начни с Ann has got …"
     }
    }
   ]
  }
 ]
};
