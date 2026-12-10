/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-comparatives-irregular",
 "grade": 9,
 "group": "10+",
 "module": "Module 5 · Art & Literature",
 "topic": "Comparatives & Superlatives",
 "title": "better, worse, further, eldest: неправильные формы",
 "memo": {
  "rule": "Несколько слов образуют степени сравнения по-своему — их надо просто запомнить. У *far* два одинаковых варианта, а у *old* есть особые формы *elder / eldest* — для семьи.",
  "table": {
   "head": [
    "Слово",
    "Двоих\n(… than)",
    "Из всех\n(the …)"
   ],
   "rows": [
    [
     "good\nхороший",
     "{o:better}\nлучше",
     "{b:the} {o:best}\nлучший"
    ],
    [
     "bad\nплохой",
     "{o:worse}\nхуже",
     "{b:the} {o:worst}\nхудший"
    ],
    [
     "many / much\nмного",
     "{o:more}\nбольше",
     "{b:the} {o:most}\nбольше всех"
    ],
    [
     "little\nмало",
     "{o:less}\nменьше",
     "{b:the} {o:least}\nменьше всех"
    ],
    [
     "far\nдалеко",
     "{o:farther}\n{o:further}\nдальше",
     "{b:the} {o:farthest}\n{b:the} {o:furthest}\nсамый дальний"
    ],
    [
     "old\nстарый",
     "{o:older}\n{p:elder}\nстарше",
     "{b:the} {o:oldest}\n{b:the} {p:eldest}\nсамый старший"
    ]
   ]
  },
  "tables": [
   {
    "title": "older или elder?",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{o:older}\n{o:oldest}",
      "всегда можно;\nс *than* — только older",
      "My brother is {o:older} {b:than} me.\nМой брат старше меня."
     ],
     [
      "{p:elder}\n{p:eldest}",
      "только о семье и только перед словом (sister, son…)",
      "my {p:elder} sister\nмоя старшая сестра"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "gooder",
    "good": "better",
    "why": "good — неправильное слово: better, the best."
   },
   {
    "bad": "the baddest",
    "good": "the worst",
    "why": "bad — неправильное слово: worse, the worst."
   },
   {
    "bad": "elder than me",
    "good": "older than me",
    "why": "С *than* — только older."
   }
  ],
  "remember": "good → better → the best; bad → worse → the worst; many / much → more → the most; little → less → the least; far → farther / further. *elder, eldest* — только о членах семьи и без than.",
  "note": "О расстоянии *farther* и *further* значат одно и то же: The museum is farther / further than the park.",
  "examples": [
   {
    "en": "Her second novel was better than her first.",
    "ru": "Её второй роман был лучше первого."
   },
   {
    "en": "That was the worst film I've ever seen.",
    "ru": "Это был худший фильм, который я видел."
   },
   {
    "en": "My elder brother reads more books than me.",
    "ru": "Мой старший брат читает больше книг, чем я."
   },
   {
    "en": "The gallery is further from the station than the theatre.",
    "ru": "Галерея дальше от вокзала, чем театр."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Формы неправильных слов",
   "say": "Соедини слово с его формами.",
   "hint": "good — better — the best; bad — worse — the worst; much — more — the most; little — less — the least; far — further — the furthest.",
   "items": [
    {
     "pairs": [
      {
       "l": "good",
       "r": "better — the best",
       "why": "good → *better* → *the best*."
      },
      {
       "l": "bad",
       "r": "worse — the worst",
       "why": "bad → *worse* → *the worst*."
      },
      {
       "l": "much",
       "r": "more — the most",
       "why": "much → *more* → *the most*."
      },
      {
       "l": "little",
       "r": "less — the least",
       "why": "little → *less* → *the least*."
      },
      {
       "l": "far",
       "r": "further — the furthest",
       "why": "far → *further* (farther) → *the furthest* (farthest)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "better",
        "r": "лучше",
        "why": "*better* — «лучше», от good."
       },
       {
        "l": "worse",
        "r": "хуже",
        "why": "*worse* — «хуже», от bad."
       },
       {
        "l": "less",
        "r": "меньше",
        "why": "*less* — «меньше», от little."
       },
       {
        "l": "more",
        "r": "больше",
        "why": "*more* — «больше», от many / much."
       },
       {
        "l": "further",
        "r": "дальше",
        "why": "*further* — «дальше», от far."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "good → better → the best; bad → worse → the worst; little → less → the least. С *than* — older, не elder.",
   "items": [
    {
     "q": "This is the ___ book I've ever read — I couldn't stop reading!",
     "opts": [
      {
       "t": "best",
       "ok": true,
       "why": "Лучшая из всех книг — *the best*."
      },
      {
       "t": "goodest",
       "why": "good — неправильное слово: *the best*, а не goodest."
      },
      {
       "t": "better",
       "why": "После *the*, когда выбираем из всех книг, — превосходная степень: the *best*."
      }
     ],
     "retry": {
      "q": "It was the ___ concert of my life — the sound was terrible!",
      "opts": [
       {
        "t": "worst",
        "ok": true,
        "why": "Худший из всех концертов — *the worst*."
       },
       {
        "t": "baddest",
        "why": "bad — неправильное слово: *the worst*, а не baddest."
       },
       {
        "t": "worse",
        "why": "После *the*, когда выбираем из всех концертов, — превосходная степень: the *worst*."
       }
      ]
     }
    },
    {
     "q": "My brother is two years ___ than me.",
     "opts": [
      {
       "t": "older",
       "ok": true,
       "why": "С *than* — только *older*."
      },
      {
       "t": "elder",
       "why": "*elder* ставят только перед словом: my elder brother. С than — *older*."
      },
      {
       "t": "eldest",
       "why": "Сравниваем двоих с than — сравнительная степень *older*."
      }
     ],
     "retry": {
      "q": "Is your cousin ___ than you?",
      "opts": [
       {
        "t": "older",
        "ok": true,
        "why": "С *than* — только *older*."
       },
       {
        "t": "elder",
        "why": "*elder* ставят только перед словом: my elder cousin. С than — *older*."
       },
       {
        "t": "oldest",
        "why": "Сравниваем двоих с than — сравнительная степень *older*."
       }
      ]
     }
    },
    {
     "q": "I have ___ free time than my sister — I go to music school every day.",
     "opts": [
      {
       "t": "less",
       "ok": true,
       "why": "«Меньше, чем» — *less* than (от little)."
      },
      {
       "t": "littler",
       "why": "little — неправильное слово: *less*, а не littler."
      },
      {
       "t": "least",
       "why": "*the least* — «меньше всех». Сравниваем двоих с than — *less*."
      }
     ],
     "retry": {
      "q": "Our school spends ___ money on art than on sport.",
      "opts": [
       {
        "t": "less",
        "ok": true,
        "why": "«Меньше, чем» — *less* than (от little)."
       },
       {
        "t": "littler",
        "why": "little — неправильное слово: *less*, а не littler."
       },
       {
        "t": "least",
        "why": "*the least* — «меньше всех». Сравниваем двоих с than — *less*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь слово в нужную форму",
   "say": "Поставь слово из скобок в нужную форму. Для «самый» добавь the.",
   "hint": "good → better → the best; bad → worse → the worst; many → more → the most; far → farther / further.",
   "items": [
    {
     "q": "The play was ___ (good) than the film.",
     "answers": [
      "better"
     ],
     "why": "Сравниваем двоих с than: good → *better*.",
     "wrong": [
      {
       "a": [
        "gooder",
        "more good"
       ],
       "why": "good — неправильное слово: *better*."
      },
      {
       "a": [
        "best",
        "the best"
       ],
       "why": "Дальше *than* — сравниваем двоих: *better*."
      }
     ],
     "other": "good — неправильное слово. Дальше than.",
     "retry": {
      "q": "My second drawing was ___ (good) than my first.",
      "answers": [
       "better"
      ],
      "why": "Сравниваем двоих с than: good → *better*.",
      "wrong": [
       {
        "a": [
         "gooder",
         "more good"
        ],
        "why": "good — неправильное слово: *better*."
       },
       {
        "a": [
         "best",
         "the best"
        ],
        "why": "Дальше *than* — сравниваем двоих: *better*."
       }
      ],
      "other": "good — неправильное слово. Дальше than."
     }
    },
    {
     "q": "The weather was bad yesterday, but today it's even ___ (bad).",
     "answers": [
      "worse"
     ],
     "why": "«Ещё хуже» — even *worse*: bad → worse.",
     "wrong": [
      {
       "a": [
        "badder",
        "more bad"
       ],
       "why": "bad — неправильное слово: *worse*."
      },
      {
       "a": [
        "worst",
        "the worst"
       ],
       "why": "Сравниваем «вчера» и «сегодня» — сравнительная степень: *worse*."
      }
     ],
     "other": "bad — неправильное слово. Сравниваем два дня.",
     "retry": {
      "q": "The traffic is ___ (bad) today than yesterday.",
      "answers": [
       "worse"
      ],
      "why": "Сравниваем двоих с than: bad → *worse*.",
      "wrong": [
       {
        "a": [
         "badder",
         "more bad"
        ],
        "why": "bad — неправильное слово: *worse*."
       },
       {
        "a": [
         "worst",
         "the worst"
        ],
        "why": "Дальше *than* — сравниваем двоих: *worse*."
       }
      ],
      "other": "bad — неправильное слово. Дальше than."
     }
    },
    {
     "q": "Who has read ___ (many) books in your class?",
     "answers": [
      "the most"
     ],
     "why": "Больше всех в классе — *the most*: many → more → the most.",
     "wrong": [
      {
       "a": [
        "most"
       ],
       "why": "Перед превосходной степенью нужен *the*: the most."
      },
      {
       "a": [
        "more",
        "the more"
       ],
       "why": "Выбираем из всего класса — превосходная степень: *the most*."
      },
      {
       "a": [
        "the manyest",
        "manyest"
       ],
       "why": "many — неправильное слово: *the most*."
      }
     ],
     "other": "Выбираем из всего класса. Не забудь the.",
     "retry": {
      "q": "Which singer sold ___ (many) albums last year?",
      "answers": [
       "the most"
      ],
      "why": "Больше всех — *the most*: many → more → the most.",
      "wrong": [
       {
        "a": [
         "most"
        ],
        "why": "Перед превосходной степенью нужен *the*: the most."
       },
       {
        "a": [
         "more",
         "the more"
        ],
        "why": "Выбираем из всех певцов — превосходная степень: *the most*."
       },
       {
        "a": [
         "the manyest",
         "manyest"
        ],
        "why": "many — неправильное слово: *the most*."
       }
      ],
      "other": "Выбираем из всех певцов. Не забудь the."
     }
    },
    {
     "q": "The museum is ___ (far) from the station than the cinema.",
     "answers": [
      "farther",
      "further"
     ],
     "why": "Сравниваем двоих с than: far → *farther* или *further*.",
     "wrong": [
      {
       "a": [
        "farer",
        "more far"
       ],
       "why": "far — неправильное слово: *farther* или *further*."
      },
      {
       "a": [
        "farthest",
        "furthest",
        "the farthest",
        "the furthest"
       ],
       "why": "Дальше *than* — сравниваем двоих: farther / further."
      }
     ],
     "other": "far — неправильное слово. Подойдут оба варианта.",
     "retry": {
      "q": "The beach is ___ (far) from our hotel than we thought.",
      "answers": [
       "farther",
       "further"
      ],
      "why": "Сравниваем с тем, что думали, через than: far → *farther* или *further*.",
      "wrong": [
       {
        "a": [
         "farer",
         "more far"
        ],
        "why": "far — неправильное слово: *farther* или *further*."
       },
       {
        "a": [
         "farthest",
         "furthest",
         "the farthest",
         "the furthest"
        ],
        "why": "Дальше *than* — сравниваем двоих: farther / further."
       }
      ],
      "other": "far — неправильное слово. Подойдут оба варианта."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Неправильные слова: good, bad, many / much, little, far, old (elder, eldest).",
   "items": [
    {
     "q": "В четырёх парах форма верная. Где ошибка?",
     "cards": [
      {
       "t": "good — gooder",
       "ok": true,
       "why": "good — неправильное слово: *better*. Эта пара лишняя."
      },
      {
       "t": "bad — worse",
       "why": "bad → worse — верно."
      },
      {
       "t": "little — less",
       "why": "little → less — верно."
      },
      {
       "t": "much — more",
       "why": "much → more — верно."
      },
      {
       "t": "far — further",
       "why": "far → further — верно."
      }
     ],
     "why": "good → better, bad → worse, little → less, much → more, far → further / farther.",
     "retry": {
      "q": "В четырёх парах форма верная. Где ошибка?",
      "cards": [
       {
        "t": "bad — the baddest",
        "ok": true,
        "why": "bad — неправильное слово: *the worst*. Эта пара лишняя."
       },
       {
        "t": "good — the best",
        "why": "good → the best — верно."
       },
       {
        "t": "many — the most",
        "why": "many → the most — верно."
       },
       {
        "t": "little — the least",
        "why": "little → the least — верно."
       },
       {
        "t": "old — the eldest",
        "why": "old → the eldest (о семье) — верно."
       }
      ],
      "why": "good → the best, bad → the worst, many → the most, little → the least, old → the oldest / the eldest."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейный альбом",
   "hint": "good → better → the best; bad → worse → the worst; far → further; little → less. С than — older, не elder.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма показывает Джеку фотографии своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "Look, this is my brother Tom. He's an artist."
      },
      {
       "who": 1,
       "t": "Is he ___ than you?",
       "opts": [
        {
         "t": "older",
         "ok": true,
         "why": "С *than* — только *older*."
        },
        {
         "t": "elder",
         "why": "*elder* ставят только перед словом (my elder brother). С than — *older*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, ten years. His paintings are much ___ than mine.",
       "opts": [
        {
         "t": "better",
         "ok": true,
         "why": "«Намного лучше» — much *better*: good → better."
        },
        {
         "t": "gooder",
         "why": "good — неправильное слово: *better*."
        },
        {
         "t": "more good",
         "why": "good — неправильное слово: *better*, без more."
        }
       ]
      },
      {
       "who": 1,
       "t": "Your pictures are good too!"
      },
      {
       "who": 0,
       "t": "Thanks, but I'm the ___ artist in the family. I can't even draw a cat!",
       "opts": [
        {
         "t": "worst",
         "ok": true,
         "why": "Худший художник в семье — *the worst*."
        },
        {
         "t": "baddest",
         "why": "bad — неправильное слово: *the worst*."
        },
        {
         "t": "worse",
         "why": "После *the*, когда сравниваем со всей семьёй, — превосходная степень: the *worst*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! Where does Tom live now?"
      },
      {
       "who": 0,
       "t": "In Scotland. He lives ___ from us than our cousins.",
       "opts": [
        {
         "t": "further",
         "ok": true,
         "why": "«Дальше, чем» — *further* (или farther) than."
        },
        {
         "t": "farer",
         "why": "far — неправильное слово: *further* или *farther*."
        },
        {
         "t": "more far",
         "why": "far — неправильное слово: *further* или *farther*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Do you see him often?"
      },
      {
       "who": 0,
       "t": "Not really. We have ___ time together than before.",
       "opts": [
        {
         "t": "less",
         "ok": true,
         "why": "«Меньше времени, чем раньше» — *less* time than."
        },
        {
         "t": "littler",
         "why": "little — неправильное слово: *less*."
        },
        {
         "t": "least",
         "why": "*the least* — «меньше всех». Сравниваем с «раньше» через than — *less*."
        }
       ]
      }
     ],
     "why": "older than; good → better; bad → the worst; far → further; little → less.",
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Бен и Люси выходят из галереи и обсуждают выставку.",
      "lines": [
       {
        "who": 0,
        "t": "That was the ___ exhibition I've ever seen!",
        "opts": [
         {
          "t": "best",
          "ok": true,
          "why": "Лучшая из всех выставок — *the best*."
         },
         {
          "t": "goodest",
          "why": "good — неправильное слово: *the best*."
         },
         {
          "t": "better",
          "why": "После *the*, когда сравниваем со всеми выставками, — превосходная степень: the *best*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? For me, the last one was ___.",
        "opts": [
         {
          "t": "better",
          "ok": true,
          "why": "Сравниваем две выставки — *better*."
         },
         {
          "t": "gooder",
          "why": "good — неправильное слово: *better*."
         },
         {
          "t": "best",
          "why": "Сравниваем двоих (эту и прошлую) — сравнительная степень: *better*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe. But today the hall was quiet — there was ___ noise than last time.",
        "opts": [
         {
          "t": "less",
          "ok": true,
          "why": "«Меньше шума, чем» — *less* noise than."
         },
         {
          "t": "littler",
          "why": "little — неправильное слово: *less*."
         },
         {
          "t": "least",
          "why": "*the least* — «меньше всех». Сравниваем с прошлым разом через than — *less*."
         }
        ]
       },
       {
        "who": 1,
        "t": "True. But the café was ___ than last time. The coffee was cold!",
        "opts": [
         {
          "t": "worse",
          "ok": true,
          "why": "«Хуже, чем» — *worse* than: bad → worse."
         },
         {
          "t": "badder",
          "why": "bad — неправильное слово: *worse*."
         },
         {
          "t": "worst",
          "why": "Сравниваем двоих с than — сравнительная степень: *worse*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Next time let's go to the gallery near my house. It's a bit ___ from the centre than this one, but it's quiet.",
        "opts": [
         {
          "t": "farther",
          "ok": true,
          "why": "«Чуть дальше, чем» — a bit *farther* (или further) than."
         },
         {
          "t": "farer",
          "why": "far — неправильное слово: *farther* или *further*."
         },
         {
          "t": "farthest",
          "why": "Сравниваем две галереи с than — сравнительная степень: *farther*."
         }
        ]
       }
      ],
      "why": "good → better → the best; little → less; bad → worse; far → farther / further."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "older или elder?",
   "say": "Куда можно поставить elder, а где только older?",
   "hint": "*older* — всегда можно и только он с than. *elder* — только о семье и только перед словом (my elder sister).",
   "items": [
    {
     "cols": [
      "Только older",
      "Можно и elder"
     ],
     "cards": [
      {
       "t": "My brother is ___ than me.",
       "c": 0,
       "why": "С *than* — только older: older than me."
      },
      {
       "t": "my ___ sister",
       "c": 1,
       "why": "О семье и перед словом — можно *elder* sister (и older sister)."
      },
      {
       "t": "This painting is ___ than that one.",
       "c": 0,
       "why": "Картина — не член семьи, и есть than: только older."
      },
      {
       "t": "her ___ son",
       "c": 1,
       "why": "О семье и перед словом — можно *elder* son (и older son)."
      },
      {
       "t": "an ___ building",
       "c": 0,
       "why": "Здание — не член семьи: только older."
      },
      {
       "t": "their ___ daughter",
       "c": 1,
       "why": "О семье и перед словом — можно *elder* daughter (и older daughter)."
      }
     ],
     "why": "*elder* — только о членах семьи и только перед словом. С than и не о семье — older.",
     "retry": {
      "cols": [
       "Только older",
       "Можно и elder"
      ],
      "cards": [
       {
        "t": "Is Kate ___ than Ben?",
        "c": 0,
        "why": "С *than* — только older."
       },
       {
        "t": "my ___ brother",
        "c": 1,
        "why": "О семье и перед словом — можно *elder* brother (и older brother)."
       },
       {
        "t": "The castle is ___ than the church.",
        "c": 0,
        "why": "Замок — не член семьи, и есть than: только older."
       },
       {
        "t": "his ___ cousin",
        "c": 1,
        "why": "О семье и перед словом — можно *elder* cousin (и older cousin)."
       },
       {
        "t": "an ___ theatre",
        "c": 0,
        "why": "Театр — не член семьи: только older."
       },
       {
        "t": "our ___ sister",
        "c": 1,
        "why": "О семье и перед словом — можно *elder* sister (и older sister)."
       }
      ],
      "why": "*elder* — только о членах семьи и только перед словом. С than и не о семье — older."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "good → better → the best; bad → worse → the worst; «не так много» = *less … than*.",
   "items": [
    {
     "src": "My painting isn't as good as yours.",
     "task": "Начни с *Your painting* и используй сравнительную степень.",
     "answers": [
      "Your painting is better than mine."
     ],
     "why": "Моя картина не такая хорошая → твоя *лучше*: Your painting is better than mine.",
     "wrong": [
      {
       "a": [
        "Your painting is gooder than mine.",
        "Your painting is more good than mine."
       ],
       "why": "good — неправильное слово: *better*."
      },
      {
       "a": [
        "Your painting is the best than mine.",
        "Your painting is best than mine."
       ],
       "why": "Сравниваем двоих с than — *better*."
      },
      {
       "a": [
        "Your painting is better than my."
       ],
       "why": "После than — *mine* («моя»)."
      }
     ],
     "other": "Схема: Your painting + is + better + than mine.",
     "retry": {
      "src": "Our team isn't as bad as theirs.",
      "task": "Начни с *Their team* и используй сравнительную степень.",
      "answers": [
       "Their team is worse than ours."
      ],
      "why": "Наша команда не такая плохая → их команда *хуже*: Their team is worse than ours.",
      "wrong": [
       {
        "a": [
         "Their team is badder than ours.",
         "Their team is more bad than ours."
        ],
        "why": "bad — неправильное слово: *worse*."
       },
       {
        "a": [
         "Their team is the worst than ours.",
         "Their team is worst than ours."
        ],
        "why": "Сравниваем двоих с than — *worse*."
       }
      ],
      "other": "Схема: Their team + is + worse + than ours."
     }
    },
    {
     "src": "No other film this year was as bad as this one.",
     "task": "Начни с *This was* и используй превосходную степень.",
     "answers": [
      "This was the worst film this year.",
      "This was the worst film of the year."
     ],
     "why": "Ни один фильм не был таким плохим → этот *худший*: the worst film.",
     "wrong": [
      {
       "a": [
        "This was the baddest film this year.",
        "This was the baddest film of the year."
       ],
       "why": "bad — неправильное слово: *the worst*."
      },
      {
       "a": [
        "This was worst film this year.",
        "This was worst film of the year."
       ],
       "why": "Перед превосходной степенью нужен *the*."
      },
      {
       "a": [
        "This was the worse film this year.",
        "This was the worse film of the year."
       ],
       "why": "Выбираем из всех фильмов — превосходная степень: *the worst*."
      }
     ],
     "other": "Схема: This was + the worst film + this year.",
     "retry": {
      "src": "No other book in the shop is as good as this one.",
      "task": "Начни с *This is* и используй превосходную степень.",
      "answers": [
       "This is the best book in the shop."
      ],
      "why": "Ни одна книга не такая хорошая → эта *лучшая*: the best book in the shop.",
      "wrong": [
       {
        "a": [
         "This is the goodest book in the shop."
        ],
        "why": "good — неправильное слово: *the best*."
       },
       {
        "a": [
         "This is best book in the shop."
        ],
        "why": "Перед превосходной степенью нужен *the*."
       },
       {
        "a": [
         "This is the better book in the shop."
        ],
        "why": "Выбираем из всех книг — превосходная степень: *the best*."
       }
      ],
      "other": "Схема: This is + the best book + in the shop."
     }
    },
    {
     "src": "I don't have as much free time as my sister.",
     "task": "Начни с *I have* и используй *less*.",
     "answers": [
      "I have less free time than my sister."
     ],
     "why": "У меня не так много времени → у меня *меньше*: I have less free time than my sister.",
     "wrong": [
      {
       "a": [
        "I have littler free time than my sister."
       ],
       "why": "little — неправильное слово: *less*."
      },
      {
       "a": [
        "I have the least free time than my sister.",
        "I have least free time than my sister."
       ],
       "why": "Сравниваем двоих с than — *less*."
      },
      {
       "a": [
        "I have less free time as my sister."
       ],
       "why": "После less — *than*, а не as."
      }
     ],
     "other": "Схема: I have + less free time + than my sister.",
     "retry": {
      "src": "Tom doesn't eat as much sugar as his brother.",
      "task": "Начни с *Tom eats* и используй *less*.",
      "answers": [
       "Tom eats less sugar than his brother."
      ],
      "why": "Том ест не так много сахара → он ест *меньше*: Tom eats less sugar than his brother.",
      "wrong": [
       {
        "a": [
         "Tom eats littler sugar than his brother."
        ],
        "why": "little — неправильное слово: *less*."
       },
       {
        "a": [
         "Tom eats the least sugar than his brother.",
         "Tom eats least sugar than his brother."
        ],
        "why": "Сравниваем двоих с than — *less*."
       },
       {
        "a": [
         "Tom eats less sugar as his brother."
        ],
        "why": "После less — *than*, а не as."
       }
      ],
      "other": "Схема: Tom eats + less sugar + than his brother."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Неправильные слова: better, best, worse, worst, less, least. С than — только older.",
   "items": [
    {
     "s": "My sister is elder than me.",
     "bad": 3,
     "fix": [
      "older"
     ],
     "why": "С *than* — только *older*. elder ставят перед словом: my elder sister.",
     "pick": {
      "4": "*than* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Is your brother elder than you?",
      "bad": 3,
      "fix": [
       "older"
      ],
      "why": "С *than* — только *older*. elder ставят перед словом: my elder brother.",
      "pick": {
       "4": "*than* на месте. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "This is the baddest song on the album.",
     "bad": 3,
     "fix": [
      "worst"
     ],
     "why": "bad — неправильное слово: the *worst*.",
     "wrong": [
      {
       "a": [
        "worse"
       ],
       "why": "После *the*, когда выбираем из всех песен, — превосходная степень: *worst*."
      }
     ],
     "pick": {
      "2": "*the* на месте: перед превосходной степенью он нужен. Ошибка в следующем слове."
     },
     "retry": {
      "s": "It was the goodest day of the holiday.",
      "bad": 3,
      "fix": [
       "best"
      ],
      "why": "good — неправильное слово: the *best*.",
      "wrong": [
       {
        "a": [
         "better"
        ],
        "why": "После *the*, когда выбираем из всех дней, — превосходная степень: *best*."
       }
      ],
      "pick": {
       "2": "*the* на месте: перед превосходной степенью он нужен. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Today I have littler homework than yesterday.",
     "bad": 3,
     "fix": [
      "less"
     ],
     "why": "little — неправильное слово: *less* homework than.",
     "wrong": [
      {
       "a": [
        "least"
       ],
       "why": "*least* — «меньше всех», с the. Сравниваем два дня с than — *less*."
      }
     ],
     "pick": {
      "5": "*than* на месте. Ошибка раньше."
     },
     "retry": {
      "s": "There's littler space in this room than in that one.",
      "bad": 1,
      "fix": [
       "less"
      ],
      "why": "little — неправильное слово: *less* space than.",
      "wrong": [
       {
        "a": [
         "least"
        ],
        "why": "*least* — «меньше всех», с the. Сравниваем две комнаты с than — *less*."
       }
      ],
      "pick": {
       "6": "*than* на месте. Ошибка раньше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Неправильные слова надо помнить: better / best, worse / worst, more / most, less / least, further / farther. elder — только о семье и без than.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "This is the best novel of the year.",
       "ok": true,
       "why": "Всё верно: good → the best.",
       "brief": "the best — верно."
      },
      {
       "s": "The second film was more good than the first.",
       "ok": false,
       "why": "good — неправильное слово: *better* than.",
       "brief": "Нужно better."
      },
      {
       "s": "My elder sister is a musician.",
       "ok": true,
       "why": "Всё верно: о семье, перед словом sister — elder можно.",
       "brief": "elder sister — верно."
      },
      {
       "s": "My brother is elder than me.",
       "ok": false,
       "why": "С *than* — только *older*.",
       "brief": "Нужно older than."
      },
      {
       "s": "The castle is further from the town than the church.",
       "ok": true,
       "why": "Всё верно: far → further.",
       "brief": "further — верно."
      },
      {
       "s": "I have the less money in my family.",
       "ok": false,
       "why": "«Меньше всех» — *the least*.",
       "brief": "Нужно the least."
      }
     ],
     "why": "better / best, worse / worst, less / least, further / farther; elder — о семье, без than.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "That was the worst concert ever!",
        "ok": true,
        "why": "Всё верно: bad → the worst.",
        "brief": "the worst — верно."
       },
       {
        "s": "Today the weather is badder than yesterday.",
        "ok": false,
        "why": "bad — неправильное слово: *worse* than.",
        "brief": "Нужно worse."
       },
       {
        "s": "Their eldest son became a famous actor.",
        "ok": true,
        "why": "Всё верно: о семье, перед словом son — eldest можно.",
        "brief": "eldest son — верно."
       },
       {
        "s": "Kate is elder than Lucy.",
        "ok": false,
        "why": "С *than* — только *older*.",
        "brief": "Нужно older than."
       },
       {
        "s": "The station is farther from here than the museum.",
        "ok": true,
        "why": "Всё верно: far → farther.",
        "brief": "farther — верно."
       },
       {
        "s": "We had little time, but they had even littler.",
        "ok": false,
        "why": "little — неправильное слово: even *less*.",
        "brief": "Нужно less."
       }
      ],
      "why": "better / best, worse / worst, less / least, further / farther; elder — о семье, без than."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Неправильные формы: the worst, the best, further. Одно слово лишнее.",
   "items": [
    {
     "ru": "Это худший фильм, который я когда-либо видел.",
     "words": [
      "it's",
      "the",
      "worst",
      "film",
      "I've",
      "ever",
      "seen"
     ],
     "extra": [
      "baddest"
     ],
     "answer": "It's the worst film I've ever seen.",
     "why": "«Худший» — *the worst*: bad → worse → the worst.",
     "wrong": [
      {
       "a": "It's the worst film I've seen ever.",
       "why": "*ever* стоит перед seen: I've ever seen."
      }
     ],
     "extraWhy": {
      "baddest": "bad — неправильное слово: *the worst*."
     },
     "other": "Начни с It's the worst film, потом I've ever seen.",
     "retry": {
      "ru": "Это лучшая картина в галерее.",
      "words": [
       "this",
       "is",
       "the",
       "best",
       "painting",
       "in",
       "the",
       "gallery"
      ],
      "extra": [
       "goodest"
      ],
      "answer": "This is the best painting in the gallery.",
      "why": "«Лучшая» — *the best*: good → better → the best.",
      "wrong": [
       {
        "a": "This is the best in the gallery painting.",
        "why": "Сначала *the best painting*, потом in the gallery."
       }
      ],
      "extraWhy": {
       "goodest": "good — неправильное слово: *the best*."
      },
      "other": "Начни с This is the best painting, потом in the gallery."
     }
    },
    {
     "ru": "Наш дом дальше от школы, чем твой.",
     "words": [
      "our",
      "house",
      "is",
      "further",
      "from",
      "the",
      "school",
      "than",
      "yours"
     ],
     "extra": [
      "more"
     ],
     "answer": "Our house is further from the school than yours.",
     "why": "«Дальше, чем» — *further … than* (можно и farther).",
     "wrong": [
      {
       "a": "Your house is further from the school than ours.",
       "why": "Так получится «твой дом дальше». По условию дальше *наш*: Our house is further …"
      }
     ],
     "extraWhy": {
      "more": "*further* — уже сравнительная форма, more не нужно."
     },
     "other": "Начни с Our house is further, потом from the school и than yours.",
     "retry": {
      "ru": "Этот парк дальше от центра, чем музей.",
      "words": [
       "this",
       "park",
       "is",
       "further",
       "from",
       "the",
       "centre",
       "than",
       "the",
       "museum"
      ],
      "extra": [
       "more"
      ],
      "answer": "This park is further from the centre than the museum.",
      "why": "«Дальше, чем» — *further … than* (можно и farther).",
      "wrong": [
       {
        "a": "The museum is further from the centre than this park.",
        "why": "Так получится «музей дальше». По условию дальше *парк*: This park is further …"
       }
      ],
      "extraWhy": {
       "more": "*further* — уже сравнительная форма, more не нужно."
      },
      "other": "Начни с This park is further, потом from the centre и than the museum."
     }
    }
   ]
  }
 ]
};
