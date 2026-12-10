/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-nouns-singular-plural",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Plurals (only plural / collective nouns)",
 "title": "Singular or plural? The news is…, my jeans are…, the team is / are…",
 "video": "10+/10+/13+/Singular vs plural nouns; countable uncountable/Singular vs plural nouns; countable uncountable.mp4",
 "memo": {
  "rule": "Некоторые английские слова ведут себя не так, как русские. Смотри на английское слово и выбирай {b:is} (как одно) или {o:are} (как много).",
  "table": {
   "head": [
    "",
    "Слова",
    "Глагол"
   ],
   "rows": [
    [
     "{b:Как одно}\nбез a/an",
     "money, news\nbread, milk, cheese, sugar",
     "{b:is} / {b:was}\nThe news {b:is} good.\nНовости хорошие."
    ],
    [
     "{o:Как много}\nтолько мн. ч.",
     "clothes, jeans, trousers, shorts, pyjamas\nscissors, pliers, binoculars\npeople, stairs, police",
     "{o:are} / {o:were}\nMy jeans {o:are} new.\nМои джинсы новые."
    ],
    [
     "{p:Группа людей}",
     "team, family, class, staff, audience",
     "{b:is} — целиком\n{o:are} — каждый"
    ]
   ]
  },
  "tables": [
   {
    "title": "Группа людей: is или are?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:целиком}",
      "My family {b:is} very big.\nУ меня очень большая семья."
     ],
     [
      "{o:каждый}",
      "My family {o:are} all tall.\nУ нас в семье все высокие."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The news are good.",
    "good": "The news is good.",
    "why": "*news* — как одно, хотя на конце -s."
   },
   {
    "bad": "My new jeans is too long.",
    "good": "My new jeans are too long.",
    "why": "*jeans* — только мн. ч.: are."
   },
   {
    "bad": "There is a cheese in the fridge.",
    "good": "There is some cheese in the fridge.",
    "why": "*cheese, bread, milk* — без a/an: *some* cheese."
   }
  ],
  "remember": "Смотри на английское слово, а не на русский перевод: «новости» — но {b:the news is}; «лестница» — но {o:the stairs are}; {o:the police are} — всегда.",
  "note": "«Одни джинсы, одни ножницы» — *a pair of* jeans, *a pair of* scissors. Просто a jeans не говорят.",
  "examples": [
   {
    "en": "The stairs are at the end of the corridor.",
    "ru": "Лестница — в конце коридора."
   },
   {
    "en": "Money isn't everything.",
    "ru": "Деньги — это ещё не всё."
   },
   {
    "en": "The police are looking for the thief.",
    "ru": "Полиция ищет вора."
   },
   {
    "en": "Our team is the best in town.",
    "ru": "Наша команда — лучшая в городе."
   },
   {
    "en": "The team are shaking hands with their fans.",
    "ru": "Игроки команды пожимают руки болельщикам."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Is или are? Разложи слова",
   "hint": "Слова *money, news, bread, milk* — как одно: *is*. Одежда из двух частей, инструменты, *people, stairs, police* — как много: *are*.",
   "items": [
    {
     "cols": [
      "is (как одно)",
      "are (как много)"
     ],
     "why": "news, money, bread, cheese — как одно: is. jeans, scissors, people, stairs, police — только мн. ч.: are.",
     "cards": [
      {
       "t": "news",
       "c": 0,
       "why": "*news* — «новости», но по-английски это одно целое: The news *is* good. На -s не смотри."
      },
      {
       "t": "money",
       "c": 0,
       "why": "*money* не считается штуками: Money *is* important."
      },
      {
       "t": "bread",
       "c": 0,
       "why": "*bread* — без a/an и без -s: The bread *is* fresh."
      },
      {
       "t": "cheese",
       "c": 0,
       "why": "*cheese* — как одно: This cheese *is* delicious."
      },
      {
       "t": "jeans",
       "c": 1,
       "why": "*jeans* — всегда мн. ч. (две штанины): My jeans *are* new."
      },
      {
       "t": "scissors",
       "c": 1,
       "why": "*scissors* — инструмент из двух половинок, всегда мн. ч.: The scissors *are* sharp."
      },
      {
       "t": "people",
       "c": 1,
       "why": "*people* — «люди», это мн. ч.: People *are* friendly here."
      },
      {
       "t": "stairs",
       "c": 1,
       "why": "*stairs* — «лестница», но по-английски мн. ч.: The stairs *are* on the left."
      },
      {
       "t": "police",
       "c": 1,
       "why": "*police* — всегда как много: The police *are* here."
      }
     ],
     "retry": {
      "cols": [
       "is (как одно)",
       "are (как много)"
      ],
      "why": "milk, butter, rice, lemonade — как одно: is. trousers, shorts, binoculars, pliers, clothes — только мн. ч.: are.",
      "cards": [
       {
        "t": "milk",
        "c": 0,
        "why": "*milk* — жидкость, как одно: The milk *is* cold."
       },
       {
        "t": "butter",
        "c": 0,
        "why": "*butter* — как одно: The butter *is* in the fridge."
       },
       {
        "t": "rice",
        "c": 0,
        "why": "*rice* — как одно, рисинки не считаем: Rice *is* cheap."
       },
       {
        "t": "lemonade",
        "c": 0,
        "why": "*lemonade* — напиток, как одно: The lemonade *is* sweet."
       },
       {
        "t": "trousers",
        "c": 1,
        "why": "*trousers* — одежда из двух штанин, всегда мн. ч.: My trousers *are* black."
       },
       {
        "t": "shorts",
        "c": 1,
        "why": "*shorts* — как trousers, всегда мн. ч.: These shorts *are* too big."
       },
       {
        "t": "binoculars",
        "c": 1,
        "why": "*binoculars* — прибор из двух трубок, всегда мн. ч.: The binoculars *are* on the shelf."
       },
       {
        "t": "pliers",
        "c": 1,
        "why": "*pliers* — инструмент из двух половинок, всегда мн. ч.: The pliers *are* in the box."
       },
       {
        "t": "clothes",
        "c": 1,
        "why": "*clothes* — «одежда», но по-английски мн. ч.: Your clothes *are* dirty."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери is или are",
   "hint": "*police, people* и одежда из двух частей (jeans, shorts) — *are*. *money, news, bread* — *is*.",
   "items": [
    {
     "q": "Hurry up! The police ___ outside our house!",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*police* — всегда как много: The police *are*…"
      },
      {
       "t": "is",
       "why": "*police* по-английски не бывает «одной»: The police *are*…, хотя по-русски «полиция приехала»."
      }
     ],
     "retry": {
      "q": "The people in this shop ___ really friendly.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "*people* — «люди», это мн. ч.: The people *are*…"
       },
       {
        "t": "is",
        "why": "*people* — это мн. ч. («люди»), поэтому *are*. Одного человека — a person."
       }
      ]
     }
    },
    {
     "q": "Mum, where ___ my shorts? I can't find them.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*shorts* — одежда из двух частей, всегда мн. ч.: Where *are* my shorts?"
      },
      {
       "t": "is",
       "why": "*shorts* — всегда мн. ч. Да и дальше сказано *them*: Where *are* my shorts?"
      }
     ],
     "retry": {
      "q": "These scissors ___ too sharp for little children.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "*scissors* — всегда мн. ч.: These scissors *are*…"
       },
       {
        "t": "is",
        "why": "*scissors* — инструмент из двух половинок, всегда мн. ч.: *are*. И перед ним *these*, а не this."
       }
      ]
     }
    },
    {
     "q": "I've got some money, but it ___ enough for a new phone.",
     "opts": [
      {
       "t": "isn't",
       "ok": true,
       "why": "*money* — как одно (it): it *isn't* enough."
      },
      {
       "t": "aren't",
       "why": "*money* не считается штуками, это одно целое (it): it *isn't* enough."
      }
     ],
     "retry": {
      "q": "This bread ___ fresh — I bought it this morning.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "*bread* — как одно: This bread *is* fresh."
       },
       {
        "t": "are",
        "why": "*bread* — как одно, без -s: This bread *is* fresh."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Только во множественном",
   "hint": "Только во мн. ч.: одежда из двух частей (jeans, trousers, pyjamas), приборы (binoculars), инструменты (scissors, pliers), а также *people, stairs*.",
   "items": [
    {
     "task": "Нажми на все слова, у которых бывает только множественное число.",
     "text": "Kate is packing for a holiday. Her jeans are on the bed and her pyjamas are in the bag. Where are her binoculars? Her brother took them to watch the people in the park.",
     "ok": [
      7,
      14,
      22,
      30
     ],
     "notes": {
      "5": "*holiday* — обычное слово: a holiday — two holidays.",
      "18": "*bag* — обычное слово: a bag — two bags.",
      "11": "*bed* — обычное слово: a bed — two beds.",
      "33": "*park* — обычное слово: a park — two parks."
     },
     "why": "Только во мн. ч.: jeans, pyjamas, binoculars, people. А holiday, bed, bag, brother, park — обычные слова: a bag — two bags.",
     "retry": {
      "task": "Нажми на все слова, у которых бывает только множественное число.",
      "text": "Dad wants to fix the fence, so he needs his pliers and a hammer. His trousers are old and dirty, but he doesn't care. Be careful: the stairs to the garden are wet!",
      "ok": [
       10,
       15,
       27
      ],
      "notes": {
       "13": "*hammer* — обычное слово: a hammer — two hammers.",
       "5": "*fence* — обычное слово: a fence — two fences.",
       "30": "*garden* — обычное слово: a garden — two gardens."
      },
      "why": "Только во мн. ч.: pliers, trousers, stairs. А fence, hammer, garden — обычные слова: a hammer — two hammers."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши is или are",
   "hint": "Как одно — *is*: news, money, bread. Как много — *are*: jeans, trousers, pyjamas. Группа людей: целиком — *is*, каждый по отдельности — *are*.",
   "items": [
    {
     "q": "These trousers ___ too long for me. Have you got a shorter pair?",
     "answers": [
      "are"
     ],
     "why": "*trousers* — всегда мн. ч.: These trousers *are*…",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*trousers* — одежда из двух штанин, всегда мн. ч.: *are*."
      }
     ],
     "other": "Нужен глагол be: is или are.",
     "retry": {
      "q": "My new pyjamas ___ really comfortable.",
      "answers": [
       "are"
      ],
      "why": "*pyjamas* — всегда мн. ч.: My pyjamas *are*…",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*pyjamas* — всегда мн. ч.: *are*."
       }
      ],
      "other": "Нужен глагол be: is или are."
     }
    },
    {
     "q": "Listen, everyone! The news ___ really good: we've won the competition!",
     "answers": [
      "is"
     ],
     "why": "*news* — как одно: The news *is*…",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*news* — как одно, хотя на конце -s: The news *is*…"
      },
      {
       "a": [
        "was"
       ],
       "why": "Новость сообщают прямо сейчас (Listen, everyone!) — нужно настоящее время: The news *is*…"
      }
     ],
     "other": "Нужен глагол be: is или are.",
     "retry": {
      "q": "Money ___ not the most important thing in life.",
      "answers": [
       "is"
      ],
      "why": "*money* — как одно: Money *is*…",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*money* не считается штуками, это одно целое: Money *is*…"
       }
      ],
      "other": "Нужен глагол be: is или are."
     }
    },
    {
     "q": "Our class ___ very small — only fifteen students.",
     "answers": [
      "is"
     ],
     "why": "Говорим о классе *целиком* (какой он по размеру) — *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Здесь класс — одно целое (маленький класс), поэтому *is*. *are* — когда говорим о каждом ученике отдельно."
      }
     ],
     "other": "Нужен глагол be: is или are.",
     "retry": {
      "q": "The football team ___ all wearing their new shirts today.",
      "answers": [
       "are"
      ],
      "why": "*all* и *their* — речь о каждом игроке отдельно, поэтому *are*.",
      "wrong": [
       {
        "a": [
         "is",
         "'s"
        ],
        "why": "Каждый игрок надел свою футболку (*all … their*) — команда как много людей: *are*."
       }
      ],
      "other": "Нужен глагол be: is или are."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине одежды",
   "hint": "Одежда из двух частей (jeans, pyjamas) — как много: *these … are*. *money, bread* — как одно: *is*, без a/an. *people* — *are*.",
   "items": [
    {
     "names": [
      "Mia",
      "Kate"
     ],
     "scene": "Мия и Кейт ходят по магазину одежды.",
     "lines": [
      {
       "who": 0,
       "t": "Look! ___ jeans are only £20!",
       "opts": [
        {
         "t": "These",
         "ok": true,
         "why": "*jeans* — мн. ч.: *these* jeans."
        },
        {
         "t": "This",
         "why": "*jeans* — всегда мн. ч., поэтому *these* jeans, а не this."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! But I've only got £10. The rest of my money ___ at home.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*money* — как одно: my money *is*…"
        },
        {
         "t": "are",
         "why": "*money* не считается штуками: my money *is*…"
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry, I can lend you some. Oh, these pyjamas ___ so cute!",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "*pyjamas* — всегда мн. ч.: these pyjamas *are*…"
        },
        {
         "t": "is",
         "why": "*pyjamas* — всегда мн. ч., и перед ними these: *are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "They are! And the people here ___ really helpful.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "*people* — «люди», мн. ч.: *are*."
        },
        {
         "t": "is",
         "why": "*people* — это мн. ч.: the people *are*…"
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, let's pay and get ___ bread for sandwiches.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "*bread* — без a/an: *some* bread."
        },
        {
         "t": "a",
         "why": "*bread* не считается штуками, с a/an не употребляется: *some* bread."
        }
       ]
      }
     ],
     "why": "jeans, pyjamas, people — как много (these, are); money и bread — как одно (is, some).",
     "retry": {
      "names": [
       "Ben",
       "Jack"
      ],
      "scene": "Бен и Джек собираются в поход.",
      "lines": [
       {
        "who": 0,
        "t": "Have you got the binoculars? I think they ___ still on the table.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "*binoculars* — всегда мн. ч.: They *are*…"
         },
         {
          "t": "is",
          "why": "*binoculars* — всегда мн. ч., и сказано They: *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, they're in my bag. Are ___ trousers OK for the walk?",
        "opts": [
         {
          "t": "these",
          "ok": true,
          "why": "*trousers* — мн. ч.: *these* trousers."
         },
         {
          "t": "this",
          "why": "*trousers* — всегда мн. ч.: *these* trousers."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, they're fine. And your money — ___ it safe in your pocket?",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*money* — как одно (it): *is* it safe?"
         },
         {
          "t": "are",
          "why": "*money* — как одно (it): *is* it…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, don't worry. Let's take ___ milk too.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "*milk* — без a/an: *some* milk."
         },
         {
          "t": "a",
          "why": "*milk* — жидкость, с a не употребляется: *some* milk."
         }
        ]
       }
      ],
      "why": "binoculars, trousers — как много (these, are); money — как одно (is); milk — без a/an (some)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Только мн. ч. — jeans, scissors, stairs, trousers, people (are). *news, money, bread, milk* — как одно (is), без a/an.",
   "items": [
    {
     "q": "Три слова бывают только во множественном числе, а одно — нет. Какое лишнее?",
     "why": "jeans, scissors, stairs — всегда мн. ч.; bag — обычное слово: a bag — two bags.",
     "cards": [
      {
       "t": "bag",
       "ok": true,
       "why": "*bag* — обычное слово: a bag, two bags. Остальные бывают только во мн. ч."
      },
      {
       "t": "jeans",
       "why": "*jeans* — всегда мн. ч.: my jeans are…"
      },
      {
       "t": "scissors",
       "why": "*scissors* — всегда мн. ч.: the scissors are…"
      },
      {
       "t": "stairs",
       "why": "*stairs* — всегда мн. ч.: the stairs are…"
      }
     ],
     "retry": {
      "q": "С тремя словами говорят are, а с одним — is. Какое лишнее?",
      "why": "trousers, binoculars, people — are; news — is, хотя на конце -s.",
      "cards": [
       {
        "t": "news",
        "ok": true,
        "why": "*news* — как одно: the news *is*. На -s не смотри!"
       },
       {
        "t": "trousers",
        "why": "*trousers* — мн. ч.: my trousers *are*…"
       },
       {
        "t": "binoculars",
        "why": "*binoculars* — мн. ч.: the binoculars *are*…"
       },
       {
        "t": "people",
        "why": "*people* — мн. ч.: people *are*…"
       }
      ]
     }
    },
    {
     "q": "Одна фраза составлена неправильно. Найди её.",
     "why": "bread — без a/an: some bread. А some money, some milk, a sandwich — верно.",
     "cards": [
      {
       "t": "a bread",
       "ok": true,
       "why": "*bread* с a не употребляется: *some bread*."
      },
      {
       "t": "some money",
       "why": "*some money* — верно: money без a/an."
      },
      {
       "t": "some milk",
       "why": "*some milk* — верно: milk без a/an."
      },
      {
       "t": "a sandwich",
       "why": "*a sandwich* — верно: бутерброды считаем, a sandwich — two sandwiches."
      }
     ],
     "retry": {
      "q": "Одна фраза составлена неправильно. Найди её.",
      "why": "money — без a/an: some money. А some cheese, some butter, a banana — верно.",
      "cards": [
       {
        "t": "a money",
        "ok": true,
        "why": "*money* с a не употребляется: *some money*."
       },
       {
        "t": "some cheese",
        "why": "*some cheese* — верно: cheese без a/an."
       },
       {
        "t": "some butter",
        "why": "*some butter* — верно: butter без a/an."
       },
       {
        "t": "a banana",
        "why": "*a banana* — верно: бананы считаем, a banana — two bananas."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени слово",
   "hint": "jeans, scissors — только мн. ч.: *these … are*. bread, money — как одно: *the … is*, без -s.",
   "items": [
    {
     "src": "This T-shirt is too big. (jeans)",
     "task": "Перепиши предложение со словом из скобок.",
     "answers": [
      "These jeans are too big."
     ],
     "why": "*jeans* — только мн. ч.: *These* jeans *are*…",
     "wrong": [
      {
       "a": [
        "This jeans is too big.",
        "These jeans is too big.",
        "This jeans are too big."
       ],
       "why": "*jeans* — всегда мн. ч.: нужны *these* и *are*."
      }
     ],
     "other": "Замени T-shirt на jeans и измени this и is.",
     "retry": {
      "src": "This knife is very sharp. (scissors)",
      "task": "Перепиши предложение со словом из скобок.",
      "answers": [
       "These scissors are very sharp."
      ],
      "why": "*scissors* — только мн. ч.: *These* scissors *are*…",
      "wrong": [
       {
        "a": [
         "This scissors is very sharp.",
         "These scissors is very sharp.",
         "This scissors are very sharp."
        ],
        "why": "*scissors* — всегда мн. ч.: нужны *these* и *are*."
       }
      ],
      "other": "Замени knife на scissors и измени this и is."
     }
    },
    {
     "src": "The sandwiches are fresh. (bread)",
     "task": "Перепиши предложение со словом из скобок.",
     "answers": [
      "The bread is fresh."
     ],
     "why": "*bread* — как одно, без -s: The bread *is*…",
     "wrong": [
      {
       "a": [
        "The bread are fresh.",
        "The breads are fresh.",
        "The breads is fresh."
       ],
       "why": "*bread* — без -s и с глаголом *is*: The bread is fresh."
      }
     ],
     "other": "Замени sandwiches на bread и измени are.",
     "retry": {
      "src": "The coins are on the table. (money)",
      "task": "Перепиши предложение со словом из скобок.",
      "answers": [
       "The money is on the table."
      ],
      "why": "*money* — как одно, без -s: The money *is*…",
      "wrong": [
       {
        "a": [
         "The money are on the table.",
         "The moneys are on the table.",
         "The moneys is on the table."
        ],
        "why": "*money* — без -s и с глаголом *is*: The money is on the table."
       }
      ],
      "other": "Замени coins на money и измени are."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "news, money, bread — *is*, без a/an. jeans, stairs, people, police — *are*. Группа людей целиком — *is*, каждый по отдельности — *are*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Смотри на английское слово: news — is, police и jeans — are, bread — без a/an.",
     "rows": [
      {
       "s": "The stairs are at the end of the corridor.",
       "ok": true,
       "why": "*stairs* — всегда мн. ч.: are. Всё верно.",
       "brief": "stairs — are."
      },
      {
       "s": "The police is looking for the thief.",
       "ok": false,
       "why": "*police* — всегда как много: The police *are* looking…",
       "brief": "Нужно are."
      },
      {
       "s": "Our family is very big — there are eight of us.",
       "ok": true,
       "why": "Семья целиком (её размер) — *is*. Всё верно.",
       "brief": "Семья целиком — is."
      },
      {
       "s": "I need a new jeans for the party.",
       "ok": false,
       "why": "*jeans* — мн. ч., с a не употребляется: I need new jeans (или a pair of jeans).",
       "brief": "Без a: new jeans."
      },
      {
       "s": "Money doesn't grow on trees.",
       "ok": true,
       "why": "*money* — как одно: doesn't. Всё верно.",
       "brief": "money — как одно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Смотри на английское слово: news — is, trousers и people — are, butter — без a/an.",
      "rows": [
       {
        "s": "My new trousers are black.",
        "ok": true,
        "why": "*trousers* — всегда мн. ч.: are. Всё верно.",
        "brief": "trousers — are."
       },
       {
        "s": "The news were on TV last night.",
        "ok": false,
        "why": "*news* — как одно: The news *was* on TV…",
        "brief": "Нужно was."
       },
       {
        "s": "The people in my town are very friendly.",
        "ok": true,
        "why": "*people* — мн. ч.: are. Всё верно.",
        "brief": "people — are."
       },
       {
        "s": "Can I have a butter, please?",
        "ok": false,
        "why": "*butter* — без a/an: Can I have *some* butter, please?",
        "brief": "Нужно some butter."
       },
       {
        "s": "The team are shaking hands with their fans.",
        "ok": true,
        "why": "Каждый игрок пожимает руки (*their*) — команда как много людей: are. Всё верно.",
        "brief": "Каждый игрок — are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Как одно (is, без a/an): news, money, bread, cheese, milk. Как много (are): jeans, pyjamas, trousers, people, police.",
   "items": [
    {
     "s": "My new jeans is too tight.",
     "bad": 3,
     "fix": [
      "are"
     ],
     "why": "*jeans* — всегда мн. ч.: My new jeans *are*…",
     "pick": {
      "2": "*jeans* — верно: это слово всегда с -s."
     },
     "retry": {
      "s": "Your pyjamas is under the pillow.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "*pyjamas* — всегда мн. ч.: Your pyjamas *are*…",
      "pick": {
       "1": "*pyjamas* — верно: это слово всегда с -s."
      }
     }
    },
    {
     "s": "Listen! The news are very exciting.",
     "bad": 3,
     "fix": [
      "is"
     ],
     "why": "*news* — как одно: The news *is*…",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Listen! — новость звучит прямо сейчас, нужно настоящее время: *is*."
      }
     ],
     "pick": {
      "2": "*news* — верно: это слово всегда с -s, но глагол при нём — is."
     },
     "retry": {
      "s": "Your money are in your coat pocket.",
      "bad": 2,
      "fix": [
       "is"
      ],
      "why": "*money* — как одно: Your money *is*…",
      "pick": {
       "1": "*money* — верно: у этого слова нет мн. ч."
      }
     }
    },
    {
     "s": "There is a cheese in the fridge.",
     "bad": 2,
     "fix": [
      "some"
     ],
     "why": "*cheese* — без a/an: There is *some* cheese…",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "*cheese* не употребляется ни с a, ни с an: *some* cheese."
      }
     ],
     "pick": {
      "3": "*cheese* — верно, ошибка в слове перед ним."
     },
     "retry": {
      "s": "There's a milk in the fridge if you're thirsty.",
      "bad": 1,
      "fix": [
       "some"
      ],
      "why": "*milk* — без a/an: There's *some* milk…",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "*milk* не употребляется ни с a, ни с an: *some* milk."
       }
      ],
      "pick": {
       "2": "*milk* — верно, ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*police, people, shorts* — *are*. *news* — *is / was*. Одно слово в наборе лишнее.",
   "items": [
    {
     "ru": "Полиция уже здесь.",
     "words": [
      "The",
      "police",
      "are",
      "already",
      "here"
     ],
     "extra": [
      "is"
     ],
     "answer": "The police are already here.",
     "alt": [
      "The police are here already."
     ],
     "why": "*police* — всегда как много: The police *are*…",
     "wrong": [
      {
       "a": "The police already are here",
       "why": "*already* ставим после are: The police are *already* here."
      }
     ],
     "extraWhy": {
      "is": "*police* — всегда мн. ч.: нужно *are*, а не is."
     },
     "other": "Начни с The police …",
     "retry": {
      "ru": "Люди в этом магазине очень дружелюбные.",
      "words": [
       "The",
       "people",
       "in",
       "this",
       "shop",
       "are",
       "very",
       "friendly"
      ],
      "extra": [
       "is"
      ],
      "answer": "The people in this shop are very friendly.",
      "why": "*people* — мн. ч.: The people *are*…",
      "wrong": [
       {
        "a": "The people are in this shop very friendly",
        "why": "Сначала «люди в этом магазине» — The people in this shop, потом *are very friendly*."
       }
      ],
      "extraWhy": {
       "is": "*people* — мн. ч.: нужно *are*, а не is."
      },
      "other": "Начни с The people in this shop …"
     }
    },
    {
     "ru": "Новости по телевизору были хорошими.",
     "words": [
      "The",
      "news",
      "on",
      "TV",
      "was",
      "good"
     ],
     "extra": [
      "were"
     ],
     "answer": "The news on TV was good.",
     "why": "*news* — как одно: The news *was* good.",
     "wrong": [
      {
       "a": "The news was on TV good",
       "why": "Сначала «новости по телевизору» — The news on TV, потом *was good*."
      }
     ],
     "extraWhy": {
      "were": "*news* — как одно: нужно *was*, а не were."
     },
     "other": "Начни с The news on TV …",
     "retry": {
      "ru": "Мои новые шорты — в шкафу.",
      "words": [
       "My",
       "new",
       "shorts",
       "are",
       "in",
       "the",
       "wardrobe"
      ],
      "extra": [
       "is"
      ],
      "answer": "My new shorts are in the wardrobe.",
      "why": "*shorts* — всегда мн. ч.: My new shorts *are*…",
      "wrong": [
       {
        "a": "My shorts new are in the wardrobe",
        "why": "Прилагательное new стоит перед словом shorts: *my new shorts*."
       }
      ],
      "extraWhy": {
       "is": "*shorts* — всегда мн. ч.: нужно *are*, а не is."
      },
      "other": "Начни с My new shorts …"
     }
    }
   ]
  }
 ]
};
