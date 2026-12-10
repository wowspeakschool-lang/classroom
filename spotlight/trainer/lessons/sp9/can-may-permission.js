/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-can-may-permission",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "can (permission/request)",
 "title": "Can I…? May I…? You can't…: разрешение и запрет",
 "memo": {
  "rule": "Просим и даём разрешение — *can* или *may*. {p:May} звучит вежливее и официальнее. {r:Can't} — «нельзя»: так говорят о запретах, правилах, законах.",
  "table": {
   "head": [
    "",
    "{b:can} — проще",
    "{p:may} — официальнее"
   ],
   "rows": [
    [
     "Просим",
     "{b:Can} I use your phone?\nМожно позвонить с твоего телефона?",
     "{p:May} I come in?\nМожно войти?"
    ],
    [
     "Разрешаем",
     "Yes, you {g:can}.\nДа, можно.",
     "Yes, you {g:may}.\nДа, можно."
    ],
    [
     "Отказываем",
     "No, you {r:can't}.\nНет, нельзя.",
     "No, you {r:may not}.\nНет, нельзя."
    ]
   ]
  },
  "tables": [
   {
    "title": "can't — «нельзя» по правилам",
    "head": [
     "Где?",
     "Пример"
    ],
    "rows": [
     [
      "на дороге",
      "You {r:can't} cross the road here.\nЗдесь нельзя переходить дорогу."
     ],
     [
      "у бассейна",
      "You {r:can't} run near the pool.\nУ бассейна нельзя бегать."
     ],
     [
      "в музее",
      "Visitors {r:can't} touch the paintings.\nПосетителям нельзя трогать картины."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "May I to open the window?",
    "good": "May I open the window?",
    "why": "После *may* и *can* — глагол без to."
   },
   {
    "bad": "Do I can use your pen?",
    "good": "Can I use your pen?",
    "why": "В вопросе *can* выходит вперёд, do не нужен."
   },
   {
    "bad": "You don't can park here.",
    "good": "You can't park here.",
    "why": "«Нельзя» — *can't*, без don't."
   }
  ],
  "remember": "Дома и с друзьями — {b:can}. С учителем, врачом, незнакомым взрослым и в объявлениях — {p:may}.",
  "note": "may not обычно не сокращают: No, you *may not*. Полная форма can't — *cannot* (пишется слитно).",
  "examples": [
   {
    "en": "Can I borrow your bike? — Sure, you can.",
    "ru": "Можно взять твой велосипед? — Конечно, бери."
   },
   {
    "en": "May I ask a question, Mrs Brown?",
    "ru": "Можно задать вопрос, миссис Браун?"
   },
   {
    "en": "Passengers may take one bag on board.",
    "ru": "Пассажирам разрешается взять на борт одну сумку."
   },
   {
    "en": "You can't swim here — the current is too strong.",
    "ru": "Здесь нельзя купаться — слишком сильное течение."
   },
   {
    "en": "You can't use your phone during the exam.",
    "ru": "Во время экзамена нельзя пользоваться телефоном."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "По-дружески или официально?",
   "say": "Разложи фразы: как говорят дома и с друзьями, а как — вежливо и официально?",
   "hint": "*can* — проще: с родными и друзьями. *may* — вежливее: с учителем, незнакомыми взрослыми, в объявлениях.",
   "items": [
    {
     "cols": [
      "По-дружески, дома",
      "Вежливо, официально"
     ],
     "cards": [
      {
       "t": "Can I have some juice, Mum?",
       "c": 0,
       "why": "Просьба к маме — по-домашнему: can."
      },
      {
       "t": "May I see your ticket, sir?",
       "c": 1,
       "why": "Контролёр говорит с пассажиром вежливо: may."
      },
      {
       "t": "Can I borrow your pen, Jack?",
       "c": 0,
       "why": "Просьба к другу — проще: can."
      },
      {
       "t": "May I leave the room, Mr Smith?",
       "c": 1,
       "why": "Просьба к учителю — вежливо: may."
      },
      {
       "t": "Visitors may use the car park.",
       "c": 1,
       "why": "Объявление — официально: may."
      },
      {
       "t": "You can sit next to me, Lily.",
       "c": 0,
       "why": "Разрешение подруге — по-дружески: can."
      }
     ],
     "why": "can — проще, по-дружески; may — вежливее и официальнее.",
     "retry": {
      "cols": [
       "По-дружески, дома",
       "Вежливо, официально"
      ],
      "cards": [
       {
        "t": "Can I watch TV, Dad?",
        "c": 0,
        "why": "Просьба к папе — по-домашнему: can."
       },
       {
        "t": "May I help you, madam?",
        "c": 1,
        "why": "Продавец говорит с покупательницей вежливо: may."
       },
       {
        "t": "Can I play with your ball, Tom?",
        "c": 0,
        "why": "Просьба к другу — проще: can."
       },
       {
        "t": "May I open the window, Mrs Green?",
        "c": 1,
        "why": "Просьба к учительнице — вежливо: may."
       },
       {
        "t": "Guests may use the swimming pool.",
        "c": 1,
        "why": "Объявление в гостинице — официально: may."
       },
       {
        "t": "You can have my last sweet, Ben.",
        "c": 0,
        "why": "Разрешение другу — по-дружески: can."
       }
      ],
      "why": "can — проще, по-дружески; may — вежливее и официальнее."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "Вежливо — *May I…?*, по-дружески — *Can I…?* После can / may — глагол без to. «Нельзя» — *can't*.",
   "items": [
    {
     "q": "Ты в кабинете директора школы. Как вежливее спросить, можно ли открыть окно?",
     "opts": [
      {
       "t": "May I open the window?",
       "ok": true,
       "why": "*May* — вежливо и официально, как раз для разговора с директором."
      },
      {
       "t": "Can I open the window?",
       "why": "Так тоже можно, но это проще, по-дружески. С директором вежливее: May I open the window?"
      },
      {
       "t": "May I to open the window?",
       "why": "После *may* — глагол без to: May I open the window?"
      }
     ],
     "retry": {
      "q": "Ты на приёме у врача. Как вежливее спросить, можно ли сесть?",
      "opts": [
       {
        "t": "May I sit down?",
        "ok": true,
        "why": "*May* — вежливо и официально, как раз для разговора с врачом."
       },
       {
        "t": "Can I sit down?",
        "why": "Так тоже можно, но это проще, по-дружески. С врачом вежливее: May I sit down?"
       },
       {
        "t": "May I to sit down?",
        "why": "После *may* — глагол без to: May I sit down?"
       }
      ]
     }
    },
    {
     "q": "Your friend asks: «Can I use your phone?» You agree. What do you say?",
     "opts": [
      {
       "t": "Sure, you can.",
       "ok": true,
       "why": "Ты разрешаешь другу: Sure, *you can*."
      },
      {
       "t": "Yes, I can.",
       "why": "Ты не о себе говоришь, а разрешаешь другу: Sure, *you* can."
      },
      {
       "t": "Yes, you do.",
       "why": "На вопрос с can отвечаем с *can*: Sure, you can."
      }
     ],
     "retry": {
      "q": "Your little brother asks: «Can I play with your ball?» You say no.",
      "opts": [
       {
        "t": "No, you can't.",
        "ok": true,
        "why": "Ты не разрешаешь брату: No, *you can't*."
       },
       {
        "t": "No, I can't.",
        "why": "Ты не о себе говоришь, а запрещаешь брату: No, *you* can't."
       },
       {
        "t": "No, you don't.",
        "why": "На вопрос с can отвечаем с *can*: No, you can't."
       }
      ]
     }
    },
    {
     "q": "There's a sign at the swimming pool: NO DIVING. What does it mean?",
     "opts": [
      {
       "t": "You can't dive here.",
       "ok": true,
       "why": "NO DIVING — запрет: *can't* dive."
      },
      {
       "t": "You can dive here.",
       "why": "Наоборот: can — «можно». А на знаке запрет: can't dive."
      },
      {
       "t": "You don't dive here.",
       "why": "Запрет по правилам — *can't*: You can't dive here."
      }
     ],
     "retry": {
      "q": "There's a sign in the museum: NO PHOTOS. What does it mean?",
      "opts": [
       {
        "t": "You can't take photos here.",
        "ok": true,
        "why": "NO PHOTOS — запрет: *can't* take photos."
       },
       {
        "t": "You can take photos here.",
        "why": "Наоборот: can — «можно». А на знаке запрет: can't take photos."
       },
       {
        "t": "You don't take photos here.",
        "why": "Запрет по правилам — *can't*: You can't take photos here."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Можно войти?",
   "hint": "С учителем — вежливо: *May I…?* Отвечают тем же глаголом: Yes, you may. / No, you may not. Разрешение попроще — *can*.",
   "items": [
    {
     "names": [
      "Ben",
      "Mrs Green"
     ],
     "scene": "Бен опоздал на урок и разговаривает с учительницей.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning, Mrs Green. Sorry I'm late. ___ come in?",
       "opts": [
        {
         "t": "May I",
         "ok": true,
         "why": "Вежливая просьба к учителю: *May I* come in?"
        },
        {
         "t": "May I to",
         "why": "После may — глагол без to: May I come in?"
        },
        {
         "t": "Do I may",
         "why": "do в таком вопросе не нужен: *May I* come in?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you ___. Sit down, please.",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Отвечаем тем же глаголом: Yes, you *may*."
        },
        {
         "t": "can't",
         "why": "can't — «нельзя». А учительница разрешает: Yes, you may."
        },
        {
         "t": "do",
         "why": "На вопрос с may отвечаем с *may*: Yes, you may."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you. ___ I use my phone? I need to check the homework.",
       "opts": [
        {
         "t": "May",
         "ok": true,
         "why": "Бен вежливо просит разрешения: *May* I use…?"
        },
        {
         "t": "Must",
         "why": "must — «должен». А Бен просит разрешения: May I…?"
        },
        {
         "t": "Do",
         "why": "do здесь не нужен. Просьба о разрешении: May I use…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I'm afraid you ___. Phones aren't allowed in class.",
       "opts": [
        {
         "t": "may not",
         "ok": true,
         "why": "Вежливый отказ: No, you *may not*."
        },
        {
         "t": "mayn't",
         "why": "may not обычно не сокращают: No, you may not."
        },
        {
         "t": "don't may",
         "why": "Отрицание — *may not*, без don't."
        }
       ]
      },
      {
       "who": 1,
       "t": "But you ___ use the dictionary on my desk.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Разрешение: you *can* use — «можешь взять»."
        },
        {
         "t": "can to",
         "why": "После can — глагол без to: you can use."
        },
        {
         "t": "cans",
         "why": "can не меняется: you *can* use."
        }
       ]
      }
     ],
     "why": "May I…? — вежливо; Yes, you may / No, you may not; can — разрешение попроще, can't — запрет.",
     "retry": {
      "names": [
       "Lily",
       "Mr Brown"
      ],
      "scene": "Лили с классом на экскурсии в музее. Она обращается к экскурсоводу.",
      "lines": [
       {
        "who": 0,
        "t": "Excuse me, Mr Brown. ___ ask a question?",
        "opts": [
         {
          "t": "May I",
          "ok": true,
          "why": "Вежливая просьба к экскурсоводу: *May I* ask…?"
         },
         {
          "t": "May I to",
          "why": "После may — глагол без to: May I ask…?"
         },
         {
          "t": "Do I may",
          "why": "do в таком вопросе не нужен: *May I* ask…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course you ___.",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Отвечаем тем же глаголом: Of course you *may*."
         },
         {
          "t": "can't",
          "why": "can't — «нельзя». А экскурсовод разрешает: Of course you may."
         },
         {
          "t": "do",
          "why": "На вопрос с may отвечаем с *may*: Of course you may."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ I take photos of the paintings?",
        "opts": [
         {
          "t": "May",
          "ok": true,
          "why": "Лили вежливо просит разрешения: *May* I take…?"
         },
         {
          "t": "Must",
          "why": "must — «должен». А Лили просит разрешения: May I…?"
         },
         {
          "t": "Do",
          "why": "do здесь не нужен. Просьба о разрешении: May I take…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I'm afraid you ___. It's against the rules.",
        "opts": [
         {
          "t": "may not",
          "ok": true,
          "why": "Вежливый отказ: No, you *may not*."
         },
         {
          "t": "mayn't",
          "why": "may not обычно не сокращают: No, you may not."
         },
         {
          "t": "don't may",
          "why": "Отрицание — *may not*, без don't."
         }
        ]
       },
       {
        "who": 1,
        "t": "But you ___ take photos in the gift shop.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Разрешение: you *can* take — «можно фотографировать»."
         },
         {
          "t": "can to",
          "why": "После can — глагол без to: you can take."
         },
         {
          "t": "cans",
          "why": "can не меняется: you *can* take."
         }
        ]
       }
      ],
      "why": "May I…? — вежливо; Yes, you may / No, you may not; can — разрешение попроще, can't — запрет."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужное слово",
   "say": "Выбери из двух слов в скобках нужное и впиши его.",
   "hint": "Запрет по правилам — *can't* или *may not* (официально). Разрешение — *can* или *may*. may not пишут в два слова.",
   "items": [
    {
     "q": "You ___ (can / can't) ride your bike on the pavement here. It's against the rules.",
     "answers": [
      "can't",
      "cannot"
     ],
     "why": "Это против правил — запрет: *can't*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "can — «можно». А это против правил: can't."
      },
      {
       "a": [
        "can not",
        "don't can"
       ],
       "why": "«Нельзя» — *can't* (или cannot, слитно)."
      }
     ],
     "other": "Запрет по правилам: can't.",
     "retry": {
      "q": "Sorry, you ___ (can / can't) bring dogs into the shop. Look at the sign.",
      "answers": [
       "can't",
       "cannot"
      ],
      "why": "Знак запрещает — *can't*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "can — «можно». А знак запрещает: can't."
       },
       {
        "a": [
         "can not",
         "don't can"
        ],
        "why": "«Нельзя» — *can't* (или cannot, слитно)."
       }
      ],
      "other": "Запрет по правилам: can't."
     }
    },
    {
     "q": "Passengers ___ (may / may not) use mobile phones during take-off. Please switch them off.",
     "answers": [
      "may not"
     ],
     "why": "Официальный запрет — *may not*: телефоны просят выключить.",
     "wrong": [
      {
       "a": [
        "may"
       ],
       "why": "may — «разрешается». Но телефоны просят выключить: may not."
      },
      {
       "a": [
        "mayn't",
        "maynot",
        "don't may"
       ],
       "why": "Отрицание — *may not*, в два слова и обычно без сокращения."
      }
     ],
     "other": "Официальный запрет: may not.",
     "retry": {
      "q": "Students ___ (may / may not) leave the exam room before 11 o'clock. Please stay in your seats.",
      "answers": [
       "may not"
      ],
      "why": "Официальный запрет — *may not*: просят оставаться на местах.",
      "wrong": [
       {
        "a": [
         "may"
        ],
        "why": "may — «разрешается». Но просят оставаться на местах: may not."
       },
       {
        "a": [
         "mayn't",
         "maynot",
         "don't may"
        ],
        "why": "Отрицание — *may not*, в два слова и обычно без сокращения."
       }
      ],
      "other": "Официальный запрет: may not."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит знак?",
   "say": "Соедини знак и то, что он значит.",
   "hint": "NO … — запрет: *can't* / *may not*. Разрешение — *can* / *may*.",
   "items": [
    {
     "pairs": [
      {
       "l": "NO PARKING",
       "r": "You can't leave your car here.",
       "why": "NO PARKING — нельзя оставлять машину."
      },
      {
       "l": "NO SWIMMING",
       "r": "You can't go into the water.",
       "why": "NO SWIMMING — нельзя заходить в воду."
      },
      {
       "l": "NO MOBILE PHONES",
       "r": "You can't use your phone here.",
       "why": "NO MOBILE PHONES — нельзя пользоваться телефоном."
      },
      {
       "l": "FREE PARKING FOR VISITORS",
       "r": "Visitors may leave their cars here.",
       "why": "Разрешение для посетителей: may leave."
      },
      {
       "l": "PHOTOS ALLOWED",
       "r": "You can take pictures here.",
       "why": "ALLOWED — «разрешено»: can take pictures."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "NO CYCLING",
        "r": "You can't ride a bike here.",
        "why": "NO CYCLING — нельзя кататься на велосипеде."
       },
       {
        "l": "NO DOGS",
        "r": "You can't bring your pet here.",
        "why": "NO DOGS — нельзя приводить собак."
       },
       {
        "l": "NO FOOD OR DRINK",
        "r": "You can't eat or drink here.",
        "why": "NO FOOD OR DRINK — нельзя есть и пить."
       },
       {
        "l": "WI-FI FOR GUESTS",
        "r": "Guests may use the internet.",
        "why": "Разрешение для гостей: may use."
       },
       {
        "l": "PICNICS WELCOME",
        "r": "You can have lunch on the grass here.",
        "why": "WELCOME — «добро пожаловать»: можно устроить пикник."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После can / may — глагол без to. В вопросе can / may — впереди, без do. «Нельзя» — can't или may not (без сокращения).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "May I open the window?",
       "ok": true,
       "why": "Всё верно: May I + глагол без to.",
       "brief": "Верно."
      },
      {
       "s": "Can I to sit here?",
       "ok": false,
       "why": "После can — без to: Can I sit here?",
       "brief": "Нужно Can I sit here?"
      },
      {
       "s": "You can't swim in this river. It's dangerous.",
       "ok": true,
       "why": "Всё верно: can't — запрет.",
       "brief": "Верно."
      },
      {
       "s": "Do I can take this book?",
       "ok": false,
       "why": "do не нужен: *Can I* take this book?",
       "brief": "Нужно Can I take…?"
      },
      {
       "s": "Visitors may not feed the animals.",
       "ok": true,
       "why": "Всё верно: may not — официальный запрет.",
       "brief": "Верно."
      }
     ],
     "why": "can / may + глагол без to; вопрос — Can I…? / May I…?; «нельзя» — can't / may not.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Can I borrow your ruler?",
        "ok": true,
        "why": "Всё верно: Can I + глагол без to.",
        "brief": "Верно."
       },
       {
        "s": "May I to leave early?",
        "ok": false,
        "why": "После may — без to: May I leave early?",
        "brief": "Нужно May I leave…?"
       },
       {
        "s": "You can't cross the road here.",
        "ok": true,
        "why": "Всё верно: can't — запрет.",
        "brief": "Верно."
       },
       {
        "s": "You don't can use phones here.",
        "ok": false,
        "why": "«Нельзя» — *can't*, без don't: You can't use…",
        "brief": "Нужно You can't use…"
       },
       {
        "s": "Guests may use the swimming pool.",
        "ok": true,
        "why": "Всё верно: may — официальное разрешение.",
        "brief": "Верно."
       }
      ],
      "why": "can / may + глагол без to; вопрос — Can I…? / May I…?; «нельзя» — can't / may not."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Запрет — *can't*, *may not*. Разрешение — *can*, *may*.",
   "items": [
    {
     "q": "Четыре предложения запрещают. Одно — разрешает. Найди его.",
     "cards": [
      {
       "t": "You may use the library computers.",
       "ok": true,
       "why": "Это разрешение: *may* use — «можно пользоваться». Остальные — запреты."
      },
      {
       "t": "You can't skateboard in the park.",
       "why": "Подходит: can't — запрет."
      },
      {
       "t": "Visitors may not touch the paintings.",
       "why": "Подходит: may not — официальный запрет."
      },
      {
       "t": "You can't take food into the cinema.",
       "why": "Подходит: can't — запрет."
      },
      {
       "t": "Children can't swim here without an adult.",
       "why": "Подходит: can't — запрет."
      }
     ],
     "why": "can't / may not — нельзя; can / may — можно.",
     "retry": {
      "q": "Четыре предложения запрещают. Одно — разрешает. Найди его.",
      "cards": [
       {
        "t": "You can wait in the hall.",
        "ok": true,
        "why": "Это разрешение: *can* wait — «можно подождать». Остальные — запреты."
       },
       {
        "t": "You can't play football on the grass.",
        "why": "Подходит: can't — запрет."
       },
       {
        "t": "Passengers may not stand near the doors.",
        "why": "Подходит: may not — официальный запрет."
       },
       {
        "t": "You can't run near the pool.",
        "why": "Подходит: can't — запрет."
       },
       {
        "t": "Students may not use calculators in the test.",
        "why": "Подходит: may not — официальный запрет."
       }
      ],
      "why": "can't / may not — нельзя; can / may — можно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Перепиши фразу так, как сказано в задании. Сокращение can't тоже засчитаем.",
   "hint": "Вежливая просьба — *May I* + глагол без to. Запрет — *can't* + глагол; официальный — *may not* + глагол.",
   "items": [
    {
     "src": "Can I use your computer? (Спроси вежливее.)",
     "task": "Начни так: May …",
     "answers": [
      "May I use your computer?"
     ],
     "why": "Вежливая просьба: *May I* + глагол без to.",
     "wrong": [
      {
       "a": [
        "May I to use your computer?"
       ],
       "why": "После may — глагол без to: May I use…?"
      },
      {
       "a": [
        "May I using your computer?",
        "May I uses your computer?"
       ],
       "why": "После may — начальная форма: May I *use*…?"
      }
     ],
     "other": "Нужно: May I + глагол?",
     "retry": {
      "src": "Can I leave early today? (Спроси вежливее.)",
      "task": "Начни так: May …",
      "answers": [
       "May I leave early today?"
      ],
      "why": "Вежливая просьба: *May I* + глагол без to.",
      "wrong": [
       {
        "a": [
         "May I to leave early today?"
        ],
        "why": "После may — глагол без to: May I leave…?"
       },
       {
        "a": [
         "May I leaving early today?",
         "May I leaves early today?"
        ],
        "why": "После may — начальная форма: May I *leave*…?"
       }
      ],
      "other": "Нужно: May I + глагол?"
     }
    },
    {
     "src": "Fishing isn't allowed in this lake. (can't)",
     "task": "Начни так: You …",
     "answers": [
      "You can't fish in this lake.",
      "You cannot fish in this lake."
     ],
     "why": "Запрет: *can't* + глагол.",
     "wrong": [
      {
       "a": [
        "You don't can fish in this lake."
       ],
       "why": "«Нельзя» — *can't*, без don't."
      },
      {
       "a": [
        "You can't to fish in this lake.",
        "You can't fishing in this lake.",
        "You cannot fishing in this lake."
       ],
       "why": "После can't — начальная форма без to: can't fish."
      }
     ],
     "other": "Нужно: You can't + глагол.",
     "retry": {
      "src": "Skateboarding isn't allowed in the school yard. (can't)",
      "task": "Начни так: You …",
      "answers": [
       "You can't skateboard in the school yard.",
       "You cannot skateboard in the school yard."
      ],
      "why": "Запрет: *can't* + глагол.",
      "wrong": [
       {
        "a": [
         "You don't can skateboard in the school yard."
        ],
        "why": "«Нельзя» — *can't*, без don't."
       },
       {
        "a": [
         "You can't to skateboard in the school yard.",
         "You can't skateboarding in the school yard.",
         "You cannot skateboarding in the school yard."
        ],
        "why": "После can't — начальная форма без to: can't skateboard."
       }
      ],
      "other": "Нужно: You can't + глагол."
     }
    },
    {
     "src": "Visitors are not allowed to take photos. (may not)",
     "task": "Начни так: Visitors …",
     "answers": [
      "Visitors may not take photos."
     ],
     "why": "Официальный запрет: *may not* + глагол без to.",
     "wrong": [
      {
       "a": [
        "Visitors mayn't take photos."
       ],
       "why": "may not обычно не сокращают: may not take."
      },
      {
       "a": [
        "Visitors may not to take photos.",
        "Visitors don't may take photos."
       ],
       "why": "Нужно *may not* + глагол без to: may not take."
      }
     ],
     "other": "Нужно: may not + глагол.",
     "retry": {
      "src": "Passengers are not allowed to open the doors. (may not)",
      "task": "Начни так: Passengers …",
      "answers": [
       "Passengers may not open the doors."
      ],
      "why": "Официальный запрет: *may not* + глагол без to.",
      "wrong": [
       {
        "a": [
         "Passengers mayn't open the doors."
        ],
        "why": "may not обычно не сокращают: may not open."
       },
       {
        "a": [
         "Passengers may not to open the doors.",
         "Passengers don't may open the doors."
        ],
        "why": "Нужно *may not* + глагол без to: may not open."
       }
      ],
      "other": "Нужно: may not + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "После can / may — начальная форма глагола (без -s, без -ing). Если правило запрещает — нужно *can't*.",
   "items": [
    {
     "s": "Can I borrows your bike?",
     "bad": 2,
     "fix": [
      "borrow"
     ],
     "why": "После *can* — начальная форма: Can I borrow…?",
     "wrong": [
      {
       "a": [
        "borrowing",
        "borrowed"
       ],
       "why": "После can — начальная форма без окончаний: borrow."
      }
     ],
     "pick": {
      "0": "Can стоит правильно: в вопросе — впереди."
     },
     "retry": {
      "s": "May I opens the window?",
      "bad": 2,
      "fix": [
       "open"
      ],
      "why": "После *may* — начальная форма: May I open…?",
      "wrong": [
       {
        "a": [
         "opening",
         "opened"
        ],
        "why": "После may — начальная форма без окончаний: open."
       }
      ],
      "pick": {
       "0": "May стоит правильно: в вопросе — впереди."
      }
     }
    },
    {
     "s": "Look at the sign: NO DOGS. Sorry, you can bring your dog into the café.",
     "bad": 8,
     "fix": [
      "can't",
      "cannot",
      "may not",
      "mustn't"
     ],
     "why": "На знаке запрет (NO DOGS) — нужно *can't*.",
     "wrong": [
      {
       "a": [
        "may",
        "do"
       ],
       "why": "Знак запрещает, а may — «можно». Нужно can't."
      }
     ],
     "pick": {
      "9": "bring — верно: после can't начальная форма."
     },
     "retry": {
      "s": "Look at the sign: NO SWIMMING. Sorry, you can swim in this lake.",
      "bad": 8,
      "fix": [
       "can't",
       "cannot",
       "may not",
       "mustn't"
      ],
      "why": "На знаке запрет (NO SWIMMING) — нужно *can't*.",
      "wrong": [
       {
        "a": [
         "may",
         "do"
        ],
        "why": "Знак запрещает, а may — «можно». Нужно can't."
       }
      ],
      "pick": {
       "9": "swim — верно: после can't начальная форма."
      }
     }
    },
    {
     "s": "Excuse me, sir. May I sitting here?",
     "bad": 5,
     "fix": [
      "sit"
     ],
     "why": "После *may* — начальная форма: May I sit…?",
     "wrong": [
      {
       "a": [
        "sits",
        "sat"
       ],
       "why": "После may — начальная форма без окончаний: sit."
      }
     ],
     "pick": {
      "3": "May стоит правильно: вежливая просьба к незнакомому взрослому."
     },
     "retry": {
      "s": "Excuse me, madam. May I closing the door?",
      "bad": 5,
      "fix": [
       "close"
      ],
      "why": "После *may* — начальная форма: May I close…?",
      "wrong": [
       {
        "a": [
         "closes",
         "closed"
        ],
        "why": "После may — начальная форма без окончаний: close."
       }
      ],
      "pick": {
       "3": "May стоит правильно: вежливая просьба к незнакомому взрослому."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вежливая просьба: *May I* + глагол без to + …? Запрет: *You can't* + глагол + …",
   "items": [
    {
     "ru": "Можно мне выйти из класса, мистер Смит?",
     "words": [
      "May",
      "I",
      "leave",
      "the",
      "classroom,",
      "Mr",
      "Smith?"
     ],
     "extra": [
      "to"
     ],
     "answer": "May I leave the classroom, Mr Smith?",
     "why": "Вежливая просьба к учителю: *May I* + глагол.",
     "extraWhy": {
      "to": "После may — глагол без *to*."
     },
     "wrong": [],
     "other": "May + I + глагол + … ?",
     "retry": {
      "ru": "Можно мне закрыть окно, миссис Грин?",
      "words": [
       "May",
       "I",
       "close",
       "the",
       "window,",
       "Mrs",
       "Green?"
      ],
      "extra": [
       "to"
      ],
      "answer": "May I close the window, Mrs Green?",
      "why": "Вежливая просьба к учителю: *May I* + глагол.",
      "extraWhy": {
       "to": "После may — глагол без *to*."
      },
      "wrong": [],
      "other": "May + I + глагол + … ?"
     }
    },
    {
     "ru": "Здесь нельзя кататься на велосипеде.",
     "words": [
      "You",
      "can't",
      "ride",
      "a",
      "bike",
      "here."
     ],
     "extra": [
      "don't"
     ],
     "answer": "You can't ride a bike here.",
     "why": "Запрет: *can't* + глагол.",
     "extraWhy": {
      "don't": "«Нельзя» — *can't*, don't не нужен."
     },
     "wrong": [],
     "other": "You + can't + глагол + …",
     "retry": {
      "ru": "В этом озере нельзя купаться.",
      "words": [
       "You",
       "can't",
       "swim",
       "in",
       "this",
       "lake."
      ],
      "extra": [
       "don't"
      ],
      "answer": "You can't swim in this lake.",
      "why": "Запрет: *can't* + глагол.",
      "extraWhy": {
       "don't": "«Нельзя» — *can't*, don't не нужен."
      },
      "wrong": [],
      "other": "You + can't + глагол + …"
     }
    }
   ]
  }
 ]
};
