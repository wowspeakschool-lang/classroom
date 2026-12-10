/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-continuous",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm writing, she's swimming",
 "memo": {
  "rule": "*Present Continuous* — это то, что происходит *сейчас*. В нём всегда две части: {b:am / is / are} + глагол с окончанием {o:-ing}.",
  "table": {
   "head": [
    "",
    "Полная форма",
    "Краткая форма"
   ],
   "rows": [
    [
     "I",
     "I {b:am} read{o:ing}",
     "I{b:'m} read{o:ing}\nЯ читаю"
    ],
    [
     "he / she / it",
     "She {b:is} swimm{o:ing}",
     "She{b:'s} swimm{o:ing}\nОна плавает"
    ],
    [
     "we / you / they",
     "They {b:are} play{o:ing}",
     "They{b:'re} play{o:ing}\nОни играют"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как добавить {o:-ing}",
    "head": [
     "Глагол",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "почти все",
      "просто + {o:ing}",
      "read → read{o:ing}\nplay → play{o:ing}"
     ],
     [
      "на *-e*",
      "{r:e} убираем",
      "writ{r:e} → writ{o:ing}\ndanc{r:e} → danc{o:ing}"
     ],
     [
      "короткие: согласная + гласная + согласная",
      "последнюю букву {p:удваиваем}",
      "ru{p:n} → ru{p:nn}{o:ing}\nswi{p:m} → swi{p:mm}{o:ing}"
     ],
     [
      "на *-l*",
      "{p:l} удваиваем",
      "trave{p:l} → trave{p:ll}{o:ing}"
     ],
     [
      "на *-ie*",
      "{p:ie} → {p:y}",
      "l{p:ie} → l{p:y}{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She swimming now.",
    "good": "She is swimming now.",
    "why": "Без *is* нельзя: нужны обе части."
   },
   {
    "bad": "I am writeing.",
    "good": "I am writing.",
    "why": "*-e* в конце убираем."
   },
   {
    "bad": "He is runing.",
    "good": "He is running.",
    "why": "Короткое *run*: n удваиваем."
   }
  ],
  "remember": "Две части всегда вместе: *am / is / are* + глагол с *-ing*. Одной части мало!",
  "note": "Подсказки, что действие идёт сейчас: *now* (сейчас), *Look!* (Смотри!), *Listen!* (Слушай!). Буквы w, x, y не удваиваем: play → playing.",
  "examples": [
   {
    "en": "I'm doing my homework now.",
    "ru": "Я сейчас делаю домашнее задание."
   },
   {
    "en": "Look! The cat is sleeping on the sofa.",
    "ru": "Смотри! Кошка спит на диване."
   },
   {
    "en": "Dad is washing the car.",
    "ru": "Папа моет машину."
   },
   {
    "en": "We're having breakfast.",
    "ru": "Мы завтракаем."
   },
   {
    "en": "The children are swimming in the pool.",
    "ru": "Дети плавают в бассейне."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "am, is или are?",
   "say": "Выбери недостающую часть.",
   "hint": "I → *am*; he, she, it (один человек или предмет) → *is*; we, you, they (много) → *are*. Потом глагол с *-ing*.",
   "items": [
    {
     "q": "Look! Tom ___ playing the guitar.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "Tom — это он, она или оно (he, she, it) → *is*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Здесь Tom → *is*."
      },
      {
       "t": "are",
       "why": "*are* — для we, you, they. Tom → *is*."
      }
     ],
     "retry": {
      "q": "Listen! The baby ___ crying.",
      "opts": [
       {
        "t": "are",
        "why": "*are* — для we, you, they. The baby → *is*."
       },
       {
        "t": "is",
        "ok": true,
        "why": "The baby — это он, она или оно (he, she, it) → *is*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Здесь The baby → *is*."
       }
      ]
     }
    },
    {
     "q": "My parents ___ cooking dinner now.",
     "opts": [
      {
       "t": "is",
       "why": "*is* — для одного (he, she, it). My parents → *are*."
      },
      {
       "t": "are",
       "ok": true,
       "why": "My parents — это они (they) → *are*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Здесь My parents → *are*."
      }
     ],
     "retry": {
      "q": "The boys ___ playing football in the park.",
      "opts": [
       {
        "t": "am",
        "why": "*am* — только с I. Здесь The boys → *are*."
       },
       {
        "t": "is",
        "why": "*is* — для одного (he, she, it). The boys → *are*."
       },
       {
        "t": "are",
        "ok": true,
        "why": "The boys — это они (they) → *are*."
       }
      ]
     }
    },
    {
     "q": "I ___ watching a film with my sister.",
     "opts": [
      {
       "t": "am",
       "ok": true,
       "why": "С *I* всегда *am*: I am (I'm) …"
      },
      {
       "t": "is",
       "why": "*is* — для одного (he, she, it). I → *am*."
      },
      {
       "t": "are",
       "why": "*are* — для we, you, they. I → *am*."
      }
     ],
     "retry": {
      "q": "I ___ reading a book about animals.",
      "opts": [
       {
        "t": "is",
        "why": "*is* — для одного (he, she, it). I → *am*."
       },
       {
        "t": "am",
        "ok": true,
        "why": "С *I* всегда *am*: I am (I'm) …"
       },
       {
        "t": "are",
        "why": "*are* — для we, you, they. I → *am*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как пишется с -ing?",
   "say": "Куда положить глагол: как к нему добавить -ing?",
   "hint": "На *-e* — e убираем (write → writing). Короткое слово «согласная + гласная + согласная» — последнюю букву удваиваем (run → running). На *-l* — l удваиваем (travel → travelling). *-ie* → *y* (lie → lying).",
   "items": [
    {
     "cols": [
      "просто + *ing*",
      "*e* убираем + ing",
      "букву удваиваем + ing"
     ],
     "why": "Обычно просто + ing. На -e — e убираем. Короткое «согласная + гласная + согласная» и слова на -l — последнюю букву удваиваем.",
     "cards": [
      {
       "t": "read",
       "c": 0,
       "why": "*reading* — просто + ing."
      },
      {
       "t": "play",
       "c": 0,
       "why": "*playing* — y не удваиваем, просто + ing."
      },
      {
       "t": "watch",
       "c": 0,
       "why": "*watching* — просто + ing."
      },
      {
       "t": "write",
       "c": 1,
       "why": "*writing* — e убираем."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "*dancing* — e убираем."
      },
      {
       "t": "make",
       "c": 1,
       "why": "*making* — e убираем."
      },
      {
       "t": "swim",
       "c": 2,
       "why": "*swimming* — m удваиваем."
      },
      {
       "t": "run",
       "c": 2,
       "why": "*running* — n удваиваем."
      },
      {
       "t": "travel",
       "c": 2,
       "why": "*travelling* — на -l: l удваиваем."
      }
     ],
     "retry": {
      "cols": [
       "просто + *ing*",
       "*e* убираем + ing",
       "букву удваиваем + ing"
      ],
      "why": "Обычно просто + ing. На -e — e убираем. Короткое «согласная + гласная + согласная» и слова на -l — последнюю букву удваиваем.",
      "cards": [
       {
        "t": "cook",
        "c": 0,
        "why": "*cooking* — просто + ing."
       },
       {
        "t": "sleep",
        "c": 0,
        "why": "*sleeping* — просто + ing."
       },
       {
        "t": "fly",
        "c": 0,
        "why": "*flying* — y не удваиваем, просто + ing."
       },
       {
        "t": "ride",
        "c": 1,
        "why": "*riding* — e убираем."
       },
       {
        "t": "have",
        "c": 1,
        "why": "*having* — e убираем."
       },
       {
        "t": "take",
        "c": 1,
        "why": "*taking* — e убираем."
       },
       {
        "t": "sit",
        "c": 2,
        "why": "*sitting* — t удваиваем."
       },
       {
        "t": "shop",
        "c": 2,
        "why": "*shopping* — p удваиваем."
       },
       {
        "t": "get",
        "c": 2,
        "why": "*getting* — t удваиваем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши две части",
   "say": "Впиши *am / is / are* и глагол с -ing, например: is reading.",
   "hint": "I → *am*; he, she, it (один человек или предмет) → *is*; we, you, they (много) → *are*. Потом глагол с *-ing*. На *-e* — e убираем (write → writing). Короткое слово «согласная + гласная + согласная» — последнюю букву удваиваем (run → running). На *-l* — l удваиваем (travel → travelling). *-ie* → *y* (lie → lying).",
   "items": [
    {
     "q": "Mum ___ a cake for my birthday. (make)",
     "answers": [
      "is making",
      "'s making"
     ],
     "why": "Mum (она) → *is*; make: e убираем → *making*.",
     "wrong": [
      {
       "a": [
        "making"
       ],
       "why": "Не хватает первой части: Mum (она) → *is making*."
      },
      {
       "a": [
        "is makeing"
       ],
       "why": "Ошибка в -ing: e убираем → *making*."
      },
      {
       "a": [
        "are making"
       ],
       "why": "Mum (она) → *is*, а не are."
      }
     ],
     "other": "Нужны две части: *is* + глагол make с -ing.",
     "retry": {
      "q": "Grandma ___ a letter to her friend. (write)",
      "answers": [
       "is writing",
       "'s writing"
      ],
      "why": "Grandma (она) → *is*; write: e убираем → *writing*.",
      "wrong": [
       {
        "a": [
         "writing"
        ],
        "why": "Не хватает первой части: Grandma (она) → *is writing*."
       },
       {
        "a": [
         "is writeing"
        ],
        "why": "Ошибка в -ing: e убираем → *writing*."
       },
       {
        "a": [
         "are writing"
        ],
        "why": "Grandma (она) → *is*, а не are."
       }
      ],
      "other": "Нужны две части: *is* + глагол write с -ing."
     }
    },
    {
     "q": "Look! The dogs ___ in the park. (run)",
     "answers": [
      "are running"
     ],
     "why": "The dogs (они) → *are*; run: n удваиваем → *running*.",
     "wrong": [
      {
       "a": [
        "running"
       ],
       "why": "Не хватает первой части: The dogs (они) → *are running*."
      },
      {
       "a": [
        "are runing"
       ],
       "why": "Ошибка в -ing: n удваиваем → *running*."
      },
      {
       "a": [
        "is running"
       ],
       "why": "The dogs (они) → *are*, а не is."
      }
     ],
     "other": "Нужны две части: *are* + глагол run с -ing.",
     "retry": {
      "q": "Look! The children ___ in the lake. (swim)",
      "answers": [
       "are swimming"
      ],
      "why": "The children (они) → *are*; swim: m удваиваем → *swimming*.",
      "wrong": [
       {
        "a": [
         "swimming"
        ],
        "why": "Не хватает первой части: The children (они) → *are swimming*."
       },
       {
        "a": [
         "are swiming"
        ],
        "why": "Ошибка в -ing: m удваиваем → *swimming*."
       },
       {
        "a": [
         "is swimming"
        ],
        "why": "The children (они) → *are*, а не is."
       }
      ],
      "other": "Нужны две части: *are* + глагол swim с -ing."
     }
    },
    {
     "q": "Shh! Grandpa ___ on the sofa. (lie)",
     "answers": [
      "is lying",
      "'s lying"
     ],
     "why": "Grandpa (он) → *is*; lie: ie → y → *lying*.",
     "wrong": [
      {
       "a": [
        "lying"
       ],
       "why": "Не хватает первой части: Grandpa (он) → *is lying*."
      },
      {
       "a": [
        "is lieing",
        "is liing"
       ],
       "why": "Ошибка в -ing: ie → y → *lying*."
      },
      {
       "a": [
        "are lying"
       ],
       "why": "Grandpa (он) → *is*, а не are."
      }
     ],
     "other": "Нужны две части: *is* + глагол lie с -ing.",
     "retry": {
      "q": "My uncle ___ around Italy at the moment. (travel)",
      "answers": [
       "is travelling",
       "'s travelling"
      ],
      "why": "My uncle (он) → *is*; travel: l удваиваем → *travelling*.",
      "wrong": [
       {
        "a": [
         "travelling"
        ],
        "why": "Не хватает первой части: My uncle (он) → *is travelling*."
       },
       {
        "a": [
         "is traveling"
        ],
        "why": "В британском английском (как в учебнике) на -l букву удваиваем: *travelling*."
       },
       {
        "a": [
         "are travelling"
        ],
        "why": "My uncle (он) → *is*, а не are."
       }
      ],
      "other": "Нужны две части: *is* + глагол travel с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок другу",
   "hint": "I → *am*; he, she, it (один человек или предмет) → *is*; we, you, they (много) → *are*. Потом глагол с *-ing*.",
   "items": [
    {
     "names": [
      "Ben",
      "Mia"
     ],
     "scene": "Миа звонит Бену в субботу утром.",
     "lines": [
      {
       "who": 1,
       "t": "Hi, Ben! Where are you?"
      },
      {
       "who": 0,
       "t": "I'm at the park. I ___ my bike.",
       "opts": [
        {
         "t": "am riding",
         "ok": true,
         "why": "I + *am* + *riding*: e в ride убираем."
        },
        {
         "t": "am rideing",
         "why": "В *ride* на конце e — её убираем: *riding*."
        },
        {
         "t": "riding",
         "why": "Не хватает первой части: I *am* riding."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And where's Lucy?"
      },
      {
       "who": 0,
       "t": "She's here too. She ___ on the grass with her dog.",
       "opts": [
        {
         "t": "is sitting",
         "ok": true,
         "why": "She → *is*; sit — короткое слово, t удваиваем: *sitting*."
        },
        {
         "t": "is siting",
         "why": "*sit* — короткое «согласная + гласная + согласная», t удваиваем: *sitting*."
        },
        {
         "t": "are sitting",
         "why": "She — одна → *is*, а не are: *is sitting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And you?"
      },
      {
       "who": 1,
       "t": "I'm at home. Mum and I ___ pancakes!",
       "opts": [
        {
         "t": "are making",
         "ok": true,
         "why": "Mum and I — это we (много) → *are*; make → *making*."
        },
        {
         "t": "is making",
         "why": "Mum and I — двое, это we → *are making*."
        },
        {
         "t": "are makeing",
         "why": "В *make* e убираем: *making*."
        }
       ]
      }
     ],
     "why": "I am riding, she is sitting, we are making — две части и правильное -ing.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Сэм звонит Кейт вечером.",
      "lines": [
       {
        "who": 1,
        "t": "Hi, Kate! Are you busy?"
       },
       {
        "who": 0,
        "t": "A little. I ___ my homework.",
        "opts": [
         {
          "t": "am doing",
          "ok": true,
          "why": "I + *am* + *doing*."
         },
         {
          "t": "is doing",
          "why": "*is* — для he, she, it. С I — *am*: I am doing."
         },
         {
          "t": "doing",
          "why": "Не хватает первой части: I *am* doing."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is your brother at home?"
       },
       {
        "who": 0,
        "t": "Yes, he ___ in the garden. It's so funny!",
        "opts": [
         {
          "t": "is dancing",
          "ok": true,
          "why": "He → *is*; в dance e убираем: *dancing*."
         },
         {
          "t": "is danceing",
          "why": "В *dance* на конце e — её убираем: *dancing*."
         },
         {
          "t": "are dancing",
          "why": "He — один → *is*, а не are."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! My cats ___ around the room now!",
        "opts": [
         {
          "t": "are running",
          "ok": true,
          "why": "My cats — много → *are*; run → n удваиваем: *running*."
         },
         {
          "t": "are runing",
          "why": "*run* — короткое слово, n удваиваем: *running*."
         },
         {
          "t": "is running",
          "why": "Cats — много → *are*, а не is."
         }
        ]
       }
      ],
      "why": "I am doing, he is dancing, my cats are running."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди помощников",
   "hint": "Ищи *am / is / are*, после которых идёт глагол с *-ing*. Если после is стоит не глагол (It is Sunday, is happy) — это просто «есть, является».",
   "items": [
    {
     "task": "Нажми на все *am / is / are*, которые помогают глаголу с -ing.",
     "text": "It is Sunday. Dad is washing the car. My sister is happy. She is playing with the dog. I am reading a book.",
     "ok": [
      4,
      13,
      19
     ],
     "notes": {
      "1": "*It is Sunday* — «сегодня воскресенье». Глагола с -ing после is нет.",
      "10": "*is happy* — «счастлива». Глагола с -ing нет.",
      "5": "*washing* — это сам глагол с -ing. Отметить нужно его помощника *is*."
     },
     "why": "is washing, is playing, am reading — две части Present Continuous. It is Sunday, is happy — без -ing.",
     "retry": {
      "task": "Нажми на все *am / is / are*, которые помогают глаголу с -ing.",
      "text": "It is very hot today. Mum is working in the garden. The flowers are beautiful. The boys are swimming in the pool. I am sitting under a tree.",
      "ok": [
       6,
       17,
       23
      ],
      "notes": {
       "1": "*It is very hot* — «очень жарко». Глагола с -ing после is нет.",
       "13": "*are beautiful* — «красивые». Глагола с -ing нет.",
       "7": "*working* — это сам глагол с -ing. Отметить нужно его помощника *is*."
      },
      "why": "is working, are swimming, am sitting — две части Present Continuous. It is hot, are beautiful — без -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Глагол и его -ing",
   "say": "Соедини глагол с его формой на -ing.",
   "hint": "На *-e* — e убираем (write → writing). Короткое слово «согласная + гласная + согласная» — последнюю букву удваиваем (run → running). На *-l* — l удваиваем (travel → travelling). *-ie* → *y* (lie → lying).",
   "items": [
    {
     "pairs": [
      {
       "l": "swim",
       "r": "swimming",
       "why": "Короткое слово: m удваиваем."
      },
      {
       "l": "write",
       "r": "writing",
       "why": "На -e: e убираем."
      },
      {
       "l": "travel",
       "r": "travelling",
       "why": "На -l: l удваиваем."
      },
      {
       "l": "lie",
       "r": "lying",
       "why": "-ie → y."
      },
      {
       "l": "play",
       "r": "playing",
       "why": "y не удваиваем — просто + ing."
      },
      {
       "l": "ride",
       "r": "riding",
       "why": "На -e: e убираем."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "run",
        "r": "running",
        "why": "Короткое слово: n удваиваем."
       },
       {
        "l": "dance",
        "r": "dancing",
        "why": "На -e: e убираем."
       },
       {
        "l": "travel",
        "r": "travelling",
        "why": "На -l: l удваиваем."
       },
       {
        "l": "tie",
        "r": "tying",
        "why": "-ie → y."
       },
       {
        "l": "read",
        "r": "reading",
        "why": "Просто + ing."
       },
       {
        "l": "come",
        "r": "coming",
        "why": "На -e: e убираем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Проверь обе части: правильно ли выбрано *am / is / are* и правильно ли написан глагол с *-ing*.",
   "items": [
    {
     "s": "Look! The dog is runing in the garden.",
     "bad": 4,
     "fix": [
      "running"
     ],
     "opts": [
      "running",
      "runs",
      "runeing"
     ],
     "why": "*run* — короткое слово, n удваиваем: *running*.",
     "wrong": [
      {
       "a": [
        "runs"
       ],
       "why": "После *is* нужен глагол с -ing: is *running*."
      },
      {
       "a": [
        "runeing"
       ],
       "why": "В run нет буквы e. Короткое слово — удваиваем n: *running*."
      }
     ],
     "pick": {
      "3": "*is* — верно: the dog — один → is.",
      "2": "*dog* — верно. Ошибка в глаголе с -ing."
     },
     "retry": {
      "s": "Look! The boy is siting on the wall.",
      "bad": 4,
      "fix": [
       "sitting"
      ],
      "opts": [
       "sitting",
       "sits",
       "siteing"
      ],
      "why": "*sit* — короткое слово, t удваиваем: *sitting*.",
      "wrong": [
       {
        "a": [
         "sits"
        ],
        "why": "После *is* нужен глагол с -ing: is *sitting*."
       },
       {
        "a": [
         "siteing"
        ],
        "why": "В sit нет буквы e. Короткое слово — удваиваем t: *sitting*."
       }
      ],
      "pick": {
       "3": "*is* — верно: the boy — один → is.",
       "2": "*boy* — верно. Ошибка в глаголе с -ing."
      }
     }
    },
    {
     "s": "My friends is having lunch now.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "opts": [
      "are",
      "am",
      "be"
     ],
     "why": "My friends — много (they) → *are*: My friends *are* having lunch.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Friends — много → *are*."
      },
      {
       "a": [
        "be"
       ],
       "why": "*be* так не ставят. Friends — много → *are*."
      }
     ],
     "pick": {
      "3": "*having* — верно: have → e убираем. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "We is watching a cartoon.",
      "bad": 1,
      "fix": [
       "are"
      ],
      "opts": [
       "are",
       "am",
       "be"
      ],
      "why": "We → *are*: We *are* watching a cartoon.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. С we — *are*."
       },
       {
        "a": [
         "be"
        ],
        "why": "*be* так не ставят. С we — *are*."
       }
      ],
      "pick": {
       "2": "*watching* — верно. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "Kate is danceing in her room.",
     "bad": 2,
     "fix": [
      "dancing"
     ],
     "opts": [
      "dancing",
      "dance",
      "dances"
     ],
     "why": "В *dance* e на конце убираем: *dancing*.",
     "wrong": [
      {
       "a": [
        "dance"
       ],
       "why": "После *is* нужен глагол с -ing, а e в dance убираем: *dancing*."
      },
      {
       "a": [
        "dances"
       ],
       "why": "После *is* нужен глагол с -ing: is *dancing*."
      }
     ],
     "pick": {
      "1": "*is* — верно: Kate — одна → is."
     },
     "retry": {
      "s": "Mum is makeing a salad.",
      "bad": 2,
      "fix": [
       "making"
      ],
      "opts": [
       "making",
       "make",
       "makes"
      ],
      "why": "В *make* e на конце убираем: *making*.",
      "wrong": [
       {
        "a": [
         "make"
        ],
        "why": "После *is* нужен глагол с -ing, а e в make убираем: *making*."
       },
       {
        "a": [
         "makes"
        ],
        "why": "После *is* нужен глагол с -ing: is *making*."
       }
      ],
      "pick": {
       "1": "*is* — верно: Mum — одна → is."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: есть ли *am / is / are*, подходит ли оно и правильно ли написано -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Look! Tom is climbing a tree.",
       "ok": true,
       "why": "Всё верно: Tom → *is*, climb + ing.",
       "brief": "is climbing."
      },
      {
       "s": "My sister writing a text message.",
       "ok": false,
       "why": "Не хватает *is*: My sister *is writing* a text message.",
       "brief": "нужно is."
      },
      {
       "s": "I am swiming in the sea.",
       "ok": false,
       "why": "*swim* — короткое слово, m удваиваем: I am *swimming*.",
       "brief": "swimming."
      },
      {
       "s": "We are having dinner now.",
       "ok": true,
       "why": "Всё верно: we → *are*, have → e убираем: *having*.",
       "brief": "are having."
      },
      {
       "s": "The cats is sleeping on the bed.",
       "ok": false,
       "why": "Cats — много → *are*: The cats *are* sleeping.",
       "brief": "cats → are."
      },
      {
       "s": "Dad is travelling to London.",
       "ok": true,
       "why": "Всё верно: Dad → *is*; travel → l удваиваем: *travelling*.",
       "brief": "is travelling."
      }
     ],
     "why": "Две части: am/is/are + -ing. На -e — e убираем, короткие слова и -l — удваиваем букву.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Listen! Ann is singing a song.",
        "ok": true,
        "why": "Всё верно: Ann → *is*, sing + ing.",
        "brief": "is singing."
       },
       {
        "s": "My brothers playing chess.",
        "ok": false,
        "why": "Не хватает *are*: My brothers *are playing* chess.",
        "brief": "нужно are."
       },
       {
        "s": "I am geting dressed.",
        "ok": false,
        "why": "*get* — короткое слово, t удваиваем: I am *getting* dressed.",
        "brief": "getting."
       },
       {
        "s": "They are riding their bikes.",
        "ok": true,
        "why": "Всё верно: they → *are*, ride → e убираем: *riding*.",
        "brief": "are riding."
       },
       {
        "s": "Mum are cooking in the kitchen.",
        "ok": false,
        "why": "Mum — одна → *is*: Mum *is* cooking.",
        "brief": "Mum → is."
       },
       {
        "s": "The dog is lying in the sun.",
        "ok": true,
        "why": "Всё верно: dog → *is*; lie → ie → y: *lying*.",
        "brief": "is lying."
       }
      ],
      "why": "Две части: am/is/are + -ing. На -e — e убираем, короткие слова и -l — удваиваем букву, -ie → y."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Слова даны через «/». Напиши всё предложение целиком.",
   "hint": "I → *am*; he, she, it (один человек или предмет) → *is*; we, you, they (много) → *are*. Потом глагол с *-ing*. На *-e* — e убираем (write → writing). Короткое слово «согласная + гласная + согласная» — последнюю букву удваиваем (run → running). На *-l* — l удваиваем (travel → travelling). *-ie* → *y* (lie → lying).",
   "items": [
    {
     "src": "Tom / swim / in the sea",
     "task": "Составь предложение: что происходит сейчас.",
     "answers": [
      "Tom is swimming in the sea.",
      "Tom's swimming in the sea."
     ],
     "why": "Tom → *is*; swim → m удваиваем: *swimming*.",
     "wrong": [
      {
       "a": [
        "Tom is swiming in the sea."
       ],
       "why": "*swim* — короткое слово, m удваиваем: *swimming*."
      },
      {
       "a": [
        "Tom swimming in the sea."
       ],
       "why": "Не хватает *is*: Tom *is swimming*."
      },
      {
       "a": [
        "Tom are swimming in the sea."
       ],
       "why": "Tom — один → *is*, а не are."
      }
     ],
     "other": "Нужны две части: am / is / are + глагол с -ing.",
     "retry": {
      "src": "Lucy / run / to school",
      "task": "Составь предложение: что происходит сейчас.",
      "answers": [
       "Lucy is running to school.",
       "Lucy's running to school."
      ],
      "why": "Lucy → *is*; run → n удваиваем: *running*.",
      "wrong": [
       {
        "a": [
         "Lucy is runing to school."
        ],
        "why": "*run* — короткое слово, n удваиваем: *running*."
       },
       {
        "a": [
         "Lucy running to school."
        ],
        "why": "Не хватает *is*: Lucy *is running*."
       },
       {
        "a": [
         "Lucy are running to school."
        ],
        "why": "Lucy — одна → *is*, а не are."
       }
      ],
      "other": "Нужны две части: am / is / are + глагол с -ing."
     }
    },
    {
     "src": "I / write / an email",
     "task": "Составь предложение: что происходит сейчас.",
     "answers": [
      "I am writing an email.",
      "I'm writing an email."
     ],
     "why": "I → *am*; write → e убираем: *writing*.",
     "wrong": [
      {
       "a": [
        "I am writeing an email.",
        "I'm writeing an email."
       ],
       "why": "В *write* e на конце убираем: *writing*."
      },
      {
       "a": [
        "I writing an email."
       ],
       "why": "Не хватает *am*: I *am writing*."
      },
      {
       "a": [
        "I is writing an email."
       ],
       "why": "С I — только *am*."
      }
     ],
     "other": "Нужны две части: am / is / are + глагол с -ing.",
     "retry": {
      "src": "I / make / a sandwich",
      "task": "Составь предложение: что происходит сейчас.",
      "answers": [
       "I am making a sandwich.",
       "I'm making a sandwich."
      ],
      "why": "I → *am*; make → e убираем: *making*.",
      "wrong": [
       {
        "a": [
         "I am makeing a sandwich.",
         "I'm makeing a sandwich."
        ],
        "why": "В *make* e на конце убираем: *making*."
       },
       {
        "a": [
         "I making a sandwich."
        ],
        "why": "Не хватает *am*: I *am making*."
       },
       {
        "a": [
         "I is making a sandwich."
        ],
        "why": "С I — только *am*."
       }
      ],
      "other": "Нужны две части: am / is / are + глагол с -ing."
     }
    },
    {
     "src": "My friends / sit / in the café",
     "task": "Составь предложение: что происходит сейчас.",
     "answers": [
      "My friends are sitting in the café.",
      "My friends are sitting in the cafe."
     ],
     "why": "My friends — много → *are*; sit → t удваиваем: *sitting*.",
     "wrong": [
      {
       "a": [
        "My friends are siting in the café.",
        "My friends are siting in the cafe."
       ],
       "why": "*sit* — короткое слово, t удваиваем: *sitting*."
      },
      {
       "a": [
        "My friends is sitting in the café.",
        "My friends is sitting in the cafe."
       ],
       "why": "Friends — много → *are*, а не is."
      },
      {
       "a": [
        "My friends sitting in the café.",
        "My friends sitting in the cafe."
       ],
       "why": "Не хватает *are*: My friends *are sitting*."
      }
     ],
     "other": "Нужны две части: am / is / are + глагол с -ing.",
     "retry": {
      "src": "The girls / shop / in town",
      "task": "Составь предложение: что происходит сейчас.",
      "answers": [
       "The girls are shopping in town."
      ],
      "why": "The girls — много → *are*; shop → p удваиваем: *shopping*.",
      "wrong": [
       {
        "a": [
         "The girls are shoping in town."
        ],
        "why": "*shop* — короткое слово, p удваиваем: *shopping*."
       },
       {
        "a": [
         "The girls is shopping in town."
        ],
        "why": "Girls — много → *are*, а не is."
       },
       {
        "a": [
         "The girls shopping in town."
        ],
        "why": "Не хватает *are*: The girls *are shopping*."
       }
      ],
      "other": "Нужны две части: am / is / are + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди слово с ошибкой",
   "hint": "На *-e* — e убираем (write → writing). Короткое слово «согласная + гласная + согласная» — последнюю букву удваиваем (run → running). На *-l* — l удваиваем (travel → travelling). *-ie* → *y* (lie → lying).",
   "items": [
    {
     "q": "Три слова написаны правильно. Какое — с ошибкой?",
     "cards": [
      {
       "t": "making",
       "why": "Верно: make → e убираем → making."
      },
      {
       "t": "swimming",
       "why": "Верно: swim → m удваиваем → swimming."
      },
      {
       "t": "comeing",
       "ok": true,
       "why": "Ошибка: в come e убираем → *coming*."
      },
      {
       "t": "playing",
       "why": "Верно: play → просто + ing."
      }
     ],
     "why": "making, swimming, playing — верно; правильно *coming*.",
     "retry": {
      "q": "Три слова написаны правильно. Какое — с ошибкой?",
      "cards": [
       {
        "t": "writing",
        "why": "Верно: write → e убираем → writing."
       },
       {
        "t": "geting",
        "ok": true,
        "why": "Ошибка: get — короткое слово, t удваиваем → *getting*."
       },
       {
        "t": "lying",
        "why": "Верно: lie → ie → y → lying."
       },
       {
        "t": "reading",
        "why": "Верно: read → просто + ing."
       }
      ],
      "why": "writing, lying, reading — верно; правильно *getting*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала кто, потом *am / is / are*, потом глагол с -ing, потом остальное.",
   "items": [
    {
     "ru": "Мой младший брат сейчас спит.",
     "words": [
      "my",
      "little",
      "brother",
      "is",
      "sleeping",
      "now"
     ],
     "extra": [
      "are"
     ],
     "answer": "My little brother is sleeping now.",
     "alt": [
      "Now my little brother is sleeping."
     ],
     "why": "Brother → *is* + *sleeping*.",
     "wrong": [
      {
       "a": "my little brother sleeping is now",
       "why": "*is* стоит перед глаголом с -ing: is sleeping."
      }
     ],
     "extraWhy": {
      "are": "Brother — один → *is*, а не are."
     },
     "other": "Порядок: My little brother + is + sleeping + now.",
     "retry": {
      "ru": "Моя сестра сейчас рисует.",
      "words": [
       "my",
       "sister",
       "is",
       "drawing",
       "now"
      ],
      "extra": [
       "are"
      ],
      "answer": "My sister is drawing now.",
      "alt": [
       "Now my sister is drawing."
      ],
      "why": "Sister → *is* + *drawing*.",
      "wrong": [
       {
        "a": "my sister drawing is now",
        "why": "*is* стоит перед глаголом с -ing: is drawing."
       }
      ],
      "extraWhy": {
       "are": "Sister — одна → *is*, а не are."
      },
      "other": "Порядок: My sister + is + drawing + now."
     }
    },
    {
     "ru": "Дети бегут к морю.",
     "words": [
      "the",
      "children",
      "are",
      "running",
      "to",
      "the",
      "sea"
     ],
     "extra": [
      "is"
     ],
     "answer": "The children are running to the sea.",
     "why": "Children — много → *are* + *running* (n удваиваем).",
     "extraWhy": {
      "is": "Children — много (они) → *are*, а не is."
     },
     "other": "Порядок: The children + are + running + to the sea.",
     "retry": {
      "ru": "Мальчики плавают в реке.",
      "words": [
       "the",
       "boys",
       "are",
       "swimming",
       "in",
       "the",
       "river"
      ],
      "extra": [
       "is"
      ],
      "answer": "The boys are swimming in the river.",
      "why": "Boys — много → *are* + *swimming* (m удваиваем).",
      "extraWhy": {
       "is": "Boys — много (они) → *are*, а не is."
      },
      "other": "Порядок: The boys + are + swimming + in the river."
     }
    }
   ]
  }
 ]
};
