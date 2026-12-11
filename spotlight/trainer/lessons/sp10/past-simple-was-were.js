/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-simple-was-were",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Simple",
 "title": "Past Simple: одна форма для всех; was / were",
 "video": "10+/Movies+Irregular verbs.mp4",
 "memo": {
  "rule": "В Past Simple у глагола *одна форма для всех*: I went, she went, they went — без -s и без других изменений. Только у be две формы: {b:was} и {o:were}.",
  "table": {
   "head": [
    "Кто",
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "I, you, we, they",
     "{p:went}, {p:watched}",
     "They {p:watched} a film.\nОни смотрели фильм."
    ],
    [
     "he, she, it",
     "{p:went}, {p:watched}\n(та же форма, без -s!)",
     "She {p:watched} a film.\nОна смотрела фильм."
    ]
   ]
  },
  "tables": [
   {
    "title": "Исключение: be → was / were",
    "head": [
     "Кто",
     "be",
     "Пример"
    ],
    "rows": [
     [
      "I, he, she, it",
      "{b:was}",
      "I {b:was} at the cinema.\nЯ был в кино."
     ],
     [
      "you, we, they",
      "{o:were}",
      "They {o:were} at the cinema.\nОни были в кино."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "They was in Rome last summer.",
    "good": "They were in Rome last summer.",
    "why": "they → *were*."
   },
   {
    "bad": "I were really tired.",
    "good": "I was really tired.",
    "why": "I → *was*."
   },
   {
    "bad": "Tom wents to the cinema.",
    "good": "Tom went to the cinema.",
    "why": "В прошлом -s не добавляют: he *went*, как и I went."
   }
  ],
  "remember": "{b:was} — I, he, she, it (один). {o:were} — you, we, they. Все остальные глаголы в прошлом одинаковые для всех: I {p:saw}, he {p:saw}, they {p:saw}.",
  "note": "you — всегда were, даже если «ты» один: You were great! — Ты был великолепен!",
  "examples": [
   {
    "en": "I was in London last week, and my parents were in Paris.",
    "ru": "На прошлой неделе я был в Лондоне, а родители — в Париже."
   },
   {
    "en": "My brother saw the film twice, and I saw it once.",
    "ru": "Брат смотрел фильм дважды, а я — один раз."
   },
   {
    "en": "The film was long, but the actors were brilliant.",
    "ru": "Фильм был длинный, но актёры были великолепны."
   },
   {
    "en": "You were right: the ending was amazing!",
    "ru": "Ты был прав: концовка была потрясающая!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "I, he, she, it — was; you, we, they — were. Другие глаголы в прошлом — одна форма для всех, без -s.",
   "items": [
    {
     "q": "Last night my sister ___ a scary film.",
     "opts": [
      {
       "t": "watched",
       "ok": true,
       "why": "В прошлом форма одна для всех: she *watched*."
      },
      {
       "t": "watcheds",
       "why": "В прошлом -s не добавляют даже с she: *watched*."
      },
      {
       "t": "watches",
       "why": "watches — настоящее время. Было вчера вечером → *watched*."
      }
     ],
     "retry": {
      "q": "Yesterday Dad ___ us to the cinema.",
      "opts": [
       {
        "t": "took",
        "ok": true,
        "why": "take — took, одна форма для всех: Dad *took*."
       },
       {
        "t": "tooks",
        "why": "В прошлом -s не добавляют: Dad *took*."
       },
       {
        "t": "takes",
        "why": "takes — настоящее время. Было вчера → *took*."
       }
      ]
     }
    },
    {
     "q": "The film ___ really funny.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "The film — it: *was*."
      },
      {
       "t": "were",
       "why": "The film — один, it: нужно *was*."
      }
     ],
     "retry": {
      "q": "The tickets ___ quite expensive.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "The tickets — they: *were*."
       },
       {
        "t": "was",
        "why": "The tickets — много, they: нужно *were*."
       }
      ]
     }
    },
    {
     "q": "You ___ brilliant in the school play, Anna!",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "С you — всегда *were*, даже если «ты» один."
      },
      {
       "t": "was",
       "why": "Анна одна, но с you всегда *were*."
      }
     ],
     "retry": {
      "q": "I ___ so tired after the long flight.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "С I — *was*."
       },
       {
        "t": "were",
        "why": "С I — *was*. were — для you, we, they."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "was или were?",
   "say": "Разложи предложения: какое слово нужно в пропуске?",
   "hint": "Один (I, he, she, it) — was. Много и you (you, we, they) — were.",
   "items": [
    {
     "cols": [
      "was",
      "were"
     ],
     "why": "I, he, she, it — was; you, we, they — were.",
     "cards": [
      {
       "t": "I ___ in Paris last spring.",
       "c": 0,
       "why": "I → *was*."
      },
      {
       "t": "My parents ___ in Rome.",
       "c": 1,
       "why": "my parents — they → *were*."
      },
      {
       "t": "The hotel ___ near the beach.",
       "c": 0,
       "why": "the hotel — it → *was*."
      },
      {
       "t": "You ___ late again!",
       "c": 1,
       "why": "you → *were*."
      },
      {
       "t": "It ___ hot and sunny.",
       "c": 0,
       "why": "it → *was*."
      },
      {
       "t": "We ___ at the cinema.",
       "c": 1,
       "why": "we → *were*."
      }
     ],
     "retry": {
      "cols": [
       "was",
       "were"
      ],
      "why": "I, he, she, it — was; you, we, they — were.",
      "cards": [
       {
        "t": "My brother ___ at the airport.",
        "c": 0,
        "why": "my brother — he → *was*."
       },
       {
        "t": "The beaches ___ crowded.",
        "c": 1,
        "why": "the beaches — they → *were*."
       },
       {
        "t": "She ___ happy with the room.",
        "c": 0,
        "why": "she → *was*."
       },
       {
        "t": "You and Tom ___ in the photo.",
        "c": 1,
        "why": "you and Tom — you → *were*."
       },
       {
        "t": "I ___ on the plane.",
        "c": 0,
        "why": "I → *was*."
       },
       {
        "t": "They ___ on holiday.",
        "c": 1,
        "why": "they → *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple.",
   "hint": "be: I, he, she, it — was; you, we, they — were. Остальные глаголы — одна форма для всех.",
   "items": [
    {
     "q": "We ___ in Spain for two weeks last summer. (be)",
     "answers": [
      "were"
     ],
     "why": "we → *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "С we — *were*. was — для I, he, she, it."
      },
      {
       "a": [
        "are",
        "be"
       ],
       "why": "Было прошлым летом → *were*."
      }
     ],
     "other": "we + were.",
     "retry": {
      "q": "My uncle ___ a pilot for twenty years. (be)",
      "answers": [
       "was"
      ],
      "why": "my uncle — he → *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "my uncle — он один: *was*."
       },
       {
        "a": [
         "is",
         "be"
        ],
        "why": "Это в прошлом → *was*."
       }
      ],
      "other": "he + was."
     }
    },
    {
     "q": "Tom ___ that film three times last month. (see)",
     "answers": [
      "saw"
     ],
     "why": "see — saw, одна форма для всех: Tom *saw*.",
     "wrong": [
      {
       "a": [
        "saws"
       ],
       "why": "В прошлом -s не добавляют: Tom *saw*."
      },
      {
       "a": [
        "seed",
        "sees"
       ],
       "why": "see — неправильный: Tom *saw*."
      }
     ],
     "other": "Нужна вторая форма see.",
     "retry": {
      "q": "My grandma ___ to Moscow last week. (fly)",
      "answers": [
       "flew"
      ],
      "why": "fly — flew, одна форма для всех: Grandma *flew*.",
      "wrong": [
       {
        "a": [
         "flews"
        ],
        "why": "В прошлом -s не добавляют: Grandma *flew*."
       },
       {
        "a": [
         "flied",
         "flies"
        ],
        "why": "fly — неправильный: *flew*."
       }
      ],
      "other": "Нужна вторая форма fly."
     }
    },
    {
     "q": "The actors ___ amazing in the film we saw last night! (be)",
     "answers": [
      "were"
     ],
     "why": "the actors — they → *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "the actors — много, they: *were*."
      },
      {
       "a": [
        "are"
       ],
       "why": "Речь о фильме, который уже посмотрели → *were*."
      }
     ],
     "other": "they + were.",
     "retry": {
      "q": "Kate ___ at the cinema with me yesterday. (be)",
      "answers": [
       "was"
      ],
      "why": "Kate — she → *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Kate — она одна: *was*."
       },
       {
        "a": [
         "is"
        ],
        "why": "yesterday — прошлое → *was*."
       }
      ],
      "other": "she + was."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был в субботу?",
   "hint": "I, he, she, it — was; you, we, they — were. Другие глаголы — без -s.",
   "items": [
    {
     "names": [
      "Amy",
      "Dan"
     ],
     "scene": "Дэн спрашивает Эми, как она провела субботу.",
     "lines": [
      {
       "who": 1,
       "t": "Hi, Amy! Where ___ you on Saturday?",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "С you — *were*."
        },
        {
         "t": "was",
         "why": "С you — всегда *were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I ___ at the cinema with my brother.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "С I — *was*."
        },
        {
         "t": "were",
         "why": "С I — *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What did you see?"
      },
      {
       "who": 0,
       "t": "A new adventure film. My brother ___ it!",
       "opts": [
        {
         "t": "loved",
         "ok": true,
         "why": "Одна форма для всех: my brother *loved*."
        },
        {
         "t": "loveds",
         "why": "В прошлом -s не добавляют: *loved*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the special effects ___ great!",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "the special effects — они: *were*."
        },
        {
         "t": "was",
         "why": "effects — много: *were*."
        }
       ]
      }
     ],
     "why": "you were, I was, effects were; loved — одна форма для всех, без -s.",
     "retry": {
      "names": [
       "Nick",
       "Lucy"
      ],
      "scene": "Ник вернулся с каникул, и Люси расспрашивает его.",
      "lines": [
       {
        "who": 1,
        "t": "Hi, Nick! How ___ your holiday?",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "your holiday — it: *was*."
         },
         {
          "t": "were",
          "why": "holiday — один, it: *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Fantastic! We ___ in Egypt for ten days.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "С we — *were*."
         },
         {
          "t": "was",
          "why": "С we — *were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! Did your sister like it?"
       },
       {
        "who": 0,
        "t": "Yes! She ___ in the hotel pool every day.",
        "opts": [
         {
          "t": "swam",
          "ok": true,
          "why": "swim — swam, одна форма для всех: she *swam*."
         },
         {
          "t": "swams",
          "why": "В прошлом -s не добавляют: she *swam*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And my parents ___ really happy too.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "my parents — they: *were*."
         },
         {
          "t": "was",
          "why": "my parents — они: *were*."
         }
        ]
       }
      ],
      "why": "holiday was, we were, parents were; swam — одна форма для всех."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь was / were и нет ли лишнего -s у глагола в прошлом.",
   "items": [
    {
     "s": "My friends was very excited about the trip.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "my friends — they: *were*.",
     "pick": {
      "1": "friends — верно. Ошибка в глаголе после него.",
      "4": "excited — верно."
     },
     "retry": {
      "s": "Last night I were too tired to watch the film.",
      "bad": 3,
      "fix": [
       "was"
      ],
      "why": "С I — *was*.",
      "pick": {
       "5": "tired — верно.",
       "7": "to watch — верно: после to начальная форма."
      }
     }
    },
    {
     "s": "Yesterday Jack wents to the cinema with his dad.",
     "bad": 2,
     "fix": [
      "went"
     ],
     "why": "В прошлом -s не добавляют: Jack *went*.",
     "wrong": [
      {
       "a": [
        "goes",
        "go"
       ],
       "why": "Yesterday — прошлое: *went*."
      }
     ],
     "pick": {
      "0": "Yesterday — верно. Ошибка в глаголе."
     },
     "retry": {
      "s": "Last week Lisa saws a great film with her friends.",
      "bad": 3,
      "fix": [
       "saw"
      ],
      "why": "В прошлом -s не добавляют: Lisa *saw*.",
      "wrong": [
       {
        "a": [
         "sees",
         "see"
        ],
        "why": "Last week — прошлое: *saw*."
       }
      ],
      "pick": {
       "5": "great film — верно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "I, he, she, it — was; you, we, they — were. Подставь местоимение вместо слов (the sea → it).",
   "items": [
    {
     "task": "Нажми на все was / were, которые стоят *неправильно*.",
     "text": "Last weekend we was at the seaside. The weather was perfect, but the sea were cold. My brothers was in the water all day, and I was on the beach with a book.",
     "ok": [
      3,
      14,
      18
     ],
     "notes": {
      "9": "The weather — it: *was* — верно.",
      "26": "I — *was*: верно."
     },
     "why": "we were, the sea was, my brothers were. The weather was и I was — верно.",
     "retry": {
      "task": "Нажми на все was / were, которые стоят *неправильно*.",
      "text": "Yesterday my friends and I was at the cinema. The film was great, but our seats was terrible. You was lucky to stay at home!",
      "ok": [
       5,
       16,
       19
      ],
      "notes": {
       "11": "The film — it: *was* — верно."
      },
      "why": "my friends and I — we: were; our seats were; you were. The film was — верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Кто это был?",
   "say": "Перепиши предложение целиком, начиная с данного слова.",
   "hint": "be: I, he, she, it — was; you, we, they — were. Другие глаголы не меняются.",
   "items": [
    {
     "src": "I was at the museum yesterday.",
     "task": "Начни с *We*.",
     "answers": [
      "We were at the museum yesterday."
     ],
     "why": "we → *were*.",
     "wrong": [
      {
       "a": [
        "We was at the museum yesterday."
       ],
       "why": "С we — *were*."
      }
     ],
     "other": "We + were + at the museum yesterday.",
     "retry": {
      "src": "They were very hungry after the walk.",
      "task": "Начни с *Tom*.",
      "answers": [
       "Tom was very hungry after the walk."
      ],
      "why": "Tom — he → *was*.",
      "wrong": [
       {
        "a": [
         "Tom were very hungry after the walk."
        ],
        "why": "Tom — один: *was*."
       }
      ],
      "other": "Tom + was + very hungry after the walk."
     }
    },
    {
     "src": "We went to the cinema on Friday.",
     "task": "Начни с *Dad*.",
     "answers": [
      "Dad went to the cinema on Friday."
     ],
     "why": "went — одна форма для всех: Dad *went*.",
     "wrong": [
      {
       "a": [
        "Dad wents to the cinema on Friday."
       ],
       "why": "В прошлом -s не добавляют: Dad *went*."
      },
      {
       "a": [
        "Dad goes to the cinema on Friday."
       ],
       "why": "Это было в пятницу → *went*, как и было."
      }
     ],
     "other": "Dad + went + to the cinema on Friday.",
     "retry": {
      "src": "I watched a great film last night.",
      "task": "Начни с *My sister*.",
      "answers": [
       "My sister watched a great film last night."
      ],
      "why": "watched — одна форма для всех: my sister *watched*.",
      "wrong": [
       {
        "a": [
         "My sister watcheds a great film last night."
        ],
        "why": "В прошлом -s не добавляют: *watched*."
       },
       {
        "a": [
         "My sister watches a great film last night."
        ],
        "why": "last night — прошлое: *watched*, как и было."
       }
      ],
      "other": "My sister + watched + a great film last night."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "hint": "I, he, she, it — was; you, we, they — were.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "She was at home all day.",
       "ok": true,
       "why": "she → *was*. Верно.",
       "brief": "she was — верно."
      },
      {
       "s": "They was late for the film.",
       "ok": false,
       "why": "they → *were*: They were late.",
       "brief": "Нужно: they were."
      },
      {
       "s": "He went to London last year.",
       "ok": true,
       "why": "*went* — одна форма для всех. Верно.",
       "brief": "he went — верно."
      },
      {
       "s": "You was right!",
       "ok": false,
       "why": "С you — всегда *were*: You were right!",
       "brief": "Нужно: you were."
      },
      {
       "s": "My parents were in Paris.",
       "ok": true,
       "why": "my parents — they → *were*. Верно.",
       "brief": "parents were — верно."
      }
     ],
     "why": "she was, he went; they were, you were, my parents were.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "I was really hungry.",
        "ok": true,
        "why": "I → *was*. Верно.",
        "brief": "I was — верно."
       },
       {
        "s": "We was on the plane for six hours.",
        "ok": false,
        "why": "we → *were*: We were on the plane.",
        "brief": "Нужно: we were."
       },
       {
        "s": "Mike bought a new camera.",
        "ok": true,
        "why": "*bought* — одна форма для всех. Верно.",
        "brief": "Mike bought — верно."
       },
       {
        "s": "The tickets was cheap.",
        "ok": false,
        "why": "the tickets — they → *were*.",
        "brief": "Нужно: the tickets were."
       },
       {
        "s": "You were the best actor in the play!",
        "ok": true,
        "why": "you → *were*. Верно.",
        "brief": "you were — верно."
       }
      ],
      "why": "I was, Mike bought; we were, the tickets were, you were."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "I, he, she, it — was; you, we, they — were.",
   "items": [
    {
     "q": "В четыре пропуска нужно одно и то же слово, а в один — другое. Найди его.",
     "cards": [
      {
       "t": "I ___ at home.",
       "why": "I → was."
      },
      {
       "t": "She ___ tired.",
       "why": "she → was."
      },
      {
       "t": "It ___ cold.",
       "why": "it → was."
      },
      {
       "t": "We ___ late.",
       "ok": true,
       "why": "Лишнее: с we нужно *were*, а в остальных — was."
      },
      {
       "t": "Tom ___ happy.",
       "why": "Tom — he → was."
      }
     ],
     "why": "I, she, it, Tom — was; we — were.",
     "retry": {
      "q": "В четыре пропуска нужно одно и то же слово, а в один — другое. Найди его.",
      "cards": [
       {
        "t": "They ___ in Rome.",
        "why": "they → were."
       },
       {
        "t": "You ___ right.",
        "why": "you → were."
       },
       {
        "t": "We ___ hungry.",
        "why": "we → were."
       },
       {
        "t": "My friends ___ there.",
        "why": "my friends — they → were."
       },
       {
        "t": "The film ___ long.",
        "ok": true,
        "why": "Лишнее: the film — it, нужно *was*, а в остальных — were."
       }
      ],
      "why": "they, you, we, my friends — were; the film — was."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "Глагол в прошлом один для всех. Меняется только be: was / were.",
   "items": [
    {
     "pairs": [
      {
       "l": "I was",
       "r": "я был",
       "why": "I → was."
      },
      {
       "l": "they were",
       "r": "они были",
       "why": "they → were."
      },
      {
       "l": "she went",
       "r": "она пошла",
       "why": "went — для всех одинаково."
      },
      {
       "l": "we went",
       "r": "мы пошли",
       "why": "went — для всех одинаково."
      },
      {
       "l": "you were",
       "r": "ты был, вы были",
       "why": "you → were (и «ты», и «вы»)."
      },
      {
       "l": "he was",
       "r": "он был",
       "why": "he → was."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "it was",
        "r": "оно было",
        "why": "it → was."
       },
       {
        "l": "we were",
        "r": "мы были",
        "why": "we → were."
       },
       {
        "l": "he saw",
        "r": "он увидел",
        "why": "saw — для всех одинаково."
       },
       {
        "l": "they saw",
        "r": "они увидели",
        "why": "saw — для всех одинаково."
       },
       {
        "l": "she was",
        "r": "она была",
        "why": "she → was."
       },
       {
        "l": "I saw",
        "r": "я увидел",
        "why": "saw — для всех одинаково."
       }
      ]
     }
    }
   ]
  }
 ]
};
