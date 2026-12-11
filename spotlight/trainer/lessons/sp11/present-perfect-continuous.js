/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-perfect-continuous",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: как долго и что видно",
 "video": "10+/10+/Present Perfect Continuous + eco-helping activities/Webinar 10+ 02.10 Present Perfect Cont+eco helping activities.mp4",
 "memo": {
  "rule": "{g:have / has} {b:been} + V{o:‑ing} — когда важно, *как долго* идёт действие (for, since, How long?), или когда *видно следы* долгого действия прямо сейчас.",
  "table": {
   "head": [
    "",
    "Что значит",
    "Пример"
   ],
   "rows": [
    [
     "*Как долго*",
     "началось в прошлом и идёт до сих пор",
     "They{g:'ve} {b:been} go{o:ing} out {p:for} a year.\nОни встречаются уже год."
    ],
    [
     "*How long?*",
     "спрашиваем, сколько уже длится",
     "{p:How long} {g:have} you {b:been} wait{o:ing}?\nСколько ты уже ждёшь?"
    ],
    [
     "*Видны следы*",
     "действие шло какое-то время — и сейчас видно результат",
     "Your eyes are red. {g:Have} you {b:been} cry{o:ing}?\nУ тебя красные глаза. Ты плакала?"
    ]
   ]
  },
  "tables": [
   {
    "title": "for или since?",
    "head": [
     "",
     "Что после",
     "Пример"
    ],
    "rows": [
     [
      "{p:for}",
      "*сколько времени*:\nan hour, two years, ages",
      "for three days\nуже три дня"
     ],
     [
      "{p:since}",
      "*с какого момента*:\nMonday, 2020, I was ten",
      "since Monday\nс понедельника"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am waiting for you for an hour!",
    "good": "I have been waiting for you for an hour!",
    "why": "Как долго до сих пор (for…) — *have been* + V-ing."
   },
   {
    "bad": "We've been living here since two years.",
    "good": "We've been living here for two years.",
    "why": "two years — срок → *for*."
   },
   {
    "bad": "How long are you learning Spanish?",
    "good": "How long have you been learning Spanish?",
    "why": "How long…? до сих пор — *have / has been* + V-ing."
   }
  ],
  "remember": "По-русски «Я жду {p:уже час}» — настоящее время, а по-английски — I{g:'ve} {b:been} wait{o:ing} {p:for} an hour.",
  "note": "Следы видно: red eyes, muddy shoes, a wet floor, a messy kitchen, out of breath — и спрашиваем: What have you been doing?",
  "examples": [
   {
    "en": "My parents have been running this café for ten years.",
    "ru": "Мои родители держат это кафе уже десять лет."
   },
   {
    "en": "Jack has been waiting for Emma since six o'clock.",
    "ru": "Джек ждёт Эмму с шести часов."
   },
   {
    "en": "How long have you two been going out?",
    "ru": "Сколько вы уже встречаетесь?"
   },
   {
    "en": "The kitchen is a mess. Dad has been cooking.",
    "ru": "На кухне беспорядок. Папа готовил."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing. *for* + сколько времени (for an hour, for two years). *since* + с какого момента (since Monday, since 2020, since I was ten).",
   "items": [
    {
     "q": "Josh and Amy ___ out for six months.",
     "opts": [
      {
       "t": "have been going",
       "why": "Встречаются уже полгода и до сих пор (*for six months*) → have been going.",
       "ok": true
      },
      {
       "t": "are going",
       "why": "are going — только «сейчас». Как долго до сих пор (for…) → have been going."
      },
      {
       "t": "go",
       "why": "go — просто «встречаются». «Уже полгода» → have been going."
      }
     ],
     "retry": {
      "q": "My sister ___ for her driving test since January.",
      "opts": [
       {
        "t": "has been practising",
        "why": "Готовится с января и до сих пор (*since*) → has been practising.",
        "ok": true
       },
       {
        "t": "is practising",
        "why": "is practising — только «сейчас». С since (с какого момента до сих пор) → has been practising."
       },
       {
        "t": "practises",
        "why": "practises — просто «тренируется». «С января» → has been practising."
       }
      ]
     }
    },
    {
     "q": "We've been best friends ___ we were seven.",
     "opts": [
      {
       "t": "since",
       "why": "*we were seven* — момент начала → since.",
       "ok": true
      },
      {
       "t": "for",
       "why": "for + срок (for ten years). А «когда нам было семь» — момент → since."
      },
      {
       "t": "from",
       "why": "Для «с тех пор и до сих пор» говорят *since*, а не from."
      }
     ],
     "retry": {
      "q": "Dad has been working in the garden ___ three hours.",
      "opts": [
       {
        "t": "for",
        "why": "*three hours* — срок → for.",
        "ok": true
       },
       {
        "t": "since",
        "why": "since + момент (since two o'clock). three hours — срок → for."
       },
       {
        "t": "during",
        "why": "during — «во время чего-то». Сколько уже длится → for."
       }
      ]
     }
    },
    {
     "q": "You're out of breath! ___?",
     "opts": [
      {
       "t": "Have you been running",
       "why": "Видны следы долгого действия (запыхался) → Have you been running?",
       "ok": true
      },
      {
       "t": "Do you run",
       "why": "Do you run? — спрашивают, бегаешь ли ты вообще. А тут видны следы → Have you been running?"
      },
      {
       "t": "Have you running",
       "why": "Пропущено *been*: Have you been running?"
      }
     ],
     "retry": {
      "q": "Your hands are covered in paint! ___ your room?",
      "opts": [
       {
        "t": "Have you been painting",
        "why": "Видны следы долгого действия (краска на руках) → Have you been painting…?",
        "ok": true
       },
       {
        "t": "Do you paint",
        "why": "Do you paint…? — спрашивают о привычке. А тут видны следы → Have you been painting…?"
       },
       {
        "t": "Have you painting",
        "why": "Пропущено *been*: Have you been painting…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось?",
   "say": "Соедини то, что видно сейчас, с тем, что происходило до этого.",
   "hint": "Видны следы — значит, какое-то время что-то делали: *have / has been* + V-ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Her eyes are red.",
       "r": "She's been crying.",
       "why": "Красные глаза — след: она плакала."
      },
      {
       "l": "The kitchen is a mess.",
       "r": "Dad has been cooking.",
       "why": "Беспорядок на кухне — след: папа готовил."
      },
      {
       "l": "They're out of breath.",
       "r": "They've been running.",
       "why": "Запыхались — след: они бегали."
      },
      {
       "l": "His clothes are covered in mud.",
       "r": "He's been playing football.",
       "why": "Одежда в грязи — след: он играл в футбол."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My hands are covered in paint.",
        "r": "I've been decorating my room.",
        "why": "Руки в краске — след: я ремонтировал комнату."
       },
       {
        "l": "The floor is wet.",
        "r": "Mum has been washing it.",
        "why": "Мокрый пол — след: мама его мыла."
       },
       {
        "l": "Grandpa looks tired.",
        "r": "He's been working in the garden.",
        "why": "Дедушка устал — он работал в саду."
       },
       {
        "l": "Jake can't stop yawning.",
        "r": "He's been playing computer games all night.",
        "why": "Всё время зевает — след: всю ночь играл в компьютерные игры."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения тоже засчитаем.",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing.",
   "items": [
    {
     "q": "My aunt ___ (teach) at this school for twenty years.",
     "answers": [
      "has been teaching",
      "'s been teaching"
     ],
     "why": "Преподаёт двадцать лет и до сих пор → has been teaching.",
     "wrong": [
      {
       "a": [
        "is teaching"
       ],
       "why": "is teaching — только «сейчас». Как долго до сих пор (for…) → has been teaching."
      },
      {
       "a": [
        "teaches"
       ],
       "why": "По-русски «преподаёт двадцать лет», но по-английски → has been teaching."
      },
      {
       "a": [
        "have been teaching"
       ],
       "why": "aunt — она (she) → has been teaching."
      }
     ],
     "other": "Нужно has been teaching.",
     "retry": {
      "q": "We ___ (wait) for the bus since eight o'clock!",
      "answers": [
       "have been waiting",
       "'ve been waiting"
      ],
      "why": "Ждём с восьми часов и до сих пор → have been waiting.",
      "wrong": [
       {
        "a": [
         "are waiting"
        ],
        "why": "are waiting — только «сейчас». С since (с какого момента до сих пор) → have been waiting."
       },
       {
        "a": [
         "wait"
        ],
        "why": "По-русски «ждём с восьми», но по-английски → have been waiting."
       },
       {
        "a": [
         "has been waiting"
        ],
        "why": "We — мы → have been waiting."
       }
      ],
      "other": "Нужно have been waiting."
     }
    },
    {
     "q": "How long ___ (you / learn) to play the drums?",
     "answers": [
      "have you been learning"
     ],
     "why": "How long…? до сих пор → have you been learning?",
     "wrong": [
      {
       "a": [
        "are you learning"
       ],
       "why": "How long…? о том, что длится до сих пор → have you been learning?"
      },
      {
       "a": [
        "do you learn"
       ],
       "why": "How long…? до сих пор → have you been learning?"
      },
      {
       "a": [
        "you have been learning"
       ],
       "why": "В вопросе have стоит перед you: have you been learning?"
      }
     ],
     "other": "Нужно have you been learning.",
     "retry": {
      "q": "How long ___ (Mia / go) out with Ben?",
      "answers": [
       "has Mia been going"
      ],
      "why": "How long…? до сих пор → has Mia been going?",
      "wrong": [
       {
        "a": [
         "is Mia going"
        ],
        "why": "How long…? о том, что длится до сих пор → has Mia been going?"
       },
       {
        "a": [
         "have Mia been going"
        ],
        "why": "Mia — она (she) → has."
       },
       {
        "a": [
         "Mia has been going"
        ],
        "why": "В вопросе has стоит перед Mia: has Mia been going?"
       }
      ],
      "other": "Нужно has Mia been going."
     }
    },
    {
     "q": "Lucy's eyes are red, but she's smiling now. She ___ (cry).",
     "answers": [
      "has been crying",
      "'s been crying"
     ],
     "why": "Сейчас не плачет, но видны следы (красные глаза) → has been crying.",
     "wrong": [
      {
       "a": [
        "is crying"
       ],
       "why": "Сейчас она улыбается, а не плачет. Видны следы → has been crying."
      },
      {
       "a": [
        "cries"
       ],
       "why": "cries — плачет вообще, часто. Видны следы → has been crying."
      },
      {
       "a": [
        "have been crying"
       ],
       "why": "She → has been crying."
      }
     ],
     "other": "Нужно has been crying.",
     "retry": {
      "q": "The grass is wet, but the sun is out now. It ___ (rain).",
      "answers": [
       "has been raining",
       "'s been raining"
      ],
      "why": "Дождя уже нет, но видны следы (мокрая трава) → has been raining.",
      "wrong": [
       {
        "a": [
         "is raining"
        ],
        "why": "Сейчас светит солнце, дождя нет. Видны следы → has been raining."
       },
       {
        "a": [
         "rains"
        ],
        "why": "rains — бывает вообще. Видны следы → has been raining."
       },
       {
        "a": [
         "have been raining"
        ],
        "why": "It → has been raining."
       }
      ],
      "other": "Нужно has been raining."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "for или since?",
   "say": "С чем эти слова: for или since?",
   "hint": "*for* + сколько времени (for an hour, for two years). *since* + с какого момента (since Monday, since 2020, since I was ten).",
   "items": [
    {
     "cols": [
      "for",
      "since"
     ],
     "why": "for + сколько времени; since + с какого момента.",
     "cards": [
      {
       "t": "two weeks",
       "c": 0,
       "why": "two weeks — срок → for."
      },
      {
       "t": "Monday",
       "c": 1,
       "why": "Monday — момент начала → since."
      },
      {
       "t": "ages",
       "c": 0,
       "why": "ages — срок («целую вечность») → for."
      },
      {
       "t": "2019",
       "c": 1,
       "why": "2019 — момент начала → since."
      },
      {
       "t": "an hour",
       "c": 0,
       "why": "an hour — срок → for."
      },
      {
       "t": "I was ten",
       "c": 1,
       "why": "I was ten — момент начала → since."
      }
     ],
     "retry": {
      "cols": [
       "for",
       "since"
      ],
      "why": "for + сколько времени; since + с какого момента.",
      "cards": [
       {
        "t": "three months",
        "c": 0,
        "why": "three months — срок → for."
       },
       {
        "t": "last summer",
        "c": 1,
        "why": "last summer — момент начала → since."
       },
       {
        "t": "a long time",
        "c": 0,
        "why": "a long time — срок → for."
       },
       {
        "t": "breakfast",
        "c": 1,
        "why": "breakfast — момент начала → since."
       },
       {
        "t": "ten minutes",
        "c": 0,
        "why": "ten minutes — срок → for."
       },
       {
        "t": "my birthday",
        "c": 1,
        "why": "my birthday — момент начала → since."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Опоздание",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing.",
   "items": [
    {
     "names": [
      "Ryan",
      "Sophie"
     ],
     "scene": "Софи опоздала на встречу с Райаном.",
     "lines": [
      {
       "who": 0,
       "t": "There you are! I ___ here for forty minutes!",
       "opts": [
        {
         "t": "have been standing",
         "why": "Стоит сорок минут и до сих пор (*for*) → have been standing.",
         "ok": true
        },
        {
         "t": "am standing",
         "why": "am standing — только «сейчас». Как долго (for forty minutes) → have been standing."
        },
        {
         "t": "stand",
         "why": "stand — так говорят о привычке. «Уже сорок минут» → have been standing."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry! I ___ for my exams all morning, and I forgot the time.",
       "opts": [
        {
         "t": "have been revising",
         "why": "Занималась всё утро — долгое действие только что закончилось → have been revising.",
         "ok": true
        },
        {
         "t": "am revising",
         "why": "Сейчас Софи не занимается — она уже пришла. Всё утро → have been revising."
        },
        {
         "t": "revise",
         "why": "revise — так говорят о привычке. «Всё утро» → have been revising."
        }
       ]
      },
      {
       "who": 0,
       "t": "No wonder you look tired. How long ___ for them?",
       "opts": [
        {
         "t": "have you been preparing",
         "why": "How long…? до сих пор → have you been preparing?",
         "ok": true
        },
        {
         "t": "are you preparing",
         "why": "How long…? о том, что длится до сих пор → have you been preparing?"
        },
        {
         "t": "do you prepare",
         "why": "How long…? до сих пор → have you been preparing?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Since the start of the month. My eyes hurt from reading!"
      }
     ],
     "why": "have been standing for forty minutes — как долго; have been revising — видны следы (устала); How long have you been preparing? — сколько уже длится.",
     "retry": {
      "names": [
       "Nick",
       "Grandma"
      ],
      "scene": "Ник пришёл в гости к бабушке.",
      "lines": [
       {
        "who": 1,
        "t": "Nick! Come in. Your shoes are all muddy! ___ in the park?",
        "opts": [
         {
          "t": "Have you been playing",
          "why": "Видны следы (грязные ботинки) → Have you been playing…?",
          "ok": true
         },
         {
          "t": "Do you play",
          "why": "Do you play…? — спрашивают о привычке. А тут видны следы → Have you been playing…?"
         },
         {
          "t": "Have you playing",
          "why": "Пропущено *been*: Have you been playing…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, Tom and I ___ football there since lunch.",
        "opts": [
         {
          "t": "have been playing",
          "why": "С обеда (*since lunch*) → have been playing.",
          "ok": true
         },
         {
          "t": "are playing",
          "why": "Сейчас Ник у бабушки, а не в парке. С since → have been playing."
         },
         {
          "t": "play",
          "why": "play — так говорят о привычке. «С обеда» → have been playing."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well, I ___ biscuits all afternoon. Sit down!",
        "opts": [
         {
          "t": "have been baking",
          "why": "Пекла всё время после обеда (all afternoon) — долгое действие → have been baking.",
          "ok": true
         },
         {
          "t": "have been bake",
          "why": "После been — глагол с -ing: have been *baking*."
         },
         {
          "t": "bake",
          "why": "bake — так говорят о привычке. «Всё время после обеда» → have been baking."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's why the kitchen smells so good! How long ___ this recipe?",
        "opts": [
         {
          "t": "have you been using",
          "why": "How long…? до сих пор → have you been using?",
          "ok": true
         },
         {
          "t": "are you using",
          "why": "How long…? о том, что длится до сих пор → have you been using?"
         },
         {
          "t": "do you use",
          "why": "How long…? до сих пор → have you been using?"
         }
        ]
       }
      ],
      "why": "Have you been playing? — следы; since lunch — как долго; have been baking all afternoon; How long have you been using…?"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Переделай, как сказано. Сокращения тоже засчитаем.",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing. *for* + сколько времени (for an hour, for two years). *since* + с какого момента (since Monday, since 2020, since I was ten).",
   "items": [
    {
     "src": "Ella started babysitting her cousins at 4 o'clock. It's 7 o'clock now, and she's still babysitting. (for)",
     "task": "С for: Ella … her cousins for three hours.",
     "answers": [
      "Ella has been babysitting her cousins for three hours.",
      "Ella's been babysitting her cousins for three hours."
     ],
     "why": "Три часа и до сих пор → has been babysitting.",
     "wrong": [
      {
       "a": [
        "Ella is babysitting her cousins for three hours."
       ],
       "why": "is babysitting — только «сейчас». С for (как долго) → has been babysitting."
      },
      {
       "a": [
        "Ella babysits her cousins for three hours."
       ],
       "why": "«Уже три часа» → has been babysitting."
      },
      {
       "a": [
        "Ella has been babysiting her cousins for three hours."
       ],
       "why": "sit → si*tt*ing, значит babysi*tt*ing."
      }
     ],
     "other": "Нужно: Ella has been babysitting her cousins for three hours.",
     "retry": {
      "src": "Max started learning Chinese in September. He's still learning it. (since)",
      "task": "С since: Max … Chinese since September.",
      "answers": [
       "Max has been learning Chinese since September.",
       "Max's been learning Chinese since September."
      ],
      "why": "С сентября и до сих пор → has been learning.",
      "wrong": [
       {
        "a": [
         "Max is learning Chinese since September."
        ],
        "why": "is learning — только «сейчас». С since → has been learning."
       },
       {
        "a": [
         "Max learns Chinese since September."
        ],
        "why": "«С сентября» → has been learning."
       },
       {
        "a": [
         "Max have been learning Chinese since September."
        ],
        "why": "Max — он (he) → has."
       }
      ],
      "other": "Нужно: Max has been learning Chinese since September."
     }
    },
    {
     "src": "Your brother has been playing that video game. (How long?)",
     "task": "Спроси, как долго: How long … that video game?",
     "answers": [
      "How long has your brother been playing that video game?"
     ],
     "why": "How long + has + your brother + been + playing?",
     "wrong": [
      {
       "a": [
        "How long is your brother playing that video game?"
       ],
       "why": "How long…? до сих пор → has your brother been playing?"
      },
      {
       "a": [
        "How long has your brother playing that video game?"
       ],
       "why": "Пропущено *been*: has your brother been playing?"
      },
      {
       "a": [
        "How long your brother has been playing that video game?"
       ],
       "why": "В вопросе has стоит перед your brother."
      }
     ],
     "other": "Нужно: How long has your brother been playing that video game?",
     "retry": {
      "src": "You have been waiting for the bus. (How long?)",
      "task": "Спроси, как долго: How long … for the bus?",
      "answers": [
       "How long have you been waiting for the bus?"
      ],
      "why": "How long + have + you + been + waiting?",
      "wrong": [
       {
        "a": [
         "How long are you waiting for the bus?"
        ],
        "why": "How long…? до сих пор → have you been waiting?"
       },
       {
        "a": [
         "How long have you waiting for the bus?"
        ],
        "why": "Пропущено *been*: have you been waiting?"
       },
       {
        "a": [
         "How long you have been waiting for the bus?"
        ],
        "why": "В вопросе have стоит перед you."
       }
      ],
      "other": "Нужно: How long have you been waiting for the bus?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing. *for* + сколько времени (for an hour, for two years). *since* + с какого момента (since Monday, since 2020, since I was ten).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I've been reading this book since two weeks.",
       "ok": false,
       "why": "two weeks — срок → *for* two weeks.",
       "brief": "Нужно for."
      },
      {
       "s": "How long have you been living in Moscow?",
       "ok": true,
       "why": "How long…? до сих пор → have you been living. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Your hands are dirty. Have you been working in the garden?",
       "ok": true,
       "why": "Видны следы → Have you been working? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "We are waiting for you for an hour!",
       "ok": false,
       "why": "Как долго до сих пор → We *have been waiting* for an hour.",
       "brief": "Нужно have been waiting."
      },
      {
       "s": "She's been talking on the phone since dinner.",
       "ok": true,
       "why": "since + момент (dinner). Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Как долго до сих пор и видны следы — have / has been + V-ing; for + срок, since + момент.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "He's been feeling ill for three days.",
        "ok": true,
        "why": "for + срок (three days). Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "They've been arguing since an hour.",
        "ok": false,
        "why": "an hour — срок → *for* an hour.",
        "brief": "Нужно for."
       },
       {
        "s": "How long are you going out with Mark?",
        "ok": false,
        "why": "How long…? до сих пор → How long *have you been going* out with Mark?",
        "brief": "Нужно have you been going."
       },
       {
        "s": "You're all wet! Have you been swimming?",
        "ok": true,
        "why": "Видны следы → Have you been swimming? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I've been helping Grandpa since breakfast.",
        "ok": true,
        "why": "since + момент (breakfast). Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Как долго до сих пор и видны следы — have / has been + V-ing; for + срок, since + момент."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing. *for* + сколько времени (for an hour, for two years). *since* + с какого момента (since Monday, since 2020, since I was ten).",
   "items": [
    {
     "s": "We have been living in this flat since three years.",
     "bad": 7,
     "fix": [
      "for"
     ],
     "why": "three years — срок → *for* three years.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "Сколько времени до сих пор → *for*."
      }
     ],
     "pick": {
      "3": "*have been living* — верно: живут до сих пор. Ошибка дальше.",
      "8": "*three years* — на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "I've been waiting for you for ten o'clock!",
      "bad": 5,
      "fix": [
       "since"
      ],
      "why": "ten o'clock — момент начала → *since* ten o'clock.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "С какого момента до сих пор → *since*."
       }
      ],
      "pick": {
       "3": "*waiting for you* — верно: wait for — «ждать кого-то». Ошибка во втором for.",
       "2": "*I've been waiting* — верно. Ошибка дальше."
      }
     }
    },
    {
     "s": "My brother is learning to drive for two months.",
     "bad": 2,
     "fix": [
      "has been"
     ],
     "why": "Как долго до сих пор (for two months) → *has been* learning.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Учится до сих пор → *has been* learning."
      },
      {
       "a": [
        "have been"
       ],
       "why": "brother — он → *has* been."
      }
     ],
     "pick": {
      "6": "*for two months* — верно: срок. Ошибка в глаголе.",
      "3": "*learning* — на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "I am working on this project since Monday.",
      "bad": 1,
      "fix": [
       "have been",
       "'ve been"
      ],
      "why": "С понедельника и до сих пор (since) → I *have been* working.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "Работаю до сих пор → *have been* working."
       },
       {
        "a": [
         "has been"
        ],
        "why": "С I → *have* been."
       }
      ],
      "pick": {
       "6": "*since Monday* — верно: момент начала. Ошибка в глаголе.",
       "2": "*working* — на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Началось в прошлом и идёт до сих пор (for / since / How long?) — *have / has been* + V-ing. Видны следы долгого действия — тоже *have / has been* + V-ing.",
   "items": [
    {
     "q": "Три предложения — о том, как долго идёт действие. В каком речь о следах, которые видно?",
     "cards": [
      {
       "t": "Your eyes are red. Have you been crying?",
       "ok": true,
       "why": "Лишнее: красные глаза — видны следы. Тут не «как долго», а «что делал»."
      },
      {
       "t": "I've been waiting for ages.",
       "why": "Подходит: как долго — уже целую вечность."
      },
      {
       "t": "She's been working here since May.",
       "why": "Подходит: как долго — с мая."
      },
      {
       "t": "How long have they been living here?",
       "why": "Подходит: спрашиваем, как долго."
      }
     ],
     "why": "for ages, since May, How long — как долго. Red eyes — видны следы.",
     "retry": {
      "q": "Три предложения — о том, как долго идёт действие. В каком речь о следах, которые видно?",
      "cards": [
       {
        "t": "Look at the mess! The kids have been playing here.",
        "ok": true,
        "why": "Лишнее: беспорядок — видны следы. Тут не «как долго», а «что делали»."
       },
       {
        "t": "We've been travelling for a week.",
        "why": "Подходит: как долго — неделю."
       },
       {
        "t": "He's been sleeping since lunch.",
        "why": "Подходит: как долго — с обеда."
       },
       {
        "t": "How long have you been learning English?",
        "why": "Подходит: спрашиваем, как долго."
       }
      ],
      "why": "for a week, since lunch, How long — как долго. Look at the mess — видны следы."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "*for* + сколько времени (for an hour, for two years). *since* + с какого момента (since Monday, since 2020, since I was ten).",
   "items": [
    {
     "ru": "Они встречаются уже год.",
     "words": [
      "They've",
      "been",
      "going",
      "out",
      "for",
      "a",
      "year."
     ],
     "extra": [
      "since"
     ],
     "answer": "They've been going out for a year.",
     "why": "a year — срок → *for*: They've been going out for a year.",
     "extraWhy": {
      "since": "a year — срок → for, не since."
     },
     "other": "Начни с They've been going out …",
     "retry": {
      "ru": "Я помогаю бабушке с покупками с прошлой весны.",
      "words": [
       "I've",
       "been",
       "helping",
       "Grandma",
       "with",
       "her",
       "shopping",
       "since",
       "last",
       "spring."
      ],
      "extra": [
       "for"
      ],
      "answer": "I've been helping Grandma with her shopping since last spring.",
      "why": "last spring — момент начала → *since*.",
      "extraWhy": {
       "for": "last spring — момент начала → since, не for."
      },
      "other": "Начни с I've been helping Grandma …"
     }
    }
   ]
  }
 ]
};
