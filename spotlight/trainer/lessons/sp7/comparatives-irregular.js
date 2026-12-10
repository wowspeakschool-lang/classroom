/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-comparatives-irregular",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Comparatives & Superlatives",
 "title": "better, worse, less, further, elder",
 "memo": {
  "rule": "Несколько слов сравниваются не по правилам: никаких -er / -est и more / most, формы надо просто запомнить.",
  "table": {
   "head": [
    "Слово",
    "Сравниваем двоих",
    "Самый"
   ],
   "rows": [
    [
     "*good*\nхороший",
     "{p:better}\nлучше",
     "the {p:best}\nсамый лучший"
    ],
    [
     "*bad*\nплохой",
     "{p:worse}\nхуже",
     "the {p:worst}\nсамый плохой"
    ],
    [
     "*much / many*\nмного",
     "{p:more}\nбольше",
     "the {p:most}\nбольше всего"
    ],
    [
     "*little*\nмало",
     "{p:less}\nменьше",
     "the {p:least}\nменьше всего"
    ],
    [
     "*far*\nдалеко",
     "{p:farther}\n{p:further}\nдальше",
     "the {p:farthest}\nthe {p:furthest}\nдальше всего"
    ]
   ]
  },
  "tables": [
   {
    "title": "old: older или elder?",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{b:older}\n{b:oldest}",
      "всегда можно; после older — than",
      "My brother is {b:older} than me.\nМой брат старше меня."
     ],
     [
      "{p:elder}\n{p:eldest}",
      "только о родных и только *перед* словом",
      "my {p:elder} sister\nмоя старшая сестра"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "gooder",
    "good": "better",
    "why": "good — better — best."
   },
   {
    "bad": "more better",
    "good": "better",
    "why": "better уже значит «лучше» — more не нужно."
   },
   {
    "bad": "He's elder than me.",
    "good": "He's older than me.",
    "why": "После elder не ставят than."
   }
  ],
  "remember": "good — better — best, bad — worse — worst, much / many — more — most, little — less — least.",
  "note": "farther и further, когда говорим о расстоянии, значат одно и то же. little здесь — «мало», а не «маленький» (small — smaller).",
  "examples": [
   {
    "en": "My English is better than my French.",
    "ru": "Мой английский лучше, чем мой французский."
   },
   {
    "en": "It was the worst film of the year.",
    "ru": "Это был худший фильм года."
   },
   {
    "en": "I've got less free time than my sister.",
    "ru": "У меня меньше свободного времени, чем у сестры."
   },
   {
    "en": "My eldest brother lives further from the city.",
    "ru": "Мой самый старший брат живёт дальше от города."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Подбери пару",
   "say": "Соедини слово с его формой «больше, чем».",
   "hint": "good — better, bad — worse, many — more, little — less, far — farther/further.",
   "items": [
    {
     "pairs": [
      {
       "l": "good",
       "r": "better",
       "why": "good — *better* — best."
      },
      {
       "l": "bad",
       "r": "worse",
       "why": "bad — *worse* — worst."
      },
      {
       "l": "many",
       "r": "more",
       "why": "many — *more* — most."
      },
      {
       "l": "little",
       "r": "less",
       "why": "little — *less* — least."
      },
      {
       "l": "far",
       "r": "farther / further",
       "why": "far — *farther / further* — farthest / furthest."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "good",
        "r": "the best",
        "why": "good — better — *the best*."
       },
       {
        "l": "bad",
        "r": "the worst",
        "why": "bad — worse — *the worst*."
       },
       {
        "l": "much",
        "r": "the most",
        "why": "much — more — *the most*."
       },
       {
        "l": "little",
        "r": "the least",
        "why": "little — less — *the least*."
       },
       {
        "l": "far",
        "r": "the farthest / the furthest",
        "why": "far — farther / further — *the farthest / the furthest*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "У good, bad, far, old — свои формы. elder — только перед словом и только о родных.",
   "items": [
    {
     "q": "Your English is ___ than mine.",
     "opts": [
      {
       "t": "better",
       "ok": true,
       "why": "good — *better* — best."
      },
      {
       "t": "gooder",
       "why": "good сравнивается не по правилам: *better*."
      },
      {
       "t": "more good",
       "why": "good сравнивается не по правилам: *better*, без more."
      }
     ],
     "retry": {
      "q": "The film is ___ than the book.",
      "opts": [
       {
        "t": "worse",
        "ok": true,
        "why": "bad — *worse* — worst."
       },
       {
        "t": "badder",
        "why": "bad сравнивается не по правилам: *worse*."
       },
       {
        "t": "more bad",
        "why": "bad сравнивается не по правилам: *worse*, без more."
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
       "why": "После «старше» идёт than — значит, *older*."
      },
      {
       "t": "elder",
       "why": "*elder* ставят только перед словом (my elder brother). С than — *older*."
      },
      {
       "t": "oldest",
       "why": "*oldest* — «самый старший», с the. Здесь сравниваем двоих: *older*."
      }
     ],
     "retry": {
      "q": "Is your sister ___ than you?",
      "opts": [
       {
        "t": "older",
        "ok": true,
        "why": "После «старше» идёт than — значит, *older*."
       },
       {
        "t": "elder",
        "why": "*elder* ставят только перед словом (my elder sister). С than — *older*."
       },
       {
        "t": "more old",
        "why": "old — короткое слово: *older*, без more."
       }
      ]
     }
    },
    {
     "q": "We walked ___ than we planned and got really tired.",
     "opts": [
      {
       "t": "further",
       "ok": true,
       "why": "far — *further* (или farther) — «дальше»."
      },
      {
       "t": "farer",
       "why": "far сравнивается не по правилам: *further* / farther."
      },
      {
       "t": "more far",
       "why": "far сравнивается не по правилам: *further* / farther, без more."
      }
     ],
     "retry": {
      "q": "Who lives the ___ from school in your class?",
      "opts": [
       {
        "t": "farthest",
        "ok": true,
        "why": "far — farther — *the farthest* (или the furthest)."
       },
       {
        "t": "farest",
        "why": "far сравнивается не по правилам: *the farthest* / the furthest."
       },
       {
        "t": "most far",
        "why": "far сравнивается не по правилам: *the farthest* / the furthest, без most."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь слово в нужную форму",
   "hint": "Есть than — форма «больше, чем»; есть the — «самый». good — better — best, bad — worse — worst, much/many — more — most, little — less — least.",
   "items": [
    {
     "q": "I've got ___ (little) free time than my brother.",
     "answers": [
      "less"
     ],
     "why": "little — *less* — least. С than — *less*.",
     "wrong": [
      {
       "a": [
        "littler",
        "more little"
       ],
       "why": "little («мало») сравнивается не по правилам: *less*."
      },
      {
       "a": [
        "least",
        "the least"
       ],
       "why": "*least* — «меньше всего», с the. С than — *less*."
      }
     ],
     "other": "Есть *than* — нужна форма «меньше».",
     "retry": {
      "q": "We had ___ (little) homework yesterday than today.",
      "answers": [
       "less"
      ],
      "why": "little — *less* — least. С than — *less*.",
      "wrong": [
       {
        "a": [
         "littler",
         "more little"
        ],
        "why": "little («мало») сравнивается не по правилам: *less*."
       },
       {
        "a": [
         "least",
         "the least"
        ],
        "why": "*least* — «меньше всего», с the. С than — *less*."
       }
      ],
      "other": "Есть *than* — нужна форма «меньше»."
     }
    },
    {
     "q": "This is the ___ (bad) day of my life!",
     "answers": [
      "worst"
     ],
     "why": "bad — worse — *the worst*.",
     "wrong": [
      {
       "a": [
        "baddest",
        "badest",
        "most bad"
       ],
       "why": "bad сравнивается не по правилам: *worst*."
      },
      {
       "a": [
        "worse"
       ],
       "why": "*worse* — «хуже», для двоих с than. После the — «самый»: *worst*."
      }
     ],
     "other": "Перед пропуском *the* — нужна форма «самый плохой».",
     "retry": {
      "q": "Who is the ___ (good) player in your team?",
      "answers": [
       "best"
      ],
      "why": "good — better — *the best*.",
      "wrong": [
       {
        "a": [
         "goodest",
         "most good"
        ],
        "why": "good сравнивается не по правилам: *best*."
       },
       {
        "a": [
         "better"
        ],
        "why": "*better* — «лучше», для двоих с than. После the — «самый»: *best*."
       }
      ],
      "other": "Перед пропуском *the* — нужна форма «самый лучший»."
     }
    },
    {
     "q": "Our team scored ___ (many) goals than theirs.",
     "answers": [
      "more"
     ],
     "why": "many — *more* — most. С than — *more*.",
     "wrong": [
      {
       "a": [
        "manier",
        "manyer"
       ],
       "why": "many сравнивается не по правилам: *more*."
      },
      {
       "a": [
        "most",
        "the most"
       ],
       "why": "*most* — «больше всего», с the. С than — *more*."
      }
     ],
     "other": "Есть *than* — нужна форма «больше».",
     "retry": {
      "q": "I spend ___ (much) time online than my parents.",
      "answers": [
       "more"
      ],
      "why": "much — *more* — most. С than — *more*.",
      "wrong": [
       {
        "a": [
         "mucher",
         "more much"
        ],
        "why": "much сравнивается не по правилам: *more*."
       },
       {
        "a": [
         "most",
         "the most"
        ],
        "why": "*most* — «больше всего», с the. С than — *more*."
       }
      ],
      "other": "Есть *than* — нужна форма «больше»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейный альбом",
   "hint": "good — better — best, bad — worse — worst, far — further — furthest. elder / eldest — только перед словом о родных.",
   "items": [
    {
     "names": [
      "Emma",
      "Ryan"
     ],
     "scene": "Эмма показывает Райану фотографии своей семьи.",
     "lines": [
      {
       "who": 0,
       "t": "This is my ___ brother, Tom. He's 22.",
       "opts": [
        {
         "t": "eldest",
         "ok": true,
         "why": "«Самый старший брат» — *my eldest brother*: о родных, перед словом. Можно и my oldest brother."
        },
        {
         "t": "most old",
         "why": "old — короткое слово: oldest. О родных перед словом — *eldest*."
        },
        {
         "t": "elder than",
         "why": "После elder не ставят than. Здесь нужно *eldest* (самый старший)."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool. Does he still live with you?"
      },
      {
       "who": 0,
       "t": "No, he lives in Scotland now. He lives the ___ from our parents.",
       "opts": [
        {
         "t": "furthest",
         "ok": true,
         "why": "far — further — *the furthest* (или the farthest)."
        },
        {
         "t": "farest",
         "why": "far сравнивается не по правилам: *the furthest* / the farthest."
        },
        {
         "t": "further",
         "why": "*further* — «дальше», для двоих. После the — «дальше всех»: *furthest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who's that girl with the guitar?"
      },
      {
       "who": 0,
       "t": "That's my sister. She plays ___ than me, but I sing better!",
       "opts": [
        {
         "t": "better",
         "ok": true,
         "why": "Наречие well сравнивается как good: *better* — «лучше»."
        },
        {
         "t": "gooder",
         "why": "good / well сравниваются не по правилам: *better*."
        },
        {
         "t": "best",
         "why": "*best* — «лучше всех», с the. С than — *better*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! My singing is the ___ in my family. Nobody can listen to it!",
       "opts": [
        {
         "t": "worst",
         "ok": true,
         "why": "bad — worse — *the worst*."
        },
        {
         "t": "worse",
         "why": "*worse* — «хуже», для двоих с than. После the — «самое плохое»: *worst*."
        },
        {
         "t": "baddest",
         "why": "bad сравнивается не по правилам: *the worst*."
        }
       ]
      }
     ],
     "why": "*eldest* — самый старший (о родных), far — *the furthest*, good/well — *better*, bad — *the worst*.",
     "retry": {
      "names": [
       "Jess",
       "Ollie"
      ],
      "scene": "Джесс и Олли обсуждают своих старших братьев и сестёр.",
      "lines": [
       {
        "who": 0,
        "t": "My ___ sister is a doctor. She's 30.",
        "opts": [
         {
          "t": "elder",
          "ok": true,
          "why": "«Старшая сестра» — *my elder sister*: о родных, перед словом. Можно и my older sister."
         },
         {
          "t": "more old",
          "why": "old — короткое слово: older. О родных перед словом можно *elder*."
         },
         {
          "t": "elder than",
          "why": "После elder не ставят than, а здесь и сравнения нет. Нужно просто *elder*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! My brother is three years ___ than me, and he's still at school.",
        "opts": [
         {
          "t": "older",
          "ok": true,
          "why": "С than — только *older*."
         },
         {
          "t": "elder",
          "why": "*elder* ставят только перед словом. С than — *older*."
         },
         {
          "t": "oldest",
          "why": "*oldest* — «самый старший», с the. С than — *older*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is he a good student?"
       },
       {
        "who": 1,
        "t": "Not really. His marks are ___ than mine, but he's great at sport.",
        "opts": [
         {
          "t": "worse",
          "ok": true,
          "why": "bad — *worse* — «хуже»."
         },
         {
          "t": "badder",
          "why": "bad сравнивается не по правилам: *worse*."
         },
         {
          "t": "worst",
          "why": "*worst* — «хуже всех», с the. С than — *worse*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I see. And he probably has ___ homework than you!",
        "opts": [
         {
          "t": "more",
          "ok": true,
          "why": "much — *more* — «больше»."
         },
         {
          "t": "most",
          "why": "*most* — «больше всего», с the. С than — *more*."
         },
         {
          "t": "much",
          "why": "С than нужна форма «больше»: much — *more*."
         }
        ]
       }
      ],
      "why": "*elder* — старший (о родных, перед словом), с than — *older*, bad — *worse*, much — *more*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди особые формы",
   "hint": "Особые формы: better/best, worse/worst, more/most, less/least, further/farther. Слова на -er (taller, faster) — обычные.",
   "items": [
    {
     "task": "Нажми на все формы сравнения, которые образованы *не по правилам* (не через -er / -est).",
     "text": "Jake is taller and faster than me, and he is the best footballer in our family. He runs further and scores more goals. I am worse at football, but I am better at chess.",
     "ok": [
      11,
      18,
      21,
      25,
      31
     ],
     "notes": {
      "11": "*best* — от good: good — better — best.",
      "18": "*further* — от far: far — further — furthest.",
      "21": "*more* — от many: many — more — most.",
      "25": "*worse* — от bad: bad — worse — worst.",
      "31": "*better* — от good: good — better — best.",
      "2": "*taller* — обычная форма: tall + -er.",
      "4": "*faster* — обычная форма: fast + -er."
     },
     "why": "Не по правилам: *best, further, more, worse, better*. taller и faster — обычные формы с -er.",
     "retry": {
      "task": "Нажми на все формы сравнения, которые образованы *не по правилам* (не через -er / -est).",
      "text": "My cousin Mia is younger and shorter than me, but she is the best singer in our school. She lives further from school, so she gets up earlier. She has less free time, but her marks are better than mine.",
      "ok": [
       13,
       20,
       30,
       37
      ],
      "notes": {
       "13": "*best* — от good: good — better — best.",
       "20": "*further* — от far: far — further — furthest.",
       "30": "*less* — от little: little — less — least.",
       "37": "*better* — от good: good — better — best.",
       "4": "*younger* — обычная форма: young + -er.",
       "6": "*shorter* — обычная форма: short + -er.",
       "27": "*earlier* — обычная форма: early → earlier (y → i)."
      },
      "why": "Не по правилам: *best, further, less, better*. younger, shorter, earlier — обычные формы с -er."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи наоборот",
   "hint": "better ↔ worse, more ↔ less. Меняем местами, кого сравниваем.",
   "items": [
    {
     "src": "My test was better than Tom's.",
     "task": "Начни с *Tom's test*.",
     "answers": [
      "Tom's test was worse than mine.",
      "Tom's test was worse than my test."
     ],
     "why": "Если мой лучше, то у Тома *хуже*: bad — *worse*.",
     "wrong": [
      {
       "a": [
        "Tom's test was badder than mine.",
        "Tom's test was badder than my test."
       ],
       "why": "bad сравнивается не по правилам: *worse*."
      },
      {
       "a": [
        "Tom's test was worst than mine.",
        "Tom's test was worst than my test."
       ],
       "why": "*worst* — «хуже всех», с the. С than — *worse*."
      }
     ],
     "other": "Схема: Tom's test + was + worse + than + mine.",
     "retry": {
      "src": "Anna's song was worse than mine.",
      "task": "Начни с *My song*.",
      "answers": [
       "My song was better than Anna's.",
       "My song was better than Anna's song."
      ],
      "why": "Если у Анны хуже, то моя *лучше*: good — *better*.",
      "wrong": [
       {
        "a": [
         "My song was gooder than Anna's.",
         "My song was gooder than Anna's song."
        ],
        "why": "good сравнивается не по правилам: *better*."
       },
       {
        "a": [
         "My song was best than Anna's.",
         "My song was best than Anna's song."
        ],
        "why": "*best* — «лучше всех», с the. С than — *better*."
       }
      ],
      "other": "Схема: My song + was + better + than + Anna's."
     }
    },
    {
     "src": "Jim has got less money than Ben.",
     "task": "Начни с *Ben*.",
     "answers": [
      "Ben has got more money than Jim.",
      "Ben's got more money than Jim."
     ],
     "why": "Если у Джима меньше, то у Бена *больше*: much — *more*.",
     "wrong": [
      {
       "a": [
        "Ben has got much money than Jim.",
        "Ben's got much money than Jim."
       ],
       "why": "С than нужна форма «больше»: much — *more*."
      },
      {
       "a": [
        "Ben has got most money than Jim.",
        "Ben's got most money than Jim."
       ],
       "why": "*most* — «больше всех», с the. С than — *more*."
      }
     ],
     "other": "Схема: Ben + has got + more money + than + Jim.",
     "retry": {
      "src": "I drink more milk than my sister.",
      "task": "Начни с *My sister*.",
      "answers": [
       "My sister drinks less milk than me.",
       "My sister drinks less milk than I do.",
       "My sister drinks less milk than I."
      ],
      "why": "Если я пью больше, то сестра — *меньше*: little — *less*.",
      "wrong": [
       {
        "a": [
         "My sister drinks littler milk than me.",
         "My sister drinks more little milk than me."
        ],
        "why": "little сравнивается не по правилам: *less*."
       },
       {
        "a": [
         "My sister drinks least milk than me."
        ],
        "why": "*least* — «меньше всех», с the. С than — *less*."
       }
      ],
      "other": "Схема: My sister + drinks + less milk + than + me. Не забудь -s: drinks."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "good, bad, far сравниваются не по правилам. elder — не с than.",
   "items": [
    {
     "s": "This is the goodest pizza in town.",
     "bad": 3,
     "fix": [
      "best"
     ],
     "why": "good — better — *the best*.",
     "wrong": [
      {
       "a": [
        "better"
       ],
       "why": "После the — «самый»: *best*. better — для двоих с than."
      }
     ],
     "retry": {
      "s": "That was the baddest film of the year.",
      "bad": 3,
      "fix": [
       "worst"
      ],
      "why": "bad — worse — *the worst*.",
      "wrong": [
       {
        "a": [
         "worse"
        ],
        "why": "После the — «самый»: *worst*. worse — для двоих с than."
       }
      ]
     }
    },
    {
     "s": "My brother is elder than me.",
     "bad": 3,
     "fix": [
      "older"
     ],
     "why": "С than — только *older*. elder ставят перед словом: my elder brother.",
     "wrong": [
      {
       "a": [
        "eldest",
        "oldest"
       ],
       "why": "Это «самый старший». С than — *older*."
      }
     ],
     "retry": {
      "s": "Ann is two years elder than her cousin.",
      "bad": 4,
      "fix": [
       "older"
      ],
      "why": "С than — только *older*. elder ставят перед словом: my elder sister.",
      "wrong": [
       {
        "a": [
         "eldest",
         "oldest"
        ],
        "why": "Это «самый старший». С than — *older*."
       }
      ]
     }
    },
    {
     "s": "My house is farer from school than yours.",
     "bad": 3,
     "fix": [
      "farther",
      "further"
     ],
     "why": "far — *farther / further*.",
     "wrong": [
      {
       "a": [
        "more far"
       ],
       "why": "far сравнивается не по правилам: *farther / further*."
      }
     ],
     "retry": {
      "s": "Which planet is farer from the Sun, Mars or Venus?",
      "bad": 3,
      "fix": [
       "farther",
       "further"
      ],
      "why": "far — *farther / further*. (Ответ: Mars.)",
      "wrong": [
       {
        "a": [
         "more far"
        ],
        "why": "far сравнивается не по правилам: *farther / further*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Сравни числа. better/best — о хорошем, worse/worst — о плохом, further/furthest — о расстоянии.",
   "items": [
    {
     "q": "Тест: *Kate* — 95 баллов, *Leo* — 70, *Max* — 40. До школы: Kate — 1 км, Leo — 3 км, Max — 5 км. Верно ли это?",
     "rows": [
      {
       "s": "Kate got the best mark.",
       "ok": true,
       "why": "95 — больше всех: *the best* mark.",
       "brief": "95 — лучше всех."
      },
      {
       "s": "Max got a better mark than Leo.",
       "ok": false,
       "why": "40 меньше 70 — у Макса оценка *хуже*: Max got a worse mark than Leo.",
       "brief": "40 < 70 — хуже."
      },
      {
       "s": "Max got the worst mark.",
       "ok": true,
       "why": "40 — меньше всех: *the worst* mark.",
       "brief": "40 — хуже всех."
      },
      {
       "s": "Leo lives further from school than Max.",
       "ok": false,
       "why": "Лео — 3 км, Макс — 5 км. Лео живёт *ближе*, а дальше — Макс.",
       "brief": "3 км < 5 км."
      },
      {
       "s": "Max lives the farthest from school.",
       "ok": true,
       "why": "5 км — дальше всех: *the farthest*.",
       "brief": "5 км — дальше всех."
      }
     ],
     "why": "good — better — best, bad — worse — worst, far — farther/further — farthest/furthest.",
     "retry": {
      "q": "Карманные деньги: *Ann* — £10, *Ben* — £5, *Carl* — £2. Свободное время в день: Ann — 1 час, Ben — 3 часа, Carl — 2 часа. Верно ли это?",
      "rows": [
       {
        "s": "Ann gets the most pocket money.",
        "ok": true,
        "why": "£10 — больше всех: *the most*.",
        "brief": "£10 — больше всех."
       },
       {
        "s": "Carl gets more pocket money than Ben.",
        "ok": false,
        "why": "£2 меньше £5 — Карл получает *меньше*: Carl gets less pocket money than Ben.",
        "brief": "£2 < £5 — меньше."
       },
       {
        "s": "Carl gets the least pocket money.",
        "ok": true,
        "why": "£2 — меньше всех: *the least*.",
        "brief": "£2 — меньше всех."
       },
       {
        "s": "Ann has less free time than Ben.",
        "ok": true,
        "why": "1 час меньше 3 часов: *less* free time.",
        "brief": "1 < 3 — меньше."
       },
       {
        "s": "Carl has the most free time.",
        "ok": false,
        "why": "У Карла 2 часа, а у Бена 3. Больше всех свободного времени у *Бена*.",
        "brief": "Больше всех — у Бена."
       }
      ],
      "why": "much / many — more — most, little — less — least."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "good — better — best, bad — worse — worst; elder — перед словом.",
   "items": [
    {
     "ru": "Это худший день недели.",
     "words": [
      "this",
      "is",
      "the",
      "worst",
      "day",
      "of",
      "the",
      "week"
     ],
     "extra": [
      "baddest"
     ],
     "answer": "This is the worst day of the week.",
     "why": "bad — worse — *the worst*.",
     "extraWhy": {
      "baddest": "*baddest* — такой формы в правильном английском нет. bad — worse — *worst*."
     },
     "other": "Схема: This is + the worst + day + of the week.",
     "retry": {
      "ru": "Это лучшая песня на альбоме.",
      "words": [
       "this",
       "is",
       "the",
       "best",
       "song",
       "on",
       "the",
       "album"
      ],
      "extra": [
       "goodest"
      ],
      "answer": "This is the best song on the album.",
      "why": "good — better — *the best*.",
      "extraWhy": {
       "goodest": "*goodest* — такой формы нет. good — better — *best*."
      },
      "other": "Схема: This is + the best + song + on the album."
     }
    },
    {
     "ru": "Моя старшая сестра — певица.",
     "words": [
      "my",
      "elder",
      "sister",
      "is",
      "a",
      "singer"
     ],
     "extra": [
      "than"
     ],
     "answer": "My elder sister is a singer.",
     "why": "*elder* — «старшая», о родных, перед словом sister.",
     "extraWhy": {
      "than": "Здесь никого не сравниваем, than не нужно. elder стоит прямо перед sister."
     },
     "other": "Схема: My + elder + sister + is + a singer.",
     "retry": {
      "ru": "Мой старший брат живёт в Лондоне.",
      "words": [
       "my",
       "elder",
       "brother",
       "lives",
       "in",
       "London"
      ],
      "extra": [
       "than"
      ],
      "answer": "My elder brother lives in London.",
      "why": "*elder* — «старший», о родных, перед словом brother.",
      "extraWhy": {
       "than": "Здесь никого не сравниваем, than не нужно. elder стоит прямо перед brother."
      },
      "other": "Схема: My + elder + brother + lives + in London."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Какая форма образована по обычному правилу (-er / -est)?",
   "items": [
    {
     "q": "Четыре формы — особые, одна — обычная. Найди её.",
     "cards": [
      {
       "t": "better",
       "why": "Особая: good — better."
      },
      {
       "t": "worse",
       "why": "Особая: bad — worse."
      },
      {
       "t": "more",
       "why": "Особая: many / much — more."
      },
      {
       "t": "taller",
       "ok": true,
       "why": "*taller* — обычная форма: tall + -er. Остальные — особые."
      },
      {
       "t": "less",
       "why": "Особая: little — less."
      }
     ],
     "why": "better, worse, more, less — особые формы; taller — по правилу.",
     "retry": {
      "q": "Четыре формы — особые, одна — обычная. Найди её.",
      "cards": [
       {
        "t": "the best",
        "why": "Особая: good — the best."
       },
       {
        "t": "the worst",
        "why": "Особая: bad — the worst."
       },
       {
        "t": "the furthest",
        "why": "Особая: far — the furthest."
       },
       {
        "t": "the biggest",
        "ok": true,
        "why": "*the biggest* — обычная форма: big + -est (с удвоением). Остальные — особые."
       },
       {
        "t": "the least",
        "why": "Особая: little — the least."
       }
      ],
      "why": "the best, the worst, the furthest, the least — особые формы; the biggest — по правилу."
     }
    }
   ]
  }
 ]
};
