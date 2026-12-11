/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-continuous-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Continuous",
 "title": "Present Continuous: am/is/are + V-ing; making, sitting",
 "memo": {
  "rule": "Present Continuous — «делаю сейчас, в процессе». Строится из двух частей: *am / is / are* + глагол с *-ing*. Главное — не потерять am/is/are и правильно написать -ing.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I",
     "{b:am} + V{o:-ing}\n(I'm)",
     "I {b:am} chat{o:ting} online.\nЯ переписываюсь в сети."
    ],
    [
     "he / she / it",
     "{b:is} + V{o:-ing}\n(he's, she's, it's)",
     "Emma {b:is} writ{o:ing} a letter.\nЭмма пишет письмо."
    ],
    [
     "you / we / they",
     "{b:are} + V{o:-ing}\n(you're, we're, they're)",
     "They {b:are} hang{o:ing} out.\nОни гуляют вместе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется -ing",
    "head": [
     "Правило",
     "Пример"
    ],
    "rows": [
     [
      "Обычно — просто *+ing*",
      "play → play{o:ing}\nread → read{o:ing}"
     ],
     [
      "Немое *-e* на конце выпадает",
      "bake → bak{o:ing}\nwrite → writ{o:ing}"
     ],
     [
      "На конце *одна гласная + одна согласная*, слог ударный → согласную удваиваем",
      "sit → sit{o:ting}\nswim → swim{o:ming}\nget → get{o:ting}"
     ],
     [
      "Ударение *не* на последнем слоге — не удваиваем",
      "discover → discover{o:ing}\nvisit → visit{o:ing}\nlisten → listen{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tom reading a book.",
    "good": "Tom is reading a book.",
    "why": "Без *is* нельзя: нужны обе части."
   },
   {
    "bad": "She is writeing a story.",
    "good": "She is writing a story.",
    "why": "Немое -e перед -ing выпадает."
   },
   {
    "bad": "We are discoverring new places.",
    "good": "We are discovering new places.",
    "why": "dis-CO-ver: последний слог безударный — r не удваиваем."
   }
  ],
  "remember": "{b:am / is / are} + V{o:-ing} — обе части обязательны. Удваиваем согласную только в коротких словах или если ударный *последний* слог: sit{o:ting}, swim{o:ming}.",
  "examples": [
   {
    "en": "I'm texting my best friend.",
    "ru": "Я пишу сообщение лучшему другу."
   },
   {
    "en": "Mum is making a cake for my birthday.",
    "ru": "Мама печёт торт к моему дню рождения."
   },
   {
    "en": "The boys are sitting in the café.",
    "ru": "Мальчики сидят в кафе."
   },
   {
    "en": "My sister is visiting her friend.",
    "ru": "Моя сестра в гостях у подруги."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "say": "Чем все заняты прямо сейчас?",
   "hint": "Нужны обе части: am/is/are + V-ing. Проверь, кто делает (I, he/she, they), и как пишется -ing.",
   "items": [
    {
     "q": "Look! Ann ___ a letter to her penfriend.",
     "opts": [
      {
       "t": "is writing",
       "ok": true,
       "why": "Ann = she → *is*; write → немое e выпадает: *writing*."
      },
      {
       "t": "is writeing",
       "why": "Немое -e на конце перед -ing выпадает: write → *writing*."
      },
      {
       "t": "are writing",
       "why": "Ann — одна (she), нужно *is*: is writing."
      },
      {
       "t": "writing",
       "why": "Без is нельзя: Present Continuous — это *is* + V-ing: is writing."
      }
     ],
     "retry": {
      "q": "Listen! Dad ___ a song in the kitchen.",
      "opts": [
       {
        "t": "is singing",
        "ok": true,
        "why": "Dad = he → *is*; sing + ing: *singing*."
       },
       {
        "t": "are singing",
        "why": "Dad — один (he), нужно *is*: is singing."
       },
       {
        "t": "singing",
        "why": "Без is нельзя: нужно *is singing*."
       },
       {
        "t": "is singging",
        "why": "Удваивают одну согласную после одной гласной (sit → sitting). В sing на конце две согласные: *singing*."
       }
      ]
     }
    },
    {
     "q": "My friends and I ___ at the café.",
     "opts": [
      {
       "t": "are sitting",
       "ok": true,
       "why": "My friends and I = we → *are*; sit: гласная + согласная → *sitting*."
      },
      {
       "t": "are siting",
       "why": "sit — короткое слово, гласная + согласная на конце: t удваивается → *sitting*."
      },
      {
       "t": "am sitting",
       "why": "My friends and I — это we, нужно *are*: are sitting."
      },
      {
       "t": "is sitting",
       "why": "My friends and I — это we (много), нужно *are*: are sitting."
      }
     ],
     "retry": {
      "q": "The children ___ in the pool.",
      "opts": [
       {
        "t": "are swimming",
        "ok": true,
        "why": "The children = they → *are*; swim → *swimming* (m удваивается)."
       },
       {
        "t": "are swiming",
        "why": "swim — короткое слово, гласная + согласная на конце: m удваивается → *swimming*."
       },
       {
        "t": "is swimming",
        "why": "The children — много (they), нужно *are*: are swimming."
       },
       {
        "t": "swimming",
        "why": "Без are нельзя: нужно *are swimming*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как пишется -ing?",
   "say": "Разложи глаголы по правилу.",
   "hint": "Немое -e — выпадает. Короткий глагол или ударный последний слог с «гласная + согласная» — удваиваем. Остальные — просто +ing.",
   "items": [
    {
     "cols": [
      "просто +ing",
      "-e выпадает",
      "согласная удваивается"
     ],
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "play → *playing*: на конце y, просто +ing."
      },
      {
       "t": "discover",
       "c": 0,
       "why": "dis-CO-ver: ударение не на последнем слоге — *discovering*."
      },
      {
       "t": "read",
       "c": 0,
       "why": "read: две гласные перед d — просто *reading*."
      },
      {
       "t": "make",
       "c": 1,
       "why": "make → *making*: немое e выпадает."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "dance → *dancing*: немое e выпадает."
      },
      {
       "t": "write",
       "c": 1,
       "why": "write → *writing*: немое e выпадает."
      },
      {
       "t": "chat",
       "c": 2,
       "why": "chat: гласная + согласная → *chatting*."
      },
      {
       "t": "swim",
       "c": 2,
       "why": "swim: гласная + согласная → *swimming*."
      },
      {
       "t": "shop",
       "c": 2,
       "why": "shop: гласная + согласная → *shopping*."
      }
     ],
     "why": "Немое e выпадает (make → making); короткие глаголы с «гласная + согласная» удваивают согласную (chat → chatting); остальные — просто +ing.",
     "retry": {
      "cols": [
       "просто +ing",
       "-e выпадает",
       "согласная удваивается"
      ],
      "cards": [
       {
        "t": "listen",
        "c": 0,
        "why": "LIS-ten: ударение не на последнем слоге — *listening*."
       },
       {
        "t": "watch",
        "c": 0,
        "why": "watch: на конце две согласные — просто *watching*."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "VI-sit: ударение не на последнем слоге — *visiting*."
       },
       {
        "t": "bake",
        "c": 1,
        "why": "bake → *baking*: немое e выпадает."
       },
       {
        "t": "ride",
        "c": 1,
        "why": "ride → *riding*: немое e выпадает."
       },
       {
        "t": "smile",
        "c": 1,
        "why": "smile → *smiling*: немое e выпадает."
       },
       {
        "t": "run",
        "c": 2,
        "why": "run: гласная + согласная → *running*."
       },
       {
        "t": "get",
        "c": 2,
        "why": "get: гласная + согласная → *getting*."
       },
       {
        "t": "stop",
        "c": 2,
        "why": "stop: гласная + согласная → *stopping*."
       }
      ],
      "why": "Немое e выпадает (bake → baking); короткие глаголы с «гласная + согласная» удваивают согласную (run → running); остальные — просто +ing."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous (обе части).",
   "hint": "I → am, he/she/it → is, you/we/they → are. Потом глагол с -ing: проверь немое -e и удвоение.",
   "items": [
    {
     "q": "Tom ___ (sit) next to his best friend in class.",
     "answers": [
      "is sitting"
     ],
     "why": "Tom = he → *is*; sit → *sitting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "is siting"
       ],
       "why": "sit: гласная + согласная на конце → t удваивается: *sitting*."
      },
      {
       "a": [
        "sitting"
       ],
       "why": "Не хватает is: *is sitting*."
      },
      {
       "a": [
        "are sitting"
       ],
       "why": "Tom — один (he): *is sitting*."
      },
      {
       "a": [
        "sits"
       ],
       "why": "Это Present Simple. Нужно is + V-ing: *is sitting*."
      }
     ],
     "other": "Нужно am / is / are + глагол с -ing.",
     "retry": {
      "q": "Lucy ___ (get) ready for the party.",
      "answers": [
       "is getting"
      ],
      "why": "Lucy = she → *is*; get → *getting* (t удваивается).",
      "wrong": [
       {
        "a": [
         "is geting"
        ],
        "why": "get: гласная + согласная → t удваивается: *getting*."
       },
       {
        "a": [
         "getting"
        ],
        "why": "Не хватает is: *is getting*."
       },
       {
        "a": [
         "are getting"
        ],
        "why": "Lucy — одна (she): *is getting*."
       }
      ],
      "other": "Нужно am / is / are + глагол с -ing."
     }
    },
    {
     "q": "I ___ (chat) with my cousin online.",
     "answers": [
      "am chatting"
     ],
     "why": "I → *am*; chat → *chatting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "am chating"
       ],
       "why": "chat: гласная + согласная → t удваивается: *chatting*."
      },
      {
       "a": [
        "is chatting",
        "are chatting"
       ],
       "why": "С I всегда *am*: am chatting."
      },
      {
       "a": [
        "chatting"
       ],
       "why": "Не хватает am: *am chatting*."
      }
     ],
     "other": "Нужно am / is / are + глагол с -ing.",
     "retry": {
      "q": "I ___ (plan) a surprise for my sister.",
      "answers": [
       "am planning"
      ],
      "why": "I → *am*; plan → *planning* (n удваивается).",
      "wrong": [
       {
        "a": [
         "am planing"
        ],
        "why": "plan: гласная + согласная → n удваивается: *planning*."
       },
       {
        "a": [
         "is planning",
         "are planning"
        ],
        "why": "С I всегда *am*: am planning."
       },
       {
        "a": [
         "planning"
        ],
        "why": "Не хватает am: *am planning*."
       }
      ],
      "other": "Нужно am / is / are + глагол с -ing."
     }
    },
    {
     "q": "My grandparents ___ (make) pancakes for us.",
     "answers": [
      "are making"
     ],
     "why": "They → *are*; make → *making* (немое e выпадает).",
     "wrong": [
      {
       "a": [
        "are makeing"
       ],
       "why": "Немое -e выпадает: *making*."
      },
      {
       "a": [
        "is making"
       ],
       "why": "Бабушка и дедушка — они (they): *are making*."
      },
      {
       "a": [
        "making"
       ],
       "why": "Не хватает are: *are making*."
      }
     ],
     "other": "Нужно am / is / are + глагол с -ing.",
     "retry": {
      "q": "The girls ___ (dance) at the school party.",
      "answers": [
       "are dancing"
      ],
      "why": "They → *are*; dance → *dancing* (немое e выпадает).",
      "wrong": [
       {
        "a": [
         "are danceing"
        ],
        "why": "Немое -e выпадает: *dancing*."
       },
       {
        "a": [
         "is dancing"
        ],
        "why": "The girls — много (they): *are dancing*."
       },
       {
        "a": [
         "dancing"
        ],
        "why": "Не хватает are: *are dancing*."
       }
      ],
      "other": "Нужно am / is / are + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди удвоенные согласные",
   "hint": "Согласная удваивается в коротком глаголе с «гласная + согласная» на конце: sit → sitting. После двух гласных (read, cook) — не удваивается.",
   "items": [
    {
     "task": "Нажми на все формы с -ing, где согласная удвоена.",
     "text": "It's Saturday afternoon. Jack is swimming in the pool and Emma is reading a magazine. The twins are chatting online. Dad is cooking dinner and Mum is sitting in the garden.",
     "ok": [
      5,
      18,
      27
     ],
     "notes": {
      "12": "read: перед d две гласные (ea) — не удваиваем: reading.",
      "22": "cook: перед k две гласные (oo) — не удваиваем: cooking."
     },
     "why": "Удвоение: swim → *swimming*, chat → *chatting*, sit → *sitting*. В reading и cooking перед последней согласной две гласные — не удваиваем.",
     "retry": {
      "task": "Нажми на все формы с -ing, где согласная удвоена.",
      "text": "It's Sunday morning. Grandpa is jogging in the park and Grandma is feeding the ducks. Kevin is shopping for new trainers. My cousins are running a race and I am waiting for them at the finish.",
      "ok": [
       5,
       17,
       24
      ],
      "notes": {
       "12": "feed: перед d две гласные (ee) — не удваиваем: feeding.",
       "30": "wait: перед t две гласные (ai) — не удваиваем: waiting."
      },
      "why": "Удвоение: jog → *jogging*, shop → *shopping*, run → *running*. В feeding и waiting перед последней согласной две гласные — не удваиваем."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто что делает?",
   "say": "Соедини начало и конец предложения.",
   "hint": "I → am, he/she/it → is, they → are. Подумай и о смысле: his — его, its — у животного/предмета.",
   "items": [
    {
     "pairs": [
      {
       "l": "I",
       "r": "am writing an email to my penfriend.",
       "why": "С I — *am*."
      },
      {
       "l": "My dad",
       "r": "is washing his car.",
       "why": "My dad = he → *is*; his — «его»."
      },
      {
       "l": "The girls",
       "r": "are dancing at the party.",
       "why": "The girls = they → *are*."
      },
      {
       "l": "The dog",
       "r": "is chasing its tail.",
       "why": "The dog = it → *is*; its tail — «свой хвост» у животного."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I",
        "r": "am doing my homework.",
        "why": "С I — *am*."
       },
       {
        "l": "My mum",
        "r": "is baking a cake.",
        "why": "My mum = she → *is*."
       },
       {
        "l": "My brothers",
        "r": "are playing football.",
        "why": "My brothers = they → *are*."
       },
       {
        "l": "The cat",
        "r": "is drinking its milk.",
        "why": "The cat = it → *is*; its milk — у животного."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что ты делаешь?",
   "hint": "am/is/are + V-ing. Проверь, кто делает, и как пишется -ing.",
   "items": [
    {
     "names": [
      "Kate",
      "Lucy"
     ],
     "scene": "Кейт звонит подруге в субботу днём.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Lucy! What are you doing?"
      },
      {
       "who": 1,
       "t": "Hi! I ___ a cake for Mum's birthday.",
       "opts": [
        {
         "t": "am making",
         "ok": true,
         "why": "I → *am*; make → *making* (e выпадает)."
        },
        {
         "t": "am makeing",
         "why": "Немое -e выпадает: *making*."
        },
        {
         "t": "is making",
         "why": "С I — *am*: am making."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Is your brother helping you?"
      },
      {
       "who": 1,
       "t": "No, he ___ computer games in his room, as usual!",
       "opts": [
        {
         "t": "is playing",
         "ok": true,
         "why": "he → *is*; play → *playing* (просто +ing)."
        },
        {
         "t": "are playing",
         "why": "he — один, нужно *is*: is playing."
        },
        {
         "t": "playing",
         "why": "Без is нельзя: *is playing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Typical! My sisters ___ in the garden right now.",
       "opts": [
        {
         "t": "are sitting",
         "ok": true,
         "why": "My sisters = they → *are*; sit → *sitting*."
        },
        {
         "t": "are siting",
         "why": "sit: t удваивается → *sitting*."
        },
        {
         "t": "is sitting",
         "why": "My sisters — много (they): *are sitting*."
        }
       ]
      }
     ],
     "why": "am/is/are + V-ing: I am making, he is playing, they are sitting.",
     "retry": {
      "names": [
       "Ben",
       "Max"
      ],
      "scene": "Бен пишет другу в мессенджере вечером.",
      "lines": [
       {
        "who": 0,
        "t": "Hey, Max! What are you up to?"
       },
       {
        "who": 1,
        "t": "I ___ to some new music. And you?",
        "opts": [
         {
          "t": "am listening",
          "ok": true,
          "why": "I → *am*; LIS-ten — ударение не на последнем слоге, n не удваиваем: *listening*."
         },
         {
          "t": "am listenning",
          "why": "LIS-ten: ударение не на последнем слоге — n не удваиваем: *listening*."
         },
         {
          "t": "is listening",
          "why": "С I — *am*: am listening."
         }
        ]
       },
       {
        "who": 0,
        "t": "My dad and I ___ a bookshelf. It's hard!",
        "opts": [
         {
          "t": "are making",
          "ok": true,
          "why": "My dad and I = we → *are*; make → *making*."
         },
         {
          "t": "am making",
          "why": "My dad and I — это we: *are making*."
         },
         {
          "t": "are makeing",
          "why": "Немое -e выпадает: *making*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! Good luck. My cat ___ on my homework again!",
        "opts": [
         {
          "t": "is sitting",
          "ok": true,
          "why": "My cat = it → *is*; sit → *sitting*."
         },
         {
          "t": "is siting",
          "why": "sit: t удваивается → *sitting*."
         },
         {
          "t": "are sitting",
          "why": "Кот — один (it): *is sitting*."
         }
        ]
       }
      ],
      "why": "am/is/are + V-ing: I am listening, we are making, it is sitting."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь: подходит ли am/is/are к тому, кто делает, и как написано -ing.",
   "items": [
    {
     "s": "Look! Mark is runing to the bus stop.",
     "bad": 3,
     "fix": [
      "running"
     ],
     "why": "run: гласная + согласная → n удваивается.",
     "wrong": [
      {
       "a": [
        "runing",
        "runs"
       ],
       "why": "Нужна форма с -ing и удвоенной n: *running*."
      }
     ],
     "pick": {
      "2": "*is* — верно: Mark = he."
     },
     "retry": {
      "s": "We are swiming in the sea.",
      "bad": 2,
      "fix": [
       "swimming"
      ],
      "why": "swim: гласная + согласная → m удваивается.",
      "wrong": [
       {
        "a": [
         "swim",
         "swims"
        ],
        "why": "Нужна форма с -ing и удвоенной m: *swimming*."
       }
      ],
      "pick": {
       "1": "*are* — верно: we → are."
      }
     }
    },
    {
     "s": "My friends is hanging out at the shopping centre.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "My friends = they → *are*.",
     "wrong": [
      {
       "a": [
        "am",
        "be"
       ],
       "why": "My friends — много (they): *are*."
      }
     ],
     "pick": {
      "3": "*hanging* — верно: hang + ing."
     },
     "retry": {
      "s": "I is texting my best friend.",
      "bad": 1,
      "fix": [
       "am"
      ],
      "why": "С I всегда *am*.",
      "wrong": [
       {
        "a": [
         "are",
         "be"
        ],
        "why": "С I всегда *am*."
       }
      ],
      "pick": {
       "2": "*texting* — верно: text + ing."
      }
     }
    },
    {
     "s": "Scientists are discoverring new kinds of animals.",
     "bad": 2,
     "fix": [
      "discovering"
     ],
     "why": "dis-CO-ver: ударение не на последнем слоге — r не удваиваем.",
     "wrong": [
      {
       "a": [
        "discoverring",
        "discovers"
       ],
       "why": "Нужна форма -ing без удвоения: *discovering*."
      }
     ],
     "pick": {
      "1": "*are* — верно: scientists = they."
     },
     "retry": {
      "s": "We are visitting our grandparents this weekend.",
      "bad": 2,
      "fix": [
       "visiting"
      ],
      "why": "VI-sit: ударение не на последнем слоге — t не удваиваем.",
      "wrong": [
       {
        "a": [
         "visitting",
         "visits"
        ],
        "why": "Нужна форма -ing без удвоения: *visiting*."
       }
      ],
      "pick": {
       "1": "*are* — верно: we → are."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + am/is/are + V-ing + остальное.",
   "items": [
    {
     "ru": "Мои друзья гуляют в торговом центре.",
     "words": [
      "my",
      "friends",
      "are",
      "hanging",
      "out",
      "at",
      "the",
      "shopping",
      "centre"
     ],
     "answer": "My friends are hanging out at the shopping centre.",
     "why": "My friends = they → *are hanging out*.",
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "My friends — много (they): нужно *are*, а не is."
     },
     "other": "Порядок: My friends + are + hanging out + где.",
     "retry": {
      "ru": "Моя сестра переписывается с друзьями в сети.",
      "words": [
       "my",
       "sister",
       "is",
       "chatting",
       "with",
       "her",
       "friends",
       "online"
      ],
      "answer": "My sister is chatting with her friends online.",
      "why": "My sister = she → *is chatting*.",
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "My sister — одна (she): нужно *is*, а не are."
      },
      "other": "Порядок: My sister + is + chatting + с кем + online."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь обе части: am/is/are и -ing (немое e, удвоение).",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "rows": [
      {
       "s": "Dad is making breakfast.",
       "ok": true,
       "why": "is + making — e выпало верно.",
       "brief": "is making — верно."
      },
      {
       "s": "The cat is siting on the sofa.",
       "ok": false,
       "why": "sit → *sitting*: t удваивается.",
       "brief": "Правильно: sitting."
      },
      {
       "s": "We are discovering new places.",
       "ok": true,
       "why": "dis-CO-ver: не удваиваем, *discovering* — верно.",
       "brief": "discovering — верно."
      },
      {
       "s": "She is danceing with her friend.",
       "ok": false,
       "why": "Немое e выпадает: *dancing*.",
       "brief": "Правильно: dancing."
      },
      {
       "s": "They watching a film.",
       "ok": false,
       "why": "Не хватает are: *They are watching a film.*",
       "brief": "Нужно are watching."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Обе части — am/is/are + V-ing; -e выпадает, в коротких словах согласная удваивается.",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "rows": [
       {
        "s": "Mum is baking bread.",
        "ok": true,
        "why": "is + baking — e выпало верно.",
        "brief": "is baking — верно."
       },
       {
        "s": "The boys are runing in the park.",
        "ok": false,
        "why": "run → *running*: n удваивается.",
        "brief": "Правильно: running."
       },
       {
        "s": "I am listening to music.",
        "ok": true,
        "why": "LIS-ten: не удваиваем, *listening* — верно.",
        "brief": "listening — верно."
       },
       {
        "s": "He is writeing an essay.",
        "ok": false,
        "why": "Немое e выпадает: *writing*.",
        "brief": "Правильно: writing."
       },
       {
        "s": "My sister reading a novel.",
        "ok": false,
        "why": "Не хватает is: *My sister is reading a novel.*",
        "brief": "Нужно is reading."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Обе части — am/is/are + V-ing; -e выпадает, в коротких словах согласная удваивается."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Удваиваем согласную, если ударный последний слог кончается на «гласная + согласная».",
   "items": [
    {
     "q": "В четырёх формах согласная удвоена, в одной — нет. Найди её.",
     "cards": [
      {
       "t": "running",
       "why": "Подходит: run → running, n удвоена."
      },
      {
       "t": "chatting",
       "why": "Подходит: chat → chatting, t удвоена."
      },
      {
       "t": "getting",
       "why": "Подходит: get → getting, t удвоена."
      },
      {
       "t": "listening",
       "why": "Лишнее: LIS-ten — ударение не на последнем слоге, n не удваиваем.",
       "ok": true
      },
      {
       "t": "stopping",
       "why": "Подходит: stop → stopping, p удвоена."
      }
     ],
     "why": "Короткие глаголы с «гласная + согласная» удваивают согласную; listen — ударение на первом слоге, поэтому listening.",
     "retry": {
      "q": "В четырёх формах согласная удвоена, в одной — нет. Найди её.",
      "cards": [
       {
        "t": "winning",
        "why": "Подходит: win → winning, n удвоена."
       },
       {
        "t": "putting",
        "why": "Подходит: put → putting, t удвоена."
       },
       {
        "t": "planning",
        "why": "Подходит: plan → planning, n удвоена."
       },
       {
        "t": "visiting",
        "why": "Лишнее: VI-sit — ударение не на последнем слоге, t не удваиваем.",
        "ok": true
       },
       {
        "t": "shopping",
        "why": "Подходит: shop → shopping, p удвоена."
       }
      ],
      "why": "Короткие глаголы с «гласная + согласная» удваивают согласную; visit — ударение на первом слоге, поэтому visiting."
     }
    }
   ]
  }
 ]
};
