/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-commands",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech (commands, requests, suggestions)",
 "title": "Reported commands and requests: told me to…, asked me not to…, advised, suggested",
 "memo": {
  "rule": "Пересказываем приказ, просьбу или совет? Глагол + *кому* + {o:to} + действие. Если просили *не* делать — {r:not to}.",
  "table": {
   "head": [
    "",
    "Сказали",
    "Пересказ"
   ],
   "rows": [
    [
     "*приказ*",
     "\"Sit down!\"",
     "He {b:told} me {o:to} sit down.\nОн велел мне сесть.\nThe officer {b:ordered} us {o:to} stop.\nПолицейский приказал нам остановиться."
    ],
    [
     "*просьба*",
     "\"Help me, please.\"",
     "She {b:asked} me {o:to} help her.\nОна попросила меня помочь ей.\n{b:begged} — очень просил, умолял"
    ],
    [
     "*совет*",
     "\"You should rest.\"",
     "The doctor {b:advised} me {o:to} rest.\nВрач посоветовал мне отдохнуть."
    ],
    [
     "*«не делай»*",
     "\"Don't be late!\"",
     "Mum {b:told} us {r:not to} be late.\nМама велела нам не опаздывать."
    ]
   ]
  },
  "tables": [
   {
    "title": "suggest — предложить: без «кому + to»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:Так}",
      "\"Let's go to the museum.\" → He {p:suggested} {o:going} to the museum.\nОн предложил пойти в музей."
     ],
     [
      "{g:Так}",
      "He {p:suggested} {o:that} we (should) go to the museum.\nОн предложил, чтобы мы пошли в музей."
     ],
     [
      "{r:Не так}",
      "He suggested us to go to the museum."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He said me to sit down.",
    "good": "He told me to sit down.",
    "why": "С *say* нельзя «кому + to». Нужно *told*."
   },
   {
    "bad": "She asked me don't touch it.",
    "good": "She asked me not to touch it.",
    "why": "«Не делать» в пересказе — *not to*, без don't."
   },
   {
    "bad": "He suggested us to take a taxi.",
    "good": "He suggested taking a taxi.",
    "why": "После *suggest* — *-ing* или *that we (should)*."
   }
  ],
  "remember": "{b:told, ordered, asked, begged, advised} + *кому* + {o:to} … А {p:suggested} — без «кому»: suggested {o:going}.",
  "note": "*please* в пересказе пропадает — его заменяет asked. Местоимения меняем по смыслу: \"Close your books\" → She told us to close *our* books.",
  "examples": [
   {
    "en": "The teacher told us to switch off our phones.",
    "ru": "Учитель велел нам выключить телефоны."
   },
   {
    "en": "My host mum asked me not to come home late.",
    "ru": "Моя мама в принимающей семье попросила меня не приходить домой поздно."
   },
   {
    "en": "The guide advised us to buy a city map.",
    "ru": "Гид посоветовал нам купить карту города."
   },
   {
    "en": "Kate suggested taking the ferry to the island.",
    "ru": "Кейт предложила поехать на остров на пароме."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто что сказал? Соедини с пересказом",
   "hint": "Приказ — told/ordered, просьба — asked, «умоляю» — begged, совет (you should) — advised, «давай…» — suggested.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Show me your passport!\"",
       "r": "He ordered me to show my passport.",
       "why": "Приказ → *ordered* + кому + to."
      },
      {
       "l": "\"Can you carry my bag, please?\"",
       "r": "She asked me to carry her bag.",
       "why": "Вежливая просьба → *asked* + кому + to."
      },
      {
       "l": "\"Please, please don't tell anyone!\"",
       "r": "He begged me not to tell anyone.",
       "why": "Очень просят («ну пожалуйста!») → *begged*; «не делай» → *not to*."
      },
      {
       "l": "\"You should buy a return ticket.\"",
       "r": "She advised me to buy a return ticket.",
       "why": "Совет (you should) → *advised* + кому + to."
      },
      {
       "l": "\"Let's visit the castle.\"",
       "r": "He suggested visiting the castle.",
       "why": "«Давай…» (Let's) → *suggested* + -ing."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Open your suitcase!\"",
        "r": "The officer ordered me to open my suitcase.",
        "why": "Приказ → *ordered* + кому + to."
       },
       {
        "l": "\"Can you wait for me, please?\"",
        "r": "Ann asked us to wait for her.",
        "why": "Вежливая просьба → *asked* + кому + to."
       },
       {
        "l": "\"Please, please don't go without me!\"",
        "r": "Tom begged us not to go without him.",
        "why": "Очень просят → *begged*; «не делай» → *not to*."
       },
       {
        "l": "\"You should take an umbrella.\"",
        "r": "Dad advised us to take an umbrella.",
        "why": "Совет (you should) → *advised* + кому + to."
       },
       {
        "l": "\"Let's take the ferry.\"",
        "r": "Kate suggested taking the ferry.",
        "why": "«Давай…» (Let's) → *suggested* + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери, как пересказать",
   "hint": "tell / order / ask / advise + кому + to … ; suggest + -ing. «Не делай» → not to.",
   "items": [
    {
     "q": "\"Fasten your seatbelts!\" → The pilot ___ the passengers to fasten their seatbelts.",
     "opts": [
      {
       "t": "ordered",
       "ok": true,
       "why": "Это приказ: *ordered* + кому (the passengers) + to fasten."
      },
      {
       "t": "said",
       "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
      },
      {
       "t": "suggested",
       "why": "После *suggested* не бывает «кому + to». И это не предложение «давайте», а приказ — *ordered*."
      }
     ],
     "retry": {
      "q": "\"Open your bag!\" → The customs officer ___ me to open my bag.",
      "opts": [
       {
        "t": "told",
        "ok": true,
        "why": "Это приказ: *told* + кому (me) + to open."
       },
       {
        "t": "said",
        "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
       },
       {
        "t": "suggested",
        "why": "После *suggested* не бывает «кому + to». И это приказ, а не «давай» — *told*."
       }
      ]
     }
    },
    {
     "q": "\"Let's go to the street festival!\" → Maria ___ going to the street festival.",
     "opts": [
      {
       "t": "suggested",
       "ok": true,
       "why": "«Давай…» (Let's) → *suggested* + -ing: suggested going."
      },
      {
       "t": "told",
       "why": "После *told* нужно «кому + to»: told us to go. А здесь going — это схема *suggest* + -ing."
      },
      {
       "t": "asked",
       "why": "После *asked* нужно «кому + to»: asked us to go. Let's — это предложение, *suggested going*."
      }
     ],
     "retry": {
      "q": "\"Let's try some local food!\" → Ben ___ trying some local food.",
      "opts": [
       {
        "t": "suggested",
        "ok": true,
        "why": "«Давай…» (Let's) → *suggested* + -ing: suggested trying."
       },
       {
        "t": "told",
        "why": "После *told* нужно «кому + to»: told us to try. Здесь trying — схема *suggest* + -ing."
       },
       {
        "t": "ordered",
        "why": "*ordered* — приказ, после него «кому + to». А Let's — предложение: *suggested trying*."
       }
      ]
     }
    },
    {
     "q": "\"Please don't take photos inside the temple.\" → The guide asked us ___ photos inside the temple.",
     "opts": [
      {
       "t": "not to take",
       "ok": true,
       "why": "Просили *не* делать → *not to* + действие: asked us not to take."
      },
      {
       "t": "don't take",
       "why": "*don't* в пересказе не бывает. «Не делать» — *not to take*."
      },
      {
       "t": "not take",
       "why": "Пропущено *to*: asked us *not to take*."
      }
     ],
     "retry": {
      "q": "\"Please don't touch the paintings.\" → The guide asked us ___ the paintings.",
      "opts": [
       {
        "t": "not to touch",
        "ok": true,
        "why": "Просили *не* делать → *not to* + действие: asked us not to touch."
       },
       {
        "t": "don't touch",
        "why": "*don't* в пересказе не бывает. «Не делать» — *not to touch*."
       },
       {
        "t": "to touch",
        "why": "Пропало *not*: гид просил *не* трогать — asked us *not to touch*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первый день в принимающей семье",
   "hint": "Приказ и указание — told, просьба — asked, совет — advised, «давай» — suggested + -ing. «Не делай» → not to.",
   "items": [
    {
     "names": [
      "Lisa",
      "Mark"
     ],
     "scene": "Лиза приехала по обмену в английскую семью и рассказывает Марку, что ей сказали в первый день.",
     "lines": [
      {
       "who": 1,
       "t": "So, how was your first day with your host family?"
      },
      {
       "who": 0,
       "t": "Great! Mrs Brown ___ me to make myself at home.",
       "opts": [
        {
         "t": "told",
         "ok": true,
         "why": "*told* + кому (me) + to: told me to make myself at home — «велела чувствовать себя как дома»."
        },
        {
         "t": "said",
         "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did they give you any rules?"
      },
      {
       "who": 0,
       "t": "Just one. Mr Brown asked me ___ loud music after 10 pm.",
       "opts": [
        {
         "t": "not to play",
         "ok": true,
         "why": "Просили *не* делать → *not to play*."
        },
        {
         "t": "don't play",
         "why": "*don't* в пересказе не бывает. Нужно *not to play*."
        },
        {
         "t": "not playing",
         "why": "После *asked me* нужно *to*: asked me *not to play*. -ing бывает после suggest."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what did you do in the evening?"
      },
      {
       "who": 0,
       "t": "Their son ___ going to the cinema, so we watched a comedy.",
       "opts": [
        {
         "t": "suggested",
         "ok": true,
         "why": "Сын предложил «давай сходим»: *suggested* + going."
        },
        {
         "t": "told",
         "why": "После *told* нужно «кому + to»: told me to go. С going — только *suggested*."
        },
        {
         "t": "asked",
         "why": "После *asked* нужно «кому + to»: asked me to go. С going — только *suggested*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sounds fun! Any advice for me? I'm going to Spain next month."
      },
      {
       "who": 0,
       "t": "My teacher ___ me to learn a few words of the local language before my trip. It really helps!",
       "opts": [
        {
         "t": "advised",
         "ok": true,
         "why": "Это совет: *advised* + кому (me) + to learn."
        },
        {
         "t": "suggested",
         "why": "После *suggest* не бывает «кому + to …». Можно было бы только suggested *learning*, а здесь дальше me to learn — это совет, *advised*."
        },
        {
         "t": "said",
         "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
        }
       ]
      }
     ],
     "why": "told me to make…, asked me not to play…, suggested going…, advised me to learn…",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Сэм вернулся из школьной поездки в Шотландию и рассказывает о ней Кейт.",
      "lines": [
       {
        "who": 0,
        "t": "How was the school trip to Scotland?"
       },
       {
        "who": 1,
        "t": "Amazing! On the first day our teacher ___ us not to leave the group.",
        "opts": [
         {
          "t": "told",
          "ok": true,
          "why": "Указание учителя: *told* + кому (us) + not to leave."
         },
         {
          "t": "said",
          "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
         },
         {
          "t": "suggested",
          "why": "После *suggest* не бывает «кому + to …», а здесь дальше us not to leave. Указание учителя — *told*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did anyone get lost?"
       },
       {
        "who": 1,
        "t": "Almost! Jack stopped to buy souvenirs, and the teacher ___ him to come back at once.",
        "opts": [
         {
          "t": "ordered",
          "ok": true,
          "why": "Строгий приказ: *ordered* + кому (him) + to come back."
         },
         {
          "t": "said",
          "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor Jack! And what did you do in the evenings?"
       },
       {
        "who": 1,
        "t": "One evening our guide suggested ___ on a ghost tour of Edinburgh.",
        "opts": [
         {
          "t": "going",
          "ok": true,
          "why": "После *suggested* — -ing: suggested *going*."
         },
         {
          "t": "to go",
          "why": "После *suggested* не бывает to. Нужно *going*."
         },
         {
          "t": "us to go",
          "why": "После *suggest* не бывает «кому + to …». Говорят suggested *going* или suggested *that we (should) go*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That sounds scary!"
       },
       {
        "who": 1,
        "t": "It was! Now my little sister ___ me not to tell her the ghost stories.",
        "opts": [
         {
          "t": "begs",
          "ok": true,
          "why": "Сестра очень просит, умоляет: *begs* + кому (me) + not to tell."
         },
         {
          "t": "says",
          "why": "*say* не ставят перед «кому + to …». Приказ или указание — *told*, просьба — *asked*."
         },
         {
          "t": "suggests",
          "why": "После *suggest* не бывает «кому + to …», а здесь дальше me not to tell. Сестра умоляет — *begs*."
         }
        ]
       }
      ],
      "why": "told us not to leave…, ordered him to come back…, suggested going…, begs me not to tell…"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пересказ",
   "say": "Впиши недостающие слова.",
   "hint": "told / asked + кому + to …; «не делай» → not to …; suggested + -ing.",
   "items": [
    {
     "q": "\"Don't feed the animals!\" → The keeper told us ___ the animals.",
     "answers": [
      "not to feed"
     ],
     "why": "Просили *не* делать → *not to* + действие: told us not to feed.",
     "wrong": [
      {
       "a": [
        "don't feed",
        "do not feed"
       ],
       "why": "*don't* в пересказе не бывает. Нужно *not to feed*."
      },
      {
       "a": [
        "not feed"
       ],
       "why": "Пропущено *to*: *not to feed*."
      },
      {
       "a": [
        "to feed"
       ],
       "why": "Пропало *not*: смотритель просил *не* кормить — *not to feed*."
      }
     ],
     "other": "Нужно три слова: not + to + действие.",
     "retry": {
      "q": "\"Don't be late for the coach!\" → The teacher told us ___ late for the coach.",
      "answers": [
       "not to be"
      ],
      "why": "Просили *не* делать → *not to* + действие: told us not to be late.",
      "wrong": [
       {
        "a": [
         "don't be",
         "do not be"
        ],
        "why": "*don't* в пересказе не бывает. Нужно *not to be*."
       },
       {
        "a": [
         "not be"
        ],
        "why": "Пропущено *to*: *not to be*."
       },
       {
        "a": [
         "to be"
        ],
        "why": "Пропало *not*: учитель велел *не* опаздывать — *not to be* late."
       }
      ],
      "other": "Нужно три слова: not + to + be."
     }
    },
    {
     "q": "\"Please open the window.\" → Grandma asked me ___ the window.",
     "answers": [
      "to open"
     ],
     "why": "Просьба → asked + кому + *to* + действие: asked me to open.",
     "wrong": [
      {
       "a": [
        "open"
       ],
       "why": "Пропущено *to*: asked me *to open*."
      },
      {
       "a": [
        "opening"
       ],
       "why": "-ing бывает после suggest. После *asked me* — *to open*."
      },
      {
       "a": [
        "please open",
        "please to open"
       ],
       "why": "*please* в пересказе пропадает — его заменяет asked. Нужно *to open*."
      }
     ],
     "other": "Нужно два слова: to + действие.",
     "retry": {
      "q": "\"Please help me with my luggage.\" → The old lady asked me ___ her with her luggage.",
      "answers": [
       "to help"
      ],
      "why": "Просьба → asked + кому + *to* + действие: asked me to help.",
      "wrong": [
       {
        "a": [
         "help"
        ],
        "why": "Пропущено *to*: asked me *to help*."
       },
       {
        "a": [
         "helping"
        ],
        "why": "-ing бывает после suggest. После *asked me* — *to help*."
       },
       {
        "a": [
         "please help",
         "please to help"
        ],
        "why": "*please* в пересказе пропадает — его заменяет asked. Нужно *to help*."
       }
      ],
      "other": "Нужно два слова: to + действие."
     }
    },
    {
     "q": "\"Let's take the train.\" → Dad suggested ___ the train.",
     "answers": [
      "taking",
      "that we take",
      "that we should take",
      "we take",
      "we should take"
     ],
     "why": "После *suggest* — -ing (suggested *taking*) или that we (should) take.",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После *suggested* не бывает to. Нужно *taking*."
      },
      {
       "a": [
        "us to take",
        "us taking"
       ],
       "why": "После *suggest* не бывает «кому + to …». Говорят suggested *taking* или suggested *that we (should) take*."
      },
      {
       "a": [
        "take",
        "took"
       ],
       "why": "После *suggested* нужно *taking* (или that we take)."
      }
     ],
     "other": "Подойдёт одно слово на -ing.",
     "retry": {
      "q": "\"Let's have a picnic in the park.\" → Mum suggested ___ a picnic in the park.",
      "answers": [
       "having",
       "that we have",
       "that we should have",
       "we have",
       "we should have"
      ],
      "why": "После *suggest* — -ing (suggested *having*) или that we (should) have.",
      "wrong": [
       {
        "a": [
         "to have"
        ],
        "why": "После *suggested* не бывает to. Нужно *having*."
       },
       {
        "a": [
         "us to have",
         "us having"
        ],
        "why": "После *suggest* не бывает «кому + to …». Говорят suggested *having* или suggested *that we (should) have*."
       },
       {
        "a": [
         "have",
         "had"
        ],
        "why": "После *suggested* нужно *having* (или that we have)."
       }
      ],
      "other": "Подойдёт одно слово на -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Приказ, просьба или совет?",
   "hint": "told, ordered — приказ или указание; asked, begged — просьба; advised, suggested — совет или предложение.",
   "items": [
    {
     "cols": [
      "Приказ, указание",
      "Просьба",
      "Совет или предложение"
     ],
     "cards": [
      {
       "t": "The officer ordered us to stop.",
       "c": 0,
       "why": "*ordered* — приказал."
      },
      {
       "t": "Mum told me to tidy my room.",
       "c": 0,
       "why": "*told* + to — велела, это указание."
      },
      {
       "t": "Ann asked me to lend her my map.",
       "c": 1,
       "why": "*asked* + to — попросила."
      },
      {
       "t": "The boy begged his dad not to sell the dog.",
       "c": 1,
       "why": "*begged* — умолял, очень сильная просьба."
      },
      {
       "t": "The doctor advised Tom to rest.",
       "c": 2,
       "why": "*advised* — посоветовал."
      },
      {
       "t": "Kate suggested going to the beach.",
       "c": 2,
       "why": "*suggested* — предложила."
      }
     ],
     "why": "ordered, told — приказ; asked, begged — просьба; advised, suggested — совет или предложение.",
     "retry": {
      "cols": [
       "Приказ, указание",
       "Просьба",
       "Совет или предложение"
      ],
      "cards": [
       {
        "t": "The guard ordered them to leave the building.",
        "c": 0,
        "why": "*ordered* — приказал."
       },
       {
        "t": "The coach told us to run faster.",
        "c": 0,
        "why": "*told* + to — велел, это указание."
       },
       {
        "t": "Jim asked his sister to close the door.",
        "c": 1,
        "why": "*asked* + to — попросил."
       },
       {
        "t": "The kids begged their mum to let them stay up.",
        "c": 1,
        "why": "*begged* — умоляли, очень сильная просьба."
       },
       {
        "t": "Mr Lee advised me to take a taxi.",
        "c": 2,
        "why": "*advised* — посоветовал."
       },
       {
        "t": "Emma suggested that we should meet at six.",
        "c": 2,
        "why": "*suggested* — предложила."
       }
      ],
      "why": "ordered, told — приказ; asked, begged — просьба; advised, suggested — совет или предложение."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "Напиши пересказ целым предложением.",
   "hint": "Глагол + кому + to + действие. «Не делай» → not to. please и should пропадают, местоимения меняем по смыслу.",
   "items": [
    {
     "src": "\"Turn off your mobile phones.\"",
     "task": "Перескажи, начни с The teacher told us …",
     "answers": [
      "The teacher told us to turn off our mobile phones.",
      "The teacher told us to turn our mobile phones off."
     ],
     "why": "told us + *to* turn off; your → *our*, ведь учитель говорил нам.",
     "wrong": [
      {
       "a": [
        "The teacher told us to turn off your mobile phones.",
        "The teacher told us to turn your mobile phones off."
       ],
       "why": "Местоимение меняем по смыслу: это *наши* телефоны — *our* mobile phones."
      },
      {
       "a": [
        "The teacher told us turn off our mobile phones.",
        "The teacher told us turn off your mobile phones."
       ],
       "why": "Пропущено *to*: told us *to turn off*."
      }
     ],
     "other": "Схема: The teacher told us to + действие + our mobile phones.",
     "retry": {
      "src": "\"Put on your life jackets.\"",
      "task": "Перескажи, начни с The captain told us …",
      "answers": [
       "The captain told us to put on our life jackets.",
       "The captain told us to put our life jackets on."
      ],
      "why": "told us + *to* put on; your → *our*.",
      "wrong": [
       {
        "a": [
         "The captain told us to put on your life jackets.",
         "The captain told us to put your life jackets on."
        ],
        "why": "Местоимение меняем по смыслу: это *наши* жилеты — *our* life jackets."
       },
       {
        "a": [
         "The captain told us put on our life jackets.",
         "The captain told us put on your life jackets."
        ],
        "why": "Пропущено *to*: told us *to put on*."
       }
      ],
      "other": "Схема: The captain told us to + действие + our life jackets."
     }
    },
    {
     "src": "\"Please don't make so much noise.\"",
     "task": "Перескажи, начни с Our neighbour asked us …",
     "answers": [
      "Our neighbour asked us not to make so much noise."
     ],
     "why": "Просили *не* шуметь → asked us *not to* make; please пропадает.",
     "wrong": [
      {
       "a": [
        "Our neighbour asked us don't make so much noise.",
        "Our neighbour asked us please don't make so much noise."
       ],
       "why": "*don't* в пересказе не бывает: asked us *not to make*."
      },
      {
       "a": [
        "Our neighbour asked us please not to make so much noise."
       ],
       "why": "*please* в пересказе пропадает — его заменяет asked."
      },
      {
       "a": [
        "Our neighbour asked us not make so much noise."
       ],
       "why": "Пропущено *to*: *not to make*."
      }
     ],
     "other": "Схема: Our neighbour asked us not to + действие.",
     "retry": {
      "src": "\"Please don't run in the corridor.\"",
      "task": "Перескажи, начни с The teacher asked the boys …",
      "answers": [
       "The teacher asked the boys not to run in the corridor."
      ],
      "why": "Просили *не* бегать → asked the boys *not to* run; please пропадает.",
      "wrong": [
       {
        "a": [
         "The teacher asked the boys don't run in the corridor.",
         "The teacher asked the boys please don't run in the corridor."
        ],
        "why": "*don't* в пересказе не бывает: asked the boys *not to run*."
       },
       {
        "a": [
         "The teacher asked the boys please not to run in the corridor."
        ],
        "why": "*please* в пересказе пропадает — его заменяет asked."
       },
       {
        "a": [
         "The teacher asked the boys not run in the corridor."
        ],
        "why": "Пропущено *to*: *not to run*."
       }
      ],
      "other": "Схема: The teacher asked the boys not to + действие."
     }
    },
    {
     "src": "\"You should visit the Tower of London.\"",
     "task": "Перескажи, начни с My uncle advised me …",
     "answers": [
      "My uncle advised me to visit the Tower of London."
     ],
     "why": "Совет → advised me + *to* visit; should пропадает — его заменяет advised.",
     "wrong": [
      {
       "a": [
        "My uncle advised me visit the Tower of London."
       ],
       "why": "Пропущено *to*: advised me *to visit*."
      },
      {
       "a": [
        "My uncle advised me should visit the Tower of London.",
        "My uncle advised me to should visit the Tower of London."
       ],
       "why": "*should* пропадает — совет уже передаёт advised. Нужно *to visit*."
      },
      {
       "a": [
        "My uncle advised me visiting the Tower of London."
       ],
       "why": "-ing бывает после suggest. После *advised me* — *to visit*."
      }
     ],
     "other": "Схема: My uncle advised me to + действие.",
     "retry": {
      "src": "\"You should try fish and chips.\"",
      "task": "Перескажи, начни с Our guide advised us …",
      "answers": [
       "Our guide advised us to try fish and chips."
      ],
      "why": "Совет → advised us + *to* try; should пропадает.",
      "wrong": [
       {
        "a": [
         "Our guide advised us try fish and chips."
        ],
        "why": "Пропущено *to*: advised us *to try*."
       },
       {
        "a": [
         "Our guide advised us should try fish and chips.",
         "Our guide advised us to should try fish and chips."
        ],
        "why": "*should* пропадает — совет уже передаёт advised. Нужно *to try*."
       },
       {
        "a": [
         "Our guide advised us trying fish and chips."
        ],
        "why": "-ing бывает после suggest. После *advised us* — *to try*."
       }
      ],
      "other": "Схема: Our guide advised us to + действие."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "told, ordered, asked, begged, advised + кому + to … А один глагол так не умеет.",
   "items": [
    {
     "q": "Четыре пересказа построены по одной схеме, а один — по другой. Какой лишний?",
     "cards": [
      {
       "t": "suggested going home",
       "ok": true,
       "why": "После *suggest* — -ing, без «кому + to». Остальные: глагол + кому + to."
      },
      {
       "t": "told me to wait",
       "why": "*told* + кому (me) + to — обычная схема."
      },
      {
       "t": "asked us to help",
       "why": "*asked* + кому (us) + to — обычная схема."
      },
      {
       "t": "advised him to rest",
       "why": "*advised* + кому (him) + to — обычная схема."
      },
      {
       "t": "begged her not to go",
       "why": "*begged* + кому (her) + not to — обычная схема."
      }
     ],
     "why": "tell, ask, advise, beg + кому + to; suggest + -ing.",
     "retry": {
      "q": "Четыре пересказа построены по одной схеме, а один — по другой. Какой лишний?",
      "cards": [
       {
        "t": "suggested having lunch",
        "ok": true,
        "why": "После *suggest* — -ing, без «кому + to». Остальные: глагол + кому + to."
       },
       {
        "t": "ordered them to stop",
        "why": "*ordered* + кому (them) + to — обычная схема."
       },
       {
        "t": "asked me not to laugh",
        "why": "*asked* + кому (me) + not to — обычная схема."
       },
       {
        "t": "told us to sit down",
        "why": "*told* + кому (us) + to — обычная схема."
       },
       {
        "t": "advised her to see a doctor",
        "why": "*advised* + кому (her) + to — обычная схема."
       }
      ],
      "why": "order, ask, tell, advise + кому + to; suggest + -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "advised / asked + кому + not to + действие. suggested + -ing, без «кому». Одно слово лишнее.",
   "items": [
    {
     "ru": "Врач посоветовал мне не есть фастфуд.",
     "words": [
      "The",
      "doctor",
      "advised",
      "me",
      "not",
      "to",
      "eat",
      "junk",
      "food"
     ],
     "answer": "The doctor advised me not to eat junk food.",
     "why": "advised + кому (me) + *not to* + действие.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "*don't* в пересказе не бывает: advised me *not to* eat."
     },
     "wrong": [
      {
       "a": "The doctor advised not me to eat junk food",
       "why": "Сначала кому (me), потом *not to*: advised me not to eat."
      },
      {
       "a": "The doctor advised me to not eat junk food",
       "why": "По учебнику not стоит *перед* to: advised me *not to* eat."
      }
     ],
     "other": "Начни с The doctor advised me …",
     "retry": {
      "ru": "Мама попросила нас не опаздывать к ужину.",
      "words": [
       "Mum",
       "asked",
       "us",
       "not",
       "to",
       "be",
       "late",
       "for",
       "dinner"
      ],
      "answer": "Mum asked us not to be late for dinner.",
      "why": "asked + кому (us) + *not to* + действие.",
      "extra": [
       "don't"
      ],
      "extraWhy": {
       "don't": "*don't* в пересказе не бывает: asked us *not to* be late."
      },
      "wrong": [
       {
        "a": "Mum asked not us to be late for dinner",
        "why": "Сначала кому (us), потом *not to*: asked us not to be late."
       },
       {
        "a": "Mum asked us to not be late for dinner",
        "why": "По учебнику not стоит *перед* to: asked us *not to* be late."
       }
      ],
      "other": "Начни с Mum asked us …"
     }
    },
    {
     "ru": "Мой друг предложил пойти на фестиваль.",
     "words": [
      "My",
      "friend",
      "suggested",
      "going",
      "to",
      "the",
      "festival"
     ],
     "answer": "My friend suggested going to the festival.",
     "why": "suggested + -ing: suggested *going*.",
     "extra": [
      "us"
     ],
     "extraWhy": {
      "us": "После *suggest* не бывает «кому»: suggested going."
     },
     "wrong": [],
     "other": "Начни с My friend suggested …",
     "retry": {
      "ru": "Учитель предложил сходить в музей.",
      "words": [
       "The",
       "teacher",
       "suggested",
       "visiting",
       "the",
       "museum"
      ],
      "answer": "The teacher suggested visiting the museum.",
      "why": "suggested + -ing: suggested *visiting*.",
      "extra": [
       "us"
      ],
      "extraWhy": {
       "us": "После *suggest* не бывает «кому»: suggested visiting."
      },
      "wrong": [],
      "other": "Начни с The teacher suggested …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "tell / ask / advise / beg / order + кому + to. «Не делай» — not to. suggest + -ing. say кому + to — нельзя.",
   "items": [
    {
     "q": "Правильно ли составлен пересказ?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Глагол + кому + to (not to); suggest + -ing.",
     "rows": [
      {
       "s": "The guide told us to stay together.",
       "ok": true,
       "why": "*told* + кому (us) + to stay — всё верно.",
       "brief": "told us to stay."
      },
      {
       "s": "Mum said me to tidy my room.",
       "ok": false,
       "why": "С *say* так нельзя. Правильно: Mum *told* me to tidy my room.",
       "brief": "Нужно told me."
      },
      {
       "s": "He suggested going to the beach.",
       "ok": true,
       "why": "*suggested* + -ing — всё верно.",
       "brief": "suggested going."
      },
      {
       "s": "She asked me don't call her after ten.",
       "ok": false,
       "why": "*don't* в пересказе не бывает: She asked me *not to call* her after ten.",
       "brief": "Нужно not to call."
      },
      {
       "s": "The coach advised us to drink more water.",
       "ok": true,
       "why": "*advised* + кому (us) + to drink — всё верно.",
       "brief": "advised us to drink."
      },
      {
       "s": "Dad suggested us to take a taxi.",
       "ok": false,
       "why": "После *suggest* нет «кому + to»: Dad suggested *taking* a taxi.",
       "brief": "Нужно suggested taking."
      }
     ],
     "retry": {
      "q": "Правильно ли составлен пересказ?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Глагол + кому + to (not to); suggest + -ing.",
      "rows": [
       {
        "s": "The officer ordered them to show their tickets.",
        "ok": true,
        "why": "*ordered* + кому (them) + to show — всё верно.",
        "brief": "ordered them to show."
       },
       {
        "s": "Our teacher said us to be quiet.",
        "ok": false,
        "why": "С *say* так нельзя. Правильно: Our teacher *told* us to be quiet.",
        "brief": "Нужно told us."
       },
       {
        "s": "Anna suggested to visit the old town.",
        "ok": false,
        "why": "После *suggest* не бывает to: Anna suggested *visiting* the old town.",
        "brief": "Нужно suggested visiting."
       },
       {
        "s": "The boy begged me not to tell his parents.",
        "ok": true,
        "why": "*begged* + кому (me) + not to tell — всё верно.",
        "brief": "begged me not to tell."
       },
       {
        "s": "My friend asked me to lend him my bike.",
        "ok": true,
        "why": "*asked* + кому (me) + to lend — всё верно.",
        "brief": "asked me to lend."
       },
       {
        "s": "The doctor advised her don't eat sweets.",
        "ok": false,
        "why": "*don't* в пересказе не бывает: advised her *not to eat* sweets.",
        "brief": "Нужно not to eat."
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
   "hint": "С say нельзя «кому + to». «Не делай» → not to. После suggest — -ing.",
   "items": [
    {
     "s": "The teacher said us to open our books.",
     "bad": 2,
     "fix": [
      "told",
      "asked"
     ],
     "why": "С *say* нельзя «кому + to». Нужно *told* (или asked).",
     "wrong": [
      {
       "a": [
        "say",
        "says"
       ],
       "why": "С *say* в любой форме так нельзя. Нужно *told*."
      }
     ],
     "retry": {
      "s": "Our guide said us to follow him.",
      "bad": 2,
      "fix": [
       "told",
       "asked"
      ],
      "why": "С *say* нельзя «кому + to». Нужно *told* (или asked).",
      "wrong": [
       {
        "a": [
         "say",
         "says"
        ],
        "why": "С *say* в любой форме так нельзя. Нужно *told*."
       }
      ]
     }
    },
    {
     "s": "She asked me don't forget my passport.",
     "bad": 3,
     "fix": [
      "not to"
     ],
     "why": "«Не делать» в пересказе — *not to*: asked me not to forget.",
     "wrong": [
      {
       "a": [
        "not",
        "do not"
       ],
       "why": "Нужно два слова: *not to*."
      },
      {
       "a": [
        "to not"
       ],
       "why": "По учебнику not стоит *перед* to: *not to*."
      }
     ],
     "retry": {
      "s": "Mum begged me don't go out in the storm.",
      "bad": 3,
      "fix": [
       "not to"
      ],
      "why": "«Не делать» в пересказе — *not to*: begged me not to go.",
      "wrong": [
       {
        "a": [
         "not",
         "do not"
        ],
        "why": "Нужно два слова: *not to*."
       },
       {
        "a": [
         "to not"
        ],
        "why": "По учебнику not стоит *перед* to: *not to*."
       }
      ]
     }
    },
    {
     "s": "Tom suggested go to the cinema.",
     "bad": 2,
     "fix": [
      "going"
     ],
     "why": "После *suggest* — -ing: suggested *going*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После *suggested* не бывает to. Нужно *going*."
      },
      {
       "a": [
        "went",
        "goes"
       ],
       "why": "После *suggested* нужно -ing: *going*."
      }
     ],
     "retry": {
      "s": "Ann suggested buy souvenirs at the market.",
      "bad": 2,
      "fix": [
       "buying"
      ],
      "why": "После *suggest* — -ing: suggested *buying*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "После *suggested* не бывает to. Нужно *buying*."
       },
       {
        "a": [
         "bought",
         "buys"
        ],
        "why": "После *suggested* нужно -ing: *buying*."
       }
      ]
     }
    }
   ]
  }
 ]
};
