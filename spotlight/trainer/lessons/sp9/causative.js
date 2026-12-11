/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-causative",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Causative (have something done)",
 "title": "have something done: это сделали для меня",
 "memo": {
  "rule": "Когда работу делаем *не сами*, а за нас её делает кто-то другой (мастер, парикмахер, врач), говорим *have + что + 3-я форма глагола*: I had my hair cut — «меня подстригли» (я не сам стригся).",
  "tables": [
   {
    "title": "Сам или для меня?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Делаю сам",
      "Dad {b:repaired} the bike.\nПапа (сам) починил велосипед."
     ],
     [
      "Делают для меня",
      "Dad {o:had} the bike {g:repaired}.\nПапе починили велосипед (в мастерской)."
     ]
    ]
   },
   {
    "title": "have + что + V3 — «нет» и вопросы с do / does / did",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:+}",
      "She {o:has} her nails {g:done} every month.\nЕй делают маникюр каждый месяц."
     ],
     [
      "{r:−}",
      "He {r:doesn't have} his hair {g:cut} very often.\nОн редко ходит в парикмахерскую."
     ],
     [
      "{p:?}",
      "{p:Did} you {o:have} your eyes {g:checked}?\nТебе проверили зрение?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I had cut my hair yesterday.",
    "good": "I had my hair cut yesterday.",
    "why": "Порядок: have + *что* + V3. «had cut my hair» — «я (раньше) сам подстригся»."
   },
   {
    "bad": "Did you had your eyes checked?",
    "good": "Did you have your eyes checked?",
    "why": "После *did* — have, а не had."
   },
   {
    "bad": "We had the roof repair.",
    "good": "We had the roof repaired.",
    "why": "В конце — 3-я форма: repaired."
   }
  ],
  "remember": "Меняется только *have* (have / has / had). 3-я форма (cut, repaired, checked) не меняется. «Нет» и вопрос — с *do / does / did*, как у обычного глагола have.",
  "note": "3-я форма — та же, что в Present Perfect: repaired, cleaned, cut, taken, done, made.",
  "examples": [
   {
    "en": "I have my hair cut every month.",
    "ru": "Я стригусь (в парикмахерской) каждый месяц."
   },
   {
    "en": "We had our windows cleaned last week.",
    "ru": "На прошлой неделе нам помыли окна."
   },
   {
    "en": "Mrs Brown has her shopping delivered.",
    "ru": "Миссис Браун привозят покупки на дом."
   },
   {
    "en": "Did you have your bike repaired?",
    "ru": "Тебе починили велосипед?"
   },
   {
    "en": "Tom didn't have his photo taken for the school card.",
    "ru": "Тома не сфотографировали для школьного пропуска."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Сам или кто-то другой?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Глагол сразу после того, кто делает (Dad repaired), — сделал сам. *have + что + V3* (had the fence repaired) — сделал кто-то другой.",
   "items": [
    {
     "cols": [
      "Делает сам",
      "Делает кто-то другой"
     ],
     "why": "had + что + V3 — работу сделал кто-то другой; обычный глагол — человек сделал сам.",
     "cards": [
      {
       "t": "Dad repaired the fence.",
       "c": 0,
       "why": "*repaired* сразу после Dad — папа починил сам."
      },
      {
       "t": "Dad had the fence repaired.",
       "c": 1,
       "why": "*had the fence repaired* — забор починил мастер."
      },
      {
       "t": "I clean my room every Saturday.",
       "c": 0,
       "why": "*I clean* — убираю сам."
      },
      {
       "t": "Mum has the carpets cleaned once a year.",
       "c": 1,
       "why": "*has the carpets cleaned* — ковры чистит фирма."
      },
      {
       "t": "Jane had her photo taken for her passport.",
       "c": 1,
       "why": "*had her photo taken* — её сфотографировал фотограф."
      },
      {
       "t": "Jane took a photo of the town hall.",
       "c": 0,
       "why": "*Jane took a photo* — сфотографировала сама."
      }
     ],
     "retry": {
      "cols": [
       "Делает сам",
       "Делает кто-то другой"
      ],
      "why": "have + что + V3 — работу сделал кто-то другой; обычный глагол — человек сделал сам.",
      "cards": [
       {
        "t": "Mr Smith painted his garage.",
        "c": 0,
        "why": "*painted* сразу после Mr Smith — покрасил сам."
       },
       {
        "t": "Mr Smith had his garage painted.",
        "c": 1,
        "why": "*had his garage painted* — гараж покрасили маляры."
       },
       {
        "t": "We wash our car on Sundays.",
        "c": 0,
        "why": "*We wash* — моем сами."
       },
       {
        "t": "We have our car washed at the garage.",
        "c": 1,
        "why": "*have our car washed* — машину моют на автомойке."
       },
       {
        "t": "Lucy cut her brother's hair.",
        "c": 0,
        "why": "*Lucy cut* — подстригла сама."
       },
       {
        "t": "Lucy had her hair cut at the hairdresser's.",
        "c": 1,
        "why": "*had her hair cut* — Люси подстригли в парикмахерской."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Порядок: have + *что* + 3-я форма. «Нет» и вопрос — с do / does / did.",
   "items": [
    {
     "q": "My laptop was broken, so I ___ at the shop.",
     "opts": [
      {
       "t": "had it repaired",
       "ok": true,
       "why": "have + что (it) + V3 (repaired): ноутбук починили в мастерской."
      },
      {
       "t": "had repaired it",
       "why": "had repaired it — «я (раньше) сам починил». Нужен порядок have + что + V3: *had it repaired*."
      },
      {
       "t": "had it repair",
       "why": "В конце нужна 3-я форма: *repaired*."
      }
     ],
     "retry": {
      "q": "My watch stopped, so I ___ at the shop near the station.",
      "opts": [
       {
        "t": "had it fixed",
        "ok": true,
        "why": "have + что (it) + V3 (fixed): часы починили в мастерской."
       },
       {
        "t": "had fixed it",
        "why": "had fixed it — «я (раньше) сам починил». Нужен порядок have + что + V3: *had it fixed*."
       },
       {
        "t": "had it fix",
        "why": "В конце нужна 3-я форма: *fixed*."
       }
      ]
     }
    },
    {
     "q": "___ you have your teeth checked last month?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "Вопрос о прошлом — с *did*: Did you have … checked?"
      },
      {
       "t": "Had",
       "why": "Have здесь обычный глагол — вопрос строим с *did*: Did you have …?"
      },
      {
       "t": "Were",
       "why": "*were* — для пассива и «быть». Здесь have — вопрос с *did*."
      }
     ],
     "retry": {
      "q": "___ Sam have his eyes tested last week?",
      "opts": [
       {
        "t": "Did",
        "ok": true,
        "why": "Вопрос о прошлом — с *did*: Did Sam have … tested?"
       },
       {
        "t": "Had",
        "why": "Have здесь обычный глагол — вопрос строим с *did*: Did Sam have …?"
       },
       {
        "t": "Was",
        "why": "*was* — для пассива и «быть». Здесь have — вопрос с *did*."
       }
      ]
     }
    },
    {
     "q": "We ___ our windows cleaned. We clean them ourselves.",
     "opts": [
      {
       "t": "don't have",
       "ok": true,
       "why": "«Нет» в настоящем — *don't have* (we)."
      },
      {
       "t": "haven't",
       "why": "Have здесь обычный глагол — «нет» строим с do: *don't have*."
      },
      {
       "t": "doesn't have",
       "why": "*doesn't* — для he / she / it. С we — *don't have*."
      }
     ],
     "retry": {
      "q": "My grandad ___ his hair cut at the hairdresser's. Grandma cuts it.",
      "opts": [
       {
        "t": "doesn't have",
        "ok": true,
        "why": "«Нет» в настоящем с he — *doesn't have*."
       },
       {
        "t": "hasn't",
        "why": "Have здесь обычный глагол — «нет» строим с does: *doesn't have*."
       },
       {
        "t": "don't have",
        "why": "Grandad — он, нужно *doesn't have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "have меняется по времени и лицу (has, had, didn't have), а последний глагол — всегда 3-я форма.",
   "items": [
    {
     "q": "The town council had the old bridge ___ (repair) last year.",
     "answers": [
      "repaired"
     ],
     "why": "have + что + V3: had the bridge *repaired*.",
     "wrong": [
      {
       "a": [
        "repair"
       ],
       "why": "После have + что нужна 3-я форма: repaired."
      },
      {
       "a": [
        "repairing"
       ],
       "why": "Не -ing, а 3-я форма: repaired."
      }
     ],
     "other": "В конце — 3-я форма глагола: repair → repaired.",
     "retry": {
      "q": "The school had a new playground ___ (build) last summer.",
      "answers": [
       "built"
      ],
      "why": "have + что + V3: had a playground *built*. build — неправильный глагол: build – built – built.",
      "wrong": [
       {
        "a": [
         "build"
        ],
        "why": "После have + что нужна 3-я форма: built."
       },
       {
        "a": [
         "builded"
        ],
        "why": "build — неправильный глагол: 3-я форма *built*."
       },
       {
        "a": [
         "building"
        ],
        "why": "Не -ing, а 3-я форма: built."
       }
      ],
      "other": "В конце — 3-я форма глагола: build → built."
     }
    },
    {
     "q": "Kate ___ (have) her hair cut every six weeks.",
     "answers": [
      "has"
     ],
     "why": "Регулярно, настоящее, Kate — она: *has*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Kate — она: нужно *has*."
      },
      {
       "a": [
        "had"
       ],
       "why": "every six weeks — так бывает регулярно сейчас: *has*."
      }
     ],
     "other": "Kate — he/she: has.",
     "retry": {
      "q": "My dad ___ (have) his car serviced every year.",
      "answers": [
       "has"
      ],
      "why": "Регулярно, настоящее, my dad — он: *has*.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "My dad — он: нужно *has*."
       },
       {
        "a": [
         "had"
        ],
        "why": "every year — так бывает регулярно сейчас: *has*."
       }
      ],
      "other": "My dad — he: has."
     }
    },
    {
     "q": "I ___ (not have) my photo taken yesterday. The photographer was ill.",
     "answers": [
      "didn't have",
      "did not have"
     ],
     "why": "Прошлое + «нет» — *didn't have*.",
     "wrong": [
      {
       "a": [
        "hadn't",
        "had not"
       ],
       "why": "have здесь обычный глагол: «нет» строим с did — *didn't have*."
      },
      {
       "a": [
        "don't have",
        "do not have"
       ],
       "why": "yesterday — это прошлое: *didn't have*."
      }
     ],
     "other": "Прошлое, «нет»: didn't + have.",
     "retry": {
      "q": "We ___ (not have) the pizza delivered last night. We collected it ourselves.",
      "answers": [
       "didn't have",
       "did not have"
      ],
      "why": "Прошлое + «нет» — *didn't have*.",
      "wrong": [
       {
        "a": [
         "hadn't",
         "had not"
        ],
        "why": "have здесь обычный глагол: «нет» строим с did — *didn't have*."
       },
       {
        "a": [
         "don't have",
         "do not have"
        ],
        "why": "last night — это прошлое: *didn't have*."
       }
      ],
      "other": "Прошлое, «нет»: didn't + have."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая стрижка",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "have + что + V3; вопрос и «нет» — с do / does / did.",
   "items": [
    {
     "names": [
      "Max",
      "Lucy"
     ],
     "scene": "Макс замечает, что у Люси новая стрижка.",
     "lines": [
      {
       "who": 0,
       "t": "Your hair looks great! Did you cut it yourself?"
      },
      {
       "who": 1,
       "t": "No way! I ___ at the new hairdresser's yesterday.",
       "opts": [
        {
         "t": "had it cut",
         "ok": true,
         "why": "have + что (it) + V3 (cut): меня подстригли."
        },
        {
         "t": "had cut it",
         "why": "had cut it — «я сама подстригла». Порядок: *had it cut*."
        },
        {
         "t": "had it cutted",
         "why": "cut — неправильный глагол: cut – cut – cut. Нужно *had it cut*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ you have your nails done too?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "Вопрос о прошлом — с *did*: Did you have …?"
        },
        {
         "t": "Had",
         "why": "Вопрос с have строим через *did*: Did you have …?"
        },
        {
         "t": "Have",
         "why": "Have you have — так не говорят. Вопрос — *Did you have …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I didn't. But my mum ___ her nails done there every month.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "Регулярно, my mum — она: *has*."
        },
        {
         "t": "have",
         "why": "My mum — она: *has*."
        },
        {
         "t": "is",
         "why": "Нужно have + что + V3: my mum *has* her nails done."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool. I really need a haircut too."
      }
     ],
     "why": "have + что + 3-я форма; вопрос о прошлом — Did …; he / she — has.",
     "retry": {
      "names": [
       "Tom",
       "Dad"
      ],
      "scene": "Том спрашивает папу, где машина.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, where's the car?"
       },
       {
        "who": 1,
        "t": "At the garage. I ___ every year.",
        "opts": [
         {
          "t": "have it serviced",
          "ok": true,
          "why": "have + что (it) + V3 (serviced): машину обслуживают в автосервисе."
         },
         {
          "t": "have serviced it",
          "why": "have serviced it — Present Perfect, «я (сам) обслужил». Порядок: *have it serviced*."
         },
         {
          "t": "have it service",
          "why": "В конце нужна 3-я форма: *serviced*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ you have the tyres changed last time?",
        "opts": [
         {
          "t": "Did",
          "ok": true,
          "why": "Вопрос о прошлом — с *did*: Did you have …?"
         },
         {
          "t": "Had",
          "why": "Вопрос с have строим через *did*: Did you have …?"
         },
         {
          "t": "Were",
          "why": "*were* здесь не подходит. Вопрос — *Did you have …?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___ them changed. They were fine.",
        "opts": [
         {
          "t": "didn't have",
          "ok": true,
          "why": "Прошлое + «нет» — *didn't have*."
         },
         {
          "t": "hadn't",
          "why": "«Нет» с таким have строим через did: *didn't have*."
         },
         {
          "t": "don't have",
          "why": "Речь о прошлом разе (last time): *didn't have*."
         }
        ]
       }
      ],
      "why": "have + что + 3-я форма; вопрос о прошлом — Did …; «нет» в прошлом — didn't have."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение по заданию.",
   "hint": "Кто сделал — уходит. Остаётся: кто заказал + have (в нужном времени) + что + V3. Вопрос: Did + кто + have + что + V3?",
   "items": [
    {
     "src": "A mechanic repaired my bike.",
     "task": "Скажи, что это сделали для тебя. Начни с *I had…*",
     "answers": [
      "I had my bike repaired.",
      "I had my bike repaired by a mechanic."
     ],
     "why": "had + что (my bike) + V3 (repaired).",
     "wrong": [
      {
       "a": [
        "I had repaired my bike."
       ],
       "why": "had repaired my bike — «я сам починил». Порядок: had *my bike* repaired."
      },
      {
       "a": [
        "I had my bike repair."
       ],
       "why": "В конце нужна 3-я форма: repaired."
      }
     ],
     "other": "Схема: I had + my bike + repaired.",
     "retry": {
      "src": "A photographer took our family photo.",
      "task": "Скажи, что это сделали для вас. Начни с *We had…*",
      "answers": [
       "We had our family photo taken.",
       "We had our family photo taken by a photographer."
      ],
      "why": "had + что (our family photo) + V3 (taken).",
      "wrong": [
       {
        "a": [
         "We had taken our family photo."
        ],
        "why": "had taken — «мы сами сфотографировали». Порядок: had *our family photo* taken."
       },
       {
        "a": [
         "We had our family photo took."
        ],
        "why": "take — неправильный глагол: 3-я форма *taken*."
       }
      ],
      "other": "Схема: We had + our family photo + taken."
     }
    },
    {
     "src": "She had her nails done.",
     "task": "Задай вопрос: *Did…?*",
     "answers": [
      "Did she have her nails done?"
     ],
     "why": "Вопрос о прошлом: Did + she + *have* + her nails + done?",
     "wrong": [
      {
       "a": [
        "Did she had her nails done?"
       ],
       "why": "После *did* — have, а не had."
      },
      {
       "a": [
        "Had she her nails done?"
       ],
       "why": "Вопрос с таким have строим через *did*: Did she have …?"
      }
     ],
     "other": "Схема: Did she have + her nails + done?",
     "retry": {
      "src": "They had their house painted.",
      "task": "Задай вопрос: *Did…?*",
      "answers": [
       "Did they have their house painted?"
      ],
      "why": "Вопрос о прошлом: Did + they + *have* + their house + painted?",
      "wrong": [
       {
        "a": [
         "Did they had their house painted?"
        ],
        "why": "После *did* — have, а не had."
       },
       {
        "a": [
         "Had they their house painted?"
        ],
        "why": "Вопрос с таким have строим через *did*: Did they have …?"
       }
      ],
      "other": "Схема: Did they have + their house + painted?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кто-то сделал за них",
   "hint": "Ищи схему *have / had + что + 3-я форма*. Нажимай на 3-ю форму в конце.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают: работу сделал кто-то другой.",
     "text": "Last Saturday was busy. Mum had her hair cut and Dad had the car washed. I tidied my room and then I had my photo taken for my new student card.",
     "ok": [
      8,
      14,
      25
     ],
     "notes": {
      "16": "*tidied* — я убрал комнату сам. Это обычное прошедшее время."
     },
     "why": "had her hair *cut*, had the car *washed*, had my photo *taken* — это сделали другие. *tidied* — сам.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают: работу сделал кто-то другой.",
      "text": "Yesterday Grandpa had his eyes tested at the optician's and had his watch repaired. Then he painted the fence himself. In the evening we had a pizza delivered and watched a film.",
      "ok": [
       5,
       13,
       27
      ],
      "notes": {
       "16": "*painted* — дедушка покрасил забор сам (himself).",
       "29": "*watched* — фильм смотрели сами."
      },
      "why": "had his eyes *tested*, had his watch *repaired*, had a pizza *delivered* — сделали другие. *painted*, *watched* — сами."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "В конце — 3-я форма (checked, designed). После do / does / did — have.",
   "items": [
    {
     "s": "I had my eyes check at the optician's.",
     "bad": 4,
     "fix": [
      "checked"
     ],
     "why": "have + что + *V3*: had my eyes checked.",
     "wrong": [
      {
       "a": [
        "checking"
       ],
       "why": "Не -ing, а 3-я форма: checked."
      }
     ],
     "pick": {
      "1": "*had* на месте: have + что + V3. Ошибка в последнем глаголе."
     },
     "retry": {
      "s": "Mrs Green had her garden design by an expert.",
      "bad": 5,
      "fix": [
       "designed"
      ],
      "why": "have + что + *V3*: had her garden designed.",
      "wrong": [
       {
        "a": [
         "designing"
        ],
        "why": "Не -ing, а 3-я форма: designed."
       }
      ],
      "pick": {
       "2": "*had* на месте: have + что + V3. Ошибка в последнем глаголе."
      }
     }
    },
    {
     "s": "Did you had your bike repaired?",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После *did* — have: Did you have …?",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После did глагол всегда в начальной форме: have."
      }
     ],
     "pick": {
      "5": "*repaired* на месте: 3-я форма в конце."
     },
     "retry": {
      "s": "Does she has her shopping delivered?",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После *does* — have: Does she have …?",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После does глагол всегда в начальной форме: have."
       }
      ],
      "pick": {
       "5": "*delivered* на месте: 3-я форма в конце."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "have + *что* + V3 — сделал кто-то другой. had + V3 + что (had cut his hair) — человек сделал сам.",
   "items": [
    {
     "q": "В каком предложении человек сделал всё САМ?",
     "cards": [
      {
       "t": "He had cut his hair.",
       "ok": true,
       "why": "had cut his hair — «он (раньше) сам подстригся». Порядок другой: had + V3 + что."
      },
      {
       "t": "I had my hair cut.",
       "why": "had my hair cut — меня подстригли."
      },
      {
       "t": "She had her dress made.",
       "why": "had her dress made — платье сшили для неё."
      },
      {
       "t": "We had our flat cleaned.",
       "why": "had our flat cleaned — квартиру убрала фирма."
      }
     ],
     "why": "had + что + V3 — сделали другие; had + V3 + что — сам.",
     "retry": {
      "q": "В каком предложении человек сделал всё САМ?",
      "cards": [
       {
        "t": "She had painted her room.",
        "ok": true,
        "why": "had painted her room — «она (раньше) сама покрасила». Порядок другой: had + V3 + что."
       },
       {
        "t": "They had their roof fixed.",
        "why": "had their roof fixed — крышу починили мастера."
       },
       {
        "t": "I had my coat cleaned.",
        "why": "had my coat cleaned — пальто почистили в химчистке."
       },
       {
        "t": "He had his photo taken.",
        "why": "had his photo taken — его сфотографировали."
       }
      ],
      "why": "had + что + V3 — сделали другие; had + V3 + что — сама."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "have + что + V3; после do / does / did — have; 3-я форма не меняется.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I had my bike repaired last week.",
       "ok": true,
       "why": "Всё верно: had + что + V3.",
       "brief": "had + что + V3."
      },
      {
       "s": "My mum has her hair cutted every month.",
       "ok": false,
       "why": "cut — неправильный глагол: has her hair *cut*.",
       "brief": "cut, не cutted."
      },
      {
       "s": "Did your dad have the car washed?",
       "ok": true,
       "why": "Всё верно: Did + have + что + V3.",
       "brief": "Did … have …?"
      },
      {
       "s": "We didn't had the windows cleaned.",
       "ok": false,
       "why": "После didn't — have: We didn't *have* the windows cleaned.",
       "brief": "didn't have."
      },
      {
       "s": "She had her new glasses made in town.",
       "ok": true,
       "why": "Всё верно: had + что + V3 (made).",
       "brief": "had + что + V3."
      }
     ],
     "why": "have + что + V3; вопрос и «нет» — с do / does / did + have.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Tom has his eyes tested every year.",
        "ok": true,
        "why": "Всё верно: has + что + V3.",
        "brief": "has + что + V3."
       },
       {
        "s": "I had cleaned my jacket at the dry cleaner's.",
        "ok": false,
        "why": "В химчистке чистил не я: I had *my jacket cleaned*.",
        "brief": "had my jacket cleaned."
       },
       {
        "s": "Do you have pizza delivered?",
        "ok": true,
        "why": "Всё верно: Do you have + что + V3?",
        "brief": "Do … have …?"
       },
       {
        "s": "Does she has her nails done?",
        "ok": false,
        "why": "После does — have: Does she *have* her nails done?",
        "brief": "Does … have."
       },
       {
        "s": "We had a new fence put up.",
        "ok": true,
        "why": "Всё верно: had + что + V3 (put up).",
        "brief": "had + что + V3."
       }
      ],
      "why": "have + что + V3; вопрос и «нет» — с do / does / did + have."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Кто + have (в нужном времени) + что + V3. Вопрос: Did / Does + кто + have + что + V3?",
   "items": [
    {
     "ru": "В прошлом году нам покрасили дом.",
     "words": [
      "We",
      "had",
      "our",
      "house",
      "painted",
      "last",
      "year"
     ],
     "extra": [
      "painting"
     ],
     "answer": "We had our house painted last year.",
     "why": "had + что (our house) + V3 (painted).",
     "extraWhy": {
      "painting": "После have + что — 3-я форма *painted*, не -ing."
     },
     "wrong": [
      {
       "a": "We had painted our house last year.",
       "why": "had painted our house — «мы сами покрасили». Порядок: had *our house* painted."
      }
     ],
     "other": "Начни с We had our house, потом painted last year.",
     "retry": {
      "ru": "Вчера мне проверили зрение.",
      "words": [
       "I",
       "had",
       "my",
       "eyes",
       "checked",
       "yesterday"
      ],
      "extra": [
       "check"
      ],
      "answer": "I had my eyes checked yesterday.",
      "why": "had + что (my eyes) + V3 (checked).",
      "extraWhy": {
       "check": "После have + что — 3-я форма *checked*."
      },
      "wrong": [
       {
        "a": "I had checked my eyes yesterday.",
        "why": "had checked my eyes — «я сам проверил». Порядок: had *my eyes* checked."
       }
      ],
      "other": "Начни с I had my eyes, потом checked yesterday.",
      "alt": [
       "Yesterday I had my eyes checked."
      ]
     },
     "alt": [
      "Last year we had our house painted."
     ]
    },
    {
     "ru": "Тебе починили телефон?",
     "words": [
      "Did",
      "you",
      "have",
      "your",
      "phone",
      "repaired"
     ],
     "extra": [
      "had"
     ],
     "answer": "Did you have your phone repaired?",
     "why": "Вопрос о прошлом: Did + you + have + что + V3?",
     "extraWhy": {
      "had": "После did — have, а не had."
     },
     "wrong": [
      {
       "a": "Did you have repaired your phone?",
       "why": "Порядок: have + *что* + V3: have your phone repaired."
      }
     ],
     "other": "Начни с Did you have, потом your phone repaired.",
     "retry": {
      "ru": "Ей привозят покупки на дом?",
      "words": [
       "Does",
       "she",
       "have",
       "her",
       "shopping",
       "delivered"
      ],
      "extra": [
       "has"
      ],
      "answer": "Does she have her shopping delivered?",
      "why": "Вопрос в настоящем: Does + she + have + что + V3?",
      "extraWhy": {
       "has": "После does — have, а не has."
      },
      "wrong": [
       {
        "a": "Does she have delivered her shopping?",
        "why": "Порядок: have + *что* + V3: have her shopping delivered."
       }
      ],
      "other": "Начни с Does she have, потом her shopping delivered."
     }
    }
   ]
  }
 ]
};
