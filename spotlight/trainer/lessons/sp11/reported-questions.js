/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-questions",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported questions / Indirect questions",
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
     "*да / нет:*\n\"{b:Are} you online?\"",
     "Mia asked {p:if} I {b:was} online.\nМия спросила, в сети ли я."
    ],
    [
     "*да / нет:*\n\"{b:Do} you speak French?\"",
     "He asked {p:whether} I {b:spoke} French.\nОн спросил, говорю ли я по-французски."
    ],
    [
     "*с вопросительным словом:*\n\"{p:Where} {b:is} the post office?\"",
     "She asked {p:where} the post office {b:was}.\nОна спросила, где почта."
    ],
    [
     "*с вопросительным словом:*\n\"{p:What} {b:does} this word mean?\"",
     "He asked {p:what} that word {b:meant}.\nОн спросил, что значит это слово."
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
    "bad": "He asked where was the post office.",
    "good": "He asked where the post office was.",
    "why": "Сначала кто / что, потом глагол."
   },
   {
    "bad": "She asked do I speak French.",
    "good": "She asked if I spoke French.",
    "why": "Вопрос «да / нет» — *if / whether*, без do."
   },
   {
    "bad": "He asked what time it was?",
    "good": "He asked what time it was.",
    "why": "В конце — точка, не «?»."
   }
  ],
  "remember": "Вопрос «да / нет» → {p:if / whether}. Вопрос с {p:where, what, why, how…} → то же слово. Дальше — как в обычном предложении: *кто + глагол*.",
  "note": "Глагол делает шаг назад, как в любом пересказе: is → was, do / does + глагол → прошедшее (lived, spoke), can → could.",
  "examples": [
   {
    "en": "\"Do you have a pen friend?\" → Lucy asked me if I had a pen friend.",
    "ru": "Люси спросила меня, есть ли у меня друг по переписке."
   },
   {
    "en": "\"Is the museum open on Sundays?\" → The tourist asked whether the museum was open on Sundays.",
    "ru": "Турист спросил, открыт ли музей по воскресеньям."
   },
   {
    "en": "\"Where are you going?\" → Mum asked me where I was going.",
    "ru": "Мама спросила меня, куда я иду."
   },
   {
    "en": "\"Oh, why are you so quiet?\" → Dad asked why I was so quiet.",
    "ru": "Папа спросил, почему я такой тихий."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный пересказ",
   "hint": "Вопрос «да / нет» → *if / whether*; с where, what, why… → то же слово. Дальше — кто + глагол, без «?», без please / well / oh.",
   "items": [
    {
     "q": "\"Do you have a pen friend?\" Lucy asked me. → Lucy asked me ___ I had a pen friend.",
     "opts": [
      {
       "t": "if",
       "ok": true,
       "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if* I had."
      },
      {
       "t": "that",
       "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *if* I had."
      },
      {
       "t": "what",
       "why": "*what* — «что», его не было в вопросе. Вопрос «да / нет» → *if*."
      }
     ],
     "retry": {
      "q": "\"Is the museum open on Sundays?\" asked the tourist. → The tourist asked ___ the museum was open on Sundays.",
      "opts": [
       {
        "t": "whether",
        "ok": true,
        "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *whether* the museum was."
       },
       {
        "t": "that",
        "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *whether*."
       },
       {
        "t": "do",
        "why": "do при пересказе не ставят. Вопрос «да / нет» → *whether* (или if)."
       }
      ]
     }
    },
    {
     "q": "\"Where is the nearest post office?\" the man asked. → The man asked where ___.",
     "opts": [
      {
       "t": "the nearest post office was",
       "ok": true,
       "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where *the post office was*."
      },
      {
       "t": "was the nearest post office",
       "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: the nearest post office *was*."
      },
      {
       "t": "is the nearest post office",
       "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: the post office *was* (is → was)."
      }
     ],
     "retry": {
      "q": "\"What time does the film start?\" Jo asked. → Jo asked what time ___.",
      "opts": [
       {
        "t": "the film started",
        "ok": true,
        "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: the film *started*."
       },
       {
        "t": "did the film start",
        "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: the film *started*."
       },
       {
        "t": "does the film start",
        "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: the film *started* (шаг назад)."
       }
      ]
     }
    },
    {
     "q": "\"Excuse me, could you help me, please?\" the girl asked. → The girl asked ___",
     "opts": [
      {
       "t": "if I could help her.",
       "ok": true,
       "why": "В пересказе нет «?», а please, well, oh пропадают: asked if I could help her."
      },
      {
       "t": "if I could help her, please?",
       "why": "В пересказе нет «?», а please, well, oh пропадают: asked if I could help her."
      },
      {
       "t": "could I help her?",
       "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I could help her. И без «?»."
      }
     ],
     "retry": {
      "q": "\"Well, why are you so quiet?\" Mum asked. → Mum asked ___",
      "opts": [
       {
        "t": "why I was so quiet.",
        "ok": true,
        "why": "В пересказе нет «?», а please, well, oh пропадают: asked why I was so quiet."
       },
       {
        "t": "well, why I was so quiet.",
        "why": "В пересказе нет «?», а please, well, oh пропадают: asked why I was so quiet."
       },
       {
        "t": "why was I so quiet?",
        "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: why *I was* so quiet. И без «?»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Чем начнётся пересказ?",
   "hint": "Нет вопросительного слова (вопрос «да / нет») → *if / whether*. Есть where, why, how… → то же слово.",
   "items": [
    {
     "cols": [
      "if / whether",
      "то же вопросительное слово"
     ],
     "why": "Do…? Can…? Have…? → if / whether. Where…? Why…? How…? → то же слово.",
     "cards": [
      {
       "t": "Do you like texting?",
       "c": 0,
       "why": "Вопрос «да / нет» → *if*: asked if I liked texting."
      },
      {
       "t": "Can you speak Welsh?",
       "c": 0,
       "why": "Вопрос «да / нет» → *if*: asked if I could speak Welsh."
      },
      {
       "t": "Have you got a laptop?",
       "c": 0,
       "why": "Вопрос «да / нет» → *if*: asked if I had got a laptop."
      },
      {
       "t": "Where do you live?",
       "c": 1,
       "why": "*where* остаётся: asked where I lived."
      },
      {
       "t": "Why are you late?",
       "c": 1,
       "why": "*why* остаётся: asked why I was late."
      },
      {
       "t": "How old are you?",
       "c": 1,
       "why": "*how old* остаётся: asked how old I was."
      }
     ],
     "retry": {
      "cols": [
       "if / whether",
       "то же вопросительное слово"
      ],
      "why": "Is…? Does…? Will…? → if / whether. What…? When…? Who…? → то же слово.",
      "cards": [
       {
        "t": "Is it far?",
        "c": 0,
        "why": "Вопрос «да / нет» → *if*: asked if it was far."
       },
       {
        "t": "Does he speak English?",
        "c": 0,
        "why": "Вопрос «да / нет» → *if*: asked if he spoke English."
       },
       {
        "t": "Will you be there?",
        "c": 0,
        "why": "Вопрос «да / нет» → *if*: asked if I would be there."
       },
       {
        "t": "What is your name?",
        "c": 1,
        "why": "*what* остаётся: asked what my name was."
       },
       {
        "t": "When does it start?",
        "c": 1,
        "why": "*when* остаётся: asked when it started."
       },
       {
        "t": "Who is that girl?",
        "c": 1,
        "why": "*who* остаётся: asked who that girl was."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ вопроса",
   "hint": "Одно слово лишнее. Сначала кто, потом глагол; do / does / did не нужны.",
   "items": [
    {
     "ru": "Она спросила, где я живу.",
     "words": [
      "She",
      "asked",
      "where",
      "I",
      "lived."
     ],
     "extra": [
      "did"
     ],
     "answer": "She asked where I lived.",
     "alt": [],
     "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: where I *lived*.",
     "wrong": [],
     "extraWhy": {
      "did": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: where I lived."
     },
     "other": "Начни с She asked where …",
     "retry": {
      "ru": "Он спросил, сколько мне лет.",
      "words": [
       "He",
       "asked",
       "how",
       "old",
       "I",
       "was."
      ],
      "extra": [
       "am"
      ],
      "answer": "He asked how old I was.",
      "alt": [],
      "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: how old *I was*.",
      "wrong": [],
      "extraWhy": {
       "am": "После *asked* (в прошлом) глагол делает шаг назад: am → *was*."
      },
      "other": "Начни с He asked how old …"
     }
    },
    {
     "ru": "Учитель спросил, понимаем ли мы правило.",
     "words": [
      "The",
      "teacher",
      "asked",
      "if",
      "we",
      "understood",
      "the",
      "rule."
     ],
     "extra": [
      "do"
     ],
     "answer": "The teacher asked if we understood the rule.",
     "alt": [],
     "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if we *understood*.",
     "wrong": [],
     "extraWhy": {
      "do": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: if we understood."
     },
     "other": "Начни с The teacher asked if …",
     "retry": {
      "ru": "Мама спросила, позвонил ли я бабушке.",
      "words": [
       "Mum",
       "asked",
       "if",
       "I",
       "had",
       "called",
       "Grandma."
      ],
      "extra": [
       "did"
      ],
      "answer": "Mum asked if I had called Grandma.",
      "alt": [],
      "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I *had called*.",
      "wrong": [],
      "extraWhy": {
       "did": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: if I had called."
      },
      "other": "Начни с Mum asked if …"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Вопрос «да / нет» → *if / whether*; с where, when, why… → то же слово. Глагол — на шаг назад, без do / did.",
   "items": [
    {
     "q": "\"Are you free on Saturday?\" asked Ben. → Ben asked me ___ I was free on Saturday.",
     "answers": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if / whether*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *if / whether*."
      },
      {
       "a": [
        "are",
        "was"
       ],
       "why": "Нужно слово-связка: вопрос «да / нет» → *if / whether*."
      }
     ],
     "other": "Нужно if или whether.",
     "retry": {
      "q": "\"Can you read Gaelic?\" asked my cousin. → My cousin asked ___ I could read Gaelic.",
      "answers": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if / whether*.",
      "wrong": [
       {
        "a": [
         "that"
        ],
        "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *if / whether*."
       },
       {
        "a": [
         "can",
         "could"
        ],
        "why": "Нужно слово-связка: вопрос «да / нет» → *if / whether*."
       }
      ],
      "other": "Нужно if или whether."
     }
    },
    {
     "q": "\"Where do you buy your stamps?\" Gran asked. → Gran asked where I ___ (buy) my stamps.",
     "answers": [
      "bought"
     ],
     "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: where I *bought*.",
     "wrong": [
      {
       "a": [
        "buy",
        "do buy"
       ],
       "why": "После *asked* (в прошлом) глагол делает шаг назад: *bought*."
      },
      {
       "a": [
        "did buy"
       ],
       "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: *bought*."
      }
     ],
     "other": "Нужно прошедшее: bought.",
     "retry": {
      "q": "\"What do you want for your birthday?\" Aunt Kate asked. → Aunt Kate asked what I ___ (want) for my birthday.",
      "answers": [
       "wanted"
      ],
      "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: what I *wanted*.",
      "wrong": [
       {
        "a": [
         "want",
         "do want"
        ],
        "why": "После *asked* (в прошлом) глагол делает шаг назад: *wanted*."
       },
       {
        "a": [
         "did want"
        ],
        "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: *wanted*."
       }
      ],
      "other": "Нужно прошедшее: wanted."
     }
    },
    {
     "q": "\"When does the next bus leave?\" asked the woman. → The woman asked ___ the next bus left.",
     "answers": [
      "when"
     ],
     "why": "В вопросе было вопросительное слово — его и оставляем: *when*.",
     "wrong": [
      {
       "a": [
        "if",
        "whether"
       ],
       "why": "В вопросе было вопросительное слово — его и оставляем: *when*. if — только для вопросов «да / нет»."
      },
      {
       "a": [
        "that"
       ],
       "why": "В вопросе было вопросительное слово — его и оставляем: *when*."
      }
     ],
     "other": "Нужно when.",
     "retry": {
      "q": "\"Why is the screen black?\" asked Dad. → Dad asked ___ the screen was black.",
      "answers": [
       "why"
      ],
      "why": "В вопросе было вопросительное слово — его и оставляем: *why*.",
      "wrong": [
       {
        "a": [
         "if",
         "whether"
        ],
        "why": "В вопросе было вопросительное слово — его и оставляем: *why*. if — только для вопросов «да / нет»."
       },
       {
        "a": [
         "that"
        ],
        "why": "В вопросе было вопросительное слово — его и оставляем: *why*."
       }
      ],
      "other": "Нужно why."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Интервью для школьной газеты",
   "hint": "if / whether — для вопросов «да / нет»; вопросительное слово остаётся. Порядок: кто + глагол; без «?» и please.",
   "items": [
    {
     "names": [
      "Oliver",
      "Grace"
     ],
     "scene": "Грейс хочет писать для школьной газеты. Оливер расспрашивает, о чём её спросила журналистка.",
     "lines": [
      {
       "who": 0,
       "t": "So what did the journalist ask you?"
      },
      {
       "who": 1,
       "t": "First she asked me ___ I liked writing.",
       "opts": [
        {
         "t": "if",
         "ok": true,
         "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if* I liked."
        },
        {
         "t": "that",
         "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *if*."
        },
        {
         "t": "do",
         "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: if I liked."
        }
       ]
      },
      {
       "who": 0,
       "t": "Easy! What else?"
      },
      {
       "who": 1,
       "t": "She asked what ___ about.",
       "opts": [
        {
         "t": "I usually wrote",
         "ok": true,
         "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: what *I usually wrote* about."
        },
        {
         "t": "did I usually write",
         "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: what I usually wrote about."
        },
        {
         "t": "do I usually write",
         "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: what I usually wrote about."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did she ask about your blog?"
      },
      {
       "who": 1,
       "t": "Yes, she asked ___ people read it.",
       "opts": [
        {
         "t": "how many",
         "ok": true,
         "why": "В вопросе было вопросительное слово — его и оставляем: *how many* people read it."
        },
        {
         "t": "if many",
         "why": "Она спросила «сколько?» — *how many*. if — для вопросов «да / нет»."
        },
        {
         "t": "that many",
         "why": "that — для утверждений. Было «сколько?» — *how many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And then?"
      },
      {
       "who": 1,
       "t": "Then she asked ___",
       "opts": [
        {
         "t": "if I could start on Monday.",
         "ok": true,
         "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I could start. Без «?»."
        },
        {
         "t": "could I start on Monday?",
         "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: if *I could* start. И без «?»."
        },
        {
         "t": "if I could start on Monday, please?",
         "why": "В пересказе нет «?», а please, well, oh пропадают: if I could start on Monday."
        }
       ]
      }
     ],
     "why": "if I liked; what I usually wrote; how many people; if I could start — без «?».",
     "retry": {
      "names": [
       "Chloe",
       "Jack"
      ],
      "scene": "Джек был на собеседовании в клуб радиолюбителей. Хлоя спрашивает, о чём его спрашивали.",
      "lines": [
       {
        "who": 0,
        "t": "How was the interview? What did they ask?"
       },
       {
        "who": 1,
        "t": "First they asked ___ I had a radio at home.",
        "opts": [
         {
          "t": "whether",
          "ok": true,
          "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *whether* I had."
         },
         {
          "t": "that",
          "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *whether*."
         },
         {
          "t": "did",
          "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: whether I had."
         }
        ]
       },
       {
        "who": 0,
        "t": "And?"
       },
       {
        "who": 1,
        "t": "They asked why ___ to join the club.",
        "opts": [
         {
          "t": "I wanted",
          "ok": true,
          "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: why *I wanted*."
         },
         {
          "t": "did I want",
          "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: why I wanted."
         },
         {
          "t": "do I want",
          "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: why I wanted."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about Morse code?"
       },
       {
        "who": 1,
        "t": "Yes, they asked ___ I could read it.",
        "opts": [
         {
          "t": "if",
          "ok": true,
          "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if* I could."
         },
         {
          "t": "what",
          "why": "*what* — «что». Вопрос «да / нет» → *if*."
         },
         {
          "t": "that",
          "why": "*that* — для пересказа утверждений. Вопрос «да / нет» — *if / whether*: *if*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "At the end they asked ___",
        "opts": [
         {
          "t": "when I was free.",
          "ok": true,
          "why": "В вопросе было вопросительное слово — его и оставляем: when I was free. Без «?»."
         },
         {
          "t": "when was I free?",
          "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: when *I was* free. И без «?»."
         },
         {
          "t": "well, when I was free.",
          "why": "В пересказе нет «?», а please, well, oh пропадают: when I was free."
         }
        ]
       }
      ],
      "why": "whether I had; why I wanted; if I could; when I was free — без «?»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи вопрос",
   "hint": "Вопрос «да / нет» → if / whether; вопросительное слово остаётся. Кто + глагол на шаг назад, без do / did и без «?».",
   "items": [
    {
     "src": "\"Do you use social media?\" Ms Clark asked me.",
     "task": "Перескажи: Ms Clark asked me …",
     "answers": [
      "Ms Clark asked me if I used social media.",
      "Ms Clark asked me whether I used social media."
     ],
     "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I *used*.",
     "wrong": [
      {
       "a": [
        "Ms Clark asked me if I use social media.",
        "Ms Clark asked me if I did use social media.",
        "Ms Clark asked me whether I use social media.",
        "Ms Clark asked me whether I did use social media."
       ],
       "why": "После *asked* (в прошлом) глагол делает шаг назад: use → *used*, без did."
      },
      {
       "a": [
        "Ms Clark asked me do I use social media.",
        "Ms Clark asked me did I use social media."
       ],
       "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I used."
      }
     ],
     "other": "Схема: Ms Clark asked me if I used social media.",
     "retry": {
      "src": "\"Have you ever written a letter?\" Grandma asked me.",
      "task": "Перескажи: Grandma asked me …",
      "answers": [
       "Grandma asked me if I had ever written a letter.",
       "Grandma asked me whether I had ever written a letter."
      ],
      "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I *had* ever written.",
      "wrong": [
       {
        "a": [
         "Grandma asked me if I have ever written a letter.",
         "Grandma asked me whether I have ever written a letter."
        ],
        "why": "После *asked* (в прошлом) глагол делает шаг назад: have written → *had written*."
       },
       {
        "a": [
         "Grandma asked me had I ever written a letter.",
         "Grandma asked me have I ever written a letter."
        ],
        "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: if I had ever written."
       }
      ],
      "other": "Схема: Grandma asked me if I had ever written a letter."
     }
    },
    {
     "src": "\"Where are you going?\" Mum asked me.",
     "task": "Перескажи: Mum asked me …",
     "answers": [
      "Mum asked me where I was going."
     ],
     "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where *I was* going.",
     "wrong": [
      {
       "a": [
        "Mum asked me where was I going."
       ],
       "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: where I was going."
      },
      {
       "a": [
        "Mum asked me where I am going."
       ],
       "why": "После *asked* (в прошлом) глагол делает шаг назад: am → *was*."
      }
     ],
     "other": "Схема: Mum asked me where I was going.",
     "retry": {
      "src": "\"What are you reading?\" my brother asked me.",
      "task": "Перескажи: My brother asked me …",
      "answers": [
       "My brother asked me what I was reading."
      ],
      "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: what *I was* reading.",
      "wrong": [
       {
        "a": [
         "My brother asked me what was I reading."
        ],
        "why": "В пересказе сначала кто / что, потом глагол — как в обычном предложении: what I was reading."
       },
       {
        "a": [
         "My brother asked me what I am reading."
        ],
        "why": "После *asked* (в прошлом) глагол делает шаг назад: am → *was*."
       }
      ],
      "other": "Схема: My brother asked me what I was reading."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что пропадёт?",
   "hint": "При пересказе пропадают well, oh, please, do / does / did и «?». А you не пропадает — меняется на I.",
   "items": [
    {
     "task": "Нажми на все слова, которые пропадут, когда мы перескажем вопрос бабушки.",
     "text": "Gran was looking for something. \"Oh, where do you keep the stamps, please?\" she asked.",
     "ok": [
      5,
      7,
      12
     ],
     "notes": {
      "5": "*Oh* при пересказе пропадает.",
      "7": "*do* пропадает: where I kept the stamps.",
      "12": "*please* при пересказе пропадает.",
      "8": "*you* не пропадает — меняется на I: where I kept.",
      "9": "*keep* не пропадает — меняется на kept.",
      "14": "*asked* остаётся: she asked where…"
     },
     "why": "Gran asked where I kept the stamps. Пропали: Oh, do, please.",
     "retry": {
      "task": "Нажми на все слова, которые пропадут, когда мы перескажем вопрос туриста.",
      "text": "The tourist looked lost. \"Well, does this bus go to the station, please?\" he asked.",
      "ok": [
       4,
       5,
       12
      ],
      "notes": {
       "4": "*Well* при пересказе пропадает.",
       "5": "*does* пропадает: if that bus went.",
       "12": "*please* при пересказе пропадает.",
       "6": "*this* не пропадает — меняется на that.",
       "8": "*go* не пропадает — меняется на went.",
       "14": "*asked* остаётся: he asked if…"
      },
      "why": "He asked if that bus went to the station. Пропали: Well, does, please."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Вопрос «да / нет» → *if / whether*, не that. Глагол — на шаг назад.",
   "items": [
    {
     "s": "He asked me that I liked science fiction.",
     "bad": 3,
     "fix": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if / whether*.",
     "wrong": [
      {
       "a": [
        "what"
       ],
       "why": "*what* — «что», его не было в вопросе. Нужно *if / whether*."
      }
     ],
     "pick": {
      "5": "*liked* стоит правильно — глагол уже на шаг назад.",
      "1": "*asked* стоит правильно."
     },
     "retry": {
      "s": "The teacher asked us that we had finished.",
      "bad": 4,
      "fix": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» (без вопросительного слова) пересказываем с *if / whether*: *if / whether*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "*what* — «что», его не было в вопросе. Нужно *if / whether*."
       }
      ],
      "pick": {
       "6": "*had finished* стоит правильно.",
       "2": "*asked* стоит правильно."
      }
     }
    },
    {
     "s": "Anna asked me what I want for dinner.",
     "bad": 5,
     "fix": [
      "wanted"
     ],
     "why": "После *asked* (в прошлом) глагол делает шаг назад: want → *wanted*.",
     "wrong": [
      {
       "a": [
        "did want"
       ],
       "why": "do / does / did при пересказе пропадают, порядок — как в обычном предложении: *wanted*."
      }
     ],
     "pick": {
      "3": "*what* стоит правильно — вопросительное слово остаётся.",
      "1": "*asked* стоит правильно."
     },
     "retry": {
      "s": "Mr Fox asked us why we are late.",
      "bad": 6,
      "fix": [
       "were"
      ],
      "why": "После *asked* (в прошлом) глагол делает шаг назад: are → *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С *we* — *were*."
       }
      ],
      "pick": {
       "4": "*why* стоит правильно — вопросительное слово остаётся.",
       "2": "*asked* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "if / whether или вопросительное слово; потом кто + глагол; без do / did и без «?».",
   "items": [
    {
     "q": "Правильно ли пересказан вопрос?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "She asked if I had a pen friend.",
       "ok": true,
       "why": "if + кто + глагол — верно.",
       "brief": "Верно."
      },
      {
       "s": "He asked where was the bus stop.",
       "ok": false,
       "why": "Нужно *where the bus stop was*.",
       "brief": "Нужно where the bus stop was."
      },
      {
       "s": "They asked whether we liked the film.",
       "ok": true,
       "why": "whether + кто + глагол — верно.",
       "brief": "Верно."
      },
      {
       "s": "Mum asked me what was I doing?",
       "ok": false,
       "why": "Нужно *what I was doing.* — и без «?».",
       "brief": "Нужно what I was doing."
      },
      {
       "s": "He asked me what time it was.",
       "ok": true,
       "why": "what time + кто + глагол — верно.",
       "brief": "Верно."
      }
     ],
     "why": "Порядок как в обычном предложении: кто + глагол; без «?».",
     "retry": {
      "q": "Правильно ли пересказан вопрос?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He asked whether I could swim.",
        "ok": true,
        "why": "whether + кто + глагол — верно.",
        "brief": "Верно."
       },
       {
        "s": "She asked me do I like pizza.",
        "ok": false,
        "why": "Нужно *if I liked* pizza.",
        "brief": "Нужно if I liked."
       },
       {
        "s": "The man asked where the station was.",
        "ok": true,
        "why": "where + кто + глагол — верно.",
        "brief": "Верно."
       },
       {
        "s": "Tom asked when did the lesson start.",
        "ok": false,
        "why": "Нужно *when the lesson started*.",
        "brief": "Нужно when the lesson started."
       },
       {
        "s": "Dad asked if I was tired.",
        "ok": true,
        "why": "if + кто + глагол — верно.",
        "brief": "Верно."
       }
      ],
      "why": "Порядок как в обычном предложении: кто + глагол; без do / did и без «?»."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — пересказ",
   "hint": "Вопрос «да / нет» → if; вопросительное слово остаётся.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Are you tired?\"",
       "r": "She asked if I was tired.",
       "why": "Вопрос «да / нет» → *if*."
      },
      {
       "l": "\"Why are you tired?\"",
       "r": "She asked why I was tired.",
       "why": "*why* остаётся."
      },
      {
       "l": "\"Do you play chess?\"",
       "r": "She asked if I played chess.",
       "why": "Вопрос «да / нет» → *if*."
      },
      {
       "l": "\"Who do you play chess with?\"",
       "r": "She asked who I played chess with.",
       "why": "*who* остаётся."
      },
      {
       "l": "\"Can you come?\"",
       "r": "She asked if I could come.",
       "why": "Вопрос «да / нет» → *if*, can → could."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Is he at home?\"",
        "r": "He asked if Tom was at home.",
        "why": "Вопрос «да / нет» → *if*."
       },
       {
        "l": "\"Where is he?\"",
        "r": "He asked where Tom was.",
        "why": "*where* остаётся."
       },
       {
        "l": "\"Does he like jazz?\"",
        "r": "He asked if Tom liked jazz.",
        "why": "Вопрос «да / нет» → *if*."
       },
       {
        "l": "\"What music does he like?\"",
        "r": "He asked what music Tom liked.",
        "why": "*what* остаётся."
       },
       {
        "l": "\"Will he call back?\"",
        "r": "He asked if Tom would call back.",
        "why": "Вопрос «да / нет» → *if*, will → would."
       }
      ]
     }
    }
   ]
  }
 ]
};
