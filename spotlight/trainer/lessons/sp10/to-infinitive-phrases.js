/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-to-infinitive-phrases",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "what to buy, stay in and watch, to be honest: to во фразах",
 "memo": {
  "rule": "*Что* купить, *как* добраться — по-английски {p:what} {b:to buy}, {p:how} {b:to get}. Два глагола через *and / or* — {b:to} ставим только перед первым. И несколько готовых фраз с {b:to}.",
  "table": {
   "title": "Вопросительное слово + to V",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*что делать*",
     "{p:what} + {b:to V}",
     "I can't decide {p:what} {b:to buy}.\nНе могу решить, что купить."
    ],
    [
     "*как делать*",
     "{p:how} + {b:to V}",
     "Can you explain {p:how} {b:to use} it?\nОбъясни, как этим пользоваться."
    ],
    [
     "*куда, когда, какой, кого*",
     "{p:where / when / which / who} + {b:to V}",
     "Ask {p:where} {b:to pay}.\nСпроси, где платить."
    ]
   ]
  },
  "tables": [
   {
    "title": "Два глагола через and / or",
    "head": [
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "{b:to V} {p:and} V\n{b:to V} {p:or} V",
      "I want {b:to stay} in {p:and} {b:watch} a film.\nХочу остаться дома и посмотреть фильм.\n\nDo you want {b:to walk} {p:or} {b:take} the bus?\nТы хочешь пойти пешком или поехать на автобусе?"
     ]
    ]
   },
   {
    "title": "Готовые фразы — в начале предложения",
    "head": [
     "Фраза",
     "По-русски"
    ],
    "rows": [
     [
      "{b:To be honest}, …",
      "Честно говоря, …"
     ],
     [
      "{b:To tell you the truth}, …",
      "По правде говоря, …"
     ],
     [
      "{b:To begin with}, …",
      "Для начала, … / Во-первых, …"
     ],
     [
      "{b:To sum up}, …",
      "Подводя итог, …"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I can't decide what I buy.",
    "good": "I can't decide what to buy.",
    "why": "«Что купить» — what + to + глагол."
   },
   {
    "bad": "I want to stay in and watching a film.",
    "good": "I want to stay in and watch a film.",
    "why": "Второй глагол — в той же форме, что и первый, только без to."
   },
   {
    "bad": "To say you the truth, I've spent all my money.",
    "good": "To tell you the truth, I've spent all my money.",
    "why": "Фраза готовая: *to tell you the truth*."
   }
  ],
  "remember": "Чаще всего так говорят после глаголов {p:ask, decide, explain, find out, learn, want to know}: I want to know {p:where} {b:to go}.",
  "note": "После готовой фразы в начале предложения ставим запятую: *To be honest,* I don't like shopping.",
  "examples": [
   {
    "en": "Grandad taught me how to save money.",
    "ru": "Дедушка научил меня копить деньги."
   },
   {
    "en": "We found out where to buy cheap tickets.",
    "ru": "Мы узнали, где купить дешёвые билеты."
   },
   {
    "en": "Let's go to the market and look for a present.",
    "ru": "Давай сходим на рынок и поищем подарок."
   },
   {
    "en": "To be honest, I'm not keen on window shopping.",
    "ru": "Честно говоря, я не любитель разглядывать витрины."
   },
   {
    "en": "To sum up, pocket money teaches us how to manage money.",
    "ru": "Подводя итог, карманные деньги учат нас распоряжаться деньгами."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини фразу и перевод",
   "hint": "Готовые фразы с *to* — вводные слова в начале предложения. Вопросительное слово + to V — «что / как / где делать».",
   "items": [
    {
     "pairs": [
      {
       "l": "To be honest, …",
       "r": "Честно говоря, …",
       "why": "*to be honest* — «честно говоря»."
      },
      {
       "l": "To tell you the truth, …",
       "r": "По правде говоря, …",
       "why": "*to tell you the truth* — «по правде говоря»."
      },
      {
       "l": "To sum up, …",
       "r": "Подводя итог, …",
       "why": "*to sum up* — «подводя итог»."
      },
      {
       "l": "To begin with, …",
       "r": "Для начала, …",
       "why": "*to begin with* — «для начала, во-первых»."
      },
      {
       "l": "what to buy",
       "r": "что купить",
       "why": "what + to V — «что делать»: что купить."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "how to save money",
        "r": "как копить деньги",
        "why": "how + to V — «как делать»."
       },
       {
        "l": "where to go",
        "r": "куда пойти",
        "why": "where + to V — «куда / где»."
       },
       {
        "l": "when to start",
        "r": "когда начать",
        "why": "when + to V — «когда»."
       },
       {
        "l": "which one to choose",
        "r": "какой выбрать",
        "why": "which + to V — «какой из»."
       },
       {
        "l": "To sum up, …",
        "r": "Подводя итог, …",
        "why": "*to sum up* — «подводя итог»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "«Что / как / где делать» — вопросительное слово + *to* + глагол.",
   "items": [
    {
     "q": "I can't decide ___ for Mum's birthday.",
     "opts": [
      {
       "t": "what to buy",
       "ok": true,
       "why": "what + to V: *what to buy* — «что купить»."
      },
      {
       "t": "what buy",
       "why": "Пропущено to: *what to buy*."
      },
      {
       "t": "what buying",
       "why": "После what здесь нужно to + глагол: *what to buy*."
      }
     ],
     "retry": {
      "q": "Liz can't decide ___ to the school party.",
      "opts": [
       {
        "t": "what to wear",
        "ok": true,
        "why": "what + to V: *what to wear* — «что надеть»."
       },
       {
        "t": "what wear",
        "why": "Пропущено to: *what to wear*."
       },
       {
        "t": "what wearing",
        "why": "После what здесь нужно to + глагол: *what to wear*."
       }
      ]
     }
    },
    {
     "q": "Could you explain ___ this card machine?",
     "opts": [
      {
       "t": "how to use",
       "ok": true,
       "why": "how + to V: *how to use* — «как пользоваться»."
      },
      {
       "t": "how use",
       "why": "Пропущено to: *how to use*."
      },
      {
       "t": "how using",
       "why": "После how здесь нужно to + глагол: *how to use*."
      }
     ],
     "retry": {
      "q": "My cousin learnt ___ clothes from old jeans.",
      "opts": [
       {
        "t": "how to make",
        "ok": true,
        "why": "how + to V: *how to make* — «как делать»."
       },
       {
        "t": "how make",
        "why": "Пропущено to: *how to make*."
       },
       {
        "t": "how making",
        "why": "После how здесь нужно to + глагол: *how to make*."
       }
      ]
     }
    },
    {
     "q": "We found out ___ the cheapest concert tickets.",
     "opts": [
      {
       "t": "where to buy",
       "ok": true,
       "why": "where + to V: *where to buy* — «где купить»."
      },
      {
       "t": "where buy",
       "why": "Пропущено to: *where to buy*."
      },
      {
       "t": "where buying",
       "why": "После where здесь нужно to + глагол: *where to buy*."
      }
     ],
     "retry": {
      "q": "I asked the guide ___ the museum tickets.",
      "opts": [
       {
        "t": "where to get",
        "ok": true,
        "why": "where + to V: *where to get* — «где взять»."
       },
       {
        "t": "where get",
        "why": "Пропущено to: *where to get*."
       },
       {
        "t": "where getting",
        "why": "После where здесь нужно to + глагол: *where to get*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на субботу",
   "hint": "После *and / or* второй глагол — без to, в простой форме. Вопросительное слово + to V. Готовые фразы — с *to*.",
   "items": [
    {
     "names": [
      "Amy",
      "Jo"
     ],
     "scene": "Подруги решают, как провести субботу.",
     "lines": [
      {
       "who": 0,
       "t": "Jo, what shall we do on Saturday? I can't decide ___.",
       "opts": [
        {
         "t": "what to do",
         "ok": true,
         "why": "what + to V: *what to do* — «что делать»."
        },
        {
         "t": "what do",
         "why": "Пропущено to: *what to do*."
        },
        {
         "t": "what doing",
         "why": "После what здесь нужно to + глагол: *what to do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'd like to go to the shopping centre and ___ for some summer clothes.",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "После and второй глагол без to, в простой форме: to go … and *look*."
        },
        {
         "t": "looking",
         "why": "Второй глагол в той же форме, что и первый (to go): *look*, а не looking."
        },
        {
         "t": "looked",
         "why": "Это план на субботу, прошедшее время не подходит: to go … and *look*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___, I've spent almost all my pocket money.",
       "opts": [
        {
         "t": "To tell you the truth",
         "ok": true,
         "why": "Готовая фраза: *To tell you the truth* — «по правде говоря»."
        },
        {
         "t": "To say you the truth",
         "why": "Так не говорят. Готовая фраза: *To tell you the truth*."
        },
        {
         "t": "Tell you the truth",
         "why": "Пропущено to: *To tell you the truth*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Then do you want to stay at home or ___ to the park?",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После or второй глагол без to: stay … or *go*."
        },
        {
         "t": "going",
         "why": "Второй глагол в той же форме, что и первый (stay): *go*, а не going."
        },
        {
         "t": "went",
         "why": "Речь о планах, прошедшее время не подходит: stay … or *go*."
        }
       ]
      }
     ],
     "why": "what + to V: *what to do*; второй глагол после and / or — без to: to go … and *look*, to stay … or *go*; готовая фраза: *To tell you the truth*.",
     "retry": {
      "names": [
       "Tom",
       "Dan"
      ],
      "scene": "Друзья выбирают подарок на день рождения сестры Тома.",
      "lines": [
       {
        "who": 0,
        "t": "Dan, Meg's birthday is on Friday and I don't have a clue ___ for her.",
        "opts": [
         {
          "t": "what to get",
          "ok": true,
          "why": "what + to V: *what to get* — «что подарить»."
         },
         {
          "t": "what get",
          "why": "Пропущено to: *what to get*."
         },
         {
          "t": "what getting",
          "why": "После what здесь нужно to + глагол: *what to get*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___, I think she'd love a book. She reads all the time.",
        "opts": [
         {
          "t": "To be honest",
          "ok": true,
          "why": "Готовая фраза: *To be honest* — «честно говоря»."
         },
         {
          "t": "Be honest",
          "why": "*Be honest* — «будь честным», это просьба. Нужно *To be honest*."
         },
         {
          "t": "To honest",
          "why": "Пропущено be: *To be honest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea! Do you want to come with me and ___ one?",
        "opts": [
         {
          "t": "choose",
          "ok": true,
          "why": "После and второй глагол без to: come … and *choose*."
         },
         {
          "t": "choosing",
          "why": "Второй глагол в той же форме, что и первый (come): *choose*."
         },
         {
          "t": "chose",
          "why": "Речь о планах, прошедшее время не подходит: come … and *choose*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. But first ask your mum ___ to the bookshop. I've forgotten.",
        "opts": [
         {
          "t": "how to get",
          "ok": true,
          "why": "how + to V: *how to get* — «как добраться»."
         },
         {
          "t": "how get",
          "why": "Пропущено to: *how to get*."
         },
         {
          "t": "how getting",
          "why": "После how здесь нужно to + глагол: *how to get*."
         }
        ]
       }
      ],
      "why": "what / how + to V: *what to get*, *how to get*; второй глагол после and — без to: to come … and *choose*; готовая фраза: *To be honest*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши два слова",
   "hint": "Вопросительное слово из скобок + *to* + глагол.",
   "items": [
    {
     "q": "I learnt ___ (how / save) money from my grandad.",
     "answers": [
      "how to save"
     ],
     "why": "how + to V: *how to save* — «как копить».",
     "wrong": [
      {
       "a": [
        "how save"
       ],
       "why": "Пропущено to: *how to save*."
      },
      {
       "a": [
        "how saving"
       ],
       "why": "После how здесь нужно to + глагол: *how to save*."
      }
     ],
     "other": "Нужно: вопросительное слово + to + глагол.",
     "retry": {
      "q": "Gran taught me ___ (how / knit) a scarf.",
      "answers": [
       "how to knit"
      ],
      "why": "how + to V: *how to knit* — «как вязать».",
      "wrong": [
       {
        "a": [
         "how knit"
        ],
        "why": "Пропущено to: *how to knit*."
       },
       {
        "a": [
         "how knitting"
        ],
        "why": "После how здесь нужно to + глагол: *how to knit*."
       }
      ],
      "other": "Нужно: вопросительное слово + to + глагол."
     }
    },
    {
     "q": "Ask the shop assistant ___ (where / pay).",
     "answers": [
      "where to pay"
     ],
     "why": "where + to V: *where to pay* — «где платить».",
     "wrong": [
      {
       "a": [
        "where pay"
       ],
       "why": "Пропущено to: *where to pay*."
      },
      {
       "a": [
        "where paying"
       ],
       "why": "После where здесь нужно to + глагол: *where to pay*."
      }
     ],
     "other": "Нужно: вопросительное слово + to + глагол.",
     "retry": {
      "q": "Let's find out ___ (where / leave) our bikes.",
      "answers": [
       "where to leave"
      ],
      "why": "where + to V: *where to leave* — «где оставить».",
      "wrong": [
       {
        "a": [
         "where leave"
        ],
        "why": "Пропущено to: *where to leave*."
       },
       {
        "a": [
         "where leaving"
        ],
        "why": "После where здесь нужно to + глагол: *where to leave*."
       }
      ],
      "other": "Нужно: вопросительное слово + to + глагол."
     }
    },
    {
     "q": "We need to find out ___ (when / book) the tickets.",
     "answers": [
      "when to book"
     ],
     "why": "when + to V: *when to book* — «когда бронировать».",
     "wrong": [
      {
       "a": [
        "when book"
       ],
       "why": "Пропущено to: *when to book*."
      },
      {
       "a": [
        "when booking"
       ],
       "why": "После when здесь нужно to + глагол: *when to book*."
      }
     ],
     "other": "Нужно: вопросительное слово + to + глагол.",
     "retry": {
      "q": "The coach explained ___ (when / start) running.",
      "answers": [
       "when to start"
      ],
      "why": "when + to V: *when to start* — «когда начинать».",
      "wrong": [
       {
        "a": [
         "when start"
        ],
        "why": "Пропущено to: *when to start*."
       },
       {
        "a": [
         "when starting"
        ],
        "why": "После when здесь нужно to + глагол: *when to start*."
       }
      ],
      "other": "Нужно: вопросительное слово + to + глагол."
     }
    },
    {
     "q": "Meg can't decide ___ (which / choose): the red dress or the blue one.",
     "answers": [
      "which to choose",
      "which one to choose"
     ],
     "why": "which + to V: *which to choose* — «какое выбрать».",
     "wrong": [
      {
       "a": [
        "which choose",
        "which one choose"
       ],
       "why": "Пропущено to: *which to choose*."
      },
      {
       "a": [
        "which choosing"
       ],
       "why": "После which здесь нужно to + глагол: *which to choose*."
      }
     ],
     "other": "Нужно: вопросительное слово + to + глагол.",
     "retry": {
      "q": "I want to know ___ (who / ask) for help.",
      "answers": [
       "who to ask",
       "whom to ask"
      ],
      "why": "who + to V: *who to ask* — «кого спросить».",
      "wrong": [
       {
        "a": [
         "who ask"
        ],
        "why": "Пропущено to: *who to ask*."
       },
       {
        "a": [
         "who asking"
        ],
        "why": "После who здесь нужно to + глагол: *who to ask*."
       }
      ],
      "other": "Нужно: вопросительное слово + to + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "hint": "Готовая фраза стоит в начале предложения и отделяется запятой. Вопросительное слово + to V отвечает на «что / как / где делать?».",
   "items": [
    {
     "cols": [
      "Готовая фраза",
      "Вопросительное слово + to V"
     ],
     "why": "Готовые фразы — *to be honest*, *to tell you the truth*, *to sum up*, *to begin with*. Остальное — «что / как / где делать».",
     "cards": [
      {
       "t": "to be honest",
       "c": 0,
       "why": "*to be honest* — готовая фраза «честно говоря»."
      },
      {
       "t": "what to wear",
       "c": 1,
       "why": "what + to V — «что надеть»."
      },
      {
       "t": "to sum up",
       "c": 0,
       "why": "*to sum up* — готовая фраза «подводя итог»."
      },
      {
       "t": "how to get there",
       "c": 1,
       "why": "how + to V — «как туда добраться»."
      },
      {
       "t": "to tell you the truth",
       "c": 0,
       "why": "*to tell you the truth* — готовая фраза «по правде говоря»."
      },
      {
       "t": "where to go",
       "c": 1,
       "why": "where + to V — «куда пойти»."
      }
     ],
     "retry": {
      "cols": [
       "Готовая фраза",
       "Вопросительное слово + to V"
      ],
      "why": "Готовые фразы — *to begin with*, *to be honest*, *to sum up*, *to tell you the truth*. Остальное — «что / как / где делать».",
      "cards": [
       {
        "t": "to begin with",
        "c": 0,
        "why": "*to begin with* — готовая фраза «для начала»."
       },
       {
        "t": "when to leave",
        "c": 1,
        "why": "when + to V — «когда уходить»."
       },
       {
        "t": "to tell you the truth",
        "c": 0,
        "why": "*to tell you the truth* — готовая фраза «по правде говоря»."
       },
       {
        "t": "which one to choose",
        "c": 1,
        "why": "which + to V — «какой выбрать»."
       },
       {
        "t": "to sum up",
        "c": 0,
        "why": "*to sum up* — готовая фраза «подводя итог»."
       },
       {
        "t": "who to ask",
        "c": 1,
        "why": "who + to V — «кого спросить»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи короче",
   "hint": "Вопрос «What should I…?» превращается в *what* + *to* + глагол. Используй to — без should / can.",
   "items": [
    {
     "src": "Where should we go on Saturday? We can't decide.",
     "task": "С to, начни так: We can't decide …",
     "answers": [
      "We can't decide where to go on Saturday.",
      "We cannot decide where to go on Saturday.",
      "We can not decide where to go on Saturday."
     ],
     "why": "where + to V: We can't decide *where to go* on Saturday.",
     "wrong": [
      {
       "a": [
        "We can't decide where should we go on Saturday."
       ],
       "why": "В середине предложения порядок слов не вопросительный. А в этом задании нужно сказать короче: *where to go*."
      },
      {
       "a": [
        "We can't decide where we should go on Saturday."
       ],
       "why": "Так сказать можно, но в этом задании нужно короче, с to: *where to go*."
      },
      {
       "a": [
        "We can't decide where go on Saturday."
       ],
       "why": "Пропущено to: *where to go*."
      }
     ],
     "other": "Схема: We can't decide where to + глагол …",
     "retry": {
      "src": "What should I buy for Jo? I can't decide.",
      "task": "С to, начни так: I can't decide …",
      "answers": [
       "I can't decide what to buy for Jo.",
       "I cannot decide what to buy for Jo.",
       "I can not decide what to buy for Jo."
      ],
      "why": "what + to V: I can't decide *what to buy* for Jo.",
      "wrong": [
       {
        "a": [
         "I can't decide what should I buy for Jo."
        ],
        "why": "В середине предложения порядок слов не вопросительный. А в этом задании нужно сказать короче: *what to buy*."
       },
       {
        "a": [
         "I can't decide what I should buy for Jo."
        ],
        "why": "Так сказать можно, но в этом задании нужно короче, с to: *what to buy*."
       },
       {
        "a": [
         "I can't decide what buy for Jo."
        ],
        "why": "Пропущено to: *what to buy*."
       }
      ],
      "other": "Схема: I can't decide what to + глагол …"
     }
    },
    {
     "src": "How can I get to the shopping centre? Can you explain?",
     "task": "С to, начни так: Can you explain …",
     "answers": [
      "Can you explain how to get to the shopping centre?"
     ],
     "why": "how + to V: Can you explain *how to get* to the shopping centre?",
     "wrong": [
      {
       "a": [
        "Can you explain how can I get to the shopping centre?"
       ],
       "why": "В середине предложения порядок слов не вопросительный. А в этом задании нужно сказать короче: *how to get*."
      },
      {
       "a": [
        "Can you explain how I can get to the shopping centre?"
       ],
       "why": "Так сказать можно, но в этом задании нужно короче, с to: *how to get*."
      },
      {
       "a": [
        "Can you explain how get to the shopping centre?"
       ],
       "why": "Пропущено to: *how to get*."
      }
     ],
     "other": "Схема: Can you explain how to + глагол …?",
     "retry": {
      "src": "How do I open a bank account? Can you explain?",
      "task": "С to, начни так: Can you explain …",
      "answers": [
       "Can you explain how to open a bank account?"
      ],
      "why": "how + to V: Can you explain *how to open* a bank account?",
      "wrong": [
       {
        "a": [
         "Can you explain how do I open a bank account?"
        ],
        "why": "В середине предложения порядок слов не вопросительный. А в этом задании нужно сказать короче: *how to open*."
       },
       {
        "a": [
         "Can you explain how I open a bank account?"
        ],
        "why": "Так сказать можно, но в этом задании нужно короче, с to: *how to open*."
       },
       {
        "a": [
         "Can you explain how open a bank account?"
        ],
        "why": "Пропущено to: *how to open*."
       }
      ],
      "other": "Схема: Can you explain how to + глагол …?"
     }
    },
    {
     "src": "When should I start saving for a new bike? I want to know.",
     "task": "С to, начни так: I want to know …",
     "answers": [
      "I want to know when to start saving for a new bike."
     ],
     "why": "when + to V: I want to know *when to start* saving for a new bike.",
     "wrong": [
      {
       "a": [
        "I want to know when should I start saving for a new bike."
       ],
       "why": "В середине предложения порядок слов не вопросительный. А в этом задании нужно сказать короче: *when to start*."
      },
      {
       "a": [
        "I want to know when I should start saving for a new bike."
       ],
       "why": "Так сказать можно, но в этом задании нужно короче, с to: *when to start*."
      },
      {
       "a": [
        "I want to know when start saving for a new bike."
       ],
       "why": "Пропущено to: *when to start*."
      }
     ],
     "other": "Схема: I want to know when to + глагол …",
     "retry": {
      "src": "Who should I ask for help? I want to know.",
      "task": "С to, начни так: I want to know …",
      "answers": [
       "I want to know who to ask for help.",
       "I want to know whom to ask for help."
      ],
      "why": "who + to V: I want to know *who to ask* for help.",
      "wrong": [
       {
        "a": [
         "I want to know who should I ask for help."
        ],
        "why": "В середине предложения порядок слов не вопросительный. А в этом задании нужно сказать короче: *who to ask*."
       },
       {
        "a": [
         "I want to know who I should ask for help."
        ],
        "why": "Так сказать можно, но в этом задании нужно короче, с to: *who to ask*."
       },
       {
        "a": [
         "I want to know who ask for help."
        ],
        "why": "Пропущено to: *who to ask*."
       }
      ],
      "other": "Схема: I want to know who to + глагол …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спряталось to?",
   "hint": "Ищи второй глагол после *and / or*: to перед ним не пишут, но он «помнит» to перед первым глаголом.",
   "items": [
    {
     "task": "Нажми на все глаголы, перед которыми to опущено, потому что они идут вторыми после and / or.",
     "text": "This weekend I'd like to sleep late and read in bed. Then I'm going to tidy my room or help Dad in the garden. In the evening we plan to go out and have pizza.",
     "ok": [
      8,
      19,
      33
     ],
     "notes": {
      "5": "Перед *sleep* to есть: to sleep — это первый глагол.",
      "15": "Перед *tidy* to есть: to tidy — это первый глагол.",
      "30": "Перед *go* to есть: to go out — это первый глагол."
     },
     "why": "Второй глагол после *and / or* идёт без to: to sleep … and *read*, to tidy … or *help*, to go out … and *have*.",
     "retry": {
      "task": "Нажми на все глаголы, перед которыми to опущено, потому что они идут вторыми после and / or.",
      "text": "On Sunday Meg wants to visit her gran and take her some flowers. After that she hopes to go swimming or watch a film. In the evening she needs to finish her homework and pack her bag.",
      "ok": [
       9,
       21,
       34
      ],
      "notes": {
       "5": "Перед *visit* to есть: to visit — это первый глагол.",
       "19": "*go swimming* — «пойти поплавать», swimming идёт после go, а не после and / or.",
       "30": "Перед *finish* to есть: to finish — это первый глагол."
      },
      "why": "Второй глагол после *and / or* идёт без to: to visit … and *take*, to go … or *watch*, to finish … and *pack*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: вопросительное слово + *to* + глагол; второй глагол после and / or — простой, без -ing; готовые фразы — слово в слово.",
   "items": [
    {
     "s": "I can't decide what wear to the party.",
     "bad": 4,
     "fix": [
      "to wear"
     ],
     "why": "what + to V: *what to wear*.",
     "wrong": [
      {
       "a": [
        "wearing"
       ],
       "why": "После what здесь нужно to + глагол: *to wear*."
      }
     ],
     "pick": {
      "3": "*what* стоит правильно — после него не хватает to.",
      "2": "*decide* стоит правильно."
     },
     "retry": {
      "s": "We found out where buy cheap tickets.",
      "bad": 4,
      "fix": [
       "to buy"
      ],
      "why": "where + to V: *where to buy*.",
      "wrong": [
       {
        "a": [
         "buying"
        ],
        "why": "После where здесь нужно to + глагол: *to buy*."
       }
      ],
      "pick": {
       "3": "*where* стоит правильно — после него не хватает to.",
       "1": "*found out* стоит правильно."
      }
     }
    },
    {
     "s": "I'd like to stay at home and watching TV.",
     "bad": 7,
     "fix": [
      "watch"
     ],
     "why": "Второй глагол после *and* — в простой форме, как первый: to stay … and *watch*.",
     "wrong": [
      {
       "a": [
        "watched",
        "watches"
       ],
       "why": "Второй глагол — в той же форме, что и первый (stay): *watch*."
      }
     ],
     "pick": {
      "3": "*to stay* стоит правильно — ошибка во втором глаголе.",
      "6": "*and* стоит правильно."
     },
     "retry": {
      "s": "Do you want to walk or taking the bus?",
      "bad": 6,
      "fix": [
       "take"
      ],
      "why": "Второй глагол после *or* — в простой форме, как первый: to walk … or *take*.",
      "wrong": [
       {
        "a": [
         "took",
         "takes"
        ],
        "why": "Второй глагол — в той же форме, что и первый (walk): *take*."
       }
      ],
      "pick": {
       "4": "*to walk* стоит правильно — ошибка во втором глаголе.",
       "5": "*or* стоит правильно."
      }
     }
    },
    {
     "s": "To say you the truth, I've spent all my money.",
     "bad": 1,
     "fix": [
      "tell"
     ],
     "why": "Готовая фраза: *To tell you the truth*.",
     "wrong": [
      {
       "a": [
        "speak",
        "talk"
       ],
       "why": "Фраза готовая, слово в слово: *To tell you the truth*."
      }
     ],
     "pick": {
      "4": "*the truth* стоит правильно — ошибка в глаголе.",
      "6": "*spent* стоит правильно."
     },
     "retry": {
      "s": "To be honestly, I don't like shopping.",
      "bad": 2,
      "fix": [
       "honest"
      ],
      "why": "Готовая фраза: *To be honest*.",
      "wrong": [
       {
        "a": [
         "honesty"
        ],
        "why": "Фраза готовая, слово в слово: *To be honest*."
       }
      ],
      "pick": {
       "1": "*be* стоит правильно — ошибка в следующем слове.",
       "5": "*like* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Вопросительное слово + *to* + глагол; второй глагол после and / or — простой, без to; готовые фразы — слово в слово.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Проверь три вещи: to после вопросительного слова, форму второго глагола после and / or, готовые фразы.",
     "rows": [
      {
       "s": "She asked where to go.",
       "ok": true,
       "why": "where + to V — верно.",
       "brief": "Верно: where to go."
      },
      {
       "s": "We decided what buying.",
       "ok": false,
       "why": "После what нужно to + глагол: We decided *what to buy*.",
       "brief": "Нужно what to buy."
      },
      {
       "s": "I want to stay in and relax.",
       "ok": true,
       "why": "Второй глагол после and без to — верно.",
       "brief": "Верно: and relax."
      },
      {
       "s": "To sum up, saving money is a good habit.",
       "ok": true,
       "why": "*To sum up* — готовая фраза, верно.",
       "brief": "Верно."
      },
      {
       "s": "He learnt how ride a bike.",
       "ok": false,
       "why": "Пропущено to: He learnt *how to ride* a bike.",
       "brief": "Нужно how to ride."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Проверь три вещи: to после вопросительного слова, форму второго глагола после and / or, готовые фразы.",
      "rows": [
       {
        "s": "Can you explain how to use this app?",
        "ok": true,
        "why": "how + to V — верно.",
        "brief": "Верно: how to use."
       },
       {
        "s": "I can't decide which one choosing.",
        "ok": false,
        "why": "После which нужно to + глагол: *which one to choose*.",
        "brief": "Нужно which one to choose."
       },
       {
        "s": "Let's go out and buy some snacks.",
        "ok": true,
        "why": "Второй глагол после and без to — верно.",
        "brief": "Верно: and buy."
       },
       {
        "s": "Honest to be, I'm tired.",
        "ok": false,
        "why": "Порядок слов в готовой фразе: *To be honest*, I'm tired.",
        "brief": "Нужно To be honest."
       },
       {
        "s": "We need to find out when to leave.",
        "ok": true,
        "why": "when + to V — верно.",
        "brief": "Верно: when to leave."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Готовая фраза — в начале; «как добраться» — how + to V.",
   "items": [
    {
     "ru": "Честно говоря, я не люблю ходить по магазинам.",
     "words": [
      "To",
      "be",
      "honest,",
      "I",
      "don't",
      "like",
      "shopping"
     ],
     "extra": [
      "honestly"
     ],
     "extraWhy": {
      "honestly": "Фраза готовая: *To be honest*, без honestly."
     },
     "answer": "To be honest, I don't like shopping.",
     "why": "Готовая фраза в начале и запятая: *To be honest*, I don't like shopping.",
     "other": "Начни с To be honest …",
     "retry": {
      "ru": "По правде говоря, я потратил все свои деньги.",
      "words": [
       "To",
       "tell",
       "you",
       "the",
       "truth,",
       "I've",
       "spent",
       "all",
       "my",
       "money"
      ],
      "extra": [
       "say"
      ],
      "extraWhy": {
       "say": "Фраза готовая: *To tell you the truth* — с tell, не say."
      },
      "answer": "To tell you the truth, I've spent all my money.",
      "why": "Готовая фраза в начале и запятая: *To tell you the truth*, …",
      "other": "Начни с To tell you the truth …"
     }
    },
    {
     "ru": "Можешь объяснить, как добраться до вокзала?",
     "words": [
      "Can",
      "you",
      "explain",
      "how",
      "to",
      "get",
      "to",
      "the",
      "station"
     ],
     "extra": [
      "getting"
     ],
     "extraWhy": {
      "getting": "После how здесь нужно to + глагол: *to get*."
     },
     "answer": "Can you explain how to get to the station?",
     "why": "how + to V: Can you explain *how to get* to the station?",
     "other": "Начни с Can you explain …",
     "retry": {
      "ru": "Мы не можем решить, куда поехать летом.",
      "words": [
       "We",
       "can't",
       "decide",
       "where",
       "to",
       "go",
       "in",
       "the",
       "summer"
      ],
      "extra": [
       "going"
      ],
      "extraWhy": {
       "going": "После where здесь нужно to + глагол: *to go*."
      },
      "answer": "We can't decide where to go in the summer.",
      "why": "where + to V: We can't decide *where to go* in the summer.",
      "other": "Начни с We can't decide …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни перевод готовых фраз: to be honest, to tell you the truth, to begin with, to sum up.",
   "items": [
    {
     "q": "Три фразы значат «честно говоря / по правде говоря». Одна — нет. Найди её.",
     "why": "*To sum up* — «подводя итог», его говорят в конце. Остальные — «честно говоря».",
     "cards": [
      {
       "t": "To sum up, …",
       "ok": true,
       "why": "Лишнее: «подводя итог» — так заканчивают рассказ."
      },
      {
       "t": "To be honest, …",
       "why": "Подходит: «честно говоря»."
      },
      {
       "t": "To tell you the truth, …",
       "why": "Подходит: «по правде говоря»."
      },
      {
       "t": "Honestly, …",
       "why": "Подходит: «честно говоря»."
      }
     ],
     "retry": {
      "q": "Три фразы значат «подводя итог». Одна — нет. Найди её.",
      "why": "*To begin with* — «для начала», его говорят в начале. Остальные — «подводя итог».",
      "cards": [
       {
        "t": "To begin with, …",
        "ok": true,
        "why": "Лишнее: «для начала» — так начинают рассказ."
       },
       {
        "t": "To sum up, …",
        "why": "Подходит: «подводя итог»."
       },
       {
        "t": "In conclusion, …",
        "why": "Подходит: «в заключение»."
       },
       {
        "t": "All in all, …",
        "why": "Подходит: «в общем, в итоге»."
       }
      ]
     }
    }
   ]
  }
 ]
};
