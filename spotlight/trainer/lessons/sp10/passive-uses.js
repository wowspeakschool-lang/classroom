/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-passive-uses",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Passive Voice",
 "title": "Зачем нужен пассив: My phone was stolen; written by Leroux",
 "memo": {
  "rule": "Пассив (*be + V3*) выбираем, когда важнее, *что случилось*, а не *кто это сделал*. А если важно именно *кто* — называем его в конце после *by*.",
  "table": {
   "head": [
    "",
    "Зачем пассив",
    "Пример"
   ],
   "rows": [
    [
     "Не знаем, кто",
     "исполнитель *неизвестен*",
     "My phone {b:was stolen}.\nУ меня украли телефон."
    ],
    [
     "Неважно или и так ясно",
     "исполнитель *неважен* или *очевиден*",
     "The thief {b:was arrested}.\nВора арестовали.\n(ясно, что полиция)"
    ],
    [
     "Новости, объявления, инструкции",
     "главное — *событие* или *вещь*",
     "A new cinema {b:will be built}.\nПостроят новый кинотеатр."
    ],
    [
     "Важно, кто",
     "исполнитель — главная новость: в конце {p:by} + кто",
     "The novel {b:was written} {p:by Gaston Leroux}.\nРоман написал Гастон Леру."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "My bag was stolen by someone.",
    "good": "My bag was stolen.",
    "why": "Неизвестно, кто, — *by someone* не пишут."
   },
   {
    "bad": "The novel was wrote by Leroux.",
    "good": "The novel was written by Leroux.",
    "why": "Пассив — *be + V3*: written."
   },
   {
    "bad": "The film was directed from Tim Burton.",
    "good": "The film was directed by Tim Burton.",
    "why": "Исполнитель — после *by*."
   }
  ],
  "remember": "Исполнитель неизвестен, неважен или и так ясен — {r:by} не пишем (не by someone, не by people). Важно, *кто* — {p:by} + имя в конце.",
  "note": "Пассив = be в нужном времени + V3: is sold, was stolen, has been repaired, will be built.",
  "examples": [
   {
    "en": "My phone was stolen at the concert.",
    "ru": "У меня на концерте украли телефон."
   },
   {
    "en": "A new rollercoaster will be opened at the theme park next month.",
    "ru": "В парке развлечений в следующем месяце откроют новые американские горки."
   },
   {
    "en": "Tickets are checked at the entrance.",
    "ru": "Билеты проверяют на входе."
   },
   {
    "en": "The Phantom of the Opera was written by Gaston Leroux.",
    "ru": "«Призрак оперы» написал Гастон Леру."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Почему здесь пассив?",
   "say": "Соедини предложение с причиной, по которой выбрали пассив.",
   "hint": "Пассив — когда важно *что случилось*: исполнитель неизвестен, неважен или и так ясен; новости, объявления. Важно *кто* — *by* + исполнитель в конце.",
   "items": [
    {
     "pairs": [
      {
       "l": "My wallet was stolen on the bus.",
       "r": "Неизвестно, кто это сделал",
       "why": "Кто украл — мы не знаем, поэтому исполнителя не называем."
      },
      {
       "l": "The bank robber was arrested yesterday.",
       "r": "И так ясно, кто это сделал",
       "why": "Арестовывает полиция — это понятно и без слов, by не нужен."
      },
      {
       "l": "A new rollercoaster will be opened at the park in June.",
       "r": "Новость: главное — событие",
       "why": "В новости важны новые горки и когда их откроют, а не кто."
      },
      {
       "l": "The Phantom of the Opera was written by Gaston Leroux.",
       "r": "Важно, кто автор",
       "why": "Здесь главное — кто написал роман, поэтому by + имя."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My bike was stolen from outside the cinema.",
        "r": "Неизвестно, кто это сделал",
        "why": "Кто украл — неизвестно, поэтому исполнителя не называем."
       },
       {
        "l": "The robbers were sent to prison.",
        "r": "И так ясно, кто это сделал",
        "why": "В тюрьму отправляет суд — это понятно и без слов."
       },
       {
        "l": "A new water park will be built next year.",
        "r": "Новость: главное — событие",
        "why": "В новости важен новый аквапарк, а не строители."
       },
       {
        "l": "Hamlet was written by William Shakespeare.",
        "r": "Важно, кто автор",
        "why": "Главное — кто написал пьесу, поэтому by + имя."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как сказать лучше?",
   "say": "Выбери вариант, который звучит естественно в этой ситуации.",
   "hint": "Пассив — когда важно *что случилось*: исполнитель неизвестен, неважен или и так ясен; новости, объявления. Важно *кто* — *by* + исполнитель в конце.",
   "items": [
    {
     "q": "Новость на сайте парка развлечений. Как лучше?",
     "opts": [
      {
       "t": "A new rollercoaster will be opened next month.",
       "ok": true,
       "why": "В новости главное — горки и когда их откроют. Кто откроет — неважно: пассив без by."
      },
      {
       "t": "Someone will open a new rollercoaster next month.",
       "why": "*Someone* ничего не сообщает. В новости главное — горки, поэтому пассив: *will be opened*."
      },
      {
       "t": "A new rollercoaster will be opened by someone next month.",
       "why": "*by someone* — лишнее: исполнитель неважен, его просто не называют."
      }
     ],
     "retry": {
      "q": "Объявление в кинотеатре. Как лучше?",
      "opts": [
       {
        "t": "Tickets are checked at the entrance.",
        "ok": true,
        "why": "В объявлении главное — билеты и проверка. Кто проверяет — неважно: пассив без by."
       },
       {
        "t": "Somebody checks tickets at the entrance.",
        "why": "*Somebody* ничего не сообщает. В объявлении главное — билеты: *are checked*."
       },
       {
        "t": "Tickets are checked by people at the entrance.",
        "why": "*by people* — лишнее: ясно, что проверяют люди. Исполнителя не называют."
       }
      ]
     }
    },
    {
     "q": "Ты рассказываешь другу, кто написал роман. Как лучше?",
     "opts": [
      {
       "t": "The Phantom of the Opera was written by Gaston Leroux.",
       "ok": true,
       "why": "Здесь важен именно автор — поэтому *by* + имя в конце."
      },
      {
       "t": "The Phantom of the Opera was written.",
       "why": "Без by пропало главное — кто автор. Если исполнитель важен, его называют: *by Gaston Leroux*."
      },
      {
       "t": "The Phantom of the Opera was written from Gaston Leroux.",
       "why": "Исполнитель в пассиве — после *by*, не from."
      }
     ],
     "retry": {
      "q": "Ты рассказываешь, кто сочинил музыку к мюзиклу. Как лучше?",
      "opts": [
       {
        "t": "The music for the musical was composed by Andrew Lloyd Webber.",
        "ok": true,
        "why": "Здесь важен именно композитор — поэтому *by* + имя в конце."
       },
       {
        "t": "The music for the musical was composed.",
        "why": "Без by пропало главное — кто композитор. Важного исполнителя называют: *by Andrew Lloyd Webber*."
       },
       {
        "t": "The music for the musical was composed with Andrew Lloyd Webber.",
        "why": "*with* — это инструмент или материал. Человек-исполнитель — после *by*."
       }
      ]
     }
    },
    {
     "q": "Вора поймали. Как лучше сказать?",
     "opts": [
      {
       "t": "The thief was caught yesterday.",
       "ok": true,
       "why": "Главное — вор и что его поймали. Кто поймал — и так ясно (полиция): пассив без by."
      },
      {
       "t": "Someone caught the thief yesterday.",
       "why": "Звучит так, будто неизвестно, кто поймал. А главное здесь — вор: *The thief was caught*."
      },
      {
       "t": "The thief caught yesterday.",
       "why": "Без was получается «вор поймал». А поймали его — нужен пассив: *was caught*."
      }
     ],
     "retry": {
      "q": "У тебя в театре украли телефон. Как лучше сказать?",
      "opts": [
       {
        "t": "My phone was stolen at the theatre.",
        "ok": true,
        "why": "Кто украл — неизвестно, главное — телефон: пассив без by."
       },
       {
        "t": "My phone stole at the theatre.",
        "why": "Телефон сам ничего не крал. Нужен пассив: *was stolen*."
       },
       {
        "t": "My phone was stolen by someone at the theatre.",
        "why": "*by someone* — лишнее: неизвестно, кто, — исполнителя просто не называют."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Новости и объявления",
   "say": "Впиши глагол из скобок в пассиве и в нужном времени.",
   "hint": "Пассив = *be* в нужном времени + *V3*: is/are sold, was/were stolen, will be built. Исполнитель — после *by*.",
   "items": [
    {
     "q": "Breaking news: the missing painting ___ (find) in an old theatre yesterday.",
     "answers": [
      "was found"
     ],
     "why": "Картину нашли (кто — неважно), yesterday — прошлое: *was found*.",
     "wrong": [
      {
       "a": [
        "found"
       ],
       "why": "Картина сама ничего не находила — нужен пассив: *was found*."
      },
      {
       "a": [
        "is found",
        "has been found"
       ],
       "why": "yesterday — прошедшее время: *was found*."
      },
      {
       "a": [
        "were found"
       ],
       "why": "painting — одна: *was found*."
      }
     ],
     "other": "Пассив: be в нужном времени + V3. yesterday — прошлое.",
     "retry": {
      "q": "Last night two paintings ___ (steal) from the city museum.",
      "answers": [
       "were stolen"
      ],
      "why": "Кто украл — неизвестно, last night — прошлое, картин две: *were stolen*.",
      "wrong": [
       {
        "a": [
         "stole"
        ],
        "why": "Картины сами ничего не крали — нужен пассив: *were stolen*."
       },
       {
        "a": [
         "was stolen"
        ],
        "why": "paintings — много: *were stolen*."
       },
       {
        "a": [
         "are stolen",
         "have been stolen"
        ],
        "why": "last night — прошедшее время: *were stolen*."
       }
      ],
      "other": "Пассив: be в нужном времени + V3. last night — прошлое."
     }
    },
    {
     "q": "Tickets for the concert ___ (sell) at the box office from 10 am every day.",
     "answers": [
      "are sold"
     ],
     "why": "Главное — билеты, а не кассир. every day — настоящее, билетов много: *are sold*.",
     "wrong": [
      {
       "a": [
        "sell"
       ],
       "why": "Билеты сами не продают — нужен пассив: *are sold*."
      },
      {
       "a": [
        "is sold"
       ],
       "why": "Tickets — много: *are sold*."
      },
      {
       "a": [
        "were sold",
        "was sold"
       ],
       "why": "every day — это всегда, настоящее время: *are sold*."
      }
     ],
     "other": "Пассив: be в нужном времени + V3. every day — настоящее.",
     "retry": {
      "q": "Bags ___ (check) at the entrance before every show.",
      "answers": [
       "are checked"
      ],
      "why": "Главное — сумки и проверка. Каждый раз — настоящее, сумок много: *are checked*.",
      "wrong": [
       {
        "a": [
         "check"
        ],
        "why": "Сумки сами ничего не проверяют — нужен пассив: *are checked*."
       },
       {
        "a": [
         "is checked"
        ],
        "why": "Bags — много: *are checked*."
       },
       {
        "a": [
         "were checked",
         "was checked"
        ],
        "why": "before every show — это всегда, настоящее время: *are checked*."
       }
      ],
      "other": "Пассив: be в нужном времени + V3. every — настоящее."
     }
    },
    {
     "q": "A new cinema ___ (build) in our town next year.",
     "answers": [
      "will be built"
     ],
     "why": "Новость о кинотеатре, строители неважны. next year — будущее: *will be built*.",
     "wrong": [
      {
       "a": [
        "will build"
       ],
       "why": "Кинотеатр сам ничего не строит — нужен пассив: *will be built*."
      },
      {
       "a": [
        "is built",
        "was built"
       ],
       "why": "next year — будущее время: *will be built*."
      },
      {
       "a": [
        "will be build"
       ],
       "why": "После be — V3: *built*."
      }
     ],
     "other": "Пассив: be в нужном времени + V3. next year — будущее.",
     "retry": {
      "q": "The winners of the dance competition ___ (announce) tomorrow.",
      "answers": [
       "will be announced"
      ],
      "why": "Главное — победители, а не тот, кто объявит. tomorrow — будущее: *will be announced*.",
      "wrong": [
       {
        "a": [
         "will announce"
        ],
        "why": "Победители сами ничего не объявят — нужен пассив: *will be announced*."
       },
       {
        "a": [
         "are announced",
         "were announced"
        ],
        "why": "tomorrow — будущее время: *will be announced*."
       },
       {
        "a": [
         "will be announce"
        ],
        "why": "После be — V3: *announced*."
       }
      ],
      "other": "Пассив: be в нужном времени + V3. tomorrow — будущее."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Нужен ли by?",
   "say": "Реши для каждого предложения: выделенная часть нужна или лишняя?",
   "hint": "*by* + исполнитель пишем, только если он важен (автор, неожиданный человек). Неизвестен (someone), неважен (people) или и так ясен (the police) — не пишем.",
   "items": [
    {
     "q": "Нужна ли выделенная часть в предложении?",
     "rows": [
      {
       "s": "My bike was stolen *by someone* last night.",
       "ok": false,
       "why": "Кто украл — неизвестно, by someone ничего не добавляет. Лучше: My bike was stolen last night.",
       "brief": "Неизвестно кто — без by."
      },
      {
       "s": "Romeo and Juliet was written *by William Shakespeare*.",
       "ok": true,
       "why": "Здесь главное — автор, поэтому by + имя нужно.",
       "brief": "Важен автор — by нужен."
      },
      {
       "s": "The robbers were arrested *by the police*.",
       "ok": false,
       "why": "И так ясно, что арестовала полиция, — by the police обычно не пишут.",
       "brief": "И так ясно — без by."
      },
      {
       "s": "English is spoken *by people* in many countries.",
       "ok": false,
       "why": "Ясно, что говорят люди. by people ничего не добавляет.",
       "brief": "by people — лишнее."
      },
      {
       "s": "This amazing poster was painted *by my little sister*!",
       "ok": true,
       "why": "Удивительно как раз то, КТО нарисовал, — это и есть новость. by нужен.",
       "brief": "Важно, кто — by нужен."
      }
     ],
     "labels": [
      "Нужна",
      "Лишняя"
     ],
     "why": "by + исполнитель оставляем, когда он важен. Неизвестный, неважный или очевидный исполнитель не называем.",
     "retry": {
      "q": "Нужна ли выделенная часть в предложении?",
      "rows": [
       {
        "s": "The window was broken *by somebody* during the night.",
        "ok": false,
        "why": "Кто разбил — неизвестно, by somebody ничего не добавляет.",
        "brief": "Неизвестно кто — без by."
       },
       {
        "s": "The Mona Lisa was painted *by Leonardo da Vinci*.",
        "ok": true,
        "why": "Главное — кто автор картины, поэтому by + имя нужно.",
        "brief": "Важен автор — by нужен."
       },
       {
        "s": "The rubbish is collected *by people* every Monday.",
        "ok": false,
        "why": "Ясно, что мусор вывозят люди. by people ничего не добавляет.",
        "brief": "by people — лишнее."
       },
       {
        "s": "The thief was caught *by the police* an hour later.",
        "ok": false,
        "why": "И так ясно, что поймала полиция, — by the police обычно не пишут.",
        "brief": "И так ясно — без by."
       },
       {
        "s": "Our school play was directed *by a famous actor*!",
        "ok": true,
        "why": "Новость как раз в том, КТО ставил спектакль. by нужен.",
        "brief": "Важно, кто — by нужен."
       }
      ],
      "labels": [
       "Нужна",
       "Лишняя"
      ],
      "why": "by + исполнитель оставляем, когда он важен. Неизвестный, неважный или очевидный исполнитель не называем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши новость в пассиве",
   "say": "Исполнителя (someone, they) не называй — он неизвестен или неважен.",
   "hint": "Пассив = *be* в нужном времени + *V3*: is/are sold, was/were stolen, will be built. Исполнитель — после *by*.",
   "items": [
    {
     "src": "Someone stole the singer's guitar after the concert.",
     "task": "Начни так: The singer's guitar …",
     "answers": [
      "The singer's guitar was stolen after the concert."
     ],
     "why": "Кто украл — неизвестно, поэтому someone убираем: *was stolen*.",
     "wrong": [
      {
       "a": [
        "The singer's guitar was stolen by someone after the concert."
       ],
       "why": "*by someone* — лишнее: неизвестно, кто, — исполнителя не называем."
      },
      {
       "a": [
        "The singer's guitar stole after the concert."
       ],
       "why": "Гитара сама не крала — нужно be + V3: *was stolen*."
      },
      {
       "a": [
        "The singer's guitar is stolen after the concert.",
        "The singer's guitar has been stolen after the concert."
       ],
       "why": "stole — прошлое, время сохраняем: *was stolen*."
      }
     ],
     "other": "Время сохраняем (stole → was stolen), someone убираем.",
     "retry": {
      "src": "Someone broke a window at the cinema last night.",
      "task": "Начни так: A window at the cinema …",
      "answers": [
       "A window at the cinema was broken last night."
      ],
      "why": "Кто разбил — неизвестно, поэтому someone убираем: *was broken*.",
      "wrong": [
       {
        "a": [
         "A window at the cinema was broken by someone last night."
        ],
        "why": "*by someone* — лишнее: неизвестно, кто, — исполнителя не называем."
       },
       {
        "a": [
         "A window at the cinema was broke last night."
        ],
        "why": "После was — V3: *broken*."
       },
       {
        "a": [
         "A window at the cinema broke last night."
        ],
        "why": "Получилось «окно разбилось само». А его разбили — нужно be + V3: *was broken*."
       }
      ],
      "other": "Время сохраняем (broke → was broken), someone убираем."
     }
    },
    {
     "src": "They will build a new ice rink next year.",
     "task": "Начни так: A new ice rink …",
     "answers": [
      "A new ice rink will be built next year."
     ],
     "why": "Строители неважны, главное — каток: *will be built*.",
     "wrong": [
      {
       "a": [
        "A new ice rink will be built by them next year."
       ],
       "why": "*by them* — лишнее: кто строит, неважно."
      },
      {
       "a": [
        "A new ice rink will build next year."
       ],
       "why": "Каток сам ничего не строит — нужно be + V3: *will be built*."
      },
      {
       "a": [
        "A new ice rink will be build next year."
       ],
       "why": "После be — V3: *built*."
      }
     ],
     "other": "Время сохраняем (will build → will be built), they убираем.",
     "retry": {
      "src": "They will show the final on TV on Sunday.",
      "task": "Начни так: The final …",
      "answers": [
       "The final will be shown on TV on Sunday."
      ],
      "why": "Кто покажет, неважно, главное — финал: *will be shown*.",
      "wrong": [
       {
        "a": [
         "The final will be shown by them on TV on Sunday."
        ],
        "why": "*by them* — лишнее: кто показывает, неважно."
       },
       {
        "a": [
         "The final will show on TV on Sunday."
        ],
        "why": "Финал сам ничего не показывает — нужно be + V3: *will be shown*."
       },
       {
        "a": [
         "The final will be show on TV on Sunday."
        ],
        "why": "После be — V3: *shown*."
       }
      ],
      "other": "Время сохраняем (will show → will be shown), they убираем."
     }
    },
    {
     "src": "They sell tickets for the show online.",
     "task": "Начни так: Tickets for the show …",
     "answers": [
      "Tickets for the show are sold online."
     ],
     "why": "Кто продаёт, неважно, главное — билеты. Их много: *are sold*.",
     "wrong": [
      {
       "a": [
        "Tickets for the show are sold by them online."
       ],
       "why": "*by them* — лишнее: кто продаёт, неважно."
      },
      {
       "a": [
        "Tickets for the show is sold online."
       ],
       "why": "Tickets — много: *are sold*."
      },
      {
       "a": [
        "Tickets for the show were sold online."
       ],
       "why": "sell — настоящее время, его сохраняем: *are sold*."
      }
     ],
     "other": "Время сохраняем (sell → are sold), they убираем.",
     "retry": {
      "src": "They clean the theatre every morning.",
      "task": "Начни так: The theatre …",
      "answers": [
       "The theatre is cleaned every morning."
      ],
      "why": "Кто убирает, неважно, главное — театр. Он один: *is cleaned*.",
      "wrong": [
       {
        "a": [
         "The theatre is cleaned by them every morning."
        ],
        "why": "*by them* — лишнее: кто убирает, неважно."
       },
       {
        "a": [
         "The theatre are cleaned every morning."
        ],
        "why": "theatre — один: *is cleaned*."
       },
       {
        "a": [
         "The theatre was cleaned every morning."
        ],
        "why": "clean — настоящее время, его сохраняем: *is cleaned*."
       }
      ],
      "other": "Время сохраняем (clean → is cleaned), they убираем."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В музее восковых фигур",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Пассив — когда важно *что случилось*: исполнитель неизвестен, неважен или и так ясен; новости, объявления. Важно *кто* — *by* + исполнитель в конце.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси и Марк собираются в музей мадам Тюссо в Лондоне.",
     "lines": [
      {
       "who": 0,
       "t": "Did you know that the first wax figures ___ by Madame Tussaud herself?",
       "opts": [
        {
         "t": "were made",
         "ok": true,
         "why": "Здесь важно, кто сделал фигуры, — сама мадам Тюссо: пассив + by."
        },
        {
         "t": "made",
         "why": "Фигуры сами ничего не делали — нужен пассив: *were made*."
        },
        {
         "t": "was made",
         "why": "figures — много: *were made*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? And how long does it take to make one figure now?"
      },
      {
       "who": 0,
       "t": "About four months. Every hair ___ by hand!",
       "opts": [
        {
         "t": "is added",
         "ok": true,
         "why": "Главное — волосы и ручная работа, а не кто именно: *is added* без исполнителя."
        },
        {
         "t": "adds",
         "why": "Волос сам себя не добавляет — нужен пассив: *is added*."
        },
        {
         "t": "is adding",
         "why": "*is adding* — «сам добавляет». А волосы добавляют — пассив: *is added*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool. By the way, my brother's phone ___ there last year.",
       "opts": [
        {
         "t": "was stolen",
         "ok": true,
         "why": "Кто украл — неизвестно: *was stolen* без исполнителя."
        },
        {
         "t": "stole",
         "why": "Телефон сам ничего не крал — нужен пассив: *was stolen*."
        },
        {
         "t": "was stolen by somebody",
         "why": "*by somebody* — лишнее: неизвестно, кто, — не называем."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Was the thief caught?"
      },
      {
       "who": 1,
       "t": "Yes, he ___ the same day.",
       "opts": [
        {
         "t": "was arrested",
         "ok": true,
         "why": "И так ясно, что арестовала полиция, — *was arrested* без by."
        },
        {
         "t": "arrested",
         "why": "Получилось «он арестовал». А арестовали его: *was arrested*."
        },
        {
         "t": "was arrest",
         "why": "После was — V3: *arrested*."
        }
       ]
      }
     ],
     "why": "Пассив — когда важно, что случилось. by + исполнитель — только если он важен (мадам Тюссо).",
     "retry": {
      "names": [
       "Anna",
       "Dan"
      ],
      "scene": "Анна купила билеты на мюзикл «Призрак оперы» и рассказывает о нём Дэну.",
      "lines": [
       {
        "who": 0,
        "t": "Dan, I've got two tickets for The Phantom of the Opera! The music ___ by Andrew Lloyd Webber.",
        "opts": [
         {
          "t": "was written",
          "ok": true,
          "why": "Важно, кто автор музыки: пассив + by Andrew Lloyd Webber."
         },
         {
          "t": "wrote",
          "why": "Музыка сама ничего не писала — нужен пассив: *was written*."
         },
         {
          "t": "was write",
          "why": "После was — V3: *written*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! Isn't it based on a book?"
       },
       {
        "who": 0,
        "t": "Yes, by Gaston Leroux. The novel ___ in France in 1910.",
        "opts": [
         {
          "t": "was published",
          "ok": true,
          "why": "Кто издал, неважно, главное — книга и год: *was published*."
         },
         {
          "t": "published",
          "why": "Роман сам ничего не издавал — нужен пассив: *was published*."
         },
         {
          "t": "was published by somebody",
          "why": "*by somebody* — лишнее: издатель здесь неважен."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool. I hope my phone is safe this time. Last year it ___ at the cinema!",
        "opts": [
         {
          "t": "was stolen",
          "ok": true,
          "why": "Кто украл — неизвестно: *was stolen* без исполнителя."
         },
         {
          "t": "stole",
          "why": "Телефон сам не крал — нужен пассив: *was stolen*."
         },
         {
          "t": "was stolen by someone",
          "why": "*by someone* — лишнее: неизвестно, кто, — не называем."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Was the thief found?"
       },
       {
        "who": 1,
        "t": "Yes, he ___ the next day.",
        "opts": [
         {
          "t": "was caught",
          "ok": true,
          "why": "И так ясно, что поймала полиция, — *was caught* без by."
         },
         {
          "t": "caught",
          "why": "Получилось «он поймал». А поймали его: *was caught*."
         },
         {
          "t": "was catched",
          "why": "V3 от catch — *caught*."
         }
        ]
       }
      ],
      "why": "Пассив — когда важно, что случилось. by + исполнитель — только если он важен (композитор)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишние исполнители",
   "hint": "*by* + исполнитель пишем, только если он важен (автор, неожиданный человек). Неизвестен (someone), неважен (people) или и так ясен (the police) — не пишем.",
   "items": [
    {
     "task": "Нажми на исполнителей после by, которых лучше убрать: они неизвестны, неважны или и так понятны.",
     "text": "My phone was stolen by someone at the theme park yesterday. The thief was caught by the police an hour later. The park was opened by the Queen in 1980. Every morning the rides are checked by workers. The park's famous rollercoaster was designed by my uncle!",
     "ok": [
      5,
      17,
      37
     ],
     "notes": {
      "27": "Открыла сама королева — это интересно и важно, by оставляем.",
      "46": "Горки придумал мой дядя — вот она, новость! by оставляем."
     },
     "why": "Лишние: by someone (неизвестно кто), by the police (и так ясно), by workers (неважно). Королева и дядя — важные исполнители.",
     "retry": {
      "task": "Нажми на исполнителей после by, которых лучше убрать: они неизвестны, неважны или и так понятны.",
      "text": "Our school's old piano was taken by somebody last week. It was found by the police in a shop. Many years ago the piano was played by Tchaikovsky himself! Now it is cleaned by people every week. The concert in its honour will be opened by a famous pianist.",
      "ok": [
       7,
       15,
       34
      ],
      "notes": {
       "27": "На пианино играл сам Чайковский — это важно, by оставляем.",
       "48": "Концерт откроет известный пианист — это интересно, by оставляем."
      },
      "why": "Лишние: by somebody (неизвестно кто), by the police (и так ясно), by people (неважно). Чайковский и пианист — важные исполнители."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Пассив = *be* в нужном времени + *V3*: is/are sold, was/were stolen, will be built. Исполнитель — после *by*.",
   "items": [
    {
     "s": "The Phantom of the Opera was wrote by Gaston Leroux.",
     "bad": 6,
     "fix": [
      "written"
     ],
     "why": "После was — V3: *written*.",
     "wrong": [
      {
       "a": [
        "write",
        "writed",
        "writen"
       ],
       "why": "V3 от write — *written*."
      }
     ],
     "pick": {
      "5": "was стоит правильно — ошибка в глаголе после него.",
      "7": "by правильный: автор важен."
     },
     "retry": {
      "s": "The first wax figures were make by Madame Tussaud.",
      "bad": 5,
      "fix": [
       "made"
      ],
      "why": "После were — V3: *made*.",
      "wrong": [
       {
        "a": [
         "maked",
         "making"
        ],
        "why": "V3 от make — *made*."
       }
      ],
      "pick": {
       "4": "were стоит правильно — ошибка в глаголе после него.",
       "6": "by правильный: важно, кто сделал фигуры."
      }
     }
    },
    {
     "s": "The film was directed from Tim Burton.",
     "bad": 4,
     "fix": [
      "by"
     ],
     "why": "Исполнитель в пассиве — после *by*.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "*with* — инструмент или материал. Человек-исполнитель — *by*."
      }
     ],
     "pick": {
      "3": "directed — верная форма V3. Ошибка в слове перед исполнителем."
     },
     "retry": {
      "s": "This song was sung from a famous opera singer.",
      "bad": 4,
      "fix": [
       "by"
      ],
      "why": "Исполнитель в пассиве — после *by*.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — инструмент или материал. Человек-исполнитель — *by*."
       }
      ],
      "pick": {
       "3": "sung — верная форма V3. Ошибка в слове перед исполнителем."
      }
     }
    },
    {
     "s": "Tickets is sold at the box office.",
     "bad": 1,
     "fix": [
      "are"
     ],
     "why": "Tickets — много: *are sold*.",
     "wrong": [
      {
       "a": [
        "was",
        "be"
       ],
       "why": "Продают всегда, билетов много: *are sold*."
      }
     ],
     "pick": {
      "2": "sold — верная форма V3. Ошибка в be."
     },
     "retry": {
      "s": "The museum are visited by millions of tourists every year.",
      "bad": 2,
      "fix": [
       "is"
      ],
      "why": "Museum — один: *is visited*.",
      "wrong": [
       {
        "a": [
         "was",
         "be"
        ],
        "why": "every year — настоящее, музей один: *is visited*."
       }
      ],
      "pick": {
       "3": "visited — верная форма V3. Ошибка в be."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*by* + исполнитель пишем, только если он важен (автор, неожиданный человек). Неизвестен (someone), неважен (people) или и так ясен (the police) — не пишем.",
   "items": [
    {
     "q": "В трёх предложениях by + исполнитель к месту. Где он лишний?",
     "cards": [
      {
       "t": "The Mona Lisa was painted by Leonardo da Vinci.",
       "why": "Подходит: автор картины важен — by нужен."
      },
      {
       "t": "Harry Potter was written by J. K. Rowling.",
       "why": "Подходит: автор книги важен — by нужен."
      },
      {
       "t": "My wallet was stolen by somebody on the bus.",
       "why": "Неизвестно, кто украл, — by somebody не пишут: *My wallet was stolen on the bus*.",
       "ok": true
      },
      {
       "t": "The telephone was invented by Alexander Graham Bell.",
       "why": "Подходит: изобретатель важен — by нужен."
      }
     ],
     "why": "by + исполнитель — когда он важен: автор, изобретатель. Неизвестного исполнителя не называем.",
     "retry": {
      "q": "В трёх предложениях by + исполнитель к месту. Где он лишний?",
      "cards": [
       {
        "t": "Romeo and Juliet was written by William Shakespeare.",
        "why": "Подходит: автор пьесы важен — by нужен."
       },
       {
        "t": "The first working TV was built by John Logie Baird.",
        "why": "Подходит: изобретатель важен — by нужен."
       },
       {
        "t": "The rubbish is collected by people every Monday.",
        "why": "Ясно, что мусор вывозят люди, — by people не пишут: *The rubbish is collected every Monday*.",
        "ok": true
       },
       {
        "t": "The Phantom of the Opera was written by Gaston Leroux.",
        "why": "Подходит: автор романа важен — by нужен."
       }
      ],
      "why": "by + исполнитель — когда он важен: автор, изобретатель. Неважного исполнителя не называем."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Пассив: кто/что + *be* + V3 (+ *by* + исполнитель, если он важен). Одно слово лишнее.",
   "items": [
    {
     "ru": "«Призрак оперы» написал Гастон Леру.",
     "words": [
      "the",
      "Phantom",
      "of",
      "the",
      "Opera",
      "was",
      "written",
      "by",
      "Gaston",
      "Leroux"
     ],
     "answer": "The Phantom of the Opera was written by Gaston Leroux.",
     "why": "Важен автор: *was written by* Gaston Leroux.",
     "extra": [
      "wrote"
     ],
     "extraWhy": {
      "wrote": "В пассиве — be + V3: was *written*, не wrote."
     },
     "other": "Начни с The Phantom of the Opera …",
     "retry": {
      "ru": "Первые восковые фигуры сделала сама мадам Тюссо.",
      "words": [
       "the",
       "first",
       "wax",
       "figures",
       "were",
       "made",
       "by",
       "Madame",
       "Tussaud",
       "herself"
      ],
      "answer": "The first wax figures were made by Madame Tussaud herself.",
      "why": "Важно, кто сделал: *were made by* Madame Tussaud.",
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "figures — много: *were* made."
      },
      "other": "Начни с The first wax figures …"
     }
    },
    {
     "ru": "Мой телефон украли в кино.",
     "words": [
      "my",
      "phone",
      "was",
      "stolen",
      "at",
      "the",
      "cinema"
     ],
     "answer": "My phone was stolen at the cinema.",
     "why": "Кто украл — неизвестно: *was stolen* без исполнителя.",
     "extra": [
      "by"
     ],
     "extraWhy": {
      "by": "by не нужен: неизвестно, кто украл, — исполнителя не называем."
     },
     "other": "Начни с My phone …",
     "retry": {
      "ru": "Вора поймали через час.",
      "words": [
       "the",
       "thief",
       "was",
       "caught",
       "an",
       "hour",
       "later"
      ],
      "answer": "The thief was caught an hour later.",
      "why": "И так ясно, кто поймал (полиция): *was caught* без исполнителя.",
      "extra": [
       "by"
      ],
      "extraWhy": {
       "by": "by не нужен: и так ясно, что поймала полиция."
      },
      "other": "Начни с The thief …",
      "alt": [
       "An hour later the thief was caught."
      ]
     },
     "alt": [
      "At the cinema my phone was stolen."
     ]
    }
   ]
  }
 ]
};
