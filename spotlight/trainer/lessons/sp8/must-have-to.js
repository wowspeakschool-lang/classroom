/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-must-have-to",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "must/mustn't",
 "title": "must и have to: «должен» и «приходится»; don't have to — «не нужно»",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*must* — «должен»: так считаю я сам, так велит долг или строгое правило. *have to* — «приходится»: так сложились обстоятельства. *don't have to* — «не нужно»: можно делать, а можно и нет.",
  "table": {
   "head": [
    "",
    "Пример",
    "Когда"
   ],
   "rows": [
    [
     "{b:must}",
     "I {b:must} revise for the test.\nЯ должен повторить материал к контрольной.",
     "я сам так решил; долг; строгое правило"
    ],
    [
     "{o:have to}\n{o:has to}",
     "We {o:have to} walk — the bus is late.\nПриходится идти пешком — автобус опаздывает.",
     "так сложилось, выбора нет"
    ],
    [
     "{p:don't have to}\n{p:doesn't have to}",
     "You {p:don't have to} come.\nТебе не обязательно приходить.",
     "не нужно, но можно"
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма",
    "head": [
     "",
     "must",
     "have to"
    ],
    "rows": [
     [
      "I, you, we, they",
      "We {b:must} study.\nМы должны учиться.",
      "We {o:have to} study.\nНам приходится учиться."
     ],
     [
      "he, she, it",
      "He {b:must} study.\n*без -s, без to*",
      "He {o:has to} study.\n*has*, а не have"
     ],
     [
      "не нужно",
      "",
      "We {p:don't have to} study.\nHe {p:doesn't have to} study."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He musts study harder.",
    "good": "He must study harder.",
    "why": "*must* не меняется: без -s."
   },
   {
    "bad": "You must to wear a uniform.",
    "good": "You must wear a uniform.",
    "why": "После *must* — глагол без to."
   },
   {
    "bad": "My sister have to get up at six.",
    "good": "My sister has to get up at six.",
    "why": "she — *has to*."
   }
  ],
  "remember": "{b:must} + глагол *без to*: must go. {o:have to} — *с to*: have to go. «Не нужно» — {p:don't / doesn't have to}.",
  "note": "*Не путай:* don't have to — «не нужно, можно не делать», а не «нельзя».",
  "examples": [
   {
    "en": "I must work harder this term.",
    "ru": "Я должен лучше заниматься в этой четверти."
   },
   {
    "en": "Visitors must sign in at reception.",
    "ru": "Посетители должны отметиться у входа."
   },
   {
    "en": "My laptop is broken, so I have to use my brother's.",
    "ru": "Мой ноутбук сломался, поэтому приходится пользоваться ноутбуком брата."
   },
   {
    "en": "You don't have to buy the books — the school gives them to us.",
    "ru": "Книги покупать не нужно — школа даёт их нам."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что значит предложение?",
   "say": "Соедини английское предложение с переводом.",
   "hint": "must — «должен» (я так решил, долг, правило); have to — «приходится» (так сложилось); don't have to — «не нужно».",
   "items": [
    {
     "pairs": [
      {
       "l": "I must finish my essay tonight.",
       "r": "Я должен закончить сочинение сегодня.",
       "why": "*must* — «должен»: я сам так решил."
      },
      {
       "l": "We have to take the bus — Dad's car is broken.",
       "r": "Нам приходится ехать на автобусе.",
       "why": "*have to* — «приходится»: машина сломалась, выбора нет."
      },
      {
       "l": "You don't have to wear a uniform on Friday.",
       "r": "В пятницу форму можно не надевать.",
       "why": "*don't have to* — «не нужно, можно не делать»."
      },
      {
       "l": "She has to share a room with her sister.",
       "r": "Ей приходится жить в одной комнате с сестрой.",
       "why": "*has to* — «приходится»: так сложилось (she — has)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Pupils must switch off their phones in class.",
        "r": "Ученики должны выключать телефоны на уроке.",
        "why": "*must* — «должны»: строгое школьное правило."
       },
       {
        "l": "The lift is broken, so we have to use the stairs.",
        "r": "Лифт сломан, поэтому приходится идти по лестнице.",
        "why": "*have to* — «приходится»: лифт сломан, выбора нет."
       },
       {
        "l": "He doesn't have to revise — the test is easy.",
        "r": "Ему не нужно повторять — тест лёгкий.",
        "why": "*doesn't have to* — «не нужно»."
       },
       {
        "l": "Mum has to work on Saturdays.",
        "r": "Маме приходится работать по субботам.",
        "why": "*has to* — «приходится»: такая работа (she — has)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После must — глагол без to, и must не меняется. С he, she, it — has to / doesn't have to.",
   "items": [
    {
     "q": "Ben ___ revise for his history exam — it's on Monday.",
     "opts": [
      {
       "t": "has to",
       "ok": true,
       "why": "Ben — один человек (he): *has to*."
      },
      {
       "t": "have to",
       "why": "*have to* — для I, you, we, they. С Ben (he) — *has to*."
      },
      {
       "t": "must to",
       "why": "После *must* не ставят to: Ben *must* revise. А «must to» — ошибка."
      }
     ],
     "retry": {
      "q": "Our teacher ___ check forty essays this weekend.",
      "opts": [
       {
        "t": "has to",
        "ok": true,
        "why": "Учитель — один человек (he/she): *has to*."
       },
       {
        "t": "have to",
        "why": "*have to* — для I, you, we, they. С our teacher (she/he) — *has to*."
       },
       {
        "t": "must to",
        "why": "После *must* не ставят to. А «must to» — ошибка."
       }
      ]
     }
    },
    {
     "q": "All students ___ switch off their phones in the exam room.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Строгое правило — *must* + глагол без to."
      },
      {
       "t": "musts",
       "why": "*must* никогда не меняется: без -s."
      },
      {
       "t": "must to",
       "why": "После *must* глагол идёт без to: must switch off."
      }
     ],
     "retry": {
      "q": "Every pupil ___ wear a school badge.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Школьное правило — *must* + глагол без to."
       },
       {
        "t": "musts",
        "why": "*must* не меняется — без -s даже после every pupil."
       },
       {
        "t": "must to",
        "why": "После *must* глагол без to: must wear."
       }
      ]
     }
    },
    {
     "q": "It's Saturday tomorrow, so we ___ get up early. We can sleep till ten!",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "Суббота — вставать рано *не нужно*: we *don't have to*."
      },
      {
       "t": "doesn't have to",
       "why": "*doesn't* — только для he, she, it. С we — *don't have to*."
      },
      {
       "t": "have to",
       "why": "Но ведь можно спать до десяти! Значит, вставать *не нужно*: don't have to."
      }
     ],
     "retry": {
      "q": "The test is next week, so Lucy ___ revise tonight. She can watch a film.",
      "opts": [
       {
        "t": "doesn't have to",
        "ok": true,
        "why": "Тест ещё не скоро — повторять *не нужно*. Lucy (she) — *doesn't have to*."
       },
       {
        "t": "don't have to",
        "why": "С she (Lucy) — *doesn't have to*, а не don't."
       },
       {
        "t": "has to",
        "why": "Но она может смотреть фильм! Значит, повторять *не нужно*: doesn't have to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая школа Сэма",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "Обстоятельства — have to / has to. Правило или «я считаю, что надо» — must (без to). «Не нужно» — don't have to.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт расспрашивает Сэма о его новой школе.",
     "lines": [
      {
       "who": 0,
       "t": "So how's your new school, Sam?"
      },
      {
       "who": 1,
       "t": "It's great, but I ___ get up at six now. The school is really far from my house.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "Школа далеко — так сложилось: *I have to*."
        },
        {
         "t": "has to",
         "why": "*has to* — только для he, she, it. С I — *have to*."
        },
        {
         "t": "don't have to",
         "why": "Он же говорит «but» — вставать рано как раз *приходится*: have to."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about the uniform?"
      },
      {
       "who": 1,
       "t": "Every student ___ wear a blazer and a tie. It's a school rule.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Строгое правило — *must* + глагол без to."
        },
        {
         "t": "musts",
         "why": "*must* не меняется: без -s."
        },
        {
         "t": "must to",
         "why": "После *must* — глагол без to: must wear."
        }
       ]
      },
      {
       "who": 0,
       "t": "That sounds strict! And what about homework?"
      },
      {
       "who": 1,
       "t": "Well, we ___ do it at home. There's a homework club after lessons.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Дома делать *не нужно* — есть кружок после уроков: we *don't have to*."
        },
        {
         "t": "doesn't have to",
         "why": "С we — *don't have to*; doesn't — только для he, she, it."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! My exams are next week, so I really ___ start revising.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Кейт сама понимает, что надо: *I must start*."
        },
        {
         "t": "must to",
         "why": "После *must* — глагол без to: must start."
        },
        {
         "t": "don't have to",
         "why": "Экзамены через неделю — повторять как раз *надо*, а не «не нужно»."
        }
       ]
      }
     ],
     "why": "have to — так сложилось (школа далеко); must — правило или «я сам считаю, что надо»; don't have to — не нужно.",
     "retry": {
      "names": [
       "Emma",
       "Jack"
      ],
      "scene": "Эмма и Джек обсуждают летний лагерь, куда едет Джек.",
      "lines": [
       {
        "who": 0,
        "t": "Are you ready for the summer camp, Jack?"
       },
       {
        "who": 1,
        "t": "Almost. The camp is in the mountains, so I ___ take warm clothes.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Лагерь в горах — так сложилось: *I have to*."
         },
         {
          "t": "has to",
          "why": "*has to* — только для he, she, it. С I — *have to*."
         },
         {
          "t": "don't have to",
          "why": "В горах холодно — тёплые вещи взять *приходится*: have to."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are there any rules?"
       },
       {
        "who": 1,
        "t": "Yes. Everyone ___ be back in the tent by ten o'clock.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Строгое правило лагеря — *must* + глагол без to."
         },
         {
          "t": "musts",
          "why": "*must* не меняется: без -s, даже после everyone."
         },
         {
          "t": "must to",
          "why": "После *must* — глагол без to: must be."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about food? Do you need to bring any?"
       },
       {
        "who": 1,
        "t": "No, I ___ bring any food. They cook for us.",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Там кормят — брать еду *не нужно*: I *don't have to*."
         },
         {
          "t": "doesn't have to",
          "why": "С I — *don't have to*; doesn't — только для he, she, it."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sounds fun! I ___ visit a camp like that one day.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Эмма сама решила, что надо: *I must visit*."
         },
         {
          "t": "must to",
          "why": "После *must* — глагол без to: must visit."
         },
         {
          "t": "doesn't have to",
          "why": "С I не бывает doesn't. И по смыслу Эмма говорит, что ей *надо* туда съездить."
         }
        ]
       }
      ],
      "why": "have to — так сложилось (лагерь в горах); must — правило или «я сам решил»; don't have to — не нужно."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши must, have to / has to или don't / doesn't have to",
   "say": "Подсказка в скобках говорит, какой смысл нужен.",
   "hint": "«Должен (правило, я сам решил)» — must. «Приходится» — have to / has to. «Не нужно» — don't / doesn't have to. С he, she, it — has / doesn't.",
   "items": [
    {
     "q": "My brother ___ (приходится) take two buses to school because we live far away.",
     "answers": [
      "has to"
     ],
     "why": "«Приходится» — так сложилось. Brother — он (he): *has to*.",
     "wrong": [
      {
       "a": [
        "have to"
       ],
       "why": "С he (my brother) — *has to*, а не have to."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* — «должен» (сам решил, правило). А здесь «приходится» из-за обстоятельств: *has to*."
      },
      {
       "a": [
        "must to"
       ],
       "why": "После must не бывает to. И здесь нужно «приходится»: *has to*."
      }
     ],
     "other": "Нужно «приходится» для he: два слова.",
     "retry": {
      "q": "Grandma's eyes are bad, so she ___ (приходится) wear glasses for reading.",
      "answers": [
       "has to"
      ],
      "why": "«Приходится» — так сложилось. Grandma — она (she): *has to*.",
      "wrong": [
       {
        "a": [
         "have to"
        ],
        "why": "С she (Grandma) — *has to*, а не have to."
       },
       {
        "a": [
         "must"
        ],
        "why": "*must* — «должна» (сама решила, правило). А здесь «приходится» из-за обстоятельств: *has to*."
       }
      ],
      "other": "Нужно «приходится» для she: два слова."
     }
    },
    {
     "q": "You ___ (не нужно) bring a laptop — the school gives one to every student.",
     "answers": [
      "don't have to",
      "do not have to"
     ],
     "why": "«Не нужно» — *don't have to*; с you — don't.",
     "wrong": [
      {
       "a": [
        "doesn't have to"
       ],
       "why": "*doesn't* — только для he, she, it. С you — *don't have to*."
      },
      {
       "a": [
        "haven't to",
        "have not to"
       ],
       "why": "Отрицание have to — через *don't*: don't have to."
      }
     ],
     "other": "Нужно «не нужно» для you: don't have to.",
     "retry": {
      "q": "We ___ (не нужно) print our projects — we can send them by email.",
      "answers": [
       "don't have to",
       "do not have to"
      ],
      "why": "«Не нужно» — *don't have to*; с we — don't.",
      "wrong": [
       {
        "a": [
         "doesn't have to"
        ],
        "why": "*doesn't* — только для he, she, it. С we — *don't have to*."
       },
       {
        "a": [
         "haven't to",
         "have not to"
        ],
        "why": "Отрицание have to — через *don't*: don't have to."
       }
      ],
      "other": "Нужно «не нужно» для we: don't have to."
     }
    },
    {
     "q": "School rule: Pupils ___ (должны) be in class before the bell rings.",
     "answers": [
      "must",
      "have to"
     ],
     "why": "Строгое правило — *must* (подходит и have to).",
     "wrong": [
      {
       "a": [
        "must to"
       ],
       "why": "После must не бывает to: pupils *must* be."
      },
      {
       "a": [
        "musts"
       ],
       "why": "*must* не меняется: без -s."
      },
      {
       "a": [
        "has to"
       ],
       "why": "Pupils — их много (they): *have to*, а лучше для правила — *must*."
      }
     ],
     "other": "Нужно «должны» — одно слово.",
     "retry": {
      "q": "Library rule: Readers ___ (должны) return books within two weeks.",
      "answers": [
       "must",
       "have to"
      ],
      "why": "Строгое правило — *must* (подходит и have to).",
      "wrong": [
       {
        "a": [
         "must to"
        ],
        "why": "После must не бывает to: readers *must* return."
       },
       {
        "a": [
         "musts"
        ],
        "why": "*must* не меняется: без -s."
       },
       {
        "a": [
         "has to"
        ],
        "why": "Readers — их много (they): *have to*, а лучше для правила — *must*."
       }
      ],
      "other": "Нужно «должны» — одно слово."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как сказать по-английски?",
   "say": "Разложи русские фразы: какое английское выражение подойдёт.",
   "hint": "«Должен» (сам решил, долг, правило) — must. «Приходится» (так сложилось) — have to. «Не нужно, можно не» — don't have to.",
   "items": [
    {
     "cols": [
      "must — должен",
      "have to — приходится",
      "don't have to — не нужно"
     ],
     "why": "«Должен» — must; «приходится» — have to; «не нужно, можно не» — don't have to.",
     "cards": [
      {
       "t": "Я должен больше читать — я так решил.",
       "c": 0,
       "why": "«Должен», я сам так решил — *must*."
      },
      {
       "t": "Правило: все ученики должны носить форму.",
       "c": 0,
       "why": "Строгое правило — *must*."
      },
      {
       "t": "Лифт сломан — приходится идти пешком.",
       "c": 1,
       "why": "«Приходится» — так сложилось: *have to*."
      },
      {
       "t": "Папе приходится работать допоздна.",
       "c": 1,
       "why": "«Приходится» — так сложилось: *has to*."
      },
      {
       "t": "Можно не приносить словарь.",
       "c": 2,
       "why": "«Можно не» = «не нужно» — *don't have to*."
      },
      {
       "t": "Сегодня нам не нужно делать домашку.",
       "c": 2,
       "why": "«Не нужно» — *don't have to*."
      }
     ],
     "retry": {
      "cols": [
       "must — должен",
       "have to — приходится",
       "don't have to — не нужно"
      ],
      "why": "«Должен» — must; «приходится» — have to; «не нужно, можно не» — don't have to.",
      "cards": [
       {
        "t": "Я должна помогать младшему брату.",
        "c": 0,
        "why": "«Должна» — долг: *must*."
       },
       {
        "t": "Правило: посетители должны отметиться у входа.",
        "c": 0,
        "why": "Строгое правило — *must*."
       },
       {
        "t": "Автобуса нет — приходится ждать.",
        "c": 1,
        "why": "«Приходится» — так сложилось: *have to*."
       },
       {
        "t": "Ему приходится носить очки.",
        "c": 1,
        "why": "«Приходится» — так сложилось: *has to*."
       },
       {
        "t": "Можно не надевать галстук.",
        "c": 2,
        "why": "«Можно не» = «не нужно» — *don't have to*."
       },
       {
        "t": "Ей не нужно вставать рано.",
        "c": 2,
        "why": "«Не нужно» — *doesn't have to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Напиши всё предложение целиком.",
   "hint": "«Не нужно» — don't have to (I, you, we, they) или doesn't have to (he, she, it). С he, she, it — has to.",
   "items": [
    {
     "src": "We have to wear a uniform.",
     "task": "Скажи, что форму носить не нужно.",
     "answers": [
      "We don't have to wear a uniform.",
      "We do not have to wear a uniform."
     ],
     "why": "«Не нужно» — *don't have to*; с we — don't.",
     "wrong": [
      {
       "a": [
        "We doesn't have to wear a uniform."
       ],
       "why": "С we — *don't*, а не doesn't."
      },
      {
       "a": [
        "We haven't to wear a uniform."
       ],
       "why": "Отрицание have to — через *don't*: We don't have to."
      }
     ],
     "other": "Начни так: We don't have to …",
     "retry": {
      "src": "They have to stay after school today.",
      "task": "Скажи, что оставаться не нужно.",
      "answers": [
       "They don't have to stay after school today.",
       "They do not have to stay after school today."
      ],
      "why": "«Не нужно» — *don't have to*; с they — don't.",
      "wrong": [
       {
        "a": [
         "They doesn't have to stay after school today."
        ],
        "why": "С they — *don't*, а не doesn't."
       },
       {
        "a": [
         "They haven't to stay after school today."
        ],
        "why": "Отрицание have to — через *don't*: They don't have to."
       }
      ],
      "other": "Начни так: They don't have to …"
     }
    },
    {
     "src": "I have to walk to school.",
     "task": "Начни с «My sister …».",
     "answers": [
      "My sister has to walk to school."
     ],
     "why": "Сестра — она (she): *has to*.",
     "wrong": [
      {
       "a": [
        "My sister have to walk to school."
       ],
       "why": "С she (my sister) — *has to*."
      },
      {
       "a": [
        "My sister has to walks to school."
       ],
       "why": "После has to глагол без -s: has to *walk*."
      }
     ],
     "other": "Начни так: My sister has to …",
     "retry": {
      "src": "I have to feed the cat every morning.",
      "task": "Начни с «My brother …».",
      "answers": [
       "My brother has to feed the cat every morning."
      ],
      "why": "Брат — он (he): *has to*.",
      "wrong": [
       {
        "a": [
         "My brother have to feed the cat every morning."
        ],
        "why": "С he (my brother) — *has to*."
       },
       {
        "a": [
         "My brother has to feeds the cat every morning."
        ],
        "why": "После has to глагол без -s: has to *feed*."
       }
      ],
      "other": "Начни так: My brother has to …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "must — без -s и без to. С he, she, it — has to и doesn't have to. Отрицание have to — через don't / doesn't.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "must + глагол без to; he/she — has to, doesn't have to.",
     "rows": [
      {
       "s": "You must listen to the teacher.",
       "ok": true,
       "why": "*must* + глагол без to — всё верно.",
       "brief": "must listen — верно."
      },
      {
       "s": "She must to finish her project.",
       "ok": false,
       "why": "После must to не ставят: She *must finish*.",
       "brief": "Нужно must finish."
      },
      {
       "s": "Tom has to get up at seven.",
       "ok": true,
       "why": "Tom — он (he): *has to* — верно.",
       "brief": "has to с he — верно."
      },
      {
       "s": "My dad have to work late.",
       "ok": false,
       "why": "Dad — он (he): My dad *has to* work late.",
       "brief": "Нужно has to."
      },
      {
       "s": "He doesn't have to come today.",
       "ok": true,
       "why": "«Не нужно» для he — *doesn't have to*. Верно.",
       "brief": "doesn't have to — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "must + глагол без to; he/she — has to, doesn't have to.",
      "rows": [
       {
        "s": "We must be quiet in the library.",
        "ok": true,
        "why": "*must* + глагол без to — всё верно.",
        "brief": "must be — верно."
       },
       {
        "s": "He musts study more.",
        "ok": false,
        "why": "*must* не меняется: He *must* study more.",
        "brief": "Нужно must, без -s."
       },
       {
        "s": "Anna has to look after her little brother.",
        "ok": true,
        "why": "Anna — она (she): *has to* — верно.",
        "brief": "has to с she — верно."
       },
       {
        "s": "She doesn't has to wear glasses.",
        "ok": false,
        "why": "После doesn't — *have*: She doesn't *have* to wear glasses.",
        "brief": "Нужно doesn't have to."
       },
       {
        "s": "You don't have to bring a pen.",
        "ok": true,
        "why": "«Не нужно» для you — *don't have to*. Верно.",
        "brief": "don't have to — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Смотри на смысл: «должен / приходится» или «не нужно»?",
   "items": [
    {
     "q": "В трёх предложениях что-то делать НУЖНО, а в одном — нет. Какое лишнее?",
     "why": "must и have to / has to — «нужно, должен»; don't have to — «не нужно».",
     "cards": [
      {
       "t": "We don't have to wear a tie.",
       "ok": true,
       "why": "*don't have to* — «не нужно». В остальных — нужно."
      },
      {
       "t": "We must wear a tie.",
       "why": "*must* — «должны»: нужно."
      },
      {
       "t": "We have to wear a tie.",
       "why": "*have to* — «приходится»: нужно."
      },
      {
       "t": "Tom has to wear a tie.",
       "why": "*has to* — «приходится»: нужно."
      }
     ],
     "retry": {
      "q": "В трёх предложениях что-то делать НЕ нужно, а в одном — нужно. Какое лишнее?",
      "why": "don't / doesn't have to — «не нужно»; must — «должен».",
      "cards": [
       {
        "t": "You must bring a dictionary.",
        "ok": true,
        "why": "*must* — «должен»: нужно. В остальных — не нужно."
       },
       {
        "t": "You don't have to bring a dictionary.",
        "why": "*don't have to* — «не нужно»."
       },
       {
        "t": "She doesn't have to bring a dictionary.",
        "why": "*doesn't have to* — «не нужно»."
       },
       {
        "t": "They don't have to bring a dictionary.",
        "why": "*don't have to* — «не нужно»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "must — без to; have to — с to. С he, she, it — has / doesn't.",
   "items": [
    {
     "ru": "Мы должны сдать проект в пятницу.",
     "words": [
      "we",
      "must",
      "hand",
      "in",
      "our",
      "project",
      "on",
      "Friday"
     ],
     "extra": [
      "to"
     ],
     "answer": "We must hand in our project on Friday.",
     "alt": [
      "On Friday we must hand in our project.",
      "We must hand our project in on Friday.",
      "On Friday we must hand our project in."
     ],
     "why": "*must* + глагол без to: must hand in.",
     "extraWhy": {
      "to": "После must to не ставят: must hand in."
     },
     "wrong": [
      {
       "a": "We must hand in on Friday our project",
       "why": "Что сдаём (our project) — сразу после hand in; когда (on Friday) — в конце."
      }
     ],
     "other": "Начни с We must …",
     "retry": {
      "ru": "Я должна позвонить бабушке сегодня вечером.",
      "words": [
       "I",
       "must",
       "phone",
       "my",
       "grandma",
       "this",
       "evening"
      ],
      "extra": [
       "to"
      ],
      "answer": "I must phone my grandma this evening.",
      "alt": [
       "This evening I must phone my grandma."
      ],
      "why": "*must* + глагол без to: must phone.",
      "extraWhy": {
       "to": "После must to не ставят: must phone."
      },
      "wrong": [
       {
        "a": "I must this evening phone my grandma",
        "why": "Глагол идёт сразу после must: must phone; когда (this evening) — в конце."
       }
      ],
      "other": "Начни с I must …"
     }
    },
    {
     "ru": "Моему другу не нужно ездить в школу на автобусе.",
     "words": [
      "my",
      "friend",
      "doesn't",
      "have",
      "to",
      "take",
      "the",
      "bus",
      "to",
      "school"
     ],
     "extra": [
      "don't"
     ],
     "answer": "My friend doesn't have to take the bus to school.",
     "alt": [],
     "why": "Друг — он (he): *doesn't have to*.",
     "extraWhy": {
      "don't": "С he, she, it — *doesn't have to*."
     },
     "wrong": [
      {
       "a": "My friend doesn't have to take to school the bus",
       "why": "Сначала «что» (the bus), потом «куда» (to school)."
      }
     ],
     "other": "Начни с My friend doesn't …",
     "retry": {
      "ru": "Моей сестре не нужно носить форму в колледже.",
      "words": [
       "my",
       "sister",
       "doesn't",
       "have",
       "to",
       "wear",
       "a",
       "uniform",
       "at",
       "college"
      ],
      "extra": [
       "don't"
      ],
      "answer": "My sister doesn't have to wear a uniform at college.",
      "alt": [
       "At college my sister doesn't have to wear a uniform."
      ],
      "why": "Сестра — она (she): *doesn't have to*.",
      "extraWhy": {
       "don't": "С he, she, it — *doesn't have to*."
      },
      "wrong": [
       {
        "a": "My sister doesn't have to wear at college a uniform",
        "why": "Сначала «что» (a uniform), потом «где» (at college)."
       }
      ],
      "other": "Начни с My sister doesn't …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "must не меняется и идёт без to. С he, she, it — has to / doesn't have to.",
   "items": [
    {
     "s": "Our coach have to work at the weekend.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "Coach — он (he): *has to*.",
     "wrong": [
      {
       "a": [
        "haves"
       ],
       "why": "Такого слова нет. С he — *has*."
      }
     ],
     "retry": {
      "s": "My mum have to drive me to my piano lessons.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "Mum — она (she): *has to*.",
      "wrong": [
       {
        "a": [
         "haves"
        ],
        "why": "Такого слова нет. С she — *has*."
       }
      ]
     }
    },
    {
     "s": "Mike musts tidy his room before dinner.",
     "bad": 1,
     "fix": [
      "must"
     ],
     "why": "*must* не меняется: без -s даже с he.",
     "wrong": [
      {
       "a": [
        "must to"
       ],
       "why": "Нужно одно слово — must, без to."
      }
     ],
     "retry": {
      "s": "Sophie musts practise the violin every day.",
      "bad": 1,
      "fix": [
       "must"
      ],
      "why": "*must* не меняется: без -s даже с she.",
      "wrong": [
       {
        "a": [
         "must to"
        ],
        "why": "Нужно одно слово — must, без to."
       }
      ]
     }
    }
   ]
  }
 ]
};
