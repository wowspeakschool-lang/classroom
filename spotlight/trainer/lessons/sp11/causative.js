/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "module": "Module 4 · Danger!",
 "topic": "Causative (have something done)",
 "title": "I had my arm X-rayed: have something done",
 "memo": {
  "rule": "*have + что + V3* — делаю *не сам*: это делает *кто-то другой* для меня (врач, мастер, парикмахер).",
  "table": {
   "head": [
    "",
    "Пример",
    "Кто делает"
   ],
   "rows": [
    [
     "{b:Сам}",
     "I {b:cut} my hair.\nЯ подстригся сам.",
     "я сам"
    ],
    [
     "{o:Не сам}",
     "I {o:had} my hair {p:cut}.\nМеня подстригли.",
     "парикмахер"
    ],
    [
     "{b:Сам}",
     "The doctor {b:X-rayed} my arm.\nВрач сделал рентген моей руки.",
     "врач"
    ],
    [
     "{o:Не сам}",
     "I {o:had} my arm {p:X-rayed}.\nМне сделали рентген руки.",
     "врач (для меня)"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как строить",
    "head": [
     "",
     "Сейчас, обычно",
     "Вчера, в прошлом"
    ],
    "rows": [
     [
      "{g:+}",
      "She {o:has} her eyes {p:tested}.\nЕй проверяют зрение.",
      "She {o:had} her eyes {p:tested}.\nЕй проверили зрение."
     ],
     [
      "{r:−}",
      "She {b:doesn't} {o:have} her eyes {p:tested}.\nЕй не проверяют зрение.",
      "She {b:didn't} {o:have} her eyes {p:tested}.\nЕй не проверили зрение."
     ],
     [
      "{p:?}",
      "{b:Does} she {o:have} her eyes {p:tested}?\nЕй проверяют зрение?",
      "{b:Did} she {o:have} her eyes {p:tested}?\nЕй проверили зрение?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I had cut my hair yesterday.",
    "good": "I had my hair cut yesterday.",
    "why": "Порядок: *have + что + V3*."
   },
   {
    "bad": "Did you had your arm X-rayed?",
    "good": "Did you have your arm X-rayed?",
    "why": "После *did, does* — просто *have*."
   },
   {
    "bad": "He hadn't his tooth taken out.",
    "good": "He didn't have his tooth taken out.",
    "why": "Отрицание — с *don't / doesn't / didn't*."
   }
  ],
  "remember": "*have* + {g:что} + {p:V3}. Вопрос и отрицание — с {b:do / does / did}: {b:Did} you {o:have} it {p:repaired}?",
  "note": "Сравни: I repaired my bike — починил *сам*. I had my bike repaired — мне его *починили* (в мастерской).",
  "examples": [
   {
    "en": "After the accident, I had my arm X-rayed.",
    "ru": "После аварии мне сделали рентген руки."
   },
   {
    "en": "Did you have the wound cleaned?",
    "ru": "Тебе обработали рану?"
   },
   {
    "en": "Grandad has his blood pressure checked every month.",
    "ru": "Дедушке каждый месяц измеряют давление."
   },
   {
    "en": "We had a new smoke alarm fitted last week.",
    "ru": "На прошлой неделе нам установили новый датчик дыма."
   },
   {
    "en": "They didn't have their car checked before the trip.",
    "ru": "Они не отдали машину на проверку перед поездкой."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Делает кто-то другой — *have + что + V3*. Вопрос и отрицание — с *do / does / did* и простым *have*.",
   "items": [
    {
     "q": "After the accident, Kate ___ at the hospital.",
     "opts": [
      {
       "t": "had her arm X-rayed",
       "ok": true,
       "why": "Рентген делал врач, а не Кейт: *had + her arm + X-rayed*."
      },
      {
       "t": "had X-rayed her arm",
       "why": "Порядок другой: сначала *что* (her arm), потом V3 — had her arm X-rayed."
      },
      {
       "t": "X-rayed her arm",
       "why": "Так выходит, что Кейт *сама* сделала рентген, как врач. Нужно had her arm X-rayed."
      }
     ],
     "retry": {
      "q": "Our smoke alarm wasn't working, so we called an electrician and ___.",
      "opts": [
       {
        "t": "had a new one fitted",
        "ok": true,
        "why": "Датчик ставил электрик: *had + a new one + fitted*."
       },
       {
        "t": "had fitted a new one",
        "why": "Порядок другой: сначала *что* (a new one), потом V3 — had a new one fitted."
       },
       {
        "t": "fitted a new one",
        "why": "Так выходит, что мы поставили датчик *сами*. А это сделал электрик: had a new one fitted."
       }
      ]
     }
    },
    {
     "q": "___ you have your eyes tested last month?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "Вопрос о прошлом — с *Did*, а дальше просто *have*."
      },
      {
       "t": "Had",
       "why": "В таком вопросе had вперёд не ставят. Вопрос строят с *Did*: Did you have…?"
      },
      {
       "t": "Do",
       "why": "*last month* — это прошлое: нужно *Did*."
      }
     ],
     "retry": {
      "q": "How often ___ your dad have his car checked?",
      "opts": [
       {
        "t": "does",
        "ok": true,
        "why": "Вопрос про «обычно» о he — с *does*, а дальше просто *have*."
       },
       {
        "t": "has",
        "why": "В таком вопросе has вперёд не ставят. Вопрос строят с *does*: does your dad have…?"
       },
       {
        "t": "do",
        "why": "your dad — это he, нужно *does*."
       }
      ]
     }
    },
    {
     "q": "Luckily, Ben ___ his leg put in plaster — it wasn't broken.",
     "opts": [
      {
       "t": "didn't have",
       "ok": true,
       "why": "Отрицание в прошлом — *didn't have*."
      },
      {
       "t": "hadn't",
       "why": "Так отрицание не строят. Нужно *didn't have*."
      },
      {
       "t": "didn't had",
       "why": "После didn't — просто *have*, без -ed."
      }
     ],
     "retry": {
      "q": "My grandma ___ her blood pressure checked very often — only once a year.",
      "opts": [
       {
        "t": "doesn't have",
        "ok": true,
        "why": "Отрицание про «обычно» о she — *doesn't have*."
       },
       {
        "t": "hasn't",
        "why": "Так отрицание не строят. Нужно *doesn't have*."
       },
       {
        "t": "don't have",
        "why": "grandma — это she, нужно *doesn't have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*have + что + V3*. В вопросе: *Did / Do* + кто + *have* + что + V3?",
   "items": [
    {
     "ru": "Мне сделали рентген руки.",
     "words": [
      "I",
      "had",
      "my",
      "arm",
      "X-rayed"
     ],
     "extra": [
      "X-ray"
     ],
     "extraWhy": {
      "X-ray": "После *have + что* — V3: *X-rayed*."
     },
     "answer": "I had my arm X-rayed.",
     "why": "Делал врач: had + my arm + *X-rayed*.",
     "other": "Начни с I had …",
     "wrong": [
      {
       "a": "I had X-rayed my arm.",
       "why": "Порядок: сначала *что* (my arm), потом V3: had my arm X-rayed."
      }
     ],
     "retry": {
      "ru": "Нам починили машину.",
      "words": [
       "We",
       "had",
       "our",
       "car",
       "repaired"
      ],
      "extra": [
       "repair"
      ],
      "extraWhy": {
       "repair": "После *have + что* — V3: *repaired*."
      },
      "answer": "We had our car repaired.",
      "why": "Чинил мастер: had + our car + *repaired*.",
      "other": "Начни с We had …",
      "wrong": [
       {
        "a": "We had repaired our car.",
        "why": "Порядок: сначала *что* (our car), потом V3: had our car repaired."
       }
      ]
     }
    },
    {
     "ru": "Тебе обработали рану?",
     "words": [
      "Did",
      "you",
      "have",
      "the",
      "wound",
      "cleaned"
     ],
     "extra": [
      "had"
     ],
     "extraWhy": {
      "had": "После *did* — просто *have*."
     },
     "answer": "Did you have the wound cleaned?",
     "why": "Вопрос: Did + you + *have* + the wound + *cleaned*?",
     "other": "Начни с Did you have …",
     "wrong": [
      {
       "a": "Did you have cleaned the wound?",
       "why": "Порядок: сначала *что* (the wound), потом V3: have the wound cleaned."
      }
     ],
     "retry": {
      "ru": "Тебе проверяют зрение каждый год?",
      "words": [
       "Do",
       "you",
       "have",
       "your",
       "eyes",
       "tested",
       "every",
       "year"
      ],
      "extra": [
       "has"
      ],
      "extraWhy": {
       "has": "После *do* — просто *have*."
      },
      "answer": "Do you have your eyes tested every year?",
      "why": "Вопрос: Do + you + *have* + your eyes + *tested*?",
      "other": "Начни с Do you have …",
      "wrong": [
       {
        "a": "Do you have tested your eyes every year?",
        "why": "Порядок: сначала *что* (your eyes), потом V3: have your eyes tested."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слова",
   "say": "Впиши слова из скобок в нужной форме.",
   "hint": "После *have + что* — V3. Вопрос и отрицание — с *do / does / did* и простым *have*.",
   "items": [
    {
     "q": "Tom broke his tooth, so he had it ___ (take) out by the dentist.",
     "answers": [
      "taken"
     ],
     "why": "После *have + что* — V3: take → *taken*.",
     "wrong": [
      {
       "a": [
        "took"
       ],
       "why": "*took* — Past Simple. После have + что нужна V3: *taken*."
      },
      {
       "a": [
        "take"
       ],
       "why": "После have + что нужна V3: *taken*."
      }
     ],
     "other": "have + что + V3.",
     "retry": {
      "q": "My phone screen cracked, so I had it ___ (replace).",
      "answers": [
       "replaced"
      ],
      "why": "После *have + что* — V3: *replaced*.",
      "wrong": [
       {
        "a": [
         "replace"
        ],
        "why": "После have + что нужна V3: *replaced*."
       },
       {
        "a": [
         "replacing"
        ],
        "why": "После have + что нужна V3, а не -ing: *replaced*."
       }
      ],
      "other": "have + что + V3."
     }
    },
    {
     "q": "___ (you/have) your hair cut yesterday? It looks great!",
     "answers": [
      "Did you have"
     ],
     "why": "Вопрос о прошлом: *Did you have* … cut?",
     "wrong": [
      {
       "a": [
        "Had you"
       ],
       "why": "Вопрос строят с *did*: *Did you have*."
      },
      {
       "a": [
        "Did you had"
       ],
       "why": "После did — просто *have*: *Did you have*."
      }
     ],
     "other": "Вопрос о прошлом — Did + you + have.",
     "retry": {
      "q": "___ (she/have) her blood pressure checked every month?",
      "answers": [
       "Does she have"
      ],
      "why": "Вопрос про «обычно» о she: *Does she have* … checked?",
      "wrong": [
       {
        "a": [
         "Has she"
        ],
        "why": "Вопрос строят с *does*: *Does she have*."
       },
       {
        "a": [
         "Does she has"
        ],
        "why": "После does — просто *have*: *Does she have*."
       }
      ],
      "other": "Вопрос про «обычно» — Does + she + have."
     }
    },
    {
     "q": "We ___ (not/have) the roof repaired last year, and now it's leaking.",
     "answers": [
      "didn't have",
      "did not have"
     ],
     "why": "Отрицание в прошлом: *didn't have* the roof repaired.",
     "wrong": [
      {
       "a": [
        "hadn't"
       ],
       "why": "Так отрицание не строят. Нужно *didn't have*."
      },
      {
       "a": [
        "didn't had"
       ],
       "why": "После didn't — просто *have*."
      }
     ],
     "other": "Отрицание в прошлом — didn't have.",
     "retry": {
      "q": "Max ___ (not/have) his bike checked very often, so it keeps breaking down.",
      "answers": [
       "doesn't have",
       "does not have"
      ],
      "why": "Отрицание про «обычно» о he: *doesn't have*.",
      "wrong": [
       {
        "a": [
         "hasn't"
        ],
        "why": "Так отрицание не строят. Нужно *doesn't have*."
       },
       {
        "a": [
         "don't have"
        ],
        "why": "Max — это he, нужно *doesn't have*."
       }
      ],
      "other": "Отрицание про «обычно» о he — doesn't have."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где это сделали?",
   "hint": "Подумай, кто это делает: парикмахер, стоматолог, врач, механик…",
   "items": [
    {
     "pairs": [
      {
       "l": "I had my hair cut",
       "r": "at the hairdresser's.",
       "why": "Стрижёт парикмахер — в парикмахерской."
      },
      {
       "l": "I had my teeth checked",
       "r": "at the dentist's.",
       "why": "Зубы проверяет стоматолог."
      },
      {
       "l": "I had my arm X-rayed",
       "r": "at the hospital.",
       "why": "Рентген делают в больнице."
      },
      {
       "l": "I had my car repaired",
       "r": "at the garage.",
       "why": "Машину чинят в автосервисе (garage)."
      },
      {
       "l": "I had my eyes tested",
       "r": "at the optician's.",
       "why": "Зрение проверяют в салоне оптики (optician's)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She had her nails painted",
        "r": "at the beauty salon.",
        "why": "Ногти красят в салоне красоты."
       },
       {
        "l": "She had her blood pressure checked",
        "r": "at the doctor's.",
        "why": "Давление измеряет врач."
       },
       {
        "l": "She had her bike fixed",
        "r": "at the bike shop.",
        "why": "Велосипед чинят в веломастерской."
       },
       {
        "l": "She had a tooth taken out",
        "r": "at the dentist's.",
        "why": "Зуб удаляет стоматолог."
       },
       {
        "l": "She had her coat cleaned",
        "r": "at the dry cleaner's.",
        "why": "Пальто чистят в химчистке."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Неудачный прыжок",
   "hint": "*have + что + V3*. Вопрос и отрицание — с *do / does / did* и простым *have*.",
   "items": [
    {
     "names": [
      "Ella",
      "Ryan"
     ],
     "scene": "Райан пришёл в школу с забинтованной рукой. Элла спрашивает, что случилось.",
     "lines": [
      {
       "who": 0,
       "t": "Ryan, what happened to your hand?"
      },
      {
       "who": 1,
       "t": "I fell off my skateboard yesterday, so I ___ at the hospital.",
       "opts": [
        {
         "t": "had my wrist X-rayed",
         "ok": true,
         "why": "Рентген делал врач: had + my wrist + X-rayed."
        },
        {
         "t": "X-rayed my wrist",
         "why": "Так выходит, что Райан *сам* сделал рентген. Нужно had my wrist X-rayed."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it broken? ___ you have it put in plaster?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "Вопрос о прошлом — с *Did*."
        },
        {
         "t": "Had",
         "why": "Вопрос строят с *did*: Did you have it put in plaster?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it isn't broken. I ___ it put in plaster — they just bandaged it.",
       "opts": [
        {
         "t": "didn't have",
         "ok": true,
         "why": "Отрицание в прошлом — *didn't have*."
        },
        {
         "t": "hadn't",
         "why": "Так отрицание не строят. Нужно *didn't have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's lucky! And do you ___ your skateboard checked?",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "После *do* — просто *have*."
        },
        {
         "t": "had",
         "why": "После *do* — просто *have*, без -ed."
        }
       ]
      },
      {
       "who": 1,
       "t": "Not really. But now I'm going to have the wheels ___.",
       "opts": [
        {
         "t": "changed",
         "ok": true,
         "why": "После *have + что* — V3: changed."
        },
        {
         "t": "change",
         "why": "После *have + что* — V3: changed."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. And wear a helmet next time!"
      }
     ],
     "why": "have + что + V3; Did you have…? — I didn't have…; после do — просто have.",
     "retry": {
      "names": [
       "Lucy",
       "Mum"
      ],
      "scene": "У Люси болит зуб. Мама решает записать её к стоматологу.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, my tooth really hurts!"
       },
       {
        "who": 1,
        "t": "Oh dear. When did you last have your teeth ___?",
        "opts": [
         {
          "t": "checked",
          "ok": true,
          "why": "После *have + что* — V3: checked."
         },
         {
          "t": "check",
          "why": "После *have + что* — V3: checked."
         }
        ]
       },
       {
        "who": 0,
        "t": "In May. I ___ one tooth filled then.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "Пломбу ставил стоматолог: *had* one tooth filled."
         },
         {
          "t": "did",
          "why": "Здесь нужен глагол *have*: I had one tooth filled."
         }
        ]
       },
       {
        "who": 1,
        "t": "And ___ you have your teeth cleaned too?",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Вопрос о прошлом — с *did*."
         },
         {
          "t": "had",
          "why": "Вопрос строят с *did*: did you have your teeth cleaned?"
         }
        ]
       },
       {
        "who": 0,
        "t": "No, I ___ them cleaned. There wasn't time.",
        "opts": [
         {
          "t": "didn't have",
          "ok": true,
          "why": "Отрицание в прошлом — *didn't have*."
         },
         {
          "t": "hadn't",
          "why": "Так отрицание не строят. Нужно *didn't have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, I'll phone the dentist now. We'll have your tooth ___ this week.",
        "opts": [
         {
          "t": "looked at",
          "ok": true,
          "why": "После *have + что* — V3: looked at."
         },
         {
          "t": "look at",
          "why": "После *have + что* — V3: looked at."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks, Mum."
       }
      ],
      "why": "have + что + V3; did you have…? — I didn't have…."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "hint": "*have + что + V3*. Вопрос: *Did / Does* + кто + *have*… Отрицание: *didn't / doesn't have*.",
   "items": [
    {
     "src": "A mechanic repaired our car.",
     "task": "Перепиши, начни так: We had …",
     "answers": [
      "We had our car repaired."
     ],
     "why": "Чинил механик: had + our car + *repaired*.",
     "wrong": [
      {
       "a": [
        "We had repaired our car."
       ],
       "why": "*had repaired* — «мы сами починили (раньше)». Порядок: had + *our car* + repaired."
      },
      {
       "a": [
        "We had our car repair."
       ],
       "why": "После have + что — V3: *repaired*."
      }
     ],
     "other": "Начни так: We had our car … и поставь V3.",
     "retry": {
      "src": "A nurse bandaged my knee.",
      "task": "Перепиши, начни так: I had …",
      "answers": [
       "I had my knee bandaged."
      ],
      "why": "Бинтовала медсестра: had + my knee + *bandaged*.",
      "wrong": [
       {
        "a": [
         "I had bandaged my knee."
        ],
        "why": "*had bandaged* — «я сам забинтовал (раньше)». Порядок: had + *my knee* + bandaged."
       },
       {
        "a": [
         "I had my knee bandage."
        ],
        "why": "После have + что — V3: *bandaged*."
       }
      ],
      "other": "Начни так: I had my knee … и поставь V3."
     }
    },
    {
     "src": "She had her eyes tested.",
     "task": "Задай вопрос, начни так: Did she …?",
     "answers": [
      "Did she have her eyes tested?"
     ],
     "why": "Вопрос о прошлом: *Did* she *have* her eyes tested?",
     "wrong": [
      {
       "a": [
        "Did she had her eyes tested?"
       ],
       "why": "После did — просто *have*."
      },
      {
       "a": [
        "Had she her eyes tested?"
       ],
       "why": "Так вопрос не строят. Нужно *Did she have…?*"
      }
     ],
     "other": "Начни так: Did she have … и дальше her eyes tested?",
     "retry": {
      "src": "He has his hair cut every month.",
      "task": "Задай вопрос, начни так: Does he …?",
      "answers": [
       "Does he have his hair cut every month?"
      ],
      "why": "Вопрос про «обычно»: *Does* he *have* his hair cut?",
      "wrong": [
       {
        "a": [
         "Does he has his hair cut every month?"
        ],
        "why": "После does — просто *have*."
       },
       {
        "a": [
         "Has he his hair cut every month?"
        ],
        "why": "Так вопрос не строят. Нужно *Does he have…?*"
       }
      ],
      "other": "Начни так: Does he have … и дальше his hair cut every month?"
     }
    },
    {
     "src": "They had the windows cleaned.",
     "task": "Сделай отрицание, начни так: They didn't …",
     "answers": [
      "They didn't have the windows cleaned.",
      "They did not have the windows cleaned."
     ],
     "why": "Отрицание в прошлом: *didn't have* the windows cleaned.",
     "wrong": [
      {
       "a": [
        "They didn't had the windows cleaned."
       ],
       "why": "После didn't — просто *have*."
      },
      {
       "a": [
        "They hadn't the windows cleaned."
       ],
       "why": "Так отрицание не строят. Нужно *didn't have*."
      }
     ],
     "other": "Начни так: They didn't have … и дальше the windows cleaned.",
     "retry": {
      "src": "Lily has her nails painted at the salon.",
      "task": "Сделай отрицание, начни так: Lily doesn't …",
      "answers": [
       "Lily doesn't have her nails painted at the salon.",
       "Lily does not have her nails painted at the salon."
      ],
      "why": "Отрицание про «обычно»: *doesn't have* her nails painted.",
      "wrong": [
       {
        "a": [
         "Lily doesn't has her nails painted at the salon."
        ],
        "why": "После doesn't — просто *have*."
       },
       {
        "a": [
         "Lily hasn't her nails painted at the salon."
        ],
        "why": "Так отрицание не строят. Нужно *doesn't have*."
       }
      ],
      "other": "Начни так: Lily doesn't have … и дальше her nails painted at the salon."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*have + что + V3* — делает кто-то другой. Вопрос и отрицание — с do / does / did и простым have.",
   "items": [
    {
     "q": "В четырёх фразах человек делает это *не сам* — за него это делает кто-то другой. Какая лишняя?",
     "cards": [
      {
       "t": "I cut my hair.",
       "ok": true,
       "why": "*I cut my hair* — подстригся *сам*. Поэтому лишняя."
      },
      {
       "t": "I had my hair cut.",
       "why": "*had my hair cut* — подстриг парикмахер."
      },
      {
       "t": "She had her arm X-rayed.",
       "why": "*had her arm X-rayed* — рентген сделал врач."
      },
      {
       "t": "We had the car washed.",
       "why": "*had the car washed* — машину помыли на мойке."
      },
      {
       "t": "He had his photo taken.",
       "why": "*had his photo taken* — сфотографировал фотограф."
      }
     ],
     "why": "have + что + V3 — делает кто-то другой; без have — сам.",
     "retry": {
      "q": "Четыре фразы построены верно. Какая лишняя — с ошибкой?",
      "cards": [
       {
        "t": "Did you had your bike fixed?",
        "ok": true,
        "why": "После *did* — просто *have*: Did you have your bike fixed? Поэтому лишняя."
       },
       {
        "t": "Did you have your bike fixed?",
        "why": "Did + have + что + V3 — верно."
       },
       {
        "t": "I didn't have my bike fixed.",
        "why": "didn't have + что + V3 — верно."
       },
       {
        "t": "Does she have her car washed?",
        "why": "Does + have + что + V3 — верно."
       },
       {
        "t": "She doesn't have her car washed.",
        "why": "doesn't have + что + V3 — верно."
       }
      ],
      "why": "После do / does / did / didn't / doesn't — просто have."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Порядок: *have + что + V3*. После *do / does / did* — простое *have*.",
   "items": [
    {
     "q": "Правильно ли построено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I had my eyes tested yesterday.",
       "ok": true,
       "why": "Всё верно: had + my eyes + tested.",
       "brief": "have + что + V3."
      },
      {
       "s": "I had tested my eyes yesterday.",
       "ok": false,
       "why": "Порядок: had + *my eyes* + tested — I had my eyes tested.",
       "brief": "Сначала что, потом V3."
      },
      {
       "s": "Did you have your tooth taken out?",
       "ok": true,
       "why": "Всё верно: Did + you + have + your tooth + taken out.",
       "brief": "Did … have — верно."
      },
      {
       "s": "She doesn't have her hair cut very often.",
       "ok": true,
       "why": "Всё верно: doesn't have + her hair + cut.",
       "brief": "doesn't have — верно."
      },
      {
       "s": "Did he had his arm X-rayed?",
       "ok": false,
       "why": "После did — просто *have*: Did he have his arm X-rayed?",
       "brief": "После did — have."
      },
      {
       "s": "We haven't our house painted every year.",
       "ok": false,
       "why": "Отрицание — с *don't*: We *don't have* our house painted every year.",
       "brief": "Отрицание — don't have."
      }
     ],
     "why": "have + что + V3; вопрос и отрицание — do / does / did + have.",
     "retry": {
      "q": "Правильно ли построено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Mark had his leg put in plaster.",
        "ok": true,
        "why": "Всё верно: had + his leg + put in plaster.",
        "brief": "have + что + V3."
       },
       {
        "s": "Mark had put his leg in plaster.",
        "ok": false,
        "why": "Порядок: had + *his leg* + put — Mark had his leg put in plaster.",
        "brief": "Сначала что, потом V3."
       },
       {
        "s": "Does your mum have her car checked every year?",
        "ok": true,
        "why": "Всё верно: Does + your mum + have + her car + checked.",
        "brief": "Does … have — верно."
       },
       {
        "s": "I didn't have my phone repaired — it was too expensive.",
        "ok": true,
        "why": "Всё верно: didn't have + my phone + repaired.",
        "brief": "didn't have — верно."
       },
       {
        "s": "Did you have your bike repair?",
        "ok": false,
        "why": "После have + что — V3: your bike *repaired*.",
        "brief": "Нужна V3."
       },
       {
        "s": "My dad hasn't his car washed very often.",
        "ok": false,
        "why": "Отрицание — с *doesn't*: My dad *doesn't have* his car washed.",
        "brief": "Отрицание — doesn't have."
       }
      ],
      "why": "have + что + V3; вопрос и отрицание — do / does / did + have."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сам или не сам?",
   "hint": "*had + что + V3* — сделал кто-то другой для человека. Без had — сделал тот, кто назван.",
   "items": [
    {
     "task": "Нажми на глаголы (V3), которые показывают: дело для Сэма сделал *кто-то другой*.",
     "text": "Last week Sam fell off his bike. At the hospital he had his leg X-rayed. A nurse cleaned the cut, and he had his knee bandaged. Then Sam called his dad. The next day he had his bike repaired at the shop.",
     "ok": [
      14,
      25,
      38
     ],
     "notes": {
      "17": "*A nurse cleaned the cut* — медсестра сделала это сама, обычное предложение без have.",
      "28": "*Sam called* — Сэм позвонил сам."
     },
     "why": "had his leg *X-rayed*, had his knee *bandaged*, had his bike *repaired* — это сделали для Сэма другие люди.",
     "retry": {
      "task": "Нажми на глаголы (V3), которые показывают: дело для семьи сделал *кто-то другой*.",
      "text": "Mia's family moved into an old house. They had the walls painted and the windows replaced. Mia decorated her own room. Her dad fixed the door himself. Then they had a new smoke alarm fitted.",
      "ok": [
       11,
       15,
       34
      ],
      "notes": {
       "17": "*Mia decorated* — Мия оформила комнату сама.",
       "23": "*Her dad fixed the door himself* — папа починил сам."
      },
      "why": "had the walls *painted* and the windows *replaced*, had a smoke alarm *fitted* — это сделали мастера."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *do / does / did* — простое *have*. После *have + что* — V3.",
   "items": [
    {
     "s": "Did you had your car checked before the trip?",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После *did* — просто *have*: Did you have…?",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После did — *have*, без -s."
      }
     ],
     "pick": {
      "0": "*Did* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Does she has her nails done every week?",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После *does* — просто *have*: Does she have…?",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После does — *have*, без -ed."
       }
      ],
      "pick": {
       "0": "*Does* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "We had our new sofa deliver yesterday.",
     "bad": 5,
     "fix": [
      "delivered"
     ],
     "why": "После *have + что* — V3: *delivered*.",
     "wrong": [
      {
       "a": [
        "delivering"
       ],
       "why": "После have + что — V3, а не -ing: *delivered*."
      }
     ],
     "pick": {
      "1": "*had* на месте. Ошибка в форме глагола в конце."
     },
     "retry": {
      "s": "I had my tooth take out last week.",
      "bad": 4,
      "fix": [
       "taken"
      ],
      "why": "После *have + что* — V3: take → *taken*.",
      "wrong": [
       {
        "a": [
         "took"
        ],
        "why": "*took* — Past Simple. Нужна V3: *taken*."
       }
      ],
      "pick": {
       "1": "*had* на месте. Ошибка в форме глагола после my tooth."
      }
     }
    }
   ]
  }
 ],
 "id": "sp11-causative",
 "grade": 11,
 "group": "10+"
};
