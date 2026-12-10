/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-adverbs-of-frequency-more",
 "grade": 6,
 "group": "10+",
 "module": "Module 4 · Day after day",
 "topic": "Adverbs of frequency",
 "title": "seldom, rarely; can never, doesn't always",
 "memo": {
  "rule": "Два новых слова: {p:seldom} и {p:rarely} — оба значат *«редко»*. А после *can* и *don't / doesn't* наречие частотности ставим *сразу после них*.",
  "table": {
   "title": "Новые слова",
   "head": [
    "Слово",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{p:seldom}",
     "редко",
     "I {p:seldom} eat fast food.\nЯ редко ем фастфуд."
    ],
    [
     "{p:rarely}",
     "редко",
     "Dad {p:rarely} watches TV.\nПапа редко смотрит телевизор."
    ]
   ]
  },
  "tables": [
   {
    "title": "Куда поставить",
    "head": [
     "",
     "Куда",
     "Пример"
    ],
    "rows": [
     [
      "*can*",
      "*после* can",
      "He {b:can} {p:never} wake up early.\nОн никак не может проснуться рано."
     ],
     [
      "*don't / doesn't*",
      "*после* don't / doesn't",
      "She {b:doesn't} {p:always} walk to school.\nОна не всегда ходит в школу пешком."
     ],
     [
      "обычный глагол",
      "*перед* глаголом",
      "We {p:rarely} {b:go} to the cinema.\nМы редко ходим в кино."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I don't seldom watch TV.",
    "good": "I seldom watch TV.",
    "why": "*seldom* уже значит «редко» — don't не нужен."
   },
   {
    "bad": "He can wake up never early.",
    "good": "He can never wake up early.",
    "why": "Наречие — *сразу после can*."
   },
   {
    "bad": "She can't never sleep on a bus.",
    "good": "She can never sleep on a bus.",
    "why": "*never* уже «никогда не» — нужно *can*, не can't."
   }
  ],
  "remember": "*can, don't, doesn't* + наречие + глагол: can {p:never} sleep, doesn't {p:always} walk.",
  "note": "Где seldom и rarely на шкале: always → usually → often → sometimes → {p:seldom / rarely} → never.",
  "examples": [
   {
    "en": "My grandpa seldom drives his car.",
    "ru": "Дедушка редко водит машину."
   },
   {
    "en": "We rarely have dinner at a restaurant.",
    "ru": "Мы редко ужинаем в ресторане."
   },
   {
    "en": "He can never wake up before ten o'clock.",
    "ru": "Он никак не может проснуться раньше десяти."
   },
   {
    "en": "Mum doesn't usually drink coffee in the evening.",
    "ru": "Вечером мама обычно не пьёт кофе."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как часто?",
   "say": "Прочитай и выбери слово по смыслу.",
   "hint": "seldom и rarely — «редко», never — «никогда».",
   "items": [
    {
     "q": "Lucy goes to the cinema once or twice a year. She ___ goes to the cinema.",
     "opts": [
      {
       "t": "rarely",
       "ok": true,
       "why": "Раз-два в год — это *редко*: *rarely*."
      },
      {
       "t": "often",
       "why": "*often* — «часто». А раз-два в год — это редко: *rarely*."
      },
      {
       "t": "usually",
       "why": "*usually* — «обычно». А раз-два в год — это редко: *rarely*."
      }
     ],
     "retry": {
      "q": "My uncle eats sweets only on his birthday. He ___ eats sweets.",
      "opts": [
       {
        "t": "seldom",
        "ok": true,
        "why": "Только в день рождения — это *редко*: *seldom*."
       },
       {
        "t": "always",
        "why": "*always* — «всегда». А только в день рождения — это редко: *seldom*."
       },
       {
        "t": "often",
        "why": "*often* — «часто». А только в день рождения — это редко: *seldom*."
       }
      ]
     }
    },
    {
     "q": "Nick wakes up at eleven every Saturday and Sunday. He can ___ get up early at the weekend.",
     "opts": [
      {
       "t": "never",
       "ok": true,
       "why": "Каждые выходные встаёт в одиннадцать — значит, рано встать *никак не может*: *can never*."
      },
      {
       "t": "always",
       "why": "«Всегда может встать рано» — но он каждые выходные спит до одиннадцати. Нужно *never*."
      },
      {
       "t": "often",
       "why": "«Часто может встать рано» — но он каждые выходные спит до одиннадцати. Нужно *never*."
      }
     ],
     "retry": {
      "q": "Kate has a lot of homework every evening. She can ___ go to bed before eleven.",
      "opts": [
       {
        "t": "seldom",
        "ok": true,
        "why": "Уроков много каждый вечер — лечь до одиннадцати удаётся *редко*: *can seldom*."
       },
       {
        "t": "always",
        "why": "«Всегда может лечь до одиннадцати» — но уроков много каждый вечер. Нужно *seldom*."
       },
       {
        "t": "usually",
        "why": "«Обычно может лечь до одиннадцати» — но уроков много каждый вечер. Нужно *seldom*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «редко»",
   "hint": "Ищи два новых слова, которые значат «редко».",
   "items": [
    {
     "task": "Нажми на все слова, которые значат «редко».",
     "text": "Nick is a very busy boy. He can never sleep late on weekdays. He rarely watches TV, and he seldom plays computer games. But he doesn't always do his homework on time!",
     "ok": [
      14,
      19
     ],
     "notes": {
      "8": "*never* — «никогда», а не «редко».",
      "26": "*always* — «всегда»; doesn't always — «не всегда»."
     },
     "why": "«Редко» — *rarely* и *seldom*.",
     "retry": {
      "task": "Нажми на все слова, которые значат «редко».",
      "text": "My grandma lives in a small village. She seldom goes to town. She can always find something to do in her garden. She rarely watches TV and never uses a computer.",
      "ok": [
       8,
       23
      ],
      "notes": {
       "27": "*never* — «никогда», а не «редко».",
       "14": "*always* — «всегда»."
      },
      "why": "«Редко» — *seldom* и *rarely*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши три слова",
   "say": "Поставь слова из скобок в пропуск в правильном порядке.",
   "hint": "can / don't / doesn't → наречие → глагол.",
   "items": [
    {
     "q": "My sister ___ to school. She often takes the bus. *(doesn't / always / walk)*",
     "answers": [
      "doesn't always walk",
      "does not always walk"
     ],
     "why": "После *doesn't* — наречие, потом глагол: *doesn't always walk* — «не всегда ходит пешком».",
     "wrong": [
      {
       "a": [
        "always doesn't walk"
       ],
       "why": "Наречие ставится сразу *после* don't / doesn't."
      },
      {
       "a": [
        "doesn't walk always"
       ],
       "why": "Наречие стоит *перед* глаголом, сразу после doesn't: *doesn't always walk*."
      },
      {
       "a": [
        "doesn't always walks"
       ],
       "why": "После doesn't глагол без -s: *walk*."
      }
     ],
     "other": "Наречие ставится сразу *после* don't / doesn't.",
     "retry": {
      "q": "Dad ___ coffee. Sometimes he has tea. *(doesn't / always / drink)*",
      "answers": [
       "doesn't always drink",
       "does not always drink"
      ],
      "why": "После *doesn't* — наречие, потом глагол: *doesn't always drink* — «не всегда пьёт».",
      "wrong": [
       {
        "a": [
         "always doesn't drink"
        ],
        "why": "Наречие ставится сразу *после* don't / doesn't."
       },
       {
        "a": [
         "doesn't drink always"
        ],
        "why": "Наречие стоит *перед* глаголом, сразу после doesn't: *doesn't always drink*."
       },
       {
        "a": [
         "doesn't always drinks"
        ],
        "why": "После doesn't глагол без -s: *drink*."
       }
      ],
      "other": "Наречие ставится сразу *после* don't / doesn't."
     }
    },
    {
     "q": "I ___ on a plane. It's too noisy. *(can / never / sleep)*",
     "answers": [
      "can never sleep"
     ],
     "why": "После *can* — наречие, потом глагол: *can never sleep*.",
     "wrong": [
      {
       "a": [
        "never can sleep"
       ],
       "why": "По правилу наречие ставим сразу *после* can: *can never sleep*."
      },
      {
       "a": [
        "can sleep never"
       ],
       "why": "Наречие стоит *перед* глаголом, сразу после can: *can never sleep*."
      },
      {
       "a": [
        "can't never sleep"
       ],
       "why": "*never* уже «никогда не» — нужно *can*, а не can't."
      }
     ],
     "other": "Наречие ставится сразу *после* can.",
     "retry": {
      "q": "My little brother ___ his socks in the morning. *(can / never / find)*",
      "answers": [
       "can never find"
      ],
      "why": "После *can* — наречие, потом глагол: *can never find*.",
      "wrong": [
       {
        "a": [
         "never can find"
        ],
        "why": "По правилу наречие ставим сразу *после* can: *can never find*."
       },
       {
        "a": [
         "can find never"
        ],
        "why": "Наречие стоит *перед* глаголом, сразу после can: *can never find*."
       },
       {
        "a": [
         "can't never find"
        ],
        "why": "*never* уже «никогда не» — нужно *can*, а не can't."
       },
       {
        "a": [
         "can never finds"
        ],
        "why": "После can глагол без -s: *find*."
       }
      ],
      "other": "Наречие ставится сразу *после* can."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Переведи",
   "say": "Соедини русское предложение и английское.",
   "hint": "«Редко» — seldom / rarely. «Не всегда» — doesn't always. «Никак не может» — can never.",
   "items": [
    {
     "pairs": [
      {
       "l": "Я редко ем сладкое.",
       "r": "I rarely eat sweets.",
       "why": "«редко» — *rarely*."
      },
      {
       "l": "Он никак не может проснуться рано.",
       "r": "He can never wake up early.",
       "why": "*can never* — «никак не может, никогда не может»."
      },
      {
       "l": "Она не всегда ходит пешком.",
       "r": "She doesn't always walk.",
       "why": "«не всегда» — *doesn't always*."
      },
      {
       "l": "Мама обычно не пьёт кофе.",
       "r": "Mum doesn't usually drink coffee.",
       "why": "«обычно не» — *doesn't usually*."
      },
      {
       "l": "Ты всегда можешь мне позвонить.",
       "r": "You can always call me.",
       "why": "«всегда можешь» — *can always*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Мы редко ходим в кино.",
        "r": "We seldom go to the cinema.",
        "why": "«редко» — *seldom*."
       },
       {
        "l": "Я никак не могу уснуть в автобусе.",
        "r": "I can never sleep on a bus.",
        "why": "*can never* — «никак не могу»."
       },
       {
        "l": "Папа не всегда готовит ужин.",
        "r": "Dad doesn't always cook dinner.",
        "why": "«не всегда» — *doesn't always*."
       },
       {
        "l": "Брат обычно не завтракает.",
        "r": "My brother doesn't usually have breakfast.",
        "why": "«обычно не» — *doesn't usually*."
       },
       {
        "l": "Она всегда может нам помочь.",
        "r": "She can always help us.",
        "why": "«всегда может» — *can always*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Футбол или шахматы?",
   "say": "Выбери слова для реплик с пропуском.",
   "hint": "seldom / rarely — «редко», с ними don't не нужен. После can — сразу наречие, потом глагол.",
   "items": [
    {
     "names": [
      "Grandpa",
      "Max"
     ],
     "scene": "Макс в гостях у дедушки.",
     "lines": [
      {
       "who": 0,
       "t": "Do you want to watch the football match with me, Max?"
      },
      {
       "who": 1,
       "t": "Sorry, Grandpa. I ___ watch football. It's boring!",
       "opts": [
        {
         "t": "seldom",
         "ok": true,
         "why": "Футбол ему скучен — смотрит *редко*: *seldom*."
        },
        {
         "t": "don't seldom",
         "why": "*seldom* уже «редко», don't не нужен: *I seldom watch*."
        },
        {
         "t": "always",
         "why": "«Всегда смотрю футбол. Это скучно!» — не сходится. Нужно *seldom*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Well, I ___ watch it without you. Let's play chess, then.",
       "opts": [
        {
         "t": "can always",
         "ok": true,
         "why": "После *can* — наречие: *can always watch* — «всегда могу посмотреть»."
        },
        {
         "t": "can watch always",
         "why": "Наречие ставится сразу после can, *перед* глаголом: *can always watch*."
        },
        {
         "t": "always can't",
         "why": "Тут нужно «всегда могу», и наречие — после can: *can always*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! But I ___ beat you, Grandpa!",
       "opts": [
        {
         "t": "can never",
         "ok": true,
         "why": "После *can* — наречие: *can never beat* — «никогда не могу обыграть»."
        },
        {
         "t": "can't never",
         "why": "*never* уже «никогда не» — нужно *can never*."
        },
        {
         "t": "can beat never",
         "why": "Наречие ставится сразу после can, *перед* глаголом: *can never beat*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's because you ___ practise!",
       "opts": [
        {
         "t": "rarely",
         "ok": true,
         "why": "Он мало тренируется — *rarely* (редко)."
        },
        {
         "t": "rarely don't",
         "why": "*rarely* уже «редко», don't не нужен: *you rarely practise*."
        }
       ]
      }
     ],
     "why": "seldom / rarely — «редко». После can и don't / doesn't — сразу наречие: *can never*, *don't often*.",
     "retry": {
      "names": [
       "Mum",
       "Ella"
      ],
      "scene": "Элла с мамой собираются в магазин.",
      "lines": [
       {
        "who": 0,
        "t": "Ella, let's go shopping on Saturday."
       },
       {
        "who": 1,
        "t": "Oh, Mum, I ___ go shopping. I don't like it!",
        "opts": [
         {
          "t": "rarely",
          "ok": true,
          "why": "Ей не нравятся магазины — ходит *редко*: *rarely*."
         },
         {
          "t": "don't rarely",
          "why": "*rarely* уже «редко», don't не нужен: *I rarely go*."
         },
         {
          "t": "often",
          "why": "«Часто хожу по магазинам. Не люблю это!» — не сходится. Нужно *rarely*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But you ___ find jeans for school without me!",
        "opts": [
         {
          "t": "can never",
          "ok": true,
          "why": "После *can* — наречие: *can never find* — «никогда не можешь найти»."
         },
         {
          "t": "can't never",
          "why": "*never* уже «никогда не» — нужно *can never*."
         },
         {
          "t": "can find never",
          "why": "Наречие ставится сразу после can, *перед* глаголом: *can never find*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's true. You ___ choose nice things.",
        "opts": [
         {
          "t": "can always",
          "ok": true,
          "why": "После *can* — наречие: *can always choose* — «всегда умеешь выбрать»."
         },
         {
          "t": "can choose always",
          "why": "Наречие ставится сразу после can, *перед* глаголом: *can always choose*."
         },
         {
          "t": "always can't",
          "why": "Тут нужно «всегда можешь», и наречие — после can: *can always*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And we ___ have an ice cream after shopping!",
        "opts": [
         {
          "t": "can always",
          "ok": true,
          "why": "После *can* — наречие: *can always have* — «всегда можем съесть»."
         },
         {
          "t": "can have always",
          "why": "Наречие ставится сразу после can, *перед* глаголом: *can always have*."
         }
        ]
       }
      ],
      "why": "seldom / rarely — «редко». После can и don't / doesn't — сразу наречие: *can never*, *don't often*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вставь наречие",
   "say": "Напиши предложение целиком.",
   "hint": "can / don't / doesn't → наречие → глагол.",
   "items": [
    {
     "src": "I can sleep in the car. *(never)*",
     "task": "Вставь слово из скобок на правильное место.",
     "answers": [
      "I can never sleep in the car."
     ],
     "why": "После *can* — наречие: *can never sleep*.",
     "wrong": [
      {
       "a": [
        "I never can sleep in the car."
       ],
       "why": "По правилу наречие ставим сразу *после* can: *can never sleep*."
      },
      {
       "a": [
        "I can sleep never in the car.",
        "I can sleep in the car never."
       ],
       "why": "Наречие ставится сразу *после* can."
      }
     ],
     "other": "Наречие ставится сразу *после* can.",
     "retry": {
      "src": "My cat can catch a mouse. *(never)*",
      "task": "Вставь слово из скобок на правильное место.",
      "answers": [
       "My cat can never catch a mouse."
      ],
      "why": "После *can* — наречие: *can never catch*.",
      "wrong": [
       {
        "a": [
         "My cat never can catch a mouse."
        ],
        "why": "По правилу наречие ставим сразу *после* can: *can never catch*."
       },
       {
        "a": [
         "My cat can catch never a mouse.",
         "My cat can catch a mouse never."
        ],
        "why": "Наречие ставится сразу *после* can."
       }
      ],
      "other": "Наречие ставится сразу *после* can."
     }
    },
    {
     "src": "My brother doesn't tidy his room. *(always)*",
     "task": "Вставь слово из скобок на правильное место.",
     "answers": [
      "My brother doesn't always tidy his room.",
      "My brother does not always tidy his room."
     ],
     "why": "После *doesn't* — наречие: *doesn't always tidy*.",
     "wrong": [
      {
       "a": [
        "My brother always doesn't tidy his room."
       ],
       "why": "Наречие ставится сразу *после* don't / doesn't."
      },
      {
       "a": [
        "My brother doesn't tidy always his room.",
        "My brother doesn't tidy his room always."
       ],
       "why": "Наречие ставится сразу *после* don't / doesn't."
      }
     ],
     "other": "Наречие ставится сразу *после* don't / doesn't.",
     "retry": {
      "src": "We don't go to school by car. *(usually)*",
      "task": "Вставь слово из скобок на правильное место.",
      "answers": [
       "We don't usually go to school by car.",
       "We do not usually go to school by car."
      ],
      "why": "После *don't* — наречие: *don't usually go*.",
      "wrong": [
       {
        "a": [
         "We don't go usually to school by car.",
         "We don't go to school by car usually."
        ],
        "why": "Наречие ставится сразу *после* don't / doesn't."
       }
      ],
      "other": "Наречие ставится сразу *после* don't / doesn't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "seldom / rarely — без don't. После can и don't / doesn't — сразу наречие.",
   "items": [
    {
     "q": "Одно предложение составлено с ошибкой. Найди его.",
     "cards": [
      {
       "t": "He can never get up early.",
       "why": "Верно: наречие после can."
      },
      {
       "t": "I seldom eat chips.",
       "why": "Верно: «Я редко ем чипсы»."
      },
      {
       "t": "She doesn't always walk to school.",
       "why": "Верно: наречие после doesn't."
      },
      {
       "t": "We don't seldom go out.",
       "why": "Лишнее: seldom уже «редко», don't не нужен — *We seldom go out.*",
       "ok": true
      },
      {
       "t": "They rarely watch TV.",
       "why": "Верно: «Они редко смотрят телевизор»."
      }
     ],
     "why": "seldom / rarely — без don't. После can и don't / doesn't — сразу наречие.",
     "retry": {
      "q": "Одно предложение составлено с ошибкой. Найди его.",
      "cards": [
       {
        "t": "I can always help you.",
        "why": "Верно: наречие после can."
       },
       {
        "t": "Mum rarely drinks cola.",
        "why": "Верно: «Мама редко пьёт колу»."
       },
       {
        "t": "Tom can't never find his keys.",
        "why": "Лишнее: never уже «никогда не» — *Tom can never find his keys.*",
        "ok": true
       },
       {
        "t": "We don't usually eat out.",
        "why": "Верно: наречие после don't."
       },
       {
        "t": "My granny seldom uses a computer.",
        "why": "Верно: «Бабушка редко пользуется компьютером»."
       }
      ],
      "why": "seldom / rarely — без don't. После can и don't / doesn't — сразу наречие."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "can → наречие → глагол. С seldom / rarely отрицание не нужно.",
   "items": [
    {
     "ru": "Он никак не может проснуться раньше десяти.",
     "words": [
      "he",
      "can",
      "never",
      "wake",
      "up",
      "before",
      "ten"
     ],
     "extra": [
      "can't"
     ],
     "extraWhy": {
      "can't": "never уже «никогда не» — нужно *can*, а не can't."
     },
     "answer": "He can never wake up before ten.",
     "why": "После *can* — наречие, потом глагол: *can never wake up*.",
     "wrong": [
      {
       "a": "he never can wake up before ten",
       "why": "По правилу наречие ставим сразу *после* can: *can never wake up*."
      }
     ],
     "other": "can → наречие → глагол.",
     "retry": {
      "ru": "Она редко ходит в бассейн.",
      "words": [
       "she",
       "rarely",
       "goes",
       "to",
       "the",
       "swimming",
       "pool"
      ],
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "rarely уже «редко», doesn't не нужен."
      },
      "answer": "She rarely goes to the swimming pool.",
      "why": "Обычный глагол *goes* — наречие перед ним: *rarely goes*.",
      "wrong": [
       {
        "a": "she goes rarely to the swimming pool",
        "why": "Наречие ставится *перед* обычным глаголом: *rarely goes*."
       }
      ],
      "other": "Наречие ставится перед обычным глаголом."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши правильное.",
   "hint": "never уже значит «никогда не». Двух отрицаний в английском предложении не бывает.",
   "items": [
    {
     "s": "We can't never go to bed late on weekdays.",
     "bad": 1,
     "fix": [
      "can"
     ],
     "why": "*never* уже «никогда не», поэтому нужно *can never*.",
     "wrong": [
      {
       "a": [
        "don't",
        "cannot"
       ],
       "why": "*never* уже «никогда не» — второе отрицание не нужно: *can never*."
      }
     ],
     "pick": {
      "2": "*never* на месте — сразу после can. Ошибка рядом.",
      "3": "*go* — верно: глагол без to после can."
     },
     "retry": {
      "s": "My little sister can't never sit still at the table.",
      "bad": 3,
      "fix": [
       "can"
      ],
      "why": "*never* уже «никогда не», поэтому нужно *can never*.",
      "wrong": [
       {
        "a": [
         "don't",
         "cannot"
        ],
        "why": "*never* уже «никогда не» — второе отрицание не нужно: *can never*."
       }
      ],
      "pick": {
       "4": "*never* на месте — сразу после can. Ошибка рядом.",
       "5": "*sit* — верно: глагол без to после can."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "seldom / rarely — «редко», без don't. После can и don't / doesn't — сразу наречие.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My dad seldom cooks dinner.",
       "ok": true,
       "why": "Верно: «Папа редко готовит ужин».",
       "brief": "seldom cooks."
      },
      {
       "s": "I don't rarely eat meat.",
       "ok": false,
       "why": "*rarely* уже «редко»: *I rarely eat meat.*",
       "brief": "без don't."
      },
      {
       "s": "She can always find time for her friends.",
       "ok": true,
       "why": "Верно: наречие после can.",
       "brief": "can always."
      },
      {
       "s": "He doesn't play often tennis.",
       "ok": false,
       "why": "Наречие сразу после doesn't: *He doesn't often play tennis.*",
       "brief": "doesn't often play."
      },
      {
       "s": "We can never stay up late.",
       "ok": true,
       "why": "Верно: наречие после can.",
       "brief": "can never."
      }
     ],
     "why": "seldom / rarely — без don't. После can и don't / doesn't — сразу наречие, потом глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We rarely go to the theatre.",
        "ok": true,
        "why": "Верно: «Мы редко ходим в театр».",
        "brief": "rarely go."
       },
       {
        "s": "My granny doesn't seldom drive.",
        "ok": false,
        "why": "*seldom* уже «редко»: *My granny seldom drives.*",
        "brief": "без doesn't."
       },
       {
        "s": "I can sometimes help my dad in the garage.",
        "ok": true,
        "why": "Верно: наречие после can.",
        "brief": "can sometimes."
       },
       {
        "s": "Tom doesn't walk always to school.",
        "ok": false,
        "why": "Наречие сразу после doesn't: *Tom doesn't always walk to school.*",
        "brief": "doesn't always walk."
       },
       {
        "s": "You can always ask me.",
        "ok": true,
        "why": "Верно: наречие после can.",
        "brief": "can always."
       }
      ],
      "why": "seldom / rarely — без don't. После can и don't / doesn't — сразу наречие, потом глагол."
     }
    }
   ]
  }
 ]
};
