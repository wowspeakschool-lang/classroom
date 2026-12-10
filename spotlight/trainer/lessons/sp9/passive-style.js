/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-passive-style",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Passive Voice",
 "title": "Пассив: Mistakes were made; Passengers are requested…; got hurt",
 "memo": {
  "rule": "Пассив помогает *не называть виноватого* и звучит *вежливо и официально*. А в разговоре вместо *be* часто говорят {p:get}, когда что-то случилось неожиданно: He {p:got} {o:hurt}.",
  "table": {
   "head": [
    "Зачем",
    "Пример"
   ],
   "rows": [
    [
     "{r:не называть,}\n{r:кто виноват}",
     "Mistakes {b:were made}.\nБыли допущены ошибки. (кем — молчим)"
    ],
    [
     "{g:вежливо,}\n{g:официально}",
     "Passengers {b:are requested} to stay in their seats.\nПассажиров просят оставаться на местах."
    ]
   ]
  },
  "tables": [
   {
    "title": "get вместо be — в разговоре",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:get} + {o:V3}\nслучилось неожиданно",
      "He {p:got} {o:hurt} in the match.\nОн получил травму на матче."
     ],
     [
      "{b:be} + {o:V3}\nспокойный факт,\nобъявление",
      "The bridge {b:was} {o:built} in 1890.\nМост построили в 1890 году."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My phone get stolen yesterday.",
    "good": "My phone got stolen yesterday.",
    "why": "В прошлом — *got* (get – got – got)."
   },
   {
    "bad": "He got hurted in the match.",
    "good": "He got hurt in the match.",
    "why": "*hurt* — все формы одинаковые: hurt – hurt – hurt."
   },
   {
    "bad": "Passengers requested to stay in their seats.",
    "good": "Passengers are requested to stay in their seats.",
    "why": "Не забудь *are*."
   }
  ],
  "remember": "{p:get} + V3 — разговорное, для неожиданных и чаще неприятных событий. В официальных объявлениях — только {b:be}.",
  "note": "Частые сочетания с get: got lost (заблудился), got hurt / injured (получил травму), got stolen (украли), got broken (сломался), got stuck (застрял), got caught (попался).",
  "examples": [
   {
    "en": "Customers are requested to keep their receipts.",
    "ru": "Покупателей просят сохранять чеки."
   },
   {
    "en": "Some mistakes were made, but the problem has been solved.",
    "ru": "Были допущены ошибки, но проблема решена."
   },
   {
    "en": "Our car got stuck in the snow.",
    "ru": "Наша машина застряла в снегу."
   },
   {
    "en": "Be careful, or you'll get hurt!",
    "ru": "Осторожно, а то поранишься!"
   },
   {
    "en": "Visitors are kindly asked not to touch the exhibits.",
    "ru": "Посетителей вежливо просят не трогать экспонаты."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Разговорное неожиданное событие — *get / got* + V3. Объявление — *am / is / are* + V3. Не хочешь называть виноватого — пассив.",
   "items": [
    {
     "q": "Mum, I'm really sorry, but your favourite cup ___ this morning.",
     "opts": [
      {
       "t": "got broken",
       "ok": true,
       "why": "Случилось неожиданно, виноватого не называем: *got broken*."
      },
      {
       "t": "got break",
       "why": "После *got* — 3-я форма: break – broke – *broken*."
      },
      {
       "t": "gets broken",
       "why": "Это было сегодня утром — прошедшее время: *got*."
      }
     ],
     "retry": {
      "q": "Sorry I'm late — I ___ on the way here.",
      "opts": [
       {
        "t": "got lost",
        "ok": true,
        "why": "Случилось неожиданно: *got lost* — заблудился."
       },
       {
        "t": "got lose",
        "why": "После *got* — 3-я форма: lose – lost – *lost*."
       },
       {
        "t": "get lost",
        "why": "Это уже случилось — прошедшее время: *got lost*."
       }
      ]
     }
    },
    {
     "q": "Notice on a train: \"Passengers ___ to switch off their phones.\"",
     "opts": [
      {
       "t": "are requested",
       "ok": true,
       "why": "Официальное объявление — пассив: Passengers *are requested*."
      },
      {
       "t": "request",
       "why": "*Passengers request* — «пассажиры просят». А их просят: *are requested*."
      },
      {
       "t": "are request",
       "why": "После *are* — 3-я форма: *requested*."
      }
     ],
     "retry": {
      "q": "Sign at the zoo: \"Visitors ___ not to feed the animals.\"",
      "opts": [
       {
        "t": "are kindly asked",
        "ok": true,
        "why": "Вежливое объявление — пассив: Visitors *are kindly asked*."
       },
       {
        "t": "kindly ask",
        "why": "*Visitors kindly ask* — «посетители просят». А их просят: *are kindly asked*."
       },
       {
        "t": "are kindly ask",
        "why": "После *are* — 3-я форма: *asked*."
       }
      ]
     }
    },
    {
     "q": "Директор не хочет говорить, кто виноват. Что он скажет?",
     "opts": [
      {
       "t": "Some mistakes were made.",
       "ok": true,
       "why": "Пассив без исполнителя: кто ошибся — не называем."
      },
      {
       "t": "I made some mistakes.",
       "why": "Так директор сам признаётся. Чтобы не называть виноватого — *were made*."
      },
      {
       "t": "Some mistakes made.",
       "why": "Не хватает *were*: Some mistakes *were made*."
      }
     ],
     "retry": {
      "q": "Мальчик разбил окно и не хочет признаваться. Что он скажет?",
      "opts": [
       {
        "t": "The window got broken.",
        "ok": true,
        "why": "Пассив без исполнителя: кто разбил — не называем."
       },
       {
        "t": "I broke the window.",
        "why": "Так он сам признаётся. Чтобы не называть виноватого — *got broken*."
       },
       {
        "t": "The window got break.",
        "why": "После *got* — 3-я форма: *broken*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Объявление или разговор?",
   "hint": "Официальные объявления — *be* + V3 (are requested, are asked). Неожиданное событие в разговоре — *get* + V3.",
   "items": [
    {
     "cols": [
      "Объявление: be + V3",
      "Разговор: get + V3"
     ],
     "cards": [
      {
       "t": "Passengers are requested to stay in their seats.",
       "c": 0,
       "why": "Объявление в транспорте — официально: *are requested*."
      },
      {
       "t": "I got lost in the city centre.",
       "c": 1,
       "why": "Неожиданная неприятность, разговор: *got lost*."
      },
      {
       "t": "Visitors are asked not to take photos.",
       "c": 0,
       "why": "Табличка в музее — официально: *are asked*."
      },
      {
       "t": "My brother got hurt playing football.",
       "c": 1,
       "why": "Неожиданная травма, разговор: *got hurt*."
      },
      {
       "t": "Guests are kindly asked to leave their keys at reception.",
       "c": 0,
       "why": "Объявление в гостинице — вежливо и официально."
      },
      {
       "t": "Our car got stuck in the snow.",
       "c": 1,
       "why": "Неожиданная неприятность, разговор: *got stuck*."
      }
     ],
     "why": "Официально — be + V3; неожиданно, в разговоре — get + V3.",
     "retry": {
      "cols": [
       "Объявление: be + V3",
       "Разговор: get + V3"
      ],
      "cards": [
       {
        "t": "Customers are requested to keep their receipts.",
        "c": 0,
        "why": "Объявление в магазине — официально: *are requested*."
       },
       {
        "t": "My phone got stolen at the concert.",
        "c": 1,
        "why": "Неожиданная неприятность, разговор: *got stolen*."
       },
       {
        "t": "Drivers are advised to slow down near the school.",
        "c": 0,
        "why": "Дорожное объявление — официально: *are advised*."
       },
       {
        "t": "Two players got injured in the match.",
        "c": 1,
        "why": "Неожиданная травма, разговор: *got injured*."
       },
       {
        "t": "Students are reminded to bring their ID cards.",
        "c": 0,
        "why": "Школьное объявление — официально: *are reminded*."
       },
       {
        "t": "We got caught in the rain.",
        "c": 1,
        "why": "Неожиданная неприятность, разговор: *got caught*."
       }
      ],
      "why": "Официально — be + V3; неожиданно, в разговоре — get + V3."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пассив",
   "hint": "Если в скобках *get* — нужно *get / got* + V3. Объявления — *am / is / are* + V3.",
   "items": [
    {
     "q": "Tom ___ (get / hurt) when he fell off his bike.",
     "answers": [
      "got hurt"
     ],
     "why": "Прошлое, неожиданно: *got hurt* (hurt – hurt – hurt).",
     "wrong": [
      {
       "a": [
        "got hurted"
       ],
       "why": "*hurt* — все формы одинаковые: *hurt*."
      },
      {
       "a": [
        "get hurt",
        "gets hurt"
       ],
       "why": "Это уже случилось — прошедшее время: *got hurt*."
      }
     ],
     "other": "Нужно got + 3-я форма.",
     "retry": {
      "q": "We ___ (get / lose) in the forest last summer.",
      "answers": [
       "got lost"
      ],
      "why": "Прошлое, неожиданно: *got lost* (lose – lost – lost).",
      "wrong": [
       {
        "a": [
         "got lose",
         "got losed"
        ],
        "why": "После *got* — 3-я форма: lose – lost – *lost*."
       },
       {
        "a": [
         "get lost"
        ],
        "why": "*last summer* — прошлое: *got lost*."
       }
      ],
      "other": "Нужно got + 3-я форма."
     }
    },
    {
     "q": "Take an umbrella, or you'll ___ (get / catch) in the rain.",
     "answers": [
      "get caught"
     ],
     "why": "После *will* — *get* без изменений + V3: you'll *get caught* (catch – caught – caught).",
     "wrong": [
      {
       "a": [
        "get catched"
       ],
       "why": "*catch* — неправильный глагол: catch – caught – *caught*."
      },
      {
       "a": [
        "got caught"
       ],
       "why": "После *you'll* (will) — начальная форма: *get caught*."
      }
     ],
     "other": "Нужно get + 3-я форма.",
     "retry": {
      "q": "Be careful with that knife, or you'll ___ (get / cut)!",
      "answers": [
       "get cut"
      ],
      "why": "После *will* — *get* без изменений + V3: you'll *get cut* (cut – cut – cut).",
      "wrong": [
       {
        "a": [
         "get cutted"
        ],
        "why": "*cut* — все формы одинаковые: *cut*."
       },
       {
        "a": [
         "got cut"
        ],
        "why": "После *you'll* (will) — начальная форма: *get cut*."
       }
      ],
      "other": "Нужно get + 3-я форма."
     }
    },
    {
     "q": "Customers ___ (request) to keep their receipts.",
     "answers": [
      "are requested"
     ],
     "why": "Официальное объявление: *are requested*.",
     "wrong": [
      {
       "a": [
        "request"
       ],
       "why": "*Customers request* — «покупатели просят». А их просят: *are requested*."
      },
      {
       "a": [
        "requested"
       ],
       "why": "Не хватает *are*: *are requested*."
      },
      {
       "a": [
        "is requested"
       ],
       "why": "*customers* — их много: *are*."
      }
     ],
     "other": "Нужно are + 3-я форма.",
     "retry": {
      "q": "Students ___ (ask) to switch off their phones during the exam.",
      "answers": [
       "are asked"
      ],
      "why": "Официальное объявление: *are asked*.",
      "wrong": [
       {
        "a": [
         "ask"
        ],
        "why": "*Students ask* — «ученики просят». А их просят: *are asked*."
       },
       {
        "a": [
         "asked"
        ],
        "why": "Не хватает *are*: *are asked*."
       },
       {
        "a": [
         "is asked"
        ],
        "why": "*students* — их много: *are*."
       }
      ],
      "other": "Нужно are + 3-я форма."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Почему так поздно?",
   "hint": "Неожиданное событие — *got* + V3. Не хочешь называть виноватого — пассив. Объявление — *are* + V3.",
   "items": [
    {
     "names": [
      "Mum",
      "Tom"
     ],
     "scene": "Том поздно вернулся домой в порванной куртке.",
     "lines": [
      {
       "who": 0,
       "t": "Tom, why are you so late? And what happened to your jacket?"
      },
      {
       "who": 1,
       "t": "Sorry, Mum. I ___ in the park.",
       "opts": [
        {
         "t": "got lost",
         "ok": true,
         "why": "Неожиданно: *got lost* — заблудился."
        },
        {
         "t": "got lose",
         "why": "После *got* — 3-я форма: lose – lost – *lost*."
        },
        {
         "t": "get lost",
         "why": "Это уже случилось — прошедшее время: *got lost*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the jacket?"
      },
      {
       "who": 1,
       "t": "Well… it ___ on a fence.",
       "opts": [
        {
         "t": "got torn",
         "ok": true,
         "why": "Неожиданно, виноватого не называем: *got torn* (tear – tore – torn)."
        },
        {
         "t": "got tear",
         "why": "После *got* — 3-я форма: tear – tore – *torn*."
        },
        {
         "t": "got teared",
         "why": "*tear* — неправильный глагол: tear – tore – *torn*."
        }
       ]
      },
      {
       "who": 0,
       "t": "It got torn? Who were you climbing the fence with?"
      },
      {
       "who": 1,
       "t": "Er… let's just say mistakes ___.",
       "opts": [
        {
         "t": "were made",
         "ok": true,
         "why": "Пассив без исполнителя — чтобы не называть виноватых: *were made*."
        },
        {
         "t": "made",
         "why": "Не хватает *were*: mistakes *were made*."
        },
        {
         "t": "were make",
         "why": "После *were* — 3-я форма: make – made – *made*."
        }
       ]
      }
     ],
     "why": "got lost, got torn — неожиданные неприятности; mistakes were made — не называем виноватых.",
     "retry": {
      "names": [
       "Dad",
       "Anna"
      ],
      "scene": "Анна с папой в аэропорту слушают объявление.",
      "lines": [
       {
        "who": 0,
        "t": "Listen, Anna: \"Passengers ___ to have their passports ready.\"",
        "opts": [
         {
          "t": "are requested",
          "ok": true,
          "why": "Официальное объявление: *are requested*."
         },
         {
          "t": "request",
          "why": "*Passengers request* — «пассажиры просят». А их просят: *are requested*."
         },
         {
          "t": "are requesting",
          "why": "Пассажиры не просят — их просят: *are requested*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Dad, where's my passport? I think it ___!",
        "opts": [
         {
          "t": "got stolen",
          "ok": true,
          "why": "Неожиданная неприятность, разговор: *got stolen* (steal – stole – stolen)."
         },
         {
          "t": "got stole",
          "why": "После *got* — 3-я форма: steal – stole – *stolen*."
         },
         {
          "t": "get stolen",
          "why": "Ты думаешь, это уже случилось — прошедшее время: *got stolen*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, it's in my bag. Don't panic!"
       },
       {
        "who": 1,
        "t": "Phew! And where's my suitcase?"
       },
       {
        "who": 0,
        "t": "It ___ onto the plane an hour ago.",
        "opts": [
         {
          "t": "was taken",
          "ok": true,
          "why": "Спокойный факт — *be* + V3: *was taken* (take – took – taken)."
         },
         {
          "t": "took",
          "why": "*It took* — «он взял». Чемодан отнесли: *was taken*."
         },
         {
          "t": "was took",
          "why": "После *was* — 3-я форма: take – took – *taken*."
         }
        ]
       }
      ],
      "why": "are requested — объявление; got stolen — неожиданная неприятность; was taken — спокойный факт."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Объявление — *are requested / are asked* + to V. Разговор — *got* + V3. Виноватого не называем — начинаем с предмета.",
   "items": [
    {
     "src": "We ask all guests to leave their rooms by 11 am.",
     "task": "Сделай официальное объявление. Начни: All guests…",
     "answers": [
      "All guests are asked to leave their rooms by 11 am."
     ],
     "why": "Официально — пассив: All guests *are asked* to leave…",
     "wrong": [
      {
       "a": [
        "All guests are ask to leave their rooms by 11 am."
       ],
       "why": "После *are* — 3-я форма: *asked*."
      },
      {
       "a": [
        "All guests asked to leave their rooms by 11 am."
       ],
       "why": "Не хватает *are*: *are asked*."
      },
      {
       "a": [
        "All guests are asked leave their rooms by 11 am."
       ],
       "why": "После *are asked* — *to* + V: *to leave*."
      }
     ],
     "other": "Схема: All guests + are asked + to leave…",
     "retry": {
      "src": "We request passengers to keep their bags with them.",
      "task": "Сделай официальное объявление. Начни: Passengers…",
      "answers": [
       "Passengers are requested to keep their bags with them."
      ],
      "why": "Официально — пассив: Passengers *are requested* to keep…",
      "wrong": [
       {
        "a": [
         "Passengers are request to keep their bags with them."
        ],
        "why": "После *are* — 3-я форма: *requested*."
       },
       {
        "a": [
         "Passengers requested to keep their bags with them."
        ],
        "why": "Не хватает *are*: *are requested*."
       },
       {
        "a": [
         "Passengers are requested keep their bags with them."
        ],
        "why": "После *are requested* — *to* + V: *to keep*."
       }
      ],
      "other": "Схема: Passengers + are requested + to keep…"
     }
    },
    {
     "src": "My phone was stolen at the concert.",
     "task": "Скажи разговорно, с get.",
     "answers": [
      "My phone got stolen at the concert."
     ],
     "why": "В разговоре вместо *was* — *got*: My phone *got stolen*.",
     "wrong": [
      {
       "a": [
        "My phone got stole at the concert."
       ],
       "why": "После *got* — 3-я форма: steal – stole – *stolen*."
      },
      {
       "a": [
        "My phone was got stolen at the concert."
       ],
       "why": "*was* убираем: *got* заменяет его — *got stolen*."
      },
      {
       "a": [
        "My phone get stolen at the concert."
       ],
       "why": "Это было в прошлом: *got*."
      }
     ],
     "other": "Схема: My phone + got + V3.",
     "retry": {
      "src": "Two players were injured in the match.",
      "task": "Скажи разговорно, с get.",
      "answers": [
       "Two players got injured in the match."
      ],
      "why": "В разговоре вместо *were* — *got*: Two players *got injured*.",
      "wrong": [
       {
        "a": [
         "Two players got injure in the match."
        ],
        "why": "После *got* — 3-я форма: *injured*."
       },
       {
        "a": [
         "Two players were got injured in the match."
        ],
        "why": "*were* убираем: *got* заменяет его — *got injured*."
       },
       {
        "a": [
         "Two players get injured in the match."
        ],
        "why": "Это было в прошлом: *got*."
       }
      ],
      "other": "Схема: Two players + got + V3."
     }
    },
    {
     "src": "I lost your book.",
     "task": "Не называй виноватого. Начни: Your book…",
     "answers": [
      "Your book got lost.",
      "Your book was lost."
     ],
     "why": "Пассив без исполнителя: Your book *got lost* — кто потерял, не говорим.",
     "wrong": [
      {
       "a": [
        "Your book got lost by me.",
        "Your book was lost by me."
       ],
       "why": "*by me* — снова признание. Чтобы не называть виноватого, убираем."
      },
      {
       "a": [
        "Your book got lose.",
        "Your book was lose."
       ],
       "why": "Нужна 3-я форма: lose – lost – *lost*."
      }
     ],
     "other": "Схема: Your book + got / was + V3.",
     "retry": {
      "src": "We broke the lamp.",
      "task": "Не называй виноватого. Начни: The lamp…",
      "answers": [
       "The lamp got broken.",
       "The lamp was broken."
      ],
      "why": "Пассив без исполнителя: The lamp *got broken* — кто разбил, не говорим.",
      "wrong": [
       {
        "a": [
         "The lamp got broken by us.",
         "The lamp was broken by us."
        ],
        "why": "*by us* — снова признание. Чтобы не называть виноватого, убираем."
       },
       {
        "a": [
         "The lamp got broke.",
         "The lamp was broke."
        ],
        "why": "Нужна 3-я форма: break – broke – *broken*."
       }
      ],
      "other": "Схема: The lamp + got / was + V3."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где это можно услышать?",
   "hint": "Объявления и таблички — *be* + V3, вежливо. Неприятности в разговоре — *get* + V3. Отчёт без виноватых — пассив без исполнителя.",
   "items": [
    {
     "pairs": [
      {
       "l": "Объявление в поезде",
       "r": "Passengers are requested to stay in their seats.",
       "why": "Транспорт, официально: *are requested*."
      },
      {
       "l": "Табличка в музее",
       "r": "Visitors are kindly asked not to touch the exhibits.",
       "why": "Музей, вежливо: *are kindly asked*."
      },
      {
       "l": "Рассказ о неудачной прогулке",
       "r": "We got lost in the woods.",
       "why": "Разговор о неприятности: *got lost*."
      },
      {
       "l": "Отчёт, где не называют виноватых",
       "r": "Some mistakes were made.",
       "why": "Пассив без исполнителя — виноватого не видно."
      },
      {
       "l": "Рассказ о тренировке",
       "r": "He got hurt during training.",
       "why": "Неожиданная травма, разговор: *got hurt*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Объявление в магазине",
        "r": "Customers are requested to keep their receipts.",
        "why": "Магазин, официально: *are requested*."
       },
       {
        "l": "Табличка в отеле",
        "r": "Guests are kindly asked to leave their keys at reception.",
        "why": "Отель, вежливо: *are kindly asked*."
       },
       {
        "l": "Рассказ о поездке на машине",
        "r": "Our car got stuck in the snow.",
        "why": "Разговор о неприятности: *got stuck*."
       },
       {
        "l": "Письмо компании, где не называют виноватых",
        "r": "Your order was sent to the wrong address.",
        "why": "Пассив без исполнителя — кто ошибся, не видно."
       },
       {
        "l": "Рассказ о концерте",
        "r": "My phone got stolen there.",
        "why": "Неожиданная неприятность, разговор: *got stolen*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: после *get / got* — 3-я форма; в прошлом — *got*; *are* — когда людей много.",
   "items": [
    {
     "s": "He got hurted in the football match.",
     "bad": 2,
     "fix": [
      "hurt"
     ],
     "why": "*hurt* — все формы одинаковые: hurt – hurt – *hurt*.",
     "wrong": [
      {
       "a": [
        "hurts"
       ],
       "why": "После *got* — 3-я форма: *hurt*."
      }
     ],
     "pick": {
      "1": "*got* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "My bag got steal on the bus.",
      "bad": 3,
      "fix": [
       "stolen"
      ],
      "why": "После *got* — 3-я форма: steal – stole – *stolen*.",
      "wrong": [
       {
        "a": [
         "stole"
        ],
        "why": "*stole* — 2-я форма. После *got* нужна 3-я: *stolen*."
       }
      ],
      "pick": {
       "2": "*got* на месте. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "Passengers is requested to stay in their seats.",
     "bad": 1,
     "fix": [
      "are"
     ],
     "why": "*passengers* — их много: *are* requested.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "*passengers* — их много, а объявление о сейчас: *are*."
      }
     ],
     "pick": {
      "2": "*requested* — 3-я форма, верно. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "Guests is asked to leave their keys at reception.",
      "bad": 1,
      "fix": [
       "are"
      ],
      "why": "*guests* — их много: *are* asked.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "*guests* — их много, а объявление о сейчас: *are*."
       }
      ],
      "pick": {
       "2": "*asked* — 3-я форма, верно. Ошибка в слове перед ней."
      }
     }
    },
    {
     "s": "Yesterday my glasses get broken at school.",
     "bad": 3,
     "fix": [
      "got"
     ],
     "why": "*Yesterday* — прошлое: *got* broken.",
     "wrong": [
      {
       "a": [
        "gets"
       ],
       "why": "*Yesterday* — прошлое: *got*."
      }
     ],
     "pick": {
      "4": "*broken* — 3-я форма, верно. Ошибка во времени."
     },
     "retry": {
      "s": "Last week our car get stuck in the snow.",
      "bad": 4,
      "fix": [
       "got"
      ],
      "why": "*Last week* — прошлое: *got* stuck.",
      "wrong": [
       {
        "a": [
         "gets"
        ],
        "why": "*Last week* — прошлое: *got*."
       }
      ],
      "pick": {
       "5": "*stuck* — 3-я форма, верно. Ошибка во времени."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Официальные объявления — с *be*. Разговорные рассказы о неприятностях — с *get*.",
   "items": [
    {
     "q": "Какое предложение — НЕ официальное объявление?",
     "cards": [
      {
       "t": "I got lost on the way to the station.",
       "ok": true,
       "why": "Это разговорный рассказ о неприятности (*got lost*), а не объявление. Поэтому лишнее."
      },
      {
       "t": "Passengers are requested to show their tickets.",
       "why": "Объявление в транспорте — официально."
      },
      {
       "t": "Visitors are kindly asked to switch off their phones.",
       "why": "Вежливое объявление в музее или театре."
      },
      {
       "t": "Customers are advised to keep their bags with them.",
       "why": "Объявление в магазине — официально."
      }
     ],
     "why": "Объявления — be + V3, вежливо; got lost — разговор.",
     "retry": {
      "q": "Какое предложение — НЕ официальное объявление?",
      "cards": [
       {
        "t": "My phone got stolen at the concert.",
        "ok": true,
        "why": "Это разговорный рассказ о неприятности (*got stolen*), а не объявление. Поэтому лишнее."
       },
       {
        "t": "Guests are requested to leave their rooms by 11 am.",
        "why": "Объявление в гостинице — официально."
       },
       {
        "t": "Drivers are advised to slow down near the school.",
        "why": "Дорожное объявление — официально."
       },
       {
        "t": "Students are reminded to bring their ID cards.",
        "why": "Школьное объявление — официально."
       }
      ],
      "why": "Объявления — be + V3, вежливо; got stolen — разговор."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Пассив — чтобы не называть виноватого и чтобы звучать вежливо. *get* + V3 — разговорное, о неожиданном.",
   "items": [
    {
     "q": "Верно ли утверждение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«Mistakes were made» — способ не говорить, кто ошибся.",
       "ok": true,
       "why": "Да: пассив без исполнителя скрывает виноватого.",
       "brief": "Верно: виноватого не видно."
      },
      {
       "s": "*get* + V3 чаще используют в официальных объявлениях.",
       "ok": false,
       "why": "Наоборот: *get* — разговорное. В объявлениях — *be*: are requested.",
       "brief": "get — разговорное."
      },
      {
       "s": "«He got hurt» значит «Он получил травму».",
       "ok": true,
       "why": "Да: *got hurt* — получил травму, поранился.",
       "brief": "Верно."
      },
      {
       "s": "«Passengers are requested to…» звучит вежливо и официально.",
       "ok": true,
       "why": "Да: так пишут в объявлениях.",
       "brief": "Верно: официально."
      },
      {
       "s": "Прошедшее время от *get* — *getted*.",
       "ok": false,
       "why": "Нет: get – *got* – got.",
       "brief": "get – got – got."
      }
     ],
     "why": "Пассив скрывает виноватого и звучит вежливо; get + V3 — разговорное.",
     "retry": {
      "q": "Верно ли утверждение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«The window got broken» — не сказано, кто разбил окно.",
        "ok": true,
        "why": "Да: пассив без исполнителя скрывает виноватого.",
        "brief": "Верно."
       },
       {
        "s": "В табличке музея лучше написать «Visitors get asked not to touch».",
        "ok": false,
        "why": "Нет: табличка — официальная, нужно *be*: Visitors *are asked*.",
        "brief": "В табличке — be."
       },
       {
        "s": "«We got lost» значит «Мы заблудились».",
        "ok": true,
        "why": "Да: *got lost* — заблудились.",
        "brief": "Верно."
       },
       {
        "s": "*get* + V3 обычно говорят о неожиданных, часто неприятных событиях.",
        "ok": true,
        "why": "Да: got lost, got hurt, got stolen.",
        "brief": "Верно."
       },
       {
        "s": "«Customers request to keep their receipts» — правильное объявление.",
        "ok": false,
        "why": "Нет: покупателей просят — пассив: Customers *are requested* to keep…",
        "brief": "Нужно: are requested."
       }
      ],
      "why": "Объявления — be + V3; get + V3 — о неожиданных неприятностях."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*got* + V3 — без *was / were*. Объявление — *are* + V3 + *to* V.",
   "items": [
    {
     "ru": "Мы заблудились в старом городе.",
     "words": [
      "We",
      "got",
      "lost",
      "in",
      "the",
      "old",
      "town"
     ],
     "extra": [
      "were"
     ],
     "answer": "We got lost in the old town.",
     "why": "Неожиданно: We *got lost*.",
     "extraWhy": {
      "were": "*got* уже заменяет *were* — второй глагол не нужен."
     },
     "wrong": [
      {
       "a": "We lost got in the old town.",
       "why": "Порядок: *got lost*, а не lost got."
      }
     ],
     "retry": {
      "ru": "Мой брат получил травму на матче.",
      "words": [
       "My",
       "brother",
       "got",
       "hurt",
       "in",
       "the",
       "match"
      ],
      "extra": [
       "was"
      ],
      "answer": "My brother got hurt in the match.",
      "why": "Неожиданно: My brother *got hurt*.",
      "extraWhy": {
       "was": "*got* уже заменяет *was* — второй глагол не нужен."
      },
      "wrong": [
       {
        "a": "My brother hurt got in the match.",
        "why": "Порядок: *got hurt*, а не hurt got."
       }
      ]
     }
    },
    {
     "ru": "Пассажиров просят оставаться на местах.",
     "words": [
      "Passengers",
      "are",
      "requested",
      "to",
      "stay",
      "in",
      "their",
      "seats"
     ],
     "extra": [
      "requesting"
     ],
     "answer": "Passengers are requested to stay in their seats.",
     "why": "Официально: Passengers *are requested* to stay…",
     "extraWhy": {
      "requesting": "Пассажиров просят — нужна 3-я форма *requested*, а не -ing."
     },
     "wrong": [
      {
       "a": "Passengers are requested stay to in their seats.",
       "why": "*to* стоит перед глаголом: *to stay*."
      }
     ],
     "retry": {
      "ru": "Посетителей вежливо просят не трогать экспонаты.",
      "words": [
       "Visitors",
       "are",
       "kindly",
       "asked",
       "not",
       "to",
       "touch",
       "the",
       "exhibits"
      ],
      "extra": [
       "ask"
      ],
      "answer": "Visitors are kindly asked not to touch the exhibits.",
      "why": "Официально: Visitors *are kindly asked* not to touch…",
      "extraWhy": {
       "ask": "Посетителей просят — нужна 3-я форма *asked*."
      },
      "wrong": [
       {
        "a": "Visitors kindly are asked not to touch the exhibits.",
        "why": "*kindly* стоит после *are*: are *kindly* asked."
       }
      ]
     }
    }
   ]
  }
 ]
};
