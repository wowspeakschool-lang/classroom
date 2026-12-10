/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-articles-a-an",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: twice a week, £2 a kilo, a cold — but flu",
 "memo": {
  "rule": "{b:a / an} может значить *«в», «за»*: twice {b:a} week — два раза в неделю, £2 {b:a} kilo — 2 фунта за килограмм. А ещё {b:a} ставят перед некоторыми болезнями: {b:a} cold, но flu.",
  "tables": [
   {
    "title": "a / an = в, за, один",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*как часто*",
      "once {b:a} week, three times {b:a} day\nраз в неделю, три раза в день"
     ],
     [
      "*цена*",
      "£2 {b:a} kilo, 80p {b:a} bottle\n2 фунта за килограмм, 80 пенсов за бутылку"
     ],
     [
      "*скорость*",
      "60 km {b:an} hour\n60 километров в час"
     ],
     [
      "*один*:\nденьги, доли, меры",
      "{b:a} pound, {b:a} third, {b:a} mile\nодин фунт, треть, одна миля"
     ]
    ]
   },
   {
    "title": "Болезни",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:с a}",
      "{b:a} cold, {b:a} fever, {b:a} headache\nпростуда, температура, головная боль"
     ],
     [
      "{r:без a}",
      "flu, pneumonia, tonsillitis\nгрипп, воспаление лёгких, ангина"
     ],
     [
      "*можно и так, и так*",
      "(a) stomach ache\nболь в животе"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We have PE twice in a week.",
    "good": "We have PE twice a week.",
    "why": "«В неделю» — просто *a week*, без in."
   },
   {
    "bad": "Apples are £2 for kilo.",
    "good": "Apples are £2 a kilo.",
    "why": "«За килограмм» — *a kilo*."
   },
   {
    "bad": "I've got a flu.",
    "good": "I've got flu.",
    "why": "flu — без a."
   }
  ],
  "remember": "Перед hour — *an*: h не читается, слово начинается с гласного звука: 60 km {b:an} hour.",
  "note": "Вместо a можно сказать per (60 km per hour), но в обычной речи чаще говорят a.",
  "examples": [
   {
    "en": "Strawberries are £4 a kilo at the market.",
    "ru": "Клубника на рынке стоит 4 фунта за килограмм."
   },
   {
    "en": "Take this medicine three times a day.",
    "ru": "Принимай это лекарство три раза в день."
   },
   {
    "en": "Tom has got a cold, and Kate has got flu.",
    "ru": "У Тома простуда, а у Кейт грипп."
   },
   {
    "en": "The train goes at 200 km an hour.",
    "ru": "Поезд едет со скоростью 200 км в час."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини английское и русское",
   "hint": "a/an здесь значит «в», «за», «на» или «один».",
   "items": [
    {
     "pairs": [
      {
       "l": "twice a week",
       "r": "два раза в неделю",
       "why": "a week — «в неделю»."
      },
      {
       "l": "£3 a kilo",
       "r": "три фунта за килограмм",
       "why": "a kilo — «за килограмм»."
      },
      {
       "l": "90 km an hour",
       "r": "90 километров в час",
       "why": "an hour — «в час»."
      },
      {
       "l": "a third of the cake",
       "r": "треть торта",
       "why": "a third — «одна треть»."
      },
      {
       "l": "once a month",
       "r": "раз в месяц",
       "why": "a month — «в месяц»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "three times a day",
        "r": "три раза в день",
        "why": "a day — «в день»."
       },
       {
        "l": "50p a bottle",
        "r": "50 пенсов за бутылку",
        "why": "a bottle — «за бутылку»."
       },
       {
        "l": "100 miles an hour",
        "r": "100 миль в час",
        "why": "an hour — «в час»."
       },
       {
        "l": "a quarter of the pizza",
        "r": "четверть пиццы",
        "why": "a quarter — «одна четверть»."
       },
       {
        "l": "once a year",
        "r": "раз в год",
        "why": "a year — «в год»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "«В неделю», «за килограмм», «в час» — по-английски a/an: twice *a* week, £2 *a* kilo, 60 km *an* hour.",
   "items": [
    {
     "q": "These cherries cost £5 ___ kilo.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "«За килограмм» — *a kilo*: £5 a kilo."
      },
      {
       "t": "an",
       "why": "kilo начинается с согласного звука → *a kilo*, не an."
      },
      {
       "t": "for",
       "why": "По-русски «за килограмм», но по-английски — *a kilo*, без for."
      }
     ],
     "retry": {
      "q": "Bread is £1.20 ___ loaf in this shop.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "«За буханку» — *a loaf*: £1.20 a loaf."
       },
       {
        "t": "an",
        "why": "loaf начинается с согласного звука → *a loaf*, не an."
       },
       {
        "t": "for",
        "why": "По-русски «за буханку», но по-английски — *a loaf*, без for."
       }
      ]
     }
    },
    {
     "q": "Our bus goes at 50 km ___ hour.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "«В час» — *an hour*: h не читается, звук гласный → an."
      },
      {
       "t": "a",
       "why": "В hour буква h не читается, слово начинается с гласного звука → *an hour*."
      },
      {
       "t": "in",
       "why": "«В час» — по-английски *an hour*, без in."
      }
     ],
     "retry": {
      "q": "The cheetah can run at 100 km ___ hour.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "«В час» — *an hour*: h не читается, звук гласный → an."
       },
       {
        "t": "a",
        "why": "В hour буква h не читается, слово начинается с гласного звука → *an hour*."
       },
       {
        "t": "in",
        "why": "«В час» — по-английски *an hour*, без in."
       }
      ]
     }
    },
    {
     "q": "I go to the supermarket twice ___ week.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "«Два раза в неделю» — *twice a week*."
      },
      {
       "t": "in",
       "why": "«В неделю» — просто *a week*, без in."
      },
      {
       "t": "the",
       "why": "Как часто — *a week*, не the."
      }
     ],
     "retry": {
      "q": "We have pizza once ___ month.",
      "opts": [
       {
        "t": "a",
        "ok": true,
        "why": "«Раз в месяц» — *once a month*."
       },
       {
        "t": "in",
        "why": "«В месяц» — просто *a month*, без in."
       },
       {
        "t": "the",
        "why": "Как часто — *a month*, не the."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На рынке",
   "hint": "Цена «за килограмм» — *a kilo*. Как часто — *once a week*. Болезни: *a cold*, но *flu* без a.",
   "items": [
    {
     "names": [
      "Mrs Green",
      "Seller"
     ],
     "scene": "Миссис Грин покупает фрукты на рынке.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning! How much are the peaches?"
      },
      {
       "who": 1,
       "t": "They're £3 ___ kilo today.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "«За килограмм» — *a kilo*."
        },
        {
         "t": "an",
         "why": "kilo начинается с согласного звука → *a kilo*, не an."
        },
        {
         "t": "for",
         "why": "По-английски «за килограмм» — *a kilo*, без for."
        }
       ]
      },
      {
       "who": 0,
       "t": "Two kilos, please. My son eats peaches three times ___ day!",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "«Три раза в день» — *three times a day*."
        },
        {
         "t": "in",
         "why": "«В день» — просто *a day*, без in."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky boy! And where's your husband today?"
      },
      {
       "who": 0,
       "t": "He's at home. He's got ___.",
       "opts": [
        {
         "t": "flu",
         "ok": true,
         "why": "Грипп — без a: *He's got flu*."
        },
        {
         "t": "a flu",
         "why": "flu — из тех болезней, перед которыми a не ставят: *He's got flu*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh dear! Take him some oranges. They're only 40p ___ orange.",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "«За апельсин» — *an orange* (гласный звук)."
        },
        {
         "t": "a",
         "why": "orange начинается с гласного звука → *an orange*."
        },
        {
         "t": "the",
         "why": "Цена «за штуку» — *an orange*, не the."
        }
       ]
      }
     ],
     "why": "£3 a kilo, three times a day, 40p an orange — a/an = «за», «в»; flu — без a.",
     "retry": {
      "names": [
       "Mrs Green",
       "Seller"
      ],
      "scene": "Миссис Грин снова на рынке через неделю.",
      "lines": [
       {
        "who": 1,
        "t": "Hello again! How's your husband?"
       },
       {
        "who": 0,
        "t": "Better, thanks. But now my daughter has got ___.",
        "opts": [
         {
          "t": "a cold",
          "ok": true,
          "why": "Простуда — с a: *a cold*."
         },
         {
          "t": "cold",
          "why": "Перед cold (простуда) ставят a: *has got a cold*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lemons are good for that. They're 30p ___.",
        "opts": [
         {
          "t": "a lemon",
          "ok": true,
          "why": "«За лимон» — *a lemon*."
         },
         {
          "t": "the lemon",
          "why": "Цена «за штуку» — *a lemon*, не the."
         },
         {
          "t": "for lemon",
          "why": "По-английски «за лимон» — *a lemon*, без for."
         }
        ]
       },
       {
        "who": 0,
        "t": "Five, please. I come here twice ___ week now!",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "«Два раза в неделю» — *twice a week*."
         },
         {
          "t": "in",
          "why": "«В неделю» — просто *a week*, без in."
         }
        ]
       },
       {
        "who": 1,
        "t": "And these grapes are only £2 ___ kilo today.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "«За килограмм» — *a kilo*."
         },
         {
          "t": "an",
          "why": "kilo начинается с согласного звука → *a kilo*, не an."
         }
        ]
       }
      ],
      "why": "a cold — простуда с a; 30p a lemon, twice a week, £2 a kilo — a = «за», «в»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Болезни: с a или без?",
   "hint": "С a: a cold, a fever, a headache. Без a: flu, pneumonia, tonsillitis.",
   "items": [
    {
     "cols": [
      "*с a*",
      "*без a*"
     ],
     "why": "a cold, a fever, a headache — с a; flu, pneumonia, tonsillitis — без a.",
     "cards": [
      {
       "t": "I've got … cold.",
       "c": 0,
       "why": "Простуда — *a cold*."
      },
      {
       "t": "She's got … fever.",
       "c": 0,
       "why": "Температура — *a fever*."
      },
      {
       "t": "Dad has got … headache.",
       "c": 0,
       "why": "Головная боль — *a headache*."
      },
      {
       "t": "Half the class has got … flu.",
       "c": 1,
       "why": "Грипп — без a: *flu*."
      },
      {
       "t": "Grandad is in hospital with … pneumonia.",
       "c": 1,
       "why": "Воспаление лёгких — без a: *pneumonia*."
      },
      {
       "t": "I can't swallow. I've got … tonsillitis.",
       "c": 1,
       "why": "Ангина — без a: *tonsillitis*."
      }
     ],
     "retry": {
      "cols": [
       "*с a*",
       "*без a*"
      ],
      "why": "a cold, a fever, a headache — с a; flu, pneumonia, tonsillitis — без a.",
      "cards": [
       {
        "t": "Sam is sneezing. He's got … cold.",
        "c": 0,
        "why": "Простуда — *a cold*."
       },
       {
        "t": "The baby has got … fever.",
        "c": 0,
        "why": "Температура — *a fever*."
       },
       {
        "t": "Turn the music down. I've got … headache.",
        "c": 0,
        "why": "Головная боль — *a headache*."
       },
       {
        "t": "Our teacher is off school with … flu.",
        "c": 1,
        "why": "Грипп — без a: *flu*."
       },
       {
        "t": "The doctor said it was … pneumonia.",
        "c": 1,
        "why": "Воспаление лёгких — без a: *pneumonia*."
       },
       {
        "t": "My sister often gets … tonsillitis.",
        "c": 1,
        "why": "Ангина — без a: *tonsillitis*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a или an",
   "say": "Напиши одно слово — a или an.",
   "hint": "«В час, в неделю, за килограмм» — a/an. Перед гласным звуком — *an* (an hour: h не читается).",
   "items": [
    {
     "q": "On the motorway Dad drives at 70 miles ___ hour.",
     "answers": [
      "an",
      "per"
     ],
     "why": "«В час» — *an hour* (можно и per hour): h не читается → an.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "В hour буква h не читается, звук гласный → *an hour*."
      },
      {
       "a": [
        "in"
       ],
       "why": "«В час» — *an hour*, без in."
      }
     ],
     "other": "Нужен артикль перед hour.",
     "retry": {
      "q": "A tortoise walks at about 0.3 km ___ hour.",
      "answers": [
       "an",
       "per"
      ],
      "why": "«В час» — *an hour* (можно и per hour): h не читается → an.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "В hour буква h не читается, звук гласный → *an hour*."
       },
       {
        "a": [
         "in"
        ],
        "why": "«В час» — *an hour*, без in."
       }
      ],
      "other": "Нужен артикль перед hour."
     }
    },
    {
     "q": "We have English lessons three times ___ week.",
     "answers": [
      "a",
      "per"
     ],
     "why": "«Три раза в неделю» — *three times a week*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "week начинается с согласного звука → *a week*."
      },
      {
       "a": [
        "in",
        "the"
       ],
       "why": "Как часто — *a week*: three times a week."
      }
     ],
     "other": "Нужен артикль перед week.",
     "retry": {
      "q": "The Smiths eat out twice ___ month.",
      "answers": [
       "a",
       "per"
      ],
      "why": "«Два раза в месяц» — *twice a month*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "month начинается с согласного звука → *a month*."
       },
       {
        "a": [
         "in",
         "the"
        ],
        "why": "Как часто — *a month*: twice a month."
       }
      ],
      "other": "Нужен артикль перед month."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "«В день, за килограмм, в час» — a/an без in и for. a cold, a fever, a headache — с a; flu, pneumonia, tonsillitis — без.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "a/an = «в», «за»: twice a week, £2 a kilo, 60 km an hour. a cold, но flu.",
     "rows": [
      {
       "s": "Potatoes are 90p a kilo.",
       "ok": true,
       "why": "«За килограмм» — *a kilo*. Всё верно.",
       "brief": "a kilo = за килограмм."
      },
      {
       "s": "I've got a terrible headache.",
       "ok": true,
       "why": "Головная боль — *a headache*. Всё верно.",
       "brief": "a headache — с a."
      },
      {
       "s": "Mia has got a tonsillitis.",
       "ok": false,
       "why": "tonsillitis — без a: *Mia has got tonsillitis.*",
       "brief": "tonsillitis — без a."
      },
      {
       "s": "I feed my cat two times in a day.",
       "ok": false,
       "why": "«В день» — *a day*, без in: *twice a day* (two times a day).",
       "brief": "Нужно twice a day."
      },
      {
       "s": "Light travels at 300,000 km a second.",
       "ok": true,
       "why": "«В секунду» — *a second*. Всё верно.",
       "brief": "a second = в секунду."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "a/an = «в», «за»: once a week, £3 a kilo, 60 km an hour. a cold, но flu.",
      "rows": [
       {
        "s": "Milk is £1 a bottle here.",
        "ok": true,
        "why": "«За бутылку» — *a bottle*. Всё верно.",
        "brief": "a bottle = за бутылку."
       },
       {
        "s": "He's got pneumonia.",
        "ok": true,
        "why": "pneumonia — без a. Всё верно.",
        "brief": "pneumonia — без a."
       },
       {
        "s": "Lily can't come. She's got fever.",
        "ok": false,
        "why": "Температура — с a: *She's got a fever.*",
        "brief": "Нужно a fever."
       },
       {
        "s": "The car was going at 120 km a hour.",
        "ok": false,
        "why": "В hour h не читается → *an hour*.",
        "brief": "Нужно an hour."
       },
       {
        "s": "We visit Grandma once a month.",
        "ok": true,
        "why": "«Раз в месяц» — *once a month*. Всё верно.",
        "brief": "once a month."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "«За килограмм, в неделю» — *a*; перед hour — *an*; a cold, a fever, a headache — с a.",
   "items": [
    {
     "s": "Bananas cost £1 an kilo at the market.",
     "bad": 3,
     "fix": [
      "a"
     ],
     "why": "«За килограмм» — *a kilo*: kilo начинается с согласного звука.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "Цена «за килограмм» — *a kilo*."
      }
     ],
     "pick": {
      "6": "*the market* — верно: понятно, о каком рынке речь."
     },
     "retry": {
      "s": "I have piano lessons twice the week.",
      "bad": 5,
      "fix": [
       "a"
      ],
      "why": "«Два раза в неделю» — *twice a week*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "week начинается с согласного звука → *a week*."
       }
      ],
      "pick": {
       "4": "*twice* — верно: «два раза»."
      }
     }
    },
    {
     "s": "The new train can go at 300 km a hour.",
     "bad": 8,
     "fix": [
      "an"
     ],
     "why": "В hour h не читается, звук гласный → *an hour*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "«В час» — *an hour*, не the."
      }
     ],
     "pick": {
      "0": "*The new train* — верно: речь о конкретном новом поезде."
     },
     "retry": {
      "s": "Grandad's old car can only go at 60 km a hour.",
      "bad": 9,
      "fix": [
       "an"
      ],
      "why": "В hour h не читается, звук гласный → *an hour*.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "«В час» — *an hour*, не the."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "a cold, a fever, a headache — с a. flu — без a. «Раз в неделю» — once a week, без in.",
   "items": [
    {
     "q": "Три фразы написаны правильно, одна — с ошибкой. Какая?",
     "why": "a cold, a headache, a fever — правильно. flu — без a.",
     "cards": [
      {
       "t": "I've got a flu.",
       "ok": true,
       "why": "flu — без a: *I've got flu.* Это лишнее."
      },
      {
       "t": "I've got a cold.",
       "why": "Простуда — *a cold*. Правильно."
      },
      {
       "t": "I've got a headache.",
       "why": "Головная боль — *a headache*. Правильно."
      },
      {
       "t": "I've got a fever.",
       "why": "Температура — *a fever*. Правильно."
      }
     ],
     "retry": {
      "q": "Три фразы написаны правильно, одна — с ошибкой. Какая?",
      "why": "«Раз в неделю» — once a week, без in. twice a month, three times a day, once a year — правильно.",
      "cards": [
       {
        "t": "once in a week",
        "ok": true,
        "why": "«Раз в неделю» — *once a week*, без in. Это лишнее."
       },
       {
        "t": "twice a month",
        "why": "«Два раза в месяц» — правильно."
       },
       {
        "t": "three times a day",
        "why": "«Три раза в день» — правильно."
       },
       {
        "t": "once a year",
        "why": "«Раз в год» — правильно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "«В неделю, в день» — просто *a week, a day*, без in.",
   "items": [
    {
     "ru": "Я хожу плавать три раза в неделю.",
     "words": [
      "I",
      "go",
      "swimming",
      "three",
      "times",
      "a",
      "week"
     ],
     "extra": [
      "in"
     ],
     "answer": "I go swimming three times a week.",
     "why": "«Три раза в неделю» — *three times a week*.",
     "extraWhy": {
      "in": "«В неделю» — просто *a week*, без in."
     },
     "retry": {
      "ru": "Мы покупаем молоко два раза в неделю.",
      "words": [
       "We",
       "buy",
       "milk",
       "twice",
       "a",
       "week"
      ],
      "extra": [
       "in"
      ],
      "answer": "We buy milk twice a week.",
      "why": "«Два раза в неделю» — *twice a week*.",
      "extraWhy": {
       "in": "«В неделю» — просто *a week*, без in."
      },
      "alt": [
       "Twice a week we buy milk."
      ]
     },
     "alt": [
      "Three times a week I go swimming."
     ]
    },
    {
     "ru": "Мандарины стоят два фунта за килограмм.",
     "words": [
      "Tangerines",
      "are",
      "£2",
      "a",
      "kilo"
     ],
     "extra": [
      "for"
     ],
     "answer": "Tangerines are £2 a kilo.",
     "why": "«За килограмм» — *a kilo*.",
     "extraWhy": {
      "for": "По-русски «за килограмм», но по-английски — *a kilo*, без for."
     },
     "retry": {
      "ru": "Сок стоит один фунт за бутылку.",
      "words": [
       "Juice",
       "is",
       "£1",
       "a",
       "bottle"
      ],
      "extra": [
       "for"
      ],
      "answer": "Juice is £1 a bottle.",
      "why": "«За бутылку» — *a bottle*.",
      "extraWhy": {
       "for": "По-русски «за бутылку», но по-английски — *a bottle*, без for."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи проще",
   "say": "Перепиши предложение: вместо per поставь a или an.",
   "hint": "per = a/an: per kilo → *a kilo*, per hour → *an hour* (h не читается).",
   "items": [
    {
     "src": "Cherries are £5 per kilo.",
     "task": "Замени per на a/an.",
     "answers": [
      "Cherries are £5 a kilo."
     ],
     "why": "per kilo = *a kilo*.",
     "wrong": [
      {
       "a": [
        "Cherries are £5 an kilo."
       ],
       "why": "kilo начинается с согласного звука → *a kilo*."
      },
      {
       "a": [
        "Cherries are £5 the kilo."
       ],
       "why": "Цена «за килограмм» — *a kilo*, не the."
      }
     ],
     "other": "Нужно: Cherries are £5 + a/an + kilo.",
     "retry": {
      "src": "Tickets are £8 per person.",
      "task": "Замени per на a/an.",
      "answers": [
       "Tickets are £8 a person."
      ],
      "why": "per person = *a person*.",
      "wrong": [
       {
        "a": [
         "Tickets are £8 an person."
        ],
        "why": "person начинается с согласного звука → *a person*."
       },
       {
        "a": [
         "Tickets are £8 the person.",
         "Tickets are £8 for person."
        ],
        "why": "«За человека» — *a person*."
       }
      ],
      "other": "Нужно: Tickets are £8 + a + person."
     }
    },
    {
     "src": "The plane flies at 800 km per hour.",
     "task": "Замени per на a/an.",
     "answers": [
      "The plane flies at 800 km an hour."
     ],
     "why": "per hour = *an hour* (h не читается).",
     "wrong": [
      {
       "a": [
        "The plane flies at 800 km a hour."
       ],
       "why": "В hour h не читается → *an hour*."
      }
     ],
     "other": "Нужно: The plane flies at 800 km + an + hour.",
     "retry": {
      "src": "My grandma walks 5 km per day.",
      "task": "Замени per на a/an.",
      "answers": [
       "My grandma walks 5 km a day."
      ],
      "why": "per day = *a day*.",
      "wrong": [
       {
        "a": [
         "My grandma walks 5 km an day."
        ],
        "why": "day начинается с согласного звука → *a day*."
       },
       {
        "a": [
         "My grandma walks 5 km in a day."
        ],
        "why": "«В день» — просто *a day*, без in."
       }
      ],
      "other": "Нужно: My grandma walks 5 km + a + day."
     }
    }
   ]
  }
 ]
};
