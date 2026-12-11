/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-perfect-vs-past-simple",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect vs Past Simple",
 "title": "Present Perfect или Past Simple: когда и до сих пор ли?",
 "memo": {
  "rule": "{b:Past Simple} — сказано, *когда* это было, или действие *уже закончилось*. {p:Present Perfect} — время *не сказано* или действие *длится до сих пор*.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}",
    "{p:Present Perfect}"
   ],
   "rows": [
    [
     "Когда?",
     "*сказано*: yesterday, ago, last year, in 2019\nLiz {b:watched} a film yesterday.\nЛиз посмотрела фильм вчера.",
     "*не сказано*\nLiz {p:has watched} the film.\nЛиз посмотрела этот фильм (когда — неважно)."
    ],
    [
     "*for*",
     "*закончилось*\nPaul {b:had} an earache for a week.\nУ Пола неделю болело ухо (уже прошло).",
     "*длится до сих пор*\nPaul{p:'s lived} here for two years.\nПол живёт здесь два года (и сейчас)."
    ],
    [
     "?",
     "{b:When did} you {b:meet} her?\nКогда ты с ней познакомился?",
     "How long {p:have} you {p:known} her?\nСколько ты её знаешь?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I have met my best friend in 2018.",
    "good": "I met my best friend in 2018.",
    "why": "Сказано когда (*in 2018*) — только Past Simple."
   },
   {
    "bad": "We know each other for ten years.",
    "good": "We've known each other for ten years.",
    "why": "Длится до сих пор — *have + V3*, а не know."
   },
   {
    "bad": "When have you moved here?",
    "good": "When did you move here?",
    "why": "Вопрос *When?* — всегда Past Simple."
   }
  ],
  "remember": "Спроси себя: сказано, *когда*? Или это *уже закончилось*? → {b:Past Simple}. Время не сказано или *длится до сих пор* → {p:have / has + V3}.",
  "note": "По-русски «Я знаю её три года» — настоящее время, а по-английски — Present Perfect: I've known her for three years.",
  "examples": [
   {
    "en": "Liz watched a film yesterday.",
    "ru": "Лиз посмотрела фильм вчера."
   },
   {
    "en": "Liz has watched the film.",
    "ru": "Лиз посмотрела этот фильм (когда — неважно)."
   },
   {
    "en": "Paul had an earache for a week.",
    "ru": "У Пола неделю болело ухо (теперь уже не болит)."
   },
   {
    "en": "Paul has lived here for two years.",
    "ru": "Пол живёт здесь два года (и сейчас тоже)."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "q": "My cousin Kate ___ to Canada two years ago.",
     "opts": [
      {
       "t": "moved",
       "why": "*two years ago* — сказано когда → Past Simple: moved.",
       "ok": true
      },
      {
       "t": "has moved",
       "why": "С *ago* (сказано когда) Present Perfect не ставят → moved."
      },
      {
       "t": "moves",
       "why": "moves — так говорят о том, что бывает обычно. Это было два года назад → moved."
      }
     ],
     "retry": {
      "q": "Grandpa ___ his first car in 1969.",
      "opts": [
       {
        "t": "bought",
        "why": "*in 1969* — сказано когда → Past Simple: bought.",
        "ok": true
       },
       {
        "t": "has bought",
        "why": "С *in 1969* (сказано когда) Present Perfect не ставят → bought."
       },
       {
        "t": "buys",
        "why": "buys — так говорят о том, что бывает обычно. Это было в 1969 году → bought."
       }
      ]
     }
    },
    {
     "q": "I ___ Mark since primary school, and he's still my best friend.",
     "opts": [
      {
       "t": "have known",
       "why": "Знакомы с начальной школы и до сих пор (*since*, *still*) → have known.",
       "ok": true
      },
      {
       "t": "knew",
       "why": "knew — знакомство закончилось. А они друзья до сих пор → have known."
      },
      {
       "t": "know",
       "why": "По-русски «знаю с начальной школы», но если длится с прошлого до сих пор, по-английски — have known."
      }
     ],
     "retry": {
      "q": "My parents ___ in this house for twenty years. They love it here.",
      "opts": [
       {
        "t": "have lived",
        "why": "Живут там до сих пор (*They love it here*) → have lived.",
        "ok": true
       },
       {
        "t": "lived",
        "why": "lived — уже не живут. А они живут там до сих пор → have lived."
       },
       {
        "t": "live",
        "why": "По-русски «живут двадцать лет», но если длится с прошлого до сих пор, по-английски — have lived."
       }
      ]
     }
    },
    {
     "q": "Lucy ___ a bad cold for a week, but she's fine now.",
     "opts": [
      {
       "t": "had",
       "why": "Простуда длилась неделю и *закончилась* (she's fine now) → had.",
       "ok": true
      },
      {
       "t": "has had",
       "why": "has had — болела бы до сих пор. А она уже здорова → had."
      },
      {
       "t": "has",
       "why": "has — «у неё есть сейчас». А простуда уже прошла → had."
      }
     ],
     "retry": {
      "q": "Tom ___ in Leeds for three years when he was a child. Now he lives in London.",
      "opts": [
       {
        "t": "lived",
        "why": "Жил в Лидсе три года, и это *закончилось* (теперь он в Лондоне) → lived.",
        "ok": true
       },
       {
        "t": "has lived",
        "why": "has lived — жил бы там до сих пор. А теперь он живёт в Лондоне → lived."
       },
       {
        "t": "lives",
        "why": "lives — живёт сейчас. А это было в детстве → lived."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Куда относится каждое предложение?",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "cols": [
      "Past Simple",
      "Present Perfect"
     ],
     "why": "Сказано когда или закончилось — Past Simple. Время не сказано или длится до сих пор — Present Perfect.",
     "cards": [
      {
       "t": "We got married in 2005.",
       "c": 0,
       "why": "*in 2005* — сказано когда → Past Simple."
      },
      {
       "t": "I've met your sister.",
       "c": 1,
       "why": "Когда — не сказано, важно само знакомство → Present Perfect."
      },
      {
       "t": "She had a headache all day yesterday.",
       "c": 0,
       "why": "*yesterday* — сказано когда, и уже прошло → Past Simple."
      },
      {
       "t": "They've been our neighbours for ten years.",
       "c": 1,
       "why": "Соседи до сих пор (*for ten years*) → Present Perfect."
      },
      {
       "t": "I saw Grandma last weekend.",
       "c": 0,
       "why": "*last weekend* — сказано когда → Past Simple."
      },
      {
       "t": "Have you ever had a row with your best friend?",
       "c": 1,
       "why": "*ever* — за всю жизнь, когда — не сказано → Present Perfect."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple",
       "Present Perfect"
      ],
      "why": "Сказано когда или закончилось — Past Simple. Время не сказано или длится до сих пор — Present Perfect.",
      "cards": [
       {
        "t": "My brother left home three years ago.",
        "c": 0,
        "why": "*three years ago* — сказано когда → Past Simple."
       },
       {
        "t": "I've read that novel about two sisters.",
        "c": 1,
        "why": "Когда — не сказано, важно, что прочитал → Present Perfect."
       },
       {
        "t": "He was ill for a month last winter.",
        "c": 0,
        "why": "Болел месяц прошлой зимой — уже закончилось → Past Simple."
       },
       {
        "t": "We've lived next door to the Browns since 2019.",
        "c": 1,
        "why": "Живут рядом до сих пор (*since 2019*) → Present Perfect."
       },
       {
        "t": "When did you two meet?",
        "c": 0,
        "why": "Вопрос *When?* → Past Simple."
       },
       {
        "t": "Amy has never argued with her mum.",
        "c": 1,
        "why": "*never* — ни разу за всю жизнь, время не сказано → Present Perfect."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple или Present Perfect. Сокращения тоже засчитаем.",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "q": "My grandparents ___ (get) married in 1975.",
     "answers": [
      "got"
     ],
     "why": "*in 1975* — сказано когда → Past Simple: got.",
     "wrong": [
      {
       "a": [
        "have got",
        "'ve got",
        "have gotten"
       ],
       "why": "С *in 1975* (сказано когда) Present Perfect не ставят → got."
      },
      {
       "a": [
        "get",
        "gets"
       ],
       "why": "Это было в прошлом (in 1975) → got: get – got – got."
      }
     ],
     "other": "Нужно got (Past Simple).",
     "retry": {
      "q": "My parents ___ (meet) at university in 1998.",
      "answers": [
       "met"
      ],
      "why": "*in 1998* — сказано когда → Past Simple: met.",
      "wrong": [
       {
        "a": [
         "have met",
         "'ve met"
        ],
        "why": "С *in 1998* (сказано когда) Present Perfect не ставят → met."
       },
       {
        "a": [
         "meet",
         "meeted"
        ],
        "why": "meet — неправильный глагол: meet – met – met. Это было в 1998 → met."
       }
      ],
      "other": "Нужно met (Past Simple)."
     }
    },
    {
     "q": "Aunt Sue and Uncle Bill ___ (be) married for twenty years, and they're still very happy.",
     "answers": [
      "have been",
      "'ve been"
     ],
     "why": "Женаты до сих пор (*still*) → have been.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "were — уже не женаты. А они до сих пор вместе → have been."
      },
      {
       "a": [
        "are"
       ],
       "why": "По-русски «женаты двадцать лет», но с for и «до сих пор» по-английски → have been."
      },
      {
       "a": [
        "has been"
       ],
       "why": "Aunt Sue and Uncle Bill — они (they) → have been."
      }
     ],
     "other": "Нужно have been.",
     "retry": {
      "q": "Ben ___ (know) Sam since they were five.",
      "answers": [
       "has known",
       "'s known"
      ],
      "why": "Знакомы с пяти лет и до сих пор (*since*) → has known.",
      "wrong": [
       {
        "a": [
         "knew"
        ],
        "why": "knew — знакомство закончилось. С since (с тех пор и до сих пор) → has known."
       },
       {
        "a": [
         "knows"
        ],
        "why": "По-русски «знает с пяти лет», но с since по-английски → has known."
       },
       {
        "a": [
         "have known"
        ],
        "why": "Ben — он (he) → has known."
       }
      ],
      "other": "Нужно has known."
     }
    },
    {
     "q": "Last month I ___ (have) a big row with my brother, but we made up the next day.",
     "answers": [
      "had"
     ],
     "why": "*Last month* — сказано когда, и ссора уже закончилась → had.",
     "wrong": [
      {
       "a": [
        "have had",
        "'ve had"
       ],
       "why": "С *last month* (сказано когда) Present Perfect не ставят → had."
      },
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Это было в прошлом (last month) → had."
      }
     ],
     "other": "Нужно had (Past Simple).",
     "retry": {
      "q": "We ___ (fall) out last week, but now we're friends again.",
      "answers": [
       "fell"
      ],
      "why": "*last week* — сказано когда, и ссора уже закончилась → fell.",
      "wrong": [
       {
        "a": [
         "have fallen",
         "'ve fallen"
        ],
        "why": "С *last week* (сказано когда) Present Perfect не ставят → fell."
       },
       {
        "a": [
         "fall",
         "falled"
        ],
        "why": "fall — неправильный глагол: fall – fell – fallen. Last week → fell."
       }
      ],
      "other": "Нужно fell (Past Simple)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бабушка-путешественница",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "names": [
      "Jess",
      "Dan"
     ],
     "scene": "Джесс рассказывает Дэну о своей бабушке.",
     "lines": [
      {
       "who": 0,
       "t": "My gran is amazing. She ___ more than thirty countries!",
       "opts": [
        {
         "t": "has visited",
         "why": "Опыт за всю жизнь, когда — не сказано → has visited.",
         "ok": true
        },
        {
         "t": "visited",
         "why": "visited — нужно сказать, когда. Здесь время не сказано, важен опыт → has visited."
        },
        {
         "t": "visits",
         "why": "visits — бывает регулярно. Речь об опыте за всю жизнь → has visited."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! When ___ her first trip abroad?",
       "opts": [
        {
         "t": "did she go on",
         "why": "Вопрос *When?* → Past Simple: did she go on.",
         "ok": true
        },
        {
         "t": "has she gone on",
         "why": "С *When?* Present Perfect не ставят → did she go on."
        },
        {
         "t": "does she go on",
         "why": "does — о том, что бывает обычно. Первая поездка была в прошлом → did she go on."
        }
       ]
      },
      {
       "who": 0,
       "t": "In 1970. She ___ in Paris for a year as a student.",
       "opts": [
        {
         "t": "lived",
         "why": "Жила в Париже год, и это давно *закончилось* → lived.",
         "ok": true
        },
        {
         "t": "has lived",
         "why": "has lived — жила бы там до сих пор. А это было в 1970-м → lived."
        },
        {
         "t": "lives",
         "why": "lives — живёт сейчас. А это было в 1970-м → lived."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's so cool! Does she still travel?"
      },
      {
       "who": 0,
       "t": "Yes! And she ___ in Spain for the last five years. She loves it there.",
       "opts": [
        {
         "t": "has lived",
         "why": "Живёт в Испании до сих пор (*for the last five years*) → has lived.",
         "ok": true
        },
        {
         "t": "lived",
         "why": "lived — уже не живёт. А она живёт там до сих пор → has lived."
        },
        {
         "t": "lives",
         "why": "По-русски «живёт пять лет», но если длится с прошлого до сих пор, по-английски — has lived."
        }
       ]
      }
     ],
     "why": "has visited — время не сказано; When did she go on…? — вопрос когда; lived in Paris — закончилось; has lived in Spain — до сих пор.",
     "retry": {
      "names": [
       "Olivia",
       "Max"
      ],
      "scene": "Оливия и Макс говорят о новом соседе Макса.",
      "lines": [
       {
        "who": 1,
        "t": "Have you met my new neighbour, Mr Grant?"
       },
       {
        "who": 0,
        "t": "Yes, I ___ him at the bus stop yesterday.",
        "opts": [
         {
          "t": "met",
          "why": "*yesterday* — сказано когда → met.",
          "ok": true
         },
         {
          "t": "have met",
          "why": "С *yesterday* Present Perfect не ставят → met."
         },
         {
          "t": "meet",
          "why": "meet — так говорят о настоящем. Это было вчера → met."
         }
        ]
       },
       {
        "who": 1,
        "t": "He's really nice. He ___ in our street for only two months, but everybody knows him.",
        "opts": [
         {
          "t": "has lived",
          "why": "Живёт на их улице до сих пор (*for two months*) → has lived.",
          "ok": true
         },
         {
          "t": "lived",
          "why": "lived — уже не живёт. А он живёт там до сих пор → has lived."
         },
         {
          "t": "lives",
          "why": "По-русски «живёт два месяца», но если длится до сих пор, по-английски — has lived."
         }
        ]
       },
       {
        "who": 0,
        "t": "When ___ here?",
        "opts": [
         {
          "t": "did he move",
          "why": "Вопрос *When?* → Past Simple: did he move.",
          "ok": true
         },
         {
          "t": "has he moved",
          "why": "С *When?* Present Perfect не ставят → did he move."
         },
         {
          "t": "does he move",
          "why": "does — о том, что бывает обычно. Переезд был в прошлом → did he move."
         }
        ]
       },
       {
        "who": 1,
        "t": "In October. Before that, he ___ in Australia for ten years.",
        "opts": [
         {
          "t": "lived",
          "why": "В Австралии он больше не живёт — это *закончилось* → lived.",
          "ok": true
         },
         {
          "t": "has lived",
          "why": "has lived — жил бы там до сих пор. А он уже переехал → lived."
         },
         {
          "t": "lives",
          "why": "lives — живёт сейчас. А это было до переезда → lived."
         }
        ]
       }
      ],
      "why": "met yesterday — сказано когда; has lived for two months — до сих пор; When did he move? — вопрос когда; lived in Australia — закончилось."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Переделай предложение, как сказано. Сокращения тоже засчитаем.",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "src": "I know Sarah. I met her six years ago. (for)",
     "task": "С for: I … Sarah for six years.",
     "answers": [
      "I have known Sarah for six years.",
      "I've known Sarah for six years."
     ],
     "why": "Знакомы шесть лет и до сих пор → have known.",
     "wrong": [
      {
       "a": [
        "I know Sarah for six years."
       ],
       "why": "По-русски «знаю шесть лет», но если длится до сих пор, по-английски — have known."
      },
      {
       "a": [
        "I knew Sarah for six years."
       ],
       "why": "knew — знакомство закончилось. А они знакомы до сих пор → have known."
      },
      {
       "a": [
        "I have know Sarah for six years.",
        "I've know Sarah for six years."
       ],
       "why": "После have — третья форма: know – knew – *known*."
      }
     ],
     "other": "Нужно: I've known Sarah for six years.",
     "retry": {
      "src": "My brother has a girlfriend. They started going out in May. (since)",
      "task": "С since: My brother … a girlfriend since May.",
      "answers": [
       "My brother has had a girlfriend since May.",
       "My brother's had a girlfriend since May."
      ],
      "why": "С мая и до сих пор → has had.",
      "wrong": [
       {
        "a": [
         "My brother has a girlfriend since May."
        ],
        "why": "С since (с тех пор и до сих пор) нужен Present Perfect → has had."
       },
       {
        "a": [
         "My brother had a girlfriend since May."
        ],
        "why": "had — уже закончилось. А они вместе до сих пор → has had."
       },
       {
        "a": [
         "My brother have had a girlfriend since May."
        ],
        "why": "brother — он (he) → has had."
       }
      ],
      "other": "Нужно: My brother has had a girlfriend since May."
     }
    },
    {
     "src": "Emma has visited her cousins in Spain. (last summer)",
     "task": "Добавь last summer: Emma … her cousins in Spain last summer.",
     "answers": [
      "Emma visited her cousins in Spain last summer."
     ],
     "why": "Теперь сказано когда (*last summer*) → Past Simple: visited.",
     "wrong": [
      {
       "a": [
        "Emma has visited her cousins in Spain last summer.",
        "Emma's visited her cousins in Spain last summer."
       ],
       "why": "С *last summer* (сказано когда) Present Perfect не ставят → visited."
      },
      {
       "a": [
        "Emma visits her cousins in Spain last summer."
       ],
       "why": "visits — настоящее время. Last summer — прошлое → visited."
      }
     ],
     "other": "Нужно: Emma visited her cousins in Spain last summer.",
     "retry": {
      "src": "I've seen Grandpa's old photos. (on Sunday)",
      "task": "Добавь on Sunday: I … Grandpa's old photos on Sunday.",
      "answers": [
       "I saw Grandpa's old photos on Sunday."
      ],
      "why": "Теперь сказано когда (*on Sunday*) → Past Simple: saw.",
      "wrong": [
       {
        "a": [
         "I've seen Grandpa's old photos on Sunday.",
         "I have seen Grandpa's old photos on Sunday."
        ],
        "why": "С *on Sunday* (сказано когда) Present Perfect не ставят → saw."
       },
       {
        "a": [
         "I seed Grandpa's old photos on Sunday.",
         "I seen Grandpa's old photos on Sunday."
        ],
        "why": "see — неправильный глагол: see – *saw* – seen."
       }
      ],
      "other": "Нужно: I saw Grandpa's old photos on Sunday."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с его смыслом.",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "pairs": [
      {
       "l": "Paul lived in Rome for two years.",
       "r": "Сейчас в Риме не живёт",
       "why": "*lived* — жил, и это закончилось."
      },
      {
       "l": "Paul has lived in Rome for two years.",
       "r": "Живёт в Риме до сих пор",
       "why": "*has lived* — живёт там уже два года и сейчас."
      },
      {
       "l": "Paul visited Rome in 2022.",
       "r": "Сказано, когда был в Риме",
       "why": "*in 2022* — время сказано → visited."
      },
      {
       "l": "Paul has visited Rome.",
       "r": "Был в Риме, когда — неважно",
       "why": "*has visited* — время не сказано, важен сам опыт."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Kate worked at the café for a year.",
        "r": "Там больше не работает",
        "why": "*worked* — работала, и это закончилось."
       },
       {
        "l": "Kate has worked at the café for a year.",
        "r": "Работает там до сих пор",
        "why": "*has worked* — работает уже год и сейчас."
       },
       {
        "l": "Kate met a famous actor last Friday.",
        "r": "Сказано, когда познакомилась",
        "why": "*last Friday* — время сказано → met."
       },
       {
        "l": "Kate has met a famous actor.",
        "r": "Познакомилась, когда — неважно",
        "why": "*has met* — время не сказано, важен сам факт."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где Past Simple?",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple — там, где сказано, когда это было.",
     "text": "Amy and I have known each other since primary school. We met at a summer camp in 2012. Last year she moved to Bristol, but we have stayed close. She has visited me twice, and I visited her in May.",
     "ok": [
      11,
      21,
      36
     ],
     "notes": {
      "4": "*have known* — дружат до сих пор (since…) → Present Perfect.",
      "27": "*have stayed close* — близки до сих пор → Present Perfect.",
      "31": "*has visited me twice* — когда, не сказано → Present Perfect."
     },
     "why": "met (in 2012), moved (last year), visited her (in May) — Past Simple. have known, have stayed, has visited twice — Present Perfect.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple — там, где сказано, когда это было.",
      "text": "My uncle has worked as a vet for fifteen years. He studied in Edinburgh from 2003 to 2008 and opened his own clinic in 2015. He has helped hundreds of animals, and last week he rescued a baby deer.",
      "ok": [
       11,
       19,
       35
      ],
      "notes": {
       "3": "*has worked for fifteen years* — работает до сих пор → Present Perfect.",
       "27": "*has helped hundreds of animals* — когда, не сказано → Present Perfect."
      },
      "why": "studied (from 2003 to 2008), opened (in 2015), rescued (last week) — Past Simple. has worked, has helped — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "s": "We are friends since primary school.",
     "bad": 1,
     "fix": [
      "have been",
      "'ve been"
     ],
     "why": "*since* — дружат с тех пор и до сих пор → We *have been* friends.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "were — уже не друзья. А since значит «с тех пор и до сих пор» → have been."
      },
      {
       "a": [
        "has been"
       ],
       "why": "We — мы → have been."
      }
     ],
     "pick": {
      "2": "*friends* — на месте. Ошибка в глаголе: со since нужен Present Perfect.",
      "3": "*since* — на месте: с начальной школы. Ошибка в глаголе."
     },
     "retry": {
      "s": "My cousin lives in Spain since 2021.",
      "bad": 2,
      "fix": [
       "has lived",
       "'s lived"
      ],
      "why": "*since 2021* — живёт там с тех пор и до сих пор → has lived.",
      "wrong": [
       {
        "a": [
         "lived"
        ],
        "why": "lived — уже не живёт. А since значит «до сих пор» → has lived."
       },
       {
        "a": [
         "have lived"
        ],
        "why": "cousin — он / она → has lived."
       }
      ],
      "pick": {
       "5": "*since* — на месте. Ошибка в глаголе: со since нужен Present Perfect."
      }
     }
    },
    {
     "s": "Grandpa is a sailor for forty years, but now he's retired.",
     "bad": 1,
     "fix": [
      "was"
     ],
     "why": "Был моряком сорок лет, а теперь на пенсии — это *закончилось* → was.",
     "wrong": [
      {
       "a": [
        "has been",
        "'s been"
       ],
       "why": "has been — был бы моряком до сих пор. А он на пенсии → was."
      },
      {
       "a": [
        "were"
       ],
       "why": "Grandpa — он → was."
      }
     ],
     "pick": {
      "9": "*he's retired* — верно: сейчас он на пенсии. Ошибка в начале: работа моряком закончилась."
     },
     "retry": {
      "s": "My mum works in a bank for ten years, but then she became a teacher.",
      "bad": 2,
      "fix": [
       "worked"
      ],
      "why": "Работала в банке десять лет, потом стала учителем — это *закончилось* → worked.",
      "wrong": [
       {
        "a": [
         "has worked",
         "'s worked"
        ],
        "why": "has worked — работала бы в банке до сих пор. А она уже учитель → worked."
       },
       {
        "a": [
         "work"
        ],
        "why": "Это прошлое, и закончилось → worked."
       }
      ],
      "pick": {
       "12": "*became* — верно: стала учителем в прошлом. Ошибка раньше: работа в банке закончилась."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I've met Sam's parents.",
       "ok": true,
       "why": "Когда — не сказано → Present Perfect. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "We have moved here in 2018.",
       "ok": false,
       "why": "*in 2018* — сказано когда → We *moved* here in 2018.",
       "brief": "Нужно moved."
      },
      {
       "s": "Jack had flu for a week, but he's better now.",
       "ok": true,
       "why": "Болел неделю, уже прошло → had. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "I know Emily for ten years.",
       "ok": false,
       "why": "Знакомы до сих пор (for ten years) → I've *known* Emily.",
       "brief": "Нужно I've known."
      },
      {
       "s": "When did your sister get married?",
       "ok": true,
       "why": "Вопрос *When?* → Past Simple. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Сказано когда или закончилось — Past Simple; время не сказано или длится до сих пор — Present Perfect.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My aunt has been to India three times.",
        "ok": true,
        "why": "Опыт, когда — не сказано → Present Perfect. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I've seen Granny yesterday.",
        "ok": false,
        "why": "*yesterday* — сказано когда → I *saw* Granny yesterday.",
        "brief": "Нужно saw."
       },
       {
        "s": "They lived in Spain for five years, then they came back home.",
        "ok": true,
        "why": "Жили в Испании, потом вернулись — закончилось → lived. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "My parents are married for twenty years.",
        "ok": false,
        "why": "Женаты до сих пор (for twenty years) → My parents *have been* married.",
        "brief": "Нужно have been."
       },
       {
        "s": "When have you started school?",
        "ok": false,
        "why": "Вопрос *When?* → *When did you start* school?",
        "brief": "Нужно When did you start."
       }
      ],
      "why": "Сказано когда или закончилось — Past Simple; время не сказано или длится до сих пор — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "q": "В трёх предложениях сказано, когда это было. В каком время не сказано?",
     "cards": [
      {
       "t": "I've lost my phone.",
       "ok": true,
       "why": "Лишнее: когда — не сказано, важен результат → Present Perfect."
      },
      {
       "t": "She left school in 2015.",
       "why": "Подходит: *in 2015* — сказано когда → Past Simple."
      },
      {
       "t": "He called me an hour ago.",
       "why": "Подходит: *an hour ago* — сказано когда → Past Simple."
      },
      {
       "t": "We had a party last night.",
       "why": "Подходит: *last night* — сказано когда → Past Simple."
      }
     ],
     "why": "in 2015, an hour ago, last night — сказано когда (Past Simple). I've lost my phone — время не сказано.",
     "retry": {
      "q": "В трёх предложениях сказано или спрашивается, когда это было. В каком время не сказано?",
      "cards": [
       {
        "t": "Have you ever been to a wedding?",
        "ok": true,
        "why": "Лишнее: *ever* — за всю жизнь, время не сказано → Present Perfect."
       },
       {
        "t": "I saw her two days ago.",
        "why": "Подходит: *two days ago* — сказано когда → Past Simple."
       },
       {
        "t": "They got married last May.",
        "why": "Подходит: *last May* — сказано когда → Past Simple."
       },
       {
        "t": "When did you arrive?",
        "why": "Подходит: вопрос *When?* → Past Simple."
       }
      ],
      "why": "two days ago, last May, When? — Past Simple. Have you ever…? — время не сказано, Present Perfect."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Сказано *когда* (yesterday, ago, in 2010, last…) или действие *закончилось* — Past Simple. Время не сказано или действие *длится до сих пор* — have / has + V3.",
   "items": [
    {
     "ru": "Мы с Томом дружим с детского сада.",
     "words": [
      "Tom",
      "and",
      "I",
      "have",
      "been",
      "friends",
      "since",
      "nursery",
      "school."
     ],
     "extra": [
      "were"
     ],
     "answer": "Tom and I have been friends since nursery school.",
     "why": "Дружим до сих пор (since) → *have been* friends.",
     "extraWhy": {
      "were": "Дружим до сих пор → have been, а не were."
     },
     "other": "Начни с Tom and I have been …",
     "retry": {
      "ru": "Мои родители познакомились на свадьбе в 2001 году.",
      "words": [
       "My",
       "parents",
       "met",
       "at",
       "a",
       "wedding",
       "in",
       "2001."
      ],
      "extra": [
       "have"
      ],
      "answer": "My parents met at a wedding in 2001.",
      "why": "Сказано когда (*in 2001*) → Past Simple: met.",
      "extraWhy": {
       "have": "Сказано когда (in 2001) → просто met, без have."
      },
      "other": "Начни с My parents met …"
     }
    }
   ]
  }
 ]
};
