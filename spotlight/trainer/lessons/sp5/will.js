/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-will",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "Future Simple (will)",
 "title": "I'll, won't, Will you…?",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "*will* + глагол — так говорят о будущем: «сделаю», «будет». *will* одинаковое для всех: I, you, he, she, it, we, they.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:+} будет",
     "{b:will} ({b:'ll}) + глагол",
     "She{b:'ll} send you a postcard.\nОна пришлёт тебе открытку."
    ],
    [
     "{r:−} не будет",
     "{r:won't} (will not) + глагол",
     "It {r:won't} rain tomorrow.\nЗавтра не будет дождя."
    ],
    [
     "{p:?} вопрос",
     "{p:Will} you + глагол?",
     "{p:Will} you go to the beach?\nТы пойдёшь на пляж?"
    ],
    [
     "Краткий ответ",
     "Yes, … {g:will}.\nNo, … {r:won't}.",
     "— Will they come?\n— Yes, they {g:will}. / No, they {r:won't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Просьба с will",
    "head": [
     "Как сказать",
     "Пример"
    ],
    "rows": [
     [
      "{p:Will you} + глагол …, please?",
      "{p:Will you} open the door, please?\nОткрой, пожалуйста, дверь."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She will goes to Spain.",
    "good": "She will go to Spain.",
    "why": "После will глагол без *-s*, даже с she."
   },
   {
    "bad": "I don't will tell anyone.",
    "good": "I won't tell anyone.",
    "why": "Отрицание — *won't* (will not), без don't."
   },
   {
    "bad": "— Will you come? — Yes, I'll.",
    "good": "— Will you come? — Yes, I will.",
    "why": "В кратком ответе *will* не сокращаем."
   }
  ],
  "remember": "После {b:will} / {r:won't} — глагол в начальной форме: без *to* и без *-s*. В вопросе {p:Will} — на первом месте.",
  "note": "Краткие формы: *I'll, you'll, he'll, she'll, it'll, we'll, they'll*; *won't* = will not.",
  "examples": [
   {
    "en": "I'll send you a postcard from London.",
    "ru": "Я пришлю тебе открытку из Лондона."
   },
   {
    "en": "It won't be cold in Spain.",
    "ru": "В Испании не будет холодно."
   },
   {
    "en": "Will you go to the beach tomorrow? — Yes, I will.",
    "ru": "Ты завтра пойдёшь на пляж? — Да."
   },
   {
    "en": "Will you open the window, please?",
    "ru": "Открой, пожалуйста, окно."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Полная и краткая форма",
   "say": "Соедини полную форму с краткой.",
   "hint": "*will* сокращается до *'ll*, *will not* — до *won't*.",
   "items": [
    {
     "pairs": [
      {
       "l": "I will",
       "r": "I'll",
       "why": "*I will* = *I'll*."
      },
      {
       "l": "will not",
       "r": "won't",
       "why": "*will not* = *won't*."
      },
      {
       "l": "she will",
       "r": "she'll",
       "why": "*she will* = *she'll*."
      },
      {
       "l": "we will",
       "r": "we'll",
       "why": "*we will* = *we'll*."
      },
      {
       "l": "it will not",
       "r": "it won't",
       "why": "*it will not* = *it won't*."
      },
      {
       "l": "they will",
       "r": "they'll",
       "why": "*they will* = *they'll*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "you will",
        "r": "you'll",
        "why": "*you will* = *you'll*."
       },
       {
        "l": "he will",
        "r": "he'll",
        "why": "*he will* = *he'll*."
       },
       {
        "l": "I will not",
        "r": "I won't",
        "why": "*I will not* = *I won't*."
       },
       {
        "l": "it will",
        "r": "it'll",
        "why": "*it will* = *it'll*."
       },
       {
        "l": "we will not",
        "r": "we won't",
        "why": "*we will not* = *we won't*."
       },
       {
        "l": "they will not",
        "r": "they won't",
        "why": "*they will not* = *they won't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верную форму",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "После will — глагол без to и без -s. В кратком ответе повторяем will / won't, без сокращения.",
   "items": [
    {
     "q": "Kate ___ to Spain next summer.",
     "opts": [
      {
       "t": "will go",
       "ok": true,
       "why": "*will* + глагол в начальной форме: *will go* — «поедет»."
      },
      {
       "t": "wills go",
       "why": "*will* не меняется: без -s даже с he / she: *will go*."
      },
      {
       "t": "will goes",
       "why": "После will глагол без -s: *will go*."
      },
      {
       "t": "will to go",
       "why": "После will глагол без to: *will go*."
      }
     ],
     "retry": {
      "q": "My dad ___ us to the airport.",
      "opts": [
       {
        "t": "will take",
        "ok": true,
        "why": "*will* + глагол в начальной форме: *will take* — «отвезёт»."
       },
       {
        "t": "wills take",
        "why": "*will* не меняется: без -s даже с he / she: *will take*."
       },
       {
        "t": "will takes",
        "why": "После will глагол без -s: *will take*."
       },
       {
        "t": "will to take",
        "why": "После will глагол без to: *will take*."
       }
      ]
     }
    },
    {
     "q": "— Will your parents come with us? — Yes, ___.",
     "opts": [
      {
       "t": "they will",
       "ok": true,
       "why": "Краткий ответ на вопрос с will: *Yes, they will.*"
      },
      {
       "t": "they'll",
       "why": "В кратком ответе will не сокращаем: *Yes, they will.*"
      },
      {
       "t": "they do",
       "why": "Вопрос с will — и ответ с will: *Yes, they will.*"
      },
      {
       "t": "they come",
       "why": "В кратком ответе повторяем will, а не глагол: *Yes, they will.*"
      }
     ],
     "retry": {
      "q": "— Will Tom come to the party? — No, ___.",
      "opts": [
       {
        "t": "he won't",
        "ok": true,
        "why": "Краткий отрицательный ответ на вопрос с will: *No, he won't.*"
       },
       {
        "t": "he doesn't",
        "why": "Вопрос с will — и ответ с won't: *No, he won't.*"
       },
       {
        "t": "he isn't",
        "why": "Вопрос с will — и ответ с won't: *No, he won't.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Завтра на пляж!",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "О будущем — *will*, «не будет» — *won't*. Краткий ответ — *Yes, I will*. Просьба — *Will you…, please?*",
   "items": [
    {
     "names": [
      "Ann",
      "Mike"
     ],
     "scene": "Анна звонит Майку и зовёт его завтра на пляж.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Mike! ___ you come to the beach with us tomorrow?",
       "opts": [
        {
         "t": "Will",
         "ok": true,
         "why": "Вопрос о будущем: *Will you come…?*"
        },
        {
         "t": "Do",
         "why": "Речь о будущем, поэтому вопрос с *Will*: *Will you come…?*"
        },
        {
         "t": "Are",
         "why": "*Are you come* — так не говорят. О будущем: *Will you come…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___! What time?",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Краткий ответ: *Yes, I will.*"
        },
        {
         "t": "'ll",
         "why": "В кратком ответе will не сокращаем: *Yes, I will.*"
        },
        {
         "t": "do",
         "why": "Спросили с will — отвечаем с will: *Yes, I will.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "At ten. My mum ___ drive us there.",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "О будущем: *will drive*."
        },
        {
         "t": "wills",
         "why": "*will* не меняется: без -s даже с he / she: *will drive*."
        },
        {
         "t": "will to",
         "why": "После will глагол без to: *will drive*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! I ___ forget my swimsuit this time!",
       "opts": [
        {
         "t": "won't",
         "ok": true,
         "why": "«Не забуду» — *won't forget*."
        },
        {
         "t": "don't will",
         "why": "Отрицание с will — одно слово *won't*: *won't forget*."
        },
        {
         "t": "willn't",
         "why": "Такого слова нет. will not = *won't*: *won't forget*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! And ___ you bring your ball, please?",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Просьба: *Will you bring…, please?*"
        },
        {
         "t": "do",
         "why": "*Do you bring…?* — «Ты обычно приносишь…?». Просьба: *Will you bring…, please?*"
        },
        {
         "t": "are",
         "why": "*Are you bring* — так не говорят. Просьба: *Will you bring…, please?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure! See you tomorrow!"
      }
     ],
     "why": "Вопрос: *Will you…?* Ответ: *Yes, I will.* Отрицание: *won't*. Просьба: *Will you…, please?*",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Кейт зовёт Сэма в субботу на пикник.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Sam! ___ you come to our picnic on Saturday?",
        "opts": [
         {
          "t": "Will",
          "ok": true,
          "why": "Вопрос о будущем: *Will you come…?*"
         },
         {
          "t": "Do",
          "why": "Речь о будущем, поэтому вопрос с *Will*: *Will you come…?*"
         },
         {
          "t": "Are",
          "why": "*Are you come* — так не говорят. О будущем: *Will you come…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___! Where is it?",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Краткий ответ: *Yes, I will.*"
         },
         {
          "t": "'ll",
          "why": "В кратком ответе will не сокращаем: *Yes, I will.*"
         },
         {
          "t": "do",
          "why": "Спросили с will — отвечаем с will: *Yes, I will.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "In the park. My dad ___ make sandwiches.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "О будущем: *will make*."
         },
         {
          "t": "wills",
          "why": "*will* не меняется: без -s даже с he / she: *will make*."
         },
         {
          "t": "will to",
          "why": "После will глагол без to: *will make*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! I ___ be late, I promise!",
        "opts": [
         {
          "t": "won't",
          "ok": true,
          "why": "«Не опоздаю» — *won't be*."
         },
         {
          "t": "don't will",
          "why": "Отрицание с will — одно слово *won't*: *won't be*."
         },
         {
          "t": "willn't",
          "why": "Такого слова нет. will not = *won't*: *won't be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK! And ___ you bring your guitar, please?",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Просьба: *Will you bring…, please?*"
         },
         {
          "t": "do",
          "why": "*Do you bring…?* — «Ты обычно приносишь…?». Просьба: *Will you bring…, please?*"
         },
         {
          "t": "are",
          "why": "*Are you bring* — так не говорят. Просьба: *Will you bring…, please?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course! See you on Saturday!"
       }
      ],
      "why": "Вопрос: *Will you…?* Ответ: *Yes, I will.* Отрицание: *won't*. Просьба: *Will you…, please?*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "will или won't?",
   "say": "Впиши will, won't или Will.",
   "hint": "Сначала пойми смысл: «будет / сделаю» — *will*, «не будет / не сделаю» — *won't*. Просьба — *Will you…?*",
   "items": [
    {
     "q": "Don't worry, I ___ tell anyone your secret.",
     "answers": [
      "won't",
      "will not"
     ],
     "why": "«Не расскажу» — *won't tell*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "По смыслу здесь «не расскажу» — нужно *won't*."
      },
      {
       "a": [
        "don't",
        "doesn't"
       ],
       "why": "Отрицание о будущем — *won't*, не don't."
      }
     ],
     "other": "По смыслу здесь «не …» в будущем. Впиши will или won't.",
     "retry": {
      "q": "Take a warm jacket. It ___ be hot in Scotland.",
      "answers": [
       "won't",
       "will not"
      ],
      "why": "«Не будет жарко» — *won't be*.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "По смыслу здесь «не будет» — нужно *won't*."
       },
       {
        "a": [
         "don't",
         "doesn't"
        ],
        "why": "Отрицание о будущем — *won't*, не don't."
       }
      ],
      "other": "По смыслу здесь «не …» в будущем. Впиши will или won't."
     }
    },
    {
     "q": "Take an umbrella. I think it ___ rain later.",
     "answers": [
      "will"
     ],
     "why": "«Пойдёт дождь» — *will rain*.",
     "wrong": [
      {
       "a": [
        "won't",
        "will not"
       ],
       "why": "По смыслу здесь «пойдёт дождь», без «не» — нужно *will*."
      }
     ],
     "other": "По смыслу здесь будущее без «не». Впиши will или won't.",
     "retry": {
      "q": "Bye, Grandma! I ___ send you a postcard from Paris.",
      "answers": [
       "will"
      ],
      "why": "«Пришлю открытку» — *will send*.",
      "wrong": [
       {
        "a": [
         "won't",
         "will not"
        ],
        "why": "По смыслу здесь «пришлю», без «не» — нужно *will*."
       }
      ],
      "other": "По смыслу здесь будущее без «не». Впиши will или won't."
     }
    },
    {
     "q": "— ___ you help me with my bags, please? — Of course!",
     "answers": [
      "Will"
     ],
     "why": "Просьба: *Will you help me…, please?*",
     "wrong": [
      {
       "a": [
        "Can",
        "Could"
       ],
       "why": "Так тоже можно попросить, но в этом задании нужно *will*: *Will you…, please?*"
      },
      {
       "a": [
        "Do",
        "Are"
       ],
       "why": "Просьба с will: *Will you…, please?*"
      }
     ],
     "other": "Это просьба. Какое слово из этого урока ставим в начало?",
     "retry": {
      "q": "— ___ you close the window, please? — Sure.",
      "answers": [
       "Will"
      ],
      "why": "Просьба: *Will you close…, please?*",
      "wrong": [
       {
        "a": [
         "Can",
         "Could"
        ],
        "why": "Так тоже можно попросить, но в этом задании нужно *will*: *Will you…, please?*"
       },
       {
        "a": [
         "Do",
         "Are"
        ],
        "why": "Просьба с will: *Will you…, please?*"
       }
      ],
      "other": "Это просьба. Какое слово из этого урока ставим в начало?"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "say": "Перепиши предложение целиком.",
   "hint": "Отрицание — *won't* + глагол. Вопрос — *Will* в начало: Will + кто + глагол?",
   "items": [
    {
     "src": "We will stay in a hotel.",
     "task": "Сделай отрицание с won't.",
     "answers": [
      "We won't stay in a hotel.",
      "We will not stay in a hotel."
     ],
     "why": "Отрицание: *won't* + глагол: *We won't stay in a hotel.*",
     "wrong": [
      {
       "a": [
        "We don't will stay in a hotel.",
        "We doesn't will stay in a hotel."
       ],
       "why": "don't с will не нужен: *We won't stay in a hotel.*"
      },
      {
       "a": [
        "We willn't stay in a hotel."
       ],
       "why": "Такого слова нет. will not = *won't*: *We won't stay in a hotel.*"
      },
      {
       "a": [
        "We won't to stay in a hotel."
       ],
       "why": "После won't глагол без to: *We won't stay in a hotel.*"
      }
     ],
     "other": "Замени will на won't, остальное не меняй.",
     "retry": {
      "src": "They will visit Paris.",
      "task": "Сделай отрицание с won't.",
      "answers": [
       "They won't visit Paris.",
       "They will not visit Paris."
      ],
      "why": "Отрицание: *won't* + глагол: *They won't visit Paris.*",
      "wrong": [
       {
        "a": [
         "They don't will visit Paris.",
         "They doesn't will visit Paris."
        ],
        "why": "don't с will не нужен: *They won't visit Paris.*"
       },
       {
        "a": [
         "They willn't visit Paris."
        ],
        "why": "Такого слова нет. will not = *won't*: *They won't visit Paris.*"
       },
       {
        "a": [
         "They won't to visit Paris."
        ],
        "why": "После won't глагол без to: *They won't visit Paris.*"
       }
      ],
      "other": "Замени will на won't, остальное не меняй."
     }
    },
    {
     "src": "Your sister will come to the party.",
     "task": "Задай вопрос.",
     "answers": [
      "Will your sister come to the party?"
     ],
     "why": "Вопрос: *Will* в начале, потом кто, потом глагол: *Will your sister come to the party?*",
     "wrong": [
      {
       "a": [
        "Does your sister will come to the party?"
       ],
       "why": "do / does с will не нужен: *Will your sister come to the party?*"
      },
      {
       "a": [
        "Will your sister comes to the party?"
       ],
       "why": "После will глагол без -s: *Will your sister come to the party?*"
      },
      {
       "a": [
        "Your sister will come to the party?"
       ],
       "why": "В вопросе *Will* стоит первым: *Will your sister come to the party?*"
      }
     ],
     "other": "Поставь Will в начало, остальное не меняй.",
     "retry": {
      "src": "Tom will buy a new camera.",
      "task": "Задай вопрос.",
      "answers": [
       "Will Tom buy a new camera?"
      ],
      "why": "Вопрос: *Will* в начале, потом кто, потом глагол: *Will Tom buy a new camera?*",
      "wrong": [
       {
        "a": [
         "Does Tom will buy a new camera?"
        ],
        "why": "do / does с will не нужен: *Will Tom buy a new camera?*"
       },
       {
        "a": [
         "Will Tom buys a new camera?"
        ],
        "why": "После will глагол без -s: *Will Tom buy a new camera?*"
       },
       {
        "a": [
         "Tom will buy a new camera?"
        ],
        "why": "В вопросе *Will* стоит первым: *Will Tom buy a new camera?*"
       }
      ],
      "other": "Поставь Will в начало, остальное не меняй."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что будет?",
   "hint": "Будущее действие — глагол после *will / 'll / won't*, а в вопросе — после *Will you*.",
   "items": [
    {
     "task": "Открытка бабушке. Нажми на все глаголы, которые говорят о будущем (после will, 'll, won't).",
     "text": "Dear Gran, we're in Scotland! Tomorrow we'll climb a big hill. Dad won't come with us. Will you call me on Sunday? I'll send you some photos!",
     "ok": [
      7,
      13,
      18,
      23
     ],
     "notes": {
      "2": "*we're* = we are — «мы сейчас в Шотландии», это настоящее."
     },
     "why": "Будущее: *'ll climb, won't come, Will you call, 'll send*.",
     "retry": {
      "task": "Сообщение другу. Нажми на все глаголы, которые говорят о будущем (после will, 'll, won't).",
      "text": "Hi, Sam! Tomorrow we'll go sailing. Mum won't swim because the water is cold. Will you meet us at the station on Friday? We'll bring you a present!",
      "ok": [
       4,
       8,
       16,
       24
      ],
      "notes": {
       "12": "*is* — «вода холодная» сейчас, это настоящее."
      },
      "why": "Будущее: *'ll go, won't swim, Will you meet, 'll bring*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "После will / won't — глагол без -s и без to. Отрицание — *won't*. Краткий ответ — *Yes, … will* без сокращения.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "She will travels to Italy.",
       "ok": false,
       "why": "После will глагол без -s: *She will travel to Italy.*",
       "brief": "без -s: will travel."
      },
      {
       "s": "We'll send you a postcard.",
       "ok": true,
       "why": "Всё верно: *'ll* + глагол.",
       "brief": "'ll + глагол — верно."
      },
      {
       "s": "I don't will go to the party.",
       "ok": false,
       "why": "Отрицание с will — *won't*: *I won't go to the party.*",
       "brief": "won't, без don't."
      },
      {
       "s": "— Will you help me? — Yes, I will.",
       "ok": true,
       "why": "Всё верно: краткий ответ *Yes, I will.*",
       "brief": "Yes, I will — верно."
      },
      {
       "s": "— Will it be hot? — Yes, it'll.",
       "ok": false,
       "why": "В кратком ответе will не сокращаем: *Yes, it will.*",
       "brief": "Yes, it will — без сокращения."
      },
      {
       "s": "They won't be late.",
       "ok": true,
       "why": "Всё верно: *won't* + глагол.",
       "brief": "won't + глагол — верно."
      }
     ],
     "why": "will / won't + глагол без to и -s; краткий ответ — Yes, … will / No, … won't.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My brother will buys a kite.",
        "ok": false,
        "why": "После will глагол без -s: *My brother will buy a kite.*",
        "brief": "без -s: will buy."
       },
       {
        "s": "I'll call you tomorrow.",
        "ok": true,
        "why": "Всё верно: *'ll* + глагол.",
        "brief": "'ll + глагол — верно."
       },
       {
        "s": "We don't will stay at home.",
        "ok": false,
        "why": "Отрицание с will — *won't*: *We won't stay at home.*",
        "brief": "won't, без don't."
       },
       {
        "s": "— Will they come? — No, they won't.",
        "ok": true,
        "why": "Всё верно: краткий ответ *No, they won't.*",
        "brief": "No, they won't — верно."
       },
       {
        "s": "— Will you be at home? — Yes, I'll.",
        "ok": false,
        "why": "В кратком ответе will не сокращаем: *Yes, I will.*",
        "brief": "Yes, I will — без сокращения."
       },
       {
        "s": "It won't rain on Sunday.",
        "ok": true,
        "why": "Всё верно: *won't* + глагол.",
        "brief": "won't + глагол — верно."
       }
      ],
      "why": "will / won't + глагол без to и -s; краткий ответ — Yes, … will / No, … won't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Вопрос и просьба: *Will* на первом месте. Отрицание: кто + *won't* + глагол. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Ты поможешь мне, пожалуйста?",
     "words": [
      "will",
      "you",
      "help",
      "me",
      "please"
     ],
     "extra": [
      "do"
     ],
     "answer": "Will you help me, please?",
     "why": "Просьба: *Will you + глагол…, please?*",
     "wrong": [
      {
       "a": "you will help me please",
       "why": "Получилось утверждение «ты мне поможешь». В просьбе *Will* идёт первым."
      }
     ],
     "extraWhy": {
      "do": "do с will не нужен: *Will you help me…?*"
     },
     "retry": {
      "ru": "Ты откроешь дверь, пожалуйста?",
      "words": [
       "will",
       "you",
       "open",
       "the",
       "door",
       "please"
      ],
      "extra": [
       "are"
      ],
      "answer": "Will you open the door, please?",
      "why": "Просьба: *Will you + глагол…, please?*",
      "wrong": [
       {
        "a": "you will open the door please",
        "why": "Получилось утверждение «ты откроешь дверь». В просьбе *Will* идёт первым."
       }
      ],
      "extraWhy": {
       "are": "are с will не нужен: *Will you open…?*"
      }
     }
    },
    {
     "ru": "Завтра мы не пойдём на пляж.",
     "words": [
      "we",
      "won't",
      "go",
      "to",
      "the",
      "beach",
      "tomorrow"
     ],
     "extra": [
      "don't"
     ],
     "answer": "We won't go to the beach tomorrow.",
     "alt": [
      "Tomorrow we won't go to the beach."
     ],
     "why": "Отрицание: *won't* + глагол.",
     "wrong": [
      {
       "a": "won't we go to the beach tomorrow",
       "why": "Получился вопрос. Нужно утверждение: *We won't go…*"
      }
     ],
     "extraWhy": {
      "don't": "О будущем «не пойдём» — *won't*, don't не нужен."
     },
     "retry": {
      "ru": "Мой папа не поедет с нами.",
      "words": [
       "my",
       "dad",
       "won't",
       "come",
       "with",
       "us"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "My dad won't come with us.",
      "why": "Отрицание: *won't* + глагол.",
      "wrong": [
       {
        "a": "won't my dad come with us",
        "why": "Получился вопрос. Нужно утверждение: *My dad won't come…*"
       }
      ],
      "extraWhy": {
       "doesn't": "О будущем «не поедет» — *won't*, doesn't не нужен."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "После will — глагол без -s. На вопрос с will отвечаем с *will / won't*.",
   "items": [
    {
     "s": "My brother will buys a new bike.",
     "bad": 3,
     "fix": [
      "buy"
     ],
     "opts": [
      "buy",
      "buying",
      "to buy"
     ],
     "why": "После will — глагол в начальной форме: *will buy*.",
     "wrong": [
      {
       "a": [
        "buying"
       ],
       "why": "После will не бывает -ing: *will buy*."
      },
      {
       "a": [
        "to buy"
       ],
       "why": "После will глагол без to: *will buy*."
      }
     ],
     "pick": {
      "2": "*will* — верно: это будущее. Ошибка в другом слове."
     },
     "retry": {
      "s": "Lucy will sends you a message tonight.",
      "bad": 2,
      "fix": [
       "send"
      ],
      "opts": [
       "send",
       "sending",
       "to send"
      ],
      "why": "После will — глагол в начальной форме: *will send*.",
      "wrong": [
       {
        "a": [
         "sending"
        ],
        "why": "После will не бывает -ing: *will send*."
       },
       {
        "a": [
         "to send"
        ],
        "why": "После will глагол без to: *will send*."
       }
      ],
      "pick": {
       "1": "*will* — верно: это будущее. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "— Will you come to my party? — Yes, I do.",
     "bad": 10,
     "fix": [
      "will"
     ],
     "opts": [
      "will",
      "am",
      "does"
     ],
     "why": "Спросили с will — отвечаем с will: *Yes, I will.*",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "Вопрос с will — ответ с will: *Yes, I will.*"
      },
      {
       "a": [
        "does"
       ],
       "why": "Вопрос с will — ответ с will: *Yes, I will.*"
      }
     ],
     "pick": {
      "1": "*Will* в вопросе — верно. Ошибка в ответе."
     },
     "retry": {
      "s": "— Will your parents be at home? — No, they don't.",
      "bad": 10,
      "fix": [
       "won't"
      ],
      "opts": [
       "won't",
       "isn't",
       "didn't"
      ],
      "why": "Спросили с will — отвечаем с won't: *No, they won't.*",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "Вопрос с will — ответ с won't: *No, they won't.*"
       },
       {
        "a": [
         "didn't"
        ],
        "why": "Это о прошлом. Вопрос с will — ответ с won't: *No, they won't.*"
       }
      ],
      "pick": {
       "1": "*Will* в вопросе — верно. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Просьба — *Will you* + глагол…, *please?*: человека просят что-то сделать. Обычный вопрос о будущем — не просьба.",
   "items": [
    {
     "q": "Три фразы — просьбы. Какая лишняя?",
     "cards": [
      {
       "t": "Will you open the window, please?",
       "why": "Просим открыть окно — просьба. Подходит."
      },
      {
       "t": "Will you help me, please?",
       "why": "Просим помочь — просьба. Подходит."
      },
      {
       "t": "Will you pass me the salt, please?",
       "why": "Просим передать соль — просьба. Подходит."
      },
      {
       "t": "Will you be at home tomorrow?",
       "ok": true,
       "why": "Это просто вопрос о будущем: «Ты будешь завтра дома?». Ни о чём не просим — лишнее."
      }
     ],
     "why": "Will you …, please? — просьба. Will you be at home? — вопрос о будущем.",
     "retry": {
      "q": "Три фразы — просьбы. Какая лишняя?",
      "cards": [
       {
        "t": "Will you close the door, please?",
        "why": "Просим закрыть дверь — просьба. Подходит."
       },
       {
        "t": "Will you carry my bag, please?",
        "why": "Просим понести сумку — просьба. Подходит."
       },
       {
        "t": "Will you call me later, please?",
        "why": "Просим позвонить — просьба. Подходит."
       },
       {
        "t": "Will it rain tomorrow?",
        "ok": true,
        "why": "Это вопрос о погоде: «Завтра будет дождь?». Ни о чём не просим — лишнее."
       }
      ],
      "why": "Will you …, please? — просьба. Will it rain? — вопрос о будущем."
     }
    }
   ]
  }
 ]
};
