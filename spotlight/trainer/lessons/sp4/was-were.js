/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-was-were",
 "grade": 4,
 "group": "7-9",
 "module": "Module 5 · Where were you yesterday?",
 "topic": "to be (Past: was/were)",
 "title": "was / were: где ты был вчера?",
 "video": "7+/Was, were+feelings.mp4",
 "memo": {
  "rule": "Вчера, на прошлой неделе, давно — это *уже было*. Вместо am / is / are говорим {b:was} или {o:were}: «был, была, было, были».",
  "table": {
   "head": [
    "",
    "Сейчас",
    "Уже было"
   ],
   "rows": [
    [
     "*I*",
     "I {p:am} hungry.\nЯ голодный.",
     "I {b:was} hungry.\nЯ был голодный."
    ],
    [
     "*he, she, it*\n(Lulu)",
     "Lulu {p:is} at school.\nЛулу в школе.",
     "Lulu {b:was} at school.\nЛулу была в школе."
    ],
    [
     "*we, you, they*\n(my friends)",
     "We {p:are} in the park.\nМы в парке.",
     "We {o:were} in the park.\nМы были в парке."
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
      "{g:last} week / month / year",
      "на прошлой неделе / в прошлом месяце / в прошлом году"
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
    "bad": "My friends was at the party.",
    "good": "My friends were at the party.",
    "why": "Друзей много — *were*."
   },
   {
    "bad": "Mum were at work yesterday.",
    "good": "Mum was at work yesterday.",
    "why": "Мама одна (*she*) — *was*."
   },
   {
    "bad": "I am at the zoo last week.",
    "good": "I was at the zoo last week.",
    "why": "*last week* — уже было: *was*."
   }
  ],
  "remember": "{b:was} — I, he, she, it. {o:were} — we, you, they. С *you* — всегда {o:were}.",
  "note": "Видишь *yesterday*, *last …*, *… ago*, *in 1975*? Значит, это уже было: {b:was} или {o:were}. Видишь *now*? Это сейчас: am, is, are.",
  "examples": [
   {
    "en": "I was at Ben's party yesterday.",
    "ru": "Вчера я был на празднике у Бена."
   },
   {
    "en": "Lulu was ill last week.",
    "ru": "На прошлой неделе Лулу болела."
   },
   {
    "en": "My friends were at the zoo two days ago.",
    "ru": "Два дня назад мои друзья были в зоопарке."
   },
   {
    "en": "Granny was eight in 1965.",
    "ru": "В 1965 году бабушке было восемь лет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "was или were?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один (I, he, she, it) — *was*. Много (we, they) и *you* — *were*.",
   "items": [
    {
     "cols": [
      "*was*",
      "*were*"
     ],
     "why": "Один (I, Mum, Lulu, my dog) — *was*. Много (we, Mum and Dad) и *you* — *were*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — *was*: I was hungry."
      },
      {
       "t": "Mum and Dad",
       "c": 1,
       "why": "Мама и папа — их двое (*they*): Mum and Dad were at work."
      },
      {
       "t": "Lulu",
       "c": 0,
       "why": "Лулу одна (*she*): Lulu was at school."
      },
      {
       "t": "you",
       "c": 1,
       "why": "С *you* всегда *were*: you were at home."
      },
      {
       "t": "my dog",
       "c": 0,
       "why": "Собака одна (*it*): my dog was hungry."
      },
      {
       "t": "we",
       "c": 1,
       "why": "*we* — нас много: we were in the park."
      }
     ],
     "retry": {
      "cols": [
       "*was*",
       "*were*"
      ],
      "why": "Один (Granny, it, my friend, Larry) — *was*. Много (they, the children) — *were*.",
      "cards": [
       {
        "t": "Granny",
        "c": 0,
        "why": "Бабушка одна (*she*): Granny was at home."
       },
       {
        "t": "they",
        "c": 1,
        "why": "*they* — их много: they were at the zoo."
       },
       {
        "t": "it",
        "c": 0,
        "why": "*it* — один: it was cold."
       },
       {
        "t": "the children",
        "c": 1,
        "why": "Детей много (*they*): the children were at school."
       },
       {
        "t": "my friend",
        "c": 0,
        "why": "Друг один (*he*): my friend was ill."
       },
       {
        "t": "Larry and I",
        "c": 1,
        "why": "Ларри и я — это *we*: Larry and I were at the party."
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
      "Mum",
      "Larry"
     ],
     "scene": "Ларри рассказывает маме, где он был вчера.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Larry! Tell me about yesterday."
      },
      {
       "who": 1,
       "t": "Yesterday I ___ at Ben's birthday party!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "*yesterday* — уже было, а с *I* — *was*."
        },
        {
         "t": "were",
         "why": "*were* — для we, you, they. С *I* — *was*: I was at the party."
        },
        {
         "t": "am",
         "why": "*am* — сейчас. А *yesterday* — уже было: I was."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And your friends?"
      },
      {
       "who": 1,
       "t": "All my friends ___ there.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Друзей много (*they*) — *were*."
        },
        {
         "t": "was",
         "why": "*was* — для одного. Друзей много — *were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the cake ___ very tasty!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Торт один (*it*) — *was*."
        },
        {
         "t": "were",
         "why": "*were* — когда много. Торт один (*it*) — *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, Larry. Dinner is ready!"
      },
      {
       "who": 1,
       "t": "Great! I ___ very hungry now!",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "*now* — сейчас. С *I* сейчас — *am*: I am hungry now."
        },
        {
         "t": "was",
         "why": "*was* — про то, что уже было. А тут *now* — сейчас: I am hungry."
        }
       ]
      }
     ],
     "why": "Вчера: I *was*, my friends *were*, the cake *was*. Сейчас (*now*): I *am*.",
     "retry": {
      "names": [
       "Granny",
       "Lulu"
      ],
      "scene": "Бабушка показывает Лулу своё школьное фото.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Lulu! This is me in 1965."
       },
       {
        "who": 1,
        "t": "Wow, Granny! You ___ so little!",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "С *you* всегда *were*: you were little."
         },
         {
          "t": "was",
          "why": "С *you* всегда *were*, даже если ты один: you were."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! I ___ eight in 1965.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "*in 1965* — уже было, а с *I* — *was*."
         },
         {
          "t": "were",
          "why": "*were* — для we, you, they. С *I* — *was*: I was eight."
         },
         {
          "t": "am",
          "why": "*am* — сейчас. А *in 1965* — это было давно: I was."
         }
        ]
       },
       {
        "who": 1,
        "t": "And who are these girls?"
       },
       {
        "who": 0,
        "t": "They ___ my best friends at school.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "*they* — их много, и это было давно: they were."
         },
         {
          "t": "was",
          "why": "*was* — для одного. Девочек много (*they*) — *were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Your dress ___ very beautiful, Granny!",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Платье одно (*it*), и это было давно — *was*."
         },
         {
          "t": "were",
          "why": "*were* — когда много. Платье одно (*it*) — *was*."
         }
        ]
       }
      ],
      "why": "В 1965 году: you *were*, I *was*, they *were*, the dress *was*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Посмотри на слова-подсказки: *yesterday*, *last …*, *… ago* — уже было (*was / were*). *now* — сейчас (*am / is / are*).",
   "items": [
    {
     "task": "Нажми на все *am, is, are, was, were*, которые стоят неправильно.",
     "text": "Yesterday Lulu is at the zoo. The monkeys were very funny. Last week we are in the park. Now Lulu is at home.",
     "ok": [
      2,
      14
     ],
     "notes": {
      "2": "*Yesterday* — уже было, Лулу одна: Yesterday Lulu *was* at the zoo.",
      "8": "Обезьянок много, и это было вчера — *were* стоит правильно.",
      "14": "*Last week* — уже было, нас много: Last week we *were* in the park.",
      "20": "*Now* — сейчас: Now Lulu *is* at home. Всё верно."
     },
     "why": "Уже было (yesterday, last week): Lulu *was*, we *were*. Сейчас (now): Lulu *is*.",
     "retry": {
      "task": "Нажми на все *am, is, are, was, were*, которые стоят неправильно.",
      "text": "Two days ago I am ill. Mum was at work. Last year my friends was in London. Now I am OK.",
      "ok": [
       4,
       14
      ],
      "notes": {
       "4": "*Two days ago* — уже было: Two days ago I *was* ill.",
       "7": "Мама одна (*she*) — *was* стоит правильно.",
       "14": "Друзей много (*they*) — нужно *were*: my friends *were* in London.",
       "19": "*Now* — сейчас: Now I *am* OK. Всё верно."
      },
      "why": "Уже было: I *was*, Mum *was*, my friends *were*. Сейчас (now): I *am*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Когда это было?",
   "say": "Найди перевод для каждого предложения. Смотри на слова-подсказки!",
   "hint": "yesterday — вчера, last week — на прошлой неделе, … ago — … назад, now — сейчас.",
   "items": [
    {
     "pairs": [
      {
       "l": "Lulu was in the park yesterday.",
       "r": "Вчера Лулу была в парке.",
       "why": "*yesterday* — вчера."
      },
      {
       "l": "Lulu was in the park last week.",
       "r": "На прошлой неделе Лулу была в парке.",
       "why": "*last week* — на прошлой неделе."
      },
      {
       "l": "Lulu was in the park two days ago.",
       "r": "Два дня назад Лулу была в парке.",
       "why": "*two days ago* — два дня назад."
      },
      {
       "l": "Lulu is in the park now.",
       "r": "Сейчас Лулу в парке.",
       "why": "*now* — сейчас, поэтому *is*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We were at the zoo last month.",
        "r": "В прошлом месяце мы были в зоопарке.",
        "why": "*last month* — в прошлом месяце."
       },
       {
        "l": "We were at the zoo three days ago.",
        "r": "Три дня назад мы были в зоопарке.",
        "why": "*three days ago* — три дня назад."
       },
       {
        "l": "We were at the zoo in 2020.",
        "r": "В 2020 году мы были в зоопарке.",
        "why": "*in 2020* — в 2020 году."
       },
       {
        "l": "We are at the zoo now.",
        "r": "Сейчас мы в зоопарке.",
        "why": "*now* — сейчас, поэтому *are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "say": "Посмотри на слово-подсказку и выбери, что подходит.",
   "hint": "Уже было — *was* (один) / *were* (много, you). Сейчас (*now*, Look!) — *am, is, are*.",
   "items": [
    {
     "q": "Two hours ago I ___ very hungry.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "*two hours ago* — уже было, а с *I* — *was*."
      },
      {
       "t": "were",
       "why": "*were* — для we, you, they. С *I* — *was*."
      },
      {
       "t": "am",
       "why": "*am* — сейчас. А *two hours ago* — два часа назад: I was."
      }
     ],
     "retry": {
      "q": "Yesterday Mum ___ at work.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "*yesterday* — уже было, мама одна (*she*) — *was*."
       },
       {
        "t": "were",
        "why": "*were* — когда много. Мама одна (*she*) — *was*."
       },
       {
        "t": "is",
        "why": "*is* — сейчас. А *yesterday* — вчера: Mum was."
       }
      ]
     }
    },
    {
     "q": "Last week my friends ___ at my birthday party.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "*last week* — уже было, друзей много — *were*."
      },
      {
       "t": "was",
       "why": "*was* — для одного. Друзей много — *were*."
      },
      {
       "t": "are",
       "why": "*are* — сейчас. А *last week* — на прошлой неделе: my friends were."
      }
     ],
     "retry": {
      "q": "Three days ago Larry and Lulu ___ at the circus.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "*three days ago* — уже было, их двое — *were*."
       },
       {
        "t": "was",
        "why": "*was* — для одного. Ларри и Лулу — двое: *were*."
       },
       {
        "t": "are",
        "why": "*are* — сейчас. А *three days ago* — три дня назад: they were."
       }
      ]
     }
    },
    {
     "q": "Now we ___ at school.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*now* — сейчас, а с *we* сейчас — *are*."
      },
      {
       "t": "were",
       "why": "*were* — про то, что уже было. А тут *now* — сейчас: we are."
      },
      {
       "t": "was",
       "why": "*was* — про то, что уже было, и только для одного. Сейчас с *we* — *are*."
      }
     ],
     "retry": {
      "q": "Look! Granny ___ in the garden now.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "*now* — сейчас, бабушка одна (*she*) — *is*."
       },
       {
        "t": "was",
        "why": "*was* — про то, что уже было. А тут *now* — сейчас: Granny is."
       },
       {
        "t": "were",
        "why": "*were* — про то, что уже было, и для многих. Сейчас бабушка одна — *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала *кто*, потом *was / were*, потом *где*. Слово-подсказку (yesterday, … ago) можно поставить в конец или в начало.",
   "items": [
    {
     "ru": "Вчера мы были в зоопарке.",
     "words": [
      "we",
      "were",
      "at",
      "the",
      "zoo",
      "yesterday"
     ],
     "extra": [
      "was"
     ],
     "answer": "We were at the zoo yesterday.",
     "alt": [
      "Yesterday we were at the zoo."
     ],
     "why": "*we* — нас много, и это было вчера: We *were* at the zoo yesterday.",
     "extraWhy": {
      "was": "*was* — для одного. С *we* — *were*."
     },
     "wrong": [
      {
       "a": "were we at the zoo yesterday",
       "why": "Когда *were* стоит первым, получается вопрос. А нам надо рассказать: *We were* at the zoo yesterday."
      }
     ],
     "retry": {
      "ru": "На прошлой неделе Лулу болела.",
      "words": [
       "Lulu",
       "was",
       "ill",
       "last",
       "week"
      ],
      "extra": [
       "were"
      ],
      "answer": "Lulu was ill last week.",
      "alt": [
       "Last week Lulu was ill."
      ],
      "why": "Лулу одна (*she*), и это было на прошлой неделе: Lulu *was* ill last week.",
      "extraWhy": {
       "were": "*were* — для многих. Лулу одна — *was*."
      },
      "wrong": [
       {
        "a": "was Lulu ill last week",
        "why": "Когда *was* стоит первым, получается вопрос. А нам надо рассказать: *Lulu was* ill last week."
       }
      ]
     }
    },
    {
     "ru": "Два года назад моя бабушка была в Лондоне.",
     "words": [
      "my",
      "granny",
      "was",
      "in",
      "London",
      "two",
      "years",
      "ago"
     ],
     "extra": [
      "is"
     ],
     "answer": "My granny was in London two years ago.",
     "alt": [
      "Two years ago my granny was in London."
     ],
     "why": "*two years ago* — уже было, бабушка одна: My granny *was* in London two years ago.",
     "extraWhy": {
      "is": "*is* — сейчас. А *two years ago* — два года назад: was."
     },
     "retry": {
      "ru": "В 2015 году мои мама и папа были в Москве.",
      "words": [
       "my",
       "mum",
       "and",
       "dad",
       "were",
       "in",
       "Moscow",
       "in",
       "2015"
      ],
      "extra": [
       "are"
      ],
      "answer": "My mum and dad were in Moscow in 2015.",
      "alt": [
       "In 2015 my mum and dad were in Moscow."
      ],
      "why": "*in 2015* — уже было, мама и папа — двое: My mum and dad *were* in Moscow in 2015.",
      "extraWhy": {
       "are": "*are* — сейчас. А *in 2015* — давно: were."
      }
     }
    }
   ]
  }
 ]
};
