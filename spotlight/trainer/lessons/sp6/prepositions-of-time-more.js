/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-prepositions-of-time-more",
 "grade": 6,
 "group": "10+",
 "module": "Module 2 · Here we are!",
 "topic": "Prepositions of time",
 "title": "Prepositions of time: on 6th May, on Monday morning, in an hour",
 "memo": {
  "rule": "*on* ставим не только с днями недели, но и с *датой*, с *днём + частью дня* и с днём, у которого есть описание (on a hot day). А *in* + отрезок времени значит *«через»*: in an hour — через час.",
  "table": {
   "head": [
    "",
    "Что называем",
    "Пример"
   ],
   "rows": [
    [
     "{o:on}",
     "дата",
     "{o:on} 6th May\n6 мая"
    ],
    [
     "{o:on}",
     "день +\nчасть дня",
     "{o:on} Monday morning\nв понедельник утром"
    ],
    [
     "{o:on}",
     "день + какой он",
     "{o:on} a hot day\nв жаркий день"
    ],
    [
     "{p:in}",
     "через сколько\n(считая от сейчас)",
     "{p:in} an hour, {p:in} a week\nчерез час, через неделю"
    ]
   ]
  },
  "tables": [
   {
    "title": "Есть день — on, нет дня — in",
    "head": [
     "Без дня",
     "С днём"
    ],
    "rows": [
     [
      "{p:in} the morning\nутром",
      "{o:on} Monday morning\nв понедельник утром"
     ],
     [
      "{p:in} the evening\nвечером",
      "{o:on} Friday evening\nв пятницу вечером"
     ],
     [
      "{p:in} May\nв мае",
      "{o:on} 6th May\n6 мая"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "in Monday morning",
    "good": "on Monday morning",
    "why": "Есть день (Monday) — *on*."
   },
   {
    "bad": "at 6th May",
    "good": "on 6th May",
    "why": "Дата — *on*."
   },
   {
    "bad": "The film starts after five minutes.",
    "good": "The film starts in five minutes.",
    "why": "«Через пять минут» от сейчас — *in*."
   }
  ],
  "remember": "Есть *день* — дата, Monday, a hot day — ставим {o:on}, даже если рядом morning или evening. «Через …» — {p:in}.",
  "note": "Дату пишут 6th May или May 6th, а говорят «the sixth of May»: on the sixth of May.",
  "examples": [
   {
    "en": "My birthday is on 21st April.",
    "ru": "Мой день рождения — 21 апреля."
   },
   {
    "en": "We go to the dacha on Saturday morning.",
    "ru": "В субботу утром мы едем на дачу."
   },
   {
    "en": "On a cold winter evening we drink hot tea.",
    "ru": "Холодным зимним вечером мы пьём горячий чай."
   },
   {
    "en": "Hurry up! The train leaves in ten minutes.",
    "ru": "Поторопись! Поезд уходит через десять минут."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери предлог",
   "hint": "Есть число или день — *on*. «Через сколько-то» — *in*.",
   "items": [
    {
     "q": "Our school trip is ___ 15th May.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "Дата — *on*: on 15th May."
      },
      {
       "t": "in",
       "why": "*in* — с месяцем без числа (in May). Есть число — это дата: *on*."
      },
      {
       "t": "at",
       "why": "*at* — с точным временем (at 9 o'clock). Дата — *on*."
      }
     ],
     "retry": {
      "q": "Sports Day is ___ 3rd June.",
      "opts": [
       {
        "t": "on",
        "ok": true,
        "why": "Дата — *on*: on 3rd June."
       },
       {
        "t": "in",
        "why": "*in* — с месяцем без числа (in June). Есть число — это дата: *on*."
       },
       {
        "t": "at",
        "why": "*at* — с точным временем (at 9 o'clock). Дата — *on*."
       }
      ]
     }
    },
    {
     "q": "We've got a party ___ Friday evening.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "Есть день (Friday) — *on*: on Friday evening."
      },
      {
       "t": "in",
       "why": "Просто «вечером» — in the evening. Но здесь есть день Friday — значит *on*."
      },
      {
       "t": "at",
       "why": "*at* — с точным временем. День + часть дня — *on*."
      }
     ],
     "retry": {
      "q": "I visit my granny ___ Sunday afternoon.",
      "opts": [
       {
        "t": "on",
        "ok": true,
        "why": "Есть день (Sunday) — *on*: on Sunday afternoon."
       },
       {
        "t": "in",
        "why": "Просто «днём» — in the afternoon. Но здесь есть день Sunday — значит *on*."
       },
       {
        "t": "at",
        "why": "*at* — с точным временем. День + часть дня — *on*."
       }
      ]
     }
    },
    {
     "q": "Hurry up! The bus leaves ___ five minutes.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "«Через пять минут» — *in five minutes*."
      },
      {
       "t": "after",
       "why": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
      },
      {
       "t": "on",
       "why": "*on* — с днями и датами. «Через пять минут» — *in*."
      }
     ],
     "retry": {
      "q": "Bye, Grandma! See you ___ a week!",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "«Через неделю» — *in a week*."
       },
       {
        "t": "after",
        "why": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
       },
       {
        "t": "on",
        "why": "*on* — с днями и датами. «Через неделю» — *in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "in или on?",
   "say": "Разложи слова по столбикам: с каким предлогом их говорят?",
   "hint": "Нет дня — *in* (in the morning, in May). Есть день или дата — *on*. «Через» — тоже *in*.",
   "items": [
    {
     "cols": [
      "in",
      "on"
     ],
     "why": "Без дня — in (in the morning, in May); есть день или дата — on (on Monday morning, on 1st May); in + отрезок времени — «через».",
     "cards": [
      {
       "t": "the morning",
       "c": 0,
       "why": "Просто «утром» — *in the morning*."
      },
      {
       "t": "Tuesday morning",
       "c": 1,
       "why": "Есть день — *on Tuesday morning*."
      },
      {
       "t": "May",
       "c": 0,
       "why": "Месяц без числа — *in May*."
      },
      {
       "t": "1st May",
       "c": 1,
       "why": "Дата — *on 1st May*."
      },
      {
       "t": "a sunny day",
       "c": 1,
       "why": "День + какой он — *on a sunny day*."
      },
      {
       "t": "an hour",
       "c": 0,
       "why": "«Через час» — *in an hour*."
      },
      {
       "t": "Saturday evening",
       "c": 1,
       "why": "Есть день — *on Saturday evening*."
      },
      {
       "t": "a few days",
       "c": 0,
       "why": "«Через несколько дней» — *in a few days*."
      }
     ],
     "retry": {
      "cols": [
       "in",
       "on"
      ],
      "why": "Без дня — in (in the morning, in May); есть день или дата — on (on Monday morning, on 1st May); in + отрезок времени — «через».",
      "cards": [
       {
        "t": "the afternoon",
        "c": 0,
        "why": "Просто «днём» — *in the afternoon*."
       },
       {
        "t": "Friday afternoon",
        "c": 1,
        "why": "Есть день — *on Friday afternoon*."
       },
       {
        "t": "June",
        "c": 0,
        "why": "Месяц без числа — *in June*."
       },
       {
        "t": "12th June",
        "c": 1,
        "why": "Дата — *on 12th June*."
       },
       {
        "t": "a rainy day",
        "c": 1,
        "why": "День + какой он — *on a rainy day*."
       },
       {
        "t": "a week",
        "c": 0,
        "why": "«Через неделю» — *in a week*."
       },
       {
        "t": "Monday night",
        "c": 1,
        "why": "Есть день — *on Monday night*."
       },
       {
        "t": "a minute",
        "c": 0,
        "why": "«Через минуту» — *in a minute*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Приглашение на праздник",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "names": [
      "Mia",
      "Sam"
     ],
     "scene": "Миа зовёт Сэма на свой день рождения.",
     "lines": [
      {
       "who": 0,
       "t": "Sam, my birthday party is ___ 21st April. Can you come?",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "Дата — *on*: on 21st April."
        },
        {
         "t": "in",
         "why": "*in* — с месяцем без числа (in April). Есть число — *on*."
        },
        {
         "t": "at",
         "why": "*at* — с точным временем. Дата — *on*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course! What time?"
      },
      {
       "who": 0,
       "t": "___ Saturday afternoon, at three o'clock.",
       "opts": [
        {
         "t": "On",
         "ok": true,
         "why": "Есть день (Saturday) — *On Saturday afternoon*."
        },
        {
         "t": "In",
         "why": "Просто «днём» — in the afternoon. Но здесь есть день — значит *On*."
        },
        {
         "t": "At",
         "why": "*at* — с точным временем (at three o'clock). День + часть дня — *On*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Can we play in the garden?"
      },
      {
       "who": 0,
       "t": "Yes, if it's sunny. ___ a rainy day we can't play outside.",
       "opts": [
        {
         "t": "On",
         "ok": true,
         "why": "День + какой он — *On a rainy day*."
        },
        {
         "t": "In",
         "why": "С днём, даже если у него есть описание (rainy), ставим *On*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Can I help you with the cake?"
      },
      {
       "who": 0,
       "t": "Thanks! Let's go to the shop now. It closes ___ ten minutes.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "«Через десять минут» — *in ten minutes*."
        },
        {
         "t": "after",
         "why": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
        },
        {
         "t": "on",
         "why": "*on* — с днями и датами. «Через десять минут» — *in*."
        }
       ]
      }
     ],
     "why": "Дата — on 21st April, день + часть дня — on Saturday afternoon, день с описанием — on a rainy day, «через» — in ten minutes.",
     "retry": {
      "names": [
       "Dan",
       "Emma"
      ],
      "scene": "Дэн и Эмма договариваются пойти в кино.",
      "lines": [
       {
        "who": 0,
        "t": "Emma, the new cartoon comes out ___ 7th October!",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Дата — *on*: on 7th October."
         },
         {
          "t": "in",
          "why": "*in* — с месяцем без числа (in October). Есть число — *on*."
         },
         {
          "t": "at",
          "why": "*at* — с точным временем. Дата — *on*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Brilliant! Let's go ___ Saturday morning.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Есть день (Saturday) — *on Saturday morning*."
         },
         {
          "t": "in",
          "why": "Просто «утром» — in the morning. Но здесь есть день — значит *on*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK! Oh no, look at the time! My football practice starts ___ twenty minutes. See you!",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "«Через двадцать минут» — *in twenty minutes*."
         },
         {
          "t": "after",
          "why": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
         },
         {
          "t": "on",
          "why": "*on* — с днями и датами. «Через двадцать минут» — *in*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Bye, Dan!"
       }
      ],
      "why": "Дата — on 7th October, день + часть дня — on Saturday morning, «через» — in twenty minutes."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши нужный предлог.",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "q": "My cousin's wedding is ___ the 2nd of July.",
     "answers": [
      "on"
     ],
     "why": "Дата — *on*: on the 2nd of July.",
     "wrong": [
      {
       "a": [
        "in"
       ],
       "why": "*in* — с месяцем без числа (in July). Есть число — *on*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. Дата — *on*."
      }
     ],
     "retry": {
      "q": "Our summer holidays start ___ the 1st of June.",
      "answers": [
       "on"
      ],
      "why": "Дата — *on*: on the 1st of June.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "*in* — с месяцем без числа (in June). Есть число — *on*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. Дата — *on*."
       }
      ]
     }
    },
    {
     "q": "The doctor is busy now. Please come back ___ an hour.",
     "answers": [
      "in"
     ],
     "why": "«Через час» — *in an hour*.",
     "wrong": [
      {
       "a": [
        "after"
       ],
       "why": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
      },
      {
       "a": [
        "on"
       ],
       "why": "*on* — с днями и датами. «Через час» — *in*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. «Через час» — *in*."
      }
     ],
     "retry": {
      "q": "My birthday is ___ three days! I can't wait!",
      "answers": [
       "in"
      ],
      "why": "«Через три дня» — *in three days*.",
      "wrong": [
       {
        "a": [
         "after"
        ],
        "why": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
       },
       {
        "a": [
         "on"
        ],
        "why": "*on* — с днями и датами. «Через три дня» — *in*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. «Через три дня» — *in*."
       }
      ]
     }
    },
    {
     "q": "It's great to swim in the river ___ a hot summer day.",
     "answers": [
      "on"
     ],
     "why": "День с описанием — *on a hot summer day*.",
     "wrong": [
      {
       "a": [
        "in"
       ],
       "why": "С днём, даже если у него есть описание (hot summer), ставим *on*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. День — *on*."
      }
     ],
     "retry": {
      "q": "I like to stay at home with a good book ___ a rainy day.",
      "answers": [
       "on"
      ],
      "why": "День с описанием — *on a rainy day*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "С днём, даже если у него есть описание (rainy), ставим *on*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. День — *on*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "task": "Нажми на все предлоги времени, которые стоят *неправильно*.",
     "text": "My birthday is in 5th June. My party starts on Saturday afternoon. On a sunny day we play in the garden. On the evening we have a big cake. My cousins arrive after two days!",
     "ok": [
      3,
      21,
      32
     ],
     "notes": {
      "3": "Ошибка: дата — *on 5th June*.",
      "9": "*on Saturday afternoon* — верно: есть день.",
      "12": "*On a sunny day* — верно: день с описанием.",
      "18": "*in the garden* — это место, а не время. Тут всё верно.",
      "21": "Ошибка: просто «вечером», без дня, — *In the evening*.",
      "32": "Ошибка: «через два дня» — *in two days*."
     },
     "why": "Дата — on 5th June, просто «вечером» — in the evening, «через» — in two days.",
     "retry": {
      "task": "Нажми на все предлоги времени, которые стоят *неправильно*.",
      "text": "Grandpa's birthday is at 30th September. We always visit him in Sunday morning. In a cold autumn day it's nice to sit by the fire. When we leave, Grandpa says, 'Come again in a week!'",
      "ok": [
       3,
       10,
       13
      ],
      "notes": {
       "3": "Ошибка: дата — *on 30th September*.",
       "10": "Ошибка: есть день — *on Sunday morning*.",
       "13": "Ошибка: день с описанием — *On a cold autumn day*.",
       "32": "*in a week* — верно: «через неделю»."
      },
      "why": "Дата — on 30th September, день + часть дня — on Sunday morning, день с описанием — on a cold autumn day."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как это сказать по-английски?",
   "say": "Соедини русское выражение с английским.",
   "hint": "Есть день или дата — *on*. Нет дня — *in*. «Через» — тоже *in*.",
   "items": [
    {
     "pairs": [
      {
       "l": "в понедельник утром",
       "r": "on Monday morning",
       "why": "Есть день — *on*."
      },
      {
       "l": "утром",
       "r": "in the morning",
       "why": "Без дня — *in the morning*."
      },
      {
       "l": "через неделю",
       "r": "in a week",
       "why": "«Через» — *in*."
      },
      {
       "l": "5 мая",
       "r": "on 5th May",
       "why": "Дата — *on*."
      },
      {
       "l": "в жаркий день",
       "r": "on a hot day",
       "why": "День с описанием — *on*."
      },
      {
       "l": "в мае",
       "r": "in May",
       "why": "Месяц без числа — *in*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "в пятницу вечером",
        "r": "on Friday evening",
        "why": "Есть день — *on*."
       },
       {
        "l": "вечером",
        "r": "in the evening",
        "why": "Без дня — *in the evening*."
       },
       {
        "l": "через час",
        "r": "in an hour",
        "why": "«Через» — *in*."
       },
       {
        "l": "1 сентября",
        "r": "on 1st September",
        "why": "Дата — *on*."
       },
       {
        "l": "в холодный день",
        "r": "on a cold day",
        "why": "День с описанием — *on*."
       },
       {
        "l": "в сентябре",
        "r": "in September",
        "why": "Месяц без числа — *in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверный предлог и впиши правильный.",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "s": "We go to the dacha in Saturday morning.",
     "bad": 5,
     "fix": [
      "on"
     ],
     "why": "Есть день — *on Saturday morning*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. День + часть дня — *on*."
      }
     ],
     "retry": {
      "s": "My piano lesson is in Tuesday afternoon.",
      "bad": 4,
      "fix": [
       "on"
      ],
      "why": "Есть день — *on Tuesday afternoon*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. День + часть дня — *on*."
       }
      ]
     }
    },
    {
     "s": "Victory Day is in 9th May.",
     "bad": 3,
     "fix": [
      "on"
     ],
     "why": "Дата — *on 9th May*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. Дата — *on*."
      }
     ],
     "retry": {
      "s": "Knowledge Day is at 1st September.",
      "bad": 3,
      "fix": [
       "on"
      ],
      "why": "Дата — *on 1st September*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "*in* — с месяцем без числа. Дата — *on*."
       }
      ]
     }
    },
    {
     "s": "Hurry up! The train leaves after ten minutes.",
     "bad": 5,
     "fix": [
      "in"
     ],
     "why": "«Через десять минут» — *in ten minutes*.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "*on* — с днями и датами. «Через» — *in*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. «Через» — *in*."
      }
     ],
     "retry": {
      "s": "Tom's birthday is after two days.",
      "bad": 3,
      "fix": [
       "in"
      ],
      "why": "«Через два дня» — *in two days*.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "*on* — с днями и датами. «Через» — *in*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. «Через» — *in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We have a Maths test on Monday morning.",
       "ok": true,
       "why": "Здесь всё верно: есть день — *on Monday morning*.",
       "brief": "Есть день — *on*."
      },
      {
       "s": "My brother was born in 12th March.",
       "ok": false,
       "why": "Дата — *on*: My brother was born *on* 12th March.",
       "brief": "Дата — *on*."
      },
      {
       "s": "The film starts in five minutes.",
       "ok": true,
       "why": "Здесь всё верно: «через пять минут» — *in five minutes*.",
       "brief": "«Через» — *in*."
      },
      {
       "s": "I like walking in the park in a sunny day.",
       "ok": false,
       "why": "День с описанием — *on*: I like walking in the park *on* a sunny day.",
       "brief": "День с описанием — *on*."
      },
      {
       "s": "In the evening we play board games.",
       "ok": true,
       "why": "Здесь всё верно: дня нет — *In the evening*.",
       "brief": "Без дня — *in the evening*."
      }
     ],
     "why": "Дата и день + часть дня — on, «через» — in, просто «вечером» — in the evening.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Our holiday starts on the 1st of July.",
        "ok": true,
        "why": "Здесь всё верно: дата — *on the 1st of July*.",
        "brief": "Дата — *on*."
       },
       {
        "s": "We visit Granny in Sunday afternoon.",
        "ok": false,
        "why": "Есть день — *on*: We visit Granny *on* Sunday afternoon.",
        "brief": "Есть день — *on*."
       },
       {
        "s": "The pizza arrives after twenty minutes.",
        "ok": false,
        "why": "«Через двадцать минут» — *in*: The pizza arrives *in* twenty minutes.",
        "brief": "«Через» — *in*."
       },
       {
        "s": "On a cold day I wear a warm hat.",
        "ok": true,
        "why": "Здесь всё верно: день с описанием — *On a cold day*.",
        "brief": "День с описанием — *on*."
       },
       {
        "s": "See you in a few days!",
        "ok": true,
        "why": "Здесь всё верно: «через несколько дней» — *in a few days*.",
        "brief": "«Через» — *in*."
       }
      ],
      "why": "Дата и день + часть дня — on, день с описанием — on, «через» — in."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Есть день — *on*, нет дня — *in*. «Через» — только in + отрезок времени (an hour, a week).",
   "items": [
    {
     "q": "С четырьмя нужен *on*. Какое лишнее?",
     "cards": [
      {
       "t": "Monday morning",
       "why": "Есть день — *on Monday morning*."
      },
      {
       "t": "4th July",
       "why": "Дата — *on 4th July*."
      },
      {
       "t": "a windy day",
       "why": "День с описанием — *on a windy day*."
      },
      {
       "t": "the morning",
       "ok": true,
       "why": "Дня нет — *in the morning*, а не on."
      },
      {
       "t": "Friday night",
       "why": "Есть день — *on Friday night*."
      }
     ],
     "why": "Monday morning, 4th July, a windy day, Friday night — с on: везде есть день. А просто «утром» — in the morning.",
     "retry": {
      "q": "В четырёх выражениях *in* значит «через». Какое лишнее?",
      "cards": [
       {
        "t": "in an hour",
        "why": "«Через час» — да, тут in значит «через»."
       },
       {
        "t": "in a week",
        "why": "«Через неделю» — да, тут in значит «через»."
       },
       {
        "t": "in May",
        "ok": true,
        "why": "*in May* — «в мае», а не «через». Это месяц, а не отрезок от сейчас."
       },
       {
        "t": "in a minute",
        "why": "«Через минуту» — да, тут in значит «через»."
       },
       {
        "t": "in a few days",
        "why": "«Через несколько дней» — да, тут in значит «через»."
       }
      ],
      "why": "in + отрезок времени (an hour, a week, a minute, a few days) — «через». in May — просто «в мае»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "ru": "В субботу утром мы едем на дачу.",
     "words": [
      "We",
      "go",
      "to",
      "the",
      "dacha",
      "on",
      "Saturday",
      "morning"
     ],
     "extra": [
      "in"
     ],
     "answer": "We go to the dacha on Saturday morning.",
     "alt": [
      "On Saturday morning we go to the dacha."
     ],
     "why": "Есть день — *on Saturday morning*.",
     "extraWhy": {
      "in": "Есть день (Saturday) — значит *on*, а не in."
     },
     "other": "Начни с We go… — а время поставь в конец.",
     "retry": {
      "ru": "В воскресенье вечером мы смотрим фильм.",
      "words": [
       "We",
       "watch",
       "a",
       "film",
       "on",
       "Sunday",
       "evening"
      ],
      "extra": [
       "in"
      ],
      "answer": "We watch a film on Sunday evening.",
      "alt": [
       "On Sunday evening we watch a film."
      ],
      "why": "Есть день — *on Sunday evening*.",
      "extraWhy": {
       "in": "Есть день (Sunday) — значит *on*, а не in."
      },
      "other": "Начни с We watch… — а время поставь в конец."
     }
    },
    {
     "ru": "Урок начинается через пять минут.",
     "words": [
      "The",
      "lesson",
      "starts",
      "in",
      "five",
      "minutes"
     ],
     "extra": [
      "after"
     ],
     "answer": "The lesson starts in five minutes.",
     "why": "«Через пять минут» — *in five minutes*.",
     "extraWhy": {
      "after": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
     },
     "other": "Начни с The lesson starts…",
     "retry": {
      "ru": "Увидимся через неделю!",
      "words": [
       "See",
       "you",
       "in",
       "a",
       "week"
      ],
      "extra": [
       "after"
      ],
      "answer": "See you in a week!",
      "why": "«Через неделю» — *in a week*.",
      "extraWhy": {
       "after": "*after* — «после чего-то». «Через … (считая от сейчас)» — *in*."
      },
      "other": "Начни с See you…"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Уточни время",
   "hint": "Дата и день + часть дня — *on* (on 6th May, on Monday morning), день с описанием — *on* (on a hot day). in + отрезок времени — «через» (in an hour).",
   "items": [
    {
     "src": "We go skating *in the evening*. (Friday evening)",
     "answers": [
      "We go skating on Friday evening."
     ],
     "why": "Есть день — *on Friday evening*.",
     "wrong": [
      {
       "a": [
        "We go skating in Friday evening."
       ],
       "why": "Есть день (Friday) — значит *on*, а не in."
      },
      {
       "a": [
        "We go skating at Friday evening."
       ],
       "why": "*at* — с точным временем. День + часть дня — *on*."
      }
     ],
     "other": "Оставь начало We go skating… и поставь нужный предлог перед Friday evening.",
     "retry": {
      "src": "I play tennis *in the afternoon*. (Wednesday afternoon)",
      "answers": [
       "I play tennis on Wednesday afternoon."
      ],
      "why": "Есть день — *on Wednesday afternoon*.",
      "wrong": [
       {
        "a": [
         "I play tennis in Wednesday afternoon."
        ],
        "why": "Есть день (Wednesday) — значит *on*, а не in."
       },
       {
        "a": [
         "I play tennis at Wednesday afternoon."
        ],
        "why": "*at* — с точным временем. День + часть дня — *on*."
       }
      ],
      "other": "Оставь начало I play tennis… и поставь нужный предлог перед Wednesday afternoon.",
      "task": "Замени выделенные слова на слова в скобках и поставь нужный предлог."
     },
     "task": "Замени выделенные слова на слова в скобках и поставь нужный предлог."
    },
    {
     "src": "The concert is *in May*. (12th May)",
     "answers": [
      "The concert is on 12th May.",
      "The concert is on the 12th of May.",
      "The concert is on May 12th."
     ],
     "why": "Дата — *on 12th May*.",
     "wrong": [
      {
       "a": [
        "The concert is in 12th May."
       ],
       "why": "С месяцем без числа — in May. А с датой — *on*."
      },
      {
       "a": [
        "The concert is at 12th May."
       ],
       "why": "*at* — с точным временем. Дата — *on*."
      }
     ],
     "other": "Оставь начало The concert is… и поставь нужный предлог перед 12th May.",
     "retry": {
      "src": "Our school trip is *in June*. (the 5th of June)",
      "answers": [
       "Our school trip is on the 5th of June.",
       "Our school trip is on 5th June.",
       "Our school trip is on June 5th."
      ],
      "why": "Дата — *on the 5th of June*.",
      "wrong": [
       {
        "a": [
         "Our school trip is in the 5th of June."
        ],
        "why": "С месяцем без числа — in June. А с датой — *on*."
       },
       {
        "a": [
         "Our school trip is at the 5th of June."
        ],
        "why": "*at* — с точным временем. Дата — *on*."
       }
      ],
      "other": "Оставь начало Our school trip is… и поставь нужный предлог перед датой.",
      "task": "Замени выделенные слова на слова в скобках и поставь нужный предлог."
     },
     "task": "Замени выделенные слова на слова в скобках и поставь нужный предлог."
    }
   ]
  }
 ]
};
