/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-make-let-see-hear",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "made me laugh, was made to wait; saw him cross / crossing",
 "memo": {
  "rule": "После *make, let, see, hear, feel, watch* + кого — глагол {r:без to}: made {g:me} {b:laugh}. В пассиве to появляется: I was made {b:to wait}. Целое действие — V, кусочек действия — V-ing.",
  "table": {
   "title": "Кто + make / let / see… + кого + V",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*заставить*",
     "{p:make} + кого + {b:V}",
     "Mum {p:made} {g:me} {b:tidy} my room.\nМама заставила меня убрать комнату."
    ],
    [
     "*разрешить*",
     "{p:let} + кого + {b:V}",
     "Dad {p:let} {g:me} {b:go} to the concert.\nПапа отпустил меня на концерт."
    ],
    [
     "*видеть, слышать, чувствовать*",
     "{p:see, hear, feel, watch} + кого + {b:V}",
     "I {p:heard} {g:Amy} {b:open} the door.\nЯ слышал, как Эми открыла дверь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Целиком или кусочек?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:V} — всё действие\nот начала до конца",
      "I saw him {b:cross} the road.\nЯ видел, как он перешёл дорогу."
     ],
     [
      "{o:V-ing} — в процессе,\nувидел кусочек",
      "I saw him {o:crossing} the road.\nЯ видел, как он переходил дорогу."
     ]
    ]
   },
   {
    "title": "В пассиве",
    "head": [
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "They {p:made} us {b:wait}.\nНас заставили ждать.",
      "We {p:were made} {b:to wait}.\n+ to"
     ],
     [
      "They {p:saw} her {b:leave}.\nВидели, как она ушла.",
      "She {p:was seen} {b:to leave}.\n+ to"
     ],
     [
      "We {p:heard} her {o:crying}.\nМы слышали, как она плакала.",
      "She {p:was heard} {o:crying}.\n-ing не меняется"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum made me to tidy my room.",
    "good": "Mum made me tidy my room.",
    "why": "После make + кого — глагол без to."
   },
   {
    "bad": "Dad let me to go to the concert.",
    "good": "Dad let me go to the concert.",
    "why": "После let + кого — глагол без to."
   },
   {
    "bad": "We were made wait for an hour.",
    "good": "We were made to wait for an hour.",
    "why": "В пассиве после made нужен to."
   }
  ],
  "remember": "Активный залог — {r:без to}: made us {b:wait}. Пассив — {g:с to}: we were made {b:to wait}.",
  "note": "*let* в пассиве не используют: вместо него *was allowed to* — I was allowed to go.",
  "examples": [
   {
    "en": "The film made us laugh.",
    "ru": "Фильм нас рассмешил."
   },
   {
    "en": "My parents let me spend my pocket money as I like.",
    "ru": "Родители разрешают мне тратить карманные деньги как хочу."
   },
   {
    "en": "I felt someone touch my shoulder.",
    "ru": "Я почувствовал, как кто-то тронул меня за плечо."
   },
   {
    "en": "We watched the children playing in the park.",
    "ru": "Мы смотрели, как дети играют в парке."
   },
   {
    "en": "Tom was made to pay for the broken vase.",
    "ru": "Тома заставили заплатить за разбитую вазу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "make / let + кого + глагол без to. В пассиве: was made + *to* + глагол.",
   "items": [
    {
     "q": "Mum made me ___ my room before I went out.",
     "opts": [
      {
       "t": "tidy",
       "ok": true,
       "why": "make + кого + глагол без to: made me *tidy*."
      },
      {
       "t": "to tidy",
       "why": "После make + кого to не ставят: made me *tidy*."
      },
      {
       "t": "tidying",
       "why": "После make + кого -ing не ставят: made me *tidy*."
      }
     ],
     "retry": {
      "q": "The film was so funny that it made us ___.",
      "opts": [
       {
        "t": "laugh",
        "ok": true,
        "why": "make + кого + глагол без to: made us *laugh*."
       },
       {
        "t": "to laugh",
        "why": "После make + кого to не ставят: made us *laugh*."
       },
       {
        "t": "laughing",
        "why": "После make + кого -ing не ставят: made us *laugh*."
       }
      ]
     }
    },
    {
     "q": "Dad let me ___ to the concert with my friends.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "let + кого + глагол без to: let me *go*."
      },
      {
       "t": "to go",
       "why": "После let + кого to не ставят: let me *go*."
      },
      {
       "t": "going",
       "why": "После let + кого -ing не ставят: let me *go*."
      }
     ],
     "retry": {
      "q": "Will your parents let you ___ a part-time job?",
      "opts": [
       {
        "t": "get",
        "ok": true,
        "why": "let + кого + глагол без to: let you *get*."
       },
       {
        "t": "to get",
        "why": "После let + кого to не ставят: let you *get*."
       },
       {
        "t": "getting",
        "why": "После let + кого -ing не ставят: let you *get*."
       }
      ]
     }
    },
    {
     "q": "We were made ___ for an hour at the checkout.",
     "opts": [
      {
       "t": "to wait",
       "ok": true,
       "why": "Пассив: were made + *to* + глагол: were made *to wait*."
      },
      {
       "t": "wait",
       "why": "В пассиве после made нужен to: were made *to wait*."
      },
      {
       "t": "waiting",
       "why": "После made в пассиве — to + глагол: *to wait*."
      }
     ],
     "retry": {
      "q": "Jo was made ___ aloud to Aunt March every day.",
      "opts": [
       {
        "t": "to read",
        "ok": true,
        "why": "Пассив: was made + *to* + глагол: was made *to read*."
       },
       {
        "t": "read",
        "why": "В пассиве после made нужен to: was made *to read*."
       },
       {
        "t": "reading",
        "why": "После made в пассиве — to + глагол: *to read*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "Актив: make / let + кого + V (без to). Пассив: was made + *to* V. После see / hear в пассиве -ing остаётся -ing.",
   "items": [
    {
     "q": "The shop assistant made us ___ (show) our bags.",
     "answers": [
      "show"
     ],
     "why": "make + кого + глагол без to: made us *show*.",
     "wrong": [
      {
       "a": [
        "to show"
       ],
       "why": "После make + кого to не ставят: *show*."
      },
      {
       "a": [
        "showing"
       ],
       "why": "После make + кого -ing не ставят: *show*."
      }
     ],
     "other": "Нужен глагол без to.",
     "retry": {
      "q": "Our teacher made us ___ (switch) off our phones.",
      "answers": [
       "switch"
      ],
      "why": "make + кого + глагол без to: made us *switch* off.",
      "wrong": [
       {
        "a": [
         "to switch"
        ],
        "why": "После make + кого to не ставят: *switch*."
       },
       {
        "a": [
         "switching"
        ],
        "why": "После make + кого -ing не ставят: *switch*."
       }
      ],
      "other": "Нужен глагол без to."
     }
    },
    {
     "q": "My parents let me ___ (spend) my pocket money as I like.",
     "answers": [
      "spend"
     ],
     "why": "let + кого + глагол без to: let me *spend*.",
     "wrong": [
      {
       "a": [
        "to spend"
       ],
       "why": "После let + кого to не ставят: *spend*."
      },
      {
       "a": [
        "spending"
       ],
       "why": "После let + кого -ing не ставят: *spend*."
      }
     ],
     "other": "Нужен глагол без to.",
     "retry": {
      "q": "Aunt March didn't let Jo ___ (go) out in the evenings.",
      "answers": [
       "go"
      ],
      "why": "let + кого + глагол без to: let Jo *go*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После let + кого to не ставят: *go*."
       },
       {
        "a": [
         "going"
        ],
        "why": "После let + кого -ing не ставят: *go*."
       }
      ],
      "other": "Нужен глагол без to."
     }
    },
    {
     "q": "Tom was made ___ (pay) for the broken vase.",
     "answers": [
      "to pay"
     ],
     "why": "Пассив: was made + *to* + глагол: *to pay*.",
     "wrong": [
      {
       "a": [
        "pay"
       ],
       "why": "В пассиве после made нужен to: *to pay*."
      },
      {
       "a": [
        "paying"
       ],
       "why": "После was made — to + глагол: *to pay*."
      }
     ],
     "other": "Нужно to + глагол.",
     "retry": {
      "q": "The children were made ___ (stay) after school.",
      "answers": [
       "to stay"
      ],
      "why": "Пассив: were made + *to* + глагол: *to stay*.",
      "wrong": [
       {
        "a": [
         "stay"
        ],
        "why": "В пассиве после made нужен to: *to stay*."
       },
       {
        "a": [
         "staying"
        ],
        "why": "После were made — to + глагол: *to stay*."
       }
      ],
      "other": "Нужно to + глагол."
     }
    },
    {
     "q": "The baby next door was heard ___ (cry) all night long.",
     "answers": [
      "crying"
     ],
     "why": "Плакал всю ночь — процесс: -ing. В пассиве -ing не меняется: was heard *crying*.",
     "wrong": [
      {
       "a": [
        "to cry"
       ],
       "why": "*all night long* — долгий процесс, нужно -ing. В пассиве оно не меняется: *crying*."
      },
      {
       "a": [
        "cry"
       ],
       "why": "В пассиве просто V не ставят. Здесь процесс: *crying*."
      }
     ],
     "other": "Нужна форма -ing.",
     "retry": {
      "q": "The kids were seen ___ (play) football in the street for hours.",
      "answers": [
       "playing"
      ],
      "why": "Играли часами — процесс: -ing. В пассиве -ing не меняется: were seen *playing*.",
      "wrong": [
       {
        "a": [
         "to play"
        ],
        "why": "*for hours* — долгий процесс, нужно -ing. В пассиве оно не меняется: *playing*."
       },
       {
        "a": [
         "play"
        ],
        "why": "В пассиве просто V не ставят. Здесь процесс: *playing*."
       }
      ],
      "other": "Нужна форма -ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой в пассив",
   "hint": "made / saw + кого + V → was made / was seen + *to* V. heard / saw + кого + V-ing → was heard / seen + V-ing.",
   "items": [
    {
     "src": "The shop assistant made us wait for ages.",
     "task": "Начни так: We were …",
     "answers": [
      "We were made to wait for ages."
     ],
     "why": "В пассиве после made появляется to: were made *to wait*.",
     "wrong": [
      {
       "a": [
        "We were made wait for ages."
       ],
       "why": "В пассиве нужен to: were made *to wait*."
      },
      {
       "a": [
        "We were made waiting for ages."
       ],
       "why": "После made в пассиве — to + глагол: *to wait*."
      }
     ],
     "other": "Схема: We were made to + глагол …",
     "retry": {
      "src": "The teacher made Tom rewrite his essay.",
      "task": "Начни так: Tom was …",
      "answers": [
       "Tom was made to rewrite his essay."
      ],
      "why": "В пассиве после made появляется to: was made *to rewrite*.",
      "wrong": [
       {
        "a": [
         "Tom was made rewrite his essay."
        ],
        "why": "В пассиве нужен to: was made *to rewrite*."
       },
       {
        "a": [
         "Tom was made rewriting his essay."
        ],
        "why": "После made в пассиве — to + глагол: *to rewrite*."
       }
      ],
      "other": "Схема: Tom was made to + глагол …"
     }
    },
    {
     "src": "Someone saw him leave the shop without paying.",
     "task": "Начни так: He was …",
     "answers": [
      "He was seen to leave the shop without paying."
     ],
     "why": "В пассиве после seen + V появляется to: was seen *to leave*.",
     "wrong": [
      {
       "a": [
        "He was seen leave the shop without paying."
       ],
       "why": "В пассиве нужен to: was seen *to leave*."
      }
     ],
     "other": "Схема: He was seen to + глагол …",
     "retry": {
      "src": "People saw her get into a taxi.",
      "task": "Начни так: She was …",
      "answers": [
       "She was seen to get into a taxi."
      ],
      "why": "В пассиве после seen + V появляется to: was seen *to get*.",
      "wrong": [
       {
        "a": [
         "She was seen get into a taxi."
        ],
        "why": "В пассиве нужен to: was seen *to get*."
       }
      ],
      "other": "Схема: She was seen to + глагол …"
     }
    },
    {
     "src": "We heard her singing in the shower.",
     "task": "Начни так: She was …",
     "answers": [
      "She was heard singing in the shower."
     ],
     "why": "-ing в пассиве не меняется: was heard *singing*.",
     "wrong": [
      {
       "a": [
        "She was heard to sing in the shower.",
        "She was heard to singing in the shower."
       ],
       "why": "Было *singing* — так и остаётся: was heard *singing*. to появляется только вместо простого V."
      }
     ],
     "other": "Схема: She was heard + V-ing …",
     "retry": {
      "src": "The neighbours heard the dog barking all night.",
      "task": "Начни так: The dog was …",
      "answers": [
       "The dog was heard barking all night."
      ],
      "why": "-ing в пассиве не меняется: was heard *barking*.",
      "wrong": [
       {
        "a": [
         "The dog was heard to bark all night.",
         "The dog was heard to barking all night."
        ],
        "why": "Было *barking* — так и остаётся: was heard *barking*. to появляется только вместо простого V."
       }
      ],
      "other": "Схема: The dog was heard + V-ing …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Целиком или в процессе?",
   "hint": "V — видел или слышал всё действие от начала до конца. V-ing — застал кусочек, действие шло.",
   "items": [
    {
     "cols": [
      "Всё действие целиком",
      "Кусочек, в процессе"
     ],
     "why": "После see, hear, watch, feel: V — действие целиком, V-ing — в процессе.",
     "cards": [
      {
       "t": "I saw her cross the road.",
       "c": 0,
       "why": "*cross* — видел, как перешла: от начала до конца."
      },
      {
       "t": "I saw her crossing the road.",
       "c": 1,
       "why": "*crossing* — видел, как переходила: застал кусочек."
      },
      {
       "t": "We heard him sing the whole song.",
       "c": 0,
       "why": "*sing the whole song* — спел всю песню, мы слышали целиком."
      },
      {
       "t": "We heard him singing as we passed his room.",
       "c": 1,
       "why": "*singing* — пел, когда мы проходили мимо: кусочек."
      },
      {
       "t": "I watched Jo open her present.",
       "c": 0,
       "why": "*open* — открыла подарок, я видел всё."
      },
      {
       "t": "I watched the kids playing in the park.",
       "c": 1,
       "why": "*playing* — играли, я смотрел какое-то время: процесс."
      }
     ],
     "retry": {
      "cols": [
       "Всё действие целиком",
       "Кусочек, в процессе"
      ],
      "why": "После see, hear, watch, feel: V — действие целиком, V-ing — в процессе.",
      "cards": [
       {
        "t": "I heard Meg play the piece from start to finish.",
        "c": 0,
        "why": "*play … from start to finish* — от начала до конца."
       },
       {
        "t": "I heard Meg playing the piano when I came in.",
        "c": 1,
        "why": "*playing* — играла, когда я вошёл: кусочек."
       },
       {
        "t": "We saw the man get into a taxi.",
        "c": 0,
        "why": "*get into* — сел в такси, видели всё."
       },
       {
        "t": "We saw people queuing outside the shop.",
        "c": 1,
        "why": "*queuing* — стояли в очереди: процесс."
       },
       {
        "t": "She felt something touch her arm.",
        "c": 0,
        "why": "*touch* — одно короткое касание целиком."
       },
       {
        "t": "She felt the rain falling on her face.",
        "c": 1,
        "why": "*falling* — дождь шёл и шёл: процесс."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Можно мне…?",
   "hint": "make / let + кого + V без to. В пассиве — was made *to* V.",
   "items": [
    {
     "names": [
      "Meg",
      "Dad"
     ],
     "scene": "Мег отпрашивается у папы в торговый центр.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, will you let me ___ to the shopping centre with Kate?",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "let + кого + глагол без to: let me *go*."
        },
        {
         "t": "to go",
         "why": "После let + кого to не ставят: let me *go*."
        },
        {
         "t": "going",
         "why": "После let + кого -ing не ставят: let me *go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Only if you're back by six. Last time you made us ___ for two hours!",
       "opts": [
        {
         "t": "wait",
         "ok": true,
         "why": "make + кого + глагол без to: made us *wait*."
        },
        {
         "t": "to wait",
         "why": "После make + кого to не ставят: made us *wait*."
        },
        {
         "t": "waiting",
         "why": "После make + кого -ing не ставят: made us *wait*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sorry! That was because we were made ___ in a long queue.",
       "opts": [
        {
         "t": "to stand",
         "ok": true,
         "why": "Пассив: were made + *to* + глагол: *to stand*."
        },
        {
         "t": "stand",
         "why": "В пассиве после made нужен to: *to stand*."
        },
        {
         "t": "standing",
         "why": "После were made — to + глагол: *to stand*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And don't make me ___ you ten times to ask where you are!",
       "opts": [
        {
         "t": "call",
         "ok": true,
         "why": "make + кого + глагол без to: make me *call*."
        },
        {
         "t": "to call",
         "why": "После make + кого to не ставят: make me *call*."
        },
        {
         "t": "calling",
         "why": "После make + кого -ing не ставят: make me *call*."
        }
       ]
      }
     ],
     "why": "let / make + кого + V (без to). Пассив: were made + to V.",
     "retry": {
      "names": [
       "Sam",
       "Mum"
      ],
      "scene": "Сэм пришёл из школы расстроенный.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, Mr Hill made me ___ my whole essay again!",
        "opts": [
         {
          "t": "write",
          "ok": true,
          "why": "make + кого + глагол без to: made me *write*."
         },
         {
          "t": "to write",
          "why": "После make + кого to не ставят: made me *write*."
         },
         {
          "t": "writing",
          "why": "После make + кого -ing не ставят: made me *write*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! Were you made ___ it during the break?",
        "opts": [
         {
          "t": "to do",
          "ok": true,
          "why": "Пассив: were made + *to* + глагол: *to do*."
         },
         {
          "t": "do",
          "why": "В пассиве после made нужен to: *to do*."
         },
         {
          "t": "doing",
          "why": "После were made — to + глагол: *to do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes. And he didn't let us ___ outside.",
        "opts": [
         {
          "t": "go",
          "ok": true,
          "why": "let + кого + глагол без to: let us *go*."
         },
         {
          "t": "to go",
          "why": "После let + кого to не ставят: let us *go*."
         },
         {
          "t": "going",
          "why": "После let + кого -ing не ставят: let us *go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well, I heard you ___ about that essay all week. Maybe it's a lesson!",
        "opts": [
         {
          "t": "complaining",
          "ok": true,
          "why": "Жаловался всю неделю — процесс: heard you *complaining*."
         },
         {
          "t": "to complain",
          "why": "После hear + кого в активе to не ставят. Здесь процесс: *complaining*."
         },
         {
          "t": "complained",
          "why": "После hear + кого — V или V-ing. Всю неделю — процесс: *complaining*."
         }
        ]
       }
      ],
      "why": "make / let + кого + V (без to). Пассив: was made + to V. Долгий процесс после hear — V-ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы без to",
   "hint": "Ищи глагол после make / let / see / hear + кого. После want to, decide to — глагол с to, его не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят без to после make, let, see, hear + кого.",
     "text": "When Jo was young, Aunt March made her read aloud every day. Jo wanted to leave, but her aunt never let her go out early. Once Jo heard her aunt say that she was lazy, and Meg saw Jo cry in her room.",
     "ok": [
      8,
      22,
      30,
      39
     ],
     "notes": {
      "15": "wanted *to leave* — после want глагол с to.",
      "9": "aloud — «вслух», это не глагол."
     },
     "why": "made her *read*, let her *go*, heard her aunt *say*, saw Jo *cry* — без to. А *to leave* — после want, с to.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят без to после make, let, see, hear + кого.",
      "text": "On Saturday Mum let Tom stay up late. Then she made him wash the dishes. Tom decided to call Sam, and Dad heard him laugh on the phone. Later Mum saw Tom fall asleep on the sofa.",
      "ok": [
       5,
       12,
       24,
       32
      ],
      "notes": {
       "18": "decided *to call* — после decide глагол с to.",
       "33": "asleep — «спящий», это не глагол."
      },
      "why": "let Tom *stay*, made him *wash*, heard him *laugh*, saw Tom *fall* — без to. А *to call* — после decide, с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Актив: make / let + кого + V. Пассив: was made / seen + *to* V.",
   "items": [
    {
     "s": "Mum made me cleaning the kitchen.",
     "bad": 3,
     "fix": [
      "clean"
     ],
     "why": "make + кого + глагол без to: made me *clean*.",
     "wrong": [
      {
       "a": [
        "to clean"
       ],
       "why": "После make + кого to не ставят: *clean*."
      }
     ],
     "pick": {
      "1": "*made* стоит правильно — ошибка в глаголе.",
      "2": "*me* стоит правильно: make + кого."
     },
     "retry": {
      "s": "That sad film made everyone crying.",
      "bad": 5,
      "fix": [
       "cry"
      ],
      "why": "make + кого + глагол без to: made everyone *cry*.",
      "wrong": [
       {
        "a": [
         "to cry"
        ],
        "why": "После make + кого to не ставят: *cry*."
       }
      ],
      "pick": {
       "3": "*made* стоит правильно — ошибка в глаголе.",
       "4": "*everyone* стоит правильно: make + кого."
      }
     }
    },
    {
     "s": "Dad let us watching the match till midnight.",
     "bad": 3,
     "fix": [
      "watch"
     ],
     "why": "let + кого + глагол без to: let us *watch*.",
     "wrong": [
      {
       "a": [
        "to watch"
       ],
       "why": "После let + кого to не ставят: *watch*."
      }
     ],
     "pick": {
      "1": "*let* стоит правильно — ошибка в глаголе.",
      "2": "*us* стоит правильно: let + кого."
     },
     "retry": {
      "s": "Will you let me using your laptop?",
      "bad": 4,
      "fix": [
       "use"
      ],
      "why": "let + кого + глагол без to: let me *use*.",
      "wrong": [
       {
        "a": [
         "to use"
        ],
        "why": "После let + кого to не ставят: *use*."
       }
      ],
      "pick": {
       "2": "*let* стоит правильно — ошибка в глаголе.",
       "3": "*me* стоит правильно: let + кого."
      }
     }
    },
    {
     "s": "We were made wait outside the shop.",
     "bad": 3,
     "fix": [
      "to wait"
     ],
     "why": "Пассив: were made + *to* + глагол: *to wait*.",
     "wrong": [
      {
       "a": [
        "waiting"
       ],
       "why": "После were made — to + глагол: *to wait*."
      }
     ],
     "pick": {
      "2": "*made* стоит правильно — ошибка в глаголе после него.",
      "4": "*outside* стоит правильно."
     },
     "retry": {
      "s": "He was seen leave the shop without paying.",
      "bad": 3,
      "fix": [
       "to leave",
       "leaving"
      ],
      "why": "Пассив: was seen + *to* + глагол: *to leave* (можно и *leaving* — если в процессе).",
      "wrong": [
       {
        "a": [
         "left"
        ],
        "why": "После was seen — to + глагол: *to leave*."
       }
      ],
      "pick": {
       "2": "*seen* стоит правильно — ошибка в глаголе после него.",
       "7": "*without paying* — после предлога -ing, верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "hint": "made — заставили (не хотел). let — разрешили. see + V — видел целиком, see + V-ing — видел кусочек.",
   "items": [
    {
     "q": "*Kate:* «I saw Amy cross the street and go into the bookshop. Then I met Ben. His mum had made him carry all the shopping bags, so he looked tired.» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*saw Amy cross … and go into* — Кейт видела всё целиком. *made him carry* — Бена заставили.",
     "rows": [
      {
       "s": "Amy crossed the street.",
       "ok": true,
       "why": "saw Amy *cross* — видела, как перешла: всё действие целиком.",
       "brief": "Да, перешла."
      },
      {
       "s": "Amy went into the bookshop.",
       "ok": true,
       "why": "saw Amy … *go into* the bookshop — видела, как зашла.",
       "brief": "Да, зашла."
      },
      {
       "s": "Ben wanted to carry the bags.",
       "ok": false,
       "why": "His mum *made* him carry — его заставили, он не хотел.",
       "brief": "made — заставили."
      },
      {
       "s": "Kate's mum made Ben carry the bags.",
       "ok": false,
       "why": "*His* mum — мама Бена, а не Кейт.",
       "brief": "Мама Бена, не Кейт."
      }
     ],
     "retry": {
      "q": "*Tom:* «Yesterday Dad let me use his camera. I saw a bird building a nest in our garden, but it flew away and I didn't see the end. Then Mum made me tidy my room.» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*let me use* — разрешил. *saw a bird building* — видел кусочек. *made me tidy* — заставила.",
      "rows": [
       {
        "s": "Dad allowed Tom to use his camera.",
        "ok": true,
        "why": "Dad *let* me use — разрешил.",
        "brief": "let — разрешил."
       },
       {
        "s": "Tom saw the bird finish the nest.",
        "ok": false,
        "why": "saw a bird *building* — видел только процесс, конец не видел.",
        "brief": "building — только кусочек."
       },
       {
        "s": "Tom wanted to tidy his room.",
        "ok": false,
        "why": "Mum *made* me tidy — заставила, сам не хотел.",
        "brief": "made — заставили."
       },
       {
        "s": "Tom watched part of the bird's work.",
        "ok": true,
        "why": "saw a bird *building* — застал процесс, кусочек.",
        "brief": "Да, кусочек."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "В активе после make / let / see / hear + кого — без to. В пассиве после made / seen — с to.",
   "items": [
    {
     "q": "В четырёх фразах глагол без to. В одной нужен to. Найди её.",
     "why": "*was made to wait* — пассив, поэтому с to. Остальные — актив, без to.",
     "cards": [
      {
       "t": "I was made … wait",
       "ok": true,
       "why": "Лишнее: пассив — was made *to* wait."
      },
      {
       "t": "Mum made me … wash up",
       "why": "Подходит: актив — made me wash up, без to."
      },
      {
       "t": "Dad let me … go",
       "why": "Подходит: актив — let me go, без to."
      },
      {
       "t": "I saw him … leave",
       "why": "Подходит: актив — saw him leave, без to."
      },
      {
       "t": "We heard her … sing",
       "why": "Подходит: актив — heard her sing, без to."
      }
     ],
     "retry": {
      "q": "В четырёх фразах глагол без to. В одной нужен to. Найди её.",
      "why": "*was seen to enter* — пассив, поэтому с to. Остальные — актив, без to.",
      "cards": [
       {
        "t": "She was seen … enter",
        "ok": true,
        "why": "Лишнее: пассив — was seen *to* enter."
       },
       {
        "t": "The joke made us … laugh",
        "why": "Подходит: актив — made us laugh, без to."
       },
       {
        "t": "Mum let them … stay",
        "why": "Подходит: актив — let them stay, без to."
       },
       {
        "t": "I heard him … shout",
        "why": "Подходит: актив — heard him shout, без to."
       },
       {
        "t": "I felt the floor … shake",
        "why": "Подходит: актив — felt the floor shake, без to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Актив — без to, пассив — с to.",
   "items": [
    {
     "ru": "Меня заставили ждать полчаса.",
     "words": [
      "I",
      "was",
      "made",
      "to",
      "wait",
      "for",
      "half",
      "an",
      "hour"
     ],
     "extra": [
      "waiting"
     ],
     "extraWhy": {
      "waiting": "После was made — to + глагол: *to wait*."
     },
     "answer": "I was made to wait for half an hour.",
     "why": "Пассив: was made + *to* + глагол: was made *to wait*.",
     "other": "Начни с I was made …",
     "retry": {
      "ru": "Его заставили заплатить за разбитую чашку.",
      "words": [
       "He",
       "was",
       "made",
       "to",
       "pay",
       "for",
       "the",
       "broken",
       "cup"
      ],
      "extra": [
       "paying"
      ],
      "extraWhy": {
       "paying": "После was made — to + глагол: *to pay*."
      },
      "answer": "He was made to pay for the broken cup.",
      "why": "Пассив: was made + *to* + глагол: was made *to pay*.",
      "other": "Начни с He was made …"
     }
    },
    {
     "ru": "Родители не разрешают мне поздно ложиться.",
     "words": [
      "My",
      "parents",
      "don't",
      "let",
      "me",
      "stay",
      "up",
      "late"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После let + кого to не ставят: let me *stay up*."
     },
     "answer": "My parents don't let me stay up late.",
     "why": "let + кого + глагол без to: let me *stay up*.",
     "other": "Начни с My parents don't let me …",
     "retry": {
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
       "to": "После make + кого to не ставят: made us *rewrite*."
      },
      "answer": "The teacher made us rewrite the test.",
      "why": "make + кого + глагол без to: made us *rewrite*.",
      "other": "Начни с The teacher made us …"
     }
    }
   ]
  }
 ]
};
