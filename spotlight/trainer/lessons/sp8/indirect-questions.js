/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-indirect-questions",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Indirect questions",
 "title": "Indirect questions: Could you tell me…? Do you know…? I wonder…",
 "video": "10+/10+/Indirect Questions+Neighbours/Webinar 10+ 09.10 Indirect questions+Neighbours.mp4",
 "memo": {
  "rule": "Хочешь спросить вежливо? Начни с *Could you tell me…?* или *Do you know…?* — а дальше *обычный порядок слов*, как в утверждении: сначала кто/что, потом глагол.",
  "table": {
   "head": [
    "Обычный вопрос",
    "Вежливый (косвенный) вопрос"
   ],
   "rows": [
    [
     "Where {b:is} the station?\nГде вокзал?",
     "Could you tell me where the station {b:is}?\nНе подскажете, где вокзал?"
    ],
    [
     "What time {r:does} the museum {b:open}?\nВо сколько открывается музей?",
     "Do you know what time the museum {b:opens}?\nВы не знаете, во сколько открывается музей?"
    ],
    [
     "Where {r:did} Lucy {b:go}?\nКуда ходила Люси?",
     "I wonder where Lucy {b:went}.\nИнтересно, куда ходила Люси."
    ],
    [
     "How long {b:will} the journey take?\nСколько продлится поездка?",
     "I want to know how long the journey {b:will} take.\nЯ хочу знать, сколько продлится поездка."
    ]
   ]
  },
  "tables": [
   {
    "title": "Какой знак в конце",
    "head": [
     "",
     "Начало",
     "Пример"
    ],
    "rows": [
     [
      "{g:?}",
      "Could you tell me…?\nDo you know…?",
      "Do you know who that boy is{g:?}\nТы не знаешь, кто этот мальчик?"
     ],
     [
      "{o:.}",
      "I wonder…\nI want to know…\nI doubt…",
      "I wonder who that boy is{o:.}\nИнтересно, кто этот мальчик."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Could you tell me where is the bank?",
    "good": "Could you tell me where the bank is?",
    "why": "Сначала *the bank*, потом *is*."
   },
   {
    "bad": "Do you know what time does the train leave?",
    "good": "Do you know what time the train leaves?",
    "why": "*does* убираем, а -s переходит к глаголу."
   },
   {
    "bad": "I wonder where they are going?",
    "good": "I wonder where they are going.",
    "why": "После I wonder — точка."
   }
  ],
  "remember": "Вопросительное слово остаётся, а *do / does / did* уходят: их работу делает глагол — {o:-s} (opens) или прошедшее время (went).",
  "note": "*I doubt* — «сомневаюсь, что…»: тоже обычный порядок и точка. I doubt the shop is open now. — Сомневаюсь, что магазин сейчас открыт.",
  "examples": [
   {
    "en": "Could you tell me where the British Museum is?",
    "ru": "Не подскажете, где Британский музей?"
   },
   {
    "en": "Do you know what time the ferry leaves?",
    "ru": "Вы не знаете, во сколько отходит паром?"
   },
   {
    "en": "I wonder why the train is late.",
    "ru": "Интересно, почему поезд опаздывает."
   },
   {
    "en": "I want to know how much this souvenir costs.",
    "ru": "Я хочу знать, сколько стоит этот сувенир."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как спросить вежливо?",
   "say": "Выбери вопрос, составленный правильно.",
   "hint": "После where, what time, how much… — *прямой порядок*: кто/что → глагол. do/does/did не нужны. После I wonder / I want to know — точка.",
   "items": [
    {
     "q": "Анна хочет вежливо спросить, где станция метро.",
     "opts": [
      {
       "t": "Could you tell me where the underground station is?",
       "ok": true,
       "why": "Прямой порядок: *the underground station is*. В конце — знак вопроса: Could you tell me…? — это вопрос."
      },
      {
       "t": "Could you tell me where is the underground station?",
       "why": "После where в косвенном вопросе — прямой порядок: сначала *the underground station*, потом *is*."
      },
      {
       "t": "Could you tell me where the underground station?",
       "why": "Пропал глагол. Его ставим в самый конец: where the underground station *is*."
      }
     ],
     "retry": {
      "q": "Анна хочет вежливо спросить, где касса.",
      "opts": [
       {
        "t": "Could you tell me where the ticket office is?",
        "ok": true,
        "why": "Прямой порядок: *the ticket office is*, а в конце — знак вопроса."
       },
       {
        "t": "Could you tell me where is the ticket office?",
        "why": "После where — прямой порядок: сначала *the ticket office*, потом *is*."
       },
       {
        "t": "Could you tell me where the ticket office?",
        "why": "Пропал глагол. Его ставим в самый конец: where the ticket office *is*."
       }
      ]
     }
    },
    {
     "q": "Анна хочет узнать, во сколько открывается музей.",
     "opts": [
      {
       "t": "Do you know what time the museum opens?",
       "ok": true,
       "why": "*does* в косвенном вопросе нет, поэтому -s переходит к глаголу: *the museum opens*."
      },
      {
       "t": "Do you know what time does the museum open?",
       "why": "В косвенном вопросе *does* не ставят. Правильно: what time *the museum opens*."
      },
      {
       "t": "Do you know what time the museum open?",
       "why": "does убрали — значит, окончание -s переходит к глаголу: *the museum opens* (он, она, оно)."
      }
     ],
     "retry": {
      "q": "Анна хочет узнать, во сколько отходит паром.",
      "opts": [
       {
        "t": "Do you know what time the ferry leaves?",
        "ok": true,
        "why": "*does* в косвенном вопросе нет, поэтому -s у глагола: *the ferry leaves*."
       },
       {
        "t": "Do you know what time does the ferry leave?",
        "why": "В косвенном вопросе *does* не ставят. Правильно: what time *the ferry leaves*."
       },
       {
        "t": "Do you know what time the ferry leave?",
        "why": "does убрали — значит, окончание -s переходит к глаголу: *the ferry leaves*."
       }
      ]
     }
    },
    {
     "q": "Анна думает вслух: «Интересно, сколько стоит билет».",
     "opts": [
      {
       "t": "I wonder how much the ticket costs.",
       "ok": true,
       "why": "После *I wonder* — прямой порядок и точка: это не вопрос, а рассуждение вслух."
      },
      {
       "t": "I wonder how much costs the ticket.",
       "why": "Порядок как в утверждении: сначала *the ticket*, потом *costs*."
      },
      {
       "t": "I wonder how much does the ticket cost.",
       "why": "В косвенном вопросе *does* не нужен: how much *the ticket costs*."
      }
     ],
     "retry": {
      "q": "Анна говорит гиду: «Я хочу знать, когда начинается экскурсия».",
      "opts": [
       {
        "t": "I want to know when the tour starts.",
        "ok": true,
        "why": "После *I want to know* — прямой порядок и точка."
       },
       {
        "t": "I want to know when starts the tour.",
        "why": "Порядок как в утверждении: сначала *the tour*, потом *starts*."
       },
       {
        "t": "I want to know when does the tour start.",
        "why": "В косвенном вопросе *does* не нужен: when *the tour starts*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала вежливое начало, потом вопросительное слово, потом *кто/что*, потом глагол.",
   "items": [
    {
     "ru": "Не подскажете, где здесь автобусная остановка?",
     "words": [
      "Could",
      "you",
      "tell",
      "me",
      "where",
      "the",
      "bus",
      "stop",
      "is"
     ],
     "answer": "Could you tell me where the bus stop is?",
     "why": "После where — прямой порядок: *the bus stop is*.",
     "wrong": [
      {
       "a": "Could you tell me where is the bus stop",
       "why": "Это порядок обычного вопроса. В косвенном вопросе is ставим после *the bus stop*."
      }
     ],
     "other": "Начни с Could you tell me where…, потом — что ищем, а is — в самом конце.",
     "retry": {
      "ru": "Вы не знаете, где можно купить сувениры?",
      "words": [
       "Do",
       "you",
       "know",
       "where",
       "I",
       "can",
       "buy",
       "souvenirs"
      ],
      "answer": "Do you know where I can buy souvenirs?",
      "why": "После where — прямой порядок: *I can buy*.",
      "wrong": [
       {
        "a": "Do you know where can I buy souvenirs",
        "why": "Это порядок обычного вопроса. В косвенном — сначала *I*, потом *can*."
       }
      ],
      "other": "Начни с Do you know where…, потом I can buy souvenirs."
     }
    },
    {
     "ru": "Интересно, почему поезд опаздывает.",
     "words": [
      "I",
      "wonder",
      "why",
      "the",
      "train",
      "is",
      "late"
     ],
     "answer": "I wonder why the train is late.",
     "why": "После why — прямой порядок: *the train is late*. После I wonder — точка.",
     "wrong": [
      {
       "a": "I wonder why is the train late",
       "why": "После I wonder порядок как в утверждении: *the train is* late."
      }
     ],
     "other": "Начни с I wonder why…, потом the train is late.",
     "retry": {
      "ru": "Я хочу знать, сколько длится поездка.",
      "words": [
       "I",
       "want",
       "to",
       "know",
       "how",
       "long",
       "the",
       "journey",
       "takes"
      ],
      "answer": "I want to know how long the journey takes.",
      "why": "После how long — прямой порядок: *the journey takes*. После I want to know — точка.",
      "wrong": [
       {
        "a": "I want to know how long takes the journey",
        "why": "Сначала *the journey*, потом глагол *takes*."
       }
      ],
      "other": "Начни с I want to know how long…, потом the journey takes."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В гостинице",
   "hint": "После вопросительного слова — *кто/что*, потом глагол. Без do/does.",
   "items": [
    {
     "names": [
      "Anna",
      "Mr Green"
     ],
     "scene": "Анна с классом приехала в Лондон на экскурсию и спрашивает администратора гостиницы.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me. Could you tell me ___?",
       "opts": [
        {
         "t": "where the nearest bank is",
         "ok": true,
         "why": "Прямой порядок: *the nearest bank is*."
        },
        {
         "t": "where is the nearest bank",
         "why": "Это порядок обычного вопроса. После Could you tell me — *where the nearest bank is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. It's on the corner, next to the post office."
      },
      {
       "who": 0,
       "t": "Thank you. And do you know ___?",
       "opts": [
        {
         "t": "what time it closes",
         "ok": true,
         "why": "Без does, а -s — у глагола: *it closes*."
        },
        {
         "t": "what time does it close",
         "why": "В косвенном вопросе *does* не ставят: what time *it closes*."
        },
        {
         "t": "what time it close",
         "why": "does убрали — значит, -s переходит к глаголу: *it closes*."
        }
       ]
      },
      {
       "who": 1,
       "t": "At five, I think."
      },
      {
       "who": 0,
       "t": "I also want to know ___ to the British Museum.",
       "opts": [
        {
         "t": "how I can get",
         "ok": true,
         "why": "Прямой порядок: сначала *I*, потом *can get*."
        },
        {
         "t": "how can I get",
         "why": "Это порядок обычного вопроса. После I want to know — *how I can get*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Take bus number 7. It stops right outside the museum."
      }
     ],
     "why": "В косвенном вопросе порядок как в утверждении: where the bank is, what time it closes, how I can get.",
     "retry": {
      "names": [
       "Anna",
       "Mr Green"
      ],
      "scene": "На следующий день Анна снова подходит к администратору.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning! Do you know ___?",
        "opts": [
         {
          "t": "where the coach station is",
          "ok": true,
          "why": "Прямой порядок: *the coach station is*."
         },
         {
          "t": "where is the coach station",
          "why": "Это порядок обычного вопроса. После Do you know — *where the coach station is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's in Victoria. You can take the underground."
       },
       {
        "who": 0,
        "t": "Great. Could you tell me ___?",
        "opts": [
         {
          "t": "how much a ticket costs",
          "ok": true,
          "why": "Без does, а -s — у глагола: *a ticket costs*."
         },
         {
          "t": "how much does a ticket cost",
          "why": "В косвенном вопросе *does* не ставят: how much *a ticket costs*."
         },
         {
          "t": "how much a ticket cost",
          "why": "does убрали — значит, -s переходит к глаголу: *a ticket costs*."
         }
        ]
       },
       {
        "who": 1,
        "t": "About two pounds, I think."
       },
       {
        "who": 0,
        "t": "Thanks! I wonder ___ there.",
        "opts": [
         {
          "t": "how long it takes to get",
          "ok": true,
          "why": "Прямой порядок: *it takes*."
         },
         {
          "t": "how long does it take to get",
          "why": "После I wonder does не нужен: *how long it takes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Only about twenty minutes."
       }
      ],
      "why": "В косвенном вопросе порядок как в утверждении: where the station is, how much a ticket costs, how long it takes."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму. В косвенном вопросе do/does/did нет — их работу делает сам глагол.",
   "hint": "Был does → глагол с -s (opens). Был did → глагол в прошедшем (went, bought). Смотри, о ком речь: один или много.",
   "items": [
    {
     "q": "Do you know what time the gallery ___ (open)?",
     "answers": [
      "opens"
     ],
     "why": "Прямой вопрос: What time *does* the gallery open? В косвенном does нет, -s переходит к глаголу: *opens*.",
     "wrong": [
      {
       "a": [
        "open"
       ],
       "why": "Gallery — «она», одна. does убрали — нужно окончание -s: *opens*."
      },
      {
       "a": [
        "does open"
       ],
       "why": "В косвенном вопросе does не ставят: *opens*."
      }
     ],
     "other": "Одно слово: глагол open с нужным окончанием.",
     "retry": {
      "q": "Could you tell me when the next coach ___ (leave)?",
      "answers": [
       "leaves"
      ],
      "why": "Прямой вопрос: When *does* the next coach leave? В косвенном does нет: *leaves*.",
      "wrong": [
       {
        "a": [
         "leave"
        ],
        "why": "Coach — один. does убрали — нужно -s: *leaves*."
       },
       {
        "a": [
         "does leave"
        ],
        "why": "В косвенном вопросе does не ставят: *leaves*."
       }
      ],
      "other": "Одно слово: глагол leave с нужным окончанием."
     }
    },
    {
     "q": "I wonder where Lucy ___ (buy) her souvenirs last summer.",
     "answers": [
      "bought"
     ],
     "why": "Прямой вопрос: Where *did* Lucy buy…? В косвенном did нет — глагол сам в прошедшем: *bought*.",
     "wrong": [
      {
       "a": [
        "buy",
        "buys"
       ],
       "why": "Речь о прошлом лете. did убрали — глагол в прошедшем: *bought*."
      },
      {
       "a": [
        "did buy"
       ],
       "why": "В косвенном вопросе did не ставят: *bought*."
      },
      {
       "a": [
        "buyed"
       ],
       "why": "buy — неправильный глагол: buy → *bought*."
      }
     ],
     "other": "Нужна форма прошедшего времени глагола buy.",
     "retry": {
      "q": "I want to know where Tom ___ (go) last weekend.",
      "answers": [
       "went"
      ],
      "why": "Прямой вопрос: Where *did* Tom go…? В косвенном did нет — глагол сам в прошедшем: *went*.",
      "wrong": [
       {
        "a": [
         "go",
         "goes"
        ],
        "why": "Речь о прошлых выходных. did убрали — глагол в прошедшем: *went*."
       },
       {
        "a": [
         "did go"
        ],
        "why": "В косвенном вопросе did не ставят: *went*."
       },
       {
        "a": [
         "goed"
        ],
        "why": "go — неправильный глагол: go → *went*."
       }
      ],
      "other": "Нужна форма прошедшего времени глагола go."
     }
    },
    {
     "q": "Could you tell me how much these postcards ___ (cost)?",
     "answers": [
      "cost"
     ],
     "why": "Прямой вопрос: How much *do* these postcards cost? Открыток много — -s не нужно: *cost*.",
     "wrong": [
      {
       "a": [
        "costs"
       ],
       "why": "Postcards — их много («они»), окончание -s не нужно: *cost*."
      },
      {
       "a": [
        "do cost"
       ],
       "why": "В косвенном вопросе do не ставят: *cost*."
      }
     ],
     "other": "Одно слово: глагол cost. Подумай, нужна ли -s.",
     "retry": {
      "q": "Do you know where my parents ___ (be)?",
      "answers": [
       "are"
      ],
      "why": "Прямой вопрос: Where *are* my parents? В косвенном are переходит в конец: where my parents *are*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Parents — их много: *are*."
       },
       {
        "a": [
         "be"
        ],
        "why": "Нужна форма глагола be для «они»: *are*."
       }
      ],
      "other": "Одно слово: форма глагола be."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Знак вопроса или точка?",
   "hint": "Смотри на начало: спрашиваем (Could you…? Do you…?) или рассуждаем вслух (I wonder, I want to know, I doubt)?",
   "items": [
    {
     "cols": [
      "В конце «?»",
      "В конце точка"
     ],
     "why": "Could you tell me…? и Do you know…? — это вопросы, в конце «?». I wonder…, I want to know…, I doubt… — не вопросы, в конце точка.",
     "cards": [
      {
       "t": "Could you tell me where the toilets are…",
       "c": 0,
       "why": "Начало *Could you tell me…* — это вопрос, в конце знак вопроса."
      },
      {
       "t": "I wonder what this word means…",
       "c": 1,
       "why": "После *I wonder* знак вопроса не ставят — в конце точка."
      },
      {
       "t": "Do you know who painted this picture…",
       "c": 0,
       "why": "Начало *Do you know…* — это вопрос, в конце знак вопроса."
      },
      {
       "t": "I want to know how old this castle is…",
       "c": 1,
       "why": "После *I want to know* знак вопроса не ставят — в конце точка."
      },
      {
       "t": "I doubt the shop is open now…",
       "c": 1,
       "why": "После *I doubt* знак вопроса не ставят — в конце точка."
      },
      {
       "t": "Do you know what time it is…",
       "c": 0,
       "why": "Начало *Do you know…* — это вопрос, в конце знак вопроса."
      }
     ],
     "retry": {
      "cols": [
       "В конце «?»",
       "В конце точка"
      ],
      "why": "Could you tell me…? и Do you know…? — это вопросы, в конце «?». I wonder…, I want to know…, I doubt… — не вопросы, в конце точка.",
      "cards": [
       {
        "t": "Could you tell me how far the beach is…",
        "c": 0,
        "why": "Начало *Could you tell me…* — это вопрос, в конце знак вопроса."
       },
       {
        "t": "I wonder why Kate is late…",
        "c": 1,
        "why": "После *I wonder* знак вопроса не ставят — в конце точка."
       },
       {
        "t": "Do you know where Tom lives…",
        "c": 0,
        "why": "Начало *Do you know…* — это вопрос, в конце знак вопроса."
       },
       {
        "t": "I want to know what the weather will be like…",
        "c": 1,
        "why": "После *I want to know* знак вопроса не ставят — в конце точка."
       },
       {
        "t": "I doubt the train will be on time…",
        "c": 1,
        "why": "После *I doubt* знак вопроса не ставят — в конце точка."
       },
       {
        "t": "Could you tell me where I can find a taxi…",
        "c": 0,
        "why": "Начало *Could you tell me…* — это вопрос, в конце знак вопроса."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай вопрос вежливым",
   "hint": "Вопросительное слово остаётся. Дальше — *кто/что*, потом глагол. do/does/did убираем, а их работу делает глагол (-s, прошедшее время).",
   "items": [
    {
     "src": "Where is the post office? → Could you tell me …",
     "task": "Перепиши вопрос, начиная с данных слов.",
     "answers": [
      "Could you tell me where the post office is?"
     ],
     "why": "Прямой порядок: where *the post office is*.",
     "wrong": [
      {
       "a": [
        "Could you tell me where is the post office?"
       ],
       "why": "После where — сначала *the post office*, потом *is*."
      }
     ],
     "other": "Начни с Could you tell me where…, а is поставь в конец.",
     "retry": {
      "src": "Where is the nearest hotel? → Do you know …",
      "task": "Перепиши вопрос, начиная с данных слов.",
      "answers": [
       "Do you know where the nearest hotel is?"
      ],
      "why": "Прямой порядок: where *the nearest hotel is*.",
      "wrong": [
       {
        "a": [
         "Do you know where is the nearest hotel?"
        ],
        "why": "После where — сначала *the nearest hotel*, потом *is*."
       }
      ],
      "other": "Начни с Do you know where…, а is поставь в конец."
     }
    },
    {
     "src": "What time does the film start? → Do you know …",
     "task": "Перепиши вопрос, начиная с данных слов.",
     "answers": [
      "Do you know what time the film starts?"
     ],
     "why": "does убираем, -s переходит к глаголу: what time *the film starts*.",
     "wrong": [
      {
       "a": [
        "Do you know what time does the film start?"
       ],
       "why": "В косвенном вопросе does не ставят: *the film starts*."
      },
      {
       "a": [
        "Do you know what time the film start?"
       ],
       "why": "does убрали — -s переходит к глаголу: *starts*."
      }
     ],
     "other": "Начни с Do you know what time…, потом the film и глагол с -s.",
     "retry": {
      "src": "When does the museum close? → Could you tell me …",
      "task": "Перепиши вопрос, начиная с данных слов.",
      "answers": [
       "Could you tell me when the museum closes?"
      ],
      "why": "does убираем, -s переходит к глаголу: when *the museum closes*.",
      "wrong": [
       {
        "a": [
         "Could you tell me when does the museum close?"
        ],
        "why": "В косвенном вопросе does не ставят: *the museum closes*."
       },
       {
        "a": [
         "Could you tell me when the museum close?"
        ],
        "why": "does убрали — -s переходит к глаголу: *closes*."
       }
      ],
      "other": "Начни с Could you tell me when…, потом the museum и глагол с -s."
     }
    },
    {
     "src": "Why did Ben leave early? → I wonder …",
     "task": "Перепиши вопрос, начиная с данных слов.",
     "answers": [
      "I wonder why Ben left early."
     ],
     "why": "did убираем, глагол сам в прошедшем: why *Ben left* early. В конце точка.",
     "wrong": [
      {
       "a": [
        "I wonder why did Ben leave early."
       ],
       "why": "В косвенном вопросе did не ставят: *Ben left*."
      },
      {
       "a": [
        "I wonder why Ben leave early.",
        "I wonder why Ben leaves early."
       ],
       "why": "did убрали — глагол сам встаёт в прошедшее: *left*."
      }
     ],
     "other": "Начни с I wonder why…, потом Ben и глагол leave в прошедшем.",
     "retry": {
      "src": "Where did they go on holiday? → I want to know …",
      "task": "Перепиши вопрос, начиная с данных слов.",
      "answers": [
       "I want to know where they went on holiday."
      ],
      "why": "did убираем, глагол сам в прошедшем: where *they went*. В конце точка.",
      "wrong": [
       {
        "a": [
         "I want to know where did they go on holiday."
        ],
        "why": "В косвенном вопросе did не ставят: *they went*."
       },
       {
        "a": [
         "I want to know where they go on holiday."
        ],
        "why": "did убрали — глагол сам встаёт в прошедшее: *went*."
       }
      ],
      "other": "Начни с I want to know where…, потом they и глагол go в прошедшем."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь три вещи: порядок слов (кто/что → глагол), нет ли do/does/did, какой знак в конце.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "В косвенном вопросе — прямой порядок и без do/does/did. После I wonder / I want to know / I doubt — точка.",
     "rows": [
      {
       "s": "Could you tell me where the station is?",
       "ok": true,
       "why": "Прямой порядок (*the station is*) и «?» после Could you tell me — всё верно.",
       "brief": "Порядок и знак верные."
      },
      {
       "s": "Do you know where does Kate live?",
       "ok": false,
       "why": "does не нужен, -s переходит к глаголу: Do you know where *Kate lives*?",
       "brief": "Нужно where Kate lives."
      },
      {
       "s": "I wonder what time the shop closes?",
       "ok": false,
       "why": "После I wonder знак вопроса не ставят: I wonder what time the shop closes*.*",
       "brief": "После I wonder — точка."
      },
      {
       "s": "I want to know how much this souvenir costs.",
       "ok": true,
       "why": "Прямой порядок и точка после I want to know — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "I doubt the museum is open on Mondays.",
       "ok": true,
       "why": "I doubt — «сомневаюсь»: прямой порядок и точка. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Could you tell me how far is the beach?",
       "ok": false,
       "why": "Прямой порядок: Could you tell me how far *the beach is*?",
       "brief": "Нужно the beach is."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "В косвенном вопросе — прямой порядок и без do/does/did. После I wonder / I want to know / I doubt — точка.",
      "rows": [
       {
        "s": "Do you know what time the concert starts?",
        "ok": true,
        "why": "Без does, -s у глагола, «?» после Do you know — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Could you tell me where are the toilets?",
        "ok": false,
        "why": "Прямой порядок: Could you tell me where *the toilets are*?",
        "brief": "Нужно the toilets are."
       },
       {
        "s": "I want to know why the plane is late?",
        "ok": false,
        "why": "После I want to know знак вопроса не ставят — в конце точка.",
        "brief": "После I want to know — точка."
       },
       {
        "s": "I wonder who that man is.",
        "ok": true,
        "why": "Прямой порядок (*that man is*) и точка после I wonder — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Do you know when did the bus leave?",
        "ok": false,
        "why": "did не нужен, глагол сам в прошедшем: Do you know when *the bus left*?",
        "brief": "Нужно the bus left."
       },
       {
        "s": "I doubt the café is open so late.",
        "ok": true,
        "why": "I doubt — «сомневаюсь»: прямой порядок и точка. Всё верно.",
        "brief": "Всё верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "do/does/did в косвенном вопросе нет — значит, их работу делает сам глагол: -s или прошедшее время.",
   "items": [
    {
     "s": "Could you tell me what time the train arrive?",
     "bad": 8,
     "fix": [
      "arrives"
     ],
     "why": "Прямой вопрос: What time *does* the train arrive? does убрали — -s переходит к глаголу: *arrives*.",
     "wrong": [
      {
       "a": [
        "arrived"
       ],
       "why": "Речь о расписании — настоящее время: the train *arrives*."
      }
     ],
     "retry": {
      "s": "Do you know how much this map cost?",
      "bad": 7,
      "fix": [
       "costs"
      ],
      "why": "Прямой вопрос: How much *does* this map cost? does убрали — -s переходит к глаголу: *costs*.",
      "wrong": [
       {
        "a": [
         "costed"
        ],
        "why": "Спрашиваем о цене сейчас: this map *costs*."
       }
      ]
     }
    },
    {
     "s": "Do you know when the exchange students arrive yesterday?",
     "bad": 7,
     "fix": [
      "arrived"
     ],
     "why": "Речь о вчерашнем дне. Прямой вопрос: When *did* they arrive? did убрали — глагол сам в прошедшем: *arrived*.",
     "wrong": [
      {
       "a": [
        "arrives"
       ],
       "why": "Речь о вчерашнем дне — нужно прошедшее время: *arrived*."
      }
     ],
     "retry": {
      "s": "I wonder where Kate go last summer.",
      "bad": 4,
      "fix": [
       "went"
      ],
      "why": "Речь о прошлом лете. Прямой вопрос: Where *did* Kate go? did убрали — глагол в прошедшем: *went*.",
      "wrong": [
       {
        "a": [
         "goes",
         "goed"
        ],
        "why": "Нужно прошедшее время неправильного глагола go: *went*."
       }
      ]
     }
    },
    {
     "s": "I want to know what this word mean.",
     "bad": 7,
     "fix": [
      "means"
     ],
     "why": "Прямой вопрос: What *does* this word mean? does убрали — -s переходит к глаголу: *means*.",
     "wrong": [
      {
       "a": [
        "meant"
       ],
       "why": "Спрашиваем, что слово значит сейчас: *means*."
      }
     ],
     "retry": {
      "s": "Could you tell me where your guide live?",
      "bad": 7,
      "fix": [
       "lives"
      ],
      "why": "Прямой вопрос: Where *does* your guide live? does убрали — -s переходит к глаголу: *lives*.",
      "wrong": [
       {
        "a": [
         "lived"
        ],
        "why": "Спрашиваем, где гид живёт сейчас: *lives*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни: в косвенном вопросе прямой порядок; «?» — только после Could you tell me…? и Do you know…?",
   "items": [
    {
     "q": "Три предложения составлены верно, а в одном ошибка. Где ошибка?",
     "cards": [
      {
       "t": "Do you know where are my keys?",
       "ok": true,
       "why": "Здесь порядок обычного вопроса. Правильно: Do you know where *my keys are*?"
      },
      {
       "t": "Could you tell me where the lift is?",
       "why": "Прямой порядок: *the lift is* — верно."
      },
      {
       "t": "Do you know who that boy is?",
       "why": "Прямой порядок: *that boy is* — верно."
      },
      {
       "t": "I wonder what she wants.",
       "why": "Прямой порядок и точка после I wonder — верно."
      }
     ],
     "why": "В косвенном вопросе сначала кто/что, потом глагол: where my keys are.",
     "retry": {
      "q": "Три предложения составлены верно, а в одном ошибка. Где ошибка?",
      "cards": [
       {
        "t": "I wonder why is he so happy.",
        "ok": true,
        "why": "Здесь порядок обычного вопроса. Правильно: I wonder why *he is* so happy."
       },
       {
        "t": "Could you tell me when the shop opens?",
        "why": "Без does, -s у глагола — верно."
       },
       {
        "t": "I want to know where you live.",
        "why": "Прямой порядок и точка — верно."
       },
       {
        "t": "Do you know what time it is?",
        "why": "Прямой порядок: *it is* — верно."
       }
      ],
      "why": "В косвенном вопросе сначала кто/что, потом глагол: why he is."
     }
    },
    {
     "q": "После какого начала в конце нужен знак вопроса?",
     "cards": [
      {
       "t": "Could you tell me…",
       "ok": true,
       "why": "Could you tell me…? — это вопрос, поэтому в конце «?». Остальные три — не вопросы, после них точка."
      },
      {
       "t": "I wonder…",
       "why": "После I wonder — точка."
      },
      {
       "t": "I want to know…",
       "why": "После I want to know — точка."
      },
      {
       "t": "I doubt…",
       "why": "После I doubt — точка."
      }
     ],
     "why": "«?» ставим только после Could you tell me…? и Do you know…?",
     "retry": {
      "q": "После какого начала в конце нужен знак вопроса?",
      "cards": [
       {
        "t": "Do you know…",
        "ok": true,
        "why": "Do you know…? — это вопрос, поэтому в конце «?». Остальные три — не вопросы, после них точка."
       },
       {
        "t": "I doubt…",
        "why": "После I doubt — точка."
       },
       {
        "t": "I wonder…",
        "why": "После I wonder — точка."
       },
       {
        "t": "I want to know…",
        "why": "После I want to know — точка."
       }
      ],
      "why": "«?» ставим только после Could you tell me…? и Do you know…?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Письмо принимающей семье",
   "hint": "Глагол вопроса стоит в конце, после того, о ком или о чём речь. Вежливое начало (tell, know, wonder, want) не отмечай.",
   "items": [
    {
     "task": "Анна пишет миссис Хилл, у которой будет жить. Нажми на глаголы из самих вопросов — они стоят после того, о ком или о чём речь.",
     "text": "Dear Mrs Hill, I'm really excited about my trip! Could you tell me what time my train arrives? I want to know how far your house is from the station. I wonder what your children like.",
     "ok": [
      17,
      26,
      35
     ],
     "notes": {
      "11": "*tell* — из вежливого начала Could you tell me. Глагол самого вопроса — *arrives*: my train arrives.",
      "19": "*want* — из начала I want to know. Глагол самого вопроса — *is*: your house is.",
      "31": "*wonder* — из начала I wonder. Глагол самого вопроса — *like*: your children like."
     },
     "why": "В косвенном вопросе глагол стоит после того, о ком речь: my train arrives, your house is, your children like.",
     "retry": {
      "task": "Анна пишет подруге Люси. Нажми на глаголы из самих вопросов — они стоят после того, о ком или о чём речь.",
      "text": "Hi Lucy! Do you know where Tom is? I wonder why he looks so sad. Could you tell me what his new phone number is?",
      "ok": [
       7,
       12,
       24
      ],
      "notes": {
       "4": "*know* — из вежливого начала Do you know. Глагол самого вопроса — *is*: Tom is.",
       "9": "*wonder* — из начала I wonder. Глагол самого вопроса — *looks*: he looks.",
       "17": "*tell* — из начала Could you tell me. Глагол самого вопроса — *is*: his number is."
      },
      "why": "В косвенном вопросе глагол стоит после того, о ком речь: Tom is, he looks, his number is."
     }
    }
   ]
  }
 ]
};
