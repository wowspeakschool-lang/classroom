/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-simple-vs-continuous",
 "grade": 5,
 "group": "10+",
 "module": "Module 7 · In all weathers",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple или Present Continuous: обычно или сейчас?",
 "memo": {
  "rule": "*Present Simple* — то, что бывает обычно, регулярно или всегда. *Present Continuous* — то, что происходит прямо сейчас или только в эти дни (временно).",
  "table": {
   "head": [
    "",
    "Present Simple\nобычно, всегда",
    "Present Continuous\nсейчас, временно"
   ],
   "rows": [
    [
     "Как строится",
     "I {b:wear}\nhe {b:wear}{o:s}",
     "I {b:am} wear{o:ing}\nhe {b:is} wear{o:ing}\nwe {b:are} wear{o:ing}"
    ],
    [
     "Слова-подсказки",
     "{p:every day, usually, often, always, never, on Sundays}",
     "{p:now, at the moment, today, this week, Look! Listen!}"
    ],
    [
     "Привычка или сейчас",
     "I usually {b:wear} jeans.\nЯ обычно хожу в джинсах.",
     "Today I{b:'m} wear{o:ing} a suit.\nСегодня я в костюме."
    ],
    [
     "Постоянно или временно",
     "Tom {b:live}{o:s} in London.\nТом живёт в Лондоне.",
     "This week he{b:'s} stay{o:ing} with his granny.\nНа этой неделе он живёт у бабушки."
    ]
   ]
  },
  "tables": [
   {
    "title": "Отрицание и вопрос",
    "head": [
     "",
     "Present Simple",
     "Present Continuous"
    ],
    "rows": [
     [
      "{r:Нет}",
      "She {r:doesn't} wear a hat.\nОна не носит шапку.",
      "She {r:isn't} wear{o:ing} a hat.\nОна (сейчас) без шапки."
     ],
     [
      "{p:Вопрос}",
      "{p:Does} it snow here?\nЗдесь бывает снег?",
      "{p:Is} it snow{o:ing}?\nСейчас идёт снег?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look! It snows.",
    "good": "Look! It's snowing.",
    "why": "Происходит прямо сейчас → *Present Continuous*."
   },
   {
    "bad": "I am wear a coat now.",
    "good": "I'm wearing a coat now.",
    "why": "Нужны оба: *am* + глагол с *-ing*."
   },
   {
    "bad": "She is usually walking to school.",
    "good": "She usually walks to school.",
    "why": "*usually* — обычно → *Present Simple*."
   }
  ],
  "remember": "Спроси себя: это бывает *обычно* (every day, usually) или происходит *сейчас, в эти дни* (now, today, this week)?",
  "note": "*today, this week, this summer* — только в этот период, временно → Present Continuous: Dad usually works in Moscow, but this week he's working in London.",
  "examples": [
   {
    "en": "Sarah wakes up at seven o'clock every day.",
    "ru": "Сара просыпается в семь часов каждый день."
   },
   {
    "en": "Peter is playing computer games at the moment.",
    "ru": "Питер сейчас играет в компьютерные игры."
   },
   {
    "en": "He lives near the train station.",
    "ru": "Он живёт рядом с вокзалом."
   },
   {
    "en": "It usually snows in winter, but today it's raining.",
    "ru": "Зимой обычно идёт снег, а сегодня идёт дождь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Ищи подсказку: *Look!, now, this week* — Present Continuous (am/is/are + -ing); *usually, often, every day* — Present Simple.",
   "items": [
    {
     "q": "Look! It ___ outside.",
     "opts": [
      {
       "t": "is snowing",
       "why": "*Look!* — это происходит прямо сейчас → *is snowing*.",
       "ok": true
      },
      {
       "t": "snows",
       "why": "*snows* — «бывает снег» вообще, обычно. А Look! — прямо сейчас: *is snowing*."
      },
      {
       "t": "snowing",
       "why": "Пропущено *is*: Present Continuous — is + -ing: *is snowing*."
      }
     ],
     "retry": {
      "q": "Listen! Mum ___ in the kitchen.",
      "opts": [
       {
        "t": "is singing",
        "why": "*Listen!* — это происходит прямо сейчас → *is singing*.",
        "ok": true
       },
       {
        "t": "sings",
        "why": "*sings* — «поёт» вообще, обычно. А Listen! — прямо сейчас: *is singing*."
       },
       {
        "t": "singing",
        "why": "Пропущено *is*: Present Continuous — is + -ing: *is singing*."
       }
      ]
     }
    },
    {
     "q": "My dad usually ___ a suit to work.",
     "opts": [
      {
       "t": "wears",
       "why": "*usually* — обычно → Present Simple; dad — он, поэтому *wears*.",
       "ok": true
      },
      {
       "t": "is wearing",
       "why": "*usually* — обычно, это привычка → Present Simple: *wears*."
      },
      {
       "t": "wear",
       "why": "Dad — он (he), в Present Simple нужно -s: *wears*."
      }
     ],
     "retry": {
      "q": "Kate often ___ her red scarf in winter.",
      "opts": [
       {
        "t": "wears",
        "why": "*often* — часто, это привычка → Present Simple; Kate — она, поэтому *wears*.",
        "ok": true
       },
       {
        "t": "is wearing",
        "why": "*often* — часто, это привычка → Present Simple: *wears*."
       },
       {
        "t": "wear",
        "why": "Kate — она (she), в Present Simple нужно -s: *wears*."
       }
      ]
     }
    },
    {
     "q": "We ___ at my granny's house this week.",
     "opts": [
      {
       "t": "are staying",
       "why": "*this week* — только на этой неделе, временно → *are staying*.",
       "ok": true
      },
      {
       "t": "stay",
       "why": "Present Simple — так бывает всегда. А здесь только на этой неделе: *are staying*."
      },
      {
       "t": "staying",
       "why": "Пропущено *are*: Present Continuous — are + -ing: *are staying*."
      }
     ],
     "retry": {
      "q": "My brother ___ for his exams this month.",
      "opts": [
       {
        "t": "is studying",
        "why": "*this month* — только в этом месяце, временно → *is studying*.",
        "ok": true
       },
       {
        "t": "studies",
        "why": "Present Simple — так бывает всегда. А здесь только в этом месяце: *is studying*."
       },
       {
        "t": "studying",
        "why": "Пропущено *is*: Present Continuous — is + -ing: *is studying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Слова-подсказки",
   "say": "Разложи слова-подсказки по столбикам.",
   "hint": "Как часто? (обычно, всегда, по воскресеньям) — Present Simple. Когда именно? (сейчас, сегодня, на этой неделе) — Present Continuous.",
   "items": [
    {
     "cols": [
      "Present Simple (обычно, всегда)",
      "Present Continuous (сейчас, временно)"
     ],
     "cards": [
      {
       "t": "every day",
       "c": 0,
       "why": "*every day* — каждый день, регулярно."
      },
      {
       "t": "usually",
       "c": 0,
       "why": "*usually* — обычно."
      },
      {
       "t": "on Sundays",
       "c": 0,
       "why": "*on Sundays* — по воскресеньям, регулярно."
      },
      {
       "t": "always",
       "c": 0,
       "why": "*always* — всегда."
      },
      {
       "t": "now",
       "c": 1,
       "why": "*now* — сейчас."
      },
      {
       "t": "at the moment",
       "c": 1,
       "why": "*at the moment* — в данный момент."
      },
      {
       "t": "this week",
       "c": 1,
       "why": "*this week* — на этой неделе, временно."
      },
      {
       "t": "Look!",
       "c": 1,
       "why": "*Look!* — «Смотри!»: это происходит прямо сейчас."
      }
     ],
     "why": "Как часто — Present Simple; сейчас или временно — Present Continuous.",
     "retry": {
      "cols": [
       "Present Simple (обычно, всегда)",
       "Present Continuous (сейчас, временно)"
      ],
      "cards": [
       {
        "t": "often",
        "c": 0,
        "why": "*often* — часто."
       },
       {
        "t": "never",
        "c": 0,
        "why": "*never* — никогда."
       },
       {
        "t": "every winter",
        "c": 0,
        "why": "*every winter* — каждую зиму, регулярно."
       },
       {
        "t": "in the evenings",
        "c": 0,
        "why": "*in the evenings* — по вечерам, регулярно."
       },
       {
        "t": "right now",
        "c": 1,
        "why": "*right now* — прямо сейчас."
       },
       {
        "t": "today",
        "c": 1,
        "why": "*today* — сегодня, только в этот день."
       },
       {
        "t": "this month",
        "c": 1,
        "why": "*this month* — в этом месяце, временно."
       },
       {
        "t": "Listen!",
        "c": 1,
        "why": "*Listen!* — «Послушай!»: это происходит прямо сейчас."
       }
      ],
      "why": "Как часто — Present Simple; сейчас или временно — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "say": "Впиши глагол из скобок: одно или два слова.",
   "hint": "Present Simple: he/she/it + *-s*, отрицание *doesn't*. Present Continuous: *am / is / are* + глагол с *-ing*.",
   "items": [
    {
     "q": "Sarah ___ up at seven o'clock every day. (wake)",
     "answers": [
      "wakes"
     ],
     "why": "*every day* — регулярно → Present Simple; Sarah — она: *wakes*.",
     "wrong": [
      {
       "a": [
        "is waking"
       ],
       "why": "*every day* — это привычка, а не «сейчас» → *wakes*."
      },
      {
       "a": [
        "wake"
       ],
       "why": "Sarah — она (she), нужно -s: *wakes*."
      }
     ],
     "other": "Это бывает каждый день. Вспомни про -s.",
     "retry": {
      "q": "Peter ___ to school by bus every morning. (go)",
      "answers": [
       "goes"
      ],
      "why": "*every morning* — регулярно → Present Simple; Peter — он: *goes*.",
      "wrong": [
       {
        "a": [
         "is going"
        ],
        "why": "*every morning* — это привычка, а не «сейчас» → *goes*."
       },
       {
        "a": [
         "go",
         "gos"
        ],
        "why": "Peter — он (he), нужно -es: *goes*."
       }
      ],
      "other": "Это бывает каждое утро. Вспомни про -s / -es."
     }
    },
    {
     "q": "Be quiet! The baby ___. (sleep)",
     "answers": [
      "is sleeping"
     ],
     "why": "*Be quiet!* — малыш спит прямо сейчас → *is sleeping*.",
     "wrong": [
      {
       "a": [
        "sleeps"
       ],
       "why": "Малыш спит *сейчас*, а не вообще → *is sleeping*."
      },
      {
       "a": [
        "sleeping"
       ],
       "why": "Пропущено *is*: *is sleeping*."
      }
     ],
     "other": "Это происходит прямо сейчас: is + -ing.",
     "retry": {
      "q": "Shh! Dad ___ on the phone. (talk)",
      "answers": [
       "is talking"
      ],
      "why": "*Shh!* — папа говорит прямо сейчас → *is talking*.",
      "wrong": [
       {
        "a": [
         "talks"
        ],
        "why": "Папа говорит *сейчас*, а не вообще → *is talking*."
       },
       {
        "a": [
         "talking"
        ],
        "why": "Пропущено *is*: *is talking*."
       }
      ],
      "other": "Это происходит прямо сейчас: is + -ing."
     }
    },
    {
     "q": "Mum usually works in an office, but this week she ___ from home. (work)",
     "answers": [
      "is working"
     ],
     "why": "*this week* — только на этой неделе, временно → *is working*.",
     "wrong": [
      {
       "a": [
        "works"
       ],
       "why": "*works* — так обычно. А на этой неделе всё иначе, временно → *is working*."
      },
      {
       "a": [
        "working"
       ],
       "why": "Пропущено *is*: *is working*."
      }
     ],
     "other": "Обычно — одно, а на этой неделе — временно другое.",
     "retry": {
      "q": "Ben usually walks to school, but today he ___ the bus. (take)",
      "answers": [
       "is taking"
      ],
      "why": "*today* — только сегодня, не как обычно → *is taking*.",
      "wrong": [
       {
        "a": [
         "takes"
        ],
        "why": "*takes* — так обычно. А сегодня всё иначе → *is taking*."
       },
       {
        "a": [
         "taking",
         "is takeing"
        ],
        "why": "Present Continuous: is + take без -e + -ing → *is taking*."
       }
      ],
      "other": "Обычно — одно, а сегодня — другое."
     }
    },
    {
     "q": "It ___ much here in summer. (not rain)",
     "answers": [
      "doesn't rain",
      "does not rain"
     ],
     "why": "*in summer* — так бывает каждое лето → Present Simple: It *doesn't rain*.",
     "wrong": [
      {
       "a": [
        "isn't raining",
        "is not raining"
       ],
       "why": "Речь не про «сейчас», а про каждое лето → *doesn't rain*."
      },
      {
       "a": [
        "don't rain",
        "do not rain"
       ],
       "why": "it — оно, поэтому *doesn't*: It doesn't rain."
      },
      {
       "a": [
        "doesn't rains"
       ],
       "why": "После doesn't глагол без -s: *doesn't rain*."
      }
     ],
     "other": "Так бывает обычно. Отрицание в Present Simple с it — doesn't.",
     "retry": {
      "q": "My sister ___ coffee. She drinks tea. (not drink)",
      "answers": [
       "doesn't drink",
       "does not drink"
      ],
      "why": "Это её привычка → Present Simple: She *doesn't drink* coffee.",
      "wrong": [
       {
        "a": [
         "isn't drinking",
         "is not drinking"
        ],
        "why": "Речь не про «сейчас», а про привычку → *doesn't drink*."
       },
       {
        "a": [
         "don't drink",
         "do not drink"
        ],
        "why": "sister — она, поэтому *doesn't*."
       },
       {
        "a": [
         "doesn't drinks"
        ],
        "why": "После doesn't глагол без -s: *doesn't drink*."
       }
      ],
      "other": "Это привычка. Отрицание в Present Simple с she — doesn't."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что ты сейчас делаешь?",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "Про «сейчас» и «на этой неделе» — am/is/are + -ing. Про «обычно, всегда» — Present Simple.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт звонит Сэму в субботу утром.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Sam! What ___?",
       "opts": [
        {
         "t": "are you doing",
         "why": "Кейт спрашивает, что Сэм делает *сейчас* → *are you doing*.",
         "ok": true
        },
        {
         "t": "do you do",
         "why": "*What do you do?* — «Чем ты занимаешься (обычно)?». А Кейт спрашивает про сейчас: *are you doing*."
        },
        {
         "t": "you are doing",
         "why": "В вопросе are стоит перед you: What *are you doing*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ breakfast.",
       "opts": [
        {
         "t": "am having",
         "why": "Сэм завтракает прямо сейчас → *am having*.",
         "ok": true
        },
        {
         "t": "have",
         "why": "*I have breakfast* — «я завтракаю (обычно)». А сейчас: *am having*."
        },
        {
         "t": "having",
         "why": "Пропущено *am*: *am having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "At eleven o'clock?"
      },
      {
       "who": 1,
       "t": "Yes! I usually ___ up late on Saturdays.",
       "opts": [
        {
         "t": "get",
         "why": "*usually, on Saturdays* — привычка → Present Simple: *get*.",
         "ok": true
        },
        {
         "t": "am getting",
         "why": "*usually* — это привычка, а не «сейчас» → *get*."
        },
        {
         "t": "gets",
         "why": "С I — без -s: I *get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look out of the window! It ___!",
       "opts": [
        {
         "t": "is snowing",
         "why": "*Look!* — прямо сейчас → *is snowing*.",
         "ok": true
        },
        {
         "t": "snows",
         "why": "Снег идёт *сейчас* → *is snowing*."
        },
        {
         "t": "snow",
         "why": "It — оно, и снег идёт сейчас: *is snowing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Let's go to the park!"
      }
     ],
     "why": "Сейчас — are you doing, am having, is snowing; обычно — get.",
     "retry": {
      "names": [
       "Ann",
       "Max"
      ],
      "scene": "Анна звонит Максу вечером.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Max! What ___?",
        "opts": [
         {
          "t": "are you doing",
          "why": "Анна спрашивает, что Макс делает *сейчас* → *are you doing*.",
          "ok": true
         },
         {
          "t": "do you do",
          "why": "*What do you do?* — «Чем ты занимаешься (обычно)?». А Анна спрашивает про сейчас: *are you doing*."
         },
         {
          "t": "you are doing",
          "why": "В вопросе are стоит перед you: What *are you doing*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ my homework.",
        "opts": [
         {
          "t": "am doing",
          "why": "Макс делает уроки прямо сейчас → *am doing*.",
          "ok": true
         },
         {
          "t": "do",
          "why": "*I do my homework* — «я делаю уроки (обычно)». А сейчас: *am doing*."
         },
         {
          "t": "doing",
          "why": "Пропущено *am*: *am doing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? You always ___ it in the afternoon!",
        "opts": [
         {
          "t": "do",
          "why": "*always* — привычка → Present Simple: You *do*.",
          "ok": true
         },
         {
          "t": "are doing",
          "why": "*always* — это привычка, а не «сейчас» → *do*."
         },
         {
          "t": "does",
          "why": "С you — без -s: You *do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but this week I ___ football after school.",
        "opts": [
         {
          "t": "am playing",
          "why": "*this week* — только на этой неделе, временно → *am playing*.",
          "ok": true
         },
         {
          "t": "play",
          "why": "Так не всегда, а только на этой неделе → *am playing*."
         },
         {
          "t": "playing",
          "why": "Пропущено *am*: *am playing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Good luck!"
       }
      ],
      "why": "Сейчас и на этой неделе — Present Continuous; always — Present Simple."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что происходит сейчас?",
   "hint": "Ищи глаголы в форме am / is / are + -ing. Глаголы про «обычно, часто» не отмечай.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят о том, что происходит *сейчас или сегодня*, а не обычно. Помощники am / is / are не отмечай — только сам глагол.",
     "text": "Tom usually wears jeans, but today he's wearing a suit. It's his sister's wedding! He often plays football on Saturdays, but at the moment he's dancing. Look, his granny is singing too!",
     "ok": [
      7,
      25,
      30
     ],
     "notes": {
      "2": "*wears* — обычно (usually) → Present Simple. Это не «сейчас».",
      "6": "*he's* = he is — это помощник. Отмечай сам глагол: *wearing*.",
      "7": "*wearing* — сегодня, не как обычно → he's wearing.",
      "16": "*plays* — часто (often) → Present Simple. Это не «сейчас».",
      "24": "*he's* = he is — это помощник. Отмечай сам глагол: *dancing*.",
      "25": "*dancing* — в данный момент → he's dancing.",
      "29": "*is* — помощник. Отмечай сам глагол: *singing*.",
      "30": "*singing* — Look! — прямо сейчас → is singing."
     },
     "why": "Сейчас: he's wearing, he's dancing, is singing. Обычно: wears, plays.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят о том, что происходит *сейчас или временно*, а не обычно. Помощники am / is / are не отмечай — только сам глагол.",
      "text": "My mum usually drives to work, but this week she's walking. Her car is at the garage. Look, it's raining now! I hope she's wearing her raincoat. She always takes an umbrella.",
      "ok": [
       10,
       19,
       24
      ],
      "notes": {
       "3": "*drives* — обычно (usually) → Present Simple. Это не «сейчас».",
       "9": "*she's* = she is — это помощник. Отмечай сам глагол: *walking*.",
       "10": "*walking* — только на этой неделе, временно → she's walking.",
       "19": "*raining* — Look! — прямо сейчас → it's raining.",
       "24": "*wearing* — надет ли плащ сейчас → she's wearing.",
       "29": "*takes* — всегда (always) → Present Simple. Это не «сейчас»."
      },
      "why": "Сейчас / временно: she's walking, it's raining, she's wearing. Обычно: drives, takes."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Время выбрано верно?",
   "hint": "Найди слово-подсказку: обычно, всегда, каждый… — Present Simple; сейчас, Look!, сегодня, на этой неделе — Present Continuous.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "rows": [
      {
       "s": "Sarah wakes up at seven o'clock every day.",
       "ok": true,
       "why": "Здесь всё верно: *every day* → Present Simple.",
       "brief": "every day → wakes."
      },
      {
       "s": "Look! The children play in the snow.",
       "ok": false,
       "why": "*Look!* — прямо сейчас: The children *are playing* in the snow.",
       "brief": "Look! → are playing."
      },
      {
       "s": "My granny lives in a small village.",
       "ok": true,
       "why": "Здесь всё верно: она живёт там всегда, постоянно → *lives*.",
       "brief": "постоянно → lives."
      },
      {
       "s": "I'm usually walking to school.",
       "ok": false,
       "why": "*usually* — привычка → Present Simple: I usually *walk* to school.",
       "brief": "usually → walk."
      },
      {
       "s": "This week my dad is working in Paris.",
       "ok": true,
       "why": "Здесь всё верно: *this week* — временно → is working.",
       "brief": "this week → is working."
      },
      {
       "s": "It is raining a lot here in autumn.",
       "ok": false,
       "why": "Так бывает каждую осень → Present Simple: It *rains* a lot here in autumn.",
       "brief": "каждую осень → rains."
      }
     ],
     "why": "Обычно и постоянно — Present Simple; сейчас и временно — Present Continuous.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "rows": [
       {
        "s": "Peter is playing computer games at the moment.",
        "ok": true,
        "why": "Здесь всё верно: *at the moment* → is playing.",
        "brief": "at the moment → is playing."
       },
       {
        "s": "We are going to the cinema every Sunday.",
        "ok": false,
        "why": "*every Sunday* — регулярно: We *go* to the cinema every Sunday.",
        "brief": "every Sunday → go."
       },
       {
        "s": "Be quiet! Grandpa is sleeping.",
        "ok": true,
        "why": "Здесь всё верно: дедушка спит прямо сейчас → is sleeping.",
        "brief": "сейчас → is sleeping."
       },
       {
        "s": "Listen! Somebody knocks at the door.",
        "ok": false,
        "why": "*Listen!* — прямо сейчас: Somebody *is knocking* at the door.",
        "brief": "Listen! → is knocking."
       },
       {
        "s": "It snows a lot in Siberia.",
        "ok": true,
        "why": "Здесь всё верно: так бывает всегда → *snows*.",
        "brief": "всегда → snows."
       },
       {
        "s": "Today I wear my new hat.",
        "ok": false,
        "why": "*today* — сегодня, сейчас на мне: Today I'*m wearing* my new hat.",
        "brief": "today → I'm wearing."
       }
      ],
      "why": "Обычно и постоянно — Present Simple; сейчас и временно — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Слово-подсказка в начале подскажет время: обычно — Present Simple, сейчас или временно — am/is/are + -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Every winter it",
       "r": "snows a lot.",
       "why": "*Every winter* — регулярно → snows."
      },
      {
       "l": "Look out of the window! It",
       "r": "is snowing.",
       "why": "*Look!* — сейчас → is snowing."
      },
      {
       "l": "My dad usually",
       "r": "wears a suit.",
       "why": "*usually* — обычно → wears."
      },
      {
       "l": "Today my dad",
       "r": "is wearing jeans.",
       "why": "*Today* — сегодня, не как обычно → is wearing."
      },
      {
       "l": "We often",
       "r": "go skiing in January.",
       "why": "*often* — часто → go."
      },
      {
       "l": "This week we",
       "r": "are staying in the mountains.",
       "why": "*This week* — временно → are staying."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Every summer we",
        "r": "go to the sea.",
        "why": "*Every summer* — регулярно → go."
       },
       {
        "l": "This summer we",
        "r": "are staying at home.",
        "why": "*This summer* — только этим летом, временно → are staying."
       },
       {
        "l": "Tom usually",
        "r": "reads before bed.",
        "why": "*usually* — обычно → reads."
       },
       {
        "l": "Shh! Tom",
        "r": "is reading.",
        "why": "*Shh!* — прямо сейчас → is reading."
       },
       {
        "l": "It often",
        "r": "rains in autumn.",
        "why": "*often* — часто → rains."
       },
       {
        "l": "Look, it",
        "r": "is raining again!",
        "why": "*Look!* — сейчас → is raining."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: подходит ли время (обычно или сейчас?) и правильно ли оно построено (is + -ing, he/she + -s).",
   "items": [
    {
     "s": "Look! Our bus comes.",
     "bad": 3,
     "fix": [
      "is coming"
     ],
     "opts": [
      "is coming",
      "coming",
      "come"
     ],
     "why": "*Look!* — автобус едет прямо сейчас → *is coming*.",
     "wrong": [
      {
       "a": [
        "coming"
       ],
       "why": "Пропущено *is*: Our bus *is coming*."
      },
      {
       "a": [
        "come"
       ],
       "why": "Автобус идёт сейчас → Present Continuous: *is coming*."
      }
     ],
     "pick": {
      "0": "*Look!* — на месте: это подсказка, что всё происходит сейчас."
     },
     "retry": {
      "s": "Listen! The birds sing.",
      "bad": 3,
      "fix": [
       "are singing"
      ],
      "opts": [
       "are singing",
       "is singing",
       "singing"
      ],
      "why": "*Listen!* — птицы поют прямо сейчас → *are singing*.",
      "wrong": [
       {
        "a": [
         "is singing"
        ],
        "why": "Птиц много — они (they), поэтому *are singing*."
       },
       {
        "a": [
         "singing"
        ],
        "why": "Пропущено *are*: The birds *are singing*."
       }
      ],
      "pick": {
       "0": "*Listen!* — на месте: это подсказка, что всё происходит сейчас."
      }
     }
    },
    {
     "s": "She is wear a hat today.",
     "bad": 2,
     "fix": [
      "wearing"
     ],
     "opts": [
      "wearing",
      "wears",
      "to wear"
     ],
     "why": "Present Continuous: is + глагол с -ing → She is *wearing* a hat.",
     "wrong": [
      {
       "a": [
        "wears"
       ],
       "why": "После is нужен глагол с -ing: is *wearing*."
      },
      {
       "a": [
        "to wear"
       ],
       "why": "После is нужен глагол с -ing, а не с to: is *wearing*."
      }
     ],
     "pick": {
      "1": "*is* — на месте: She *is* wearing.",
      "5": "*today* — на месте: сегодня → Present Continuous."
     },
     "retry": {
      "s": "They are play in the garden now.",
      "bad": 2,
      "fix": [
       "playing"
      ],
      "opts": [
       "playing",
       "plays",
       "played"
      ],
      "why": "Present Continuous: are + глагол с -ing → They are *playing*.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "После are нужен глагол с -ing: are *playing*."
       },
       {
        "a": [
         "played"
        ],
        "why": "После are нужен глагол с -ing: are *playing*."
       }
      ],
      "pick": {
       "1": "*are* — на месте: They *are* playing.",
       "6": "*now* — на месте: сейчас → Present Continuous."
      }
     }
    },
    {
     "s": "My dad usually drive to work.",
     "bad": 3,
     "fix": [
      "drives"
     ],
     "opts": [
      "drives",
      "is driving",
      "driving"
     ],
     "why": "*usually* — привычка → Present Simple; dad — он: *drives*.",
     "wrong": [
      {
       "a": [
        "is driving"
       ],
       "why": "*usually* — это привычка, а не «сейчас» → *drives*."
      },
      {
       "a": [
        "driving"
       ],
       "why": "Без is так нельзя, и usually подсказывает Present Simple: *drives*."
      }
     ],
     "pick": {
      "2": "*usually* — на месте: обычно → Present Simple."
     },
     "retry": {
      "s": "Kate never wear a hat.",
      "bad": 2,
      "fix": [
       "wears"
      ],
      "opts": [
       "wears",
       "is wearing",
       "wearing"
      ],
      "why": "*never* — привычка → Present Simple; Kate — она: *wears*.",
      "wrong": [
       {
        "a": [
         "is wearing"
        ],
        "why": "*never* — про привычку, а не про «сейчас» → *wears*."
       },
       {
        "a": [
         "wearing"
        ],
        "why": "Без is так нельзя, и never подсказывает Present Simple: *wears*."
       }
      ],
      "pick": {
       "1": "*never* — на месте: никогда → Present Simple."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "hint": "*now, at the moment* → am / is / are + -ing. *usually, every evening* → Present Simple (he/she + -s).",
   "items": [
    {
     "src": "Kate reads a book every evening.",
     "task": "Перепиши со словами *at the moment* вместо *every evening*.",
     "answers": [
      "Kate is reading a book at the moment.",
      "Kate's reading a book at the moment.",
      "At the moment Kate is reading a book.",
      "At the moment Kate's reading a book."
     ],
     "why": "*at the moment* → Present Continuous: Kate *is reading*.",
     "wrong": [
      {
       "a": [
        "Kate reads a book at the moment."
       ],
       "why": "*at the moment* — сейчас → *is reading*."
      },
      {
       "a": [
        "Kate is read a book at the moment.",
        "Kate reading a book at the moment."
       ],
       "why": "Present Continuous: is + глагол с -ing → *is reading*."
      }
     ],
     "other": "Сейчас → is + -ing.",
     "retry": {
      "src": "My brother plays tennis on Sundays.",
      "task": "Перепиши со словом *now* вместо *on Sundays*.",
      "answers": [
       "My brother is playing tennis now.",
       "My brother's playing tennis now.",
       "Now my brother is playing tennis.",
       "Now my brother's playing tennis."
      ],
      "why": "*now* → Present Continuous: My brother *is playing*.",
      "wrong": [
       {
        "a": [
         "My brother plays tennis now."
        ],
        "why": "*now* — сейчас → *is playing*."
       },
       {
        "a": [
         "My brother is play tennis now.",
         "My brother playing tennis now."
        ],
        "why": "Present Continuous: is + глагол с -ing → *is playing*."
       }
      ],
      "other": "Сейчас → is + -ing."
     }
    },
    {
     "src": "Dad is cooking dinner now.",
     "task": "Перепиши со словом *usually* вместо *now*. Поставь его перед глаголом.",
     "answers": [
      "Dad usually cooks dinner.",
      "Usually Dad cooks dinner."
     ],
     "why": "*usually* → Present Simple: Dad *cooks*.",
     "wrong": [
      {
       "a": [
        "Dad is usually cooking dinner.",
        "Dad usually is cooking dinner."
       ],
       "why": "*usually* — привычка → Present Simple: Dad usually *cooks* dinner."
      },
      {
       "a": [
        "Dad usually cook dinner."
       ],
       "why": "Dad — он, нужно -s: *cooks*."
      }
     ],
     "other": "Обычно → Present Simple, с he — окончание -s.",
     "retry": {
      "src": "We are watching TV at the moment.",
      "task": "Перепиши со словами *every evening* вместо *at the moment*.",
      "answers": [
       "We watch TV every evening.",
       "Every evening we watch TV."
      ],
      "why": "*every evening* → Present Simple: We *watch*.",
      "wrong": [
       {
        "a": [
         "We are watching TV every evening."
        ],
        "why": "*every evening* — регулярно → Present Simple: We *watch* TV."
       },
       {
        "a": [
         "We watches TV every evening."
        ],
        "why": "С we — без -es: We *watch*."
       }
      ],
      "other": "Регулярно → Present Simple."
     }
    },
    {
     "src": "It snows here in winter.",
     "task": "Скажи, что *прямо сейчас* снег не идёт. Начни с *It* и закончи словом *now*.",
     "answers": [
      "It isn't snowing now.",
      "It's not snowing now.",
      "It is not snowing now."
     ],
     "why": "Прямо сейчас снега нет → It *isn't snowing* now.",
     "wrong": [
      {
       "a": [
        "It doesn't snow now.",
        "It does not snow now."
       ],
       "why": "*now* — про сейчас → Present Continuous: It *isn't snowing*."
      },
      {
       "a": [
        "It isn't snow now.",
        "It not snowing now."
       ],
       "why": "Нужны is (isn't) и глагол с -ing: It *isn't snowing* now."
      }
     ],
     "other": "Про сейчас: isn't + -ing.",
     "retry": {
      "src": "Kate sings in the school choir.",
      "task": "Скажи, что *прямо сейчас* Кейт не поёт. Начни с *Kate* и закончи словом *now*.",
      "answers": [
       "Kate isn't singing now.",
       "Kate's not singing now.",
       "Kate is not singing now."
      ],
      "why": "Прямо сейчас Кейт не поёт → Kate *isn't singing* now.",
      "wrong": [
       {
        "a": [
         "Kate doesn't sing now.",
         "Kate does not sing now."
        ],
        "why": "*now* — про сейчас → Present Continuous: Kate *isn't singing*."
       },
       {
        "a": [
         "Kate isn't sing now.",
         "Kate not singing now."
        ],
        "why": "Нужны is (isn't) и глагол с -ing: Kate *isn't singing* now."
       }
      ],
      "other": "Про сейчас: isn't + -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три предложения — про то, что бывает обычно или всегда. Одно — про то, что происходит сейчас.",
   "items": [
    {
     "q": "Три предложения — в Present Simple. Какое лишнее?",
     "cards": [
      {
       "t": "I get up at seven.",
       "why": "Это привычка → Present Simple. Подходит."
      },
      {
       "t": "She often wears a scarf.",
       "why": "*often* — часто → Present Simple. Подходит."
      },
      {
       "t": "We're having lunch.",
       "why": "*We're having* — am/is/are + -ing: это происходит сейчас (Present Continuous). Лишнее.",
       "ok": true
      },
      {
       "t": "They live in London.",
       "why": "Это постоянно → Present Simple. Подходит."
      }
     ],
     "why": "We're having lunch — Present Continuous (сейчас); остальные — Present Simple.",
     "retry": {
      "q": "Три предложения — в Present Simple. Какое лишнее?",
      "cards": [
       {
        "t": "He plays chess on Fridays.",
        "why": "*on Fridays* — регулярно → Present Simple. Подходит."
       },
       {
        "t": "It's raining.",
        "why": "*It's raining* — is + -ing: дождь идёт сейчас (Present Continuous). Лишнее.",
        "ok": true
       },
       {
        "t": "My cat sleeps a lot.",
        "why": "Это привычка кошки → Present Simple. Подходит."
       },
       {
        "t": "I never drink coffee.",
        "why": "*never* — никогда → Present Simple. Подходит."
       }
      ],
      "why": "It's raining — Present Continuous (сейчас); остальные — Present Simple."
     }
    }
   ]
  }
 ]
};
