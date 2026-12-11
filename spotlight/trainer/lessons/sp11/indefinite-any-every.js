/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-indefinite-any-every",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Indefinite pronouns (some-/any-/no-/every-)",
 "title": "Anyone can come; everybody is…",
 "memo": {
  "rule": "{p:any-} в утверждении — «любой, кто / что / где угодно». {b:every} — «каждый»: после него ед. ч. А после всех слов на some- / any- / no- / every- глагол — как после «он»: {b:is, has, knows}.",
  "table": {
   "head": [
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "{p:anyone, anybody} в «+»\n= кто угодно, любой",
     "{p:Anyone} can take part.\nУчаствовать может кто угодно."
    ],
    [
     "{p:any time, anything,\nanywhere} в «+»\n= когда / что / где угодно",
     "You can come {p:any time}.\nПриходи когда угодно."
    ],
    [
     "{b:every} + ед. ч.\n= каждый",
     "{b:Every} room has a balcony.\nВ каждом номере есть балкон."
    ],
    [
     "{b:everybody, everyone}\n= все",
     "{b:Everyone} likes this beach.\nЭтот пляж нравится всем."
    ],
    [
     "{b:everything} = всё\n{b:everywhere} = везде",
     "There were tourists {b:everywhere}.\nТуристы были везде."
    ]
   ]
  },
  "tables": [
   {
    "title": "Глагол — как после «он»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "every-",
      "Everybody {b:is} ready.\nВсе готовы."
     ],
     [
      "no-",
      "Nobody {b:knows} the answer.\nНикто не знает ответа."
     ],
     [
      "some-",
      "Somebody {b:has} taken my bag.\nКто-то взял мою сумку."
     ],
     [
      "every + сущ.",
      "Every student {b:has} a map.\nУ каждого ученика есть карта."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Everybody are tired.",
    "good": "Everybody is tired.",
    "why": "everybody — «все», но глагол как после «он»: *is*."
   },
   {
    "bad": "Every rooms have a TV.",
    "good": "Every room has a TV.",
    "why": "После every — ед. ч.: room, *has*."
   },
   {
    "bad": "Nobody know the way.",
    "good": "Nobody knows the way.",
    "why": "После nobody — глагол с *-s*."
   }
  ],
  "remember": "some- / any- / no- / every- и every + существительное → глагол как после «он»: {b:is, was, has, knows}.",
  "note": "any- в вопросе — «кто-нибудь»: Is anyone there? А в утверждении — «кто угодно»: Anyone can come.",
  "examples": [
   {
    "en": "Anyone can take part in the competition.",
    "ru": "Участвовать в конкурсе может кто угодно."
   },
   {
    "en": "You can call me any time.",
    "ru": "Звони мне в любое время."
   },
   {
    "en": "Everything was ready for the trip.",
    "ru": "Всё было готово к поездке."
   },
   {
    "en": "Every passenger has to show a ticket.",
    "ru": "Каждый пассажир должен показать билет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "hint": "После everybody, every + сущ., nobody — глагол как после «он». «Кто угодно» — anyone / anybody.",
   "items": [
    {
     "q": "Everybody ___ ready for the trip.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "everybody — глагол как после «он»: *is*."
      },
      {
       "t": "are",
       "why": "По-русски «все готовы», но everybody — ед. ч.: Everybody *is*."
      },
      {
       "t": "be",
       "why": "Нужна форма глагола в ед. ч.: Everybody *is*."
      }
     ],
     "retry": {
      "q": "Everyone ___ tired after the long flight.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "everyone — глагол как после «он»: *was*."
       },
       {
        "t": "were",
        "why": "По-русски «все устали», но everyone — ед. ч.: Everyone *was*."
       },
       {
        "t": "be",
        "why": "Нужна форма глагола в ед. ч.: Everyone *was*."
       }
      ]
     }
    },
    {
     "q": "Every room in the hotel ___ a sea view.",
     "opts": [
      {
       "t": "has",
       "ok": true,
       "why": "every + room (ед. ч.) — глагол *has*."
      },
      {
       "t": "have",
       "why": "every room — ед. ч., глагол *has*."
      }
     ],
     "retry": {
      "q": "Every student ___ a map of the city.",
      "opts": [
       {
        "t": "has",
        "ok": true,
        "why": "every + student (ед. ч.) — глагол *has*."
       },
       {
        "t": "have",
        "why": "every student — ед. ч., глагол *has*."
       }
      ]
     }
    },
    {
     "q": "The museum is free. ___ can go in.",
     "opts": [
      {
       "t": "Anyone",
       "ok": true,
       "why": "Вход свободный — может войти *кто угодно*: Anyone."
      },
      {
       "t": "No one",
       "why": "no one — «никто». Но вход свободный: *Anyone* can go in."
      },
      {
       "t": "Someone",
       "why": "someone — «кто-то один». Тут «кто угодно»: *Anyone*."
      }
     ],
     "retry": {
      "q": "It's an easy question. ___ can answer it.",
      "opts": [
       {
        "t": "Anybody",
        "ok": true,
        "why": "Вопрос лёгкий — ответит *кто угодно*: Anybody."
       },
       {
        "t": "Nobody",
        "why": "nobody — «никто». Но вопрос лёгкий: *Anybody* can answer it."
       },
       {
        "t": "Somebody",
        "why": "somebody — «кто-то один». Тут «кто угодно»: *Anybody*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "is / has или are / have?",
   "hint": "everybody, nobody, something, every + сущ. — как «он»: is / has. Обычное мн. ч. — are / have.",
   "items": [
    {
     "cols": [
      "… is / has",
      "… are / have"
     ],
     "why": "Слова на some- / any- / no- / every- и every + сущ. — is / has; мн. ч. — are / have.",
     "cards": [
      {
       "t": "Everybody …",
       "c": 0,
       "why": "everybody — глагол как после «он»: is / has."
      },
      {
       "t": "My friends …",
       "c": 1,
       "why": "friends — мн. ч.: are / have."
      },
      {
       "t": "Nobody …",
       "c": 0,
       "why": "nobody — глагол как после «он»: is / has."
      },
      {
       "t": "Every child …",
       "c": 0,
       "why": "every + ед. ч.: is / has."
      },
      {
       "t": "All the children …",
       "c": 1,
       "why": "children — мн. ч.: are / have."
      },
      {
       "t": "Something …",
       "c": 0,
       "why": "something — глагол как после «он»: is / has."
      },
      {
       "t": "The tickets …",
       "c": 1,
       "why": "tickets — мн. ч.: are / have."
      },
      {
       "t": "Everything …",
       "c": 0,
       "why": "everything — глагол как после «он»: is / has."
      }
     ],
     "retry": {
      "cols": [
       "… is / has",
       "… are / have"
      ],
      "why": "Слова на some- / any- / no- / every- и every + сущ. — is / has; мн. ч. — are / have.",
      "cards": [
       {
        "t": "Everyone …",
        "c": 0,
        "why": "everyone — глагол как после «он»: is / has."
       },
       {
        "t": "Our parents …",
        "c": 1,
        "why": "parents — мн. ч.: are / have."
       },
       {
        "t": "No one …",
        "c": 0,
        "why": "no one — глагол как после «он»: is / has."
       },
       {
        "t": "Every bus …",
        "c": 0,
        "why": "every + ед. ч.: is / has."
       },
       {
        "t": "The buses …",
        "c": 1,
        "why": "buses — мн. ч.: are / have."
       },
       {
        "t": "Somebody …",
        "c": 0,
        "why": "somebody — глагол как после «он»: is / has."
       },
       {
        "t": "These hotels …",
        "c": 1,
        "why": "hotels — мн. ч.: are / have."
       },
       {
        "t": "Every hotel …",
        "c": 0,
        "why": "every + ед. ч.: is / has."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "После nobody, somebody, everything, everybody, every + сущ. — глагол как после «он»: is, has, knows.",
   "items": [
    {
     "q": "Nobody ___ (know) the way to the station.",
     "answers": [
      "knows"
     ],
     "why": "nobody — как «он»: *knows*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "После nobody глагол с -s: *knows*."
      },
      {
       "a": [
        "doesn't know",
        "don't know"
       ],
       "why": "nobody уже значит «никто», not не нужен: Nobody *knows*."
      }
     ],
     "other": "Глагол как после «он» — с -s.",
     "retry": {
      "q": "Somebody ___ (want) to see you.",
      "answers": [
       "wants"
      ],
      "why": "somebody — как «он»: *wants*.",
      "wrong": [
       {
        "a": [
         "want"
        ],
        "why": "После somebody глагол с -s: *wants*."
       }
      ],
      "other": "Глагол как после «он» — с -s."
     }
    },
    {
     "q": "Everything ___ (be) ready. Let's go!",
     "answers": [
      "is",
      "'s"
     ],
     "why": "everything — как «он»: *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "everything — ед. ч.: Everything *is*."
      }
     ],
     "other": "Форма be как после «он».",
     "retry": {
      "q": "Everybody ___ (be) on the bus now.",
      "answers": [
       "is",
       "'s"
      ],
      "why": "everybody — как «он»: *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "По-русски «все», но everybody — ед. ч.: Everybody *is*."
       }
      ],
      "other": "Форма be как после «он»."
     }
    },
    {
     "q": "Every passenger ___ (have) to show a ticket.",
     "answers": [
      "has"
     ],
     "why": "every + ед. ч.: *has*.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "every passenger — ед. ч., глагол *has*."
      }
     ],
     "other": "every + сущ. — глагол как после «он».",
     "retry": {
      "q": "Every child ___ (get) a free ice cream.",
      "answers": [
       "gets"
      ],
      "why": "every + ед. ч.: *gets*.",
      "wrong": [
       {
        "a": [
         "get"
        ],
        "why": "every child — ед. ч., глагол с -s: *gets*."
       }
      ],
      "other": "every + сущ. — глагол как после «он»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Клуб путешественников",
   "hint": "«Кто угодно, когда угодно» — any-. После everybody, nobody, every + сущ. — глагол как после «он».",
   "items": [
    {
     "names": [
      "Zoe",
      "Mr Hall"
     ],
     "scene": "Zoe wants to join the school travel club. Mr Hall is the teacher.",
     "lines": [
      {
       "who": 0,
       "t": "Can I join the travel club? I'm new at this school."
      },
      {
       "who": 1,
       "t": "Of course! ___ can join.",
       "opts": [
        {
         "t": "Anyone",
         "ok": true,
         "why": "«Вступить может любой» — *Anyone*."
        },
        {
         "t": "No one",
         "why": "no one — «никто». А вступить можно: *Anyone* can join."
        },
        {
         "t": "Someone",
         "why": "someone — «кто-то один». Тут «кто угодно»: *Anyone*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When can I come to the meetings?"
      },
      {
       "who": 1,
       "t": "Come ___ time after lessons. The door is always open.",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "«В любое время» — *any* time."
        },
        {
         "t": "some",
         "why": "some time — «когда-нибудь». Тут «в любое время»: *any* time."
        },
        {
         "t": "no",
         "why": "no time — «нет времени». Тут «в любое время»: *any* time."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! What do I need?"
      },
      {
       "who": 1,
       "t": "Everybody ___ a notebook for travel notes.",
       "opts": [
        {
         "t": "needs",
         "ok": true,
         "why": "everybody — как «он»: *needs*."
        },
        {
         "t": "need",
         "why": "everybody — ед. ч., глагол с -s: *needs*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And every member ___ a free map of London!",
       "opts": [
        {
         "t": "gets",
         "ok": true,
         "why": "every + ед. ч.: *gets*."
        },
        {
         "t": "get",
         "why": "every member — ед. ч., глагол с -s: *gets*."
        }
       ]
      }
     ],
     "why": "any в утверждении — «любой»; everybody / every + сущ. — глагол как после «он».",
     "retry": {
      "names": [
       "Kim",
       "Ryan"
      ],
      "scene": "Kim and Ryan are on a school trip to London.",
      "lines": [
       {
        "who": 0,
        "t": "Wow, there are tourists ___!",
        "opts": [
         {
          "t": "everywhere",
          "ok": true,
          "why": "«Везде, повсюду» — *everywhere*."
         },
         {
          "t": "anywhere",
          "why": "anywhere в утверждении — «где угодно». «Повсюду» — *everywhere*."
         },
         {
          "t": "every where",
          "why": "Пишется слитно: *everywhere*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and everybody ___ taking photos.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "everybody — как «он»: *is*."
         },
         {
          "t": "are",
          "why": "По-русски «все», но everybody — ед. ч.: *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "On the bus back, can we sit ___?",
        "opts": [
         {
          "t": "anywhere",
          "ok": true,
          "why": "«Где угодно, на любое место» — *anywhere*."
         },
         {
          "t": "nowhere",
          "why": "nowhere — «нигде». Тут «где угодно»: *anywhere*."
         },
         {
          "t": "everywhere",
          "why": "everywhere — «везде сразу». Сесть можно на любое место: *anywhere*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. Every ___ has a seat belt, so it's safe.",
        "opts": [
         {
          "t": "seat",
          "ok": true,
          "why": "После every — ед. ч.: every *seat*."
         },
         {
          "t": "seats",
          "why": "После every — ед. ч.: every *seat*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And nobody ___ to pay for drinks. They're free!",
        "opts": [
         {
          "t": "needs",
          "ok": true,
          "why": "nobody — как «он»: *needs*."
         },
         {
          "t": "need",
          "why": "nobody — ед. ч., глагол с -s: *needs*."
         }
        ]
       }
      ],
      "why": "everywhere — везде, anywhere — где угодно; every + ед. ч.; everybody / nobody — глагол как после «он»."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "any- в утверждении — «кто / что / когда угодно»; every- — «все, каждый, везде»; no- — «никто»; some- — «кто-то».",
   "items": [
    {
     "pairs": [
      {
       "l": "Anyone can come.",
       "r": "Прийти может кто угодно.",
       "why": "any- в утверждении — «кто угодно»."
      },
      {
       "l": "Everyone came.",
       "r": "Пришли все.",
       "why": "everyone — все."
      },
      {
       "l": "Nobody came.",
       "r": "Никто не пришёл.",
       "why": "nobody — никто."
      },
      {
       "l": "Somebody came.",
       "r": "Кто-то пришёл.",
       "why": "somebody — кто-то (один, неизвестно кто)."
      },
      {
       "l": "Come any time.",
       "r": "Приходи когда угодно.",
       "why": "any time — в любое время."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You can take anything.",
        "r": "Можешь взять что угодно.",
        "why": "any- в утверждении — «что угодно»."
       },
       {
        "l": "You can take everything.",
        "r": "Можешь взять всё.",
        "why": "everything — всё."
       },
       {
        "l": "I've looked everywhere.",
        "r": "Я искал везде.",
        "why": "everywhere — везде."
       },
       {
        "l": "Sit anywhere.",
        "r": "Садись куда хочешь.",
        "why": "anywhere в утверждении — «где угодно, куда хочешь»."
       },
       {
        "l": "Every bag is heavy.",
        "r": "Каждая сумка тяжёлая.",
        "why": "every + ед. ч. — каждый."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "После everybody, everything, nobody, every + сущ. — глагол как после «он»: is, has, -s.",
   "items": [
    {
     "task": "Нажми на все глаголы в неправильной форме.",
     "text": "Everybody in our group are excited about the trip. Every tourist gets a map, and everything look so interesting! Nobody wants to go home.",
     "ok": [
      4,
      16
     ],
     "notes": {
      "11": "*gets* — верно: every + ед. ч., глагол с -s.",
      "20": "*wants* — верно: nobody — глагол с -s."
     },
     "why": "Ошибки: Everybody are → *is*; everything look → *looks*.",
     "retry": {
      "task": "Нажми на все глаголы в неправильной форме.",
      "text": "Every hotel in this town have a pool. Everyone is very friendly, and nobody seem to be in a hurry. Something smells delicious in the kitchen!",
      "ok": [
       5,
       14
      ],
      "notes": {
       "9": "*is* — верно: everyone — как «он».",
       "21": "*smells* — верно: something — глагол с -s."
      },
      "why": "Ошибки: Every hotel have → *has*; nobody seem → *seems*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "every + ед. ч.; после everybody / everyone — is, was. «Кто угодно» — anyone / anybody.",
   "items": [
    {
     "s": "Every rooms has a TV.",
     "bad": 1,
     "fix": [
      "room"
     ],
     "why": "После every — ед. ч.: every *room*.",
     "wrong": [],
     "retry": {
      "s": "Every students has a ticket.",
      "bad": 1,
      "fix": [
       "student"
      ],
      "why": "После every — ед. ч.: every *student*.",
      "wrong": []
     }
    },
    {
     "s": "Everybody are here, so let's start.",
     "bad": 1,
     "fix": [
      "is"
     ],
     "why": "everybody — как «он»: *is*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "everybody — ед. ч.: Everybody *is*."
      }
     ],
     "retry": {
      "s": "Everyone were very kind to us.",
      "bad": 1,
      "fix": [
       "was"
      ],
      "why": "everyone — как «он»: *was*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "everyone — ед. ч., и рассказ о прошлом: Everyone *was*."
       }
      ]
     }
    },
    {
     "s": "The concert is free, so nobody can come.",
     "bad": 5,
     "fix": [
      "anyone",
      "anybody"
     ],
     "why": "Концерт бесплатный — прийти может *кто угодно*: anyone / anybody.",
     "wrong": [
      {
       "a": [
        "somebody",
        "someone"
       ],
       "why": "somebody — «кто-то один». Тут «кто угодно»: *anyone*."
      }
     ],
     "retry": {
      "s": "It's really easy. Nobody can do it!",
      "bad": 3,
      "fix": [
       "Anybody",
       "Anyone"
      ],
      "why": "Это легко — справится *кто угодно*: Anybody / Anyone.",
      "wrong": [
       {
        "a": [
         "Somebody",
         "Someone"
        ],
        "why": "somebody — «кто-то один». Тут «кто угодно»: *Anybody*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "any- в утверждении — «кто / что / когда угодно». После every- и every + сущ. — глагол как после «он».",
   "items": [
    {
     "q": "Оцени каждое утверждение.",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«Anyone can take part» значит «Участвовать может кто угодно».",
       "ok": true,
       "why": "Так и есть: any- в утверждении — «кто угодно».",
       "brief": "any- = кто угодно."
      },
      {
       "s": "«Everybody are happy» — правильно, ведь everybody значит «все».",
       "ok": false,
       "why": "everybody — ед. ч.: Everybody *is* happy.",
       "brief": "Нужно is."
      },
      {
       "s": "После every существительное стоит в ед. ч.: every room.",
       "ok": true,
       "why": "Верно: every + ед. ч.",
       "brief": "every + ед. ч."
      },
      {
       "s": "«You can come any time» значит «Ты никогда не можешь прийти».",
       "ok": false,
       "why": "any time — «в любое время»: Приходи когда угодно.",
       "brief": "any time = когда угодно."
      },
      {
       "s": "«Nobody knows» — правильно: после nobody глагол с -s.",
       "ok": true,
       "why": "Верно: nobody — как «он».",
       "brief": "Nobody knows."
      }
     ],
     "why": "any- в «+» — «любой»; every + ед. ч.; после every- / no- — глагол как после «он».",
     "retry": {
      "q": "Оцени каждое утверждение.",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«Take anything you like» значит «Бери что хочешь».",
        "ok": true,
        "why": "Так и есть: anything в утверждении — «что угодно».",
        "brief": "anything = что угодно."
       },
       {
        "s": "«Everyone have a ticket» — правильно.",
        "ok": false,
        "why": "everyone — ед. ч.: Everyone *has* a ticket.",
        "brief": "Нужно has."
       },
       {
        "s": "«Every child gets a present» — правильно.",
        "ok": true,
        "why": "Верно: every + ед. ч., глагол с -s.",
        "brief": "every child gets."
       },
       {
        "s": "«Anybody can do it» значит «Никто не может это сделать».",
        "ok": false,
        "why": "anybody в утверждении — «кто угодно»: Это может сделать любой.",
        "brief": "anybody = кто угодно."
       },
       {
        "s": "«Everything was ready» — правильно: после everything глагол в ед. ч.",
        "ok": true,
        "why": "Верно: everything — как «он».",
        "brief": "Everything was."
       }
      ],
      "why": "any- в «+» — «любой»; every + ед. ч.; после every- — глагол как после «он»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи то же с every / everybody",
   "hint": "every + ед. ч., everybody — глагол как после «он»: has, is, knows.",
   "items": [
    {
     "src": "All the rooms have Wi-Fi.",
     "task": "Скажи то же с every. Начни с Every room…",
     "answers": [
      "Every room has Wi-Fi."
     ],
     "why": "every + ед. ч. (room) + глагол как после «он» (*has*).",
     "wrong": [
      {
       "a": [
        "Every room have Wi-Fi.",
        "Every rooms have Wi-Fi.",
        "Every rooms has Wi-Fi."
       ],
       "why": "После every — ед. ч. и глагол как после «он»: Every *room has*."
      }
     ],
     "other": "Every room … Wi-Fi.",
     "retry": {
      "src": "All the students know the rules.",
      "task": "Скажи то же с every. Начни с Every student…",
      "answers": [
       "Every student knows the rules."
      ],
      "why": "every + ед. ч. (student) + глагол с -s (*knows*).",
      "wrong": [
       {
        "a": [
         "Every student know the rules.",
         "Every students know the rules.",
         "Every students knows the rules."
        ],
        "why": "После every — ед. ч. и глагол с -s: Every *student knows*."
       }
      ],
      "other": "Every student … the rules."
     }
    },
    {
     "src": "All the people at the party were happy.",
     "task": "Скажи то же со словом everybody.",
     "answers": [
      "Everybody at the party was happy.",
      "Everyone at the party was happy."
     ],
     "why": "everybody — как «он»: Everybody … *was* happy.",
     "wrong": [
      {
       "a": [
        "Everybody at the party were happy.",
        "Everyone at the party were happy."
       ],
       "why": "everybody — ед. ч.: *was*, а не were."
      }
     ],
     "other": "Everybody at the party … happy.",
     "retry": {
      "src": "All the people in the hotel are friendly.",
      "task": "Скажи то же со словом everybody.",
      "answers": [
       "Everybody in the hotel is friendly.",
       "Everyone in the hotel is friendly."
      ],
      "why": "everybody — как «он»: Everybody … *is* friendly.",
      "wrong": [
       {
        "a": [
         "Everybody in the hotel are friendly.",
         "Everyone in the hotel are friendly."
        ],
        "why": "everybody — ед. ч.: *is*, а не are."
       }
      ],
      "other": "Everybody in the hotel … friendly."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После every- / no- / some- и every + сущ. — глагол как после «он». any- в вопросе — «кто-нибудь», в утверждении — «кто угодно».",
   "items": [
    {
     "q": "Три предложения верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "Everybody is here.",
       "why": "Верно: everybody — is."
      },
      {
       "t": "Every room has a bath.",
       "why": "Верно: every + ед. ч., has."
      },
      {
       "t": "Nobody knows.",
       "why": "Верно: nobody — глагол с -s."
      },
      {
       "t": "Everyone are late.",
       "ok": true,
       "why": "Ошибка: everyone — ед. ч., Everyone *is* late."
      }
     ],
     "why": "После every- / no- и every + сущ. — глагол как после «он».",
     "retry": {
      "q": "Три предложения верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "Something is wrong.",
        "why": "Верно: something — is."
       },
       {
        "t": "Every bus stops here.",
        "why": "Верно: every + ед. ч., stops."
       },
       {
        "t": "Every buses stop here.",
        "ok": true,
        "why": "Ошибка: после every — ед. ч., Every *bus stops* here."
       },
       {
        "t": "No one likes it.",
        "why": "Верно: no one — глагол с -s."
       }
      ],
      "why": "После some- / no- и every + сущ. — глагол как после «он»."
     }
    },
    {
     "q": "Три фразы значат «кто / что / когда угодно». Одна — нет. Найди её.",
     "cards": [
      {
       "t": "Anyone can come.",
       "why": "Подходит: кто угодно может прийти."
      },
      {
       "t": "Take anything.",
       "why": "Подходит: бери что угодно."
      },
      {
       "t": "Call me any time.",
       "why": "Подходит: звони когда угодно."
      },
      {
       "t": "Is anyone there?",
       "ok": true,
       "why": "Лишнее: в вопросе anyone — «кто-нибудь»: Там кто-нибудь есть?"
      }
     ],
     "why": "any- в утверждении — «любой, угодно»; в вопросе — «кто-нибудь».",
     "retry": {
      "q": "Три фразы значат «кто / что / где угодно». Одна — нет. Найди её.",
      "cards": [
       {
        "t": "Sit anywhere.",
        "why": "Подходит: садись где угодно."
       },
       {
        "t": "Anybody can do it.",
        "why": "Подходит: это может сделать кто угодно."
       },
       {
        "t": "Did you see anything?",
        "ok": true,
        "why": "Лишнее: в вопросе anything — «что-нибудь»: Ты что-нибудь видел?"
       },
       {
        "t": "Ask me anything.",
        "why": "Подходит: спрашивай что угодно."
       }
      ],
      "why": "any- в утверждении — «любой, угодно»; в вопросе — «что-нибудь»."
     }
    }
   ]
  }
 ]
};
