/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "to или -ing: try, mean, go on",
 "memo": {
  "rule": "После {p:try, mean, go on} бывает и {b:to + глагол}, и {o:-ing} — но смысл *разный*.",
  "table": {
   "head": [
    "",
    "{b:+ to} + глагол",
    "{o:+ -ing}"
   ],
   "rows": [
    [
     "{p:try}",
     "*стараться*, пытаться (трудно, может не выйти)\nI tried {b:to open} the door, but it was locked.\nЯ пытался открыть дверь, но она была заперта.",
     "*попробовать* способ: вдруг поможет\nTry {o:opening} the window.\nПопробуй открыть окно."
    ],
    [
     "{p:mean}",
     "*собираться*, хотеть\nI meant {b:to tell} you.\nЯ собирался тебе сказать.",
     "*означать*: «это значит, что придётся…»\nVolunteering means {o:working} at weekends.\nБыть волонтёром — значит работать по выходным."
    ],
    [
     "{p:go on}",
     "потом *перейти к новому* делу\nShe went on {b:to become} a judge.\nПотом она стала судьёй.",
     "*продолжать* то же самое\nHe went on {o:talking}.\nОн продолжал говорить."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Sorry, I didn't mean hurting you.",
    "good": "Sorry, I didn't mean to hurt you.",
    "why": "«Не хотел» — *mean to*."
   },
   {
    "bad": "The teacher came in, but we went on to chat.",
    "good": "The teacher came in, but we went on chatting.",
    "why": "Продолжали *то же самое* — *go on -ing*."
   },
   {
    "bad": "He tried hard climbing the wall, but he couldn't.",
    "good": "He tried hard to climb the wall, but he couldn't.",
    "why": "Старался изо всех сил — *try to*."
   }
  ],
  "remember": "{b:to}: стараюсь, собираюсь, перехожу к *новому*. {o:-ing}: пробую *способ*, «это значит», продолжаю *то же*.",
  "note": "Подсказки в предложении: *hard, really hard, my best, but couldn't* — значит try {b:to}; *совет «попробуй — вдруг поможет»* — try {o:-ing}.",
  "examples": [
   {
    "en": "The firefighters tried to save the house, but it burnt down.",
    "ru": "Пожарные пытались спасти дом, но он сгорел."
   },
   {
    "en": "Can't sleep? Try reading a boring book.",
    "ru": "Не спится? Попробуй почитать скучную книгу."
   },
   {
    "en": "I meant to recycle these bottles, but I forgot.",
    "ru": "Я собирался сдать эти бутылки на переработку, но забыл."
   },
   {
    "en": "Having a dog means walking it every day.",
    "ru": "Завести собаку — значит гулять с ней каждый день."
   },
   {
    "en": "He started as a volunteer and went on to run the whole charity.",
    "ru": "Он начал волонтёром, а потом стал руководить всей благотворительной организацией."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "*try to* — старался (трудно). *mean -ing* — «это значит». *go on to* — потом занялся новым делом.",
   "items": [
    {
     "q": "Sam tried hard ___ the heavy door, but it was locked.",
     "opts": [
      {
       "t": "to open",
       "ok": true,
       "why": "Сэм *изо всех сил старался*, но не вышло: *try to* + глагол."
      },
      {
       "t": "opening",
       "why": "*tried opening* — «попробовал открыть как способ». А здесь «изо всех сил старался, но не смог»: *tried hard to open*."
      },
      {
       "t": "open",
       "why": "После try нужно *to* + глагол или *-ing*. «Старался открыть» — *to open*."
      }
     ],
     "retry": {
      "q": "Mia tried her best ___ calm when she saw a stranger in the garden.",
      "opts": [
       {
        "t": "to stay",
        "ok": true,
        "why": "Мия *изо всех сил старалась* не волноваться: *try to* + глагол."
       },
       {
        "t": "staying",
        "why": "*tried staying calm* — «попробовала как способ». А здесь «старалась изо всех сил»: *tried her best to stay*."
       },
       {
        "t": "stay",
        "why": "После try нужно *to* + глагол или *-ing*. «Старалась» — *to stay*."
       }
      ]
     }
    },
    {
     "q": "Joining the school volunteer team means ___ up early on Saturdays.",
     "opts": [
      {
       "t": "getting",
       "ok": true,
       "why": "«Это значит, что придётся рано вставать» — *mean -ing*."
      },
      {
       "t": "to get",
       "why": "*mean to get up* — «собираться встать». А здесь «это означает»: *means getting up*."
      },
      {
       "t": "get",
       "why": "После mean нужно *to* + глагол или *-ing*. «Это значит вставать» — *getting*."
      }
     ],
     "retry": {
      "q": "Having a puppy means ___ it out three times a day.",
      "opts": [
       {
        "t": "taking",
        "ok": true,
        "why": "«Это значит, что придётся выводить» — *mean -ing*."
       },
       {
        "t": "to take",
        "why": "*mean to take* — «собираться вывести». А здесь «это означает»: *means taking*."
       },
       {
        "t": "take",
        "why": "После mean нужно *to* + глагол или *-ing*. «Это значит выводить» — *taking*."
       }
      ]
     }
    },
    {
     "q": "After school Lisa went on ___ law at university, and now she's a judge.",
     "opts": [
      {
       "t": "to study",
       "ok": true,
       "why": "Университет — *новый* этап после школы: *go on to* + глагол."
      },
      {
       "t": "studying",
       "why": "*went on studying* — «продолжала изучать». Но в школе Лиза право не изучала — это новое дело: *went on to study*."
      },
      {
       "t": "study",
       "why": "После go on нужно *to* + глагол или *-ing*. Новое дело — *to study*."
      }
     ],
     "retry": {
      "q": "The teacher finished the story and went on ___ us some questions about it.",
      "opts": [
       {
        "t": "to ask",
        "ok": true,
        "why": "Вопросы — *новое* дело после рассказа: *go on to* + глагол."
       },
       {
        "t": "asking",
        "why": "*went on asking* — «продолжал спрашивать». Но до этого учитель рассказывал, а не спрашивал: *went on to ask*."
       },
       {
        "t": "ask",
        "why": "После go on нужно *to* + глагол или *-ing*. Новое дело — *to ask*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини предложение с переводом",
   "hint": "*to* — стараться, собираться, перейти к новому. *-ing* — попробовать способ, означать, продолжать то же.",
   "items": [
    {
     "pairs": [
      {
       "l": "I tried to fix the lock.",
       "r": "Я пытался починить замок.",
       "why": "*tried to* — пытался, прикладывал усилия."
      },
      {
       "l": "Try putting some oil in the lock.",
       "r": "Попробуй капнуть масла в замок.",
       "why": "*try -ing* — попробовать способ."
      },
      {
       "l": "I meant to call the police.",
       "r": "Я собирался позвонить в полицию.",
       "why": "*meant to* — собирался."
      },
      {
       "l": "This job means working at night.",
       "r": "На этой работе придётся работать по ночам.",
       "why": "*means -ing* — «это значит»."
      },
      {
       "l": "He went on to talk about our rights.",
       "r": "Потом он заговорил о наших правах.",
       "why": "*went on to* — перешёл к новой теме."
      },
      {
       "l": "He went on talking about our rights.",
       "r": "Он продолжал говорить о наших правах.",
       "why": "*went on -ing* — продолжал то же."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She tried to climb the wall.",
        "r": "Она пыталась залезть на стену.",
        "why": "*tried to* — пыталась, было трудно."
       },
       {
        "l": "Try climbing the stairs instead of taking the lift.",
        "r": "Попробуй ходить по лестнице, а не ездить на лифте.",
        "why": "*try -ing* — попробовать способ."
       },
       {
        "l": "We meant to recycle the bottles.",
        "r": "Мы собирались сдать бутылки на переработку.",
        "why": "*meant to* — собирались."
       },
       {
        "l": "Recycling means sorting your rubbish.",
        "r": "Переработка — это значит сортировать мусор.",
        "why": "*means -ing* — «это значит»."
       },
       {
        "l": "The guide went on to show us the old prison.",
        "r": "Потом гид показал нам старую тюрьму.",
        "why": "*went on to* — перешёл к новому делу."
       },
       {
        "l": "The guide went on showing us old photos.",
        "r": "Гид продолжал показывать нам старые фотографии.",
        "why": "*went on -ing* — продолжал то же."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме: to + глагол или -ing.",
   "hint": "Совет «попробуй, вдруг поможет» — *try -ing*. «Не хотел, собирался» — *mean to*. Продолжал то же самое — *go on -ing*.",
   "items": [
    {
     "q": "Your phone keeps freezing? Try ___ (turn) it off and on again.",
     "answers": [
      "turning"
     ],
     "why": "Совет попробовать способ — «вдруг поможет»: *try -ing* — turning.",
     "wrong": [
      {
       "a": [
        "to turn"
       ],
       "why": "*try to turn* — «постарайся выключить», как будто это трудно. А здесь советуют способ: *try turning*."
      },
      {
       "a": [
        "turn"
       ],
       "why": "После try нужно *to* + глагол или *-ing*. Совет-способ — *turning*."
      }
     ],
     "other": "Совет «попробуй — вдруг поможет» — try + -ing.",
     "retry": {
      "q": "Can't sleep? Try ___ (read) a boring book — it always works for me.",
      "answers": [
       "reading"
      ],
      "why": "Совет попробовать способ: *try -ing* — reading.",
      "wrong": [
       {
        "a": [
         "to read"
        ],
        "why": "*try to read* — «постарайся прочитать», как будто это трудно. А здесь советуют способ: *try reading*."
       },
       {
        "a": [
         "read"
        ],
        "why": "После try нужно *to* + глагол или *-ing*. Совет-способ — *reading*."
       }
      ],
      "other": "Совет «попробуй — вдруг поможет» — try + -ing."
     }
    },
    {
     "q": "Sorry, I didn't mean ___ (be) rude to you.",
     "answers": [
      "to be"
     ],
     "why": "«Я не хотел грубить» — *mean to* + глагол: to be.",
     "wrong": [
      {
       "a": [
        "being"
       ],
       "why": "*mean being* — «означать». А здесь «не хотел»: *didn't mean to be*."
      },
      {
       "a": [
        "be"
       ],
       "why": "После mean нужно *to* + глагол или *-ing*. «Не хотел» — *to be*."
      }
     ],
     "other": "«Не хотел, не собирался» — mean + to + глагол.",
     "retry": {
      "q": "I meant ___ (return) your book yesterday, but I forgot.",
      "answers": [
       "to return"
      ],
      "why": "«Собирался вернуть» — *mean to* + глагол: to return.",
      "wrong": [
       {
        "a": [
         "returning"
        ],
        "why": "*mean returning* — «означать». А здесь «собирался»: *meant to return*."
       },
       {
        "a": [
         "return"
        ],
        "why": "После mean нужно *to* + глагол или *-ing*. «Собирался» — *to return*."
       }
      ],
      "other": "«Собирался» — mean + to + глагол."
     }
    },
    {
     "q": "The thief didn't stop. He went on ___ (run) until the police caught him.",
     "answers": [
      "running"
     ],
     "why": "Вор *продолжал* бежать — то же самое дело: *go on -ing* — running.",
     "wrong": [
      {
       "a": [
        "to run"
       ],
       "why": "*went on to run* — «потом перешёл к бегу», как будто это новое дело. А он бежал и продолжал бежать: *went on running*."
      },
      {
       "a": [
        "run"
       ],
       "why": "После go on нужно *to* + глагол или *-ing*. Продолжал то же — *running*."
      }
     ],
     "other": "Продолжал то же самое — go on + -ing.",
     "retry": {
      "q": "Nobody heard him, but the old man went on ___ (shout) for help.",
      "answers": [
       "shouting"
      ],
      "why": "Старик *продолжал* звать на помощь — то же самое: *go on -ing* — shouting.",
      "wrong": [
       {
        "a": [
         "to shout"
        ],
        "why": "*went on to shout* — «потом перешёл к крику», как будто это новое дело. А он продолжал кричать: *went on shouting*."
       },
       {
        "a": [
         "shout"
        ],
        "why": "После go on нужно *to* + глагол или *-ing*. Продолжал то же — *shouting*."
       }
      ],
      "other": "Продолжал то же самое — go on + -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Уборка парка",
   "hint": "*mean to* — собираться; *mean -ing* — «это значит». *go on to* — потом новое дело. *try hard to* — старался. *try -ing* — попробуй способ.",
   "items": [
    {
     "names": [
      "Amy",
      "Ben"
     ],
     "scene": "Эми зовёт Бена на уборку парка в субботу.",
     "lines": [
      {
       "who": 0,
       "t": "Ben, I meant ___ you yesterday — are you coming to the park clean-up on Saturday?",
       "opts": [
        {
         "t": "to ask",
         "ok": true,
         "why": "«Собиралась спросить» — *mean to*."
        },
        {
         "t": "asking",
         "why": "*mean asking* — «означать». А Эми собиралась спросить: *meant to ask*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Maybe. Does it mean ___ up early?",
       "opts": [
        {
         "t": "getting",
         "ok": true,
         "why": "«Это значит вставать рано?» — *mean -ing*."
        },
        {
         "t": "to get",
         "why": "*mean to get up* — «собираться встать». А Бен спрашивает, что это означает: *mean getting up*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, at eight. But it's fun! Last time we picked up rubbish for two hours and then went on ___ trees near the lake.",
       "opts": [
        {
         "t": "to plant",
         "ok": true,
         "why": "Посадка деревьев — *новое* дело после уборки: *go on to*."
        },
        {
         "t": "planting",
         "why": "*went on planting* — «продолжали сажать». Но до этого они собирали мусор: новое дело — *went on to plant*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! Last year I tried really hard ___ a group like that, but nobody came.",
       "opts": [
        {
         "t": "to start",
         "ok": true,
         "why": "«Очень старался, но не вышло» — *try to*."
        },
        {
         "t": "starting",
         "why": "*tried starting* — «попробовал как способ». А Бен очень старался, но не получилось: *tried hard to start*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't give up! Try ___ up posters at school next time. Lots of people will see them.",
       "opts": [
        {
         "t": "putting",
         "ok": true,
         "why": "Совет попробовать способ — «вдруг поможет»: *try -ing*."
        },
        {
         "t": "to put",
         "why": "*try to put up* — «постарайся повесить», как будто это трудно. А Эми советует способ: *try putting up*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. See you on Saturday!"
      }
     ],
     "why": "*meant to* — собиралась; *mean -ing* — это значит; *went on to* — новое дело; *tried hard to* — старался; *try -ing* — попробуй способ.",
     "retry": {
      "names": [
       "Jake",
       "Gran"
      ],
      "scene": "Джейк помогает бабушке по дому.",
      "lines": [
       {
        "who": 0,
        "t": "Gran, the kitchen tap is still dripping. I tried really hard ___ it, but I couldn't.",
        "opts": [
         {
          "t": "to fix",
          "ok": true,
          "why": "«Очень старался, но не смог» — *try to*."
         },
         {
          "t": "fixing",
          "why": "*tried fixing* — «попробовал как способ». А Джейк очень старался, но не смог: *tried hard to fix*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Try ___ it to the right a bit harder. It's very old.",
        "opts": [
         {
          "t": "turning",
          "ok": true,
          "why": "Совет попробовать способ: *try -ing*."
         },
         {
          "t": "to turn",
          "why": "*try to turn* — «постарайся повернуть». А бабушка советует способ: *try turning*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It worked! Sorry, I meant ___ you earlier.",
        "opts": [
         {
          "t": "to help",
          "ok": true,
          "why": "«Собирался помочь» — *mean to*."
         },
         {
          "t": "helping",
          "why": "*mean helping* — «означать». А Джейк собирался помочь: *meant to help*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's OK. A big old house means ___ things all the time.",
        "opts": [
         {
          "t": "repairing",
          "ok": true,
          "why": "«Это значит постоянно что-то чинить» — *mean -ing*."
         },
         {
          "t": "to repair",
          "why": "*mean to repair* — «собираться починить». А бабушка говорит, что это означает: *means repairing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, now I can go on ___ the garden door. It squeaks!",
        "opts": [
         {
          "t": "to oil",
          "ok": true,
          "why": "Дверь — *новое* дело после крана: *go on to*."
         },
         {
          "t": "oiling",
          "why": "*go on oiling* — «продолжать смазывать». Но дверь Джейк ещё не трогал — это новое дело: *go on to oil*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thank you, dear!"
       }
      ],
      "why": "*tried hard to* — старался; *try -ing* — попробуй способ; *meant to* — собирался; *mean -ing* — это значит; *go on to* — новое дело."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to или -ing?",
   "hint": "*to*: старался (трудно), собирался, перешёл к новому. *-ing*: попробуй способ, «это значит», продолжал то же.",
   "items": [
    {
     "cols": [
      "to + глагол",
      "-ing"
     ],
     "cards": [
      {
       "t": "The firefighters tried … (save) the old house, but it burnt down.",
       "c": 0,
       "why": "Пытались, но не вышло: tried *to save*."
      },
      {
       "t": "Try … (add) some lemon — the soup will taste better.",
       "c": 1,
       "why": "Совет-способ: try *adding*."
      },
      {
       "t": "I'm sorry, I never meant … (upset) you.",
       "c": 0,
       "why": "«Не хотел» — meant *to upset*."
      },
      {
       "t": "Being a police officer means … (work) long hours.",
       "c": 1,
       "why": "«Это значит работать» — means *working*."
      },
      {
       "t": "After the talk, the speaker went on … (answer) questions.",
       "c": 0,
       "why": "Новое дело после выступления: went on *to answer*."
      },
      {
       "t": "The audience went on … (clap) for five minutes.",
       "c": 1,
       "why": "Продолжали хлопать — то же: went on *clapping*."
      }
     ],
     "why": "*to* — старались, собирался, новое дело. *-ing* — способ, «это значит», продолжали то же.",
     "retry": {
      "cols": [
       "to + глагол",
       "-ing"
      ],
      "cards": [
       {
        "t": "I tried … (call) you, but your phone was off.",
        "c": 0,
        "why": "Пытался, но не вышло: tried *to call*."
       },
       {
        "t": "Try … (write) new words on cards — it helps you remember them.",
        "c": 1,
        "why": "Совет-способ: try *writing*."
       },
       {
        "t": "We meant … (visit) Grandad, but it rained.",
        "c": 0,
        "why": "«Собирались» — meant *to visit*."
       },
       {
        "t": "Moving to a new school means … (make) new friends.",
        "c": 1,
        "why": "«Это значит заводить» — means *making*."
       },
       {
        "t": "She started as a volunteer and went on … (run) the whole charity.",
        "c": 0,
        "why": "Новое дело: went on *to run*."
       },
       {
        "t": "The baby went on … (cry) all night.",
        "c": 1,
        "why": "Продолжал плакать — то же: went on *crying*."
       }
      ],
      "why": "*to* — пытался, собирались, новое дело. *-ing* — способ, «это значит», продолжал то же."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Потом новое дело — *went on to*. Собирался — *meant to*. «Это значит, что придётся» — *means -ing*.",
   "items": [
    {
     "src": "Kate studied law at university. After that, she became a judge.",
     "task": "Перепиши одним предложением, начни так: Kate studied law at university and went on …",
     "answers": [
      "Kate studied law at university and went on to become a judge.",
      "Kate studied law at university and then went on to become a judge."
     ],
     "why": "Стала судьёй — *новый* этап: went on *to become*.",
     "wrong": [
      {
       "a": [
        "Kate studied law at university and went on becoming a judge."
       ],
       "why": "*went on becoming* — «продолжала становиться». Это новый этап: *went on to become*."
      }
     ],
     "other": "Начни так: Kate studied law at university and went on … — дальше to + глагол.",
     "retry": {
      "src": "Mike won a school competition. After that, he played for the national team.",
      "task": "Перепиши одним предложением, начни так: Mike won a school competition and went on …",
      "answers": [
       "Mike won a school competition and went on to play for the national team.",
       "Mike won a school competition and then went on to play for the national team."
      ],
      "why": "Сборная — *новый* этап: went on *to play*.",
      "wrong": [
       {
        "a": [
         "Mike won a school competition and went on playing for the national team."
        ],
        "why": "*went on playing* — «продолжал играть». А это новый этап: *went on to play*."
       }
      ],
      "other": "Начни так: Mike won a school competition and went on … — дальше to + глагол."
     }
    },
    {
     "src": "I wanted to phone you, but I forgot.",
     "task": "Перепиши со словом meant, начни так: I meant …",
     "answers": [
      "I meant to phone you, but I forgot."
     ],
     "why": "«Собирался позвонить» — meant *to phone*.",
     "wrong": [
      {
       "a": [
        "I meant phoning you, but I forgot."
       ],
       "why": "*mean -ing* — «означать». «Собирался» — *meant to phone*."
      }
     ],
     "other": "Начни так: I meant … — дальше to + глагол.",
     "retry": {
      "src": "We wanted to tidy up, but we didn't have time.",
      "task": "Перепиши со словом meant, начни так: We meant …",
      "answers": [
       "We meant to tidy up, but we didn't have time.",
       "We meant to tidy up, but we did not have time."
      ],
      "why": "«Собирались прибраться» — meant *to tidy up*.",
      "wrong": [
       {
        "a": [
         "We meant tidying up, but we didn't have time."
        ],
        "why": "*mean -ing* — «означать». «Собирались» — *meant to tidy up*."
       }
      ],
      "other": "Начни так: We meant … — дальше to + глагол."
     }
    },
    {
     "src": "If you have a dog, you have to walk it every day.",
     "task": "Перепиши, начни так: Having a dog means …",
     "answers": [
      "Having a dog means walking it every day."
     ],
     "why": "«Это значит, что придётся гулять» — means *walking*.",
     "wrong": [
      {
       "a": [
        "Having a dog means to walk it every day."
       ],
       "why": "*mean to* — «собираться». А здесь «это значит»: *means walking*."
      }
     ],
     "other": "Начни так: Having a dog means … и поставь глагол в форму -ing.",
     "retry": {
      "src": "If you live in the country, you have to drive everywhere.",
      "task": "Перепиши, начни так: Living in the country means …",
      "answers": [
       "Living in the country means driving everywhere."
      ],
      "why": "«Это значит, что придётся ездить» — means *driving*.",
      "wrong": [
       {
        "a": [
         "Living in the country means to drive everywhere."
        ],
        "why": "*mean to* — «собираться». А здесь «это значит»: *means driving*."
       }
      ],
      "other": "Начни так: Living in the country means … и поставь глагол в форму -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Попробуй вот это!",
   "hint": "*try -ing* — совет попробовать способ: вдруг поможет. *try hard to* — изо всех сил стараться сделать трудное.",
   "items": [
    {
     "task": "Нажми на глаголы после try, которые значат «*попробовать способ* — вдруг поможет».",
     "text": "My little sister couldn't sleep last night. Mum said, 'Try drinking some warm milk.' Dad said, 'Try reading a boring book.' She tried hard to keep her eyes closed, but she just couldn't. Then I said, 'Try listening to quiet music,' and it worked!",
     "ok": [
      10,
      17,
      37
     ],
     "notes": {
      "25": "*tried hard to keep* — изо всех сил *старалась* держать глаза закрытыми. Это усилие, а не способ."
     },
     "why": "Try *drinking*, try *reading*, try *listening* — советы-способы. А tried hard *to keep* — старалась изо всех сил.",
     "retry": {
      "task": "Нажми на глаголы после try, которые значат «*попробовать способ* — вдруг поможет».",
      "text": "Our old car wouldn't start this morning. Dad tried really hard to push it out of the garage. My brother said, 'Try turning the key again.' Mum said, 'Try calling a mechanic.' Then I said, 'Try checking the petrol!' The tank was empty.",
      "ok": [
       22,
       29,
       36
      ],
      "notes": {
       "12": "*tried really hard to push* — изо всех сил *старался* вытолкать машину. Это усилие, а не способ."
      },
      "why": "Try *turning*, try *calling*, try *checking* — советы-способы. А tried hard *to push* — старался изо всех сил."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Старался изо всех сил — try *to*; совет-способ — try *-ing*. Собирался — mean *to*; означает — mean *-ing*. Новое дело — go on *to*; то же самое — go on *-ing*.",
   "items": [
    {
     "q": "Правильно ли выбрана форма?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm so sorry — I didn't mean to break your phone.",
       "ok": true,
       "why": "Всё верно: «не хотел» — didn't mean to break.",
       "brief": "Не хотел — mean to."
      },
      {
       "s": "Learning a language means to practise every day.",
       "ok": false,
       "why": "«Это значит заниматься» — means *practising*.",
       "brief": "Означает — mean -ing."
      },
      {
       "s": "The speaker welcomed everyone and went on to explain the rules.",
       "ok": true,
       "why": "Всё верно: правила — новое дело после приветствия, went on to explain.",
       "brief": "Новое дело — go on to."
      },
      {
       "s": "Even when the teacher came in, the boys went on to argue.",
       "ok": false,
       "why": "Мальчики *продолжали* спорить — то же самое: went on *arguing*.",
       "brief": "То же самое — go on -ing."
      },
      {
       "s": "I tried hard to remember her name, but I couldn't.",
       "ok": true,
       "why": "Всё верно: старался, но не смог — tried hard to remember.",
       "brief": "Старался — try to."
      },
      {
       "s": "Max tried really hard staying awake, but he fell asleep.",
       "ok": false,
       "why": "Старался изо всех сил, но не вышло — tried hard *to stay*.",
       "brief": "Старался — try to."
      }
     ],
     "why": "try to — стараться; try -ing — попробовать способ. mean to — собираться; mean -ing — означать. go on to — новое дело; go on -ing — продолжать то же.",
     "retry": {
      "q": "Правильно ли выбрана форма?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We meant to recycle the old newspapers, but we forgot.",
        "ok": true,
        "why": "Всё верно: «собирались» — meant to recycle.",
        "brief": "Собирались — mean to."
       },
       {
        "s": "Being a vet means to work at weekends sometimes.",
        "ok": false,
        "why": "«Это значит работать» — means *working*.",
        "brief": "Означает — mean -ing."
       },
       {
        "s": "She won a school poetry competition and went on to become a famous writer.",
        "ok": true,
        "why": "Всё верно: стала писательницей — новый этап, went on to become.",
        "brief": "Новое дело — go on to."
       },
       {
        "s": "Nobody was listening, but the man went on to talk about himself.",
        "ok": false,
        "why": "Мужчина *продолжал* говорить о себе — то же самое: went on *talking*.",
        "brief": "То же самое — go on -ing."
       },
       {
        "s": "Try washing the shirt in cold water — the stain might come out.",
        "ok": true,
        "why": "Всё верно: совет-способ — try washing.",
        "brief": "Способ — try -ing."
       },
       {
        "s": "The prisoner tried his best escaping, but the walls were too high.",
        "ok": false,
        "why": "Старался изо всех сил, но не вышло — tried his best *to escape*.",
        "brief": "Старался — try to."
       }
      ],
      "why": "try to — стараться; try -ing — попробовать способ. mean to — собираться; mean -ing — означать. go on to — новое дело; go on -ing — продолжать то же."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Не хотел — *mean to*. Совет «попробуй» — *try -ing*. Потом стал кем-то — *go on to*.",
   "items": [
    {
     "ru": "Я не хотел тебя обидеть.",
     "words": [
      "I",
      "didn't",
      "mean",
      "to",
      "upset",
      "you"
     ],
     "extra": [
      "upsetting"
     ],
     "extraWhy": {
      "upsetting": "*mean -ing* — «означать». «Не хотел» — *mean to upset*."
     },
     "answer": "I didn't mean to upset you.",
     "why": "«Не хотел» — didn't mean *to upset*.",
     "other": "Начни с I didn't mean …",
     "retry": {
      "ru": "Я собирался позвонить тебе вчера.",
      "words": [
       "I",
       "meant",
       "to",
       "call",
       "you",
       "yesterday"
      ],
      "extra": [
       "calling"
      ],
      "extraWhy": {
       "calling": "*mean -ing* — «означать». «Собирался» — *meant to call*."
      },
      "answer": "I meant to call you yesterday.",
      "why": "«Собирался» — meant *to call*.",
      "other": "Начни с I meant …"
     }
    },
    {
     "ru": "Попробуй спросить учителя.",
     "words": [
      "Try",
      "asking",
      "your",
      "teacher"
     ],
     "extra": [
      "to ask"
     ],
     "extraWhy": {
      "to ask": "*try to ask* — «постарайся спросить», как будто это трудно. Совет-способ — *try asking*."
     },
     "answer": "Try asking your teacher.",
     "why": "Совет попробовать способ — try *asking*.",
     "other": "Начни с Try …",
     "retry": {
      "ru": "Попробуй записывать новые слова в тетрадь.",
      "words": [
       "Try",
       "writing",
       "new",
       "words",
       "in",
       "a",
       "notebook"
      ],
      "extra": [
       "to write"
      ],
      "extraWhy": {
       "to write": "*try to write* — «постарайся записать», как будто это трудно. Совет-способ — *try writing*."
      },
      "answer": "Try writing new words in a notebook.",
      "why": "Совет попробовать способ — try *writing*.",
      "other": "Начни с Try …"
     }
    },
    {
     "ru": "Потом он стал известным адвокатом.",
     "words": [
      "He",
      "went",
      "on",
      "to",
      "become",
      "a",
      "famous",
      "lawyer"
     ],
     "extra": [
      "becoming"
     ],
     "extraWhy": {
      "becoming": "*went on becoming* — «продолжал становиться». Новый этап — *went on to become*."
     },
     "answer": "He went on to become a famous lawyer.",
     "why": "Новый этап — went on *to become*.",
     "other": "Начни с He went on …",
     "retry": {
      "ru": "Потом она открыла собственную компанию.",
      "words": [
       "She",
       "went",
       "on",
       "to",
       "start",
       "her",
       "own",
       "company"
      ],
      "extra": [
       "starting"
      ],
      "extraWhy": {
       "starting": "*went on starting* — «продолжала открывать». Новый этап — *went on to start*."
      },
      "answer": "She went on to start her own company.",
      "why": "Новый этап — went on *to start*.",
      "other": "Начни с She went on …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Что хотел сказать человек: «не хотел / собирался» или «это значит»? Продолжал то же самое или перешёл к новому делу?",
   "items": [
    {
     "s": "Oops! I didn't mean deleting your photos.",
     "bad": 4,
     "fix": [
      "to delete"
     ],
     "why": "«Я не хотел удалять» — mean *to* + глагол: didn't mean *to delete*.",
     "wrong": [
      {
       "a": [
        "delete"
       ],
       "why": "После mean нужно *to* + глагол или *-ing*. «Не хотел» — *to delete*."
      }
     ],
     "pick": {
      "3": "*mean* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Sorry, Mum. I meant telling you about the broken cup.",
      "bad": 4,
      "fix": [
       "to tell"
      ],
      "why": "«Я собирался рассказать» — mean *to* + глагол: meant *to tell*.",
      "wrong": [
       {
        "a": [
         "tell"
        ],
        "why": "После mean нужно *to* + глагол или *-ing*. «Собирался» — *to tell*."
       }
      ],
      "pick": {
       "3": "*meant* на месте. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "Lena finished school and went on studying medicine in Moscow.",
     "bad": 6,
     "fix": [
      "to study"
     ],
     "why": "Медицина в Москве — *новый* этап после школы: went on *to study*.",
     "wrong": [
      {
       "a": [
        "study"
       ],
       "why": "После go on нужно *to* + глагол или *-ing*. Новое дело — *to study*."
      }
     ],
     "pick": {
      "4": "*went on* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "Tom cleaned his room and then went on doing his homework.",
      "bad": 8,
      "fix": [
       "to do"
      ],
      "why": "Уроки — *новое* дело после уборки: went on *to do*.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "После go on нужно *to* + глагол или *-ing*. Новое дело — *to do*."
       }
      ],
      "pick": {
       "6": "*went on* на месте. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  }
 ],
 "id": "sp11-try-mean-go-on",
 "grade": 11,
 "group": "10+"
};
