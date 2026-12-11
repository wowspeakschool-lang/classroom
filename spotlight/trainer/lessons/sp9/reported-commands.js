/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reported-commands",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "Reported commands and requests: told me to…, asked me not to…, suggested going",
 "memo": {
  "rule": "Приказ, просьбу и совет пересказываем так: {b:told / asked / advised} + *кому* + {g:to + глагол}. «Давай…» — {b:suggested} + {o:-ing}.",
  "table": {
   "head": [
    "",
    "Сказали",
    "Пересказали"
   ],
   "rows": [
    [
     "*приказ*",
     "\"Sit down!\"",
     "She {b:told} *me* {g:to sit} down.\nОна велела мне сесть."
    ],
    [
     "*запрет*",
     "\"Don't touch it!\"",
     "He {b:ordered} *us* {r:not to} touch it.\nОн приказал нам это не трогать."
    ],
    [
     "*просьба*",
     "\"Please help me.\"",
     "She {b:asked} *me* {g:to help} her.\nОна попросила меня помочь ей."
    ],
    [
     "*мольба*",
     "\"Please, please stay!\"",
     "He {b:begged} *them* {g:to stay}.\nОн умолял их остаться."
    ],
    [
     "*совет*",
     "\"You should rest.\"",
     "He {b:advised} *me* {g:to rest}.\nОн посоветовал мне отдохнуть."
    ],
    [
     "*«давай…»*",
     "\"Let's go!\"",
     "She {b:suggested} {o:going}.\n= She suggested that we (should) go.\nОна предложила пойти."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He told me don't touch it.",
    "good": "He told me not to touch it.",
    "why": "Запрет — *not to* + глагол."
   },
   {
    "bad": "She suggested to go home.",
    "good": "She suggested going home.",
    "why": "После *suggest* — *-ing* (или that we should …)."
   },
   {
    "bad": "The guide said us to wait.",
    "good": "The guide told us to wait.",
    "why": "*say* не ставят с «кому» и to. Нужно *told us to*."
   }
  ],
  "remember": "{b:told / ordered / asked / begged / advised} + *кому* + {g:to} … (запрет — {r:not to}). А «давай…» — {b:suggested} {o:going}.",
  "note": "После suggest не ставят «кому + to»: She suggested {o:going} или She suggested {g:that} we {g:(should)} go.",
  "examples": [
   {
    "en": "The instructor told us to build a shelter.",
    "ru": "Инструктор велел нам построить укрытие."
   },
   {
    "en": "The guide advised us not to swim in the river.",
    "ru": "Гид посоветовал нам не плавать в реке."
   },
   {
    "en": "Jake begged his parents to let him go rafting.",
    "ru": "Джейк умолял родителей отпустить его на сплав."
   },
   {
    "en": "Ella suggested camping near the lake.",
    "ru": "Элла предложила разбить лагерь у озера."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Запрет: *told / asked sb not to* + глагол. «Давай…» → *suggested* + -ing.",
   "items": [
    {
     "q": "\"Don't go near the edge!\" the guide told us. → The guide told us ___ near the edge.",
     "opts": [
      {
       "t": "not to go",
       "ok": true,
       "why": "Запрет в пересказе — *not to* + глагол."
      },
      {
       "t": "don't go",
       "why": "*don't* в пересказе не остаётся. Запрет — *not to go*."
      },
      {
       "t": "not go",
       "why": "Не хватает *to*: told us *not to go*."
      }
     ],
     "retry": {
      "q": "\"Don't forget your torch,\" Mum told me. → Mum told me ___ my torch.",
      "opts": [
       {
        "t": "not to forget",
        "ok": true,
        "why": "Просьба «не делай» в пересказе — *not to* + глагол."
       },
       {
        "t": "don't forget",
        "why": "*don't* в пересказе не остаётся. Нужно *not to forget*."
       },
       {
        "t": "not forget",
        "why": "Не хватает *to*: told me *not to forget*."
       }
      ]
     }
    },
    {
     "q": "\"Let's camp near the river,\" said Ella. → Ella suggested ___ near the river.",
     "opts": [
      {
       "t": "camping",
       "ok": true,
       "why": "После *suggest* — *-ing*: suggested camping."
      },
      {
       "t": "to camp",
       "why": "После *suggest* не ставят *to*. Нужно *camping*."
      },
      {
       "t": "camp",
       "why": "После *suggest* нужна форма *-ing*: camping."
      }
     ],
     "retry": {
      "q": "\"Let's take a break,\" said Ted. → Ted suggested ___ a break.",
      "opts": [
       {
        "t": "taking",
        "ok": true,
        "why": "После *suggest* — *-ing*: suggested taking."
       },
       {
        "t": "to take",
        "why": "После *suggest* не ставят *to*. Нужно *taking*."
       },
       {
        "t": "take",
        "why": "После *suggest* нужна форма *-ing*: taking."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто что сказал?",
   "hint": "Приказ → ordered / told; мольба → begged; совет → advised; «Давай…» → suggested + -ing; просьба → asked.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Stop the car!\"",
       "r": "The police officer ordered him to stop the car.",
       "why": "Приказ → *ordered* + кому + *to*."
      },
      {
       "l": "\"Please, please don't leave me here!\"",
       "r": "She begged them not to leave her there.",
       "why": "Отчаянная просьба → *begged* + кому + *not to*."
      },
      {
       "l": "\"You should wear a helmet.\"",
       "r": "He advised me to wear a helmet.",
       "why": "Совет → *advised* + кому + *to*."
      },
      {
       "l": "\"Let's go rafting.\"",
       "r": "She suggested going rafting.",
       "why": "«Давай…» → *suggested* + *-ing*."
      },
      {
       "l": "\"Could you help me, please?\"",
       "r": "He asked me to help him.",
       "why": "Вежливая просьба → *asked* + кому + *to*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Put your hands up!\"",
        "r": "The guard ordered them to put their hands up.",
        "why": "Приказ → *ordered* + кому + *to*."
       },
       {
        "l": "\"Please, please give me one more chance!\"",
        "r": "He begged the coach to give him one more chance.",
        "why": "Отчаянная просьба → *begged* + кому + *to*."
       },
       {
        "l": "\"You shouldn't swim alone.\"",
        "r": "She advised us not to swim alone.",
        "why": "Совет → *advised* + кому + *not to*."
       },
       {
        "l": "\"Why don't we climb the hill?\"",
        "r": "He suggested climbing the hill.",
        "why": "«Почему бы не…» → *suggested* + *-ing*."
       },
       {
        "l": "\"Can you open the door, please?\"",
        "r": "She asked me to open the door.",
        "why": "Вежливая просьба → *asked* + кому + *to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "asked / advised + кому + *to* + глагол; запрет — *not to* + глагол.",
   "items": [
    {
     "q": "\"Please wait for me,\" Sam said to us. → Sam asked us ___ (wait) for him.",
     "answers": [
      "to wait"
     ],
     "why": "Просьба: *asked us to wait*.",
     "wrong": [
      {
       "a": [
        "wait"
       ],
       "why": "Не хватает *to*: asked us *to wait*."
      },
      {
       "a": [
        "waiting"
       ],
       "why": "После *asked us* — *to + глагол*: to wait."
      }
     ],
     "other": "Впиши to + глагол.",
     "retry": {
      "q": "\"Please close the window,\" Grandma said to me. → Grandma asked me ___ (close) the window.",
      "answers": [
       "to close"
      ],
      "why": "Просьба: *asked me to close*.",
      "wrong": [
       {
        "a": [
         "close"
        ],
        "why": "Не хватает *to*: asked me *to close*."
       },
       {
        "a": [
         "closing"
        ],
        "why": "После *asked me* — *to + глагол*: to close."
       }
      ],
      "other": "Впиши to + глагол."
     }
    },
    {
     "q": "\"You shouldn't eat wild berries,\" the instructor said. → The instructor advised us ___ (eat) wild berries.",
     "answers": [
      "not to eat"
     ],
     "why": "Совет «не делай» → *advised us not to eat*.",
     "wrong": [
      {
       "a": [
        "don't eat"
       ],
       "why": "*don't* в пересказе не остаётся: *not to eat*."
      },
      {
       "a": [
        "not eat"
       ],
       "why": "Не хватает *to*: *not to eat*."
      },
      {
       "a": [
        "to eat"
       ],
       "why": "Смысл наоборот: инструктор советовал *не* есть ягоды — *not to eat*."
      }
     ],
     "other": "Совет «не делать» — not to + глагол.",
     "retry": {
      "q": "\"You shouldn't walk in the forest at night,\" the ranger told us. → The ranger advised us ___ (walk) in the forest at night.",
      "answers": [
       "not to walk"
      ],
      "why": "Совет «не делай» → *advised us not to walk*.",
      "wrong": [
       {
        "a": [
         "don't walk"
        ],
        "why": "*don't* в пересказе не остаётся: *not to walk*."
       },
       {
        "a": [
         "not walk"
        ],
        "why": "Не хватает *to*: *not to walk*."
       },
       {
        "a": [
         "to walk"
        ],
        "why": "Смысл наоборот: лесничий советовал *не* гулять — *not to walk*."
       }
      ],
      "other": "Совет «не делать» — not to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Курс выживания",
   "hint": "told / asked / begged + кому + to; запрет — not to; suggested + -ing.",
   "items": [
    {
     "names": [
      "Nina",
      "Alex"
     ],
     "scene": "Алекс вернулся с курса выживания в лесу и рассказывает Нине, что там было.",
     "lines": [
      {
       "who": 0,
       "t": "How was the survival course?"
      },
      {
       "who": 1,
       "t": "Tough! On the first day the instructor ___ build a shelter.",
       "opts": [
        {
         "t": "told us to",
         "ok": true,
         "why": "Приказ: *told us to build*."
        },
        {
         "t": "said us to",
         "why": "*say* не ставят с «кому» и to. Нужно *told us to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did anyone get hurt?"
      },
      {
       "who": 1,
       "t": "No. He ___ climb the rocks without him.",
       "opts": [
        {
         "t": "told us not to",
         "ok": true,
         "why": "Запрет: *told us not to climb*."
        },
        {
         "t": "told us don't",
         "why": "*don't* в пересказе не остаётся. Запрет — *told us not to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "On the last night Jake ___ the instructor to let us stay one more day!",
       "opts": [
        {
         "t": "begged",
         "ok": true,
         "why": "Отчаянная просьба: *begged* + кому + *to*."
        },
        {
         "t": "suggested",
         "why": "После *suggest* не ставят «кому + to». Здесь *begged the instructor to let*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what did the instructor say?"
      },
      {
       "who": 1,
       "t": "He laughed and suggested ___ again next year.",
       "opts": [
        {
         "t": "coming",
         "ok": true,
         "why": "После *suggest* — *-ing*: suggested coming."
        },
        {
         "t": "us to come",
         "why": "После *suggest* не ставят «кому + to». Нужно *suggested coming*."
        }
       ]
      }
     ],
     "why": "told / begged + кому + (not) to; suggested + -ing.",
     "retry": {
      "names": [
       "Ruby",
       "Dan"
      ],
      "scene": "Дэн рассказывает Руби об уроке первой помощи в школе.",
      "lines": [
       {
        "who": 0,
        "t": "What did you do in the first-aid lesson?"
       },
       {
        "who": 1,
        "t": "The nurse ___ lie down on the floor.",
        "opts": [
         {
          "t": "told me to",
          "ok": true,
          "why": "Приказ: *told me to lie*."
         },
         {
          "t": "said me to",
          "why": "*say* не ставят с «кому» и to. Нужно *told me to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then she ___ move my arm, because it was \"broken\".",
        "opts": [
         {
          "t": "told me not to",
          "ok": true,
          "why": "Запрет: *told me not to move*."
         },
         {
          "t": "told me don't",
          "why": "*don't* в пересказе не остаётся. Запрет — *told me not to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you try it yourselves?"
       },
       {
        "who": 1,
        "t": "Yes, she ___ us to practise on each other.",
        "opts": [
         {
          "t": "asked",
          "ok": true,
          "why": "Просьба: *asked us to practise*."
         },
         {
          "t": "suggested",
          "why": "После *suggest* не ставят «кому + to». Здесь *asked us to practise*."
         }
        ]
       },
       {
        "who": 1,
        "t": "At the end she suggested ___ a first-aid kit on every trip.",
        "opts": [
         {
          "t": "taking",
          "ok": true,
          "why": "После *suggest* — *-ing*: suggested taking."
         },
         {
          "t": "us to take",
          "why": "После *suggest* не ставят «кому + to». Нужно *suggested taking*."
         }
        ]
       }
      ],
      "why": "told / asked + кому + (not) to; suggested + -ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "Приказ → *told* + кому + *to* + глагол. «Let's …» → *suggested that we (should)* + глагол.",
   "items": [
    {
     "src": "\"Turn off your phones!\" the teacher said to the students.",
     "task": "Перескажи с told: The teacher told the students …",
     "answers": [
      "The teacher told the students to turn off their phones.",
      "The teacher told the students to turn their phones off."
     ],
     "why": "Приказ: *told the students to turn off*; *your* → *their*.",
     "wrong": [
      {
       "a": [
        "The teacher told the students turn off their phones.",
        "The teacher told the students turn their phones off."
       ],
       "why": "Не хватает *to*: told the students *to turn* off."
      },
      {
       "a": [
        "The teacher told the students to turn off your phones.",
        "The teacher told the students to turn your phones off."
       ],
       "why": "Учитель говорил ученикам: *your* → *their*."
      }
     ],
     "other": "Начни: The teacher told the students to …",
     "retry": {
      "src": "\"Put on your life jackets!\" the instructor said to the kids.",
      "task": "Перескажи с told: The instructor told the kids …",
      "answers": [
       "The instructor told the kids to put on their life jackets.",
       "The instructor told the kids to put their life jackets on."
      ],
      "why": "Приказ: *told the kids to put on*; *your* → *their*.",
      "wrong": [
       {
        "a": [
         "The instructor told the kids put on their life jackets.",
         "The instructor told the kids put their life jackets on."
        ],
        "why": "Не хватает *to*: told the kids *to put* on."
       },
       {
        "a": [
         "The instructor told the kids to put on your life jackets.",
         "The instructor told the kids to put your life jackets on."
        ],
        "why": "Инструктор говорил детям: *your* → *their*."
       }
      ],
      "other": "Начни: The instructor told the kids to …"
     }
    },
    {
     "src": "\"Let's go back to the camp,\" said Mike.",
     "task": "Перескажи с suggest + that: Mike suggested that …",
     "answers": [
      "Mike suggested that we should go back to the camp.",
      "Mike suggested that we go back to the camp.",
      "Mike suggested that they should go back to the camp.",
      "Mike suggested that they go back to the camp."
     ],
     "why": "«Let's …» → *suggested that we (should) go*.",
     "wrong": [
      {
       "a": [
        "Mike suggested that we to go back to the camp.",
        "Mike suggested that they to go back to the camp."
       ],
       "why": "После *that we* — *(should) go*, без *to*."
      },
      {
       "a": [
        "Mike suggested that we going back to the camp.",
        "Mike suggested that they going back to the camp."
       ],
       "why": "После *that we* нужен глагол: *(should) go*. -ing ставят без that: suggested going."
      }
     ],
     "other": "Начни: Mike suggested that we should …",
     "retry": {
      "src": "\"Let's ask the ranger for help,\" said Lucy.",
      "task": "Перескажи с suggest + that: Lucy suggested that …",
      "answers": [
       "Lucy suggested that we should ask the ranger for help.",
       "Lucy suggested that we ask the ranger for help.",
       "Lucy suggested that they should ask the ranger for help.",
       "Lucy suggested that they ask the ranger for help."
      ],
      "why": "«Let's …» → *suggested that we (should) ask*.",
      "wrong": [
       {
        "a": [
         "Lucy suggested that we to ask the ranger for help.",
         "Lucy suggested that they to ask the ranger for help."
        ],
        "why": "После *that we* — *(should) ask*, без *to*."
       },
       {
        "a": [
         "Lucy suggested that we asking the ranger for help.",
         "Lucy suggested that they asking the ranger for help."
        ],
        "why": "После *that we* нужен глагол: *(should) ask*. -ing ставят без that: suggested asking."
       }
      ],
      "other": "Начни: Lucy suggested that we should …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Приказ, просьба или совет?",
   "hint": "Приказ — повелительно, без please. Просьба — с please / Could you…? Совет — You should… / If I were you…",
   "items": [
    {
     "cols": [
      "приказ → told / ordered",
      "просьба → asked / begged",
      "совет → advised"
     ],
     "cards": [
      {
       "t": "\"Sit down at once!\"",
       "c": 0,
       "why": "Резкая команда — приказ: *told / ordered* sb to sit down."
      },
      {
       "t": "\"Please lend me your map.\"",
       "c": 1,
       "why": "С please — просьба: *asked* sb to lend."
      },
      {
       "t": "\"You should take a rest.\"",
       "c": 2,
       "why": "*You should …* — совет: *advised* sb to take a rest."
      },
      {
       "t": "\"Stand still!\"",
       "c": 0,
       "why": "Команда — приказ: *told / ordered* sb to stand still."
      },
      {
       "t": "\"Please, please help me!\"",
       "c": 1,
       "why": "Отчаянная просьба: *begged* sb to help."
      },
      {
       "t": "\"If I were you, I'd call home.\"",
       "c": 2,
       "why": "*If I were you …* — совет: *advised* sb to call home."
      }
     ],
     "why": "Приказ → told / ordered; просьба → asked / begged; совет → advised.",
     "retry": {
      "cols": [
       "приказ → told / ordered",
       "просьба → asked / begged",
       "совет → advised"
      ],
      "cards": [
       {
        "t": "\"Be quiet!\"",
        "c": 0,
        "why": "Команда — приказ: *told / ordered* sb to be quiet."
       },
       {
        "t": "\"Could you pass me the water, please?\"",
        "c": 1,
        "why": "Вежливая просьба: *asked* sb to pass the water."
       },
       {
        "t": "\"You'd better see a doctor.\"",
        "c": 2,
        "why": "*You'd better …* — совет: *advised* sb to see a doctor."
       },
       {
        "t": "\"Get out of the boat!\"",
        "c": 0,
        "why": "Команда — приказ: *told / ordered* sb to get out."
       },
       {
        "t": "\"Please don't tell Mum!\"",
        "c": 1,
        "why": "Просьба: *asked / begged* sb not to tell."
       },
       {
        "t": "\"You should drink more water.\"",
        "c": 2,
        "why": "*You should …* — совет: *advised* sb to drink more water."
       }
      ],
      "why": "Приказ → told / ordered; просьба → asked / begged; совет → advised."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кто + to?",
   "hint": "Глаголы *told, asked, advised, ordered, begged* — с «кому + to». *suggested* — нет: -ing или that.",
   "items": [
    {
     "task": "Нажми на все глаголы, после которых идёт «кому» + to (told us to …).",
     "text": "On the first day our instructor told us to listen carefully. He suggested going for a short walk. Then he asked Emma to read the map and advised us not to leave the group. In the evening he suggested that we should sing songs.",
     "ok": [
      6,
      20,
      27
     ],
     "notes": {
      "12": "После *suggested* — *going* (-ing), а не «кому + to».",
      "38": "После *suggested* — *that we should*, а не «кому + to»."
     },
     "why": "*told us to*, *asked Emma to*, *advised us not to*. А *suggested* — с -ing или that.",
     "retry": {
      "task": "Нажми на все глаголы, после которых идёт «кому» + to (told us to …).",
      "text": "The doctor told Dad to stay in bed. She advised him not to go to work. Mum suggested calling Grandma. Then Dad asked me to bring him some tea, and Mum suggested that I should make some soup.",
      "ok": [
       2,
       9,
       22
      ],
      "notes": {
       "17": "После *suggested* — *calling* (-ing), а не «кому + to».",
       "31": "После *suggested* — *that I should*, а не «кому + to»."
      },
      "why": "*told Dad to*, *advised him not to*, *asked me to*. А *suggested* — с -ing или that."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*say* не ставят с «кому + to» — нужен told. После *suggest* — -ing.",
   "items": [
    {
     "s": "The coach said us to run faster.",
     "bad": 2,
     "fix": [
      "told",
      "ordered",
      "asked"
     ],
     "why": "*say* не ставят с «кому + to». Приказ: *told us to run*.",
     "wrong": [
      {
       "a": [
        "suggested"
       ],
       "why": "После *suggest* тоже не ставят «кому + to». Нужно *told*."
      }
     ],
     "pick": {
      "5": "*to run* — верно. Ошибка в глаголе перед us."
     },
     "retry": {
      "s": "The doctor said me to stay in bed.",
      "bad": 2,
      "fix": [
       "told",
       "advised",
       "asked",
       "ordered"
      ],
      "why": "*say* не ставят с «кому + to». Нужно *told me to stay* (или advised).",
      "wrong": [
       {
        "a": [
         "suggested"
        ],
        "why": "После *suggest* тоже не ставят «кому + to». Нужно *told* или *advised*."
       }
      ],
      "pick": {
       "5": "*to stay* — верно. Ошибка в глаголе перед me."
      }
     }
    },
    {
     "s": "My friend suggested go to the museum.",
     "bad": 3,
     "fix": [
      "going"
     ],
     "why": "После *suggest* — *-ing*: suggested going.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После *suggest* не ставят *to*. Нужно *going*."
      }
     ],
     "pick": {
      "2": "*suggested* — верно, «давай…» так и пересказывают. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Dad suggested have a picnic by the lake.",
      "bad": 2,
      "fix": [
       "having"
      ],
      "why": "После *suggest* — *-ing*: suggested having.",
      "wrong": [
       {
        "a": [
         "to have"
        ],
        "why": "После *suggest* не ставят *to*. Нужно *having*."
       }
      ],
      "pick": {
       "1": "*suggested* — верно, «давай…» так и пересказывают. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "told / asked / advised / ordered / begged + кому + (not) to; suggested + -ing.",
   "items": [
    {
     "q": "Правильно ли составлен пересказ?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The teacher told us to be quiet.",
       "ok": true,
       "why": "Всё верно: *told us to be*.",
       "brief": "told us to."
      },
      {
       "s": "She asked me don't open the window.",
       "ok": false,
       "why": "Просьба «не делай» — *not to*: asked me *not to open*.",
       "brief": "asked me not to open."
      },
      {
       "s": "The guide advised us to wear warm clothes.",
       "ok": true,
       "why": "Всё верно: *advised us to wear*.",
       "brief": "advised us to."
      },
      {
       "s": "He suggested to go home.",
       "ok": false,
       "why": "После *suggest* — *-ing*: suggested *going* home.",
       "brief": "suggested going."
      },
      {
       "s": "The officer ordered the men to stop.",
       "ok": true,
       "why": "Всё верно: *ordered the men to stop*.",
       "brief": "ordered … to."
      },
      {
       "s": "She begged me not to tell anyone.",
       "ok": true,
       "why": "Всё верно: *begged me not to tell*.",
       "brief": "begged me not to."
      }
     ],
     "why": "told / asked / advised / ordered / begged + кому + (not) to; suggested + -ing.",
     "retry": {
      "q": "Правильно ли составлен пересказ?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Mum told me to tidy my room.",
        "ok": true,
        "why": "Всё верно: *told me to tidy*.",
        "brief": "told me to."
       },
       {
        "s": "He advised me not drink cold water.",
        "ok": false,
        "why": "Не хватает *to*: advised me *not to drink*.",
        "brief": "not to drink."
       },
       {
        "s": "They suggested having lunch in the park.",
        "ok": true,
        "why": "Всё верно: *suggested having*.",
        "brief": "suggested + -ing."
       },
       {
        "s": "She said me to wait outside.",
        "ok": false,
        "why": "*say* не ставят с «кому + to»: she *told me to wait*.",
        "brief": "told me to wait."
       },
       {
        "s": "The boy begged his parents to buy him a dog.",
        "ok": true,
        "why": "Всё верно: *begged his parents to buy*.",
        "brief": "begged … to."
       },
       {
        "s": "The guard told us not to take photos.",
        "ok": true,
        "why": "Всё верно: *told us not to take*.",
        "brief": "told us not to."
       }
      ],
      "why": "told / asked / advised / ordered / begged + кому + (not) to; suggested + -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "asked / advised + кому + (not) to + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Учитель попросил нас не опаздывать.",
     "words": [
      "the",
      "teacher",
      "asked",
      "us",
      "not",
      "to",
      "be",
      "late"
     ],
     "extra": [
      "don't"
     ],
     "answer": "The teacher asked us not to be late.",
     "why": "Просьба «не делай» — *asked us not to be*.",
     "extraWhy": {
      "don't": "*don't* в пересказе не остаётся: asked us *not to* be late."
     },
     "wrong": [],
     "other": "Начни: The teacher asked us …",
     "retry": {
      "ru": "Врач посоветовал мне больше отдыхать.",
      "words": [
       "the",
       "doctor",
       "advised",
       "me",
       "to",
       "rest",
       "more"
      ],
      "extra": [
       "said"
      ],
      "answer": "The doctor advised me to rest more.",
      "why": "Совет: *advised me to rest*.",
      "extraWhy": {
       "said": "*said* не ставят с «кому + to». Совет — *advised me to*."
      },
      "wrong": [],
      "other": "Начни: The doctor advised me …"
     }
    }
   ]
  }
 ]
};
