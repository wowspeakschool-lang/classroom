/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reporting-verbs-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reporting verbs (special introductory verbs)",
 "title": "Reporting verbs: accused him of, apologised for, claimed that; пересказ разговора",
 "memo": {
  "rule": "Ещё две схемы: глагол + (предлог) + *-ing* и глагол + *that* + целое предложение. И как пересказать целый разговор.",
  "tables": [
   {
    "title": "Глагол + (предлог) + -ing",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:accused} sb {p:of}\nобвинил",
      "\"You broke my phone!\" → She {b:accused} me {p:of} break{o:ing} her phone.\nОна обвинила меня в том, что я сломал её телефон."
     ],
     [
      "{b:apologised} {p:for}\nизвинился",
      "\"Sorry I'm late.\" → He {b:apologised} {p:for} be{o:ing} late.\nОн извинился за опоздание."
     ],
     [
      "{b:insisted} {p:on}\nнастоял",
      "\"I'll pay, and that's final!\" → Dad {b:insisted} {p:on} pay{o:ing}.\nПапа настоял, что заплатит сам."
     ],
     [
      "{b:denied}\nотрицал",
      "\"I didn't take it!\" → He {b:denied} tak{o:ing} it.\nОн отрицал, что взял его."
     ],
     [
      "{b:suggested}\nпредложил",
      "\"Let's call Mr Harris.\" → She {b:suggested} call{o:ing} Mr Harris.\nОна предложила позвонить мистеру Харрису."
     ]
    ]
   },
   {
    "title": "Глагол + that + предложение",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:agreed}, {b:claimed},\n{b:promised} {g:that}",
      "\"I'll help.\" → He {b:promised} {g:that} he would help.\nОн пообещал, что поможет."
     ],
     [
      "{b:explained} {g:that}",
      "\"The battery is dead.\" → She {b:explained} {g:that} the battery was dead.\nОна объяснила, что батарея села."
     ],
     [
      "{b:informed} *sb* {g:that}",
      "\"The lab is closed.\" → He {b:informed} *us* {g:that} the lab was closed.\nОн сообщил нам, что кабинет закрыт."
     ]
    ]
   },
   {
    "title": "Пересказываем разговор",
    "head": [
     "В разговоре",
     "В пересказе"
    ],
    "rows": [
     [
      "\"Wow, what a cool robot!\"",
      "He {p:exclaimed} that it was a cool robot.\nОн воскликнул, что робот классный."
     ],
     [
      "\"Thanks for the link!\"",
      "She {p:thanked} me for the link.\nОна поблагодарила меня за ссылку."
     ],
     [
      "\"Have you finished?\"\n\"Yes, I have.\"",
      "Mum asked if I had finished, and I said I {p:had}.\nМама спросила, закончил ли я, и я ответил, что да."
     ],
     [
      "\"It's new, {r:isn't it}?\"",
      "She {p:wondered} if it was new.\nЕй было интересно, новый ли он."
     ],
     [
      "\"I'm late. My bus broke down.\"",
      "He said he was late, {p:explaining that} his bus had broken down.\nОн сказал, что опоздал, и объяснил, что сломался автобус."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She accused me to break her phone.",
    "good": "She accused me of breaking her phone.",
    "why": "accuse sb *of* + -ing."
   },
   {
    "bad": "He apologised for be late.",
    "good": "He apologised for being late.",
    "why": "После предлога — *-ing*."
   },
   {
    "bad": "He explained me that the lab was closed.",
    "good": "He explained to me that the lab was closed.",
    "why": "explain *to* sb. «Кому» без to — только у inform: informed *me*."
   }
  ],
  "remember": "После предлога ({p:of}, {p:for}, {p:on}) — всегда {o:-ing}. После {g:that} — целое предложение, время сдвигается.",
  "note": "Краткий ответ пересказываем кратко: \"Yes, I have.\" → I said I had. \"No, I can't.\" → I said I couldn't. Хвостики isn't it?, don't you? пропадают. Связки: and, but, so, because, adding that, explaining that.",
  "examples": [
   {
    "en": "\"You've been reading my messages!\" → Kate accused her brother of reading her messages.",
    "ru": "Кейт обвинила брата в том, что он читает её сообщения."
   },
   {
    "en": "\"Sorry I forgot to call you.\" → Laura apologised for forgetting to call me.",
    "ru": "Лора извинилась, что забыла мне позвонить."
   },
   {
    "en": "\"The Wi-Fi isn't working today.\" → The librarian informed us that the Wi-Fi wasn't working that day.",
    "ru": "Библиотекарь сообщила нам, что в тот день вайфай не работает."
   },
   {
    "en": "\"Thanks! What a great present!\" → Grandma thanked me and exclaimed that it was a great present.",
    "ru": "Бабушка поблагодарила меня и воскликнула, что это отличный подарок."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "q": "\"You deleted my game!\" Mark said to his sister. → Mark accused his sister ___ his game.",
     "opts": [
      {
       "t": "of deleting",
       "ok": true,
       "why": "accuse sb *of* + -ing: of deleting."
      },
      {
       "t": "to delete",
       "why": "После accuse — не to, а *of* + -ing: of deleting."
      },
      {
       "t": "for deleting",
       "why": "С accuse — предлог *of*, а не for: of deleting."
      }
     ],
     "retry": {
      "q": "\"You've been reading my messages!\" Kate said to her brother. → Kate accused her brother ___ her messages.",
      "opts": [
       {
        "t": "of reading",
        "ok": true,
        "why": "accuse sb *of* + -ing: of reading."
       },
       {
        "t": "to read",
        "why": "После accuse — не to, а *of* + -ing: of reading."
       },
       {
        "t": "for reading",
        "why": "С accuse — предлог *of*, а не for: of reading."
       }
      ]
     }
    },
    {
     "q": "\"Sorry I broke your headphones,\" Steve said to me. → Steve apologised ___ my headphones.",
     "opts": [
      {
       "t": "for breaking",
       "ok": true,
       "why": "apologise *for* + -ing: for breaking."
      },
      {
       "t": "to break",
       "why": "После apologise — не to, а *for* + -ing: for breaking."
      },
      {
       "t": "of breaking",
       "why": "С apologise — предлог *for*, а не of: for breaking."
      }
     ],
     "retry": {
      "q": "\"Sorry I forgot to call you,\" Laura said to me. → Laura apologised ___ to call me.",
      "opts": [
       {
        "t": "for forgetting",
        "ok": true,
        "why": "apologise *for* + -ing: for forgetting."
       },
       {
        "t": "to forget",
        "why": "После apologise — не to, а *for* + -ing: for forgetting."
       },
       {
        "t": "of forgetting",
        "why": "С apologise — предлог *for*, а не of: for forgetting."
       }
      ]
     }
    },
    {
     "q": "\"The Wi-Fi isn't working today,\" the librarian said to us. → The librarian informed ___ the Wi-Fi wasn't working that day.",
     "opts": [
      {
       "t": "us that",
       "ok": true,
       "why": "inform *sb* that: informed us that."
      },
      {
       "t": "that",
       "why": "После inform нужно сказать, кому сообщили: informed *us* that."
      },
      {
       "t": "to us that",
       "why": "С inform «кому» — без to: informed *us* that."
      }
     ],
     "retry": {
      "q": "\"The battery is dead,\" Dad said to me. → Dad explained ___ the battery was dead.",
      "opts": [
       {
        "t": "that",
        "ok": true,
        "why": "explain that + предложение: explained that."
       },
       {
        "t": "me that",
        "why": "С explain «кому» — только с to (explained to me that). Здесь проще: explained *that*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "-ing или that?",
   "say": "Что пойдёт после этих слов: -ing или that + предложение?",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "cols": [
      "+ -ing",
      "+ that + предложение"
     ],
     "why": "accused of, apologised for, insisted on + -ing. informed us, explained, claimed + that + предложение.",
     "cards": [
      {
       "t": "accused me of …",
       "c": 0,
       "why": "После of — -ing: accused me of lying."
      },
      {
       "t": "apologised for …",
       "c": 0,
       "why": "После for — -ing: apologised for being late."
      },
      {
       "t": "insisted on …",
       "c": 0,
       "why": "После on — -ing: insisted on paying."
      },
      {
       "t": "informed us …",
       "c": 1,
       "why": "informed us that the lab was closed."
      },
      {
       "t": "explained …",
       "c": 1,
       "why": "explained that the battery was dead."
      },
      {
       "t": "claimed …",
       "c": 1,
       "why": "claimed that he was right."
      }
     ],
     "retry": {
      "cols": [
       "+ -ing",
       "+ that + предложение"
      ],
      "why": "accused of, apologised for, insisted on + -ing. informed them, promised, agreed + that + предложение.",
      "cards": [
       {
        "t": "accused him of …",
        "c": 0,
        "why": "После of — -ing: accused him of cheating."
       },
       {
        "t": "apologised for …",
        "c": 0,
        "why": "После for — -ing: apologised for forgetting."
       },
       {
        "t": "insisted on …",
        "c": 0,
        "why": "После on — -ing: insisted on helping."
       },
       {
        "t": "informed them …",
        "c": 1,
        "why": "informed them that the trip was cancelled."
       },
       {
        "t": "promised …",
        "c": 1,
        "why": "promised that she would call."
       },
       {
        "t": "agreed …",
        "c": 1,
        "why": "agreed that it was a good idea."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши предлог: of, for или on.",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "q": "\"I'll pay for the pizza, and that's final!\" said Dad. → Dad insisted ___ paying for the pizza.",
     "answers": [
      "on"
     ],
     "why": "insist *on* + -ing.",
     "wrong": [
      {
       "a": [
        "of",
        "for",
        "to"
       ],
       "why": "С insist — предлог *on*: insisted on paying."
      }
     ],
     "other": "insist on + -ing.",
     "retry": {
      "q": "\"I'll carry the box myself, really!\" said Steve. → Steve insisted ___ carrying the box himself.",
      "answers": [
       "on"
      ],
      "why": "insist *on* + -ing.",
      "wrong": [
       {
        "a": [
         "of",
         "for",
         "to"
        ],
        "why": "С insist — предлог *on*: insisted on carrying."
       }
      ],
      "other": "insist on + -ing."
     }
    },
    {
     "q": "\"You copied my homework!\" Emma said to Dan. → Emma accused Dan ___ copying her homework.",
     "answers": [
      "of"
     ],
     "why": "accuse sb *of* + -ing.",
     "wrong": [
      {
       "a": [
        "for",
        "on",
        "in"
       ],
       "why": "С accuse — предлог *of*: accused Dan of copying."
      }
     ],
     "other": "accuse sb of + -ing.",
     "retry": {
      "q": "\"You took my charger!\" Mark said to me. → Mark accused me ___ taking his charger.",
      "answers": [
       "of"
      ],
      "why": "accuse sb *of* + -ing.",
      "wrong": [
       {
        "a": [
         "for",
         "on",
         "in"
        ],
        "why": "С accuse — предлог *of*: accused me of taking."
       }
      ],
      "other": "accuse sb of + -ing."
     }
    },
    {
     "q": "\"Sorry for the noise,\" our neighbour said. → Our neighbour apologised ___ the noise.",
     "answers": [
      "for"
     ],
     "why": "apologise *for* что-то.",
     "wrong": [
      {
       "a": [
        "of",
        "on",
        "about"
       ],
       "why": "С apologise — предлог *for*: apologised for the noise."
      }
     ],
     "other": "apologise for + -ing / что-то.",
     "retry": {
      "q": "\"Sorry I'm late,\" said Kate. → Kate apologised ___ being late.",
      "answers": [
       "for"
      ],
      "why": "apologise *for* + -ing.",
      "wrong": [
       {
        "a": [
         "of",
         "on",
         "about"
        ],
        "why": "С apologise — предлог *for*: apologised for being late."
       }
      ],
      "other": "apologise for + -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто сломал телефон?",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "names": [
      "Laura",
      "Kate"
     ],
     "scene": "Стив и Марк поссорились. Кейт рассказывает Лоре, что произошло.",
     "lines": [
      {
       "who": 0,
       "t": "Why aren't Steve and Mark talking to each other?"
      },
      {
       "who": 1,
       "t": "Mark accused Steve of ___ his phone.",
       "opts": [
        {
         "t": "breaking",
         "ok": true,
         "why": "После of — -ing: of breaking."
        },
        {
         "t": "break",
         "why": "После предлога of — -ing: *breaking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But Steve denied ___ it.",
       "opts": [
        {
         "t": "touching",
         "ok": true,
         "why": "deny + -ing: denied touching."
        },
        {
         "t": "to touch",
         "why": "После deny — -ing, а не to: *touching*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So who broke it?"
      },
      {
       "who": 1,
       "t": "Mark's little brother! Later he apologised ___ dropping it.",
       "opts": [
        {
         "t": "for",
         "ok": true,
         "why": "apologise *for* + -ing."
        },
        {
         "t": "of",
         "why": "С apologise — предлог *for*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Steve explained ___ he had never even seen the phone that day.",
       "opts": [
        {
         "t": "that",
         "ok": true,
         "why": "explain *that* + предложение."
        },
        {
         "t": "to",
         "why": "explained to — только с «кому» (explained to Mark that…). Здесь: explained *that*."
        }
       ]
      }
     ],
     "why": "accuse of / apologise for + -ing; deny + -ing; explain that + предложение.",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Дэн купил наушники, а они оказались сломанными. Он рассказывает Эмме, как вернул их в магазин.",
      "lines": [
       {
        "who": 0,
        "t": "Did you take the broken headphones back to the shop?"
       },
       {
        "who": 1,
        "t": "Yes. The shop assistant apologised ___ selling me a broken pair.",
        "opts": [
         {
          "t": "for",
          "ok": true,
          "why": "apologise *for* + -ing."
         },
         {
          "t": "of",
          "why": "С apologise — предлог *for*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She explained ___ some of the headphones had a problem.",
        "opts": [
         {
          "t": "that",
          "ok": true,
          "why": "explain *that* + предложение."
         },
         {
          "t": "me that",
          "why": "С explain «кому» — только с to: explained to me that. Здесь: explained *that*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you get new ones?"
       },
       {
        "who": 1,
        "t": "Yes, and she insisted on ___ me a discount too.",
        "opts": [
         {
          "t": "giving",
          "ok": true,
          "why": "После on — -ing: on giving."
         },
         {
          "t": "to give",
          "why": "После предлога on — -ing: *giving*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She also informed ___ that new models would arrive the following week.",
        "opts": [
         {
          "t": "me",
          "ok": true,
          "why": "inform *sb* that: informed me that."
         },
         {
          "t": "to me",
          "why": "С inform «кому» — без to: informed *me*."
         }
        ]
       }
      ],
      "why": "apologise for / insist on + -ing; explain that; inform sb that."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "Перескажи с данным глаголом.",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "src": "\"I didn't eat your sandwich!\" Mark said to me.",
     "task": "Начни так: Mark denied …",
     "answers": [
      "Mark denied eating my sandwich.",
      "Mark denied having eaten my sandwich.",
      "Mark denied that he had eaten my sandwich.",
      "Mark denied that he ate my sandwich."
     ],
     "why": "deny + -ing (или that + предложение); your → my.",
     "wrong": [
      {
       "a": [
        "Mark denied to eat my sandwich."
       ],
       "why": "После deny — -ing, а не to: *denied eating*."
      },
      {
       "a": [
        "Mark denied eating your sandwich."
       ],
       "why": "your меняется: Марк говорил мне — *my* sandwich."
      },
      {
       "a": [
        "Mark denied not eating my sandwich."
       ],
       "why": "deny уже значит «отрицал» — not не нужен: *denied eating*."
      }
     ],
     "other": "deny + -ing.",
     "retry": {
      "src": "\"I didn't take your tablet!\" my brother said to me.",
      "task": "Начни так: My brother denied …",
      "answers": [
       "My brother denied taking my tablet.",
       "My brother denied having taken my tablet.",
       "My brother denied that he had taken my tablet.",
       "My brother denied that he took my tablet."
      ],
      "why": "deny + -ing (или that + предложение); your → my.",
      "wrong": [
       {
        "a": [
         "My brother denied to take my tablet."
        ],
        "why": "После deny — -ing, а не to: *denied taking*."
       },
       {
        "a": [
         "My brother denied taking your tablet."
        ],
        "why": "your меняется: брат говорил мне — *my* tablet."
       },
       {
        "a": [
         "My brother denied not taking my tablet."
        ],
        "why": "deny уже значит «отрицал» — not не нужен: *denied taking*."
       }
      ],
      "other": "deny + -ing."
     }
    },
    {
     "src": "\"The computer room is closed today,\" Mr Harris said to us.",
     "task": "Начни так: Mr Harris informed us …",
     "answers": [
      "Mr Harris informed us that the computer room was closed that day.",
      "Mr Harris informed us the computer room was closed that day."
     ],
     "why": "inform sb that + предложение; is → *was*, today → *that day*.",
     "wrong": [
      {
       "a": [
        "Mr Harris informed us that the computer room is closed today.",
        "Mr Harris informed us that the computer room was closed today."
       ],
       "why": "Время и слова времени сдвигаются: *was closed that day*."
      },
      {
       "a": [
        "Mr Harris informed us to the computer room was closed that day."
       ],
       "why": "После informed us — *that*."
      }
     ],
     "other": "inform sb that + предложение со сдвигом.",
     "retry": {
      "src": "\"The school website isn't working,\" the head teacher said to the pupils.",
      "task": "Начни так: The head teacher informed the pupils …",
      "answers": [
       "The head teacher informed the pupils that the school website wasn't working.",
       "The head teacher informed the pupils that the school website was not working.",
       "The head teacher informed the pupils the school website wasn't working.",
       "The head teacher informed the pupils the school website was not working."
      ],
      "why": "inform sb that + предложение; isn't → *wasn't*.",
      "wrong": [
       {
        "a": [
         "The head teacher informed the pupils that the school website isn't working."
        ],
        "why": "Время сдвигается: isn't → *wasn't*."
       },
       {
        "a": [
         "The head teacher informed the pupils to the school website wasn't working."
        ],
        "why": "После informed the pupils — *that*."
       }
      ],
      "other": "inform sb that + предложение со сдвигом."
     }
    },
    {
     "src": "Mum: \"Have you finished your homework?\" — Me: \"Yes, I have.\"",
     "task": "Начни так: Mum asked if I had finished my homework, and I said …",
     "answers": [
      "Mum asked if I had finished my homework, and I said I had.",
      "Mum asked if I had finished my homework, and I said that I had."
     ],
     "why": "Краткий ответ пересказываем кратко, со сдвигом: Yes, I have → *I said I had*.",
     "wrong": [
      {
       "a": [
        "Mum asked if I had finished my homework, and I said yes, I have.",
        "Mum asked if I had finished my homework, and I said I have."
       ],
       "why": "В пересказе yes пропадает, have → *had*: I said I had."
      },
      {
       "a": [
        "Mum asked if I had finished my homework, and I said I did."
       ],
       "why": "В вопросе было have finished — краткий ответ с *had*: I said I had."
      }
     ],
     "other": "Краткий ответ: кто + вспомогательный глагол со сдвигом.",
     "retry": {
      "src": "Tom: \"Can you swim?\" — Me: \"No, I can't.\"",
      "task": "Начни так: Tom asked if I could swim, and I said …",
      "answers": [
       "Tom asked if I could swim, and I said I couldn't.",
       "Tom asked if I could swim, and I said that I couldn't.",
       "Tom asked if I could swim, and I said I could not.",
       "Tom asked if I could swim, and I said that I could not."
      ],
      "why": "Краткий ответ пересказываем кратко, со сдвигом: No, I can't → *I said I couldn't*.",
      "wrong": [
       {
        "a": [
         "Tom asked if I could swim, and I said no, I can't.",
         "Tom asked if I could swim, and I said I can't."
        ],
        "why": "В пересказе no пропадает, can't → *couldn't*: I said I couldn't."
       },
       {
        "a": [
         "Tom asked if I could swim, and I said I didn't."
        ],
        "why": "В вопросе было can — краткий ответ с *couldn't*."
       }
      ],
      "other": "Краткий ответ: кто + вспомогательный глагол со сдвигом."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "q": "В четырёх пересказах после глагола идёт -ing. Где — нет?",
     "cards": [
      {
       "t": "accused me of lying",
       "why": "Подходит: accuse of + -ing."
      },
      {
       "t": "apologised for being late",
       "why": "Подходит: apologise for + -ing."
      },
      {
       "t": "insisted on paying",
       "why": "Подходит: insist on + -ing."
      },
      {
       "t": "denied breaking it",
       "why": "Подходит: deny + -ing."
      },
      {
       "t": "promised to help",
       "ok": true,
       "why": "Лишнее: promise + to + глагол, а не -ing."
      }
     ],
     "why": "accuse of, apologise for, insist on, deny + -ing; promise + to.",
     "retry": {
      "q": "В четырёх пересказах после глагола идёт that + предложение. Где — нет?",
      "cards": [
       {
        "t": "explained that it was broken",
        "why": "Подходит: explain that + предложение."
       },
       {
        "t": "informed us that it was late",
        "why": "Подходит: inform sb that + предложение."
       },
       {
        "t": "claimed that he was right",
        "why": "Подходит: claim that + предложение."
       },
       {
        "t": "agreed that it was true",
        "why": "Подходит: agree that + предложение."
       },
       {
        "t": "insisted on staying",
        "ok": true,
        "why": "Лишнее: insist on + -ing, без that."
       }
      ],
      "why": "explain, inform sb, claim, agree + that; insist on + -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "s": "She accused me of break her phone.",
     "bad": 4,
     "fix": [
      "breaking"
     ],
     "why": "После of — -ing: accused me of *breaking*.",
     "wrong": [
      {
       "a": [
        "to break",
        "broke"
       ],
       "why": "После предлога of — -ing: *breaking*."
      }
     ],
     "pick": {
      "3": "of стоит правильно: accuse sb of. Ошибка в следующем слове.",
      "1": "accused стоит правильно."
     },
     "retry": {
      "s": "He apologised for be late.",
      "bad": 3,
      "fix": [
       "being"
      ],
      "why": "После for — -ing: apologised for *being* late.",
      "wrong": [
       {
        "a": [
         "to be",
         "was"
        ],
        "why": "После предлога for — -ing: *being*."
       }
      ],
      "pick": {
       "2": "for стоит правильно: apologise for. Ошибка в следующем слове.",
       "4": "late стоит правильно."
      }
     }
    },
    {
     "s": "Dad insisted of paying for dinner.",
     "bad": 2,
     "fix": [
      "on"
     ],
     "why": "insist *on* + -ing.",
     "wrong": [
      {
       "a": [
        "for",
        "to"
       ],
       "why": "С insist — предлог *on*."
      }
     ],
     "pick": {
      "3": "paying стоит правильно: после предлога — -ing. Ошибка в предлоге."
     },
     "retry": {
      "s": "Kate accused me for lying.",
      "bad": 3,
      "fix": [
       "of"
      ],
      "why": "accuse sb *of* + -ing.",
      "wrong": [
       {
        "a": [
         "on",
         "to"
        ],
        "why": "С accuse — предлог *of*."
       }
      ],
      "pick": {
       "4": "lying стоит правильно: после предлога — -ing. Ошибка в предлоге."
      }
     }
    },
    {
     "s": "He explained me that the printer was broken.",
     "bad": 2,
     "fix": [
      "to me"
     ],
     "why": "explain *to* sb that…: explained to me that.",
     "wrong": [
      {
       "a": [
        "for me"
       ],
       "why": "С explain «кому» — *to*: explained to me."
      }
     ],
     "pick": {
      "3": "that стоит правильно: explain that + предложение.",
      "6": "was стоит правильно: время сдвинуто."
     },
     "retry": {
      "s": "Ann explained us that the app was free.",
      "bad": 2,
      "fix": [
       "to us"
      ],
      "why": "explain *to* sb that…: explained to us that.",
      "wrong": [
       {
        "a": [
         "for us"
        ],
        "why": "С explain «кому» — *to*: explained to us."
       }
      ],
      "pick": {
       "3": "that стоит правильно: explain that + предложение.",
       "6": "was стоит правильно: время сдвинуто."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Перескажи разговор",
   "say": "Соедини реплику с тем, как её перескажут.",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Wow, what a fast computer!\"",
       "r": "He exclaimed that it was a fast computer.",
       "why": "Восклицание → exclaimed that…"
      },
      {
       "l": "\"Thanks for your help!\"",
       "r": "He thanked me for my help.",
       "why": "Благодарность → thanked me for…"
      },
      {
       "l": "\"Yes, I do.\" (на вопрос «Do you like it?»)",
       "r": "He said he did.",
       "why": "Краткий ответ — кратко и со сдвигом: he did."
      },
      {
       "l": "\"It's expensive, isn't it?\"",
       "r": "He wondered if it was expensive.",
       "why": "Хвостик isn't it? пропадает, можно взять wondered."
      },
      {
       "l": "\"I'm tired. I've been gaming all night.\"",
       "r": "He said he was tired, explaining that he had been gaming all night.",
       "why": "Две фразы связываем: explaining that…"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Wow, what a cute robot!\"",
        "r": "She exclaimed that it was a cute robot.",
        "why": "Восклицание → exclaimed that…"
       },
       {
        "l": "\"Thank you for the present!\"",
        "r": "She thanked me for the present.",
        "why": "Благодарность → thanked me for…"
       },
       {
        "l": "\"No, I haven't.\" (на вопрос «Have you seen it?»)",
        "r": "She said she hadn't.",
        "why": "Краткий ответ — кратко и со сдвигом: she hadn't."
       },
       {
        "l": "\"You're new here, aren't you?\"",
        "r": "She wondered if I was new there.",
        "why": "Хвостик aren't you? пропадает, можно взять wondered."
       },
       {
        "l": "\"I can't come. I've got a cold.\"",
        "r": "She said she couldn't come, explaining that she had a cold.",
        "why": "Две фразы связываем: explaining that…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "accuse of / apologise for / insist on + -ing; deny + -ing; explain / claim / agree that…; inform sb that…",
     "rows": [
      {
       "s": "Tom apologised for losing my pen.",
       "ok": true,
       "why": "apologise for + -ing. Верно.",
       "brief": "apologised for + -ing."
      },
      {
       "s": "She denied to take the money.",
       "ok": false,
       "why": "deny + -ing: She denied *taking* the money.",
       "brief": "denied + -ing."
      },
      {
       "s": "He claimed that he had built the robot himself.",
       "ok": true,
       "why": "claim that + предложение. Верно.",
       "brief": "claimed that…"
      },
      {
       "s": "The coach informed that the match was cancelled.",
       "ok": false,
       "why": "После inform — кому: The coach informed *us* that the match was cancelled.",
       "brief": "informed + кому + that."
      },
      {
       "s": "Mum insisted on driving me to school.",
       "ok": true,
       "why": "insist on + -ing. Верно.",
       "brief": "insisted on + -ing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "accuse of / apologise for / insist on + -ing; deny + -ing; explain / claim / agree that…; inform sb that…",
      "rows": [
       {
        "s": "She accused him of cheating.",
        "ok": true,
        "why": "accuse sb of + -ing. Верно.",
        "brief": "accused of + -ing."
       },
       {
        "s": "He apologised to be late.",
        "ok": false,
        "why": "apologise for + -ing: He apologised *for being* late.",
        "brief": "apologised for being."
       },
       {
        "s": "Dad explained that the shop was closed.",
        "ok": true,
        "why": "explain that + предложение. Верно.",
        "brief": "explained that…"
       },
       {
        "s": "Kate insisted to pay for the tickets.",
        "ok": false,
        "why": "insist on + -ing: Kate insisted *on paying*.",
        "brief": "insisted on + -ing."
       },
       {
        "s": "We agreed that the idea was great.",
        "ok": true,
        "why": "agree that + предложение. Верно.",
        "brief": "agreed that…"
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
   "hint": "*accused sb of*, *apologised for*, *insisted on* + -ing; *denied*, *suggested* + -ing без предлога. *agreed / claimed / explained / promised that…*, *informed sb that…* + предложение со сдвигом времени. В диалоге: «Wow!» → exclaimed, «Thanks!» → thanked, «Yes, I have» → said I had, хвостик isn't it? пропадает.",
   "items": [
    {
     "ru": "Она извинилась за опоздание.",
     "words": [
      "she",
      "apologised",
      "for",
      "being",
      "late"
     ],
     "extra": [
      "to"
     ],
     "answer": "She apologised for being late.",
     "why": "apologise *for* + -ing.",
     "extraWhy": {
      "to": "После apologise — for + -ing, to не нужен."
     },
     "other": "apologised for + -ing.",
     "retry": {
      "ru": "Он извинился за то, что потерял мои наушники.",
      "words": [
       "he",
       "apologised",
       "for",
       "losing",
       "my",
       "headphones"
      ],
      "extra": [
       "lose"
      ],
      "answer": "He apologised for losing my headphones.",
      "why": "apologise *for* + -ing.",
      "extraWhy": {
       "lose": "После for — -ing: losing."
      },
      "other": "apologised for + -ing."
     }
    },
    {
     "ru": "Папа настоял на том, чтобы заплатить за всех.",
     "words": [
      "Dad",
      "insisted",
      "on",
      "paying",
      "for",
      "everyone"
     ],
     "extra": [
      "to"
     ],
     "answer": "Dad insisted on paying for everyone.",
     "why": "insist *on* + -ing.",
     "extraWhy": {
      "to": "После insist — on + -ing, to не нужен."
     },
     "other": "insisted on + -ing.",
     "retry": {
      "ru": "Мама обвинила брата в том, что он съел весь торт.",
      "words": [
       "Mum",
       "accused",
       "my",
       "brother",
       "of",
       "eating",
       "all",
       "the",
       "cake"
      ],
      "extra": [
       "to"
      ],
      "answer": "Mum accused my brother of eating all the cake.",
      "why": "accuse sb *of* + -ing.",
      "extraWhy": {
       "to": "После accuse — of + -ing, to не нужен."
      },
      "other": "accused sb of + -ing."
     }
    }
   ]
  }
 ]
};
