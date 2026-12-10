/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-should",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "should/shouldn't",
 "title": "should и shouldn't: даём совет",
 "video": "10+/Shouldn't+safety and crime prevention.mp4",
 "memo": {
  "rule": "{b:should} — «следует, стоит, лучше»: так дают *совет*. После should — глагол *без to*, и само should никогда не меняется.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:Стоит}",
     "{b:should} + глагол",
     "You {b:should} *lock* the door.\nТебе стоит запирать дверь."
    ],
    [
     "{r:Не стоит}",
     "{b:shouldn't} + глагол",
     "You {b:shouldn't} *walk* home alone.\nНе стоит идти домой одному."
    ],
    [
     "*Для всех*",
     "I, you, he, she, we, they + {b:should}",
     "She {b:should} *call* the police.\nЕй следует позвонить в полицию."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You should to call the police.",
    "good": "You should call the police.",
    "why": "После *should* — глагол без to."
   },
   {
    "bad": "He shoulds be careful.",
    "good": "He should be careful.",
    "why": "*should* не меняется: he should, без -s."
   },
   {
    "bad": "You should locking your bike.",
    "good": "You should lock your bike.",
    "why": "После should — глагол как в словаре, без -ing."
   }
  ],
  "remember": "{b:should} / {b:shouldn't} + глагол *без to*: should *call*, shouldn't *open*.",
  "note": "shouldn't = should not.",
  "examples": [
   {
    "en": "You should always lock your front door.",
    "ru": "Входную дверь всегда стоит запирать."
   },
   {
    "en": "You shouldn't open the door to strangers.",
    "ru": "Не стоит открывать дверь незнакомым людям."
   },
   {
    "en": "She should keep her phone in her bag.",
    "ru": "Ей стоит держать телефон в сумке."
   },
   {
    "en": "We should call the police at once.",
    "ru": "Нам следует сразу позвонить в полицию."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Проблема и совет",
   "hint": "Подбери к каждой проблеме совет, который ей помогает. *should* — «стоит», *shouldn't* — «не стоит».",
   "items": [
    {
     "pairs": [
      {
       "l": "Someone is following me in the street.",
       "r": "You should go into a shop and ask for help.",
       "why": "Кто-то идёт следом — стоит зайти в магазин и попросить помощи."
      },
      {
       "l": "I've lost my bank card.",
       "r": "You should call your bank at once.",
       "why": "Карта потеряна — стоит сразу позвонить в банк."
      },
      {
       "l": "My bike was stolen yesterday.",
       "r": "You should report it to the police.",
       "why": "Велосипед украли — стоит сообщить в полицию."
      },
      {
       "l": "A stranger online wants my address.",
       "r": "You shouldn't give it to him.",
       "why": "Незнакомец просит адрес — давать его *не стоит*."
      },
      {
       "l": "I'm going on holiday for two weeks.",
       "r": "You should ask a neighbour to check your house.",
       "why": "Уезжаешь надолго — стоит попросить соседа приглядеть за домом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's smoke coming from the kitchen!",
        "r": "You should get out and call 999.",
        "why": "Дым из кухни — стоит выйти и позвонить 999."
       },
       {
        "l": "I often walk home late at night.",
        "r": "You shouldn't walk through the park alone.",
        "why": "Поздно идёшь домой — *не стоит* ходить через парк одному."
       },
       {
        "l": "I always keep my phone in my back pocket.",
        "r": "You should keep it in your bag.",
        "why": "Телефон в заднем кармане легко украсть — стоит держать его в сумке."
       },
       {
        "l": "I use my birthday as my password.",
        "r": "You should choose a harder one.",
        "why": "День рождения — слишком простой пароль, стоит выбрать посложнее."
       },
       {
        "l": "I've lost my keys.",
        "r": "You should change the locks.",
        "why": "Ключи потеряны — стоит поменять замки."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После *should* — глагол как в словаре, без to и без -ing. *should* одинаково для всех: I, he, she, they…",
   "items": [
    {
     "q": "It's getting dark. You ___ a torch with you.",
     "opts": [
      {
       "t": "should take",
       "ok": true,
       "why": "После *should* — глагол без to: *should take*."
      },
      {
       "t": "should to take",
       "why": "После *should* to не ставят: *should take*."
      },
      {
       "t": "should taking",
       "why": "После *should* — глагол как в словаре, без -ing: *should take*."
      }
     ],
     "retry": {
      "q": "The roads are icy today. You ___ very carefully.",
      "opts": [
       {
        "t": "should drive",
        "ok": true,
        "why": "После *should* — глагол без to: *should drive*."
       },
       {
        "t": "should to drive",
        "why": "После *should* to не ставят: *should drive*."
       },
       {
        "t": "should driving",
        "why": "После *should* — глагол как в словаре, без -ing: *should drive*."
       }
      ]
     }
    },
    {
     "q": "My brother goes cycling every day. He ___ a helmet.",
     "opts": [
      {
       "t": "should wear",
       "ok": true,
       "why": "*should* не меняется и с he: *He should wear*."
      },
      {
       "t": "shoulds wear",
       "why": "*should* никогда не получает -s: *He should wear*."
      },
      {
       "t": "should wears",
       "why": "После *should* глагол без -s: *should wear*."
      }
     ],
     "retry": {
      "q": "Anna's phone is always on the table in cafés. She ___ more careful.",
      "opts": [
       {
        "t": "should be",
        "ok": true,
        "why": "*should* не меняется и с she: *She should be*."
       },
       {
        "t": "shoulds be",
        "why": "*should* никогда не получает -s: *She should be*."
       },
       {
        "t": "should is",
        "why": "После *should* — глагол как в словаре: *be*, а не is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Дай совет",
   "hint": "Совет «стоит» — *should* + глагол, «не стоит» — *shouldn't* + глагол. Глагол — без to.",
   "items": [
    {
     "q": "Someone has stolen my wallet! — You ___ (call) the police.",
     "answers": [
      "should call"
     ],
     "why": "Кошелёк украли — совет «стоит позвонить»: *should call*.",
     "wrong": [
      {
       "a": [
        "should to call"
       ],
       "why": "После *should* — без to: should *call*."
      },
      {
       "a": [
        "should calling",
        "should calls"
       ],
       "why": "После *should* — глагол как в словаре: should *call*."
      },
      {
       "a": [
        "shouldn't call"
       ],
       "why": "*shouldn't* — «не стоит». Но в полицию звонить как раз стоит: *should call*."
      }
     ],
     "other": "Нужен совет «стоит»: should + глагол.",
     "retry": {
      "q": "I can't find my little sister in the shopping centre! — You ___ (ask) a security guard.",
      "answers": [
       "should ask"
      ],
      "why": "Потерялась сестра — совет «стоит спросить охранника»: *should ask*.",
      "wrong": [
       {
        "a": [
         "should to ask"
        ],
        "why": "После *should* — без to: should *ask*."
       },
       {
        "a": [
         "should asking",
         "should asks"
        ],
        "why": "После *should* — глагол как в словаре: should *ask*."
       },
       {
        "a": [
         "shouldn't ask"
        ],
        "why": "*shouldn't* — «не стоит». Но обратиться к охраннику как раз стоит: *should ask*."
       }
      ],
      "other": "Нужен совет «стоит»: should + глагол."
     }
    },
    {
     "q": "You ___ (leave) your bag on the seat when you go to the toilet. Someone could take it.",
     "answers": [
      "shouldn't leave",
      "should not leave"
     ],
     "why": "Сумку могут взять — оставлять её *не стоит*: *shouldn't leave*.",
     "wrong": [
      {
       "a": [
        "should leave"
       ],
       "why": "Сумку могут украсть — это плохой совет. Нужно «не стоит»: *shouldn't leave*."
      },
      {
       "a": [
        "shouldn't to leave"
       ],
       "why": "После *shouldn't* — без to: shouldn't *leave*."
      },
      {
       "a": [
        "shouldn't leaving"
       ],
       "why": "После *shouldn't* — глагол как в словаре: shouldn't *leave*."
      }
     ],
     "other": "Это совет «не стоит»: shouldn't + глагол.",
     "retry": {
      "q": "You ___ (open) emails from people you don't know. They can have viruses.",
      "answers": [
       "shouldn't open",
       "should not open"
      ],
      "why": "В письмах может быть вирус — открывать их *не стоит*: *shouldn't open*.",
      "wrong": [
       {
        "a": [
         "should open"
        ],
        "why": "В письмах вирусы — это плохой совет. Нужно «не стоит»: *shouldn't open*."
       },
       {
        "a": [
         "shouldn't to open"
        ],
        "why": "После *shouldn't* — без to: shouldn't *open*."
       },
       {
        "a": [
         "shouldn't opening"
        ],
        "why": "После *shouldn't* — глагол как в словаре: shouldn't *open*."
       }
      ],
      "other": "Это совет «не стоит»: shouldn't + глагол."
     }
    },
    {
     "q": "My grandparents' house is often empty. They ___ (get) a burglar alarm.",
     "answers": [
      "should get"
     ],
     "why": "Дом часто пустует — им *стоит* поставить сигнализацию: *They should get*.",
     "wrong": [
      {
       "a": [
        "shoulds get"
       ],
       "why": "*should* не меняется: they should."
      },
      {
       "a": [
        "should to get"
       ],
       "why": "После *should* — без to: should *get*."
      },
      {
       "a": [
        "shouldn't get"
       ],
       "why": "*shouldn't* — «не стоит». Но сигнализация пустому дому как раз нужна: *should get*."
      }
     ],
     "other": "Нужен совет «стоит»: should + глагол.",
     "retry": {
      "q": "My cousin Max hasn't got a lock for his bike. He ___ (buy) a good one.",
      "answers": [
       "should buy"
      ],
      "why": "Без замка велосипед украдут — Максу *стоит* купить замок: *He should buy*.",
      "wrong": [
       {
        "a": [
         "shoulds buy",
         "should buys"
        ],
        "why": "*should* не меняется, и глагол после него без -s: he should *buy*."
       },
       {
        "a": [
         "should to buy"
        ],
        "why": "После *should* — без to: should *buy*."
       },
       {
        "a": [
         "shouldn't buy"
        ],
        "why": "*shouldn't* — «не стоит». Но замок Максу как раз нужен: *should buy*."
       }
      ],
      "other": "Нужен совет «стоит»: should + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первый раз одна в городе",
   "hint": "*should* — «стоит», *shouldn't* — «не стоит». После них — глагол без to.",
   "items": [
    {
     "names": [
      "Emma",
      "Mum"
     ],
     "scene": "Эмма впервые едет в центр города одна. Мама даёт советы.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, I'm meeting Sophie in the city centre on Saturday."
      },
      {
       "who": 1,
       "t": "OK, but you ___ keep your phone in your pocket. Put it in your bag.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "Телефон в кармане легко украсть — держать его там *не стоит*: *shouldn't*."
        },
        {
         "t": "should",
         "why": "Мама дальше говорит «положи в сумку». Значит, держать в кармане *не стоит*: *shouldn't*."
        },
        {
         "t": "should to",
         "why": "После should to не ставят. И по смыслу нужно «не стоит»: *shouldn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what if I get lost?"
      },
      {
       "who": 1,
       "t": "Then you should ___ a police officer for help.",
       "opts": [
        {
         "t": "ask",
         "ok": true,
         "why": "После *should* — глагол как в словаре: *should ask*."
        },
        {
         "t": "to ask",
         "why": "После *should* to не ставят: *should ask*."
        },
        {
         "t": "asking",
         "why": "После *should* — глагол без -ing: *should ask*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can I take the night bus home?"
      },
      {
       "who": 1,
       "t": "No, you ___ travel alone late at night. Dad will pick you up.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "Ездить одной поздно ночью *не стоит*: *shouldn't travel*."
        },
        {
         "t": "should",
         "why": "Мама говорит «нет» — значит, «*не стоит*»: *shouldn't*."
        },
        {
         "t": "shoulds",
         "why": "Такой формы нет: should не меняется. И по смыслу нужно «не стоит»: *shouldn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Anything else?"
      },
      {
       "who": 1,
       "t": "Yes. Sophie ___ come with you to the bus stop. It's safer.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Совет «стоит» и для she: *Sophie should come*."
        },
        {
         "t": "shoulds",
         "why": "*should* никогда не получает -s: *Sophie should come*."
        },
        {
         "t": "should to",
         "why": "После *should* to не ставят: *should come*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Fine, Mum!"
      }
     ],
     "why": "shouldn't keep (не стоит), should ask (без to и -ing), shouldn't travel (не стоит), Sophie should come (should не меняется).",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Бен с друзьями едет на большой рок-фестиваль. Папа даёт советы.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, we're going to the music festival tomorrow."
       },
       {
        "who": 1,
        "t": "Great! But you ___ carry all your money in one place. Keep some in your shoe.",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "Все деньги в одном месте могут украсть — так делать *не стоит*: *shouldn't*."
         },
         {
          "t": "should",
          "why": "Папа дальше говорит «часть положи в ботинок». Значит, носить всё в одном месте *не стоит*: *shouldn't*."
         },
         {
          "t": "should to",
          "why": "После should to не ставят. И по смыслу нужно «не стоит»: *shouldn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What if I lose my friends in the crowd?"
       },
       {
        "who": 1,
        "t": "Then you should ___ at the main gate. Choose a meeting point now.",
        "opts": [
         {
          "t": "wait",
          "ok": true,
          "why": "После *should* — глагол как в словаре: *should wait*."
         },
         {
          "t": "to wait",
          "why": "После *should* to не ставят: *should wait*."
         },
         {
          "t": "waiting",
          "why": "После *should* — глагол без -ing: *should wait*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I walk back to the campsite after midnight?"
       },
       {
        "who": 1,
        "t": "No, you ___ walk there alone in the dark. Take the shuttle bus.",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "Идти одному в темноте *не стоит*: *shouldn't walk*."
         },
         {
          "t": "should",
          "why": "Папа говорит «нет» — значит, «*не стоит*»: *shouldn't*."
         },
         {
          "t": "shoulds",
          "why": "Такой формы нет: should не меняется. И по смыслу нужно «не стоит»: *shouldn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Anything else?"
       },
       {
        "who": 1,
        "t": "Yes. Your friend Tom ___ charge his phone before you go.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Совет «стоит» и для he: *Tom should charge*."
         },
         {
          "t": "shoulds",
          "why": "*should* никогда не получает -s: *Tom should charge*."
         },
         {
          "t": "should to",
          "why": "После *should* to не ставят: *should charge*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Fine, Dad!"
       }
      ],
      "why": "shouldn't carry (не стоит), should wait (без to и -ing), shouldn't walk (не стоит), Tom should charge (should не меняется)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери совет",
   "hint": "should / shouldn't + глагол без to.",
   "items": [
    {
     "ru": "Тебе стоит всегда запирать окна.",
     "words": [
      "you",
      "should",
      "always",
      "lock",
      "the",
      "windows"
     ],
     "extra": [
      "to"
     ],
     "answer": "You should always lock the windows.",
     "why": "Совет — *should* + глагол без to; always — между ними: should always lock.",
     "extraWhy": {
      "to": "После *should* — без to: should lock."
     },
     "wrong": [
      {
       "a": "You always should lock the windows.",
       "why": "*always* ставим после should: should always lock."
      }
     ],
     "other": "Начни с You should always, потом глагол.",
     "retry": {
      "ru": "Тебе стоит всегда носить с собой телефон.",
      "words": [
       "you",
       "should",
       "always",
       "carry",
       "your",
       "phone"
      ],
      "extra": [
       "to"
      ],
      "answer": "You should always carry your phone.",
      "why": "Совет — *should* + глагол без to; always — между ними: should always carry.",
      "extraWhy": {
       "to": "После *should* — без to: should carry."
      },
      "wrong": [
       {
        "a": "You always should carry your phone.",
        "why": "*always* ставим после should: should always carry."
       }
      ],
      "other": "Начни с You should always, потом глагол."
     }
    },
    {
     "ru": "Не стоит давать незнакомым людям свой номер телефона.",
     "words": [
      "you",
      "shouldn't",
      "give",
      "strangers",
      "your",
      "phone",
      "number"
     ],
     "extra": [
      "to"
     ],
     "answer": "You shouldn't give strangers your phone number.",
     "why": "«Не стоит» — *shouldn't* + глагол без to: shouldn't give.",
     "extraWhy": {
      "to": "После *shouldn't* — без to: shouldn't give."
     },
     "wrong": [
      {
       "a": "You give shouldn't strangers your phone number.",
       "why": "Сначала *shouldn't*, потом глагол: shouldn't give."
      }
     ],
     "other": "Начни с You shouldn't give.",
     "retry": {
      "ru": "Не стоит выкладывать свой адрес в интернет.",
      "words": [
       "you",
       "shouldn't",
       "post",
       "your",
       "address",
       "online"
      ],
      "extra": [
       "to"
      ],
      "answer": "You shouldn't post your address online.",
      "why": "«Не стоит» — *shouldn't* + глагол без to: shouldn't post.",
      "extraWhy": {
       "to": "После *shouldn't* — без to: shouldn't post."
      },
      "wrong": [
       {
        "a": "You post shouldn't your address online.",
        "why": "Сначала *shouldn't*, потом глагол: shouldn't post."
       }
      ],
      "other": "Начни с You shouldn't post."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в записке",
   "hint": "После *should / shouldn't* — глагол как в словаре: без to, без -s, без -ing.",
   "items": [
    {
     "task": "В записке три ошибки. Нажми на каждое неправильное слово.",
     "text": "Dear Jack, before you go out, you should to close all the windows. You shouldn't leaving the key under the mat. Your sister should takes her phone with her. And you both should come home by six. Mum",
     "ok": [
      8,
      15,
      24
     ],
     "notes": {
      "8": "После *should* to не ставят: should close.",
      "15": "После *shouldn't* — глагол без -ing: shouldn't leave.",
      "24": "После *should* — глагол без -s: should take.",
      "33": "*should come* — верно: глагол как в словаре."
     },
     "why": "Ошибки: should *to* close (to лишнее), shouldn't *leaving* (нужно leave), should *takes* (нужно take). А should come — верно.",
     "retry": {
      "task": "В записке три ошибки. Нажми на каждое неправильное слово.",
      "text": "Dear Lily, when you walk home from the station, you should to use the main road. You shouldn't talking to strangers. Your friend Kim should goes with you. And you both should text me when you get home. Dad",
      "ok": [
       11,
       18,
       25
      ],
      "notes": {
       "11": "После *should* to не ставят: should use.",
       "18": "После *shouldn't* — глагол без -ing: shouldn't talk.",
       "25": "После *should* — глагол без -s: should go.",
       "32": "*should text* — верно: глагол как в словаре."
      },
      "why": "Ошибки: should *to* use (to лишнее), shouldn't *talking* (нужно talk), should *goes* (нужно go). А should text — верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи то же с should",
   "hint": "«Хорошая идея» — *should* + глагол, «плохая идея» — *shouldn't* + глагол. Глагол — без to.",
   "items": [
    {
     "src": "It's a good idea to lock your bike.",
     "task": "Дай этот совет с should. Начни с You.",
     "answers": [
      "You should lock your bike."
     ],
     "why": "Хорошая идея → совет «стоит»: *You should lock*.",
     "wrong": [
      {
       "a": [
        "You should to lock your bike."
       ],
       "why": "После *should* — без to: should *lock*."
      },
      {
       "a": [
        "You shouldn't lock your bike."
       ],
       "why": "Это хорошая идея — значит, «стоит», а не «не стоит»: *should*."
      }
     ],
     "other": "Начни с You should, потом глагол без to.",
     "retry": {
      "src": "It's a good idea to learn the emergency number.",
      "task": "Дай этот совет с should. Начни с You.",
      "answers": [
       "You should learn the emergency number."
      ],
      "why": "Хорошая идея → совет «стоит»: *You should learn*.",
      "wrong": [
       {
        "a": [
         "You should to learn the emergency number."
        ],
        "why": "После *should* — без to: should *learn*."
       },
       {
        "a": [
         "You shouldn't learn the emergency number."
        ],
        "why": "Это хорошая идея — значит, «стоит», а не «не стоит»: *should*."
       }
      ],
      "other": "Начни с You should, потом глагол без to."
     }
    },
    {
     "src": "It's a bad idea to walk through the park at night.",
     "task": "Дай этот совет с shouldn't. Начни с You.",
     "answers": [
      "You shouldn't walk through the park at night.",
      "You should not walk through the park at night."
     ],
     "why": "Плохая идея → совет «не стоит»: *You shouldn't walk*.",
     "wrong": [
      {
       "a": [
        "You shouldn't to walk through the park at night."
       ],
       "why": "После *shouldn't* — без to: shouldn't *walk*."
      },
      {
       "a": [
        "You should walk through the park at night."
       ],
       "why": "Это плохая идея — значит, «не стоит»: *shouldn't*."
      }
     ],
     "other": "Начни с You shouldn't, потом глагол без to.",
     "retry": {
      "src": "It's a bad idea to tell people your password.",
      "task": "Дай этот совет с shouldn't. Начни с You.",
      "answers": [
       "You shouldn't tell people your password.",
       "You should not tell people your password."
      ],
      "why": "Плохая идея → совет «не стоит»: *You shouldn't tell*.",
      "wrong": [
       {
        "a": [
         "You shouldn't to tell people your password."
        ],
        "why": "После *shouldn't* — без to: shouldn't *tell*."
       },
       {
        "a": [
         "You should tell people your password."
        ],
        "why": "Это плохая идея — значит, «не стоит»: *shouldn't*."
       }
      ],
      "other": "Начни с You shouldn't, потом глагол без to."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Хороший совет или плохой?",
   "hint": "*should* — «стоит так сделать», *shouldn't* — «не стоит». Подумай, безопасен ли совет.",
   "items": [
    {
     "q": "Ситуация и совет. Совет хороший?",
     "labels": [
      "Хороший совет",
      "Плохой совет"
     ],
     "rows": [
      {
       "s": "Your house is on fire. — You should leave the building at once.",
       "ok": true,
       "why": "Да: при пожаре нужно сразу выйти, совет *should leave* хороший.",
       "brief": "При пожаре — выходить."
      },
      {
       "s": "You see a fight in the street. — You should join in.",
       "ok": false,
       "why": "Плохой совет: в драку вмешиваться *не стоит* — You shouldn't join in. Лучше позвать на помощь.",
       "brief": "Лучше shouldn't join in."
      },
      {
       "s": "Your friend feels ill at school. — She should tell the teacher.",
       "ok": true,
       "why": "Да: заболела — стоит сказать учителю, *should tell*.",
       "brief": "Сказать учителю — стоит."
      },
      {
       "s": "Someone online asks for your password. — You should send it to them.",
       "ok": false,
       "why": "Плохой совет: пароль никому давать *не стоит* — You shouldn't send it.",
       "brief": "Лучше shouldn't send."
      },
      {
       "s": "You're home alone and a stranger knocks. — You shouldn't open the door.",
       "ok": true,
       "why": "Да: незнакомцу дверь открывать *не стоит*.",
       "brief": "Не открывать — верно."
      },
      {
       "s": "You find a wallet in the street. — You should keep the money.",
       "ok": false,
       "why": "Плохой совет: чужие деньги оставлять себе *не стоит*. Лучше You should take it to the police.",
       "brief": "Лучше отнести в полицию."
      }
     ],
     "why": "should — «стоит» (хороший совет), shouldn't — «не стоит». Подумай, что разумно сделать в каждой ситуации.",
     "retry": {
      "q": "Ситуация и совет. Совет хороший?",
      "labels": [
       "Хороший совет",
       "Плохой совет"
      ],
      "rows": [
       {
        "s": "You smell gas in the kitchen. — You should open the windows.",
        "ok": true,
        "why": "Да: запах газа — стоит открыть окна, *should open*.",
        "brief": "Открыть окна — стоит."
       },
       {
        "s": "A stranger offers you a lift home. — You should get in the car.",
        "ok": false,
        "why": "Плохой совет: садиться в машину к незнакомцу *не стоит* — You shouldn't get in.",
        "brief": "Лучше shouldn't get in."
       },
       {
        "s": "Your little brother has cut his hand. — He should wash the cut.",
        "ok": true,
        "why": "Да: порез стоит промыть, *should wash*.",
        "brief": "Промыть — стоит."
       },
       {
        "s": "You're lost in the forest. — You should run in different directions.",
        "ok": false,
        "why": "Плохой совет: бегать *не стоит*. Лучше You should stay in one place and call for help.",
        "brief": "Лучше stay in one place."
       },
       {
        "s": "You're at a big concert. — You shouldn't leave your bag on the floor.",
        "ok": true,
        "why": "Да: сумку без присмотра оставлять *не стоит*.",
        "brief": "Не оставлять — верно."
       },
       {
        "s": "There's a thunderstorm. — You should stand under a tall tree.",
        "ok": false,
        "why": "Плохой совет: в грозу под высоким деревом стоять *не стоит* — You shouldn't stand there.",
        "brief": "Лучше shouldn't stand."
       }
      ],
      "why": "should — «стоит» (хороший совет), shouldn't — «не стоит». Подумай, что разумно сделать в каждой ситуации."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После *should / shouldn't* — глагол как в словаре, без to, -s и -ing.",
   "items": [
    {
     "q": "В какой фразе ошибка?",
     "cards": [
      {
       "t": "should to wait",
       "ok": true,
       "why": "После *should* to не ставят: should wait."
      },
      {
       "t": "should stay",
       "why": "Верно: should + глагол без to."
      },
      {
       "t": "shouldn't go",
       "why": "Верно: shouldn't + глагол без to."
      },
      {
       "t": "she should help",
       "why": "Верно: should не меняется и с she."
      },
      {
       "t": "we shouldn't shout",
       "why": "Верно: shouldn't + глагол без to."
      }
     ],
     "why": "should / shouldn't + глагол как в словаре. Лишнее — should to wait.",
     "retry": {
      "q": "В какой фразе ошибка?",
      "cards": [
       {
        "t": "he should goes",
        "ok": true,
        "why": "После *should* — глагол без -s: he should go."
       },
       {
        "t": "should call",
        "why": "Верно: should + глагол без to."
       },
       {
        "t": "shouldn't run",
        "why": "Верно: shouldn't + глагол без to."
       },
       {
        "t": "he should rest",
        "why": "Верно: should не меняется и с he, глагол без -s."
       },
       {
        "t": "we should leave",
        "why": "Верно: should + глагол без to."
       }
      ],
      "why": "should / shouldn't + глагол как в словаре. Лишнее — he should goes."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "*should* не меняется. А по смыслу: «стоит» — should, «не стоит» — shouldn't.",
   "items": [
    {
     "s": "My dad shoulds fit a new lock on the door.",
     "bad": 2,
     "fix": [
      "should"
     ],
     "why": "*should* не меняется: my dad *should* fit.",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После *should* — без to: should fit."
      }
     ],
     "pick": {
      "3": "*fit* — верно: глагол как в словаре. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Your sister shoulds keep her door locked.",
      "bad": 2,
      "fix": [
       "should"
      ],
      "why": "*should* не меняется: your sister *should* keep.",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После *should* — без to: should keep."
       }
      ],
      "pick": {
       "3": "*keep* — верно: глагол как в словаре. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "It's raining hard. You shouldn't take an umbrella.",
     "bad": 4,
     "fix": [
      "should"
     ],
     "why": "Идёт сильный дождь — зонт брать *стоит*: You *should* take an umbrella.",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После *should* — без to. Здесь нужно просто *should*."
      }
     ],
     "pick": {
      "5": "*take* — верно: глагол как в словаре. Ошибка в смысле слова перед ним."
     },
     "retry": {
      "s": "The ice on the lake is very thin. You should walk on it.",
      "bad": 9,
      "fix": [
       "shouldn't",
       "should not",
       "mustn't"
      ],
      "why": "Лёд тонкий — ходить по нему *не стоит*: You *shouldn't* walk on it.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «должен». А здесь «не стоит»: *shouldn't*."
       }
      ],
      "pick": {
       "10": "*walk* — верно: глагол как в словаре. Ошибка в смысле слова перед ним."
      }
     }
    }
   ]
  }
 ]
};
