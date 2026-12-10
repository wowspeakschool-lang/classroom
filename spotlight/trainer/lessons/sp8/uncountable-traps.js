/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-uncountable-traps",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Countable / Uncountable nouns",
 "title": "Uncountable traps: advice, information, news, furniture; maths, flu, fog",
 "memo": {
  "rule": "Некоторые слова по-русски считаются, а по-английски — нет: {b:advice} (совет), {b:furniture} (мебель). С ними нет a/an, нет окончания -s, а глагол — {b:is}.",
  "table": {
   "title": "Ловушки",
   "head": [
    "Слово",
    "По-русски",
    "Одна штука"
   ],
   "rows": [
    [
     "{b:advice}",
     "совет, советы",
     "{g:a piece of} advice"
    ],
    [
     "{b:information}",
     "информация, сведения",
     "{g:a piece of} information"
    ],
    [
     "{b:news}",
     "новость, новости",
     "{g:a piece of} news"
    ],
    [
     "{b:furniture}",
     "мебель",
     "{g:a piece of} furniture"
    ],
    [
     "{b:luggage}\n{b:baggage}",
     "багаж, вещи",
     "{g:a} suitcase"
    ],
    [
     "{b:money}",
     "деньги",
     "{g:a} coin"
    ],
    [
     "{b:work}",
     "работа",
     "{g:a} job"
    ]
   ]
  },
  "tables": [
   {
    "title": "Целые группы неисчисляемых",
    "head": [
     "",
     "Примеры"
    ],
    "rows": [
     [
      "предметы",
      "maths, physics, history, chemistry\n{b:Maths is} easy.\nМатематика — это легко."
     ],
     [
      "языки",
      "English, Chinese, Russian"
     ],
     [
      "игры",
      "darts, rugby, dominoes, baseball\n{b:Darts is} fun.\nДартс — это весело."
     ],
     [
      "болезни",
      "flu, measles, mumps"
     ],
     [
      "природа",
      "weather, fog, snow, darkness"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Can you give me an advice?",
    "good": "Can you give me some advice?",
    "why": "*advice* — без a/an: some advice или a piece of advice."
   },
   {
    "bad": "We bought new furnitures.",
    "good": "We bought new furniture.",
    "why": "У *furniture* нет -s."
   },
   {
    "bad": "Maths are difficult.",
    "good": "Maths is difficult.",
    "why": "Предметы и игры на -s (maths, physics, darts) — глагол *is*."
   }
  ],
  "remember": "Нет {r:a/an}, нет {r:-s}, глагол {b:is}. Нужно посчитать — {g:a piece of} advice, {g:two pieces of} furniture.",
  "note": "Так же ведут себя knowledge, progress, luck, music, rubbish, equipment, jewellery. И weather: What {b:lovely weather}! (без a).",
  "examples": [
   {
    "en": "Let me give you a piece of advice.",
    "ru": "Позволь дать тебе совет."
   },
   {
    "en": "Physics is my favourite subject.",
    "ru": "Физика — мой любимый предмет."
   },
   {
    "en": "I've got some news for you!",
    "ru": "У меня для тебя новость!"
   },
   {
    "en": "Our luggage is in the car.",
    "ru": "Наш багаж — в машине."
   },
   {
    "en": "Measles is a dangerous illness.",
    "ru": "Корь — опасная болезнь."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Какая это группа?",
   "hint": "Неисчисляемые бывают целыми группами: школьные предметы, языки, игры, болезни, явления природы.",
   "items": [
    {
     "pairs": [
      {
       "l": "physics",
       "r": "школьный предмет",
       "why": "*physics* — физика, предмет в школе: Physics *is* interesting."
      },
      {
       "l": "Chinese",
       "r": "язык",
       "why": "*Chinese* — китайский язык: Chinese *is* difficult."
      },
      {
       "l": "darts",
       "r": "игра",
       "why": "*darts* — дартс, игра: Darts *is* fun."
      },
      {
       "l": "flu",
       "r": "болезнь",
       "why": "*flu* — грипп: Flu *is* common in winter."
      },
      {
       "l": "fog",
       "r": "явление природы",
       "why": "*fog* — туман: The fog *is* thick today."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "chemistry",
        "r": "школьный предмет",
        "why": "*chemistry* — химия, предмет в школе."
       },
       {
        "l": "Russian",
        "r": "язык",
        "why": "*Russian* — русский язык."
       },
       {
        "l": "baseball",
        "r": "игра",
        "why": "*baseball* — бейсбол, игра."
       },
       {
        "l": "measles",
        "r": "болезнь",
        "why": "*measles* — корь: Measles *is*… (с -s, но глагол is)."
       },
       {
        "l": "snow",
        "r": "явление природы",
        "why": "*snow* — снег."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно сказать с a/an?",
   "hint": "Предметы, которые считаем штуками (a chair, a coin), — с a/an. Слова-«ловушки» (furniture, money, advice, work) — без a/an.",
   "items": [
    {
     "cols": [
      "с a/an (считаем)",
      "без a/an (не считаем)"
     ],
     "why": "suitcase, chair, coin, job, fact — считаем: a suitcase, two suitcases. luggage, furniture, money, work, information — не считаем.",
     "cards": [
      {
       "t": "suitcase",
       "c": 0,
       "why": "*a suitcase* — один чемодан, two suitcases — считаем."
      },
      {
       "t": "chair",
       "c": 0,
       "why": "*a chair* — один стул, two chairs — считаем."
      },
      {
       "t": "coin",
       "c": 0,
       "why": "*a coin* — одна монета, two coins — считаем."
      },
      {
       "t": "job",
       "c": 0,
       "why": "*a job* — одна работа (место работы), two jobs — считаем."
      },
      {
       "t": "fact",
       "c": 0,
       "why": "*a fact* — один факт, two facts — считаем."
      },
      {
       "t": "luggage",
       "c": 1,
       "why": "*luggage* — багаж, не считаем: some luggage."
      },
      {
       "t": "furniture",
       "c": 1,
       "why": "*furniture* — мебель, не считаем: some furniture."
      },
      {
       "t": "money",
       "c": 1,
       "why": "*money* — деньги, не считаем: some money."
      },
      {
       "t": "work",
       "c": 1,
       "why": "*work* — работа (дела), не считаем: a lot of work."
      },
      {
       "t": "information",
       "c": 1,
       "why": "*information* — сведения, не считаем: some information."
      }
     ],
     "retry": {
      "cols": [
       "с a/an (считаем)",
       "без a/an (не считаем)"
      ],
      "why": "bag, necklace, idea, story, song — считаем. baggage, jewellery, advice, news, music — не считаем.",
      "cards": [
       {
        "t": "bag",
        "c": 0,
        "why": "*a bag* — одна сумка, two bags — считаем."
       },
       {
        "t": "necklace",
        "c": 0,
        "why": "*a necklace* — одно ожерелье, two necklaces — считаем."
       },
       {
        "t": "idea",
        "c": 0,
        "why": "*an idea* — одна идея, two ideas — считаем."
       },
       {
        "t": "story",
        "c": 0,
        "why": "*a story* — одна история, two stories — считаем."
       },
       {
        "t": "song",
        "c": 0,
        "why": "*a song* — одна песня, two songs — считаем."
       },
       {
        "t": "baggage",
        "c": 1,
        "why": "*baggage* — багаж, не считаем: some baggage."
       },
       {
        "t": "jewellery",
        "c": 1,
        "why": "*jewellery* — украшения, не считаем: some jewellery."
       },
       {
        "t": "advice",
        "c": 1,
        "why": "*advice* — совет(ы), не считаем: some advice."
       },
       {
        "t": "news",
        "c": 1,
        "why": "*news* — новости, не считаем: some news."
       },
       {
        "t": "music",
        "c": 1,
        "why": "*music* — музыка, не считаем: some music."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "advice, information, furniture, luggage — без a/an и без -s. Предметы и болезни на -s (maths, measles) — глагол *is*.",
   "items": [
    {
     "q": "Can you give me ___ advice about my project?",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "*advice* — без a/an: *some* advice."
      },
      {
       "t": "an",
       "why": "*advice* по-английски не считается: не an advice, а *some* advice (или a piece of advice)."
      }
     ],
     "retry": {
      "q": "I need ___ information about the museum.",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "*information* — без a/an: *some* information."
       },
       {
        "t": "an",
        "why": "*information* не считается: не an information, а *some* information."
       }
      ]
     }
    },
    {
     "q": "Maths ___ my best subject.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*maths* — школьный предмет, глагол *is*, хотя на конце -s."
      },
      {
       "t": "are",
       "why": "*maths* — одно целое (предмет), глагол *is*. На -s не смотри."
      }
     ],
     "retry": {
      "q": "Measles ___ very dangerous for babies.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "*measles* — болезнь, глагол *is*, хотя на конце -s."
       },
       {
        "t": "are",
        "why": "*measles* (корь) — одна болезнь, глагол *is*. На -s не смотри."
       }
      ]
     }
    },
    {
     "q": "We've bought some new ___ for the living room.",
     "opts": [
      {
       "t": "furniture",
       "ok": true,
       "why": "*furniture* — без -s: some new *furniture*."
      },
      {
       "t": "furnitures",
       "why": "У *furniture* не бывает -s: some new *furniture*."
      }
     ],
     "retry": {
      "q": "Have you got much ___? — Just one small bag.",
      "opts": [
       {
        "t": "luggage",
        "ok": true,
        "why": "*luggage* — без -s: much *luggage*."
       },
       {
        "t": "luggages",
        "why": "У *luggage* не бывает -s: much *luggage*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди неисчисляемые",
   "hint": "Неисчисляемые — без a/an и -s: advice, information, news, luggage, money, а также предметы, болезни, погода.",
   "items": [
    {
     "task": "Нажми на все неисчисляемые существительные.",
     "text": "Ann had flu last week, so she missed her physics test. Her friend Tom gave her some advice and some useful information about the exam. The weather was terrible, so they stayed at home.",
     "ok": [
      2,
      9,
      17,
      21,
      26
     ],
     "notes": {
      "4": "*week* — считаем: a week, two weeks.",
      "10": "*test* — считаем: a test, two tests. А *physics* перед ним — неисчисляемое.",
      "12": "*friend* — считаем: a friend, two friends.",
      "24": "*exam* — считаем: an exam, two exams."
     },
     "why": "Неисчисляемые: flu (болезнь), physics (предмет), advice, information (ловушки), weather (природа). week, test, friend, exam — считаем.",
     "retry": {
      "task": "Нажми на все неисчисляемые существительные.",
      "text": "The news on TV was bad: there was thick fog at the airport. Our luggage was heavy, and Dad had no money for a taxi. We waited for hours.",
      "ok": [
       1,
       9,
       14,
       21
      ],
      "notes": {
       "12": "*airport* — считаем: an airport, two airports.",
       "24": "*taxi* — считаем: a taxi, two taxis.",
       "28": "*hours* — считаем: an hour, two hours."
      },
      "why": "Неисчисляемые: news, luggage, money (ловушки), fog (природа). airport, taxi, hours — считаем."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Предметы, игры и болезни на -s (physics, darts) — *is*. Ловушки (advice, information) — *is*. Посчитать: a piece of / two *pieces* of.",
   "items": [
    {
     "q": "Physics ___ really interesting this year.",
     "answers": [
      "is"
     ],
     "why": "*physics* — школьный предмет, глагол *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*physics* — один предмет, глагол *is*, хотя на конце -s."
      }
     ],
     "other": "Нужен глагол be: is или are.",
     "retry": {
      "q": "Darts ___ a popular game in Britain.",
      "answers": [
       "is"
      ],
      "why": "*darts* — название игры, глагол *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*darts* — одна игра, глагол *is*, хотя на конце -s."
       }
      ],
      "other": "Нужен глагол be: is или are."
     }
    },
    {
     "q": "Your advice ___ always very useful.",
     "answers": [
      "is"
     ],
     "why": "*advice* — неисчисляемое, глагол *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*advice* не считается, это одно целое: *is*."
      }
     ],
     "other": "Нужен глагол be: is или are.",
     "retry": {
      "q": "The information on this website ___ wrong.",
      "answers": [
       "is"
      ],
      "why": "*information* — неисчисляемое, глагол *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*information* не считается, это одно целое: *is*."
       }
      ],
      "other": "Нужен глагол be: is или are."
     }
    },
    {
     "q": "We need two new ___ of furniture: a desk and a bed.",
     "answers": [
      "pieces"
     ],
     "why": "Две штуки мебели — *two pieces of* furniture.",
     "wrong": [
      {
       "a": [
        "piece"
       ],
       "why": "Штук две — нужно мн. ч.: two *pieces* of furniture."
      },
      {
       "a": [
        "furnitures",
        "furniture"
       ],
       "why": "Слово furniture уже стоит после пропуска. Нужно *pieces*: two pieces of furniture."
      }
     ],
     "other": "Одно слово: сколько штук мебели?",
     "retry": {
      "q": "She gave me three ___ of advice.",
      "answers": [
       "pieces"
      ],
      "why": "Три совета — *three pieces of* advice.",
      "wrong": [
       {
        "a": [
         "piece"
        ],
        "why": "Штук три — нужно мн. ч.: three *pieces* of advice."
       },
       {
        "a": [
         "advices",
         "advice"
        ],
        "why": "Слово advice уже стоит после пропуска. Нужно *pieces*: three pieces of advice."
       }
      ],
      "other": "Одно слово: сколько советов?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Слова-ловушки в разговоре",
   "hint": "information, luggage, furniture — без -s. advice, money — без a/an (some). news — is. Погода: What terrible weather! — без a.",
   "items": [
    {
     "names": [
      "Alex",
      "Sam"
     ],
     "scene": "Алекс и Сэм в аэропорту, их рейс задерживается.",
     "lines": [
      {
       "who": 0,
       "t": "Our flight is late! Is there any ___ on the board?",
       "opts": [
        {
         "t": "information",
         "ok": true,
         "why": "*information* — без -s: any *information*."
        },
        {
         "t": "informations",
         "why": "У *information* не бывает -s: any *information*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there's thick fog, so the news ___ bad. We'll have to wait.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*news* — как одно: the news *is*…"
        },
        {
         "t": "are",
         "why": "*news* — неисчисляемое, глагол *is*, хотя на конце -s."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What ___!",
       "opts": [
        {
         "t": "terrible weather",
         "ok": true,
         "why": "*weather* — без a: What terrible weather!"
        },
        {
         "t": "a terrible weather",
         "why": "*weather* не считается, a не нужен: What terrible weather!"
        }
       ]
      },
      {
       "who": 1,
       "t": "Let's take our ___ to the café and have something to eat.",
       "opts": [
        {
         "t": "luggage",
         "ok": true,
         "why": "*luggage* — без -s: our *luggage*."
        },
        {
         "t": "luggages",
         "why": "У *luggage* не бывает -s: our *luggage*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. I've got ___ money for sandwiches.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "*money* — без a/an: *some* money."
        },
        {
         "t": "a",
         "why": "*money* не считается: не a money, а *some* money."
        }
       ]
      }
     ],
     "why": "information, luggage — без -s; news — is; weather — без a; money — some.",
     "retry": {
      "names": [
       "Kate",
       "Mum"
      ],
      "scene": "Кейт и мама выбирают мебель для её новой комнаты.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, can we buy some new ___ for my room?",
        "opts": [
         {
          "t": "furniture",
          "ok": true,
          "why": "*furniture* — без -s: some new *furniture*."
         },
         {
          "t": "furnitures",
          "why": "У *furniture* не бывает -s: some new *furniture*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but we can't spend too much. Money ___ tight this month.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "*money* — неисчисляемое: Money *is*…"
         },
         {
          "t": "are",
          "why": "*money* не считается: Money *is*…"
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Can you give me ___ advice? Which desk is better?",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "*advice* — без a/an: *some* advice."
         },
         {
          "t": "an",
          "why": "*advice* не считается: не an advice, а *some* advice."
         }
        ]
       },
       {
        "who": 1,
        "t": "This one. And here's ___: it's on sale!",
        "opts": [
         {
          "t": "some good news",
          "ok": true,
          "why": "*news* — без a: *some good news* (или a piece of good news)."
         },
         {
          "t": "a good news",
          "why": "*news* с a не употребляется: *some good news* или a piece of good news."
         }
        ]
       }
      ],
      "why": "furniture — без -s; money — is; advice — some; news — some good news, без a."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Неисчисляемые: advice, information, news, furniture, luggage, money. Группы: предметы, языки, игры, болезни, природа.",
   "items": [
    {
     "q": "Три слова — неисчисляемые, а одно можно посчитать. Какое лишнее?",
     "why": "furniture, luggage, advice — неисчисляемые; chair считаем: a chair, two chairs.",
     "cards": [
      {
       "t": "chair",
       "ok": true,
       "why": "*chair* считаем: a chair, two chairs. Остальные три — без a/an и -s."
      },
      {
       "t": "furniture",
       "why": "*furniture* — неисчисляемое: some furniture."
      },
      {
       "t": "luggage",
       "why": "*luggage* — неисчисляемое: some luggage."
      },
      {
       "t": "advice",
       "why": "*advice* — неисчисляемое: some advice."
      }
     ],
     "retry": {
      "q": "Три слова — неисчисляемые, а одно можно посчитать. Какое лишнее?",
      "why": "money, information, news — неисчисляемые; coin считаем: a coin, two coins.",
      "cards": [
       {
        "t": "coin",
        "ok": true,
        "why": "*coin* считаем: a coin, two coins. Остальные три — без a/an и -s."
       },
       {
        "t": "money",
        "why": "*money* — неисчисляемое: some money."
       },
       {
        "t": "information",
        "why": "*information* — неисчисляемое: some information."
       },
       {
        "t": "news",
        "why": "*news* — неисчисляемое: some news."
       }
      ]
     }
    },
    {
     "q": "Три слова — болезни, а одно — из другой группы. Какое лишнее?",
     "why": "flu, measles, mumps — болезни; darts — игра.",
     "cards": [
      {
       "t": "darts",
       "ok": true,
       "why": "*darts* — игра (дартс), а не болезнь."
      },
      {
       "t": "flu",
       "why": "*flu* — грипп, болезнь."
      },
      {
       "t": "measles",
       "why": "*measles* — корь, болезнь."
      },
      {
       "t": "mumps",
       "why": "*mumps* — свинка, болезнь."
      }
     ],
     "retry": {
      "q": "Три слова — школьные предметы, а одно — из другой группы. Какое лишнее?",
      "why": "maths, physics, history — предметы; fog — явление природы.",
      "cards": [
       {
        "t": "fog",
        "ok": true,
        "why": "*fog* — туман, явление природы, а не предмет."
       },
       {
        "t": "maths",
        "why": "*maths* — математика, школьный предмет."
       },
       {
        "t": "physics",
        "why": "*physics* — физика, школьный предмет."
       },
       {
        "t": "history",
        "why": "*history* — история, школьный предмет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Посчитай правильно",
   "hint": "Нужно посчитать неисчисляемое — *a piece of* / *two pieces of* + слово без -s.",
   "items": [
    {
     "src": "Can you give me an advice?",
     "task": "Исправь ошибку: скажи с a piece of.",
     "answers": [
      "Can you give me a piece of advice?"
     ],
     "why": "*advice* не считается: *a piece of advice*.",
     "wrong": [
      {
       "a": [
        "Can you give me a piece of advices?",
        "Can you give me a pieces of advice?"
       ],
       "why": "После *a piece of* — advice без -s: a piece of advice."
      }
     ],
     "other": "Замени an на a piece of.",
     "retry": {
      "src": "There is an information on the board.",
      "task": "Исправь ошибку: скажи с a piece of.",
      "answers": [
       "There is a piece of information on the board."
      ],
      "why": "*information* не считается: *a piece of information*.",
      "wrong": [
       {
        "a": [
         "There is a piece of informations on the board."
        ],
        "why": "После *a piece of* — information без -s."
       }
      ],
      "other": "Замени an на a piece of."
     }
    },
    {
     "src": "We bought a table and two chairs. (furniture)",
     "task": "Скажи одним словом из скобок: сколько штук мебели?",
     "answers": [
      "We bought three pieces of furniture."
     ],
     "why": "Стол и два стула — *three pieces of furniture*.",
     "wrong": [
      {
       "a": [
        "We bought three pieces of furnitures.",
        "We bought three furnitures.",
        "We bought three piece of furniture."
       ],
       "why": "Считаем через pieces: *three pieces of furniture*, у furniture нет -s."
      }
     ],
     "other": "Начни с We bought three pieces of …",
     "retry": {
      "src": "Tom gave me three tips. (advice)",
      "task": "Скажи словом из скобок: сколько советов?",
      "answers": [
       "Tom gave me three pieces of advice."
      ],
      "why": "Три совета — *three pieces of advice*.",
      "wrong": [
       {
        "a": [
         "Tom gave me three pieces of advices.",
         "Tom gave me three advices.",
         "Tom gave me three piece of advice."
        ],
        "why": "Считаем через pieces: *three pieces of advice*, у advice нет -s."
       }
      ],
      "other": "Начни с Tom gave me three pieces of …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Неисчисляемые — без a/an, без -s, глагол *is*. Предметы, игры, болезни на -s — тоже *is*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Неисчисляемые: без a/an и -s, глагол is.",
     "rows": [
      {
       "s": "Maths is my favourite subject.",
       "ok": true,
       "why": "*maths* — предмет, глагол is. Всё верно.",
       "brief": "maths — is."
      },
      {
       "s": "Can you give me some informations?",
       "ok": false,
       "why": "У *information* нет -s: some *information*.",
       "brief": "Нужно information."
      },
      {
       "s": "Our luggage is very heavy.",
       "ok": true,
       "why": "*luggage* — неисчисляемое, глагол is. Всё верно.",
       "brief": "luggage — is."
      },
      {
       "s": "There were a lot of furnitures in the room.",
       "ok": false,
       "why": "*furniture* — без -s и с глаголом в ед. ч.: There *was* a lot of *furniture*…",
       "brief": "Нужно was … furniture."
      },
      {
       "s": "She has made great progress in English.",
       "ok": true,
       "why": "*progress* — неисчисляемое, без a и -s. Всё верно.",
       "brief": "progress — без a."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Неисчисляемые: без a/an и -s, глагол is.",
      "rows": [
       {
        "s": "Physics are difficult for me.",
        "ok": false,
        "why": "*physics* — предмет, глагол *is*: Physics *is* difficult…",
        "brief": "Нужно is."
       },
       {
        "s": "I need some advice.",
        "ok": true,
        "why": "*some advice* — верно, без a и -s.",
        "brief": "some advice."
       },
       {
        "s": "Dominoes is an old game.",
        "ok": true,
        "why": "*dominoes* — название игры, глагол is. Всё верно.",
        "brief": "Игра — is."
       },
       {
        "s": "I've got two good news!",
        "ok": false,
        "why": "*news* не считается: two *pieces of* good news.",
        "brief": "Нужно two pieces of news."
       },
       {
        "s": "Snow is falling outside.",
        "ok": true,
        "why": "*snow* — неисчисляемое, глагол is. Всё верно.",
        "brief": "snow — is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "У неисчисляемых нет -s: advice, information, luggage, furniture. Предметы, игры, болезни на -s — глагол *is*.",
   "items": [
    {
     "s": "She gave me some useful advices.",
     "bad": 5,
     "fix": [
      "advice"
     ],
     "why": "У *advice* нет -s: some useful *advice*.",
     "wrong": [
      {
       "a": [
        "advise"
       ],
       "why": "*advise* — глагол «советовать». Существительное «совет» — *advice*."
      }
     ],
     "pick": {
      "3": "*some* — верно: some advice."
     },
     "retry": {
      "s": "We need more informations about the trip.",
      "bad": 3,
      "fix": [
       "information"
      ],
      "why": "У *information* нет -s: more *information*.",
      "pick": {
       "2": "*more* — верно: more information."
      }
     }
    },
    {
     "s": "Darts are my brother's favourite game.",
     "bad": 1,
     "fix": [
      "is"
     ],
     "why": "*darts* — игра, глагол *is*.",
     "pick": {
      "0": "*Darts* — верно: игра так и называется, с -s."
     },
     "retry": {
      "s": "Flu are very common in winter.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "why": "*flu* — болезнь, неисчисляемое: глагол *is*.",
      "pick": {
       "0": "*Flu* — верно: грипп."
      }
     }
    },
    {
     "s": "Let me help you with your luggages.",
     "bad": 6,
     "fix": [
      "luggage"
     ],
     "why": "У *luggage* нет -s: your *luggage*.",
     "pick": {
      "5": "*your* — верно: your luggage."
     },
     "retry": {
      "s": "Dad has bought some new furnitures.",
      "bad": 5,
      "fix": [
       "furniture"
      ],
      "why": "У *furniture* нет -s: some new *furniture*.",
      "pick": {
       "3": "*some* — верно: some furniture."
      }
     }
    }
   ]
  }
 ]
};
