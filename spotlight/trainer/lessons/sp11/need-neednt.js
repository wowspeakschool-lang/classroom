/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-need-neednt",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "need/needn't",
 "title": "need to, needn't, don't need to — нужно и не нужно",
 "memo": {
  "rule": "{b:need to} — «нужно, надо» (то же, что must). Нет необходимости, *можно не делать* — {g:needn't}, {g:don't need to} или {g:don't have to}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{b:need to}\n= must\nнадо",
     "I {b:need to} buy a new phone.\nМне нужно купить новый телефон.\nShe {b:needs to} see a doctor.\nЕй нужно к врачу."
    ],
    [
     "{g:needn't}\nне нужно",
     "You {g:needn't} come early.\nМожешь не приходить рано."
    ],
    [
     "{g:don't / doesn't\nneed to}\nне нужно",
     "He {g:doesn't need to} wear a tie.\nЕму не нужно надевать галстук."
    ],
    [
     "{g:don't have to}\nне обязательно",
     "We {g:don't have to} cook tonight.\nСегодня можно не готовить."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не путай!",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:needn't}\nможно не делать",
      "You {g:needn't} bring food.\nЕду можно не приносить."
     ],
     [
      "{r:mustn't}\nнельзя",
      "You {r:mustn't} bring food.\nЕду приносить нельзя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You needn't to come.",
    "good": "You needn't come.",
    "why": "После needn't — глагол *без to*."
   },
   {
    "bad": "He don't need to go.",
    "good": "He doesn't need to go.",
    "why": "he / she / it — *doesn't* need to."
   },
   {
    "bad": "She need to see a doctor.",
    "good": "She needs to see a doctor.",
    "why": "need to — обычный глагол: she *needs*."
   }
  ],
  "remember": "{g:needn't} + глагол *без to*; {g:don't need to} + глагол *с to*. Оба значат «не нужно», а {r:mustn't} — «нельзя».",
  "note": "needn't = need not. Так говорят и о сейчас, и о будущем: You needn't come tomorrow. — Завтра можешь не приходить.",
  "examples": [
   {
    "en": "You needn't bring anything to the party.",
    "ru": "На вечеринку можно ничего не приносить."
   },
   {
    "en": "We don't need to hurry. The film starts at eight.",
    "ru": "Нам не нужно спешить. Фильм начинается в восемь."
   },
   {
    "en": "I need to find a flat near the university.",
    "ru": "Мне нужно найти квартиру рядом с университетом."
   },
   {
    "en": "You don't have to pay. The museum is free.",
    "ru": "Платить не нужно. Музей бесплатный."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Помогаем соседке",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "names": [
      "Zoe",
      "Mark"
     ],
     "scene": "Зои и Марк собираются помочь пожилой соседке переехать.",
     "lines": [
      {
       "who": 0,
       "t": "Mrs Baker is moving to a smaller flat on Saturday. Shall we help her?"
      },
      {
       "who": 1,
       "t": "Sure. Do we ___ bring boxes?",
       "opts": [
        {
         "t": "need to",
         "ok": true,
         "why": "Вопрос «нужно ли?» — Do we *need to* bring…?"
        },
        {
         "t": "need",
         "why": "В вопросе с do нужно to: Do we *need to* bring…?"
        }
       ]
      },
      {
       "who": 0,
       "t": "No, we ___ bring any. She's got lots of boxes already.",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "Не нужно — *needn't*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Приносить коробки не запрещено, просто не нужно: *needn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about a van? Does she ___ hire one?",
       "opts": [
        {
         "t": "need to",
         "ok": true,
         "why": "После does — need без -s: Does she *need to* hire…?"
        },
        {
         "t": "needs to",
         "why": "После does глагол без -s: Does she *need to*…?"
        }
       ]
      },
      {
       "who": 0,
       "t": "No, she ___. Her son has got a big car.",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Короткий ответ: No, she *doesn't*."
        },
        {
         "t": "don't",
         "why": "she — *doesn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. I ___ be home by six, so let's start early.",
       "opts": [
        {
         "t": "need to",
         "ok": true,
         "why": "Надо быть дома к шести — *need to*."
        },
        {
         "t": "needn't",
         "why": "*needn't* — «не нужно». А Марку как раз надо быть дома: *need to*."
        }
       ]
      }
     ],
     "why": "Надо — *need to*; не нужно — *needn't / doesn't need to*; нельзя — mustn't.",
     "retry": {
      "names": [
       "Amy",
       "Jack"
      ],
      "scene": "Эми и Джек готовят вечеринку в честь дня рождения друга.",
      "lines": [
       {
        "who": 0,
        "t": "The party is tomorrow! Do we ___ buy a cake?",
        "opts": [
         {
          "t": "need to",
          "ok": true,
          "why": "Вопрос «нужно ли?» — Do we *need to* buy…?"
         },
         {
          "t": "need",
          "why": "В вопросе с do нужно to: Do we *need to* buy…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___ buy one. My mum is making a cake for us.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Не нужно — *needn't*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». Покупать торт не запрещено, просто не нужно: *needn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Does Tom ___ know about the party?",
        "opts": [
         {
          "t": "need to",
          "ok": true,
          "why": "После does — need без -s: Does Tom *need to* know…?"
         },
         {
          "t": "needs to",
          "why": "После does глагол без -s: Does Tom *need to*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, he ___. It's a surprise!",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Короткий ответ: No, he *doesn't*."
         },
         {
          "t": "don't",
          "why": "he — *doesn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course! Then we ___ be very careful.",
        "opts": [
         {
          "t": "need to",
          "ok": true,
          "why": "Надо быть осторожными — *need to*."
         },
         {
          "t": "needn't",
          "why": "*needn't* — «не нужно». А тут как раз надо: *need to*."
         }
        ]
       }
      ],
      "why": "Надо — *need to*; не нужно — *needn't / doesn't need to*; нельзя — mustn't."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "q": "We've got plenty of bread. You ___ buy any.",
     "opts": [
      {
       "t": "needn't",
       "ok": true,
       "why": "Хлеба много — покупать не нужно: *needn't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». Покупать хлеб не запрещено, просто не нужно: *needn't*."
      },
      {
       "t": "need to",
       "why": "*need to* — «нужно». А хлеба много: *needn't*."
      }
     ],
     "retry": {
      "q": "The test is next month. You ___ start revising today.",
      "opts": [
       {
        "t": "don't need to",
        "ok": true,
        "why": "До теста месяц — сегодня начинать не нужно: *don't need to*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». Готовиться не запрещено, просто сегодня не нужно: *don't need to*."
       },
       {
        "t": "needs to",
        "why": "you — need, без -s. И по смыслу тут «не нужно»: *don't need to*."
       }
      ]
     }
    },
    {
     "q": "My phone is really old. I ___ buy a new one.",
     "opts": [
      {
       "t": "need to",
       "ok": true,
       "why": "Надо купить новый — *need to*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». А телефон старый, купить надо: *need to*."
      },
      {
       "t": "need",
       "why": "В утверждении need + *to*: I need *to* buy."
      }
     ],
     "retry": {
      "q": "Kate has had a bad cough for a week. She ___ see a doctor.",
      "opts": [
       {
        "t": "needs to",
        "ok": true,
        "why": "Ей надо к врачу — she *needs to*."
       },
       {
        "t": "need to",
        "why": "she — *needs* to, с -s."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно». А с таким кашлем к врачу надо: *needs to*."
       }
      ]
     }
    },
    {
     "q": "Sam ___ wear a suit to the party. It's very informal.",
     "opts": [
      {
       "t": "doesn't need to",
       "ok": true,
       "why": "Не нужно, he — *doesn't need to*."
      },
      {
       "t": "don't need to",
       "why": "Sam — he, поэтому *doesn't* need to."
      },
      {
       "t": "needn't to",
       "why": "После needn't глагол без to: needn't wear. Или *doesn't need to* wear."
      }
     ],
     "retry": {
      "q": "My sister ___ get up early on Saturdays. She hasn't got any lessons.",
      "opts": [
       {
        "t": "doesn't need to",
        "ok": true,
        "why": "Не нужно, she — *doesn't need to*."
       },
       {
        "t": "don't need to",
        "why": "my sister — she, поэтому *doesn't* need to."
       },
       {
        "t": "needn't to",
        "why": "После needn't глагол без to: needn't get up. Или *doesn't need to* get up."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Надо, не нужно или нельзя?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "cols": [
      "надо",
      "не нужно",
      "нельзя"
     ],
     "cards": [
      {
       "t": "You need to show your ticket.",
       "c": 0,
       "why": "*need to* — надо показать билет."
      },
      {
       "t": "You needn't take off your shoes.",
       "c": 1,
       "why": "*needn't* — разуваться не нужно."
      },
      {
       "t": "You mustn't touch the paintings.",
       "c": 2,
       "why": "*mustn't* — трогать картины нельзя."
      },
      {
       "t": "Visitors don't need to book in advance.",
       "c": 1,
       "why": "*don't need to* — заранее бронировать не нужно."
      },
      {
       "t": "Passengers need to wear seat belts.",
       "c": 0,
       "why": "*need to* — пристёгиваться надо."
      },
      {
       "t": "You mustn't feed the animals.",
       "c": 2,
       "why": "*mustn't* — кормить животных нельзя."
      }
     ],
     "why": "*need to* — надо; *needn't / don't need to* — не нужно; *mustn't* — нельзя.",
     "retry": {
      "cols": [
       "надо",
       "не нужно",
       "нельзя"
      ],
      "cards": [
       {
        "t": "Students need to bring a pen.",
        "c": 0,
        "why": "*need to* — ручку принести надо."
       },
       {
        "t": "You don't need to print the tickets.",
        "c": 1,
        "why": "*don't need to* — распечатывать билеты не нужно."
       },
       {
        "t": "You mustn't use your phone in the exam.",
        "c": 2,
        "why": "*mustn't* — на экзамене пользоваться телефоном нельзя."
       },
       {
        "t": "You needn't wait for me.",
        "c": 1,
        "why": "*needn't* — ждать меня не нужно."
       },
       {
        "t": "He needs to finish his project by Friday.",
        "c": 0,
        "why": "*needs to* — закончить проект надо."
       },
       {
        "t": "Drivers mustn't park here.",
        "c": 2,
        "why": "*mustn't* — водителям парковаться здесь нельзя."
       }
      ],
      "why": "*need to* — надо; *needn't / don't need to* — не нужно; *mustn't* — нельзя."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Нужно или не нужно?",
   "say": "Впиши слова по подсказке в скобках.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "q": "Hurry up! We ___ leave in five minutes. (надо, 2 слова)",
     "answers": [
      "need to",
      "have to"
     ],
     "why": "Надо — *need to*.",
     "wrong": [
      {
       "a": [
        "needn't"
       ],
       "why": "*needn't* — «не нужно». А тут надо уходить: *need to*."
      },
      {
       "a": [
        "needs to"
       ],
       "why": "we — need, без -s: *need to*."
      }
     ],
     "other": "Надо — need to; не нужно — needn't / don't need to.",
     "retry": {
      "q": "My bike is broken. I ___ fix it before the weekend. (надо, 2 слова)",
      "answers": [
       "need to",
       "have to"
      ],
      "why": "Надо — *need to*.",
      "wrong": [
       {
        "a": [
         "needn't"
        ],
        "why": "*needn't* — «не нужно». А велосипед сломан, чинить надо: *need to*."
       },
       {
        "a": [
         "needs to"
        ],
        "why": "I — need, без -s: *need to*."
       }
      ],
      "other": "Надо — need to; не нужно — needn't / don't need to."
     }
    },
    {
     "q": "You ___ pay for the tickets. They're free. (не нужно, 1 слово)",
     "answers": [
      "needn't"
     ],
     "why": "Не нужно — *needn't*.",
     "wrong": [
      {
       "a": [
        "mustn't"
       ],
       "why": "*mustn't* — «нельзя». Платить не запрещено, просто не нужно: *needn't*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "You don't pay — «ты не платишь». А нужно «не нужно» одним словом: *needn't*."
      }
     ],
     "other": "Не нужно одним словом — needn't.",
     "retry": {
      "q": "You ___ cook dinner tonight. We're going out. (не нужно, 1 слово)",
      "answers": [
       "needn't"
      ],
      "why": "Не нужно — *needn't*.",
      "wrong": [
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* — «нельзя». Готовить не запрещено, просто не нужно: *needn't*."
       },
       {
        "a": [
         "don't"
        ],
        "why": "You don't cook — «ты не готовишь». А нужно «не нужно» одним словом: *needn't*."
       }
      ],
      "other": "Не нужно одним словом — needn't."
     }
    },
    {
     "q": "Tom ___ come to the meeting tomorrow. (не нужно, 3 слова)",
     "answers": [
      "doesn't need to",
      "doesn't have to",
      "does not need to",
      "does not have to"
     ],
     "why": "Не нужно, he — *doesn't need to*.",
     "wrong": [
      {
       "a": [
        "don't need to",
        "don't have to"
       ],
       "why": "Tom — he, поэтому *doesn't* need to."
      },
      {
       "a": [
        "doesn't need"
       ],
       "why": "Не хватает to: doesn't need *to* come."
      }
     ],
     "other": "he / she — doesn't need to.",
     "retry": {
      "q": "My mum ___ work this Saturday. (не нужно, 3 слова)",
      "answers": [
       "doesn't need to",
       "doesn't have to",
       "does not need to",
       "does not have to"
      ],
      "why": "Не нужно, she — *doesn't need to*.",
      "wrong": [
       {
        "a": [
         "don't need to",
         "don't have to"
        ],
        "why": "my mum — she, поэтому *doesn't* need to."
       },
       {
        "a": [
         "doesn't need"
        ],
        "why": "Не хватает to: doesn't need *to* work."
       }
      ],
      "other": "he / she — doesn't need to."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что можно не делать?",
   "say": "Нажми на всё, что значит «не нужно»: needn't, а в doesn't need to и don't have to — на need и have.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "task": "Нажми на needn't, а в don't need to и don't have to — на need и have.",
     "text": "Tomorrow is a holiday, so I needn't get up early. My sister doesn't need to go to school either. But Mum needs to work, and Dad has to drive her to the office. We don't have to cook because Gran is bringing lunch. We mustn't wake the baby, though.",
     "ok": [
      6,
      13,
      35
     ],
     "notes": {
      "21": "needs to — «надо», а не «не нужно».",
      "26": "has to — «надо», а не «не нужно».",
      "44": "mustn't — «нельзя», а не «не нужно»."
     },
     "why": "*needn't get up, doesn't need to go, don't have to cook* — не нужно. needs to, has to — надо; mustn't — нельзя.",
     "retry": {
      "task": "Нажми на needn't, а в don't need to и don't have to — на need и have.",
      "text": "We're going camping this weekend. We needn't take a tent — there are cabins. Dad doesn't need to drive, because we're going by train. I need to pack my sleeping bag tonight. We don't have to cook, but we mustn't forget our boots.",
      "ok": [
       6,
       16,
       34
      ],
      "notes": {
       "25": "need to pack — «надо», а не «не нужно».",
       "39": "mustn't — «нельзя», а не «не нужно»."
      },
      "why": "*needn't take, doesn't need to drive, don't have to cook* — не нужно. need to pack — надо; mustn't — нельзя."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "src": "It isn't necessary for you to bring a towel.",
     "task": "Начни так: You needn't …",
     "answers": [
      "You needn't bring a towel."
     ],
     "why": "Не нужно — *You needn't bring* a towel.",
     "wrong": [
      {
       "a": [
        "You needn't to bring a towel."
       ],
       "why": "После needn't — глагол без to: needn't *bring*."
      },
      {
       "a": [
        "You needn't bringing a towel."
       ],
       "why": "После needn't — начальная форма глагола: *bring*."
      }
     ],
     "other": "needn't + глагол без to.",
     "retry": {
      "src": "It isn't necessary for you to call me.",
      "task": "Начни так: You needn't …",
      "answers": [
       "You needn't call me."
      ],
      "why": "Не нужно — *You needn't call* me.",
      "wrong": [
       {
        "a": [
         "You needn't to call me."
        ],
        "why": "После needn't — глагол без to: needn't *call*."
       },
       {
        "a": [
         "You needn't calling me."
        ],
        "why": "После needn't — начальная форма глагола: *call*."
       }
      ],
      "other": "needn't + глагол без to."
     }
    },
    {
     "src": "It isn't necessary for Anna to wear a uniform.",
     "task": "Начни так: Anna doesn't …",
     "answers": [
      "Anna doesn't need to wear a uniform.",
      "Anna doesn't have to wear a uniform."
     ],
     "why": "Не нужно, she — *Anna doesn't need to wear* a uniform.",
     "wrong": [
      {
       "a": [
        "Anna doesn't need wear a uniform."
       ],
       "why": "Не хватает to: doesn't need *to* wear."
      },
      {
       "a": [
        "Anna doesn't needs to wear a uniform."
       ],
       "why": "После doesn't — need без -s."
      }
     ],
     "other": "he / she + doesn't need to + глагол.",
     "retry": {
      "src": "It isn't necessary for my brother to take the bus.",
      "task": "Начни так: My brother doesn't …",
      "answers": [
       "My brother doesn't need to take the bus.",
       "My brother doesn't have to take the bus."
      ],
      "why": "Не нужно, he — *My brother doesn't need to take* the bus.",
      "wrong": [
       {
        "a": [
         "My brother doesn't need take the bus."
        ],
        "why": "Не хватает to: doesn't need *to* take."
       },
       {
        "a": [
         "My brother doesn't needs to take the bus."
        ],
        "why": "После doesn't — need без -s."
       }
      ],
      "other": "he / she + doesn't need to + глагол."
     }
    },
    {
     "src": "I must buy some milk.",
     "task": "Скажи с need. Начни так: I …",
     "answers": [
      "I need to buy some milk."
     ],
     "why": "must = need to — *I need to buy* some milk.",
     "wrong": [
      {
       "a": [
        "I need buy some milk."
       ],
       "why": "В утверждении need + *to*: I need *to* buy."
      },
      {
       "a": [
        "I needn't buy some milk."
       ],
       "why": "*needn't* — «не нужно». А must — «надо»: *need to*."
      }
     ],
     "other": "Надо — need to + глагол.",
     "retry": {
      "src": "She must find a new flat.",
      "task": "Скажи с need. Начни так: She …",
      "answers": [
       "She needs to find a new flat."
      ],
      "why": "must = need to — *She needs to find* a new flat.",
      "wrong": [
       {
        "a": [
         "She need to find a new flat."
        ],
        "why": "she — *needs* to, с -s."
       },
       {
        "a": [
         "She needs find a new flat."
        ],
        "why": "В утверждении need + *to*: needs *to* find."
       }
      ],
      "other": "Надо — need to + глагол; she / he — needs to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери фразу к ситуации",
   "say": "Соедини ситуацию и подходящую фразу.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "pairs": [
      {
       "l": "The museum is free.",
       "r": "You needn't buy a ticket.",
       "why": "Музей бесплатный — билет покупать *не нужно*."
      },
      {
       "l": "This is a hospital.",
       "r": "You mustn't make a noise.",
       "why": "В больнице шуметь *нельзя*."
      },
      {
       "l": "Your tooth hurts.",
       "r": "You need to see a dentist.",
       "why": "Болит зуб — к зубному *надо*."
      },
      {
       "l": "We've got lots of food.",
       "r": "We don't need to go shopping.",
       "why": "Еды много — в магазин идти *не нужно*."
      },
      {
       "l": "The train leaves at 6 am.",
       "r": "We need to get up early.",
       "why": "Поезд рано — вставать рано *надо*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's going to be sunny.",
        "r": "You don't need to take an umbrella.",
        "why": "Будет солнечно — зонт брать *не нужно*."
       },
       {
        "l": "The baby is asleep.",
        "r": "You mustn't shout.",
        "why": "Ребёнок спит — кричать *нельзя*."
       },
       {
        "l": "Your room is a mess.",
        "r": "You need to tidy it.",
        "why": "В комнате беспорядок — убрать *надо*."
       },
       {
        "l": "I've already done the washing-up.",
        "r": "You needn't do it.",
        "why": "Посуда уже вымыта — мыть *не нужно*."
       },
       {
        "l": "The shop closes in ten minutes.",
        "r": "We need to hurry.",
        "why": "Магазин скоро закроется — *надо* поспешить."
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
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "s": "You needn't worrying about me.",
     "bad": 2,
     "fix": [
      "worry"
     ],
     "why": "После needn't — начальная форма глагола: needn't *worry*.",
     "wrong": [
      {
       "a": [
        "to worry"
       ],
       "why": "После needn't — глагол без to: *worry*."
      }
     ],
     "pick": {
      "1": "needn't — верно: «не нужно». Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We needn't hurrying. The film starts at eight.",
      "bad": 2,
      "fix": [
       "hurry"
      ],
      "why": "После needn't — начальная форма глагола: needn't *hurry*.",
      "wrong": [
       {
        "a": [
         "to hurry"
        ],
        "why": "После needn't — глагол без to: *hurry*."
       }
      ],
      "pick": {
       "1": "needn't — верно: «не нужно». Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "He don't need to come tomorrow.",
     "bad": 1,
     "fix": [
      "doesn't"
     ],
     "why": "he — *doesn't* need to.",
     "wrong": [
      {
       "a": [
        "needn't"
       ],
       "why": "He needn't need to — так нельзя. Нужно *doesn't*."
      }
     ],
     "pick": {
      "2": "need — верно: после doesn't без -s. Ошибка в don't."
     },
     "retry": {
      "s": "My dad don't need to work on Sundays.",
      "bad": 2,
      "fix": [
       "doesn't"
      ],
      "why": "my dad — he, поэтому *doesn't* need to.",
      "wrong": [
       {
        "a": [
         "needn't"
        ],
        "why": "My dad needn't need to — так нельзя. Нужно *doesn't*."
       }
      ],
      "pick": {
       "3": "need — верно: после doesn't без -s. Ошибка в don't."
      }
     }
    },
    {
     "s": "She need to find a new job.",
     "bad": 1,
     "fix": [
      "needs"
     ],
     "why": "need to — обычный глагол: she *needs* to.",
     "wrong": [
      {
       "a": [
        "needn't"
       ],
       "why": "*needn't* — «не нужно». А тут «ей нужно»: *needs*."
      }
     ],
     "pick": {
      "3": "find — верно. Ошибка в need: she — needs."
     },
     "retry": {
      "s": "Our town need to build a new school.",
      "bad": 2,
      "fix": [
       "needs"
      ],
      "why": "need to — обычный глагол: it *needs* to.",
      "wrong": [
       {
        "a": [
         "needn't"
        ],
        "why": "*needn't* — «не нужно». А тут «городу нужно»: *needs*."
       }
      ],
      "pick": {
       "4": "build — верно. Ошибка в need: our town — it, needs."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "rows": [
      {
       "s": "You needn't bring anything.",
       "ok": true,
       "why": "Верно: не нужно — needn't + глагол без to.",
       "brief": "needn't + глагол."
      },
      {
       "s": "He don't need to go.",
       "ok": false,
       "why": "he — doesn't: *He doesn't need to go.*",
       "brief": "he — doesn't."
      },
      {
       "s": "You needn't to call me.",
       "ok": false,
       "why": "После needn't — без to: *You needn't call me.*",
       "brief": "needn't без to."
      },
      {
       "s": "She needs to rest.",
       "ok": true,
       "why": "Верно: she — needs to.",
       "brief": "she — needs to."
      },
      {
       "s": "The tickets are free, so we mustn't buy them.",
       "ok": false,
       "why": "Билеты бесплатные — покупать *не нужно*: *we needn't buy them*. mustn't — «нельзя».",
       "brief": "Не нужно — needn't."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*needn't* + глагол без to; *doesn't need to* для he / she; *needs to* — надо; *mustn't* — нельзя.",
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "rows": [
       {
        "s": "We don't need to hurry.",
        "ok": true,
        "why": "Верно: не нужно — don't need to.",
        "brief": "don't need to — верно."
       },
       {
        "s": "My sister needn't to get up early.",
        "ok": false,
        "why": "После needn't — без to: *My sister needn't get up early.*",
        "brief": "needn't без to."
       },
       {
        "s": "He need to study more.",
        "ok": false,
        "why": "he — needs: *He needs to study more.*",
        "brief": "he — needs to."
       },
       {
        "s": "Anna doesn't need to wear a uniform.",
        "ok": true,
        "why": "Верно: she — doesn't need to.",
        "brief": "doesn't need to — верно."
       },
       {
        "s": "Lunch is included, so you mustn't bring food.",
        "ok": false,
        "why": "Обед включён — приносить еду *не нужно*: *you needn't bring food*. mustn't — «нельзя».",
        "brief": "Не нужно — needn't."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*needn't* + глагол без to; *doesn't need to* для he / she; *needs to* — надо; *mustn't* — нельзя."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Надо — *need to* (he / she *needs to*). Не нужно — *needn't* + глагол без to, *don't / doesn't need to* + глагол, *don't have to*. Нельзя — *mustn't*, это другое.",
   "items": [
    {
     "ru": "Тебе не нужно приходить рано.",
     "words": [
      "you",
      "needn't",
      "come",
      "early"
     ],
     "answer": "You needn't come early.",
     "why": "Не нужно — *needn't* + глагол без to.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После needn't — глагол без to: needn't *come*."
     },
     "retry": {
      "ru": "Нам не нужно спешить.",
      "words": [
       "we",
       "don't",
       "need",
       "to",
       "hurry"
      ],
      "answer": "We don't need to hurry.",
      "why": "Не нужно — *don't need to* + глагол.",
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "we — *don't*, а не doesn't."
      }
     }
    },
    {
     "ru": "Ей нужно найти новую квартиру.",
     "words": [
      "she",
      "needs",
      "to",
      "find",
      "a",
      "new",
      "flat"
     ],
     "answer": "She needs to find a new flat.",
     "why": "Надо — she *needs to* + глагол.",
     "extra": [
      "need"
     ],
     "extraWhy": {
      "need": "she — *needs*, с -s."
     },
     "retry": {
      "ru": "Мне нужно позвонить маме.",
      "words": [
       "I",
       "need",
       "to",
       "call",
       "my",
       "mum"
      ],
      "answer": "I need to call my mum.",
      "why": "Надо — *need to* + глагол.",
      "extra": [
       "needn't"
      ],
      "extraWhy": {
       "needn't": "needn't — «не нужно». А тут «нужно»: need to."
      }
     }
    }
   ]
  }
 ]
};
