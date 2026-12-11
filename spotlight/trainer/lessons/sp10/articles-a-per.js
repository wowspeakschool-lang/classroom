/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-articles-a-per",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: twice a week, 50 km an hour, a cold",
 "memo": {
  "rule": "*a / an* может значить «в, за, на каждый» — как *per*: twice {b:a} week — два раза в неделю. Ещё *a / an* ставят перед числами и дробями (a hundred, a half) и перед некоторыми болезнями (a cold), но {r:не} перед *flu* и *pneumonia*.",
  "table": {
   "title": "a / an = «в, за, на каждый»",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Как часто",
     "twice {b:a} week, once {b:a} year\nдва раза в неделю, раз в год"
    ],
    [
     "Цена",
     "£4 {b:a} litre, €3 {b:a} kilo, £10 {o:an} hour\n4 фунта за литр, 3 евро за кило, 10 фунтов в час"
    ],
    [
     "Скорость",
     "100 km {o:an} hour\n100 км в час"
    ]
   ]
  },
  "tables": [
   {
    "title": "Числа и дроби",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Числа",
      "{b:a} hundred, {b:a} thousand, {b:a} million\nсто, тысяча, миллион"
     ],
     [
      "Дроби",
      "{b:a} half, {b:a} quarter\nполовина, четверть\n{o:an} hour and {b:a} half\nполтора часа"
     ]
    ]
   },
   {
    "title": "Болезни",
    "head": [
     "{b:с a / an}",
     "{r:без артикля}"
    ],
    "rows": [
     [
      "have {b:a} cold — простуда\nhave {b:a} fever — температура\nhave {b:a} headache — болит голова\nhave {b:a} sore throat — болит горло",
      "have flu — грипп\nhave pneumonia — воспаление лёгких"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I go swimming twice in week.",
    "good": "I go swimming twice a week.",
    "why": "«В неделю» — просто *a week*, без in."
   },
   {
    "bad": "The train goes at 200 km a hour.",
    "good": "The train goes at 200 km an hour.",
    "why": "В *hour* буква h не читается → *an*."
   },
   {
    "bad": "She's got a flu.",
    "good": "She's got flu.",
    "why": "Грипп — без артикля."
   }
  ],
  "remember": "«в / за / на каждый» = {b:a / an}: twice {b:a} week, £2 {b:a} kilo, 90 km {o:an} hour. Простуда — {b:a cold}, грипп — {r:flu} без артикля.",
  "note": "*toothache* можно и с артиклем, и без: I've got (a) toothache. *a hundred* = *one hundred*, но после другого числа артикля нет: *two hundred*.",
  "examples": [
   {
    "en": "We went to the beach three times a week.",
    "ru": "Мы ходили на пляж три раза в неделю."
   },
   {
    "en": "The ferry travels at about 40 km an hour.",
    "ru": "Паром идёт со скоростью около 40 км в час."
   },
   {
    "en": "The ice cream on the beach cost €2 a scoop.",
    "ru": "Мороженое на пляже стоило 2 евро за шарик."
   },
   {
    "en": "Over a million tourists visit the city every year.",
    "ru": "Больше миллиона туристов приезжают в город каждый год."
   },
   {
    "en": "On the first day I had a fever, and then my brother got flu.",
    "ru": "В первый день у меня была температура, а потом брат заболел гриппом."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что нужно поставить?",
   "say": "Выбери вариант для пропуска.",
   "hint": "«в / за каждый» → *a / an* без предлогов. Перед *hour* — *an*. Простуда, температура — *a*; грипп, воспаление лёгких — без артикля.",
   "items": [
    {
     "q": "The fast train goes at 300 km ___ hour.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "«в час» = *an hour*. В hour буква h не читается, слово начинается с гласного звука → *an*."
      },
      {
       "t": "a",
       "why": "В *hour* буква h не читается, первый звук гласный → *an hour*, а не a hour."
      },
      {
       "t": "in",
       "why": "«в час» по-английски — *an hour*, предлог in не нужен."
      }
     ],
     "retry": {
      "q": "In the city centre cars can't go faster than 50 km ___ hour.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "«в час» = *an hour*. В hour буква h не читается → *an*."
       },
       {
        "t": "a",
        "why": "В *hour* буква h не читается, первый звук гласный → *an hour*, а не a hour."
       },
       {
        "t": "in",
        "why": "«в час» по-английски — *an hour*, предлог in не нужен."
       }
      ]
     }
    },
    {
     "q": "I've got ___ cold, so I can't go swimming today.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "Простуда — с *a*: *I've got a cold*."
      },
      {
       "t": "без артикля",
       "why": "Без артикля нельзя: простуда — *a cold*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "Не *the*: простуда — *a cold*."
      }
     ],
     "retry": {
      "q": "Max can't come to the beach — he's got ___ fever.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "Температура — с *a*: *he's got a fever*."
       },
       {
        "t": "без артикля",
        "why": "Без артикля нельзя: температура — *a fever*.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "Не *the*: температура — *a fever*."
       }
      ]
     }
    },
    {
     "q": "Poor Ann! She's in bed with ___ flu.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Грипп — без артикля: *with flu*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "Перед *flu* артикль a не ставят: *with flu*."
      },
      {
       "t": "an",
       "why": "Перед *flu* артикль не ставят, тем более an: *with flu*."
      }
     ],
     "retry": {
      "q": "Dad couldn't fly home because he had ___ pneumonia.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Воспаление лёгких — без артикля: *had pneumonia*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "Перед *pneumonia* артикль a не ставят: *had pneumonia*."
       },
       {
        "t": "an",
        "why": "Перед *pneumonia* артикль не ставят, тем более an: *had pneumonia*."
       }
      ]
     }
    },
    {
     "q": "The ice cream on the beach costs €3 ___ scoop.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "«за шарик» = *a scoop*."
      },
      {
       "t": "an",
       "why": "*scoop* начинается с согласного звука → *a*, а не an."
      },
      {
       "t": "in",
       "why": "«за каждый шарик» — просто *a scoop*, предлог in не нужен."
      }
     ],
     "retry": {
      "q": "Tomatoes at the market cost £2 ___ kilo.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "«за кило» = *a kilo*."
       },
       {
        "t": "an",
        "why": "*kilo* начинается с согласного звука → *a*, а не an."
       },
       {
        "t": "in",
        "why": "«за каждый килограмм» — просто *a kilo*, предлог in не нужен."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "«Один» или «за каждый»?",
   "hint": "Если *a / an* можно заменить на *per* или «в / за каждый» — это то, что нужно отметить.",
   "items": [
    {
     "task": "Нажми на все *a / an*, которые значат «в / за каждый» (= per).",
     "text": "We spent a week in Spain. The hotel cost €70 a night, and the bus to the beach came twice an hour. I bought a hat for €10. We ate paella three times a week!",
     "ok": [
      10,
      20,
      33
     ],
     "notes": {
      "2": "*a week* здесь — «одну неделю», а не «в неделю».",
      "24": "*a hat* — просто «одна шляпа», а не «за каждую»."
     },
     "why": "*€70 a night* — за ночь, *twice an hour* — в час, *three times a week* — в неделю.",
     "retry": {
      "task": "Нажми на все *a / an*, которые значат «в / за каждый» (= per).",
      "text": "Our class went on a trip to London. The train went at 200 km an hour. Museum tickets cost £5 a person. Tom had a cold, but he still took photos fifty times a day!",
      "ok": [
       14,
       20,
       33
      ],
      "notes": {
       "4": "*a trip* — просто «одна поездка», а не «за каждую».",
       "24": "*a cold* — артикль перед болезнью, а не «за каждый»."
      },
      "why": "*200 km an hour* — в час, *£5 a person* — за человека, *fifty times a day* — в день."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши по-английски",
   "say": "Переведи слова в скобках.",
   "hint": "«в неделю, в час, за кило» → *a / an* + слово, без in. Перед *hour* — *an*. «сто, миллион» → *a hundred, a million*.",
   "items": [
    {
     "q": "We have swimming lessons twice ___ (в неделю).",
     "answers": [
      "a week",
      "per week"
     ],
     "why": "«в неделю» = *a week* (или per week).",
     "wrong": [
      {
       "a": [
        "in a week",
        "in week",
        "in the week"
       ],
       "why": "«в неделю» в значении «каждую неделю» — без in: *twice a week*."
      },
      {
       "a": [
        "week",
        "the week"
       ],
       "why": "Нужен *a*: *twice a week*."
      }
     ],
     "other": "Два слова: артикль + week.",
     "retry": {
      "q": "Grandad goes fishing three times ___ (в месяц).",
      "answers": [
       "a month",
       "per month"
      ],
      "why": "«в месяц» = *a month* (или per month).",
      "wrong": [
       {
        "a": [
         "in a month",
         "in month",
         "in the month"
        ],
        "why": "«в месяц» в значении «каждый месяц» — без in: *three times a month*."
       },
       {
        "a": [
         "month",
         "the month"
        ],
        "why": "Нужен *a*: *three times a month*."
       }
      ],
      "other": "Два слова: артикль + month."
     }
    },
    {
     "q": "The coach travelled at 90 km ___ (в час).",
     "answers": [
      "an hour",
      "per hour"
     ],
     "why": "«в час» = *an hour*: в hour буква h не читается → an.",
     "wrong": [
      {
       "a": [
        "a hour"
       ],
       "why": "В *hour* буква h не читается, первый звук гласный → *an hour*."
      },
      {
       "a": [
        "in hour",
        "in an hour",
        "in a hour"
       ],
       "why": "«в час» о скорости — без in: *90 km an hour*."
      }
     ],
     "other": "Два слова: артикль + hour.",
     "retry": {
      "q": "My sister earns £9 ___ (в час) at the café.",
      "answers": [
       "an hour",
       "per hour"
      ],
      "why": "«в час» = *an hour*: в hour буква h не читается → an.",
      "wrong": [
       {
        "a": [
         "a hour"
        ],
        "why": "В *hour* буква h не читается, первый звук гласный → *an hour*."
       },
       {
        "a": [
         "in hour",
         "in an hour",
         "in a hour"
        ],
        "why": "«за каждый час» — без in: *£9 an hour*."
       }
      ],
      "other": "Два слова: артикль + hour."
     }
    },
    {
     "q": "About ___ (миллион) people live in this city.",
     "answers": [
      "a million",
      "one million"
     ],
     "why": "«миллион» = *a million* (или one million).",
     "wrong": [
      {
       "a": [
        "million"
       ],
       "why": "Перед *million* нужен *a* (или one): *a million*."
      },
      {
       "a": [
        "millions"
       ],
       "why": "Ровно миллион — *a million*, без -s."
      }
     ],
     "other": "Два слова: артикль + million.",
     "retry": {
      "q": "This old bridge is ___ (сто) years old.",
      "answers": [
       "a hundred",
       "one hundred"
      ],
      "why": "«сто» = *a hundred* (или one hundred).",
      "wrong": [
       {
        "a": [
         "hundred"
        ],
        "why": "Перед *hundred* нужен *a* (или one): *a hundred*."
       },
       {
        "a": [
         "hundreds"
        ],
        "why": "Ровно сто — *a hundred*, без -s."
       }
      ],
      "other": "Два слова: артикль + hundred."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "У врача в отеле",
   "hint": "Температура, простуда, больное горло — с *a*; грипп — без артикля («—»). «в день, за бутылку» — *a*, без in и for.",
   "items": [
    {
     "names": [
      "Jess",
      "Dr Bell"
     ],
     "scene": "Брат Джесс заболел на отдыхе. Она пришла к врачу отеля.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, doctor. My brother Sam isn't well."
      },
      {
       "who": 1,
       "t": "What's wrong? Has he got ___ fever?",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Температура — с *a*: *a fever*."
        },
        {
         "t": "—",
         "why": "Без артикля нельзя: температура — *a fever*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, and ___ sore throat too.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Больное горло — с *a*: *a sore throat*."
        },
        {
         "t": "an",
         "why": "*sore* начинается с согласного звука → *a sore throat*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I don't think it's ___ flu. It's probably just a cold.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Грипп — без артикля: *it's flu*."
        },
        {
         "t": "a",
         "why": "Перед *flu* артикль не ставят: *it's flu*."
        }
       ]
      },
      {
       "who": 0,
       "t": "How often should he take this medicine?"
      },
      {
       "who": 1,
       "t": "Three times ___ day, after meals.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "«в день» = *a day*."
        },
        {
         "t": "in",
         "why": "«в день» в значении «каждый день» — без in: *three times a day*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And how much is it?"
      },
      {
       "who": 1,
       "t": "It's £5 ___ bottle.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "«за бутылку» = *a bottle*."
        },
        {
         "t": "for",
         "why": "*for bottle* так не говорят. «за бутылку» = *a bottle*."
        }
       ]
      }
     ],
     "why": "a fever, a sore throat, но flu без артикля; three times a day, £5 a bottle — a = «в / за каждый».",
     "retry": {
      "names": [
       "Mia",
       "Dr Ross"
      ],
      "scene": "Мие стало плохо на отдыхе. Она у врача.",
      "lines": [
       {
        "who": 0,
        "t": "Doctor, my head hurts and I keep sneezing."
       },
       {
        "who": 1,
        "t": "Let me see… Yes, you've got ___ cold.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "Простуда — с *a*: *a cold*."
         },
         {
          "t": "—",
          "why": "Без артикля нельзя: простуда — *a cold*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are you sure it isn't ___ flu?",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "Грипп — без артикля: *it isn't flu*."
         },
         {
          "t": "a",
          "why": "Перед *flu* артикль не ставят: *it isn't flu*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Quite sure. Drink hot tea with lemon four times ___ day.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "«в день» = *a day*."
         },
         {
          "t": "in",
          "why": "«в день» в значении «каждый день» — без in: *four times a day*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I go on the boat trip tomorrow? The boat goes at 40 km ___ hour!",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "«в час» = *an hour*: в hour буква h не читается."
         },
         {
          "t": "a",
          "why": "В *hour* буква h не читается → *an hour*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Better stay in bed for a day or two."
       }
      ],
      "why": "a cold, но flu без артикля; four times a day, 40 km an hour — a / an = «в каждый»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "a, an или ничего?",
   "say": "Разложи сочетания по столбикам.",
   "hint": "Перед *hour* — an. Перед согласным звуком — a. Грипп и воспаление лёгких — без артикля.",
   "items": [
    {
     "cols": [
      "a",
      "an",
      "Без артикля"
     ],
     "cards": [
      {
       "t": "twice ___ month",
       "c": 0,
       "why": "«в месяц» = *a month*."
      },
      {
       "t": "have ___ cold",
       "c": 0,
       "why": "Простуда — с a: *a cold*."
      },
      {
       "t": "90 km ___ hour",
       "c": 1,
       "why": "В hour h не читается → *an hour*."
      },
      {
       "t": "£10 ___ hour",
       "c": 1,
       "why": "В hour h не читается → *an hour*."
      },
      {
       "t": "have ___ flu",
       "c": 2,
       "why": "Грипп — без артикля: *have flu*."
      },
      {
       "t": "have ___ pneumonia",
       "c": 2,
       "why": "Воспаление лёгких — без артикля: *have pneumonia*."
      }
     ],
     "why": "a / an = «в / за каждый»; перед hour — an. С простудой — a, с гриппом — без артикля.",
     "retry": {
      "cols": [
       "a",
       "an",
       "Без артикля"
      ],
      "cards": [
       {
        "t": "three times ___ day",
        "c": 0,
        "why": "«в день» = *a day*."
       },
       {
        "t": "have ___ fever",
        "c": 0,
        "why": "Температура — с a: *a fever*."
       },
       {
        "t": "50 miles ___ hour",
        "c": 1,
        "why": "В hour h не читается → *an hour*."
       },
       {
        "t": "___ hour and a half",
        "c": 1,
        "why": "В hour h не читается → *an hour and a half*."
       },
       {
        "t": "be ill with ___ flu",
        "c": 2,
        "why": "Грипп — без артикля: *ill with flu*."
       },
       {
        "t": "get ___ pneumonia",
        "c": 2,
        "why": "Воспаление лёгких — без артикля: *get pneumonia*."
       }
      ],
      "why": "a / an = «в / за каждый»; перед hour — an. С температурой — a, с гриппом — без артикля."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи короче",
   "say": "Перепиши предложение по подсказке.",
   "hint": "«каждую неделю / каждый час / за каждую милю» → *a week, an hour, a mile*.",
   "items": [
    {
     "src": "I go to the gym on Monday, Wednesday and Friday.",
     "task": "Скажи, сколько раз в неделю: I go to the gym …",
     "answers": [
      "I go to the gym three times a week.",
      "I go to the gym three times per week."
     ],
     "why": "Три раза в неделю — *three times a week*.",
     "wrong": [
      {
       "a": [
        "I go to the gym three times in a week.",
        "I go to the gym three times in week."
       ],
       "why": "«в неделю» — без in: *three times a week*."
      },
      {
       "a": [
        "I go to the gym three times week.",
        "I go to the gym three times the week."
       ],
       "why": "Нужен *a*: *three times a week*."
      }
     ],
     "other": "I go to the gym three times a …",
     "retry": {
      "src": "Our grandparents visit us in summer and in winter.",
      "task": "Скажи, сколько раз в год: Our grandparents visit us …",
      "answers": [
       "Our grandparents visit us twice a year.",
       "Our grandparents visit us two times a year.",
       "Our grandparents visit us twice per year."
      ],
      "why": "Два раза в год — *twice a year*.",
      "wrong": [
       {
        "a": [
         "Our grandparents visit us twice in a year.",
         "Our grandparents visit us twice in year."
        ],
        "why": "«в год» — без in: *twice a year*."
       },
       {
        "a": [
         "Our grandparents visit us twice year.",
         "Our grandparents visit us twice the year."
        ],
        "why": "Нужен *a*: *twice a year*."
       }
      ],
      "other": "Our grandparents visit us twice a …"
     }
    },
    {
     "src": "The train travels 160 kilometres every hour.",
     "task": "Скажи с an: The train travels at 160 kilometres …",
     "answers": [
      "The train travels at 160 kilometres an hour.",
      "The train travels at 160 km an hour.",
      "The train travels at 160 kilometres per hour."
     ],
     "why": "«каждый час» → *an hour*.",
     "wrong": [
      {
       "a": [
        "The train travels at 160 kilometres a hour."
       ],
       "why": "В *hour* буква h не читается → *an hour*."
      },
      {
       "a": [
        "The train travels at 160 kilometres in an hour.",
        "The train travels at 160 kilometres in hour."
       ],
       "why": "О скорости — без in: *160 kilometres an hour*."
      }
     ],
     "other": "The train travels at 160 kilometres an …",
     "retry": {
      "src": "The taxi driver takes £2 for every mile.",
      "task": "Скажи короче: The taxi costs £2 …",
      "answers": [
       "The taxi costs £2 a mile.",
       "The taxi costs £2 per mile."
      ],
      "why": "«за каждую милю» → *a mile*.",
      "wrong": [
       {
        "a": [
         "The taxi costs £2 an mile."
        ],
        "why": "*mile* начинается с согласного звука → *a mile*."
       },
       {
        "a": [
         "The taxi costs £2 in a mile.",
         "The taxi costs £2 mile."
        ],
        "why": "«за каждую милю» — просто *a mile*."
       }
      ],
      "other": "The taxi costs £2 a …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Перед *hour* — an. С простудой и температурой — a, с гриппом и воспалением лёгких — без артикля.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "have a flu",
       "ok": true,
       "why": "Грипп — без артикля: *have flu*. Эта карточка лишняя."
      },
      {
       "t": "have a cold",
       "why": "Простуда — с a. Верно."
      },
      {
       "t": "twice a week",
       "why": "«в неделю» = a week. Верно."
      },
      {
       "t": "80 km an hour",
       "why": "«в час» = an hour. Верно."
      },
      {
       "t": "a million people",
       "why": "Миллион — a million. Верно."
      }
     ],
     "why": "С гриппом артикль не ставят: *have flu*.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "100 km a hour",
        "ok": true,
        "why": "В hour буква h не читается → *an hour*. Эта карточка лишняя."
       },
       {
        "t": "have a fever",
        "why": "Температура — с a. Верно."
       },
       {
        "t": "£3 a kilo",
        "why": "«за кило» = a kilo. Верно."
       },
       {
        "t": "once a month",
        "why": "«в месяц» = a month. Верно."
       },
       {
        "t": "have flu",
        "why": "Грипп без артикля. Верно."
       }
      ],
      "why": "Перед *hour* — an: *100 km an hour*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "«в неделю» — *a week*, без in. Перед *hour* — an. Простуда, температура — *a*.",
   "items": [
    {
     "s": "We went to the beach three times in week.",
     "bad": 7,
     "fix": [
      "a"
     ],
     "why": "«в неделю» = *a week*, предлог in не нужен.",
     "wrong": [
      {
       "a": [
        "the",
        "an"
       ],
       "why": "«в неделю» = *a week*: week начинается с согласного, и нужен именно a."
      }
     ],
     "pick": {
      "5": "*three times* — на месте. Ошибка — перед week."
     },
     "retry": {
      "s": "My cousin plays tennis twice in month.",
      "bad": 5,
      "fix": [
       "a"
      ],
      "why": "«в месяц» = *a month*, предлог in не нужен.",
      "wrong": [
       {
        "a": [
         "the",
         "an"
        ],
        "why": "«в месяц» = *a month*: month начинается с согласного, и нужен именно a."
       }
      ],
      "pick": {
       "4": "*twice* — на месте. Ошибка — перед month."
      }
     }
    },
    {
     "s": "The plane flies at 900 km a hour.",
     "bad": 6,
     "fix": [
      "an"
     ],
     "why": "В *hour* буква h не читается → *an hour*.",
     "wrong": [
      {
       "a": [
        "the",
        "in"
       ],
       "why": "«в час» = *an hour*."
      }
     ],
     "pick": {
      "2": "*flies* — на месте. Ошибка — в артикле перед hour."
     },
     "retry": {
      "s": "Our boat went at 20 km a hour.",
      "bad": 6,
      "fix": [
       "an"
      ],
      "why": "В *hour* буква h не читается → *an hour*.",
      "wrong": [
       {
        "a": [
         "the",
         "in"
        ],
        "why": "«в час» = *an hour*."
       }
      ],
      "pick": {
       "2": "*went* — на месте. Ошибка — в артикле перед hour."
      }
     }
    },
    {
     "s": "I can't go out because I've got the cold.",
     "bad": 7,
     "fix": [
      "a"
     ],
     "why": "Простуда — с *a*: *I've got a cold*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "*cold* начинается с согласного звука → *a cold*."
      }
     ],
     "pick": {
      "5": "*I've got* — на месте. Ошибка — в артикле перед cold."
     },
     "retry": {
      "s": "Kate stayed at home because she had the fever.",
      "bad": 7,
      "fix": [
       "a"
      ],
      "why": "Температура — с *a*: *she had a fever*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "*fever* начинается с согласного звука → *a fever*."
       }
      ],
      "pick": {
       "1": "*stayed* — на месте. Ошибка — в артикле перед fever."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "«в / за каждый» — *a / an* без in. Перед hour — an. Простуда — a cold, грипп — flu.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We have Maths five times a week.",
       "ok": true,
       "why": "Всё верно: «в неделю» — *a week*.",
       "brief": "a week — в неделю."
      },
      {
       "s": "I can't go out — I've got a flu.",
       "ok": false,
       "why": "Грипп — без артикля: *I've got flu*.",
       "brief": "flu — без артикля."
      },
      {
       "s": "Strawberries cost £4 a kilo at the market.",
       "ok": true,
       "why": "Всё верно: «за кило» — *a kilo*.",
       "brief": "a kilo — за кило."
      },
      {
       "s": "The car was going at 120 km a hour.",
       "ok": false,
       "why": "В *hour* h не читается: *120 km an hour*.",
       "brief": "an hour."
      },
      {
       "s": "The bus comes three times an hour.",
       "ok": true,
       "why": "Всё верно: «в час» — *an hour*.",
       "brief": "an hour — в час."
      },
      {
       "s": "Nick has got cold, so he's staying at home.",
       "ok": false,
       "why": "Простуда — с a: *Nick has got a cold*.",
       "brief": "a cold."
      }
     ],
     "why": "a week, a kilo, an hour — «в / за каждый». a cold, но flu без артикля.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Mum goes to yoga twice a week.",
        "ok": true,
        "why": "Всё верно: «в неделю» — *a week*.",
        "brief": "a week — в неделю."
       },
       {
        "s": "He was very ill with pneumonia.",
        "ok": true,
        "why": "Всё верно: воспаление лёгких — без артикля.",
        "brief": "pneumonia — без артикля."
       },
       {
        "s": "The hotel costs €100 in a night.",
        "ok": false,
        "why": "«за ночь» — без in: *€100 a night*.",
        "brief": "a night — за ночь."
       },
       {
        "s": "Over a million people live in this city.",
        "ok": true,
        "why": "Всё верно: *a million*.",
        "brief": "a million."
       },
       {
        "s": "My sister earns £8 a hour.",
        "ok": false,
        "why": "В *hour* h не читается: *£8 an hour*.",
        "brief": "an hour."
       },
       {
        "s": "Ann had headache all day.",
        "ok": false,
        "why": "Болит голова — с a: *Ann had a headache*.",
        "brief": "a headache."
       }
      ],
      "why": "a week, a night, an hour — «в / за каждый». a headache, но pneumonia без артикля."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "«в неделю, в месяц, в час» — *a / an* без in. Перед hour — an.",
   "items": [
    {
     "ru": "Мы ходим в бассейн два раза в неделю.",
     "words": [
      "We",
      "go",
      "to",
      "the",
      "swimming",
      "pool",
      "twice",
      "a",
      "week"
     ],
     "extra": [
      "in"
     ],
     "answer": "We go to the swimming pool twice a week.",
     "alt": [
      "Twice a week we go to the swimming pool."
     ],
     "why": "«два раза в неделю» = *twice a week*.",
     "extraWhy": {
      "in": "«в неделю» — без in: *twice a week*."
     },
     "wrong": [],
     "retry": {
      "ru": "Бабушка звонит нам раз в месяц.",
      "words": [
       "Grandma",
       "calls",
       "us",
       "once",
       "a",
       "month"
      ],
      "extra": [
       "in"
      ],
      "answer": "Grandma calls us once a month.",
      "alt": [
       "Once a month Grandma calls us."
      ],
      "why": "«раз в месяц» = *once a month*.",
      "extraWhy": {
       "in": "«в месяц» — без in: *once a month*."
      },
      "wrong": []
     }
    },
    {
     "ru": "Поезд идёт со скоростью 200 км в час.",
     "words": [
      "The",
      "train",
      "goes",
      "at",
      "200",
      "km",
      "an",
      "hour"
     ],
     "extra": [
      "a"
     ],
     "answer": "The train goes at 200 km an hour.",
     "why": "«в час» = *an hour*.",
     "extraWhy": {
      "a": "В *hour* буква h не читается → *an hour*, а не a hour."
     },
     "wrong": [],
     "retry": {
      "ru": "Моя сестра получает 9 фунтов в час.",
      "words": [
       "My",
       "sister",
       "earns",
       "£9",
       "an",
       "hour"
      ],
      "extra": [
       "a"
      ],
      "answer": "My sister earns £9 an hour.",
      "why": "«в час» = *an hour*.",
      "extraWhy": {
       "a": "В *hour* буква h не читается → *an hour*, а не a hour."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
