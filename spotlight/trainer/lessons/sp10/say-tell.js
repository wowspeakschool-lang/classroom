/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-say-tell",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported Speech",
 "title": "say или tell: told me, said to me, talk about, tell the truth",
 "memo": {
  "rule": "*say* — просто «сказать» (что сказали), *tell* — «сказать {o:кому-то}», и кому — сразу после tell, без to. Говорить *о чём-то* — {p:talk / speak about}, не say about.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "{b:say}",
     "say + что\nsay {g:to} кому",
     "He {b:said} (that) he was busy.\nHe {b:said} {g:to me} that he was busy.\nОн сказал (мне), что занят."
    ],
    [
     "{o:tell}",
     "tell + кому\n(без to)",
     "He {o:told} *me* (that) he was busy.\nОн сказал мне, что занят."
    ],
    [
     "{b:say} + to",
     "«сказал сделать»",
     "Mum {b:said to} wait here.\nМама сказала подождать здесь."
    ],
    [
     "{p:talk / speak}",
     "о чём —\n{p:about}",
     "We {p:talked about} robots.\nМы говорили о роботах."
    ]
   ]
  },
  "tables": [
   {
    "title": "Устойчивые сочетания",
    "head": [
     "say",
     "tell",
     "ask"
    ],
    "rows": [
     [
      "hello, goodbye",
      "the truth, a lie",
      "a question"
     ],
     [
      "something, nothing",
      "a story, a joke",
      "a favour"
     ],
     [
      "a few words",
      "a secret",
      "the price"
     ],
     [
      "for sure",
      "the time, the way",
      "for help"
     ],
     [
      "no more",
      "the difference",
      "after sb\n(о делах, здоровье)"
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
    "bad": "We said about computers.",
    "good": "We talked about computers.",
    "why": "О чём — *talk / speak about*."
   }
  ],
  "remember": "Есть *кому* без to → {o:tell}. Нет кому или есть {g:to} кому → {b:say}. Говорить о чём → {p:talk / speak about}.",
  "note": "tell the truth, tell a lie, tell a joke, tell a story — всегда tell, даже без «кому».",
  "examples": [
   {
    "en": "Kate told me that her laptop had crashed.",
    "ru": "Кейт сказала мне, что её ноутбук завис."
   },
   {
    "en": "The engineer said that the robot could walk.",
    "ru": "Инженер сказал, что робот умеет ходить."
   },
   {
    "en": "Always tell the truth!",
    "ru": "Всегда говори правду!"
   },
   {
    "en": "We talked about new technology for an hour.",
    "ru": "Мы целый час говорили о новых технологиях."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "say, tell или talk?",
   "hint": "Есть кому (me, us) сразу после глагола → *tell*. Нет кому → *say*. О чём → *talk / speak about*.",
   "items": [
    {
     "q": "Kate ___ me that her laptop had crashed.",
     "opts": [
      {
       "t": "told",
       "ok": true,
       "why": "Сразу после глагола — кому (me): *told* me."
      },
      {
       "t": "said",
       "why": "После *said* кому без to не ставят: said *to* me или *told* me."
      },
      {
       "t": "talked",
       "why": "*talk* — «разговаривать», после него не бывает «кому + что». Здесь *told* me."
      }
     ],
     "retry": {
      "q": "My dad ___ us that the Wi-Fi wasn't working.",
      "opts": [
       {
        "t": "told",
        "ok": true,
        "why": "Сразу после глагола — кому (us): *told* us."
       },
       {
        "t": "said",
        "why": "После *said* кому без to не ставят: said *to* us или *told* us."
       },
       {
        "t": "talked",
        "why": "*talk* — «разговаривать». Здесь «сказал нам, что…» — *told* us."
       }
      ]
     }
    },
    {
     "q": "The engineer ___ that the robot could walk.",
     "opts": [
      {
       "t": "said",
       "ok": true,
       "why": "Кому — не названо, есть только «что»: *said*."
      },
      {
       "t": "told",
       "why": "После *told* нужно кому: told *us* that… Без кому — *said*."
      },
      {
       "t": "talked",
       "why": "*talk* не присоединяет «что…» через that. Здесь *said*."
      }
     ],
     "retry": {
      "q": "Tom ___ that he had bought a new phone.",
      "opts": [
       {
        "t": "said",
        "ok": true,
        "why": "Кому — не названо: *said*."
       },
       {
        "t": "told",
        "why": "После *told* нужно кому: told *me* that… Без кому — *said*."
       },
       {
        "t": "spoke",
        "why": "*speak* не присоединяет «что…» через that. Здесь *said*."
       }
      ]
     }
    },
    {
     "q": "Yesterday we ___ about the dangers of the Internet in class.",
     "opts": [
      {
       "t": "talked",
       "ok": true,
       "why": "Говорить *о чём-то* — *talk about*."
      },
      {
       "t": "said",
       "why": "*say about* не говорят. О чём — *talked about*."
      },
      {
       "t": "told",
       "why": "После *told* нужно кому. О чём разговаривали — *talked about*."
      }
     ],
     "retry": {
      "q": "The scientist ___ about her new invention on TV.",
      "opts": [
       {
        "t": "spoke",
        "ok": true,
        "why": "Говорить *о чём-то* — *speak about*."
       },
       {
        "t": "said",
        "why": "*say about* не говорят. О чём — *spoke about*."
       },
       {
        "t": "told",
        "why": "После *told* нужно кому. О чём рассказывала — *spoke about*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой глагол?",
   "say": "С каким глаголом говорят эти сочетания?",
   "hint": "Правду, ложь, истории, шутки, секреты — *tell*. Вопрос, одолжение, цену, помощь — *ask*. Слова и приветствия — *say*.",
   "items": [
    {
     "cols": [
      "say",
      "tell",
      "ask"
     ],
     "cards": [
      {
       "t": "… hello",
       "c": 0,
       "why": "*say* hello — поздороваться."
      },
      {
       "t": "… nothing",
       "c": 0,
       "why": "*say* nothing — ничего не сказать."
      },
      {
       "t": "… the truth",
       "c": 1,
       "why": "*tell* the truth — говорить правду."
      },
      {
       "t": "… a joke",
       "c": 1,
       "why": "*tell* a joke — рассказать анекдот, пошутить."
      },
      {
       "t": "… a question",
       "c": 2,
       "why": "*ask* a question — задать вопрос."
      },
      {
       "t": "… a favour",
       "c": 2,
       "why": "*ask* a favour — попросить об одолжении."
      }
     ],
     "why": "say — слова (hello, nothing); tell — то, что рассказывают (truth, joke); ask — то, о чём спрашивают или просят (question, favour).",
     "retry": {
      "cols": [
       "say",
       "tell",
       "ask"
      ],
      "cards": [
       {
        "t": "… good morning",
        "c": 0,
        "why": "*say* good morning — поздороваться утром."
       },
       {
        "t": "… a few words",
        "c": 0,
        "why": "*say* a few words — сказать пару слов."
       },
       {
        "t": "… a lie",
        "c": 1,
        "why": "*tell* a lie — соврать."
       },
       {
        "t": "… a story",
        "c": 1,
        "why": "*tell* a story — рассказать историю."
       },
       {
        "t": "… the price",
        "c": 2,
        "why": "*ask* the price — спросить цену."
       },
       {
        "t": "… for help",
        "c": 2,
        "why": "*ask* for help — попросить о помощи."
       }
      ],
      "why": "say — слова (good morning, a few words); tell — то, что рассказывают (lie, story); ask — то, о чём спрашивают или просят (price, help)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши say, tell или ask",
   "say": "Впиши глагол в начальной форме.",
   "hint": "Правду, дорогу, время — *tell*. Вопрос, одолжение — *ask*. Привет, пока, ни слова — *say*.",
   "items": [
    {
     "q": "Please ___ me the truth — did you break my headphones?",
     "answers": [
      "tell"
     ],
     "why": "*tell* the truth — говорить правду (и кому — me).",
     "wrong": [
      {
       "a": [
        "say"
       ],
       "why": "*say* не ставят перед кому (me). Правда — *tell* the truth."
      },
      {
       "a": [
        "speak",
        "talk"
       ],
       "why": "*speak / talk* — «разговаривать». Правда — *tell* the truth."
      }
     ],
     "other": "Правда, ложь — с этим глаголом.",
     "retry": {
      "q": "Can you ___ me the way to the computer shop?",
      "answers": [
       "tell"
      ],
      "why": "*tell* sb the way — подсказать дорогу.",
      "wrong": [
       {
        "a": [
         "say"
        ],
        "why": "*say* не ставят перед кому (me). Дорогу — *tell* me the way."
       },
       {
        "a": [
         "ask"
        ],
        "why": "*ask* the way — спрашивать дорогу самому. А тут просят подсказать: *tell* me the way."
       }
      ],
      "other": "Подсказать дорогу — с этим глаголом."
     }
    },
    {
     "q": "Can I ___ you a favour? Can you help me with my laptop?",
     "answers": [
      "ask"
     ],
     "why": "*ask* a favour — попросить об одолжении.",
     "wrong": [
      {
       "a": [
        "tell"
       ],
       "why": "*tell* — «сказать, рассказать». Просить — *ask* a favour."
      },
      {
       "a": [
        "say"
       ],
       "why": "*say* не ставят перед кому. Одолжение — *ask* a favour."
      }
     ],
     "other": "Просим об одолжении.",
     "retry": {
      "q": "Excuse me, can I ___ a question about this phone?",
      "answers": [
       "ask"
      ],
      "why": "*ask* a question — задать вопрос.",
      "wrong": [
       {
        "a": [
         "tell"
        ],
        "why": "*tell* — «сказать, рассказать». Вопрос задают: *ask* a question."
       },
       {
        "a": [
         "say"
        ],
        "why": "Вопрос не «говорят», а задают: *ask* a question."
       }
      ],
      "other": "Задаём вопрос."
     }
    },
    {
     "q": "He didn't ___ goodbye to anyone — he just left.",
     "answers": [
      "say"
     ],
     "why": "*say* goodbye — попрощаться.",
     "wrong": [
      {
       "a": [
        "tell"
       ],
       "why": "*tell goodbye* не говорят. Попрощаться — *say* goodbye."
      },
      {
       "a": [
        "speak",
        "talk"
       ],
       "why": "Попрощаться — *say* goodbye."
      }
     ],
     "other": "Попрощаться.",
     "retry": {
      "q": "The new boy was shy and didn't ___ a word all day.",
      "answers": [
       "say"
      ],
      "why": "didn't *say* a word — не сказал ни слова.",
      "wrong": [
       {
        "a": [
         "tell"
        ],
        "why": "*tell a word* не говорят. Ни слова не сказал — didn't *say* a word."
       },
       {
        "a": [
         "ask"
        ],
        "why": "*ask* — «спрашивать». Ни слова не сказал — didn't *say* a word."
       }
      ],
      "other": "Ни слова не сказал."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новости после урока",
   "hint": "tell + кому, say + что, talk / speak + to кому / about чём.",
   "items": [
    {
     "names": [
      "Ella",
      "Jack"
     ],
     "scene": "Элла и Джек обсуждают новый кружок программирования.",
     "lines": [
      {
       "who": 0,
       "t": "Did Mr Green ___ you about the coding club?",
       "opts": [
        {
         "t": "tell",
         "ok": true,
         "why": "Сразу после глагола — кому (you): *tell* you about."
        },
        {
         "t": "say",
         "why": "После *say* кому без to не ставят. «Рассказал тебе» — *tell* you."
        },
        {
         "t": "talk",
         "why": "*talk* — «разговаривать»: talk *to* you. Здесь «рассказал тебе» — *tell* you."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, he ___ it starts next week.",
       "opts": [
        {
         "t": "said",
         "ok": true,
         "why": "Кому — не названо, есть только «что»: *said*."
        },
        {
         "t": "told",
         "why": "После *told* нужно кому: told *me* it starts…"
        },
        {
         "t": "talked",
         "why": "*talk* не присоединяет «что…». Здесь *said*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I want to ___ to him about my app idea.",
       "opts": [
        {
         "t": "talk",
         "ok": true,
         "why": "Поговорить с кем-то о чём-то — *talk to* him *about*."
        },
        {
         "t": "say",
         "why": "*say about* не говорят. Поговорить о чём — *talk* to him about."
        },
        {
         "t": "tell",
         "why": "После *tell* кому без to: tell him. А здесь стоит to — значит *talk*."
        }
       ]
      }
     ],
     "why": "tell + кому; say + что (без кому); talk to + кому + about + о чём.",
     "retry": {
      "names": [
       "Max",
       "Lily"
      ],
      "scene": "Лили расстроена из-за брата.",
      "lines": [
       {
        "who": 0,
        "t": "Why are you upset?"
       },
       {
        "who": 1,
        "t": "My brother ___ a lie to Mum about her phone.",
        "opts": [
         {
          "t": "told",
          "ok": true,
          "why": "Соврать — *tell* a lie."
         },
         {
          "t": "said",
          "why": "*say a lie* не говорят. Соврать — *tell* a lie."
         },
         {
          "t": "spoke",
          "why": "Соврать — устойчивое *tell* a lie."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? What did he ___ exactly?",
        "opts": [
         {
          "t": "say",
          "ok": true,
          "why": "«Что он сказал?» — кому не названо: What did he *say*?"
         },
         {
          "t": "tell",
          "why": "После *tell* нужно кому: What did he tell *her*? Без кому — *say*."
         },
         {
          "t": "talk",
          "why": "*talk* — «разговаривать», «что он сказал» — *say*."
         }
        ]
       },
       {
        "who": 1,
        "t": "He ___ to Mum that he hadn't touched it, but he broke the screen!",
        "opts": [
         {
          "t": "said",
          "ok": true,
          "why": "Есть *to* кому — значит *said to* Mum."
         },
         {
          "t": "told",
          "why": "После *told* кому без to: told Mum. А здесь стоит to — значит *said*."
         },
         {
          "t": "talked",
          "why": "*talk* не присоединяет «что…». Здесь *said to* Mum that…"
         }
        ]
       }
      ],
      "why": "tell a lie; say + что; said to + кому, told + кому без to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "Вспомни устойчивые сочетания с say, tell и ask.",
   "items": [
    {
     "pairs": [
      {
       "l": "tell a joke",
       "r": "рассказать анекдот",
       "why": "*tell* a joke — рассказать анекдот, пошутить."
      },
      {
       "l": "say a few words",
       "r": "сказать пару слов",
       "why": "*say* a few words — сказать несколько слов (например, речь на празднике)."
      },
      {
       "l": "ask after someone",
       "r": "спросить, как у кого-то дела",
       "why": "*ask after* sb — поинтересоваться чьими-то делами, здоровьем."
      },
      {
       "l": "tell the time",
       "r": "определять время по часам",
       "why": "*tell* the time — понимать, который час, по часам."
      },
      {
       "l": "say for sure",
       "r": "сказать наверняка",
       "why": "*say for sure* — сказать точно, с уверенностью."
      },
      {
       "l": "ask around",
       "r": "поспрашивать у разных людей",
       "why": "*ask around* — расспросить многих."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "tell the difference",
        "r": "отличить одно от другого",
        "why": "*tell* the difference — увидеть разницу."
       },
       {
        "l": "ask the price",
        "r": "спросить цену",
        "why": "*ask* the price — спросить, сколько стоит."
       },
       {
        "l": "tell someone's fortune",
        "r": "погадать кому-то",
        "why": "*tell* sb's fortune — предсказать судьбу."
       },
       {
        "l": "say no more",
        "r": "больше ни слова, и так понятно",
        "why": "*Say no more!* — «Можешь не продолжать, я понял»."
       },
       {
        "l": "ask for help",
        "r": "попросить о помощи",
        "why": "*ask for* help — попросить помощи."
       },
       {
        "l": "say hello",
        "r": "поздороваться",
        "why": "*say* hello — поздороваться."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "После say кому без to не бывает. После tell кому обязательно. О чём — talk / speak about.",
   "items": [
    {
     "s": "He said me that the printer was broken.",
     "bad": 1,
     "fix": [
      "told"
     ],
     "why": "Кому (me) сразу после глагола — *told* me (или said *to* me).",
     "wrong": [
      {
       "a": [
        "talked",
        "spoke"
       ],
       "why": "*talk / speak* — «разговаривать», после них не бывает «кому + что». Нужно *told*."
      }
     ],
     "pick": {
      "6": "*was* — верно: шаг назад в пересказе."
     },
     "retry": {
      "s": "My sister said us a funny story about her robot.",
      "bad": 2,
      "fix": [
       "told"
      ],
      "why": "Рассказать историю — *tell* a story, и кому (us) — сразу после tell: *told* us.",
      "wrong": [
       {
        "a": [
         "talked",
         "spoke"
        ],
        "why": "Рассказать историю — *told* us a story."
       }
      ],
      "pick": {
       "5": "*funny* — верно: «смешная»."
      }
     }
    },
    {
     "s": "Our teacher told that we could use our phones.",
     "bad": 2,
     "fix": [
      "said"
     ],
     "why": "Кому не названо — *said* that…",
     "wrong": [
      {
       "a": [
        "spoke",
        "talked"
       ],
       "why": "*speak / talk* не присоединяют «что…». Нужно *said*."
      }
     ],
     "pick": {
      "5": "*could* — верно: can → could в пересказе."
     },
     "retry": {
      "s": "The shop assistant told that the tablet was on sale.",
      "bad": 3,
      "fix": [
       "said"
      ],
      "why": "Кому не названо — *said* that…",
      "wrong": [
       {
        "a": [
         "spoke",
         "talked"
        ],
        "why": "*speak / talk* не присоединяют «что…». Нужно *said*."
       }
      ],
      "pick": {
       "7": "*was* — верно: шаг назад в пересказе."
      }
     }
    },
    {
     "s": "We said about the new games all evening.",
     "bad": 1,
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
       "why": "После *told* нужно кому. Говорили о чём — *talked about*."
      }
     ],
     "pick": {
      "2": "*about* на месте: talk about. Ошибка — в глаголе."
     },
     "retry": {
      "s": "The boys were saying about football.",
      "bad": 3,
      "fix": [
       "talking",
       "speaking"
      ],
      "why": "О чём — *talking / speaking about*.",
      "wrong": [
       {
        "a": [
         "telling"
        ],
        "why": "После *tell* нужно кому. Говорили о чём — *talking about*."
       }
      ],
      "pick": {
       "4": "*about* на месте: talk about. Ошибка — в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: есть ли кому после say без to? Нет ли say about? Не перепутаны ли устойчивые сочетания?",
   "items": [
    {
     "q": "Правильно ли построены эти предложения?",
     "rows": [
      {
       "s": "She told me a joke about robots.",
       "ok": true,
       "why": "*tell* + кому + a joke. Верно.",
       "brief": "tell a joke — верно."
      },
      {
       "s": "He said to me that he was late.",
       "ok": true,
       "why": "*said to* me — верно.",
       "brief": "said to me — верно."
      },
      {
       "s": "Can you say me your name?",
       "ok": false,
       "why": "После say кому без to не ставят. Правильно: Can you *tell* me your name?",
       "brief": "Нужно tell me."
      },
      {
       "s": "The sign says to switch off your phone.",
       "ok": true,
       "why": "*say* + to + глагол — «говорится, что надо сделать». Верно.",
       "brief": "say to + глагол — верно."
      },
      {
       "s": "They told about their trip to the Science Museum.",
       "ok": false,
       "why": "После told нужно кому: told *us* about… или *talked* about.",
       "brief": "Нужно talked about / told us about."
      }
     ],
     "why": "tell + кому, say + to кому, talk about — о чём. say to + глагол — «сказал сделать».",
     "retry": {
      "q": "Правильно ли построены эти предложения?",
      "rows": [
       {
        "s": "He told the truth about the broken laptop.",
        "ok": true,
        "why": "*tell* the truth — верно.",
        "brief": "tell the truth — верно."
       },
       {
        "s": "Mum said to wait for her at the shop.",
        "ok": true,
        "why": "*say to* + глагол — «сказала подождать». Верно.",
        "brief": "say to + глагол — верно."
       },
       {
        "s": "She said a lie to her teacher.",
        "ok": false,
        "why": "Соврать — *tell* a lie: She *told* her teacher a lie.",
        "brief": "Нужно told a lie."
       },
       {
        "s": "I asked my friend a favour.",
        "ok": true,
        "why": "*ask* sb a favour — верно.",
        "brief": "ask a favour — верно."
       },
       {
        "s": "We said about robots in class.",
        "ok": false,
        "why": "*say about* не говорят. О чём — *talked about*.",
        "brief": "Нужно talked about."
       }
      ],
      "why": "tell the truth / a lie, ask a favour, say to + глагол, talk about — о чём."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "said *to* me = *told* me. Кому после tell — без to.",
   "items": [
    {
     "src": "Mike said to me that he had lost his phone.",
     "task": "Перепиши с told: Mike told …",
     "answers": [
      "Mike told me he had lost his phone.",
      "Mike told me that he had lost his phone."
     ],
     "why": "said to me = *told me*: Mike told me (that) he had lost his phone.",
     "wrong": [
      {
       "a": [
        "Mike told to me he had lost his phone.",
        "Mike told to me that he had lost his phone."
       ],
       "why": "После *told* кому — без to: told *me*."
      },
      {
       "a": [
        "Mike told he had lost his phone.",
        "Mike told that he had lost his phone."
       ],
       "why": "После *told* обязательно кому: told *me*."
      }
     ],
     "other": "Схема: Mike told me (that) …",
     "retry": {
      "src": "Anna said to us that the film was boring.",
      "task": "Перепиши с told: Anna told …",
      "answers": [
       "Anna told us the film was boring.",
       "Anna told us that the film was boring."
      ],
      "why": "said to us = *told us*: Anna told us (that) the film was boring.",
      "wrong": [
       {
        "a": [
         "Anna told to us the film was boring.",
         "Anna told to us that the film was boring."
        ],
        "why": "После *told* кому — без to: told *us*."
       },
       {
        "a": [
         "Anna told the film was boring.",
         "Anna told that the film was boring."
        ],
        "why": "После *told* обязательно кому: told *us*."
       }
      ],
      "other": "Схема: Anna told us (that) …"
     }
    },
    {
     "src": "The teacher told us that the test was easy.",
     "task": "Перепиши с said, сохрани «кому»: The teacher said …",
     "answers": [
      "The teacher said to us the test was easy.",
      "The teacher said to us that the test was easy."
     ],
     "why": "told us = *said to us*: The teacher said to us (that) the test was easy.",
     "wrong": [
      {
       "a": [
        "The teacher said us the test was easy.",
        "The teacher said us that the test was easy."
       ],
       "why": "После *said* кому без to не ставят: said *to* us."
      },
      {
       "a": [
        "The teacher said the test was easy.",
        "The teacher said that the test was easy."
       ],
       "why": "Так верно, но «кому» потерялось. Сохрани его: said *to us*."
      }
     ],
     "other": "Схема: The teacher said to us (that) …",
     "retry": {
      "src": "Dad told me that he would buy a printer.",
      "task": "Перепиши с said, сохрани «кому»: Dad said …",
      "answers": [
       "Dad said to me he would buy a printer.",
       "Dad said to me that he would buy a printer."
      ],
      "why": "told me = *said to me*: Dad said to me (that) he would buy a printer.",
      "wrong": [
       {
        "a": [
         "Dad said me he would buy a printer.",
         "Dad said me that he would buy a printer."
        ],
        "why": "После *said* кому без to не ставят: said *to* me."
       },
       {
        "a": [
         "Dad said he would buy a printer.",
         "Dad said that he would buy a printer."
        ],
        "why": "Так верно, но «кому» потерялось. Сохрани его: said *to me*."
       }
      ],
      "other": "Схема: Dad said to me (that) …"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Одолжение — ask, дорогу — tell, о чём — talk / speak about.",
   "items": [
    {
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
     "why": "Попросить об одолжении — *ask* sb a favour.",
     "extraWhy": {
      "tell": "*tell* — «сказать, рассказать». Просить — *ask*."
     },
     "other": "Схема: Can I + ask you + a favour?",
     "retry": {
      "ru": "Можешь подсказать мне дорогу до вокзала?",
      "words": [
       "can",
       "you",
       "tell",
       "me",
       "the",
       "way",
       "to",
       "the",
       "station"
      ],
      "extra": [
       "say"
      ],
      "answer": "Can you tell me the way to the station?",
      "why": "Подсказать дорогу — *tell* sb the way.",
      "extraWhy": {
       "say": "После *say* кому без to не ставят. Дорогу — *tell* me the way."
      },
      "other": "Схема: Can you + tell me + the way …?"
     }
    },
    {
     "ru": "Мы поговорили о новых технологиях.",
     "words": [
      "we",
      "talked",
      "about",
      "new",
      "technology"
     ],
     "extra": [
      "said"
     ],
     "answer": "We talked about new technology.",
     "why": "Говорить о чём — *talk about*.",
     "extraWhy": {
      "said": "*say about* не говорят. О чём — *talked about*."
     },
     "other": "Схема: We + talked about + о чём.",
     "retry": {
      "ru": "Учёная рассказывала о своём изобретении.",
      "words": [
       "the",
       "scientist",
       "spoke",
       "about",
       "her",
       "invention"
      ],
      "extra": [
       "said"
      ],
      "answer": "The scientist spoke about her invention.",
      "why": "Говорить о чём — *speak about*.",
      "extraWhy": {
       "said": "*say about* не говорят. О чём — *spoke about*."
      },
      "other": "Схема: The scientist + spoke about + о чём."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Правда, ложь, история, секрет — tell. Привет и пока — say. Вопрос, цена, одолжение — ask.",
   "items": [
    {
     "q": "Четыре сочетания говорят с tell. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "… a lie",
       "why": "Подходит: *tell* a lie — соврать."
      },
      {
       "t": "… the truth",
       "why": "Подходит: *tell* the truth — говорить правду."
      },
      {
       "t": "… a story",
       "why": "Подходит: *tell* a story — рассказать историю."
      },
      {
       "t": "… goodbye",
       "ok": true,
       "why": "Лишнее: попрощаться — *say* goodbye."
      },
      {
       "t": "… a secret",
       "why": "Подходит: *tell* a secret — выдать секрет."
      }
     ],
     "why": "tell — то, что рассказывают (lie, truth, story, secret). goodbye — say.",
     "retry": {
      "q": "Четыре сочетания говорят с ask. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "… a question",
        "why": "Подходит: *ask* a question — задать вопрос."
       },
       {
        "t": "… the price",
        "why": "Подходит: *ask* the price — спросить цену."
       },
       {
        "t": "… for help",
        "why": "Подходит: *ask* for help — попросить о помощи."
       },
       {
        "t": "… a joke",
        "ok": true,
        "why": "Лишнее: рассказать анекдот — *tell* a joke."
       },
       {
        "t": "… a favour",
        "why": "Подходит: *ask* a favour — попросить об одолжении."
       }
      ],
      "why": "ask — то, о чём спрашивают или просят (question, price, help, favour). joke — tell."
     }
    }
   ]
  }
 ]
};
