/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-passive-modals",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Passive Voice",
 "title": "Passive with modals: can be seen, was made to wait",
 "memo": {
  "rule": "После модальных глаголов (can, must, should…) и после *to* пассив — это *be + V3*. А после *made, seen, heard* в пассиве появляется *to*.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "can / must /\nshould / may",
     "{b:can be} + V3",
     "Tickets {b:can be bought} online.\nБилеты можно купить онлайн."
    ],
    [
     "have to",
     "{b:has / have\nto be} + V3",
     "The stage {b:has to be cleaned}.\nСцену нужно убрать."
    ],
    [
     "Нельзя",
     "{r:mustn't be} + V3",
     "Phones {r:mustn't be used} here.\nТелефонами здесь пользоваться нельзя."
    ]
   ]
  },
  "tables": [
   {
    "title": "make / see / hear в пассиве: + to",
    "head": [
     "Active",
     "Passive"
    ],
    "rows": [
     [
      "They {p:made} us wait.\nНас заставили ждать.",
      "We {p:were made} {o:to} wait.\nНас заставили ждать."
     ],
     [
      "I {p:saw} him leave.\nЯ видел, как он ушёл.",
      "He {p:was seen} {o:to} leave.\nВидели, как он ушёл."
     ],
     [
      "I {p:saw} him leav{g:ing}.\nЯ видел, как он уходил.",
      "He {p:was seen} leav{g:ing}.\nВидели, как он уходил."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tickets can bought online.",
    "good": "Tickets can be bought online.",
    "why": "После can — *be* + V3."
   },
   {
    "bad": "We were made wait for an hour.",
    "good": "We were made to wait for an hour.",
    "why": "В пассиве после made — *to*."
   },
   {
    "bad": "The rides must be check every day.",
    "good": "The rides must be checked every day.",
    "why": "После be — V3: *checked*."
   }
  ],
  "remember": "Модальный + {b:be} + V3: can be seen, must be done, has to be made. Active: made me {g:go} → Passive: I was made {o:to go}. Форма {g:-ing} после seen / heard не меняется.",
  "note": "Так же с hear и help: She was heard to sing. — Слышали, как она пела. He was helped to stand up. — Ему помогли встать.",
  "examples": [
   {
    "en": "The castle can be seen from the top of the big wheel.",
    "ru": "С вершины колеса обозрения виден замок."
   },
   {
    "en": "Bags must be left in the cloakroom.",
    "ru": "Сумки нужно оставлять в гардеробе."
   },
   {
    "en": "The children were made to tidy their room.",
    "ru": "Детей заставили убрать комнату."
   },
   {
    "en": "The actors were seen leaving the theatre.",
    "ru": "Видели, как актёры выходили из театра."
   }
  ]
 },
 "exercises": [
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши модальный глагол и пассив: can / must / has to + be + V3.",
   "hint": "Модальный + *be* + V3. have to: один предмет — *has to be*, много — *have to be*.",
   "items": [
    {
     "q": "Tickets for the show ___ (can / buy) online.",
     "answers": [
      "can be bought"
     ],
     "why": "Билеты сами не покупают — пассив: *can be* + V3 (buy — bought — bought).",
     "wrong": [
      {
       "a": [
        "can buy"
       ],
       "why": "Билеты сами ничего не покупают — нужен пассив: can *be* bought."
      },
      {
       "a": [
        "can be buy",
        "can be buyed"
       ],
       "why": "После be — V3: buy — bought — *bought*."
      },
      {
       "a": [
        "can bought"
       ],
       "why": "После can не хватает *be*: can be bought."
      }
     ],
     "other": "Нужно: can be + V3.",
     "retry": {
      "q": "Your bike ___ (can / leave) outside the cinema.",
      "answers": [
       "can be left"
      ],
      "why": "Велосипед сам себя не оставляет — пассив: *can be* + V3 (leave — left — left).",
      "wrong": [
       {
        "a": [
         "can leave"
        ],
        "why": "Велосипед сам ничего не оставляет — нужен пассив: can *be* left."
       },
       {
        "a": [
         "can be leave",
         "can be leaved"
        ],
        "why": "После be — V3: leave — left — *left*."
       },
       {
        "a": [
         "can left"
        ],
        "why": "После can не хватает *be*: can be left."
       }
      ],
      "other": "Нужно: can be + V3."
     }
    },
    {
     "q": "Mobile phones ___ (must / switch) off during the performance.",
     "answers": [
      "must be switched"
     ],
     "why": "Телефоны выключают — пассив: *must be switched*.",
     "wrong": [
      {
       "a": [
        "must switch"
       ],
       "why": "Телефоны сами себя не выключают — нужен пассив: must *be* switched."
      },
      {
       "a": [
        "must be switch"
       ],
       "why": "После be — V3: *switched*."
      },
      {
       "a": [
        "must switched"
       ],
       "why": "После must не хватает *be*: must be switched."
      }
     ],
     "other": "Нужно: must be + V3.",
     "retry": {
      "q": "Bags ___ (must / leave) in the cloakroom.",
      "answers": [
       "must be left"
      ],
      "why": "Сумки оставляют — пассив: *must be left*.",
      "wrong": [
       {
        "a": [
         "must leave"
        ],
        "why": "Сумки сами ничего не оставляют — нужен пассив: must *be* left."
       },
       {
        "a": [
         "must be leave",
         "must be leaved"
        ],
        "why": "После be — V3: leave — left — *left*."
       },
       {
        "a": [
         "must left"
        ],
        "why": "После must не хватает *be*: must be left."
       }
      ],
      "other": "Нужно: must be + V3."
     }
    },
    {
     "q": "The stage ___ (have to / clean) before the next show.",
     "answers": [
      "has to be cleaned"
     ],
     "why": "Сцена одна — *has to*, её убирают — *be cleaned*.",
     "wrong": [
      {
       "a": [
        "have to be cleaned"
       ],
       "why": "Сцена одна (it) — *has to*: has to be cleaned."
      },
      {
       "a": [
        "has to clean"
       ],
       "why": "Сцена сама ничего не убирает — нужен пассив: has to *be* cleaned."
      },
      {
       "a": [
        "has to be clean"
       ],
       "why": "После be — V3: *cleaned*."
      }
     ],
     "other": "Нужно: has to be + V3.",
     "retry": {
      "q": "The costumes ___ (have to / wash) after every performance.",
      "answers": [
       "have to be washed"
      ],
      "why": "Костюмов много — *have to*, их стирают — *be washed*.",
      "wrong": [
       {
        "a": [
         "has to be washed"
        ],
        "why": "Костюмов много (they) — *have to*: have to be washed."
       },
       {
        "a": [
         "have to wash"
        ],
        "why": "Костюмы сами ничего не стирают — нужен пассив: have to *be* washed."
       },
       {
        "a": [
         "have to be wash"
        ],
        "why": "После be — V3: *washed*."
       }
      ],
      "other": "Нужно: have to be + V3."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Active → Passive",
   "say": "Соедини предложение с его пассивом.",
   "hint": "Модальный остаётся, добавляем *be* + V3. made us wait → we were made *to* wait. -ing не меняется.",
   "items": [
    {
     "pairs": [
      {
       "l": "You can see the sea from the big wheel.",
       "r": "The sea can be seen from the big wheel.",
       "why": "can see → can *be seen*."
      },
      {
       "l": "You must wear a helmet on this ride.",
       "r": "A helmet must be worn on this ride.",
       "why": "must wear → must *be worn*."
      },
      {
       "l": "They should cancel the match.",
       "r": "The match should be cancelled.",
       "why": "should cancel → should *be cancelled*."
      },
      {
       "l": "They made us wait for an hour.",
       "r": "We were made to wait for an hour.",
       "why": "made us wait → were made *to* wait."
      },
      {
       "l": "Someone saw him leaving the stadium.",
       "r": "He was seen leaving the stadium.",
       "why": "saw him leaving → was seen *leaving*: -ing не меняется."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You can buy snacks in the foyer.",
        "r": "Snacks can be bought in the foyer.",
        "why": "can buy → can *be bought*."
       },
       {
        "l": "You mustn't feed the animals.",
        "r": "The animals mustn't be fed.",
        "why": "mustn't feed → mustn't *be fed*."
       },
       {
        "l": "They have to check the rides every day.",
        "r": "The rides have to be checked every day.",
        "why": "have to check → have to *be checked*."
       },
       {
        "l": "The coach made the players run ten laps.",
        "r": "The players were made to run ten laps.",
        "why": "made the players run → were made *to* run."
       },
       {
        "l": "Someone heard her singing in the shower.",
        "r": "She was heard singing in the shower.",
        "why": "heard her singing → was heard *singing*: -ing не меняется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "to, без to или -ing?",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "Active: made us *wait*. Passive: we were made *to wait*. Если в активе было -ing (saw him leaving), в пассиве -ing остаётся.",
   "items": [
    {
     "q": "We were made ___ for two hours before the ride.",
     "opts": [
      {
       "t": "to queue",
       "ok": true,
       "why": "В пассиве после made — *to*: were made *to queue*."
      },
      {
       "t": "queue",
       "why": "Без to — только в активе: they made us queue. В пассиве — *to queue*."
      },
      {
       "t": "queued",
       "why": "После made здесь нужен глагол с to: were made *to queue*."
      }
     ],
     "retry": {
      "q": "The players were made ___ ten laps of the field.",
      "opts": [
       {
        "t": "to run",
        "ok": true,
        "why": "В пассиве после made — *to*: were made *to run*."
       },
       {
        "t": "run",
        "why": "Без to — только в активе: the coach made them run. В пассиве — *to run*."
       },
       {
        "t": "running",
        "why": "После made в пассиве — *to* + глагол: were made *to run*."
       }
      ]
     }
    },
    {
     "q": "Active: I saw the actors rehearsing. Passive: The actors were seen ___.",
     "opts": [
      {
       "t": "rehearsing",
       "ok": true,
       "why": "Форма -ing в пассиве не меняется: were seen *rehearsing*."
      },
      {
       "t": "to rehearsing",
       "why": "to и -ing вместе не ставят. -ing остаётся как было: *rehearsing*."
      },
      {
       "t": "rehearse",
       "why": "Без to после seen в пассиве нельзя. А раз в активе было -ing, оставляем: *rehearsing*."
      }
     ],
     "retry": {
      "q": "Active: We heard the fans singing. Passive: The fans were heard ___.",
      "opts": [
       {
        "t": "singing",
        "ok": true,
        "why": "Форма -ing в пассиве не меняется: were heard *singing*."
       },
       {
        "t": "to singing",
        "why": "to и -ing вместе не ставят. -ing остаётся как было: *singing*."
       },
       {
        "t": "sing",
        "why": "Без to после heard в пассиве нельзя. А раз в активе было -ing, оставляем: *singing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Правила парка",
   "hint": "Ищи *модальный + be + V3*. После can без be — обычный глагол, это не пассив.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3) после модального глагола + be.",
     "text": "Welcome to Adventure Park! Tickets can be bought at the gate. Helmets must be worn on all rides. You can leave your bags in the lockers. Food mustn't be taken onto the rides.",
     "ok": [
      7,
      14,
      29
     ],
     "notes": {
      "7": "can be *bought* — пассив: билеты можно купить.",
      "14": "must be *worn* — пассив: шлемы нужно надевать.",
      "20": "can *leave* — здесь нет be: ты сам оставляешь сумку. Это не пассив.",
      "29": "mustn't be *taken* — пассив: еду проносить нельзя."
     },
     "why": "Пассив с модальными: can be bought, must be worn, mustn't be taken. You can leave — обычный актив.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3) после модального глагола + be.",
      "text": "Welcome to the City Theatre! Coats should be left in the cloakroom. Mobile phones must be switched off. You can buy drinks in the foyer. Photos mustn't be taken during the show.",
      "ok": [
       8,
       16,
       28
      ],
      "notes": {
       "8": "should be *left* — пассив: пальто нужно оставить.",
       "16": "must be *switched* off — пассив: телефоны нужно выключить.",
       "20": "can *buy* — здесь нет be: ты сам покупаешь напитки. Это не пассив.",
       "28": "mustn't be *taken* — пассив: фотографировать нельзя."
      },
      "why": "Пассив с модальными: should be left, must be switched off, mustn't be taken. You can buy — обычный актив."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поездка в парк",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Модальный + *be* + V3. В пассиве после made — *to*.",
   "items": [
    {
     "names": [
      "Jake",
      "Mum"
     ],
     "scene": "Джейк вернулся со школьной экскурсии в парк аттракционов.",
     "lines": [
      {
       "who": 1,
       "t": "How was the school trip to the theme park?"
      },
      {
       "who": 0,
       "t": "Fun, but we were made ___ in a queue for an hour!",
       "opts": [
        {
         "t": "to stand",
         "ok": true,
         "why": "В пассиве после made — *to*: were made *to stand*."
        },
        {
         "t": "stand",
         "why": "Без to — только в активе (they made us stand). В пассиве — *to stand*."
        },
        {
         "t": "standing",
         "why": "После made в пассиве — *to* + глагол: were made *to stand*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you go on the big roller coaster?"
      },
      {
       "who": 0,
       "t": "No. It couldn't ___ because of the wind.",
       "opts": [
        {
         "t": "be used",
         "ok": true,
         "why": "Горкой пользуются люди — пассив: couldn't *be used*."
        },
        {
         "t": "use",
         "why": "Горка сама ничем не пользуется — нужен пассив: couldn't *be used*."
        },
        {
         "t": "been used",
         "why": "После could — *be*, а не been: couldn't be used."
        }
       ]
      },
      {
       "who": 1,
       "t": "What a pity! And how was Ollie? He always gets lost."
      },
      {
       "who": 0,
       "t": "He did get lost! Now our teacher says that we must ___ by an adult all the time.",
       "opts": [
        {
         "t": "be watched",
         "ok": true,
         "why": "За нами следят взрослые — пассив: must *be watched*."
        },
        {
         "t": "watch",
         "why": "Не мы следим, а за нами — нужен пассив: must *be watched*."
        },
        {
         "t": "be watch",
         "why": "После be — V3: *watched*."
        }
       ]
      },
      {
       "who": 1,
       "t": "She's right. Children shouldn't ___ alone in such a big park.",
       "opts": [
        {
         "t": "be left",
         "ok": true,
         "why": "Детей не оставляют одних — пассив: shouldn't *be left*."
        },
        {
         "t": "leave",
         "why": "Речь не о том, что дети уходят, а о том, что их оставляют: shouldn't *be left*."
        },
        {
         "t": "been left",
         "why": "После should — *be*, а не been: shouldn't be left."
        }
       ]
      }
     ],
     "why": "were made to stand — в пассиве после made to; couldn't be used, must be watched, shouldn't be left — модальный + be + V3.",
     "retry": {
      "names": [
       "Amy",
       "Leo"
      ],
      "scene": "Эми и Лео стоят у входа в кинозал.",
      "lines": [
       {
        "who": 0,
        "t": "Can we take our drinks into the cinema?"
       },
       {
        "who": 1,
        "t": "No, look at the sign. Drinks mustn't ___ inside.",
        "opts": [
         {
          "t": "be taken",
          "ok": true,
          "why": "Напитки проносят люди — пассив: mustn't *be taken*."
         },
         {
          "t": "take",
          "why": "Напитки сами ничего не берут — нужен пассив: mustn't *be taken*."
         },
         {
          "t": "be take",
          "why": "После be — V3: take — took — *taken*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And what about phones?"
       },
       {
        "who": 1,
        "t": "They have to ___ off.",
        "opts": [
         {
          "t": "be switched",
          "ok": true,
          "why": "Телефоны выключают — пассив: have to *be switched*."
         },
         {
          "t": "switch",
          "why": "Телефоны сами себя не выключают — нужен пассив: have to *be switched*."
         },
         {
          "t": "been switched",
          "why": "После have to — *be*, а не been: have to be switched."
         }
        ]
       },
       {
        "who": 0,
        "t": "Last time I was here, a boy was made ___ because his phone rang!",
        "opts": [
         {
          "t": "to leave",
          "ok": true,
          "why": "В пассиве после made — *to*: was made *to leave*."
         },
         {
          "t": "leave",
          "why": "Без to — только в активе (they made him leave). В пассиве — *to leave*."
         },
         {
          "t": "leaving",
          "why": "После made в пассиве — *to* + глагол: was made *to leave*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? Did he answer it?"
       },
       {
        "who": 0,
        "t": "Yes! He was heard ___ loudly to his mum!",
        "opts": [
         {
          "t": "talking",
          "ok": true,
          "why": "Слышали, как он разговаривал (процесс) — -ing не меняется: was heard *talking*."
         },
         {
          "t": "to talking",
          "why": "to и -ing вместе не ставят: was heard *talking*."
         },
         {
          "t": "talk",
          "why": "Без to после heard в пассиве нельзя: was heard *talking* (или to talk)."
         }
        ]
       }
      ],
      "why": "mustn't be taken, have to be switched — модальный + be + V3; was made to leave — + to; was heard talking — -ing не меняется."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "say": "Какая форма нужна в пропуске? Разложи по столбикам.",
   "hint": "Active (made us, saw her) — глагол *без to*. Passive (we were made, she was seen) — *to* + глагол.",
   "items": [
    {
     "cols": [
      "Active: без to (made us go)",
      "Passive: с to (we were made to go)"
     ],
     "why": "После make / see / hear в активе — глагол без to; в пассиве — to + глагол.",
     "cards": [
      {
       "t": "The teacher made us … (rewrite) the essay.",
       "c": 0,
       "why": "Active: made us *rewrite* — без to."
      },
      {
       "t": "We were made … (rewrite) the essay.",
       "c": 1,
       "why": "Passive: were made *to rewrite*."
      },
      {
       "t": "I saw her … (enter) the theatre.",
       "c": 0,
       "why": "Active: saw her *enter* — без to."
      },
      {
       "t": "She was seen … (enter) the theatre.",
       "c": 1,
       "why": "Passive: was seen *to enter*."
      },
      {
       "t": "The coach made us … (train) in the rain.",
       "c": 0,
       "why": "Active: made us *train* — без to."
      },
      {
       "t": "The fans were made … (leave) the stadium.",
       "c": 1,
       "why": "Passive: were made *to leave*."
      }
     ],
     "retry": {
      "cols": [
       "Active: без to (made us go)",
       "Passive: с to (we were made to go)"
      ],
      "why": "После make / see / hear в активе — глагол без to; в пассиве — to + глагол.",
      "cards": [
       {
        "t": "Mum made me … (clean) my room.",
        "c": 0,
        "why": "Active: made me *clean* — без to."
       },
       {
        "t": "I was made … (clean) my room.",
        "c": 1,
        "why": "Passive: was made *to clean*."
       },
       {
        "t": "We heard him … (shout) at the referee.",
        "c": 0,
        "why": "Active: heard him *shout* — без to."
       },
       {
        "t": "He was heard … (shout) at the referee.",
        "c": 1,
        "why": "Passive: was heard *to shout*."
       },
       {
        "t": "The guide made us … (wait) outside.",
        "c": 0,
        "why": "Active: made us *wait* — без to."
       },
       {
        "t": "The actors were made … (repeat) the scene.",
        "c": 1,
        "why": "Passive: were made *to repeat*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Active → Passive",
   "say": "Перепиши предложение в пассиве. Кто делает, не называй.",
   "hint": "Модальный + *be* + V3. made + кто + глагол → кто + was / were made *to* + глагол. -ing после saw / heard остаётся.",
   "items": [
    {
     "src": "You must wear a seat belt on this ride.",
     "task": "Начни с *A seat belt*.",
     "answers": [
      "A seat belt must be worn on this ride."
     ],
     "why": "must wear → must *be worn* (wear — wore — worn).",
     "wrong": [
      {
       "a": [
        "A seat belt must wear on this ride."
       ],
       "why": "Ремень сам ничего не носит — нужен пассив: must *be worn*."
      },
      {
       "a": [
        "A seat belt must be wear on this ride.",
        "A seat belt must be wore on this ride.",
        "A seat belt must be weared on this ride."
       ],
       "why": "После be — V3: wear — wore — *worn*."
      },
      {
       "a": [
        "A seat belt must been worn on this ride."
       ],
       "why": "После must — *be*, а не been."
      }
     ],
     "other": "Схема: A seat belt must be + V3 on this ride.",
     "retry": {
      "src": "You should book the tickets in advance.",
      "task": "Начни с *The tickets*.",
      "answers": [
       "The tickets should be booked in advance."
      ],
      "why": "should book → should *be booked*.",
      "wrong": [
       {
        "a": [
         "The tickets should book in advance."
        ],
        "why": "Билеты сами ничего не бронируют — нужен пассив: should *be booked*."
       },
       {
        "a": [
         "The tickets should be book in advance."
        ],
        "why": "После be — V3: *booked*."
       },
       {
        "a": [
         "The tickets should been booked in advance."
        ],
        "why": "После should — *be*, а не been."
       }
      ],
      "other": "Схема: The tickets should be + V3 in advance."
     }
    },
    {
     "src": "The director made the actors rehearse again.",
     "task": "Начни с *The actors*.",
     "answers": [
      "The actors were made to rehearse again."
     ],
     "why": "made the actors rehearse → the actors *were made to rehearse*.",
     "wrong": [
      {
       "a": [
        "The actors were made rehearse again."
       ],
       "why": "В пассиве после made — *to*: were made to rehearse."
      },
      {
       "a": [
        "The actors made to rehearse again."
       ],
       "why": "Не хватает *were*: were made to rehearse."
      },
      {
       "a": [
        "The actors are made to rehearse again."
       ],
       "why": "Время не меняем: made — Past → *were made*."
      }
     ],
     "other": "Схема: The actors were made to + глагол again.",
     "retry": {
      "src": "The teacher made Tom apologise.",
      "task": "Начни с *Tom*.",
      "answers": [
       "Tom was made to apologise.",
       "Tom was made to apologize."
      ],
      "why": "made Tom apologise → Tom *was made to apologise*.",
      "wrong": [
       {
        "a": [
         "Tom was made apologise.",
         "Tom was made apologize."
        ],
        "why": "В пассиве после made — *to*: was made to apologise."
       },
       {
        "a": [
         "Tom made to apologise.",
         "Tom made to apologize."
        ],
        "why": "Не хватает *was*: was made to apologise."
       },
       {
        "a": [
         "Tom is made to apologise.",
         "Tom is made to apologize."
        ],
        "why": "Время не меняем: made — Past → *was made*."
       }
      ],
      "other": "Схема: Tom was made to + глагол."
     }
    },
    {
     "src": "People saw the singer walking in the park.",
     "task": "Начни с *The singer*.",
     "answers": [
      "The singer was seen walking in the park."
     ],
     "why": "saw … walking → *was seen walking*: -ing не меняется.",
     "wrong": [
      {
       "a": [
        "The singer was seen to walking in the park."
       ],
       "why": "to и -ing вместе не ставят: was seen *walking*."
      },
      {
       "a": [
        "The singer was seen walk in the park."
       ],
       "why": "-ing из актива остаётся: was seen *walking*."
      },
      {
       "a": [
        "The singer saw walking in the park.",
        "The singer seen walking in the park."
       ],
       "why": "Не хватает *was*: was seen walking."
      }
     ],
     "other": "Схема: The singer was seen + -ing …",
     "retry": {
      "src": "Someone heard the children laughing in the hall.",
      "task": "Начни с *The children*.",
      "answers": [
       "The children were heard laughing in the hall."
      ],
      "why": "heard … laughing → *were heard laughing*: -ing не меняется.",
      "wrong": [
       {
        "a": [
         "The children were heard to laughing in the hall."
        ],
        "why": "to и -ing вместе не ставят: were heard *laughing*."
       },
       {
        "a": [
         "The children were heard laugh in the hall."
        ],
        "why": "-ing из актива остаётся: were heard *laughing*."
       },
       {
        "a": [
         "The children was heard laughing in the hall."
        ],
        "why": "children — много: *were* heard."
       }
      ],
      "other": "Схема: The children were heard + -ing …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Модальный + *be* + V3. В пассиве после made / seen / heard — *to* + глагол или -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The museum can be visited for free on Sundays.",
       "ok": true,
       "why": "Всё верно: can be + V3.",
       "brief": "can be visited — верно."
      },
      {
       "s": "We were made wait outside.",
       "ok": false,
       "why": "В пассиве после made — *to*: were made *to* wait.",
       "brief": "Нужно: were made to wait."
      },
      {
       "s": "Food mustn't be eaten on the rides.",
       "ok": true,
       "why": "Всё верно: mustn't be + V3.",
       "brief": "mustn't be eaten — верно."
      },
      {
       "s": "The tickets have to be print before the show.",
       "ok": false,
       "why": "После be — V3: have to be *printed*.",
       "brief": "Нужно: be printed."
      },
      {
       "s": "The band was heard playing from the street.",
       "ok": true,
       "why": "Всё верно: -ing после heard в пассиве не меняется.",
       "brief": "was heard playing — верно."
      }
     ],
     "why": "Модальный + be + V3; were made to wait; -ing после heard остаётся.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "This film should be seen by everyone.",
        "ok": true,
        "why": "Всё верно: should be + V3.",
        "brief": "should be seen — верно."
       },
       {
        "s": "He was seen enter the building.",
        "ok": false,
        "why": "Без to после seen в пассиве нельзя: was seen *to enter* (или entering).",
        "brief": "Нужно: was seen to enter."
       },
       {
        "s": "Helmets must be worn at all times.",
        "ok": true,
        "why": "Всё верно: must be + V3.",
        "brief": "must be worn — верно."
       },
       {
        "s": "The rubbish has to be take out.",
        "ok": false,
        "why": "После be — V3: has to be *taken* out.",
        "brief": "Нужно: be taken."
       },
       {
        "s": "The fans were heard singing all night.",
        "ok": true,
        "why": "Всё верно: -ing после heard в пассиве не меняется.",
        "brief": "were heard singing — верно."
       }
      ],
      "why": "Модальный + be + V3; was seen to enter; -ing после heard остаётся."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное (можно два слова).",
   "hint": "После be — V3. В пассиве после made / heard — *to* + глагол (после heard можно и -ing).",
   "items": [
    {
     "s": "The new film can be saw at our local cinema.",
     "bad": 5,
     "fix": [
      "seen"
     ],
     "why": "После be — V3: see — saw — *seen*.",
     "wrong": [
      {
       "a": [
        "see",
        "seeing"
       ],
       "why": "После be — третья форма: see — saw — *seen*."
      }
     ],
     "pick": {
      "4": "*be* стоит верно: после can — be + V3. Ошибка в глаголе после be."
     },
     "retry": {
      "s": "This ride must be close in bad weather.",
      "bad": 4,
      "fix": [
       "closed"
      ],
      "why": "После be — V3: *closed*.",
      "wrong": [
       {
        "a": [
         "closing",
         "closes"
        ],
        "why": "После be — третья форма: *closed*."
       }
      ],
      "pick": {
       "3": "*be* стоит верно: после must — be + V3. Ошибка в глаголе после be."
      }
     }
    },
    {
     "s": "We were made wait for ages at the box office.",
     "bad": 3,
     "fix": [
      "to wait"
     ],
     "why": "В пассиве после made — *to*: were made *to wait*.",
     "wrong": [
      {
       "a": [
        "waiting",
        "waited"
       ],
       "why": "После made в пассиве — *to* + глагол: to wait."
      }
     ],
     "pick": {
      "1": "*were* стоит верно: это пассив в прошлом. Ошибка в глаголе после made."
     },
     "retry": {
      "s": "She was heard sing at the school concert.",
      "bad": 3,
      "fix": [
       "to sing",
       "singing"
      ],
      "why": "В пассиве после heard — *to sing* (или singing).",
      "wrong": [
       {
        "a": [
         "sang",
         "sung"
        ],
        "why": "После heard в пассиве — *to* + глагол или -ing: to sing / singing."
       }
      ],
      "pick": {
       "1": "*was* стоит верно: это пассив в прошлом. Ошибка в глаголе после heard."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Предмет + модальный + *be* + V3.",
   "items": [
    {
     "ru": "Билеты можно купить онлайн.",
     "words": [
      "Tickets",
      "can",
      "be",
      "bought",
      "online"
     ],
     "extra": [
      "buy"
     ],
     "answer": "Tickets can be bought online.",
     "why": "Модальный + be + V3: *can be bought*.",
     "extraWhy": {
      "buy": "*buy* — первая форма. После be нужна третья: buy — bought — *bought*."
     },
     "other": "Начни с Tickets, потом can be + V3.",
     "retry": {
      "ru": "Сумки нужно оставлять в гардеробе.",
      "words": [
       "Bags",
       "must",
       "be",
       "left",
       "in",
       "the",
       "cloakroom"
      ],
      "extra": [
       "leave"
      ],
      "answer": "Bags must be left in the cloakroom.",
      "why": "Модальный + be + V3: *must be left*.",
      "extraWhy": {
       "leave": "*leave* — первая форма. После be нужна третья: leave — left — *left*."
      },
      "other": "Начни с Bags, потом must be + V3."
     }
    }
   ]
  }
 ]
};
