/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-mustnt-cant",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "can (permission/request)",
 "title": "mustn't или can't?",
 "memo": {
  "rule": "*mustn't* и *can't* оба могут значить «нельзя». Но у *can't* есть ещё значение «не умею», а у *mustn't* его нет.",
  "table": {
   "head": [
    "",
    "{r:mustn't}",
    "{r:can't}"
   ],
   "rows": [
    [
     "*Нельзя*\n(запрет)",
     "{g:да}\nYou {r:mustn't} run here.\nЗдесь нельзя бегать.",
     "{g:да}\nYou {r:can't} run here.\nЗдесь нельзя бегать."
    ],
    [
     "*Не умею*",
     "{r:нет}",
     "{g:да}\nI {r:can't} ski.\nЯ не умею кататься на лыжах."
    ],
    [
     "*Форма*",
     "{r:mustn't} + глагол\nбез to, без -s",
     "{r:can't} + глагол\nбез to, без -s"
    ]
   ]
  },
  "tables": [
   {
    "title": "Не путай",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:must}\nобязан",
      "You {g:must} wear a helmet.\nТы должен надеть шлем."
     ],
     [
      "{r:mustn't}\nнельзя",
      "You {r:mustn't} ride without a helmet.\nБез шлема ездить нельзя."
     ],
     [
      "{p:Can I …?}\nможно мне?",
      "{p:Can I} go to the sea? — No, you can't.\nМожно мне на море? — Нет, нельзя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Penguins mustn't fly.",
    "good": "Penguins can't fly.",
    "why": "Пингвины *не умеют* летать — это только *can't*."
   },
   {
    "bad": "You mustn't to swim here.",
    "good": "You mustn't swim here.",
    "why": "После mustn't и can't — глагол без *to*."
   },
   {
    "bad": "He mustn't plays here.",
    "good": "He mustn't play here.",
    "why": "С he / she тоже без *-s*: he mustn't *play*."
   }
  ],
  "remember": "Запрет — можно и {r:mustn't}, и {r:can't}. «Не умею» — только {r:can't}.",
  "note": "*mustn't* звучит строже, как приказ: так часто говорят родители и учителя. *can't* — спокойнее, просто «не разрешено».",
  "examples": [
   {
    "en": "Look at the sign! You mustn't swim here.",
    "ru": "Посмотри на знак! Здесь нельзя плавать."
   },
   {
    "en": "You can't take photos in the museum.",
    "ru": "В музее нельзя фотографировать."
   },
   {
    "en": "My little brother can't swim. He's only four.",
    "ru": "Мой младший брат не умеет плавать. Ему всего четыре."
   },
   {
    "en": "You mustn't play with matches!",
    "ru": "Нельзя играть со спичками!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "can't, mustn't или оба?",
   "say": "Что можно поставить на место пропуска?",
   "hint": "Это запрет («нельзя»)? Тогда подходят оба. Это «не умеет»? Тогда только *can't*.",
   "items": [
    {
     "q": "Look at the sign: NO SWIMMING. You ___ swim here.",
     "opts": [
      {
       "t": "подходят оба",
       "ok": true,
       "why": "Это запрет («здесь нельзя плавать»), а запрет можно сказать и *mustn't*, и *can't*.",
       "fill": "mustn't / can't"
      },
      {
       "t": "can't",
       "why": "*can't* подходит, но не только он: это запрет, а запрет можно сказать и *mustn't*. Верно — подходят оба."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* подходит, но не только он: это запрет, а запрет можно сказать и *can't*. Верно — подходят оба."
      }
     ],
     "retry": {
      "q": "Mum says: “You ___ play with matches! It's dangerous!”",
      "opts": [
       {
        "t": "подходят оба",
        "ok": true,
        "why": "Это запрет («нельзя играть со спичками»), а запрет можно сказать и *mustn't*, и *can't*.",
        "fill": "mustn't / can't"
       },
       {
        "t": "can't",
        "why": "*can't* подходит, но не только он: это запрет, а запрет можно сказать и *mustn't*. Верно — подходят оба."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* подходит, но не только он: это запрет, а запрет можно сказать и *can't*. Верно — подходят оба."
       }
      ]
     }
    },
    {
     "q": "My little sister is two. She ___ read.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Здесь не запрет, а «не умеет читать» — это только *can't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — только «нельзя». А здесь «не умеет читать» — нужно *can't*."
      },
      {
       "t": "подходят оба",
       "why": "Здесь не запрет, а «не умеет читать». Так говорят только с *can't*: mustn't не подходит.",
       "fill": "mustn't / can't"
      }
     ],
     "retry": {
      "q": "Penguins are birds, but they ___ fly.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Здесь не запрет, а «не умеют летать» — это только *can't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — только «нельзя». А здесь «не умеют летать» — нужно *can't*."
       },
       {
        "t": "подходят оба",
        "why": "Здесь не запрет, а «не умеют летать». Так говорят только с *can't*: mustn't не подходит.",
        "fill": "mustn't / can't"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что значит can't?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Подставь по-русски «нельзя» и «не умеет» — что подходит по смыслу?",
   "items": [
    {
     "cols": [
      "*can't* = нельзя\n(можно сказать mustn't)",
      "*can't* = не умеет\n(mustn't не подходит)"
     ],
     "why": "Запрет — *can't* или *mustn't*. «Не умеет» — только *can't*.",
     "cards": [
      {
       "t": "You can't camp here.",
       "c": 0,
       "why": "Запрет: «здесь нельзя ставить палатку». Можно сказать и *mustn't*."
      },
      {
       "t": "You can't take photos in the museum.",
       "c": 0,
       "why": "Запрет: «в музее нельзя фотографировать». Можно сказать и *mustn't*."
      },
      {
       "t": "You can't run near the pool.",
       "c": 0,
       "why": "Запрет: «у бассейна нельзя бегать». Можно сказать и *mustn't*."
      },
      {
       "t": "My grandad can't use a computer.",
       "c": 1,
       "why": "Не запрет, а «дедушка не умеет пользоваться компьютером» — только *can't*."
      },
      {
       "t": "Tom can't ski.",
       "c": 1,
       "why": "Не запрет, а «Том не умеет кататься на лыжах» — только *can't*."
      },
      {
       "t": "Our baby can't walk yet.",
       "c": 1,
       "why": "Не запрет, а «малыш ещё не умеет ходить» — только *can't*."
      }
     ],
     "retry": {
      "cols": [
       "*can't* = нельзя\n(можно сказать mustn't)",
       "*can't* = не умеет\n(mustn't не подходит)"
      ],
      "why": "Запрет — *can't* или *mustn't*. «Не умеет» — только *can't*.",
      "cards": [
       {
        "t": "You can't feed the animals.",
        "c": 0,
        "why": "Запрет: «кормить животных нельзя». Можно сказать и *mustn't*."
       },
       {
        "t": "You can't play football in the garden.",
        "c": 0,
        "why": "Запрет: «в саду нельзя играть в футбол». Можно сказать и *mustn't*."
       },
       {
        "t": "You can't use your phone in class.",
        "c": 0,
        "why": "Запрет: «на уроке нельзя пользоваться телефоном». Можно сказать и *mustn't*."
       },
       {
        "t": "My mum can't drive.",
        "c": 1,
        "why": "Не запрет, а «мама не умеет водить машину» — только *can't*."
       },
       {
        "t": "Kate can't dive.",
        "c": 1,
        "why": "Не запрет, а «Кейт не умеет нырять» — только *can't*."
       },
       {
        "t": "Fish can't walk.",
        "c": 1,
        "why": "Не запрет, а «рыбы не умеют ходить» — только *can't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На пляже",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "Нельзя — *mustn't*. Не умеет — *can't*. После них глагол без to.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mum"
     ],
     "scene": "Люси с мамой и младшим братом Беном отдыхают на море.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, ___ I go into the sea with Ben?",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Просим разрешения — *Can I…?* «Можно мне…?»"
        },
        {
         "t": "must",
         "why": "*Must I…?* — «Я обязана…?». А Люси спрашивает разрешения: *Can I…?*"
        },
        {
         "t": "mustn't",
         "why": "Разрешения так не спрашивают. Нужно *Can I…?* — «Можно мне…?»"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, but you ___ swim far. It's dangerous.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Мама запрещает: «нельзя заплывать далеко» — *mustn't swim far*."
        },
        {
         "t": "must",
         "why": "*must* — «обязана, должна». А мама запрещает: *mustn't*."
        },
        {
         "t": "don't must",
         "why": "Отрицание — одно слово *mustn't* (must not), без don't."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Ben ___ swim very well, you know. He's only six.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Бен не умеет хорошо плавать — это только *can't*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — только «нельзя». А тут «не умеет» — *can't*."
        },
        {
         "t": "doesn't can",
         "why": "Отрицание — одно слово *can't*, без doesn't."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then he ___ go into deep water!",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Запрет: «ему нельзя заходить на глубину» — *mustn't go*. Глагол без to."
        },
        {
         "t": "mustn't to",
         "why": "После mustn't глагол идёт без *to*: *mustn't go*."
        },
        {
         "t": "doesn't must",
         "why": "Отрицание — одно слово *mustn't*, без doesn't."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry, Mum. We can play on the beach."
      }
     ],
     "why": "Запрет — *mustn't* (или can't). «Не умеет» — только *can't*. Разрешение просим так: *Can I…?*",
     "retry": {
      "names": [
       "Max",
       "Dad"
      ],
      "scene": "Макс с папой и младшей сестрой Эммой приехали на озеро.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ I take the boat with Emma?",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Просим разрешения — *Can I…?* «Можно мне…?»"
         },
         {
          "t": "must",
          "why": "*Must I…?* — «Я обязан…?». А Макс спрашивает разрешения: *Can I…?*"
         },
         {
          "t": "mustn't",
          "why": "Разрешения так не спрашивают. Нужно *Can I…?* — «Можно мне…?»"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but you ___ go far from the beach.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Папа запрещает: «нельзя уплывать далеко» — *mustn't go far*."
         },
         {
          "t": "must",
          "why": "*must* — «обязан, должен». А папа запрещает: *mustn't*."
         },
         {
          "t": "don't must",
          "why": "Отрицание — одно слово *mustn't* (must not), без don't."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Emma ___ row, you know. She's only five.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Эмма не умеет грести — это только *can't*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — только «нельзя». А тут «не умеет» — *can't*."
         },
         {
          "t": "doesn't can",
          "why": "Отрицание — одно слово *can't*, без doesn't."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then she ___ row the boat!",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Запрет: «ей нельзя грести» — *mustn't row*. Глагол без to."
         },
         {
          "t": "mustn't to",
          "why": "После mustn't глагол идёт без *to*: *mustn't row*."
         },
         {
          "t": "doesn't must",
          "why": "Отрицание — одно слово *mustn't*, без doesn't."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry, Dad. I can row!"
       }
      ],
      "why": "Запрет — *mustn't* (или can't). «Не умеет» — только *can't*. Разрешение просим так: *Can I…?*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши can't или mustn't",
   "say": "Впиши одно слово.",
   "hint": "Запрет — подходят оба слова, впиши любое. «Не умеет» — только *can't*.",
   "items": [
    {
     "q": "You ___ use your phone in the exam.",
     "answers": [
      "mustn't",
      "can't",
      "must not",
      "cannot",
      "can not"
     ],
     "why": "Это запрет: на экзамене телефоном пользоваться нельзя — *mustn't* или *can't*.",
     "wrong": [
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "Запрет — *mustn't* или *can't*, не don't."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* — «должен», а тут запрет «нельзя»: *mustn't* или *can't*."
      }
     ],
     "other": "Здесь запрет — впиши mustn't или can't.",
     "retry": {
      "q": "Shh! You ___ talk in the library.",
      "answers": [
       "mustn't",
       "can't",
       "must not",
       "cannot",
       "can not"
      ],
      "why": "Это запрет: в библиотеке разговаривать нельзя — *mustn't* или *can't*.",
      "wrong": [
       {
        "a": [
         "don't",
         "do not"
        ],
        "why": "Запрет — *mustn't* или *can't*, не don't."
       },
       {
        "a": [
         "must"
        ],
        "why": "*must* — «должен», а тут запрет «нельзя»: *mustn't* или *can't*."
       }
      ],
      "other": "Здесь запрет — впиши mustn't или can't."
     }
    },
    {
     "q": "My dad ___ cook. He always burns the food!",
     "answers": [
      "can't",
      "cannot",
      "can not"
     ],
     "why": "Папа *не умеет* готовить — только *can't*.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "Здесь не запрет, а «не умеет готовить» — так говорят только с *can't*."
      },
      {
       "a": [
        "don't",
        "doesn't"
       ],
       "why": "«Не умеет» — это *can't*, без don't / doesn't."
      }
     ],
     "other": "Здесь речь об умении — какое слово подходит?",
     "retry": {
      "q": "I ___ ski, but I want to learn.",
      "answers": [
       "can't",
       "cannot",
       "can not"
      ],
      "why": "Я *не умею* кататься на лыжах — только *can't*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "Здесь не запрет, а «не умею кататься» — так говорят только с *can't*."
       },
       {
        "a": [
         "don't",
         "doesn't"
        ],
        "why": "«Не умеет» — это *can't*, без don't / doesn't."
       }
      ],
      "other": "Здесь речь об умении — какое слово подходит?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "can't = не умеет",
   "hint": "Подставь «не умеет» и «нельзя» — что подходит по смыслу?",
   "items": [
    {
     "task": "Нажми на все can't, которые значат «не умеет / не умею».",
     "text": "My little brother can't swim, and I can't dive. At our hotel you can't play football near the pool. And you can't eat in the pool!",
     "ok": [
      3,
      7
     ],
     "notes": {
      "13": "Здесь *can't* — «нельзя» (правило), можно сказать и mustn't.",
      "21": "Здесь *can't* — «нельзя» (правило), можно сказать и mustn't."
     },
     "why": "Брат не умеет плавать, я не умею нырять — *can't* = «не умею». В отеле нельзя играть и есть в бассейне — *can't* = «нельзя».",
     "retry": {
      "task": "Нажми на все can't, которые значат «не умеет / не умею».",
      "text": "Grandma can't use a computer, and my cousin can't ride a bike. In the museum you can't touch the pictures. And you can't take photos!",
      "ok": [
       1,
       8
      ],
      "notes": {
       "16": "Здесь *can't* — «нельзя» (правило), можно сказать и mustn't.",
       "22": "Здесь *can't* — «нельзя» (правило), можно сказать и mustn't."
      },
      "why": "Бабушка не умеет пользоваться компьютером, кузен не умеет кататься на велосипеде — *can't* = «не умеет». В музее нельзя трогать и фотографировать — *can't* = «нельзя»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение целиком.",
   "hint": "Запрет: *mustn't* = *can't*. Глагол после них не меняется: без to, без -s.",
   "items": [
    {
     "src": "You can't feed the animals at the zoo.",
     "task": "Перепиши запрет с mustn't.",
     "answers": [
      "You mustn't feed the animals at the zoo.",
      "You must not feed the animals at the zoo."
     ],
     "why": "Запрет можно сказать и так: *You mustn't feed the animals at the zoo.*",
     "wrong": [
      {
       "a": [
        "You mustn't to feed the animals at the zoo."
       ],
       "why": "После mustn't глагол без *to*: *You mustn't feed the animals at the zoo.*"
      },
      {
       "a": [
        "You don't must feed the animals at the zoo."
       ],
       "why": "Отрицание — одно слово *mustn't*: *You mustn't feed the animals at the zoo.*"
      },
      {
       "a": [
        "You must feed the animals at the zoo."
       ],
       "why": "*must* — «должен», смысл стал обратный. Запрет — *mustn't*: *You mustn't feed the animals at the zoo.*"
      }
     ],
     "other": "Замени can't на mustn't, остальное не меняй.",
     "retry": {
      "src": "You can't run in the corridor.",
      "task": "Перепиши запрет с mustn't.",
      "answers": [
       "You mustn't run in the corridor.",
       "You must not run in the corridor."
      ],
      "why": "Запрет можно сказать и так: *You mustn't run in the corridor.*",
      "wrong": [
       {
        "a": [
         "You mustn't to run in the corridor."
        ],
        "why": "После mustn't глагол без *to*: *You mustn't run in the corridor.*"
       },
       {
        "a": [
         "You don't must run in the corridor."
        ],
        "why": "Отрицание — одно слово *mustn't*: *You mustn't run in the corridor.*"
       },
       {
        "a": [
         "You must run in the corridor."
        ],
        "why": "*must* — «должен», смысл стал обратный. Запрет — *mustn't*: *You mustn't run in the corridor.*"
       }
      ],
      "other": "Замени can't на mustn't, остальное не меняй."
     }
    },
    {
     "src": "You mustn't swim in this lake.",
     "task": "Перепиши запрет с can't.",
     "answers": [
      "You can't swim in this lake.",
      "You cannot swim in this lake."
     ],
     "why": "Запрет можно сказать и так: *You can't swim in this lake.*",
     "wrong": [
      {
       "a": [
        "You can't to swim in this lake."
       ],
       "why": "После can't глагол без *to*: *You can't swim in this lake.*"
      },
      {
       "a": [
        "You don't can swim in this lake."
       ],
       "why": "Отрицание — одно слово *can't*: *You can't swim in this lake.*"
      },
      {
       "a": [
        "You can swim in this lake."
       ],
       "why": "*can* — «можно», смысл стал обратный. Запрет — *can't*: *You can't swim in this lake.*"
      }
     ],
     "other": "Замени mustn't на can't, остальное не меняй.",
     "retry": {
      "src": "You mustn't take photos here.",
      "task": "Перепиши запрет с can't.",
      "answers": [
       "You can't take photos here.",
       "You cannot take photos here."
      ],
      "why": "Запрет можно сказать и так: *You can't take photos here.*",
      "wrong": [
       {
        "a": [
         "You can't to take photos here."
        ],
        "why": "После can't глагол без *to*: *You can't take photos here.*"
       },
       {
        "a": [
         "You don't can take photos here."
        ],
        "why": "Отрицание — одно слово *can't*: *You can't take photos here.*"
       },
       {
        "a": [
         "You can take photos here."
        ],
        "why": "*can* — «можно», смысл стал обратный. Запрет — *can't*: *You can't take photos here.*"
       }
      ],
      "other": "Замени mustn't на can't, остальное не меняй."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Можно заменить на mustn't?",
   "hint": "Если can't = «нельзя» — можно заменить на mustn't. Если can't = «не умеет» — нельзя.",
   "items": [
    {
     "q": "Можно ли сказать здесь *mustn't* вместо can't, чтобы смысл не изменился?",
     "labels": [
      "Можно",
      "Нельзя"
     ],
     "rows": [
      {
       "s": "You can't park here.",
       "ok": true,
       "why": "Это запрет («здесь нельзя парковаться») — можно сказать *You mustn't park here.*",
       "brief": "запрет → можно."
      },
      {
       "s": "My grandpa can't dance.",
       "ok": false,
       "why": "Дедушка *не умеет* танцевать — это не запрет. mustn't здесь не подходит.",
       "brief": "не умеет → нельзя."
      },
      {
       "s": "You can't eat in the classroom.",
       "ok": true,
       "why": "Это запрет — можно сказать *You mustn't eat in the classroom.*",
       "brief": "запрет → можно."
      },
      {
       "s": "Cats can't fly.",
       "ok": false,
       "why": "Кошки *не умеют* летать — это не запрет. mustn't не подходит.",
       "brief": "не умеют → нельзя."
      },
      {
       "s": "You can't touch the paintings.",
       "ok": true,
       "why": "Это запрет — можно сказать *You mustn't touch the paintings.*",
       "brief": "запрет → можно."
      },
      {
       "s": "Baby Sam can't walk yet.",
       "ok": false,
       "why": "Малыш Сэм ещё *не умеет* ходить — это не запрет. mustn't не подходит.",
       "brief": "не умеет → нельзя."
      }
     ],
     "why": "can't = «нельзя» → можно заменить на mustn't. can't = «не умеет» → нельзя.",
     "retry": {
      "q": "Можно ли сказать здесь *mustn't* вместо can't, чтобы смысл не изменился?",
      "labels": [
       "Можно",
       "Нельзя"
      ],
      "rows": [
       {
        "s": "Look at the sign! You can't swim in the river.",
        "ok": true,
        "why": "Это запрет — можно сказать *You mustn't swim in the river.*",
        "brief": "запрет → можно."
       },
       {
        "s": "My little brother can't write.",
        "ok": false,
        "why": "Брат *не умеет* писать — это не запрет. mustn't не подходит.",
        "brief": "не умеет → нельзя."
       },
       {
        "s": "You can't shout in the hospital.",
        "ok": true,
        "why": "Это запрет — можно сказать *You mustn't shout in the hospital.*",
        "brief": "запрет → можно."
       },
       {
        "s": "Elephants can't jump.",
        "ok": false,
        "why": "Слоны *не умеют* прыгать — это не запрет. mustn't не подходит.",
        "brief": "не умеют → нельзя."
       },
       {
        "s": "You can't bring dogs into the shop.",
        "ok": true,
        "why": "Это запрет — можно сказать *You mustn't bring dogs into the shop.*",
        "brief": "запрет → можно."
       },
       {
        "s": "I can't play the guitar.",
        "ok": false,
        "why": "Я *не умею* играть на гитаре — это не запрет. mustn't не подходит.",
        "brief": "не умею → нельзя."
       }
      ],
      "why": "can't = «нельзя» → можно заменить на mustn't. can't = «не умеет» → нельзя."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Запрет — *mustn't* + глагол. «Не умеет» — *can't* + глагол. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Тебе нельзя гулять одному ночью.",
     "words": [
      "you",
      "mustn't",
      "go",
      "out",
      "alone",
      "at",
      "night"
     ],
     "extra": [
      "to"
     ],
     "answer": "You mustn't go out alone at night.",
     "why": "Запрет: *You mustn't + глагол.*",
     "wrong": [
      {
       "a": "mustn't you go out alone at night",
       "why": "Это вопрос, а нужен запрет: *You mustn't go out…*"
      }
     ],
     "extraWhy": {
      "to": "После mustn't глагол без to: *mustn't go*."
     },
     "retry": {
      "ru": "В библиотеке нельзя кричать.",
      "words": [
       "you",
       "mustn't",
       "shout",
       "in",
       "the",
       "library"
      ],
      "extra": [
       "to"
      ],
      "answer": "You mustn't shout in the library.",
      "why": "Запрет: *You mustn't + глагол.*",
      "wrong": [
       {
        "a": "mustn't you shout in the library",
        "why": "Это вопрос, а нужен запрет: *You mustn't shout…*"
       }
      ],
      "extraWhy": {
       "to": "После mustn't глагол без to: *mustn't shout*."
      }
     },
     "alt": [
      "You mustn't go out at night alone."
     ]
    },
    {
     "ru": "Мой брат не умеет кататься на лыжах.",
     "words": [
      "my",
      "brother",
      "can't",
      "ski"
     ],
     "extra": [
      "mustn't"
     ],
     "answer": "My brother can't ski.",
     "why": "«Не умеет» — только *can't*: *My brother can't ski.*",
     "wrong": [
      {
       "a": "can't my brother ski",
       "why": "Это вопрос «Разве брат не умеет?». Нужно утверждение: *My brother can't ski.*"
      }
     ],
     "extraWhy": {
      "mustn't": "*mustn't* — «нельзя». А брат *не умеет* — нужно can't."
     },
     "retry": {
      "ru": "Моя бабушка не умеет плавать.",
      "words": [
       "my",
       "grandma",
       "can't",
       "swim"
      ],
      "extra": [
       "mustn't"
      ],
      "answer": "My grandma can't swim.",
      "why": "«Не умеет» — только *can't*: *My grandma can't swim.*",
      "wrong": [
       {
        "a": "can't my grandma swim",
        "why": "Это вопрос «Разве бабушка не умеет?». Нужно утверждение: *My grandma can't swim.*"
       }
      ],
      "extraWhy": {
       "mustn't": "*mustn't* — «нельзя». А бабушка *не умеет* — нужно can't."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "«Не умеет» — только *can't*. После mustn't / can't глагол без -s.",
   "items": [
    {
     "s": "Tom is only three. He mustn't read.",
     "bad": 5,
     "fix": [
      "can't",
      "cannot"
     ],
     "opts": [
      "can't",
      "must",
      "doesn't"
     ],
     "why": "Тому три года — он *не умеет* читать. Это *can't*, а не запрет.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «должен». А Том не умеет читать: *can't*."
      },
      {
       "a": [
        "doesn't"
       ],
       "why": "«He doesn't read» — «он не читает». А мысль — «не умеет»: *can't*."
      }
     ],
     "pick": {
      "6": "*read* — верно: после can't / mustn't глагол без изменений. Ошибка в другом слове."
     },
     "retry": {
      "s": "Penguins are birds, but they mustn't fly.",
      "bad": 5,
      "fix": [
       "can't",
       "cannot"
      ],
      "opts": [
       "can't",
       "must",
       "don't"
      ],
      "why": "Пингвины *не умеют* летать — это *can't*, а не запрет.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «должны». А пингвины не умеют летать: *can't*."
       },
       {
        "a": [
         "don't"
        ],
        "why": "«they don't fly» — «они не летают». А мысль — «не умеют»: *can't*."
       }
      ],
      "pick": {
       "6": "*fly* — верно. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "You mustn't plays ball games here.",
     "bad": 2,
     "fix": [
      "play"
     ],
     "opts": [
      "play",
      "playing",
      "to play"
     ],
     "why": "После mustn't — глагол в начальной форме: *mustn't play*.",
     "wrong": [
      {
       "a": [
        "playing"
       ],
       "why": "После mustn't не бывает -ing: *mustn't play*."
      },
      {
       "a": [
        "to play"
       ],
       "why": "После mustn't глагол без to: *mustn't play*."
      }
     ],
     "pick": {
      "1": "*mustn't* — верно: это запрет. Ошибка в другом слове."
     },
     "retry": {
      "s": "Kate mustn't eats sweets before dinner.",
      "bad": 2,
      "fix": [
       "eat"
      ],
      "opts": [
       "eat",
       "eating",
       "to eat"
      ],
      "why": "После mustn't — глагол в начальной форме, даже с she: *Kate mustn't eat*.",
      "wrong": [
       {
        "a": [
         "eating"
        ],
        "why": "После mustn't не бывает -ing: *mustn't eat*."
       },
       {
        "a": [
         "to eat"
        ],
        "why": "После mustn't глагол без to: *mustn't eat*."
       }
      ],
      "pick": {
       "1": "*mustn't* — верно: это запрет. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*mustn't* и *can't* — «нельзя». А *must* — «должен, обязан».",
   "items": [
    {
     "q": "Три предложения — запреты. Какое лишнее?",
     "cards": [
      {
       "t": "You mustn't run here.",
       "why": "«Здесь нельзя бегать» — запрет. Подходит."
      },
      {
       "t": "You can't swim here.",
       "why": "«Здесь нельзя плавать» — запрет. Подходит."
      },
      {
       "t": "You mustn't touch it.",
       "why": "«Это нельзя трогать» — запрет. Подходит."
      },
      {
       "t": "You must wear a helmet.",
       "ok": true,
       "why": "*must* — «должен»: «Ты должен надеть шлем». Это не запрет, а обязанность — лишнее."
      }
     ],
     "why": "mustn't / can't — «нельзя». must — «должен».",
     "retry": {
      "q": "Три предложения — запреты. Какое лишнее?",
      "cards": [
       {
        "t": "You can't park here.",
        "why": "«Здесь нельзя парковаться» — запрет. Подходит."
       },
       {
        "t": "You mustn't feed the bears.",
        "why": "«Медведей кормить нельзя» — запрет. Подходит."
       },
       {
        "t": "You can't take photos.",
        "why": "«Фотографировать нельзя» — запрет. Подходит."
       },
       {
        "t": "You must be quiet.",
        "ok": true,
        "why": "*must* — «должен»: «Ты должен вести себя тихо». Это не запрет, а обязанность — лишнее."
       }
      ],
      "why": "mustn't / can't — «нельзя». must — «должен»."
     }
    }
   ]
  }
 ]
};
