/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reason-result",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Clauses of reason",
 "title": "Причина и результат: because, due to, therefore",
 "memo": {
  "rule": "*Причина* отвечает на вопрос «почему?», *результат* — «что из этого вышло?». Главное — что идёт после слова: целое предложение или существительное.",
  "table": {
   "title": "Причина: почему?",
   "head": [
    "Слово",
    "Что после",
    "Пример"
   ],
   "rows": [
    [
     "{b:because}\n{b:as}",
     "предложение\n(кто + глагол)",
     "I was late {b:because} I missed the bus.\nЯ опоздал, потому что пропустил автобус."
    ],
    [
     "{b:for}\n(книжное)",
     "предложение, только после запятой",
     "He felt calm, {b:for} he was well prepared.\nОн был спокоен, ибо хорошо подготовился."
    ],
    [
     "{b:on the grounds that}\n(официально)",
     "предложение",
     "They refused {b:on the grounds that} it was too late.\nОни отказали на том основании, что было поздно."
    ],
    [
     "{o:because of}\n{o:due to}",
     "сущ. / -ing",
     "The match was cancelled {o:due to} the rain.\nМатч отменили из-за дождя."
    ],
    [
     "{o:due to the fact that}\n{o:because of the fact that}",
     "предложение",
     "It was cancelled {o:due to the fact that} it was raining.\nЕго отменили из-за того, что шёл дождь."
    ],
    [
     "{p:the reason for}",
     "сущ.",
     "Exams are the reason {p:for} his stress.\nЭкзамены — причина его стресса."
    ],
    [
     "{p:the reason (why)}",
     "предложение",
     "That's the reason {p:why} I'm tired.\nВот почему я устал."
    ]
   ]
  },
  "tables": [
   {
    "title": "Результат: что вышло?",
    "head": [
     "Слово",
     "Пример"
    ],
    "rows": [
     [
      "{g:so}",
      "I was tired, {g:so} I went to bed.\nЯ устал, поэтому лёг спать."
     ],
     [
      "{g:therefore}\n{g:consequently}\n(официально)",
      "He didn't revise. {g:Therefore}, he failed.\nОн не готовился и поэтому провалился."
     ],
     [
      "{g:as a result}\n{g:as a consequence}",
      "It rained for days. {g:As a result}, the river flooded.\nДожди шли много дней. В результате река разлилась."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We stayed inside because of it was raining.",
    "good": "We stayed inside because it was raining.",
    "why": "Перед предложением — *because*; because of — перед существительным."
   },
   {
    "bad": "What's the reason of your stress?",
    "good": "What's the reason for your stress?",
    "why": "Причина чего-то — *the reason for*."
   },
   {
    "bad": "For he was tired, he went to bed.",
    "good": "As he was tired, he went to bed.",
    "why": "*for* не ставят в начало — там *as* или *because*."
   }
  ],
  "remember": "{b:because / as} + предложение; {o:because of / due to} + существительное; {p:the reason for} + сущ., {p:the reason why} + предложение.",
  "note": "because обычно отвечает на вопрос Why?: — Why are you late? — *Because* I missed the bus. Слово why после the reason можно опустить: That's the reason (why) I'm tired.",
  "examples": [
   {
    "en": "I couldn't sleep because I was worried about the test.",
    "ru": "Я не мог уснуть, потому что волновался из-за контрольной."
   },
   {
    "en": "The trip was cancelled due to bad weather.",
    "ru": "Поездку отменили из-за плохой погоды."
   },
   {
    "en": "Lack of sleep is the main reason for stress.",
    "ru": "Недосып — главная причина стресса."
   },
   {
    "en": "She studied hard. As a result, she passed all her exams.",
    "ru": "Она усердно занималась. В результате она сдала все экзамены."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Посмотри, что идёт после пропуска: предложение (кто + глагол) — *because / as*; существительное — *because of / due to*. Причина чего-то — *the reason for*.",
   "items": [
    {
     "q": "We stayed at home ___ the storm.",
     "opts": [
      {
       "t": "because of",
       "ok": true,
       "why": "После пропуска — существительное (the storm): *because of*."
      },
      {
       "t": "because",
       "why": "because ставят перед предложением (кто + глагол). Перед the storm — *because of*."
      },
      {
       "t": "for",
       "why": "for = because — тоже перед предложением, и только после запятой. Здесь — *because of* the storm."
      }
     ],
     "retry": {
      "q": "The school trip was cancelled ___ the bad weather.",
      "opts": [
       {
        "t": "due to",
        "ok": true,
        "why": "После пропуска — существительное (the bad weather): *due to*."
       },
       {
        "t": "because",
        "why": "because ставят перед предложением. Перед the bad weather — *due to* (или because of)."
       },
       {
        "t": "as",
        "why": "as ставят перед предложением. Перед the bad weather — *due to*."
       }
      ]
     }
    },
    {
     "q": "I couldn't sleep ___ I was worried about the exam.",
     "opts": [
      {
       "t": "because",
       "ok": true,
       "why": "После пропуска — предложение (I was worried): *because*."
      },
      {
       "t": "because of",
       "why": "because of ставят перед существительным. Перед I was worried — *because*."
      },
      {
       "t": "due to",
       "why": "due to — перед существительным. Перед предложением — *because* (или due to the fact that)."
      }
     ],
     "retry": {
      "q": "Anna was upset ___ her best friend didn't call her.",
      "opts": [
       {
        "t": "as",
        "ok": true,
        "why": "После пропуска — предложение (her best friend didn't call): *as* = because."
       },
       {
        "t": "because of",
        "why": "because of ставят перед существительным. Перед предложением — *as* или because."
       },
       {
        "t": "due to",
        "why": "due to — перед существительным. Перед предложением — *as* (или because)."
       }
      ]
     }
    },
    {
     "q": "What was the reason ___ your decision?",
     "opts": [
      {
       "t": "for",
       "ok": true,
       "why": "Причина чего-то — *the reason for* + существительное."
      },
      {
       "t": "of",
       "why": "По-русски «причина чего», но по-английски — *the reason for*."
      },
      {
       "t": "why",
       "why": "the reason why ставят перед предложением. Перед your decision — *for*."
      }
     ],
     "retry": {
      "q": "Stress is the main reason ___ his headaches.",
      "opts": [
       {
        "t": "for",
        "ok": true,
        "why": "Причина чего-то — *the reason for* + существительное."
       },
       {
        "t": "of",
        "why": "По-русски «причина чего», но по-английски — *the reason for*."
       },
       {
        "t": "because",
        "why": "because — перед предложением. Причина чего-то — *the reason for*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Причина или результат?",
   "hint": "Причина — «потому что, из-за». Результат — «поэтому, в результате».",
   "items": [
    {
     "cols": [
      "Причина (почему?)",
      "Результат (что вышло?)"
     ],
     "why": "because, due to, on the grounds that — причина; therefore, as a result, consequently — результат.",
     "cards": [
      {
       "t": "I was late *because* I overslept.",
       "c": 0,
       "why": "*because* — «потому что»: причина."
      },
      {
       "t": "The flight was delayed *due to* fog.",
       "c": 0,
       "why": "*due to* — «из-за»: причина."
      },
      {
       "t": "They refused *on the grounds that* it was too late.",
       "c": 0,
       "why": "*on the grounds that* — «на том основании, что»: причина."
      },
      {
       "t": "I overslept. *Therefore*, I was late.",
       "c": 1,
       "why": "*therefore* — «поэтому»: результат."
      },
      {
       "t": "It was foggy. *As a result*, the flight was delayed.",
       "c": 1,
       "why": "*as a result* — «в результате»."
      },
      {
       "t": "He was always late. *Consequently*, he lost his job.",
       "c": 1,
       "why": "*consequently* — «следовательно»: результат."
      }
     ],
     "retry": {
      "cols": [
       "Причина (почему?)",
       "Результат (что вышло?)"
      ],
      "why": "as, because of, for — причина; so, as a consequence, therefore — результат.",
      "cards": [
       {
        "t": "*As* it was late, we took a taxi.",
        "c": 0,
        "why": "*as* — «так как»: причина."
       },
       {
        "t": "We stayed in *because of* the rain.",
        "c": 0,
        "why": "*because of* — «из-за»: причина."
       },
       {
        "t": "She felt confident, *for* she had studied hard.",
        "c": 0,
        "why": "*for* — книжное «ибо»: причина."
       },
       {
        "t": "It was late, *so* we took a taxi.",
        "c": 1,
        "why": "*so* — «поэтому»: результат."
       },
       {
        "t": "It rained all day. *As a consequence*, the match was cancelled.",
        "c": 1,
        "why": "*as a consequence* — «вследствие этого»: результат."
       },
       {
        "t": "She had studied hard. *Therefore*, she felt confident.",
        "c": 1,
        "why": "*therefore* — «поэтому»: результат."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "due *to*, because *of* + существительное; the reason *for* + сущ., the reason *why* + предложение.",
   "items": [
    {
     "q": "The match was cancelled due ___ the rain.",
     "answers": [
      "to"
     ],
     "why": "*due to* + существительное — «из-за».",
     "wrong": [
      {
       "a": [
        "of",
        "for"
       ],
       "why": "Выражение одно: *due to*."
      }
     ],
     "other": "due … the rain — какое маленькое слово?",
     "retry": {
      "q": "The train was late due ___ a technical problem.",
      "answers": [
       "to"
      ],
      "why": "*due to* + существительное — «из-за».",
      "wrong": [
       {
        "a": [
         "of",
         "for"
        ],
        "why": "Выражение одно: *due to*."
       }
      ],
      "other": "due … a technical problem — какое маленькое слово?"
     }
    },
    {
     "q": "Nobody knows the reason ___ he left the team.",
     "answers": [
      "why",
      "that"
     ],
     "why": "После the reason — предложение (he left), поэтому *why*.",
     "wrong": [
      {
       "a": [
        "for",
        "of"
       ],
       "why": "the reason for — перед существительным. Перед предложением — *the reason why*."
      },
      {
       "a": [
        "because"
       ],
       "why": "Так не говорят: the reason *why* he left."
      }
     ],
     "other": "После пропуска — целое предложение (he left).",
     "retry": {
      "q": "I'll tell you the reason ___ I'm upset.",
      "answers": [
       "why",
       "that"
      ],
      "why": "После the reason — предложение (I'm upset), поэтому *why*.",
      "wrong": [
       {
        "a": [
         "for",
         "of"
        ],
        "why": "the reason for — перед существительным. Перед предложением — *the reason why*."
       },
       {
        "a": [
         "because"
        ],
        "why": "Так не говорят: the reason *why* I'm upset."
       }
      ],
      "other": "После пропуска — целое предложение (I'm upset)."
     }
    },
    {
     "q": "We stayed indoors because ___ the heavy rain.",
     "answers": [
      "of"
     ],
     "why": "Перед существительным — *because of*.",
     "wrong": [
      {
       "a": [
        "to",
        "for"
       ],
       "why": "Выражение одно: *because of*."
      }
     ],
     "other": "because … the heavy rain — какое маленькое слово?",
     "retry": {
      "q": "The roads were closed because ___ the snow.",
      "answers": [
       "of"
      ],
      "why": "Перед существительным — *because of*.",
      "wrong": [
       {
        "a": [
         "to",
         "for"
        ],
        "why": "Выражение одно: *because of*."
       }
      ],
      "other": "because … the snow — какое маленькое слово?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Почему тебя не было?",
   "hint": "Перед предложением — because / as; перед существительным — because of / due to; результат — as a result / therefore.",
   "items": [
    {
     "names": [
      "Amy",
      "Chris"
     ],
     "scene": "Amy meets Chris at school on Monday morning.",
     "lines": [
      {
       "who": 0,
       "t": "Why weren't you at the school meeting on Friday?"
      },
      {
       "who": 1,
       "t": "___ I had a terrible headache.",
       "opts": [
        {
         "t": "Because",
         "ok": true,
         "why": "Ответ на Why? с предложением (I had…) — *Because*."
        },
        {
         "t": "Because of",
         "why": "because of — перед существительным. Перед I had… — *Because*."
        },
        {
         "t": "Due to",
         "why": "due to — перед существительным. Перед предложением — *Because*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What was the reason ___ it?",
       "opts": [
        {
         "t": "for",
         "ok": true,
         "why": "Причина чего-то — *the reason for*."
        },
        {
         "t": "of",
         "why": "По-английски — *the reason for*, не of."
        },
        {
         "t": "why",
         "why": "the reason why — перед предложением. Перед it — *for*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Stress, I think. I didn't sleep well ___ the exams.",
       "opts": [
        {
         "t": "because of",
         "ok": true,
         "why": "Перед существительным (the exams) — *because of*."
        },
        {
         "t": "because",
         "why": "because — перед предложением. Перед the exams — *because of*."
        },
        {
         "t": "therefore",
         "why": "therefore — «поэтому», это результат. А тут причина — *because of*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You need a rest. You worked all weekend. ___, you're exhausted.",
       "opts": [
        {
         "t": "As a result",
         "ok": true,
         "why": "Работал все выходные — *в результате* вымотался: As a result."
        },
        {
         "t": "Because",
         "why": "because — причина. А «вымотался» — результат: *As a result*."
        },
        {
         "t": "Due to",
         "why": "due to — «из-за», перед существительным. Здесь результат: *As a result*."
        }
       ]
      }
     ],
     "why": "because / as + предложение; because of / due to + существительное; the reason for + сущ.; as a result — результат.",
     "retry": {
      "names": [
       "Kim",
       "Ryan"
      ],
      "scene": "Kim and Ryan are talking about the school football match.",
      "lines": [
       {
        "who": 0,
        "t": "Why was the match cancelled?"
       },
       {
        "who": 1,
        "t": "It was cancelled ___ the storm.",
        "opts": [
         {
          "t": "due to",
          "ok": true,
          "why": "Перед существительным (the storm) — *due to*."
         },
         {
          "t": "because",
          "why": "because — перед предложением. Перед the storm — *due to*."
         },
         {
          "t": "so",
          "why": "so — «поэтому», это результат. Тут причина — *due to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? I thought the reason ___ they cancelled it was the broken lights.",
        "opts": [
         {
          "t": "why",
          "ok": true,
          "why": "После the reason — предложение (they cancelled it): *why*."
         },
         {
          "t": "for",
          "why": "the reason for — перед существительным. Перед предложением — *why*."
         },
         {
          "t": "of",
          "why": "Так не говорят. Перед предложением — the reason *why*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No. ___ it was so windy, they didn't want to take any risks.",
        "opts": [
         {
          "t": "As",
          "ok": true,
          "why": "В начале перед предложением — *As* (= because)."
         },
         {
          "t": "Because of",
          "why": "because of — перед существительным. Перед it was… — *As*."
         },
         {
          "t": "For",
          "why": "for не ставят в начало предложения. В начале — *As* или Because."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, the pitch is flooded too. ___, the game will be played next week.",
        "opts": [
         {
          "t": "Therefore",
          "ok": true,
          "why": "Поле затоплено — *поэтому* игру перенесли: Therefore."
         },
         {
          "t": "Because",
          "why": "because — причина. А «игру перенесли» — результат: *Therefore*."
         },
         {
          "t": "Due to",
          "why": "due to — «из-за», перед существительным. Здесь результат: *Therefore*."
         }
        ]
       }
      ],
      "why": "because of / due to + существительное; the reason why + предложение; as в начале; therefore — результат."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди результат",
   "hint": "Результат — so, therefore, consequently, as a result («поэтому, в результате»). because, as — это причина.",
   "items": [
    {
     "task": "Нажми на все слова, которые вводят результат (= «поэтому, следовательно»).",
     "text": "Ella had a big exam on Monday, so she studied all weekend. She was very tired because she went to bed late every night. Therefore, she decided to take a break on Sunday evening. She slept well and, consequently, she felt great on Monday.",
     "ok": [
      7,
      24,
      38
     ],
     "notes": {
      "16": "*because* — «потому что»: это причина, а не результат."
     },
     "why": "so, Therefore, consequently — результат («поэтому, следовательно»). because — причина.",
     "retry": {
      "task": "Нажми на все слова, которые вводят результат (= «поэтому, следовательно»).",
      "text": "Our school bus broke down, so we were late for the concert. We missed the first song because the traffic was terrible. Consequently, we had to stand at the back. The music was very loud and, therefore, I left early.",
      "ok": [
       5,
       22,
       36
      ],
      "notes": {
       "17": "*because* — «потому что»: это причина, а не результат."
      },
      "why": "so, Consequently, therefore — результат («поэтому, следовательно»). because — причина."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перефразируй",
   "hint": "because + предложение → because of + существительное. so («поэтому») → because («потому что»), причина и результат меняются местами.",
   "items": [
    {
     "src": "We didn't go out because it was raining.",
     "task": "Перепиши с because of + the rain.",
     "answers": [
      "We didn't go out because of the rain.",
      "We did not go out because of the rain."
     ],
     "why": "because of + существительное: *because of the rain*.",
     "wrong": [
      {
       "a": [
        "We didn't go out because of it was raining."
       ],
       "why": "После because of — не предложение, а существительное: *because of the rain*."
      },
      {
       "a": [
        "We didn't go out because the rain."
       ],
       "why": "Перед существительным — *because of*."
      }
     ],
     "other": "We didn't go out because of …",
     "retry": {
      "src": "The plane was late because there was fog.",
      "task": "Перепиши с because of + the fog.",
      "answers": [
       "The plane was late because of the fog."
      ],
      "why": "because of + существительное: *because of the fog*.",
      "wrong": [
       {
        "a": [
         "The plane was late because of there was fog."
        ],
        "why": "После because of — не предложение, а существительное: *because of the fog*."
       },
       {
        "a": [
         "The plane was late because the fog."
        ],
        "why": "Перед существительным — *because of*."
       }
      ],
      "other": "The plane was late because of …"
     }
    },
    {
     "src": "She was stressed, so she couldn't sleep.",
     "task": "Начни с She couldn't sleep и используй because.",
     "answers": [
      "She couldn't sleep because she was stressed.",
      "She could not sleep because she was stressed."
     ],
     "why": "because + причина: *because she was stressed*.",
     "wrong": [
      {
       "a": [
        "She couldn't sleep because of she was stressed.",
        "She couldn't sleep because of stressed."
       ],
       "why": "Перед предложением (she was stressed) — просто *because*."
      }
     ],
     "other": "She couldn't sleep because …",
     "retry": {
      "src": "It was very cold, so we stayed inside.",
      "task": "Начни с We stayed inside и используй because.",
      "answers": [
       "We stayed inside because it was very cold."
      ],
      "why": "because + причина: *because it was very cold*.",
      "wrong": [
       {
        "a": [
         "We stayed inside because of it was very cold."
        ],
        "why": "Перед предложением (it was very cold) — просто *because*."
       }
      ],
      "other": "We stayed inside because …"
     }
    },
    {
     "src": "It was snowing heavily. The school was closed.",
     "task": "Соедини с помощью therefore.",
     "answers": [
      "It was snowing heavily. Therefore, the school was closed.",
      "It was snowing heavily; therefore, the school was closed.",
      "It was snowing heavily and therefore the school was closed."
     ],
     "why": "Сначала причина, потом *Therefore* + результат.",
     "wrong": [
      {
       "a": [
        "The school was closed. Therefore, it was snowing heavily."
       ],
       "why": "После therefore идёт результат, а не причина: It was snowing heavily. *Therefore*, the school was closed."
      }
     ],
     "other": "It was snowing heavily. Therefore, …",
     "retry": {
      "src": "Tom didn't revise. He failed the test.",
      "task": "Соедини с помощью therefore.",
      "answers": [
       "Tom didn't revise. Therefore, he failed the test.",
       "Tom did not revise. Therefore, he failed the test.",
       "Tom didn't revise; therefore, he failed the test.",
       "Tom didn't revise and therefore he failed the test."
      ],
      "why": "Сначала причина, потом *Therefore* + результат.",
      "wrong": [
       {
        "a": [
         "Tom failed the test. Therefore, he didn't revise."
        ],
        "why": "После therefore идёт результат, а не причина: Tom didn't revise. *Therefore*, he failed the test."
       }
      ],
      "other": "Tom didn't revise. Therefore, …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "Причина — «потому что, из-за, причина»; результат — «поэтому, в результате».",
   "items": [
    {
     "pairs": [
      {
       "l": "because",
       "r": "потому что",
       "why": "*because* + предложение."
      },
      {
       "l": "because of",
       "r": "из-за",
       "why": "*because of* + существительное."
      },
      {
       "l": "therefore",
       "r": "поэтому, следовательно",
       "why": "*therefore* — результат."
      },
      {
       "l": "the reason for",
       "r": "причина (чего-то)",
       "why": "*the reason for* + существительное."
      },
      {
       "l": "as a result",
       "r": "в результате",
       "why": "*as a result* — результат."
      },
      {
       "l": "on the grounds that",
       "r": "на том основании, что",
       "why": "*on the grounds that* — официальная причина."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "as",
        "r": "так как",
        "why": "*as* + предложение = because."
       },
       {
        "l": "due to",
        "r": "вследствие (+ сущ.)",
        "why": "*due to* + существительное."
       },
       {
        "l": "so",
        "r": "поэтому",
        "why": "*so* — результат."
       },
       {
        "l": "the reason why",
        "r": "причина, по которой",
        "why": "*the reason why* + предложение."
       },
       {
        "l": "as a consequence",
        "r": "вследствие этого",
        "why": "*as a consequence* — результат."
       },
       {
        "l": "due to the fact that",
        "r": "из-за того, что",
        "why": "*due to the fact that* + предложение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Перед существительным — because of / due to; причина чего-то — the reason for; в начале предложения — As / Because, не For.",
   "items": [
    {
     "s": "The game was cancelled because the storm.",
     "bad": 4,
     "fix": [
      "because of",
      "due to"
     ],
     "why": "Перед существительным (the storm) — *because of* или *due to*.",
     "wrong": [
      {
       "a": [
        "as",
        "for"
       ],
       "why": "as и for ставят перед предложением. Перед существительным — *because of*."
      }
     ],
     "retry": {
      "s": "The flight was delayed because the fog.",
      "bad": 4,
      "fix": [
       "because of",
       "due to"
      ],
      "why": "Перед существительным (the fog) — *because of* или *due to*.",
      "wrong": [
       {
        "a": [
         "as",
         "for"
        ],
        "why": "as и for ставят перед предложением. Перед существительным — *because of*."
       }
      ]
     }
    },
    {
     "s": "What is the reason of your stress?",
     "bad": 4,
     "fix": [
      "for"
     ],
     "why": "Причина чего-то — *the reason for*.",
     "wrong": [
      {
       "a": [
        "why"
       ],
       "why": "the reason why — перед предложением. Перед your stress — *for*."
      }
     ],
     "retry": {
      "s": "Nobody knows the reason of the accident.",
      "bad": 4,
      "fix": [
       "for"
      ],
      "why": "Причина чего-то — *the reason for*.",
      "wrong": [
       {
        "a": [
         "why"
        ],
        "why": "the reason why — перед предложением. Перед the accident — *for*."
       }
      ]
     }
    },
    {
     "s": "For it was late, we took a taxi.",
     "bad": 0,
     "fix": [
      "As",
      "Because",
      "Since"
     ],
     "why": "for не ставят в начало предложения: *As* (или Because) it was late…",
     "wrong": [
      {
       "a": [
        "Because of",
        "Due to"
       ],
       "why": "because of / due to — перед существительным. Перед it was late — *As* или *Because*."
      }
     ],
     "retry": {
      "s": "For the shop was closed, we went home.",
      "bad": 0,
      "fix": [
       "As",
       "Because",
       "Since"
      ],
      "why": "for не ставят в начало предложения: *As* (или Because) the shop was closed…",
      "wrong": [
       {
        "a": [
         "Because of",
         "Due to"
        ],
        "why": "because of / due to — перед существительным. Перед предложением — *As* или *Because*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Проверь, что идёт после слова: предложение или существительное. Причина — the reason for; for не ставят в начало.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "The concert was cancelled due to the storm.",
       "ok": true,
       "why": "Верно: due to + существительное.",
       "brief": "due to + существительное."
      },
      {
       "s": "I was late because of I missed the bus.",
       "ok": false,
       "why": "Перед предложением — *because*: I was late because I missed the bus.",
       "brief": "Да: нужно because."
      },
      {
       "s": "He felt calm, for he had prepared well.",
       "ok": true,
       "why": "Верно: for = because, книжное, после запятой.",
       "brief": "for — после запятой."
      },
      {
       "s": "What's the reason of your bad mood?",
       "ok": false,
       "why": "Причина чего-то — *the reason for*.",
       "brief": "Да: the reason for."
      },
      {
       "s": "She didn't revise. As a result, she failed the test.",
       "ok": true,
       "why": "Верно: as a result — результат.",
       "brief": "as a result — результат."
      },
      {
       "s": "They refused on the grounds of it was too expensive.",
       "ok": false,
       "why": "Перед предложением — *on the grounds that*: …on the grounds that it was too expensive.",
       "brief": "Да: on the grounds that."
      }
     ],
     "why": "because / as / for / on the grounds that + предложение; because of / due to + существительное; the reason for.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "We stayed at home because of the snow.",
        "ok": true,
        "why": "Верно: because of + существительное.",
        "brief": "because of + существительное."
       },
       {
        "s": "The trip was cancelled due to it was raining.",
        "ok": false,
        "why": "Перед предложением — *due to the fact that* (или because): …due to the fact that it was raining.",
        "brief": "Да: due to the fact that."
       },
       {
        "s": "That's the reason why I'm so tired.",
        "ok": true,
        "why": "Верно: the reason why + предложение.",
        "brief": "the reason why + предложение."
       },
       {
        "s": "For I was hungry, I made a sandwich.",
        "ok": false,
        "why": "for не ставят в начало: *As* (или Because) I was hungry, I made a sandwich.",
        "brief": "Да: в начале — As / Because."
       },
       {
        "s": "He was always late. Consequently, he lost his job.",
        "ok": true,
        "why": "Верно: consequently — результат.",
        "brief": "consequently — результат."
       },
       {
        "s": "Lack of sleep is the main reason of stress.",
        "ok": false,
        "why": "Причина чего-то — *the reason for*.",
        "brief": "Да: the reason for."
       }
      ],
      "why": "because / as + предложение; due to + сущ. или due to the fact that + предложение; for не в начале; the reason for."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "because of + существительное; the reason for + существительное. Одно слово лишнее.",
   "items": [
    {
     "ru": "Матч отменили из-за дождя.",
     "words": [
      "The",
      "match",
      "was",
      "cancelled",
      "because",
      "of",
      "the",
      "rain"
     ],
     "extra": [
      "for"
     ],
     "answer": "The match was cancelled because of the rain.",
     "alt": [],
     "why": "«из-за дождя» — *because of the rain*.",
     "extraWhy": {
      "for": "«из-за» — because of, for здесь лишний."
     },
     "wrong": [],
     "retry": {
      "ru": "Они опоздали из-за пробок.",
      "words": [
       "They",
       "were",
       "late",
       "because",
       "of",
       "the",
       "traffic"
      ],
      "extra": [
       "for"
      ],
      "answer": "They were late because of the traffic.",
      "alt": [],
      "why": "«из-за пробок» — *because of the traffic*.",
      "extraWhy": {
       "for": "«из-за» — because of, for здесь лишний."
      },
      "wrong": []
     }
    },
    {
     "ru": "Я не знаю причину его стресса.",
     "words": [
      "I",
      "don't",
      "know",
      "the",
      "reason",
      "for",
      "his",
      "stress"
     ],
     "extra": [
      "of"
     ],
     "answer": "I don't know the reason for his stress.",
     "alt": [],
     "why": "«причина чего-то» — *the reason for*.",
     "extraWhy": {
      "of": "По-английски — the reason for, а не of."
     },
     "wrong": [],
     "retry": {
      "ru": "Скажи мне причину своего решения.",
      "words": [
       "Tell",
       "me",
       "the",
       "reason",
       "for",
       "your",
       "decision"
      ],
      "extra": [
       "of"
      ],
      "answer": "Tell me the reason for your decision.",
      "alt": [],
      "why": "«причина чего-то» — *the reason for*.",
      "extraWhy": {
       "of": "По-английски — the reason for, а не of."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
