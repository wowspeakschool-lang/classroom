/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-articles-the-names",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Articles (a/an/the/zero)",
 "title": "Articles: the Hilton, Harrods, the Smiths, the rich",
 "memo": {
  "rule": "*the* ставим перед названиями отелей, театров, кинотеатров, музеев, ресторанов и газет, перед фамилией всей семьи (*the Smiths*) и перед прилагательным, когда речь о группе людей (*the rich*). {r:Без артикля} — магазины, вокзалы, аэропорты, соборы, где первое слово — имя человека или места (*Harrods, Victoria Station*).",
  "table": {
   "title": "Названия мест",
   "head": [
    "{g:the}",
    "{r:без артикля}"
   ],
   "rows": [
    [
     "отели, театры, кино, музеи, рестораны, газеты:\n{g:the} Ritz, {g:the} Bolshoi,\n{g:the} Odeon, {g:the} Louvre,\n{g:the} Times",
     "магазины, вокзалы, аэропорты —\nпервое слово — имя человека или места:\nHarrods, McDonald's,\nVictoria Station,\nGlasgow Airport"
    ],
    [
     "но: {g:the} White House\n(white — не имя)",
     ""
    ]
   ]
  },
  "tables": [
   {
    "title": "Люди",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Вся семья",
      "{g:the} Smiths = мистер и миссис Смит с детьми\nWe visited {g:the} Browns.\nМы ходили в гости к Браунам."
     ],
     [
      "Титул",
      "{g:the} President, {g:the} Queen\nно с именем — без the: Queen Elizabeth"
     ],
     [
      "Группа людей",
      "{g:the} rich — богатые\n{g:the} elderly — пожилые люди\n{g:the} poor, {g:the} young\nглагол как для многих: The young {o:are}…"
     ]
    ]
   },
   {
    "title": "Обо всём виде сразу",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:the} + один",
      "{b:The} tiger is in danger.\nТигр (как вид) под угрозой."
     ],
     [
      "{b:a} + один",
      "{b:A} tiger is a big cat.\nТигр (любой) — большая кошка."
     ],
     [
      "много —\nбез the",
      "Tigers live in Asia.\nТигры живут в Азии."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We stayed at Hilton.",
    "good": "We stayed at the Hilton.",
    "why": "Отель — с *the*."
   },
   {
    "bad": "Mum went shopping at the Harrods.",
    "good": "Mum went shopping at Harrods.",
    "why": "Название с именем ('s) — без артикля."
   },
   {
    "bad": "The elephants are clever animals.",
    "good": "Elephants are clever animals.",
    "why": "Обо всех слонах — без the."
   }
  ],
  "remember": "Отели, театры, музеи, газеты → {g:the}. Магазин, вокзал, аэропорт с именем в начале (Harrods, Victoria Station) → {r:без артикля}. Вся семья — {g:the} Smiths, группа людей — {g:the} rich.",
  "note": "Обо всём виде: *The tiger* is in danger = *Tigers* are in danger. А *the tigers* — это конкретные тигры, например в нашем зоопарке.",
  "examples": [
   {
    "en": "We stayed at the Hilton and saw a musical at the Palladium.",
    "ru": "Мы жили в «Хилтоне» и смотрели мюзикл в «Палладиуме»."
   },
   {
    "en": "Our train left from Victoria Station at nine.",
    "ru": "Наш поезд отправился с вокзала Виктория в девять."
   },
   {
    "en": "The Browns are spending their holiday in Scotland.",
    "ru": "Брауны проводят отпуск в Шотландии."
   },
   {
    "en": "The hotel has special rooms for the elderly.",
    "ru": "В отеле есть специальные номера для пожилых людей."
   },
   {
    "en": "The dolphin is a very clever animal.",
    "ru": "Дельфин — очень умное животное."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "the или без артикля?",
   "say": "Выбери вариант.",
   "hint": "Отель, театр, вся семья → *the*. Первое слово — имя (Harrods, Victoria Station) → без артикля. Обо всём виде — *the* + ед. ч. или мн. ч. без the.",
   "items": [
    {
     "q": "Last night we saw a ballet at ___ Bolshoi Theatre.",
     "opts": [
      {
       "t": "the",
       "ok": true,
       "why": "Театр — с *the*: *the Bolshoi Theatre*."
      },
      {
       "t": "без артикля",
       "why": "Перед названием театра нужен *the*: *the Bolshoi Theatre*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "*a* перед названием не ставят. Театр — *the Bolshoi Theatre*."
      }
     ],
     "retry": {
      "q": "On our last night in London we had dinner at ___ Ritz.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Отель — с *the*: *the Ritz*."
       },
       {
        "t": "без артикля",
        "why": "Перед названием отеля нужен *the*: *the Ritz*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "*a* перед названием не ставят. Отель — *the Ritz*."
       }
      ]
     }
    },
    {
     "q": "Mum bought me a jacket at ___ Harrods.",
     "opts": [
      {
       "t": "без артикля",
       "ok": true,
       "why": "Название с именем ('s) — без артикля: *at Harrods*.",
       "fill": ""
      },
      {
       "t": "the",
       "why": "*Harrods* — от фамилии Harrod, поэтому без артикля."
      },
      {
       "t": "a",
       "why": "*a* перед названием не ставят: *at Harrods*."
      }
     ],
     "retry": {
      "q": "Our train leaves from ___ Victoria Station at ten.",
      "opts": [
       {
        "t": "без артикля",
        "ok": true,
        "why": "Вокзал с именем — без артикля: *Victoria Station*.",
        "fill": ""
       },
       {
        "t": "the",
        "why": "Первое слово — имя (Victoria), поэтому без артикля: *Victoria Station*."
       },
       {
        "t": "a",
        "why": "*a* перед названием не ставят: *Victoria Station*."
       }
      ]
     }
    },
    {
     "q": "___ Smiths have invited us to their house by the sea.",
     "opts": [
      {
       "t": "The",
       "ok": true,
       "why": "Вся семья по фамилии — *the Smiths*."
      },
      {
       "t": "без артикля",
       "why": "Когда говорим о всей семье, нужен *the*: *The Smiths*.",
       "fill": ""
      },
      {
       "t": "A",
       "why": "*a* — «какой-то один». Вся семья — *The Smiths*."
      }
     ],
     "retry": {
      "q": "We're spending a week with ___ Browns in Devon.",
      "opts": [
       {
        "t": "the",
        "ok": true,
        "why": "Вся семья по фамилии — *the Browns*."
       },
       {
        "t": "без артикля",
        "why": "Когда говорим о всей семье, нужен *the*: *the Browns*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "*a* — «какой-то один». Вся семья — *the Browns*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — обо всех тиграх вообще?",
     "opts": [
      {
       "t": "The tiger is in danger.",
       "ok": true,
       "why": "*the* + ед. ч. — обо всём виде: «тигр (как вид) под угрозой»."
      },
      {
       "t": "The tigers are in danger.",
       "why": "*the tigers* — конкретные тигры (например, в этом зоопарке). Обо всём виде — *The tiger* или *Tigers*."
      },
      {
       "t": "Tiger is in danger.",
       "why": "Одно существительное без артикля нельзя. Обо всём виде — *The tiger*."
      }
     ],
     "retry": {
      "q": "Какое предложение — обо всех дельфинах вообще?",
      "opts": [
       {
        "t": "The dolphin is a clever animal.",
        "ok": true,
        "why": "*the* + ед. ч. — обо всём виде: «дельфин — умное животное»."
       },
       {
        "t": "The dolphins are clever animals.",
        "why": "*the dolphins* — конкретные дельфины (например, в этом аквапарке). Обо всём виде — *The dolphin* или *Dolphins*."
       },
       {
        "t": "Dolphin is a clever animal.",
        "why": "Одно существительное без артикля нельзя. Обо всём виде — *The dolphin*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С the или без?",
   "say": "Разложи названия по столбикам.",
   "hint": "Отель, кинотеатр, музей, газета → *the* (даже если в названии фамилия: the Hilton). Магазин, вокзал, аэропорт, собор, где первое слово — имя человека или места → без артикля.",
   "items": [
    {
     "cols": [
      "С the",
      "Без артикля"
     ],
     "cards": [
      {
       "t": "Hilton (отель)",
       "c": 0,
       "why": "Отель — с the: *the Hilton*."
      },
      {
       "t": "Louvre (музей)",
       "c": 0,
       "why": "Музей — с the: *the Louvre*."
      },
      {
       "t": "Times (газета)",
       "c": 0,
       "why": "Газета — с the: *the Times*."
      },
      {
       "t": "Harrods (магазин)",
       "c": 1,
       "why": "Название с именем ('s) — без артикля: *Harrods*."
      },
      {
       "t": "Victoria Station (вокзал)",
       "c": 1,
       "why": "Первое слово — имя: *Victoria Station*."
      },
      {
       "t": "Heathrow Airport (аэропорт)",
       "c": 1,
       "why": "Первое слово — название места: *Heathrow Airport*."
      }
     ],
     "why": "Отели, музеи, газеты → *the*. Магазины, вокзалы, аэропорты с именем человека или места → без артикля.",
     "retry": {
      "cols": [
       "С the",
       "Без артикля"
      ],
      "cards": [
       {
        "t": "Ritz (отель)",
        "c": 0,
        "why": "Отель — с the: *the Ritz*."
       },
       {
        "t": "Odeon (кинотеатр)",
        "c": 0,
        "why": "Кинотеатр — с the: *the Odeon*."
       },
       {
        "t": "Guardian (газета)",
        "c": 0,
        "why": "Газета — с the: *the Guardian*."
       },
       {
        "t": "McDonald's (кафе)",
        "c": 1,
        "why": "Название с именем ('s) — без артикля: *McDonald's*."
       },
       {
        "t": "Gatwick Airport (аэропорт)",
        "c": 1,
        "why": "Первое слово — название места: *Gatwick Airport*."
       },
       {
        "t": "St Paul's Cathedral (собор)",
        "c": 1,
        "why": "Первое слово — имя святого: *St Paul's Cathedral*."
       }
      ],
      "why": "Отели, кинотеатры, газеты → *the*. Кафе, аэропорты, соборы с именем человека или места → без артикля."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши с the или без",
   "say": "Впиши слова из скобок — с the или без него.",
   "hint": "Группа людей (the rich), вся семья (the Smiths), газета, музей → *the*.",
   "items": [
    {
     "q": "The hotel has a special lift for ___ (elderly).",
     "answers": [
      "the elderly",
      "elderly people"
     ],
     "why": "Группа людей — *the* + прилагательное: *the elderly* (пожилые люди).",
     "wrong": [
      {
       "a": [
        "elderly"
       ],
       "why": "Одно прилагательное без the не обозначает людей. Нужно *the elderly*."
      },
      {
       "a": [
        "an elderly"
       ],
       "why": "*an elderly* — «какой-то пожилой…», нужно существительное. Вся группа — *the elderly*."
      }
     ],
     "other": "Два слова: the + elderly.",
     "retry": {
      "q": "This charity helps ___ (poor) in our city.",
      "answers": [
       "the poor",
       "poor people"
      ],
      "why": "Группа людей — *the* + прилагательное: *the poor* (бедные).",
      "wrong": [
       {
        "a": [
         "poor"
        ],
        "why": "Одно прилагательное без the не обозначает людей. Нужно *the poor*."
       },
       {
        "a": [
         "a poor"
        ],
        "why": "*a poor* — «какой-то бедный…», нужно существительное. Вся группа — *the poor*."
       }
      ],
      "other": "Два слова: the + poor."
     }
    },
    {
     "q": "We spent the weekend with ___ (Johnsons), our neighbours from London.",
     "answers": [
      "the Johnsons"
     ],
     "why": "Вся семья по фамилии — *the Johnsons*.",
     "wrong": [
      {
       "a": [
        "Johnsons"
       ],
       "why": "Когда говорим о всей семье, нужен *the*: *the Johnsons*."
      },
      {
       "a": [
        "the Johnson"
       ],
       "why": "Вся семья — фамилия во мн. ч.: *the Johnsons*."
      }
     ],
     "other": "Два слова: the + фамилия.",
     "retry": {
      "q": "___ (Taylors) are coming to stay with us in July.",
      "answers": [
       "The Taylors"
      ],
      "why": "Вся семья по фамилии — *The Taylors*.",
      "wrong": [
       {
        "a": [
         "Taylors"
        ],
        "why": "Когда говорим о всей семье, нужен *the*: *The Taylors*."
       },
       {
        "a": [
         "The Taylor"
        ],
        "why": "Вся семья — фамилия во мн. ч.: *The Taylors*."
       }
      ],
      "other": "Два слова: The + фамилия."
     }
    },
    {
     "q": "My dad reads ___ (Times) every morning.",
     "answers": [
      "the Times"
     ],
     "why": "Газета — с *the*: *the Times*.",
     "wrong": [
      {
       "a": [
        "Times",
        "a Times"
       ],
       "why": "Перед названием газеты нужен *the*: *the Times*."
      }
     ],
     "other": "Впиши Times — подумай, нужен ли артикль.",
     "retry": {
      "q": "Have you ever been to ___ (British Museum)?",
      "answers": [
       "the British Museum"
      ],
      "why": "Музей — с *the*: *the British Museum*.",
      "wrong": [
       {
        "a": [
         "British Museum",
         "a British Museum"
        ],
        "why": "Перед названием музея нужен *the*: *the British Museum*."
       }
      ],
      "other": "Впиши British Museum — подумай, нужен ли артикль."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выходные в Лондоне",
   "hint": "Отель, музей, вся семья → *the*. Название с именем человека или места (Harrods, King's Cross Station) → без артикля («—»).",
   "items": [
    {
     "names": [
      "Alice",
      "Jack"
     ],
     "scene": "Джек вернулся из Лондона, Элис расспрашивает его.",
     "lines": [
      {
       "who": 0,
       "t": "So, how was London? Where did you stay?"
      },
      {
       "who": 1,
       "t": "At ___ Savoy, right next to the river.",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Отель — с *the*: *the Savoy*."
        },
        {
         "t": "—",
         "why": "Перед названием отеля нужен *the*: *the Savoy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Did you go to any museums?"
      },
      {
       "who": 1,
       "t": "Yes, we spent a whole day at ___ British Museum.",
       "opts": [
        {
         "t": "the",
         "ok": true,
         "why": "Музей — с *the*: *the British Museum*."
        },
        {
         "t": "—",
         "why": "Перед названием музея нужен *the*: *the British Museum*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And did you go shopping?"
      },
      {
       "who": 1,
       "t": "Mum did. She went to ___ Harrods and spent a fortune!",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Название с именем ('s) — без артикля: *Harrods*."
        },
        {
         "t": "the",
         "why": "*Harrods* — от фамилии Harrod, поэтому без артикля."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! How did you get home?"
      },
      {
       "who": 1,
       "t": "By train from ___ King's Cross Station.",
       "opts": [
        {
         "t": "—",
         "ok": true,
         "why": "Первое слово — название места (King's Cross), поэтому без артикля."
        },
        {
         "t": "the",
         "why": "Вокзал с названием места — без артикля: *King's Cross Station*."
        }
       ]
      }
     ],
     "why": "the Savoy (отель), the British Museum (музей) — с the; Harrods, King's Cross Station — с именем, без артикля.",
     "retry": {
      "names": [
       "Nick",
       "Zoe"
      ],
      "scene": "Зои вернулась из Эдинбурга, Ник расспрашивает её.",
      "lines": [
       {
        "who": 0,
        "t": "How was your trip to Edinburgh?"
       },
       {
        "who": 1,
        "t": "Great! We stayed at ___ Balmoral Hotel.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Отель — с *the*: *the Balmoral Hotel*."
         },
         {
          "t": "—",
          "why": "Перед названием отеля нужен *the*: *the Balmoral Hotel*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How did you get there?"
       },
       {
        "who": 1,
        "t": "We flew to ___ Edinburgh Airport.",
        "opts": [
         {
          "t": "—",
          "ok": true,
          "why": "Первое слово — название места (Edinburgh), поэтому без артикля."
         },
         {
          "t": "the",
          "why": "Аэропорт с названием места — без артикля: *Edinburgh Airport*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you see a show?"
       },
       {
        "who": 1,
        "t": "Yes, a musical at ___ Playhouse.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Театр — с *the*: *the Playhouse*."
         },
         {
          "t": "—",
          "why": "Перед названием театра нужен *the*: *the Playhouse*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you stay with anyone?"
       },
       {
        "who": 1,
        "t": "No, but we visited ___ Campbells, Dad's old friends.",
        "opts": [
         {
          "t": "the",
          "ok": true,
          "why": "Вся семья по фамилии — *the Campbells*."
         },
         {
          "t": "—",
          "why": "Когда говорим о всей семье, нужен *the*: *the Campbells*."
         }
        ]
       }
      ],
      "why": "the Balmoral Hotel, the Playhouse, the Campbells — с the; Edinburgh Airport — с названием места, без артикля."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спрятался the?",
   "hint": "the нужен перед отелем, театром, галереей, газетой, всей семьёй, группой людей (the young).",
   "items": [
    {
     "task": "Из рассказа убрали все *the*. Нажми на слова, перед которыми он нужен.",
     "text": "In London we stayed at Hilton near Hyde Park. We saw a musical at Palladium and went shopping at Harrods. On Sunday Wilsons, our friends from Brighton, met us at Victoria Station.",
     "ok": [
      5,
      14,
      22
     ],
     "notes": {
      "7": "Парк — без артикля: *Hyde Park*.",
      "19": "Название с именем ('s) — без артикля: *Harrods*.",
      "30": "Вокзал с именем — без артикля: *Victoria Station*."
     },
     "why": "*the Hilton* — отель, *the Palladium* — театр, *the Wilsons* — вся семья.",
     "retry": {
      "task": "Из рассказа убрали все *the*. Нажми на слова, перед которыми он нужен.",
      "text": "Every morning Grandad reads Times at breakfast. Yesterday he took us to National Gallery and then to McDonald's for lunch. He says young don't read newspapers any more.",
      "ok": [
       4,
       12,
       22
      ],
      "notes": {
       "17": "Название с именем ('s) — без артикля: *McDonald's*."
      },
      "why": "*the Times* — газета, *the National Gallery* — галерея, *the young* — группа людей (молодёжь)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении пропущен the. Нажми на слово, перед которым он нужен, и впиши его вместе с the.",
   "hint": "Вся семья — *the* + фамилия во мн. ч. Группа людей — *the* + прилагательное.",
   "items": [
    {
     "s": "We're having dinner with Smiths tonight.",
     "bad": 4,
     "fix": [
      "the Smiths"
     ],
     "why": "Вся семья по фамилии — *the Smiths*.",
     "wrong": [
      {
       "a": [
        "a Smiths",
        "the Smith"
       ],
       "why": "Вся семья — *the* + фамилия во мн. ч.: *the Smiths*."
      }
     ],
     "pick": {
      "0": "*We're having* — на месте. Ошибка — перед фамилией."
     },
     "retry": {
      "s": "Robinsons are going to Spain this summer.",
      "bad": 0,
      "fix": [
       "The Robinsons"
      ],
      "why": "Вся семья по фамилии — *The Robinsons*.",
      "wrong": [
       {
        "a": [
         "A Robinsons",
         "The Robinson"
        ],
        "why": "Вся семья — *The* + фамилия во мн. ч.: *The Robinsons*."
       }
      ],
      "pick": {
       "2": "*are going* — на месте. Ошибка — перед фамилией."
      }
     }
    },
    {
     "s": "This bus is free for elderly.",
     "bad": 5,
     "fix": [
      "the elderly"
     ],
     "why": "Группа людей — *the* + прилагательное: *the elderly*.",
     "wrong": [
      {
       "a": [
        "an elderly",
        "elderlies"
       ],
       "why": "Пожилые люди как группа — *the elderly*, без -s."
      }
     ],
     "pick": {
      "0": "*This bus* — на месте. Ошибка — в конце предложения."
     },
     "retry": {
      "s": "The new hospital will help poor.",
      "bad": 5,
      "fix": [
       "the poor"
      ],
      "why": "Группа людей — *the* + прилагательное: *the poor*.",
      "wrong": [
       {
        "a": [
         "a poor",
         "poors"
        ],
        "why": "Бедные люди как группа — *the poor*, без -s."
       }
      ],
      "pick": {
       "3": "*will help* — на месте. Ошибка — в конце предложения."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Отели, музеи, газеты, семьи — с the. Магазин, вокзал, аэропорт с именем человека или места в начале — без the.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "the Harrods",
       "ok": true,
       "why": "Название с именем ('s) — без артикля: *Harrods*. Эта карточка лишняя."
      },
      {
       "t": "the Hilton",
       "why": "Отель — с the. Верно."
      },
      {
       "t": "the Louvre",
       "why": "Музей — с the. Верно."
      },
      {
       "t": "the Times",
       "why": "Газета — с the. Верно."
      },
      {
       "t": "the Smiths",
       "why": "Вся семья — с the. Верно."
      }
     ],
     "why": "Отели, музеи, газеты, семьи — с the; Harrods — название с именем, без артикля.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "the Gatwick Airport",
        "ok": true,
        "why": "Первое слово — название места: *Gatwick Airport*, без артикля. Эта карточка лишняя."
       },
       {
        "t": "the Ritz",
        "why": "Отель — с the. Верно."
       },
       {
        "t": "the Odeon",
        "why": "Кинотеатр — с the. Верно."
       },
       {
        "t": "the Guardian",
        "why": "Газета — с the. Верно."
       },
       {
        "t": "the elderly",
        "why": "Группа людей — с the. Верно."
       }
      ],
      "why": "Отели, кинотеатры, газеты, группы людей — с the; Gatwick Airport — с названием места, без артикля."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение по подсказке.",
   "hint": "Вся семья — *the* + фамилия + s. Обо всём виде — *the* + ед. ч., и глагол как для одного.",
   "items": [
    {
     "src": "Mr and Mrs Green and their children live next door.",
     "task": "Скажи короче: … live next door.",
     "answers": [
      "The Greens live next door."
     ],
     "why": "Вся семья — *the* + фамилия во мн. ч.: *The Greens*.",
     "wrong": [
      {
       "a": [
        "Greens live next door."
       ],
       "why": "Когда говорим о всей семье, нужен *the*: *The Greens*."
      },
      {
       "a": [
        "The Green live next door.",
        "The Green lives next door."
       ],
       "why": "Вся семья — фамилия во мн. ч.: *The Greens*."
      }
     ],
     "other": "The + фамилия + s …",
     "retry": {
      "src": "Mr and Mrs Parker and their kids are on holiday in Italy.",
      "task": "Скажи короче: … are on holiday in Italy.",
      "answers": [
       "The Parkers are on holiday in Italy."
      ],
      "why": "Вся семья — *the* + фамилия во мн. ч.: *The Parkers*.",
      "wrong": [
       {
        "a": [
         "Parkers are on holiday in Italy."
        ],
        "why": "Когда говорим о всей семье, нужен *the*: *The Parkers*."
       },
       {
        "a": [
         "The Parker are on holiday in Italy.",
         "The Parker is on holiday in Italy."
        ],
        "why": "Вся семья — фамилия во мн. ч.: *The Parkers*."
       }
      ],
      "other": "The + фамилия + s …"
     }
    },
    {
     "src": "Tigers are in danger.",
     "task": "Скажи о тиграх как о виде с the: The …",
     "answers": [
      "The tiger is in danger."
     ],
     "why": "Обо всём виде — *the* + ед. ч.: *The tiger is…*",
     "wrong": [
      {
       "a": [
        "The tigers are in danger."
       ],
       "why": "*the tigers* — конкретные тигры. Обо всём виде — *The tiger*."
      },
      {
       "a": [
        "The tiger are in danger."
       ],
       "why": "*the tiger* — ед. ч., поэтому *is*."
      }
     ],
     "other": "The tiger …",
     "retry": {
      "src": "Pandas eat bamboo.",
      "task": "Скажи о пандах как о виде с the: The …",
      "answers": [
       "The panda eats bamboo."
      ],
      "why": "Обо всём виде — *the* + ед. ч.: *The panda eats…*",
      "wrong": [
       {
        "a": [
         "The pandas eat bamboo."
        ],
        "why": "*the pandas* — конкретные панды. Обо всём виде — *The panda*."
       },
       {
        "a": [
         "The panda eat bamboo."
        ],
        "why": "*the panda* — ед. ч., поэтому *eats*."
       }
      ],
      "other": "The panda …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Отели, театры, газеты, семьи → *the*. Названия с именем → без артикля. Обо всём виде — не *the* + мн. ч.",
   "items": [
    {
     "q": "Правильно ли употреблён артикль?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We stayed at the Ritz in London.",
       "ok": true,
       "why": "Всё верно: отель — *the Ritz*.",
       "brief": "Отель — с the."
      },
      {
       "s": "Let's meet at the Victoria Station.",
       "ok": false,
       "why": "Вокзал с именем — без артикля: *at Victoria Station*.",
       "brief": "Название с именем — без the."
      },
      {
       "s": "The President is visiting our city next week.",
       "ok": true,
       "why": "Всё верно: титул без имени — *the President*.",
       "brief": "Титул без имени — с the."
      },
      {
       "s": "The elderly often need help with shopping.",
       "ok": true,
       "why": "Всё верно: группа людей — *the elderly*, глагол *need*.",
       "brief": "Группа людей — the elderly."
      },
      {
       "s": "The whales are the biggest animals on Earth.",
       "ok": false,
       "why": "Обо всех китах — без the: *Whales are…* (или *The whale is…*).",
       "brief": "Обо всём виде — не the + мн. ч."
      },
      {
       "s": "My dad buys Guardian every day.",
       "ok": false,
       "why": "Газета — с the: *buys the Guardian*.",
       "brief": "Газета — с the."
      }
     ],
     "why": "Отели, газеты, титулы без имени, группы людей → *the*. Названия с именем → без артикля. Обо всём виде — *the whale* или *whales*.",
     "retry": {
      "q": "Правильно ли употреблён артикль?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We saw Swan Lake at the Bolshoi.",
        "ok": true,
        "why": "Всё верно: театр — *the Bolshoi*.",
        "brief": "Театр — с the."
       },
       {
        "s": "Is there a café at the Heathrow Airport?",
        "ok": false,
        "why": "Аэропорт с названием места — без артикля: *at Heathrow Airport*.",
        "brief": "Название с местом — без the."
       },
       {
        "s": "Last year the King Charles visited our town.",
        "ok": false,
        "why": "С именем титул идёт без артикля: *King Charles visited…*",
        "brief": "Титул с именем — без the."
       },
       {
        "s": "The dolphin is a very clever animal.",
        "ok": true,
        "why": "Всё верно: обо всём виде — *the* + ед. ч.",
        "brief": "the + ед. ч. — обо всём виде."
       },
       {
        "s": "The young needs more places to do sport.",
        "ok": false,
        "why": "*the young* — молодые люди, их много: *The young need…*",
        "brief": "the young — глагол как для многих."
       },
       {
        "s": "We bought presents at the Harrods.",
        "ok": false,
        "why": "Название с именем ('s) — без артикля: *at Harrods*.",
        "brief": "Harrods — без the."
       }
      ],
      "why": "Театры → *the*; титул с именем — без the; the young — глагол как для многих; Harrods, Heathrow Airport — без артикля."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Вся семья — *the* + фамилия во мн. ч. Группа людей — *the* + прилагательное.",
   "items": [
    {
     "ru": "Тейлоры пригласили нас на ужин.",
     "words": [
      "The",
      "Taylors",
      "invited",
      "us",
      "to",
      "dinner"
     ],
     "extra": [
      "Taylor"
     ],
     "answer": "The Taylors invited us to dinner.",
     "why": "Вся семья — *the Taylors*.",
     "extraWhy": {
      "Taylor": "Вся семья — фамилия во мн. ч.: *the Taylors*."
     },
     "wrong": [],
     "retry": {
      "ru": "Брауны купили дом у моря.",
      "words": [
       "The",
       "Browns",
       "bought",
       "a",
       "house",
       "by",
       "the",
       "sea"
      ],
      "extra": [
       "Brown"
      ],
      "answer": "The Browns bought a house by the sea.",
      "why": "Вся семья — *the Browns*.",
      "extraWhy": {
       "Brown": "Вся семья — фамилия во мн. ч.: *the Browns*."
      },
      "wrong": []
     }
    },
    {
     "ru": "Этот автобус бесплатный для пожилых людей.",
     "words": [
      "This",
      "bus",
      "is",
      "free",
      "for",
      "the",
      "elderly"
     ],
     "extra": [
      "a"
     ],
     "answer": "This bus is free for the elderly.",
     "why": "Группа людей — *the elderly*.",
     "extraWhy": {
      "a": "Пожилые люди как группа — *the elderly*, а не a."
     },
     "wrong": [],
     "retry": {
      "ru": "Эта больница помогает бедным.",
      "words": [
       "This",
       "hospital",
       "helps",
       "the",
       "poor"
      ],
      "extra": [
       "a"
      ],
      "answer": "This hospital helps the poor.",
      "why": "Группа людей — *the poor*.",
      "extraWhy": {
       "a": "Бедные люди как группа — *the poor*, а не a."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
