/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-articles-a-zero",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Articles (a/an/the/zero)",
 "title": "a / an и без артикля: один или вообще",
 "video": "10+/10+/13+/Articles review + travel and holidays/17.08 Articles review + travel and holidays.mp4",
 "memo": {
  "rule": "{b:a / an} — когда предмет *один* и о нём говорят *впервые* («какой-то, один»). *Без артикля* — когда говорим о вещах *вообще*: во множественном числе и с неисчисляемыми (water, weather, luggage).",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:a / an}",
     "один предмет,\nупоминаем впервые",
     "We stayed in {b:a} small hotel.\nМы жили в небольшой гостинице."
    ],
    [
     "{b:a / an}",
     "= «один»",
     "We spent {b:a} week in Spain.\nМы провели неделю в Испании."
    ],
    [
     "без\nартикля",
     "много — *вообще*",
     "{g:Tourists} love {g:souvenirs}.\nТуристы любят сувениры."
    ],
    [
     "без\nартикля",
     "неисчисляемое —\n*вообще*",
     "I love {g:fresh air}.\nЯ люблю свежий воздух."
    ]
   ]
  },
  "tables": [
   {
    "title": "a или an?",
    "head": [
     "",
     "Перед чем",
     "Пример"
    ],
    "rows": [
     [
      "{b:a}",
      "согласный *звук*",
      "{b:a} tent, {b:a} hotel\nпалатка, гостиница"
     ],
     [
      "{b:an}",
      "гласный *звук*",
      "{b:an} island, {b:an} hour\nостров, час"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I love the beaches.",
    "good": "I love beaches.",
    "why": "О пляжах вообще — без артикля."
   },
   {
    "bad": "We bought souvenir.",
    "good": "We bought a souvenir.",
    "why": "Один предмет, впервые — нужен *a*."
   },
   {
    "bad": "We had a terrible weather.",
    "good": "We had terrible weather.",
    "why": "weather не считается — с ним a не бывает."
   }
  ],
  "remember": "{b:a / an} — только с *одним* предметом, который можно посчитать. Много *вообще* или неисчисляемое *вообще* — {g:без артикля}.",
  "note": "Неисчисляемые (без a/an): water, money, luggage, weather, information, advice, food, sand. Если о предмете уже говорили, дальше — the: We stayed in a hotel. The hotel was near the sea.",
  "examples": [
   {
    "en": "Last summer we went on a cruise.",
    "ru": "Прошлым летом мы ездили в круиз."
   },
   {
    "en": "We waited for an hour at the airport.",
    "ru": "Мы прождали в аэропорту час."
   },
   {
    "en": "Campsites are usually cheaper than hotels.",
    "ru": "Кемпинги обычно дешевле гостиниц."
   },
   {
    "en": "Always take sun cream and water to the beach.",
    "ru": "Всегда бери на пляж солнцезащитный крем и воду."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что нужно на месте пропуска?",
   "hint": "Один предмет, впервые или «один» — *a / an* (an — перед гласным звуком). Много вообще или неисчисляемое — без артикля.",
   "items": [
    {
     "q": "Last summer we stayed in ___ old castle in Scotland.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "Один замок, говорим впервые — a/an. Перед гласным звуком (old) — *an*."
      },
      {
       "t": "a",
       "why": "Перед гласным звуком (old) — *an*: an old castle."
      },
      {
       "t": "без артикля",
       "fill": "",
       "why": "Замок один и его можно посчитать — без артикля нельзя: *an old castle*."
      }
     ],
     "retry": {
      "q": "We waited for ___ hour at the station.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Один час — a/an. В hour h не читается, слово начинается с гласного звука — *an*."
       },
       {
        "t": "a",
        "why": "hour звучит [ˈaʊə] — с гласного звука, поэтому *an*: an hour."
       },
       {
        "t": "без артикля",
        "fill": "",
        "why": "Час один и его можно посчитать — без артикля нельзя: *an hour*."
       }
      ]
     }
    },
    {
     "q": "___ campsites are usually cheaper than hotels.",
     "opts": [
      {
       "t": "без артикля",
       "fill": "",
       "ok": true,
       "why": "О кемпингах вообще, во множественном числе — без артикля: *Campsites are…*"
      },
      {
       "t": "The",
       "why": "Говорим о кемпингах вообще, а не о каких-то определённых — без the."
      },
      {
       "t": "A",
       "why": "campsites — много. a/an ставят только перед одним предметом."
      }
     ],
     "retry": {
      "q": "___ tourists often buy souvenirs.",
      "opts": [
       {
        "t": "без артикля",
        "fill": "",
        "ok": true,
        "why": "О туристах вообще, во множественном числе — без артикля: *Tourists often buy…*"
       },
       {
        "t": "The",
        "why": "Говорим о туристах вообще, а не о каких-то определённых — без the."
       },
       {
        "t": "A",
        "why": "tourists — много. a/an ставят только перед одним предметом."
       }
      ]
     }
    },
    {
     "q": "I always take ___ sun cream on holiday.",
     "opts": [
      {
       "t": "без артикля",
       "fill": "",
       "ok": true,
       "why": "sun cream не считается (неисчисляемое) и речь о нём вообще — без артикля."
      },
      {
       "t": "a",
       "why": "sun cream — неисчисляемое, с a не бывает."
      },
      {
       "t": "the",
       "why": "Речь не о каком-то определённом креме, а о креме вообще — без артикля."
      }
     ],
     "retry": {
      "q": "We had ___ terrible weather in Wales.",
      "opts": [
       {
        "t": "без артикля",
        "fill": "",
        "ok": true,
        "why": "weather — неисчисляемое: *terrible weather*, без артикля."
       },
       {
        "t": "a",
        "why": "weather — неисчисляемое, с a не бывает: terrible weather."
       },
       {
        "t": "an",
        "why": "weather — неисчисляемое, с a/an не бывает: terrible weather."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно ли сказать с a / an?",
   "say": "Какие слова можно поставить после a / an, а какие — нет?",
   "hint": "a / an — только с тем, что можно посчитать по одному: один чемодан, одна палатка. Неисчисляемое (вода, багаж, погода) — без a / an.",
   "items": [
    {
     "cols": [
      "Можно: a / an + слово",
      "Нельзя: без a / an"
     ],
     "cards": [
      {
       "t": "suitcase",
       "c": 0,
       "why": "Чемодан можно посчитать: *a suitcase*."
      },
      {
       "t": "tent",
       "c": 0,
       "why": "Палатку можно посчитать: *a tent*."
      },
      {
       "t": "island",
       "c": 0,
       "why": "Остров можно посчитать: *an island*."
      },
      {
       "t": "luggage",
       "c": 1,
       "why": "luggage (багаж) — неисчисляемое: a luggage не говорят."
      },
      {
       "t": "weather",
       "c": 1,
       "why": "weather — неисчисляемое: a weather не говорят."
      },
      {
       "t": "money",
       "c": 1,
       "why": "money — неисчисляемое: a money не говорят."
      }
     ],
     "why": "a / an — только перед одним предметом, который можно посчитать. luggage, weather, money — неисчисляемые.",
     "retry": {
      "cols": [
       "Можно: a / an + слово",
       "Нельзя: без a / an"
      ],
      "cards": [
       {
        "t": "ticket",
        "c": 0,
        "why": "Билет можно посчитать: *a ticket*."
       },
       {
        "t": "passport",
        "c": 0,
        "why": "Паспорт можно посчитать: *a passport*."
       },
       {
        "t": "airport",
        "c": 0,
        "why": "Аэропорт можно посчитать: *an airport*."
       },
       {
        "t": "information",
        "c": 1,
        "why": "information — неисчисляемое: an information не говорят."
       },
       {
        "t": "advice",
        "c": 1,
        "why": "advice (совет) — неисчисляемое: an advice не говорят."
       },
       {
        "t": "sand",
        "c": 1,
        "why": "sand (песок) — неисчисляемое: a sand не говорят."
       }
      ],
      "why": "a / an — только перед одним предметом, который можно посчитать. information, advice, sand — неисчисляемые."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Нужен ли артикль?",
   "say": "Впиши слова из скобок — с a / an или без артикля.",
   "hint": "Один, впервые — *a / an*. Много вообще, неисчисляемое — без артикля.",
   "items": [
    {
     "q": "We went on ___ (amazing boat trip) to the islands.",
     "answers": [
      "an amazing boat trip"
     ],
     "why": "Одна поездка, впервые — a/an. Перед гласным звуком (amazing) — *an*.",
     "wrong": [
      {
       "a": [
        "a amazing boat trip"
       ],
       "why": "Перед гласным звуком (amazing) — *an*."
      },
      {
       "a": [
        "amazing boat trip"
       ],
       "why": "Поездка одна, её можно посчитать — нужен *an*."
      },
      {
       "a": [
        "the amazing boat trip"
       ],
       "why": "О поездке говорим впервые — *an*, а не the."
      }
     ],
     "other": "Впиши слова из скобок — подумай, нужен ли a / an.",
     "retry": {
      "q": "We saw ___ (elephant) on our safari.",
      "answers": [
       "an elephant"
      ],
      "why": "Один слон, впервые — a/an. Перед гласным звуком — *an*.",
      "wrong": [
       {
        "a": [
         "a elephant"
        ],
        "why": "Перед гласным звуком (elephant) — *an*."
       },
       {
        "a": [
         "elephant"
        ],
        "why": "Слон один, его можно посчитать — нужен *an*."
       },
       {
        "a": [
         "the elephant"
        ],
        "why": "О слоне говорим впервые — *an*, а не the."
       }
      ],
      "other": "Впиши слова из скобок — подумай, нужен ли a / an."
     }
    },
    {
     "q": "___ (hostels) are popular with young travellers.",
     "answers": [
      "Hostels"
     ],
     "why": "О хостелах вообще, во множественном числе — без артикля.",
     "wrong": [
      {
       "a": [
        "The hostels"
       ],
       "why": "Говорим о хостелах вообще — без the."
      },
      {
       "a": [
        "A hostels",
        "An hostels"
       ],
       "why": "hostels — много. a/an — только перед одним предметом."
      }
     ],
     "other": "Впиши слова из скобок — подумай, нужен ли a / an.",
     "retry": {
      "q": "___ (backpackers) usually travel light.",
      "answers": [
       "Backpackers"
      ],
      "why": "О туристах с рюкзаками вообще, во множественном числе — без артикля.",
      "wrong": [
       {
        "a": [
         "The backpackers"
        ],
        "why": "Говорим о них вообще — без the."
       },
       {
        "a": [
         "A backpackers"
        ],
        "why": "backpackers — много. a — только перед одним предметом."
       }
      ],
      "other": "Впиши слова из скобок — подумай, нужен ли a / an."
     }
    },
    {
     "q": "I bought ___ (guidebook) about Rome.",
     "answers": [
      "a guidebook"
     ],
     "why": "Один путеводитель, впервые — *a*.",
     "wrong": [
      {
       "a": [
        "guidebook"
       ],
       "why": "Путеводитель один, его можно посчитать — нужен *a*."
      },
      {
       "a": [
        "an guidebook"
       ],
       "why": "Перед согласным звуком (g) — *a*."
      },
      {
       "a": [
        "the guidebook"
       ],
       "why": "О путеводителе говорим впервые — *a*, а не the."
      }
     ],
     "other": "Впиши слова из скобок — подумай, нужен ли a / an.",
     "retry": {
      "q": "Dad hired ___ (car) at the airport.",
      "answers": [
       "a car"
      ],
      "why": "Одна машина, впервые — *a*.",
      "wrong": [
       {
        "a": [
         "car"
        ],
        "why": "Машина одна, её можно посчитать — нужен *a*."
       },
       {
        "a": [
         "an car"
        ],
        "why": "Перед согласным звуком (c) — *a*."
       },
       {
        "a": [
         "the car"
        ],
        "why": "О машине говорим впервые — *a*, а не the."
       }
      ],
      "other": "Впиши слова из скобок — подумай, нужен ли a / an."
     }
    },
    {
     "q": "We need ___ (information) about trains to Paris.",
     "answers": [
      "information"
     ],
     "why": "information — неисчисляемое: без артикля.",
     "wrong": [
      {
       "a": [
        "an information",
        "a information"
       ],
       "why": "information — неисчисляемое, с a/an не бывает."
      },
      {
       "a": [
        "informations"
       ],
       "why": "У information нет множественного числа."
      },
      {
       "a": [
        "the information"
       ],
       "why": "Речь не о какой-то определённой информации — без артикля."
      }
     ],
     "other": "Впиши слова из скобок — подумай, нужен ли a / an.",
     "retry": {
      "q": "___ (fresh fruit) is cheap in Greece.",
      "answers": [
       "Fresh fruit"
      ],
      "why": "О фруктах вообще, fruit здесь неисчисляемое — без артикля.",
      "wrong": [
       {
        "a": [
         "A fresh fruit"
        ],
        "why": "Говорим о фруктах вообще (is cheap) — без a."
       },
       {
        "a": [
         "The fresh fruit"
        ],
        "why": "Говорим о фруктах вообще — без the."
       }
      ],
      "other": "Впиши слова из скобок — подумай, нужен ли a / an."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошёл отпуск?",
   "hint": "Один, впервые — *a / an*. Много вообще, неисчисляемое — без артикля.",
   "items": [
    {
     "names": [
      "Emma",
      "Josh"
     ],
     "scene": "Эмма вернулась из Греции и рассказывает Джошу об отпуске.",
     "lines": [
      {
       "who": 1,
       "t": "How was your holiday in Greece, Emma?"
      },
      {
       "who": 0,
       "t": "Great! We stayed in ___ small hotel near the beach.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Одна гостиница, говорим о ней впервые — *a*."
        },
        {
         "t": "the",
         "why": "Джош ещё не знает об этой гостинице — говорим впервые: *a*."
        },
        {
         "t": "—",
         "why": "Гостиница одна, её можно посчитать — без артикля нельзя: *a small hotel*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you like the food there?"
      },
      {
       "who": 0,
       "t": "Yes! I love ___ Greek salads.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "О салатах вообще, во множественном числе — без артикля."
        },
        {
         "t": "a",
         "why": "salads — много. a — только перед одним предметом."
        },
        {
         "t": "the",
         "why": "Эмма говорит о салатах вообще — без the."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you buy anything?"
      },
      {
       "who": 0,
       "t": "Just ___ T-shirt for my brother.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Одна футболка, впервые — *a*."
        },
        {
         "t": "an",
         "why": "T-shirt начинается с согласного звука — *a*."
        },
        {
         "t": "—",
         "why": "Футболка одна, её можно посчитать — нужен *a*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! I stayed at home. ___ holidays abroad are so expensive!",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "О поездках за границу вообще, во множественном числе — без артикля."
        },
        {
         "t": "The",
         "why": "Джош говорит об отпусках вообще — без the."
        },
        {
         "t": "A",
         "why": "holidays — много. a — только перед одним предметом."
        }
       ]
      }
     ],
     "why": "a / an — один, впервые; без артикля — много вообще или неисчисляемое.",
     "retry": {
      "names": [
       "Lily",
       "Ben"
      ],
      "scene": "Лили рассказывает Бену, как ездила с семьёй в поход.",
      "lines": [
       {
        "who": 1,
        "t": "Where did you go at the weekend, Lily?"
       },
       {
        "who": 0,
        "t": "We went camping! We slept in ___ tent by a lake.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "Одна палатка, говорим впервые — *a*."
         },
         {
          "t": "the",
          "why": "Бен ещё не знает об этой палатке — говорим впервые: *a*."
         },
         {
          "t": "—",
          "why": "Палатка одна, её можно посчитать — без артикля нельзя: *a tent*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Was it cold?"
       },
       {
        "who": 0,
        "t": "A bit, but we had ___ lovely weather.",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "weather — неисчисляемое: *lovely weather*, без артикля."
         },
         {
          "t": "a",
          "why": "weather — неисчисляемое, с a не бывает."
         },
         {
          "t": "the",
          "why": "Речь о погоде вообще в те дни — просто *lovely weather*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you see any animals?"
       },
       {
        "who": 0,
        "t": "Yes, ___ owl! It sat on a tree all night.",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "Одна сова, впервые — a/an. Перед гласным звуком (owl) — *an*."
         },
         {
          "t": "a",
          "why": "owl начинается с гласного звука — *an*."
         },
         {
          "t": "—",
          "why": "Сова одна, её можно посчитать — нужен *an*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! I love camping. ___ hotels are boring!",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "О гостиницах вообще, во множественном числе — без артикля."
         },
         {
          "t": "The",
          "why": "Бен говорит о гостиницах вообще — без the."
         },
         {
          "t": "A",
          "why": "hotels — много. a — только перед одним предметом."
         }
        ]
       }
      ],
      "why": "a / an — один, впервые; без артикля — много вообще или неисчисляемое."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "О чём говорят вообще?",
   "hint": "Ищи существительные без a / an: во множественном числе или неисчисляемые, о которых говорят вообще.",
   "items": [
    {
     "task": "Нажми на все существительные, перед которыми нет артикля, потому что о них говорят вообще.",
     "text": "I love beaches and sunshine. Last summer I went to an island in Greece. I stayed in a tiny wooden house. Islands are perfect for holidays!",
     "ok": [
      2,
      4,
      21,
      25
     ],
     "notes": {
      "2": "beaches — о пляжах вообще, мн. ч. — без артикля.",
      "4": "sunshine — неисчисляемое, вообще — без артикля.",
      "11": "island — с an: один остров, говорим впервые.",
      "20": "house — с a: один дом, говорим впервые.",
      "21": "Islands — об островах вообще, мн. ч. — без артикля.",
      "25": "holidays — об отпуске вообще, мн. ч. — без артикля."
     },
     "why": "Без артикля — beaches, sunshine, islands, holidays: о них говорят вообще. island и house — с a / an: один предмет, впервые.",
     "retry": {
      "task": "Нажми на все существительные, перед которыми нет артикля, потому что о них говорят вообще.",
      "text": "My dad hates airports and queues. Last month he lost a suitcase on a trip. Now he only takes a small backpack. He says luggage is just trouble!",
      "ok": [
       3,
       5,
       24,
       27
      ],
      "notes": {
       "3": "airports — об аэропортах вообще, мн. ч. — без артикля.",
       "5": "queues — об очередях вообще, мн. ч. — без артикля.",
       "11": "suitcase — с a: один чемодан, впервые.",
       "14": "trip — с a: одна поездка.",
       "21": "backpack — с a: один рюкзак.",
       "24": "luggage — неисчисляемое, вообще — без артикля.",
       "27": "trouble — здесь неисчисляемое, вообще — без артикля."
      },
      "why": "Без артикля — airports, queues, luggage, trouble: о них говорят вообще. suitcase, trip, backpack — с a: один предмет."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно два слова).",
   "hint": "an — перед гласным звуком, a — перед согласным. Один предмет, который можно посчитать, без a / an не бывает.",
   "items": [
    {
     "s": "On our trip we met a interesting guide.",
     "bad": 5,
     "fix": [
      "an"
     ],
     "why": "Перед гласным звуком (interesting) — *an*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "О гиде говорим впервые — a/an, а перед гласным звуком *an*."
      }
     ],
     "pick": {
      "2": "our trip — верно: «наша поездка».",
      "7": "guide — верно: один гид."
     },
     "retry": {
      "s": "We visited a old castle near the sea.",
      "bad": 2,
      "fix": [
       "an"
      ],
      "why": "Перед гласным звуком (old) — *an*.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "О замке говорим впервые — a/an, а перед гласным звуком *an*."
       }
      ],
      "pick": {
       "4": "castle — верно: один замок.",
       "1": "visited — верно."
      }
     }
    },
    {
     "s": "I want to buy postcard for my grandma.",
     "bad": 4,
     "fix": [
      "a postcard"
     ],
     "why": "Одна открытка, которую можно посчитать, — без a нельзя: *a postcard*.",
     "wrong": [
      {
       "a": [
        "postcards"
       ],
       "why": "Можно и так сказать, но тогда это много открыток. Здесь одна — *a postcard*."
      },
      {
       "a": [
        "an postcard"
       ],
       "why": "Перед согласным звуком — *a*: a postcard."
      }
     ],
     "pick": {
      "3": "buy — верно.",
      "7": "my grandma — верно: артикль не нужен, есть my."
     },
     "retry": {
      "s": "Mum found wallet on the beach.",
      "bad": 2,
      "fix": [
       "a wallet"
      ],
      "why": "Один кошелёк, который можно посчитать, — без a нельзя: *a wallet*.",
      "wrong": [
       {
        "a": [
         "an wallet"
        ],
        "why": "Перед согласным звуком — *a*: a wallet."
       }
      ],
      "pick": {
       "1": "found — верно.",
       "5": "the beach — верно: пляж, на котором они были."
      }
     }
    },
    {
     "s": "We waited for a hour at the bus stop.",
     "bad": 3,
     "fix": [
      "an"
     ],
     "why": "В hour h не читается — слово начинается с гласного звука: *an hour*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "Здесь a/an = «один»: один час — *an hour*."
      }
     ],
     "pick": {
      "1": "waited — верно.",
      "8": "bus stop — верно."
     },
     "retry": {
      "s": "We stayed in Rome for an week.",
      "bad": 5,
      "fix": [
       "a"
      ],
      "why": "week начинается с согласного звука: *a week* — «одну неделю».",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "Здесь a = «один»: одну неделю — *a week*."
       }
      ],
      "pick": {
       "1": "stayed — верно.",
       "3": "Rome — верно: перед названием города артикль не нужен."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Реши, правильно ли стоят артикли.",
   "hint": "О вещах вообще (мн. ч.) — без the. Неисчисляемое — без a. Один предмет впервые — a / an.",
   "items": [
    {
     "q": "Правильно ли стоят артикли?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We went on a cruise last summer.",
       "ok": true,
       "why": "Один круиз, впервые — *a cruise*. Верно.",
       "brief": "a cruise — верно."
      },
      {
       "s": "The holidays are always too short!",
       "ok": false,
       "why": "Об отпусках вообще — без the: *Holidays are always too short!*",
       "brief": "Вообще — без the."
      },
      {
       "s": "We had a lovely weather in Italy.",
       "ok": false,
       "why": "weather — неисчисляемое: *We had lovely weather.*",
       "brief": "weather — без a."
      },
      {
       "s": "My sister wants to buy an umbrella.",
       "ok": true,
       "why": "Один зонт, впервые; перед гласным звуком — *an umbrella*. Верно.",
       "brief": "an umbrella — верно."
      },
      {
       "s": "Tourists love taking photos.",
       "ok": true,
       "why": "О туристах и фото вообще, мн. ч. — без артикля. Верно.",
       "brief": "Вообще — без артикля."
      }
     ],
     "why": "a / an — один, впервые; без артикля — много вообще или неисчисляемое.",
     "retry": {
      "q": "Правильно ли стоят артикли?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Dad booked a flight to Rome.",
        "ok": true,
        "why": "Один рейс, впервые — *a flight*. Верно.",
        "brief": "a flight — верно."
       },
       {
        "s": "I don't like the long flights.",
        "ok": false,
        "why": "О долгих перелётах вообще — без the: *I don't like long flights.*",
        "brief": "Вообще — без the."
       },
       {
        "s": "We need an information about the museum.",
        "ok": false,
        "why": "information — неисчисляемое: *We need information…*",
        "brief": "information — без an."
       },
       {
        "s": "We found a nice campsite.",
        "ok": true,
        "why": "Один кемпинг, впервые — *a nice campsite*. Верно.",
        "brief": "a campsite — верно."
       },
       {
        "s": "Souvenirs are often expensive.",
        "ok": true,
        "why": "О сувенирах вообще, мн. ч. — без артикля. Верно.",
        "brief": "Вообще — без артикля."
       }
      ],
      "why": "a / an — один, впервые; без артикля — много вообще или неисчисляемое."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "a / an — только с тем, что можно посчитать по одному.",
   "items": [
    {
     "q": "Четыре слова можно поставить после a / an. Одно — нельзя. Найди его.",
     "cards": [
      {
       "t": "suitcase",
       "why": "Подходит: a suitcase — один чемодан."
      },
      {
       "t": "island",
       "why": "Подходит: an island — один остров."
      },
      {
       "t": "tent",
       "why": "Подходит: a tent — одна палатка."
      },
      {
       "t": "luggage",
       "ok": true,
       "why": "Лишнее: luggage (багаж) — неисчисляемое, *a luggage* не говорят."
      },
      {
       "t": "map",
       "why": "Подходит: a map — одна карта."
      }
     ],
     "why": "luggage — неисчисляемое: без a / an.",
     "retry": {
      "q": "Четыре слова можно поставить после a / an. Одно — нельзя. Найди его.",
      "cards": [
       {
        "t": "advice",
        "ok": true,
        "why": "Лишнее: advice (совет) — неисчисляемое, *an advice* не говорят."
       },
       {
        "t": "guidebook",
        "why": "Подходит: a guidebook — один путеводитель."
       },
       {
        "t": "airport",
        "why": "Подходит: an airport — один аэропорт."
       },
       {
        "t": "ticket",
        "why": "Подходит: a ticket — один билет."
       },
       {
        "t": "camera",
        "why": "Подходит: a camera — один фотоаппарат."
       }
      ],
      "why": "advice — неисчисляемое: без a / an."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Один предмет, впервые — a / an. О вещах вообще и с неисчисляемыми — без артикля.",
   "items": [
    {
     "ru": "Мы забронировали номер с видом на море.",
     "words": [
      "we",
      "booked",
      "a",
      "room",
      "with",
      "a",
      "sea",
      "view"
     ],
     "extra": [
      "the"
     ],
     "answer": "We booked a room with a sea view.",
     "why": "Номер один, говорим о нём впервые — *a room*; вид — *a sea view*.",
     "extraWhy": {
      "the": "О номере говорим впервые — a room, the не нужен."
     },
     "other": "We booked + a room + with a sea view.",
     "retry": {
      "ru": "Мы взяли напрокат велосипед на день.",
      "words": [
       "we",
       "hired",
       "a",
       "bike",
       "for",
       "a",
       "day"
      ],
      "extra": [
       "the"
      ],
      "answer": "We hired a bike for a day.",
      "why": "Велосипед один, впервые — *a bike*; a day — «один день».",
      "extraWhy": {
       "the": "О велосипеде говорим впервые — a bike, the не нужен."
      },
      "other": "We hired + a bike + for a day."
     }
    },
    {
     "ru": "Туристы обычно любят солнечную погоду.",
     "words": [
      "tourists",
      "usually",
      "love",
      "sunny",
      "weather"
     ],
     "extra": [
      "a"
     ],
     "answer": "Tourists usually love sunny weather.",
     "why": "О туристах вообще — без артикля; weather — неисчисляемое.",
     "extraWhy": {
      "a": "weather — неисчисляемое, a не нужен; tourists — много, тоже без a."
     },
     "other": "Tourists + usually + love + что.",
     "retry": {
      "ru": "Подростки обожают летние каникулы.",
      "words": [
       "teenagers",
       "love",
       "summer",
       "holidays"
      ],
      "extra": [
       "the"
      ],
      "answer": "Teenagers love summer holidays.",
      "why": "О подростках и каникулах вообще, мн. ч. — без артикля.",
      "extraWhy": {
       "the": "Говорим о каникулах вообще — без the."
      },
      "other": "Teenagers + love + что."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему так?",
   "say": "Соедини предложение и объяснение: почему здесь a / an или нет артикля.",
   "hint": "a / an — один предмет впервые или «один». Без артикля — много вообще или неисчисляемое вообще.",
   "items": [
    {
     "pairs": [
      {
       "l": "We stayed in a tent.",
       "r": "один предмет, впервые",
       "why": "*a tent* — одна палатка, о ней говорим впервые."
      },
      {
       "l": "We spent a week there.",
       "r": "a = «один»",
       "why": "*a week* — одну неделю."
      },
      {
       "l": "Souvenirs are expensive.",
       "r": "много — вообще",
       "why": "*Souvenirs* — о сувенирах вообще, мн. ч. — без артикля."
      },
      {
       "l": "Water is important on hot days.",
       "r": "неисчисляемое — вообще",
       "why": "*Water* — неисчисляемое, о воде вообще — без артикля."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We saw a dolphin.",
        "r": "один предмет, впервые",
        "why": "*a dolphin* — один дельфин, о нём говорим впервые."
       },
       {
        "l": "I stayed there for a month.",
        "r": "a = «один»",
        "why": "*a month* — один месяц."
       },
       {
        "l": "Hotels are expensive in summer.",
        "r": "много — вообще",
        "why": "*Hotels* — о гостиницах вообще, мн. ч. — без артикля."
       },
       {
        "l": "Sand gets everywhere!",
        "r": "неисчисляемое — вообще",
        "why": "*Sand* — неисчисляемое, о песке вообще — без артикля."
       }
      ]
     }
    }
   ]
  }
 ]
};
