/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-comparatives-superlatives",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Comparatives & Superlatives",
 "title": "taller than, more famous, the tallest, the most famous",
 "video": "10+/10+/Comparatives superlatives Places in town/17.04 Webinar_10-12_Comparatives superlatives Places in town.mp4",
 "memo": {
  "rule": "Сравниваем *двоих* — форма на {o:-er} или {o:more} + {p:than}. Говорим «*самый*» из группы — {b:the} + {o:-est} или {b:the most}, а после — {p:in} или {p:of}. Короткие слова (один слог) берут -er / -est, длинные — more / the most.",
  "table": {
   "head": [
    "",
    "Сравниваем двоих",
    "Самый"
   ],
   "rows": [
    [
     "Короткое слово\n(tall, old, cheap)",
     "tall{o:er} {p:than}\nвыше, чем",
     "{b:the} tall{o:est}\nсамый высокий"
    ],
    [
     "Длинное слово\n(famous, important)",
     "{o:more} famous {p:than}\nизвестнее, чем",
     "{b:the most} famous\nсамый известный"
    ]
   ]
  },
  "tables": [
   {
    "title": "После «самый»: in или of?",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{p:in}",
      "место или группа:\nin our class, in the town, in the world",
      "the tallest {p:in} our class\nсамый высокий в нашем классе"
     ],
     [
      "{p:of}",
      "из скольких-то:\nof the three, of all, of my subjects",
      "the oldest {p:of} the three\nсамый старший из троих"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My sister is more old than me.",
    "good": "My sister is older than me.",
    "why": "*old* — короткое слово: *older*, без more."
   },
   {
    "bad": "Health is importanter than money.",
    "good": "Health is more important than money.",
    "why": "*important* — длинное слово: *more important*."
   },
   {
    "bad": "Kate is the tallest girl of our class.",
    "good": "Kate is the tallest girl in our class.",
    "why": "Класс — группа, место: *in*."
   }
  ],
  "remember": "Двое — {o:-er} / {o:more} + {p:than}. Самый — {b:the} + {o:-est} / {b:the most}, дальше {p:in} (где?) или {p:of} (из скольких?).",
  "note": "Один слог — -er / -est: tall, old, long, cheap, strict. Длинные слова — more / the most: famous, modern, useful, boring, expensive, interesting. Двусложные на -y (easy, happy) — особый случай, о нём отдельный урок.",
  "examples": [
   {
    "en": "My new school is older than my old one.",
    "ru": "Моя новая школа старше, чем прежняя."
   },
   {
    "en": "For me, History is more interesting than Geography.",
    "ru": "Для меня история интереснее географии."
   },
   {
    "en": "Mr Brown is the strictest teacher in our school.",
    "ru": "Мистер Браун — самый строгий учитель в нашей школе."
   },
   {
    "en": "A doctor has one of the most important jobs in the world.",
    "ru": "У врача одна из самых важных профессий в мире."
   },
   {
    "en": "Maths is the hardest of all my subjects.",
    "ru": "Математика — самый трудный из всех моих предметов."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-er или more?",
   "say": "Разложи слова: как они сравниваются?",
   "hint": "Посчитай слоги: один — *-er / -est*; длинное слово (famous, modern, useful) — *more / the most*.",
   "items": [
    {
     "cols": [
      "-er / the -est",
      "more / the most"
     ],
     "cards": [
      {
       "t": "strict",
       "c": 0,
       "why": "Один слог: *stricter*, *the strictest*."
      },
      {
       "t": "interesting",
       "c": 1,
       "why": "Длинное слово: *more interesting*, *the most interesting*."
      },
      {
       "t": "old",
       "c": 0,
       "why": "Один слог: *older*, *the oldest*."
      },
      {
       "t": "famous",
       "c": 1,
       "why": "Два слога: *more famous*, *the most famous*."
      },
      {
       "t": "short",
       "c": 0,
       "why": "Один слог: *shorter*, *the shortest*."
      },
      {
       "t": "useful",
       "c": 1,
       "why": "Два слога: *more useful*, *the most useful*."
      }
     ],
     "why": "Один слог — -er / the -est. Длинные слова (famous, modern, useful) — more / the most.",
     "retry": {
      "cols": [
       "-er / the -est",
       "more / the most"
      ],
      "cards": [
       {
        "t": "young",
        "c": 0,
        "why": "Один слог: *younger*, *the youngest*."
       },
       {
        "t": "popular",
        "c": 1,
        "why": "Длинное слово: *more popular*, *the most popular*."
       },
       {
        "t": "cheap",
        "c": 0,
        "why": "Один слог: *cheaper*, *the cheapest*."
       },
       {
        "t": "modern",
        "c": 1,
        "why": "Два слога: *more modern*, *the most modern*."
       },
       {
        "t": "long",
        "c": 0,
        "why": "Один слог: *longer*, *the longest*."
       },
       {
        "t": "expensive",
        "c": 1,
        "why": "Длинное слово: *more expensive*, *the most expensive*."
       }
      ],
      "why": "Один слог — -er / the -est. Длинные слова (famous, modern, useful) — more / the most."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Двое и *than* — *-er / more*. «Самый» — *the -est / the most*, дальше *in* (где?) или *of* (из скольких?).",
   "items": [
    {
     "q": "For me, Physics is ___ than Biology.",
     "opts": [
      {
       "t": "more difficult",
       "why": "Сравниваем два предмета, *difficult* — длинное слово: *more difficult than*.",
       "ok": true
      },
      {
       "t": "difficulter",
       "why": "*difficult* — длинное слово, -er к нему не добавляем: *more difficult*."
      },
      {
       "t": "the most difficult",
       "why": "*the most* — «самый» из группы. Тут сравниваем двоих (есть *than*): *more difficult*."
      }
     ],
     "retry": {
      "q": "A firefighter's job is ___ than an office job.",
      "opts": [
       {
        "t": "more dangerous",
        "why": "Сравниваем две работы, *dangerous* — длинное слово: *more dangerous than*.",
        "ok": true
       },
       {
        "t": "dangerouser",
        "why": "*dangerous* — длинное слово, -er к нему не добавляем: *more dangerous*."
       },
       {
        "t": "the most dangerous",
        "why": "*the most* — «самый» из группы. Тут сравниваем двоих (есть *than*): *more dangerous*."
       }
      ]
     }
    },
    {
     "q": "Mr Brown is the ___ teacher in our school.",
     "opts": [
      {
       "t": "strictest",
       "why": "«Самый» из всех учителей школы, *strict* — один слог: *the strictest*.",
       "ok": true
      },
      {
       "t": "stricter",
       "why": "*stricter* — «строже, чем» (двоих). Тут «самый строгий в школе»: *the strictest*."
      },
      {
       "t": "strict",
       "why": "После *the* и перед *in our school* нужна форма «самый»: *the strictest*."
      }
     ],
     "retry": {
      "q": "Ben is the ___ boy in our class.",
      "opts": [
       {
        "t": "tallest",
        "why": "«Самый» из всего класса, *tall* — один слог: *the tallest*.",
        "ok": true
       },
       {
        "t": "taller",
        "why": "*taller* — «выше, чем» (двоих). Тут «самый высокий в классе»: *the tallest*."
       },
       {
        "t": "tall",
        "why": "После *the* и перед *in our class* нужна форма «самый»: *the tallest*."
       }
      ]
     }
    },
    {
     "q": "Chess is the most popular club ___ the school.",
     "opts": [
      {
       "t": "in",
       "why": "После «самый» про место или группу — *in*: in the school.",
       "ok": true
      },
      {
       "t": "of",
       "why": "*of* — «из скольких-то» (of the three, of all). Школа — место: *in*."
      },
      {
       "t": "than",
       "why": "*than* — только когда сравниваем двоих. После «самый» — *in*."
      }
     ],
     "retry": {
      "q": "Maths is the hardest ___ all my subjects.",
      "opts": [
       {
        "t": "of",
        "why": "«Из всех моих предметов» — *of*: of all my subjects.",
        "ok": true
       },
       {
        "t": "in",
        "why": "*in* — про место или группу (in our class). «Из всех» — *of all*."
       },
       {
        "t": "than",
        "why": "*than* — только когда сравниваем двоих. После «самый» — *of all*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Слово дано в скобках. Пиши только пропущенное.",
   "hint": "Есть *than* — сравниваем двоих: *-er* или *more*. «Самый» — *-est* или *most*. Короткое слово — -er / -est, длинное — more / most.",
   "items": [
    {
     "q": "My sister's school is ___ (old) than mine.",
     "answers": [
      "older"
     ],
     "why": "Сравниваем две школы, *old* — один слог: *older than*.",
     "wrong": [
      {
       "a": [
        "more old"
       ],
       "why": "*old* — короткое слово: *older*, без more."
      },
      {
       "a": [
        "the oldest",
        "oldest"
       ],
       "why": "«Самый» тут не подходит — есть *than*, сравниваем двоих: *older*."
      }
     ],
     "other": "Двое, короткое слово — -er.",
     "retry": {
      "q": "My brother's school is ___ (strict) than mine.",
      "answers": [
       "stricter"
      ],
      "why": "Сравниваем две школы, *strict* — один слог: *stricter than*.",
      "wrong": [
       {
        "a": [
         "more strict"
        ],
        "why": "*strict* — один слог: *stricter*."
       },
       {
        "a": [
         "the strictest",
         "strictest"
        ],
        "why": "«Самый» тут не подходит — есть *than*, сравниваем двоих: *stricter*."
       }
      ],
      "other": "Двое, короткое слово — -er."
     }
    },
    {
     "q": "For me, History is ___ (interesting) than Geography.",
     "answers": [
      "more interesting"
     ],
     "why": "Сравниваем два предмета, *interesting* — длинное слово: *more interesting than*.",
     "wrong": [
      {
       "a": [
        "interestinger"
       ],
       "why": "*interesting* — длинное слово, -er к нему не добавляем: *more interesting*."
      },
      {
       "a": [
        "the most interesting",
        "most interesting"
       ],
       "why": "«Самый» тут не подходит — есть *than*: *more interesting*."
      }
     ],
     "other": "Двое, длинное слово — more.",
     "retry": {
      "q": "Online dictionaries are ___ (useful) than paper ones.",
      "answers": [
       "more useful"
      ],
      "why": "Сравниваем два вида словарей, *useful* — два слога: *more useful than*.",
      "wrong": [
       {
        "a": [
         "usefuller"
        ],
        "why": "*useful* — два слога, -er не добавляем: *more useful*."
       },
       {
        "a": [
         "the most useful",
         "most useful"
        ],
        "why": "«Самый» тут не подходит — есть *than*: *more useful*."
       }
      ],
      "other": "Двое, длинное слово — more."
     }
    },
    {
     "q": "Doctors have one of the ___ (important) jobs in the world.",
     "answers": [
      "most important"
     ],
     "why": "«Одна из самых важных», *important* — длинное слово: *the most important*.",
     "wrong": [
      {
       "a": [
        "importantest"
       ],
       "why": "*important* — длинное слово: *the most important*."
      },
      {
       "a": [
        "more important"
       ],
       "why": "*more* — «важнее, чем» (двоих). Тут «самая»: *most important*."
      }
     ],
     "other": "Самый, длинное слово — the most.",
     "retry": {
      "q": "Art is one of the ___ (popular) subjects in our school.",
      "answers": [
       "most popular"
      ],
      "why": "«Один из самых популярных», *popular* — длинное слово: *the most popular*.",
      "wrong": [
       {
        "a": [
         "popularest"
        ],
        "why": "*popular* — длинное слово: *the most popular*."
       },
       {
        "a": [
         "more popular"
        ],
        "why": "*more* — «популярнее, чем» (двоих). Тут «самый»: *most popular*."
       }
      ],
      "other": "Самый, длинное слово — the most."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Летняя подработка",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Есть *than* — двое. «Самый» — *the -est / the most*. После «самый»: место — *in*, «из скольких» — *of*.",
   "items": [
    {
     "names": [
      "Alice",
      "Rob"
     ],
     "scene": "Элис выбирает летнюю подработку: в кафе или в магазине.",
     "lines": [
      {
       "who": 1,
       "t": "So which summer job did you choose?"
      },
      {
       "who": 0,
       "t": "The café. It's ___ to my house than the shop.",
       "opts": [
        {
         "t": "nearer",
         "why": "Сравниваем два места, *near* — один слог: *nearer than*.",
         "ok": true
        },
        {
         "t": "more near",
         "why": "*near* — короткое слово: *nearer*, без more."
        },
        {
         "t": "the nearest",
         "why": "«Самый» тут не подходит — есть *than*, сравниваем двоих: *nearer*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But the shop pays more."
      },
      {
       "who": 0,
       "t": "Yes, but the work in the café is ___.",
       "opts": [
        {
         "t": "more interesting",
         "why": "Сравниваем две работы, *interesting* — длинное слово: *more interesting*.",
         "ok": true
        },
        {
         "t": "interestinger",
         "why": "*interesting* — длинное слово, -er не добавляем: *more interesting*."
        },
        {
         "t": "interesting than",
         "why": "Если есть *than*, нужна форма сравнения: *more interesting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what's the manager like?"
      },
      {
       "who": 0,
       "t": "She's the ___ person in the whole town!",
       "opts": [
        {
         "t": "kindest",
         "why": "«Самая» во всём городе, *kind* — один слог: *the kindest*.",
         "ok": true
        },
        {
         "t": "kinder",
         "why": "*kinder* — «добрее, чем» (двоих). Тут «самая добрая»: *the kindest*."
        },
        {
         "t": "most kindest",
         "why": "Либо *-est*, либо *most* — вместе нельзя. *kind* — короткое: *the kindest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! I've got the most boring job ___ the world.",
       "opts": [
        {
         "t": "in",
         "why": "После «самый» про место — *in*: in the world.",
         "ok": true
        },
        {
         "t": "of",
         "why": "*of* — «из скольких-то» (of all). Мир — место: *in the world*."
        },
        {
         "t": "than",
         "why": "*than* — только когда сравниваем двоих. После «самый» — *in*."
        }
       ]
      }
     ],
     "why": "Двое — -er / more + than; самый — the -est / the most, дальше in (где?) или of (из скольких?).",
     "retry": {
      "names": [
       "Jess",
       "Oscar"
      ],
      "scene": "Джесс и Оскар обсуждают, кем работают их родители.",
      "lines": [
       {
        "who": 1,
        "t": "Is your mum still a nurse?"
       },
       {
        "who": 0,
        "t": "Yes. Her job is ___ than my dad's.",
        "opts": [
         {
          "t": "more stressful",
          "why": "Сравниваем две работы, *stressful* — два слога: *more stressful than*.",
          "ok": true
         },
         {
          "t": "stressfuller",
          "why": "*stressful* — два слога, -er не добавляем: *more stressful*."
         },
         {
          "t": "the most stressful",
          "why": "«Самый» тут не подходит — есть *than*: *more stressful*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What does your dad do?"
       },
       {
        "who": 0,
        "t": "He's a pilot. His working day is ___ than hers.",
        "opts": [
         {
          "t": "longer",
          "why": "Сравниваем двоих, *long* — один слог: *longer than*.",
          "ok": true
         },
         {
          "t": "more long",
          "why": "*long* — короткое слово: *longer*, без more."
         },
         {
          "t": "the longest",
          "why": "«Самый» тут не подходит — есть *than*: *longer*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! My uncle is a vet. He's the ___ vet in our town.",
        "opts": [
         {
          "t": "most famous",
          "why": "«Самый» в городе, *famous* — два слога: *the most famous*.",
          "ok": true
         },
         {
          "t": "famousest",
          "why": "*famous* — два слога, -est не добавляем: *the most famous*."
         },
         {
          "t": "more famous",
          "why": "*more* — «известнее, чем» (двоих). Тут «самый» в городе: *the most famous*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And he's the youngest ___ four brothers, right?",
        "opts": [
         {
          "t": "of",
          "why": "«Из четырёх братьев» — *of*: the youngest of four brothers.",
          "ok": true
         },
         {
          "t": "in",
          "why": "*in* — про место или группу (in the family). «Из четырёх» — *of*."
         },
         {
          "t": "than",
          "why": "*than* — только когда сравниваем двоих. После «самый» — *of*."
         }
        ]
       }
      ],
      "why": "Двое — -er / more + than; самый — the -est / the most, дальше in (где?) или of (из скольких?)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посчитай слоги: один — -er / -est; длинное слово (famous, modern, useful) — more / the most.",
   "items": [
    {
     "q": "Какая форма образована неправильно?",
     "cards": [
      {
       "t": "importanter",
       "why": "*important* — длинное слово: *more important*. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "the most famous",
       "why": "Верно: длинное слово — *the most*."
      },
      {
       "t": "taller than",
       "why": "Верно: один слог — *-er*."
      },
      {
       "t": "more expensive",
       "why": "Верно: длинное слово — *more*."
      },
      {
       "t": "the cheapest",
       "why": "Верно: один слог — *-est*."
      }
     ],
     "why": "Один слог — -er / -est; длинные слова (famous, modern, useful) — more / the most.",
     "retry": {
      "q": "Какая форма образована неправильно?",
      "cards": [
       {
        "t": "the most long",
        "why": "*long* — один слог: *the longest*. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "the most modern",
        "why": "Верно: два слога — *the most*."
       },
       {
        "t": "older than",
        "why": "Верно: один слог — *-er*."
       },
       {
        "t": "the strictest",
        "why": "Верно: один слог — *-est*."
       },
       {
        "t": "more useful",
        "why": "Верно: два слога — *more*."
       }
      ],
      "why": "Один слог — -er / -est; длинные слова (famous, modern, useful) — more / the most."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни",
   "hint": "Двое — *-er / more … than*. «Никто не такой…, как» = «самый»: *the -est / the most … in*.",
   "items": [
    {
     "src": "The Maths exam was difficult. The English exam wasn't so difficult.",
     "task": "Сравни экзамены. Начни: The Maths exam was…",
     "answers": [
      "The Maths exam was more difficult than the English exam.",
      "The Maths exam was more difficult than the English one."
     ],
     "why": "Двое, *difficult* — длинное слово: *more difficult than*.",
     "wrong": [
      {
       "a": [
        "The Maths exam was difficulter than the English exam.",
        "The Maths exam was difficulter than the English one."
       ],
       "why": "*difficult* — длинное слово: *more difficult*."
      },
      {
       "a": [
        "The Maths exam was more difficult that the English exam.",
        "The Maths exam was more difficult then the English exam."
       ],
       "why": "«Чем» — *than*."
      }
     ],
     "other": "Начни: The Maths exam was more … than the English exam.",
     "retry": {
      "src": "A lawyer's job is stressful. A gardener's job isn't so stressful.",
      "task": "Сравни профессии. Начни: A lawyer's job is…",
      "answers": [
       "A lawyer's job is more stressful than a gardener's job.",
       "A lawyer's job is more stressful than a gardener's."
      ],
      "why": "Двое, *stressful* — два слога: *more stressful than*.",
      "wrong": [
       {
        "a": [
         "A lawyer's job is stressfuller than a gardener's job.",
         "A lawyer's job is stressfuller than a gardener's."
        ],
        "why": "*stressful* — два слога: *more stressful*."
       },
       {
        "a": [
         "A lawyer's job is more stressful that a gardener's job.",
         "A lawyer's job is more stressful then a gardener's job."
        ],
        "why": "«Чем» — *than*."
       }
      ],
      "other": "Начни: A lawyer's job is more … than a gardener's job."
     }
    },
    {
     "src": "No other student in our class is as tall as Kate.",
     "task": "Скажи по-другому: Kate is…",
     "answers": [
      "Kate is the tallest student in our class.",
      "Kate is the tallest in our class."
     ],
     "why": "«Самая» в классе, *tall* — один слог: *the tallest … in our class*.",
     "wrong": [
      {
       "a": [
        "Kate is the most tall student in our class.",
        "Kate is the most tall in our class."
       ],
       "why": "*tall* — один слог: *the tallest*."
      },
      {
       "a": [
        "Kate is the tallest student of our class.",
        "Kate is the tallest of our class."
       ],
       "why": "Класс — группа, место: *in our class*."
      }
     ],
     "other": "Начни: Kate is the …-est student in our class.",
     "retry": {
      "src": "No other subject in our school is as popular as PE.",
      "task": "Скажи по-другому: PE is…",
      "answers": [
       "PE is the most popular subject in our school.",
       "PE is the most popular in our school."
      ],
      "why": "«Самый» в школе, *popular* — длинное слово: *the most popular … in our school*.",
      "wrong": [
       {
        "a": [
         "PE is the popularest subject in our school."
        ],
        "why": "*popular* — длинное слово: *the most popular*."
       },
       {
        "a": [
         "PE is the most popular subject of our school."
        ],
        "why": "Школа — место: *in our school*."
       }
      ],
      "other": "Начни: PE is the most … subject in our school."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Работа папы",
   "hint": "Короткое слово не берёт more. После «самый» про место — *in*.",
   "items": [
    {
     "task": "Нажми на два неправильных слова: лишнее more и не тот предлог.",
     "text": "My dad has the most interesting job in our family. He works in the tallest building of the city. His office is more high than the clouds! His job is more stressful than my mum's.",
     "ok": [
      16,
      22
     ],
     "notes": {
      "16": "Город — место: *the tallest building in the city*.",
      "22": "*high* — один слог: *higher*, без more.",
      "7": "*in our family* — верно: семья — группа.",
      "30": "*more stressful* — верно: *stressful* — два слога.",
      "14": "*the tallest* — верно: один слог."
     },
     "why": "of the city → in the city; more high → higher.",
     "retry": {
      "task": "Нажми на два неправильных слова: лишнее more и не тот предлог.",
      "text": "Anna is the youngest teacher of our school. She teaches the most popular subject in our school — Art. Her lessons are more long than other lessons, but they are more exciting.",
      "ok": [
       5,
       22
      ],
      "notes": {
       "5": "Школа — место: *the youngest teacher in our school*.",
       "22": "*long* — один слог: *longer*, без more.",
       "14": "*in our school* — верно: школа — место.",
       "30": "*more exciting* — верно: длинное слово.",
       "3": "*the youngest* — верно: один слог."
      },
      "why": "of our school → in our school; more long → longer."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь форму (-er или more), слово than и предлог после «самый».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Boarding schools are more expensive than state schools.",
       "ok": true,
       "why": "Всё верно: *expensive* — длинное: *more expensive than*.",
       "brief": "more expensive than."
      },
      {
       "s": "Tom is the most young pupil in the class.",
       "ok": false,
       "why": "*young* — один слог: *the youngest*.",
       "brief": "Нужно the youngest."
      },
      {
       "s": "This is the oldest university in the country.",
       "ok": true,
       "why": "Всё верно: *the oldest* + *in* (место).",
       "brief": "the oldest in."
      },
      {
       "s": "My new school is more modern that my old one.",
       "ok": false,
       "why": "«Чем» — *than*: more modern *than*.",
       "brief": "Нужно than."
      },
      {
       "s": "Lucy is the youngest of the three sisters.",
       "ok": true,
       "why": "Всё верно: «из трёх» — *of*.",
       "brief": "the youngest of the three."
      }
     ],
     "why": "Один слог — -er / -est; длиннее — more / the most. Двое — than; самый — in (место) или of (из скольких).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "A pilot's job is more exciting than a clerk's job.",
        "ok": true,
        "why": "Всё верно: *exciting* — длинное: *more exciting than*.",
        "brief": "more exciting than."
       },
       {
        "s": "Our gym is the most small room in the school.",
        "ok": false,
        "why": "*small* — один слог: *the smallest*.",
        "brief": "Нужно the smallest."
       },
       {
        "s": "Who is the richest person in the world?",
        "ok": true,
        "why": "Всё верно: *the richest* + *in* (место).",
        "brief": "the richest in."
       },
       {
        "s": "Chemistry is more boring then Physics for me.",
        "ok": false,
        "why": "«Чем» — *than*: more boring *than*.",
        "brief": "Нужно than."
       },
       {
        "s": "This is the cheapest of the four laptops.",
        "ok": true,
        "why": "Всё верно: «из четырёх» — *of*.",
        "brief": "the cheapest of the four."
       }
      ],
      "why": "Один слог — -er / -est; длиннее — more / the most. Двое — than; самый — in (место) или of (из скольких)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Длинное слово — *more*, а не -er. После «самый» про место — *in*.",
   "items": [
    {
     "s": "Health is importanter than money.",
     "bad": 2,
     "fix": [
      "more important"
     ],
     "why": "*important* — длинное слово: *more important*.",
     "wrong": [
      {
       "a": [
        "most important",
        "the most important"
       ],
       "why": "Есть *than* — сравниваем двоих: *more important*."
      }
     ],
     "pick": {
      "3": "*than* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "This exam was difficulter than the last one.",
      "bad": 3,
      "fix": [
       "more difficult"
      ],
      "why": "*difficult* — длинное слово: *more difficult*.",
      "wrong": [
       {
        "a": [
         "most difficult",
         "the most difficult"
        ],
        "why": "Есть *than* — сравниваем двоих: *more difficult*."
       }
      ],
      "pick": {
       "4": "*than* на месте. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "Kate is the tallest girl of our class.",
     "bad": 5,
     "fix": [
      "in"
     ],
     "why": "Класс — группа, место: the tallest girl *in* our class.",
     "wrong": [
      {
       "a": [
        "than"
       ],
       "why": "*than* — только когда сравниваем двоих. После «самый» про место — *in*."
      }
     ],
     "pick": {
      "3": "*tallest* — верно: *tall* — один слог. Ошибка в предлоге."
     },
     "retry": {
      "s": "This is the oldest school of the city.",
      "bad": 5,
      "fix": [
       "in"
      ],
      "why": "Город — место: the oldest school *in* the city.",
      "wrong": [
       {
        "a": [
         "than"
        ],
        "why": "*than* — только когда сравниваем двоих. После «самый» про место — *in*."
       }
      ],
      "pick": {
       "3": "*oldest* — верно: *old* — один слог. Ошибка в предлоге."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Короткое слово — -er / -est, длинное — more / the most.",
   "items": [
    {
     "ru": "Это самая важная профессия в мире.",
     "words": [
      "This",
      "is",
      "the",
      "most",
      "important",
      "job",
      "in",
      "the",
      "world"
     ],
     "extra": [
      "more"
     ],
     "answer": "This is the most important job in the world.",
     "why": "«Самая», длинное слово — *the most important*, место — *in the world*.",
     "extraWhy": {
      "more": "*more* — «важнее, чем» (двоих). «Самая» — *the most*."
     },
     "other": "Начни с This is the most important job, потом in the world.",
     "retry": {
      "ru": "Это самое дорогое кафе в нашем городе.",
      "words": [
       "This",
       "is",
       "the",
       "most",
       "expensive",
       "café",
       "in",
       "our",
       "town"
      ],
      "extra": [
       "more"
      ],
      "answer": "This is the most expensive café in our town.",
      "why": "«Самое», длинное слово — *the most expensive*, место — *in our town*.",
      "extraWhy": {
       "more": "*more* — «дороже, чем» (двоих). «Самое» — *the most*."
      },
      "other": "Начни с This is the most expensive café, потом in our town."
     }
    },
    {
     "ru": "Моя сестра старше меня.",
     "words": [
      "My",
      "sister",
      "is",
      "older",
      "than",
      "me"
     ],
     "extra": [
      "more"
     ],
     "answer": "My sister is older than me.",
     "why": "Двое, *old* — один слог: *older than*.",
     "extraWhy": {
      "more": "*old* — короткое слово: *older*, без more."
     },
     "other": "Начни с My sister is older, потом than me.",
     "retry": {
      "ru": "Этот урок длиннее, чем тот.",
      "words": [
       "This",
       "lesson",
       "is",
       "longer",
       "than",
       "that",
       "one"
      ],
      "extra": [
       "more"
      ],
      "answer": "This lesson is longer than that one.",
      "why": "Двое, *long* — один слог: *longer than*.",
      "extraWhy": {
       "more": "*long* — короткое слово: *longer*, без more."
      },
      "other": "Начни с This lesson is longer, потом than that one."
     }
    }
   ]
  }
 ]
};
