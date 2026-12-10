/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-will-predictions",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "Future Simple (will)",
 "title": "will: предсказания и решения в момент речи",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*will* + глагол — так говорим о будущем. В этом уроке два случая: мы *предполагаем*, что будет, или *решаем что-то прямо сейчас*, в момент разговора.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:Предска-\nзание}",
     "думаю, верю, уверен — но точно не знаю",
     "I think robots {b:will} do our homework.\nДумаю, роботы будут делать за нас домашку."
    ],
    [
     "{o:Решение\nсейчас}",
     "решил прямо в момент разговора, заранее не планировал",
     "The phone's ringing. I{o:'ll} answer it.\nТелефон звонит. Я отвечу."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма и слова-сигналы предсказания",
    "head": [
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "{b:will} + глагол *без to*\nI'll = I will, you'll, she'll…",
      "We{b:'ll} live on the Moon.\nМы будем жить на Луне."
     ],
     [
      "{p:I think / I believe / I expect}\n{p:I'm sure / I'm afraid} + will",
      "{p:I'm sure} you{b:'ll} like it.\nУверен, тебе понравится."
     ],
     [
      "will + {p:probably / certainly}",
      "It {b:will} {p:probably} rain.\nВероятно, пойдёт дождь."
     ],
     [
      "{p:Perhaps} … will …",
      "{p:Perhaps} she{b:'ll} call.\nМожет быть, она позвонит."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I will to buy a new laptop.",
    "good": "I will buy a new laptop.",
    "why": "После *will* — глагол без to."
   },
   {
    "bad": "She wills come. / She will comes.",
    "good": "She will come.",
    "why": "*will* одинаково для всех, и глагол после него — без -s."
   },
   {
    "bad": "The phone's ringing. I answer it.",
    "good": "The phone's ringing. I'll answer it.",
    "why": "Решил прямо сейчас — нужно *'ll*."
   }
  ],
  "remember": "Думаю, что так будет ({p:I think, I'm sure, probably}) — {b:will}. Решил прямо сейчас — {o:I'll}. После will — глагол *без to и без -s*.",
  "note": "*I'm afraid* здесь — «боюсь, что…»: I'm afraid it will rain. *probably* и *certainly* обычно ставим после will, *perhaps* — в начало.",
  "examples": [
   {
    "en": "I think we'll have robot teachers one day.",
    "ru": "Думаю, однажды у нас будут учителя-роботы."
   },
   {
    "en": "Computers will probably get even smaller.",
    "ru": "Компьютеры, вероятно, станут ещё меньше."
   },
   {
    "en": "The phone's ringing. I'll answer it.",
    "ru": "Телефон звонит. Я отвечу."
   },
   {
    "en": "This laptop is great. I'll take it!",
    "ru": "Этот ноутбук отличный. Беру!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Предсказание или решение?",
   "hint": "Предсказание — человек думает, что так будет (I think, I'm sure, probably, perhaps). Решение — что-то случилось прямо сейчас, и человек тут же решает, что сделает.",
   "items": [
    {
     "cols": [
      "Предсказание",
      "Решение прямо сейчас"
     ],
     "why": "Предполагаем, как будет, — предсказание. Реагируем на то, что происходит, — решение в момент речи. В обоих случаях — will.",
     "cards": [
      {
       "t": "I think robots will clean our houses one day.",
       "c": 0,
       "why": "*I think* — «я думаю»: это предположение о будущем."
      },
      {
       "t": "The printer's out of paper. I'll get some.",
       "c": 1,
       "why": "Бумага кончилась прямо сейчас — и человек тут же решает принести."
      },
      {
       "t": "I'm sure you'll love your new games console.",
       "c": 0,
       "why": "*I'm sure* — «я уверен», но это всё равно предположение: приставка ещё не в руках."
      },
      {
       "t": "This laptop is cheaper. I'll take it!",
       "c": 1,
       "why": "Решил купить прямо в магазине, в момент разговора."
      },
      {
       "t": "Perhaps people will live on the Moon in 2100.",
       "c": 0,
       "why": "*Perhaps* — «может быть»: предположение о далёком будущем."
      },
      {
       "t": "You look thirsty. I'll get you some water.",
       "c": 1,
       "why": "Увидел, что друг хочет пить, — и сразу решил принести воды."
      }
     ],
     "retry": {
      "cols": [
       "Предсказание",
       "Решение прямо сейчас"
      ],
      "why": "Предполагаем, как будет, — предсказание. Реагируем на то, что происходит, — решение в момент речи. В обоих случаях — will.",
      "cards": [
       {
        "t": "I expect flying cars will be cheap in the future.",
        "c": 0,
        "why": "*I expect* — «я думаю, ожидаю»: предположение о будущем."
       },
       {
        "t": "The battery is dead. I'll charge it now.",
        "c": 1,
        "why": "Батарея села прямо сейчас — и человек тут же решает её зарядить."
       },
       {
        "t": "Computers will probably become even smaller.",
        "c": 0,
        "why": "*probably* — «вероятно»: предположение."
       },
       {
        "t": "You look cold. I'll close the window.",
        "c": 1,
        "why": "Увидел, что другу холодно, — и сразу решил закрыть окно."
       },
       {
        "t": "I believe we'll have robot teachers one day.",
        "c": 0,
        "why": "*I believe* — «я верю, считаю»: предположение о будущем."
       },
       {
        "t": "Pizza or pasta? Hmm… I'll have pizza, please.",
        "c": 1,
        "why": "Выбирает прямо сейчас, глядя в меню, — решение в момент речи."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Будущее: *will* + глагол без to и без -s. *probably, certainly* — после will.",
   "items": [
    {
     "q": "In 2050, people ___ in houses under the sea.",
     "opts": [
      {
       "t": "will live",
       "ok": true,
       "why": "О будущем (in 2050) — *will* + глагол: will live."
      },
      {
       "t": "will to live",
       "why": "После *will* — глагол *без to*. Правильно: will live."
      },
      {
       "t": "live",
       "why": "*live* без will — это «живут (обычно)», настоящее время. А речь о 2050 годе: *will live*."
      }
     ],
     "retry": {
      "q": "One day, robots ___ all our housework.",
      "opts": [
       {
        "t": "will do",
        "ok": true,
        "why": "О будущем (one day — «однажды») — *will* + глагол: will do."
       },
       {
        "t": "will to do",
        "why": "После *will* — глагол *без to*. Правильно: will do."
       },
       {
        "t": "do",
        "why": "*do* без will — это «делают (обычно)», настоящее время. А речь о будущем: *will do*."
       }
      ]
     }
    },
    {
     "q": "I'm sure Kate ___ the competition. She's a great singer!",
     "opts": [
      {
       "t": "will win",
       "ok": true,
       "why": "Предсказание с *I'm sure*: will + глагол без изменений — *will win*."
      },
      {
       "t": "wills win",
       "why": "*will* не меняется: I will, she will, Kate will."
      },
      {
       "t": "will wins",
       "why": "После *will* глагол без -s: *will win*."
      }
     ],
     "retry": {
      "q": "I think Tom ___ a great scientist one day.",
      "opts": [
       {
        "t": "will become",
        "ok": true,
        "why": "Предсказание с *I think*: will + глагол без изменений — *will become*."
       },
       {
        "t": "wills become",
        "why": "*will* не меняется: I will, he will, Tom will."
       },
       {
        "t": "will becomes",
        "why": "После *will* глагол без -s: *will become*."
       }
      ]
     }
    },
    {
     "q": "Computers ___ even cheaper in the future.",
     "opts": [
      {
       "t": "will probably get",
       "ok": true,
       "why": "Предположение: *will* + probably + глагол — will probably get."
      },
      {
       "t": "will probably to get",
       "why": "После *will* — глагол *без to*. Правильно: will probably get."
      },
      {
       "t": "probably get",
       "why": "Без *will* это настоящее время. А речь о будущем (in the future): *will probably get*."
      }
     ],
     "retry": {
      "q": "My sister ___ a famous designer one day.",
      "opts": [
       {
        "t": "will certainly be",
        "ok": true,
        "why": "Предположение: *will* + certainly + глагол — will certainly be."
       },
       {
        "t": "will certainly to be",
        "why": "После *will* — глагол *без to*. Правильно: will certainly be."
       },
       {
        "t": "certainly is",
        "why": "*is* — это «есть сейчас». А речь о будущем (one day): *will certainly be*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине техники",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Предполагаем, что будет (I think, I'm sure), — *will* + глагол. Решаем прямо сейчас — *I'll* + глагол.",
   "items": [
    {
     "names": [
      "Ben",
      "Lisa"
     ],
     "scene": "Бен и его сестра Лиза выбирают подарок папе на день рождения.",
     "lines": [
      {
       "who": 0,
       "t": "Dad loves music. I'm sure he ___ these headphones when he opens the box.",
       "opts": [
        {
         "t": "will like",
         "ok": true,
         "why": "Бен предполагает — *I think* + will: *will like*."
        },
        {
         "t": "likes",
         "why": "*likes* — «нравятся» сейчас, обычно. Но папа их ещё не видел — Бен предполагает: *will like*."
        },
        {
         "t": "will likes",
         "why": "После *will* глагол без -s: *will like*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Maybe. But they're very expensive. Look, these are cheaper and they're nice too."
      },
      {
       "who": 0,
       "t": "You're right. OK, ___ them!",
       "opts": [
        {
         "t": "I'll take",
         "ok": true,
         "why": "Бен решил прямо сейчас, в магазине, — *I'll take*."
        },
        {
         "t": "I take",
         "why": "*I take* — «я (обычно) беру». Решение в момент разговора — *I'll take*."
        },
        {
         "t": "I will to take",
         "why": "После *will* — глагол *без to*. Правильно: I'll take."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! My purse is at home!"
      },
      {
       "who": 0,
       "t": "Don't worry, ___.",
       "opts": [
        {
         "t": "I'll pay",
         "ok": true,
         "why": "Бен тут же решает заплатить сам — *I'll pay*."
        },
        {
         "t": "I pay",
         "why": "*I pay* — «я (обычно) плачу». Решение прямо сейчас — *I'll pay*."
        },
        {
         "t": "I will paying",
         "why": "После *will* — простая форма глагола без -ing: *I'll pay*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks, Ben! I'm sure Dad ___ really happy.",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "Лиза уверена, но это всё равно предположение: *I'm sure* + *will be*."
        },
        {
         "t": "is",
         "why": "*is* — «есть сейчас». Папа ещё не получил подарок — Лиза предполагает: *will be*."
        },
        {
         "t": "will is",
         "why": "После *will* — простая форма *be*: will be."
        }
       ]
      }
     ],
     "why": "Предполагаем (I think, I'm sure) — *will* + глагол. Решаем прямо в момент разговора — *I'll* + глагол.",
     "retry": {
      "names": [
       "Mia",
       "Jack"
      ],
      "scene": "Мия и Джек зашли в кафе после школы.",
      "lines": [
       {
        "who": 1,
        "t": "What do you want, Mia?"
       },
       {
        "who": 0,
        "t": "Hmm… the chocolate cake looks great. ___ the cake, please.",
        "opts": [
         {
          "t": "I'll have",
          "ok": true,
          "why": "Мия выбирает прямо сейчас, глядя на торт, — *I'll have*."
         },
         {
          "t": "I have",
          "why": "*I have* — «у меня есть» или «я (обычно) ем». Решение в момент разговора — *I'll have*."
         },
         {
          "t": "I will to have",
          "why": "После *will* — глагол *без to*. Правильно: I'll have."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good choice! I think you ___ it. It's the best cake in town.",
        "opts": [
         {
          "t": "will love",
          "ok": true,
          "why": "Джек предполагает — *I think* + will: *will love*."
         },
         {
          "t": "love",
          "why": "*love* без will — «любишь (вообще)». Мия ещё не пробовала торт — Джек предполагает: *will love*."
         },
         {
          "t": "will loves",
          "why": "После *will* глагол без -s: *will love*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Brr, it's cold in here."
       },
       {
        "who": 1,
        "t": "Wait, ___ the window.",
        "opts": [
         {
          "t": "I'll close",
          "ok": true,
          "why": "Джек тут же решает закрыть окно — *I'll close*."
         },
         {
          "t": "I close",
          "why": "*I close* — «я (обычно) закрываю». Решение прямо сейчас — *I'll close*."
         },
         {
          "t": "I will closing",
          "why": "После *will* — простая форма глагола без -ing: *I'll close*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! I'm sure we ___ a great time here.",
        "opts": [
         {
          "t": "will have",
          "ok": true,
          "why": "Мия уверена, но это предположение: *I'm sure* + *will have*."
         },
         {
          "t": "have",
          "why": "*have* без will — «проводим (обычно)». Мия говорит о том, что будет: *will have*."
         },
         {
          "t": "will having",
          "why": "После *will* — простая форма глагола без -ing: *will have*."
         }
        ]
       }
      ],
      "why": "Предполагаем (I think, I'm sure) — *will* + глагол. Решаем прямо в момент разговора — *I'll* + глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши will + глагол",
   "say": "Впиши будущее время глагола из скобок. Можно полностью (will) или коротко ('ll).",
   "hint": "*will* / *'ll* + глагол без to и без -s. *probably, certainly* — после will.",
   "items": [
    {
     "q": "Don't worry about the test. I'm sure you ___ (pass) it.",
     "answers": [
      "will pass",
      "'ll pass"
     ],
     "why": "*I'm sure* — предположение о будущем: *will pass*.",
     "wrong": [
      {
       "a": [
        "pass"
       ],
       "why": "Без will это настоящее время. Тест ещё впереди — *will pass*."
      },
      {
       "a": [
        "will passes",
        "'ll passes"
       ],
       "why": "После *will* глагол без -s: *will pass*."
      },
      {
       "a": [
        "will to pass"
       ],
       "why": "После *will* — глагол *без to*."
      }
     ],
     "other": "Впиши will (или 'll) и глагол из скобок.",
     "retry": {
      "q": "Take an umbrella. I think it ___ (rain) later.",
      "answers": [
       "will rain",
       "'ll rain"
      ],
      "why": "*I think* — предположение о будущем: *will rain*.",
      "wrong": [
       {
        "a": [
         "rains"
        ],
        "why": "*rains* — настоящее время, «идёт (обычно)». А речь о будущем (later): *will rain*."
       },
       {
        "a": [
         "will rains",
         "'ll rains"
        ],
        "why": "После *will* глагол без -s: *will rain*."
       },
       {
        "a": [
         "will to rain"
        ],
        "why": "После *will* — глагол *без to*."
       }
      ],
      "other": "Впиши will (или 'll) и глагол из скобок."
     }
    },
    {
     "q": "The red phone or the black one? Hmm… I ___ (buy) the black one.",
     "answers": [
      "will buy",
      "'ll buy"
     ],
     "why": "Человек выбирает прямо сейчас — решение в момент речи: *I'll buy*.",
     "wrong": [
      {
       "a": [
        "buy"
       ],
       "why": "*I buy* — «я (обычно) покупаю». Решение прямо сейчас — *I'll buy*."
      },
      {
       "a": [
        "am buying",
        "'m buying"
       ],
       "why": "Так говорят о покупке, о которой договорились заранее. А здесь решают только сейчас: *I'll buy*."
      },
      {
       "a": [
        "will to buy"
       ],
       "why": "После *will* — глагол *без to*."
      }
     ],
     "other": "Впиши will (или 'll) и глагол из скобок.",
     "retry": {
      "q": "The phone's ringing! I ___ (answer) it.",
      "answers": [
       "will answer",
       "'ll answer"
      ],
      "why": "Телефон звонит прямо сейчас — решение в момент речи: *I'll answer*.",
      "wrong": [
       {
        "a": [
         "answer"
        ],
        "why": "*I answer* — «я (обычно) отвечаю». Решение прямо сейчас — *I'll answer*."
       },
       {
        "a": [
         "am answering",
         "'m answering"
        ],
        "why": "*I'm answering* — «отвечаю сейчас, в процессе». А человек только решает ответить: *I'll answer*."
       },
       {
        "a": [
         "will to answer"
        ],
        "why": "После *will* — глагол *без to*."
       }
      ],
      "other": "Впиши will (или 'll) и глагол из скобок."
     }
    },
    {
     "q": "Scientists say people ___ (probably / travel) to Mars in the future.",
     "answers": [
      "will probably travel",
      "'ll probably travel",
      "probably will travel"
     ],
     "why": "Предположение: *will probably* + глагол. probably обычно ставим после will.",
     "wrong": [
      {
       "a": [
        "will travel",
        "'ll travel"
       ],
       "why": "Почти верно, но не забудь *probably*: will probably travel."
      },
      {
       "a": [
        "probably travel"
       ],
       "why": "Без will это настоящее время. Нужно *will probably travel*."
      },
      {
       "a": [
        "will probably to travel",
        "'ll probably to travel"
       ],
       "why": "После *will* — глагол *без to*."
      }
     ],
     "other": "Впиши will, probably и глагол.",
     "retry": {
      "q": "Our team is the best. We ___ (certainly / win) the cup!",
      "answers": [
       "will certainly win",
       "'ll certainly win",
       "certainly will win"
      ],
      "why": "Уверенное предположение: *will certainly* + глагол. certainly обычно ставим после will.",
      "wrong": [
       {
        "a": [
         "will win",
         "'ll win"
        ],
        "why": "Почти верно, но не забудь *certainly*: will certainly win."
       },
       {
        "a": [
         "certainly win"
        ],
        "why": "Без will это настоящее время. Нужно *will certainly win*."
       },
       {
        "a": [
         "will certainly to win",
         "'ll certainly to win"
        ],
        "why": "После *will* — глагол *без to*."
       }
      ],
      "other": "Впиши will, certainly и глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Жизнь в 2050 году",
   "hint": "Ищи слова, которые значат «думаю», «уверен», «вероятно», «может быть», «боюсь, что». Само *will* — не сигнал, это форма будущего.",
   "items": [
    {
     "task": "Нажми на все слова-сигналы предсказания: по ним видно, что человек не знает точно, а предполагает.",
     "text": "Life in 2050 will be very different. I think we will have robot teachers. My friend Sam is sure cars will fly. Our teacher says computers will probably be very small. Perhaps we will even live on the Moon!",
     "ok": [
      8,
      18,
      27,
      31
     ],
     "why": "Сигналы предсказания: *think* (думаю), *sure* (уверен), *probably* (вероятно), *Perhaps* (может быть). А *will* — сама форма будущего.",
     "notes": {
      "3": "*will* — форма будущего времени, а не слово-сигнал. Ищи слова «думаю», «уверен», «вероятно»…"
     },
     "retry": {
      "task": "Нажми на все слова-сигналы предсказания: по ним видно, что человек не знает точно, а предполагает.",
      "text": "My grandma believes we will all have electric cars soon. I expect smartphones will get even cheaper. Dad will certainly buy a robot vacuum cleaner. I'm afraid it will break on the first day!",
      "ok": [
       2,
       11,
       19,
       26
      ],
      "why": "Сигналы предсказания: *believes* (считает), *expect* (думаю, ожидаю), *certainly* (наверняка), *afraid* (I'm afraid — «боюсь, что»). А *will* — сама форма будущего.",
      "notes": {
       "13": "*will* — форма будущего времени, а не слово-сигнал. Ищи слова «считает», «думаю», «наверняка»…"
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Реши прямо сейчас",
   "hint": "Что-то случилось — и ты тут же решаешь, что сделаешь: *I'll* + глагол.",
   "items": [
    {
     "src": "It's very dark in here. (I / turn on / the light)",
     "task": "Скажи, что ты сделаешь прямо сейчас. Используй слова из скобок.",
     "answers": [
      "I'll turn on the light.",
      "I will turn on the light.",
      "I'll turn the light on.",
      "I will turn the light on."
     ],
     "why": "Решение в момент речи — *I'll* + глагол: I'll turn on the light.",
     "wrong": [
      {
       "a": [
        "I turn on the light.",
        "I turn the light on."
       ],
       "why": "Без will это «я (обычно) делаю». Решение прямо сейчас — *I'll* + глагол."
      },
      {
       "a": [
        "I'm going to turn on the light.",
        "I'm going to turn the light on.",
        "I am going to turn on the light.",
        "I am going to turn the light on."
       ],
       "why": "*going to* — план, решённый заранее. А здесь решение приходит только сейчас: *I'll*."
      }
     ],
     "other": "Начни с I'll, потом turn on the light.",
     "retry": {
      "src": "Your mum's bag is very heavy. (I / help / you)",
      "task": "Скажи, что ты сделаешь прямо сейчас. Используй слова из скобок.",
      "answers": [
       "I'll help you.",
       "I will help you."
      ],
      "why": "Решение в момент речи — *I'll* + глагол: I'll help you.",
      "wrong": [
       {
        "a": [
         "I help you."
        ],
        "why": "Без will это «я (обычно) делаю». Решение прямо сейчас — *I'll* + глагол."
       },
       {
        "a": [
         "I'm going to help you.",
         "I am going to help you."
        ],
        "why": "*going to* — план, решённый заранее. А здесь решение приходит только сейчас: *I'll*."
       }
      ],
      "other": "Начни с I'll, потом help you."
     }
    },
    {
     "src": "Your friend: My pen doesn't work! (I / give / you / mine)",
     "task": "Скажи, что ты сделаешь прямо сейчас. Используй слова из скобок.",
     "answers": [
      "I'll give you mine.",
      "I will give you mine.",
      "I'll give mine to you.",
      "I will give mine to you."
     ],
     "why": "Ты тут же решаешь помочь — *I'll give* you mine.",
     "wrong": [
      {
       "a": [
        "I give you mine.",
        "I give mine to you."
       ],
       "why": "Без will это «я (обычно) делаю». Решение прямо сейчас — *I'll* + глагол."
      },
      {
       "a": [
        "I'm going to give you mine.",
        "I'm going to give mine to you.",
        "I am going to give you mine.",
        "I am going to give mine to you."
       ],
       "why": "*going to* — план, решённый заранее. А здесь решение приходит только сейчас: *I'll*."
      }
     ],
     "other": "Начни с I'll, потом give you mine.",
     "retry": {
      "src": "Your friend: I don't understand this exercise. (I / explain / it / to you)",
      "task": "Скажи, что ты сделаешь прямо сейчас. Используй слова из скобок.",
      "answers": [
       "I'll explain it to you.",
       "I will explain it to you."
      ],
      "why": "Ты тут же решаешь помочь — *I'll explain* it to you.",
      "wrong": [
       {
        "a": [
         "I explain it to you."
        ],
        "why": "Без will это «я (обычно) делаю». Решение прямо сейчас — *I'll* + глагол."
       },
       {
        "a": [
         "I'm going to explain it to you.",
         "I am going to explain it to you."
        ],
        "why": "*going to* — план, решённый заранее. А здесь решение приходит только сейчас: *I'll*."
       }
      ],
      "other": "Начни с I'll, потом explain it to you."
     }
    },
    {
     "src": "The tablet's battery is dead. (I / charge / it / now)",
     "task": "Скажи, что ты сделаешь прямо сейчас. Используй слова из скобок.",
     "answers": [
      "I'll charge it now.",
      "I will charge it now."
     ],
     "why": "Батарея села — ты тут же решаешь: *I'll charge* it now.",
     "wrong": [
      {
       "a": [
        "I charge it now."
       ],
       "why": "Без will это «я (обычно) делаю». Решение прямо сейчас — *I'll* + глагол."
      },
      {
       "a": [
        "I'm going to charge it now.",
        "I am going to charge it now."
       ],
       "why": "*going to* — план, решённый заранее. А здесь решение приходит только сейчас: *I'll*."
      }
     ],
     "other": "Начни с I'll, потом charge it now.",
     "retry": {
      "src": "We haven't got any milk. (I / buy / some)",
      "task": "Скажи, что ты сделаешь прямо сейчас. Используй слова из скобок.",
      "answers": [
       "I'll buy some.",
       "I will buy some.",
       "I'll buy some milk.",
       "I will buy some milk."
      ],
      "why": "Молоко кончилось — ты тут же решаешь: *I'll buy* some.",
      "wrong": [
       {
        "a": [
         "I buy some.",
         "I buy some milk."
        ],
        "why": "Без will это «я (обычно) делаю». Решение прямо сейчас — *I'll* + глагол."
       },
       {
        "a": [
         "I'm going to buy some.",
         "I'm going to buy some milk.",
         "I am going to buy some.",
         "I am going to buy some milk."
        ],
        "why": "*going to* — план, решённый заранее. А здесь решение приходит только сейчас: *I'll*."
       }
      ],
      "other": "Начни с I'll, потом buy some."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Предсказание — «думаю, что так будет». Решение — «что-то происходит, и я сразу решаю, что сделаю». И помни: после will — глагол без to и без -s.",
   "items": [
    {
     "q": "Три предложения — предсказания, а одно — решение прямо сейчас. Найди его.",
     "cards": [
      {
       "t": "The doorbell's ringing. I'll open the door.",
       "ok": true,
       "why": "Звонят в дверь — и человек тут же решает открыть. Это решение в момент речи, а не предсказание."
      },
      {
       "t": "I think it will be sunny tomorrow.",
       "why": "*I think* — предположение о погоде: предсказание."
      },
      {
       "t": "I'm sure you'll pass your exams.",
       "why": "*I'm sure* — уверенное предположение: предсказание."
      },
      {
       "t": "Perhaps robots will cook for us one day.",
       "why": "*Perhaps* — «может быть»: предсказание."
      }
     ],
     "why": "Три предложения — предположения о будущем (I think, I'm sure, perhaps). Лишнее — решение, принятое прямо сейчас.",
     "retry": {
      "q": "Три предложения — решения прямо сейчас, а одно — предсказание. Найди его.",
      "cards": [
       {
        "t": "I believe people will live to 120.",
        "ok": true,
        "why": "*I believe* — «я считаю»: это предположение о будущем, а не решение."
       },
       {
        "t": "I'm hungry. — I'll make you a sandwich.",
        "why": "Друг голоден — и человек тут же решает сделать бутерброд: решение."
       },
       {
        "t": "This T-shirt is nice. I'll buy it.",
        "why": "Решил купить прямо в магазине: решение."
       },
       {
        "t": "It's hot in here. I'll open the window.",
        "why": "Жарко — и человек тут же решает открыть окно: решение."
       }
      ],
      "why": "Три предложения — решения в момент разговора. Лишнее — предположение о будущем (I believe)."
     }
    },
    {
     "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди его.",
     "cards": [
      {
       "t": "She will to call you later.",
       "ok": true,
       "why": "Ошибка: после will не нужно to. Правильно: She will call you later."
      },
      {
       "t": "It will probably snow tonight.",
       "why": "Верно: will + probably + глагол."
      },
      {
       "t": "We'll get a new laptop.",
       "why": "Верно: 'll + глагол."
      },
      {
       "t": "Perhaps he'll come tomorrow.",
       "why": "Верно: Perhaps … 'll + глагол."
      }
     ],
     "why": "После will — глагол без to и без -s.",
     "retry": {
      "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди его.",
      "cards": [
       {
        "t": "They will comes tomorrow.",
        "ok": true,
        "why": "Ошибка: после will глагол без -s. Правильно: They will come tomorrow."
       },
       {
        "t": "I'll certainly help you.",
        "why": "Верно: 'll + certainly + глагол."
       },
       {
        "t": "You'll love this game.",
        "why": "Верно: 'll + глагол."
       },
       {
        "t": "Perhaps it will rain.",
        "why": "Верно: Perhaps … will + глагол."
       }
      ],
      "why": "После will — глагол без to и без -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После *will* — глагол без -s. О будущем и о решении «прямо сейчас» нужно *will* (или 'll).",
   "items": [
    {
     "s": "I think it will rains tomorrow.",
     "bad": 4,
     "fix": [
      "rain"
     ],
     "why": "После *will* глагол без -s: will *rain*.",
     "wrong": [
      {
       "a": [
        "will rain"
       ],
       "why": "*will* уже есть в предложении — исправь только слово с ошибкой. Нужно rain."
      }
     ],
     "retry": {
      "s": "I'm sure Lucy will likes your present.",
      "bad": 4,
      "fix": [
       "like"
      ],
      "why": "После *will* глагол без -s: will *like*.",
      "wrong": [
       {
        "a": [
         "will like"
        ],
        "why": "*will* уже есть в предложении — исправь только слово с ошибкой. Нужно like."
       }
      ]
     }
    },
    {
     "s": "I think robots do all our housework in the future.",
     "bad": 3,
     "fix": [
      "will do",
      "'ll do"
     ],
     "why": "Предсказание о будущем (I think, in the future) — *will do*.",
     "wrong": [
      {
       "a": [
        "are doing",
        "doing"
       ],
       "why": "*are doing* — то, что происходит сейчас. Предсказание — *will do*."
      }
     ],
     "retry": {
      "s": "I'm sure you win the match tomorrow.",
      "bad": 3,
      "fix": [
       "will win",
       "'ll win"
      ],
      "why": "Предсказание о будущем (I'm sure, tomorrow) — *will win*.",
      "wrong": [
       {
        "a": [
         "are winning",
         "winning"
        ],
        "why": "*are winning* — то, что происходит сейчас. Предсказание — *will win*."
       }
      ]
     }
    },
    {
     "s": "The phone's ringing. I answer it.",
     "bad": 4,
     "fix": [
      "will answer",
      "'ll answer"
     ],
     "why": "Решение прямо сейчас — *I'll answer* (I will answer).",
     "wrong": [
      {
       "a": [
        "am answering",
        "'m answering"
       ],
       "why": "*I'm answering* — «отвечаю, в процессе». А человек только решает ответить: *I'll answer*."
      }
     ],
     "retry": {
      "s": "It's cold in here. I close the window.",
      "bad": 5,
      "fix": [
       "will close",
       "'ll close"
      ],
      "why": "Решение прямо сейчас — *I'll close* (I will close).",
      "wrong": [
       {
        "a": [
         "am closing",
         "'m closing"
        ],
        "why": "*I'm closing* — «закрываю, в процессе». А человек только решает закрыть: *I'll close*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь: есть ли will, нет ли после него to или -s, подходит ли will по смыслу.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I think it will snow tonight.",
       "ok": true,
       "why": "Всё верно: предположение с I think — *will snow*.",
       "brief": "I think + will + глагол."
      },
      {
       "s": "She wills help you.",
       "ok": false,
       "why": "*will* не меняется: She *will help* you.",
       "brief": "will не меняется: she will."
      },
      {
       "s": "The phone's ringing. I'll answer it.",
       "ok": true,
       "why": "Всё верно: решение прямо сейчас — *I'll answer*.",
       "brief": "Решение сейчас — I'll."
      },
      {
       "s": "In 2050, people will to travel in flying cars.",
       "ok": false,
       "why": "После will не нужно to: people *will travel*.",
       "brief": "Без to: will travel."
      },
      {
       "s": "Robots will probably do our homework.",
       "ok": true,
       "why": "Всё верно: *will probably* + глагол.",
       "brief": "will + probably + глагол."
      }
     ],
     "why": "will + глагол без to и без -s — для предсказаний и для решений прямо сейчас.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'm sure you'll like the film.",
        "ok": true,
        "why": "Всё верно: предположение с I'm sure — *'ll like*.",
        "brief": "I'm sure + will + глагол."
       },
       {
        "s": "Computers will gets smaller.",
        "ok": false,
        "why": "После will глагол без -s: computers *will get* smaller.",
        "brief": "Без -s: will get."
       },
       {
        "s": "This bag is nice. I'll buy it.",
        "ok": true,
        "why": "Всё верно: решение прямо в магазине — *I'll buy*.",
        "brief": "Решение сейчас — I'll."
       },
       {
        "s": "Perhaps he will to call later.",
        "ok": false,
        "why": "После will не нужно to: he *will call*.",
        "brief": "Без to: will call."
       },
       {
        "s": "I expect it will be warm tomorrow.",
        "ok": true,
        "why": "Всё верно: предположение с I expect — *will be*.",
        "brief": "I expect + will + глагол."
       }
      ],
      "why": "will + глагол без to и без -s — для предсказаний и для решений прямо сейчас."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "*will* + глагол без to. *probably* — после will, *I think / Perhaps* — в начале.",
   "items": [
    {
     "ru": "Думаю, однажды люди будут жить на Марсе.",
     "words": [
      "I",
      "think",
      "people",
      "will",
      "live",
      "on",
      "Mars",
      "one",
      "day."
     ],
     "extra": [
      "to"
     ],
     "answer": "I think people will live on Mars one day.",
     "alt": [
      "I think one day people will live on Mars."
     ],
     "why": "*I think* + will + глагол: people *will live*.",
     "extraWhy": {
      "to": "После *will* — глагол *без to*."
     },
     "wrong": [
      {
       "a": "I think people live will on Mars one day.",
       "why": "Сначала *will*, потом глагол: will live."
      }
     ],
     "other": "Начни с I think people, потом will live.",
     "retry": {
      "ru": "Уверен, тебе понравится этот фильм.",
      "words": [
       "I'm",
       "sure",
       "you",
       "will",
       "like",
       "this",
       "film."
      ],
      "extra": [
       "to"
      ],
      "answer": "I'm sure you will like this film.",
      "why": "*I'm sure* + will + глагол: you *will like*.",
      "extraWhy": {
       "to": "После *will* — глагол *без to*."
      },
      "wrong": [
       {
        "a": "I'm sure you like will this film.",
        "why": "Сначала *will*, потом глагол: will like."
       }
      ],
      "other": "Начни с I'm sure you, потом will like."
     }
    },
    {
     "ru": "Вероятно, компьютеры станут ещё быстрее.",
     "words": [
      "Computers",
      "will",
      "probably",
      "become",
      "even",
      "faster."
     ],
     "extra": [
      "to"
     ],
     "answer": "Computers will probably become even faster.",
     "alt": [
      "Computers probably will become even faster."
     ],
     "why": "*probably* обычно ставим после will: will *probably* become.",
     "extraWhy": {
      "to": "После *will* — глагол *без to*."
     },
     "wrong": [
      {
       "a": "Computers will become probably even faster.",
       "why": "*probably* ставим перед глаголом, сразу после will: will probably become."
      }
     ],
     "other": "Начни с Computers will probably…",
     "retry": {
      "ru": "Возможно, завтра будет солнечно.",
      "words": [
       "Perhaps",
       "it",
       "will",
       "be",
       "sunny",
       "tomorrow."
      ],
      "extra": [
       "is"
      ],
      "answer": "Perhaps it will be sunny tomorrow.",
      "why": "*Perhaps* — в начале, дальше will + be.",
      "extraWhy": {
       "is": "После will — простая форма *be*, а не is."
      },
      "wrong": [
       {
        "a": "Perhaps it be will sunny tomorrow.",
        "why": "Сначала *will*, потом глагол: will be."
       }
      ],
      "other": "Начни с Perhaps it will…",
      "alt": [
       "Perhaps tomorrow it will be sunny."
      ]
     }
    }
   ]
  }
 ]
};
