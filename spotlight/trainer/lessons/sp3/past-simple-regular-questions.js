/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-past-simple-regular-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 4 · Come in and play!",
 "topic": "Past Simple",
 "title": "Past Simple: didn't play, Did you play?",
 "video": "7+/Past Simple regular questions and negatives.mp4",
 "memo": {
  "rule": "Говорим «*не* делал» или спрашиваем «делал?» — помогает слово {p:did}. А у глагола {o:-ed} тогда *убираем*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Да}",
     "I play{o:ed} football.\nЯ играл в футбол."
    ],
    [
     "{r:Нет}",
     "I {r:didn't} play football.\nЯ не играл в футбол."
    ],
    [
     "Вопрос",
     "{p:Did} you play football?\nТы играл в футбол?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{p:Did} you …?\nТы …?",
      "Yes, I {p:did}.",
      "No, I {r:didn't}."
     ],
     [
      "{p:Did} Lulu …?\nЛулу …?",
      "Yes, she {p:did}.",
      "No, she {r:didn't}."
     ],
     [
      "{p:Did} they …?\nОни …?",
      "Yes, they {p:did}.",
      "No, they {r:didn't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't played.",
    "good": "I didn't play.",
    "why": "После *didn't* — без *-ed*."
   },
   {
    "bad": "Did you watched TV?",
    "good": "Did you watch TV?",
    "why": "После *Did you* — без *-ed*."
   },
   {
    "bad": "Did Larry help? — Yes, he does.",
    "good": "Did Larry help? — Yes, he did.",
    "why": "Спросили с *Did* — отвечаем с *did*."
   }
  ],
  "remember": "{p:did} уже значит «в прошлом», поэтому глагол — *без* {o:-ed}: I {r:didn't} play, {p:Did} you play?",
  "note": "didn't = did not. Одинаково для всех: I, he, she, we, they didn't play.",
  "examples": [
   {
    "en": "Larry didn't clean his room yesterday.",
    "ru": "Ларри вчера не убрал свою комнату."
   },
   {
    "en": "Did you watch the cartoon? — Yes, I did.",
    "ru": "Ты смотрел мультфильм? — Да."
   },
   {
    "en": "Did Lulu visit Granny last week? — No, she didn't.",
    "ru": "Лулу навещала бабушку на прошлой неделе? — Нет."
   },
   {
    "en": "We didn't play in the garden.",
    "ru": "Мы не играли в саду."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Что ты делал вчера?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Вопрос о прошлом начинается с *Did*. В ответе — *did* или *didn't*. После *didn't* глагол без *-ed*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Нэнни Шайн спрашивает Ларри, что он делал вчера.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, ___ you clean your room yesterday?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "*yesterday* — прошлое. Вопрос о прошлом — *Did* you clean…?"
        },
        {
         "t": "Do",
         "why": "*Do* — вопрос про «сейчас, обычно». А тут *yesterday* — прошлое: *Did* you clean…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. Sorry!",
       "opts": [
        {
         "t": "didn't",
         "ok": true,
         "why": "Ларри говорит *No* — значит *didn't*: No, I didn't."
        },
        {
         "t": "did",
         "why": "*did* — это «да». А Ларри говорит *No* — нужно *didn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, Larry! Did you help Lulu with her homework?"
      },
      {
       "who": 1,
       "t": "Yes, I ___!",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Спросили с *Did*, ответ «да» — *Yes, I did*."
        },
        {
         "t": "didn't",
         "why": "*didn't* — это «нет». А Ларри говорит *Yes* — нужно *did*."
        },
        {
         "t": "helped",
         "why": "В коротком ответе повторяем *did*, а не глагол: *Yes, I did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good boy! And did you play with Chuckles?"
      },
      {
       "who": 1,
       "t": "No, I didn't ___ with him. He was asleep.",
       "opts": [
        {
         "t": "play",
         "ok": true,
         "why": "После *didn't* глагол без *-ed*: didn't *play*."
        },
        {
         "t": "played",
         "why": "*didn't* уже говорит «в прошлом». Второй раз прошлое не нужно: didn't *play*."
        }
       ]
      }
     ],
     "why": "Вопрос — *Did* you …? Ответ — Yes, I *did* / No, I *didn't*. После *didn't* — глагол без *-ed*.",
     "retry": {
      "names": [
       "Lulu",
       "Larry"
      ],
      "scene": "Лулу спрашивает Ларри про вчерашний мультфильм.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, ___ you watch the cartoon yesterday?",
        "opts": [
         {
          "t": "Did",
          "ok": true,
          "why": "*yesterday* — прошлое. Вопрос о прошлом — *Did* you watch…?"
         },
         {
          "t": "Do",
          "why": "*Do* — вопрос про «сейчас, обычно». А тут *yesterday* — прошлое: *Did* you watch…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. It was funny!",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Ларри говорит *Yes* — значит *did*: Yes, I did."
         },
         {
          "t": "didn't",
          "why": "*didn't* — это «нет». А Ларри говорит *Yes* — нужно *did*."
         },
         {
          "t": "watched",
          "why": "В коротком ответе повторяем *did*, а не глагол: *Yes, I did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did Nanny Shine watch it too?"
       },
       {
        "who": 1,
        "t": "No, she ___. She cooked dinner.",
        "opts": [
         {
          "t": "didn't",
          "ok": true,
          "why": "Ларри говорит *No* — значит *didn't*: No, she didn't."
         },
         {
          "t": "did",
          "why": "*did* — это «да». А Ларри говорит *No* — нужно *didn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! I didn't ___ it. Can we watch it today?",
        "opts": [
         {
          "t": "watch",
          "ok": true,
          "why": "После *didn't* глагол без *-ed*: didn't *watch*."
         },
         {
          "t": "watched",
          "why": "*didn't* уже говорит «в прошлом». Второй раз прошлое не нужно: didn't *watch*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, sure!"
       }
      ],
      "why": "Вопрос — *Did* you …? Ответ — Yes, I *did* / No, she *didn't*. После *didn't* — глагол без *-ed*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три слова подходят, одно — нет.",
   "hint": "После *didn't* и *Did* глагол стоит в самой простой форме — какой?",
   "items": [
    {
     "q": "Какое слово НЕ подходит после *didn't* …?",
     "cards": [
      {
       "t": "play",
       "why": "*play* — без *-ed*: I didn't play."
      },
      {
       "t": "watch",
       "why": "*watch* — без *-ed*: I didn't watch."
      },
      {
       "t": "clean",
       "why": "*clean* — без *-ed*: I didn't clean."
      },
      {
       "t": "helped",
       "ok": true,
       "why": "*helped* — с *-ed*. После *didn't* так нельзя: I didn't *help*."
      }
     ],
     "why": "После *didn't* глагол без *-ed*: didn't play, didn't watch, didn't clean, didn't help.",
     "retry": {
      "q": "Какое слово НЕ подходит после *Did you* …?",
      "cards": [
       {
        "t": "walk",
        "why": "*walk* — без *-ed*: Did you walk?"
       },
       {
        "t": "cook",
        "why": "*cook* — без *-ed*: Did you cook?"
       },
       {
        "t": "visited",
        "ok": true,
        "why": "*visited* — с *-ed*. После *Did you* так нельзя: Did you *visit*?"
       },
       {
        "t": "paint",
        "why": "*paint* — без *-ed*: Did you paint?"
       }
      ],
      "why": "После *Did you* глагол без *-ed*: Did you walk? Did you cook? Did you visit? Did you paint?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Вопрос начинается с *Did*. После *Did* и *didn't* глагол без *-ed*.",
   "items": [
    {
     "ru": "Ты играл в футбол вчера?",
     "words": [
      "did",
      "you",
      "play",
      "football",
      "yesterday"
     ],
     "extra": [
      "played"
     ],
     "answer": "Did you play football yesterday?",
     "why": "Вопрос о прошлом: *Did* + you + *play* (без -ed).",
     "extraWhy": {
      "played": "После *Did you* глагол без *-ed*: Did you *play*?"
     },
     "wrong": [
      {
       "a": "you did play football yesterday",
       "why": "В вопросе *Did* ставим первым: *Did you* play…?"
      }
     ],
     "retry": {
      "ru": "Лулу помогала маме?",
      "words": [
       "did",
       "Lulu",
       "help",
       "her",
       "mum"
      ],
      "extra": [
       "helped"
      ],
      "answer": "Did Lulu help her mum?",
      "why": "Вопрос о прошлом: *Did* + Lulu + *help* (без -ed).",
      "extraWhy": {
       "helped": "После *Did Lulu* глагол без *-ed*: Did Lulu *help*?"
      },
      "wrong": [
       {
        "a": "Lulu did help her mum",
        "why": "В вопросе *Did* ставим первым: *Did Lulu* help…?"
       }
      ]
     }
    },
    {
     "ru": "Вчера Ларри не смотрел телевизор.",
     "words": [
      "yesterday",
      "Larry",
      "didn't",
      "watch",
      "TV"
     ],
     "extra": [
      "watched"
     ],
     "answer": "Yesterday Larry didn't watch TV.",
     "alt": [
      "Larry didn't watch TV yesterday."
     ],
     "why": "«Не смотрел» — *didn't watch* (без -ed).",
     "extraWhy": {
      "watched": "После *didn't* глагол без *-ed*: didn't *watch*."
     },
     "retry": {
      "ru": "На прошлой неделе мы не гуляли в парке.",
      "words": [
       "last",
       "week",
       "we",
       "didn't",
       "walk",
       "in",
       "the",
       "park"
      ],
      "extra": [
       "walked"
      ],
      "answer": "Last week we didn't walk in the park.",
      "alt": [
       "We didn't walk in the park last week."
      ],
      "why": "«Не гуляли» — *didn't walk* (без -ed).",
      "extraWhy": {
       "walked": "После *didn't* глагол без *-ed*: didn't *walk*."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Найди короткий ответ для каждого вопроса.",
   "hint": "Кто в вопросе — тот и в ответе: Lulu → *she*, Larry → *he*. И отвечаем словом *did* / *didn't*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did you play football?",
       "r": "Yes, I did.",
       "why": "Спросили *you* (ты) — отвечаем *I*: Yes, I did."
      },
      {
       "l": "Did Lulu dance?",
       "r": "No, she didn't.",
       "why": "*Lulu* — девочка, *she*: No, she didn't."
      },
      {
       "l": "Did Larry help Mum?",
       "r": "Yes, he did.",
       "why": "*Larry* — мальчик, *he*: Yes, he did."
      },
      {
       "l": "Did the cat jump?",
       "r": "No, it didn't.",
       "why": "*the cat* — животное, *it*: No, it didn't."
      },
      {
       "l": "Did Lulu and Larry cook?",
       "r": "Yes, they did.",
       "why": "Их двое — *they*: Yes, they did."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did you watch TV?",
        "r": "No, I didn't.",
        "why": "Спросили *you* (ты) — отвечаем *I*: No, I didn't."
       },
       {
        "l": "Did Nanny Shine cook dinner?",
        "r": "Yes, she did.",
        "why": "*Nanny Shine* — она, *she*: Yes, she did."
       },
       {
        "l": "Did Larry clean his room?",
        "r": "No, he didn't.",
        "why": "*Larry* — мальчик, *he*: No, he didn't."
       },
       {
        "l": "Did the dog play?",
        "r": "Yes, it did.",
        "why": "*the dog* — животное, *it*: Yes, it did."
       },
       {
        "l": "Did Lulu and Larry dance?",
        "r": "No, they didn't.",
        "why": "Их двое — *they*: No, they didn't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь глагол после *didn't* и *Did*. А в коротком ответе — то же слово, что в вопросе.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I didn't play football yesterday.",
       "ok": true,
       "why": "*didn't* + *play* без -ed. Всё верно.",
       "brief": "didn't + play."
      },
      {
       "s": "Lulu didn't cleaned her room.",
       "ok": false,
       "why": "После *didn't* глагол без *-ed*. Правильно: Lulu didn't *clean* her room.",
       "brief": "Нужно didn't clean."
      },
      {
       "s": "Did you watch TV yesterday?",
       "ok": true,
       "why": "*Did* + you + *watch* без -ed. Всё верно.",
       "brief": "Did + watch."
      },
      {
       "s": "Did Larry walked to school?",
       "ok": false,
       "why": "После *Did Larry* глагол без *-ed*. Правильно: Did Larry *walk* to school?",
       "brief": "Нужно Did … walk."
      },
      {
       "s": "Did you help Granny? — Yes, I did.",
       "ok": true,
       "why": "Спросили с *Did* — ответили с *did*. Всё верно.",
       "brief": "Did? — Yes, I did."
      }
     ],
     "why": "После *didn't* и *Did* глагол без *-ed*. На вопрос с *Did* отвечаем: Yes, I did / No, I didn't.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We didn't visit Granny last week.",
        "ok": true,
        "why": "*didn't* + *visit* без -ed. Всё верно.",
        "brief": "didn't + visit."
       },
       {
        "s": "Did Lulu painted a picture?",
        "ok": false,
        "why": "После *Did Lulu* глагол без *-ed*. Правильно: Did Lulu *paint* a picture?",
        "brief": "Нужно Did … paint."
       },
       {
        "s": "Larry didn't wash the dog.",
        "ok": true,
        "why": "*didn't* + *wash* без -ed. Всё верно.",
        "brief": "didn't + wash."
       },
       {
        "s": "Did they play in the garden? — No, they don't.",
        "ok": false,
        "why": "Спросили с *Did* — и ответ с *did*: No, they *didn't*.",
        "brief": "Нужно No, they didn't."
       },
       {
        "s": "Did you open the box?",
        "ok": true,
        "why": "*Did* + you + *open* без -ed. Всё верно.",
        "brief": "Did + open."
       }
      ],
      "why": "После *didn't* и *Did* глагол без *-ed*. На вопрос с *Did* отвечаем: Yes, they did / No, they didn't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Посмотри на глагол после *Did* или *didn't*. Какой он должен быть?",
   "items": [
    {
     "s": "Did Lulu visited Granny yesterday?",
     "bad": 2,
     "fix": [
      "visit"
     ],
     "opts": [
      "visit",
      "visits"
     ],
     "why": "После *Did Lulu* глагол без *-ed*.",
     "wrong": [
      {
       "a": [
        "visits"
       ],
       "why": "*visits* — «навещает обычно». После *Did* глагол самый простой: Did Lulu *visit*?"
      }
     ],
     "pick": {
      "0": "*Did* стоит верно: вопрос о прошлом начинается с Did. Ошибка в глаголе.",
      "4": "*yesterday* стоит верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "Did you cleaned your room?",
      "bad": 2,
      "fix": [
       "clean"
      ],
      "opts": [
       "clean",
       "cleans"
      ],
      "why": "После *Did you* глагол без *-ed*.",
      "wrong": [
       {
        "a": [
         "cleans"
        ],
        "why": "*cleans* — «убирает обычно». После *Did* глагол самый простой: Did you *clean*?"
       }
      ],
      "pick": {
       "0": "*Did* стоит верно: вопрос о прошлом начинается с Did. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Larry didn't watched TV yesterday.",
     "bad": 2,
     "fix": [
      "watch"
     ],
     "opts": [
      "watch",
      "watches"
     ],
     "why": "После *didn't* глагол без *-ed*.",
     "wrong": [
      {
       "a": [
        "watches"
       ],
       "why": "*watches* — «смотрит обычно». После *didn't* глагол самый простой: didn't *watch*."
      }
     ],
     "pick": {
      "1": "*didn't* стоит верно: «не» в прошлом. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We didn't played in the garden.",
      "bad": 2,
      "fix": [
       "play"
      ],
      "opts": [
       "play",
       "plays"
      ],
      "why": "После *didn't* глагол без *-ed*.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "*plays* — «играет обычно». После *didn't* глагол самый простой: didn't *play*."
       }
      ],
      "pick": {
       "1": "*didn't* стоит верно: «не» в прошлом. Ошибка в глаголе после него."
      }
     }
    }
   ]
  }
 ]
};
