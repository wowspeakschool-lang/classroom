/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-quantifiers-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "much/many/a lot of",
 "title": "very few, very little; How many? — Not many. / A lot.",
 "memo": {
  "rule": "{r:very few} / {r:very little} — *очень мало, почти совсем нет*. А в коротком ответе слово можно не повторять: {g:A lot.} {g:Lots.} {b:Not many.} {o:Not much.} — *без of*.",
  "table": {
   "title": "very few / very little",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{r:very few}\nможно посчитать",
     "{r:Very few} people swim here in October.\nВ октябре здесь купается очень мало людей."
    ],
    [
     "{r:very little}\nнельзя посчитать",
     "We had {r:very little} money left.\nУ нас осталось совсем мало денег."
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ — без слова и без of",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "{b:How many} photos did you take?\nСколько фото ты сделал?",
      "{g:A lot.} / {g:Lots.} — Много.\n{b:Not many.} — Немного."
     ],
     [
      "{o:How much} money did you spend?\nСколько денег ты потратил?",
      "{g:A lot.} / {g:Lots.} — Много.\n{o:Not much.} — Немного."
     ],
     [
      "What's the town like?\nКак тебе город?",
      "Great! There's {g:lots} going on.\nКласс! Там много всего происходит."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "How many souvenirs did you buy? — Not much.",
    "good": "How many souvenirs did you buy? — Not many.",
    "why": "souvenirs можно посчитать → *Not many*."
   },
   {
    "bad": "I took a lot of.",
    "good": "I took a lot.",
    "why": "Слова после нет — без of: *a lot*."
   },
   {
    "bad": "There were very a few people there.",
    "good": "There were very few people there.",
    "why": "very — только с few / little *без a*."
   }
  ],
  "remember": "Слово после есть → a lot {g:of} photos. Слова нет → просто {g:a lot} / {g:lots}. {r:very} — только с few / little без a.",
  "note": "Not many / Not much — «немного, не очень много». very few / very little — ещё меньше: «почти совсем нет».",
  "examples": [
   {
    "en": "Very few tourists know about this beach.",
    "ru": "Об этом пляже знает очень мало туристов."
   },
   {
    "en": "There was very little snow, so we couldn't ski.",
    "ru": "Снега было совсем мало, и мы не смогли покататься на лыжах."
   },
   {
    "en": "How many museums did you visit? — Lots!",
    "ru": "Сколько музеев ты посетил? — Много!"
   },
   {
    "en": "How much luggage have you got? — Not much.",
    "ru": "Сколько у тебя багажа? — Немного."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "very few / very little — очень мало (без a). Короткий ответ: A lot. / Lots. / Not many. / Not much. — без of.",
   "items": [
    {
     "q": "The beach was empty. ___ people swim there in October.",
     "opts": [
      {
       "t": "Very few",
       "ok": true,
       "why": "people можно посчитать, их почти нет → *Very few*."
      },
      {
       "t": "Very a few",
       "why": "very с a не ставят: *very few*."
      },
      {
       "t": "Very little",
       "why": "little — с тем, что нельзя посчитать. people можно → *Very few*."
      }
     ],
     "retry": {
      "q": "We had ___ money left at the end of the trip — only two euros!",
      "opts": [
       {
        "t": "very little",
        "ok": true,
        "why": "money не посчитать, почти нет → *very little*."
       },
       {
        "t": "very few",
        "why": "few — с тем, что можно посчитать. money — нельзя → *very little*."
       },
       {
        "t": "very a little",
        "why": "very с a не ставят: *very little*."
       }
      ]
     }
    },
    {
     "q": "How many postcards did you send? — ___ Only two.",
     "opts": [
      {
       "t": "Not many.",
       "ok": true,
       "why": "postcards можно посчитать, их мало (только две) → *Not many*."
      },
      {
       "t": "Not much.",
       "why": "much — с тем, что нельзя посчитать. postcards можно → *Not many*."
      },
      {
       "t": "A lot.",
       "why": "A lot — «много». А тут только две → *Not many*."
      }
     ],
     "retry": {
      "q": "How much time do we have? — ___ The train leaves in five minutes!",
      "opts": [
       {
        "t": "Not much.",
        "ok": true,
        "why": "time не посчитать, его мало → *Not much*."
       },
       {
        "t": "Not many.",
        "why": "many — с тем, что можно посчитать. time — нельзя → *Not much*."
       },
       {
        "t": "Lots.",
        "why": "Lots — «много». А поезд через пять минут → *Not much*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос и подходящий короткий ответ.",
   "hint": "Можно посчитать — Not many. Нельзя — Not much. Много — A lot / Lots.",
   "items": [
    {
     "pairs": [
      {
       "l": "How many photos did you take?",
       "r": "Lots — my phone is full!",
       "why": "Фото можно посчитать; телефон забит → *Lots*."
      },
      {
       "l": "How much money did you spend?",
       "r": "Not much. Everything was really cheap.",
       "why": "money не посчитать; всё дёшево → *Not much*."
      },
      {
       "l": "How many people were on the beach?",
       "r": "Not many. The water was too cold to swim in.",
       "why": "people можно посчитать; вода холодная → *Not many*."
      },
      {
       "l": "What's the town like in summer?",
       "r": "Great! There's lots going on.",
       "why": "Летом в городе много всего происходит → *lots* going on."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "How many souvenirs did you buy?",
        "r": "Not many — just a T-shirt and a mug.",
        "why": "Сувениры можно посчитать; всего два → *Not many*."
       },
       {
        "l": "How much sun cream have we got?",
        "r": "Not much. We need to buy some more.",
        "why": "Крем не посчитать; надо купить ещё → *Not much*."
       },
       {
        "l": "How many museums did you visit?",
        "r": "Lots! We went to a different one every day.",
        "why": "Музеи можно посчитать; каждый день новый → *Lots*."
       },
       {
        "l": "Is the hotel quiet in the evening?",
        "r": "Not really. There's lots going on.",
        "why": "Вечером много всего происходит → *lots* going on."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Впиши одно слово: many, much, few или little.",
   "hint": "very few / very little — очень мало (без a). Короткий ответ: A lot. / Lots. / Not many. / Not much. — без of.",
   "items": [
    {
     "q": "How many tickets did you buy? — Not ___. Just two.",
     "answers": [
      "many"
     ],
     "why": "tickets можно посчитать → Not *many*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "much — с тем, что нельзя посчитать. tickets можно → *many*."
      }
     ],
     "other": "Нужно: many.",
     "retry": {
      "q": "How much luggage have you got? — Not ___. Only a small bag.",
      "answers": [
       "much"
      ],
      "why": "luggage не посчитать → Not *much*.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "many — с тем, что можно посчитать. luggage — нельзя → *much*."
       }
      ],
      "other": "Нужно: much."
     }
    },
    {
     "q": "There was very ___ snow, so we couldn't ski.",
     "answers": [
      "little"
     ],
     "why": "snow не посчитать, почти нет → very *little*.",
     "wrong": [
      {
       "a": [
        "few"
       ],
       "why": "few — с тем, что можно посчитать. snow — нельзя → *little*."
      },
      {
       "a": [
        "a little",
        "a few"
       ],
       "why": "very с a не ставят: very *little*."
      }
     ],
     "other": "Нужно: little.",
     "retry": {
      "q": "Very ___ tourists know about this beautiful beach.",
      "answers": [
       "few"
      ],
      "why": "tourists можно посчитать, почти нет → Very *few*.",
      "wrong": [
       {
        "a": [
         "little"
        ],
        "why": "little — с тем, что нельзя посчитать. tourists можно → *few*."
       },
       {
        "a": [
         "a few",
         "a little"
        ],
        "why": "very с a не ставят: Very *few*."
       }
      ],
      "other": "Нужно: few."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как съездил?",
   "hint": "very few / very little — очень мало (без a). Короткий ответ: A lot. / Lots. / Not many. / Not much. — без of. There's lots going on — «много всего происходит».",
   "items": [
    {
     "names": [
      "Max",
      "Grace"
     ],
     "scene": "Грейс вернулась с фестиваля в Эдинбурге. Макс расспрашивает.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Grace! How was Edinburgh?"
      },
      {
       "who": 1,
       "t": "Amazing! There's ___ going on there in August.",
       "opts": [
        {
         "t": "lots",
         "ok": true,
         "why": "Слова после нет → просто *lots*: There's lots going on."
        },
        {
         "t": "lots of",
         "why": "После lots of нужно слово (lots of shows). Здесь слова нет → *lots*."
        },
        {
         "t": "much",
         "why": "«Много» в утверждении — *lots*, не much."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you see many shows?"
      },
      {
       "who": 1,
       "t": "___ Five or six every day!",
       "opts": [
        {
         "t": "Lots!",
         "ok": true,
         "why": "Пять-шесть в день — это много → *Lots!*"
        },
        {
         "t": "Not much.",
         "why": "shows можно посчитать, и их много → *Lots!*"
        },
        {
         "t": "Very few.",
         "why": "Very few — «очень мало». А тут пять-шесть в день → *Lots!*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Did you spend much money?"
      },
      {
       "who": 1,
       "t": "___ Lots of the shows were free.",
       "opts": [
        {
         "t": "Not much.",
         "ok": true,
         "why": "money не посчитать, потратила мало → *Not much*."
        },
        {
         "t": "Not many.",
         "why": "many — с тем, что можно посчитать. money — нельзя → *Not much*."
        },
        {
         "t": "A lot.",
         "why": "A lot — «много». А шоу были бесплатные → *Not much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I had ___ free time last month — I was studying for exams.",
       "opts": [
        {
         "t": "very little",
         "ok": true,
         "why": "time не посчитать, почти не было → *very little*."
        },
        {
         "t": "very few",
         "why": "few — с тем, что можно посчитать. time — нельзя → *very little*."
        },
        {
         "t": "very a little",
         "why": "very с a не ставят: *very little*."
        }
       ]
      }
     ],
     "why": "lots going on, Lots!, Not much., very little time.",
     "retry": {
      "names": [
       "Zoe",
       "Nick"
      ],
      "scene": "Ник съездил зимой в приморский город Брайтон. Зоя расспрашивает.",
      "lines": [
       {
        "who": 0,
        "t": "What's Brighton like in winter?"
       },
       {
        "who": 1,
        "t": "Quiet. ___ tourists go there in January.",
        "opts": [
         {
          "t": "Very few",
          "ok": true,
          "why": "tourists можно посчитать, их почти нет → *Very few*."
         },
         {
          "t": "Very little",
          "why": "little — с тем, что нельзя посчитать. tourists можно → *Very few*."
         },
         {
          "t": "Very a few",
          "why": "very с a не ставят: *Very few*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you take many photos?"
       },
       {
        "who": 1,
        "t": "___ Only about ten.",
        "opts": [
         {
          "t": "Not many.",
          "ok": true,
          "why": "photos можно посчитать, их мало → *Not many*."
         },
         {
          "t": "Not much.",
          "why": "much — с тем, что нельзя посчитать. photos можно → *Not many*."
         },
         {
          "t": "Lots.",
          "why": "Lots — «много». А всего десять → *Not many*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How much time did you spend on the beach?"
       },
       {
        "who": 1,
        "t": "___ — it was freezing! But the cafés were great.",
        "opts": [
         {
          "t": "Very little",
          "ok": true,
          "why": "time не посчитать, почти не было → *Very little*."
         },
         {
          "t": "Very few",
          "why": "few — с тем, что можно посчитать. time — нельзя → *Very little*."
         },
         {
          "t": "A lot",
          "why": "A lot — «много». А было ужасно холодно → *Very little*."
         }
        ]
       },
       {
        "who": 0,
        "t": "So there's still ___ to do in winter!",
        "opts": [
         {
          "t": "lots",
          "ok": true,
          "why": "Слова после нет → просто *lots*: there's lots to do."
         },
         {
          "t": "lots of",
          "why": "После lots of нужно слово. Здесь слова нет → *lots*."
         },
         {
          "t": "many",
          "why": "«Много» в утверждении без слова — *lots*."
         }
        ]
       }
      ],
      "why": "Very few tourists, Not many., Very little, lots to do."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Not many или Not much?",
   "say": "Разложи вопросы: какой короткий ответ к ним подходит?",
   "hint": "Можно посчитать — Not many. Нельзя посчитать — Not much.",
   "items": [
    {
     "cols": [
      "Not many.",
      "Not much."
     ],
     "cards": [
      {
       "t": "How many photos…?",
       "c": 0,
       "why": "photos можно посчитать → *Not many.*"
      },
      {
       "t": "How many tourists…?",
       "c": 0,
       "why": "tourists можно посчитать → *Not many.*"
      },
      {
       "t": "How many bags…?",
       "c": 0,
       "why": "bags можно посчитать → *Not many.*"
      },
      {
       "t": "How much money…?",
       "c": 1,
       "why": "money не посчитать → *Not much.*"
      },
      {
       "t": "How much luggage…?",
       "c": 1,
       "why": "luggage не посчитать → *Not much.*"
      },
      {
       "t": "How much snow…?",
       "c": 1,
       "why": "snow не посчитать → *Not much.*"
      }
     ],
     "why": "How many…? — Not many. How much…? — Not much.",
     "retry": {
      "cols": [
       "Not many.",
       "Not much."
      ],
      "cards": [
       {
        "t": "How many tickets…?",
        "c": 0,
        "why": "tickets можно посчитать → *Not many.*"
       },
       {
        "t": "How many days…?",
        "c": 0,
        "why": "days можно посчитать → *Not many.*"
       },
       {
        "t": "How many shops…?",
        "c": 0,
        "why": "shops можно посчитать → *Not many.*"
       },
       {
        "t": "How much time…?",
        "c": 1,
        "why": "time не посчитать → *Not much.*"
       },
       {
        "t": "How much water…?",
        "c": 1,
        "why": "water не посчитать → *Not much.*"
       },
       {
        "t": "How much food…?",
        "c": 1,
        "why": "food не посчитать → *Not much.*"
       }
      ],
      "why": "How many…? — Not many. How much…? — Not much."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши, как сказано.",
   "hint": "very few / very little — очень мало (без a). Короткий ответ: A lot. / Lots. / Not many. / Not much. — без of.",
   "items": [
    {
     "src": "There were almost no people on the beach.",
     "task": "То же с very: There were … people on the beach.",
     "answers": [
      "There were very few people on the beach."
     ],
     "why": "people можно посчитать, почти нет → *very few* people.",
     "wrong": [
      {
       "a": [
        "There were very little people on the beach."
       ],
       "why": "little — с тем, что нельзя посчитать. people можно → *very few*."
      },
      {
       "a": [
        "There were very a few people on the beach."
       ],
       "why": "very с a не ставят: *very few*."
      }
     ],
     "other": "Нужно: There were very few people on the beach.",
     "retry": {
      "src": "We had almost no time to swim.",
      "task": "То же с very: We had … time to swim.",
      "answers": [
       "We had very little time to swim."
      ],
      "why": "time не посчитать, почти нет → *very little* time.",
      "wrong": [
       {
        "a": [
         "We had very few time to swim."
        ],
        "why": "few — с тем, что можно посчитать. time — нельзя → *very little*."
       },
       {
        "a": [
         "We had very a little time to swim."
        ],
        "why": "very с a не ставят: *very little*."
       }
      ],
      "other": "Нужно: We had very little time to swim."
     }
    },
    {
     "src": "— How much money did you spend? — I spent a lot of money.",
     "task": "Ответь коротко, без слова money (1–2 слова).",
     "answers": [
      "A lot.",
      "Lots."
     ],
     "why": "Слова после нет → просто *A lot.* (или *Lots.*)",
     "wrong": [
      {
       "a": [
        "A lot of.",
        "Lots of."
       ],
       "why": "Без слова после — без of: *A lot.*"
      },
      {
       "a": [
        "Much."
       ],
       "why": "«Много» в коротком ответе — *A lot.* или *Lots.*"
      }
     ],
     "other": "Нужно: A lot.",
     "retry": {
      "src": "— How many photos did you take? — I didn't take many photos.",
      "task": "Ответь коротко, без слова photos (2 слова).",
      "answers": [
       "Not many."
      ],
      "why": "photos можно посчитать, мало → *Not many.*",
      "wrong": [
       {
        "a": [
         "Not much."
        ],
        "why": "much — с тем, что нельзя посчитать. photos можно → *Not many.*"
       },
       {
        "a": [
         "Not many of."
        ],
        "why": "Без слова после — без of: *Not many.*"
       }
      ],
      "other": "Нужно: Not many."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "very few / very little — очень мало (без a). Короткий ответ: A lot. / Lots. / Not many. / Not much. — без of.",
   "items": [
    {
     "q": "Правильно ли составлено?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "How much time do we have? — Not much.",
       "ok": true,
       "why": "time не посчитать → *Not much*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Very a few people came to the concert.",
       "ok": false,
       "why": "very с a не ставят: *Very few* people.",
       "brief": "Нужно Very few."
      },
      {
       "s": "I bought a lot of.",
       "ok": false,
       "why": "Слова после нет — без of: I bought *a lot*.",
       "brief": "Нужно a lot."
      },
      {
       "s": "There's lots going on in London at weekends.",
       "ok": true,
       "why": "Слова после нет → *lots* going on. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "How many sandwiches are left? — Not much.",
       "ok": false,
       "why": "sandwiches можно посчитать → *Not many*.",
       "brief": "Нужно Not many."
      }
     ],
     "why": "very few / very little без a; короткий ответ — A lot / Lots / Not many / Not much, без of.",
     "retry": {
      "q": "Правильно ли составлено?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "How many friends came to your party? — Lots!",
        "ok": true,
        "why": "Слова после нет → *Lots!* Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We had very few money for souvenirs.",
        "ok": false,
        "why": "money не посчитать → *very little* money.",
        "brief": "Нужно very little."
       },
       {
        "s": "Did you buy many souvenirs? — Not many.",
        "ok": true,
        "why": "souvenirs можно посчитать → *Not many*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "My sister reads a lot of.",
        "ok": false,
        "why": "Слова после нет — без of: reads *a lot*.",
        "brief": "Нужно a lot."
       },
       {
        "s": "Very little tourists visit the island.",
        "ok": false,
        "why": "tourists можно посчитать → *Very few* tourists.",
        "brief": "Нужно Very few."
       }
      ],
      "why": "very few / very little без a; короткий ответ — A lot / Lots / Not many / Not much, без of."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "very few — можно посчитать, very little — нельзя. Без слова после — lots, без of.",
   "items": [
    {
     "ru": "Очень мало людей знают об этом пляже.",
     "words": [
      "Very",
      "few",
      "people",
      "know",
      "about",
      "this",
      "beach."
     ],
     "extra": [
      "little"
     ],
     "answer": "Very few people know about this beach.",
     "why": "people можно посчитать → *Very few* people.",
     "extraWhy": {
      "little": "little — с тем, что нельзя посчитать. people можно → *few*."
     },
     "other": "Начни с Very few …",
     "retry": {
      "ru": "В этом городе всегда много всего происходит.",
      "words": [
       "There's",
       "always",
       "lots",
       "going",
       "on",
       "in",
       "this",
       "town."
      ],
      "extra": [
       "of"
      ],
      "answer": "There's always lots going on in this town.",
      "why": "После lots не сказано, *чего* много → без of: *lots going on*.",
      "extraWhy": {
       "of": "Слова после lots нет → *of* не нужно."
      },
      "other": "Начни с There's always lots …",
      "alt": [
       "In this town there's always lots going on."
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "few / many — с тем, что можно посчитать. little / much — с тем, что нельзя.",
   "items": [
    {
     "s": "We had very few time to see the city.",
     "bad": 3,
     "fix": [
      "little"
     ],
     "why": "time не посчитать → very *little* time.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "very much time — тогда смысл «очень много». А нужно «очень мало» → very *little*."
      }
     ],
     "pick": {
      "2": "*very* — верно. Ошибка в следующем слове."
     },
     "retry": {
      "s": "How many apples are left? — Not much.",
      "bad": 7,
      "fix": [
       "many"
      ],
      "why": "apples можно посчитать → Not *many*.",
      "pick": {
       "1": "*How many apples* — верно. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "How many…? — Not many / A lot / Lots. How much…? — Not much / A lot / Lots.",
   "items": [
    {
     "q": "Три ответа подходят к вопросу *How many photos did you take?* Какой — нет?",
     "cards": [
      {
       "t": "Not much.",
       "ok": true,
       "why": "Лишнее: photos можно посчитать → *Not many*, а не Not much."
      },
      {
       "t": "Lots.",
       "why": "Подходит: Lots. — Много."
      },
      {
       "t": "Not many.",
       "why": "Подходит: Not many. — Немного."
      },
      {
       "t": "A lot.",
       "why": "Подходит: A lot. — Много."
      }
     ],
     "why": "Lots. / A lot. / Not many. Not much — для того, что нельзя посчитать.",
     "retry": {
      "q": "Три ответа подходят к вопросу *How much money did you spend?* Какой — нет?",
      "cards": [
       {
        "t": "Not many.",
        "ok": true,
        "why": "Лишнее: money не посчитать → *Not much*, а не Not many."
       },
       {
        "t": "Not much.",
        "why": "Подходит: Not much. — Немного."
       },
       {
        "t": "A lot.",
        "why": "Подходит: A lot. — Много."
       },
       {
        "t": "Very little.",
        "why": "Подходит: Very little. — Совсем мало."
       }
      ],
      "why": "Not much. / A lot. / Very little. Not many — для того, что можно посчитать."
     }
    }
   ]
  }
 ]
};
