/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-every-each-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Determiners (every / each)",
 "title": "each of us, every one of them, each hand",
 "memo": {
  "rule": "«Каждый *из*…» — {o:each of} или {b:every one of}, а {r:every of} не бывает. Если предметов или людей только *два* (руки, стороны, концы) — только {o:each}.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*каждый из*",
     "{o:each of}\n{o:each one of}",
     "{o:Each of} *us* got a map.\nКаждый из нас получил карту."
    ],
    [
     "*все до одного из*",
     "{b:every one of}",
     "{b:Every one of} *the climbers* reached the top.\nВсе альпинисты до одного добрались до вершины."
    ],
    [
     "{r:нельзя}",
     "{r:every of}",
     "Every one of us… / Each of us…\n(не every of us)"
    ]
   ]
  },
  "tables": [
   {
    "title": "После of",
    "head": [
     "",
     "Что дальше",
     "Пример"
    ],
    "rows": [
     [
      "{o:each of}\n{b:every one of}",
      "*the / my / these* + мн. ч.",
      "each of {g:the} boy{g:s}\nкаждый из мальчиков"
     ],
     [
      "",
      "*us, you, them*",
      "every one of {g:them}\nвсе до одного из них"
     ]
    ]
   },
   {
    "title": "Два или больше?",
    "head": [
     "",
     "Сколько",
     "Пример"
    ],
    "rows": [
     [
      "{o:each}",
      "*два*\nи больше",
      "She had a bag in {o:each} hand.\nУ неё было по сумке в каждой руке."
     ],
     [
      "{b:every}",
      "*три и больше*",
      "We visited {b:every} town on the island.\nМы побывали в каждом городе острова."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Every of my friends came.",
    "good": "Every one of my friends came.",
    "why": "*every of* не бывает: *every one of* или *each of*."
   },
   {
    "bad": "He held a stick in every hand.",
    "good": "He held a stick in each hand.",
    "why": "Рук *две* — о двух только *each*."
   },
   {
    "bad": "Each of they got a medal.",
    "good": "Each of them got a medal.",
    "why": "После *of* — us, you, *them*."
   }
  ],
  "remember": "{o:each of} ✓ {b:every one of} ✓ {r:every of} ✗. О *двух* — только {o:each}.",
  "note": "После each of глагол обычно как для одного: Each of us *has* a torch.",
  "examples": [
   {
    "en": "Each of the students got a certificate.",
    "ru": "Каждый из учеников получил сертификат."
   },
   {
    "en": "Every one of us reached the top of the mountain.",
    "ru": "Все мы до одного добрались до вершины горы."
   },
   {
    "en": "She was holding a ski pole in each hand.",
    "ru": "В каждой руке она держала по лыжной палке."
   },
   {
    "en": "There are tall trees on each side of the river.",
    "ru": "На каждом берегу реки растут высокие деревья."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "each или every?",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "q": "Kate was holding a ski pole in ___ hand.",
     "opts": [
      {
       "t": "each",
       "ok": true,
       "why": "Рук *две* — о двух говорят только *each*: *each hand*."
      },
      {
       "t": "every",
       "why": "*every* — когда предметов три и больше. А рук две: *each hand*."
      }
     ],
     "retry": {
      "q": "There are tall trees on ___ side of the river.",
      "opts": [
       {
        "t": "each",
        "ok": true,
        "why": "У реки *два* берега — о двух говорят только *each*: *each side*."
       },
       {
        "t": "every",
        "why": "*every* — когда предметов три и больше. А сторон у реки две: *each side*."
       }
      ]
     }
    },
    {
     "q": "___ of my friends sent me a card.",
     "opts": [
      {
       "t": "Each",
       "ok": true,
       "why": "«Каждый из…» — *each of*: Each of my friends…"
      },
      {
       "t": "Every",
       "why": "*every of* не бывает. Можно *each of* или *every one of*."
      }
     ],
     "retry": {
      "q": "___ of the climbers had a radio.",
      "opts": [
       {
        "t": "Each",
        "ok": true,
        "why": "«Каждый из…» — *each of*: Each of the climbers…"
       },
       {
        "t": "Every",
        "why": "*every of* не бывает. Можно *each of* или *every one of*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "pairs": [
      {
       "l": "каждый из нас",
       "r": "each of us",
       "why": "«каждый из» + «нас» — *each of us*."
      },
      {
       "l": "все до одного из них",
       "r": "every one of them",
       "why": "«все до одного из них» — *every one of them*."
      },
      {
       "l": "в каждой руке",
       "r": "in each hand",
       "why": "Рук две — *each hand*."
      },
      {
       "l": "каждую неделю",
       "r": "every week",
       "why": "Недель много — *every week*."
      },
      {
       "l": "на каждом конце верёвки",
       "r": "at each end of the rope",
       "why": "У верёвки два конца — *each end*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "каждый из вас",
        "r": "each of you",
        "why": "«каждый из» + «вас» — *each of you*."
       },
       {
        "l": "все до одного из нас",
        "r": "every one of us",
        "why": "«все до одного из нас» — *every one of us*."
       },
       {
        "l": "на каждой ноге",
        "r": "on each foot",
        "why": "Ног две — *each foot*."
       },
       {
        "l": "каждое лето",
        "r": "every summer",
        "why": "Лет много — *every summer*."
       },
       {
        "l": "на каждом берегу реки",
        "r": "on each side of the river",
        "why": "Берегов два — *each side*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Каждый из…",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает.",
   "items": [
    {
     "q": "___ (Каждый из) the students got a certificate.",
     "answers": [
      "Each of",
      "Each one of",
      "Every one of"
     ],
     "why": "«Каждый из» — *each of* (или *each one of*, *every one of*).",
     "wrong": [
      {
       "a": [
        "Every of"
       ],
       "why": "*every of* не бывает. Скажи *each of* или *every one of*."
      },
      {
       "a": [
        "Each",
        "Every"
       ],
       "why": "Перед *the students* нужно *of*: *each of* the students."
      }
     ],
     "other": "Два слова: «каждый» + «из».",
     "retry": {
      "q": "___ (Каждый из) my cousins lives in a different city.",
      "answers": [
       "Each of",
       "Each one of",
       "Every one of"
      ],
      "why": "«Каждый из» — *each of* (или *each one of*, *every one of*).",
      "wrong": [
       {
        "a": [
         "Every of"
        ],
        "why": "*every of* не бывает. Скажи *each of* или *every one of*."
       },
       {
        "a": [
         "Each",
         "Every"
        ],
        "why": "Перед *my cousins* нужно *of*: *each of* my cousins."
       }
      ],
      "other": "Два слова: «каждый» + «из»."
     }
    },
    {
     "q": "Every one of ___ (нас) finished the race.",
     "answers": [
      "us"
     ],
     "why": "После *of* — *us*: every one of us.",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "После *of* не we, а *us*: every one of us."
      }
     ],
     "other": "«нас» после of — это us.",
     "retry": {
      "q": "Each of ___ (них) has a sleeping bag.",
      "answers": [
       "them"
      ],
      "why": "После *of* — *them*: each of them.",
      "wrong": [
       {
        "a": [
         "they"
        ],
        "why": "После *of* не they, а *them*: each of them."
       }
      ],
      "other": "«них» после of — это them."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Переправа",
   "hint": "О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "task": "Нажми на *each*, которые стоят там, где речь ровно о *двух* предметах (руки, стороны, концы).",
     "text": "Kate held a pole in each hand. Each of us carried a heavy bag. There were ropes on each side of the bridge. Each end of the rope was tied to a tree.",
     "ok": [
      5,
      18,
      23
     ],
     "notes": {
      "7": "*Each of us* — нас больше двух. Это «каждый из нас», а не о двух предметах."
     },
     "why": "*each hand*, *each side*, *each end* — рук, сторон, концов по *два*. Поэтому здесь только each, every нельзя.",
     "retry": {
      "task": "Нажми на *each*, которые стоят там, где речь ровно о *двух* предметах (руки, стороны, концы).",
      "text": "Each of the boys had a torch. Tom wore a glove on each hand. There were lamps on each side of the path. Each end of the tent was open.",
      "ok": [
       12,
       18,
       23
      ],
      "notes": {
       "0": "*Each of the boys* — мальчиков больше двух. Это «каждый из мальчиков», а не о двух предметах."
      },
      "why": "*each hand*, *each side*, *each end* — рук, сторон, концов по *два*. Поэтому здесь только each, every нельзя."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "hint": "*every* + сущ. → *each of the* + мн. ч. *all of us* → *every one of us*.",
   "items": [
    {
     "src": "Every child got a present.",
     "task": "Начни так: Each of the …",
     "answers": [
      "Each of the children got a present."
     ],
     "why": "*every child* → *each of the children*: после of — the + мн. ч.",
     "wrong": [
      {
       "a": [
        "Each of the child got a present."
       ],
       "why": "После *each of the* — мн. ч.: *children*."
      },
      {
       "a": [
        "Each of children got a present."
       ],
       "why": "После *each of* нужно *the*: each of *the* children."
      }
     ],
     "other": "Each of the children (мн. ч. от child) …",
     "retry": {
      "src": "Every player scored a goal.",
      "task": "Начни так: Each of the …",
      "answers": [
       "Each of the players scored a goal."
      ],
      "why": "*every player* → *each of the players*: после of — the + мн. ч.",
      "wrong": [
       {
        "a": [
         "Each of the player scored a goal."
        ],
        "why": "После *each of the* — мн. ч.: *players*."
       },
       {
        "a": [
         "Each of players scored a goal."
        ],
        "why": "После *each of* нужно *the*: each of *the* players."
       }
      ],
      "other": "Each of the players …"
     }
    },
    {
     "src": "All of us passed the test.",
     "task": "Скажи то же с every: Every …",
     "answers": [
      "Every one of us passed the test."
     ],
     "why": "*all of us* = *every one of us* — все до одного.",
     "wrong": [
      {
       "a": [
        "Every of us passed the test."
       ],
       "why": "*every of* не бывает: *every one of us*."
      },
      {
       "a": [
        "Every one of we passed the test."
       ],
       "why": "После *of* — *us*, а не we."
      }
     ],
     "other": "Every one of us …",
     "retry": {
      "src": "All of them got a medal.",
      "task": "Скажи то же с every: Every …",
      "answers": [
       "Every one of them got a medal."
      ],
      "why": "*all of them* = *every one of them* — все до одного.",
      "wrong": [
       {
        "a": [
         "Every of them got a medal."
        ],
        "why": "*every of* не бывает: *every one of them*."
       },
       {
        "a": [
         "Every one of they got a medal."
        ],
        "why": "После *of* — *them*, а не they."
       }
      ],
      "other": "Every one of them …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На вершине",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "names": [
      "Jenny",
      "Mark"
     ],
     "scene": "Дженни с группой поднялась на гору. Марк ждёт их внизу, в лагере, и они говорят по рации.",
     "lines": [
      {
       "who": 0,
       "t": "Mark, we did it! ___ us is at the top!",
       "opts": [
        {
         "t": "Every one of",
         "ok": true,
         "why": "«Все до одного из нас» — *every one of us*."
        },
        {
         "t": "Every of",
         "why": "*every of* не бывает. Нужно *every one of*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Is the view good?"
      },
      {
       "who": 0,
       "t": "Amazing! There's a small lake on ___ side of the path.",
       "opts": [
        {
         "t": "each",
         "ok": true,
         "why": "У тропинки две стороны — о двух только *each*."
        },
        {
         "t": "every",
         "why": "*every* — о трёх и больше. А у тропинки сторон две: *each side*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Is everybody OK?"
      },
      {
       "who": 0,
       "t": "Yes! ___ them is taking photos.",
       "opts": [
        {
         "t": "Each of",
         "ok": true,
         "why": "«Каждый из них» — *each of them*."
        },
        {
         "t": "Each",
         "why": "Перед *them* нужно *of*: *each of* them."
        }
       ]
      },
      {
       "who": 1,
       "t": "Be careful on the way down. Wear a glove on ___ hand — the rope is cold!",
       "opts": [
        {
         "t": "each",
         "ok": true,
         "why": "Рук две — *each hand*."
        },
        {
         "t": "every",
         "why": "Рук только две — *every* о двух не говорят: *each hand*."
        }
       ]
      }
     ],
     "why": "*each of* / *every one of* — «каждый из»; о двух — только *each*.",
     "retry": {
      "names": [
       "Tom",
       "Lucy"
      ],
      "scene": "Том и Люси на соревнованиях по гребле. Том рассказывает Люси, как прошла гонка.",
      "lines": [
       {
        "who": 0,
        "t": "We finished the race! ___ us got a medal.",
        "opts": [
         {
          "t": "Every one of",
          "ok": true,
          "why": "«Все до одного из нас» — *every one of us*."
         },
         {
          "t": "Every of",
          "why": "*every of* не бывает. Нужно *every one of*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well done! Was it hard?"
       },
       {
        "who": 0,
        "t": "Very! I had blisters on ___ hand.",
        "opts": [
         {
          "t": "each",
          "ok": true,
          "why": "Рук две — о двух только *each*."
         },
         {
          "t": "every",
          "why": "*every* — о трёх и больше. А рук две: *each hand*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And your friends?"
       },
       {
        "who": 0,
        "t": "They're fine. ___ them has a cup now.",
        "opts": [
         {
          "t": "Each of",
          "ok": true,
          "why": "«Каждый из них» — *each of them*."
         },
         {
          "t": "Each",
          "why": "Перед *them* нужно *of*: *each of* them."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! There were crowds on ___ side of the river, weren't there?",
        "opts": [
         {
          "t": "each",
          "ok": true,
          "why": "У реки два берега — *each side*."
         },
         {
          "t": "every",
          "why": "Берегов только два — *every* о двух не говорят: *each side*."
         }
        ]
       }
      ],
      "why": "*each of* / *every one of* — «каждый из»; о двух — только *each*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "every of my friends",
       "ok": true,
       "why": "*every of* не бывает: every one of my friends. Эта карточка лишняя."
      },
      {
       "t": "each of us",
       "why": "each of + us — верно."
      },
      {
       "t": "every one of them",
       "why": "every one of + them — верно."
      },
      {
       "t": "each side of the road",
       "why": "у дороги две стороны — each, верно."
      },
      {
       "t": "each one of you",
       "why": "each one of + you — верно."
      }
     ],
     "why": "*each of*, *each one of*, *every one of* — верно; *every of* — нет.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "in every hand",
        "ok": true,
        "why": "Рук две — о двух только each: in each hand. Эта карточка лишняя."
       },
       {
        "t": "in each hand",
        "why": "рук две — each, верно."
       },
       {
        "t": "every one of us",
        "why": "every one of + us — верно."
       },
       {
        "t": "each of the boys",
        "why": "each of the + мн. ч. — верно."
       },
       {
        "t": "each of my parents",
        "why": "родителей двое — each, верно."
       }
      ],
      "why": "О двух — только *each*; «каждый из» — *each of* / *every one of*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "s": "She had a bottle of water in every hand.",
     "bad": 7,
     "fix": [
      "each"
     ],
     "why": "Рук две — о двух только *each*: in *each* hand.",
     "wrong": [
      {
       "a": [
        "all"
       ],
       "why": "*all hand* не бывает. О двух руках — *each hand*."
      }
     ],
     "pick": {
      "8": "*hand* на месте: после each — ед. ч. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "He wore a glove on every hand.",
      "bad": 5,
      "fix": [
       "each"
      ],
      "why": "Рук две — о двух только *each*: on *each* hand.",
      "wrong": [
       {
        "a": [
         "all"
        ],
        "why": "*all hand* не бывает. О двух руках — *each hand*."
       }
      ],
      "pick": {
       "6": "*hand* на месте: после each — ед. ч. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "Every of the climbers reached the top.",
     "bad": 0,
     "fix": [
      "Each",
      "Each one",
      "Every one"
     ],
     "why": "*every of* не бывает: *Each of* или *Every one of* the climbers.",
     "wrong": [],
     "pick": {
      "1": "*of* на месте: «каждый *из*». Ошибка в слове перед ним."
     },
     "retry": {
      "s": "I sent a postcard to every of my cousins.",
      "bad": 5,
      "fix": [
       "each",
       "each one",
       "every one"
      ],
      "why": "*every of* не бывает: to *each of* или *every one of* my cousins.",
      "wrong": [],
      "pick": {
       "6": "*of* на месте: «каждому *из*». Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. Одно слово лишнее.",
   "items": [
    {
     "ru": "Каждый из нас получил карту и компас.",
     "words": [
      "each",
      "of",
      "us",
      "got",
      "a",
      "map",
      "and",
      "a",
      "compass"
     ],
     "extra": [
      "we"
     ],
     "answer": "Each of us got a map and a compass.",
     "why": "«Каждый из нас» — *each of us*.",
     "extraWhy": {
      "we": "После *of* — *us*, а не we."
     },
     "wrong": [],
     "other": "Начни с Each of us, потом got a map and a compass.",
     "retry": {
      "ru": "Каждый из них получил медаль.",
      "words": [
       "each",
       "of",
       "them",
       "got",
       "a",
       "medal"
      ],
      "extra": [
       "they"
      ],
      "answer": "Each of them got a medal.",
      "why": "«Каждый из них» — *each of them*.",
      "extraWhy": {
       "they": "После *of* — *them*, а не they."
      },
      "wrong": [],
      "other": "Начни с Each of them, потом got a medal."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*each of* / *each one of* / *every one of* + the, my, these + мн. ч. или us, you, them. *every of* не бывает. О *двух* (две руки, две стороны, два конца) — только *each*. *every* — когда предметов три и больше.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Each of my friends has a bike.",
       "ok": true,
       "why": "Всё верно: each of + my + мн. ч.",
       "brief": "each of my friends — верно."
      },
      {
       "s": "Every of the tents was wet.",
       "ok": false,
       "why": "*every of* не бывает: *Each of* / *Every one of* the tents was wet.",
       "brief": "Не every of, а each of / every one of."
      },
      {
       "s": "He had a bag in each hand.",
       "ok": true,
       "why": "Всё верно: рук две — each.",
       "brief": "О двух — each."
      },
      {
       "s": "There were shops on every side of the bridge.",
       "ok": false,
       "why": "У моста две стороны — о двух только *each*: on *each* side.",
       "brief": "О двух — each."
      },
      {
       "s": "Every one of us enjoyed the trip.",
       "ok": true,
       "why": "Всё верно: every one of + us.",
       "brief": "every one of us — верно."
      },
      {
       "s": "Each of they got a prize.",
       "ok": false,
       "why": "После *of* — *them*: Each of *them* got a prize.",
       "brief": "После of — them."
      }
     ],
     "why": "«Каждый из» — *each of* / *every one of*; о двух — только *each*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Each of the girls has a tent.",
        "ok": true,
        "why": "Всё верно: each of + the + мн. ч.",
        "brief": "each of the girls — верно."
       },
       {
        "s": "Every of my classmates came to the party.",
        "ok": false,
        "why": "*every of* не бывает: *Each of* / *Every one of* my classmates came.",
        "brief": "Не every of, а each of / every one of."
       },
       {
        "s": "She wore a bracelet on each arm.",
        "ok": true,
        "why": "Всё верно: рук две — each.",
        "brief": "О двух — each."
       },
       {
        "s": "There were trees on every side of the road.",
        "ok": false,
        "why": "У дороги две стороны — о двух только *each*: on *each* side.",
        "brief": "О двух — each."
       },
       {
        "s": "Every one of them knows the way.",
        "ok": true,
        "why": "Всё верно: every one of + them.",
        "brief": "every one of them — верно."
       },
       {
        "s": "Each of we has a map.",
        "ok": false,
        "why": "После *of* — *us*: Each of *us* has a map.",
        "brief": "После of — us."
       }
      ],
      "why": "«Каждый из» — *each of* / *every one of*; о двух — только *each*."
     }
    }
   ]
  }
 ]
};
