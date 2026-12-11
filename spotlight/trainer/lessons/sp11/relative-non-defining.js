/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-relative-non-defining",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: запятые, that и which = «что»",
 "memo": {
  "rule": "Уточнение бывает *нужное* (без него непонятно, о ком речь) и *дополнительное* (и так понятно — просто добавляем факт). Дополнительное — в {o:запятых} и {r:без that}.",
  "table": {
   "head": [
    "",
    "Нужное",
    "Дополнительное"
   ],
   "rows": [
    [
     "Пример",
     "The girl {b:who} sits next to me is from Omsk.\nДевочка, которая сидит рядом со мной, из Омска.",
     "My sister{o:,} {b:who} lives in Omsk{o:,} is a nurse.\nМоя сестра, которая живёт в Омске, — медсестра."
    ],
    [
     "Запятые",
     "{r:нет}",
     "{g:есть}"
    ],
    [
     "*that*",
     "{g:можно}",
     "{r:нельзя}"
    ],
    [
     "Убрать связку",
     "{g:можно}, если дальше новое «кто»",
     "{r:нельзя}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда that нельзя",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "после {o:запятой}",
      "My laptop{o:,} {b:which} I love{o:,} is old.\nМой ноутбук, который я люблю, старый."
     ],
     [
      "после {p:предлога}",
      "the friend {p:with} {b:whom} I live\nдруг, с которым я живу"
     ]
    ]
   },
   {
    "title": "which — про всё предложение («что»)",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{o:,} {b:which}",
      "He passed all his exams{o:,} {b:which} surprised everyone.\nОн сдал все экзамены, что всех удивило."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My mum, that is a teacher, …",
    "good": "My mum, who is a teacher, …",
    "why": "После запятой *that* нельзя."
   },
   {
    "bad": "the man with that I spoke",
    "good": "the man with whom I spoke",
    "why": "После предлога — *whom* (люди) или *which* (предметы)."
   },
   {
    "bad": "He forgot my birthday, what upset me.",
    "good": "He forgot my birthday, which upset me.",
    "why": "«Что» про всё предложение — *which*, не what."
   }
  ],
  "remember": "Перед связкой {o:запятая} или {p:предлог} — {r:that нельзя}. «…, что меня удивило» про всё предложение — {o:,} {b:which}.",
  "note": "Дополнительное уточнение чаще всего бывает после имён и слов my / our / his: Kazan, which…; my dad, who… — и так ясно, о ком речь.",
  "examples": [
   {
    "en": "My best friend, who lives in Sochi, is coming to visit.",
    "ru": "Мой лучший друг, который живёт в Сочи, приезжает в гости."
   },
   {
    "en": "The pupils who passed the test got a prize.",
    "ru": "Ученики, которые сдали тест, получили приз."
   },
   {
    "en": "The counsellor to whom I spoke was very helpful.",
    "ru": "Психолог, с которым я поговорил, очень помог."
   },
   {
    "en": "Tom failed the test, which made him very upset.",
    "ru": "Том провалил тест, что очень его расстроило."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Нужны запятые?",
   "hint": "Если и так понятно, о ком речь (имя, единственный предмет, my mum), уточнение дополнительное — в запятых и без that. Если уточнение отвечает на вопрос «какие именно?» — без запятых.",
   "items": [
    {
     "q": "*Lake Baikal which is in Siberia is very deep.* Нужны ли запятые вокруг which is in Siberia?",
     "opts": [
      {
       "t": "Да: Байкал один, уточнение дополнительное",
       "ok": true,
       "why": "Байкал один — «какой именно?» спрашивать не нужно. Уточнение дополнительное: Lake Baikal, which is in Siberia, is very deep."
      },
      {
       "t": "Нет: уточнение нужное",
       "why": "Нужное уточнение отвечает на вопрос «какой именно?». Но Байкал один — уточнение дополнительное, нужны запятые."
      },
      {
       "t": "Да, и which можно заменить на that",
       "why": "Запятые нужны, но после запятой *that* не ставят — только *which*."
      }
     ],
     "retry": {
      "q": "*Charlotte Brontë who wrote Jane Eyre was born in 1816.* Нужны ли запятые вокруг who wrote Jane Eyre?",
      "opts": [
       {
        "t": "Да: имя уже названо, уточнение дополнительное",
        "ok": true,
        "why": "Имя названо — и так понятно, о ком речь. Уточнение дополнительное: Charlotte Brontë, who wrote Jane Eyre, was born in 1816."
       },
       {
        "t": "Нет: уточнение нужное",
        "why": "Нужное уточнение отвечает на вопрос «какая именно?». Но Шарлотта Бронте названа по имени — нужны запятые."
       },
       {
        "t": "Да, и who можно заменить на that",
        "why": "Запятые нужны, но после запятой *that* не ставят — только *who*."
       }
      ]
     }
    },
    {
     "q": "*People who exercise every day sleep better.* Нужны ли запятые вокруг who exercise every day?",
     "opts": [
      {
       "t": "Нет: уточнение нужное — какие люди?",
       "ok": true,
       "why": "Речь не обо всех людях, а о тех, кто занимается каждый день. Уточнение нужное — без запятых."
      },
      {
       "t": "Да: уточнение дополнительное",
       "why": "С запятыми выйдет «люди (а все люди занимаются каждый день) спят лучше». Смысл ломается — уточнение нужное, без запятых."
      },
      {
       "t": "Нет, и who можно заменить на which",
       "why": "Запятые не нужны, но *which* — о предметах. О людях — *who* или *that*."
      }
     ],
     "retry": {
      "q": "*Students who cheat in exams get into trouble.* Нужны ли запятые вокруг who cheat in exams?",
      "opts": [
       {
        "t": "Нет: уточнение нужное — какие ученики?",
        "ok": true,
        "why": "Речь не обо всех учениках, а о тех, кто списывает. Уточнение нужное — без запятых."
       },
       {
        "t": "Да: уточнение дополнительное",
        "why": "С запятыми выйдет «ученики (а все ученики списывают) попадают в неприятности». Уточнение нужное — без запятых."
       },
       {
        "t": "Нет, и who можно заменить на which",
        "why": "Запятые не нужны, но *which* — о предметах. Об учениках — *who* или *that*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После запятой и после предлога that не бывает. «Что» про всё предложение — , which.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My grandmother, who is 80, still goes swimming.",
       "ok": true,
       "why": "Верно: бабушка одна — запятые и who.",
       "brief": "Да: , who …,"
      },
      {
       "s": "Our school counsellor, that is very kind, helped me a lot.",
       "ok": false,
       "why": "После запятой *that* нельзя: Our school counsellor, *who* is very kind, …",
       "brief": "Нужно: , who"
      },
      {
       "s": "The friend with whom I share a desk is from Kazan.",
       "ok": true,
       "why": "Верно: после предлога with — whom.",
       "brief": "Да: with whom."
      },
      {
       "s": "I didn't sleep before the exam, which was a big mistake.",
       "ok": true,
       "why": "Верно: which про всё предложение («что было большой ошибкой»).",
       "brief": "Да: , which про всё."
      },
      {
       "s": "The teacher to that I gave my essay was ill.",
       "ok": false,
       "why": "После предлога *that* нельзя: the teacher to *whom* I gave my essay.",
       "brief": "Нужно: to whom."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "that не ставят после запятой и после предлога: , who …; with whom; to whom. «Что» про всё предложение — , which.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Kazan, which is on the Volga, is a beautiful city.",
        "ok": true,
        "why": "Верно: Казань одна — запятые и which.",
        "brief": "Да: , which …,"
       },
       {
        "s": "My dad, that works at a hospital, is often tired.",
        "ok": false,
        "why": "После запятой *that* нельзя: My dad, *who* works at a hospital, …",
        "brief": "Нужно: , who"
       },
       {
        "s": "The club to which I belong meets on Fridays.",
        "ok": true,
        "why": "Верно: после предлога to о предмете — which.",
        "brief": "Да: to which."
       },
       {
        "s": "She passed her driving test, which surprised everyone.",
        "ok": true,
        "why": "Верно: which про всё предложение («что всех удивило»).",
        "brief": "Да: , which про всё."
       },
       {
        "s": "The girl with that I went to the cinema is my cousin.",
        "ok": false,
        "why": "После предлога *that* нельзя: the girl with *whom* I went…",
        "brief": "Нужно: with whom."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "that не ставят после запятой и после предлога: , who …; to which; with whom. «Что» про всё предложение — , which."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "hint": "После запятой — who (люди) или which (предметы), не that. После предлога — whom / which. «…, что …» про всё предложение — which.",
   "items": [
    {
     "q": "My cousin Anna, ___ is studying medicine, is always busy.",
     "answers": [
      "who"
     ],
     "why": "Анна названа по имени — уточнение дополнительное, после запятой о человеке — *who*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят. О человеке — *who*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а Анна — человек: *who*."
      }
     ],
     "other": "Одно слово — «которая» о человеке.",
     "retry": {
      "q": "Our English teacher, ___ is from Manchester, makes lessons fun.",
      "answers": [
       "who"
      ],
      "why": "Учитель у нас один — уточнение дополнительное, после запятой о человеке — *who*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят. О человеке — *who*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а учитель — человек: *who*."
       }
      ],
      "other": "Одно слово — «который» о человеке."
     }
    },
    {
     "q": "The person to ___ you should speak is the school counsellor.",
     "answers": [
      "whom"
     ],
     "why": "После предлога *to* о человеке — *whom*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После предлога *that* не ставят. О человеке — *whom*."
      },
      {
       "a": [
        "who"
       ],
       "why": "После предлога — только *whom*: to whom."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а person — человек: *whom*."
      }
     ],
     "other": "Одно слово после to — о человеке.",
     "retry": {
      "q": "The friend with ___ I share my secrets is Masha.",
      "answers": [
       "whom"
      ],
      "why": "После предлога *with* о человеке — *whom*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После предлога *that* не ставят. О человеке — *whom*."
       },
       {
        "a": [
         "who"
        ],
        "why": "После предлога — только *whom*: with whom."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а friend — человек: *whom*."
       }
      ],
      "other": "Одно слово после with — о человеке."
     }
    },
    {
     "q": "Max got top marks in all his exams, ___ made his parents very proud.",
     "answers": [
      "which"
     ],
     "why": "Родителей обрадовало всё событие — «что». Про всё предложение — *, which*.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "*what* так не используют. «…, что их обрадовало» — *which*."
      },
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят. Про всё предложение — *which*."
      },
      {
       "a": [
        "who"
       ],
       "why": "*who* — о людях, а здесь «что» про всё событие: *which*."
      }
     ],
     "other": "Одно слово = «что» про всё предложение.",
     "retry": {
      "q": "It rained all weekend, ___ meant we couldn't go camping.",
      "answers": [
       "which"
      ],
      "why": "«Что означало…» — про всё предложение: *, which*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "*what* так не используют. «…, что означало» — *which*."
       },
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят. Про всё предложение — *which*."
       },
       {
        "a": [
         "who"
        ],
        "why": "*who* — о людях, а здесь «что» про всё событие: *which*."
       }
      ],
      "other": "Одно слово = «что» про всё предложение."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно поставить that?",
   "hint": "that можно только в нужном уточнении без запятых. После запятой и после предлога — нельзя.",
   "items": [
    {
     "cols": [
      "that можно",
      "that нельзя"
     ],
     "cards": [
      {
       "t": "the exam ___ I failed",
       "c": 0,
       "why": "Нужное уточнение без запятых (какой экзамен?) — that можно."
      },
      {
       "t": "the boy ___ sits behind me",
       "c": 0,
       "why": "Нужное уточнение (какой мальчик?) — that можно."
      },
      {
       "t": "the problem ___ worries me most",
       "c": 0,
       "why": "Нужное уточнение (какая проблема?) — that можно."
      },
      {
       "t": "my mum, ___ is a nurse,",
       "c": 1,
       "why": "Перед связкой запятая — только *who*."
      },
      {
       "t": "the girl to ___ I wrote",
       "c": 1,
       "why": "Перед связкой предлог *to* — только *whom*."
      },
      {
       "t": "He lost his phone, ___ annoyed him.",
       "c": 1,
       "why": "Про всё предложение после запятой — только *which*."
      }
     ],
     "why": "that — только в нужном уточнении без запятых. После запятой (my mum, who) и предлога (to whom) — нельзя.",
     "retry": {
      "cols": [
       "that можно",
       "that нельзя"
      ],
      "cards": [
       {
        "t": "the advice ___ she gave me",
        "c": 0,
        "why": "Нужное уточнение без запятых (какой совет?) — that можно."
       },
       {
        "t": "the club ___ meets after school",
        "c": 0,
        "why": "Нужное уточнение (какой клуб?) — that можно."
       },
       {
        "t": "the people ___ helped us",
        "c": 0,
        "why": "Нужное уточнение (какие люди?) — that можно."
       },
       {
        "t": "Moscow, ___ is huge,",
        "c": 1,
        "why": "Перед связкой запятая — только *which*."
       },
       {
        "t": "the friend with ___ I live",
        "c": 1,
        "why": "Перед связкой предлог *with* — только *whom*."
       },
       {
        "t": "We missed the bus, ___ was annoying.",
        "c": 1,
        "why": "Про всё предложение после запятой — только *which*."
       }
      ],
      "why": "that — только в нужном уточнении без запятых. После запятой (Moscow, which) и предлога (with whom) — нельзя."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Неделя Анны",
   "hint": "После запятой — who / which, не that. После предлога — whom. «…, что …» про всё предложение — which.",
   "items": [
    {
     "names": [
      "Ben",
      "Anna"
     ],
     "scene": "Бен спрашивает Анну, как прошла неделя.",
     "lines": [
      {
       "who": 0,
       "t": "How was your week, Anna?"
      },
      {
       "who": 1,
       "t": "Awful! My laptop, ___ I need for my project, broke on Monday.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "Ноутбук — предмет, после запятой — *which*."
        },
        {
         "t": "that",
         "why": "После запятой *that* не ставят. Нужно *which*."
        },
        {
         "t": "who",
         "why": "*who* — о людях, а ноутбук — предмет: *which*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What did you do?"
      },
      {
       "who": 1,
       "t": "I called my uncle Paul, ___ is good with computers.",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Дядя Пол — человек, после запятой — *who*."
        },
        {
         "t": "that",
         "why": "После запятой *that* не ставят. Нужно *who*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах, а дядя — человек: *who*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did he fix it?"
      },
      {
       "who": 1,
       "t": "Yes, in ten minutes, ___ was amazing!",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "«Что было потрясающе» — про всё событие: *, which*."
        },
        {
         "t": "what",
         "why": "*what* так не используют. Про всё предложение — *which*."
        },
        {
         "t": "that",
         "why": "После запятой *that* не ставят. Про всё предложение — *which*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And did you finish the project?"
      },
      {
       "who": 1,
       "t": "Yes. The teacher to ___ I gave it said it was brilliant!",
       "opts": [
        {
         "t": "whom",
         "ok": true,
         "why": "После предлога *to* о человеке — *whom*."
        },
        {
         "t": "that",
         "why": "После предлога *that* не ставят. Нужно *whom*."
        },
        {
         "t": "who",
         "why": "После предлога — только *whom*: to whom."
        }
       ]
      }
     ],
     "why": "My laptop, which; my uncle Paul, who; …, which was amazing (про всё); the teacher to whom.",
     "retry": {
      "names": [
       "Jack",
       "Sophie"
      ],
      "scene": "Джек спрашивает Софи про выходные.",
      "lines": [
       {
        "who": 0,
        "t": "Did you have a good weekend, Sophie?"
       },
       {
        "who": 1,
        "t": "Yes! We visited my grandparents, ___ live in a village near Tver.",
        "opts": [
         {
          "t": "who",
          "ok": true,
          "why": "Бабушка и дедушка — люди, после запятой — *who*."
         },
         {
          "t": "that",
          "why": "После запятой *that* не ставят. Нужно *who*."
         },
         {
          "t": "which",
          "why": "*which* — о предметах, а бабушка с дедушкой — люди: *who*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What's it like there?"
       },
       {
        "who": 1,
        "t": "Lovely. Their old house, ___ my grandad built himself, is full of books.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "Дом — предмет, после запятой — *which*."
         },
         {
          "t": "that",
          "why": "После запятой *that* не ставят. Нужно *which*."
         },
         {
          "t": "who",
          "why": "*who* — о людях, а дом — предмет: *which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you go for walks?"
       },
       {
        "who": 1,
        "t": "Not really. It rained all Sunday, ___ was a pity.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "«Что было жаль» — про всё событие: *, which*."
         },
         {
          "t": "what",
          "why": "*what* так не используют. Про всё предложение — *which*."
         },
         {
          "t": "that",
          "why": "После запятой *that* не ставят. Про всё предложение — *which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you go with your parents?"
       },
       {
        "who": 1,
        "t": "No, with my cousin Lena, with ___ I always have fun.",
        "opts": [
         {
          "t": "whom",
          "ok": true,
          "why": "После предлога *with* о человеке — *whom*."
         },
         {
          "t": "that",
          "why": "После предлога *that* не ставят. Нужно *whom*."
         },
         {
          "t": "who",
          "why": "После предлога — только *whom*: with whom."
         }
        ]
       }
      ],
      "why": "my grandparents, who; their old house, which; …, which was a pity (про всё); with whom."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. После запятой и предлога that не бывает; «что» про всё предложение — which.",
   "items": [
    {
     "s": "My sister Kate, that is sixteen, wants to be a vet.",
     "bad": 3,
     "fix": [
      "who"
     ],
     "why": "После запятой *that* не ставят. Кейт — человек: *who*.",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а Кейт — человек: *who*."
      }
     ],
     "pick": {
      "2": "Имя на месте. Ошибка — в связке после запятой."
     },
     "retry": {
      "s": "Our school, that is very old, has a great library.",
      "bad": 2,
      "fix": [
       "which"
      ],
      "why": "После запятой *that* не ставят. Школа — не человек: *which*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "*who* — о людях, а школа — нет: *which*."
       }
      ],
      "pick": {
       "1": "*school* на месте. Ошибка — в связке после запятой."
      }
     }
    },
    {
     "s": "He failed his driving test, what upset him a lot.",
     "bad": 5,
     "fix": [
      "which"
     ],
     "why": "«…, что его расстроило» про всё предложение — *which*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "После запятой *that* не ставят. Нужно *which*."
      }
     ],
     "retry": {
      "s": "We won the match, what made our coach happy.",
      "bad": 4,
      "fix": [
       "which"
      ],
      "why": "«…, что обрадовало тренера» про всё предложение — *which*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "После запятой *that* не ставят. Нужно *which*."
       }
      ]
     }
    },
    {
     "s": "The girl with that I went to camp lives in Perm.",
     "bad": 3,
     "fix": [
      "whom"
     ],
     "why": "После предлога *that* не ставят. О человеке — *whom*: with whom.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "После предлога — только *whom*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а девочка — человек: *whom*."
      }
     ],
     "pick": {
      "2": "Предлог *with* на месте: «с которой». Ошибка — в слове после него."
     },
     "retry": {
      "s": "The house in that Jane grew up was cold and dark.",
      "bad": 3,
      "fix": [
       "which"
      ],
      "why": "После предлога *that* не ставят. О доме — *which*: in which.",
      "wrong": [
       {
        "a": [
         "whom"
        ],
        "why": "*whom* — о людях, а дом — предмет: *which*."
       },
       {
        "a": [
         "who"
        ],
        "why": "*who* — о людях, а дом — предмет: *which*."
       }
      ],
      "pick": {
       "2": "Предлог *in* на месте: «в котором». Ошибка — в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где which = «что»?",
   "hint": "which про всё предложение переводится «что» (что меня удивило, что было обидно). which про один предмет — «который».",
   "items": [
    {
     "task": "Нажми на все which, которые относятся ко всему предложению (= «что»).",
     "text": "Ann's phone, which was brand new, fell into the lake, which made her cry. Then her brother, who is very kind, gave her his old phone, which was really nice of him.",
     "ok": [
      10,
      26
     ],
     "notes": {
      "2": "Это «телефон, *который* был новый» — про предмет, а не про всё предложение.",
      "17": "*who* — «брат, который…», про человека."
     },
     "why": "«Что» про всё событие: fell into the lake, *which* made her cry; gave her his old phone, *which* was really nice of him. А phone, which was brand new — «который».",
     "retry": {
      "task": "Нажми на все which, которые относятся ко всему предложению (= «что»).",
      "text": "The test, which was on Monday, was very hard. Most of us failed it, which upset our teacher. She gave us a second chance, which was fair. The new test, which we took on Friday, was easier.",
      "ok": [
       14,
       24
      ],
      "notes": {
       "2": "Это «тест, *который* был в понедельник» — про предмет.",
       "30": "Это «тест, *который* мы писали в пятницу» — про предмет."
      },
      "why": "«Что» про всё событие: failed it, *which* upset our teacher; a second chance, *which* was fair. Остальные which — «который» про тест."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "Дополнительное уточнение — в запятых, с who / which (не that). После предлога — whom / which. «Это» про всё предложение — , which.",
   "items": [
    {
     "src": "My uncle is a firefighter. He lives in Murmansk.",
     "task": "Соедини с помощью who. Начни с My uncle, who …",
     "answers": [
      "My uncle, who lives in Murmansk, is a firefighter.",
      "My uncle, who is a firefighter, lives in Murmansk."
     ],
     "why": "Дядя и так понятен — уточнение дополнительное, в запятых: My uncle, *who* lives in Murmansk, is a firefighter.",
     "wrong": [
      {
       "a": [
        "My uncle, that lives in Murmansk, is a firefighter."
       ],
       "why": "После запятой *that* не ставят. Нужно *who*."
      }
     ],
     "other": "My uncle, who …, is / lives …",
     "retry": {
      "src": "Moscow is a huge city. It is the capital of Russia.",
      "task": "Соедини с помощью which. Начни с Moscow, which …",
      "answers": [
       "Moscow, which is the capital of Russia, is a huge city.",
       "Moscow, which is a huge city, is the capital of Russia."
      ],
      "why": "Москва одна — уточнение дополнительное, в запятых: Moscow, *which* is the capital of Russia, is a huge city.",
      "wrong": [
       {
        "a": [
         "Moscow, that is the capital of Russia, is a huge city."
        ],
        "why": "После запятой *that* не ставят. Нужно *which*."
       }
      ],
      "other": "Moscow, which …, is …"
     }
    },
    {
     "src": "I forgot my homework. This made my teacher angry.",
     "task": "Соедини с помощью which.",
     "answers": [
      "I forgot my homework, which made my teacher angry."
     ],
     "why": "*This* про всё событие → *, which*: I forgot my homework, which made my teacher angry.",
     "wrong": [
      {
       "a": [
        "I forgot my homework, what made my teacher angry."
       ],
       "why": "*what* так не используют. Про всё предложение — *which*."
      },
      {
       "a": [
        "I forgot my homework, that made my teacher angry."
       ],
       "why": "После запятой *that* не ставят. Нужно *which*."
      }
     ],
     "other": "I forgot my homework, which …",
     "retry": {
      "src": "Tom helped me with my essay. This was very kind of him.",
      "task": "Соедини с помощью which.",
      "answers": [
       "Tom helped me with my essay, which was very kind of him."
      ],
      "why": "*This* про всё событие → *, which*: Tom helped me with my essay, which was very kind of him.",
      "wrong": [
       {
        "a": [
         "Tom helped me with my essay, what was very kind of him."
        ],
        "why": "*what* так не используют. Про всё предложение — *which*."
       },
       {
        "a": [
         "Tom helped me with my essay, that was very kind of him."
        ],
        "why": "После запятой *that* не ставят. Нужно *which*."
       }
      ],
      "other": "Tom helped me with my essay, which …"
     }
    },
    {
     "src": "The man is my coach. I spoke to him.",
     "task": "Соедини, начни с The man to whom …",
     "answers": [
      "The man to whom I spoke is my coach."
     ],
     "why": "*to him* → *to whom* и сразу после man: The man to whom I spoke is my coach.",
     "wrong": [
      {
       "a": [
        "The man to that I spoke is my coach."
       ],
       "why": "После предлога *that* не ставят. Нужно *whom*."
      },
      {
       "a": [
        "The man to who I spoke is my coach."
       ],
       "why": "После предлога — только *whom*."
      },
      {
       "a": [
        "The man to whom I spoke to is my coach."
       ],
       "why": "Предлог уже стоит перед whom — второй to в конце лишний."
      }
     ],
     "other": "The man to whom I spoke …",
     "retry": {
      "src": "The girl is my best friend. I went to the concert with her.",
      "task": "Соедини, начни с The girl with whom …",
      "answers": [
       "The girl with whom I went to the concert is my best friend."
      ],
      "why": "*with her* → *with whom* и сразу после girl: The girl with whom I went to the concert is my best friend.",
      "wrong": [
       {
        "a": [
         "The girl with that I went to the concert is my best friend."
        ],
        "why": "После предлога *that* не ставят. Нужно *whom*."
       },
       {
        "a": [
         "The girl with who I went to the concert is my best friend."
        ],
        "why": "После предлога — только *whom*."
       },
       {
        "a": [
         "The girl with whom I went to the concert with is my best friend."
        ],
        "why": "Предлог уже стоит перед whom — второй with в конце лишний."
       }
      ],
      "other": "The girl with whom I went …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "that можно только в нужном уточнении без запятых. Запятая или предлог перед связкой — that нельзя.",
   "items": [
    {
     "q": "В какой фразе в пропуск МОЖНО поставить that?",
     "cards": [
      {
       "t": "the test ___ we did yesterday",
       "why": "Нужное уточнение без запятых (какой тест?) — that можно. В остальных фразах нельзя.",
       "ok": true
      },
      {
       "t": "my dad, ___ is a pilot,",
       "why": "Перед связкой запятая — только *who*."
      },
      {
       "t": "the friend to ___ I wrote",
       "why": "Перед связкой предлог — только *whom*."
      },
      {
       "t": "He won, ___ surprised us.",
       "why": "Про всё предложение после запятой — только *which*."
      },
      {
       "t": "Paris, ___ I love,",
       "why": "Перед связкой запятая — только *which*."
      }
     ],
     "why": "Только в the test (that) we did — нужное уточнение без запятой и без предлога.",
     "retry": {
      "q": "В какой фразе в пропуск НЕЛЬЗЯ поставить that?",
      "cards": [
       {
        "t": "Kazan, ___ is on the Volga,",
        "why": "Перед связкой запятая — только *which*. В остальных фразах that можно.",
        "ok": true
       },
       {
        "t": "the girl ___ helped me",
        "why": "Нужное уточнение без запятых (какая девочка?) — that можно."
       },
       {
        "t": "the book ___ I lost",
        "why": "Нужное уточнение (какая книга?) — that можно."
       },
       {
        "t": "the club ___ meets on Mondays",
        "why": "Нужное уточнение (какой клуб?) — that можно."
       },
       {
        "t": "the advice ___ you gave me",
        "why": "Нужное уточнение (какой совет?) — that можно."
       }
      ],
      "why": "Kazan, which — после запятой that нельзя. В остальных — нужное уточнение, that можно."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Дополнительное уточнение — между запятыми, с who / which. «…, что …» про всё предложение — , which.",
   "items": [
    {
     "ru": "Моя сестра, которая живёт в Лондоне, — врач.",
     "words": [
      "My",
      "sister,",
      "who",
      "lives",
      "in",
      "London,",
      "is",
      "a",
      "doctor"
     ],
     "extra": [
      "that"
     ],
     "extraWhy": {
      "that": "После запятой *that* не ставят. Нужно *who*."
     },
     "answer": "My sister, who lives in London, is a doctor.",
     "why": "Уточнение дополнительное: My sister, *who* lives in London, is a doctor.",
     "other": "Начни с My sister, who …",
     "retry": {
      "ru": "Наш тренер, который очень строгий, — бывший чемпион.",
      "words": [
       "Our",
       "coach,",
       "who",
       "is",
       "very",
       "strict,",
       "is",
       "a",
       "former",
       "champion"
      ],
      "extra": [
       "that"
      ],
      "extraWhy": {
       "that": "После запятой *that* не ставят. Нужно *who*."
      },
      "answer": "Our coach, who is very strict, is a former champion.",
      "why": "Уточнение дополнительное: Our coach, *who* is very strict, is a former champion.",
      "other": "Начни с Our coach, who …",
      "alt": [
       "Our coach, who is a former champion, is very strict."
      ]
     },
     "alt": [
      "My sister, who is a doctor, lives in London."
     ]
    },
    {
     "ru": "Я сдал все экзамены, что очень обрадовало маму.",
     "words": [
      "I",
      "passed",
      "all",
      "my",
      "exams,",
      "which",
      "made",
      "my",
      "mum",
      "very",
      "happy"
     ],
     "extra": [
      "what"
     ],
     "extraWhy": {
      "what": "*what* так не используют. Про всё предложение — *which*."
     },
     "answer": "I passed all my exams, which made my mum very happy.",
     "why": "«…, что обрадовало маму» про всё событие — *, which*.",
     "other": "Начни с I passed all my exams, which …",
     "retry": {
      "ru": "Автобус опоздал, что меня разозлило.",
      "words": [
       "The",
       "bus",
       "was",
       "late,",
       "which",
       "made",
       "me",
       "angry"
      ],
      "extra": [
       "what"
      ],
      "extraWhy": {
       "what": "*what* так не используют. Про всё предложение — *which*."
      },
      "answer": "The bus was late, which made me angry.",
      "why": "«…, что меня разозлило» про всё событие — *, which*.",
      "other": "Начни с The bus was late, which …"
     }
    }
   ]
  }
 ]
};
