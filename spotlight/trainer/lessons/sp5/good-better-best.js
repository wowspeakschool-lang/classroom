/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-good-better-best",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Comparatives & Superlatives",
 "title": "good — better — best: особые формы",
 "memo": {
  "rule": "У нескольких слов формы «лучше / самый лучший» и т. п. строятся *не по правилу* (не через -er и more). Эти формы надо просто запомнить.",
  "table": {
   "head": [
    "Слово",
    "Сравниваем двух\n(…, чем)",
    "Самый\n(the …)"
   ],
   "rows": [
    [
     "{b:good}\nхороший",
     "{o:better}\nлучше",
     "the {p:best}\nсамый лучший"
    ],
    [
     "{b:bad}\nплохой",
     "{o:worse}\nхуже",
     "the {p:worst}\nсамый плохой"
    ],
    [
     "{b:many}\nмного (можно посчитать: friends, lessons)",
     "{o:more}\nбольше",
     "the {p:most}\nбольше всего"
    ],
    [
     "{b:much}\nмного (нельзя посчитать: time, homework)",
     "{o:more}\nбольше",
     "the {p:most}\nбольше всего"
    ],
    [
     "{b:little}\nмало (time, homework)",
     "{o:less}\nменьше",
     "the {p:least}\nменьше всего"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как сказать в предложении",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Сравниваем двух → *than*",
      "Saturday is {o:better} *than* Monday.\nСуббота лучше, чем понедельник."
     ],
     [
      "Один из всех → *the … of / in*",
      "Sunday is *the* {p:best} day *of* the week.\nВоскресенье — самый лучший день недели."
     ],
     [
      "Больше / меньше чего-то",
      "I've got {o:more} free time and {o:less} homework *than* you.\nУ меня больше свободного времени и меньше домашки, чем у тебя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Saturday is gooder than Monday.",
    "good": "Saturday is better than Monday.",
    "why": "От *good* нет -er и more: только *better*."
   },
   {
    "bad": "Monday is the baddest day.",
    "good": "Monday is the worst day.",
    "why": "*bad* → worse → *the worst*."
   },
   {
    "bad": "Sunday is best day of the week.",
    "good": "Sunday is the best day of the week.",
    "why": "Перед «самым» всегда *the*."
   }
  ],
  "remember": "С *better, worse, more, less* сравниваем через *than*. Перед *best, worst, most, least* — *the*.",
  "note": "*little* в значении «мало» (little time) → less → the least. А если *little* значит «маленький» (my little brother), так не сравнивают.",
  "examples": [
   {
    "en": "Saturday is better than Monday.",
    "ru": "Суббота лучше, чем понедельник."
   },
   {
    "en": "Monday is the worst day of the week for me.",
    "ru": "Понедельник для меня — самый плохой день недели."
   },
   {
    "en": "I've got more free time at the weekend.",
    "ru": "В выходные у меня больше свободного времени."
   },
   {
    "en": "My sister has got less homework than me.",
    "ru": "У моей сестры меньше домашней работы, чем у меня."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Есть *than* — сравниваем двух: better, worse, more, less. Есть *the … of / in* — «самый»: the best, the worst. У good и bad нет форм с -er и more.",
   "items": [
    {
     "q": "Saturday is ___ than Monday. I can get up late!",
     "opts": [
      {
       "t": "better",
       "why": "Сравниваем два дня (than). От good — особая форма *better*.",
       "ok": true
      },
      {
       "t": "gooder",
       "why": "У good нет формы с -er. «Лучше» — только *better*."
      },
      {
       "t": "best",
       "why": "*best* — «самый лучший», с the. А здесь сравниваем два дня через than: *better*."
      },
      {
       "t": "more good",
       "why": "good не сравнивают через more. Правильно — *better*."
      }
     ],
     "retry": {
      "q": "My new alarm clock is ___ than my old one.",
      "opts": [
       {
        "t": "better",
        "why": "Сравниваем два будильника (than). От good — особая форма *better*.",
        "ok": true
       },
       {
        "t": "gooder",
        "why": "У good нет формы с -er. «Лучше» — только *better*."
       },
       {
        "t": "best",
        "why": "*best* — «самый лучший», с the. А здесь сравниваем двух через than: *better*."
       },
       {
        "t": "more good",
        "why": "good не сравнивают через more. Правильно — *better*."
       }
      ]
     }
    },
    {
     "q": "Monday is the ___ day of the week for me. I've got seven lessons!",
     "opts": [
      {
       "t": "worst",
       "why": "*the … of the week* — «самый». От bad: worse → *the worst*.",
       "ok": true
      },
      {
       "t": "baddest",
       "why": "У bad нет формы с -est. «Самый плохой» — *the worst*."
      },
      {
       "t": "worse",
       "why": "*worse* — «хуже», когда сравниваем двух через than. Здесь the … of the week — «самый»: *worst*."
      },
      {
       "t": "most bad",
       "why": "bad не сравнивают через most. Правильно — *the worst*."
      }
     ],
     "retry": {
      "q": "This is the ___ film of the year. It is so boring!",
      "opts": [
       {
        "t": "worst",
        "why": "*the … of the year* — «самый». От bad: worse → *the worst*.",
        "ok": true
       },
       {
        "t": "baddest",
        "why": "У bad нет формы с -est. «Самый плохой» — *the worst*."
       },
       {
        "t": "worse",
        "why": "*worse* — «хуже», когда сравниваем двух через than. Здесь the … of the year — «самый»: *worst*."
       },
       {
        "t": "most bad",
        "why": "bad не сравнивают через most. Правильно — *the worst*."
       }
      ]
     }
    },
    {
     "q": "I've got ___ free time at the weekend than on weekdays.",
     "opts": [
      {
       "t": "more",
       "why": "Есть than — сравниваем. От much (free time нельзя посчитать) — *more*.",
       "ok": true
      },
      {
       "t": "much",
       "why": "*much* — просто «много». Для сравнения с than нужна форма *more*."
      },
      {
       "t": "the most",
       "why": "*the most* — «больше всего», без than. Здесь сравниваем выходные и будни: *more*."
      }
     ],
     "retry": {
      "q": "My dad works a lot. He has got ___ work than my mum.",
      "opts": [
       {
        "t": "more",
        "why": "Есть than — сравниваем. От much (work нельзя посчитать) — *more*.",
        "ok": true
       },
       {
        "t": "much",
        "why": "*much* — просто «много». Для сравнения с than нужна форма *more*."
       },
       {
        "t": "the most",
        "why": "*the most* — «больше всего», без than. Здесь сравниваем папу и маму: *more*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини слово с его особой формой",
   "hint": "good — лучше, bad — хуже, many и much — больше, little — меньше. «Самый» — с the.",
   "items": [
    {
     "pairs": [
      {
       "l": "good",
       "r": "better",
       "why": "good → *better* → the best."
      },
      {
       "l": "bad",
       "r": "worse",
       "why": "bad → *worse* → the worst."
      },
      {
       "l": "many",
       "r": "more",
       "why": "many → *more* → the most."
      },
      {
       "l": "little",
       "r": "less",
       "why": "little → *less* → the least."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "good",
        "r": "the best",
        "why": "good → better → *the best*."
       },
       {
        "l": "bad",
        "r": "the worst",
        "why": "bad → worse → *the worst*."
       },
       {
        "l": "much",
        "r": "the most",
        "why": "much → more → *the most*."
       },
       {
        "l": "little",
        "r": "the least",
        "why": "little → less → *the least*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму слова в скобках",
   "say": "Впиши одно слово.",
   "hint": "Есть *than* — форма «лучше / хуже / меньше». Есть *the* — форма «самый». the уже стоит в предложении.",
   "items": [
    {
     "q": "My new bag is ___ than my old one. (good)",
     "answers": [
      "better"
     ],
     "why": "Сравниваем две сумки (than): good → *better*.",
     "wrong": [
      {
       "a": [
        "gooder",
        "more good"
       ],
       "why": "От good нет -er и more. «Лучше» — *better*."
      },
      {
       "a": [
        "best"
       ],
       "why": "*best* — «самый лучший». Здесь сравниваем две сумки через than: *better*."
      }
     ],
     "other": "От good «лучше» — особая форма. Вспомни таблицу.",
     "retry": {
      "q": "This café is ___ than the old one. (good)",
      "answers": [
       "better"
      ],
      "why": "Сравниваем два кафе (than): good → *better*.",
      "wrong": [
       {
        "a": [
         "gooder",
         "more good"
        ],
        "why": "От good нет -er и more. «Лучше» — *better*."
       },
       {
        "a": [
         "best"
        ],
        "why": "*best* — «самый лучший». Здесь сравниваем два кафе через than: *better*."
       }
      ],
      "other": "От good «лучше» — особая форма. Вспомни таблицу."
     }
    },
    {
     "q": "Friday is the ___ day of the week! (good)",
     "answers": [
      "best"
     ],
     "why": "*the … of the week* — «самый лучший»: good → better → *best*.",
     "wrong": [
      {
       "a": [
        "goodest",
        "most good"
       ],
       "why": "От good нет -est и most. «Самый лучший» — *the best*."
      },
      {
       "a": [
        "better"
       ],
       "why": "*better* — «лучше», для двух с than. Здесь the … of the week — «самый»: *best*."
      }
     ],
     "other": "Здесь «самый» (the … of the week). Вспомни особую форму от good.",
     "retry": {
      "q": "My granny is the ___ cook in our family. (good)",
      "answers": [
       "best"
      ],
      "why": "*the … in our family* — «самый лучший»: good → better → *best*.",
      "wrong": [
       {
        "a": [
         "goodest",
         "most good"
        ],
        "why": "От good нет -est и most. «Самый лучший» — *the best*."
       },
       {
        "a": [
         "better"
        ],
        "why": "*better* — «лучше», для двух с than. Здесь the … in our family — «самая»: *best*."
       }
      ],
      "other": "Здесь «самый» (the … in our family). Вспомни особую форму от good."
     }
    },
    {
     "q": "The traffic is ___ in the morning than in the evening. (bad)",
     "answers": [
      "worse"
     ],
     "why": "Сравниваем утро и вечер (than): bad → *worse*.",
     "wrong": [
      {
       "a": [
        "badder",
        "more bad"
       ],
       "why": "От bad нет -er и more. «Хуже» — *worse*."
      },
      {
       "a": [
        "worst"
       ],
       "why": "*worst* — «самый плохой», с the. Здесь сравниваем двух через than: *worse*."
      }
     ],
     "other": "От bad «хуже» — особая форма. Вспомни таблицу.",
     "retry": {
      "q": "My picture is ___ than my brother's. (bad)",
      "answers": [
       "worse"
      ],
      "why": "Сравниваем две картинки (than): bad → *worse*.",
      "wrong": [
       {
        "a": [
         "badder",
         "more bad"
        ],
        "why": "От bad нет -er и more. «Хуже» — *worse*."
       },
       {
        "a": [
         "worst"
        ],
        "why": "*worst* — «самый плохой», с the. Здесь сравниваем двух через than: *worse*."
       }
      ],
      "other": "От bad «хуже» — особая форма. Вспомни таблицу."
     }
    },
    {
     "q": "I've got ___ free time on Mondays than on Fridays. (little)",
     "answers": [
      "less"
     ],
     "why": "«Меньше» свободного времени (than): little → *less*.",
     "wrong": [
      {
       "a": [
        "littler",
        "more little"
       ],
       "why": "От little (мало) нет -er и more. «Меньше» — *less*."
      },
      {
       "a": [
        "least",
        "the least"
       ],
       "why": "*the least* — «меньше всего», без than. Здесь сравниваем два дня: *less*."
      }
     ],
     "other": "little (мало) → «меньше» — особая форма. Вспомни таблицу.",
     "retry": {
      "q": "My dad has got ___ free time than my mum. (little)",
      "answers": [
       "less"
      ],
      "why": "«Меньше» свободного времени (than): little → *less*.",
      "wrong": [
       {
        "a": [
         "littler",
         "more little"
        ],
        "why": "От little (мало) нет -er и more. «Меньше» — *less*."
       },
       {
        "a": [
         "least",
         "the least"
        ],
        "why": "*the least* — «меньше всего», без than. Здесь сравниваем папу и маму: *less*."
       }
      ],
      "other": "little (мало) → «меньше» — особая форма. Вспомни таблицу."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Проверь две вещи: особая ли форма (better, worse, more, less…) и что рядом — than или the.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My mum's soup is the best in the world.",
       "ok": true,
       "why": "Здесь всё верно: «самый» — *the best*.",
       "brief": "the best — самый лучший."
      },
      {
       "s": "Tuesday is badder than Monday.",
       "ok": false,
       "why": "У bad особая форма: Tuesday is *worse* than Monday.",
       "brief": "bad → worse."
      },
      {
       "s": "I've got less homework today than yesterday.",
       "ok": true,
       "why": "Здесь всё верно: homework нельзя посчитать, little → *less*.",
       "brief": "little → less + than."
      },
      {
       "s": "This is the most good game!",
       "ok": false,
       "why": "good не сравнивают через most: This is *the best* game!",
       "brief": "самый хороший — the best."
      },
      {
       "s": "My brother has got more friends than me.",
       "ok": true,
       "why": "Здесь всё верно: many → *more*, дальше than.",
       "brief": "many → more + than."
      },
      {
       "s": "Sunday is the better day of the week.",
       "ok": false,
       "why": "*the … of the week* — «самый», нужна форма best: Sunday is *the best* day of the week.",
       "brief": "самый — the best."
      }
     ],
     "why": "better, worse, more, less — с than; the best, the worst, the most, the least — «самый».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I think pizza is better than soup.",
        "ok": true,
        "why": "Здесь всё верно: сравниваем двух — *better than*.",
        "brief": "better + than."
       },
       {
        "s": "This is the worse day of my life!",
        "ok": false,
        "why": "«Самый» — форма worst: This is *the worst* day of my life!",
        "brief": "самый плохой — the worst."
       },
       {
        "s": "We have got less time in the morning than in the evening.",
        "ok": true,
        "why": "Здесь всё верно: time нельзя посчитать, little → *less*.",
        "brief": "little → less + than."
       },
       {
        "s": "My new bike is gooder than my old bike.",
        "ok": false,
        "why": "У good особая форма: My new bike is *better* than my old bike.",
        "brief": "good → better."
       },
       {
        "s": "Tom has got the most books in our class.",
        "ok": true,
        "why": "Здесь всё верно: «больше всего» — *the most*, дальше in our class.",
        "brief": "the most + in."
       },
       {
        "s": "This is the baddest weather of the year.",
        "ok": false,
        "why": "У bad нет -est: This is *the worst* weather of the year.",
        "brief": "bad → the worst."
       }
      ],
      "why": "better, worse, more, less — с than; the best, the worst, the most, the least — «самый»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Лучший и худший день недели",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "Есть than — better, worse, more, less. Есть the — best, worst, most, least.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт и Лео говорят о своей неделе.",
     "lines": [
      {
       "who": 0,
       "t": "What's the ___ day of the week for you, Leo?",
       "opts": [
        {
         "t": "best",
         "why": "*the … of the week* — «самый лучший»: *the best*.",
         "ok": true
        },
        {
         "t": "better",
         "why": "*better* — «лучше», для двух с than. Здесь the … of the week: *best*."
        },
        {
         "t": "goodest",
         "why": "У good нет формы с -est: *the best*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Saturday! I've got ___ free time on Saturday than on other days.",
       "opts": [
        {
         "t": "more",
         "why": "Есть than — сравниваем: much → *more*.",
         "ok": true
        },
        {
         "t": "much",
         "why": "much — просто «много». С than нужно *more*."
        },
        {
         "t": "most",
         "why": "*most* — «больше всего», с the и без than. Здесь than: *more*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what's the worst day?"
      },
      {
       "who": 1,
       "t": "Monday. It is ___ than Tuesday. I get up at half past six!",
       "opts": [
        {
         "t": "worse",
         "why": "Сравниваем два дня (than): bad → *worse*.",
         "ok": true
        },
        {
         "t": "bad",
         "why": "Есть than — нужна форма «хуже»: *worse*."
        },
        {
         "t": "worst",
         "why": "*worst* — «самый плохой», с the. Здесь than: *worse*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Monday isn't bad for me. I've got ___ homework on Mondays than on Fridays.",
       "opts": [
        {
         "t": "less",
         "why": "Меньше домашки (than): little → *less*.",
         "ok": true
        },
        {
         "t": "little",
         "why": "little — просто «мало». С than нужна форма *less*."
        },
        {
         "t": "least",
         "why": "*least* — «меньше всего», с the. Здесь than: *less*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you!"
      }
     ],
     "why": "than → better, worse, more, less; the … of → best, worst.",
     "retry": {
      "names": [
       "Ann",
       "Max"
      ],
      "scene": "Анна спрашивает Макса о его новой школе.",
      "lines": [
       {
        "who": 0,
        "t": "Is your new school ___ than your old school, Max?",
        "opts": [
         {
          "t": "better",
          "why": "Сравниваем две школы (than): good → *better*.",
          "ok": true
         },
         {
          "t": "gooder",
          "why": "У good нет формы с -er: *better*."
         },
         {
          "t": "best",
          "why": "*best* — «самый лучший», с the. Здесь than: *better*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is! The teachers are great, and I've got ___ friends there.",
        "opts": [
         {
          "t": "more",
          "why": "friends можно посчитать: many → *more* («больше друзей», чем в старой школе).",
          "ok": true
         },
         {
          "t": "much",
          "why": "much — с тем, что нельзя посчитать, и это просто «много». Друзей больше — *more*."
         },
         {
          "t": "most",
          "why": "*most* — «больше всего», с the. Здесь просто «больше»: *more*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What's the ___ thing about it?",
        "opts": [
         {
          "t": "worst",
          "why": "*the … thing* — «самое плохое»: *the worst*.",
          "ok": true
         },
         {
          "t": "worse",
          "why": "*worse* — «хуже», для двух с than. Здесь the …: *worst*."
         },
         {
          "t": "baddest",
          "why": "У bad нет формы с -est: *the worst*."
         }
        ]
       },
       {
        "who": 1,
        "t": "The bus! It leaves at seven o'clock, so I've got ___ time for breakfast than before.",
        "opts": [
         {
          "t": "less",
          "why": "Меньше времени (than): little → *less*.",
          "ok": true
         },
         {
          "t": "littler",
          "why": "У little нет формы с -er: *less*."
         },
         {
          "t": "more little",
          "why": "little не сравнивают через more: *less*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no!"
       }
      ],
      "why": "than → better, more, less; the … → worst."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Лучше или самый лучший?",
   "say": "Разложи формы по столбикам.",
   "hint": "Формы с *the* — «самый». Формы без the, после которых идёт than, — «лучше, хуже, больше, меньше».",
   "items": [
    {
     "cols": [
      "Сравниваем двух («лучше, хуже…»)",
      "Один из всех («самый…»)"
     ],
     "cards": [
      {
       "t": "better",
       "c": 0,
       "why": "*better* — лучше."
      },
      {
       "t": "worse",
       "c": 0,
       "why": "*worse* — хуже."
      },
      {
       "t": "more",
       "c": 0,
       "why": "*more* — больше."
      },
      {
       "t": "less",
       "c": 0,
       "why": "*less* — меньше."
      },
      {
       "t": "the best",
       "c": 1,
       "why": "*the best* — самый лучший."
      },
      {
       "t": "the worst",
       "c": 1,
       "why": "*the worst* — самый плохой."
      },
      {
       "t": "the most",
       "c": 1,
       "why": "*the most* — больше всего."
      },
      {
       "t": "the least",
       "c": 1,
       "why": "*the least* — меньше всего."
      }
     ],
     "why": "better, worse, more, less — сравниваем двух; the best, the worst, the most, the least — «самый».",
     "retry": {
      "cols": [
       "Сравниваем двух («лучше, хуже…»)",
       "Один из всех («самый…»)"
      ],
      "cards": [
       {
        "t": "better than Monday",
        "c": 0,
        "why": "*better than* — лучше, чем…"
       },
       {
        "t": "worse than my old bike",
        "c": 0,
        "why": "*worse than* — хуже, чем…"
       },
       {
        "t": "more time than me",
        "c": 0,
        "why": "*more … than* — больше, чем…"
       },
       {
        "t": "less sleep than you",
        "c": 0,
        "why": "*less … than* — меньше, чем…"
       },
       {
        "t": "the best day of the week",
        "c": 1,
        "why": "*the best* — самый лучший."
       },
       {
        "t": "the worst job in the world",
        "c": 1,
        "why": "*the worst* — самая плохая."
       },
       {
        "t": "the most friends in the class",
        "c": 1,
        "why": "*the most* — больше всего."
       },
       {
        "t": "the least homework of all",
        "c": 1,
        "why": "*the least* — меньше всего."
       }
      ],
      "why": "С than — сравниваем двух; с the — «самый»."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди особые формы",
   "hint": "Ищи формы от good, bad, many, much, little: better, best, worse, worst, more, most, less, least.",
   "items": [
    {
     "task": "Нажми на все формы сравнения от good, bad, many, much, little.",
     "text": "Saturday is the best day of the week for me. I get up late and I've got more free time. Monday is the worst day because I've got lots of lessons. But Monday is good too, because I've got less homework!",
     "ok": [
      3,
      17,
      23,
      39
     ],
     "notes": {
      "3": "*best* — от good: «самый лучший».",
      "13": "*late* — «поздно», это не форма от good, bad, many, much или little.",
      "17": "*more* — от much: «больше».",
      "23": "*worst* — от bad: «самый плохой».",
      "28": "*lots of* — просто «много», это не сравнение.",
      "34": "*good* — обычная форма («хороший»), не сравнение.",
      "39": "*less* — от little: «меньше»."
     },
     "why": "best (good), more (much), worst (bad), less (little).",
     "retry": {
      "task": "Нажми на все формы сравнения от good, bad, many, much, little.",
      "text": "My granny is the best cook in our family. Her pancakes are better than my mum's! But she has got the worst cat in the world. It eats more pancakes than my little brother!",
      "ok": [
       4,
       12,
       21,
       28
      ],
      "notes": {
       "4": "*best* — от good: «самый лучший».",
       "12": "*better* — от good: «лучше».",
       "21": "*worst* — от bad: «самый плохой».",
       "28": "*more* — от many: «больше».",
       "32": "*little* здесь — «маленький» (младший брат), а не «мало». Это не форма сравнения."
      },
      "why": "best и better (good), worst (bad), more (many)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ищи форму, построенную «по правилу» там, где нужна особая: good, bad, little не берут -er / -est.",
   "items": [
    {
     "s": "Sunday is the goodest day of the week.",
     "bad": 3,
     "fix": [
      "best"
     ],
     "opts": [
      "best",
      "better",
      "most"
     ],
     "why": "good → better → *the best*.",
     "wrong": [
      {
       "a": [
        "better"
       ],
       "why": "*better* — «лучше», для двух с than. Здесь the … of the week: *best*."
      },
      {
       "a": [
        "most"
       ],
       "why": "*the most* — от many/much («больше всего»). «Самый лучший» — *the best*."
      }
     ],
     "pick": {
      "2": "*the* — на месте: перед «самым» всегда the."
     },
     "retry": {
      "s": "This is the baddest day of my life!",
      "bad": 3,
      "fix": [
       "worst"
      ],
      "opts": [
       "worst",
       "worse",
       "least"
      ],
      "why": "bad → worse → *the worst*.",
      "wrong": [
       {
        "a": [
         "worse"
        ],
        "why": "*worse* — «хуже», для двух с than. Здесь the … of my life: *worst*."
       },
       {
        "a": [
         "least"
        ],
        "why": "*the least* — от little («меньше всего»). «Самый плохой» — *the worst*."
       }
      ],
      "pick": {
       "2": "*the* — на месте: перед «самым» всегда the."
      }
     }
    },
    {
     "s": "My brother's room is badder than my room.",
     "bad": 4,
     "fix": [
      "worse"
     ],
     "opts": [
      "worse",
      "worst",
      "less"
     ],
     "why": "Сравниваем две комнаты (than): bad → *worse*.",
     "wrong": [
      {
       "a": [
        "worst"
       ],
       "why": "*worst* — «самый плохой», с the. С than — *worse*."
      },
      {
       "a": [
        "less"
       ],
       "why": "*less* — «меньше» (от little). «Хуже» — *worse*."
      }
     ],
     "pick": {
      "5": "*than* — на месте: сравниваем две комнаты."
     },
     "retry": {
      "s": "Our new teacher is gooder than our old teacher.",
      "bad": 4,
      "fix": [
       "better"
      ],
      "opts": [
       "better",
       "best",
       "more"
      ],
      "why": "Сравниваем двух учителей (than): good → *better*.",
      "wrong": [
       {
        "a": [
         "best"
        ],
        "why": "*best* — «самый лучший», с the. С than — *better*."
       },
       {
        "a": [
         "more"
        ],
        "why": "*more* — «больше» (от many/much). «Лучше» — *better*."
       }
      ],
      "pick": {
       "5": "*than* — на месте: сравниваем двух учителей."
      }
     }
    },
    {
     "s": "I've got littler free time than my sister.",
     "bad": 2,
     "fix": [
      "less"
     ],
     "opts": [
      "less",
      "least",
      "more"
     ],
     "why": "«Меньше» свободного времени (than): little → *less*.",
     "wrong": [
      {
       "a": [
        "least"
       ],
       "why": "*least* — «меньше всего», с the. С than — *less*."
      },
      {
       "a": [
        "more"
       ],
       "why": "*more* — «больше». А у littler смысл «меньше»: *less*."
      }
     ],
     "pick": {
      "5": "*than* — на месте: сравниваем меня и сестру."
     },
     "retry": {
      "s": "Dad has got littler time for TV than Mum.",
      "bad": 3,
      "fix": [
       "less"
      ],
      "opts": [
       "less",
       "least",
       "more"
      ],
      "why": "«Меньше» времени (than): little → *less*.",
      "wrong": [
       {
        "a": [
         "least"
        ],
        "why": "*least* — «меньше всего», с the. С than — *less*."
       },
       {
        "a": [
         "more"
        ],
        "why": "*more* — «больше». А у littler смысл «меньше»: *less*."
       }
      ],
      "pick": {
       "7": "*than* — на месте: сравниваем папу и маму."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши с нужной формой",
   "hint": "Есть than — «лучше / хуже / больше». Есть «самый» (… in our town) — нужна форма с *the*.",
   "items": [
    {
     "src": "This is (good) pizza in our town.",
     "task": "Поставь слово в скобках в нужную форму и перепиши предложение целиком.",
     "answers": [
      "This is the best pizza in our town."
     ],
     "why": "«Самая лучшая» в городе (in our town): *the best*.",
     "wrong": [
      {
       "a": [
        "This is the better pizza in our town.",
        "This is better pizza in our town."
       ],
       "why": "*better* — «лучше», для двух с than. Здесь «самая» (in our town): *the best*."
      },
      {
       "a": [
        "This is best pizza in our town."
       ],
       "why": "Перед best нужен *the*: This is *the best* pizza in our town."
      },
      {
       "a": [
        "This is the goodest pizza in our town."
       ],
       "why": "У good нет формы с -est: *the best*."
      }
     ],
     "other": "Здесь «самая лучшая» в городе — нужна форма с the от good.",
     "retry": {
      "src": "Who is (good) footballer in your class?",
      "task": "Поставь слово в скобках в нужную форму и перепиши предложение целиком.",
      "answers": [
       "Who is the best footballer in your class?"
      ],
      "why": "«Самый лучший» в классе (in your class): *the best*.",
      "wrong": [
       {
        "a": [
         "Who is the better footballer in your class?",
         "Who is better footballer in your class?"
        ],
        "why": "*better* — «лучше», для двух с than. Здесь «самый» (in your class): *the best*."
       },
       {
        "a": [
         "Who is best footballer in your class?"
        ],
        "why": "Перед best нужен *the*: Who is *the best* footballer in your class?"
       },
       {
        "a": [
         "Who is the goodest footballer in your class?"
        ],
        "why": "У good нет формы с -est: *the best*."
       }
      ],
      "other": "Здесь «самый лучший» в классе — нужна форма с the от good."
     }
    },
    {
     "src": "My new phone is (bad) than my old phone.",
     "task": "Поставь слово в скобках в нужную форму и перепиши предложение целиком.",
     "answers": [
      "My new phone is worse than my old phone."
     ],
     "why": "Сравниваем два телефона (than): bad → *worse*.",
     "wrong": [
      {
       "a": [
        "My new phone is badder than my old phone.",
        "My new phone is more bad than my old phone."
       ],
       "why": "От bad нет -er и more: *worse*."
      },
      {
       "a": [
        "My new phone is worst than my old phone.",
        "My new phone is the worst than my old phone."
       ],
       "why": "*worst* — «самый плохой». С than — *worse*."
      }
     ],
     "other": "Сравниваем двух (than) — нужна особая форма «хуже».",
     "retry": {
      "src": "The weather today is (bad) than yesterday.",
      "task": "Поставь слово в скобках в нужную форму и перепиши предложение целиком.",
      "answers": [
       "The weather today is worse than yesterday.",
       "Today's weather is worse than yesterday."
      ],
      "why": "Сравниваем сегодня и вчера (than): bad → *worse*.",
      "wrong": [
       {
        "a": [
         "The weather today is badder than yesterday.",
         "The weather today is more bad than yesterday."
        ],
        "why": "От bad нет -er и more: *worse*."
       },
       {
        "a": [
         "The weather today is worst than yesterday.",
         "The weather today is the worst than yesterday."
        ],
        "why": "*worst* — «самый плохой». С than — *worse*."
       }
      ],
      "other": "Сравниваем двух (than) — нужна особая форма «хуже»."
     }
    },
    {
     "src": "Tom has got (many) friends than Sam.",
     "task": "Поставь слово в скобках в нужную форму и перепиши предложение целиком.",
     "answers": [
      "Tom has got more friends than Sam.",
      "Tom has got many more friends than Sam."
     ],
     "why": "Сравниваем двух (than): many → *more*.",
     "wrong": [
      {
       "a": [
        "Tom has got manyer friends than Sam.",
        "Tom has got many friends than Sam."
       ],
       "why": "С than нужна форма «больше»: many → *more*."
      },
      {
       "a": [
        "Tom has got the most friends than Sam.",
        "Tom has got most friends than Sam."
       ],
       "why": "*the most* — «больше всего», без than. Здесь сравниваем двух: *more*."
      }
     ],
     "other": "Сравниваем двух (than) — нужна особая форма «больше».",
     "retry": {
      "src": "My dad drinks (much) coffee than my mum.",
      "task": "Поставь слово в скобках в нужную форму и перепиши предложение целиком.",
      "answers": [
       "My dad drinks more coffee than my mum.",
       "My dad drinks much more coffee than my mum."
      ],
      "why": "Сравниваем двух (than): much → *more*.",
      "wrong": [
       {
        "a": [
         "My dad drinks much coffee than my mum.",
         "My dad drinks mucher coffee than my mum."
        ],
        "why": "С than нужна форма «больше»: much → *more*."
       },
       {
        "a": [
         "My dad drinks the most coffee than my mum.",
         "My dad drinks most coffee than my mum."
        ],
        "why": "*the most* — «больше всего», без than. Здесь сравниваем двух: *more*."
       }
      ],
      "other": "Сравниваем двух (than) — нужна особая форма «больше»."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Особые формы — у good, bad, many, much, little. Остальные прилагательные сравнивают по правилу: -er / -est.",
   "items": [
    {
     "q": "У четырёх слов особые формы сравнения. Какое слово лишнее?",
     "cards": [
      {
       "t": "good",
       "why": "good → better → the best — особые формы. Подходит."
      },
      {
       "t": "bad",
       "why": "bad → worse → the worst — особые формы. Подходит."
      },
      {
       "t": "little",
       "why": "little → less → the least — особые формы. Подходит."
      },
      {
       "t": "tall",
       "why": "tall сравнивают по правилу: tall → taller → the tallest. Особых форм нет — лишнее.",
       "ok": true
      },
      {
       "t": "many",
       "why": "many → more → the most — особые формы. Подходит."
      }
     ],
     "why": "Особые формы — у good, bad, many, much, little; tall — по правилу (-er / -est).",
     "retry": {
      "q": "У четырёх слов особые формы сравнения. Какое слово лишнее?",
      "cards": [
       {
        "t": "bad",
        "why": "bad → worse → the worst — особые формы. Подходит."
       },
       {
        "t": "much",
        "why": "much → more → the most — особые формы. Подходит."
       },
       {
        "t": "long",
        "why": "long сравнивают по правилу: long → longer → the longest. Особых форм нет — лишнее.",
        "ok": true
       },
       {
        "t": "good",
        "why": "good → better → the best — особые формы. Подходит."
       },
       {
        "t": "little",
        "why": "little → less → the least — особые формы. Подходит."
       }
      ],
      "why": "Особые формы — у good, bad, many, much, little; long — по правилу (-er / -est)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Самый» — *the* + особая форма, потом *of* …; «лучше, чем» — особая форма + *than*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Воскресенье — самый лучший день недели.",
     "words": [
      "Sunday",
      "is",
      "the",
      "best",
      "day",
      "of",
      "the",
      "week"
     ],
     "extra": [
      "better"
     ],
     "answer": "Sunday is the best day of the week.",
     "why": "«Самый лучший» — *the best*, «недели» — *of the week*.",
     "wrong": [
      {
       "a": "sunday is best the day of the week",
       "why": "*the* стоит перед best: *the best day*."
      },
      {
       "a": "sunday is the best week of the day",
       "why": "Перепутаны day и week: *the best day of the week*."
      }
     ],
     "extraWhy": {
      "better": "*better* — «лучше», для двух с than. «Самый лучший» — *the best*."
     },
     "retry": {
      "ru": "Мой новый велосипед лучше, чем мой старый велосипед.",
      "words": [
       "My",
       "new",
       "bike",
       "is",
       "better",
       "than",
       "my",
       "old",
       "bike"
      ],
      "extra": [
       "best"
      ],
      "answer": "My new bike is better than my old bike.",
      "why": "Сравниваем два велосипеда: *better than*.",
      "wrong": [
       {
        "a": "my old bike is better than my new bike",
        "why": "Получилось наоборот: «старый лучше нового». Лучше — *новый*: My new bike is better than my old bike."
       },
       {
        "a": "my new bike is than better my old bike",
        "why": "Сначала better, потом than: *better than*."
       }
      ],
      "extraWhy": {
       "best": "*best* — «самый лучший», с the. Когда сравниваем двух — *better than*."
      }
     },
     "alt": [
      "The best day of the week is Sunday."
     ]
    }
   ]
  }
 ]
};
