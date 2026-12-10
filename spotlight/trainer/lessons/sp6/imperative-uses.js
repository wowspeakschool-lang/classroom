/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-imperative-uses",
 "grade": 6,
 "group": "10+",
 "module": "Module 3 · Getting around",
 "topic": "Imperative",
 "title": "Imperative: дорога, угощение, просьба",
 "memo": {
  "rule": "Фраза, которая начинается с глагола, — не только приказ. Так ещё *объясняют дорогу и что делать*, *угощают* и *вежливо просят* — с {g:please}.",
  "table": {
   "head": [
    "Зачем",
    "Пример"
   ],
   "rows": [
    [
     "*Объяснить дорогу*",
     "{b:Go} straight on.\nИди прямо.\n{b:Turn} left.\nПоверни налево."
    ],
    [
     "*Объяснить, что делать*",
     "{b:Cut} the paper in two pieces.\nРазрежь бумагу на две части."
    ],
    [
     "*Угостить*",
     "{b:Have} some cake.\nУгощайся тортом.\n{b:Have} a biscuit.\nВозьми печенье."
    ],
    [
     "*Вежливо попросить*",
     "{g:Please} {b:close} the door.\n{b:Close} the door, {g:please}.\nЗакрой дверь, пожалуйста."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Turns left at the bank.",
    "good": "Turn left at the bank.",
    "why": "Глагол без *-s*."
   },
   {
    "bad": "Has some cake!",
    "good": "Have some cake!",
    "why": "Угощаем — *Have*."
   },
   {
    "bad": "Close please the door.",
    "good": "Close the door, please.",
    "why": "*please* — в начале или в конце."
   }
  ],
  "remember": "{g:please} ставим *в начало* (Please sit down.) или *в конец* (Sit down, please.) — но не в середину.",
  "note": "*Have some…* по-русски — «угощайся», «возьми», «попробуй». В инструкции команды идут одна за другой: Go straight on, then turn right.",
  "examples": [
   {
    "en": "Go straight on and turn left at the post office.",
    "ru": "Иди прямо и поверни налево у почты."
   },
   {
    "en": "Have some cake, Ann!",
    "ru": "Угощайся тортом, Энн!"
   },
   {
    "en": "Be quiet, please!",
    "ru": "Тише, пожалуйста!"
   },
   {
    "en": "Cut the paper in two pieces.",
    "ru": "Разрежь бумагу на две части."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Зачем эта фраза?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Объясняют дорогу или что делать — Go, Turn, Cut… Угощают — *Have*. Просят — с *please*.",
   "items": [
    {
     "cols": [
      "Дорога, инструкция",
      "Угощение",
      "Просьба"
     ],
     "why": "Дорога и инструкция — что делать по шагам. Угощение — Have some… Просьба — с please.",
     "cards": [
      {
       "t": "Turn right at the bank.",
       "c": 0,
       "why": "Объясняют дорогу: «Поверни направо у банка»."
      },
      {
       "t": "Cut the paper in two pieces.",
       "c": 0,
       "why": "Объясняют, что делать: «Разрежь бумагу на две части»."
      },
      {
       "t": "Have some cake.",
       "c": 1,
       "why": "Угощают: «Угощайся тортом»."
      },
      {
       "t": "Have a sandwich.",
       "c": 1,
       "why": "Угощают: «Возьми бутерброд»."
      },
      {
       "t": "Open the window, please.",
       "c": 2,
       "why": "Просят — есть please: «Открой окно, пожалуйста»."
      },
      {
       "t": "Please be quiet.",
       "c": 2,
       "why": "Просят — есть please: «Пожалуйста, тише»."
      }
     ],
     "retry": {
      "cols": [
       "Дорога, инструкция",
       "Угощение",
       "Просьба"
      ],
      "why": "Дорога и инструкция — что делать по шагам. Угощение — Have some… Просьба — с please.",
      "cards": [
       {
        "t": "Go straight on.",
        "c": 0,
        "why": "Объясняют дорогу: «Иди прямо»."
       },
       {
        "t": "Fold the paper in half.",
        "c": 0,
        "why": "Объясняют, что делать: «Сложи бумагу пополам»."
       },
       {
        "t": "Have some juice.",
        "c": 1,
        "why": "Угощают: «Выпей сока»."
       },
       {
        "t": "Have an apple.",
        "c": 1,
        "why": "Угощают: «Возьми яблоко»."
       },
       {
        "t": "Please close the door.",
        "c": 2,
        "why": "Просят — есть please: «Пожалуйста, закрой дверь»."
       },
       {
        "t": "Sit down, please.",
        "c": 2,
        "why": "Просят — есть please: «Садись, пожалуйста»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как сказать?",
   "say": "Выбери правильную фразу.",
   "hint": "Начни с глагола без to и -s. Угощаем — *Have*. Вежливо просим — *please* в начале или в конце.",
   "items": [
    {
     "q": "Попроси друга закрыть окно — вежливо.",
     "opts": [
      {
       "t": "Close the window, please.",
       "ok": true,
       "why": "Глагол в начале, *please* в конце — вежливая просьба."
      },
      {
       "t": "Close please the window.",
       "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
      },
      {
       "t": "Closes the window, please.",
       "why": "К глаголу не добавляют *-s*: форма одна для всех."
      }
     ],
     "retry": {
      "q": "Попроси учителя повторить — вежливо.",
      "opts": [
       {
        "t": "Please say it again.",
        "ok": true,
        "why": "*Please* в начале, потом глагол — вежливая просьба."
       },
       {
        "t": "Say please it again.",
        "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
       },
       {
        "t": "To say it again, please.",
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ]
     }
    },
    {
     "q": "Угости друга печеньем.",
     "opts": [
      {
       "t": "Have a biscuit.",
       "ok": true,
       "why": "Угощаем — *Have a biscuit*: «Возьми печенье»."
      },
      {
       "t": "Has a biscuit.",
       "why": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
      },
      {
       "t": "You have a biscuit.",
       "why": "Так получится «У тебя есть…». Угощаем без you — сразу глагол *Have*."
      }
     ],
     "retry": {
      "q": "Угости гостя соком.",
      "opts": [
       {
        "t": "Have some juice.",
        "ok": true,
        "why": "Угощаем — *Have some juice*: «Выпейте сока»."
       },
       {
        "t": "Has some juice.",
        "why": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
       },
       {
        "t": "You have some juice.",
        "why": "Так получится «У тебя есть…». Угощаем без you — сразу глагол *Have*."
       }
      ]
     }
    },
    {
     "q": "Объясни дорогу: «Поверни налево у банка».",
     "opts": [
      {
       "t": "Turn left at the bank.",
       "ok": true,
       "why": "Объясняем дорогу — сразу глагол: *Turn left*."
      },
      {
       "t": "Turns left at the bank.",
       "why": "К глаголу не добавляют *-s*: форма одна для всех."
      },
      {
       "t": "To turn left at the bank.",
       "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     ],
     "retry": {
      "q": "Объясни дорогу: «Перейди улицу у светофора».",
      "opts": [
       {
        "t": "Cross the street at the traffic lights.",
        "ok": true,
        "why": "Объясняем дорогу — сразу глагол: *Cross the street*."
       },
       {
        "t": "Crosses the street at the traffic lights.",
        "why": "К глаголу не добавляют *-s*: форма одна для всех."
       },
       {
        "t": "To cross the street at the traffic lights.",
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Объясни дорогу и угости",
   "say": "Выбери слово для каждой реплики с пропуском.",
   "hint": "Дорогу объясняют глаголами: Go, Turn, Cross. Угощают — *Have*. Просят — глагол + please.",
   "items": [
    {
     "names": [
      "Mr Jones",
      "Lily"
     ],
     "scene": "Мистер Джонс — турист. Он спрашивает Лили, как пройти к музею.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me. How can I get to the museum?"
      },
      {
       "who": 1,
       "t": "It's easy. ___ straight on to the traffic lights.",
       "opts": [
        {
         "t": "Go",
         "ok": true,
         "why": "Объясняем дорогу — сразу глагол: *Go straight on* — «Идите прямо»."
        },
        {
         "t": "Goes",
         "why": "К глаголу не добавляют *-s*: форма одна для всех."
        },
        {
         "t": "To go",
         "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
        }
       ]
      },
      {
       "who": 0,
       "t": "And then?"
      },
      {
       "who": 1,
       "t": "Then ___ left. The museum is opposite the park.",
       "opts": [
        {
         "t": "turn",
         "ok": true,
         "why": "Объясняем дорогу — сразу глагол: *turn left* — «поверните налево»."
        },
        {
         "t": "turns",
         "why": "К глаголу не добавляют *-s*: форма одна для всех."
        },
        {
         "t": "to turn",
         "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it far?"
      },
      {
       "who": 1,
       "t": "No, it isn't. And ___ careful at the crossing!",
       "opts": [
        {
         "t": "be",
         "ok": true,
         "why": "С careful — *be careful*: «будьте осторожны»."
        },
        {
         "t": "are",
         "why": "*are* — для рассказа (You are careful). Здесь совет — *be careful*."
        },
        {
         "t": "is",
         "why": "*is* — для he/she/it в рассказе. Здесь совет — *be careful*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you very much!"
      }
     ],
     "why": "Дорогу объясняем глаголами без to и -s: *Go straight on. Turn left. Be careful!*",
     "retry": {
      "names": [
       "Mrs Smith",
       "Tom"
      ],
      "scene": "Миссис Смит ищет почту. Том объясняет ей дорогу.",
      "lines": [
       {
        "who": 0,
        "t": "Excuse me, where's the post office?"
       },
       {
        "who": 1,
        "t": "___ down this street.",
        "opts": [
         {
          "t": "Walk",
          "ok": true,
          "why": "Объясняем дорогу — сразу глагол: *Walk down this street* — «Идите по этой улице»."
         },
         {
          "t": "Walks",
          "why": "К глаголу не добавляют *-s*: форма одна для всех."
         },
         {
          "t": "To walk",
          "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK."
       },
       {
        "who": 1,
        "t": "Then ___ right at the bank. It's next to the café.",
        "opts": [
         {
          "t": "turn",
          "ok": true,
          "why": "Объясняем дорогу — сразу глагол: *turn right* — «поверните направо»."
         },
         {
          "t": "turns",
          "why": "К глаголу не добавляют *-s*: форма одна для всех."
         },
         {
          "t": "to turn",
          "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thank you!"
       },
       {
        "who": 1,
        "t": "And ___ cross at the red light!",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "Предупреждаем — *don't* + глагол: «не переходите на красный»."
         },
         {
          "t": "not",
          "why": "Запрет начинается с *don't*: don't cross."
         },
         {
          "t": "doesn't",
          "why": "*doesn't* — для рассказа про he/she/it. Здесь — *don't cross*."
         }
        ]
       }
      ],
      "why": "Дорогу объясняем глаголами без to и -s: *Walk down this street. Turn right. Don't cross at the red light!*"
     }
    },
    {
     "names": [
      "Granny",
      "Alice"
     ],
     "scene": "Алиса пришла в гости к бабушке.",
     "lines": [
      {
       "who": 0,
       "t": "Come in, Alice! ___ some apple pie.",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "Угощаем — *Have some apple pie*: «Угощайся яблочным пирогом»."
        },
        {
         "t": "Has",
         "why": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
        },
        {
         "t": "You have",
         "why": "Так получится «У тебя есть…». Угощаем без you — сразу глагол *Have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you, Granny! It's delicious."
      },
      {
       "who": 0,
       "t": "___ the door, please. It's cold.",
       "opts": [
        {
         "t": "Close",
         "ok": true,
         "why": "Просим — глагол + please: *Close the door, please*."
        },
        {
         "t": "Closes",
         "why": "К глаголу не добавляют *-s*: форма одна для всех."
        },
        {
         "t": "To close",
         "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure."
      },
      {
       "who": 0,
       "t": "And please ___ quiet. Grandpa is asleep.",
       "opts": [
        {
         "t": "be",
         "ok": true,
         "why": "С quiet просим так: *please be quiet* — «пожалуйста, тише»."
        },
        {
         "t": "are",
         "why": "*are* — для рассказа (You are quiet). Просим — *be quiet*."
        },
        {
         "t": "is",
         "why": "*is* — для he/she/it в рассказе. Просим — *be quiet*."
        }
       ]
      }
     ],
     "why": "Угощаем — *Have some…* Просим — глагол + please: *Close the door, please. Please be quiet.*",
     "retry": {
      "names": [
       "Mrs Brown",
       "Sam"
      ],
      "scene": "Сэм пришёл в гости к другу. Его встречает мама друга, миссис Браун.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Sam! ___ a sandwich.",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "Угощаем — *Have a sandwich*: «Возьми бутерброд»."
         },
         {
          "t": "Has",
          "why": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
         },
         {
          "t": "You have",
          "why": "Так получится «У тебя есть…». Угощаем без you — сразу глагол *Have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks, Mrs Brown!"
       },
       {
        "who": 0,
        "t": "___ your shoes here, please.",
        "opts": [
         {
          "t": "Leave",
          "ok": true,
          "why": "Просим — глагол + please: *Leave your shoes here, please* — «Оставь обувь здесь, пожалуйста»."
         },
         {
          "t": "Leaves",
          "why": "К глаголу не добавляют *-s*: форма одна для всех."
         },
         {
          "t": "To leave",
          "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK."
       },
       {
        "who": 0,
        "t": "And please ___ quiet. The baby is asleep.",
        "opts": [
         {
          "t": "be",
          "ok": true,
          "why": "С quiet просим так: *please be quiet* — «пожалуйста, тише»."
         },
         {
          "t": "are",
          "why": "*are* — для рассказа (You are quiet). Просим — *be quiet*."
         },
         {
          "t": "is",
          "why": "*is* — для he/she/it в рассказе. Просим — *be quiet*."
         }
        ]
       }
      ],
      "why": "Угощаем — *Have a…* Просим — глагол + please: *Leave your shoes here, please. Please be quiet.*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "Фраза начинается с глагола в начальной форме — без to и без -s.",
   "items": [
    {
     "q": "First, ___ (cut) the paper in two pieces.",
     "answers": [
      "cut"
     ],
     "why": "Инструкция — глагол в начальной форме: *cut the paper*.",
     "wrong": [
      {
       "a": [
        "cuts"
       ],
       "why": "К глаголу не добавляют *-s*: форма одна для всех."
      },
      {
       "a": [
        "to cut"
       ],
       "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     ],
     "other": "Впиши глагол cut в начальной форме.",
     "retry": {
      "q": "Then ___ (fold) the paper in half.",
      "answers": [
       "fold"
      ],
      "why": "Инструкция — глагол в начальной форме: *fold the paper*.",
      "wrong": [
       {
        "a": [
         "folds"
        ],
        "why": "К глаголу не добавляют *-s*: форма одна для всех."
       },
       {
        "a": [
         "to fold"
        ],
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ],
      "other": "Впиши глагол fold в начальной форме."
     }
    },
    {
     "q": "___ (have) some more salad, Mr Green!",
     "answers": [
      "Have"
     ],
     "why": "Угощаем — *Have some more salad* — «Возьмите ещё салата».",
     "wrong": [
      {
       "a": [
        "Has"
       ],
       "why": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
      },
      {
       "a": [
        "To have"
       ],
       "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     ],
     "other": "Впиши глагол have в начальной форме.",
     "retry": {
      "q": "___ (have) an orange, Kate. They're very sweet.",
      "answers": [
       "Have"
      ],
      "why": "Угощаем — *Have an orange* — «Возьми апельсин».",
      "wrong": [
       {
        "a": [
         "Has"
        ],
        "why": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
       },
       {
        "a": [
         "To have"
        ],
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ],
      "other": "Впиши глагол have в начальной форме."
     }
    },
    {
     "q": "___ (open) the window, please. It's hot in here.",
     "answers": [
      "Open"
     ],
     "why": "Вежливая просьба — глагол + please: *Open the window, please.*",
     "wrong": [
      {
       "a": [
        "Opens"
       ],
       "why": "К глаголу не добавляют *-s*: форма одна для всех."
      },
      {
       "a": [
        "To open"
       ],
       "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     ],
     "other": "Впиши глагол open в начальной форме.",
     "retry": {
      "q": "Please ___ (turn) off the TV. I want to sleep.",
      "answers": [
       "turn"
      ],
      "why": "Вежливая просьба — please + глагол: *Please turn off the TV.*",
      "wrong": [
       {
        "a": [
         "turns"
        ],
        "why": "К глаголу не добавляют *-s*: форма одна для всех."
       },
       {
        "a": [
         "to turn"
        ],
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ],
      "other": "Впиши глагол turn в начальной форме."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказать?",
   "say": "Соедини ситуацию и фразу.",
   "hint": "Подумай, что здесь нужно: объяснить, угостить или попросить.",
   "items": [
    {
     "pairs": [
      {
       "l": "Пришёл гость, на столе торт.",
       "r": "Have some cake.",
       "why": "Угощаем: *Have some cake.*"
      },
      {
       "l": "Турист ищет банк.",
       "r": "Turn left at the corner.",
       "why": "Объясняем дорогу: *Turn left at the corner.*"
      },
      {
       "l": "В классе очень шумно.",
       "r": "Be quiet, please.",
       "why": "Вежливо просим: *Be quiet, please.*"
      },
      {
       "l": "Делаем открытку.",
       "r": "Fold the paper in half.",
       "why": "Объясняем, что делать: *Fold the paper in half.*"
      },
      {
       "l": "Из окна дует.",
       "r": "Close the window, please.",
       "why": "Вежливо просим: *Close the window, please.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Пришёл друг, на столе пицца.",
        "r": "Have some pizza.",
        "why": "Угощаем: *Have some pizza.*"
       },
       {
        "l": "Девочка ищет почту.",
        "r": "Go straight on.",
        "why": "Объясняем дорогу: *Go straight on.*"
       },
       {
        "l": "Брат громко включил музыку.",
        "r": "Please turn the music down.",
        "why": "Вежливо просим: *Please turn the music down.*"
       },
       {
        "l": "Делаем бутерброд.",
        "r": "Put the cheese on the bread.",
        "why": "Объясняем, что делать: *Put the cheese on the bread.*"
       },
       {
        "l": "Друг стоит у открытой двери, холодно.",
        "r": "Close the door, please.",
        "why": "Вежливо просим: *Close the door, please.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери фразу",
   "say": "Нажимай на слова по порядку.",
   "hint": "Начни с глагола или с *Please*. please — в начале или в конце. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Пожалуйста, откройте окно.",
     "words": [
      "please",
      "open",
      "the",
      "window"
     ],
     "extra": [
      "to"
     ],
     "answer": "Please open the window.",
     "alt": [
      "Open the window, please."
     ],
     "why": "Вежливая просьба: *Please open the window.*",
     "wrong": [
      {
       "a": "open please the window",
       "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
      }
     ],
     "extraWhy": {
      "to": "Глагол идёт без *to*: фраза начинается сразу с глагола."
     },
     "retry": {
      "ru": "Садитесь, пожалуйста.",
      "words": [
       "please",
       "sit",
       "down"
      ],
      "extra": [
       "to"
      ],
      "answer": "Please sit down.",
      "alt": [
       "Sit down, please."
      ],
      "why": "Вежливая просьба: *Please sit down.*",
      "wrong": [
       {
        "a": "sit please down",
        "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
       }
      ],
      "extraWhy": {
       "to": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     }
    },
    {
     "ru": "Угощайся бутербродом.",
     "words": [
      "have",
      "a",
      "sandwich"
     ],
     "extra": [
      "has"
     ],
     "answer": "Have a sandwich.",
     "why": "Угощаем: *Have a sandwich.*",
     "extraWhy": {
      "has": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
     },
     "retry": {
      "ru": "Угощайся виноградом.",
      "words": [
       "have",
       "some",
       "grapes"
      ],
      "extra": [
       "has"
      ],
      "answer": "Have some grapes.",
      "why": "Угощаем: *Have some grapes.*",
      "extraWhy": {
       "has": "*has* — для рассказа про he/she/it. Угощаем — *Have*: «угощайся, возьми»."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Попроси вежливо",
   "say": "Напиши фразу целиком.",
   "hint": "Добавь *please* в начало или в конец. Остальное не меняй.",
   "items": [
    {
     "src": "Close the door.",
     "task": "Сделай вежливую просьбу: добавь please.",
     "answers": [
      "Close the door, please.",
      "Please close the door."
     ],
     "why": "*please* — в конце или в начале: *Close the door, please.* / *Please close the door.*",
     "wrong": [
      {
       "a": [
        "Close please the door."
       ],
       "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
      }
     ],
     "other": "Добавь please в начало или в конец фразы.",
     "retry": {
      "src": "Open your books.",
      "task": "Сделай вежливую просьбу: добавь please.",
      "answers": [
       "Open your books, please.",
       "Please open your books."
      ],
      "why": "*please* — в конце или в начале: *Open your books, please.* / *Please open your books.*",
      "wrong": [
       {
        "a": [
         "Open please your books."
        ],
        "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
       }
      ],
      "other": "Добавь please в начало или в конец фразы."
     }
    },
    {
     "src": "Be quiet.",
     "task": "Сделай вежливую просьбу: добавь please.",
     "answers": [
      "Be quiet, please.",
      "Please be quiet."
     ],
     "why": "*please* — в конце или в начале: *Be quiet, please.* / *Please be quiet.*",
     "wrong": [
      {
       "a": [
        "Be please quiet."
       ],
       "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
      }
     ],
     "other": "Добавь please в начало или в конец фразы.",
     "retry": {
      "src": "Sit down.",
      "task": "Сделай вежливую просьбу: добавь please.",
      "answers": [
       "Sit down, please.",
       "Please sit down."
      ],
      "why": "*please* — в конце или в начале: *Sit down, please.* / *Please sit down.*",
      "wrong": [
       {
        "a": [
         "Sit please down."
        ],
        "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please)."
       }
      ],
      "other": "Добавь please в начало или в конец фразы."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Угощение — *Have…* Дорогу объясняют глаголами движения: go, turn, cross.",
   "items": [
    {
     "q": "Три фразы — угощение. Какая лишняя?",
     "cards": [
      {
       "t": "Have some cake.",
       "why": "Угощение: «Угощайся тортом». Подходит."
      },
      {
       "t": "Have a biscuit.",
       "why": "Угощение: «Возьми печенье». Подходит."
      },
      {
       "t": "Have some juice.",
       "why": "Угощение: «Выпей сока». Подходит."
      },
      {
       "t": "Turn right at the bank.",
       "ok": true,
       "why": "Здесь не угощают, а объясняют дорогу: «Поверни направо у банка». Лишнее."
      }
     ],
     "why": "Have some… / Have a… — угощение. Turn right — объяснение дороги.",
     "retry": {
      "q": "Три фразы объясняют дорогу. Какая лишняя?",
      "cards": [
       {
        "t": "Go straight on.",
        "why": "Объясняют дорогу: «Иди прямо». Подходит."
       },
       {
        "t": "Turn left.",
        "why": "Объясняют дорогу: «Поверни налево». Подходит."
       },
       {
        "t": "Cross the road at the lights.",
        "why": "Объясняют дорогу: «Перейди дорогу у светофора». Подходит."
       },
       {
        "t": "Have some tea.",
        "ok": true,
        "why": "Здесь не объясняют дорогу, а угощают: «Выпей чаю». Лишнее."
       }
      ],
      "why": "Go, turn, cross — объяснение дороги. Have some tea — угощение."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь: глагол в начале без to и -s, угощаем — *Have*, please — в начале или в конце.",
   "items": [
    {
     "q": "Правильно ли составлена фраза?",
     "rows": [
      {
       "s": "Have some pizza, Tom!",
       "ok": true,
       "why": "Верно: угощаем — *Have some…*",
       "brief": "Have — верно."
      },
      {
       "s": "Turns right at the school.",
       "ok": false,
       "why": "Глагол без -s: *Turn right at the school.*",
       "brief": "без -s."
      },
      {
       "s": "Close please the window.",
       "ok": false,
       "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please). *Close the window, please.*",
       "brief": "please — в начале или в конце."
      },
      {
       "s": "Please sit down.",
       "ok": true,
       "why": "Верно: please в начале.",
       "brief": "please в начале — верно."
      },
      {
       "s": "Has a sandwich, Ann!",
       "ok": false,
       "why": "Угощаем — *Have a sandwich, Ann!*",
       "brief": "Have, не has."
      },
      {
       "s": "Go straight on, then turn left.",
       "ok": true,
       "why": "Верно: две команды одна за другой.",
       "brief": "верно."
      }
     ],
     "why": "Have some… Turn right. Please sit down. / Close the window, please.",
     "retry": {
      "q": "Правильно ли составлена фраза?",
      "rows": [
       {
        "s": "Have an apple, Granny!",
        "ok": true,
        "why": "Верно: угощаем — *Have an apple*.",
        "brief": "Have — верно."
       },
       {
        "s": "Goes straight on to the park.",
        "ok": false,
        "why": "Глагол без -s: *Go straight on to the park.*",
        "brief": "без -s."
       },
       {
        "s": "Open please the door.",
        "ok": false,
        "why": "*please* не ставят в середину. Его место — в начале (Please …) или в конце (…, please). *Open the door, please.*",
        "brief": "please — в начале или в конце."
       },
       {
        "s": "Be quiet, please.",
        "ok": true,
        "why": "Верно: please в конце.",
        "brief": "please в конце — верно."
       },
       {
        "s": "Has some juice!",
        "ok": false,
        "why": "Угощаем — *Have some juice!*",
        "brief": "Have, не has."
       },
       {
        "s": "Cut the paper, then fold it.",
        "ok": true,
        "why": "Верно: две команды одна за другой.",
        "brief": "верно."
       }
      ],
      "why": "Have an apple. Go straight on. Be quiet, please. / Please open the door."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Каждый глагол-команда — в начальной форме: без -s и без to. Угощаем — *Have*.",
   "items": [
    {
     "s": "Has some more pie, Uncle Bob!",
     "bad": 0,
     "fix": [
      "Have"
     ],
     "opts": [
      "Have",
      "Having",
      "To have"
     ],
     "why": "Угощаем — *Have some more pie!* — «Возьми ещё пирога!»",
     "wrong": [
      {
       "a": [
        "Having"
       ],
       "why": "Угощаем без -ing: *Have*."
      },
      {
       "a": [
        "To have"
       ],
       "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     ],
     "retry": {
      "s": "Has a cup of tea, Mrs Hill!",
      "bad": 0,
      "fix": [
       "Have"
      ],
      "opts": [
       "Have",
       "Having",
       "To have"
      ],
      "why": "Угощаем — *Have a cup of tea!* — «Выпейте чашку чая!»",
      "wrong": [
       {
        "a": [
         "Having"
        ],
        "why": "Угощаем без -ing: *Have*."
       },
       {
        "a": [
         "To have"
        ],
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ]
     }
    },
    {
     "s": "Turn left at the bank, then goes straight on.",
     "bad": 6,
     "fix": [
      "go"
     ],
     "opts": [
      "go",
      "going",
      "to go"
     ],
     "why": "Вторая команда тоже без -s: *then go straight on*.",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "Команда без -ing: *go*."
      },
      {
       "a": [
        "to go"
       ],
       "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
      }
     ],
     "pick": {
      "0": "*Turn* — верно: глагол без -s. Ошибка в другом слове."
     },
     "retry": {
      "s": "Cut the paper, then folds it in half.",
      "bad": 4,
      "fix": [
       "fold"
      ],
      "opts": [
       "fold",
       "folding",
       "to fold"
      ],
      "why": "Вторая команда тоже без -s: *then fold it in half*.",
      "wrong": [
       {
        "a": [
         "folding"
        ],
        "why": "Команда без -ing: *fold*."
       },
       {
        "a": [
         "to fold"
        ],
        "why": "Глагол идёт без *to*: фраза начинается сразу с глагола."
       }
      ],
      "pick": {
       "0": "*Cut* — верно: глагол без -s. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
