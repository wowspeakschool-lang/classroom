/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-future-present-tenses",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future forms (comparison)",
 "title": "Будущее в настоящем: договорились или расписание",
 "memo": {
  "rule": "О будущем можно сказать и настоящим временем. *Договорились* (время и место назначены) — am / is / are + -ing. *Расписание* (поезд, урок, фильм, экзамен) — Present Simple.",
  "table": {
   "head": [
    "",
    "{g:am / is / are}\n{g:+ -ing}",
    "{p:Present Simple}"
   ],
   "rows": [
    [
     "Когда",
     "*договорились*:\nвстреча, поездка, визит назначены",
     "*расписание*:\nпоезда, уроки, фильмы, экзамены"
    ],
    [
     "Пример",
     "I{g:'m meeting} my tutor at 5.\nВ 5 я встречаюсь с репетитором.",
     "The train {p:leaves} at 7.\nПоезд отходит в 7."
    ],
    [
     "Ещё",
     "We{g:'re flying} to London on Monday.\nВ понедельник мы летим в Лондон.",
     "The exam {p:starts} at 9 am.\nЭкзамен начинается в 9 утра."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не и вопрос",
    "head": [
     "",
     "{g:договорились}",
     "{p:расписание}"
    ],
    "rows": [
     [
      "{r:−}",
      "She {r:isn't} {g:coming} tomorrow.\nОна завтра не придёт.",
      "The bus {r:doesn't} {p:leave} at 6.\nАвтобус не отходит в 6."
     ],
     [
      "?",
      "{g:Are} you {g:doing} anything tonight?\nТы чем-нибудь занят вечером?",
      "What time {p:does} the film {p:start}?\nВо сколько начинается фильм?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meet Kate tomorrow at 5.",
    "good": "I'm meeting Kate tomorrow at 5.",
    "why": "Договорились о встрече — *am / is / are + -ing*."
   },
   {
    "bad": "The lesson start at 9.",
    "good": "The lesson starts at 9.",
    "why": "Расписание — Present Simple, у it — окончание *-s*."
   },
   {
    "bad": "What time does the train leaves?",
    "good": "What time does the train leave?",
    "why": "После *does* — глагол без -s."
   }
  ],
  "remember": "Договорился *сам* — {g:I'm meeting}. *Расписание* для всех — {p:the bus leaves}.",
  "note": "Глаголы расписаний: start, begin, finish, end, leave, arrive, land, open, close.",
  "examples": [
   {
    "en": "I'm seeing the dentist tomorrow at 3.",
    "ru": "Завтра в 3 я иду к зубному."
   },
   {
    "en": "Our plane leaves at 6.40 and lands at 8.",
    "ru": "Наш самолёт вылетает в 6:40 и садится в 8."
   },
   {
    "en": "Are you doing anything on Saturday?",
    "ru": "Ты чем-нибудь занят в субботу?"
   },
   {
    "en": "When does the summer term end?",
    "ru": "Когда заканчивается летняя четверть?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос и ответ.",
   "hint": "Спросили *are you …-ing?* — отвечают так же: I'm …-ing. Спросили *does … ?* (расписание) — отвечают в Present Simple: it starts, it opens.",
   "items": [
    {
     "pairs": [
      {
       "l": "What are you doing tonight?",
       "r": "I'm going to the cinema with Ben.",
       "why": "Вопрос о договорённости — ответ тоже am / is / are + -ing: I'm going."
      },
      {
       "l": "What time does the film start?",
       "r": "It starts at 7.30.",
       "why": "Вопрос о программе кино с *does* — ответ в Present Simple: it starts."
      },
      {
       "l": "When are you leaving for London?",
       "r": "On Friday. My dad has booked the tickets.",
       "why": "Поездка уже назначена, билеты куплены, — договорённость."
      },
      {
       "l": "When does the museum open?",
       "r": "At 10 am. It closes at 6.",
       "why": "Часы работы музея — расписание: opens, closes."
      },
      {
       "l": "Are you meeting Sam after school?",
       "r": "Yes, I am. At four.",
       "why": "*Are you …?* — короткий ответ Yes, I am."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What are you doing on Sunday?",
        "r": "I'm visiting my grandparents.",
        "why": "Вопрос о договорённости — ответ тоже am / is / are + -ing: I'm visiting."
       },
       {
        "l": "What time does the train leave?",
        "r": "It leaves at 9.15.",
        "why": "Вопрос о расписании поезда с *does* — ответ в Present Simple: it leaves."
       },
       {
        "l": "Who are you playing tennis with tomorrow?",
        "r": "With Kate. We've booked a court.",
        "why": "Корт уже заказан — договорённость: playing."
       },
       {
        "l": "When does the exam finish?",
        "r": "At 12. It starts at 9.",
        "why": "Время экзамена — расписание: finishes, starts."
       },
       {
        "l": "Is Lucy coming to the party?",
        "r": "Yes, she is. She told me yesterday.",
        "why": "*Is Lucy …?* — короткий ответ Yes, she is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери подходящую форму",
   "hint": "Твоя договорённость (с кем-то, время назначено) — am / is / are + -ing. Расписание (поезд, урок, фильм, экзамен) — Present Simple; в вопросе — does / do.",
   "items": [
    {
     "q": "I can't come to the party on Saturday. I ___ my cousins in Kazan.",
     "opts": [
      {
       "t": "am visiting",
       "ok": true,
       "why": "Договорились, время назначено — *am / is / are + -ing*: *am visiting*."
      },
      {
       "t": "visit",
       "why": "*I visit* — «я (обычно) навещаю». А здесь договорённость на субботу: *am visiting*."
      },
      {
       "t": "visiting",
       "why": "Пропущено *am*: I *am visiting*."
      }
     ],
     "retry": {
      "q": "Sorry, I can't play football tomorrow. I ___ in my aunt's shop.",
      "opts": [
       {
        "t": "am working",
        "ok": true,
        "why": "Договорились, время назначено — *am / is / are + -ing*: *am working*."
       },
       {
        "t": "work",
        "why": "*I work* — «я (обычно) работаю». А здесь договорённость на завтра: *am working*."
       },
       {
        "t": "working",
        "why": "Пропущено *am*: I *am working*."
       }
      ]
     }
    },
    {
     "q": "Hurry up! According to the timetable, the bus ___ in five minutes.",
     "opts": [
      {
       "t": "leaves",
       "ok": true,
       "why": "*According to the timetable* — по расписанию: Present Simple, *leaves*."
      },
      {
       "t": "is leaving",
       "why": "am / is / are + -ing — для личных договорённостей. А здесь расписание автобуса: *leaves*."
      },
      {
       "t": "leave",
       "why": "*the bus* — это it: в Present Simple нужно -s, *leaves*."
      }
     ],
     "retry": {
      "q": "The school year ___ on 1st September, so we've got three more days of holiday.",
      "opts": [
       {
        "t": "starts",
        "ok": true,
        "why": "Начало учебного года — по расписанию: Present Simple, *starts*."
       },
       {
        "t": "is starting",
        "why": "am / is / are + -ing — для личных договорённостей. А начало учебного года — расписание: *starts*."
       },
       {
        "t": "start",
        "why": "*the school year* — это it: в Present Simple нужно -s, *starts*."
       }
      ]
     }
    },
    {
     "q": "What time ___ the exam begin tomorrow?",
     "opts": [
      {
       "t": "does",
       "ok": true,
       "why": "Вопрос о расписании: What time *does* the exam begin?"
      },
      {
       "t": "is",
       "why": "*is* нужно с -ing (is beginning). Здесь *begin* без -ing — вопрос в Present Simple: *does*."
      },
      {
       "t": "do",
       "why": "*the exam* — это it: нужно *does*."
      }
     ],
     "retry": {
      "q": "What time ___ the train arrive in Moscow?",
      "opts": [
       {
        "t": "does",
        "ok": true,
        "why": "Вопрос о расписании: What time *does* the train arrive?"
       },
       {
        "t": "is",
        "why": "*is* нужно с -ing (is arriving). Здесь *arrive* без -ing — вопрос в Present Simple: *does*."
       },
       {
        "t": "do",
        "why": "*the train* — это it: нужно *does*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди расписание",
   "hint": "Расписание — глагол в Present Simple (с -s), без am / is / are. Договорённость — am / is / are + -ing.",
   "items": [
    {
     "task": "Нажми на все глаголы в Present Simple, которые говорят о будущем по расписанию.",
     "text": "Hi Ann! I'm flying to London on Monday. My plane leaves at 6.40 in the morning and lands at 8. I'm staying with a host family for two weeks. My English course starts on Tuesday and finishes on 20th July.",
     "ok": [
      10,
      17,
      32,
      36
     ],
     "notes": {
      "3": "flying — это договорённость (am / is / are + -ing): I'm flying, билеты уже есть.",
      "21": "staying — договорённость (am / is / are + -ing): I'm staying with a host family.",
      "10": "leaves — время вылета по расписанию.",
      "17": "lands — время посадки по расписанию.",
      "32": "starts — начало курса по программе.",
      "36": "finishes — конец курса по программе."
     },
     "why": "Расписание самолёта и программа курса — Present Simple: leaves, lands, starts, finishes. Личные договорённости — I'm flying, I'm staying.",
     "retry": {
      "task": "Нажми на все глаголы в Present Simple, которые говорят о будущем по расписанию.",
      "text": "Hi Tom! Our school trip is on Friday. The coach leaves at 7 am and arrives in Pskov at 1 pm. We're having lunch at a café there. The museum tour begins at 3, and we're coming back on Sunday.",
      "ok": [
       10,
       15,
       31
      ],
      "notes": {
       "5": "is — здесь просто «есть, будет» (поездка в пятницу), это не глагол расписания.",
       "22": "having — договорённость (am / is / are + -ing): we're having lunch.",
       "36": "coming — договорённость (am / is / are + -ing): we're coming back.",
       "10": "leaves — время отправления по расписанию.",
       "15": "arrives — время прибытия по расписанию.",
       "31": "begins — начало экскурсии по программе."
      },
      "why": "Расписание автобуса и программа экскурсии — Present Simple: leaves, arrives, begins. Договорённости — we're having, we're coming back."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Договорились или расписание?",
   "say": "Впиши глагол из скобок: am / is / are + -ing или Present Simple. Можно коротко: 'm, 're, doesn't.",
   "hint": "Договорились, время назначено — am / is / are + -ing. Расписание, программа — Present Simple (he / she / it — с -s; не — doesn't + глагол).",
   "items": [
    {
     "q": "I ___ (meet) my new tutor at 5 o'clock today. We agreed on the time yesterday.",
     "answers": [
      "am meeting",
      "'m meeting",
      "am going to meet",
      "'m going to meet"
     ],
     "why": "Договорились, время назначено — *am / is / are + -ing*: *I'm meeting*.",
     "wrong": [
      {
       "a": [
        "meet"
       ],
       "why": "*I meet* — «я (обычно) встречаюсь». А здесь договорённость на сегодня: *I'm meeting*."
      },
      {
       "a": [
        "meeting"
       ],
       "why": "Пропущено *am*: I *am meeting*."
      }
     ],
     "other": "Впиши am и глагол с -ing.",
     "retry": {
      "q": "We ___ (fly) to St Petersburg on Saturday. Dad has booked the tickets.",
      "answers": [
       "are flying",
       "'re flying",
       "are going to fly",
       "'re going to fly"
      ],
      "why": "Договорились, время назначено — *am / is / are + -ing* (билеты уже куплены): *we're flying*.",
      "wrong": [
       {
        "a": [
         "fly"
        ],
        "why": "*We fly* — «мы (обычно) летаем». А здесь договорённость на субботу: *we're flying*."
       },
       {
        "a": [
         "flying"
        ],
        "why": "Пропущено *are*: we *are flying*."
       }
      ],
      "other": "Впиши are и глагол с -ing."
     }
    },
    {
     "q": "According to the timetable, the train ___ (leave) at 6.15 tomorrow morning.",
     "answers": [
      "leaves"
     ],
     "why": "Это расписание — *Present Simple*: *leaves*.",
     "wrong": [
      {
       "a": [
        "leave"
       ],
       "why": "*the train* — это it: нужно -s, *leaves*."
      },
      {
       "a": [
        "is leaving",
        "'s leaving"
       ],
       "why": "am / is / are + -ing — для личных договорённостей. А время поезда — по расписанию: *leaves*."
      }
     ],
     "other": "Впиши глагол в Present Simple.",
     "retry": {
      "q": "Hurry up! The film ___ (begin) in ten minutes.",
      "answers": [
       "begins"
      ],
      "why": "Начало фильма — по программе кинотеатра: Present Simple, *begins*.",
      "wrong": [
       {
        "a": [
         "begin"
        ],
        "why": "*the film* — это it: нужно -s, *begins*."
       },
       {
        "a": [
         "is beginning",
         "'s beginning"
        ],
        "why": "am / is / are + -ing — для личных договорённостей. А начало фильма — по программе: *begins*."
       }
      ],
      "other": "Впиши глагол в Present Simple."
     }
    },
    {
     "q": "The library ___ (not / open) until 10 am on Saturday, so we can't get the books before the lesson.",
     "answers": [
      "does not open",
      "doesn't open"
     ],
     "why": "Часы работы — расписание: *doesn't open*.",
     "wrong": [
      {
       "a": [
        "don't open",
        "do not open"
       ],
       "why": "*the library* — это it: нужно *doesn't*."
      },
      {
       "a": [
        "isn't opening",
        "is not opening"
       ],
       "why": "am / is / are + -ing — для личных договорённостей. Часы работы — расписание: *doesn't open*."
      },
      {
       "a": [
        "doesn't opens",
        "does not opens"
       ],
       "why": "После *doesn't* глагол без -s: doesn't *open*."
      }
     ],
     "other": "Впиши doesn't и глагол.",
     "retry": {
      "q": "The museum ___ (not / close) until 8 pm tomorrow, so we've got lots of time.",
      "answers": [
       "does not close",
       "doesn't close"
      ],
      "why": "Часы работы — расписание: *doesn't close*.",
      "wrong": [
       {
        "a": [
         "don't close",
         "do not close"
        ],
        "why": "*the museum* — это it: нужно *doesn't*."
       },
       {
        "a": [
         "isn't closing",
         "is not closing"
        ],
        "why": "am / is / are + -ing — для личных договорённостей. Часы работы — расписание: *doesn't close*."
       },
       {
        "a": [
         "doesn't closes",
         "does not closes"
        ],
        "why": "После *doesn't* глагол без -s: doesn't *close*."
       }
      ],
      "other": "Впиши doesn't и глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на субботу",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "О своих договорённостях — am / is / are + -ing. О расписании и программе (кино, поезд, экскурсия) — Present Simple, в вопросе — does.",
   "items": [
    {
     "names": [
      "Nick",
      "Sophie"
     ],
     "scene": "Ник хочет позвать Софи в кино в субботу.",
     "lines": [
      {
       "who": 0,
       "t": "Sophie, ___ anything on Saturday?",
       "opts": [
        {
         "t": "are you doing",
         "ok": true,
         "why": "Ник спрашивает о договорённостях на субботу — *are you doing*."
        },
        {
         "t": "do you do",
         "why": "*do you do* — «чем ты (обычно) занимаешься». О планах на субботу — *are you doing*."
        },
        {
         "t": "you are doing",
         "why": "В вопросе *are* стоит перед *you*: are you doing."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, ___ my aunt in the morning. Why?",
       "opts": [
        {
         "t": "I'm visiting",
         "ok": true,
         "why": "Договорились, время назначено — *am / is / are + -ing*: *I'm visiting*."
        },
        {
         "t": "I visit",
         "why": "*I visit* — «я (обычно) навещаю». А это договорённость на субботу: *I'm visiting*."
        },
        {
         "t": "I visiting",
         "why": "Пропущено *am*: I'm visiting."
        }
       ]
      },
      {
       "who": 0,
       "t": "There's a new film at the cinema. It ___ at 7 pm.",
       "opts": [
        {
         "t": "starts",
         "ok": true,
         "why": "Начало сеанса — по программе кинотеатра: *starts*."
        },
        {
         "t": "is starting",
         "why": "am / is / are + -ing — для личных договорённостей. Сеанс — по программе кинотеатра: *starts*."
        },
        {
         "t": "start",
         "why": "*it* — нужно -s: *starts*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! What time ___ it finish?",
       "opts": [
        {
         "t": "does",
         "ok": true,
         "why": "Вопрос о программе: What time *does* it finish?"
        },
        {
         "t": "is",
         "why": "*is* нужно с -ing. Здесь *finish* без -ing — вопрос в Present Simple: *does*."
        },
        {
         "t": "do",
         "why": "*it* — нужно *does*."
        }
       ]
      },
      {
       "who": 0,
       "t": "At about nine. ___ Mark at the cinema at half past six. Come too!",
       "opts": [
        {
         "t": "I'm meeting",
         "ok": true,
         "why": "Ник уже договорился с Марком — *I'm meeting*."
        },
        {
         "t": "I meet",
         "why": "*I meet* — «я (обычно) встречаюсь». А это договорённость на субботу: *I'm meeting*."
        },
        {
         "t": "I'm meet",
         "why": "После *am* — глагол с -ing: I'm *meeting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, see you there!"
      }
     ],
     "why": "Свои договорённости — am / is / are + -ing. Программа кино — Present Simple, в вопросе — does.",
     "retry": {
      "names": [
       "Kate",
       "Jack"
      ],
      "scene": "Джек едет со школой на экскурсию в Москву.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, ___ on the school trip to Moscow next week?",
        "opts": [
         {
          "t": "are you going",
          "ok": true,
          "why": "Кейт спрашивает о договорённости — *are you going*."
         },
         {
          "t": "do you go",
          "why": "*do you go* — «ты (обычно) ездишь». О поездке на следующей неделе — *are you going*."
         },
         {
          "t": "you are going",
          "why": "В вопросе *are* стоит перед *you*: are you going."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! Our train ___ at 8 am on Monday.",
        "opts": [
         {
          "t": "leaves",
          "ok": true,
          "why": "Время поезда — по расписанию: *leaves*."
         },
         {
          "t": "is leaving",
          "why": "am / is / are + -ing — для личных договорённостей. Время поезда — по расписанию: *leaves*."
         },
         {
          "t": "leave",
          "why": "*our train* — это it: нужно -s, *leaves*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! ___ my grandparents that week, so I can't go.",
        "opts": [
         {
          "t": "I'm visiting",
          "ok": true,
          "why": "Договорились, время назначено — *am / is / are + -ing*: *I'm visiting*."
         },
         {
          "t": "I visit",
          "why": "*I visit* — «я (обычно) навещаю». А это договорённость на ту неделю: *I'm visiting*."
         },
         {
          "t": "I visits",
          "why": "С *I* окончание -s не ставят. Да и нужна договорённость: *I'm visiting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Shame! ___ the Kremlin on Tuesday — the tour is already booked.",
        "opts": [
         {
          "t": "We're visiting",
          "ok": true,
          "why": "Экскурсия уже заказана — договорённость: *We're visiting*."
         },
         {
          "t": "We visit",
          "why": "*We visit* — «мы (обычно) бываем». А это договорённость на вторник: *We're visiting*."
         },
         {
          "t": "We visiting",
          "why": "Пропущено *are*: We're visiting."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! What time ___ the tour start?",
        "opts": [
         {
          "t": "does",
          "ok": true,
          "why": "Вопрос о программе экскурсии: What time *does* the tour start?"
         },
         {
          "t": "is",
          "why": "*is* нужно с -ing. Здесь *start* без -ing — вопрос в Present Simple: *does*."
         },
         {
          "t": "do",
          "why": "*the tour* — это it: нужно *does*."
         }
        ]
       },
       {
        "who": 1,
        "t": "At ten. I'll send you photos!"
       }
      ],
      "why": "Свои договорённости — am / is / are + -ing. Расписание поезда и программа экскурсии — Present Simple, в вопросе — does."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Ежедневник и расписание",
   "hint": "Запись в ежедневнике — договорённость: I'm + глагол-ing. Вопрос о расписании: What time does … + глагол без -s?",
   "items": [
    {
     "src": "Your diary: Monday, 4 pm — meet the careers adviser. (I / meet / the careers adviser / on Monday)",
     "task": "Расскажи о договорённости. Используй слова из скобок.",
     "answers": [
      "I'm meeting the careers adviser on Monday.",
      "I am meeting the careers adviser on Monday.",
      "On Monday I'm meeting the careers adviser.",
      "On Monday I am meeting the careers adviser."
     ],
     "why": "Договорились, время назначено — *am / is / are + -ing*: *I'm meeting* the careers adviser on Monday.",
     "wrong": [
      {
       "a": [
        "I meet the careers adviser on Monday."
       ],
       "why": "*I meet* — «я (обычно) встречаюсь». Запись в ежедневнике — договорённость: *I'm meeting*."
      },
      {
       "a": [
        "I meeting the careers adviser on Monday."
       ],
       "why": "Пропущено *am*: I *am meeting*."
      }
     ],
     "other": "Начни с I'm meeting…",
     "retry": {
      "src": "Your diary: Thursday, 5 pm — play tennis with Kate. (I / play / tennis with Kate / on Thursday)",
      "task": "Расскажи о договорённости. Используй слова из скобок.",
      "answers": [
       "I'm playing tennis with Kate on Thursday.",
       "I am playing tennis with Kate on Thursday.",
       "On Thursday I'm playing tennis with Kate.",
       "On Thursday I am playing tennis with Kate."
      ],
      "why": "Договорились, время назначено — *am / is / are + -ing*: *I'm playing* tennis with Kate on Thursday.",
      "wrong": [
       {
        "a": [
         "I play tennis with Kate on Thursday."
        ],
        "why": "*I play* — «я (обычно) играю». Запись в ежедневнике — договорённость: *I'm playing*."
       },
       {
        "a": [
         "I playing tennis with Kate on Thursday."
        ],
        "why": "Пропущено *am*: I *am playing*."
       }
      ],
      "other": "Начни с I'm playing…"
     }
    },
    {
     "src": "Timetable: Train to Tver — departs 10.45. (What time / the train / leave?)",
     "task": "Задай вопрос о расписании. Используй слова из скобок.",
     "answers": [
      "What time does the train leave?"
     ],
     "why": "Вопрос о расписании: What time *does* the train *leave*?",
     "wrong": [
      {
       "a": [
        "What time is the train leaving?"
       ],
       "why": "am / is / are + -ing — для личных договорённостей. Время поезда — расписание: What time *does* the train leave?"
      },
      {
       "a": [
        "What time does the train leaves?"
       ],
       "why": "После *does* глагол без -s: does the train *leave*."
      },
      {
       "a": [
        "What time the train leaves?"
       ],
       "why": "В вопросе нужно *does*: What time does the train leave?"
      }
     ],
     "other": "Начни с What time does…",
     "retry": {
      "src": "School timetable: Art club — starts 3.30. (What time / the Art club / start?)",
      "task": "Задай вопрос о расписании. Используй слова из скобок.",
      "answers": [
       "What time does the Art club start?"
      ],
      "why": "Вопрос о расписании: What time *does* the Art club *start*?",
      "wrong": [
       {
        "a": [
         "What time is the Art club starting?"
        ],
        "why": "am / is / are + -ing — для личных договорённостей. Занятия кружка — расписание: What time *does* it start?"
       },
       {
        "a": [
         "What time does the Art club starts?"
        ],
        "why": "После *does* глагол без -s: does the Art club *start*."
       },
       {
        "a": [
         "What time the Art club starts?"
        ],
        "why": "В вопросе нужно *does*: What time does the Art club start?"
       }
      ],
      "other": "Начни с What time does…"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Договорились или расписание?",
   "say": "Какая форма нужна вместо «…»? Разложи предложения.",
   "hint": "Люди договорились о встрече, поездке, визите — am / is / are + -ing. Поезд, самолёт, урок, фильм, экзамен по расписанию — Present Simple.",
   "items": [
    {
     "cols": [
      "договорились: am / is / are + -ing",
      "расписание: Present Simple"
     ],
     "why": "Свои договорённости (с кем-то, время назначено) — am / is / are + -ing. Расписания и программы — Present Simple.",
     "cards": [
      {
       "t": "Our plane … (land) at 10.20 pm.",
       "c": 1,
       "why": "Время посадки — по расписанию: lands."
      },
      {
       "t": "I … (see) the dentist tomorrow at 3.",
       "c": 0,
       "why": "Приём у врача назначен — договорённость: I'm seeing."
      },
      {
       "t": "The concert … (begin) at 8 pm.",
       "c": 1,
       "why": "Начало концерта — по программе: begins."
      },
      {
       "t": "My parents … (come) to the school play on Friday.",
       "c": 0,
       "why": "Родители договорились прийти — договорённость: are coming."
      },
      {
       "t": "The summer term … (end) on 28th May.",
       "c": 1,
       "why": "Конец четверти — по школьному расписанию: ends."
      },
      {
       "t": "We … (have) a class party on Saturday.",
       "c": 0,
       "why": "Праздник уже назначен — договорённость: we're having."
      }
     ],
     "retry": {
      "cols": [
       "договорились: am / is / are + -ing",
       "расписание: Present Simple"
      ],
      "why": "Свои договорённости (с кем-то, время назначено) — am / is / are + -ing. Расписания и программы — Present Simple.",
      "cards": [
       {
        "t": "The museum … (open) at 10 am.",
        "c": 1,
        "why": "Часы работы музея — расписание: opens."
       },
       {
        "t": "Ann … (fly) to Rome next Monday.",
        "c": 0,
        "why": "Поездка назначена — договорённость: is flying."
       },
       {
        "t": "The next train … (arrive) at 5.15.",
        "c": 1,
        "why": "Время прибытия — по расписанию: arrives."
       },
       {
        "t": "I … (meet) my friends at the café tonight.",
        "c": 0,
        "why": "Встреча с друзьями назначена — договорённость: I'm meeting."
       },
       {
        "t": "The exam … (start) at 9 o'clock sharp.",
        "c": 1,
        "why": "Начало экзамена — по расписанию: starts."
       },
       {
        "t": "We … (play) a match against School 5 on Sunday.",
        "c": 0,
        "why": "Матч назначен — договорённость: we're playing."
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
   "hint": "Договорённость — am / is / are + -ing. Расписание — Present Simple: he / she / it + -s, а после does — глагол без -s.",
   "items": [
    {
     "s": "I meet my cousin at the airport tomorrow at 8.",
     "bad": 1,
     "fix": [
      "am meeting",
      "'m meeting",
      "am going to meet"
     ],
     "why": "Встреча в аэропорту назначена — договорённость: I *am meeting* my cousin.",
     "wrong": [
      {
       "a": [
        "meeting"
       ],
       "why": "Пропущено *am*: I am meeting."
      },
      {
       "a": [
        "meets"
       ],
       "why": "С *I* окончание -s не ставят. Нужна договорённость: am meeting."
      }
     ],
     "retry": {
      "s": "We visit our grandparents this Sunday. Mum has already told them.",
      "bad": 1,
      "fix": [
       "are visiting",
       "'re visiting",
       "are going to visit"
      ],
      "why": "Визит назначен — договорённость: We *are visiting*.",
      "wrong": [
       {
        "a": [
         "visiting"
        ],
        "why": "Пропущено *are*: we are visiting."
       }
      ]
     }
    },
    {
     "s": "The film start at 7.30, so let's meet at 7.",
     "bad": 2,
     "fix": [
      "starts"
     ],
     "why": "Начало фильма — по программе: Present Simple, *the film* — it, нужно -s: *starts*.",
     "wrong": [
      {
       "a": [
        "is starting"
       ],
       "why": "am / is / are + -ing — для личных договорённостей. Начало фильма — по программе: *starts*."
      }
     ],
     "retry": {
      "s": "Our flight leave at 6 am tomorrow, so we must get up early.",
      "bad": 2,
      "fix": [
       "leaves"
      ],
      "why": "Время рейса — по расписанию: Present Simple, *our flight* — it, нужно -s: *leaves*.",
      "wrong": [
       {
        "a": [
         "is leaving"
        ],
        "why": "am / is / are + -ing — для личных договорённостей. Время рейса — по расписанию: *leaves*."
       }
      ]
     }
    },
    {
     "s": "What time does the lesson finishes?",
     "bad": 5,
     "fix": [
      "finish"
     ],
     "why": "После *does* глагол без -s: does the lesson *finish*?",
     "wrong": [
      {
       "a": [
        "finishing"
       ],
       "why": "После *does* — глагол в начальной форме: *finish*."
      }
     ],
     "retry": {
      "s": "When does the museum opens tomorrow?",
      "bad": 4,
      "fix": [
       "open"
      ],
      "why": "После *does* глагол без -s: does the museum *open*?",
      "wrong": [
       {
        "a": [
         "opening"
        ],
        "why": "После *does* — глагол в начальной форме: *open*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Договорились — am / is / are + -ing. Расписание — Present Simple (it starts, does … start?).",
   "items": [
    {
     "q": "Правильно ли сказано о будущем?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm meeting Lucy at the station at 5.",
       "ok": true,
       "why": "Всё верно: встреча назначена — *I'm meeting*.",
       "brief": "Договорённость — -ing."
      },
      {
       "s": "The train arrives at 10.30.",
       "ok": true,
       "why": "Всё верно: время поезда — расписание, *arrives*.",
       "brief": "Расписание — Present Simple."
      },
      {
       "s": "We fly to London next Monday. Dad has booked the tickets.",
       "ok": false,
       "why": "Билеты куплены — договорённость: *We're flying* to London.",
       "brief": "Договорённость — -ing."
      },
      {
       "s": "What time does the concert start?",
       "ok": true,
       "why": "Всё верно: вопрос о программе — *does … start*.",
       "brief": "Расписание — does."
      },
      {
       "s": "The shop open at 9 tomorrow.",
       "ok": false,
       "why": "*the shop* — это it: нужно *opens*.",
       "brief": "it — с -s."
      }
     ],
     "why": "Свои договорённости — am / is / are + -ing. Расписания и программы — Present Simple.",
     "retry": {
      "q": "Правильно ли сказано о будущем?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We're having a picnic on Saturday.",
        "ok": true,
        "why": "Всё верно: пикник назначен — *we're having*.",
        "brief": "Договорённость — -ing."
       },
       {
        "s": "The bus leaves at 8.15.",
        "ok": true,
        "why": "Всё верно: время автобуса — расписание, *leaves*.",
        "brief": "Расписание — Present Simple."
       },
       {
        "s": "I go to the dentist tomorrow at 4. I've made an appointment.",
        "ok": false,
        "why": "Запись к врачу — договорённость: *I'm going* to the dentist.",
        "brief": "Договорённость — -ing."
       },
       {
        "s": "When does the term end?",
        "ok": true,
        "why": "Всё верно: вопрос о школьном расписании — *does … end*.",
        "brief": "Расписание — does."
       },
       {
        "s": "The lesson start at 8.30.",
        "ok": false,
        "why": "*the lesson* — это it: нужно *starts*.",
        "brief": "it — с -s."
       }
      ],
      "why": "Свои договорённости — am / is / are + -ing. Расписания и программы — Present Simple."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Договорённость — am / is / are + глагол-ing. Вопрос о расписании — What time / When + does + … + глагол без -s?",
   "items": [
    {
     "ru": "Завтра я лечу в Лондон на языковые курсы.",
     "words": [
      "I",
      "am",
      "flying",
      "to",
      "London",
      "for",
      "a",
      "language",
      "course",
      "tomorrow."
     ],
     "extra": [
      "fly"
     ],
     "answer": "I am flying to London for a language course tomorrow.",
     "alt": [
      "Tomorrow I am flying to London for a language course."
     ],
     "why": "Договорённость — *am flying*.",
     "wrong": [
      {
       "a": "I flying am to London for a language course tomorrow.",
       "why": "Порядок: I + *am flying*."
      }
     ],
     "extraWhy": {
      "fly": "Договорённость — *am flying*, fly здесь лишнее."
     },
     "other": "Начни с I am flying… или с Tomorrow…",
     "retry": {
      "ru": "В субботу мы играем матч против другой школы.",
      "words": [
       "We",
       "are",
       "playing",
       "a",
       "match",
       "against",
       "another",
       "school",
       "on",
       "Saturday."
      ],
      "extra": [
       "play"
      ],
      "answer": "We are playing a match against another school on Saturday.",
      "alt": [
       "On Saturday we are playing a match against another school."
      ],
      "why": "Договорённость — *are playing*.",
      "wrong": [
       {
        "a": "We playing are a match against another school on Saturday.",
        "why": "Порядок: we + *are playing*."
       }
      ],
      "extraWhy": {
       "play": "Договорённость — *are playing*, play здесь лишнее."
      },
      "other": "Начни с We are playing… или с On Saturday…"
     }
    },
    {
     "ru": "Во сколько отходит автобус?",
     "words": [
      "What",
      "time",
      "does",
      "the",
      "bus",
      "leave?"
     ],
     "extra": [
      "is"
     ],
     "answer": "What time does the bus leave?",
     "alt": [],
     "why": "Вопрос о расписании: What time *does* the bus leave?",
     "wrong": [
      {
       "a": "What time the bus does leave?",
       "why": "*does* стоит перед *the bus*: What time does the bus leave?"
      }
     ],
     "extraWhy": {
      "is": "Вопрос о расписании — с *does*, is здесь лишнее."
     },
     "other": "Начни с What time does…",
     "retry": {
      "ru": "Когда начинается экзамен?",
      "words": [
       "When",
       "does",
       "the",
       "exam",
       "start?"
      ],
      "extra": [
       "is"
      ],
      "answer": "When does the exam start?",
      "alt": [],
      "why": "Вопрос о расписании: When *does* the exam start?",
      "wrong": [
       {
        "a": "When the exam does start?",
        "why": "*does* стоит перед *the exam*: When does the exam start?"
       }
      ],
      "extraWhy": {
       "is": "Вопрос о расписании — с *does*, is здесь лишнее."
      },
      "other": "Начни с When does…"
     }
    }
   ]
  }
 ]
};
