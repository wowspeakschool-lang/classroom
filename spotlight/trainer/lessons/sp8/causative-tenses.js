/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-causative-tenses",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Causative (have something done)",
 "title": "have something done в разных временах: I've had my phone fixed; need to have it done",
 "memo": {
  "rule": "В *have something done* по временам меняется *только have* — как обычный глагол. А {p:что} + {o:V3} стоят на своём месте.",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*сейчас, в процессе*",
     "She {b:is having} {p:her room} {o:painted}.\nЕй сейчас красят комнату."
    ],
    [
     "*в момент в прошлом*",
     "We {b:were having} {p:our car} {o:repaired} when you called.\nНам чинили машину, когда ты позвонил."
    ],
    [
     "*уже (результат)*",
     "I {b:have had} {p:my phone} {o:fixed}.\nМне (уже) починили телефон."
    ],
    [
     "*раньше другого события*",
     "He {b:had had} {p:his hair} {o:cut} before the party.\nОн подстригся ещё до вечеринки."
    ],
    [
     "*в будущем*",
     "I {b:will have} {p:my eyes} {o:tested} next week.\nНа следующей неделе мне проверят зрение."
    ]
   ]
  },
  "tables": [
   {
    "title": "После другого глагола и после should, must, can",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*need, want* + {b:to have}",
      "I need {b:to have} {p:my bike} {o:repaired}.\nМне нужно отдать велосипед в ремонт."
     ],
     [
      "*like, enjoy* + {b:having}",
      "She likes {b:having} {p:her nails} {o:done}.\nЕй нравится делать маникюр в салоне."
     ],
     [
      "*should, must, can* + {b:have}",
      "You should {b:have} {p:your teeth} {o:checked}.\nТебе стоит проверить зубы."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I need have my bike repaired.",
    "good": "I need to have my bike repaired.",
    "why": "После need, want — *to have*."
   },
   {
    "bad": "You should to have your teeth checked.",
    "good": "You should have your teeth checked.",
    "why": "После should, must, can — have *без to*."
   },
   {
    "bad": "She is having painted her room.",
    "good": "She is having her room painted.",
    "why": "Порядок не меняется: have + *что* + V3."
   }
  ],
  "remember": "Время показывает {b:have}: {b:is having}, {b:has had}, {b:will have}. Порядок всегда: {b:have} + {p:что} + {o:V3}.",
  "note": "*had had* — не ошибка: первое had показывает время, второе — сам глагол have. Бывает и has been having: She has been having her hair done for two hours — ей уже два часа делают причёску.",
  "examples": [
   {
    "en": "Kate is having her hair cut right now.",
    "ru": "Кейт сейчас стригут."
   },
   {
    "en": "We've just had our kitchen painted.",
    "ru": "Нам только что покрасили кухню."
   },
   {
    "en": "I'll have my photo taken tomorrow.",
    "ru": "Завтра меня сфотографируют."
   },
   {
    "en": "You must have your eyes tested.",
    "ru": "Тебе обязательно нужно проверить зрение."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини перевод и предложение",
   "hint": "сейчас — *is/am having*; уже — *have had*; завтра — *will have*; нужно — *need to have*; вчера — *had*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Мне сейчас чинят телефон.",
       "r": "I'm having my phone repaired.",
       "why": "Сейчас, в процессе: *am having*."
      },
      {
       "l": "Мне уже починили телефон.",
       "r": "I've had my phone repaired.",
       "why": "Уже, результат: *have had*."
      },
      {
       "l": "Мне починят телефон завтра.",
       "r": "I'll have my phone repaired tomorrow.",
       "why": "В будущем: *will have*."
      },
      {
       "l": "Мне нужно отдать телефон в ремонт.",
       "r": "I need to have my phone repaired.",
       "why": "После need — *to have*."
      },
      {
       "l": "Мне починили телефон вчера.",
       "r": "I had my phone repaired yesterday.",
       "why": "Вчера — прошлое: *had*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ему сейчас делают стрижку.",
        "r": "He's having his hair cut.",
        "why": "Сейчас, в процессе: *is having*."
       },
       {
        "l": "Его уже подстригли.",
        "r": "He's had his hair cut.",
        "why": "Уже, результат: *has had*."
       },
       {
        "l": "Его подстригут в субботу.",
        "r": "He'll have his hair cut on Saturday.",
        "why": "В будущем: *will have*."
       },
       {
        "l": "Ему стоит подстричься.",
        "r": "He should have his hair cut.",
        "why": "После should — *have* без to."
       },
       {
        "l": "Ему нравится стричься в салоне.",
        "r": "He likes having his hair cut.",
        "why": "После like — *having*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши have + что + V3 в нужном времени",
   "hint": "Смотри на слова-подсказки: Look!, right now — *is having*; just, already — *have had*; tomorrow, next week — *will have*.",
   "items": [
    {
     "q": "Look! Grandma ___ (her photo / take).",
     "answers": [
      "is having her photo taken"
     ],
     "why": "*Look!* — прямо сейчас: *is having* + her photo + *taken*.",
     "wrong": [
      {
       "a": [
        "has her photo taken"
       ],
       "why": "*Look!* — это происходит сейчас: нужно *is having*."
      },
      {
       "a": [
        "is having taken her photo"
       ],
       "why": "Порядок: is having + *her photo* + taken."
      },
      {
       "a": [
        "is having her photo take",
        "is having her photo took"
       ],
       "why": "После «что» — третья форма: take – took – *taken*."
      }
     ],
     "other": "is having + her photo + третья форма take.",
     "retry": {
      "q": "Sorry, Mum can't come to the phone. She ___ (her nails / do).",
      "answers": [
       "is having her nails done"
      ],
      "why": "Сейчас, в процессе: *is having* + her nails + *done*.",
      "wrong": [
       {
        "a": [
         "has her nails done"
        ],
        "why": "Мама занята прямо сейчас — нужно *is having*."
       },
       {
        "a": [
         "is having done her nails"
        ],
        "why": "Порядок: is having + *her nails* + done."
       },
       {
        "a": [
         "is having her nails do",
         "is having her nails did"
        ],
        "why": "После «что» — третья форма: do – did – *done*."
       }
      ],
      "other": "is having + her nails + третья форма do."
     }
    },
    {
     "q": "We've just ___ (our kitchen / paint). Doesn't it look great?",
     "answers": [
      "had our kitchen painted"
     ],
     "why": "*We've just* — Present Perfect: have + *had* + our kitchen + *painted*.",
     "wrong": [
      {
       "a": [
        "have our kitchen painted",
        "having our kitchen painted"
       ],
       "why": "После *We've* нужна третья форма have — *had*."
      },
      {
       "a": [
        "painted our kitchen"
       ],
       "why": "Так выходит, что вы красили сами. А красили мастера: *had our kitchen painted*."
      },
      {
       "a": [
        "had painted our kitchen"
       ],
       "why": "Порядок: had + *our kitchen* + painted."
      }
     ],
     "other": "had + our kitchen + третья форма paint.",
     "retry": {
      "q": "Dad has just ___ (the car / wash). It's shining!",
      "answers": [
       "had the car washed"
      ],
      "why": "*has just* — Present Perfect: has + *had* + the car + *washed*.",
      "wrong": [
       {
        "a": [
         "have the car washed",
         "having the car washed"
        ],
        "why": "После *has* нужна третья форма have — *had*."
       },
       {
        "a": [
         "washed the car"
        ],
        "why": "Так выходит, что папа мыл сам. А мыли на мойке: *had the car washed*."
       },
       {
        "a": [
         "had washed the car"
        ],
        "why": "Порядок: had + *the car* + washed."
       }
      ],
      "other": "had + the car + третья форма wash."
     }
    },
    {
     "q": "I ___ (my eyes / test) next Monday.",
     "answers": [
      "will have my eyes tested",
      "am having my eyes tested"
     ],
     "why": "*next Monday* — будущее: *will have* (или am having — уже договорились) + my eyes + *tested*.",
     "wrong": [
      {
       "a": [
        "had my eyes tested",
        "have had my eyes tested"
       ],
       "why": "*next Monday* — это ещё впереди. Нужно *will have*."
      },
      {
       "a": [
        "will have tested my eyes"
       ],
       "why": "Порядок: will have + *my eyes* + tested."
      }
     ],
     "other": "will have + my eyes + третья форма test.",
     "retry": {
      "q": "Mum ___ (her coat / clean) tomorrow.",
      "answers": [
       "will have her coat cleaned",
       "is having her coat cleaned"
      ],
      "why": "*tomorrow* — будущее: *will have* (или is having — уже договорилась) + her coat + *cleaned*.",
      "wrong": [
       {
        "a": [
         "had her coat cleaned",
         "has had her coat cleaned"
        ],
        "why": "*tomorrow* — это ещё впереди. Нужно *will have*."
       },
       {
        "a": [
         "will have cleaned her coat"
        ],
        "why": "Порядок: will have + *her coat* + cleaned."
       }
      ],
      "other": "will have + her coat + третья форма clean."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Готовимся к свадьбе",
   "hint": "После *have/has* (уже) — had; сейчас или по договорённости — *am having*; после need — *to have*; после should — *have*.",
   "items": [
    {
     "names": [
      "Ann",
      "Kate"
     ],
     "scene": "Подруги обсуждают, как Кейт готовится к свадьбе сестры.",
     "lines": [
      {
       "who": 0,
       "t": "Are you ready for your sister's wedding on Saturday?"
      },
      {
       "who": 1,
       "t": "Almost! I've already ___ my dress shortened.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "*I've already had* — Present Perfect: have + третья форма have — *had*."
        },
        {
         "t": "having",
         "why": "После *I've* нужна третья форма: *had*."
        },
        {
         "t": "have",
         "why": "После *I've* нужна третья форма: *had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your hair?"
      },
      {
       "who": 1,
       "t": "I ___ it done on Saturday morning.",
       "opts": [
        {
         "t": "am having",
         "ok": true,
         "why": "Уже договорилась на субботу: *am having it done*."
        },
        {
         "t": "having",
         "why": "Без *am* не получится: *am having*."
        },
        {
         "t": "have had",
         "why": "*have had* — «уже сделали». Но суббота ещё впереди: *am having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Your shoes look a bit old, you know."
      },
      {
       "who": 1,
       "t": "I know. I need ___ them cleaned.",
       "opts": [
        {
         "t": "to have",
         "ok": true,
         "why": "После *need* — *to have*."
        },
        {
         "t": "have",
         "why": "После *need* нужно *to have*."
        },
        {
         "t": "having",
         "why": "После *need* нужно *to have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You should ___ your nails done too!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "После *should* — *have* без to."
        },
        {
         "t": "to have",
         "why": "После *should* to не ставят: *should have*."
        },
        {
         "t": "having",
         "why": "После *should* — просто *have*."
        }
       ]
      }
     ],
     "why": "I've already had — уже; I'm having — договорились; need to have — после need; should have — после should.",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Семья Бена переезжает в новую квартиру.",
      "lines": [
       {
        "who": 1,
        "t": "Our new flat is nearly ready. We've ___ the walls painted.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "*We've had* — Present Perfect: have + *had*."
         },
         {
          "t": "having",
          "why": "После *We've* нужна третья форма: *had*."
         },
         {
          "t": "have",
          "why": "После *We've* нужна третья форма: *had*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the kitchen?"
       },
       {
        "who": 1,
        "t": "We ___ new cupboards fitted next week.",
        "opts": [
         {
          "t": "are having",
          "ok": true,
          "why": "Договорились на следующую неделю: *are having*."
         },
         {
          "t": "having",
          "why": "Без *are* не получится: *are having*."
         },
         {
          "t": "have had",
          "why": "*have had* — «уже сделали». Но next week ещё впереди: *are having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I ___ my room painted blue?",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "После *can* — *have* без to."
         },
         {
          "t": "to have",
          "why": "После *can* to не ставят: *can have*."
         },
         {
          "t": "having",
          "why": "После *can* — просто *have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe. But first I want ___ the windows cleaned.",
        "opts": [
         {
          "t": "to have",
          "ok": true,
          "why": "После *want* — *to have*."
         },
         {
          "t": "have",
          "why": "После *want* нужно *to have*."
         },
         {
          "t": "having",
          "why": "После *want* нужно *to have*."
         }
        ]
       }
      ],
      "why": "We've had — уже; are having — договорились; can have — после can; want to have — после want."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какая форма have нужна?",
   "hint": "need, want → *to have*; like, enjoy → *having*; should, must, can → *have* без to.",
   "items": [
    {
     "cols": [
      "to have",
      "having",
      "have"
     ],
     "why": "need/want + to have; like/enjoy + having; should/must/can + have.",
     "cards": [
      {
       "t": "I need ___ my bike repaired.",
       "c": 0,
       "why": "После *need* — *to have*."
      },
      {
       "t": "We want ___ our house painted.",
       "c": 0,
       "why": "После *want* — *to have*."
      },
      {
       "t": "She enjoys ___ her nails done.",
       "c": 1,
       "why": "После *enjoy* — *having*."
      },
      {
       "t": "He likes ___ his car washed.",
       "c": 1,
       "why": "После *like* — *having*."
      },
      {
       "t": "You must ___ your eyes tested.",
       "c": 2,
       "why": "После *must* — *have* без to."
      },
      {
       "t": "You should ___ your hair cut.",
       "c": 2,
       "why": "После *should* — *have* без to."
      }
     ],
     "retry": {
      "cols": [
       "to have",
       "having",
       "have"
      ],
      "why": "need/want + to have; like/enjoy + having; should/must/can + have.",
      "cards": [
       {
        "t": "Mum wants ___ her dress shortened.",
        "c": 0,
        "why": "После *want* — *to have*."
       },
       {
        "t": "I need ___ my teeth checked.",
        "c": 0,
        "why": "После *need* — *to have*."
       },
       {
        "t": "Kate loves ___ her hair done.",
        "c": 1,
        "why": "После *love* — *having*."
       },
       {
        "t": "Dad enjoys ___ his shoes polished.",
        "c": 1,
        "why": "После *enjoy* — *having*."
       },
       {
        "t": "You can ___ your photo taken here.",
        "c": 2,
        "why": "После *can* — *have* без to."
       },
       {
        "t": "We should ___ the windows cleaned.",
        "c": 2,
        "why": "После *should* — *have* без to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После need, want — *to have*; после should, must, can — *have*; сейчас — *is having*; после has/have (уже) — *had*.",
   "items": [
    {
     "s": "I need have my phone repaired.",
     "bad": 2,
     "fix": [
      "to have"
     ],
     "why": "После *need* — *to have*.",
     "wrong": [
      {
       "a": [
        "having",
        "had"
       ],
       "why": "После *need* — *to have*."
      }
     ],
     "retry": {
      "s": "We want have our flat cleaned.",
      "bad": 2,
      "fix": [
       "to have"
      ],
      "why": "После *want* — *to have*.",
      "wrong": [
       {
        "a": [
         "having",
         "had"
        ],
        "why": "После *want* — *to have*."
       }
      ]
     }
    },
    {
     "s": "You must having your teeth checked.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После *must* — *have* без to.",
     "wrong": [
      {
       "a": [
        "to have",
        "had"
       ],
       "why": "После *must* — просто *have*."
      }
     ],
     "retry": {
      "s": "You should having your eyes tested.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После *should* — *have* без to.",
      "wrong": [
       {
        "a": [
         "to have",
         "had"
        ],
        "why": "После *should* — просто *have*."
       }
      ]
     }
    },
    {
     "s": "Look! Tom is have his car washed.",
     "bad": 3,
     "fix": [
      "having"
     ],
     "why": "Сейчас, в процессе: *is having*.",
     "wrong": [
      {
       "a": [
        "had",
        "has"
       ],
       "why": "После *is* нужна форма на -ing: *having*."
      }
     ],
     "retry": {
      "s": "Mum is have her hair dyed at the moment.",
      "bad": 2,
      "fix": [
       "having"
      ],
      "why": "Сейчас, в процессе: *is having*.",
      "wrong": [
       {
        "a": [
         "had",
         "has"
        ],
        "why": "После *is* нужна форма на -ing: *having*."
       }
      ]
     }
    },
    {
     "s": "I've just have my photo taken.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "*I've just* — Present Perfect: после have нужна третья форма — *had*.",
     "wrong": [
      {
       "a": [
        "having",
        "has"
       ],
       "why": "После *I've* нужна третья форма have — *had*."
      }
     ],
     "retry": {
      "s": "She has just have her ears pierced.",
      "bad": 3,
      "fix": [
       "had"
      ],
      "why": "*has just* — Present Perfect: после has нужна третья форма — *had*.",
      "wrong": [
       {
        "a": [
         "having",
         "has"
        ],
        "why": "После *has* нужна третья форма have — *had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери время",
   "hint": "Right now, at the moment — *is having*; когда что-то случилось в прошлом (when …) — *was having*; раньше другого события в прошлом (before …, by the time …) — *had had*.",
   "items": [
    {
     "q": "Right now Dad ___ the car repaired.",
     "opts": [
      {
       "t": "is having",
       "ok": true,
       "why": "*Right now* — в процессе: *is having*."
      },
      {
       "t": "has had",
       "why": "*has had* — «уже починили». А *right now* — сейчас, в процессе."
      },
      {
       "t": "had",
       "why": "*had* — прошлое. А *right now* — сейчас."
      }
     ],
     "retry": {
      "q": "At the moment Kate ___ her ears pierced.",
      "opts": [
       {
        "t": "is having",
        "ok": true,
        "why": "*At the moment* — в процессе: *is having*."
       },
       {
        "t": "has had",
        "why": "*has had* — «уже прокололи». А *at the moment* — сейчас, в процессе."
       },
       {
        "t": "had",
        "why": "*had* — прошлое. А *at the moment* — сейчас."
       }
      ]
     }
    },
    {
     "q": "When I called, Mum ___ her hair done.",
     "opts": [
      {
       "t": "was having",
       "ok": true,
       "why": "В момент звонка в прошлом это было в процессе: *was having*."
      },
      {
       "t": "is having",
       "why": "*is having* — сейчас. А звонок был в прошлом: *was having*."
      },
      {
       "t": "has had",
       "why": "*has had* — «уже сделали», про сейчас. Нужно прошлое в процессе: *was having*."
      }
     ],
     "retry": {
      "q": "When you saw me, I ___ my photo taken.",
      "opts": [
       {
        "t": "was having",
        "ok": true,
        "why": "В тот момент в прошлом это было в процессе: *was having*."
       },
       {
        "t": "am having",
        "why": "*am having* — сейчас. А ты видел меня в прошлом: *was having*."
       },
       {
        "t": "have had",
        "why": "*have had* — «уже сделали», про сейчас. Нужно прошлое в процессе: *was having*."
       }
      ]
     }
    },
    {
     "q": "We ___ our roof repaired before the storm came.",
     "opts": [
      {
       "t": "had had",
       "ok": true,
       "why": "Раньше другого события в прошлом (before the storm came): *had had*."
      },
      {
       "t": "have had",
       "why": "*have had* — про сейчас. А здесь всё в прошлом, раньше бури: *had had*."
      },
      {
       "t": "are having",
       "why": "*are having* — сейчас. А буря была в прошлом."
      }
     ],
     "retry": {
      "q": "By the time the guests arrived, we ___ the house cleaned.",
      "opts": [
       {
        "t": "had had",
        "ok": true,
        "why": "Раньше другого события в прошлом (by the time the guests arrived): *had had*."
       },
       {
        "t": "have had",
        "why": "*have had* — про сейчас. А гости пришли в прошлом: *had had*."
       },
       {
        "t": "are having",
        "why": "*are having* — сейчас. А гости пришли в прошлом."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи в другом времени",
   "hint": "Меняй только *have*: am/is having, have/has had, will have. Что + V3 остаются на месте.",
   "items": [
    {
     "src": "I had my hair cut.",
     "task": "Скажи, что это происходит *прямо сейчас*. Начни с *I'm…*",
     "answers": [
      "I'm having my hair cut.",
      "I am having my hair cut."
     ],
     "why": "Сейчас, в процессе: *I'm having my hair cut.*",
     "wrong": [
      {
       "a": [
        "I'm having cut my hair.",
        "I am having cut my hair."
       ],
       "why": "Порядок: having + *my hair* + cut."
      },
      {
       "a": [
        "I'm have my hair cut.",
        "I am have my hair cut."
       ],
       "why": "После am — форма на -ing: *having*."
      }
     ],
     "other": "I'm + having + my hair + cut.",
     "retry": {
      "src": "Tom had his photo taken.",
      "task": "Скажи, что это происходит *прямо сейчас*. Начни с *Tom is…*",
      "answers": [
       "Tom is having his photo taken."
      ],
      "why": "Сейчас, в процессе: *Tom is having his photo taken.*",
      "wrong": [
       {
        "a": [
         "Tom is having taken his photo."
        ],
        "why": "Порядок: having + *his photo* + taken."
       },
       {
        "a": [
         "Tom is have his photo taken."
        ],
        "why": "После is — форма на -ing: *having*."
       }
      ],
      "other": "Tom is + having + his photo + taken."
     }
    },
    {
     "src": "She has her nails done.",
     "task": "Скажи про будущее. Начни с *Tomorrow she…*",
     "answers": [
      "Tomorrow she will have her nails done.",
      "Tomorrow she'll have her nails done.",
      "Tomorrow she is having her nails done.",
      "Tomorrow she's having her nails done."
     ],
     "why": "Будущее: *will have* (или is having — уже договорилась).",
     "wrong": [
      {
       "a": [
        "Tomorrow she will has her nails done."
       ],
       "why": "После will — *have*, без -s."
      },
      {
       "a": [
        "Tomorrow she will have done her nails."
       ],
       "why": "Порядок: will have + *her nails* + done."
      }
     ],
     "other": "Tomorrow she + will have + her nails + done.",
     "retry": {
      "src": "I have my eyes tested.",
      "task": "Скажи про будущее. Начни с *Next week I…*",
      "answers": [
       "Next week I will have my eyes tested.",
       "Next week I'll have my eyes tested.",
       "Next week I am having my eyes tested.",
       "Next week I'm having my eyes tested."
      ],
      "why": "Будущее: *will have* (или am having — уже договорился).",
      "wrong": [
       {
        "a": [
         "Next week I had my eyes tested."
        ],
        "why": "*Next week* — будущее, нужно *will have*."
       },
       {
        "a": [
         "Next week I will have tested my eyes."
        ],
        "why": "Порядок: will have + *my eyes* + tested."
       }
      ],
      "other": "Next week I + will have + my eyes + tested."
     }
    },
    {
     "src": "We had our car washed.",
     "task": "Скажи, что это *уже* сделано. Начни с *We've…*",
     "answers": [
      "We've had our car washed.",
      "We have had our car washed."
     ],
     "why": "Уже, результат: *We've had our car washed.*",
     "wrong": [
      {
       "a": [
        "We've have our car washed.",
        "We have have our car washed."
       ],
       "why": "После *We've* нужна третья форма have — *had*."
      },
      {
       "a": [
        "We've had washed our car."
       ],
       "why": "Порядок: had + *our car* + washed."
      }
     ],
     "other": "We've + had + our car + washed.",
     "retry": {
      "src": "They had their windows cleaned.",
      "task": "Скажи, что это *уже* сделано. Начни с *They've…*",
      "answers": [
       "They've had their windows cleaned.",
       "They have had their windows cleaned."
      ],
      "why": "Уже, результат: *They've had their windows cleaned.*",
      "wrong": [
       {
        "a": [
         "They've have their windows cleaned.",
         "They have have their windows cleaned."
        ],
        "why": "После *They've* нужна третья форма have — *had*."
       },
       {
        "a": [
         "They've had cleaned their windows."
        ],
        "why": "Порядок: had + *their windows* + cleaned."
       }
      ],
      "other": "They've + had + their windows + cleaned."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Время показывает have: is having, has had, will have. need/want — to have; should/must/can — have; like/enjoy — having.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Меняется только have, порядок: have + что + V3.",
     "rows": [
      {
       "s": "She's having her room painted this week.",
       "ok": true,
       "why": "Верно: *is having* + her room + painted.",
       "brief": "Да, is having + что + V3."
      },
      {
       "s": "I've had my bike repaired.",
       "ok": true,
       "why": "Верно: *have had* — уже починили.",
       "brief": "Да, have had + что + V3."
      },
      {
       "s": "You should to have your hair cut.",
       "ok": false,
       "why": "После *should* to не ставят: *should have your hair cut*.",
       "brief": "Нужно: should have."
      },
      {
       "s": "He likes having his car washed.",
       "ok": true,
       "why": "Верно: после *like* — *having*.",
       "brief": "Да, like + having."
      },
      {
       "s": "We will having our fence painted next week.",
       "ok": false,
       "why": "После *will* — *have*, без -ing: We will have our fence painted.",
       "brief": "Нужно: will have."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Меняется только have, порядок: have + что + V3.",
      "rows": [
       {
        "s": "Dad is having his suit cleaned.",
        "ok": true,
        "why": "Верно: *is having* + his suit + cleaned.",
        "brief": "Да, is having + что + V3."
       },
       {
        "s": "We've had our kitchen painted.",
        "ok": true,
        "why": "Верно: *have had* — уже покрасили.",
        "brief": "Да, have had + что + V3."
       },
       {
        "s": "I need having my coat cleaned.",
        "ok": false,
        "why": "После *need* — *to have*: I need to have my coat cleaned.",
        "brief": "Нужно: need to have."
       },
       {
        "s": "You must have your teeth checked.",
        "ok": true,
        "why": "Верно: после *must* — *have* без to.",
        "brief": "Да, must + have."
       },
       {
        "s": "She'll have her nails do tomorrow.",
        "ok": false,
        "why": "После «что» — третья форма: *She'll have her nails done tomorrow*.",
        "brief": "Нужно: her nails done."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала *have* в нужной форме, потом что, потом V3.",
   "items": [
    {
     "ru": "Ей сейчас делают причёску.",
     "words": [
      "She",
      "is",
      "having",
      "her",
      "hair",
      "done"
     ],
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "Сейчас, в процессе — *is having*, а не has."
     },
     "answer": "She is having her hair done.",
     "why": "Сейчас, в процессе: *is having* + her hair + *done*.",
     "wrong": [
      {
       "a": "She is having done her hair",
       "why": "Порядок: having + *her hair* + done."
      }
     ],
     "other": "Начни с She is having …",
     "retry": {
      "ru": "Нам сейчас ремонтируют крышу.",
      "words": [
       "We",
       "are",
       "having",
       "our",
       "roof",
       "repaired"
      ],
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "Сейчас, в процессе — *are having*, а не have."
      },
      "answer": "We are having our roof repaired.",
      "why": "Сейчас, в процессе: *are having* + our roof + *repaired*.",
      "wrong": [
       {
        "a": "We are having repaired our roof",
        "why": "Порядок: having + *our roof* + repaired."
       }
      ],
      "other": "Начни с We are having …"
     }
    },
    {
     "ru": "Тебе стоит проверить зрение.",
     "words": [
      "You",
      "should",
      "have",
      "your",
      "eyes",
      "tested"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *should* to не ставят."
     },
     "answer": "You should have your eyes tested.",
     "why": "После *should* — *have* без to: should have + your eyes + *tested*.",
     "wrong": [
      {
       "a": "You should have tested your eyes",
       "why": "Порядок: have + *your eyes* + tested."
      }
     ],
     "other": "Начни с You should have …",
     "retry": {
      "ru": "Тебе нужно отдать телефон в ремонт.",
      "words": [
       "You",
       "need",
       "to",
       "have",
       "your",
       "phone",
       "repaired"
      ],
      "extra": [
       "having"
      ],
      "extraWhy": {
       "having": "После *need* — *to have*, а не having."
      },
      "answer": "You need to have your phone repaired.",
      "why": "После *need* — *to have*: need to have + your phone + *repaired*.",
      "wrong": [
       {
        "a": "You need to have repaired your phone",
        "why": "Порядок: have + *your phone* + repaired."
       }
      ],
      "other": "Начни с You need to have …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "need/want — *to have*; like/enjoy — *having*; should/must/can — *have*. will have, is having + next week — будущее; have had — уже.",
   "items": [
    {
     "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
     "why": "После want — *to have*: We want to have our house painted.",
     "cards": [
      {
       "t": "We want having our house painted.",
       "ok": true,
       "why": "Ошибка: после *want* — *to have*."
      },
      {
       "t": "I need to have my coat cleaned.",
       "why": "*need to have* — всё верно."
      },
      {
       "t": "She likes having her hair done.",
       "why": "*likes having* — всё верно."
      },
      {
       "t": "You must have your teeth checked.",
       "why": "*must have* — всё верно."
      }
     ],
     "retry": {
      "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
      "why": "После should to не ставят: He should have his eyes tested.",
      "cards": [
       {
        "t": "He should to have his eyes tested.",
        "ok": true,
        "why": "Ошибка: после *should* — *have* без to."
       },
       {
        "t": "We want to have our car washed.",
        "why": "*want to have* — всё верно."
       },
       {
        "t": "Mum enjoys having her nails done.",
        "why": "*enjoys having* — всё верно."
       },
       {
        "t": "You can have your photo taken here.",
        "why": "*can have* — всё верно."
       }
      ]
     }
    },
    {
     "q": "Три предложения — про будущее, одно — про то, что уже сделано. Какое лишнее?",
     "why": "will have, are having + next week — будущее. have had — уже сделано.",
     "cards": [
      {
       "t": "I've had my photo taken.",
       "ok": true,
       "why": "*have had* — уже сделано. Остальные три — про будущее."
      },
      {
       "t": "I'll have my hair cut tomorrow.",
       "why": "*will have* + tomorrow — будущее."
      },
      {
       "t": "We're having our kitchen painted next week.",
       "why": "*are having* + next week — договорились на будущее."
      },
      {
       "t": "She will have her dress made.",
       "why": "*will have* — будущее."
      }
     ],
     "retry": {
      "q": "Три предложения — про то, что уже сделано, одно — про будущее. Какое лишнее?",
      "why": "have/has had — уже сделано. will have — будущее.",
      "cards": [
       {
        "t": "Dad will have his car washed.",
        "ok": true,
        "why": "*will have* — будущее. Остальные три — уже сделано."
       },
       {
        "t": "We've had our windows cleaned.",
        "why": "*have had* — уже сделано."
       },
       {
        "t": "She's had her ears pierced.",
        "why": "*has had* — уже сделано."
       },
       {
        "t": "I've just had my bike repaired.",
        "why": "*have just had* — только что сделано."
       }
      ]
     }
    }
   ]
  }
 ]
};
