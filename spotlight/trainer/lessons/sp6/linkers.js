/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-linkers",
 "grade": 6,
 "group": "10+",
 "module": "Module 4 · Day after day",
 "topic": "Linkers",
 "title": "Linkers: then, after that, later, before, when",
 "video": "10+/Linkers - time and sequence+your typical day.mp4",
 "memo": {
  "rule": "Когда рассказываешь о своём дне по порядку, связывай действия словами-связками: «и», «потом», «после этого», «позже», «перед тем как», «когда».",
  "table": {
   "head": [
    "Связка",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:and}",
     "и",
     "I get up {b:and} have a shower.\nЯ встаю и принимаю душ."
    ],
    [
     "{b:then}",
     "потом, затем",
     "I have breakfast. {b:Then} I go to school.\nЯ завтракаю. Потом иду в школу."
    ],
    [
     "{b:after that}",
     "после этого",
     "{b:After that}, I do my homework.\nПосле этого я делаю уроки."
    ],
    [
     "{b:later}",
     "позже",
     "{b:Later}, I watch TV.\nПозже я смотрю телевизор."
    ],
    [
     "{p:before}",
     "перед тем как, до",
     "I read {p:before} I go to bed.\nЯ читаю перед тем, как лечь спать."
    ],
    [
     "{p:when}",
     "когда",
     "{p:When} I get home, I have lunch.\nКогда я прихожу домой, я обедаю."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоит связка",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:Then / After that / Later}\nначинают новый шаг",
      "I have lunch. {b:After that}, I go out.\nЯ обедаю. После этого иду гулять."
     ],
     [
      "{p:when / before}\n+ кто + что делает",
      "{p:When} *I get home*, I have lunch.\nКогда я прихожу домой, я обедаю."
     ],
     [
      "{b:and}\nмежду двумя действиями",
      "I get dressed {b:and} have breakfast.\nЯ одеваюсь и завтракаю."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Then I get home, I have a snack.",
    "good": "When I get home, I have a snack.",
    "why": "«Когда я прихожу…» — *When*."
   },
   {
    "bad": "Brush your teeth after that you go to bed.",
    "good": "Brush your teeth before you go to bed.",
    "why": "«Перед тем как» + действие — *before*."
   },
   {
    "bad": "I get up. When I have a shower.",
    "good": "I get up. Then I have a shower.",
    "why": "Новый шаг — *Then*; when — только «когда…»."
   }
  ],
  "remember": "После {p:when} и {p:before} идёт *кто + что делает*: when *I get home*, before *you eat*. {b:Then, after that, later} начинают новый шаг рассказа.",
  "note": "Если предложение начинается с When или с After that / Later, после этой части ставим запятую: When I get home, I … . После Then запятая не нужна.",
  "examples": [
   {
    "en": "I get up at seven and have a shower.",
    "ru": "Я встаю в семь и принимаю душ."
   },
   {
    "en": "When I get home, I have lunch. Then I do my homework.",
    "ru": "Когда я прихожу домой, я обедаю. Потом делаю уроки."
   },
   {
    "en": "After that, I take the dog for a walk.",
    "ru": "После этого я выгуливаю собаку."
   },
   {
    "en": "I always read before I go to bed.",
    "ru": "Я всегда читаю перед тем, как лечь спать."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Связка и перевод",
   "say": "Соедини английскую связку с переводом.",
   "hint": "and — и; then — потом; after that — после этого; later — позже; before — перед тем как; when — когда.",
   "items": [
    {
     "pairs": [
      {
       "l": "and",
       "r": "и",
       "why": "*and* — «и»: соединяет два действия."
      },
      {
       "l": "then",
       "r": "потом, затем",
       "why": "*then* — «потом»: следующий шаг."
      },
      {
       "l": "after that",
       "r": "после этого",
       "why": "*after that* — «после этого»."
      },
      {
       "l": "later",
       "r": "позже",
       "why": "*later* — «позже», через какое-то время."
      },
      {
       "l": "before",
       "r": "перед тем как",
       "why": "*before* — «перед тем как»."
      },
      {
       "l": "when",
       "r": "когда",
       "why": "*when* — «когда»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "before I go to bed",
        "r": "перед тем как лечь спать",
        "why": "*before* — «перед тем как»."
       },
       {
        "l": "when I get home",
        "r": "когда я прихожу домой",
        "why": "*when* — «когда»."
       },
       {
        "l": "After that, I go out.",
        "r": "После этого я ухожу гулять.",
        "why": "*After that* — «после этого»."
       },
       {
        "l": "Later, I watch TV.",
        "r": "Позже я смотрю телевизор.",
        "why": "*Later* — «позже»."
       },
       {
        "l": "Then I have lunch.",
        "r": "Потом я обедаю.",
        "why": "*Then* — «потом»."
       },
       {
        "l": "I get up and get dressed.",
        "r": "Я встаю и одеваюсь.",
        "why": "*and* — «и»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери связку",
   "say": "Выбери слово, которое подходит по смыслу.",
   "hint": "when / before + кто + что делает. Then / After that / Later — начинают новый шаг. and — между двумя действиями одного человека.",
   "items": [
    {
     "q": "___ I get home from school, I have a snack.",
     "opts": [
      {
       "t": "When",
       "ok": true,
       "why": "«*Когда* я прихожу домой, я перекусываю» — *When* + I get home."
      },
      {
       "t": "Then",
       "why": "Then — «потом», это новый шаг. А здесь «когда я прихожу…» — *When*."
      },
      {
       "t": "Later",
       "why": "Later — «позже». А здесь «когда я прихожу домой…» — *When*."
      }
     ],
     "retry": {
      "q": "___ the lesson ends, we go to the canteen.",
      "opts": [
       {
        "t": "When",
        "ok": true,
        "why": "«*Когда* урок заканчивается, мы идём в столовую» — *When*."
       },
       {
        "t": "After that",
        "why": "After that — «после этого», оно начинает новый шаг, а не «когда…». Нужно *When*."
       },
       {
        "t": "Then",
        "why": "Then — «потом», это новый шаг. А здесь «когда урок заканчивается…» — *When*."
       }
      ]
     }
    },
    {
     "q": "Always wash your hands ___ you have lunch.",
     "opts": [
      {
       "t": "before",
       "ok": true,
       "why": "«Мой руки *перед тем как* обедать» — *before*."
      },
      {
       "t": "after that",
       "why": "after that не соединяет части предложения, и смысл другой. Руки моют *before* — до еды."
      },
      {
       "t": "and",
       "why": "«Мой руки и ты обедаешь» — бессмыслица. Нужно «перед тем как»: *before*."
      }
     ],
     "retry": {
      "q": "I always check my bag ___ I leave the house.",
      "opts": [
       {
        "t": "before",
        "ok": true,
        "why": "«Проверяю сумку *перед тем как* выйти из дома» — *before*."
       },
       {
        "t": "later",
        "why": "later — «позже», оно не соединяет части. Сумку проверяют до выхода: *before*."
       },
       {
        "t": "after that",
        "why": "after that не соединяет части одного предложения. Сумку проверяют до выхода: *before*."
       }
      ]
     }
    },
    {
     "q": "I have a shower. ___ I get dressed.",
     "opts": [
      {
       "t": "Then",
       "ok": true,
       "why": "«Потом я одеваюсь» — новый шаг: *Then*."
      },
      {
       "t": "When",
       "why": "«Когда я одеваюсь.» — так предложение не закончено. Нужен новый шаг: *Then*."
      },
      {
       "t": "Before",
       "why": "«Перед тем как я одеваюсь.» — предложение не закончено. Нужно *Then*."
      }
     ],
     "retry": {
      "q": "We have lunch at one o'clock. ___, we play in the park.",
      "opts": [
       {
        "t": "After that",
        "ok": true,
        "why": "«После этого мы играем в парке» — новый шаг: *After that*."
       },
       {
        "t": "When",
        "why": "После When нужно «кто + что делает», а не запятая. Нужно *After that*."
       },
       {
        "t": "Before",
        "why": "«Перед, мы играем» — так нельзя. Новый шаг — *After that*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди связки",
   "say": "Прочитай и отметь.",
   "hint": "Ищи слова: and, then, after that, later, before, when. У after that отметь оба слова.",
   "items": [
    {
     "task": "Нажми на все слова-связки в рассказе Тома. У *after that* — оба слова.",
     "text": "On Saturdays I get up at nine and have breakfast with my family. Then I take the dog for a walk. After that, I meet my friends in the park. When I get home, I help my mum. Later, we watch a film together.",
     "ok": [
      7,
      13,
      21,
      22,
      30,
      38
     ],
     "notes": {
      "5": "*at nine* — это время, а не связка.",
      "10": "*with* — «с», это не связка.",
      "43": "*together* — «вместе», не связка."
     },
     "why": "Связки: and, Then, After that, When, Later — они ведут рассказ по порядку.",
     "retry": {
      "task": "Нажми на все слова-связки в рассказе Анны.",
      "text": "On school days I wake up at seven and get dressed. Then I have breakfast. Before I leave, I feed the cat. When lessons finish, I go to the swimming pool. Later, I do my homework.",
      "ok": [
       8,
       11,
       15,
       22,
       31
      ],
      "notes": {
       "6": "*at seven* — это время, а не связка.",
       "0": "*On school days* — когда это бывает, а не связка."
      },
      "why": "Связки: and, Then, Before, When, Later — они ведут рассказ по порядку."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "say": "Впиши связку по-английски. Подсказка — в скобках.",
   "hint": "Переведи подсказку в скобках: и — and, потом — then, после этого — after that, позже — later, перед тем как — before, когда — when.",
   "items": [
    {
     "q": "Brush your teeth ___ you go to bed. *(перед тем как)*",
     "answers": [
      "before"
     ],
     "why": "«Перед тем как» — *before*.",
     "wrong": [
      {
       "a": [
        "when"
       ],
       "why": "when — «когда». «Перед тем как» — *before*."
      },
      {
       "a": [
        "then"
       ],
       "why": "then — «потом». «Перед тем как» — *before*."
      }
     ],
     "other": "перед тем как = before",
     "retry": {
      "q": "Call me ___ you finish your homework. *(когда)*",
      "answers": [
       "when"
      ],
      "why": "«Когда» — *when*.",
      "wrong": [
       {
        "a": [
         "before"
        ],
        "why": "before — «перед тем как». «Когда» — *when*."
       },
       {
        "a": [
         "then"
        ],
        "why": "then — «потом». «Когда» — *when*."
       }
      ],
      "other": "когда = when"
     }
    },
    {
     "q": "I do my homework. ___, I play computer games. *(после этого)*",
     "answers": [
      "After that"
     ],
     "why": "«После этого» — *After that*, два слова.",
     "wrong": [
      {
       "a": [
        "Then"
       ],
       "why": "Then — «потом». В подсказке «после этого» — *After that*."
      },
      {
       "a": [
        "After",
        "That"
       ],
       "why": "Нужны оба слова: *After that*."
      }
     ],
     "other": "после этого = after that",
     "retry": {
      "q": "We go to the museum in the morning. ___, we have lunch in a café. *(после этого)*",
      "answers": [
       "After that"
      ],
      "why": "«После этого» — *After that*, два слова.",
      "wrong": [
       {
        "a": [
         "Then"
        ],
        "why": "Then — «потом». В подсказке «после этого» — *After that*."
       },
       {
        "a": [
         "After",
         "That"
        ],
        "why": "Нужны оба слова: *After that*."
       }
      ],
      "other": "после этого = after that"
     }
    },
    {
     "q": "My dad comes home at six. ___, he reads the newspaper. *(позже)*",
     "answers": [
      "Later"
     ],
     "why": "«Позже» — *Later*.",
     "wrong": [
      {
       "a": [
        "Then"
       ],
       "why": "Then — «потом», а в подсказке «позже» — *Later*."
      },
      {
       "a": [
        "After"
       ],
       "why": "after без that так не говорят. «Позже» — *Later*."
      }
     ],
     "other": "позже = later",
     "retry": {
      "q": "I have lunch at two. ___, I meet my friends. *(позже)*",
      "answers": [
       "Later"
      ],
      "why": "«Позже» — *Later*.",
      "wrong": [
       {
        "a": [
         "Then"
        ],
        "why": "Then — «потом», а в подсказке «позже» — *Later*."
       },
       {
        "a": [
         "After"
        ],
        "why": "after без that так не говорят. «Позже» — *Later*."
       }
      ],
      "other": "позже = later"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мой любимый день",
   "say": "Выбери связку в каждой реплике с пропуском.",
   "hint": "when / before + кто + что делает; Then / After that / Later — новый шаг; and — между двумя действиями.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт и Сэм рассказывают друг другу, как проходит их любимый день — воскресенье.",
     "why": "and — между действиями; When + I wake up; After that — новый шаг; before + I go to bed.",
     "lines": [
      {
       "who": 0,
       "t": "What do you do on Sundays, Sam?"
      },
      {
       "who": 1,
       "t": "I get up late ___ have pancakes for breakfast.",
       "opts": [
        {
         "t": "and",
         "ok": true,
         "why": "Два действия подряд: get up *and* have pancakes."
        },
        {
         "t": "when",
         "why": "После when нужно «кто + что делает»: when I … . Здесь просто два действия — *and*."
        },
        {
         "t": "after that",
         "why": "after that начинает новый шаг с новой фразы. Между двумя действиями — *and*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Me too! ___ I wake up, I read in bed for an hour.",
       "opts": [
        {
         "t": "When",
         "ok": true,
         "why": "«*Когда* я просыпаюсь, я читаю» — *When*."
        },
        {
         "t": "Then",
         "why": "«Потом я просыпаюсь, я читаю» — так не говорят. «Когда я просыпаюсь» — *When*."
        },
        {
         "t": "Later",
         "why": "«Позже я просыпаюсь, я читаю» — бессмыслица. Нужно *When*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I play football with my dad. ___, we go to the café.",
       "opts": [
        {
         "t": "After that",
         "ok": true,
         "why": "Новый шаг: «*После этого* мы идём в кафе»."
        },
        {
         "t": "Before",
         "why": "«Перед, мы идём…» — так нельзя: после before нужно «кто + что делает». Нужно *After that*."
        },
        {
         "t": "When",
         "why": "«Когда, мы идём…» — так нельзя. Новый шаг — *After that*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I always call my granny ___ I go to bed.",
       "opts": [
        {
         "t": "before",
         "ok": true,
         "why": "«Звоню бабушке *перед тем как* лечь спать» — *before*."
        },
        {
         "t": "then",
         "why": "then — «потом», оно не соединяет так части. Нужно *before*."
        },
        {
         "t": "later",
         "why": "later — «позже», оно не соединяет части. Нужно *before*."
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Бен и Люси рассказывают, как проходит их субботнее утро.",
      "why": "and — между действиями; Then — новый шаг; When + the bookshop opens; before + we go home.",
      "lines": [
       {
        "who": 0,
        "t": "What do you do on Saturday mornings, Lucy?"
       },
       {
        "who": 1,
        "t": "I tidy my room ___ water the plants.",
        "opts": [
         {
          "t": "and",
          "ok": true,
          "why": "Два действия подряд: tidy my room *and* water the plants."
         },
         {
          "t": "before",
          "why": "После before нужно «кто + что делает»: before I … . Здесь просто два действия — *and*."
         },
         {
          "t": "later",
          "why": "later начинает новый шаг. Между двумя действиями — *and*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I have a big breakfast. ___ I go to the market with my mum.",
        "opts": [
         {
          "t": "Then",
          "ok": true,
          "why": "Новый шаг: «*Потом* я иду на рынок»."
         },
         {
          "t": "When",
          "why": "«Когда я иду на рынок.» — предложение не закончено. Нужно *Then*."
         },
         {
          "t": "Before",
          "why": "«Перед тем как я иду на рынок.» — предложение не закончено. Нужно *Then*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! ___ the bookshop opens, I go and look at new comics.",
        "opts": [
         {
          "t": "When",
          "ok": true,
          "why": "«*Когда* книжный открывается, я иду…» — *When*."
         },
         {
          "t": "Then",
          "why": "«Потом книжный открывается, я иду» — так не говорят. Нужно *When*."
         },
         {
          "t": "After that",
          "why": "После After that ставят запятую и начинают новый шаг. Здесь «когда…» — *When*."
         }
        ]
       },
       {
        "who": 0,
        "t": "We buy some fruit ___ we go home.",
        "opts": [
         {
          "t": "before",
          "ok": true,
          "why": "«Покупаем фрукты *перед тем как* пойти домой» — *before*."
         },
         {
          "t": "then",
          "why": "then так не соединяет части. Нужно *before*."
         },
         {
          "t": "after that",
          "why": "after that не соединяет части одного предложения. Нужно *before*."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Одна карточка не подходит. Нажми на неё.",
   "hint": "Подумай, что значит каждое слово по-русски.",
   "items": [
    {
     "q": "Три слова значат «потом / позже / после этого». Какое — нет?",
     "why": "then, after that, later — следующий шаг; before — «перед тем как».",
     "cards": [
      {
       "t": "then",
       "why": "Подходит: «потом»."
      },
      {
       "t": "after that",
       "why": "Подходит: «после этого»."
      },
      {
       "t": "later",
       "why": "Подходит: «позже»."
      },
      {
       "t": "before",
       "ok": true,
       "why": "Лишнее: before — «перед тем как», это не «потом»."
      }
     ],
     "retry": {
      "q": "Три слова значат «потом / позже / после этого». Какое — нет?",
      "why": "then, after that, later — следующий шаг; when — «когда».",
      "cards": [
       {
        "t": "later",
        "why": "Подходит: «позже»."
       },
       {
        "t": "when",
        "ok": true,
        "why": "Лишнее: when — «когда», это не «потом»."
       },
       {
        "t": "then",
        "why": "Подходит: «потом»."
       },
       {
        "t": "after that",
        "why": "Подходит: «после этого»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "when / before + кто + что делает. Если предложение начинается с When, после этой части — запятая.",
   "items": [
    {
     "ru": "Когда я прихожу домой, я обедаю.",
     "words": [
      "when",
      "I",
      "get",
      "home",
      "I",
      "have",
      "lunch"
     ],
     "answer": "When I get home, I have lunch.",
     "alt": [
      "I have lunch when I get home."
     ],
     "why": "When + I get home, потом главное: I have lunch.",
     "wrong": [
      {
       "a": "when I have lunch I get home",
       "why": "Получилось «Когда я обедаю, я прихожу домой» — порядок действий перепутан."
      }
     ],
     "other": "Начни с When I get home, потом I have lunch.",
     "retry": {
      "ru": "Когда урок заканчивается, мы идём домой.",
      "words": [
       "when",
       "the",
       "lesson",
       "ends",
       "we",
       "go",
       "home"
      ],
      "answer": "When the lesson ends, we go home.",
      "alt": [
       "We go home when the lesson ends."
      ],
      "why": "When + the lesson ends, потом главное: we go home.",
      "wrong": [
       {
        "a": "when we go home the lesson ends",
        "why": "Получилось «Когда мы идём домой, урок заканчивается» — смысл другой."
       }
      ],
      "other": "Начни с When the lesson ends, потом we go home."
     }
    },
    {
     "ru": "Я читаю книгу перед тем, как лечь спать.",
     "words": [
      "I",
      "read",
      "a",
      "book",
      "before",
      "I",
      "go",
      "to",
      "bed"
     ],
     "answer": "I read a book before I go to bed.",
     "alt": [
      "Before I go to bed I read a book."
     ],
     "why": "I read a book + before + I go to bed.",
     "wrong": [
      {
       "a": "I go to bed before I read a book",
       "why": "Получилось «ложусь спать перед тем, как читать» — порядок перепутан."
      }
     ],
     "other": "Сначала I read a book, потом before I go to bed.",
     "retry": {
      "ru": "Я мою руки перед тем, как поесть.",
      "words": [
       "I",
       "wash",
       "my",
       "hands",
       "before",
       "I",
       "eat"
      ],
      "answer": "I wash my hands before I eat.",
      "alt": [
       "Before I eat I wash my hands."
      ],
      "why": "I wash my hands + before + I eat.",
      "wrong": [
       {
        "a": "I eat before I wash my hands",
        "why": "Получилось «ем перед тем, как помыть руки» — наоборот."
       }
      ],
      "other": "Сначала I wash my hands, потом before I eat."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и выбери, как правильно.",
   "hint": "Прочитай по-русски, что хотят сказать. «Когда» — when, «перед тем как» — before, «потом» — then.",
   "items": [
    {
     "s": "Then I get home, I take off my shoes.",
     "bad": 0,
     "fix": [
      "When"
     ],
     "opts": [
      "When",
      "Later",
      "And"
     ],
     "why": "«*Когда* я прихожу домой, я снимаю обувь» — *When*.",
     "wrong": [
      {
       "a": [
        "Later"
       ],
       "why": "«Позже я прихожу домой, я снимаю…» — так не говорят. Нужно *When*."
      },
      {
       "a": [
        "And"
       ],
       "why": "С And так предложение не начинают. Нужно *When*."
      }
     ],
     "pick": {
      "3": "*home* стоит правильно."
     },
     "retry": {
      "s": "Then my dad comes home, we have dinner.",
      "bad": 0,
      "fix": [
       "When"
      ],
      "opts": [
       "When",
       "Later",
       "And"
      ],
      "why": "«*Когда* папа приходит домой, мы ужинаем» — *When*.",
      "wrong": [
       {
        "a": [
         "Later"
        ],
        "why": "«Позже папа приходит, мы ужинаем» — так не говорят. Нужно *When*."
       },
       {
        "a": [
         "And"
        ],
        "why": "С And так предложение не начинают. Нужно *When*."
       }
      ],
      "pick": {
       "5": "*we* стоит правильно."
      }
     }
    },
    {
     "s": "Brush your teeth then you go to bed.",
     "bad": 3,
     "fix": [
      "before"
     ],
     "opts": [
      "before",
      "later",
      "after that"
     ],
     "why": "«Почисти зубы *перед тем как* лечь спать» — *before* + you go to bed.",
     "wrong": [
      {
       "a": [
        "later"
       ],
       "why": "later — «позже», оно не соединяет части одного предложения. Нужно *before*."
      },
      {
       "a": [
        "after that"
       ],
       "why": "after that не соединяет части одного предложения, и смысл другой. Нужно *before*."
      }
     ],
     "pick": {
      "0": "*Brush* стоит правильно — это просьба «почисти»."
     },
     "retry": {
      "s": "Close the window then you leave the house.",
      "bad": 3,
      "fix": [
       "before"
      ],
      "opts": [
       "before",
       "later",
       "after that"
      ],
      "why": "«Закрой окно *перед тем как* уйти из дома» — *before* + you leave.",
      "wrong": [
       {
        "a": [
         "later"
        ],
        "why": "later — «позже», оно не соединяет части одного предложения. Нужно *before*."
       },
       {
        "a": [
         "after that"
        ],
        "why": "after that не соединяет части одного предложения, и смысл другой. Нужно *before*."
       }
      ],
      "pick": {
       "0": "*Close* стоит правильно — это просьба «закрой»."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "when / before + кто + что делает; Then / After that / Later — начинают новый шаг; and — между двумя действиями.",
   "items": [
    {
     "q": "Правильно ли выбрана связка?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "when — когда; before — перед тем как; then, after that, later — новый шаг; and — и.",
     "rows": [
      {
       "s": "I get up and make my bed.",
       "ok": true,
       "why": "Верно: два действия подряд — *and*.",
       "brief": "and."
      },
      {
       "s": "Then I get to school, I talk to my friends.",
       "ok": false,
       "why": "«Когда я прихожу в школу…» — *When I get to school, I talk to my friends.*",
       "brief": "When."
      },
      {
       "s": "I have breakfast. After that, I catch the bus.",
       "ok": true,
       "why": "Верно: новый шаг — *After that*.",
       "brief": "After that."
      },
      {
       "s": "I always feed the cat when I get home.",
       "ok": true,
       "why": "Верно: «когда прихожу домой» — *when* + I get home.",
       "brief": "when."
      },
      {
       "s": "Wash the apple later you eat it.",
       "ok": false,
       "why": "«Перед тем как съесть» — *Wash the apple before you eat it.*",
       "brief": "before."
      }
     ],
     "retry": {
      "q": "Правильно ли выбрана связка?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "when — когда; before — перед тем как; then, after that, later — новый шаг; and — и.",
      "rows": [
       {
        "s": "I have a shower and get dressed.",
        "ok": true,
        "why": "Верно: два действия подряд — *and*.",
        "brief": "and."
       },
       {
        "s": "After that the film ends, we go home.",
        "ok": false,
        "why": "«Когда фильм заканчивается…» — *When the film ends, we go home.*",
        "brief": "When."
       },
       {
        "s": "We play tennis. Then we have a picnic.",
        "ok": true,
        "why": "Верно: новый шаг — *Then*.",
        "brief": "Then."
       },
       {
        "s": "I check my homework before I go to school.",
        "ok": true,
        "why": "Верно: «перед тем как пойти» — *before*.",
        "brief": "before."
       },
       {
        "s": "Say goodbye then you leave.",
        "ok": false,
        "why": "«Попрощайся перед тем, как уйти» — *Say goodbye before you leave.*",
        "brief": "before."
       }
      ]
     }
    }
   ]
  }
 ]
};
