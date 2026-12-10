/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-past-simple-regular-questions",
 "grade": 6,
 "group": "10+",
 "module": "Module 7 · Now and then",
 "topic": "Past Simple",
 "title": "Past Simple: didn't и Did…?",
 "memo": {
  "rule": "«Не делал» и «делал?» о прошлом строим с помощником *did* — он один для всех и уже показывает прошлое. Поэтому глагол после него *без -ed*.",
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
     "We {r:didn't} {b:travel} by plane.\nМы не летали на самолёте."
    ],
    [
     "{p:Вопрос}",
     "{p:Did} + кто + глагол?",
     "{p:Did} you {b:enjoy} the trip?\nТебе понравилась поездка?"
    ],
    [
     "{g:Да}",
     "Yes, кто + {g:did}.",
     "Yes, I {g:did}.\nДа."
    ],
    [
     "{r:Нет}",
     "No, кто + {r:didn't}.",
     "No, she {r:didn't}.\nНет."
    ]
   ]
  },
  "tables": [
   {
    "title": "-ed только в утверждении",
    "head": [
     "Делал",
     "Не делал",
     "Делал?"
    ],
    "rows": [
     [
      "He play{o:ed}.\nОн играл.",
      "He {r:didn't} {b:play}.\nОн не играл.",
      "{p:Did} he {b:play}?\nОн играл?"
     ],
     [
      "They travel{o:led}.\nОни ездили.",
      "They {r:didn't} {b:travel}.\nОни не ездили.",
      "{p:Did} they {b:travel}?\nОни ездили?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She didn't tidied her room.",
    "good": "She didn't tidy her room.",
    "why": "После *didn't* — глагол без -ed."
   },
   {
    "bad": "Do you visit Granny last Sunday?",
    "good": "Did you visit Granny last Sunday?",
    "why": "О прошлом спрашиваем с *Did*."
   },
   {
    "bad": "Did you call Ben? — Yes, I called.",
    "good": "Did you call Ben? — Yes, I did.",
    "why": "В коротком ответе — *did / didn't*."
   }
  ],
  "remember": "Прошлое показываем *один раз*: или окончанием (I play{o:ed}), или словом did (I {r:didn't} play, {p:Did} you play?). Вместе — никогда!",
  "note": "didn't = did not. Для he, she, it тоже *did / didn't* — никаких does и -s.",
  "examples": [
   {
    "en": "People didn't watch TV a hundred years ago.",
    "ru": "Сто лет назад люди не смотрели телевизор."
   },
   {
    "en": "Did your grandad play football at school? — Yes, he did.",
    "ru": "Твой дедушка играл в футбол в школе? — Да."
   },
   {
    "en": "We didn't stay at home last weekend.",
    "ru": "В прошлые выходные мы не сидели дома."
   },
   {
    "en": "Did they travel by train? — No, they didn't.",
    "ru": "Они ехали на поезде? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "«Не делал» — *didn't* + глагол. Вопрос — *Did* + кто + глагол. После did глагол всегда без -ed.",
   "items": [
    {
     "q": "My grandma ___ a mobile phone when she was a girl.",
     "opts": [
      {
       "t": "didn't use",
       "ok": true,
       "why": "Отрицание в прошлом: *didn't* + глагол без -ed — *didn't use*."
      },
      {
       "t": "didn't used",
       "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *use*."
      },
      {
       "t": "not used",
       "why": "Отрицание в прошлом строим с помощником: *didn't use*. Просто not перед глаголом не ставят."
      }
     ],
     "retry": {
      "q": "Fifty years ago children ___ computers at school.",
      "opts": [
       {
        "t": "didn't use",
        "ok": true,
        "why": "Отрицание в прошлом: *didn't* + глагол без -ed — *didn't use*."
       },
       {
        "t": "didn't used",
        "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *use*."
       },
       {
        "t": "not used",
        "why": "Отрицание в прошлом строим с помощником: *didn't use*. Просто not перед глаголом не ставят."
       }
      ]
     }
    },
    {
     "q": "___ people travel by plane a hundred years ago?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "Вопрос о прошлом (a hundred years ago) начинаем с *Did*."
      },
      {
       "t": "Do",
       "why": "*Do* — для настоящего. Здесь a hundred years ago — прошлое, нужен *Did*."
      },
      {
       "t": "Were",
       "why": "*travel* — обычный глагол, вопрос с ним строим через *Did*: Did people travel…?"
      }
     ],
     "retry": {
      "q": "___ your parents watch cartoons when they were young?",
      "opts": [
       {
        "t": "Did",
        "ok": true,
        "why": "Вопрос о прошлом (when they were young) начинаем с *Did*."
       },
       {
        "t": "Do",
        "why": "*Do* — для настоящего. Здесь речь о детстве родителей — прошлое, нужен *Did*."
       },
       {
        "t": "Were",
        "why": "*watch* — обычный глагол, вопрос с ним строим через *Did*: Did your parents watch…?"
       }
      ]
     }
    },
    {
     "q": "Did Steve ___ his room yesterday?",
     "opts": [
      {
       "t": "tidy",
       "ok": true,
       "why": "*Did* уже показывает прошлое — глагол после него без -ed: *tidy*."
      },
      {
       "t": "tidied",
       "why": "*Did* уже показывает прошлое — глагол после него без -ed: *tidy*."
      },
      {
       "t": "tidies",
       "why": "После *Did* глагол без окончаний: *tidy*. -ies — для настоящего времени (he tidies)."
      }
     ],
     "retry": {
      "q": "Did Lucy ___ for her test last night?",
      "opts": [
       {
        "t": "study",
        "ok": true,
        "why": "*Did* уже показывает прошлое — глагол после него без -ed: *study*."
       },
       {
        "t": "studied",
        "why": "*Did* уже показывает прошлое — глагол после него без -ed: *study*."
       },
       {
        "t": "studies",
        "why": "После *Did* глагол без окончаний: *study*. -ies — для настоящего времени (she studies)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и короткий ответ",
   "say": "Соедини вопрос с подходящим ответом.",
   "hint": "В коротком ответе — *did* или *didn't*, сам глагол не повторяем. Смотри, о ком вопрос: you → I, Ann → she, my parents → they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did you visit the museum, Kate?",
       "r": "Yes, I did.",
       "why": "Спрашивают Кейт (you) — она отвечает про себя: Yes, *I did*."
      },
      {
       "l": "Did Mark phone you last night?",
       "r": "No, he didn't.",
       "why": "Марк — *he*: No, *he didn't*."
      },
      {
       "l": "Did the boys enjoy the match?",
       "r": "Yes, they did.",
       "why": "Мальчики — *they*: Yes, *they did*."
      },
      {
       "l": "Did Granny live in a village?",
       "r": "Yes, she did.",
       "why": "Бабушка — *she*: Yes, *she did*."
      },
      {
       "l": "Did the film start on time?",
       "r": "No, it didn't.",
       "why": "Фильм — *it*: No, *it didn't*."
      },
      {
       "l": "Did you and Jack walk to school?",
       "r": "No, we didn't.",
       "why": "Спрашивают про тебя и Джека — отвечаешь «мы»: No, *we didn't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did you finish your project, Ben?",
        "r": "No, I didn't.",
        "why": "Спрашивают Бена (you) — он отвечает про себя: No, *I didn't*."
       },
       {
        "l": "Did Emma help her mum?",
        "r": "Yes, she did.",
        "why": "Эмма — *she*: Yes, *she did*."
       },
       {
        "l": "Did your cousins stay with you?",
        "r": "No, they didn't.",
        "why": "Двоюродные братья и сёстры — *they*: No, *they didn't*."
       },
       {
        "l": "Did Grandad work in a factory?",
        "r": "Yes, he did.",
        "why": "Дедушка — *he*: Yes, *he did*."
       },
       {
        "l": "Did it snow last night?",
        "r": "Yes, it did.",
        "why": "*it* — Yes, *it did*."
       },
       {
        "l": "Did you and Lucy clean the classroom?",
        "r": "No, we didn't.",
        "why": "Спрашивают про тебя и Люси — отвечаешь «мы»: No, *we didn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Так было раньше? Нет!",
   "say": "Перепиши предложение в отрицательной форме.",
   "hint": "Отрицание: *didn't* + глагол без -ed. Для всех лиц одинаково — и для he, she.",
   "items": [
    {
     "src": "People used computers in 1900.",
     "task": "Сделай отрицание.",
     "answers": [
      "People didn't use computers in 1900.",
      "People did not use computers in 1900."
     ],
     "why": "*didn't* + use — без -ed: прошлое уже показывает didn't.",
     "wrong": [
      {
       "a": [
        "People didn't used computers in 1900."
       ],
       "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *use*."
      },
      {
       "a": [
        "People don't use computers in 1900."
       ],
       "why": "*don't* — для настоящего. В 1900 году — прошлое: *didn't use*."
      }
     ],
     "other": "Поставь *didn't* перед глаголом, а сам глагол напиши без -ed.",
     "retry": {
      "src": "Children played computer games in 1920.",
      "task": "Сделай отрицание.",
      "answers": [
       "Children didn't play computer games in 1920.",
       "Children did not play computer games in 1920."
      ],
      "why": "*didn't* + play — без -ed: прошлое уже показывает didn't.",
      "wrong": [
       {
        "a": [
         "Children didn't played computer games in 1920."
        ],
        "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *play*."
       },
       {
        "a": [
         "Children don't play computer games in 1920."
        ],
        "why": "*don't* — для настоящего. В 1920 году — прошлое: *didn't play*."
       }
      ],
      "other": "Поставь *didn't* перед глаголом, а сам глагол напиши без -ed."
     }
    },
    {
     "src": "My grandad travelled by plane.",
     "task": "Сделай отрицание.",
     "answers": [
      "My grandad didn't travel by plane.",
      "My grandad did not travel by plane."
     ],
     "why": "*didn't* + travel — без -ed: прошлое уже показывает didn't.",
     "wrong": [
      {
       "a": [
        "My grandad didn't travelled by plane."
       ],
       "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *travel*."
      },
      {
       "a": [
        "My grandad doesn't travel by plane."
       ],
       "why": "*doesn't* — для настоящего. Здесь речь о прошлом: *didn't travel*."
      }
     ],
     "other": "Поставь *didn't* перед глаголом, а сам глагол напиши без -ed.",
     "retry": {
      "src": "Lisa phoned her aunt.",
      "task": "Сделай отрицание.",
      "answers": [
       "Lisa didn't phone her aunt.",
       "Lisa did not phone her aunt."
      ],
      "why": "*didn't* + phone — без -ed: прошлое уже показывает didn't.",
      "wrong": [
       {
        "a": [
         "Lisa didn't phoned her aunt."
        ],
        "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *phone*."
       },
       {
        "a": [
         "Lisa doesn't phone her aunt."
        ],
        "why": "*doesn't* — для настоящего. Здесь речь о прошлом: *didn't phone*."
       }
      ],
      "other": "Поставь *didn't* перед глаголом, а сам глагол напиши без -ed."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как жила бабушка?",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "После *Did* и *didn't* — глагол без -ed. Короткий ответ — *Yes, … did / No, … didn't*.",
   "items": [
    {
     "names": [
      "Ann",
      "Granny"
     ],
     "scene": "Энн готовит проект «Тогда и сейчас» и расспрашивает бабушку о её детстве.",
     "lines": [
      {
       "who": 0,
       "t": "Granny, did you ___ a TV when you were ten?",
       "opts": [
        {
         "t": "have",
         "why": "*Did* уже показывает прошлое — глагол после него без -ed: *have*.",
         "ok": true
        },
        {
         "t": "had",
         "why": "*Did* уже показывает прошлое — после него начальная форма: *have*, а не had."
        },
        {
         "t": "has",
         "why": "После *Did* глагол без окончаний: *have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we ___. But we listened to the radio every evening.",
       "opts": [
        {
         "t": "didn't",
         "why": "Короткий ответ «нет» на вопрос с Did: *No, we didn't*.",
         "ok": true
        },
        {
         "t": "weren't",
         "why": "Вопрос был с *Did* — и ответ с *didn't*: No, we didn't."
        },
        {
         "t": "don't",
         "why": "Речь о прошлом — ответ *didn't*. don't — для настоящего."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ you walk to school?",
       "opts": [
        {
         "t": "Did",
         "why": "Вопрос о прошлом начинаем с *Did*.",
         "ok": true
        },
        {
         "t": "Do",
         "why": "*Do* — для настоящего. Бабушка рассказывает о детстве: *Did*."
        },
        {
         "t": "Were",
         "why": "*walk* — обычный глагол, вопрос строим через *Did*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. It was two kilometres!",
       "opts": [
        {
         "t": "did",
         "why": "Короткий ответ «да»: *Yes, I did*.",
         "ok": true
        },
        {
         "t": "walked",
         "why": "В коротком ответе сам глагол не повторяем — только *did*."
        },
        {
         "t": "was",
         "why": "Вопрос был с *Did* — и ответ *Yes, I did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And did your friends ___ computer games?",
       "opts": [
        {
         "t": "play",
         "why": "*Did* уже показывает прошлое — глагол после него без -ed: *play*.",
         "ok": true
        },
        {
         "t": "played",
         "why": "*Did* уже показывает прошлое — глагол после него без -ed: *play*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Computer games? No, they didn't! We played in the street."
      }
     ],
     "why": "Did / didn't + глагол без -ed; короткие ответы — Yes, … did / No, … didn't.",
     "retry": {
      "names": [
       "Jack",
       "Grandad"
      ],
      "scene": "Джек расспрашивает дедушку о его школьных годах.",
      "lines": [
       {
        "who": 0,
        "t": "Grandad, did you ___ English at school?",
        "opts": [
         {
          "t": "study",
          "why": "*Did* уже показывает прошлое — глагол после него без -ed: *study*.",
          "ok": true
         },
         {
          "t": "studied",
          "why": "*Did* уже показывает прошлое — глагол после него без -ed: *study*."
         },
         {
          "t": "studies",
          "why": "После *Did* глагол без окончаний: *study*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___. We learned German.",
        "opts": [
         {
          "t": "didn't",
          "why": "Короткий ответ «нет» на вопрос с Did: *No, I didn't*.",
          "ok": true
         },
         {
          "t": "wasn't",
          "why": "Вопрос был с *Did* — и ответ с *didn't*: No, I didn't."
         },
         {
          "t": "don't",
          "why": "Речь о прошлом — ответ *didn't*. don't — для настоящего."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ you like your teachers?",
        "opts": [
         {
          "t": "Did",
          "why": "Вопрос о прошлом начинаем с *Did*.",
          "ok": true
         },
         {
          "t": "Do",
          "why": "*Do* — для настоящего. Дедушка рассказывает о школе в детстве: *Did*."
         },
         {
          "t": "Were",
          "why": "*like* — обычный глагол, вопрос строим через *Did*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. They were very kind.",
        "opts": [
         {
          "t": "did",
          "why": "Короткий ответ «да»: *Yes, I did*.",
          "ok": true
         },
         {
          "t": "liked",
          "why": "В коротком ответе сам глагол не повторяем — только *did*."
         },
         {
          "t": "was",
          "why": "Вопрос был с *Did* — и ответ *Yes, I did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And did you ___ in the school football team?",
        "opts": [
         {
          "t": "play",
          "why": "*Did* уже показывает прошлое — глагол после него без -ed: *play*.",
          "ok": true
         },
         {
          "t": "played",
          "why": "*Did* уже показывает прошлое — глагол после него без -ed: *play*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course I did! I was the captain."
       }
      ],
      "why": "Did / didn't + глагол без -ed; короткие ответы — Yes, … did / No, … didn't."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Впиши одно слово: did, didn't или глагол в нужной форме.",
   "hint": "Короткий ответ: *Yes, … did / No, … didn't*. После did / didn't — глагол без -ed.",
   "items": [
    {
     "q": "— Did you enjoy the school trip? — Yes, I ___.",
     "answers": [
      "did"
     ],
     "why": "Короткий ответ «да»: *Yes, I did*.",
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
      "q": "— Did Kate like the museum? — Yes, she ___.",
      "answers": [
       "did"
      ],
      "why": "Короткий ответ «да»: *Yes, she did*.",
      "wrong": [
       {
        "a": [
         "liked"
        ],
        "why": "В коротком ответе сам глагол не повторяем — только *did*."
       },
       {
        "a": [
         "does"
        ],
        "why": "Вопрос о прошлом (Did) — и ответ *did*."
       }
      ],
      "other": "В коротком ответе повторяем помощника из вопроса."
     }
    },
    {
     "q": "— Did the boys stay at the camp? — No, they ___.",
     "answers": [
      "didn't",
      "did not"
     ],
     "why": "Короткий ответ «нет»: *No, they didn't*.",
     "wrong": [
      {
       "a": [
        "did"
       ],
       "why": "Ответ начинается с No — нужно отрицание: *didn't*."
      },
      {
       "a": [
        "weren't"
       ],
       "why": "Вопрос был с *Did* — и ответ с *didn't*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "Вопрос о прошлом — ответ *didn't*. don't — для настоящего."
      }
     ],
     "other": "No → отрицательная форма помощника из вопроса.",
     "retry": {
      "q": "— Did your dad cook dinner? — No, he ___.",
      "answers": [
       "didn't",
       "did not"
      ],
      "why": "Короткий ответ «нет»: *No, he didn't*.",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "Ответ начинается с No — нужно отрицание: *didn't*."
       },
       {
        "a": [
         "doesn't"
        ],
        "why": "Вопрос о прошлом — ответ *didn't*. doesn't — для настоящего."
       },
       {
        "a": [
         "wasn't"
        ],
        "why": "Вопрос был с *Did* — и ответ с *didn't*."
       }
      ],
      "other": "No → отрицательная форма помощника из вопроса."
     }
    },
    {
     "q": "We didn't ___ (travel) by train. We went by bus.",
     "answers": [
      "travel"
     ],
     "why": "После *didn't* — глагол без -ed: *travel*.",
     "wrong": [
      {
       "a": [
        "travelled",
        "traveled"
       ],
       "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *travel*."
      }
     ],
     "other": "Глагол после didn't — в начальной форме.",
     "retry": {
      "q": "Tom didn't ___ (carry) his bag. His dad carried it.",
      "answers": [
       "carry"
      ],
      "why": "После *didn't* — глагол без -ed: *carry*.",
      "wrong": [
       {
        "a": [
         "carried"
        ],
        "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *carry*."
       }
      ],
      "other": "Глагол после didn't — в начальной форме."
     }
    },
    {
     "q": "Did Emma ___ (dance) at the party?",
     "answers": [
      "dance"
     ],
     "why": "После *Did* — глагол без -ed: *dance*.",
     "wrong": [
      {
       "a": [
        "danced"
       ],
       "why": "*Did* уже показывает прошлое — глагол после него без -ed: *dance*."
      },
      {
       "a": [
        "dances"
       ],
       "why": "После *Did* глагол без окончаний: *dance*."
      }
     ],
     "other": "Глагол после Did — в начальной форме.",
     "retry": {
      "q": "Did the children ___ (enjoy) the concert?",
      "answers": [
       "enjoy"
      ],
      "why": "После *Did* — глагол без -ed: *enjoy*.",
      "wrong": [
       {
        "a": [
         "enjoyed"
        ],
        "why": "*Did* уже показывает прошлое — глагол после него без -ed: *enjoy*."
       },
       {
        "a": [
         "enjoys"
        ],
        "why": "После *Did* глагол без окончаний: *enjoy*."
       }
      ],
      "other": "Глагол после Did — в начальной форме."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "С окончанием или без?",
   "hint": "Если перед глаголом стоит *did* или *didn't*, глагол без -ed. Если помощника нет — прошлое показывает окончание -ed.",
   "items": [
    {
     "text": "Last summer Ann stayed with her grandparents in a village. She didn't watch TV and she didn't play computer games. Did she enjoy it? Yes! She helped Grandad in the garden and walked in the forest every day.",
     "ok": [
      12,
      17,
      22
     ],
     "notes": {
      "3": "*stayed* — утверждение без did, поэтому с -ed. Этот глагол не отмечаем.",
      "12": "*didn't watch* — после didn't глагол без -ed.",
      "17": "*didn't play* — после didn't глагол без -ed.",
      "22": "*Did she enjoy* — после Did глагол без -ed.",
      "26": "*helped* — утверждение без did, поэтому с -ed. Не отмечаем.",
      "32": "*walked* — утверждение без did, поэтому с -ed. Не отмечаем."
     },
     "task": "Нажми на все глаголы, перед которыми стоит *did* или *didn't*.",
     "why": "После did / didn't глагол без -ed (didn't watch, Did she enjoy), а в утверждении — с -ed (stayed, helped).",
     "retry": {
      "text": "On Saturday Ben's class visited the History Museum. They didn't walk there. They travelled by bus. Did Ben like the old toys? No, he didn't like them, but he loved the old trains!",
      "ok": [
       10,
       18,
       25
      ],
      "notes": {
       "4": "*visited* — утверждение без did, поэтому с -ed. Не отмечаем.",
       "10": "*didn't walk* — после didn't глагол без -ed.",
       "13": "*travelled* — утверждение без did, поэтому с -ed. Не отмечаем.",
       "18": "*Did Ben like* — после Did глагол без -ed.",
       "25": "*didn't like* — после didn't глагол без -ed.",
       "29": "*loved* — утверждение без did, поэтому с -d. Не отмечаем."
      },
      "task": "Нажми на все глаголы, перед которыми стоит *did* или *didn't*.",
      "why": "После did / didn't глагол без -ed (didn't walk, Did Ben like), а в утверждении — с -ed (visited, travelled)."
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
     "ru": "Твоя мама жила в Лондоне?",
     "words": [
      "did",
      "your",
      "mum",
      "live",
      "in",
      "London"
     ],
     "extra": [
      "lived"
     ],
     "answer": "Did your mum live in London?",
     "why": "Did + your mum + live (без -d).",
     "wrong": [
      {
       "a": "your mum did live in London",
       "why": "В вопросе *Did* стоит на первом месте: Did your mum live…?"
      }
     ],
     "extraWhy": {
      "lived": "После *Did* — глагол без -d: *live*."
     },
     "other": "Начни с Did, потом — о ком вопрос.",
     "retry": {
      "ru": "Твой брат помогал тебе с проектом?",
      "words": [
       "did",
       "your",
       "brother",
       "help",
       "you",
       "with",
       "the",
       "project"
      ],
      "extra": [
       "helped"
      ],
      "answer": "Did your brother help you with the project?",
      "why": "Did + your brother + help (без -ed).",
      "wrong": [
       {
        "a": "your brother did help you with the project",
        "why": "В вопросе *Did* стоит на первом месте: Did your brother help…?"
       }
      ],
      "extraWhy": {
       "helped": "После *Did* — глагол без -ed: *help*."
      },
      "other": "Начни с Did, потом — о ком вопрос."
     }
    },
    {
     "ru": "Мы не опоздали на поезд.",
     "words": [
      "we",
      "didn't",
      "miss",
      "the",
      "train"
     ],
     "extra": [
      "missed"
     ],
     "answer": "We didn't miss the train.",
     "why": "We + didn't + miss (без -ed).",
     "wrong": [
      {
       "a": "didn't we miss the train",
       "why": "Это не вопрос: сначала *кто* (We), потом didn't."
      }
     ],
     "extraWhy": {
      "missed": "После *didn't* — глагол без -ed: *miss*."
     },
     "other": "Сначала кто, потом didn't, потом глагол.",
     "retry": {
      "ru": "Они не ждали автобус.",
      "words": [
       "they",
       "didn't",
       "wait",
       "for",
       "the",
       "bus"
      ],
      "extra": [
       "waited"
      ],
      "answer": "They didn't wait for the bus.",
      "why": "They + didn't + wait (без -ed).",
      "wrong": [
       {
        "a": "didn't they wait for the bus",
        "why": "Это не вопрос: сначала *кто* (They), потом didn't."
       }
      ],
      "extraWhy": {
       "waited": "После *didn't* — глагол без -ed: *wait*."
      },
      "other": "Сначала кто, потом didn't, потом глагол."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "После *Did / didn't* — глагол без -ed. О прошлом спрашиваем с *Did*, а не Do / Does. В коротком ответе — did / didn't.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Did you watch the match yesterday?",
       "ok": true,
       "why": "Здесь всё верно: Did + you + watch.",
       "brief": "Did + watch."
      },
      {
       "s": "My sister didn't liked the film.",
       "ok": false,
       "why": "После *didn't* — без -d: My sister didn't *like* the film.",
       "brief": "didn't like."
      },
      {
       "s": "Does your grandad live in a village when he was young?",
       "ok": false,
       "why": "*when he was young* — прошлое: *Did* your grandad live…?",
       "brief": "Прошлое → Did."
      },
      {
       "s": "Did they stay at a hotel? — No, they didn't.",
       "ok": true,
       "why": "Здесь всё верно: короткий ответ *No, they didn't*.",
       "brief": "No, they didn't."
      },
      {
       "s": "Did Mark call you? — Yes, he does.",
       "ok": false,
       "why": "Вопрос о прошлом (Did) — и ответ с *did*: Yes, he *did*.",
       "brief": "Yes, he did."
      }
     ],
     "why": "did / didn't + глагол без -ed; короткие ответы — Yes, … did / No, … didn't.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "We didn't travel by car last summer.",
        "ok": true,
        "why": "Здесь всё верно: didn't + travel.",
        "brief": "didn't travel."
       },
       {
        "s": "Did you cleaned your room?",
        "ok": false,
        "why": "После *Did* — без -ed: Did you *clean* your room?",
        "brief": "Did … clean."
       },
       {
        "s": "Do your parents visit Paris last year?",
        "ok": false,
        "why": "*last year* — прошлое: *Did* your parents visit Paris last year?",
        "brief": "Прошлое → Did."
       },
       {
        "s": "Did Lucy enjoy the trip? — Yes, she did.",
        "ok": true,
        "why": "Здесь всё верно: короткий ответ *Yes, she did*.",
        "brief": "Yes, she did."
       },
       {
        "s": "Did Tom wash the dishes? — No, he doesn't.",
        "ok": false,
        "why": "Вопрос о прошлом (Did) — и ответ с *didn't*: No, he *didn't*.",
        "brief": "No, he didn't."
       }
      ],
      "why": "did / didn't + глагол без -ed; короткие ответы — Yes, … did / No, … didn't."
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
     "src": "Your grandma lived in Moscow.",
     "task": "Задай вопрос.",
     "answers": [
      "Did your grandma live in Moscow?"
     ],
     "why": "*Did* + кто + live (без -ed).",
     "wrong": [
      {
       "a": [
        "Did your grandma lived in Moscow?"
       ],
       "why": "*Did* уже показывает прошлое — глагол после него без -ed: *live*."
      },
      {
       "a": [
        "Does your grandma live in Moscow?"
       ],
       "why": "*Does* — для настоящего. В предложении прошлое (lived): *Did*."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол без -ed.",
     "retry": {
      "src": "Steve collected stamps.",
      "task": "Задай вопрос.",
      "answers": [
       "Did Steve collect stamps?"
      ],
      "why": "*Did* + кто + collect (без -ed).",
      "wrong": [
       {
        "a": [
         "Did Steve collected stamps?"
        ],
        "why": "*Did* уже показывает прошлое — глагол после него без -ed: *collect*."
       },
       {
        "a": [
         "Does Steve collect stamps?"
        ],
        "why": "*Does* — для настоящего. В предложении прошлое (collected): *Did*."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол без -ed."
     }
    },
    {
     "src": "They invited Kate to the party.",
     "task": "Задай вопрос.",
     "answers": [
      "Did they invite Kate to the party?"
     ],
     "why": "*Did* + кто + invite (без -ed).",
     "wrong": [
      {
       "a": [
        "Did they invited Kate to the party?"
       ],
       "why": "*Did* уже показывает прошлое — глагол после него без -ed: *invite*."
      },
      {
       "a": [
        "Do they invite Kate to the party?"
       ],
       "why": "*Do* — для настоящего. В предложении прошлое (invited): *Did*."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол без -ed.",
     "retry": {
      "src": "The children opened the presents.",
      "task": "Задай вопрос.",
      "answers": [
       "Did the children open the presents?"
      ],
      "why": "*Did* + кто + open (без -ed).",
      "wrong": [
       {
        "a": [
         "Did the children opened the presents?"
        ],
        "why": "*Did* уже показывает прошлое — глагол после него без -ed: *open*."
       },
       {
        "a": [
         "Do the children open the presents?"
        ],
        "why": "*Do* — для настоящего. В предложении прошлое (opened): *Did*."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол без -ed."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "После *did / didn't* — глагол без -ed. О прошлом спрашиваем с *Did*. В коротком ответе — did / didn't.",
   "items": [
    {
     "s": "I didn't finished my homework last night.",
     "bad": 2,
     "fix": [
      "finish"
     ],
     "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *finish*.",
     "wrong": [
      {
       "a": [
        "finishes"
       ],
       "why": "После *didn't* глагол без окончаний: *finish*."
      }
     ],
     "pick": {
      "1": "*didn't* — верно: так строим отрицание в прошлом. Ошибка дальше."
     },
     "retry": {
      "s": "We didn't visited the castle on Sunday.",
      "bad": 2,
      "fix": [
       "visit"
      ],
      "why": "*didn't* уже показывает прошлое — глагол после него без -ed: *visit*.",
      "wrong": [
       {
        "a": [
         "visits"
        ],
        "why": "После *didn't* глагол без окончаний: *visit*."
       }
      ],
      "pick": {
       "1": "*didn't* — верно: так строим отрицание в прошлом. Ошибка дальше."
      }
     }
    },
    {
     "s": "Do you stay at home last weekend?",
     "bad": 0,
     "fix": [
      "Did"
     ],
     "why": "*last weekend* — прошлое, вопрос начинаем с *Did*.",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "*Does* — для настоящего. last weekend — прошлое: *Did*."
      },
      {
       "a": [
        "Were"
       ],
       "why": "*stay* — обычный глагол, вопрос строим через *Did*."
      }
     ],
     "pick": {
      "2": "*stay* — верно: после Did глагол без -ed. Ошибка в первом слове."
     },
     "retry": {
      "s": "Does Ann phone you yesterday?",
      "bad": 0,
      "fix": [
       "Did"
      ],
      "why": "*yesterday* — прошлое, вопрос начинаем с *Did*.",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "*Do* — для настоящего. yesterday — прошлое: *Did*."
       },
       {
        "a": [
         "Was"
        ],
        "why": "*phone* — обычный глагол, вопрос строим через *Did*."
       }
      ],
      "pick": {
       "2": "*phone* — верно: после Did глагол без -ed. Ошибка в первом слове."
      }
     }
    },
    {
     "s": "Did they enjoy the concert? — No, they weren't.",
     "bad": 8,
     "fix": [
      "didn't",
      "did not"
     ],
     "why": "Вопрос был с *Did* — короткий ответ тоже с ним: No, they *didn't*.",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "*don't* — для настоящего. Вопрос о прошлом: *didn't*."
      },
      {
       "a": [
        "enjoyed"
       ],
       "why": "В коротком ответе сам глагол не повторяем: No, they *didn't*."
      }
     ],
     "retry": {
      "s": "Did your dad help you? — Yes, he was.",
      "bad": 8,
      "fix": [
       "did"
      ],
      "why": "Вопрос был с *Did* — короткий ответ тоже с ним: Yes, he *did*.",
      "wrong": [
       {
        "a": [
         "helped"
        ],
        "why": "В коротком ответе сам глагол не повторяем: Yes, he *did*."
       },
       {
        "a": [
         "does"
        ],
        "why": "*does* — для настоящего. Вопрос о прошлом: *did*."
       }
      ]
     }
    }
   ]
  }
 ]
};
