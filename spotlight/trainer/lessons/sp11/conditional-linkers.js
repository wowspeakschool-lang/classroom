/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-conditional-linkers",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditional linkers",
 "title": "Conditional linkers: even if, what if, otherwise, only if",
 "memo": {
  "rule": "Кроме if, условие вводят и другие связки — у каждой свой оттенок: «даже если», «а что, если», «иначе», «если бы не», «только если».",
  "table": {
   "head": [
    "Связка",
    "Пример"
   ],
   "rows": [
    [
     "{b:even if}\nдаже если",
     "{b:Even if} it rains, we'll go.\nДаже если пойдёт дождь, мы пойдём."
    ],
    [
     "{b:what if}, {b:supposing}\nа что, если; предположим",
     "{b:What if} we miss the train?\nА что, если мы опоздаем на поезд?\n{b:Supposing} the shop is closed, what will we do?\nПредположим, магазин закрыт. Что будем делать?"
    ],
    [
     "{o:otherwise}, {o:or else}\nиначе, а то",
     "Hurry up, {o:otherwise} you'll be late.\nПоторопись, иначе опоздаешь.\nGet up now {o:or else} you'll miss the bus.\nВставай, а то опоздаешь на автобус."
    ],
    [
     "{p:but for} + предмет\nесли бы не",
     "{p:But for} your help, I would have failed.\nЕсли бы не твоя помощь, я бы провалился."
    ],
    [
     "{g:only if}\nтолько если",
     "You'll get in {g:only if} you have a ticket.\nТебя пустят, только если у тебя есть билет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Only if в начале — порядок как в вопросе",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Only if *в конце*",
      "You {o:will be} allowed in only if you are dressed formally.\nТебя пустят, только если ты будешь в официальной одежде."
     ],
     [
      "Only if *в начале*",
      "{g:Only if} you are dressed formally {o:will you} be allowed in.\nТолько если ты будешь в официальной одежде, тебя пустят."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Even it rains, we'll go.",
    "good": "Even if it rains, we'll go.",
    "why": "«Даже если» — *even if*, без if нельзя."
   },
   {
    "bad": "Only if you have a ticket you will get in.",
    "good": "Only if you have a ticket will you get in.",
    "why": "Only if впереди — дальше *will you*, как в вопросе."
   },
   {
    "bad": "Hurry up, otherwise you miss the bus.",
    "good": "Hurry up, otherwise you'll miss the bus.",
    "why": "После otherwise — что *будет*: will + глагол."
   }
  ],
  "remember": "{b:even if} — «даже если» (всё равно). {o:otherwise / or else} — «иначе». {g:Only if} в начале → дальше {o:will you / can you} — как в вопросе.",
  "note": "После even if, what if, supposing, only if о будущем — Present Simple, как после if: What if we {b:miss}… (не will miss). but for — «если бы не»: после него предмет (but for the map), во второй части — would.",
  "examples": [
   {
    "en": "Get up now or else you'll miss your appointment.",
    "ru": "Вставай сейчас же, а то опоздаешь на приём."
   },
   {
    "en": "Even if I don't get into university, I'll find a good job.",
    "ru": "Даже если я не поступлю в университет, я найду хорошую работу."
   },
   {
    "en": "What if the interview goes badly?",
    "ru": "А что, если собеседование пройдёт плохо?"
   },
   {
    "en": "Only if you are dressed formally will you be allowed in.",
    "ru": "Тебя пустят, только если ты будешь в официальной одежде."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какая связка по смыслу?",
   "hint": "even if — «даже если», only if — «только если», otherwise / or else — «иначе», what if — «а что, если?».",
   "items": [
    {
     "q": "___ it's cold, I'll go swimming. I love the sea!",
     "opts": [
      {
       "t": "Even if",
       "ok": true,
       "why": "«*Даже если* холодно, всё равно пойду купаться» — *Even if*."
      },
      {
       "t": "Only if",
       "why": "«Пойду купаться, только если холодно» — странный смысл. Здесь «даже если»: *Even if*."
      },
      {
       "t": "Otherwise",
       "why": "otherwise — «иначе», с него условие не начинают. Нужно «даже если»: *Even if*."
      }
     ],
     "retry": {
      "q": "___ he apologises, I won't forgive him.",
      "opts": [
       {
        "t": "Even if",
        "ok": true,
        "why": "«*Даже если* извинится, не прощу» — *Even if*."
       },
       {
        "t": "Only if",
        "why": "«Не прощу, только если извинится» — наоборот. Нужно «даже если»: *Even if*."
       },
       {
        "t": "What if",
        "why": "what if — «а что, если?», это вопрос. Здесь «даже если»: *Even if*."
       }
      ]
     }
    },
    {
     "q": "Take an umbrella, ___ you'll get wet.",
     "opts": [
      {
       "t": "otherwise",
       "ok": true,
       "why": "«Возьми зонт, *иначе* промокнешь» — *otherwise*."
      },
      {
       "t": "even if",
       "why": "«Возьми зонт, даже если промокнешь» — не тот смысл. Нужно «иначе»: *otherwise*."
      },
      {
       "t": "only if",
       "why": "«Возьми зонт, только если промокнешь» — не тот смысл. Нужно «иначе»: *otherwise*."
      }
     ],
     "retry": {
      "q": "Write the address down, ___ you'll forget it.",
      "opts": [
       {
        "t": "or else",
        "ok": true,
        "why": "«Запиши адрес, *а то* забудешь» — *or else*."
       },
       {
        "t": "even if",
        "why": "«Запиши адрес, даже если забудешь» — не тот смысл. Нужно «а то»: *or else*."
       },
       {
        "t": "what if",
        "why": "what if — «а что, если?», это вопрос. Нужно «а то»: *or else*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку или форму",
   "hint": "Впиши по-английски то, что в скобках. Only if впереди — дальше порядок как в вопросе: will you…",
   "items": [
    {
     "q": "'___ (а что, если) we get lost in the forest?' 'Don't worry, I've got a map.'",
     "answers": [
      "What if"
     ],
     "why": "«А что, если…?» — *What if*.",
     "wrong": [
      {
       "a": [
        "If"
       ],
       "why": "Просто if — «если». Вопрос «а что, если?» — *What if*."
      },
      {
       "a": [
        "Even if"
       ],
       "why": "even if — «даже если». Нужно «а что, если?»: *What if*."
      }
     ],
     "other": "а что, если = what if.",
     "retry": {
      "q": "'___ (а что, если) nobody comes to the party?' 'Then we'll eat all the cake ourselves!'",
      "answers": [
       "What if"
      ],
      "why": "«А что, если…?» — *What if*.",
      "wrong": [
       {
        "a": [
         "If"
        ],
        "why": "Просто if — «если». Вопрос «а что, если?» — *What if*."
       },
       {
        "a": [
         "Even if"
        ],
        "why": "even if — «даже если». Нужно «а что, если?»: *What if*."
       }
      ],
      "other": "а что, если = what if."
     }
    },
    {
     "q": "___ (даже если) the tickets are expensive, we'll go to the concert.",
     "answers": [
      "Even if"
     ],
     "why": "«Даже если» — *even if*.",
     "wrong": [
      {
       "a": [
        "Even"
       ],
       "why": "Без if нельзя: *Even if*."
      },
      {
       "a": [
        "If"
       ],
       "why": "Просто if — «если». Нужно «даже если»: *Even if*."
      }
     ],
     "other": "даже если = even if.",
     "retry": {
      "q": "I'll finish this essay tonight ___ (даже если) it takes me hours.",
      "answers": [
       "even if"
      ],
      "why": "«Даже если» — *even if*.",
      "wrong": [
       {
        "a": [
         "even"
        ],
        "why": "Без if нельзя: *even if*."
       },
       {
        "a": [
         "if"
        ],
        "why": "Просто if — «если». Нужно «даже если»: *even if*."
       }
      ],
      "other": "даже если = even if."
     }
    },
    {
     "q": "Only if you book in advance ___ (you / get) a table tonight.",
     "answers": [
      "will you get",
      "can you get"
     ],
     "why": "Only if впереди — дальше порядок как в вопросе: *will you get* (или *can you get*).",
     "wrong": [
      {
       "a": [
        "you will get"
       ],
       "why": "Only if стоит в начале — порядок как в вопросе: *will you get*."
      },
      {
       "a": [
        "you get"
       ],
       "why": "Нужно будущее и порядок как в вопросе: *will you get*."
      },
      {
       "a": [
        "do you get"
       ],
       "why": "Речь о будущем (tonight): *will you get*."
      }
     ],
     "other": "Only if … will you…",
     "retry": {
      "q": "Only if you have a pass ___ (you / be) allowed into the lab tomorrow.",
      "answers": [
       "will you be"
      ],
      "why": "Only if впереди — дальше порядок как в вопросе: *will you be*.",
      "wrong": [
       {
        "a": [
         "you will be"
        ],
        "why": "Only if стоит в начале — порядок как в вопросе: *will you be*."
       },
       {
        "a": [
         "are you"
        ],
        "why": "Речь о будущем (tomorrow): *will you be*."
       },
       {
        "a": [
         "you are"
        ],
        "why": "Нужно будущее и порядок как в вопросе: *will you be*."
       }
      ],
      "other": "Only if … will you be…"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Завтра собеседование",
   "hint": "what if — «а что, если?», even if — «даже если», or else / otherwise — «а то», but for — «если бы не». Only if впереди — will you…",
   "items": [
    {
     "names": [
      "Chloe",
      "Nick"
     ],
     "scene": "Завтра у Ника собеседование в университет. Хлоя его подбадривает.",
     "lines": [
      {
       "who": 0,
       "t": "Your university interview is tomorrow, isn't it?"
      },
      {
       "who": 1,
       "t": "Yes, and I'm so nervous. ___ I forget everything?",
       "opts": [
        {
         "t": "What if",
         "why": "«*А что, если* я всё забуду?» — *What if*.",
         "ok": true
        },
        {
         "t": "Even if",
         "why": "even if — «даже если», это не вопрос. Нужно «а что, если?»: *What if*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You won't! ___ you feel nervous, you'll do fine. You know your subject.",
       "opts": [
        {
         "t": "Even if",
         "why": "«*Даже если* будешь волноваться, справишься» — *Even if*.",
         "ok": true
        },
        {
         "t": "Only if",
         "why": "«Справишься, только если будешь волноваться» — странный смысл. Нужно *Even if*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I hope so. I have to leave at seven."
      },
      {
       "who": 0,
       "t": "Then set two alarms, ___ you'll oversleep!",
       "opts": [
        {
         "t": "or else",
         "why": "«Поставь два будильника, *а то* проспишь» — *or else*.",
         "ok": true
        },
        {
         "t": "even if",
         "why": "«Поставь будильники, даже если проспишь» — не тот смысл. Нужно «а то»: *or else*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. ___ my mum, I would have forgotten my documents last time!",
       "opts": [
        {
         "t": "But for",
         "why": "«*Если бы не* мама, я бы забыл документы» — *But for*.",
         "ok": true
        },
        {
         "t": "Even if",
         "why": "После even if нужно «кто + глагол». Здесь «если бы не мама»: *But for*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And remember: only if you are on time ___ you.",
       "opts": [
        {
         "t": "will they see",
         "why": "Only if впереди — дальше порядок как в вопросе: *will they see*.",
         "ok": true
        },
        {
         "t": "they will see",
         "why": "Only if стоит в начале — порядок как в вопросе: *will they see*."
        }
       ]
      }
     ],
     "why": "What if, Even if, or else, But for, only if … will they see.",
     "retry": {
      "names": [
       "Jess",
       "Owen"
      ],
      "scene": "Джесс и Оуэн собираются в горы на выходные.",
      "lines": [
       {
        "who": 0,
        "t": "Are we still going to the mountains on Saturday?"
       },
       {
        "who": 1,
        "t": "Yes, ___ it rains. I've got good waterproofs.",
        "opts": [
         {
          "t": "even if",
          "why": "«Да, *даже если* пойдёт дождь» — *even if*.",
          "ok": true
         },
         {
          "t": "only if",
          "why": "«Да, только если пойдёт дождь» — наоборот. Нужно *even if*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ the bus doesn't come?",
        "opts": [
         {
          "t": "Supposing",
          "why": "«*А вдруг* (предположим) автобус не придёт?» — *Supposing*.",
          "ok": true
         },
         {
          "t": "Otherwise",
          "why": "otherwise — «иначе», с него вопрос-условие не начинают. Нужно *Supposing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then Dad will drive us. But we must leave early, ___ we won't reach the top before dark.",
        "opts": [
         {
          "t": "otherwise",
          "why": "«Надо выйти рано, *иначе* не дойдём до вершины» — *otherwise*.",
          "ok": true
         },
         {
          "t": "even if",
          "why": "«Выйти рано, даже если не дойдём» — не тот смысл. Нужно «иначе»: *otherwise*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can we take the cable car down?"
       },
       {
        "who": 1,
        "t": "Only if the weather is good ___.",
        "opts": [
         {
          "t": "will it run",
          "why": "Only if впереди — дальше порядок как в вопросе: *will it run*.",
          "ok": true
         },
         {
          "t": "it will run",
          "why": "Only if стоит в начале — порядок как в вопросе: *will it run*."
         }
        ]
       }
      ],
      "why": "even if, Supposing, otherwise, Only if … will it run."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит связка?",
   "hint": "Вспомни таблицу в памятке.",
   "say": "Соедини связку с переводом.",
   "items": [
    {
     "pairs": [
      {
       "l": "even if",
       "r": "даже если",
       "why": "even if — «даже если»: всё равно случится."
      },
      {
       "l": "what if",
       "r": "а что, если…?",
       "why": "what if — вопрос «а что, если…?»."
      },
      {
       "l": "otherwise",
       "r": "иначе",
       "why": "otherwise — «иначе»."
      },
      {
       "l": "but for",
       "r": "если бы не",
       "why": "but for — «если бы не»: but for your help."
      },
      {
       "l": "only if",
       "r": "только если",
       "why": "only if — «только если»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "supposing",
        "r": "предположим, что",
        "why": "supposing — «предположим, что», «а вдруг»."
       },
       {
        "l": "or else",
        "r": "а то",
        "why": "or else — «а то», «иначе»."
       },
       {
        "l": "even if",
        "r": "даже если",
        "why": "even if — «даже если»."
       },
       {
        "l": "only if",
        "r": "только при условии, что",
        "why": "only if — «только если», «только при условии»."
       },
       {
        "l": "but for",
        "r": "если бы не",
        "why": "but for — «если бы не»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "otherwise / or else = «иначе»: сначала совет, потом что будет. Only if в начале — will you / can you, как в вопросе.",
   "items": [
    {
     "src": "If you don't leave now, you'll miss the train.",
     "task": "Перепиши с otherwise: Leave now, otherwise …",
     "answers": [
      "Leave now, otherwise you'll miss the train.",
      "Leave now, otherwise you will miss the train."
     ],
     "why": "otherwise = «иначе»: Leave now, otherwise you'll miss the train.",
     "wrong": [
      {
       "a": [
        "Leave now, otherwise you miss the train."
       ],
       "why": "После otherwise — что будет: *you'll miss*."
      },
      {
       "a": [
        "Leave now, otherwise you won't miss the train."
       ],
       "why": "otherwise уже значит «иначе» — «иначе опоздаешь»: *you'll miss*."
      }
     ],
     "other": "Leave now, otherwise you'll…",
     "retry": {
      "src": "If you don't write it down, you'll forget it.",
      "task": "Перепиши с or else: Write it down, or else …",
      "answers": [
       "Write it down, or else you'll forget it.",
       "Write it down, or else you will forget it."
      ],
      "why": "or else = «а то»: Write it down, or else you'll forget it.",
      "wrong": [
       {
        "a": [
         "Write it down, or else you forget it."
        ],
        "why": "После or else — что будет: *you'll forget*."
       },
       {
        "a": [
         "Write it down, or else you won't forget it."
        ],
        "why": "or else уже значит «а то» — «а то забудешь»: *you'll forget*."
       }
      ],
      "other": "Write it down, or else you'll…"
     }
    },
    {
     "src": "You'll get a good job only if you study hard.",
     "task": "Начни так: Only if you study hard …",
     "answers": [
      "Only if you study hard will you get a good job."
     ],
     "why": "Only if впереди — дальше порядок как в вопросе: *will you get*.",
     "wrong": [
      {
       "a": [
        "Only if you study hard you will get a good job."
       ],
       "why": "Only if стоит в начале — порядок как в вопросе: *will you get*."
      },
      {
       "a": [
        "Only if you will study hard will you get a good job."
       ],
       "why": "После only if will не ставят: *you study*."
      }
     ],
     "other": "Only if you study hard will you…",
     "retry": {
      "src": "You can use the lab only if a teacher is present.",
      "task": "Начни так: Only if a teacher is present …",
      "answers": [
       "Only if a teacher is present can you use the lab."
      ],
      "why": "Only if впереди — дальше порядок как в вопросе: *can you use*.",
      "wrong": [
       {
        "a": [
         "Only if a teacher is present you can use the lab."
        ],
        "why": "Only if стоит в начале — порядок как в вопросе: *can you use*."
       },
       {
        "a": [
         "Only if a teacher is present will you can use the lab."
        ],
        "why": "will и can вместе не ставят: *can you use*."
       }
      ],
      "other": "Only if a teacher is present can you…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «иначе»",
   "hint": "otherwise и or else значат «иначе, а то». even if — «даже если», what if / supposing — «а что, если».",
   "items": [
    {
     "task": "Нажми на все слова со значением «иначе, а то» (в or else нажми оба слова).",
     "text": "Leave early, otherwise you'll be late. Even if you feel nervous, smile. Take your documents, or else they won't see you. What if they ask about your hobbies? Tell the truth, otherwise they'll notice.",
     "ok": [
      2,
      15,
      16,
      31
     ],
     "why": "otherwise, or else — «иначе». even if — «даже если», what if — «а что, если».",
     "notes": {
      "6": "even if — «даже если», а не «иначе».",
      "21": "what if — «а что, если?», а не «иначе»."
     },
     "retry": {
      "task": "Нажми на все слова со значением «иначе, а то» (в or else нажми оба слова).",
      "text": "Wear a helmet, otherwise you could get hurt. Supposing it rains, we'll ride tomorrow. Check your brakes, or else you might crash. Even if you're tired, don't stop on the road. Drink water, otherwise you'll feel dizzy.",
      "ok": [
       3,
       17,
       18,
       33
      ],
      "why": "otherwise, or else — «иначе». supposing — «предположим», even if — «даже если».",
      "notes": {
       "8": "supposing — «предположим, а вдруг», а не «иначе».",
       "22": "even if — «даже если», а не «иначе»."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное (можно два слова, например even if).",
   "items": [
    {
     "s": "Even you're tired, you must finish the essay.",
     "bad": 0,
     "fix": [
      "Even if"
     ],
     "why": "«Даже если» — *even if*, без if нельзя.",
     "wrong": [
      {
       "a": [
        "If"
       ],
       "why": "Просто if — «если». Нужно «даже если»: *Even if*."
      }
     ],
     "pick": {
      "1": "*you're* на месте. Ошибка — в связке перед ним.",
      "4": "*must* на месте."
     },
     "retry": {
      "s": "Even he apologises, I won't forgive him.",
      "bad": 0,
      "fix": [
       "Even if"
      ],
      "why": "«Даже если» — *even if*, без if нельзя.",
      "wrong": [
       {
        "a": [
         "If"
        ],
        "why": "Просто if — «если». Нужно «даже если»: *Even if*."
       }
      ],
      "pick": {
       "2": "*apologises* на месте. Ошибка — в связке.",
       "4": "*won't* на месте."
      }
     }
    },
    {
     "s": "Hurry up, otherwise you miss the bus.",
     "bad": 4,
     "fix": [
      "'ll miss",
      "will miss"
     ],
     "why": "После otherwise — что будет: *will miss*.",
     "wrong": [
      {
       "a": [
        "missed"
       ],
       "why": "Это будущее: *will miss*."
      },
      {
       "a": [
        "misses"
       ],
       "why": "Это будущее: *will miss*."
      }
     ],
     "pick": {
      "2": "*otherwise* на месте: «иначе». Ошибка — в глаголе дальше."
     },
     "retry": {
      "s": "Take your keys, or else you are locked out.",
      "bad": 6,
      "fix": [
       "'ll be",
       "will be"
      ],
      "why": "После or else — что будет: *will be*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Это будущее: *will be*."
       }
      ],
      "pick": {
       "4": "*or else* на месте: «а то». Ошибка — в глаголе дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "even if — с if. Only if в начале — will you… После what if о будущем — Present Simple. После otherwise — will.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "even if, otherwise + will, but for the map — верно. Only if… *will you get*; What if we *miss*.",
     "rows": [
      {
       "s": "Even if it rains, we'll have the picnic.",
       "ok": true,
       "why": "Верно: even if — «даже если».",
       "brief": "Да: Even if it rains."
      },
      {
       "s": "Only if you have a ticket you will get in.",
       "ok": false,
       "why": "Only if впереди — порядок как в вопросе: *will you get* in.",
       "brief": "Нужно: will you get in."
      },
      {
       "s": "Hurry up, otherwise we'll be late.",
       "ok": true,
       "why": "Верно: otherwise — «иначе», дальше will.",
       "brief": "Да: otherwise we'll be."
      },
      {
       "s": "But for the map, we would have got lost.",
       "ok": true,
       "why": "Верно: but for + предмет — «если бы не карта».",
       "brief": "Да: But for the map."
      },
      {
       "s": "What if we will miss the last bus?",
       "ok": false,
       "why": "После what if о будущем — Present Simple: What if we *miss*…",
       "brief": "Нужно: What if we miss."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "supposing, Only if … can you, or else you'll — верно. *Even if* you're busy; otherwise *you won't pass*.",
      "rows": [
       {
        "s": "Supposing the shop is closed, what will we do?",
        "ok": true,
        "why": "Верно: supposing + Present Simple.",
        "brief": "Да: Supposing the shop is closed."
       },
       {
        "s": "Even you're busy, call me.",
        "ok": false,
        "why": "«Даже если» — *even if*: Even if you're busy, call me.",
        "brief": "Нужно: Even if."
       },
       {
        "s": "Only if you finish your homework can you watch TV.",
        "ok": true,
        "why": "Верно: Only if впереди — can you.",
        "brief": "Да: can you watch."
       },
       {
        "s": "Get up now or else you'll miss your appointment.",
        "ok": true,
        "why": "Верно: or else — «а то», дальше will.",
        "brief": "Да: or else you'll miss."
       },
       {
        "s": "Study hard, otherwise you pass.",
        "ok": false,
        "why": "otherwise — «иначе»: иначе не сдашь — *you won't pass*.",
        "brief": "Нужно: otherwise you won't pass."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "even if — «даже если», what if / supposing — «а что, если», only if — «только если», otherwise / or else — «иначе», but for — «если бы не».",
   "items": [
    {
     "q": "Какая связка значит «иначе»?",
     "cards": [
      {
       "t": "even if",
       "why": "even if — «даже если»."
      },
      {
       "t": "what if",
       "why": "what if — «а что, если?»."
      },
      {
       "t": "supposing",
       "why": "supposing — «предположим»."
      },
      {
       "t": "otherwise",
       "ok": true,
       "why": "Лишнее: otherwise — «иначе». Остальные вводят условие «если»."
      },
      {
       "t": "only if",
       "why": "only if — «только если»."
      }
     ],
     "why": "otherwise — «иначе». even if, what if, supposing, only if — разные «если».",
     "retry": {
      "q": "Какая связка значит «если бы не»?",
      "cards": [
       {
        "t": "but for",
        "ok": true,
        "why": "Лишнее: but for — «если бы не»: but for your help. Остальные — другие значения."
       },
       {
        "t": "even if",
        "why": "even if — «даже если»."
       },
       {
        "t": "or else",
        "why": "or else — «а то, иначе»."
       },
       {
        "t": "only if",
        "why": "only if — «только если»."
       },
       {
        "t": "what if",
        "why": "what if — «а что, если?»."
       }
      ],
      "why": "but for — «если бы не». Остальные значат другое."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее — оно не понадобится.",
   "items": [
    {
     "ru": "Только если придёшь вовремя, увидишь начало фильма.",
     "words": [
      "Only",
      "if",
      "you",
      "arrive",
      "on",
      "time",
      "will",
      "you",
      "see",
      "the",
      "start",
      "of",
      "the",
      "film"
     ],
     "answer": "Only if you arrive on time will you see the start of the film.",
     "why": "Only if впереди — дальше порядок как в вопросе: *will you see*.",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "do не нужен — речь о будущем: will you see."
     },
     "alt": [
      "You will see the start of the film only if you arrive on time."
     ],
     "other": "Only if you arrive on time will you see…",
     "retry": {
      "ru": "Возьми карту, иначе заблудишься.",
      "words": [
       "Take",
       "a",
       "map,",
       "otherwise",
       "you'll",
       "get",
       "lost"
      ],
      "answer": "Take a map, otherwise you'll get lost.",
      "why": "otherwise — «иначе»: Take a map, otherwise you'll get lost.",
      "extra": [
       "even"
      ],
      "extraWhy": {
       "even": "even if — «даже если». Здесь «иначе» — otherwise."
      },
      "other": "Take a map, otherwise you'll…"
     }
    }
   ]
  }
 ]
};
