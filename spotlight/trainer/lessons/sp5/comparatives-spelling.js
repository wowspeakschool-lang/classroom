/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-comparatives-spelling",
 "grade": 5,
 "group": "10+",
 "module": "Module 7 · In all weathers",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: bigger, nicer, sunnier — как пишется",
 "memo": {
  "rule": "Когда добавляем *-er* или *-est*, иногда меняется написание слова. Смотри на конец слова — есть три правила.",
  "table": {
   "head": [
    "Конец слова",
    "Что делаем",
    "Ещё слова"
   ],
   "rows": [
    [
     "Одна гласная + одна согласная\n(b{o:ig}, h{o:ot})",
     "Согласную {o:удваиваем}:\nbi{o:gg}er, the bi{o:gg}est\nбольше, самый большой",
     "hot, wet, sad, thin, fat"
    ],
    [
     "Буква *-e*\n(nic{o:e}, larg{o:e})",
     "Добавляем только {o:-r / -st}:\nnice{o:r}, the nice{o:st}\nприятнее, самый приятный",
     "large, wise, safe, late"
    ],
    [
     "Согласная + *y*\n(sunn{o:y}, happ{o:y})",
     "{o:y} меняем на {o:i}:\nsunn{o:i}er, the sunn{o:i}est\nсолнечнее, самый солнечный",
     "happy, easy, funny, windy, cloudy"
    ],
    [
     "Две согласные или две гласные\n(co{b:ld}, ch{b:ea}p)",
     "{b:Ничего не меняем}:\ncolder, the coldest\nхолоднее, самый холодный",
     "warm, long, cheap, cool"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "the bigest",
    "good": "the biggest",
    "why": "b-i-g: одна гласная + одна согласная → удваиваем *g*."
   },
   {
    "bad": "niceer",
    "good": "nicer",
    "why": "На *-e* — добавляем только *-r*."
   },
   {
    "bad": "sunnyer",
    "good": "sunnier",
    "why": "Согласная + y → *y* меняем на *i*."
   }
  ],
  "remember": "Сначала посмотри на конец слова: одна гласная + одна согласная? *-e*? согласная + *-y*?",
  "note": "Слова на -y (sunny, happy, easy) тоже берут *-er / -est*, а не more: happier, the easiest.",
  "examples": [
   {
    "en": "Today is hotter than yesterday.",
    "ru": "Сегодня жарче, чем вчера."
   },
   {
    "en": "This is the biggest park in our town.",
    "ru": "Это самый большой парк в нашем городе."
   },
   {
    "en": "Your scarf is nicer than mine.",
    "ru": "Твой шарф красивее моего."
   },
   {
    "en": "June is sunnier than March.",
    "ru": "В июне солнечнее, чем в марте."
   },
   {
    "en": "Today is the windiest day of the week.",
    "ru": "Сегодня самый ветреный день недели."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как пишется?",
   "hint": "Одна гласная + одна согласная — удвой согласную. На -e — только -r / -st. Согласная + y — y → i.",
   "items": [
    {
     "q": "Today is ___ than yesterday.",
     "opts": [
      {
       "t": "hotter",
       "why": "h-o-t: одна гласная + одна согласная → удваиваем t: *hotter*.",
       "ok": true
      },
      {
       "t": "hoter",
       "why": "Забыли удвоить t: одна гласная + одна согласная → *hotter*."
      },
      {
       "t": "more hot",
       "why": "hot — короткое слово: -er, а не more → *hotter*."
      }
     ],
     "retry": {
      "q": "My bag is ___ than your bag.",
      "opts": [
       {
        "t": "bigger",
        "why": "b-i-g: одна гласная + одна согласная → удваиваем g: *bigger*.",
        "ok": true
       },
       {
        "t": "biger",
        "why": "Забыли удвоить g: одна гласная + одна согласная → *bigger*."
       },
       {
        "t": "more big",
        "why": "big — короткое слово: -er, а не more → *bigger*."
       }
      ]
     }
    },
    {
     "q": "Your scarf is ___ than mine.",
     "opts": [
      {
       "t": "nicer",
       "why": "nice кончается на -e → добавляем только -r: *nicer*.",
       "ok": true
      },
      {
       "t": "niceer",
       "why": "Лишняя e: у nice уже есть -e, добавляем только -r → *nicer*."
      },
      {
       "t": "more nice",
       "why": "nice — короткое слово: -r, а не more → *nicer*."
      }
     ],
     "retry": {
      "q": "This road is ___ than that one.",
      "opts": [
       {
        "t": "safer",
        "why": "safe кончается на -e → добавляем только -r: *safer*.",
        "ok": true
       },
       {
        "t": "safeer",
        "why": "Лишняя e: у safe уже есть -e, добавляем только -r → *safer*."
       },
       {
        "t": "more safe",
        "why": "safe — короткое слово: -r, а не more → *safer*."
       }
      ]
     }
    },
    {
     "q": "Spring is ___ than winter in our town.",
     "opts": [
      {
       "t": "sunnier",
       "why": "sunny: согласная + y → y меняем на i: *sunnier*.",
       "ok": true
      },
      {
       "t": "sunnyer",
       "why": "y не остаётся: согласная + y → *i*: *sunnier*."
      },
      {
       "t": "more sunny",
       "why": "Слова на -y берут -er, а не more: *sunnier*."
      }
     ],
     "retry": {
      "q": "This test is ___ than the last one.",
      "opts": [
       {
        "t": "easier",
        "why": "easy: согласная + y → y меняем на i: *easier*.",
        "ok": true
       },
       {
        "t": "easyer",
        "why": "y не остаётся: согласная + y → *i*: *easier*."
       },
       {
        "t": "more easy",
        "why": "Слова на -y берут -er, а не more: *easier*."
       }
      ]
     }
    },
    {
     "q": "Today is the ___ day of the month! Take an umbrella.",
     "opts": [
      {
       "t": "wettest",
       "why": "w-e-t: одна гласная + одна согласная → удваиваем t: *wettest*.",
       "ok": true
      },
      {
       "t": "wetest",
       "why": "Забыли удвоить t: *wettest*."
      },
      {
       "t": "most wet",
       "why": "wet — короткое слово: -est, а не most → *wettest*."
      }
     ],
     "retry": {
      "q": "Tom is the ___ boy in our class. He tells great jokes!",
      "opts": [
       {
        "t": "funniest",
        "why": "funny: согласная + y → y меняем на i: *funniest*.",
        "ok": true
       },
       {
        "t": "funnyest",
        "why": "y не остаётся: согласная + y → *i*: *funniest*."
       },
       {
        "t": "most funny",
        "why": "Слова на -y берут -est, а не most: *funniest*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое правило?",
   "say": "Разложи слова: что происходит с ними, когда добавляем -er / -est.",
   "hint": "Смотри на последние буквы: одна гласная + одна согласная? -e? согласная + y? Или ничего особенного?",
   "items": [
    {
     "cols": [
      "удваиваем согласную",
      "только -r / -st",
      "y → i",
      "ничего не меняем"
     ],
     "cards": [
      {
       "t": "big",
       "c": 0,
       "why": "big → bigger, the biggest."
      },
      {
       "t": "hot",
       "c": 0,
       "why": "hot → hotter, the hottest."
      },
      {
       "t": "nice",
       "c": 1,
       "why": "nice → nicer, the nicest."
      },
      {
       "t": "large",
       "c": 1,
       "why": "large → larger, the largest."
      },
      {
       "t": "happy",
       "c": 2,
       "why": "happy → happier, the happiest."
      },
      {
       "t": "cloudy",
       "c": 2,
       "why": "cloudy → cloudier, the cloudiest."
      },
      {
       "t": "cold",
       "c": 3,
       "why": "cold → colder, the coldest: в конце две согласные."
      },
      {
       "t": "cheap",
       "c": 3,
       "why": "cheap → cheaper, the cheapest: перед p две гласные."
      }
     ],
     "why": "Удвоение — big, hot; -r / -st — nice, large; y → i — happy, cloudy; без изменений — cold, cheap.",
     "retry": {
      "cols": [
       "удваиваем согласную",
       "только -r / -st",
       "y → i",
       "ничего не меняем"
      ],
      "cards": [
       {
        "t": "wet",
        "c": 0,
        "why": "wet → wetter, the wettest."
       },
       {
        "t": "thin",
        "c": 0,
        "why": "thin → thinner, the thinnest."
       },
       {
        "t": "wise",
        "c": 1,
        "why": "wise → wiser, the wisest."
       },
       {
        "t": "safe",
        "c": 1,
        "why": "safe → safer, the safest."
       },
       {
        "t": "easy",
        "c": 2,
        "why": "easy → easier, the easiest."
       },
       {
        "t": "windy",
        "c": 2,
        "why": "windy → windier, the windiest."
       },
       {
        "t": "long",
        "c": 3,
        "why": "long → longer, the longest: в конце две согласные."
       },
       {
        "t": "cool",
        "c": 3,
        "why": "cool → cooler, the coolest: перед l две гласные."
       }
      ],
      "why": "Удвоение — wet, thin; -r / -st — wise, safe; y → i — easy, windy; без изменений — long, cool."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму слова в скобках",
   "say": "Впиши одно слово. Следи за написанием.",
   "hint": "Одна гласная + одна согласная — удвой. На -e — только -r / -st. Согласная + y — y → i.",
   "items": [
    {
     "q": "An elephant is ___ than a horse. (big)",
     "answers": [
      "bigger"
     ],
     "why": "big → *bigger*: удваиваем g.",
     "wrong": [
      {
       "a": [
        "biger"
       ],
       "why": "Забыли удвоить g: *bigger*."
      },
      {
       "a": [
        "more big"
       ],
       "why": "big — короткое слово: *bigger*."
      },
      {
       "a": [
        "biggest"
       ],
       "why": "Есть than — сравниваем двух: *bigger*."
      }
     ],
     "other": "Посмотри на конец слова: b-i-g.",
     "retry": {
      "q": "Summer is ___ than spring. (hot)",
      "answers": [
       "hotter"
      ],
      "why": "hot → *hotter*: удваиваем t.",
      "wrong": [
       {
        "a": [
         "hoter"
        ],
        "why": "Забыли удвоить t: *hotter*."
       },
       {
        "a": [
         "more hot"
        ],
        "why": "hot — короткое слово: *hotter*."
       },
       {
        "a": [
         "hottest"
        ],
        "why": "Есть than — сравниваем двух: *hotter*."
       }
      ],
      "other": "Посмотри на конец слова: h-o-t."
     }
    },
    {
     "q": "Moscow is the ___ city in Russia. (large)",
     "answers": [
      "largest"
     ],
     "why": "large → *largest*: на -e добавляем только -st.",
     "wrong": [
      {
       "a": [
        "largeest",
        "largeist"
       ],
       "why": "Лишняя e: у large уже есть -e → *largest*."
      },
      {
       "a": [
        "most large"
       ],
       "why": "large — короткое слово: *largest*."
      },
      {
       "a": [
        "larger"
       ],
       "why": "Здесь «самый» (the … in Russia): *largest*."
      }
     ],
     "other": "Слово кончается на -e.",
     "retry": {
      "q": "My granny is the ___ person in our family. (wise)",
      "answers": [
       "wisest"
      ],
      "why": "wise → *wisest*: на -e добавляем только -st.",
      "wrong": [
       {
        "a": [
         "wiseest"
        ],
        "why": "Лишняя e: у wise уже есть -e → *wisest*."
       },
       {
        "a": [
         "most wise"
        ],
        "why": "wise — короткое слово: *wisest*."
       },
       {
        "a": [
         "wiser"
        ],
        "why": "Здесь «самый» (the … in our family): *wisest*."
       }
      ],
      "other": "Слово кончается на -e."
     }
    },
    {
     "q": "Today is ___ than yesterday. (windy)",
     "answers": [
      "windier"
     ],
     "why": "windy → *windier*: y меняем на i.",
     "wrong": [
      {
       "a": [
        "windyer"
       ],
       "why": "y не остаётся: согласная + y → i → *windier*."
      },
      {
       "a": [
        "more windy"
       ],
       "why": "Слова на -y берут -er: *windier*."
      },
      {
       "a": [
        "windiest"
       ],
       "why": "Есть than — сравниваем двух: *windier*."
      }
     ],
     "other": "Слово кончается на согласную + y.",
     "retry": {
      "q": "Kate's joke is ___ than Tom's joke. (funny)",
      "answers": [
       "funnier"
      ],
      "why": "funny → *funnier*: y меняем на i.",
      "wrong": [
       {
        "a": [
         "funnyer"
        ],
        "why": "y не остаётся: согласная + y → i → *funnier*."
       },
       {
        "a": [
         "more funny"
        ],
        "why": "Слова на -y берут -er: *funnier*."
       },
       {
        "a": [
         "funniest"
        ],
        "why": "Есть than — сравниваем двух: *funnier*."
       }
      ],
      "other": "Слово кончается на согласную + y."
     }
    },
    {
     "q": "November is the ___ month of the year here. (cloudy)",
     "answers": [
      "cloudiest"
     ],
     "why": "cloudy → *cloudiest*: y меняем на i.",
     "wrong": [
      {
       "a": [
        "cloudyest"
       ],
       "why": "y не остаётся: согласная + y → i → *cloudiest*."
      },
      {
       "a": [
        "most cloudy"
       ],
       "why": "Слова на -y берут -est: *cloudiest*."
      },
      {
       "a": [
        "cloudier"
       ],
       "why": "Здесь «самый» (the … of the year): *cloudiest*."
      }
     ],
     "other": "Слово кончается на согласную + y.",
     "retry": {
      "q": "This is the ___ exercise in the book. (easy)",
      "answers": [
       "easiest"
      ],
      "why": "easy → *easiest*: y меняем на i.",
      "wrong": [
       {
        "a": [
         "easyest"
        ],
        "why": "y не остаётся: согласная + y → i → *easiest*."
       },
       {
        "a": [
         "most easy"
        ],
        "why": "Слова на -y берут -est: *easiest*."
       },
       {
        "a": [
         "easier"
        ],
        "why": "Здесь «самое» (the … in the book): *easiest*."
       }
      ],
      "other": "Слово кончается на согласную + y."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Прогноз погоды",
   "say": "Выбери правильно написанную форму.",
   "hint": "Одна гласная + одна согласная — удвой (sad → sadder). На -e — только -r / -st (wise → wiser). Согласная + y — y → i (happy → happier). Две согласные в конце — ничего не меняем (long → longer).",
   "items": [
    {
     "names": [
      "Ann",
      "Ben"
     ],
     "scene": "Анна и Бен смотрят прогноз погоды на сегодня.",
     "lines": [
      {
       "who": 0,
       "t": "Ben, what's the weather like in Sochi today?"
      },
      {
       "who": 1,
       "t": "It's sunny. It's ___ than in Moscow.",
       "opts": [
        {
         "t": "hotter",
         "why": "hot → *hotter*: удваиваем t.",
         "ok": true
        },
        {
         "t": "hoter",
         "why": "Забыли удвоить t: *hotter*."
        },
        {
         "t": "more hot",
         "why": "hot — короткое слово: *hotter*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And in London?"
      },
      {
       "who": 1,
       "t": "It's raining there. London is ___ than Sochi today.",
       "opts": [
        {
         "t": "wetter",
         "why": "wet → *wetter*: удваиваем t.",
         "ok": true
        },
        {
         "t": "weter",
         "why": "Забыли удвоить t: *wetter*."
        },
        {
         "t": "more wet",
         "why": "wet — короткое слово: *wetter*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Saint Petersburg is the ___ city today: only two degrees!",
       "opts": [
        {
         "t": "coldest",
         "why": "cold → *coldest*: в конце две согласные (l, d) — ничего не меняем.",
         "ok": true
        },
        {
         "t": "colddest",
         "why": "Удваивать не нужно: в cold в конце две согласные → *coldest*."
        },
        {
         "t": "most cold",
         "why": "cold — короткое слово: *coldest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and it's the ___ city too. Look at the trees!",
       "opts": [
        {
         "t": "windiest",
         "why": "windy → *windiest*: y меняем на i.",
         "ok": true
        },
        {
         "t": "windyest",
         "why": "y не остаётся: согласная + y → i → *windiest*."
        },
        {
         "t": "most windy",
         "why": "Слова на -y берут -est: *windiest*."
        }
       ]
      }
     ],
     "why": "hotter, wetter — удвоение; coldest — без изменений; windiest — y → i.",
     "retry": {
      "names": [
       "Kate",
       "Leo"
      ],
      "scene": "Кейт и Лео сравнивают места, где они живут.",
      "lines": [
       {
        "who": 0,
        "t": "Is your town big, Leo?"
       },
       {
        "who": 1,
        "t": "Yes! It's ___ than your village.",
        "opts": [
         {
          "t": "bigger",
          "why": "big → *bigger*: удваиваем g.",
          "ok": true
         },
         {
          "t": "biger",
          "why": "Забыли удвоить g: *bigger*."
         },
         {
          "t": "more big",
          "why": "big — короткое слово: *bigger*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But my village is ___. There are lots of trees and flowers!",
        "opts": [
         {
          "t": "nicer",
          "why": "nice → *nicer*: на -e добавляем только -r.",
          "ok": true
         },
         {
          "t": "niceer",
          "why": "Лишняя e: *nicer*."
         },
         {
          "t": "more nice",
          "why": "nice — короткое слово: *nicer*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's true. And your village is the ___ place in summer!",
        "opts": [
         {
          "t": "sunniest",
          "why": "sunny → *sunniest*: y меняем на i.",
          "ok": true
         },
         {
          "t": "sunnyest",
          "why": "y не остаётся: согласная + y → i → *sunniest*."
         },
         {
          "t": "most sunny",
          "why": "Слова на -y берут -est: *sunniest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Come in July. It is the ___ month of the year.",
        "opts": [
         {
          "t": "hottest",
          "why": "hot → *hottest*: удваиваем t.",
          "ok": true
         },
         {
          "t": "hotest",
          "why": "Забыли удвоить t: *hottest*."
         },
         {
          "t": "most hot",
          "why": "hot — короткое слово: *hottest*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great idea!"
       }
      ],
      "why": "bigger, hottest — удвоение; nicer — только -r; sunniest — y → i."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где изменилось написание?",
   "hint": "Сравни форму со словом: wet — wetter (появилась вторая t), funny — funnier (y стала i), safe — safest (добавили только -st). А в cool — cooler всё как было.",
   "items": [
    {
     "task": "Нажми на формы, в которых при -er / -est *изменилось написание* слова (удвоение, y → i, только -r / -st).",
     "text": "Our town is bigger than your village, but it is colder. Summer here is sunnier and the days are longer. The nicest park in town is near my house.",
     "ok": [
      3,
      14,
      21
     ],
     "notes": {
      "3": "*bigger* — big: удвоили g.",
      "10": "*colder* — cold + -er, написание слова не изменилось.",
      "14": "*sunnier* — sunny: y стала i.",
      "19": "*longer* — long + -er, написание слова не изменилось.",
      "21": "*nicest* — nice: добавили только -st, без второй e."
     },
     "why": "bigger (gg), sunnier (y → i), nicest (только -st). colder и longer — без изменений.",
     "retry": {
      "task": "Нажми на формы, в которых при -er / -est *изменилось написание* слова (удвоение, y → i, только -r / -st).",
      "text": "Today is hotter than yesterday. The sea is warmer too, and our hotel is larger than our flat. It is the happiest day of my summer!",
      "ok": [
       2,
       14,
       21
      ],
      "notes": {
       "2": "*hotter* — hot: удвоили t.",
       "8": "*warmer* — warm + -er, написание слова не изменилось.",
       "14": "*larger* — large: добавили только -r, без второй e.",
       "21": "*happiest* — happy: y стала i."
      },
      "why": "hotter (tt), larger (только -r), happiest (y → i). warmer — без изменений."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Написано правильно?",
   "hint": "Проверь конец слова: нужно ли удвоить согласную, убрать лишнюю e, заменить y на i.",
   "items": [
    {
     "q": "Правильно ли написана форма?",
     "rows": [
      {
       "s": "Today is hotter than yesterday.",
       "ok": true,
       "why": "Здесь всё верно: hot → *hotter*.",
       "brief": "hot → hotter."
      },
      {
       "s": "An elephant is biger than a horse.",
       "ok": false,
       "why": "Нужно удвоить g: An elephant is *bigger* than a horse.",
       "brief": "big → bigger."
      },
      {
       "s": "This is the nicest café in town.",
       "ok": true,
       "why": "Здесь всё верно: nice → *nicest*.",
       "brief": "nice → nicest."
      },
      {
       "s": "Spring is sunnyer than winter.",
       "ok": false,
       "why": "y меняем на i: Spring is *sunnier* than winter.",
       "brief": "sunny → sunnier."
      },
      {
       "s": "My coat is warmer than my jacket.",
       "ok": true,
       "why": "Здесь всё верно: warm → *warmer*, ничего не меняем.",
       "brief": "warm → warmer."
      },
      {
       "s": "This is the safeest road to school.",
       "ok": false,
       "why": "Лишняя e: This is the *safest* road to school.",
       "brief": "safe → safest."
      }
     ],
     "why": "Удвоение (bigger), только -r / -st (nicest, safest), y → i (sunnier); warmer — без изменений.",
     "retry": {
      "q": "Правильно ли написана форма?",
      "rows": [
       {
        "s": "Africa is hotter than Europe.",
        "ok": true,
        "why": "Здесь всё верно: hot → *hotter*.",
        "brief": "hot → hotter."
       },
       {
        "s": "My cat is fater than my dog.",
        "ok": false,
        "why": "Нужно удвоить t: My cat is *fatter* than my dog.",
        "brief": "fat → fatter."
       },
       {
        "s": "Kate is the wisest girl in our class.",
        "ok": true,
        "why": "Здесь всё верно: wise → *wisest*.",
        "brief": "wise → wisest."
       },
       {
        "s": "Maths is easyer than English for me.",
        "ok": false,
        "why": "y меняем на i: Maths is *easier* than English for me.",
        "brief": "easy → easier."
       },
       {
        "s": "The Volga is longer than the Thames.",
        "ok": true,
        "why": "Здесь всё верно: long → *longer*, ничего не меняем.",
        "brief": "long → longer."
       },
       {
        "s": "It is the cloudyest day of the year.",
        "ok": false,
        "why": "y меняем на i: It is the *cloudiest* day of the year.",
        "brief": "cloudy → cloudiest."
       }
      ],
      "why": "Удвоение (fatter), только -r / -st (wisest), y → i (easier, cloudiest); longer — без изменений."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Выбери правильно написанную форму — одно слово лишнее.",
   "items": [
    {
     "ru": "Июль — самый жаркий месяц в году.",
     "words": [
      "July",
      "is",
      "the",
      "hottest",
      "month",
      "of",
      "the",
      "year"
     ],
     "extra": [
      "hotest"
     ],
     "answer": "July is the hottest month of the year.",
     "why": "hot → *the hottest* (удваиваем t), «в году» — *of the year*.",
     "wrong": [
      {
       "a": "july is hottest the month of the year",
       "why": "*the* стоит перед hottest: *the hottest month*."
      },
      {
       "a": "july is the hottest year of the month",
       "why": "Перепутаны month и year: *the hottest month of the year*."
      }
     ],
     "extraWhy": {
      "hotest": "Так не пишут: в hot нужно удвоить t → *hottest*."
     },
     "retry": {
      "ru": "Сегодня ветренее, чем вчера.",
      "words": [
       "Today",
       "is",
       "windier",
       "than",
       "yesterday"
      ],
      "extra": [
       "windyer"
      ],
      "answer": "Today is windier than yesterday.",
      "why": "windy → *windier* (y → i) + than.",
      "wrong": [
       {
        "a": "yesterday is windier than today",
        "why": "Получилось наоборот: «вчера ветренее». Ветренее — *сегодня*."
       },
       {
        "a": "today is than windier yesterday",
        "why": "Сначала windier, потом than: *windier than*."
       }
      ],
      "extraWhy": {
       "windyer": "Так не пишут: y меняем на i → *windier*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ошибка в написании формы на -er / -est. Вспомни три правила: удвоение, -e, y → i.",
   "items": [
    {
     "s": "Today is the hotest day of the summer.",
     "bad": 3,
     "fix": [
      "hottest"
     ],
     "opts": [
      "hottest",
      "hotter",
      "most hot"
     ],
     "why": "hot → *hottest*: удваиваем t.",
     "wrong": [
      {
       "a": [
        "hotter"
       ],
       "why": "Здесь «самый» (the … of the summer): *hottest*, и t удваиваем."
      },
      {
       "a": [
        "most hot"
       ],
       "why": "hot — короткое слово: *hottest*."
      }
     ],
     "pick": {
      "2": "*the* — на месте: перед «самым» здесь нужен the. Ошибка в другом слове."
     },
     "retry": {
      "s": "This is the bigest room in our flat.",
      "bad": 3,
      "fix": [
       "biggest"
      ],
      "opts": [
       "biggest",
       "bigger",
       "most big"
      ],
      "why": "big → *biggest*: удваиваем g.",
      "wrong": [
       {
        "a": [
         "bigger"
        ],
        "why": "Здесь «самая» (the … in our flat): *biggest*, и g удваиваем."
       },
       {
        "a": [
         "most big"
        ],
        "why": "big — короткое слово: *biggest*."
       }
      ],
      "pick": {
       "2": "*the* — на месте: перед «самым» здесь нужен the. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "This test is easyer than the last one.",
     "bad": 3,
     "fix": [
      "easier"
     ],
     "opts": [
      "easier",
      "more easy",
      "easiest"
     ],
     "why": "easy → *easier*: y меняем на i.",
     "wrong": [
      {
       "a": [
        "more easy"
       ],
       "why": "Слова на -y берут -er: *easier*."
      },
      {
       "a": [
        "easiest"
       ],
       "why": "Есть than — сравниваем двух: *easier*."
      }
     ],
     "pick": {
      "4": "*than* — на месте: сравниваем два теста."
     },
     "retry": {
      "s": "My brother is funnyer than me.",
      "bad": 3,
      "fix": [
       "funnier"
      ],
      "opts": [
       "funnier",
       "more funny",
       "funniest"
      ],
      "why": "funny → *funnier*: y меняем на i.",
      "wrong": [
       {
        "a": [
         "more funny"
        ],
        "why": "Слова на -y берут -er: *funnier*."
       },
       {
        "a": [
         "funniest"
        ],
        "why": "Есть than — сравниваем двух: *funnier*."
       }
      ],
      "pick": {
       "4": "*than* — на месте: сравниваем брата и меня."
      }
     }
    },
    {
     "s": "This hotel is largeer than our house.",
     "bad": 3,
     "fix": [
      "larger"
     ],
     "opts": [
      "larger",
      "more large",
      "largest"
     ],
     "why": "large → *larger*: на -e добавляем только -r.",
     "wrong": [
      {
       "a": [
        "more large"
       ],
       "why": "large — короткое слово: *larger*."
      },
      {
       "a": [
        "largest"
       ],
       "why": "Есть than — сравниваем двух: *larger*."
      }
     ],
     "pick": {
      "4": "*than* — на месте: сравниваем отель и дом."
     },
     "retry": {
      "s": "Our new car is safeer than the old one.",
      "bad": 4,
      "fix": [
       "safer"
      ],
      "opts": [
       "safer",
       "more safe",
       "safest"
      ],
      "why": "safe → *safer*: на -e добавляем только -r.",
      "wrong": [
       {
        "a": [
         "more safe"
        ],
        "why": "safe — короткое слово: *safer*."
       },
       {
        "a": [
         "safest"
        ],
        "why": "Есть than — сравниваем двух: *safer*."
       }
      ],
      "pick": {
       "5": "*than* — на месте: сравниваем две машины."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни и напиши",
   "say": "Напиши предложение целиком. Следи за написанием.",
   "hint": "Двое — форма на -er + than. «Самый» — the + форма на -est. Не забудь про удвоение, -e и y → i.",
   "items": [
    {
     "src": "This box is big. That box is very big.",
     "task": "Сравни коробки. Начни с *That box* (big).",
     "answers": [
      "That box is bigger than this box.",
      "That box is bigger than this one."
     ],
     "why": "big → *bigger* + than.",
     "wrong": [
      {
       "a": [
        "That box is biger than this box.",
        "That box is biger than this one."
       ],
       "why": "Забыли удвоить g: *bigger*."
      },
      {
       "a": [
        "That box is more big than this box.",
        "That box is more big than this one."
       ],
       "why": "big — короткое слово: *bigger*."
      }
     ],
     "other": "Сравниваем двух: форма на -er + than.",
     "retry": {
      "src": "Monday is hot. Tuesday is very hot.",
      "task": "Сравни дни. Начни с *Tuesday* (hot).",
      "answers": [
       "Tuesday is hotter than Monday."
      ],
      "why": "hot → *hotter* + than.",
      "wrong": [
       {
        "a": [
         "Tuesday is hoter than Monday."
        ],
        "why": "Забыли удвоить t: *hotter*."
       },
       {
        "a": [
         "Tuesday is more hot than Monday."
        ],
        "why": "hot — короткое слово: *hotter*."
       }
      ],
      "other": "Сравниваем двух: форма на -er + than."
     }
    },
    {
     "src": "My new phone is nice. My old phone isn't nice.",
     "task": "Сравни телефоны. Начни с *My new phone* (nice).",
     "answers": [
      "My new phone is nicer than my old phone.",
      "My new phone is nicer than my old one."
     ],
     "why": "nice → *nicer* + than.",
     "wrong": [
      {
       "a": [
        "My new phone is niceer than my old phone.",
        "My new phone is niceer than my old one."
       ],
       "why": "Лишняя e: *nicer*."
      },
      {
       "a": [
        "My new phone is more nice than my old phone.",
        "My new phone is more nice than my old one."
       ],
       "why": "nice — короткое слово: *nicer*."
      }
     ],
     "other": "Слово на -e: добавляем только -r.",
     "retry": {
      "src": "This road is safe. That road is dangerous.",
      "task": "Сравни дороги. Начни с *This road* (safe).",
      "answers": [
       "This road is safer than that road.",
       "This road is safer than that one."
      ],
      "why": "safe → *safer* + than.",
      "wrong": [
       {
        "a": [
         "This road is safeer than that road.",
         "This road is safeer than that one."
        ],
        "why": "Лишняя e: *safer*."
       },
       {
        "a": [
         "This road is more safe than that road.",
         "This road is more safe than that one."
        ],
        "why": "safe — короткое слово: *safer*."
       }
      ],
      "other": "Слово на -e: добавляем только -r."
     }
    },
    {
     "src": "Ann is very happy today.",
     "task": "Скажи, что она самая счастливая девочка в классе. Начни с *Ann is* (happy) и закончи словами *in the class*.",
     "answers": [
      "Ann is the happiest girl in the class.",
      "Ann is the happiest girl in the class today.",
      "Today Ann is the happiest girl in the class."
     ],
     "why": "happy → *the happiest*: y меняем на i.",
     "wrong": [
      {
       "a": [
        "Ann is the happyest girl in the class."
       ],
       "why": "y не остаётся: *happiest*."
      },
      {
       "a": [
        "Ann is the most happy girl in the class."
       ],
       "why": "Слова на -y берут -est: *the happiest*."
      },
      {
       "a": [
        "Ann is happiest girl in the class."
       ],
       "why": "Перед «самым» нужен *the*: *the happiest*."
      }
     ],
     "other": "«Самый» — the + -est; согласная + y → i.",
     "retry": {
      "src": "This joke is very funny.",
      "task": "Скажи, что это самая смешная шутка из всех. Начни с *This is* (funny) и закончи словами *of all*.",
      "answers": [
       "This is the funniest joke of all."
      ],
      "why": "funny → *the funniest*: y меняем на i.",
      "wrong": [
       {
        "a": [
         "This is the funnyest joke of all."
        ],
        "why": "y не остаётся: *funniest*."
       },
       {
        "a": [
         "This is the most funny joke of all."
        ],
        "why": "Слова на -y берут -est: *the funniest*."
       },
       {
        "a": [
         "This is funniest joke of all."
        ],
        "why": "Перед «самым» нужен *the*: *the funniest*."
       }
      ],
      "other": "«Самый» — the + -est; согласная + y → i."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Удваиваем, если в конце одна гласная + одна согласная. Если в конце две согласные — не удваиваем.",
   "items": [
    {
     "q": "У трёх слов при -er последняя согласная удваивается. Какое слово лишнее?",
     "cards": [
      {
       "t": "big",
       "why": "big → bigger: удваиваем g. Подходит."
      },
      {
       "t": "hot",
       "why": "hot → hotter: удваиваем t. Подходит."
      },
      {
       "t": "wet",
       "why": "wet → wetter: удваиваем t. Подходит."
      },
      {
       "t": "cold",
       "why": "cold → colder: в конце две согласные (l, d), ничего не удваиваем. Лишнее.",
       "ok": true
      }
     ],
     "why": "big, hot, wet — удвоение; cold — без изменений.",
     "retry": {
      "q": "У трёх слов при -er последняя согласная удваивается. Какое слово лишнее?",
      "cards": [
       {
        "t": "fat",
        "why": "fat → fatter: удваиваем t. Подходит."
       },
       {
        "t": "long",
        "why": "long → longer: в конце две согласные (n, g), ничего не удваиваем. Лишнее.",
        "ok": true
       },
       {
        "t": "sad",
        "why": "sad → sadder: удваиваем d. Подходит."
       },
       {
        "t": "thin",
        "why": "thin → thinner: удваиваем n. Подходит."
       }
      ],
      "why": "fat, sad, thin — удвоение; long — без изменений."
     }
    }
   ]
  }
 ]
};
