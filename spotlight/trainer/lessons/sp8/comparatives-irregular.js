/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-comparatives-irregular",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: better, worse, less, further, elder",
 "memo": {
  "rule": "Несколько слов сравниваются *по-своему*: никаких -er и more — эти формы просто запоминаем.",
  "table": {
   "head": [
    "Слово",
    "Сравниваем двоих",
    "Самый"
   ],
   "rows": [
    [
     "good\nхороший",
     "{p:better}\nлучше",
     "{b:the} {p:best}\nсамый лучший"
    ],
    [
     "bad\nплохой",
     "{p:worse}\nхуже",
     "{b:the} {p:worst}\nсамый плохой"
    ],
    [
     "many / much\nмного",
     "{p:more}\nбольше",
     "{b:the} {p:most}\nбольше всех"
    ],
    [
     "little\nмало",
     "{p:less}\nменьше",
     "{b:the} {p:least}\nменьше всех"
    ],
    [
     "far\nдалеко",
     "{p:farther} / {p:further}\nдальше",
     "{b:the} {p:farthest} / {p:furthest}\nсамый дальний"
    ]
   ]
  },
  "tables": [
   {
    "title": "farther или further?",
    "head": [
     "",
     "Когда и пример"
    ],
    "rows": [
     [
      "{p:farther}\n{p:further}",
      "*расстояние* — оба верны:\nMy school is {p:farther} than yours.\nМоя школа дальше, чем твоя."
     ],
     [
      "{p:further}",
      "*ещё, дополнительный* — только further:\n{p:further} information\nдополнительная информация"
     ]
    ]
   },
   {
    "title": "older или elder?",
    "head": [
     "",
     "Когда и пример"
    ],
    "rows": [
     [
      "{p:elder}\n{p:eldest}",
      "*только о семье*; elder — только перед словом:\nmy {p:elder} sister, the {p:eldest} of the three\nмоя старшая сестра, самая старшая из трёх"
     ],
     [
      "{p:older}\n{p:oldest}",
      "обо всех, и с *than*:\nHe's {p:older} than me.\nОн старше меня."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My new bike is gooder.",
    "good": "My new bike is better.",
    "why": "good → *better*."
   },
   {
    "bad": "the baddest day",
    "good": "the worst day",
    "why": "bad → worse → *the worst*."
   },
   {
    "bad": "He's elder than me.",
    "good": "He's older than me.",
    "why": "С *than* — только older."
   }
  ],
  "remember": "Не путай: {p:worse} — «хуже», {p:worst} — «самый плохой». {p:elder} — только о семье и только перед словом: my elder brother.",
  "note": "more — «больше»: more friends, more time. less — «меньше» о том, что не считается: less time, less money.",
  "examples": [
   {
    "en": "My English is better than it was last year.",
    "ru": "Мой английский лучше, чем в прошлом году."
   },
   {
    "en": "That was the worst day of my holiday.",
    "ru": "Это был худший день моих каникул."
   },
   {
    "en": "My elder brother lives farther from school than me.",
    "ru": "Мой старший брат живёт дальше от школы, чем я."
   },
   {
    "en": "For further information, ask your teacher.",
    "ru": "За дополнительной информацией обратись к учителю."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Особые формы",
   "hint": "good → better, bad → worse, many / much → more, little → less, far → farther / further, old (о семье) → elder.",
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
       "l": "many / much",
       "r": "more",
       "why": "many / much → *more* → the most."
      },
      {
       "l": "little",
       "r": "less",
       "why": "little → *less* → the least."
      },
      {
       "l": "far",
       "r": "farther / further",
       "why": "far → *farther / further* → the farthest / the furthest."
      },
      {
       "l": "old (о брате, сестре)",
       "r": "elder",
       "why": "О членах семьи — *elder*: my elder brother."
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
        "l": "many / much",
        "r": "the most",
        "why": "many / much → more → *the most*."
       },
       {
        "l": "little",
        "r": "the least",
        "why": "little → less → *the least*."
       },
       {
        "l": "far",
        "r": "the farthest / the furthest",
        "why": "far → *the farthest / the furthest*."
       },
       {
        "l": "old (о брате, сестре)",
        "r": "the eldest",
        "why": "О членах семьи — *the eldest*: the eldest son."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "good → better → the best; bad → worse → the worst; little → less → the least. С than — older, а не elder. «Дополнительный» — только further.",
   "items": [
    {
     "q": "This pizza is ___ than the one we had last week.",
     "opts": [
      {
       "t": "better",
       "ok": true,
       "why": "good → *better*: «лучше»."
      },
      {
       "t": "gooder",
       "why": "У good особая форма: *better*. gooder не бывает."
      },
      {
       "t": "best",
       "why": "best — «самый лучший». Здесь двое и than: *better*."
      }
     ],
     "retry": {
      "q": "My marks this term are ___ than last term. I'm so happy!",
      "opts": [
       {
        "t": "better",
        "ok": true,
        "why": "good → *better*: «лучше»."
       },
       {
        "t": "more good",
        "why": "У good особая форма, more не нужно: *better*."
       },
       {
        "t": "the best",
        "why": "the best — «самые лучшие». Здесь двое и than: *better*."
       }
      ]
     }
    },
    {
     "q": "That was the ___ day of my life. I lost my phone and missed the bus!",
     "opts": [
      {
       "t": "worst",
       "ok": true,
       "why": "the + «самый плохой»: bad → worse → *the worst*."
      },
      {
       "t": "worse",
       "why": "worse — «хуже», сравнение двоих. После the — «самый»: *worst*."
      },
      {
       "t": "baddest",
       "why": "У bad особая форма: *the worst*. baddest не бывает."
      }
     ],
     "retry": {
      "q": "It's the ___ restaurant in town. The food is terrible!",
      "opts": [
       {
        "t": "worst",
        "ok": true,
        "why": "the + «самый плохой»: *the worst*."
       },
       {
        "t": "baddest",
        "why": "У bad особая форма: *the worst*. baddest не бывает."
       },
       {
        "t": "worse",
        "why": "worse — «хуже», сравнение двоих. После the — *worst*."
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
       "why": "С *than* — только *older*: older than me."
      },
      {
       "t": "elder",
       "why": "elder ставят только перед словом (my elder brother), не с than. Здесь *older*."
      },
      {
       "t": "eldest",
       "why": "eldest — «самый старший». Здесь двое и than: *older*."
      }
     ],
     "retry": {
      "q": "Grandpa is ___ than Grandma.",
      "opts": [
       {
        "t": "older",
        "ok": true,
        "why": "С *than* — только *older*: older than Grandma."
       },
       {
        "t": "elder",
        "why": "elder ставят только перед словом (my elder sister), не с than. Здесь *older*."
       },
       {
        "t": "oldest",
        "why": "oldest — «самый старый». Здесь двое и than: *older*."
       }
      ]
     }
    },
    {
     "q": "I've got ___ free time than my brother. I have football practice every day.",
     "opts": [
      {
       "t": "less",
       "ok": true,
       "why": "little → *less*: «меньше» времени."
      },
      {
       "t": "littler",
       "why": "У little в значении «мало» особая форма: *less*."
      },
      {
       "t": "more",
       "why": "more — «больше». А тренировки каждый день — времени *меньше*: *less*."
      }
     ],
     "retry": {
      "q": "My dad eats the ___ sugar in our family. He doesn't like sweet things.",
      "opts": [
       {
        "t": "least",
        "ok": true,
        "why": "little → less → *the least*: «меньше всех»."
       },
       {
        "t": "less",
        "why": "less — «меньше», сравнение двоих. После the — *least*."
       },
       {
        "t": "littlest",
        "why": "У little в значении «мало» особая форма: *the least*."
       }
      ]
     }
    },
    {
     "q": "For ___ information, visit our school website.",
     "opts": [
      {
       "t": "further",
       "ok": true,
       "why": "«Дополнительная информация» — только *further*."
      },
      {
       "t": "farther",
       "why": "farther — только о расстоянии. «Дополнительный» — *further*."
      },
      {
       "t": "more far",
       "why": "У far особые формы: farther / further. «Дополнительный» — *further*."
      }
     ],
     "retry": {
      "q": "Is there any ___ news about the school trip?",
      "opts": [
       {
        "t": "further",
        "ok": true,
        "why": "«Новые, дополнительные новости» — только *further*."
       },
       {
        "t": "farther",
        "why": "farther — только о расстоянии. «Дополнительный» — *further*."
       },
       {
        "t": "farer",
        "why": "У far особые формы: farther / further. Здесь *further*."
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
   "hint": "Есть than — сравниваем двоих: better, worse, more, less, older. Есть the — «самый»: best, worst, most, least, farthest / furthest.",
   "items": [
    {
     "q": "Today the weather is ___ (bad) than yesterday.",
     "answers": [
      "worse"
     ],
     "why": "bad → *worse*: «хуже».",
     "wrong": [
      {
       "a": [
        "badder",
        "more bad"
       ],
       "why": "У bad особая форма: *worse*."
      },
      {
       "a": [
        "worst",
        "the worst"
       ],
       "why": "worst — «самый плохой». Здесь двое и than: *worse*."
      }
     ],
     "other": "bad → worse.",
     "retry": {
      "q": "My cold is ___ (bad) today than yesterday.",
      "answers": [
       "worse"
      ],
      "why": "bad → *worse*: «хуже».",
      "wrong": [
       {
        "a": [
         "badder",
         "more bad"
        ],
        "why": "У bad особая форма: *worse*."
       },
       {
        "a": [
         "worst",
         "the worst"
        ],
        "why": "worst — «самый плохой». Здесь двое и than: *worse*."
       }
      ],
      "other": "bad → worse."
     }
    },
    {
     "q": "Lily is the ___ (good) dancer in our school.",
     "answers": [
      "best"
     ],
     "why": "the + good → *best*: «самая лучшая».",
     "wrong": [
      {
       "a": [
        "goodest",
        "most good"
       ],
       "why": "У good особая форма: *the best*."
      },
      {
       "a": [
        "better"
       ],
       "why": "better — «лучше», сравнение двоих. После the — *best*."
      }
     ],
     "other": "good → better → the best.",
     "retry": {
      "q": "This is the ___ (good) café in the city.",
      "answers": [
       "best"
      ],
      "why": "the + good → *best*: «самое лучшее».",
      "wrong": [
       {
        "a": [
         "goodest",
         "most good"
        ],
        "why": "У good особая форма: *the best*."
       },
       {
        "a": [
         "better"
        ],
        "why": "better — «лучше», сравнение двоих. После the — *best*."
       }
      ],
      "other": "good → better → the best."
     }
    },
    {
     "q": "Of all my friends, Sam lives the ___ (far) from school.",
     "answers": [
      "farthest",
      "furthest"
     ],
     "why": "О расстоянии — *farthest* или *furthest*, оба верны.",
     "wrong": [
      {
       "a": [
        "farest",
        "most far"
       ],
       "why": "У far особые формы: *farthest / furthest*."
      },
      {
       "a": [
        "farther",
        "further"
       ],
       "why": "Это «дальше», сравнение двоих. После the — *farthest / furthest*."
      }
     ],
     "other": "far → the farthest / the furthest.",
     "retry": {
      "q": "Which planet is the ___ (far) from the Sun?",
      "answers": [
       "farthest",
       "furthest"
      ],
      "why": "О расстоянии — *farthest* или *furthest*, оба верны.",
      "wrong": [
       {
        "a": [
         "farest",
         "most far"
        ],
        "why": "У far особые формы: *farthest / furthest*."
       },
       {
        "a": [
         "farther",
         "further"
        ],
        "why": "Это «дальше», сравнение двоих. После the — *farthest / furthest*."
       }
      ],
      "other": "far → the farthest / the furthest."
     }
    },
    {
     "q": "My brother is three years ___ (old) than me.",
     "answers": [
      "older"
     ],
     "why": "С than — *older*: older than me.",
     "wrong": [
      {
       "a": [
        "elder"
       ],
       "why": "elder ставят только перед словом (my elder brother), не с than. Здесь *older*."
      },
      {
       "a": [
        "oldest",
        "eldest"
       ],
       "why": "Это «самый старший». Здесь двое и than: *older*."
      }
     ],
     "other": "С than — older.",
     "retry": {
      "q": "My grandpa is ___ (old) than my grandma.",
      "answers": [
       "older"
      ],
      "why": "С than — *older*: older than my grandma.",
      "wrong": [
       {
        "a": [
         "elder"
        ],
        "why": "elder ставят только перед словом (my elder sister), не с than. Здесь *older*."
       },
       {
        "a": [
         "oldest",
         "eldest"
        ],
        "why": "Это «самый старый». Здесь двое и than: *older*."
       }
      ],
      "other": "С than — older."
     }
    },
    {
     "q": "Ben has got the ___ (many) friends in our class.",
     "answers": [
      "most"
     ],
     "why": "the + many → *most*: «больше всех».",
     "wrong": [
      {
       "a": [
        "manyest",
        "mostest"
       ],
       "why": "У many особая форма: *the most*."
      },
      {
       "a": [
        "more"
       ],
       "why": "more — «больше», сравнение двоих. После the — *most*."
      }
     ],
     "other": "many → more → the most.",
     "retry": {
      "q": "Our team scored the ___ (many) goals this season.",
      "answers": [
       "most"
      ],
      "why": "the + many → *most*: «больше всех».",
      "wrong": [
       {
        "a": [
         "manyest",
         "mostest"
        ],
        "why": "У many особая форма: *the most*."
       },
       {
        "a": [
         "more"
        ],
        "why": "more — «больше», сравнение двоих. После the — *most*."
       }
      ],
      "other": "many → more → the most."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "«-ее» или «самый»?",
   "hint": "«Лучше, хуже, меньше, дальше» — сравниваем двоих. «Самый» — формы, перед которыми стоит the.",
   "items": [
    {
     "cols": [
      "Сравниваем двоих (-ее)",
      "Самый"
     ],
     "why": "better, worse, less, further — сравнение двоих; the best, the worst, the most, the eldest — «самый».",
     "cards": [
      {
       "t": "better",
       "c": 0,
       "why": "*better* — «лучше»."
      },
      {
       "t": "worse",
       "c": 0,
       "why": "*worse* — «хуже»."
      },
      {
       "t": "less",
       "c": 0,
       "why": "*less* — «меньше»."
      },
      {
       "t": "further",
       "c": 0,
       "why": "*further* — «дальше»."
      },
      {
       "t": "the best",
       "c": 1,
       "why": "*the best* — «самый лучший»."
      },
      {
       "t": "the worst",
       "c": 1,
       "why": "*the worst* — «самый плохой»."
      },
      {
       "t": "the most",
       "c": 1,
       "why": "*the most* — «больше всех»."
      },
      {
       "t": "the eldest",
       "c": 1,
       "why": "*the eldest* — «самый старший» в семье."
      }
     ],
     "retry": {
      "cols": [
       "Сравниваем двоих (-ее)",
       "Самый"
      ],
      "why": "more, older, farther, worse — сравнение двоих; the least, the furthest, the best, the worst — «самый».",
      "cards": [
       {
        "t": "more",
        "c": 0,
        "why": "*more* — «больше»."
       },
       {
        "t": "older",
        "c": 0,
        "why": "*older* — «старше»."
       },
       {
        "t": "farther",
        "c": 0,
        "why": "*farther* — «дальше»."
       },
       {
        "t": "worse",
        "c": 0,
        "why": "*worse* — «хуже»."
       },
       {
        "t": "the least",
        "c": 1,
        "why": "*the least* — «меньше всех»."
       },
       {
        "t": "the furthest",
        "c": 1,
        "why": "*the furthest* — «самый дальний»."
       },
       {
        "t": "the best",
        "c": 1,
        "why": "*the best* — «самый лучший»."
       },
       {
        "t": "the worst",
        "c": 1,
        "why": "*the worst* — «самый плохой»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После контрольной",
   "hint": "good → better, bad → worse, much → more. elder — только перед словом о семье; с than — older.",
   "items": [
    {
     "names": [
      "Amy",
      "Dan"
     ],
     "scene": "Эми и Дэн обсуждают контрольную по математике.",
     "lines": [
      {
       "who": 0,
       "t": "How was your maths test?"
      },
      {
       "who": 1,
       "t": "Not bad! My mark was ___ than last time.",
       "opts": [
        {
         "t": "better",
         "ok": true,
         "why": "good → *better*: «лучше, чем в прошлый раз»."
        },
        {
         "t": "gooder",
         "why": "У good особая форма: *better*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! Mine was ___ than last time. I made lots of mistakes.",
       "opts": [
        {
         "t": "worse",
         "ok": true,
         "why": "bad → *worse*: «хуже, чем в прошлый раз»."
        },
        {
         "t": "worst",
         "why": "worst — «самый плохой». Здесь двое и than: *worse*."
        },
        {
         "t": "badder",
         "why": "У bad особая форма: *worse*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. My ___ brother can help you. He's at university and he's great at maths.",
       "opts": [
        {
         "t": "elder",
         "ok": true,
         "why": "О брате, перед словом brother — *elder* (можно и older)."
        },
        {
         "t": "more old",
         "why": "У old так не говорят. О брате — *elder* brother (или older brother)."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? But he hasn't got much time, has he?"
      },
      {
       "who": 1,
       "t": "He's got ___ free time than me at weekends!",
       "opts": [
        {
         "t": "more",
         "ok": true,
         "why": "much → *more*: «больше времени»."
        },
        {
         "t": "much",
         "why": "Сравниваем двоих (than): much → *more*."
        },
        {
         "t": "most",
         "why": "most — «больше всех». Здесь двое и than: *more*."
        }
       ]
      }
     ],
     "why": "better, worse, more — сравнение двоих; elder brother — о семье, перед словом.",
     "retry": {
      "names": [
       "Kim",
       "Ollie"
      ],
      "scene": "Ким и Олли вспоминают футбольный сезон.",
      "lines": [
       {
        "who": 0,
        "t": "What a season! We were the ___ team in the league.",
        "opts": [
         {
          "t": "best",
          "ok": true,
          "why": "the + good → *the best*: «самая лучшая»."
         },
         {
          "t": "better",
          "why": "better — «лучше», сравнение двоих. После the — *best*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and last year we were the ___.",
        "opts": [
         {
          "t": "worst",
          "ok": true,
          "why": "the + bad → *the worst*: «самые худшие»."
         },
         {
          "t": "worse",
          "why": "worse — «хуже», сравнение двоих. После the — *worst*."
         },
         {
          "t": "baddest",
          "why": "У bad особая форма: *the worst*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Your ___ sister scored ten goals, didn't she?",
        "opts": [
         {
          "t": "eldest",
          "ok": true,
          "why": "О семье, перед словом sister — *eldest*: самая старшая (можно и oldest)."
         },
         {
          "t": "most old",
          "why": "У old так не говорят. О сестре — *eldest* sister (или oldest)."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And she ran the ___ in every match. She never stops!",
        "opts": [
         {
          "t": "farthest",
          "ok": true,
          "why": "О расстоянии: far → *the farthest* (можно и the furthest)."
         },
         {
          "t": "most far",
          "why": "У far особые формы: *the farthest / the furthest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And our goalkeeper had the ___ work to do all year!",
        "opts": [
         {
          "t": "least",
          "ok": true,
          "why": "little → less → *the least*: «меньше всего» работы."
         },
         {
          "t": "less",
          "why": "less — «меньше», сравнение двоих. После the — *least*."
         }
        ]
       }
      ],
      "why": "the best, the worst, the farthest, the least work — «самый»; eldest sister — о семье."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни",
   "hint": "good → better / the best, bad → worse / the worst. О брате или сестре перед словом — elder / eldest (можно и older / oldest).",
   "items": [
    {
     "src": "My old phone was good. My new phone is very good. (my new phone / good / my old phone)",
     "task": "Напиши одно предложение со сравнением.",
     "answers": [
      "My new phone is better than my old phone.",
      "My new phone is better than my old one."
     ],
     "why": "good → *better*: My new phone is *better than* my old phone.",
     "wrong": [
      {
       "a": [
        "My new phone is gooder than my old phone.",
        "My new phone is more good than my old phone."
       ],
       "why": "У good особая форма: *better*."
      },
      {
       "a": [
        "My new phone is the best than my old phone."
       ],
       "why": "Двое и than — *better*, а не the best."
      }
     ],
     "other": "Схема: My new phone is + better + than + my old phone.",
     "retry": {
      "src": "Yesterday's lesson was good. Today's lesson was very good. (today's lesson / good / yesterday's lesson)",
      "task": "Напиши одно предложение со сравнением.",
      "answers": [
       "Today's lesson was better than yesterday's lesson.",
       "Today's lesson was better than yesterday's."
      ],
      "why": "good → *better*: Today's lesson was *better than* yesterday's lesson.",
      "wrong": [
       {
        "a": [
         "Today's lesson was gooder than yesterday's lesson.",
         "Today's lesson was more good than yesterday's lesson."
        ],
        "why": "У good особая форма: *better*."
       },
       {
        "a": [
         "Today's lesson was the best than yesterday's lesson."
        ],
        "why": "Двое и than — *better*, а не the best."
       }
      ],
      "other": "Схема: Today's lesson was + better + than + yesterday's lesson."
     }
    },
    {
     "src": "Our team lost every match this year. (we / bad / team / in the league)",
     "task": "Напиши, кто самый.",
     "answers": [
      "We are the worst team in the league.",
      "We're the worst team in the league.",
      "We were the worst team in the league."
     ],
     "why": "bad → worse → *the worst*: We are *the worst* team in the league.",
     "wrong": [
      {
       "a": [
        "We are the baddest team in the league.",
        "We're the baddest team in the league."
       ],
       "why": "У bad особая форма: *the worst*."
      },
      {
       "a": [
        "We are the worse team in the league.",
        "We're the worse team in the league."
       ],
       "why": "worse — «хуже». «Самый плохой» — *the worst*."
      }
     ],
     "other": "Схема: We are + the worst + team + in the league.",
     "retry": {
      "src": "Sam got 2 out of 10. Nobody got a lower mark. (Sam's mark / bad / in the class)",
      "task": "Напиши, чья оценка самая.",
      "answers": [
       "Sam's mark was the worst in the class.",
       "Sam's mark is the worst in the class."
      ],
      "why": "bad → worse → *the worst*: Sam's mark was *the worst* in the class.",
      "wrong": [
       {
        "a": [
         "Sam's mark was the baddest in the class."
        ],
        "why": "У bad особая форма: *the worst*."
       },
       {
        "a": [
         "Sam's mark was the worse in the class."
        ],
        "why": "worse — «хуже». «Самый плохой» — *the worst*."
       }
      ],
      "other": "Схема: Sam's mark was + the worst + in the class."
     }
    },
    {
     "src": "Kate is 20, Mia is 17 and Lucy is 14. They are sisters. (Kate / old / of the three sisters)",
     "task": "Напиши, кто самая старшая.",
     "answers": [
      "Kate is the eldest of the three sisters.",
      "Kate is the oldest of the three sisters."
     ],
     "why": "О сёстрах — *the eldest* (можно и the oldest): Kate is *the eldest of* the three sisters.",
     "wrong": [
      {
       "a": [
        "Kate is the elder of the three sisters.",
        "Kate is the older of the three sisters."
       ],
       "why": "Из трёх — «самая старшая»: *the eldest*."
      },
      {
       "a": [
        "Kate is eldest of the three sisters."
       ],
       "why": "Перед «самым» нужно *the*: the eldest."
      }
     ],
     "other": "Схема: Kate is + the eldest + of the three sisters.",
     "retry": {
      "src": "Tom is 18, Jack is 15 and Ben is 11. They are brothers. (Tom / old / of the three brothers)",
      "task": "Напиши, кто самый старший.",
      "answers": [
       "Tom is the eldest of the three brothers.",
       "Tom is the oldest of the three brothers."
      ],
      "why": "О братьях — *the eldest* (можно и the oldest): Tom is *the eldest of* the three brothers.",
      "wrong": [
       {
        "a": [
         "Tom is the elder of the three brothers.",
         "Tom is the older of the three brothers."
        ],
        "why": "Из трёх — «самый старший»: *the eldest*."
       },
       {
        "a": [
         "Tom is eldest of the three brothers."
        ],
        "why": "Перед «самым» нужно *the*: the eldest."
       }
      ],
      "other": "Схема: Tom is + the eldest + of the three brothers."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "good → better → the best, bad → worse → the worst, little → less → the least, far → further → the furthest.",
   "items": [
    {
     "q": "Четыре формы правильные, а одной не бывает. Какая лишняя?",
     "why": "better, worse, less, further — настоящие формы. gooder не бывает: good → better.",
     "cards": [
      {
       "t": "better",
       "why": "Правильно: good → *better*."
      },
      {
       "t": "worse",
       "why": "Правильно: bad → *worse*."
      },
      {
       "t": "less",
       "why": "Правильно: little → *less*."
      },
      {
       "t": "gooder",
       "ok": true,
       "why": "Такой формы нет: good → *better*."
      },
      {
       "t": "further",
       "why": "Правильно: far → *further*."
      }
     ],
     "retry": {
      "q": "Четыре формы правильные, а одной не бывает. Какая лишняя?",
      "why": "the best, the worst, the least, the furthest — настоящие формы. baddest не бывает: bad → the worst.",
      "cards": [
       {
        "t": "the best",
        "why": "Правильно: good → *the best*."
       },
       {
        "t": "the worst",
        "why": "Правильно: bad → *the worst*."
       },
       {
        "t": "the baddest",
        "ok": true,
        "why": "Такой формы нет: bad → *the worst*."
       },
       {
        "t": "the least",
        "why": "Правильно: little → *the least*."
       },
       {
        "t": "the furthest",
        "why": "Правильно: far → *the furthest*."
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
   "hint": "good → better, bad → worse → the worst. elder не ставят с than — там older.",
   "items": [
    {
     "s": "My new bike is gooder than my old one.",
     "bad": 4,
     "fix": [
      "better"
     ],
     "why": "good → *better*.",
     "wrong": [
      {
       "a": [
        "best"
       ],
       "why": "Двое и than — *better*."
      }
     ],
     "retry": {
      "s": "Her English is gooder than mine.",
      "bad": 3,
      "fix": [
       "better"
      ],
      "why": "good → *better*.",
      "wrong": [
       {
        "a": [
         "best"
        ],
        "why": "Двое и than — *better*."
       }
      ]
     }
    },
    {
     "s": "It was the baddest day of my holiday.",
     "bad": 3,
     "fix": [
      "worst"
     ],
     "why": "bad → worse → *the worst*.",
     "wrong": [
      {
       "a": [
        "worse"
       ],
       "why": "worse — «хуже». После the — *worst*."
      }
     ],
     "retry": {
      "s": "This is the worse café in town.",
      "bad": 3,
      "fix": [
       "worst"
      ],
      "why": "«Самое плохое» — *the worst*. worse — «хуже».",
      "wrong": [
       {
        "a": [
         "baddest"
        ],
        "why": "У bad особая форма: *the worst*."
       }
      ]
     }
    },
    {
     "s": "My sister is two years elder than me.",
     "bad": 5,
     "fix": [
      "older"
     ],
     "why": "С than — только *older*.",
     "wrong": [
      {
       "a": [
        "eldest",
        "oldest"
       ],
       "why": "Двое и than — *older*."
      }
     ],
     "retry": {
      "s": "Is your brother elder than you?",
      "bad": 3,
      "fix": [
       "older"
      ],
      "why": "С than — только *older*.",
      "wrong": [
       {
        "a": [
         "eldest",
         "oldest"
        ],
        "why": "Двое и than — *older*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "farther / further — о расстоянии оба верны; «дополнительный» — только further. elder — только перед словом о семье.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "good → better → the best, bad → worse → the worst, little → less → the least; elder — только перед словом о семье.",
     "rows": [
      {
       "s": "My school is farther from my house than yours.",
       "ok": true,
       "why": "О расстоянии — *farther* (можно и further). Верно.",
       "brief": "farther — о расстоянии."
      },
      {
       "s": "Please ask the teacher for further information.",
       "ok": true,
       "why": "«Дополнительная информация» — *further* information. Верно.",
       "brief": "further information — верно."
      },
      {
       "s": "My cousin is elder than me.",
       "ok": false,
       "why": "С than — только *older*: My cousin is older than me.",
       "brief": "Нужно older."
      },
      {
       "s": "I spend less money than my sister.",
       "ok": true,
       "why": "little → *less*: меньше денег. Верно.",
       "brief": "less money — верно."
      },
      {
       "s": "It's the baddest song on the album.",
       "ok": false,
       "why": "bad → worse → *the worst*: the worst song.",
       "brief": "Нужно the worst."
      },
      {
       "s": "This is the best book I know.",
       "ok": true,
       "why": "good → better → *the best*. Верно.",
       "brief": "the best — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "good → better → the best, bad → worse → the worst, much → more → the most; elder — только перед словом о семье.",
      "rows": [
       {
        "s": "My elder sister is a doctor.",
        "ok": true,
        "why": "О сестре, перед словом sister — *elder*. Верно.",
        "brief": "my elder sister — верно."
       },
       {
        "s": "Today I feel worse than yesterday.",
        "ok": true,
        "why": "bad → *worse*: «хуже». Верно.",
        "brief": "worse — верно."
       },
       {
        "s": "He's got more friends than me.",
        "ok": true,
        "why": "many → *more*: больше друзей. Верно.",
        "brief": "more friends — верно."
       },
       {
        "s": "This is the goodest pizza in town.",
        "ok": false,
        "why": "good → better → *the best*: the best pizza.",
        "brief": "Нужно the best."
       },
       {
        "s": "For farther information, call 0800 123.",
        "ok": false,
        "why": "«Дополнительная информация» — только *further* information.",
        "brief": "Нужно further."
       },
       {
        "s": "My brother is elder than my sister.",
        "ok": false,
        "why": "С than — только *older*: older than my sister.",
        "brief": "Нужно older."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Самый лучший / худший» — the best / the worst. «Меньше» — less + than.",
   "items": [
    {
     "ru": "Это лучший день в моей жизни!",
     "words": [
      "this",
      "is",
      "the",
      "best",
      "day",
      "of",
      "my",
      "life"
     ],
     "extra": [
      "better"
     ],
     "answer": "This is the best day of my life!",
     "why": "«Самый лучший» — *the best*: This is the best day of my life.",
     "extraWhy": {
      "better": "better — «лучше», сравнение двоих. «Самый лучший» — *the best*."
     },
     "other": "Начни с This is the best day …, потом of my life.",
     "retry": {
      "ru": "Это худший фильм года.",
      "words": [
       "this",
       "is",
       "the",
       "worst",
       "film",
       "of",
       "the",
       "year"
      ],
      "extra": [
       "worse"
      ],
      "answer": "This is the worst film of the year.",
      "why": "«Самый плохой» — *the worst*: This is the worst film of the year.",
      "extraWhy": {
       "worse": "worse — «хуже», сравнение двоих. «Самый плохой» — *the worst*."
      },
      "other": "Начни с This is the worst film …, потом of the year."
     }
    },
    {
     "ru": "У меня меньше свободного времени, чем у сестры.",
     "words": [
      "I",
      "have",
      "less",
      "free",
      "time",
      "than",
      "my",
      "sister"
     ],
     "extra": [
      "little"
     ],
     "answer": "I have less free time than my sister.",
     "why": "«Меньше» — little → *less*: I have less free time than my sister.",
     "extraWhy": {
      "little": "little — «мало». «Меньше, чем» — *less*."
     },
     "other": "Начни с I have less free time …, потом than my sister.",
     "retry": {
      "ru": "Сегодня у нас меньше домашней работы, чем вчера.",
      "words": [
       "we",
       "have",
       "less",
       "homework",
       "today",
       "than",
       "yesterday"
      ],
      "extra": [
       "little"
      ],
      "answer": "We have less homework today than yesterday.",
      "why": "«Меньше» — little → *less*: We have less homework today than yesterday.",
      "extraWhy": {
       "little": "little — «мало». «Меньше, чем» — *less*."
      },
      "other": "Начни с We have less homework today …, потом than yesterday.",
      "alt": [
       "Today we have less homework than yesterday."
      ]
     }
    }
   ]
  }
 ]
};
