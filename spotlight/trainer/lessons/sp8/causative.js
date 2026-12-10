/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-causative",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Causative (have something done)",
 "title": "have something done: I had my hair cut",
 "memo": {
  "rule": "Когда делаешь *не сам*, а для тебя это делает кто-то другой (парикмахер, мастер), говорим: *have* + {p:что} + {o:V3}. По-русски часто «я подстриглась» — хотя стригла парикмахер.",
  "table": {
   "head": [
    "",
    "Пример",
    "Кто делает"
   ],
   "rows": [
    [
     "{g:Сам}",
     "I {b:cut} my hair.\nЯ сама подстригла себе волосы.",
     "я сам(а)"
    ],
    [
     "{o:Не сам}",
     "I {b:had} {p:my hair} {o:cut}.\nМеня подстригли (в парикмахерской).",
     "мастер — для меня"
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма: have + что + V3",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*регулярно, сейчас*",
      "She {b:has} {p:her nails} {o:done} every week.\nЕй делают маникюр каждую неделю."
     ],
     [
      "*в прошлом*",
      "We {b:had} {p:our car} {o:repaired} yesterday.\nНам вчера починили машину."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I had cut my hair at the hairdresser's.",
    "good": "I had my hair cut at the hairdresser's.",
    "why": "Сначала *что* (my hair), потом V3 (cut). had cut my hair — «я (сам) уже подстриг»."
   },
   {
    "bad": "She has her nails do every week.",
    "good": "She has her nails done every week.",
    "why": "После «что» — третья форма: *done*."
   },
   {
    "bad": "I cut my hair at the hairdresser's.",
    "good": "I had my hair cut at the hairdresser's.",
    "why": "В парикмахерской стриг мастер, не ты: *had … cut*."
   }
  ],
  "remember": "{b:have} + {p:что} + {o:V3}: I {b:had} {p:my hair} {o:cut}. Кто именно сделал, обычно не говорят — и так понятно.",
  "note": "Меняется только *have*: I have / she has / we had. V3 не меняется.",
  "examples": [
   {
    "en": "I have my hair cut every month.",
    "ru": "Я стригусь каждый месяц."
   },
   {
    "en": "Kate had her ears pierced last summer.",
    "ru": "Кейт прокололи уши прошлым летом."
   },
   {
    "en": "We had our kitchen painted.",
    "ru": "Нам покрасили кухню."
   },
   {
    "en": "My dad has his suits cleaned at the dry cleaner's.",
    "ru": "Папа отдаёт свои костюмы в химчистку."
   }
  ]
 },
 "exercises": [
  {
   "type": "truefalse",
   "title": "Сам или мастер?",
   "hint": "*have* + что + V3 — делает кто-то другой. Обычный глагол (cut, repaired, painted) сразу после человека — делает сам.",
   "items": [
    {
     "q": "Верно ли переведено, кто сделал?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "have/has/had + что + V3 — для человека это сделал кто-то другой. Без have — человек сделал сам.",
     "rows": [
      {
       "s": "*I had my hair cut.* — Я подстригся сам.",
       "ok": false,
       "why": "*had my hair cut* — меня подстригли, стриг мастер.",
       "brief": "Подстриг мастер."
      },
      {
       "s": "*Tom repaired his bike.* — Том сам починил велосипед.",
       "ok": true,
       "why": "Верно: без have — Том сделал это сам.",
       "brief": "Да, сам."
      },
      {
       "s": "*Mum has her nails done.* — Мама сама делает себе маникюр.",
       "ok": false,
       "why": "*has her nails done* — маникюр ей делает мастер.",
       "brief": "Делает мастер."
      },
      {
       "s": "*We painted our fence.* — Мы сами покрасили забор.",
       "ok": true,
       "why": "Верно: без have — сами.",
       "brief": "Да, сами."
      },
      {
       "s": "*She had her dress made.* — Ей сшили платье.",
       "ok": true,
       "why": "Верно: *had her dress made* — сшил кто-то другой.",
       "brief": "Да, сшили для неё."
      }
     ],
     "retry": {
      "q": "Верно ли переведено, кто сделал?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "have/has/had + что + V3 — для человека это сделал кто-то другой. Без have — человек сделал сам.",
      "rows": [
       {
        "s": "*Lucy had her ears pierced.* — Люси сама проколола себе уши.",
        "ok": false,
        "why": "*had her ears pierced* — уши ей прокололи в салоне.",
        "brief": "Прокололи в салоне."
       },
       {
        "s": "*Dad washed his car.* — Папа сам помыл машину.",
        "ok": true,
        "why": "Верно: без have — сам.",
        "brief": "Да, сам."
       },
       {
        "s": "*I have my eyes tested every year.* — Я каждый год сам проверяю зрение.",
        "ok": false,
        "why": "*have my eyes tested* — зрение проверяет врач.",
        "brief": "Проверяет врач."
       },
       {
        "s": "*Ben made a cake.* — Бен сам испёк торт.",
        "ok": true,
        "why": "Верно: без have — сам.",
        "brief": "Да, сам."
       },
       {
        "s": "*We had our windows cleaned.* — Нам помыли окна.",
        "ok": true,
        "why": "Верно: *had our windows cleaned* — помыл кто-то другой.",
        "brief": "Да, помыли для нас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как сказать по-английски?",
   "hint": "Делает мастер — *have* + что + V3. Порядок важен: had *my hair cut*, а не had cut my hair.",
   "items": [
    {
     "q": "Мне прокололи уши (в салоне).",
     "opts": [
      {
       "t": "I had my ears pierced.",
       "ok": true,
       "why": "Делал мастер: *had* + my ears + *pierced*."
      },
      {
       "t": "I pierced my ears.",
       "why": "Так выходит, что ты прокалывала уши сама."
      },
      {
       "t": "I had pierced my ears.",
       "why": "*had pierced my ears* — «я (сама) уже проколола уши». Нужен порядок had + *my ears* + pierced."
      }
     ],
     "retry": {
      "q": "Мне подстригли волосы (в парикмахерской).",
      "opts": [
       {
        "t": "I had my hair cut.",
        "ok": true,
        "why": "Стриг мастер: *had* + my hair + *cut*."
       },
       {
        "t": "I cut my hair.",
        "why": "Так выходит, что ты стриг себя сам."
       },
       {
        "t": "I had cut my hair.",
        "why": "*had cut my hair* — «я (сам) уже подстриг». Нужен порядок had + *my hair* + cut."
       }
      ]
     }
    },
    {
     "q": "Папе починили машину в автосервисе.",
     "opts": [
      {
       "t": "Dad had his car repaired.",
       "ok": true,
       "why": "Чинили мастера: *had* + his car + *repaired*."
      },
      {
       "t": "Dad repaired his car.",
       "why": "Так выходит, что папа чинил машину сам."
      },
      {
       "t": "Dad had repaired his car.",
       "why": "*had repaired his car* — «папа (сам) уже починил». Нужен порядок had + *his car* + repaired."
      }
     ],
     "retry": {
      "q": "Нам покрасили дом.",
      "opts": [
       {
        "t": "We had our house painted.",
        "ok": true,
        "why": "Красили маляры: *had* + our house + *painted*."
       },
       {
        "t": "We painted our house.",
        "why": "Так выходит, что вы красили дом сами."
       },
       {
        "t": "We had painted our house.",
        "why": "*had painted our house* — «мы (сами) уже покрасили». Нужен порядок had + *our house* + painted."
       }
      ]
     }
    },
    {
     "q": "Мне каждый год проверяют зрение.",
     "opts": [
      {
       "t": "I have my eyes tested every year.",
       "ok": true,
       "why": "Проверяет врач, регулярно: *have* + my eyes + *tested*."
      },
      {
       "t": "I test my eyes every year.",
       "why": "Так выходит, что ты сам себе проверяешь зрение."
      },
      {
       "t": "I have tested my eyes every year.",
       "why": "*have tested my eyes* — «я (сам) проверял». Нужен порядок have + *my eyes* + tested."
      }
     ],
     "retry": {
      "q": "Маме каждую неделю делают маникюр.",
      "opts": [
       {
        "t": "Mum has her nails done every week.",
        "ok": true,
        "why": "Делает мастер, регулярно: *has* + her nails + *done*."
       },
       {
        "t": "Mum does her nails every week.",
        "why": "Так выходит, что мама делает маникюр сама."
       },
       {
        "t": "Mum has done her nails every week.",
        "why": "*has done her nails* — «мама (сама) сделала». Нужен порядок has + *her nails* + done."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Порядок: кто + *have/has/had* + что + V3 + когда.",
   "items": [
    {
     "ru": "Мне укоротили джинсы.",
     "words": [
      "I",
      "had",
      "my",
      "jeans",
      "shortened"
     ],
     "extra": [
      "shorten"
     ],
     "extraWhy": {
      "shorten": "После «что» нужна третья форма: *shortened*."
     },
     "answer": "I had my jeans shortened.",
     "why": "*had* + my jeans + *shortened*: укоротил мастер.",
     "wrong": [
      {
       "a": "I had shortened my jeans",
       "why": "Так выходит «я (сам) уже укоротил джинсы». Нужен порядок had + *my jeans* + shortened."
      }
     ],
     "other": "Начни с I had my jeans …",
     "retry": {
      "ru": "Мне почистили пальто.",
      "words": [
       "I",
       "had",
       "my",
       "coat",
       "cleaned"
      ],
      "extra": [
       "clean"
      ],
      "extraWhy": {
       "clean": "После «что» нужна третья форма: *cleaned*."
      },
      "answer": "I had my coat cleaned.",
      "why": "*had* + my coat + *cleaned*: почистили в химчистке.",
      "wrong": [
       {
        "a": "I had cleaned my coat",
        "why": "Так выходит «я (сам) уже почистил пальто». Нужен порядок had + *my coat* + cleaned."
       }
      ],
      "other": "Начни с I had my coat …"
     }
    },
    {
     "ru": "Ей делают маникюр каждую субботу.",
     "words": [
      "She",
      "has",
      "her",
      "nails",
      "done",
      "every",
      "Saturday"
     ],
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "She — одна, поэтому *has*."
     },
     "answer": "She has her nails done every Saturday.",
     "why": "*has* + her nails + *done*: регулярно делает мастер.",
     "wrong": [
      {
       "a": "She has done her nails every Saturday",
       "why": "Так выходит «она (сама) сделала маникюр». Нужен порядок has + *her nails* + done."
      }
     ],
     "other": "Начни с She has her nails …",
     "retry": {
      "ru": "Он стрижётся каждый месяц.",
      "words": [
       "He",
       "has",
       "his",
       "hair",
       "cut",
       "every",
       "month"
      ],
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "He — один, поэтому *has*."
      },
      "answer": "He has his hair cut every month.",
      "why": "*has* + his hair + *cut*: регулярно стрижёт мастер.",
      "wrong": [
       {
        "a": "He has cut his hair every month",
        "why": "Так выходит «он (сам) подстриг волосы». Нужен порядок has + *his hair* + cut."
       }
      ],
      "other": "Начни с He has his hair …"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши have + что + V3",
   "hint": "Регулярно, сейчас — *have / has*; в прошлом — *had*. Потом слова из скобок: что + третья форма глагола.",
   "items": [
    {
     "q": "Ann ___ (her dress / make) for the school party last week.",
     "answers": [
      "had her dress made"
     ],
     "why": "Last week — прошлое: *had* + her dress + *made*.",
     "wrong": [
      {
       "a": [
        "had made her dress"
       ],
       "why": "Так выходит «Энн (сама) уже сшила платье». Порядок: had + *her dress* + made."
      },
      {
       "a": [
        "has her dress made"
       ],
       "why": "*last week* — прошлое, нужно *had*."
      },
      {
       "a": [
        "had her dress make"
       ],
       "why": "После «что» — третья форма: make – made – *made*."
      }
     ],
     "other": "had + her dress + третья форма make.",
     "retry": {
      "q": "I ___ (my bike / repair) at the shop yesterday.",
      "answers": [
       "had my bike repaired"
      ],
      "why": "Yesterday — прошлое: *had* + my bike + *repaired*.",
      "wrong": [
       {
        "a": [
         "had repaired my bike"
        ],
        "why": "Так выходит «я (сам) уже починил велосипед». Порядок: had + *my bike* + repaired."
       },
       {
        "a": [
         "have my bike repaired"
        ],
        "why": "*yesterday* — прошлое, нужно *had*."
       },
       {
        "a": [
         "had my bike repair"
        ],
        "why": "После «что» — третья форма: *repaired*."
       }
      ],
      "other": "had + my bike + третья форма repair."
     }
    },
    {
     "q": "My grandad ___ (his eyes / test) every year.",
     "answers": [
      "has his eyes tested"
     ],
     "why": "Every year — регулярно, grandad — один: *has* + his eyes + *tested*.",
     "wrong": [
      {
       "a": [
        "have his eyes tested"
       ],
       "why": "My grandad — он один, поэтому *has*."
      },
      {
       "a": [
        "has tested his eyes"
       ],
       "why": "Так выходит «дедушка (сам) проверил глаза». Порядок: has + *his eyes* + tested."
      },
      {
       "a": [
        "has his eyes test"
       ],
       "why": "После «что» — третья форма: *tested*."
      }
     ],
     "other": "has + his eyes + третья форма test.",
     "retry": {
      "q": "Lucy ___ (her nails / do) every Friday.",
      "answers": [
       "has her nails done"
      ],
      "why": "Every Friday — регулярно, Lucy — одна: *has* + her nails + *done*.",
      "wrong": [
       {
        "a": [
         "have her nails done"
        ],
        "why": "Lucy — она одна, поэтому *has*."
       },
       {
        "a": [
         "has done her nails"
        ],
        "why": "Так выходит «Люси (сама) сделала маникюр». Порядок: has + *her nails* + done."
       },
       {
        "a": [
         "has her nails do",
         "has her nails did"
        ],
        "why": "После «что» — третья форма: do – did – *done*."
       }
      ],
      "other": "has + her nails + третья форма do."
     }
    },
    {
     "q": "We ___ (our flat / paint) last summer.",
     "answers": [
      "had our flat painted"
     ],
     "why": "Last summer — прошлое: *had* + our flat + *painted*.",
     "wrong": [
      {
       "a": [
        "had painted our flat"
       ],
       "why": "Так выходит «мы (сами) уже покрасили квартиру». Порядок: had + *our flat* + painted."
      },
      {
       "a": [
        "have our flat painted"
       ],
       "why": "*last summer* — прошлое, нужно *had*."
      },
      {
       "a": [
        "had our flat paint"
       ],
       "why": "После «что» — третья форма: *painted*."
      }
     ],
     "other": "had + our flat + третья форма paint.",
     "retry": {
      "q": "They ___ (their windows / clean) last month.",
      "answers": [
       "had their windows cleaned"
      ],
      "why": "Last month — прошлое: *had* + their windows + *cleaned*.",
      "wrong": [
       {
        "a": [
         "had cleaned their windows"
        ],
        "why": "Так выходит «они (сами) уже помыли окна». Порядок: had + *their windows* + cleaned."
       },
       {
        "a": [
         "have their windows cleaned"
        ],
        "why": "*last month* — прошлое, нужно *had*."
       },
       {
        "a": [
         "had their windows clean"
        ],
        "why": "После «что» — третья форма: *cleaned*."
       }
      ],
      "other": "had + their windows + третья форма clean."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Сам или не сам? Соедини",
   "hint": "Обычный глагол — сделал сам. *have/had* + что + V3 — сделал кто-то другой.",
   "items": [
    {
     "pairs": [
      {
       "l": "I cut my hair.",
       "r": "Я подстригся сам.",
       "why": "Без have — сам."
      },
      {
       "l": "I had my hair cut.",
       "r": "Меня подстригли.",
       "why": "*had my hair cut* — стриг мастер."
      },
      {
       "l": "She painted her room.",
       "r": "Она сама покрасила комнату.",
       "why": "Без have — сама."
      },
      {
       "l": "She had her room painted.",
       "r": "Ей покрасили комнату.",
       "why": "*had her room painted* — красил кто-то другой."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Dad repaired his bike.",
        "r": "Папа сам починил велосипед.",
        "why": "Без have — сам."
       },
       {
        "l": "Dad had his bike repaired.",
        "r": "Папе починили велосипед.",
        "why": "*had his bike repaired* — чинил мастер."
       },
       {
        "l": "Mum made a dress.",
        "r": "Мама сама сшила платье.",
        "why": "Без have — сама."
       },
       {
        "l": "Mum had a dress made.",
        "r": "Маме сшили платье.",
        "why": "*had a dress made* — шил кто-то другой."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый образ",
   "hint": "Если делал мастер — *have/had* + что + V3. Если сам — обычный глагол. Порядок: had *it dyed*, а не had dyed it.",
   "items": [
    {
     "names": [
      "Mia",
      "Amy"
     ],
     "scene": "Мия встречает подругу Эми и не узнаёт её.",
     "lines": [
      {
       "who": 0,
       "t": "Amy, you look different! Did you dye your hair yourself?"
      },
      {
       "who": 1,
       "t": "No, I ___ at the new salon on Green Street.",
       "opts": [
        {
         "t": "had it dyed",
         "ok": true,
         "why": "В салоне красил мастер: *had* + it + *dyed*."
        },
        {
         "t": "dyed it",
         "why": "Так выходит, что Эми красила волосы сама. Но она была в салоне: *had it dyed*."
        },
        {
         "t": "had dyed it",
         "why": "*had dyed it* — «я (сама) уже покрасила». Порядок: had + *it* + dyed."
        }
       ]
      },
      {
       "who": 0,
       "t": "It looks great! And your nails are lovely too."
      },
      {
       "who": 1,
       "t": "Thanks! I ___ every two weeks.",
       "opts": [
        {
         "t": "have them done",
         "ok": true,
         "why": "Регулярно делает мастер: *have* + them + *done*."
        },
        {
         "t": "have done them",
         "why": "*have done them* — «я (сама) сделала». Порядок: have + *them* + done."
        },
        {
         "t": "have them do",
         "why": "После «что» — третья форма: *done*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I usually ___. It's much cheaper.",
       "opts": [
        {
         "t": "do my nails myself",
         "ok": true,
         "why": "*myself* — «сама», и «дешевле» — Мия делает маникюр сама."
        },
        {
         "t": "have my nails done",
         "why": "Так Мия платила бы мастеру. Но она говорит «дешевле» — значит, делает сама: *do my nails myself*."
        }
       ]
      }
     ],
     "why": "Эми ходила в салон: had it dyed, have them done. А Мия делает маникюр сама: do my nails myself.",
     "retry": {
      "names": [
       "Leo",
       "Dad"
      ],
      "scene": "Лео спрашивает папу про машину.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, is the car OK now?"
       },
       {
        "who": 1,
        "t": "Yes, I ___ at the garage yesterday.",
        "opts": [
         {
          "t": "had it repaired",
          "ok": true,
          "why": "В автосервисе чинили мастера: *had* + it + *repaired*."
         },
         {
          "t": "repaired it",
          "why": "Так выходит, что папа чинил машину сам. Но он был в автосервисе: *had it repaired*."
         },
         {
          "t": "had repaired it",
          "why": "*had repaired it* — «я (сам) уже починил». Порядок: had + *it* + repaired."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you have it washed there too?"
       },
       {
        "who": 1,
        "t": "No, I ___ myself this morning.",
        "opts": [
         {
          "t": "washed it",
          "ok": true,
          "why": "*myself* — «сам»: папа помыл машину сам, обычный глагол *washed*."
         },
         {
          "t": "had it washed",
          "why": "Так мыл бы кто-то другой. Но папа говорит *myself* — «сам»: *washed it*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It looks brand new!"
       }
      ],
      "why": "Машину чинили в автосервисе: had it repaired. А помыл папа сам: washed it myself."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После «что» — *третья форма* (done, painted). Регулярно: I/you/we/they *have*, he/she *has*; в прошлом — *had*.",
   "items": [
    {
     "s": "She has her nails do every week.",
     "bad": 4,
     "fix": [
      "done"
     ],
     "why": "После «что» — третья форма: do – did – *done*.",
     "wrong": [
      {
       "a": [
        "did",
        "does"
       ],
       "why": "Нужна третья форма: *done*."
      }
     ],
     "retry": {
      "s": "We had our kitchen paint last year.",
      "bad": 4,
      "fix": [
       "painted"
      ],
      "why": "После «что» — третья форма: *painted*.",
      "wrong": [
       {
        "a": [
         "paints",
         "painting"
        ],
        "why": "Нужна третья форма: *painted*."
       }
      ]
     }
    },
    {
     "s": "Tom have his hair cut every month.",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "Tom — он один, регулярно: *has*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "*every month* — регулярно, сейчас. Нужно *has*."
      }
     ],
     "retry": {
      "s": "Kate have her hair dyed every summer.",
      "bad": 1,
      "fix": [
       "has"
      ],
      "why": "Kate — она одна, регулярно: *has*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*every summer* — регулярно, сейчас. Нужно *has*."
       }
      ]
     }
    },
    {
     "s": "Yesterday Dad has his car washed.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "*Yesterday* — прошлое: *had*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*Yesterday* — прошлое, нужно *had*."
      }
     ],
     "retry": {
      "s": "Last week Mia has her ears pierced.",
      "bad": 3,
      "fix": [
       "had"
      ],
      "why": "*Last week* — прошлое: *had*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*Last week* — прошлое, нужно *had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто сделал? Разложи",
   "hint": "*have/has/had* + что + V3 — кто-то другой. Обычный глагол после человека — сам.",
   "items": [
    {
     "cols": [
      "Сделал сам",
      "Сделал кто-то другой"
     ],
     "why": "have/has/had + что + V3 — сделал кто-то другой; без have — сам.",
     "cards": [
      {
       "t": "I washed my car.",
       "c": 0,
       "why": "Без have — сам."
      },
      {
       "t": "I had my car washed.",
       "c": 1,
       "why": "*had my car washed* — помыли на мойке."
      },
      {
       "t": "She made her dress.",
       "c": 0,
       "why": "Без have — сама."
      },
      {
       "t": "She had her dress made.",
       "c": 1,
       "why": "*had her dress made* — сшила портниха."
      },
      {
       "t": "Tom cuts his own hair.",
       "c": 0,
       "why": "*his own* и без have — сам."
      },
      {
       "t": "Tom has his hair cut.",
       "c": 1,
       "why": "*has his hair cut* — стрижёт мастер."
      }
     ],
     "retry": {
      "cols": [
       "Сделал сам",
       "Сделал кто-то другой"
      ],
      "why": "have/has/had + что + V3 — сделал кто-то другой; без have — сам.",
      "cards": [
       {
        "t": "We painted the fence.",
        "c": 0,
        "why": "Без have — сами."
       },
       {
        "t": "We had the fence painted.",
        "c": 1,
        "why": "*had the fence painted* — покрасили рабочие."
       },
       {
        "t": "Ann cleaned her jacket.",
        "c": 0,
        "why": "Без have — сама."
       },
       {
        "t": "Ann had her jacket cleaned.",
        "c": 1,
        "why": "*had her jacket cleaned* — почистили в химчистке."
       },
       {
        "t": "Dad fixes his bike.",
        "c": 0,
        "why": "Без have — сам."
       },
       {
        "t": "Dad has his bike fixed.",
        "c": 1,
        "why": "*has his bike fixed* — чинит мастер."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с have + что + V3",
   "hint": "Начни с того, *для кого* сделали. Регулярно — have/has, в прошлом — had. Мастера не называй.",
   "items": [
    {
     "src": "The hairdresser cut my hair yesterday.",
     "task": "Начни с *I…*",
     "answers": [
      "I had my hair cut yesterday."
     ],
     "why": "Для меня сделали, вчера: *I had my hair cut yesterday.*",
     "wrong": [
      {
       "a": [
        "I had cut my hair yesterday."
       ],
       "why": "Порядок: had + *my hair* + cut."
      },
      {
       "a": [
        "I cut my hair yesterday."
       ],
       "why": "Так выходит, что ты стриг себя сам."
      },
      {
       "a": [
        "I have my hair cut yesterday."
       ],
       "why": "*yesterday* — прошлое, нужно *had*."
      }
     ],
     "other": "I + had + my hair + cut + yesterday.",
     "retry": {
      "src": "A painter painted our house last month.",
      "task": "Начни с *We…*",
      "answers": [
       "We had our house painted last month."
      ],
      "why": "Для нас сделали, в прошлом: *We had our house painted last month.*",
      "wrong": [
       {
        "a": [
         "We had painted our house last month."
        ],
        "why": "Порядок: had + *our house* + painted."
       },
       {
        "a": [
         "We painted our house last month."
        ],
        "why": "Так выходит, что вы красили дом сами."
       },
       {
        "a": [
         "We have our house painted last month."
        ],
        "why": "*last month* — прошлое, нужно *had*."
       }
      ],
      "other": "We + had + our house + painted + last month."
     }
    },
    {
     "src": "A mechanic repairs Dad's car every year.",
     "task": "Начни с *Dad…*",
     "answers": [
      "Dad has his car repaired every year."
     ],
     "why": "Регулярно, Dad — один: *Dad has his car repaired every year.*",
     "wrong": [
      {
       "a": [
        "Dad has repaired his car every year."
       ],
       "why": "Порядок: has + *his car* + repaired."
      },
      {
       "a": [
        "Dad have his car repaired every year."
       ],
       "why": "Dad — он один, поэтому *has*."
      },
      {
       "a": [
        "Dad repairs his car every year."
       ],
       "why": "Так выходит, что папа чинит машину сам."
      }
     ],
     "other": "Dad + has + his car + repaired + every year.",
     "retry": {
      "src": "The optician tests my eyes every year.",
      "task": "Начни с *I…*",
      "answers": [
       "I have my eyes tested every year."
      ],
      "why": "Регулярно: *I have my eyes tested every year.*",
      "wrong": [
       {
        "a": [
         "I have tested my eyes every year."
        ],
        "why": "Порядок: have + *my eyes* + tested."
       },
       {
        "a": [
         "I had my eyes tested every year."
        ],
        "why": "*every year* — регулярно, сейчас: *have*."
       },
       {
        "a": [
         "I test my eyes every year."
        ],
        "why": "Так выходит, что ты проверяешь зрение сам."
       }
      ],
      "other": "I + have + my eyes + tested + every year."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что сделали для них?",
   "hint": "Ищи третью форму глагола после *have/has/had + что*. Глагол, который человек сделал сам, не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме, которые стоят после had + что (это сделал кто-то другой).",
     "text": "Last Saturday Emma went to the beauty salon. She had her hair cut and dyed. Then she had her nails done. In the evening she cleaned her shoes herself.",
     "ok": [
      12,
      14,
      20
     ],
     "notes": {
      "25": "*cleaned her shoes herself* — Эмма почистила туфли сама: перед cleaned нет had + что.",
      "3": "*went* — Эмма пошла сама, это обычный глагол."
     },
     "why": "had her hair cut and dyed, had her nails done — это сделали мастера. went и cleaned Эмма сделала сама.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме, которые стоят после had + что (это сделал кто-то другой).",
      "text": "Before my sister's wedding, Dad had his suit cleaned. Mum had her dress shortened. I had my photo taken at the studio. My brother polished his shoes himself.",
      "ok": [
       8,
       13,
       18
      ],
      "notes": {
       "24": "*polished his shoes himself* — брат почистил ботинки сам: перед polished нет had + что."
      },
      "why": "had his suit cleaned, had her dress shortened, had my photo taken — это сделали другие люди. polished брат сделал сам."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*have/has/had* + что + V3 — делает кто-то другой. Проверь и форму: после «что» — третья форма.",
   "items": [
    {
     "q": "В трёх предложениях делает мастер, а в одном — человек сам. Какое лишнее?",
     "why": "had my hair cut, has her nails done, had our roof repaired — сделали другие. He cleaned his shoes — сам.",
     "cards": [
      {
       "t": "He cleaned his shoes.",
       "ok": true,
       "why": "Без have — он почистил обувь сам. В остальных делал кто-то другой."
      },
      {
       "t": "I had my hair cut.",
       "why": "*had my hair cut* — стриг мастер."
      },
      {
       "t": "She has her nails done.",
       "why": "*has her nails done* — маникюр делает мастер."
      },
      {
       "t": "We had our roof repaired.",
       "why": "*had our roof repaired* — крышу чинили рабочие."
      }
     ],
     "retry": {
      "q": "В трёх предложениях человек делает сам, а в одном — нет. Какое лишнее?",
      "why": "I washed my car, Mum made a cake, Tom painted his room — сами. She had her ears pierced — прокалывал мастер.",
      "cards": [
       {
        "t": "She had her ears pierced.",
        "ok": true,
        "why": "*had her ears pierced* — уши прокалывал мастер. В остальных люди всё делали сами."
       },
       {
        "t": "I washed my car.",
        "why": "Без have — сам."
       },
       {
        "t": "Mum made a cake.",
        "why": "Без have — сама."
       },
       {
        "t": "Tom painted his room.",
        "why": "Без have — сам."
       }
      ]
     }
    },
    {
     "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
     "why": "После «что» — третья форма: had my jacket *cleaned*.",
     "cards": [
      {
       "t": "I had my jacket clean.",
       "ok": true,
       "why": "Ошибка: после «что» нужна третья форма — *cleaned*."
      },
      {
       "t": "I had my photo taken.",
       "why": "*had my photo taken* — всё верно."
      },
      {
       "t": "She has her hair dyed.",
       "why": "*has her hair dyed* — всё верно."
      },
      {
       "t": "We have our eyes tested.",
       "why": "*have our eyes tested* — всё верно."
      }
     ],
     "retry": {
      "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
      "why": "После «что» — третья форма: had his car *washed*.",
      "cards": [
       {
        "t": "Dad had his car wash.",
        "ok": true,
        "why": "Ошибка: после «что» нужна третья форма — *washed*."
       },
       {
        "t": "He had his coat cleaned.",
        "why": "*had his coat cleaned* — всё верно."
       },
       {
        "t": "They have their windows washed.",
        "why": "*have their windows washed* — всё верно."
       },
       {
        "t": "Mum had her hair cut.",
        "why": "*had her hair cut* — всё верно."
       }
      ]
     }
    }
   ]
  }
 ]
};
