/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-will-shall",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Future Simple (will)",
 "title": "Maybe I'll… и Shall I / we…?",
 "video": "10+/Will (Future Simple) forms and meanings.mp4",
 "memo": {
  "rule": "Ещё не решил(а), что будешь делать, — *Maybe I'll…* / *Perhaps I'll…*. Предлагаешь помощь или что-то сделать вместе — *Shall I…? / Shall we…?* Просишь совета — *What shall I…?*",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Не решил(а)",
     "{p:Maybe} I{b:'ll} + V\n{p:Perhaps} I{b:'ll} + V",
     "{p:Maybe} I{b:'ll} invite Kate too.\nМожет, я позову и Кейт."
    ],
    [
     "Предлагаю помощь",
     "{p:Shall I} + V?",
     "{p:Shall I} carry your bag?\nДонести твою сумку?"
    ],
    [
     "Предлагаю вместе",
     "{p:Shall we} + V?",
     "{p:Shall we} go to the cinema?\nДавай сходим в кино?"
    ],
    [
     "Прошу совета",
     "What / Where…\n{p:shall I / we} + V?",
     "What {p:shall I} buy Mum for her birthday?\nЧто мне подарить маме на день рождения?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Shall you help me?",
    "good": "Will you help me?",
    "why": "*Shall* — только с I и we. Просишь другого — *Will you…?*"
   },
   {
    "bad": "Maybe I go to the party.",
    "good": "Maybe I'll go to the party.",
    "why": "Ещё не решил(а) — *Maybe I'll* + V."
   },
   {
    "bad": "What I shall wear?",
    "good": "What shall I wear?",
    "why": "В вопросе *shall* стоит перед I."
   }
  ],
  "remember": "Предлагаешь или просишь совета — {p:Shall} с *I* и *we*, в вопросе: Shall I…? Shall we…? What shall I…?",
  "note": "Maybe и perhaps значат «может быть» и обычно стоят в начале: Maybe I'll…, Perhaps I'll… После will и shall — глагол без to и без ‑s.",
  "examples": [
   {
    "en": "Shall I help you with the washing-up?",
    "ru": "Помочь тебе помыть посуду?"
   },
   {
    "en": "Shall we have a party for Grandpa's birthday?",
    "ru": "Давай устроим праздник на дедушкин день рождения?"
   },
   {
    "en": "Where shall we meet?",
    "ru": "Где нам встретиться?"
   },
   {
    "en": "I don't know yet. Perhaps I'll study medicine.",
    "ru": "Я ещё не знаю. Может быть, буду изучать медицину."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "q": "It's so hot in here. ___ open the window?",
     "opts": [
      {
       "t": "Shall I",
       "why": "Предлагаешь сделать сам — *Shall I* open…?",
       "ok": true
      },
      {
       "t": "Will I",
       "why": "Так помощь не предлагают. Предлагаешь сделать сам — *Shall I…?*"
      },
      {
       "t": "Do I",
       "why": "*Do I open…?* — вопрос о привычке. Предложение помочь — *Shall I…?*"
      }
     ],
     "retry": {
      "q": "Your bags look heavy. ___ carry one for you?",
      "opts": [
       {
        "t": "Shall I",
        "why": "Предлагаешь помочь — *Shall I* carry…?",
        "ok": true
       },
       {
        "t": "Will I",
        "why": "Так помощь не предлагают. Предлагаешь помочь — *Shall I…?*"
       },
       {
        "t": "Do I",
        "why": "*Do I carry…?* — вопрос о привычке. Предложение помочь — *Shall I…?*"
       }
      ]
     }
    },
    {
     "q": "It's Saturday tomorrow. ___ go bowling with Dan and Ella?",
     "opts": [
      {
       "t": "Shall we",
       "why": "Предлагаешь сделать вместе — *Shall we* go…?",
       "ok": true
      },
      {
       "t": "Will we",
       "why": "Так не предлагают. Сделать что-то вместе — *Shall we…?*"
      },
      {
       "t": "Do we",
       "why": "*Do we go…?* — вопрос о привычке. Предложение — *Shall we…?*"
      }
     ],
     "retry": {
      "q": "We haven't seen Grandma for ages. ___ visit her on Sunday?",
      "opts": [
       {
        "t": "Shall we",
        "why": "Предлагаешь сделать вместе — *Shall we* visit…?",
        "ok": true
       },
       {
        "t": "Will we",
        "why": "Так не предлагают. Сделать что-то вместе — *Shall we…?*"
       },
       {
        "t": "Do we",
        "why": "*Do we visit…?* — вопрос о привычке. Предложение — *Shall we…?*"
       }
      ]
     }
    },
    {
     "q": "I'm not sure what to do this weekend. Maybe I ___ my cousins.",
     "opts": [
      {
       "t": "will visit",
       "why": "Ещё не решил — *Maybe I'll (will)* + V.",
       "ok": true
      },
      {
       "t": "visit",
       "why": "Без will это звучит как привычка. Не решил — Maybe I *will visit*."
      },
      {
       "t": "am visiting",
       "why": "am visiting — значит, уже договорился. А он не уверен — Maybe I *will visit*."
      }
     ],
     "retry": {
      "q": "I haven't decided yet. Perhaps I ___ a party for my birthday.",
      "opts": [
       {
        "t": "will have",
        "why": "Ещё не решила — *Perhaps I'll (will)* + V.",
        "ok": true
       },
       {
        "t": "have",
        "why": "Без will это звучит как привычка. Не решила — Perhaps I *will have*."
       },
       {
        "t": "am having",
        "why": "am having — значит, уже всё решено. А она не решила — Perhaps I *will have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что делает говорящий?",
   "say": "Соедини фразу с тем, что делает говорящий.",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "pairs": [
      {
       "l": "Shall I make you a sandwich?",
       "r": "предлагает помочь",
       "why": "*Shall I…?* — предлагает сделать сам."
      },
      {
       "l": "Shall we watch a film tonight?",
       "r": "предлагает сделать вместе",
       "why": "*Shall we…?* — предлагает сделать вместе."
      },
      {
       "l": "What shall I say to her?",
       "r": "просит совета",
       "why": "*What shall I…?* — просит совета."
      },
      {
       "l": "Maybe I'll call him later.",
       "r": "ещё не решил(а)",
       "why": "*Maybe I'll…* — ещё не решено."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Shall I lend you my umbrella?",
        "r": "предлагает помочь",
        "why": "*Shall I…?* — предлагает сделать сам."
       },
       {
        "l": "Shall we meet at six?",
        "r": "предлагает сделать вместе",
        "why": "*Shall we…?* — предлагает встретиться."
       },
       {
        "l": "Where shall we go for the holidays?",
        "r": "просит совета",
        "why": "*Where shall we…?* — спрашивает совета."
       },
       {
        "l": "Perhaps I'll join the drama club.",
        "r": "ещё не решил(а)",
        "why": "*Perhaps I'll…* — ещё не решено."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши Maybe / Perhaps I'll… или Shall I / we… с глаголом из скобок.",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "q": "I don't know yet. Maybe I ___ (stay) at home tonight.",
     "answers": [
      "will stay",
      "'ll stay"
     ],
     "why": "Ещё не решил(а) — Maybe I *will (I'll) stay*.",
     "wrong": [
      {
       "a": [
        "stay",
        "stays"
       ],
       "why": "Без will это звучит как привычка. Не решил(а) — Maybe I *will stay*."
      },
      {
       "a": [
        "will to stay",
        "'ll to stay"
       ],
       "why": "После will — без to: will *stay*."
      },
      {
       "a": [
        "will stays",
        "'ll stays",
        "will staying"
       ],
       "why": "После will — начальная форма: will *stay*."
      }
     ],
     "other": "Нужно will stay ('ll stay).",
     "retry": {
      "q": "Perhaps I ___ (ask) Grandma for advice.",
      "answers": [
       "will ask",
       "'ll ask"
      ],
      "why": "Ещё не решил(а) — Perhaps I *will (I'll) ask*.",
      "wrong": [
       {
        "a": [
         "ask",
         "asks"
        ],
        "why": "Без will это звучит как привычка. Не решил(а) — Perhaps I *will ask*."
       },
       {
        "a": [
         "will to ask",
         "'ll to ask"
        ],
        "why": "После will — без to: will *ask*."
       },
       {
        "a": [
         "will asks",
         "'ll asks",
         "will asking"
        ],
        "why": "После will — начальная форма: will *ask*."
       }
      ],
      "other": "Нужно will ask ('ll ask)."
     }
    },
    {
     "q": "___ (we / order) a pizza tonight?",
     "answers": [
      "Shall we order"
     ],
     "why": "Предлагаешь сделать вместе — *Shall we order…?*",
     "wrong": [
      {
       "a": [
        "Will we order"
       ],
       "why": "Предлагаешь вместе — *Shall we…?*"
      },
      {
       "a": [
        "Do we order"
       ],
       "why": "Do we order…? — вопрос о привычке. Предложение — *Shall we order…?*"
      },
      {
       "a": [
        "We shall order"
       ],
       "why": "В вопросе shall стоит первым: *Shall we order…?*"
      }
     ],
     "other": "Нужно Shall we order.",
     "retry": {
      "q": "___ (I / bring) some snacks to the party?",
      "answers": [
       "Shall I bring"
      ],
      "why": "Предлагаешь помочь — *Shall I bring…?*",
      "wrong": [
       {
        "a": [
         "Will I bring"
        ],
        "why": "Предлагаешь сделать сам — *Shall I…?*"
       },
       {
        "a": [
         "Do I bring"
        ],
        "why": "Do I bring…? — вопрос о привычке. Предложение — *Shall I bring…?*"
       },
       {
        "a": [
         "I shall bring"
        ],
        "why": "В вопросе shall стоит первым: *Shall I bring…?*"
       }
      ],
      "other": "Нужно Shall I bring."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сюрприз для родителей",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "names": [
      "Zoe",
      "Ben"
     ],
     "scene": "Зоя и Бен думают, как поздравить родителей с годовщиной свадьбы.",
     "lines": [
      {
       "who": 0,
       "t": "Mum and Dad's wedding anniversary is on Saturday. What ___ we get them?",
       "opts": [
        {
         "t": "shall",
         "why": "Просишь совета — What *shall* we get…?",
         "ok": true
        },
        {
         "t": "will",
         "why": "Совета так не просят. Просишь совета — What *shall* we…?"
        },
        {
         "t": "do",
         "why": "*What do we get…?* — о привычке. Совет — What *shall* we…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "I'm not sure. Maybe ___ them a cake.",
       "opts": [
        {
         "t": "I'll bake",
         "why": "Ещё не решил — Maybe *I'll* bake.",
         "ok": true
        },
        {
         "t": "I bake",
         "why": "Без will это звучит как привычка. Не решил — Maybe *I'll* bake."
        },
        {
         "t": "I'll to bake",
         "why": "После will ('ll) — без to: I'll *bake*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great idea! ___ buy some flowers too?",
       "opts": [
        {
         "t": "Shall I",
         "why": "Предлагаешь сделать сама — *Shall I* buy…?",
         "ok": true
        },
        {
         "t": "Will I",
         "why": "Так помощь не предлагают. Предлагаешь сделать сама — *Shall I…?*"
        },
        {
         "t": "Do I",
         "why": "*Do I buy…?* — о привычке. Предложение — *Shall I…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, please! And ___ make a card together tonight?",
       "opts": [
        {
         "t": "shall we",
         "why": "Предлагаешь вместе — *shall we* make…?",
         "ok": true
        },
        {
         "t": "will we",
         "why": "Так не предлагают. Вместе — *shall we…?*"
        },
        {
         "t": "do we",
         "why": "*do we make…?* — о привычке. Предложение — *shall we…?*"
        }
       ]
      }
     ],
     "why": "What shall we get? — совет; Maybe I'll bake — не решил; Shall I buy? — предлагаю сделать сама; shall we make? — вместе.",
     "retry": {
      "names": [
       "Amy",
       "Grandma"
      ],
      "scene": "Эми помогает бабушке перед приходом гостей.",
      "lines": [
       {
        "who": 1,
        "t": "Our guests are coming at six, and I haven't finished cooking."
       },
       {
        "who": 0,
        "t": "Don't worry, Grandma. ___ lay the table?",
        "opts": [
         {
          "t": "Shall I",
          "why": "Предлагаешь помочь — *Shall I* lay…?",
          "ok": true
         },
         {
          "t": "Will I",
          "why": "Так помощь не предлагают. Предлагаешь помочь — *Shall I…?*"
         },
         {
          "t": "Do I",
          "why": "*Do I lay…?* — о привычке. Предложение — *Shall I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, yes please. Then what ___ we do about dessert?",
        "opts": [
         {
          "t": "shall",
          "why": "Просишь совета — what *shall* we do…?",
          "ok": true
         },
         {
          "t": "will",
          "why": "Совета так не просят. Просишь совета — what *shall* we…?"
         },
         {
          "t": "do",
          "why": "*what do we do…?* — о привычке. Совет — what *shall* we…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm, maybe ___ an apple pie.",
        "opts": [
         {
          "t": "I'll make",
          "why": "Ещё не решила — maybe *I'll* make.",
          "ok": true
         },
         {
          "t": "I make",
          "why": "Без will это звучит как привычка. Не решила — maybe *I'll* make."
         },
         {
          "t": "I'll to make",
          "why": "После will ('ll) — без to: I'll *make*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lovely! ___ start now?",
        "opts": [
         {
          "t": "Shall we",
          "why": "Предлагаешь вместе — *Shall we* start?",
          "ok": true
         },
         {
          "t": "Will we",
          "why": "Так не предлагают. Вместе — *Shall we…?*"
         },
         {
          "t": "Do we",
          "why": "*Do we start?* — о привычке. Предложение — *Shall we…?*"
         }
        ]
       }
      ],
      "why": "Shall I lay? — помощь; what shall we do? — совет; maybe I'll make — не решила; Shall we start? — вместе."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Что делает говорящий?",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "cols": [
      "Предлагаю",
      "Прошу совета",
      "Ещё не решил(а)"
     ],
     "why": "Shall I / we + V? — предлагаю; What / Where shall I / we…? — прошу совета; Maybe / Perhaps I'll… — не решил(а).",
     "cards": [
      {
       "t": "Shall I wash the dishes?",
       "c": 0,
       "why": "*Shall I…?* — предлагаю помочь."
      },
      {
       "t": "Shall we invite Jake?",
       "c": 0,
       "why": "*Shall we…?* — предлагаю вместе."
      },
      {
       "t": "What shall I wear to the wedding?",
       "c": 1,
       "why": "*What shall I…?* — прошу совета."
      },
      {
       "t": "Where shall we meet?",
       "c": 1,
       "why": "*Where shall we…?* — прошу совета."
      },
      {
       "t": "Maybe I'll text her later.",
       "c": 2,
       "why": "*Maybe I'll…* — ещё не решил(а)."
      },
      {
       "t": "Perhaps I'll study abroad.",
       "c": 2,
       "why": "*Perhaps I'll…* — ещё не решил(а)."
      }
     ],
     "retry": {
      "cols": [
       "Предлагаю",
       "Прошу совета",
       "Ещё не решил(а)"
      ],
      "why": "Shall I / we + V? — предлагаю; What / Which shall I…? — прошу совета; Maybe / Perhaps I'll… — не решил(а).",
      "cards": [
       {
        "t": "Shall I take your coat?",
        "c": 0,
        "why": "*Shall I…?* — предлагаю помочь."
       },
       {
        "t": "Shall we play a board game?",
        "c": 0,
        "why": "*Shall we…?* — предлагаю вместе."
       },
       {
        "t": "What shall I tell my parents?",
        "c": 1,
        "why": "*What shall I…?* — прошу совета."
       },
       {
        "t": "Which dress shall I choose?",
        "c": 1,
        "why": "*Which… shall I…?* — прошу совета."
       },
       {
        "t": "Maybe I'll go to bed early.",
        "c": 2,
        "why": "*Maybe I'll…* — ещё не решил(а)."
       },
       {
        "t": "Perhaps I'll learn to cook.",
        "c": 2,
        "why": "*Perhaps I'll…* — ещё не решил(а)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Переделай, как сказано. I'll и I will засчитаем оба.",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "src": "Let's go for a walk in the park.",
     "task": "Предложи с Shall we: Shall we … ?",
     "answers": [
      "Shall we go for a walk in the park?"
     ],
     "why": "Предлагаешь вместе — *Shall we* + V…?",
     "wrong": [
      {
       "a": [
        "Will we go for a walk in the park?"
       ],
       "why": "Так не предлагают. Вместе — *Shall we…?*"
      },
      {
       "a": [
        "Shall we to go for a walk in the park?"
       ],
       "why": "После shall — без to: Shall we *go*…?"
      },
      {
       "a": [
        "We shall go for a walk in the park?"
       ],
       "why": "В вопросе shall стоит первым: *Shall we* go…?"
      }
     ],
     "other": "Нужно: Shall we go for a walk in the park?",
     "retry": {
      "src": "Let's have a picnic on Sunday.",
      "task": "Предложи с Shall we: Shall we … ?",
      "answers": [
       "Shall we have a picnic on Sunday?"
      ],
      "why": "Предлагаешь вместе — *Shall we* + V…?",
      "wrong": [
       {
        "a": [
         "Will we have a picnic on Sunday?"
        ],
        "why": "Так не предлагают. Вместе — *Shall we…?*"
       },
       {
        "a": [
         "Shall we to have a picnic on Sunday?"
        ],
        "why": "После shall — без to: Shall we *have*…?"
       },
       {
        "a": [
         "We shall have a picnic on Sunday?"
        ],
        "why": "В вопросе shall стоит первым: *Shall we* have…?"
       }
      ],
      "other": "Нужно: Shall we have a picnic on Sunday?"
     }
    },
    {
     "src": "Phone Sam later? I haven't decided yet. (Maybe I'll…)",
     "task": "Скажи, что ещё не решил(а): Maybe I'll … later.",
     "answers": [
      "Maybe I'll phone Sam later.",
      "Maybe I will phone Sam later."
     ],
     "why": "Не решил(а) — *Maybe I'll* + V.",
     "wrong": [
      {
       "a": [
        "Maybe I phone Sam later."
       ],
       "why": "Без will это звучит как привычка. Нужно *Maybe I'll* phone."
      },
      {
       "a": [
        "Maybe I'll to phone Sam later."
       ],
       "why": "После will ('ll) — без to: I'll *phone*."
      },
      {
       "a": [
        "Maybe I'll phones Sam later."
       ],
       "why": "После will ('ll) -s не ставят: I'll *phone*."
      }
     ],
     "other": "Нужно: Maybe I'll phone Sam later.",
     "retry": {
      "src": "Wear the red dress to the party? I haven't decided yet. (Perhaps I'll…)",
      "task": "Скажи, что ещё не решила: Perhaps I'll … to the party.",
      "answers": [
       "Perhaps I'll wear the red dress to the party.",
       "Perhaps I will wear the red dress to the party."
      ],
      "why": "Не решила — *Perhaps I'll* + V.",
      "wrong": [
       {
        "a": [
         "Perhaps I wear the red dress to the party."
        ],
        "why": "Без will это звучит как привычка. Нужно *Perhaps I'll* wear."
       },
       {
        "a": [
         "Perhaps I'll to wear the red dress to the party."
        ],
        "why": "После will ('ll) — без to: I'll *wear*."
       },
       {
        "a": [
         "Perhaps I'll wears the red dress to the party."
        ],
        "why": "После will ('ll) -s не ставят: I'll *wear*."
       }
      ],
      "other": "Нужно: Perhaps I'll wear the red dress to the party."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "q": "В трёх фразах предлагают помочь или сделать что-то вместе (Shall I / we…?). Какая — о том, что ещё не решено?",
     "cards": [
      {
       "t": "Maybe I'll stay at home.",
       "ok": true,
       "why": "Лишнее: *Maybe I'll…* — ещё не решил(а), это не предложение."
      },
      {
       "t": "Shall I get you a drink?",
       "why": "Подходит: *Shall I…?* — предлагаю помочь."
      },
      {
       "t": "Shall we dance?",
       "why": "Подходит: *Shall we…?* — предлагаю вместе."
      },
      {
       "t": "Shall I help you?",
       "why": "Подходит: *Shall I…?* — предлагаю помочь."
      }
     ],
     "why": "Shall I / we…? — предложения. Maybe I'll… — ещё не решено.",
     "retry": {
      "q": "В трёх фразах предлагают помочь или сделать что-то вместе (Shall I / we…?). Какая — о том, что ещё не решено?",
      "cards": [
       {
        "t": "Perhaps I'll ask Tom.",
        "ok": true,
        "why": "Лишнее: *Perhaps I'll…* — ещё не решил(а), это не предложение."
       },
       {
        "t": "Shall we start?",
        "why": "Подходит: *Shall we…?* — предлагаю вместе."
       },
       {
        "t": "Shall I call a taxi?",
        "why": "Подходит: *Shall I…?* — предлагаю помочь."
       },
       {
        "t": "Shall we order pizza?",
        "why": "Подходит: *Shall we…?* — предлагаю вместе."
       }
      ],
      "why": "Shall I / we…? — предложения. Perhaps I'll… — ещё не решено."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "s": "Shall you help me with this box?",
     "bad": 0,
     "fix": [
      "Will",
      "Would",
      "Can",
      "Could"
     ],
     "why": "*Shall* — только с I и we. Просишь другого — *Will* you help me…? (Подойдёт и Would / Can / Could you…?)",
     "wrong": [
      {
       "a": [
        "Do",
        "Are"
       ],
       "why": "Просишь другого — *Will you…?*"
      }
     ],
     "pick": {
      "2": "*help* — верно: начальная форма. Ошибка в первом слове.",
      "1": "*you* — на месте: просят его. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Shall you lend me your bike?",
      "bad": 0,
      "fix": [
       "Will",
       "Would",
       "Can",
       "Could"
      ],
      "why": "*Shall* — только с I и we. Просишь другого — *Will* you lend me…? (Подойдёт и Would / Can / Could you…?)",
      "wrong": [
       {
        "a": [
         "Do",
         "Are"
        ],
        "why": "Просишь другого — *Will you…?*"
       }
      ],
      "pick": {
       "2": "*lend* — верно: начальная форма. Ошибка в первом слове.",
       "1": "*you* — на месте: просят его. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "Maybe I go to the concert with my cousins.",
     "bad": 2,
     "fix": [
      "will go",
      "'ll go"
     ],
     "why": "Ещё не решил(а) — Maybe I *will (I'll) go*.",
     "wrong": [
      {
       "a": [
        "went",
        "going",
        "goes"
       ],
       "why": "Не решил(а) — Maybe I *'ll go*: will + начальная форма."
      }
     ],
     "pick": {
      "0": "*Maybe* — на месте. Не хватает will перед глаголом."
     },
     "retry": {
      "s": "Perhaps I invite Leo to my party.",
      "bad": 2,
      "fix": [
       "will invite",
       "'ll invite"
      ],
      "why": "Ещё не решил(а) — Perhaps I *will (I'll) invite*.",
      "wrong": [
       {
        "a": [
         "invited",
         "inviting",
         "invites"
        ],
        "why": "Не решил(а) — Perhaps I *'ll invite*: will + начальная форма."
       }
      ],
      "pick": {
       "0": "*Perhaps* — на месте. Не хватает will перед глаголом."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "ru": "Что мне подарить сестре на день рождения?",
     "words": [
      "What",
      "shall",
      "I",
      "get",
      "my",
      "sister",
      "for",
      "her",
      "birthday?"
     ],
     "extra": [
      "will"
     ],
     "answer": "What shall I get my sister for her birthday?",
     "why": "Просишь совета — What *shall I* get…?",
     "extraWhy": {
      "will": "Совета просят с shall: What shall I…? will лишнее."
     },
     "other": "Начни с What shall I …",
     "retry": {
      "ru": "Давай встретимся у кинотеатра?",
      "words": [
       "Shall",
       "we",
       "meet",
       "outside",
       "the",
       "cinema?"
      ],
      "extra": [
       "do"
      ],
      "answer": "Shall we meet outside the cinema?",
      "why": "Предлагаешь вместе — *Shall we* meet…?",
      "extraWhy": {
       "do": "Предложение — Shall we…? do лишнее."
      },
      "other": "Начни с Shall we …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Предлагаешь помочь — *Shall I…?* Предлагаешь сделать вместе — *Shall we…?* Просишь совета — *What / Where shall I (we)…?* Ещё не решил(а) — *Maybe / Perhaps I'll* + V.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Shall I make you a cup of tea?",
       "ok": true,
       "why": "Предлагаю помочь: Shall I make…? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Shall you open the door, please?",
       "ok": false,
       "why": "Shall — только с I и we. Просьба — *Will you* open the door?",
       "brief": "Нужно Will you."
      },
      {
       "s": "Maybe I'll join a sports club.",
       "ok": true,
       "why": "Не решил(а): Maybe I'll join. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "What I shall do?",
       "ok": false,
       "why": "В вопросе shall перед I: *What shall I do?*",
       "brief": "Нужно What shall I do?"
      },
      {
       "s": "Shall we go to the beach?",
       "ok": true,
       "why": "Предлагаю вместе: Shall we go…? Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Shall — только с I и we и в вопросе; не решил(а) — Maybe I'll + V.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Shall we go out for dinner?",
        "ok": true,
        "why": "Предлагаю вместе: Shall we go…? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Perhaps I go to the party.",
        "ok": false,
        "why": "Не решил(а) — *Perhaps I'll go* to the party.",
        "brief": "Нужно Perhaps I'll go."
       },
       {
        "s": "Where shall we put the presents?",
        "ok": true,
        "why": "Прошу совета: Where shall we…? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Maybe I'll to call him.",
        "ok": false,
        "why": "После will ('ll) — без to: Maybe I'll *call* him.",
        "brief": "Нужно без to."
       },
       {
        "s": "Shall I carry your shopping?",
        "ok": true,
        "why": "Предлагаю помочь: Shall I carry…? Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Shall — только с I и we и в вопросе; не решил(а) — Maybe I'll + V."
     }
    }
   ]
  }
 ]
};
