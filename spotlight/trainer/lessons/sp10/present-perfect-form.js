/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect",
 "title": "Present Perfect: have/has + V3 — worked, written, been",
 "memo": {
  "rule": "*Present Perfect* = {b:have} / {o:has} + третья форма глагола (V3). У правильных глаголов V3 — с окончанием *-ed*, у неправильных — из таблицы Irregular Verbs.",
  "table": {
   "title": "Как строится",
   "head": [
    "Кто",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I, you, we, they",
     "{b:have} ('ve) + V3",
     "We{b:'ve bought} a present.\nМы купили подарок."
    ],
    [
     "he, she, it",
     "{o:has} ('s) + V3",
     "Sam {o:has broken} his arm.\nСэм сломал руку."
    ]
   ]
  },
  "tables": [
   {
    "title": "Правильные глаголы: как пишется V3",
    "head": [
     "Правило",
     "Пример"
    ],
    "rows": [
     [
      "обычно + {o:ed}",
      "complain → complain{o:ed}\nwork → work{o:ed}"
     ],
     [
      "на -e → + {o:d}",
      "live → live{o:d}\ndye → dye{o:d}"
     ],
     [
      "согласная + y → {o:ied}",
      "study → stud{o:ied}\ncarry → carr{o:ied}"
     ],
     [
      "гласная + y → + {o:ed}",
      "play → play{o:ed}\nenjoy → enjoy{o:ed}"
     ],
     [
      "короткое слово: гласная + согласная → {o:удвоить}",
      "stop → sto{o:pped}\nplan → pla{o:nned}"
     ],
     [
      "на -l → {o:ll} (британское)",
      "travel → trave{o:lled}"
     ]
    ]
   },
   {
    "title": "V3 неправильных глаголов — учим по таблице",
    "head": [
     "Глагол",
     "V2",
     "{p:V3}"
    ],
    "rows": [
     [
      "be",
      "was / were",
      "{p:been}"
     ],
     [
      "write",
      "wrote",
      "{p:written}"
     ],
     [
      "go",
      "went",
      "{p:gone}"
     ],
     [
      "take",
      "took",
      "{p:taken}"
     ],
     [
      "buy",
      "bought",
      "{p:bought}"
     ],
     [
      "get",
      "got",
      "{p:got}"
     ],
     [
      "sew",
      "sewed",
      "{p:sewn}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My parents has bought a new car.",
    "good": "My parents have bought a new car.",
    "why": "parents — они: *have*."
   },
   {
    "bad": "I have wrote a story.",
    "good": "I have written a story.",
    "why": "Нужна *третья* форма: write — wrote — *written*."
   },
   {
    "bad": "We have stoped eating junk food.",
    "good": "We have stopped eating junk food.",
    "why": "stop: короткое слово — удваиваем *p*."
   }
  ],
  "remember": "{b:have} / {o:has} + V3. Неправильные глаголы: V3 — *третья* колонка таблицы, не вторая.",
  "note": "В британском английском V3 от get — *got* (have got), а gotten — американский вариант. Сокращения: I've, you've, we've, they've; he's, she's, it's.",
  "examples": [
   {
    "en": "My best friend has dyed her hair purple!",
    "ru": "Моя лучшая подруга покрасила волосы в фиолетовый!"
   },
   {
    "en": "I've made a lot of new friends at my new school.",
    "ru": "Я завёл много новых друзей в новой школе."
   },
   {
    "en": "Kate has stopped eating junk food.",
    "ru": "Кейт перестала есть вредную еду."
   },
   {
    "en": "We've written a play for the school show.",
    "ru": "Мы написали пьесу для школьного концерта."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери третью форму",
   "hint": "После have / has — третья форма (V3). У правильных — -ed (с правилами написания), у неправильных — третья колонка таблицы.",
   "items": [
    {
     "q": "Lucy has ___ a long letter to her pen friend.",
     "opts": [
      {
       "t": "written",
       "ok": true,
       "why": "write — wrote — *written*. После has — третья форма."
      },
      {
       "t": "wrote",
       "why": "*wrote* — вторая форма (V2), она для Past Simple. После has нужна третья: *written*."
      },
      {
       "t": "writed",
       "why": "write — неправильный глагол, -ed к нему не прибавляют: *written*."
      }
     ],
     "retry": {
      "q": "Tom has ___ his old bike to a friend.",
      "opts": [
       {
        "t": "sold",
        "ok": true,
        "why": "sell — sold — *sold*. После has — третья форма."
       },
       {
        "t": "selled",
        "why": "sell — неправильный глагол, -ed не прибавляют: *sold*."
       },
       {
        "t": "sell",
        "why": "После has нужна третья форма, а не основная: *sold*."
       }
      ]
     }
    },
    {
     "q": "My best friend has ___ a lot this year. He's taller than me now!",
     "opts": [
      {
       "t": "grown",
       "ok": true,
       "why": "grow — grew — *grown*. После has — третья форма."
      },
      {
       "t": "grew",
       "why": "*grew* — вторая форма (V2). После has нужна третья: *grown*."
      },
      {
       "t": "growed",
       "why": "grow — неправильный глагол: *grown*."
      }
     ],
     "retry": {
      "q": "Jo has ___ her hair short.",
      "opts": [
       {
        "t": "cut",
        "ok": true,
        "why": "cut — cut — *cut*: все три формы одинаковые."
       },
       {
        "t": "cutted",
        "why": "cut — неправильный глагол, -ed не прибавляют: все формы — *cut*."
       },
       {
        "t": "cuts",
        "why": "После has нужна третья форма, без -s: *cut*."
       }
      ]
     }
    },
    {
     "q": "Emma has ___ the school drama club.",
     "opts": [
      {
       "t": "joined",
       "ok": true,
       "why": "join — правильный глагол: + -ed, *joined*."
      },
      {
       "t": "joinned",
       "why": "Удваивают букву только в коротких словах на «гласная + согласная» (stop — stopped). В join две гласные перед n: *joined*."
      },
      {
       "t": "join",
       "why": "После has нужна третья форма: *joined*."
      }
     ],
     "retry": {
      "q": "The boys have ___ a trip to the seaside.",
      "opts": [
       {
        "t": "planned",
        "ok": true,
        "why": "plan — короткое слово на «гласная + согласная»: удваиваем n, *planned*."
       },
       {
        "t": "planed",
        "why": "В plan последнюю согласную удваивают: *planned*."
       },
       {
        "t": "plan",
        "why": "После have нужна третья форма: *planned*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как пишется -ed?",
   "say": "Разложи третьи формы правильных глаголов по правилам написания.",
   "hint": "Обычно + ed. На -e — только d. Согласная + y → ied. Короткое слово на «гласная + согласная» — согласная удваивается.",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied",
      "удвоение"
     ],
     "why": "complain → complained, live → lived, study → studied, stop → stopped.",
     "cards": [
      {
       "t": "complained",
       "c": 0,
       "why": "complain + ed."
      },
      {
       "t": "worked",
       "c": 0,
       "why": "work + ed."
      },
      {
       "t": "lived",
       "c": 1,
       "why": "live кончается на -e: + d."
      },
      {
       "t": "decided",
       "c": 1,
       "why": "decide кончается на -e: + d."
      },
      {
       "t": "studied",
       "c": 2,
       "why": "study: согласная + y → ied."
      },
      {
       "t": "tried",
       "c": 2,
       "why": "try: согласная + y → ied."
      },
      {
       "t": "stopped",
       "c": 3,
       "why": "stop: короткое слово, удваиваем p."
      },
      {
       "t": "travelled",
       "c": 3,
       "why": "travel: в британском английском l удваивается."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied",
       "удвоение"
      ],
      "why": "play → played (гласная + y — просто ed), smile → smiled, carry → carried, plan → planned.",
      "cards": [
       {
        "t": "played",
        "c": 0,
        "why": "play: перед y гласная, поэтому просто + ed."
       },
       {
        "t": "helped",
        "c": 0,
        "why": "help + ed."
       },
       {
        "t": "smiled",
        "c": 1,
        "why": "smile кончается на -e: + d."
       },
       {
        "t": "moved",
        "c": 1,
        "why": "move кончается на -e: + d."
       },
       {
        "t": "carried",
        "c": 2,
        "why": "carry: согласная + y → ied."
       },
       {
        "t": "worried",
        "c": 2,
        "why": "worry: согласная + y → ied."
       },
       {
        "t": "planned",
        "c": 3,
        "why": "plan: короткое слово, удваиваем n."
       },
       {
        "t": "chatted",
        "c": 3,
        "why": "chat: короткое слово, удваиваем t."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши have / has + V3. Сокращения ('ve, 's) тоже засчитаем.",
   "hint": "I, you, we, they — have; he, she, it — has. Потом V3: правильные — -ed, неправильные — третья колонка.",
   "items": [
    {
     "q": "My best friend ___ (dye) her hair purple!",
     "answers": [
      "has dyed",
      "'s dyed"
     ],
     "why": "*My best friend* — она: *has*. dye кончается на -e: + d, *dyed*.",
     "wrong": [
      {
       "a": [
        "have dyed"
       ],
       "why": "*My best friend* — она: нужно *has*."
      },
      {
       "a": [
        "has died"
       ],
       "why": "*died* — от die (умереть)! Красить — dye: *dyed*."
      },
      {
       "a": [
        "has dye",
        "has dyeed"
       ],
       "why": "dye кончается на -e: прибавляем только d — *dyed*."
      }
     ],
     "other": "Нужно has + V3 от dye.",
     "retry": {
      "q": "My parents ___ (buy) a new car.",
      "answers": [
       "have bought",
       "'ve bought"
      ],
      "why": "*My parents* — они: *have*. buy — bought — *bought*.",
      "wrong": [
       {
        "a": [
         "has bought"
        ],
        "why": "*My parents* — они: нужно *have*."
       },
       {
        "a": [
         "have buyed",
         "have buy"
        ],
        "why": "buy — неправильный глагол: *bought*."
       },
       {
        "a": [
         "have brought"
        ],
        "why": "*brought* — от bring (приносить). Купить — buy: *bought*."
       }
      ],
      "other": "Нужно have + V3 от buy."
     }
    },
    {
     "q": "I ___ (make) a lot of new friends at my new school.",
     "answers": [
      "have made",
      "'ve made"
     ],
     "why": "С *I* — *have*. make — made — *made*.",
     "wrong": [
      {
       "a": [
        "has made"
       ],
       "why": "С *I* — *have*, не has."
      },
      {
       "a": [
        "have maked",
        "have make"
       ],
       "why": "make — неправильный глагол: *made*."
      }
     ],
     "other": "Нужно have + V3 от make.",
     "retry": {
      "q": "Sam ___ (break) his arm, so he can't play football.",
      "answers": [
       "has broken",
       "'s broken"
      ],
      "why": "*Sam* — он: *has*. break — broke — *broken*.",
      "wrong": [
       {
        "a": [
         "have broken"
        ],
        "why": "*Sam* — он: нужно *has*."
       },
       {
        "a": [
         "has broke",
         "has breaked"
        ],
        "why": "break — broke — *broken*: после has — третья форма."
       }
      ],
      "other": "Нужно has + V3 от break."
     }
    },
    {
     "q": "Kate ___ (stop) eating junk food.",
     "answers": [
      "has stopped",
      "'s stopped"
     ],
     "why": "*Kate* — она: *has*. stop — короткое слово: удваиваем p, *stopped*.",
     "wrong": [
      {
       "a": [
        "has stoped"
       ],
       "why": "В stop согласную удваивают: *stopped*."
      },
      {
       "a": [
        "have stopped"
       ],
       "why": "*Kate* — она: нужно *has*."
      }
     ],
     "other": "Нужно has + V3 от stop.",
     "retry": {
      "q": "My grandparents ___ (travel) all over Europe.",
      "answers": [
       "have travelled",
       "'ve travelled",
       "have traveled",
       "'ve traveled"
      ],
      "why": "*My grandparents* — они: *have*. travel — *travelled* (в британском английском l удваивается; traveled — американский вариант).",
      "wrong": [
       {
        "a": [
         "has travelled",
         "has traveled"
        ],
        "why": "*My grandparents* — они: нужно *have*."
       },
       {
        "a": [
         "have travel",
         "have travelling"
        ],
        "why": "После have нужна третья форма: *travelled*."
       }
      ],
      "other": "Нужно have + V3 от travel."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди третью форму",
   "say": "Соедини глагол с его третьей формой (V3).",
   "hint": "Вспомни таблицу неправильных глаголов: нужна третья колонка.",
   "items": [
    {
     "pairs": [
      {
       "l": "write",
       "r": "written",
       "why": "write — wrote — *written*."
      },
      {
       "l": "be",
       "r": "been",
       "why": "be — was / were — *been*."
      },
      {
       "l": "go",
       "r": "gone",
       "why": "go — went — *gone*."
      },
      {
       "l": "buy",
       "r": "bought",
       "why": "buy — bought — *bought*."
      },
      {
       "l": "take",
       "r": "taken",
       "why": "take — took — *taken*."
      },
      {
       "l": "sew",
       "r": "sewn",
       "why": "sew — sewed — *sewn*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "see",
        "r": "seen",
        "why": "see — saw — *seen*."
       },
       {
        "l": "meet",
        "r": "met",
        "why": "meet — met — *met*."
       },
       {
        "l": "break",
        "r": "broken",
        "why": "break — broke — *broken*."
       },
       {
        "l": "know",
        "r": "known",
        "why": "know — knew — *known*."
       },
       {
        "l": "give",
        "r": "given",
        "why": "give — gave — *given*."
       },
       {
        "l": "choose",
        "r": "chosen",
        "why": "choose — chose — *chosen*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новости класса",
   "hint": "I, you, we, they — have; he, she, it — has. После have / has — V3.",
   "items": [
    {
     "names": [
      "Chloe",
      "Raj"
     ],
     "scene": "Хлоя вернулась из долгой поездки, и Радж рассказывает ей новости класса.",
     "lines": [
      {
       "who": 1,
       "t": "Welcome back, Chloe! Lots of things ___ while you were away.",
       "opts": [
        {
         "t": "have happened",
         "ok": true,
         "why": "*things* — их много: *have*. happen — правильный: *happened*."
        },
        {
         "t": "has happened",
         "why": "*Lots of things* — много: нужно *have*."
        },
        {
         "t": "have happenned",
         "why": "В happen n не удваивают: *happened*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Tell me everything!"
      },
      {
       "who": 1,
       "t": "Well, Mr Smith ___ a drama club.",
       "opts": [
        {
         "t": "has started",
         "ok": true,
         "why": "*Mr Smith* — он: *has started*."
        },
        {
         "t": "have started",
         "why": "*Mr Smith* — он: нужно *has*."
        },
        {
         "t": "has start",
         "why": "После has нужна третья форма: *started*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Are you in it?"
      },
      {
       "who": 1,
       "t": "Yes! And I ___ the main part in the play!",
       "opts": [
        {
         "t": "have got",
         "ok": true,
         "why": "get — got — *got*. В британском английском: *I have got*."
        },
        {
         "t": "have gotten",
         "why": "*gotten* — американский вариант. В британском английском V3 от get — *got*."
        },
        {
         "t": "has got",
         "why": "С *I* — *have*, не has."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And what about Mia?"
      },
      {
       "who": 1,
       "t": "She ___ her hair blue!",
       "opts": [
        {
         "t": "has dyed",
         "ok": true,
         "why": "dye (красить) + d: *has dyed*."
        },
        {
         "t": "has died",
         "why": "*died* — от die (умереть)! Красить — dye: *dyed*."
        },
        {
         "t": "have dyed",
         "why": "*She* — она: нужно *has*."
        }
       ]
      }
     ],
     "why": "have — с I, you, we, they и с множественным числом; has — с he, she, it. Дальше — V3: happened, started, got, dyed.",
     "retry": {
      "names": [
       "Grandma",
       "Leo"
      ],
      "scene": "Бабушка звонит внуку Лео узнать, как у него дела.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Leo! What's new?"
       },
       {
        "who": 1,
        "t": "Hi, Grandma! I ___ the school football team!",
        "opts": [
         {
          "t": "have joined",
          "ok": true,
          "why": "С *I* — *have*. join — правильный: *joined*."
         },
         {
          "t": "has joined",
          "why": "С *I* — *have*, не has."
         },
         {
          "t": "have join",
          "why": "После have нужна третья форма: *joined*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well done! And how is your sister?"
       },
       {
        "who": 1,
        "t": "She ___ a new dress for the party.",
        "opts": [
         {
          "t": "has sewn",
          "ok": true,
          "why": "sew — sewed — *sewn*. *She* — has."
         },
         {
          "t": "has sew",
          "why": "После has нужна третья форма: *sewn*."
         },
         {
          "t": "have sewn",
          "why": "*She* — она: нужно *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How clever! And Mum and Dad?"
       },
       {
        "who": 1,
        "t": "They ___ a holiday in Scotland for the summer.",
        "opts": [
         {
          "t": "have planned",
          "ok": true,
          "why": "*They* — have. plan — удваиваем n: *planned*."
         },
         {
          "t": "have planed",
          "why": "В plan согласную удваивают: *planned*."
         },
         {
          "t": "has planned",
          "why": "*They* — они: нужно *have*."
         }
        ]
       }
      ],
      "why": "have — с I, they; has — с she. Дальше V3: joined, sewn, planned."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Перепиши предложение про человека в скобках. Сокращения ('s) тоже засчитаем.",
   "hint": "he, she, it, одно имя — has; they, двое и больше — have. Не забудь поменять my на his / her, если нужно.",
   "items": [
    {
     "src": "I have tidied my room. (Max)",
     "task": "Начни так: Max …",
     "answers": [
      "Max has tidied his room.",
      "Max's tidied his room."
     ],
     "why": "*Max* — он: *has*. И комната его: *his room*.",
     "wrong": [
      {
       "a": [
        "Max have tidied his room.",
        "Max have tidied my room."
       ],
       "why": "*Max* — он: нужно *has*."
      },
      {
       "a": [
        "Max has tidied my room."
       ],
       "why": "Речь про комнату самого Макса: *his room*."
      }
     ],
     "other": "Нужно: Max has tidied his room.",
     "retry": {
      "src": "I have finished my project. (Kate)",
      "task": "Начни так: Kate …",
      "answers": [
       "Kate has finished her project.",
       "Kate's finished her project."
      ],
      "why": "*Kate* — она: *has*. И проект её: *her project*.",
      "wrong": [
       {
        "a": [
         "Kate have finished her project.",
         "Kate have finished my project."
        ],
        "why": "*Kate* — она: нужно *has*."
       },
       {
        "a": [
         "Kate has finished my project.",
         "Kate has finished his project."
        ],
        "why": "Речь про проект самой Кейт: *her project*."
       }
      ],
      "other": "Нужно: Kate has finished her project."
     }
    },
    {
     "src": "Sue has written a poem. (Sue and Ann)",
     "task": "Начни так: Sue and Ann …",
     "answers": [
      "Sue and Ann have written a poem."
     ],
     "why": "*Sue and Ann* — их двое (они): *have written*.",
     "wrong": [
      {
       "a": [
        "Sue and Ann has written a poem."
       ],
       "why": "*Sue and Ann* — двое: нужно *have*."
      },
      {
       "a": [
        "Sue and Ann have wrote a poem."
       ],
       "why": "После have — третья форма: *written*."
      }
     ],
     "other": "Нужно: Sue and Ann have written a poem.",
     "retry": {
      "src": "My brother has seen this film. (My brothers)",
      "task": "Начни так: My brothers …",
      "answers": [
       "My brothers have seen this film."
      ],
      "why": "*My brothers* — их много: *have seen*.",
      "wrong": [
       {
        "a": [
         "My brothers has seen this film."
        ],
        "why": "*My brothers* — их много: нужно *have*."
       },
       {
        "a": [
         "My brothers have saw this film."
        ],
        "why": "После have — третья форма: *seen*."
       }
      ],
      "other": "Нужно: My brothers have seen this film."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди V3",
   "hint": "V3 стоит сразу после have / has. Сами have / has отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3).",
     "text": "Great news from our class! Ella has won the poetry competition. Ben and Tom have started a band, and they practise every Friday. Mr Green has chosen a play for the spring show, and his wife has sewn all the costumes!",
     "ok": [
      7,
      15,
      26,
      37
     ],
     "notes": {
      "7": "win — won — *won*.",
      "15": "start — правильный: *started*.",
      "26": "choose — chose — *chosen*.",
      "37": "sew — sewed — *sewn*.",
      "6": "*has* — вспомогательное слово. Отмечать нужно V3 после него.",
      "14": "*have* — вспомогательное слово. Отмечать нужно V3 после него.",
      "20": "*practise* — Present Simple (каждую пятницу), это не V3."
     },
     "why": "V3 стоят после have / has: won, started, chosen, sewn. practise — Present Simple.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3).",
      "text": "My cousin Sam lives in Leeds. He has changed a lot this year. He has grown taller and he has learnt to drive. His sister has bought him a cool jacket.",
      "ok": [
       8,
       15,
       20,
       26
      ],
      "notes": {
       "8": "change — правильный: *changed*.",
       "15": "grow — grew — *grown*.",
       "20": "learn — learnt — *learnt* (бывает и learned).",
       "26": "buy — bought — *bought*.",
       "3": "*lives* — Present Simple, это не V3.",
       "7": "*has* — вспомогательное слово. Отмечать нужно V3 после него."
      },
      "why": "V3 стоят после has: changed, grown, learnt, bought. lives — Present Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь правила: + ed, на -e + d, согласная + y → ied, удвоение в коротких словах, l → ll.",
   "items": [
    {
     "q": "Четыре слова — правильно написанные V3. Одно написано с ошибкой. Какое?",
     "cards": [
      {
       "t": "studied",
       "why": "Верно: study → *studied* (согласная + y → ied)."
      },
      {
       "t": "travelled",
       "why": "Верно: travel → *travelled* (британское удвоение l)."
      },
      {
       "t": "stopped",
       "why": "Верно: stop → *stopped* (удвоение p)."
      },
      {
       "t": "planned",
       "why": "Верно: plan → *planned* (удвоение n)."
      },
      {
       "t": "tryed",
       "ok": true,
       "why": "Ошибка: в try перед y согласная, поэтому y → ied: *tried*. Это слово лишнее."
      }
     ],
     "why": "Согласная + y → ied: try → tried, study → studied.",
     "retry": {
      "q": "Четыре слова — правильно написанные V3. Одно написано с ошибкой. Какое?",
      "cards": [
       {
        "t": "lived",
        "why": "Верно: live кончается на -e, + d: *lived*."
       },
       {
        "t": "chatted",
        "why": "Верно: chat → *chatted* (удвоение t)."
       },
       {
        "t": "carried",
        "why": "Верно: carry → *carried* (согласная + y → ied)."
       },
       {
        "t": "complained",
        "why": "Верно: complain → *complained* (просто + ed)."
       },
       {
        "t": "stoped",
        "ok": true,
        "why": "Ошибка: stop — короткое слово, p удваивается: *stopped*. Это слово лишнее."
       }
      ],
      "why": "В коротких словах на «гласная + согласная» согласная удваивается: stop → stopped."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь have / has и третью форму: правильно ли написано -ed, нет ли V2 вместо V3.",
   "items": [
    {
     "s": "She have broken her phone.",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "*She* — она: *has broken*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "Нужен Present Perfect: *has*."
      }
     ],
     "pick": {
      "2": "*broken* — верная третья форма. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "My friends has helped me a lot.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "*My friends* — их много: *have helped*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "Нужен Present Perfect: *have*."
       }
      ],
      "pick": {
       "3": "*helped* — верная форма. Ошибка в слове перед ней."
      }
     }
    },
    {
     "s": "We have stoped eating fast food.",
     "bad": 2,
     "fix": [
      "stopped"
     ],
     "why": "stop — короткое слово, p удваивается: *stopped*.",
     "wrong": [
      {
       "a": [
        "stop",
        "stopping"
       ],
       "why": "После have нужна третья форма: *stopped*."
      }
     ],
     "pick": {
      "1": "*have* с we — верно. Ошибка в написании V3."
     },
     "retry": {
      "s": "Mum has carryed the shopping home.",
      "bad": 2,
      "fix": [
       "carried"
      ],
      "why": "carry: согласная + y → ied, *carried*.",
      "wrong": [
       {
        "a": [
         "carry",
         "carrying"
        ],
        "why": "После has нужна третья форма: *carried*."
       }
      ],
      "pick": {
       "1": "*has* с Mum — верно. Ошибка в написании V3."
      }
     }
    },
    {
     "s": "I have wrote a story about my best friend.",
     "bad": 2,
     "fix": [
      "written"
     ],
     "why": "После have — третья форма: write — wrote — *written*.",
     "wrong": [
      {
       "a": [
        "writed",
        "write"
       ],
       "why": "write — неправильный глагол: третья форма *written*."
      }
     ],
     "pick": {
      "1": "*have* с I — верно. Ошибка в форме глагола."
     },
     "retry": {
      "s": "Tom has took lots of photos at the party.",
      "bad": 2,
      "fix": [
       "taken"
      ],
      "why": "После has — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "taked",
         "take"
        ],
        "why": "take — неправильный глагол: третья форма *taken*."
       }
      ],
      "pick": {
       "1": "*has* с Tom — верно. Ошибка в форме глагола."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно составлено?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Проверь три вещи: have или has, V3 или V2, правильно ли написано -ed.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Jack has met a lot of new people.",
       "ok": true,
       "why": "Верно: Jack — has; meet — met — *met*.",
       "brief": "has + met — верно."
      },
      {
       "s": "My parents has bought a new house.",
       "ok": false,
       "why": "*My parents* — они: *have bought*.",
       "brief": "parents — have."
      },
      {
       "s": "I've chosen a present for Meg.",
       "ok": true,
       "why": "Верно: I've = I have; choose — chose — *chosen*.",
       "brief": "have + chosen — верно."
      },
      {
       "s": "Ann has studyed hard for the test.",
       "ok": false,
       "why": "study: согласная + y → ied, *studied*.",
       "brief": "studied — через ied."
      },
      {
       "s": "They have planned a party for Saturday.",
       "ok": true,
       "why": "Верно: they — have; plan — *planned* (удвоение n).",
       "brief": "have + planned — верно."
      }
     ],
     "why": "have — с I, you, we, they; has — с he, she, it. V3: правильные с -ed, неправильные — по таблице.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Our team has won the cup!",
        "ok": true,
        "why": "Верно: our team — has; win — won — *won*.",
        "brief": "has + won — верно."
       },
       {
        "s": "Liam have forgotten his keys.",
        "ok": false,
        "why": "*Liam* — он: *has forgotten*.",
        "brief": "Liam — has."
       },
       {
        "s": "She's grown her hair long.",
        "ok": true,
        "why": "Верно: she's = she has; grow — grew — *grown*.",
        "brief": "has + grown — верно."
       },
       {
        "s": "I have losed my phone.",
        "ok": false,
        "why": "lose — неправильный глагол: lose — lost — *lost*.",
        "brief": "lose — lost."
       },
       {
        "s": "My friends have travelled to Wales.",
        "ok": true,
        "why": "Верно: friends — have; travel — *travelled*.",
        "brief": "have + travelled — верно."
       }
      ],
      "why": "have — с I, you, we, they; has — с he, she, it. V3: правильные с -ed, неправильные — по таблице."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + have / has + V3 + остальное.",
   "items": [
    {
     "ru": "Моя сестра покрасила волосы в рыжий цвет.",
     "words": [
      "My",
      "sister",
      "has",
      "dyed",
      "her",
      "hair",
      "red"
     ],
     "answer": "My sister has dyed her hair red.",
     "why": "*My sister* — она: *has dyed*.",
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "*My sister* — она: нужно *has*, а не have."
     },
     "other": "Начни с My sister has + V3.",
     "retry": {
      "ru": "Мы купили подарок для Бена.",
      "words": [
       "We",
       "have",
       "bought",
       "a",
       "present",
       "for",
       "Ben"
      ],
      "answer": "We have bought a present for Ben.",
      "why": "*We* — *have bought*.",
      "extra": [
       "has"
      ],
      "extraWhy": {
       "has": "С *we* — *have*, а не has."
      },
      "other": "Начни с We have + V3."
     }
    },
    {
     "ru": "Я написал письмо своему другу по переписке.",
     "words": [
      "I",
      "have",
      "written",
      "a",
      "letter",
      "to",
      "my",
      "pen",
      "friend"
     ],
     "answer": "I have written a letter to my pen friend.",
     "why": "*I have written*: write — wrote — written.",
     "extra": [
      "wrote"
     ],
     "extraWhy": {
      "wrote": "*wrote* — вторая форма. После have нужна третья: *written*."
     },
     "other": "Начни с I have + V3.",
     "retry": {
      "ru": "Мои друзья уже видели этот фильм.",
      "words": [
       "My",
       "friends",
       "have",
       "already",
       "seen",
       "this",
       "film"
      ],
      "answer": "My friends have already seen this film.",
      "why": "*My friends have seen*: see — saw — seen. *already* — между have и V3.",
      "extra": [
       "saw"
      ],
      "extraWhy": {
       "saw": "*saw* — вторая форма. После have нужна третья: *seen*."
      },
      "other": "Начни с My friends have, потом already и V3."
     }
    }
   ]
  }
 ]
};
