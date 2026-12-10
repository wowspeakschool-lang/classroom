/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-past-simple-regular-questions",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "Past Simple",
 "title": "Past Simple: didn't и вопросы с Did",
 "memo": {
  "rule": "Чтобы сказать «не делал» или спросить «делал?» о прошлом, берём помощника *did*. Он уже показывает прошлое — поэтому глагол после него *без -ed*.",
  "table": {
   "head": [
    "",
    "Как строим",
    "Пример"
   ],
   "rows": [
    [
     "{r:Не делал}",
     "{r:didn't} + глагол",
     "I {r:didn't} {b:watch} TV.\nЯ не смотрел телевизор."
    ],
    [
     "{p:Вопрос}",
     "{p:Did} + кто + глагол?",
     "{p:Did} you {b:visit} Granny?\nТы навестил бабушку?"
    ],
    [
     "{g:Да}",
     "Yes, + кто + {g:did}.",
     "Yes, I {g:did}.\nДа."
    ],
    [
     "{r:Нет}",
     "No, + кто + {r:didn't}.",
     "No, I {r:didn't}.\nНет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одинаково для всех",
    "head": [
     "Кто",
     "Не делал",
     "Делал?"
    ],
    "rows": [
     [
      "I, you, we, they",
      "They {r:didn't} play.\nОни не играли.",
      "{p:Did} they play?\nОни играли?"
     ],
     [
      "he, she, it",
      "She {r:didn't} play.\nОна не играла.",
      "{p:Did} she play?\nОна играла?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't watched TV.",
    "good": "I didn't watch TV.",
    "why": "После *didn't* — глагол без -ed."
   },
   {
    "bad": "Did she liked the film?",
    "good": "Did she like the film?",
    "why": "После *Did* — глагол без -ed."
   },
   {
    "bad": "Did you call Tom? — Yes, I called.",
    "good": "Did you call Tom? — Yes, I did.",
    "why": "В коротком ответе — *did / didn't*."
   }
  ],
  "remember": "*did* — уже прошлое, второй раз прошлое не нужно: {r:didn't} {b:watch}, {p:Did} you {b:watch}? — без -ed!",
  "note": "didn't = did not. Для he, she, it тоже *did / didn't* — никаких does и -s.",
  "examples": [
   {
    "en": "We didn't watch the film.",
    "ru": "Мы не смотрели фильм."
   },
   {
    "en": "Did you enjoy the party? — Yes, I did.",
    "ru": "Тебе понравился праздник? — Да."
   },
   {
    "en": "Did Tom visit the museum? — No, he didn't.",
    "ru": "Том ходил в музей? — Нет."
   },
   {
    "en": "She didn't like the cartoon.",
    "ru": "Ей не понравился мультфильм."
   },
   {
    "en": "Did they play tennis yesterday? — Yes, they did.",
    "ru": "Они играли в теннис вчера? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Не делал → *didn't + глагол*. Вопрос → *Did + кто + глагол*. После did глагол без -ed.",
   "items": [
    {
     "q": "I ___ the film. It was boring.",
     "opts": [
      {
       "t": "didn't like",
       "ok": true,
       "why": "Отрицание в прошлом: *didn't* + глагол без -ed."
      },
      {
       "t": "didn't liked",
       "why": "*didn't* уже показывает прошлое — глагол без -ed: *didn't like*."
      },
      {
       "t": "not liked",
       "why": "Отрицание в прошлом строим с помощником: *didn't like*."
      }
     ],
     "retry": {
      "q": "We ___ the museum. It was closed.",
      "opts": [
       {
        "t": "didn't visit",
        "ok": true,
        "why": "Отрицание в прошлом: *didn't* + глагол без -ed."
       },
       {
        "t": "didn't visited",
        "why": "*didn't* уже показывает прошлое — глагол без -ed: *didn't visit*."
       },
       {
        "t": "not visited",
        "why": "Отрицание в прошлом строим с помощником: *didn't visit*."
       }
      ]
     }
    },
    {
     "q": "___ you play football yesterday?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "*yesterday* — прошлое, вопрос начинаем с *Did*."
      },
      {
       "t": "Do",
       "why": "*Do* — для настоящего. *yesterday* — прошлое: *Did*."
      },
      {
       "t": "Were",
       "why": "*play* — обычный глагол, с ним вопрос строим через *Did*, а не were."
      }
     ],
     "retry": {
      "q": "___ your sister watch the cartoon last night?",
      "opts": [
       {
        "t": "Did",
        "ok": true,
        "why": "*last night* — прошлое, вопрос начинаем с *Did*."
       },
       {
        "t": "Does",
        "why": "*Does* — для настоящего. *last night* — прошлое: *Did*."
       },
       {
        "t": "Was",
        "why": "*watch* — обычный глагол, с ним вопрос строим через *Did*, а не was."
       }
      ]
     }
    },
    {
     "q": "Did she ___ her room?",
     "opts": [
      {
       "t": "tidy",
       "ok": true,
       "why": "После *Did* — глагол без изменений: *tidy*."
      },
      {
       "t": "tidied",
       "why": "*Did* уже показывает прошлое — глагол без -ed: *tidy*."
      },
      {
       "t": "tidies",
       "why": "После *Did* глагол без окончаний: *tidy*."
      }
     ],
     "retry": {
      "q": "Did they ___ the bus?",
      "opts": [
       {
        "t": "miss",
        "ok": true,
        "why": "После *Did* — глагол без изменений: *miss*."
       },
       {
        "t": "missed",
        "why": "*Did* уже показывает прошлое — глагол без -ed: *miss*."
       },
       {
        "t": "misses",
        "why": "После *Did* глагол без окончаний: *miss*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, что этого не было",
   "say": "Перепиши предложение целиком.",
   "hint": "Отрицание: *didn't* + глагол без -ed. Для всех одинаково — и для he, she.",
   "items": [
    {
     "src": "Kate watched a comedy.",
     "task": "Сделай отрицание.",
     "answers": [
      "Kate didn't watch a comedy.",
      "Kate did not watch a comedy."
     ],
     "why": "*didn't* + watch (без -ed).",
     "wrong": [
      {
       "a": [
        "Kate didn't watched a comedy."
       ],
       "why": "После *didn't* глагол без -ed: *didn't watch*."
      },
      {
       "a": [
        "Kate doesn't watch a comedy."
       ],
       "why": "*doesn't* — для настоящего. Это было в прошлом: *didn't watch*."
      }
     ],
     "other": "Поставь *didn't* перед глаголом, а сам глагол — без -ed.",
     "retry": {
      "src": "Tom played computer games.",
      "task": "Сделай отрицание.",
      "answers": [
       "Tom didn't play computer games.",
       "Tom did not play computer games."
      ],
      "why": "*didn't* + play (без -ed).",
      "wrong": [
       {
        "a": [
         "Tom didn't played computer games."
        ],
        "why": "После *didn't* глагол без -ed: *didn't play*."
       },
       {
        "a": [
         "Tom doesn't play computer games."
        ],
        "why": "*doesn't* — для настоящего. Это было в прошлом: *didn't play*."
       }
      ],
      "other": "Поставь *didn't* перед глаголом, а сам глагол — без -ed."
     }
    },
    {
     "src": "We visited the art gallery.",
     "task": "Сделай отрицание.",
     "answers": [
      "We didn't visit the art gallery.",
      "We did not visit the art gallery."
     ],
     "why": "*didn't* + visit (без -ed).",
     "wrong": [
      {
       "a": [
        "We didn't visited the art gallery."
       ],
       "why": "После *didn't* глагол без -ed: *didn't visit*."
      },
      {
       "a": [
        "We don't visit the art gallery."
       ],
       "why": "*don't* — для настоящего. Это было в прошлом: *didn't visit*."
      }
     ],
     "other": "Поставь *didn't* перед глаголом, а сам глагол — без -ed.",
     "retry": {
      "src": "They cleaned the classroom.",
      "task": "Сделай отрицание.",
      "answers": [
       "They didn't clean the classroom.",
       "They did not clean the classroom."
      ],
      "why": "*didn't* + clean (без -ed).",
      "wrong": [
       {
        "a": [
         "They didn't cleaned the classroom."
        ],
        "why": "После *didn't* глагол без -ed: *didn't clean*."
       },
       {
        "a": [
         "They don't clean the classroom."
        ],
        "why": "*don't* — для настоящего. Это было в прошлом: *didn't clean*."
       }
      ],
      "other": "Поставь *didn't* перед глаголом, а сам глагол — без -ed."
     }
    },
    {
     "src": "My dad cooked dinner.",
     "task": "Сделай отрицание.",
     "answers": [
      "My dad didn't cook dinner.",
      "My dad did not cook dinner."
     ],
     "why": "*didn't* + cook (без -ed).",
     "wrong": [
      {
       "a": [
        "My dad didn't cooked dinner."
       ],
       "why": "После *didn't* глагол без -ed: *didn't cook*."
      },
      {
       "a": [
        "My dad doesn't cook dinner."
       ],
       "why": "*doesn't* — для настоящего. Это было в прошлом: *didn't cook*."
      }
     ],
     "other": "Поставь *didn't* перед глаголом, а сам глагол — без -ed.",
     "retry": {
      "src": "She studied for the test.",
      "task": "Сделай отрицание.",
      "answers": [
       "She didn't study for the test.",
       "She did not study for the test."
      ],
      "why": "*didn't* + study (без -ed и без y → i).",
      "wrong": [
       {
        "a": [
         "She didn't studied for the test.",
         "She didn't studyed for the test."
        ],
        "why": "После *didn't* глагол в начальной форме: *didn't study*."
       },
       {
        "a": [
         "She doesn't study for the test."
        ],
        "why": "*doesn't* — для настоящего. Это было в прошлом: *didn't study*."
       }
      ],
      "other": "Поставь *didn't* перед глаголом, а сам глагол — без -ed."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и короткий ответ",
   "say": "Соедини вопрос с подходящим ответом.",
   "hint": "В коротком ответе — *did / didn't*. Спрашивают «you» — отвечаем *I*. Смотри, о ком вопрос: he, she, it, we, they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did you like the film, Ann?",
       "r": "Yes, I did.",
       "why": "Спрашивают Энн (you) — она отвечает про себя: *I did*."
      },
      {
       "l": "Did Tom call you?",
       "r": "No, he didn't.",
       "why": "Том — *he*: No, he *didn't*."
      },
      {
       "l": "Did your parents enjoy the trip?",
       "r": "Yes, they did.",
       "why": "Родители — *they*: Yes, they *did*."
      },
      {
       "l": "Did the film start at six?",
       "r": "No, it didn't.",
       "why": "Фильм — *it*: No, it *didn't*."
      },
      {
       "l": "Did Kate dance at the party?",
       "r": "Yes, she did.",
       "why": "Кейт — *she*: Yes, she *did*."
      },
      {
       "l": "Did you and Ben walk home?",
       "r": "No, we didn't.",
       "why": "Спрашивают про тебя и Бена — отвечаешь «мы»: No, we *didn't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did you watch the match, Sam?",
        "r": "No, I didn't.",
        "why": "Спрашивают Сэма (you) — он отвечает про себя: *I didn't*."
       },
       {
        "l": "Did Lucy visit her granny?",
        "r": "Yes, she did.",
        "why": "Люси — *she*: Yes, she *did*."
       },
       {
        "l": "Did the boys play tennis?",
        "r": "No, they didn't.",
        "why": "Мальчики — *they*: No, they *didn't*."
       },
       {
        "l": "Did it rain yesterday?",
        "r": "Yes, it did.",
        "why": "*it*: Yes, it *did*."
       },
       {
        "l": "Did your dad cook dinner?",
        "r": "No, he didn't.",
        "why": "Папа — *he*: No, he *didn't*."
       },
       {
        "l": "Did you and your sister help Mum?",
        "r": "Yes, we did.",
        "why": "Спрашивают про тебя и сестру — отвечаешь «мы»: Yes, we *did*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Напиши пропущенное: одно или два слова.",
   "hint": "Короткий ответ: *Yes, … did. / No, … didn't.* Отрицание: *didn't + глагол*. Вопрос начинается с *Did*.",
   "items": [
    {
     "q": "— Did you enjoy the party? — Yes, I ___.",
     "answers": [
      "did"
     ],
     "why": "Короткий ответ «да»: *Yes, I did.*",
     "wrong": [
      {
       "a": [
        "enjoyed"
       ],
       "why": "В коротком ответе сам глагол не повторяем — только *did*."
      },
      {
       "a": [
        "do"
       ],
       "why": "Вопрос о прошлом (Did) — и ответ *did*."
      }
     ],
     "other": "В коротком ответе повторяем помощника из вопроса.",
     "retry": {
      "q": "— Did they like the cake? — Yes, they ___.",
      "answers": [
       "did"
      ],
      "why": "Короткий ответ «да»: *Yes, they did.*",
      "wrong": [
       {
        "a": [
         "liked"
        ],
        "why": "В коротком ответе сам глагол не повторяем — только *did*."
       },
       {
        "a": [
         "do"
        ],
        "why": "Вопрос о прошлом (Did) — и ответ *did*."
       }
      ],
      "other": "В коротком ответе повторяем помощника из вопроса."
     }
    },
    {
     "q": "— Did Ben phone you? — No, he ___.",
     "answers": [
      "didn't",
      "did not"
     ],
     "why": "Короткий ответ «нет»: *No, he didn't.*",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "Вопрос о прошлом (Did) — ответ *didn't*."
      },
      {
       "a": [
        "did"
       ],
       "why": "Ответ начинается с No — нужно *didn't*."
      }
     ],
     "other": "Ответ «нет» на вопрос с Did.",
     "retry": {
      "q": "— Did your mum watch the film? — No, she ___.",
      "answers": [
       "didn't",
       "did not"
      ],
      "why": "Короткий ответ «нет»: *No, she didn't.*",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "Вопрос о прошлом (Did) — ответ *didn't*."
       },
       {
        "a": [
         "did"
        ],
        "why": "Ответ начинается с No — нужно *didn't*."
       }
      ],
      "other": "Ответ «нет» на вопрос с Did."
     }
    },
    {
     "q": "We ___ (not / play) tennis yesterday. It rained.",
     "answers": [
      "didn't play",
      "did not play"
     ],
     "why": "Отрицание в прошлом: *didn't play*.",
     "wrong": [
      {
       "a": [
        "didn't played",
        "did not played"
       ],
       "why": "После *didn't* глагол без -ed: *didn't play*."
      },
      {
       "a": [
        "don't play"
       ],
       "why": "*yesterday* — прошлое: *didn't play*."
      },
      {
       "a": [
        "not played"
       ],
       "why": "Отрицание в прошлом строим с помощником: *didn't play*."
      }
     ],
     "other": "Напиши два слова: didn't и глагол.",
     "retry": {
      "q": "I ___ (not / like) the cartoon. It was boring.",
      "answers": [
       "didn't like",
       "did not like"
      ],
      "why": "Отрицание в прошлом: *didn't like*.",
      "wrong": [
       {
        "a": [
         "didn't liked",
         "did not liked"
        ],
        "why": "После *didn't* глагол без -ed: *didn't like*."
       },
       {
        "a": [
         "don't like"
        ],
        "why": "Мультфильм был скучный — это прошлое: *didn't like*."
       },
       {
        "a": [
         "not liked"
        ],
        "why": "Отрицание в прошлом строим с помощником: *didn't like*."
       }
      ],
      "other": "Напиши два слова: didn't и глагол."
     }
    },
    {
     "q": "___ Kate help you yesterday?",
     "answers": [
      "Did"
     ],
     "why": "Вопрос о прошлом: *Did* Kate help…?",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "*Does* — для настоящего. *yesterday* — прошлое: *Did*."
      },
      {
       "a": [
        "Was"
       ],
       "why": "*help* — обычный глагол, вопрос строим через *Did*."
      }
     ],
     "other": "Каким словом начинается вопрос о прошлом?",
     "retry": {
      "q": "___ your friends visit you last week?",
      "answers": [
       "Did"
      ],
      "why": "Вопрос о прошлом: *Did* your friends visit…?",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "*Do* — для настоящего. *last week* — прошлое: *Did*."
       },
       {
        "a": [
         "Were"
        ],
        "why": "*visit* — обычный глагол, вопрос строим через *Did*."
       }
      ],
      "other": "Каким словом начинается вопрос о прошлом?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Расскажи, как было",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "После *Did* и *didn't* — глагол без -ed. Короткий ответ — *did / didn't*.",
   "items": [
    {
     "names": [
      "Ann",
      "Tom"
     ],
     "scene": "Энн расспрашивает Тома о поездке в океанариум.",
     "lines": [
      {
       "who": 0,
       "t": "Did you ___ the aquarium yesterday?",
       "opts": [
        {
         "t": "visit",
         "ok": true,
         "why": "После *Did* — глагол без -ed: *visit*."
        },
        {
         "t": "visited",
         "why": "*Did* уже показывает прошлое — глагол без -ed: *visit*."
        },
        {
         "t": "visits",
         "why": "После *Did* глагол без окончаний: *visit*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. It was great!",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Короткий ответ «да»: *Yes, I did.*"
        },
        {
         "t": "visited",
         "why": "В коротком ответе сам глагол не повторяем — только *did*."
        },
        {
         "t": "do",
         "why": "Вопрос был о прошлом (Did) — и ответ *did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ your brother enjoy it?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "Вопрос о прошлом: *Did* your brother enjoy…?"
        },
        {
         "t": "Does",
         "why": "*Does* — для настоящего. Поездка была вчера: *Did*."
        },
        {
         "t": "Was",
         "why": "*enjoy* — обычный глагол, вопрос строим через *Did*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___. He doesn't like fish!",
       "opts": [
        {
         "t": "didn't",
         "ok": true,
         "why": "Короткий ответ «нет» на вопрос с Did: *No, he didn't.*"
        },
        {
         "t": "wasn't",
         "why": "Вопрос был с *Did* — ответ *didn't*."
        },
        {
         "t": "doesn't",
         "why": "Вопрос о прошлом (Did) — ответ *didn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! Did you ___ home after that?",
       "opts": [
        {
         "t": "walk",
         "ok": true,
         "why": "После *Did* — глагол без -ed: *walk*."
        },
        {
         "t": "walked",
         "why": "*Did* уже показывает прошлое — глагол без -ed: *walk*."
        },
        {
         "t": "walks",
         "why": "После *Did* глагол без окончаний: *walk*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we didn't. It was too far!"
      }
     ],
     "why": "Did + глагол без -ed; ответы Yes, … did / No, … didn't.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Лили расспрашивает Макса о вчерашнем вечере.",
      "lines": [
       {
        "who": 0,
        "t": "Did you ___ the new cartoon last night?",
        "opts": [
         {
          "t": "watch",
          "ok": true,
          "why": "После *Did* — глагол без -ed: *watch*."
         },
         {
          "t": "watched",
          "why": "*Did* уже показывает прошлое — глагол без -ed: *watch*."
         },
         {
          "t": "watches",
          "why": "После *Did* глагол без окончаний: *watch*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. It was really funny!",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Короткий ответ «да»: *Yes, I did.*"
         },
         {
          "t": "watched",
          "why": "В коротком ответе сам глагол не повторяем — только *did*."
         },
         {
          "t": "do",
          "why": "Вопрос был о прошлом (Did) — и ответ *did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ your sister like it?",
        "opts": [
         {
          "t": "Did",
          "ok": true,
          "why": "Вопрос о прошлом: *Did* your sister like…?"
         },
         {
          "t": "Does",
          "why": "*Does* — для настоящего. Мультфильм смотрели вчера: *Did*."
         },
         {
          "t": "Was",
          "why": "*like* — обычный глагол, вопрос строим через *Did*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She wanted a scary film!",
        "opts": [
         {
          "t": "didn't",
          "ok": true,
          "why": "Короткий ответ «нет» на вопрос с Did: *No, she didn't.*"
         },
         {
          "t": "wasn't",
          "why": "Вопрос был с *Did* — ответ *didn't*."
         },
         {
          "t": "doesn't",
          "why": "Вопрос о прошлом (Did) — ответ *didn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you ___ your homework after the film?",
        "opts": [
         {
          "t": "finish",
          "ok": true,
          "why": "После *Did* — глагол без -ed: *finish*."
         },
         {
          "t": "finished",
          "why": "*Did* уже показывает прошлое — глагол без -ed: *finish*."
         },
         {
          "t": "finishes",
          "why": "После *Did* глагол без окончаний: *finish*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oops! No, I didn't."
       }
      ],
      "why": "Did + глагол без -ed; ответы Yes, … did / No, … didn't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Вопрос: *Did* + кто + глагол без -ed. Отрицание: кто + *didn't* + глагол без -ed.",
   "items": [
    {
     "ru": "Ты смотрел футбольный матч вчера?",
     "words": [
      "did",
      "you",
      "watch",
      "the",
      "football",
      "match",
      "yesterday"
     ],
     "extra": [
      "watched"
     ],
     "answer": "Did you watch the football match yesterday?",
     "why": "Did + you + watch (без -ed).",
     "wrong": [
      {
       "a": "you did watch the football match yesterday",
       "why": "В вопросе *Did* стоит на первом месте."
      }
     ],
     "extraWhy": {
      "watched": "После *Did* — глагол без -ed: *watch*."
     },
     "retry": {
      "ru": "Твой брат помог тебе вчера?",
      "words": [
       "did",
       "your",
       "brother",
       "help",
       "you",
       "yesterday"
      ],
      "extra": [
       "helped"
      ],
      "answer": "Did your brother help you yesterday?",
      "why": "Did + your brother + help (без -ed).",
      "wrong": [
       {
        "a": "your brother did help you yesterday",
        "why": "В вопросе *Did* стоит на первом месте."
       }
      ],
      "extraWhy": {
       "helped": "После *Did* — глагол без -ed: *help*."
      }
     }
    },
    {
     "ru": "Она не позвонила мне в прошлую пятницу.",
     "words": [
      "she",
      "didn't",
      "call",
      "me",
      "last",
      "Friday"
     ],
     "extra": [
      "called"
     ],
     "answer": "She didn't call me last Friday.",
     "alt": [
      "Last Friday she didn't call me."
     ],
     "why": "didn't + call (без -ed).",
     "extraWhy": {
      "called": "После *didn't* — глагол без -ed: *call*."
     },
     "retry": {
      "ru": "Мы не играли в теннис в прошлое воскресенье.",
      "words": [
       "we",
       "didn't",
       "play",
       "tennis",
       "last",
       "Sunday"
      ],
      "extra": [
       "played"
      ],
      "answer": "We didn't play tennis last Sunday.",
      "alt": [
       "Last Sunday we didn't play tennis."
      ],
      "why": "didn't + play (без -ed).",
      "extraWhy": {
       "played": "После *didn't* — глагол без -ed: *play*."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Задай вопрос",
   "say": "Перепиши предложение вопросом.",
   "hint": "Вопрос: *Did* + кто + глагол без -ed + остальное.",
   "items": [
    {
     "src": "Lucy liked the film.",
     "task": "Задай вопрос.",
     "answers": [
      "Did Lucy like the film?"
     ],
     "why": "Did + Lucy + like (без -d).",
     "wrong": [
      {
       "a": [
        "Did Lucy liked the film?"
       ],
       "why": "После *Did* глагол без -ed: *like*."
      },
      {
       "a": [
        "Does Lucy like the film?"
       ],
       "why": "*Does* — для настоящего. Это было в прошлом: *Did*."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол без -ed.",
     "retry": {
      "src": "Tom phoned his granny.",
      "task": "Задай вопрос.",
      "answers": [
       "Did Tom phone his granny?"
      ],
      "why": "Did + Tom + phone (без -d).",
      "wrong": [
       {
        "a": [
         "Did Tom phoned his granny?"
        ],
        "why": "После *Did* глагол без -ed: *phone*."
       },
       {
        "a": [
         "Does Tom phone his granny?"
        ],
        "why": "*Does* — для настоящего. Это было в прошлом: *Did*."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол без -ed."
     }
    },
    {
     "src": "They walked to the park.",
     "task": "Задай вопрос.",
     "answers": [
      "Did they walk to the park?"
     ],
     "why": "Did + they + walk (без -ed).",
     "wrong": [
      {
       "a": [
        "Did they walked to the park?"
       ],
       "why": "После *Did* глагол без -ed: *walk*."
      },
      {
       "a": [
        "They walked to the park?"
       ],
       "why": "В вопросе нужен помощник *Did* в начале."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол без -ed.",
     "retry": {
      "src": "Your friends played basketball.",
      "task": "Задай вопрос.",
      "answers": [
       "Did your friends play basketball?"
      ],
      "why": "Did + your friends + play (без -ed).",
      "wrong": [
       {
        "a": [
         "Did your friends played basketball?"
        ],
        "why": "После *Did* глагол без -ed: *play*."
       },
       {
        "a": [
         "Your friends played basketball?"
        ],
        "why": "В вопросе нужен помощник *Did* в начале."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол без -ed."
     }
    },
    {
     "src": "You enjoyed the party.",
     "task": "Задай вопрос.",
     "answers": [
      "Did you enjoy the party?"
     ],
     "why": "Did + you + enjoy (без -ed).",
     "wrong": [
      {
       "a": [
        "Did you enjoyed the party?"
       ],
       "why": "После *Did* глагол без -ed: *enjoy*."
      },
      {
       "a": [
        "Do you enjoy the party?"
       ],
       "why": "*Do* — для настоящего. Это было в прошлом: *Did*."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол без -ed.",
     "retry": {
      "src": "Mum baked a cake.",
      "task": "Задай вопрос.",
      "answers": [
       "Did Mum bake a cake?"
      ],
      "why": "Did + Mum + bake (без -d).",
      "wrong": [
       {
        "a": [
         "Did Mum baked a cake?"
        ],
        "why": "После *Did* глагол без -ed: *bake*."
       },
       {
        "a": [
         "Does Mum bake a cake?"
        ],
        "why": "*Does* — для настоящего. Это было в прошлом: *Did*."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол без -ed."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "После *did / didn't* — глагол без -ed. В коротком ответе — *did / didn't*, а не сам глагол.",
   "items": [
    {
     "s": "I didn't watched the cartoon.",
     "bad": 2,
     "fix": [
      "watch"
     ],
     "why": "После *didn't* — глагол без -ed: *watch*.",
     "wrong": [
      {
       "a": [
        "watches"
       ],
       "why": "После *didn't* глагол без окончаний: *watch*."
      }
     ],
     "pick": {
      "1": "*didn't* — верно: так строим отрицание в прошлом."
     },
     "retry": {
      "s": "We didn't visited Granny last week.",
      "bad": 2,
      "fix": [
       "visit"
      ],
      "why": "После *didn't* — глагол без -ed: *visit*.",
      "wrong": [
       {
        "a": [
         "visits"
        ],
        "why": "После *didn't* глагол без окончаний: *visit*."
       }
      ],
      "pick": {
       "1": "*didn't* — верно: так строим отрицание в прошлом."
      }
     }
    },
    {
     "s": "Did she liked the present?",
     "bad": 2,
     "fix": [
      "like"
     ],
     "why": "После *Did* — глагол без -ed: *like*.",
     "wrong": [
      {
       "a": [
        "likes"
       ],
       "why": "После *Did* глагол без окончаний: *like*."
      }
     ],
     "pick": {
      "0": "*Did* — верно: вопрос о прошлом начинается с Did."
     },
     "retry": {
      "s": "Did you enjoyed the trip?",
      "bad": 2,
      "fix": [
       "enjoy"
      ],
      "why": "После *Did* — глагол без -ed: *enjoy*.",
      "wrong": [
       {
        "a": [
         "enjoys"
        ],
        "why": "После *Did* глагол без окончаний: *enjoy*."
       }
      ],
      "pick": {
       "0": "*Did* — верно: вопрос о прошлом начинается с Did."
      }
     }
    },
    {
     "s": "Did you call Tom? — Yes, I called.",
     "bad": 7,
     "fix": [
      "did"
     ],
     "why": "В коротком ответе — *did*: Yes, I did.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Вопрос о прошлом (Did) — и ответ *did*."
      }
     ],
     "pick": {
      "2": "*call* — верно: после Did глагол без -ed."
     },
     "retry": {
      "s": "Did they help you? — No, they don't.",
      "bad": 7,
      "fix": [
       "didn't",
       "did not"
      ],
      "why": "Вопрос о прошлом (Did) — ответ *didn't*.",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "Ответ начинается с No — нужно *didn't*."
       }
      ],
      "pick": {
       "2": "*help* — верно: после Did глагол без -ed."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После *Did / didn't* — глагол без -ed. О прошлом — *Did*, а не Do / Does.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Did you like the film?",
       "ok": true,
       "why": "Здесь всё верно: Did + you + like.",
       "brief": "Did + глагол без -ed."
      },
      {
       "s": "She didn't cleaned her room.",
       "ok": false,
       "why": "После *didn't* — без -ed: She didn't *clean* her room.",
       "brief": "didn't clean."
      },
      {
       "s": "Did they play tennis? — Yes, they did.",
       "ok": true,
       "why": "Здесь всё верно: короткий ответ *Yes, they did*.",
       "brief": "Yes, they did."
      },
      {
       "s": "Do you visit Granny last Sunday?",
       "ok": false,
       "why": "*last Sunday* — прошлое: *Did* you visit Granny last Sunday?",
       "brief": "прошлое → Did."
      },
      {
       "s": "We didn't walk to school yesterday.",
       "ok": true,
       "why": "Здесь всё верно: didn't + walk.",
       "brief": "didn't walk."
      },
      {
       "s": "Did Tom phoned you?",
       "ok": false,
       "why": "После *Did* — без -ed: Did Tom *phone* you?",
       "brief": "Did … phone."
      }
     ],
     "why": "did / didn't + глагол без -ed; короткие ответы — did / didn't.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Did your dad cook dinner?",
        "ok": true,
        "why": "Здесь всё верно: Did + your dad + cook.",
        "brief": "Did + глагол без -ed."
       },
       {
        "s": "I didn't liked the cartoon.",
        "ok": false,
        "why": "После *didn't* — без -ed: I didn't *like* the cartoon.",
        "brief": "didn't like."
       },
       {
        "s": "Did she call you? — No, she didn't.",
        "ok": true,
        "why": "Здесь всё верно: короткий ответ *No, she didn't*.",
        "brief": "No, she didn't."
       },
       {
        "s": "Does he watch the match last night?",
        "ok": false,
        "why": "*last night* — прошлое: *Did* he watch the match last night?",
        "brief": "прошлое → Did."
       },
       {
        "s": "They didn't play football yesterday.",
        "ok": true,
        "why": "Здесь всё верно: didn't + play.",
        "brief": "didn't play."
       },
       {
        "s": "Did you tidied your room?",
        "ok": false,
        "why": "После *Did* — без -ed: Did you *tidy* your room?",
        "brief": "Did … tidy."
       }
      ],
      "why": "did / didn't + глагол без -ed; короткие ответы — did / didn't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "На вопрос с *Did* отвечаем *Yes, … did* или *No, … didn't*.",
   "items": [
    {
     "q": "Это короткие ответы на вопросы с *Did*. Какой ответ с ошибкой?",
     "cards": [
      {
       "t": "Yes, I did.",
       "why": "Верно: *Yes, I did.* Подходит."
      },
      {
       "t": "No, she didn't.",
       "why": "Верно: *No, she didn't.* Подходит."
      },
      {
       "t": "Yes, they did.",
       "why": "Верно: *Yes, they did.* Подходит."
      },
      {
       "t": "No, he doesn't.",
       "ok": true,
       "why": "*doesn't* — для настоящего. На вопрос с Did: *No, he didn't.* Это лишнее."
      }
     ],
     "why": "На Did …? — Yes, … did / No, … didn't.",
     "retry": {
      "q": "Это короткие ответы на вопросы с *Did*. Какой ответ с ошибкой?",
      "cards": [
       {
        "t": "Yes, we did.",
        "why": "Верно: *Yes, we did.* Подходит."
       },
       {
        "t": "No, it didn't.",
        "why": "Верно: *No, it didn't.* Подходит."
       },
       {
        "t": "No, I didn't.",
        "why": "Верно: *No, I didn't.* Подходит."
       },
       {
        "t": "Yes, he played.",
        "ok": true,
        "why": "В коротком ответе сам глагол не повторяем: *Yes, he did.* Это лишнее."
       }
      ],
      "why": "На Did …? — Yes, … did / No, … didn't."
     }
    }
   ]
  }
 ]
};
