/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-modals-more",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech (modals)",
 "title": "Reported Speech: must → had to, needn't → didn't have to, Shall I…? → offered",
 "memo": {
  "rule": "Ещё три модальных слова при пересказе с *said* меняются по-особому — смотря *что они значат*: must, needn't, shall.",
  "table": {
   "head": [
    "",
    "Прямая речь",
    "Пересказ с said"
   ],
   "rows": [
    [
     "{b:must}\n«должен»\n→ {o:had to}",
     "\"I {b:must} finish my project.\"\n«Я должен закончить проект».",
     "He said he {o:had to} finish his project.\nОн сказал, что должен закончить проект."
    ],
    [
     "{b:must}\n«наверное»\n→ {p:must}",
     "\"You {b:must} be tired.\"\n«Ты, наверное, устал».",
     "She said I {p:must} be tired.\nОна сказала, что я, наверное, устал."
    ],
    [
     "{b:needn't}\n(сейчас)\n→ {o:didn't need to}\n{o:didn't have to}",
     "\"You {b:needn't} bring anything.\"\n«Можешь ничего не приносить».",
     "She said I {o:didn't need to} bring anything.\nОна сказала, что мне не нужно ничего приносить."
    ],
    [
     "{b:needn't}\n(о будущем)\n→ {o:wouldn't have to}",
     "\"You {b:needn't} wear a uniform at your new school.\"\n«В новой школе тебе не нужно будет носить форму».",
     "He said I {o:wouldn't have to} wear a uniform at my new school.\nОн сказал, что в новой школе мне не придётся носить форму."
    ]
   ]
  },
  "tables": [
   {
    "title": "Shall I…? Shall we…?",
    "head": [
     "",
     "Прямая речь",
     "Пересказ"
    ],
    "rows": [
     [
      "просит совета\n→ {o:should}",
      "\"What {b:shall} I wear?\"\n«Что мне надеть?»",
      "She asked what she {o:should} wear.\nОна спросила, что ей надеть."
     ],
     [
      "спрашивает, что будет\n→ {o:would}",
      "\"When {b:shall} we arrive?\"\n«Когда мы приедем?»",
      "They asked when they {o:would} arrive.\nОни спросили, когда приедут."
     ],
     [
      "предлагает помощь\n→ {o:offered to}",
      "\"{b:Shall} I carry your bag?\"\n«Давай я понесу твою сумку?»",
      "He {o:offered to} carry my bag.\nОн предложил понести мою сумку."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He offered carrying my bag.",
    "good": "He offered to carry my bag.",
    "why": "offered + to + глагол."
   },
   {
    "bad": "She said I didn't needed to come.",
    "good": "She said I didn't need to come.",
    "why": "После didn't — начальная форма."
   },
   {
    "bad": "Kate said I had to be hungry.",
    "good": "Kate said I must be hungry.",
    "why": "Догадка («наверное») — must не меняется."
   }
  ],
  "remember": "must «должен» → {o:had to}, а must «наверное» — всегда {p:must}.",
  "note": "*must* в значении «должен» при пересказе можно и оставить: He said he must finish his project — тоже верно.",
  "examples": [
   {
    "en": "Anna said she had to pack her suitcase.",
    "ru": "Анна сказала, что ей нужно собрать чемодан."
   },
   {
    "en": "Mr Hill said we didn't need to buy tickets.",
    "ru": "Мистер Хилл сказал, что нам не нужно покупать билеты."
   },
   {
    "en": "Tom offered to show us the way.",
    "ru": "Том предложил показать нам дорогу."
   },
   {
    "en": "Lucy said the castle must be very old.",
    "ru": "Люси сказала, что замок, наверное, очень старый."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "must: «должен» или «наверное»?",
   "say": "Как эти слова будут звучать в пересказе с said? Разложи по столбикам.",
   "hint": "Если must можно перевести «наверное, должно быть» — это догадка, must остаётся. Если «должен, нужно» — had to.",
   "items": [
    {
     "cols": [
      "«должен» → had to",
      "«наверное» → must"
     ],
     "why": "must «должен, нужно» при пересказе → had to. must «наверное, должно быть» (догадка) — остаётся must.",
     "cards": [
      {
       "t": "\"I must buy a present for my host family.\"",
       "c": 0,
       "why": "Здесь must — «должен, нужно»: при пересказе → *had to*."
      },
      {
       "t": "\"You must be hungry after the flight.\"",
       "c": 1,
       "why": "Здесь must — «наверное» (догадка): при пересказе остаётся *must*."
      },
      {
       "t": "\"We must be at the airport by six.\"",
       "c": 0,
       "why": "Здесь must — «должен, нужно»: при пересказе → *had to*."
      },
      {
       "t": "\"That must be Anna's suitcase.\"",
       "c": 1,
       "why": "Здесь must — «наверное» (догадка): при пересказе остаётся *must*."
      },
      {
       "t": "\"I must call my parents.\"",
       "c": 0,
       "why": "Здесь must — «должен, нужно»: при пересказе → *had to*."
      },
      {
       "t": "\"She must be very tired.\"",
       "c": 1,
       "why": "Здесь must — «наверное» (догадка): при пересказе остаётся *must*."
      }
     ],
     "retry": {
      "cols": [
       "«должен» → had to",
       "«наверное» → must"
      ],
      "why": "must «должен, нужно» при пересказе → had to. must «наверное, должно быть» (догадка) — остаётся must.",
      "cards": [
       {
        "t": "\"I must finish my essay.\"",
        "c": 0,
        "why": "Здесь must — «должен, нужно»: при пересказе → *had to*."
       },
       {
        "t": "\"He must be Lucy's brother — they look the same.\"",
        "c": 1,
        "why": "Здесь must — «наверное» (догадка): при пересказе остаётся *must*."
       },
       {
        "t": "\"We must leave early.\"",
        "c": 0,
        "why": "Здесь must — «должен, нужно»: при пересказе → *had to*."
       },
       {
        "t": "\"This must be the right street.\"",
        "c": 1,
        "why": "Здесь must — «наверное» (догадка): при пересказе остаётся *must*."
       },
       {
        "t": "\"I must pack my bag.\"",
        "c": 0,
        "why": "Здесь must — «должен, нужно»: при пересказе → *had to*."
       },
       {
        "t": "\"You must be joking!\"",
        "c": 1,
        "why": "Здесь must — «наверное» (догадка): при пересказе остаётся *must*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери вариант",
   "hint": "must «должен» → had to; needn't → didn't need to / didn't have to; Shall I…? (предлагаю помощь) → offered to.",
   "items": [
    {
     "q": "\"I must finish my project,\" said Ben. → Ben said he ___ finish his project.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "must «должен» → *had to*."
      },
      {
       "t": "must to",
       "why": "После must частицу to не ставят. При пересказе — *had to*."
      },
      {
       "t": "has to",
       "why": "has to — настоящее время. После said — *had to*."
      }
     ],
     "retry": {
      "q": "\"We must check out of the hotel,\" said the girls. → The girls said they ___ check out of the hotel.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "must «должны» → *had to*."
       },
       {
        "t": "have to",
        "why": "have to — настоящее время. После said — *had to*."
       },
       {
        "t": "must to",
        "why": "После must частицу to не ставят. При пересказе — *had to*."
       }
      ]
     }
    },
    {
     "q": "\"You needn't take a coat,\" Mum said to me. → Mum said I ___ take a coat.",
     "opts": [
      {
       "t": "didn't need to",
       "ok": true,
       "why": "needn't → *didn't need to* (или didn't have to)."
      },
      {
       "t": "needn't to",
       "why": "После needn't частицу to не ставят. При пересказе — *didn't need to*."
      },
      {
       "t": "didn't needed to",
       "why": "После didn't — начальная форма: didn't *need* to."
      }
     ],
     "retry": {
      "q": "\"You needn't pay for the drinks,\" Mr Hill said to us. → Mr Hill said we ___ pay for the drinks.",
      "opts": [
       {
        "t": "didn't have to",
        "ok": true,
        "why": "needn't → *didn't have to* (или didn't need to)."
       },
       {
        "t": "hadn't to",
        "why": "Так не говорят. Отрицание с have to — *didn't have to*."
       },
       {
        "t": "didn't had to",
        "why": "После didn't — начальная форма: didn't *have* to."
       }
      ]
     }
    },
    {
     "q": "\"Shall I open the window?\" asked Tom. → Tom ___ to open the window.",
     "opts": [
      {
       "t": "offered",
       "ok": true,
       "why": "Shall I…? — Том предлагает помощь: *offered* to open."
      },
      {
       "t": "said",
       "why": "said to open — так не говорят. Предложение помощи пересказываем словом *offered*."
      },
      {
       "t": "asked",
       "why": "asked to open — «попросил разрешения открыть». А Том предлагал помощь: *offered*."
      }
     ],
     "retry": {
      "q": "\"Shall I help you with the dishes?\" Kate asked Mrs Hill. → Kate ___ to help Mrs Hill with the dishes.",
      "opts": [
       {
        "t": "offered",
        "ok": true,
        "why": "Shall I…? — Кейт предлагает помощь: *offered* to help."
       },
       {
        "t": "said",
        "why": "said to help — так не говорят. Предложение помощи пересказываем словом *offered*."
       },
       {
        "t": "told",
        "why": "told to help — так не говорят. Предложение помощи — *offered*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что сказал учитель?",
   "hint": "must «должен» → had to; must «наверное» → must; needn't → didn't need to; shall (совет) → should, (что будет) → would; Shall I…? → offered.",
   "items": [
    {
     "names": [
      "Lucy",
      "Ben"
     ],
     "scene": "Перед экскурсией учитель сказал: \"You must bring your student cards. You needn't bring any money. You must be excited about the trip!\" Люси пропустила урок, Бен пересказывает.",
     "lines": [
      {
       "who": 0,
       "t": "What did the teacher say about the trip?"
      },
      {
       "who": 1,
       "t": "He said we ___ bring our student cards.",
       "opts": [
        {
         "t": "had to",
         "why": "Учитель сказал must «должны» → *had to*.",
         "ok": true
        },
        {
         "t": "didn't have to",
         "why": "didn't have to — «не нужно». А учитель сказал must — «должны»: *had to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about money?"
      },
      {
       "who": 1,
       "t": "He said we ___ bring any money.",
       "opts": [
        {
         "t": "didn't need to",
         "why": "Учитель сказал needn't → *didn't need to*.",
         "ok": true
        },
        {
         "t": "had to",
         "why": "had to — «должны». А учитель сказал needn't — «не нужно»: *didn't need to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Anything else?"
      },
      {
       "who": 1,
       "t": "He said we ___ be excited about the trip!",
       "opts": [
        {
         "t": "must",
         "why": "Это догадка («вы, наверное, рады») — must остаётся *must*.",
         "ok": true
        },
        {
         "t": "had to",
         "why": "had to — «были обязаны». А учитель догадывался («наверное, рады») — остаётся *must*."
        }
       ]
      },
      {
       "who": 0,
       "t": "He was right!"
      }
     ],
     "why": "must «должны» → had to; needn't → didn't need to; must «наверное» → must.",
     "retry": {
      "names": [
       "Tom",
       "Kate"
      ],
      "scene": "Анна спросила миссис Хилл: \"What shall I wear to the party?\" и \"When shall we leave?\" А Люси сказала: \"Shall I lend you my dress?\" Кейт пересказывает это Тому.",
      "lines": [
       {
        "who": 0,
        "t": "What did Anna ask Mrs Hill?"
       },
       {
        "who": 1,
        "t": "She asked what she ___ wear to the party.",
        "opts": [
         {
          "t": "should",
          "why": "Анна просит совета (What shall I…?) → *should*.",
          "ok": true
         },
         {
          "t": "shall",
          "why": "После asked shall меняется: совет → *should*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And?"
       },
       {
        "who": 1,
        "t": "She also asked when they ___ leave.",
        "opts": [
         {
          "t": "would",
          "why": "Анна спрашивает, что будет (When shall we…?) → *would*.",
          "ok": true
         },
         {
          "t": "shall",
          "why": "После asked shall меняется: вопрос о будущем → *would*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did Lucy help?"
       },
       {
        "who": 1,
        "t": "Yes, Lucy ___ to lend her a dress.",
        "opts": [
         {
          "t": "offered",
          "why": "Shall I…? — Люси предлагает помощь: *offered* to lend.",
          "ok": true
         },
         {
          "t": "said",
          "why": "said to lend — так не говорят. Предложение помощи — *offered*."
         }
        ]
       }
      ],
      "why": "What shall I…? → should; When shall we…? → would; Shall I…? (помощь) → offered to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Перескажи: впиши слова",
   "say": "Впиши нужные слова (можно несколько). Если подходят два варианта, засчитаем любой.",
   "hint": "must «должен» → had to; needn't сейчас → didn't need to / didn't have to; needn't о будущем → wouldn't have to.",
   "items": [
    {
     "q": "\"I must go to the bank,\" said Mr Hill. → Mr Hill said he ___ go to the bank.",
     "answers": [
      "had to",
      "must"
     ],
     "why": "must «должен» → *had to* (можно оставить must).",
     "wrong": [
      {
       "a": [
        "has to",
        "have to"
       ],
       "why": "После said настоящее время не нужно: *had to*."
      },
      {
       "a": [
        "must to",
        "had"
       ],
       "why": "Нужно два слова: *had to*."
      }
     ],
     "other": "Два слова: had to.",
     "retry": {
      "q": "\"We must buy some souvenirs,\" said the boys. → The boys said they ___ buy some souvenirs.",
      "answers": [
       "had to",
       "must"
      ],
      "why": "must «должны» → *had to* (можно оставить must).",
      "wrong": [
       {
        "a": [
         "have to",
         "has to"
        ],
        "why": "После said настоящее время не нужно: *had to*."
       },
       {
        "a": [
         "must to",
         "had"
        ],
        "why": "Нужно два слова: *had to*."
       }
      ],
      "other": "Два слова: had to."
     }
    },
    {
     "q": "\"You needn't wait for me,\" Kate said to us. → Kate said we ___ wait for her.",
     "answers": [
      "didn't need to",
      "didn't have to",
      "did not need to",
      "did not have to"
     ],
     "why": "needn't → *didn't need to* или *didn't have to*.",
     "wrong": [
      {
       "a": [
        "needn't to",
        "needn't",
        "need not"
       ],
       "why": "После said needn't меняется: *didn't need to*."
      },
      {
       "a": [
        "don't need to",
        "don't have to"
       ],
       "why": "После said — прошедшее время: *didn't* need to."
      },
      {
       "a": [
        "didn't needed to",
        "didn't had to"
       ],
       "why": "После didn't — начальная форма: didn't *need* to."
      }
     ],
     "other": "Три слова: didn't need to.",
     "retry": {
      "q": "\"You needn't wash the dishes,\" Mrs Hill said to Anna. → Mrs Hill said Anna ___ wash the dishes.",
      "answers": [
       "didn't need to",
       "didn't have to",
       "did not need to",
       "did not have to"
      ],
      "why": "needn't → *didn't need to* или *didn't have to*.",
      "wrong": [
       {
        "a": [
         "needn't to",
         "needn't",
         "need not"
        ],
        "why": "После said needn't меняется: *didn't need to*."
       },
       {
        "a": [
         "doesn't need to",
         "doesn't have to"
        ],
        "why": "После said — прошедшее время: *didn't* need to."
       },
       {
        "a": [
         "didn't needed to",
         "didn't had to"
        ],
        "why": "После didn't — начальная форма: didn't *need* to."
       }
      ],
      "other": "Три слова: didn't need to."
     }
    },
    {
     "q": "\"You needn't do any homework during the holidays,\" the teacher said to us. → The teacher said we ___ do any homework during the holidays.",
     "answers": [
      "wouldn't have to",
      "would not have to"
     ],
     "why": "Каникулы ещё впереди — это о будущем: needn't → *wouldn't have to*.",
     "wrong": [
      {
       "a": [
        "didn't need to",
        "didn't have to",
        "did not need to",
        "did not have to"
       ],
       "why": "Так пересказывают needn't о настоящем. Здесь речь о будущих каникулах: *wouldn't have to*."
      },
      {
       "a": [
        "won't have to",
        "needn't"
       ],
       "why": "После said — шаг назад: *wouldn't have to*."
      }
     ],
     "other": "Четыре слова: wouldn't have to.",
     "retry": {
      "q": "\"You needn't wear a uniform at your new school,\" Dad said to me. → Dad said I ___ wear a uniform at my new school.",
      "answers": [
       "wouldn't have to",
       "would not have to"
      ],
      "why": "В новую школу ещё только идти — это о будущем: needn't → *wouldn't have to*.",
      "wrong": [
       {
        "a": [
         "didn't need to",
         "didn't have to",
         "did not need to",
         "did not have to"
        ],
        "why": "Так пересказывают needn't о настоящем. Здесь речь о будущей школе: *wouldn't have to*."
       },
       {
        "a": [
         "won't have to",
         "needn't"
        ],
        "why": "После said — шаг назад: *wouldn't have to*."
       }
      ],
      "other": "Четыре слова: wouldn't have to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказал — как пересказали",
   "say": "Соедини слова Бена с пересказом.",
   "hint": "Shall I…? (помощь) → offered to; What shall I…? (совет) → should; When shall we…? (что будет) → would; must «должен» → had to; must «наверное» → must; needn't → didn't need to.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Shall I carry your bag?\"",
       "r": "He offered to carry my bag.",
       "why": "Предлагает помощь → *offered to*."
      },
      {
       "l": "\"What shall I do?\"",
       "r": "He asked what he should do.",
       "why": "Просит совета → *should*."
      },
      {
       "l": "\"When shall we get there?\"",
       "r": "He asked when they would get there.",
       "why": "Спрашивает, что будет → *would*."
      },
      {
       "l": "\"I must go.\"",
       "r": "He said he had to go.",
       "why": "must «должен» → *had to*."
      },
      {
       "l": "\"You must be cold.\"",
       "r": "He said I must be cold.",
       "why": "must «наверное» — остаётся *must*."
      },
      {
       "l": "\"You needn't come.\"",
       "r": "He said I didn't need to come.",
       "why": "needn't → *didn't need to*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Shall I make some tea?\"",
        "r": "He offered to make some tea.",
        "why": "Предлагает помощь → *offered to*."
       },
       {
        "l": "\"Where shall I put my coat?\"",
        "r": "He asked where he should put his coat.",
        "why": "Просит совета → *should*."
       },
       {
        "l": "\"What time shall we be back?\"",
        "r": "He asked what time they would be back.",
        "why": "Спрашивает, что будет → *would*."
       },
       {
        "l": "\"I must hurry.\"",
        "r": "He said he had to hurry.",
        "why": "must «должен» → *had to*."
       },
       {
        "l": "\"She must be at home.\"",
        "r": "He said she must be at home.",
        "why": "must «наверное» — остаётся *must*."
       },
       {
        "l": "\"You needn't help me.\"",
        "r": "He said I didn't have to help him.",
        "why": "needn't → *didn't have to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "Shall I…? (помощь) → offered to + глагол; What / Where shall I…? → asked what / where + he/she should; must «наверное» не меняется.",
   "items": [
    {
     "src": "\"Shall I show you the way?\" Tom asked me. → Tom offered …",
     "task": "Перескажи, начиная с данных слов.",
     "answers": [
      "Tom offered to show me the way."
     ],
     "why": "Предложение помощи: *offered to* show; you → *me*.",
     "wrong": [
      {
       "a": [
        "Tom offered showing me the way.",
        "Tom offered show me the way."
       ],
       "why": "После offered — *to* + глагол: offered *to show*."
      },
      {
       "a": [
        "Tom offered to show you the way."
       ],
       "why": "Том предлагал это мне — значит, you → *me*."
      }
     ],
     "other": "Tom offered to …",
     "retry": {
      "src": "\"Shall I take a photo of you?\" Lucy asked us. → Lucy offered …",
      "task": "Перескажи, начиная с данных слов.",
      "answers": [
       "Lucy offered to take a photo of us."
      ],
      "why": "Предложение помощи: *offered to* take; you (нам) → *us*.",
      "wrong": [
       {
        "a": [
         "Lucy offered taking a photo of us.",
         "Lucy offered take a photo of us."
        ],
        "why": "После offered — *to* + глагол: offered *to take*."
       },
       {
        "a": [
         "Lucy offered to take a photo of you."
        ],
        "why": "Люси предлагала это нам — значит, you → *us*."
       }
      ],
      "other": "Lucy offered to …"
     }
    },
    {
     "src": "\"What shall I buy for Mum?\" asked Anna. → Anna asked …",
     "task": "Перескажи, начиная с данных слов.",
     "answers": [
      "Anna asked what she should buy for her mum.",
      "Anna asked what she should buy for her mother.",
      "Anna asked what she should buy for Mum."
     ],
     "why": "Просьба о совете: shall → *should*; порядок как в утверждении: what *she should* buy.",
     "wrong": [
      {
       "a": [
        "Anna asked what she shall buy for her mum.",
        "Anna asked what she shall buy for her mother.",
        "Anna asked what she shall buy for Mum.",
        "Anna asked what she would buy for her mum.",
        "Anna asked what she would buy for her mother.",
        "Anna asked what she would buy for Mum."
       ],
       "why": "Анна просит совета — shall → *should*."
      },
      {
       "a": [
        "Anna asked what should she buy for her mum.",
        "Anna asked what should she buy for her mother.",
        "Anna asked what should she buy for Mum."
       ],
       "why": "В пересказе вопроса — прямой порядок: what *she should* buy."
      }
     ],
     "other": "Anna asked what she …",
     "retry": {
      "src": "\"Where shall I sit?\" asked Ben. → Ben asked …",
      "task": "Перескажи, начиная с данных слов.",
      "answers": [
       "Ben asked where he should sit."
      ],
      "why": "Просьба о совете: shall → *should*; порядок как в утверждении: where *he should* sit.",
      "wrong": [
       {
        "a": [
         "Ben asked where he shall sit.",
         "Ben asked where he would sit."
        ],
        "why": "Бен просит совета — shall → *should*."
       },
       {
        "a": [
         "Ben asked where should he sit."
        ],
        "why": "В пересказе вопроса — прямой порядок: where *he should* sit."
       }
      ],
      "other": "Ben asked where he …"
     }
    },
    {
     "src": "\"You must be tired after the journey,\" Mrs Hill said to Anna. → Mrs Hill said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Mrs Hill said that Anna must be tired after the journey.",
      "Mrs Hill said Anna must be tired after the journey.",
      "Mrs Hill said that she must be tired after the journey.",
      "Mrs Hill said she must be tired after the journey."
     ],
     "why": "Это догадка («наверное, устала») — *must* не меняется; you → *Anna*.",
     "wrong": [
      {
       "a": [
        "Mrs Hill said that Anna had to be tired after the journey.",
        "Mrs Hill said that she had to be tired after the journey.",
        "Mrs Hill said Anna had to be tired after the journey.",
        "Mrs Hill said she had to be tired after the journey."
       ],
       "why": "had to — «была обязана». А миссис Хилл догадывается — остаётся *must*."
      },
      {
       "a": [
        "Mrs Hill said that you must be tired after the journey.",
        "Mrs Hill said you must be tired after the journey."
       ],
       "why": "Миссис Хилл говорила Анне — в пересказе you → *Anna* (she)."
      }
     ],
     "other": "Mrs Hill said (that) Anna must …",
     "retry": {
      "src": "\"Your bag must be very heavy,\" Tom said to me. → Tom said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Tom said that my bag must be very heavy.",
       "Tom said my bag must be very heavy."
      ],
      "why": "Это догадка («наверное, тяжёлая») — *must* не меняется; your (это мне) → *my*.",
      "wrong": [
       {
        "a": [
         "Tom said that my bag had to be very heavy.",
         "Tom said my bag had to be very heavy."
        ],
        "why": "had to — «была обязана». А Том догадывается — остаётся *must*."
       },
       {
        "a": [
         "Tom said that your bag must be very heavy.",
         "Tom said your bag must be very heavy."
        ],
        "why": "Том говорил мне — значит, your → *my*."
       }
      ],
      "other": "Tom said (that) my bag must …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После said — прошедшее время: had to, didn't need to. После offered — to + глагол.",
   "items": [
    {
     "s": "Tom said he has to finish his project.",
     "bad": 3,
     "fix": [
      "had"
     ],
     "why": "После said has to → *had* to.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "После said настоящее время не нужно: *had* to."
      }
     ],
     "retry": {
      "s": "Lucy said she have to call her parents.",
      "bad": 3,
      "fix": [
       "had"
      ],
      "why": "После said have to → *had* to.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "После said настоящее время не нужно: *had* to."
       }
      ]
     }
    },
    {
     "s": "Mum said I don't need to take a coat.",
     "bad": 3,
     "fix": [
      "didn't",
      "did not"
     ],
     "why": "После said — прошедшее время: *didn't* need to.",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "После said — прошедшее время: *didn't*."
      }
     ],
     "retry": {
      "s": "Mr Hill said we don't have to pay.",
      "bad": 4,
      "fix": [
       "didn't",
       "did not"
      ],
      "why": "После said — прошедшее время: *didn't* have to.",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "После said — прошедшее время: *didn't*."
       }
      ]
     }
    },
    {
     "s": "Kate offered helping me with my bags.",
     "bad": 2,
     "fix": [
      "to help"
     ],
     "why": "После offered — *to* + глагол: offered *to help*.",
     "wrong": [
      {
       "a": [
        "help",
        "helped"
       ],
       "why": "После offered нужно *to* + глагол: to help."
      }
     ],
     "retry": {
      "s": "Tom offered carry my suitcase.",
      "bad": 2,
      "fix": [
       "to carry"
      ],
      "why": "После offered — *to* + глагол: offered *to carry*.",
      "wrong": [
       {
        "a": [
         "carrying",
         "carried"
        ],
        "why": "После offered нужно *to* + глагол: to carry."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "must «должен» → had to, must «наверное» → must; needn't → didn't need to (о будущем — wouldn't have to); shall → should / would / offered.",
   "items": [
    {
     "q": "Верно ли пересказаны слова героя?",
     "labels": [
      "Верно",
      "Ошибка"
     ],
     "why": "must → had to или must (по смыслу); needn't → didn't need to / wouldn't have to; shall → should, would, offered.",
     "rows": [
      {
       "s": "Ben: \"I must go.\" → Ben said he had to go.",
       "ok": true,
       "why": "must «должен» → had to — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Kate: \"You must be hungry.\" → Kate said I had to be hungry.",
       "ok": false,
       "why": "Это догадка («наверное, голоден») — остаётся must: Kate said I *must* be hungry.",
       "brief": "Нужно must."
      },
      {
       "s": "Mum: \"You needn't hurry.\" → Mum said I didn't need to hurry.",
       "ok": true,
       "why": "needn't → didn't need to — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Tom: \"Shall I open the door?\" → Tom offered to open the door.",
       "ok": true,
       "why": "Предложение помощи → offered to — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Anna: \"What shall I do?\" → Anna asked what she shall do.",
       "ok": false,
       "why": "Просьба о совете: shall → *should*: Anna asked what she should do.",
       "brief": "Нужно should."
      },
      {
       "s": "Dad: \"You needn't wear a tie at the wedding on Saturday.\" → Dad said I wouldn't have to wear a tie at the wedding on Saturday.",
       "ok": true,
       "why": "Свадьба впереди — needn't о будущем → wouldn't have to. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "retry": {
      "q": "Верно ли пересказаны слова героя?",
      "labels": [
       "Верно",
       "Ошибка"
      ],
      "why": "must → had to или must (по смыслу); needn't → didn't have to; shall → would, offered.",
      "rows": [
       {
        "s": "Lucy: \"I must study.\" → Lucy said she had to study.",
        "ok": true,
        "why": "must «должна» → had to — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Tom: \"That must be our bus.\" → Tom said that had to be our bus.",
        "ok": false,
        "why": "Это догадка («наверное, наш автобус») — остаётся must: Tom said that *must* be our bus.",
        "brief": "Нужно must."
       },
       {
        "s": "Kate: \"Shall I make sandwiches?\" → Kate offered making sandwiches.",
        "ok": false,
        "why": "После offered — to + глагол: Kate offered *to make* sandwiches.",
        "brief": "Нужно to make."
       },
       {
        "s": "Dad: \"You needn't call me.\" → Dad said I didn't have to call him.",
        "ok": true,
        "why": "needn't → didn't have to — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Ben: \"When shall we meet?\" → Ben asked when we would meet.",
        "ok": true,
        "why": "Вопрос о том, что будет: shall → would — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Mrs Hill: \"You must be Anna!\" → Mrs Hill said I must be Anna.",
        "ok": true,
        "why": "Догадка («вы, наверное, Анна») — must остаётся. Всё верно.",
        "brief": "Всё верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Какие must останутся?",
   "hint": "Догадка — must можно заменить на «наверное, должно быть». Обязанность — «нужно, должен».",
   "items": [
    {
     "task": "Люси встречает Анну в аэропорту. Нажми на те must, которые при пересказе с said останутся must (значат «наверное»).",
     "text": "\"You must be Anna! You must be hungry after your journey. We must hurry because dinner is ready. Then I must show you your room.\"",
     "ok": [
      1,
      5
     ],
     "notes": {
      "12": "Здесь must — «нам нужно поспешить»: при пересказе → had to.",
      "20": "Здесь must — «мне нужно показать»: при пересказе → had to."
     },
     "why": "must «наверное»: must be Anna, must be hungry — остаются. must «нужно»: must hurry, must show — станут had to.",
     "retry": {
      "task": "Мистер Хилл помогает Анне с багажом. Нажми на те must, которые при пересказе с said останутся must (значат «наверное»).",
      "text": "\"This must be your suitcase. I must carry it upstairs. You must be very tired. We must have dinner at seven.\"",
      "ok": [
       1,
       11
      ],
      "notes": {
       "6": "Здесь must — «мне нужно отнести»: при пересказе → had to.",
       "16": "Здесь must — «нам нужно поужинать в семь»: при пересказе → had to."
      },
      "why": "must «наверное»: must be your suitcase, must be tired — остаются. must «нужно»: must carry, must have dinner — станут had to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее.",
   "hint": "offered to + глагол; needn't → didn't need to; shall (совет) → should.",
   "items": [
    {
     "ru": "Том предложил понести мой чемодан.",
     "words": [
      "Tom",
      "offered",
      "to",
      "carry",
      "my",
      "suitcase"
     ],
     "extra": [
      "carrying"
     ],
     "extraWhy": {
      "carrying": "После offered — to + начальная форма: offered to *carry*."
     },
     "answer": "Tom offered to carry my suitcase.",
     "why": "offered *to carry*.",
     "other": "Начни с Tom offered to…",
     "retry": {
      "ru": "Кейт предложила показать нам город.",
      "words": [
       "Kate",
       "offered",
       "to",
       "show",
       "us",
       "the",
       "city"
      ],
      "extra": [
       "showing"
      ],
      "extraWhy": {
       "showing": "После offered — to + начальная форма: offered to *show*."
      },
      "answer": "Kate offered to show us the city.",
      "why": "offered *to show*.",
      "other": "Начни с Kate offered to…"
     }
    },
    {
     "ru": "Мама сказала, что мне не нужно брать зонт.",
     "words": [
      "Mum",
      "said",
      "I",
      "didn't",
      "need",
      "to",
      "take",
      "an",
      "umbrella"
     ],
     "extra": [
      "needn't"
     ],
     "extraWhy": {
      "needn't": "После said needn't меняется на *didn't need to*."
     },
     "answer": "Mum said I didn't need to take an umbrella.",
     "why": "needn't → *didn't need to*.",
     "other": "Начни с Mum said I didn't…",
     "retry": {
      "ru": "Бен спросил, что ему делать.",
      "words": [
       "Ben",
       "asked",
       "what",
       "he",
       "should",
       "do"
      ],
      "extra": [
       "shall"
      ],
      "extraWhy": {
       "shall": "Просьба о совете: shall → *should*."
      },
      "answer": "Ben asked what he should do.",
      "why": "What shall I do? → asked what he *should* do.",
      "other": "Начни с Ben asked what he…"
     }
    }
   ]
  }
 ]
};
