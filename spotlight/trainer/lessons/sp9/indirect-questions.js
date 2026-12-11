/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-indirect-questions",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Indirect questions",
 "title": "Indirect questions: Could you tell me…? Do you know if…?",
 "video": "10+/10+/Indirect Questions+Neighbours/Webinar 10+ 09.10 Indirect questions+Neighbours.mp4",
 "memo": {
  "rule": "Косвенный вопрос — вопрос «внутри» фразы: *Could you tell me…? Do you know…? I wonder…* После такого начала порядок слов — *как в утверждении*: сначала кто/что, потом глагол. {r:do / does / did} не нужны.",
  "table": {
   "head": [
    "Прямой вопрос",
    "Косвенный вопрос"
   ],
   "rows": [
    [
     "Where {r:is} *the bank*?",
     "Could you tell me where *the bank* {b:is}?\nНе подскажете, где банк?"
    ],
    [
     "When {r:does} *the shop* open?",
     "Do you know when *the shop* {b:opens}?\nВы не знаете, когда открывается магазин?"
    ],
    [
     "{r:Is} *the park* open?",
     "Do you know {p:if} *the park* {b:is} open?\nВы не знаете, открыт ли парк?"
    ],
    [
     "{r:Did} *they* move here?",
     "I wonder {p:whether} *they* {b:moved} here.\nИнтересно, переехали ли они сюда."
    ]
   ]
  },
  "tables": [
   {
    "title": "Какой знак в конце?",
    "head": [
     "Начало",
     "Знак",
     "Пример"
    ],
    "rows": [
     [
      "Could you tell me…\nDo you know…",
      "{g:?}\nэто вопрос",
      "Do you know where Tom lives{g:?}"
     ],
     [
      "I wonder…\nI want to know…\nI doubt…",
      "{r:.}\nэто не вопрос",
      "I wonder where Tom lives{r:.}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Could you tell me where is the station?",
    "good": "Could you tell me where the station is?",
    "why": "Порядок как в утверждении: *the station is*."
   },
   {
    "bad": "Do you know what time does the shop close?",
    "good": "Do you know what time the shop closes?",
    "why": "*does* убираем, -s переходит к глаголу."
   },
   {
    "bad": "I wonder are they friendly?",
    "good": "I wonder if they are friendly.",
    "why": "Нет вопросительного слова — *if / whether*; после I wonder — точка."
   }
  ],
  "remember": "Нет вопросительного слова (Is…? Do…? Can…?) — ставим {p:if} или {p:whether} («ли»): Is it open? → Do you know {p:if} it's open?",
  "note": "*if* и *whether* значат одно и то же. *I doubt* — «сомневаюсь»: I doubt whether he'll come. — Сомневаюсь, что он придёт.",
  "examples": [
   {
    "en": "Could you tell me where the post office is?",
    "ru": "Не подскажете, где почта?"
   },
   {
    "en": "Do you know if our new neighbours have got a dog?",
    "ru": "Ты не знаешь, есть ли у наших новых соседей собака?"
   },
   {
    "en": "I wonder why the Browns moved to the country.",
    "ru": "Интересно, почему Брауны переехали за город."
   },
   {
    "en": "I want to know whether the bus stops here.",
    "ru": "Я хочу знать, останавливается ли здесь автобус."
   },
   {
    "en": "I doubt whether the shop is open so late.",
    "ru": "Сомневаюсь, что магазин открыт так поздно."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как спросить вежливо?",
   "hint": "После вопросительного слова — порядок как в утверждении: кто/что → глагол. Нет вопросительного слова — *if / whether*.",
   "items": [
    {
     "q": "Ты вежливо спрашиваешь нового соседа, где ближайшая аптека.",
     "opts": [
      {
       "t": "Could you tell me where the nearest chemist's is?",
       "ok": true,
       "why": "Порядок как в утверждении: *the nearest chemist's is*. В конце «?» — после Could you tell me это вопрос."
      },
      {
       "t": "Could you tell me where is the nearest chemist's?",
       "why": "После where — порядок как в утверждении: сначала *the nearest chemist's*, потом *is*."
      },
      {
       "t": "Could you tell me where the nearest chemist's?",
       "why": "Пропал глагол *is*. Он стоит в конце: where the nearest chemist's *is*."
      }
     ],
     "retry": {
      "q": "Ты вежливо спрашиваешь соседку, где автобусная остановка.",
      "opts": [
       {
        "t": "Could you tell me where the bus stop is?",
        "ok": true,
        "why": "Порядок как в утверждении: *the bus stop is*. В конце «?» — после Could you tell me это вопрос."
       },
       {
        "t": "Could you tell me where is the bus stop?",
        "why": "После where — порядок как в утверждении: сначала *the bus stop*, потом *is*."
       },
       {
        "t": "Could you tell me where the bus stop?",
        "why": "Пропал глагол *is*. Он стоит в конце: where the bus stop *is*."
       }
      ]
     }
    },
    {
     "q": "Ты хочешь узнать у соседки, работает ли магазин по воскресеньям.",
     "opts": [
      {
       "t": "Do you know if the shop opens on Sundays?",
       "ok": true,
       "why": "Вопроса со словом нет (Does the shop open…?) — ставим *if*, дальше порядок как в утверждении: *the shop opens*."
      },
      {
       "t": "Do you know does the shop open on Sundays?",
       "why": "В косвенном вопросе *does* не ставят. Вместо него — *if*: if *the shop opens*."
      },
      {
       "t": "Do you know the shop opens on Sundays?",
       "why": "Без *if* выходит «Ты знаешь, что магазин работает?». А нам нужно «работает *ли*» — *if the shop opens*."
      }
     ],
     "retry": {
      "q": "Ты хочешь узнать у соседа, есть ли рядом бассейн.",
      "opts": [
       {
        "t": "Do you know if there is a swimming pool near here?",
        "ok": true,
        "why": "Вопроса со словом нет (Is there…?) — ставим *if*, дальше порядок как в утверждении: *there is*."
       },
       {
        "t": "Do you know is there a swimming pool near here?",
        "why": "После Do you know нужно *if* и прямой порядок: if *there is*."
       },
       {
        "t": "Do you know if is there a swimming pool near here?",
        "why": "После *if* — порядок как в утверждении: if *there is*, а не *is there*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Знак вопроса или точка?",
   "hint": "Смотри на начало: спрашиваем (Could you tell me…? Do you know…?) или рассуждаем вслух (I wonder, I want to know, I doubt)?",
   "items": [
    {
     "cols": [
      "В конце «?»",
      "В конце точка"
     ],
     "cards": [
      {
       "t": "Could you tell me where the library is…",
       "c": 0,
       "why": "*Could you tell me…* — это вопрос: в конце «?»."
      },
      {
       "t": "I wonder if the new neighbours are nice…",
       "c": 1,
       "why": "*I wonder* — «интересно» — рассуждение вслух: в конце точка."
      },
      {
       "t": "Do you know whether the café is open…",
       "c": 0,
       "why": "*Do you know…* — это вопрос: в конце «?»."
      },
      {
       "t": "I want to know why the street is so noisy…",
       "c": 1,
       "why": "*I want to know* — «хочу знать» — утверждение: в конце точка."
      },
      {
       "t": "I doubt whether he'll help us…",
       "c": 1,
       "why": "*I doubt* — «сомневаюсь» — утверждение: в конце точка."
      },
      {
       "t": "Do you know who lives in that house…",
       "c": 0,
       "why": "*Do you know…* — это вопрос: в конце «?»."
      }
     ],
     "why": "После Could you tell me / Do you know — «?». После I wonder / I want to know / I doubt — точка.",
     "retry": {
      "cols": [
       "В конце «?»",
       "В конце точка"
      ],
      "cards": [
       {
        "t": "Do you know where the nearest bank is…",
        "c": 0,
        "why": "*Do you know…* — это вопрос: в конце «?»."
       },
       {
        "t": "I wonder why Mr Grey never says hello…",
        "c": 1,
        "why": "*I wonder* — рассуждение вслух: в конце точка."
       },
       {
        "t": "Could you tell me if this bus goes to the centre…",
        "c": 0,
        "why": "*Could you tell me…* — это вопрос: в конце «?»."
       },
       {
        "t": "I want to know when the street party starts…",
        "c": 1,
        "why": "*I want to know* — утверждение: в конце точка."
       },
       {
        "t": "I doubt if the shop sells newspapers…",
        "c": 1,
        "why": "*I doubt* — утверждение: в конце точка."
       },
       {
        "t": "Could you tell me what time the park closes…",
        "c": 0,
        "why": "*Could you tell me…* — это вопрос: в конце «?»."
       }
      ],
      "why": "После Could you tell me / Do you know — «?». После I wonder / I want to know / I doubt — точка."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши",
   "hint": "Нет вопросительного слова — *if / whether*. *does* убрали — -s переходит к глаголу.",
   "items": [
    {
     "q": "Do you know ___ the new neighbours have got any children?",
     "answers": [
      "if",
      "whether"
     ],
     "why": "Прямой вопрос без вопросительного слова (Have they got…?) — в косвенном ставим *if* или *whether*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "*have* уже стоит на своём месте — после the new neighbours. Перед ними нужно «ли»: *if* / *whether*."
      },
      {
       "a": [
        "that"
       ],
       "why": "*that* — «что». Получится «ты знаешь, что у них есть дети». А мы спрашиваем «есть *ли*»: *if* / *whether*."
      }
     ],
     "other": "Нужно слово «ли»: if или whether.",
     "retry": {
      "q": "Could you tell me ___ the library is open today?",
      "answers": [
       "if",
       "whether"
      ],
      "why": "Прямой вопрос без вопросительного слова (Is the library open…?) — в косвенном ставим *if* или *whether*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* уже стоит на своём месте — после the library. Перед ней нужно «ли»: *if* / *whether*."
       },
       {
        "a": [
         "that"
        ],
        "why": "*that* — «что». А мы спрашиваем «открыта *ли*»: *if* / *whether*."
       }
      ],
      "other": "Нужно слово «ли»: if или whether."
     }
    },
    {
     "q": "Could you tell me what time the post office ___ (close)?",
     "answers": [
      "closes"
     ],
     "why": "Прямой вопрос: What time *does* the post office close? В косвенном does нет, -s переходит к глаголу: *closes*.",
     "wrong": [
      {
       "a": [
        "close"
       ],
       "why": "Post office — «она», одна. does убрали — нужно -s: *closes*."
      },
      {
       "a": [
        "does close"
       ],
       "why": "В косвенном вопросе does не ставят: *closes*."
      }
     ],
     "other": "Глагол с -s: does в косвенном вопросе нет.",
     "retry": {
      "q": "Do you know where Mrs Smith ___ (live)?",
      "answers": [
       "lives"
      ],
      "why": "Прямой вопрос: Where *does* Mrs Smith live? В косвенном does нет, -s переходит к глаголу: *lives*.",
      "wrong": [
       {
        "a": [
         "live"
        ],
        "why": "Mrs Smith — «она». does убрали — нужно -s: *lives*."
       },
       {
        "a": [
         "does live"
        ],
        "why": "В косвенном вопросе does не ставят: *lives*."
       }
      ],
      "other": "Глагол с -s: does в косвенном вопросе нет."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новые соседи",
   "hint": "После вопросительного слова — кто/что, потом глагол. Нет вопросительного слова — *if / whether*.",
   "items": [
    {
     "names": [
      "Emma",
      "Mrs Clark"
     ],
     "scene": "Семья Эммы только что переехала. Эмма знакомится с соседкой.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! We've just moved in next door. Could you tell me ___?",
       "opts": [
        {
         "t": "where the nearest supermarket is",
         "ok": true,
         "why": "Порядок как в утверждении: *the nearest supermarket is*."
        },
        {
         "t": "where is the nearest supermarket",
         "why": "После where — сначала *the nearest supermarket*, потом *is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. It's on Green Street, about five minutes' walk."
      },
      {
       "who": 0,
       "t": "Thanks! Do you know ___ on Sundays?",
       "opts": [
        {
         "t": "if it's open",
         "ok": true,
         "why": "Нет вопросительного слова (Is it open?) — ставим *if*: if it's open."
        },
        {
         "t": "is it open",
         "why": "После Do you know — *if* и порядок как в утверждении: *if it's open*."
        },
        {
         "t": "if is it open",
         "why": "После *if* — порядок как в утверждении: if *it is* (it's) open."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it is. It opens at ten."
      },
      {
       "who": 0,
       "t": "I also want to know ___ near here.",
       "opts": [
        {
         "t": "whether there is a sports centre",
         "ok": true,
         "why": "Нет вопросительного слова (Is there…?) — *whether*, потом *there is*."
        },
        {
         "t": "is there a sports centre",
         "why": "После I want to know — *whether / if* и порядок как в утверждении: *whether there is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "There's one by the park. My son Jack goes there every day."
      },
      {
       "who": 0,
       "t": "Great! I wonder ___ to play tennis with me.",
       "opts": [
        {
         "t": "if he would like",
         "ok": true,
         "why": "Нет вопросительного слова (Would he like…?) — *if*, потом *he would like*."
        },
        {
         "t": "would he like",
         "why": "После I wonder — *if* и порядок как в утверждении: *if he would like*."
        }
       ]
      }
     ],
     "why": "После вопросительного слова — порядок как в утверждении. Нет вопросительного слова — *if / whether*.",
     "retry": {
      "names": [
       "Tom",
       "Mr Jones"
      ],
      "scene": "Том несёт соседу, мистеру Джонсу, письмо, которое по ошибке попало к ним в ящик.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning, Mr Jones! This letter came to our house. Do you know ___?",
        "opts": [
         {
          "t": "who it is from",
          "ok": true,
          "why": "Порядок как в утверждении: *it is from*."
         },
         {
          "t": "who is it from",
          "why": "После who — порядок как в утверждении: сначала *it*, потом *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, thank you, Tom! It's from my sister in Canada."
       },
       {
        "who": 0,
        "t": "Cool! Could you tell me ___ Canada?",
        "opts": [
         {
          "t": "if you have ever been to",
          "ok": true,
          "why": "Нет вопросительного слова (Have you ever been…?) — *if*, потом *you have*."
         },
         {
          "t": "have you ever been to",
          "why": "После Could you tell me — *if* и порядок как в утверждении: *if you have ever been*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, twice! It's a beautiful country."
       },
       {
        "who": 0,
        "t": "I'd love to go there. I wonder ___.",
        "opts": [
         {
          "t": "how long the flight takes",
          "ok": true,
          "why": "*does* убираем, -s переходит к глаголу: *the flight takes*."
         },
         {
          "t": "how long does the flight take",
          "why": "В косвенном вопросе does не ставят: how long *the flight takes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "About seven hours from London."
       },
       {
        "who": 0,
        "t": "Wow! I doubt ___ me go, but I'll ask!",
        "opts": [
         {
          "t": "whether my parents will let",
          "ok": true,
          "why": "*whether* + порядок как в утверждении: *my parents will let*."
         },
         {
          "t": "will my parents let",
          "why": "После I doubt — *whether / if* и порядок как в утверждении: *whether my parents will let*."
         }
        ]
       }
      ],
      "why": "После вопросительного слова — порядок как в утверждении. Нет вопросительного слова — *if / whether*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай вопрос косвенным",
   "hint": "Вопросительное слово остаётся, а если его нет — ставим *if*. Дальше — кто/что, потом глагол. do/does/did убираем. После I wonder — точка.",
   "items": [
    {
     "src": "Where does Mr Brown work?",
     "task": "Начни так: Do you know …",
     "answers": [
      "Do you know where Mr Brown works?"
     ],
     "why": "*does* убираем, -s переходит к глаголу: where *Mr Brown works*. В конце «?».",
     "wrong": [
      {
       "a": [
        "Do you know where does Mr Brown work?"
       ],
       "why": "В косвенном вопросе does не ставят: *Mr Brown works*."
      },
      {
       "a": [
        "Do you know where Mr Brown work?"
       ],
       "why": "does убрали — -s переходит к глаголу: *works*."
      }
     ],
     "other": "Начни так: Do you know where Mr Brown … — глагол с -s, в конце «?».",
     "retry": {
      "src": "What time does the bakery open?",
      "task": "Начни так: Could you tell me …",
      "answers": [
       "Could you tell me what time the bakery opens?"
      ],
      "why": "*does* убираем, -s переходит к глаголу: what time *the bakery opens*. В конце «?».",
      "wrong": [
       {
        "a": [
         "Could you tell me what time does the bakery open?"
        ],
        "why": "В косвенном вопросе does не ставят: *the bakery opens*."
       },
       {
        "a": [
         "Could you tell me what time the bakery open?"
        ],
        "why": "does убрали — -s переходит к глаголу: *opens*."
       }
      ],
      "other": "Начни так: Could you tell me what time the bakery … — глагол с -s, в конце «?»."
     }
    },
    {
     "src": "Is the swimming pool open today?",
     "task": "Начни так: Could you tell me …",
     "answers": [
      "Could you tell me if the swimming pool is open today?",
      "Could you tell me whether the swimming pool is open today?"
     ],
     "why": "Вопросительного слова нет — ставим *if / whether*, потом порядок как в утверждении: *the swimming pool is*.",
     "wrong": [
      {
       "a": [
        "Could you tell me is the swimming pool open today?"
       ],
       "why": "Нужно *if / whether* и прямой порядок: if *the swimming pool is* open."
      },
      {
       "a": [
        "Could you tell me if is the swimming pool open today?"
       ],
       "why": "После *if* — порядок как в утверждении: *the swimming pool is*."
      }
     ],
     "other": "Начни так: Could you tell me if … — потом the swimming pool is open today?",
     "retry": {
      "src": "Are our new neighbours at home?",
      "task": "Начни так: I wonder …",
      "answers": [
       "I wonder if our new neighbours are at home.",
       "I wonder whether our new neighbours are at home."
      ],
      "why": "Вопросительного слова нет — ставим *if / whether*, потом порядок как в утверждении: *our new neighbours are*. После I wonder — точка.",
      "wrong": [
       {
        "a": [
         "I wonder are our new neighbours at home."
        ],
        "why": "Нужно *if / whether* и прямой порядок: if *our new neighbours are* at home."
       },
       {
        "a": [
         "I wonder if are our new neighbours at home."
        ],
        "why": "После *if* — порядок как в утверждении: *our new neighbours are*."
       }
      ],
      "other": "Начни так: I wonder if … — потом our new neighbours are at home, в конце точка."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Письмо подруге",
   "hint": "Глагол косвенного вопроса стоит *после* того, о ком или о чём речь. Начало (know, wonder, tell, want) не отмечай.",
   "items": [
    {
     "task": "Нажми на глаголы *внутри* косвенных вопросов (после where, what, if, whether…). Начало (know, wonder, tell) не отмечай.",
     "text": "Hi Jane! We've just moved to Oak Street. I wonder if our neighbours are friendly. Do you know where the nearest bus stop is? Mum wants to know whether the school has a swimming pool.",
     "ok": [
      13,
      23,
      31
     ],
     "notes": {
      "4": "*We've just moved* — обычное предложение, а не косвенный вопрос.",
      "9": "*I wonder* — начало, а не глагол внутри вопроса.",
      "25": "*wants to know* — начало, а не глагол внутри вопроса."
     },
     "why": "if our neighbours *are*, where the nearest bus stop *is*, whether the school *has* — глагол стоит после того, о ком или о чём речь.",
     "retry": {
      "task": "Нажми на глаголы *внутри* косвенных вопросов (после where, what, if, whether…). Начало (know, wonder, tell) не отмечай.",
      "text": "Dear Mrs Hill, thank you for the party! Could you tell me where you bought that cake? My mum wants to know if you need any help in the garden. I wonder whether your dog likes cats.",
      "ok": [
       14,
       24,
       35
      ],
      "notes": {
       "10": "*Could you tell me* — начало, а не глагол внутри вопроса.",
       "19": "*wants to know* — начало, а не глагол внутри вопроса.",
       "31": "*I wonder* — начало, а не глагол внутри вопроса."
      },
      "why": "where you *bought*, if you *need*, whether your dog *likes* — глагол стоит после того, о ком или о чём речь."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь три вещи: порядок слов (кто/что → глагол), нет ли do/does/did, есть ли *if / whether*, если нет вопросительного слова. И знак в конце.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Could you tell me where the town hall is?",
       "ok": true,
       "why": "Всё верно: прямой порядок (*the town hall is*) и «?» после Could you tell me.",
       "brief": "Прямой порядок и «?» — верно."
      },
      {
       "s": "Do you know if is the park open?",
       "ok": false,
       "why": "После *if* — порядок как в утверждении: Do you know if *the park is* open?",
       "brief": "if the park is open."
      },
      {
       "s": "I wonder whether the neighbours have got a cat.",
       "ok": true,
       "why": "Всё верно: *whether* + прямой порядок, после I wonder — точка.",
       "brief": "whether + прямой порядок, точка."
      },
      {
       "s": "Do you know what time does the market open?",
       "ok": false,
       "why": "does не нужен, -s переходит к глаголу: what time *the market opens*.",
       "brief": "the market opens."
      },
      {
       "s": "I want to know if the bus stops here?",
       "ok": false,
       "why": "После I want to know знак вопроса не ставят — в конце точка.",
       "brief": "После I want to know — точка."
      },
      {
       "s": "I doubt whether the library is open now.",
       "ok": true,
       "why": "Всё верно: *I doubt whether* + прямой порядок и точка.",
       "brief": "I doubt whether — верно."
      }
     ],
     "why": "Прямой порядок; без do/does/did; *if / whether*, если нет вопросительного слова; «?» только после Could you tell me / Do you know.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Do you know whether the café sells sandwiches?",
        "ok": true,
        "why": "Всё верно: *whether* + прямой порядок, «?» после Do you know.",
        "brief": "whether + прямой порядок — верно."
       },
       {
        "s": "Could you tell me where does Ann live?",
        "ok": false,
        "why": "does не нужен, -s переходит к глаголу: where *Ann lives*.",
        "brief": "where Ann lives."
       },
       {
        "s": "I wonder if our neighbours are at home.",
        "ok": true,
        "why": "Всё верно: *if* + прямой порядок, после I wonder — точка.",
        "brief": "if + прямой порядок, точка."
       },
       {
        "s": "Do you know is there a bank near here?",
        "ok": false,
        "why": "Нужно *if* и прямой порядок: Do you know *if there is* a bank near here?",
        "brief": "if there is."
       },
       {
        "s": "I wonder why the shop is closed?",
        "ok": false,
        "why": "После I wonder знак вопроса не ставят — в конце точка.",
        "brief": "После I wonder — точка."
       },
       {
        "s": "Could you tell me how far the station is?",
        "ok": true,
        "why": "Всё верно: прямой порядок (*the station is*) и «?».",
        "brief": "Прямой порядок и «?» — верно."
       }
      ],
      "why": "Прямой порядок; без do/does/did; *if / whether*, если нет вопросительного слова; «?» только после Could you tell me / Do you know."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нет вопросительного слова — нужно *if / whether*. do/does убрали — глагол сам берёт -s.",
   "items": [
    {
     "s": "Do you know what the shop is open on Sundays?",
     "bad": 3,
     "fix": [
      "if",
      "whether"
     ],
     "why": "Прямой вопрос: *Is* the shop open on Sundays? Вопросительного слова нет — ставим *if / whether*.",
     "wrong": [
      {
       "a": [
        "that"
       ],
       "why": "*that* — «что». А спрашиваем «открыт *ли*»: *if / whether*."
      }
     ],
     "pick": {
      "6": "*is* на месте: порядок как в утверждении (the shop is). Ошибка в слове перед the shop."
     },
     "retry": {
      "s": "I wonder that the library is open today.",
      "bad": 2,
      "fix": [
       "if",
       "whether"
      ],
      "why": "Прямой вопрос: *Is* the library open today? Вопросительного слова нет — ставим *if / whether*.",
      "wrong": [
       {
        "a": [
         "what"
        ],
        "why": "*what* — «что, какой». А здесь «открыта *ли*»: *if / whether*."
       }
      ],
      "pick": {
       "5": "*is* на месте: порядок как в утверждении (the library is). Ошибка в слове перед the library."
      }
     }
    },
    {
     "s": "Could you tell me what time the shop open?",
     "bad": 8,
     "fix": [
      "opens"
     ],
     "why": "Прямой вопрос: What time *does* the shop open? does убрали — -s переходит к глаголу: *opens*.",
     "wrong": [
      {
       "a": [
        "does open"
       ],
       "why": "В косвенном вопросе does не ставят: *opens*."
      }
     ],
     "pick": {
      "7": "*the shop* на месте: сначала кто/что, потом глагол. Ошибка в глаголе."
     },
     "retry": {
      "s": "Do you know when the swimming pool close?",
      "bad": 7,
      "fix": [
       "closes"
      ],
      "why": "Прямой вопрос: When *does* the swimming pool close? does убрали — -s переходит к глаголу: *closes*.",
      "wrong": [
       {
        "a": [
         "does close"
        ],
        "why": "В косвенном вопросе does не ставят: *closes*."
       }
      ],
      "pick": {
       "6": "*the swimming pool* на месте: сначала кто/что, потом глагол. Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "В косвенном вопросе — прямой порядок; нет вопросительного слова — *if / whether*.",
   "items": [
    {
     "q": "Четыре предложения составлены верно, а в одном ошибка. Где ошибка?",
     "cards": [
      {
       "t": "Do you know where is the post office?",
       "ok": true,
       "why": "Ошибка: после where — прямой порядок: where *the post office is*."
      },
      {
       "t": "Could you tell me if the bank is open?",
       "why": "Верно: *if* + прямой порядок."
      },
      {
       "t": "I wonder whether they like their new house.",
       "why": "Верно: *whether* + прямой порядок, точка."
      },
      {
       "t": "Do you know who lives next door?",
       "why": "Верно: who + глагол — who здесь сам «кто»."
      },
      {
       "t": "I want to know when the shop closes.",
       "why": "Верно: прямой порядок, -s у глагола, точка."
      }
     ],
     "why": "Прямой порядок; *if / whether*, если нет вопросительного слова.",
     "retry": {
      "q": "Четыре предложения составлены верно, а в одном ошибка. Где ошибка?",
      "cards": [
       {
        "t": "I wonder are the neighbours at home.",
        "ok": true,
        "why": "Ошибка: нет вопросительного слова — нужно *if / whether*: I wonder *if the neighbours are* at home."
       },
       {
        "t": "Could you tell me where the station is?",
        "why": "Верно: прямой порядок, «?»."
       },
       {
        "t": "Do you know if the café is open?",
        "why": "Верно: *if* + прямой порядок."
       },
       {
        "t": "I doubt whether he will come.",
        "why": "Верно: *whether* + прямой порядок, точка."
       },
       {
        "t": "Do you know what time it is?",
        "why": "Верно: прямой порядок (*it is*), «?»."
       }
      ],
      "why": "Прямой порядок; *if / whether*, если нет вопросительного слова."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала начало (Could you tell me / Do you know / I wonder), потом *if* или вопросительное слово, потом кто/что и глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Не подскажете, есть ли рядом почта?",
     "words": [
      "could",
      "you",
      "tell",
      "me",
      "if",
      "there",
      "is",
      "a",
      "post",
      "office",
      "near",
      "here"
     ],
     "extra": [
      "does"
     ],
     "answer": "Could you tell me if there is a post office near here?",
     "why": "Нет вопросительного слова — *if*, потом прямой порядок: *there is*.",
     "extraWhy": {
      "does": "*does* в косвенном вопросе не ставят."
     },
     "wrong": [
      {
       "a": "Could you tell me if is there a post office near here?",
       "why": "После *if* — прямой порядок: *there is*."
      }
     ],
     "other": "Начни с Could you tell me if, потом there is a post office near here?",
     "retry": {
      "ru": "Вы не знаете, открыта ли сегодня библиотека?",
      "words": [
       "do",
       "you",
       "know",
       "if",
       "the",
       "library",
       "is",
       "open",
       "today"
      ],
      "extra": [
       "does"
      ],
      "answer": "Do you know if the library is open today?",
      "why": "Нет вопросительного слова — *if*, потом прямой порядок: *the library is*.",
      "extraWhy": {
       "does": "*does* в косвенном вопросе не ставят."
      },
      "wrong": [
       {
        "a": "Do you know if is the library open today?",
        "why": "После *if* — прямой порядок: *the library is*."
       }
      ],
      "other": "Начни с Do you know if, потом the library is open today?"
     }
    },
    {
     "ru": "Интересно, где живёт наша учительница.",
     "words": [
      "I",
      "wonder",
      "where",
      "our",
      "teacher",
      "lives"
     ],
     "extra": [
      "does"
     ],
     "answer": "I wonder where our teacher lives.",
     "why": "Прямой порядок: *our teacher lives*. После I wonder — точка.",
     "extraWhy": {
      "does": "*does* в косвенном вопросе не ставят: where our teacher *lives*."
     },
     "wrong": [
      {
       "a": "I wonder where lives our teacher.",
       "why": "Сначала кто (*our teacher*), потом глагол (*lives*)."
      }
     ],
     "other": "Начни с I wonder where, потом our teacher lives.",
     "retry": {
      "ru": "Я хочу знать, во сколько начинается уличный праздник.",
      "words": [
       "I",
       "want",
       "to",
       "know",
       "what",
       "time",
       "the",
       "street",
       "party",
       "starts"
      ],
      "extra": [
       "does"
      ],
      "answer": "I want to know what time the street party starts.",
      "why": "Прямой порядок: *the street party starts*. После I want to know — точка.",
      "extraWhy": {
       "does": "*does* в косвенном вопросе не ставят: what time the street party *starts*."
      },
      "wrong": [
       {
        "a": "I want to know what time starts the street party.",
        "why": "Сначала что (*the street party*), потом глагол (*starts*)."
       }
      ],
      "other": "Начни с I want to know what time, потом the street party starts."
     }
    }
   ]
  }
 ]
};
