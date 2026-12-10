/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-say-tell",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech",
 "title": "say или tell: said to me / told me; tell the truth, say goodbye, ask a favour",
 "memo": {
  "rule": "*tell* — всегда говорим *кому*: tell {o:me}, told {o:Tom}. *say* — без «кому» или с *to*: said {b:to} me. А многие слова просто «дружат» с одним глаголом: say goodbye, tell the truth, ask a question.",
  "table": {
   "head": [
    "",
    "Как строим",
    "Пример"
   ],
   "rows": [
    [
     "{b:say}",
     "say (that) …\nsay {b:to} кому",
     "She {b:said} (that) she was tired.\nShe {b:said to} me (that) she was tired.\nОна сказала (мне), что устала."
    ],
    [
     "{o:tell}",
     "tell {o:кому} (that) …",
     "She {o:told} me (that) she was tired.\nОна сказала мне, что устала."
    ]
   ]
  },
  "tables": [
   {
    "title": "Устойчивые сочетания",
    "head": [
     "",
     "Сочетания"
    ],
    "rows": [
     [
      "{b:SAY}",
      "*hello / goodbye / good morning* — поздороваться / попрощаться / сказать «доброе утро»\n*something / nothing* — сказать что-то / ничего не сказать\n*so* — так и сказать\n*a few words* — сказать пару слов\n*a prayer* — помолиться\n*no more* — больше ни слова\n*for sure / for certain* — сказать наверняка"
     ],
     [
      "{o:TELL}",
      "*the truth / a lie* — сказать правду / солгать\n*a story / a joke / a secret* — рассказать историю / шутку / секрет\n*the time* — определять время по часам\n*the difference* — увидеть разницу\n*one from another* — отличить одно от другого\n*someone's fortune* — предсказать судьбу"
     ],
     [
      "{p:ASK}",
      "*a question* — задать вопрос\n*a favour* — попросить об одолжении\n*the price / the time* — спросить цену / который час\n*for something / for somebody* — попросить что-то / позвать кого-то\n*after somebody* — справиться о ком-то\n*around* — поспрашивать у разных людей"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She said me the truth.",
    "good": "She told me the truth.",
    "why": "tell the truth; «кому» сразу после глагола — только с tell."
   },
   {
    "bad": "He told that he was tired.",
    "good": "He said that he was tired.",
    "why": "После told обязательно кому: told me, told us."
   },
   {
    "bad": "Can I say you a secret?",
    "good": "Can I tell you a secret?",
    "why": "tell a secret + кому."
   }
  ],
  "remember": "*told* + кому без to: told {o:me}, told {o:Anna}. *said* — без «кому» или *said {b:to}* me.",
  "note": "Обрати внимание: *tell* the time — определять время по часам, а *ask* the time — спросить, который час.",
  "examples": [
   {
    "en": "Anna said goodbye to her host family.",
    "ru": "Анна попрощалась с принимающей семьёй."
   },
   {
    "en": "Tom told us a funny story about his trip.",
    "ru": "Том рассказал нам смешную историю о своей поездке."
   },
   {
    "en": "Can I ask you a favour?",
    "ru": "Можно попросить тебя об одолжении?"
   },
   {
    "en": "Kate said to me that she was tired.",
    "ru": "Кейт сказала мне, что устала."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "said или told?",
   "hint": "Есть *кому* сразу после глагола (me, us, Tom) — told. Нет «кому» или есть *to* — said.",
   "items": [
    {
     "q": "Anna ___ me that she loved London.",
     "opts": [
      {
       "t": "told",
       "ok": true,
       "why": "После пропуска стоит *кому* (me) — значит, *told*."
      },
      {
       "t": "said",
       "why": "said me — так нельзя. «Сказала мне» — *told me* или said to me."
      },
      {
       "t": "asked",
       "why": "*asked* — «спросила». А Анна сообщает: *told me*."
      }
     ],
     "retry": {
      "q": "Ben ___ us that he had lost his ticket.",
      "opts": [
       {
        "t": "told",
        "ok": true,
        "why": "После пропуска стоит *кому* (us) — значит, *told*."
       },
       {
        "t": "said",
        "why": "said us — так нельзя. «Сказал нам» — *told us* или said to us."
       },
       {
        "t": "asked",
        "why": "*asked* — «спросил». А Бен сообщает: *told us*."
       }
      ]
     }
    },
    {
     "q": "Lucy ___ that the museum was closed.",
     "opts": [
      {
       "t": "said",
       "ok": true,
       "why": "Не сказано, кому, — значит, *said*."
      },
      {
       "t": "told",
       "why": "После told обязательно *кому*: told me, told us. Здесь «кому» нет — *said*."
      }
     ],
     "retry": {
      "q": "The guide ___ that the tour started at ten.",
      "opts": [
       {
        "t": "said",
        "ok": true,
        "why": "Не сказано, кому, — значит, *said*."
       },
       {
        "t": "told",
        "why": "После told обязательно *кому*: told us. Здесь «кому» нет — *said*."
       }
      ]
     }
    },
    {
     "q": "Tom ___ to his teacher that he was sorry.",
     "opts": [
      {
       "t": "said",
       "ok": true,
       "why": "Перед «кому» стоит *to* — это said: *said to* his teacher."
      },
      {
       "t": "told",
       "why": "С told «кому» идёт без to: told his teacher. А здесь есть to — значит, *said to*."
      }
     ],
     "retry": {
      "q": "Mrs Hill ___ to us that dinner was ready.",
      "opts": [
       {
        "t": "said",
        "ok": true,
        "why": "Перед «кому» стоит *to* — это said: *said to* us."
       },
       {
        "t": "told",
        "why": "С told «кому» идёт без to: told us. А здесь есть to — значит, *said to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С каким глаголом?",
   "say": "Разложи слова по столбикам: с каким глаголом они говорятся.",
   "hint": "say — слова приветствия и «что-то / ничего»; tell — правда, ложь, истории, шутки, секреты; ask — вопрос, просьба, цена.",
   "items": [
    {
     "cols": [
      "SAY",
      "TELL",
      "ASK"
     ],
     "why": "say hello, goodbye, nothing; tell the truth, a joke, a lie, a story; ask a question, a favour, the price.",
     "cards": [
      {
       "t": "hello",
       "c": 0,
       "why": "*say hello* — поздороваться."
      },
      {
       "t": "the truth",
       "c": 1,
       "why": "*tell the truth* — говорить правду."
      },
      {
       "t": "a question",
       "c": 2,
       "why": "*ask a question* — задать вопрос."
      },
      {
       "t": "goodbye",
       "c": 0,
       "why": "*say goodbye* — попрощаться."
      },
      {
       "t": "a joke",
       "c": 1,
       "why": "*tell a joke* — рассказать шутку."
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
       "t": "a lie",
       "c": 1,
       "why": "*tell a lie* — солгать."
      },
      {
       "t": "the price",
       "c": 2,
       "why": "*ask the price* — спросить цену."
      }
     ],
     "retry": {
      "cols": [
       "SAY",
       "TELL",
       "ASK"
      ],
      "why": "say hello, goodbye, nothing; tell the truth, a joke, a lie, a story; ask a question, a favour, the price.",
      "cards": [
       {
        "t": "good morning",
        "c": 0,
        "why": "*say good morning* — сказать «доброе утро»."
       },
       {
        "t": "a story",
        "c": 1,
        "why": "*tell a story* — рассказать историю."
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
        "t": "a secret",
        "c": 1,
        "why": "*tell a secret* — рассказать секрет."
       },
       {
        "t": "after somebody",
        "c": 2,
        "why": "*ask after somebody* — справиться о ком-то."
       },
       {
        "t": "a prayer",
        "c": 0,
        "why": "*say a prayer* — помолиться."
       },
       {
        "t": "the difference",
        "c": 1,
        "why": "*tell the difference* — увидеть разницу."
       },
       {
        "t": "around",
        "c": 2,
        "why": "*ask around* — поспрашивать у разных людей."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После экскурсии",
   "hint": "tell + кому; say — без «кому»; ask — спросить или попросить. И помни сочетания: say goodbye, tell the truth, tell a story.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Бен вернулся с экскурсии по старому замку. Кейт расспрашивает его.",
     "lines": [
      {
       "who": 0,
       "t": "How was the trip? Did the guide ___ you anything interesting?",
       "opts": [
        {
         "t": "tell",
         "why": "После пропуска — *кому* (you): *tell* you.",
         "ok": true
        },
        {
         "t": "say",
         "why": "say you — так нельзя. «Рассказать тебе» — *tell you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! He ___ us a story about a ghost in the castle.",
       "opts": [
        {
         "t": "told",
         "why": "*tell a story* — рассказать историю, и после told — кому (us).",
         "ok": true
        },
        {
         "t": "said",
         "why": "Историю *рассказывают* — tell a story: *told* us a story."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you ___ him any questions?",
       "opts": [
        {
         "t": "ask",
         "why": "*ask a question* — задать вопрос.",
         "ok": true
        },
        {
         "t": "tell",
         "why": "Вопрос *задают* — ask a question."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lots! At the end he ___ he was tired of my questions!",
       "opts": [
        {
         "t": "said",
         "why": "Не сказано, кому, — значит, *said*.",
         "ok": true
        },
        {
         "t": "told",
         "why": "После told нужно *кому*: told me. Здесь «кому» нет — *said*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! Did you ___ goodbye to him?",
       "opts": [
        {
         "t": "say",
         "why": "*say goodbye* — попрощаться.",
         "ok": true
        },
        {
         "t": "tell",
         "why": "Прощаются с say: *say goodbye*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. And to ___ the truth, it was the best trip ever!",
       "opts": [
        {
         "t": "tell",
         "why": "*to tell the truth* — «по правде говоря».",
         "ok": true
        },
        {
         "t": "say",
         "why": "Правду *говорят* с tell: *tell the truth*."
        }
       ]
      }
     ],
     "why": "tell you, told us a story, ask questions, said he was tired, say goodbye, tell the truth.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "Том получил письмо от нового друга из Испании. Люси хочет всё узнать.",
      "lines": [
       {
        "who": 0,
        "t": "What did your new friend ___ in his letter?",
        "opts": [
         {
          "t": "say",
          "why": "Не сказано, кому, — значит, *say*: What did he say?",
          "ok": true
         },
         {
          "t": "tell",
          "why": "После tell нужно *кому*: tell you. Здесь «кому» нет — *say*."
         }
        ]
       },
       {
        "who": 1,
        "t": "He ___ me all about his school.",
        "opts": [
         {
          "t": "told",
          "why": "После пропуска — *кому* (me): *told* me.",
          "ok": true
         },
         {
          "t": "said",
          "why": "said me — так нельзя. «Рассказал мне» — *told me*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did he ___ you any jokes?",
        "opts": [
         {
          "t": "tell",
          "why": "*tell a joke* — рассказать шутку.",
          "ok": true
         },
         {
          "t": "say",
          "why": "Шутки *рассказывают* — tell jokes."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but they weren't very funny, to ___ the truth.",
        "opts": [
         {
          "t": "tell",
          "why": "*to tell the truth* — «по правде говоря».",
          "ok": true
         },
         {
          "t": "say",
          "why": "Правду *говорят* с tell: *tell the truth*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I ___ you a favour? Can I read the letter?",
        "opts": [
         {
          "t": "ask",
          "why": "*ask a favour* — попросить об одолжении.",
          "ok": true
         },
         {
          "t": "tell",
          "why": "Об одолжении *просят*: ask a favour."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure! Look, he ___ hello to you, too!",
        "opts": [
         {
          "t": "says",
          "why": "*say hello* — передать привет, поздороваться.",
          "ok": true
         },
         {
          "t": "tells",
          "why": "Привет передают с say: *says hello*."
         }
        ]
       }
      ],
      "why": "say (без «кому»), told me, tell jokes, tell the truth, ask a favour, say hello."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "say, tell или ask?",
   "say": "Впиши say, tell или ask в нужной форме.",
   "hint": "tell — правда, ложь, истории, разница; say — привет, до свидания; ask — вопрос, цена, просьба.",
   "items": [
    {
     "q": "Don't ___ lies, Tom! It's not nice.",
     "answers": [
      "tell"
     ],
     "why": "*tell lies* — лгать.",
     "wrong": [
      {
       "a": [
        "say",
        "said",
        "saying"
       ],
       "why": "Ложь — с tell: *tell lies*."
      },
      {
       "a": [
        "told",
        "tells",
        "telling"
       ],
       "why": "После Don't — глагол в начальной форме: *tell*."
      }
     ],
     "other": "Одно слово — глагол в начальной форме.",
     "retry": {
      "q": "Grandpa always ___ us funny stories about his trips.",
      "answers": [
       "tells",
       "told"
      ],
      "why": "*tell stories* — рассказывать истории: Grandpa always *tells* us stories.",
      "wrong": [
       {
        "a": [
         "says",
         "said"
        ],
        "why": "Истории — с tell, и после пропуска кому (us): *tells* us."
       },
       {
        "a": [
         "tell"
        ],
        "why": "Grandpa — он, один: *tells*, с -s."
       }
      ],
      "other": "Одно слово — глагол tell в нужной форме."
     }
    },
    {
     "q": "Excuse me, can I ___ you a question?",
     "answers": [
      "ask"
     ],
     "why": "*ask a question* — задать вопрос.",
     "wrong": [
      {
       "a": [
        "tell",
        "say"
       ],
       "why": "Вопрос *задают*: ask a question."
      },
      {
       "a": [
        "asked",
        "asking"
       ],
       "why": "После can — начальная форма: *ask*."
      }
     ],
     "other": "Одно слово — глагол в начальной форме.",
     "retry": {
      "q": "Anna ___ the shop assistant the price of the postcards.",
      "answers": [
       "asked",
       "asks"
      ],
      "why": "*ask the price* — спросить цену: Anna *asked* the shop assistant the price.",
      "wrong": [
       {
        "a": [
         "told",
         "tells",
         "said",
         "says"
        ],
        "why": "Цену *спрашивают*: ask the price."
       },
       {
        "a": [
         "ask"
        ],
        "why": "Anna — она: *asked* (или asks)."
       }
      ],
      "other": "Одно слово — глагол ask в нужной форме."
     }
    },
    {
     "q": "Lucy left the party without ___ goodbye.",
     "answers": [
      "saying"
     ],
     "why": "*say goodbye* — попрощаться. После without — форма с -ing: *saying*.",
     "wrong": [
      {
       "a": [
        "telling",
        "tell"
       ],
       "why": "Прощаются с say: *say goodbye*."
      },
      {
       "a": [
        "say",
        "said"
       ],
       "why": "После without нужна форма с -ing: *saying*."
      }
     ],
     "other": "Одно слово — глагол с -ing.",
     "retry": {
      "q": "These twins look the same. I can't ___ the difference between them.",
      "answers": [
       "tell"
      ],
      "why": "*tell the difference* — увидеть разницу, отличить.",
      "wrong": [
       {
        "a": [
         "say",
         "ask"
        ],
        "why": "Разницу «видят» с tell: *tell the difference*."
       },
       {
        "a": [
         "told",
         "telling"
        ],
        "why": "После can't — начальная форма: *tell*."
       }
      ],
      "other": "Одно слово — глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини сочетание с переводом.",
   "hint": "Обрати внимание на глагол: tell the time и ask the time — разные вещи.",
   "items": [
    {
     "pairs": [
      {
       "l": "tell the time",
       "r": "определять время по часам",
       "why": "*tell the time* — уметь узнать время по часам."
      },
      {
       "l": "ask the time",
       "r": "спросить, который час",
       "why": "*ask the time* — спросить, который час."
      },
      {
       "l": "say a prayer",
       "r": "помолиться",
       "why": "*say a prayer* — помолиться."
      },
      {
       "l": "tell someone's fortune",
       "r": "предсказать судьбу",
       "why": "*tell someone's fortune* — предсказать кому-то судьбу."
      },
      {
       "l": "ask after somebody",
       "r": "справиться о ком-то",
       "why": "*ask after somebody* — спросить, как у кого-то дела."
      },
      {
       "l": "say no more",
       "r": "всё понятно, можешь не продолжать",
       "why": "*say no more* — «больше ни слова, я понял»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "tell one from another",
        "r": "отличить одно от другого",
        "why": "*tell one from another* — отличить одно от другого."
       },
       {
        "l": "ask around",
        "r": "поспрашивать у разных людей",
        "why": "*ask around* — поспрашивать у разных людей."
       },
       {
        "l": "say for sure",
        "r": "сказать наверняка",
        "why": "*say for sure* (for certain) — сказать наверняка."
       },
       {
        "l": "tell a lie",
        "r": "солгать",
        "why": "*tell a lie* — солгать."
       },
       {
        "l": "ask a favour",
        "r": "попросить об одолжении",
        "why": "*ask a favour* — попросить об одолжении."
       },
       {
        "l": "say a few words",
        "r": "сказать пару слов",
        "why": "*say a few words* — сказать несколько слов (например, речь)."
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
   "hint": "said / say — без «кому» (или с to). told / tell — всегда с «кому» сразу после глагола.",
   "items": [
    {
     "s": "Kate said me that she was tired.",
     "bad": 1,
     "fix": [
      "told"
     ],
     "why": "После глагола сразу *кому* (me) — значит, *told* me.",
     "wrong": [
      {
       "a": [
        "tell",
        "tells"
       ],
       "why": "Речь о прошлом (was tired): *told*."
      }
     ],
     "retry": {
      "s": "The guide said us a story about the castle.",
      "bad": 2,
      "fix": [
       "told"
      ],
      "why": "*tell a story* — рассказать историю, и после глагола — кому (us): *told* us.",
      "wrong": [
       {
        "a": [
         "tell",
         "tells"
        ],
        "why": "Речь о прошлом: *told*."
       }
      ]
     }
    },
    {
     "s": "Ben told that he had lost his passport.",
     "bad": 1,
     "fix": [
      "said"
     ],
     "why": "После told обязательно *кому*. Здесь «кому» нет — *said*.",
     "wrong": [
      {
       "a": [
        "say",
        "says"
       ],
       "why": "Речь о прошлом (had lost): *said*."
      }
     ],
     "retry": {
      "s": "Lucy told that she liked her host family.",
      "bad": 1,
      "fix": [
       "said"
      ],
      "why": "После told обязательно *кому*. Здесь «кому» нет — *said*.",
      "wrong": [
       {
        "a": [
         "say",
         "says"
        ],
        "why": "Речь о прошлом (liked): *said*."
       }
      ]
     }
    },
    {
     "s": "Please say me the truth!",
     "bad": 1,
     "fix": [
      "tell"
     ],
     "why": "*tell the truth* — говорить правду, и «кому» (me) сразу после tell.",
     "wrong": [
      {
       "a": [
        "told"
       ],
       "why": "Это просьба — нужна начальная форма: *tell*."
      }
     ],
     "retry": {
      "s": "Can I say you a secret?",
      "bad": 2,
      "fix": [
       "tell"
      ],
      "why": "*tell a secret* — рассказать секрет, и «кому» (you) сразу после tell.",
      "wrong": [
       {
        "a": [
         "told"
        ],
        "why": "После can — начальная форма: *tell*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "say hello, goodbye, nothing, a few words; tell the truth, a lie, a story, a joke, a secret; ask a question, a favour.",
   "items": [
    {
     "q": "Три слова говорятся с TELL, а одно — нет. Какое лишнее?",
     "cards": [
      {
       "t": "goodbye",
       "ok": true,
       "why": "Лишнее: прощаются с say — *say goodbye*."
      },
      {
       "t": "the truth",
       "why": "*tell the truth* — говорить правду."
      },
      {
       "t": "a joke",
       "why": "*tell a joke* — рассказать шутку."
      },
      {
       "t": "a secret",
       "why": "*tell a secret* — рассказать секрет."
      }
     ],
     "why": "goodbye — с say, остальные — с tell.",
     "retry": {
      "q": "Три слова говорятся с TELL, а одно — нет. Какое лишнее?",
      "cards": [
       {
        "t": "a question",
        "ok": true,
        "why": "Лишнее: вопрос задают с ask — *ask a question*."
       },
       {
        "t": "a lie",
        "why": "*tell a lie* — солгать."
       },
       {
        "t": "a story",
        "why": "*tell a story* — рассказать историю."
       },
       {
        "t": "the difference",
        "why": "*tell the difference* — увидеть разницу."
       }
      ],
      "why": "a question — с ask, остальные — с tell."
     }
    },
    {
     "q": "Три слова говорятся с SAY, а одно — нет. Какое лишнее?",
     "cards": [
      {
       "t": "a favour",
       "ok": true,
       "why": "Лишнее: об одолжении просят — *ask a favour*."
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
      }
     ],
     "why": "a favour — с ask, остальные — с say.",
     "retry": {
      "q": "Три слова говорятся с SAY, а одно — нет. Какое лишнее?",
      "cards": [
       {
        "t": "the truth",
        "ok": true,
        "why": "Лишнее: правду говорят с tell — *tell the truth*."
       },
       {
        "t": "good morning",
        "why": "*say good morning* — сказать «доброе утро»."
       },
       {
        "t": "something",
        "why": "*say something* — сказать что-нибудь."
       },
       {
        "t": "so",
        "why": "*say so* — так и сказать."
       }
      ],
      "why": "the truth — с tell, остальные — с say."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "told + кому без to; said — без «кому» или said to; и проверь сочетания: tell lies, say goodbye, ask a favour.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "told me / said to me; tell the truth, tell lies; say goodbye; ask a favour.",
     "rows": [
      {
       "s": "She told me she was hungry.",
       "ok": true,
       "why": "told + кому (me) — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "He said me the answer.",
       "ok": false,
       "why": "«Сказал мне ответ» — *told me* the answer.",
       "brief": "Нужно told me."
      },
      {
       "s": "Tom said to Lucy that he was sorry.",
       "ok": true,
       "why": "*said to* + кому — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Can I ask you a favour?",
       "ok": true,
       "why": "*ask a favour* — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Don't say lies!",
       "ok": false,
       "why": "Ложь — с tell: Don't *tell* lies!",
       "brief": "Нужно tell lies."
      },
      {
       "s": "Kate told to me that she was late.",
       "ok": false,
       "why": "После told «кому» — без to: Kate *told me*.",
       "brief": "Нужно told me."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "told me / said to me; tell stories; say goodbye; ask a question; tell the time.",
      "rows": [
       {
        "s": "Ben said that the film was great.",
        "ok": true,
        "why": "said без «кому» — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Anna told that she was tired.",
        "ok": false,
        "why": "После told нужно *кому*. Без него — *said*: Anna said that she was tired.",
        "brief": "Нужно said."
       },
       {
        "s": "Grandma always tells us stories.",
        "ok": true,
        "why": "*tell stories* + кому (us) — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "He left without telling goodbye.",
        "ok": false,
        "why": "Прощаются с say: without *saying* goodbye.",
        "brief": "Нужно saying."
       },
       {
        "s": "I asked the guide a question.",
        "ok": true,
        "why": "*ask a question* — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Can you say me the time?",
        "ok": false,
        "why": "«Скажи мне» — *tell me*: Can you tell me the time?",
        "brief": "Нужно tell me."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "said to me ↔ told me",
   "hint": "said to me = told me. Не путай: told — без to, said — без «кому» или с to. Если перед тобой кавычки — не забудь шаг назад во времени.",
   "items": [
    {
     "src": "\"I'm tired,\" Anna said to me. → Anna told me …",
     "task": "Перепиши, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Anna told me that she was tired.",
      "Anna told me she was tired."
     ],
     "why": "told me + шаг назад во времени: am → *was*, I → *she*.",
     "wrong": [
      {
       "a": [
        "Anna told me that she is tired.",
        "Anna told me she is tired."
       ],
       "why": "После told время делает шаг назад: am → *was*."
      },
      {
       "a": [
        "Anna told me that I was tired.",
        "Anna told me I was tired."
       ],
       "why": "Анна говорила о себе: I → *she*."
      }
     ],
     "other": "Anna told me (that) she …",
     "retry": {
      "src": "\"I'm hungry,\" Ben said to us. → Ben told us …",
      "task": "Перепиши, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Ben told us that he was hungry.",
       "Ben told us he was hungry."
      ],
      "why": "told us + шаг назад во времени: am → *was*, I → *he*.",
      "wrong": [
       {
        "a": [
         "Ben told us that he is hungry.",
         "Ben told us he is hungry."
        ],
        "why": "После told время делает шаг назад: am → *was*."
       },
       {
        "a": [
         "Ben told us that I was hungry.",
         "Ben told us I was hungry."
        ],
        "why": "Бен говорил о себе: I → *he*."
       }
      ],
      "other": "Ben told us (that) he …"
     }
    },
    {
     "src": "Tom said to me that he liked London. → Tom told …",
     "task": "Перепиши, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Tom told me that he liked London.",
      "Tom told me he liked London."
     ],
     "why": "said to me = *told me*, без to.",
     "wrong": [
      {
       "a": [
        "Tom told to me that he liked London.",
        "Tom told to me he liked London."
       ],
       "why": "После told «кому» идёт без to: *told me*."
      },
      {
       "a": [
        "Tom told that he liked London.",
        "Tom told he liked London."
       ],
       "why": "После told обязательно *кому*: told *me*."
      }
     ],
     "other": "Tom told me …",
     "retry": {
      "src": "Lucy said to her mum that she was fine. → Lucy told …",
      "task": "Перепиши, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Lucy told her mum that she was fine.",
       "Lucy told her mum she was fine."
      ],
      "why": "said to her mum = *told her mum*, без to.",
      "wrong": [
       {
        "a": [
         "Lucy told to her mum that she was fine.",
         "Lucy told to her mum she was fine."
        ],
        "why": "После told «кому» идёт без to: *told her mum*."
       },
       {
        "a": [
         "Lucy told that she was fine.",
         "Lucy told she was fine."
        ],
        "why": "После told обязательно *кому*: told *her mum*."
       }
      ],
      "other": "Lucy told her mum …"
     }
    },
    {
     "src": "Kate told us that the museum was closed. → Kate said …",
     "task": "Перепиши, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Kate said to us that the museum was closed.",
      "Kate said to us the museum was closed.",
      "Kate said that the museum was closed.",
      "Kate said the museum was closed."
     ],
     "why": "told us = *said to us*; to us можно и не говорить: Kate said (that) the museum was closed.",
     "wrong": [
      {
       "a": [
        "Kate said us that the museum was closed.",
        "Kate said us the museum was closed."
       ],
       "why": "said us — так нельзя. Либо *said to us*, либо просто *said*."
      }
     ],
     "other": "Kate said (to us) …",
     "retry": {
      "src": "Mr Hill told me that the bus was late. → Mr Hill said …",
      "task": "Перепиши, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Mr Hill said to me that the bus was late.",
       "Mr Hill said to me the bus was late.",
       "Mr Hill said that the bus was late.",
       "Mr Hill said the bus was late."
      ],
      "why": "told me = *said to me*; to me можно и не говорить: Mr Hill said (that) the bus was late.",
      "wrong": [
       {
        "a": [
         "Mr Hill said me that the bus was late.",
         "Mr Hill said me the bus was late."
        ],
        "why": "said me — так нельзя. Либо *said to me*, либо просто *said*."
       }
      ],
      "other": "Mr Hill said (to me) …"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "tell a joke, tell the truth, say goodbye, ask a question.",
   "items": [
    {
     "ru": "Бен рассказал нам смешную шутку.",
     "words": [
      "Ben",
      "told",
      "us",
      "a",
      "funny",
      "joke"
     ],
     "extra": [
      "said"
     ],
     "extraWhy": {
      "said": "Шутки *рассказывают* — tell a joke, и после told — кому (us)."
     },
     "answer": "Ben told us a funny joke.",
     "why": "*tell a joke* + кому: Ben told us a funny joke.",
     "other": "Начни с Ben told us…",
     "retry": {
      "ru": "Анна попрощалась с друзьями.",
      "words": [
       "Anna",
       "said",
       "goodbye",
       "to",
       "her",
       "friends"
      ],
      "extra": [
       "told"
      ],
      "extraWhy": {
       "told": "Прощаются с say: *say goodbye* to …"
      },
      "answer": "Anna said goodbye to her friends.",
      "why": "*say goodbye to* + кому: Anna said goodbye to her friends.",
      "other": "Начни с Anna said goodbye…"
     }
    },
    {
     "ru": "Можно задать тебе вопрос?",
     "words": [
      "Can",
      "I",
      "ask",
      "you",
      "a",
      "question"
     ],
     "extra": [
      "tell"
     ],
     "extraWhy": {
      "tell": "Вопрос *задают* — ask a question."
     },
     "answer": "Can I ask you a question?",
     "why": "*ask a question*: Can I ask you a question?",
     "other": "Начни с Can I…",
     "retry": {
      "ru": "Скажи мне правду, пожалуйста.",
      "words": [
       "Please",
       "tell",
       "me",
       "the",
       "truth"
      ],
      "extra": [
       "say"
      ],
      "extraWhy": {
       "say": "Правду говорят с tell, и «кому» (me) — сразу после tell."
      },
      "answer": "Please tell me the truth.",
      "why": "*tell the truth* + кому: Please tell me the truth.",
      "other": "Начни с Please tell me…",
      "alt": [
       "Tell me the truth, please."
      ]
     }
    }
   ]
  }
 ]
};
