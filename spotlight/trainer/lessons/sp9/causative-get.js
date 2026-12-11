/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-causative-get",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Causative (have something done)",
 "title": "get something done и had his bike stolen",
 "memo": {
  "rule": "*get + что + 3-я форма* — то же, что have something done, только разговорнее. А *had + что + 3-я форма* бывает и про неприятность: с нашей вещью что-то случилось против нашей воли.",
  "tables": [
   {
    "title": "get вместо have",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{o:have}",
      "I {o:had} my hair {g:cut}.\nМеня подстригли."
     ],
     [
      "{o:get}\n(разговорнее)",
      "I {o:got} my hair {g:cut}.\nМеня подстригли."
     ],
     [
      "{p:?} / {r:−}",
      "{p:Did} you {o:get} your bike {g:fixed}?\nТебе починили велосипед?\nI {r:didn't get} it {g:fixed}.\nМне его не починили."
     ]
    ]
   },
   {
    "title": "Услуга или неприятность?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:Заказали сами}",
      "George {o:had} his car {g:washed}.\nДжорджу помыли машину (он сам попросил)."
     ],
     [
      "{r:Случилось с нами}",
      "George {o:had} his car {r:stolen}.\nУ Джорджа угнали машину."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I got cut my hair.",
    "good": "I got my hair cut.",
    "why": "get + *что* + V3 — порядок тот же, что с have."
   },
   {
    "bad": "He was stolen his phone.",
    "good": "He had his phone stolen.",
    "why": "Украли телефон, а не его: had + вещь + V3."
   },
   {
    "bad": "Get your eyes check!",
    "good": "Get your eyes checked!",
    "why": "В конце — 3-я форма: checked."
   }
  ],
  "remember": "had his car *stolen* — не «он заказал», а «у него угнали машину». По-русски обычно «у меня украли…», «мне разбили…».",
  "note": "get часто звучит в советах и просьбах: Get your hair cut! Go and get your eyes tested.",
  "examples": [
   {
    "en": "I need to get my bike fixed.",
    "ru": "Мне надо починить велосипед (в мастерской)."
   },
   {
    "en": "Where did you get your hair done?",
    "ru": "Где тебе делали причёску?"
   },
   {
    "en": "Mr Jones had his wallet stolen on the bus.",
    "ru": "У мистера Джонса украли кошелёк в автобусе."
   },
   {
    "en": "We had our fence blown down in the storm.",
    "ru": "Во время бури у нас повалило забор."
   },
   {
    "en": "Go and get your eyes tested!",
    "ru": "Сходи проверь зрение!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "get / had + *что* + V3. Неприятность с вещью — had + вещь + V3 (had his wallet stolen). После did — get.",
   "items": [
    {
     "q": "Your hair is too long. Go and ___!",
     "opts": [
      {
       "t": "get it cut",
       "ok": true,
       "why": "get + что (it) + V3 (cut)."
      },
      {
       "t": "get cut it",
       "why": "Порядок: get + *что* + V3 — get it cut."
      },
      {
       "t": "get it cutting",
       "why": "В конце — 3-я форма: cut."
      }
     ],
     "retry": {
      "q": "This shirt is dirty. You should ___.",
      "opts": [
       {
        "t": "get it cleaned",
        "ok": true,
        "why": "get + что (it) + V3 (cleaned)."
       },
       {
        "t": "get cleaned it",
        "why": "Порядок: get + *что* + V3 — get it cleaned."
       },
       {
        "t": "get it cleaning",
        "why": "В конце — 3-я форма: cleaned."
       }
      ]
     }
    },
    {
     "q": "Poor Mr Brown! He ___ on the bus yesterday.",
     "opts": [
      {
       "t": "had his wallet stolen",
       "ok": true,
       "why": "Неприятность: had + вещь + V3 — у него украли кошелёк."
      },
      {
       "t": "was stolen his wallet",
       "why": "Украли кошелёк, а не мистера Брауна. Нужно *had his wallet stolen*."
      },
      {
       "t": "stole his wallet",
       "why": "stole his wallet — «он (сам) украл кошелёк». Нужно *had his wallet stolen*."
      }
     ],
     "retry": {
      "q": "Poor Lisa! She ___ at the concert.",
      "opts": [
       {
        "t": "had her bag stolen",
        "ok": true,
        "why": "Неприятность: had + вещь + V3 — у неё украли сумку."
       },
       {
        "t": "was stolen her bag",
        "why": "Украли сумку, а не Лизу. Нужно *had her bag stolen*."
       },
       {
        "t": "stole her bag",
        "why": "stole her bag — «она (сама) украла сумку». Нужно *had her bag stolen*."
       }
      ]
     }
    },
    {
     "q": "Where did you ___ your nails done?",
     "opts": [
      {
       "t": "get",
       "ok": true,
       "why": "После did — начальная форма: *get*."
      },
      {
       "t": "got",
       "why": "После did — get, а не got."
      },
      {
       "t": "getting",
       "why": "После did — начальная форма: *get*."
      }
     ],
     "retry": {
      "q": "Did you ___ your phone fixed?",
      "opts": [
       {
        "t": "get",
        "ok": true,
        "why": "После did — начальная форма: *get*."
       },
       {
        "t": "got",
        "why": "После did — get, а не got."
       },
       {
        "t": "gets",
        "why": "После did — начальная форма: *get*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Услуга или неприятность?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Услугу заказывают сами (cut, repaired, painted). Неприятность случается против воли (stolen, broken, damaged).",
   "items": [
    {
     "cols": [
      "Заказали сами",
      "Неприятность"
     ],
     "why": "had / got + что + V3 — услуга; had + вещь + stolen / broken / damaged — неприятность.",
     "cards": [
      {
       "t": "Ann had her hair dyed blue.",
       "c": 0,
       "why": "Покраситься Энн захотела сама — услуга."
      },
      {
       "t": "Ann had her purse stolen at the market.",
       "c": 1,
       "why": "У Энн украли кошелёк — неприятность."
      },
      {
       "t": "We got our car washed.",
       "c": 0,
       "why": "Помыть машину заказали сами — услуга."
      },
      {
       "t": "We had our car window broken in the night.",
       "c": 1,
       "why": "Ночью разбили окно машины — неприятность."
      },
      {
       "t": "Tom got his bike repaired.",
       "c": 0,
       "why": "Починить велосипед Том попросил сам — услуга."
      },
      {
       "t": "Tom had his bike stolen outside the library.",
       "c": 1,
       "why": "У Тома украли велосипед — неприятность."
      }
     ],
     "retry": {
      "cols": [
       "Заказали сами",
       "Неприятность"
      ],
      "why": "had / got + что + V3 — услуга; had + вещь + stolen / smashed / damaged — неприятность.",
      "cards": [
       {
        "t": "Mr Lee had his shop painted.",
        "c": 0,
        "why": "Покрасить магазин мистер Ли заказал сам — услуга."
       },
       {
        "t": "Mr Lee had his shop window smashed.",
        "c": 1,
        "why": "Витрину разбили — неприятность."
       },
       {
        "t": "Kate got her phone screen replaced.",
        "c": 0,
        "why": "Экран заменили по её просьбе — услуга."
       },
       {
        "t": "Kate had her phone stolen from her bag.",
        "c": 1,
        "why": "Телефон украли — неприятность."
       },
       {
        "t": "They had a new door fitted.",
        "c": 0,
        "why": "Новую дверь поставили по их заказу — услуга."
       },
       {
        "t": "They had their front door damaged in the storm.",
        "c": 1,
        "why": "Дверь повредила буря — неприятность."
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
   "hint": "get меняется по времени (get, got), а последний глагол — всегда 3-я форма (stolen, blown, checked).",
   "items": [
    {
     "q": "I ___ (get) my bike fixed last week, so now I can ride to school.",
     "answers": [
      "got"
     ],
     "why": "Прошлое (last week): *got* my bike fixed.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "last week — прошлое: *got*."
      },
      {
       "a": [
        "gotten"
       ],
       "why": "В британском английском 3-я форма get — got. А здесь вообще нужно прошлое: *got*."
      }
     ],
     "other": "Прошлое от get — got.",
     "retry": {
      "q": "My sister ___ (get) her ears pierced yesterday.",
      "answers": [
       "got"
      ],
      "why": "Прошлое (yesterday): *got* her ears pierced.",
      "wrong": [
       {
        "a": [
         "get"
        ],
        "why": "yesterday — прошлое: *got*."
       },
       {
        "a": [
         "gotten"
        ],
        "why": "В британском английском 3-я форма get — got. А здесь вообще нужно прошлое: *got*."
       }
      ],
      "other": "Прошлое от get — got."
     }
    },
    {
     "q": "Last night the Smiths had their car ___ (steal) from outside their house.",
     "answers": [
      "stolen"
     ],
     "why": "had + что + V3: steal – stole – *stolen*.",
     "wrong": [
      {
       "a": [
        "stole"
       ],
       "why": "stole — 2-я форма. Нужна 3-я: *stolen*."
      },
      {
       "a": [
        "stealed"
       ],
       "why": "steal — неправильный глагол: steal – stole – *stolen*."
      }
     ],
     "other": "После had + что — 3-я форма: stolen.",
     "retry": {
      "q": "During the storm, we had our fence ___ (blow) down.",
      "answers": [
       "blown"
      ],
      "why": "had + что + V3: blow – blew – *blown*.",
      "wrong": [
       {
        "a": [
         "blew"
        ],
        "why": "blew — 2-я форма. Нужна 3-я: *blown*."
       },
       {
        "a": [
         "blowed"
        ],
        "why": "blow — неправильный глагол: blow – blew – *blown*."
       }
      ],
      "other": "После had + что — 3-я форма: blown."
     }
    },
    {
     "q": "You should get your teeth ___ (check) twice a year.",
     "answers": [
      "checked"
     ],
     "why": "get + что + V3: *checked*.",
     "wrong": [
      {
       "a": [
        "check"
       ],
       "why": "После get + что — 3-я форма: checked."
      },
      {
       "a": [
        "checking"
       ],
       "why": "Не -ing, а 3-я форма: checked."
      }
     ],
     "other": "После get + что — 3-я форма.",
     "retry": {
      "q": "You need to get your eyes ___ (test).",
      "answers": [
       "tested"
      ],
      "why": "get + что + V3: *tested*.",
      "wrong": [
       {
        "a": [
         "test"
        ],
        "why": "После get + что — 3-я форма: tested."
       },
       {
        "a": [
         "testing"
        ],
        "why": "Не -ing, а 3-я форма: tested."
       }
      ],
      "other": "После get + что — 3-я форма."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что случилось?",
   "hint": "Неприятность — то, чего человек не хотел: stolen, broken, damaged. Услуга — то, что он заказал сам: washed, cut, repaired.",
   "items": [
    {
     "task": "Нажми на глаголы, которые рассказывают о неприятности.",
     "text": "It was a terrible week for Uncle Bill. On Monday he had his wallet stolen at the market. On Wednesday he had his car washed, but on Thursday he had his car window broken by some boys. On Friday he got his hair cut and finally smiled.",
     "ok": [
      14,
      33
     ],
     "notes": {
      "24": "*had his car washed* — машину помыли по его просьбе. Это услуга.",
      "43": "*got his hair cut* — сходил в парикмахерскую сам. Это услуга."
     },
     "why": "had his wallet *stolen*, had his car window *broken* — неприятности. washed, cut — услуги.",
     "retry": {
      "task": "Нажми на глаголы, которые рассказывают о неприятности.",
      "text": "Poor Aunt Sue! On Saturday she had her bag stolen in the park. Then she got her phone repaired at the shop. On Sunday she had her garden fence damaged in the storm.",
      "ok": [
       9,
       29
      ],
      "notes": {
       "18": "*got her phone repaired* — телефон починили по её просьбе. Это услуга."
      },
      "why": "had her bag *stolen*, had her fence *damaged* — неприятности. repaired — услуга."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение по заданию.",
   "hint": "Неприятность: кто пострадал + had + вещь + V3. get вместо have: had → got, has → gets.",
   "items": [
    {
     "src": "Someone stole Jack's bike outside the library.",
     "task": "Начни с *Jack had…*",
     "answers": [
      "Jack had his bike stolen outside the library."
     ],
     "why": "Неприятность: had + вещь (his bike) + V3 (stolen).",
     "wrong": [
      {
       "a": [
        "Jack was stolen his bike outside the library."
       ],
       "why": "Украли велосипед, а не Джека: Jack had his bike stolen."
      },
      {
       "a": [
        "Jack had stolen his bike outside the library."
       ],
       "why": "had stolen his bike — «Джек (сам) украл». Порядок: had *his bike* stolen."
      }
     ],
     "other": "Схема: Jack had + his bike + stolen + outside the library.",
     "retry": {
      "src": "Someone broke our car window last night.",
      "task": "Начни с *We had…*",
      "answers": [
       "We had our car window broken last night."
      ],
      "why": "Неприятность: had + вещь (our car window) + V3 (broken).",
      "wrong": [
       {
        "a": [
         "We were broken our car window last night."
        ],
        "why": "Разбили окно, а не нас: We had our car window broken."
       },
       {
        "a": [
         "We had broken our car window last night."
        ],
        "why": "had broken our car window — «мы сами разбили». Порядок: had *our car window* broken."
       }
      ],
      "other": "Схема: We had + our car window + broken + last night."
     }
    },
    {
     "src": "I had my jacket cleaned.",
     "task": "Скажи то же самое с *get*.",
     "answers": [
      "I got my jacket cleaned."
     ],
     "why": "had → *got*: I got my jacket cleaned.",
     "wrong": [
      {
       "a": [
        "I got cleaned my jacket."
       ],
       "why": "Порядок: got + *что* + V3: got my jacket cleaned."
      },
      {
       "a": [
        "I get my jacket cleaned."
       ],
       "why": "had — прошлое, значит *got*."
      }
     ],
     "other": "Схема: I got + my jacket + cleaned.",
     "retry": {
      "src": "She had her hair cut short.",
      "task": "Скажи то же самое с *get*.",
      "answers": [
       "She got her hair cut short."
      ],
      "why": "had → *got*: She got her hair cut short.",
      "wrong": [
       {
        "a": [
         "She got cut her hair short."
        ],
        "why": "Порядок: got + *что* + V3: got her hair cut."
       },
       {
        "a": [
         "She gets her hair cut short."
        ],
        "why": "had — прошлое, значит *got*."
       }
      ],
      "other": "Схема: She got + her hair + cut short."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Неудачная неделя",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Неприятность — had + вещь + V3. get + что + V3 — «отдать в ремонт». После need to / can — get.",
   "items": [
    {
     "names": [
      "Kate",
      "Oliver"
     ],
     "scene": "Кейт спрашивает Оливера, почему он не отвечал на сообщения.",
     "lines": [
      {
       "who": 0,
       "t": "Oliver, why didn't you answer my messages?"
      },
      {
       "who": 1,
       "t": "I ___ on the bus yesterday!",
       "opts": [
        {
         "t": "had my phone stolen",
         "ok": true,
         "why": "Неприятность: had + вещь + V3 — у меня украли телефон."
        },
        {
         "t": "stole my phone",
         "why": "stole my phone — «я (сам) украл телефон». Нужно *had my phone stolen*."
        },
        {
         "t": "was stolen my phone",
         "why": "Украли телефон, а не Оливера: *had my phone stolen*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Did you go to the police?"
      },
      {
       "who": 1,
       "t": "Yes. And now I need to ___ my old phone repaired so I can use it.",
       "opts": [
        {
         "t": "get",
         "ok": true,
         "why": "need to + *get* + что + V3."
        },
        {
         "t": "getting",
         "why": "После need to — начальная форма: get."
        },
        {
         "t": "got",
         "why": "После need to — начальная форма: get."
        }
       ]
      },
      {
       "who": 0,
       "t": "My uncle has a repair shop in the town centre. You can ___ there.",
       "opts": [
        {
         "t": "get it fixed",
         "ok": true,
         "why": "can + get + что (it) + V3 (fixed)."
        },
        {
         "t": "get fixed it",
         "why": "Порядок: get + *что* + V3 — get it fixed."
        },
        {
         "t": "get it fix",
         "why": "В конце — 3-я форма: fixed."
        }
       ]
      }
     ],
     "why": "had + вещь + V3 — неприятность; get + что + V3 — услуга; после need to / can — get.",
     "retry": {
      "names": [
       "Amy",
       "Dan"
      ],
      "scene": "Эми видит, что у Дэна разбито окно.",
      "lines": [
       {
        "who": 0,
        "t": "What happened to your house?"
       },
       {
        "who": 1,
        "t": "We ___ by a football last night!",
        "opts": [
         {
          "t": "had our window broken",
          "ok": true,
          "why": "Неприятность: had + вещь + V3 — нам разбили окно."
         },
         {
          "t": "broke our window",
          "why": "broke our window — «мы (сами) разбили окно». Нужно *had our window broken*."
         },
         {
          "t": "were broken our window",
          "why": "Разбили окно, а не нас: *had our window broken*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are you going to fix it yourselves?"
       },
       {
        "who": 1,
        "t": "No, Dad's going to ___ by a professional.",
        "opts": [
         {
          "t": "get it replaced",
          "ok": true,
          "why": "get + что (it) + V3 (replaced)."
         },
         {
          "t": "get replaced it",
          "why": "Порядок: get + *что* + V3 — get it replaced."
         },
         {
          "t": "get it replace",
          "why": "В конце — 3-я форма: replaced."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. My mum ___ our kitchen window replaced last year. It took one day.",
        "opts": [
         {
          "t": "got",
          "ok": true,
          "why": "Прошлое (last year): *got*."
         },
         {
          "t": "get",
          "why": "last year — прошлое: *got*."
         },
         {
          "t": "gets",
          "why": "last year — прошлое: *got*."
         }
        ]
       }
      ],
      "why": "had + вещь + V3 — неприятность; get + что + V3 — услуга; прошлое от get — got."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "В конце — 3-я форма: cut, washed, stolen, broken.",
   "items": [
    {
     "s": "Go and get your hair cutting!",
     "bad": 5,
     "fix": [
      "cut"
     ],
     "why": "get + что + *V3*: get your hair cut.",
     "wrong": [
      {
       "a": [
        "cuts"
       ],
       "why": "В конце — 3-я форма: cut."
      }
     ],
     "pick": {
      "2": "*get* на месте: get + что + V3. Ошибка в последнем глаголе."
     },
     "retry": {
      "s": "You should get your car wash.",
      "bad": 5,
      "fix": [
       "washed"
      ],
      "why": "get + что + *V3*: get your car washed.",
      "wrong": [
       {
        "a": [
         "washing"
        ],
        "why": "Не -ing, а 3-я форма: washed."
       }
      ],
      "pick": {
       "2": "*get* на месте: get + что + V3. Ошибка в последнем глаголе."
      }
     }
    },
    {
     "s": "Last summer my cousin had his camera stole.",
     "bad": 7,
     "fix": [
      "stolen"
     ],
     "why": "had + вещь + *V3*: steal – stole – stolen.",
     "wrong": [
      {
       "a": [
        "stealed"
       ],
       "why": "steal — неправильный глагол: 3-я форма *stolen*."
      }
     ],
     "pick": {
      "4": "*had* на месте: неприятность — had + вещь + V3."
     },
     "retry": {
      "s": "Yesterday Mrs Hill had her window broke by a ball.",
      "bad": 6,
      "fix": [
       "broken"
      ],
      "why": "had + вещь + *V3*: break – broke – broken.",
      "wrong": [
       {
        "a": [
         "breaked"
        ],
        "why": "break — неправильный глагол: 3-я форма *broken*."
       }
      ],
      "pick": {
       "3": "*had* на месте: неприятность — had + вещь + V3."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "get / had + что + V3. Неприятность — had + вещь + V3 (не was stolen). После did — get.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I got my hair cut on Saturday.",
       "ok": true,
       "why": "Всё верно: got + что + V3.",
       "brief": "got + что + V3."
      },
      {
       "s": "Max was stolen his bike.",
       "ok": false,
       "why": "Украли велосипед, а не Макса: Max *had his bike stolen*.",
       "brief": "had his bike stolen."
      },
      {
       "s": "You should get your eyes tested.",
       "ok": true,
       "why": "Всё верно: get + что + V3.",
       "brief": "get + что + V3."
      },
      {
       "s": "She had her purse stolen at the station.",
       "ok": true,
       "why": "Всё верно: неприятность — had + вещь + V3.",
       "brief": "had + вещь + V3."
      },
      {
       "s": "Did you got your bike repaired?",
       "ok": false,
       "why": "После did — get: Did you *get* your bike repaired?",
       "brief": "Did … get."
      }
     ],
     "why": "get / had + что + V3; неприятность — had + вещь + V3; после did — get.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We got our car washed at the garage.",
        "ok": true,
        "why": "Всё верно: got + что + V3.",
        "brief": "got + что + V3."
       },
       {
        "s": "My aunt had stolen her car last night.",
        "ok": false,
        "why": "Так получается «тётя сама угнала машину». Нужно: My aunt *had her car stolen*.",
        "brief": "had her car stolen."
       },
       {
        "s": "Get your jacket cleaned before the party!",
        "ok": true,
        "why": "Всё верно: get + что + V3.",
        "brief": "get + что + V3."
       },
       {
        "s": "He had his glasses broken at the football match.",
        "ok": true,
        "why": "Всё верно: неприятность — had + вещь + V3.",
        "brief": "had + вещь + V3."
       },
       {
        "s": "I need to get fixed my phone.",
        "ok": false,
        "why": "Порядок: get + *что* + V3 — get my phone fixed.",
        "brief": "get my phone fixed."
       }
      ],
      "why": "get / had + что + V3; неприятность — had + вещь + V3; после did — get."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Неприятность — stolen, broken, damaged, smashed. Услуга — done, painted, cut.",
   "items": [
    {
     "q": "Где НЕ неприятность, а услуга?",
     "cards": [
      {
       "t": "They had their house painted.",
       "ok": true,
       "why": "Дом покрасили по их заказу — это услуга."
      },
      {
       "t": "He had his bike stolen.",
       "why": "Велосипед украли — неприятность."
      },
      {
       "t": "She had her purse stolen on the train.",
       "why": "Кошелёк украли — неприятность."
      },
      {
       "t": "We had our fence damaged in the storm.",
       "why": "Забор повредила буря — неприятность."
      }
     ],
     "why": "Услугу человек заказывает сам; неприятность случается против его воли.",
     "retry": {
      "q": "Где НЕ неприятность, а услуга?",
      "cards": [
       {
        "t": "She had her nails done.",
        "ok": true,
        "why": "Маникюр сделали по её просьбе — это услуга."
       },
       {
        "t": "I had my phone stolen.",
        "why": "Телефон украли — неприятность."
       },
       {
        "t": "He had his nose broken playing rugby.",
        "why": "Нос сломали в игре — неприятность."
       },
       {
        "t": "We had our car window smashed.",
        "why": "Окно машины разбили — неприятность."
       }
      ],
      "why": "Услугу человек заказывает сам; неприятность случается против его воли."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Неприятность: кто + had + вещь + V3. Совет: get + что + V3.",
   "items": [
    {
     "ru": "У мистера Грина угнали машину.",
     "words": [
      "Mr",
      "Green",
      "had",
      "his",
      "car",
      "stolen"
     ],
     "extra": [
      "was"
     ],
     "answer": "Mr Green had his car stolen.",
     "why": "Неприятность: had + вещь + V3.",
     "extraWhy": {
      "was": "Угнали машину, а не мистера Грина: was здесь не нужно."
     },
     "wrong": [
      {
       "a": "Mr Green had stolen his car.",
       "why": "had stolen his car — «он (сам) угнал». Порядок: had *his car* stolen."
      }
     ],
     "other": "Начни с Mr Green had his car, потом stolen.",
     "retry": {
      "ru": "У Эммы украли велосипед в парке.",
      "words": [
       "Emma",
       "had",
       "her",
       "bike",
       "stolen",
       "in",
       "the",
       "park"
      ],
      "extra": [
       "was"
      ],
      "answer": "Emma had her bike stolen in the park.",
      "why": "Неприятность: had + вещь + V3.",
      "extraWhy": {
       "was": "Украли велосипед, а не Эмму: was здесь не нужно."
      },
      "wrong": [
       {
        "a": "Emma had stolen her bike in the park.",
        "why": "had stolen her bike — «она (сама) украла». Порядок: had *her bike* stolen."
       }
      ],
      "other": "Начни с Emma had her bike, потом stolen in the park.",
      "alt": [
       "In the park Emma had her bike stolen."
      ]
     }
    },
    {
     "ru": "Сходи подстригись!",
     "words": [
      "Go",
      "and",
      "get",
      "your",
      "hair",
      "cut"
     ],
     "extra": [
      "cutting"
     ],
     "answer": "Go and get your hair cut!",
     "why": "Совет: get + что + V3.",
     "extraWhy": {
      "cutting": "В конце — 3-я форма *cut*, не -ing."
     },
     "wrong": [
      {
       "a": "Go and get cut your hair!",
       "why": "Порядок: get + *что* + V3 — get your hair cut."
      }
     ],
     "other": "Начни с Go and get, потом your hair cut.",
     "retry": {
      "ru": "Тебе нужно починить велосипед (в мастерской).",
      "words": [
       "You",
       "need",
       "to",
       "get",
       "your",
       "bike",
       "repaired"
      ],
      "extra": [
       "repairing"
      ],
      "answer": "You need to get your bike repaired.",
      "why": "need to + get + что + V3.",
      "extraWhy": {
       "repairing": "В конце — 3-я форма *repaired*, не -ing."
      },
      "wrong": [
       {
        "a": "You need to get repaired your bike.",
        "why": "Порядок: get + *что* + V3 — get your bike repaired."
       }
      ],
      "other": "Начни с You need to get, потом your bike repaired."
     }
    }
   ]
  }
 ]
};
