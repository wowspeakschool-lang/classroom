/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-articles-zero",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: the cake I bought, go to school, play tennis on Monday",
 "video": "10+/Zero article vs the.mp4",
 "memo": {
  "rule": "{p:the} — когда понятно, *какой именно* предмет: о нём уже говорили или это ясно из ситуации. *Без артикля* — имена, спорт, дни, месяцы, праздники, языки, еда и напитки, а ещё school, hospital, bed, когда речь об их *назначении*.",
  "tables": [
   {
    "title": "the — понятно, какой именно",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "уже говорили",
      "I bought a cake and a pie. {p:The} cake was delicious.\nЯ купил торт и пирог. Торт был вкусный."
     ],
     [
      "ясно из ситуации",
      "Pass me {p:the} salt, please.\nПередай соль, пожалуйста."
     ],
     [
      "уточнили, какой",
      "{p:The} bread from this bakery is great.\nХлеб из этой пекарни отличный."
     ]
    ]
   },
   {
    "title": "Без артикля",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*по назначению*:\nschool, hospital,\nchurch, bed",
      "Tom is in hospital.\nТом в больнице (лечится).\nMum went to {p:the} hospital.\nМама пошла в больницу (навестить)."
     ],
     [
      "*имена, спорт, игры*",
      "Lily plays tennis and chess.\nЛили играет в теннис и шахматы."
     ],
     [
      "*дни, месяцы, праздники*",
      "on Monday, in May, at Christmas\nв понедельник, в мае, на Рождество"
     ],
     [
      "*языки, цвета*",
      "Kate speaks French. Red is my favourite colour.\nКейт говорит по-французски. Красный — мой любимый цвет."
     ],
     [
      "*еда, напитки,\nзавтрак, обед, ужин*",
      "We have lunch at one. I like tea.\nМы обедаем в час. Я люблю чай."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We go to the school by bus.",
    "good": "We go to school by bus.",
    "why": "Идём учиться — по назначению, без артикля."
   },
   {
    "bad": "She plays the football.",
    "good": "She plays football.",
    "why": "Спорт — без артикля."
   },
   {
    "bad": "I bought a dress. A dress is blue.",
    "good": "I bought a dress. The dress is blue.",
    "why": "О платье уже сказали → *the*."
   }
  ],
  "remember": "*play the guitar*, но *play football*: инструмент — с the, спорт и игры — без артикля.",
  "note": "Идём в школу или больницу *не по назначению* (на собрание, навестить кого-то) — нужен the: Mum went to the school to talk to my teacher.",
  "examples": [
   {
    "en": "I bought a cake and some juice. The cake was delicious.",
    "ru": "Я купил торт и сок. Торт был очень вкусный."
   },
   {
    "en": "Grandma goes to church on Sundays.",
    "ru": "Бабушка ходит в церковь по воскресеньям."
   },
   {
    "en": "It's late. Go to bed!",
    "ru": "Уже поздно. Иди спать!"
   },
   {
    "en": "We have breakfast at eight on Saturdays.",
    "ru": "По субботам мы завтракаем в восемь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "the или без артикля?",
   "say": "«Без артикля» — значит ничего не ставим.",
   "hint": "Уже говорили или ясно, какой именно → *the*. Школа, больница, кровать по назначению, спорт, дни, языки, еда → без артикля.",
   "items": [
    {
     "q": "I bought a shirt and a jumper. ___ shirt was only £10.",
     "opts": [
      {
       "t": "The",
       "ok": true,
       "why": "О рубашке уже сказали (a shirt) → теперь ясно, какая: *The shirt*."
      },
      {
       "t": "A",
       "why": "Рубашку уже упомянули. Во второй раз — *the*: *The shirt*."
      },
      {
       "t": "без артикля",
       "why": "Перед shirt (одна рубашка) без артикля нельзя. О ней уже говорили → *The shirt*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "Mum got a skirt and a top in the sale. ___ top is green.",
      "opts": [
       {
        "t": "The",
        "ok": true,
        "why": "О кофточке уже сказали (a top) → ясно, какая: *The top*."
       },
       {
        "t": "A",
        "why": "Кофточку уже упомянули. Во второй раз — *the*: *The top*."
       },
       {
        "t": "без артикля",
        "why": "Перед top (одна кофточка) без артикля нельзя. О ней уже говорили → *The top*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "My little brother goes to ___ school at eight o'clock.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Идёт учиться — по назначению → без артикля: *goes to school*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "Он идёт в школу учиться, а не в здание по делу → без артикля: *goes to school*."
      },
      {
       "t": "a",
       "why": "Речь о том, что брат ходит учиться, а не о какой-то одной школе → *goes to school*."
      }
     ],
     "retry": {
      "q": "It's very late, kids. Time to go to ___ bed!",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Идти спать — по назначению → без артикля: *go to bed*.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "*the bed* — конкретная кровать как предмет. А лечь спать — по назначению → *go to bed*."
       },
       {
        "t": "a",
        "why": "Речь о том, чтобы лечь спать, а не о какой-то кровати → *go to bed*."
       }
      ]
     }
    },
    {
     "q": "Our family always has ___ dinner at seven.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Завтрак, обед, ужин — без артикля: *has dinner*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "Ужин как приём пищи — без артикля: *has dinner*."
      },
      {
       "t": "a",
       "why": "Ужин как приём пищи — без артикля: *has dinner*."
      }
     ],
     "retry": {
      "q": "On Sundays we have ___ breakfast in the garden.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Завтрак, обед, ужин — без артикля: *have breakfast*.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "Завтрак как приём пищи — без артикля: *have breakfast*."
       },
       {
        "t": "a",
        "why": "Завтрак как приём пищи — без артикля: *have breakfast*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После шопинга",
   "hint": "Уже говорили → *the*. Дни недели, спорт, языки — без артикля («—»). Больница по назначению — без артикля, навестить кого-то — the.",
   "items": [
    {
     "names": [
      "Lily",
      "Sam"
     ],
     "scene": "Лили рассказывает Сэму, что купила.",
     "lines": [
      {
       "who": 0,
       "t": "Look! I bought a T-shirt and a cap at the market."
      },
      {
       "who": 1,
       "t": "Cool! Is ___ T-shirt for you?",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "О футболке уже сказали (a T-shirt) → *the T-shirt*."
        },
        {
         "t": "a",
         "why": "Футболку уже упомянули — во второй раз *the*."
        },
        {
         "t": "—",
         "why": "Перед одной футболкой без артикля нельзя. О ней уже говорили → *the T-shirt*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, it's for my cousin. He plays ___ for the school team.",
       "opts": [
        {
         "t": "basketball",
         "ok": true,
         "why": "Спорт — без артикля: *plays basketball*."
        },
        {
         "t": "the basketball",
         "why": "Перед видом спорта артикль не ставят: *plays basketball*."
        },
        {
         "t": "a basketball",
         "why": "*a basketball* — «баскетбольный мяч». А играть в баскетбол — *play basketball*."
        }
       ]
      },
      {
       "who": 1,
       "t": "When is his birthday?"
      },
      {
       "who": 0,
       "t": "On ___. But he's in hospital with a broken leg, so I'm going to the hospital to visit him.",
       "opts": [
        {
         "t": "Friday",
         "ok": true,
         "why": "Дни недели — без артикля: *on Friday*."
        },
        {
         "t": "the Friday",
         "why": "Дни недели — без артикля: *on Friday*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Poor thing! Say hello from me."
      }
     ],
     "why": "the T-shirt — уже говорили; basketball, Friday — спорт и день без артикля; in hospital — лечится, to the hospital — навестить.",
     "retry": {
      "names": [
       "Lily",
       "Sam"
      ],
      "scene": "Сэм рассказывает Лили о выходных.",
      "lines": [
       {
        "who": 1,
        "t": "On Saturday I bought a book and a magazine."
       },
       {
        "who": 0,
        "t": "What's ___ book about?",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "О книге уже сказали (a book) → *the book*."
         },
         {
          "t": "a",
          "why": "Книгу уже упомянули — во второй раз *the*."
         },
         {
          "t": "—",
          "why": "Перед одной книгой без артикля нельзя. О ней уже говорили → *the book*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's about Spain. It's in ___, so I'm learning lots of new words.",
        "opts": [
         {
          "t": "Spanish",
          "ok": true,
          "why": "Языки — без артикля: *in Spanish*."
         },
         {
          "t": "the Spanish",
          "why": "Перед названием языка артикль не ставят: *in Spanish*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Do you want to play ___ with me on Sunday morning?",
        "opts": [
         {
          "t": "chess",
          "ok": true,
          "why": "Игры — без артикля: *play chess*."
         },
         {
          "t": "the chess",
          "why": "Перед названием игры артикль не ставят: *play chess*."
         },
         {
          "t": "a chess",
          "why": "chess — название игры, без артикля: *play chess*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry, I can't. We go to ___ on Sunday mornings.",
        "opts": [
         {
          "t": "church",
          "ok": true,
          "why": "Ходить в церковь на службу — по назначению → без артикля: *go to church*."
         },
         {
          "t": "the church",
          "why": "Идут на службу — по назначению → без артикля: *go to church*."
         }
        ]
       }
      ],
      "why": "the book — уже говорили; Spanish, chess — язык и игра без артикля; go to church — по назначению."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "the или без артикля?",
   "say": "Что нужно на месте точек?",
   "hint": "Уже говорили или ясно, какой именно → *the*. По назначению, спорт, дни, месяцы, праздники, языки, еда → без артикля.",
   "items": [
    {
     "cols": [
      "*the*",
      "*без артикля*"
     ],
     "why": "the — уже говорили или ясно, какой именно. Без артикля — по назначению, спорт, дни, праздники, языки, еда.",
     "cards": [
      {
       "t": "I've got a hamster. … hamster's name is Bob.",
       "c": 0,
       "why": "О хомяке уже сказали → *The hamster's name…*"
      },
      {
       "t": "Can you close … window, please?",
       "c": 0,
       "why": "Ясно из ситуации, о каком окне речь — в этой комнате → *the window*."
      },
      {
       "t": "Dad went to … school to talk to my teacher.",
       "c": 0,
       "why": "Папа пошёл в школу не учиться, а поговорить → *the school*."
      },
      {
       "t": "My birthday is in … May.",
       "c": 1,
       "why": "Месяцы — без артикля: *in May*."
      },
      {
       "t": "We play … volleyball after school.",
       "c": 1,
       "why": "Спорт — без артикля: *play volleyball*."
      },
      {
       "t": "Do you speak … German?",
       "c": 1,
       "why": "Языки — без артикля: *speak German*."
      },
      {
       "t": "We give presents at … Christmas.",
       "c": 1,
       "why": "Праздники — без артикля: *at Christmas*."
      }
     ],
     "retry": {
      "cols": [
       "*the*",
       "*без артикля*"
      ],
      "why": "the — уже говорили или ясно, какой именно. Без артикля — по назначению, спорт, дни, праздники, языки, цвета, напитки.",
      "cards": [
       {
        "t": "We bought a pizza and some salad. … pizza was cold.",
        "c": 0,
        "why": "О пицце уже сказали → *The pizza was cold.*"
       },
       {
        "t": "Where's … remote control?",
        "c": 0,
        "why": "Ясно, о каком пульте речь — о нашем, домашнем → *the remote control*."
       },
       {
        "t": "Grandad went to … hospital to visit his friend.",
        "c": 0,
        "why": "Дедушка пошёл в больницу не лечиться, а навестить → *the hospital*."
       },
       {
        "t": "I go swimming on … Tuesdays.",
        "c": 1,
        "why": "Дни недели — без артикля: *on Tuesdays*."
       },
       {
        "t": "Her favourite colour is … green.",
        "c": 1,
        "why": "Цвета — без артикля: *green*."
       },
       {
        "t": "Grandma drinks … green tea every day.",
        "c": 1,
        "why": "Напитки — без артикля: *drinks green tea*."
       },
       {
        "t": "My sister is good at … tennis.",
        "c": 1,
        "why": "Спорт — без артикля: *tennis*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "По назначению или нет?",
   "say": "Впиши слово из скобок — с the или без него.",
   "hint": "Учиться, лечиться, спать, молиться — по назначению → *без артикля*. Пришли по другому делу (навестить, поговорить, починить) → *the*.",
   "items": [
    {
     "q": "Grandad is ill. He's in ___ (hospital) for a week.",
     "answers": [
      "hospital"
     ],
     "why": "Дедушка там лечится — по назначению → *in hospital*.",
     "wrong": [
      {
       "a": [
        "the hospital",
        "a hospital"
       ],
       "why": "Он лечится, это назначение больницы → без артикля: *in hospital*."
      }
     ],
     "other": "Впиши слово hospital — подумай, нужен ли артикль.",
     "retry": {
      "q": "My cousin is ill, so she can't go to ___ (school) today.",
      "answers": [
       "school"
      ],
      "why": "Учиться — по назначению → *go to school*.",
      "wrong": [
       {
        "a": [
         "the school",
         "a school"
        ],
        "why": "Речь об учёбе, это назначение школы → без артикля: *go to school*."
       }
      ],
      "other": "Впиши слово school — подумай, нужен ли артикль."
     }
    },
    {
     "q": "We went to ___ (hospital) to take Grandad some fruit.",
     "answers": [
      "the hospital"
     ],
     "why": "Мы пришли не лечиться, а навестить дедушку → *the hospital*.",
     "wrong": [
      {
       "a": [
        "hospital"
       ],
       "why": "Мы не лечимся — мы навещаем дедушку. Это не назначение больницы → *the hospital*."
      },
      {
       "a": [
        "a hospital"
       ],
       "why": "Это та больница, где лежит дедушка, — понятно, какая → *the hospital*."
      }
     ],
     "other": "Подумай: пришли лечиться или по другому делу?",
     "retry": {
      "q": "Mum went to ___ (school) to see my teacher.",
      "answers": [
       "the school"
      ],
      "why": "Мама пришла не учиться, а поговорить с учителем → *the school*.",
      "wrong": [
       {
        "a": [
         "school"
        ],
        "why": "Мама не учится — она пришла по делу. Это не назначение школы → *the school*."
       },
       {
        "a": [
         "a school"
        ],
        "why": "Это моя школа — понятно, какая → *the school*."
       }
      ],
      "other": "Подумай: пришла учиться или по другому делу?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Уже говорили → *the*. Спорт, игры, дни, месяцы, праздники, языки, еда и напитки, school/bed по назначению → без артикля.",
   "items": [
    {
     "q": "Правильно ли стоят артикли?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "the — уже говорили или ясно, какой именно; без артикля — спорт, дни, праздники, языки, еда, назначение.",
     "rows": [
      {
       "s": "We play the chess on Fridays.",
       "ok": false,
       "why": "Игры — без артикля: *We play chess on Fridays.*",
       "brief": "Игры — без артикля."
      },
      {
       "s": "Emma goes to bed at ten.",
       "ok": true,
       "why": "Ложиться спать — по назначению → *go to bed*. Всё верно.",
       "brief": "go to bed — без артикля."
      },
      {
       "s": "I've got a new phone. The phone is black.",
       "ok": true,
       "why": "О телефоне уже сказали → *The phone*. Всё верно.",
       "brief": "Уже говорили → the."
      },
      {
       "s": "My dad drinks the coffee every morning.",
       "ok": false,
       "why": "Напитки вообще — без артикля: *drinks coffee*.",
       "brief": "Напитки — без артикля."
      },
      {
       "s": "We eat turkey at Christmas.",
       "ok": true,
       "why": "Праздники и еда — без артикля. Всё верно.",
       "brief": "Праздник и еда — без артикля."
      }
     ],
     "retry": {
      "q": "Правильно ли стоят артикли?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "the — уже говорили или ясно, какой именно; без артикля — спорт, дни, праздники, языки, еда, назначение.",
      "rows": [
       {
        "s": "Tom speaks the English very well.",
        "ok": false,
        "why": "Языки — без артикля: *speaks English*.",
        "brief": "Языки — без артикля."
       },
       {
        "s": "We have lunch at school.",
        "ok": true,
        "why": "Обед — без артикля; at school — по назначению. Всё верно.",
        "brief": "Обед и школа — без артикля."
       },
       {
        "s": "I bought a jacket. A jacket was cheap.",
        "ok": false,
        "why": "О куртке уже сказали → *The jacket was cheap.*",
        "brief": "Уже говорили → the."
       },
       {
        "s": "My favourite month is June.",
        "ok": true,
        "why": "Месяцы — без артикля. Всё верно.",
        "brief": "Месяцы — без артикля."
       },
       {
        "s": "Ben is in the bed with a cold.",
        "ok": false,
        "why": "Лежит больной в постели — по назначению → *in bed*.",
        "brief": "in bed — без артикля."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Почему нет артикля?",
   "hint": "Без артикля пишут имена, спорт, дни, месяцы, праздники и языки.",
   "items": [
    {
     "task": "Нажми на все имена, виды спорта, дни, месяцы, праздники и языки — перед ними нет артикля.",
     "text": "On Saturdays Lily plays tennis with her dad. In July she learns French at a summer camp. At Christmas she always gets a new racket.",
     "ok": [
      1,
      2,
      4,
      9,
      12,
      18
     ],
     "notes": {
      "7": "*dad* — артикля нет из-за *her* (её папа).",
      "16": "*camp* — с артиклем a: какой-то летний лагерь.",
      "24": "*racket* — с артиклем a: новая ракетка."
     },
     "why": "Saturdays — день, Lily — имя, tennis — спорт, July — месяц, French — язык, Christmas — праздник: всё без артикля.",
     "retry": {
      "task": "Нажми на все имена, виды спорта, дни, месяцы, праздники и языки — перед ними нет артикля.",
      "text": "Max loves football and plays every Sunday. In August his team goes to a camp in the mountains. On Mondays he also studies Italian with a tutor.",
      "ok": [
       0,
       2,
       6,
       8,
       19,
       23
      ],
      "notes": {
       "10": "*team* — артикля нет из-за *his* (его команда).",
       "14": "*camp* — с артиклем a: какой-то лагерь.",
       "26": "*tutor* — с артиклем a: какой-то репетитор.",
       "17": "*mountains* — с артиклем the."
      },
      "why": "Max — имя, football — спорт, Sunday и Mondays — дни, August — месяц, Italian — язык: всё без артикля."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Когда о предмете уже сказали, во второй раз нужен *the*.",
   "items": [
    {
     "s": "Dad bought a melon and some grapes. A melon was very sweet.",
     "bad": 7,
     "fix": [
      "The"
     ],
     "why": "О дыне уже сказали (a melon) → во второй раз *the*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Дыню уже упомянули — нужно *the*, а не a/an."
      }
     ],
     "pick": {
      "2": "*a* перед melon — верно: о дыне говорим впервые."
     },
     "retry": {
      "s": "I ordered a burger and a milkshake. A burger was huge!",
      "bad": 7,
      "fix": [
       "The"
      ],
      "why": "О бургере уже сказали (a burger) → во второй раз *the*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "Бургер уже упомянули — нужно *the*, а не a/an."
       }
      ],
      "pick": {
       "2": "*a* перед burger — верно: о бургере говорим впервые.",
       "5": "*a* перед milkshake — верно: о коктейле говорим впервые."
      }
     }
    },
    {
     "s": "There's a new bakery in our street. A bakery opens at seven.",
     "bad": 7,
     "fix": [
      "The"
     ],
     "why": "О пекарне уже сказали → во второй раз *the*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Пекарню уже упомянули — нужно *the*, а не a/an."
      }
     ],
     "pick": {
      "1": "*a* перед new bakery — верно: о пекарне говорим впервые."
     },
     "retry": {
      "s": "Mum found a nice dress in a shop. A dress was half price.",
      "bad": 8,
      "fix": [
       "The"
      ],
      "why": "О платье уже сказали → во второй раз *the*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "Платье уже упомянули — нужно *the*, а не a/an."
       }
      ],
      "pick": {
       "2": "*a* перед nice dress — верно: о платье говорим впервые."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Без артикля — по назначению (go to bed), спорт, игры, дни, языки. the — когда ясно, какой именно.",
   "items": [
    {
     "q": "В трёх фразах артикль не нужен. В какой нужен?",
     "why": "go to bed, play chess, on Friday — без артикля. Pass … salt — ясно, какая соль (на столе) → the.",
     "cards": [
      {
       "t": "Pass me … salt, please.",
       "ok": true,
       "why": "Ясно из ситуации, какая соль — та, что на столе → *the salt*. Это лишнее."
      },
      {
       "t": "go to … bed",
       "why": "Ложиться спать — по назначению → без артикля. Подходит."
      },
      {
       "t": "play … chess",
       "why": "Игры — без артикля. Подходит."
      },
      {
       "t": "on … Friday",
       "why": "Дни недели — без артикля. Подходит."
      }
     ],
     "retry": {
      "q": "В трёх фразах артикль не нужен. В какой нужен?",
      "why": "at Easter, speak Russian, have lunch — без артикля. Turn off … light — ясно, какой свет → the.",
      "cards": [
       {
        "t": "Turn off … light, please.",
        "ok": true,
        "why": "Ясно из ситуации, какой свет — в этой комнате → *the light*. Это лишнее."
       },
       {
        "t": "at … Easter",
        "why": "Праздники — без артикля. Подходит."
       },
       {
        "t": "speak … Russian",
        "why": "Языки — без артикля. Подходит."
       },
       {
        "t": "have … lunch",
        "why": "Обед — без артикля. Подходит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Спорт, дни, по назначению (school, bed) — без артикля.",
   "items": [
    {
     "ru": "Мы играем в баскетбол по пятницам.",
     "words": [
      "We",
      "play",
      "basketball",
      "on",
      "Fridays"
     ],
     "extra": [
      "the"
     ],
     "answer": "We play basketball on Fridays.",
     "alt": [
      "On Fridays we play basketball."
     ],
     "why": "Спорт и дни недели — без артикля.",
     "extraWhy": {
      "the": "Перед видом спорта и днём недели артикль не нужен."
     },
     "retry": {
      "ru": "Мы катаемся на коньках по субботам.",
      "words": [
       "We",
       "go",
       "skating",
       "on",
       "Saturdays"
      ],
      "extra": [
       "the"
      ],
      "answer": "We go skating on Saturdays.",
      "alt": [
       "On Saturdays we go skating."
      ],
      "why": "Дни недели — без артикля: *on Saturdays*.",
      "extraWhy": {
       "the": "Перед днём недели артикль не нужен."
      }
     }
    },
    {
     "ru": "Моя сестра ложится спать в десять.",
     "words": [
      "My",
      "sister",
      "goes",
      "to",
      "bed",
      "at",
      "ten"
     ],
     "extra": [
      "the"
     ],
     "answer": "My sister goes to bed at ten.",
     "why": "Ложиться спать — по назначению → *go to bed*.",
     "extraWhy": {
      "the": "go to bed — ложиться спать, без артикля."
     },
     "retry": {
      "ru": "Мой брат ходит в школу пешком.",
      "words": [
       "My",
       "brother",
       "walks",
       "to",
       "school"
      ],
      "extra": [
       "the"
      ],
      "answer": "My brother walks to school.",
      "why": "Ходить учиться — по назначению → *to school*.",
      "extraWhy": {
       "the": "Он идёт учиться — по назначению, без артикля: *to school*."
      }
     },
     "alt": [
      "At ten my sister goes to bed."
     ]
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини фразу и смысл",
   "hint": "Без артикля — по назначению (учиться, лечиться, спать). С the — пришли по другому делу или говорим о самом здании, предмете.",
   "items": [
    {
     "pairs": [
      {
       "l": "go to school",
       "r": "ходить учиться",
       "why": "По назначению → без артикля."
      },
      {
       "l": "go to the school",
       "r": "пойти в школу по делу",
       "why": "Не учиться, а по другому делу → *the school*."
      },
      {
       "l": "be in hospital",
       "r": "лежать в больнице, лечиться",
       "why": "По назначению → без артикля."
      },
      {
       "l": "go to the hospital",
       "r": "пойти в больницу навестить",
       "why": "Не лечиться, а навестить → *the hospital*."
      },
      {
       "l": "go to bed",
       "r": "ложиться спать",
       "why": "По назначению → без артикля."
      },
      {
       "l": "sit on the bed",
       "r": "сидеть на кровати",
       "why": "Говорим о самой кровати как о предмете → *the bed*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "go to church",
        "r": "ходить на службу",
        "why": "По назначению → без артикля."
       },
       {
        "l": "go to the church",
        "r": "пойти к зданию церкви (посмотреть)",
        "why": "Не на службу, а по другому делу → *the church*."
       },
       {
        "l": "be at school",
        "r": "быть на уроках",
        "why": "По назначению → без артикля."
       },
       {
        "l": "be at the school",
        "r": "быть в здании школы (на концерте)",
        "why": "Не учиться, а по другому делу → *the school*."
       },
       {
        "l": "be in bed",
        "r": "лежать в постели",
        "why": "По назначению → без артикля."
       },
       {
        "l": "make the bed",
        "r": "заправлять кровать",
        "why": "Говорим о самой кровати → *the bed*."
       }
      ]
     }
    }
   ]
  }
 ]
};
