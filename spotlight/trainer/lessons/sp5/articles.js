/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-articles",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "Articles (a/an/the/zero)",
 "title": "Артикли: a, the или без артикля",
 "memo": {
  "rule": "Перед существительным в английском почти всегда стоит маленькое слово: *a/an* — «какой-то, один», *the* — «тот самый». А иногда не нужно ничего.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:a / an}",
     "говорим о предмете *впервые*;\nзначит «один, какой-то»",
     "I can see {b:a} white cat.\nЯ вижу белую кошку."
    ],
    [
     "{o:the}",
     "о предмете *уже говорили*\nили ясно, о каком речь",
     "I've got a cat. {o:The} cat is black.\nУ меня есть кошка. Она чёрная."
    ],
    [
     "{p:ничего}",
     "*много* предметов или *вещество* — вообще",
     "They sell toys.\nОни продают игрушки.\nDo you like milk?\nТы любишь молоко?"
    ],
    [
     "{p:ничего}",
     "перед ним уже есть\n*my, this, some, two, Tom's*",
     "This is {p:my} bag.\nЭто моя сумка.\nHe has {p:three} brothers.\nУ него три брата."
    ]
   ]
  },
  "tables": [
   {
    "title": "a или an",
    "head": [
     "",
     "Перед каким звуком",
     "Пример"
    ],
    "rows": [
     [
      "{b:a}",
      "согласный",
      "{b:a} bookshop, {b:a} new toy"
     ],
     [
      "{b:an}",
      "гласный (a, e, i, o, u)",
      "{b:an} apple, {b:an} old shop"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I've got a dog. A dog is very funny.",
    "good": "I've got a dog. The dog is very funny.",
    "why": "Во второй раз — уже *the*."
   },
   {
    "bad": "This is a my bag.",
    "good": "This is my bag.",
    "why": "Есть *my* — артикль не нужен."
   },
   {
    "bad": "Bees make the honey.",
    "good": "Bees make honey.",
    "why": "Мёд вообще, вещество — без артикля."
   }
  ],
  "remember": "Впервые и один → {b:a/an}. Уже знаем, о чём речь → {o:the}. Много вообще, вещество или есть my / this / some / two / 's → {p:ничего}.",
  "note": "*a/an* — только перед одним предметом, который можно посчитать: a toy, но toys, milk.",
  "examples": [
   {
    "en": "There's a toy shop in our street. The toy shop is very big.",
    "ru": "На нашей улице есть магазин игрушек. Этот магазин очень большой."
   },
   {
    "en": "Can I have an apple, please?",
    "ru": "Можно мне яблоко, пожалуйста?"
   },
   {
    "en": "Toyland sells toys and games.",
    "ru": "В «Тойленде» продают игрушки и игры."
   },
   {
    "en": "This boy is my new friend.",
    "ru": "Этот мальчик — мой новый друг."
   },
   {
    "en": "I like my granny's garden.",
    "ru": "Мне нравится бабушкин сад."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "a, an, the или ничего?",
   "say": "Выбери, что поставить перед существительным. «Без артикля» — значит ничего не ставим.",
   "hint": "Впервые и один → *a/an*. Уже говорили → *the*. Много вообще или вещество → ничего.",
   "items": [
    {
     "q": "I can see ___ white cat in the window.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "Кошку видим впервые, она одна: *a white cat*. white начинается с согласного звука, поэтому a."
      },
      {
       "t": "an",
       "why": "*an* — перед гласным звуком. white начинается с согласного [w]: *a white cat*."
      },
      {
       "t": "the",
       "why": "О кошке ещё не говорили — это «какая-то кошка», впервые: *a white cat*."
      },
      {
       "t": "без артикля",
       "why": "Кошка одна, её можно посчитать — без артикля нельзя: *a white cat*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "There is ___ old bookshop in our street.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Магазин упоминаем впервые, он один. old начинается с гласного звука: *an old bookshop*."
       },
       {
        "t": "a",
        "why": "old начинается с гласного звука, поэтому *an*: *an old bookshop*."
       },
       {
        "t": "the",
        "why": "О магазине говорим впервые — «какой-то магазин»: *an old bookshop*."
       },
       {
        "t": "без артикля",
        "why": "Магазин один, его можно посчитать — без артикля нельзя: *an old bookshop*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "There's a cake and a pie on the table. ___ cake is for Tom.",
     "opts": [
      {
       "t": "The",
       "ok": true,
       "why": "О торте уже сказали (a cake) — теперь ясно, о каком речь: *the cake*."
      },
      {
       "t": "A",
       "why": "Торт уже упомянули. Во второй раз — *the cake*."
      },
      {
       "t": "An",
       "why": "*an* — перед гласным звуком, и торт уже упомянули: *the cake*."
      },
      {
       "t": "без артикля",
       "why": "Торт один, его можно посчитать — без артикля нельзя. О нём уже говорили: *the cake*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "I've got a cat and a dog. ___ dog is called Rex.",
      "opts": [
       {
        "t": "The",
        "ok": true,
        "why": "О собаке уже сказали (a dog) — теперь ясно, о какой речь: *the dog*."
       },
       {
        "t": "A",
        "why": "Собаку уже упомянули. Во второй раз — *the dog*."
       },
       {
        "t": "An",
        "why": "*an* — перед гласным звуком, и собаку уже упомянули: *the dog*."
       },
       {
        "t": "без артикля",
        "why": "Собака одна, её можно посчитать — без артикля нельзя. О ней уже говорили: *the dog*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "Cows give ___ milk.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Молоко — вещество, и речь о молоке вообще. Артикль не нужен: *Cows give milk.*",
       "fill": ""
      },
      {
       "t": "a",
       "why": "Молоко нельзя посчитать (одно молоко?), поэтому *a* не ставят: *Cows give milk.*"
      },
      {
       "t": "an",
       "why": "*an* ставят только перед одним предметом, а молоко — вещество: *Cows give milk.*"
      },
      {
       "t": "the",
       "why": "Речь о молоке вообще, а не о каком-то известном: *Cows give milk.*"
      }
     ],
     "retry": {
      "q": "Does this shop sell ___ comics?",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Комиксы — их много, и речь о комиксах вообще. Артикль не нужен: *sell comics*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "*a* — только перед одним предметом, а comics — много: *sell comics*."
       },
       {
        "t": "an",
        "why": "*an* — только перед одним предметом, а comics — много: *sell comics*."
       },
       {
        "t": "the",
        "why": "Спрашиваем про комиксы вообще, а не про какие-то известные: *sell comics*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Куда относится каждое предложение: что нужно на месте точек?",
   "hint": "Один и впервые → *a/an*. Уже знаем, о чём речь → *the*. Много вообще, вещество или есть my / this / two → ничего.",
   "items": [
    {
     "cols": [
      "*a / an*",
      "*the*",
      "*без артикля*"
     ],
     "why": "a/an — впервые и один; the — уже знаем, о чём речь; ничего — много вообще, вещество или есть другое слово (my, this, two).",
     "cards": [
      {
       "t": "Can I have … apple, please?",
       "c": 0,
       "why": "Одно яблоко, просим впервые → *an apple*."
      },
      {
       "t": "There's … bookshop near my house.",
       "c": 0,
       "why": "Впервые говорим о магазине → *a bookshop*."
      },
      {
       "t": "I've got a hamster. … hamster is brown.",
       "c": 1,
       "why": "О хомяке уже сказали → *the hamster*."
      },
      {
       "t": "Close … door, please.",
       "c": 1,
       "why": "Понятно, о какой двери речь — о двери в этой комнате → *the door*."
      },
      {
       "t": "Toyland sells … games.",
       "c": 2,
       "why": "Игры вообще, их много → без артикля."
      },
      {
       "t": "Bees make … honey.",
       "c": 2,
       "why": "Мёд вообще, вещество → без артикля."
      },
      {
       "t": "This is … my bag.",
       "c": 2,
       "why": "Уже есть *my* → артикль не нужен."
      }
     ],
     "retry": {
      "cols": [
       "*a / an*",
       "*the*",
       "*без артикля*"
      ],
      "why": "a/an — впервые и один; the — уже знаем, о чём речь; ничего — много вообще, вещество или есть другое слово (my, your, two).",
      "cards": [
       {
        "t": "I'd like … orange, please.",
        "c": 0,
        "why": "Один апельсин, просим впервые → *an orange*."
       },
       {
        "t": "There's … new pupil in our class.",
        "c": 0,
        "why": "Впервые говорим о новом ученике → *a new pupil*."
       },
       {
        "t": "I've got a parrot. … parrot can talk.",
        "c": 1,
        "why": "О попугае уже сказали → *the parrot*."
       },
       {
        "t": "Open … window, please.",
        "c": 1,
        "why": "Понятно, о каком окне речь — об окне в этой комнате → *the window*."
       },
       {
        "t": "This shop sells … comics.",
        "c": 2,
        "why": "Комиксы вообще, их много → без артикля."
       },
       {
        "t": "Cows give … milk.",
        "c": 2,
        "why": "Молоко вообще, вещество → без артикля."
       },
       {
        "t": "Is this … your bike?",
        "c": 2,
        "why": "Уже есть *your* → артикль не нужен."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши артикль",
   "say": "Напиши одно слово: a, an или the.",
   "hint": "Впервые и один → *a* (перед согласным звуком) или *an* (перед гласным). Уже говорили или ясно, о чём речь → *the*.",
   "items": [
    {
     "q": "There's a cat and a dog in the garden. ___ cat is white.",
     "answers": [
      "The"
     ],
     "why": "О кошке уже сказали (a cat) — теперь ясно, о какой речь: *the cat*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Кошку уже упомянули. Во второй раз — *the cat*."
      },
      {
       "a": [
        "an"
       ],
       "why": "*an* — для первого упоминания перед гласным звуком. А кошку уже упомянули: *the cat*."
      }
     ],
     "other": "Кошка уже упоминалась в первом предложении — нужен артикль «та самая».",
     "retry": {
      "q": "We've got a new teacher. ___ teacher is from London.",
      "answers": [
       "The"
      ],
      "why": "Об учительнице уже сказали (a new teacher) — теперь ясно, о ком речь: *the teacher*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "Учительницу уже упомянули. Во второй раз — *the teacher*."
       },
       {
        "a": [
         "an"
        ],
        "why": "*an* — для первого упоминания перед гласным звуком. А учительницу уже упомянули: *the teacher*."
       }
      ],
      "other": "Учительница уже упоминалась в первом предложении — нужен артикль «та самая»."
     }
    },
    {
     "q": "I'd like ___ ice cream, please.",
     "answers": [
      "an"
     ],
     "why": "Просим впервые одно мороженое. ice начинается с гласного звука: *an ice cream*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "ice начинается с гласного звука [ai] — нужно *an*: *an ice cream*."
      },
      {
       "a": [
        "the"
       ],
       "why": "Мороженое просим впервые — «одно, какое-нибудь»: *an ice cream*."
      }
     ],
     "other": "Просим одно мороженое впервые. Посмотри, с какого звука начинается ice.",
     "retry": {
      "q": "Can I have ___ egg sandwich, please?",
      "answers": [
       "an"
      ],
      "why": "Просим впервые один бутерброд. egg начинается с гласного звука: *an egg sandwich*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "egg начинается с гласного звука — нужно *an*: *an egg sandwich*."
       },
       {
        "a": [
         "the"
        ],
        "why": "Бутерброд просим впервые — «один, какой-нибудь»: *an egg sandwich*."
       }
      ],
      "other": "Просим один бутерброд впервые. Посмотри, с какого звука начинается egg."
     }
    },
    {
     "q": "Excuse me, is there ___ chemist's near here?",
     "answers": [
      "a"
     ],
     "why": "Спрашиваем про какую-нибудь аптеку, впервые. chemist's начинается с согласного звука: *a chemist's*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "chemist's начинается с согласного звука — нужно *a*."
      },
      {
       "a": [
        "the"
       ],
       "why": "Мы спрашиваем про какую-нибудь аптеку, о ней ещё не говорили: *a chemist's*."
      }
     ],
     "other": "Спрашиваем про какую-нибудь одну аптеку впервые.",
     "retry": {
      "q": "Look! There's ___ toy shop in this street.",
      "answers": [
       "a"
      ],
      "why": "Магазин замечаем впервые. toy начинается с согласного звука: *a toy shop*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "toy начинается с согласного звука — нужно *a*."
       },
       {
        "a": [
         "the"
        ],
        "why": "О магазине ещё не говорили — это «какой-то магазин»: *a toy shop*."
       }
      ],
      "other": "Магазин упоминается впервые, он один."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине игрушек",
   "say": "Выбери, что подходит в каждую реплику с пропуском.",
   "hint": "Впервые и один → *a/an*. Уже говорили → *the*. Много вообще или есть *my* → без артикля.",
   "items": [
    {
     "names": [
      "Emma",
      "Assistant"
     ],
     "scene": "Эмма выбирает подарок брату в магазине игрушек.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! I want to buy ___ present for my brother.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Подарок ещё не выбран — один, какой-нибудь, впервые: *a present*."
        },
        {
         "t": "the",
         "why": "О подарке ещё не говорили — это «какой-нибудь подарок»: *a present*."
        },
        {
         "t": "an",
         "why": "present начинается с согласного звука — нужно *a*: *a present*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What does he like?"
      },
      {
       "who": 0,
       "t": "He loves ___.",
       "opts": [
        {
         "t": "cars and robots",
         "ok": true,
         "why": "Машинки и роботы вообще, их много — без артикля."
        },
        {
         "t": "the cars and robots",
         "why": "Речь о машинках и роботах вообще, а не о каких-то известных — без артикля."
        },
        {
         "t": "a cars and robots",
         "why": "*a* — только перед одним предметом, а машинок и роботов много."
        }
       ]
      },
      {
       "who": 1,
       "t": "We've got a red car and a blue robot. ___ robot can walk and talk!",
       "opts": [
        {
         "t": "The",
         "ok": true,
         "why": "О роботе уже сказали (a blue robot) — теперь ясно, о каком речь: *the robot*."
        },
        {
         "t": "A",
         "why": "Робота уже упомянули. Во второй раз — *the robot*."
        },
        {
         "t": "An",
         "why": "*an* — для первого упоминания перед гласным звуком. А робота уже упомянули: *the robot*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! How much is it?"
      },
      {
       "who": 1,
       "t": "It's twenty pounds. Do you want ___ bag?",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Продавец предлагает какой-нибудь пакет, впервые: *a bag*."
        },
        {
         "t": "the",
         "why": "О пакете ещё не говорили — это «какой-нибудь пакет»: *a bag*."
        },
        {
         "t": "an",
         "why": "bag начинается с согласного звука — нужно *a*: *a bag*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, thanks. I've got ___.",
       "opts": [
        {
         "t": "my bag",
         "ok": true,
         "why": "Есть *my* — артикль не нужен."
        },
        {
         "t": "a my bag",
         "why": "Перед *my* артикль не ставят: *my bag*."
        },
        {
         "t": "the my bag",
         "why": "Перед *my* артикль не ставят: *my bag*."
        }
       ]
      }
     ],
     "why": "Впервые — a/an, второй раз — the; много вообще — без артикля; перед my — без артикля.",
     "retry": {
      "names": [
       "Jack",
       "Assistant"
      ],
      "scene": "Джек пришёл в книжный магазин.",
      "lines": [
       {
        "who": 0,
        "t": "Hi! I'm looking for ___ book for my sister.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "Книга ещё не выбрана — одна, какая-нибудь, впервые: *a book*."
         },
         {
          "t": "the",
          "why": "О книге ещё не говорили — это «какая-нибудь книга»: *a book*."
         },
         {
          "t": "an",
          "why": "book начинается с согласного звука — нужно *a*: *a book*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What does she like?"
       },
       {
        "who": 0,
        "t": "She loves ___.",
        "opts": [
         {
          "t": "animals and stories",
          "ok": true,
          "why": "Животные и истории вообще, их много — без артикля."
         },
         {
          "t": "the animals and stories",
          "why": "Речь о животных и историях вообще, а не о каких-то известных — без артикля."
         },
         {
          "t": "an animals and stories",
          "why": "*an* — только перед одним предметом, а животных много."
         }
        ]
       },
       {
        "who": 1,
        "t": "We've got a book about dogs and a book about cats. ___ book about cats is new.",
        "opts": [
         {
          "t": "The",
          "ok": true,
          "why": "Об этой книге уже сказали — теперь ясно, о какой речь: *the book about cats*."
         },
         {
          "t": "A",
          "why": "Книгу про кошек уже упомянули. Во второй раз — *the book*."
         },
         {
          "t": "An",
          "why": "*an* — для первого упоминания перед гласным звуком. А книгу уже упомянули: *the book*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! How much is it?"
       },
       {
        "who": 1,
        "t": "It's eight pounds. Do you want ___ bag?",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "Продавец предлагает какой-нибудь пакет, впервые: *a bag*."
         },
         {
          "t": "the",
          "why": "О пакете ещё не говорили — это «какой-нибудь пакет»: *a bag*."
         },
         {
          "t": "an",
          "why": "bag начинается с согласного звука — нужно *a*: *a bag*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, thanks. I've got ___.",
        "opts": [
         {
          "t": "my backpack",
          "ok": true,
          "why": "Есть *my* — артикль не нужен."
         },
         {
          "t": "a my backpack",
          "why": "Перед *my* артикль не ставят: *my backpack*."
         },
         {
          "t": "the my backpack",
          "why": "Перед *my* артикль не ставят: *my backpack*."
         }
        ]
       }
      ],
      "why": "Впервые — a/an, второй раз — the; много вообще — без артикля; перед my — без артикля."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Слова вместо артикля",
   "hint": "Ищи слова *перед* существительным: my, his, this, that, these, some, числа, имя с *'s*. Сами существительные не нажимай.",
   "items": [
    {
     "task": "Нажми на все слова, из-за которых перед существительным не нужен артикль (my, this, some, числа, чьё-то 's).",
     "text": "This shop is my favourite place. I often buy some comics here. My cousin has got three robots from Toyland. I love Tom's teddy bear too.",
     "ok": [
      0,
      3,
      9,
      12,
      16,
      22
     ],
     "notes": {
      "1": "*shop* — само существительное. Артикля перед ним нет из-за слова *This*.",
      "10": "*comics* — само существительное. Артикля перед ним нет из-за *some*.",
      "13": "*cousin* — само существительное. Артикля нет из-за *My*.",
      "17": "*robots* — само существительное. Артикля нет из-за числа *three*.",
      "19": "*Toyland* — название магазина, а не слово вроде my или this.",
      "23": "*teddy* — часть слова teddy bear. Артикля нет из-за *Tom's*.",
      "24": "*bear* — само существительное. Артикля нет из-за *Tom's*."
     },
     "why": "This shop, my favourite place, some comics, My cousin, three robots, Tom's teddy bear — артикль не нужен, его место уже занято.",
     "retry": {
      "task": "Нажми на все слова, из-за которых перед существительным не нужен артикль (my, this, some, числа, чьё-то 's).",
      "text": "These toys are for my brother. He has got four cars and some games. That car is very fast. Kate's car is red.",
      "ok": [
       0,
       4,
       9,
       12,
       14,
       19
      ],
      "notes": {
       "1": "*toys* — само существительное. Артикля нет из-за *These*.",
       "5": "*brother* — само существительное. Артикля нет из-за *my*.",
       "10": "*cars* — само существительное. Артикля нет из-за числа *four*.",
       "13": "*games* — само существительное. Артикля нет из-за *some*.",
       "15": "*car* — само существительное. Артикля нет из-за *That*.",
       "20": "*car* — само существительное. Артикля нет из-за *Kate's*."
      },
      "why": "These toys, my brother, four cars, some games, That car, Kate's car — артикль не нужен, его место уже занято."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Артикль на месте?",
   "hint": "Впервые → *a/an*, второй раз → *the*. Перед my, two, some, Tom's артикль не ставят. Много вообще или вещество — без артикля.",
   "items": [
    {
     "q": "Правильно ли стоит артикль?",
     "rows": [
      {
       "s": "I can see a white cat in the garden.",
       "ok": true,
       "why": "Здесь всё верно: кошку видим впервые, она одна — *a white cat*.",
       "brief": "впервые и одна → a."
      },
      {
       "s": "This is a my pencil case.",
       "ok": false,
       "why": "Есть *my* — артикль не нужен: This is *my pencil case*.",
       "brief": "перед my — без артикля."
      },
      {
       "s": "I've got a parrot. A parrot can talk.",
       "ok": false,
       "why": "О попугае уже сказали, во второй раз — *the*: *The parrot* can talk.",
       "brief": "второй раз → the."
      },
      {
       "s": "Cows give milk.",
       "ok": true,
       "why": "Здесь всё верно: молоко вообще, вещество — без артикля.",
       "brief": "вещество вообще → без артикля."
      },
      {
       "s": "My sister has got a two cats.",
       "ok": false,
       "why": "Есть число *two* — артикль не нужен: My sister has got *two cats*.",
       "brief": "перед числом — без артикля."
      },
      {
       "s": "There's a toy shop in our street. The shop is very big.",
       "ok": true,
       "why": "Здесь всё верно: впервые — *a toy shop*, второй раз — *the shop*.",
       "brief": "a → потом the."
      }
     ],
     "why": "Впервые и один — a/an; второй раз — the; много вообще, вещество, my, two — без артикля.",
     "retry": {
      "q": "Правильно ли стоит артикль?",
      "rows": [
       {
        "s": "There's an old bookshop near our school.",
        "ok": true,
        "why": "Здесь всё верно: магазин упоминаем впервые, old — с гласного звука: *an old bookshop*.",
        "brief": "впервые, гласный звук → an."
       },
       {
        "s": "That is the Tom's bike.",
        "ok": false,
        "why": "Есть *Tom's* — артикль не нужен: That is *Tom's bike*.",
        "brief": "перед Tom's — без артикля."
       },
       {
        "s": "We've got a new teacher. A teacher is very kind.",
        "ok": false,
        "why": "Об учительнице уже сказали, во второй раз — *the*: *The teacher* is very kind.",
        "brief": "второй раз → the."
       },
       {
        "s": "Bees make honey.",
        "ok": true,
        "why": "Здесь всё верно: мёд вообще, вещество — без артикля.",
        "brief": "вещество вообще → без артикля."
       },
       {
        "s": "I want a some sweets.",
        "ok": false,
        "why": "Есть *some* — артикль не нужен: I want *some sweets*.",
        "brief": "перед some — без артикля."
       },
       {
        "s": "I've got a hamster. The hamster is brown.",
        "ok": true,
        "why": "Здесь всё верно: впервые — *a hamster*, второй раз — *the hamster*.",
        "brief": "a → потом the."
       }
      ],
      "why": "Впервые и один — a/an; второй раз — the; много вообще, вещество, Tom's, some — без артикля."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Артикль не нужен, если предметов много или это вещество (вообще), а также если есть my, this, three. Один предмет впервые — нужен *a/an*.",
   "items": [
    {
     "q": "В трёх предложениях на месте точек ничего не нужно. В каком нужен артикль?",
     "cards": [
      {
       "t": "Bees make … honey.",
       "why": "Мёд вообще, вещество → без артикля. Подходит."
      },
      {
       "t": "This is … my book.",
       "why": "Есть *my* → без артикля. Подходит."
      },
      {
       "t": "Toyland sells … toys.",
       "why": "Игрушки вообще, их много → без артикля. Подходит."
      },
      {
       "t": "Can I have … apple, please?",
       "ok": true,
       "why": "Одно яблоко, просим впервые — нужен артикль: *an apple*. Это лишнее."
      }
     ],
     "why": "Вещество, много вообще или my — без артикля; один предмет впервые — a/an.",
     "retry": {
      "q": "В трёх предложениях на месте точек ничего не нужно. В каком нужен артикль?",
      "cards": [
       {
        "t": "Cows give … milk.",
        "why": "Молоко вообще, вещество → без артикля. Подходит."
       },
       {
        "t": "I've got … three cousins.",
        "why": "Есть число *three* → без артикля. Подходит."
       },
       {
        "t": "Does this shop sell … comics?",
        "why": "Комиксы вообще, их много → без артикля. Подходит."
       },
       {
        "t": "Is there … post office near here?",
        "ok": true,
        "why": "Одна почта, спрашиваем впервые — нужен артикль: *a post office*. Это лишнее."
       }
      ],
      "why": "Вещество, много вообще или число — без артикля; один предмет впервые — a/an."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "Второй раз о том же предмете → *the*. Перед гласным звуком → *an*.",
   "items": [
    {
     "s": "We've got a new teacher. A teacher is from London.",
     "bad": 5,
     "fix": [
      "The"
     ],
     "why": "Об учительнице уже сказали — во второй раз *the*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Учительницу уже упомянули — нужно *the*, а не a/an."
      }
     ],
     "pick": {
      "2": "*a* — верно: о новой учительнице говорим впервые."
     },
     "retry": {
      "s": "I've got a cat. A cat is very funny.",
      "bad": 4,
      "fix": [
       "The"
      ],
      "why": "О кошке уже сказали — во второй раз *the*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "Кошку уже упомянули — нужно *the*, а не a/an."
       }
      ],
      "pick": {
       "2": "*a* — верно: о кошке говорим впервые."
      }
     }
    },
    {
     "s": "Can I have a ice cream, please?",
     "bad": 3,
     "fix": [
      "an"
     ],
     "why": "ice начинается с гласного звука — *an ice cream*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "Мороженое просим впервые — нужен *an*, а не the."
      }
     ],
     "retry": {
      "s": "There's a old toy shop in our street.",
      "bad": 1,
      "fix": [
       "an"
      ],
      "why": "old начинается с гласного звука — *an old toy shop*.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "Магазин упоминаем впервые — нужен *an*, а не the."
       }
      ],
      "pick": {
       "6": "*our* — верно: перед street уже есть our, артикль не нужен."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Один предмет впервые → *a/an*. Перед my, our, this, числами и словами во мн. ч. «вообще» — без артикля.",
   "items": [
    {
     "ru": "На нашей улице есть книжный магазин.",
     "words": [
      "there's",
      "a",
      "bookshop",
      "in",
      "our",
      "street"
     ],
     "extra": [
      "the"
     ],
     "answer": "There's a bookshop in our street.",
     "why": "Магазин упоминаем впервые → *a bookshop*; перед street уже есть *our*.",
     "extraWhy": {
      "the": "Магазин упоминается впервые → *a bookshop*. А перед street уже есть *our* — артикль не нужен."
     },
     "retry": {
      "ru": "Рядом с нашей школой есть аптека.",
      "words": [
       "there's",
       "a",
       "chemist's",
       "near",
       "our",
       "school"
      ],
      "extra": [
       "the"
      ],
      "answer": "There's a chemist's near our school.",
      "why": "Аптеку упоминаем впервые → *a chemist's*; перед school уже есть *our*.",
      "extraWhy": {
       "the": "Аптека упоминается впервые → *a chemist's*. А перед school уже есть *our* — артикль не нужен."
      },
      "alt": [
       "Near our school there's a chemist's."
      ]
     },
     "alt": [
      "In our street there's a bookshop."
     ]
    },
    {
     "ru": "В этом магазине продают игрушки и игры.",
     "words": [
      "this",
      "shop",
      "sells",
      "toys",
      "and",
      "games"
     ],
     "extra": [
      "a"
     ],
     "answer": "This shop sells toys and games.",
     "why": "Перед shop есть *this*; игрушки и игры — вообще, их много: без артикля.",
     "extraWhy": {
      "a": "Игрушки и игры — их много, а *a* ставят только перед одним предметом. Перед shop уже есть *this*."
     },
     "retry": {
      "ru": "Наш школьный магазин продаёт ручки и карандаши.",
      "words": [
       "our",
       "school",
       "shop",
       "sells",
       "pens",
       "and",
       "pencils"
      ],
      "extra": [
       "a"
      ],
      "answer": "Our school shop sells pens and pencils.",
      "why": "Перед school shop есть *our*; ручки и карандаши — вообще, их много: без артикля.",
      "extraWhy": {
       "a": "Ручки и карандаши — их много, а *a* ставят только перед одним предметом. Перед shop уже есть *our*."
      },
      "alt": [
       "Our school shop sells pencils and pens."
      ]
     },
     "alt": [
      "This shop sells games and toys."
     ]
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное предложение",
   "hint": "Впервые → *a/an*, второй раз → *the*. Перед my, two, Ann's артикль не ставят.",
   "items": [
    {
     "opts": [
      {
       "t": "My uncle has got two cars.",
       "ok": true,
       "why": "Верно: есть число *two* — артикль не нужен."
      },
      {
       "t": "My uncle has got a two cars.",
       "why": "*two* уже говорит, сколько машин, — артикль не нужен: *two cars*."
      },
      {
       "t": "My uncle has got the two cars.",
       "why": "О машинах говорим впервые, и есть число *two* — артикль не нужен: *two cars*."
      },
      {
       "t": "A my uncle has got two cars.",
       "why": "Перед *my* артикль не ставят: *My uncle*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "This is Ann's new bag.",
        "ok": true,
        "why": "Верно: есть *Ann's* — артикль не нужен."
       },
       {
        "t": "This is an Ann's new bag.",
        "why": "Есть *Ann's* — артикль не нужен: *Ann's new bag*."
       },
       {
        "t": "This is the Ann's new bag.",
        "why": "Есть *Ann's* — артикль не нужен: *Ann's new bag*."
       },
       {
        "t": "This is Ann's a new bag.",
        "why": "После *Ann's* артикль не ставят: *Ann's new bag*."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "There's a cake on the table. The cake is for Mum.",
       "ok": true,
       "why": "Верно: впервые — *a cake*, второй раз — *the cake*."
      },
      {
       "t": "There's a cake on the table. A cake is for Mum.",
       "why": "Торт уже упомянули, во второй раз — *the cake*."
      },
      {
       "t": "There's the cake on the table. The cake is for Mum.",
       "why": "В первый раз торт ещё не известен — *a cake*."
      },
      {
       "t": "There's the cake on the table. A cake is for Mum.",
       "why": "Наоборот: впервые — *a cake*, второй раз — *the cake*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "I can see a dog in the park. The dog is very big.",
        "ok": true,
        "why": "Верно: впервые — *a dog*, второй раз — *the dog*."
       },
       {
        "t": "I can see a dog in the park. A dog is very big.",
        "why": "Собаку уже упомянули, во второй раз — *the dog*."
       },
       {
        "t": "I can see the dog in the park. The dog is very big.",
        "why": "В первый раз собака ещё не известна — *a dog*."
       },
       {
        "t": "I can see the dog in the park. A dog is very big.",
        "why": "Наоборот: впервые — *a dog*, второй раз — *the dog*."
       }
      ]
     }
    }
   ]
  }
 ]
};
