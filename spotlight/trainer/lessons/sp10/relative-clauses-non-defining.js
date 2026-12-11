/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-relative-clauses-non-defining",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses с запятыми: My laptop, which…; with whom, on which",
 "memo": {
  "rule": "Уточнение после человека или предмета бывает *нужным* — без него непонятно, о ком речь: пишем без запятых. А бывает *дополнительным* — и так ясно, о ком речь: тогда оно в {o:запятых}, и {r:that} в нём не бывает.",
  "table": {
   "head": [
    "",
    "Без запятых\n(defining)",
    "С запятыми\n(non-defining)"
   ],
   "rows": [
    [
     "Зачем",
     "показывает, *какой именно*",
     "*добавляет* сведения, и без него всё понятно"
    ],
    [
     "Пример",
     "The boy {b:who} sits next to me is a gamer.\nМальчик, который сидит рядом со мной, — геймер.",
     "My dad{o:,} {b:who} is an engineer{o:,} fixed my laptop.\nМой папа, который работает инженером, починил мой ноутбук."
    ],
    [
     "that",
     "{g:можно}:\nthe app {b:that} I use",
     "{r:нельзя} — только\n{b:who / which / whose / where}"
    ],
    [
     "Без связки",
     "{g:можно}, если дальше кто-то другой:\nthe app (that) *I* use",
     "{r:нельзя} — связка нужна всегда"
    ]
   ]
  },
  "tables": [
   {
    "title": "После предлога — тоже не that",
    "head": [
     "",
     "Пример",
     "Как"
    ],
    "rows": [
     [
      "Люди",
      "the engineer {p:with whom} I worked\nинженер, с которым я работал",
      "{b:whom}\n{r:не who, не that}"
     ],
     [
      "Предметы",
      "the laptop {p:on which} I wrote it\nноутбук, на котором я это написал",
      "{b:which}\n{r:не that}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My phone, that I bought last year, …",
    "good": "My phone, which I bought last year, …",
    "why": "После запятой *that* не ставят."
   },
   {
    "bad": "the girl with who I share a desk",
    "good": "the girl with whom I share a desk",
    "why": "После предлога о людях — *whom*."
   },
   {
    "bad": "the website on that I found it",
    "good": "the website on which I found it",
    "why": "После предлога о предметах — *which*."
   }
  ],
  "remember": "Имя, *my mum*, *my laptop*, единственная в мире вещь (the World Wide Web) — и так ясно, о ком речь: уточнение в {o:запятых}. После {o:запятой} и после предлога — {r:никогда не that}.",
  "note": "В разговоре предлог часто уносят в конец, и тогда связку можно опустить: the app (that) I told you about = the app about which I told you.",
  "examples": [
   {
    "en": "Tim Berners-Lee, who is British, invented the World Wide Web.",
    "ru": "Тим Бернерс-Ли, британец, изобрёл Всемирную паутину."
   },
   {
    "en": "My tablet, which I got for my birthday, has a great camera.",
    "ru": "У моего планшета, который мне подарили на день рождения, отличная камера."
   },
   {
    "en": "The robot that won the competition was made by students.",
    "ru": "Робота, который победил на конкурсе, сделали школьники."
   },
   {
    "en": "This is the engineer with whom my dad works.",
    "ru": "Это инженер, с которым работает мой папа."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери связку",
   "hint": "Есть запятые — *that* нельзя. Люди — who, предметы — which. После предлога — *whom* (люди) или *which* (предметы).",
   "items": [
    {
     "q": "My grandad, ___ is 75, has just bought his first smartphone.",
     "opts": [
      {
       "t": "who",
       "ok": true,
       "why": "Дедушка и так понятен — уточнение в запятых. О человеке — *who*."
      },
      {
       "t": "that",
       "why": "После запятой *that* не ставят. О человеке — *who*."
      },
      {
       "t": "which",
       "why": "*which* — о предметах и животных. О дедушке — *who*."
      }
     ],
     "retry": {
      "q": "Our science teacher, ___ loves robots, has started a robotics club.",
      "opts": [
       {
        "t": "who",
        "ok": true,
        "why": "Учитель и так понятен (наш учитель) — уточнение в запятых. О человеке — *who*."
       },
       {
        "t": "that",
        "why": "После запятой *that* не ставят. О человеке — *who*."
       },
       {
        "t": "which",
        "why": "*which* — о предметах. Об учителе — *who*."
       }
      ]
     }
    },
    {
     "q": "My new laptop, ___ cost a fortune, crashed on the first day.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "Мой ноутбук и так понятен — уточнение в запятых. О предмете — *which*."
      },
      {
       "t": "that",
       "why": "После запятой *that* не ставят. О предмете — *which*."
      },
      {
       "t": "who",
       "why": "*who* — только о людях. О ноутбуке — *which*."
      }
     ],
     "retry": {
      "q": "My tablet, ___ I got for my birthday, has a great camera.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "Мой планшет и так понятен — уточнение в запятых. О предмете — *which*."
       },
       {
        "t": "that",
        "why": "После запятой *that* не ставят. О предмете — *which*."
       },
       {
        "t": "what",
        "why": "*what* — «что», «то, что», а не «который». О предмете в запятых — *which*."
       }
      ]
     }
    },
    {
     "q": "Mr Lee is the engineer with ___ I worked on the project.",
     "opts": [
      {
       "t": "whom",
       "ok": true,
       "why": "После предлога (with) о человеке — *whom*."
      },
      {
       "t": "who",
       "why": "После предлога *who* не ставят — нужна форма *whom*: with whom."
      },
      {
       "t": "that",
       "why": "После предлога *that* не бывает. О человеке — *with whom*."
      }
     ],
     "retry": {
      "q": "This is the program about ___ I told you.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "После предлога (about) о предмете — *which*."
       },
       {
        "t": "that",
        "why": "После предлога *that* не бывает. О предмете — *about which*."
       },
       {
        "t": "who",
        "why": "*who* — о людях, и после предлога его не ставят. О программе — *about which*."
       }
      ]
     }
    },
    {
     "q": "The app ___ my brother made helps you learn new words.",
     "opts": [
      {
       "t": "that",
       "ok": true,
       "why": "Без запятых: уточнение нужное — *какое* приложение. Здесь *that* можно (как и which)."
      },
      {
       "t": "who",
       "why": "*who* — о людях. О приложении — *that* или which."
      },
      {
       "t": "whose",
       "why": "*whose* — «чей». А здесь «приложение, *которое* сделал брат» — *that*."
      }
     ],
     "retry": {
      "q": "The robot ___ my sister built can make tea.",
      "opts": [
       {
        "t": "that",
        "ok": true,
        "why": "Без запятых: уточнение нужное — *какой* робот. Здесь *that* можно (как и which)."
       },
       {
        "t": "who",
        "why": "*who* — о людях. О роботе — *that* или which."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей». А здесь «робот, *которого* построила сестра» — *that*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Есть запятые — только who / which / whose / where, *не that*. После предлога — *whom* или *which*.",
   "items": [
    {
     "q": "Это предложения из школьного блога о технологиях. Правильно ли они построены?",
     "rows": [
      {
       "s": "The World Wide Web, which Tim Berners-Lee invented in 1989, changed the world.",
       "ok": true,
       "why": "Всемирная паутина одна — уточнение дополнительное, в запятых, с *which*. Всё верно.",
       "brief": "Запятые и which — верно."
      },
      {
       "s": "Alexander Graham Bell, that invented the telephone, was born in Edinburgh.",
       "ok": false,
       "why": "После запятой *that* не ставят. Правильно: Alexander Graham Bell, *who* invented the telephone, …",
       "brief": "После запятой — who, не that."
      },
      {
       "s": "The phone which I bought last week has stopped working.",
       "ok": true,
       "why": "Без запятых: нужное уточнение — *какой* телефон. which (или that) здесь верно.",
       "brief": "Нужное уточнение без запятых — верно."
      },
      {
       "s": "My dad, who works with computers, fixed my laptop.",
       "ok": true,
       "why": "Папа и так понятен — уточнение в запятых, о человеке *who*. Верно.",
       "brief": "Запятые и who — верно."
      },
      {
       "s": "The friend to who I sent the photos didn't answer.",
       "ok": false,
       "why": "После предлога о человеке — *whom*: the friend *to whom* I sent the photos.",
       "brief": "После предлога — whom."
      }
     ],
     "why": "В запятых — who / which / whose / where, но не that. После предлога — whom (люди) и which (предметы).",
     "retry": {
      "q": "Это предложения из школьного проекта «Великие изобретатели». Правильно ли они построены?",
      "rows": [
       {
        "s": "John Logie Baird, who was born in Scotland, showed the first working television in 1926.",
        "ok": true,
        "why": "Имя — и так ясно, о ком речь: уточнение в запятых, о человеке *who*. Верно.",
        "brief": "Запятые и who — верно."
       },
       {
        "s": "My new headphones, that my aunt gave me, are wireless.",
        "ok": false,
        "why": "После запятой *that* не ставят. Правильно: My new headphones, *which* my aunt gave me, …",
        "brief": "После запятой — which, не that."
       },
       {
        "s": "The robot which won the competition was made by students.",
        "ok": true,
        "why": "Без запятых: нужное уточнение — *какой* робот. which (или that) — верно.",
        "brief": "Нужное уточнение без запятых — верно."
       },
       {
        "s": "The company for which my mum works makes smartphones.",
        "ok": true,
        "why": "После предлога о предмете — *which*: for which. Верно.",
        "brief": "Предлог + which — верно."
       },
       {
        "s": "The engineer with that we spoke was very helpful.",
        "ok": false,
        "why": "После предлога *that* не бывает. О человеке — *with whom*.",
        "brief": "После предлога — whom."
       }
      ],
      "why": "В запятых — who / which / whose / where, но не that. После предлога — whom (люди) и which (предметы)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "say": "Впиши одно слово: who, whom, which, whose или where.",
   "hint": "Место — *where*, принадлежность — *whose* («чей»), после предлога о людях — *whom*. И помни: после запятой that не ставят.",
   "items": [
    {
     "q": "Moscow, ___ my cousin works as a programmer, is a huge city.",
     "answers": [
      "where",
      "in which"
     ],
     "why": "О месте «где» — *where* (или in which). Москва — название, поэтому уточнение в запятых.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят. О месте — *where*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* без предлога здесь не подходит: «в котором» — *in which*, а одним словом — *where*."
      },
      {
       "a": [
        "who"
       ],
       "why": "*who* — о людях. О городе — *where*."
      }
     ],
     "other": "Подумай: здесь «где».",
     "retry": {
      "q": "Our school, ___ we have a new computer lab, is near the park.",
      "answers": [
       "where",
       "in which"
      ],
      "why": "О месте «где» — *where* (или in which). Наша школа и так понятна — уточнение в запятых.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят. О месте — *where*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* без предлога здесь не подходит: «в которой» — *in which*, а одним словом — *where*."
       },
       {
        "a": [
         "who"
        ],
        "why": "*who* — о людях. О школе — *where*."
       }
      ],
      "other": "Подумай: здесь «где»."
     }
    },
    {
     "q": "Steve Jobs, ___ company made the first iPhone, was born in 1955.",
     "answers": [
      "whose"
     ],
     "why": "«Чья компания» — *whose* company.",
     "wrong": [
      {
       "a": [
        "who's",
        "who is"
       ],
       "why": "*who's* = who is («который есть»). «Чья» — *whose*."
      },
      {
       "a": [
        "who"
       ],
       "why": "*who* — «который». А здесь «*чья* компания» — *whose*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят, и здесь нужно «чья» — *whose*."
      }
     ],
     "other": "Здесь нужно «чей, чья».",
     "retry": {
      "q": "My aunt, ___ son is a games designer, lives in London.",
      "answers": [
       "whose"
      ],
      "why": "«Чей сын» — *whose* son.",
      "wrong": [
       {
        "a": [
         "who's",
         "who is"
        ],
        "why": "*who's* = who is. «Чей» — *whose*."
       },
       {
        "a": [
         "who"
        ],
        "why": "*who* — «который». А здесь «*чей* сын» — *whose*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят, и здесь нужно «чей» — *whose*."
       }
      ],
      "other": "Здесь нужно «чей, чья»."
     }
    },
    {
     "q": "The man to ___ I gave my old computer repairs electronics.",
     "answers": [
      "whom"
     ],
     "why": "После предлога (to) о человеке — *whom*.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "После предлога *who* не ставят — нужна форма *whom*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После предлога *that* не бывает. О человеке — *whom*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах. О человеке после предлога — *whom*."
      }
     ],
     "other": "После предлога о человеке — особая форма.",
     "retry": {
      "q": "The girl with ___ I share a desk is great at maths.",
      "answers": [
       "whom"
      ],
      "why": "После предлога (with) о человеке — *whom*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "После предлога *who* не ставят — нужна форма *whom*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После предлога *that* не бывает. О человеке — *whom*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах. О человеке после предлога — *whom*."
       }
      ],
      "other": "После предлога о человеке — особая форма."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужны ли запятые?",
   "say": "Запятые пока не поставлены. Реши, нужны ли они.",
   "hint": "Спроси себя: если убрать уточнение, будет ясно, о ком или о чём речь? Да — запятые нужны.",
   "items": [
    {
     "cols": [
      "Нужны запятые\n(и так ясно, о ком речь)",
      "Без запятых\n(уточнение нужно)"
     ],
     "cards": [
      {
       "t": "My mum who is a doctor uses a tablet at work.",
       "c": 0,
       "why": "Мама одна — и так ясно, о ком речь. Уточнение дополнительное: My mum, who is a doctor, …"
      },
      {
       "t": "The boy who sits next to me has three phones.",
       "c": 1,
       "why": "Без уточнения непонятно, *какой* мальчик. Запятые не нужны."
      },
      {
       "t": "Tim Berners-Lee who invented the World Wide Web is British.",
       "c": 0,
       "why": "Имя — и так ясно, о ком речь: Tim Berners-Lee, who …, is British."
      },
      {
       "t": "Phones which have no camera are rare today.",
       "c": 1,
       "why": "Речь не обо всех телефонах, а только о тех, *что без камеры*. Уточнение нужное."
      },
      {
       "t": "My laptop which is five years old is still very fast.",
       "c": 0,
       "why": "Мой ноутбук — и так ясно, о чём речь. Возраст — дополнительные сведения: My laptop, which …, …"
      },
      {
       "t": "The app which I downloaded yesterday doesn't work.",
       "c": 1,
       "why": "Без уточнения непонятно, *какое* приложение. Запятые не нужны."
      }
     ],
     "why": "Запятые нужны, когда и без уточнения ясно, о ком речь (имя, my mum, my laptop). Без запятых — когда уточнение показывает, какой именно.",
     "retry": {
      "cols": [
       "Нужны запятые\n(и так ясно, о ком речь)",
       "Без запятых\n(уточнение нужно)"
      ],
      "cards": [
       {
        "t": "My grandad who is 80 has learnt to send emails.",
        "c": 0,
        "why": "Дедушка один — и так ясно, о ком речь: My grandad, who is 80, …"
       },
       {
        "t": "The girl who made this robot is only twelve.",
        "c": 1,
        "why": "Без уточнения непонятно, *какая* девочка. Запятые не нужны."
       },
       {
        "t": "Mary Shelley who wrote Frankenstein was born in London.",
        "c": 0,
        "why": "Имя — и так ясно, о ком речь: Mary Shelley, who …, was born in London."
       },
       {
        "t": "Computers which are older than ten years are very slow.",
        "c": 1,
        "why": "Речь только о тех компьютерах, *что старше десяти лет*. Уточнение нужное."
       },
       {
        "t": "My phone which I dropped yesterday still works.",
        "c": 0,
        "why": "Мой телефон — и так ясно, о чём речь: My phone, which …, still works."
       },
       {
        "t": "The game which we played last night was boring.",
        "c": 1,
        "why": "Без уточнения непонятно, *какая* игра. Запятые не нужны."
       }
      ],
      "why": "Запятые нужны, когда и без уточнения ясно, о ком речь (имя, my grandad, my phone). Без запятых — когда уточнение показывает, какой именно."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новые гаджеты",
   "hint": "После запятой — who / which, не that. После предлога — *whom* (люди) или *which* (предметы).",
   "items": [
    {
     "names": [
      "Max",
      "Alice"
     ],
     "scene": "Макс хвастается Алисе своими гаджетами.",
     "lines": [
      {
       "who": 0,
       "t": "Look! This is my new smartwatch, ___ my parents gave me for my birthday.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "Часы уже названы (my new smartwatch) — уточнение в запятых, о предмете *which*."
        },
        {
         "t": "that",
         "why": "После запятой *that* не ставят. О предмете — *which*."
        },
        {
         "t": "who",
         "why": "*who* — о людях. О часах — *which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! My brother Tom, ___ is crazy about gadgets, has the same one.",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Том назван по имени — уточнение в запятых, о человеке *who*."
        },
        {
         "t": "that",
         "why": "После запятой *that* не ставят. О человеке — *who*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах. О брате — *who*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Tom? Does he still work at that computer shop?"
      },
      {
       "who": 1,
       "t": "Yes, it's the shop in ___ we met last summer, remember?",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "После предлога (in) о предмете или месте — *which*: in which."
        },
        {
         "t": "that",
         "why": "После предлога *that* не бывает. Правильно: *in which*."
        },
        {
         "t": "where",
         "why": "*where* уже значит «в котором», предлог перед ним не ставят. Либо in which, либо просто where."
        }
       ]
      }
     ],
     "why": "В запятых — who (люди) и which (предметы), но не that. После предлога — which (или whom о людях).",
     "retry": {
      "names": [
       "Sophie",
       "Dan"
      ],
      "scene": "Софи и Дэн обсуждают, как их бабушки и дедушки пользуются техникой.",
      "lines": [
       {
        "who": 0,
        "t": "My grandma, ___ is 80, sends me messages every day!",
        "opts": [
         {
          "t": "who",
          "ok": true,
          "why": "Бабушка и так понятна — уточнение в запятых, о человеке *who*."
         },
         {
          "t": "that",
          "why": "После запятой *that* не ставят. О человеке — *who*."
         },
         {
          "t": "which",
          "why": "*which* — о предметах. О бабушке — *who*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's great. My old phone, ___ I gave to my grandad, still works perfectly.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "Телефон уже назван (my old phone) — уточнение в запятых, о предмете *which*."
         },
         {
          "t": "that",
          "why": "После запятой *that* не ставят. О предмете — *which*."
         },
         {
          "t": "who",
          "why": "*who* — о людях. О телефоне — *which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "My grandma also plays online chess."
       },
       {
        "who": 1,
        "t": "Who does she play with?"
       },
       {
        "who": 0,
        "t": "Her old school friend, with ___ she studied sixty years ago!",
        "opts": [
         {
          "t": "whom",
          "ok": true,
          "why": "После предлога (with) о человеке — *whom*."
         },
         {
          "t": "who",
          "why": "После предлога *who* не ставят — нужна форма *whom*."
         },
         {
          "t": "that",
          "why": "После предлога *that* не бывает. О человеке — *with whom*."
         }
        ]
       }
      ],
      "why": "В запятых — who (люди) и which (предметы), но не that. После предлога о людях — whom."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "Проверь связку: стоит ли она после запятой или после предлога? Нужно ли «чей»?",
   "items": [
    {
     "s": "My phone, that I bought last year, has a cracked screen.",
     "bad": 2,
     "fix": [
      "which"
     ],
     "why": "После запятой *that* не ставят. О предмете — *which*.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "*who* — о людях. О телефоне — *which*."
      }
     ],
     "pick": {
      "7": "*has* здесь верно: my phone — он один."
     },
     "retry": {
      "s": "Our IT teacher, that is very patient, helped me with my project.",
      "bad": 3,
      "fix": [
       "who"
      ],
      "why": "После запятой *that* не ставят. О человеке — *who*.",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах. Об учителе — *who*."
       }
      ],
      "pick": {
       "7": "*helped* — верно, это прошлое."
      }
     }
    },
    {
     "s": "The scientist about that I read invented a talking robot.",
     "bad": 3,
     "fix": [
      "whom"
     ],
     "why": "После предлога (about) о человеке — *whom*.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "После предлога *who* не ставят — нужна форма *whom*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах. Об учёном — *whom*."
      }
     ],
     "pick": {
      "2": "Предлог *about* на месте: «о котором я читал». Ошибка — в связке после него."
     },
     "retry": {
      "s": "The laptop on that I wrote my essay is very old.",
      "bad": 3,
      "fix": [
       "which"
      ],
      "why": "После предлога (on) о предмете — *which*.",
      "wrong": [
       {
        "a": [
         "who",
         "whom"
        ],
        "why": "*who / whom* — о людях. О ноутбуке — *which*."
       }
      ],
      "pick": {
       "2": "Предлог *on* на месте: «на котором я написал». Ошибка — в связке после него."
      }
     }
    },
    {
     "s": "Elon Musk, which companies build electric cars and rockets, was born in South Africa.",
     "bad": 2,
     "fix": [
      "whose"
     ],
     "why": "«Чьи компании» — *whose* companies.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "*who companies* — «который компании», так нельзя. «Чьи» — *whose*."
      },
      {
       "a": [
        "who's"
       ],
       "why": "*who's* = who is. «Чьи» — *whose*."
      }
     ],
     "pick": {
      "4": "*build* — верно: компании (их много) строят."
     },
     "retry": {
      "s": "My friend Kate, who brother is a programmer, made her own website.",
      "bad": 3,
      "fix": [
       "whose"
      ],
      "why": "«Чей брат» — *whose* brother.",
      "wrong": [
       {
        "a": [
         "who's"
        ],
        "why": "*who's* = who is. «Чей брат» — *whose*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — «который», о предметах. «Чей» — *whose*."
       }
      ],
      "pick": {
       "8": "*made* — верно, это прошлое."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где that нельзя?",
   "hint": "That нельзя ставить в двух случаях: после *запятой* и после *предлога*.",
   "items": [
    {
     "task": "Нажми на все связки, вместо которых НЕЛЬЗЯ поставить that.",
     "text": "My uncle Pete, who lives in Kazan, is a programmer. He makes games that teenagers love. His new game, which came out last month, is about robots. The artist with whom he made it is his wife. The prize which they won last year was huge.",
     "ok": [
      3,
      19,
      30
     ],
     "notes": {
      "3": "После запятой: дядя Пит и так понятен — только *who*.",
      "13": "Здесь уже стоит *that*: уточнение нужное (какие игры), без запятых.",
      "19": "После запятой: его новая игра и так понятна — только *which*.",
      "30": "После предлога (with) that не бывает — только *whom*.",
      "39": "Без запятых: «приз, который они выиграли» — нужное уточнение, тут *that* можно."
     },
     "why": "That нельзя после запятой (who, which) и после предлога (with whom). В нужном уточнении без запятых that можно.",
     "retry": {
      "task": "Нажми на все связки, вместо которых НЕЛЬЗЯ поставить that.",
      "text": "My cousin Anna, who is sixteen, loves technology. The robot that she built can clean the floor. Her laptop, which she bought with her own money, is very fast. The teacher to whom she showed the robot was impressed. The club which she goes to meets on Fridays.",
      "ok": [
       3,
       19,
       32
      ],
      "notes": {
       "3": "После запятой: Анна названа по имени — только *who*.",
       "10": "Здесь уже стоит *that*: уточнение нужное (какой робот), без запятых.",
       "19": "После запятой: её ноутбук и так понятен — только *which*.",
       "32": "После предлога (to) that не бывает — только *whom*.",
       "41": "Предлог *to* стоит в конце, не перед связкой, и запятых нет — тут *that* можно: the club that she goes to."
      },
      "why": "That нельзя после запятой (who, which) и после предлога (to whom). В нужном уточнении без запятых that можно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "say": "Запятые в ответе не проверяются, но в тетради их ставь обязательно.",
   "hint": "Уточнение вставляется сразу после того, о ком речь, и выделяется запятыми с двух сторон. После предлога — whom / which.",
   "items": [
    {
     "src": "My laptop is ten years old. It still works perfectly.",
     "task": "Вставь одно предложение внутрь другого: My laptop, which …",
     "answers": [
      "My laptop, which is ten years old, still works perfectly.",
      "My laptop, which still works perfectly, is ten years old."
     ],
     "why": "Мой ноутбук и так понятен — уточнение в запятых, о предмете *which*: My laptop, which is ten years old, still works perfectly.",
     "wrong": [
      {
       "a": [
        "My laptop, that is ten years old, still works perfectly.",
        "My laptop, that still works perfectly, is ten years old."
       ],
       "why": "После запятой *that* не ставят — нужно *which*."
      },
      {
       "a": [
        "My laptop, who is ten years old, still works perfectly.",
        "My laptop, who still works perfectly, is ten years old."
       ],
       "why": "*who* — о людях. О ноутбуке — *which*."
      },
      {
       "a": [
        "My laptop, which it is ten years old, still works perfectly.",
        "My laptop, which is ten years old, it still works perfectly."
       ],
       "why": "*which* уже заменяет *it* — второй раз it не нужен."
      }
     ],
     "other": "Схема: My laptop, which + глагол …, + конец первого предложения.",
     "retry": {
      "src": "My grandma is 82. She plays online games every evening.",
      "task": "Вставь одно предложение внутрь другого: My grandma, who …",
      "answers": [
       "My grandma, who is 82, plays online games every evening.",
       "My grandma, who plays online games every evening, is 82."
      ],
      "why": "Бабушка и так понятна — уточнение в запятых, о человеке *who*: My grandma, who is 82, plays online games every evening.",
      "wrong": [
       {
        "a": [
         "My grandma, that is 82, plays online games every evening.",
         "My grandma, that plays online games every evening, is 82."
        ],
        "why": "После запятой *that* не ставят — нужно *who*."
       },
       {
        "a": [
         "My grandma, which is 82, plays online games every evening.",
         "My grandma, which plays online games every evening, is 82."
        ],
        "why": "*which* — о предметах. О бабушке — *who*."
       },
       {
        "a": [
         "My grandma, who she is 82, plays online games every evening.",
         "My grandma, who is 82, she plays online games every evening."
        ],
        "why": "*who* уже заменяет *she* — второй раз she не нужен."
       }
      ],
      "other": "Схема: My grandma, who + глагол …, + конец первого предложения."
     }
    },
    {
     "src": "This is Mr Brown. I sent my robot design to him.",
     "task": "Соедини, поставив предлог перед связкой: This is Mr Brown, to …",
     "answers": [
      "This is Mr Brown, to whom I sent my robot design."
     ],
     "why": "После предлога о человеке — *whom*. Мистер Браун назван по имени — поэтому запятая.",
     "wrong": [
      {
       "a": [
        "This is Mr Brown, to who I sent my robot design."
       ],
       "why": "После предлога *who* не ставят — нужна форма *whom*."
      },
      {
       "a": [
        "This is Mr Brown, to that I sent my robot design."
       ],
       "why": "После предлога *that* не бывает. О человеке — *to whom*."
      },
      {
       "a": [
        "This is Mr Brown, to whom I sent my robot design to him.",
        "This is Mr Brown, to whom I sent my robot design to."
       ],
       "why": "*to whom* уже заменило «to him» — в конце ничего добавлять не надо."
      }
     ],
     "other": "Схема: This is Mr Brown, to whom I …",
     "retry": {
      "src": "This is the computer club. I told you about it.",
      "task": "Соедини, поставив предлог перед связкой: This is the computer club about …",
      "answers": [
       "This is the computer club about which I told you."
      ],
      "why": "После предлога о предмете — *which*: about which. Запятой нет: уточнение нужное — какой клуб.",
      "wrong": [
       {
        "a": [
         "This is the computer club about that I told you."
        ],
        "why": "После предлога *that* не бывает. О предмете — *about which*."
       },
       {
        "a": [
         "This is the computer club about what I told you."
        ],
        "why": "*what* — «то, что», а не «который». Нужно *about which*."
       },
       {
        "a": [
         "This is the computer club about which I told you about it.",
         "This is the computer club about which I told you about."
        ],
        "why": "*about which* уже заменило «about it» — в конце ничего добавлять не надо."
       }
      ],
      "other": "Схема: This is the computer club about which I …"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Связка встаёт сразу после того, о ком речь. После предлога — whom (люди) или which (предметы).",
   "items": [
    {
     "ru": "Мой брат, который работает в Москве, разрабатывает приложения.",
     "words": [
      "my",
      "brother",
      "who",
      "works",
      "in",
      "Moscow",
      "develops",
      "apps"
     ],
     "extra": [
      "that"
     ],
     "answer": "My brother, who works in Moscow, develops apps.",
     "why": "Брат и так понятен — уточнение в запятых, о человеке *who*.",
     "extraWhy": {
      "that": "После запятой *that* не ставят — нужно *who*."
     },
     "other": "Начни с My brother, потом уточнение с who, потом что он делает.",
     "retry": {
      "ru": "Мой смартфон, который я купил в прошлом месяце, уже сломался.",
      "words": [
       "my",
       "smartphone",
       "which",
       "I",
       "bought",
       "last",
       "month",
       "is",
       "already",
       "broken"
      ],
      "extra": [
       "that"
      ],
      "answer": "My smartphone, which I bought last month, is already broken.",
      "why": "Мой смартфон и так понятен — уточнение в запятых, о предмете *which*.",
      "extraWhy": {
       "that": "После запятой *that* не ставят — нужно *which*."
      },
      "other": "Начни с My smartphone, потом уточнение с which, потом is already broken."
     }
    },
    {
     "ru": "Это учительница, с которой я работал над проектом.",
     "words": [
      "this",
      "is",
      "the",
      "teacher",
      "with",
      "whom",
      "I",
      "worked",
      "on",
      "the",
      "project"
     ],
     "extra": [
      "who"
     ],
     "answer": "This is the teacher with whom I worked on the project.",
     "alt": [
      "This is the teacher whom I worked on the project with.",
      "This is the teacher who I worked on the project with."
     ],
     "why": "После предлога (with) о человеке — *whom*.",
     "extraWhy": {
      "who": "После предлога *who* не ставят — нужна форма *whom*."
     },
     "other": "Схема: This is the teacher + with whom + I worked …",
     "retry": {
      "ru": "Это сайт, на котором я нашёл ответ.",
      "words": [
       "this",
       "is",
       "the",
       "website",
       "on",
       "which",
       "I",
       "found",
       "the",
       "answer"
      ],
      "extra": [
       "that"
      ],
      "answer": "This is the website on which I found the answer.",
      "alt": [
       "This is the website which I found the answer on.",
       "This is the website that I found the answer on."
      ],
      "why": "После предлога (on) о предмете — *which*.",
      "extraWhy": {
       "that": "После предлога *that* не бывает — нужно *which*."
      },
      "other": "Схема: This is the website + on which + I found …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "That можно только в нужном уточнении — без запятых и не после предлога.",
   "items": [
    {
     "q": "В четырёх предложениях связку можно заменить на that. В одном — нельзя. Найди его.",
     "cards": [
      {
       "t": "The phone which I lost was new.",
       "why": "Подходит: без запятых, нужное уточнение — можно the phone that I lost."
      },
      {
       "t": "The boy who helped me is in my class.",
       "why": "Подходит: без запятых, нужное уточнение — можно the boy that helped me."
      },
      {
       "t": "Mary Shelley, who wrote Frankenstein, was born in 1797.",
       "ok": true,
       "why": "Здесь запятые: Мэри Шелли названа по имени, уточнение дополнительное. После запятой *that* нельзя."
      },
      {
       "t": "The game which we played was about space.",
       "why": "Подходит: без запятых, нужное уточнение — можно the game that we played."
      },
      {
       "t": "People who use phones a lot often sleep badly.",
       "why": "Подходит: без запятых, нужное уточнение — можно people that use phones."
      }
     ],
     "why": "That заменяет who / which только в нужном уточнении без запятых. После запятой — никогда.",
     "retry": {
      "q": "В четырёх предложениях связку можно заменить на that. В одном — нельзя. Найди его.",
      "cards": [
       {
        "t": "Is this the charger which you need?",
        "why": "Подходит: без запятых, нужное уточнение — можно the charger that you need."
       },
       {
        "t": "The scientists who built this robot are Japanese.",
        "why": "Подходит: без запятых, нужное уточнение — можно the scientists that built this robot."
       },
       {
        "t": "My e-reader, which holds 1,000 books, is very light.",
        "ok": true,
        "why": "Здесь запятые: мой электронный ридер и так понятен, уточнение дополнительное. После запятой *that* нельзя."
       },
       {
        "t": "The film which we watched was about robots.",
        "why": "Подходит: без запятых, нужное уточнение — можно the film that we watched."
       },
       {
        "t": "Students who finish early can use the computers.",
        "why": "Подходит: без запятых, нужное уточнение — можно students that finish early."
       }
      ],
      "why": "That заменяет who / which только в нужном уточнении без запятых. После запятой — никогда."
     }
    }
   ]
  }
 ]
};
