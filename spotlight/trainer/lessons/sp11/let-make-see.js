/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-let-make-see",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "made me laugh / was made to wait; saw him cross / crossing",
 "memo": {
  "rule": "После {p:make, let, see, hear, feel, watch} + кто — глагол {r:без to}. В пассиве ({p:was made}, {p:was seen}, {p:was helped}) to {g:появляется}. ‑ing после see / hear — действие застали {o:в процессе}.",
  "table": {
   "title": "Кто-то + глагол без to",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*заставить*",
     "{p:make} + кто + V",
     "The judge {p:made} him {b:pay} a fine.\nСудья заставил его заплатить штраф."
    ],
    [
     "*разрешить*",
     "{p:let} + кто + V",
     "Mum {p:lets} me {b:stay} up late.\nМама разрешает мне ложиться поздно."
    ],
    [
     "*увидеть, услышать, почувствовать*",
     "{p:see / hear / feel}\n+ кто + V",
     "I {p:saw} a man {b:break} into the car.\nЯ видел, как мужчина взломал машину."
    ]
   ]
  },
  "tables": [
   {
    "title": "Всё действие или кусочек?",
    "head": [
     "",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "*видел всё, от начала до конца*",
      "{p:saw} him + {b:V}",
      "I saw him {b:cross} the road.\nЯ видел, как он перешёл дорогу."
     ],
     [
      "*застал в процессе*",
      "{p:saw} him + {o:V‑ing}",
      "I saw him {o:crossing} the road.\nЯ видел, как он переходил дорогу."
     ]
    ]
   },
   {
    "title": "В пассиве",
    "head": [
     "",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "*make*",
      "{p:was made} {g:to} V",
      "He {p:was made} {g:to} {b:pay} a fine.\nЕго заставили заплатить штраф."
     ],
     [
      "*see, hear*",
      "{p:was seen / heard}\n{g:to} V",
      "She {p:was heard} {g:to} {b:scream}.\nСлышали, как она закричала."
     ],
     [
      "*help*",
      "{p:was helped} {g:to} V",
      "He {p:was helped} {g:to} {b:climb} out.\nЕму помогли выбраться."
     ],
     [
      "*‑ing не меняется*",
      "{p:was seen} {o:V‑ing}",
      "The thief {p:was seen} {o:running} away.\nВидели, как вор убегал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The teacher made us to rewrite the test.",
    "good": "The teacher made us rewrite the test.",
    "why": "После *make* + кто — без to."
   },
   {
    "bad": "My parents let me to go to the concert.",
    "good": "My parents let me go to the concert.",
    "why": "После *let* + кто — без to."
   },
   {
    "bad": "He was made pay a fine.",
    "good": "He was made to pay a fine.",
    "why": "В пассиве *was made* — с to."
   }
  ],
  "remember": "Актив — {r:без to}: made him {b:pay}. Пассив — {g:с to}: he was made {g:to} {b:pay}. Только ‑ing не меняется: seen {o:running} → was seen {o:running}.",
  "note": "make и let в этом значении — «заставить» и «разрешить»: The film *made* me cry. — Фильм довёл меня до слёз.",
  "examples": [
   {
    "en": "The film made me cry.",
    "ru": "Фильм довёл меня до слёз."
   },
   {
    "en": "My parents let me go to the concert.",
    "ru": "Родители разрешили мне пойти на концерт."
   },
   {
    "en": "I heard someone shout for help.",
    "ru": "Я услышал, как кто-то позвал на помощь."
   },
   {
    "en": "The boys were made to clean the wall.",
    "ru": "Мальчиков заставили отмыть стену."
   },
   {
    "en": "The thief was seen running away.",
    "ru": "Видели, как вор убегал."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Актив (made him, let us, saw them) — без to. Пассив (was made, were made, was heard) — с to. Видел всё — без -ing, застал в процессе — -ing.",
   "items": [
    {
     "q": "The judge made the boys ___ the graffiti off the wall.",
     "opts": [
      {
       "t": "clean",
       "ok": true,
       "why": "После *make* + кто — глагол без to: made the boys *clean*."
      },
      {
       "t": "to clean",
       "why": "В активе после *made* + кто to не ставят: *clean*."
      },
      {
       "t": "cleaning",
       "why": "После *made* + кто -ing не ставят: *clean*."
      }
     ],
     "retry": {
      "q": "Our teacher let us ___ a film in the last lesson.",
      "opts": [
       {
        "t": "watch",
        "ok": true,
        "why": "После *let* + кто — глагол без to: let us *watch*."
       },
       {
        "t": "to watch",
        "why": "После *let* + кто to не ставят: *watch*."
       },
       {
        "t": "watching",
        "why": "После *let* + кто -ing не ставят: *watch*."
       }
      ]
     }
    },
    {
     "q": "The boys were made ___ the graffiti off the wall.",
     "opts": [
      {
       "t": "to clean",
       "ok": true,
       "why": "В пассиве после *were made* нужен to: *to clean*."
      },
      {
       "t": "clean",
       "why": "В пассиве после *were made* нужен to: were made *to clean*."
      },
      {
       "t": "cleaning",
       "why": "После *were made* -ing не ставят: *to clean*."
      }
     ],
     "retry": {
      "q": "The woman was heard ___ for help, so a neighbour called the police.",
      "opts": [
       {
        "t": "to shout",
        "ok": true,
        "why": "В пассиве после *was heard* нужен to: *to shout*."
       },
       {
        "t": "shout",
        "why": "В пассиве после *was heard* нужен to: was heard *to shout*."
       },
       {
        "t": "shouted",
        "why": "После *was heard* — to + простая форма: *to shout*."
       }
      ]
     }
    },
    {
     "q": "As I walked past the bank, I saw two men ___ by the door. I didn't stop to see what happened next.",
     "opts": [
      {
       "t": "standing",
       "ok": true,
       "why": "Ты застал мужчин в процессе — они стояли, когда ты проходил мимо: *standing*."
      },
      {
       "t": "stand",
       "why": "Простая форма — когда видел всё действие от начала до конца. Здесь ты застал их в процессе: *standing*."
      },
      {
       "t": "to stand",
       "why": "После *saw* + кто to не ставят. Здесь действие в процессе: *standing*."
      }
     ],
     "retry": {
      "q": "I watched the thief ___ the wallet, put it in his pocket and walk away.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "Ты видел всё действие целиком (взял, положил, ушёл) — простая форма: *take*."
       },
       {
        "t": "taking",
        "why": "-ing — когда застал только кусочек. Здесь видел всё до конца: *take*."
       },
       {
        "t": "to take",
        "why": "После *watched* + кто to не ставят: *take*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "*let / make* + кто — без to. *was made*, *was helped* — с to.",
   "items": [
    {
     "q": "My parents won't let me ___ (go) to the concert alone.",
     "answers": [
      "go"
     ],
     "why": "После *let* + кто — глагол без to: *go*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После *let* + кто to не ставят: *go*."
      },
      {
       "a": [
        "going"
       ],
       "why": "После *let* + кто -ing не ставят: *go*."
      }
     ],
     "other": "Нужен глагол без to: go.",
     "retry": {
      "q": "The police officer made the driver ___ (get) out of the car.",
      "answers": [
       "get"
      ],
      "why": "После *make* + кто — глагол без to: *get*.",
      "wrong": [
       {
        "a": [
         "to get"
        ],
        "why": "После *made* + кто to не ставят: *get*."
       },
       {
        "a": [
         "getting"
        ],
        "why": "После *made* + кто -ing не ставят: *get*."
       }
      ],
      "other": "Нужен глагол без to: get."
     }
    },
    {
     "q": "The driver was made ___ (pay) a £100 fine.",
     "answers": [
      "to pay"
     ],
     "why": "В пассиве после *was made* нужен to: *to pay*.",
     "wrong": [
      {
       "a": [
        "pay"
       ],
       "why": "В пассиве после *was made* нужен to: *to pay*."
      },
      {
       "a": [
        "paying"
       ],
       "why": "После *was made* -ing не ставят: *to pay*."
      }
     ],
     "other": "Нужно to + глагол: to pay.",
     "retry": {
      "q": "The children were made ___ (say) sorry to the shop owner.",
      "answers": [
       "to say"
      ],
      "why": "В пассиве после *were made* нужен to: *to say*.",
      "wrong": [
       {
        "a": [
         "say"
        ],
        "why": "В пассиве после *were made* нужен to: *to say*."
       },
       {
        "a": [
         "saying"
        ],
        "why": "После *were made* -ing не ставят: *to say*."
       }
      ],
      "other": "Нужно to + глагол: to say."
     }
    },
    {
     "q": "The old lady was helped ___ (cross) the busy road.",
     "answers": [
      "to cross"
     ],
     "why": "В пассиве после *was helped* нужен to: *to cross*.",
     "wrong": [
      {
       "a": [
        "cross"
       ],
       "why": "В пассиве после *was helped* нужен to: *to cross*."
      },
      {
       "a": [
        "crossing"
       ],
       "why": "После *was helped* -ing не ставят: *to cross*."
      }
     ],
     "other": "Нужно to + глагол: to cross.",
     "retry": {
      "q": "The injured climber was helped ___ (walk) to the car.",
      "answers": [
       "to walk"
      ],
      "why": "В пассиве после *was helped* нужен to: *to walk*.",
      "wrong": [
       {
        "a": [
         "walk"
        ],
        "why": "В пассиве после *was helped* нужен to: *to walk*."
       },
       {
        "a": [
         "walking"
        ],
        "why": "После *was helped* -ing не ставят: *to walk*."
       }
      ],
      "other": "Нужно to + глагол: to walk."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "hint": "Актив: make / let / see / hear + кто — без to. Пассив: was made / was helped — с to.",
   "items": [
    {
     "cols": [
      "Без to",
      "С to"
     ],
     "why": "Актив (*made him, let us, saw her*) — без to. Пассив (*was made, was helped*) — с to.",
     "cards": [
      {
       "t": "made him …",
       "c": 0,
       "why": "Актив: made him *pay* — без to."
      },
      {
       "t": "let us …",
       "c": 0,
       "why": "Актив: let us *go* — без to."
      },
      {
       "t": "saw her …",
       "c": 0,
       "why": "Актив: saw her *leave* — без to."
      },
      {
       "t": "was made …",
       "c": 1,
       "why": "Пассив: was made *to pay* — с to."
      },
      {
       "t": "was helped …",
       "c": 1,
       "why": "Пассив: was helped *to stand* up — с to."
      },
      {
       "t": "were made …",
       "c": 1,
       "why": "Пассив: were made *to wait* — с to."
      }
     ],
     "retry": {
      "cols": [
       "Без to",
       "С to"
      ],
      "why": "Актив (*makes me, let them, heard them*) — без to. Пассив (*is made, were helped*) — с to.",
      "cards": [
       {
        "t": "makes me …",
        "c": 0,
        "why": "Актив: makes me *laugh* — без to."
       },
       {
        "t": "let them …",
        "c": 0,
        "why": "Актив: let them *play* — без to."
       },
       {
        "t": "heard them …",
        "c": 0,
        "why": "Актив: heard them *come* in — без to."
       },
       {
        "t": "is made …",
        "c": 1,
        "why": "Пассив: is made *to wear* a uniform — с to."
       },
       {
        "t": "were helped …",
        "c": 1,
        "why": "Пассив: were helped *to find* the way — с to."
       },
       {
        "t": "are made …",
        "c": 1,
        "why": "Пассив: are made *to stay* late — с to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в пассив",
   "hint": "made him do → he was made to do. saw him do → he was seen to do. А -ing остаётся: saw him running → he was seen running.",
   "items": [
    {
     "src": "The police made him empty his pockets.",
     "task": "В пассив: He was …",
     "answers": [
      "He was made to empty his pockets."
     ],
     "why": "В пассиве появляется to: was made *to empty*.",
     "wrong": [
      {
       "a": [
        "He was made empty his pockets."
       ],
       "why": "В пассиве после *was made* нужен to: *to empty*."
      },
      {
       "a": [
        "He was made emptying his pockets."
       ],
       "why": "После *was made* -ing не ставят: *to empty*."
      }
     ],
     "other": "Схема: He was made to + глагол …",
     "retry": {
      "src": "The teacher made us stay after school.",
      "task": "В пассив: We were …",
      "answers": [
       "We were made to stay after school."
      ],
      "why": "В пассиве появляется to: were made *to stay*.",
      "wrong": [
       {
        "a": [
         "We were made stay after school."
        ],
        "why": "В пассиве после *were made* нужен to: *to stay*."
       },
       {
        "a": [
         "We were made staying after school."
        ],
        "why": "После *were made* -ing не ставят: *to stay*."
       }
      ],
      "other": "Схема: We were made to + глагол …"
     }
    },
    {
     "src": "Someone saw the thief climb through the window.",
     "task": "В пассив: The thief was …",
     "answers": [
      "The thief was seen to climb through the window."
     ],
     "why": "В пассиве появляется to: was seen *to climb*.",
     "wrong": [
      {
       "a": [
        "The thief was seen climb through the window."
       ],
       "why": "В пассиве после *was seen* нужен to: *to climb*."
      }
     ],
     "other": "Схема: The thief was seen to + глагол …",
     "retry": {
      "src": "Neighbours heard the man shout at his dog.",
      "task": "В пассив: The man was …",
      "answers": [
       "The man was heard to shout at his dog."
      ],
      "why": "В пассиве появляется to: was heard *to shout*.",
      "wrong": [
       {
        "a": [
         "The man was heard shout at his dog."
        ],
        "why": "В пассиве после *was heard* нужен to: *to shout*."
       }
      ],
      "other": "Схема: The man was heard to + глагол …"
     }
    },
    {
     "src": "A neighbour saw the boys running away.",
     "task": "В пассив: The boys were …",
     "answers": [
      "The boys were seen running away."
     ],
     "why": "-ing в пассиве не меняется: were seen *running*.",
     "wrong": [
      {
       "a": [
        "The boys were seen run away."
       ],
       "why": "В активе было -ing — в пассиве -ing остаётся: seen *running*."
      },
      {
       "a": [
        "The boys were seen to run away."
       ],
       "why": "В активе было -ing (видели в процессе) — в пассиве -ing остаётся: seen *running*."
      }
     ],
     "other": "Схема: The boys were seen + V-ing …",
     "retry": {
      "src": "Someone heard the dog barking all night.",
      "task": "В пассив: The dog was …",
      "answers": [
       "The dog was heard barking all night."
      ],
      "why": "-ing в пассиве не меняется: was heard *barking*.",
      "wrong": [
       {
        "a": [
         "The dog was heard bark all night."
        ],
        "why": "В активе было -ing — в пассиве -ing остаётся: heard *barking*."
       },
       {
        "a": [
         "The dog was heard to bark all night."
        ],
        "why": "В активе было -ing (слышали в процессе) — в пассиве -ing остаётся: heard *barking*."
       }
      ],
      "other": "Схема: The dog was heard + V-ing …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свидетель",
   "hint": "Видел всё действие — простая форма; застал в процессе — -ing. *let* + кто — без to. Пассив *was made* — с to.",
   "items": [
    {
     "names": [
      "Officer Hill",
      "Chloe"
     ],
     "scene": "Хлоя видела, как украли велосипед соседа. Полицейский расспрашивает её.",
     "lines": [
      {
       "who": 0,
       "t": "What did you see, Chloe?"
      },
      {
       "who": 1,
       "t": "I saw a man ___ the lock on my neighbour's bike and ride away on it.",
       "opts": [
        {
         "t": "break",
         "ok": true,
         "why": "Ты видела всё действие целиком (сломал и уехал) — простая форма: *break*."
        },
        {
         "t": "breaking",
         "why": "-ing — если застала кусочек. Здесь видела всё до конца: *break*."
        },
        {
         "t": "to break",
         "why": "После *saw* + кто to не ставят: *break*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did anyone try to stop him?"
      },
      {
       "who": 1,
       "t": "No. But I heard a dog ___, so I looked out. It was still barking when he rode off.",
       "opts": [
        {
         "t": "barking",
         "ok": true,
         "why": "Лай ещё продолжался — ты слышала его в процессе: *barking*."
        },
        {
         "t": "to bark",
         "why": "После *heard* + кто to не ставят: *barking*."
        },
        {
         "t": "barked",
         "why": "После *heard* + кто — не прошедшее время: *barking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you. Will you let us ___ you again if we need more information?",
       "opts": [
        {
         "t": "call",
         "ok": true,
         "why": "После *let* + кто — глагол без to: *call*."
        },
        {
         "t": "to call",
         "why": "После *let* + кто to не ставят: *call*."
        },
        {
         "t": "calling",
         "why": "После *let* + кто -ing не ставят: *call*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. I hope he'll be made ___ the bike back!",
       "opts": [
        {
         "t": "to give",
         "ok": true,
         "why": "Пассив *be made* — с to: *to give*."
        },
        {
         "t": "give",
         "why": "В пассиве после *be made* нужен to: *to give*."
        },
        {
         "t": "giving",
         "why": "После *be made* -ing не ставят: *to give*."
        }
       ]
      }
     ],
     "why": "Видела всё целиком — простая форма; застала в процессе — -ing; *let* + кто — без to; *be made* — с to.",
     "retry": {
      "names": [
       "Grandpa",
       "Ben"
      ],
      "scene": "Бен рассказывает дедушке, как прошёл день в школе.",
      "lines": [
       {
        "who": 0,
        "t": "How was school, Ben?"
       },
       {
        "who": 1,
        "t": "Terrible! Mr Lee made us ___ the whole test again.",
        "opts": [
         {
          "t": "write",
          "ok": true,
          "why": "После *make* + кто — глагол без to: *write*."
         },
         {
          "t": "to write",
          "why": "После *made* + кто to не ставят: *write*."
         },
         {
          "t": "writing",
          "why": "После *made* + кто -ing не ставят: *write*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Why?"
       },
       {
        "who": 1,
        "t": "Two boys cheated, and they were made ___ to the head teacher.",
        "opts": [
         {
          "t": "to go",
          "ok": true,
          "why": "В пассиве после *were made* нужен to: *to go*."
         },
         {
          "t": "go",
          "why": "В пассиве после *were made* нужен to: *to go*."
         },
         {
          "t": "going",
          "why": "После *were made* -ing не ставят: *to go*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did he at least let you ___ early?",
        "opts": [
         {
          "t": "leave",
          "ok": true,
          "why": "После *let* + кто — глагол без to: *leave*."
         },
         {
          "t": "to leave",
          "why": "После *let* + кто to не ставят: *leave*."
         },
         {
          "t": "leaving",
          "why": "После *let* + кто -ing не ставят: *leave*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No. But on the way home I saw a cat ___ up a tree and get stuck!",
        "opts": [
         {
          "t": "climb",
          "ok": true,
          "why": "Ты видел всё целиком (залезла и застряла) — простая форма: *climb*."
         },
         {
          "t": "climbing",
          "why": "-ing — если застал кусочек. Здесь видел всё до конца: *climb*."
         },
         {
          "t": "to climb",
          "why": "После *saw* + кто to не ставят: *climb*."
         }
        ]
       }
      ],
      "why": "*make / let* + кто — без to; пассив *were made* — с to; видел всё действие — простая форма."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы без to",
   "hint": "Ищи глагол сразу после make / let / see / hear / watch / feel + кто. После was made глагол с to — его не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы без to после make, let, see, hear, watch или feel + кто.",
     "text": "Last night I heard someone knock at the door. Dad didn't let me open it. Through the window we saw a man put a parcel on the step. It was the postman! He was made to work late.",
     "ok": [
      5,
      13,
      22
     ],
     "notes": {
      "36": "was made *to work* — пассив, с to, не отмечаем."
     },
     "why": "Без to: heard someone *knock*, let me *open*, saw a man *put*. А *to work* — пассив was made, с to.",
     "retry": {
      "task": "Нажми на все глаголы без to после make, let, see, hear, watch или feel + кто.",
      "text": "At the zoo, Mia watched a keeper feed the lions. The keeper let her throw a piece of meat. Then she felt something touch her shoulder. It was a parrot! It was made to go back to its cage.",
      "ok": [
       7,
       14,
       23
      ],
      "notes": {
       "34": "was made *to go* — пассив, с to, не отмечаем."
      },
      "why": "Без to: watched a keeper *feed*, let her *throw*, felt something *touch*. А *to go* — пассив was made, с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Актив: made us / lets me + глагол без to. Пассив: was made / were made + to.",
   "items": [
    {
     "s": "The teacher made us staying after the lesson.",
     "bad": 4,
     "fix": [
      "stay"
     ],
     "why": "После *make* + кто — глагол без to: made us *stay*.",
     "wrong": [
      {
       "a": [
        "to stay"
       ],
       "why": "После *made* + кто to не ставят: *stay*."
      }
     ],
     "pick": {
      "2": "*made* стоит правильно — ошибка в глаголе после «нас».",
      "7": "*lesson* стоит правильно."
     },
     "retry": {
      "s": "Dad never lets me riding my bike on the main road.",
      "bad": 4,
      "fix": [
       "ride"
      ],
      "why": "После *let* + кто — глагол без to: lets me *ride*.",
      "wrong": [
       {
        "a": [
         "to ride"
        ],
        "why": "После *let* + кто to не ставят: *ride*."
       }
      ],
      "pick": {
       "2": "*lets* стоит правильно — ошибка в глаголе после «меня».",
       "10": "*road* стоит правильно."
      }
     }
    },
    {
     "s": "He was made apologise to the shop owner.",
     "bad": 3,
     "fix": [
      "to apologise",
      "to apologize"
     ],
     "why": "В пассиве после *was made* нужен to: *to apologise*.",
     "wrong": [
      {
       "a": [
        "apologising",
        "apologizing"
       ],
       "why": "После *was made* -ing не ставят: *to apologise*."
      }
     ],
     "pick": {
      "2": "*made* стоит правильно — ошибка в глаголе после него.",
      "7": "*owner* стоит правильно."
     },
     "retry": {
      "s": "We were made wait outside for an hour.",
      "bad": 3,
      "fix": [
       "to wait"
      ],
      "why": "В пассиве после *were made* нужен to: *to wait*.",
      "wrong": [
       {
        "a": [
         "waiting"
        ],
        "why": "После *were made* -ing не ставят: *to wait*."
       }
      ],
      "pick": {
       "2": "*made* стоит правильно — ошибка в глаголе после него.",
       "7": "*hour* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Актив — без to, пассив — с to. -ing после see / hear — в процессе, и в пассиве оно не меняется.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Актив: *made / let / saw* + кто + глагол без to. Пассив: *was made / seen* + to. -ing в пассиве не меняется.",
     "rows": [
      {
       "s": "The film made me cry.",
       "ok": true,
       "why": "*made* + кто + глагол без to — верно.",
       "brief": "Верно."
      },
      {
       "s": "My parents let me to stay up late.",
       "ok": false,
       "why": "После *let* + кто to не ставят: let me *stay* up.",
       "brief": "Нужно let me stay."
      },
      {
       "s": "He was made to pay for the window.",
       "ok": true,
       "why": "Пассив *was made* + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "I saw her crossing the road as I drove past.",
       "ok": true,
       "why": "Застал в процессе — -ing, верно.",
       "brief": "Верно."
      },
      {
       "s": "The boy was seen steal a phone.",
       "ok": false,
       "why": "В пассиве после *was seen* нужен to: was seen *to steal*.",
       "brief": "Нужно seen to steal."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Актив: *let / made / heard* + кто + глагол без to. Пассив: *were made* + to. -ing в пассиве не меняется.",
      "rows": [
       {
        "s": "The teacher let us leave early.",
        "ok": true,
        "why": "*let* + кто + глагол без to — верно.",
        "brief": "Верно."
       },
       {
        "s": "She made him to clean the kitchen.",
        "ok": false,
        "why": "После *made* + кто to не ставят: made him *clean*.",
        "brief": "Нужно made him clean."
       },
       {
        "s": "The thief was seen running away.",
        "ok": true,
        "why": "-ing в пассиве остаётся — верно.",
        "brief": "Верно."
       },
       {
        "s": "They were made apologise.",
        "ok": false,
        "why": "В пассиве после *were made* нужен to: were made *to apologise*.",
        "brief": "Нужно made to apologise."
       },
       {
        "s": "I heard the baby crying all night.",
        "ok": true,
        "why": "Слышал в процессе — -ing, верно.",
        "brief": "Верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Какая из фраз — пассив? В пассиве нужен to.",
   "items": [
    {
     "q": "В четырёх фразах глагол дальше идёт без to. В одной — с to. Найди её.",
     "why": "*was made* — пассив: He was made *to* wait. Остальные — актив, без to.",
     "cards": [
      {
       "t": "He was made …",
       "ok": true,
       "why": "Лишнее: пассив — was made *to* wait."
      },
      {
       "t": "She made him …",
       "why": "Подходит: made him wait — без to."
      },
      {
       "t": "They let us …",
       "why": "Подходит: let us wait — без to."
      },
      {
       "t": "We saw them …",
       "why": "Подходит: saw them wait — без to."
      },
      {
       "t": "I heard her …",
       "why": "Подходит: heard her laugh — без to."
      }
     ],
     "retry": {
      "q": "В четырёх фразах глагол дальше идёт без to. В одной — с to. Найди её.",
      "why": "*were helped* — пассив: We were helped *to* find it. Остальные — актив, без to.",
      "cards": [
       {
        "t": "We were helped …",
        "ok": true,
        "why": "Лишнее: пассив — were helped *to* find it."
       },
       {
        "t": "Dad lets me …",
        "why": "Подходит: lets me go — без to."
       },
       {
        "t": "I felt the floor …",
        "why": "Подходит: felt the floor shake — без to."
       },
       {
        "t": "Mum made me …",
        "why": "Подходит: made me tidy up — без to."
       },
       {
        "t": "They watched him …",
        "why": "Подходит: watched him jump — без to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Актив — без to; пассив — с to; -ing в пассиве остаётся.",
   "items": [
    {
     "ru": "Учитель заставил нас переписать тест.",
     "words": [
      "The",
      "teacher",
      "made",
      "us",
      "rewrite",
      "the",
      "test"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *made* + кто to не ставят: made us *rewrite*."
     },
     "answer": "The teacher made us rewrite the test.",
     "why": "*made* + кто + глагол без to: made us *rewrite*.",
     "other": "Начни с The teacher made us …",
     "retry": {
      "ru": "Родители разрешили мне пойти на вечеринку.",
      "words": [
       "My",
       "parents",
       "let",
       "me",
       "go",
       "to",
       "the",
       "party"
      ],
      "extra": [
       "going"
      ],
      "extraWhy": {
       "going": "После *let* + кто -ing не ставят: let me *go*."
      },
      "answer": "My parents let me go to the party.",
      "why": "*let* + кто + глагол без to: let me *go*.",
      "other": "Начни с My parents let me …"
     }
    },
    {
     "ru": "Его заставили заплатить штраф.",
     "words": [
      "He",
      "was",
      "made",
      "to",
      "pay",
      "a",
      "fine"
     ],
     "extra": [
      "paying"
     ],
     "extraWhy": {
      "paying": "После *was made* -ing не ставят: *to pay*."
     },
     "answer": "He was made to pay a fine.",
     "why": "Пассив *was made* + to: was made *to pay*.",
     "other": "Начни с He was made …",
     "retry": {
      "ru": "Видели, как вор убегал.",
      "words": [
       "The",
       "thief",
       "was",
       "seen",
       "running",
       "away"
      ],
      "extra": [
       "run"
      ],
      "extraWhy": {
       "run": "Видели в процессе — -ing, и в пассиве оно остаётся: seen *running*."
      },
      "answer": "The thief was seen running away.",
      "why": "-ing в пассиве остаётся: was seen *running*.",
      "other": "Начни с The thief was seen …"
     }
    }
   ]
  }
 ]
};
