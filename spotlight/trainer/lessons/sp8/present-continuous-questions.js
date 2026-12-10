/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-continuous-questions",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm not working, Are you…? — Yes, I am.",
 "memo": {
  "rule": "«Нет» — ставим {r:not} после am / is / are. Вопрос — переносим {p:Am / Is / Are} *в начало*. Глагол с -ing остаётся на месте.",
  "table": {
   "head": [
    "",
    "{r:−} Нет",
    "{p:?} Вопрос"
   ],
   "rows": [
    [
     "I",
     "I{r:'m not} reading.\nЯ не читаю.",
     "{p:Am} I sitting in your seat?\nЯ сижу на твоём месте?"
    ],
    [
     "{b:he, she, it}",
     "She {r:isn't} reading.\nОна не читает.",
     "{p:Is} she reading?\nОна читает?"
    ],
    [
     "you, we, they",
     "They {r:aren't} reading.\nОни не читают.",
     "{p:Are} they reading?\nОни читают?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Краткие ответы",
    "head": [
     "",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "I",
      "Yes, I {g:am}.",
      "No, I{r:'m not}."
     ],
     [
      "{b:he, she, it}",
      "Yes, she {g:is}.",
      "No, she {r:isn't}."
     ],
     [
      "you, we, they",
      "Yes, they {g:are}.",
      "No, they {r:aren't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I amn't watching TV.",
    "good": "I'm not watching TV.",
    "why": "*amn't* не бывает: I'm not."
   },
   {
    "bad": "Is she chat online?",
    "good": "Is she chatting online?",
    "why": "-ing остаётся и в вопросе."
   },
   {
    "bad": "Are you listening? — Yes, I'm.",
    "good": "Are you listening? — Yes, I am.",
    "why": "В ответе «да» не сокращаем: Yes, I *am*."
   }
  ],
  "remember": "В кратком ответе — тот же помощник, что в вопросе: *Is* he…? — Yes, he *is*. / No, he *isn't*.",
  "note": "Полные формы: I'm not = I am not, isn't = is not, aren't = are not.",
  "examples": [
   {
    "en": "I'm not sleeping, I'm reading.",
    "ru": "Я не сплю, я читаю."
   },
   {
    "en": "Is Ben chatting with Lucy? — Yes, he is.",
    "ru": "Бен болтает с Люси? — Да."
   },
   {
    "en": "Are your friends waiting for you? — No, they aren't.",
    "ru": "Тебя ждут друзья? — Нет."
   },
   {
    "en": "My sister isn't wearing her glasses today.",
    "ru": "Моя сестра сегодня не в очках."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "isn't, aren't или I'm not?",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся.",
   "items": [
    {
     "q": "Kate ___ listening to the teacher.",
     "opts": [
      {
       "t": "isn't",
       "ok": true,
       "why": "Kate — «она» → *isn't* listening."
      },
      {
       "t": "aren't",
       "why": "aren't — для you, we, they и «много». Kate — «она»: *isn't*."
      },
      {
       "t": "not",
       "why": "Одного not мало, нужен помощник: Kate *isn't* listening."
      }
     ],
     "retry": {
      "q": "The baby ___ sleeping.",
      "opts": [
       {
        "t": "isn't",
        "ok": true,
        "why": "baby — it → *isn't* sleeping."
       },
       {
        "t": "aren't",
        "why": "aren't — для you, we, they и «много». baby — it: *isn't*."
       },
       {
        "t": "not",
        "why": "Одного not мало, нужен помощник: The baby *isn't* sleeping."
       }
      ]
     }
    },
    {
     "q": "My friends ___ answering my messages.",
     "opts": [
      {
       "t": "aren't",
       "ok": true,
       "why": "friends — «они» → *aren't* answering."
      },
      {
       "t": "isn't",
       "why": "isn't — для he, she, it. friends — «они»: *aren't*."
      },
      {
       "t": "don't",
       "why": "don't / doesn't — помощники Present Simple. Здесь «прямо сейчас» с -ing — нужен *aren't*."
      }
     ],
     "retry": {
      "q": "We ___ having lunch now.",
      "opts": [
       {
        "t": "aren't",
        "ok": true,
        "why": "we → *aren't* having."
       },
       {
        "t": "isn't",
        "why": "isn't — для he, she, it. С we — *aren't*."
       },
       {
        "t": "don't",
        "why": "don't / doesn't — помощники Present Simple. Здесь «прямо сейчас» с -ing — нужен *aren't*."
       }
      ]
     }
    },
    {
     "q": "I ___ doing my homework right now.",
     "opts": [
      {
       "t": "am not",
       "ok": true,
       "why": "I → *am not* (коротко I'm not)."
      },
      {
       "t": "amn't",
       "why": "*amn't* не бывает. Правильно: I *am not* / I'm not."
      },
      {
       "t": "isn't",
       "why": "isn't — для he, she, it. С I — *am not*."
      }
     ],
     "retry": {
      "q": "I ___ watching TV, I'm reading.",
      "opts": [
       {
        "t": "am not",
        "ok": true,
        "why": "I → *am not* (коротко I'm not)."
       },
       {
        "t": "amn't",
        "why": "*amn't* не бывает. Правильно: I *am not* / I'm not."
       },
       {
        "t": "isn't",
        "why": "isn't — для he, she, it. С I — *am not*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Am, Is или Are?",
   "say": "С какого слова начнётся вопрос? Разложи по столбикам.",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся.",
   "items": [
    {
     "cols": [
      "Am …?",
      "Is …?",
      "Are …?"
     ],
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I* → Am I …?"
      },
      {
       "t": "Kate",
       "c": 1,
       "why": "Kate — «она» → *Is* Kate …?"
      },
      {
       "t": "the baby",
       "c": 1,
       "why": "the baby — it → *Is* the baby …?"
      },
      {
       "t": "your dad",
       "c": 1,
       "why": "your dad — «он» → *Is* your dad …?"
      },
      {
       "t": "you",
       "c": 2,
       "why": "*you* → Are you …?"
      },
      {
       "t": "your friends",
       "c": 2,
       "why": "your friends — «они» → *Are* your friends …?"
      },
      {
       "t": "we",
       "c": 2,
       "why": "*we* → Are we …?"
      },
      {
       "t": "Tom and Ben",
       "c": 2,
       "why": "Tom and Ben — их двое → *Are* Tom and Ben …?"
      }
     ],
     "why": "Am — только с I; Is — с he, she, it и одним; Are — с you, we, they и «много».",
     "retry": {
      "cols": [
       "Am …?",
       "Is …?",
       "Are …?"
      ],
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "*I* → Am I …?"
       },
       {
        "t": "it",
        "c": 1,
        "why": "*it* → Is it …?"
       },
       {
        "t": "Mark",
        "c": 1,
        "why": "Mark — «он» → *Is* Mark …?"
       },
       {
        "t": "your sister",
        "c": 1,
        "why": "your sister — «она» → *Is* your sister …?"
       },
       {
        "t": "they",
        "c": 2,
        "why": "*they* → Are they …?"
       },
       {
        "t": "your parents",
        "c": 2,
        "why": "your parents — «они» → *Are* your parents …?"
       },
       {
        "t": "the kids",
        "c": 2,
        "why": "the kids — «они» → *Are* the kids …?"
       }
      ],
      "why": "Am — только с I; Is — с he, she, it и одним; Are — с you, we, they и «много»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Одно или два слова в каждый пропуск.",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся. Краткий ответ — тот же помощник, что в вопросе: Is he…? — Yes, he *is*. / No, he *isn't*. В ответе «да» не сокращаем: Yes, I *am* (не I'm).",
   "items": [
    {
     "q": "___ your brother playing computer games again?",
     "answers": [
      "Is"
     ],
     "why": "brother — «он» → *Is* your brother playing…?",
     "wrong": [
      {
       "a": [
        "Are"
       ],
       "why": "Are — для you, we, they и «много». brother — «он»: *Is*."
      },
      {
       "a": [
        "Does"
       ],
       "why": "Does — помощник Present Simple. Здесь -ing («сейчас») — нужен *Is*."
      }
     ],
     "retry": {
      "q": "___ the children sleeping?",
      "answers": [
       "Are"
      ],
      "why": "children — «они» → *Are* the children sleeping?",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "Is — для he, she, it. children — «они»: *Are*."
       },
       {
        "a": [
         "Do"
        ],
        "why": "Do — помощник Present Simple. Здесь -ing («сейчас») — нужен *Are*."
       }
      ]
     }
    },
    {
     "q": "Ben ___ (not / listen) to me!",
     "answers": [
      "isn't listening",
      "is not listening",
      "'s not listening"
     ],
     "why": "Ben — «он» → *isn't* + listening.",
     "wrong": [
      {
       "a": [
        "isn't listenning"
       ],
       "why": "LISten — ударение в начале, n не удваиваем: *listening*."
      },
      {
       "a": [
        "doesn't listen",
        "does not listen"
       ],
       "why": "Здесь «прямо сейчас» — нужно *isn't listening*."
      },
      {
       "a": [
        "aren't listening",
        "are not listening"
       ],
       "why": "Ben — «он»: *isn't*, а не aren't."
      },
      {
       "a": [
        "isn't listen",
        "is not listen"
       ],
       "why": "После isn't глагол с -ing: *listening*."
      }
     ],
     "retry": {
      "q": "My parents ___ (not / watch) TV.",
      "answers": [
       "aren't watching",
       "are not watching",
       "'re not watching"
      ],
      "why": "parents — «они» → *aren't* + watching.",
      "wrong": [
       {
        "a": [
         "don't watch",
         "do not watch"
        ],
        "why": "Здесь «прямо сейчас» — нужно *aren't watching*."
       },
       {
        "a": [
         "isn't watching",
         "is not watching"
        ],
        "why": "parents — «они»: *aren't*, а не isn't."
       },
       {
        "a": [
         "aren't watch",
         "are not watch"
        ],
        "why": "После aren't глагол с -ing: *watching*."
       }
      ]
     }
    },
    {
     "q": "— Are you coming with us? — Yes, I ___.",
     "answers": [
      "am"
     ],
     "why": "Вопрос с Are you → ответ Yes, I *am*.",
     "wrong": [
      {
       "a": [
        "'m",
        "I'm"
       ],
       "why": "В ответе «да» не сокращаем: Yes, I *am*."
      },
      {
       "a": [
        "do"
       ],
       "why": "do — помощник Present Simple. Вопрос был с Are → Yes, I *am*."
      },
      {
       "a": [
        "are"
       ],
       "why": "Про себя (I) — *am*: Yes, I am."
      }
     ],
     "retry": {
      "q": "— Is Emma wearing her new dress? — No, she ___.",
      "answers": [
       "isn't",
       "is not",
       "'s not"
      ],
      "why": "Вопрос с Is → ответ No, she *isn't*.",
      "wrong": [
       {
        "a": [
         "doesn't",
         "does not"
        ],
        "why": "doesn't — помощник Present Simple. Вопрос был с Is → No, she *isn't*."
       },
       {
        "a": [
         "aren't",
         "are not"
        ],
        "why": "she — «она»: *isn't*, а не aren't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мама звонит домой",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся. Краткий ответ — тот же помощник, что в вопросе: Is he…? — Yes, he *is*. / No, he *isn't*. В ответе «да» не сокращаем: Yes, I *am* (не I'm).",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Мама звонит Джеку с работы.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! ___ you doing your homework?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "you → *Are* you doing…?"
        },
        {
         "t": "Is",
         "why": "Is — для he, she, it. С you — *Are*."
        },
        {
         "t": "Do",
         "why": "Do — помощник Present Simple. Здесь -ing («сейчас») — *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. It's maths.",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "Вопрос с Are you → Yes, I *am*."
        },
        {
         "t": "'m",
         "why": "В ответе «да» не сокращаем: Yes, I *am*."
        },
        {
         "t": "do",
         "why": "Вопрос был с Are, не с Do: Yes, I *am*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ Lucy helping you?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Lucy — «она» → *Is* Lucy helping…?"
        },
        {
         "t": "Are",
         "why": "Are — для you, we, they и «много». Lucy — «она»: *Is*."
        },
        {
         "t": "Does",
         "why": "Does — помощник Present Simple. Здесь -ing («сейчас») — *Is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, she ___. She's chatting with her friends online.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Вопрос с Is → No, she *isn't*."
        },
        {
         "t": "aren't",
         "why": "aren't — для you, we, they. she → *isn't*."
        },
        {
         "t": "doesn't",
         "why": "Вопрос был с Is, не с Does: No, she *isn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Dad? Is he cooking dinner?"
      },
      {
       "who": 1,
       "t": "He ___ cooking. He's sleeping on the sofa!",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "he → *isn't* cooking."
        },
        {
         "t": "doesn't",
         "why": "doesn't — помощник Present Simple. Здесь -ing — *isn't* cooking."
        },
        {
         "t": "not",
         "why": "Одного not мало, нужен помощник: He *isn't* cooking."
        }
       ]
      },
      {
       "who": 0,
       "t": "Typical! I'm coming home now."
      }
     ],
     "why": "Вопросы: Are you…? Is Lucy…? Ответы с тем же помощником: Yes, I am. No, she isn't. Отрицание: He isn't cooking.",
     "retry": {
      "names": [
       "Emma",
       "Sam"
      ],
      "scene": "Эмма и Сэм переписываются во время школьной экскурсии.",
      "lines": [
       {
        "who": 0,
        "t": "___ you sitting at the back of the bus?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "you → *Are* you sitting…?"
         },
         {
          "t": "Is",
          "why": "Is — для he, she, it. С you — *Are*."
         },
         {
          "t": "Do",
          "why": "Do — помощник Present Simple. Здесь -ing («сейчас») — *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, ___. I'm at the front with Mr Brown.",
        "opts": [
         {
          "t": "I'm not",
          "ok": true,
          "why": "Вопрос с Are you → No, *I'm not*."
         },
         {
          "t": "I amn't",
          "why": "*amn't* не бывает: No, *I'm not*."
         },
         {
          "t": "I don't",
          "why": "Вопрос был с Are, не с Do: No, *I'm not*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Ben and Lucy talking to you?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "Ben and Lucy — их двое → *Are*."
         },
         {
          "t": "Is",
          "why": "Is — для одного. Ben and Lucy — «они»: *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they ___. They're telling jokes.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Вопрос с Are → Yes, they *are*."
         },
         {
          "t": "'re",
          "why": "В ответе «да» не сокращаем: Yes, they *are*."
         },
         {
          "t": "do",
          "why": "Вопрос был с Are, не с Do: Yes, they *are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is Mr Brown listening?"
       },
       {
        "who": 1,
        "t": "No, he ___. He's looking at the map.",
        "opts": [
         {
          "t": "isn't",
          "ok": true,
          "why": "Вопрос с Is → No, he *isn't*."
         },
         {
          "t": "aren't",
          "why": "aren't — для you, we, they. he → *isn't*."
         },
         {
          "t": "doesn't",
          "why": "Вопрос был с Is, не с Does: No, he *isn't*."
         }
        ]
       }
      ],
      "why": "Вопросы: Are you…? Are Ben and Lucy…? Ответы с тем же помощником: No, I'm not. Yes, they are. No, he isn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи «нет»",
   "say": "Можно коротко (isn't, I'm not) или полностью (is not, am not).",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся.",
   "items": [
    {
     "src": "Tom is wearing a jacket.",
     "task": "Сделай предложение отрицательным.",
     "answers": [
      "Tom isn't wearing a jacket.",
      "Tom is not wearing a jacket.",
      "Tom's not wearing a jacket."
     ],
     "why": "После is ставим not: Tom *isn't* wearing.",
     "wrong": [
      {
       "a": [
        "Tom doesn't wearing a jacket.",
        "Tom doesn't wear a jacket."
       ],
       "why": "Здесь is + -ing — «нет» будет *isn't*: Tom isn't wearing."
      },
      {
       "a": [
        "Tom isn't wear a jacket.",
        "Tom is not wear a jacket."
       ],
       "why": "Глагол с -ing остаётся: isn't *wearing*."
      }
     ],
     "retry": {
      "src": "Lucy is texting her mum.",
      "task": "Сделай предложение отрицательным.",
      "answers": [
       "Lucy isn't texting her mum.",
       "Lucy is not texting her mum.",
       "Lucy's not texting her mum."
      ],
      "why": "После is ставим not: Lucy *isn't* texting.",
      "wrong": [
       {
        "a": [
         "Lucy doesn't texting her mum.",
         "Lucy doesn't text her mum."
        ],
        "why": "Здесь is + -ing — «нет» будет *isn't*: Lucy isn't texting."
       },
       {
        "a": [
         "Lucy isn't text her mum.",
         "Lucy is not text her mum."
        ],
        "why": "Глагол с -ing остаётся: isn't *texting*."
       }
      ]
     }
    },
    {
     "src": "I'm working on my project.",
     "task": "Сделай предложение отрицательным.",
     "answers": [
      "I'm not working on my project.",
      "I am not working on my project."
     ],
     "why": "После am ставим not: *I'm not* working.",
     "wrong": [
      {
       "a": [
        "I amn't working on my project."
       ],
       "why": "*amn't* не бывает: I'm not / I am not."
      },
      {
       "a": [
        "I don't working on my project.",
        "I don't work on my project."
       ],
       "why": "Здесь am + -ing — «нет» будет *I'm not*: I'm not working."
      }
     ],
     "retry": {
      "src": "I'm making a video.",
      "task": "Сделай предложение отрицательным.",
      "answers": [
       "I'm not making a video.",
       "I am not making a video."
      ],
      "why": "После am ставим not: *I'm not* making.",
      "wrong": [
       {
        "a": [
         "I amn't making a video."
        ],
        "why": "*amn't* не бывает: I'm not / I am not."
       },
       {
        "a": [
         "I don't making a video.",
         "I don't make a video."
        ],
        "why": "Здесь am + -ing — «нет» будет *I'm not*: I'm not making."
       }
      ]
     }
    },
    {
     "src": "We are waiting for the bus.",
     "task": "Сделай предложение отрицательным.",
     "answers": [
      "We aren't waiting for the bus.",
      "We are not waiting for the bus.",
      "We're not waiting for the bus."
     ],
     "why": "После are ставим not: We *aren't* waiting.",
     "wrong": [
      {
       "a": [
        "We isn't waiting for the bus.",
        "We is not waiting for the bus."
       ],
       "why": "we → *aren't*, а не isn't."
      },
      {
       "a": [
        "We don't waiting for the bus.",
        "We don't wait for the bus."
       ],
       "why": "Здесь are + -ing — «нет» будет *aren't*: We aren't waiting."
      }
     ],
     "retry": {
      "src": "The girls are playing volleyball.",
      "task": "Сделай предложение отрицательным.",
      "answers": [
       "The girls aren't playing volleyball.",
       "The girls are not playing volleyball."
      ],
      "why": "После are ставим not: The girls *aren't* playing.",
      "wrong": [
       {
        "a": [
         "The girls isn't playing volleyball.",
         "The girls is not playing volleyball."
        ],
        "why": "girls — «они» → *aren't*, а не isn't."
       },
       {
        "a": [
         "The girls don't playing volleyball.",
         "The girls don't play volleyball."
        ],
        "why": "Здесь are + -ing — «нет» будет *aren't*: The girls aren't playing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и краткий ответ",
   "say": "Найди к каждому вопросу подходящий ответ.",
   "hint": "Краткий ответ — тот же помощник, что в вопросе: Is he…? — Yes, he *is*. / No, he *isn't*. В ответе «да» не сокращаем: Yes, I *am* (не I'm). Смотри, кто в вопросе: you → I, Kate → she, your friends → they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you listening to me?",
       "r": "Yes, I am.",
       "why": "Спрашивают *you* — отвечаю про себя: Yes, *I am*."
      },
      {
       "l": "Is Kate wearing her new jeans?",
       "r": "No, she isn't.",
       "why": "Kate — «она», вопрос с Is → No, *she isn't*."
      },
      {
       "l": "Are your friends waiting outside?",
       "r": "Yes, they are.",
       "why": "friends — «они», вопрос с Are → Yes, *they are*."
      },
      {
       "l": "Is your brother doing his homework?",
       "r": "No, he isn't.",
       "why": "brother — «он», вопрос с Is → No, *he isn't*."
      },
      {
       "l": "Is it raining?",
       "r": "Yes, it is.",
       "why": "it → Yes, *it is*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Are you using the computer?",
        "r": "No, I'm not.",
        "why": "Спрашивают *you* — отвечаю про себя: No, *I'm not*."
       },
       {
        "l": "Is Ben sitting next to Lucy?",
        "r": "Yes, he is.",
        "why": "Ben — «он», вопрос с Is → Yes, *he is*."
       },
       {
        "l": "Are the kids playing outside?",
        "r": "No, they aren't.",
        "why": "kids — «они», вопрос с Are → No, *they aren't*."
       },
       {
        "l": "Is your mum working today?",
        "r": "Yes, she is.",
        "why": "mum — «она», вопрос с Is → Yes, *she is*."
       },
       {
        "l": "Is the dog sleeping?",
        "r": "No, it isn't.",
        "why": "dog — it, вопрос с Is → No, *it isn't*."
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
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся.",
   "items": [
    {
     "s": "Is she chat with her friends?",
     "bad": 2,
     "fix": [
      "chatting"
     ],
     "why": "И в вопросе глагол с -ing: Is she *chatting*…? (chat → chatting)",
     "wrong": [
      {
       "a": [
        "chating"
       ],
       "why": "chat — одна гласная + одна согласная: удваиваем t — *chatting*."
      }
     ],
     "pick": {
      "0": "*Is* — верно: she → Is. Ошибка в глаголе."
     },
     "retry": {
      "s": "Are they play football now?",
      "bad": 2,
      "fix": [
       "playing"
      ],
      "why": "И в вопросе глагол с -ing: Are they *playing*…?",
      "pick": {
       "0": "*Are* — верно: they → Are. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "My parents isn't working today.",
     "bad": 2,
     "fix": [
      "aren't",
      "are not"
     ],
     "why": "parents — «они» → *aren't*.",
     "pick": {
      "3": "*working* — верно. Ошибка в помощнике."
     },
     "retry": {
      "s": "Kate aren't coming to the party.",
      "bad": 1,
      "fix": [
       "isn't",
       "is not"
      ],
      "why": "Kate — «она» → *isn't*.",
      "pick": {
       "2": "*coming* — верно. Ошибка в помощнике."
      }
     }
    },
    {
     "s": "Does your sister watching TV?",
     "bad": 0,
     "fix": [
      "Is"
     ],
     "why": "С -ing вопрос строим с am / is / are: *Is* your sister watching…?",
     "pick": {
      "3": "*watching* — верно. Ошибка в первом слове."
     },
     "retry": {
      "s": "Do you listening to me?",
      "bad": 0,
      "fix": [
       "Are"
      ],
      "why": "С -ing вопрос строим с am / is / are: *Are* you listening…?",
      "pick": {
       "2": "*listening* — верно. Ошибка в первом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся. Краткий ответ — тот же помощник, что в вопросе: Is he…? — Yes, he *is*. / No, he *isn't*. В ответе «да» не сокращаем: Yes, I *am* (не I'm).",
   "items": [
    {
     "q": "Правильно ли составлено предложение или ответ?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "«Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Ответ «да» — без сокращения.",
     "rows": [
      {
       "s": "I'm not wearing my glasses.",
       "ok": true,
       "why": "I → I'm not + wearing. Всё верно.",
       "brief": "I'm not — верно."
      },
      {
       "s": "Is your dad cooking dinner? — Yes, he's.",
       "ok": false,
       "why": "В ответе «да» не сокращаем: Yes, he *is*.",
       "brief": "Нужно Yes, he is."
      },
      {
       "s": "They isn't playing now.",
       "ok": false,
       "why": "they → *aren't*: They aren't playing now.",
       "brief": "Нужно aren't."
      },
      {
       "s": "Are you coming to the party? — No, I'm not.",
       "ok": true,
       "why": "Вопрос с Are you → No, I'm not. Всё верно.",
       "brief": "Ответ верный."
      },
      {
       "s": "Does she reading?",
       "ok": false,
       "why": "С -ing вопрос — с is: *Is* she reading?",
       "brief": "Нужно Is."
      },
      {
       "s": "We aren't sitting in our usual places.",
       "ok": true,
       "why": "we → aren't + sitting. Всё верно.",
       "brief": "aren't — верно."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение или ответ?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "«Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Ответ «да» — без сокращения.",
      "rows": [
       {
        "s": "Is Tom waiting for us? — No, he isn't.",
        "ok": true,
        "why": "Вопрос с Is → No, he isn't. Всё верно.",
        "brief": "Ответ верный."
       },
       {
        "s": "I amn't doing anything.",
        "ok": false,
        "why": "*amn't* не бывает: *I'm not* doing anything.",
        "brief": "Нужно I'm not."
       },
       {
        "s": "Are the girls dancing? — Yes, they're.",
        "ok": false,
        "why": "В ответе «да» не сокращаем: Yes, they *are*.",
        "brief": "Нужно Yes, they are."
       },
       {
        "s": "My cat isn't eating its food.",
        "ok": true,
        "why": "cat — it → isn't + eating. Всё верно.",
        "brief": "isn't — верно."
       },
       {
        "s": "Is they watching a film?",
        "ok": false,
        "why": "they → *Are*: Are they watching a film?",
        "brief": "Нужно Are."
       },
       {
        "s": "Are you listening to music?",
        "ok": true,
        "why": "you → Are + listening. Всё верно.",
        "brief": "Are you — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся. Краткий ответ — тот же помощник, что в вопросе: Is he…? — Yes, he *is*. / No, he *isn't*. В ответе «да» не сокращаем: Yes, I *am* (не I'm).",
   "items": [
    {
     "q": "В трёх вопросах в пропуске нужно Is, в одном — Are. Какой лишний?",
     "why": "Kate, the dog, your dad → Is; your friends → Are.",
     "cards": [
      {
       "t": "___ your friends coming?",
       "ok": true,
       "why": "Лишний: friends — «они», поэтому *Are*. В остальных — Is."
      },
      {
       "t": "___ Kate singing?",
       "why": "Kate — «она» → Is."
      },
      {
       "t": "___ the dog barking?",
       "why": "dog — it → Is."
      },
      {
       "t": "___ your dad working?",
       "why": "dad — «он» → Is."
      }
     ],
     "retry": {
      "q": "В трёх предложениях в пропуске нужно aren't, в одном — isn't. Какое лишнее?",
      "why": "we, they, my parents → aren't; the baby → isn't.",
      "cards": [
       {
        "t": "The baby ___ crying.",
        "ok": true,
        "why": "Лишнее: baby — it, поэтому *isn't*. В остальных — aren't."
       },
       {
        "t": "We ___ leaving.",
        "why": "we → aren't."
       },
       {
        "t": "They ___ listening.",
        "why": "they → aren't."
       },
       {
        "t": "My parents ___ sleeping.",
        "why": "parents — «они» → aren't."
       }
      ]
     }
    },
    {
     "q": "Три кратких ответа верные, один — с ошибкой. Какой?",
     "why": "Ответ «да» — полностью: Yes, he is. «Нет» можно коротко: No, she isn't.",
     "cards": [
      {
       "t": "Yes, he's.",
       "ok": true,
       "why": "Ошибка: в ответе «да» не сокращаем — *Yes, he is.*"
      },
      {
       "t": "Yes, I am.",
       "why": "Верно: I → am."
      },
      {
       "t": "No, she isn't.",
       "why": "Верно: she → isn't."
      },
      {
       "t": "No, they aren't.",
       "why": "Верно: they → aren't."
      }
     ],
     "retry": {
      "q": "Три кратких ответа верные, один — с ошибкой. Какой?",
      "why": "С I: Yes, I am. / No, I'm not. amn't не бывает.",
      "cards": [
       {
        "t": "No, I amn't.",
        "ok": true,
        "why": "Ошибка: amn't не бывает — *No, I'm not.*"
       },
       {
        "t": "No, I'm not.",
        "why": "Верно: I → I'm not."
       },
       {
        "t": "Yes, it is.",
        "why": "Верно: it → is."
       },
       {
        "t": "Yes, we are.",
        "why": "Верно: we → are."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "am — с I, is — с he, she, it (и одним: Kate, my dad), are — с you, we, they (и «много»). «Нет»: I'm not, isn't, aren't. Вопрос: Am / Is / Are в начале. Глагол с -ing остаётся.",
   "items": [
    {
     "ru": "Твой брат сейчас играет в футбол?",
     "words": [
      "Is",
      "your",
      "brother",
      "playing",
      "football",
      "now"
     ],
     "answer": "Is your brother playing football now?",
     "why": "brother — «он» → Is в начале, глагол с -ing.",
     "extra": [
      "Does"
     ],
     "extraWhy": {
      "Does": "С -ing вопрос строим с am / is / are: *Is*."
     },
     "retry": {
      "ru": "Твои друзья ждут тебя?",
      "words": [
       "Are",
       "your",
       "friends",
       "waiting",
       "for",
       "you"
      ],
      "answer": "Are your friends waiting for you?",
      "why": "friends — «они» → Are в начале, глагол с -ing.",
      "extra": [
       "Is"
      ],
      "extraWhy": {
       "Is": "friends — «они»: *Are*, а не Is."
      }
     }
    },
    {
     "ru": "Кейт не слушает учителя.",
     "words": [
      "Kate",
      "isn't",
      "listening",
      "to",
      "the",
      "teacher"
     ],
     "answer": "Kate isn't listening to the teacher.",
     "why": "Kate — «она» → isn't + listening.",
     "extra": [
      "doesn't"
     ],
     "extraWhy": {
      "doesn't": "Здесь «прямо сейчас» с -ing — нужен *isn't*, а не doesn't."
     },
     "retry": {
      "ru": "Мои родители сейчас не смотрят телевизор.",
      "words": [
       "My",
       "parents",
       "aren't",
       "watching",
       "TV",
       "now"
      ],
      "answer": "My parents aren't watching TV now.",
      "why": "parents — «они» → aren't + watching.",
      "extra": [
       "isn't"
      ],
      "extraWhy": {
       "isn't": "parents — «они»: *aren't*, а не isn't."
      },
      "alt": [
       "Now my parents aren't watching TV."
      ]
     }
    }
   ]
  }
 ]
};
