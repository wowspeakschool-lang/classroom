/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-conditional-2-were",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I were you…; If he were here…",
 "memo": {
  "rule": "Во 2-м типе («если бы») *be* после *if* — в прошедшем: с I / he / she / it можно {b:were} или {o:was}, с you / we / they — только {b:were}. Совет «на твоём месте я бы…» — {p:If I were you, I'd…}",
  "table": {
   "head": [
    "Кто",
    "После if",
    "Пример"
   ],
   "rows": [
    [
     "I / he / she / it",
     "{b:were}\nили {o:was}",
     "If she {b:were} older, she could vote.\nЕсли бы она была старше, она могла бы голосовать."
    ],
    [
     "you / we / they",
     "только {b:were}",
     "If they {b:were} here, they'd help.\nЕсли бы они были здесь, они бы помогли."
    ],
    [
     "официальная речь",
     "только {b:were}",
     "If the hall {b:were} bigger, we could invite more guests.\nЕсли бы зал был больше, мы могли бы пригласить больше гостей."
    ]
   ]
  },
  "tables": [
   {
    "title": "Совет: If I were you",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:+}",
      "{p:If I were you}, I'd apply for the job.\nНа твоём месте я бы подал заявку на эту работу."
     ],
     [
      "{r:−}",
      "{p:If I were you}, I {r:wouldn't} worry.\nНа твоём месте я бы не волновался."
     ],
     [
      "в конце",
      "I'd see a doctor {p:if I were you}.\nНа твоём месте я бы сходил к врачу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If you was here, you'd understand.",
    "good": "If you were here, you'd understand.",
    "why": "С you / we / they — только *were*."
   },
   {
    "bad": "If I am you, I would go.",
    "good": "If I were you, I would go.",
    "why": "«На твоём месте» — If I *were* you."
   },
   {
    "bad": "If I were you, I will apply.",
    "good": "If I were you, I would apply.",
    "why": "Во второй части — *would* (I'd), не will."
   }
  ],
  "remember": "Совет «на твоём месте» — устойчивая фраза {p:If I were you}, дальше {p:I'd / I wouldn't} + глагол.",
  "note": "Во второй части — would / could / might + глагол. I'd = I would, wouldn't = would not. Если фраза в конце — запятая не нужна.",
  "examples": [
   {
    "en": "If I were you, I would take a gap year.",
    "ru": "На твоём месте я бы взял год перерыва перед университетом."
   },
   {
    "en": "If my brother were here, he would know what to do.",
    "ru": "Если бы мой брат был здесь, он бы знал, что делать."
   },
   {
    "en": "If it was warmer, we could have lunch outside.",
    "ru": "Если бы было теплее, мы могли бы пообедать на улице."
   },
   {
    "en": "If you were more careful, you wouldn't make so many mistakes.",
    "ru": "Если бы ты был внимательнее, ты бы не делал столько ошибок."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "После if во 2-м типе: you / we / they — только *were*. Во второй части — *would* + глагол. Совет — If I were you.",
   "items": [
    {
     "q": "If you ___ in my place, what would you do?",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "С *you* после if во 2-м типе — только *were*."
      },
      {
       "t": "was",
       "why": "*was* можно только с I / he / she / it. С you — *were*."
      },
      {
       "t": "are",
       "why": "*are* — настоящее, так говорят в 1-м типе. Здесь would — нужно *were*."
      }
     ],
     "retry": {
      "q": "If we ___ older, we could drive a car.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "С *we* после if во 2-м типе — только *were*."
       },
       {
        "t": "was",
        "why": "*was* можно только с I / he / she / it. С we — *were*."
       },
       {
        "t": "are",
        "why": "*are* — настоящее, так говорят в 1-м типе. Здесь could — нужно *were*."
       }
      ]
     }
    },
    {
     "q": "If I were you, I ___ to the teacher about it.",
     "opts": [
      {
       "t": "would talk",
       "ok": true,
       "why": "Совет: If I were you, I *would talk*."
      },
      {
       "t": "will talk",
       "why": "*will* — реальное будущее. После If I were you — *would talk*."
      },
      {
       "t": "talk",
       "why": "Во второй части нужно *would* + глагол: *would talk*."
      }
     ],
     "retry": {
      "q": "If I were you, I ___ that jacket. It's far too expensive!",
      "opts": [
       {
        "t": "wouldn't buy",
        "ok": true,
        "why": "Совет «я бы не покупал» — If I were you, I *wouldn't buy*."
       },
       {
        "t": "won't buy",
        "why": "*won't* — реальное будущее. После If I were you — *wouldn't buy*."
       },
       {
        "t": "don't buy",
        "why": "Во второй части нужно *wouldn't* + глагол: *wouldn't buy*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — совет другу?",
     "opts": [
      {
       "t": "If I were you, I'd revise for the test tonight.",
       "ok": true,
       "why": "*If I were you, I'd…* — «на твоём месте я бы…» — это совет."
      },
      {
       "t": "If I were a teacher, I'd give less homework.",
       "why": "Это мечта о себе: «если бы я был учителем». Совет начинается с *If I were you*."
      },
      {
       "t": "If I'm free tonight, I'll help you.",
       "why": "Это обещание о реальном будущем (1-й тип). Совет — *If I were you, I'd…*"
      }
     ],
     "retry": {
      "q": "Какое предложение — совет другу?",
      "opts": [
       {
        "t": "I wouldn't stay up so late if I were you.",
        "ok": true,
        "why": "*…if I were you* — «на твоём месте я бы не…» — это совет."
       },
       {
        "t": "If I were rich, I wouldn't work.",
        "why": "Это мечта о себе: «если бы я был богат». Совет — *if I were you*."
       },
       {
        "t": "If it's late, I won't call you.",
        "why": "Это реальное условие (1-й тип). Совет — *if I were you*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "*was* после if можно только с I / he / she / it. С you / we / they — только *were*.",
   "items": [
    {
     "q": "Четыре предложения верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "If she were taller, she could join the basketball team.",
       "why": "Верно: she + were."
      },
      {
       "t": "If he was here, he'd help us.",
       "why": "Верно: с he можно и *was* (в разговоре)."
      },
      {
       "t": "If they was rich, they'd travel a lot.",
       "ok": true,
       "why": "Ошибка: с *they* — только *were*: If they were rich…"
      },
      {
       "t": "If I were you, I'd call her.",
       "why": "Верно: совет If I were you."
      },
      {
       "t": "If it were Saturday, I'd stay in bed.",
       "why": "Верно: it + were."
      }
     ],
     "why": "С I / he / she / it — were или was, с you / we / they — только were.",
     "retry": {
      "q": "Четыре предложения верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "If it was sunny, we'd go to the beach.",
        "why": "Верно: с it можно и *was* (в разговоре)."
       },
       {
        "t": "If you was my sister, you'd understand.",
        "ok": true,
        "why": "Ошибка: с *you* — только *were*: If you were my sister…"
       },
       {
        "t": "If I were older, I could get a part-time job.",
        "why": "Верно: I + were."
       },
       {
        "t": "If we were at home, we'd watch the match.",
        "why": "Верно: we + were."
       },
       {
        "t": "If my dad were here, he'd fix it.",
        "why": "Верно: he (my dad) + were."
       }
      ],
      "why": "С I / he / she / it — were или was, с you / we / they — только were."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "be после if: I / he / she / it — were или was; you / we / they — were. Во второй части — would + глагол.",
   "items": [
    {
     "q": "If my sister ___ (be) here, she would know what to do.",
     "answers": [
      "were",
      "was"
     ],
     "why": "С *she* (my sister) во 2-м типе — *were* (в разговоре можно was).",
     "wrong": [
      {
       "a": [
        "is",
        "be"
       ],
       "why": "*is* — настоящее (1-й тип). Здесь would — нужно *were* (или was)."
      },
      {
       "a": [
        "would be"
       ],
       "why": "would после if не ставят: If my sister *were* here."
      }
     ],
     "other": "If + she + were / was.",
     "retry": {
      "q": "If it ___ (be) warmer, we could have a picnic.",
      "answers": [
       "were",
       "was"
      ],
      "why": "С *it* во 2-м типе — *were* (в разговоре можно was).",
      "wrong": [
       {
        "a": [
         "is",
         "be"
        ],
        "why": "*is* — настоящее (1-й тип). Здесь could — нужно *were* (или was)."
       },
       {
        "a": [
         "would be"
        ],
        "why": "would после if не ставят: If it *were* warmer."
       }
      ],
      "other": "If + it + were / was."
     }
    },
    {
     "q": "If you ___ (be) more careful, you wouldn't make so many mistakes.",
     "answers": [
      "were"
     ],
     "why": "С *you* — только *were*: If you were.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "*was* — только с I / he / she / it. С you — *were*."
      },
      {
       "a": [
        "are",
        "be"
       ],
       "why": "*are* — настоящее (1-й тип). Здесь wouldn't — нужно *were*."
      },
      {
       "a": [
        "would be"
       ],
       "why": "would после if не ставят: If you *were*."
      }
     ],
     "other": "If + you + were.",
     "retry": {
      "q": "If we ___ (be) rich, we would buy a boat.",
      "answers": [
       "were"
      ],
      "why": "С *we* — только *were*: If we were.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "*was* — только с I / he / she / it. С we — *were*."
       },
       {
        "a": [
         "are",
         "be"
        ],
        "why": "*are* — настоящее (1-й тип). Здесь would — нужно *were*."
       },
       {
        "a": [
         "would be"
        ],
        "why": "would после if не ставят: If we *were*."
       }
      ],
      "other": "If + we + were."
     }
    },
    {
     "q": "If I were you, I ___ (not / worry) about the interview.",
     "answers": [
      "wouldn't worry",
      "would not worry"
     ],
     "why": "Совет «я бы не волновался» — *wouldn't worry*.",
     "wrong": [
      {
       "a": [
        "won't worry",
        "will not worry"
       ],
       "why": "*won't* — реальное будущее. После If I were you — *wouldn't worry*."
      },
      {
       "a": [
        "don't worry",
        "didn't worry"
       ],
       "why": "Во второй части — *wouldn't* + глагол: wouldn't worry."
      }
     ],
     "other": "If I were you, I wouldn't + глагол.",
     "retry": {
      "q": "If I were you, I ___ (take) an umbrella.",
      "answers": [
       "would take",
       "'d take"
      ],
      "why": "Совет «я бы взял» — *would take*.",
      "wrong": [
       {
        "a": [
         "will take",
         "'ll take"
        ],
        "why": "*will* — реальное будущее. После If I were you — *would take*."
       },
       {
        "a": [
         "took",
         "take"
        ],
        "why": "Во второй части — *would* + глагол: would take."
       }
      ],
      "other": "If I were you, I would + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дай совет",
   "hint": "Совет — *If I were you, I'd…* С I после if можно were. Во второй части — would / wouldn't + глагол.",
   "items": [
    {
     "names": [
      "Ben",
      "Zoe"
     ],
     "scene": "Бен не может решить, что делать после школы, и советуется с Зоей.",
     "lines": [
      {
       "who": 0,
       "t": "I can't decide. Should I go to university or take a gap year?"
      },
      {
       "who": 1,
       "t": "Hmm. If I ___ you, I'd take a gap year.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Совет — *If I were you*."
        },
        {
         "t": "am",
         "why": "*am* — настоящее. «На твоём месте» — *If I were you*."
        },
        {
         "t": "will be",
         "why": "will после if не ставят. «На твоём месте» — *If I were you*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Why?"
      },
      {
       "who": 1,
       "t": "You could travel and work. If I ___ older, I'd do it myself!",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Воображаемое «если бы я была старше» — If I *were* older."
        },
        {
         "t": "am",
         "why": "*am* — настоящее. Это воображаемое — *were*."
        },
        {
         "t": "will be",
         "why": "will после if не ставят: If I *were* older."
        }
       ]
      },
      {
       "who": 0,
       "t": "But my parents ___ happy if I didn't go to university.",
       "opts": [
        {
         "t": "wouldn't be",
         "ok": true,
         "why": "Воображаемый результат — *wouldn't be* happy."
        },
        {
         "t": "won't be",
         "why": "*won't* — реальное будущее. Здесь if I didn't go — *wouldn't be*."
        },
        {
         "t": "aren't",
         "why": "Во второй части нужно *wouldn't* + be: wouldn't be."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, if I were you, I ___ to them first.",
       "opts": [
        {
         "t": "would talk",
         "ok": true,
         "why": "Совет: if I were you, I *would talk*."
        },
        {
         "t": "will talk",
         "why": "*will* — реальное будущее. После if I were you — *would talk*."
        },
        {
         "t": "talked",
         "why": "Во второй части нужно *would* + глагол: would talk."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, I'll do that tonight."
      }
     ],
     "why": "If I were you, I'd… — совет; would / wouldn't + глагол во второй части.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Лили хочет найти работу на лето и советуется с Максом.",
      "lines": [
       {
        "who": 0,
        "t": "I want a summer job, but I don't know where to start."
       },
       {
        "who": 1,
        "t": "If I ___ you, I'd ask at the café near school.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Совет — *If I were you*."
         },
         {
          "t": "am",
          "why": "*am* — настоящее. «На твоём месте» — *If I were you*."
         },
         {
          "t": "will be",
          "why": "will после if не ставят. «На твоём месте» — *If I were you*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. But they only take people who are eighteen or over."
       },
       {
        "who": 1,
        "t": "Oh. If you ___ eighteen, you'd get the job at once!",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "С *you* — только *were*: If you were."
         },
         {
          "t": "was",
          "why": "*was* — только с I / he / she / it. С you — *were*."
         },
         {
          "t": "are",
          "why": "*are* — настоящее. Ей не восемнадцать — воображаемое: *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about the bookshop? I ___ more if I worked there.",
        "opts": [
         {
          "t": "would read",
          "ok": true,
          "why": "Воображаемый результат — *would read*."
         },
         {
          "t": "will read",
          "why": "*will* — реальное будущее. Здесь if I worked — *would read*."
         },
         {
          "t": "read",
          "why": "Во второй части нужно *would* + глагол: would read."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha! If I were you, I ___ them today.",
        "opts": [
         {
          "t": "would call",
          "ok": true,
          "why": "Совет: if I were you, I *would call*."
         },
         {
          "t": "will call",
          "why": "*will* — реальное будущее. После if I were you — *would call*."
         },
         {
          "t": "called",
          "why": "Во второй части нужно *would* + глагол: would call."
         }
        ]
       },
       {
        "who": 0,
        "t": "I will!"
       }
      ],
      "why": "If I were you, I'd… — совет; с you — только were; would + глагол во второй части."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Проблема и совет",
   "hint": "Подбери к каждой проблеме подходящий совет по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a terrible toothache.",
       "r": "If I were you, I'd see a dentist.",
       "why": "Болит зуб — к стоматологу."
      },
      {
       "l": "I'm always tired in the morning.",
       "r": "If I were you, I'd go to bed earlier.",
       "why": "Устаёшь утром — ложись раньше."
      },
      {
       "l": "I want to work abroad one day.",
       "r": "If I were you, I'd learn another language.",
       "why": "Работа за границей — учи язык."
      },
      {
       "l": "My laptop is really slow.",
       "r": "If I were you, I'd save up for a new one.",
       "why": "Медленный ноутбук — копи на новый."
      },
      {
       "l": "I've got a job interview tomorrow.",
       "r": "If I were you, I'd prepare some answers tonight.",
       "why": "Собеседование завтра — подготовь ответы."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I can't understand the maths homework.",
        "r": "If I were you, I'd ask the teacher.",
        "why": "Не понимаешь задание — спроси учителя."
       },
       {
        "l": "I spend too much money on clothes.",
        "r": "If I were you, I wouldn't go shopping every weekend.",
        "why": "Тратишь много — не ходи по магазинам каждые выходные."
       },
       {
        "l": "I'd like to become a vet.",
        "r": "If I were you, I'd volunteer at an animal shelter.",
        "why": "Хочешь стать ветеринаром — помогай в приюте."
       },
       {
        "l": "My little brother keeps taking my things.",
        "r": "If I were you, I'd talk to your parents.",
        "why": "Брат берёт вещи — поговори с родителями."
       },
       {
        "l": "I feel nervous before exams.",
        "r": "If I were you, I'd start revising earlier.",
        "why": "Волнуешься перед экзаменами — начни повторять раньше."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи по-другому",
   "hint": "Совет should → If I were you, I'd… Факт «не здесь» → If … were here, … could / would.",
   "items": [
    {
     "src": "\"You should apply for the job,\" Kate told Tom.",
     "task": "Как Кейт скажет это через «на твоём месте»? Начни так: If I were you, …",
     "answers": [
      "If I were you, I would apply for the job.",
      "If I were you, I'd apply for the job."
     ],
     "why": "Совет «ты должен» → «на твоём месте я бы»: *If I were you, I would apply*.",
     "wrong": [
      {
       "a": [
        "If I were you, I will apply for the job.",
        "If I were you, I'll apply for the job."
       ],
       "why": "После If I were you — *would*, не will."
      },
      {
       "a": [
        "If I were you, you would apply for the job.",
        "If I were you, you should apply for the job."
       ],
       "why": "«На твоём месте *я* бы…» — во второй части *I*: I would apply."
      },
      {
       "a": [
        "If I am you, I would apply for the job.",
        "If I am you, I'd apply for the job."
       ],
       "why": "Совет — *If I were you*."
      }
     ],
     "other": "If I were you, I would apply for the job.",
     "retry": {
      "src": "\"You shouldn't eat so much sugar,\" Mum told Jack.",
      "task": "Как мама скажет это через «на твоём месте»? Начни так: If I were you, …",
      "answers": [
       "If I were you, I wouldn't eat so much sugar.",
       "If I were you, I would not eat so much sugar."
      ],
      "why": "«Тебе не следует» → «на твоём месте я бы не»: *If I were you, I wouldn't eat*.",
      "wrong": [
       {
        "a": [
         "If I were you, I won't eat so much sugar.",
         "If I were you, I will not eat so much sugar."
        ],
        "why": "После If I were you — *wouldn't*, не won't."
       },
       {
        "a": [
         "If I were you, you wouldn't eat so much sugar.",
         "If I were you, you shouldn't eat so much sugar."
        ],
        "why": "«На твоём месте *я* бы не…» — во второй части *I*: I wouldn't eat."
       },
       {
        "a": [
         "If I am you, I wouldn't eat so much sugar."
        ],
        "why": "Совет — *If I were you*."
       }
      ],
      "other": "If I were you, I wouldn't eat so much sugar."
     }
    },
    {
     "src": "Mark isn't here, so he can't help us.",
     "task": "Начни так: If Mark …",
     "answers": [
      "If Mark were here, he could help us.",
      "If Mark was here, he could help us.",
      "If Mark were here, he would help us.",
      "If Mark was here, he would help us.",
      "If Mark were here, he'd help us.",
      "If Mark was here, he'd help us."
     ],
     "why": "Его нет → *If Mark were here* (можно was); не может → *he could help*.",
     "wrong": [
      {
       "a": [
        "If Mark is here, he can help us.",
        "If Mark is here, he will help us.",
        "If Mark is here, he could help us."
       ],
       "why": "Это воображаемое — после if прошедшее: *If Mark were* here."
      },
      {
       "a": [
        "If Mark were here, he can help us.",
        "If Mark was here, he can help us.",
        "If Mark were here, he will help us."
       ],
       "why": "Во второй части — *could* (или would) + глагол."
      },
      {
       "a": [
        "If Mark weren't here, he couldn't help us.",
        "If Mark wasn't here, he couldn't help us."
       ],
       "why": "Нужен противоположный факт: его нет → «если бы *был*»: If Mark *were* here."
      }
     ],
     "other": "If Mark were here, he could help us.",
     "retry": {
      "src": "It isn't sunny, so we can't go to the beach.",
      "task": "Начни так: If it …",
      "answers": [
       "If it were sunny, we could go to the beach.",
       "If it was sunny, we could go to the beach.",
       "If it were sunny, we would go to the beach.",
       "If it was sunny, we would go to the beach.",
       "If it were sunny, we'd go to the beach.",
       "If it was sunny, we'd go to the beach."
      ],
      "why": "Солнца нет → *If it were sunny* (можно was); не можем → *we could go*.",
      "wrong": [
       {
        "a": [
         "If it is sunny, we can go to the beach.",
         "If it is sunny, we will go to the beach.",
         "If it is sunny, we could go to the beach."
        ],
        "why": "Это воображаемое — после if прошедшее: *If it were* sunny."
       },
       {
        "a": [
         "If it were sunny, we can go to the beach.",
         "If it was sunny, we can go to the beach.",
         "If it were sunny, we will go to the beach."
        ],
        "why": "Во второй части — *could* (или would) + глагол."
       },
       {
        "a": [
         "If it weren't sunny, we couldn't go to the beach.",
         "If it wasn't sunny, we couldn't go to the beach."
        ],
        "why": "Нужен противоположный факт: солнца нет → «если бы *было*»: If it *were* sunny."
       }
      ],
      "other": "If it were sunny, we could go to the beach."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "I / he / she / it — were или was; you / we / they — только were. Совет — If I were you. Во второй части — would.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If he was here, he would help us.",
       "ok": true,
       "why": "С he можно *was* (в разговоре) и were. Всё верно.",
       "brief": "he + was — можно."
      },
      {
       "s": "If they was at home, they'd answer the phone.",
       "ok": false,
       "why": "С they — только *were*: If they were at home…",
       "brief": "Нужно they were."
      },
      {
       "s": "If I were you, I'd buy the blue one.",
       "ok": true,
       "why": "Совет If I were you, I'd… Всё верно.",
       "brief": "Совет — верно."
      },
      {
       "s": "If I am you, I would go to the party.",
       "ok": false,
       "why": "«На твоём месте» — If I *were* you.",
       "brief": "Нужно If I were you."
      },
      {
       "s": "If she were older, she will get the job.",
       "ok": false,
       "why": "После If she were — *would* get.",
       "brief": "Нужно would get."
      },
      {
       "s": "If we were in London, we could see Big Ben.",
       "ok": true,
       "why": "we + were → could see. Всё верно.",
       "brief": "we + were — верно."
      }
     ],
     "why": "I / he / she / it — were или was; you / we / they — were; If I were you, I'd…; во второй части would / could.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If it was Sunday, I'd sleep till noon.",
        "ok": true,
        "why": "С it можно *was* (в разговоре) и were. Всё верно.",
        "brief": "it + was — можно."
       },
       {
        "s": "If you was taller, you could reach the shelf.",
        "ok": false,
        "why": "С you — только *were*: If you were taller…",
        "brief": "Нужно you were."
       },
       {
        "s": "I wouldn't worry if I were you.",
        "ok": true,
        "why": "Совет …if I were you. Всё верно.",
        "brief": "Совет — верно."
       },
       {
        "s": "If I were you, I will call her.",
        "ok": false,
        "why": "После If I were you — *would* call.",
        "brief": "Нужно would call."
       },
       {
        "s": "If we were older, we could vote.",
        "ok": true,
        "why": "we + were → could vote. Всё верно.",
        "brief": "we + were — верно."
       },
       {
        "s": "If my parents was here, they'd be proud.",
        "ok": false,
        "why": "my parents = they — только *were*.",
        "brief": "Нужно were."
       }
      ],
      "why": "I / he / she / it — were или was; you / we / they — were; If I were you, I'd…; во второй части would / could."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Совет: If I were you + I'd / I wouldn't… Одно слово лишнее.",
   "items": [
    {
     "ru": "На твоём месте я бы не волновался.",
     "words": [
      "if",
      "I",
      "were",
      "you",
      "I",
      "wouldn't",
      "worry"
     ],
     "answer": "If I were you, I wouldn't worry.",
     "alt": [
      "I wouldn't worry if I were you."
     ],
     "why": "Совет: *If I were you, I wouldn't* + глагол.",
     "extra": [
      "am"
     ],
     "extraWhy": {
      "am": "«На твоём месте» — *If I were you*, am не нужно."
     },
     "other": "If I were you + I wouldn't worry.",
     "retry": {
      "ru": "На твоём месте я бы подал заявку на эту стипендию.",
      "words": [
       "if",
       "I",
       "were",
       "you",
       "I",
       "would",
       "apply",
       "for",
       "the",
       "scholarship"
      ],
      "answer": "If I were you, I would apply for the scholarship.",
      "alt": [
       "I would apply for the scholarship if I were you."
      ],
      "why": "Совет: *If I were you, I would* + глагол.",
      "extra": [
       "am"
      ],
      "extraWhy": {
       "am": "«На твоём месте» — *If I were you*, am не нужно."
      },
      "other": "If I were you + I would apply for the scholarship."
     }
    },
    {
     "ru": "Если бы мой брат был здесь, он бы нам помог.",
     "words": [
      "if",
      "my",
      "brother",
      "were",
      "here",
      "he",
      "would",
      "help",
      "us"
     ],
     "answer": "If my brother were here, he would help us.",
     "why": "Воображаемое: *If my brother were here* → *he would help*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "Во 2-м типе — *would*, а не will."
     },
     "other": "If my brother were here + he would help us.",
     "retry": {
      "ru": "Если бы мы были богаты, мы бы купили лодку.",
      "words": [
       "if",
       "we",
       "were",
       "rich",
       "we",
       "would",
       "buy",
       "a",
       "boat"
      ],
      "answer": "If we were rich, we would buy a boat.",
      "alt": [
       "We would buy a boat if we were rich."
      ],
      "why": "Воображаемое: *If we were rich* → *we would buy*.",
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "С we — только *were*."
      },
      "other": "If we were rich + we would buy a boat."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "you / we / they — только were. «На твоём месте» — If I were you. Во второй части — would.",
   "items": [
    {
     "s": "If you was here, you'd love this place.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "С *you* — только *were*: If you were here.",
     "wrong": [
      {
       "a": [
        "are",
        "is"
       ],
       "why": "Это воображаемое — нужно прошедшее: *were*."
      }
     ],
     "pick": {
      "4": "*you'd love* — верно, результат 2-го типа.",
      "0": "*If* — верно."
     },
     "retry": {
      "s": "If we was older, we could vote.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "С *we* — только *were*: If we were older.",
      "wrong": [
       {
        "a": [
         "are",
         "is"
        ],
        "why": "Это воображаемое — нужно прошедшее: *were*."
       }
      ],
      "pick": {
       "5": "*could vote* — верно, результат 2-го типа.",
       "0": "*If* — верно."
      }
     }
    },
    {
     "s": "If I am you, I'd say sorry to her.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "«На твоём месте» — If I *were* you.",
     "wrong": [
      {
       "a": [
        "be",
        "will be"
       ],
       "why": "Это воображаемое — нужно прошедшее: If I *were* you."
      },
      {
       "a": [
        "was"
       ],
       "why": "«На твоём месте» — устойчивая фраза, в ней только *were*: If I were you."
      }
     ],
     "pick": {
      "4": "*I'd say* — верно, результат 2-го типа.",
      "3": "*you* — верно: If I were you."
     },
     "retry": {
      "s": "If I am you, I wouldn't go there alone.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "«На твоём месте» — If I *were* you.",
      "wrong": [
       {
        "a": [
         "be",
         "will be"
        ],
        "why": "Это воображаемое — нужно прошедшее: If I *were* you."
       },
       {
        "a": [
         "was"
        ],
        "why": "«На твоём месте» — устойчивая фраза, в ней только *were*: If I were you."
       }
      ],
      "pick": {
       "5": "*wouldn't go* — верно, результат 2-го типа.",
       "3": "*you* — верно: If I were you."
      }
     }
    },
    {
     "s": "If I were you, I will take the job.",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "После If I were you — *would* take.",
     "wrong": [
      {
       "a": [
        "shall",
        "can"
       ],
       "why": "Совет «на твоём месте я бы» — *would*."
      }
     ],
     "pick": {
      "2": "*were* — верно: If I were you.",
      "6": "*take* — верно: после would начальная форма."
     },
     "retry": {
      "s": "If she were here, she will know what to do.",
      "bad": 5,
      "fix": [
       "would"
      ],
      "why": "После If she were — *would* know.",
      "wrong": [
       {
        "a": [
         "shall",
         "can"
        ],
        "why": "Результат 2-го типа — *would* + глагол."
       }
      ],
      "pick": {
       "2": "*were* — верно, после if.",
       "6": "*know* — верно: после would начальная форма."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Только were",
   "hint": "С I / he / she / it можно и was. С you / we / they и с существительным во множественном числе — только were.",
   "items": [
    {
     "task": "Нажми на все *were*, вместо которых *нельзя* сказать was.",
     "text": "If my friends were here, we'd have a party. If Anna were here too, she'd bring a cake. If you were with us, you'd love it. If it were sunny, we could even go to the park.",
     "ok": [
      3,
      20
     ],
     "notes": {
      "11": "Anna = she — тут можно и *was*.",
      "28": "it — тут можно и *was*."
     },
     "why": "Только *were*: my friends (they), you. С she (Anna) и it можно were или was.",
     "retry": {
      "task": "Нажми на все *were*, вместо которых *нельзя* сказать was.",
      "text": "If we were older, we could go to the concert alone. If Dad were free, he'd drive us. If my cousins were in town, they'd come too. If I were sixteen, I'd buy the tickets myself!",
      "ok": [
       2,
       21
      ],
      "notes": {
       "13": "Dad = he — тут можно и *was*.",
       "29": "I — тут можно и *was*."
      },
      "why": "Только *were*: we, my cousins (they). С he (Dad) и I можно were или was."
     }
    }
   ]
  }
 ]
};
