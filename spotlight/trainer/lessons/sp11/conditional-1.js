/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-conditional-1",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditionals (Type 1)",
 "title": "Conditionals Type 1: If I pass my exams, I'll go to university",
 "video": "10+/Conditionals type 0 and type 1.mp4",
 "memo": {
  "rule": "Условие *реальное*: так вполне может случиться сейчас или в будущем. После {p:if} — {b:Present Simple}, в другой части — {o:will} + глагол.",
  "table": {
   "head": [
    "",
    "Условие: if…",
    "Результат"
   ],
   "rows": [
    [
     "Форма",
     "{p:If} + {b:Present Simple}",
     "{o:will} / {r:won't} + глагол"
    ],
    [
     "{g:+}",
     "{p:If} she {b:does} well at the interview,\nЕсли она хорошо пройдёт собеседование,",
     "she {o:will get} the job.\nона получит работу."
    ],
    [
     "{r:−}",
     "{p:If} we {b:don't leave} now,\nЕсли мы не выйдем сейчас,",
     "we {r:won't catch} the train.\nмы не успеем на поезд."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "If I will pass the exam, I'll be happy.",
    "good": "If I pass the exam, I'll be happy.",
    "why": "После if will *не ставят*, хотя по-русски «если сдам» — будущее."
   },
   {
    "bad": "If she gets the job, she moves to London.",
    "good": "If she gets the job, she'll move to London.",
    "why": "В результате — *will* + глагол."
   },
   {
    "bad": "If he study hard, he'll pass.",
    "good": "If he studies hard, he'll pass.",
    "why": "he / she / it — окончание *-s*."
   }
  ],
  "remember": "По-русски «Если *сдашь*…» — будущее, а по-английски после {p:if} — *настоящее*: If you {b:pass}… will — только в результате: you {o:will} get…",
  "note": "'ll = will (I'll, she'll), won't = will not. Это условие *реальное*: так правда может быть. Части можно поменять местами: She'll get the job if she does well.",
  "examples": [
   {
    "en": "If she does well at the interview, she will get the job.",
    "ru": "Если она хорошо пройдёт собеседование, то получит работу."
   },
   {
    "en": "If I save enough money, I'll take a gap year and travel.",
    "ru": "Если накоплю достаточно денег, возьму год перерыва и поеду путешествовать."
   },
   {
    "en": "We won't miss the train if we leave now.",
    "ru": "Мы не опоздаем на поезд, если выйдем сейчас."
   },
   {
    "en": "What will you do if you don't get into university?",
    "ru": "Что ты будешь делать, если не поступишь в университет?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "После if — Present Simple (без will). В результате — will + глагол.",
   "items": [
    {
     "q": "If Anna ___ her exams, she will study medicine.",
     "opts": [
      {
       "t": "passes",
       "ok": true,
       "why": "После if — Present Simple; Anna — она: *passes*."
      },
      {
       "t": "will pass",
       "why": "После if will не ставят: If Anna *passes*."
      },
      {
       "t": "pass",
       "why": "Anna — она, нужно окончание -es: *passes*."
      }
     ],
     "retry": {
      "q": "If Tom ___ hard, he will get a scholarship.",
      "opts": [
       {
        "t": "works",
        "ok": true,
        "why": "После if — Present Simple; Tom — он: *works*."
       },
       {
        "t": "will work",
        "why": "После if will не ставят: If Tom *works*."
       },
       {
        "t": "work",
        "why": "Tom — он, нужно окончание -s: *works*."
       }
      ]
     }
    },
    {
     "q": "If you send your CV today, they ___ you next week.",
     "opts": [
      {
       "t": "will call",
       "ok": true,
       "why": "Результат в будущем — *will* + глагол."
      },
      {
       "t": "call",
       "why": "Звонок будет в будущем: *will call*."
      },
      {
       "t": "would call",
       "why": "would — для нереальных условий. Здесь реальное: *will call*."
      }
     ],
     "retry": {
      "q": "If it rains tomorrow, we ___ the picnic.",
      "opts": [
       {
        "t": "will cancel",
        "ok": true,
        "why": "Результат в будущем — *will* + глагол."
       },
       {
        "t": "cancel",
        "why": "Отмена будет в будущем: *will cancel*."
       },
       {
        "t": "would cancel",
        "why": "would — для нереальных условий. Дождь вполне возможен: *will cancel*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "После if — Present Simple (he / she — с -s, не — don't / doesn't). В результате — will / won't + глагол.",
   "items": [
    {
     "q": "If I ___ (get) a place at university, I'll move to Edinburgh.",
     "answers": [
      "get"
     ],
     "why": "После if — *Present Simple*: If I get.",
     "wrong": [
      {
       "a": [
        "will get"
       ],
       "why": "После if will не ставят: *get*."
      },
      {
       "a": [
        "got"
       ],
       "why": "got — прошедшее. Условие реальное, о будущем: Present Simple *get*."
      }
     ],
     "other": "После if — Present Simple.",
     "retry": {
      "q": "If we ___ (leave) now, we'll catch the bus.",
      "answers": [
       "leave"
      ],
      "why": "После if — *Present Simple*: If we leave.",
      "wrong": [
       {
        "a": [
         "will leave"
        ],
        "why": "После if will не ставят: *leave*."
       },
       {
        "a": [
         "left"
        ],
        "why": "left — прошедшее. Условие реальное, о будущем: Present Simple *leave*."
       }
      ],
      "other": "После if — Present Simple."
     }
    },
    {
     "q": "If Mark doesn't find a job, he ___ (travel) around Asia.",
     "answers": [
      "will travel",
      "'ll travel"
     ],
     "why": "Результат — *will* + глагол: will travel.",
     "wrong": [
      {
       "a": [
        "travels"
       ],
       "why": "Это результат в будущем: *will travel*."
      },
      {
       "a": [
        "would travel"
       ],
       "why": "would — для нереальных условий. Здесь реальное: *will travel*."
      }
     ],
     "other": "В результате — will + глагол.",
     "retry": {
      "q": "If my parents agree, I ___ (do) voluntary work in Africa.",
      "answers": [
       "will do",
       "'ll do"
      ],
      "why": "Результат — *will* + глагол: will do.",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "Это результат в будущем: *will do*."
       },
       {
        "a": [
         "would do"
        ],
        "why": "would — для нереальных условий. Здесь реальное: *will do*."
       }
      ],
      "other": "В результате — will + глагол."
     }
    },
    {
     "q": "If you don't hurry, you ___ (not / catch) the train.",
     "answers": [
      "won't catch",
      "will not catch"
     ],
     "why": "Результат с «не» — *won't* + глагол.",
     "wrong": [
      {
       "a": [
        "don't catch"
       ],
       "why": "Это результат в будущем: *won't catch*."
      },
      {
       "a": [
        "not catch"
       ],
       "why": "Не хватает will: *won't catch*."
      },
      {
       "a": [
        "won't to catch"
       ],
       "why": "После won't to не ставят: *won't catch*."
      }
     ],
     "other": "В результате — won't + глагол.",
     "retry": {
      "q": "If she ___ (not / study), she won't pass the test.",
      "answers": [
       "doesn't study",
       "does not study"
      ],
      "why": "После if — Present Simple; she + «не» — *doesn't study*.",
      "wrong": [
       {
        "a": [
         "won't study"
        ],
        "why": "После if will не ставят: *doesn't study*."
       },
       {
        "a": [
         "don't study"
        ],
        "why": "she — doesn't: *doesn't study*."
       },
       {
        "a": [
         "doesn't studies"
        ],
        "why": "После doesn't — глагол без -s: *doesn't study*."
       }
      ],
      "other": "После if — doesn't + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы после школы",
   "hint": "После if — Present Simple. В результате — 'll / will + глагол.",
   "items": [
    {
     "names": [
      "Ben",
      "Olivia"
     ],
     "scene": "Бен спрашивает Оливию, что она будет делать после школы.",
     "lines": [
      {
       "who": 0,
       "t": "What are your plans after school?"
      },
      {
       "who": 1,
       "t": "If I ___ my exams, I'll study journalism in Leeds.",
       "opts": [
        {
         "t": "pass",
         "why": "После if — Present Simple: *pass*.",
         "ok": true
        },
        {
         "t": "will pass",
         "why": "После if will не ставят: If I *pass*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And if you don't get in?"
      },
      {
       "who": 1,
       "t": "Then I ___ a gap year and work for a local newspaper.",
       "opts": [
        {
         "t": "'ll take",
         "why": "Результат — *'ll* (will) + глагол.",
         "ok": true
        },
        {
         "t": "take",
         "why": "Это результат в будущем: *'ll take*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sounds great. Will you leave home?"
      },
      {
       "who": 1,
       "t": "If the university ___ me a room, I'll move out.",
       "opts": [
        {
         "t": "gives",
         "why": "После if — Present Simple; the university — оно: *gives*.",
         "ok": true
        },
        {
         "t": "give",
         "why": "the university — оно, нужно -s: *gives*."
        },
        {
         "t": "will give",
         "why": "После if will не ставят: *gives*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But if it's too expensive, I ___ with my aunt.",
       "opts": [
        {
         "t": "'ll stay",
         "why": "Результат — *'ll* (will) + глагол.",
         "ok": true
        },
        {
         "t": "stay",
         "why": "Это результат в будущем: *'ll stay*."
        },
        {
         "t": "would stay",
         "why": "would — для нереальных условий. Здесь реальное: *'ll stay*."
        }
       ]
      }
     ],
     "why": "If I pass, if the university gives — Present Simple. 'll take, 'll stay — результат.",
     "retry": {
      "names": [
       "Amy",
       "Daniel"
      ],
      "scene": "У Дэниела завтра собеседование на летнюю работу в кафе.",
      "lines": [
       {
        "who": 0,
        "t": "You've got a job interview tomorrow, haven't you?"
       },
       {
        "who": 1,
        "t": "Yes! If they ___ me, I'll work at the café all summer.",
        "opts": [
         {
          "t": "like",
          "why": "После if — Present Simple: *like*.",
          "ok": true
         },
         {
          "t": "will like",
          "why": "После if will не ставят: If they *like*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What will you wear?"
       },
       {
        "who": 1,
        "t": "My suit. If I ___ smart, they'll take me seriously.",
        "opts": [
         {
          "t": "look",
          "why": "После if — Present Simple: *look*.",
          "ok": true
         },
         {
          "t": "will look",
          "why": "После if will не ставят: If I *look*."
         },
         {
          "t": "looks",
          "why": "I — без -s: *look*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And if you get the job?"
       },
       {
        "who": 1,
        "t": "I ___ for a new laptop.",
        "opts": [
         {
          "t": "'ll save",
          "why": "Результат — *'ll* (will) + глагол.",
          "ok": true
         },
         {
          "t": "save",
          "why": "Это результат в будущем: *'ll save*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And if I ___ it, I'll keep looking.",
        "opts": [
         {
          "t": "don't get",
          "why": "После if — Present Simple с «не»: *don't get*.",
          "ok": true
         },
         {
          "t": "won't get",
          "why": "После if will (won't) не ставят: *don't get*."
         }
        ]
       }
      ],
      "why": "If they like, if I look, if I don't get — Present Simple. 'll save — результат."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Условие или результат?",
   "hint": "Условие (после if) — Present Simple. Результат — will / 'll / won't + глагол.",
   "say": "Куда поставить эту часть?",
   "items": [
    {
     "cols": [
      "После if (условие)",
      "Результат"
     ],
     "cards": [
      {
       "t": "you study",
       "c": 0,
       "why": "Present Simple — условие: if you *study*."
      },
      {
       "t": "it rains",
       "c": 0,
       "why": "Present Simple — условие: if it *rains*."
      },
      {
       "t": "she doesn't call",
       "c": 0,
       "why": "Present Simple — условие: if she *doesn't call*."
      },
      {
       "t": "we leave",
       "c": 0,
       "why": "Present Simple — условие: if we *leave*."
      },
      {
       "t": "you'll pass",
       "c": 1,
       "why": "will — результат: you*'ll* pass."
      },
      {
       "t": "we won't go",
       "c": 1,
       "why": "won't — результат: we *won't* go."
      },
      {
       "t": "she'll be",
       "c": 1,
       "why": "will — результат: she*'ll* be."
      },
      {
       "t": "they'll call",
       "c": 1,
       "why": "will — результат: they*'ll* call."
      }
     ],
     "why": "study, rains, doesn't call, leave — после if. 'll pass, won't go, 'll be, 'll call — результат.",
     "retry": {
      "cols": [
       "После if (условие)",
       "Результат"
      ],
      "cards": [
       {
        "t": "he gets",
        "c": 0,
        "why": "Present Simple — условие: if he *gets*."
       },
       {
        "t": "they don't come",
        "c": 0,
        "why": "Present Simple — условие: if they *don't come*."
       },
       {
        "t": "I find",
        "c": 0,
        "why": "Present Simple — условие: if I *find*."
       },
       {
        "t": "it's sunny",
        "c": 0,
        "why": "Present Simple — условие: if it*'s* (is) sunny."
       },
       {
        "t": "you'll see",
        "c": 1,
        "why": "will — результат: you*'ll* see."
       },
       {
        "t": "I won't tell",
        "c": 1,
        "why": "won't — результат: I *won't* tell."
       },
       {
        "t": "we'll win",
        "c": 1,
        "why": "will — результат: we*'ll* win."
       },
       {
        "t": "she'll help",
        "c": 1,
        "why": "will — результат: she*'ll* help."
       }
      ],
      "why": "gets, don't come, find, 's sunny — после if. 'll see, won't tell, 'll win, 'll help — результат."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь одно предложение с if",
   "hint": "Начни с If. После if — Present Simple, без will. В результате — will / 'll + глагол.",
   "items": [
    {
     "src": "Maybe I'll pass my exams. Then I'll go to university.",
     "task": "Начни так: If I …",
     "answers": [
      "If I pass my exams, I'll go to university.",
      "If I pass my exams, I will go to university."
     ],
     "why": "После if — Present Simple: If I pass…, результат — I'll go.",
     "wrong": [
      {
       "a": [
        "If I will pass my exams, I'll go to university."
       ],
       "why": "После if will не ставят: If I *pass*."
      },
      {
       "a": [
        "If I pass my exams, I go to university."
       ],
       "why": "Результат в будущем: *I'll go*."
      }
     ],
     "other": "If I pass…, I'll go…",
     "retry": {
      "src": "Maybe it will rain. Then we'll stay at home.",
      "task": "Начни так: If it …",
      "answers": [
       "If it rains, we'll stay at home.",
       "If it rains, we will stay at home."
      ],
      "why": "После if — Present Simple: If it rains…, результат — we'll stay.",
      "wrong": [
       {
        "a": [
         "If it will rain, we'll stay at home."
        ],
        "why": "После if will не ставят: If it *rains*."
       },
       {
        "a": [
         "If it rain, we'll stay at home."
        ],
        "why": "it — окончание -s: *rains*."
       },
       {
        "a": [
         "If it rains, we stay at home."
        ],
        "why": "Результат в будущем: *we'll stay*."
       }
      ],
      "other": "If it rains…, we'll stay…"
     }
    },
    {
     "src": "Maybe Tom won't call. Then I'll be upset.",
     "task": "Начни так: If Tom …",
     "answers": [
      "If Tom doesn't call, I'll be upset.",
      "If Tom doesn't call, I will be upset.",
      "If Tom does not call, I'll be upset.",
      "If Tom does not call, I will be upset."
     ],
     "why": "После if — Present Simple с «не»: If Tom doesn't call…",
     "wrong": [
      {
       "a": [
        "If Tom won't call, I'll be upset."
       ],
       "why": "После if won't не ставят: If Tom *doesn't call*."
      },
      {
       "a": [
        "If Tom don't call, I'll be upset."
       ],
       "why": "Tom — он: *doesn't call*."
      }
     ],
     "other": "If Tom doesn't call…, I'll be…",
     "retry": {
      "src": "Maybe Lisa won't get the job. Then she'll look for another one.",
      "task": "Начни так: If Lisa …",
      "answers": [
       "If Lisa doesn't get the job, she'll look for another one.",
       "If Lisa doesn't get the job, she will look for another one.",
       "If Lisa does not get the job, she'll look for another one.",
       "If Lisa does not get the job, she will look for another one."
      ],
      "why": "После if — Present Simple с «не»: If Lisa doesn't get…",
      "wrong": [
       {
        "a": [
         "If Lisa won't get the job, she'll look for another one."
        ],
        "why": "После if won't не ставят: If Lisa *doesn't get*."
       },
       {
        "a": [
         "If Lisa don't get the job, she'll look for another one."
        ],
        "why": "Lisa — она: *doesn't get*."
       }
      ],
      "other": "If Lisa doesn't get…, she'll look…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что будет, если…",
   "hint": "Подбери к условию подходящий по смыслу результат.",
   "say": "Соедини начало и конец.",
   "items": [
    {
     "pairs": [
      {
       "l": "If you send your application today,",
       "r": "you'll get an answer next week.",
       "why": "Отправишь сегодня — ответят на следующей неделе."
      },
      {
       "l": "If it rains on Saturday,",
       "r": "we'll stay at home and watch films.",
       "why": "Дождь — сидим дома и смотрим фильмы."
      },
      {
       "l": "If Sam doesn't revise,",
       "r": "he won't pass the exam.",
       "why": "Не повторит — не сдаст."
      },
      {
       "l": "If I get the job,",
       "r": "I'll buy my own car.",
       "why": "Получу работу — куплю машину."
      },
      {
       "l": "If you don't hurry,",
       "r": "you'll miss the interview.",
       "why": "Не поторопишься — опоздаешь на собеседование."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If Kate wins the scholarship,",
        "r": "she'll study in London.",
        "why": "Выиграет стипендию — будет учиться в Лондоне."
       },
       {
        "l": "If we leave now,",
        "r": "we'll be there by six.",
        "why": "Выйдем сейчас — будем там к шести."
       },
       {
        "l": "If the weather is nice,",
        "r": "we'll go to the beach.",
        "why": "Хорошая погода — идём на пляж."
       },
       {
        "l": "If you don't eat breakfast,",
        "r": "you'll feel hungry at school.",
        "why": "Не позавтракаешь — проголодаешься в школе."
       },
       {
        "l": "If my parents agree,",
        "r": "I'll take a gap year.",
        "why": "Родители согласятся — возьму год перерыва."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди условие",
   "hint": "Условие — та часть, где стоит if. Она может быть и в начале, и в конце предложения.",
   "items": [
    {
     "task": "Нажми на все глаголы в части с *if* (условие).",
     "text": "If I finish school with good marks, I'll apply to Oxford. If they offer me a place, I'll study law. My parents will be proud if I get in. If I fail, I'll take a gap year.",
     "ok": [
      2,
      13,
      27,
      31
     ],
     "why": "finish, offer, get, fail — в условии, Present Simple. apply, study, be, take — результат с will.",
     "notes": {
      "8": "apply — результат (I'll apply), а не условие.",
      "18": "study — результат (I'll study).",
      "23": "be — результат (will be proud). Условие здесь в конце: if I get in.",
      "33": "take — результат (I'll take)."
     },
     "retry": {
      "task": "Нажми на все глаголы в части с *if* (условие).",
      "text": "If the weather is good tomorrow, we'll go hiking. We'll take sandwiches if Mum makes them. If we get lost, Dad will use the map. We won't come back late if we leave early.",
      "ok": [
       3,
       14,
       18,
       32
      ],
      "why": "is, makes, get, leave — в условии, Present Simple. go, take, use, come — результат с will.",
      "notes": {
       "7": "go — результат (we'll go).",
       "10": "take — результат (We'll take). Условие здесь в конце: if Mum makes them.",
       "22": "use — результат (will use).",
       "27": "come — результат (won't come)."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное (можно два слова, например will be).",
   "items": [
    {
     "s": "If he get the job, he'll be very happy.",
     "bad": 2,
     "fix": [
      "gets"
     ],
     "why": "После if — Present Simple; he — *gets*.",
     "wrong": [
      {
       "a": [
        "will get"
       ],
       "why": "После if will не ставят: *gets*."
      }
     ],
     "pick": {
      "5": "*he'll* на месте: результат — will.",
      "0": "*If* на месте. Ошибка — в глаголе после he."
     },
     "retry": {
      "s": "If she pass the exam, she'll go to university.",
      "bad": 2,
      "fix": [
       "passes"
      ],
      "why": "После if — Present Simple; she — *passes*.",
      "wrong": [
       {
        "a": [
         "will pass"
        ],
        "why": "После if will не ставят: *passes*."
       }
      ],
      "pick": {
       "5": "*she'll* на месте: результат — will.",
       "0": "*If* на месте. Ошибка — в глаголе после she."
      }
     }
    },
    {
     "s": "If it rains tomorrow, we cancel the trip.",
     "bad": 5,
     "fix": [
      "will cancel",
      "'ll cancel"
     ],
     "why": "Результат в будущем — *will cancel*.",
     "wrong": [
      {
       "a": [
        "cancels"
       ],
       "why": "Это результат в будущем: *will cancel*."
      }
     ],
     "pick": {
      "2": "*rains* на месте: после if — Present Simple."
     },
     "retry": {
      "s": "If you miss the bus tomorrow, you are late for school.",
      "bad": 7,
      "fix": [
       "will be",
       "'ll be"
      ],
      "why": "Результат в будущем — *will be*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Это результат в будущем: *will be*."
       }
      ],
      "pick": {
       "2": "*miss* на месте: после if — Present Simple."
      }
     }
    },
    {
     "s": "If I won't find a job, I'll travel.",
     "bad": 2,
     "fix": [
      "don't"
     ],
     "why": "После if won't не ставят: If I *don't* find.",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "I — don't: *don't* find."
      }
     ],
     "pick": {
      "6": "*I'll* на месте: результат — will."
     },
     "retry": {
      "s": "If they won't come, we'll start without them.",
      "bad": 2,
      "fix": [
       "don't"
      ],
      "why": "После if won't не ставят: If they *don't* come.",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "they — don't: *don't* come."
       }
      ],
      "pick": {
       "4": "*we'll* на месте: результат — will."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После if — без will. В результате — will.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "gets / don't leave / don't get после if — верно. Не if I will see, а *if I see*; не he buys, а *he'll buy*.",
     "rows": [
      {
       "s": "If she gets the job, she'll move to Manchester.",
       "ok": true,
       "why": "Верно: if + Present Simple, результат — will.",
       "brief": "Да: gets → she'll move."
      },
      {
       "s": "If I will see Tom, I'll tell him.",
       "ok": false,
       "why": "После if will не ставят: If I *see* Tom, I'll tell him.",
       "brief": "Нужно: If I see."
      },
      {
       "s": "If we don't leave now, we'll be late.",
       "ok": true,
       "why": "Верно: if + don't, результат — will.",
       "brief": "Да: don't leave → we'll be."
      },
      {
       "s": "If he passes his driving test, he buys a car.",
       "ok": false,
       "why": "Результат в будущем: he*'ll buy* a car.",
       "brief": "Нужно: he'll buy."
      },
      {
       "s": "What will you do if you don't get into university?",
       "ok": true,
       "why": "Верно: вопрос — What will you do…, после if — Present Simple.",
       "brief": "Да: will you do… if you don't get."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "snows, finds, calls после if — верно. Не if you will study, а *if you study*; не they doesn't, а *they don't*.",
      "rows": [
       {
        "s": "If it snows, the school will close.",
        "ok": true,
        "why": "Верно: if + Present Simple, результат — will.",
        "brief": "Да: snows → will close."
       },
       {
        "s": "If you will study, you'll pass.",
        "ok": false,
        "why": "После if will не ставят: If you *study*, you'll pass.",
        "brief": "Нужно: If you study."
       },
       {
        "s": "If my sister finds a job, she won't live with us any more.",
        "ok": true,
        "why": "Верно: finds после if, won't в результате.",
        "brief": "Да: finds → won't live."
       },
       {
        "s": "If they doesn't come, we'll start without them.",
        "ok": false,
        "why": "they — *don't*: If they don't come.",
        "brief": "Нужно: they don't."
       },
       {
        "s": "If Jack calls, I'll tell you.",
        "ok": true,
        "why": "Верно: if + Present Simple, результат — will.",
        "brief": "Да: calls → I'll tell."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После if в таком условии — только Present Simple, без will.",
   "items": [
    {
     "q": "Какое начало условия неправильное?",
     "cards": [
      {
       "t": "if it rains",
       "why": "Present Simple после if — верно."
      },
      {
       "t": "if she doesn't call",
       "why": "Present Simple с «не» после if — верно."
      },
      {
       "t": "if we leave",
       "why": "Present Simple после if — верно."
      },
      {
       "t": "if she will pass",
       "ok": true,
       "why": "Лишнее: после if will не ставят — *if she passes*. Остальные — Present Simple."
      },
      {
       "t": "if he passes",
       "why": "Present Simple после if — верно."
      }
     ],
     "why": "if she will pass — ошибка: *if she passes*. Остальные — Present Simple.",
     "retry": {
      "q": "Какое начало условия неправильное?",
      "cards": [
       {
        "t": "if I get",
        "why": "Present Simple после if — верно."
       },
       {
        "t": "if it snows",
        "why": "Present Simple после if — верно."
       },
       {
        "t": "if they will win",
        "ok": true,
        "why": "Лишнее: после if will не ставят — *if they win*. Остальные — Present Simple."
       },
       {
        "t": "if you don't hurry",
        "why": "Present Simple с «не» после if — верно."
       },
       {
        "t": "if Mum agrees",
        "why": "Present Simple после if — верно."
       }
      ],
      "why": "if they will win — ошибка: *if they win*. Остальные — Present Simple."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее — оно не понадобится.",
   "items": [
    {
     "ru": "Если Кейт получит стипендию, она будет учиться в Лондоне.",
     "words": [
      "If",
      "Kate",
      "gets",
      "the",
      "scholarship",
      "she'll",
      "study",
      "in",
      "London"
     ],
     "answer": "If Kate gets the scholarship, she'll study in London.",
     "why": "После if — Present Simple (gets), результат — she'll study.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "После if will не ставят: If Kate gets…"
     },
     "other": "If Kate gets…, she'll study…",
     "retry": {
      "ru": "Мы не опоздаем, если выйдем сейчас.",
      "words": [
       "We",
       "won't",
       "be",
       "late",
       "if",
       "we",
       "leave",
       "now"
      ],
      "answer": "We won't be late if we leave now.",
      "why": "После if — Present Simple (leave), результат — won't be.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "После if will не ставят: if we leave now."
      },
      "alt": [
       "If we leave now we won't be late."
      ],
      "other": "We won't be late if we leave now."
     }
    }
   ]
  }
 ]
};
