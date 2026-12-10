/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-conditionals-0-1",
 "grade": 8,
 "group": "10+",
 "module": "Module 8 · Pastimes",
 "topic": "Conditionals (Type 0)",
 "title": "Conditionals 0 и 1: If you mix yellow and blue, you get green. If it rains, we'll stay.",
 "video": "10+/Conditionals type 0 and type 1.mp4",
 "memo": {
  "rule": "Предложения с *if* («если») бывают разные. *Тип 0* — так бывает *всегда*: факты, законы природы. *Тип 1* — что *может случиться* в будущем, если выполнится условие.",
  "table": {
   "head": [
    "",
    "Часть с if",
    "Результат"
   ],
   "rows": [
    [
     "*Тип 0*\nвсегда",
     "If + {b:Present Simple}\nIf you {b:mix} yellow and blue,\nЕсли смешать жёлтый и синий,",
     "{b:Present Simple}\nyou {b:get} green.\nполучится зелёный."
    ],
    [
     "*Тип 1*\nможет случиться",
     "If + {b:Present Simple}\nIf it {b:rains} tomorrow,\nЕсли завтра пойдёт дождь,",
     "{o:will} + глагол\nwe {o:will cancel} the match.\nмы отменим матч."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как отличить",
    "head": [
     "",
     "О чём",
     "Подсказка"
    ],
    "rows": [
     [
      "*Тип 0*",
      "факт, правило: верно *каждый раз*",
      "можно сказать «всегда»: If you heat ice, it {b:melts}."
     ],
     [
      "*Тип 1*",
      "один *конкретный* случай в будущем",
      "есть tomorrow, on Saturday, next week…: If we win *on Saturday*, we{o:'ll} celebrate."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it will rain tomorrow, we'll stay at home.",
    "good": "If it rains tomorrow, we'll stay at home.",
    "why": "После *if* — Present Simple, даже когда речь о будущем."
   },
   {
    "bad": "If you mix yellow and blue, you gets green.",
    "good": "If you mix yellow and blue, you get green.",
    "why": "С you — без -s: you *get*. С he, she, it — с -s: it *melts*."
   },
   {
    "bad": "If we win the match, we have a party tomorrow.",
    "good": "If we win the match, we'll have a party tomorrow.",
    "why": "Конкретное будущее — тип 1: результат с *will*."
   }
  ],
  "remember": "В части с *if* {r:will} не ставим никогда. {o:will} бывает только в результате — и только в типе 1.",
  "note": "'ll = will: I'll, we'll, it'll. В типе 0 вместо if можно сказать *when*: When you heat ice, it melts.",
  "examples": [
   {
    "en": "If you mix yellow and blue, you get green.",
    "ru": "Если смешать жёлтый и синий, получится зелёный. (тип 0)"
   },
   {
    "en": "If you don't sleep enough, you feel tired.",
    "ru": "Если не высыпаешься, чувствуешь усталость. (тип 0)"
   },
   {
    "en": "If it's sunny on Saturday, we'll go rock climbing.",
    "ru": "Если в субботу будет солнечно, мы пойдём заниматься скалолазанием. (тип 1)"
   },
   {
    "en": "If you join the chess club, you'll make new friends.",
    "ru": "Если запишешься в шахматный клуб, найдёшь новых друзей. (тип 1)"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Всегда или может случиться?",
   "hint": "Тип 0 — так бывает всегда (в обеих частях Present Simple). Тип 1 — конкретный случай в будущем (в результате will).",
   "items": [
    {
     "cols": [
      "Тип 0: всегда",
      "Тип 1: может случиться"
     ],
     "why": "Тип 0 — факты; тип 1 — конкретный случай в будущем.",
     "cards": [
      {
       "t": "If you mix yellow and blue, you get green.",
       "c": 0,
       "why": "Так бывает всегда — тип 0: Present Simple в обеих частях."
      },
      {
       "t": "If you don't water a plant, it dies.",
       "c": 0,
       "why": "Так бывает всегда — тип 0: Present Simple в обеих частях."
      },
      {
       "t": "If you throw a ball up, it comes down.",
       "c": 0,
       "why": "Закон природы — тип 0: Present Simple в обеих частях."
      },
      {
       "t": "If it's sunny on Saturday, we'll go rock climbing.",
       "c": 1,
       "why": "Конкретная суббота, может случиться — тип 1: will в результате."
      },
      {
       "t": "If you join the chess club, you'll make new friends.",
       "c": 1,
       "why": "Может случиться в будущем — тип 1: will в результате."
      },
      {
       "t": "If we win this match, we'll be champions.",
       "c": 1,
       "why": "Конкретный матч, может случиться — тип 1: will в результате."
      }
     ],
     "retry": {
      "cols": [
       "Тип 0: всегда",
       "Тип 1: может случиться"
      ],
      "why": "Тип 0 — факты; тип 1 — конкретный случай в будущем.",
      "cards": [
       {
        "t": "If you drop a stone into water, it sinks.",
        "c": 0,
        "why": "Так бывает всегда — тип 0: Present Simple в обеих частях."
       },
       {
        "t": "If you don't exercise, your muscles get weak.",
        "c": 0,
        "why": "Так бывает всегда — тип 0: Present Simple в обеих частях."
       },
       {
        "t": "If you leave ice in the sun, it melts.",
        "c": 0,
        "why": "Закон природы — тип 0: Present Simple в обеих частях."
       },
       {
        "t": "If Dad buys a tent, we'll go camping.",
        "c": 1,
        "why": "Может случиться в будущем — тип 1: will в результате."
       },
       {
        "t": "If you practise every day, you'll play the guitar really well.",
        "c": 1,
        "why": "Может случиться в будущем — тип 1: will в результате."
       },
       {
        "t": "If there's enough snow, we'll go snowboarding.",
        "c": 1,
        "why": "Может случиться в будущем — тип 1: will в результате."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "В части с if — Present Simple (без will). Результат: факт — Present Simple, конкретное будущее — will + глагол.",
   "items": [
    {
     "q": "If you ___ (mix) red and white paint, you get pink.",
     "answers": [
      "mix"
     ],
     "why": "Часть с if — Present Simple, с you без окончания: *mix*.",
     "wrong": [
      {
       "a": [
        "will mix"
       ],
       "why": "В части с if *will* не ставим: *mix*."
      },
      {
       "a": [
        "mixes"
       ],
       "why": "С *you* — без -es: you *mix*."
      },
      {
       "a": [
        "mixed"
       ],
       "why": "*mixed* — прошлое. А это факт, верный всегда: *mix*."
      }
     ],
     "other": "Часть с if — Present Simple.",
     "retry": {
      "q": "If you ___ (cut) an onion, your eyes water.",
      "answers": [
       "cut"
      ],
      "why": "Часть с if — Present Simple, с you без окончания: *cut*.",
      "wrong": [
       {
        "a": [
         "will cut"
        ],
        "why": "В части с if *will* не ставим: *cut*."
       },
       {
        "a": [
         "cuts"
        ],
        "why": "С *you* — без -s: you *cut*."
       }
      ],
      "other": "Часть с if — Present Simple."
     }
    },
    {
     "q": "If it rains tomorrow, we ___ (cancel) the picnic.",
     "answers": [
      "will cancel",
      "'ll cancel"
     ],
     "why": "Конкретное будущее (tomorrow) — тип 1: *will cancel*.",
     "wrong": [
      {
       "a": [
        "cancel"
       ],
       "why": "Это о конкретном завтрашнем дне — результат с will: *will cancel*."
      },
      {
       "a": [
        "cancelled",
        "canceled"
       ],
       "why": "*cancelled* — прошлое. А пикник завтра: *will cancel*."
      },
      {
       "a": [
        "will cancels"
       ],
       "why": "После will — глагол без -s: *will cancel*."
      }
     ],
     "other": "Тип 1: результат — will + глагол.",
     "retry": {
      "q": "If you train hard, you ___ (win) the race on Sunday.",
      "answers": [
       "will win",
       "'ll win"
      ],
      "why": "Конкретное будущее (on Sunday) — тип 1: *will win*.",
      "wrong": [
       {
        "a": [
         "win"
        ],
        "why": "Это о конкретной гонке в воскресенье — результат с will: *will win*."
       },
       {
        "a": [
         "won"
        ],
        "why": "*won* — прошлое. А гонка впереди: *will win*."
       },
       {
        "a": [
         "will wins"
        ],
        "why": "После will — глагол без -s: *will win*."
       }
      ],
      "other": "Тип 1: результат — will + глагол."
     }
    },
    {
     "q": "If Sam ___ (not / come) to the match, we won't have a goalkeeper.",
     "answers": [
      "doesn't come",
      "does not come"
     ],
     "why": "Часть с if — Present Simple; Sam (he) — *doesn't come*.",
     "wrong": [
      {
       "a": [
        "won't come",
        "will not come"
       ],
       "why": "В части с if *will* не ставим: *doesn't come*."
      },
      {
       "a": [
        "don't come",
        "do not come"
       ],
       "why": "Sam — это he, значит *doesn't*: doesn't come."
      },
      {
       "a": [
        "doesn't comes"
       ],
       "why": "После doesn't — глагол без -s: *doesn't come*."
      }
     ],
     "other": "Часть с if — Present Simple: doesn't + глагол.",
     "retry": {
      "q": "If the weather ___ (not / get) better, we won't go sailing.",
      "answers": [
       "doesn't get",
       "does not get"
      ],
      "why": "Часть с if — Present Simple; the weather (it) — *doesn't get*.",
      "wrong": [
       {
        "a": [
         "won't get",
         "will not get"
        ],
        "why": "В части с if *will* не ставим: *doesn't get*."
       },
       {
        "a": [
         "don't get",
         "do not get"
        ],
        "why": "the weather — это it, значит *doesn't*: doesn't get."
       },
       {
        "a": [
         "doesn't gets"
        ],
        "why": "После doesn't — глагол без -s: *doesn't get*."
       }
      ],
      "other": "Часть с if — Present Simple: doesn't + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поход в выходные",
   "hint": "В части с if (и when) will не ставим. he, she, it — с -s. Конкретное будущее в результате — will.",
   "items": [
    {
     "names": [
      "Jack",
      "Mia"
     ],
     "scene": "Джек и Мия собираются с классом в поход на выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Are we still going camping this weekend?"
      },
      {
       "who": 1,
       "t": "Yes, if the weather ___ good.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Часть с if — Present Simple: *is*."
        },
        {
         "t": "will be",
         "why": "В части с if *will* не ставим, даже о будущем: *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And if it rains?"
      },
      {
       "who": 1,
       "t": "If it rains, ___ at home and play board games.",
       "opts": [
        {
         "t": "we'll stay",
         "ok": true,
         "why": "Результат — конкретное будущее: *we'll stay*."
        },
        {
         "t": "we stayed",
         "why": "*stayed* — прошлое. А выходные впереди: *we'll stay*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. I'll take my torch, too."
      },
      {
       "who": 1,
       "t": "Good idea. When the sun ___ down in the forest, it gets dark very quickly.",
       "opts": [
        {
         "t": "goes",
         "ok": true,
         "why": "Так бывает всегда — тип 0; the sun (it) — с -es: *goes*."
        },
        {
         "t": "go",
         "why": "the sun — это it, значит с -es: *goes*."
        },
        {
         "t": "will go",
         "why": "В части с when (как и с if) *will* не ставим: *goes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And if I ___ my brother's tent, I'll bring it.",
       "opts": [
        {
         "t": "find",
         "ok": true,
         "why": "Часть с if — Present Simple: *find*."
        },
        {
         "t": "will find",
         "why": "В части с if *will* не ставим: *find*."
        },
        {
         "t": "finds",
         "why": "С *I* — без -s: I *find*."
        }
       ]
      }
     ],
     "why": "If the weather is…, we'll stay (тип 1); when the sun goes down, it gets dark (тип 0).",
     "retry": {
      "names": [
       "Leo",
       "Kate"
      ],
      "scene": "Лео и Кейт едут на соревнования по скалолазанию.",
      "lines": [
       {
        "who": 0,
        "t": "The competition starts at ten. If we ___ the nine o'clock bus, we'll be late.",
        "opts": [
         {
          "t": "miss",
          "ok": true,
          "why": "Часть с if — Present Simple: *miss*."
         },
         {
          "t": "will miss",
          "why": "В части с if *will* не ставим: *miss*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. If my mum ___ us, we'll be there in twenty minutes.",
        "opts": [
         {
          "t": "drives",
          "ok": true,
          "why": "Часть с if — Present Simple; my mum (she) — с -s: *drives*."
         },
         {
          "t": "drive",
          "why": "my mum — это she, значит с -s: *drives*."
         },
         {
          "t": "will drive",
          "why": "В части с if *will* не ставим: *drives*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! And if I win, ___ you an ice cream!",
        "opts": [
         {
          "t": "I'll buy",
          "ok": true,
          "why": "Результат — конкретное будущее: *I'll buy*."
         },
         {
          "t": "I bought",
          "why": "*bought* — прошлое. А соревнования впереди: *I'll buy*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Deal! And remember: if your hands ___ wet, they slip on the rocks.",
        "opts": [
         {
          "t": "get",
          "ok": true,
          "why": "Так бывает всегда — тип 0; hands (they) — без -s: *get*."
         },
         {
          "t": "gets",
          "why": "your hands — это they, значит без -s: *get*."
         }
        ]
       }
      ],
      "why": "If we miss…, we'll be late; if my mum drives… (тип 1); if your hands get wet, they slip (тип 0)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Так бывает всегда",
   "say": "Соедини начало и конец.",
   "hint": "Это тип 0 — факты. В обеих частях Present Simple.",
   "items": [
    {
     "pairs": [
      {
       "l": "If you mix yellow and blue,",
       "r": "you get green.",
       "why": "Жёлтый + синий = зелёный: you *get* green."
      },
      {
       "l": "If you sit in the sun too long,",
       "r": "you get sunburnt.",
       "why": "Долго на солнце — обгораешь: you *get* sunburnt."
      },
      {
       "l": "If you don't sleep enough,",
       "r": "you feel tired.",
       "why": "Не выспался — чувствуешь усталость: you *feel* tired."
      },
      {
       "l": "If the temperature falls below zero,",
       "r": "water freezes.",
       "why": "Ниже нуля вода замерзает: water *freezes*."
      },
      {
       "l": "If you heat water to 100 degrees,",
       "r": "it boils.",
       "why": "Нагрели воду до 100 градусов — она кипит: it *boils*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If you put wood in water,",
        "r": "it floats.",
        "why": "Дерево не тонет: it *floats*."
       },
       {
        "l": "If you mix red and yellow,",
        "r": "you get orange.",
        "why": "Красный + жёлтый = оранжевый: you *get* orange."
       },
       {
        "l": "If you exercise regularly,",
        "r": "you get stronger.",
        "why": "Тренируешься — становишься сильнее: you *get* stronger."
       },
       {
        "l": "If you leave milk in the sun,",
        "r": "it goes sour.",
        "why": "Молоко на солнце скисает: it *goes* sour."
       },
       {
        "l": "If you don't drink enough water,",
        "r": "you get a headache.",
        "why": "Мало пьёшь — болит голова: you *get* a headache."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение с if",
   "say": "Объедини два предложения в одно, начни с If.",
   "hint": "В части с if — Present Simple, без will. Тип 1 — в результате will, тип 0 — Present Simple.",
   "items": [
    {
     "src": "Maybe I'll get a new camera. Then I'll take lots of photos.",
     "answers": [
      "If I get a new camera, I'll take lots of photos.",
      "If I get a new camera, I will take lots of photos.",
      "I'll take lots of photos if I get a new camera.",
      "I will take lots of photos if I get a new camera."
     ],
     "why": "Тип 1: *If I get* a new camera, *I'll take* lots of photos.",
     "wrong": [
      {
       "a": [
        "If I will get a new camera, I'll take lots of photos.",
        "If I will get a new camera, I will take lots of photos."
       ],
       "why": "В части с if *will* не ставим: *If I get*."
      },
      {
       "a": [
        "If I get a new camera, I take lots of photos."
       ],
       "why": "Это о будущем — результат с will: *I'll take*."
      }
     ],
     "other": "Начни так: If I get a new camera, …",
     "retry": {
      "src": "Maybe Tom will join the football team. Then he'll train every day.",
      "answers": [
       "If Tom joins the football team, he'll train every day.",
       "If Tom joins the football team, he will train every day.",
       "Tom will train every day if he joins the football team."
      ],
      "why": "Тип 1: *If Tom joins* the team, *he'll train* every day.",
      "wrong": [
       {
        "a": [
         "If Tom will join the football team, he'll train every day.",
         "If Tom will join the football team, he will train every day."
        ],
        "why": "В части с if *will* не ставим: *If Tom joins*."
       },
       {
        "a": [
         "If Tom join the football team, he'll train every day.",
         "If Tom join the football team, he will train every day."
        ],
        "why": "Tom — это he, значит с -s: *joins*."
       }
      ],
      "other": "Начни так: If Tom joins the football team, …"
     }
    },
    {
     "src": "Water reaches 100 degrees. Then it always boils.",
     "answers": [
      "If water reaches 100 degrees, it boils.",
      "When water reaches 100 degrees, it boils.",
      "Water boils if it reaches 100 degrees.",
      "Water boils when it reaches 100 degrees."
     ],
     "why": "Тип 0 — факт: *If water reaches* 100 degrees, *it boils*.",
     "wrong": [
      {
       "a": [
        "If water reaches 100 degrees, it will boil."
       ],
       "why": "Это факт, так бывает всегда — тип 0, без will: *it boils*."
      },
      {
       "a": [
        "If water reach 100 degrees, it boils."
       ],
       "why": "water — это it, значит с -es: *reaches*."
      },
      {
       "a": [
        "If water will reach 100 degrees, it boils."
       ],
       "why": "В части с if *will* не ставим: *reaches*."
      }
     ],
     "other": "Начни так: If water reaches 100 degrees, …",
     "retry": {
      "src": "You press this button. Then the camera always switches off.",
      "answers": [
       "If you press this button, the camera switches off.",
       "When you press this button, the camera switches off.",
       "The camera switches off if you press this button.",
       "The camera switches off when you press this button."
      ],
      "why": "Тип 0 — так бывает каждый раз: *If you press* this button, *the camera switches off*.",
      "wrong": [
       {
        "a": [
         "If you press this button, the camera will switch off."
        ],
        "why": "Так бывает каждый раз — тип 0, без will: *switches off*."
       },
       {
        "a": [
         "If you press this button, the camera switch off."
        ],
        "why": "the camera — это it, значит с -es: *switches*."
       },
       {
        "a": [
         "If you will press this button, the camera switches off."
        ],
        "why": "В части с if *will* не ставим: *press*."
       }
      ],
      "other": "Начни так: If you press this button, …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Советы тренера",
   "hint": "В части с if — Present Simple без will; he, she, it — с -s. Конкретное будущее в результате — will + глагол.",
   "items": [
    {
     "task": "Тренер пишет советы, но сделал ошибки. Нажми на все глаголы с ошибкой.",
     "text": "If you will train every day, you will get stronger. If your muscles hurts, you need a rest. If you drink enough water, you feel better.",
     "ok": [
      2,
      13
     ],
     "notes": {
      "7": "*will get* — верно: результат в будущем.",
      "20": "*drink* — верно: you без -s.",
      "24": "*feel* — верно: факт, Present Simple."
     },
     "why": "Ошибки: will train → *train* (после if без will); muscles hurts → *hurt* (they — без -s).",
     "retry": {
      "task": "В плане на выходные есть ошибки. Нажми на все глаголы с ошибкой.",
      "text": "If it will snow tomorrow, we will go skiing. If Dad finishes work early, he drive us to the mountains. If you ski fast, you get cold.",
      "ok": [
       2,
       15
      ],
      "notes": {
       "6": "*will go* — верно: результат в будущем.",
       "11": "*finishes* — верно: Dad (he) — с -es.",
       "22": "*ski* — верно: you без -s."
      },
      "why": "Ошибки: will snow → *snows* (после if без will); he drive → *will drive* (результат в будущем)."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Часть с if — Present Simple. Результат: так бывает всегда — Present Simple; конкретное будущее — will + глагол.",
   "items": [
    {
     "q": "If you ___ ice in a warm room, it melts.",
     "opts": [
      {
       "t": "leave",
       "ok": true,
       "why": "Часть с if — Present Simple, с you: *leave*."
      },
      {
       "t": "will leave",
       "why": "В части с if *will* не ставим: *leave*."
      },
      {
       "t": "leaves",
       "why": "С *you* — без -s: you *leave*."
      }
     ],
     "retry": {
      "q": "If you ___ a plant in a dark room, it dies.",
      "opts": [
       {
        "t": "keep",
        "ok": true,
        "why": "Часть с if — Present Simple, с you: *keep*."
       },
       {
        "t": "will keep",
        "why": "В части с if *will* не ставим: *keep*."
       },
       {
        "t": "kept",
        "why": "*kept* — прошлое. А это факт, верный всегда: *keep*."
       }
      ]
     }
    },
    {
     "q": "If we ___ the final, we'll have a big party.",
     "opts": [
      {
       "t": "win",
       "ok": true,
       "why": "Часть с if — Present Simple: *win*."
      },
      {
       "t": "will win",
       "why": "В части с if *will* не ставим, даже о будущем: *win*."
      },
      {
       "t": "won",
       "why": "*won* — прошлое. А финал впереди: *win*."
      }
     ],
     "retry": {
      "q": "If you ___ the photography club, you'll learn a lot.",
      "opts": [
       {
        "t": "join",
        "ok": true,
        "why": "Часть с if — Present Simple: *join*."
       },
       {
        "t": "will join",
        "why": "В части с if *will* не ставим: *join*."
       },
       {
        "t": "joins",
        "why": "С *you* — без -s: you *join*."
       }
      ]
     }
    },
    {
     "q": "If it snows tonight, we ___ snowboarding tomorrow.",
     "opts": [
      {
       "t": "will go",
       "ok": true,
       "why": "Конкретное будущее (tomorrow) — тип 1: *will go*."
      },
      {
       "t": "go",
       "why": "Это о конкретном завтрашнем дне — нужен will: *will go*."
      },
      {
       "t": "went",
       "why": "*went* — прошлое. А речь о завтра: *will go*."
      }
     ],
     "retry": {
      "q": "If I finish my homework early, I ___ you at the skate park.",
      "opts": [
       {
        "t": "will meet",
        "ok": true,
        "why": "Результат — конкретное будущее: *will meet*."
       },
       {
        "t": "meet",
        "why": "Это о конкретной встрече в будущем — нужен will: *will meet*."
       },
       {
        "t": "met",
        "why": "*met* — прошлое. А встреча впереди: *will meet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "После if — без will. he, she, it — с -s; I, you, we, they — без.",
   "items": [
    {
     "s": "If you practises every day, you'll become a good chess player.",
     "bad": 2,
     "fix": [
      "practise",
      "practice"
     ],
     "why": "Часть с if — Present Simple; с *you* — без -s: if you *practise*.",
     "wrong": [
      {
       "a": [
        "will practise",
        "will practice"
       ],
       "why": "В части с if *will* не ставим: *practise*."
      }
     ],
     "pick": {
      "5": "*you'll* — верно: результат в будущем."
     },
     "retry": {
      "s": "If Mia come to the drama club, she'll love it.",
      "bad": 2,
      "fix": [
       "comes"
      ],
      "why": "Часть с if — Present Simple; Mia (she) — с -s: if Mia *comes*.",
      "wrong": [
       {
        "a": [
         "will come"
        ],
        "why": "В части с if *will* не ставим: *comes*."
       }
      ],
      "pick": {
       "7": "*she'll* — верно: результат в будущем."
      }
     }
    },
    {
     "s": "If you mix blue and yellow, you gets green.",
     "bad": 7,
     "fix": [
      "get"
     ],
     "why": "С *you* — без -s: you *get* green.",
     "wrong": [
      {
       "a": [
        "will get"
       ],
       "why": "Это факт, так бывает всегда — тип 0, без will: *get*."
      }
     ],
     "pick": {
      "2": "*mix* — верно: с you без -es."
     },
     "retry": {
      "s": "If it rain on Sunday, we'll stay at home.",
      "bad": 2,
      "fix": [
       "rains"
      ],
      "why": "Часть с if — Present Simple; it — с -s: if it *rains*.",
      "wrong": [
       {
        "a": [
         "will rain"
        ],
        "why": "В части с if *will* не ставим: *rains*."
       }
      ],
      "pick": {
       "5": "*we'll* — верно: результат в будущем."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Тип 0 — так бывает всегда (Present Simple в обеих частях). Тип 1 — конкретный случай в будущем (will в результате).",
   "items": [
    {
     "q": "Три предложения — о том, что может случиться (тип 1). Какое лишнее?",
     "cards": [
      {
       "t": "If it's windy, we'll go sailing.",
       "why": "Может случиться, will в результате — тип 1. Подходит."
      },
      {
       "t": "If you come with us, you'll love the trip.",
       "why": "Может случиться, will в результате — тип 1. Подходит."
      },
      {
       "t": "If I find my racket, I'll play tennis with you.",
       "why": "Может случиться, will в результате — тип 1. Подходит."
      },
      {
       "t": "If you mix black and white, you get grey.",
       "ok": true,
       "why": "Это факт: так бывает всегда — тип 0. Остальные — тип 1."
      }
     ],
     "why": "Три ситуации в будущем (тип 1) и один факт (тип 0).",
     "retry": {
      "q": "Три предложения — о том, что бывает всегда (тип 0). Какое лишнее?",
      "cards": [
       {
        "t": "If you throw a stone into a river, it sinks.",
        "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
       },
       {
        "t": "If you add sugar to tea, it tastes sweet.",
        "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
       },
       {
        "t": "If plants get enough light, they grow.",
        "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
       },
       {
        "t": "If the band plays well, we'll dance all night.",
        "ok": true,
        "why": "Это о конкретном концерте и с will — тип 1. Остальные — факты."
       }
      ],
      "why": "Три факта (тип 0) и одна ситуация в будущем (тип 1)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "В части с if нет will. Тип 0 — Present Simple в обеих частях; тип 1 — will в результате.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If you heat butter, it melts.",
       "ok": true,
       "why": "Верно: факт — тип 0, Present Simple в обеих частях.",
       "brief": "тип 0 — факт."
      },
      {
       "s": "If it will be sunny, we'll go cycling.",
       "ok": false,
       "why": "В части с if will не ставим: *If it is sunny*, we'll go cycling.",
       "brief": "после if без will."
      },
      {
       "s": "If you lose the map, we'll get lost.",
       "ok": true,
       "why": "Верно: тип 1 — if + Present Simple, результат с will.",
       "brief": "тип 1 — всё на месте."
      },
      {
       "s": "If water freeze, it turns into ice.",
       "ok": false,
       "why": "water — это it, значит с -s: if water *freezes*.",
       "brief": "water freezes."
      },
      {
       "s": "If my team wins, I'll buy everyone pizza.",
       "ok": true,
       "why": "Верно: my team (it) — wins; результат с will.",
       "brief": "тип 1 — всё на месте."
      }
     ],
     "why": "if + Present Simple; результат: факт — Present Simple, будущее — will + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If you mix red and blue, you get purple.",
        "ok": true,
        "why": "Верно: факт — тип 0, Present Simple в обеих частях.",
        "brief": "тип 0 — факт."
       },
       {
        "s": "If we will leave now, we'll catch the train.",
        "ok": false,
        "why": "В части с if will не ставим: *If we leave* now…",
        "brief": "после if без will."
       },
       {
        "s": "If you go to bed late, you feel tired in the morning.",
        "ok": true,
        "why": "Верно: так бывает всегда — тип 0.",
        "brief": "тип 0 — факт."
       },
       {
        "s": "If it snows, we go skiing tomorrow.",
        "ok": false,
        "why": "Конкретное будущее (tomorrow) — результат с will: *we'll go*.",
        "brief": "нужно we'll go."
       },
       {
        "s": "If you join the drama club, you'll make new friends.",
        "ok": true,
        "why": "Верно: тип 1 — if + Present Simple, результат с will.",
        "brief": "тип 1 — всё на месте."
       }
      ],
      "why": "if + Present Simple; результат: факт — Present Simple, будущее — will + глагол."
     }
    }
   ]
  }
 ]
};
