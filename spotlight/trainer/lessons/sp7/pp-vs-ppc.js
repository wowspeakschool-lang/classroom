/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-pp-vs-ppc",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "Present Perfect vs Present Perfect Continuous",
 "title": "I've bought или I've been shopping? Результат и процесс",
 "video": "10+/10+/Present Perfect vs Present Perfect Continuous/Present Perfect vs Present Perfect Continuous 06.11.mp4",
 "memo": {
  "rule": "Оба времени — о прошлом, которое связано с *сейчас*. {b:Present Perfect} — важен *результат*: что готово, сколько сделано. {o:Present Perfect Continuous} — важен *процесс*: как долго, или видны следы занятия.",
  "table": {
   "head": [
    "",
    "{b:Результат}\nhave + V3",
    "{o:Процесс}\nhave been + -ing"
   ],
   "rows": [
    [
     "Что важно",
     "что *готово*, *сколько* штук",
     "*как долго*, чем занимался"
    ],
    [
     "Пример",
     "She {b:has bought} a new dress.\nОна купила новое платье.",
     "They {o:have been swimming} all day.\nОни плавают весь день."
    ],
    [
     "Пример",
     "I {b:have written} three emails.\nЯ написал три письма.",
     "I {o:have been writing} emails all morning.\nЯ всё утро пишу письма."
    ],
    [
     "Что видно",
     "He {b:has broken} his leg.\nОн сломал ногу (нога в гипсе).",
     "He's got a tan. He {o:has been sunbathing}.\nОн загорел — загорал на солнце."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "{b:Результат}",
     "{o:Процесс}"
    ],
    "rows": [
     [
      "just, already, yet\nthree, how many",
      "all day, all morning\nhow long, for, since"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I've been writing three emails.",
    "good": "I've written three emails.",
    "why": "Сколько штук — результат: *have written*."
   },
   {
    "bad": "They have swum all day.",
    "good": "They have been swimming all day.",
    "why": "all day — процесс, как долго: *have been swimming*."
   },
   {
    "bad": "Your face is red. Have you run?",
    "good": "Your face is red. Have you been running?",
    "why": "Видны следы занятия — *have been + -ing*."
   }
  ],
  "remember": "Что готово, сколько — {b:have done}. Как долго, откуда следы — {o:have been doing}.",
  "note": "Глаголы know, like, have («иметь») в Continuous не ставят — им посвящён отдельный урок.",
  "examples": [
   {
    "en": "She has just bought a new dress.",
    "ru": "Она только что купила новое платье."
   },
   {
    "en": "They have been shopping all day.",
    "ru": "Они весь день ходят по магазинам."
   },
   {
    "en": "He's got a tan. He's been sunbathing.",
    "ru": "Он загорел. Он загорал на солнце."
   },
   {
    "en": "I've spent all my pocket money!",
    "ru": "Я потратил все карманные деньги!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Результат или процесс?",
   "hint": "Что готово, сколько сделано — *have + V3* (Present Perfect). Как долго, или видны следы занятия — *have been + -ing* (Present Perfect Continuous).",
   "items": [
    {
     "q": "Look! I ___ a new pair of trainers.",
     "opts": [
      {
       "t": "have bought",
       "ok": true,
       "why": "Кроссовки уже куплены — вот они. Важен результат: *have bought*."
      },
      {
       "t": "have been buying",
       "why": "Continuous — о процессе («всё покупаю и покупаю»). А тут вещь уже куплена — результат: *have bought*."
      }
     ],
     "retry": {
      "q": "Mum ___ a cake. Do you want a piece?",
      "opts": [
       {
        "t": "has made",
        "ok": true,
        "why": "Торт готов, можно взять кусок — результат: *has made*."
       },
       {
        "t": "has been making",
        "why": "Continuous — о процессе. А торт уже готов — результат: *has made*."
       }
      ]
     }
    },
    {
     "q": "We ___ for a present for Dad all morning, but we can't find anything.",
     "opts": [
      {
       "t": "have been looking",
       "ok": true,
       "why": "*all morning* — как долго, и поиск ещё идёт: *have been looking*."
      },
      {
       "t": "have looked",
       "why": "*all morning* — важна длительность, процесс: *have been looking*."
      }
     ],
     "retry": {
      "q": "Kate ___ on dresses for two hours! She can't choose.",
      "opts": [
       {
        "t": "has been trying",
        "ok": true,
        "why": "*for two hours* — как долго, и она ещё меряет: *has been trying*."
       },
       {
        "t": "has tried",
        "why": "*for two hours* — важна длительность, процесс: *has been trying*."
       }
      ]
     }
    },
    {
     "q": "Ann ___ three birthday cards today.",
     "opts": [
      {
       "t": "has written",
       "ok": true,
       "why": "*three cards* — сколько штук, результат: *has written*."
      },
      {
       "t": "has been writing",
       "why": "Когда говорим, *сколько* сделано (three cards), — результат: *has written*."
      }
     ],
     "retry": {
      "q": "Tom ___ five T-shirts this week.",
      "opts": [
       {
        "t": "has bought",
        "ok": true,
        "why": "*five T-shirts* — сколько штук, результат: *has bought*."
       },
       {
        "t": "has been buying",
        "why": "Когда говорим, *сколько* сделано (five T-shirts), — результат: *has bought*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что здесь важно?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Ищи подсказки: число (three, five), just — результат; all day, since, for — процесс.",
   "items": [
    {
     "cols": [
      "Результат (have done)",
      "Процесс (have been doing)"
     ],
     "why": "Результат — что готово, сколько сделано: *have + V3*. Процесс — как долго: *have been + -ing*.",
     "cards": [
      {
       "t": "I've bought a present for Mum.",
       "c": 0,
       "why": "Подарок куплен — результат."
      },
      {
       "t": "She's spent all her money.",
       "c": 0,
       "why": "Денег не осталось — результат."
      },
      {
       "t": "We've visited five shops today.",
       "c": 0,
       "why": "*five shops* — сколько, результат."
      },
      {
       "t": "They've been shopping since morning.",
       "c": 1,
       "why": "*since morning* — как долго: процесс."
      },
      {
       "t": "He's been saving money for a year.",
       "c": 1,
       "why": "*for a year* — как долго: процесс."
      },
      {
       "t": "I've been waiting for the bus for twenty minutes.",
       "c": 1,
       "why": "*for twenty minutes* — как долго: процесс."
      }
     ],
     "retry": {
      "cols": [
       "Результат (have done)",
       "Процесс (have been doing)"
      ],
      "why": "Результат — что готово, сколько сделано: *have + V3*. Процесс — как долго: *have been + -ing*.",
      "cards": [
       {
        "t": "Dad has just paid for the shopping.",
        "c": 0,
        "why": "*just* — только что сделано, результат."
       },
       {
        "t": "I've tried on four pairs of jeans.",
        "c": 0,
        "why": "*four pairs* — сколько, результат."
       },
       {
        "t": "Sally has broken her new phone.",
        "c": 0,
        "why": "Телефон сломан — результат."
       },
       {
        "t": "We've been walking around the market all day.",
        "c": 1,
        "why": "*all day* — как долго: процесс."
       },
       {
        "t": "Kate has been looking for a dress for hours.",
        "c": 1,
        "why": "*for hours* — как долго: процесс."
       },
       {
        "t": "The baby has been crying since six o'clock.",
        "c": 1,
        "why": "*since six o'clock* — как долго: процесс."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После магазинов",
   "say": "Выбери подходящую форму.",
   "hint": "Что готово, сколько сделано — *have + V3* (Present Perfect). Как долго, или видны следы занятия — *have been + -ing* (Present Perfect Continuous).",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Джек вернулся домой с пакетами — усталый и в грязных ботинках.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, you look tired! What ___?",
       "opts": [
        {
         "t": "have you been doing",
         "ok": true,
         "why": "Видно, что он устал — спрашиваем, чем он *занимался*: процесс."
        },
        {
         "t": "have you done",
         "why": "*What have you done?* — «Что ты натворил?», о результате. А мама видит усталость и спрашивает о занятии: *have you been doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ in town all day with Ben.",
       "opts": [
        {
         "t": "have been shopping",
         "ok": true,
         "why": "*all day* — как долго: *have been shopping*."
        },
        {
         "t": "have shopped",
         "why": "*all day* — важна длительность, процесс: *have been shopping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh! And ___ anything nice?",
       "opts": [
        {
         "t": "have you bought",
         "ok": true,
         "why": "Мама спрашивает о результате — что куплено: *have you bought*."
        },
        {
         "t": "have you been buying",
         "why": "Важно, что в итоге куплено, — результат: *have you bought*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! I ___ a new jacket and two T-shirts.",
       "opts": [
        {
         "t": "have bought",
         "ok": true,
         "why": "Вещи куплены, их можно посчитать — результат: *have bought*."
        },
        {
         "t": "have been buying",
         "why": "Когда называем, что и сколько куплено, — результат: *have bought*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! But why are your shoes so dirty?"
      },
      {
       "who": 1,
       "t": "Oh, it ___ all afternoon!",
       "opts": [
        {
         "t": "has been raining",
         "ok": true,
         "why": "Грязные ботинки — следы дождя, и шёл он долго: *has been raining*."
        },
        {
         "t": "has rained",
         "why": "Ботинки грязные — это следы процесса, и *all afternoon* — как долго: *has been raining*."
        }
       ]
      }
     ],
     "why": "Видны следы или важно, как долго, — *have been + -ing*. Что готово, что куплено — *have + V3*.",
     "retry": {
      "names": [
       "Lily",
       "Dad"
      ],
      "scene": "Лили видит, что у папы все руки в голубой краске.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, your hands are blue! What ___?",
        "opts": [
         {
          "t": "have you been doing",
          "ok": true,
          "why": "Видны следы (краска на руках) — спрашиваем о занятии: *have you been doing*."
         },
         {
          "t": "have you done",
          "why": "*What have you done?* — «Что ты натворил?», о результате. Лили видит следы и спрашивает о занятии: *have you been doing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ the fence since lunch.",
        "opts": [
         {
          "t": "have been painting",
          "ok": true,
          "why": "*since lunch* — как долго: *have been painting*."
         },
         {
          "t": "have painted",
          "why": "*since lunch* — важна длительность, процесс: *have been painting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! ___ it?",
        "opts": [
         {
          "t": "Have you finished",
          "ok": true,
          "why": "Спрашиваем о результате — закончил ли: *Have you finished*."
         },
         {
          "t": "Have you been finishing",
          "why": "finish — «закончить», это результат, а не процесс: *Have you finished*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___ the whole fence. Come and see!",
        "opts": [
         {
          "t": "have painted",
          "ok": true,
          "why": "*the whole fence* — весь забор покрашен, результат: *have painted*."
         },
         {
          "t": "have been painting",
          "why": "Важно, что забор готов целиком, — результат: *have painted*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It looks great!"
       }
      ],
      "why": "Видны следы или важно, как долго, — *have been + -ing*. Что готово, что куплено — *have + V3*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "say": "Впиши have/has и глагол из скобок.",
   "hint": "Что готово, сколько сделано — *have + V3* (Present Perfect). Как долго, или видны следы занятия — *have been + -ing* (Present Perfect Continuous).",
   "items": [
    {
     "q": "My feet hurt. I ___ (walk) around the shops all day.",
     "answers": [
      "have been walking",
      "'ve been walking"
     ],
     "why": "*all day* и ноги болят — процесс: *have been walking*.",
     "wrong": [
      {
       "a": [
        "have walked",
        "'ve walked"
       ],
       "why": "*all day* — как долго: нужен процесс, *have been walking*."
      },
      {
       "a": [
        "walked"
       ],
       "why": "Впиши и have: ноги болят сейчас, а ходил весь день — *have been walking*."
      }
     ],
     "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing.",
     "retry": {
      "q": "Sam is hot and red. He ___ (run) in the park.",
      "answers": [
       "has been running",
       "'s been running"
      ],
      "why": "Он красный и горячий — следы занятия: *has been running*.",
      "wrong": [
       {
        "a": [
         "has run",
         "'s run"
        ],
        "why": "Видны следы процесса (красный, горячий): *has been running*."
       },
       {
        "a": [
         "ran"
        ],
        "why": "Впиши и has: следы видны сейчас — *has been running*."
       }
      ],
      "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing."
     }
    },
    {
     "q": "Look! Emma ___ (buy) a new bike.",
     "answers": [
      "has bought",
      "'s bought"
     ],
     "why": "Велосипед уже есть — результат: *has bought*.",
     "wrong": [
      {
       "a": [
        "has been buying",
        "'s been buying"
       ],
       "why": "Велосипед куплен — важен результат: *has bought*."
      },
      {
       "a": [
        "has buyed",
        "has buy"
       ],
       "why": "buy — неправильный глагол: bought."
      }
     ],
     "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing.",
     "retry": {
      "q": "I ___ (finish) my project. Can I go out now?",
      "answers": [
       "have finished",
       "'ve finished"
      ],
      "why": "Проект готов — результат: *have finished*.",
      "wrong": [
       {
        "a": [
         "have been finishing",
         "'ve been finishing"
        ],
        "why": "Проект готов — важен результат: *have finished*."
       },
       {
        "a": [
         "finished"
        ],
        "why": "Впиши и have: проект готов сейчас — *have finished*."
       }
      ],
      "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing."
     }
    },
    {
     "q": "We ___ (save) money for a new computer since January.",
     "answers": [
      "have been saving",
      "'ve been saving"
     ],
     "why": "*since January* — как долго, и мы ещё копим: *have been saving*.",
     "wrong": [
      {
       "a": [
        "have saved",
        "'ve saved"
       ],
       "why": "*since January* — важна длительность: *have been saving*."
      },
      {
       "a": [
        "saved"
       ],
       "why": "Впиши и have: копим с января до сих пор — *have been saving*."
      }
     ],
     "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing.",
     "retry": {
      "q": "They ___ (wait) for the sales for two weeks.",
      "answers": [
       "have been waiting",
       "'ve been waiting"
      ],
      "why": "*for two weeks* — как долго: *have been waiting*.",
      "wrong": [
       {
        "a": [
         "have waited",
         "'ve waited"
        ],
        "why": "*for two weeks* — важна длительность: *have been waiting*."
       },
       {
        "a": [
         "waited"
        ],
        "why": "Впиши и have: ждут две недели до сих пор — *have been waiting*."
       }
      ],
      "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing."
     }
    },
    {
     "q": "Oh no! I ___ (lose) my wallet.",
     "answers": [
      "have lost",
      "'ve lost"
     ],
     "why": "Кошелька нет — результат: *have lost*.",
     "wrong": [
      {
       "a": [
        "have been losing",
        "'ve been losing"
       ],
       "why": "Кошелёк потерян — это результат: *have lost*."
      },
      {
       "a": [
        "have losed"
       ],
       "why": "lose — неправильный глагол: lost."
      }
     ],
     "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing.",
     "retry": {
      "q": "Dad ___ (break) his glasses. He can't read.",
      "answers": [
       "has broken",
       "'s broken"
      ],
      "why": "Очки сломаны, читать нельзя — результат: *has broken*.",
      "wrong": [
       {
        "a": [
         "has been breaking",
         "'s been breaking"
        ],
        "why": "Очки сломаны — это результат: *has broken*."
       },
       {
        "a": [
         "has broke",
         "has breaked"
        ],
        "why": "break — неправильный глагол: broken."
       }
      ],
      "other": "Результат (что готово, сколько) — have/has + V3. Процесс (как долго, следы) — have/has been + -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему так?",
   "hint": "Видны следы занятия — *have been + -ing*. Дело сделано, есть результат — *have + V3*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Your hands are dirty.",
       "r": "Have you been gardening?",
       "why": "Грязные руки — следы занятия: *have been gardening*."
      },
      {
       "l": "The kitchen is clean now.",
       "r": "Mum has cleaned it.",
       "why": "Кухня чистая — результат: *has cleaned*."
      },
      {
       "l": "He's very hot and tired.",
       "r": "He's been playing football.",
       "why": "Жарко и устал — следы занятия: *has been playing*."
      },
      {
       "l": "Look at my new shoes!",
       "r": "I've bought them today.",
       "why": "Туфли уже есть — результат: *have bought*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's no money in my purse.",
        "r": "I've spent it all.",
        "why": "Денег нет — результат: *have spent*."
       },
       {
        "l": "Her face is red.",
        "r": "She's been running.",
        "why": "Красное лицо — следы занятия: *has been running*."
       },
       {
        "l": "The fence is green now.",
        "r": "Dad has painted it.",
        "why": "Забор зелёный — результат: *has painted*."
       },
       {
        "l": "Why are you so wet?",
        "r": "I've been walking in the rain.",
        "why": "Мокрый — следы занятия: *have been walking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где процесс?",
   "hint": "Процесс — *been + -ing*. Нажимай на сам глагол с -ing.",
   "items": [
    {
     "task": "Нажми на все глаголы, где важен процесс (have been + -ing).",
     "text": "Anna has been shopping all morning. She has bought two dresses and a bag. She has been looking for shoes for an hour, but she hasn't found any. Her feet hurt because she has been walking a lot!",
     "ok": [
      3,
      17,
      35
     ],
     "notes": {
      "8": "*has bought* — результат (Present Perfect), а не процесс.",
      "26": "*hasn't found* — результат (Present Perfect), а не процесс."
     },
     "why": "Процесс: *has been shopping*, *has been looking*, *has been walking*. Результат: has bought, hasn't found.",
     "retry": {
      "task": "Нажми на все глаголы, где важен процесс (have been + -ing).",
      "text": "Ben and Tom have been playing computer games since lunch. They have finished three levels. Their mum has been calling them for ten minutes, but they haven't heard her. Now she has switched off the computer!",
      "ok": [
       5,
       19
      ],
      "notes": {
       "12": "*have finished* — результат (Present Perfect), а не процесс.",
       "27": "*haven't heard* — результат (Present Perfect), а не процесс.",
       "32": "*has switched off* — результат (Present Perfect), а не процесс."
      },
      "why": "Процесс: *have been playing*, *has been calling*. Результат: have finished, haven't heard, has switched off."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "Что готово, сколько сделано — *have + V3* (Present Perfect). Как долго, или видны следы занятия — *have been + -ing* (Present Perfect Continuous).",
   "items": [
    {
     "src": "I've written two emails.",
     "task": "Скажи, что пишешь письма всё утро (all morning).",
     "answers": [
      "I've been writing emails all morning.",
      "I have been writing emails all morning."
     ],
     "why": "*all morning* — процесс: I've *been writing* emails all morning.",
     "wrong": [
      {
       "a": [
        "I've written emails all morning.",
        "I have written emails all morning."
       ],
       "why": "*all morning* — как долго: нужно *have been writing*."
      },
      {
       "a": [
        "I've been writing two emails all morning."
       ],
       "why": "С числом (two emails) говорят о результате. Для процесса число убираем: I've been writing emails all morning."
      }
     ],
     "other": "I've been writing emails all morning.",
     "retry": {
      "src": "Kate has tried on three dresses.",
      "task": "Скажи, что Кейт меряет платья уже час (for an hour).",
      "answers": [
       "Kate has been trying on dresses for an hour.",
       "Kate's been trying on dresses for an hour."
      ],
      "why": "*for an hour* — процесс: Kate has *been trying* on dresses for an hour.",
      "wrong": [
       {
        "a": [
         "Kate has tried on dresses for an hour."
        ],
        "why": "*for an hour* — как долго: нужно *has been trying*."
       },
       {
        "a": [
         "Kate has been trying on three dresses for an hour."
        ],
        "why": "С числом говорят о результате. Для процесса число убираем: Kate has been trying on dresses…"
       }
      ],
      "other": "Kate has been trying on dresses for an hour."
     }
    },
    {
     "src": "She's been painting her room.",
     "task": "Скажи, что комната готова — уже покрашена (результат).",
     "answers": [
      "She's painted her room.",
      "She has painted her room.",
      "She's already painted her room.",
      "She has already painted her room."
     ],
     "why": "Результат — *have/has + V3*: She has painted her room.",
     "wrong": [
      {
       "a": [
        "She has been painted her room.",
        "She's been painted her room."
       ],
       "why": "Для результата *been* не нужен: She *has painted* her room."
      },
      {
       "a": [
        "She has paint her room."
       ],
       "why": "После has — третья форма: *painted*."
      }
     ],
     "other": "She has painted her room.",
     "retry": {
      "src": "Tom has been making a cake.",
      "task": "Скажи, что торт готов (результат).",
      "answers": [
       "Tom has made a cake.",
       "Tom's made a cake."
      ],
      "why": "Результат — *have/has + V3*: Tom has made a cake.",
      "wrong": [
       {
        "a": [
         "Tom has been made a cake."
        ],
        "why": "Для результата *been* не нужен: Tom *has made* a cake."
       },
       {
        "a": [
         "Tom has maked a cake."
        ],
        "why": "make — неправильный глагол: *made*."
       }
      ],
      "other": "Tom has made a cake."
     }
    },
    {
     "src": "They've been shopping.",
     "task": "Спроси, как долго они ходят по магазинам (How long…?).",
     "answers": [
      "How long have they been shopping?"
     ],
     "why": "Как долго — процесс: How long *have they been shopping*?",
     "wrong": [
      {
       "a": [
        "How long have they shopped?"
       ],
       "why": "*How long* — о длительности: have they *been shopping*."
      },
      {
       "a": [
        "How long they have been shopping?"
       ],
       "why": "В вопросе *have* стоит перед they: How long *have they* been shopping?"
      }
     ],
     "other": "How long have they been shopping?",
     "retry": {
      "src": "You've been waiting.",
      "task": "Спроси, как долго ты ждёшь (How long…?).",
      "answers": [
       "How long have you been waiting?"
      ],
      "why": "Как долго — процесс: How long *have you been waiting*?",
      "wrong": [
       {
        "a": [
         "How long have you waited?"
        ],
        "why": "*How long* — о длительности: have you *been waiting*."
       },
       {
        "a": [
         "How long you have been waiting?"
        ],
        "why": "В вопросе *have* стоит перед you: How long *have you* been waiting?"
       }
      ],
      "other": "How long have you been waiting?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Подходит ли время?",
   "hint": "Сколько сделано, что готово — *have + V3*. Как долго, следы занятия — *have been + -ing*.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I've been reading three books this month.",
       "ok": false,
       "why": "*three books* — сколько, результат: I've *read* three books.",
       "brief": "Сколько — have + V3."
      },
      {
       "s": "She's got a tan. She's been sunbathing.",
       "ok": true,
       "why": "Всё верно: загар — следы занятия, *has been sunbathing*.",
       "brief": "Следы — been + -ing."
      },
      {
       "s": "We've been waiting for an hour!",
       "ok": true,
       "why": "Всё верно: *for an hour* — процесс.",
       "brief": "Как долго — been + -ing."
      },
      {
       "s": "Look! I've been buying a new phone.",
       "ok": false,
       "why": "Телефон уже куплен — результат: I've *bought* a new phone.",
       "brief": "Готово — have + V3."
      },
      {
       "s": "He has broken his arm, so he can't play tennis.",
       "ok": true,
       "why": "Всё верно: рука сломана — результат.",
       "brief": "Результат — have + V3."
      }
     ],
     "why": "Сколько сделано, что готово — *have + V3*. Как долго, следы занятия — *have been + -ing*.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "They have been swimming all day.",
        "ok": true,
        "why": "Всё верно: *all day* — процесс.",
        "brief": "Как долго — been + -ing."
       },
       {
        "s": "I've been sending five messages today.",
        "ok": false,
        "why": "*five messages* — сколько, результат: I've *sent* five messages.",
        "brief": "Сколько — have + V3."
       },
       {
        "s": "Your eyes are red. Have you been crying?",
        "ok": true,
        "why": "Всё верно: красные глаза — следы, *have been crying*.",
        "brief": "Следы — been + -ing."
       },
       {
        "s": "Oh no! I've been losing my keys!",
        "ok": false,
        "why": "Ключей нет — результат: I've *lost* my keys.",
        "brief": "Результат — have + V3."
       },
       {
        "s": "Mum has just bought some bread.",
        "ok": true,
        "why": "Всё верно: *just* — только что, результат.",
        "brief": "just — have + V3."
       }
      ],
      "why": "Сколько сделано, что готово — *have + V3*. Как долго, следы занятия — *have been + -ing*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Какие слова говорят о результате (сколько, уже), а какое — о длительности?",
   "items": [
    {
     "q": "Какая подсказка — для have been + -ing?",
     "cards": [
      {
       "t": "all day",
       "ok": true,
       "why": "*all day* — как долго: процесс, *have been + -ing*. Остальные — о результате."
      },
      {
       "t": "just",
       "why": "*just* — только что сделано: результат, have + V3."
      },
      {
       "t": "already",
       "why": "*already* — уже сделано: результат, have + V3."
      },
      {
       "t": "three times",
       "why": "*three times* — сколько раз: результат, have + V3."
      },
      {
       "t": "two presents",
       "why": "*two presents* — сколько штук: результат, have + V3."
      }
     ],
     "why": "Лишнее — *all day*: это о длительности (have been + -ing). Остальные — о результате (have + V3).",
     "retry": {
      "q": "Какая подсказка — для have been + -ing?",
      "cards": [
       {
        "t": "for hours",
        "ok": true,
        "why": "*for hours* — как долго: процесс, *have been + -ing*. Остальные — о результате."
       },
       {
        "t": "yet",
        "why": "*yet* — ещё не / уже: результат, have + V3."
       },
       {
        "t": "five emails",
        "why": "*five emails* — сколько штук: результат, have + V3."
       },
       {
        "t": "just",
        "why": "*just* — только что сделано: результат, have + V3."
       },
       {
        "t": "already",
        "why": "*already* — уже сделано: результат, have + V3."
       }
      ],
      "why": "Лишнее — *for hours*: это о длительности (have been + -ing). Остальные — о результате (have + V3)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на глагол с ошибкой и напиши, как правильно (можно два слова).",
   "hint": "Есть подсказка длительности (all morning, since, for) или видны следы — нужно *been + -ing*.",
   "items": [
    {
     "s": "We have walked around the market all morning.",
     "bad": 2,
     "fix": [
      "been walking"
     ],
     "why": "*all morning* — процесс: We have *been walking* around the market all morning.",
     "wrong": [
      {
       "a": [
        "walking"
       ],
       "why": "Не хватает *been*: have *been* walking."
      }
     ],
     "retry": {
      "s": "They have played tennis since two o'clock.",
      "bad": 2,
      "fix": [
       "been playing"
      ],
      "why": "*since two o'clock* — процесс: They have *been playing* tennis since two o'clock.",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "Не хватает *been*: have *been* playing."
       }
      ]
     }
    },
    {
     "s": "Your face is red. Have you run?",
     "bad": 6,
     "fix": [
      "been running"
     ],
     "why": "Красное лицо — следы занятия: Have you *been running*?",
     "wrong": [
      {
       "a": [
        "running"
       ],
       "why": "Не хватает *been*: have *been* running."
      }
     ],
     "retry": {
      "s": "You're all wet! Have you swum?",
      "bad": 5,
      "fix": [
       "been swimming"
      ],
      "why": "Мокрый — следы занятия: Have you *been swimming*?",
      "wrong": [
       {
        "a": [
         "swimming"
        ],
        "why": "Не хватает *been*: have *been* swimming."
       }
      ]
     }
    },
    {
     "s": "My sister has talked on the phone for an hour.",
     "bad": 3,
     "fix": [
      "been talking"
     ],
     "why": "*for an hour* — процесс: My sister has *been talking* on the phone for an hour.",
     "wrong": [
      {
       "a": [
        "talking"
       ],
       "why": "Не хватает *been*: has *been* talking."
      }
     ],
     "retry": {
      "s": "I have looked for my keys for twenty minutes.",
      "bad": 2,
      "fix": [
       "been looking"
      ],
      "why": "*for twenty minutes* — процесс: I have *been looking* for my keys for twenty minutes.",
      "wrong": [
       {
        "a": [
         "looking"
        ],
        "why": "Не хватает *been*: have *been* looking."
       }
      ]
     }
    }
   ]
  }
 ]
};
