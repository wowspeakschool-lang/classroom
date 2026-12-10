/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-good-better-best",
 "grade": 4,
 "group": "7-9",
 "module": "Module 7 · Days to remember",
 "topic": "Comparatives & Superlatives",
 "title": "Good — better — best",
 "video": "7+/Fairy tales+comparatives.mp4",
 "memo": {
  "rule": "*good* и *bad* меняются целиком — как в русском: хороший → лучше. {o:-er} и {o:-est} к ним не добавляем.",
  "table": {
   "head": [
    "",
    "Сравниваем двоих\n… {b:than}",
    "Самый из всех\n{p:the} …"
   ],
   "rows": [
    [
     "{g:good}\nхороший",
     "*better* {b:than}\nлучше, чем",
     "{p:the} *best*\nсамый лучший"
    ],
    [
     "{r:bad}\nплохой",
     "*worse* {b:than}\nхуже, чем",
     "{p:the} *worst*\nсамый плохой"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "My cake is gooder than your cake.",
    "good": "My cake is better than your cake.",
    "why": "good → *better*. «gooder» не бывает."
   },
   {
    "bad": "It was the baddest day.",
    "good": "It was the worst day.",
    "why": "bad → *the worst*. «baddest» не бывает."
   },
   {
    "bad": "It was best day of the year.",
    "good": "It was the best day of the year.",
    "why": "Перед best и worst — *the*."
   }
  ],
  "remember": "{g:good} → *better* → {p:the} *best*\n{r:bad} → *worse* → {p:the} *worst*\nВыучи как считалочку!",
  "note": "Самый лучший *в* классе — {p:the} best *in* the class. Самый лучший *из* всех — {p:the} best *of* all.",
  "examples": [
   {
    "en": "My cake is better than your cake.",
    "ru": "Мой торт лучше, чем твой."
   },
   {
    "en": "It was the best day of the year!",
    "ru": "Это был самый лучший день в году!"
   },
   {
    "en": "The weather is worse today than yesterday.",
    "ru": "Сегодня погода хуже, чем вчера."
   },
   {
    "en": "Lulu is the best singer in the class.",
    "ru": "Лулу — самая лучшая певица в классе."
   },
   {
    "en": "That was the worst film of all!",
    "ru": "Это был самый плохой фильм из всех!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Найди пару",
   "say": "Соедини русское и английское.",
   "hint": "good → *better* → *the best*. bad → *worse* → *the worst*.",
   "items": [
    {
     "pairs": [
      {
       "l": "хороший",
       "r": "good",
       "why": "«хороший» — *good*."
      },
      {
       "l": "лучше",
       "r": "better",
       "why": "«лучше» — *better*: good → better."
      },
      {
       "l": "самый лучший",
       "r": "the best",
       "why": "«самый лучший» — *the best*."
      },
      {
       "l": "плохой",
       "r": "bad",
       "why": "«плохой» — *bad*."
      },
      {
       "l": "хуже",
       "r": "worse",
       "why": "«хуже» — *worse*: bad → worse."
      },
      {
       "l": "самый плохой",
       "r": "the worst",
       "why": "«самый плохой» — *the worst*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "лучше, чем Ларри",
        "r": "better than Larry",
        "why": "«лучше, чем» — *better than*."
       },
       {
        "l": "самый лучший день",
        "r": "the best day",
        "why": "«самый лучший» — *the best*."
       },
       {
        "l": "хуже, чем вчера",
        "r": "worse than yesterday",
        "why": "«хуже, чем» — *worse than*."
       },
       {
        "l": "самый плохой фильм",
        "r": "the worst film",
        "why": "«самый плохой» — *the worst*."
       },
       {
        "l": "хороший торт",
        "r": "a good cake",
        "why": "«хороший» — *good*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Какой был праздник!",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Сравниваем двоих — *better / worse* + than. Самый из всех — *the best / the worst*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри вспоминают праздник в парке.",
     "lines": [
      {
       "who": 0,
       "t": "The party was great! It was ___ day of the year!",
       "opts": [
        {
         "t": "the best",
         "ok": true,
         "why": "«Самый лучший день из всех» — *the best*."
        },
        {
         "t": "the goodest",
         "why": "«goodest» не бывает. good → better → *the best*."
        },
        {
         "t": "better",
         "why": "*better* — «лучше», для двоих, с than. «Самый лучший» — *the best*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And your cake was ___ than my cake.",
       "opts": [
        {
         "t": "better",
         "ok": true,
         "why": "Сравниваем два торта: *better* than."
        },
        {
         "t": "gooder",
         "why": "«gooder» не бывает. good → *better*."
        },
        {
         "t": "best",
         "why": "*best* — «самый лучший из всех», с than не ставим. Двоих сравниваем — *better*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But the weather was bad. It was ___ than in the morning.",
       "opts": [
        {
         "t": "worse",
         "ok": true,
         "why": "Сравниваем погоду днём и утром: *worse* than."
        },
        {
         "t": "badder",
         "why": "«badder» не бывает. bad → *worse*."
        },
        {
         "t": "worst",
         "why": "*worst* — «самый плохой из всех». Двоих сравниваем — *worse* than."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Chuckles was ___ dancer of all! Ha-ha!",
       "opts": [
        {
         "t": "the worst",
         "ok": true,
         "why": "«Самый плохой из всех» — *the worst*."
        },
        {
         "t": "the baddest",
         "why": "«baddest» не бывает. bad → worse → *the worst*."
        },
        {
         "t": "worse",
         "why": "*worse* — «хуже», для двоих, с than. «Самый плохой из всех» — *the worst*."
        }
       ]
      }
     ],
     "why": "good → better → the best; bad → worse → the worst. Двоих — better/worse + than, из всех — the best / the worst.",
     "retry": {
      "names": [
       "Mum",
       "Larry"
      ],
      "scene": "Ларри рассказывает маме про день в школе.",
      "lines": [
       {
        "who": 0,
        "t": "How was your day, Larry?"
       },
       {
        "who": 1,
        "t": "Great! It was ___ day of the week!",
        "opts": [
         {
          "t": "the best",
          "ok": true,
          "why": "«Самый лучший день из всех» — *the best*."
         },
         {
          "t": "the goodest",
          "why": "«goodest» не бывает. good → better → *the best*."
         },
         {
          "t": "best",
          "why": "Перед best нужно *the*: *the best* day."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was the lunch ___ than yesterday?",
        "opts": [
         {
          "t": "better",
          "ok": true,
          "why": "Сравниваем два обеда: *better* than."
         },
         {
          "t": "gooder",
          "why": "«gooder» не бывает. good → *better*."
         },
         {
          "t": "the best",
          "why": "*the best* — «самый лучший из всех», с than не ставим. Двоих — *better*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it was ___. It was soup, and I don't like soup!",
        "opts": [
         {
          "t": "worse",
          "ok": true,
          "why": "Обед был хуже, чем вчера — *worse*."
         },
         {
          "t": "badder",
          "why": "«badder» не бывает. bad → *worse*."
         },
         {
          "t": "worst",
          "why": "Сравниваем два обеда (сегодня и вчера) — *worse*, а не worst."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, Larry! Soup is good for you!"
       }
      ],
      "why": "good → better → the best; bad → worse → the worst. Двоих — better/worse, из всех — the best / the worst."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Нажми на карточку, которая не подходит к остальным.",
   "hint": "good → better → the best. bad → worse → the worst. «gooder» и «baddest» не бывает.",
   "items": [
    {
     "q": "Три карточки из одной семьи, одна — из другой. Какая лишняя?",
     "cards": [
      {
       "t": "good",
       "why": "*good* — «хороший», начало семьи good → better → the best."
      },
      {
       "t": "better",
       "why": "*better* — «лучше», от good."
      },
      {
       "t": "the best",
       "why": "*the best* — «самый лучший», от good."
      },
      {
       "t": "worse",
       "ok": true,
       "why": "*worse* — «хуже», это от bad. Остальные — от good."
      }
     ],
     "why": "good → better → the best. bad → worse → the worst.",
     "retry": {
      "q": "Три карточки из одной семьи, одна — из другой. Какая лишняя?",
      "cards": [
       {
        "t": "bad",
        "why": "*bad* — «плохой», начало семьи bad → worse → the worst."
       },
       {
        "t": "worse",
        "why": "*worse* — «хуже», от bad."
       },
       {
        "t": "the worst",
        "why": "*the worst* — «самый плохой», от bad."
       },
       {
        "t": "better",
        "ok": true,
        "why": "*better* — «лучше», это от good. Остальные — от bad."
       }
      ],
      "why": "bad → worse → the worst. good → better → the best."
     }
    },
    {
     "q": "Три слова правильные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "better",
       "why": "good → *better* — правильно."
      },
      {
       "t": "the worst",
       "why": "bad → *the worst* — правильно."
      },
      {
       "t": "worse",
       "why": "bad → *worse* — правильно."
      },
      {
       "t": "the goodest",
       "ok": true,
       "why": "Ошибка! «goodest» не бывает: *the best*."
      }
     ],
     "why": "good и bad меняются целиком: better, the best, worse, the worst.",
     "retry": {
      "q": "Три слова правильные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "the best",
        "why": "good → *the best* — правильно."
       },
       {
        "t": "better",
        "why": "good → *better* — правильно."
       },
       {
        "t": "the worst",
        "why": "bad → *the worst* — правильно."
       },
       {
        "t": "badder",
        "ok": true,
        "why": "Ошибка! «badder» не бывает: *worse*."
       }
      ],
      "why": "good и bad меняются целиком: better, the best, worse, the worst."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Самый из всех — *the best / the worst*. Двоих сравниваем — *better / worse* + than.",
   "items": [
    {
     "ru": "Это был самый лучший день в году!",
     "words": [
      "It",
      "was",
      "the",
      "best",
      "day",
      "of",
      "the",
      "year"
     ],
     "extra": [
      "goodest"
     ],
     "answer": "It was the best day of the year!",
     "why": "«Самый лучший» — *the best*: the best day of the year.",
     "extraWhy": {
      "goodest": "«goodest» не бывает: good → better → *the best*."
     },
     "other": "Порядок такой: It was + the best + day + of the year.",
     "retry": {
      "ru": "Это был самый плохой фильм!",
      "words": [
       "It",
       "was",
       "the",
       "worst",
       "film"
      ],
      "extra": [
       "baddest"
      ],
      "answer": "It was the worst film!",
      "why": "«Самый плохой» — *the worst*: the worst film.",
      "extraWhy": {
       "baddest": "«baddest» не бывает: bad → worse → *the worst*."
      },
      "other": "Порядок такой: It was + the worst + film."
     }
    },
    {
     "ru": "Мой рисунок лучше, чем твой рисунок.",
     "words": [
      "My",
      "picture",
      "is",
      "better",
      "than",
      "your",
      "picture"
     ],
     "extra": [
      "gooder"
     ],
     "answer": "My picture is better than your picture.",
     "why": "Сравниваем два рисунка: *better than*.",
     "wrong": [
      {
       "a": "Your picture is better than my picture",
       "why": "Так получилось «Твой рисунок лучше, чем мой». А надо наоборот: мой лучше."
      }
     ],
     "extraWhy": {
      "gooder": "«gooder» не бывает: good → *better*."
     },
     "other": "Порядок такой: My picture + is better + than + your picture.",
     "retry": {
      "ru": "Сегодня погода хуже, чем вчера.",
      "words": [
       "The",
       "weather",
       "is",
       "worse",
       "today",
       "than",
       "yesterday"
      ],
      "extra": [
       "worst"
      ],
      "answer": "The weather is worse today than yesterday.",
      "alt": [
       "Today the weather is worse than yesterday.",
       "The weather today is worse than yesterday."
      ],
      "why": "Сравниваем два дня: *worse than*.",
      "extraWhy": {
       "worst": "*worst* — «самый плохой из всех». Два дня сравниваем — *worse* than."
      },
      "other": "Порядок такой: The weather + is worse + today + than yesterday."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "good → better → the best. bad → worse → the worst. Перед best и worst — *the*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My cake is better than your cake.",
       "ok": true,
       "why": "Сравниваем два торта: better than — верно.",
       "brief": "*better* than — верно."
      },
      {
       "s": "It was the goodest day!",
       "ok": false,
       "why": "«goodest» не бывает: It was *the best* day!",
       "brief": "Нужно *the best*."
      },
      {
       "s": "Lulu is the best singer in the class.",
       "ok": true,
       "why": "Самая лучшая в классе — the best … in the class. Верно.",
       "brief": "*the best* — верно."
      },
      {
       "s": "The weather was badder than yesterday.",
       "ok": false,
       "why": "«badder» не бывает: The weather was *worse* than yesterday.",
       "brief": "Нужно *worse*."
      },
      {
       "s": "It was worst day of the year.",
       "ok": false,
       "why": "Перед worst нужно the: It was *the worst* day of the year.",
       "brief": "Нужно *the worst*."
      },
      {
       "s": "This film is worse than that film.",
       "ok": true,
       "why": "Сравниваем два фильма: worse than — верно.",
       "brief": "*worse* than — верно."
      }
     ],
     "why": "good → better → the best. bad → worse → the worst. Перед best и worst — the.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Your picture is better than my picture.",
        "ok": true,
        "why": "Сравниваем два рисунка: better than — верно.",
        "brief": "*better* than — верно."
       },
       {
        "s": "Chuckles is the baddest dancer of all.",
        "ok": false,
        "why": "«baddest» не бывает: Chuckles is *the worst* dancer of all.",
        "brief": "Нужно *the worst*."
       },
       {
        "s": "It was the worst day of the week.",
        "ok": true,
        "why": "Самый плохой день — the worst day. Верно.",
        "brief": "*the worst* — верно."
       },
       {
        "s": "Pizza is more good than soup.",
        "ok": false,
        "why": "good меняется целиком: Pizza is *better* than soup.",
        "brief": "Нужно *better*."
       },
       {
        "s": "Larry is better at football than Lulu.",
        "ok": true,
        "why": "Сравниваем двоих: better than — верно.",
        "brief": "*better* than — верно."
       },
       {
        "s": "My cake is best than your cake.",
        "ok": false,
        "why": "Двоих сравниваем — better than: My cake is *better* than your cake.",
        "brief": "Нужно *better*."
       }
      ],
      "why": "good → better → the best. bad → worse → the worst. С than — better/worse."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери, как правильно.",
   "hint": "good → better → the best. bad → worse → the worst. Двоих — better/worse + than.",
   "items": [
    {
     "s": "Your cake is gooder than my cake.",
     "bad": 3,
     "fix": [
      "better"
     ],
     "opts": [
      "better",
      "best",
      "worse"
     ],
     "why": "good → *better*: сравниваем два торта.",
     "wrong": [
      {
       "a": [
        "best"
       ],
       "why": "*best* — «самый лучший из всех», с than не ставим. Двоих сравниваем — *better*."
      },
      {
       "a": [
        "worse"
       ],
       "why": "*worse* — «хуже». А gooder хотели сказать «лучше» — *better*."
      }
     ],
     "pick": {
      "4": "than — «чем», стоит правильно."
     },
     "retry": {
      "s": "Yesterday was the baddest day of the week.",
      "bad": 3,
      "fix": [
       "worst"
      ],
      "opts": [
       "worst",
       "worse",
       "best"
      ],
      "why": "bad → worse → *the worst*: самый плохой день.",
      "wrong": [
       {
        "a": [
         "worse"
        ],
        "why": "*worse* — «хуже», для двоих с than. Здесь «самый плохой» — *the worst*."
       },
       {
        "a": [
         "best"
        ],
        "why": "*best* — «самый лучший». А baddest хотели сказать «самый плохой» — *worst*."
       }
      ],
      "pick": {
       "2": "the перед «самый» стоит правильно."
      }
     }
    },
    {
     "s": "It was best day of the year!",
     "bad": 2,
     "fix": [
      "the best"
     ],
     "opts": [
      "the best",
      "better",
      "the goodest"
     ],
     "why": "Перед best нужно *the*: the best day.",
     "wrong": [
      {
       "a": [
        "better"
       ],
       "why": "*better* — «лучше», для двоих с than. «Самый лучший день» — *the best*."
      },
      {
       "a": [
        "the goodest"
       ],
       "why": "«goodest» не бывает: *the best*."
      }
     ],
     "pick": {
      "5": "the перед year стоит правильно."
     },
     "retry": {
      "s": "The film was worst than the book.",
      "bad": 3,
      "fix": [
       "worse"
      ],
      "opts": [
       "worse",
       "the worst",
       "badder"
      ],
      "why": "Сравниваем фильм и книгу: *worse* than.",
      "wrong": [
       {
        "a": [
         "the worst"
        ],
        "why": "*the worst* — «самый плохой из всех», с than не ставим. Двоих — *worse*."
       },
       {
        "a": [
         "badder"
        ],
        "why": "«badder» не бывает: bad → *worse*."
       }
      ],
      "pick": {
       "4": "than — «чем», стоит правильно."
      }
     }
    }
   ]
  }
 ]
};
