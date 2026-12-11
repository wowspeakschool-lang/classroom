/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-should",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "should/shouldn't",
 "title": "should / shouldn't: советы",
 "video": "10+/Shouldn't+safety and crime prevention.mp4",
 "memo": {
  "rule": "Советуем, как лучше поступить, — {g:should} + V: «стоит, следует». Советуем этого не делать — {r:shouldn't} + V: «не стоит, не следует».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Стоит",
     "{g:should} + V\n(для всех: I, she, they)",
     "You {g:should} *take* a reusable bag.\nТебе стоит брать с собой многоразовую сумку."
    ],
    [
     "Не стоит",
     "{r:shouldn't} + V\n= should not + V",
     "You {r:shouldn't} *leave* the tap on.\nНе стоит оставлять кран открытым."
    ]
   ]
  },
  "tables": [
   {
    "title": "Для всех одинаково",
    "head": [
     "",
     "Стоит",
     "Не стоит"
    ],
    "rows": [
     [
      "I, you,\nwe, they",
      "We {g:should} *walk*.\nНам стоит ходить пешком.",
      "We {r:shouldn't} *drive*.\nНам не стоит ездить на машине."
     ],
     [
      "he, she, it",
      "She {g:should} *walk*.\nЕй стоит ходить пешком.\n(не shoulds, не walks)",
      "She {r:shouldn't} *drive*.\nЕй не стоит ездить на машине.\n(не doesn't should)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You should to recycle paper.",
    "good": "You should recycle paper.",
    "why": "После should — без *to*."
   },
   {
    "bad": "He should saves energy.",
    "good": "He should save energy.",
    "why": "После should — глагол без -s."
   },
   {
    "bad": "You don't should drop litter.",
    "good": "You shouldn't drop litter.",
    "why": "Не стоит — *shouldn't*, без don't."
   }
  ],
  "remember": "{g:should} / {r:shouldn't} + глагол *как в словаре*: без to, без -s. Should одинаков для всех: I should, she should, they should.",
  "note": "should — это совет, а не приказ: «стоит, лучше бы». Совет можно смягчить: I think you should…",
  "examples": [
   {
    "en": "You should switch off the lights when you leave a room.",
    "ru": "Стоит выключать свет, когда выходишь из комнаты."
   },
   {
    "en": "We shouldn't waste so much water.",
    "ru": "Нам не стоит тратить так много воды."
   },
   {
    "en": "You shouldn't walk alone in dark streets at night.",
    "ru": "Не стоит ходить ночью одному по тёмным улицам."
   },
   {
    "en": "People should use public transport more often.",
    "ru": "Людям стоит чаще пользоваться общественным транспортом."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Стоит — *should* + V. Не стоит — *shouldn't* + V. После should — без to и без -s.",
   "items": [
    {
     "q": "There's a lot of litter in the park. People ___ drop rubbish on the ground.",
     "opts": [
      {
       "t": "shouldn't",
       "ok": true,
       "why": "Бросать мусор на землю «не стоит»: *shouldn't* + V."
      },
      {
       "t": "should",
       "why": "*should* — «стоит». А мусор бросать не стоит: *shouldn't*."
      },
      {
       "t": "shouldn't to",
       "why": "После shouldn't — без to: shouldn't *drop*."
      }
     ],
     "retry": {
      "q": "It's very hot today. You ___ stay in the sun for too long.",
      "opts": [
       {
        "t": "shouldn't",
        "ok": true,
        "why": "Долго быть на солнце «не стоит»: *shouldn't* + V."
       },
       {
        "t": "should",
        "why": "*should* — «стоит». А в жару долго на солнце быть не стоит: *shouldn't*."
       },
       {
        "t": "shouldn't to",
        "why": "После shouldn't — без to: shouldn't *stay*."
       }
      ]
     }
    },
    {
     "q": "You ___ switch off the lights when you leave a room.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Выключать свет «стоит»: *should* + V."
      },
      {
       "t": "should to",
       "why": "После should — без to: should *switch*."
      },
      {
       "t": "shouldn't",
       "why": "*shouldn't* — «не стоит». А свет выключать как раз стоит: *should*."
      }
     ],
     "retry": {
      "q": "We ___ use public transport more often.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Чаще ездить на общественном транспорте «стоит»: *should* + V."
       },
       {
        "t": "should to",
        "why": "После should — без to: should *use*."
       },
       {
        "t": "shouldn't",
        "why": "*shouldn't* — «не стоит». А это хороший совет: *should*."
       }
      ]
     }
    },
    {
     "q": "My brother ___ spend so long in the shower. It wastes water.",
     "opts": [
      {
       "t": "shouldn't",
       "ok": true,
       "why": "Тратит воду — так долго мыться «не стоит»: *shouldn't*."
      },
      {
       "t": "doesn't should",
       "why": "Так не говорят. «Не стоит» — *shouldn't*, без doesn't."
      },
      {
       "t": "shouldn't to",
       "why": "После shouldn't — без to: shouldn't *spend*."
      }
     ],
     "retry": {
      "q": "Ann ___ throw away her old clothes. She can give them to charity.",
      "opts": [
       {
        "t": "shouldn't",
        "ok": true,
        "why": "Одежду можно отдать — выбрасывать её «не стоит»: *shouldn't*."
       },
       {
        "t": "doesn't should",
        "why": "Так не говорят. «Не стоит» — *shouldn't*, без doesn't."
       },
       {
        "t": "shouldn't to",
        "why": "После shouldn't — без to: shouldn't *throw*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери совет",
   "say": "Соедини проблему и подходящий совет.",
   "hint": "Совет «стоит» — *should* + V, «не стоит» — *shouldn't* + V. Подумай, что поможет в каждой ситуации.",
   "items": [
    {
     "pairs": [
      {
       "l": "Our rubbish bin is always full.",
       "r": "You should recycle more.",
       "why": "Мусора много — *стоит* больше сдавать на переработку."
      },
      {
       "l": "It's cold in my room.",
       "r": "You should put on a warm jumper.",
       "why": "Холодно — *стоит* надеть тёплый свитер."
      },
      {
       "l": "I'm walking home late tonight.",
       "r": "You shouldn't walk alone in dark streets.",
       "why": "Поздно вечером *не стоит* ходить одному по тёмным улицам."
      },
      {
       "l": "I want to save water.",
       "r": "You shouldn't have long baths.",
       "why": "Хочешь экономить воду — *не стоит* подолгу лежать в ванне."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's too much traffic in our town.",
        "r": "People should cycle more.",
        "why": "Много машин — людям *стоит* больше ездить на велосипеде."
       },
       {
        "l": "I've got a lot of old clothes.",
        "r": "You should give them to charity.",
        "why": "Много старой одежды — *стоит* отдать её на благотворительность."
       },
       {
        "l": "I'm going to the beach.",
        "r": "You shouldn't leave your bag on the sand.",
        "why": "На пляже *не стоит* оставлять сумку на песке без присмотра — её могут украсть."
       },
       {
        "l": "Our electricity bill is too high.",
        "r": "You shouldn't leave the TV on all night.",
        "why": "Большой счёт за свет — *не стоит* оставлять телевизор включённым на ночь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши should или shouldn't + глагол из скобок. Should not тоже засчитаем.",
   "hint": "Хороший совет — *should* + V, плохая идея — *shouldn't* + V. Глагол — как в словаре: без to и без -s.",
   "items": [
    {
     "q": "It's going to rain. You ___ (take) an umbrella.",
     "answers": [
      "should take"
     ],
     "why": "Совет «стоит взять зонт»: *should take*.",
     "wrong": [
      {
       "a": [
        "should to take"
       ],
       "why": "После should — без to: should *take*."
      },
      {
       "a": [
        "should takes"
       ],
       "why": "После should — без -s: should *take*."
      },
      {
       "a": [
        "shouldn't take",
        "should not take"
       ],
       "why": "Будет дождь — зонт взять как раз *стоит*: should take."
      }
     ],
     "other": "Нужно should take.",
     "retry": {
      "q": "The sun is very strong today. You ___ (wear) a hat.",
      "answers": [
       "should wear"
      ],
      "why": "Совет «стоит надеть шляпу»: *should wear*.",
      "wrong": [
       {
        "a": [
         "should to wear"
        ],
        "why": "После should — без to: should *wear*."
       },
       {
        "a": [
         "should wears"
        ],
        "why": "После should — без -s: should *wear*."
       },
       {
        "a": [
         "shouldn't wear",
         "should not wear"
        ],
        "why": "Солнце сильное — шляпу надеть как раз *стоит*: should wear."
       }
      ],
      "other": "Нужно should wear."
     }
    },
    {
     "q": "Plastic bags are bad for the sea. We ___ (use) so many of them.",
     "answers": [
      "shouldn't use",
      "should not use"
     ],
     "why": "Плохая идея — «не стоит использовать»: *shouldn't use*.",
     "wrong": [
      {
       "a": [
        "should use"
       ],
       "why": "Пакеты вредят морю — использовать их много *не стоит*: shouldn't use."
      },
      {
       "a": [
        "shouldn't to use",
        "should not to use"
       ],
       "why": "После shouldn't — без to: shouldn't *use*."
      },
      {
       "a": [
        "don't should use",
        "do not should use"
       ],
       "why": "Так не говорят. «Не стоит» — *shouldn't use*."
      }
     ],
     "other": "Нужно shouldn't use.",
     "retry": {
      "q": "Cars pollute the air. People ___ (drive) to work every day.",
      "answers": [
       "shouldn't drive",
       "should not drive"
      ],
      "why": "Плохая идея — «не стоит ездить»: *shouldn't drive*.",
      "wrong": [
       {
        "a": [
         "should drive"
        ],
        "why": "Машины загрязняют воздух — ездить каждый день *не стоит*: shouldn't drive."
       },
       {
        "a": [
         "shouldn't to drive",
         "should not to drive"
        ],
        "why": "После shouldn't — без to: shouldn't *drive*."
       },
       {
        "a": [
         "don't should drive",
         "do not should drive"
        ],
        "why": "Так не говорят. «Не стоит» — *shouldn't drive*."
       }
      ],
      "other": "Нужно shouldn't drive."
     }
    },
    {
     "q": "Tom always leaves his computer on. He ___ (switch) it off at night.",
     "answers": [
      "should switch"
     ],
     "why": "Совет: «ему стоит выключать» — *should switch*.",
     "wrong": [
      {
       "a": [
        "should switches"
       ],
       "why": "После should — без -s, даже с he: should *switch*."
      },
      {
       "a": [
        "should to switch"
       ],
       "why": "После should — без to: should *switch*."
      },
      {
       "a": [
        "shouldn't switch",
        "should not switch"
       ],
       "why": "Выключать компьютер на ночь как раз *стоит*: should switch."
      }
     ],
     "other": "Нужно should switch.",
     "retry": {
      "q": "Mia's room is full of old magazines. She ___ (recycle) them.",
      "answers": [
       "should recycle"
      ],
      "why": "Совет: «ей стоит сдать их в переработку» — *should recycle*.",
      "wrong": [
       {
        "a": [
         "should recycles"
        ],
        "why": "После should — без -s, даже с she: should *recycle*."
       },
       {
        "a": [
         "should to recycle"
        ],
        "why": "После should — без to: should *recycle*."
       },
       {
        "a": [
         "shouldn't recycle",
         "should not recycle"
        ],
        "why": "Сдать журналы в переработку как раз *стоит*: should recycle."
       }
      ],
      "other": "Нужно should recycle."
     }
    },
    {
     "q": "Someone might steal your things. You ___ (leave) your bag on the beach.",
     "answers": [
      "shouldn't leave",
      "should not leave"
     ],
     "why": "Плохая идея — «не стоит оставлять»: *shouldn't leave*.",
     "wrong": [
      {
       "a": [
        "should leave"
       ],
       "why": "Сумку могут украсть — оставлять её *не стоит*: shouldn't leave."
      },
      {
       "a": [
        "shouldn't leaves",
        "should not leaves"
       ],
       "why": "После shouldn't — без -s: shouldn't *leave*."
      },
      {
       "a": [
        "shouldn't to leave",
        "should not to leave"
       ],
       "why": "После shouldn't — без to: shouldn't *leave*."
      }
     ],
     "other": "Нужно shouldn't leave.",
     "retry": {
      "q": "Your password is a secret. You ___ (tell) it to anyone.",
      "answers": [
       "shouldn't tell",
       "should not tell"
      ],
      "why": "Плохая идея — «не стоит говорить»: *shouldn't tell*.",
      "wrong": [
       {
        "a": [
         "should tell"
        ],
        "why": "Пароль — секрет, говорить его *не стоит*: shouldn't tell."
       },
       {
        "a": [
         "shouldn't tells",
         "should not tells"
        ],
        "why": "После shouldn't — без -s: shouldn't *tell*."
       },
       {
        "a": [
         "shouldn't to tell",
         "should not to tell"
        ],
        "why": "После shouldn't — без to: shouldn't *tell*."
       }
      ],
      "other": "Нужно shouldn't tell."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После *should / shouldn't* — глагол как в словаре: без to, без -s. У самого should тоже нет -s.",
   "items": [
    {
     "q": "Четыре совета составлены правильно. В одном ошибка. Найди его.",
     "cards": [
      {
       "t": "You should recycle glass.",
       "why": "Подходит: should + recycle — верно."
      },
      {
       "t": "She should walk to school.",
       "why": "Подходит: should + walk — верно, без -s."
      },
      {
       "t": "We shouldn't waste food.",
       "why": "Подходит: shouldn't + waste — верно."
      },
      {
       "t": "He should to save energy.",
       "ok": true,
       "why": "Лишнее — здесь ошибка: после should *to* не ставят. Правильно: He should save energy."
      },
      {
       "t": "They shouldn't drop litter.",
       "why": "Подходит: shouldn't + drop — верно."
      }
     ],
     "why": "should / shouldn't + глагол как в словаре — без to и без -s.",
     "retry": {
      "q": "Четыре совета составлены правильно. В одном ошибка. Найди его.",
      "cards": [
       {
        "t": "You shouldn't buy plastic bottles.",
        "why": "Подходит: shouldn't + buy — верно."
       },
       {
        "t": "He shoulds turn off the tap.",
        "ok": true,
        "why": "Лишнее — здесь ошибка: у should нет -s. Правильно: He should turn off the tap."
       },
       {
        "t": "We should plant more trees.",
        "why": "Подходит: should + plant — верно."
       },
       {
        "t": "She shouldn't leave the lights on.",
        "why": "Подходит: shouldn't + leave — верно."
       },
       {
        "t": "People should share cars.",
        "why": "Подходит: should + share — верно."
       }
      ],
      "why": "should / shouldn't + глагол как в словаре — без to и без -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как стать «зеленее»?",
   "hint": "Хороший совет — *should* + V, плохая идея — *shouldn't* + V. Без to, без doesn't.",
   "items": [
    {
     "names": [
      "Nina",
      "Alex"
     ],
     "scene": "Нина хочет беречь природу и просит Алекса дать ей советы.",
     "lines": [
      {
       "who": 0,
       "t": "Alex, I want to help the environment, but I don't know where to start."
      },
      {
       "who": 1,
       "t": "Well, you ___ cycle to school instead of going by car.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Ездить на велосипеде вместо машины — хороший совет: *should* + V."
        },
        {
         "t": "should to",
         "why": "После should — без to: should *cycle*."
        },
        {
         "t": "shouldn't",
         "why": "*shouldn't* — «не стоит». А велосипед — хорошая идея: *should*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. What about shopping?"
      },
      {
       "who": 1,
       "t": "You ___ buy so many things in plastic. Take your own bags too.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "Покупать много в пластике — плохая идея: *shouldn't* + V."
        },
        {
         "t": "should",
         "why": "*should* — «стоит». А пластик вредит природе: *shouldn't*."
        },
        {
         "t": "shouldn't to",
         "why": "После shouldn't — без to: shouldn't *buy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my brother leaves the TV on all day!"
      },
      {
       "who": 1,
       "t": "He ___ do that. It wastes electricity.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "Оставлять телевизор включённым — плохая идея: *shouldn't*."
        },
        {
         "t": "doesn't should",
         "why": "Так не говорят. «Не стоит» — *shouldn't*."
        },
        {
         "t": "should",
         "why": "*should* — «стоит». А тратить электричество зря не стоит: *shouldn't*."
        }
       ]
      }
     ],
     "why": "should + V — стоит; shouldn't + V — не стоит. Без to, без -s, без doesn't.",
     "retry": {
      "names": [
       "Zoe",
       "Ryan"
      ],
      "scene": "Зоя идёт на музыкальный фестиваль, и Райан даёт ей советы, как не попасть в беду.",
      "lines": [
       {
        "who": 0,
        "t": "Ryan, I'm going to a music festival on Saturday!"
       },
       {
        "who": 1,
        "t": "Great! But you ___ stay with your friends all the time.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Держаться рядом с друзьями — хороший совет: *should* + V."
         },
         {
          "t": "should to",
          "why": "После should — без to: should *stay*."
         },
         {
          "t": "shouldn't",
          "why": "*shouldn't* — «не стоит». А держаться вместе как раз стоит: *should*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. What about my phone and money?"
       },
       {
        "who": 1,
        "t": "You ___ keep them in your back pocket. Thieves love back pockets!",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "Задний карман — плохая идея: *shouldn't* + V."
         },
         {
          "t": "should",
          "why": "*should* — «стоит». А в заднем кармане вещи легко украсть: *shouldn't*."
         },
         {
          "t": "shouldn't to",
          "why": "После shouldn't — без to: shouldn't *keep*."
         }
        ]
       },
       {
        "who": 0,
        "t": "My friend Mark wants to go home alone at midnight."
       },
       {
        "who": 1,
        "t": "He ___ do that. It isn't safe.",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "Идти одному в полночь — плохая идея: *shouldn't*."
         },
         {
          "t": "doesn't should",
          "why": "Так не говорят. «Не стоит» — *shouldn't*."
         },
         {
          "t": "should",
          "why": "*should* — «стоит». А это небезопасно: *shouldn't*."
         }
        ]
       }
      ],
      "why": "should + V — стоит; shouldn't + V — не стоит. Без to, без -s, без doesn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Дай совет",
   "say": "Перепиши как совет с should или shouldn't. Shouldn't и should not засчитаем одинаково.",
   "hint": "Хорошая идея — *should* + V. Плохая идея, «не делай» — *shouldn't* + V.",
   "items": [
    {
     "src": "It's a good idea to take a bottle of water.",
     "task": "Дай совет: You …",
     "answers": [
      "You should take a bottle of water."
     ],
     "why": "Хорошая идея → *should* + V: You should take…",
     "wrong": [
      {
       "a": [
        "You should to take a bottle of water."
       ],
       "why": "После should — без to: should *take*."
      },
      {
       "a": [
        "You shouldn't take a bottle of water.",
        "You should not take a bottle of water."
       ],
       "why": "Это хорошая идея — нужно *should*, а не shouldn't."
      }
     ],
     "other": "Нужно: You should take a bottle of water.",
     "retry": {
      "src": "It's a good idea to turn off the tap when you brush your teeth.",
      "task": "Дай совет: You …",
      "answers": [
       "You should turn off the tap when you brush your teeth.",
       "You should turn the tap off when you brush your teeth."
      ],
      "why": "Хорошая идея → *should* + V: You should turn off…",
      "wrong": [
       {
        "a": [
         "You should to turn off the tap when you brush your teeth."
        ],
        "why": "После should — без to: should *turn*."
       },
       {
        "a": [
         "You shouldn't turn off the tap when you brush your teeth.",
         "You should not turn off the tap when you brush your teeth."
        ],
        "why": "Это хорошая идея — нужно *should*, а не shouldn't."
       }
      ],
      "other": "Нужно: You should turn off the tap when you brush your teeth."
     }
    },
    {
     "src": "Swimming in this polluted river is a bad idea.",
     "task": "Дай совет: You …",
     "answers": [
      "You shouldn't swim in this polluted river.",
      "You should not swim in this polluted river.",
      "You shouldn't swim in this river.",
      "You should not swim in this river."
     ],
     "why": "Плохая идея → *shouldn't* + V: You shouldn't swim…",
     "wrong": [
      {
       "a": [
        "You should swim in this polluted river.",
        "You should swim in this river."
       ],
       "why": "Это плохая идея — нужно *shouldn't*."
      },
      {
       "a": [
        "You don't should swim in this polluted river.",
        "You don't should swim in this river."
       ],
       "why": "Так не говорят. «Не стоит» — *shouldn't*."
      }
     ],
     "other": "Нужно: You shouldn't swim in this polluted river.",
     "retry": {
      "src": "Feeding the wild animals in the park is a bad idea.",
      "task": "Дай совет: You …",
      "answers": [
       "You shouldn't feed the wild animals in the park.",
       "You should not feed the wild animals in the park.",
       "You shouldn't feed the animals in the park.",
       "You should not feed the animals in the park."
      ],
      "why": "Плохая идея → *shouldn't* + V: You shouldn't feed…",
      "wrong": [
       {
        "a": [
         "You should feed the wild animals in the park.",
         "You should feed the animals in the park."
        ],
        "why": "Это плохая идея — нужно *shouldn't*."
       },
       {
        "a": [
         "You don't should feed the wild animals in the park.",
         "You don't should feed the animals in the park."
        ],
        "why": "Так не говорят. «Не стоит» — *shouldn't*."
       }
      ],
      "other": "Нужно: You shouldn't feed the wild animals in the park."
     }
    },
    {
     "src": "Don't leave the windows open when the heating is on.",
     "task": "Дай совет: You …",
     "answers": [
      "You shouldn't leave the windows open when the heating is on.",
      "You should not leave the windows open when the heating is on."
     ],
     "why": "«Не делай» → совет *shouldn't* + V: You shouldn't leave…",
     "wrong": [
      {
       "a": [
        "You don't should leave the windows open when the heating is on."
       ],
       "why": "Так не говорят. «Не стоит» — *shouldn't*."
      },
      {
       "a": [
        "You shouldn't to leave the windows open when the heating is on.",
        "You should not to leave the windows open when the heating is on."
       ],
       "why": "После shouldn't — без to: shouldn't *leave*."
      },
      {
       "a": [
        "You should leave the windows open when the heating is on."
       ],
       "why": "Совет «не делай» — нужно *shouldn't*."
      }
     ],
     "other": "Нужно: You shouldn't leave the windows open…",
     "retry": {
      "src": "Don't throw old batteries in the bin.",
      "task": "Дай совет: You …",
      "answers": [
       "You shouldn't throw old batteries in the bin.",
       "You should not throw old batteries in the bin."
      ],
      "why": "«Не делай» → совет *shouldn't* + V: You shouldn't throw…",
      "wrong": [
       {
        "a": [
         "You don't should throw old batteries in the bin."
        ],
        "why": "Так не говорят. «Не стоит» — *shouldn't*."
       },
       {
        "a": [
         "You shouldn't to throw old batteries in the bin.",
         "You should not to throw old batteries in the bin."
        ],
        "why": "После shouldn't — без to: shouldn't *throw*."
       },
       {
        "a": [
         "You should throw old batteries in the bin."
        ],
        "why": "Совет «не делай» — нужно *shouldn't*."
       }
      ],
      "other": "Нужно: You shouldn't throw old batteries in the bin."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Стоит или не стоит?",
   "say": "Какие советы хорошие, а какие — нет? Разложи по столбикам.",
   "hint": "Подумай: это помогает природе (или твоей безопасности)? Тогда *should*. Вредит — *shouldn't*.",
   "items": [
    {
     "cols": [
      "You should…",
      "You shouldn't…"
     ],
     "cards": [
      {
       "t": "recycle paper and glass",
       "c": 0,
       "why": "Переработка помогает природе — *should*."
      },
      {
       "t": "turn off the tap while you brush your teeth",
       "c": 0,
       "why": "Так экономишь воду — *should*."
      },
      {
       "t": "plant trees",
       "c": 0,
       "why": "Деревья очищают воздух — *should*."
      },
      {
       "t": "drop litter in the street",
       "c": 1,
       "why": "Мусор на улице вредит природе — *shouldn't*."
      },
      {
       "t": "leave the lights on in empty rooms",
       "c": 1,
       "why": "Электричество тратится зря — *shouldn't*."
      },
      {
       "t": "throw batteries in the bin",
       "c": 1,
       "why": "Батарейки отравляют землю — их сдают в переработку: *shouldn't*."
      }
     ],
     "why": "Что помогает природе — You should…; что вредит — You shouldn't…",
     "retry": {
      "cols": [
       "You should…",
       "You shouldn't…"
      ],
      "cards": [
       {
        "t": "lock your bike",
        "c": 0,
        "why": "Так велосипед не украдут — *should*."
       },
       {
        "t": "keep your phone in your bag",
        "c": 0,
        "why": "Так телефон не украдут — *should*."
       },
       {
        "t": "use public transport",
        "c": 0,
        "why": "Меньше машин — чище воздух: *should*."
       },
       {
        "t": "walk alone in dark streets at night",
        "c": 1,
        "why": "Это небезопасно — *shouldn't*."
       },
       {
        "t": "tell strangers your address",
        "c": 1,
        "why": "Незнакомцам адрес говорить опасно — *shouldn't*."
       },
       {
        "t": "buy more food than you need",
        "c": 1,
        "why": "Лишняя еда пропадает — *shouldn't*."
       }
      ],
      "why": "Что помогает (природе или безопасности) — You should…; что вредит — You shouldn't…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "У should нет -s. После should — глагол без -s. И проверь смысл: стоит или не стоит?",
   "items": [
    {
     "s": "Ann shoulds take the bus instead of a taxi.",
     "bad": 1,
     "fix": [
      "should"
     ],
     "why": "У should нет -s, даже с she: Ann *should* take.",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После should — без to: Ann should take."
      }
     ],
     "pick": {
      "2": "take — верно: после should глагол в начальной форме.",
      "5": "instead of — верно: «вместо»."
     },
     "retry": {
      "s": "Tom shoulds recycle his old batteries.",
      "bad": 1,
      "fix": [
       "should"
      ],
      "why": "У should нет -s, даже с he: Tom *should* recycle.",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После should — без to: Tom should recycle."
       }
      ],
      "pick": {
       "2": "recycle — верно: после should глагол в начальной форме.",
       "3": "his — верно: «свои»."
      }
     }
    },
    {
     "s": "We should saves water every day.",
     "bad": 2,
     "fix": [
      "save"
     ],
     "why": "После should — глагол как в словаре: should *save*.",
     "wrong": [
      {
       "a": [
        "to save"
       ],
       "why": "После should — без to: should *save*."
      },
      {
       "a": [
        "saving"
       ],
       "why": "После should — без -ing: should *save*."
      }
     ],
     "pick": {
      "1": "should — верно: так дают совет.",
      "3": "water — верно."
     },
     "retry": {
      "s": "People should walks more and drive less.",
      "bad": 2,
      "fix": [
       "walk"
      ],
      "why": "После should — глагол как в словаре: should *walk*.",
      "wrong": [
       {
        "a": [
         "to walk"
        ],
        "why": "После should — без to: should *walk*."
       },
       {
        "a": [
         "walking"
        ],
        "why": "После should — без -ing: should *walk*."
       }
      ],
      "pick": {
       "1": "should — верно: так дают совет.",
       "5": "drive — верно: should walk… and drive."
      }
     }
    },
    {
     "s": "You should leave your phone on the table in a café. Someone might steal it.",
     "bad": 1,
     "fix": [
      "shouldn't",
      "should not"
     ],
     "why": "Телефон могут украсть — оставлять его на столе *не стоит*: shouldn't.",
     "wrong": [
      {
       "a": [
        "should to",
        "must"
       ],
       "why": "Здесь нужен совет «не стоит» — *shouldn't*."
      }
     ],
     "pick": {
      "2": "leave — верно: после shouldn't глагол в начальной форме.",
      "13": "steal — верно: might steal."
     },
     "retry": {
      "s": "You should drop litter in the park. It's bad for the birds.",
      "bad": 1,
      "fix": [
       "shouldn't",
       "should not"
      ],
      "why": "Мусор вредит птицам — бросать его *не стоит*: shouldn't.",
      "wrong": [
       {
        "a": [
         "should to",
         "must"
        ],
        "why": "Здесь нужен совет «не стоит» — *shouldn't*."
       }
      ],
      "pick": {
       "2": "drop — верно: после shouldn't глагол в начальной форме.",
       "8": "bad — верно: «плохо для птиц»."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего делать не стоит?",
   "hint": "После *shouldn't* — то, чего делать не стоит. После *should* — то, что стоит делать.",
   "items": [
    {
     "task": "Мама даёт советы. Нажми на все действия, которые делать НЕ стоит.",
     "text": "Before you go to the festival, listen to me! You should take some water. You shouldn't talk to strangers. You should keep your phone in your pocket. And you shouldn't leave your bag on the grass.",
     "ok": [
      16,
      30
     ],
     "notes": {
      "11": "should take — воду взять *стоит*.",
      "16": "shouldn't talk — разговаривать с незнакомцами не стоит.",
      "21": "should keep — держать телефон в кармане *стоит*.",
      "30": "shouldn't leave — оставлять сумку на траве не стоит."
     },
     "why": "Не стоит — то, что идёт после *shouldn't*. После *should* — хорошие советы.",
     "retry": {
      "task": "Нажми на все действия, которые делать НЕ стоит.",
      "text": "Our eco club has some tips for you. You shouldn't waste paper. You should use both sides of every sheet. You shouldn't buy drinks in plastic bottles. You should carry a reusable bottle.",
      "ok": [
       10,
       22
      ],
      "notes": {
       "10": "shouldn't waste — тратить бумагу зря не стоит.",
       "14": "should use — использовать обе стороны листа *стоит*.",
       "22": "shouldn't buy — покупать напитки в пластике не стоит.",
       "29": "should carry — носить с собой многоразовую бутылку *стоит*."
      },
      "why": "Не стоит — то, что идёт после *shouldn't*. После *should* — хорошие советы."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери совет",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + *should / shouldn't* + глагол как в словаре + остальное.",
   "items": [
    {
     "ru": "Тебе стоит ездить в школу на велосипеде.",
     "words": [
      "you",
      "should",
      "cycle",
      "to",
      "school"
     ],
     "extra": [
      "cycles"
     ],
     "answer": "You should cycle to school.",
     "why": "*should* + глагол как в словаре: should cycle.",
     "extraWhy": {
      "cycles": "После should — без -s: cycle."
     },
     "other": "You + should + cycle + куда.",
     "retry": {
      "ru": "Тебе стоит ходить на работу пешком.",
      "words": [
       "you",
       "should",
       "walk",
       "to",
       "work"
      ],
      "extra": [
       "walks"
      ],
      "answer": "You should walk to work.",
      "why": "*should* + глагол как в словаре: should walk.",
      "extraWhy": {
       "walks": "После should — без -s: walk."
      },
      "other": "You + should + walk + куда."
     }
    },
    {
     "ru": "Нам не стоит тратить так много воды.",
     "words": [
      "we",
      "shouldn't",
      "waste",
      "so",
      "much",
      "water"
     ],
     "extra": [
      "to"
     ],
     "answer": "We shouldn't waste so much water.",
     "why": "*shouldn't* + глагол без to.",
     "extraWhy": {
      "to": "После shouldn't — без to."
     },
     "other": "We + shouldn't + waste + что.",
     "retry": {
      "ru": "Людям не стоит выбрасывать так много еды.",
      "words": [
       "people",
       "shouldn't",
       "throw",
       "away",
       "so",
       "much",
       "food"
      ],
      "extra": [
       "to"
      ],
      "answer": "People shouldn't throw away so much food.",
      "alt": [
       "People shouldn't throw so much food away."
      ],
      "why": "*shouldn't* + глагол без to.",
      "extraWhy": {
       "to": "После shouldn't — без to."
      },
      "other": "People + shouldn't + throw away + что."
     }
    },
    {
     "ru": "Ей стоит выключать компьютер на ночь.",
     "words": [
      "she",
      "should",
      "switch",
      "off",
      "her",
      "computer",
      "at",
      "night"
     ],
     "extra": [
      "shoulds"
     ],
     "answer": "She should switch off her computer at night.",
     "alt": [
      "She should switch her computer off at night."
     ],
     "why": "*should* одинаков для всех: she should switch off.",
     "extraWhy": {
      "shoulds": "У should нет -s, даже с she."
     },
     "other": "She + should + switch off + что + когда.",
     "retry": {
      "ru": "Ему стоит сдавать старые газеты в переработку.",
      "words": [
       "he",
       "should",
       "recycle",
       "his",
       "old",
       "newspapers"
      ],
      "extra": [
       "shoulds"
      ],
      "answer": "He should recycle his old newspapers.",
      "why": "*should* одинаков для всех: he should recycle.",
      "extraWhy": {
       "shoulds": "У should нет -s, даже с he."
      },
      "other": "He + should + recycle + что."
     }
    }
   ]
  }
 ]
};
