/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-prepositions-of-time",
 "grade": 3,
 "group": "7-9",
 "module": "Module 8 · Day by day",
 "topic": "Prepositions of time",
 "title": "at, on, in — когда?",
 "video": "7+/At the weekend+prepositions of time.mp4",
 "memo": {
  "rule": "*Когда?* Перед временем ставим маленькое слово {b:at}, {b:on} или {b:in}. Смотри, *что* это за время.",
  "table": {
   "head": [
    "",
    "Когда?",
    "Пример"
   ],
   "rows": [
    [
     "{b:at}",
     "*время* по часам",
     "{b:at} seven o'clock\nв семь часов"
    ],
    [
     "{b:on}",
     "*день* недели",
     "{b:on} Monday\nв понедельник"
    ],
    [
     "{b:in}",
     "*часть* дня",
     "{b:in} the morning\nутром"
    ]
   ]
  },
  "tables": [
   {
    "title": "Запомни целиком",
    "head": [
     "По-русски",
     "По-английски"
    ],
    "rows": [
     [
      "утром\nднём\nвечером",
      "{b:in} the morning\n{b:in} the afternoon\n{b:in} the evening"
     ],
     [
      "{p:ночью}",
      "{b:at} {p:night}"
     ],
     [
      "в полдень",
      "{b:at} noon"
     ],
     [
      "в выходные",
      "{b:at} the weekend"
     ],
     [
      "на Рождество",
      "{b:at} Christmas"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "in Monday",
    "good": "on Monday",
    "why": "День недели — *on*."
   },
   {
    "bad": "at the morning",
    "good": "in the morning",
    "why": "Утром, днём, вечером — *in*."
   },
   {
    "bad": "in night",
    "good": "at night",
    "why": "Ночью — только *at* night."
   }
  ],
  "remember": "Утром, днём, вечером — {b:in} the …, а {p:ночью} — {b:at} night!",
  "note": "on Monday — в понедельник, on Monday{o:s} — по понедельникам.",
  "examples": [
   {
    "en": "I get up at seven o'clock.",
    "ru": "Я встаю в семь часов."
   },
   {
    "en": "We play football on Sundays.",
    "ru": "Мы играем в футбол по воскресеньям."
   },
   {
    "en": "I watch TV in the evening.",
    "ru": "Вечером я смотрю телевизор."
   },
   {
    "en": "Larry reads books at night.",
    "ru": "Ларри читает книги ночью."
   },
   {
    "en": "What do you do at the weekend?",
    "ru": "Что ты делаешь в выходные?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "at, on или in?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Время по часам — *at*, день недели — *on*, часть дня — *in*. А ночью — *at*.",
   "items": [
    {
     "cols": [
      "*at* …",
      "*on* …",
      "*in* …"
     ],
     "why": "Время по часам и ночь — *at*. День недели — *on*. Утро и вечер — *in*.",
     "cards": [
      {
       "t": "seven o'clock",
       "c": 0,
       "why": "Время по часам — *at* seven o'clock."
      },
      {
       "t": "night",
       "c": 0,
       "why": "Ночью — особое: *at* night."
      },
      {
       "t": "Monday",
       "c": 1,
       "why": "День недели — *on* Monday."
      },
      {
       "t": "Sunday",
       "c": 1,
       "why": "День недели — *on* Sunday."
      },
      {
       "t": "the morning",
       "c": 2,
       "why": "Часть дня — *in* the morning."
      },
      {
       "t": "the evening",
       "c": 2,
       "why": "Часть дня — *in* the evening."
      }
     ],
     "retry": {
      "cols": [
       "*at* …",
       "*on* …",
       "*in* …"
      ],
      "why": "Полдень, выходные, Рождество — *at*. День недели — *on*. Часть дня — *in*.",
      "cards": [
       {
        "t": "noon",
        "c": 0,
        "why": "В полдень — *at* noon."
       },
       {
        "t": "the weekend",
        "c": 0,
        "why": "В выходные — *at* the weekend."
       },
       {
        "t": "Christmas",
        "c": 0,
        "why": "На Рождество — *at* Christmas."
       },
       {
        "t": "Friday",
        "c": 1,
        "why": "День недели — *on* Friday."
       },
       {
        "t": "Wednesday",
        "c": 1,
        "why": "День недели — *on* Wednesday."
       },
       {
        "t": "the afternoon",
        "c": 2,
        "why": "Часть дня — *in* the afternoon."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "День Ларри",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Время по часам — *at*, день недели — *on*, утро/день/вечер — *in*, ночь — *at*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу спрашивает Ларри, что он делает в разное время.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, what time do you get up?"
      },
      {
       "who": 1,
       "t": "I get up ___ seven o'clock.",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "Время по часам — *at* seven o'clock."
        },
        {
         "t": "in",
         "why": "*in* — для частей дня: in the morning. А время по часам — *at* seven o'clock."
        }
       ]
      },
      {
       "who": 0,
       "t": "What do you do ___ Sundays?",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "День недели — *on* Sundays (по воскресеньям)."
        },
        {
         "t": "in",
         "why": "*in* — для частей дня. А день недели — *on* Sundays."
        }
       ]
      },
      {
       "who": 1,
       "t": "I play football with Dad."
      },
      {
       "who": 0,
       "t": "And what do you do ___ the evening?",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Вечером — *in* the evening."
        },
        {
         "t": "at",
         "why": "*at* — для времени по часам и для ночи. А вечером — *in* the evening."
        }
       ]
      },
      {
       "who": 1,
       "t": "I watch TV. And I read books ___ night!",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "Ночью — особое: *at* night."
        },
        {
         "t": "in",
         "why": "Утром, днём, вечером — in. А ночью — только *at* night."
        }
       ]
      }
     ],
     "why": "Время по часам — *at*. День недели — *on*. Вечером — *in* the evening, а ночью — *at* night.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн спрашивает Лулу про её день.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, what time do you have lunch?"
       },
       {
        "who": 1,
        "t": "I have lunch ___ noon.",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "В полдень — *at* noon."
         },
         {
          "t": "in",
          "why": "*in* — для частей дня: in the afternoon. А полдень — *at* noon."
         }
        ]
       },
       {
        "who": 0,
        "t": "When do you do your homework?"
       },
       {
        "who": 1,
        "t": "I do my homework ___ the afternoon.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Днём — *in* the afternoon."
         },
         {
          "t": "at",
          "why": "*at* — для времени по часам и для ночи. А днём — *in* the afternoon."
         }
        ]
       },
       {
        "who": 0,
        "t": "What do you do ___ Saturdays?",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "День недели — *on* Saturdays (по субботам)."
         },
         {
          "t": "in",
          "why": "*in* — для частей дня. А день недели — *on* Saturdays."
         }
        ]
       },
       {
        "who": 1,
        "t": "I go to the park with Larry. It's fun!"
       }
      ],
      "why": "Полдень — *at* noon. Днём — *in* the afternoon. День недели — *on* Saturdays."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди перевод для каждой фразы.",
   "hint": "Смотри на слово после *at* / *on* / *in*: часы, день недели или часть дня?",
   "items": [
    {
     "pairs": [
      {
       "l": "at seven o'clock",
       "r": "в семь часов",
       "why": "Время по часам — *at*."
      },
      {
       "l": "on Monday",
       "r": "в понедельник",
       "why": "День недели — *on*."
      },
      {
       "l": "in the morning",
       "r": "утром",
       "why": "Часть дня — *in*."
      },
      {
       "l": "at night",
       "r": "ночью",
       "why": "Ночью — *at* night."
      },
      {
       "l": "in the evening",
       "r": "вечером",
       "why": "Часть дня — *in*."
      },
      {
       "l": "at the weekend",
       "r": "в выходные",
       "why": "В выходные — *at* the weekend."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "at noon",
        "r": "в полдень",
        "why": "В полдень — *at* noon."
       },
       {
        "l": "on Friday",
        "r": "в пятницу",
        "why": "День недели — *on*."
       },
       {
        "l": "in the afternoon",
        "r": "днём",
        "why": "Часть дня — *in*."
       },
       {
        "l": "at Christmas",
        "r": "на Рождество",
        "why": "На Рождество — *at* Christmas."
       },
       {
        "l": "on Sunday",
        "r": "в воскресенье",
        "why": "День недели — *on*."
       },
       {
        "l": "at eight o'clock",
        "r": "в восемь часов",
        "why": "Время по часам — *at*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Вспомни, что говорят с *in*, а что — с *at*.",
   "items": [
    {
     "q": "Что НЕ говорят после *in*?",
     "cards": [
      {
       "t": "the morning",
       "why": "Утром — *in* the morning."
      },
      {
       "t": "the afternoon",
       "why": "Днём — *in* the afternoon."
      },
      {
       "t": "the evening",
       "why": "Вечером — *in* the evening."
      },
      {
       "t": "night",
       "ok": true,
       "why": "Ночью — особое: *at* night, не in."
      }
     ],
     "why": "Утром, днём, вечером — *in*. А ночью — *at* night.",
     "retry": {
      "q": "Что НЕ говорят после *at*?",
      "cards": [
       {
        "t": "seven o'clock",
        "why": "Время по часам — *at* seven o'clock."
       },
       {
        "t": "noon",
        "why": "В полдень — *at* noon."
       },
       {
        "t": "the weekend",
        "why": "В выходные — *at* the weekend."
       },
       {
        "t": "Monday",
        "ok": true,
        "why": "Monday — день недели, а с днём недели говорят *on* Monday."
       }
      ],
      "why": "Время по часам, полдень, выходные — *at*. День недели — *on*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "say": "Прочитай рассказ про день Ларри.",
   "hint": "Проверь каждое *at* / *on* / *in*: что после него — часы, день недели или часть дня?",
   "items": [
    {
     "task": "Нажми на все *at*, *on*, *in*, которые стоят неправильно.",
     "text": "Larry gets up at seven o'clock in the morning. He plays football in Sundays. He watches TV at the evening. He goes to bed at nine o'clock.",
     "ok": [
      12,
      17
     ],
     "notes": {
      "3": "Время по часам — *at* стоит правильно.",
      "6": "Утром — *in* the morning, верно.",
      "12": "День недели — нужно *on*: He plays football on Sundays.",
      "17": "Вечером — нужно *in*: He watches TV in the evening.",
      "24": "Время по часам — *at* стоит правильно."
     },
     "why": "Время по часам — *at*. День недели — *on*. Утром и вечером — *in*.",
     "retry": {
      "task": "Нажми на все *at*, *on*, *in*, которые стоят неправильно.",
      "text": "Lulu has lunch at noon. She does her homework on the afternoon. She goes to the park on Saturdays. She reads a book in night.",
      "ok": [
       9,
       23
      ],
      "notes": {
       "3": "В полдень — *at* noon, верно.",
       "9": "Днём — нужно *in*: She does her homework in the afternoon.",
       "17": "День недели — *on* стоит правильно.",
       "23": "Ночью — нужно *at*: She reads a book at night."
      },
      "why": "Полдень и ночь — *at*. День недели — *on*. Днём — *in* the afternoon."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто и что делает, потом *когда*. Время по часам — *at*, день недели — *on*, часть дня — *in*.",
   "items": [
    {
     "ru": "Я встаю в семь часов.",
     "words": [
      "I",
      "get up",
      "at",
      "seven",
      "o'clock"
     ],
     "extra": [
      "in"
     ],
     "answer": "I get up at seven o'clock.",
     "alt": [
      "At seven o'clock I get up."
     ],
     "why": "Время по часам — *at* seven o'clock.",
     "extraWhy": {
      "in": "*in* — для частей дня (in the morning). Время по часам — *at*."
     },
     "retry": {
      "ru": "Я ложусь спать в девять часов.",
      "words": [
       "I",
       "go",
       "to",
       "bed",
       "at",
       "nine",
       "o'clock"
      ],
      "extra": [
       "on"
      ],
      "answer": "I go to bed at nine o'clock.",
      "alt": [
       "At nine o'clock I go to bed."
      ],
      "why": "Время по часам — *at* nine o'clock.",
      "extraWhy": {
       "on": "*on* — для дней недели (on Monday). Время по часам — *at*."
      }
     }
    },
    {
     "ru": "Вечером я смотрю телевизор.",
     "words": [
      "I",
      "watch",
      "TV",
      "in",
      "the",
      "evening"
     ],
     "extra": [
      "at"
     ],
     "answer": "I watch TV in the evening.",
     "alt": [
      "In the evening I watch TV."
     ],
     "why": "Вечером — *in* the evening.",
     "extraWhy": {
      "at": "*at* — для времени по часам и для ночи. А вечером — *in* the evening."
     },
     "retry": {
      "ru": "По воскресеньям мы играем в футбол.",
      "words": [
       "we",
       "play",
       "football",
       "on",
       "Sundays"
      ],
      "extra": [
       "in"
      ],
      "answer": "We play football on Sundays.",
      "alt": [
       "On Sundays we play football."
      ],
      "why": "День недели — *on* Sundays.",
      "extraWhy": {
       "in": "*in* — для частей дня (in the morning). А день недели — *on*."
      }
     }
    }
   ]
  }
 ]
};
