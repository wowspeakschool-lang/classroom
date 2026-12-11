/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-questions",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported questions",
 "title": "Reported questions: asked if…, asked where I lived",
 "memo": {
  "rule": "Чужой вопрос пересказываем *как обычное предложение*: сначала кто, потом глагол. Без do / does / did и без «?».",
  "table": {
   "head": [
    "Спросили",
    "Пересказываем"
   ],
   "rows": [
    [
     "*да / нет:*\n\"{b:Is} the Wi-Fi working?\"",
     "He asked {p:if} the Wi-Fi {b:was} working.\nОн спросил, работает ли вайфай."
    ],
    [
     "*да / нет:*\n\"{b:Do} you have a charger?\"",
     "She asked {p:whether} I {b:had} a charger.\nОна спросила, есть ли у меня зарядка."
    ],
    [
     "*с where, what…:*\n\"{p:Where} {b:is} the lab?\"",
     "He asked {p:where} the lab {b:was}.\nОн спросил, где кабинет."
    ],
    [
     "*с where, what…:*\n\"{p:How} {b:does} the printer work?\"",
     "She asked {p:how} the printer {b:worked}.\nОна спросила, как работает принтер."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что пропадает",
    "head": [
     "Спросили",
     "Пересказываем"
    ],
    "rows": [
     [
      "\"{r:Well}, can you help me, {r:please}{r:?}\"",
      "She asked if I could help her.\nОна спросила, могу ли я ей помочь."
     ],
     [
      "\"{r:Oh}, where {r:do} you live{r:?}\"",
      "He asked where I lived.\nОн спросил, где я живу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He asked where was the lab.",
    "good": "He asked where the lab was.",
    "why": "Сначала кто / что, потом глагол."
   },
   {
    "bad": "She asked do I have a charger.",
    "good": "She asked if I had a charger.",
    "why": "Вопрос «да / нет» — *if / whether*, без do."
   },
   {
    "bad": "He asked me what time it was?",
    "good": "He asked me what time it was.",
    "why": "В конце — точка, не «?»."
   }
  ],
  "remember": "Вопрос «да / нет» → {p:if / whether}. Вопрос с {p:where, what, how…} → то же слово. Потом — как в обычном предложении: *кто + глагол*.",
  "note": "Время сдвигается, как в любом пересказе: is → was, do / does + глагол → прошедшее (lived, worked), can → could. После asked можно сказать, кого спросили: asked *me*, asked *Tom*.",
  "examples": [
   {
    "en": "\"Are you online?\" → Mark asked me if I was online.",
    "ru": "Марк спросил меня, в сети ли я."
   },
   {
    "en": "\"Do you like robots?\" → She asked whether I liked robots.",
    "ru": "Она спросила, нравятся ли мне роботы."
   },
   {
    "en": "\"Why is the screen black?\" → Dad asked why the screen was black.",
    "ru": "Папа спросил, почему экран чёрный."
   },
   {
    "en": "\"Well, where's the remote, please?\" → Grandma asked where the remote was.",
    "ru": "Бабушка спросила, где пульт."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "q": "\"Is the library open?\" Kate asked. → Kate asked ___ the library was open.",
     "opts": [
      {
       "t": "if",
       "ok": true,
       "why": "Вопрос «да / нет» → *if* (или whether)."
      },
      {
       "t": "that",
       "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *if / whether*."
      },
      {
       "t": "what",
       "why": "В вопросе не было what. Вопрос «да / нет» → *if / whether*."
      }
     ],
     "retry": {
      "q": "\"Do you play online games?\" Mark asked me. → Mark asked me ___ I played online games.",
      "opts": [
       {
        "t": "whether",
        "ok": true,
        "why": "Вопрос «да / нет» → *whether* (или if)."
       },
       {
        "t": "that",
        "why": "*that* — для пересказа утверждений. Вопрос «да / нет» → *if / whether*."
       },
       {
        "t": "do",
        "why": "do при пересказе пропадает. Вопрос «да / нет» → *if / whether*."
       }
      ]
     }
    },
    {
     "q": "\"Where is the computer lab?\" the new boy asked. → The new boy asked where ___.",
     "opts": [
      {
       "t": "the computer lab was",
       "ok": true,
       "why": "Прямой порядок: что (the computer lab) + глагол (was)."
      },
      {
       "t": "was the computer lab",
       "why": "Это порядок вопроса. При пересказе — прямой: *the computer lab was*."
      },
      {
       "t": "is the computer lab",
       "why": "Это порядок вопроса, и время не сдвинуто. Нужно *the computer lab was*."
      }
     ],
     "retry": {
      "q": "\"What time does the film start?\" asked Emma. → Emma asked what time ___.",
      "opts": [
       {
        "t": "the film started",
        "ok": true,
        "why": "Прямой порядок и без does: *the film started*."
       },
       {
        "t": "did the film start",
        "why": "did при пересказе пропадает, порядок прямой: *the film started*."
       },
       {
        "t": "does the film start",
        "why": "Это порядок вопроса. При пересказе — *the film started*."
       }
      ]
     }
    },
    {
     "q": "\"Well, can you fix my phone, please?\" Grandma asked me. → Grandma asked me ___",
     "opts": [
      {
       "t": "if I could fix her phone.",
       "ok": true,
       "why": "well и please пропадают, вместо «?» — точка, can → could, my → her."
      },
      {
       "t": "well, if I could fix her phone, please.",
       "why": "well и please при пересказе пропадают: *if I could fix her phone*."
      },
      {
       "t": "if could I fix her phone.",
       "why": "Это порядок вопроса. При пересказе — прямой: *if I could fix*."
      }
     ],
     "retry": {
      "q": "\"Oh, are you busy?\" Dad asked me. → Dad asked me ___",
      "opts": [
       {
        "t": "if I was busy.",
        "ok": true,
        "why": "oh пропадает, порядок прямой (I was), в конце точка."
       },
       {
        "t": "oh, if I was busy.",
        "why": "oh при пересказе пропадает: *if I was busy*."
       },
       {
        "t": "if was I busy.",
        "why": "Это порядок вопроса. При пересказе — прямой: *if I was busy*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "if или вопросительное слово?",
   "say": "Как начнётся пересказ этих вопросов?",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "cols": [
      "asked if / whether …",
      "asked where / why / how …"
     ],
     "why": "Вопрос «да / нет» (начинается с is, do, can…) → if / whether. Вопрос с where, why, how… → то же слово.",
     "cards": [
      {
       "t": "Do you like robots?",
       "c": 0,
       "why": "Да / нет → asked if I liked robots."
      },
      {
       "t": "Can you swim?",
       "c": 0,
       "why": "Да / нет → asked if I could swim."
      },
      {
       "t": "Is it raining?",
       "c": 0,
       "why": "Да / нет → asked if it was raining."
      },
      {
       "t": "Where do you live?",
       "c": 1,
       "why": "where → asked where I lived."
      },
      {
       "t": "How old is your laptop?",
       "c": 1,
       "why": "how old → asked how old my laptop was."
      },
      {
       "t": "Why are you late?",
       "c": 1,
       "why": "why → asked why I was late."
      }
     ],
     "retry": {
      "cols": [
       "asked if / whether …",
       "asked where / why / how …"
      ],
      "why": "Вопрос «да / нет» (начинается с is, do, can…) → if / whether. Вопрос с where, why, how… → то же слово.",
      "cards": [
       {
        "t": "Are you hungry?",
        "c": 0,
        "why": "Да / нет → asked if I was hungry."
       },
       {
        "t": "Does it work?",
        "c": 0,
        "why": "Да / нет → asked if it worked."
       },
       {
        "t": "Can I come in?",
        "c": 0,
        "why": "Да / нет → asked if he could come in."
       },
       {
        "t": "What is your name?",
        "c": 1,
        "why": "what → asked what my name was."
       },
       {
        "t": "When does the shop open?",
        "c": 1,
        "why": "when → asked when the shop opened."
       },
       {
        "t": "Who is that man?",
        "c": 1,
        "why": "who → asked who that man was."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "ru": "Он спросил, где я живу.",
     "words": [
      "he",
      "asked",
      "where",
      "I",
      "lived"
     ],
     "extra": [
      "did"
     ],
     "answer": "He asked where I lived.",
     "why": "Прямой порядок: where + I + lived. did при пересказе пропадает.",
     "extraWhy": {
      "did": "do / does / did при пересказе пропадают."
     },
     "other": "asked + where + кто + глагол.",
     "retry": {
      "ru": "Она спросила, сколько стоит планшет.",
      "words": [
       "she",
       "asked",
       "how",
       "much",
       "the",
       "tablet",
       "cost"
      ],
      "extra": [
       "did"
      ],
      "answer": "She asked how much the tablet cost.",
      "why": "Прямой порядок: how much + the tablet + cost. did при пересказе пропадает.",
      "extraWhy": {
       "did": "do / does / did при пересказе пропадают."
      },
      "other": "asked + how much + что + глагол."
     }
    },
    {
     "ru": "Учитель спросил, готовы ли мы.",
     "words": [
      "the",
      "teacher",
      "asked",
      "if",
      "we",
      "were",
      "ready"
     ],
     "extra": [
      "are"
     ],
     "answer": "The teacher asked if we were ready.",
     "why": "Вопрос «да / нет» → if; прямой порядок: we were.",
     "extraWhy": {
      "are": "После asked время сдвигается: are → were."
     },
     "other": "asked if + кто + глагол.",
     "retry": {
      "ru": "Мама спросила, голоден ли я.",
      "words": [
       "Mum",
       "asked",
       "if",
       "I",
       "was",
       "hungry"
      ],
      "extra": [
       "am"
      ],
      "answer": "Mum asked if I was hungry.",
      "why": "Вопрос «да / нет» → if; прямой порядок: I was.",
      "extraWhy": {
       "am": "После asked время сдвигается: am → was."
      },
      "other": "asked if + кто + глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Впиши if, whether или вопросительное слово.",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "q": "\"Have you got a tablet?\" → She asked me ___ I had a tablet.",
     "answers": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» → *if* или *whether*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — для утверждений. Вопрос «да / нет» → *if / whether*."
      },
      {
       "a": [
        "have",
        "do",
        "did"
       ],
       "why": "Вспомогательные глаголы вопроса пропадают. Нужно *if / whether*."
      }
     ],
     "other": "Вопрос «да / нет» → if / whether.",
     "retry": {
      "q": "\"Is your phone new?\" → He asked ___ my phone was new.",
      "answers": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» → *if* или *whether*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "*that* — для утверждений. Вопрос «да / нет» → *if / whether*."
       },
       {
        "a": [
         "is",
         "was"
        ],
        "why": "Глагол (is → was) уже стоит на месте — после my phone. В пропуск нужно *if / whether*."
       }
      ],
      "other": "Вопрос «да / нет» → if / whether."
     }
    },
    {
     "q": "\"Why are you laughing?\" → Mum asked me ___ I was laughing.",
     "answers": [
      "why"
     ],
     "why": "Вопросительное слово остаётся то же: *why*.",
     "wrong": [
      {
       "a": [
        "if",
        "whether"
       ],
       "why": "if / whether — для вопросов «да / нет». А здесь было why: *why*."
      },
      {
       "a": [
        "that"
       ],
       "why": "*that* — для утверждений. Здесь вопрос с why: *why*."
      }
     ],
     "other": "Вопросительное слово сохраняется.",
     "retry": {
      "q": "\"When does the shop open?\" → Dad asked ___ the shop opened.",
      "answers": [
       "when"
      ],
      "why": "Вопросительное слово остаётся то же: *when*.",
      "wrong": [
       {
        "a": [
         "if",
         "whether"
        ],
        "why": "if / whether — для вопросов «да / нет». А здесь было when: *when*."
       },
       {
        "a": [
         "that"
        ],
        "why": "*that* — для утверждений. Здесь вопрос с when: *when*."
       }
      ],
      "other": "Вопросительное слово сохраняется."
     }
    },
    {
     "q": "\"Who is your IT teacher?\" → Laura asked me ___ my IT teacher was.",
     "answers": [
      "who"
     ],
     "why": "Вопросительное слово остаётся то же: *who*.",
     "wrong": [
      {
       "a": [
        "if",
        "whether"
       ],
       "why": "if / whether — для вопросов «да / нет». А здесь было who: *who*."
      },
      {
       "a": [
        "what"
       ],
       "why": "В вопросе было who («кто»): *who*."
      }
     ],
     "other": "Вопросительное слово сохраняется.",
     "retry": {
      "q": "\"How old is your computer?\" → The repairman asked me ___ old my computer was.",
      "answers": [
       "how"
      ],
      "why": "Вопросительное слово остаётся то же: *how* old.",
      "wrong": [
       {
        "a": [
         "if",
         "whether"
        ],
        "why": "if / whether — для вопросов «да / нет». А здесь было how old: *how*."
       },
       {
        "a": [
         "what"
        ],
        "why": "«Сколько лет» — how old: *how*."
       }
      ],
      "other": "Вопросительное слово сохраняется."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Опрос про гаджеты",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "names": [
      "Mark",
      "Kate"
     ],
     "scene": "На улице Кейт ответила на вопросы опроса о гаджетах. Марк спрашивает, о чём её спрашивали.",
     "lines": [
      {
       "who": 0,
       "t": "What did the woman from the survey ask you?"
      },
      {
       "who": 1,
       "t": "First she asked me ___ a smartphone.",
       "opts": [
        {
         "t": "if I had",
         "ok": true,
         "why": "Вопрос «да / нет» → if + прямой порядок: *if I had*."
        },
        {
         "t": "did I have",
         "why": "Это порядок вопроса. При пересказе: *if I had*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then she asked me ___ online every day.",
       "opts": [
        {
         "t": "how many hours I spent",
         "ok": true,
         "why": "Вопросительное слово + прямой порядок: *how many hours I spent*."
        },
        {
         "t": "how many hours did I spend",
         "why": "did при пересказе пропадает: *how many hours I spent*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Anything else?"
      },
      {
       "who": 1,
       "t": "She asked ___ I used social media.",
       "opts": [
        {
         "t": "whether",
         "ok": true,
         "why": "Вопрос «да / нет» → *whether* (или if)."
        },
        {
         "t": "that",
         "why": "*that* — для утверждений. Вопрос «да / нет» → *whether*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And at the end she asked ___ my favourite app was.",
       "opts": [
        {
         "t": "what",
         "ok": true,
         "why": "Вопрос с what → то же слово: *what*."
        },
        {
         "t": "if",
         "why": "if — для вопросов «да / нет». Здесь спрашивали «какое?» — *what*."
        }
       ]
      }
     ],
     "why": "Да / нет — if / whether; с вопросительным словом — то же слово; порядок прямой.",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Дэн ходил на экскурсию в музей науки. Эмма спрашивает, о чём он спрашивал экскурсовода.",
      "lines": [
       {
        "who": 0,
        "t": "Did you ask the guide any questions?"
       },
       {
        "who": 1,
        "t": "Yes. I asked him ___ the first computer was.",
        "opts": [
         {
          "t": "how big",
          "ok": true,
          "why": "Вопросительное слово + прямой порядок: *how big the first computer was*."
         },
         {
          "t": "if how big",
          "why": "if — для вопросов «да / нет». Здесь: *how big*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then I asked ___ the robots were real.",
        "opts": [
         {
          "t": "if",
          "ok": true,
          "why": "Вопрос «да / нет» → *if*."
         },
         {
          "t": "are",
          "why": "Порядок прямой, и вопрос «да / нет» вводится if: *if the robots were real*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What else?"
       },
       {
        "who": 1,
        "t": "I asked him ___ visit the museum at night.",
        "opts": [
         {
          "t": "if we could",
          "ok": true,
          "why": "Вопрос «да / нет» → if + прямой порядок: *if we could*."
         },
         {
          "t": "could we",
          "why": "Это порядок вопроса. При пересказе: *if we could*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And I asked where ___.",
        "opts": [
         {
          "t": "the gift shop was",
          "ok": true,
          "why": "Прямой порядок: *the gift shop was*."
         },
         {
          "t": "was the gift shop",
          "why": "Это порядок вопроса. При пересказе: *the gift shop was*."
         }
        ]
       }
      ],
      "why": "Да / нет — if / whether; с вопросительным словом — то же слово; порядок прямой."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи вопрос",
   "say": "Перепиши в косвенной речи. В конце — точка.",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "src": "\"Where is the charger?\" Tom asked.",
     "task": "Начни так: Tom asked …",
     "answers": [
      "Tom asked where the charger was."
     ],
     "why": "where + прямой порядок: *the charger was*.",
     "wrong": [
      {
       "a": [
        "Tom asked where was the charger.",
        "Tom asked where was the charger?"
       ],
       "why": "Это порядок вопроса. Нужно: where *the charger was*."
      },
      {
       "a": [
        "Tom asked where the charger is."
       ],
       "why": "После asked время сдвигается: is → *was*."
      }
     ],
     "other": "asked + where + что + глагол.",
     "retry": {
      "src": "\"Where are my headphones?\" Laura asked.",
      "task": "Начни так: Laura asked …",
      "answers": [
       "Laura asked where her headphones were."
      ],
      "why": "where + прямой порядок: *her headphones were*; my → her.",
      "wrong": [
       {
        "a": [
         "Laura asked where were her headphones.",
         "Laura asked where were her headphones?"
        ],
        "why": "Это порядок вопроса. Нужно: where *her headphones were*."
       },
       {
        "a": [
         "Laura asked where my headphones were."
        ],
        "why": "my меняется: Лора спрашивала о своих наушниках — *her*."
       }
      ],
      "other": "asked + where + что + глагол."
     }
    },
    {
     "src": "\"Do you like science fiction?\" Mark asked me.",
     "task": "Начни так: Mark asked me …",
     "answers": [
      "Mark asked me if I liked science fiction.",
      "Mark asked me whether I liked science fiction."
     ],
     "why": "Да / нет → *if / whether*; do пропадает, like → *liked*.",
     "wrong": [
      {
       "a": [
        "Mark asked me do I like science fiction.",
        "Mark asked me did I like science fiction."
       ],
       "why": "do / did пропадают, вопрос «да / нет» → *if I liked*."
      },
      {
       "a": [
        "Mark asked me that I liked science fiction."
       ],
       "why": "*that* — для утверждений. Нужно *if / whether*."
      }
     ],
     "other": "asked + if / whether + кто + глагол.",
     "retry": {
      "src": "\"Do you know the password?\" Emma asked me.",
      "task": "Начни так: Emma asked me …",
      "answers": [
       "Emma asked me if I knew the password.",
       "Emma asked me whether I knew the password."
      ],
      "why": "Да / нет → *if / whether*; do пропадает, know → *knew*.",
      "wrong": [
       {
        "a": [
         "Emma asked me do I know the password.",
         "Emma asked me did I know the password."
        ],
        "why": "do / did пропадают, вопрос «да / нет» → *if I knew*."
       },
       {
        "a": [
         "Emma asked me that I knew the password."
        ],
        "why": "*that* — для утверждений. Нужно *if / whether*."
       }
      ],
      "other": "asked + if / whether + кто + глагол."
     }
    },
    {
     "src": "\"Oh, what is your name, please?\" the receptionist asked me.",
     "task": "Начни так: The receptionist asked me …",
     "answers": [
      "The receptionist asked me what my name was."
     ],
     "why": "oh и please пропадают; what + прямой порядок: *my name was*.",
     "wrong": [
      {
       "a": [
        "The receptionist asked me what was my name."
       ],
       "why": "Это порядок вопроса. Нужно: what *my name was*."
      },
      {
       "a": [
        "The receptionist asked me what my name was, please.",
        "The receptionist asked me oh, what my name was."
       ],
       "why": "oh и please при пересказе пропадают."
      }
     ],
     "other": "asked + what + кто / что + глагол.",
     "retry": {
      "src": "\"Well, how old are you?\" the man asked Dan.",
      "task": "Начни так: The man asked Dan …",
      "answers": [
       "The man asked Dan how old he was."
      ],
      "why": "well пропадает; how old + прямой порядок: *he was*.",
      "wrong": [
       {
        "a": [
         "The man asked Dan how old was he."
        ],
        "why": "Это порядок вопроса. Нужно: how old *he was*."
       },
       {
        "a": [
         "The man asked Dan well, how old he was.",
         "The man asked Dan how old you were."
        ],
        "why": "well пропадает, you → *he* (спрашивали Дэна)."
       }
      ],
      "other": "asked + how old + кто + глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что пропадёт?",
   "say": "Это чьи-то вопросы. Представь, что ты их пересказываешь.",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "task": "Нажми на все слова, которые при пересказе пропадут совсем.",
     "text": "Well, can you help me with my computer, please? Oh, where is the mouse?",
     "ok": [
      0,
      8,
      9
     ],
     "notes": {
      "1": "can не пропадает, а меняется: could.",
      "10": "where остаётся: asked where the mouse was."
     },
     "why": "well, oh и please при пересказе пропадают: She asked if I could help her with her computer. She asked where the mouse was.",
     "retry": {
      "task": "Нажми на все слова, которые при пересказе пропадут совсем.",
      "text": "Oh, is this your laptop? Well, can I borrow it, please?",
      "ok": [
       0,
       5,
       10
      ],
      "notes": {
       "1": "is не пропадает: asked if that *was* my laptop.",
       "6": "can не пропадает, а меняется: could."
      },
      "why": "oh, well и please при пересказе пропадают: He asked if that was my laptop. He asked if he could borrow it."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "s": "Mum asked me that I was tired.",
     "bad": 3,
     "fix": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» → *if / whether*, а не that.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "what — «что / какой». Вопрос «да / нет» → *if / whether*."
      }
     ],
     "pick": {
      "1": "asked стоит правильно.",
      "5": "was стоит правильно: порядок прямой, время сдвинуто."
     },
     "retry": {
      "s": "Dan asked me that I liked robots.",
      "bad": 3,
      "fix": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» → *if / whether*, а не that.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "what — «что / какой». Вопрос «да / нет» → *if / whether*."
       }
      ],
      "pick": {
       "1": "asked стоит правильно.",
       "5": "liked стоит правильно: время сдвинуто."
      }
     }
    },
    {
     "s": "Mark said me if I had a laptop.",
     "bad": 1,
     "fix": [
      "asked"
     ],
     "why": "Вопрос пересказываем с *asked*: Mark asked me if…",
     "wrong": [
      {
       "a": [
        "told",
        "say"
       ],
       "why": "told / say — для утверждений. Вопрос → *asked*."
      }
     ],
     "pick": {
      "3": "if стоит правильно: вопрос «да / нет».",
      "5": "had стоит правильно."
     },
     "retry": {
      "s": "Kate said me where I lived.",
      "bad": 1,
      "fix": [
       "asked"
      ],
      "why": "Вопрос пересказываем с *asked*: Kate asked me where…",
      "wrong": [
       {
        "a": [
         "told",
         "say"
        ],
        "why": "told / say — для утверждений. Вопрос → *asked*."
       }
      ],
      "pick": {
       "3": "where стоит правильно: вопросительное слово сохраняется.",
       "5": "lived стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "q": "Правильно ли пересказан вопрос?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "if / whether или вопросительное слово, потом прямой порядок, без do / did и без «?».",
     "rows": [
      {
       "s": "She asked me where I lived.",
       "ok": true,
       "why": "where + I lived — прямой порядок. Верно.",
       "brief": "Прямой порядок."
      },
      {
       "s": "He asked me what was my name.",
       "ok": false,
       "why": "Нужен прямой порядок: what *my name was*.",
       "brief": "what my name was."
      },
      {
       "s": "Tom asked if the shop was open.",
       "ok": true,
       "why": "Да / нет → if. Верно.",
       "brief": "if + прямой порядок."
      },
      {
       "s": "She asked me did I like the film.",
       "ok": false,
       "why": "did пропадает: She asked me *if I liked* the film.",
       "brief": "if I liked."
      },
      {
       "s": "Dad asked whether I was ready.",
       "ok": true,
       "why": "Да / нет → whether. Верно.",
       "brief": "whether + прямой порядок."
      }
     ],
     "retry": {
      "q": "Правильно ли пересказан вопрос?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "if / whether или вопросительное слово, потом прямой порядок, без do / did и без «?».",
      "rows": [
       {
        "s": "He asked how old I was.",
        "ok": true,
        "why": "how old + I was — прямой порядок. Верно.",
        "brief": "Прямой порядок."
       },
       {
        "s": "She asked where was the station.",
        "ok": false,
        "why": "Нужен прямой порядок: where *the station was*.",
        "brief": "where the station was."
       },
       {
        "s": "Mum asked if I was hungry.",
        "ok": true,
        "why": "Да / нет → if. Верно.",
        "brief": "if + прямой порядок."
       },
       {
        "s": "He asked me do I have a pen.",
        "ok": false,
        "why": "do пропадает: He asked me *if I had* a pen.",
        "brief": "if I had."
       },
       {
        "s": "Kate asked why I was sad?",
        "ok": false,
        "why": "Пересказ — не вопрос, в конце точка: Kate asked why I was sad.",
        "brief": "В конце — точка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — пересказ",
   "say": "Соедини вопрос с его пересказом.",
   "hint": "Вопрос «да / нет» → *asked if / whether*. Вопрос с where, what, how… → то же слово. Дальше прямой порядок: *кто + глагол*, без do / does / did, без «?», без please, well, oh.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Are you tired?\"",
       "r": "She asked if I was tired.",
       "why": "Да / нет → if."
      },
      {
       "l": "\"Where are you?\"",
       "r": "She asked where I was.",
       "why": "where сохраняется."
      },
      {
       "l": "\"Why are you tired?\"",
       "r": "She asked why I was tired.",
       "why": "why сохраняется."
      },
      {
       "l": "\"Can you come?\"",
       "r": "She asked if I could come.",
       "why": "Да / нет → if; can → could."
      },
      {
       "l": "\"Who are you?\"",
       "r": "She asked who I was.",
       "why": "who сохраняется."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Is it broken?\"",
        "r": "He asked if it was broken.",
        "why": "Да / нет → if."
       },
       {
        "l": "\"What is it?\"",
        "r": "He asked what it was.",
        "why": "what сохраняется."
       },
       {
        "l": "\"Why is it broken?\"",
        "r": "He asked why it was broken.",
        "why": "why сохраняется."
       },
       {
        "l": "\"Can you fix it?\"",
        "r": "He asked if I could fix it.",
        "why": "Да / нет → if; can → could."
       },
       {
        "l": "\"Where is it?\"",
        "r": "He asked where it was.",
        "why": "where сохраняется."
       }
      ]
     }
    }
   ]
  }
 ]
};
