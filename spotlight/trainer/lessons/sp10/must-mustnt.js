/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-must-mustnt",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "must/mustn't",
 "title": "must и mustn't — надо и нельзя",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*must* + глагол — «{g:надо, должен}»: так велит правило или ты сам так решил. *mustn't* + глагол — «{r:нельзя}»: запрет.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:must}\nнадо,\nобязательно",
     "Dog owners {g:must} clean up after their pets.\nХозяева собак должны убирать за питомцами."
    ],
    [
     "{r:mustn't}\nнельзя",
     "You {r:mustn't} feed the animals at the zoo.\nВ зоопарке нельзя кормить животных."
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто решил, что надо?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "я сам",
      "I {g:must} walk my dog more often.\nМне надо чаще гулять с собакой. (я так решил)"
     ],
     [
      "правило",
      "Visitors {g:must} keep dogs on a lead.\nПосетители должны держать собак на поводке."
     ]
    ]
   },
   {
    "title": "Одна форма для всех",
    "head": [
     "Кто",
     "Пример"
    ],
    "rows": [
     [
      "I, you,\nwe, they",
      "They {g:must} {b:wear} helmets.\nОни должны надевать шлемы."
     ],
     [
      "he, she, it",
      "She {r:mustn't} {b:touch} the snake.\nЕй нельзя трогать змею."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to wash your hands.",
    "good": "You must wash your hands.",
    "why": "После must — глагол без to."
   },
   {
    "bad": "He musts feed the cat.",
    "good": "He must feed the cat.",
    "why": "У must не бывает -s."
   },
   {
    "bad": "You don't must touch it.",
    "good": "You mustn't touch it.",
    "why": "«Нельзя» — mustn't, без don't."
   }
  ],
  "remember": "{r:mustn't} — это «нельзя», а не «не обязательно».",
  "note": "mustn't = must not. Первое t в mustn't не произносится: [ˈmʌsnt].",
  "examples": [
   {
    "en": "I must remember to feed the fish.",
    "ru": "Мне надо не забыть покормить рыбок."
   },
   {
    "en": "Visitors must keep dogs on a lead in the park.",
    "ru": "Посетители должны держать собак в парке на поводке."
   },
   {
    "en": "You mustn't touch the snakes.",
    "ru": "Змей трогать нельзя."
   },
   {
    "en": "We mustn't leave rubbish in the forest.",
    "ru": "Нельзя оставлять мусор в лесу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "q": "Visitors ___ feed the animals. It can make them ill.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Кормить нельзя — запрет: *mustn't*."
      },
      {
       "t": "must",
       "why": "*must* — «надо». А кормить животных вредно: *mustn't*."
      },
      {
       "t": "don't must",
       "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
      }
     ],
     "retry": {
      "q": "You ___ shout near the birds' nests. It scares them.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Кричать нельзя — запрет: *mustn't*."
       },
       {
        "t": "must",
        "why": "*must* — «надо». А крик пугает птиц: *mustn't*."
       },
       {
        "t": "don't must",
        "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
       }
      ]
     }
    },
    {
     "q": "Dog owners ___ clean up after their pets.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Это обязанность — *must*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». А убирать за собакой как раз надо: *must*."
      },
      {
       "t": "must to",
       "why": "После must — глагол без to: *must clean*."
      }
     ],
     "retry": {
      "q": "Cyclists in the park ___ ride slowly near children.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Это обязанность — *must*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». А ехать медленно как раз надо: *must*."
       },
       {
        "t": "must to",
        "why": "После must — глагол без to: *must ride*."
       }
      ]
     }
    },
    {
     "q": "Ben's dog is hungry. Ben ___ feed it now.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Надо покормить — *must*, без -s."
      },
      {
       "t": "musts",
       "why": "У must не бывает -s — даже с he / she / it: *must*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». А голодную собаку надо покормить: *must*."
      }
     ],
     "retry": {
      "q": "Kate's rabbit cage is very dirty. She ___ clean it today.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Надо почистить — *must*, без -s."
       },
       {
        "t": "musts",
        "why": "У must не бывает -s — даже с he / she / it: *must*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». А грязную клетку надо почистить: *must*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Табличка и правило",
   "say": "Соедини табличку в зоопарке или парке с правилом.",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "pairs": [
      {
       "l": "NO FEEDING",
       "r": "You mustn't feed the animals.",
       "why": "No feeding — кормить нельзя: mustn't."
      },
      {
       "l": "DOGS ON LEAD",
       "r": "You must keep your dog on a lead.",
       "why": "Собака на поводке — это обязанность: must."
      },
      {
       "l": "KEEP OFF THE GRASS",
       "r": "You mustn't walk on the grass.",
       "why": "По газону ходить нельзя: mustn't."
      },
      {
       "l": "QUIET! BIRDS NESTING",
       "r": "You mustn't make a noise.",
       "why": "Птицы высиживают птенцов — шуметь нельзя: mustn't."
      },
      {
       "l": "WASH YOUR HANDS AFTER TOUCHING ANIMALS",
       "r": "You must wash your hands.",
       "why": "Руки мыть обязательно: must."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "DO NOT TOUCH THE SNAKES",
        "r": "You mustn't touch the snakes.",
        "why": "Змей трогать нельзя: mustn't."
       },
       {
        "l": "PLEASE CLOSE THE GATE",
        "r": "You must close the gate.",
        "why": "Калитку закрывать обязательно: must."
       },
       {
        "l": "NO DOGS ON THE BEACH",
        "r": "You mustn't bring dogs onto the beach.",
        "why": "Собак на пляж нельзя: mustn't."
       },
       {
        "l": "TAKE YOUR LITTER HOME",
        "r": "You must take your litter home.",
        "why": "Мусор забирать с собой обязательно: must."
       },
       {
        "l": "STAY ON THE PATH",
        "r": "You must stay on the path.",
        "why": "Идти по тропе обязательно: must."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "must или mustn't?",
   "say": "Впиши must или mustn't.",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "q": "Hedgehogs are wild animals. You ___ keep them as pets.",
     "answers": [
      "mustn't",
      "must not"
     ],
     "why": "Диких ежей держать дома нельзя: *mustn't*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «надо». А дикого ежа держать дома нельзя: *mustn't*."
      },
      {
       "a": [
        "don't must"
       ],
       "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
      }
     ],
     "other": "«Надо» — must, «нельзя» — mustn't.",
     "retry": {
      "q": "Baby birds need their parents. You ___ take them home.",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "Птенцов забирать домой нельзя: *mustn't*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «надо». А птенцов забирать нельзя: *mustn't*."
       },
       {
        "a": [
         "don't must"
        ],
        "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
       }
      ],
      "other": "«Надо» — must, «нельзя» — mustn't."
     }
    },
    {
     "q": "Your cat looks ill. You ___ take it to the vet.",
     "answers": [
      "must"
     ],
     "why": "Кошка больна — надо к ветеринару: *must*.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». А больную кошку как раз надо отвезти к ветеринару: *must*."
      }
     ],
     "other": "«Надо» — must, «нельзя» — mustn't.",
     "retry": {
      "q": "The water in our goldfish tank is very dirty. We ___ change it now.",
      "answers": [
       "must"
      ],
      "why": "Вода грязная — надо срочно её сменить: *must*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». А воду как раз надо сменить: *must*."
       }
      ],
      "other": "«Надо» — must, «нельзя» — mustn't."
     }
    },
    {
     "q": "You ___ give chocolate to dogs. It's poisonous for them.",
     "answers": [
      "mustn't",
      "must not"
     ],
     "why": "Шоколад ядовит для собак — давать нельзя: *mustn't*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «надо». А шоколад собакам вреден: *mustn't*."
      },
      {
       "a": [
        "don't must"
       ],
       "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
      }
     ],
     "other": "«Надо» — must, «нельзя» — mustn't.",
     "retry": {
      "q": "You ___ give bread to ducks. It's bad for them.",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "Хлеб уткам вреден — давать нельзя: *mustn't*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «надо». А хлеб уткам вреден: *mustn't*."
       },
       {
        "a": [
         "don't must"
        ],
        "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
       }
      ],
      "other": "«Надо» — must, «нельзя» — mustn't."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На ферме",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "names": [
      "Ella",
      "Mr Shaw"
     ],
     "scene": "Элла с классом приехала на ферму. Мистер Шоу — фермер.",
     "lines": [
      {
       "who": 1,
       "t": "Welcome to the farm! First, you ___ wash your hands before you touch the animals.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Обязательное правило — *must*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». А руки мыть как раз надо: *must*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can we feed the goats?"
      },
      {
       "who": 1,
       "t": "Yes, but you ___ give them anything except this special food.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Другую еду давать нельзя — *mustn't*."
        },
        {
         "t": "must",
         "why": "*must* — «надо». А давать что попало козам нельзя: *mustn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And what about the horses?"
      },
      {
       "who": 1,
       "t": "You ___ stand behind a horse. It can kick.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Стоять сзади нельзя — *mustn't*."
        },
        {
         "t": "don't must",
         "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Right. I ___ remember that!",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Элла сама решила: «Мне надо это запомнить» — *must* + глагол без to."
        },
        {
         "t": "must to",
         "why": "После must — глагол без to: *must remember*."
        }
       ]
      }
     ],
     "why": "Надо — *must*, нельзя — *mustn't*; после них глагол без to, без don't.",
     "retry": {
      "names": [
       "Josh",
       "Ms Day"
      ],
      "scene": "Джош пришёл волонтёром в приют для животных. Мисс Дэй рассказывает правила.",
      "lines": [
       {
        "who": 1,
        "t": "Hello, Josh! Volunteers ___ wear these gloves when they clean the cages.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Обязательное правило — *must*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». А перчатки как раз надо надевать: *must*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I play with the puppies?"
       },
       {
        "who": 1,
        "t": "Yes, but you ___ wake them up when they're sleeping.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Будить нельзя — *mustn't*."
         },
         {
          "t": "must",
          "why": "*must* — «надо». А будить щенков нельзя: *mustn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And the cats?"
       },
       {
        "who": 1,
        "t": "You ___ open the cat room door. Some cats may run away.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Открывать дверь нельзя — *mustn't*."
         },
         {
          "t": "don't must",
          "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Got it. I ___ write all these rules down!",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Джош сам решил: «Мне надо записать» — *must* + глагол без to."
         },
         {
          "t": "must to",
          "why": "После must — глагол без to: *must write*."
         }
        ]
       }
      ],
      "why": "Надо — *must*, нельзя — *mustn't*; после них глагол без to, без don't."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правила зоопарка",
   "say": "Как сказать это правило по-английски — с must или с mustn't?",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "cols": [
      "must — надо",
      "mustn't — нельзя"
     ],
     "cards": [
      {
       "t": "Мыть руки после контактного зоопарка.",
       "c": 0,
       "why": "Обязанность: You *must* wash your hands."
      },
      {
       "t": "Стучать по стеклу террариума.",
       "c": 1,
       "why": "Запрет: You *mustn't* knock on the glass."
      },
      {
       "t": "Закрывать за собой калитку.",
       "c": 0,
       "why": "Обязанность: You *must* close the gate."
      },
      {
       "t": "Кормить животных своей едой.",
       "c": 1,
       "why": "Запрет: You *mustn't* feed the animals your food."
      },
      {
       "t": "Держать собаку на поводке.",
       "c": 0,
       "why": "Обязанность: You *must* keep your dog on a lead."
      },
      {
       "t": "Оставлять после себя мусор.",
       "c": 1,
       "why": "Запрет: You *mustn't* leave litter."
      }
     ],
     "why": "Обязанность — *must*, запрет — *mustn't*.",
     "retry": {
      "cols": [
       "must — надо",
       "mustn't — нельзя"
      ],
      "cards": [
       {
        "t": "Идти только по тропинке.",
        "c": 0,
        "why": "Обязанность: You *must* stay on the path."
       },
       {
        "t": "Трогать птичьи гнёзда.",
        "c": 1,
        "why": "Запрет: You *mustn't* touch the birds' nests."
       },
       {
        "t": "Забирать свой мусор с собой.",
        "c": 0,
        "why": "Обязанность: You *must* take your litter home."
       },
       {
        "t": "Разводить костры в лесу.",
        "c": 1,
        "why": "Запрет: You *mustn't* light fires in the forest."
       },
       {
        "t": "Слушаться смотрителя.",
        "c": 0,
        "why": "Обязанность: You *must* listen to the ranger."
       },
       {
        "t": "Шуметь возле вольеров.",
        "c": 1,
        "why": "Запрет: You *mustn't* make a noise near the cages."
       }
      ],
      "why": "Обязанность — *must*, запрет — *mustn't*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи правило с must или mustn't",
   "say": "Перепиши с must или mustn't. Можно писать и must not.",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "src": "Don't touch the animals.",
     "task": "Начни так: You …",
     "answers": [
      "You mustn't touch the animals.",
      "You must not touch the animals."
     ],
     "why": "«Не трогайте» = «нельзя трогать»: *You mustn't touch* the animals.",
     "wrong": [
      {
       "a": [
        "You don't must touch the animals."
       ],
       "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
      },
      {
       "a": [
        "You must touch the animals."
       ],
       "why": "must — «надо». А тут запрет: *mustn't*."
      }
     ],
     "other": "«Сделай» — must, «не делай» — mustn't + глагол без to.",
     "retry": {
      "src": "Don't shout at the animals.",
      "task": "Начни так: You …",
      "answers": [
       "You mustn't shout at the animals.",
       "You must not shout at the animals."
      ],
      "why": "«Не кричите» = «нельзя кричать»: *You mustn't shout* at the animals.",
      "wrong": [
       {
        "a": [
         "You don't must shout at the animals."
        ],
        "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
       },
       {
        "a": [
         "You must shout at the animals."
        ],
        "why": "must — «надо». А тут запрет: *mustn't*."
       }
      ],
      "other": "«Сделай» — must, «не делай» — mustn't + глагол без to."
     }
    },
    {
     "src": "Keep your dog on a lead.",
     "task": "Начни так: You …",
     "answers": [
      "You must keep your dog on a lead."
     ],
     "why": "«Держите» = «надо держать»: *You must keep* your dog on a lead.",
     "wrong": [
      {
       "a": [
        "You must to keep your dog on a lead."
       ],
       "why": "После must — глагол без to: *must keep*."
      },
      {
       "a": [
        "You mustn't keep your dog on a lead."
       ],
       "why": "mustn't — «нельзя». А тут обязанность: *must*."
      }
     ],
     "other": "«Сделай» — must, «не делай» — mustn't + глагол без to.",
     "retry": {
      "src": "Take your rubbish home.",
      "task": "Начни так: You …",
      "answers": [
       "You must take your rubbish home."
      ],
      "why": "«Заберите» = «надо забрать»: *You must take* your rubbish home.",
      "wrong": [
       {
        "a": [
         "You must to take your rubbish home."
        ],
        "why": "После must — глагол без to: *must take*."
       },
       {
        "a": [
         "You mustn't take your rubbish home."
        ],
        "why": "mustn't — «нельзя». А тут обязанность: *must*."
       }
      ],
      "other": "«Сделай» — must, «не делай» — mustn't + глагол без to."
     }
    },
    {
     "src": "Tom's teacher: \"Tom, do your homework today!\"",
     "task": "Начни так: Tom …",
     "answers": [
      "Tom must do his homework today."
     ],
     "why": "Обязанность для Тома: *Tom must do* his homework today. Без -s, his вместо your.",
     "wrong": [
      {
       "a": [
        "Tom musts do his homework today."
       ],
       "why": "У must не бывает -s — даже с he / she / it: *must*."
      },
      {
       "a": [
        "Tom must does his homework today."
       ],
       "why": "После must — глагол без -s: *do*."
      },
      {
       "a": [
        "Tom must do your homework today."
       ],
       "why": "Говорим о Томе — его домашнее задание: *his* homework."
      }
     ],
     "other": "Tom *must do* his homework today.",
     "retry": {
      "src": "Anna's mum: \"Anna, tidy your room!\"",
      "task": "Начни так: Anna …",
      "answers": [
       "Anna must tidy her room."
      ],
      "why": "Обязанность для Анны: *Anna must tidy* her room. Без -s, her вместо your.",
      "wrong": [
       {
        "a": [
         "Anna musts tidy her room."
        ],
        "why": "У must не бывает -s — даже с he / she / it: *must*."
       },
       {
        "a": [
         "Anna must tidies her room."
        ],
        "why": "После must — глагол без -s: *tidy*."
       },
       {
        "a": [
         "Anna must tidy your room."
        ],
        "why": "Говорим об Анне — её комната: *her* room."
       }
      ],
      "other": "Anna *must tidy* her room."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "s": "He musts walk the dog every day.",
     "bad": 1,
     "fix": [
      "must"
     ],
     "why": "У must не бывает -s — даже с he / she / it: *must*.",
     "pick": {
      "2": "walk — верно: после must глагол без -s."
     },
     "retry": {
      "s": "She musts clean the rabbit's cage.",
      "bad": 1,
      "fix": [
       "must"
      ],
      "why": "У must не бывает -s — даже с he / she / it: *must*.",
      "pick": {
       "2": "clean — верно: после must глагол без -s."
      }
     }
    },
    {
     "s": "You must feeding the cat twice a day.",
     "bad": 2,
     "fix": [
      "feed"
     ],
     "why": "После must — глагол без -ing: *must feed*.",
     "wrong": [
      {
       "a": [
        "to feed"
       ],
       "why": "После must to не ставят: *feed*."
      }
     ],
     "pick": {
      "1": "must верно: это обязанность. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We must taking the dog to the vet.",
      "bad": 2,
      "fix": [
       "take"
      ],
      "why": "После must — глагол без -ing: *must take*.",
      "wrong": [
       {
        "a": [
         "to take"
        ],
        "why": "После must to не ставят: *take*."
       }
      ],
      "pick": {
       "1": "must верно: это обязанность. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "The lake is very deep. Children must swim there alone.",
     "bad": 6,
     "fix": [
      "mustn't",
      "must not"
     ],
     "why": "Озеро глубокое — плавать одним нельзя: *mustn't*.",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
      }
     ],
     "pick": {
      "4": "deep — верно. Ошибка в модальном глаголе."
     },
     "retry": {
      "s": "Bears are dangerous. You must go near them.",
      "bad": 4,
      "fix": [
       "mustn't",
       "must not"
      ],
      "why": "Медведи опасны — подходить нельзя: *mustn't*.",
      "wrong": [
       {
        "a": [
         "don't"
        ],
        "why": "С must не нужен don't / doesn't. «Нельзя» — просто *mustn't*."
       }
      ],
      "pick": {
       "2": "dangerous — верно. Ошибка в модальном глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли понято правило?",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "q": "Верно ли переведено каждое правило?",
     "rows": [
      {
       "s": "You mustn't feed the animals. — Животных кормить нельзя.",
       "ok": true,
       "why": "mustn't — «нельзя». Верно.",
       "brief": "mustn't — «нельзя»."
      },
      {
       "s": "You must wear a helmet. — Шлем надевать нельзя.",
       "ok": false,
       "why": "must — «надо»: «Шлем надевать *обязательно*».",
       "brief": "must — «надо»."
      },
      {
       "s": "Visitors must keep quiet. — Посетители должны соблюдать тишину.",
       "ok": true,
       "why": "must — «должны». Верно.",
       "brief": "must — «должны»."
      },
      {
       "s": "You mustn't touch the snakes. — Змей трогать не обязательно.",
       "ok": false,
       "why": "mustn't — «нельзя», а не «не обязательно»: «Змей трогать *нельзя*».",
       "brief": "mustn't — «нельзя»."
      },
      {
       "s": "I must call the vet. — Мне надо позвонить ветеринару.",
       "ok": true,
       "why": "must — «надо» (сам решил). Верно.",
       "brief": "must — «надо»."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*must* — «надо, должен»; *mustn't* — «нельзя» (не «не обязательно»).",
     "retry": {
      "q": "Верно ли переведено каждое правило?",
      "rows": [
       {
        "s": "You must close the gate. — Калитку надо закрывать.",
        "ok": true,
        "why": "must — «надо». Верно.",
        "brief": "must — «надо»."
       },
       {
        "s": "You mustn't swim in the lake. — В озере плавать не обязательно.",
        "ok": false,
        "why": "mustn't — «нельзя», а не «не обязательно»: «В озере плавать *нельзя*».",
        "brief": "mustn't — «нельзя»."
       },
       {
        "s": "Dogs mustn't go into the shop. — Собакам нельзя в магазин.",
        "ok": true,
        "why": "mustn't — «нельзя». Верно.",
        "brief": "mustn't — «нельзя»."
       },
       {
        "s": "We must recycle more. — Нам нельзя столько перерабатывать.",
        "ok": false,
        "why": "must — «надо»: «Нам *надо* больше перерабатывать».",
        "brief": "must — «надо»."
       },
       {
        "s": "Volunteers must wear gloves. — Волонтёры должны надевать перчатки.",
        "ok": true,
        "why": "must — «должны». Верно.",
        "brief": "must — «должны»."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*must* — «надо, должен»; *mustn't* — «нельзя» (не «не обязательно»)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери правило",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "ru": "Летом нельзя оставлять собак в машине.",
     "words": [
      "you",
      "mustn't",
      "leave",
      "dogs",
      "in",
      "the",
      "car",
      "in",
      "summer"
     ],
     "answer": "You mustn't leave dogs in the car in summer.",
     "why": "Запрет: *You mustn't leave* dogs…",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "С must не нужен don't: просто mustn't."
     },
     "alt": [
      "In summer, you mustn't leave dogs in the car."
     ],
     "other": "Кто + *must / mustn't* + глагол без to + остальное.",
     "retry": {
      "ru": "Нельзя трогать птичьи яйца.",
      "words": [
       "you",
       "mustn't",
       "touch",
       "the",
       "birds'",
       "eggs"
      ],
      "answer": "You mustn't touch the birds' eggs.",
      "why": "Запрет: *You mustn't touch* the birds' eggs.",
      "extra": [
       "don't"
      ],
      "extraWhy": {
       "don't": "С must не нужен don't: просто mustn't."
      },
      "other": "Кто + *must / mustn't* + глагол без to + остальное."
     }
    },
    {
     "ru": "Мне надо покормить кошку.",
     "words": [
      "I",
      "must",
      "feed",
      "the",
      "cat"
     ],
     "answer": "I must feed the cat.",
     "why": "Сам решил, надо: *I must feed* the cat.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После must to не ставят."
     },
     "other": "Кто + *must / mustn't* + глагол без to + остальное.",
     "retry": {
      "ru": "Нам надо погулять с собакой.",
      "words": [
       "we",
       "must",
       "walk",
       "the",
       "dog"
      ],
      "answer": "We must walk the dog.",
      "why": "Надо: *We must walk* the dog.",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После must to не ставят."
      },
      "other": "Кто + *must / mustn't* + глагол без to + остальное."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*must* — «надо, обязательно» (правило или моё решение). *mustn't* — «нельзя». После них — глагол без to; у must не бывает -s; без don't.",
   "items": [
    {
     "q": "Четыре правила — запреты «нельзя». Одно — обязанность «надо». Найди его.",
     "cards": [
      {
       "t": "You mustn't feed the bears.",
       "why": "Подходит: «Медведей кормить нельзя» — запрет."
      },
      {
       "t": "You mustn't make a noise.",
       "why": "Подходит: «Шуметь нельзя» — запрет."
      },
      {
       "t": "You must stay on the path.",
       "why": "Лишнее: must — «надо идти по тропе». Это обязанность, а не запрет.",
       "ok": true
      },
      {
       "t": "You mustn't touch the eggs.",
       "why": "Подходит: «Яйца трогать нельзя» — запрет."
      },
      {
       "t": "You mustn't swim in the lake.",
       "why": "Подходит: «В озере плавать нельзя» — запрет."
      }
     ],
     "why": "*mustn't* — запрет «нельзя»; *must* — обязанность «надо».",
     "retry": {
      "q": "Четыре правила — обязанности «надо». Одно — запрет «нельзя». Найди его.",
      "cards": [
       {
        "t": "You must wash your hands.",
        "why": "Подходит: «Руки мыть надо» — обязанность."
       },
       {
        "t": "Dog owners must clean up after their dogs.",
        "why": "Подходит: «Хозяева должны убирать за собаками» — обязанность."
       },
       {
        "t": "Visitors must close the gate.",
        "why": "Подходит: «Посетители должны закрывать калитку» — обязанность."
       },
       {
        "t": "You mustn't climb the fence.",
        "why": "Лишнее: mustn't — «нельзя лезть на забор». Это запрет, а не обязанность.",
        "ok": true
       },
       {
        "t": "Cyclists must wear helmets.",
        "why": "Подходит: «Велосипедисты должны надевать шлемы» — обязанность."
       }
      ],
      "why": "*must* — обязанность «надо»; *mustn't* — запрет «нельзя»."
     }
    }
   ]
  }
 ]
};
