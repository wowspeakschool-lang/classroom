/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-indirect-questions",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported questions",
 "title": "Indirect questions: Could you tell me where…? I wonder if…",
 "video": "10+/10+/Indirect Questions+Neighbours/Webinar 10+ 09.10 Indirect questions+Neighbours.mp4",
 "memo": {
  "rule": "Вежливый вопрос «Не подскажете, …?» начинаем с *Could you tell me…? / Do you know…?*, а дальше — *порядок слов как в утверждении*: сначала кто/что, потом глагол, без do / does / did.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Прямой вопрос",
     "Where {o:is} the charger?\nГде зарядка?"
    ],
    [
     "Косвенный",
     "{p:Could you tell me} where the charger {o:is}?\nНе подскажете, где зарядка?"
    ],
    [
     "Прямой с do / does / did",
     "How much {r:does} this laptop {o:cost}?\nСколько стоит этот ноутбук?"
    ],
    [
     "Косвенный",
     "{p:Do you know} how much this laptop {o:costs}?\nВы не знаете, сколько стоит этот ноутбук?"
    ],
    [
     "Вопрос «да / нет»",
     "{p:Can you tell me} {b:if} it {o:has} a camera?\nНе подскажете, есть ли в нём камера?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Знак вопроса или точка?",
    "head": [
     "Начало",
     "В конце"
    ],
    "rows": [
     [
      "{p:Could you tell me…}\n{p:Do you know…}\n{p:Can you tell me…}",
      "*?* — это вопрос"
     ],
     [
      "{p:I wonder…}\n{p:I want to know…}\n{p:I doubt…}",
      "*.* — это утверждение:\nI wonder {b:if} this phone {o:is} new.\nИнтересно, новый ли этот телефон."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Could you tell me where is the shop?",
    "good": "Could you tell me where the shop is?",
    "why": "Сначала *кто/что*, потом глагол: the shop is."
   },
   {
    "bad": "Do you know what time does it start?",
    "good": "Do you know what time it starts?",
    "why": "*does* убираем, к глаголу — -s."
   },
   {
    "bad": "I wonder if this tablet is cheap?",
    "good": "I wonder if this tablet is cheap.",
    "why": "После I wonder — точка."
   }
  ],
  "remember": "После вопросительного слова или {b:if} — порядок как в утверждении: where {o:the shop is}, {b:if} {o:it works}. Никаких {r:do / does / did}.",
  "note": "Вопрос «да / нет» превращается в *if* или *whether*: Does it work? → Do you know if it works?",
  "examples": [
   {
    "en": "Could you tell me where the nearest computer shop is?",
    "ru": "Не подскажете, где ближайший компьютерный магазин?"
   },
   {
    "en": "Do you know how this printer works?",
    "ru": "Вы не знаете, как работает этот принтер?"
   },
   {
    "en": "I wonder if this phone has a good camera.",
    "ru": "Интересно, хорошая ли у этого телефона камера."
   },
   {
    "en": "I doubt whether he can fix my laptop today.",
    "ru": "Сомневаюсь, что он сможет починить мой ноутбук сегодня."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как спросить вежливо?",
   "say": "Выбери правильный вариант.",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "q": "Как вежливо спросить продавца, сколько стоит планшет?",
     "opts": [
      {
       "t": "Could you tell me how much this tablet costs?",
       "ok": true,
       "why": "Порядок как в утверждении: this tablet *costs*, без does."
      },
      {
       "t": "Could you tell me how much does this tablet cost?",
       "why": "В косвенном вопросе *does* убираем: how much this tablet *costs*."
      },
      {
       "t": "Could you tell me how much costs this tablet?",
       "why": "Сначала кто/что, потом глагол: this tablet *costs*."
      }
     ],
     "retry": {
      "q": "Как вежливо спросить, во сколько закрывается магазин?",
      "opts": [
       {
        "t": "Do you know what time the shop closes?",
        "ok": true,
        "why": "Порядок как в утверждении: the shop *closes*, без does."
       },
       {
        "t": "Do you know what time does the shop close?",
        "why": "В косвенном вопросе *does* убираем: the shop *closes*."
       },
       {
        "t": "Do you know what time closes the shop?",
        "why": "Сначала кто/что, потом глагол: the shop *closes*."
       }
      ]
     }
    },
    {
     "q": "Could you tell me where ___?",
     "opts": [
      {
       "t": "the charger is",
       "ok": true,
       "why": "Сначала кто/что, потом глагол: the charger *is*."
      },
      {
       "t": "is the charger",
       "why": "Это порядок прямого вопроса. В косвенном — the charger *is*."
      },
      {
       "t": "does the charger is",
       "why": "does здесь не нужен, а порядок — как в утверждении: the charger *is*."
      }
     ],
     "retry": {
      "q": "Do you know when ___?",
      "opts": [
       {
        "t": "the new phone comes out",
        "ok": true,
        "why": "Порядок как в утверждении: the new phone *comes out*."
       },
       {
        "t": "does the new phone come out",
        "why": "В косвенном вопросе *does* убираем: the new phone *comes out*."
       },
       {
        "t": "comes out the new phone",
        "why": "Сначала кто/что, потом глагол: the new phone *comes out*."
       }
      ]
     }
    },
    {
     "q": "I wonder ___ this laptop has a webcam.",
     "opts": [
      {
       "t": "if",
       "ok": true,
       "why": "Вопрос «да / нет» (есть ли?) — через *if*."
      },
      {
       "t": "that",
       "why": "*that* — «что». А здесь «есть ли» — *if*."
      },
      {
       "t": "does",
       "why": "*does* в косвенном вопросе не ставят. Вопрос «да / нет» — через *if*."
      }
     ],
     "retry": {
      "q": "Can you tell me ___ the printer is working?",
      "opts": [
       {
        "t": "whether",
        "ok": true,
        "why": "Вопрос «да / нет» (работает ли?) — через *whether* (= if)."
       },
       {
        "t": "that",
        "why": "*that* — «что». А здесь «работает ли» — *whether* / if."
       },
       {
        "t": "is",
        "why": "*is* уже стоит после the printer. Вопрос «да / нет» — через *whether* / if."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вопрос или точка?",
   "say": "Какой знак нужен в конце? Разложи по столбикам.",
   "hint": "Could you tell me…, Do you know…, Can you tell me… — это вопрос: *?*. I wonder…, I want to know…, I doubt… — это утверждение: *.*",
   "items": [
    {
     "cols": [
      "Ставим «?»",
      "Ставим «.»"
     ],
     "cards": [
      {
       "t": "Could you tell me where the printer is",
       "c": 0,
       "why": "Could you tell me… — это вопрос: ставим «?»."
      },
      {
       "t": "Do you know if the café has Wi-Fi",
       "c": 0,
       "why": "Do you know… — это вопрос: ставим «?»."
      },
      {
       "t": "Can you tell me how this works",
       "c": 0,
       "why": "Can you tell me… — это вопрос: ставим «?»."
      },
      {
       "t": "I wonder why my laptop is so slow",
       "c": 1,
       "why": "I wonder… — это утверждение: ставим точку."
      },
      {
       "t": "I want to know how much it costs",
       "c": 1,
       "why": "I want to know… — это утверждение: ставим точку."
      },
      {
       "t": "I doubt if he can fix it",
       "c": 1,
       "why": "I doubt… — это утверждение: ставим точку."
      }
     ],
     "why": "Could you tell me / Do you know / Can you tell me — «?». I wonder / I want to know / I doubt — «.».",
     "retry": {
      "cols": [
       "Ставим «?»",
       "Ставим «.»"
      ],
      "cards": [
       {
        "t": "Do you know who invented the telephone",
        "c": 0,
        "why": "Do you know… — это вопрос: ставим «?»."
       },
       {
        "t": "Could you tell me when the shop opens",
        "c": 0,
        "why": "Could you tell me… — это вопрос: ставим «?»."
       },
       {
        "t": "Can you tell me if this phone is new",
        "c": 0,
        "why": "Can you tell me… — это вопрос: ставим «?»."
       },
       {
        "t": "I wonder what this button does",
        "c": 1,
        "why": "I wonder… — это утверждение: ставим точку."
       },
       {
        "t": "I'd like to know why it isn't working",
        "c": 1,
        "why": "I'd like to know… — это утверждение: ставим точку."
       },
       {
        "t": "I doubt whether this game is any good",
        "c": 1,
        "why": "I doubt… — это утверждение: ставим точку."
       }
      ],
      "why": "Could you tell me / Do you know / Can you tell me — «?». I wonder / I'd like to know / I doubt — «.»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Закончи вежливый вопрос",
   "say": "Впиши недостающее, чтобы получился косвенный вопрос.",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "q": "Where is the USB cable? → Could you tell me where ___?",
     "answers": [
      "the USB cable is"
     ],
     "why": "Порядок как в утверждении: *the USB cable is*.",
     "wrong": [
      {
       "a": [
        "is the USB cable"
       ],
       "why": "Это порядок прямого вопроса. В косвенном — *the USB cable is*."
      }
     ],
     "other": "Сначала кто/что (the USB cable), потом глагол (is).",
     "retry": {
      "q": "Where is the nearest repair shop? → Do you know where ___?",
      "answers": [
       "the nearest repair shop is"
      ],
      "why": "Порядок как в утверждении: *the nearest repair shop is*.",
      "wrong": [
       {
        "a": [
         "is the nearest repair shop"
        ],
        "why": "Это порядок прямого вопроса. В косвенном — *the nearest repair shop is*."
       }
      ],
      "other": "Сначала кто/что (the nearest repair shop), потом глагол (is)."
     }
    },
    {
     "q": "Does this phone have a good battery? → I wonder ___ this phone has a good battery.",
     "answers": [
      "if",
      "whether"
     ],
     "why": "Вопрос «да / нет» — через *if* (или whether).",
     "wrong": [
      {
       "a": [
        "does"
       ],
       "why": "*does* в косвенном вопросе не ставят. Вопрос «да / нет» — через *if*."
      },
      {
       "a": [
        "that"
       ],
       "why": "*that* — «что». А здесь «есть ли» — *if*."
      }
     ],
     "other": "Вопрос «да / нет» — if или whether.",
     "retry": {
      "q": "Is the shop open on Sundays? → Do you know ___ the shop is open on Sundays?",
      "answers": [
       "if",
       "whether"
      ],
      "why": "Вопрос «да / нет» — через *if* (или whether).",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* уже стоит после the shop. Вопрос «да / нет» — через *if*."
       },
       {
        "a": [
         "that"
        ],
        "why": "*that* — «что». А здесь «открыт ли» — *if*."
       }
      ],
      "other": "Вопрос «да / нет» — if или whether."
     }
    },
    {
     "q": "How does this app work? → I want to know how this app ___.",
     "answers": [
      "works"
     ],
     "why": "*does* убираем, а к глаголу добавляем -s: this app *works*.",
     "wrong": [
      {
       "a": [
        "work"
       ],
       "why": "does убрали — значит, -s переходит к глаголу: this app *works*."
      },
      {
       "a": [
        "does work"
       ],
       "why": "*does* в косвенном вопросе не ставят: this app *works*."
      }
     ],
     "other": "does убираем, к глаголу — -s.",
     "retry": {
      "q": "What did the engineer say? → Can you tell me what the engineer ___?",
      "answers": [
       "said"
      ],
      "why": "*did* убираем, глагол — в прошедшем: the engineer *said*.",
      "wrong": [
       {
        "a": [
         "say"
        ],
        "why": "did убрали — значит, глагол сам встаёт в прошедшее: *said*."
       },
       {
        "a": [
         "did say"
        ],
        "why": "*did* в косвенном вопросе не ставят: the engineer *said*."
       }
      ],
      "other": "did убираем, глагол — в прошедшем."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине электроники",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "names": [
      "Emma",
      "Assistant"
     ],
     "scene": "Эмма пришла в магазин электроники выбрать новый телефон.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me, could you tell me where ___?",
       "opts": [
        {
         "t": "the phones are",
         "ok": true,
         "why": "Порядок как в утверждении: *the phones are*."
        },
        {
         "t": "are the phones",
         "why": "Это порядок прямого вопроса. В косвенном — *the phones are*."
        },
        {
         "t": "do the phones are",
         "why": "do здесь не нужен: *the phones are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. They're over there, next to the laptops."
      },
      {
       "who": 0,
       "t": "Thanks. Do you know ___ this one has a good camera?",
       "opts": [
        {
         "t": "if",
         "ok": true,
         "why": "Вопрос «да / нет» — через *if*."
        },
        {
         "t": "that",
         "why": "*that* — «что». А здесь «хорошая ли» — *if*."
        },
        {
         "t": "does",
         "why": "*does* в косвенном вопросе не ставят. Вопрос «да / нет» — через *if*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it's excellent. It's one of our best phones."
      },
      {
       "who": 0,
       "t": "Great. Can you tell me how much ___?",
       "opts": [
        {
         "t": "it costs",
         "ok": true,
         "why": "Порядок как в утверждении, без does: *it costs*."
        },
        {
         "t": "does it cost",
         "why": "В косвенном вопросе *does* убираем: *it costs*."
        },
        {
         "t": "costs it",
         "why": "Сначала кто/что, потом глагол: *it costs*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's £300 at the moment."
      },
      {
       "who": 0,
       "t": "Hmm. I wonder ___ cheaper next month.",
       "opts": [
        {
         "t": "if it will be",
         "ok": true,
         "why": "Вопрос «да / нет» — *if*, дальше порядок как в утверждении: *it will be*."
        },
        {
         "t": "will it be",
         "why": "Нужен *if*, а порядок — как в утверждении: *if it will be*."
        },
        {
         "t": "if will it be",
         "why": "После if — порядок как в утверждении: *it will be*."
        }
       ]
      }
     ],
     "why": "Косвенный вопрос: порядок как в утверждении (the phones are, it costs), «да / нет» — через if.",
     "retry": {
      "names": [
       "Jack",
       "Grandma"
      ],
      "scene": "Бабушка Джека осваивает новый планшет.",
      "lines": [
       {
        "who": 1,
        "t": "Jack, could you tell me how ___ this tablet on?",
        "opts": [
         {
          "t": "I turn",
          "ok": true,
          "why": "Порядок как в утверждении, без do: *I turn*."
         },
         {
          "t": "do I turn",
          "why": "В косвенном вопросе *do* убираем: *I turn*."
         },
         {
          "t": "turn I",
          "why": "Сначала кто, потом глагол: *I turn*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sure, Grandma. Just press this button."
       },
       {
        "who": 1,
        "t": "Thank you, dear. And do you know where ___ my photos?",
        "opts": [
         {
          "t": "I can find",
          "ok": true,
          "why": "Порядок как в утверждении: *I can find*."
         },
         {
          "t": "can I find",
          "why": "Это порядок прямого вопроса. В косвенном — *I can find*."
         },
         {
          "t": "I find can",
          "why": "can стоит перед глаголом: *I can find*."
         }
        ]
       },
       {
        "who": 0,
        "t": "They're in the Gallery app."
       },
       {
        "who": 1,
        "t": "I wonder ___ my old photos are there too.",
        "opts": [
         {
          "t": "if",
          "ok": true,
          "why": "Вопрос «да / нет» — через *if*."
         },
         {
          "t": "that",
          "why": "*that* — «что». А здесь «там ли» — *if*."
         },
         {
          "t": "are",
          "why": "*are* уже стоит после my old photos. Вопрос «да / нет» — через *if*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, they are. Look!"
       },
       {
        "who": 1,
        "t": "Lovely! I want to know who ___ such a clever thing!",
        "opts": [
         {
          "t": "invented",
          "ok": true,
          "why": "who здесь — «кто», сразу глагол: *who invented*."
         },
         {
          "t": "did invent",
          "why": "*did* в косвенном вопросе не ставят: *who invented*."
         },
         {
          "t": "did invented",
          "why": "*did* в косвенном вопросе не ставят (и после did не бывает -ed). Правильно: *who invented*."
         }
        ]
       }
      ],
      "why": "Косвенный вопрос: порядок как в утверждении (I turn, I can find), «да / нет» — через if."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай вопрос вежливым",
   "say": "Перепиши вопрос так, как сказано в задании.",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "src": "Where is the computer room?",
     "task": "Начни так: Could you tell me …",
     "answers": [
      "Could you tell me where the computer room is?"
     ],
     "why": "Порядок как в утверждении: where *the computer room is*.",
     "wrong": [
      {
       "a": [
        "Could you tell me where is the computer room?"
       ],
       "why": "Это порядок прямого вопроса. В косвенном — *the computer room is*."
      }
     ],
     "other": "Could you tell me where + кто/что + глагол?",
     "retry": {
      "src": "Where is the IT teacher?",
      "task": "Начни так: Could you tell me …",
      "answers": [
       "Could you tell me where the IT teacher is?"
      ],
      "why": "Порядок как в утверждении: where *the IT teacher is*.",
      "wrong": [
       {
        "a": [
         "Could you tell me where is the IT teacher?"
        ],
        "why": "Это порядок прямого вопроса. В косвенном — *the IT teacher is*."
       }
      ],
      "other": "Could you tell me where + кто/что + глагол?"
     }
    },
    {
     "src": "When does the new game come out?",
     "task": "Начни так: Do you know …",
     "answers": [
      "Do you know when the new game comes out?"
     ],
     "why": "*does* убираем, к глаголу — -s: the new game *comes out*.",
     "wrong": [
      {
       "a": [
        "Do you know when does the new game come out?"
       ],
       "why": "В косвенном вопросе *does* убираем: the new game *comes out*."
      },
      {
       "a": [
        "Do you know when the new game come out?"
       ],
       "why": "does убрали — значит, -s переходит к глаголу: *comes out*."
      }
     ],
     "other": "Do you know when + кто/что + глагол?",
     "retry": {
      "src": "What time does the shop open?",
      "task": "Начни так: Do you know …",
      "answers": [
       "Do you know what time the shop opens?"
      ],
      "why": "*does* убираем, к глаголу — -s: the shop *opens*.",
      "wrong": [
       {
        "a": [
         "Do you know what time does the shop open?"
        ],
        "why": "В косвенном вопросе *does* убираем: the shop *opens*."
       },
       {
        "a": [
         "Do you know what time the shop open?"
        ],
        "why": "does убрали — значит, -s переходит к глаголу: *opens*."
       }
      ],
      "other": "Do you know what time + кто/что + глагол?"
     }
    },
    {
     "src": "Is this smartwatch waterproof?",
     "task": "Начни так: I wonder …",
     "answers": [
      "I wonder if this smartwatch is waterproof.",
      "I wonder whether this smartwatch is waterproof."
     ],
     "why": "Вопрос «да / нет» — через *if*, дальше порядок как в утверждении: this smartwatch *is*.",
     "wrong": [
      {
       "a": [
        "I wonder is this smartwatch waterproof."
       ],
       "why": "Нужен *if*, а порядок — как в утверждении: *if this smartwatch is*."
      },
      {
       "a": [
        "I wonder if is this smartwatch waterproof."
       ],
       "why": "После if — порядок как в утверждении: *this smartwatch is*."
      }
     ],
     "other": "I wonder if + кто/что + глагол.",
     "retry": {
      "src": "Can this robot clean windows?",
      "task": "Начни так: I wonder …",
      "answers": [
       "I wonder if this robot can clean windows.",
       "I wonder whether this robot can clean windows."
      ],
      "why": "Вопрос «да / нет» — через *if*, дальше порядок как в утверждении: this robot *can*.",
      "wrong": [
       {
        "a": [
         "I wonder can this robot clean windows."
        ],
        "why": "Нужен *if*, а порядок — как в утверждении: *if this robot can*."
       },
       {
        "a": [
         "I wonder if can this robot clean windows."
        ],
        "why": "После if — порядок как в утверждении: *this robot can*."
       }
      ],
      "other": "I wonder if + кто/что + глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сообщение на форуме",
   "hint": "В косвенном вопросе глагол стоит *после* того, кто действует: why it *is*, where I *can* buy.",
   "items": [
    {
     "task": "Нажми на первый глагол внутри каждого косвенного вопроса (после if, why, what, where).",
     "text": "Hi everyone! I wonder if anyone can help me. My laptop is new, but I don't know why it is so slow. Could you tell me what I should do? I also want to know where I can buy a cheap mouse.",
     "ok": [
      6,
      19,
      28,
      37
     ],
     "notes": {
      "11": "My laptop is new — обычное утверждение, а не косвенный вопрос.",
      "22": "Could you tell me — это начало, а глагол внутри косвенного вопроса — should.",
      "16": "know — часть начала I don't know. Глагол внутри косвенного вопроса — is."
     },
     "why": "Косвенные вопросы: if anyone can, why it is, what I should, where I can — везде сначала кто, потом глагол.",
     "retry": {
      "task": "Нажми на первый глагол внутри каждого косвенного вопроса (после where, when, if, how long).",
      "text": "Hello! Do you know where the IT room is? I want to know when it opens. I wonder if the teacher can fix my tablet. Could you tell me how long it will take?",
      "ok": [
       8,
       15,
       21,
       32
      ],
      "notes": {
       "1": "Do you know — это начало. Глагол внутри косвенного вопроса — is.",
       "25": "Could you tell me — это начало. Глагол внутри косвенного вопроса — will."
      },
      "why": "Косвенные вопросы: where the IT room is, when it opens, if the teacher can, how long it will — везде сначала кто/что, потом глагол."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлен каждый вопрос.",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "rows": [
      {
       "s": "Could you tell me where the station is?",
       "ok": true,
       "why": "Порядок как в утверждении: the station is. Верно.",
       "brief": "Верно: the station is."
      },
      {
       "s": "Do you know what time does the film start?",
       "ok": false,
       "why": "*does* убираем: *Do you know what time the film starts?*",
       "brief": "Без does: the film starts."
      },
      {
       "s": "I wonder if this game is good.",
       "ok": true,
       "why": "if + порядок как в утверждении, в конце точка. Верно.",
       "brief": "Верно: if this game is."
      },
      {
       "s": "Can you tell me how much is this phone?",
       "ok": false,
       "why": "Порядок как в утверждении: *how much this phone is*.",
       "brief": "Нужно: this phone is."
      },
      {
       "s": "I doubt whether he will come.",
       "ok": true,
       "why": "whether + порядок как в утверждении. Верно.",
       "brief": "Верно: whether he will."
      }
     ],
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "В косвенном вопросе порядок как в утверждении, без do / does / did.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "rows": [
       {
        "s": "Do you know who invented the internet?",
        "ok": true,
        "why": "who — «кто», сразу глагол: who invented. Верно.",
        "brief": "Верно: who invented."
       },
       {
        "s": "Could you tell me where is the printer?",
        "ok": false,
        "why": "Порядок как в утверждении: *where the printer is*.",
        "brief": "Нужно: the printer is."
       },
       {
        "s": "I want to know why the screen is black.",
        "ok": true,
        "why": "Порядок как в утверждении, в конце точка. Верно.",
        "brief": "Верно: the screen is."
       },
       {
        "s": "I wonder does it work.",
        "ok": false,
        "why": "Вопрос «да / нет» — через if: *I wonder if it works*.",
        "brief": "Нужно: if it works."
       },
       {
        "s": "Can you tell me if the shop is open?",
        "ok": true,
        "why": "if + порядок как в утверждении. Верно.",
        "brief": "Верно: if the shop is."
       }
      ],
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "В косвенном вопросе порядок как в утверждении, без do / does / did; «да / нет» — через if."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "s": "Do you know what time the shop close?",
     "bad": 7,
     "fix": [
      "closes"
     ],
     "why": "does убрали — значит, -s переходит к глаголу: *closes*.",
     "wrong": [
      {
       "a": [
        "does close",
        "closing"
       ],
       "why": "В косвенном вопросе — без does, как в утверждении: the shop *closes*."
      }
     ],
     "pick": {
      "0": "Do you know — верное начало. Ошибка в глаголе в конце."
     },
     "retry": {
      "s": "Can you tell me how this machine work?",
      "bad": 7,
      "fix": [
       "works"
      ],
      "why": "does убрали — значит, -s переходит к глаголу: *works*.",
      "wrong": [
       {
        "a": [
         "does work",
         "working"
        ],
        "why": "В косвенном вопросе — без does, как в утверждении: this machine *works*."
       }
      ],
      "pick": {
       "0": "Can you tell me — верное начало. Ошибка в глаголе в конце."
      }
     }
    },
    {
     "s": "I wonder what this laptop has a camera.",
     "bad": 2,
     "fix": [
      "if",
      "whether"
     ],
     "why": "«Есть ли» — вопрос «да / нет»: *if* (whether).",
     "wrong": [
      {
       "a": [
        "that",
        "does"
       ],
       "why": "Вопрос «да / нет» в косвенной форме — через *if* / whether."
      }
     ],
     "pick": {
      "5": "has стоит правильно — после this laptop. Ошибка в слове перед this laptop."
     },
     "retry": {
      "s": "Could you tell me what the shop is open on Sundays?",
      "bad": 4,
      "fix": [
       "if",
       "whether"
      ],
      "why": "«Открыт ли» — вопрос «да / нет»: *if* (whether).",
      "wrong": [
       {
        "a": [
         "that",
         "does"
        ],
        "why": "Вопрос «да / нет» в косвенной форме — через *if* / whether."
       }
      ],
      "pick": {
       "7": "is стоит правильно — после the shop. Ошибка в слове перед the shop."
      }
     }
    },
    {
     "s": "Do you know what the teacher say yesterday?",
     "bad": 6,
     "fix": [
      "said"
     ],
     "why": "did убрали — глагол сам встаёт в прошедшее: *said*.",
     "wrong": [
      {
       "a": [
        "says",
        "did say"
       ],
       "why": "yesterday — прошлое, без did: the teacher *said*."
      }
     ],
     "pick": {
      "0": "Do you know — верное начало. Ошибка в глаголе после the teacher."
     },
     "retry": {
      "s": "Can you tell me when the parcel arrive yesterday?",
      "bad": 7,
      "fix": [
       "arrived"
      ],
      "why": "did убрали — глагол сам встаёт в прошедшее: *arrived*.",
      "wrong": [
       {
        "a": [
         "arrives",
         "did arrive"
        ],
        "why": "yesterday — прошлое, без did: the parcel *arrived*."
       }
      ],
      "pick": {
       "0": "Can you tell me — верное начало. Ошибка в глаголе после the parcel."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Начало (Could you tell me / Do you know / I wonder) + вопросительное слово или *if* + кто/что + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Не подскажете, где компьютерный класс?",
     "words": [
      "could",
      "you",
      "tell",
      "me",
      "where",
      "the",
      "computer",
      "room",
      "is"
     ],
     "answer": "Could you tell me where the computer room is?",
     "why": "Порядок как в утверждении: where *the computer room is*.",
     "extra": [
      "does"
     ],
     "extraWhy": {
      "does": "does в косвенном вопросе не ставят."
     },
     "other": "Начни с Could you tell me …",
     "retry": {
      "ru": "Вы не знаете, когда открывается магазин?",
      "words": [
       "do",
       "you",
       "know",
       "when",
       "the",
       "shop",
       "opens"
      ],
      "answer": "Do you know when the shop opens?",
      "why": "Порядок как в утверждении: when *the shop opens*.",
      "extra": [
       "does"
      ],
      "extraWhy": {
       "does": "does в косвенном вопросе не ставят: the shop opens."
      },
      "other": "Начни с Do you know …"
     }
    },
    {
     "ru": "Интересно, работает ли этот принтер.",
     "words": [
      "I",
      "wonder",
      "if",
      "this",
      "printer",
      "works"
     ],
     "answer": "I wonder if this printer works.",
     "why": "Вопрос «да / нет» — через *if*: if this printer *works*.",
     "extra": [
      "does"
     ],
     "extraWhy": {
      "does": "does в косвенном вопросе не ставят: if this printer works."
     },
     "other": "Начни с I wonder …",
     "retry": {
      "ru": "Я хочу знать, сколько стоит этот ноутбук.",
      "words": [
       "I",
       "want",
       "to",
       "know",
       "how",
       "much",
       "this",
       "laptop",
       "costs"
      ],
      "answer": "I want to know how much this laptop costs.",
      "why": "Порядок как в утверждении: how much *this laptop costs*.",
      "extra": [
       "does"
      ],
      "extraWhy": {
       "does": "does в косвенном вопросе не ставят: this laptop costs."
      },
      "other": "Начни с I want to know …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "После Could you tell me / Do you know / I wonder — порядок как в утверждении: сначала *кто/что*, потом глагол. Без do / does / did. Вопрос «да / нет» — через *if / whether*.",
   "items": [
    {
     "q": "Три вопроса составлены правильно, один — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "Could you tell me where the lift is?",
       "why": "Подходит: the lift is — порядок как в утверждении."
      },
      {
       "t": "Do you know if the shop sells chargers?",
       "why": "Подходит: if the shop sells — верно."
      },
      {
       "t": "I wonder why my phone is so slow.",
       "why": "Подходит: my phone is — порядок как в утверждении."
      },
      {
       "t": "Can you tell me what time does it open?",
       "why": "Ошибка: does не нужен — *what time it opens*.",
       "ok": true
      }
     ],
     "why": "В косвенном вопросе порядок как в утверждении, без do / does / did.",
     "retry": {
      "q": "Три вопроса составлены правильно, один — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "Do you know who made this robot?",
        "why": "Подходит: who made — верно."
       },
       {
        "t": "I want to know how it works.",
        "why": "Подходит: it works — порядок как в утверждении."
       },
       {
        "t": "Could you tell me where is the exit?",
        "why": "Ошибка: порядок как в утверждении — *where the exit is*.",
        "ok": true
       },
       {
        "t": "I doubt if it's true.",
        "why": "Подходит: if it's — порядок как в утверждении."
       }
      ],
      "why": "В косвенном вопросе порядок как в утверждении: сначала кто/что, потом глагол."
     }
    }
   ]
  }
 ]
};
