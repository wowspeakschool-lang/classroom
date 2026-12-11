/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-very-few-little",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "a few/a little",
 "title": "very few, very little и a little cold",
 "memo": {
  "rule": "{r:very few} / {r:very little} — *очень мало*, сильнее, чем просто few / little. А {g:a little} перед прилагательным — *немного, слегка*: a little cold.",
  "table": {
   "head": [
    "Что",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{r:very few}",
     "очень мало того, что можно *посчитать*",
     "{r:Very few} buses go there.\nТуда ходит очень мало автобусов."
    ],
    [
     "{r:very little}",
     "очень мало того, что *нельзя посчитать*",
     "We had {r:very little} time.\nУ нас было очень мало времени."
    ],
    [
     "{g:a little}\n+ прилагательное",
     "*немного, слегка*",
     "It's {g:a little} cold today.\nСегодня немного холодно."
    ]
   ]
  },
  "tables": [
   {
    "title": "a little — перед существительным и перед прилагательным",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "+ существительное",
      "Can I have {g:a little} *water*?\nМожно мне немного воды?"
     ],
     [
      "+ прилагательное",
      "I'm {g:a little} *tired* after the flight.\nЯ немного устал после перелёта."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We have very few money.",
    "good": "We have very little money.",
    "why": "money не посчитать → *very little*."
   },
   {
    "bad": "Very a few people came.",
    "good": "Very few people came.",
    "why": "very ставим *без a*: very few."
   },
   {
    "bad": "I'm a few tired.",
    "good": "I'm a little tired.",
    "why": "Перед прилагательным — только *a little*."
   }
  ],
  "remember": "very — *без a*: {r:very few}, {r:very little}. Перед прилагательным — {g:a little}: a little cold.",
  "note": "very few / very little — плохо, почти ничего нет: Very few tourists come here in winter. a little cold — не «мало холода», а «немного холодно».",
  "examples": [
   {
    "en": "We have very little time left. We must hurry up.",
    "ru": "У нас осталось совсем мало времени. Надо спешить."
   },
   {
    "en": "Very few people live on this island.",
    "ru": "На этом острове живёт очень мало людей."
   },
   {
    "en": "It's a little cold. Take your jacket.",
    "ru": "Немного холодно. Возьми куртку."
   },
   {
    "en": "The hotel was nice, but a little expensive.",
    "ru": "Гостиница была хорошая, но немного дорогая."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "q": "The island is hard to reach, so ___ tourists go there.",
     "opts": [
      {
       "t": "very few",
       "ok": true,
       "why": "tourists можно посчитать, их очень мало → *very few*."
      },
      {
       "t": "very little",
       "why": "very little — с тем, что не посчитать. tourists можно посчитать → *very few*."
      },
      {
       "t": "very a few",
       "why": "very с a не ставят. Нужно *very few*."
      }
     ],
     "retry": {
      "q": "We had ___ time in Venice — only two hours!",
      "opts": [
       {
        "t": "very little",
        "ok": true,
        "why": "time не посчитать, его было очень мало → *very little*."
       },
       {
        "t": "very few",
        "why": "very few — с тем, что можно посчитать. time — нельзя → *very little*."
       },
       {
        "t": "very a little",
        "why": "very с a не ставят. Нужно *very little*."
       }
      ]
     }
    },
    {
     "q": "Take a jacket. It's ___ cold in the evenings.",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "Перед прилагательным cold — *a little*: «немного холодно»."
      },
      {
       "t": "a few",
       "why": "a few — только перед тем, что можно посчитать (a few days). Перед прилагательным — *a little*."
      },
      {
       "t": "very little",
       "why": "very little — «очень мало чего-то» (very little time). Перед прилагательным — *a little*."
      }
     ],
     "retry": {
      "q": "I was ___ nervous before my first flight.",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "Перед прилагательным nervous — *a little*: «немного нервничал»."
       },
       {
        "t": "a few",
        "why": "a few — только перед тем, что можно посчитать. Перед прилагательным — *a little*."
       },
       {
        "t": "very few",
        "why": "very few — «очень мало чего-то» (very few people). Перед прилагательным — *a little*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "very few или very little?",
   "hint": "very few — с тем, что можно посчитать (buses). very little — с тем, что нельзя (luggage, snow).",
   "items": [
    {
     "cols": [
      "very few",
      "very little"
     ],
     "why": "very few buses / hotels / passengers; very little luggage / space / snow.",
     "cards": [
      {
       "t": "buses",
       "c": 0,
       "why": "Автобусы можно посчитать → *very few* buses."
      },
      {
       "t": "hotels",
       "c": 0,
       "why": "Гостиницы можно посчитать → *very few* hotels."
      },
      {
       "t": "passengers",
       "c": 0,
       "why": "Пассажиров можно посчитать → *very few* passengers."
      },
      {
       "t": "luggage",
       "c": 1,
       "why": "luggage («багаж») по-английски не считается → *very little* luggage."
      },
      {
       "t": "space",
       "c": 1,
       "why": "space («место») не посчитать → *very little* space."
      },
      {
       "t": "snow",
       "c": 1,
       "why": "snow («снег») не посчитать → *very little* snow."
      }
     ],
     "retry": {
      "cols": [
       "very few",
       "very little"
      ],
      "why": "very few rooms / shops / visitors; very little money / traffic / information.",
      "cards": [
       {
        "t": "rooms",
        "c": 0,
        "why": "Номера можно посчитать → *very few* rooms."
       },
       {
        "t": "shops",
        "c": 0,
        "why": "Магазины можно посчитать → *very few* shops."
       },
       {
        "t": "visitors",
        "c": 0,
        "why": "Посетителей можно посчитать → *very few* visitors."
       },
       {
        "t": "money",
        "c": 1,
        "why": "money не посчитать → *very little* money."
       },
       {
        "t": "traffic",
        "c": 1,
        "why": "traffic («машины на дороге») по-английски не считается → *very little* traffic."
       },
       {
        "t": "information",
        "c": 1,
        "why": "information по-английски не считается → *very little* information."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенные слова",
   "say": "Впиши very few, very little или a little.",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "q": "There's ___ information about this place in our guidebook — just one short paragraph.",
     "answers": [
      "very little"
     ],
     "why": "information не посчитать, её очень мало → *very little*.",
     "wrong": [
      {
       "a": [
        "very few"
       ],
       "why": "very few — с тем, что можно посчитать. information — нельзя → *very little*."
      },
      {
       "a": [
        "little",
        "a little"
       ],
       "why": "В задании нужно с very: *very little*."
      }
     ],
     "other": "Нужно: very little.",
     "retry": {
      "q": "___ people live on the island — only about twenty.",
      "answers": [
       "very few"
      ],
      "why": "people можно посчитать, их очень мало → *Very few*.",
      "wrong": [
       {
        "a": [
         "very little"
        ],
        "why": "very little — с тем, что не посчитать. people можно посчитать → *Very few*."
       },
       {
        "a": [
         "few",
         "a few"
        ],
        "why": "В задании нужно с very: *Very few*."
       }
      ],
      "other": "Нужно: Very few."
     }
    },
    {
     "q": "The soup was ___ salty, but we ate it. (немного)",
     "answers": [
      "a little",
      "a bit"
     ],
     "why": "Перед прилагательным salty — *a little*: «немного солёный».",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "a few — только перед тем, что можно посчитать. Перед прилагательным — *a little*."
      },
      {
       "a": [
        "little",
        "very little"
       ],
       "why": "Перед прилагательным нужно *a little* (с a): «немного»."
      },
      {
       "a": [
        "very"
       ],
       "why": "very — «очень». А нужно «немного» → *a little*."
      }
     ],
     "other": "Нужно: a little.",
     "retry": {
      "q": "I'm ___ tired after the long flight. (немного)",
      "answers": [
       "a little",
       "a bit"
      ],
      "why": "Перед прилагательным tired — *a little*: «немного устал».",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "a few — только перед тем, что можно посчитать. Перед прилагательным — *a little*."
       },
       {
        "a": [
         "little",
         "very little"
        ],
        "why": "Перед прилагательным нужно *a little* (с a): «немного»."
       },
       {
        "a": [
         "very"
        ],
        "why": "very — «очень». А нужно «немного» → *a little*."
       }
      ],
      "other": "Нужно: a little."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское с русским.",
   "hint": "very few / very little — «очень мало». a few / a little — «несколько, немного». a little + прилагательное — «немного, слегка».",
   "items": [
    {
     "pairs": [
      {
       "l": "very few hotels",
       "r": "очень мало гостиниц",
       "why": "very few — очень мало того, что можно посчитать."
      },
      {
       "l": "a few hotels",
       "r": "несколько гостиниц",
       "why": "a few — несколько, хватает."
      },
      {
       "l": "very little money",
       "r": "очень мало денег",
       "why": "very little — очень мало того, что нельзя посчитать."
      },
      {
       "l": "a little money",
       "r": "немного денег",
       "why": "a little — немного, но хватает."
      },
      {
       "l": "a little tired",
       "r": "немного уставший",
       "why": "a little + прилагательное — «немного, слегка»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "very few buses",
        "r": "очень мало автобусов",
        "why": "very few — очень мало того, что можно посчитать."
       },
       {
        "l": "a few buses",
        "r": "несколько автобусов",
        "why": "a few — несколько, хватает."
       },
       {
        "l": "very little time",
        "r": "очень мало времени",
        "why": "very little — очень мало того, что нельзя посчитать."
       },
       {
        "l": "a little time",
        "r": "немного времени",
        "why": "a little — немного, но хватает."
       },
       {
        "l": "a little cold",
        "r": "немного холодно",
        "why": "a little + прилагательное — «немного, слегка»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошла поездка?",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Марк вернулся из похода. Люси расспрашивает его.",
     "lines": [
      {
       "who": 0,
       "t": "How was your camping trip?"
      },
      {
       "who": 1,
       "t": "Great, but it was ___ cold at night.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "Перед прилагательным cold — *a little*: «немного холодно»."
        },
        {
         "t": "a few",
         "why": "a few — только перед тем, что можно посчитать. Перед прилагательным — *a little*."
        },
        {
         "t": "very few",
         "why": "very few — «очень мало чего-то». Перед прилагательным — *a little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Were there many people at the campsite?"
      },
      {
       "who": 1,
       "t": "No, ___ people go there in October.",
       "opts": [
        {
         "t": "very few",
         "ok": true,
         "why": "people можно посчитать, их очень мало → *very few*."
        },
        {
         "t": "very little",
         "why": "very little — с тем, что не посчитать. people можно посчитать → *very few*."
        },
        {
         "t": "very a few",
         "why": "very с a не ставят. Нужно *very few*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And did you have enough food?"
      },
      {
       "who": 1,
       "t": "Not really. We had ___ food left on the last day.",
       "opts": [
        {
         "t": "very little",
         "ok": true,
         "why": "food не посчитать, и её почти не осталось (Not really) → *very little*."
        },
        {
         "t": "very few",
         "why": "very few — с тем, что можно посчитать. food — нельзя → *very little*."
        },
        {
         "t": "a little",
         "why": "a little — «немного, но хватает». А еды не хватало (Not really) → *very little*."
        }
       ]
      }
     ],
     "why": "a little cold (немного), very few people, very little food (очень мало).",
     "retry": {
      "names": [
       "Lucy",
       "Mark"
      ],
      "scene": "Люси вернулась из Лондона. Марк расспрашивает её.",
      "lines": [
       {
        "who": 1,
        "t": "How was your hotel in London?"
       },
       {
        "who": 0,
        "t": "Nice, but the room was ___ small.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "Перед прилагательным small — *a little*: «немного маленький»."
         },
         {
          "t": "a few",
          "why": "a few — только перед тем, что можно посчитать. Перед прилагательным — *a little*."
         },
         {
          "t": "very few",
          "why": "very few — «очень мало чего-то». Перед прилагательным — *a little*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you go shopping?"
       },
       {
        "who": 0,
        "t": "Not much. ___ shops were open on Sunday.",
        "opts": [
         {
          "t": "Very few",
          "ok": true,
          "why": "shops можно посчитать, их было очень мало → *Very few*."
         },
         {
          "t": "Very little",
          "why": "very little — с тем, что не посчитать. shops можно посчитать → *Very few*."
         },
         {
          "t": "Very a few",
          "why": "very с a не ставят. Нужно *Very few*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you see the British Museum?"
       },
       {
        "who": 0,
        "t": "Yes, but we had ___ time there — only half an hour.",
        "opts": [
         {
          "t": "very little",
          "ok": true,
          "why": "time не посчитать, его было очень мало → *very little*."
         },
         {
          "t": "very few",
          "why": "very few — с тем, что можно посчитать. time — нельзя → *very little*."
         },
         {
          "t": "a little",
          "why": "a little — «немного, но хватает». А тут «всего полчаса» → *very little*."
         }
        ]
       }
      ],
      "why": "a little small (немного), very few shops, very little time (очень мало)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи сильнее",
   "say": "Перепиши предложение, как сказано.",
   "hint": "not many → very few, not much → very little. very — без a.",
   "items": [
    {
     "src": "Not many people came to the museum.",
     "task": "Скажи сильнее, с very: … people came to the museum.",
     "answers": [
      "Very few people came to the museum."
     ],
     "why": "people можно посчитать → *Very few people* came to the museum.",
     "wrong": [
      {
       "a": [
        "Very little people came to the museum."
       ],
       "why": "people можно посчитать → *very few*, не very little."
      },
      {
       "a": [
        "Very a few people came to the museum."
       ],
       "why": "very с a не ставят → *Very few*."
      },
      {
       "a": [
        "Few people came to the museum.",
        "A few people came to the museum."
       ],
       "why": "Нужно сильнее, с very: *Very few*."
      }
     ],
     "other": "Нужно: Very few people came to the museum.",
     "retry": {
      "src": "We didn't have much time in London.",
      "task": "Скажи сильнее, с very: We had …",
      "answers": [
       "We had very little time in London."
      ],
      "why": "time не посчитать → We had *very little time* in London.",
      "wrong": [
       {
        "a": [
         "We had very few time in London."
        ],
        "why": "time не посчитать → *very little*, не very few."
       },
       {
        "a": [
         "We had very a little time in London."
        ],
        "why": "very с a не ставят → *very little*."
       },
       {
        "a": [
         "We had little time in London.",
         "We had a little time in London."
        ],
        "why": "Нужно сильнее, с very: *very little*."
       }
      ],
      "other": "Нужно: We had very little time in London."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "q": "Три фразы составлены верно. Какая — с ошибкой?",
     "cards": [
      {
       "t": "a few tired",
       "ok": true,
       "why": "Лишнее: перед прилагательным — *a little* tired, не a few."
      },
      {
       "t": "a little cold",
       "why": "Верно: a little + прилагательное — «немного холодно»."
      },
      {
       "t": "a little expensive",
       "why": "Верно: a little + прилагательное — «немного дорогой»."
      },
      {
       "t": "a little noisy",
       "why": "Верно: a little + прилагательное — «немного шумный»."
      }
     ],
     "why": "Перед прилагательным — только a little: a little cold / expensive / noisy / tired.",
     "retry": {
      "q": "Три фразы составлены верно. Какая — с ошибкой?",
      "cards": [
       {
        "t": "a few sleepy",
        "ok": true,
        "why": "Лишнее: перед прилагательным — *a little* sleepy, не a few."
       },
       {
        "t": "a little hungry",
        "why": "Верно: a little + прилагательное — «немного голодный»."
       },
       {
        "t": "a little late",
        "why": "Верно: a little + прилагательное — «немного поздно»."
       },
       {
        "t": "a little nervous",
        "why": "Верно: a little + прилагательное — «немного нервничаю»."
       }
      ],
      "why": "Перед прилагательным — только a little: a little hungry / late / nervous / sleepy."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "s": "We had very few time in Rome, so we saw only the Colosseum.",
     "bad": 3,
     "fix": [
      "little"
     ],
     "why": "time не посчитать → very *little* time.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "very much time — «очень много», а тут «очень мало» → very *little*."
      }
     ],
     "pick": {
      "2": "*very* — верно: «очень мало». Ошибка в следующем слове."
     },
     "retry": {
      "s": "Very little passengers were on the plane, so we had lots of space.",
      "bad": 1,
      "fix": [
       "few"
      ],
      "why": "passengers можно посчитать → Very *few* passengers.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "Very many — «очень много», а тут места было много, значит, пассажиров мало → Very *few*."
       }
      ],
      "pick": {
       "0": "*Very* — верно: «очень мало». Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "I'm a few tired after the long journey.",
     "bad": 2,
     "fix": [
      "little",
      "bit"
     ],
     "why": "Перед прилагательным tired — a *little*: «немного устал».",
     "wrong": [
      {
       "a": [
        "lot"
       ],
       "why": "a lot перед прилагательным не ставят. Нужно a *little* tired."
      }
     ],
     "pick": {
      "1": "*a* — верно: a little tired. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Take a sweater. The sea is a few cold today.",
      "bad": 7,
      "fix": [
       "little",
       "bit"
      ],
      "why": "Перед прилагательным cold — a *little*: «немного холодное».",
      "wrong": [
       {
        "a": [
         "lot"
        ],
        "why": "a lot перед прилагательным не ставят. Нужно a *little* cold."
       }
      ],
      "pick": {
       "1": "*a* — верно: a little cold. Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "ru": "В деревне очень мало магазинов.",
     "words": [
      "there",
      "are",
      "very",
      "few",
      "shops",
      "in",
      "the",
      "village"
     ],
     "extra": [
      "little"
     ],
     "answer": "There are very few shops in the village.",
     "alt": [
      "In the village there are very few shops."
     ],
     "why": "shops можно посчитать → *very few* shops.",
     "extraWhy": {
      "little": "shops можно посчитать → *few*, не little."
     },
     "wrong": [
      {
       "a": "There are few very shops in the village.",
       "why": "very ставим перед few: *very few*."
      }
     ],
     "other": "There are + very few + shops + in the village.",
     "retry": {
      "ru": "Вечером немного холодно.",
      "words": [
       "it's",
       "a",
       "little",
       "cold",
       "in",
       "the",
       "evening"
      ],
      "extra": [
       "few"
      ],
      "answer": "It's a little cold in the evening.",
      "alt": [
       "In the evening it's a little cold."
      ],
      "why": "Перед прилагательным cold — *a little*.",
      "extraWhy": {
       "few": "Перед прилагательным — *a little*, не a few."
      },
      "wrong": [
       {
        "a": "It's little a cold in the evening.",
        "why": "Сначала a, потом little: *a little* cold."
       }
      ],
      "other": "It's + a little + cold + in the evening."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "very few / very little — «очень мало» (few — что можно посчитать, little — что нельзя). Перед прилагательным — a little: «немного».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Very few people live on this island.",
       "ok": true,
       "why": "people можно посчитать → *very few*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "It's a little windy today, so take your jacket.",
       "ok": true,
       "why": "a little + прилагательное — «немного ветрено». Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "We have very few money left.",
       "ok": false,
       "why": "money не посчитать → *very little* money.",
       "brief": "Нужно very little."
      },
      {
       "s": "I felt a few sick on the boat.",
       "ok": false,
       "why": "Перед прилагательным sick — *a little*.",
       "brief": "Нужно a little."
      },
      {
       "s": "There was very little snow this winter.",
       "ok": true,
       "why": "snow не посчитать → *very little*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "very few — что можно посчитать, very little — что нельзя. Перед прилагательным — a little.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "There were very few seats left on the train.",
        "ok": true,
        "why": "seats можно посчитать → *very few*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Very little tourists come here in winter.",
        "ok": false,
        "why": "tourists можно посчитать → *Very few* tourists.",
        "brief": "Нужно very few."
       },
       {
        "s": "The museum was a little boring.",
        "ok": true,
        "why": "a little + прилагательное — «немного скучный». Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "My suitcase is a few heavy.",
        "ok": false,
        "why": "Перед прилагательным heavy — *a little*.",
        "brief": "Нужно a little."
       },
       {
        "s": "We had very little time at the airport.",
        "ok": true,
        "why": "time не посчитать → *very little*. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "very few — что можно посчитать, very little — что нельзя. Перед прилагательным — a little."
     }
    }
   ]
  }
 ]
};
