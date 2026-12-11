/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-gerund-subject",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: Saving money is hard. Don't waste time worrying.",
 "memo": {
  "rule": "Занятие можно назвать глаголом с {o:-ing}: *Swimming is fun* — «Плавать — весело». И после *spend / waste / lose* + время или деньги действие тоже с {o:-ing}.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Занятие\nв начале",
     "глагол\nс {o:-ing}\n+ {b:is}",
     "Sav{o:ing} money {b:is} hard.\nКопить деньги трудно."
    ],
    [
     "Тратить\nвремя, деньги",
     "*spend* + время / деньги\n+ глагол\nс {o:-ing}",
     "I {p:spend} hours read{o:ing}.\nЯ часами читаю."
    ],
    [
     "Тратить\nзря",
     "*waste / lose* + время / деньги\n+ глагол\nс {o:-ing}",
     "Don't {p:waste} time worry{o:ing}.\nНе трать время на переживания."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не путай",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "-ing — занятие,\n«что?»",
      "{o:Shopping} is my hobby.\nХодить по магазинам — моё хобби."
     ],
     [
      "is …ing —\nделает сейчас",
      "Mum {g:is shopping} now.\nМама сейчас в магазине (делает покупки)."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Swim is my favourite sport.",
    "good": "Swimming is my favourite sport.",
    "why": "Занятие в начале предложения — с -ing."
   },
   {
    "bad": "Watching films are my hobby.",
    "good": "Watching films is my hobby.",
    "why": "Занятие одно — глагол *is*, даже если дальше films."
   },
   {
    "bad": "I spend a lot of time to read.",
    "good": "I spend a lot of time reading.",
    "why": "После *spend* + время — -ing, без to."
   }
  ],
  "remember": "Занятие с {o:-ing} — это «одно дело», поэтому после него {b:is}, {b:was}, {b:makes}: Running {b:makes} me happy.",
  "note": "spend money *on* + вещь: I spend money *on* clothes. А с действием — -ing: I spend money *buying* clothes. lose time — «потерять время»: We lost an hour *looking* for the hotel.",
  "examples": [
   {
    "en": "Learning a language takes time.",
    "ru": "Изучение языка требует времени."
   },
   {
    "en": "Playing computer games is Tom's favourite way to relax.",
    "ru": "Играть в компьютерные игры — любимый способ Тома отдохнуть."
   },
   {
    "en": "My sister spends hours chatting online.",
    "ru": "Моя сестра часами болтает в интернете."
   },
   {
    "en": "We lost a lot of time waiting for the train.",
    "ru": "Мы потеряли много времени, ожидая поезд."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Занятие в начале предложения — с -ing. После spend / waste / lose + время, деньги — тоже -ing.",
   "items": [
    {
     "q": "___ is my favourite way to relax after school.",
     "opts": [
      {
       "t": "Reading",
       "ok": true,
       "why": "Занятие в начале предложения — с -ing: *Reading* is…"
      },
      {
       "t": "Read",
       "why": "Занятие в начале называют с -ing: *Reading* is my favourite way…"
      },
      {
       "t": "Reads",
       "why": "*Reads* — форма «он читает». Занятие — *Reading*."
      }
     ],
     "retry": {
      "q": "___ in the sea is great fun in summer.",
      "opts": [
       {
        "t": "Swimming",
        "ok": true,
        "why": "Занятие в начале предложения — с -ing: *Swimming* is…"
       },
       {
        "t": "Swim",
        "why": "Занятие в начале называют с -ing: *Swimming*."
       },
       {
        "t": "Swims",
        "why": "*Swims* — форма «он плавает». Занятие — *Swimming*."
       }
      ]
     }
    },
    {
     "q": "I spend a lot of time ___ my old bike.",
     "opts": [
      {
       "t": "fixing",
       "ok": true,
       "why": "После *spend* + время — -ing: spend time *fixing*."
      },
      {
       "t": "to fix",
       "why": "После *spend* + время to не ставят: *fixing*."
      },
      {
       "t": "fix",
       "why": "После *spend* + время нужен глагол с -ing: *fixing*."
      }
     ],
     "retry": {
      "q": "My cousin spends all his pocket money ___ comics.",
      "opts": [
       {
        "t": "buying",
        "ok": true,
        "why": "После *spend* + деньги — -ing: spends money *buying*."
       },
       {
        "t": "to buy",
        "why": "После *spend* + деньги to не ставят: *buying*."
       },
       {
        "t": "buy",
        "why": "После *spend* + деньги нужен глагол с -ing: *buying*."
       }
      ]
     }
    },
    {
     "q": "Don't waste your time ___ about the test. Just revise!",
     "opts": [
      {
       "t": "worrying",
       "ok": true,
       "why": "После *waste* + время — -ing: waste time *worrying*."
      },
      {
       "t": "to worry",
       "why": "После *waste* + время to не ставят: *worrying*."
      },
      {
       "t": "worry",
       "why": "После *waste* + время нужен глагол с -ing: *worrying*."
      }
     ],
     "retry": {
      "q": "We lost two hours ___ for a parking space.",
      "opts": [
       {
        "t": "looking",
        "ok": true,
        "why": "После *lose* + время — -ing: lost two hours *looking*."
       },
       {
        "t": "to look",
        "why": "После *lose* + время to не ставят: *looking*."
       },
       {
        "t": "look",
        "why": "После *lose* + время нужен глагол с -ing: *looking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди занятия с -ing",
   "hint": "Нужные -ing — это «что?»: занятие в начале предложения или после spend / waste + время. *is …ing* — делает сейчас, это другое.",
   "items": [
    {
     "task": "Нажми на все -ing, которые называют занятие («что?»): в начале предложения или после spend / waste + время. is …ing не отмечай.",
     "text": "Window shopping is Ella's favourite hobby. She spends hours looking at clothes, but buying them is a different story. At the moment she is saving for a new coat.",
     "ok": [
      1,
      9,
      13
     ],
     "notes": {
      "1": "*Window shopping* — занятие в начале предложения.",
      "9": "После *spends hours* — -ing.",
      "13": "*buying them* — занятие, главное слово в этой части: buying … is.",
      "24": "*is saving* — Present Continuous: копит сейчас. Это не занятие-«что?».",
      "0": "Отмечай слово с -ing: shopping."
     },
     "why": "Занятия: window *shopping*, spends hours *looking*, *buying* them is… А *is saving* — Present Continuous.",
     "retry": {
      "task": "Нажми на все -ing, которые называют занятие («что?»): в начале предложения или после spend / waste + время. is …ing не отмечай.",
      "text": "Playing computer games is Tom's favourite way to relax. He often wastes hours playing online. Doing homework is less fun for him. Right now he is playing again!",
      "ok": [
       0,
       13,
       15
      ],
      "notes": {
       "0": "*Playing computer games* — занятие в начале предложения.",
       "13": "После *wastes hours* — -ing.",
       "15": "*Doing homework* — занятие в начале предложения.",
       "26": "*is playing* — Present Continuous: играет прямо сейчас. Это не занятие-«что?»."
      },
      "why": "Занятия: *Playing* games is…, wastes hours *playing*, *Doing* homework is… А *is playing* — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "Занятие в начале — с -ing, а после него — *is*. После spend / waste / lose + время — -ing. Помни: ride — riding, chat — chatting.",
   "items": [
    {
     "q": "___ (ride) a horse is not as easy as it looks.",
     "answers": [
      "Riding"
     ],
     "why": "Занятие в начале предложения — с -ing: *Riding* (e уходит).",
     "wrong": [
      {
       "a": [
        "Ride",
        "Rides"
       ],
       "why": "Занятие в начале называют с -ing: *Riding*."
      },
      {
       "a": [
        "Rideing"
       ],
       "why": "e в ride уходит: *Riding*."
      }
     ],
     "other": "Нужна форма с -ing.",
     "retry": {
      "q": "___ (learn) a new language takes a lot of time.",
      "answers": [
       "Learning"
      ],
      "why": "Занятие в начале предложения — с -ing: *Learning*.",
      "wrong": [
       {
        "a": [
         "Learn",
         "Learns"
        ],
        "why": "Занятие в начале называют с -ing: *Learning*."
       }
      ],
      "other": "Нужна форма с -ing."
     }
    },
    {
     "q": "Ben spends hours ___ (chat) online with his friends.",
     "answers": [
      "chatting"
     ],
     "why": "После *spend* + время — -ing: *chatting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "to chat",
        "chat",
        "chats"
       ],
       "why": "После *spend* + время — глагол с -ing: *chatting*."
      },
      {
       "a": [
        "chating"
       ],
       "why": "В chat удваиваем t: *chatting*."
      }
     ],
     "other": "Нужна форма с -ing.",
     "retry": {
      "q": "Mum wastes a lot of time ___ (look) for her keys.",
      "answers": [
       "looking"
      ],
      "why": "После *waste* + время — -ing: *looking*.",
      "wrong": [
       {
        "a": [
         "to look",
         "look",
         "looks"
        ],
        "why": "После *waste* + время — глагол с -ing: *looking*."
       }
      ],
      "other": "Нужна форма с -ing."
     }
    },
    {
     "q": "Collecting old coins ___ (be) my grandad's hobby.",
     "answers": [
      "is",
      "was"
     ],
     "why": "Занятие с -ing — одно дело, поэтому *is* (а если о прошлом — *was*).",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Coins — много, но подлежащее — одно занятие *Collecting*: *is*."
      },
      {
       "a": [
        "be",
        "am"
       ],
       "why": "Нужна форма для «оно»: *is*."
      }
     ],
     "other": "Одно слово — форма be.",
     "retry": {
      "q": "Eating too many sweets ___ (be) bad for your teeth.",
      "answers": [
       "is"
      ],
      "why": "Занятие с -ing — одно дело, поэтому *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Sweets — много, но подлежащее — одно занятие *Eating*: *is*."
       },
       {
        "a": [
         "be",
         "am"
        ],
        "why": "Нужна форма для «оно»: *is*."
       }
      ],
      "other": "Одно слово — форма be."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Куда уходят карманные деньги?",
   "hint": "Занятие в начале — с -ing и с is. После spend / waste / lose + время, деньги — -ing.",
   "items": [
    {
     "names": [
      "Ella",
      "Jake"
     ],
     "scene": "Элла и Джейк обсуждают, на что уходят их время и деньги.",
     "lines": [
      {
       "who": 0,
       "t": "Jake, how do you spend your weekends?"
      },
      {
       "who": 1,
       "t": "I spend most of my time ___ football. And you?",
       "opts": [
        {
         "t": "playing",
         "ok": true,
         "why": "После *spend* + время — -ing: spend time *playing*."
        },
        {
         "t": "to play",
         "why": "После *spend* + время to не ставят: *playing*."
        },
        {
         "t": "play",
         "why": "После *spend* + время нужен глагол с -ing: *playing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Football isn't for me. ___ is my thing — I love the shopping centre!",
       "opts": [
        {
         "t": "Shopping",
         "ok": true,
         "why": "Занятие в начале предложения — с -ing: *Shopping* is…"
        },
        {
         "t": "Shop",
         "why": "*Shop* — это «магазин». Занятие — *Shopping*."
        },
        {
         "t": "Shops",
         "why": "*Shops* — «магазины». Занятие — *Shopping*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But don't you waste a lot of money ___ things you don't need?",
       "opts": [
        {
         "t": "buying",
         "ok": true,
         "why": "После *waste* + деньги — -ing: waste money *buying*."
        },
        {
         "t": "to buy",
         "why": "После *waste* + деньги to не ставят: *buying*."
        },
        {
         "t": "buy",
         "why": "После *waste* + деньги нужен глагол с -ing: *buying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sometimes. That's why window shopping ___ my favourite — it's free!",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Занятие с -ing — одно дело: window shopping *is*."
        },
        {
         "t": "are",
         "why": "Занятие *window shopping* — одно, поэтому *is*."
        },
        {
         "t": "be",
         "why": "Нужна форма для «оно»: *is*."
        }
       ]
      }
     ],
     "why": "spend time *playing*, *Shopping* is, waste money *buying*, window shopping *is* — занятие с -ing и is.",
     "retry": {
      "names": [
       "Lucy",
       "Grandpa"
      ],
      "scene": "Люси спрашивает дедушку о его хобби.",
      "lines": [
       {
        "who": 0,
        "t": "Grandpa, what do you do in your free time?"
       },
       {
        "who": 1,
        "t": "___ is my hobby. I've got a lovely vegetable garden.",
        "opts": [
         {
          "t": "Gardening",
          "ok": true,
          "why": "Занятие в начале предложения — с -ing: *Gardening* is…"
         },
         {
          "t": "Garden",
          "why": "*Garden* — это «сад». Занятие — *Gardening*."
         },
         {
          "t": "Gardens",
          "why": "*Gardens* — «сады». Занятие — *Gardening*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you spend a lot of time ___ there?",
        "opts": [
         {
          "t": "working",
          "ok": true,
          "why": "После *spend* + время — -ing: spend time *working*."
         },
         {
          "t": "to work",
          "why": "После *spend* + время to не ставят: *working*."
         },
         {
          "t": "work",
          "why": "После *spend* + время нужен глагол с -ing: *working*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, every morning. Yesterday I lost an hour ___ for my old gloves!",
        "opts": [
         {
          "t": "looking",
          "ok": true,
          "why": "После *lose* + время — -ing: lost an hour *looking*."
         },
         {
          "t": "to look",
          "why": "После *lose* + время to не ставят: *looking*."
         },
         {
          "t": "look",
          "why": "После *lose* + время нужен глагол с -ing: *looking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! Well, growing your own vegetables ___ really healthy.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Занятие с -ing — одно дело: growing vegetables *is*."
         },
         {
          "t": "are",
          "why": "Vegetables — много, но подлежащее — одно занятие *growing*: *is*."
         },
         {
          "t": "be",
          "why": "Нужна форма для «оно»: *is*."
         }
        ]
       }
      ],
      "why": "*Gardening* is, spend time *working*, lost an hour *looking*, growing vegetables *is*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Занятие или «делает сейчас»?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Если перед -ing стоит is / are и это о том, что происходит сейчас, — это Present Continuous. Если -ing — «что?», занятие, — это первый столбик.",
   "items": [
    {
     "cols": [
      "-ing — занятие («что?»)",
      "is / are …ing — делает сейчас"
     ],
     "why": "-ing в начале предложения — занятие («что?»). is / are + -ing — действие сейчас (Present Continuous).",
     "cards": [
      {
       "t": "Shopping is my hobby.",
       "c": 0,
       "why": "*Shopping* — «что?», занятие."
      },
      {
       "t": "Saving money isn't easy.",
       "c": 0,
       "why": "*Saving money* — «что?», занятие."
      },
      {
       "t": "Skating is great fun.",
       "c": 0,
       "why": "*Skating* — «что?», занятие."
      },
      {
       "t": "Mum is shopping right now.",
       "c": 1,
       "why": "*is shopping* + right now — делает сейчас."
      },
      {
       "t": "We are saving for a holiday.",
       "c": 1,
       "why": "*are saving* — копим сейчас, в этот период."
      },
      {
       "t": "They are skating in the park.",
       "c": 1,
       "why": "*are skating* — катаются сейчас."
      }
     ],
     "retry": {
      "cols": [
       "-ing — занятие («что?»)",
       "is / are …ing — делает сейчас"
      ],
      "why": "-ing в начале предложения — занятие («что?»). is / are + -ing — действие сейчас (Present Continuous).",
      "cards": [
       {
        "t": "Cooking is fun.",
        "c": 0,
        "why": "*Cooking* — «что?», занятие."
       },
       {
        "t": "Running keeps me fit.",
        "c": 0,
        "why": "*Running* — «что?», занятие."
       },
       {
        "t": "Painting relaxes me.",
        "c": 0,
        "why": "*Painting* — «что?», занятие."
       },
       {
        "t": "Dad is cooking dinner now.",
        "c": 1,
        "why": "*is cooking* + now — делает сейчас."
       },
       {
        "t": "Ann is running in the park.",
        "c": 1,
        "why": "*is running* — бегает сейчас."
       },
       {
        "t": "The kids are painting the fence.",
        "c": 1,
        "why": "*are painting* — красят сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши верное слово.",
   "hint": "Занятие в начале — с -ing, после него — is. После spend / waste / lose + время — -ing.",
   "items": [
    {
     "s": "Swim is my favourite sport.",
     "bad": 0,
     "fix": [
      "Swimming"
     ],
     "why": "Занятие в начале предложения — с -ing: *Swimming*.",
     "wrong": [
      {
       "a": [
        "Swims"
       ],
       "why": "Занятие — *Swimming*."
      }
     ],
     "pick": {
      "1": "*is* на месте: занятие — одно дело."
     },
     "retry": {
      "s": "Ride a bike is good exercise.",
      "bad": 0,
      "fix": [
       "Riding"
      ],
      "why": "Занятие в начале предложения — с -ing: *Riding*.",
      "wrong": [
       {
        "a": [
         "Rides"
        ],
        "why": "Занятие — *Riding*."
       }
      ],
      "pick": {
       "3": "*is* на месте: занятие — одно дело."
      }
     }
    },
    {
     "s": "We spent hours look for the museum.",
     "bad": 3,
     "fix": [
      "looking"
     ],
     "why": "После *spend* + время — -ing: spent hours *looking*.",
     "wrong": [
      {
       "a": [
        "to look",
        "looked"
       ],
       "why": "После *spend* + время — глагол с -ing: *looking*."
      }
     ],
     "pick": {
      "1": "*spent* на месте. Ошибка в глаголе после hours."
     },
     "retry": {
      "s": "Kate wastes a lot of money buy clothes.",
      "bad": 6,
      "fix": [
       "buying"
      ],
      "why": "После *waste* + деньги — -ing: wastes money *buying*.",
      "wrong": [
       {
        "a": [
         "to buy",
         "buys"
        ],
        "why": "После *waste* + деньги — глагол с -ing: *buying*."
       }
      ],
      "pick": {
       "1": "*wastes* на месте. Ошибка в глаголе после money."
      }
     }
    },
    {
     "s": "Watching films are my favourite way to relax.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "Подлежащее — одно занятие *Watching films*: *is*.",
     "wrong": [
      {
       "a": [
        "be",
        "am"
       ],
       "why": "Нужна форма для «оно»: *is*."
      }
     ],
     "pick": {
      "0": "*Watching* — верно: занятие с -ing.",
      "1": "*films* на месте. Но подлежащее — занятие, поэтому is."
     },
     "retry": {
      "s": "Playing video games are fun, but it can be a waste of time.",
      "bad": 3,
      "fix": [
       "is"
      ],
      "why": "Подлежащее — одно занятие *Playing video games*: *is*.",
      "wrong": [
       {
        "a": [
         "be",
         "am"
        ],
        "why": "Нужна форма для «оно»: *is*."
       }
      ],
      "pick": {
       "0": "*Playing* — верно: занятие с -ing.",
       "2": "*games* на месте. Но подлежащее — занятие, поэтому is."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец по смыслу.",
   "hint": "Занятие с -ing + is / takes / makes… После spend / waste / lose + время, деньги — -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Shopping online",
       "r": "is quick and easy.",
       "why": "Покупать онлайн быстро и просто."
      },
      {
       "l": "Learning to drive",
       "r": "takes a lot of practice.",
       "why": "Учиться водить — нужно много практики."
      },
      {
       "l": "My brother spends hours",
       "r": "playing the guitar.",
       "why": "Брат часами играет на гитаре."
      },
      {
       "l": "Don't waste your money",
       "r": "buying things you don't need.",
       "why": "Не трать деньги на ненужные вещи."
      },
      {
       "l": "We lost a lot of time",
       "r": "waiting for the train.",
       "why": "Потеряли много времени, ожидая поезд."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Saving money",
        "r": "helps you buy expensive things later.",
        "why": "Если копить деньги, потом можно купить дорогие вещи."
       },
       {
        "l": "Getting up early",
        "r": "makes me tired.",
        "why": "От ранних подъёмов я устаю."
       },
       {
        "l": "Grandma spends hours",
        "r": "knitting scarves for us.",
        "why": "Бабушка часами вяжет нам шарфы."
       },
       {
        "l": "Don't waste your time",
        "r": "watching silly videos — do your homework!",
        "why": "Не трать время на глупые видео — займись домашкой."
       },
       {
        "l": "I lost an hour",
        "r": "looking for my phone.",
        "why": "Потерял час, разыскивая телефон."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перескажи, начав с данных слов. Смысл тот же.",
   "hint": "It is fun to go… = Going … is fun. Он читает два часа = He spends two hours reading.",
   "items": [
    {
     "src": "It is fun to go skating with friends.",
     "task": "Начни так: Going …",
     "answers": [
      "Going skating with friends is fun."
     ],
     "why": "Занятие с -ing в начале: *Going skating* … *is* fun.",
     "wrong": [
      {
       "a": [
        "Going skating with friends are fun."
       ],
       "why": "Занятие — одно дело: *is* fun."
      }
     ],
     "other": "Занятие в начале — с -ing и is; после spend / waste + время — -ing.",
     "retry": {
      "src": "It is healthy to eat fruit every day.",
      "task": "Начни так: Eating …",
      "answers": [
       "Eating fruit every day is healthy."
      ],
      "why": "Занятие с -ing в начале: *Eating fruit* … *is* healthy.",
      "wrong": [
       {
        "a": [
         "Eating fruit every day are healthy."
        ],
        "why": "Занятие — одно дело: *is* healthy."
       }
      ],
      "other": "Занятие в начале — с -ing и is; после spend / waste + время — -ing."
     }
    },
    {
     "src": "Ann reads for two hours every evening.",
     "task": "Начни так: Ann spends two hours …",
     "answers": [
      "Ann spends two hours reading every evening.",
      "Ann spends two hours every evening reading."
     ],
     "why": "После *spend* + время — -ing: spends two hours *reading*.",
     "wrong": [
      {
       "a": [
        "Ann spends two hours to read every evening.",
        "Ann spends two hours read every evening."
       ],
       "why": "После *spend* + время — -ing: *reading*."
      }
     ],
     "other": "Занятие в начале — с -ing и is; после spend / waste + время — -ing.",
     "retry": {
      "src": "Tom plays football for three hours every Saturday.",
      "task": "Начни так: Tom spends three hours …",
      "answers": [
       "Tom spends three hours playing football every Saturday.",
       "Tom spends three hours every Saturday playing football."
      ],
      "why": "После *spend* + время — -ing: spends three hours *playing*.",
      "wrong": [
       {
        "a": [
         "Tom spends three hours to play football every Saturday.",
         "Tom spends three hours play football every Saturday."
        ],
        "why": "После *spend* + время — -ing: *playing*."
       }
      ],
      "other": "Занятие в начале — с -ing и is; после spend / waste + время — -ing."
     }
    },
    {
     "src": "Don't worry about the exam — it's a waste of time.",
     "task": "Начни так: Don't waste your time …",
     "answers": [
      "Don't waste your time worrying about the exam.",
      "Do not waste your time worrying about the exam."
     ],
     "why": "После *waste* + время — -ing: *worrying*.",
     "wrong": [
      {
       "a": [
        "Don't waste your time to worry about the exam.",
        "Don't waste your time worry about the exam."
       ],
       "why": "После *waste* + время — -ing: *worrying*."
      }
     ],
     "other": "Занятие в начале — с -ing и is; после spend / waste + время — -ing.",
     "retry": {
      "src": "Don't argue with your brother — it's a waste of time.",
      "task": "Начни так: Don't waste your time …",
      "answers": [
       "Don't waste your time arguing with your brother.",
       "Do not waste your time arguing with your brother."
      ],
      "why": "После *waste* + время — -ing: *arguing*.",
      "wrong": [
       {
        "a": [
         "Don't waste your time to argue with your brother.",
         "Don't waste your time argue with your brother."
        ],
        "why": "После *waste* + время — -ing: *arguing*."
       }
      ],
      "other": "Занятие в начале — с -ing и is; после spend / waste + время — -ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши: составлено ли предложение правильно.",
   "hint": "Занятие в начале — с -ing и с is. После spend / waste / lose + время — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Saving money is not easy.",
       "ok": true,
       "why": "Занятие с -ing + is — верно.",
       "brief": "Верно."
      },
      {
       "s": "Watching cartoons are my little sister's hobby.",
       "ok": false,
       "why": "Занятие — одно дело: Watching cartoons *is*…",
       "brief": "Нужно is."
      },
      {
       "s": "I spend a lot of time to read.",
       "ok": false,
       "why": "После *spend* + время — -ing: I spend a lot of time *reading*.",
       "brief": "Нужно reading."
      },
      {
       "s": "Mum wastes hours looking for her glasses.",
       "ok": true,
       "why": "waste + время + -ing — верно.",
       "brief": "Верно."
      },
      {
       "s": "Running every morning makes me feel great.",
       "ok": true,
       "why": "Занятие с -ing + makes — верно.",
       "brief": "Верно."
      }
     ],
     "why": "Занятие с -ing — одно дело (is, makes); после spend / waste + время — -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Learning English is fun.",
        "ok": true,
        "why": "Занятие с -ing + is — верно.",
        "brief": "Верно."
       },
       {
        "s": "Swim in cold water is good for you.",
        "ok": false,
        "why": "Занятие в начале — с -ing: *Swimming* in cold water is…",
        "brief": "Нужно Swimming."
       },
       {
        "s": "We lost an hour waiting for the bus.",
        "ok": true,
        "why": "lose + время + -ing — верно.",
        "brief": "Верно."
       },
       {
        "s": "Dad spends his free time fix old cars.",
        "ok": false,
        "why": "После *spend* + время — -ing: spends his free time *fixing*.",
        "brief": "Нужно fixing."
       },
       {
        "s": "Collecting stickers is popular with kids.",
        "ok": true,
        "why": "Занятие с -ing + is — верно.",
        "brief": "Верно."
       }
      ],
      "why": "Занятие в начале — с -ing; после spend / lose + время — -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Занятие с -ing + is. Кто + spend / waste + время + -ing.",
   "items": [
    {
     "ru": "Ходить по магазинам — моё любимое хобби.",
     "words": [
      "shopping",
      "is",
      "my",
      "favourite",
      "hobby"
     ],
     "extra": [
      "are"
     ],
     "answer": "Shopping is my favourite hobby.",
     "why": "Занятие с -ing в начале, после него — *is*.",
     "extraWhy": {
      "are": "Занятие — одно дело: *is*, а не are."
     },
     "other": "Занятие с -ing + is + какое.",
     "retry": {
      "ru": "Кататься на коньках — отличное развлечение.",
      "words": [
       "skating",
       "is",
       "great",
       "fun"
      ],
      "extra": [
       "are"
      ],
      "answer": "Skating is great fun.",
      "why": "Занятие с -ing в начале, после него — *is*.",
      "extraWhy": {
       "are": "Занятие — одно дело: *is*, а не are."
      },
      "other": "Занятие с -ing + is + какое."
     }
    },
    {
     "ru": "Моя сестра часами болтает по телефону.",
     "words": [
      "my",
      "sister",
      "spends",
      "hours",
      "talking",
      "on",
      "the",
      "phone"
     ],
     "extra": [
      "to"
     ],
     "answer": "My sister spends hours talking on the phone.",
     "why": "*spend* + время + -ing: spends hours *talking*.",
     "extraWhy": {
      "to": "После *spend* + время to не ставят."
     },
     "other": "Кто + spends + сколько времени + действие с -ing.",
     "retry": {
      "ru": "Не трать время на просмотр телевизора.",
      "words": [
       "don't",
       "waste",
       "time",
       "watching",
       "TV"
      ],
      "extra": [
       "to"
      ],
      "answer": "Don't waste time watching TV.",
      "why": "*waste* + время + -ing: waste time *watching*.",
      "extraWhy": {
       "to": "После *waste* + время to не ставят."
      },
      "other": "Don't waste time + действие с -ing."
     }
    }
   ]
  }
 ]
};
