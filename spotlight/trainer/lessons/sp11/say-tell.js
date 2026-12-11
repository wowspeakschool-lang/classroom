/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-say-tell",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech",
 "title": "say, tell, speak, talk: told me, said to me, talk about",
 "memo": {
  "rule": "*say* — «сказать» (что сказали), *tell* — «сказать {o:кому-то}»: кому ставим сразу после tell, без to. О чём говорили — {p:talk / speak about}, не say about.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "{b:say}",
     "say (that) …\nsay {g:to} кому (that) …",
     "Kate {b:said} (that) she was busy.\nKate {b:said} {g:to me} that she was busy.\nКейт сказала (мне), что занята."
    ],
    [
     "{o:tell}",
     "tell *кому* (that) …\nбез to",
     "Kate {o:told} *me* (that) she was busy.\nКейт сказала мне, что занята."
    ],
    [
     "{b:say} + {g:to} + глагол",
     "«сказал сделать»",
     "Mum {b:said} {g:to call} her.\nМама сказала позвонить ей."
    ],
    [
     "{p:talk / speak}",
     "о чём — {p:about}",
     "We {p:talked about} aliens.\nМы говорили об инопланетянах."
    ]
   ]
  },
  "tables": [
   {
    "title": "Устойчивые сочетания",
    "head": [
     "{b:say}",
     "{o:tell}",
     "{p:ask}"
    ],
    "rows": [
     [
      "hello, goodbye\nпоздороваться, попрощаться",
      "the truth, a lie\nправду, неправду",
      "a question\nзадать вопрос"
     ],
     [
      "something, nothing\nчто-то, ничего",
      "a story, a joke\nисторию, анекдот",
      "a favour\nпопросить об одолжении"
     ],
     [
      "a few words\nпару слов",
      "a secret\nсекрет",
      "the price\nспросить цену"
     ],
     [
      "for sure\nнаверняка",
      "sb the way\nобъяснить дорогу",
      "for help\nпопросить помощи"
     ],
     [
      "no more\nни слова больше",
      "the difference\nотличить",
      "after sb\nсправиться о ком-то"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He said me the news.",
    "good": "He told me the news.",
    "why": "Кому — после *tell*. С say — только *said to me*."
   },
   {
    "bad": "She told that she was tired.",
    "good": "She said that she was tired.",
    "why": "После *tell* обязательно кому: told me, told us."
   },
   {
    "bad": "We said about aliens.",
    "good": "We talked about aliens.",
    "why": "О чём — *talk / speak about*."
   }
  ],
  "remember": "Есть *кому* без to → {o:tell}. Нет кому или есть {g:to} кому → {b:say}. О чём говорили → {p:talk / speak about}.",
  "note": "tell the truth, tell a lie, tell a story, tell a joke — всегда tell, даже если «кому» не сказано. ask around — поспрашивать у разных людей.",
  "examples": [
   {
    "en": "The scientist told us that the signal came from space.",
    "ru": "Учёный сказал нам, что сигнал пришёл из космоса."
   },
   {
    "en": "Emma said to me that she had lost her phone.",
    "ru": "Эмма сказала мне, что потеряла телефон."
   },
   {
    "en": "Our teacher said to finish the essay by Friday.",
    "ru": "Учитель сказал закончить сочинение к пятнице."
   },
   {
    "en": "We talked about body language for the whole lesson.",
    "ru": "Мы весь урок говорили о языке жестов."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужный глагол",
   "hint": "*tell* + кому (без to). *say* — без «кому» или *say to* кому. О чём — *talk / speak about*. «Сказал сделать» — *said to* + глагол.",
   "items": [
    {
     "q": "Laura ___ me that she had joined a sign language club.",
     "opts": [
      {
       "t": "told",
       "ok": true,
       "why": "Есть «кому» (me) без to — *told* me."
      },
      {
       "t": "said",
       "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *told me*."
      },
      {
       "t": "talked",
       "why": "*talk* — «разговаривать», а «сказала мне, что…» — *told me*."
      }
     ],
     "retry": {
      "q": "Our guide ___ us that the radio telescope was one of the biggest in the world.",
      "opts": [
       {
        "t": "told",
        "ok": true,
        "why": "Есть «кому» (us) без to — *told* us."
       },
       {
        "t": "said",
        "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *told us*."
       },
       {
        "t": "spoke",
        "why": "*speak* — «говорить, выступать», а «сказал нам, что…» — *told us*."
       }
      ]
     }
    },
    {
     "q": "Mr Evans ___ that the message was sent into space in 1974.",
     "opts": [
      {
       "t": "said",
       "ok": true,
       "why": "«Кому» не сказано — *said* (that)…"
      },
      {
       "t": "told",
       "why": "После *tell* обязательно «кому»: told *us*, told *me*. Без «кому» — *said*: *said* that…"
      },
      {
       "t": "spoke",
       "why": "После *spoke* не ставят that… Сообщил что-то — *said* that…"
      }
     ],
     "retry": {
      "q": "The newsreader ___ that scientists had picked up a strange signal.",
      "opts": [
       {
        "t": "said",
        "ok": true,
        "why": "«Кому» не сказано — *said* (that)…"
       },
       {
        "t": "told",
        "why": "После *tell* обязательно «кому»: told *us*, told *me*. Без «кому» — *said*: *said* that…"
       },
       {
        "t": "talked",
        "why": "После *talked* не ставят that… Сообщил что-то — *said* that…"
       }
      ]
     }
    },
    {
     "q": "At the meeting, the astronaut ___ about life on the space station.",
     "opts": [
      {
       "t": "talked",
       "ok": true,
       "why": "О чём — *talked about*."
      },
      {
       "t": "said",
       "why": "«Говорить о чём-то» — *talk / speak about*, а не say about: *talked about*."
      },
      {
       "t": "told",
       "why": "*tell about* без «кому» не говорят. Здесь — *talked about*."
      }
     ],
     "retry": {
      "q": "My grandparents often ___ about the days before mobile phones.",
      "opts": [
       {
        "t": "talk",
        "ok": true,
        "why": "О чём — *talk about*."
       },
       {
        "t": "say",
        "why": "«Говорить о чём-то» — *talk / speak about*, а не say about: *talk about*."
       },
       {
        "t": "tell",
        "why": "*tell about* без «кому» не говорят. Здесь — *talk about*."
       }
      ]
     }
    },
    {
     "q": "\"Wait for me at the bus stop,\" Mum said. → Mum ___ wait for her at the bus stop.",
     "opts": [
      {
       "t": "said to",
       "ok": true,
       "why": "«Сказала сделать» без «кому» — *said to* + глагол."
      },
      {
       "t": "told to",
       "why": "После *told* нужно «кому»: told *me* to wait. Без «кому» — *said to* wait."
      },
      {
       "t": "said me to",
       "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *said to* wait (или told me to wait)."
      }
     ],
     "retry": {
      "q": "\"Text me when you get there,\" Dad said. → Dad ___ text him when I got there.",
      "opts": [
       {
        "t": "said to",
        "ok": true,
        "why": "«Сказал сделать» без «кому» — *said to* + глагол."
       },
       {
        "t": "told to",
        "why": "После *told* нужно «кому»: told *me* to text. Без «кому» — *said to* text."
       },
       {
        "t": "said me to",
        "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *said to* text (или told me to text)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "say, tell или ask?",
   "hint": "say hello, say a few words; tell the truth, tell a joke; ask a question, ask a favour.",
   "items": [
    {
     "cols": [
      "say",
      "tell",
      "ask"
     ],
     "why": "*say* hello / a few words / for sure; *tell* the truth / a joke / a secret; *ask* a question / a favour / the price.",
     "cards": [
      {
       "t": "hello",
       "c": 0,
       "why": "*say* hello — поздороваться."
      },
      {
       "t": "a few words",
       "c": 0,
       "why": "*say* a few words — сказать пару слов."
      },
      {
       "t": "for sure",
       "c": 0,
       "why": "I can't *say* for sure — не могу сказать наверняка."
      },
      {
       "t": "the truth",
       "c": 1,
       "why": "*tell* the truth — говорить правду."
      },
      {
       "t": "a joke",
       "c": 1,
       "why": "*tell* a joke — рассказать анекдот."
      },
      {
       "t": "a secret",
       "c": 1,
       "why": "*tell* a secret — рассказать секрет."
      },
      {
       "t": "a question",
       "c": 2,
       "why": "*ask* a question — задать вопрос."
      },
      {
       "t": "a favour",
       "c": 2,
       "why": "*ask* a favour — попросить об одолжении."
      },
      {
       "t": "the price",
       "c": 2,
       "why": "*ask* the price — спросить цену."
      }
     ],
     "retry": {
      "cols": [
       "say",
       "tell",
       "ask"
      ],
      "why": "*say* goodbye / nothing / no more; *tell* a lie / a story / the difference; *ask* for help / after sb / around.",
      "cards": [
       {
        "t": "goodbye",
        "c": 0,
        "why": "*say* goodbye — попрощаться."
       },
       {
        "t": "nothing",
        "c": 0,
        "why": "*say* nothing — ничего не сказать."
       },
       {
        "t": "no more",
        "c": 0,
        "why": "*say* no more — ни слова больше."
       },
       {
        "t": "a lie",
        "c": 1,
        "why": "*tell* a lie — сказать неправду."
       },
       {
        "t": "a story",
        "c": 1,
        "why": "*tell* a story — рассказать историю."
       },
       {
        "t": "the difference",
        "c": 1,
        "why": "*tell* the difference — отличить одно от другого."
       },
       {
        "t": "for help",
        "c": 2,
        "why": "*ask* for help — попросить помощи."
       },
       {
        "t": "after your gran",
        "c": 2,
        "why": "*ask* after sb — справиться о ком-то."
       },
       {
        "t": "around",
        "c": 2,
        "why": "*ask* around — поспрашивать у разных людей."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "*tell* + кому (без to); *say* — без «кому» или *say to* кому; tell the truth / a story — всегда tell. О чём — *talk / speak about*.",
   "items": [
    {
     "q": "Yesterday Jack ___ (say / tell) us a funny story about his first phone.",
     "answers": [
      "told"
     ],
     "why": "Рассказать историю — *tell* a story; вчера — прошедшее: *told*.",
     "wrong": [
      {
       "a": [
        "said"
       ],
       "why": "story — всегда *tell*: told us a story."
      },
      {
       "a": [
        "tell",
        "tells"
       ],
       "why": "Это было вчера — нужно прошедшее: *told*."
      }
     ],
     "other": "Нужно прошедшее от tell: told.",
     "retry": {
      "q": "Last night Grandad ___ (say / tell) me a story about his years at sea.",
      "answers": [
       "told"
      ],
      "why": "Рассказать историю — *tell* a story; вчера вечером — прошедшее: *told*.",
      "wrong": [
       {
        "a": [
         "said"
        ],
        "why": "story — всегда *tell*: told me a story."
       },
       {
        "a": [
         "tell",
         "tells"
        ],
        "why": "Это было вчера вечером — нужно прошедшее: *told*."
       }
      ],
      "other": "Нужно прошедшее от tell: told."
     }
    },
    {
     "q": "The teacher ___ (say / tell) to us that the test would be on Monday.",
     "answers": [
      "said"
     ],
     "why": "Стоит *to us* — значит *said* to us.",
     "wrong": [
      {
       "a": [
        "told"
       ],
       "why": "После *told* to не ставят: told us. А раз есть to — *said* to us."
      },
      {
       "a": [
        "say",
        "says"
       ],
       "why": "Пересказываем прошлое — *said*."
      }
     ],
     "other": "Перед to us нужен said.",
     "retry": {
      "q": "Before the trip, our guide ___ (say / tell) to everyone that phones wouldn't work in the mountains.",
      "answers": [
       "said"
      ],
      "why": "Стоит *to everyone* — значит *said* to everyone.",
      "wrong": [
       {
        "a": [
         "told"
        ],
        "why": "После *told* to не ставят: told everyone. А раз есть to — *said* to everyone."
       },
       {
        "a": [
         "say",
         "says"
        ],
        "why": "Пересказываем прошлое — *said*."
       }
      ],
      "other": "Перед to everyone нужен said."
     }
    },
    {
     "q": "Let's ___ (say / talk) about the advantages of email.",
     "answers": [
      "talk"
     ],
     "why": "О чём — *talk about*.",
     "wrong": [
      {
       "a": [
        "say"
       ],
       "why": "«Говорить о чём-то» — *talk / speak about*, а не say about: *talk* about."
      }
     ],
     "other": "Нужен talk.",
     "retry": {
      "q": "Can we ___ (say / speak) about your essay after the lesson?",
      "answers": [
       "speak"
      ],
      "why": "О чём — *speak about*.",
      "wrong": [
       {
        "a": [
         "say"
        ],
        "why": "«Говорить о чём-то» — *talk / speak about*, а не say about: *speak* about."
       }
      ],
      "other": "Нужен speak."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Загадочный сигнал",
   "hint": "*tell* + кому, *say* — без кому, о чём — *talk about*. tell the truth — всегда tell.",
   "items": [
    {
     "names": [
      "Mia",
      "Josh"
     ],
     "scene": "Мия рассказывает Джошу о лекции про сигналы из космоса.",
     "lines": [
      {
       "who": 0,
       "t": "Guess what! Professor Lane ___ us about the Wow! signal today.",
       "opts": [
        {
         "t": "told",
         "ok": true,
         "why": "Есть «кому» (us) без to — *told* us."
        },
        {
         "t": "said",
         "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *told us*."
        },
        {
         "t": "talked",
         "why": "После talked «кому» без to не ставят: talked *to* us. Здесь — *told us*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Really? What did she ___ about it?",
       "opts": [
        {
         "t": "say",
         "ok": true,
         "why": "Что сказала — *say*: What did she say about it? Тут есть «что» (what), поэтому say about можно."
        },
        {
         "t": "talk",
         "why": "*What did she talk about it?* — так не говорят. Что сказала — *say*."
        },
        {
         "t": "tell",
         "why": "После *tell* нужно «кому»: tell *you*. Без «кому» — *say*."
        }
       ]
      },
      {
       "who": 0,
       "t": "She ___ that nobody had ever explained it.",
       "opts": [
        {
         "t": "said",
         "ok": true,
         "why": "«Кому» не сказано — *said* that…"
        },
        {
         "t": "told",
         "why": "После *tell* обязательно «кому»: told *us*, told *me*. Без «кому» — *said*: *said* that…"
        },
        {
         "t": "spoke",
         "why": "После spoke не ставят that… Здесь — *said* that…"
        }
       ]
      },
      {
       "who": 1,
       "t": "So do you think aliens sent it? ___ me the truth!",
       "opts": [
        {
         "t": "Tell",
         "ok": true,
         "why": "the truth — всегда *tell*: Tell me the truth!"
        },
        {
         "t": "Say",
         "why": "the truth — всегда *tell*, и «кому» (me) тоже требует tell."
        },
        {
         "t": "Speak",
         "why": "the truth — всегда *tell*: Tell me the truth."
        }
       ]
      },
      {
       "who": 0,
       "t": "I can't say for sure. Let's ___ about it at lunch.",
       "opts": [
        {
         "t": "talk",
         "ok": true,
         "why": "О чём — *talk about*."
        },
        {
         "t": "say",
         "why": "«Говорить о чём-то» — *talk / speak about*, а не say about: *talk* about it."
        },
        {
         "t": "tell",
         "why": "*tell about* без «кому» не говорят. Здесь — *talk* about it."
        }
       ]
      }
     ],
     "why": "*told us*, *said that*, *tell the truth*, *talk about*.",
     "retry": {
      "names": [
       "Ella",
       "Sam"
      ],
      "scene": "Элла рассказывает Сэму об уроке валлийского языка.",
      "lines": [
       {
        "who": 0,
        "t": "Our new teacher ___ us that Welsh is one of the oldest languages in Europe.",
        "opts": [
         {
          "t": "told",
          "ok": true,
          "why": "Есть «кому» (us) без to — *told* us."
         },
         {
          "t": "said",
          "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *told us*."
         },
         {
          "t": "spoke",
          "why": "После spoke «кому» без to не ставят. Здесь — *told us*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Can you ___ anything in Welsh?",
        "opts": [
         {
          "t": "say",
          "ok": true,
          "why": "Сказать что-то — *say* something / anything."
         },
         {
          "t": "tell",
          "why": "*tell anything* без «кому» не говорят. Сказать что-то — *say* anything."
         },
         {
          "t": "talk",
          "why": "После *talk* не ставят anything. Сказать что-то — *say*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Only a few words. I can ___ hello: \"Shwmae!\"",
        "opts": [
         {
          "t": "say",
          "ok": true,
          "why": "Поздороваться — *say* hello."
         },
         {
          "t": "tell",
          "why": "hello — всегда *say*: say hello."
         },
         {
          "t": "speak",
          "why": "hello — всегда *say*: say hello."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is it hard? ___ me honestly!",
        "opts": [
         {
          "t": "Tell",
          "ok": true,
          "why": "«Кому» (me) без to — *Tell* me."
         },
         {
          "t": "Say",
          "why": "После *say* «кому» без to не ставят. «Кому» без to — *Tell* me."
         },
         {
          "t": "Talk",
          "why": "После talk «кому» без to не ставят. Здесь — *Tell* me."
         }
        ]
       },
       {
        "who": 0,
        "t": "A bit. We'll ___ about the grammar next week.",
        "opts": [
         {
          "t": "talk",
          "ok": true,
          "why": "О чём — *talk about*."
         },
         {
          "t": "say",
          "why": "«Говорить о чём-то» — *talk / speak about*, а не say about: *talk* about."
         },
         {
          "t": "tell",
          "why": "*tell about* без «кому» не говорят. Здесь — *talk* about."
         }
        ]
       }
      ],
      "why": "*told us*, *say anything*, *say hello*, *tell me*, *talk about*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери фразы",
   "hint": "tell + кому / the truth / a secret; say + goodbye / a few words; ask + a favour / a question; talk / speak about.",
   "items": [
    {
     "pairs": [
      {
       "l": "Can I ask you",
       "r": "a favour?",
       "why": "*ask* a favour — попросить об одолжении."
      },
      {
       "l": "Please don't tell",
       "r": "anyone my secret.",
       "why": "*tell* anyone a secret — рассказать кому-то секрет."
      },
      {
       "l": "She said",
       "r": "goodbye and left.",
       "why": "*say* goodbye — попрощаться."
      },
      {
       "l": "He told me",
       "r": "the way to the station.",
       "why": "*tell* sb the way — объяснить дорогу."
      },
      {
       "l": "They talked",
       "r": "about their summer plans.",
       "why": "*talk about* — говорить о чём-то."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Could you tell me",
        "r": "the time, please?",
        "why": "*tell* sb the time — сказать, который час."
       },
       {
        "l": "Grandma asked",
        "r": "after you yesterday.",
        "why": "*ask* after sb — справиться о ком-то."
       },
       {
        "l": "At the party I'll say",
        "r": "a few words.",
        "why": "*say* a few words — сказать пару слов."
       },
       {
        "l": "Never tell",
        "r": "lies to your friends.",
        "why": "*tell* lies — говорить неправду."
       },
       {
        "l": "We spoke",
        "r": "about the trip for hours.",
        "why": "*speak about* — говорить о чём-то."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Есть «кому» без to — *tell*. О чём — *talk / speak about*, не say about.",
   "items": [
    {
     "s": "Sam said me that he had sent the email.",
     "bad": 1,
     "fix": [
      "told",
      "said to"
     ],
     "why": "Есть «кому» без to — *told* me (или *said to* me).",
     "wrong": [
      {
       "a": [
        "says"
       ],
       "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *told me*."
      }
     ],
     "pick": {
      "2": "«кому» стоит правильно — ошибка в глаголе перед ним.",
      "6": "*had sent* стоит правильно."
     },
     "retry": {
      "s": "Emily said us that the concert was cancelled.",
      "bad": 1,
      "fix": [
       "told",
       "said to"
      ],
      "why": "Есть «кому» без to — *told* us (или *said to* us).",
      "wrong": [
       {
        "a": [
         "says"
        ],
        "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *told us*."
       }
      ],
      "pick": {
       "2": "«кому» стоит правильно — ошибка в глаголе перед ним.",
       "7": "*was cancelled* стоит правильно."
      }
     }
    },
    {
     "s": "In our English lesson we said about the Welsh language.",
     "bad": 5,
     "fix": [
      "talked",
      "spoke"
     ],
     "why": "О чём — *talked / spoke about*.",
     "wrong": [
      {
       "a": [
        "told"
       ],
       "why": "*tell about* без «кому» не говорят. Здесь — *talked about*."
      }
     ],
     "pick": {
      "6": "*about* стоит правильно — ошибка в глаголе перед ним.",
      "3": "*lesson* стоит правильно."
     },
     "retry": {
      "s": "Grandad loves to say about his years in the navy.",
      "bad": 3,
      "fix": [
       "talk",
       "speak"
      ],
      "why": "О чём — *talk / speak about*.",
      "wrong": [
       {
        "a": [
         "tell"
        ],
        "why": "*tell about* без «кому» не говорят. Здесь — *talk about*."
       }
      ],
      "pick": {
       "4": "*about* стоит правильно — ошибка в глаголе перед ним.",
       "1": "*loves to* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где ошибка?",
   "hint": "Проверь каждый say / tell / talk: есть ли «кому» без to, нет ли say about.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые употреблены с ошибкой.",
     "text": "Yesterday Ella told me a funny story. She said me that her brother had sent a text to the wrong person. Then he said about it at dinner, and Dad told a joke about it too.",
     "ok": [
      8,
      23
     ],
     "notes": {
      "8": "said me — ошибка: нужно *told* me или said *to* me.",
      "23": "said about — ошибка: нужно *talked* about.",
      "2": "told me a story — верно.",
      "30": "told a joke — верно."
     },
     "why": "Ошибки: *said me* (→ told me) и *said about* (→ talked about). told me a story, told a joke — верно.",
     "retry": {
      "task": "Нажми на все глаголы, которые употреблены с ошибкой.",
      "text": "Last week our teacher told us about sign language. Then she said us to try a few signs. Tom told that it was easy, but he made a lot of mistakes. We talked about it for ages!",
      "ok": [
       11,
       19
      ],
      "notes": {
       "11": "said us — ошибка: нужно *told* us to try.",
       "19": "told that — ошибка: без «кому» нужно *said* that.",
       "4": "told us about — верно: есть «кому».",
       "32": "talked about — верно."
      },
      "why": "Ошибки: *said us* (→ told us) и *told that* (→ said that). told us, talked about — верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи по-другому",
   "hint": "said to me = told me (без to). «Сказал сделать» без «кому» — *said to* + глагол.",
   "items": [
    {
     "src": "Ben said to me that he had lost his phone.",
     "task": "С told: Ben told …",
     "answers": [
      "Ben told me that he had lost his phone.",
      "Ben told me he had lost his phone."
     ],
     "why": "said to me → *told me*: после told «кому» без to.",
     "wrong": [
      {
       "a": [
        "Ben told to me that he had lost his phone."
       ],
       "why": "После *told* to не ставят: told *me*."
      }
     ],
     "other": "Схема: Ben told me (that) he had lost his phone.",
     "retry": {
      "src": "Olivia said to us that she was learning Gaelic.",
      "task": "С told: Olivia told …",
      "answers": [
       "Olivia told us that she was learning Gaelic.",
       "Olivia told us she was learning Gaelic."
      ],
      "why": "said to us → *told us*: после told «кому» без to.",
      "wrong": [
       {
        "a": [
         "Olivia told to us that she was learning Gaelic."
        ],
        "why": "После *told* to не ставят: told *us*."
       }
      ],
      "other": "Схема: Olivia told us (that) she was learning Gaelic."
     }
    },
    {
     "src": "\"Call me after school,\" Mum said.",
     "task": "Перескажи с said to: Mum said …",
     "answers": [
      "Mum said to call her after school."
     ],
     "why": "«Сказала сделать» — *said to* + глагол: said to call her.",
     "wrong": [
      {
       "a": [
        "Mum said me to call her after school."
       ],
       "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *said to call* her."
      },
      {
       "a": [
        "Mum said call her after school."
       ],
       "why": "Перед глаголом нужен to: said *to call*."
      }
     ],
     "other": "Схема: Mum said to call her …",
     "retry": {
      "src": "\"Wait for me outside,\" Dad said.",
      "task": "Перескажи с said to: Dad said …",
      "answers": [
       "Dad said to wait for him outside.",
       "Dad said to wait outside for him."
      ],
      "why": "«Сказал сделать» — *said to* + глагол: said to wait.",
      "wrong": [
       {
        "a": [
         "Dad said me to wait for him outside."
        ],
        "why": "После *said* «кому» без to не ставят (только said *to* me). Здесь — *said to wait*."
       },
       {
        "a": [
         "Dad said wait for him outside."
        ],
        "why": "Перед глаголом нужен to: said *to wait*."
       }
      ],
      "other": "Схема: Dad said to wait for him …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*tell* + кому, *say* (to кому), *talk / speak about*. tell the truth / a story, ask a favour, say for sure.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Grandma told us a story about her first phone call.",
       "ok": true,
       "why": "told us a story — верно.",
       "brief": "Верно."
      },
      {
       "s": "He said us that he was tired.",
       "ok": false,
       "why": "Нужно *told us* или *said to us*.",
       "brief": "Нужно told us."
      },
      {
       "s": "Can I ask you a favour?",
       "ok": true,
       "why": "ask a favour — верно.",
       "brief": "Верно."
      },
      {
       "s": "The teacher said to read chapter five.",
       "ok": true,
       "why": "«Сказал сделать» — said to + глагол, верно.",
       "brief": "Верно."
      },
      {
       "s": "They said about the new app for an hour.",
       "ok": false,
       "why": "О чём — *talked / spoke about*.",
       "brief": "Нужно talked about."
      }
     ],
     "why": "tell + кому без to; say — без кому или say to; о чём — talk / speak about.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dad told me the way to the museum.",
        "ok": true,
        "why": "tell sb the way — верно.",
        "brief": "Верно."
       },
       {
        "s": "Please say me your name.",
        "ok": false,
        "why": "Нужно *tell me* your name.",
        "brief": "Нужно tell me."
       },
       {
        "s": "I can't say for sure.",
        "ok": true,
        "why": "say for sure — верно.",
        "brief": "Верно."
       },
       {
        "s": "Mr Brown told to open our books.",
        "ok": false,
        "why": "После *told* нужно «кому»: told *us* to open (или said to open).",
        "brief": "Нужно told us to."
       },
       {
        "s": "We spoke about sign language in class.",
        "ok": true,
        "why": "spoke about — верно.",
        "brief": "Верно."
       }
      ],
      "why": "tell + кому без to; say — без кому или say to; о чём — talk / speak about."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "tell the truth / a joke / a secret / a story. А с hello, a few words — другой глагол.",
   "items": [
    {
     "q": "С четырьмя словами нужен tell, с одним — say. Найди его.",
     "cards": [
      {
       "t": "the truth",
       "why": "Подходит: *tell* the truth."
      },
      {
       "t": "a joke",
       "why": "Подходит: *tell* a joke."
      },
      {
       "t": "a secret",
       "why": "Подходит: *tell* a secret."
      },
      {
       "t": "hello",
       "ok": true,
       "why": "*say* hello — здесь нужен say, а не tell."
      },
      {
       "t": "a story",
       "why": "Подходит: *tell* a story."
      }
     ],
     "why": "say hello; tell the truth / a joke / a secret / a story.",
     "retry": {
      "q": "С четырьмя словами нужен tell, с одним — say. Найди его.",
      "cards": [
       {
        "t": "a lie",
        "why": "Подходит: *tell* a lie."
       },
       {
        "t": "a few words",
        "ok": true,
        "why": "*say* a few words — здесь нужен say, а не tell."
       },
       {
        "t": "the difference",
        "why": "Подходит: *tell* the difference."
       },
       {
        "t": "me the way",
        "why": "Подходит: *tell* me the way."
       },
       {
        "t": "me your name",
        "why": "Подходит: *tell* me your name."
       }
      ],
      "why": "say a few words; tell a lie / the difference / me the way / me your name."
     }
    }
   ]
  }
 ]
};
