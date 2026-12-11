/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-quantifiers",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Quantifiers",
 "title": "a couple of, several, plenty of, a great deal of и просто a lot",
 "memo": {
  "rule": "Ещё несколько слов «сколько»: {b:a couple of} и {b:several} — с тем, что можно *посчитать*, {o:a great deal of} — с тем, что *нельзя*, {g:plenty of} — с любыми. Если существительного после нет — {p:a lot} / {p:lots} *без of*.",
  "table": {
   "head": [
    "Слово",
    "С чем",
    "Пример"
   ],
   "rows": [
    [
     "{b:a couple of}\nпара, два",
     "можно посчитать:\ndays",
     "We stayed for {b:a couple of} days.\nМы пробыли там пару дней."
    ],
    [
     "{b:several}\nнесколько",
     "можно посчитать:\ntimes",
     "I've been to Spain {b:several} times.\nЯ был в Испании несколько раз."
    ],
    [
     "{o:a great deal of}\nочень много",
     "нельзя посчитать:\nmoney",
     "The trip cost {o:a great deal of} money.\nПоездка стоила очень много денег."
    ],
    [
     "{g:plenty of}\nполно, с запасом",
     "любые:\ntime, seats",
     "Relax, we've got {g:plenty of} time.\nНе спеши, у нас полно времени."
    ]
   ]
  },
  "tables": [
   {
    "title": "Без существительного — без of",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "есть\nсуществительное",
      "There's {p:a lot of} *traffic* today.\nСегодня много машин."
     ],
     [
      "нет\nсуществительного",
      "There's {p:lots} to see in York.\nВ Йорке много чего посмотреть.\nWe walked {p:a lot}.\nМы много гуляли."
     ],
     [
      "короткий\nответ",
      "— Did you take many photos? — Yes, {p:a lot}! / {p:Lots}!\n— Много фотографировал? — Да, много!\n— Have you got much luggage? — Not {o:much}.\n— У тебя много багажа? — Нет, немного."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "a great deal of tourists",
    "good": "a lot of tourists",
    "why": "a great deal of — только с тем, что *нельзя* посчитать."
   },
   {
    "bad": "We've got plenty time.",
    "good": "We've got plenty of time.",
    "why": "Перед существительным нужен *of*."
   },
   {
    "bad": "There's a lot of to do here.",
    "good": "There's a lot to do here.",
    "why": "После a lot нет существительного → *без of*."
   }
  ],
  "remember": "*of* нужен, только если дальше существительное: a lot {g:of} people, но We walked {p:a lot}.",
  "note": "several — больше, чем a couple (пара), но не очень много. В коротком ответе: Not {b:many} — о том, что можно посчитать, Not {o:much} — о том, что нельзя.",
  "examples": [
   {
    "en": "We stopped in a small village for a couple of hours.",
    "ru": "Мы остановились в маленькой деревне на пару часов."
   },
   {
    "en": "There's plenty of room in the car for your bags.",
    "ru": "В машине полно места для твоих сумок."
   },
   {
    "en": "Planning a long trip takes a great deal of time.",
    "ru": "Планирование долгой поездки отнимает очень много времени."
   },
   {
    "en": "— Did you take many photos? — Yes, lots!",
    "ru": "— Ты много фотографировал? — Да, очень много!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "a couple of, several — с тем, что можно посчитать (days). a great deal of — с тем, что нельзя (money). plenty of — с любыми. Нет существительного — a lot / lots без of.",
   "items": [
    {
     "q": "The museum is huge. We spent ___ time there.",
     "opts": [
      {
       "t": "a great deal of",
       "ok": true,
       "why": "time не посчитать → *a great deal of* time."
      },
      {
       "t": "several",
       "why": "several — только с тем, что можно посчитать (several days). time — нельзя → *a great deal of*."
      },
      {
       "t": "a couple of",
       "why": "a couple of — только с тем, что можно посчитать (a couple of hours). time — нельзя → *a great deal of*."
      }
     ],
     "retry": {
      "q": "I've visited Paris ___ times.",
      "opts": [
       {
        "t": "several",
        "ok": true,
        "why": "times («раз») можно посчитать → *several* times."
       },
       {
        "t": "a great deal of",
        "why": "a great deal of — только с тем, что нельзя посчитать. times можно → *several*."
       },
       {
        "t": "much",
        "why": "much — с тем, что нельзя посчитать, и в утверждениях его почти не говорят. Нужно *several*."
       }
      ]
     }
    },
    {
     "q": "— Did you take many photos in Rome? — Yes, ___!",
     "opts": [
      {
       "t": "a lot",
       "ok": true,
       "why": "После a lot нет существительного → *a lot* без of."
      },
      {
       "t": "a lot of",
       "why": "of нужен, только если дальше существительное. Тут его нет → *a lot*."
      },
      {
       "t": "much",
       "why": "much — с тем, что нельзя посчитать, и в утвердительном ответе его не говорят. Нужно *a lot*."
      }
     ],
     "retry": {
      "q": "— Did you have much free time on the trip? — Not ___.",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "time не посчитать → Not *much*."
       },
       {
        "t": "many",
        "why": "many — с тем, что можно посчитать. time — нельзя → Not *much*."
       },
       {
        "t": "a lot of",
        "why": "of нужен, только если дальше существительное. Тут его нет. Короткий ответ — Not *much*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что с чем?",
   "hint": "a couple of / several — с тем, что можно посчитать. a great deal of — с тем, что нельзя.",
   "items": [
    {
     "cols": [
      "a couple of / several",
      "a great deal of"
     ],
     "why": "a couple of / several days, suitcases, nights; a great deal of money, time, information.",
     "cards": [
      {
       "t": "days",
       "c": 0,
       "why": "Дни можно посчитать → *a couple of / several* days."
      },
      {
       "t": "suitcases",
       "c": 0,
       "why": "Чемоданы можно посчитать → *a couple of / several* suitcases."
      },
      {
       "t": "nights",
       "c": 0,
       "why": "Ночи можно посчитать → *a couple of / several* nights."
      },
      {
       "t": "money",
       "c": 1,
       "why": "money не посчитать → *a great deal of* money."
      },
      {
       "t": "time",
       "c": 1,
       "why": "time не посчитать → *a great deal of* time."
      },
      {
       "t": "information",
       "c": 1,
       "why": "information по-английски не считается → *a great deal of* information."
      }
     ],
     "retry": {
      "cols": [
       "a couple of / several",
       "a great deal of"
      ],
      "why": "a couple of / several hours, museums, photos; a great deal of luggage, traffic, snow.",
      "cards": [
       {
        "t": "hours",
        "c": 0,
        "why": "Часы можно посчитать → *a couple of / several* hours."
       },
       {
        "t": "museums",
        "c": 0,
        "why": "Музеи можно посчитать → *a couple of / several* museums."
       },
       {
        "t": "photos",
        "c": 0,
        "why": "Фото можно посчитать → *a couple of / several* photos."
       },
       {
        "t": "luggage",
        "c": 1,
        "why": "luggage по-английски не считается → *a great deal of* luggage."
       },
       {
        "t": "traffic",
        "c": 1,
        "why": "traffic по-английски не считается → *a great deal of* traffic."
       },
       {
        "t": "snow",
        "c": 1,
        "why": "snow не посчитать → *a great deal of* snow."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши по подсказке",
   "say": "Впиши a couple of, several, plenty of или a great deal of — по подсказке в скобках.",
   "hint": "a couple of, several — с тем, что можно посчитать (days). a great deal of — с тем, что нельзя (money). plenty of — с любыми. Нет существительного — a lot / lots без of.",
   "items": [
    {
     "q": "We stayed in a hostel for ___ nights. (пару)",
     "answers": [
      "a couple of"
     ],
     "why": "«Пару» — *a couple of* nights.",
     "wrong": [
      {
       "a": [
        "a couple"
       ],
       "why": "Перед существительным нужен of: *a couple of* nights."
      },
      {
       "a": [
        "several",
        "a few"
       ],
       "why": "Это «несколько». «Пару» — *a couple of*."
      }
     ],
     "other": "Нужно: a couple of.",
     "retry": {
      "q": "Don't hurry — we've got ___ time before the flight. (полно)",
      "answers": [
       "plenty of"
      ],
      "why": "«Полно, с запасом» — *plenty of* time.",
      "wrong": [
       {
        "a": [
         "plenty"
        ],
        "why": "Перед существительным нужен of: *plenty of* time."
       },
       {
        "a": [
         "several",
         "a couple of"
        ],
        "why": "several и a couple of — только с тем, что можно посчитать. «Полно времени» — *plenty of*."
       }
      ],
      "other": "Нужно: plenty of."
     }
    },
    {
     "q": "Building the new airport cost ___ money. (очень много)",
     "answers": [
      "a great deal of"
     ],
     "why": "money не посчитать, «очень много» → *a great deal of* money.",
     "wrong": [
      {
       "a": [
        "a great deal"
       ],
       "why": "Перед существительным нужен of: *a great deal of* money."
      },
      {
       "a": [
        "several",
        "a couple of"
       ],
       "why": "several и a couple of — только с тем, что можно посчитать. money — нельзя → *a great deal of*."
      }
     ],
     "other": "Нужно: a great deal of.",
     "retry": {
      "q": "I've flown with this airline ___ times. (несколько)",
      "answers": [
       "several"
      ],
      "why": "times можно посчитать, «несколько» → *several* times.",
      "wrong": [
       {
        "a": [
         "several of"
        ],
        "why": "После several of не нужен: *several* times."
       },
       {
        "a": [
         "a great deal of"
        ],
        "why": "a great deal of — только с тем, что нельзя посчитать. times можно → *several*."
       },
       {
        "a": [
         "a couple of"
        ],
        "why": "Это «пару». «Несколько» — *several*."
       }
      ],
      "other": "Нужно: several."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как съездил?",
   "hint": "Если после a lot / lots нет существительного — of не нужен. Короткий ответ: Not many (можно посчитать), Not much (нельзя), A lot / Lots.",
   "items": [
    {
     "names": [
      "Jack",
      "Mia"
     ],
     "scene": "Миа вернулась из Эдинбурга. Джек расспрашивает её.",
     "lines": [
      {
       "who": 0,
       "t": "Did you take many photos in Edinburgh?"
      },
      {
       "who": 1,
       "t": "Yes, ___! Over three hundred.",
       "opts": [
        {
         "t": "lots",
         "ok": true,
         "why": "Существительного дальше нет → *lots* без of."
        },
        {
         "t": "lots of",
         "why": "of нужен, только если дальше существительное. Тут его нет → *lots*."
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать, и в утвердительном ответе его не говорят → *lots*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Were there many tourists?"
      },
      {
       "who": 1,
       "t": "Not ___ — it was October.",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "tourists можно посчитать → Not *many*."
        },
        {
         "t": "much",
         "why": "much — с тем, что нельзя посчитать. tourists можно → Not *many*."
        },
        {
         "t": "a lot of",
         "why": "of нужен, только если дальше существительное. Короткий ответ — Not *many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it a nice city?"
      },
      {
       "who": 1,
       "t": "It's great! There's ___ to see there.",
       "opts": [
        {
         "t": "lots",
         "ok": true,
         "why": "После lots нет существительного (дальше to see) → *lots* без of."
        },
        {
         "t": "lots of",
         "why": "of нужен, только если дальше существительное. Дальше to see → *lots*."
        },
        {
         "t": "many",
         "why": "many — только перед тем, что можно посчитать. «Много чего» — *lots*."
        }
       ]
      }
     ],
     "why": "Yes, lots! Not many (tourists). There's lots to see. Нет существительного — нет of.",
     "retry": {
      "names": [
       "Jack",
       "Mia"
      ],
      "scene": "Джек вернулся из Рима. Миа расспрашивает его.",
      "lines": [
       {
        "who": 1,
        "t": "Did you visit many museums in Rome?"
       },
       {
        "who": 0,
        "t": "Yes, ___! Six or seven.",
        "opts": [
         {
          "t": "a lot",
          "ok": true,
          "why": "Существительного дальше нет → *a lot* без of."
         },
         {
          "t": "a lot of",
          "why": "of нужен, только если дальше существительное. Тут его нет → *a lot*."
         },
         {
          "t": "much",
          "why": "much — с тем, что нельзя посчитать, и в утвердительном ответе его не говорят → *a lot*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you have much money left at the end?"
       },
       {
        "who": 0,
        "t": "Not ___ — just enough for a pizza.",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "money не посчитать → Not *much*."
         },
         {
          "t": "many",
          "why": "many — с тем, что можно посчитать. money — нельзя → Not *much*."
         },
         {
          "t": "a lot of",
          "why": "of нужен, только если дальше существительное. Короткий ответ — Not *much*."
         }
        ]
       },
       {
        "who": 1,
        "t": "So, would you like to go back?"
       },
       {
        "who": 0,
        "t": "Of course! I liked it ___.",
        "opts": [
         {
          "t": "a lot",
          "ok": true,
          "why": "После a lot нет существительного → *a lot*: «очень понравилось»."
         },
         {
          "t": "a lot of",
          "why": "of нужен, только если дальше существительное. Тут его нет → *a lot*."
         },
         {
          "t": "many",
          "why": "many — только перед тем, что можно посчитать. «Очень понравилось» — I liked it *a lot*."
         }
        ]
       }
      ],
      "why": "Yes, a lot! Not much (money). I liked it a lot. Нет существительного — нет of."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "a couple of / several — с тем, что можно посчитать. a great deal of — с тем, что нельзя.",
   "items": [
    {
     "q": "С тремя словами говорят *several*. С каким — нет?",
     "cards": [
      {
       "t": "luggage",
       "ok": true,
       "why": "Лишнее: luggage по-английски не считается → не several, а *a great deal of / plenty of* luggage."
      },
      {
       "t": "days",
       "why": "Подходит: several days — несколько дней."
      },
      {
       "t": "times",
       "why": "Подходит: several times — несколько раз."
      },
      {
       "t": "countries",
       "why": "Подходит: several countries — несколько стран."
      }
     ],
     "why": "several days / times / countries. luggage не посчитать.",
     "retry": {
      "q": "С тремя словами говорят *a great deal of*. С каким — нет?",
      "cards": [
       {
        "t": "suitcases",
        "ok": true,
        "why": "Лишнее: suitcases можно посчитать → *several / a lot of* suitcases."
       },
       {
        "t": "money",
        "why": "Подходит: a great deal of money — очень много денег."
       },
       {
        "t": "time",
        "why": "Подходит: a great deal of time — очень много времени."
       },
       {
        "t": "information",
        "why": "Подходит: a great deal of information — очень много информации."
       }
      ],
      "why": "a great deal of money / time / information. suitcases можно посчитать."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано.",
   "hint": "a couple of, plenty of — перед существительным всегда с of.",
   "items": [
    {
     "src": "We spent two days in Bath.",
     "task": "Скажи с a couple of: We spent …",
     "answers": [
      "We spent a couple of days in Bath."
     ],
     "why": "«Пару дней» — We spent *a couple of days* in Bath.",
     "wrong": [
      {
       "a": [
        "We spent a couple days in Bath."
       ],
       "why": "Перед существительным нужен of: *a couple of* days."
      },
      {
       "a": [
        "We spent a couple of day in Bath."
       ],
       "why": "После a couple of — множественное число: *days*."
      }
     ],
     "other": "Нужно: We spent a couple of days in Bath.",
     "retry": {
      "src": "We've got a lot of time before the flight.",
      "task": "Скажи с plenty of: We've got …",
      "answers": [
       "We've got plenty of time before the flight.",
       "We have got plenty of time before the flight."
      ],
      "why": "«Полно времени» — We've got *plenty of time* before the flight.",
      "wrong": [
       {
        "a": [
         "We've got plenty time before the flight.",
         "We have got plenty time before the flight."
        ],
        "why": "Перед существительным нужен of: *plenty of* time."
       },
       {
        "a": [
         "We've got a plenty of time before the flight.",
         "We have got a plenty of time before the flight."
        ],
        "why": "Перед plenty артикль a не ставят: *plenty of* time."
       }
      ],
      "other": "Нужно: We've got plenty of time before the flight."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Соедини вопрос с ответом.",
   "hint": "Если после a lot / lots нет существительного — of не нужен. Короткий ответ: Not many (можно посчитать), Not much (нельзя), A lot / Lots.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did you buy many souvenirs?",
       "r": "Not many — just two magnets.",
       "why": "souvenirs можно посчитать → Not *many*."
      },
      {
       "l": "Did you have much luggage?",
       "r": "Not much — just a backpack.",
       "why": "luggage не посчитать → Not *much*."
      },
      {
       "l": "Did you walk a lot in London?",
       "r": "Yes, a lot — about 15 km a day.",
       "why": "Существительного нет → *a lot* без of."
      },
      {
       "l": "Were there many people at the concert?",
       "r": "Lots — about five thousand!",
       "why": "Существительного нет → *Lots* без of."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did you see many castles in Wales?",
        "r": "Not many — only one.",
        "why": "castles можно посчитать → Not *many*."
       },
       {
        "l": "Did you have much free time?",
        "r": "Not much — about an hour a day.",
        "why": "time не посчитать → Not *much*."
       },
       {
        "l": "Do you travel a lot?",
        "r": "Yes, a lot — three or four times a year.",
        "why": "Существительного нет → *a lot* без of."
       },
       {
        "l": "Were there many tourists on the island?",
        "r": "Lots — the beaches were full!",
        "why": "Существительного нет → *Lots* без of."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "a couple of, several — с тем, что можно посчитать (days). a great deal of — с тем, что нельзя (money). plenty of — с любыми. Нет существительного — a lot / lots без of.",
   "items": [
    {
     "s": "We spent a couple of day in York.",
     "bad": 5,
     "fix": [
      "days"
     ],
     "why": "a couple of — с тем, что можно посчитать, во множественном числе: a couple of *days*.",
     "wrong": [
      {
       "a": [
        "time"
       ],
       "why": "time не посчитать, a couple of с ним не говорят. Нужно a couple of *days*."
      }
     ],
     "pick": {
      "4": "*of* — верно: a couple *of* + существительное. Ошибка в другом слове."
     },
     "retry": {
      "s": "I've been to London several time.",
      "bad": 5,
      "fix": [
       "times"
      ],
      "why": "several — с тем, что можно посчитать, во множественном числе: several *times*.",
      "wrong": [
       {
        "a": [
         "days"
        ],
        "why": "Тут речь о «нескольких разах» → several *times*."
       }
      ],
      "pick": {
       "4": "*several* — верно: «несколько». Ошибка в другом слове."
      }
     }
    },
    {
     "s": "— Did you take many photos? — Yes, much!",
     "bad": 8,
     "fix": [
      "lots",
      "a lot"
     ],
     "why": "Утвердительный ответ без существительного: Yes, *lots*! / Yes, *a lot*!",
     "wrong": [
      {
       "a": [
        "a lot of",
        "lots of"
       ],
       "why": "После a lot нет существительного → без of: *a lot* / *lots*."
      },
      {
       "a": [
        "many"
       ],
       "why": "Так почти не говорят: в утвердительном ответе «много» — *lots* или *a lot*."
      }
     ],
     "pick": {
      "4": "*many* — верно: photos можно посчитать. Ошибка в ответе."
     },
     "retry": {
      "s": "— Was there much traffic? — No, not many.",
      "bad": 8,
      "fix": [
       "much",
       "a lot"
      ],
      "why": "traffic не посчитать → Not *much* (можно и not a lot).",
      "wrong": [
       {
        "a": [
         "a lot of",
         "lots of"
        ],
        "why": "После a lot нет существительного → без of. А короче всего — not *much*."
       }
      ],
      "pick": {
       "3": "*much* — верно: traffic не посчитать. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Если после a lot нет существительного — of не нужен.",
   "items": [
    {
     "ru": "В Лондоне много чего можно посмотреть.",
     "words": [
      "there's",
      "a",
      "lot",
      "to",
      "see",
      "in",
      "London"
     ],
     "extra": [
      "of"
     ],
     "answer": "There's a lot to see in London.",
     "alt": [
      "In London there's a lot to see."
     ],
     "why": "После a lot нет существительного (дальше to see) → *a lot* без of.",
     "extraWhy": {
      "of": "После a lot нет существительного → of не нужен."
     },
     "wrong": [
      {
       "a": "There's to see a lot in London.",
       "why": "Сначала a lot, потом to see: There's *a lot to see*."
      }
     ],
     "other": "There's + a lot + to see + in London.",
     "retry": {
      "ru": "Мы много гуляли в Эдинбурге.",
      "words": [
       "we",
       "walked",
       "a",
       "lot",
       "in",
       "Edinburgh"
      ],
      "extra": [
       "of"
      ],
      "answer": "We walked a lot in Edinburgh.",
      "alt": [
       "In Edinburgh we walked a lot."
      ],
      "why": "После a lot нет существительного → *a lot* без of.",
      "extraWhy": {
       "of": "После a lot нет существительного → of не нужен."
      },
      "wrong": [
       {
        "a": "We a lot walked in Edinburgh.",
        "why": "a lot ставим после глагола: We walked *a lot*."
       }
      ],
      "other": "We + walked + a lot + in Edinburgh."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "a couple of, several — с тем, что можно посчитать (days). a great deal of — с тем, что нельзя (money). plenty of — с любыми. Нет существительного — a lot / lots без of.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We stayed there for a couple of nights.",
       "ok": true,
       "why": "nights можно посчитать → *a couple of* nights. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "There was a great deal of tourists in the square.",
       "ok": false,
       "why": "a great deal of — только с тем, что нельзя посчитать. Нужно *a lot of* tourists.",
       "brief": "Нужно a lot of."
      },
      {
       "s": "Don't hurry — there's plenty of time.",
       "ok": true,
       "why": "plenty of — с любыми словами. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "There's lots of to do in this town.",
       "ok": false,
       "why": "После lots нет существительного → без of: There's *lots* to do.",
       "brief": "Нужно без of."
      },
      {
       "s": "I've been to Spain several times.",
       "ok": true,
       "why": "times можно посчитать → *several*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "a couple of, several — можно посчитать; a great deal of — нельзя; plenty of — любые. Нет существительного — нет of.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "There are plenty of seats on the bus.",
        "ok": true,
        "why": "plenty of — с любыми словами. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Several of tourists got lost in the old town.",
        "ok": false,
        "why": "После several of не нужен: *Several tourists*.",
        "brief": "Нужно без of."
       },
       {
        "s": "The trip cost a great deal of money.",
        "ok": true,
        "why": "money не посчитать → *a great deal of*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "— Did you buy many souvenirs? — Not much.",
        "ok": false,
        "why": "souvenirs можно посчитать → Not *many*.",
        "brief": "Нужно Not many."
       },
       {
        "s": "I liked the hotel a lot.",
        "ok": true,
        "why": "После a lot нет существительного → без of. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "a couple of, several — можно посчитать; a great deal of — нельзя; plenty of — любые. Нет существительного — нет of."
     }
    }
   ]
  }
 ]
};
