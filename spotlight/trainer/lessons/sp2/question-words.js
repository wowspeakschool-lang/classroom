/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-question-words",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "Question words",
 "title": "What? Where? How old? — вопросы",
 "video": "7+/Travelling+question words.mp4",
 "memo": {
  "rule": "Вопрос начинается со *слова-вопроса*. Отвечай на то, о чём спросили.",
  "table": {
   "head": [
    "",
    "Вопрос — ответ"
   ],
   "rows": [
    [
     "{p:What?}\nчто?",
     "{p:What}'s this? — It's a radio.\nЧто это? — Это радио."
    ],
    [
     "{p:What colour?}\nкакого цвета?",
     "{p:What colour} is the ball? — It's red.\nКакого цвета мяч? — Он красный."
    ],
    [
     "{p:Where?}\nгде?",
     "{p:Where}'s Mummy? — She's in the kitchen.\nГде мама? — Она на кухне."
    ],
    [
     "{p:How old?}\nсколько лет?",
     "{p:How old} are you? — I'm seven.\nСколько тебе лет? — Мне семь."
    ],
    [
     "{p:How?}\nкак?",
     "{p:How} are you? — Fine, thanks!\nКак дела? — Хорошо, спасибо!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Is или are?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:is}\nодин",
      "Where{b:'s} Mummy?\nГде мама?\nHow old {b:is} Anna?\nСколько лет Анне?"
     ],
     [
      "{o:are}\nдвое и больше, и с you",
      "Where {o:are} Grandma and Grandpa?\nГде бабушка и дедушка?\nHow old {o:are} you?\nСколько тебе лет?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Where's Mummy? — She's seven.",
    "good": "She's in the kitchen.",
    "why": "*Where* — спросили, где."
   },
   {
    "bad": "How old are you? — I'm in the garden.",
    "good": "I'm eight.",
    "why": "*How old* — спросили, сколько лет."
   }
  ],
  "remember": "Слово-вопрос — *первым*: {p:Where} is the ball? Потом — {b:is} или {o:are}.",
  "examples": [
   {
    "en": "What's your name? — My name is Lulu.",
    "ru": "Как тебя зовут? — Меня зовут Лулу."
   },
   {
    "en": "Where's Chuckles? — He's in the garden.",
    "ru": "Где Чаклз? — Он в саду."
   },
   {
    "en": "How old are you? — I'm seven.",
    "ru": "Сколько тебе лет? — Мне семь."
   },
   {
    "en": "What colour is the snake? — It's green.",
    "ru": "Какого цвета змея? — Она зелёная."
   }
  ],
  "note": "*What's* = What {b:is}, *Where's* = Where {b:is}."
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Какой был вопрос?",
   "say": "Разложи ответы: на какой вопрос каждый из них отвечает?",
   "hint": "Ответ про место (в саду, на кухне) — это *Where?* Про возраст — *How old?* Про предмет или цвет — *What?*",
   "items": [
    {
     "cols": [
      "*What* …?",
      "*Where* …?",
      "*How old* …?"
     ],
     "why": "Что? Какого цвета? — *What*. Где? — *Where*. Сколько лет? — *How old*.",
     "cards": [
      {
       "t": "It's a radio.",
       "c": 0,
       "why": "«Это радио» — ответ про предмет. Вопрос: *What's this?*"
      },
      {
       "t": "It's green.",
       "c": 0,
       "why": "«Он зелёный» — ответ про цвет. Вопрос: *What colour is it?*"
      },
      {
       "t": "She's in the kitchen.",
       "c": 1,
       "why": "«Она на кухне» — ответ про место. Вопрос: *Where's Mummy?*"
      },
      {
       "t": "They're in the garden.",
       "c": 1,
       "why": "«Они в саду» — ответ про место. Вопрос: *Where are they?*"
      },
      {
       "t": "I'm seven.",
       "c": 2,
       "why": "«Мне семь» — ответ про возраст. Вопрос: *How old are you?*"
      },
      {
       "t": "He's nine.",
       "c": 2,
       "why": "«Ему девять» — ответ про возраст. Вопрос: *How old is he?*"
      }
     ],
     "retry": {
      "cols": [
       "*What* …?",
       "*Where* …?",
       "*How old* …?"
      ],
      "why": "Что? Какого цвета? — *What*. Где? — *Where*. Сколько лет? — *How old*.",
      "cards": [
       {
        "t": "It's a ball.",
        "c": 0,
        "why": "«Это мяч» — ответ про предмет. Вопрос: *What's this?*"
       },
       {
        "t": "It's red.",
        "c": 0,
        "why": "«Он красный» — ответ про цвет. Вопрос: *What colour is it?*"
       },
       {
        "t": "He's in the bedroom.",
        "c": 1,
        "why": "«Он в спальне» — ответ про место. Вопрос: *Where's Daddy?*"
       },
       {
        "t": "It's in the toy box.",
        "c": 1,
        "why": "«Он в ящике для игрушек» — ответ про место. Вопрос: *Where's the teddy bear?*"
       },
       {
        "t": "I'm eight.",
        "c": 2,
        "why": "«Мне восемь» — ответ про возраст. Вопрос: *How old are you?*"
       },
       {
        "t": "She's six.",
        "c": 2,
        "why": "«Ей шесть» — ответ про возраст. Вопрос: *How old is she?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая подружка",
   "say": "Прочитай ответы и выбери слово для каждого пропуска.",
   "hint": "Имя, предмет, цвет — *What*. Место — *Where*. Возраст — *How old*. Посмотри, что тебе ответили.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Anna"
     ],
     "scene": "Нэнни Шайн знакомится с подружкой Лулу.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! I'm Nanny Shine. ___ your name?",
       "opts": [
        {
         "t": "What's",
         "ok": true,
         "why": "Имя спрашивают так: *What's your name?* — «Как тебя зовут?»"
        },
        {
         "t": "Where's",
         "why": "*Where* — «где». «Где твоё имя?» — так не спрашивают. Нужно *What's your name?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Hello! My name is Anna."
      },
      {
       "who": 0,
       "t": "___ are you, Anna?",
       "opts": [
        {
         "t": "How old",
         "ok": true,
         "why": "Анна отвечает «Мне семь» — значит, спросили про возраст: *How old are you?*"
        },
        {
         "t": "Where",
         "why": "*Where are you?* — «Где ты?» Но Анна отвечает «Мне семь» — это про возраст. Нужно *How old*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'm seven."
      },
      {
       "who": 0,
       "t": "___ Lulu?",
       "opts": [
        {
         "t": "Where's",
         "ok": true,
         "why": "Анна отвечает «Она в саду» — это место. Значит, *Where's Lulu?* — «Где Лулу?»"
        },
        {
         "t": "What's",
         "why": "*What* — «что». Анна отвечает, где Лулу, — значит, спросили *Where's Lulu?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "She's in the garden. Look! A ball!"
      },
      {
       "who": 0,
       "t": "Oh, yes! ___ colour is it?",
       "opts": [
        {
         "t": "What",
         "ok": true,
         "why": "Цвет спрашивают так: *What colour is it?* — «Какого он цвета?»"
        },
        {
         "t": "How",
         "why": "*How* — «как». Про цвет говорят *What colour*."
        },
        {
         "t": "Where",
         "why": "*Where* — «где». Анна отвечает про цвет — значит, *What colour*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's red."
      }
     ],
     "why": "*What* — что, какой (имя, предмет, цвет). *Where* — где. *How old* — сколько лет.",
     "retry": {
      "names": [
       "Grandpa",
       "Larry"
      ],
      "scene": "Ларри и дедушка дома.",
      "lines": [
       {
        "who": 0,
        "t": "___ this, Larry?",
        "opts": [
         {
          "t": "What's",
          "ok": true,
          "why": "Ларри отвечает «Это радио» — значит, спросили про предмет: *What's this?*"
         },
         {
          "t": "Where's",
          "why": "*Where* — «где». Ларри отвечает, что это за предмет, — значит, *What's this?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "It's a radio, Grandpa!"
       },
       {
        "who": 0,
        "t": "___ Mummy?",
        "opts": [
         {
          "t": "Where's",
          "ok": true,
          "why": "Ларри отвечает «Она на кухне» — это место. Значит, *Where's Mummy?*"
         },
         {
          "t": "What's",
          "why": "*What* — «что». Ларри отвечает, где мама, — значит, *Where's Mummy?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "She's in the kitchen."
       },
       {
        "who": 0,
        "t": "And ___ is your friend Tom?",
        "opts": [
         {
          "t": "how old",
          "ok": true,
          "why": "Ларри отвечает «Ему восемь» — это возраст. Значит, *how old*."
         },
         {
          "t": "what colour",
          "why": "*What colour* — «какого цвета». Ларри отвечает про возраст — значит, *how old*."
         }
        ]
       },
       {
        "who": 1,
        "t": "He's eight."
       },
       {
        "who": 0,
        "t": "Look, a ball! ___ is it?",
        "opts": [
         {
          "t": "What colour",
          "ok": true,
          "why": "Ларри отвечает «Он синий» — это цвет. Значит, *What colour is it?*"
         },
         {
          "t": "How old",
          "why": "*How old* — «сколько лет». Ларри отвечает про цвет — значит, *What colour*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's blue."
       }
      ],
      "why": "*What* — что, какой (предмет, цвет). *Where* — где. *How old* — сколько лет."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ лишний?",
   "say": "Три ответа подходят к вопросу, а один — нет. Найди его.",
   "hint": "Посмотри на первое слово вопроса: *Where* — где, *How old* — сколько лет, *What colour* — какого цвета, *What* — что.",
   "items": [
    {
     "q": "Where's Chuckles?",
     "cards": [
      {
       "t": "He's in the garden.",
       "why": "Подходит: «Он в саду» — это место."
      },
      {
       "t": "He's in the bathroom.",
       "why": "Подходит: «Он в ванной» — это место."
      },
      {
       "t": "He's five.",
       "ok": true,
       "why": "«Ему пять» — это ответ про возраст, на *How old*. А *Where* — «где»: нужен ответ про место."
      },
      {
       "t": "He's in the kitchen.",
       "why": "Подходит: «Он на кухне» — это место."
      }
     ],
     "why": "*Where?* — «Где?» Отвечаем, где: in the garden, in the kitchen.",
     "retry": {
      "q": "How old are you?",
      "cards": [
       {
        "t": "I'm seven.",
        "why": "Подходит: «Мне семь» — это возраст."
       },
       {
        "t": "I'm in the kitchen.",
        "ok": true,
        "why": "«Я на кухне» — это ответ про место, на *Where*. А *How old* — «сколько лет»: нужен возраст."
       },
       {
        "t": "I'm nine.",
        "why": "Подходит: «Мне девять» — это возраст."
       },
       {
        "t": "Eight.",
        "why": "Подходит: «Восемь» — короткий ответ про возраст."
       }
      ],
      "why": "*How old?* — «Сколько лет?» Отвечаем числом: I'm seven."
     }
    },
    {
     "q": "What colour is the snake?",
     "cards": [
      {
       "t": "It's green.",
       "why": "Подходит: «Она зелёная» — это цвет."
      },
      {
       "t": "It's in the garden.",
       "ok": true,
       "why": "«Она в саду» — это ответ про место, на *Where*. А *What colour* — «какого цвета»: нужен цвет."
      },
      {
       "t": "It's yellow.",
       "why": "Подходит: «Она жёлтая» — это цвет."
      },
      {
       "t": "Green!",
       "why": "Подходит: «Зелёная!» — короткий ответ про цвет."
      }
     ],
     "why": "*What colour?* — «Какого цвета?» Отвечаем цветом: It's green.",
     "retry": {
      "q": "What's this?",
      "cards": [
       {
        "t": "It's a radio.",
        "why": "Подходит: «Это радио» — это предмет."
       },
       {
        "t": "It's a chair.",
        "why": "Подходит: «Это стул» — это предмет."
       },
       {
        "t": "She's in the kitchen.",
        "ok": true,
        "why": "«Она на кухне» — это ответ про место, на *Where*. А *What's this?* — «Что это?»: нужен предмет."
       },
       {
        "t": "It's a teddy bear.",
        "why": "Подходит: «Это плюшевый мишка» — это предмет."
       }
      ],
      "why": "*What's this?* — «Что это?» Отвечаем, что это за предмет: It's a radio."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку.",
   "hint": "Вопрос начинается с вопросительного слова: *What*, *What colour*, *Where*, *How old*. Потом — is или are.",
   "items": [
    {
     "ru": "Какого цвета мяч?",
     "words": [
      "What",
      "colour",
      "is",
      "the",
      "ball"
     ],
     "answer": "What colour is the ball?",
     "why": "*What colour* стоит в начале, потом *is*, потом the ball.",
     "wrong": [
      {
       "a": "what is the ball colour",
       "why": "*What colour* — два слова, они стоят вместе в начале: What colour is the ball?"
      },
      {
       "a": "the ball is what colour",
       "why": "Вопрос начинается с вопросительного слова: *What colour* is the ball?"
      }
     ],
     "retry": {
      "ru": "Какого цвета твой стул?",
      "words": [
       "What",
       "colour",
       "is",
       "your",
       "chair"
      ],
      "answer": "What colour is your chair?",
      "why": "*What colour* стоит в начале, потом *is*, потом your chair.",
      "wrong": [
       {
        "a": "what is your chair colour",
        "why": "*What colour* — два слова, они стоят вместе в начале: What colour is your chair?"
       },
       {
        "a": "your chair is what colour",
        "why": "Вопрос начинается с вопросительного слова: *What colour* is your chair?"
       }
      ]
     }
    },
    {
     "ru": "Где бабушка и дедушка?",
     "words": [
      "Where",
      "are",
      "Grandma",
      "and",
      "Grandpa"
     ],
     "answer": "Where are Grandma and Grandpa?",
     "alt": [
      "Where are Grandpa and Grandma?"
     ],
     "why": "*Where* стоит первым. Бабушка и дедушка — их двое, поэтому *are*.",
     "wrong": [
      {
       "a": "Grandma and Grandpa are where",
       "why": "Вопрос начинается с *Where*: Where are Grandma and Grandpa?"
      },
      {
       "a": "are Grandma and Grandpa where",
       "why": "*Where* стоит первым, а are — после него: Where are Grandma and Grandpa?"
      }
     ],
     "retry": {
      "ru": "Где Ларри и Лулу?",
      "words": [
       "Where",
       "are",
       "Larry",
       "and",
       "Lulu"
      ],
      "answer": "Where are Larry and Lulu?",
      "alt": [
       "Where are Lulu and Larry?"
      ],
      "why": "*Where* стоит первым. Ларри и Лулу — их двое, поэтому *are*.",
      "wrong": [
       {
        "a": "Larry and Lulu are where",
        "why": "Вопрос начинается с *Where*: Where are Larry and Lulu?"
       },
       {
        "a": "are Larry and Lulu where",
        "why": "*Where* стоит первым, а are — после него: Where are Larry and Lulu?"
       }
      ]
     }
    },
    {
     "ru": "Сколько лет Анне?",
     "words": [
      "How",
      "old",
      "is",
      "Anna"
     ],
     "answer": "How old is Anna?",
     "why": "*How old* стоит в начале, потом *is*, потом Anna.",
     "wrong": [
      {
       "a": "Anna is how old",
       "why": "Вопрос начинается с *How old*: How old is Anna?"
      },
      {
       "a": "how is Anna old",
       "why": "*How old* — два слова, они стоят вместе: How old is Anna?"
      }
     ],
     "retry": {
      "ru": "Сколько тебе лет?",
      "words": [
       "How",
       "old",
       "are",
       "you"
      ],
      "answer": "How old are you?",
      "why": "*How old* стоит в начале, потом *are you*.",
      "wrong": [
       {
        "a": "you are how old",
        "why": "Вопрос начинается с *How old*: How old are you?"
       },
       {
        "a": "how are you old",
        "why": "*How old* — два слова, они стоят вместе: How old are you?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Подходит ли ответ?",
   "hint": "Спросили *Where* — ответ про место. *How old* — про возраст. *What colour* — про цвет. *What's this?* — про предмет.",
   "items": [
    {
     "q": "Подходит ли ответ к вопросу?",
     "labels": [
      "Подходит",
      "Мимо"
     ],
     "rows": [
      {
       "s": "What's this? — It's a chair.",
       "ok": true,
       "why": "*What's this?* — «Что это?» Ответ «Это стул» называет предмет — подходит.",
       "brief": "Что это? — Стул. Подходит."
      },
      {
       "s": "Where's Mummy? — She's seven.",
       "ok": false,
       "why": "*Where* — «где». Нужен ответ про место: She's in the kitchen. А «Ей семь» — ответ на *How old*.",
       "brief": "Where — про место, а тут возраст."
      },
      {
       "s": "How old are you? — I'm eight.",
       "ok": true,
       "why": "*How old* — «сколько лет». «Мне восемь» — это возраст, подходит.",
       "brief": "Сколько лет? — Восемь. Подходит."
      },
      {
       "s": "What colour is the frog? — It's in the garden.",
       "ok": false,
       "why": "*What colour* — «какого цвета». Нужен цвет: It's green. А «Она в саду» — ответ на *Where*.",
       "brief": "What colour — про цвет, а тут место."
      },
      {
       "s": "How are you? — Fine, thanks!",
       "ok": true,
       "why": "*How are you?* — «Как дела?» «Хорошо, спасибо!» — подходит.",
       "brief": "Как дела? — Хорошо. Подходит."
      }
     ],
     "why": "*What* — что, какой. *Where* — где. *How old* — сколько лет. *How* — как.",
     "retry": {
      "q": "Подходит ли ответ к вопросу?",
      "labels": [
       "Подходит",
       "Мимо"
      ],
      "rows": [
       {
        "s": "What's your name? — My name is Sam.",
        "ok": true,
        "why": "*What's your name?* — «Как тебя зовут?» Ответ — имя, подходит.",
        "brief": "Как зовут? — Сэм. Подходит."
       },
       {
        "s": "How old is Anna? — It's red.",
        "ok": false,
        "why": "*How old* — «сколько лет». Нужен возраст: She's seven. А «Он красный» — ответ на *What colour*.",
        "brief": "How old — про возраст, а тут цвет."
       },
       {
        "s": "Where are Grandma and Grandpa? — They're in the garden.",
        "ok": true,
        "why": "*Where* — «где». «Они в саду» — это место, подходит.",
        "brief": "Где? — В саду. Подходит."
       },
       {
        "s": "Where's Daddy? — It's a radio.",
        "ok": false,
        "why": "*Where* — «где». Нужен ответ про место: He's in the bedroom. А «Это радио» — ответ на *What's this?*",
        "brief": "Where — про место, а тут предмет."
       },
       {
        "s": "What colour is the ball? — It's blue.",
        "ok": true,
        "why": "*What colour* — «какого цвета». «Он синий» — это цвет, подходит.",
        "brief": "Какого цвета? — Синий. Подходит."
       }
      ],
      "why": "*What* — что, какой. *Where* — где. *How old* — сколько лет."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини вопрос с переводом.",
   "hint": "*What* — что, какой. *Where* — где. *How old* — сколько лет. *How* — как.",
   "items": [
    {
     "pairs": [
      {
       "l": "What's this?",
       "r": "Что это?",
       "why": "*What* — «что»: What's this? — «Что это?»"
      },
      {
       "l": "Where's Grandpa?",
       "r": "Где дедушка?",
       "why": "*Where* — «где»: Where's Grandpa? — «Где дедушка?»"
      },
      {
       "l": "How old are you?",
       "r": "Сколько тебе лет?",
       "why": "*How old* — «сколько лет»: How old are you? — «Сколько тебе лет?»"
      },
      {
       "l": "What colour is it?",
       "r": "Какого он цвета?",
       "why": "*What colour* — «какого цвета»: What colour is it? — «Какого он цвета?»"
      },
      {
       "l": "How are you?",
       "r": "Как дела?",
       "why": "*How* — «как»: How are you? — «Как дела?»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What's your name?",
        "r": "Как тебя зовут?",
        "why": "По-русски «Как тебя зовут?», а по-английски — *What's your name?* («Какое твоё имя?»)."
       },
       {
        "l": "Where's Mummy?",
        "r": "Где мама?",
        "why": "*Where* — «где»: Where's Mummy? — «Где мама?»"
       },
       {
        "l": "How old is Anna?",
        "r": "Сколько лет Анне?",
        "why": "*How old* — «сколько лет»: How old is Anna? — «Сколько лет Анне?»"
       },
       {
        "l": "What colour is the snake?",
        "r": "Какого цвета змея?",
        "why": "*What colour* — «какого цвета»: What colour is the snake?"
       },
       {
        "l": "Where are the dolls?",
        "r": "Где куклы?",
        "why": "*Where* — «где». Кукол много — *are*: Where are the dolls?"
       }
      ]
     }
    }
   ]
  }
 ]
};
