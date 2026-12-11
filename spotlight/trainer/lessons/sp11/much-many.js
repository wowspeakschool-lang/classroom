/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-much-many",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "much/many/a lot of",
 "title": "much, many, a lot of: сколько и как много?",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "«Много» в *утверждении* — {g:a lot of} / {g:lots of} (с любыми словами). В *вопросе* и *отрицании* — {b:many} (то, что можно посчитать) или {o:much} (то, что нельзя).",
  "table": {
   "head": [
    "",
    "Можно посчитать",
    "Нельзя посчитать"
   ],
   "rows": [
    [
     "{g:+}\nутверждение",
     "We saw {g:a lot of} castles.\nМы видели много замков.",
     "She's got {g:lots of} luggage.\nУ неё много багажа."
    ],
    [
     "{r:−}\nотрицание",
     "There aren't {b:many} flights.\nРейсов немного.",
     "I haven't got {o:much} money.\nУ меня мало денег."
    ],
    [
     "{p:?}\nвопрос",
     "How {b:many} bags have you got?\nСколько у тебя сумок?",
     "How {o:much} time do we have?\nСколько у нас времени?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "How many money do you need?",
    "good": "How much money do you need?",
    "why": "money не посчитать → *much*."
   },
   {
    "bad": "There aren't much hotels here.",
    "good": "There aren't many hotels here.",
    "why": "hotels можно посчитать → *many*."
   },
   {
    "bad": "I've got much luggage.",
    "good": "I've got a lot of luggage.",
    "why": "В утверждении «много» — *a lot of / lots of*."
   }
  ],
  "remember": "{b:many} — *можно посчитать*, {o:much} — *нельзя*. В утверждении — {g:a lot of}. И не теряй *of*: a lot *of* time.",
  "note": "a lot of = lots of (lots of — разговорнее). В вопросах и отрицаниях a lot of тоже можно: Did you take a lot of photos?",
  "examples": [
   {
    "en": "There aren't many books on the shelf.",
    "ru": "На полке немного книг."
   },
   {
    "en": "How much luggage can I take on the plane?",
    "ru": "Сколько багажа можно взять в самолёт?"
   },
   {
    "en": "We met lots of interesting people on our trip.",
    "ru": "В поездке мы встретили много интересных людей."
   },
   {
    "en": "We didn't have much time in Edinburgh.",
    "ru": "У нас было мало времени в Эдинбурге."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "How much или How many?",
   "hint": "How many — то, что можно посчитать (suitcases). How much — то, что нельзя (money, luggage).",
   "items": [
    {
     "cols": [
      "How much …?",
      "How many …?"
     ],
     "why": "How much luggage / money / time? How many suitcases / nights / tickets?",
     "cards": [
      {
       "t": "luggage",
       "c": 0,
       "why": "luggage по-английски не считается → *How much* luggage?"
      },
      {
       "t": "money",
       "c": 0,
       "why": "money не посчитать → *How much* money?"
      },
      {
       "t": "time",
       "c": 0,
       "why": "time не посчитать → *How much* time?"
      },
      {
       "t": "suitcases",
       "c": 1,
       "why": "Чемоданы можно посчитать → *How many* suitcases?"
      },
      {
       "t": "nights",
       "c": 1,
       "why": "Ночи можно посчитать → *How many* nights?"
      },
      {
       "t": "tickets",
       "c": 1,
       "why": "Билеты можно посчитать → *How many* tickets?"
      }
     ],
     "retry": {
      "cols": [
       "How much …?",
       "How many …?"
      ],
      "why": "How much information / sun cream / traffic? How many passengers / countries / photos?",
      "cards": [
       {
        "t": "information",
        "c": 0,
        "why": "information по-английски не считается → *How much* information?"
       },
       {
        "t": "sun cream",
        "c": 0,
        "why": "Крем не посчитать → *How much* sun cream?"
       },
       {
        "t": "traffic",
        "c": 0,
        "why": "traffic по-английски не считается → *How much* traffic?"
       },
       {
        "t": "passengers",
        "c": 1,
        "why": "Пассажиров можно посчитать → *How many* passengers?"
       },
       {
        "t": "countries",
        "c": 1,
        "why": "Страны можно посчитать → *How many* countries?"
       },
       {
        "t": "photos",
        "c": 1,
        "why": "Фото можно посчитать → *How many* photos?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "many — с тем, что можно посчитать (bags, days), much — с тем, что нельзя (money, time). В вопросах и отрицаниях — much / many, в утверждениях — a lot of / lots of.",
   "items": [
    {
     "q": "There aren't ___ hotels in this village, so book early.",
     "opts": [
      {
       "t": "many",
       "ok": true,
       "why": "Отрицание, hotels можно посчитать → *many*."
      },
      {
       "t": "much",
       "why": "much — с тем, что не посчитать. hotels можно посчитать → *many*."
      },
      {
       "t": "a lot",
       "why": "Перед существительным нужно *of*: a lot of. Но короче всего — *many*."
      }
     ],
     "retry": {
      "q": "We don't have ___ time before our train.",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "Отрицание, time не посчитать → *much*."
       },
       {
        "t": "many",
        "why": "many — с тем, что можно посчитать. time — нельзя → *much*."
       },
       {
        "t": "a lot",
        "why": "Перед существительным нужно *of*: a lot of. Но короче всего — *much*."
       }
      ]
     }
    },
    {
     "q": "We saw ___ beautiful castles in Scotland.",
     "opts": [
      {
       "t": "a lot of",
       "ok": true,
       "why": "Утверждение → *a lot of* castles."
      },
      {
       "t": "much",
       "why": "much — с тем, что не посчитать, и в утверждениях его почти не говорят. Нужно *a lot of*."
      },
      {
       "t": "a lot",
       "why": "Перед существительным нужно *of*: *a lot of* castles."
      }
     ],
     "retry": {
      "q": "My mum always takes ___ luggage on holiday.",
      "opts": [
       {
        "t": "lots of",
        "ok": true,
        "why": "Утверждение → *lots of* luggage."
       },
       {
        "t": "much",
        "why": "В утверждениях much почти не говорят — звучит неестественно. Нужно *lots of*."
       },
       {
        "t": "many",
        "why": "many — с тем, что можно посчитать. luggage по-английски не считается → *lots of*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши much или many",
   "hint": "many — с тем, что можно посчитать (bags, days), much — с тем, что нельзя (money, time). В вопросах и отрицаниях — much / many, в утверждениях — a lot of / lots of.",
   "items": [
    {
     "q": "How ___ money did you spend in Paris?",
     "answers": [
      "much"
     ],
     "why": "money не посчитать → How *much*?",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "many — с тем, что можно посчитать. money — нельзя → *much*."
      }
     ],
     "other": "Нужно: much.",
     "retry": {
      "q": "How ___ countries have you visited?",
      "answers": [
       "many"
      ],
      "why": "Страны можно посчитать → How *many*?",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "much — с тем, что нельзя посчитать. countries можно → *many*."
       }
      ],
      "other": "Нужно: many."
     }
    },
    {
     "q": "I didn't take ___ photos — my phone battery was dead.",
     "answers": [
      "many"
     ],
     "why": "Отрицание, photos можно посчитать → *many*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "much — с тем, что нельзя посчитать. photos можно → *many*."
      }
     ],
     "other": "Нужно: many.",
     "retry": {
      "q": "There isn't ___ space in my suitcase.",
      "answers": [
       "much"
      ],
      "why": "Отрицание, space («место») не посчитать → *much*.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "many — с тем, что можно посчитать. space — нельзя → *much*."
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
   "hint": "many — с тем, что можно посчитать (bags, days), much — с тем, что нельзя (money, time). В вопросах и отрицаниях — much / many, в утверждениях — a lot of / lots of.",
   "items": [
    {
     "names": [
      "Tom",
      "Anna"
     ],
     "scene": "Том и Анна собираются в аэропорт.",
     "lines": [
      {
       "who": 0,
       "t": "How ___ bags are you taking?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Вопрос, bags можно посчитать → How *many*?"
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать. bags можно → *many*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Just one, but I've got ___ clothes in it!",
       "opts": [
        {
         "t": "a lot of",
         "ok": true,
         "why": "Утверждение → *a lot of* clothes."
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать, и в утверждениях его почти не говорят → *a lot of*."
        },
        {
         "t": "a lot",
         "why": "Перед существительным нужно *of*: *a lot of* clothes."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hurry up! We don't have ___ time. The taxi is here!",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Отрицание, time не посчитать → *much*."
        },
        {
         "t": "many",
         "why": "many — с тем, что можно посчитать. time — нельзя → *much*."
        },
        {
         "t": "a lot",
         "why": "Перед существительным нужно *of*: a lot of. Короче всего — *much*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wait! I haven't packed ___ things for the beach yet!",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Отрицание, things можно посчитать → *many*."
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать. things можно → *many*."
        }
       ]
      }
     ],
     "why": "How many bags? a lot of clothes (утверждение), not much time, not many things.",
     "retry": {
      "names": [
       "Tom",
       "Anna"
      ],
      "scene": "Том и Анна в сувенирном магазине в аэропорту.",
      "lines": [
       {
        "who": 0,
        "t": "How ___ money have you got left?",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Вопрос, money не посчитать → How *much*?"
         },
         {
          "t": "many",
          "why": "many — с тем, что можно посчитать. money — нельзя → *much*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I haven't got ___ money — about ten euros.",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Отрицание, money не посчитать → *much*."
         },
         {
          "t": "many",
          "why": "many — с тем, что можно посчитать. money — нельзя → *much*."
         },
         {
          "t": "a lot",
          "why": "Перед существительным нужно *of*: a lot of. Короче всего — *much*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look! There are ___ nice souvenirs here!",
        "opts": [
         {
          "t": "lots of",
          "ok": true,
          "why": "Утверждение → *lots of* souvenirs."
         },
         {
          "t": "much",
          "why": "much — с тем, что нельзя посчитать, и в утверждениях его почти не говорят → *lots of*."
         },
         {
          "t": "lots",
          "why": "Перед существительным нужно *of*: *lots of* souvenirs."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but there aren't ___ cheap ones.",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Отрицание, souvenirs можно посчитать → *many*."
         },
         {
          "t": "much",
          "why": "much — с тем, что нельзя посчитать. souvenirs можно → *many*."
         }
        ]
       }
      ],
      "why": "How much money? not much money, lots of souvenirs (утверждение), not many cheap ones."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец.",
   "hint": "many — перед тем, что можно посчитать, much — перед тем, что нельзя.",
   "items": [
    {
     "pairs": [
      {
       "l": "There aren't many",
       "r": "seats left on the bus.",
       "why": "seats можно посчитать → not *many* seats."
      },
      {
       "l": "There isn't much",
       "r": "room in the car.",
       "why": "room («место») не посчитать → not *much* room."
      },
      {
       "l": "How many",
       "r": "cities did you visit?",
       "why": "cities можно посчитать → How *many* cities?"
      },
      {
       "l": "How much",
       "r": "luggage can I take?",
       "why": "luggage не посчитать → How *much* luggage?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There weren't many",
        "r": "people on the beach.",
        "why": "people можно посчитать → not *many* people."
       },
       {
        "l": "There wasn't much",
        "r": "snow in the mountains.",
        "why": "snow не посчитать → not *much* snow."
       },
       {
        "l": "How many",
        "r": "photos did you take?",
        "why": "photos можно посчитать → How *many* photos?"
       },
       {
        "l": "How much",
        "r": "money did you spend?",
        "why": "money не посчитать → How *much* money?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай отрицание или вопрос",
   "say": "Перепиши предложение, как сказано.",
   "hint": "В отрицаниях и вопросах вместо a lot of — much (нельзя посчитать) или many (можно посчитать).",
   "items": [
    {
     "src": "We had a lot of free time in London.",
     "task": "Сделай отрицание с much или many: We didn't have …",
     "answers": [
      "We didn't have much free time in London.",
      "We did not have much free time in London."
     ],
     "why": "time не посчитать → We didn't have *much* free time in London.",
     "wrong": [
      {
       "a": [
        "We didn't have many free time in London.",
        "We did not have many free time in London."
       ],
       "why": "time не посчитать → *much*, не many."
      },
      {
       "a": [
        "We didn't have a lot of free time in London.",
        "We did not have a lot of free time in London."
       ],
       "why": "Так тоже можно сказать, но в задании нужно с much или many: *much* free time."
      }
     ],
     "other": "Нужно: We didn't have much free time in London.",
     "retry": {
      "src": "There are a lot of tourists in the old town.",
      "task": "Сделай вопрос с much или many: Are there …?",
      "answers": [
       "Are there many tourists in the old town?"
      ],
      "why": "tourists можно посчитать → Are there *many* tourists in the old town?",
      "wrong": [
       {
        "a": [
         "Are there much tourists in the old town?"
        ],
        "why": "tourists можно посчитать → *many*, не much."
       },
       {
        "a": [
         "Are there a lot of tourists in the old town?"
        ],
        "why": "Так тоже можно сказать, но в задании нужно с much или many: *many* tourists."
       }
      ],
      "other": "Нужно: Are there many tourists in the old town?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "many — с тем, что можно посчитать (bags, days), much — с тем, что нельзя (money, time). В вопросах и отрицаниях — much / many, в утверждениях — a lot of / lots of.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "There aren't many cafés near the station.",
       "ok": true,
       "why": "Отрицание, cafés можно посчитать → *many*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "How much suitcases have you got?",
       "ok": false,
       "why": "suitcases можно посчитать → How *many*?",
       "brief": "Нужно many."
      },
      {
       "s": "We bought lots of souvenirs.",
       "ok": true,
       "why": "Утверждение → *lots of*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "I don't have many money with me.",
       "ok": false,
       "why": "money не посчитать → *much* money.",
       "brief": "Нужно much."
      },
      {
       "s": "Have you got much luggage?",
       "ok": true,
       "why": "Вопрос, luggage не посчитать → *much*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "many — можно посчитать, much — нельзя. В утверждениях — a lot of / lots of.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "How many days did you spend in Rome?",
        "ok": true,
        "why": "days можно посчитать → How *many*? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "There isn't much traffic on Sundays.",
        "ok": true,
        "why": "Отрицание, traffic не посчитать → *much*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We didn't visit much museums.",
        "ok": false,
        "why": "museums можно посчитать → *many* museums.",
        "brief": "Нужно many."
       },
       {
        "s": "How many information do you need?",
        "ok": false,
        "why": "information не посчитать → How *much*?",
        "brief": "Нужно much."
       },
       {
        "s": "I've got lots of photos from the trip.",
        "ok": true,
        "why": "Утверждение → *lots of*. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "many — можно посчитать, much — нельзя. В утверждениях — a lot of / lots of."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "How many — то, что можно посчитать. How much — то, что нельзя.",
   "items": [
    {
     "q": "С тремя словами спрашивают *How many …?* С каким — нет?",
     "cards": [
      {
       "t": "traffic",
       "ok": true,
       "why": "Лишнее: traffic по-английски не считается → *How much* traffic?"
      },
      {
       "t": "seats",
       "why": "Подходит: How many seats? — Сколько мест?"
      },
      {
       "t": "nights",
       "why": "Подходит: How many nights? — Сколько ночей?"
      },
      {
       "t": "countries",
       "why": "Подходит: How many countries? — Сколько стран?"
      }
     ],
     "why": "How many seats / nights / countries? traffic не посчитать — How much.",
     "retry": {
      "q": "С тремя словами спрашивают *How much …?* С каким — нет?",
      "cards": [
       {
        "t": "suitcases",
        "ok": true,
        "why": "Лишнее: suitcases можно посчитать → *How many* suitcases?"
       },
       {
        "t": "luggage",
        "why": "Подходит: How much luggage? — Сколько багажа?"
       },
       {
        "t": "money",
        "why": "Подходит: How much money? — Сколько денег?"
       },
       {
        "t": "time",
        "why": "Подходит: How much time? — Сколько времени?"
       }
      ],
      "why": "How much luggage / money / time? suitcases можно посчитать — How many."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "many — с тем, что можно посчитать (bags, days), much — с тем, что нельзя (money, time). В вопросах и отрицаниях — much / many, в утверждениях — a lot of / lots of.",
   "items": [
    {
     "s": "There aren't much buses to the airport at night.",
     "bad": 2,
     "fix": [
      "many"
     ],
     "why": "buses можно посчитать → *many* buses.",
     "wrong": [
      {
       "a": [
        "a lot"
       ],
       "why": "Перед существительным нужно a lot *of*. Короче всего — *many*."
      }
     ],
     "pick": {
      "1": "*aren't* — верно: это отрицание. Ошибка в другом слове."
     },
     "retry": {
      "s": "I haven't got many time to see the museum.",
      "bad": 3,
      "fix": [
       "much"
      ],
      "why": "time не посчитать → *much* time.",
      "wrong": [
       {
        "a": [
         "a lot"
        ],
        "why": "Перед существительным нужно a lot *of*. Короче всего — *much*."
       }
      ],
      "pick": {
       "1": "*haven't* — верно: это отрицание. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "many — с тем, что можно посчитать (bags, days), much — с тем, что нельзя (money, time). В вопросах и отрицаниях — much / many, в утверждениях — a lot of / lots of.",
   "items": [
    {
     "task": "Нажми на все much и many, которые стоят неправильно.",
     "text": "We didn't have much days in Rome, but we visited a lot of museums. How many photos did I take? Hundreds! I didn't spend many money, because there wasn't much time for shopping.",
     "ok": [
      3,
      24
     ],
     "notes": {
      "15": "How many photos — верно: фото можно посчитать.",
      "29": "wasn't much time — верно: время не посчитать."
     },
     "why": "Ошибки: much days → *many* days (дни можно посчитать); many money → *much* money (деньги не посчитать).",
     "retry": {
      "task": "Нажми на все much и many, которые стоят неправильно.",
      "text": "Our trip to the mountains was quiet. There weren't many people on the trains, and there wasn't many snow. How much nights did we stay? Five. We didn't need much money.",
      "ok": [
       17,
       20
      ],
      "notes": {
       "9": "weren't many people — верно: людей можно посчитать.",
       "29": "didn't need much money — верно: деньги не посчитать."
      },
      "why": "Ошибки: many snow → *much* snow (снег не посчитать); much nights → *many* nights (ночи можно посчитать)."
     }
    }
   ]
  }
 ]
};
