/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-will-predictions",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Future Simple (will)",
 "title": "will: I think it will rain. OK, I'll take it!",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "{b:will} + глагол — когда мы *думаем*, что будет (прогноз, догадка), и когда *решаем прямо сейчас*, в момент разговора.",
  "table": {
   "title": "Думаю, что будет",
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "*Думаю*",
     "I {p:think}\nI {p:believe}\nI {p:expect}",
     "I {p:think} our team {b:will} win.\nДумаю, наша команда победит."
    ],
    [
     "*Надеюсь, представляю*",
     "I {p:hope}\nI {p:imagine}",
     "I {p:hope} you{b:'ll} like it.\nНадеюсь, тебе понравится."
    ],
    [
     "*Уверен / боюсь*",
     "I'm {p:sure}\nI'm {p:afraid}",
     "I'm {p:afraid} it{b:'ll} rain.\nБоюсь, пойдёт дождь."
    ],
    [
     "*Может быть*",
     "{p:probably} — после will\n{p:maybe}, {p:perhaps} — в начале",
     "She{b:'ll} {p:probably} be late.\nОна, наверное, опоздает.\n{p:Maybe} he{b:'ll} call.\nМожет, он позвонит."
    ]
   ]
  },
  "tables": [
   {
    "title": "Решаю прямо сейчас — I'll",
    "head": [
     "Ситуация",
     "Решение"
    ],
    "rows": [
     [
      "— Tea or juice?\n— Чай или сок?",
      "— I{b:'ll} have juice, please.\n— Мне сок, пожалуйста."
     ],
     [
      "The phone's ringing!\nТелефон звонит!",
      "I{b:'ll} answer it.\nЯ отвечу."
     ],
     [
      "It's cold in here.\nЗдесь холодно.",
      "I{b:'ll} close the window.\nЗакрою окно."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I think it rains tomorrow.",
    "good": "I think it will rain tomorrow.",
    "why": "Мнение о будущем — will + глагол."
   },
   {
    "bad": "The phone's ringing! — I answer it.",
    "good": "The phone's ringing! — I'll answer it.",
    "why": "Решил прямо сейчас — I'll."
   },
   {
    "bad": "I'm sure you will to like it.",
    "good": "I'm sure you will like it.",
    "why": "После will — без to."
   }
  ],
  "remember": "Решение «прямо сейчас» — всегда {b:I'll}: I'm thirsty. I{b:'ll} get some water.",
  "note": "{p:maybe} и {p:perhaps} — одно и то же: «может быть». {p:probably} — «наверное, скорее всего».",
  "examples": [
   {
    "en": "I think it will be sunny tomorrow.",
    "ru": "Думаю, завтра будет солнечно."
   },
   {
    "en": "I'm sure you'll love the new girl in our class — she's really friendly.",
    "ru": "Уверена, тебе понравится новенькая — она очень дружелюбная."
   },
   {
    "en": "Maybe we'll go on a school trip to London.",
    "ru": "Может быть, мы поедем на школьную экскурсию в Лондон."
   },
   {
    "en": "This T-shirt looks nice. I'll take it!",
    "ru": "Эта футболка классная. Беру!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Прогноз или решение прямо сейчас?",
   "hint": "Есть I think, I'm sure, maybe, probably — это прогноз. Сначала ситуация, а потом сразу I'll… — решение в момент разговора.",
   "items": [
    {
     "cols": [
      "Прогноз (думаю, что будет)",
      "Решение прямо сейчас"
     ],
     "why": "Прогноз — мнение, догадка о будущем: I think, I'm sure, I hope, maybe, probably. Решение прямо сейчас — что-то случилось или спросили, и ты сразу решаешь: I'll…",
     "cards": [
      {
       "t": "I think Mia will win the race.",
       "c": 0,
       "why": "I think — мнение о будущем: прогноз."
      },
      {
       "t": "I'm sure you'll pass the test.",
       "c": 0,
       "why": "I'm sure — уверенность в будущем: прогноз."
      },
      {
       "t": "Maybe it'll snow tomorrow.",
       "c": 0,
       "why": "Maybe — догадка о будущем: прогноз."
      },
      {
       "t": "The phone's ringing. I'll get it!",
       "c": 1,
       "why": "Телефон зазвонил — сразу решил: «Я возьму!»"
      },
      {
       "t": "I'm hungry. I'll make a sandwich.",
       "c": 1,
       "why": "Проголодался — решил прямо сейчас."
      },
      {
       "t": "The blue one or the red one? I'll take the blue one.",
       "c": 1,
       "why": "Выбирает и решает в момент разговора."
      }
     ],
     "retry": {
      "cols": [
       "Прогноз (думаю, что будет)",
       "Решение прямо сейчас"
      ],
      "why": "Прогноз — мнение, догадка о будущем: I think, I'm sure, I hope, maybe, probably. Решение прямо сейчас — что-то случилось или спросили, и ты сразу решаешь: I'll…",
      "cards": [
       {
        "t": "I hope you'll enjoy the party.",
        "c": 0,
        "why": "I hope — надежда на будущее: прогноз."
       },
       {
        "t": "Our team will probably lose.",
        "c": 0,
        "why": "probably — догадка о будущем: прогноз."
       },
       {
        "t": "I expect it'll be cold in the mountains.",
        "c": 0,
        "why": "I expect — ожидание: прогноз."
       },
       {
        "t": "It's dark in here. I'll turn on the light.",
        "c": 1,
        "why": "Темно — сразу решил включить свет."
       },
       {
        "t": "I'm tired. I'll go to bed.",
        "c": 1,
        "why": "Устал — решил прямо сейчас."
       },
       {
        "t": "Pizza or pasta? I'll have pizza, please.",
        "c": 1,
        "why": "Выбирает и решает в момент разговора."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Мнение о будущем и решение прямо сейчас — will + глагол без -s и без to. probably — после will, maybe — в начале.",
   "items": [
    {
     "q": "I think our team ___ the match on Saturday.",
     "opts": [
      {
       "t": "will win",
       "ok": true,
       "why": "Мнение о будущем (I think) — will + глагол: *will win*."
      },
      {
       "t": "wins",
       "why": "*wins* — так говорят о том, что бывает обычно. Мнение о будущем — *will win*."
      },
      {
       "t": "will wins",
       "why": "После will — глагол без -s: *will win*."
      }
     ],
     "retry": {
      "q": "I'm sure you ___ the new film.",
      "opts": [
       {
        "t": "will love",
        "ok": true,
        "why": "Уверенность о будущем (I'm sure) — will + глагол: *will love*."
       },
       {
        "t": "love",
        "why": "Ты ещё не смотрел фильм — это прогноз: *will love*."
       },
       {
        "t": "will to love",
        "why": "После will — глагол без to: *will love*."
       }
      ]
     }
    },
    {
     "q": "— Would you like tea or coffee? — ___ tea, please.",
     "opts": [
      {
       "t": "I'll have",
       "ok": true,
       "why": "Решаешь прямо сейчас — *I'll have*."
      },
      {
       "t": "I have",
       "why": "*I have tea* — «я пью чай (обычно)». Решение в момент разговора — *I'll have*."
      },
      {
       "t": "I had",
       "why": "*had* — прошлое. Решаешь сейчас — *I'll have*."
      }
     ],
     "retry": {
      "q": "This bag is too heavy for you. ___ it.",
      "opts": [
       {
        "t": "I'll carry",
        "ok": true,
        "why": "Решаешь прямо сейчас помочь — *I'll carry*."
       },
       {
        "t": "I carry",
        "why": "*I carry* — так говорят о том, что бывает обычно. Решение прямо сейчас — *I'll carry*."
       },
       {
        "t": "I carried",
        "why": "*carried* — прошлое. Решаешь сейчас — *I'll carry*."
       }
      ]
     }
    },
    {
     "q": "I'm not sure about the weather, but it will ___ rain later.",
     "opts": [
      {
       "t": "probably",
       "ok": true,
       "why": "*probably* ставим после will: It will probably rain."
      },
      {
       "t": "maybe",
       "why": "*maybe* ставим в начало: Maybe it will rain. После will — *probably*."
      }
     ],
     "retry": {
      "q": "Kate is never on time. She will ___ be late again.",
      "opts": [
       {
        "t": "probably",
        "ok": true,
        "why": "*probably* ставим после will: She will probably be late."
       },
       {
        "t": "maybe",
        "why": "*maybe* ставим в начало: Maybe she will be late. После will — *probably*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине подарков",
   "hint": "Продавец предполагает, что будет — will. Люси решает прямо в магазине — I'll.",
   "items": [
    {
     "names": [
      "Lucy",
      "Assistant"
     ],
     "scene": "Люси выбирает подарок для подруги.",
     "lines": [
      {
       "who": 1,
       "t": "Hello! Can I help you?"
      },
      {
       "who": 0,
       "t": "Yes, please. I'm looking for a present for my friend. It's her birthday tomorrow."
      },
      {
       "who": 1,
       "t": "What about this bracelet? I'm sure ___ it.",
       "opts": [
        {
         "t": "she'll love",
         "ok": true,
         "why": "Продавец уверен, что будет: I'm sure + *she'll love*."
        },
        {
         "t": "she loves",
         "why": "Подруга ещё не видела браслет — это прогноз: *she'll love*."
        },
        {
         "t": "she'll loves",
         "why": "После will — глагол без -s: *she'll love*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hmm, it's really pretty… OK, ___ it!",
       "opts": [
        {
         "t": "I'll take",
         "ok": true,
         "why": "Люси решила прямо сейчас — *I'll take it*."
        },
        {
         "t": "I take",
         "why": "*I take* — так говорят о том, что бывает обычно. Решение в момент разговора — *I'll take it*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great choice! ___ it in pretty paper for you.",
       "opts": [
        {
         "t": "I'll wrap",
         "ok": true,
         "why": "Продавец решает прямо сейчас помочь — *I'll wrap*."
        },
        {
         "t": "I'll to wrap",
         "why": "После will — глагол без to: *I'll wrap*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you! I think she ___ really happy.",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "I think — мнение о будущем: *will be*."
        },
        {
         "t": "will is",
         "why": "После will — всегда *be*: will be."
        },
        {
         "t": "is",
         "why": "День рождения завтра — это прогноз: *will be*."
        }
       ]
      }
     ],
     "why": "Прогноз (I'm sure, I think) — will + глагол. Решение прямо сейчас — I'll.",
     "retry": {
      "names": [
       "Jack",
       "Mum"
      ],
      "scene": "Джек и мама собираются в поход.",
      "lines": [
       {
        "who": 1,
        "t": "I'm not sure about the weather. I think it ___ later.",
        "opts": [
         {
          "t": "will rain",
          "ok": true,
          "why": "I think — мнение о будущем: *will rain*."
         },
         {
          "t": "rains",
          "why": "Дождя ещё нет — это прогноз: *will rain*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Then ___ my raincoat.",
        "opts": [
         {
          "t": "I'll take",
          "ok": true,
          "why": "Джек решил прямо сейчас — *I'll take*."
         },
         {
          "t": "I take",
          "why": "*I take* — так говорят о том, что бывает обычно. Решение в момент разговора — *I'll take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. And it'll ___ be cold in the evening.",
        "opts": [
         {
          "t": "probably",
          "ok": true,
          "why": "*probably* ставим после will: it'll probably be cold."
         },
         {
          "t": "maybe",
          "why": "*maybe* ставим в начало: Maybe it'll be cold. После will — *probably*."
         }
        ]
       },
       {
        "who": 0,
        "t": "You're right. ___ my warm jacket too.",
        "opts": [
         {
          "t": "I'll pack",
          "ok": true,
          "why": "Джек решает прямо сейчас — *I'll pack*."
         },
         {
          "t": "I packed",
          "why": "*packed* — прошлое. Решаешь сейчас — *I'll pack*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm sure ___ a great time anyway!",
        "opts": [
         {
          "t": "we'll have",
          "ok": true,
          "why": "I'm sure — уверенность о будущем: *we'll have*."
         },
         {
          "t": "we have",
          "why": "Поход ещё впереди — это прогноз: *we'll have*."
         }
        ]
       }
      ],
      "why": "Прогноз (I think, I'm sure, probably) — will + глагол. Решение прямо сейчас — I'll."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши will + глагол",
   "say": "Впиши will (или 'll) и глагол из скобок.",
   "hint": "will + глагол без to и без -s. probably — сразу после will.",
   "items": [
    {
     "q": "I'm afraid it ___ (be) very cold tomorrow.",
     "answers": [
      "will be",
      "'ll be"
     ],
     "why": "I'm afraid — прогноз о завтрашнем дне: *will be*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Это прогноз на завтра — *will be*."
      },
      {
       "a": [
        "will is"
       ],
       "why": "После will — всегда *be*."
      }
     ],
     "other": "Нужно will + be.",
     "retry": {
      "q": "I expect our teacher ___ (give) us a lot of homework.",
      "answers": [
       "will give"
      ],
      "why": "I expect — ожидание, прогноз: *will give*.",
      "wrong": [
       {
        "a": [
         "gives"
        ],
        "why": "Это прогноз — *will give*."
       },
       {
        "a": [
         "will gives"
        ],
        "why": "После will — глагол без -s: *will give*."
       }
      ],
      "other": "Нужно will + give."
     }
    },
    {
     "q": "I'm thirsty. I ___ (get) a glass of water.",
     "answers": [
      "'ll get",
      "will get"
     ],
     "why": "Решение прямо сейчас — *I'll get*.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "Решаешь в момент разговора — нужно will: *I'll get*."
      },
      {
       "a": [
        "got"
       ],
       "why": "*got* — прошлое. Решаешь сейчас — *I'll get*."
      }
     ],
     "other": "Нужно 'll (will) + get.",
     "retry": {
      "q": "It's cold in here. I ___ (close) the window.",
      "answers": [
       "'ll close",
       "will close"
      ],
      "why": "Решение прямо сейчас — *I'll close*.",
      "wrong": [
       {
        "a": [
         "close"
        ],
        "why": "Решаешь в момент разговора — нужно will: *I'll close*."
       },
       {
        "a": [
         "closed"
        ],
        "why": "*closed* — прошлое. Решаешь сейчас — *I'll close*."
       }
      ],
      "other": "Нужно 'll (will) + close."
     }
    },
    {
     "q": "Emma has got a cold. She ___ (probably / stay) at home tomorrow.",
     "answers": [
      "will probably stay",
      "'ll probably stay",
      "probably will stay"
     ],
     "why": "*probably* обычно ставим сразу после will: will probably stay.",
     "wrong": [
      {
       "a": [
        "will stay probably"
       ],
       "why": "*probably* ставим сразу после will: will probably stay."
      },
      {
       "a": [
        "probably stays",
        "stays probably"
       ],
       "why": "Это догадка о завтра — нужно will: will probably stay."
      }
     ],
     "other": "Нужно will + probably + stay.",
     "retry": {
      "q": "The film is very long. We ___ (probably / be) late for dinner.",
      "answers": [
       "will probably be",
       "'ll probably be",
       "probably will be"
      ],
      "why": "*probably* обычно ставим сразу после will: will probably be.",
      "wrong": [
       {
        "a": [
         "will be probably"
        ],
        "why": "*probably* ставим сразу после will: will probably be."
       },
       {
        "a": [
         "are probably",
         "probably are"
        ],
        "why": "Это догадка о будущем — нужно will: will probably be."
       }
      ],
      "other": "Нужно will + probably + be."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Мнение или догадка",
   "hint": "Ищи слова, которые показывают, что говорящий не знает точно, а думает, надеется, уверен: think, hope, sure, probably, maybe…",
   "items": [
    {
     "task": "Нажми на слова, которые показывают, что это только *мнение* или *догадка* о будущем.",
     "text": "I think this school year will be great. I'm sure Mr Davis will be our form teacher again. My best friend will probably sit next to me. Maybe we'll go on a school trip to London!",
     "ok": [
      1,
      9,
      22,
      27
     ],
     "notes": {
      "5": "*will* — это само будущее время. Отмечай слова-мнения рядом с ним: think, sure…",
      "17": "*again* — «снова», это не мнение.",
      "7": "*great* — «отличный», это не мнение о будущем, а то, каким будет год."
     },
     "why": "Мнение и догадку показывают: I think, I'm sure, probably, maybe. Само будущее — will + глагол.",
     "retry": {
      "task": "Нажми на слова, которые показывают, что это только *мнение* или *догадка* о будущем.",
      "text": "I hope the weather will be nice on Saturday. I expect lots of people will come to the fair. Perhaps my cousins will join us. I imagine it'll be a lot of fun!",
      "ok": [
       1,
       10,
       19,
       26
      ],
      "notes": {
       "4": "*will* — это само будущее время. Отмечай слова-мнения рядом с ним: hope, expect…",
       "6": "*nice* — «хорошая» (о погоде), это не мнение-слово.",
       "32": "*fun* — «веселье», это не мнение-слово."
      },
      "why": "Мнение и догадку показывают: I hope, I expect, perhaps, I imagine. Само будущее — will + глагол."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Мнение о будущем: I think / I'm sure + will + глагол. probably — сразу после will.",
   "items": [
    {
     "src": "Our team wins the match.",
     "task": "Это твоё мнение о будущем: начни с *I think* и используй will.",
     "answers": [
      "I think our team will win the match.",
      "I think that our team will win the match."
     ],
     "why": "Мнение о будущем: I think + will + глагол.",
     "wrong": [
      {
       "a": [
        "I think our team wins the match."
       ],
       "why": "Матч ещё впереди — нужно will: *will win*."
      },
      {
       "a": [
        "I think our team will wins the match."
       ],
       "why": "После will — глагол без -s: *will win*."
      }
     ],
     "other": "Начни с I think our team will …",
     "retry": {
      "src": "Kate likes the present. (Подарок она откроет завтра.)",
      "task": "Ты в этом уверен: начни с *I'm sure* и используй will.",
      "answers": [
       "I'm sure Kate will like the present.",
       "I am sure Kate will like the present.",
       "I'm sure that Kate will like the present.",
       "I am sure that Kate will like the present."
      ],
      "why": "Уверенность о будущем: I'm sure + will + глагол.",
      "wrong": [
       {
        "a": [
         "I'm sure Kate likes the present."
        ],
        "why": "Подарок она откроет завтра — нужно will: *will like*."
       },
       {
        "a": [
         "I'm sure Kate will likes the present."
        ],
        "why": "После will — глагол без -s: *will like*."
       }
      ],
      "other": "Начни с I'm sure Kate will …"
     }
    },
    {
     "src": "Kate will be late.",
     "task": "Добавь слово *probably* (наверное).",
     "answers": [
      "Kate will probably be late.",
      "Kate'll probably be late.",
      "Kate probably will be late."
     ],
     "why": "*probably* обычно ставим сразу после will: will probably be.",
     "wrong": [
      {
       "a": [
        "Kate will be probably late.",
        "Kate will be late probably."
       ],
       "why": "*probably* ставим сразу после will: Kate will *probably* be late."
      }
     ],
     "other": "Поставь probably сразу после will.",
     "retry": {
      "src": "We will need umbrellas.",
      "task": "Добавь слово *probably* (наверное).",
      "answers": [
       "We will probably need umbrellas.",
       "We'll probably need umbrellas.",
       "We probably will need umbrellas."
      ],
      "why": "*probably* обычно ставим сразу после will: will probably need.",
      "wrong": [
       {
        "a": [
         "We will need probably umbrellas.",
         "We will need umbrellas probably."
        ],
        "why": "*probably* ставим сразу после will: We will *probably* need umbrellas."
       }
      ],
      "other": "Поставь probably сразу после will."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Прогноз — I think, I'm sure, maybe, probably. Решение прямо сейчас — сначала ситуация, потом I'll…",
   "items": [
    {
     "q": "Четыре предложения — прогноз (думаю, что будет), одно — решение прямо сейчас. Найди лишнее.",
     "cards": [
      {
       "t": "I think it'll be sunny tomorrow.",
       "why": "I think — мнение о будущем: прогноз."
      },
      {
       "t": "I'm sure you'll pass the exam.",
       "why": "I'm sure — уверенность: прогноз."
      },
      {
       "t": "Perhaps they'll come later.",
       "why": "Perhaps — догадка: прогноз."
      },
      {
       "t": "It's hot in here. I'll open the window.",
       "ok": true,
       "why": "Это решение прямо сейчас: жарко — открою окно. Остальные — прогноз."
      },
      {
       "t": "Our team will probably win.",
       "why": "probably — догадка: прогноз."
      }
     ],
     "why": "Прогноз: I think, I'm sure, perhaps, probably + will. Решение прямо сейчас — I'll в ответ на ситуацию.",
     "retry": {
      "q": "Четыре предложения — прогноз (думаю, что будет), одно — решение прямо сейчас. Найди лишнее.",
      "cards": [
       {
        "t": "I expect it'll be crowded.",
        "why": "I expect — ожидание: прогноз."
       },
       {
        "t": "I hope you'll like my cake.",
        "why": "I hope — надежда: прогноз."
       },
       {
        "t": "Maybe Tom will call tonight.",
        "why": "Maybe — догадка: прогноз."
       },
       {
        "t": "Oh, the doorbell! I'll get it.",
        "ok": true,
        "why": "Это решение прямо сейчас: позвонили — открою. Остальные — прогноз."
       },
       {
        "t": "She'll probably be late.",
        "why": "probably — догадка: прогноз."
       }
      ],
      "why": "Прогноз: I expect, I hope, maybe, probably + will. Решение прямо сейчас — I'll в ответ на ситуацию."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "О будущем — will + глагол без -s. Мнение (I think, I'm sure) тоже с will.",
   "items": [
    {
     "s": "I hope you will enjoys the party.",
     "bad": 4,
     "fix": [
      "enjoy"
     ],
     "why": "После will — глагол без -s: will *enjoy*.",
     "wrong": [
      {
       "a": [
        "enjoying"
       ],
       "why": "После will — простой глагол: *enjoy*."
      }
     ],
     "pick": {
      "1": "*hope* — верно: «надеюсь». Ошибка в глаголе после will."
     },
     "retry": {
      "s": "I'm sure Ben will wins the race.",
      "bad": 4,
      "fix": [
       "win"
      ],
      "why": "После will — глагол без -s: will *win*.",
      "wrong": [
       {
        "a": [
         "winning"
        ],
        "why": "После will — простой глагол: *win*."
       }
      ],
      "pick": {
       "1": "*sure* — верно: I'm sure — «я уверен». Ошибка в глаголе после will."
      }
     }
    },
    {
     "s": "I think it rains tomorrow.",
     "bad": 3,
     "fix": [
      "will rain",
      "'ll rain"
     ],
     "why": "Мнение о будущем — will + глагол: it *will rain*.",
     "wrong": [
      {
       "a": [
        "rain"
       ],
       "why": "Нужно will: it *will rain*."
      },
      {
       "a": [
        "will rains"
       ],
       "why": "После will — без -s: *will rain*."
      }
     ],
     "pick": {
      "4": "*tomorrow* — верно: речь о завтра. Поэтому глагол нужен с will."
     },
     "retry": {
      "s": "Don't worry, I'm sure you pass the test tomorrow.",
      "bad": 5,
      "fix": [
       "will pass",
       "'ll pass"
      ],
      "why": "Уверенность о будущем — will + глагол: you *will pass*.",
      "wrong": [
       {
        "a": [
         "passed"
        ],
        "why": "Тест завтра — нужно will: *will pass*."
       },
       {
        "a": [
         "will passes"
        ],
        "why": "После will — без -s: *will pass*."
       }
      ],
      "pick": {
       "3": "*sure* — верно: I'm sure — «я уверен». Ошибка в глаголе: нужен will."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "hint": "I think, I'm sure, maybe, probably — мнение о будущем, а не точное знание. I'll в ответ на ситуацию — решение прямо сейчас.",
   "items": [
    {
     "q": "Прочитай предложение. Верно ли объяснение после стрелки?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "will + I think / I'm sure / maybe / probably — прогноз-мнение. I'll в ответ на ситуацию — решение прямо сейчас.",
     "rows": [
      {
       "s": "— Tea or juice? — I'll have juice, please. → Человек решил прямо сейчас.",
       "ok": true,
       "why": "Ему предложили — он сразу выбрал: I'll have.",
       "brief": "Решение прямо сейчас."
      },
      {
       "s": "I think it will snow tonight. → Говорящий точно знает, что пойдёт снег.",
       "ok": false,
       "why": "I think — только мнение, догадка: «думаю, пойдёт снег».",
       "brief": "Это только мнение."
      },
      {
       "s": "She will probably come. → Она, скорее всего, придёт.",
       "ok": true,
       "why": "probably — «наверное, скорее всего».",
       "brief": "probably — скорее всего."
      },
      {
       "s": "Maybe we'll go to the zoo. → Мы точно пойдём в зоопарк.",
       "ok": false,
       "why": "Maybe — «может быть»: это только догадка.",
       "brief": "Maybe — может быть."
      },
      {
       "s": "I'm afraid I'll be late. → Боюсь, я опоздаю.",
       "ok": true,
       "why": "I'm afraid + will — «боюсь, что…»: прогноз.",
       "brief": "Боюсь, опоздаю."
      }
     ],
     "retry": {
      "q": "Прочитай предложение. Верно ли объяснение после стрелки?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "will + I think / I'm sure / maybe / probably — прогноз-мнение. I'll в ответ на ситуацию — решение прямо сейчас.",
      "rows": [
       {
        "s": "This bag is heavy. — I'll help you. → Решение принято прямо сейчас.",
        "ok": true,
        "why": "Увидел тяжёлую сумку — сразу решил помочь: I'll help.",
        "brief": "Решение прямо сейчас."
       },
       {
        "s": "I'm sure Tom will win. → Говорящий сомневается, что Том победит.",
        "ok": false,
        "why": "I'm sure — «я уверен»: говорящий не сомневается.",
        "brief": "I'm sure — уверен."
       },
       {
        "s": "Perhaps it'll rain. → Может быть, пойдёт дождь.",
        "ok": true,
        "why": "Perhaps — «может быть»: догадка.",
        "brief": "Perhaps — может быть."
       },
       {
        "s": "We'll probably stay at home. → Мы точно не будем сидеть дома.",
        "ok": false,
        "why": "probably — «скорее всего»: скорее всего, останемся дома.",
        "brief": "Скорее всего, останемся."
       },
       {
        "s": "I expect the test will be hard. → Я ожидаю, что тест будет трудным.",
        "ok": true,
        "why": "I expect + will — «ожидаю, что…»: прогноз.",
        "brief": "Ожидаю — прогноз."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "will + глагол без -s. probably — сразу после will.",
   "items": [
    {
     "ru": "Наверное, завтра будет холодно.",
     "words": [
      "It",
      "will",
      "probably",
      "be",
      "cold",
      "tomorrow"
     ],
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "*is* — сейчас. Прогноз на завтра — *will be*."
     },
     "answer": "It will probably be cold tomorrow.",
     "alt": [
      "Tomorrow it will probably be cold.",
      "It probably will be cold tomorrow.",
      "Tomorrow it probably will be cold."
     ],
     "why": "Догадка о будущем: will + probably + be.",
     "wrong": [
      {
       "a": "It will be probably cold tomorrow",
       "why": "*probably* ставим сразу после will: will probably be."
      }
     ],
     "other": "Начни с It will probably …",
     "retry": {
      "ru": "Наверное, Бен опоздает.",
      "words": [
       "Ben",
       "will",
       "probably",
       "be",
       "late"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "*is* — сейчас. Догадка о будущем — *will be*."
      },
      "answer": "Ben will probably be late.",
      "alt": [
       "Ben probably will be late."
      ],
      "why": "Догадка о будущем: will + probably + be.",
      "wrong": [
       {
        "a": "Ben will be probably late",
        "why": "*probably* ставим сразу после will: will probably be."
       }
      ],
      "other": "Начни с Ben will probably …"
     }
    },
    {
     "ru": "Я думаю, тебе понравится этот фильм.",
     "words": [
      "I",
      "think",
      "you",
      "will",
      "like",
      "this",
      "film"
     ],
     "extra": [
      "likes"
     ],
     "extraWhy": {
      "likes": "После will — глагол без -s: *will like*."
     },
     "answer": "I think you will like this film.",
     "why": "Мнение о будущем: I think + you will like.",
     "wrong": [
      {
       "a": "I think will you like this film",
       "why": "Это не вопрос: сначала кто (you), потом will."
      }
     ],
     "other": "Начни с I think you will …",
     "retry": {
      "ru": "Я уверена, что мы выиграем.",
      "words": [
       "I'm",
       "sure",
       "we",
       "will",
       "win"
      ],
      "extra": [
       "wins"
      ],
      "extraWhy": {
       "wins": "После will — глагол без -s: *will win*."
      },
      "answer": "I'm sure we will win.",
      "why": "Уверенность о будущем: I'm sure + we will win.",
      "wrong": [
       {
        "a": "I'm sure will we win",
        "why": "Это не вопрос: сначала кто (we), потом will."
       }
      ],
      "other": "Начни с I'm sure we will …"
     }
    }
   ]
  }
 ]
};
