/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-prepositions-of-time-more",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Prepositions of time",
 "title": "Prepositions of time: on Tuesday evening, on 6th May, in an hour",
 "memo": {
  "rule": "Если есть *день* — дата, день недели с частью суток или «какой день» — ставим {b:on}. А {o:in} перед отрезком времени значит «*через*».",
  "table": {
   "head": [
    "",
    "Без дня",
    "Есть день → {b:on}"
   ],
   "rows": [
    [
     "Часть суток",
     "in the evening\nвечером",
     "{b:on} Tuesday evening\nво вторник вечером"
    ],
    [
     "Дата",
     "in May\nв мае",
     "{b:on} 6th May\n6 мая"
    ],
    [
     "Какой день",
     "in the summer\nлетом",
     "{b:on} a hot day\nв жаркий день"
    ]
   ]
  },
  "tables": [
   {
    "title": "{o:in} = «через»",
    "head": [
     "По-английски",
     "По-русски"
    ],
    "rows": [
     [
      "{o:in} a minute",
      "через минуту"
     ],
     [
      "{o:in} an hour",
      "через час"
     ],
     [
      "{o:in} two days\n{o:in} a few days",
      "через два дня\nчерез несколько дней"
     ],
     [
      "{o:in} a week / a month / a year",
      "через неделю / месяц / год"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "in Tuesday evening",
    "good": "on Tuesday evening",
    "why": "Есть день недели — значит *on*, даже с evening."
   },
   {
    "bad": "in 6th May",
    "good": "on 6th May",
    "why": "Только месяц — in May. Число + месяц — это день: *on*."
   },
   {
    "bad": "through an hour",
    "good": "in an hour",
    "why": "«Через час» — *in* an hour. through — это «сквозь»."
   }
  ],
  "remember": "Есть *день* → {b:on}: on Monday morning, on 1st May, on a rainy day. *Через* сколько-то времени → {o:in}: in an hour.",
  "note": "Дату читают так: on 6th May — *on the sixth of May*.",
  "examples": [
   {
    "en": "I have a piano lesson on Tuesday evening.",
    "ru": "У меня урок фортепиано во вторник вечером."
   },
   {
    "en": "My birthday is on 12th March.",
    "ru": "Мой день рождения 12 марта."
   },
   {
    "en": "On a hot day we go swimming in the river.",
    "ru": "В жаркий день мы ходим купаться на речку."
   },
   {
    "en": "Hurry up! The film starts in ten minutes.",
    "ru": "Поторопись! Фильм начинается через десять минут."
   },
   {
    "en": "Phone me in an hour, please.",
    "ru": "Позвони мне через час, пожалуйста."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери предлог",
   "say": "Какой предлог нужен: on, in или at?",
   "hint": "Есть *день* (дата, день недели + утро/вечер, «какой день») → *on*. «Через» сколько-то времени → *in*.",
   "items": [
    {
     "q": "We play volleyball ___ Friday afternoon.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "Есть день недели (*Friday*) — значит *on*, даже если дальше afternoon: *on Friday afternoon*."
      },
      {
       "t": "in",
       "why": "*in* бывает с частью суток без дня: in the afternoon. Но здесь есть Friday — день, поэтому *on*."
      },
      {
       "t": "at",
       "why": "*at* — с точным временем: at 5 o'clock. Перед днём недели — *on*."
      }
     ],
     "retry": {
      "q": "We visit our grandparents ___ Sunday morning.",
      "opts": [
       {
        "t": "on",
        "ok": true,
        "why": "Есть день недели (*Sunday*) — значит *on*, даже если дальше morning: *on Sunday morning*."
       },
       {
        "t": "in",
        "why": "*in* бывает с частью суток без дня: in the morning. Но здесь есть Sunday — день, поэтому *on*."
       },
       {
        "t": "at",
        "why": "*at* — с точным временем: at 5 o'clock. Перед днём недели — *on*."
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
       "why": "*in five minutes* — «через пять минут»."
      },
      {
       "t": "on",
       "why": "*on* — с днями и датами. «Через» сколько-то времени — *in five minutes*."
      },
      {
       "t": "through",
       "why": "По-русски «через», но *through* — это «сквозь» (through the park). О времени — *in five minutes*."
      }
     ],
     "retry": {
      "q": "Come on! The lesson starts ___ two minutes.",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "*in two minutes* — «через две минуты»."
       },
       {
        "t": "on",
        "why": "*on* — с днями и датами. «Через» сколько-то времени — *in two minutes*."
       },
       {
        "t": "through",
        "why": "По-русски «через», но *through* — это «сквозь» (through the park). О времени — *in two minutes*."
       }
      ]
     }
    },
    {
     "q": "Our school concert is ___ 20th December.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "Число + месяц — это дата, значит *on*: *on 20th December*."
      },
      {
       "t": "in",
       "why": "*in* — с месяцем без числа: in December. Есть число — это уже день: *on 20th December*."
      },
      {
       "t": "at",
       "why": "*at* — с точным временем и праздниками (at Christmas). Перед датой — *on*."
      }
     ],
     "retry": {
      "q": "Sports Day is ___ 15th May.",
      "opts": [
       {
        "t": "on",
        "ok": true,
        "why": "Число + месяц — это дата, значит *on*: *on 15th May*."
       },
       {
        "t": "in",
        "why": "*in* — с месяцем без числа: in May. Есть число — это уже день: *on 15th May*."
       },
       {
        "t": "at",
        "why": "*at* — с точным временем и праздниками (at Christmas). Перед датой — *on*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "on или in?",
   "say": "Разложи выражения: какой предлог нужен?",
   "hint": "Есть *день* (дата, день недели + утро/вечер, «какой день») → *on*. «Через» сколько-то времени → *in*. Часть суток без дня — *in*.",
   "items": [
    {
     "cols": [
      "*on*",
      "*in*"
     ],
     "why": "Есть день (дата, день недели, «какой день») → *on*. Часть суток без дня и «через» → *in*.",
     "cards": [
      {
       "t": "… Friday evening",
       "c": 0,
       "why": "День недели + вечер → *on Friday evening*."
      },
      {
       "t": "… 1st September",
       "c": 0,
       "why": "Дата → *on 1st September*."
      },
      {
       "t": "… a rainy day",
       "c": 0,
       "why": "«Какой день» → *on a rainy day*."
      },
      {
       "t": "… Sunday morning",
       "c": 0,
       "why": "День недели + утро → *on Sunday morning*."
      },
      {
       "t": "… an hour",
       "c": 1,
       "why": "«Через час» → *in an hour*."
      },
      {
       "t": "… a week",
       "c": 1,
       "why": "«Через неделю» → *in a week*."
      },
      {
       "t": "… the evening",
       "c": 1,
       "why": "Часть суток без дня → *in the evening*."
      },
      {
       "t": "… ten minutes",
       "c": 1,
       "why": "«Через десять минут» → *in ten minutes*."
      }
     ],
     "retry": {
      "cols": [
       "*on*",
       "*in*"
      ],
      "why": "Есть день (дата, день недели, «какой день») → *on*. Часть суток без дня и «через» → *in*.",
      "cards": [
       {
        "t": "… Monday afternoon",
        "c": 0,
        "why": "День недели + часть суток → *on Monday afternoon*."
       },
       {
        "t": "… 8th March",
        "c": 0,
        "why": "Дата → *on 8th March*."
       },
       {
        "t": "… a cold day",
        "c": 0,
        "why": "«Какой день» → *on a cold day*."
       },
       {
        "t": "… Thursday morning",
        "c": 0,
        "why": "День недели + утро → *on Thursday morning*."
       },
       {
        "t": "… a minute",
        "c": 1,
        "why": "«Через минуту» → *in a minute*."
       },
       {
        "t": "… a month",
        "c": 1,
        "why": "«Через месяц» → *in a month*."
       },
       {
        "t": "… the morning",
        "c": 1,
        "why": "Часть суток без дня → *in the morning*."
       },
       {
        "t": "… two days",
        "c": 1,
        "why": "«Через два дня» → *in two days*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "hint": "Есть *день* (дата, день недели + утро/вечер, «какой день») → *on*. «Через» сколько-то времени → *in*.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Сэм звонит Кейт после школы.",
     "lines": [
      {
       "who": 1,
       "t": "Hi, Kate! Are you free ___ Saturday evening?",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "Saturday — день недели, а evening — вечер этого дня: *on Saturday evening*."
        },
        {
         "t": "in",
         "why": "*in the evening* — без дня. Здесь есть Saturday, поэтому *on Saturday evening*."
        },
        {
         "t": "at",
         "why": "*at* — с точным временем (at 7 o'clock). С днём недели — *on*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I think so. Why?"
      },
      {
       "who": 1,
       "t": "There's a concert in the park. The park is lovely ___ a warm day.",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "«Какой день» (a warm day) → *on a warm day*."
        },
        {
         "t": "in",
         "why": "*in* — с месяцами и временами года (in the summer). Здесь *день*: *on a warm day*."
        },
        {
         "t": "at",
         "why": "*at* — с точным временем. «В тёплый день» — *on a warm day*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great idea! What time does it start?"
      },
      {
       "who": 1,
       "t": "At seven. Oh no, look at the time! My bus leaves ___ two minutes!",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "«Через две минуты» → *in two minutes*."
        },
        {
         "t": "through",
         "why": "*through* — «сквозь» (through the park). О времени «через» — *in*."
        },
        {
         "t": "on",
         "why": "*on* — с днями и датами. «Через две минуты» — *in two minutes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Run, Sam! See you on Saturday!"
      }
     ],
     "why": "on Saturday evening, on a warm day — есть день; in two minutes — «через две минуты».",
     "retry": {
      "names": [
       "Emma",
       "Jack"
      ],
      "scene": "Эмма приглашает Джека на день рождения.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, can you come to my birthday party ___ Saturday afternoon?",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Saturday — день недели, afternoon — часть этого дня: *on Saturday afternoon*."
         },
         {
          "t": "in",
          "why": "*in the afternoon* — без дня. Здесь есть Saturday, поэтому *on*."
         },
         {
          "t": "at",
          "why": "*at* — с точным временем. С днём недели — *on*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, of course! Which Saturday?"
       },
       {
        "who": 0,
        "t": "This Saturday, ___ 14th April.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Число + месяц — это дата: *on 14th April*."
         },
         {
          "t": "in",
          "why": "*in April* — только месяц. С числом — *on 14th April*."
         },
         {
          "t": "at",
          "why": "*at* — с точным временем. Перед датой — *on*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, that's ___ three days! I need a present!",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "«Через три дня» → *in three days*."
         },
         {
          "t": "on",
          "why": "*on* — с днями и датами. «Через три дня» — *in three days*."
         },
         {
          "t": "through",
          "why": "*through* — «сквозь». О времени «через» — *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry, just come!"
       }
      ],
      "why": "on Saturday afternoon, on 14th April — есть день; in three days — «через три дня»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши *on* или *in*.",
   "hint": "Есть *день* (дата, день недели + утро/вечер, «какой день») → *on*. «Через» сколько-то времени → *in*.",
   "items": [
    {
     "q": "We have a school trip ___ Thursday morning.",
     "answers": [
      "on"
     ],
     "why": "Есть день недели (*Thursday*) → *on Thursday morning*.",
     "wrong": [
      {
       "a": [
        "in"
       ],
       "why": "Без дня было бы in the morning. Но здесь есть Thursday — значит *on*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. Перед днём недели — *on*."
      }
     ],
     "other": "Посмотри: есть ли здесь день? Если есть — *on*.",
     "retry": {
      "q": "I have a dance class ___ Wednesday afternoon.",
      "answers": [
       "on"
      ],
      "why": "Есть день недели (*Wednesday*) → *on Wednesday afternoon*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "Без дня было бы in the afternoon. Но здесь есть Wednesday — значит *on*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. Перед днём недели — *on*."
       }
      ],
      "other": "Посмотри: есть ли здесь день? Если есть — *on*."
     }
    },
    {
     "q": "Can I play outside? — Yes, but come home ___ an hour.",
     "answers": [
      "in"
     ],
     "why": "«Через час» → *in an hour*.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "*on* — с днями и датами. «Через час» — *in an hour*."
      },
      {
       "a": [
        "through"
       ],
       "why": "*through* — «сквозь». О времени «через» — *in an hour*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем (at 5 o'clock). «Через час» — *in an hour*."
      }
     ],
     "other": "Здесь «через час» — какой предлог значит «через»?",
     "retry": {
      "q": "Look at the clock! The shop opens ___ ten minutes.",
      "answers": [
       "in"
      ],
      "why": "«Через десять минут» → *in ten minutes*.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "*on* — с днями и датами. «Через десять минут» — *in ten minutes*."
       },
       {
        "a": [
         "through"
        ],
        "why": "*through* — «сквозь». О времени «через» — *in ten minutes*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем (at 5 o'clock). «Через десять минут» — *in ten minutes*."
       }
      ],
      "other": "Здесь «через десять минут» — какой предлог значит «через»?"
     }
    },
    {
     "q": "Halloween is ___ 31st October.",
     "answers": [
      "on"
     ],
     "why": "Число + месяц — это дата → *on 31st October*.",
     "wrong": [
      {
       "a": [
        "in"
       ],
       "why": "*in October* — только месяц. С числом — *on 31st October*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем и праздниками. Перед датой — *on*."
      }
     ],
     "other": "Здесь есть число — это дата.",
     "retry": {
      "q": "My birthday is ___ 2nd June.",
      "answers": [
       "on"
      ],
      "why": "Число + месяц — это дата → *on 2nd June*.",
      "wrong": [
       {
        "a": [
         "in"
        ],
        "why": "*in June* — только месяц. С числом — *on 2nd June*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем и праздниками. Перед датой — *on*."
       }
      ],
      "other": "Здесь есть число — это дата."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «через»?",
   "hint": "*in* + сколько времени (an hour, two days) = «через». *in the summer*, *in the evening* — это не «через».",
   "items": [
    {
     "task": "Нажми на все *in*, которые значат «через».",
     "text": "Today is Friday, and the holidays start in two days. In the summer we always go to the sea. Our train leaves on Sunday morning. My birthday is in a week, on 9th July!",
     "ok": [
      7,
      28
     ],
     "notes": {
      "10": "*In the summer* — «летом», время года. Это не «через».",
      "22": "*on Sunday morning* — день недели. Это не «через».",
      "31": "*on 9th July* — дата. Это не «через»."
     },
     "why": "*in two days* — через два дня; *in a week* — через неделю. *In the summer* — летом.",
     "retry": {
      "task": "Нажми на все *in*, которые значат «через».",
      "text": "It's 5 o'clock. The shop closes in an hour. In the evening we play board games. On Saturday morning we go to the zoo, and in a month we go on holiday!",
      "ok": [
       6,
       25
      ],
      "notes": {
       "9": "*In the evening* — «вечером», часть суток. Это не «через».",
       "16": "*On Saturday morning* — день недели. Это не «через»."
      },
      "why": "*in an hour* — через час; *in a month* — через месяц. *In the evening* — вечером."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "*in* + сколько времени = «через». Часть суток без дня — *in*. Есть день — *on*.",
   "items": [
    {
     "pairs": [
      {
       "l": "in an hour",
       "r": "через час",
       "why": "*in* + сколько времени = «через»."
      },
      {
       "l": "in the evening",
       "r": "вечером",
       "why": "Часть суток без дня — *in the evening*."
      },
      {
       "l": "on Monday evening",
       "r": "в понедельник вечером",
       "why": "Есть день недели — *on*."
      },
      {
       "l": "in a week",
       "r": "через неделю",
       "why": "*in a week* — «через неделю»."
      },
      {
       "l": "on 1st May",
       "r": "1 мая",
       "why": "Дата — *on*."
      },
      {
       "l": "on a rainy day",
       "r": "в дождливый день",
       "why": "«Какой день» — *on*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "in a minute",
        "r": "через минуту",
        "why": "*in* + сколько времени = «через»."
       },
       {
        "l": "in the morning",
        "r": "утром",
        "why": "Часть суток без дня — *in the morning*."
       },
       {
        "l": "on Friday morning",
        "r": "в пятницу утром",
        "why": "Есть день недели — *on*."
       },
       {
        "l": "in a month",
        "r": "через месяц",
        "why": "*in a month* — «через месяц»."
       },
       {
        "l": "on 8th March",
        "r": "8 марта",
        "why": "Дата — *on*."
       },
       {
        "l": "on a cold day",
        "r": "в холодный день",
        "why": "«Какой день» — *on*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Проверь предлог: есть день → *on*; «через» → *in*.",
   "items": [
    {
     "s": "We have a party in Saturday evening.",
     "bad": 4,
     "fix": [
      "on"
     ],
     "opts": [
      "on",
      "at",
      "through"
     ],
     "why": "Есть день недели → *on Saturday evening*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем. С днём недели — *on*."
      },
      {
       "a": [
        "through"
       ],
       "why": "*through* — «сквозь». Здесь есть день — нужен *on*."
      }
     ],
     "pick": {
      "5": "*Saturday* — верно, день недели. Ошибка в предлоге перед ним.",
      "6": "*evening* — верно. Ошибка в предлоге: on Saturday evening."
     },
     "retry": {
      "s": "There's a football match in Sunday afternoon.",
      "bad": 4,
      "fix": [
       "on"
      ],
      "opts": [
       "on",
       "at",
       "through"
      ],
      "why": "Есть день недели → *on Sunday afternoon*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем. С днём недели — *on*."
       },
       {
        "a": [
         "through"
        ],
        "why": "*through* — «сквозь». Здесь есть день — нужен *on*."
       }
      ],
      "pick": {
       "5": "*Sunday* — верно, день недели. Ошибка в предлоге перед ним.",
       "6": "*afternoon* — верно. Ошибка в предлоге: on Sunday afternoon."
      }
     }
    },
    {
     "s": "Hurry up! The train leaves on five minutes.",
     "bad": 5,
     "fix": [
      "in"
     ],
     "opts": [
      "in",
      "at",
      "through"
     ],
     "why": "«Через пять минут» → *in five minutes*.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "*at* — с точным временем (at 5 o'clock). «Через» — *in*."
      },
      {
       "a": [
        "through"
       ],
       "why": "*through* — «сквозь». О времени «через» — *in*."
      }
     ],
     "pick": {
      "4": "*leaves* — верно. Ошибка в предлоге: in five minutes."
     },
     "retry": {
      "s": "Quick! The shop closes on ten minutes.",
      "bad": 4,
      "fix": [
       "in"
      ],
      "opts": [
       "in",
       "at",
       "through"
      ],
      "why": "«Через десять минут» → *in ten minutes*.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "*at* — с точным временем (at 5 o'clock). «Через» — *in*."
       },
       {
        "a": [
         "through"
        ],
        "why": "*through* — «сквозь». О времени «через» — *in*."
       }
      ],
      "pick": {
       "3": "*closes* — верно. Ошибка в предлоге: in ten minutes."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Есть *день* (дата, день недели + утро/вечер, «какой день») → *on*. «Через» сколько-то времени → *in*. Без дня: in the morning, in May.",
   "items": [
    {
     "q": "Правильно ли выбран предлог?",
     "rows": [
      {
       "s": "I go to the cinema on Sunday evening.",
       "ok": true,
       "why": "Всё верно: есть день недели → *on Sunday evening*.",
       "brief": "день + вечер → on."
      },
      {
       "s": "My birthday is in 5th May.",
       "ok": false,
       "why": "Есть число — это дата: *on 5th May*. in — только с месяцем: in May.",
       "brief": "дата → on."
      },
      {
       "s": "Come back in an hour!",
       "ok": true,
       "why": "Верно: «через час» → *in an hour*.",
       "brief": "in = «через»."
      },
      {
       "s": "We go to the beach in a hot day.",
       "ok": false,
       "why": "«Какой день» → *on a hot day*.",
       "brief": "on a hot day."
      },
      {
       "s": "The lesson starts through five minutes.",
       "ok": false,
       "why": "«Через пять минут» → *in five minutes*. through — «сквозь».",
       "brief": "in five minutes."
      },
      {
       "s": "We have breakfast in the morning.",
       "ok": true,
       "why": "Верно: часть суток без дня → *in the morning*.",
       "brief": "без дня → in."
      }
     ],
     "why": "Есть день → on; «через» → in; часть суток без дня → in.",
     "retry": {
      "q": "Правильно ли выбран предлог?",
      "rows": [
       {
        "s": "I do my homework on Monday afternoon.",
        "ok": true,
        "why": "Всё верно: есть день недели → *on Monday afternoon*.",
        "brief": "день + часть суток → on."
       },
       {
        "s": "School starts in 1st September.",
        "ok": false,
        "why": "Число + месяц — дата: *on 1st September*.",
        "brief": "дата → on."
       },
       {
        "s": "The bus comes in ten minutes.",
        "ok": true,
        "why": "Верно: «через десять минут» → *in ten minutes*.",
        "brief": "in = «через»."
       },
       {
        "s": "I stay at home in a rainy day.",
        "ok": false,
        "why": "«Какой день» → *on a rainy day*.",
        "brief": "on a rainy day."
       },
       {
        "s": "Call me through an hour.",
        "ok": false,
        "why": "«Через час» → *in an hour*. through — «сквозь».",
        "brief": "in an hour."
       },
       {
        "s": "We watch TV in the evening.",
        "ok": true,
        "why": "Верно: часть суток без дня → *in the evening*.",
        "brief": "без дня → in."
       }
      ],
      "why": "Есть день → on; «через» → in; часть суток без дня → in."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи со словом «через»",
   "say": "Посмотри на время и перепиши вторую фразу с *in*.",
   "hint": "*in* + сколько времени: in an hour, in two days, in a week.",
   "items": [
    {
     "src": "It's 3 o'clock now. The film starts at 4 o'clock.",
     "task": "Перепиши вторую фразу: фильм начинается через час (*an hour*).",
     "answers": [
      "The film starts in an hour.",
      "The film starts in one hour."
     ],
     "why": "Сейчас 3, фильм в 4 — это «через час»: *in an hour*.",
     "wrong": [
      {
       "a": [
        "The film starts through an hour."
       ],
       "why": "*through* — «сквозь». «Через» о времени — *in*."
      },
      {
       "a": [
        "The film starts after an hour."
       ],
       "why": "Так не говорят. «Через» сколько-то времени от сейчас — *in*."
      },
      {
       "a": [
        "The film starts on an hour."
       ],
       "why": "*on* — с днями и датами. «Через» — *in*."
      }
     ],
     "other": "Перепиши фразу так: The film starts *in* an hour.",
     "retry": {
      "src": "It's 10 o'clock now. The shop opens at ten past ten.",
      "task": "Перепиши вторую фразу: магазин открывается через десять минут (*ten minutes*).",
      "answers": [
       "The shop opens in ten minutes.",
       "The shop opens in 10 minutes."
      ],
      "why": "Сейчас 10:00, магазин откроется в 10:10 — это «через десять минут»: *in ten minutes*.",
      "wrong": [
       {
        "a": [
         "The shop opens through ten minutes."
        ],
        "why": "*through* — «сквозь». «Через» о времени — *in*."
       },
       {
        "a": [
         "The shop opens after ten minutes."
        ],
        "why": "Так не говорят. «Через» сколько-то времени от сейчас — *in*."
       },
       {
        "a": [
         "The shop opens on ten minutes."
        ],
        "why": "*on* — с днями и датами. «Через» — *in*."
       }
      ],
      "other": "Перепиши фразу так: The shop opens *in* ten minutes."
     }
    },
    {
     "src": "Today is Monday. The Maths test is on Wednesday.",
     "task": "Перепиши вторую фразу: контрольная через два дня (*two days*).",
     "answers": [
      "The Maths test is in two days.",
      "The Maths test is in 2 days.",
      "The test is in two days."
     ],
     "why": "Сегодня понедельник, контрольная в среду — это «через два дня»: *in two days*.",
     "wrong": [
      {
       "a": [
        "The Maths test is through two days."
       ],
       "why": "*through* — «сквозь». «Через» о времени — *in*."
      },
      {
       "a": [
        "The Maths test is after two days."
       ],
       "why": "Так не говорят. «Через» сколько-то времени от сейчас — *in*."
      },
      {
       "a": [
        "The Maths test is on two days."
       ],
       "why": "*on* — с днями и датами. «Через» — *in*."
      }
     ],
     "other": "Перепиши фразу так: The Maths test is *in* two days.",
     "retry": {
      "src": "Today is 1st July. Our holiday starts on 8th July.",
      "task": "Перепиши вторую фразу: каникулы начинаются через неделю (*a week*).",
      "answers": [
       "Our holiday starts in a week.",
       "Our holiday starts in one week."
      ],
      "why": "Сегодня 1 июля, каникулы начинаются 8 июля — это «через неделю»: *in a week*.",
      "wrong": [
       {
        "a": [
         "Our holiday starts through a week."
        ],
        "why": "*through* — «сквозь». «Через» о времени — *in*."
       },
       {
        "a": [
         "Our holiday starts after a week."
        ],
        "why": "Так не говорят. «Через» сколько-то времени от сейчас — *in*."
       },
       {
        "a": [
         "Our holiday starts on a week."
        ],
        "why": "*on* — с днями и датами. «Через» — *in*."
       }
      ],
      "other": "Перепиши фразу так: Our holiday starts *in* a week."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С «через» и с частью суток без дня — *in*. Если есть день недели или дата — *on*.",
   "items": [
    {
     "q": "Три выражения — с предлогом *in*. Какое лишнее?",
     "cards": [
      {
       "t": "… an hour",
       "why": "«Через час» → *in an hour*. Подходит."
      },
      {
       "t": "… two weeks",
       "why": "«Через две недели» → *in two weeks*. Подходит."
      },
      {
       "t": "… the afternoon",
       "why": "Часть суток без дня → *in the afternoon*. Подходит."
      },
      {
       "t": "… Monday afternoon",
       "ok": true,
       "why": "Здесь есть день — Monday, поэтому *on Monday afternoon*. Это лишнее."
      }
     ],
     "why": "in an hour, in two weeks, in the afternoon — но *on* Monday afternoon.",
     "retry": {
      "q": "Три выражения — с предлогом *in*. Какое лишнее?",
      "cards": [
       {
        "t": "… a minute",
        "why": "«Через минуту» → *in a minute*. Подходит."
       },
       {
        "t": "… the morning",
        "why": "Часть суток без дня → *in the morning*. Подходит."
       },
       {
        "t": "… a year",
        "why": "«Через год» → *in a year*. Подходит."
       },
       {
        "t": "… 3rd March",
        "ok": true,
        "why": "Это дата (число + месяц), поэтому *on 3rd March*. Это лишнее."
       }
      ],
      "why": "in a minute, in the morning, in a year — но *on* 3rd March."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Предлог стоит прямо перед временем: *on Sunday morning*, *in ten minutes*.",
   "items": [
    {
     "ru": "Урок начинается через десять минут.",
     "words": [
      "the",
      "lesson",
      "starts",
      "in",
      "ten",
      "minutes"
     ],
     "extra": [
      "through"
     ],
     "answer": "The lesson starts in ten minutes.",
     "alt": [
      "In ten minutes the lesson starts."
     ],
     "why": "«Через десять минут» → *in ten minutes*.",
     "extraWhy": {
      "through": "«Через» о времени — *in*, а through — «сквозь»."
     },
     "other": "Сначала кто/что и действие (The lesson starts), потом *in ten minutes*.",
     "retry": {
      "ru": "Автобус уходит через пять минут.",
      "words": [
       "the",
       "bus",
       "leaves",
       "in",
       "five",
       "minutes"
      ],
      "extra": [
       "through"
      ],
      "answer": "The bus leaves in five minutes.",
      "alt": [
       "In five minutes the bus leaves."
      ],
      "why": "«Через пять минут» → *in five minutes*.",
      "extraWhy": {
       "through": "«Через» о времени — *in*, а through — «сквозь»."
      },
      "other": "Сначала кто/что и действие (The bus leaves), потом *in five minutes*."
     }
    },
    {
     "ru": "В воскресенье утром я играю в теннис.",
     "words": [
      "I",
      "play",
      "tennis",
      "on",
      "Sunday",
      "morning"
     ],
     "extra": [
      "in"
     ],
     "answer": "I play tennis on Sunday morning.",
     "alt": [
      "On Sunday morning I play tennis."
     ],
     "why": "Есть день недели → *on Sunday morning*.",
     "extraWhy": {
      "in": "in the morning — без дня. Здесь есть Sunday → *on*."
     },
     "other": "Сначала I play tennis, потом *on Sunday morning*.",
     "retry": {
      "ru": "В субботу вечером мы смотрим фильм.",
      "words": [
       "we",
       "watch",
       "a",
       "film",
       "on",
       "Saturday",
       "evening"
      ],
      "extra": [
       "in"
      ],
      "answer": "We watch a film on Saturday evening.",
      "alt": [
       "On Saturday evening we watch a film."
      ],
      "why": "Есть день недели → *on Saturday evening*.",
      "extraWhy": {
       "in": "in the evening — без дня. Здесь есть Saturday → *on*."
      },
      "other": "Сначала We watch a film, потом *on Saturday evening*."
     }
    }
   ]
  }
 ]
};
