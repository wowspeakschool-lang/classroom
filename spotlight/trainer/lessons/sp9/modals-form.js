/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-modals-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Modal verbs (overview)",
 "title": "He can swim, Must I…?, You needn't: форма модальных глаголов",
 "memo": {
  "rule": "Модальные глаголы (can, could, may, might, must, should, will, would, needn't) *никогда не меняются*: без -s, -ing, -ed. После них — глагол *без to*. В вопросе и отрицании do не нужен.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:+} утверждение\nмодальный + V",
     "She {b:can} *swim*.\nОна умеет плавать.\n(не cans, не can to swim)"
    ],
    [
     "{r:−} отрицание\nмодальный + {r:not}",
     "You {b:must}{r:n't} *run* here.\nЗдесь нельзя бегать."
    ],
    [
     "{p:?} вопрос\nмодальный впереди",
     "{b:Should} I *call* 999?\nМне позвонить 999?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Отрицания: полностью и коротко",
    "head": [
     "Полностью",
     "Коротко"
    ],
    "rows": [
     [
      "can{r:not} (слитно)",
      "can{r:'t}"
     ],
     [
      "must {r:not}",
      "must{r:n't}"
     ],
     [
      "should {r:not}",
      "should{r:n't}"
     ],
     [
      "will {r:not}",
      "{r:won't}"
     ],
     [
      "need {r:not}",
      "need{r:n't}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cans ride a motorbike.",
    "good": "He can ride a motorbike.",
    "why": "Модальный глагол без -s, даже с he / she / it."
   },
   {
    "bad": "You must to wear a seat belt.",
    "good": "You must wear a seat belt.",
    "why": "После модального — глагол *без to*."
   },
   {
    "bad": "Do I must wear a helmet?",
    "good": "Must I wear a helmet?",
    "why": "В вопросе do не нужен — модальный глагол встаёт вперёд."
   }
  ],
  "remember": "Модальный + глагол *без to* и без окончаний. Вопрос — {b:модальный} впереди, отрицание — {r:not} сразу после него. Исключение: {o:ought to} — с to.",
  "note": "have to — не модальный, он меняется: he *has* to, *do* you have to? А can, must, should — нет.",
  "examples": [
   {
    "en": "My grandad can't swim, so he always wears a life jacket.",
    "ru": "Мой дедушка не умеет плавать, поэтому всегда надевает спасательный жилет."
   },
   {
    "en": "You mustn't use the lift if there's a fire.",
    "ru": "При пожаре нельзя пользоваться лифтом."
   },
   {
    "en": "Should I call an ambulance?",
    "ru": "Мне вызвать скорую?"
   },
   {
    "en": "You ought to tell your parents where you're going.",
    "ru": "Тебе следует говорить родителям, куда ты идёшь."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Модальный глагол не меняется: без -s и без to после него.",
   "items": [
    {
     "q": "Какое предложение построено НЕПРАВИЛЬНО?",
     "cards": [
      {
       "t": "He cans ride a motorbike.",
       "ok": true,
       "why": "*cans* — у модального глагола не бывает -s: He *can* ride."
      },
      {
       "t": "She can swim very well.",
       "why": "*can swim* — верно: модальный + глагол без to."
      },
      {
       "t": "He must wear a helmet.",
       "why": "*must wear* — верно: без -s и без to."
      },
      {
       "t": "You should call 999.",
       "why": "*should call* — верно."
      },
      {
       "t": "It might rain later.",
       "why": "*might rain* — верно."
      }
     ],
     "why": "Модальный глагол не меняется: can, а не cans.",
     "retry": {
      "q": "Какое предложение построено НЕПРАВИЛЬНО?",
      "cards": [
       {
        "t": "She must to wear a seat belt.",
        "ok": true,
        "why": "После модального — глагол без to: She must *wear*."
       },
       {
        "t": "We must leave now.",
        "why": "*must leave* — верно."
       },
       {
        "t": "She should see a doctor.",
        "why": "*should see* — верно."
       },
       {
        "t": "They can't stay here.",
        "why": "*can't stay* — верно."
       },
       {
        "t": "You may go now.",
        "why": "*may go* — верно."
       }
      ],
      "why": "После модального глагола to не ставят: must wear."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Выбери вариант, который подходит.",
   "hint": "Модальный глагол без -s, после него глагол без to. Только *ought* — с to.",
   "items": [
    {
     "q": "My grandad ___ swim, but he's afraid of deep water.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Модальный глагол без -s, даже с he: *can*."
      },
      {
       "t": "cans",
       "why": "У модальных глаголов нет -s: can."
      },
      {
       "t": "is can",
       "why": "Перед модальным глаголом is не ставят: he can."
      }
     ],
     "retry": {
      "q": "Lucy ___ ride a horse, but she's scared of big dogs.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Модальный глагол без -s, даже с she: *can*."
       },
       {
        "t": "cans",
        "why": "У модальных глаголов нет -s: can."
       },
       {
        "t": "is can",
        "why": "Перед модальным глаголом is не ставят: she can."
       }
      ]
     }
    },
    {
     "q": "You ___ wear a seat belt in the car.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "После *must* — глагол без to: must wear."
      },
      {
       "t": "must to",
       "why": "После must to не ставят: must wear."
      },
      {
       "t": "musts",
       "why": "У модальных глаголов нет -s: must."
      }
     ],
     "retry": {
      "q": "Cyclists ___ wear bright clothes at night.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "После *should* — глагол без to: should wear."
       },
       {
        "t": "should to",
        "why": "После should to не ставят: should wear."
       },
       {
        "t": "shoulds",
        "why": "У модальных глаголов нет -s: should."
       }
      ]
     }
    },
    {
     "q": "You ___ to wear a helmet when you ride a bike.",
     "opts": [
      {
       "t": "ought",
       "ok": true,
       "why": "В предложении уже стоит *to* — подходит только *ought to*."
      },
      {
       "t": "should",
       "why": "После should to не ставят. С to — только *ought*: ought to wear."
      },
      {
       "t": "must",
       "why": "После must to не ставят. С to — только *ought*: ought to wear."
      }
     ],
     "retry": {
      "q": "People ___ to call 999 only in an emergency.",
      "opts": [
       {
        "t": "ought",
        "ok": true,
        "why": "В предложении уже стоит *to* — подходит только *ought to*."
       },
       {
        "t": "should",
        "why": "После should to не ставят. С to — только *ought*: ought to call."
       },
       {
        "t": "can",
        "why": "После can to не ставят. С to — только *ought*: ought to call."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши модальный глагол и глагол в нужной форме.",
   "hint": "Отрицание: модальный + not (can't, cannot, mustn't, shouldn't). Вопрос: модальный впереди (Must I…?). Do не нужен, to не нужен.",
   "items": [
    {
     "q": "Tom ___ (can / not / swim), so he always wears a life jacket.",
     "answers": [
      "can't swim",
      "cannot swim"
     ],
     "why": "Отрицание: can + not = *can't* / *cannot*, дальше глагол без изменений.",
     "wrong": [
      {
       "a": [
        "doesn't can swim",
        "don't can swim"
       ],
       "why": "С модальным глаголом do не нужен: can't swim."
      },
      {
       "a": [
        "can't swims",
        "cannot swims"
       ],
       "why": "После can't — глагол без -s: swim."
      },
      {
       "a": [
        "can not swim"
       ],
       "why": "cannot пишется слитно (или коротко: can't)."
      },
      {
       "a": [
        "can't to swim",
        "cannot to swim"
       ],
       "why": "После can't — без to: can't swim."
      }
     ],
     "other": "Нужно: can't + глагол.",
     "retry": {
      "q": "My little sister ___ (can / not / ride) a bike yet.",
      "answers": [
       "can't ride",
       "cannot ride"
      ],
      "why": "Отрицание: can + not = *can't* / *cannot*, дальше глагол без изменений.",
      "wrong": [
       {
        "a": [
         "doesn't can ride",
         "don't can ride"
        ],
        "why": "С модальным глаголом do не нужен: can't ride."
       },
       {
        "a": [
         "can't rides",
         "cannot rides"
        ],
        "why": "После can't — глагол без -s: ride."
       },
       {
        "a": [
         "can not ride"
        ],
        "why": "cannot пишется слитно (или коротко: can't)."
       },
       {
        "a": [
         "can't to ride",
         "cannot to ride"
        ],
        "why": "После can't — без to: can't ride."
       }
      ],
      "other": "Нужно: can't + глагол."
     }
    },
    {
     "q": "___ (I / must / wear) a helmet in the climbing centre?",
     "answers": [
      "Must I wear"
     ],
     "why": "Вопрос: модальный глагол впереди — *Must I wear*.",
     "wrong": [
      {
       "a": [
        "Do I must wear"
       ],
       "why": "С модальным глаголом do не нужен: Must I wear."
      },
      {
       "a": [
        "I must wear"
       ],
       "why": "Это утверждение. В вопросе must встаёт вперёд: Must I wear."
      },
      {
       "a": [
        "Must I to wear"
       ],
       "why": "После must — без to: Must I wear."
      }
     ],
     "other": "Нужно: Must + I + глагол.",
     "retry": {
      "q": "___ (we / should / call) an ambulance?",
      "answers": [
       "Should we call"
      ],
      "why": "Вопрос: модальный глагол впереди — *Should we call*.",
      "wrong": [
       {
        "a": [
         "Do we should call"
        ],
        "why": "С модальным глаголом do не нужен: Should we call."
       },
       {
        "a": [
         "We should call"
        ],
        "why": "Это утверждение. В вопросе should встаёт вперёд: Should we call."
       },
       {
        "a": [
         "Should we to call"
        ],
        "why": "После should — без to: Should we call."
       }
      ],
      "other": "Нужно: Should + we + глагол."
     }
    },
    {
     "q": "She ___ (should / not / walk) home alone at night.",
     "answers": [
      "shouldn't walk",
      "should not walk"
     ],
     "why": "Отрицание: should + not = *shouldn't*, дальше глагол без изменений.",
     "wrong": [
      {
       "a": [
        "doesn't should walk"
       ],
       "why": "С модальным глаголом do не нужен: shouldn't walk."
      },
      {
       "a": [
        "shouldn't walks"
       ],
       "why": "После shouldn't — глагол без -s: walk."
      },
      {
       "a": [
        "shouldn't to walk"
       ],
       "why": "После shouldn't — без to: shouldn't walk."
      }
     ],
     "other": "Нужно: shouldn't + глагол.",
     "retry": {
      "q": "You ___ (must / not / touch) the wires.",
      "answers": [
       "mustn't touch",
       "must not touch"
      ],
      "why": "Отрицание: must + not = *mustn't*, дальше глагол без изменений.",
      "wrong": [
       {
        "a": [
         "don't must touch"
        ],
        "why": "С модальным глаголом do не нужен: mustn't touch."
       },
       {
        "a": [
         "mustn't to touch"
        ],
        "why": "После mustn't — без to: mustn't touch."
       },
       {
        "a": [
         "mustn't touching"
        ],
        "why": "После mustn't — глагол без -ing: touch."
       }
      ],
      "other": "Нужно: mustn't + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "say": "Нужен ли to перед глаголом? Разложи по столбикам.",
   "hint": "После can, could, may, might, must, should, will, would — глагол *без to*. С to — только *ought to* и *have / has to*.",
   "items": [
    {
     "cols": [
      "без to: must stay",
      "с to: ought to stay"
     ],
     "cards": [
      {
       "t": "must … stay",
       "c": 0,
       "why": "*must stay* — без to."
      },
      {
       "t": "ought … stay",
       "c": 1,
       "why": "*ought to stay* — ought всегда с to."
      },
      {
       "t": "should … stay",
       "c": 0,
       "why": "*should stay* — без to."
      },
      {
       "t": "has … stay",
       "c": 1,
       "why": "*has to stay* — have to не модальный, он с to."
      },
      {
       "t": "can … stay",
       "c": 0,
       "why": "*can stay* — без to."
      },
      {
       "t": "might … stay",
       "c": 0,
       "why": "*might stay* — без to."
      }
     ],
     "why": "Модальные — без to; ought to и have to — с to.",
     "retry": {
      "cols": [
       "без to: must help",
       "с to: ought to help"
      ],
      "cards": [
       {
        "t": "could … help",
        "c": 0,
        "why": "*could help* — без to."
       },
       {
        "t": "ought … help",
        "c": 1,
        "why": "*ought to help* — ought всегда с to."
       },
       {
        "t": "will … help",
        "c": 0,
        "why": "*will help* — без to."
       },
       {
        "t": "have … help",
        "c": 1,
        "why": "*have to help* — have to не модальный, он с to."
       },
       {
        "t": "may … help",
        "c": 0,
        "why": "*may help* — без to."
       },
       {
        "t": "would … help",
        "c": 0,
        "why": "*would help* — без to."
       }
      ],
      "why": "Модальные — без to; ought to и have to — с to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос или отрицание",
   "say": "Перепиши предложение по заданию.",
   "hint": "Вопрос — модальный глагол вперёд: Can she…? Отрицание — not после него: can't, shouldn't. Do не нужен.",
   "items": [
    {
     "src": "She can swim.",
     "task": "Сделай вопрос.",
     "answers": [
      "Can she swim?"
     ],
     "why": "Вопрос: *can* вперёд — Can she swim?",
     "wrong": [
      {
       "a": [
        "Does she can swim?"
       ],
       "why": "С модальным глаголом do не нужен: Can she swim?"
      },
      {
       "a": [
        "Can she swims?"
       ],
       "why": "После can — глагол без -s: swim."
      }
     ],
     "other": "Схема: Can she swim?",
     "retry": {
      "src": "They should call the police.",
      "task": "Сделай вопрос.",
      "answers": [
       "Should they call the police?"
      ],
      "why": "Вопрос: *should* вперёд — Should they call the police?",
      "wrong": [
       {
        "a": [
         "Do they should call the police?"
        ],
        "why": "С модальным глаголом do не нужен: Should they call…?"
       },
       {
        "a": [
         "Should they to call the police?"
        ],
        "why": "После should — без to: Should they call…?"
       }
      ],
      "other": "Схема: Should they call the police?"
     }
    },
    {
     "src": "He can climb the wall without a rope.",
     "task": "Сделай отрицание.",
     "answers": [
      "He can't climb the wall without a rope.",
      "He cannot climb the wall without a rope."
     ],
     "why": "Отрицание: can + not = *can't* (cannot).",
     "wrong": [
      {
       "a": [
        "He doesn't can climb the wall without a rope."
       ],
       "why": "С модальным глаголом do не нужен: He can't climb."
      },
      {
       "a": [
        "He can't climbs the wall without a rope."
       ],
       "why": "После can't — глагол без -s: climb."
      },
      {
       "a": [
        "He can not climb the wall without a rope."
       ],
       "why": "cannot пишется слитно (или коротко: can't)."
      }
     ],
     "other": "Схема: He can't climb the wall without a rope.",
     "retry": {
      "src": "You should swim after a big meal.",
      "task": "Сделай отрицание.",
      "answers": [
       "You shouldn't swim after a big meal.",
       "You should not swim after a big meal."
      ],
      "why": "Отрицание: should + not = *shouldn't*.",
      "wrong": [
       {
        "a": [
         "You don't should swim after a big meal."
        ],
        "why": "С модальным глаголом do не нужен: You shouldn't swim."
       },
       {
        "a": [
         "You shouldn't to swim after a big meal."
        ],
        "why": "После shouldn't — без to: shouldn't swim."
       }
      ],
      "other": "Схема: You shouldn't swim after a big meal."
     }
    },
    {
     "src": "It will rain tomorrow.",
     "task": "Сделай вопрос.",
     "answers": [
      "Will it rain tomorrow?"
     ],
     "why": "Вопрос: *will* вперёд — Will it rain tomorrow?",
     "wrong": [
      {
       "a": [
        "Does it will rain tomorrow?"
       ],
       "why": "С will do не нужен: Will it rain…?"
      },
      {
       "a": [
        "Will it rains tomorrow?"
       ],
       "why": "После will — глагол без -s: rain."
      }
     ],
     "other": "Схема: Will it rain tomorrow?",
     "retry": {
      "src": "The ambulance will arrive soon.",
      "task": "Сделай вопрос.",
      "answers": [
       "Will the ambulance arrive soon?"
      ],
      "why": "Вопрос: *will* вперёд — Will the ambulance arrive soon?",
      "wrong": [
       {
        "a": [
         "Does the ambulance will arrive soon?"
        ],
        "why": "С will do не нужен: Will the ambulance arrive…?"
       },
       {
        "a": [
         "Will the ambulance arrives soon?"
        ],
        "why": "После will — глагол без -s: arrive."
       }
      ],
      "other": "Схема: Will the ambulance arrive soon?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Курсы первой помощи",
   "hint": "Вопрос — модальный впереди, отрицание — not после него. Без do, без to, без -s.",
   "items": [
    {
     "names": [
      "Sam",
      "Ms Ford"
     ],
     "scene": "Сэм звонит в центр, где проходят курсы первой помощи.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! ___ anything to the first-aid course?",
       "opts": [
        {
         "t": "Should I bring",
         "ok": true,
         "why": "Вопрос: *should* впереди — Should I bring?"
        },
        {
         "t": "Do I should bring",
         "why": "С модальным глаголом do не нужен: Should I bring?"
        },
        {
         "t": "Should I to bring",
         "why": "После should — без to: Should I bring?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, you ___ anything. We have everything here.",
       "opts": [
        {
         "t": "needn't bring",
         "ok": true,
         "why": "Не нужно: *needn't* + глагол без to."
        },
        {
         "t": "needn't to bring",
         "why": "После needn't — без to: needn't bring."
        },
        {
         "t": "don't need bring",
         "why": "Можно don't need *to* bring или короче — *needn't bring*. Без to — только needn't."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. My friend Jack wants to come too. ___ too?",
       "opts": [
        {
         "t": "Can he come",
         "ok": true,
         "why": "Вопрос: *can* впереди — Can he come?"
        },
        {
         "t": "Does he can come",
         "why": "С модальным глаголом do не нужен: Can he come?"
        },
        {
         "t": "Can he comes",
         "why": "После can — глагол без -s: come."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, of course. But he ___ late — we start at nine sharp.",
       "opts": [
        {
         "t": "mustn't be",
         "ok": true,
         "why": "Нельзя: *mustn't* + глагол без to."
        },
        {
         "t": "mustn't to be",
         "why": "После mustn't — без to: mustn't be."
        },
        {
         "t": "doesn't must be",
         "why": "С модальным глаголом do не нужен: mustn't be."
        }
       ]
      }
     ],
     "why": "Модальный глагол не меняется: вопрос — он впереди, отрицание — not после него.",
     "retry": {
      "names": [
       "Ella",
       "Dad"
      ],
      "scene": "Элла и папа собираются в поход.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ a coat for the walk?",
        "opts": [
         {
          "t": "should I take",
          "ok": true,
          "why": "Вопрос: *should* впереди — should I take?"
         },
         {
          "t": "do I should take",
          "why": "С модальным глаголом do не нужен: should I take?"
         },
         {
          "t": "should I to take",
          "why": "После should — без to: should I take?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. It ___ later this afternoon.",
        "opts": [
         {
          "t": "might rain",
          "ok": true,
          "why": "*might* + глагол без to: might rain."
         },
         {
          "t": "mights rain",
          "why": "У модальных глаголов нет -s: might rain."
         },
         {
          "t": "might to rain",
          "why": "После might — без to: might rain."
         }
        ]
       },
       {
        "who": 0,
        "t": "And ___ the dog with us?",
        "opts": [
         {
          "t": "can we take",
          "ok": true,
          "why": "Вопрос: *can* впереди — can we take?"
         },
         {
          "t": "do we can take",
          "why": "С модальным глаголом do не нужен: can we take?"
         },
         {
          "t": "can we to take",
          "why": "После can — без to: can we take?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but we ___ him off the lead near the cliffs.",
        "opts": [
         {
          "t": "mustn't let",
          "ok": true,
          "why": "Нельзя: *mustn't* + глагол без to."
         },
         {
          "t": "don't must let",
          "why": "С модальным глаголом do не нужен: mustn't let."
         },
         {
          "t": "mustn't to let",
          "why": "После mustn't — без to: mustn't let."
         }
        ]
       }
      ],
      "why": "Модальный глагол не меняется: вопрос — он впереди, отрицание — not после него."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "У модального глагола нет -s. После модального — глагол без изменений: без -s, -ing, to.",
   "items": [
    {
     "s": "My brother cans run very fast.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "why": "У модальных глаголов нет -s, даже с he: *can*.",
     "wrong": [
      {
       "a": [
        "is can"
       ],
       "why": "Перед модальным глаголом is не ставят: can."
      }
     ],
     "pick": {
      "3": "*run* — верно: после can глагол без изменений. Ошибка раньше."
     },
     "retry": {
      "s": "She musts finish her homework before she goes out.",
      "bad": 1,
      "fix": [
       "must"
      ],
      "why": "У модальных глаголов нет -s, даже с she: *must*.",
      "wrong": [
       {
        "a": [
         "is must"
        ],
        "why": "Перед модальным глаголом is не ставят: must."
       }
      ],
      "pick": {
       "7": "*goes* — верно: she goes. Ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "You should seeing a doctor about your knee.",
     "bad": 2,
     "fix": [
      "see"
     ],
     "why": "После *should* — глагол без изменений: should *see*.",
     "wrong": [
      {
       "a": [
        "to see"
       ],
       "why": "После should — без to: see."
      },
      {
       "a": [
        "sees"
       ],
       "why": "После should — без -s: see."
      }
     ],
     "pick": {
      "1": "*should* — верно: это совет. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We must leaving now, or we'll miss the train.",
      "bad": 2,
      "fix": [
       "leave"
      ],
      "why": "После *must* — глагол без изменений: must *leave*.",
      "wrong": [
       {
        "a": [
         "to leave"
        ],
        "why": "После must — без to: leave."
       }
      ],
      "pick": {
       "1": "*must* — верно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "He can't swims in deep water.",
     "bad": 2,
     "fix": [
      "swim"
     ],
     "why": "После *can't* — глагол без -s: can't *swim*.",
     "wrong": [
      {
       "a": [
        "swimming"
       ],
       "why": "После can't — без -ing: swim."
      }
     ],
     "pick": {
      "1": "*can't* — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "She mustn't goes out alone at night.",
      "bad": 2,
      "fix": [
       "go"
      ],
      "why": "После *mustn't* — глагол без -s: mustn't *go*.",
      "wrong": [
       {
        "a": [
         "going"
        ],
        "why": "После mustn't — без -ing: go."
       }
      ],
      "pick": {
       "1": "*mustn't* — верно. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Правила с ошибками",
   "hint": "Проверь каждый модальный глагол: нет ли у него -s, а после него — to, -s или -ing.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "Safety rules at the pool. You musts take a shower before you swim. Children under eight can't to swim without an adult. You should walk, not run. Everyone must listening to the lifeguard.",
     "ok": [
      6,
      17,
      29
     ],
     "notes": {
      "23": "*should walk* — верно.",
      "16": "*can't* — верно, ошибка в слове после него."
     },
     "why": "Ошибки: *musts* → must, *can't to swim* → can't swim, *must listening* → must listen.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "Rules for the climbing centre. Every climber musts wear a helmet. You shouldn't climbing without a partner. Children can to use the small wall. You mustn't eat or drink near the wall.",
      "ok": [
       7,
       13,
       19
      ],
      "notes": {
       "25": "*mustn't eat* — верно.",
       "12": "*shouldn't* — верно, ошибка в слове после него."
      },
      "why": "Ошибки: *musts* → must, *shouldn't climbing* → shouldn't climb, *can to use* → can use."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Модальный глагол без -s; после него глагол без to и без окончаний; в вопросе и отрицании do не нужен.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "She can speak three languages.",
       "ok": true,
       "why": "Всё верно: can + глагол без to.",
       "brief": "can speak — верно."
      },
      {
       "s": "Does he can drive?",
       "ok": false,
       "why": "С модальным глаголом do не нужен: *Can he drive?*",
       "brief": "Нужно: Can he drive?"
      },
      {
       "s": "You shouldn't swim alone.",
       "ok": true,
       "why": "Всё верно: shouldn't + глагол.",
       "brief": "shouldn't swim — верно."
      },
      {
       "s": "We must to leave now.",
       "ok": false,
       "why": "После must — без to: *We must leave now.*",
       "brief": "Нужно: must leave."
      },
      {
       "s": "Will you help me?",
       "ok": true,
       "why": "Всё верно: will впереди — вопрос.",
       "brief": "Will you…? — верно."
      },
      {
       "s": "He mights come later.",
       "ok": false,
       "why": "У модальных глаголов нет -s: *He might come later.*",
       "brief": "Нужно: might."
      }
     ],
     "why": "Модальный глагол не меняется, после него — глагол без to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "May I open the window?",
        "ok": true,
        "why": "Всё верно: may впереди — вопрос.",
        "brief": "May I…? — верно."
       },
       {
        "s": "She musts be home by ten.",
        "ok": false,
        "why": "У модальных глаголов нет -s: *She must be home by ten.*",
        "brief": "Нужно: must."
       },
       {
        "s": "You needn't bring any food.",
        "ok": true,
        "why": "Всё верно: needn't + глагол без to.",
        "brief": "needn't bring — верно."
       },
       {
        "s": "Do we should call the police?",
        "ok": false,
        "why": "С модальным глаголом do не нужен: *Should we call the police?*",
        "brief": "Нужно: Should we call?"
       },
       {
        "s": "They won't be late.",
        "ok": true,
        "why": "Всё верно: won't + глагол.",
        "brief": "won't be — верно."
       },
       {
        "s": "I can't to find my keys.",
        "ok": false,
        "why": "После can't — без to: *I can't find my keys.*",
        "brief": "Нужно: can't find."
       }
      ],
      "why": "Модальный глагол не меняется, после него — глагол без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: модальный + кто + глагол. Отрицание: кто + модальный с not + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Можно мне пойти с тобой?",
     "words": [
      "Can",
      "I",
      "come",
      "with",
      "you"
     ],
     "extra": [
      "do"
     ],
     "answer": "Can I come with you?",
     "why": "Вопрос: *Can* впереди — Can I come…?",
     "extraWhy": {
      "do": "С модальным глаголом do не нужен."
     },
     "wrong": [
      {
       "a": "I can come with you?",
       "why": "В вопросе can встаёт вперёд: Can I come…?"
      }
     ],
     "other": "Начни с Can I…",
     "retry": {
      "ru": "Мне позвонить врачу?",
      "words": [
       "Should",
       "I",
       "call",
       "the",
       "doctor"
      ],
      "extra": [
       "do"
      ],
      "answer": "Should I call the doctor?",
      "why": "Вопрос: *Should* впереди — Should I call…?",
      "extraWhy": {
       "do": "С модальным глаголом do не нужен."
      },
      "wrong": [
       {
        "a": "I should call the doctor?",
        "why": "В вопросе should встаёт вперёд: Should I call…?"
       }
      ],
      "other": "Начни с Should I…"
     }
    },
    {
     "ru": "Тебе не нужно звонить в полицию.",
     "words": [
      "You",
      "needn't",
      "call",
      "the",
      "police"
     ],
     "extra": [
      "to"
     ],
     "answer": "You needn't call the police.",
     "why": "*needn't* + глагол без to.",
     "extraWhy": {
      "to": "После needn't — без to."
     },
     "wrong": [
      {
       "a": "Needn't you call the police.",
       "why": "Это не вопрос: You needn't call."
      }
     ],
     "other": "Начни с You needn't…",
     "retry": {
      "ru": "Здесь нельзя плавать.",
      "words": [
       "You",
       "mustn't",
       "swim",
       "here"
      ],
      "extra": [
       "to"
      ],
      "answer": "You mustn't swim here.",
      "why": "*mustn't* + глагол без to.",
      "extraWhy": {
       "to": "После mustn't — без to."
      },
      "wrong": [
       {
        "a": "Mustn't you swim here.",
        "why": "Это не вопрос: You mustn't swim."
       }
      ],
      "other": "Начни с You mustn't…"
     }
    }
   ]
  }
 ]
};
