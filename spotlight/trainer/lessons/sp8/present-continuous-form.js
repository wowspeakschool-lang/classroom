/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-continuous-form",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm reading, she's swimming, they're making",
 "memo": {
  "rule": "*Present Continuous* — «происходит прямо сейчас, в процессе». Строим так: {p:am / is / are} + глагол с {o:-ing}.",
  "table": {
   "head": [
    "",
    "Пример",
    "Коротко"
   ],
   "rows": [
    [
     "I",
     "I {p:am} read{o:ing}.\nЯ читаю.",
     "I{p:'m} reading."
    ],
    [
     "{b:he, she, it}",
     "She {p:is} read{o:ing}.\nОна читает.",
     "She{p:'s} reading."
    ],
    [
     "you, we, they",
     "They {p:are} read{o:ing}.\nОни читают.",
     "They{p:'re} reading."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как добавить -ing",
    "head": [
     "Глагол",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "почти все",
      "+ {o:ing}",
      "read{o:ing}, talk{o:ing}\nwatch{o:ing}, study{o:ing}"
     ],
     [
      "на *-e*",
      "e убираем,\n+ {o:ing}",
      "mak{o:ing}, shar{o:ing}\nwrit{o:ing}, explor{o:ing}"
     ],
     [
      "одна гласная + одна согласная, ударение в конце",
      "согласную удваиваем",
      "sit{o:ting}, put{o:ting}\nswim{o:ming}, begin{o:ning}"
     ],
     [
      "ударение *не* в конце",
      "не удваиваем",
      "open{o:ing}, visit{o:ing}\nlisten{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She reading a book.",
    "good": "She is reading a book.",
    "why": "Без *is* нельзя: am / is / are + -ing."
   },
   {
    "bad": "We are writeing a story.",
    "good": "We are writing a story.",
    "why": "На -e: e убираем — writ{o:ing}."
   },
   {
    "bad": "He is siting next to me.",
    "good": "He is sitting next to me.",
    "why": "Гласная + согласная → удваиваем: sit{o:ting}."
   }
  ],
  "remember": "Два кусочка, оба обязательны: {p:am / is / are} *и* глагол с {o:-ing}.",
  "note": "beGIN → beginning: ударение в конце, удваиваем. OPen, VISit → opening, visiting: ударение в начале, не удваиваем.",
  "examples": [
   {
    "en": "Look! Kate is chatting with the new boy.",
    "ru": "Смотри! Кейт болтает с новеньким."
   },
   {
    "en": "I'm writing a message to my cousin.",
    "ru": "Я пишу сообщение двоюродному брату."
   },
   {
    "en": "The kids are swimming in the lake.",
    "ru": "Дети плавают в озере."
   },
   {
    "en": "We're making a cake for Mum's birthday.",
    "ru": "Мы печём торт на мамин день рождения."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как добавить -ing?",
   "say": "Разложи глаголы по столбикам.",
   "hint": "Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "cols": [
      "+ ing",
      "e → ing",
      "удвоить + ing"
     ],
     "cards": [
      {
       "t": "read",
       "c": 0,
       "why": "read → read*ing*: просто +ing."
      },
      {
       "t": "watch",
       "c": 0,
       "why": "watch → watch*ing*: просто +ing."
      },
      {
       "t": "open",
       "c": 0,
       "why": "open → open*ing*: ударение на первый слог (OPen), поэтому n не удваиваем."
      },
      {
       "t": "make",
       "c": 1,
       "why": "make → mak*ing*: e на конце убираем."
      },
      {
       "t": "share",
       "c": 1,
       "why": "share → shar*ing*: e на конце убираем."
      },
      {
       "t": "write",
       "c": 1,
       "why": "write → writ*ing*: e на конце убираем (и t не удваиваем)."
      },
      {
       "t": "sit",
       "c": 2,
       "why": "sit → si*tting*: одна гласная + одна согласная — удваиваем t."
      },
      {
       "t": "swim",
       "c": 2,
       "why": "swim → swi*mming*: одна гласная + одна согласная — удваиваем m."
      },
      {
       "t": "begin",
       "c": 2,
       "why": "begin → begi*nning*: ударение на последний слог (beGIN) — удваиваем n."
      }
     ],
     "why": "Просто +ing — большинство и open; на -e — e убираем; короткие sit, swim и beGIN — удваиваем согласную.",
     "retry": {
      "cols": [
       "+ ing",
       "e → ing",
       "удвоить + ing"
      ],
      "cards": [
       {
        "t": "talk",
        "c": 0,
        "why": "talk → talk*ing*: просто +ing."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "visit → visit*ing*: ударение на первый слог (VISit), поэтому t не удваиваем."
       },
       {
        "t": "study",
        "c": 0,
        "why": "study → study*ing*: просто +ing, y не меняется."
       },
       {
        "t": "come",
        "c": 1,
        "why": "come → com*ing*: e на конце убираем."
       },
       {
        "t": "dance",
        "c": 1,
        "why": "dance → danc*ing*: e на конце убираем."
       },
       {
        "t": "explore",
        "c": 1,
        "why": "explore → explor*ing*: e на конце убираем."
       },
       {
        "t": "run",
        "c": 2,
        "why": "run → ru*nning*: одна гласная + одна согласная — удваиваем n."
       },
       {
        "t": "put",
        "c": 2,
        "why": "put → pu*tting*: одна гласная + одна согласная — удваиваем t."
       },
       {
        "t": "chat",
        "c": 2,
        "why": "chat → cha*tting*: одна гласная + одна согласная — удваиваем t."
       }
      ],
      "why": "Просто +ing — большинство и visit; на -e — e убираем; короткие run, put, chat — удваиваем согласную."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "am, is или are?",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing.",
   "items": [
    {
     "q": "Look! Mark ___ talking to our new neighbour.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "Mark — один, «он» → *is* talking."
      },
      {
       "t": "are",
       "why": "are — для you, we, they и «много». Mark — «он»: *is*."
      },
      {
       "t": "am",
       "why": "am — только с I. Mark — «он»: *is*."
      }
     ],
     "retry": {
      "q": "Listen! Lucy ___ playing the piano.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Lucy — одна, «она» → *is* playing."
       },
       {
        "t": "are",
        "why": "are — для you, we, they и «много». Lucy — «она»: *is*."
       },
       {
        "t": "am",
        "why": "am — только с I. Lucy — «она»: *is*."
       }
      ]
     }
    },
    {
     "q": "My friends ___ waiting for me outside.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "friends — «они» → *are* waiting."
      },
      {
       "t": "is",
       "why": "is — для he, she, it. friends — «они»: *are*."
      },
      {
       "t": "am",
       "why": "am — только с I. friends — «они»: *are*."
      }
     ],
     "retry": {
      "q": "Tom and Ben ___ having lunch in the canteen.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "Tom and Ben — их двое, «они» → *are* having."
       },
       {
        "t": "is",
        "why": "is — для одного. Tom and Ben — «они»: *are*."
       },
       {
        "t": "am",
        "why": "am — только с I. Tom and Ben — «они»: *are*."
       }
      ]
     }
    },
    {
     "q": "I ___ getting ready for the party.",
     "opts": [
      {
       "t": "am",
       "ok": true,
       "why": "I → *am* getting."
      },
      {
       "t": "is",
       "why": "is — для he, she, it. С I — *am*."
      },
      {
       "t": "are",
       "why": "are — для you, we, they. С I — *am*."
      }
     ],
     "retry": {
      "q": "I ___ texting my best friend.",
      "opts": [
       {
        "t": "am",
        "ok": true,
        "why": "I → *am* texting."
       },
       {
        "t": "is",
        "why": "is — для he, she, it. С I — *am*."
       },
       {
        "t": "are",
        "why": "are — для you, we, they. С I — *am*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что сейчас происходит?",
   "hint": "Нужны глаголы с -ing, перед которыми стоит am / is / are (или 'm, 's, 're). Но -ing бывает и в конце обычных слов: morning, something — это не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing — то, что происходит прямо сейчас.",
     "text": "It's Saturday morning. Mum is making pancakes and Dad is reading something on his phone. My little brother is sitting under the table with the cat. I'm writing this message to you!",
     "ok": [
      5,
      10,
      19,
      27
     ],
     "why": "Сейчас происходит: is making, is reading, is sitting, am writing. А morning и something — обычные слова, не глаголы.",
     "notes": {
      "2": "*morning* — «утро», это не глагол, хотя кончается на -ing.",
      "11": "*something* — «что-то», это не глагол, хотя кончается на -ing.",
      "4": "*is* — помощник. Отметь сам глагол с -ing после него."
     },
     "retry": {
      "task": "Нажми на все глаголы с -ing — то, что происходит прямо сейчас.",
      "text": "This evening our street is very noisy. The neighbours are having a party. Their kids are dancing in the garden and an old man is singing something. Our dog is barking at everyone!",
      "ok": [
       10,
       16,
       25,
       30
      ],
      "why": "Сейчас происходит: are having, are dancing, is singing, is barking. А evening и something — обычные слова, не глаголы.",
      "notes": {
       "1": "*evening* — «вечер», это не глагол, хотя кончается на -ing.",
       "26": "*something* — «что-то», это не глагол, хотя кончается на -ing.",
       "9": "*are* — помощник. Отметь сам глагол с -ing после него."
      }
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши am / is / are + -ing",
   "say": "Впиши два слова: am / is / are и глагол из скобок с -ing.",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing. Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "q": "Kate ___ (swim) in the lake right now.",
     "answers": [
      "is swimming",
      "'s swimming"
     ],
     "why": "Kate — «она» → *is*; swim: одна гласная + m → удваиваем: *swimming*.",
     "wrong": [
      {
       "a": [
        "is swiming"
       ],
       "why": "swim — одна гласная + одна согласная: удваиваем m — *swimming*."
      },
      {
       "a": [
        "swimming"
       ],
       "why": "Нужен ещё помощник: Kate *is* swimming."
      },
      {
       "a": [
        "are swimming"
       ],
       "why": "Kate — «она»: *is*, а не are."
      }
     ],
     "retry": {
      "q": "Ben ___ (run) to the bus stop.",
      "answers": [
       "is running",
       "'s running"
      ],
      "why": "Ben — «он» → *is*; run: одна гласная + n → удваиваем: *running*.",
      "wrong": [
       {
        "a": [
         "is runing"
        ],
        "why": "run — одна гласная + одна согласная: удваиваем n — *running*."
       },
       {
        "a": [
         "running"
        ],
        "why": "Нужен ещё помощник: Ben *is* running."
       },
       {
        "a": [
         "are running"
        ],
        "why": "Ben — «он»: *is*, а не are."
       }
      ]
     }
    },
    {
     "q": "We ___ (make) a poster for the school party.",
     "answers": [
      "are making",
      "'re making"
     ],
     "why": "we → *are*; make на -e → e убираем: *making*.",
     "wrong": [
      {
       "a": [
        "are makeing"
       ],
       "why": "На -e: e убираем — *making*."
      },
      {
       "a": [
        "making"
       ],
       "why": "Нужен ещё помощник: We *are* making."
      },
      {
       "a": [
        "is making"
       ],
       "why": "we — «мы»: *are*, а не is."
      }
     ],
     "retry": {
      "q": "My parents ___ (dance) in the kitchen!",
      "answers": [
       "are dancing"
      ],
      "why": "parents — «они» → *are*; dance на -e → e убираем: *dancing*.",
      "wrong": [
       {
        "a": [
         "are danceing"
        ],
        "why": "На -e: e убираем — *dancing*."
       },
       {
        "a": [
         "dancing"
        ],
        "why": "Нужен ещё помощник: My parents *are* dancing."
       },
       {
        "a": [
         "is dancing"
        ],
        "why": "parents — «они»: *are*, а не is."
       }
      ]
     }
    },
    {
     "q": "I ___ (open) the window. It's hot in here.",
     "answers": [
      "am opening",
      "'m opening"
     ],
     "why": "I → *am*; OPen — ударение на первый слог, n не удваиваем: *opening*.",
     "wrong": [
      {
       "a": [
        "am openning"
       ],
       "why": "Ударение на первый слог (OPen) — не удваиваем: *opening*."
      },
      {
       "a": [
        "opening"
       ],
       "why": "Нужен ещё помощник: I *am* opening."
      },
      {
       "a": [
        "is opening"
       ],
       "why": "С I — *am*, а не is."
      }
     ],
     "retry": {
      "q": "Emma ___ (visit) her grandma at the moment.",
      "answers": [
       "is visiting",
       "'s visiting"
      ],
      "why": "Emma — «она» → *is*; VISit — ударение на первый слог, t не удваиваем: *visiting*.",
      "wrong": [
       {
        "a": [
         "is visitting"
        ],
        "why": "Ударение на первый слог (VISit) — не удваиваем: *visiting*."
       },
       {
        "a": [
         "visiting"
        ],
        "why": "Нужен ещё помощник: Emma *is* visiting."
       },
       {
        "a": [
         "are visiting"
        ],
        "why": "Emma — «она»: *is*, а не are."
       }
      ]
     }
    },
    {
     "q": "Sit down, everyone! The film ___ (begin).",
     "answers": [
      "is beginning",
      "'s beginning"
     ],
     "why": "film — it → *is*; beGIN — ударение в конце, удваиваем n: *beginning*.",
     "wrong": [
      {
       "a": [
        "is begining"
       ],
       "why": "Ударение на последний слог (beGIN) — удваиваем n: *beginning*."
      },
      {
       "a": [
        "beginning"
       ],
       "why": "Нужен ещё помощник: The film *is* beginning."
      },
      {
       "a": [
        "are beginning"
       ],
       "why": "film — it: *is*, а не are."
      }
     ],
     "retry": {
      "q": "Hurry up! The others ___ (get) on the bus.",
      "answers": [
       "are getting",
       "'re getting"
      ],
      "why": "the others — «другие», много → *are*; get: одна гласная + t → удваиваем: *getting*.",
      "wrong": [
       {
        "a": [
         "are geting"
        ],
        "why": "get — одна гласная + одна согласная: удваиваем t — *getting*."
       },
       {
        "a": [
         "getting"
        ],
        "why": "Нужен ещё помощник: The others *are* getting."
       },
       {
        "a": [
         "is getting"
        ],
        "why": "the others — много: *are*, а не is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок в субботу утром",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing. Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "names": [
      "Sam",
      "Kate"
     ],
     "scene": "Сэм звонит Кейт в субботу утром.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Kate! What are you doing?"
      },
      {
       "who": 1,
       "t": "Hi! I ___ breakfast with my family.",
       "opts": [
        {
         "t": "am having",
         "ok": true,
         "why": "I → am; have на -e → e убираем: *am having*."
        },
        {
         "t": "am haveing",
         "why": "На -e: e убираем — *having*."
        },
        {
         "t": "having",
         "why": "Нужен помощник: I *am* having."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, sorry! Is Jack at home?"
      },
      {
       "who": 1,
       "t": "Yes, he ___ to music in his room.",
       "opts": [
        {
         "t": "is listening",
         "ok": true,
         "why": "he → is; LISten — ударение в начале, не удваиваем: *is listening*."
        },
        {
         "t": "is listenning",
         "why": "Ударение на первый слог (LISten) — n не удваиваем: *listening*."
        },
        {
         "t": "are listening",
         "why": "he — «он»: *is*, а не are."
        }
       ]
      },
      {
       "who": 0,
       "t": "Mum and I ___ to the park. Do you want to come?",
       "opts": [
        {
         "t": "are walking",
         "ok": true,
         "why": "Mum and I — «мы» → *are walking*."
        },
        {
         "t": "is walking",
         "why": "Mum and I — это «мы», двое: *are*."
        },
        {
         "t": "walking",
         "why": "Нужен помощник: Mum and I *are* walking."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! Wait, my little sister ___ 'Me too!' Can she come?",
       "opts": [
        {
         "t": "is shouting",
         "ok": true,
         "why": "sister — «она» → *is shouting*."
        },
        {
         "t": "are shouting",
         "why": "sister — одна, «она»: *is*."
        },
        {
         "t": "shouting",
         "why": "Нужен помощник: my little sister *is* shouting."
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course! See you soon!"
      }
     ],
     "why": "I → am having; he → is listening; Mum and I → are walking; sister → is shouting.",
     "retry": {
      "names": [
       "Lucy",
       "Max"
      ],
      "scene": "Люси пишет Максу сообщения с вечеринки у Эммы.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Max! I'm at Emma's party. We ___ a great time!",
        "opts": [
         {
          "t": "are having",
          "ok": true,
          "why": "we → are; have → e убираем: *are having*."
         },
         {
          "t": "is having",
          "why": "we — «мы»: *are*, а не is."
         },
         {
          "t": "are haveing",
          "why": "На -e: e убираем — *having*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! What's happening?"
       },
       {
        "who": 0,
        "t": "Emma ___ the birthday cake.",
        "opts": [
         {
          "t": "is cutting",
          "ok": true,
          "why": "Emma → is; cut: одна гласная + t → удваиваем: *is cutting*."
         },
         {
          "t": "is cuting",
          "why": "cut — одна гласная + одна согласная: удваиваем t — *cutting*."
         },
         {
          "t": "are cutting",
          "why": "Emma — «она»: *is*, а не are."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the others?"
       },
       {
        "who": 0,
        "t": "Some kids ___ in the garden.",
        "opts": [
         {
          "t": "are dancing",
          "ok": true,
          "why": "kids — «они» → are; dance → e убираем: *are dancing*."
         },
         {
          "t": "are danceing",
          "why": "На -e: e убираем — *dancing*."
         },
         {
          "t": "dancing",
          "why": "Нужен помощник: Some kids *are* dancing."
         }
        ]
       },
       {
        "who": 1,
        "t": "And Ben?"
       },
       {
        "who": 0,
        "t": "Ben ___ under the table with Emma's dog!",
        "opts": [
         {
          "t": "is sitting",
          "ok": true,
          "why": "Ben → is; sit: одна гласная + t → удваиваем: *is sitting*."
         },
         {
          "t": "is siting",
          "why": "sit — одна гласная + одна согласная: удваиваем t — *sitting*."
         },
         {
          "t": "are sitting",
          "why": "Ben — «он»: *is*, а не are."
         }
        ]
       }
      ],
      "why": "we → are having; Emma → is cutting; kids → are dancing; Ben → is sitting."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Можно коротко: I'm, she's.",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing. Глагол с -ing не меняется.",
   "items": [
    {
     "src": "I'm chatting online. (Kate)",
     "task": "Перепиши предложение про того, кто в скобках.",
     "answers": [
      "Kate is chatting online.",
      "Kate's chatting online."
     ],
     "why": "Kate — «она» → *is* chatting.",
     "wrong": [
      {
       "a": [
        "Kate are chatting online."
       ],
       "why": "Kate — «она»: *is*, а не are."
      },
      {
       "a": [
        "Kate chatting online."
       ],
       "why": "Без помощника нельзя: Kate *is* chatting."
      }
     ],
     "retry": {
      "src": "I'm making pancakes. (Dad)",
      "task": "Перепиши предложение про того, кто в скобках.",
      "answers": [
       "Dad is making pancakes.",
       "Dad's making pancakes."
      ],
      "why": "Dad — «он» → *is* making.",
      "wrong": [
       {
        "a": [
         "Dad are making pancakes."
        ],
        "why": "Dad — «он»: *is*, а не are."
       },
       {
        "a": [
         "Dad making pancakes."
        ],
        "why": "Без помощника нельзя: Dad *is* making."
       }
      ]
     }
    },
    {
     "src": "She is swimming in the sea. (The children)",
     "task": "Перепиши предложение про того, кто в скобках.",
     "answers": [
      "The children are swimming in the sea."
     ],
     "why": "children — «они», много → *are* swimming.",
     "wrong": [
      {
       "a": [
        "The children is swimming in the sea."
       ],
       "why": "children — «дети», много: *are*."
      },
      {
       "a": [
        "The children swimming in the sea."
       ],
       "why": "Без помощника нельзя: The children *are* swimming."
      }
     ],
     "retry": {
      "src": "He is sitting on the sofa. (My cousins)",
      "task": "Перепиши предложение про того, кто в скобках.",
      "answers": [
       "My cousins are sitting on the sofa."
      ],
      "why": "cousins — «они» → *are* sitting.",
      "wrong": [
       {
        "a": [
         "My cousins is sitting on the sofa."
        ],
        "why": "cousins — их много: *are*."
       },
       {
        "a": [
         "My cousins sitting on the sofa."
        ],
        "why": "Без помощника нельзя: My cousins *are* sitting."
       }
      ]
     }
    },
    {
     "src": "They are writing a test. (I)",
     "task": "Перепиши предложение про того, кто в скобках.",
     "answers": [
      "I am writing a test.",
      "I'm writing a test."
     ],
     "why": "I → *am* writing.",
     "wrong": [
      {
       "a": [
        "I is writing a test.",
        "I are writing a test."
       ],
       "why": "С I — только *am*."
      },
      {
       "a": [
        "I writing a test."
       ],
       "why": "Без помощника нельзя: I *am* writing."
      }
     ],
     "retry": {
      "src": "We are shopping at the market. (I)",
      "task": "Перепиши предложение про того, кто в скобках.",
      "answers": [
       "I am shopping at the market.",
       "I'm shopping at the market."
      ],
      "why": "I → *am* shopping.",
      "wrong": [
       {
        "a": [
         "I is shopping at the market.",
         "I are shopping at the market."
        ],
        "why": "С I — только *am*."
       },
       {
        "a": [
         "I shopping at the market."
        ],
        "why": "Без помощника нельзя: I *am* shopping."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "q": "У трёх глаголов -ing добавляется одинаково, у одного — иначе. Какой лишний?",
     "why": "swimming, running, getting — с удвоением; opening — без.",
     "cards": [
      {
       "t": "open",
       "ok": true,
       "why": "Лишний: OPen — ударение в начале, n не удваиваем: opening. А остальные удваивают согласную."
      },
      {
       "t": "swim",
       "why": "swim → swi*mming*: удваиваем."
      },
      {
       "t": "run",
       "why": "run → ru*nning*: удваиваем."
      },
      {
       "t": "get",
       "why": "get → ge*tting*: удваиваем."
      }
     ],
     "retry": {
      "q": "У трёх глаголов -ing добавляется одинаково, у одного — иначе. Какой лишний?",
      "why": "writing, sharing, making — e убираем; reading — просто +ing.",
      "cards": [
       {
        "t": "read",
        "ok": true,
        "why": "Лишний: read → reading, просто +ing. А у остальных e убираем."
       },
       {
        "t": "write",
        "why": "write → writ*ing*: e убираем."
       },
       {
        "t": "share",
        "why": "share → shar*ing*: e убираем."
       },
       {
        "t": "make",
        "why": "make → mak*ing*: e убираем."
       }
      ]
     }
    },
    {
     "q": "Три формы написаны верно, одна — с ошибкой. Какая?",
     "why": "coming, putting, opening — верно; takeing — ошибка (taking).",
     "cards": [
      {
       "t": "takeing",
       "ok": true,
       "why": "Ошибка: take на -e — e убираем: *taking*."
      },
      {
       "t": "coming",
       "why": "Верно: come → coming."
      },
      {
       "t": "putting",
       "why": "Верно: put → putting."
      },
      {
       "t": "opening",
       "why": "Верно: open → opening."
      }
     ],
     "retry": {
      "q": "Три формы написаны верно, одна — с ошибкой. Какая?",
      "why": "dancing, beginning, visiting — верно; stoping — ошибка (stopping).",
      "cards": [
       {
        "t": "stoping",
        "ok": true,
        "why": "Ошибка: stop — одна гласная + одна согласная, удваиваем: *stopping*."
       },
       {
        "t": "dancing",
        "why": "Верно: dance → dancing."
       },
       {
        "t": "beginning",
        "why": "Верно: begin → beginning."
       },
       {
        "t": "visiting",
        "why": "Верно: visit → visiting."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing. Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "s": "Look! The baby is smileing at you.",
     "bad": 4,
     "fix": [
      "smiling"
     ],
     "why": "smile на -e → e убираем: *smiling*.",
     "pick": {
      "3": "*is* — верно: baby — it. Ошибка в глаголе."
     },
     "retry": {
      "s": "My sister is writeing a letter.",
      "bad": 3,
      "fix": [
       "writing"
      ],
      "why": "write на -e → e убираем: *writing*.",
      "pick": {
       "2": "*is* — верно: sister — «она». Ошибка в глаголе."
      }
     }
    },
    {
     "s": "We are siting in the garden.",
     "bad": 2,
     "fix": [
      "sitting"
     ],
     "why": "sit — одна гласная + одна согласная → удваиваем t: *sitting*.",
     "pick": {
      "1": "*are* — верно: we → are. Ошибка в глаголе."
     },
     "retry": {
      "s": "The boys are swiming in the river.",
      "bad": 3,
      "fix": [
       "swimming"
      ],
      "why": "swim — одна гласная + одна согласная → удваиваем m: *swimming*.",
      "pick": {
       "2": "*are* — верно: boys → are. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "My brothers is playing chess.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "brothers — «они», много → *are*.",
     "pick": {
      "3": "*playing* — верно. Ошибка в помощнике."
     },
     "retry": {
      "s": "Dad are cooking dinner.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "why": "Dad — «он» → *is*.",
      "pick": {
       "2": "*cooking* — верно. Ошибка в помощнике."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing. Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "am / is / are + -ing; e убираем; одна гласная + одна согласная под ударением — удваиваем.",
     "rows": [
      {
       "s": "Look! Emma is dancing with Tom.",
       "ok": true,
       "why": "Emma → is; dance → dancing. Всё верно.",
       "brief": "is dancing — верно."
      },
      {
       "s": "I'm writeing an email.",
       "ok": false,
       "why": "write на -e → e убираем: I'm *writing* an email.",
       "brief": "Нужно writing."
      },
      {
       "s": "The boys are running to school.",
       "ok": true,
       "why": "boys → are; run → running. Всё верно.",
       "brief": "are running — верно."
      },
      {
       "s": "She opening the door.",
       "ok": false,
       "why": "Без помощника нельзя: She *is* opening the door.",
       "brief": "Нужно is opening."
      },
      {
       "s": "We're putting up decorations for the party.",
       "ok": true,
       "why": "we → 're; put → putting. Всё верно.",
       "brief": "'re putting — верно."
      },
      {
       "s": "He is begining a new book.",
       "ok": false,
       "why": "beGIN — ударение в конце, удваиваем n: He is *beginning* a new book.",
       "brief": "Нужно beginning."
      }
     ],
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "am / is / are + -ing; e убираем; одна гласная + одна согласная под ударением — удваиваем.",
      "rows": [
       {
        "s": "Listen! Somebody is knocking at the door.",
        "ok": true,
        "why": "somebody → is; knock → knocking. Всё верно.",
        "brief": "is knocking — верно."
       },
       {
        "s": "They are makeing a snowman.",
        "ok": false,
        "why": "make на -e → e убираем: They are *making* a snowman.",
        "brief": "Нужно making."
       },
       {
        "s": "My dad is shopping at the supermarket.",
        "ok": true,
        "why": "dad → is; shop → shopping. Всё верно.",
        "brief": "is shopping — верно."
       },
       {
        "s": "Kate reading a magazine.",
        "ok": false,
        "why": "Без помощника нельзя: Kate *is* reading a magazine.",
        "brief": "Нужно is reading."
       },
       {
        "s": "I am visiting my cousins in Kazan.",
        "ok": true,
        "why": "I → am; VISit → visiting без удвоения. Всё верно.",
        "brief": "am visiting — верно."
       },
       {
        "s": "The kids are swiming in the pool.",
        "ok": false,
        "why": "swim — удваиваем m: The kids are *swimming* in the pool.",
        "brief": "Нужно swimming."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "*am* — с I, *is* — с he, she, it (и одним: Kate, my dad), *are* — с you, we, they (и «много»). Плюс глагол с -ing. Как добавить -ing: на -e — e убираем (make → making); одна гласная + одна согласная в конце под ударением — согласную удваиваем (sit → sitting, begin → beginning); но open → opening, visit → visiting.",
   "items": [
    {
     "ru": "Смотри! Новенький сидит рядом с Кейт.",
     "words": [
      "Look!",
      "The",
      "new",
      "boy",
      "is",
      "sitting",
      "next",
      "to",
      "Kate"
     ],
     "answer": "Look! The new boy is sitting next to Kate.",
     "why": "boy — «он» → is sitting (sit → sitting).",
     "extra": [
      "siting"
     ],
     "extraWhy": {
      "siting": "sit — удваиваем t: *sitting*."
     },
     "retry": {
      "ru": "Мы сейчас делаем пиццу на кухне.",
      "words": [
       "We",
       "are",
       "making",
       "pizza",
       "in",
       "the",
       "kitchen",
       "now"
      ],
      "answer": "We are making pizza in the kitchen now.",
      "why": "we → are making (make → making).",
      "extra": [
       "makeing"
      ],
      "extraWhy": {
       "makeing": "make на -e → e убираем: *making*."
      },
      "alt": [
       "Now we are making pizza in the kitchen.",
       "We are making pizza now in the kitchen."
      ]
     }
    },
    {
     "ru": "Мои друзья ждут меня у школы.",
     "words": [
      "My",
      "friends",
      "are",
      "waiting",
      "for",
      "me",
      "outside",
      "the",
      "school"
     ],
     "answer": "My friends are waiting for me outside the school.",
     "why": "friends — «они» → *are* waiting.",
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "friends — «они», много: *are*, а не is."
     },
     "retry": {
      "ru": "Я пишу сообщение Бену.",
      "words": [
       "I",
       "am",
       "writing",
       "a",
       "message",
       "to",
       "Ben"
      ],
      "answer": "I am writing a message to Ben.",
      "why": "I → *am* writing (write → writing).",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "С I — только *am*."
      }
     }
    }
   ]
  }
 ]
};
