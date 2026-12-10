/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-so-such",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "so / such",
 "title": "so и such: такой, так",
 "memo": {
  "rule": "*so* и *such* — «так, такой, столько»: усиливают. Что выбрать, зависит от того, есть ли дальше существительное.",
  "table": {
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "{b:so}",
     "so + прил. / нареч.\n(сущ. нет)",
     "This laptop is {b:so} slow!\nЭтот ноутбук такой медленный!"
    ],
    [
     "{b:so}",
     "so + {b:many / much / few / little} + сущ.",
     "There are {b:so many} apps!\nСтолько приложений!"
    ],
    [
     "{o:such a / an}",
     "such a / an + (прил.) + сущ.\n(одна штука)",
     "It's {o:such a} clever robot!\nЭто такой умный робот!"
    ],
    [
     "{o:such}",
     "such + (прил.) + сущ.\n(много штук или неисчисл.)",
     "They're {o:such} nice people!\nОни такие милые люди!"
    ],
    [
     "{o:such a lot of}",
     "such a lot of + сущ.",
     "{o:such a lot of} messages\nстолько сообщений"
    ],
    [
     "{p:so} … {p:a / an}",
     "so + прил. + a / an + сущ.\n(книжный вариант)",
     "It's {p:so} popular {p:a} museum!\nЭто такой популярный музей!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "It's so a fast computer.",
    "good": "It's such a fast computer.",
    "why": "Перед a / an + сущ. — *such*."
   },
   {
    "bad": "There are such many apps.",
    "good": "There are so many apps.",
    "why": "С many / much / few / little — только *so*."
   },
   {
    "bad": "They are such a nice people.",
    "good": "They are such nice people.",
    "why": "people — их много, поэтому без *a*."
   }
  ],
  "remember": "Дальше есть существительное — {o:such (a / an)}. Существительного нет или стоит many / much / few / little — {b:so}.",
  "note": "*such a lot of* = *so many / so much*. *so popular a museum* = *such a popular museum*, только звучит книжно. *an* — перед гласным звуком: such *an* old phone.",
  "examples": [
   {
    "en": "The new tablet is so light!",
    "ru": "Новый планшет такой лёгкий!"
   },
   {
    "en": "It was such an exciting game!",
    "ru": "Это была такая захватывающая игра!"
   },
   {
    "en": "There were so many people at the tech fair!",
    "ru": "На выставке технологий было столько людей!"
   },
   {
    "en": "We've got such a lot of homework today!",
    "ru": "Сегодня нам задали столько домашки!"
   },
   {
    "en": "It was so good a film!",
    "ru": "Это был такой хороший фильм! (книжный вариант)"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "so, such или such a?",
   "hint": "Смотри, что идёт дальше. Нет существительного или many / much / few / little — *so*. Одна штука — *such a / an*. Много штук или неисчисляемое — *such*.",
   "items": [
    {
     "q": "This laptop is ___ slow! I can't use it.",
     "opts": [
      {
       "t": "so",
       "ok": true,
       "why": "После пропуска только *slow* — существительного нет: *so slow*."
      },
      {
       "t": "such",
       "why": "*such* ставят перед существительным. Здесь его нет — *so slow*."
      },
      {
       "t": "such a",
       "why": "*such a* — перед одной штукой (such a slow laptop). Здесь существительного нет — *so slow*."
      }
     ],
     "retry": {
      "q": "My new headphones are ___ comfortable!",
      "opts": [
       {
        "t": "so",
        "ok": true,
        "why": "После пропуска только *comfortable* — существительного нет: *so comfortable*."
       },
       {
        "t": "such",
        "why": "*such* ставят перед существительным. Здесь его нет — *so comfortable*."
       },
       {
        "t": "such a",
        "why": "*such a* — перед одной штукой. Здесь существительного нет — *so comfortable*."
       }
      ]
     }
    },
    {
     "q": "It's ___ clever robot! It can talk and dance.",
     "opts": [
      {
       "t": "such a",
       "ok": true,
       "why": "Дальше прил. + одна штука (robot): *such a clever robot*."
      },
      {
       "t": "so",
       "why": "*so* не ставят перед a / an + сущ. Здесь *such a clever robot*."
      },
      {
       "t": "such",
       "why": "robot — одна штука, нужен *a*: *such a clever robot*."
      }
     ],
     "retry": {
      "q": "That was ___ amazing film!",
      "opts": [
       {
        "t": "such an",
        "ok": true,
        "why": "Дальше прил. + одна штука (film), *amazing* начинается с гласного звука: *such an amazing film*."
       },
       {
        "t": "so",
        "why": "*so* не ставят перед прил. + сущ. Здесь *such an amazing film*."
       },
       {
        "t": "such a",
        "why": "*amazing* начинается с гласного звука — нужно *an*: *such an amazing film*."
       }
      ]
     }
    },
    {
     "q": "There are ___ many apps on my phone! I can't find anything.",
     "opts": [
      {
       "t": "so",
       "ok": true,
       "why": "Перед *many* — всегда *so*: so many apps."
      },
      {
       "t": "such",
       "why": "С many / much / few / little — только *so*: so many apps."
      },
      {
       "t": "such a",
       "why": "С many / much / few / little — только *so*: so many apps."
      }
     ],
     "retry": {
      "q": "I've got ___ little free time this week!",
      "opts": [
       {
        "t": "so",
        "ok": true,
        "why": "Перед *little* — всегда *so*: so little free time."
       },
       {
        "t": "such",
        "why": "С many / much / few / little — только *so*: so little time."
       },
       {
        "t": "such a",
        "why": "С many / much / few / little — только *so*: so little time."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Какое слово нужно перед каждой фразой?",
   "hint": "Нет существительного или many / much / few / little — *so*. Одна штука — *such a / an*. Много штук или неисчисляемое (advice, weather, fun) — *such*.",
   "items": [
    {
     "cols": [
      "so",
      "such",
      "such a / an"
     ],
     "why": "so — без существительного и перед many / much / few / little; such a / an — одна штука; such — много штук или неисчисляемое.",
     "cards": [
      {
       "t": "… fast",
       "c": 0,
       "why": "Существительного нет: *so fast*."
      },
      {
       "t": "… many gadgets",
       "c": 0,
       "why": "Перед many — *so*: so many gadgets."
      },
      {
       "t": "… quickly",
       "c": 0,
       "why": "Существительного нет (quickly — наречие): *so quickly*."
      },
      {
       "t": "… useful advice",
       "c": 1,
       "why": "advice — неисчисляемое, без a: *such useful advice*."
      },
      {
       "t": "… expensive headphones",
       "c": 1,
       "why": "headphones — много, без a: *such expensive headphones*."
      },
      {
       "t": "… cool phone",
       "c": 2,
       "why": "phone — одна штука: *such a cool phone*."
      },
      {
       "t": "… old laptop",
       "c": 2,
       "why": "Одна штука, old начинается с гласного звука: *such an old laptop*."
      }
     ],
     "retry": {
      "cols": [
       "so",
       "such",
       "such a / an"
      ],
      "why": "so — без существительного и перед many / much / few / little; such a / an — одна штука; such — много штук или неисчисляемое.",
      "cards": [
       {
        "t": "… boring",
        "c": 0,
        "why": "Существительного нет: *so boring*."
       },
       {
        "t": "… much traffic",
        "c": 0,
        "why": "Перед much — *so*: so much traffic."
       },
       {
        "t": "… few people",
        "c": 0,
        "why": "Перед few — *so*: so few people."
       },
       {
        "t": "… lovely weather",
        "c": 1,
        "why": "weather — неисчисляемое, без a: *such lovely weather*."
       },
       {
        "t": "… good friends",
        "c": 1,
        "why": "friends — много, без a: *such good friends*."
       },
       {
        "t": "… interesting game",
        "c": 2,
        "why": "game — одна штука, interesting начинается с гласного звука: *such an interesting game*."
       },
       {
        "t": "… strange message",
        "c": 2,
        "why": "message — одна штука: *such a strange message*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши so, such, such a или such an",
   "hint": "Нет существительного или many / much / few / little — *so*. Одна штука — *such a*, перед гласным звуком — *such an*. Много штук или неисчисляемое — *such*.",
   "items": [
    {
     "q": "My grandad has ___ old phone — it hasn't even got a camera!",
     "answers": [
      "such an"
     ],
     "why": "phone — одна штука, *old* начинается с гласного звука: *such an old phone*.",
     "wrong": [
      {
       "a": [
        "such a"
       ],
       "why": "*old* начинается с гласного звука — нужно *an*: such an old phone."
      },
      {
       "a": [
        "so",
        "so an",
        "so a"
       ],
       "why": "Дальше прил. + сущ. — нужно *such*: such an old phone."
      },
      {
       "a": [
        "such"
       ],
       "why": "phone — одна штука, нужен артикль: *such an* old phone."
      }
     ],
     "other": "Дальше прил. + одна штука — *such a / an*.",
     "retry": {
      "q": "We had ___ awful Wi-Fi connection at the hotel!",
      "answers": [
       "such an"
      ],
      "why": "connection — одна штука, *awful* начинается с гласного звука: *such an awful connection*.",
      "wrong": [
       {
        "a": [
         "such a"
        ],
        "why": "*awful* начинается с гласного звука — нужно *an*: such an awful connection."
       },
       {
        "a": [
         "so",
         "so an",
         "so a"
        ],
        "why": "Дальше прил. + сущ. — нужно *such*: such an awful connection."
       },
       {
        "a": [
         "such"
        ],
        "why": "connection — одна штука, нужен артикль: *such an* awful connection."
       }
      ],
      "other": "Дальше прил. + одна штука — *such a / an*."
     }
    },
    {
     "q": "These are ___ expensive headphones!",
     "answers": [
      "such"
     ],
     "why": "headphones — много штук, без a: *such expensive headphones*.",
     "wrong": [
      {
       "a": [
        "so"
       ],
       "why": "Дальше прил. + сущ. — нужно *such*: such expensive headphones."
      },
      {
       "a": [
        "such an",
        "such a"
       ],
       "why": "headphones — много штук, a / an не нужен: *such* expensive headphones."
      }
     ],
     "other": "Дальше прил. + сущ. во множественном числе — *such* (без a).",
     "retry": {
      "q": "Thank you! You always give me ___ good advice!",
      "answers": [
       "such"
      ],
      "why": "advice — неисчисляемое, без a: *such good advice*.",
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "Дальше прил. + сущ. — нужно *such*: such good advice."
       },
       {
        "a": [
         "such a",
         "such an"
        ],
        "why": "advice — неисчисляемое, a не нужен: *such* good advice."
       }
      ],
      "other": "Дальше прил. + неисчисляемое сущ. — *such* (без a)."
     }
    },
    {
     "q": "There was ___ much noise in the computer room!",
     "answers": [
      "so"
     ],
     "why": "Перед *much* — всегда *so*: so much noise.",
     "wrong": [
      {
       "a": [
        "such",
        "such a"
       ],
       "why": "С many / much / few / little — только *so*: so much noise."
      }
     ],
     "other": "Перед much — *so*.",
     "retry": {
      "q": "I've got ___ a lot of messages!",
      "answers": [
       "such"
      ],
      "why": "*such a lot of* — «так много»: such a lot of messages.",
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "Говорят *such a lot of* или *so many*, а не so a lot of."
       }
      ],
      "other": "Устойчивое выражение — *such a lot of*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*such (a / an)* — перед существительным. *so* — без существительного или перед many / much / few / little.",
   "items": [
    {
     "q": "Перед какой фразой нужно such a, а не so?",
     "cards": [
      {
       "t": "… great idea",
       "ok": true,
       "why": "idea — одна штука: *such a great idea*."
      },
      {
       "t": "… tired",
       "why": "Существительного нет: *so tired*."
      },
      {
       "t": "… many photos",
       "why": "Перед many — *so*: so many photos."
      },
      {
       "t": "… carefully",
       "why": "Существительного нет (carefully — наречие): *so carefully*."
      },
      {
       "t": "… much fun",
       "why": "Перед much — *so*: so much fun."
      }
     ],
     "retry": {
      "q": "Перед какой фразой нужно so, а не such?",
      "cards": [
       {
        "t": "… expensive",
        "ok": true,
        "why": "Существительного нет: *so expensive*."
       },
       {
        "t": "… nice people",
        "why": "Есть существительное (people) — *such nice people*."
       },
       {
        "t": "… a lot of money",
        "why": "Устойчивое выражение — *such a lot of money*."
       },
       {
        "t": "… bad weather",
        "why": "Есть существительное (weather) — *such bad weather*."
       },
       {
        "t": "… old computer",
        "why": "Есть существительное (computer) — *such an old computer*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки Макса",
   "hint": "Проверь, что идёт после so / such. Существительное — *such (a / an)*. Нет существительного или many / much — *so*.",
   "items": [
    {
     "text": "My new phone is such cool! It has such a good camera, and it charges so quickly. There are such many apps on it. It was so a great present!",
     "ok": [
      4,
      19,
      26
     ],
     "notes": {
      "8": "*such a good camera* — верно: дальше прил. + одна штука.",
      "15": "*so quickly* — верно: существительного нет."
     },
     "task": "В сообщении Макса три ошибки с so / such. Нажми на неправильные слова.",
     "why": "Нужно: *so cool* (нет существительного), *so many apps* (перед many — so), *such a great present* (дальше прил. + сущ.).",
     "retry": {
      "text": "Our trip to the science museum was such interesting! We saw such amazing robots and so many gadgets. The guide spoke such fast. It was so a fun day!",
      "ok": [
       7,
       21,
       25
      ],
      "notes": {
       "11": "*such amazing robots* — верно: дальше прил. + сущ. во множественном числе.",
       "15": "*so many gadgets* — верно: перед many — so."
      },
      "task": "В сообщении Макса три ошибки с so / such. Нажми на неправильные слова.",
      "why": "Нужно: *so interesting* (нет существительного), *so fast* (нет существительного), *such a fun day* (дальше прил. + сущ.)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине гаджетов",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "so — без существительного и перед many / much / few / little. such a / an — одна штука. such — много штук или неисчисляемое.",
   "items": [
    {
     "names": [
      "Alex",
      "Zoe"
     ],
     "scene": "Алекс и Зоя выбирают смарт-часы.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this smartwatch! It's ___ cool!",
       "opts": [
        {
         "t": "so",
         "ok": true,
         "why": "Дальше только *cool*, существительного нет: *so cool*."
        },
        {
         "t": "such",
         "why": "*such* — перед существительным. Здесь его нет: *so cool*."
        },
        {
         "t": "such a",
         "why": "*such a* — перед одной штукой. Здесь существительного нет: *so cool*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, but it's ___ expensive watch! Three hundred pounds!",
       "opts": [
        {
         "t": "such an",
         "ok": true,
         "why": "Дальше прил. + одна штука, *expensive* начинается с гласного звука: *such an expensive watch*."
        },
        {
         "t": "so",
         "why": "Дальше прил. + сущ. — нужно *such*: such an expensive watch."
        },
        {
         "t": "such a",
         "why": "*expensive* начинается с гласного звука — нужно *an*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hmm. There are ___ many cheaper ones online.",
       "opts": [
        {
         "t": "so",
         "ok": true,
         "why": "Перед *many* — всегда *so*."
        },
        {
         "t": "such",
         "why": "С many / much / few / little — только *so*."
        },
        {
         "t": "such a",
         "why": "С many / much / few / little — только *so*."
        }
       ]
      },
      {
       "who": 1,
       "t": "True. And some of them have ___ good reviews!",
       "opts": [
        {
         "t": "such",
         "ok": true,
         "why": "reviews — много штук, без a: *such good reviews*."
        },
        {
         "t": "so",
         "why": "Дальше прил. + сущ. — нужно *such*: such good reviews."
        },
        {
         "t": "such a",
         "why": "reviews — много штук, a не нужен: *such good reviews*."
        }
       ]
      }
     ],
     "why": "so cool, so many — без существительного или перед many; such an expensive watch — одна штука; such good reviews — много штук.",
     "retry": {
      "names": [
       "Ben",
       "Lily"
      ],
      "scene": "Бен показывает Лили своего нового робота-пылесоса.",
      "lines": [
       {
        "who": 0,
        "t": "Meet Robby! He's ___ smart robot!",
        "opts": [
         {
          "t": "such a",
          "ok": true,
          "why": "Дальше прил. + одна штука: *such a smart robot*."
         },
         {
          "t": "so",
          "why": "Дальше прил. + сущ. — нужно *such*: such a smart robot."
         },
         {
          "t": "such",
          "why": "robot — одна штука, нужен *a*: such a smart robot."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! And he moves ___ quietly!",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "Дальше только *quietly* (наречие), существительного нет: *so quietly*."
         },
         {
          "t": "such",
          "why": "*such* — перед существительным. Здесь его нет: *so quietly*."
         },
         {
          "t": "such a",
          "why": "Здесь нет существительного: *so quietly*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and he saves me ___ a lot of time!",
        "opts": [
         {
          "t": "such",
          "ok": true,
          "why": "Устойчивое выражение — *such a lot of*."
         },
         {
          "t": "so",
          "why": "Говорят *such a lot of* или *so much*, а не so a lot of."
         },
         {
          "t": "so much",
          "why": "*so much* уже значит «так много» — дальше a lot of не нужно. Здесь *such a lot of*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you! We've got ___ little space in our flat for a robot.",
        "opts": [
         {
          "t": "so",
          "ok": true,
          "why": "Перед *little* — всегда *so*."
         },
         {
          "t": "such",
          "why": "С many / much / few / little — только *so*."
         },
         {
          "t": "such a",
          "why": "С many / much / few / little — только *so*."
         }
        ]
       }
      ],
      "why": "such a smart robot — одна штука; so quietly, so little — без существительного или перед little; such a lot of — устойчивое выражение."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение так, как сказано в задании. Смысл не меняется.",
   "hint": "so + прил. → such a / an + прил. + сущ. so many / so much → such a lot of. Книжный вариант: so + прил. + a + сущ.",
   "items": [
    {
     "src": "This robot is so clever.",
     "task": "Начни с It's и используй *such*.",
     "answers": [
      "It's such a clever robot.",
      "It is such a clever robot."
     ],
     "why": "Дальше прил. + одна штука: *such a clever robot*.",
     "wrong": [
      {
       "a": [
        "It's so clever robot.",
        "It is so clever robot.",
        "It's so a clever robot."
       ],
       "why": "Перед прил. + сущ. — *such a*: such a clever robot."
      },
      {
       "a": [
        "It's such clever robot.",
        "It is such clever robot."
       ],
       "why": "robot — одна штука, нужен *a*: such a clever robot."
      }
     ],
     "other": "Схема: It's such a + прил. + сущ.",
     "retry": {
      "src": "This game is so exciting.",
      "task": "Начни с It's и используй *such*.",
      "answers": [
       "It's such an exciting game.",
       "It is such an exciting game."
      ],
      "why": "Дальше прил. + одна штука, *exciting* начинается с гласного звука: *such an exciting game*.",
      "wrong": [
       {
        "a": [
         "It's such a exciting game.",
         "It is such a exciting game."
        ],
        "why": "*exciting* начинается с гласного звука — нужно *an*."
       },
       {
        "a": [
         "It's so exciting game.",
         "It is so exciting game.",
         "It's so an exciting game."
        ],
        "why": "Перед прил. + сущ. — *such an*: such an exciting game."
       }
      ],
      "other": "Схема: It's such an + прил. + сущ."
     }
    },
    {
     "src": "There are so many messages in my inbox.",
     "task": "Замени *so many* на выражение с *such*.",
     "answers": [
      "There are such a lot of messages in my inbox."
     ],
     "why": "*so many* = *such a lot of*.",
     "wrong": [
      {
       "a": [
        "There are such many messages in my inbox."
       ],
       "why": "С many — только so. С such говорят *such a lot of*."
      },
      {
       "a": [
        "There are such lot of messages in my inbox.",
        "There are such a lot messages in my inbox."
       ],
       "why": "Выражение целиком: *such a lot of*."
      }
     ],
     "other": "Схема: There are such a lot of messages in my inbox.",
     "retry": {
      "src": "I've got so much homework.",
      "task": "Замени *so much* на выражение с *such*.",
      "answers": [
       "I've got such a lot of homework.",
       "I have got such a lot of homework."
      ],
      "why": "*so much* = *such a lot of*.",
      "wrong": [
       {
        "a": [
         "I've got such much homework.",
         "I have got such much homework."
        ],
        "why": "С much — только so. С such говорят *such a lot of*."
       },
       {
        "a": [
         "I've got such lot of homework.",
         "I've got such a lot homework."
        ],
        "why": "Выражение целиком: *such a lot of*."
       }
      ],
      "other": "Схема: I've got such a lot of homework."
     }
    },
    {
     "src": "It was such a good game.",
     "task": "Перепиши книжным вариантом: *so* + прил. + *a* + сущ.",
     "answers": [
      "It was so good a game."
     ],
     "why": "Книжный вариант: *so good a game* = such a good game.",
     "wrong": [
      {
       "a": [
        "It was so a good game."
       ],
       "why": "Порядок: *so* + прил. + *a* + сущ.: so good a game."
      },
      {
       "a": [
        "It was so good game."
       ],
       "why": "Артикль *a* остаётся — после прилагательного: so good *a* game."
      }
     ],
     "other": "Схема: It was so + прил. + a + сущ.",
     "retry": {
      "src": "It is such a popular museum.",
      "task": "Перепиши книжным вариантом: *so* + прил. + *a* + сущ.",
      "answers": [
       "It is so popular a museum.",
       "It's so popular a museum."
      ],
      "why": "Книжный вариант: *so popular a museum* = such a popular museum.",
      "wrong": [
       {
        "a": [
         "It is so a popular museum.",
         "It's so a popular museum."
        ],
        "why": "Порядок: *so* + прил. + *a* + сущ.: so popular a museum."
       },
       {
        "a": [
         "It is so popular museum.",
         "It's so popular museum."
        ],
        "why": "Артикль *a* остаётся — после прилагательного: so popular *a* museum."
       }
      ],
      "other": "Схема: It is so + прил. + a + сущ."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери восклицания",
   "say": "Соедини начало и конец.",
   "hint": "После *so* — прил. / нареч. или many / much / little. После *such* — сущ. (с a / an, если одна штука).",
   "items": [
    {
     "pairs": [
      {
       "l": "It was such a",
       "r": "long journey!",
       "why": "*such a* + прил. + одна штука: such a long journey."
      },
      {
       "l": "There were so",
       "r": "many people!",
       "why": "*so* + many + сущ.: so many people."
      },
      {
       "l": "I've got so",
       "r": "much homework!",
       "why": "*so* + much + неисчисляемое: so much homework."
      },
      {
       "l": "They're such",
       "r": "good friends!",
       "why": "*such* + прил. + сущ. во мн. ч. (без a): such good friends."
      },
      {
       "l": "He drives so",
       "r": "carefully!",
       "why": "*so* + наречие: so carefully."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She's such an",
        "r": "amazing singer!",
        "why": "*such an* + прил. (с гласного звука) + одна штука: such an amazing singer."
       },
       {
        "l": "The film was so",
        "r": "boring!",
        "why": "*so* + прил. без сущ.: so boring."
       },
       {
        "l": "We had such",
        "r": "awful weather!",
        "why": "*such* + прил. + неисчисляемое (без a): such awful weather."
       },
       {
        "l": "There's so",
        "r": "much traffic!",
        "why": "*so* + much + неисчисляемое: so much traffic."
       },
       {
        "l": "You speak English so",
        "r": "well!",
        "why": "*so* + наречие: so well."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Есть существительное — such (a / an); a / an — только с одной штукой. Нет существительного или many / much / few / little — so.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "This is such a fast computer!",
       "ok": true,
       "why": "Всё верно: прил. + одна штука — *such a*.",
       "brief": "such a + прил. + сущ."
      },
      {
       "s": "There are such many people here!",
       "ok": false,
       "why": "С many — только *so*: so many people.",
       "brief": "so many."
      },
      {
       "s": "It's so a nice day!",
       "ok": false,
       "why": "Перед a + прил. + сущ. — *such*: such a nice day (или книжное so nice a day).",
       "brief": "such a nice day."
      },
      {
       "s": "We had such a lot of fun at the tech fair!",
       "ok": true,
       "why": "Всё верно: *such a lot of* + сущ.",
       "brief": "such a lot of."
      },
      {
       "s": "It is so popular a museum!",
       "ok": true,
       "why": "Всё верно: книжный вариант *so* + прил. + *a* + сущ.",
       "brief": "so + прил. + a + сущ."
      }
     ],
     "why": "such (a / an) — перед существительным; so — без существительного, перед many / much / few / little и в книжном so + прил. + a + сущ.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My brother is so clever!",
        "ok": true,
        "why": "Всё верно: существительного нет — *so*.",
        "brief": "so + прил."
       },
       {
        "s": "It was such boring lesson!",
        "ok": false,
        "why": "lesson — одна штука, нужен *a*: such a boring lesson.",
        "brief": "such a boring lesson."
       },
       {
        "s": "You've got so little time!",
        "ok": true,
        "why": "Всё верно: перед little — *so*.",
        "brief": "so little."
       },
       {
        "s": "They are such a nice people!",
        "ok": false,
        "why": "people — много, a не нужен: such nice people.",
        "brief": "such nice people."
       },
       {
        "s": "It was so good a film!",
        "ok": true,
        "why": "Всё верно: книжный вариант *so* + прил. + *a* + сущ.",
        "brief": "so + прил. + a + сущ."
       }
      ],
      "why": "such (a / an) — перед существительным; so — без существительного, перед many / much / few / little и в книжном so + прил. + a + сущ."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "such (a / an) + (прил.) + сущ.; so + прил. или so + many / much / few / little + сущ.",
   "items": [
    {
     "ru": "Это такое потрясающее изобретение!",
     "words": [
      "it's",
      "such",
      "an",
      "amazing",
      "invention"
     ],
     "extra": [
      "so"
     ],
     "answer": "It's such an amazing invention!",
     "why": "Прил. + одна штука: *such an amazing invention*.",
     "extraWhy": {
      "so": "*so* не ставят перед an + сущ. Нужно *such an*."
     },
     "wrong": [
      {
       "a": "It's an such amazing invention!",
       "why": "Сначала *such*, потом *an*: such an amazing invention."
      }
     ],
     "other": "Начни с It's such an…",
     "retry": {
      "ru": "Там было так много шума!",
      "words": [
       "there",
       "was",
       "so",
       "much",
       "noise"
      ],
      "extra": [
       "such"
      ],
      "answer": "There was so much noise!",
      "why": "Перед much — *so*: so much noise.",
      "extraWhy": {
       "such": "С much — только *so*."
      },
      "wrong": [
       {
        "a": "There was much so noise!",
        "why": "Сначала *so*, потом much: so much noise."
       }
      ],
      "other": "Начни с There was so much…"
     }
    },
    {
     "ru": "Они такие хорошие друзья!",
     "words": [
      "they",
      "are",
      "such",
      "good",
      "friends"
     ],
     "extra": [
      "a"
     ],
     "answer": "They are such good friends!",
     "why": "friends — много, поэтому *such* без a: such good friends.",
     "extraWhy": {
      "a": "friends — много, *a* не нужен: such good friends."
     },
     "wrong": [
      {
       "a": "They are good such friends!",
       "why": "*such* стоит перед прилагательным: such good friends."
      }
     ],
     "other": "Начни с They are such…",
     "retry": {
      "ru": "Я получил так мало сообщений!",
      "words": [
       "I",
       "got",
       "so",
       "few",
       "messages"
      ],
      "extra": [
       "such"
      ],
      "answer": "I got so few messages!",
      "why": "Перед few — *so*: so few messages.",
      "extraWhy": {
       "such": "С few — только *so*."
      },
      "wrong": [
       {
        "a": "I got few so messages!",
        "why": "Сначала *so*, потом few: so few messages."
       }
      ],
      "other": "Начни с I got so few…"
     }
    }
   ]
  }
 ]
};
