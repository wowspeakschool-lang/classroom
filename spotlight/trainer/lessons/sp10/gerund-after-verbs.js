/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-gerund-after-verbs",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: avoid eating, it's worth trying, look forward to seeing",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "Есть глаголы, выражения и предлоги, после которых действие *всегда* с {o:-ing}. Их нужно просто запомнить.",
  "table": {
   "head": [
    "",
    "После чего",
    "Пример"
   ],
   "rows": [
    [
     "Глаголы",
     "avoid, admit, consider, deny, fancy, go, imagine, mind, miss, practise, suggest",
     "You should {b:avoid} eat{o:ing} junk food.\nТебе стоит избегать вредной еды."
    ],
    [
     "Выражения",
     "it's no use, it's (not) worth, can't help, there's no point (in), can't stand",
     "{p:It's no use} cry{o:ing}.\nБесполезно плакать."
    ],
    [
     "Предлоги",
     "look forward {g:to}, be used {g:to}, object {g:to}, good {g:at}, interested {g:in}, for, before, after",
     "I'm looking forward {g:to} see{o:ing} you.\nЖду не дождусь встречи с тобой."
    ]
   ]
  },
  "tables": [
   {
    "title": "Осторожно: to бывает предлогом",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "look forward {g:to}\n+ -ing",
      "We look forward {g:to} visit{o:ing} London.\nМы с нетерпением ждём поездки в Лондон."
     ],
     [
      "be used {g:to}\n+ -ing",
      "I'm used {g:to} gett{o:ing} up early.\nЯ привык рано вставать."
     ],
     [
      "object {g:to}\n+ -ing",
      "Dad objects {g:to} pay{o:ing} so much.\nПапа против того, чтобы столько платить."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I look forward to see you.",
    "good": "I look forward to seeing you.",
    "why": "Здесь *to* — предлог, после него -ing."
   },
   {
    "bad": "He suggested to go to the park.",
    "good": "He suggested going to the park.",
    "why": "После *suggest* — только -ing."
   },
   {
    "bad": "It's not worth to buy it.",
    "good": "It's not worth buying it.",
    "why": "После *it's (not) worth* — -ing, без to."
   }
  ],
  "remember": "После *любого предлога* глагол — с {o:-ing}: good at sing{o:ing}, thanks for help{o:ing}, before leav{o:ing}.",
  "note": "go + -ing — о занятиях: go shopping, go swimming, go skating. would you mind …ing? — вежливая просьба: Would you mind opening the window?",
  "examples": [
   {
    "en": "Do you fancy going bowling tonight?",
    "ru": "Не хочешь сходить сегодня в боулинг?"
   },
   {
    "en": "It's not worth buying cheap trainers.",
    "ru": "Не стоит покупать дешёвые кроссовки."
   },
   {
    "en": "I can't help laughing at his jokes.",
    "ru": "Не могу не смеяться над его шутками."
   },
   {
    "en": "She's not used to spending so much money.",
    "ru": "Она не привыкла тратить столько денег."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После avoid, deny, can't help, there's no point — и после любого предлога — глагол с -ing.",
   "items": [
    {
     "q": "Ann avoided ___ her parents about the broken phone.",
     "opts": [
      {
       "t": "telling",
       "ok": true,
       "why": "После *avoid* — -ing: avoided *telling*."
      },
      {
       "t": "to tell",
       "why": "После *avoid* to не ставят — только -ing: *telling*."
      },
      {
       "t": "tell",
       "why": "После *avoid* нужен глагол с -ing: *telling*."
      }
     ],
     "retry": {
      "q": "The boy denied ___ the money from his sister's piggy bank.",
      "opts": [
       {
        "t": "taking",
        "ok": true,
        "why": "После *deny* — -ing: denied *taking*."
       },
       {
        "t": "to take",
        "why": "После *deny* to не ставят — только -ing: *taking*."
       },
       {
        "t": "take",
        "why": "После *deny* нужен глагол с -ing: *taking*."
       }
      ]
     }
    },
    {
     "q": "There's no point ___ for the bus — it's already gone.",
     "opts": [
      {
       "t": "waiting",
       "ok": true,
       "why": "После *there's no point* — -ing: no point *waiting*."
      },
      {
       "t": "to wait",
       "why": "После *there's no point* to не ставят: *waiting*."
      },
      {
       "t": "wait",
       "why": "После *there's no point* нужен глагол с -ing: *waiting*."
      }
     ],
     "retry": {
      "q": "I can't help ___ when I watch this comedy.",
      "opts": [
       {
        "t": "laughing",
        "ok": true,
        "why": "После *can't help* («не могу не…») — -ing: *laughing*."
       },
       {
        "t": "to laugh",
        "why": "После *can't help* в значении «не могу не…» — -ing: *laughing*."
       },
       {
        "t": "laugh",
        "why": "После *can't help* нужен глагол с -ing: *laughing*."
       }
      ]
     }
    },
    {
     "q": "We're looking forward to ___ you on Saturday!",
     "opts": [
      {
       "t": "seeing",
       "ok": true,
       "why": "*to* здесь — предлог (look forward to), после него -ing: *seeing*."
      },
      {
       "t": "see",
       "why": "Это не «to + глагол»: look forward *to* — предлог, нужно -ing: *seeing*."
      },
      {
       "t": "saw",
       "why": "После предлога — глагол с -ing: *seeing*."
      }
     ],
     "retry": {
      "q": "Thank you for ___ me with my project.",
      "opts": [
       {
        "t": "helping",
        "ok": true,
        "why": "После предлога *for* — -ing: for *helping*."
       },
       {
        "t": "help",
        "why": "После предлога *for* нужен глагол с -ing: *helping*."
       },
       {
        "t": "helped",
        "why": "После предлога — глагол с -ing, а не helped: *helping*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что требует -ing?",
   "say": "Почему здесь -ing? Разложи по столбикам.",
   "hint": "Глаголы: avoid, fancy, miss, suggest… Выражения: it's no use, can't help, it's worth… Предлоги: to (в look forward to, object to), in, at, for…",
   "items": [
    {
     "cols": [
      "Глагол + -ing",
      "Выражение + -ing",
      "Предлог + -ing"
     ],
     "why": "-ing ставим после глаголов (avoid, fancy…), выражений (it's no use, can't help…) и после любых предлогов.",
     "cards": [
      {
       "t": "avoid eating junk food",
       "c": 0,
       "why": "*avoid* — глагол, после него -ing."
      },
      {
       "t": "fancy going out",
       "c": 0,
       "why": "*fancy* («хотеть») — глагол, после него -ing."
      },
      {
       "t": "it's no use crying",
       "c": 1,
       "why": "*it's no use* — выражение, после него -ing."
      },
      {
       "t": "can't help laughing",
       "c": 1,
       "why": "*can't help* — выражение, после него -ing."
      },
      {
       "t": "look forward to seeing",
       "c": 2,
       "why": "*to* в look forward to — предлог, после него -ing."
      },
      {
       "t": "interested in learning",
       "c": 2,
       "why": "*in* — предлог, после него -ing."
      }
     ],
     "retry": {
      "cols": [
       "Глагол + -ing",
       "Выражение + -ing",
       "Предлог + -ing"
      ],
      "why": "-ing ставим после глаголов (miss, suggest…), выражений (it's worth, there's no point…) и после любых предлогов.",
      "cards": [
       {
        "t": "miss living by the sea",
        "c": 0,
        "why": "*miss* — глагол, после него -ing."
       },
       {
        "t": "suggest taking a taxi",
        "c": 0,
        "why": "*suggest* — глагол, после него -ing."
       },
       {
        "t": "it's worth visiting",
        "c": 1,
        "why": "*it's worth* — выражение, после него -ing."
       },
       {
        "t": "there's no point waiting",
        "c": 1,
        "why": "*there's no point* — выражение, после него -ing."
       },
       {
        "t": "object to paying",
        "c": 2,
        "why": "*to* в object to — предлог, после него -ing."
       },
       {
        "t": "good at saving money",
        "c": 2,
        "why": "*at* — предлог, после него -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "После этих глаголов, выражений и предлогов — -ing. Помни про написание: get — getting, buy — buying, cry — crying.",
   "items": [
    {
     "q": "Have you considered ___ (get) a part-time job?",
     "answers": [
      "getting"
     ],
     "why": "После *consider* — -ing: *getting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "to get"
       ],
       "why": "После *consider* to не ставят: *getting*."
      },
      {
       "a": [
        "get",
        "geting"
       ],
       "why": "Нужна форма с -ing, и t удваивается: *getting*."
      }
     ],
     "other": "Нужна форма с -ing.",
     "retry": {
      "q": "Do you fancy ___ (go) bowling tonight?",
      "answers": [
       "going"
      ],
      "why": "После *fancy* — -ing: *going*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *fancy* to не ставят: *going*."
       },
       {
        "a": [
         "go"
        ],
        "why": "Нужна форма с -ing: *going*."
       }
      ],
      "other": "Нужна форма с -ing."
     }
    },
    {
     "q": "It's no use ___ (cry) about it now.",
     "answers": [
      "crying"
     ],
     "why": "После *it's no use* — -ing: *crying*.",
     "wrong": [
      {
       "a": [
        "to cry"
       ],
       "why": "После *it's no use* to не ставят: *crying*."
      },
      {
       "a": [
        "cry",
        "criing"
       ],
       "why": "Нужна форма с -ing: *crying* (y остаётся)."
      }
     ],
     "other": "Нужна форма с -ing.",
     "retry": {
      "q": "It's not worth ___ (buy) that jacket — it's too expensive.",
      "answers": [
       "buying"
      ],
      "why": "После *it's not worth* — -ing: *buying*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "После *it's (not) worth* to не ставят: *buying*."
       },
       {
        "a": [
         "buy"
        ],
        "why": "Нужна форма с -ing: *buying*."
       }
      ],
      "other": "Нужна форма с -ing."
     }
    },
    {
     "q": "I'm not used to ___ (get) up so early.",
     "answers": [
      "getting"
     ],
     "why": "*be used to* — здесь to предлог, после него -ing: *getting*.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "В *be used to* to — предлог, после него -ing: *getting*."
      },
      {
       "a": [
        "geting"
       ],
       "why": "В get удваиваем t: *getting*."
      }
     ],
     "other": "Нужна форма с -ing.",
     "retry": {
      "q": "My sister is interested in ___ (learn) Japanese.",
      "answers": [
       "learning"
      ],
      "why": "После предлога *in* — -ing: *learning*.",
      "wrong": [
       {
        "a": [
         "learn",
         "to learn"
        ],
        "why": "После предлога *in* нужен глагол с -ing: *learning*."
       }
      ],
      "other": "Нужна форма с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дорогие кроссовки",
   "hint": "После suggest, mind, it's (not) worth, there's no point, can't help — и после предлогов — глагол с -ing.",
   "items": [
    {
     "names": [
      "Leo",
      "Dad"
     ],
     "scene": "Лео хочет купить очень дорогие кроссовки. Папа сомневается.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, look at these trainers! I can't help ___ about them.",
       "opts": [
        {
         "t": "thinking",
         "ok": true,
         "why": "После *can't help* («не могу не…») — -ing: can't help *thinking*."
        },
        {
         "t": "to think",
         "why": "После *can't help* в значении «не могу не…» — -ing: *thinking*."
        },
        {
         "t": "think",
         "why": "Нужен глагол с -ing: *thinking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "They cost £150! It's not worth ___ so much on shoes.",
       "opts": [
        {
         "t": "spending",
         "ok": true,
         "why": "После *it's not worth* — -ing: *spending*."
        },
        {
         "t": "to spend",
         "why": "После *it's (not) worth* to не ставят: *spending*."
        },
        {
         "t": "spend",
         "why": "Нужен глагол с -ing: *spending*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But I've saved some money. I don't mind ___ half.",
       "opts": [
        {
         "t": "paying",
         "ok": true,
         "why": "После *mind* — -ing: don't mind *paying*."
        },
        {
         "t": "to pay",
         "why": "После *mind* to не ставят: *paying*."
        },
        {
         "t": "pay",
         "why": "Нужен глагол с -ing: *paying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm. I suggest ___ until the sales in January.",
       "opts": [
        {
         "t": "waiting",
         "ok": true,
         "why": "После *suggest* — -ing: suggest *waiting*."
        },
        {
         "t": "to wait",
         "why": "После *suggest* to не ставят: *waiting*."
        },
        {
         "t": "wait",
         "why": "Нужен глагол с -ing: *waiting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, Dad. I'm looking forward to ___ them then!",
       "opts": [
        {
         "t": "wearing",
         "ok": true,
         "why": "*look forward to* — to здесь предлог, после него -ing: *wearing*."
        },
        {
         "t": "wear",
         "why": "Это не «to + глагол»: после предлога *to* — -ing: *wearing*."
        },
        {
         "t": "wore",
         "why": "После предлога — глагол с -ing: *wearing*."
        }
       ]
      }
     ],
     "why": "can't help *thinking*, not worth *spending*, don't mind *paying*, suggest *waiting*, looking forward to *wearing* — везде -ing.",
     "retry": {
      "names": [
       "Amy",
       "Mum"
      ],
      "scene": "Эми собирается в поход с классом и делится с мамой.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, our class is going camping next week! Can you imagine ___ in a tent for three nights?",
        "opts": [
         {
          "t": "sleeping",
          "ok": true,
          "why": "После *imagine* — -ing: *sleeping*."
         },
         {
          "t": "to sleep",
          "why": "После *imagine* to не ставят: *sleeping*."
         },
         {
          "t": "sleep",
          "why": "Нужен глагол с -ing: *sleeping*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That sounds fun! But you're not used to ___ without your phone.",
        "opts": [
         {
          "t": "living",
          "ok": true,
          "why": "*be used to* — to здесь предлог, после него -ing: *living*."
         },
         {
          "t": "live",
          "why": "В *be used to* to — предлог, после него -ing: *living*."
         },
         {
          "t": "lived",
          "why": "После предлога — глагол с -ing: *living*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I know. But there's no point ___ it there — there's no Wi-Fi anyway!",
        "opts": [
         {
          "t": "taking",
          "ok": true,
          "why": "После *there's no point* — -ing: *taking*."
         },
         {
          "t": "to take",
          "why": "После *there's no point* to не ставят: *taking*."
         },
         {
          "t": "take",
          "why": "Нужен глагол с -ing: *taking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. And please avoid ___ too many sweets.",
        "opts": [
         {
          "t": "eating",
          "ok": true,
          "why": "После *avoid* — -ing: *eating*."
         },
         {
          "t": "to eat",
          "why": "После *avoid* to не ставят: *eating*."
         },
         {
          "t": "eat",
          "why": "Нужен глагол с -ing: *eating*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry, Mum. I'm interested in ___ new things, not sweets!",
        "opts": [
         {
          "t": "trying",
          "ok": true,
          "why": "После предлога *in* — -ing: *trying*."
         },
         {
          "t": "try",
          "why": "После предлога *in* нужен глагол с -ing: *trying*."
         },
         {
          "t": "to try",
          "why": "После предлога *in* — только -ing: *trying*."
         }
        ]
       }
      ],
      "why": "imagine *sleeping*, used to *living*, no point *taking*, avoid *eating*, interested in *trying* — везде -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши верное слово.",
   "hint": "После look forward to, would you mind, предлогов (at, for, in…) — глагол с -ing.",
   "items": [
    {
     "s": "We look forward to meet you.",
     "bad": 4,
     "fix": [
      "meeting"
     ],
     "why": "*look forward to* — to здесь предлог, после него -ing: *meeting*.",
     "wrong": [
      {
       "a": [
        "met",
        "meets"
       ],
       "why": "После предлога — глагол с -ing: *meeting*."
      }
     ],
     "pick": {
      "3": "*to* на месте: look forward to. Ошибка в глаголе после него.",
      "2": "*forward* на месте."
     },
     "retry": {
      "s": "I'm looking forward to see my cousins.",
      "bad": 4,
      "fix": [
       "seeing"
      ],
      "why": "*look forward to* — to здесь предлог, после него -ing: *seeing*.",
      "wrong": [
       {
        "a": [
         "saw",
         "sees"
        ],
        "why": "После предлога — глагол с -ing: *seeing*."
       }
      ],
      "pick": {
       "3": "*to* на месте: look forward to. Ошибка в глаголе после него.",
       "1": "*looking* — верно: I'm looking forward."
      }
     }
    },
    {
     "s": "Would you mind open the window, please?",
     "bad": 3,
     "fix": [
      "opening"
     ],
     "why": "После *mind* — -ing: Would you mind *opening*…?",
     "wrong": [
      {
       "a": [
        "to open"
       ],
       "why": "После *mind* to не ставят: *opening*."
      }
     ],
     "pick": {
      "2": "*mind* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Do you mind wait for a few minutes?",
      "bad": 3,
      "fix": [
       "waiting"
      ],
      "why": "После *mind* — -ing: Do you mind *waiting*…?",
      "wrong": [
       {
        "a": [
         "to wait"
        ],
        "why": "После *mind* to не ставят: *waiting*."
       }
      ],
      "pick": {
       "2": "*mind* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "My brother is very good at play the piano.",
     "bad": 6,
     "fix": [
      "playing"
     ],
     "why": "После предлога *at* — -ing: good at *playing*.",
     "wrong": [
      {
       "a": [
        "to play",
        "plays"
       ],
       "why": "После предлога *at* — глагол с -ing: *playing*."
      }
     ],
     "pick": {
      "5": "*at* на месте: good at. Ошибка в глаголе после него.",
      "4": "*good* на месте."
     },
     "retry": {
      "s": "Thanks for help me with my maths homework.",
      "bad": 2,
      "fix": [
       "helping"
      ],
      "why": "После предлога *for* — -ing: thanks for *helping*.",
      "wrong": [
       {
        "a": [
         "to help",
         "helped"
        ],
        "why": "После предлога *for* — глагол с -ing: *helping*."
       }
      ],
      "pick": {
       "1": "*for* на месте. Ошибка в глаголе после него.",
       "0": "*Thanks* на месте."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец так, чтобы было по смыслу.",
   "hint": "Все концы начинаются с -ing — выбирай по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "We're looking forward to",
       "r": "going on holiday in July.",
       "why": "Ждём не дождёмся отпуска в июле."
      },
      {
       "l": "It's not worth",
       "r": "buying cheap trainers — they break quickly.",
       "why": "Не стоит покупать дешёвые кроссовки — быстро рвутся."
      },
      {
       "l": "Do you fancy",
       "r": "going to the café after school?",
       "why": "«Не хочешь сходить в кафе после школы?»"
      },
      {
       "l": "My little brother denied",
       "r": "eating all my chocolate.",
       "why": "Младший брат отрицал, что съел весь мой шоколад."
      },
      {
       "l": "I can't help",
       "r": "laughing at this funny video.",
       "why": "Не могу не смеяться над этим видео."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I really miss",
        "r": "living near my best friend.",
        "why": "Скучаю по тому, что жил рядом с лучшим другом."
       },
       {
        "l": "It's no use",
        "r": "crying over a broken phone.",
        "why": "Бесполезно плакать из-за разбитого телефона."
       },
       {
        "l": "Would you mind",
        "r": "turning the music down?",
        "why": "Вежливая просьба: «Не могли бы вы сделать музыку тише?»"
       },
       {
        "l": "Kate admitted",
        "r": "losing her sister's earrings.",
        "why": "Кейт призналась, что потеряла серёжки сестры."
       },
       {
        "l": "My parents object to",
        "r": "paying for my phone bills.",
        "why": "Родители против того, чтобы платить за мой телефон."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди -ing после «требователей»",
   "hint": "Нужны -ing сразу после глаголов (avoid, mind, fancy, go), выражений (it's worth) и предлогов. *is …ing* и *'s …ing* — это время Present Continuous, их не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после глагола, выражения или предлога. Осторожно: is …ing — это другое время.",
     "text": "Jack is saving money for a new bike. He avoids buying snacks and he doesn't mind walking to school. He's looking forward to riding his bike in the summer.",
     "ok": [
      10,
      16,
      23
     ],
     "notes": {
      "10": "После *avoids* — -ing.",
      "16": "После *doesn't mind* — -ing.",
      "23": "После предлога *to* в look forward to — -ing.",
      "2": "*is saving* — Present Continuous («копит сейчас»), а не -ing после «требователя».",
      "20": "*'s looking forward* — Present Continuous. Отметь глагол после *to*."
     },
     "why": "Нужные: avoids *buying*, doesn't mind *walking*, looking forward to *riding*. *is saving* и *'s looking* — Present Continuous.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после глагола, выражения или предлога. Осторожно: is …ing — это другое время.",
      "text": "Amy is planning a trip to Scotland. She fancies going hiking in the mountains and she is interested in visiting old castles. It's worth booking the train early.",
      "ok": [
       9,
       10,
       19,
       24
      ],
      "notes": {
       "9": "После *fancies* — -ing.",
       "10": "После *go* (о занятиях) — -ing: go hiking.",
       "19": "После предлога *in* — -ing.",
       "24": "После *it's worth* — -ing.",
       "2": "*is planning* — Present Continuous, а не -ing после «требователя»."
      },
      "why": "Нужные: fancies *going*, go *hiking*, interested in *visiting*, worth *booking*. *is planning* — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перескажи, начав с данных слов. Сокращения (I'm, it's) тоже засчитаем.",
   "hint": "После suggest, it's no use и после look forward to — глагол с -ing.",
   "items": [
    {
     "src": "«Let's go to the cinema,» said Tom.",
     "task": "Начни так: Tom suggested …",
     "answers": [
      "Tom suggested going to the cinema."
     ],
     "why": "После *suggest* — -ing: suggested *going*.",
     "wrong": [
      {
       "a": [
        "Tom suggested to go to the cinema."
       ],
       "why": "После *suggest* to не ставят: suggested *going*."
      },
      {
       "a": [
        "Tom suggested go to the cinema."
       ],
       "why": "После *suggest* — -ing: *going*."
      }
     ],
     "other": "Нужна форма с -ing после глагола, выражения или предлога.",
     "retry": {
      "src": "«Let's take a taxi,» said Mum.",
      "task": "Начни так: Mum suggested …",
      "answers": [
       "Mum suggested taking a taxi."
      ],
      "why": "После *suggest* — -ing: suggested *taking*.",
      "wrong": [
       {
        "a": [
         "Mum suggested to take a taxi."
        ],
        "why": "После *suggest* to не ставят: suggested *taking*."
       },
       {
        "a": [
         "Mum suggested take a taxi."
        ],
        "why": "После *suggest* — -ing: *taking*."
       }
      ],
      "other": "Нужна форма с -ing после глагола, выражения или предлога."
     }
    },
    {
     "src": "I can't wait to see you next week!",
     "task": "Начни так: I'm looking forward to …",
     "answers": [
      "I'm looking forward to seeing you next week.",
      "I am looking forward to seeing you next week."
     ],
     "why": "*look forward to* — to предлог, после него -ing: *seeing*.",
     "wrong": [
      {
       "a": [
        "I'm looking forward to see you next week.",
        "I am looking forward to see you next week."
       ],
       "why": "Здесь *to* — предлог, после него -ing: to *seeing*."
      }
     ],
     "other": "Нужна форма с -ing после глагола, выражения или предлога.",
     "retry": {
      "src": "We can't wait to visit London in the summer!",
      "task": "Начни так: We're looking forward to …",
      "answers": [
       "We're looking forward to visiting London in the summer.",
       "We are looking forward to visiting London in the summer."
      ],
      "why": "*look forward to* — to предлог, после него -ing: *visiting*.",
      "wrong": [
       {
        "a": [
         "We're looking forward to visit London in the summer.",
         "We are looking forward to visit London in the summer."
        ],
        "why": "Здесь *to* — предлог, после него -ing: to *visiting*."
       }
      ],
      "other": "Нужна форма с -ing после глагола, выражения или предлога."
     }
    },
    {
     "src": "It isn't useful to argue with him.",
     "task": "Начни так: It's no use …",
     "answers": [
      "It's no use arguing with him.",
      "It is no use arguing with him."
     ],
     "why": "После *it's no use* — -ing: *arguing*.",
     "wrong": [
      {
       "a": [
        "It's no use to argue with him.",
        "It is no use to argue with him."
       ],
       "why": "После *it's no use* to не ставят: *arguing*."
      },
      {
       "a": [
        "It's no use argueing with him."
       ],
       "why": "e в argue уходит: *arguing*."
      }
     ],
     "other": "Нужна форма с -ing после глагола, выражения или предлога.",
     "retry": {
      "src": "It isn't useful to cry about it.",
      "task": "Начни так: It's no use …",
      "answers": [
       "It's no use crying about it.",
       "It is no use crying about it."
      ],
      "why": "После *it's no use* — -ing: *crying*.",
      "wrong": [
       {
        "a": [
         "It's no use to cry about it.",
         "It is no use to cry about it."
        ],
        "why": "После *it's no use* to не ставят: *crying*."
       }
      ],
      "other": "Нужна форма с -ing после глагола, выражения или предлога."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши: составлено ли предложение правильно.",
   "hint": "Проверь, что после этих глаголов, выражений и предлогов стоит -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm looking forward to hear from you.",
       "ok": false,
       "why": "*look forward to* — после предлога to — -ing: to *hearing* from you.",
       "brief": "Нужно hearing."
      },
      {
       "s": "She admitted breaking the window.",
       "ok": true,
       "why": "admit + -ing — верно.",
       "brief": "Верно."
      },
      {
       "s": "Would you mind close the door?",
       "ok": false,
       "why": "После *mind* — -ing: Would you mind *closing* the door?",
       "brief": "Нужно closing."
      },
      {
       "s": "It's no use worrying about it.",
       "ok": true,
       "why": "it's no use + -ing — верно.",
       "brief": "Верно."
      },
      {
       "s": "He's interested in learning Spanish.",
       "ok": true,
       "why": "предлог in + -ing — верно.",
       "brief": "Верно."
      }
     ],
     "why": "После admit, mind, it's no use и после предлогов (to в look forward to, in…) — -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We objected to pay for the trip.",
        "ok": false,
        "why": "*object to* — to предлог, после него -ing: objected to *paying*.",
        "brief": "Нужно paying."
       },
       {
        "s": "My dad misses living in the countryside.",
        "ok": true,
        "why": "miss + -ing — верно.",
        "brief": "Верно."
       },
       {
        "s": "Do you fancy go skating?",
        "ok": false,
        "why": "После *fancy* — -ing: Do you fancy *going* skating?",
        "brief": "Нужно going."
       },
       {
        "s": "There's no point waiting any longer.",
        "ok": true,
        "why": "there's no point + -ing — верно.",
        "brief": "Верно."
       },
       {
        "s": "Ann practises playing the violin every day.",
        "ok": true,
        "why": "practise + -ing — верно.",
        "brief": "Верно."
       }
      ],
      "why": "После object to, fancy и других — -ing; после miss, there's no point, practise — тоже -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После большинства слов здесь — -ing. После одного — to + глагол.",
   "items": [
    {
     "q": "После четырёх слов глагол стоит с -ing, а после одного — с to. Найди его.",
     "cards": [
      {
       "t": "avoid",
       "why": "Подходит: avoid + -ing (avoid eating)."
      },
      {
       "t": "deny",
       "why": "Подходит: deny + -ing (deny taking)."
      },
      {
       "t": "practise",
       "why": "Подходит: practise + -ing (practise speaking)."
      },
      {
       "t": "decide",
       "ok": true,
       "why": "Лишнее: после *decide* — to + глагол (decide to go). Остальные — с -ing."
      },
      {
       "t": "imagine",
       "why": "Подходит: imagine + -ing (imagine living)."
      }
     ],
     "why": "avoid, deny, practise, imagine + -ing; decide + to.",
     "retry": {
      "q": "После четырёх слов глагол стоит с -ing, а после одного — с to. Найди его.",
      "cards": [
       {
        "t": "can't help",
        "why": "Подходит: can't help + -ing (can't help laughing)."
       },
       {
        "t": "it's no use",
        "why": "Подходит: it's no use + -ing (it's no use crying)."
       },
       {
        "t": "look forward to",
        "why": "Подходит: look forward to + -ing (look forward to seeing)."
       },
       {
        "t": "hope",
        "ok": true,
        "why": "Лишнее: после *hope* — to + глагол (hope to win). Остальные — с -ing."
       },
       {
        "t": "be used to",
        "why": "Подходит: be used to + -ing (be used to getting up early)."
       }
      ],
      "why": "can't help, it's no use, look forward to, be used to + -ing; hope + to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "После глагола, выражения или предлога — глагол с -ing.",
   "items": [
    {
     "ru": "Не стоит покупать эту куртку.",
     "words": [
      "it's",
      "not",
      "worth",
      "buying",
      "this",
      "jacket"
     ],
     "extra": [
      "to"
     ],
     "answer": "It's not worth buying this jacket.",
     "why": "*it's not worth* + -ing: *buying*.",
     "extraWhy": {
      "to": "После *it's (not) worth* to не ставят."
     },
     "other": "It's not worth + действие с -ing + что.",
     "retry": {
      "ru": "Бесполезно с ним спорить.",
      "words": [
       "it's",
       "no",
       "use",
       "arguing",
       "with",
       "him"
      ],
      "extra": [
       "to"
      ],
      "answer": "It's no use arguing with him.",
      "why": "*it's no use* + -ing: *arguing*.",
      "extraWhy": {
       "to": "После *it's no use* to не ставят."
      },
      "other": "It's no use + действие с -ing + с кем."
     }
    },
    {
     "ru": "Мы с нетерпением ждём поездки на море.",
     "words": [
      "we're",
      "looking",
      "forward",
      "to",
      "going",
      "to",
      "the",
      "seaside"
     ],
     "extra": [
      "go"
     ],
     "answer": "We're looking forward to going to the seaside.",
     "why": "*look forward to* + -ing: to *going*.",
     "extraWhy": {
      "go": "После предлога *to* — форма с -ing: *going*."
     },
     "other": "We're looking forward to + действие с -ing.",
     "retry": {
      "ru": "Моя сестра привыкла рано вставать.",
      "words": [
       "my",
       "sister",
       "is",
       "used",
       "to",
       "getting",
       "up",
       "early"
      ],
      "extra": [
       "get"
      ],
      "answer": "My sister is used to getting up early.",
      "why": "*be used to* + -ing: to *getting*.",
      "extraWhy": {
       "get": "В *be used to* to — предлог, после него -ing: *getting*."
      },
      "other": "Кто + is used to + действие с -ing."
     }
    }
   ]
  }
 ]
};
