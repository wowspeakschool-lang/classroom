/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-causative-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Causative (have something done)",
 "title": "have something done: I'm having my car repaired",
 "memo": {
  "rule": "*have + что + V3* — «мне (ему, нам) это сделали»: делает кто-то другой. Время показывает только *have* — его и меняем. Вместо have в разговоре часто говорят *get*.",
  "table": {
   "head": [
    "",
    "have в нужном времени",
    "Пример"
   ],
   "rows": [
    [
     "Present Continuous",
     "{b:am / is / are having}\n+ что + {o:V3}",
     "I'm {b:having} my car {o:repaired}.\nМне сейчас ремонтируют машину."
    ],
    [
     "Past Continuous",
     "{b:was / were having}\n+ что + {o:V3}",
     "We {b:were having} the kitchen {o:painted}.\nНам тогда красили кухню."
    ],
    [
     "Present Perfect",
     "{b:has / have had}\n+ что + {o:V3}",
     "She {b:has had} her hair {o:cut}.\nОна (только что) подстриглась."
    ],
    [
     "Past Perfect",
     "{b:had had}\n+ что + {o:V3}",
     "He {b:had had} his arm {o:X-rayed} before I came.\nЕму сделали рентген руки до моего прихода."
    ],
    [
     "Future Simple",
     "{b:will have}\n+ что + {o:V3}",
     "I {b:will have} my teeth {o:checked}.\nМне проверят зубы."
    ]
   ]
  },
  "tables": [
   {
    "title": "После других слов: to have, having, must have",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "need, want, would like…",
      "{b:to have}\n+ что + {o:V3}",
      "I need {b:to have} my eyes {o:tested}.\nМне нужно проверить зрение."
     ],
     [
      "like, hate, enjoy…",
      "{b:having}\n+ что + {o:V3}",
      "She hates {b:having} her photo {o:taken}.\nОна терпеть не может, когда её фотографируют."
     ],
     [
      "must, should, can…",
      "{b:have}\n+ что + {o:V3}",
      "You must {b:have} your arm {o:X-rayed}.\nТебе надо сделать рентген руки."
     ]
    ]
   },
   {
    "title": "get вместо have и «неприятность»",
    "head": [
     "",
     "Смысл",
     "Пример"
    ],
    "rows": [
     [
      "get",
      "то же, что have,\nтолько *разговорнее*",
      "I {b:got} my bike {o:fixed}.\nМне починили велосипед."
     ],
     [
      "неприятность",
      "с человеком *случилось*\n(он этого не заказывал)",
      "Dan {b:had} his phone {o:stolen}.\nУ Дэна украли телефон."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm having repaired my car.",
    "good": "I'm having my car repaired.",
    "why": "Сначала *что*, потом V3."
   },
   {
    "bad": "I need having my eyes tested.",
    "good": "I need to have my eyes tested.",
    "why": "После need — *to have*."
   },
   {
    "bad": "Dan had stolen his phone.",
    "good": "Dan had his phone stolen.",
    "why": "had stolen his phone — «он украл»; а у Дэна *украли*."
   }
  ],
  "remember": "Меняется только {b:have} (или {b:get}): having, had, has had, will have, to have. {o:V3} после предмета — всегда одна и та же.",
  "examples": [
   {
    "en": "We're having our roof repaired, so it's really noisy.",
    "ru": "Нам ремонтируют крышу, поэтому очень шумно."
   },
   {
    "en": "Dan had his bike stolen outside the hospital.",
    "ru": "У Дэна украли велосипед возле больницы."
   },
   {
    "en": "You should get that cut checked by a doctor.",
    "ru": "Тебе стоит показать этот порез врачу."
   },
   {
    "en": "I'll have the stitches taken out next week.",
    "ru": "Мне снимут швы на следующей неделе."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму have",
   "hint": "Посмотри на слова времени: right now / at the moment — am/is/are having; tomorrow, next week — will have; результат виден сейчас — have/has had; ещё раньше другого события в прошлом — had had.",
   "items": [
    {
     "q": "My arm still hurts, so tomorrow I ___ it X-rayed at the hospital.",
     "opts": [
      {
       "t": "will have",
       "ok": true,
       "why": "Tomorrow — будущее: *will have* + что + V3."
      },
      {
       "t": "have had",
       "why": "have had — уже сделано (Present Perfect). А здесь tomorrow — будущее: *will have*."
      },
      {
       "t": "was having",
       "why": "was having — в прошлом, в какой-то момент. А здесь tomorrow — будущее: *will have*."
      }
     ],
     "retry": {
      "q": "Our boiler is broken, so next week we ___ a new one fitted.",
      "opts": [
       {
        "t": "will have",
        "ok": true,
        "why": "Next week — будущее: *will have* + что + V3."
       },
       {
        "t": "have had",
        "why": "have had — уже сделано (Present Perfect). А здесь next week — будущее: *will have*."
       },
       {
        "t": "were having",
        "why": "were having — в прошлом, в какой-то момент. А здесь next week — будущее: *will have*."
       }
      ]
     }
    },
    {
     "q": "Sorry, I can't talk — I ___ my hair cut right now.",
     "opts": [
      {
       "t": "am having",
       "ok": true,
       "why": "Right now — прямо сейчас: *am having* + что + V3."
      },
      {
       "t": "have",
       "why": "have — обычно, регулярно. А здесь right now — сейчас: *am having*."
      },
      {
       "t": "am have",
       "why": "После am — форма на -ing: *am having*."
      }
     ],
     "retry": {
      "q": "We can't use the kitchen at the moment because we ___ it painted.",
      "opts": [
       {
        "t": "are having",
        "ok": true,
        "why": "At the moment — сейчас: *are having* + что + V3."
       },
       {
        "t": "have",
        "why": "have — обычно, регулярно. А здесь at the moment — сейчас: *are having*."
       },
       {
        "t": "are have",
        "why": "После are — форма на -ing: *are having*."
       }
      ]
     }
    },
    {
     "q": "Your teeth look great! ___ them whitened?",
     "opts": [
      {
       "t": "Have you had",
       "ok": true,
       "why": "Результат виден сейчас — Present Perfect: *Have you had* them whitened?"
      },
      {
       "t": "Have you have",
       "why": "После have you — третья форма had: *Have you had*…?"
      },
      {
       "t": "Has you had",
       "why": "С you — have, а не has: *Have you had*…?"
      }
     ],
     "retry": {
      "q": "Your bike looks brand new! ___ it repaired?",
      "opts": [
       {
        "t": "Have you had",
        "ok": true,
        "why": "Результат виден сейчас — Present Perfect: *Have you had* it repaired?"
       },
       {
        "t": "Have you have",
        "why": "После have you — третья форма had: *Have you had*…?"
       },
       {
        "t": "Has you had",
        "why": "С you — have, а не has: *Have you had*…?"
       }
      ]
     }
    },
    {
     "q": "When I saw Ann on Friday, she looked different — she ___ her hair cut.",
     "opts": [
      {
       "t": "had had",
       "ok": true,
       "why": "Подстриглась ещё раньше, чем я её увидел (в прошлом), — Past Perfect: *had had*."
      },
      {
       "t": "has had",
       "why": "Рассказ о прошлом (I saw, looked): то, что случилось ещё раньше, — *had had*."
      },
      {
       "t": "was having",
       "why": "was having — процесс в тот момент. А стрижка уже была готова: *had had*."
      }
     ],
     "retry": {
      "q": "When I got to the hospital, Dad ___ his arm X-rayed already.",
      "opts": [
       {
        "t": "had had",
        "ok": true,
        "why": "Сделали ещё раньше, чем я пришёл (в прошлом), — Past Perfect: *had had*."
       },
       {
        "t": "has had",
        "why": "Рассказ о прошлом (I got to): то, что случилось ещё раньше, — *had had*."
       },
       {
        "t": "was having",
        "why": "was having — процесс в тот момент. А рентген уже сделали (already): *had had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кому это сделали?",
   "hint": "Ищи have или get в любой форме, после которых идёт «что + V3»: had his car washed, is getting it fixed.",
   "items": [
    {
     "task": "Нажми на have/get (в любой форме), после которых стоит «что + V3».",
     "text": "Poor Jake! Last week he had his phone stolen on the bus. He has had a terrible week. Today he is getting the lock on his door changed, and tomorrow he will have an alarm fitted.",
     "ok": [
      5,
      21,
      32
     ],
     "notes": {
      "5": "had his phone stolen — у Джейка украли телефон (неприятность).",
      "21": "is getting the lock changed — ему меняют замок.",
      "32": "will have an alarm fitted — ему установят сигнализацию.",
      "14": "has had a terrible week — «у него была ужасная неделя»; после had нет «что + V3».",
      "13": "has — часть has had a terrible week; это не «кто-то сделал для него».",
      "8": "stolen — это V3; нажимать нужно на have/get перед предметом."
     },
     "why": "have/get + что + V3: had his phone stolen, is getting the lock changed, will have an alarm fitted. А has had a terrible week — просто «провёл ужасную неделю».",
     "retry": {
      "task": "Нажми на have/get (в любой форме), после которых стоит «что + V3».",
      "text": "Mia had a bad fall last month. At the hospital she had her leg put in plaster. Now she is having it checked every week, and soon she will get the plaster taken off.",
      "ok": [
       11,
       20,
       29
      ],
      "notes": {
       "11": "had her leg put in plaster — ей наложили гипс.",
       "20": "is having it checked — ей проверяют ногу.",
       "29": "will get the plaster taken off — ей снимут гипс.",
       "1": "had a bad fall — «сильно упала»; после had нет «что + V3».",
       "14": "put — это V3; нажимать нужно на have/get перед предметом."
      },
      "why": "have/get + что + V3: had her leg put in plaster, is having it checked, will get the plaster taken off. А had a bad fall — просто «упала»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь have в нужное время",
   "say": "Впиши have в нужной форме (одно-два слова).",
   "hint": "Меняется только have: сейчас — am/is/are having, в тот момент в прошлом — was/were having, за период до сейчас — have/has had, в будущем — will have. V3 уже стоит.",
   "items": [
    {
     "q": "At the moment we ___ (have) the roof repaired, so it's very noisy.",
     "answers": [
      "are having",
      "'re having"
     ],
     "why": "At the moment — сейчас: *are having* the roof repaired.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "have — обычно, регулярно. А здесь at the moment — сейчас: *are having*."
      },
      {
       "a": [
        "are have"
       ],
       "why": "После are — форма на -ing: *are having*."
      }
     ],
     "other": "Впиши are и have с -ing.",
     "retry": {
      "q": "Mum can't answer her phone — she ___ (have) her eyes tested.",
      "answers": [
       "is having",
       "'s having"
      ],
      "why": "Сейчас, в эту минуту: *is having* her eyes tested.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "has — обычно, регулярно. А мама занята прямо сейчас: *is having*."
       },
       {
        "a": [
         "is have"
        ],
        "why": "После is — форма на -ing: *is having*."
       }
      ],
      "other": "Впиши is и have с -ing."
     }
    },
    {
     "q": "I ___ (have) my hair cut three times this year!",
     "answers": [
      "have had",
      "'ve had"
     ],
     "why": "This year — период ещё идёт: Present Perfect *have had*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "had — просто прошлое. А this year ещё не закончился: *have had*."
      },
      {
       "a": [
        "have have"
       ],
       "why": "После have — третья форма had: *have had*."
      }
     ],
     "other": "Впиши have и третью форму have.",
     "retry": {
      "q": "Our neighbours ___ (have) their car stolen twice this year.",
      "answers": [
       "have had",
       "'ve had"
      ],
      "why": "This year — период ещё идёт: Present Perfect *have had*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "had — просто прошлое. А this year ещё не закончился: *have had*."
       },
       {
        "a": [
         "has had"
        ],
        "why": "Neighbours — много, поэтому *have* had, не has."
       }
      ],
      "other": "Впиши have и третью форму have."
     }
    },
    {
     "q": "Don't worry — the doctor says you ___ (have) the plaster taken off in a month.",
     "answers": [
      "will have",
      "'ll have"
     ],
     "why": "In a month — будущее: *will have* the plaster taken off.",
     "wrong": [
      {
       "a": [
        "will having"
       ],
       "why": "После will — have без -ing: *will have*."
      },
      {
       "a": [
        "have had"
       ],
       "why": "have had — уже сделано. А in a month — будущее: *will have*."
      }
     ],
     "other": "Впиши will и have.",
     "retry": {
      "q": "I think we ___ (have) solar panels put on the roof next year.",
      "answers": [
       "will have",
       "'ll have"
      ],
      "why": "Next year — будущее: *will have* solar panels put on.",
      "wrong": [
       {
        "a": [
         "will having"
        ],
        "why": "После will — have без -ing: *will have*."
       },
       {
        "a": [
         "have had"
        ],
        "why": "have had — уже сделано. А next year — будущее: *will have*."
       }
      ],
      "other": "Впиши will и have."
     }
    },
    {
     "q": "When the storm started, we ___ (have) our fence repaired.",
     "answers": [
      "were having"
     ],
     "why": "В тот момент в прошлом шёл процесс — Past Continuous: *were having*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "had — просто «сделали». А здесь процесс в тот момент, когда началась буря: *were having*."
      },
      {
       "a": [
        "was having"
       ],
       "why": "We — *were* having."
      }
     ],
     "other": "Впиши were и have с -ing.",
     "retry": {
      "q": "When I phoned Gran, she ___ (have) her hair done.",
      "answers": [
       "was having"
      ],
      "why": "В тот момент в прошлом шёл процесс — Past Continuous: *was having*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "had — просто «сделали». А здесь процесс в тот момент, когда я позвонил: *was having*."
       },
       {
        "a": [
         "were having"
        ],
        "why": "She — *was* having."
       }
      ],
      "other": "Впиши was и have с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "get вместо have",
   "hint": "get + что + V3 = have + что + V3, только разговорнее. get меняется так же: get, got, getting.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт встречает Сэма после выходных.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, what happened to your arm?"
      },
      {
       "who": 1,
       "t": "I fell off my bike. I had to ___ it put in plaster.",
       "opts": [
        {
         "t": "get",
         "ok": true,
         "why": "После had to — начальная форма: *get* it put in plaster."
        },
        {
         "t": "got",
         "why": "После had to — начальная форма *get*, не got."
        },
        {
         "t": "getting",
         "why": "После had to — начальная форма *get*, не getting."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! And what about your bike?"
      },
      {
       "who": 1,
       "t": "It was badly damaged, but I ___ it fixed yesterday.",
       "opts": [
        {
         "t": "got",
         "ok": true,
         "why": "Yesterday — прошлое: *got* it fixed."
        },
        {
         "t": "get",
         "why": "Yesterday — прошлое, нужно *got*."
        },
        {
         "t": "getting",
         "why": "Yesterday, законченное действие — *got*, не getting."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. I really need to ___ my brakes checked too.",
       "opts": [
        {
         "t": "get",
         "ok": true,
         "why": "После need to — начальная форма: *get* my brakes checked."
        },
        {
         "t": "getting",
         "why": "После need to — начальная форма *get*."
        },
        {
         "t": "got",
         "why": "После need to — начальная форма *get*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Do it soon! Bad brakes are dangerous."
      }
     ],
     "why": "get + что + V3 = have + что + V3. get меняется по временам: had to get, got, need to get.",
     "retry": {
      "names": [
       "Lily",
       "Ben"
      ],
      "scene": "Лили и Бен болтают на перемене.",
      "lines": [
       {
        "who": 1,
        "t": "Your phone looks new!"
       },
       {
        "who": 0,
        "t": "The screen was broken, so I ___ it repaired last week.",
        "opts": [
         {
          "t": "got",
          "ok": true,
          "why": "Last week — прошлое: *got* it repaired."
         },
         {
          "t": "get",
          "why": "Last week — прошлое, нужно *got*."
         },
         {
          "t": "getting",
          "why": "Last week, законченное действие — *got*, не getting."
         }
        ]
       },
       {
        "who": 1,
        "t": "Where? I'm ___ my laptop fixed at the moment, but it's taking ages.",
        "opts": [
         {
          "t": "getting",
          "ok": true,
          "why": "После I'm — форма на -ing: I'm *getting* my laptop fixed."
         },
         {
          "t": "get",
          "why": "После I'm — форма на -ing: *getting*."
         },
         {
          "t": "got",
          "why": "После I'm — форма на -ing: *getting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Try the shop on Hill Street. You can ___ things done there in a day.",
        "opts": [
         {
          "t": "get",
          "ok": true,
          "why": "После can — начальная форма: *get* things done."
         },
         {
          "t": "got",
          "why": "После can — начальная форма *get*."
         },
         {
          "t": "getting",
          "why": "После can — начальная форма *get*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks, I will!"
       }
      ],
      "why": "get + что + V3 = have + что + V3. get меняется по временам: got, am getting, can get."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши с have",
   "say": "Напиши предложение целиком.",
   "hint": "Кто заказал (или с кем случилось) + have в том же времени + что + V3.",
   "items": [
    {
     "src": "A mechanic is repairing our car at the moment.",
     "task": "Перепиши: начни с We… и используй have + что + V3. at the moment оставь.",
     "answers": [
      "We are having our car repaired at the moment.",
      "We're having our car repaired at the moment."
     ],
     "why": "Сейчас — Present Continuous: We *are having* our car *repaired*.",
     "wrong": [
      {
       "a": [
        "We are having repaired our car at the moment."
       ],
       "why": "Порядок: *have + что + V3*. Предмет стоит между have и V3: are having *our car repaired*."
      },
      {
       "a": [
        "We have our car repaired at the moment."
       ],
       "why": "have — обычно. А at the moment — сейчас: *are having*."
      },
      {
       "a": [
        "We are repairing our car at the moment."
       ],
       "why": "Так получается, что человек сделал это *сам*. А здесь — сделали *для него* (или с ним случилось): We *are having* our car *repaired*."
      }
     ],
     "other": "Начни с We are having our car…",
     "retry": {
      "src": "Some painters are painting our flat this week.",
      "task": "Перепиши: начни с We… и используй have + что + V3. this week оставь.",
      "answers": [
       "We are having our flat painted this week.",
       "We're having our flat painted this week."
      ],
      "why": "Сейчас, на этой неделе — Present Continuous: We *are having* our flat *painted*.",
      "wrong": [
       {
        "a": [
         "We are having painted our flat this week."
        ],
        "why": "Порядок: *have + что + V3*. Предмет стоит между have и V3: are having *our flat painted*."
       },
       {
        "a": [
         "We have our flat painted this week."
        ],
        "why": "have — обычно. А this week, сейчас — *are having*."
       },
       {
        "a": [
         "We are painting our flat this week."
        ],
        "why": "Так получается, что человек сделал это *сам*. А здесь — сделали *для него* (или с ним случилось): We *are having* our flat *painted*."
       }
      ],
      "other": "Начни с We are having our flat…"
     }
    },
    {
     "src": "Someone has stolen Ann's bag.",
     "task": "Перепиши о неприятности: начни с Ann… Время сохрани.",
     "answers": [
      "Ann has had her bag stolen.",
      "Ann's had her bag stolen."
     ],
     "why": "has stolen → *has had* her bag *stolen*: у Энн украли сумку.",
     "wrong": [
      {
       "a": [
        "Ann has stolen her bag."
       ],
       "why": "Так выходит, что Энн *сама украла* сумку. Нужно: Ann *has had* her bag *stolen*."
      },
      {
       "a": [
        "Ann had her bag stolen."
       ],
       "why": "Время сохраняем: has stolen → *has had* her bag stolen."
      },
      {
       "a": [
        "Ann has had stolen her bag."
       ],
       "why": "Порядок: *have + что + V3*. Предмет стоит между have и V3: has had *her bag stolen*."
      }
     ],
     "other": "Начни с Ann has had her bag…",
     "retry": {
      "src": "Someone has broken into Mr Brown's car.",
      "task": "Перепиши о неприятности: начни с Mr Brown… Время сохрани.",
      "answers": [
       "Mr Brown has had his car broken into.",
       "Mr Brown's had his car broken into."
      ],
      "why": "has broken into → *has had* his car *broken into*: к мистеру Брауну залезли в машину.",
      "wrong": [
       {
        "a": [
         "Mr Brown has broken into his car."
        ],
        "why": "Так выходит, что мистер Браун *сам взломал* машину. Нужно: *has had* his car *broken into*."
       },
       {
        "a": [
         "Mr Brown had his car broken into."
        ],
        "why": "Время сохраняем: has broken → *has had* his car broken into."
       },
       {
        "a": [
         "Mr Brown has had broken into his car."
        ],
        "why": "Порядок: *have + что + V3*. Предмет стоит между have и V3: has had *his car broken into*."
       }
      ],
      "other": "Начни с Mr Brown has had his car…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "have + что + V3 — делает кто-то другой. have + V3 + что (has painted the fence) — человек сделал сам. После need/want — to have, после like/hate — having, после must/should — have.",
   "items": [
    {
     "q": "Где человек сделал это САМ, а не кто-то для него?",
     "cards": [
      {
       "t": "She has had her nails painted.",
       "why": "has had her nails painted — ей сделали маникюр."
      },
      {
       "t": "He is having his tooth filled.",
       "why": "is having his tooth filled — ему пломбируют зуб."
      },
      {
       "t": "We will have the carpet cleaned.",
       "why": "will have the carpet cleaned — нам почистят ковёр."
      },
      {
       "t": "I have painted my nails.",
       "ok": true,
       "why": "have painted my nails — я накрасила ногти *сама*. Остальные: что-то сделали для человека."
      }
     ],
     "why": "have/has + V3 + что — сделал сам. have + что + V3 — сделали для него.",
     "retry": {
      "q": "Где человек сделал это САМ, а не кто-то для него?",
      "cards": [
       {
        "t": "They had the house cleaned.",
        "why": "had the house cleaned — им убрали дом."
       },
       {
        "t": "She has cleaned the house.",
        "ok": true,
        "why": "has cleaned the house — она убрала дом *сама*. Остальные: что-то сделали для человека."
       },
       {
        "t": "I'm having my coat cleaned.",
        "why": "I'm having my coat cleaned — мне чистят пальто."
       },
       {
        "t": "He will get his car washed.",
        "why": "will get his car washed — ему помоют машину."
       }
      ],
      "why": "have/has + V3 + что — сделал сам. have + что + V3 — сделали для него."
     }
    },
    {
     "q": "Где ошибка в форме have?",
     "cards": [
      {
       "t": "I want to have my hair cut.",
       "why": "want + to have — верно."
      },
      {
       "t": "She likes having her nails done.",
       "why": "like + having — верно."
      },
      {
       "t": "He needs having his car repaired.",
       "ok": true,
       "why": "После need — *to have*: He needs *to have* his car repaired. Остальные — без ошибок."
      },
      {
       "t": "You must have your eyes tested.",
       "why": "must + have — верно."
      }
     ],
     "why": "need/want/would like + to have; like/hate + having; must/should/can + have.",
     "retry": {
      "q": "Где ошибка в форме have?",
      "cards": [
       {
        "t": "We must to have the roof fixed.",
        "ok": true,
        "why": "После must — have без to: We must *have* the roof fixed. Остальные — без ошибок."
       },
       {
        "t": "I'd like to have my photo taken.",
        "why": "would like + to have — верно."
       },
       {
        "t": "He hates having his hair cut.",
        "why": "hate + having — верно."
       },
       {
        "t": "You should get your bike checked.",
        "why": "should + get — верно."
       }
      ],
      "why": "need/want/would like + to have; like/hate + having; must/should/can + have."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "have/get в нужной форме + что + V3. После need, would like — to have; после must, can — have.",
   "items": [
    {
     "s": "We are having our windows clean tomorrow.",
     "bad": 5,
     "fix": [
      "cleaned"
     ],
     "why": "После предмета — *V3* (3-я форма), она не меняется: our windows *cleaned*.",
     "wrong": [
      {
       "a": [
        "cleaning",
        "cleans"
       ],
       "why": "После предмета — *V3* (3-я форма), она не меняется: *cleaned*."
      }
     ],
     "pick": {
      "2": "are having — на месте: это договорённость на завтра."
     },
     "retry": {
      "s": "She is having her eyes test right now.",
      "bad": 5,
      "fix": [
       "tested"
      ],
      "why": "После предмета — *V3* (3-я форма), она не меняется: her eyes *tested*.",
      "wrong": [
       {
        "a": [
         "testing",
         "tests"
        ],
        "why": "После предмета — *V3* (3-я форма), она не меняется: *tested*."
       }
      ],
      "pick": {
       "2": "is having — на месте: right now."
      }
     }
    },
    {
     "s": "I need having my bike repaired before the race.",
     "bad": 2,
     "fix": [
      "to have"
     ],
     "why": "После need — *to have*: I need *to have* my bike repaired.",
     "wrong": [
      {
       "a": [
        "have",
        "had"
       ],
       "why": "После need — *to have* (с to)."
      }
     ],
     "pick": {
      "5": "repaired — на месте: V3 после предмета."
     },
     "retry": {
      "s": "I would like having my portrait painted.",
      "bad": 3,
      "fix": [
       "to have"
      ],
      "why": "После would like — *to have*: I would like *to have* my portrait painted.",
      "wrong": [
       {
        "a": [
         "have",
         "had"
        ],
        "why": "После would like — *to have* (с to)."
       }
      ],
      "pick": {
       "6": "painted — на месте: V3 после предмета."
      }
     }
    },
    {
     "s": "Yesterday Ben has his wallet stolen at the station.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "Yesterday — прошлое: Ben *had* his wallet stolen.",
     "wrong": [
      {
       "a": [
        "have",
        "having"
       ],
       "why": "Yesterday — прошлое: *had*."
      }
     ],
     "pick": {
      "5": "stolen — на месте: V3 после предмета."
     },
     "retry": {
      "s": "Last summer my aunt has her bag stolen on holiday.",
      "bad": 4,
      "fix": [
       "had"
      ],
      "why": "Last summer — прошлое: my aunt *had* her bag stolen.",
      "wrong": [
       {
        "a": [
         "have",
         "having"
        ],
        "why": "Last summer — прошлое: *had*."
       }
      ],
      "pick": {
       "7": "stolen — на месте: V3 после предмета."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Кто это сделал?",
   "hint": "have/get + что + V3 — делает кто-то другой (мастер, врач, вор). Сам человек этого не делал.",
   "items": [
    {
     "q": "Верно ли понят смысл предложения?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Tom had his bike stolen. → Tom stole a bike.",
       "ok": false,
       "why": "Это *у Тома* украли велосипед. «Том украл» было бы Tom stole a bike.",
       "brief": "У Тома украли."
      },
      {
       "s": "I'm having my car washed. → Someone is washing my car for me.",
       "ok": true,
       "why": "Верно: машину моет кто-то другой.",
       "brief": "Моет кто-то другой."
      },
      {
       "s": "She has had her hair dyed. → She dyed her hair herself.",
       "ok": false,
       "why": "Её покрасили в салоне, а не она сама. Сама — She has dyed her hair.",
       "brief": "Покрасил мастер."
      },
      {
       "s": "We'll get the TV repaired. → Someone will repair our TV.",
       "ok": true,
       "why": "Верно: телевизор починит мастер.",
       "brief": "Починит мастер."
      },
      {
       "s": "Ann had her window broken in the storm. → Ann planned this.",
       "ok": false,
       "why": "Это неприятность: окно разбило бурей, Энн этого не заказывала.",
       "brief": "Это неприятность."
      }
     ],
     "why": "have/get + что + V3: делает *кто-то другой*; о неприятности — с человеком это *случилось*.",
     "retry": {
      "q": "Верно ли понят смысл предложения?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Jack had his phone stolen. → Somebody took Jack's phone.",
        "ok": true,
        "why": "Верно: у Джека украли телефон.",
        "brief": "У Джека украли."
       },
       {
        "s": "My parents are having the house painted. → My parents are painting the house themselves.",
        "ok": false,
        "why": "Дом красят маляры, а не родители. Сами — My parents are painting the house.",
        "brief": "Красят маляры."
       },
       {
        "s": "I've had my eyes tested. → A specialist has tested my eyes.",
        "ok": true,
        "why": "Верно: зрение проверил специалист.",
        "brief": "Проверил специалист."
       },
       {
        "s": "Kate got her ears pierced. → Kate pierced her own ears.",
        "ok": false,
        "why": "Уши Кейт проколол мастер. got + что + V3 — сделали для неё.",
        "brief": "Проколол мастер."
       },
       {
        "s": "Gran will have new windows fitted. → Workers will fit new windows for her.",
        "ok": true,
        "why": "Верно: окна установят рабочие.",
        "brief": "Установят рабочие."
       }
      ],
      "why": "have/get + что + V3: делает *кто-то другой*; о неприятности — с человеком это *случилось*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "После need — to have; потом что; в конце V3. Время показывает только have.",
   "items": [
    {
     "ru": "Тебе нужно сделать рентген руки.",
     "words": [
      "You",
      "need",
      "to",
      "have",
      "your",
      "arm",
      "X-rayed."
     ],
     "extra": [
      "X-raying"
     ],
     "answer": "You need to have your arm X-rayed.",
     "alt": [],
     "why": "need + *to have* + что + V3.",
     "wrong": [],
     "extraWhy": {
      "X-raying": "В конце — V3 X-rayed; X-raying здесь лишнее."
     },
     "other": "Начни с You need to have…",
     "retry": {
      "ru": "Мне нужно проверить зрение.",
      "words": [
       "I",
       "need",
       "to",
       "have",
       "my",
       "eyes",
       "tested."
      ],
      "extra": [
       "testing"
      ],
      "answer": "I need to have my eyes tested.",
      "alt": [],
      "why": "need + *to have* + что + V3.",
      "wrong": [],
      "extraWhy": {
       "testing": "В конце — V3 tested; testing здесь лишнее."
      },
      "other": "Начни с I need to have…"
     }
    },
    {
     "ru": "Нам сейчас ремонтируют крышу.",
     "words": [
      "We",
      "are",
      "having",
      "our",
      "roof",
      "repaired."
     ],
     "extra": [
      "repairing"
     ],
     "answer": "We are having our roof repaired.",
     "alt": [],
     "why": "Сейчас — *are having* + что + V3.",
     "wrong": [],
     "extraWhy": {
      "repairing": "В конце — V3 repaired; repairing здесь лишнее."
     },
     "other": "Начни с We are having…",
     "retry": {
      "ru": "Им сейчас красят дом.",
      "words": [
       "They",
       "are",
       "having",
       "their",
       "house",
       "painted."
      ],
      "extra": [
       "painting"
      ],
      "answer": "They are having their house painted.",
      "alt": [],
      "why": "Сейчас — *are having* + что + V3.",
      "wrong": [],
      "extraWhy": {
       "painting": "В конце — V3 painted; painting здесь лишнее."
      },
      "other": "Начни с They are having…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось?",
   "say": "Соедини ситуацию и предложение с have.",
   "hint": "Посмотри на время и на смысл: сейчас — are having, уже — has had, в будущем — will have, неприятность — had … stolen.",
   "items": [
    {
     "pairs": [
      {
       "l": "My hair is far too long.",
       "r": "I need to have it cut.",
       "why": "Волосы длинные — надо подстричься."
      },
      {
       "l": "A thief took Dan's bike yesterday.",
       "r": "Dan had his bike stolen.",
       "why": "У Дэна украли велосипед — неприятность, прошлое."
      },
      {
       "l": "The mechanic is working on our car right now.",
       "r": "We're having our car repaired.",
       "why": "Прямо сейчас — are having."
      },
      {
       "l": "The dentist will check my teeth tomorrow.",
       "r": "I'll have my teeth checked.",
       "why": "Завтра — will have."
      },
      {
       "l": "The hairdresser has just dyed Mum's hair.",
       "r": "Mum has had her hair dyed.",
       "why": "Только что — has had."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My eyesight is getting worse.",
        "r": "I should have my eyes tested.",
        "why": "Зрение портится — стоит проверить."
       },
       {
        "l": "Burglars broke into Gran's house last night.",
        "r": "Gran had her house broken into.",
        "why": "К бабушке залезли воры — неприятность, прошлое."
       },
       {
        "l": "Painters are working in our kitchen at the moment.",
        "r": "We're having our kitchen painted.",
        "why": "Сейчас — are having."
       },
       {
        "l": "A nurse will take out my stitches next week.",
        "r": "I'll have my stitches taken out.",
        "why": "На следующей неделе — will have."
       },
       {
        "l": "The hairdresser has just cut Emma's hair.",
        "r": "Emma has had her hair cut.",
        "why": "Только что — has had."
       }
      ]
     }
    }
   ]
  }
 ]
};
