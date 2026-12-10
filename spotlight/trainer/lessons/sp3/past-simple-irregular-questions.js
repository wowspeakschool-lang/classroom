/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-past-simple-irregular-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "Past Simple",
 "title": "didn't go, Did he see?",
 "memo": {
  "rule": "Чтобы сказать «*не* было» или спросить «было?», берём слово {p:did}. После него глагол {b:обычный}, как в словаре: {b:go}, {b:see}, {b:have}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Было}",
     "I {p:went} to the zoo.\nЯ ходил в зоопарк."
    ],
    [
     "{r:Не было}",
     "I {r:didn't} {b:go} to the zoo.\nЯ не ходил в зоопарк."
    ],
    [
     "Вопрос",
     "{p:Did} you {b:go} to the zoo?\nТы ходил в зоопарк?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Было → не было → вопрос",
    "head": [
     "Было",
     "Не было",
     "Вопрос"
    ],
    "rows": [
     [
      "went",
      "didn't {b:go}",
      "Did … {b:go}?"
     ],
     [
      "came",
      "didn't {b:come}",
      "Did … {b:come}?"
     ],
     [
      "saw",
      "didn't {b:see}",
      "Did … {b:see}?"
     ],
     [
      "had",
      "didn't {b:have}",
      "Did … {b:have}?"
     ],
     [
      "got",
      "didn't {b:get}",
      "Did … {b:get}?"
     ],
     [
      "found",
      "didn't {b:find}",
      "Did … {b:find}?"
     ],
     [
      "made",
      "didn't {b:make}",
      "Did … {b:make}?"
     ],
     [
      "said",
      "didn't {b:say}",
      "Did … {b:say}?"
     ],
     [
      "told",
      "didn't {b:tell}",
      "Did … {b:tell}?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't went to the zoo.",
    "good": "I didn't go to the zoo.",
    "why": "После *didn't* — обычное *go*."
   },
   {
    "bad": "Did you saw the frog?",
    "good": "Did you see the frog?",
    "why": "После *Did* — обычное *see*."
   },
   {
    "bad": "You saw the parrot?",
    "good": "Did you see the parrot?",
    "why": "Вопрос начинаем с *Did*."
   }
  ],
  "remember": "{p:did} уже значит «было». Поэтому после {r:didn't} и {p:Did} глагол обычный: {r:didn't} {b:go}, {p:Did} you {b:see}?",
  "note": "Ответить коротко можно так: Yes, I did. — Да. / No, I didn't. — Нет.",
  "examples": [
   {
    "en": "Larry didn't go to the zoo.",
    "ru": "Ларри не ходил в зоопарк."
   },
   {
    "en": "Lulu didn't find her ball.",
    "ru": "Лулу не нашла свой мяч."
   },
   {
    "en": "Did you see the parrot?",
    "ru": "Ты видел попугая?"
   },
   {
    "en": "Did Nanny Shine make a cake?",
    "ru": "Нэнни Шайн испекла торт?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Было — не было",
   "say": "Соедини: было → не было.",
   "hint": "После *didn't* глагол обычный, как в словаре. Вспомни, от какого глагола это прошлое: went — это go.",
   "items": [
    {
     "pairs": [
      {
       "l": "I went",
       "r": "I didn't go",
       "why": "I went → *I didn't go*: после didn't глагол обычный — go."
      },
      {
       "l": "I saw",
       "r": "I didn't see",
       "why": "I saw → *I didn't see*: после didn't глагол обычный — see."
      },
      {
       "l": "I had",
       "r": "I didn't have",
       "why": "I had → *I didn't have*: после didn't глагол обычный — have."
      },
      {
       "l": "I found",
       "r": "I didn't find",
       "why": "I found → *I didn't find*: после didn't глагол обычный — find."
      },
      {
       "l": "I came",
       "r": "I didn't come",
       "why": "I came → *I didn't come*: после didn't глагол обычный — come."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She got",
        "r": "She didn't get",
        "why": "She got → *She didn't get*: после didn't глагол обычный — get."
       },
       {
        "l": "She made",
        "r": "She didn't make",
        "why": "She made → *She didn't make*: после didn't глагол обычный — make."
       },
       {
        "l": "She said",
        "r": "She didn't say",
        "why": "She said → *She didn't say*: после didn't глагол обычный — say."
       },
       {
        "l": "She told",
        "r": "She didn't tell",
        "why": "She told → *She didn't tell*: после didn't глагол обычный — tell."
       },
       {
        "l": "She went",
        "r": "She didn't go",
        "why": "She went → *She didn't go*: после didn't глагол обычный — go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где Чаклз?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "После *didn't* и *Did* глагол обычный: go, see, make. А «не было» — это *didn't*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Lulu"
     ],
     "scene": "Обезьянка Чаклз пропала! Нэнни Шайн расспрашивает Лулу.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, where's Chuckles?"
      },
      {
       "who": 1,
       "t": "I don't know! I didn't ___ him this morning.",
       "opts": [
        {
         "t": "see",
         "ok": true,
         "why": "После *didn't* — обычный глагол: *see*."
        },
        {
         "t": "saw",
         "why": "*saw* уже значит «было», а «было» здесь показывает *didn't*. После него — обычное *see*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did he ___ to the park with Larry?",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После *Did* — обычный глагол: *go*."
        },
        {
         "t": "went",
         "why": "*went* уже значит «было», а «было» здесь показывает *Did*. После него — обычное *go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No! Larry ___ go to the park today. He's at home.",
       "opts": [
        {
         "t": "didn't",
         "ok": true,
         "why": "«Не было» — *didn't*: didn't go."
        },
        {
         "t": "not",
         "why": "Одного *not* мало, нужно *didn't*: didn't go."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, look! Chuckles is in the toy box!"
      },
      {
       "who": 1,
       "t": "Silly Chuckles!"
      }
     ],
     "why": "После *didn't* и *Did* — обычный глагол: didn't see, Did he go? «Не было» — *didn't*.",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Ларри расспрашивает Лулу, как она съездила к бабушке.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, did you go to Granny's yesterday?"
       },
       {
        "who": 1,
        "t": "Yes, I did. But I didn't ___ her cat.",
        "opts": [
         {
          "t": "see",
          "ok": true,
          "why": "После *didn't* — обычный глагол: *see*."
         },
         {
          "t": "saw",
          "why": "*saw* уже значит «было», а «было» здесь показывает *didn't*. После него — обычное *see*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did Granny ___ a cake for you?",
        "opts": [
         {
          "t": "make",
          "ok": true,
          "why": "После *Did* — обычный глагол: *make*."
         },
         {
          "t": "made",
          "why": "*made* уже значит «было», а «было» здесь показывает *Did*. После него — обычное *make*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___ make a cake. She made pancakes!",
        "opts": [
         {
          "t": "didn't",
          "ok": true,
          "why": "«Не было» — *didn't*: didn't make."
         },
         {
          "t": "not",
          "why": "Одного *not* мало, нужно *didn't*: didn't make."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yummy!"
       }
      ],
      "why": "После *didn't* и *Did* — обычный глагол: didn't see, Did she make? «Не было» — *didn't*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "*did* уже значит «было». Поэтому глагол после *didn't* и *Did* — обычный, как в словаре.",
   "items": [
    {
     "s": "Larry didn't found his ball.",
     "bad": 2,
     "fix": [
      "find"
     ],
     "opts": [
      "find",
      "finds"
     ],
     "why": "После didn't — обычный глагол: *find*.",
     "wrong": [
      {
       "a": [
        "finds"
       ],
       "why": "После didn't глагол без *-s*: didn't *find*."
      }
     ],
     "pick": {
      "1": "*didn't* стоит правильно: это «не». Ошибка — в глаголе после него."
     },
     "retry": {
      "s": "Lulu didn't saw the frog.",
      "bad": 2,
      "fix": [
       "see"
      ],
      "opts": [
       "see",
       "sees"
      ],
      "why": "После didn't — обычный глагол: *see*.",
      "wrong": [
       {
        "a": [
         "sees"
        ],
        "why": "После didn't глагол без *-s*: didn't *see*."
       }
      ],
      "pick": {
       "1": "*didn't* стоит правильно: это «не». Ошибка — в глаголе после него."
      }
     }
    },
    {
     "s": "Did Chuckles had a banana?",
     "bad": 2,
     "fix": [
      "have"
     ],
     "opts": [
      "have",
      "has"
     ],
     "why": "После Did — обычный глагол: *have*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "*has* — «есть сейчас». После Did — обычное *have*."
      }
     ],
     "pick": {
      "0": "*Did* в начале — правильно: так начинается вопрос. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Did you went to the park?",
      "bad": 2,
      "fix": [
       "go"
      ],
      "opts": [
       "go",
       "goes"
      ],
      "why": "После Did — обычный глагол: *go*.",
      "wrong": [
       {
        "a": [
         "goes"
        ],
        "why": "После Did глагол без *-es*: Did you *go*?"
       }
      ],
      "pick": {
       "0": "*Did* в начале — правильно: так начинается вопрос. Ошибка — в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильный вопрос?",
   "hint": "Вопрос начинается с *Did*, а глагол после «кто» — обычный, как в словаре.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "rows": [
      {
       "s": "Did you see the parrot?",
       "ok": true,
       "why": "Did + you + обычное *see*. Всё верно.",
       "brief": "Did … see — верно."
      },
      {
       "s": "Did Larry found a frog?",
       "ok": false,
       "why": "После Did глагол обычный: Did Larry *find* a frog?",
       "brief": "Нужно find."
      },
      {
       "s": "Did they go to the zoo?",
       "ok": true,
       "why": "Did + they + обычное *go*. Всё верно.",
       "brief": "Did … go — верно."
      },
      {
       "s": "Did Lulu had a cake?",
       "ok": false,
       "why": "После Did глагол обычный: Did Lulu *have* a cake?",
       "brief": "Нужно have."
      },
      {
       "s": "Did Nanny Shine come home?",
       "ok": true,
       "why": "Did + Nanny Shine + обычное *come*. Всё верно.",
       "brief": "Did … come — верно."
      }
     ],
     "why": "В вопросе «было» уже показывает *Did*, поэтому глагол обычный: see, find, go, have, come.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "rows": [
       {
        "s": "Did you get a present?",
        "ok": true,
        "why": "Did + you + обычное *get*. Всё верно.",
        "brief": "Did … get — верно."
       },
       {
        "s": "Did she saw a rabbit?",
        "ok": false,
        "why": "После Did глагол обычный: Did she *see* a rabbit?",
        "brief": "Нужно see."
       },
       {
        "s": "Did Granny make pancakes?",
        "ok": true,
        "why": "Did + Granny + обычное *make*. Всё верно.",
        "brief": "Did … make — верно."
       },
       {
        "s": "Did they came to the party?",
        "ok": false,
        "why": "После Did глагол обычный: Did they *come* to the party?",
        "brief": "Нужно come."
       },
       {
        "s": "Did Larry tell a story?",
        "ok": true,
        "why": "Did + Larry + обычное *tell*. Всё верно.",
        "brief": "Did … tell — верно."
       }
      ],
      "why": "В вопросе «было» уже показывает *Did*, поэтому глагол обычный: get, see, make, come, tell."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Смотри на глагол сразу после *didn't* или после «Did + кто». Он должен быть обычным, как в словаре.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят *неправильно*.",
     "text": "Larry didn't find his rabbit. Did Lulu saw it? No, she didn't see it. Did Nanny Shine went to the garden?",
     "ok": [
      7,
      17
     ],
     "notes": {
      "7": "После Did — обычный глагол: Did Lulu *see* it?",
      "17": "После Did — обычный глагол: Did Nanny Shine *go* to the garden?",
      "2": "После didn't — обычное *find*. Здесь верно.",
      "12": "После didn't — обычное *see*. Здесь верно."
     },
     "why": "После didn't и Did глагол обычный: find, see, go. saw и went тут лишние «было».",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят *неправильно*.",
      "text": "Chuckles didn't came to school. Did he go to the park? Lulu didn't see him there. Did Larry found him at home?",
      "ok": [
       2,
       18
      ],
      "notes": {
       "2": "После didn't — обычный глагол: Chuckles didn't *come* to school.",
       "18": "После Did — обычный глагол: Did Larry *find* him at home?",
       "7": "После Did — обычное *go*. Здесь верно.",
       "13": "После didn't — обычное *see*. Здесь верно."
      },
      "why": "После didn't и Did глагол обычный: come, go, see, find. came и found тут лишние «было»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "«Не было» — *didn't* + обычный глагол. Вопрос начинается с *Did*, глагол тоже обычный.",
   "items": [
    {
     "ru": "Мы не ходили в зоопарк.",
     "words": [
      "we",
      "didn't",
      "go",
      "to",
      "the",
      "zoo"
     ],
     "extra": [
      "went"
     ],
     "answer": "We didn't go to the zoo.",
     "why": "После didn't — обычное *go*.",
     "extraWhy": {
      "went": "*went* уже значит «было». После didn't нужно обычное *go*."
     },
     "retry": {
      "ru": "Ларри не видел лягушку.",
      "words": [
       "Larry",
       "didn't",
       "see",
       "the",
       "frog"
      ],
      "extra": [
       "saw"
      ],
      "answer": "Larry didn't see the frog.",
      "why": "После didn't — обычное *see*.",
      "extraWhy": {
       "saw": "*saw* уже значит «было». После didn't нужно обычное *see*."
      }
     }
    },
    {
     "ru": "Ты нашёл свой мяч?",
     "words": [
      "did",
      "you",
      "find",
      "your",
      "ball"
     ],
     "extra": [
      "found"
     ],
     "answer": "Did you find your ball?",
     "why": "Вопрос начинается с *Did*, глагол — обычный *find*.",
     "wrong": [
      {
       "a": "you did find your ball",
       "why": "Вопрос начинается с *Did*: Did you find your ball?"
      }
     ],
     "extraWhy": {
      "found": "*found* уже значит «было». После Did нужно обычное *find*."
     },
     "retry": {
      "ru": "Лулу получила подарок?",
      "words": [
       "did",
       "Lulu",
       "get",
       "a",
       "present"
      ],
      "extra": [
       "got"
      ],
      "answer": "Did Lulu get a present?",
      "why": "Вопрос начинается с *Did*, глагол — обычный *get*.",
      "wrong": [
       {
        "a": "Lulu did get a present",
        "why": "Вопрос начинается с *Did*: Did Lulu get a present?"
       }
      ],
      "extraWhy": {
       "got": "*got* уже значит «было». После Did нужно обычное *get*."
      }
     }
    }
   ]
  }
 ]
};
