/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-adjectives-order",
 "grade": 7,
 "group": "10+",
 "module": "Module 3 · Profiles",
 "topic": "Adjectives (order)",
 "title": "Порядок прилагательных: a lovely old wooden table",
 "video": "10+/Adjectives+Appearance.mp4",
 "memo": {
  "rule": "Несколько прилагательных подряд? Сначала *мнение* (какой, по-моему), потом *факты* — в строгом порядке. Обычно ставим не больше трёх.",
  "table": {
   "title": "Порядок",
   "head": [
    "",
    "Что",
    "Примеры"
   ],
   "rows": [
    [
     "1",
     "{p:мнение}\nкакой, по-моему",
     "{p:beautiful}, {p:nice},\n{p:lovely}, {p:awful}"
    ],
    [
     "2",
     "{b:размер}",
     "big, small, long"
    ],
    [
     "3",
     "{b:возраст}",
     "old, new, young"
    ],
    [
     "4",
     "{b:форма}",
     "round, square"
    ],
    [
     "5",
     "{b:цвет}",
     "red, black, blue"
    ],
    [
     "6",
     "{b:откуда}",
     "Italian, Chinese"
    ],
    [
     "7",
     "{b:материал}",
     "wooden, silk, leather"
    ]
   ]
  },
  "tables": [
   {
    "title": "Собираем по порядку",
    "head": [
     "Пример"
    ],
    "rows": [
     [
      "a {p:beautiful} {b:long} {b:red} dress\nкрасивое длинное красное платье"
     ],
     [
      "a {b:big} {b:round} {b:wooden} table\nбольшой круглый деревянный стол"
     ],
     [
      "an {b:old} {b:Chinese} {b:silk} scarf\nстарый китайский шёлковый шарф"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "a red big car",
    "good": "a big red car",
    "why": "Размер (2) — раньше цвета (5)."
   },
   {
    "bad": "a leather black bag",
    "good": "a black leather bag",
    "why": "Материал — всегда последним."
   },
   {
    "bad": "an Italian beautiful dress",
    "good": "a beautiful Italian dress",
    "why": "Мнение — всегда первым."
   }
  ],
  "remember": "{p:Мнение} → {b:размер} → {b:возраст} → {b:форма} → {b:цвет} → {b:откуда} → {b:материал}.\nПо-английски: *Opinion – Size – Age – Shape – Colour – Origin – Material*.",
  "note": "a или an — по первому прилагательному: {o:an} old car, но {o:a} big old car.",
  "examples": [
   {
    "en": "She has got beautiful long fair hair.",
    "ru": "У неё красивые длинные светлые волосы."
   },
   {
    "en": "My grandpa has got a big old wooden house.",
    "ru": "У моего дедушки большой старый деревянный дом."
   },
   {
    "en": "It's a lovely small Italian car.",
    "ru": "Это прелестная маленькая итальянская машина."
   },
   {
    "en": "Mum bought a new black leather bag.",
    "ru": "Мама купила новую чёрную кожаную сумку."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какой порядок верный?",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал.",
   "items": [
    {
     "q": "Выбери фразу с правильным порядком слов.",
     "opts": [
      {
       "t": "a big round table",
       "ok": true,
       "why": "Верно: размер (*big*) — раньше формы (*round*)."
      },
      {
       "t": "a round big table",
       "why": "Размер идёт раньше формы: *a big round table*."
      },
      {
       "t": "a table big round",
       "why": "Прилагательные ставим *перед* существительным: *a big round table*."
      }
     ],
     "retry": {
      "q": "Выбери фразу с правильным порядком слов.",
      "opts": [
       {
        "t": "a small square box",
        "ok": true,
        "why": "Верно: размер (*small*) — раньше формы (*square*)."
       },
       {
        "t": "a square small box",
        "why": "Размер идёт раньше формы: *a small square box*."
       },
       {
        "t": "a box small square",
        "why": "Прилагательные ставим *перед* существительным: *a small square box*."
       }
      ]
     }
    },
    {
     "q": "Выбери фразу с правильным порядком слов.",
     "opts": [
      {
       "t": "a beautiful old house",
       "ok": true,
       "why": "Верно: мнение (*beautiful*) — первым, потом возраст (*old*)."
      },
      {
       "t": "an old beautiful house",
       "why": "Мнение — всегда первым: *a beautiful old house*."
      },
      {
       "t": "a beautiful house old",
       "why": "Прилагательные ставим *перед* существительным: *a beautiful old house*."
      }
     ],
     "retry": {
      "q": "Выбери фразу с правильным порядком слов.",
      "opts": [
       {
        "t": "a lovely new jacket",
        "ok": true,
        "why": "Верно: мнение (*lovely*) — первым, потом возраст (*new*)."
       },
       {
        "t": "a new lovely jacket",
        "why": "Мнение — всегда первым: *a lovely new jacket*."
       },
       {
        "t": "a lovely jacket new",
        "why": "Прилагательные ставим *перед* существительным: *a lovely new jacket*."
       }
      ]
     }
    },
    {
     "q": "Выбери фразу с правильным порядком слов.",
     "opts": [
      {
       "t": "a black leather jacket",
       "ok": true,
       "why": "Верно: цвет (*black*), а материал (*leather*) — последним."
      },
      {
       "t": "a leather black jacket",
       "why": "Материал — всегда последним, сразу перед существительным: *a black leather jacket*."
      },
      {
       "t": "a black jacket leather",
       "why": "Прилагательные ставим *перед* существительным: *a black leather jacket*."
      }
     ],
     "retry": {
      "q": "Выбери фразу с правильным порядком слов.",
      "opts": [
       {
        "t": "a white cotton T-shirt",
        "ok": true,
        "why": "Верно: цвет (*white*), а материал (*cotton*) — последним."
       },
       {
        "t": "a cotton white T-shirt",
        "why": "Материал — всегда последним, сразу перед существительным: *a white cotton T-shirt*."
       },
       {
        "t": "a white T-shirt cotton",
        "why": "Прилагательные ставим *перед* существительным: *a white cotton T-shirt*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что обозначает слово?",
   "hint": "Мнение — «по-моему». Остальное — факты: размер, возраст, форма, цвет, откуда, материал.",
   "items": [
    {
     "pairs": [
      {
       "l": "beautiful",
       "r": "мнение",
       "why": "«красивый» — так кажется говорящему."
      },
      {
       "l": "huge",
       "r": "размер",
       "why": "«огромный» — это размер."
      },
      {
       "l": "old",
       "r": "возраст",
       "why": "«старый» — это возраст."
      },
      {
       "l": "round",
       "r": "форма",
       "why": "«круглый» — это форма."
      },
      {
       "l": "Japanese",
       "r": "откуда",
       "why": "«японский» — откуда вещь."
      },
      {
       "l": "wooden",
       "r": "материал",
       "why": "«деревянный» — из чего сделано."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "nice",
        "r": "мнение",
        "why": "«милый, приятный» — так кажется говорящему."
       },
       {
        "l": "tiny",
        "r": "размер",
        "why": "«крошечный» — это размер."
       },
       {
        "l": "new",
        "r": "возраст",
        "why": "«новый» — это возраст."
       },
       {
        "l": "green",
        "r": "цвет",
        "why": "«зелёный» — это цвет."
       },
       {
        "l": "French",
        "r": "откуда",
        "why": "«французский» — откуда вещь."
       },
       {
        "l": "cotton",
        "r": "материал",
        "why": "«хлопковый» — из чего сделано."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "До цвета или после?",
   "hint": "Порядок: мнение – размер – возраст – форма – *цвет* – откуда – материал. Что левее цвета — ставим перед ним.",
   "items": [
    {
     "cols": [
      "перед цветом",
      "после цвета"
     ],
     "why": "Перед цветом: мнение, размер, возраст, форма. После цвета: откуда и материал.",
     "cards": [
      {
       "t": "big",
       "c": 0,
       "why": "Размер — перед цветом: a big red car."
      },
      {
       "t": "old",
       "c": 0,
       "why": "Возраст — перед цветом: an old red car."
      },
      {
       "t": "round",
       "c": 0,
       "why": "Форма — перед цветом: a round red box."
      },
      {
       "t": "lovely",
       "c": 0,
       "why": "Мнение — всегда первым: a lovely red dress."
      },
      {
       "t": "Italian",
       "c": 1,
       "why": "Откуда — после цвета: a red Italian car."
      },
      {
       "t": "silk",
       "c": 1,
       "why": "Материал — после цвета: a red silk scarf."
      },
      {
       "t": "plastic",
       "c": 1,
       "why": "Материал — после цвета: a red plastic box."
      },
      {
       "t": "Chinese",
       "c": 1,
       "why": "Откуда — после цвета: a red Chinese vase."
      }
     ],
     "retry": {
      "cols": [
       "перед цветом",
       "после цвета"
      ],
      "why": "Перед цветом: мнение, размер, возраст, форма. После цвета: откуда и материал.",
      "cards": [
       {
        "t": "small",
        "c": 0,
        "why": "Размер — перед цветом: a small blue bag."
       },
       {
        "t": "new",
        "c": 0,
        "why": "Возраст — перед цветом: a new blue bag."
       },
       {
        "t": "square",
        "c": 0,
        "why": "Форма — перед цветом: a square blue box."
       },
       {
        "t": "ugly",
        "c": 0,
        "why": "Мнение — всегда первым: an ugly blue coat."
       },
       {
        "t": "Mexican",
        "c": 1,
        "why": "Откуда — после цвета: a blue Mexican hat."
       },
       {
        "t": "leather",
        "c": 1,
        "why": "Материал — после цвета: a blue leather bag."
       },
       {
        "t": "woollen",
        "c": 1,
        "why": "Материал — после цвета: a blue woollen jumper."
       },
       {
        "t": "English",
        "c": 1,
        "why": "Откуда — после цвета: a blue English car."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал.",
   "items": [
    {
     "ru": "У неё красивые длинные светлые волосы.",
     "words": [
      "she",
      "has",
      "got",
      "beautiful",
      "long",
      "fair",
      "hair"
     ],
     "answer": "She has got beautiful long fair hair.",
     "why": "Мнение (*beautiful*) → размер (*long*) → цвет (*fair*).",
     "wrong": [
      {
       "a": "she has got long beautiful fair hair",
       "why": "Мнение — всегда первым: *beautiful long fair hair*."
      },
      {
       "a": "she has got beautiful fair long hair",
       "why": "Размер (*long*) идёт раньше цвета (*fair*)."
      }
     ],
     "other": "Сначала She has got, потом прилагательные по порядку: мнение – размер – цвет.",
     "retry": {
      "ru": "У моего дедушки большой старый деревянный дом.",
      "words": [
       "my",
       "grandpa",
       "has",
       "got",
       "a",
       "big",
       "old",
       "wooden",
       "house"
      ],
      "answer": "My grandpa has got a big old wooden house.",
      "why": "Размер (*big*) → возраст (*old*) → материал (*wooden*).",
      "wrong": [
       {
        "a": "my grandpa has got a old big wooden house",
        "why": "Размер (*big*) идёт раньше возраста (*old*)."
       },
       {
        "a": "my grandpa has got a big wooden old house",
        "why": "Материал (*wooden*) — всегда последним."
       }
      ],
      "other": "Сначала My grandpa has got a, потом прилагательные: размер – возраст – материал."
     }
    },
    {
     "ru": "Это прелестная маленькая итальянская машина.",
     "words": [
      "it's",
      "a",
      "lovely",
      "small",
      "Italian",
      "car"
     ],
     "answer": "It's a lovely small Italian car.",
     "why": "Мнение (*lovely*) → размер (*small*) → откуда (*Italian*).",
     "wrong": [
      {
       "a": "it's a small lovely Italian car",
       "why": "Мнение — всегда первым: *a lovely small Italian car*."
      },
      {
       "a": "it's a lovely Italian small car",
       "why": "Размер (*small*) идёт раньше «откуда» (*Italian*)."
      }
     ],
     "other": "It's a + мнение + размер + откуда + car.",
     "retry": {
      "ru": "Мама купила новую чёрную кожаную сумку.",
      "words": [
       "Mum",
       "bought",
       "a",
       "new",
       "black",
       "leather",
       "bag"
      ],
      "answer": "Mum bought a new black leather bag.",
      "why": "Возраст (*new*) → цвет (*black*) → материал (*leather*).",
      "wrong": [
       {
        "a": "Mum bought a black new leather bag",
        "why": "Возраст (*new*) идёт раньше цвета (*black*)."
       },
       {
        "a": "Mum bought a new leather black bag",
        "why": "Материал (*leather*) — всегда последним."
       }
      ],
      "other": "Mum bought a + возраст + цвет + материал + bag."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бюро находок",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал.",
   "items": [
    {
     "names": [
      "Mrs Hill",
      "Jack"
     ],
     "scene": "Джек забыл рюкзак в поезде и пришёл в бюро находок на вокзале.",
     "lines": [
      {
       "who": 0,
       "t": "Hello. Can I help you?"
      },
      {
       "who": 1,
       "t": "Yes, please. I left my rucksack on the train yesterday."
      },
      {
       "who": 0,
       "t": "What does it look like?"
      },
      {
       "who": 1,
       "t": "It's a ___ rucksack.",
       "opts": [
        {
         "t": "big blue",
         "ok": true,
         "why": "Размер (*big*) — раньше цвета (*blue*)."
        },
        {
         "t": "blue big",
         "why": "Размер идёт раньше цвета: *a big blue rucksack*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And it's got a ___ key ring on it.",
       "opts": [
        {
         "t": "small silver",
         "ok": true,
         "why": "Размер (*small*) — раньше материала (*silver*)."
        },
        {
         "t": "silver small",
         "why": "Материал — всегда последним: *a small silver key ring*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What's inside?"
      },
      {
       "who": 1,
       "t": "My ___ jumper! It's a present from my grandma.",
       "opts": [
        {
         "t": "lovely new woollen",
         "ok": true,
         "why": "Мнение (*lovely*) → возраст (*new*) → материал (*woollen*)."
        },
        {
         "t": "new lovely woollen",
         "why": "Мнение — всегда первым: *lovely new woollen*."
        },
        {
         "t": "lovely woollen new",
         "why": "Материал — всегда последним: *lovely new woollen*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Here you are! Is this it?"
      },
      {
       "who": 1,
       "t": "Yes, that's it! Thank you so much!"
      }
     ],
     "why": "a big blue rucksack, a small silver key ring, a lovely new woollen jumper.",
     "retry": {
      "names": [
       "Mr Black",
       "Emma"
      ],
      "scene": "Эмма забыла сумку в школьном спортзале и пришла к завхозу.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Emma. What's the matter?"
       },
       {
        "who": 1,
        "t": "I left my bag in the gym after PE."
       },
       {
        "who": 0,
        "t": "What does it look like?"
       },
       {
        "who": 1,
        "t": "It's a ___ bag.",
        "opts": [
         {
          "t": "small brown",
          "ok": true,
          "why": "Размер (*small*) — раньше цвета (*brown*)."
         },
         {
          "t": "brown small",
          "why": "Размер идёт раньше цвета: *a small brown bag*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's got a ___ badge on it.",
        "opts": [
         {
          "t": "round yellow",
          "ok": true,
          "why": "Форма (*round*) — раньше цвета (*yellow*)."
         },
         {
          "t": "yellow round",
          "why": "Форма идёт раньше цвета: *a round yellow badge*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "Yes, my ___ scarf is in it.",
        "opts": [
         {
          "t": "beautiful old silk",
          "ok": true,
          "why": "Мнение (*beautiful*) → возраст (*old*) → материал (*silk*)."
         },
         {
          "t": "old beautiful silk",
          "why": "Мнение — всегда первым: *beautiful old silk*."
         },
         {
          "t": "beautiful silk old",
          "why": "Материал — всегда последним: *beautiful old silk*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Here it is! I found it this morning."
       },
       {
        "who": 1,
        "t": "Oh, thank you, Mr Black!"
       }
      ],
      "why": "a small brown bag, a round yellow badge, a beautiful old silk scarf."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди мнение",
   "hint": "Мнение — «по-моему»: другой человек может не согласиться. Размер, возраст, цвет, откуда, материал — это факты.",
   "items": [
    {
     "task": "Нажми на все прилагательные, которые выражают *мнение*.",
     "text": "I have got a lovely old Russian doll. Grandma gave me a beautiful long silk scarf. It is a wonderful present!",
     "ok": [
      4,
      12,
      19
     ],
     "notes": {
      "5": "*old* — возраст, это факт.",
      "6": "*Russian* — откуда, это факт.",
      "13": "*long* — размер, это факт.",
      "14": "*silk* — материал, это факт."
     },
     "why": "Мнения: lovely, beautiful, wonderful — они стоят первыми. Остальное — факты.",
     "retry": {
      "task": "Нажми на все прилагательные, которые выражают *мнение*.",
      "text": "Tom has got a fantastic new red bike. His sister has got a nice small Japanese camera. Their mum drives an ugly old green car.",
      "ok": [
       4,
       13,
       21
      ],
      "notes": {
       "5": "*new* — возраст, это факт.",
       "6": "*red* — цвет, это факт.",
       "14": "*small* — размер, это факт.",
       "15": "*Japanese* — откуда, это факт.",
       "22": "*old* — возраст, это факт.",
       "23": "*green* — цвет, это факт."
      },
      "why": "Мнения: fantastic, nice, ugly — они стоят первыми. Остальное — факты."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Расставь по порядку",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал. Впиши все три слова в пропуск через пробел.",
   "items": [
    {
     "q": "Grandpa drives a ___ car. (black, old, big)",
     "answers": [
      "big old black"
     ],
     "why": "Размер (*big*) → возраст (*old*) → цвет (*black*).",
     "wrong": [
      {
       "a": [
        "black old big"
       ],
       "why": "Это порядок из скобок, а нужен свой: размер – возраст – цвет."
      },
      {
       "a": [
        "old big black"
       ],
       "why": "Размер (*big*) идёт раньше возраста (*old*)."
      },
      {
       "a": [
        "big black old"
       ],
       "why": "Возраст (*old*) идёт раньше цвета (*black*)."
      }
     ],
     "other": "Порядок: размер – возраст – цвет.",
     "retry": {
      "q": "We've got a ___ table in the kitchen. (wooden, round, big)",
      "answers": [
       "big round wooden"
      ],
      "why": "Размер (*big*) → форма (*round*) → материал (*wooden*).",
      "wrong": [
       {
        "a": [
         "wooden round big"
        ],
        "why": "Это порядок из скобок, а нужен свой: размер – форма – материал."
       },
       {
        "a": [
         "round big wooden"
        ],
        "why": "Размер (*big*) идёт раньше формы (*round*)."
       },
       {
        "a": [
         "big wooden round"
        ],
        "why": "Материал (*wooden*) — всегда последним."
       }
      ],
      "other": "Порядок: размер – форма – материал."
     }
    },
    {
     "q": "Kate bought a ___ dress for the party. (red, beautiful, long)",
     "answers": [
      "beautiful long red"
     ],
     "why": "Мнение (*beautiful*) → размер (*long*) → цвет (*red*).",
     "wrong": [
      {
       "a": [
        "red beautiful long"
       ],
       "why": "Это порядок из скобок, а нужен свой: мнение – размер – цвет."
      },
      {
       "a": [
        "long beautiful red"
       ],
       "why": "Мнение (*beautiful*) — всегда первым."
      },
      {
       "a": [
        "beautiful red long"
       ],
       "why": "Размер (*long*) идёт раньше цвета (*red*)."
      }
     ],
     "other": "Порядок: мнение – размер – цвет.",
     "retry": {
      "q": "My aunt sent me a ___ jumper. (woollen, lovely, green)",
      "answers": [
       "lovely green woollen"
      ],
      "why": "Мнение (*lovely*) → цвет (*green*) → материал (*woollen*).",
      "wrong": [
       {
        "a": [
         "woollen lovely green"
        ],
        "why": "Это порядок из скобок, а нужен свой: мнение – цвет – материал."
       },
       {
        "a": [
         "green lovely woollen"
        ],
        "why": "Мнение (*lovely*) — всегда первым."
       },
       {
        "a": [
         "lovely woollen green"
        ],
        "why": "Материал (*woollen*) — всегда последним."
       }
      ],
      "other": "Порядок: мнение – цвет – материал."
     }
    },
    {
     "q": "Dad wears a ___ watch. (Swiss, gold, small)",
     "answers": [
      "small Swiss gold"
     ],
     "why": "Размер (*small*) → откуда (*Swiss*) → материал (*gold*).",
     "wrong": [
      {
       "a": [
        "Swiss gold small"
       ],
       "why": "Это порядок из скобок, а нужен свой: размер – откуда – материал."
      },
      {
       "a": [
        "small gold Swiss"
       ],
       "why": "Материал (*gold*) — всегда последним."
      },
      {
       "a": [
        "Swiss small gold"
       ],
       "why": "Размер (*small*) идёт раньше «откуда» (*Swiss*)."
      }
     ],
     "other": "Порядок: размер – откуда – материал.",
     "retry": {
      "q": "She wore a ___ scarf. (Chinese, silk, blue)",
      "answers": [
       "blue Chinese silk"
      ],
      "why": "Цвет (*blue*) → откуда (*Chinese*) → материал (*silk*).",
      "wrong": [
       {
        "a": [
         "Chinese silk blue"
        ],
        "why": "Это порядок из скобок, а нужен свой: цвет – откуда – материал."
       },
       {
        "a": [
         "blue silk Chinese"
        ],
        "why": "Материал (*silk*) — всегда последним."
       },
       {
        "a": [
         "Chinese blue silk"
        ],
        "why": "Цвет (*blue*) идёт раньше «откуда» (*Chinese*)."
       }
      ],
      "other": "Порядок: цвет – откуда – материал."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь ещё одно слово",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал. И проверь a / an: его выбираем по первому прилагательному.",
   "items": [
    {
     "src": "a red car",
     "task": "Добавь *big* в нужное место. Напиши всю фразу.",
     "answers": [
      "a big red car"
     ],
     "why": "Размер (*big*) — раньше цвета (*red*).",
     "wrong": [
      {
       "a": [
        "a red big car"
       ],
       "why": "Размер идёт раньше цвета: *a big red car*."
      }
     ],
     "other": "a + размер + цвет + car.",
     "retry": {
      "src": "a green jumper",
      "task": "Добавь *woollen* в нужное место. Напиши всю фразу.",
      "answers": [
       "a green woollen jumper"
      ],
      "why": "Материал (*woollen*) — последним, после цвета.",
      "wrong": [
       {
        "a": [
         "a woollen green jumper"
        ],
        "why": "Материал — всегда последним: *a green woollen jumper*."
       }
      ],
      "other": "a + цвет + материал + jumper."
     }
    },
    {
     "src": "a wooden table",
     "task": "Добавь *lovely* в нужное место. Напиши всю фразу.",
     "answers": [
      "a lovely wooden table"
     ],
     "why": "Мнение (*lovely*) — всегда первым.",
     "wrong": [
      {
       "a": [
        "a wooden lovely table"
       ],
       "why": "Мнение — всегда первым, а материал — последним: *a lovely wooden table*."
      }
     ],
     "other": "a + мнение + материал + table.",
     "retry": {
      "src": "a leather bag",
      "task": "Добавь *beautiful* в нужное место. Напиши всю фразу.",
      "answers": [
       "a beautiful leather bag"
      ],
      "why": "Мнение (*beautiful*) — всегда первым.",
      "wrong": [
       {
        "a": [
         "a leather beautiful bag"
        ],
        "why": "Мнение — всегда первым, а материал — последним: *a beautiful leather bag*."
       }
      ],
      "other": "a + мнение + материал + bag."
     }
    },
    {
     "src": "an old house",
     "task": "Добавь *small* в нужное место. Напиши всю фразу.",
     "answers": [
      "a small old house"
     ],
     "why": "Размер (*small*) — раньше возраста (*old*). Первое слово теперь *small* — значит, *a*.",
     "wrong": [
      {
       "a": [
        "an small old house"
       ],
       "why": "Первое прилагательное теперь *small* (с согласной) — нужно *a*."
      },
      {
       "a": [
        "an old small house",
        "a old small house"
       ],
       "why": "Размер (*small*) идёт раньше возраста (*old*): *a small old house*."
      }
     ],
     "other": "Размер раньше возраста. И проверь a / an.",
     "retry": {
      "src": "an Italian car",
      "task": "Добавь *new* в нужное место. Напиши всю фразу.",
      "answers": [
       "a new Italian car"
      ],
      "why": "Возраст (*new*) — раньше «откуда» (*Italian*). Первое слово теперь *new* — значит, *a*.",
      "wrong": [
       {
        "a": [
         "an new Italian car"
        ],
        "why": "Первое прилагательное теперь *new* (с согласной) — нужно *a*."
       },
       {
        "a": [
         "an Italian new car",
         "a Italian new car"
        ],
        "why": "Возраст (*new*) идёт раньше «откуда» (*Italian*): *a new Italian car*."
       }
      ],
      "other": "Возраст раньше «откуда». И проверь a / an."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильный ли порядок?",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал.",
   "items": [
    {
     "q": "Правильно ли стоят прилагательные?",
     "rows": [
      {
       "s": "a nice big house",
       "ok": true,
       "why": "Верно: мнение → размер.",
       "brief": "мнение → размер."
      },
      {
       "s": "a silk blue scarf",
       "ok": false,
       "why": "Материал — последним: *a blue silk scarf*.",
       "brief": "silk — последним."
      },
      {
       "s": "a small round mirror",
       "ok": true,
       "why": "Верно: размер → форма.",
       "brief": "размер → форма."
      },
      {
       "s": "an Italian old car",
       "ok": false,
       "why": "Возраст — раньше «откуда»: *an old Italian car*.",
       "brief": "old — раньше Italian."
      },
      {
       "s": "a lovely white cotton shirt",
       "ok": true,
       "why": "Верно: мнение → цвет → материал.",
       "brief": "мнение → цвет → материал."
      },
      {
       "s": "a black small dog",
       "ok": false,
       "why": "Размер — раньше цвета: *a small black dog*.",
       "brief": "small — раньше black."
      }
     ],
     "why": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал.",
     "retry": {
      "q": "Правильно ли стоят прилагательные?",
      "rows": [
       {
        "s": "a horrible old coat",
        "ok": true,
        "why": "Верно: мнение → возраст.",
        "brief": "мнение → возраст."
       },
       {
        "s": "a leather brown belt",
        "ok": false,
        "why": "Материал — последним: *a brown leather belt*.",
        "brief": "leather — последним."
       },
       {
        "s": "a big square box",
        "ok": true,
        "why": "Верно: размер → форма.",
        "brief": "размер → форма."
       },
       {
        "s": "a Japanese little camera",
        "ok": false,
        "why": "Размер — раньше «откуда»: *a little Japanese camera*.",
        "brief": "little — раньше Japanese."
       },
       {
        "s": "a beautiful young woman",
        "ok": true,
        "why": "Верно: мнение → возраст.",
        "brief": "мнение → возраст."
       },
       {
        "s": "a round small table",
        "ok": false,
        "why": "Размер — раньше формы: *a small round table*.",
        "brief": "small — раньше round."
       }
      ],
      "why": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Порядок: мнение – размер – возраст – форма – цвет – откуда – материал.",
   "items": [
    {
     "q": "В трёх фразах порядок верный. Где ошибка?",
     "cards": [
      {
       "t": "a big old house",
       "why": "Размер → возраст — верно. Подходит."
      },
      {
       "t": "a nice red dress",
       "why": "Мнение → цвет — верно. Подходит."
      },
      {
       "t": "a wooden small box",
       "ok": true,
       "why": "Ошибка: материал — последним, размер — раньше: *a small wooden box*."
      },
      {
       "t": "a lovely French cake",
       "why": "Мнение → откуда — верно. Подходит."
      }
     ],
     "why": "Правильно: a small wooden box.",
     "retry": {
      "q": "В трёх фразах порядок верный. Где ошибка?",
      "cards": [
       {
        "t": "a long black coat",
        "why": "Размер → цвет — верно. Подходит."
       },
       {
        "t": "a beautiful silk dress",
        "why": "Мнение → материал — верно. Подходит."
       },
       {
        "t": "a new big car",
        "ok": true,
        "why": "Ошибка: размер идёт раньше возраста — *a big new car*."
       },
       {
        "t": "an old Chinese vase",
        "why": "Возраст → откуда — верно. Подходит."
       }
      ],
      "why": "Правильно: a big new car."
     }
    }
   ]
  }
 ]
};
