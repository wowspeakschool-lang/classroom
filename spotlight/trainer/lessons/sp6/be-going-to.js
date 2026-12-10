/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-be-going-to",
 "grade": 6,
 "group": "10+",
 "module": "Module 10 · Holiday time",
 "topic": "be going to",
 "title": "be going to: I'm going to…, isn't going to, Are you going to…?",
 "memo": {
  "rule": "Рассказать, что *собираешься* сделать: {b:am / is / are} + {o:going to} + глагол. По-русски — «собираюсь, собираемся».",
  "table": {
   "head": [
    "",
    "{g:Да}",
    "{r:Нет}"
   ],
   "rows": [
    [
     "*I*",
     "I{b:'m} {o:going to} swim.\nЯ собираюсь плавать.",
     "I{b:'m} {r:not} {o:going to} swim.\nЯ не собираюсь плавать."
    ],
    [
     "*he, she, it*",
     "She{b:'s} {o:going to} fly.\nОна собирается лететь.",
     "She {r:isn't} {o:going to} fly.\nОна не собирается лететь."
    ],
    [
     "*we, you, they*",
     "They{b:'re} {o:going to} stay.\nОни собираются остаться.",
     "They {r:aren't} {o:going to} stay.\nОни не собираются оставаться."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос и краткий ответ",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{b:Are} you {o:going to} swim?\nТы собираешься плавать?",
      "Yes, I {g:am}.",
      "No, I{r:'m not}."
     ],
     [
      "{b:Is} he {o:going to} fly?\nОн собирается лететь?",
      "Yes, he {g:is}.",
      "No, he {r:isn't}."
     ],
     [
      "{b:Are} they {o:going to} stay?\nОни собираются остаться?",
      "Yes, they {g:are}.",
      "No, they {r:aren't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to visit Edinburgh.",
    "good": "I'm going to visit Edinburgh.",
    "why": "Без *am* нельзя."
   },
   {
    "bad": "She is going to visits her aunt.",
    "good": "She is going to visit her aunt.",
    "why": "После going to — глагол без -s."
   },
   {
    "bad": "Yes, I'm.",
    "good": "Yes, I am.",
    "why": "В кратком «да» не сокращаем."
   }
  ],
  "remember": "После {o:going to} — глагол *в начальной форме*, без -s и -ing: going to {o:swim}, going to {o:visit}. do / does здесь не нужны.",
  "note": "В вопросе am / is / are выходит вперёд: *Are* you going to…? *Is* she going to…?",
  "examples": [
   {
    "en": "We're going to visit Scotland this summer.",
    "ru": "Этим летом мы собираемся поехать в Шотландию."
   },
   {
    "en": "My brother isn't going to come with us.",
    "ru": "Мой брат не собирается ехать с нами."
   },
   {
    "en": "Are you going to take your camera? — Yes, I am.",
    "ru": "Ты собираешься взять фотоаппарат? — Да."
   },
   {
    "en": "Is Kate going to stay at a hotel? — No, she isn't.",
    "ru": "Кейт собирается жить в гостинице? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "am, is или are?",
   "say": "Кто с каким словом собирается?",
   "hint": "I — am; he, she, it и один человек — is; we, you, they и несколько людей — are.",
   "items": [
    {
     "cols": [
      "{b:am} going to",
      "{b:is} going to",
      "{b:are} going to"
     ],
     "why": "I — am; he, she, it (один человек или предмет) — is; we, you, they (и несколько людей) — are.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — только *am*: I am (I'm) going to…"
      },
      {
       "t": "my sister",
       "c": 1,
       "why": "*my sister* — это он, она или оно, значит *is*: my sister is going to…"
      },
      {
       "t": "we",
       "c": 2,
       "why": "*we* — это мы, вы, они (или ты), значит *are*: we are going to…"
      },
      {
       "t": "Tom",
       "c": 1,
       "why": "*Tom* — это он, она или оно, значит *is*: Tom is going to…"
      },
      {
       "t": "you",
       "c": 2,
       "why": "С *you* всегда *are*: you are going to…"
      },
      {
       "t": "my friends",
       "c": 2,
       "why": "*my friends* — это мы, вы, они (или ты), значит *are*: my friends are going to…"
      }
     ],
     "retry": {
      "cols": [
       "{b:am} going to",
       "{b:is} going to",
       "{b:are} going to"
      ],
      "why": "I — am; he, she, it (один человек или предмет) — is; we, you, they (и несколько людей) — are.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С *I* — только *am*: I am (I'm) going to…"
       },
       {
        "t": "it",
        "c": 1,
        "why": "*it* — «оно», значит *is*: it is going to…"
       },
       {
        "t": "they",
        "c": 2,
        "why": "*they* — это мы, вы, они (или ты), значит *are*: they are going to…"
       },
       {
        "t": "Dad",
        "c": 1,
        "why": "*Dad* — это он, она или оно, значит *is*: Dad is going to…"
       },
       {
        "t": "Ann and Kate",
        "c": 2,
        "why": "*Ann and Kate* — это мы, вы, они (или ты), значит *are*: Ann and Kate are going to…"
       },
       {
        "t": "my brother",
        "c": 1,
        "why": "*my brother* — это он, она или оно, значит *is*: my brother is going to…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное слово",
   "hint": "Кто? I — am, он/она — is, мы/они — are. После going to — глагол в начальной форме.",
   "items": [
    {
     "q": "We ___ going to stay at a hotel in Edinburgh.",
     "opts": [
      {
       "t": "am",
       "why": "С *I* — только *am*. *We* — мы, значит *are*."
      },
      {
       "t": "is",
       "why": "*is* — для одного: he, she, it. *We* — мы, значит *are*."
      },
      {
       "t": "are",
       "ok": true,
       "why": "*We* — мы, значит *are* going to."
      }
     ],
     "retry": {
      "q": "They ___ going to travel by train.",
      "opts": [
       {
        "t": "am",
        "why": "С *I* — только *am*. *They* — они, значит *are*."
       },
       {
        "t": "is",
        "why": "*is* — для одного: he, she, it. *They* — они, значит *are*."
       },
       {
        "t": "are",
        "ok": true,
        "why": "*They* — они, значит *are* going to."
       }
      ]
     }
    },
    {
     "q": "My brother ___ going to buy souvenirs.",
     "opts": [
      {
       "t": "am",
       "why": "С *I* — только *am*. *My brother* — он, значит *is*."
      },
      {
       "t": "is",
       "ok": true,
       "why": "*My brother* — он, значит *is* going to."
      },
      {
       "t": "are",
       "why": "*are* — для we, you, they и нескольких людей. *My brother* — он, значит *is*."
      }
     ],
     "retry": {
      "q": "Kate ___ going to go sightseeing.",
      "opts": [
       {
        "t": "am",
        "why": "С *I* — только *am*. *Kate* — она, значит *is*."
       },
       {
        "t": "is",
        "ok": true,
        "why": "*Kate* — она, значит *is* going to."
       },
       {
        "t": "are",
        "why": "*are* — для we, you, they и нескольких людей. *Kate* — она, значит *is*."
       }
      ]
     }
    },
    {
     "q": "I'm going to ___ photos of the castle.",
     "opts": [
      {
       "t": "take",
       "ok": true,
       "why": "После *going to* — глагол в начальной форме: going to *take*."
      },
      {
       "t": "takes",
       "why": "После *going to* окончание -s не нужно, даже после he/she: going to *take*."
      },
      {
       "t": "taking",
       "why": "После *going to* глагол без -ing — в начальной форме: going to *take*."
      }
     ],
     "retry": {
      "q": "She's going to ___ in the sea.",
      "opts": [
       {
        "t": "swim",
        "ok": true,
        "why": "После *going to* — глагол в начальной форме: going to *swim*."
       },
       {
        "t": "swims",
        "why": "После *going to* окончание -s не нужно, даже после he/she: going to *swim*."
       },
       {
        "t": "swimming",
        "why": "После *going to* глагол без -ing — в начальной форме: going to *swim*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Не собираются!",
   "say": "Впиши отрицание.",
   "hint": "Отрицание: am not (I'm not), isn't, aren't + going to. do / does не нужны.",
   "items": [
    {
     "q": "Dad ___ going to drive. We're going to fly!",
     "answers": [
      "isn't",
      "is not"
     ],
     "why": "Dad — он, значит is + not = *isn't*.",
     "wrong": [
      {
       "a": [
        "aren't",
        "are not"
       ],
       "why": "*aren't* — для we, you, they. Dad — он: *isn't*."
      },
      {
       "a": [
        "doesn't",
        "don't"
       ],
       "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
      },
      {
       "a": [
        "not"
       ],
       "why": "Без is нельзя: Dad *isn't* going to…"
      }
     ],
     "other": "Dad — он. Какая форма be у него, и куда поставить not?",
     "retry": {
      "q": "Ann ___ going to visit the museum. She's tired.",
      "answers": [
       "isn't",
       "is not"
      ],
      "why": "Ann — она, значит is + not = *isn't*.",
      "wrong": [
       {
        "a": [
         "aren't",
         "are not"
        ],
        "why": "*aren't* — для we, you, they. Ann — она: *isn't*."
       },
       {
        "a": [
         "doesn't",
         "don't"
        ],
        "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
       },
       {
        "a": [
         "not"
        ],
        "why": "Без is нельзя: Ann *isn't* going to…"
       }
      ],
      "other": "Ann — она. Какая форма be у неё, и куда поставить not?"
     }
    },
    {
     "q": "My friends ___ going to come with us.",
     "answers": [
      "aren't",
      "are not"
     ],
     "why": "My friends — они, значит are + not = *aren't*.",
     "wrong": [
      {
       "a": [
        "isn't",
        "is not"
       ],
       "why": "*isn't* — для одного. Друзей несколько: *aren't*."
      },
      {
       "a": [
        "don't",
        "doesn't"
       ],
       "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
      },
      {
       "a": [
        "not"
       ],
       "why": "Без are нельзя: My friends *aren't* going to…"
      }
     ],
     "other": "My friends — они. Какая форма be, и куда поставить not?",
     "retry": {
      "q": "We ___ going to stay at a hotel. We're going to go camping!",
      "answers": [
       "aren't",
       "are not"
      ],
      "why": "We — мы, значит are + not = *aren't*.",
      "wrong": [
       {
        "a": [
         "isn't",
         "is not"
        ],
        "why": "*isn't* — для одного. We: *aren't*."
       },
       {
        "a": [
         "don't",
         "doesn't"
        ],
        "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
       },
       {
        "a": [
         "not"
        ],
        "why": "Без are нельзя: We *aren't* going to…"
       }
      ],
      "other": "We — мы. Какая форма be, и куда поставить not?"
     }
    },
    {
     "q": "___ going to swim today. The water is too cold!",
     "answers": [
      "I'm not",
      "I am not"
     ],
     "why": "Про себя: I am + not = *I'm not*.",
     "wrong": [
      {
       "a": [
        "I not",
        "I'm not not"
       ],
       "why": "Нужно am: *I'm not* going to…"
      },
      {
       "a": [
        "I don't",
        "I'm don't"
       ],
       "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
      },
      {
       "a": [
        "I amn't",
        "I isn't",
        "I aren't"
       ],
       "why": "С I бывает только *am not* (I'm not)."
      }
     ],
     "other": "Начни с I и добавь am + not.",
     "retry": {
      "q": "___ going to take my camera. My phone takes good photos.",
      "answers": [
       "I'm not",
       "I am not"
      ],
      "why": "Про себя: I am + not = *I'm not*.",
      "wrong": [
       {
        "a": [
         "I not",
         "I'm not not"
        ],
        "why": "Нужно am: *I'm not* going to…"
       },
       {
        "a": [
         "I don't",
         "I'm don't"
        ],
        "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
       },
       {
        "a": [
         "I amn't",
         "I isn't",
         "I aren't"
        ],
        "why": "С I бывает только *am not* (I'm not)."
       }
      ],
      "other": "Начни с I и добавь am + not."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на каникулы",
   "hint": "В вопросе Am / Is / Are выходит вперёд. Краткий ответ повторяет это слово: Yes, I am. No, he isn't.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Джек расспрашивает Эмму о планах на летние каникулы.",
     "lines": [
      {
       "who": 0,
       "t": "___ you going to go to Scotland this summer?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "С *you* — *are*, и в вопросе оно выходит вперёд: Are you going to…?"
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С you — *Are*."
        },
        {
         "t": "Do",
         "why": "*Do / Does* с going to не ставим: в вопросе вперёд выходит am / is / are."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. We're going to visit Edinburgh.",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "Краткий ответ повторяет be: Are you…? — Yes, I *am*."
        },
        {
         "t": "do",
         "why": "Спросили с are — отвечаем с am: Yes, I *am*. do здесь ни при чём."
        },
        {
         "t": "'m",
         "why": "В кратком «да» не сокращаем: *Yes, I am.* (не Yes, I'm.)"
        }
       ]
      },
      {
       "who": 0,
       "t": "___ your brother going to come too?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Brother — он, значит *Is* your brother going to…?"
        },
        {
         "t": "Are",
         "why": "*Are* — для we, you, they. Брат один — *Is*."
        },
        {
         "t": "Does",
         "why": "*Do / Does* с going to не ставим: в вопросе вперёд выходит am / is / are."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___. He's going to stay with Grandma.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Is he…? — No, he *isn't*."
        },
        {
         "t": "doesn't",
         "why": "Спросили с is — и отвечаем с is: No, he *isn't*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — для we, you, they. He — *isn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Are your parents going to rent a car?"
      },
      {
       "who": 1,
       "t": "Yes, they ___. Dad loves driving!",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Are your parents…? — Yes, they *are*."
        },
        {
         "t": "do",
         "why": "Спросили с are — отвечаем с are: Yes, they *are*."
        },
        {
         "t": "is",
         "why": "*is* — для одного. They — *are*."
        }
       ]
      }
     ],
     "why": "Вопрос: Am / Is / Are + кто + going to…? Краткий ответ повторяет то же слово: Yes, I am. / No, he isn't.",
     "retry": {
      "names": [
       "Mike",
       "Lucy"
      ],
      "scene": "Майк и Люси обсуждают поездку на море.",
      "lines": [
       {
        "who": 0,
        "t": "___ you going to swim in the sea?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "С *you* — *are*, и в вопросе оно выходит вперёд: Are you going to…?"
         },
         {
          "t": "Is",
          "why": "*Is* — для he, she, it. С you — *Are*."
         },
         {
          "t": "Do",
          "why": "*Do / Does* с going to не ставим: в вопросе вперёд выходит am / is / are."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. I love swimming!",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "Краткий ответ повторяет be: Are you…? — Yes, I *am*."
         },
         {
          "t": "do",
          "why": "Спросили с are — отвечаем с am: Yes, I *am*."
         },
         {
          "t": "'m",
          "why": "В кратком «да» не сокращаем: *Yes, I am.* (не Yes, I'm.)"
         }
        ]
       },
       {
        "who": 0,
        "t": "___ your sister going to sunbathe?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Sister — она, значит *Is* your sister going to…?"
         },
         {
          "t": "Are",
          "why": "*Are* — для we, you, they. Сестра одна — *Is*."
         },
         {
          "t": "Does",
          "why": "*Do / Does* с going to не ставим: в вопросе вперёд выходит am / is / are."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's going to read on the beach.",
        "opts": [
         {
          "t": "isn't",
          "ok": true,
          "why": "Is she…? — No, she *isn't*."
         },
         {
          "t": "doesn't",
          "why": "Спросили с is — и отвечаем с is: No, she *isn't*."
         },
         {
          "t": "aren't",
          "why": "*aren't* — для we, you, they. She — *isn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are your cousins going to come with you?"
       },
       {
        "who": 1,
        "t": "No, they ___. They're going to visit London.",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Are your cousins…? — No, they *aren't*."
         },
         {
          "t": "don't",
          "why": "Спросили с are — отвечаем с are: No, they *aren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — для одного. They — *aren't*."
         }
        ]
       }
      ],
      "why": "Вопрос: Am / Is / Are + кто + going to…? Краткий ответ повторяет то же слово: Yes, I am. / No, she isn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "hint": "Отрицание — not после am / is / are. Вопрос — am / is / are выходит вперёд.",
   "items": [
    {
     "src": "We are going to stay at a hotel.",
     "task": "Сделай отрицание.",
     "answers": [
      "We aren't going to stay at a hotel.",
      "We are not going to stay at a hotel.",
      "We're not going to stay at a hotel."
     ],
     "why": "We are + *not* = aren't, остальное не меняется.",
     "wrong": [
      {
       "a": [
        "We don't going to stay at a hotel.",
        "We doesn't going to stay at a hotel."
       ],
       "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
      },
      {
       "a": [
        "We not going to stay at a hotel."
       ],
       "why": "Не теряй are: We *aren't* going to…"
      }
     ],
     "other": "Поставь not после are.",
     "retry": {
      "src": "They are going to travel by plane.",
      "task": "Сделай отрицание.",
      "answers": [
       "They aren't going to travel by plane.",
       "They are not going to travel by plane.",
       "They're not going to travel by plane."
      ],
      "why": "They are + *not* = aren't, остальное не меняется.",
      "wrong": [
       {
        "a": [
         "They don't going to travel by plane.",
         "They doesn't going to travel by plane."
        ],
        "why": "*don't / doesn't* с going to не ставим. Отрицание — *not* после am / is / are."
       },
       {
        "a": [
         "They not going to travel by plane."
        ],
        "why": "Не теряй are: They *aren't* going to…"
       }
      ],
      "other": "Поставь not после are."
     }
    },
    {
     "src": "Tom is going to visit the museum.",
     "task": "Задай вопрос.",
     "answers": [
      "Is Tom going to visit the museum?"
     ],
     "why": "*Is* выходит вперёд: Is Tom going to visit the museum?",
     "wrong": [
      {
       "a": [
        "Does Tom going to visit the museum?",
        "Does Tom go to visit the museum?"
       ],
       "why": "*Do / Does* с going to не ставим: в вопросе вперёд выходит am / is / are."
      },
      {
       "a": [
        "Tom is going to visit the museum?"
       ],
       "why": "Порядок слов вопроса: *Is* вперёд — Is Tom going to visit the museum?"
      }
     ],
     "other": "Начни с Is Tom…",
     "retry": {
      "src": "Kate is going to buy souvenirs.",
      "task": "Задай вопрос.",
      "answers": [
       "Is Kate going to buy souvenirs?"
      ],
      "why": "*Is* выходит вперёд: Is Kate going to buy souvenirs?",
      "wrong": [
       {
        "a": [
         "Does Kate going to buy souvenirs?",
         "Does Kate go to buy souvenirs?"
        ],
        "why": "*Do / Does* с going to не ставим: в вопросе вперёд выходит am / is / are."
       },
       {
        "a": [
         "Kate is going to buy souvenirs?"
        ],
        "why": "Порядок слов вопроса: *Is* вперёд — Is Kate going to buy souvenirs?"
       }
      ],
      "other": "Начни с Is Kate…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что они собираются делать?",
   "hint": "Найди going to и посмотри на следующее слово.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят сразу *после going to*.",
     "text": "This summer my family is going to visit Scotland. We are going to stay in Edinburgh. My dad is going to climb a mountain, and I am going to take lots of photos.",
     "ok": [
      7,
      13,
      21,
      29
     ],
     "notes": {
      "7": "*visit* — что собираются сделать: going to *visit*.",
      "4": "*is* — часть конструкции (is going to), а нужен глагол после going to.",
      "13": "*stay* — going to *stay*.",
      "10": "*are* — часть конструкции (are going to), а нужен глагол после going to.",
      "21": "*climb* — going to *climb*.",
      "26": "*am* — часть конструкции (am going to), а нужен глагол после going to.",
      "29": "*take* — going to *take*."
     },
     "why": "После going to стоит глагол в начальной форме — это то, что человек собирается сделать.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят сразу *после going to*.",
      "text": "Next week my friends and I are going to go camping. Ann is going to cook dinner, and Tom is going to fish in the river. I am not going to swim — the water is too cold!",
      "ok": [
       9,
       15,
       22,
       31
      ],
      "notes": {
       "9": "*go* — going to *go* camping.",
       "6": "*are* — часть конструкции (are going to), а нужен глагол после going to.",
       "15": "*cook* — going to *cook*.",
       "22": "*fish* — здесь глагол «рыбачить»: going to *fish*.",
       "31": "*swim* — going to *swim*.",
       "35": "*is* здесь — просто «вода холодная», это не going to."
      },
      "why": "После going to стоит глагол в начальной форме: go, cook, fish, swim."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Проверь три вещи: есть ли am / is / are, подходит ли оно, и стоит ли после going to начальная форма.",
   "items": [
    {
     "q": "Правильно ли составлено?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My parents are going to buy a new car.",
       "ok": true,
       "why": "Здесь всё верно: parents — они, *are* going to buy.",
       "brief": "parents — *are*."
      },
      {
       "s": "I going to visit my grandma.",
       "ok": false,
       "why": "Пропущено am: *I'm going to* visit my grandma.",
       "brief": "Нужно *I'm*."
      },
      {
       "s": "Is she going to fly to London?",
       "ok": true,
       "why": "Здесь всё верно: *Is* вышло вперёд.",
       "brief": "*Is* she…? — верно."
      },
      {
       "s": "He isn't going to plays football.",
       "ok": false,
       "why": "После going to — начальная форма: He isn't going to *play* football.",
       "brief": "going to *play*."
      },
      {
       "s": "Are you going to go camping? — Yes, I'm.",
       "ok": false,
       "why": "В кратком «да» не сокращаем: *Yes, I am.*",
       "brief": "*Yes, I am.*"
      }
     ],
     "why": "am / is / are + going to + глагол в начальной форме. Краткий ответ: Yes, I am. / No, I'm not.",
     "retry": {
      "q": "Правильно ли составлено?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "We're going to travel by train.",
        "ok": true,
        "why": "Здесь всё верно: We're = We are going to…",
        "brief": "We're going to — верно."
       },
       {
        "s": "She are going to sunbathe.",
        "ok": false,
        "why": "She — она: She *is* going to sunbathe.",
        "brief": "She — *is*."
       },
       {
        "s": "Are they going to stay at a hotel?",
        "ok": true,
        "why": "Здесь всё верно: *Are* вышло вперёд.",
        "brief": "*Are* they…? — верно."
       },
       {
        "s": "I'm not going to swimming.",
        "ok": false,
        "why": "После going to — начальная форма: I'm not going to *swim*.",
        "brief": "going to *swim*."
       },
       {
        "s": "Is he going to come? — No, he isn't.",
        "ok": true,
        "why": "Здесь всё верно: Is he…? — No, he *isn't*.",
        "brief": "No, he *isn't*."
       }
      ],
      "why": "am / is / are + going to + глагол в начальной форме. Краткий ответ: Yes, he is. / No, he isn't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: Are / Is + кто + going to + глагол. Отрицание: кто + isn't / aren't + going to + глагол.",
   "items": [
    {
     "ru": "Ты собираешься посетить музей?",
     "words": [
      "are",
      "you",
      "going",
      "to",
      "visit",
      "the",
      "museum"
     ],
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "*do* с going to не нужно: вперёд выходит *Are*."
     },
     "answer": "Are you going to visit the museum?",
     "why": "*Are* + you + going to + visit.",
     "wrong": [
      {
       "a": "you are going to visit the museum",
       "why": "Это утверждение. В вопросе *Are* выходит вперёд: Are you…?"
      }
     ],
     "other": "Начни с Are you …",
     "retry": {
      "ru": "Она не собирается идти в поход.",
      "words": [
       "she",
       "isn't",
       "going",
       "to",
       "go",
       "camping"
      ],
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "*doesn't* с going to не нужно: отрицание — *isn't*."
      },
      "answer": "She isn't going to go camping.",
      "why": "She + *isn't* + going to + go camping.",
      "wrong": [
       {
        "a": "she isn't go going to camping",
        "why": "Сначала going to, потом глагол: going to *go* camping."
       }
      ],
      "other": "Начни с She isn't going to …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь am / is / are и глагол после going to.",
   "items": [
    {
     "s": "My sister is going to visits Paris.",
     "bad": 5,
     "fix": [
      "visit"
     ],
     "opts": [
      "visit",
      "visiting",
      "visited"
     ],
     "why": "После *going to* — начальная форма, без -s: going to *visit*.",
     "wrong": [
      {
       "a": [
        "visiting",
        "taking"
       ],
       "why": "После *going to* глагол без -ing — в начальной форме: *visit*."
      },
      {
       "a": [
        "visited",
        "took"
       ],
       "why": "Это прошедшее время. После going to — начальная форма: *visit*."
      }
     ],
     "pick": {
      "2": "*is* здесь на месте. Ошибка в глаголе после going to."
     },
     "retry": {
      "s": "Tom is going to takes his camera.",
      "bad": 4,
      "fix": [
       "take"
      ],
      "opts": [
       "take",
       "taking",
       "took"
      ],
      "why": "После *going to* — начальная форма, без -s: going to *take*.",
      "wrong": [
       {
        "a": [
         "visiting",
         "taking"
        ],
        "why": "После *going to* глагол без -ing — в начальной форме: *take*."
       },
       {
        "a": [
         "visited",
         "took"
        ],
        "why": "Это прошедшее время. После going to — начальная форма: *take*."
       }
      ],
      "pick": {
       "1": "*is* здесь на месте. Ошибка в глаголе после going to."
      }
     }
    },
    {
     "s": "They is going to go fishing.",
     "bad": 1,
     "fix": [
      "are"
     ],
     "opts": [
      "are",
      "am",
      "be"
     ],
     "why": "*They* — несколько человек, значит *are* going to.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I."
      },
      {
       "a": [
        "be"
       ],
       "why": "*be* в таком предложении не ставят: нужно *are*."
      }
     ],
     "pick": {
      "3": "*to* здесь на месте: going to. Ошибка в слове перед going."
     },
     "retry": {
      "s": "We is going to stay at a campsite.",
      "bad": 1,
      "fix": [
       "are"
      ],
      "opts": [
       "are",
       "am",
       "be"
      ],
      "why": "*We* — несколько человек, значит *are* going to.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I."
       },
       {
        "a": [
         "be"
        ],
        "why": "*be* в таком предложении не ставят: нужно *are*."
       }
      ],
      "pick": {
       "3": "*to* здесь на месте: going to. Ошибка в слове перед going."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "I — am, he/she/it — is, we/you/they — are.",
   "items": [
    {
     "q": "Где ошибка? Найди лишнее.",
     "cards": [
      {
       "t": "I'm going to",
       "why": "I'm = I am — верно."
      },
      {
       "t": "she's going to",
       "why": "she's = she is — верно."
      },
      {
       "t": "they're going to",
       "why": "they're = they are — верно."
      },
      {
       "t": "he are going to",
       "ok": true,
       "why": "С *he* — *is*: he's (he is) going to. Поэтому лишнее."
      },
      {
       "t": "we're going to",
       "why": "we're = we are — верно."
      }
     ],
     "why": "I — am, he/she/it — is, we/you/they — are.",
     "retry": {
      "q": "Какой вопрос составлен с ошибкой?",
      "cards": [
       {
        "t": "Is he going…?",
        "why": "he — is: Is he going…? — верно."
       },
       {
        "t": "Are you going…?",
        "why": "you — are: Are you going…? — верно."
       },
       {
        "t": "Are they going…?",
        "why": "they — are — верно."
       },
       {
        "t": "Is we going…?",
        "ok": true,
        "why": "С *we* — *are*: Are we going…? Поэтому лишнее."
       },
       {
        "t": "Am I going…?",
        "why": "I — am: Am I going…? — верно."
       }
      ],
      "why": "I — am, he/she/it — is, we/you/they — are, и в вопросе это слово выходит вперёд."
     }
    }
   ]
  }
 ]
};
