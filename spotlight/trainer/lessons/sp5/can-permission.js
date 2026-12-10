/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-can-permission",
 "grade": 5,
 "group": "10+",
 "module": "Module 10 · Holidays",
 "topic": "can (permission/request)",
 "title": "Can I go? You can't swim here.",
 "video": "10+/Can, can't - permission and possibility+holiday travel rules.mp4",
 "memo": {
  "rule": "*Can I …?* — так спрашивают разрешения: «Можно мне…?». *You can't …* — так говорят о запрете: «Здесь нельзя…».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{p:Можно мне?}",
     "{p:Can} I + глагол?",
     "{p:Can} I {b:go} out?\nМожно мне погулять?"
    ],
    [
     "{g:Да, можно}",
     "Yes, you {g:can}.",
     "Yes, you {g:can}. / Sure.\nДа, можно. / Конечно."
    ],
    [
     "{r:Нет, нельзя}",
     "No, you {r:can't}.",
     "No, you {r:can't}. Sorry.\nНет, нельзя. Извини."
    ],
    [
     "{r:Запрет}",
     "You {r:can't} + глагол",
     "You {r:can't} {b:swim} here.\nЗдесь нельзя плавать."
    ],
    [
     "{g:Разрешение}",
     "You {g:can} + глагол",
     "You {g:can} {b:camp} here.\nЗдесь можно ставить палатку."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Can I to go out?",
    "good": "Can I go out?",
    "why": "После *can* — глагол без *to*."
   },
   {
    "bad": "Do I can use your pen?",
    "good": "Can I use your pen?",
    "why": "*do* с can не нужен: *Can* просто встаёт в начало."
   },
   {
    "bad": "— Can I sit here? — Yes, I can.",
    "good": "— Can I sit here? — Yes, you can.",
    "why": "Спросили «можно мне?» — отвечаем «тебе можно»: *you can*."
   }
  ],
  "remember": "Спрашиваем разрешения — {p:Can} I …? Запрещаем — You {r:can't} … После can / can't глагол всегда в начальной форме: без *to* и без *-s*.",
  "note": "Чтобы было вежливее, добавь *please*: Can I use your phone, please? Ответить «да» можно и коротко: *Sure.* / *Of course.*",
  "examples": [
   {
    "en": "Mum, can I go to the beach with Kate?",
    "ru": "Мам, можно мне пойти на пляж с Кейт?"
   },
   {
    "en": "Yes, you can. But you can't swim far.",
    "ru": "Да, можно. Но далеко заплывать нельзя."
   },
   {
    "en": "Look at the sign! You can't camp here.",
    "ru": "Посмотри на знак! Здесь нельзя ставить палатку."
   },
   {
    "en": "Can I sit here? — Sure.",
    "ru": "Можно мне здесь сесть? — Конечно."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Спроси разрешения",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "Спрашиваем разрешения: сначала *Can*, потом *I*, потом глагол без to. Отвечаем про собеседника: *you*.",
   "items": [
    {
     "q": "Mum, ___ go to the beach with Kate?",
     "opts": [
      {
       "t": "can I",
       "ok": true,
       "why": "Спрашиваем разрешения: *Can I + глагол?* — «Можно мне пойти на пляж?»"
      },
      {
       "t": "I can",
       "why": "Так получится не вопрос, а «я могу». В вопросе *can* стоит перед I: *can I …?*"
      },
      {
       "t": "do I can",
       "why": "С can вопрос строится без do: *can* просто встаёт перед I — *can I …?*"
      },
      {
       "t": "can I to",
       "why": "После can глагол идёт без *to*: *can I …?*"
      }
     ],
     "retry": {
      "q": "Dad, ___ swim in the sea now?",
      "opts": [
       {
        "t": "can I",
        "ok": true,
        "why": "Спрашиваем разрешения: *Can I + глагол?* — «Можно мне сейчас поплавать в море?»"
       },
       {
        "t": "I can",
        "why": "Так получится не вопрос, а «я могу». В вопросе *can* стоит перед I: *can I …?*"
       },
       {
        "t": "do I can",
        "why": "С can вопрос строится без do: *can* просто встаёт перед I — *can I …?*"
       },
       {
        "t": "can I to",
        "why": "После can глагол идёт без *to*: *can I …?*"
       }
      ]
     }
    },
    {
     "q": "— Can I use your camera? — Yes, ___.",
     "opts": [
      {
       "t": "you can",
       "ok": true,
       "why": "Спросили «можно мне?» — отвечаем «да, тебе можно»: *Yes, you can.*"
      },
      {
       "t": "I can",
       "why": "Спросили «можно *мне*?», значит отвечаем про собеседника: «*тебе* можно» — *you can*."
      },
      {
       "t": "you do",
       "why": "Вопрос с can — и в кратком ответе can: *Yes, you can.*"
      }
     ],
     "retry": {
      "q": "— Can I open the window? — No, ___. It's cold.",
      "opts": [
       {
        "t": "you can't",
        "ok": true,
        "why": "Спросили «можно мне?» — отвечаем «нет, тебе нельзя»: *No, you can't.*"
       },
       {
        "t": "I can't",
        "why": "Спросили «можно *мне*?», значит отвечаем про собеседника: «*тебе* нельзя» — *you can't*."
       },
       {
        "t": "you don't",
        "why": "Вопрос с can — и в кратком ответе can: *No, you can't.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Знаки на отдыхе",
   "say": "Соедини знак и правило.",
   "hint": "NO + действие = «здесь нельзя…». По-английски: *You can't* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "NO SWIMMING",
       "r": "You can't swim here.",
       "why": "NO SWIMMING — плавать нельзя: *You can't swim here.*"
      },
      {
       "l": "NO FISHING",
       "r": "You can't fish here.",
       "why": "NO FISHING — рыбу ловить нельзя: *You can't fish here.*"
      },
      {
       "l": "NO CAMPING",
       "r": "You can't camp here.",
       "why": "NO CAMPING — ставить палатку нельзя: *You can't camp here.*"
      },
      {
       "l": "NO PHOTOS",
       "r": "You can't take photos here.",
       "why": "NO PHOTOS — фотографировать нельзя: *You can't take photos here.*"
      },
      {
       "l": "NO DOGS",
       "r": "You can't bring your dog here.",
       "why": "NO DOGS — приводить собаку нельзя: *You can't bring your dog here.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "NO FOOD",
        "r": "You can't eat here.",
        "why": "NO FOOD — есть нельзя: *You can't eat here.*"
       },
       {
        "l": "NO BIKES",
        "r": "You can't ride a bike here.",
        "why": "NO BIKES — кататься на велосипеде нельзя: *You can't ride a bike here.*"
       },
       {
        "l": "NO DIVING",
        "r": "You can't dive here.",
        "why": "NO DIVING — прыгать в воду нельзя: *You can't dive here.*"
       },
       {
        "l": "NO MOBILE PHONES",
        "r": "You can't use your phone here.",
        "why": "NO MOBILE PHONES — пользоваться телефоном нельзя: *You can't use your phone here.*"
       },
       {
        "l": "NO BALL GAMES",
        "r": "You can't play ball games here.",
        "why": "NO BALL GAMES — играть в мяч нельзя: *You can't play ball games here.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На кемпинге",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "Вопрос-разрешение: *Can I / Can we + глагол?* Запрет: *can't*. В ответе повторяем can: *you can / you can't*.",
   "items": [
    {
     "names": [
      "Ben",
      "Dad"
     ],
     "scene": "Бен с папой приехали в кемпинг у озера.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, ___ go fishing with Tom?",
       "opts": [
        {
         "t": "can I",
         "ok": true,
         "why": "Спрашиваем разрешения — *can I* + глагол: «можно мне…?»"
        },
        {
         "t": "I can",
         "why": "Так получится утверждение «я могу». В вопросе *can* идёт первым: *can I …?*"
        },
        {
         "t": "can I to",
         "why": "После can глагол идёт без *to*: *can I …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you can. But you ___ fish near the boats. Look at the sign!",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Знак запрещает — значит «нельзя»: *can't fish*."
        },
        {
         "t": "can",
         "why": "Посмотри на знак: у лодок ловить рыбу запрещено. Нужно «нельзя» — *can't*."
        },
        {
         "t": "don't can",
         "why": "Отрицание с can — одно слово *can't* (cannot), без don't."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And ___ swim in the lake after that?",
       "opts": [
        {
         "t": "can we",
         "ok": true,
         "why": "Спрашиваем разрешения — *can we* + глагол: «можно нам…?»"
        },
        {
         "t": "we can",
         "why": "Так получится утверждение «мы можем». В вопросе *can* идёт первым: *can we …?*"
        },
        {
         "t": "can we to",
         "why": "После can глагол идёт без *to*: *can we …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, ___. The water is very cold today.",
       "opts": [
        {
         "t": "you can't",
         "ok": true,
         "why": "Спросили «можно нам?» — отвечаем «вам нельзя»: *No, you can't.*"
        },
        {
         "t": "you don't",
         "why": "Вопрос с can — и в кратком ответе can: *No, you can't.*"
        },
        {
         "t": "we don't",
         "why": "Вопрос с can — значит и ответ с can: *No, you can't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Can we play football on the beach, then?"
      },
      {
       "who": 1,
       "t": "Yes, of course you can!"
      }
     ],
     "why": "Разрешения просим так: *Can I / Can we + глагол?* Запрет — *can't*. Короткий ответ: *Yes, you can. / No, you can't.*",
     "retry": {
      "names": [
       "Kate",
       "Mum"
      ],
      "scene": "Кейт с мамой отдыхают в отеле у моря.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, ___ go to the pool with Emma?",
        "opts": [
         {
          "t": "can I",
          "ok": true,
          "why": "Спрашиваем разрешения — *can I* + глагол: «можно мне…?»"
         },
         {
          "t": "I can",
          "why": "Так получится утверждение «я могу». В вопросе *can* идёт первым: *can I …?*"
         },
         {
          "t": "can I to",
          "why": "После can глагол идёт без *to*: *can I …?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you can. But you ___ jump into the water. Look at the sign!",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Знак запрещает — значит «нельзя»: *can't jump*."
         },
         {
          "t": "can",
          "why": "Посмотри на знак: прыгать в воду запрещено. Нужно «нельзя» — *can't*."
         },
         {
          "t": "don't can",
          "why": "Отрицание с can — одно слово *can't* (cannot), без don't."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And ___ have lunch by the pool?",
        "opts": [
         {
          "t": "can we",
          "ok": true,
          "why": "Спрашиваем разрешения — *can we* + глагол: «можно нам…?»"
         },
         {
          "t": "we can",
          "why": "Так получится утверждение «мы можем». В вопросе *can* идёт первым: *can we …?*"
         },
         {
          "t": "can we to",
          "why": "После can глагол идёт без *to*: *can we …?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, ___. Lunch is in the hotel restaurant.",
        "opts": [
         {
          "t": "you can't",
          "ok": true,
          "why": "Спросили «можно нам?» — отвечаем «вам нельзя»: *No, you can't.*"
         },
         {
          "t": "you don't",
          "why": "Вопрос с can — и в кратком ответе can: *No, you can't.*"
         },
         {
          "t": "we don't",
          "why": "Вопрос с can — значит и ответ с can: *No, you can't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Can we have ice cream by the pool, then?"
       },
       {
        "who": 1,
        "t": "Yes, of course you can!"
       }
      ],
      "why": "Разрешения просим так: *Can I / Can we + глагол?* Запрет — *can't*. Короткий ответ: *Yes, you can. / No, you can't.*"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что здесь нельзя?",
   "hint": "«Нельзя» — это *can't* + глагол. Ищи глагол сразу после can't; после can — то, что можно.",
   "items": [
    {
     "task": "Правила бассейна. Нажми на все действия (глаголы), которые здесь делать НЕЛЬЗЯ.",
     "text": "You can swim here from 9 to 6. You can't run near the pool. You can sit in the sun. You can't eat in the water. And you can't jump in!",
     "ok": [
      10,
      22,
      29
     ],
     "notes": {
      "2": "Перед *swim* стоит *can* — плавать можно.",
      "16": "Перед *sit* стоит *can* — сидеть на солнце можно."
     },
     "why": "Нельзя: *can't run, can't eat, can't jump*. Можно: *can swim, can sit*.",
     "retry": {
      "task": "Правила музея. Нажми на все действия (глаголы), которые здесь делать НЕЛЬЗЯ.",
      "text": "You can take photos in the museum. You can't touch the pictures. You can buy postcards in the shop. You can't eat in the rooms. And you can't run on the stairs!",
      "ok": [
       9,
       21,
       28
      ],
      "notes": {
       "2": "Перед *take* стоит *can* — фотографировать можно.",
       "14": "Перед *buy* стоит *can* — открытки покупать можно."
      },
      "why": "Нельзя: *can't touch, can't eat, can't run*. Можно: *can take, can buy*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "can или can't?",
   "say": "Впиши can, can't или Can.",
   "hint": "Разрешено — *can*, запрещено — *can't*. Просим разрешения — *Can I…?*",
   "items": [
    {
     "q": "Look at the sign: NO DOGS. You ___ bring your dog into the café.",
     "answers": [
      "can't",
      "cannot",
      "can not"
     ],
     "why": "Знак NO DOGS запрещает: *You can't bring your dog* — с собакой нельзя.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "Это запрет, значит нужно «нельзя» — *can't*."
      },
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "Так запрет тоже можно сказать, но в этом задании нужно *can* или *can't*: здесь *can't*."
      },
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "Отрицание с can — *can't*: «нельзя»; don't здесь не подходит."
      }
     ],
     "other": "Знак запрещает. Впиши can или can't.",
     "retry": {
      "q": "Look at the sign: NO PHOTOS. You ___ take pictures in this room.",
      "answers": [
       "can't",
       "cannot",
       "can not"
      ],
      "why": "Знак NO PHOTOS запрещает: *You can't take pictures* — фотографировать нельзя.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "Это запрет, значит нужно «нельзя» — *can't*."
       },
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "Так запрет тоже можно сказать, но в этом задании нужно *can* или *can't*: здесь *can't*."
       },
       {
        "a": [
         "don't",
         "do not"
        ],
        "why": "Отрицание с can — *can't*: «нельзя»; don't здесь не подходит."
       }
      ],
      "other": "Знак запрещает. Впиши can или can't."
     }
    },
    {
     "q": "This beach is great! You ___ swim here: the water is warm and clean.",
     "answers": [
      "can"
     ],
     "why": "Пляж хороший, вода чистая — плавать можно: *You can swim here.*",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "Здесь это разрешено, значит «можно» — *can*."
      }
     ],
     "other": "Здесь «можно» — впиши can или can't.",
     "retry": {
      "q": "It's a campsite, so you ___ put up your tent here.",
      "answers": [
       "can"
      ],
      "why": "Это кемпинг — палатку ставить можно: *you can put up your tent.*",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "Здесь это разрешено, значит «можно» — *can*."
       }
      ],
      "other": "Здесь «можно» — впиши can или can't."
     }
    },
    {
     "q": "— ___ I take your bike, Tom? — Yes, of course.",
     "answers": [
      "Can"
     ],
     "why": "Просим разрешения: *Can I take…?* — «Можно мне взять…?»",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "С can вопрос строится без do: *Can I …?*"
      },
      {
       "a": [
        "May",
        "Could"
       ],
       "why": "Так тоже можно вежливо спросить, но в этом задании нужно *can*: *Can I …?*"
      }
     ],
     "other": "Спрашиваем разрешения — какое слово ставим в начало вопроса?",
     "retry": {
      "q": "— ___ I watch TV now, Mum? — No, you can't. Do your homework first.",
      "answers": [
       "Can"
      ],
      "why": "Просим разрешения: *Can I watch…?* — «Можно мне посмотреть…?»",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "С can вопрос строится без do: *Can I …?*"
       },
       {
        "a": [
         "May",
         "Could"
        ],
        "why": "Так тоже можно вежливо спросить, но в этом задании нужно *can*: *Can I …?*"
       }
      ],
      "other": "Спрашиваем разрешения — какое слово ставим в начало вопроса?"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Спроси и объясни",
   "say": "Напиши предложение целиком.",
   "hint": "Разрешение: *Can I + глагол?* Запрет: *You can't + глагол*. После can — без to.",
   "items": [
    {
     "src": "I want to go to the cinema with Ann.",
     "task": "Спроси у мамы разрешения. Начни с Can I.",
     "answers": [
      "Can I go to the cinema with Ann?",
      "Can I go to the cinema with Ann, please?",
      "Please, can I go to the cinema with Ann?"
     ],
     "why": "Просим разрешения: *Can I + глагол?* — *Can I go to the cinema with Ann?*",
     "wrong": [
      {
       "a": [
        "Can I to go to the cinema with Ann?"
       ],
       "why": "После can глагол идёт без *to*: *Can I go to the cinema with Ann?*"
      },
      {
       "a": [
        "Do I can go to the cinema with Ann?"
       ],
       "why": "С can вопрос строится без do: *Can I go to the cinema with Ann?*"
      },
      {
       "a": [
        "I can go to the cinema with Ann?"
       ],
       "why": "В вопросе *can* стоит первым, перед I: *Can I go to the cinema with Ann?*"
      }
     ],
     "other": "Начни с Can I, затем глагол без to и остальные слова.",
     "retry": {
      "src": "I want to play computer games.",
      "task": "Спроси у папы разрешения. Начни с Can I.",
      "answers": [
       "Can I play computer games?",
       "Can I play computer games, please?",
       "Please, can I play computer games?"
      ],
      "why": "Просим разрешения: *Can I + глагол?* — *Can I play computer games?*",
      "wrong": [
       {
        "a": [
         "Can I to play computer games?"
        ],
        "why": "После can глагол идёт без *to*: *Can I play computer games?*"
       },
       {
        "a": [
         "Do I can play computer games?"
        ],
        "why": "С can вопрос строится без do: *Can I play computer games?*"
       },
       {
        "a": [
         "I can play computer games?"
        ],
        "why": "В вопросе *can* стоит первым, перед I: *Can I play computer games?*"
       }
      ],
      "other": "Начни с Can I, затем глагол без to и остальные слова."
     }
    },
    {
     "src": "NO SWIMMING",
     "task": "Объясни другу, что значит этот знак. Начни с You и используй can't.",
     "answers": [
      "You can't swim here.",
      "You cannot swim here."
     ],
     "why": "NO SWIMMING — «здесь нельзя плавать»: *You can't swim here.*",
     "wrong": [
      {
       "a": [
        "You don't swim here."
       ],
       "why": "Запрет с can: *You can't swim here.*"
      },
      {
       "a": [
        "You can't to swim here."
       ],
       "why": "После can't глагол идёт без *to*: *You can't swim here.*"
      },
      {
       "a": [
        "You mustn't swim here.",
        "You must not swim here."
       ],
       "why": "По смыслу верно, но в этом задании нужно *can't*: *You can't swim here.*"
      }
     ],
     "other": "Начни с You can't, затем глагол и here.",
     "retry": {
      "src": "NO CAMPING",
      "task": "Объясни другу, что значит этот знак. Начни с You и используй can't.",
      "answers": [
       "You can't camp here.",
       "You cannot camp here.",
       "You can't put up a tent here.",
       "You cannot put up a tent here.",
       "You can't put up tents here.",
       "You cannot put up tents here.",
       "You can't put up your tent here.",
       "You cannot put up your tent here."
      ],
      "why": "NO CAMPING — «здесь нельзя ставить палатку»: *You can't camp here.*",
      "wrong": [
       {
        "a": [
         "You don't camp here."
        ],
        "why": "Запрет с can: *You can't camp here.*"
       },
       {
        "a": [
         "You can't to camp here."
        ],
        "why": "После can't глагол идёт без *to*: *You can't camp here.*"
       },
       {
        "a": [
         "You mustn't camp here.",
         "You must not camp here."
        ],
        "why": "По смыслу верно, но в этом задании нужно *can't*: *You can't camp here.*"
       }
      ],
      "other": "Начни с You can't, затем глагол и here."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь: *can* в начале вопроса, после can / can't — глагол без to и без -s, в ответе — *you can / you can't*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Can I use your phone, please?",
       "ok": true,
       "why": "Всё верно: *Can I + глагол?*",
       "brief": "Can I + глагол — верно."
      },
      {
       "s": "Can I to open the window?",
       "ok": false,
       "why": "После can глагол без to: *Can I open the window?*",
       "brief": "без to: Can I open…"
      },
      {
       "s": "You can't play football here.",
       "ok": true,
       "why": "Всё верно: запрет — *can't* + глагол.",
       "brief": "can't + глагол — верно."
      },
      {
       "s": "Do I can go to the party?",
       "ok": false,
       "why": "С can вопрос строится без do: *Can I go to the party?*",
       "brief": "без do: Can I go…"
      },
      {
       "s": "— Can I swim here? — No, you can't.",
       "ok": true,
       "why": "Всё верно: спросили «можно мне?» — ответ «тебе нельзя»: *No, you can't.*",
       "brief": "ответ про собеседника — you."
      },
      {
       "s": "You can't parks here.",
       "ok": false,
       "why": "После can't глагол без -s: *You can't park here.*",
       "brief": "без -s: can't park."
      }
     ],
     "why": "Вопрос: *Can I + глагол?* Запрет: *can't + глагол*. Без to, без do, без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Can I sit next to you?",
        "ok": true,
        "why": "Всё верно: *Can I + глагол?*",
        "brief": "Can I + глагол — верно."
       },
       {
        "s": "Can I to take your pen?",
        "ok": false,
        "why": "После can глагол без to: *Can I take your pen?*",
        "brief": "без to: Can I take…"
       },
       {
        "s": "You can't fish in this lake.",
        "ok": true,
        "why": "Всё верно: запрет — *can't* + глагол.",
        "brief": "can't + глагол — верно."
       },
       {
        "s": "Do I can watch TV?",
        "ok": false,
        "why": "С can вопрос строится без do: *Can I watch TV?*",
        "brief": "без do: Can I watch…"
       },
       {
        "s": "— Can I go out? — Yes, you can.",
        "ok": true,
        "why": "Всё верно: спросили «можно мне?» — ответ «тебе можно»: *Yes, you can.*",
        "brief": "ответ про собеседника — you."
       },
       {
        "s": "You can't swims here.",
        "ok": false,
        "why": "После can't глагол без -s: *You can't swim here.*",
        "brief": "без -s: can't swim."
       }
      ],
      "why": "Вопрос: *Can I + глагол?* Запрет: *can't + глагол*. Без to, без do, без -s."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Вопрос-разрешение начинается с *Can*. Запрет: *You can't* + глагол. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Можно мне взять твой фотоаппарат?",
     "words": [
      "can",
      "I",
      "borrow",
      "your",
      "camera"
     ],
     "extra": [
      "to"
     ],
     "answer": "Can I borrow your camera?",
     "why": "Просим разрешения: *Can I + глагол?*",
     "wrong": [
      {
       "a": "I can borrow your camera",
       "why": "Получилось утверждение «я могу взять». В вопросе *can* идёт первым: *Can I borrow…?*"
      }
     ],
     "extraWhy": {
      "to": "После can глагол идёт без to: *Can I borrow…?*"
     },
     "retry": {
      "ru": "Можно нам поплавать в бассейне?",
      "words": [
       "can",
       "we",
       "swim",
       "in",
       "the",
       "pool"
      ],
      "extra": [
       "do"
      ],
      "answer": "Can we swim in the pool?",
      "why": "Просим разрешения: *Can we + глагол?*",
      "wrong": [
       {
        "a": "we can swim in the pool",
        "why": "Получилось утверждение «мы можем плавать». В вопросе *can* идёт первым: *Can we swim…?*"
       }
      ],
      "extraWhy": {
       "do": "С can вопрос строится без do: *Can we swim…?*"
      }
     }
    },
    {
     "ru": "В этом озере нельзя ловить рыбу.",
     "words": [
      "you",
      "can't",
      "fish",
      "in",
      "this",
      "lake"
     ],
     "extra": [
      "to"
     ],
     "answer": "You can't fish in this lake.",
     "alt": [
      "In this lake you can't fish."
     ],
     "why": "Запрет: *You can't + глагол.*",
     "wrong": [
      {
       "a": "can't you fish in this lake",
       "why": "Это вопрос, а нужно правило-запрет: *You can't fish…*"
      }
     ],
     "extraWhy": {
      "to": "После can't глагол идёт без to: *can't fish*."
     },
     "retry": {
      "ru": "В парке нельзя кататься на велосипеде.",
      "words": [
       "you",
       "can't",
       "ride",
       "a",
       "bike",
       "in",
       "the",
       "park"
      ],
      "extra": [
       "to"
      ],
      "answer": "You can't ride a bike in the park.",
      "alt": [
       "In the park you can't ride a bike."
      ],
      "why": "Запрет: *You can't + глагол.*",
      "wrong": [
       {
        "a": "can't you ride a bike in the park",
        "why": "Это вопрос, а нужно правило-запрет: *You can't ride…*"
       }
      ],
      "extraWhy": {
       "to": "После can't глагол идёт без to: *can't ride*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "После can — глагол в начальной форме. На вопрос «Can I…?» отвечаем про собеседника: *you*.",
   "items": [
    {
     "s": "Can I goes to the party on Saturday?",
     "bad": 2,
     "fix": [
      "go"
     ],
     "opts": [
      "go",
      "going",
      "to go"
     ],
     "why": "После can — глагол в начальной форме: *Can I go…?*",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "После can не бывает -ing: *Can I go…?*"
      },
      {
       "a": [
        "to go"
       ],
       "why": "После can глагол без to: *Can I go…?*"
      }
     ],
     "pick": {
      "0": "*Can* в начале — верно: так просят разрешения. Ошибка в другом слове."
     },
     "retry": {
      "s": "Can I watching the film with you?",
      "bad": 2,
      "fix": [
       "watch"
      ],
      "opts": [
       "watch",
       "watches",
       "to watch"
      ],
      "why": "После can — глагол в начальной форме: *Can I watch…?*",
      "wrong": [
       {
        "a": [
         "watches"
        ],
        "why": "После can глагол без -s: *Can I watch…?*"
       },
       {
        "a": [
         "to watch"
        ],
        "why": "После can глагол без to: *Can I watch…?*"
       }
      ],
      "pick": {
       "0": "*Can* в начале — верно: так просят разрешения. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "— Can I take a photo here? — No, I can't.",
     "bad": 9,
     "fix": [
      "you"
     ],
     "opts": [
      "you",
      "we",
      "he"
     ],
     "why": "Спросили «можно мне?» — отвечаем «тебе нельзя»: *No, you can't.*",
     "wrong": [
      {
       "a": [
        "we"
       ],
       "why": "Спрашивал один человек про себя — ответ ему: *you can't*."
      },
      {
       "a": [
        "he"
       ],
       "why": "Отвечаем тому, кто спросил, — *you*: *No, you can't.*"
      }
     ],
     "pick": {
      "10": "*can't* — верно: фотографировать нельзя. Ошибка в другом слове.",
      "2": "*I* в вопросе — верно: человек спрашивает про себя."
     },
     "retry": {
      "s": "— Can I sit here? — Yes, I can.",
      "bad": 7,
      "fix": [
       "you"
      ],
      "opts": [
       "you",
       "they",
       "she"
      ],
      "why": "Спросили «можно мне?» — отвечаем «тебе можно»: *Yes, you can.*",
      "wrong": [
       {
        "a": [
         "they"
        ],
        "why": "Отвечаем тому, кто спросил, — *you*: *Yes, you can.*"
       },
       {
        "a": [
         "she"
        ],
        "why": "Отвечаем тому, кто спросил, — *you*: *Yes, you can.*"
       }
      ],
      "pick": {
       "8": "*can* — верно: сидеть можно. Ошибка в другом слове.",
       "2": "*I* в вопросе — верно: человек спрашивает про себя."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Разрешение и запрет — это «можно / нельзя». Но can бывает и «умею».",
   "items": [
    {
     "q": "В трёх предложениях говорят, что *можно* или *нельзя*. Какое лишнее?",
     "cards": [
      {
       "t": "Can I go out?",
       "why": "«Можно мне погулять?» — просьба о разрешении. Подходит."
      },
      {
       "t": "You can't swim here.",
       "why": "«Здесь нельзя плавать» — запрет. Подходит."
      },
      {
       "t": "Can we sit here?",
       "why": "«Можно нам здесь сесть?» — просьба о разрешении. Подходит."
      },
      {
       "t": "I can swim very fast.",
       "ok": true,
       "why": "Здесь can — «умею»: «Я умею очень быстро плавать». Это не про разрешение — лишнее."
      }
     ],
     "why": "Can I…? / You can't… — о разрешении и запрете. I can swim — об умении.",
     "retry": {
      "q": "В трёх предложениях говорят, что *можно* или *нельзя*. Какое лишнее?",
      "cards": [
       {
        "t": "Can I use your pen?",
        "why": "«Можно мне взять твою ручку?» — просьба о разрешении. Подходит."
       },
       {
        "t": "You can't park here.",
        "why": "«Здесь нельзя парковаться» — запрет. Подходит."
       },
       {
        "t": "Can we play in the garden?",
        "why": "«Можно нам поиграть в саду?» — просьба о разрешении. Подходит."
       },
       {
        "t": "My dog can swim.",
        "ok": true,
        "why": "Здесь can — «умеет»: «Моя собака умеет плавать». Это не про разрешение — лишнее."
       }
      ],
      "why": "Can I…? / You can't… — о разрешении и запрете. My dog can swim — об умении."
     }
    }
   ]
  }
 ]
};
