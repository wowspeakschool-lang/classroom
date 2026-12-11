/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-continuous-changing",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Continuous",
 "title": "Present Continuous: It's getting colder. He's always losing his keys!",
 "memo": {
  "rule": "Ещё два случая Present Continuous: что-то *меняется, растёт, развивается* — и *раздражает*: «он вечно…!» (с always, constantly, continually).",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*Меняется,\nразвивается*",
     "It {b:is getting} colder.\nСтановится холоднее.\nYour English {b:is improving}.\nТвой английский становится лучше."
    ],
    [
     "*Раздражает*:\n«вечно он…!»",
     "He {b:is} {r:always} {b:losing} his keys!\nОн вечно теряет ключи!\nYou{b:'re} {r:constantly} {b:interrupting} me!\nТы постоянно меня перебиваешь!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоит always",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Жалоба\nis + {r:always} + V-ing",
      "She's {r:always} borrow{o:ing} my clothes!\nВечно она берёт мою одежду!"
     ],
     [
      "Просто привычка\n{r:always} + V(-s)",
      "She {r:always} borrow{o:s} books from the library.\nОна всегда берёт книги в библиотеке."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It gets colder and colder now.",
    "good": "It is getting colder and colder.",
    "why": "Меняется прямо сейчас — Present Continuous."
   },
   {
    "bad": "He always is losing his keys!",
    "good": "He is always losing his keys!",
    "why": "always — между is и V-ing."
   }
  ],
  "remember": "Становится, растёт, улучшается — {b:is getting / is growing / is improving}. Жалоба «вечно он…!» — {b:is} {r:always / constantly / continually} + V-ing.",
  "note": "Слова-подсказки для перемен: get (become) + прилагательное (*getting warmer*), more and more, grow, rise, go up, change, improve.",
  "examples": [
   {
    "en": "The days are getting shorter.",
    "ru": "Дни становятся короче."
   },
   {
    "en": "More and more teenagers are using smartphones.",
    "ru": "Всё больше подростков пользуются смартфонами."
   },
   {
    "en": "My brother is always taking my things without asking!",
    "ru": "Брат вечно берёт мои вещи без спроса!"
   },
   {
    "en": "You're constantly complaining about the food!",
    "ru": "Ты постоянно жалуешься на еду!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Что-то меняется — am/is/are + V-ing. Жалоба «вечно он…!» — is + always + V-ing.",
   "items": [
    {
     "q": "Look out of the window! It ___ dark.",
     "opts": [
      {
       "t": "is getting",
       "ok": true,
       "why": "Темнеет прямо сейчас, ситуация меняется: *is getting dark*."
      },
      {
       "t": "gets",
       "why": "Present Simple — о том, что бывает обычно. А темнеет на наших глазах: *is getting*."
      },
      {
       "t": "getting",
       "why": "Без is нельзя: *is getting*."
      }
     ],
     "retry": {
      "q": "Turn on the heating, please. It ___ really cold in here.",
      "opts": [
       {
        "t": "is getting",
        "ok": true,
        "why": "Холодает прямо сейчас — ситуация меняется: *is getting cold*."
       },
       {
        "t": "gets",
        "why": "Present Simple — о том, что бывает обычно. А холодает сейчас: *is getting*."
       },
       {
        "t": "getting",
        "why": "Без is нельзя: *is getting*."
       }
      ]
     }
    },
    {
     "q": "My brother ___ my things without asking! It's so annoying!",
     "opts": [
      {
       "t": "is always taking",
       "ok": true,
       "why": "Жалоба: «вечно он берёт!» — *is always taking*."
      },
      {
       "t": "always takes",
       "why": "always takes — спокойный факт о привычке. А тут раздражение (It's so annoying!): *is always taking*."
      },
      {
       "t": "always is taking",
       "why": "always стоит между is и V-ing: *is always taking*."
      }
     ],
     "retry": {
      "q": "Ugh! Our neighbour ___ his car horn late at night!",
      "opts": [
       {
        "t": "is constantly using",
        "ok": true,
        "why": "Жалоба: «постоянно сигналит!» — *is constantly using*."
       },
       {
        "t": "constantly uses",
        "why": "Это спокойный факт. А тут раздражение (Ugh!): *is constantly using*."
       },
       {
        "t": "constantly is using",
        "why": "constantly стоит между is и V-ing: *is constantly using*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Перемены или раздражение?",
   "say": "Разложи предложения: что-то меняется — или кто-то жалуется?",
   "hint": "getting + прилагательное, grow, rise, go up, improve — перемены. always / constantly / continually + V-ing — раздражение.",
   "items": [
    {
     "cols": [
      "что-то меняется",
      "раздражает"
     ],
     "cards": [
      {
       "t": "The number of people in our town is growing.",
       "c": 0,
       "why": "growing — число растёт: перемена."
      },
      {
       "t": "Prices are going up.",
       "c": 0,
       "why": "going up — цены растут: перемена."
      },
      {
       "t": "Your English is getting better.",
       "c": 0,
       "why": "getting better — становится лучше: перемена."
      },
      {
       "t": "She's always interrupting me!",
       "c": 1,
       "why": "always + V-ing — жалоба: «вечно перебивает!»"
      },
      {
       "t": "You're constantly complaining!",
       "c": 1,
       "why": "constantly + V-ing — жалоба."
      },
      {
       "t": "He's continually borrowing my pen without asking!",
       "c": 1,
       "why": "continually + V-ing — жалоба."
      }
     ],
     "why": "Перемены: getting better, growing, going up. Раздражение: always / constantly / continually + V-ing.",
     "retry": {
      "cols": [
       "что-то меняется",
       "раздражает"
      ],
      "cards": [
       {
        "t": "The climate is changing.",
        "c": 0,
        "why": "changing — климат меняется."
       },
       {
        "t": "More and more people are buying electric cars.",
        "c": 0,
        "why": "more and more — всё больше: перемена."
       },
       {
        "t": "The days are getting longer.",
        "c": 0,
        "why": "getting longer — становятся длиннее: перемена."
       },
       {
        "t": "He's always leaving the door open!",
        "c": 1,
        "why": "always + V-ing — жалоба."
       },
       {
        "t": "My sister is constantly using my laptop!",
        "c": 1,
        "why": "constantly + V-ing — жалоба."
       },
       {
        "t": "You're always forgetting my birthday!",
        "c": 1,
        "why": "always + V-ing — жалоба."
       }
      ],
      "why": "Перемены: changing, more and more, getting longer. Раздражение: always / constantly + V-ing."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous. Если в скобках есть always или constantly — поставь его на место.",
   "hint": "am/is/are + V-ing; always / constantly — между am/is/are и V-ing.",
   "items": [
    {
     "q": "The Earth's climate ___ (change).",
     "answers": [
      "is changing"
     ],
     "why": "Климат меняется — *is changing* (e выпадает).",
     "wrong": [
      {
       "a": [
        "changes"
       ],
       "why": "Ситуация меняется сейчас — *is changing*."
      },
      {
       "a": [
        "is changeing"
       ],
       "why": "Немое -e выпадает: *changing*."
      },
      {
       "a": [
        "changing"
       ],
       "why": "Не хватает is: *is changing*."
      }
     ],
     "other": "Нужно am / is / are (+ always) + V-ing.",
     "retry": {
      "q": "The population of the world ___ (grow).",
      "answers": [
       "is growing"
      ],
      "why": "Население растёт — *is growing*.",
      "wrong": [
       {
        "a": [
         "grows"
        ],
        "why": "Ситуация меняется сейчас — *is growing*."
       },
       {
        "a": [
         "are growing"
        ],
        "why": "population — одно (it): *is growing*."
       },
       {
        "a": [
         "growing"
        ],
        "why": "Не хватает is: *is growing*."
       }
      ],
      "other": "Нужно am / is / are (+ always) + V-ing."
     }
    },
    {
     "q": "More and more teenagers ___ (use) social media.",
     "answers": [
      "are using"
     ],
     "why": "more and more — всё больше: *are using*.",
     "wrong": [
      {
       "a": [
        "use"
       ],
       "why": "more and more — растёт сейчас: *are using*."
      },
      {
       "a": [
        "are useing"
       ],
       "why": "Немое -e выпадает: *using*."
      },
      {
       "a": [
        "is using"
       ],
       "why": "teenagers — много: *are using*."
      }
     ],
     "other": "Нужно am / is / are (+ always) + V-ing.",
     "retry": {
      "q": "More and more young people ___ (shop) online.",
      "answers": [
       "are shopping"
      ],
      "why": "more and more — всё больше: *are shopping* (p удваивается).",
      "wrong": [
       {
        "a": [
         "shop"
        ],
        "why": "more and more — растёт сейчас: *are shopping*."
       },
       {
        "a": [
         "are shoping"
        ],
        "why": "shop: p удваивается — *shopping*."
       },
       {
        "a": [
         "is shopping"
        ],
        "why": "young people — много: *are shopping*."
       }
      ],
      "other": "Нужно am / is / are (+ always) + V-ing."
     }
    },
    {
     "q": "My little sister ___ (always / lose) her phone! It drives me mad!",
     "answers": [
      "is always losing"
     ],
     "why": "Жалоба: *is always losing* — always между is и V-ing.",
     "wrong": [
      {
       "a": [
        "always loses"
       ],
       "why": "always loses — спокойный факт. Тут раздражение (It drives me mad!): *is always losing*."
      },
      {
       "a": [
        "always is losing"
       ],
       "why": "always стоит между is и V-ing: *is always losing*."
      },
      {
       "a": [
        "is always loseing"
       ],
       "why": "Немое -e выпадает: *losing*."
      }
     ],
     "other": "Нужно am / is / are (+ always) + V-ing.",
     "retry": {
      "q": "Our teacher ___ (constantly / change) the timetable! It's so annoying!",
      "answers": [
       "is constantly changing"
      ],
      "why": "Жалоба: *is constantly changing* — constantly между is и V-ing.",
      "wrong": [
       {
        "a": [
         "constantly changes"
        ],
        "why": "Это спокойный факт. Тут раздражение: *is constantly changing*."
       },
       {
        "a": [
         "constantly is changing"
        ],
        "why": "constantly стоит между is и V-ing: *is constantly changing*."
       },
       {
        "a": [
         "is constantly changeing"
        ],
        "why": "Немое -e выпадает: *changing*."
       }
      ],
      "other": "Нужно am / is / are (+ always) + V-ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где здесь жалоба?",
   "hint": "always перед глаголом с -s — просто привычка. is + always + V-ing — жалоба.",
   "items": [
    {
     "task": "Нажми на слова always / constantly, которые выражают раздражение.",
     "text": "My brother always gets up early and he always helps Mum in the kitchen. But he is always taking my headphones and he is constantly leaving his socks on the floor!",
     "ok": [
      17,
      24
     ],
     "notes": {
      "2": "always gets up — просто привычка, не жалоба (Present Simple).",
      "8": "always helps — просто факт, тут даже похвала (Present Simple)."
     },
     "why": "Жалоба — is *always* taking, is *constantly* leaving: always / constantly + V-ing. С Present Simple always — просто привычка.",
     "retry": {
      "task": "Нажми на слова always / continually, которые выражают раздражение.",
      "text": "My friend Kate always does her homework on time and she always sends me nice messages. But she is always borrowing my pens and she is continually talking in class!",
      "ok": [
       19,
       26
      ],
      "notes": {
       "3": "always does — просто привычка, тут похвала (Present Simple).",
       "11": "always sends — просто факт, не жалоба (Present Simple)."
      },
      "why": "Жалоба — is *always* borrowing, is *continually* talking: always / continually + V-ing. С Present Simple always — просто привычка."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ну сколько можно!",
   "hint": "Жалоба: am/is/are + always + V-ing.",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Мама недовольна беспорядком в комнате Джека.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, look at your room! You ___ your clothes on the floor!",
       "opts": [
        {
         "t": "are always leaving",
         "ok": true,
         "why": "Жалоба: *are always leaving*."
        },
        {
         "t": "always leave",
         "why": "Это просто факт. Мама раздражена: *are always leaving*."
        },
        {
         "t": "always are leaving",
         "why": "always стоит между are и V-ing: *are always leaving*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry, Mum. I'll tidy up."
      },
      {
       "who": 0,
       "t": "And you ___ my towels!",
       "opts": [
        {
         "t": "are constantly taking",
         "ok": true,
         "why": "Жалоба: *are constantly taking*."
        },
        {
         "t": "constantly take",
         "why": "Это просто факт. Мама раздражена: *are constantly taking*."
        },
        {
         "t": "are constantly takeing",
         "why": "Немое -e выпадает: *taking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But Mum, my room ___ smaller and smaller — I need more space!",
       "opts": [
        {
         "t": "is getting",
         "ok": true,
         "why": "Комната «становится» меньше — перемена: *is getting*."
        },
        {
         "t": "gets",
         "why": "Перемена идёт сейчас — *is getting*."
        },
        {
         "t": "getting",
         "why": "Без is нельзя: *is getting*."
        }
       ]
      }
     ],
     "why": "Жалоба — always / constantly + V-ing; перемена — is getting.",
     "retry": {
      "names": [
       "Lucy",
       "Sam"
      ],
      "scene": "Люси жалуется брату на соседа.",
      "lines": [
       {
        "who": 0,
        "t": "Our new neighbour ___ loud music at night!",
        "opts": [
         {
          "t": "is always playing",
          "ok": true,
          "why": "Жалоба: *is always playing*."
         },
         {
          "t": "always plays",
          "why": "Это просто факт. Люси раздражена: *is always playing*."
         },
         {
          "t": "always is playing",
          "why": "always стоит между is и V-ing: *is always playing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know. And his dog ___!",
        "opts": [
         {
          "t": "is constantly barking",
          "ok": true,
          "why": "Жалоба: *is constantly barking*."
         },
         {
          "t": "constantly barks",
          "why": "Это просто факт. Сэм раздражён: *is constantly barking*."
         },
         {
          "t": "are constantly barking",
          "why": "his dog — один (it): *is constantly barking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's terrible. And my exams are soon — I ___ more and more nervous!",
        "opts": [
         {
          "t": "am getting",
          "ok": true,
          "why": "«Становлюсь» всё больше — перемена: *am getting*."
         },
         {
          "t": "get",
          "why": "Перемена идёт сейчас — *am getting*."
         },
         {
          "t": "is getting",
          "why": "С I — *am*: am getting."
         }
        ]
       }
      ],
      "why": "Жалоба — always / constantly + V-ing; перемена — am getting."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что меняется?",
   "say": "Соедини начало и конец предложения.",
   "hint": "Смотри на смысл и на is/are: один предмет — is, много — are.",
   "items": [
    {
     "pairs": [
      {
       "l": "In autumn the days",
       "r": "are getting shorter.",
       "why": "Осенью дни становятся короче."
      },
      {
       "l": "Because of pollution, our planet",
       "r": "is getting warmer.",
       "why": "Из-за загрязнения планета нагревается."
      },
      {
       "l": "You practise a lot, so your English",
       "r": "is improving.",
       "why": "Много занимаешься — английский улучшается."
      },
      {
       "l": "More and more people",
       "r": "are buying electric cars.",
       "why": "Всё больше людей покупают электромобили."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "In spring the days",
        "r": "are getting longer.",
        "why": "Весной дни становятся длиннее."
       },
       {
        "l": "Our town is very popular, so it",
        "r": "is growing fast.",
        "why": "Город популярный — быстро растёт."
       },
       {
        "l": "You train every day, so you",
        "r": "are getting stronger.",
        "why": "Тренируешься каждый день — становишься сильнее."
       },
       {
        "l": "Food is more expensive now — prices",
        "r": "are going up.",
        "why": "Цены растут."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Сокращения (he's, it's) тоже засчитаем.",
   "hint": "Перемена — am/is/are + getting / going up. Жалоба — is + always + V-ing.",
   "items": [
    {
     "src": "Tom forgets his homework all the time. His teacher is annoyed.",
     "task": "Пожалуйся, как учитель. Начни так: Tom is always …",
     "answers": [
      "Tom is always forgetting his homework!",
      "Tom's always forgetting his homework!"
     ],
     "why": "Жалоба: *Tom is always forgetting his homework!* (t удваивается: forgetting).",
     "wrong": [
      {
       "a": [
        "Tom always forgets his homework!"
       ],
       "why": "Это просто факт, а нужна жалоба: *is always forgetting*."
      },
      {
       "a": [
        "Tom is always forgeting his homework!"
       ],
       "why": "for-GET: ударный последний слог — t удваивается: *forgetting*."
      }
     ],
     "other": "Tom + is + always + forgetting + his homework.",
     "retry": {
      "src": "Ann interrupts me all the time. It's annoying.",
      "task": "Пожалуйся. Начни так: Ann is always …",
      "answers": [
       "Ann is always interrupting me!",
       "Ann's always interrupting me!"
      ],
      "why": "Жалоба: *Ann is always interrupting me!*",
      "wrong": [
       {
        "a": [
         "Ann always interrupts me!"
        ],
        "why": "Это просто факт, а нужна жалоба: *is always interrupting*."
       },
       {
        "a": [
         "Ann always is interrupting me!"
        ],
        "why": "always стоит между is и V-ing."
       }
      ],
      "other": "Ann + is + always + interrupting + me."
     }
    },
    {
     "src": "Things in the shops cost more and more these days.",
     "task": "Скажи, что цены растут. Начни так: Prices …",
     "answers": [
      "Prices are going up.",
      "Prices are rising.",
      "Prices are getting higher.",
      "Prices are increasing.",
      "Prices are going up these days.",
      "Prices are rising these days.",
      "Prices are getting higher these days.",
      "Prices are increasing these days."
     ],
     "why": "Ситуация меняется: *Prices are going up* (или *are rising*).",
     "wrong": [
      {
       "a": [
        "Prices go up.",
        "Prices go up these days.",
        "Prices rise.",
        "Prices rise these days."
       ],
       "why": "Перемена идёт сейчас — Present Continuous: *are going up*."
      },
      {
       "a": [
        "Prices is going up.",
        "Prices is rising."
       ],
       "why": "Prices — много: *are*."
      }
     ],
     "other": "Prices + are + going up.",
     "retry": {
      "src": "It is spring, and there is more and more light in the evenings.",
      "task": "Скажи, что дни становятся длиннее. Начни так: The days …",
      "answers": [
       "The days are getting longer.",
       "The days are getting longer and longer.",
       "The days are getting longer every week.",
       "The days are getting longer each week."
      ],
      "why": "Ситуация меняется: *The days are getting longer.*",
      "wrong": [
       {
        "a": [
         "The days get longer.",
         "The days get longer and longer."
        ],
        "why": "Перемена идёт сейчас — Present Continuous: *are getting longer*."
       },
       {
        "a": [
         "The days are geting longer."
        ],
        "why": "get: t удваивается — *getting*."
       }
      ],
      "other": "The days + are + getting + longer."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "Перемена — am/is/are + V-ing. Жалоба — am/is/are + always + V-ing.",
   "items": [
    {
     "s": "You are always leave your bag in the hall!",
     "bad": 3,
     "fix": [
      "leaving"
     ],
     "why": "После are always — V-ing: *leaving*.",
     "wrong": [
      {
       "a": [
        "leaves",
        "leaveing"
       ],
       "why": "Нужна форма -ing: *leaving* (e выпадает)."
      }
     ],
     "pick": {
      "2": "*always* стоит на месте: между are и V-ing."
     },
     "retry": {
      "s": "She is constantly complain about the food!",
      "bad": 3,
      "fix": [
       "complaining"
      ],
      "why": "После is constantly — V-ing: *complaining*.",
      "wrong": [
       {
        "a": [
         "complains",
         "complainning"
        ],
        "why": "Нужна форма -ing без удвоения: *complaining*."
       }
      ],
      "pick": {
       "2": "*constantly* стоит на месте: между is и V-ing."
      }
     }
    },
    {
     "s": "Put on a jumper — it gets colder.",
     "bad": 6,
     "fix": [
      "is getting",
      "'s getting"
     ],
     "why": "Холодает сейчас — перемена: *is getting*.",
     "wrong": [
      {
       "a": [
        "getting",
        "is geting"
       ],
       "why": "Нужно *is getting*: is + get с удвоенной t."
      }
     ],
     "pick": {
      "7": "*colder* — верно: get + прилагательное."
     },
     "retry": {
      "s": "Our town grows very fast at the moment.",
      "bad": 2,
      "fix": [
       "is growing",
       "'s growing"
      ],
      "why": "Город растёт сейчас — перемена: *is growing*.",
      "wrong": [
       {
        "a": [
         "growing",
         "are growing"
        ],
        "why": "Our town = it: *is growing*."
       }
      ],
      "pick": {
       "7": "*at the moment* — подсказка: процесс идёт сейчас."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Жалоба — is + always + V-ing. Привычка — always + глагол без -ing.",
   "items": [
    {
     "q": "Четыре фразы — жалобы. Одна — нет. Найди её.",
     "cards": [
      {
       "t": "He's always losing his keys!",
       "why": "Подходит: is always + V-ing — жалоба."
      },
      {
       "t": "You're constantly interrupting me!",
       "why": "Подходит: constantly + V-ing — жалоба."
      },
      {
       "t": "She's always borrowing my clothes!",
       "why": "Подходит: is always + V-ing — жалоба."
      },
      {
       "t": "He always goes to bed at ten.",
       "why": "Лишнее: always goes — просто привычка (Present Simple), без раздражения.",
       "ok": true
      },
      {
       "t": "They're continually making noise!",
       "why": "Подходит: continually + V-ing — жалоба."
      }
     ],
     "why": "Жалоба: always / constantly / continually + V-ing. always + Present Simple — просто привычка.",
     "retry": {
      "q": "Четыре фразы — жалобы. Одна — нет. Найди её.",
      "cards": [
       {
        "t": "My dad is always singing in the shower!",
        "why": "Подходит: is always + V-ing — жалоба."
       },
       {
        "t": "You're constantly checking your phone!",
        "why": "Подходит: constantly + V-ing — жалоба."
       },
       {
        "t": "She's always telling me what to do!",
        "why": "Подходит: is always + V-ing — жалоба."
       },
       {
        "t": "She always tells funny jokes.",
        "why": "Лишнее: always tells — просто привычка (Present Simple), тут даже похвала.",
        "ok": true
       },
       {
        "t": "He's continually asking silly questions!",
        "why": "Подходит: continually + V-ing — жалоба."
       }
      ],
      "why": "Жалоба: always / constantly / continually + V-ing. always + Present Simple — просто привычка."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "always — между am/is/are и V-ing. Перемена сейчас — am/is/are + V-ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "He's always losing his keys!",
       "ok": true,
       "why": "is + always + V-ing — верно.",
       "brief": "Верно."
      },
      {
       "s": "She always is complaining!",
       "ok": false,
       "why": "always стоит между is и V-ing: *She is always complaining!*",
       "brief": "Правильно: is always complaining."
      },
      {
       "s": "The weather is getting warmer.",
       "ok": true,
       "why": "Перемена — is getting. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Our town gets bigger and bigger now.",
       "ok": false,
       "why": "Перемена идёт сейчас: *Our town is getting bigger and bigger.*",
       "brief": "Нужно is getting."
      },
      {
       "s": "You're constantly forgetting my birthday!",
       "ok": true,
       "why": "constantly + V-ing — верно.",
       "brief": "Верно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Перемены — am/is/are + V-ing; жалоба — am/is/are + always + V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My sister is always using my laptop!",
        "ok": true,
        "why": "is + always + V-ing — верно.",
        "brief": "Верно."
       },
       {
        "s": "He constantly is talking in class!",
        "ok": false,
        "why": "constantly стоит между is и V-ing: *He is constantly talking in class!*",
        "brief": "Правильно: is constantly talking."
       },
       {
        "s": "The days are getting shorter.",
        "ok": true,
        "why": "Перемена — are getting. Верно.",
        "brief": "Верно."
       },
       {
        "s": "More and more people learn Chinese these days.",
        "ok": false,
        "why": "Перемена идёт сейчас: *More and more people are learning Chinese.*",
        "brief": "Нужно are learning."
       },
       {
        "s": "You're always leaving the lights on!",
        "ok": true,
        "why": "always + V-ing — верно.",
        "brief": "Верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Перемены — am/is/are + V-ing; жалоба — am/is/are + always + V-ing."
     }
    }
   ]
  }
 ]
};
