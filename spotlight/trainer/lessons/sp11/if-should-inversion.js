/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-if-should-inversion",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditional linkers",
 "title": "If you should… / Should you…: will, would, should после if и условные без if",
 "memo": {
  "rule": "Обычно после *if* не ставят will / would: If it {g:rains} tomorrow… Но есть три особых случая — вежливая просьба, раздражение и «если вдруг». А в официальной речи *if* можно убрать и поставить {p:Should / Were / Had} в начало.",
  "table": {
   "title": "will / would / should после if",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{p:would / will}\nвежливая просьба",
     "If you {p:would} wait here, I'll call Mr Dale.\nПодождите здесь, пожалуйста, я позову мистера Дейла."
    ],
    [
     "{p:will}\nраздражение, настойчивость",
     "If you {p:will} stay up so late, no wonder you're tired!\nРаз ты упорно сидишь допоздна, неудивительно, что устаёшь!"
    ],
    [
     "{p:should}\n«если вдруг»",
     "If you {p:should} need help, call me.\nЕсли вдруг понадобится помощь, звони."
    ],
    [
     "обычное условие",
     "If it {g:rains}, we'll stay in. — не {r:will rain}\nЕсли пойдёт дождь, мы останемся дома."
    ]
   ]
  },
  "tables": [
   {
    "title": "Без if: Should / Were / Had — в начало",
    "head": [
     "Тип",
     "С if",
     "Без if"
    ],
    "rows": [
     [
      "1-й\n«если вдруг»",
      "If you {p:should} see Tom, …",
      "{p:Should} you see Tom, tell him.\nЕсли вдруг увидишь Тома, скажи ему."
     ],
     [
      "2-й\n«если бы» сейчас",
      "If I {p:were} you, …",
      "{p:Were} I you, I'd apply.\nНа твоём месте я бы подал заявку."
     ],
     [
      "3-й\n«если бы» тогда",
      "If I {p:had} known, …",
      "{p:Had} I known, I'd have helped.\nЕсли бы я знал, я бы помог."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it will rain tomorrow, we'll stay at home.",
    "good": "If it rains tomorrow, we'll stay at home.",
    "why": "Обычное условие о будущем — без will."
   },
   {
    "bad": "Had I knew, I would have helped.",
    "good": "Had I known, I would have helped.",
    "why": "После *Had* + I / you… — третья форма (V3)."
   },
   {
    "bad": "Hadn't I missed the bus, …",
    "good": "Had I not missed the bus, …",
    "why": "Без if *not* ставят после I / you / he, без сокращения."
   }
  ],
  "remember": "Убрали *if* — ставим {p:Should / Were / Had} *в начало*, перед I / you / he… Порядок как в вопросе, но в конце — не вопрос.",
  "note": "*Should* + глагол (1-й тип), *Were* + I / he… (2-й тип, только were, не was), *Had* + V3 (3-й тип). Отрицание без сокращений: Had I *not* known, Should you *not* need…",
  "examples": [
   {
    "en": "If you would follow me, I'll show you to the interview room.",
    "ru": "Пройдите за мной, пожалуйста, я покажу вам комнату для собеседования."
   },
   {
    "en": "Should you have any questions, please contact our office.",
    "ru": "Если у вас вдруг появятся вопросы, обращайтесь в наш офис."
   },
   {
    "en": "Were I you, I would apply for that job.",
    "ru": "На твоём месте я бы подал заявку на эту работу."
   },
   {
    "en": "Had she prepared for the interview, she would have got the job.",
    "ru": "Если бы она подготовилась к собеседованию, она бы получила эту работу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Нужно ли will / would / should после if?",
   "hint": "Обычное условие о будущем — без will. *would* — вежливая просьба («пожалуйста»). *should* — «если вдруг».",
   "items": [
    {
     "q": "If it ___ tomorrow, we'll have the graduation party indoors.",
     "opts": [
      {
       "t": "rains",
       "ok": true,
       "why": "Обычное условие о будущем — Present Simple: If it *rains*."
      },
      {
       "t": "will rain",
       "why": "После if в обычном условии will не ставят: If it *rains*, … will — только во второй части."
      },
      {
       "t": "would rain",
       "why": "would после if — только вежливая просьба. Здесь обычное условие: If it *rains*."
      }
     ],
     "retry": {
      "q": "If you ___ hard, you'll pass all your exams.",
      "opts": [
       {
        "t": "work",
        "ok": true,
        "why": "Обычное условие о будущем — Present Simple: If you *work* hard."
       },
       {
        "t": "will work",
        "why": "После if в обычном условии will не ставят: If you *work* hard, … will — только во второй части."
       },
       {
        "t": "would work",
        "why": "would после if — только вежливая просьба. Здесь обычное условие: If you *work* hard."
       }
      ]
     }
    },
    {
     "q": "If you ___ take a seat, the manager will see you in a moment.",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "Вежливая просьба «присядьте, пожалуйста» — If you *would* take a seat."
      },
      {
       "t": "should",
       "why": "*should* после if — «если вдруг». А здесь просьба «присядьте, пожалуйста» — *would*."
      },
      {
       "t": "had",
       "why": "*had* + V3 — 3-й тип, о прошлом. А здесь вежливая просьба — *would* take."
      }
     ],
     "retry": {
      "q": "If you ___ follow me, I'll show you the new computer lab.",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "Вежливая просьба «пройдите за мной» — If you *would* follow me."
       },
       {
        "t": "should",
        "why": "*should* после if — «если вдруг». А здесь просьба «пройдите за мной, пожалуйста» — *would*."
       },
       {
        "t": "had",
        "why": "*had* + V3 — 3-й тип, о прошлом. А здесь вежливая просьба — *would* follow."
       }
      ]
     }
    },
    {
     "q": "If you ___ need any help with your application form, just send me an email.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "«Если вдруг понадобится» — If you *should* need help."
      },
      {
       "t": "would",
       "why": "*would* после if — вежливая просьба к собеседнику. А тут «если вдруг понадобится» — *should*."
      },
      {
       "t": "had",
       "why": "*had* + V3 — 3-й тип, о прошлом. А здесь «если вдруг понадобится» — *should* need."
      }
     ],
     "retry": {
      "q": "If anyone ___ call about the job, tell them I'll be back at three.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "«Если вдруг кто-то позвонит» — If anyone *should* call."
       },
       {
        "t": "would",
        "why": "*would* после if — вежливая просьба к собеседнику. А тут «если вдруг позвонит» — *should*."
       },
       {
        "t": "had",
        "why": "*had* + V3 — 3-й тип, о прошлом. А здесь «если вдруг позвонит» — *should* call."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что значит will / would / should?",
   "hint": "*would / will* + «пожалуйста» — просьба. *will* + то, что человек упорно делает, и недовольство — раздражение. *should* — «если вдруг».",
   "items": [
    {
     "cols": [
      "просьба",
      "раздражение",
      "«если вдруг»"
     ],
     "why": "would / will — вежливая просьба; will — раздражение, упрямство; should — «если вдруг».",
     "cards": [
      {
       "t": "If you would fill in this form, we can start.",
       "c": 0,
       "why": "«Заполните, пожалуйста, анкету» — вежливая просьба."
      },
      {
       "t": "If you will wait a moment, I'll find your file.",
       "c": 0,
       "why": "«Подождите минутку, пожалуйста» — вежливая просьба."
      },
      {
       "t": "If you will play loud music at midnight, the neighbours will complain!",
       "c": 1,
       "why": "Человек упорно включает музыку ночью — раздражение."
      },
      {
       "t": "If you will leave your phone everywhere, no wonder you lose it!",
       "c": 1,
       "why": "«Раз ты вечно бросаешь телефон где попало» — раздражение."
      },
      {
       "t": "If you should see Mr Brown, give him my CV.",
       "c": 2,
       "why": "«Если вдруг увидишь» — should."
      },
      {
       "t": "If it should rain, the ceremony will be in the hall.",
       "c": 2,
       "why": "«Если вдруг пойдёт дождь» — should."
      }
     ],
     "retry": {
      "cols": [
       "просьба",
       "раздражение",
       "«если вдруг»"
      ],
      "why": "would / will — вежливая просьба; will — раздражение, упрямство; should — «если вдруг».",
      "cards": [
       {
        "t": "If you would sign here, please.",
        "c": 0,
        "why": "«Распишитесь здесь, пожалуйста» — вежливая просьба."
       },
       {
        "t": "If you will come this way, the tour can begin.",
        "c": 0,
        "why": "«Пройдите сюда, пожалуйста» — вежливая просьба."
       },
       {
        "t": "If you will eat so much junk food, of course you feel ill!",
        "c": 1,
        "why": "«Раз ты упорно ешь столько фастфуда» — раздражение."
       },
       {
        "t": "If you will argue with everyone, nobody will want to work with you!",
        "c": 1,
        "why": "«Раз ты вечно со всеми споришь» — раздражение."
       },
       {
        "t": "If you should lose your ticket, call this number.",
        "c": 2,
        "why": "«Если вдруг потеряешь билет» — should."
       },
       {
        "t": "If the bus should be late, take a taxi.",
        "c": 2,
        "why": "«Если вдруг автобус опоздает» — should."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Убери if",
   "hint": "Убери *if* и поставь *Should / Had* в самое начало, перед you / I / she. Остальное не меняется.",
   "items": [
    {
     "src": "If you should have any questions, please contact our office.",
     "task": "Начни так: Should …",
     "answers": [
      "Should you have any questions, please contact our office."
     ],
     "why": "*if* убираем, *Should* — в начало: *Should you have* any questions…",
     "wrong": [
      {
       "a": [
        "Should you had any questions, please contact our office.",
        "Should you has any questions, please contact our office."
       ],
       "why": "После *Should you* — начальная форма: *have*."
      },
      {
       "a": [
        "Should have you any questions, please contact our office."
       ],
       "why": "Порядок: *Should* + кто (you) + глагол: Should you have…"
      },
      {
       "a": [
        "If should you have any questions, please contact our office.",
        "If you should have any questions, please contact our office."
       ],
       "why": "*if* убираем совсем, а *Should* ставим в начало: Should you have…"
      }
     ],
     "other": "Should + you + have any questions, please contact our office.",
     "retry": {
      "src": "If you should change your mind, let me know.",
      "task": "Начни так: Should …",
      "answers": [
       "Should you change your mind, let me know."
      ],
      "why": "*if* убираем, *Should* — в начало: *Should you change* your mind…",
      "wrong": [
       {
        "a": [
         "Should you changed your mind, let me know.",
         "Should you changes your mind, let me know."
        ],
        "why": "После *Should you* — начальная форма: *change*."
       },
       {
        "a": [
         "Should change you your mind, let me know."
        ],
        "why": "Порядок: *Should* + кто (you) + глагол: Should you change…"
       },
       {
        "a": [
         "If should you change your mind, let me know.",
         "If you should change your mind, let me know."
        ],
        "why": "*if* убираем совсем, а *Should* ставим в начало: Should you change…"
       }
      ],
      "other": "Should + you + change your mind, let me know."
     }
    },
    {
     "src": "If I had known about the job, I would have applied.",
     "task": "Начни так: Had …",
     "answers": [
      "Had I known about the job, I would have applied.",
      "Had I known about the job, I'd have applied."
     ],
     "why": "*if* убираем, *Had* — в начало: *Had I known* about the job…",
     "wrong": [
      {
       "a": [
        "Had I knew about the job, I would have applied.",
        "Had I knew about the job, I'd have applied."
       ],
       "why": "После *Had I* — третья форма: know — knew — *known*."
      },
      {
       "a": [
        "If had I known about the job, I would have applied.",
        "If I had known about the job, I would have applied.",
        "If I had known about the job, I'd have applied."
       ],
       "why": "*if* убираем совсем, а *Had* ставим в начало: Had I known…"
      },
      {
       "a": [
        "Had known I about the job, I would have applied.",
        "Had known I about the job, I'd have applied."
       ],
       "why": "Порядок: *Had* + кто (I) + V3: Had I known…"
      }
     ],
     "other": "Had + I + known about the job, I would have applied.",
     "retry": {
      "src": "If she had prepared for the interview, she would have got the job.",
      "task": "Начни так: Had …",
      "answers": [
       "Had she prepared for the interview, she would have got the job.",
       "Had she prepared for the interview, she'd have got the job."
      ],
      "why": "*if* убираем, *Had* — в начало: *Had she prepared* for the interview…",
      "wrong": [
       {
        "a": [
         "Had she prepare for the interview, she would have got the job.",
         "Had she prepare for the interview, she'd have got the job."
        ],
        "why": "После *Had she* — третья форма: *prepared*."
       },
       {
        "a": [
         "If had she prepared for the interview, she would have got the job.",
         "If she had prepared for the interview, she would have got the job.",
         "If she had prepared for the interview, she'd have got the job."
        ],
        "why": "*if* убираем совсем, а *Had* ставим в начало: Had she prepared…"
       },
       {
        "a": [
         "Had prepared she for the interview, she would have got the job.",
         "Had prepared she for the interview, she'd have got the job."
        ],
        "why": "Порядок: *Had* + кто (she) + V3: Had she prepared…"
       }
      ],
      "other": "Had + she + prepared for the interview, she would have got the job."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собеседование",
   "hint": "Вежливая просьба — *would*; «если вдруг» без if — *Should*; о прошлом без if — *Had* + V3; «на твоём месте» без if — *Were I you*.",
   "items": [
    {
     "names": [
      "Mrs Reed",
      "Josh"
     ],
     "scene": "Джош пришёл на собеседование — хочет летом поработать в книжном магазине. Его встречает миссис Рид.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning, Josh. If you ___ take a seat, Mr Dale will see you in a minute.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Вежливая просьба «присядьте, пожалуйста» — If you *would* take a seat."
        },
        {
         "t": "should",
         "why": "*should* после if — «если вдруг». А здесь просьба — *would*."
        },
        {
         "t": "had",
         "why": "*had* + V3 — о прошлом. А здесь вежливая просьба — *would* take."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you. I'm a bit nervous, to be honest."
      },
      {
       "who": 0,
       "t": "Don't worry. ___ you need some water, there's a machine over there.",
       "opts": [
        {
         "t": "Should",
         "ok": true,
         "why": "«Если вдруг захочешь пить» без if — *Should* you need."
        },
        {
         "t": "Had",
         "why": "*Had* + V3 — 3-й тип, о прошлом. А здесь *need* — «если вдруг»: *Should*."
        },
        {
         "t": "Were",
         "why": "*Were* — 2-й тип, это форма от be. А здесь глагол *need* — *Should*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks. ___ I known the shop was so far, I would have left home earlier!",
       "opts": [
        {
         "t": "Had",
         "ok": true,
         "why": "*known* — V3, *would have left* — 3-й тип: *Had* I known."
        },
        {
         "t": "Should",
         "why": "*Should* + начальная форма — «если вдруг». А здесь *known* (V3) и would have — *Had*."
        },
        {
         "t": "Were",
         "why": "*Were* — 2-й тип, «если бы» сейчас. А здесь *known* (V3) — *Had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're right on time. And ___ I you, I wouldn't worry so much.",
       "opts": [
        {
         "t": "Were",
         "ok": true,
         "why": "«На твоём месте» без if — *Were I you*."
        },
        {
         "t": "Was",
         "why": "Без if — только *Were*: Were I you."
        },
        {
         "t": "Had",
         "why": "*Had* + V3 — о прошлом. «На твоём месте» — *Were I you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, I'll try. Thank you!"
      }
     ],
     "why": "*If you would…* — вежливая просьба; *Should you…* — «если вдруг»; *Had I* + V3 — о прошлом; *Were I you* — «на твоём месте».",
     "retry": {
      "names": [
       "Mr Hall",
       "Amy"
      ],
      "scene": "Мистер Холл, учитель, начинает урок повторения перед выпускными экзаменами. Эми беспокоится.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning, everyone. If you ___ open your books at page forty, we can start.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Вежливая просьба «откройте, пожалуйста» — If you *would* open."
         },
         {
          "t": "should",
          "why": "*should* после if — «если вдруг». А здесь просьба — *would*."
         },
         {
          "t": "had",
          "why": "*had* + V3 — о прошлом. А здесь вежливая просьба — *would* open."
         }
        ]
       },
       {
        "who": 1,
        "t": "Mr Hall, what if I don't understand something?"
       },
       {
        "who": 0,
        "t": "___ you have any problems, come and see me after class.",
        "opts": [
         {
          "t": "Should",
          "ok": true,
          "why": "«Если вдруг будут трудности» без if — *Should* you have."
         },
         {
          "t": "Had",
          "why": "*Had* + V3 — 3-й тип, о прошлом. А здесь *have* — «если вдруг»: *Should*."
         },
         {
          "t": "Were",
          "why": "*Were* — 2-й тип, это форма от be. А здесь глагол *have* — *Should*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. ___ I listened more carefully last term, I would have got a better mark.",
        "opts": [
         {
          "t": "Had",
          "ok": true,
          "why": "*listened* — V3, *would have got* — 3-й тип: *Had* I listened."
         },
         {
          "t": "Should",
          "why": "*Should* + начальная форма — «если вдруг». А здесь V3 и would have — *Had*."
         },
         {
          "t": "Were",
          "why": "*Were* — 2-й тип, «если бы» сейчас. А здесь *listened* (V3) — *Had*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry about that now. ___ I you, I'd make a revision plan.",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "«На твоём месте» без if — *Were I you*."
         },
         {
          "t": "Was",
          "why": "Без if — только *Were*: Were I you."
         },
         {
          "t": "Had",
          "why": "*Had* + V3 — о прошлом. «На твоём месте» — *Were I you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'll start today!"
       }
      ],
      "why": "*If you would…* — вежливая просьба; *Should you…* — «если вдруг»; *Had I* + V3 — о прошлом; *Were I you* — «на твоём месте»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "После *Had* + кто — V3. «Был бы» без if — *Were*. *not* — после I / she, без сокращения.",
   "items": [
    {
     "q": "Had I ___ (know) about the job fair, I would have gone.",
     "answers": [
      "known"
     ],
     "why": "После *Had I* — третья форма: know — knew — *known*.",
     "wrong": [
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — вторая форма. После *Had* — третья: *known*."
      },
      {
       "a": [
        "know",
        "knowed"
       ],
       "why": "После *Had* — третья форма: *known*."
      }
     ],
     "other": "Had + I + V3.",
     "retry": {
      "q": "Had we ___ (take) the earlier train, we wouldn't have missed the interview.",
      "answers": [
       "taken"
      ],
      "why": "После *Had we* — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "took"
        ],
        "why": "*took* — вторая форма. После *Had* — третья: *taken*."
       },
       {
        "a": [
         "take",
         "taked"
        ],
        "why": "После *Had* — третья форма: *taken*."
       }
      ],
      "other": "Had + we + V3."
     }
    },
    {
     "q": "___ (be) I in your position, I would apply to that university.",
     "answers": [
      "Were"
     ],
     "why": "«Будь я на твоём месте» без if — *Were I*… (только were).",
     "wrong": [
      {
       "a": [
        "Was"
       ],
       "why": "Без if — только *Were*: Were I in your position."
      },
      {
       "a": [
        "Am",
        "Be"
       ],
       "why": "Нужна форма 2-го типа, «был бы»: *Were* I."
      },
      {
       "a": [
        "Had",
        "Should"
       ],
       "why": "Здесь нет другого глагола — «был бы» = форма от be: *Were* I."
      }
     ],
     "other": "Were I…",
     "retry": {
      "q": "___ (be) she more confident, she would get the part in the play.",
      "answers": [
       "Were"
      ],
      "why": "«Будь она увереннее» без if — *Were she*… (только were).",
      "wrong": [
       {
        "a": [
         "Was"
        ],
        "why": "Без if — только *Were*: Were she more confident."
       },
       {
        "a": [
         "Is",
         "Be"
        ],
        "why": "Нужна форма 2-го типа, «была бы»: *Were* she."
       },
       {
        "a": [
         "Had",
         "Should"
        ],
        "why": "Здесь нет другого глагола — «была бы» = форма от be: *Were* she."
       }
      ],
      "other": "Were she…"
     }
    },
    {
     "q": "Had I ___ (not / miss) the bus, I would have been on time.",
     "answers": [
      "not missed"
     ],
     "why": "Без if отрицание — *Had I not* + V3: Had I *not missed*.",
     "wrong": [
      {
       "a": [
        "not miss",
        "not missing"
       ],
       "why": "После *Had I not* — третья форма: *missed*."
      },
      {
       "a": [
        "missed not",
        "didn't miss",
        "hadn't missed"
       ],
       "why": "Порядок: Had I + *not* + V3: Had I *not missed*."
      }
     ],
     "other": "Had + I + not + V3.",
     "retry": {
      "q": "Had she ___ (not / forget) her passport, she would have caught the flight.",
      "answers": [
       "not forgotten"
      ],
      "why": "Без if отрицание — *Had she not* + V3: Had she *not forgotten*.",
      "wrong": [
       {
        "a": [
         "not forgot",
         "not forget"
        ],
        "why": "После *Had she not* — третья форма: forget — forgot — *forgotten*."
       },
       {
        "a": [
         "forgotten not",
         "didn't forget",
         "hadn't forgotten"
        ],
        "why": "Порядок: Had she + *not* + V3: Had she *not forgotten*."
       }
      ],
      "other": "Had + she + not + V3."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Без if: *Should / Were / Had* — в самом начале, потом I / you. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если вдруг понадобится помощь, просто спроси.",
     "words": [
      "should",
      "you",
      "need",
      "any",
      "help",
      "just",
      "ask"
     ],
     "answer": "Should you need any help, just ask.",
     "alt": [
      "Just ask should you need any help."
     ],
     "why": "*if* убрали: *Should you need* — «если вдруг понадобится».",
     "extra": [
      "if"
     ],
     "extraWhy": {
      "if": "*if* убираем — вместо него *Should* в начале."
     },
     "other": "Should you need any help + just ask.",
     "retry": {
      "ru": "Если вдруг у тебя будут вопросы, позвони мне.",
      "words": [
       "should",
       "you",
       "have",
       "any",
       "questions",
       "call",
       "me"
      ],
      "answer": "Should you have any questions, call me.",
      "alt": [
       "Call me should you have any questions."
      ],
      "why": "*if* убрали: *Should you have* — «если вдруг будут».",
      "extra": [
       "if"
      ],
      "extraWhy": {
       "if": "*if* убираем — вместо него *Should* в начале."
      },
      "other": "Should you have any questions + call me."
     }
    },
    {
     "ru": "На твоём месте я бы принял это предложение.",
     "words": [
      "were",
      "I",
      "you",
      "I",
      "would",
      "accept",
      "the",
      "offer"
     ],
     "answer": "Were I you, I would accept the offer.",
     "alt": [
      "I would accept the offer were I you."
     ],
     "why": "«На твоём месте» без if — *Were I you*, дальше — *I would accept*.",
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "Без if — только *Were*: Were I you."
     },
     "wrong": [
      {
       "a": "I were you I would accept the offer",
       "why": "Без if *Were* ставим перед I: *Were I you*."
      }
     ],
     "other": "Were I you + I would accept the offer.",
     "retry": {
      "ru": "Будь я богат, я бы купил дом у моря.",
      "words": [
       "were",
       "I",
       "rich",
       "I",
       "would",
       "buy",
       "a",
       "house",
       "by",
       "the",
       "sea"
      ],
      "answer": "Were I rich, I would buy a house by the sea.",
      "alt": [
       "I would buy a house by the sea were I rich."
      ],
      "why": "«Будь я богат» без if — *Were I rich*, дальше — *I would buy*.",
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "Без if — только *Were*: Were I rich."
      },
      "wrong": [
       {
        "a": "I were rich I would buy a house by the sea",
        "why": "Без if *Were* ставим перед I: *Were I rich*."
       }
      ],
      "other": "Were I rich + I would buy a house by the sea."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "will / would / should после if возможны только в особых случаях: просьба, раздражение, «если вдруг». Обычное условие о будущем — без will.",
   "items": [
    {
     "q": "Четыре предложения составлены верно. В одном will после if — ошибка. Найди его.",
     "cards": [
      {
       "t": "If you would wait here, I'll call the manager.",
       "why": "Подходит: would — вежливая просьба «подождите, пожалуйста»."
      },
      {
       "t": "If you will keep shouting, nobody will listen.",
       "why": "Подходит: will — раздражение, человек упорно кричит."
      },
      {
       "t": "If you should need help, call me.",
       "why": "Подходит: should — «если вдруг»."
      },
      {
       "t": "If it will rain tomorrow, we'll stay in.",
       "ok": true,
       "why": "Лишнее: это обычное условие о будущем, will после if не ставят. Нужно: If it *rains* tomorrow."
      },
      {
       "t": "If you will follow me, I'll show you the lab.",
       "why": "Подходит: will — вежливая просьба «пройдите за мной»."
      }
     ],
     "why": "Обычное условие — без will: If it rains. will / would — просьба, will — раздражение, should — «если вдруг».",
     "retry": {
      "q": "Четыре предложения составлены верно. В одном will после if — ошибка. Найди его.",
      "cards": [
       {
        "t": "If you would sign here, please.",
        "why": "Подходит: would — вежливая просьба «распишитесь, пожалуйста»."
       },
       {
        "t": "If you will eat so much, of course you feel ill!",
        "why": "Подходит: will — раздражение, человек упорно ест много."
       },
       {
        "t": "If she will pass the exam, she'll go to university.",
        "ok": true,
        "why": "Лишнее: это обычное условие о будущем, will после if не ставят. Нужно: If she *passes* the exam."
       },
       {
        "t": "If anyone should call, take a message.",
        "why": "Подходит: should — «если вдруг кто-то позвонит»."
       },
       {
        "t": "If you will come this way, the tour can begin.",
        "why": "Подходит: will — вежливая просьба «пройдите сюда»."
       }
      ],
      "why": "Обычное условие — без will: If she passes. will / would — просьба, will — раздражение, should — «если вдруг»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: после *Had* — V3; без if только *Were*, не was; not — после I / you, без сокращения; обычное условие — без will.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Should you need a reference, ask your teacher.",
       "ok": true,
       "why": "*Should* + you + начальная форма. Всё верно.",
       "brief": "Should you need — верно."
      },
      {
       "s": "Had I knew about the course, I would have signed up.",
       "ok": false,
       "why": "После *Had I* — V3: Had I *known*…",
       "brief": "Нужно known."
      },
      {
       "s": "Were I you, I would take a gap year.",
       "ok": true,
       "why": "*Were I you* = If I were you. Всё верно.",
       "brief": "Were I you — верно."
      },
      {
       "s": "If he will get the job, he'll move to London.",
       "ok": false,
       "why": "Обычное условие о будущем — без will: If he *gets* the job.",
       "brief": "Нужно If he gets."
      },
      {
       "s": "Hadn't we missed the bus, we would have arrived on time.",
       "ok": false,
       "why": "Без if отрицание — без сокращения и после we: *Had we not missed*…",
       "brief": "Нужно Had we not missed."
      },
      {
       "s": "If you would wait a moment, I'll check your details.",
       "ok": true,
       "why": "*would* после if — вежливая просьба. Всё верно.",
       "brief": "Вежливая просьба — верно."
      }
     ],
     "why": "Had + V3; без if только Were; Had I *not* — без сокращения; will / would после if — только просьба, раздражение; should — «если вдруг».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Should you see Kate, tell her about the interview.",
        "ok": true,
        "why": "*Should* + you + начальная форма. Всё верно.",
        "brief": "Should you see — верно."
       },
       {
        "s": "Had we took a map, we wouldn't have got lost.",
        "ok": false,
        "why": "После *Had we* — V3: Had we *taken*…",
        "brief": "Нужно taken."
       },
       {
        "s": "Was I rich, I would study abroad.",
        "ok": false,
        "why": "Без if — только *Were*: *Were* I rich…",
        "brief": "Нужно Were."
       },
       {
        "s": "If you will leave your bag everywhere, no wonder you lose things!",
        "ok": true,
        "why": "*will* после if — раздражение. Всё верно.",
        "brief": "Раздражение — верно."
       },
       {
        "s": "If she will study hard, she'll pass.",
        "ok": false,
        "why": "Обычное условие о будущем — без will: If she *studies* hard.",
        "brief": "Нужно If she studies."
       },
       {
        "s": "Had I not been ill, I would have come.",
        "ok": true,
        "why": "*Had I not been* — not после I, без сокращения. Всё верно.",
        "brief": "Had I not been — верно."
       }
      ],
      "why": "Had + V3; без if только Were; Had I *not* — без сокращения; will / would после if — только просьба, раздражение; should — «если вдруг»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Без if: *Should* + начальная форма, *Had* + V3, *Were* (не was) + I / he…",
   "items": [
    {
     "s": "Had he went to the interview, he would have got the job.",
     "bad": 2,
     "fix": [
      "gone"
     ],
     "why": "После *Had he* — третья форма: go — went — *gone*.",
     "wrong": [
      {
       "a": [
        "go",
        "goed"
       ],
       "why": "После *Had* — третья форма: *gone*."
      }
     ],
     "pick": {
      "0": "*Had* в начале вместо if — верно.",
      "7": "*would have got* — верно, результат 3-го типа."
     },
     "retry": {
      "s": "Had they took my advice, they wouldn't have got lost.",
      "bad": 2,
      "fix": [
       "taken"
      ],
      "why": "После *Had they* — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take",
         "taked"
        ],
        "why": "После *Had* — третья форма: *taken*."
       }
      ],
      "pick": {
       "0": "*Had* в начале вместо if — верно.",
       "6": "*wouldn't have got* — верно, результат 3-го типа."
      }
     }
    },
    {
     "s": "Was I you, I would ask for a pay rise.",
     "bad": 0,
     "fix": [
      "Were"
     ],
     "why": "Без if — только *Were*: *Were* I you.",
     "wrong": [
      {
       "a": [
        "Had",
        "Am",
        "Should"
       ],
       "why": "«На твоём месте» без if — *Were* I you."
      }
     ],
     "pick": {
      "4": "*would ask* — верно, результат 2-го типа.",
      "1": "*I you* — так и говорят: Were I you."
     },
     "retry": {
      "s": "Was she here, she would know what to do.",
      "bad": 0,
      "fix": [
       "Were"
      ],
      "why": "Без if — только *Were*: *Were* she here.",
      "wrong": [
       {
        "a": [
         "Had",
         "Is",
         "Should"
        ],
        "why": "«Будь она здесь» без if — *Were* she here."
       }
      ],
      "pick": {
       "4": "*would know* — верно, результат 2-го типа.",
       "1": "*she* после Were — верно: Were she here."
      }
     }
    },
    {
     "s": "Should you needed any help, just call me.",
     "bad": 2,
     "fix": [
      "need"
     ],
     "why": "После *Should you* — начальная форма: *need*.",
     "wrong": [
      {
       "a": [
        "needs",
        "needing"
       ],
       "why": "После *Should* — глагол в начальной форме: *need*."
      }
     ],
     "pick": {
      "0": "*Should* в начале вместо if — верно.",
      "6": "*call me* — верно, просьба во второй части."
     },
     "retry": {
      "s": "Should you changed your mind, let us know.",
      "bad": 2,
      "fix": [
       "change"
      ],
      "why": "После *Should you* — начальная форма: *change*.",
      "wrong": [
       {
        "a": [
         "changes",
         "changing"
        ],
        "why": "После *Should* — глагол в начальной форме: *change*."
       }
      ],
      "pick": {
       "0": "*Should* в начале вместо if — верно.",
       "5": "*let us know* — верно, просьба во второй части."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спряталось if?",
   "hint": "Ищи *Should / Were / Had* в самом начале предложения — они стоят вместо if.",
   "items": [
    {
     "task": "Нажми на слова, которые стоят вместо *if* (условие без if).",
     "text": "Dear applicants, interviews start on Monday. Should you need to change the time, please call us. Had we known about the bank holiday, we would have chosen another week. Were it possible, we would offer evening interviews too. If you would bring a copy of your CV, we would be grateful.",
     "ok": [
      6,
      16,
      29
     ],
     "notes": {
      "24": "*would have chosen* — результат во второй части, это не замена if.",
      "33": "*would offer* — результат во второй части, это не замена if.",
      "38": "*If* — здесь if есть, его не прятали: If you would bring — вежливая просьба."
     },
     "why": "Вместо *if* стоят *Should* (если вдруг), *Had* (3-й тип) и *Were* (2-й тип) в начале предложений. *If you would bring…* — обычное if с вежливой просьбой.",
     "retry": {
      "task": "Нажми на слова, которые стоят вместо *if* (условие без if).",
      "text": "Dear students, the careers fair is on Friday. Should you forget your ticket, show your student card. Had we had more space, we would have invited more companies. Were the hall bigger, we would invite fifty. If you would arrive by ten, we would be very grateful.",
      "ok": [
       8,
       17,
       28
      ],
      "notes": {
       "19": "Это второе *had* — глагол «иметь» (had more space). Вместо if стоит первое *Had*.",
       "33": "*would invite* — результат во второй части, это не замена if.",
       "36": "*If* — здесь if есть, его не прятали: If you would arrive — вежливая просьба."
      },
      "why": "Вместо *if* стоят *Should* (если вдруг), *Had* (3-й тип) и *Were* (2-й тип) в начале предложений. *If you would arrive…* — обычное if с вежливой просьбой."
     }
    }
   ]
  }
 ]
};
