/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-comparatives-superlatives",
 "grade": 5,
 "group": "10+",
 "module": "Module 7 · In all weathers",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: taller, more beautiful, the tallest, the most",
 "video": "10+/10+/Comparatives superlatives Places in town/17.04 Webinar_10-12_Comparatives superlatives Places in town.mp4",
 "memo": {
  "rule": "Сравниваем двух («выше, чем…») — *-er* или *more* + *than*. Выбираем одного из всех («самый») — *the -est* или *the most*.",
  "table": {
   "head": [
    "",
    "Короткие слова\ntall, cold, long",
    "Длинные слова\nbeautiful, expensive"
   ],
   "rows": [
    [
     "Сравниваем двух",
     "tall{o:er} *than*\nвыше, чем",
     "{o:more} beautiful *than*\nкрасивее, чем"
    ],
    [
     "Самый",
     "{p:the} tall{p:est}\nсамый высокий",
     "{p:the most} beautiful\nсамый красивый"
    ],
    [
     "Пример",
     "Ben is tall{o:er} *than* Emma.\nБен выше, чем Эмма.",
     "This park is {p:the most} beautiful in our town.\nЭтот парк — самый красивый в нашем городе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Самый … где? среди кого?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*in* + место или группа",
      "the tallest boy *in* the class\nсамый высокий мальчик в классе"
     ],
     [
      "*of* + «из всех», «из трёх», «года»",
      "the coldest month *of* the year\nсамый холодный месяц в году\nthe most interesting *of* all\nсамый интересный из всех"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Ben is more tall than Emma.",
    "good": "Ben is taller than Emma.",
    "why": "Короткое слово — *-er*, без more."
   },
   {
    "bad": "This dress is expensiver.",
    "good": "This dress is more expensive.",
    "why": "Длинное слово — *more*, без -er."
   },
   {
    "bad": "January is coldest month of the year.",
    "good": "January is the coldest month of the year.",
    "why": "Перед «самым» нужен *the*."
   }
  ],
  "remember": "Двое — *than*. Самый — *the*. Короткое слово — *-er / -est*, длинное — *more / the most*.",
  "note": "*the* относится к предмету, который идёт после: *the* coldest *month*, *the* most beautiful *park*.",
  "examples": [
   {
    "en": "Ben is taller than Emma.",
    "ru": "Бен выше, чем Эмма."
   },
   {
    "en": "Autumn is colder than summer.",
    "ru": "Осень холоднее лета."
   },
   {
    "en": "This raincoat is more expensive than that one.",
    "ru": "Этот плащ дороже, чем тот."
   },
   {
    "en": "January is the coldest month of the year.",
    "ru": "Январь — самый холодный месяц в году."
   },
   {
    "en": "This is the most beautiful park in our town.",
    "ru": "Это самый красивый парк в нашем городе."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Есть *than* — сравниваем двух. Есть *the … of / in* — «самый». Короткое слово — -er / -est, длинное — more / the most.",
   "items": [
    {
     "q": "Spring is ___ than winter.",
     "opts": [
      {
       "t": "warmer",
       "why": "Сравниваем двух (than), warm — короткое слово → *warmer*.",
       "ok": true
      },
      {
       "t": "more warm",
       "why": "warm — короткое слово, к нему добавляем -er, а не more: *warmer*."
      },
      {
       "t": "the warmest",
       "why": "*the warmest* — «самый тёплый». А здесь сравниваем двух через than: *warmer*."
      }
     ],
     "retry": {
      "q": "My new scarf is ___ than my old one.",
      "opts": [
       {
        "t": "longer",
        "why": "Сравниваем двух (than), long — короткое слово → *longer*.",
        "ok": true
       },
       {
        "t": "more long",
        "why": "long — короткое слово, к нему добавляем -er, а не more: *longer*."
       },
       {
        "t": "the longest",
        "why": "*the longest* — «самый длинный». А здесь сравниваем двух через than: *longer*."
       }
      ]
     }
    },
    {
     "q": "This dress is ___ than that skirt.",
     "opts": [
      {
       "t": "more expensive",
       "why": "Сравниваем двух (than), expensive — длинное слово → *more expensive*.",
       "ok": true
      },
      {
       "t": "expensiver",
       "why": "expensive — длинное слово, -er к нему не добавляют: *more expensive*."
      },
      {
       "t": "the most expensive",
       "why": "*the most expensive* — «самое дорогое». А здесь сравниваем двух через than: *more expensive*."
      }
     ],
     "retry": {
      "q": "For me, Science is ___ than Maths.",
      "opts": [
       {
        "t": "more interesting",
        "why": "Сравниваем двух (than), interesting — длинное слово → *more interesting*.",
        "ok": true
       },
       {
        "t": "interestinger",
        "why": "interesting — длинное слово, -er к нему не добавляют: *more interesting*."
       },
       {
        "t": "the most interesting",
        "why": "*the most interesting* — «самый интересный». А здесь сравниваем двух через than: *more interesting*."
       }
      ]
     }
    },
    {
     "q": "January is ___ month of the year.",
     "opts": [
      {
       "t": "the coldest",
       "why": "«Самый» (… of the year), cold — короткое слово → *the coldest*.",
       "ok": true
      },
      {
       "t": "colder",
       "why": "*colder* — «холоднее», для двух с than. Здесь «самый»: *the coldest*."
      },
      {
       "t": "coldest",
       "why": "Перед «самым» нужен *the*: *the coldest*."
      },
      {
       "t": "the most cold",
       "why": "cold — короткое слово: -est, а не most → *the coldest*."
      }
     ],
     "retry": {
      "q": "This is ___ building in our town.",
      "opts": [
       {
        "t": "the oldest",
        "why": "«Самое» (… in our town), old — короткое слово → *the oldest*.",
        "ok": true
       },
       {
        "t": "older",
        "why": "*older* — «старше», для двух с than. Здесь «самое»: *the oldest*."
       },
       {
        "t": "oldest",
        "why": "Перед «самым» нужен *the*: *the oldest*."
       },
       {
        "t": "the most old",
        "why": "old — короткое слово: -est, а не most → *the oldest*."
       }
      ]
     }
    },
    {
     "q": "This is ___ park in our city.",
     "opts": [
      {
       "t": "the most beautiful",
       "why": "«Самый» (… in our city), beautiful — длинное слово → *the most beautiful*.",
       "ok": true
      },
      {
       "t": "the beautifulest",
       "why": "beautiful — длинное слово, -est к нему не добавляют: *the most beautiful*."
      },
      {
       "t": "more beautiful",
       "why": "*more beautiful* — «красивее», для двух с than. Здесь «самый»: *the most beautiful*."
      }
     ],
     "retry": {
      "q": "I think snakes are ___ animals in the zoo.",
      "opts": [
       {
        "t": "the most dangerous",
        "why": "«Самые» (… in the zoo), dangerous — длинное слово → *the most dangerous*.",
        "ok": true
       },
       {
        "t": "the dangerousest",
        "why": "dangerous — длинное слово, -est к нему не добавляют: *the most dangerous*."
       },
       {
        "t": "more dangerous",
        "why": "*more dangerous* — «опаснее», для двух с than. Здесь «самые»: *the most dangerous*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Короткое или длинное слово?",
   "say": "Разложи прилагательные: как они образуют степени сравнения.",
   "hint": "Короткое слово (один слог: tall, cold) — -er / -est. Длинное (beautiful, expensive) — more / the most.",
   "items": [
    {
     "cols": [
      "-er / the -est",
      "more / the most"
     ],
     "cards": [
      {
       "t": "cold",
       "c": 0,
       "why": "cold → colder → the coldest."
      },
      {
       "t": "long",
       "c": 0,
       "why": "long → longer → the longest."
      },
      {
       "t": "tall",
       "c": 0,
       "why": "tall → taller → the tallest."
      },
      {
       "t": "warm",
       "c": 0,
       "why": "warm → warmer → the warmest."
      },
      {
       "t": "beautiful",
       "c": 1,
       "why": "beautiful → more beautiful → the most beautiful."
      },
      {
       "t": "expensive",
       "c": 1,
       "why": "expensive → more expensive → the most expensive."
      },
      {
       "t": "interesting",
       "c": 1,
       "why": "interesting → more interesting → the most interesting."
      },
      {
       "t": "comfortable",
       "c": 1,
       "why": "comfortable → more comfortable → the most comfortable."
      }
     ],
     "why": "Короткие слова — -er / the -est; длинные — more / the most.",
     "retry": {
      "cols": [
       "-er / the -est",
       "more / the most"
      ],
      "cards": [
       {
        "t": "short",
        "c": 0,
        "why": "short → shorter → the shortest."
       },
       {
        "t": "fast",
        "c": 0,
        "why": "fast → faster → the fastest."
       },
       {
        "t": "old",
        "c": 0,
        "why": "old → older → the oldest."
       },
       {
        "t": "young",
        "c": 0,
        "why": "young → younger → the youngest."
       },
       {
        "t": "famous",
        "c": 1,
        "why": "famous → more famous → the most famous."
       },
       {
        "t": "dangerous",
        "c": 1,
        "why": "dangerous → more dangerous → the most dangerous."
       },
       {
        "t": "popular",
        "c": 1,
        "why": "popular → more popular → the most popular."
       },
       {
        "t": "exciting",
        "c": 1,
        "why": "exciting → more exciting → the most exciting."
       }
      ],
      "why": "Короткие слова — -er / the -est; длинные — more / the most."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму слова в скобках",
   "say": "Впиши одно или два слова. the уже стоит в предложении, если он нужен.",
   "hint": "Есть than — -er или more. Есть the — -est или most. Короткое слово — -er / -est, длинное — more / most.",
   "items": [
    {
     "q": "A giraffe is ___ than a horse. (tall)",
     "answers": [
      "taller"
     ],
     "why": "Сравниваем двух (than): tall → *taller*.",
     "wrong": [
      {
       "a": [
        "more tall"
       ],
       "why": "tall — короткое слово: -er, без more → *taller*."
      },
      {
       "a": [
        "tallest",
        "the tallest"
       ],
       "why": "«Самый» здесь не нужен — сравниваем двух через than: *taller*."
      }
     ],
     "other": "Короткое слово + than.",
     "retry": {
      "q": "Summer days are ___ than winter days. (long)",
      "answers": [
       "longer"
      ],
      "why": "Сравниваем двух (than): long → *longer*.",
      "wrong": [
       {
        "a": [
         "more long"
        ],
        "why": "long — короткое слово: -er, без more → *longer*."
       },
       {
        "a": [
         "longest",
         "the longest"
        ],
        "why": "«Самый» здесь не нужен — сравниваем двух через than: *longer*."
       }
      ],
      "other": "Короткое слово + than."
     }
    },
    {
     "q": "This sofa is ___ than that chair. (comfortable)",
     "answers": [
      "more comfortable"
     ],
     "why": "Сравниваем двух (than), слово длинное → *more comfortable*.",
     "wrong": [
      {
       "a": [
        "comfortabler"
       ],
       "why": "comfortable — длинное слово: more, без -er → *more comfortable*."
      },
      {
       "a": [
        "most comfortable",
        "the most comfortable"
       ],
       "why": "«Самый» здесь не нужен — сравниваем двух через than: *more comfortable*."
      }
     ],
     "other": "Длинное слово + than.",
     "retry": {
      "q": "Football is ___ than tennis in our class. (popular)",
      "answers": [
       "more popular"
      ],
      "why": "Сравниваем двух (than), слово длинное → *more popular*.",
      "wrong": [
       {
        "a": [
         "popularer"
        ],
        "why": "popular — длинное слово: more, без -er → *more popular*."
       },
       {
        "a": [
         "most popular",
         "the most popular"
        ],
        "why": "«Самый» здесь не нужен — сравниваем двух через than: *more popular*."
       }
      ],
      "other": "Длинное слово + than."
     }
    },
    {
     "q": "August is the ___ month of the year here. (warm)",
     "answers": [
      "warmest"
     ],
     "why": "«Самый» (the … of the year): warm → *warmest*.",
     "wrong": [
      {
       "a": [
        "warmer"
       ],
       "why": "*warmer* — для двух с than. Здесь «самый»: *warmest*."
      },
      {
       "a": [
        "most warm"
       ],
       "why": "warm — короткое слово: -est, без most → *warmest*."
      }
     ],
     "other": "the уже есть. Короткое слово — какое окончание у «самого»?",
     "retry": {
      "q": "Max is the ___ boy in our class. (tall)",
      "answers": [
       "tallest"
      ],
      "why": "«Самый» (the … in our class): tall → *tallest*.",
      "wrong": [
       {
        "a": [
         "taller"
        ],
        "why": "*taller* — для двух с than. Здесь «самый»: *tallest*."
       },
       {
        "a": [
         "most tall"
        ],
        "why": "tall — короткое слово: -est, без most → *tallest*."
       }
      ],
      "other": "the уже есть. Короткое слово — какое окончание у «самого»?"
     }
    },
    {
     "q": "This is the ___ film of all! (interesting)",
     "answers": [
      "most interesting"
     ],
     "why": "«Самый» (the … of all), слово длинное → *most interesting*.",
     "wrong": [
      {
       "a": [
        "interestingest"
       ],
       "why": "interesting — длинное слово: most, без -est → *most interesting*."
      },
      {
       "a": [
        "more interesting"
       ],
       "why": "*more* — для двух с than. Здесь «самый»: *most interesting*."
      }
     ],
     "other": "the уже есть. Длинное слово — что ставим перед ним?",
     "retry": {
      "q": "That's the ___ dress in the shop. (expensive)",
      "answers": [
       "most expensive"
      ],
      "why": "«Самое» (the … in the shop), слово длинное → *most expensive*.",
      "wrong": [
       {
        "a": [
         "expensivest"
        ],
        "why": "expensive — длинное слово: most, без -est → *most expensive*."
       },
       {
        "a": [
         "more expensive"
        ],
        "why": "*more* — для двух с than. Здесь «самое»: *most expensive*."
       }
      ],
      "other": "the уже есть. Длинное слово — что ставим перед ним?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине одежды",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "than — -er / more; the … in / of — -est / most.",
   "items": [
    {
     "names": [
      "Emma",
      "Ben"
     ],
     "scene": "Эмма и Бен выбирают куртку к зиме.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this red jacket! It's ___ than the blue one.",
       "opts": [
        {
         "t": "warmer",
         "why": "Сравниваем две куртки (than), warm — короткое → *warmer*.",
         "ok": true
        },
        {
         "t": "more warm",
         "why": "warm — короткое слово: *warmer*, без more."
        },
        {
         "t": "warmest",
         "why": "*warmest* — «самая тёплая», с the. Здесь than: *warmer*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, but it's ___ expensive.",
       "opts": [
        {
         "t": "more",
         "why": "Красная дороже синей: expensive — длинное слово → *more expensive*.",
         "ok": true
        },
        {
         "t": "most",
         "why": "«Самая дорогая» было бы *the most*. Здесь сравниваем с синей: *more expensive*."
        },
        {
         "t": "much",
         "why": "*much* — «много», не сравнение. Нужно *more expensive*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about this green one? It's the ___ jacket in the shop!",
       "opts": [
        {
         "t": "cheapest",
         "why": "«Самая» (the … in the shop), cheap — короткое → *the cheapest*.",
         "ok": true
        },
        {
         "t": "cheaper",
         "why": "*cheaper* — «дешевле», для двух с than. Здесь «самая»: *cheapest*."
        },
        {
         "t": "most cheap",
         "why": "cheap — короткое слово: -est, без most → *cheapest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! And green is the ___ colour of all for me.",
       "opts": [
        {
         "t": "most beautiful",
         "why": "«Самый» (the … of all), beautiful — длинное → *most beautiful*.",
         "ok": true
        },
        {
         "t": "beautifulest",
         "why": "beautiful — длинное слово: most, без -est → *most beautiful*."
        },
        {
         "t": "more beautiful",
         "why": "*more beautiful* — «красивее», для двух с than. Здесь «самый»: *most beautiful*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's buy it!"
      }
     ],
     "why": "than — warmer, more expensive; the … — cheapest, most beautiful.",
     "retry": {
      "names": [
       "Kate",
       "Leo"
      ],
      "scene": "Кейт и Лео решают, куда поехать зимой.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to the mountains! It's ___ there than here.",
        "opts": [
         {
          "t": "colder",
          "why": "Сравниваем два места (than), cold — короткое → *colder*.",
          "ok": true
         },
         {
          "t": "more cold",
          "why": "cold — короткое слово: *colder*, без more."
         },
         {
          "t": "coldest",
          "why": "*coldest* — «самый холодный», с the. Здесь than: *colder*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and skiing is ___ than walking in the park!",
        "opts": [
         {
          "t": "more exciting",
          "why": "Сравниваем двух (than), exciting — длинное → *more exciting*.",
          "ok": true
         },
         {
          "t": "excitinger",
          "why": "exciting — длинное слово: more, без -er → *more exciting*."
         },
         {
          "t": "the most exciting",
          "why": "*the most exciting* — «самое захватывающее». Здесь than: *more exciting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Mount Elbrus is the ___ mountain in Europe.",
        "opts": [
         {
          "t": "highest",
          "why": "«Самая» (the … in Europe), high — короткое → *the highest*.",
          "ok": true
         },
         {
          "t": "higher",
          "why": "*higher* — «выше», для двух с than. Здесь «самая»: *highest*."
         },
         {
          "t": "most high",
          "why": "high — короткое слово: -est, без most → *highest*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And it's the ___ place of all for a holiday!",
        "opts": [
         {
          "t": "most beautiful",
          "why": "«Самое» (the … of all), beautiful — длинное → *most beautiful*.",
          "ok": true
         },
         {
          "t": "beautifulest",
          "why": "beautiful — длинное слово: most, без -est → *most beautiful*."
         },
         {
          "t": "more beautiful",
          "why": "*more beautiful* — для двух с than. Здесь «самое»: *most beautiful*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's go!"
       }
      ],
      "why": "than — colder, more exciting; the … — highest, most beautiful."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди формы сравнения",
   "hint": "Ищи слова с -er или -est и слова more / most. Само прилагательное после more / most не отмечай.",
   "items": [
    {
     "task": "Нажми на все формы сравнения: слова с *-er, -est* и слова *more, most*.",
     "text": "Our town is smaller than Moscow, but it is very nice. The park is the oldest place in town. The museum is more interesting than the cinema, and the café has got the cheapest ice cream in the world!",
     "ok": [
      3,
      15,
      22,
      33
     ],
     "notes": {
      "3": "*smaller* — small + -er: «меньше, чем».",
      "10": "*nice* — обычная форма («приятный»), не сравнение.",
      "15": "*oldest* — old + -est: «самый старый».",
      "22": "*more* — делает сравнение: more interesting — «интереснее».",
      "23": "*interesting* — само прилагательное. Форму сравнения делает слово *more* перед ним.",
      "33": "*cheapest* — cheap + -est: «самое дешёвое»."
     },
     "why": "smaller, oldest, more (interesting), cheapest.",
     "retry": {
      "task": "Нажми на все формы сравнения: слова с *-er, -est* и слова *more, most*.",
      "text": "Winter in our town is colder than in London. January is the coldest month of the year. My new coat is warmer than my old one, but it is the most expensive coat in the shop!",
      "ok": [
       5,
       12,
       21,
       30
      ],
      "notes": {
       "5": "*colder* — cold + -er: «холоднее».",
       "12": "*coldest* — cold + -est: «самый холодный».",
       "21": "*warmer* — warm + -er: «теплее».",
       "30": "*most* — делает «самый»: the most expensive — «самое дорогое».",
       "31": "*expensive* — само прилагательное. Форму делает слово *most* перед ним."
      },
      "why": "colder, coldest, warmer, most (expensive)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Проверь: короткое слово — -er / -est, длинное — more / most; «самый» — с the.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "A cheetah is faster than a horse.",
       "ok": true,
       "why": "Здесь всё верно: fast — короткое → *faster than*.",
       "brief": "fast → faster."
      },
      {
       "s": "My sister is more young than me.",
       "ok": false,
       "why": "young — короткое слово: My sister is *younger* than me.",
       "brief": "young → younger."
      },
      {
       "s": "This is the most interesting book in the library.",
       "ok": true,
       "why": "Здесь всё верно: длинное слово → *the most interesting*.",
       "brief": "the most + длинное слово."
      },
      {
       "s": "Winter is the colder season of the year.",
       "ok": false,
       "why": "«Самое холодное» время года: Winter is *the coldest* season of the year.",
       "brief": "самый → the coldest."
      },
      {
       "s": "Trainers are more comfortable than boots.",
       "ok": true,
       "why": "Здесь всё верно: длинное слово → *more comfortable than*.",
       "brief": "more + длинное слово."
      },
      {
       "s": "This is the beautifulest dress in the shop.",
       "ok": false,
       "why": "beautiful — длинное слово: This is *the most beautiful* dress in the shop.",
       "brief": "the most beautiful."
      }
     ],
     "why": "Короткие слова — -er / the -est, длинные — more / the most; двое — than, «самый» — the.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The Volga is longer than the Thames.",
        "ok": true,
        "why": "Здесь всё верно: long — короткое → *longer than*.",
        "brief": "long → longer."
       },
       {
        "s": "Spring is more warm than winter.",
        "ok": false,
        "why": "warm — короткое слово: Spring is *warmer* than winter.",
        "brief": "warm → warmer."
       },
       {
        "s": "This is the coldest day of the year!",
        "ok": true,
        "why": "Здесь всё верно: «самый» → *the coldest*.",
        "brief": "the coldest."
       },
       {
        "s": "Maths is interestinger than History.",
        "ok": false,
        "why": "interesting — длинное слово: Maths is *more interesting* than History.",
        "brief": "more interesting."
       },
       {
        "s": "Jeans are cheaper than suits.",
        "ok": true,
        "why": "Здесь всё верно: cheap — короткое → *cheaper than*.",
        "brief": "cheap → cheaper."
       },
       {
        "s": "Ann is tallest girl in our class.",
        "ok": false,
        "why": "Перед «самым» нужен the: Ann is *the tallest* girl in our class.",
        "brief": "нужен the."
       }
      ],
      "why": "Короткие слова — -er / the -est, длинные — more / the most; двое — than, «самый» — the."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Самый» — *the* + -est; «…, чем» — -er / more + *than*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Январь — самый холодный месяц в году.",
     "words": [
      "January",
      "is",
      "the",
      "coldest",
      "month",
      "of",
      "the",
      "year"
     ],
     "extra": [
      "colder"
     ],
     "answer": "January is the coldest month of the year.",
     "why": "«Самый холодный» — *the coldest*, «в году» — *of the year*.",
     "wrong": [
      {
       "a": "january is coldest the month of the year",
       "why": "*the* стоит перед coldest: *the coldest month*."
      },
      {
       "a": "january is the coldest year of the month",
       "why": "Перепутаны month и year: *the coldest month of the year*."
      }
     ],
     "extraWhy": {
      "colder": "*colder* — «холоднее», для двух с than. «Самый» — *the coldest*."
     },
     "retry": {
      "ru": "Этот плащ дороже, чем та куртка.",
      "words": [
       "This",
       "raincoat",
       "is",
       "more",
       "expensive",
       "than",
       "that",
       "jacket"
      ],
      "extra": [
       "most"
      ],
      "answer": "This raincoat is more expensive than that jacket.",
      "why": "Сравниваем две вещи, слово длинное → *more expensive than*.",
      "wrong": [
       {
        "a": "this raincoat is expensive more than that jacket",
        "why": "*more* стоит перед прилагательным: *more expensive*."
       },
       {
        "a": "that jacket is more expensive than this raincoat",
        "why": "Получилось наоборот: «та куртка дороже». Дороже — *плащ*: This raincoat is more expensive…"
       }
      ],
      "extraWhy": {
       "most": "*most* — «самый», с the. Когда сравниваем двух — *more … than*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: то ли окончание (-er или -est), не нужен ли more / most вместо окончания.",
   "items": [
    {
     "s": "My brother is tallest than me.",
     "bad": 3,
     "fix": [
      "taller"
     ],
     "opts": [
      "taller",
      "more tall",
      "the tallest"
     ],
     "why": "Сравниваем двух (than): tall → *taller*.",
     "wrong": [
      {
       "a": [
        "more tall"
       ],
       "why": "tall — короткое слово: -er, без more → *taller*."
      },
      {
       "a": [
        "the tallest"
       ],
       "why": "«Самый» не подходит: здесь than, сравниваем двух → *taller*."
      }
     ],
     "pick": {
      "4": "*than* — на месте: сравниваем брата и меня."
     },
     "retry": {
      "s": "This street is longest than that one.",
      "bad": 3,
      "fix": [
       "longer"
      ],
      "opts": [
       "longer",
       "more long",
       "the longest"
      ],
      "why": "Сравниваем две улицы (than): long → *longer*.",
      "wrong": [
       {
        "a": [
         "more long"
        ],
        "why": "long — короткое слово: -er, без more → *longer*."
       },
       {
        "a": [
         "the longest"
        ],
        "why": "«Самая» не подходит: здесь than, сравниваем двух → *longer*."
       }
      ],
      "pick": {
       "4": "*than* — на месте: сравниваем две улицы."
      }
     }
    },
    {
     "s": "This hat is expensiver than that cap.",
     "bad": 3,
     "fix": [
      "more expensive"
     ],
     "opts": [
      "more expensive",
      "most expensive",
      "expensivest"
     ],
     "why": "Длинное слово: *more expensive* than.",
     "wrong": [
      {
       "a": [
        "most expensive"
       ],
       "why": "*most* — «самый». С than — *more expensive*."
      },
      {
       "a": [
        "expensivest"
       ],
       "why": "expensive — длинное слово, к нему не добавляют ни -er, ни -est: *more expensive*."
      }
     ],
     "pick": {
      "4": "*than* — на месте: сравниваем шапку и кепку."
     },
     "retry": {
      "s": "Science is interestinger than Geography.",
      "bad": 2,
      "fix": [
       "more interesting"
      ],
      "opts": [
       "more interesting",
       "most interesting",
       "interestingest"
      ],
      "why": "Длинное слово: *more interesting* than.",
      "wrong": [
       {
        "a": [
         "most interesting"
        ],
        "why": "*most* — «самый». С than — *more interesting*."
       },
       {
        "a": [
         "interestingest"
        ],
        "why": "interesting — длинное слово, к нему не добавляют ни -er, ни -est: *more interesting*."
       }
      ],
      "pick": {
       "3": "*than* — на месте: сравниваем два предмета."
      }
     }
    },
    {
     "s": "Ben is the younger boy in our class.",
     "bad": 3,
     "fix": [
      "youngest"
     ],
     "opts": [
      "youngest",
      "most young",
      "young"
     ],
     "why": "«Самый» в классе (the … in our class): young → *youngest*.",
     "wrong": [
      {
       "a": [
        "most young"
       ],
       "why": "young — короткое слово: -est, без most → *youngest*."
      },
      {
       "a": [
        "young"
       ],
       "why": "«Самый младший» — нужна форма с -est: *youngest*."
      }
     ],
     "pick": {
      "2": "*the* — на месте: перед «самым» нужен the. Ошибка в другом слове."
     },
     "retry": {
      "s": "This is the more beautiful park in the city.",
      "bad": 3,
      "fix": [
       "most"
      ],
      "opts": [
       "most",
       "much",
       "many"
      ],
      "why": "«Самый» в городе (the … in the city): *the most beautiful*.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "*much* — «много», не «самый». Нужно *the most beautiful*."
       },
       {
        "a": [
         "many"
        ],
        "why": "*many* — «много», не «самый». Нужно *the most beautiful*."
       }
      ],
      "pick": {
       "2": "*the* — на месте: перед «самым» нужен the. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни и напиши",
   "say": "Напиши предложение целиком.",
   "hint": "Двое — -er / more + than. «Самый» — the -est / the most + of / in.",
   "items": [
    {
     "src": "Emma is 150 cm tall. Ben is 160 cm tall.",
     "task": "Сравни их. Начни с *Ben* (tall).",
     "answers": [
      "Ben is taller than Emma."
     ],
     "why": "Бен выше Эммы: *taller than*.",
     "wrong": [
      {
       "a": [
        "Ben is more tall than Emma."
       ],
       "why": "tall — короткое слово: *taller*, без more."
      },
      {
       "a": [
        "Ben is the tallest than Emma.",
        "Ben is tallest than Emma."
       ],
       "why": "Сравниваем двух: *taller than*, а не «самый»."
      }
     ],
     "other": "Сравниваем двух — короткое слово + -er + than.",
     "retry": {
      "src": "The Volga is 3,530 km long. The Thames is 346 km long.",
      "task": "Сравни их. Начни с *The Volga* (long).",
      "answers": [
       "The Volga is longer than the Thames.",
       "The Volga is longer than the river Thames."
      ],
      "why": "Волга длиннее Темзы: *longer than*.",
      "wrong": [
       {
        "a": [
         "The Volga is more long than the Thames."
        ],
        "why": "long — короткое слово: *longer*, без more."
       },
       {
        "a": [
         "The Volga is the longest than the Thames.",
         "The Volga is longest than the Thames."
        ],
        "why": "Сравниваем двух: *longer than*, а не «самый»."
       }
      ],
      "other": "Сравниваем двух — короткое слово + -er + than."
     }
    },
    {
     "src": "The red dress costs £40. The blue dress costs £25.",
     "task": "Сравни их. Начни с *The red dress* (expensive).",
     "answers": [
      "The red dress is more expensive than the blue dress.",
      "The red dress is more expensive than the blue one."
     ],
     "why": "Красное платье дороже: *more expensive than*.",
     "wrong": [
      {
       "a": [
        "The red dress is expensiver than the blue dress.",
        "The red dress is expensiver than the blue one."
       ],
       "why": "expensive — длинное слово: *more expensive*."
      },
      {
       "a": [
        "The red dress is the most expensive than the blue dress.",
        "The red dress is the most expensive than the blue one."
       ],
       "why": "Сравниваем двух: *more … than*, а не «самый»."
      }
     ],
     "other": "Сравниваем двух — длинное слово: more + than.",
     "retry": {
      "src": "Ann: «History is very interesting. Maths is not so interesting.»",
      "task": "Сравни предметы. Начни с *History* (interesting).",
      "answers": [
       "History is more interesting than Maths."
      ],
      "why": "История интереснее: *more interesting than*.",
      "wrong": [
       {
        "a": [
         "History is interestinger than Maths."
        ],
        "why": "interesting — длинное слово: *more interesting*."
       },
       {
        "a": [
         "History is the most interesting than Maths."
        ],
        "why": "Сравниваем двух: *more … than*, а не «самый»."
       }
      ],
      "other": "Сравниваем двух — длинное слово: more + than."
     }
    },
    {
     "src": "June: +20°C. July: +25°C. August: +22°C.",
     "task": "Какой месяц самый тёплый? Начни с *July* (warm) и закончи словами *of the three*.",
     "answers": [
      "July is the warmest month of the three.",
      "July is the warmest of the three."
     ],
     "why": "Июль — самый тёплый из трёх: *the warmest … of the three*.",
     "wrong": [
      {
       "a": [
        "July is warmest month of the three.",
        "July is warmest of the three."
       ],
       "why": "Перед «самым» нужен *the*: July is *the warmest*…"
      },
      {
       "a": [
        "July is the most warm month of the three.",
        "July is the most warm of the three."
       ],
       "why": "warm — короткое слово: *the warmest*, без most."
      },
      {
       "a": [
        "July is warmer month of the three.",
        "July is the warmer month of the three.",
        "July is the warmer of the three."
       ],
       "why": "Из трёх выбираем одного — «самый»: *the warmest*."
      }
     ],
     "other": "«Самый» из трёх — the + -est + of the three.",
     "retry": {
      "src": "Tom is 12. Sam is 10. Leo is 11.",
      "task": "Кто самый старший? Начни с *Tom* (old) и закончи словами *of the three*.",
      "answers": [
       "Tom is the oldest of the three.",
       "Tom is the oldest boy of the three."
      ],
      "why": "Том — самый старший из трёх: *the oldest of the three*.",
      "wrong": [
       {
        "a": [
         "Tom is oldest of the three.",
         "Tom is oldest boy of the three."
        ],
        "why": "Перед «самым» нужен *the*: Tom is *the oldest*…"
       },
       {
        "a": [
         "Tom is the most old of the three."
        ],
        "why": "old — короткое слово: *the oldest*, без most."
       },
       {
        "a": [
         "Tom is older of the three.",
         "Tom is the older of the three."
        ],
        "why": "Из трёх выбираем одного — «самый»: *the oldest*."
       }
      ],
      "other": "«Самый» из трёх — the + -est + of the three."
     }
    },
    {
     "src": "This place is very beautiful.",
     "task": "Скажи, что это самое красивое место в городе. Начни с *This is* (beautiful) и закончи словами *in our town*.",
     "answers": [
      "This is the most beautiful place in our town."
     ],
     "why": "«Самое красивое место в городе»: *the most beautiful … in our town*.",
     "wrong": [
      {
       "a": [
        "This is most beautiful place in our town."
       ],
       "why": "Перед «самым» нужен *the*: This is *the most beautiful*…"
      },
      {
       "a": [
        "This is the beautifulest place in our town."
       ],
       "why": "beautiful — длинное слово: *the most beautiful*."
      },
      {
       "a": [
        "This is the more beautiful place in our town."
       ],
       "why": "*more* — для двух с than. «Самое» — *the most*."
      }
     ],
     "other": "«Самый» + длинное слово — the most.",
     "retry": {
      "src": "This game is very popular.",
      "task": "Скажи, что это самая популярная игра в классе. Начни с *This is* (popular) и закончи словами *in our class*.",
      "answers": [
       "This is the most popular game in our class."
      ],
      "why": "«Самая популярная игра в классе»: *the most popular … in our class*.",
      "wrong": [
       {
        "a": [
         "This is most popular game in our class."
        ],
        "why": "Перед «самым» нужен *the*: This is *the most popular*…"
       },
       {
        "a": [
         "This is the popularest game in our class."
        ],
        "why": "popular — длинное слово: *the most popular*."
       },
       {
        "a": [
         "This is the more popular game in our class."
        ],
        "why": "*more* — для двух с than. «Самая» — *the most*."
       }
      ],
      "other": "«Самый» + длинное слово — the most."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Короткие слова — -er / -est, длинные — more / most. Одна форма построена неправильно.",
   "items": [
    {
     "q": "Три формы построены верно. Какая лишняя — с ошибкой?",
     "cards": [
      {
       "t": "taller",
       "why": "tall — короткое слово: taller. Верно."
      },
      {
       "t": "more beautiful",
       "why": "beautiful — длинное слово: more beautiful. Верно."
      },
      {
       "t": "the coldest",
       "why": "cold — короткое слово: the coldest. Верно."
      },
      {
       "t": "more long",
       "why": "long — короткое слово, нужно *longer*, а не more long. Это ошибка — лишнее.",
       "ok": true
      }
     ],
     "why": "Короткие слова — -er / -est, длинные — more / most. more long — ошибка (longer).",
     "retry": {
      "q": "Три формы построены верно. Какая лишняя — с ошибкой?",
      "cards": [
       {
        "t": "warmer",
        "why": "warm — короткое слово: warmer. Верно."
       },
       {
        "t": "the most expensive",
        "why": "expensive — длинное слово: the most expensive. Верно."
       },
       {
        "t": "interestinger",
        "why": "interesting — длинное слово, нужно *more interesting*. Это ошибка — лишнее.",
        "ok": true
       },
       {
        "t": "the oldest",
        "why": "old — короткое слово: the oldest. Верно."
       }
      ],
      "why": "Короткие слова — -er / -est, длинные — more / most. interestinger — ошибка (more interesting)."
     }
    }
   ]
  }
 ]
};
