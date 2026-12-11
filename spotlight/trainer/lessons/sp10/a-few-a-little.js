/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-a-few-a-little",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "a few/a little",
 "title": "a few / a little, few / little: немного или мало?",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "{g:a few} / {g:a little} — *немного, но хватает*. {r:few} / {r:little} без a — *мало, почти нет*. С тем, что можно посчитать, — {b:few}, с тем, что нельзя, — {o:little}.",
  "table": {
   "head": [
    "",
    "Можно посчитать",
    "Нельзя посчитать"
   ],
   "rows": [
    [
     "{g:немного}\nхватает",
     "{g:a} {b:few} days\nнесколько дней",
     "{g:a} {o:little} money\nнемного денег"
    ],
    [
     "{r:мало}\nпочти нет",
     "{b:few} tourists\nмало туристов",
     "{o:little} time\nмало времени"
    ]
   ]
  },
  "tables": [
   {
    "title": "Одна буква a — другой смысл",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:a little}",
      "We have {g:a little} time. Let's buy some souvenirs!\nУ нас есть немного времени. Давай купим сувениры!"
     ],
     [
      "{r:little}",
      "We have {r:little} time. Hurry up!\nУ нас мало времени. Скорее!"
     ],
     [
      "{g:a few}",
      "I know {g:a few} words in Greek, so I can order food.\nЯ знаю несколько слов по-гречески и могу заказать еду."
     ],
     [
      "{r:few}",
      "{r:Few} people here speak English, so it's hard to ask the way.\nЗдесь мало кто говорит по-английски, так что трудно спросить дорогу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I've got a few money.",
    "good": "I've got a little money.",
    "why": "money не посчитать → *a little*."
   },
   {
    "bad": "There are a little hotels in the town.",
    "good": "There are a few hotels in the town.",
    "why": "hotels можно посчитать → *a few*."
   },
   {
    "bad": "Hurry up! We have a little time.",
    "good": "Hurry up! We have little time.",
    "why": "Времени почти нет, надо спешить → *little* без a."
   }
  ],
  "remember": "С {g:a} — хорошо, *хватает*. Без a — плохо, *почти нет*.",
  "note": "Можно посчитать: days, hours, tourists, souvenirs, friends. Нельзя: money, time, water, sun cream, information.",
  "examples": [
   {
    "en": "We spent a few days in Rome.",
    "ru": "Мы провели несколько дней в Риме."
   },
   {
    "en": "Could I have a little milk in my tea, please?",
    "ru": "Можно мне немного молока в чай?"
   },
   {
    "en": "Few tourists visit the island in winter.",
    "ru": "Зимой на остров приезжает мало туристов."
   },
   {
    "en": "There's little water left. Let's buy some more.",
    "ru": "Воды почти не осталось. Давай купим ещё."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "a few или a little?",
   "say": "Разложи слова: с чем говорят a few, а с чем a little?",
   "hint": "a few — с тем, что можно посчитать (days, hours). a little — с тем, что нельзя (money, time).",
   "items": [
    {
     "cols": [
      "a few",
      "a little"
     ],
     "cards": [
      {
       "t": "days",
       "c": 0,
       "why": "Дни можно посчитать → *a few* days."
      },
      {
       "t": "souvenirs",
       "c": 0,
       "why": "Сувениры можно посчитать → *a few* souvenirs."
      },
      {
       "t": "photos",
       "c": 0,
       "why": "Фото можно посчитать → *a few* photos."
      },
      {
       "t": "money",
       "c": 1,
       "why": "money не посчитать (не скажешь «две деньги») → *a little* money."
      },
      {
       "t": "time",
       "c": 1,
       "why": "time («время») не посчитать → *a little* time."
      },
      {
       "t": "sun cream",
       "c": 1,
       "why": "Крем не посчитать → *a little* sun cream."
      }
     ],
     "why": "a few days / souvenirs / photos; a little money / time / sun cream.",
     "retry": {
      "cols": [
       "a few",
       "a little"
      ],
      "cards": [
       {
        "t": "hotels",
        "c": 0,
        "why": "Гостиницы можно посчитать → *a few* hotels."
       },
       {
        "t": "minutes",
        "c": 0,
        "why": "Минуты можно посчитать → *a few* minutes."
       },
       {
        "t": "postcards",
        "c": 0,
        "why": "Открытки можно посчитать → *a few* postcards."
       },
       {
        "t": "water",
        "c": 1,
        "why": "Воду не посчитать → *a little* water."
       },
       {
        "t": "information",
        "c": 1,
        "why": "information по-английски не считается → *a little* information."
       },
       {
        "t": "food",
        "c": 1,
        "why": "food («еда») не посчитать → *a little* food."
       }
      ],
      "why": "a few hotels / minutes / postcards; a little water / information / food."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "a few / a little — немного, но хватает. few / little — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "q": "We've got ___ days left before the end of our holiday, so let's go to the beach!",
     "opts": [
      {
       "t": "a few",
       "ok": true,
       "why": "Дни можно посчитать, и их хватает (so let's go!) → *a few*."
      },
      {
       "t": "a little",
       "why": "a little — с тем, что не посчитать. days можно посчитать → *a few*."
      },
      {
       "t": "few",
       "why": "few — «почти нет», это плохо. А тут дней хватает, идём на пляж → *a few*."
      }
     ],
     "retry": {
      "q": "Can you lend me ___ money? I want to buy a postcard.",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "money не посчитать, нужно немного → *a little*."
       },
       {
        "t": "a few",
        "why": "a few — с тем, что можно посчитать. money — нельзя → *a little*."
       },
       {
        "t": "little",
        "why": "little — «почти нет». Просят немного денег на открытку → *a little*."
       }
      ]
     }
    },
    {
     "q": "The village is very quiet. ___ tourists come here, so it's hard to find a café.",
     "opts": [
      {
       "t": "Few",
       "ok": true,
       "why": "Туристов почти нет, и это плохо (кафе не найти) → *Few*."
      },
      {
       "t": "A few",
       "why": "A few — «несколько, хватает». А тут туристов почти нет → *Few*."
      },
      {
       "t": "Little",
       "why": "little — с тем, что не посчитать. tourists можно посчитать → *Few*."
      }
     ],
     "retry": {
      "q": "There's ___ water in the bottle. We need to buy some more.",
      "opts": [
       {
        "t": "little",
        "ok": true,
        "why": "Воды почти нет, надо купить ещё → *little*."
       },
       {
        "t": "a little",
        "why": "a little — «немного, хватает». А тут воды почти нет, надо покупать → *little*."
       },
       {
        "t": "few",
        "why": "few — с тем, что можно посчитать. water — нельзя → *little*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Хватает или почти нет?",
   "say": "Соедини начало и конец. Смотри, есть ли a.",
   "hint": "С a — хватает. Без a — почти нет.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a little money,",
       "r": "so I can buy you an ice cream.",
       "why": "a little — немного, но хватает: могу купить мороженое."
      },
      {
       "l": "I've got little money,",
       "r": "so I can't buy any souvenirs.",
       "why": "little — почти нет: на сувениры не хватит."
      },
      {
       "l": "We have a few days,",
       "r": "so we can visit the old castle.",
       "why": "a few — несколько дней, хватает: успеем в замок."
      },
      {
       "l": "We have few days,",
       "r": "so we can't see everything.",
       "why": "few — дней мало: всё не успеем."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's a little time,",
        "r": "so let's have a coffee.",
        "why": "a little — немного, но хватает: успеем выпить кофе."
       },
       {
        "l": "There's little time,",
        "r": "so let's run to the station!",
        "why": "little — времени почти нет: бежим!"
       },
       {
        "l": "A few friends came to my party,",
        "r": "and we had a great time.",
        "why": "A few — несколько друзей пришли, было весело."
       },
       {
        "l": "Few friends came to my party,",
        "r": "and I felt a bit sad.",
        "why": "Few — почти никто не пришёл, стало грустно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a few, a little, few или little",
   "say": "Впиши одно из четырёх: a few, a little, few, little.",
   "hint": "a few / a little — немного, но хватает. few / little — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "q": "I've got ___ friends in London, so I won't feel lonely there.",
     "answers": [
      "a few"
     ],
     "why": "friends можно посчитать, и их хватает (не будет одиноко) → *a few*.",
     "wrong": [
      {
       "a": [
        "few"
       ],
       "why": "few — «почти нет». А тут друзья есть, одиноко не будет → *a few*."
      },
      {
       "a": [
        "a little",
        "little"
       ],
       "why": "little — с тем, что не посчитать. friends можно посчитать → *a few*."
      }
     ],
     "other": "Нужно: a few.",
     "retry": {
      "q": "Put ___ sun cream on your nose — it's very sunny today.",
      "answers": [
       "a little"
      ],
      "why": "Крем не посчитать, нужно немного → *a little*.",
      "wrong": [
       {
        "a": [
         "little"
        ],
        "why": "little — «почти нет». Тут просят намазать немного → *a little*."
       },
       {
        "a": [
         "a few",
         "few"
        ],
        "why": "few — с тем, что можно посчитать. sun cream — нельзя → *a little*."
       }
      ],
      "other": "Нужно: a little."
     }
    },
    {
     "q": "There's ___ information about this island online, so we don't know much about it.",
     "answers": [
      "little"
     ],
     "why": "Информации почти нет (мы мало знаем) → *little*. information не посчитать.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "a little — «немного, хватает». А тут почти ничего не знаем → *little*."
      },
      {
       "a": [
        "few",
        "a few"
       ],
       "why": "few — с тем, что можно посчитать. information — нельзя → *little*."
      }
     ],
     "other": "Нужно: little.",
     "retry": {
      "q": "___ people visit this museum in winter, so it's usually empty.",
      "answers": [
       "few"
      ],
      "why": "Людей почти нет (музей пустой) → *Few*. people можно посчитать.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "A few — «несколько, хватает». А музей пустой → *Few*."
       },
       {
        "a": [
         "little",
         "a little"
        ],
        "why": "little — с тем, что не посчитать. people можно посчитать → *Few*."
       }
      ],
      "other": "Нужно: Few."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Последний день каникул",
   "hint": "a few / a little — немного, но хватает. few / little — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма и Джек — последний день каникул в Испании.",
     "lines": [
      {
       "who": 0,
       "t": "We've got ___ hours before our flight. Let's go to the market!",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Часы можно посчитать, и их хватает на рынок → *a few*."
        },
        {
         "t": "a little",
         "why": "a little — с тем, что не посчитать. hours можно → *a few*."
        },
        {
         "t": "few",
         "why": "few — «почти нет». А времени хватает на рынок → *a few*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. I want to buy ___ souvenirs for my family.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Сувениры можно посчитать, нужно несколько → *a few*."
        },
        {
         "t": "a little",
         "why": "a little — с тем, что не посчитать. souvenirs можно → *a few*."
        },
        {
         "t": "little",
         "why": "little — с тем, что не посчитать, и значит «почти нет». Нужно *a few*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Me too. I've got ___ money left — enough for a T-shirt.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "Денег немного, но на футболку хватает → *a little*."
        },
        {
         "t": "a few",
         "why": "a few — с тем, что можно посчитать. money — нельзя → *a little*."
        },
        {
         "t": "little",
         "why": "little — «почти нет». А на футболку хватает → *a little*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, but we must be quick. There will be ___ time to pack our bags after that!",
       "opts": [
        {
         "t": "little",
         "ok": true,
         "why": "Времени будет почти нет — поэтому надо спешить → *little*."
        },
        {
         "t": "a little",
         "why": "a little — «немного, хватает». А они спешат — времени почти нет → *little*."
        },
        {
         "t": "few",
         "why": "few — с тем, что можно посчитать. time — нельзя → *little*."
        }
       ]
      }
     ],
     "why": "a few hours, a few souvenirs, a little money (хватает), little time (почти нет).",
     "retry": {
      "names": [
       "Anna",
       "Tom"
      ],
      "scene": "Анна и Том в походе, вечер у палатки.",
      "lines": [
       {
        "who": 0,
        "t": "There's ___ milk left. We can make hot chocolate!",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "Молока немного, но хватает на какао → *a little*."
         },
         {
          "t": "a few",
          "why": "a few — с тем, что можно посчитать. milk — нельзя → *a little*."
         },
         {
          "t": "little",
          "why": "little — «почти нет». А на какао хватает → *a little*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! And we've got ___ biscuits too.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Печенье можно посчитать, несколько штук есть → *a few*."
         },
         {
          "t": "a little",
          "why": "a little — с тем, что не посчитать. biscuits можно → *a few*."
         },
         {
          "t": "few",
          "why": "few — «почти нет». А Том радуется → *a few*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's invite the boys from the next tent. They have ___ food — they left their bag at home!",
        "opts": [
         {
          "t": "little",
          "ok": true,
          "why": "Еды почти нет — сумку оставили дома → *little*."
         },
         {
          "t": "a little",
          "why": "a little — «немного, хватает». А у ребят еды почти нет → *little*."
         },
         {
          "t": "few",
          "why": "few — с тем, что можно посчитать. food — нельзя → *little*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Poor guys! OK, I'll make ___ more cups.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Чашки можно посчитать, сделает несколько → *a few*."
         },
         {
          "t": "a little",
          "why": "a little — с тем, что не посчитать. cups можно → *a few*."
         },
         {
          "t": "few",
          "why": "few — «почти нет». Том делает несколько чашек → *a few*."
         }
        ]
       }
      ],
      "why": "a little milk, a few biscuits (хватает), little food (почти нет), a few cups."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано.",
   "hint": "not many = few, not much = little (почти нет). С тем, что посчитать нельзя, — little.",
   "items": [
    {
     "src": "There aren't many tourists in the village.",
     "task": "То же самое с few: There are …",
     "answers": [
      "There are few tourists in the village."
     ],
     "why": "not many = «мало» → *There are few tourists* in the village.",
     "wrong": [
      {
       "a": [
        "There are a few tourists in the village."
       ],
       "why": "a few — «несколько, хватает». not many — «мало» → *few* без a."
      },
      {
       "a": [
        "There are little tourists in the village."
       ],
       "why": "tourists можно посчитать → *few*, не little."
      }
     ],
     "other": "Нужно: There are few tourists in the village.",
     "retry": {
      "src": "We don't have much time.",
      "task": "То же самое с little: We have …",
      "answers": [
       "We have little time."
      ],
      "why": "not much = «мало» → *We have little time*.",
      "wrong": [
       {
        "a": [
         "We have a little time."
        ],
        "why": "a little — «немного, хватает». not much — «мало» → *little* без a."
       },
       {
        "a": [
         "We have few time."
        ],
        "why": "time не посчитать → *little*, не few."
       }
      ],
      "other": "Нужно: We have little time."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «мало»?",
   "hint": "few / little без a — «мало, почти нет». С a — «немного, хватает».",
   "items": [
    {
     "task": "Нажми на все few и little, которые значат «мало, почти нет».",
     "text": "Our hotel was small and quiet. Few tourists knew about it. We had a little money, so we ate in a few nice cafés. But there was little information about the town, so we got lost.",
     "ok": [
      6,
      27
     ],
     "notes": {
      "14": "a little money — с a: «немного, хватает» (поели в кафе).",
      "21": "a few nice cafés — с a: «несколько»."
     },
     "why": "Few tourists, little information — без a: почти нет. a little money, a few cafés — с a: хватает.",
     "retry": {
      "task": "Нажми на все few и little, которые значат «мало, почти нет».",
      "text": "The campsite was nice, but few people were there. We had a few good books and a little hot chocolate. There was little wood for a fire, so we read a few stories in the tent.",
      "ok": [
       5,
       22
      ],
      "notes": {
       "12": "a few good books — с a: «несколько».",
       "17": "a little hot chocolate — с a: «немного, хватает».",
       "31": "a few stories — с a: «несколько»."
      },
      "why": "few people, little wood — без a: почти нет. a few books / stories, a little chocolate — с a: хватает."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "a few / a little — немного, но хватает. few / little — мало, почти нет. few — с тем, что можно посчитать, little — с тем, что нельзя.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We stayed in Paris for a few days.",
       "ok": true,
       "why": "days можно посчитать → *a few* days. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Can I have a few water, please?",
       "ok": false,
       "why": "water не посчитать → *a little* water.",
       "brief": "Нужно a little."
      },
      {
       "s": "There's a little time, so we can visit the museum.",
       "ok": true,
       "why": "Времени немного, но хватает → *a little*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "I feel lonely here because I have a few friends.",
       "ok": false,
       "why": "Одиноко — значит, друзей почти нет → *few* без a.",
       "brief": "Нужно few."
      },
      {
       "s": "She bought a little postcards.",
       "ok": false,
       "why": "postcards можно посчитать → *a few* postcards.",
       "brief": "Нужно a few."
      }
     ],
     "why": "a few / few — то, что посчитать можно; a little / little — нельзя. С a — хватает, без a — почти нет.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Could you give me a little sun cream?",
        "ok": true,
        "why": "Крем не посчитать, немного → *a little*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We took a little photos of the castle.",
        "ok": false,
        "why": "photos можно посчитать → *a few* photos.",
        "brief": "Нужно a few."
       },
       {
        "s": "Few people came, so the beach party was boring.",
        "ok": true,
        "why": "Почти никто не пришёл → *Few*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Hurry up! We have a little time before the bus leaves.",
        "ok": false,
        "why": "Надо спешить — времени почти нет → *little* без a.",
        "brief": "Нужно little."
       },
       {
        "s": "I need a few information about the trip.",
        "ok": false,
        "why": "information не посчитать → *a little* information.",
        "brief": "Нужно a little."
       }
      ],
      "why": "a few / few — то, что посчитать можно; a little / little — нельзя. С a — хватает, без a — почти нет."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "a few — с тем, что можно посчитать. a little — с тем, что нельзя.",
   "items": [
    {
     "s": "I'd like a few milk in my tea, please.",
     "bad": 3,
     "fix": [
      "little"
     ],
     "why": "milk не посчитать → a *little* milk.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "many с milk не говорят, и many после a не ставят. Нужно a *little* milk."
      }
     ],
     "pick": {
      "2": "*a* — верно: молока немного, но хватает. Ошибка в следующем слове."
     },
     "retry": {
      "s": "We visited a little museums in Athens.",
      "bad": 3,
      "fix": [
       "few"
      ],
      "why": "museums можно посчитать → a *few* museums.",
      "wrong": [
       {
        "a": [
         "lot"
        ],
        "why": "a lot — это «много», а нужно «несколько»: a *few* museums."
       }
      ],
      "pick": {
       "2": "*a* — верно: «несколько музеев». Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "a few — с тем, что можно посчитать. a little — с тем, что нельзя.",
   "items": [
    {
     "q": "С тремя словами говорят *a few*. С каким — нет?",
     "cards": [
      {
       "t": "luggage",
       "ok": true,
       "why": "Лишнее: luggage («багаж») по-английски не посчитать → *a little* luggage."
      },
      {
       "t": "hours",
       "why": "Подходит: a few hours — несколько часов."
      },
      {
       "t": "souvenirs",
       "why": "Подходит: a few souvenirs — несколько сувениров."
      },
      {
       "t": "tourists",
       "why": "Подходит: a few tourists — несколько туристов."
      }
     ],
     "why": "a few hours / souvenirs / tourists. luggage не посчитать — a little.",
     "retry": {
      "q": "С тремя словами говорят *a little*. С каким — нет?",
      "cards": [
       {
        "t": "postcards",
        "ok": true,
        "why": "Лишнее: postcards можно посчитать → *a few* postcards."
       },
       {
        "t": "money",
        "why": "Подходит: a little money — немного денег."
       },
       {
        "t": "time",
        "why": "Подходит: a little time — немного времени."
       },
       {
        "t": "sun cream",
        "why": "Подходит: a little sun cream — немного крема."
       }
      ],
      "why": "a little money / time / sun cream. postcards можно посчитать — a few."
     }
    }
   ]
  }
 ]
};
