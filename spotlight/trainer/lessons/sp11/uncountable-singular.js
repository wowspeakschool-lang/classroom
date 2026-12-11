/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-uncountable-singular",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Countable / Uncountable nouns",
 "title": "Bread is…; Ten miles is a long way; a pity",
 "memo": {
  "rule": "Неисчисляемое — это *одно целое*: без {r:a / an}, а глагол — как после «он, она»: {b:is, was, has}. Так же «одним целым» считают сроки, расстояния и суммы денег.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Неисчисляемое",
     "без a / an\n+ {b:is / was / has}",
     "The water {b:is} cold.\nВода холодная."
    ],
    [
     "С какими\nсловами",
     "{g:some, any,\nmuch, no}",
     "There {b:isn't} {g:much} milk.\nМолока мало."
    ],
    [
     "Срок, расстояние,\nденьги",
     "число + {b:is / was}\n(одно целое)",
     "Ten miles {b:is} a long way.\nДесять миль — это далеко."
    ]
   ]
  },
  "tables": [
   {
    "title": "Исключения: эти слова — с a",
    "head": [
     "Выражение",
     "Перевод"
    ],
    "rows": [
     [
      "You've been {p:a} great help.",
      "Ты очень помог."
     ],
     [
      "It's {p:a} pity / {p:a} shame\nyou can't come.",
      "Жаль, что ты\nне можешь прийти."
     ],
     [
      "What {p:a} relief!",
      "Какое облегчение!"
     ],
     [
      "It's {p:a} wonder nobody\ngot lost.",
      "Удивительно, что никто\nне заблудился."
     ],
     [
      "She has {p:a} good\nknowledge of history.",
      "Она хорошо\nзнает историю."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The bread are fresh.",
    "good": "The bread is fresh.",
    "why": "Неисчисляемое — глагол как после «он»: *is*."
   },
   {
    "bad": "Fifty pounds are too much for a T-shirt.",
    "good": "Fifty pounds is too much for a T-shirt.",
    "why": "Сумма денег — одно целое: *is*."
   },
   {
    "bad": "It's pity you missed the trip.",
    "good": "It's a pity you missed the trip.",
    "why": "pity, shame, help, relief, wonder — с *a*."
   }
  ],
  "remember": "Неисчисляемое и «число + часы / мили / фунты» как одно целое → {b:is / was / has}. Но *a* pity, *a* shame, *a* help, *a* relief, *a* wonder.",
  "note": "С неисчисляемыми — some, any, much, no: some bread, any milk, much water, no sugar. Не many и не a.",
  "examples": [
   {
    "en": "Three hundred pounds a night is too much to pay for this room.",
    "ru": "Триста фунтов за ночь — слишком дорого за такой номер."
   },
   {
    "en": "Five hours is a long time to wait at the airport.",
    "ru": "Пять часов — долго ждать в аэропорту."
   },
   {
    "en": "The food at the hotel was delicious.",
    "ru": "Еда в гостинице была очень вкусной."
   },
   {
    "en": "It's a pity you missed the boat trip.",
    "ru": "Жаль, что ты пропустил прогулку на теплоходе."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "hint": "Неисчисляемое и «срок / расстояние / деньги» как одно целое — *is / was*. pity, shame, help, relief, wonder — с *a*.",
   "items": [
    {
     "q": "The food at the hotel ___ delicious.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "food — неисчисляемое, глагол как после «он»: *was*."
      },
      {
       "t": "were",
       "why": "food — неисчисляемое, у него нет мн. ч.: *was*."
      }
     ],
     "retry": {
      "q": "The water in the lake ___ very cold.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "water — неисчисляемое, глагол как после «он»: *was*."
       },
       {
        "t": "were",
        "why": "water — неисчисляемое, у него нет мн. ч.: *was*."
       }
      ]
     }
    },
    {
     "q": "Ten kilometres ___ a long way to walk with heavy bags.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "Расстояние — одно целое: ten kilometres *is* a long way."
      },
      {
       "t": "are",
       "why": "Хотя kilometres во мн. ч., расстояние считают одним целым: *is*."
      }
     ],
     "retry": {
      "q": "Two hours ___ too long to wait for a bus.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Срок — одно целое: two hours *is* too long."
       },
       {
        "t": "are",
        "why": "Хотя hours во мн. ч., срок считают одним целым: *is*."
       }
      ]
     }
    },
    {
     "q": "Thank you so much! You've been ___ great help.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "help в значении «помощник, подмога» — с a: *a* great help."
      },
      {
       "t": "the",
       "why": "Тут нет «той самой» помощи. Устойчивое выражение — *a* great help."
      },
      {
       "t": "(без артикля)",
       "why": "help здесь — исключение, с a: You've been *a* great help."
      }
     ],
     "retry": {
      "q": "It's ___ pity you can't come to the party.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "pity — исключение, с a: It's *a* pity."
       },
       {
        "t": "the",
        "why": "Устойчивое выражение — It's *a* pity, не the."
       },
       {
        "t": "(без артикля)",
        "why": "pity здесь — исключение, с a: It's *a* pity."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Неисчисляемое и «число + часы / мили / фунты» как одно целое — глагол *is / was*.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят в неправильной форме.",
     "text": "The food at our hotel were amazing, and the water in the pool was warm. But three hundred pounds a night are a lot of money! The nearest town is fifty kilometres away, and fifty kilometres are a long way to walk.",
     "ok": [
      5,
      21,
      36
     ],
     "notes": {
      "13": "*the water was* — верно: неисчисляемое, глагол в ед. ч."
     },
     "why": "Ошибки: the food were → *was*; three hundred pounds are → *is*; fifty kilometres are → *is*.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят в неправильной форме.",
      "text": "The music at the party were too loud, and the cheese was not fresh. Then two hours are too long to wait for a taxi! In the end we paid forty pounds, and forty pounds are a lot for a short trip.",
      "ok": [
       5,
       17,
       35
      ],
      "notes": {
       "11": "*the cheese was* — верно: неисчисляемое, глагол в ед. ч."
      },
      "why": "Ошибки: the music were → *was*; two hours are → *is*; forty pounds are → *is*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Неисчисляемое и «срок / расстояние / деньги» — *is / was*. pity, shame, relief — с *a*.",
   "items": [
    {
     "q": "There ___ (be) some milk in the fridge.",
     "answers": [
      "is",
      "'s"
     ],
     "why": "milk — неисчисляемое: there *is* some milk.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "milk — неисчисляемое, мн. ч. у него нет: there *is*."
      }
     ],
     "other": "Нужна форма be для неисчисляемого.",
     "retry": {
      "q": "There ___ (be) no bread left.",
      "answers": [
       "is",
       "'s"
      ],
      "why": "bread — неисчисляемое: there *is* no bread.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "bread — неисчисляемое, мн. ч. у него нет: there *is*."
       }
      ],
      "other": "Нужна форма be для неисчисляемого."
     }
    },
    {
     "q": "Fifty euros ___ (be) too much for a T-shirt.",
     "answers": [
      "is"
     ],
     "why": "Сумма денег — одно целое: fifty euros *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Сумму денег считают одним целым: *is*."
      }
     ],
     "other": "Сумма как одно целое — форма be в ед. ч.",
     "retry": {
      "q": "Three days ___ (be) enough to see the city.",
      "answers": [
       "is"
      ],
      "why": "Срок — одно целое: three days *is* enough.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Срок считают одним целым: *is*."
       }
      ],
      "other": "Срок как одно целое — форма be в ед. ч."
     }
    },
    {
     "q": "It's ___ shame we missed the train.",
     "answers": [
      "a"
     ],
     "why": "shame — исключение, с a: It's *a* shame.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "Устойчивое выражение — It's *a* shame."
      },
      {
       "a": [
        "an"
       ],
       "why": "shame начинается с согласного звука — *a*."
      }
     ],
     "other": "Нужен артикль a.",
     "retry": {
      "q": "What ___ relief! We've found our passports.",
      "answers": [
       "a"
      ],
      "why": "relief — исключение, с a: What *a* relief!",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "Устойчивое выражение — What *a* relief!"
       },
       {
        "a": [
         "an"
        ],
        "why": "relief начинается с согласного звука — *a*."
       }
      ],
      "other": "Нужен артикль a."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери фразы",
   "hint": "help, pity, shame, relief, wonder, knowledge — в этих выражениях с *a*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Thank you so much — you've been",
       "r": "a great help.",
       "why": "You've been *a* great help — ты очень помог."
      },
      {
       "l": "It's a pity",
       "r": "you can't come with us.",
       "why": "It's a pity… — жаль, что ты не можешь поехать."
      },
      {
       "l": "We found the hotel at last. What",
       "r": "a relief!",
       "why": "What *a* relief! — какое облегчение!"
      },
      {
       "l": "She speaks to everyone in Paris. She has",
       "r": "a good knowledge of French.",
       "why": "*a* good knowledge of French — хорошо знает французский."
      },
      {
       "l": "It's a wonder",
       "r": "nobody got lost in the forest.",
       "why": "It's a wonder… — удивительно, что никто не заблудился."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's a shame",
        "r": "the museum was closed.",
        "why": "It's a shame… — жаль, что музей был закрыт."
       },
       {
        "l": "Thanks for carrying my bags. You've been",
        "r": "a big help today.",
        "why": "*a* big help — большая помощь."
       },
       {
        "l": "What",
        "r": "a relief — our plane is on time!",
        "why": "What *a* relief! — какое облегчение!"
       },
       {
        "l": "Ask Tom about the castle. He has",
        "r": "a good knowledge of history.",
        "why": "*a* good knowledge of history — хорошо знает историю."
       },
       {
        "l": "It's a wonder",
        "r": "this old car still works.",
        "why": "It's a wonder… — удивительно, что машина ещё ездит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После поездки",
   "hint": "Неисчисляемое и «срок / расстояние / деньги» — *is / was*. С неисчисляемыми — any, much (не many). pity, relief — с *a*.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Kate has just come back from a weekend in Edinburgh.",
     "lines": [
      {
       "who": 1,
       "t": "How was the hotel?"
      },
      {
       "who": 0,
       "t": "Lovely! The food ___ delicious.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "food — неисчисляемое: *was*."
        },
        {
         "t": "were",
         "why": "food — неисчисляемое, у него нет мн. ч.: *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Was it expensive?"
      },
      {
       "who": 0,
       "t": "Two hundred pounds a night ___ a lot, but it was worth it.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Сумма денег — одно целое: *is*."
        },
        {
         "t": "are",
         "why": "Сумму денег считают одним целым: *is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you see the castle?"
      },
      {
       "who": 0,
       "t": "No, it was closed. It was ___ pity.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "pity — исключение, с a: *a* pity."
        },
        {
         "t": "the",
         "why": "Устойчивое выражение — *a* pity."
        },
        {
         "t": "(без артикля)",
         "why": "pity здесь — с a: It was *a* pity."
        }
       ]
      },
      {
       "who": 1,
       "t": "Never mind. Do you want a drink? Is there ___ milk in the fridge?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "В вопросе с неисчисляемым — *any* milk."
        },
        {
         "t": "many",
         "why": "many — только с исчисляемыми во мн. ч. milk — неисчисляемое: *any* milk."
        },
        {
         "t": "a",
         "why": "milk — неисчисляемое, a не ставят: *any* milk."
        }
       ]
      }
     ],
     "why": "Неисчисляемое и сумма денег — is / was; pity — с a; с неисчисляемым — any, а не many.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "Tom has just come back from a camping trip.",
      "lines": [
       {
        "who": 0,
        "t": "How was the trip?"
       },
       {
        "who": 1,
        "t": "Great, but the water in the river ___ really cold!",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "water — неисчисляемое: *was*."
         },
         {
          "t": "were",
          "why": "water — неисчисляемое, у него нет мн. ч.: *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you walk a lot?"
       },
       {
        "who": 1,
        "t": "Twenty kilometres a day. Twenty kilometres ___ a long way!",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Расстояние — одно целое: *is*."
         },
         {
          "t": "are",
          "why": "Расстояние считают одним целым: *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you have enough food?"
       },
       {
        "who": 1,
        "t": "Not really. There wasn't ___ food left on the last day.",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "С неисчисляемым в отрицании — *much*: not much food."
         },
         {
          "t": "many",
          "why": "many — только с исчисляемыми во мн. ч. food — неисчисляемое: *much*."
         },
         {
          "t": "a",
          "why": "food — неисчисляемое, a не ставят: *much* food."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, you're home now. What ___ relief!",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "relief — исключение, с a: What *a* relief!"
         },
         {
          "t": "the",
          "why": "Устойчивое выражение — What *a* relief!"
         },
         {
          "t": "(без артикля)",
          "why": "relief здесь — с a: What *a* relief!"
         }
        ]
       }
      ],
      "why": "Неисчисляемое и расстояние — is / was; с неисчисляемым — much, а не many; relief — с a."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "is или are?",
   "hint": "Неисчисляемое и «число + часы / мили / фунты» как одно целое — *is*. Исчисляемые во мн. ч. — *are*.",
   "items": [
    {
     "cols": [
      "… is",
      "… are"
     ],
     "why": "Неисчисляемые и сроки / расстояния / деньги как целое — is; исчисляемые во мн. ч. — are.",
     "cards": [
      {
       "t": "The bread …",
       "c": 0,
       "why": "bread — неисчисляемое: is."
      },
      {
       "t": "These sandwiches …",
       "c": 1,
       "why": "sandwiches — исчисляемое во мн. ч.: are."
      },
      {
       "t": "Ten miles …",
       "c": 0,
       "why": "Расстояние — одно целое: is."
      },
      {
       "t": "The apples …",
       "c": 1,
       "why": "apples — исчисляемое во мн. ч.: are."
      },
      {
       "t": "Fifty pounds …",
       "c": 0,
       "why": "Сумма денег — одно целое: is."
      },
      {
       "t": "Our tickets …",
       "c": 1,
       "why": "tickets — исчисляемое во мн. ч.: are."
      },
      {
       "t": "Three hours …",
       "c": 0,
       "why": "Срок — одно целое: is."
      },
      {
       "t": "The cheese …",
       "c": 0,
       "why": "cheese — неисчисляемое: is."
      },
      {
       "t": "My shoes …",
       "c": 1,
       "why": "shoes — исчисляемое во мн. ч.: are."
      }
     ],
     "retry": {
      "cols": [
       "… is",
       "… are"
      ],
      "why": "Неисчисляемые и сроки / расстояния / деньги как целое — is; исчисляемые во мн. ч. — are.",
      "cards": [
       {
        "t": "The milk …",
        "c": 0,
        "why": "milk — неисчисляемое: is."
       },
       {
        "t": "These biscuits …",
        "c": 1,
        "why": "biscuits — исчисляемое во мн. ч.: are."
       },
       {
        "t": "Two weeks …",
        "c": 0,
        "why": "Срок — одно целое: is."
       },
       {
        "t": "The tomatoes …",
        "c": 1,
        "why": "tomatoes — исчисляемое во мн. ч.: are."
       },
       {
        "t": "A hundred euros …",
        "c": 0,
        "why": "Сумма денег — одно целое: is."
       },
       {
        "t": "Our suitcases …",
        "c": 1,
        "why": "suitcases — исчисляемое во мн. ч.: are."
       },
       {
        "t": "Five kilometres …",
        "c": 0,
        "why": "Расстояние — одно целое: is."
       },
       {
        "t": "The rice …",
        "c": 0,
        "why": "rice — неисчисляемое: is."
       },
       {
        "t": "The eggs …",
        "c": 1,
        "why": "eggs — исчисляемое во мн. ч.: are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Неисчисляемое и «число + часы / мили / фунты» — *is / was*. pity, shame, help, relief, wonder — с *a*.",
   "items": [
    {
     "s": "The fresh bread are on the table.",
     "bad": 3,
     "fix": [
      "is"
     ],
     "why": "bread — неисчисляемое: *is*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "bread — неисчисляемое: нужна форма ед. ч. — *is*."
      }
     ],
     "retry": {
      "s": "The rice were ready at six.",
      "bad": 2,
      "fix": [
       "was"
      ],
      "why": "rice — неисчисляемое: *was*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "rice — неисчисляемое: нужна форма ед. ч. — *was*."
       }
      ]
     }
    },
    {
     "s": "Five hundred pounds are too much for this jacket.",
     "bad": 3,
     "fix": [
      "is"
     ],
     "why": "Сумма денег — одно целое: *is*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "Сумму денег считают одним целым: *is*."
      }
     ],
     "retry": {
      "s": "Ten kilometres are too far to walk.",
      "bad": 2,
      "fix": [
       "is"
      ],
      "why": "Расстояние — одно целое: *is*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Расстояние считают одним целым: *is*."
       }
      ]
     }
    },
    {
     "s": "It's pity you missed the party.",
     "bad": 1,
     "fix": [
      "a pity"
     ],
     "why": "pity — исключение, с a: It's *a pity*.",
     "wrong": [
      {
       "a": [
        "the pity"
       ],
       "why": "Устойчивое выражение — It's *a* pity."
      }
     ],
     "retry": {
      "s": "What relief! We've found the hotel.",
      "bad": 1,
      "fix": [
       "a relief"
      ],
      "why": "relief — исключение, с a: What *a relief*!",
      "wrong": [
       {
        "a": [
         "the relief"
        ],
        "why": "Устойчивое выражение — What *a* relief!"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три фразы верные, одна — с ошибкой.",
   "items": [
    {
     "q": "Три фразы верные, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "What a relief!",
       "why": "Верно: relief — с a."
      },
      {
       "t": "It's a shame.",
       "why": "Верно: shame — с a."
      },
      {
       "t": "It's pity.",
       "ok": true,
       "why": "Ошибка: нужно It's *a* pity."
      },
      {
       "t": "You've been a great help.",
       "why": "Верно: help — с a."
      }
     ],
     "why": "pity, shame, help, relief, wonder — в этих выражениях с a.",
     "retry": {
      "q": "Три фразы верные, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "It's a pity.",
        "why": "Верно: pity — с a."
       },
       {
        "t": "What a shame!",
        "why": "Верно: shame — с a."
       },
       {
        "t": "It's wonder nobody saw us.",
        "ok": true,
        "why": "Ошибка: нужно It's *a* wonder."
       },
       {
        "t": "She has a good knowledge of history.",
        "why": "Верно: a good knowledge of…"
       }
      ],
      "why": "pity, shame, wonder, knowledge (of) — в этих выражениях с a."
     }
    },
    {
     "q": "Три фразы верные, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "Ten miles is a long way.",
       "why": "Верно: расстояние — одно целое, is."
      },
      {
       "t": "The milk is cold.",
       "why": "Верно: неисчисляемое — is."
      },
      {
       "t": "Two weeks is enough.",
       "why": "Верно: срок — одно целое, is."
      },
      {
       "t": "The bread are fresh.",
       "ok": true,
       "why": "Ошибка: bread — неисчисляемое, The bread *is* fresh."
      }
     ],
     "why": "Неисчисляемые и сроки / расстояния / деньги как целое — is.",
     "retry": {
      "q": "Три фразы верные, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "Fifty euros is a lot.",
        "why": "Верно: сумма денег — одно целое, is."
       },
       {
        "t": "The food were great.",
        "ok": true,
        "why": "Ошибка: food — неисчисляемое, The food *was* great."
       },
       {
        "t": "The water is warm.",
        "why": "Верно: неисчисляемое — is."
       },
       {
        "t": "Three hours is too long.",
        "why": "Верно: срок — одно целое, is."
       }
      ],
      "why": "Неисчисляемые и сроки / расстояния / деньги как целое — is / was."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Неисчисляемое — без a, глагол в ед. ч., с any / much / no. Срок, расстояние, деньги — одно целое. pity, shame, relief, wonder — с a.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "Three hundred pounds a night is too much to pay.",
       "ok": true,
       "why": "Верно: сумма денег — одно целое, is.",
       "brief": "Сумма — is."
      },
      {
       "s": "The sugar are in the cupboard.",
       "ok": false,
       "why": "sugar — неисчисляемое: The sugar *is* in the cupboard.",
       "brief": "Да: the sugar is."
      },
      {
       "s": "Is there any milk?",
       "ok": true,
       "why": "Верно: в вопросе с неисчисляемым — any.",
       "brief": "any milk."
      },
      {
       "s": "There isn't many water in the bottle.",
       "ok": false,
       "why": "water — неисчисляемое: There isn't *much* water.",
       "brief": "Да: much water."
      },
      {
       "s": "It's a shame the shop is closed.",
       "ok": true,
       "why": "Верно: shame — с a.",
       "brief": "a shame."
      },
      {
       "s": "What relief!",
       "ok": false,
       "why": "relief — исключение, с a: What *a* relief!",
       "brief": "Да: What a relief!"
      }
     ],
     "why": "Неисчисляемое — is, much / any; сумма — is; a shame, a relief.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "Ten kilometres is a long way to walk.",
        "ok": true,
        "why": "Верно: расстояние — одно целое, is.",
        "brief": "Расстояние — is."
       },
       {
        "s": "The cheese were delicious.",
        "ok": false,
        "why": "cheese — неисчисляемое: The cheese *was* delicious.",
        "brief": "Да: the cheese was."
       },
       {
        "s": "There's no bread left.",
        "ok": true,
        "why": "Верно: no + неисчисляемое, глагол в ед. ч.",
        "brief": "no bread — is."
       },
       {
        "s": "We haven't got many rice.",
        "ok": false,
        "why": "rice — неисчисляемое: We haven't got *much* rice.",
        "brief": "Да: much rice."
       },
       {
        "s": "You've been a great help.",
        "ok": true,
        "why": "Верно: help — с a.",
        "brief": "a great help."
       },
       {
        "s": "It's wonder he didn't get lost.",
        "ok": false,
        "why": "wonder — с a: It's *a* wonder.",
        "brief": "Да: It's a wonder."
       }
      ],
      "why": "Неисчисляемое — was / is, much / no; расстояние — is; a help, a wonder."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Срок, расстояние, деньги — одно целое: *is*. pity, help — с *a*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Триста фунтов за ночь — это слишком дорого.",
     "words": [
      "Three",
      "hundred",
      "pounds",
      "a",
      "night",
      "is",
      "too",
      "much"
     ],
     "extra": [
      "are"
     ],
     "answer": "Three hundred pounds a night is too much.",
     "alt": [],
     "why": "Сумма денег — одно целое: three hundred pounds … *is*.",
     "extraWhy": {
      "are": "Сумму денег считают одним целым — is, а не are."
     },
     "wrong": [],
     "retry": {
      "ru": "Пять часов — это долго ждать.",
      "words": [
       "Five",
       "hours",
       "is",
       "a",
       "long",
       "time",
       "to",
       "wait"
      ],
      "extra": [
       "are"
      ],
      "answer": "Five hours is a long time to wait.",
      "alt": [],
      "why": "Срок — одно целое: five hours *is*.",
      "extraWhy": {
       "are": "Срок считают одним целым — is, а не are."
      },
      "wrong": []
     }
    },
    {
     "ru": "Жаль, что ты не можешь поехать с нами.",
     "words": [
      "It's",
      "a",
      "pity",
      "you",
      "can't",
      "come",
      "with",
      "us"
     ],
     "extra": [
      "the"
     ],
     "answer": "It's a pity you can't come with us.",
     "alt": [],
     "why": "pity — исключение, с a: It's *a* pity.",
     "extraWhy": {
      "the": "Устойчивое выражение — It's a pity, без the."
     },
     "wrong": [],
     "retry": {
      "ru": "Ты нам очень помог.",
      "words": [
       "You've",
       "been",
       "a",
       "great",
       "help",
       "to",
       "us"
      ],
      "extra": [
       "the"
      ],
      "answer": "You've been a great help to us.",
      "alt": [],
      "why": "help здесь — с a: *a* great help.",
      "extraWhy": {
       "the": "Устойчивое выражение — a great help, без the."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
