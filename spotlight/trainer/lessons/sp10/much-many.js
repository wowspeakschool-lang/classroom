/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-much-many",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "much/many/a lot of",
 "title": "a lot of, much, many: How many? How much?",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "*Много* по-английски: в утверждении — {g:a lot of} / {g:lots of} (с любыми словами). В вопросе и в отрицании — {b:many} (то, что можно посчитать) или {o:much} (то, что нельзя посчитать).",
  "table": {
   "head": [
    "",
    "Можно посчитать",
    "Нельзя посчитать"
   ],
   "rows": [
    [
     "*+*",
     "There were {g:a lot of} tourists.\nТам было много туристов.",
     "We spent {g:lots of} money.\nМы потратили много денег."
    ],
    [
     "*−*",
     "We didn't buy {b:many} souvenirs.\nМы купили не так много сувениров.",
     "We haven't got {o:much} time.\nУ нас не так много времени."
    ],
    [
     "*?*",
     "{b:How many} bags have you got?\nСколько у тебя сумок?",
     "{o:How much} luggage have you got?\nСколько у тебя багажа?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "We spent much money on holiday.",
    "good": "We spent a lot of money on holiday.",
    "why": "В утверждении — *a lot of*, а не much."
   },
   {
    "bad": "How much tourists come here?",
    "good": "How many tourists come here?",
    "why": "tourists можно посчитать → *many*."
   },
   {
    "bad": "There isn't many water in the bottle.",
    "good": "There isn't much water in the bottle.",
    "why": "water не посчитать → *much*."
   }
  ],
  "remember": "{g:+} a lot of / lots of · {r:−} и {p:?} much / many. Перед словом — всегда a lot {g:of}, lots {g:of}.",
  "note": "a lot of = lots of, lots of — чуть разговорнее. Можно посчитать: days, photos, tourists, souvenirs, bags. Нельзя: money, time, luggage, water, food, information.",
  "examples": [
   {
    "en": "There are lots of cafés on the beach.",
    "ru": "На пляже много кафе."
   },
   {
    "en": "Did you spend much money in the sales?",
    "ru": "Ты много потратил на распродаже?"
   },
   {
    "en": "How many days are you staying in London?",
    "ru": "Сколько дней вы пробудете в Лондоне?"
   },
   {
    "en": "We didn't take many photos — it rained all week.",
    "ru": "Мы сделали не так много фото — всю неделю шёл дождь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "В утверждении — a lot of / lots of. В вопросе и отрицании — many (можно посчитать) или much (нельзя посчитать).",
   "items": [
    {
     "q": "We spent ___ money in the shops in Rome.",
     "opts": [
      {
       "t": "a lot of",
       "ok": true,
       "why": "Утверждение → *a lot of* money."
      },
      {
       "t": "much",
       "why": "much — в вопросе и в отрицании. В утверждении «много денег» — *a lot of* money."
      },
      {
       "t": "many",
       "why": "many — с тем, что можно посчитать. money — нельзя, а в утверждении — *a lot of*."
      }
     ],
     "retry": {
      "q": "There were ___ people on the beach this morning.",
      "opts": [
       {
        "t": "lots of",
        "ok": true,
        "why": "Утверждение → *lots of* people."
       },
       {
        "t": "much",
        "why": "much — с тем, что нельзя посчитать, и в утверждении так не говорят. Нужно *lots of* people."
       },
       {
        "t": "lots",
        "why": "Перед словом нужно of: *lots of* people."
       }
      ]
     }
    },
    {
     "q": "We didn't take ___ photos — it rained all week.",
     "opts": [
      {
       "t": "many",
       "ok": true,
       "why": "Отрицание + photos (можно посчитать) → *many*."
      },
      {
       "t": "much",
       "why": "much — с тем, что нельзя посчитать. photos можно → *many*."
      },
      {
       "t": "lots",
       "why": "lots без of перед словом не ставят. Отрицание + photos → *many*."
      }
     ],
     "retry": {
      "q": "Hurry up! We haven't got ___ time.",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "Отрицание + time (нельзя посчитать) → *much*."
       },
       {
        "t": "many",
        "why": "many — с тем, что можно посчитать. time — нельзя → *much*."
       },
       {
        "t": "a lot",
        "why": "a lot без of перед словом не ставят. Отрицание + time → *much*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "How many или How much?",
   "say": "Разложи слова: о чём спрашивают How many, а о чём How much?",
   "hint": "Можно посчитать — How many. Нельзя посчитать — How much.",
   "items": [
    {
     "cols": [
      "How many…?",
      "How much…?"
     ],
     "cards": [
      {
       "t": "suitcases",
       "c": 0,
       "why": "Чемоданы можно посчитать → *How many* suitcases?"
      },
      {
       "t": "days",
       "c": 0,
       "why": "Дни можно посчитать → *How many* days?"
      },
      {
       "t": "tourists",
       "c": 0,
       "why": "Туристов можно посчитать → *How many* tourists?"
      },
      {
       "t": "luggage",
       "c": 1,
       "why": "luggage («багаж») не посчитать → *How much* luggage?"
      },
      {
       "t": "money",
       "c": 1,
       "why": "money не посчитать → *How much* money?"
      },
      {
       "t": "sun cream",
       "c": 1,
       "why": "Крем не посчитать → *How much* sun cream?"
      }
     ],
     "why": "How many suitcases / days / tourists? How much luggage / money / sun cream?",
     "retry": {
      "cols": [
       "How many…?",
       "How much…?"
      ],
      "cards": [
       {
        "t": "tickets",
        "c": 0,
        "why": "Билеты можно посчитать → *How many* tickets?"
       },
       {
        "t": "hotels",
        "c": 0,
        "why": "Гостиницы можно посчитать → *How many* hotels?"
       },
       {
        "t": "postcards",
        "c": 0,
        "why": "Открытки можно посчитать → *How many* postcards?"
       },
       {
        "t": "water",
        "c": 1,
        "why": "Воду не посчитать → *How much* water?"
       },
       {
        "t": "information",
        "c": 1,
        "why": "information не считается → *How much* information?"
       },
       {
        "t": "food",
        "c": 1,
        "why": "food («еда») не посчитать → *How much* food?"
       }
      ],
      "why": "How many tickets / hotels / postcards? How much water / information / food?"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши much или many",
   "say": "Впиши одно слово: much или many.",
   "hint": "В утверждении — a lot of / lots of. В вопросе и отрицании — many (можно посчитать) или much (нельзя посчитать).",
   "items": [
    {
     "q": "How ___ days did you stay in Paris?",
     "answers": [
      "many"
     ],
     "why": "days можно посчитать → How *many*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "much — с тем, что нельзя посчитать. days можно → *many*."
      }
     ],
     "other": "Нужно: many.",
     "retry": {
      "q": "How ___ money did you spend on souvenirs?",
      "answers": [
       "much"
      ],
      "why": "money не посчитать → How *much*.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "many — с тем, что можно посчитать. money — нельзя → *much*."
       }
      ],
      "other": "Нужно: much."
     }
    },
    {
     "q": "There aren't ___ hotels in this small village.",
     "answers": [
      "many",
      "a lot of"
     ],
     "why": "Отрицание + hotels (можно посчитать) → *many*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "much — с тем, что нельзя посчитать. hotels можно → *many*."
      },
      {
       "a": [
        "a lot"
       ],
       "why": "Перед словом нужно of. Лучше всего здесь — *many*."
      }
     ],
     "other": "Нужно: many.",
     "retry": {
      "q": "I don't drink ___ coffee on holiday.",
      "answers": [
       "much",
       "a lot of"
      ],
      "why": "Отрицание + coffee (нельзя посчитать) → *much*.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "many — с тем, что можно посчитать. coffee — нельзя → *much*."
       },
       {
        "a": [
         "a lot"
        ],
        "why": "Перед словом нужно of. Лучше всего здесь — *much*."
       }
      ],
      "other": "Нужно: much."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собираемся в дорогу",
   "hint": "В утверждении — a lot of / lots of. В вопросе и отрицании — many (можно посчитать) или much (нельзя посчитать).",
   "items": [
    {
     "names": [
      "Sophie",
      "Dan"
     ],
     "scene": "Софи и Дэн собирают вещи перед поездкой на море.",
     "lines": [
      {
       "who": 0,
       "t": "How ___ bags are you taking?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Вопрос + bags (можно посчитать) → How *many*."
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать. bags можно → *many*."
        },
        {
         "t": "lots",
         "why": "lots of — для утверждений, и без of не бывает. Вопрос → How *many*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Just one. I don't need ___ clothes for a week at the beach.",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Отрицание + clothes (вещи можно посчитать) → *many*."
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать. clothes — это вещи, их считают → *many*."
        },
        {
         "t": "a lot",
         "why": "Перед словом нужно of. Отрицание + clothes → *many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I've packed ___ books and three swimsuits.",
       "opts": [
        {
         "t": "lots of",
         "ok": true,
         "why": "Утверждение → *lots of* books."
        },
        {
         "t": "much",
         "why": "much — в вопросе и отрицании и с тем, что нельзя посчитать. Утверждение → *lots of*."
        },
        {
         "t": "lots",
         "why": "Перед словом нужно of: *lots of* books."
        }
       ]
      },
      {
       "who": 1,
       "t": "Books on the beach? OK! And have you got ___ money for the trip?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Вопрос + money (нельзя посчитать) → *much*."
        },
        {
         "t": "many",
         "why": "many — с тем, что можно посчитать. money — нельзя → *much*."
        },
        {
         "t": "a lot",
         "why": "Перед словом нужно of. Вопрос + money → *much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, I've saved some. Let's go!"
      }
     ],
     "why": "How many bags, not many clothes, lots of books, much money?",
     "retry": {
      "names": [
       "Ollie",
       "Kate"
      ],
      "scene": "Олли вернулся из Италии, Кейт расспрашивает его.",
      "lines": [
       {
        "who": 1,
        "t": "Welcome back! How ___ photos did you take?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Вопрос + photos (можно посчитать) → How *many*."
         },
         {
          "t": "much",
          "why": "much — с тем, что нельзя посчитать. photos можно → *many*."
         },
         {
          "t": "lots",
          "why": "lots of — для утверждений. Вопрос → How *many*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I took ___ photos — over five hundred!",
        "opts": [
         {
          "t": "lots of",
          "ok": true,
          "why": "Утверждение → *lots of* photos."
         },
         {
          "t": "much",
          "why": "much — в вопросе и отрицании и с тем, что нельзя посчитать. Утверждение → *lots of*."
         },
         {
          "t": "lots",
          "why": "Перед словом нужно of: *lots of* photos."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! Did you spend ___ money?",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Вопрос + money (нельзя посчитать) → *much*."
         },
         {
          "t": "many",
          "why": "many — с тем, что можно посчитать. money — нельзя → *much*."
         },
         {
          "t": "a lot",
          "why": "Перед словом нужно of. Вопрос + money → *much*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, I didn't buy ___ souvenirs. Just this one for you!",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Отрицание + souvenirs (можно посчитать) → *many*."
         },
         {
          "t": "much",
          "why": "much — с тем, что нельзя посчитать. souvenirs можно → *many*."
         },
         {
          "t": "lots",
          "why": "lots без of перед словом не ставят. Отрицание + souvenirs → *many*."
         }
        ]
       }
      ],
      "why": "How many photos, lots of photos, much money?, not many souvenirs."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение, как сказано. Сокращения тоже засчитаем.",
   "hint": "В утверждении — a lot of / lots of. В вопросе и отрицании — many (можно посчитать) или much (нельзя посчитать).",
   "items": [
    {
     "src": "There is a lot of snow in the mountains.",
     "task": "Сделай отрицание: There isn't …",
     "answers": [
      "There isn't much snow in the mountains.",
      "There is not much snow in the mountains.",
      "There isn't a lot of snow in the mountains."
     ],
     "why": "Отрицание + snow (нельзя посчитать) → *There isn't much snow* in the mountains.",
     "wrong": [
      {
       "a": [
        "There isn't many snow in the mountains."
       ],
       "why": "many — с тем, что можно посчитать. snow — нельзя → *much*."
      },
      {
       "a": [
        "There aren't much snow in the mountains."
       ],
       "why": "snow — одно целое, с ним *isn't*: There isn't much snow."
      }
     ],
     "other": "Нужно: There isn't much snow in the mountains.",
     "retry": {
      "src": "There are a lot of tourists in the old town.",
      "task": "Сделай отрицание: There aren't …",
      "answers": [
       "There aren't many tourists in the old town.",
       "There are not many tourists in the old town.",
       "There aren't a lot of tourists in the old town."
      ],
      "why": "Отрицание + tourists (можно посчитать) → *There aren't many tourists* in the old town.",
      "wrong": [
       {
        "a": [
         "There aren't much tourists in the old town."
        ],
        "why": "much — с тем, что нельзя посчитать. tourists можно → *many*."
       },
       {
        "a": [
         "There isn't many tourists in the old town."
        ],
        "why": "tourists — много, с ними *aren't*: There aren't many tourists."
       }
      ],
      "other": "Нужно: There aren't many tourists in the old town."
     }
    },
    {
     "src": "You took a lot of photos.",
     "task": "Спроси, сколько: How … photos …?",
     "answers": [
      "How many photos did you take?"
     ],
     "why": "photos можно посчитать → *How many photos did you take*?",
     "wrong": [
      {
       "a": [
        "How much photos did you take?"
       ],
       "why": "much — с тем, что нельзя посчитать. photos можно → *How many*."
      },
      {
       "a": [
        "How many photos you took?"
       ],
       "why": "В вопросе нужен did: How many photos *did you take*?"
      },
      {
       "a": [
        "How many photos did you took?"
       ],
       "why": "После did — начальная форма: did you *take*."
      }
     ],
     "other": "Нужно: How many photos did you take?",
     "retry": {
      "src": "She spent a lot of money.",
      "task": "Спроси, сколько: How … money …?",
      "answers": [
       "How much money did she spend?"
      ],
      "why": "money не посчитать → *How much money did she spend*?",
      "wrong": [
       {
        "a": [
         "How many money did she spend?"
        ],
        "why": "many — с тем, что можно посчитать. money — нельзя → *How much*."
       },
       {
        "a": [
         "How much money she spent?"
        ],
        "why": "В вопросе нужен did: How much money *did she spend*?"
       },
       {
        "a": [
         "How much money did she spent?"
        ],
        "why": "После did — начальная форма: did she *spend*."
       }
      ],
      "other": "Нужно: How much money did she spend?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что нельзя посчитать?",
   "hint": "Нельзя посчитать — much. Можно посчитать — many.",
   "items": [
    {
     "task": "Нажми на все слова, которые нельзя посчитать (с ними much).",
     "text": "In London we didn't have much time, but we saw lots of places. We didn't spend much money on food. How many museums did we visit? Five!",
     "ok": [
      6,
      17,
      19
     ],
     "notes": {
      "12": "places можно посчитать: one place, two places.",
      "22": "museums можно посчитать: How many museums?"
     },
     "why": "time, money, food — нельзя посчитать (much). places, museums — можно (many).",
     "retry": {
      "task": "Нажми на все слова, которые нельзя посчитать (с ними much).",
      "text": "On the island there wasn't much water, but there were lots of palm trees. We didn't take much luggage. How many days did we stay? Ten!",
      "ok": [
       6,
       18
      ],
      "notes": {
       "13": "palm trees можно посчитать: one tree, two trees.",
       "21": "days можно посчитать: How many days?"
      },
      "why": "water, luggage — нельзя посчитать (much). trees, days — можно (many)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "В утверждении — a lot of / lots of. В вопросе и отрицании — many (можно посчитать) или much (нельзя посчитать).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We took a lot of photos in Venice.",
       "ok": true,
       "why": "Утверждение → *a lot of*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "How much days are you staying?",
       "ok": false,
       "why": "days можно посчитать → *How many* days.",
       "brief": "Нужно many."
      },
      {
       "s": "I haven't got many money.",
       "ok": false,
       "why": "money не посчитать → *much* money.",
       "brief": "Нужно much."
      },
      {
       "s": "Did you buy many souvenirs?",
       "ok": true,
       "why": "Вопрос + souvenirs (можно посчитать) → *many*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "We had a lot fun at the water park.",
       "ok": false,
       "why": "Перед словом нужно of: *a lot of* fun.",
       "brief": "Нужно a lot of."
      }
     ],
     "why": "+ a lot of / lots of; − и ? — much / many.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "There were lots of people at the airport.",
        "ok": true,
        "why": "Утверждение → *lots of*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "How many luggage have you got?",
        "ok": false,
        "why": "luggage не посчитать → *How much* luggage.",
        "brief": "Нужно much."
       },
       {
        "s": "We didn't see much tourists.",
        "ok": false,
        "why": "tourists можно посчитать → *many* tourists.",
        "brief": "Нужно many."
       },
       {
        "s": "How much money did you spend?",
        "ok": true,
        "why": "money не посчитать → *How much*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "She bought lots souvenirs in Spain.",
        "ok": false,
        "why": "Перед словом нужно of: *lots of* souvenirs.",
        "brief": "Нужно lots of."
       }
      ],
      "why": "+ a lot of / lots of; − и ? — much / many."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Отрицание и вопрос — much / many. Нельзя посчитать — much, можно — many.",
   "items": [
    {
     "ru": "Мы взяли с собой не так много багажа.",
     "words": [
      "We",
      "didn't",
      "take",
      "much",
      "luggage."
     ],
     "extra": [
      "many"
     ],
     "answer": "We didn't take much luggage.",
     "why": "Отрицание + luggage (нельзя посчитать) → *much* luggage.",
     "extraWhy": {
      "many": "many — с тем, что можно посчитать. luggage — нельзя → *much*."
     },
     "other": "Начни с We didn't take …",
     "retry": {
      "ru": "Сколько открыток ты отправил?",
      "words": [
       "How",
       "many",
       "postcards",
       "did",
       "you",
       "send?"
      ],
      "extra": [
       "much"
      ],
      "answer": "How many postcards did you send?",
      "why": "postcards можно посчитать → *How many* postcards did you send?",
      "extraWhy": {
       "much": "much — с тем, что нельзя посчитать. postcards можно → *many*."
      },
      "other": "Начни с How many …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "many — с тем, что можно посчитать. much — с тем, что нельзя.",
   "items": [
    {
     "s": "How much souvenirs did you buy in Spain?",
     "bad": 1,
     "fix": [
      "many"
     ],
     "why": "souvenirs можно посчитать → How *many*.",
     "pick": {
      "2": "*souvenirs* — верно. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "There isn't many water in my bottle.",
      "bad": 2,
      "fix": [
       "much"
      ],
      "why": "water не посчитать → *much* water.",
      "wrong": [
       {
        "a": [
         "lots"
        ],
        "why": "lots без of не бывает, и в отрицании лучше *much*."
       }
      ],
      "pick": {
       "1": "*isn't* — верно: water — одно целое. Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "many — с тем, что можно посчитать. much — с тем, что нельзя.",
   "items": [
    {
     "q": "О трёх словах спрашивают *How many…?* О каком — нет?",
     "cards": [
      {
       "t": "money",
       "ok": true,
       "why": "Лишнее: money не посчитать → *How much* money?"
      },
      {
       "t": "hours",
       "why": "Подходит: How many hours?"
      },
      {
       "t": "suitcases",
       "why": "Подходит: How many suitcases?"
      },
      {
       "t": "beaches",
       "why": "Подходит: How many beaches?"
      }
     ],
     "why": "How many hours / suitcases / beaches? How much money?",
     "retry": {
      "q": "О трёх словах спрашивают *How much…?* О каком — нет?",
      "cards": [
       {
        "t": "souvenirs",
        "ok": true,
        "why": "Лишнее: souvenirs можно посчитать → *How many* souvenirs?"
       },
       {
        "t": "time",
        "why": "Подходит: How much time?"
       },
       {
        "t": "water",
        "why": "Подходит: How much water?"
       },
       {
        "t": "information",
        "why": "Подходит: How much information?"
       }
      ],
      "why": "How much time / water / information? How many souvenirs?"
     }
    }
   ]
  }
 ]
};
