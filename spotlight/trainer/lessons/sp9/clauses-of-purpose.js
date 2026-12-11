/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-clauses-of-purpose",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Clauses of purpose",
 "title": "to, in order to, so that: говорим о цели",
 "memo": {
  "rule": "Говорим, *зачем* что-то делаем (по-русски «чтобы»). Способ зависит от того, что идёт дальше: просто глагол, кто-то + can / could или глагол с -ing.",
  "table": {
   "head": [
    "«чтобы»",
    "Дальше",
    "Пример"
   ],
   "rows": [
    [
     "{b:to}\n{b:in order to}\n{b:so as to}",
     "глагол\n(V)",
     "I saved money {b:to buy} a tablet.\nЯ копил деньги, чтобы купить планшет."
    ],
    [
     "{o:so that}",
     "кто + {o:can / will}\n(сейчас, будущее)",
     "Speak up {o:so that} we {o:can} hear you.\nГовори громче, чтобы мы тебя слышали."
    ],
    [
     "{o:so that}",
     "кто + {o:could / would}\n(прошлое)",
     "I left early {o:so that} I {o:could} get a seat.\nЯ вышел пораньше, чтобы занять место."
    ],
    [
     "{p:with the aim of}\n{p:with a view to}",
     "глагол\nс {p:-ing}",
     "They built it {p:with the aim of helping} people.\nЕго построили, чтобы помогать людям."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I went online for buy a ticket.",
    "good": "I went online to buy a ticket.",
    "why": "«Чтобы» + глагол — *to*, а не for."
   },
   {
    "bad": "Yesterday I took a taxi so that I can be on time.",
    "good": "Yesterday I took a taxi so that I could be on time.",
    "why": "Рассказ о прошлом — после *so that* ставим *could / would*."
   },
   {
    "bad": "The club opened with the aim of teach kids.",
    "good": "The club opened with the aim of teaching kids.",
    "why": "После *with the aim of* — глагол с *-ing*."
   }
  ],
  "remember": "Делает тот же человек — *to / in order to / so as to* + V. Нужно сказать, *кто* сделает (we, he, my mum), — *so that* + can / will ({o:could / would} о прошлом).",
  "note": "*in order to* и *so as to* — то же, что *to*, только официальнее. В учебнике — *with the view to* + -ing; чаще говорят *with a view to*.",
  "examples": [
   {
    "en": "I went online to check the train times.",
    "ru": "Я зашёл в интернет, чтобы посмотреть расписание поездов."
   },
   {
    "en": "Scientists use robots in order to explore other planets.",
    "ru": "Учёные используют роботов, чтобы исследовать другие планеты."
   },
   {
    "en": "I'll send you the link so that you can join the online lesson.",
    "ru": "Я пришлю тебе ссылку, чтобы ты мог подключиться к онлайн-уроку."
   },
   {
    "en": "Yesterday I left home early so that I wouldn't miss the bus.",
    "ru": "Вчера я вышел из дома пораньше, чтобы не опоздать на автобус."
   },
   {
    "en": "The club was set up with the aim of teaching kids to code.",
    "ru": "Клуб открыли, чтобы учить детей программировать."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Зачем?",
   "say": "Соедини начало предложения с целью.",
   "hint": "Подбирай по смыслу: какая цель подходит к действию? И проверь форму: to + V, so that + кто + can / could, with the aim of + -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'm saving my pocket money",
       "r": "to buy a new laptop.",
       "why": "Копить деньги, чтобы купить ноутбук: *to* + V."
      },
      {
       "l": "Dad set up a video call",
       "r": "so that Grandma could see the baby.",
       "why": "Видеозвонок — чтобы бабушка увидела малыша. Делает другой человек (Grandma), прошлое — *so that* + could."
      },
      {
       "l": "She turned up the volume",
       "r": "so as to hear the video better.",
       "why": "Сделала громче, чтобы лучше слышать: *so as to* + V."
      },
      {
       "l": "The company started the project",
       "r": "with the aim of helping old people go online.",
       "why": "Проект — чтобы помочь пожилым людям: *with the aim of* + -ing."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I use a translation app",
        "r": "to understand French websites.",
        "why": "Приложение-переводчик — чтобы понимать французские сайты: *to* + V."
       },
       {
        "l": "Mum bought a smart speaker",
        "r": "so that she could listen to the news in the kitchen.",
        "why": "Колонка — чтобы слушать новости на кухне. Прошлое — *so that* + could."
       },
       {
        "l": "We left home early",
        "r": "in order to get good seats at the tech fair.",
        "why": "Вышли пораньше, чтобы занять хорошие места: *in order to* + V."
       },
       {
        "l": "The school opened a coding club",
        "r": "with the aim of teaching students programming.",
        "why": "Кружок — чтобы учить программированию: *with the aim of* + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Тот же человек + глагол — *to*. Новый человек (we, she, Grandma) — *so that* + can / could. После *with the aim of* — -ing.",
   "items": [
    {
     "q": "I went to the shop ___ a new charger.",
     "opts": [
      {
       "t": "to buy",
       "ok": true,
       "why": "Я пошёл — я и куплю: «чтобы» + глагол — *to buy*."
      },
      {
       "t": "for buy",
       "why": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to buy*."
      },
      {
       "t": "so that buy",
       "why": "После *so that* нужно сказать, кто (so that I could buy). Короче и проще — *to buy*."
      }
     ],
     "retry": {
      "q": "Liam got up early ___ the new episode before school.",
      "opts": [
       {
        "t": "to watch",
        "ok": true,
        "why": "Лиам встал — Лиам и посмотрит: «чтобы» + глагол — *to watch*."
       },
       {
        "t": "for watch",
        "why": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to watch*."
       },
       {
        "t": "so that watch",
        "why": "После *so that* нужно сказать, кто (so that he could watch). Короче и проще — *to watch*."
       }
      ]
     }
    },
    {
     "q": "Let's turn on the camera ___ Grandma can see the baby.",
     "opts": [
      {
       "t": "so that",
       "ok": true,
       "why": "Камеру включим мы, а увидит бабушка — другой человек. Значит, *so that* + Grandma can see."
      },
      {
       "t": "to",
       "why": "После *to* идёт сразу глагол, без «кто». А здесь дальше Grandma can see — нужно *so that*."
      },
      {
       "t": "in order to",
       "why": "После *in order to* идёт сразу глагол. А здесь дальше Grandma can see — нужно *so that*."
      }
     ],
     "retry": {
      "q": "I'll send you the link ___ you can join the online lesson.",
      "opts": [
       {
        "t": "so that",
        "ok": true,
        "why": "Пришлю я, а подключишься ты — другой человек. Значит, *so that* + you can join."
       },
       {
        "t": "to",
        "why": "После *to* идёт сразу глагол, без «кто». А здесь дальше you can join — нужно *so that*."
       },
       {
        "t": "so as to",
        "why": "После *so as to* идёт сразу глагол. А здесь дальше you can join — нужно *so that*."
       }
      ]
     }
    },
    {
     "q": "The club was set up ___ young people's computer skills.",
     "opts": [
      {
       "t": "with the aim of improving",
       "ok": true,
       "why": "*with the aim of* + глагол с *-ing*: with the aim of improving."
      },
      {
       "t": "with the aim of improve",
       "why": "После *with the aim of* глагол всегда с *-ing*: improving."
      },
      {
       "t": "so that improving",
       "why": "После *so that* нужно «кто + can / could…», а не -ing. Здесь — *with the aim of improving*."
      }
     ],
     "retry": {
      "q": "The company created the app ___ more people to recycle.",
      "opts": [
       {
        "t": "with the aim of encouraging",
        "ok": true,
        "why": "*with the aim of* + глагол с *-ing*: with the aim of encouraging."
       },
       {
        "t": "with the aim of encourage",
        "why": "После *with the aim of* глагол всегда с *-ing*: encouraging."
       },
       {
        "t": "so that encouraging",
        "why": "После *so that* нужно «кто + can / could…», а не -ing. Здесь — *with the aim of encouraging*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "can или could?",
   "say": "Впиши can, will, could или would (если нужно — с not).",
   "hint": "Смотри на первую часть: сейчас или будущее — *so that* + can / will; прошлое (yesterday, last night) — *so that* + could / would.",
   "items": [
    {
     "q": "Please speak louder so that everyone at the back ___ hear you.",
     "answers": [
      "can",
      "will"
     ],
     "why": "Просьба сейчас — *so that* + *can*: everyone can hear you.",
     "wrong": [
      {
       "a": [
        "could",
        "would"
       ],
       "why": "*could / would* — для рассказа о прошлом. Здесь просьба сейчас — *can*."
      }
     ],
     "other": "Сейчас или в будущем — после *so that* ставим *can* (или *will*).",
     "retry": {
      "q": "I'll write the password on a card so that I ___ remember it tomorrow.",
      "answers": [
       "can",
       "will"
      ],
      "why": "Речь о будущем (tomorrow) — *so that* + *can / will*.",
      "wrong": [
       {
        "a": [
         "could",
         "would"
        ],
        "why": "*could / would* — для рассказа о прошлом. Здесь речь о завтра — *can / will*."
       }
      ],
      "other": "Сейчас или в будущем — после *so that* ставим *can* (или *will*)."
     }
    },
    {
     "q": "Yesterday Tom charged his phone all night so that he ___ use it on the school trip.",
     "answers": [
      "could",
      "would"
     ],
     "why": "Рассказ о прошлом (yesterday, charged) — *so that* + *could*.",
     "wrong": [
      {
       "a": [
        "can",
        "will"
       ],
       "why": "*can / will* — о настоящем и будущем. Здесь прошлое (yesterday) — *could*."
      }
     ],
     "other": "Рассказ о прошлом — после *so that* ставим *could* (или *would*).",
     "retry": {
      "q": "Last night my sister set two alarms so that she ___ wake up on time.",
      "answers": [
       "could",
       "would"
      ],
      "why": "Рассказ о прошлом (last night, set) — *so that* + *could / would*.",
      "wrong": [
       {
        "a": [
         "can",
         "will"
        ],
        "why": "*can / will* — о настоящем и будущем. Здесь прошлое (last night) — *could / would*."
       }
      ],
      "other": "Рассказ о прошлом — после *so that* ставим *could* (или *would*)."
     }
    },
    {
     "q": "Last week Max saved his project on a memory stick so that he ___ lose it.",
     "answers": [
      "wouldn't",
      "would not"
     ],
     "why": "Прошлое + «чтобы не» — *so that* + *wouldn't*.",
     "wrong": [
      {
       "a": [
        "won't",
        "will not"
       ],
       "why": "*won't* — о будущем. Здесь прошлое (last week) — *wouldn't*."
      },
      {
       "a": [
        "would"
       ],
       "why": "Смысл «чтобы *не* потерять» — нужно отрицание: *wouldn't*."
      }
     ],
     "other": "Рассказ о прошлом — после *so that* ставим *could* (или *would*).",
     "retry": {
      "q": "Yesterday Ann wrote the date in her diary so that she ___ forget it.",
      "answers": [
       "wouldn't",
       "would not"
      ],
      "why": "Прошлое + «чтобы не» — *so that* + *wouldn't*.",
      "wrong": [
       {
        "a": [
         "won't",
         "will not"
        ],
        "why": "*won't* — о будущем. Здесь прошлое (yesterday) — *wouldn't*."
       },
       {
        "a": [
         "would"
        ],
        "why": "Смысл «чтобы *не* забыть» — нужно отрицание: *wouldn't*."
       }
      ],
      "other": "Рассказ о прошлом — после *so that* ставим *could* (или *would*)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*to / in order to / so as to* + глагол. *so that* + кто + can / could. *with the aim of / with a view to* + -ing.",
   "items": [
    {
     "q": "После какого выражения нужен глагол с -ing?",
     "cards": [
      {
       "t": "with the aim of",
       "ok": true,
       "why": "После *with the aim of* — глагол с -ing: with the aim of helping."
      },
      {
       "t": "in order to",
       "why": "После *in order to* — просто глагол: in order to help."
      },
      {
       "t": "so as to",
       "why": "После *so as to* — просто глагол: so as to help."
      },
      {
       "t": "to",
       "why": "После *to* — просто глагол: to help."
      }
     ],
     "retry": {
      "q": "После какого выражения нужно сказать, кто будет делать (I can, he could)?",
      "cards": [
       {
        "t": "so that",
        "ok": true,
        "why": "После *so that* — кто + can / could: so that he could help."
       },
       {
        "t": "in order to",
        "why": "После *in order to* — сразу глагол: in order to help."
       },
       {
        "t": "so as to",
        "why": "После *so as to* — сразу глагол: so as to help."
       },
       {
        "t": "with the aim of",
        "why": "После *with the aim of* — глагол с -ing: with the aim of helping."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "say": "Какое слово нужно на месте пропуска? Разложи по столбикам.",
   "hint": "Смотри на первую часть предложения: просьба, сейчас, будущее — can / will; yesterday, last night, глагол в прошедшем — could / would.",
   "items": [
    {
     "cols": [
      "so that + can / will (сейчас, будущее)",
      "so that + could / would (прошлое)"
     ],
     "why": "Сейчас и будущее — so that + can / will; рассказ о прошлом — so that + could / would.",
     "cards": [
      {
       "t": "I'm learning English so that I … talk to people abroad.",
       "c": 0,
       "why": "Сейчас (I'm learning) — *so that I can talk*."
      },
      {
       "t": "Last summer Dad took his laptop to the beach so that he … work on holiday.",
       "c": 1,
       "why": "Прошлое (last summer, took) — *so that he could work*."
      },
      {
       "t": "Give me your number so that I … call you later.",
       "c": 0,
       "why": "Просьба сейчас — *so that I can call*."
      },
      {
       "t": "Yesterday we left early so that we … catch the first train.",
       "c": 1,
       "why": "Прошлое (yesterday, left) — *so that we could catch*."
      },
      {
       "t": "I'll leave the door open so that the cat … get in.",
       "c": 0,
       "why": "Будущее (I'll leave) — *so that the cat can get in*."
      },
      {
       "t": "Last night my sister set two alarms so that she … wake up on time.",
       "c": 1,
       "why": "Прошлое (last night, set) — *so that she could wake up*."
      }
     ],
     "retry": {
      "cols": [
       "so that + can / will (сейчас, будущее)",
       "so that + could / would (прошлое)"
      ],
      "why": "Сейчас и будущее — so that + can / will; рассказ о прошлом — so that + could / would.",
      "cards": [
       {
        "t": "Write it down so that you … remember it.",
        "c": 0,
        "why": "Просьба сейчас — *so that you can remember*."
       },
       {
        "t": "Yesterday I turned off my phone so that I … concentrate on the test.",
        "c": 1,
        "why": "Прошлое (yesterday, turned off) — *so that I could concentrate*."
       },
       {
        "t": "We're saving money so that we … buy a 3D printer.",
        "c": 0,
        "why": "Сейчас (we're saving) — *so that we can buy*."
       },
       {
        "t": "Before the flight last week Ann charged her tablet so that she … watch films.",
        "c": 1,
        "why": "Прошлое (last week, charged) — *so that she could watch*."
       },
       {
        "t": "I'm going to back up my photos so that I … keep them safe.",
        "c": 0,
        "why": "Будущее (I'm going to) — *so that I can keep*."
       },
       {
        "t": "Last night Grandpa put on his glasses so that he … read the instructions.",
        "c": 1,
        "why": "Прошлое (last night, put on) — *so that he could read*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бабушка и смартфон",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "«Чтобы» + глагол — *to*. Новый человек + прошлое — *so that* + could. *with the aim of* + -ing.",
   "items": [
    {
     "names": [
      "Mia",
      "Daniel"
     ],
     "scene": "Мия рассказывает Даниэлю, как учит бабушку пользоваться смартфоном.",
     "lines": [
      {
       "who": 0,
       "t": "I'm teaching my grandma to use a smartphone!"
      },
      {
       "who": 1,
       "t": "Cool! Why does she need one?"
      },
      {
       "who": 0,
       "t": "She needs it ___ video calls with my uncle in Australia.",
       "opts": [
        {
         "t": "to make",
         "ok": true,
         "why": "«Чтобы звонить» — *to* + глагол: to make video calls."
        },
        {
         "t": "for make",
         "why": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to make*."
        },
        {
         "t": "so that make",
         "why": "После *so that* нужно сказать, кто: so that she can make. Здесь проще — *to make*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did she find it difficult at first?"
      },
      {
       "who": 0,
       "t": "Yes, so yesterday I sat with her for two hours so that she ___ practise.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Рассказ о прошлом (yesterday, sat), и практикуется бабушка — другой человек: *so that she could*."
        },
        {
         "t": "will",
         "why": "*will* — о будущем. Здесь прошлое (yesterday): *so that she could*."
        },
        {
         "t": "to",
         "why": "После *so that she* нужен can / could, а не to: *so that she could practise*."
        }
       ]
      },
      {
       "who": 1,
       "t": "You're so patient! What's next?"
      },
      {
       "who": 0,
       "t": "She's joining an online course ___ her computer skills.",
       "opts": [
        {
         "t": "with the aim of improving",
         "ok": true,
         "why": "*with the aim of* + глагол с -ing: improving."
        },
        {
         "t": "with the aim of improve",
         "why": "После *with the aim of* глагол всегда с -ing: improving."
        },
        {
         "t": "so that improving",
         "why": "После *so that* нужно «кто + can», а не -ing. Здесь — *with the aim of improving*."
        }
       ]
      }
     ],
     "why": "to + V — «чтобы сделать»; so that + кто + could — о прошлом; with the aim of + -ing.",
     "retry": {
      "names": [
       "Nina",
       "Sam"
      ],
      "scene": "Нина спрашивает Сэма про школьный кружок робототехники.",
      "lines": [
       {
        "who": 0,
        "t": "Why did you join the robotics club?"
       },
       {
        "who": 1,
        "t": "I joined it ___ how to build robots.",
        "opts": [
         {
          "t": "to learn",
          "ok": true,
          "why": "«Чтобы научиться» — *to* + глагол: to learn."
         },
         {
          "t": "for learn",
          "why": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to learn*."
         },
         {
          "t": "so that learn",
          "why": "После *so that* нужно сказать, кто: so that I could learn. Здесь проще — *to learn*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it hard?"
       },
       {
        "who": 1,
        "t": "A bit. Last week our teacher stayed after school so that we ___ finish our robot.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Рассказ о прошлом (last week, stayed), а заканчивали другие люди (we): *so that we could*."
         },
         {
          "t": "can",
          "why": "*can* — о настоящем. Здесь прошлое (last week): *so that we could*."
         },
         {
          "t": "to",
          "why": "После *so that we* нужен can / could, а не to: *so that we could finish*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what's the robot for?"
       },
       {
        "who": 1,
        "t": "We built it ___ litter in the school garden.",
        "opts": [
         {
          "t": "with the aim of collecting",
          "ok": true,
          "why": "*with the aim of* + глагол с -ing: collecting."
         },
         {
          "t": "with the aim of collect",
          "why": "После *with the aim of* глагол всегда с -ing: collecting."
         },
         {
          "t": "so that collecting",
          "why": "После *so that* нужно «кто + can / could», а не -ing. Здесь — *with the aim of collecting*."
         }
        ]
       }
      ],
      "why": "to + V — «чтобы сделать»; so that + кто + could — о прошлом; with the aim of + -ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Соедини два предложения в одно с помощью слов из задания.",
   "hint": "*to* + глагол; *so that* + кто + could (о прошлом); *with the aim of* + глагол с -ing. Лишние слова (wanted, aimed) уходят.",
   "items": [
    {
     "src": "I bought a power bank. I wanted to charge my phone on the train.",
     "task": "Соедини с помощью *to*.",
     "answers": [
      "I bought a power bank to charge my phone on the train.",
      "I bought a power bank in order to charge my phone on the train.",
      "I bought a power bank so as to charge my phone on the train."
     ],
     "why": "Цель того же человека — *to* + глагол: to charge.",
     "wrong": [
      {
       "a": [
        "I bought a power bank for charge my phone on the train."
       ],
       "why": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to charge*."
      },
      {
       "a": [
        "I bought a power bank to charging my phone on the train."
       ],
       "why": "После *to* — просто глагол: to charge."
      }
     ],
     "other": "Схема: I bought a power bank to + глагол (charge) my phone on the train.",
     "retry": {
      "src": "Ivan went to the library. He wanted to use the computers.",
      "task": "Соедини с помощью *to*.",
      "answers": [
       "Ivan went to the library to use the computers.",
       "Ivan went to the library in order to use the computers.",
       "Ivan went to the library so as to use the computers."
      ],
      "why": "Цель того же человека — *to* + глагол: to use.",
      "wrong": [
       {
        "a": [
         "Ivan went to the library for use the computers."
        ],
        "why": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to use*."
       },
       {
        "a": [
         "Ivan went to the library to using the computers."
        ],
        "why": "После *to* — просто глагол: to use."
       }
      ],
      "other": "Схема: Ivan went to the library to + глагол (use) the computers."
     }
    },
    {
     "src": "Yesterday Mum lent me her laptop. I could finish my project.",
     "task": "Соедини с помощью *so that*.",
     "answers": [
      "Yesterday Mum lent me her laptop so that I could finish my project."
     ],
     "why": "Дала мама, а закончил я — другой человек; прошлое — *so that I could*.",
     "wrong": [
      {
       "a": [
        "Yesterday Mum lent me her laptop so that I can finish my project."
       ],
       "why": "Рассказ о прошлом (yesterday) — *could*, а не can."
      },
      {
       "a": [
        "Yesterday Mum lent me her laptop so that I could to finish my project."
       ],
       "why": "После *could* — глагол без to: could finish."
      }
     ],
     "other": "Схема: Yesterday Mum lent me her laptop so that I could finish my project.",
     "retry": {
      "src": "Last Saturday we got up at 6. We could watch the rocket launch online.",
      "task": "Соедини с помощью *so that*.",
      "answers": [
       "Last Saturday we got up at 6 so that we could watch the rocket launch online."
      ],
      "why": "Рассказ о прошлом (last Saturday) — *so that we could*.",
      "wrong": [
       {
        "a": [
         "Last Saturday we got up at 6 so that we can watch the rocket launch online."
        ],
        "why": "Рассказ о прошлом (last Saturday) — *could*, а не can."
       },
       {
        "a": [
         "Last Saturday we got up at 6 so that we could to watch the rocket launch online."
        ],
        "why": "После *could* — глагол без to: could watch."
       }
      ],
      "other": "Схема: Last Saturday we got up at 6 so that we could watch the rocket launch online."
     }
    },
    {
     "src": "The company opened a new office. It aimed to attract young programmers.",
     "task": "Соедини с помощью *with the aim of*.",
     "answers": [
      "The company opened a new office with the aim of attracting young programmers."
     ],
     "why": "*with the aim of* + глагол с -ing: attracting.",
     "wrong": [
      {
       "a": [
        "The company opened a new office with the aim of attract young programmers."
       ],
       "why": "После *with the aim of* глагол всегда с -ing: attracting."
      },
      {
       "a": [
        "The company opened a new office with the aim of to attract young programmers."
       ],
       "why": "После *of* не ставят to: with the aim of attracting."
      }
     ],
     "other": "Схема: The company opened a new office with the aim of + глагол с -ing (attracting) young programmers.",
     "retry": {
      "src": "The city started a new project. It aimed to recycle old phones.",
      "task": "Соедини с помощью *with the aim of*.",
      "answers": [
       "The city started a new project with the aim of recycling old phones."
      ],
      "why": "*with the aim of* + глагол с -ing: recycling.",
      "wrong": [
       {
        "a": [
         "The city started a new project with the aim of recycle old phones."
        ],
        "why": "После *with the aim of* глагол всегда с -ing: recycling."
       },
       {
        "a": [
         "The city started a new project with the aim of to recycle old phones."
        ],
        "why": "После *of* не ставят to: with the aim of recycling."
       }
      ],
      "other": "Схема: The city started a new project with the aim of + глагол с -ing (recycling) old phones."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Какое to значит «чтобы»?",
   "hint": "*to* = «чтобы», если после него глагол (to visit, to see). Если после него место (to London, to the office) — это «в, к».",
   "items": [
    {
     "text": "Last summer I went to London to visit my uncle. He works for a tech company and goes to the office at 7 am to avoid the traffic. On Saturday we went to the Science Museum to see the robots.",
     "ok": [
      6,
      24,
      36
     ],
     "notes": {
      "4": "*to London* — «в Лондон» (куда?). После to — место, а не глагол.",
      "18": "*to the office* — «в офис» (куда?). После to — место, а не глагол.",
      "32": "*to the Science Museum* — «в музей» (куда?). После to — место, а не глагол."
     },
     "task": "Нажми на каждое to, которое значит «чтобы».",
     "why": "«Чтобы» — *to visit*, *to avoid*, *to see*: после to стоит глагол. *to London*, *to the office*, *to the Science Museum* — «куда?».",
     "retry": {
      "text": "My cousin uses her phone to learn Spanish. Every morning she listens to a podcast to practise. Next month she's going to Madrid to meet her penfriend.",
      "ok": [
       5,
       15,
       23
      ],
      "notes": {
       "12": "*listen to* — «слушать»: to здесь часть глагола, а после него — a podcast, не глагол.",
       "21": "*going to Madrid* — «едет в Мадрид» (куда?). После to — место."
      },
      "task": "Нажми на каждое to, которое значит «чтобы».",
      "why": "«Чтобы» — *to learn*, *to practise*, *to meet*: после to стоит глагол. *listens to a podcast*, *going to Madrid* — другое to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь слово «чтобы»: to + глагол (не for); после so that в прошлом — could / would; после with the aim of — -ing.",
   "items": [
    {
     "s": "I'm learning to code for make my own games.",
     "bad": 4,
     "pick": {
      "5": "*make* на месте: после «чтобы» — глагол. Ошибка перед ним."
     },
     "fix": [
      "to",
      "in order to",
      "so as to"
     ],
     "why": "«Чтобы сделать» — *to* + глагол: to make.",
     "wrong": [
      {
       "a": [
        "so that"
       ],
       "why": "После *so that* нужно сказать, кто: so that I can make. Здесь — просто *to*."
      }
     ],
     "retry": {
      "s": "We went to the electronics shop for buy a new mouse.",
      "bad": 6,
      "pick": {
       "7": "*buy* на месте: после «чтобы» — глагол. Ошибка перед ним."
      },
      "fix": [
       "to",
       "in order to",
       "so as to"
      ],
      "why": "«Чтобы купить» — *to* + глагол: to buy.",
      "wrong": [
       {
        "a": [
         "so that"
        ],
        "why": "После *so that* нужно сказать, кто: so that we could buy. Здесь — просто *to*."
       }
      ]
     }
    },
    {
     "s": "Yesterday I closed the window so that I can hear the teacher better.",
     "bad": 8,
     "pick": {
      "5": "*so that* на месте. Ошибка дальше.",
      "6": "*so that* на месте. Ошибка дальше."
     },
     "fix": [
      "could"
     ],
     "why": "Рассказ о прошлом (yesterday, closed) — *so that I could*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "*will* — о будущем. Здесь прошлое: *could*."
      }
     ],
     "retry": {
      "s": "Last night I put my phone in another room so that I can sleep better.",
      "bad": 12,
      "pick": {
       "9": "*so that* на месте. Ошибка дальше.",
       "10": "*so that* на месте. Ошибка дальше."
      },
      "fix": [
       "could"
      ],
      "why": "Рассказ о прошлом (last night, put) — *so that I could*.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "*will* — о будущем. Здесь прошлое: *could*."
       }
      ]
     }
    },
    {
     "s": "Our school started a club with the aim of improve students' computer skills.",
     "bad": 9,
     "pick": {
      "7": "*with the aim of* — верное выражение. Ошибка в глаголе после него."
     },
     "fix": [
      "improving"
     ],
     "why": "После *with the aim of* — глагол с *-ing*: improving.",
     "wrong": [
      {
       "a": [
        "improved",
        "improves"
       ],
       "why": "После *with the aim of* — только -ing: improving."
      }
     ],
     "retry": {
      "s": "The app was made with the aim of help people learn languages.",
      "bad": 8,
      "pick": {
       "6": "*with the aim of* — верное выражение. Ошибка в глаголе после него."
      },
      "fix": [
       "helping"
      ],
      "why": "После *with the aim of* — глагол с *-ing*: helping.",
      "wrong": [
       {
        "a": [
         "helped",
         "helps"
        ],
        "why": "После *with the aim of* — только -ing: helping."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "to / in order to / so as to + V; so that + кто + can (сейчас) / could (прошлое); with the aim of + -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I phoned Sam to ask about the homework.",
       "ok": true,
       "why": "Всё верно: «чтобы спросить» — *to ask*.",
       "brief": "to + V."
      },
      {
       "s": "She went to the shop for buy some batteries.",
       "ok": false,
       "why": "«Чтобы купить» — *to buy*, а не for buy.",
       "brief": "to buy, не for buy."
      },
      {
       "s": "Turn on the subtitles so that you can understand the film.",
       "ok": true,
       "why": "Всё верно: просьба сейчас — *so that you can*.",
       "brief": "so that + can."
      },
      {
       "s": "Speak slowly so as everyone understands.",
       "ok": false,
       "why": "После *so as* нужно *to* + глагол. Если дальше «кто» (everyone) — *so that everyone can understand*.",
       "brief": "Новый человек — so that."
      },
      {
       "s": "He joined the club with the aim of making new friends.",
       "ok": true,
       "why": "Всё верно: *with the aim of* + -ing.",
       "brief": "with the aim of + -ing."
      }
     ],
     "why": "to / in order to / so as to + V; so that + кто + can / could; with the aim of + -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I opened my laptop to check my emails.",
        "ok": true,
        "why": "Всё верно: «чтобы проверить» — *to check*.",
        "brief": "to + V."
       },
       {
        "s": "He came here for help me.",
        "ok": false,
        "why": "«Чтобы помочь» — *to help*, а не for help.",
        "brief": "to help, не for help."
       },
       {
        "s": "Leave a message so that I can call you back.",
        "ok": true,
        "why": "Всё верно: просьба сейчас — *so that I can*.",
        "brief": "so that + can."
       },
       {
        "s": "The museum was built with the aim of teach children about science.",
        "ok": false,
        "why": "После *with the aim of* — глагол с -ing: *teaching*.",
        "brief": "with the aim of teaching."
       },
       {
        "s": "Yesterday we took a taxi so that we wouldn't be late.",
        "ok": true,
        "why": "Всё верно: прошлое + «чтобы не» — *so that we wouldn't*.",
        "brief": "Прошлое — so that + wouldn't."
       }
      ],
      "why": "to / in order to / so as to + V; so that + кто + can / could; with the aim of + -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала действие, потом цель: to + глагол или so that + кто + can / could.",
   "items": [
    {
     "ru": "Я пользуюсь приложением, чтобы учить новые слова.",
     "words": [
      "I",
      "use",
      "an",
      "app",
      "to",
      "learn",
      "new",
      "words"
     ],
     "extra": [
      "for"
     ],
     "answer": "I use an app to learn new words.",
     "why": "«Чтобы учить» — *to* + глагол: to learn.",
     "extraWhy": {
      "for": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to learn*."
     },
     "wrong": [
      {
       "a": "I use an app learn to new words.",
       "why": "Сначала *to*, потом глагол: to learn."
      }
     ],
     "other": "Начни с I use an app, потом цель: to learn new words.",
     "retry": {
      "ru": "Она купила принтер, чтобы печатать свои фотографии.",
      "words": [
       "she",
       "bought",
       "a",
       "printer",
       "to",
       "print",
       "her",
       "photos"
      ],
      "extra": [
       "for"
      ],
      "answer": "She bought a printer to print her photos.",
      "why": "«Чтобы печатать» — *to* + глагол: to print.",
      "extraWhy": {
       "for": "*for* не ставят перед глаголом в значении «чтобы». Нужно *to print*."
      },
      "wrong": [
       {
        "a": "She bought a printer print to her photos.",
        "why": "Сначала *to*, потом глагол: to print."
       }
      ],
      "other": "Начни с She bought a printer, потом цель: to print her photos."
     }
    },
    {
     "ru": "Говори громче, чтобы все тебя слышали.",
     "words": [
      "speak",
      "louder",
      "so",
      "that",
      "everyone",
      "can",
      "hear",
      "you"
     ],
     "extra": [
      "could"
     ],
     "answer": "Speak louder so that everyone can hear you.",
     "why": "Просьба сейчас, а слышать будут другие (everyone): *so that everyone can hear*.",
     "extraWhy": {
      "could": "*could* — для рассказа о прошлом. Здесь просьба сейчас — *can*."
     },
     "wrong": [
      {
       "a": "Speak louder so that can everyone hear you.",
       "why": "После *so that* сначала кто (everyone), потом can: so that everyone can hear."
      }
     ],
     "other": "Начни с Speak louder, потом so that + кто + can + глагол.",
     "retry": {
      "ru": "Вчера я записал пароль, чтобы не забыть его.",
      "words": [
       "yesterday",
       "I",
       "wrote",
       "down",
       "the",
       "password",
       "so",
       "that",
       "I",
       "wouldn't",
       "forget",
       "it"
      ],
      "extra": [
       "won't"
      ],
      "answer": "Yesterday I wrote down the password so that I wouldn't forget it.",
      "alt": [
       "Yesterday I wrote the password down so that I wouldn't forget it.",
       "I wrote down the password yesterday so that I wouldn't forget it."
      ],
      "why": "Рассказ о прошлом + «чтобы не» — *so that I wouldn't*.",
      "extraWhy": {
       "won't": "*won't* — о будущем. Здесь прошлое (yesterday) — *wouldn't*."
      },
      "wrong": [
       {
        "a": "Yesterday I wrote down the password so that wouldn't I forget it.",
        "why": "После *so that* сначала кто (I), потом wouldn't: so that I wouldn't forget."
       }
      ],
      "other": "Начни с Yesterday I wrote down the password, потом so that I wouldn't…"
     }
    }
   ]
  }
 ]
};
