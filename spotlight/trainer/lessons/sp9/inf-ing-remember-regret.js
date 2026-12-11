/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-inf-ing-remember-regret",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "remember to / remember -ing, regret, sorry, afraid",
 "memo": {
  "rule": "У этих слов смысл зависит от формы. С {b:to} смотрим *вперёд*: действие ещё надо сделать (не забудь запереть). С {o:-ing} смотрим *назад*: действие уже было (помню, как запирал).",
  "table": {
   "head": [
    "",
    "+ {b:to} V\nещё надо сделать",
    "+ V{o:-ing}\nуже было"
   ],
   "rows": [
    [
     "remember",
     "Remember {b:to lock} the door!\nНе забудь запереть дверь!",
     "I remember {o:locking} it.\nПомню, что запирал её."
    ],
    [
     "forget",
     "Don't forget {b:to feed} the cat.\nНе забудь покормить кошку.",
     "I'll never forget {o:meeting} you.\nНикогда не забуду нашу встречу."
    ],
    [
     "regret",
     "We regret {b:to inform} you…\nС сожалением сообщаем вам…",
     "I regret {o:selling} my bike.\nЖалею, что продал велосипед."
    ]
   ]
  },
  "tables": [
   {
    "title": "be sorry, be afraid",
    "head": [
     "",
     "+ {b:to} V",
     "+ предлог + V{o:-ing}"
    ],
    "rows": [
     [
      "sorry",
      "I'm sorry {b:to hear} that.\nМне жаль это слышать.",
      "Sorry {p:for} {o:being} late.\nИзвини, что опоздал."
     ],
     [
      "afraid",
      "I'm afraid {b:to dive}.\nБоюсь нырять (и не ныряю).",
      "I'm afraid {p:of} {o:falling}.\nБоюсь упасть (вдруг случится)."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Don't forget locking the door.",
    "good": "Don't forget to lock the door.",
    "why": "Не забудь *сделать* — *to* + V."
   },
   {
    "bad": "I remember to visit this house as a child.",
    "good": "I remember visiting this house as a child.",
    "why": "Помню то, что *было*, — V-ing."
   },
   {
    "bad": "Sorry for be late.",
    "good": "Sorry for being late.",
    "why": "После *for, of* — V-ing."
   }
  ],
  "remember": "{b:to} — смотрим *вперёд* (ещё надо сделать). {o:-ing} — смотрим *назад* (уже было).",
  "note": "*regret to* — в официальных сообщениях с *say, tell, inform, announce*: We regret to announce… *sorry to* — жаль сейчас (sorry to hear, sorry to bother you); *sorry for + -ing* — извиняюсь за то, что сделал. *afraid to* — боюсь и поэтому не делаю; *afraid of + -ing* — боюсь, что это случится.",
  "examples": [
   {
    "en": "Please remember to close the windows before you leave.",
    "ru": "Пожалуйста, не забудь закрыть окна, когда будешь уходить."
   },
   {
    "en": "I remember living in a tiny flat when I was five.",
    "ru": "Я помню, как жил в крошечной квартире, когда мне было пять."
   },
   {
    "en": "We regret to inform you that the pool is closed.",
    "ru": "С сожалением сообщаем, что бассейн закрыт."
   },
   {
    "en": "Dad regrets selling our old country house.",
    "ru": "Папа жалеет, что продал наш старый загородный дом."
   },
   {
    "en": "My little brother is afraid of falling off his new bike.",
    "ru": "Младший брат боится упасть с нового велосипеда."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Ещё надо сделать — *to V*. Уже было, вспоминаем или жалеем — *V-ing*. *regret to* — «с сожалением сообщаем».",
   "items": [
    {
     "q": "Please remember ___ the windows before you leave the house.",
     "opts": [
      {
       "t": "to close",
       "ok": true,
       "why": "Ещё надо сделать — «не забудь закрыть»: remember *to close*."
      },
      {
       "t": "closing",
       "why": "*remember closing* — «помню, как закрывал» (уже было). А тут просят сделать потом: *to close*."
      },
      {
       "t": "close",
       "why": "После *remember* нужна частица *to*: *to close*."
      }
     ],
     "retry": {
      "q": "Don't forget ___ the plants while we're on holiday.",
      "opts": [
       {
        "t": "to water",
        "ok": true,
        "why": "Ещё надо сделать — «не забудь полить»: forget *to water*."
       },
       {
        "t": "watering",
        "why": "*forget watering* — «забыть, как поливал» (уже было). А тут надо сделать потом: *to water*."
       },
       {
        "t": "water",
        "why": "После *forget* нужна частица *to*: *to water*."
       }
      ]
     }
    },
    {
     "q": "I clearly remember ___ the front door, but now it's open!",
     "opts": [
      {
       "t": "locking",
       "ok": true,
       "why": "Уже было — «помню, что запирал»: remember *locking*."
      },
      {
       "t": "to lock",
       "why": "*remember to lock* — «не забыть запереть» (ещё надо сделать). А тут человек вспоминает то, что уже сделал: *locking*."
      },
      {
       "t": "lock",
       "why": "После *remember* без частицы нельзя. Уже было — *locking*."
      }
     ],
     "retry": {
      "q": "Grandma will never forget ___ her first house in the village.",
      "opts": [
       {
        "t": "buying",
        "ok": true,
        "why": "Уже было — «никогда не забудет, как покупала»: forget *buying*."
       },
       {
        "t": "to buy",
        "why": "*forget to buy* — «забыть купить» (не сделать). А бабушка вспоминает то, что было: *buying*."
       },
       {
        "t": "buy",
        "why": "После *forget* без частицы нельзя. Уже было — *buying*."
       }
      ]
     }
    },
    {
     "q": "We regret ___ you that the swimming pool is closed for repairs.",
     "opts": [
      {
       "t": "to inform",
       "ok": true,
       "why": "Официальное сообщение «с сожалением сообщаем» — *regret to inform*."
      },
      {
       "t": "informing",
       "why": "*regret informing* — «жалеем, что сообщили» (уже было). А тут сообщают сейчас: *to inform*."
      },
      {
       "t": "inform",
       "why": "После *regret* нужна частица *to*: *to inform*."
      }
     ],
     "retry": {
      "q": "I really regret ___ so much money on that sofa.",
      "opts": [
       {
        "t": "spending",
        "ok": true,
        "why": "Уже было — «жалею, что потратил»: regret *spending*."
       },
       {
        "t": "to spend",
        "why": "*regret to* — «с сожалением сообщаем». А тут жалеют о том, что уже сделали: *spending*."
       },
       {
        "t": "spend",
        "why": "После *regret* без частицы нельзя. Уже было — *spending*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "*sorry to* — жаль сейчас; *sorry for + -ing* — извиняюсь за то, что было. *afraid of + -ing* — боюсь, что случится; *too afraid to* — боюсь и не делаю. После предлогов *for, of* — всегда V-ing.",
   "items": [
    {
     "q": "I'm sorry ___ (hear) that your grandad is ill.",
     "answers": [
      "to hear"
     ],
     "why": "Жаль прямо сейчас, услышав новость: *sorry to hear*.",
     "wrong": [
      {
       "a": [
        "hearing"
       ],
       "why": "После *sorry* без предлога -ing не ставим: *sorry to hear*."
      },
      {
       "a": [
        "for hearing"
       ],
       "why": "*sorry for + -ing* — извиняемся за то, что сделали. А тут сочувствуют: *sorry to hear*."
      }
     ],
     "other": "Нужна форма to + V.",
     "retry": {
      "q": "We were sorry ___ (learn) that our neighbours were moving away.",
      "answers": [
       "to learn"
      ],
      "why": "Жаль было узнать новость: *sorry to learn*.",
      "wrong": [
       {
        "a": [
         "learning"
        ],
        "why": "После *sorry* без предлога -ing не ставим: *sorry to learn*."
       },
       {
        "a": [
         "for learning"
        ],
        "why": "*sorry for + -ing* — извиняемся за то, что сделали. А тут грустная новость: *sorry to learn*."
       }
      ],
      "other": "Нужна форма to + V."
     }
    },
    {
     "q": "I'm really sorry for ___ (break) your favourite mug.",
     "answers": [
      "breaking"
     ],
     "why": "Извиняемся за то, что уже сделали: *sorry for breaking*. После *for* — V-ing.",
     "wrong": [
      {
       "a": [
        "to break"
       ],
       "why": "После предлога *for* — только V-ing: *breaking*."
      },
      {
       "a": [
        "break"
       ],
       "why": "После предлога *for* — V-ing: *breaking*."
      },
      {
       "a": [
        "broke"
       ],
       "why": "После предлога *for* — V-ing: *breaking*."
      }
     ],
     "other": "После for — V-ing.",
     "retry": {
      "q": "She said she was sorry for ___ (shout) at me.",
      "answers": [
       "shouting"
      ],
      "why": "Извиняется за то, что уже сделала: *sorry for shouting*. После *for* — V-ing.",
      "wrong": [
       {
        "a": [
         "to shout"
        ],
        "why": "После предлога *for* — только V-ing: *shouting*."
       },
       {
        "a": [
         "shout"
        ],
        "why": "После предлога *for* — V-ing: *shouting*."
       },
       {
        "a": [
         "shouted"
        ],
        "why": "После предлога *for* — V-ing: *shouting*."
       }
      ],
      "other": "После for — V-ing."
     }
    },
    {
     "q": "My little brother is afraid of ___ (fall) off his new bike.",
     "answers": [
      "falling"
     ],
     "why": "Боится, что это случится: *afraid of falling*. После *of* — V-ing.",
     "wrong": [
      {
       "a": [
        "to fall"
       ],
       "why": "После предлога *of* — только V-ing: *falling*."
      },
      {
       "a": [
        "fall"
       ],
       "why": "После предлога *of* — V-ing: *falling*."
      }
     ],
     "other": "После of — V-ing.",
     "retry": {
      "q": "Grandma is afraid of ___ (slip) on the icy steps.",
      "answers": [
       "slipping"
      ],
      "why": "Боится, что это случится: *afraid of slipping*. После *of* — V-ing (slip — sli*pp*ing).",
      "wrong": [
       {
        "a": [
         "to slip"
        ],
        "why": "После предлога *of* — только V-ing: *slipping*."
       },
       {
        "a": [
         "sliping"
        ],
        "why": "Короткий глагол на согласную после ударной гласной — согласная удваивается: *slipping*."
       },
       {
        "a": [
         "slip"
        ],
        "why": "После предлога *of* — V-ing: *slipping*."
       }
      ],
      "other": "После of — V-ing."
     }
    },
    {
     "q": "The water looked so deep that I was too afraid ___ (jump) in.",
     "answers": [
      "to jump"
     ],
     "why": "Боялся и поэтому не прыгнул: *too afraid to jump*.",
     "wrong": [
      {
       "a": [
        "jumping"
       ],
       "why": "После *afraid* без предлога -ing не ставим: *to jump*."
      },
      {
       "a": [
        "of jumping"
       ],
       "why": "*afraid of + -ing* — боюсь, что что-то случится само. А тут человек не решился прыгнуть: *too afraid to jump*."
      }
     ],
     "other": "Нужна форма to + V.",
     "retry": {
      "q": "She was too afraid ___ (ask) the teacher for help.",
      "answers": [
       "to ask"
      ],
      "why": "Боялась и поэтому не спросила: *too afraid to ask*.",
      "wrong": [
       {
        "a": [
         "asking"
        ],
        "why": "После *afraid* без предлога -ing не ставим: *to ask*."
       },
       {
        "a": [
         "of asking"
        ],
        "why": "*afraid of + -ing* — боюсь, что что-то случится само. А тут она не решилась спросить: *too afraid to ask*."
       }
      ],
      "other": "Нужна форма to + V."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вперёд или назад?",
   "say": "Какая форма нужна в каждом предложении? Разложи по столбикам.",
   "hint": "Ещё надо сделать (смотрим вперёд) — *to V*. Уже было (смотрим назад) — *V-ing*. *We regret to announce* — официально «с сожалением сообщаем».",
   "items": [
    {
     "cols": [
      "ещё надо сделать (to + V)",
      "уже было (V-ing)"
     ],
     "cards": [
      {
       "t": "Did you remember … (buy) bread? We haven't got any.",
       "c": 0,
       "why": "Не забыл ли купить — действие после того, как вспомнил: *to buy*."
      },
      {
       "t": "I remember … (live) in a tiny flat when I was five.",
       "c": 1,
       "why": "Вспоминаю то, что было: *living*."
      },
      {
       "t": "Don't forget … (switch) off the oven!",
       "c": 0,
       "why": "Ещё надо сделать: *to switch off*."
      },
      {
       "t": "I'll never forget … (see) the sea for the first time.",
       "c": 1,
       "why": "Не забуду то, что было: *seeing*."
      },
      {
       "t": "We regret … (announce) that the 8:15 train is cancelled.",
       "c": 0,
       "why": "Официально «с сожалением сообщаем»: *to announce*."
      },
      {
       "t": "Dad regrets … (sell) our old country house.",
       "c": 1,
       "why": "Жалеет о том, что сделал: *selling*."
      }
     ],
     "why": "remember / forget / regret + to V — действие впереди (или официальное сообщение). + V-ing — действие уже было.",
     "retry": {
      "cols": [
       "ещё надо сделать (to + V)",
       "уже было (V-ing)"
      ],
      "cards": [
       {
        "t": "Remember … (take) your keys!",
        "c": 0,
        "why": "Ещё надо сделать: *to take*."
       },
       {
        "t": "I remember … (visit) this castle as a child.",
        "c": 1,
        "why": "Вспоминаю то, что было: *visiting*."
       },
       {
        "t": "Mum forgot … (turn) off the iron!",
        "c": 0,
        "why": "Забыла сделать — не выключила: *to turn off*."
       },
       {
        "t": "I'll never forget … (move) into our first house.",
        "c": 1,
        "why": "Не забуду то, что было: *moving*."
       },
       {
        "t": "We regret … (tell) you that the concert is off.",
        "c": 0,
        "why": "Официально «с сожалением сообщаем»: *to tell*."
       },
       {
        "t": "She regrets … (paint) her room black.",
        "c": 1,
        "why": "Жалеет о том, что сделала: *painting*."
       }
      ],
      "why": "remember / forget / regret + to V — действие впереди (или официальное сообщение). + V-ing — действие уже было."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Присмотри за квартирой",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Ещё надо сделать — *remember / forget to V*. Уже было — *remember V-ing*. Извиниться за то, что было, — *sorry for + V-ing*.",
   "items": [
    {
     "names": [
      "Alice",
      "Harry"
     ],
     "scene": "Гарри уезжает в отпуск. Соседка Элис обещала присмотреть за его квартирой.",
     "lines": [
      {
       "who": 1,
       "t": "Thanks for helping! Please remember ___ the cat twice a day.",
       "opts": [
        {
         "t": "to feed",
         "ok": true,
         "why": "Ещё надо сделать — *remember to feed*."
        },
        {
         "t": "feeding",
         "why": "*remember feeding* — «помню, как кормила» (уже было). А тут просьба на будущее: *to feed*."
        },
        {
         "t": "feed",
         "why": "После *remember* нужна частица *to*: *to feed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure. Is the back door locked?"
      },
      {
       "who": 1,
       "t": "Yes, I remember ___ it this morning.",
       "opts": [
        {
         "t": "locking",
         "ok": true,
         "why": "Уже было — «помню, что запирал»: *remember locking*."
        },
        {
         "t": "to lock",
         "why": "*remember to lock* — «не забыть запереть». А Гарри вспоминает то, что уже сделал: *locking*."
        },
        {
         "t": "lock",
         "why": "После *remember* без частицы нельзя. Уже было — *locking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. And I'm so sorry ___ your vase last time!",
       "opts": [
        {
         "t": "for breaking",
         "ok": true,
         "why": "Извиняется за то, что уже было: *sorry for breaking*."
        },
        {
         "t": "to break",
         "why": "*sorry to* — жаль сейчас. А извиняются за прошлое: *sorry for breaking*."
        },
        {
         "t": "for break",
         "why": "После предлога *for* — V-ing: *for breaking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry about it. Just don't forget ___ the post.",
       "opts": [
        {
         "t": "to check",
         "ok": true,
         "why": "Ещё надо сделать — *forget to check*."
        },
        {
         "t": "checking",
         "why": "*forget checking* — «забыть, как проверяла» (уже было). А тут просьба на будущее: *to check*."
        },
        {
         "t": "check",
         "why": "После *forget* нужна частица *to*: *to check*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I won't. Have a great trip!"
      }
     ],
     "why": "remember / forget + to V — ещё надо сделать; remember + V-ing — уже было; sorry for + V-ing — извиняюсь за то, что было.",
     "retry": {
      "names": [
       "Lucy",
       "Mark"
      ],
      "scene": "Люси с семьёй уезжает на неделю. Её друг Марк будет поливать цветы.",
      "lines": [
       {
        "who": 0,
        "t": "Here are the keys. Don't forget ___ the tomatoes on the balcony.",
        "opts": [
         {
          "t": "to water",
          "ok": true,
          "why": "Ещё надо сделать — *forget to water*."
         },
         {
          "t": "watering",
          "why": "*forget watering* — «забыть, как поливал» (уже было). А тут просьба на будущее: *to water*."
         },
         {
          "t": "water",
          "why": "После *forget* нужна частица *to*: *to water*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Did you switch off the heating?"
       },
       {
        "who": 0,
        "t": "Yes, I remember ___ it off.",
        "opts": [
         {
          "t": "turning",
          "ok": true,
          "why": "Уже было — «помню, что выключила»: *remember turning*."
         },
         {
          "t": "to turn",
          "why": "*remember to turn* — «не забыть выключить». А Люси вспоминает то, что уже сделала: *turning*."
         },
         {
          "t": "turn",
          "why": "После *remember* без частицы нельзя. Уже было — *turning*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And sorry ___ your book so late. Here it is.",
        "opts": [
         {
          "t": "for returning",
          "ok": true,
          "why": "Извиняется за то, что уже было: *sorry for returning*."
         },
         {
          "t": "to return",
          "why": "*sorry to* — жаль сейчас. А извиняются за прошлое: *sorry for returning*."
         },
         {
          "t": "for return",
          "why": "После предлога *for* — V-ing: *for returning*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No problem! And remember ___ the door properly — the lock is a bit stiff.",
        "opts": [
         {
          "t": "to lock",
          "ok": true,
          "why": "Ещё надо сделать — *remember to lock*."
         },
         {
          "t": "locking",
          "why": "*remember locking* — «помню, как запирал». А тут просьба на будущее: *to lock*."
         },
         {
          "t": "lock",
          "why": "После *remember* нужна частица *to*: *to lock*."
         }
        ]
       }
      ],
      "why": "remember / forget + to V — ещё надо сделать; remember + V-ing — уже было; sorry for + V-ing — извиняюсь за то, что было."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Воспоминания дедушки",
   "hint": "-ing после *remember, forget, regret, sorry for* — действие уже было. *to + V* — действие впереди.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о том, что уже было (форма -ing после remember / forget / regret / sorry for).",
     "text": "Grandad often talks about his childhood. He remembers living in a small cottage by the river. He will never forget catching his first fish there. He regrets selling the cottage, and he's sorry for not visiting it more often. Next summer he wants to show it to me.",
     "ok": [
      8,
      20,
      27,
      35
     ],
     "why": "remembers *living*, never forget *catching*, regrets *selling*, sorry for not *visiting* — всё это уже было. А *to show* — впереди.",
     "notes": {
      "44": "*to show* — то, что дедушка только собирается сделать, а не то, что уже было."
     },
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о том, что ещё надо сделать (to + V после remember / forget).",
      "text": "Before our trip, Mum gave me a list. Remember to pack your toothbrush. Don't forget to switch off the lights. I remember packing everything, but I forgot to take the list with me!",
      "ok": [
       10,
       16,
       28
      ],
      "why": "Remember to *pack*, don't forget to *switch off*, forgot to *take* — действие впереди. *remember packing* — уже было.",
      "notes": {
       "22": "*remember packing* — «помню, что упаковал» — это уже было."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ещё надо сделать — *to V*. Уже было — *V-ing*. После *for, of* — всегда V-ing.",
   "items": [
    {
     "s": "Don't forget locking the front door when you leave.",
     "bad": 2,
     "fix": [
      "to lock"
     ],
     "why": "Ещё надо сделать — *forget to lock*.",
     "wrong": [
      {
       "a": [
        "lock"
       ],
       "why": "Нужна частица *to*: *to lock*."
      }
     ],
     "pick": {
      "1": "*forget* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Remember taking your keys!",
      "bad": 1,
      "fix": [
       "to take"
      ],
      "why": "Ещё надо сделать — *Remember to take*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "Нужна частица *to*: *to take*."
       }
      ],
      "pick": {
       "0": "*Remember* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I remember visit this house when I was little.",
     "bad": 2,
     "fix": [
      "visiting"
     ],
     "why": "Уже было — «помню, как бывал»: remember *visiting*.",
     "wrong": [
      {
       "a": [
        "to visit"
       ],
       "why": "*remember to visit* — «не забыть навестить». А тут вспоминают прошлое: *visiting*."
      }
     ],
     "pick": {
      "1": "*remember* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "She regrets tell her friend the secret.",
      "bad": 2,
      "fix": [
       "telling"
      ],
      "why": "Уже было — «жалеет, что рассказала»: regrets *telling*.",
      "wrong": [
       {
        "a": [
         "to tell"
        ],
        "why": "*regret to tell* — «с сожалением сообщить». А тут жалеют о сделанном: *telling*."
       }
      ],
      "pick": {
       "1": "*regrets* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Sorry for be late — the bus broke down.",
     "bad": 2,
     "fix": [
      "being"
     ],
     "why": "После предлога *for* — V-ing: for *being* late.",
     "wrong": [
      {
       "a": [
        "to be"
       ],
       "why": "После предлога *for* — только V-ing: *being*."
      }
     ],
     "pick": {
      "1": "*for* на месте — извиняемся за то, что было. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "He is afraid of lose his new phone.",
      "bad": 4,
      "fix": [
       "losing"
      ],
      "why": "После предлога *of* — V-ing: of *losing*.",
      "wrong": [
       {
        "a": [
         "to lose"
        ],
        "why": "После предлога *of* — только V-ing: *losing*."
       }
      ],
      "pick": {
       "3": "*of* на месте — боится, что это случится. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "*to V* — ещё впереди или жаль сейчас; *V-ing* — уже было. *afraid to* — боюсь и не делаю; *afraid of -ing* — боюсь, что случится.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'll remember to post the letter.",
       "r": "Я не забуду отправить письмо.",
       "why": "*remember to* — ещё надо сделать."
      },
      {
       "l": "I remember posting the letter.",
       "r": "Я помню, что отправил письмо.",
       "why": "*remember + -ing* — уже было."
      },
      {
       "l": "I'm sorry to hear that.",
       "r": "Мне жаль это слышать.",
       "why": "*sorry to* — жаль сейчас."
      },
      {
       "l": "I'm sorry for shouting.",
       "r": "Прости, что накричал.",
       "why": "*sorry for + -ing* — извиняюсь за то, что было."
      },
      {
       "l": "I'm afraid of getting lost.",
       "r": "Боюсь заблудиться.",
       "why": "*afraid of + -ing* — боюсь, что это случится."
      },
      {
       "l": "I'm afraid to go out at night.",
       "r": "Боюсь выходить ночью.",
       "why": "*afraid to* — боюсь и поэтому не делаю."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Don't forget to call Grandma.",
        "r": "Не забудь позвонить бабушке.",
        "why": "*forget to* — ещё надо сделать."
       },
       {
        "l": "I'll never forget meeting her.",
        "r": "Никогда не забуду нашу встречу.",
        "why": "*forget + -ing* — уже было."
       },
       {
        "l": "We regret to say that the shop is closing.",
        "r": "С сожалением сообщаем, что магазин закрывается.",
        "why": "*regret to say* — официально «с сожалением сообщаем»."
       },
       {
        "l": "We regret saying that.",
        "r": "Жалеем, что это сказали.",
        "why": "*regret + -ing* — жалеем о сделанном."
       },
       {
        "l": "She's sorry for being rude.",
        "r": "Она извиняется за грубость.",
        "why": "*sorry for + -ing* — извиняется за то, что было."
       },
       {
        "l": "She's afraid to dive.",
        "r": "Она боится нырять.",
        "why": "*afraid to* — боится и поэтому не делает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "hint": "Уже было — *remember / never forget + V-ing*; извиняюсь — *sorry for + V-ing*; ещё надо сделать — *Don't forget / Remember + to V*.",
   "items": [
    {
     "src": "I locked the door. I remember it.",
     "task": "Скажи одним предложением. Начни: I remember…",
     "answers": [
      "I remember locking the door."
     ],
     "why": "Уже было — *remember + V-ing*: I remember *locking* the door.",
     "wrong": [
      {
       "a": [
        "I remember to lock the door."
       ],
       "why": "*remember to lock* — «не забыть запереть». А дверь уже заперта: *locking*."
      },
      {
       "a": [
        "I remember lock the door."
       ],
       "why": "После *remember* — V-ing: *locking*."
      }
     ],
     "other": "Начни так: I remember … — дальше глагол с -ing.",
     "retry": {
      "src": "We met the new neighbours. I'll never forget it.",
      "task": "Скажи одним предложением. Начни: I'll never forget…",
      "answers": [
       "I'll never forget meeting the new neighbours.",
       "I will never forget meeting the new neighbours."
      ],
      "why": "Уже было — *never forget + V-ing*: I'll never forget *meeting*…",
      "wrong": [
       {
        "a": [
         "I'll never forget to meet the new neighbours.",
         "I will never forget to meet the new neighbours."
        ],
        "why": "*forget to meet* — «забыть встретиться». А встреча уже была: *meeting*."
       },
       {
        "a": [
         "I'll never forget met the new neighbours.",
         "I will never forget met the new neighbours."
        ],
        "why": "После *forget* — V-ing: *meeting*."
       }
      ],
      "other": "Начни так: I'll never forget … — дальше глагол с -ing."
     }
    },
    {
     "src": "I'm sorry that I broke your mug.",
     "task": "Скажи с sorry for.",
     "answers": [
      "I'm sorry for breaking your mug.",
      "I am sorry for breaking your mug."
     ],
     "why": "Извиняемся за то, что было, — *sorry for + V-ing*: sorry for *breaking*.",
     "wrong": [
      {
       "a": [
        "I'm sorry for break your mug.",
        "I'm sorry for broke your mug."
       ],
       "why": "После предлога *for* — V-ing: *breaking*."
      },
      {
       "a": [
        "I'm sorry for to break your mug."
       ],
       "why": "После предлога *for* — только V-ing: *breaking*."
      }
     ],
     "other": "Начни так: I'm sorry for … — дальше глагол с -ing.",
     "retry": {
      "src": "He's sorry that he forgot your birthday.",
      "task": "Скажи с sorry for.",
      "answers": [
       "He's sorry for forgetting your birthday.",
       "He is sorry for forgetting your birthday."
      ],
      "why": "Извиняется за то, что было, — *sorry for + V-ing*: sorry for *forgetting*.",
      "wrong": [
       {
        "a": [
         "He's sorry for forget your birthday.",
         "He's sorry for forgot your birthday."
        ],
        "why": "После предлога *for* — V-ing: *forgetting*."
       },
       {
        "a": [
         "He's sorry for forgeting your birthday."
        ],
        "why": "В forget согласная удваивается: *forgetting*."
       }
      ],
      "other": "Начни так: He's sorry for … — дальше глагол с -ing."
     }
    },
    {
     "src": "You must water the flowers. Don't forget!",
     "task": "Скажи одним предложением. Начни: Don't forget…",
     "answers": [
      "Don't forget to water the flowers.",
      "Do not forget to water the flowers."
     ],
     "why": "Ещё надо сделать — *forget to V*: Don't forget *to water*.",
     "wrong": [
      {
       "a": [
        "Don't forget watering the flowers."
       ],
       "why": "*forget watering* — «забыть, как поливал». А тут надо сделать: *to water*."
      },
      {
       "a": [
        "Don't forget water the flowers."
       ],
       "why": "Нужна частица *to*: *to water*."
      }
     ],
     "other": "Начни так: Don't forget to … ",
     "retry": {
      "src": "You must buy some milk. Remember!",
      "task": "Скажи одним предложением. Начни: Remember…",
      "answers": [
       "Remember to buy some milk."
      ],
      "why": "Ещё надо сделать — *remember to V*: Remember *to buy*.",
      "wrong": [
       {
        "a": [
         "Remember buying some milk."
        ],
        "why": "*remember buying* — «помнить, как покупал». А тут надо сделать: *to buy*."
       },
       {
        "a": [
         "Remember buy some milk."
        ],
        "why": "Нужна частица *to*: *to buy*."
       }
      ],
      "other": "Начни так: Remember to … "
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Ещё надо сделать — *to V*; уже было — *V-ing*. После *for, of* — V-ing. *regret to* — с *say, tell, inform, announce*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Did you remember to turn off the lights?",
       "ok": true,
       "why": "Всё верно: не забыл ли сделать — *remember to*.",
       "brief": "remember to — надо было сделать."
      },
      {
       "s": "I'll never forget to see the Eiffel Tower for the first time.",
       "ok": false,
       "why": "Это уже было: I'll never forget *seeing* the Eiffel Tower.",
       "brief": "Уже было — forget seeing."
      },
      {
       "s": "We regret to announce that the flight is delayed.",
       "ok": true,
       "why": "Всё верно: официально — *regret to announce*.",
       "brief": "regret to announce — «с сожалением сообщаем»."
      },
      {
       "s": "I'm sorry for to wake you up.",
       "ok": false,
       "why": "После *for* — V-ing: I'm sorry for *waking* you up.",
       "brief": "Нужно sorry for waking."
      },
      {
       "s": "Many people are afraid of flying.",
       "ok": true,
       "why": "Всё верно: *afraid of + V-ing*.",
       "brief": "afraid of flying."
      }
     ],
     "why": "to V — ещё впереди (или «с сожалением сообщаем»); V-ing — уже было; после for / of — V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I remember going to this park with my dad.",
        "ok": true,
        "why": "Всё верно: вспоминаем прошлое — *remember + V-ing*.",
        "brief": "remember going — уже было."
       },
       {
        "s": "Please don't forget bringing your passport.",
        "ok": false,
        "why": "Ещё надо сделать: don't forget *to bring*.",
        "brief": "Нужно forget to bring."
       },
       {
        "s": "He regrets not studying harder at school.",
        "ok": true,
        "why": "Всё верно: жалеет о прошлом — *regret + V-ing* (not studying).",
        "brief": "regret not studying."
       },
       {
        "s": "I'm sorry to hear about your accident.",
        "ok": true,
        "why": "Всё верно: *sorry to hear* — жаль сейчас.",
        "brief": "sorry to hear."
       },
       {
        "s": "She's afraid of walk alone in the dark.",
        "ok": false,
        "why": "После *of* — V-ing: afraid of *walking*.",
        "brief": "Нужно afraid of walking."
       }
      ],
      "why": "to V — ещё впереди (или «с сожалением сообщаем»); V-ing — уже было; после for / of — V-ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*to V* — смотрим вперёд, ещё надо сделать. *V-ing* — смотрим назад, уже было.",
   "items": [
    {
     "q": "Какая фраза говорит о том, что уже было?",
     "cards": [
      {
       "t": "I remember closing the window.",
       "ok": true,
       "why": "*remember + -ing* — «помню, что закрыл»: уже было. Поэтому лишнее."
      },
      {
       "t": "Remember to close the window.",
       "why": "*remember to* — ещё надо сделать."
      },
      {
       "t": "Don't forget to close the window.",
       "why": "*forget to* — ещё надо сделать."
      },
      {
       "t": "I'll remember to close the window.",
       "why": "*remember to* — сделаю потом."
      },
      {
       "t": "Did you remember to close the window?",
       "why": "*remember to* — не забыл ли сделать то, что надо было."
      }
     ],
     "why": "remember + V-ing — уже было; remember / forget + to V — ещё надо сделать.",
     "retry": {
      "q": "Какая фраза говорит о том, что ещё надо сделать?",
      "cards": [
       {
        "t": "Don't forget to buy milk.",
        "ok": true,
        "why": "*forget to* — ещё надо сделать. Поэтому лишнее."
       },
       {
        "t": "I remember buying milk.",
        "why": "*remember + -ing* — уже было."
       },
       {
        "t": "I'll never forget buying my first bike.",
        "why": "*forget + -ing* — уже было."
       },
       {
        "t": "I regret buying this sofa.",
        "why": "*regret + -ing* — жалею о том, что было."
       },
       {
        "t": "I'm sorry for buying the wrong milk.",
        "why": "*sorry for + -ing* — извиняюсь за то, что было."
       }
      ],
      "why": "forget + to V — ещё надо сделать; remember / forget / regret + V-ing и sorry for + V-ing — уже было."
     }
    }
   ]
  }
 ]
};
