/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-deduction-probability",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "Modal verbs (deduction)",
 "title": "Modal verbs (probability): will (100%) or should / ought to (90%)?",
 "memo": {
  "rule": "Когда мы говорим о *будущем*, *will* значит «точно, на 100%», а *should / ought to* — «скорее всего, по идее» (примерно на 90%): так и будет, если ничего не помешает.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:will}\n«точно»\n100%",
     "The park {g:will} open in May.\nПарк откроется в мае. (точно)"
    ],
    [
     "{b:should}\n«скорее всего»\n≈ 90%",
     "The park {b:should} open in May.\nПарк, скорее всего, откроется в мае."
    ],
    [
     "{b:ought to}\n«по идее»\n≈ 90%",
     "The park {b:ought to} open in May.\nПарк, по идее, откроется в мае."
    ],
    [
     "{r:won't}\n{r:shouldn't}",
     "It {r:won't} snow. — Снега точно не будет.\nIt {r:shouldn't} snow. — Снега, скорее всего, не будет."
    ]
   ]
  },
  "tables": [
   {
    "title": "should — не только совет",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "совет\n«тебе следует»",
      "You {p:should} recycle more.\nТебе следует больше сдавать в переработку."
     ],
     [
      "прогноз\n«скорее всего»",
      "The parcel {b:should} arrive tomorrow.\nПосылка, скорее всего, придёт завтра."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I promise I should call you.",
    "good": "I promise I will call you.",
    "why": "Обещание — 100%: will."
   },
   {
    "bad": "The rain ought stop soon.",
    "good": "The rain ought to stop soon.",
    "why": "ought — всегда с to."
   },
   {
    "bad": "The bus should arrives soon.",
    "good": "The bus should arrive soon.",
    "why": "После should — начальная форма."
   }
  ],
  "remember": "{g:will} — точно (обещаю, уверен). {b:should / ought to} — «скорее всего», только о будущем.",
  "note": "Обещания и полная уверенность (definitely, I'm sure, I promise) — will. «Если не помешает…», «по плану», «по идее» — should / ought to.",
  "examples": [
   {
    "en": "Tomorrow will be cold.",
    "ru": "Завтра будет холодно. (точно)"
   },
   {
    "en": "The snow should stop by midday.",
    "ru": "Снег, скорее всего, прекратится к полудню."
   },
   {
    "en": "The roads ought to be clear by the evening.",
    "ru": "Дороги, по идее, расчистят к вечеру."
   },
   {
    "en": "I promise I will help you.",
    "ru": "Обещаю, я тебе помогу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Насколько уверен говорящий?",
   "say": "Прочитай предложение и выбери, что оно значит.",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "q": "«The new park should open in May.»",
     "opts": [
      {
       "t": "≈ 90% — скорее всего",
       "ok": true,
       "why": "*should* о будущем — «скорее всего, по плану откроется в мае»: примерно 90%."
      },
      {
       "t": "100% — точно",
       "why": "100% — это *will*: The park will open in May. А should — только «скорее всего»."
      },
      {
       "t": "это совет",
       "why": "Совет — это «тебе следует…» о том, что делать. Здесь же прогноз о парке: «скорее всего, откроется»."
      }
     ],
     "retry": {
      "q": "«The rain should stop soon.»",
      "opts": [
       {
        "t": "≈ 90% — скорее всего",
        "ok": true,
        "why": "*should* о будущем — «дождь, скорее всего, скоро кончится»: примерно 90%."
       },
       {
        "t": "100% — точно",
        "why": "100% — это *will*: The rain will stop. А should — «скорее всего»."
       },
       {
        "t": "это совет",
        "why": "Дождю не советуют :) Это прогноз: «скорее всего, кончится»."
       }
      ]
     }
    },
    {
     "q": "«The new park will open in May.»",
     "opts": [
      {
       "t": "100% — точно",
       "ok": true,
       "why": "*will* — говорящий уверен на 100%: «парк откроется в мае»."
      },
      {
       "t": "≈ 90% — скорее всего",
       "why": "«Скорее всего» — это should / ought to. *will* — точно, 100%."
      },
      {
       "t": "это совет",
       "why": "Это не совет, а уверенное утверждение о будущем: *will*."
      }
     ],
     "retry": {
      "q": "«I will help you with your project — I promise!»",
      "opts": [
       {
        "t": "100% — точно",
        "ok": true,
        "why": "*will* + обещание — говорящий уверен на 100%."
       },
       {
        "t": "≈ 90% — скорее всего",
        "why": "«Скорее всего» — это should. Обещание — точно: *will*."
       },
       {
        "t": "это совет",
        "why": "Это не совет, а обещание: *will*."
       }
      ]
     }
    },
    {
     "q": "«The repairs ought to be finished by Friday.»",
     "opts": [
      {
       "t": "≈ 90% — скорее всего",
       "ok": true,
       "why": "*ought to* о будущем — «по идее, к пятнице закончат»: примерно 90%."
      },
      {
       "t": "100% — точно",
       "why": "100% — это *will*. ought to — «скорее всего, по идее»."
      },
      {
       "t": "это совет",
       "why": "Здесь никому не советуют, а прогнозируют: ремонт, скорее всего, закончат к пятнице."
      }
     ],
     "retry": {
      "q": "«Our team ought to win — we're much stronger.»",
      "opts": [
       {
        "t": "≈ 90% — скорее всего",
        "ok": true,
        "why": "*ought to* о будущем — «по идее, должны выиграть»: примерно 90%."
       },
       {
        "t": "100% — точно",
        "why": "100% — это *will*. ought to — «скорее всего, по идее»."
       },
       {
        "t": "это совет",
        "why": "Это не совет команде, а прогноз: «скорее всего, выиграем»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "will или should?",
   "say": "Разложи русские фразы: как сказать это по-английски — с will или с should / ought to?",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "cols": [
      "100% — will",
      "≈ 90% — should / ought to"
     ],
     "why": "«Точно», «обещаю», «я уверен» — will. «Скорее всего», «по идее», «должно» — should / ought to.",
     "cards": [
      {
       "t": "Завтра точно будет солнечно.",
       "c": 0,
       "why": "«Точно» — 100%: It *will* be sunny."
      },
      {
       "t": "Завтра, скорее всего, будет солнечно.",
       "c": 1,
       "why": "«Скорее всего» — It *should* be sunny."
      },
      {
       "t": "Поезд, по идее, должен прийти в шесть.",
       "c": 1,
       "why": "«По идее, должен» — The train *should* arrive at six."
      },
      {
       "t": "Обещаю, я приду.",
       "c": 0,
       "why": "Обещание — 100%: I *will* come."
      },
      {
       "t": "Экзамен, скорее всего, будет лёгким.",
       "c": 1,
       "why": "«Скорее всего» — The exam *ought to* be easy."
      },
      {
       "t": "Я уверен: завтра будет холоднее.",
       "c": 0,
       "why": "«Я уверен» — 100%: It *will* be colder."
      }
     ],
     "retry": {
      "cols": [
       "100% — will",
       "≈ 90% — should / ought to"
      ],
      "why": "«Точно», «обещаю», «я уверен» — will. «Скорее всего», «по идее», «должно» — should / ought to.",
      "cards": [
       {
        "t": "Я точно позвоню тебе вечером.",
        "c": 0,
        "why": "«Точно» — 100%: I *will* call you."
       },
       {
        "t": "Посылка, скорее всего, придёт в пятницу.",
        "c": 1,
        "why": "«Скорее всего» — The parcel *should* arrive on Friday."
       },
       {
        "t": "Обещаю, я помогу с уборкой.",
        "c": 0,
        "why": "Обещание — 100%: I *will* help."
       },
       {
        "t": "Река, по идее, должна очиститься за год.",
        "c": 1,
        "why": "«По идее, должна» — The river *ought to* get clean in a year."
       },
       {
        "t": "Я уверена: мы победим.",
        "c": 0,
        "why": "«Я уверена» — 100%: We *will* win."
       },
       {
        "t": "Дождь, скорее всего, скоро закончится.",
        "c": 1,
        "why": "«Скорее всего» — The rain *should* stop soon."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "will или should?",
   "say": "Впиши will, should или ought to — по смыслу.",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "q": "I promise I ___ call you tonight.",
     "answers": [
      "will"
     ],
     "why": "Обещание — 100%: *will*.",
     "wrong": [
      {
       "a": [
        "should",
        "ought to"
       ],
       "why": "should / ought to — «скорее всего». А обещание — точно: *will*."
      },
      {
       "a": [
        "ought"
       ],
       "why": "ought без to не бывает. Да и обещание — это *will*."
      }
     ],
     "other": "Обещание или полная уверенность — will. «Скорее всего, но не на 100%» — should или ought to.",
     "retry": {
      "q": "Don't worry — I ___ definitely come to your party.",
      "answers": [
       "will"
      ],
      "why": "definitely — «точно», 100%: *will*.",
      "wrong": [
       {
        "a": [
         "should",
         "ought to"
        ],
        "why": "should / ought to — «скорее всего». А definitely — точно: *will*."
       }
      ],
      "other": "Обещание или полная уверенность — will. «Скорее всего, но не на 100%» — should или ought to."
     }
    },
    {
     "q": "The parcel was sent on Monday, so it ___ arrive by Friday — but I'm not 100% sure.",
     "answers": [
      "should",
      "ought to"
     ],
     "why": "«Не на 100%», но по идее так — *should* (или ought to).",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "will — точно, на 100%. А говорящий сказал: I'm not 100% sure — *should*."
      },
      {
       "a": [
        "ought"
       ],
       "why": "ought всегда с to: *ought to* arrive."
      },
      {
       "a": [
        "should to"
       ],
       "why": "После should to не ставят: *should* arrive."
      }
     ],
     "other": "Обещание или полная уверенность — will. «Скорее всего, но не на 100%» — should или ought to.",
     "retry": {
      "q": "The film starts at six, so we ___ be home by nine — unless there's traffic.",
      "answers": [
       "should",
       "ought to"
      ],
      "why": "«Если не будет пробок» — не на 100%: *should* (или ought to).",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "will — точно, на 100%. А пробки возможны (unless there's traffic): *should*."
       },
       {
        "a": [
         "ought"
        ],
        "why": "ought всегда с to: *ought to* be."
       },
       {
        "a": [
         "should to"
        ],
        "why": "После should to не ставят: *should* be."
       }
      ],
      "other": "Обещание или полная уверенность — will. «Скорее всего, но не на 100%» — should или ought to."
     }
    },
    {
     "q": "The forecasters are absolutely sure: it ___ be sunny all weekend.",
     "answers": [
      "will"
     ],
     "why": "«Абсолютно уверены» — 100%: *will*.",
     "wrong": [
      {
       "a": [
        "should",
        "ought to"
       ],
       "why": "should / ought to — «скорее всего», около 90%. А синоптики абсолютно уверены: *will*."
      }
     ],
     "other": "Обещание или полная уверенность — will. «Скорее всего, но не на 100%» — should или ought to.",
     "retry": {
      "q": "I'm 100% sure: the new bridge ___ open next week. I've seen the date!",
      "answers": [
       "will"
      ],
      "why": "«На 100%» — *will*.",
      "wrong": [
       {
        "a": [
         "should",
         "ought to"
        ],
        "why": "should / ought to — около 90%. А говорящий уверен на 100%: *will*."
       }
      ],
      "other": "Обещание или полная уверенность — will. «Скорее всего, но не на 100%» — should или ought to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Субботник в парке",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "names": [
      "Kim",
      "Alex"
     ],
     "scene": "Ким и Алекс обсуждают завтрашнюю уборку парка — её организует Алекс.",
     "lines": [
      {
       "who": 0,
       "t": "Is the park clean-up still on tomorrow?"
      },
      {
       "who": 1,
       "t": "Yes, it ___ start at 10. I'm sure — I organised it!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Алекс уверен на 100% (сам организовал): *will*."
        },
        {
         "t": "should",
         "why": "should — «скорее всего». А Алекс уверен: *will*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about the weather?"
      },
      {
       "who": 1,
       "t": "The forecast says it ___ be dry, but you never know.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "«Но кто знает» — не на 100%: *should*."
        },
        {
         "t": "will",
         "why": "will — точно. А Алекс сомневается (you never know): *should*."
        }
       ]
      },
      {
       "who": 0,
       "t": "How many people are coming?"
      },
      {
       "who": 1,
       "t": "Thirty signed up, so we ___ to have enough helpers.",
       "opts": [
        {
         "t": "ought",
         "ok": true,
         "why": "«По идее, хватит» — *ought to* have."
        },
        {
         "t": "should",
         "why": "После should to не ставят. С to — только *ought*: ought to have."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I ___ bring some gloves. I promise!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Обещание — 100%: *will*."
        },
        {
         "t": "ought to",
         "why": "ought to — «скорее всего». А Ким обещает: *will*."
        }
       ]
      }
     ],
     "why": "will — точно (уверенность, обещание). should / ought to — «скорее всего, по идее». ought — всегда с to.",
     "retry": {
      "names": [
       "Mum",
       "Jack"
      ],
      "scene": "Мама и Джек едут на поезде к бабушке.",
      "lines": [
       {
        "who": 1,
        "t": "Mum, when do we get to Granny's?"
       },
       {
        "who": 0,
        "t": "The train ___ arrive at two, if it isn't late.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "«Если не опоздает» — не на 100%: *should*."
         },
         {
          "t": "will",
          "why": "will — точно. А поезд может опоздать: *should*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Will Granny meet us?"
       },
       {
        "who": 0,
        "t": "Yes, she ___ be at the station. She told me so this morning.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Бабушка сама сказала — мама уверена: *will*."
         },
         {
          "t": "ought",
          "why": "ought без to не бывает. Да и мама уверена: *will*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can we go to the lake tomorrow?"
       },
       {
        "who": 0,
        "t": "Maybe. It ___ to be warm enough for a swim.",
        "opts": [
         {
          "t": "ought",
          "ok": true,
          "why": "«По идее, будет тепло» — *ought to* be."
         },
         {
          "t": "should",
          "why": "После should to не ставят. С to — только *ought*: ought to be."
         }
        ]
       }
      ],
      "why": "will — точно (уверенность, обещание). should / ought to — «скорее всего, по идее». ought — всегда с to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано в задании. Сокращения (I'll, we'll) тоже засчитаем.",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "src": "The train will probably arrive on time.",
     "task": "Скажи то же с should. Начни так: The train …",
     "answers": [
      "The train should arrive on time."
     ],
     "why": "probably — «скорее всего»: *should arrive*.",
     "wrong": [
      {
       "a": [
        "The train should to arrive on time."
       ],
       "why": "После should to не ставят: *should arrive*."
      },
      {
       "a": [
        "The train should arrives on time."
       ],
       "why": "После should — начальная форма: *arrive*."
      }
     ],
     "other": "should / ought to + начальная форма глагола. will — когда уверен на 100%.",
     "retry": {
      "src": "The test will probably be easy.",
      "task": "Скажи то же с should. Начни так: The test …",
      "answers": [
       "The test should be easy."
      ],
      "why": "probably — «скорее всего»: *should be*.",
      "wrong": [
       {
        "a": [
         "The test should to be easy."
        ],
        "why": "После should to не ставят: *should be*."
       },
       {
        "a": [
         "The test should is easy."
        ],
        "why": "После should — начальная форма: *be*."
       }
      ],
      "other": "should / ought to + начальная форма глагола. will — когда уверен на 100%."
     }
    },
    {
     "src": "I'm 100% sure I'll finish my essay tonight.",
     "task": "Скажи короче, без I'm sure. Начни так: I …",
     "answers": [
      "I will finish my essay tonight.",
      "I'll finish my essay tonight."
     ],
     "why": "100% — *will*: I will finish.",
     "wrong": [
      {
       "a": [
        "I should finish my essay tonight.",
        "I ought to finish my essay tonight."
       ],
       "why": "should / ought to — только «скорее всего». На 100% — *will*."
      }
     ],
     "other": "should / ought to + начальная форма глагола. will — когда уверен на 100%.",
     "retry": {
      "src": "I'm 100% sure we'll win.",
      "task": "Скажи короче, без I'm sure. Начни так: We …",
      "answers": [
       "We will win.",
       "We'll win."
      ],
      "why": "100% — *will*: We will win.",
      "wrong": [
       {
        "a": [
         "We should win.",
         "We ought to win."
        ],
        "why": "should / ought to — только «скорее всего». На 100% — *will*."
       }
      ],
      "other": "should / ought to + начальная форма глагола. will — когда уверен на 100%."
     }
    },
    {
     "src": "The weather will probably be better tomorrow.",
     "task": "Скажи то же с ought to. Начни так: The weather …",
     "answers": [
      "The weather ought to be better tomorrow."
     ],
     "why": "probably — «скорее всего»: *ought to be*.",
     "wrong": [
      {
       "a": [
        "The weather ought be better tomorrow."
       ],
       "why": "ought всегда с to: *ought to be*."
      },
      {
       "a": [
        "The weather ought to is better tomorrow."
       ],
       "why": "После ought to — начальная форма: *be*."
      }
     ],
     "other": "should / ought to + начальная форма глагола. will — когда уверен на 100%.",
     "retry": {
      "src": "The new road will probably be ready next year.",
      "task": "Скажи то же с ought to. Начни так: The new road …",
      "answers": [
       "The new road ought to be ready next year."
      ],
      "why": "probably — «скорее всего»: *ought to be*.",
      "wrong": [
       {
        "a": [
         "The new road ought be ready next year."
        ],
        "why": "ought всегда с to: *ought to be*."
       },
       {
        "a": [
         "The new road ought to is ready next year."
        ],
        "why": "После ought to — начальная форма: *be*."
       }
      ],
      "other": "should / ought to + начальная форма глагола. will — когда уверен на 100%."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "say": "Обрати внимание на модальный глагол: насколько уверен говорящий?",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "pairs": [
      {
       "l": "It will snow tomorrow.",
       "r": "Завтра точно пойдёт снег.",
       "why": "will — 100%: «точно пойдёт»."
      },
      {
       "l": "It should snow tomorrow.",
       "r": "Завтра, скорее всего, пойдёт снег.",
       "why": "should — около 90%: «скорее всего»."
      },
      {
       "l": "It won't snow tomorrow.",
       "r": "Завтра точно не будет снега.",
       "why": "won't — 100% «нет»."
      },
      {
       "l": "It shouldn't snow tomorrow.",
       "r": "Завтра, скорее всего, снега не будет.",
       "why": "shouldn't — «скорее всего, нет»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The bridge will be ready in May.",
        "r": "Мост точно будет готов в мае.",
        "why": "will — 100%: «точно будет»."
       },
       {
        "l": "The bridge ought to be ready in May.",
        "r": "Мост, по идее, будет готов в мае.",
        "why": "ought to — около 90%: «по идее»."
       },
       {
        "l": "The bridge won't be ready in May.",
        "r": "Мост точно не будет готов в мае.",
        "why": "won't — 100% «нет»."
       },
       {
        "l": "The bridge shouldn't take long to build.",
        "r": "Мост, скорее всего, построят быстро.",
        "why": "shouldn't — «скорее всего, не (займёт много времени)»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "s": "The weather ought improve by the weekend.",
     "bad": 2,
     "fix": [
      "ought to",
      "should"
     ],
     "why": "ought всегда с to: *ought to improve* (можно и should improve).",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После should to не ставят. Можно *ought to* или should."
      }
     ],
     "pick": {
      "3": "improve стоит правильно — начальная форма."
     },
     "retry": {
      "s": "Our team ought win easily.",
      "bad": 2,
      "fix": [
       "ought to",
       "should"
      ],
      "why": "ought всегда с to: *ought to win* (можно и should win).",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После should to не ставят. Можно *ought to* или should."
       }
      ],
      "pick": {
       "3": "win стоит правильно — начальная форма."
      }
     }
    },
    {
     "s": "The new bridge should opens next month.",
     "bad": 4,
     "fix": [
      "open"
     ],
     "why": "После should — начальная форма: *open*.",
     "wrong": [
      {
       "a": [
        "to open",
        "opening"
       ],
       "why": "После should — просто начальная форма: *open*."
      }
     ],
     "pick": {
      "3": "should стоит правильно: «скорее всего, откроется»."
     },
     "retry": {
      "s": "The storm should ends tonight.",
      "bad": 3,
      "fix": [
       "end"
      ],
      "why": "После should — начальная форма: *end*.",
      "wrong": [
       {
        "a": [
         "to end",
         "ending"
        ],
        "why": "После should — просто начальная форма: *end*."
       }
      ],
      "pick": {
       "2": "should стоит правильно: «скорее всего, закончится»."
      }
     }
    },
    {
     "s": "I promise I should help you tomorrow.",
     "bad": 3,
     "fix": [
      "will"
     ],
     "why": "Обещание — 100%: *will*.",
     "wrong": [
      {
       "a": [
        "ought to"
       ],
       "why": "ought to — «скорее всего». Обещание — *will*."
      }
     ],
     "pick": {
      "1": "promise на месте — именно из-за обещания нужен will."
     },
     "retry": {
      "s": "I promise I should be back by ten.",
      "bad": 3,
      "fix": [
       "will"
      ],
      "why": "Обещание — 100%: *will*.",
      "wrong": [
       {
        "a": [
         "ought to"
        ],
        "why": "ought to — «скорее всего». Обещание — *will*."
       }
      ],
      "pick": {
       "1": "promise на месте — именно из-за обещания нужен will."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Прогноз погоды",
   "say": "Прочитай прогноз и реши, верны ли утверждения.",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "q": "*Forecast:* «Tomorrow will be cold. The snow should stop by midday, and the roads ought to be clear by the evening.» Верно ли это?",
     "rows": [
      {
       "s": "The forecaster is 100% sure it will be cold.",
       "ok": true,
       "why": "*will be cold* — уверенность на 100%.",
       "brief": "will — 100%."
      },
      {
       "s": "The forecaster is 100% sure the snow will stop by midday.",
       "ok": false,
       "why": "*should stop* — только «скорее всего», около 90%.",
       "brief": "should — около 90%."
      },
      {
       "s": "The roads will probably be clear by the evening.",
       "ok": true,
       "why": "*ought to be clear* — «по идее, дороги расчистят»: скорее всего.",
       "brief": "ought to — «скорее всего»."
      },
      {
       "s": "The forecaster is giving people advice to clear the roads.",
       "ok": false,
       "why": "Здесь ought to — не совет, а прогноз: «скорее всего, дороги будут чистыми».",
       "brief": "Это прогноз, не совет."
      }
     ],
     "why": "will — 100%. should / ought to о будущем — «скорее всего», около 90%; в прогнозе это не совет.",
     "retry": {
      "q": "*Teacher:* «The coach will leave at 8 sharp. The journey should take about two hours, so we ought to arrive before lunch.» Верно ли это?",
      "rows": [
       {
        "s": "The teacher is 100% sure about the time the coach leaves.",
        "ok": true,
        "why": "*will leave at 8 sharp* — уверенность на 100%.",
        "brief": "will — 100%."
       },
       {
        "s": "The teacher is 100% sure the journey will take two hours.",
        "ok": false,
        "why": "*should take* — только «скорее всего, около двух часов».",
        "brief": "should — около 90%."
       },
       {
        "s": "They will probably arrive before lunch.",
        "ok": true,
        "why": "*ought to arrive* — «по идее, приедем до обеда».",
        "brief": "ought to — «скорее всего»."
       },
       {
        "s": "The teacher advises the students to arrive before lunch.",
        "ok": false,
        "why": "ought to здесь — не совет, а прогноз о времени прибытия.",
        "brief": "Это прогноз, не совет."
       }
      ],
      "why": "will — 100%. should / ought to о будущем — «скорее всего», около 90%; в прогнозе это не совет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "О будущем: *will* — точно, на 100% (обещания, уверенность). *should / ought to* — «скорее всего, по идее», примерно на 90%. ought — всегда с to.",
   "items": [
    {
     "ru": "Дождь, скорее всего, скоро закончится.",
     "words": [
      "the",
      "rain",
      "should",
      "stop",
      "soon"
     ],
     "extra": [
      "to"
     ],
     "answer": "The rain should stop soon.",
     "why": "«Скорее всего» — *should stop*.",
     "extraWhy": {
      "to": "После should to не ставят: *should stop*."
     },
     "other": "Модальный + начальная форма. ought — с to, should — без to. Точно — will.",
     "retry": {
      "ru": "Вода, скорее всего, будет достаточно тёплой.",
      "words": [
       "the",
       "water",
       "should",
       "be",
       "warm",
       "enough"
      ],
      "extra": [
       "to"
      ],
      "answer": "The water should be warm enough.",
      "why": "«Скорее всего» — *should be*.",
      "extraWhy": {
       "to": "После should to не ставят: *should be*."
      },
      "other": "Модальный + начальная форма. ought — с to, should — без to. Точно — will."
     }
    },
    {
     "ru": "Я точно позвоню тебе завтра.",
     "words": [
      "I",
      "will",
      "call",
      "you",
      "tomorrow"
     ],
     "extra": [
      "should"
     ],
     "answer": "I will call you tomorrow.",
     "why": "«Точно» — *will call*.",
     "extraWhy": {
      "should": "should — «скорее всего». «Точно» — *will*."
     },
     "other": "Модальный + начальная форма. ought — с to, should — без to. Точно — will.",
     "alt": [
      "Tomorrow I will call you."
     ],
     "retry": {
      "ru": "Мы точно выиграем матч.",
      "words": [
       "we",
       "will",
       "win",
       "the",
       "match"
      ],
      "extra": [
       "should"
      ],
      "answer": "We will win the match.",
      "why": "«Точно» — *will win*.",
      "extraWhy": {
       "should": "should — «скорее всего». «Точно» — *will*."
      },
      "other": "Модальный + начальная форма. ought — с to, should — без to. Точно — will."
     }
    },
    {
     "ru": "Новая дорога, по идее, будет готова к лету.",
     "words": [
      "the",
      "new",
      "road",
      "ought",
      "to",
      "be",
      "ready",
      "by",
      "summer"
     ],
     "extra": [
      "will"
     ],
     "answer": "The new road ought to be ready by summer.",
     "why": "«По идее» — *ought to be*.",
     "extraWhy": {
      "will": "will — «точно». «По идее» — *ought to be*."
     },
     "other": "Модальный + начальная форма. ought — с to, should — без to. Точно — will.",
     "retry": {
      "ru": "Лес, по идее, восстановится за десять лет.",
      "words": [
       "the",
       "forest",
       "ought",
       "to",
       "recover",
       "in",
       "ten",
       "years"
      ],
      "extra": [
       "will"
      ],
      "answer": "The forest ought to recover in ten years.",
      "why": "«По идее» — *ought to recover*.",
      "extraWhy": {
       "will": "will — «точно». «По идее» — *ought to recover*."
      },
      "other": "Модальный + начальная форма. ought — с to, should — без to. Точно — will.",
      "alt": [
       "In ten years the forest ought to recover."
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Прогноз «скорее всего» — о том, что произойдёт. Совет — «тебе следует…», что кому-то лучше сделать.",
   "items": [
    {
     "q": "В четырёх предложениях should / ought to значит «скорее всего». В одном — это совет. Найди его.",
     "cards": [
      {
       "t": "The parcel should arrive tomorrow.",
       "why": "Подходит: «посылка, скорее всего, придёт завтра» — прогноз."
      },
      {
       "t": "The rain ought to stop soon.",
       "why": "Подходит: «дождь, по идее, скоро кончится» — прогноз."
      },
      {
       "t": "You should recycle more plastic.",
       "why": "Лишнее: «тебе следует больше сдавать пластик» — это совет, а не прогноз.",
       "ok": true
      },
      {
       "t": "Our train should be on time.",
       "why": "Подходит: «поезд, скорее всего, придёт вовремя» — прогноз."
      },
      {
       "t": "The new park ought to open in May.",
       "why": "Подходит: «парк, по идее, откроется в мае» — прогноз."
      }
     ],
     "why": "should / ought to о том, что произойдёт само, — «скорее всего». should / ought to о том, что человеку сделать, — совет.",
     "retry": {
      "q": "В четырёх предложениях should / ought to значит «скорее всего». В одном — это совет. Найди его.",
      "cards": [
       {
        "t": "The test should be easy.",
        "why": "Подходит: «тест, скорее всего, будет лёгким» — прогноз."
       },
       {
        "t": "You ought to save water.",
        "why": "Лишнее: «тебе следует беречь воду» — это совет, а не прогноз.",
        "ok": true
       },
       {
        "t": "The bus should come in five minutes.",
        "why": "Подходит: «автобус, скорее всего, придёт через пять минут» — прогноз."
       },
       {
        "t": "It ought to be sunny tomorrow.",
        "why": "Подходит: «завтра, по идее, будет солнечно» — прогноз."
       },
       {
        "t": "The repairs should be finished by Friday.",
        "why": "Подходит: «ремонт, скорее всего, закончат к пятнице» — прогноз."
       }
      ],
      "why": "should / ought to о том, что произойдёт само, — «скорее всего». should / ought to о том, что человеку сделать, — совет."
     }
    }
   ]
  }
 ]
};
