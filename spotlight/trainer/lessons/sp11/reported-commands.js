/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-commands",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech (orders, requests, suggestions)",
 "title": "Reported commands: told me to…, asked me not to…, advised me to…",
 "memo": {
  "rule": "Приказы, просьбы и советы пересказываем так: глагол + *кому* + *to* + глагол. Если просили *не* делать — *not to*.",
  "table": {
   "head": [
    "Сказали",
    "Пересказываем"
   ],
   "rows": [
    [
     "*приказ:*\n\"Stand up!\"",
     "The officer {b:ordered} us {g:to stand} up.\nОфицер приказал нам встать."
    ],
    [
     "*велели:*\n\"Switch off your phones.\"",
     "The teacher {b:told} us {g:to switch} off our phones.\nУчитель велел нам выключить телефоны."
    ],
    [
     "*просьба:*\n\"Please write to me.\"",
     "Ann {b:asked} me {g:to write} to her.\nЭнн попросила меня написать ей."
    ],
    [
     "*очень просит:*\n\"Please, please don't tell anyone!\"",
     "Jo {b:begged} me {r:not to tell} anyone.\nДжо умоляла меня никому не говорить."
    ],
    [
     "*совет:*\n\"You should see a doctor.\"",
     "Mum {b:advised} me {g:to see} a doctor.\nМама посоветовала мне сходить к врачу."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He told me don't touch it.",
    "good": "He told me not to touch it.",
    "why": "Запрет — *not to* + глагол."
   },
   {
    "bad": "She asked me help her.",
    "good": "She asked me to help her.",
    "why": "После asked me — *to*."
   },
   {
    "bad": "He told to me to wait.",
    "good": "He told me to wait.",
    "why": "«Кому» — сразу после told, без to."
   }
  ],
  "remember": "Кому — сразу после глагола: told *me*, asked *us*, advised *Tom*. Потом {g:to} + глагол, а запрет — {r:not to} + глагол.",
  "note": "please при пересказе пропадает. Совет «You shouldn't…» → advised me {r:not to}…: \"You shouldn't stay up late.\" → He advised me not to stay up late.",
  "examples": [
   {
    "en": "\"Don't use your phones during the test!\" → Mr Brown told us not to use our phones during the test.",
    "ru": "Мистер Браун велел нам не пользоваться телефонами во время теста."
   },
   {
    "en": "\"Could you post this letter, please?\" → Gran asked me to post the letter.",
    "ru": "Бабушка попросила меня отправить письмо."
   },
   {
    "en": "\"Please, please lend me your bike!\" → Tom begged me to lend him my bike.",
    "ru": "Том умолял меня одолжить ему велосипед."
   },
   {
    "en": "\"You should learn a second language.\" → My teacher advised me to learn a second language.",
    "ru": "Учитель посоветовал мне выучить второй язык."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: глагол + кому + *to* + глагол, запрет — *not to* + глагол.",
   "items": [
    {
     "q": "\"Don't open the door!\" the police officer said to us. → The police officer ordered us ___ the door.",
     "opts": [
      {
       "t": "not to open",
       "ok": true,
       "why": "Запрет при пересказе — *not to* + глагол: not to open."
      },
      {
       "t": "don't open",
       "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to open."
      },
      {
       "t": "to not open",
       "why": "*not* ставим перед to: *not to open*."
      }
     ],
     "retry": {
      "q": "\"Don't use your phones during the test!\" Mr Brown said to the class. → Mr Brown told the class ___ their phones during the test.",
      "opts": [
       {
        "t": "not to use",
        "ok": true,
        "why": "Запрет при пересказе — *not to* + глагол: not to use."
       },
       {
        "t": "don't use",
        "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to use."
       },
       {
        "t": "to not use",
        "why": "*not* ставим перед to: *not to use*."
       }
      ]
     }
    },
    {
     "q": "\"Please, please lend me your bike!\" Tom said to me. → Tom ___ me to lend him my bike.",
     "opts": [
      {
       "t": "begged",
       "ok": true,
       "why": "«Please, please» — очень просит, умоляет: *begged*."
      },
      {
       "t": "said",
       "why": "После *said* не ставят «кому + to». Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: *begged* me to lend."
      },
      {
       "t": "advised",
       "why": "*advised* — «посоветовал». А Том умоляет: *begged*."
      }
     ],
     "retry": {
      "q": "\"You should learn a second language,\" my teacher said to me. → My teacher ___ me to learn a second language.",
      "opts": [
       {
        "t": "advised",
        "ok": true,
        "why": "«You should…» — совет: *advised*."
       },
       {
        "t": "begged",
        "why": "*begged* — «умолял». А учитель советует: *advised*."
       },
       {
        "t": "said",
        "why": "После *said* не ставят «кому + to». Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: *advised* me to learn."
       }
      ]
     }
    },
    {
     "q": "\"Could you post this letter for me, please?\" Gran said to me. → Gran asked ___ the letter for her.",
     "opts": [
      {
       "t": "me to post",
       "ok": true,
       "why": "asked + кому + to: asked *me to post*."
      },
      {
       "t": "to me to post",
       "why": "«Кому» ставим сразу после глагола, без to: asked *me* to post."
      },
      {
       "t": "me post",
       "why": "После told / asked / advised + кому нужен *to* + глагол: asked me *to post*."
      }
     ],
     "retry": {
      "q": "\"Please turn the music down,\" our neighbour said to us. → Our neighbour asked ___ the music down.",
      "opts": [
       {
        "t": "us to turn",
        "ok": true,
        "why": "asked + кому + to: asked *us to turn*."
       },
       {
        "t": "to us to turn",
        "why": "«Кому» ставим сразу после глагола, без to: asked *us* to turn."
       },
       {
        "t": "us turn",
        "why": "После told / asked / advised + кому нужен *to* + глагол: asked us *to turn*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Приказ, просьба или совет?",
   "hint": "Приказ / «сделай!» → told, ordered. Просьба с please → asked, begged. «You should…» → advised.",
   "items": [
    {
     "cols": [
      "told / ordered",
      "asked / begged",
      "advised"
     ],
     "why": "Приказ → told / ordered; просьба → asked / begged; совет (should) → advised.",
     "cards": [
      {
       "t": "\"Sit down!\"",
       "c": 0,
       "why": "Приказ → *told / ordered* us to sit down."
      },
      {
       "t": "\"Don't move!\"",
       "c": 0,
       "why": "Приказ → *ordered* us not to move."
      },
      {
       "t": "\"Please help me.\"",
       "c": 1,
       "why": "Просьба → *asked* me to help."
      },
      {
       "t": "\"Please, please don't go!\"",
       "c": 1,
       "why": "Очень просит → *begged* me not to go."
      },
      {
       "t": "\"You should rest.\"",
       "c": 2,
       "why": "Совет → *advised* me to rest."
      },
      {
       "t": "\"You shouldn't eat so much sugar.\"",
       "c": 2,
       "why": "Совет → *advised* me not to eat so much sugar."
      }
     ],
     "retry": {
      "cols": [
       "told / ordered",
       "asked / begged",
       "advised"
      ],
      "why": "Приказ → told / ordered; просьба → asked / begged; совет (should) → advised.",
      "cards": [
       {
        "t": "\"Stop talking!\"",
        "c": 0,
        "why": "Приказ → *told* us to stop talking."
       },
       {
        "t": "\"Don't touch that!\"",
        "c": 0,
        "why": "Приказ → *told* me not to touch it."
       },
       {
        "t": "\"Could you call me, please?\"",
        "c": 1,
        "why": "Просьба → *asked* me to call."
       },
       {
        "t": "\"Please, please say yes!\"",
        "c": 1,
        "why": "Очень просит → *begged* me to say yes."
       },
       {
        "t": "\"You should read more.\"",
        "c": 2,
        "why": "Совет → *advised* me to read more."
       },
       {
        "t": "\"You shouldn't worry.\"",
        "c": 2,
        "why": "Совет → *advised* me not to worry."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с to",
   "hint": "told / asked / begged / advised + кому + *to* + глагол. Запрет или «не стоит» — *not to* + глагол.",
   "items": [
    {
     "q": "\"Write your names on the paper,\" the teacher said to us. → The teacher told us ___ (write) our names on the paper.",
     "answers": [
      "to write"
     ],
     "why": "После told / asked / advised + кому нужен *to* + глагол: *to write*.",
     "wrong": [
      {
       "a": [
        "write"
       ],
       "why": "После told / asked / advised + кому нужен *to* + глагол: *to write*."
      },
      {
       "a": [
        "writing"
       ],
       "why": "После told / asked / advised + кому нужен *to* + глагол: *to write*, не -ing."
      }
     ],
     "other": "Нужно to write.",
     "retry": {
      "q": "\"Stay together,\" the guide said to the tourists. → The guide told the tourists ___ (stay) together.",
      "answers": [
       "to stay"
      ],
      "why": "После told / asked / advised + кому нужен *to* + глагол: *to stay*.",
      "wrong": [
       {
        "a": [
         "stay"
        ],
        "why": "После told / asked / advised + кому нужен *to* + глагол: *to stay*."
       },
       {
        "a": [
         "staying"
        ],
        "why": "После told / asked / advised + кому нужен *to* + глагол: *to stay*, не -ing."
       }
      ],
      "other": "Нужно to stay."
     }
    },
    {
     "q": "\"Please don't call me after ten,\" Aunt Jane said to me. → Aunt Jane asked me ___ (not / call) her after ten.",
     "answers": [
      "not to call"
     ],
     "why": "Запрет при пересказе — *not to* + глагол: *not to call*.",
     "wrong": [
      {
       "a": [
        "don't call",
        "do not call"
       ],
       "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to call."
      },
      {
       "a": [
        "to not call"
       ],
       "why": "*not* ставим перед to: *not to call*."
      },
      {
       "a": [
        "not call"
       ],
       "why": "Нужен to: *not to call*."
      }
     ],
     "other": "Нужно not to call.",
     "retry": {
      "q": "\"Please don't read my diary!\" my sister said to me. → My sister begged me ___ (not / read) her diary.",
      "answers": [
       "not to read"
      ],
      "why": "Запрет при пересказе — *not to* + глагол: *not to read*.",
      "wrong": [
       {
        "a": [
         "don't read",
         "do not read"
        ],
        "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to read."
       },
       {
        "a": [
         "to not read"
        ],
        "why": "*not* ставим перед to: *not to read*."
       },
       {
        "a": [
         "not read"
        ],
        "why": "Нужен to: *not to read*."
       }
      ],
      "other": "Нужно not to read."
     }
    },
    {
     "q": "\"You shouldn't stay up so late,\" the doctor said to Mike. → The doctor advised Mike ___ (not / stay) up so late.",
     "answers": [
      "not to stay"
     ],
     "why": "«You shouldn't…» → advised + кому + *not to*: not to stay.",
     "wrong": [
      {
       "a": [
        "shouldn't stay",
        "should not stay"
       ],
       "why": "should при пересказе пропадает: advised Mike *not to stay*."
      },
      {
       "a": [
        "to not stay"
       ],
       "why": "*not* ставим перед to: *not to stay*."
      },
      {
       "a": [
        "don't stay"
       ],
       "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to stay."
      }
     ],
     "other": "Нужно not to stay.",
     "retry": {
      "q": "\"You should practise every day,\" the coach said to us. → The coach advised us ___ (practise) every day.",
      "answers": [
       "to practise",
       "to practice"
      ],
      "why": "«You should…» → advised + кому + *to*: to practise.",
      "wrong": [
       {
        "a": [
         "practise",
         "practice"
        ],
        "why": "После told / asked / advised + кому нужен *to* + глагол: *to practise*."
       },
       {
        "a": [
         "should practise",
         "should practice"
        ],
        "why": "should при пересказе пропадает: advised us *to practise*."
       }
      ],
      "other": "Нужно to practise."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Лагерь без телефонов",
   "hint": "told / asked / begged / advised + кому + to + глагол; запрет — not to.",
   "items": [
    {
     "names": [
      "Tom",
      "Hannah"
     ],
     "scene": "Ханна вернулась из летнего лагеря, где не разрешали телефоны. Том расспрашивает её.",
     "lines": [
      {
       "who": 0,
       "t": "How was your first day at the camp?"
      },
      {
       "who": 1,
       "t": "Strange! The leader ___ us to hand in our phones.",
       "opts": [
        {
         "t": "told",
         "ok": true,
         "why": "Велела — *told* us to hand in."
        },
        {
         "t": "said",
         "why": "После *said* не ставят «кому + to». Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: *told* us to hand in."
        },
        {
         "t": "talked",
         "why": "После talked не бывает «кому + to». Велела — *told*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? Did anyone complain?"
      },
      {
       "who": 1,
       "t": "Yes, Max ___ her to let him keep his phone.",
       "opts": [
        {
         "t": "begged",
         "ok": true,
         "why": "Макс очень просил — *begged* her to let him."
        },
        {
         "t": "advised",
         "why": "*advised* — «посоветовал». Макс умолял: *begged*."
        },
        {
         "t": "said",
         "why": "После *said* не ставят «кому + to». Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: *begged* her to let him."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what did she say?"
      },
      {
       "who": 1,
       "t": "She told him ___ silly and asked us all to write letters home.",
       "opts": [
        {
         "t": "not to be",
         "ok": true,
         "why": "Запрет при пересказе — *not to* + глагол: not to be silly."
        },
        {
         "t": "don't be",
         "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to be silly."
        },
        {
         "t": "to not be",
         "why": "*not* ставим перед to: *not to be*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Letters? Like in the old days?"
      },
      {
       "who": 1,
       "t": "Yes! And she advised ___ a diary too.",
       "opts": [
        {
         "t": "us to keep",
         "ok": true,
         "why": "advised + кому + to: advised *us to keep*."
        },
        {
         "t": "to us to keep",
         "why": "«Кому» ставим сразу после глагола, без to: advised *us* to keep."
        },
        {
         "t": "us keep",
         "why": "После told / asked / advised + кому нужен *to* + глагол: advised us *to keep*."
        }
       ]
      }
     ],
     "why": "told us to; begged her to; told him not to be; advised us to keep.",
     "retry": {
      "names": [
       "Liam",
       "Nora"
      ],
      "scene": "Нора готовилась к выступлению на школьном радио. Лиам спрашивает, как всё прошло.",
      "lines": [
       {
        "who": 0,
        "t": "How did your radio show go?"
       },
       {
        "who": 1,
        "t": "Well, the producer ___ me to speak more slowly.",
        "opts": [
         {
          "t": "told",
          "ok": true,
          "why": "Велел — *told* me to speak."
         },
         {
          "t": "said",
          "why": "После *said* не ставят «кому + to». Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: *told* me to speak."
         },
         {
          "t": "spoke",
          "why": "После spoke не бывает «кому + to». Велел — *told*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Were you nervous?"
       },
       {
        "who": 1,
        "t": "Very! I ___ my friend to sit in the studio with me.",
        "opts": [
         {
          "t": "begged",
          "ok": true,
          "why": "Я очень просила — *begged* my friend to sit."
         },
         {
          "t": "advised",
          "why": "*advised* — «посоветовала». Я умоляла: *begged*."
         },
         {
          "t": "said",
          "why": "После *said* не ставят «кому + to». Приказ — *told / ordered*, просьба — *asked / begged*, совет — *advised*: *begged* my friend to sit."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did anything go wrong?"
       },
       {
        "who": 1,
        "t": "Almost. The producer ordered us ___ the microphones.",
        "opts": [
         {
          "t": "not to touch",
          "ok": true,
          "why": "Запрет при пересказе — *not to* + глагол: not to touch."
         },
         {
          "t": "don't touch",
          "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to touch."
         },
         {
          "t": "to not touch",
          "why": "*not* ставим перед to: *not to touch*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Will you do it again?"
       },
       {
        "who": 1,
        "t": "Yes! My teacher advised ___ a podcast next.",
        "opts": [
         {
          "t": "me to try",
          "ok": true,
          "why": "advised + кому + to: advised *me to try*."
         },
         {
          "t": "to me to try",
          "why": "«Кому» ставим сразу после глагола, без to: advised *me* to try."
         },
         {
          "t": "me try",
          "why": "После told / asked / advised + кому нужен *to* + глагол: advised me *to try*."
         }
        ]
       }
      ],
      "why": "told me to; begged my friend to; ordered us not to; advised me to try."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "told / asked + кому + to + глагол; запрет — not to. please пропадает; my → his / her, me → him / her.",
   "items": [
    {
     "src": "\"Don't forget to feed the cat,\" Mum said to me.",
     "task": "С told: Mum told me …",
     "answers": [
      "Mum told me not to forget to feed the cat."
     ],
     "why": "Запрет при пересказе — *not to* + глагол: not to forget.",
     "wrong": [
      {
       "a": [
        "Mum told me don't forget to feed the cat.",
        "Mum told me do not forget to feed the cat."
       ],
       "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to forget."
      },
      {
       "a": [
        "Mum told me to not forget to feed the cat."
       ],
       "why": "*not* ставим перед to: *not to forget*."
      }
     ],
     "other": "Схема: Mum told me not to forget …",
     "retry": {
      "src": "\"Don't be late for dinner,\" Dad said to us.",
      "task": "С told: Dad told us …",
      "answers": [
       "Dad told us not to be late for dinner."
      ],
      "why": "Запрет при пересказе — *not to* + глагол: not to be late.",
      "wrong": [
       {
        "a": [
         "Dad told us don't be late for dinner.",
         "Dad told us do not be late for dinner."
        ],
        "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to be late."
       },
       {
        "a": [
         "Dad told us to not be late for dinner."
        ],
        "why": "*not* ставим перед to: *not to be*."
       }
      ],
      "other": "Схема: Dad told us not to be late …"
     }
    },
    {
     "src": "\"Can you help me with my homework, please?\" my little brother said to me.",
     "task": "С asked: My little brother asked me …",
     "answers": [
      "My little brother asked me to help him with his homework.",
      "My little brother asked me if I could help him with his homework."
     ],
     "why": "asked me *to help him* with *his* homework: please пропадает, me → him, my → his.",
     "wrong": [
      {
       "a": [
        "My little brother asked me to help me with my homework."
       ],
       "why": "Помогать нужно брату: help *him* with *his* homework."
      },
      {
       "a": [
        "My little brother asked me help him with his homework."
       ],
       "why": "После told / asked / advised + кому нужен *to* + глагол: asked me *to help*."
      },
      {
       "a": [
        "My little brother asked me to help him with his homework, please."
       ],
       "why": "please при пересказе пропадает."
      }
     ],
     "other": "Схема: My little brother asked me to help him with his homework.",
     "retry": {
      "src": "\"Could you open the window, please?\" Mrs Hall said to Ben.",
      "task": "С asked: Mrs Hall asked Ben …",
      "answers": [
       "Mrs Hall asked Ben to open the window.",
       "Mrs Hall asked Ben if he could open the window."
      ],
      "why": "asked Ben *to open* the window: please пропадает.",
      "wrong": [
       {
        "a": [
         "Mrs Hall asked Ben open the window."
        ],
        "why": "После told / asked / advised + кому нужен *to* + глагол: asked Ben *to open*."
       },
       {
        "a": [
         "Mrs Hall asked Ben to open the window, please.",
         "Mrs Hall asked Ben please to open the window."
        ],
        "why": "please при пересказе пропадает."
       },
       {
        "a": [
         "Mrs Hall asked to Ben to open the window."
        ],
        "why": "«Кому» ставим сразу после глагола, без to: asked *Ben* to open."
       }
      ],
      "other": "Схема: Mrs Hall asked Ben to open the window."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кому велели?",
   "hint": "«Кому» стоит сразу после told, asked, advised, begged, ordered.",
   "items": [
    {
     "task": "Нажми на всех, кому велели, кого попросили или кому посоветовали (в the pupils и her brother — на pupils и brother).",
     "text": "Before the trip, Mr Ross told the pupils to bring warm clothes. He asked Lucy to bring a map. Her mum advised her not to forget her gloves. Then Lucy begged her brother to lend her his camera.",
     "ok": [
      7,
      14,
      22,
      32
     ],
     "notes": {
      "7": "told *the pupils* to bring — кому велели.",
      "14": "asked *Lucy* to bring — кого попросили.",
      "22": "advised *her* — кому посоветовали.",
      "32": "begged *her brother* — кого умоляли.",
      "29": "Здесь Люси сама просит, а умоляет она брата.",
      "26": "*her gloves* — чьи перчатки, а не «кому».",
      "4": "Мистер Росс — тот, кто велит."
     },
     "why": "told *the pupils*, asked *Lucy*, advised *her*, begged *her brother*.",
     "retry": {
      "task": "Нажми на всех, кому велели, кого попросили или кому посоветовали (в the guests и his sister — на guests и sister).",
      "text": "At the radio station, the manager told Jack to speak slowly. She asked the guests not to touch the microphones. Jack's friend advised him to drink some water. Then Jack begged his sister to call the station.",
      "ok": [
       7,
       14,
       23,
       32
      ],
      "notes": {
       "7": "told *Jack* to speak — кому велели.",
       "14": "asked *the guests* — кого попросили.",
       "23": "advised *him* — кому посоветовали.",
       "32": "begged *his sister* — кого умоляли.",
       "29": "Здесь Джек сам просит, а умоляет он сестру.",
       "5": "Менеджер — тот, кто велит.",
       "19": "microphones — что не трогать, а не «кому»."
      },
      "why": "told *Jack*, asked *the guests*, advised *him*, begged *his sister*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Запрет — *not to* + глагол (не don't). После told / asked / advised + кому — *to* + глагол.",
   "items": [
    {
     "s": "The doctor told me don't eat so many sweets.",
     "bad": 4,
     "fix": [
      "not to"
     ],
     "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: told me *not to* eat.",
     "wrong": [
      {
       "a": [
        "to not"
       ],
       "why": "*not* ставим перед to: *not to*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Нужен и to: *not to* eat."
      }
     ],
     "pick": {
      "2": "*told me* стоит правильно — ошибка дальше.",
      "5": "*eat* стоит правильно."
     },
     "retry": {
      "s": "The guide told us don't touch the paintings.",
      "bad": 4,
      "fix": [
       "not to"
      ],
      "why": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: told us *not to* touch.",
      "wrong": [
       {
        "a": [
         "to not"
        ],
        "why": "*not* ставим перед to: *not to*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Нужен и to: *not to* touch."
       }
      ],
      "pick": {
       "2": "*told us* стоит правильно — ошибка дальше.",
       "5": "*touch* стоит правильно."
      }
     }
    },
    {
     "s": "Mum asked me buy some stamps on the way home.",
     "bad": 3,
     "fix": [
      "to buy"
     ],
     "why": "После told / asked / advised + кому нужен *to* + глагол: asked me *to buy*.",
     "wrong": [
      {
       "a": [
        "buying"
       ],
       "why": "После told / asked / advised + кому нужен *to* + глагол: *to buy*, не -ing."
      }
     ],
     "pick": {
      "1": "*asked me* стоит правильно — ошибка дальше.",
      "5": "*stamps* стоит правильно."
     },
     "retry": {
      "s": "Our teacher advised us read the book before the exam.",
      "bad": 4,
      "fix": [
       "to read"
      ],
      "why": "После told / asked / advised + кому нужен *to* + глагол: advised us *to read*.",
      "wrong": [
       {
        "a": [
         "reading"
        ],
        "why": "После told / asked / advised + кому нужен *to* + глагол: *to read*, не -ing."
       }
      ],
      "pick": {
       "2": "*advised us* стоит правильно — ошибка дальше.",
       "9": "*exam* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказали — как пересказали",
   "hint": "Приказ → told / ordered; просьба → asked / begged; совет → advised. Запрет — not to.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"Sit down, everyone!\"",
       "r": "He told everyone to sit down.",
       "why": "Велел → *told* + to."
      },
      {
       "l": "\"Could you close the door, please?\"",
       "r": "He asked me to close the door.",
       "why": "Просьба → *asked* + to."
      },
      {
       "l": "\"Please, please don't go!\"",
       "r": "He begged me not to go.",
       "why": "Умолял → *begged* + not to."
      },
      {
       "l": "\"You should take an umbrella.\"",
       "r": "He advised me to take an umbrella.",
       "why": "Совет → *advised* + to."
      },
      {
       "l": "\"Don't move!\"",
       "r": "He ordered us not to move.",
       "why": "Приказ → *ordered* + not to."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"Open your books!\"",
        "r": "She told us to open our books.",
        "why": "Велела → *told* + to."
       },
       {
        "l": "\"Could you wait here, please?\"",
        "r": "She asked me to wait there.",
        "why": "Просьба → *asked* + to; here → there."
       },
       {
        "l": "\"Please, please don't laugh!\"",
        "r": "She begged me not to laugh.",
        "why": "Умоляла → *begged* + not to."
       },
       {
        "l": "\"You should go to bed earlier.\"",
        "r": "She advised me to go to bed earlier.",
        "why": "Совет → *advised* + to."
       },
       {
        "l": "\"Don't shout!\"",
        "r": "She ordered us not to shout.",
        "why": "Приказ → *ordered* + not to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Глагол + кому (без to) + to + глагол. Запрет — not to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "She told us to be quiet.",
       "ok": true,
       "why": "told + кому + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "He asked me don't call him.",
       "ok": false,
       "why": "Нужно *asked me not to call* him.",
       "brief": "Нужно not to call."
      },
      {
       "s": "Dad advised me not to buy that phone.",
       "ok": true,
       "why": "advised + кому + not to — верно.",
       "brief": "Верно."
      },
      {
       "s": "The officer ordered to us to stop.",
       "ok": false,
       "why": "«Кому» без to: *ordered us to stop*.",
       "brief": "Нужно ordered us."
      },
      {
       "s": "Ann begged me not to tell her parents.",
       "ok": true,
       "why": "begged + кому + not to — верно.",
       "brief": "Верно."
      }
     ],
     "why": "told / asked / advised / begged / ordered + кому + (not) to + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The coach told us to run faster.",
        "ok": true,
        "why": "told + кому + to — верно.",
        "brief": "Верно."
       },
       {
        "s": "She advised me don't worry.",
        "ok": false,
        "why": "Нужно *advised me not to worry*.",
        "brief": "Нужно not to worry."
       },
       {
        "s": "Mum asked me to tidy my room.",
        "ok": true,
        "why": "asked + кому + to — верно.",
        "brief": "Верно."
       },
       {
        "s": "He begged to me to stay.",
        "ok": false,
        "why": "«Кому» без to: *begged me to stay*.",
        "brief": "Нужно begged me."
       },
       {
        "s": "The teacher ordered us not to talk.",
        "ok": true,
        "why": "ordered + кому + not to — верно.",
        "brief": "Верно."
       }
      ],
      "why": "told / asked / advised / begged / ordered + кому + (not) to + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Глагол + кому + (not) to + глагол.",
   "items": [
    {
     "ru": "Тренер велел нам не опаздывать.",
     "words": [
      "The",
      "coach",
      "told",
      "us",
      "not",
      "to",
      "be",
      "late."
     ],
     "extra": [
      "don't"
     ],
     "answer": "The coach told us not to be late.",
     "alt": [],
     "why": "Запрет при пересказе — *not to* + глагол: told us *not to be* late.",
     "wrong": [],
     "extraWhy": {
      "don't": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to be late."
     },
     "other": "Начни с The coach told us …",
     "retry": {
      "ru": "Мама попросила меня не шуметь.",
      "words": [
       "Mum",
       "asked",
       "me",
       "not",
       "to",
       "make",
       "a",
       "noise."
      ],
      "extra": [
       "don't"
      ],
      "answer": "Mum asked me not to make a noise.",
      "alt": [],
      "why": "Запрет при пересказе — *not to* + глагол: asked me *not to make* a noise.",
      "wrong": [],
      "extraWhy": {
       "don't": "*don't* остаётся только в прямой речи. При пересказе — *not to* + глагол: not to make a noise."
      },
      "other": "Начни с Mum asked me …"
     }
    },
    {
     "ru": "Врач посоветовал ему больше спать.",
     "words": [
      "The",
      "doctor",
      "advised",
      "him",
      "to",
      "sleep",
      "more."
     ],
     "extra": [
      "should"
     ],
     "answer": "The doctor advised him to sleep more.",
     "alt": [],
     "why": "advised + кому + to: advised him *to sleep*.",
     "wrong": [],
     "extraWhy": {
      "should": "should при пересказе пропадает: advised him *to sleep*."
     },
     "other": "Начни с The doctor advised him …",
     "retry": {
      "ru": "Она умоляла брата помочь ей.",
      "words": [
       "She",
       "begged",
       "her",
       "brother",
       "to",
       "help",
       "her."
      ],
      "extra": [
       "that"
      ],
      "answer": "She begged her brother to help her.",
      "alt": [],
      "why": "begged + кому + to: begged her brother *to help*.",
      "wrong": [],
      "extraWhy": {
       "that": "После begged + кому нужен to + глагол, не that."
      },
      "other": "Начни с She begged her brother …"
     }
    }
   ]
  }
 ]
};
