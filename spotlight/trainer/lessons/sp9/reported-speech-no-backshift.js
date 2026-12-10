/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reported-speech-no-backshift",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "Reported Speech: когда время не меняется",
 "memo": {
  "rule": "Обычно после *said* время делает шаг назад. Но иногда время {g:не меняется}: если вводим словом в настоящем (*says*), если это истина на все времена, если пересказываем if-предложение 2-го или 3-го типа или то, что после *wish*.",
  "table": {
   "title": "Время не меняем",
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "Вводим в настоящем:\n{b:says}, {b:has said}, {b:will say}",
     "\"I'm tired.\" → He {b:says} he {g:is} tired.\nОн говорит, что устал."
    ],
    [
     "Истина на все времена",
     "The teacher said water {g:boils} at 100°C.\nУчитель сказал, что вода кипит при 100°C."
    ],
    [
     "if-предложения\n2-го и 3-го типа",
     "He said if he {g:had} time, he {g:would help}.\nОн сказал, что, если бы у него было время, он бы помог."
    ],
    [
     "То, что после {b:wish}",
     "\"I wish I {g:could} swim.\" → She said she wished she {g:could} swim.\nОна сказала, что жалеет, что не умеет плавать."
    ],
    [
     "Сразу после\nсказанного",
     "\"I'm hungry.\" — What did he say? — He said he {g:is} hungry.\nОн сказал, что голоден. (можно и was)"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Tom says he was cold now.",
    "good": "Tom says he is cold now.",
    "why": "*says* — вводим в настоящем, время не меняем."
   },
   {
    "bad": "Our teacher said the Earth had gone round the Sun.",
    "good": "Our teacher said the Earth goes round the Sun.",
    "why": "Это истина на все времена — время не меняем."
   },
   {
    "bad": "He said if he had had money, he would have bought a car.",
    "good": "He said if he had money, he would buy a car.",
    "why": "Он сказал «If I had money, I would buy a car» — 2-й тип в пересказе не меняется."
   }
  ],
  "remember": "Шаг назад нужен, только если вводим словом *said* и это {r:не} истина, {r:не} if-предложение 2–3 типа и {r:не} то, что после wish.",
  "note": "Сам глагол wish в пересказе меняется: I wish → she wished. Не меняется то, что после него. Местоимения меняем по смыслу всегда: I → he / she.",
  "examples": [
   {
    "en": "Mum says she is proud of me.",
    "ru": "Мама говорит, что гордится мной."
   },
   {
    "en": "The guide said that the Nile is the longest river in Africa.",
    "ru": "Гид сказал, что Нил — самая длинная река в Африке."
   },
   {
    "en": "Jack said that if he were braver, he would try bungee jumping.",
    "ru": "Джек сказал, что, если бы он был смелее, он бы попробовал прыгнуть с тарзанки."
   },
   {
    "en": "Ella said she wished she had more free time.",
    "ru": "Элла сказала, что ей хотелось бы иметь больше свободного времени."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Меняем время или нет?",
   "hint": "*says* — время не меняем. Истина на все времена — не меняем. if-предложение 2–3 типа — не меняем.",
   "items": [
    {
     "q": "\"I love climbing,\" says Rob. → Rob says he ___ climbing.",
     "opts": [
      {
       "t": "loves",
       "ok": true,
       "why": "Вводим словом *says* (настоящее) — время не меняем: he *loves*."
      },
      {
       "t": "loved",
       "why": "*says* — настоящее, шаг назад не нужен: he *loves*."
      },
      {
       "t": "love",
       "why": "С he — *loves* (с -s)."
      }
     ],
     "retry": {
      "q": "\"I am training every day,\" says Nina. → Nina says she ___ every day.",
      "opts": [
       {
        "t": "is training",
        "ok": true,
        "why": "Вводим словом *says* (настоящее) — время не меняем: she *is training*."
       },
       {
        "t": "was training",
        "why": "*says* — настоящее, шаг назад не нужен: she *is training*."
       },
       {
        "t": "am training",
        "why": "*am* — только с I. С she — *is training*."
       }
      ]
     }
    },
    {
     "q": "Our science teacher said that water ___ at 0°C.",
     "opts": [
      {
       "t": "freezes",
       "ok": true,
       "why": "Это истина на все времена — время не меняем: water *freezes*."
      },
      {
       "t": "had frozen",
       "why": "Истина на все времена — шаг назад не нужен, тем более на два: water *freezes*."
      },
      {
       "t": "will freeze",
       "why": "Это не про будущее, а то, что верно всегда: water *freezes*."
      }
     ],
     "retry": {
      "q": "The guide said that the Sun ___ in the east.",
      "opts": [
       {
        "t": "rises",
        "ok": true,
        "why": "Это истина на все времена — время не меняем: the Sun *rises*."
       },
       {
        "t": "had risen",
        "why": "Истина на все времена — шаг назад не нужен, тем более на два: the Sun *rises*."
       },
       {
        "t": "will rise",
        "why": "Это не про будущее, а то, что верно всегда: the Sun *rises*."
       }
      ]
     }
    },
    {
     "q": "\"If I had a boat, I would sail round the world,\" said Tim. → Tim said that if he had a boat, he ___ round the world.",
     "opts": [
      {
       "t": "would sail",
       "ok": true,
       "why": "if-предложение 2-го типа не меняется: *would sail*, как и было."
      },
      {
       "t": "would have sailed",
       "why": "Так было бы в 3-м типе. Tim сказал *would sail* — в пересказе так и остаётся."
      },
      {
       "t": "will sail",
       "why": "Tim сказал *would sail* — в пересказе так и остаётся, will тут нет."
      }
     ],
     "retry": {
      "q": "\"If I knew the answer, I would tell you,\" Ella said to me. → Ella said that if she knew the answer, she ___ me.",
      "opts": [
       {
        "t": "would tell",
        "ok": true,
        "why": "if-предложение 2-го типа не меняется: *would tell*, как и было."
       },
       {
        "t": "would have told",
        "why": "Так было бы в 3-м типе. Ella сказала *would tell* — в пересказе так и остаётся."
       },
       {
        "t": "will tell",
        "why": "Ella сказала *would tell* — в пересказе так и остаётся, will тут нет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Шаг назад или нет?",
   "hint": "Посмотри на слово, которым вводим (says или said), и на то, что сказали: истина? if-предложение 2–3 типа?",
   "items": [
    {
     "q": "Нужен ли в пересказе шаг назад во времени?",
     "labels": [
      "Нужен шаг назад",
      "Время не меняем"
     ],
     "rows": [
      {
       "s": "\"I'm cold,\" says Max.",
       "ok": false,
       "why": "Вводим словом *says* (настоящее) — время не меняем: Max says he is cold.",
       "brief": "says — не меняем."
      },
      {
       "s": "\"I'm cold,\" Max said last Sunday.",
       "ok": true,
       "why": "*said*, и пересказываем спустя время — шаг назад: Max said he was cold.",
       "brief": "said — шаг назад."
      },
      {
       "s": "\"The Earth is round,\" said the teacher.",
       "ok": false,
       "why": "Это истина на все времена — не меняем: the Earth is round.",
       "brief": "Истина — не меняем."
      },
      {
       "s": "\"If I were rich, I would travel,\" said Sue.",
       "ok": false,
       "why": "if-предложение 2-го типа — не меняем: if she were rich, she would travel.",
       "brief": "2-й тип — не меняем."
      },
      {
       "s": "\"I will be late,\" said Ben last week.",
       "ok": true,
       "why": "*said* неделю назад — шаг назад: Ben said he would be late.",
       "brief": "said — шаг назад."
      },
      {
       "s": "\"I'm going to win,\" Jim always says.",
       "ok": false,
       "why": "*says* — настоящее, время не меняем: Jim says he is going to win.",
       "brief": "says — не меняем."
      }
     ],
     "why": "Шаг назад — только после said, если это не истина и не if-предложение 2–3 типа.",
     "retry": {
      "q": "Нужен ли в пересказе шаг назад во времени?",
      "labels": [
       "Нужен шаг назад",
       "Время не меняем"
      ],
      "rows": [
       {
        "s": "\"I'm bored,\" says Lily.",
        "ok": false,
        "why": "Вводим словом *says* (настоящее) — время не меняем: Lily says she is bored.",
        "brief": "says — не меняем."
       },
       {
        "s": "\"I'm bored,\" Lily said last month.",
        "ok": true,
        "why": "*said*, и пересказываем спустя время — шаг назад: Lily said she was bored.",
        "brief": "said — шаг назад."
       },
       {
        "s": "\"Cats can see in the dark,\" said Grandad.",
        "ok": false,
        "why": "Это истина на все времена — не меняем: cats can see in the dark.",
        "brief": "Истина — не меняем."
       },
       {
        "s": "\"If I had known, I would have helped,\" said Paul.",
        "ok": false,
        "why": "if-предложение 3-го типа — не меняем: if he had known, he would have helped.",
        "brief": "3-й тип — не меняем."
       },
       {
        "s": "\"I will call you,\" Mia said a month ago.",
        "ok": true,
        "why": "*said* месяц назад — шаг назад: Mia said she would call me.",
        "brief": "said — шаг назад."
       },
       {
        "s": "\"I'm reading a great book,\" Tom often says.",
        "ok": false,
        "why": "*says* — настоящее, время не меняем: Tom says he is reading a great book.",
        "brief": "says — не меняем."
       }
      ],
      "why": "Шаг назад — только после said, если это не истина и не if-предложение 2–3 типа."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "hint": "После wish и в if-предложениях 2–3 типа время не меняем. После says — тоже.",
   "items": [
    {
     "q": "\"I wish I could fly,\" said Ann. → Ann said she wished she ___ fly.",
     "answers": [
      "could"
     ],
     "why": "То, что после *wish*, не меняется: she wished she *could* fly.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "Ann сказала *could* — так и остаётся: could fly."
      },
      {
       "a": [
        "would"
       ],
       "why": "Ann сказала *could* (могла бы) — так и остаётся: could fly."
      }
     ],
     "other": "После wish — как в словах Ann.",
     "retry": {
      "q": "\"I wish I had a dog,\" said Leo. → Leo said he wished he ___ a dog.",
      "answers": [
       "had"
      ],
      "why": "То, что после *wish*, не меняется: he wished he *had* a dog.",
      "wrong": [
       {
        "a": [
         "has",
         "have"
        ],
        "why": "Leo сказал *had* — так и остаётся: had a dog."
       },
       {
        "a": [
         "had had"
        ],
        "why": "После wish шаг назад не делаем: Leo сказал *had* — так и остаётся."
       }
      ],
      "other": "После wish — как в словах Leo."
     }
    },
    {
     "q": "\"If I had trained harder, I would have won,\" said Kate. → Kate said that if she had trained harder, she ___ won.",
     "answers": [
      "would have"
     ],
     "why": "if-предложение 3-го типа не меняется: she *would have won*.",
     "wrong": [
      {
       "a": [
        "would"
       ],
       "why": "Kate сказала *would have won* — так и остаётся: would have won."
      },
      {
       "a": [
        "would had",
        "will have"
       ],
       "why": "Kate сказала *would have won* — так и остаётся: would *have*."
      }
     ],
     "other": "if-предложение 3-го типа — как в словах Kate.",
     "retry": {
      "q": "\"If we had left earlier, we would have caught the train,\" Dad said. → Dad said that if they had left earlier, they ___ caught the train.",
      "answers": [
       "would have"
      ],
      "why": "if-предложение 3-го типа не меняется: they *would have caught*.",
      "wrong": [
       {
        "a": [
         "would"
        ],
        "why": "Папа сказал *would have caught* — так и остаётся: would have caught."
       },
       {
        "a": [
         "would had",
         "will have"
        ],
        "why": "Папа сказал *would have caught* — так и остаётся: would *have*."
       }
      ],
      "other": "if-предложение 3-го типа — как в словах папы."
     }
    },
    {
     "q": "\"You spend too much time online!\" Mum always says that I ___ (spend) too much time online.",
     "answers": [
      "spend"
     ],
     "why": "Вводим словом *says* (настоящее) — время не меняем: I *spend*.",
     "wrong": [
      {
       "a": [
        "spent"
       ],
       "why": "*says* — настоящее, шаг назад не нужен: I *spend*."
      },
      {
       "a": [
        "spends"
       ],
       "why": "С I — без -s: I *spend*."
      }
     ],
     "other": "says — время как в словах мамы.",
     "retry": {
      "q": "\"The team plays better every week.\" My coach says that our team ___ (play) better every week.",
      "answers": [
       "plays"
      ],
      "why": "Вводим словом *says* (настоящее) — время не меняем: our team *plays*.",
      "wrong": [
       {
        "a": [
         "played"
        ],
        "why": "*says* — настоящее, шаг назад не нужен: our team *plays*."
       },
       {
        "a": [
         "play"
        ],
        "why": "Team — одна команда (it): *plays*, с -s."
       }
      ],
      "other": "says — время как в словах тренера."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Разговор по телефону",
   "hint": "Вводим словом *says* — время не меняем. if-предложение 2-го типа — тоже не меняем.",
   "items": [
    {
     "names": [
      "Ella",
      "Mum"
     ],
     "scene": "Мама говорит по телефону с папой. Элла рядом и всё переспрашивает.",
     "lines": [
      {
       "who": 0,
       "t": "Is that Dad? What does he say?"
      },
      {
       "who": 1,
       "t": "He says he ___ stuck in a traffic jam.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*says* — настоящее, время не меняем: he *is* stuck."
        },
        {
         "t": "was",
         "why": "Мама вводит словом *says* — шаг назад не нужен: he *is* stuck."
        },
        {
         "t": "had been",
         "why": "*says* — настоящее, шаг назад не нужен: he *is* stuck."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! When will he be home?"
      },
      {
       "who": 1,
       "t": "He says he ___ be home in an hour.",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Папа сказал «I will be home», вводим словом *says* — will не меняем."
        },
        {
         "t": "would",
         "why": "would было бы после said. После *says* — *will*, как и сказал папа."
        },
        {
         "t": "had",
         "why": "«had be» так не говорят. Папа сказал *will be*, после says так и остаётся."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did he buy the cake for the party?"
      },
      {
       "who": 1,
       "t": "No. He said that if the shop ___ open, he would buy one. But it's closed.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Папа сказал «If the shop were open, I would buy one» — 2-й тип, не меняем: *were*."
        },
        {
         "t": "had been",
         "why": "if-предложение 2-го типа в пересказе не меняется: было *were*, так и остаётся."
        },
        {
         "t": "will be",
         "why": "Это if-предложение 2-го типа («если бы»): *were* … would buy."
        }
       ]
      },
      {
       "who": 0,
       "t": "So no cake! Never mind, I'll make one."
      }
     ],
     "why": "He says he is (says — не меняем), he says he will (says — не меняем), if the shop were open, he would buy (2-й тип — не меняем).",
     "retry": {
      "names": [
       "Jake",
       "Dad"
      ],
      "scene": "Папа говорит по телефону с бабушкой. Джейк рядом и всё переспрашивает.",
      "lines": [
       {
        "who": 0,
        "t": "Is that Grandma? What does she say?"
       },
       {
        "who": 1,
        "t": "She says she ___ making pancakes for us.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*says* — настоящее, время не меняем: she *is* making."
         },
         {
          "t": "was",
          "why": "Папа вводит словом *says* — шаг назад не нужен: she *is* making."
         },
         {
          "t": "had been",
          "why": "*says* — настоящее, шаг назад не нужен: she *is* making."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! When is she coming?"
       },
       {
        "who": 1,
        "t": "She says she ___ come on Sunday.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Бабушка сказала «I will come», вводим словом *says* — will не меняем."
         },
         {
          "t": "would",
          "why": "would было бы после said. После *says* — *will*, как и сказала бабушка."
         },
         {
          "t": "had",
          "why": "«had come» здесь не подходит. Бабушка сказала *will come*, после says так и остаётся."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is she bringing her dog?"
       },
       {
        "who": 1,
        "t": "No. She said that if her dog ___ quieter, she would bring him.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Бабушка сказала «If my dog were quieter, I would bring him» — 2-й тип, не меняем: *were*."
         },
         {
          "t": "had been",
          "why": "if-предложение 2-го типа в пересказе не меняется: было *were*, так и остаётся."
         },
         {
          "t": "will be",
          "why": "Это if-предложение 2-го типа («если бы»): *were* … would bring."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! He's very noisy, that's true."
       }
      ],
      "why": "She says she is (says — не меняем), she says she will (says — не меняем), if her dog were quieter, she would bring (2-й тип — не меняем)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняем или нет?",
   "hint": "said + обычные слова — шаг назад. says, истина, if-предложение 2–3 типа — не меняем.",
   "items": [
    {
     "cols": [
      "Шаг назад",
      "Время не меняем"
     ],
     "cards": [
      {
       "t": "He said: \"I'm hungry.\" (неделю назад)",
       "c": 0,
       "why": "*said*, пересказ спустя неделю — шаг назад: he was hungry."
      },
      {
       "t": "She says: \"I'm hungry.\"",
       "c": 1,
       "why": "*says* — настоящее: she is hungry."
      },
      {
       "t": "The teacher said: \"Ice melts in the sun.\"",
       "c": 1,
       "why": "Истина на все времена: ice melts in the sun."
      },
      {
       "t": "Tom said: \"I will help you tomorrow.\" (месяц назад)",
       "c": 0,
       "why": "*said* месяц назад — шаг назад: he would help me the next day."
      },
      {
       "t": "Ann said: \"If I were you, I would wait.\"",
       "c": 1,
       "why": "if-предложение 2-го типа: if she were me, she would wait."
      },
      {
       "t": "Dad said: \"I have lost my keys.\" (в понедельник)",
       "c": 0,
       "why": "*said* в понедельник — шаг назад: he had lost his keys."
      }
     ],
     "why": "said — шаг назад. says, истина, if-предложение 2–3 типа — время не меняем.",
     "retry": {
      "cols": [
       "Шаг назад",
       "Время не меняем"
      ],
      "cards": [
       {
        "t": "Kim said: \"I'm busy.\" (в прошлом месяце)",
        "c": 0,
        "why": "*said* в прошлом месяце — шаг назад: she was busy."
       },
       {
        "t": "Kim says: \"I'm busy.\"",
        "c": 1,
        "why": "*says* — настоящее: she is busy."
       },
       {
        "t": "Our guide said: \"The Moon goes round the Earth.\"",
        "c": 1,
        "why": "Истина на все времена: the Moon goes round the Earth."
       },
       {
        "t": "Max said: \"I will win the race.\" (в прошлом году)",
        "c": 0,
        "why": "*said* в прошлом году — шаг назад: he would win the race."
       },
       {
        "t": "Liz said: \"If I had wings, I would fly.\"",
        "c": 1,
        "why": "if-предложение 2-го типа: if she had wings, she would fly."
       },
       {
        "t": "Sam said: \"I have broken my arm.\" (неделю назад)",
        "c": 0,
        "why": "*said* неделю назад — шаг назад: he had broken his arm."
       }
      ],
      "why": "said — шаг назад. says, истина, if-предложение 2–3 типа — время не меняем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "Вводим словом *says* — время не меняем, а местоимения меняем. Истина — время не меняем и после said.",
   "items": [
    {
     "src": "\"I am learning to surf,\" says Holly.",
     "task": "Перескажи: Holly says…",
     "answers": [
      "Holly says she is learning to surf.",
      "Holly says that she is learning to surf.",
      "Holly says she's learning to surf.",
      "Holly says that she's learning to surf."
     ],
     "why": "*says* — время не меняем: she *is learning*. I → *she*.",
     "wrong": [
      {
       "a": [
        "Holly says she was learning to surf.",
        "Holly says that she was learning to surf."
       ],
       "why": "*says* — настоящее, шаг назад не нужен: she *is* learning."
      },
      {
       "a": [
        "Holly says I am learning to surf.",
        "Holly says that I am learning to surf."
       ],
       "why": "Учится сама Холли: I → *she*."
      }
     ],
     "other": "Holly says (that) she + то же время.",
     "retry": {
      "src": "\"I want to climb Everest,\" says Mark.",
      "task": "Перескажи: Mark says…",
      "answers": [
       "Mark says he wants to climb Everest.",
       "Mark says that he wants to climb Everest."
      ],
      "why": "*says* — время не меняем: he *wants*. I → *he*.",
      "wrong": [
       {
        "a": [
         "Mark says he wanted to climb Everest.",
         "Mark says that he wanted to climb Everest."
        ],
        "why": "*says* — настоящее, шаг назад не нужен: he *wants*."
       },
       {
        "a": [
         "Mark says he want to climb Everest.",
         "Mark says that he want to climb Everest."
        ],
        "why": "С he — *wants*, с -s."
       },
       {
        "a": [
         "Mark says I want to climb Everest.",
         "Mark says that I want to climb Everest."
        ],
        "why": "Хочет сам Марк: I → *he*."
       }
      ],
      "other": "Mark says (that) he + то же время."
     }
    },
    {
     "src": "\"Light travels faster than sound,\" said our physics teacher.",
     "task": "Перескажи: Our physics teacher said…",
     "answers": [
      "Our physics teacher said light travels faster than sound.",
      "Our physics teacher said that light travels faster than sound."
     ],
     "why": "Это истина на все времена — время не меняем: light *travels*.",
     "wrong": [
      {
       "a": [
        "Our physics teacher said light travelled faster than sound.",
        "Our physics teacher said that light travelled faster than sound.",
        "Our physics teacher said light had travelled faster than sound.",
        "Our physics teacher said that light had travelled faster than sound."
       ],
       "why": "Это истина на все времена — шаг назад не делаем: light *travels*."
      }
     ],
     "other": "Our physics teacher said (that) + истина без изменений.",
     "retry": {
      "src": "\"The Moon goes round the Earth,\" said the astronomer.",
      "task": "Перескажи: The astronomer said…",
      "answers": [
       "The astronomer said the Moon goes round the Earth.",
       "The astronomer said that the Moon goes round the Earth."
      ],
      "why": "Это истина на все времена — время не меняем: the Moon *goes*.",
      "wrong": [
       {
        "a": [
         "The astronomer said the Moon went round the Earth.",
         "The astronomer said that the Moon went round the Earth.",
         "The astronomer said the Moon had gone round the Earth.",
         "The astronomer said that the Moon had gone round the Earth."
        ],
        "why": "Это истина на все времена — шаг назад не делаем: the Moon *goes*."
       }
      ],
      "other": "The astronomer said (that) + истина без изменений."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Время не меняем после says, в истинах, в if-предложениях 2–3 типа, после wish. В остальных случаях после said — шаг назад.",
   "items": [
    {
     "q": "В каком пересказе время должно было сделать шаг назад?",
     "cards": [
      {
       "t": "A year ago Lee said he is twelve.",
       "ok": true,
       "why": "Год назад, *said*, и это не истина — нужен шаг назад: Lee said he *was* twelve."
      },
      {
       "t": "Jo says she is tired.",
       "why": "*says* — время не меняем. Верно."
      },
      {
       "t": "The teacher said water boils at 100°C.",
       "why": "Истина на все времена — не меняем. Верно."
      },
      {
       "t": "Sam said if he were taller, he would play basketball.",
       "why": "if-предложение 2-го типа — не меняем. Верно."
      },
      {
       "t": "Ann said she wished she could sing.",
       "why": "После wish — не меняем. Верно."
      }
     ],
     "why": "Лишнее — про Lee: год назад ему было двенадцать, это не истина на все времена: he was twelve.",
     "retry": {
      "q": "В каком пересказе время должно было сделать шаг назад?",
      "cards": [
       {
        "t": "Last month Ben said he is ill.",
        "ok": true,
        "why": "Месяц назад, *said*, и это не истина — нужен шаг назад: Ben said he *was* ill."
       },
       {
        "t": "Dad says he is busy.",
        "why": "*says* — время не меняем. Верно."
       },
       {
        "t": "Our guide said Paris is the capital of France.",
        "why": "Истина — не меняем. Верно."
       },
       {
        "t": "Kate said if she had trained more, she would have won.",
        "why": "if-предложение 3-го типа — не меняем. Верно."
       },
       {
        "t": "Tom said he wished he had a bike.",
        "why": "После wish — не меняем. Верно."
       }
      ],
      "why": "Лишнее — про Ben: said месяц назад, это обычные слова — is → was."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "*says* — время не меняем. После *wish* — тоже не меняем.",
   "items": [
    {
     "s": "Sally says she was at home now.",
     "bad": 3,
     "fix": [
      "is"
     ],
     "why": "Вводим словом *says*, и речь о «сейчас» (now): she *is* at home.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "*says* — время не меняем, и с she — *is*: she is at home."
      }
     ],
     "pick": {
      "6": "*now* — верно: Салли говорит о том, что сейчас. Ошибка в глаголе.",
      "1": "*says* — верно. Ошибка в глаголе, который сделал лишний шаг назад."
     },
     "retry": {
      "s": "Dad says he was very busy at the moment.",
      "bad": 3,
      "fix": [
       "is"
      ],
      "why": "Вводим словом *says*, и речь о «сейчас» (at the moment): he *is* busy.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "*says* — время не меняем, и с he — *is*: he is busy."
       }
      ],
      "pick": {
       "1": "*says* — верно. Ошибка в глаголе, который сделал лишний шаг назад."
      }
     }
    },
    {
     "s": "Kim said she wished she can swim.",
     "bad": 5,
     "fix": [
      "could"
     ],
     "why": "Kim сказала «I wish I could swim» — после wish так и остаётся: she wished she *could* swim.",
     "wrong": [
      {
       "a": [
        "would"
       ],
       "why": "После wish здесь было *could* — «могла бы»: could swim."
      }
     ],
     "pick": {
      "3": "*wished* — верно: сам wish после said меняется. Ошибка дальше."
     },
     "retry": {
      "s": "Leo said he wished he has a brother.",
      "bad": 5,
      "fix": [
       "had"
      ],
      "why": "Leo сказал «I wish I had a brother» — после wish так и остаётся: he wished he *had* a brother.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "После wish здесь было *had*: had a brother."
       }
      ],
      "pick": {
       "3": "*wished* — верно: сам wish после said меняется. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где время не меняется?",
   "hint": "says, has said, will say — настоящее и будущее: после них время не меняем. said — прошедшее: после него шаг назад.",
   "items": [
    {
     "task": "Нажми на каждое слово say / says / said, после которого время в пересказе НЕ меняется.",
     "text": "Our coach says we are ready for the final. Yesterday he said we were too slow. Today he has said that we look strong. Tomorrow he will say that we can win! Last week he said he was proud of us.",
     "ok": [
      2,
      19,
      27
     ],
     "notes": {
      "2": "*says* — настоящее: we are ready, время не меняем.",
      "19": "*has said* — тоже настоящее (Present Perfect): we look strong.",
      "27": "*will say* — будущее: we can win, время не меняем.",
      "11": "*said* (вчера) — прошедшее: шаг назад, we were too slow.",
      "35": "*said* (на прошлой неделе) — прошедшее: шаг назад, he was proud."
     },
     "why": "Не меняем после says, has said, will say. После said (yesterday, last week) — шаг назад.",
     "retry": {
      "task": "Нажми на каждое слово say / says / said, после которого время в пересказе НЕ меняется.",
      "text": "My sister says she loves her new school. Last month she said she was scared. Now she has said that the teachers are kind. Soon she will say she has lots of friends. Yesterday she said she was tired.",
      "ok": [
       2,
       18,
       27
      ],
      "notes": {
       "2": "*says* — настоящее: she loves, время не меняем.",
       "18": "*has said* — тоже настоящее (Present Perfect): the teachers are kind.",
       "27": "*will say* — будущее: she has lots of friends, время не меняем.",
       "11": "*said* (в прошлом месяце) — прошедшее: шаг назад, she was scared.",
       "35": "*said* (вчера) — прошедшее: шаг назад, she was tired."
      },
      "why": "Не меняем после says, has said, will say. После said (last month, yesterday) — шаг назад."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "hint": "says — время не меняем. Истина — не меняем и после said. Одно слово лишнее.",
   "items": [
    {
     "ru": "Она говорит, что любит горы.",
     "words": [
      "she",
      "says",
      "that",
      "she",
      "loves",
      "the",
      "mountains"
     ],
     "extra": [
      "loved"
     ],
     "answer": "She says that she loves the mountains.",
     "why": "Вводим словом *says* — время не меняем: she *loves*.",
     "extraWhy": {
      "loved": "*says* — настоящее, шаг назад не нужен: loves."
     },
     "wrong": [
      {
       "a": "She says that loves she the mountains.",
       "why": "После that — как в обычном предложении: she loves."
      }
     ],
     "other": "Начни с She says that she.",
     "retry": {
      "ru": "Он говорит, что учится нырять.",
      "words": [
       "he",
       "says",
       "that",
       "he",
       "is",
       "learning",
       "to",
       "dive"
      ],
      "extra": [
       "was"
      ],
      "answer": "He says that he is learning to dive.",
      "why": "Вводим словом *says* — время не меняем: he *is learning*.",
      "extraWhy": {
       "was": "*says* — настоящее, шаг назад не нужен: is learning."
      },
      "wrong": [
       {
        "a": "He says that is he learning to dive.",
        "why": "После that — как в обычном предложении: he is learning."
       }
      ],
      "other": "Начни с He says that he."
     }
    },
    {
     "ru": "Учитель сказал, что вода кипит при 100 градусах.",
     "words": [
      "the",
      "teacher",
      "said",
      "that",
      "water",
      "boils",
      "at",
      "100",
      "degrees"
     ],
     "extra": [
      "boiled"
     ],
     "answer": "The teacher said that water boils at 100 degrees.",
     "why": "Истина на все времена — время не меняем: water *boils*.",
     "extraWhy": {
      "boiled": "Это истина на все времена — шаг назад не делаем: boils."
     },
     "wrong": [
      {
       "a": "The teacher said that boils water at 100 degrees.",
       "why": "После that — сначала что (water), потом глагол: water boils."
      }
     ],
     "other": "Начни с The teacher said that water.",
     "retry": {
      "ru": "Гид сказал, что Волга впадает в Каспийское море.",
      "words": [
       "the",
       "guide",
       "said",
       "that",
       "the",
       "Volga",
       "flows",
       "into",
       "the",
       "Caspian",
       "Sea"
      ],
      "extra": [
       "flowed"
      ],
      "answer": "The guide said that the Volga flows into the Caspian Sea.",
      "why": "Истина на все времена — время не меняем: the Volga *flows*.",
      "extraWhy": {
       "flowed": "Это истина на все времена — шаг назад не делаем: flows."
      },
      "wrong": [
       {
        "a": "The guide said that flows the Volga into the Caspian Sea.",
        "why": "После that — сначала что (the Volga), потом глагол: the Volga flows."
       }
      ],
      "other": "Начни с The guide said that the Volga."
     }
    }
   ]
  }
 ]
};
