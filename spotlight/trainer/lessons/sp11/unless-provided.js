/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-unless-provided",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditional linkers",
 "title": "unless, provided, as long as: Unless you hurry, you'll miss the bus",
 "memo": {
  "rule": "{r:unless} = {r:if … not} («если не»). {g:provided, providing (that), as long as, on condition (that)} = «при условии, что», «если только». После всех них — Present Simple, как после if.",
  "table": {
   "head": [
    "Связка",
    "Пример"
   ],
   "rows": [
    [
     "{r:unless}\nесли *не*",
     "{r:Unless} you {b:hurry}, you'll miss the bus.\nЕсли не поторопишься, опоздаешь на автобус."
    ],
    [
     "{g:provided (that)}\n{g:providing (that)}\nпри условии, что",
     "You'll get a good mark {g:provided} you {b:finish} on time.\nПолучишь хорошую оценку при условии, что сдашь вовремя."
    ],
    [
     "{g:as long as}\nесли только",
     "I'll lend you my bike {g:as long as} you {b:bring} it back.\nОдолжу велосипед, если только вернёшь."
    ],
    [
     "{g:on condition (that)}\nпри условии, что (строгое)",
     "He'll get the job {g:on condition that} he {b:starts} on Monday.\nОн получит работу при условии, что выйдет в понедельник."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где ставить запятую",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Условие *впереди* — {g:запятая}",
      "If it rains{g:,} we'll stay in.\nЕсли пойдёт дождь, останемся дома.\nUnless you hurry{g:,} you'll be late.\nЕсли не поторопишься, опоздаешь."
     ],
     [
      "Условие *в конце* — {r:без запятой}",
      "We'll stay in if it rains.\nОстанемся дома, если пойдёт дождь.\nYou'll be late unless you hurry.\nОпоздаешь, если не поторопишься."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't hurry, you'll be late.",
    "good": "Unless you hurry, you'll be late.",
    "why": "unless уже значит «если не» — второе «не» *лишнее*."
   },
   {
    "bad": "We'll stay at home, if it rains.",
    "good": "We'll stay at home if it rains.",
    "why": "Условие в конце — *без запятой*."
   },
   {
    "bad": "I'll lend you my camera as long as you will be careful.",
    "good": "I'll lend you my camera as long as you are careful.",
    "why": "После связки will *не ставят*, как после if."
   }
  ],
  "remember": "{r:unless} = if + {r:not}: Unless you hurry = If you {r:don't} hurry. Поэтому после unless глагол *без* not.",
  "note": "По-русски запятая перед «если» есть всегда, а по-английски — только когда условие впереди. that после provided и on condition можно не говорить.",
  "examples": [
   {
    "en": "Unless you book now, there won't be any tickets left.",
    "ru": "Если не забронируешь сейчас, билетов не останется."
   },
   {
    "en": "You'll get into university provided that you pass all your exams.",
    "ru": "Ты поступишь в университет при условии, что сдашь все экзамены."
   },
   {
    "en": "As long as we leave early, we'll avoid the traffic.",
    "ru": "Если только выедем пораньше, не попадём в пробки."
   },
   {
    "en": "Dad will lend me his car on condition that I drive carefully.",
    "ru": "Папа одолжит мне машину при условии, что я буду водить осторожно."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какая связка по смыслу?",
   "hint": "unless — «если не». provided, as long as — «при условии, что». Переведи предложение и проверь смысл.",
   "items": [
    {
     "q": "___ you hurry, you'll miss the bus.",
     "opts": [
      {
       "t": "Unless",
       "ok": true,
       "why": "«*Если не* поторопишься, опоздаешь» — *Unless*."
      },
      {
       "t": "If",
       "why": "«Если поторопишься, опоздаешь на автобус» — бессмыслица. Нужно «если не»: *Unless*."
      },
      {
       "t": "As long as",
       "why": "«При условии, что поторопишься, опоздаешь» — бессмыслица. Нужно «если не»: *Unless*."
      }
     ],
     "retry": {
      "q": "___ you study, you won't pass the exam.",
      "opts": [
       {
        "t": "Unless",
        "ok": true,
        "why": "«*Если не* будешь заниматься, не сдашь» — *Unless*."
       },
       {
        "t": "If",
        "why": "«Если будешь заниматься, не сдашь» — бессмыслица. Нужно «если не»: *Unless*."
       },
       {
        "t": "Provided",
        "why": "«При условии, что будешь заниматься, не сдашь» — бессмыслица. *Unless*."
       }
      ]
     }
    },
    {
     "q": "I'll lend you my laptop ___ you bring it back by Friday.",
     "opts": [
      {
       "t": "as long as",
       "ok": true,
       "why": "«Одолжу, *если только* вернёшь к пятнице» — *as long as*."
      },
      {
       "t": "unless",
       "why": "«Одолжу, если не вернёшь» — наоборот. Нужно «при условии, что»: *as long as*."
      }
     ],
     "retry": {
      "q": "We'll go hiking on Sunday ___ the weather is good.",
      "opts": [
       {
        "t": "provided",
        "ok": true,
        "why": "«Пойдём в поход *при условии, что* погода будет хорошей» — *provided*."
       },
       {
        "t": "unless",
        "why": "«Пойдём в поход, если погода не будет хорошей» — наоборот. Нужно *provided*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "После unless, provided, as long as, on condition that — Present Simple, без will. unless уже значит «если не» — второе not не нужно.",
   "items": [
    {
     "q": "Unless you ___ (book) now, there won't be any tickets left.",
     "answers": [
      "book"
     ],
     "why": "unless = «если не»: Unless you *book*.",
     "wrong": [
      {
       "a": [
        "don't book"
       ],
       "why": "unless уже значит «если не» — второе не лишнее: *book*."
      },
      {
       "a": [
        "will book"
       ],
       "why": "После unless will не ставят: *book*."
      }
     ],
     "other": "unless + Present Simple без not.",
     "retry": {
      "q": "Unless it ___ (stop) raining, we won't go out.",
      "answers": [
       "stops"
      ],
      "why": "unless = «если не»: Unless it *stops*.",
      "wrong": [
       {
        "a": [
         "doesn't stop"
        ],
        "why": "unless уже значит «если не» — второе не лишнее: *stops*."
       },
       {
        "a": [
         "will stop"
        ],
        "why": "После unless will не ставят: *stops*."
       },
       {
        "a": [
         "stop"
        ],
        "why": "it — окончание -s: *stops*."
       }
      ],
      "other": "unless + Present Simple без not."
     }
    },
    {
     "q": "Provided that you ___ (finish) your project on time, you'll get a good mark.",
     "answers": [
      "finish"
     ],
     "why": "После provided that — *Present Simple*: you finish.",
     "wrong": [
      {
       "a": [
        "will finish"
       ],
       "why": "После provided that will не ставят: *finish*."
      },
      {
       "a": [
        "finished"
       ],
       "why": "Это условие о будущем: Present Simple *finish*."
      }
     ],
     "other": "provided that + Present Simple.",
     "retry": {
      "q": "As long as we ___ (leave) early, we'll avoid the traffic.",
      "answers": [
       "leave"
      ],
      "why": "После as long as — *Present Simple*: we leave.",
      "wrong": [
       {
        "a": [
         "will leave"
        ],
        "why": "После as long as will не ставят: *leave*."
       },
       {
        "a": [
         "left"
        ],
        "why": "Это условие о будущем: Present Simple *leave*."
       }
      ],
      "other": "as long as + Present Simple."
     }
    },
    {
     "q": "I'll lend you my bike on condition that you ___ (not / ride) it in the rain.",
     "answers": [
      "don't ride",
      "do not ride"
     ],
     "why": "После on condition that — Present Simple: you *don't ride*.",
     "wrong": [
      {
       "a": [
        "won't ride"
       ],
       "why": "После on condition that won't не ставят: *don't ride*."
      },
      {
       "a": [
        "doesn't ride"
       ],
       "why": "you — don't: *don't ride*."
      }
     ],
     "other": "on condition that + don't + глагол.",
     "retry": {
      "q": "Grandma will let us stay up on condition that we ___ (not / make) any noise.",
      "answers": [
       "don't make",
       "do not make"
      ],
      "why": "После on condition that — Present Simple: we *don't make*.",
      "wrong": [
       {
        "a": [
         "won't make"
        ],
        "why": "После on condition that won't не ставят: *don't make*."
       },
       {
        "a": [
         "doesn't make"
        ],
        "why": "we — don't: *don't make*."
       }
      ],
      "other": "on condition that + don't + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Где нужна запятая?",
   "hint": "Условие (if, unless, provided…) впереди — запятая. Условие в конце — без запятой.",
   "say": "Запятые убраны. Реши, нужна ли запятая в предложении.",
   "items": [
    {
     "cols": [
      "Нужна запятая",
      "Без запятой"
     ],
     "cards": [
      {
       "t": "If you're late we'll go without you.",
       "c": 0,
       "why": "Условие впереди: If you're late*,* we'll…"
      },
      {
       "t": "Unless it rains we'll play tennis.",
       "c": 0,
       "why": "Условие впереди: Unless it rains*,* we'll…"
      },
      {
       "t": "As long as you're careful you'll be fine.",
       "c": 0,
       "why": "Условие впереди: As long as you're careful*,* you'll…"
      },
      {
       "t": "Provided that we leave now we'll catch the train.",
       "c": 0,
       "why": "Условие впереди: Provided that we leave now*,* we'll…"
      },
      {
       "t": "I'll call you if I need help.",
       "c": 1,
       "why": "Условие в конце — без запятой."
      },
      {
       "t": "She won't come unless you invite her.",
       "c": 1,
       "why": "Условие в конце — без запятой."
      },
      {
       "t": "We'll win as long as we play together.",
       "c": 1,
       "why": "Условие в конце — без запятой."
      },
      {
       "t": "You'll get the job provided you do well at the interview.",
       "c": 1,
       "why": "Условие в конце — без запятой."
      }
     ],
     "why": "Условие впереди — запятая после него. Условие в конце — без запятой.",
     "retry": {
      "cols": [
       "Нужна запятая",
       "Без запятой"
      ],
      "cards": [
       {
        "t": "Unless you hurry you'll be late.",
        "c": 0,
        "why": "Условие впереди: Unless you hurry*,* you'll…"
       },
       {
        "t": "If they offer me the job I'll take it.",
        "c": 0,
        "why": "Условие впереди: If they offer me the job*,* I'll…"
       },
       {
        "t": "Provided it's sunny we'll have a picnic.",
        "c": 0,
        "why": "Условие впереди: Provided it's sunny*,* we'll…"
       },
       {
        "t": "As long as you help me I'll finish today.",
        "c": 0,
        "why": "Условие впереди: As long as you help me*,* I'll…"
       },
       {
        "t": "I won't go unless you come too.",
        "c": 1,
        "why": "Условие в конце — без запятой."
       },
       {
        "t": "She'll pass if she works hard.",
        "c": 1,
        "why": "Условие в конце — без запятой."
       },
       {
        "t": "We'll stay as long as the music is good.",
        "c": 1,
        "why": "Условие в конце — без запятой."
       },
       {
        "t": "You'll feel better provided you rest.",
        "c": 1,
        "why": "Условие в конце — без запятой."
       }
      ],
      "why": "Условие впереди — запятая после него. Условие в конце — без запятой."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Отпустят ли на фестиваль?",
   "hint": "unless — «если не», as long as / provided / on condition that — «при условии, что». После них — Present Simple.",
   "items": [
    {
     "names": [
      "Zoe",
      "Harry"
     ],
     "scene": "Гарри уговаривает родителей отпустить его на музыкальный фестиваль.",
     "lines": [
      {
       "who": 0,
       "t": "Is your dad letting you go to the music festival?"
      },
      {
       "who": 1,
       "t": "Yes, ___ I call him every evening.",
       "opts": [
        {
         "t": "as long as",
         "why": "«Отпустит, *если только* буду звонить» — *as long as*.",
         "ok": true
        },
        {
         "t": "unless",
         "why": "«Отпустит, если не буду звонить» — наоборот. Нужно *as long as*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's fair."
      },
      {
       "who": 1,
       "t": "But he won't let me go ___ I finish my project first.",
       "opts": [
        {
         "t": "unless",
         "why": "«Не отпустит, *если не* закончу проект» — *unless*.",
         "ok": true
        },
        {
         "t": "provided",
         "why": "«Не отпустит при условии, что закончу» — наоборот. Нужно «если не»: *unless*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When is it due?"
      },
      {
       "who": 1,
       "t": "On Friday. Unless my laptop ___ down again, I'll finish it on time.",
       "opts": [
        {
         "t": "breaks",
         "why": "unless + Present Simple без not: *breaks*.",
         "ok": true
        },
        {
         "t": "doesn't break",
         "why": "unless уже значит «если не» — второе не лишнее: *breaks*."
        },
        {
         "t": "will break",
         "why": "После unless will не ставят: *breaks*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Mum will let me go on condition that I ___ all my money on the first day.",
       "opts": [
        {
         "t": "don't spend",
         "why": "После on condition that — Present Simple: *don't spend*.",
         "ok": true
        },
        {
         "t": "won't spend",
         "why": "После on condition that won't не ставят: *don't spend*."
        }
       ]
      }
     ],
     "why": "as long as I call, unless I finish, unless my laptop breaks, on condition that I don't spend.",
     "retry": {
      "names": [
       "Lucy",
       "Ryan"
      ],
      "scene": "Люси просит у брата фотоаппарат на школьную экскурсию.",
      "lines": [
       {
        "who": 0,
        "t": "Can I borrow your camera for the school trip?"
       },
       {
        "who": 1,
        "t": "OK, ___ you bring it back on Monday.",
        "opts": [
         {
          "t": "provided",
          "why": "«Да, *при условии, что* вернёшь в понедельник» — *provided*.",
          "ok": true
         },
         {
          "t": "unless",
          "why": "«Да, если не вернёшь» — наоборот. Нужно *provided*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course! Anything else?"
       },
       {
        "who": 1,
        "t": "It'll get damaged ___ you keep it in its case.",
        "opts": [
         {
          "t": "unless",
          "why": "«Сломается, *если не* будешь держать в чехле» — *unless*.",
          "ok": true
         },
         {
          "t": "as long as",
          "why": "«Сломается при условии, что будешь держать в чехле» — наоборот. Нужно *unless*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I'll be careful, I promise."
       },
       {
        "who": 1,
        "t": "And as long as the battery ___ charged, you'll take great photos.",
        "opts": [
         {
          "t": "is",
          "why": "После as long as — Present Simple: *is*.",
          "ok": true
         },
         {
          "t": "will be",
          "why": "После as long as will не ставят: *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Unless you ___ me, I'll think everything is OK.",
        "opts": [
         {
          "t": "call",
          "why": "unless + Present Simple без not: *call*.",
          "ok": true
         },
         {
          "t": "don't call",
          "why": "unless уже значит «если не» — второе не лишнее: *call*."
         }
        ]
       }
      ],
      "why": "provided you bring, unless you keep, as long as the battery is, unless you call."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "unless = if … not: убери not. После связок — Present Simple, без will.",
   "items": [
    {
     "src": "If you don't practise, you won't improve.",
     "task": "Перепиши с unless: Unless you …",
     "answers": [
      "Unless you practise, you won't improve.",
      "Unless you practise, you will not improve."
     ],
     "why": "unless = if … not: If you don't practise → *Unless you practise*.",
     "wrong": [
      {
       "a": [
        "Unless you don't practise, you won't improve."
       ],
       "why": "unless уже значит «если не» — don't лишнее: *Unless you practise*."
      },
      {
       "a": [
        "Unless you will practise, you won't improve."
       ],
       "why": "После unless will не ставят: *Unless you practise*."
      }
     ],
     "other": "Unless you practise, …",
     "retry": {
      "src": "If Jack doesn't apologise, I won't talk to him.",
      "task": "Перепиши с unless: Unless Jack …",
      "answers": [
       "Unless Jack apologises, I won't talk to him.",
       "Unless Jack apologises, I will not talk to him."
      ],
      "why": "unless = if … not: If Jack doesn't apologise → *Unless Jack apologises*.",
      "wrong": [
       {
        "a": [
         "Unless Jack doesn't apologise, I won't talk to him."
        ],
        "why": "unless уже значит «если не» — doesn't лишнее: *Unless Jack apologises*."
       },
       {
        "a": [
         "Unless Jack apologise, I won't talk to him."
        ],
        "why": "Jack — он: окончание -s, *apologises*."
       }
      ],
      "other": "Unless Jack apologises, …"
     }
    },
    {
     "src": "I'll lend you my camera. But you must be careful with it.",
     "task": "Соедини с as long as: I'll lend you my camera as long as …",
     "answers": [
      "I'll lend you my camera as long as you are careful with it.",
      "I'll lend you my camera as long as you're careful with it.",
      "I will lend you my camera as long as you are careful with it.",
      "I will lend you my camera as long as you're careful with it."
     ],
     "why": "as long as + *Present Simple*: as long as you are careful.",
     "wrong": [
      {
       "a": [
        "I'll lend you my camera as long as you will be careful with it."
       ],
       "why": "После as long as will не ставят: *you are* careful."
      },
      {
       "a": [
        "I'll lend you my camera as long as you must be careful with it."
       ],
       "why": "После as long as — просто Present Simple: *you are* careful."
      }
     ],
     "other": "as long as you are careful…",
     "retry": {
      "src": "We'll have the party in the garden, but only if it doesn't rain.",
      "task": "Соедини с provided: We'll have the party in the garden provided …",
      "answers": [
       "We'll have the party in the garden provided it doesn't rain.",
       "We'll have the party in the garden provided that it doesn't rain.",
       "We will have the party in the garden provided it doesn't rain.",
       "We will have the party in the garden provided that it doesn't rain.",
       "We'll have the party in the garden provided it does not rain.",
       "We'll have the party in the garden provided that it does not rain."
      ],
      "why": "provided + *Present Simple*: provided it doesn't rain.",
      "wrong": [
       {
        "a": [
         "We'll have the party in the garden provided it won't rain."
        ],
        "why": "После provided won't не ставят: *it doesn't rain*."
       },
       {
        "a": [
         "We'll have the party in the garden provided it don't rain."
        ],
        "why": "it — doesn't: *it doesn't rain*."
       }
      ],
      "other": "provided it doesn't rain."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Условие впереди — запятая, в конце — без запятой. После unless — без not.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Запятая — только когда условие впереди. После unless — без not.",
     "rows": [
      {
       "s": "If it rains, we'll stay at home.",
       "ok": true,
       "why": "Верно: условие впереди — запятая.",
       "brief": "Да: запятая на месте."
      },
      {
       "s": "We'll stay at home, if it rains.",
       "ok": false,
       "why": "Условие в конце — без запятой: We'll stay at home if it rains.",
       "brief": "Запятая лишняя."
      },
      {
       "s": "Unless you hurry you'll be late.",
       "ok": false,
       "why": "Условие впереди — нужна запятая: Unless you hurry*,* you'll be late.",
       "brief": "Нужна запятая после hurry."
      },
      {
       "s": "Unless you don't study, you'll fail.",
       "ok": false,
       "why": "unless уже значит «если не»: *Unless you study*, you'll fail.",
       "brief": "Лишнее don't."
      },
      {
       "s": "You'll be fine as long as you're careful.",
       "ok": true,
       "why": "Верно: условие в конце — без запятой, после as long as — Present Simple.",
       "brief": "Да: всё на месте."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Запятая — только когда условие впереди. После unless — без not.",
      "rows": [
       {
        "s": "Provided that we leave now, we'll catch the train.",
        "ok": true,
        "why": "Верно: условие впереди — запятая.",
        "brief": "Да: запятая на месте."
       },
       {
        "s": "I'll help you, if you ask.",
        "ok": false,
        "why": "Условие в конце — без запятой: I'll help you if you ask.",
        "brief": "Запятая лишняя."
       },
       {
        "s": "Unless Tom apologises, I won't speak to him.",
        "ok": true,
        "why": "Верно: unless + глагол без not, запятая на месте.",
        "brief": "Да: всё на месте."
       },
       {
        "s": "If she gets the job she'll be very happy.",
        "ok": false,
        "why": "Условие впереди — нужна запятая: If she gets the job*,* she'll…",
        "brief": "Нужна запятая после job."
       },
       {
        "s": "We won't go out unless it stops raining.",
        "ok": true,
        "why": "Верно: условие в конце — без запятой.",
        "brief": "Да: всё на месте."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери условие",
   "hint": "Подбери окончание по смыслу: unless — «если не», as long as / provided / on condition that — «при условии, что».",
   "say": "Соедини начало и конец.",
   "items": [
    {
     "pairs": [
      {
       "l": "You'll miss the bus",
       "r": "unless you leave now.",
       "why": "Опоздаешь, *если не* выйдешь сейчас."
      },
      {
       "l": "I'll lend you my bike",
       "r": "as long as you bring it back tomorrow.",
       "why": "Одолжу, *если только* вернёшь завтра."
      },
      {
       "l": "We'll have the barbecue outside",
       "r": "provided it doesn't rain.",
       "why": "Шашлыки на улице — *при условии, что* не будет дождя."
      },
      {
       "l": "The shop will give you your money back",
       "r": "on condition that you keep the receipt.",
       "why": "Деньги вернут *при условии, что* сохранишь чек."
      },
      {
       "l": "Dad won't let me go to the concert",
       "r": "unless I finish my homework first.",
       "why": "Не отпустит, *если не* сделаю уроки."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'll tell you the secret",
        "r": "as long as you promise not to tell anyone.",
        "why": "Расскажу, *если только* пообещаешь молчать."
       },
       {
        "l": "You won't get fit",
        "r": "unless you exercise regularly.",
        "why": "Не придёшь в форму, *если не* будешь заниматься регулярно."
       },
       {
        "l": "We'll go to the beach",
        "r": "provided the weather is good.",
        "why": "Пойдём на пляж *при условии, что* будет хорошая погода."
       },
       {
        "l": "You'll get the job",
        "r": "on condition that you start next week.",
        "why": "Получишь работу *при условии, что* выйдешь на следующей неделе."
       },
       {
        "l": "The plants will die",
        "r": "unless you water them.",
        "why": "Растения погибнут, *если не* будешь их поливать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. После связок — Present Simple; unless — уже «если не».",
   "items": [
    {
     "s": "I'll lend you my tablet as long as you won't break it.",
     "bad": 9,
     "fix": [
      "don't"
     ],
     "why": "После as long as won't не ставят: *don't* break.",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "you — don't: *don't* break."
      }
     ],
     "pick": {
      "0": "*I'll* на месте: результат — will.",
      "5": "*as long as* на месте. Ошибка — в глаголе после you."
     },
     "retry": {
      "s": "We'll go to the beach provided it won't rain.",
      "bad": 7,
      "fix": [
       "doesn't"
      ],
      "why": "После provided won't не ставят: it *doesn't* rain.",
      "wrong": [
       {
        "a": [
         "don't"
        ],
        "why": "it — doesn't: *doesn't* rain."
       }
      ],
      "pick": {
       "0": "*We'll* на месте: результат — will.",
       "5": "*provided* на месте. Ошибка — в глаголе после it."
      }
     }
    },
    {
     "s": "You'll be cold unless you don't wear a coat.",
     "bad": 3,
     "fix": [
      "if"
     ],
     "why": "Здесь уже есть don't, значит нужно просто *if*: if you don't wear a coat.",
     "wrong": [
      {
       "a": [
        "provided"
       ],
       "why": "«Замёрзнешь при условии, что не наденешь» — звучит странно. Нужно просто *if*."
      }
     ],
     "pick": {
      "5": "Если убрать don't, тоже будет верно (unless you wear), но исправить нужно одно слово: unless → *if*."
     },
     "retry": {
      "s": "Unless you don't call me, I'll wait at the station.",
      "bad": 0,
      "fix": [
       "If"
      ],
      "why": "Здесь уже есть don't, значит нужно просто *If*: If you don't call me…",
      "wrong": [
       {
        "a": [
         "Provided"
        ],
        "why": "«При условии, что не позвонишь» — звучит странно. Нужно просто *If*."
       }
      ],
      "pick": {
       "2": "Если убрать don't, тоже будет верно (Unless you call), но исправить нужно одно слово: Unless → *If*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Условие впереди — запятая, условие в конце — без запятой.",
   "items": [
    {
     "q": "В каком предложении запятая стоит неправильно?",
     "cards": [
      {
       "t": "If you're hungry, I'll make a sandwich.",
       "why": "Условие впереди — запятая. Верно."
      },
      {
       "t": "Unless it rains, we'll walk.",
       "why": "Условие впереди — запятая. Верно."
      },
      {
       "t": "We'll walk, unless it rains.",
       "ok": true,
       "why": "Лишнее: условие в конце — без запятой: We'll walk unless it rains."
      },
      {
       "t": "Provided you're quiet, you'll be fine.",
       "why": "Условие впереди — запятая. Верно."
      },
      {
       "t": "I'll come if I'm free.",
       "why": "Условие в конце — без запятой. Верно."
      }
     ],
     "why": "We'll walk unless it rains — без запятой. В остальных всё верно.",
     "retry": {
      "q": "В каком предложении с запятой ошибка?",
      "cards": [
       {
        "t": "As long as you help, we'll finish soon.",
        "why": "Условие впереди — запятая. Верно."
       },
       {
        "t": "We'll finish soon as long as you help.",
        "why": "Условие в конце — без запятой. Верно."
       },
       {
        "t": "If she calls I'll tell you.",
        "ok": true,
        "why": "Лишнее: условие впереди — нужна запятая: If she calls, I'll tell you."
       },
       {
        "t": "Unless you hurry, you'll be late.",
        "why": "Условие впереди — запятая. Верно."
       },
       {
        "t": "You'll be late unless you hurry.",
        "why": "Условие в конце — без запятой. Верно."
       }
      ],
      "why": "If she calls, I'll tell you — нужна запятая. В остальных всё верно."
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
     "ru": "Ты не сдашь экзамен, если не будешь заниматься.",
     "words": [
      "You",
      "won't",
      "pass",
      "the",
      "exam",
      "unless",
      "you",
      "study"
     ],
     "answer": "You won't pass the exam unless you study.",
     "why": "unless = «если не», после него глагол без not: unless you study.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "unless уже значит «если не» — don't не нужен."
     },
     "alt": [
      "Unless you study you won't pass the exam."
     ],
     "other": "You won't pass the exam unless you study.",
     "retry": {
      "ru": "Мы пойдём в поход при условии, что погода будет хорошей.",
      "words": [
       "We'll",
       "go",
       "hiking",
       "provided",
       "the",
       "weather",
       "is",
       "good"
      ],
      "answer": "We'll go hiking provided the weather is good.",
      "why": "provided + Present Simple: provided the weather is good.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "После provided will не ставят: the weather is good."
      },
      "alt": [
       "Provided the weather is good we'll go hiking."
      ],
      "other": "We'll go hiking provided the weather is good."
     }
    }
   ]
  }
 ]
};
