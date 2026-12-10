/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-was-were",
 "grade": 3,
 "group": "7-9",
 "module": "Module 2 · Family moments",
 "topic": "to be (Past: was/were)",
 "title": "was / were: был, были",
 "video": "7+/Was, were+feelings.mp4",
 "memo": {
  "rule": "*Сейчас* — am, is, are. *Раньше* (вчера, год назад) — {b:was} или {o:were}: «был, была, было, были».",
  "table": {
   "head": [
    "",
    "Сейчас",
    "Раньше"
   ],
   "rows": [
    [
     "*I*\nя",
     "I {p:am} at home.\nЯ дома.",
     "I {b:was} at home.\nЯ был дома."
    ],
    [
     "*he, she, it*\n(Lulu)",
     "Lulu {p:is} happy.\nЛулу весёлая.",
     "Lulu {b:was} happy.\nЛулу была весёлая."
    ],
    [
     "*we, you, they*\n(Larry and Lulu)",
     "We {p:are} at school.\nМы в школе.",
     "We {o:were} at school.\nМы были в школе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки: это уже было",
    "head": [
     "Слово",
     "По-русски"
    ],
    "rows": [
     [
      "{g:yesterday}",
      "вчера"
     ],
     [
      "{g:last} week",
      "на прошлой неделе"
     ],
     [
      "{g:last} month",
      "в прошлом месяце"
     ],
     [
      "{g:last} year",
      "в прошлом году"
     ],
     [
      "two days {g:ago}",
      "два дня *назад*"
     ],
     [
      "{g:in} 1975",
      "в 1975 году"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We was at the park.",
    "good": "We were at the park.",
    "why": "С *we* — *were*."
   },
   {
    "bad": "I were at home yesterday.",
    "good": "I was at home yesterday.",
    "why": "С *I* — *was*."
   },
   {
    "bad": "Lulu is at the zoo yesterday.",
    "good": "Lulu was at the zoo yesterday.",
    "why": "*yesterday* — это уже было: *was*."
   }
  ],
  "remember": "{b:was} — I, he, she, it (один). {o:were} — we, you, they. С *you* всегда {o:were}: You {o:were} at home.",
  "note": "Видишь *yesterday*, *last …*, *… ago*, *in 1975* — значит, это уже было: нужно {b:was} или {o:were}.",
  "examples": [
   {
    "en": "I was at home yesterday.",
    "ru": "Вчера я был дома."
   },
   {
    "en": "Grandma was a little girl in 1975.",
    "ru": "В 1975 году бабушка была маленькой девочкой."
   },
   {
    "en": "We were at the park two days ago.",
    "ru": "Два дня назад мы были в парке."
   },
   {
    "en": "Larry and Lulu were happy last week.",
    "ru": "На прошлой неделе Ларри и Лулу были весёлые."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Was или were?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один — I, he, she, it — *was*. Много (we, they) и *you* — *were*.",
   "items": [
    {
     "cols": [
      "*was*",
      "*were*"
     ],
     "why": "Один (I, Larry, Grandma, it) — *was*. Много (we, they, Larry and Lulu) и *you* — *were*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — *was*: I was."
      },
      {
       "t": "Larry",
       "c": 0,
       "why": "Larry — он один (*he*): Larry was."
      },
      {
       "t": "we",
       "c": 1,
       "why": "*we* — нас много: we were."
      },
      {
       "t": "Grandma",
       "c": 0,
       "why": "Grandma — она одна (*she*): Grandma was."
      },
      {
       "t": "they",
       "c": 1,
       "why": "*they* — их много: they were."
      },
      {
       "t": "you",
       "c": 1,
       "why": "С *you* всегда *were*: you were."
      },
      {
       "t": "Larry and Lulu",
       "c": 1,
       "why": "Ларри и Лулу — их двое, это *they*: Larry and Lulu were."
      },
      {
       "t": "it",
       "c": 0,
       "why": "*it* — один предмет или животное: it was."
      }
     ],
     "retry": {
      "cols": [
       "*was*",
       "*were*"
      ],
      "why": "Один (she, he, Nanny Shine, Chuckles) — *was*. Много (we, Mummy and Daddy) и *you* — *were*.",
      "cards": [
       {
        "t": "she",
        "c": 0,
        "why": "*she* — она одна: she was."
       },
       {
        "t": "Mummy and Daddy",
        "c": 1,
        "why": "Мама и папа — их двое, это *they*: Mummy and Daddy were."
       },
       {
        "t": "Nanny Shine",
        "c": 0,
        "why": "Nanny Shine — она одна (*she*): Nanny Shine was."
       },
       {
        "t": "we",
        "c": 1,
        "why": "*we* — нас много: we were."
       },
       {
        "t": "he",
        "c": 0,
        "why": "*he* — он один: he was."
       },
       {
        "t": "you",
        "c": 1,
        "why": "С *you* всегда *were*: you were."
       },
       {
        "t": "Chuckles",
        "c": 0,
        "why": "Chuckles — он один (*he*): Chuckles was."
       },
       {
        "t": "Grandma and Grandpa",
        "c": 1,
        "why": "Бабушка и дедушка — их двое, это *they*: Grandma and Grandpa were."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был вчера?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Уже было — *was* (один) или *were* (много, you). Сейчас (*now*) — *am, is, are*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Lulu"
     ],
     "scene": "Лулу рассказывает Нэнни Шайн, где она была вчера.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Lulu! Tell me about yesterday."
      },
      {
       "who": 1,
       "t": "Yesterday I ___ at the zoo with Larry and Grandpa!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "*yesterday* — уже было, а с *I* — *was*."
        },
        {
         "t": "were",
         "why": "*were* — для we, you, they. С *I* говорим *was*: I was at the zoo."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, I ___ at the zoo two days ago!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "*two days ago* — два дня назад, это уже было: I *was*."
        },
        {
         "t": "am",
         "why": "*am* — это сейчас. А *two days ago* — два дня назад, значит *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "The monkeys ___ very funny!",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Обезьянок много (*they*) — *were*."
        },
        {
         "t": "was",
         "why": "*was* — когда один. Обезьянок много (monkey*s*) — *were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And now you ___ at home. Let's have tea!",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "*now* — сейчас. Сейчас с *you* — *are*: you are at home."
        },
        {
         "t": "were",
         "why": "*were* — это уже было. А здесь *now* — сейчас, значит *are*."
        }
       ]
      }
     ],
     "why": "Было: I/he/she/it *was*, we/you/they *were*. Сейчас (now): am, is, are.",
     "retry": {
      "names": [
       "Grandpa",
       "Larry"
      ],
      "scene": "Ларри рассказывает дедушке про прошлую неделю.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, tell me about last week!"
       },
       {
        "who": 1,
        "t": "Last week we ___ at the park with Nanny Shine.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "*last week* — уже было, а с *we* — *were*."
         },
         {
          "t": "was",
          "why": "*was* — для одного. *we* — нас много: we were."
         }
        ]
       },
       {
        "who": 0,
        "t": "I ___ at that park with your daddy in 1995!",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "*in 1995* — давно, это уже было. С *I* — *was*."
         },
         {
          "t": "am",
          "why": "*am* — это сейчас. А *in 1995* — давно, значит *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! Daddy ___ a little boy then!",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Папа один (*he*), и это было давно — *was*."
         },
         {
          "t": "were",
          "why": "*were* — для we, you, they. Папа один (*he*) — *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And now he ___ a big man.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*now* — сейчас. Сейчас с *he* — *is*."
         },
         {
          "t": "was",
          "why": "*was* — это уже было. А здесь *now* — сейчас, значит *is*."
         }
        ]
       }
      ],
      "why": "Было: I/he/she/it *was*, we/you/they *were*. Сейчас (now): am, is, are."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "*was / were* — про то, что *уже было*: вчера, раньше, давно.",
   "items": [
    {
     "q": "Какое слово НЕ про то, что уже было?",
     "cards": [
      {
       "t": "yesterday",
       "why": "*yesterday* — вчера, это уже было: I was at home yesterday."
      },
      {
       "t": "last week",
       "why": "*last week* — на прошлой неделе, это уже было: we were at the park last week."
      },
      {
       "t": "now",
       "ok": true,
       "why": "*now* — сейчас. Сейчас говорим am, is, are: I am at home now."
      },
      {
       "t": "two days ago",
       "why": "*two days ago* — два дня назад, это уже было: Lulu was at school two days ago."
      }
     ],
     "why": "yesterday, last week, two days ago — это уже было (*was / were*). *now* — сейчас (*am, is, are*).",
     "retry": {
      "q": "Какое слово НЕ подходит к *was / were*?",
      "cards": [
       {
        "t": "last year",
        "why": "*last year* — в прошлом году, это уже было: I was at the zoo last year."
       },
       {
        "t": "in 1975",
        "why": "*in 1975* — давно, это уже было: Grandma was a little girl in 1975."
       },
       {
        "t": "tomorrow",
        "ok": true,
        "why": "*tomorrow* — завтра, этого ещё не было. *was / were* — только про то, что уже было."
       },
       {
        "t": "last month",
        "why": "*last month* — в прошлом месяце, это уже было: we were at the park last month."
       }
      ],
      "why": "last year, in 1975, last month — это уже было (*was / were*). *tomorrow* — завтра, это ещё будет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала *кто*, потом *was / were*, потом *где*. Один — *was*, много — *were*.",
   "items": [
    {
     "ru": "Вчера мы были в парке.",
     "words": [
      "we",
      "were",
      "at",
      "the",
      "park",
      "yesterday"
     ],
     "extra": [
      "was"
     ],
     "answer": "We were at the park yesterday.",
     "alt": [
      "Yesterday we were at the park."
     ],
     "why": "*we* — нас много, значит *were*: We were at the park yesterday.",
     "extraWhy": {
      "was": "*was* — для одного. С *we* — *were*: we were."
     },
     "wrong": [
      {
       "a": "were we at the park yesterday",
       "why": "Когда *were* стоит первым, получается вопрос. А нам надо рассказать: *We were* at the park yesterday."
      }
     ],
     "retry": {
      "ru": "На прошлой неделе бабушка была дома.",
      "words": [
       "Grandma",
       "was",
       "at",
       "home",
       "last week"
      ],
      "extra": [
       "were"
      ],
      "answer": "Grandma was at home last week.",
      "alt": [
       "Last week Grandma was at home."
      ],
      "why": "Бабушка одна (*she*) — *was*: Grandma was at home last week.",
      "extraWhy": {
       "were": "*were* — для we, you, they. Бабушка одна — *was*."
      },
      "wrong": [
       {
        "a": "was grandma at home last week",
        "why": "Когда *was* стоит первым, получается вопрос. А нам надо рассказать: *Grandma was* at home last week."
       }
      ]
     }
    },
    {
     "ru": "Два дня назад Ларри был в школе.",
     "words": [
      "Larry",
      "was",
      "at",
      "school",
      "two days ago"
     ],
     "extra": [
      "were"
     ],
     "answer": "Larry was at school two days ago.",
     "alt": [
      "Two days ago Larry was at school."
     ],
     "why": "Ларри один (*he*) — *was*: Larry was at school two days ago.",
     "extraWhy": {
      "were": "*were* — для we, you, they. Ларри один — *was*."
     },
     "retry": {
      "ru": "Вчера Лулу и Ларри были в саду.",
      "words": [
       "Lulu",
       "and",
       "Larry",
       "were",
       "in",
       "the",
       "garden",
       "yesterday"
      ],
      "extra": [
       "was"
      ],
      "answer": "Lulu and Larry were in the garden yesterday.",
      "alt": [
       "Yesterday Lulu and Larry were in the garden.",
       "Larry and Lulu were in the garden yesterday.",
       "Yesterday Larry and Lulu were in the garden."
      ],
      "why": "Лулу и Ларри — их двое (*they*), значит *were*.",
      "extraWhy": {
       "was": "*was* — для одного. Лулу и Ларри — двое, нужно *were*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри, *кто* перед was / were: один — *was*, много — *were*.",
   "items": [
    {
     "task": "Нажми на все *was* и *were*, которые стоят неправильно.",
     "text": "Yesterday Larry and Lulu were at the zoo. Larry were very happy. The monkeys was funny. Grandpa was with them.",
     "ok": [
      9,
      14
     ],
     "notes": {
      "4": "Ларри и Лулу — их двое: *were* стоит правильно.",
      "9": "Ларри один (*he*) — нужно *was*: Larry was very happy.",
      "14": "Обезьянок много (monkey*s*) — нужно *were*: The monkeys were funny.",
      "17": "Дедушка один (*he*) — *was* стоит правильно."
     },
     "why": "Один (Larry, Grandpa) — *was*. Много (Larry and Lulu, the monkeys) — *were*.",
     "retry": {
      "task": "Нажми на все *was* и *were*, которые стоят неправильно.",
      "text": "Last week Lulu was at the park. Larry and Chuckles was with her. They were very happy. Nanny Shine were there too.",
      "ok": [
       10,
       19
      ],
      "notes": {
       "3": "Лулу одна (*she*) — *was* стоит правильно.",
       "10": "Ларри и Чаклз — их двое, нужно *were*: Larry and Chuckles were with her.",
       "14": "*They* — их много: *were* стоит правильно.",
       "19": "Нэнни Шайн одна (*she*) — нужно *was*: Nanny Shine was there too."
      },
      "why": "Один (Lulu, Nanny Shine) — *was*. Много (Larry and Chuckles, they) — *were*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Прочитай предложение и реши: оно составлено правильно?",
   "hint": "Проверь две вещи: один — *was*, много и you — *were*; и было ли это уже (yesterday, last week…).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I was at school yesterday.",
       "ok": true,
       "why": "С *I* — *was*, и *yesterday* — уже было. Всё верно.",
       "brief": "I — was."
      },
      {
       "s": "We was at the park last week.",
       "ok": false,
       "why": "С *we* нужно *were*: We were at the park last week.",
       "brief": "We — were."
      },
      {
       "s": "Grandma were at home.",
       "ok": false,
       "why": "Бабушка одна (*she*) — нужно *was*: Grandma was at home.",
       "brief": "Grandma — was."
      },
      {
       "s": "Larry and Lulu were happy yesterday.",
       "ok": true,
       "why": "Ларри и Лулу — двое (*they*), значит *were*. Всё верно.",
       "brief": "Двое — were."
      },
      {
       "s": "Larry is at the zoo yesterday.",
       "ok": false,
       "why": "*yesterday* — это уже было, нужно *was*: Larry was at the zoo yesterday.",
       "brief": "yesterday — was."
      }
     ],
     "why": "I, he, she, it — *was*; we, you, they — *were*. yesterday, last week — это уже было.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "You were at home two days ago.",
        "ok": true,
        "why": "С *you* — всегда *were*. Всё верно.",
        "brief": "You — were."
       },
       {
        "s": "Chuckles were in the garden.",
        "ok": false,
        "why": "Чаклз один (*he*) — нужно *was*: Chuckles was in the garden.",
        "brief": "Chuckles — was."
       },
       {
        "s": "They was at school last month.",
        "ok": false,
        "why": "С *they* нужно *were*: They were at school last month.",
        "brief": "They — were."
       },
       {
        "s": "Grandpa was a little boy in 1975.",
        "ok": true,
        "why": "Дедушка один (*he*) — *was*, и *in 1975* — давно. Всё верно.",
        "brief": "Grandpa — was."
       },
       {
        "s": "Lulu and I are at the park yesterday.",
        "ok": false,
        "why": "*yesterday* — это уже было, а *Lulu and I* — это *we*: Lulu and I were at the park yesterday.",
        "brief": "yesterday — were."
       }
      ],
      "why": "I, he, she, it — *was*; we, you, they — *were*. yesterday, last month, in 1975 — это уже было."
     }
    }
   ]
  }
 ]
};
