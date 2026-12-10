/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-must-mustnt",
 "grade": 7,
 "group": "10+",
 "module": "Module 8 · Green issues",
 "topic": "must/mustn't",
 "title": "must / mustn't: правила и запреты",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*must* — «должен, обязательно»: правило или обязанность. *mustn't* — «нельзя»: запрет. После них — глагол в начальной форме, без *to*.",
  "table": {
   "head": [
    "",
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "{g:must}\n«должен, нужно, обязательно»",
     "You {g:must} put litter in the bin.\nМусор нужно бросать в урну."
    ],
    [
     "{r:−}",
     "{r:mustn't} = must not\n«нельзя»",
     "You {r:mustn't} feed the animals.\nЖивотных кормить нельзя."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма одна для всех: he must, she must",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I, you, we, they",
      "We {g:must} {b:save} water.\nМы должны экономить воду."
     ],
     [
      "he, she, it",
      "Tom {g:must} {b:feed} his dog.\nТом должен кормить свою собаку."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to turn off the lights.",
    "good": "You must turn off the lights.",
    "why": "После must — глагол без *to*."
   },
   {
    "bad": "She musts recycle paper.",
    "good": "She must recycle paper.",
    "why": "У must нет окончания *-s*."
   },
   {
    "bad": "You don't must pick the flowers.",
    "good": "You mustn't pick the flowers.",
    "why": "Запрет — *mustn't*, без don't."
   }
  ],
  "remember": "{g:must} — надо, {r:mustn't} — нельзя. После них глагол без *to* и без *-s*.",
  "note": "В mustn't буква t в середине не произносится: [ˈmʌsnt].",
  "examples": [
   {
    "en": "You must keep your dog on a lead in the park.",
    "ru": "В парке собаку нужно держать на поводке."
   },
   {
    "en": "We mustn't waste water.",
    "ru": "Нам нельзя тратить воду зря."
   },
   {
    "en": "Visitors mustn't light fires in the forest.",
    "ru": "Посетителям нельзя разводить костры в лесу."
   },
   {
    "en": "We must all recycle our rubbish.",
    "ru": "Мы все должны сдавать мусор в переработку."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Правила заповедника",
   "say": "Соедини правило с его смыслом.",
   "hint": "*must* — нужно, обязательно. *mustn't* — нельзя.",
   "items": [
    {
     "pairs": [
      {
       "l": "You must keep dogs on a lead.",
       "r": "Собак нужно держать на поводке.",
       "why": "*must* — обязательно: собака должна быть на поводке."
      },
      {
       "l": "You mustn't feed the animals.",
       "r": "Кормить животных нельзя.",
       "why": "*mustn't* — запрет: кормить нельзя."
      },
      {
       "l": "You must stay on the paths.",
       "r": "Ходить можно только по тропинкам.",
       "why": "*must* — обязательно: держаться тропинок."
      },
      {
       "l": "You mustn't light fires.",
       "r": "Разводить костры нельзя.",
       "why": "*mustn't* — запрет: костры разводить нельзя."
      },
      {
       "l": "You must take your litter home.",
       "r": "Мусор нужно унести с собой.",
       "why": "*must* — обязательно: мусор уносим с собой."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You must wash your hands.",
        "r": "Нужно мыть руки.",
        "why": "*must* — обязательно: руки моем."
       },
       {
        "l": "You mustn't touch the animals.",
        "r": "Трогать животных нельзя.",
        "why": "*mustn't* — запрет: трогать нельзя."
       },
       {
        "l": "You must close the gate.",
        "r": "Калитку нужно закрывать.",
        "why": "*must* — обязательно: калитку закрываем."
       },
       {
        "l": "You mustn't throw stones.",
        "r": "Бросать камни нельзя.",
        "why": "*mustn't* — запрет: камни бросать нельзя."
       },
       {
        "l": "You must stay with your teacher.",
        "r": "Нужно держаться рядом с учителем.",
        "why": "*must* — обязательно: держимся рядом с учителем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "must или mustn't?",
   "say": "Прочитай, что случилось, и выбери правило.",
   "hint": "Подумай: это делать *нужно* или *нельзя*? Нужно — must, нельзя — mustn't.",
   "items": [
    {
     "q": "Bears are dangerous. In the safari park you ___ get out of the car.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Медведи опасны — выходить из машины *нельзя*: *mustn't*."
      },
      {
       "t": "must",
       "why": "*must* — «нужно, обязательно». А выходить из машины рядом с медведями опасно — это запрет: *mustn't*."
      },
      {
       "t": "don't must",
       "why": "Так не говорят. Запрет — одно слово *mustn't* (must not), без don't."
      }
     ],
     "retry": {
      "q": "Turtles lay their eggs on this beach at night. You ___ use lights on the beach.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Свет пугает черепах — включать его *нельзя*: *mustn't*."
       },
       {
        "t": "must",
        "why": "*must* — «нужно». А свет на пляже черепахам мешает — это запрет: *mustn't*."
       },
       {
        "t": "don't must",
        "why": "Так не говорят. Запрет — одно слово *mustn't* (must not), без don't."
       }
      ]
     }
    },
    {
     "q": "Plastic is very bad for the sea. You ___ put plastic bottles in the recycling bin.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Бутылки *нужно* класть в контейнер для переработки — *must*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». А класть бутылки в контейнер как раз нужно: *must*."
      },
      {
       "t": "must to",
       "why": "После *must* глагол идёт без *to*: must + глагол."
      }
     ],
     "retry": {
      "q": "Water is precious. We ___ turn off the tap when we brush our teeth.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Воду нужно беречь — кран *надо* закрывать: *must*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». А кран как раз нужно закрывать: *must*."
       },
       {
        "t": "must to",
        "why": "После *must* глагол идёт без *to*: must + глагол."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первый день в «Зелёном клубе»",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Нужно, обязательно — *must*. Нельзя — *mustn't*. После них глагол без to и без -s.",
   "items": [
    {
     "names": [
      "Leo",
      "Emma"
     ],
     "scene": "Эмма впервые пришла в школьный «Зелёный клуб». Лео рассказывает ей правила.",
     "lines": [
      {
       "who": 0,
       "t": "Welcome to the Green Club! Rule number one: you ___ come to the meetings every Friday.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Приходить на встречи — обязанность: *must*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». А на встречи как раз нужно приходить: *must*."
        },
        {
         "t": "must to",
         "why": "После *must* глагол идёт без *to*: must + глагол."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK! Look at these tomatoes in the garden. Can I pick them?"
      },
      {
       "who": 0,
       "t": "No, you ___ pick them. They aren't ready yet.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Помидоры ещё не созрели — рвать *нельзя*: *mustn't*."
        },
        {
         "t": "must",
         "why": "*must* — «нужно». Но Лео говорит No — это запрет: *mustn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what about the rubbish from the school party?"
      },
      {
       "who": 0,
       "t": "We ___ sort it: paper, plastic and glass.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Сортировать мусор — обязанность: *must*."
        },
        {
         "t": "musts",
         "why": "У *must* нет окончания -s: we must."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». А мусор как раз нужно сортировать: *must*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Got it. Sort the rubbish, don't pick the tomatoes. I ___ forget!",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "«Мне нельзя забыть» — *mustn't* forget."
        },
        {
         "t": "don't must",
         "why": "Так не говорят. Запрет — *mustn't*, без don't."
        }
       ]
      }
     ],
     "why": "Обязанность — *must*, запрет — *mustn't*. После них глагол без to, у must нет -s.",
     "retry": {
      "names": [
       "Mr Wood",
       "Ruby"
      ],
      "scene": "Руби с классом приехала в заповедник. Смотритель мистер Вуд рассказывает правила.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, everyone! First rule: you ___ stay with your group.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Держаться группы — обязательно: *must*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». А с группой как раз нужно оставаться: *must*."
         },
         {
          "t": "must to",
          "why": "После *must* глагол идёт без *to*: must + глагол."
         }
        ]
       },
       {
        "who": 1,
        "t": "Look, there are some ducks on the lake! Can we give them some bread?"
       },
       {
        "who": 0,
        "t": "No, you ___ feed them. Bread is bad for ducks.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Хлеб уткам вреден — кормить *нельзя*: *mustn't*."
         },
         {
          "t": "must",
          "why": "*must* — «нужно». Но смотритель говорит No — это запрет: *mustn't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What about our sandwich wrappers?"
       },
       {
        "who": 0,
        "t": "Everybody ___ take their litter home.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Уносить мусор с собой — обязанность: *must*."
         },
         {
          "t": "musts",
          "why": "У *must* нет окончания -s, даже после everybody: everybody must."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». А мусор как раз нужно унести: *must*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Stay with the group, don't feed the ducks. We ___ forget!",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "«Нам нельзя забыть» — *mustn't* forget."
         },
         {
          "t": "don't must",
          "why": "Так не говорят. Запрет — *mustn't*, без don't."
         }
        ]
       }
      ],
      "why": "Обязанность — *must*, запрет — *mustn't*. После них глагол без to, у must нет -s."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши must или mustn't",
   "say": "Пойми по смыслу, нужно это делать или нельзя.",
   "hint": "Нужно, обязательно — *must*. Нельзя — *mustn't*.",
   "items": [
    {
     "q": "You ___ swim in the lake. The water is very cold and deep.",
     "answers": [
      "mustn't",
      "must not"
     ],
     "why": "Вода холодная и глубокая — купаться *нельзя*: *mustn't*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «нужно». А купаться в опасном озере нельзя: *mustn't*."
      }
     ],
     "other": "Впиши *must* (нужно) или *mustn't* (нельзя).",
     "retry": {
      "q": "You ___ walk on the ice. It's too thin.",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "Лёд тонкий — ходить по нему *нельзя*: *mustn't*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «нужно». А по тонкому льду ходить нельзя: *mustn't*."
       }
      ],
      "other": "Впиши *must* (нужно) или *mustn't* (нельзя)."
     }
    },
    {
     "q": "Our planet is in danger. We ___ protect it.",
     "answers": [
      "must"
     ],
     "why": "Планету *нужно* защищать — *must*.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». А планету как раз нужно защищать: *must*."
      },
      {
       "a": [
        "must to"
       ],
       "why": "После *must* глагол идёт без *to*: must + глагол."
      }
     ],
     "other": "Впиши *must* (нужно) или *mustn't* (нельзя).",
     "retry": {
      "q": "Paper comes from trees. We ___ recycle old newspapers.",
      "answers": [
       "must"
      ],
      "why": "Старые газеты *нужно* сдавать в переработку — *must*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». А газеты как раз нужно сдавать: *must*."
       },
       {
        "a": [
         "must to"
        ],
        "why": "После *must* глагол идёт без *to*: must + глагол."
       }
      ],
      "other": "Впиши *must* (нужно) или *mustn't* (нельзя)."
     }
    },
    {
     "q": "Electricity isn't free! You ___ leave the lights on when you go out.",
     "answers": [
      "mustn't",
      "must not"
     ],
     "why": "Оставлять свет включённым *нельзя*: *mustn't*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «нужно». А оставлять свет включённым как раз нельзя: *mustn't*."
      }
     ],
     "other": "Впиши *must* (нужно) или *mustn't* (нельзя).",
     "retry": {
      "q": "Trees give us air. People ___ cut down the rainforests.",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "Вырубать тропические леса *нельзя*: *mustn't*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «нужно». А вырубать леса нельзя: *mustn't*."
       }
      ],
      "other": "Впиши *must* (нужно) или *mustn't* (нельзя)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "После must — глагол без *to* и без *-s*. Сам must тоже без -s.",
   "items": [
    {
     "task": "В записке три ошибки. Нажми на три неверных слова.",
     "text": "Camping rules: everyone must help with the tents. Tom musts collect wood. We must to wash the plates. Mia must cooks dinner. We mustn't leave rubbish in the forest.",
     "ok": [
      9,
      14,
      20
     ],
     "notes": {
      "3": "*Everyone must help* — верно: must + глагол.",
      "23": "*We mustn't leave* — верно: запрет, глагол без to."
     },
     "why": "Ошибки: *musts* → must (без -s), *must to wash* → must wash (без to), *must cooks* → must cook (глагол без -s).",
     "retry": {
      "task": "В записке три ошибки. Нажми на три неверных слова.",
      "text": "Rules for our Green Day: everybody musts bring a bag for rubbish. We must collect plastic in the park. Ann must takes photos. We must to be careful near the river. You mustn't touch broken glass.",
      "ok": [
       6,
       21,
       25
      ],
      "notes": {
       "13": "*We must collect* — верно: must + глагол.",
       "32": "*You mustn't touch* — верно: запрет, глагол без to."
      },
      "why": "Ошибки: *musts* → must (без -s), *must takes* → must take (глагол без -s), *must to be* → must be (без to)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Табличка → правило",
   "say": "Перепиши надпись как правило. Напиши всё предложение.",
   "hint": "Запрет (Don't…) — *You mustn't* + глагол. Просьба-требование (Please…) — *You must* + глагол.",
   "items": [
    {
     "src": "Don't feed the ducks!",
     "task": "Начни с You mustn't …",
     "answers": [
      "You mustn't feed the ducks.",
      "You must not feed the ducks."
     ],
     "why": "Запрет: *You mustn't* + глагол без to.",
     "wrong": [
      {
       "a": [
        "You mustn't to feed the ducks.",
        "You must not to feed the ducks."
       ],
       "why": "После mustn't глагол без *to*."
      },
      {
       "a": [
        "You don't must feed the ducks."
       ],
       "why": "Запрет — *mustn't*, без don't."
      },
      {
       "a": [
        "You must feed the ducks."
       ],
       "why": "*must* — «нужно». А на табличке запрет: *mustn't*."
      }
     ],
     "other": "Начни так: You mustn't … — и поставь глагол из таблички.",
     "retry": {
      "src": "Don't pick the flowers!",
      "task": "Начни с You mustn't …",
      "answers": [
       "You mustn't pick the flowers.",
       "You must not pick the flowers."
      ],
      "why": "Запрет: *You mustn't* + глагол без to.",
      "wrong": [
       {
        "a": [
         "You mustn't to pick the flowers.",
         "You must not to pick the flowers."
        ],
        "why": "После mustn't глагол без *to*."
       },
       {
        "a": [
         "You don't must pick the flowers."
        ],
        "why": "Запрет — *mustn't*, без don't."
       },
       {
        "a": [
         "You must pick the flowers."
        ],
        "why": "*must* — «нужно». А на табличке запрет: *mustn't*."
       }
      ],
      "other": "Начни так: You mustn't … — и поставь глагол из таблички."
     }
    },
    {
     "src": "Please close the gate.",
     "task": "Начни с You must …",
     "answers": [
      "You must close the gate."
     ],
     "why": "Требование: *You must* + глагол без to.",
     "wrong": [
      {
       "a": [
        "You must to close the gate."
       ],
       "why": "После *must* глагол идёт без *to*: must + глагол."
      },
      {
       "a": [
        "You mustn't close the gate.",
        "You must not close the gate."
       ],
       "why": "*mustn't* — «нельзя». А калитку как раз нужно закрыть: *must*."
      }
     ],
     "other": "Начни так: You must … — и поставь глагол из таблички.",
     "retry": {
      "src": "Please put your litter in the bin.",
      "task": "Начни с You must …",
      "answers": [
       "You must put your litter in the bin."
      ],
      "why": "Требование: *You must* + глагол без to.",
      "wrong": [
       {
        "a": [
         "You must to put your litter in the bin."
        ],
        "why": "После *must* глагол идёт без *to*: must + глагол."
       },
       {
        "a": [
         "You mustn't put your litter in the bin.",
         "You must not put your litter in the bin."
        ],
        "why": "*mustn't* — «нельзя». А мусор как раз нужно бросать в урну: *must*."
       }
      ],
      "other": "Начни так: You must … — и поставь глагол из таблички."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный ли перевод?",
   "hint": "*must* — нужно, обязательно. *mustn't* — нельзя (а не «не обязательно»).",
   "items": [
    {
     "q": "Правильно ли переведено правило?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "*You must wear a helmet.* — Шлем надевать обязательно.",
       "ok": true,
       "why": "Верно: *must* — обязательно.",
       "brief": "must — обязательно."
      },
      {
       "s": "*You mustn't use your phone.* — Телефоном пользоваться нужно.",
       "ok": false,
       "why": "*mustn't* — «нельзя»: Телефоном пользоваться нельзя.",
       "brief": "mustn't — нельзя."
      },
      {
       "s": "*We must save energy.* — Мы должны экономить энергию.",
       "ok": true,
       "why": "Верно: *must* — должны.",
       "brief": "must — должны."
      },
      {
       "s": "*Visitors mustn't feed the bears.* — Посетители должны кормить медведей.",
       "ok": false,
       "why": "*mustn't* — «нельзя»: Посетителям нельзя кормить медведей.",
       "brief": "mustn't — нельзя."
      },
      {
       "s": "*You mustn't touch the plants.* — Растения трогать нельзя.",
       "ok": true,
       "why": "Верно: *mustn't* — нельзя.",
       "brief": "mustn't — нельзя."
      }
     ],
     "why": "*must* — нужно, обязательно; *mustn't* — нельзя.",
     "retry": {
      "q": "Правильно ли переведено правило?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "*You must switch off the lights.* — Свет нужно выключать.",
        "ok": true,
        "why": "Верно: *must* — нужно.",
        "brief": "must — нужно."
       },
       {
        "s": "*You mustn't swim here.* — Здесь нужно плавать.",
        "ok": false,
        "why": "*mustn't* — «нельзя»: Здесь плавать нельзя.",
        "brief": "mustn't — нельзя."
       },
       {
        "s": "*We mustn't waste paper.* — Нам нельзя тратить бумагу зря.",
        "ok": true,
        "why": "Верно: *mustn't* — нельзя.",
        "brief": "mustn't — нельзя."
       },
       {
        "s": "*Dogs must stay on a lead.* — Собаки должны быть на поводке.",
        "ok": true,
        "why": "Верно: *must* — должны.",
        "brief": "must — должны."
       },
       {
        "s": "*You mustn't climb the trees.* — По деревьям лазить обязательно.",
        "ok": false,
        "why": "*mustn't* — «нельзя»: По деревьям лазить нельзя.",
        "brief": "mustn't — нельзя."
       }
      ],
      "why": "*must* — нужно, обязательно; *mustn't* — нельзя."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери правило",
   "say": "Одно слово лишнее.",
   "hint": "Порядок: кто → *must / mustn't* → глагол без to → остальное.",
   "items": [
    {
     "ru": "Мы должны выключать свет, когда выходим из комнаты.",
     "words": [
      "we",
      "must",
      "turn",
      "off",
      "the",
      "lights",
      "when",
      "we",
      "leave",
      "the",
      "room"
     ],
     "extra": [
      "to"
     ],
     "answer": "We must turn off the lights when we leave the room.",
     "alt": [
      "When we leave the room we must turn off the lights.",
      "We must turn the lights off when we leave the room."
     ],
     "why": "*must* + глагол без to: We must turn off the lights.",
     "extraWhy": {
      "to": "После must *to* не ставится: must turn off."
     },
     "other": "Начни с We must …",
     "retry": {
      "ru": "Мы должны сортировать мусор дома.",
      "words": [
       "we",
       "must",
       "sort",
       "our",
       "rubbish",
       "at",
       "home"
      ],
      "extra": [
       "to"
      ],
      "answer": "We must sort our rubbish at home.",
      "alt": [
       "At home we must sort our rubbish."
      ],
      "why": "*must* + глагол без to: We must sort our rubbish.",
      "extraWhy": {
       "to": "После must *to* не ставится: must sort."
      },
      "other": "Начни с We must …"
     }
    },
    {
     "ru": "Нельзя бросать пластиковые пакеты в море.",
     "words": [
      "you",
      "mustn't",
      "throw",
      "plastic",
      "bags",
      "into",
      "the",
      "sea"
     ],
     "extra": [
      "don't"
     ],
     "answer": "You mustn't throw plastic bags into the sea.",
     "alt": [],
     "why": "Запрет: *You mustn't* + глагол.",
     "extraWhy": {
      "don't": "Запрет — одно слово *mustn't*, don't не нужен."
     },
     "other": "Начни с You mustn't …",
     "retry": {
      "ru": "Нельзя оставлять мусор на пляже.",
      "words": [
       "you",
       "mustn't",
       "leave",
       "rubbish",
       "on",
       "the",
       "beach"
      ],
      "extra": [
       "don't"
      ],
      "answer": "You mustn't leave rubbish on the beach.",
      "alt": [],
      "why": "Запрет: *You mustn't* + глагол.",
      "extraWhy": {
       "don't": "Запрет — одно слово *mustn't*, don't не нужен."
      },
      "other": "Начни с You mustn't …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Странное правило",
   "hint": "Прочитай каждое правило и подумай: разумно ли это? must — нужно, mustn't — нельзя.",
   "items": [
    {
     "q": "Правила зоопарка. Какое правило написано наоборот: вместо must нужно mustn't?",
     "cards": [
      {
       "t": "You must put your hands in the cages.",
       "ok": true,
       "why": "Совать руки в клетки опасно — это запрет: You *mustn't* put your hands in the cages."
      },
      {
       "t": "You mustn't feed the animals.",
       "why": "Разумно: кормить животных нельзя."
      },
      {
       "t": "You must stay behind the fence.",
       "why": "Разумно: оставаться за ограждением нужно."
      },
      {
       "t": "You mustn't shout at the animals.",
       "why": "Разумно: кричать на животных нельзя."
      },
      {
       "t": "You must keep your ticket.",
       "why": "Разумно: билет нужно сохранить."
      }
     ],
     "why": "Все правила разумные, кроме одного: руки в клетки совать *нельзя* — mustn't.",
     "retry": {
      "q": "Правила похода. Какое правило написано наоборот: вместо must нужно mustn't?",
      "cards": [
       {
        "t": "You must drink water from the river.",
        "ok": true,
        "why": "Пить сырую речную воду опасно — это запрет: You *mustn't* drink water from the river."
       },
       {
        "t": "You mustn't walk alone at night.",
        "why": "Разумно: гулять одному ночью нельзя."
       },
       {
        "t": "You must wear good boots.",
        "why": "Разумно: хорошие ботинки нужны."
       },
       {
        "t": "You mustn't make a noise at night.",
        "why": "Разумно: шуметь ночью нельзя."
       },
       {
        "t": "You must take a map.",
        "why": "Разумно: карту нужно взять."
       }
      ],
      "why": "Все правила разумные, кроме одного: пить речную воду *нельзя* — mustn't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Проверь форму (must без -s, глагол после него без -s) и смысл (нужно или нельзя?).",
   "items": [
    {
     "s": "Every pupil musts bring a plastic bottle for recycling.",
     "bad": 2,
     "fix": [
      "must"
     ],
     "why": "У *must* нет окончания -s: every pupil must.",
     "retry": {
      "s": "Tim musts take the rubbish out every evening.",
      "bad": 1,
      "fix": [
       "must"
      ],
      "why": "У *must* нет окончания -s: Tim must."
     }
    },
    {
     "s": "Kate must feeds the rabbits every morning.",
     "bad": 2,
     "fix": [
      "feed"
     ],
     "why": "После must глагол без -s: must *feed*.",
     "wrong": [
      {
       "a": [
        "to feed"
       ],
       "why": "После must глагол без to: must feed."
      }
     ],
     "pick": {
      "1": "*must* — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "The ranger must checks the trees every week.",
      "bad": 3,
      "fix": [
       "check"
      ],
      "why": "После must глагол без -s: must *check*.",
      "wrong": [
       {
        "a": [
         "to check"
        ],
        "why": "После must глагол без to: must check."
       }
      ]
     }
    },
    {
     "s": "It's dangerous! You must swim in this river.",
     "bad": 3,
     "fix": [
      "mustn't",
      "must not"
     ],
     "why": "Опасно — значит купаться *нельзя*: You mustn't swim.",
     "wrong": [
      {
       "a": [
        "don't must"
       ],
       "why": "Запрет — *mustn't*, без don't."
      }
     ],
     "retry": {
      "s": "The cliffs are very high. You must go near the edge.",
      "bad": 6,
      "fix": [
       "mustn't",
       "must not"
      ],
      "why": "Скалы высокие — подходить к краю *нельзя*: You mustn't go.",
      "wrong": [
       {
        "a": [
         "don't must"
        ],
        "why": "Запрет — *mustn't*, без don't."
       }
      ]
     }
    }
   ]
  }
 ]
};
