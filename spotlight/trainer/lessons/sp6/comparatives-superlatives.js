/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-comparatives-superlatives",
 "grade": 6,
 "group": "10+",
 "module": "Module 8 · Rules & regulations",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: taller than, the tallest",
 "video": "10+/10+/Comparatives superlatives Places in town/17.04 Webinar_10-12_Comparatives superlatives Places in town.mp4",
 "memo": {
  "rule": "Сравниваем *двоих* — сравнительная степень + *than* («чем»). Выбираем *самого-самого* из трёх и больше — превосходная степень с *the*. Короткие слова получают окончание, длинные — слово *more / the most*.",
  "table": {
   "head": [
    "",
    "Короткие\nслова",
    "Длинные\nслова"
   ],
   "rows": [
    [
     "Двое",
     "tall{o:er} {p:than}\nвыше, чем",
     "{b:more} famous {p:than}\nизвестнее, чем"
    ],
    [
     "Самый",
     "{b:the} tall{o:est}\nсамый высокий",
     "{b:the most} famous\nсамый известный"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как говорим в предложении",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Двое:\n+ {p:than}",
      "The Shard is tall{o:er} {p:than} Big Ben.\nШард выше, чем Биг-Бен."
     ],
     [
      "Самый где:\n+ {g:in}",
      "Baikal is {b:the} deep{o:est} lake {g:in} the world.\nБайкал — самое глубокое озеро в мире."
     ],
     [
      "Самый из кого:\n+ {g:of}",
      "Kate is {b:the} young{o:est} {g:of} the three sisters.\nКейт — самая младшая из трёх сестёр."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This T-shirt is more cheap than that one.",
    "good": "This T-shirt is cheaper than that one.",
    "why": "Короткое слово — окончание *-er*, без more."
   },
   {
    "bad": "The museum is interestinger than the zoo.",
    "good": "The museum is more interesting than the zoo.",
    "why": "Длинное слово — *more*, без -er."
   },
   {
    "bad": "It's the tallest building of the city.",
    "good": "It's the tallest building in the city.",
    "why": "Самый *где* (в городе) — *in*."
   }
  ],
  "remember": "Сравниваешь двоих — не забудь {p:than}. Говоришь «самый» — не забудь {b:the}. *more* и *-er* вместе не бывают!",
  "note": "Короткие — в один слог: tall, old, cold, fast. Длинные — в два слога и больше: famous, modern, expensive, beautiful. Особые случаи — big → bigger, happy → happier, good → better — в других уроках.",
  "examples": [
   {
    "en": "A cheetah is faster than a horse.",
    "ru": "Гепард быстрее лошади."
   },
   {
    "en": "The new shopping centre is more modern than the old market.",
    "ru": "Новый торговый центр современнее старого рынка."
   },
   {
    "en": "The Volga is the longest river in Europe.",
    "ru": "Волга — самая длинная река в Европе."
   },
   {
    "en": "This is the most popular café in our town.",
    "ru": "Это самое популярное кафе в нашем городе."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-er или more?",
   "say": "Разложи прилагательные по столбикам.",
   "hint": "Короткие слова (один слог) получают *-er*: old → older. Длинные (два слога и больше) — со словом *more*: more expensive.",
   "items": [
    {
     "cols": [
      "+ -er (older)",
      "more … (more famous)"
     ],
     "why": "Короткие: tall → taller. Длинные: beautiful → more beautiful.",
     "cards": [
      {
       "t": "tall",
       "c": 0,
       "why": "*tall* — короткое: taller."
      },
      {
       "t": "expensive",
       "c": 1,
       "why": "*expensive* — длинное: more expensive."
      },
      {
       "t": "cold",
       "c": 0,
       "why": "*cold* — короткое: colder."
      },
      {
       "t": "interesting",
       "c": 1,
       "why": "*interesting* — длинное: more interesting."
      },
      {
       "t": "cheap",
       "c": 0,
       "why": "*cheap* — короткое: cheaper."
      },
      {
       "t": "beautiful",
       "c": 1,
       "why": "*beautiful* — длинное: more beautiful."
      }
     ],
     "retry": {
      "cols": [
       "+ -er (older)",
       "more … (more famous)"
      ],
      "why": "Короткие: fast → faster. Длинные: dangerous → more dangerous.",
      "cards": [
       {
        "t": "fast",
        "c": 0,
        "why": "*fast* — короткое: faster."
       },
       {
        "t": "dangerous",
        "c": 1,
        "why": "*dangerous* — длинное: more dangerous."
       },
       {
        "t": "long",
        "c": 0,
        "why": "*long* — короткое: longer."
       },
       {
        "t": "popular",
        "c": 1,
        "why": "*popular* — длинное: more popular."
       },
       {
        "t": "high",
        "c": 0,
        "why": "*high* — короткое: higher."
       },
       {
        "t": "exciting",
        "c": 1,
        "why": "*exciting* — длинное: more exciting."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Двое — *-er / more* + *than*. Самый — *the -est / the most*. Самый где — *in*, самый из кого — *of*.",
   "items": [
    {
     "q": "The Shard is ___ Big Ben.",
     "opts": [
      {
       "t": "taller than",
       "why": "Сравниваем двоих, tall — короткое: *taller than*.",
       "ok": true
      },
      {
       "t": "more tall than",
       "why": "tall — короткое слово, more с ним не нужен: *taller than*."
      },
      {
       "t": "the tallest",
       "why": "Сравниваем только двоих — нужна сравнительная степень: *taller than*."
      }
     ],
     "retry": {
      "q": "Moscow is ___ St Petersburg.",
      "opts": [
       {
        "t": "older than",
        "why": "Сравниваем двоих, old — короткое: *older than*.",
        "ok": true
       },
       {
        "t": "more old than",
        "why": "old — короткое слово, more с ним не нужен: *older than*."
       },
       {
        "t": "the oldest",
        "why": "Сравниваем только двоих — нужна сравнительная степень: *older than*."
       }
      ]
     }
    },
    {
     "q": "A plane ticket is ___ a train ticket.",
     "opts": [
      {
       "t": "more expensive than",
       "why": "expensive — длинное слово: *more expensive than*.",
       "ok": true
      },
      {
       "t": "expensiver than",
       "why": "К длинным словам -er не добавляют: *more expensive*."
      },
      {
       "t": "more expensiver than",
       "why": "*more* и *-er* вместе не бывают: *more expensive*."
      }
     ],
     "retry": {
      "q": "For me, History is ___ Maths.",
      "opts": [
       {
        "t": "more interesting than",
        "why": "interesting — длинное слово: *more interesting than*.",
        "ok": true
       },
       {
        "t": "interestinger than",
        "why": "К длинным словам -er не добавляют: *more interesting*."
       },
       {
        "t": "more interestinger than",
        "why": "*more* и *-er* вместе не бывают: *more interesting*."
       }
      ]
     }
    },
    {
     "q": "Baikal is the deepest lake ___ the world.",
     "opts": [
      {
       "t": "in",
       "why": "Самый *где* — в мире: *in* the world.",
       "ok": true
      },
      {
       "t": "of",
       "why": "*of* — «из» (the youngest of the three). Здесь «в мире» — *in*."
      },
      {
       "t": "than",
       "why": "*than* — для сравнения двоих. С the deepest — *in* the world."
      }
     ],
     "retry": {
      "q": "Ben is the fastest ___ all the boys in our class.",
      "opts": [
       {
        "t": "of",
        "why": "Самый *из кого* — из всех мальчиков: *of* all the boys.",
        "ok": true
       },
       {
        "t": "in",
        "why": "Здесь «из всех мальчиков» — *of* all the boys. in — «в каком месте»."
       },
       {
        "t": "than",
        "why": "*than* — для сравнения двоих. С the fastest — *of* all the boys."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «самых-самых»",
   "hint": "Превосходная степень — это *the* + слово на *-est* или *the most* + слово. Отмечай само прилагательное.",
   "items": [
    {
     "text": "Our town has got two cinemas. The Star is older than the Odeon, but the Odeon is more modern. The café in the park is the cheapest in town, and the museum is the most interesting place for tourists. The highest building is the TV tower.",
     "ok": [
      26,
      35,
      40
     ],
     "notes": {
      "9": "*older* — сравниваем двоих (older than the Odeon), это не «самый».",
      "18": "*more modern* — сравниваем два кинотеатра, это не «самый».",
      "26": "*the cheapest* — самое дешёвое.",
      "35": "*the most interesting* — самое интересное.",
      "34": "*most* — только помощник. Отмечаем само прилагательное: interesting.",
      "40": "*the highest* — самое высокое."
     },
     "task": "Нажми на все прилагательные, которые значат «самый».",
     "why": "the cheapest, the most interesting, the highest — превосходная степень. older и more modern — сравнение двоих.",
     "retry": {
      "text": "My cousins Tom and Mark are twins, but Tom is taller than Mark. Their sister Kate is the youngest of the three. She is the most famous person in their family: she is the fastest runner in her school! Mark is more careful than Tom.",
      "ok": [
       18,
       26,
       34
      ],
      "notes": {
       "10": "*taller* — сравниваем двоих (taller than Mark), это не «самый».",
       "42": "*more careful* — сравниваем двоих (than Tom), это не «самый».",
       "18": "*the youngest* — самая младшая.",
       "26": "*the most famous* — самая известная.",
       "25": "*most* — только помощник. Отмечаем само прилагательное: famous.",
       "34": "*the fastest* — самая быстрая."
      },
      "task": "Нажми на все прилагательные, которые значат «самый».",
      "why": "the youngest, the most famous, the fastest — превосходная степень. taller и more careful — сравнение двоих."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Поставь слово в скобках в нужную форму. Пиши все слова, которые нужны (more, the most, the).",
   "hint": "Есть *than* — сравниваем двоих: -er / more. Есть *the … in / of* — самый: the -est / the most.",
   "items": [
    {
     "q": "A cheetah is ___ (fast) than a horse.",
     "answers": [
      "faster"
     ],
     "why": "Двое + than, fast — короткое: *faster*.",
     "wrong": [
      {
       "a": [
        "more fast"
       ],
       "why": "fast — короткое слово: *faster*, без more."
      },
      {
       "a": [
        "fastest",
        "the fastest"
       ],
       "why": "После пропуска *than* — сравниваем двоих: *faster*."
      }
     ],
     "other": "После пропуска стоит than. Сколько сравниваем?",
     "retry": {
      "q": "In winter, Moscow is ___ (cold) than London.",
      "answers": [
       "colder"
      ],
      "why": "Двое + than, cold — короткое: *colder*.",
      "wrong": [
       {
        "a": [
         "more cold"
        ],
        "why": "cold — короткое слово: *colder*, без more."
       },
       {
        "a": [
         "coldest",
         "the coldest"
        ],
        "why": "После пропуска *than* — сравниваем двоих: *colder*."
       }
      ],
      "other": "После пропуска стоит than. Сколько сравниваем?"
     }
    },
    {
     "q": "This sofa is ___ (comfortable) than that armchair.",
     "answers": [
      "more comfortable"
     ],
     "why": "Двое + than, comfortable — длинное: *more comfortable*.",
     "wrong": [
      {
       "a": [
        "comfortabler"
       ],
       "why": "К длинным словам -er не добавляют: *more comfortable*."
      },
      {
       "a": [
        "comfortable"
       ],
       "why": "Есть than — нужна сравнительная степень: *more comfortable*."
      }
     ],
     "other": "Слово длинное — что ставим перед ним?",
     "retry": {
      "q": "Motorbikes are ___ (dangerous) than bikes.",
      "answers": [
       "more dangerous"
      ],
      "why": "Двое + than, dangerous — длинное: *more dangerous*.",
      "wrong": [
       {
        "a": [
         "dangerouser"
        ],
        "why": "К длинным словам -er не добавляют: *more dangerous*."
       },
       {
        "a": [
         "dangerous"
        ],
        "why": "Есть than — нужна сравнительная степень: *more dangerous*."
       }
      ],
      "other": "Слово длинное — что ставим перед ним?"
     }
    },
    {
     "q": "Mount Elbrus is ___ (high) mountain in Europe.",
     "answers": [
      "the highest"
     ],
     "why": "Самая высокая в Европе: *the highest*.",
     "wrong": [
      {
       "a": [
        "highest"
       ],
       "why": "Перед превосходной степенью нужен *the*: the highest."
      },
      {
       "a": [
        "higher",
        "the higher"
       ],
       "why": "Это «самая» гора в Европе, а не сравнение двоих: *the highest*."
      },
      {
       "a": [
        "the most high"
       ],
       "why": "high — короткое слово: *the highest*, без most."
      }
     ],
     "other": "Самая во всей Европе — не забудь the.",
     "retry": {
      "q": "The Volga is ___ (long) river in Europe.",
      "answers": [
       "the longest"
      ],
      "why": "Самая длинная в Европе: *the longest*.",
      "wrong": [
       {
        "a": [
         "longest"
        ],
        "why": "Перед превосходной степенью нужен *the*: the longest."
       },
       {
        "a": [
         "longer",
         "the longer"
        ],
        "why": "Это «самая» река в Европе, а не сравнение двоих: *the longest*."
       },
       {
        "a": [
         "the most long"
        ],
        "why": "long — короткое слово: *the longest*, без most."
       }
      ],
      "other": "Самая во всей Европе — не забудь the."
     }
    },
    {
     "q": "The Hermitage is one of ___ (famous) museums in the world.",
     "answers": [
      "the most famous"
     ],
     "why": "Самый известный, famous — длинное: *the most famous*.",
     "wrong": [
      {
       "a": [
        "the famousest",
        "famousest"
       ],
       "why": "К длинным словам -est не добавляют: *the most famous*."
      },
      {
       "a": [
        "most famous"
       ],
       "why": "Перед most нужен *the*: the most famous."
      },
      {
       "a": [
        "more famous"
       ],
       "why": "Это «самые» в мире, а не сравнение двоих: *the most famous*."
      }
     ],
     "other": "Самые в мире + длинное слово.",
     "retry": {
      "q": "Football is ___ (popular) sport in our school.",
      "answers": [
       "the most popular"
      ],
      "why": "Самый популярный, popular — длинное: *the most popular*.",
      "wrong": [
       {
        "a": [
         "the popularest",
         "popularest"
        ],
        "why": "К длинным словам -est не добавляют: *the most popular*."
       },
       {
        "a": [
         "most popular"
        ],
        "why": "Перед most нужен *the*: the most popular."
       },
       {
        "a": [
         "more popular"
        ],
        "why": "Это «самый» в школе, а не сравнение двоих: *the most popular*."
       }
      ],
      "other": "Самый в школе + длинное слово."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Куда пойдём?",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "Двое — -er / more + than. Самый — the -est / the most. Короткие слова — с окончанием, длинные — с more / most.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Суббота. Эмма и Джек выбирают, куда пойти в городе.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go to the cinema! The new film is ___ than the book.",
       "opts": [
        {
         "t": "more exciting",
         "why": "exciting — длинное слово: *more exciting* than.",
         "ok": true
        },
        {
         "t": "excitinger",
         "why": "К длинным словам -er не добавляют: *more exciting*."
        },
        {
         "t": "the most exciting",
         "why": "Есть than — сравниваем двоих (фильм и книгу): *more exciting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But tickets are expensive. The park is ___!",
       "opts": [
        {
         "t": "cheaper",
         "why": "Сравниваем кино и парк, cheap — короткое: *cheaper*.",
         "ok": true
        },
        {
         "t": "more cheap",
         "why": "cheap — короткое слово: *cheaper*, без more."
        },
        {
         "t": "cheapest",
         "why": "Сравниваем только два места — нужна сравнительная степень: *cheaper*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hmm. What about the museum? It's ___ place in town!",
       "opts": [
        {
         "t": "the most interesting",
         "why": "«Самое интересное место в городе»: *the most interesting*.",
         "ok": true
        },
        {
         "t": "the interestingest",
         "why": "К длинным словам -est не добавляют: *the most interesting*."
        },
        {
         "t": "more interesting",
         "why": "«Самое» в городе — превосходная степень: *the most interesting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK! And after that, let's go up the TV tower. It's ___ building in our town.",
       "opts": [
        {
         "t": "the tallest",
         "why": "Самое высокое здание: *the tallest*.",
         "ok": true
        },
        {
         "t": "taller",
         "why": "«Самое» в городе — превосходная степень: *the tallest*."
        },
        {
         "t": "the most tall",
         "why": "tall — короткое слово: *the tallest*, без most."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! The view from the top is ___ than from the bridge.",
       "opts": [
        {
         "t": "more beautiful",
         "why": "beautiful — длинное слово, сравниваем двоих: *more beautiful* than.",
         "ok": true
        },
        {
         "t": "beautifuller",
         "why": "К длинным словам -er не добавляют: *more beautiful*."
        }
       ]
      }
     ],
     "why": "Двое: -er / more + than. Самый: the -est / the most.",
     "retry": {
      "names": [
       "Lucy",
       "Steve"
      ],
      "scene": "Люси и Стив выбирают, где отпраздновать день рождения Стива.",
      "lines": [
       {
        "who": 0,
        "t": "What about the pizza café? It's ___ than the burger bar.",
        "opts": [
         {
          "t": "cheaper",
          "why": "Сравниваем два кафе, cheap — короткое: *cheaper*.",
          "ok": true
         },
         {
          "t": "more cheap",
          "why": "cheap — короткое слово: *cheaper*, без more."
         },
         {
          "t": "the cheapest",
          "why": "Есть than — сравниваем двоих: *cheaper*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but my friends say the burger bar is ___ than the café.",
        "opts": [
         {
          "t": "more popular",
          "why": "Сравниваем два кафе, popular — длинное слово: *more popular* than.",
          "ok": true
         },
         {
          "t": "popularer",
          "why": "К длинным словам -er не добавляют: *more popular*."
         },
         {
          "t": "the most popular",
          "why": "Есть than — сравниваем два кафе: *more popular*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Or the bowling centre? It's ___ place in town!",
        "opts": [
         {
          "t": "the most exciting",
          "why": "«Самое захватывающее место в городе»: *the most exciting*.",
          "ok": true
         },
         {
          "t": "the excitingest",
          "why": "К длинным словам -est не добавляют: *the most exciting*."
         },
         {
          "t": "more exciting",
          "why": "«Самое» в городе — превосходная степень: *the most exciting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea! It's open ___ than the café, too.",
        "opts": [
         {
          "t": "longer",
          "why": "Сравниваем двоих, long — короткое: *longer*.",
          "ok": true
         },
         {
          "t": "more long",
          "why": "long — короткое слово: *longer*, без more."
         },
         {
          "t": "the longest",
          "why": "Есть than — сравниваем двоих: *longer*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Super! Your party will be ___ party of the year!",
        "opts": [
         {
          "t": "the coolest",
          "why": "«Самая классная вечеринка года»: cool — короткое, *the coolest*.",
          "ok": true
         },
         {
          "t": "the most cool",
          "why": "cool — короткое слово: *the coolest*, без most."
         },
         {
          "t": "cooler",
          "why": "«Самая» за год — превосходная степень: *the coolest*."
         }
        ]
       }
      ],
      "why": "Двое: -er / more + than. Самый: the -est / the most."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини слово и «самого-самого»",
   "hint": "Короткое слово — *the* + *-est*. Длинное — *the most* + слово.",
   "items": [
    {
     "pairs": [
      {
       "l": "old",
       "r": "the oldest",
       "why": "old — короткое: *the oldest*."
      },
      {
       "l": "popular",
       "r": "the most popular",
       "why": "popular — длинное: *the most popular*."
      },
      {
       "l": "small",
       "r": "the smallest",
       "why": "small — короткое: *the smallest*."
      },
      {
       "l": "dangerous",
       "r": "the most dangerous",
       "why": "dangerous — длинное: *the most dangerous*."
      },
      {
       "l": "deep",
       "r": "the deepest",
       "why": "deep — короткое: *the deepest*."
      },
      {
       "l": "expensive",
       "r": "the most expensive",
       "why": "expensive — длинное: *the most expensive*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "young",
        "r": "the youngest",
        "why": "young — короткое: *the youngest*."
       },
       {
        "l": "beautiful",
        "r": "the most beautiful",
        "why": "beautiful — длинное: *the most beautiful*."
       },
       {
        "l": "short",
        "r": "the shortest",
        "why": "short — короткое: *the shortest*."
       },
       {
        "l": "interesting",
        "r": "the most interesting",
        "why": "interesting — длинное: *the most interesting*."
       },
       {
        "l": "cold",
        "r": "the coldest",
        "why": "cold — короткое: *the coldest*."
       },
       {
        "l": "comfortable",
        "r": "the most comfortable",
        "why": "comfortable — длинное: *the most comfortable*."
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
   "hint": "Двое: … + -er / more + *than* + с кем. Самый: *the* -est / *the most* + кто + *in* / *of* …",
   "items": [
    {
     "ru": "Антарктида — самый холодный материк на Земле.",
     "words": [
      "Antarctica",
      "is",
      "the",
      "coldest",
      "continent",
      "on",
      "Earth"
     ],
     "extra": [
      "more"
     ],
     "answer": "Antarctica is the coldest continent on Earth.",
     "why": "the + cold*est*: короткое слово, more не нужен.",
     "wrong": [
      {
       "a": "Antarctica is the continent coldest on Earth",
       "why": "Прилагательное стоит перед существительным: the coldest continent."
      }
     ],
     "extraWhy": {
      "more": "cold — короткое слово: *the coldest*, без more."
     },
     "other": "the + прилагательное + существительное.",
     "retry": {
      "ru": "Байкал — самое глубокое озеро в мире.",
      "words": [
       "Baikal",
       "is",
       "the",
       "deepest",
       "lake",
       "in",
       "the",
       "world"
      ],
      "extra": [
       "most"
      ],
      "answer": "Baikal is the deepest lake in the world.",
      "why": "the + deep*est*: короткое слово, most не нужен.",
      "wrong": [
       {
        "a": "Baikal is the lake deepest in the world",
        "why": "Прилагательное стоит перед существительным: the deepest lake."
       }
      ],
      "extraWhy": {
       "most": "deep — короткое слово: *the deepest*, без most."
      },
      "other": "the + прилагательное + существительное."
     }
    },
    {
     "ru": "Мой новый телефон современнее, чем старый.",
     "words": [
      "my",
      "new",
      "phone",
      "is",
      "more",
      "modern",
      "than",
      "the",
      "old",
      "one"
     ],
     "extra": [
      "that"
     ],
     "answer": "My new phone is more modern than the old one.",
     "why": "more modern + *than*: сравниваем два телефона.",
     "wrong": [
      {
       "a": "my new phone is modern more than the old one",
       "why": "*more* стоит перед прилагательным: more modern."
      }
     ],
     "extraWhy": {
      "that": "«Чем» при сравнении — *than*, а не that."
     },
     "other": "Кто + is + more + прилагательное + than …",
     "retry": {
      "ru": "Этот парк красивее, чем наш сад.",
      "words": [
       "this",
       "park",
       "is",
       "more",
       "beautiful",
       "than",
       "our",
       "garden"
      ],
      "extra": [
       "that"
      ],
      "answer": "This park is more beautiful than our garden.",
      "why": "more beautiful + *than*: сравниваем двоих.",
      "wrong": [
       {
        "a": "this park is beautiful more than our garden",
        "why": "*more* стоит перед прилагательным: more beautiful."
       }
      ],
      "extraWhy": {
       "that": "«Чем» при сравнении — *than*, а не that."
      },
      "other": "Что + is + more + прилагательное + than …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Короткие — -er / the -est, длинные — more / the most. Не путай: двое — than, самый — the.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My brother is younger than me.",
       "ok": true,
       "why": "Здесь всё верно: young — короткое, younger than.",
       "brief": "younger than."
      },
      {
       "s": "This is the most cheap shop in town.",
       "ok": false,
       "why": "cheap — короткое: This is *the cheapest* shop in town.",
       "brief": "the cheapest."
      },
      {
       "s": "Tigers are more dangerous than cats.",
       "ok": true,
       "why": "Здесь всё верно: dangerous — длинное, more dangerous than.",
       "brief": "more dangerous than."
      },
      {
       "s": "Kate is the tallest girl of our class.",
       "ok": false,
       "why": "Самая *где* — в классе: the tallest girl *in* our class.",
       "brief": "in our class."
      },
      {
       "s": "The museum is more older than the library.",
       "ok": false,
       "why": "*more* и *-er* вместе не бывают: The museum is *older* than the library.",
       "brief": "older, без more."
      }
     ],
     "why": "Короткие: -er / the -est; длинные: more / the most; двое — than, самый где — in.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "A train is faster than a bus.",
        "ok": true,
        "why": "Здесь всё верно: fast — короткое, faster than.",
        "brief": "faster than."
       },
       {
        "s": "This is the beautifullest park in the city.",
        "ok": false,
        "why": "beautiful — длинное: This is *the most beautiful* park in the city.",
        "brief": "the most beautiful."
       },
       {
        "s": "Ann is the oldest of the four children.",
        "ok": true,
        "why": "Здесь всё верно: самая *из кого* — of the four children.",
        "brief": "the oldest of."
       },
       {
        "s": "London is more expensive that Moscow.",
        "ok": false,
        "why": "«Чем» — *than*: London is more expensive *than* Moscow.",
        "brief": "than, а не that."
       },
       {
        "s": "My bag is more light than yours.",
        "ok": false,
        "why": "light — короткое: My bag is *lighter* than yours.",
        "brief": "lighter."
       }
      ],
      "why": "Короткие: -er / the -est; длинные: more / the most; двое — than."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни сам",
   "say": "Напиши одно предложение-сравнение по подсказке.",
   "hint": "Двое — *-er / more … than*. Самый — *the -est / the most … in / of*.",
   "items": [
    {
     "src": "The Shard: 310 m. Big Ben: 96 m. (tall)",
     "task": "Начни с The Shard is …",
     "answers": [
      "The Shard is taller than Big Ben."
     ],
     "why": "Сравниваем двоих: *taller than*.",
     "wrong": [
      {
       "a": [
        "The Shard is more tall than Big Ben."
       ],
       "why": "tall — короткое слово: *taller*, без more."
      },
      {
       "a": [
        "The Shard is taller that Big Ben."
       ],
       "why": "«Чем» — *than*, а не that."
      }
     ],
     "other": "The Shard is …er than …",
     "retry": {
      "src": "A horse: 70 km/h. A cheetah: 110 km/h. (fast)",
      "task": "Начни с A cheetah is …",
      "answers": [
       "A cheetah is faster than a horse."
      ],
      "why": "Сравниваем двоих: *faster than*.",
      "wrong": [
       {
        "a": [
         "A cheetah is more fast than a horse."
        ],
        "why": "fast — короткое слово: *faster*, без more."
       },
       {
        "a": [
         "A cheetah is faster that a horse."
        ],
        "why": "«Чем» — *than*, а не that."
       }
      ],
      "other": "A cheetah is …er than …"
     }
    },
    {
     "src": "Three hotels: the Park — £50, the Royal — £90, the Palace — £300. (expensive)",
     "task": "Начни с The Palace is …",
     "answers": [
      "The Palace is the most expensive hotel.",
      "The Palace is the most expensive.",
      "The Palace is the most expensive of the three hotels.",
      "The Palace is the most expensive of the three.",
      "The Palace is the most expensive hotel of the three."
     ],
     "why": "Из трёх — самый: *the most expensive*.",
     "wrong": [
      {
       "a": [
        "The Palace is the expensivest hotel.",
        "The Palace is the expensivest."
       ],
       "why": "expensive — длинное: *the most expensive*."
      },
      {
       "a": [
        "The Palace is more expensive.",
        "The Palace is most expensive."
       ],
       "why": "Из трёх выбираем самый: *the most expensive*."
      }
     ],
     "other": "The Palace is the most …",
     "retry": {
      "src": "Three museums: the Toy Museum — 300 visitors a day, the Science Museum — 900, the Art Museum — 2,000. (popular)",
      "task": "Начни с The Art Museum is …",
      "answers": [
       "The Art Museum is the most popular museum.",
       "The Art Museum is the most popular.",
       "The Art Museum is the most popular of the three museums.",
       "The Art Museum is the most popular of the three.",
       "The Art Museum is the most popular museum of the three."
      ],
      "why": "Из трёх — самый: *the most popular*.",
      "wrong": [
       {
        "a": [
         "The Art Museum is the popularest museum.",
         "The Art Museum is the popularest."
        ],
        "why": "popular — длинное: *the most popular*."
       },
       {
        "a": [
         "The Art Museum is more popular.",
         "The Art Museum is most popular."
        ],
        "why": "Из трёх выбираем самый: *the most popular*."
       }
      ],
      "other": "The Art Museum is the most …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "Проверь: короткое слово или длинное? Двое (than) или самый (the)? in или of?",
   "items": [
    {
     "s": "The river is deep than the lake.",
     "bad": 3,
     "fix": [
      "deeper"
     ],
     "why": "Есть *than* — сравниваем двоих: *deeper*.",
     "wrong": [
      {
       "a": [
        "more deep"
       ],
       "why": "deep — короткое слово: *deeper*, без more."
      },
      {
       "a": [
        "deepest"
       ],
       "why": "Есть than — сравниваем двоих: *deeper*, а не «самый»."
      }
     ],
     "pick": {
      "4": "*than* — верно: сравниваем двоих. Значит, прилагательное должно быть в сравнительной степени."
     },
     "retry": {
      "s": "My grandad is old than my grandma.",
      "bad": 3,
      "fix": [
       "older"
      ],
      "why": "Есть *than* — сравниваем двоих: *older*.",
      "wrong": [
       {
        "a": [
         "more old"
        ],
        "why": "old — короткое слово: *older*, без more."
       },
       {
        "a": [
         "oldest"
        ],
        "why": "Есть than — сравниваем двоих: *older*, а не «самый»."
       }
      ],
      "pick": {
       "4": "*than* — верно: сравниваем двоих. Значит, прилагательное должно быть в сравнительной степени."
      }
     }
    },
    {
     "s": "This is the interestingest book in the library.",
     "bad": 3,
     "fix": [
      "most interesting"
     ],
     "why": "interesting — длинное: the *most interesting*.",
     "wrong": [
      {
       "a": [
        "more interesting"
       ],
       "why": "С the и «в библиотеке» — самая: *most interesting*."
      }
     ],
     "pick": {
      "2": "*the* — верно: «самая». Ошибка в прилагательном."
     },
     "retry": {
      "s": "Rome is one of the beautifullest cities in the world.",
      "bad": 5,
      "fix": [
       "most beautiful"
      ],
      "why": "beautiful — длинное: the *most beautiful*.",
      "wrong": [
       {
        "a": [
         "more beautiful"
        ],
        "why": "С the и «в мире» — самый: *most beautiful*."
       }
      ],
      "pick": {
       "4": "*the* — верно: «самый». Ошибка в прилагательном."
      }
     }
    },
    {
     "s": "Peter is the youngest boy of the team.",
     "bad": 5,
     "fix": [
      "in"
     ],
     "why": "Самый *где* — в команде: *in* the team.",
     "wrong": [
      {
       "a": [
        "than"
       ],
       "why": "*than* — для сравнения двоих. С the youngest — *in* the team."
      }
     ],
     "pick": {
      "3": "*youngest* — верно. Ошибка в маленьком слове после boy."
     },
     "retry": {
      "s": "Our flat is the smallest of the building.",
      "bad": 5,
      "fix": [
       "in"
      ],
      "why": "Самая *где* — в доме: *in* the building.",
      "wrong": [
       {
        "a": [
         "than"
        ],
        "why": "*than* — для сравнения двоих. С the smallest — *in* the building."
       }
      ],
      "pick": {
       "4": "*smallest* — верно. Ошибка в маленьком слове после него."
      }
     }
    }
   ]
  }
 ]
};
