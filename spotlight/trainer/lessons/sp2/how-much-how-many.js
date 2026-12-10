/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-how-much-how-many",
 "grade": 2,
 "group": "7-9",
 "module": "Module 4 · My Toys!",
 "topic": "Question words",
 "title": "How many? — Сколько?",
 "video": "7+/How much many a lot of not much not many.mp4",
 "memo": {
  "rule": "*How many …?* — «Сколько?» Так спрашиваем, когда предметы можно *посчитать*: one, two, three…",
  "table": {
   "head": [
    "Вопрос",
    "Ответ"
   ],
   "rows": [
    [
     "{p:How many} doll{o:s} {o:are there} in the toy box?\nСколько кукол в ящике для игрушек?",
     "Three.\nТри."
    ],
    [
     "{p:How many} puppet{o:s} {o:are there} on the wall?\nСколько марионеток на стене?",
     "There {o:are} five.\nИх пять."
    ],
    [
     "{p:How many} teddy bear{o:s} {o:are there} under the bed?\nСколько мишек под кроватью?",
     "There {o:are} two.\nИх два."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не перепутай вопросы",
    "head": [
     "",
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "{p:How many}\nсколько штук",
      "How many balls are there?\nСколько тут мячей?",
      "There are three balls.\nТри мяча."
     ],
     [
      "{p:How old}\nсколько лет",
      "How old is Tom?\nСколько лет Тому?",
      "He's seven.\nЕму семь."
     ],
     [
      "{p:Where}\nгде",
      "Where's the ball?\nГде мяч?",
      "It's under the bed.\nОн под кроватью."
     ],
     [
      "{p:What colour}\nкакого цвета",
      "What colour is the ball?\nКакого цвета мяч?",
      "It's red.\nОн красный."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "How many teddy bear are there?",
    "good": "How many teddy bears are there?",
    "why": "Мишек много — на конце *-s*."
   },
   {
    "bad": "How many dolls is there?",
    "good": "How many dolls are there?",
    "why": "Кукол много — *are there*."
   }
  ],
  "remember": "Порядок: {p:How many} → слово с {o:-s} → {o:are there} → где.",
  "examples": [
   {
    "en": "How many puppets are there on the wall? — Five.",
    "ru": "Сколько марионеток на стене? — Пять."
   },
   {
    "en": "How many teddy bears are there? — There are three.",
    "ru": "Сколько тут плюшевых мишек? — Три."
   },
   {
    "en": "How many toy dogs are there in your toy box?",
    "ru": "Сколько игрушечных собачек в твоём ящике для игрушек?"
   },
   {
    "en": "How many balls are there? — Two.",
    "ru": "Сколько тут мячей? — Два."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Считаем игрушки",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "*How many* — «сколько». После него — много предметов с *-s* и *are there*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Chuckles"
     ],
     "scene": "Лулу и Чаклз заглянули в ящик для игрушек.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Chuckles! It's my toy box."
      },
      {
       "who": 1,
       "t": "How ___ teddy bears are there?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Мишек считаем: *How many* — «сколько»."
        },
        {
         "t": "old",
         "why": "*How old* — «сколько лет», это про возраст. Мишек считаем — *How many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "There are two."
      },
      {
       "who": 1,
       "t": "How many ___ are there?",
       "opts": [
        {
         "t": "dolls",
         "ok": true,
         "why": "После *How many* — много предметов, с *-s*: How many dolls?"
        },
        {
         "t": "doll",
         "why": "*doll* — одна кукла. После How many нужно *-s*: dolls."
        }
       ]
      },
      {
       "who": 0,
       "t": "There are four dolls."
      },
      {
       "who": 1,
       "t": "How many balls ___ there?",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Мячей много — *are there*: How many balls are there?"
        },
        {
         "t": "is",
         "why": "*is* — про один предмет. После How many balls — много, поэтому *are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "There ___ three balls!",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Мячей три — много, поэтому *There are*."
        },
        {
         "t": "is",
         "why": "*There is* — про один предмет. Мячей три — *There are*."
        }
       ]
      }
     ],
     "why": "*How many* + много предметов с *-s* + *are there*? Ответ: *There are* + число.",
     "retry": {
      "names": [
       "Larry",
       "Nanny Shine"
      ],
      "scene": "Ларри и Нэнни Шайн смотрят на полку с игрушками.",
      "lines": [
       {
        "who": 1,
        "t": "Larry, look at the shelf!"
       },
       {
        "who": 0,
        "t": "How ___ puppets are there?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Марионеток считаем: *How many* — «сколько»."
         },
         {
          "t": "old",
          "why": "*How old* — «сколько лет», это про возраст. Марионеток считаем — *How many*."
         }
        ]
       },
       {
        "who": 1,
        "t": "There are five."
       },
       {
        "who": 0,
        "t": "How many ___ are there?",
        "opts": [
         {
          "t": "ballerinas",
          "ok": true,
          "why": "После *How many* — много предметов, с *-s*: How many ballerinas?"
         },
         {
          "t": "ballerina",
          "why": "*ballerina* — одна балерина. После How many нужно *-s*: ballerinas."
         }
        ]
       },
       {
        "who": 1,
        "t": "There are two ballerinas."
       },
       {
        "who": 0,
        "t": "How many toy soldiers ___ there?",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Солдатиков много — *are there*: How many toy soldiers are there?"
         },
         {
          "t": "is",
          "why": "*is* — про один предмет. После How many toy soldiers — много, поэтому *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "There ___ six toy soldiers!",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Солдатиков шесть — много, поэтому *There are*."
         },
         {
          "t": "is",
          "why": "*There is* — про один предмет. Солдатиков шесть — *There are*."
         }
        ]
       }
      ],
      "why": "*How many* + много предметов с *-s* + *are there*? Ответ: *There are* + число."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "say": "Чаклз задаёт вопросы, но ошибается.",
   "hint": "После *How many* — слово с *-s*. Дальше — *are there*, а не is there.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "Look at my toy box! How many teddy bear are there? How many dolls is there? And how many balls are there?",
     "ok": [
      8,
      14
     ],
     "notes": {
      "8": "После How many — много мишек, нужно *-s*: How many teddy *bears* are there?",
      "14": "Кукол много — нужно *are*: How many dolls *are* there?",
      "13": "*dolls* — с -s, верно.",
      "19": "*balls* — с -s, верно.",
      "20": "*are there* — верно: мячей много."
     },
     "why": "В вопросе *How many* — слово с *-s* и *are there*: How many dolls are there?",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "Look at the shelf! How many puppets is there? How many toy soldier are there? And how many ballerinas are there?",
      "ok": [
       7,
       12
      ],
      "notes": {
       "7": "Марионеток много — нужно *are*: How many puppets *are* there?",
       "12": "После How many — много солдатиков, нужно *-s*: How many toy *soldiers* are there?",
       "6": "*puppets* — с -s, верно.",
       "18": "*ballerinas* — с -s, верно.",
       "19": "*are there* — верно: балерин много."
      },
      "why": "В вопросе *How many* — слово с *-s* и *are there*: How many puppets are there?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини вопрос и ответ",
   "hint": "*How many* — сколько штук. *How old* — сколько лет. *Where* — где. *What colour* — какого цвета.",
   "items": [
    {
     "pairs": [
      {
       "l": "How many balls are there?",
       "r": "There are three balls.",
       "why": "*How many* — «сколько»: отвечаем числом — three balls."
      },
      {
       "l": "How old is Tom?",
       "r": "He's seven.",
       "why": "*How old* — «сколько лет»: He's seven."
      },
      {
       "l": "Where's the ball?",
       "r": "It's under the bed.",
       "why": "*Where* — «где»: It's under the bed."
      },
      {
       "l": "What colour is the ball?",
       "r": "It's red.",
       "why": "*What colour* — «какого цвета»: It's red."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "How many dolls are there?",
        "r": "There are five dolls.",
        "why": "*How many* — «сколько»: отвечаем числом — five dolls."
       },
       {
        "l": "How old are you?",
        "r": "I'm eight.",
        "why": "*How old* — «сколько лет»: I'm eight."
       },
       {
        "l": "Where are the dolls?",
        "r": "They're in the toy box.",
        "why": "*Where* — «где»: They're in the toy box."
       },
       {
        "l": "What colour is the teddy bear?",
        "r": "It's brown.",
        "why": "*What colour* — «какого цвета»: It's brown."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее!",
   "hint": "Порядок: *How many* → слово с *-s* → *are there* → где.",
   "items": [
    {
     "ru": "Сколько марионеток на стене?",
     "words": [
      "How",
      "many",
      "puppets",
      "are",
      "there",
      "on",
      "the",
      "wall"
     ],
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "*is* — про один предмет. Марионеток много — *are there*."
     },
     "answer": "How many puppets are there on the wall?",
     "why": "*How many puppets* → *are there* → где: on the wall.",
     "wrong": [
      {
       "a": "how many puppets on the wall are there",
       "why": "*are there* идёт сразу после puppets, а «где» — в конце: How many puppets are there on the wall?"
      },
      {
       "a": "how many are there puppets on the wall",
       "why": "*puppets* стоит сразу после How many: How many puppets are there on the wall?"
      }
     ],
     "retry": {
      "ru": "Сколько игрушечных собачек в твоём ящике для игрушек?",
      "words": [
       "How",
       "many",
       "toy",
       "dogs",
       "are",
       "there",
       "in",
       "your",
       "toy",
       "box"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "*is* — про один предмет. Собачек много — *are there*."
      },
      "answer": "How many toy dogs are there in your toy box?",
      "why": "*How many toy dogs* → *are there* → где: in your toy box.",
      "wrong": [
       {
        "a": "how many toy dogs in your toy box are there",
        "why": "*are there* идёт сразу после toy dogs, а «где» — в конце: How many toy dogs are there in your toy box?"
       },
       {
        "a": "how many are there toy dogs in your toy box",
        "why": "*toy dogs* стоит сразу после How many: How many toy dogs are there in your toy box?"
       }
      ]
     }
    },
    {
     "ru": "Сколько плюшевых мишек под кроватью?",
     "words": [
      "How",
      "many",
      "teddy",
      "bears",
      "are",
      "there",
      "under",
      "the",
      "bed"
     ],
     "extra": [
      "bear"
     ],
     "extraWhy": {
      "bear": "*bear* — один мишка. После How many — много: *bears*, с -s."
     },
     "answer": "How many teddy bears are there under the bed?",
     "why": "*How many teddy bears* → *are there* → где: under the bed.",
     "wrong": [
      {
       "a": "how many teddy bears under the bed are there",
       "why": "*are there* идёт сразу после teddy bears, а «где» — в конце: How many teddy bears are there under the bed?"
      }
     ],
     "retry": {
      "ru": "Сколько мячей на столе?",
      "words": [
       "How",
       "many",
       "balls",
       "are",
       "there",
       "on",
       "the",
       "table"
      ],
      "extra": [
       "ball"
      ],
      "extraWhy": {
       "ball": "*ball* — один мяч. После How many — много: *balls*, с -s."
      },
      "answer": "How many balls are there on the table?",
      "why": "*How many balls* → *are there* → где: on the table.",
      "wrong": [
       {
        "a": "how many balls on the table are there",
        "why": "*are there* идёт сразу после balls, а «где» — в конце: How many balls are there on the table?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сколько штук или сколько лет?",
   "say": "На какой вопрос это ответ? Разложи по столбикам.",
   "hint": "Считаем предметы — *How many*. Говорим, сколько кому лет, — *How old*.",
   "items": [
    {
     "cols": [
      "*How many* …?",
      "*How old* …?"
     ],
     "why": "*How many* — «сколько штук»: three balls. *How old* — «сколько лет»: I'm seven.",
     "cards": [
      {
       "t": "There are three balls.",
       "c": 0,
       "why": "Считаем мячи — ответ на *How many balls are there?*"
      },
      {
       "t": "Five dolls.",
       "c": 0,
       "why": "Считаем кукол — ответ на *How many dolls are there?*"
      },
      {
       "t": "There are two puppets.",
       "c": 0,
       "why": "Считаем марионеток — ответ на *How many puppets are there?*"
      },
      {
       "t": "I'm seven.",
       "c": 1,
       "why": "«Мне семь» — это возраст. Вопрос: *How old are you?*"
      },
      {
       "t": "She's six.",
       "c": 1,
       "why": "«Ей шесть» — это возраст. Вопрос: *How old is she?*"
      },
      {
       "t": "He's ten.",
       "c": 1,
       "why": "«Ему десять» — это возраст. Вопрос: *How old is he?*"
      }
     ],
     "retry": {
      "cols": [
       "*How many* …?",
       "*How old* …?"
      ],
      "why": "*How many* — «сколько штук»: four teddy bears. *How old* — «сколько лет»: I'm nine.",
      "cards": [
       {
        "t": "There are four teddy bears.",
        "c": 0,
        "why": "Считаем мишек — ответ на *How many teddy bears are there?*"
       },
       {
        "t": "Twelve balls.",
        "c": 0,
        "why": "Считаем мячи — ответ на *How many balls are there?*"
       },
       {
        "t": "There are six toy soldiers.",
        "c": 0,
        "why": "Считаем солдатиков — ответ на *How many toy soldiers are there?*"
       },
       {
        "t": "I'm nine.",
        "c": 1,
        "why": "«Мне девять» — это возраст. Вопрос: *How old are you?*"
       },
       {
        "t": "He's eight.",
        "c": 1,
        "why": "«Ему восемь» — это возраст. Вопрос: *How old is he?*"
       },
       {
        "t": "She's five.",
        "c": 1,
        "why": "«Ей пять» — это возраст. Вопрос: *How old is she?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три вопроса составлены правильно, а один — с ошибкой. Найди его.",
   "hint": "После *How many* — слово с *-s*, потом *are there*.",
   "items": [
    {
     "q": "Какой вопрос с ошибкой?",
     "cards": [
      {
       "t": "How many dolls are there?",
       "why": "Верно: dolls с -s, are there."
      },
      {
       "t": "How many puppets are there?",
       "why": "Верно: puppets с -s, are there."
      },
      {
       "t": "How many teddy bear are there?",
       "ok": true,
       "why": "После How many нужно *-s*: How many teddy *bears* are there?"
      },
      {
       "t": "How many balls are there?",
       "why": "Верно: balls с -s, are there."
      }
     ],
     "why": "*How many* + слово с *-s* + *are there*?",
     "retry": {
      "q": "Какой вопрос с ошибкой?",
      "cards": [
       {
        "t": "How many ballerinas are there?",
        "why": "Верно: ballerinas с -s, are there."
       },
       {
        "t": "How many toy dog are there?",
        "ok": true,
        "why": "После How many нужно *-s*: How many toy *dogs* are there?"
       },
       {
        "t": "How many toy soldiers are there?",
        "why": "Верно: toy soldiers с -s, are there."
       },
       {
        "t": "How many dolls are there?",
        "why": "Верно: dolls с -s, are there."
       }
      ],
      "why": "*How many* + слово с *-s* + *are there*?"
     }
    },
    {
     "q": "Какой вопрос с ошибкой?",
     "cards": [
      {
       "t": "How many toy soldiers is there?",
       "ok": true,
       "why": "Солдатиков много — нужно *are*: How many toy soldiers *are* there?"
      },
      {
       "t": "How many toy dogs are there?",
       "why": "Верно: toy dogs с -s, are there."
      },
      {
       "t": "How many ballerinas are there?",
       "why": "Верно: ballerinas с -s, are there."
      },
      {
       "t": "How many teddy bears are there?",
       "why": "Верно: teddy bears с -s, are there."
      }
     ],
     "why": "После *How many* предметов много, поэтому *are there*, а не is there.",
     "retry": {
      "q": "Какой вопрос с ошибкой?",
      "cards": [
       {
        "t": "How many puppets are there?",
        "why": "Верно: puppets с -s, are there."
       },
       {
        "t": "How many balls are there?",
        "why": "Верно: balls с -s, are there."
       },
       {
        "t": "How many dolls is there?",
        "ok": true,
        "why": "Кукол много — нужно *are*: How many dolls *are* there?"
       },
       {
        "t": "How many teddy bears are there?",
        "why": "Верно: teddy bears с -s, are there."
       }
      ],
      "why": "После *How many* предметов много, поэтому *are there*, а не is there."
     }
    }
   ]
  }
 ]
};
