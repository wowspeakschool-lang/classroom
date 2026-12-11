/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-say-tell",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "say, tell, talk, ask: said to me, told me, tell the truth",
 "memo": {
  "rule": "{o:tell} — всегда говорим, *кому*: told {o:me}, told {o:Tom}. {b:say} — без «кому» или с *to*: said {b:to} me. «Говорить *о* чём-то» — {g:talk / speak about}. А многие слова просто «дружат» с одним глаголом.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{b:say}",
     "say (that)…\nsay {b:to} кому",
     "He {b:said to} me that he was tired.\nОн сказал мне, что устал."
    ],
    [
     "{o:tell}",
     "tell {o:кому} (that)…\n(без to)",
     "He {o:told me} that he was tired.\nОн сказал мне, что устал."
    ],
    [
     "{b:say} + {p:to}",
     "say + to + глагол\n(просьба, указание)",
     "The coach {b:said} {p:to meet} at eight.\nТренер сказал встретиться в восемь."
    ],
    [
     "{g:talk / speak}",
     "talk / speak {g:about}\n(не say about)",
     "We {g:talked about} the trip.\nМы поговорили о поездке."
    ]
   ]
  },
  "tables": [
   {
    "title": "С каким глаголом «дружат» слова",
    "head": [
     "{b:say}",
     "{o:tell}",
     "{p:ask}"
    ],
    "rows": [
     [
      "hello / goodbye\nпоздороваться / попрощаться",
      "the truth / a lie\nсказать правду / солгать",
      "a question\nзадать вопрос"
     ],
     [
      "something / nothing\nсказать что-то / ничего",
      "a story / a joke\nрассказать историю / анекдот",
      "a favour\nпопросить об одолжении"
     ],
     [
      "so\nтак и сказать",
      "a secret\nрассказать секрет",
      "the price\nспросить цену"
     ],
     [
      "a prayer\nпомолиться",
      "the time\nопределить время по часам",
      "after sb\nспросить, как у кого-то дела"
     ],
     [
      "a few words\nсказать пару слов",
      "the difference\nотличить, увидеть разницу",
      "for sth\nпопросить что-то"
     ],
     [
      "for certain\nсказать наверняка",
      "sb the way\nобъяснить кому-то дорогу\nsb's fortune\nпогадать кому-то",
      ""
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She said me the news.",
    "good": "She told me the news.",
    "why": "«Кому» без to — только после *tell*."
   },
   {
    "bad": "He told that he was late.",
    "good": "He said that he was late.",
    "why": "*tell* без «кому» не бывает. Без «кому» — *say*."
   },
   {
    "bad": "We said about the film.",
    "good": "We talked about the film.",
    "why": "«Говорить о» — *talk / speak about*. С say нужно «что»: said *something* about."
   }
  ],
  "remember": "{o:tell} + кому: told {o:me}. {b:say} + {b:to} кому: said {b:to} me.",
  "note": "say + to + глагол = просьба: Mum said to call her. Это то же, что Mum told me to call her.",
  "examples": [
   {
    "en": "She told me a funny joke.",
    "ru": "Она рассказала мне смешной анекдот."
   },
   {
    "en": "He said to his mum that he was sorry.",
    "ru": "Он сказал маме, что ему жаль."
   },
   {
    "en": "Always tell the truth.",
    "ru": "Всегда говори правду."
   },
   {
    "en": "Can I ask you a favour?",
    "ru": "Можно попросить тебя об одолжении?"
   },
   {
    "en": "We talked about our trip for hours.",
    "ru": "Мы часами говорили о нашей поездке."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "say, tell или talk?",
   "hint": "*tell* + кому (без to). *say* — без «кому» или say to кому. «Говорить о» — talk about.",
   "items": [
    {
     "q": "Mia ___ me that she was moving to Spain.",
     "opts": [
      {
       "t": "told",
       "ok": true,
       "why": "После пропуска сразу «кому» (me) — нужен *told*."
      },
      {
       "t": "said",
       "why": "*said* не ставят прямо перед «кому»: said *to* me или told me."
      },
      {
       "t": "talked",
       "why": "*talk* — «разговаривать», после него не ставят me that…: Mia *told* me."
      }
     ],
     "retry": {
      "q": "Our teacher ___ us that the test was easy.",
      "opts": [
       {
        "t": "told",
        "ok": true,
        "why": "После пропуска сразу «кому» (us) — нужен *told*."
       },
       {
        "t": "said",
        "why": "*said* не ставят прямо перед «кому»: said *to* us или told us."
       },
       {
        "t": "spoke",
        "why": "*speak* — «разговаривать», после него не ставят us that…: the teacher *told* us."
       }
      ]
     }
    },
    {
     "q": "Leo ___ that he was ready for the challenge.",
     "opts": [
      {
       "t": "said",
       "ok": true,
       "why": "«Кому» не сказано — значит *said*: said that…"
      },
      {
       "t": "told",
       "why": "*tell* без «кому» не бывает: told *me* that… Здесь «кому» нет — *said*."
      },
      {
       "t": "talked",
       "why": "*talk* не употребляют с that…: Leo *said* that…"
      }
     ],
     "retry": {
      "q": "The climber ___ that the view from the top was amazing.",
      "opts": [
       {
        "t": "said",
        "ok": true,
        "why": "«Кому» не сказано — значит *said*: said that…"
       },
       {
        "t": "told",
        "why": "*tell* без «кому» не бывает: told *us* that… Здесь «кому» нет — *said*."
       },
       {
        "t": "talked",
        "why": "*talk* не употребляют с that…: the climber *said* that…"
       }
      ]
     }
    },
    {
     "q": "Please ___ hello to your parents for me.",
     "opts": [
      {
       "t": "say",
       "ok": true,
       "why": "Приветы передают с *say*: say hello."
      },
      {
       "t": "tell",
       "why": "*hello* «дружит» с say: *say* hello."
      },
      {
       "t": "speak",
       "why": "*speak* — «разговаривать». «Передай привет» — *say* hello."
      }
     ],
     "retry": {
      "q": "Don't forget to ___ goodbye to Grandma.",
      "opts": [
       {
        "t": "say",
        "ok": true,
        "why": "Прощаются с *say*: say goodbye."
       },
       {
        "t": "tell",
        "why": "*goodbye* «дружит» с say: *say* goodbye."
       },
       {
        "t": "ask",
        "why": "*ask* — «спросить, попросить». Прощаются — *say* goodbye."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "say, tell или ask?",
   "hint": "say — hello, nothing, a few words, so; tell — the truth, a joke, the way, the time; ask — a question, a favour, the price.",
   "items": [
    {
     "cols": [
      "say",
      "tell",
      "ask"
     ],
     "cards": [
      {
       "t": "hello",
       "c": 0,
       "why": "*say hello* — поздороваться."
      },
      {
       "t": "the truth",
       "c": 1,
       "why": "*tell the truth* — сказать правду."
      },
      {
       "t": "a question",
       "c": 2,
       "why": "*ask a question* — задать вопрос."
      },
      {
       "t": "a few words",
       "c": 0,
       "why": "*say a few words* — сказать пару слов."
      },
      {
       "t": "a joke",
       "c": 1,
       "why": "*tell a joke* — рассказать анекдот."
      },
      {
       "t": "a favour",
       "c": 2,
       "why": "*ask a favour* — попросить об одолжении."
      },
      {
       "t": "nothing",
       "c": 0,
       "why": "*say nothing* — ничего не сказать."
      },
      {
       "t": "sb the way",
       "c": 1,
       "why": "*tell sb the way* — объяснить кому-то дорогу."
      },
      {
       "t": "the price",
       "c": 2,
       "why": "*ask the price* — спросить цену."
      }
     ],
     "why": "say: hello, a few words, nothing. tell: the truth, a joke, sb the way. ask: a question, a favour, the price.",
     "retry": {
      "cols": [
       "say",
       "tell",
       "ask"
      ],
      "cards": [
       {
        "t": "goodbye",
        "c": 0,
        "why": "*say goodbye* — попрощаться."
       },
       {
        "t": "a lie",
        "c": 1,
        "why": "*tell a lie* — солгать."
       },
       {
        "t": "for help",
        "c": 2,
        "why": "*ask for help* — попросить о помощи."
       },
       {
        "t": "so",
        "c": 0,
        "why": "*say so* — так и сказать."
       },
       {
        "t": "a story",
        "c": 1,
        "why": "*tell a story* — рассказать историю."
       },
       {
        "t": "after Grandma",
        "c": 2,
        "why": "*ask after Grandma* — спросить, как дела у бабушки."
       },
       {
        "t": "a prayer",
        "c": 0,
        "why": "*say a prayer* — помолиться."
       },
       {
        "t": "a secret",
        "c": 1,
        "why": "*tell a secret* — рассказать секрет."
       },
       {
        "t": "a question",
        "c": 2,
        "why": "*ask a question* — задать вопрос."
       }
      ],
      "why": "say: goodbye, so, a prayer. tell: a lie, a story, a secret. ask: for help, after sb, a question."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши say, tell или ask",
   "hint": "tell sb the way / a story; ask a question / a favour; say + to + глагол — просьба.",
   "items": [
    {
     "q": "Excuse me, can you ___ me the way to the station?",
     "answers": [
      "tell"
     ],
     "why": "Объяснить дорогу — *tell* sb the way.",
     "wrong": [
      {
       "a": [
        "say"
       ],
       "why": "*say* не ставят прямо перед «кому». Дорогу объясняют: *tell* me the way."
      },
      {
       "a": [
        "ask"
       ],
       "why": "*ask* — «спросить». А здесь «объяснить мне дорогу»: *tell* me the way."
      }
     ],
     "other": "Объяснить кому-то дорогу — tell sb the way.",
     "retry": {
      "q": "Grandma, can you ___ us a story about your childhood?",
      "answers": [
       "tell"
      ],
      "why": "Рассказать историю — *tell* a story.",
      "wrong": [
       {
        "a": [
         "say"
        ],
        "why": "*say* не ставят прямо перед «кому». Историю рассказывают: *tell* us a story."
       },
       {
        "a": [
         "ask"
        ],
        "why": "*ask* — «спросить». А здесь «рассказать историю»: *tell* a story."
       }
      ],
      "other": "Рассказать историю — tell a story."
     }
    },
    {
     "q": "Excuse me, can I ___ you a question?",
     "answers": [
      "ask"
     ],
     "why": "Задать вопрос — *ask* a question.",
     "wrong": [
      {
       "a": [
        "tell",
        "say"
       ],
       "why": "Вопрос «дружит» с ask: *ask* a question."
      }
     ],
     "other": "Задать вопрос — ask a question.",
     "retry": {
      "q": "Can I ___ you a favour? I need some help with my project.",
      "answers": [
       "ask"
      ],
      "why": "Попросить об одолжении — *ask* a favour.",
      "wrong": [
       {
        "a": [
         "tell",
         "say"
        ],
        "why": "favour «дружит» с ask: *ask* a favour."
       }
      ],
      "other": "Попросить об одолжении — ask a favour."
     }
    },
    {
     "q": "The guide ___ to wait for him at the gate.",
     "answers": [
      "said"
     ],
     "why": "say + to + глагол — просьба, указание: *said to wait* — «сказал подождать».",
     "wrong": [
      {
       "a": [
        "told"
       ],
       "why": "После *told* нужно «кому»: told *us* to wait. Без «кому» — *said* to wait."
      },
      {
       "a": [
        "talked",
        "spoke"
       ],
       "why": "*talk / speak* — «разговаривать», с to wait их не употребляют: *said* to wait."
      }
     ],
     "other": "«Кому» не сказано, а дальше to + глагол — нужен said.",
     "retry": {
      "q": "Mum ___ to call her when we arrived.",
      "answers": [
       "said"
      ],
      "why": "say + to + глагол — просьба: *said to call* — «сказала позвонить».",
      "wrong": [
       {
        "a": [
         "told"
        ],
        "why": "После *told* нужно «кому»: told *us* to call. Без «кому» — *said* to call."
       },
       {
        "a": [
         "talked",
         "spoke"
        ],
        "why": "*talk / speak* — «разговаривать», с to call их не употребляют: *said* to call."
       }
      ],
      "other": "«Кому» не сказано, а дальше to + глагол — нужен said."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новости после урока",
   "hint": "tell + кому; say — без «кому»; talk about — «говорить о»; tell the truth / a lie.",
   "items": [
    {
     "names": [
      "Ruby",
      "Max"
     ],
     "scene": "Руби опоздала на урок. Макс рассказывает ей новости.",
     "lines": [
      {
       "who": 0,
       "t": "What did Mr Green ___ about the school trip?",
       "opts": [
        {
         "t": "say",
         "ok": true,
         "why": "«Кому» не сказано — *say*: What did he say?"
        },
        {
         "t": "tell",
         "why": "*tell* без «кому» не бывает: tell *you*. Здесь «кому» нет — *say*."
        },
        {
         "t": "speak",
         "why": "*speak* — «разговаривать». «Что он сказал?» — What did he *say*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "He ___ us that we're going to climb a mountain!",
       "opts": [
        {
         "t": "told",
         "ok": true,
         "why": "Дальше «кому» (us) без to — *told*."
        },
        {
         "t": "said",
         "why": "*said* не ставят прямо перед «кому»: said *to* us или told us."
        },
        {
         "t": "spoke",
         "why": "*speak* не употребляют с us that…: he *told* us."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Did he ___ about the dangers?",
       "opts": [
        {
         "t": "talk",
         "ok": true,
         "why": "«Говорить *о* чём-то» — *talk about*."
        },
        {
         "t": "say",
         "why": "Без «что» *say about* не говорят (можно What did he say about…?). Просто «говорить о» — *talk about*."
        },
        {
         "t": "tell",
         "why": "*tell* + кому или tell the truth… «Говорить о» — *talk about*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. He ___ to bring strong boots.",
       "opts": [
        {
         "t": "said",
         "ok": true,
         "why": "say + to + глагол — указание: *said to bring*."
        },
        {
         "t": "told",
         "why": "После *told* нужно «кому»: told *us* to bring. Без «кому» — *said*."
        },
        {
         "t": "talked",
         "why": "*talk* с to bring не употребляют: *said* to bring."
        }
       ]
      },
      {
       "who": 0,
       "t": "Are you ___ me a lie?",
       "opts": [
        {
         "t": "telling",
         "ok": true,
         "why": "Солгать — *tell* a lie: Are you telling me a lie?"
        },
        {
         "t": "saying",
         "why": "*lie* «дружит» с tell: *tell* a lie."
        },
        {
         "t": "asking",
         "why": "*ask* — «спросить». Солгать — *tell* a lie."
        }
       ]
      },
      {
       "who": 1,
       "t": "No! I'm telling the truth!"
      }
     ],
     "why": "What did he say? (без «кому»), told us (кому), talk about (о чём), said to bring (say + to), tell a lie.",
     "retry": {
      "names": [
       "Alice",
       "Tom"
      ],
      "scene": "Элис пропустила встречу с новым тренером. Том пересказывает.",
      "lines": [
       {
        "who": 0,
        "t": "What did the new coach ___ at the meeting?",
        "opts": [
         {
          "t": "say",
          "ok": true,
          "why": "«Кому» не сказано — *say*: What did she say?"
         },
         {
          "t": "tell",
          "why": "*tell* без «кому» не бывает: tell *you*. Здесь «кому» нет — *say*."
         },
         {
          "t": "speak",
          "why": "*speak* — «разговаривать». «Что она сказала?» — What did she *say*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "She ___ us that we're going to run a marathon!",
        "opts": [
         {
          "t": "told",
          "ok": true,
          "why": "Дальше «кому» (us) без to — *told*."
         },
         {
          "t": "said",
          "why": "*said* не ставят прямо перед «кому»: said *to* us или told us."
         },
         {
          "t": "spoke",
          "why": "*speak* не употребляют с us that…: she *told* us."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! Did she ___ about training?",
        "opts": [
         {
          "t": "talk",
          "ok": true,
          "why": "«Говорить *о* чём-то» — *talk about*."
         },
         {
          "t": "say",
          "why": "Без «что» *say about* не говорят (можно What did he say about…?). Просто «говорить о» — *talk about*."
         },
         {
          "t": "tell",
          "why": "*tell* + кому или tell the truth… «Говорить о» — *talk about*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. She ___ to come to the stadium every day at seven.",
        "opts": [
         {
          "t": "said",
          "ok": true,
          "why": "say + to + глагол — указание: *said to come*."
         },
         {
          "t": "told",
          "why": "После *told* нужно «кому»: told *us* to come. Без «кому» — *said*."
         },
         {
          "t": "talked",
          "why": "*talk* с to come не употребляют: *said* to come."
         }
        ]
       },
       {
        "who": 0,
        "t": "Every day? Are you ___ me a lie?",
        "opts": [
         {
          "t": "telling",
          "ok": true,
          "why": "Солгать — *tell* a lie: Are you telling me a lie?"
         },
         {
          "t": "saying",
          "why": "*lie* «дружит» с tell: *tell* a lie."
         },
         {
          "t": "asking",
          "why": "*ask* — «спросить». Солгать — *tell* a lie."
         }
        ]
       },
       {
        "who": 1,
        "t": "No! I'm telling the truth!"
       }
      ],
      "why": "What did she say? (без «кому»), told us (кому), talk about (о чём), said to come (say + to), tell a lie."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "Вспомни таблицу «С каким глаголом дружат слова» в памятке.",
   "items": [
    {
     "pairs": [
      {
       "l": "tell the time",
       "r": "определять время по часам",
       "why": "*tell the time* — уметь сказать, который час, по часам."
      },
      {
       "l": "ask after sb",
       "r": "спросить, как у кого-то дела",
       "why": "*ask after* — спросить о ком-то: Grandma asked after you."
      },
      {
       "l": "tell the difference",
       "r": "отличить одно от другого",
       "why": "*tell the difference* — увидеть разницу."
      },
      {
       "l": "say for certain",
       "r": "сказать наверняка",
       "why": "*say for certain* — сказать точно, наверняка."
      },
      {
       "l": "tell sb's fortune",
       "r": "погадать кому-то",
       "why": "*tell sb's fortune* — предсказать судьбу, погадать."
      },
      {
       "l": "ask the price",
       "r": "спросить цену",
       "why": "*ask the price* — спросить, сколько стоит."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "say a prayer",
        "r": "помолиться",
        "why": "*say a prayer* — прочитать молитву."
       },
       {
        "l": "say a few words",
        "r": "сказать пару слов",
        "why": "*say a few words* — коротко выступить."
       },
       {
        "l": "tell a secret",
        "r": "рассказать секрет",
        "why": "*tell a secret* — выдать тайну."
       },
       {
        "l": "ask for help",
        "r": "попросить о помощи",
        "why": "*ask for* sth — попросить что-то."
       },
       {
        "l": "tell a lie",
        "r": "солгать",
        "why": "*tell a lie* — сказать неправду."
       },
       {
        "l": "say nothing",
        "r": "промолчать",
        "why": "*say nothing* — ничего не сказать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "«Кому» без to — только после tell. «Говорить о» — talk / speak about.",
   "items": [
    {
     "s": "She said me a funny story about her dog.",
     "bad": 1,
     "fix": [
      "told"
     ],
     "why": "Историю рассказывают *кому* — *told* me a story.",
     "wrong": [
      {
       "a": [
        "say",
        "says"
       ],
       "why": "*say* не ставят прямо перед «кому». Историю рассказывают: *told* me a story."
      }
     ],
     "pick": {
      "2": "*me* — верно: «кому». Ошибка в глаголе перед ним."
     },
     "retry": {
      "s": "Dad said us a story about his trip to Africa.",
      "bad": 1,
      "fix": [
       "told"
      ],
      "why": "Историю рассказывают *кому* — *told* us a story.",
      "wrong": [
       {
        "a": [
         "say",
         "says"
        ],
        "why": "*say* не ставят прямо перед «кому». Историю рассказывают: *told* us a story."
       }
      ],
      "pick": {
       "2": "*us* — верно: «кому». Ошибка в глаголе перед ним."
      }
     }
    },
    {
     "s": "We said about our holiday plans all evening.",
     "bad": 1,
     "fix": [
      "talked",
      "spoke"
     ],
     "why": "«Говорить о» — *talked about* (или spoke about).",
     "wrong": [
      {
       "a": [
        "told"
       ],
       "why": "*told* требует «кому» и не идёт с about: *talked* about."
      }
     ],
     "pick": {
      "2": "*about* — верно: talk about. Ошибка в глаголе перед ним."
     },
     "retry": {
      "s": "They said about the match for hours.",
      "bad": 1,
      "fix": [
       "talked",
       "spoke"
      ],
      "why": "«Говорить о» — *talked about* (или spoke about).",
      "wrong": [
       {
        "a": [
         "told"
        ],
        "why": "*told* требует «кому» и не идёт с about: *talked* about."
       }
      ],
      "pick": {
       "2": "*about* — верно: talk about. Ошибка в глаголе перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "say: hello, goodbye, nothing, a few words. tell: the truth, a lie, a story, a joke. ask: a question, a favour.",
   "items": [
    {
     "q": "Четыре слова «дружат» с say. Какое — нет?",
     "cards": [
      {
       "t": "a lie",
       "ok": true,
       "why": "*a lie* «дружит» с tell: tell a lie."
      },
      {
       "t": "hello",
       "why": "*say hello* — поздороваться."
      },
      {
       "t": "nothing",
       "why": "*say nothing* — ничего не сказать."
      },
      {
       "t": "a few words",
       "why": "*say a few words* — сказать пару слов."
      },
      {
       "t": "goodbye",
       "why": "*say goodbye* — попрощаться."
      }
     ],
     "why": "say hello / nothing / a few words / goodbye. А a lie — с tell.",
     "retry": {
      "q": "Четыре слова «дружат» с tell. Какое — нет?",
      "cards": [
       {
        "t": "a favour",
        "ok": true,
        "why": "*a favour* «дружит» с ask: ask a favour."
       },
       {
        "t": "the truth",
        "why": "*tell the truth* — сказать правду."
       },
       {
        "t": "a joke",
        "why": "*tell a joke* — рассказать анекдот."
       },
       {
        "t": "the time",
        "why": "*tell the time* — определять время по часам."
       },
       {
        "t": "a story",
        "why": "*tell a story* — рассказать историю."
       }
      ],
      "why": "tell the truth / a joke / the time / a story. А a favour — с ask."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "tell + кому; say to + кому; talk about — «говорить о».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "He told me he was tired.",
       "ok": true,
       "why": "Всё верно: told + кому (me).",
       "brief": "told me."
      },
      {
       "s": "She said me the answer.",
       "ok": false,
       "why": "*say* не ставят прямо перед «кому»: She told me the answer.",
       "brief": "told me, не said me."
      },
      {
       "s": "I said to my friend that I was sorry.",
       "ok": true,
       "why": "Всё верно: said + *to* + кому.",
       "brief": "said to my friend."
      },
      {
       "s": "Tom told that he was busy.",
       "ok": false,
       "why": "*tell* без «кому» не бывает: Tom said that he was busy.",
       "brief": "Без «кому» — said."
      },
      {
       "s": "Let's talk about the trip.",
       "ok": true,
       "why": "Всё верно: «говорить о» — talk about.",
       "brief": "talk about."
      },
      {
       "s": "They said about the film.",
       "ok": false,
       "why": "*say about* так не говорят: They talked about the film.",
       "brief": "talked about."
      }
     ],
     "why": "tell + кому без to; say — без «кому» или say to кому; «говорить о» — talk / speak about.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Kate told us a secret.",
        "ok": true,
        "why": "Всё верно: tell + кому + a secret.",
        "brief": "told us a secret."
       },
       {
        "s": "Can you say me the time?",
        "ok": false,
        "why": "Время по часам — *tell* the time: Can you tell me the time?",
        "brief": "tell me the time."
       },
       {
        "s": "He said to me, \"Good luck!\"",
        "ok": true,
        "why": "Всё верно: said + *to* + кому.",
        "brief": "said to me."
       },
       {
        "s": "She told that it was late.",
        "ok": false,
        "why": "*tell* без «кому» не бывает: She said that it was late.",
        "brief": "Без «кому» — said."
       },
       {
        "s": "We spoke about our plans.",
        "ok": true,
        "why": "Всё верно: «говорить о» — speak about.",
        "brief": "spoke about."
       },
       {
        "s": "Don't say about it!",
        "ok": false,
        "why": "*say about* так не говорят: Don't talk about it!",
        "brief": "talk about."
       }
      ],
      "why": "tell + кому без to; say — без «кому» или say to кому; «говорить о» — talk / speak about."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "said *to* кому = told кому (без to).",
   "items": [
    {
     "src": "Jack said to me that he was hungry.",
     "task": "Скажи то же с told.",
     "answers": [
      "Jack told me that he was hungry.",
      "Jack told me he was hungry."
     ],
     "why": "said to me = *told me*: после told — «кому» без to.",
     "wrong": [
      {
       "a": [
        "Jack told to me that he was hungry.",
        "Jack told to me he was hungry."
       ],
       "why": "После *told* «кому» идёт без to: told me."
      },
      {
       "a": [
        "Jack told that he was hungry.",
        "Jack told he was hungry."
       ],
       "why": "После *told* обязательно «кому»: told *me*."
      }
     ],
     "other": "Jack told me (that)…",
     "retry": {
      "src": "Anna said to us that the film was boring.",
      "task": "Скажи то же с told.",
      "answers": [
       "Anna told us that the film was boring.",
       "Anna told us the film was boring."
      ],
      "why": "said to us = *told us*: после told — «кому» без to.",
      "wrong": [
       {
        "a": [
         "Anna told to us that the film was boring.",
         "Anna told to us the film was boring."
        ],
        "why": "После *told* «кому» идёт без to: told us."
       },
       {
        "a": [
         "Anna told that the film was boring.",
         "Anna told the film was boring."
        ],
        "why": "После *told* обязательно «кому»: told *us*."
       }
      ],
      "other": "Anna told us (that)…"
     }
    },
    {
     "src": "Our guide told us that the cave was dangerous.",
     "task": "Скажи то же с said.",
     "answers": [
      "Our guide said to us that the cave was dangerous.",
      "Our guide said to us the cave was dangerous.",
      "Our guide said that the cave was dangerous.",
      "Our guide said the cave was dangerous."
     ],
     "why": "told us = *said to us* (или просто said, без «кому»).",
     "wrong": [
      {
       "a": [
        "Our guide said us that the cave was dangerous.",
        "Our guide said us the cave was dangerous."
       ],
       "why": "*said* + кому — только с *to*: said to us."
      }
     ],
     "other": "Our guide said (to us) (that)…",
     "retry": {
      "src": "Lucy told me that she was scared.",
      "task": "Скажи то же с said.",
      "answers": [
       "Lucy said to me that she was scared.",
       "Lucy said to me she was scared.",
       "Lucy said that she was scared.",
       "Lucy said she was scared."
      ],
      "why": "told me = *said to me* (или просто said, без «кому»).",
      "wrong": [
       {
        "a": [
         "Lucy said me that she was scared.",
         "Lucy said me she was scared."
        ],
        "why": "*said* + кому — только с *to*: said to me."
       }
      ],
      "other": "Lucy said (to me) (that)…"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "tell + кому + что; ask + кому + что. Одно слово лишнее.",
   "items": [
    {
     "ru": "Он рассказал нам смешной анекдот.",
     "words": [
      "he",
      "told",
      "us",
      "a",
      "funny",
      "joke"
     ],
     "extra": [
      "said"
     ],
     "answer": "He told us a funny joke.",
     "why": "Анекдот рассказывают *кому*: *told us* a joke.",
     "extraWhy": {
      "said": "Анекдот «дружит» с tell, и после said «кому» без to не ставят: told us."
     },
     "wrong": [
      {
       "a": "He told a funny joke us.",
       "why": "Сначала «кому», потом «что»: told us a joke."
      }
     ],
     "other": "Начни с He told us.",
     "retry": {
      "ru": "Она сказала мне правду.",
      "words": [
       "she",
       "told",
       "me",
       "the",
       "truth"
      ],
      "extra": [
       "said"
      ],
      "answer": "She told me the truth.",
      "why": "Правду говорят с *tell*: *told me* the truth.",
      "extraWhy": {
       "said": "*truth* «дружит» с tell, и после said «кому» без to не ставят: told me."
      },
      "wrong": [
       {
        "a": "She told the truth me.",
        "why": "Сначала «кому», потом «что»: told me the truth."
       }
      ],
      "other": "Начни с She told me."
     }
    },
    {
     "ru": "Можно задать тебе вопрос?",
     "words": [
      "can",
      "I",
      "ask",
      "you",
      "a",
      "question"
     ],
     "extra": [
      "tell"
     ],
     "answer": "Can I ask you a question?",
     "why": "Вопрос задают с *ask*: ask you a question.",
     "extraWhy": {
      "tell": "Вопрос «дружит» с ask: ask a question."
     },
     "wrong": [
      {
       "a": "Can I ask a question you?",
       "why": "Сначала «кому», потом «что»: ask you a question."
      }
     ],
     "other": "Начни с Can I ask you.",
     "retry": {
      "ru": "Можно попросить тебя об одолжении?",
      "words": [
       "can",
       "I",
       "ask",
       "you",
       "a",
       "favour"
      ],
      "extra": [
       "tell"
      ],
      "answer": "Can I ask you a favour?",
      "why": "Об одолжении просят с *ask*: ask you a favour.",
      "extraWhy": {
       "tell": "favour «дружит» с ask: ask a favour."
      },
      "wrong": [
       {
        "a": "Can I ask a favour you?",
        "why": "Сначала «кому», потом «что»: ask you a favour."
       }
      ],
      "other": "Начни с Can I ask you."
     }
    }
   ]
  }
 ]
};
