/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-so-neither",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "So / Neither / Nor (agreement)",
 "title": "So do I, Neither can I и as did his parents",
 "memo": {
  "rule": "«И я тоже», «и он тоже» коротко: к *утверждению* — {g:So} + помощник + кто, к *отрицанию* — {r:Neither} / {r:Nor} + помощник + кто. Порядок — как в вопросе.",
  "table": {
   "head": [
    "Первая фраза",
    "«И … тоже»"
   ],
   "rows": [
    [
     "I {b:love} travelling.\nЯ люблю путешествовать.",
     "{g:So} {b:do} I.\nЯ тоже."
    ],
    [
     "Tom {b:went} to Rome.\nТом ездил в Рим.",
     "{g:So} {b:did} Kate.\nКейт тоже."
    ],
    [
     "I {b:can} ski.\nЯ умею кататься на лыжах.",
     "{g:So} {b:can} my sister.\nМоя сестра тоже."
    ],
    [
     "I {b:haven't} been to Spain.\nЯ не был в Испании.",
     "{r:Neither} {b:have} I.\nЯ тоже не был."
    ],
    [
     "Ann {b:isn't} ready.\nАнна не готова.",
     "{r:Nor} {b:am} I.\nЯ тоже не готов."
    ]
   ]
  },
  "tables": [
   {
    "title": "Какой помощник взять",
    "head": [
     "В первой фразе",
     "В ответе"
    ],
    "rows": [
     [
      "can, will, have…",
      "тот же: I {b:will} go. — So {b:will} I."
     ],
     [
      "просто глагол:\nlove, loves, went",
      "{b:do / does / did}:\nShe loves pizza. — So {b:do} I."
     ],
     [
      "am / is / are",
      "по новому «кто»:\nAnn {b:is} tired. — So {b:am} I."
     ]
    ]
   },
   {
    "title": "Книжно: as + помощник + кто («как и»)",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:as did}",
      "He loved the sea, {p:as did} his grandparents.\nОн любил море, как и его бабушка с дедушкой."
     ],
     [
      "{p:as was}",
      "She was born in York, {p:as was} her mother.\nОна родилась в Йорке, как и её мама."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "— I didn't like it. — So didn't I.",
    "good": "— I didn't like it. — Neither did I.",
    "why": "К отрицанию — *Neither / Nor*, и помощник *без not*."
   },
   {
    "bad": "— I can't swim. — Neither I can.",
    "good": "— I can't swim. — Neither can I.",
    "why": "Сначала *помощник*, потом кто."
   },
   {
    "bad": "— Kate is hungry. — So is I.",
    "good": "— Kate is hungry. — So am I.",
    "why": "am / is / are — по новому «кто»: I → *am*."
   }
  ],
  "remember": "{g:So} / {r:Neither} + *помощник* + *кто*. После Neither / Nor — *без not*: Neither {b:do} I.",
  "note": "Neither и Nor — одно и то же. never в первой фразе — тоже отрицание: I've never flown. — Neither have I.",
  "examples": [
   {
    "en": "— I love the seaside. — So do I.",
    "ru": "— Я обожаю море. — Я тоже."
   },
   {
    "en": "Peter didn't come to the party. Neither did James.",
    "ru": "Питер не пришёл на вечеринку. Джеймс тоже."
   },
   {
    "en": "— I can't stand the cold. — Nor can my brother.",
    "ru": "— Я терпеть не могу холод. — Мой брат тоже."
   },
   {
    "en": "He became a sailor, as did his father.",
    "ru": "Он стал моряком, как и его отец."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери ответ",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "q": "— I've never been to Australia. — ___ I.",
     "opts": [
      {
       "t": "Neither have",
       "ok": true,
       "why": "never — отрицание → *Neither*, помощник из первой фразы — *have*."
      },
      {
       "t": "So have",
       "why": "So — к утверждению. А never — это отрицание → *Neither have* I."
      },
      {
       "t": "Neither haven't",
       "why": "После Neither помощник без not: *Neither have* I."
      }
     ],
     "retry": {
      "q": "— I'd love to visit Iceland. — ___ I.",
      "opts": [
       {
        "t": "So would",
        "ok": true,
        "why": "Утверждение → *So*; I'd = I would → помощник *would*."
       },
       {
        "t": "Neither would",
        "why": "Neither — к отрицанию. А тут утверждение → *So would* I."
       },
       {
        "t": "So do",
        "why": "I'd = I *would*, значит, и в ответе *would*: So would I."
       }
      ]
     }
    },
    {
     "q": "— Max can speak three languages. — ___ his sister.",
     "opts": [
      {
       "t": "So can",
       "ok": true,
       "why": "Утверждение → *So*; в первой фразе can → *can*."
      },
      {
       "t": "So does",
       "why": "do / does берём, только если в первой фразе нет помощника. Тут есть can → *So can*."
      },
      {
       "t": "Neither can",
       "why": "Neither — к отрицанию. А тут утверждение → *So can*."
      }
     ],
     "retry": {
      "q": "— Our flight wasn't delayed. — ___ ours.",
      "opts": [
       {
        "t": "Neither was",
        "ok": true,
        "why": "Отрицание → *Neither*; в первой фразе wasn't → *was*."
       },
       {
        "t": "So was",
        "why": "So — к утверждению. А тут wasn't → *Neither was*."
       },
       {
        "t": "Neither wasn't",
        "why": "После Neither помощник без not: *Neither was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди ответ",
   "say": "Соедини фразу с ответом «я тоже».",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "pairs": [
      {
       "l": "I went to Paris last summer.",
       "r": "So did I.",
       "why": "went — просто глагол в прошлом → *did*."
      },
      {
       "l": "I'm going to Paris next summer.",
       "r": "So am I.",
       "why": "I'm = I am → *So am I*."
      },
      {
       "l": "I've been to Paris twice.",
       "r": "So have I.",
       "why": "I've = I have → *So have I*."
      },
      {
       "l": "I can't speak French.",
       "r": "Neither can I.",
       "why": "can't — отрицание → *Neither can I*."
      },
      {
       "l": "I don't like long flights.",
       "r": "Neither do I.",
       "why": "don't — отрицание → *Neither do I*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I was tired after the trip.",
        "r": "So was I.",
        "why": "was → *So was I*."
       },
       {
        "l": "I love camping.",
        "r": "So do I.",
        "why": "love — просто глагол → *So do I*."
       },
       {
        "l": "I'll take a taxi.",
        "r": "So will I.",
        "why": "I'll = I will → *So will I*."
       },
       {
        "l": "I didn't buy any souvenirs.",
        "r": "Neither did I.",
        "why": "didn't — отрицание → *Neither did I*."
       },
       {
        "l": "I haven't packed yet.",
        "r": "Neither have I.",
        "why": "haven't — отрицание → *Neither have I*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши помощник",
   "say": "Впиши одно слово-помощник.",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "q": "— Emma visited the British Museum. — So ___ Jack.",
     "answers": [
      "did"
     ],
     "why": "visited — просто глагол в прошлом → So *did* Jack.",
     "wrong": [
      {
       "a": [
        "visited"
       ],
       "why": "Смысловой глагол не повторяем, нужен помощник: So *did* Jack."
      },
      {
       "a": [
        "does",
        "do"
       ],
       "why": "Это было в прошлом (visited) → *did*."
      },
      {
       "a": [
        "was"
       ],
       "why": "В первой фразе нет was, просто глагол в прошлом → *did*."
      }
     ],
     "other": "Нужно: did.",
     "retry": {
      "q": "— I'm not afraid of flying. — Neither ___ my brother.",
      "answers": [
       "is"
      ],
      "why": "my brother — он → Neither *is* my brother.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. my brother — он → *is*."
       },
       {
        "a": [
         "isn't"
        ],
        "why": "После Neither помощник без not: Neither *is*."
       },
       {
        "a": [
         "does"
        ],
        "why": "В первой фразе am (I'm), значит, в ответе тоже to be: *is*."
       }
      ],
      "other": "Нужно: is."
     }
    },
    {
     "q": "— My parents have never been abroad. — Nor ___ my grandparents.",
     "answers": [
      "have"
     ],
     "why": "never — отрицание, помощник have → Nor *have* my grandparents.",
     "wrong": [
      {
       "a": [
        "haven't"
       ],
       "why": "После Nor помощник без not: Nor *have*."
      },
      {
       "a": [
        "has"
       ],
       "why": "my grandparents — они → *have*."
      },
      {
       "a": [
        "did",
        "do"
       ],
       "why": "В первой фразе есть помощник have → *have*."
      }
     ],
     "other": "Нужно: have.",
     "retry": {
      "q": "— Lucy will be late. — So ___ Tom.",
      "answers": [
       "will"
      ],
      "why": "В первой фразе will → So *will* Tom.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Помощник в первой фразе — will → So *will* Tom."
       },
       {
        "a": [
         "does"
        ],
        "why": "do / does берём, только если помощника нет. Тут will → *will*."
       }
      ],
      "other": "Нужно: will."
     }
    },
    {
     "q": "She was born in Scotland, as ___ her mother.",
     "answers": [
      "was"
     ],
     "why": "В первой части was → as *was* her mother («как и её мама»).",
     "wrong": [
      {
       "a": [
        "did"
       ],
       "why": "В первой части уже есть помощник was → as *was*."
      },
      {
       "a": [
        "is"
       ],
       "why": "Это прошлое (was) → as *was*."
      }
     ],
     "other": "Нужно: was.",
     "retry": {
      "q": "He worked as a pilot, as ___ his father.",
      "answers": [
       "did"
      ],
      "why": "worked — просто глагол в прошлом → as *did* his father («как и его отец»).",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "В первой части нет was, просто глагол worked → *did*."
       },
       {
        "a": [
         "does"
        ],
        "why": "Это прошлое (worked) → *did*."
       },
       {
        "a": [
         "worked"
        ],
        "why": "Смысловой глагол не повторяем, нужен помощник: as *did*."
       }
      ],
      "other": "Нужно: did."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "У нас всё одинаково",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Элла и Сэм выбирают, куда поехать на каникулах.",
     "lines": [
      {
       "who": 0,
       "t": "I hate long flights."
      },
      {
       "who": 1,
       "t": "___ I. I always feel sick on planes.",
       "opts": [
        {
         "t": "So do",
         "ok": true,
         "why": "hate — просто глагол, утверждение → *So do* I."
        },
        {
         "t": "Neither do",
         "why": "Neither — к отрицанию. I hate — утверждение → *So do* I."
        },
        {
         "t": "So am",
         "why": "В первой фразе нет am, просто глагол → *So do* I."
        }
       ]
      },
      {
       "who": 0,
       "t": "And I don't like airport food."
      },
      {
       "who": 1,
       "t": "___ I. It's too expensive.",
       "opts": [
        {
         "t": "Neither do",
         "ok": true,
         "why": "don't — отрицание → *Neither do* I."
        },
        {
         "t": "So do",
         "why": "So — к утверждению. Тут don't → *Neither do* I."
        },
        {
         "t": "Neither don't",
         "why": "После Neither помощник без not: *Neither do* I."
        }
       ]
      },
      {
       "who": 0,
       "t": "Guess what? I've already booked a train ticket to Scotland!"
      },
      {
       "who": 1,
       "t": "Really? ___ I! Let's travel together.",
       "opts": [
        {
         "t": "So have",
         "ok": true,
         "why": "I've = I have → *So have* I."
        },
        {
         "t": "So did",
         "why": "В первой фразе помощник have (I've booked) → *So have* I."
        },
        {
         "t": "Neither have",
         "why": "Neither — к отрицанию. Тут утверждение → *So have* I."
        }
       ]
      }
     ],
     "why": "So do I (hate), Neither do I (don't like), So have I (I've booked).",
     "retry": {
      "names": [
       "Ella",
       "Sam"
      ],
      "scene": "Элла и Сэм завтра едут на экскурсию с классом.",
      "lines": [
       {
        "who": 0,
        "t": "I'm really excited about the school trip!"
       },
       {
        "who": 1,
        "t": "___ I! I can't wait.",
        "opts": [
         {
          "t": "So am",
          "ok": true,
          "why": "I'm = I am → *So am* I."
         },
         {
          "t": "So do",
          "why": "В первой фразе am (I'm) → *So am* I."
         },
         {
          "t": "Neither am",
          "why": "Neither — к отрицанию. Тут утверждение → *So am* I."
         }
        ]
       },
       {
        "who": 0,
        "t": "I didn't sleep well last night."
       },
       {
        "who": 1,
        "t": "___ I. I was too nervous.",
        "opts": [
         {
          "t": "Neither did",
          "ok": true,
          "why": "didn't — отрицание → *Neither did* I."
         },
         {
          "t": "So did",
          "why": "So — к утверждению. Тут didn't → *Neither did* I."
         },
         {
          "t": "Neither didn't",
          "why": "После Neither помощник без not: *Neither did* I."
         }
        ]
       },
       {
        "who": 0,
        "t": "My mum will drive us to the station."
       },
       {
        "who": 1,
        "t": "___ my dad! Great, we can all go together.",
        "opts": [
         {
          "t": "So will",
          "ok": true,
          "why": "В первой фразе will → *So will* my dad."
         },
         {
          "t": "So does",
          "why": "do / does — только если помощника нет. Тут will → *So will*."
         },
         {
          "t": "Neither will",
          "why": "Neither — к отрицанию. Тут утверждение → *So will*."
         }
        ]
       }
      ],
      "why": "So am I (I'm), Neither did I (didn't), So will my dad (will)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "So или Neither?",
   "say": "Куда подходит ответ «я тоже»?",
   "hint": "Утверждение → So. Отрицание (not, n't, never) → Neither.",
   "items": [
    {
     "cols": [
      "So do / can / have I.",
      "Neither do / can / have I."
     ],
     "why": "К утверждению — So, к отрицанию (n't, never) — Neither.",
     "cards": [
      {
       "t": "I love hiking.",
       "c": 0,
       "why": "Утверждение → *So do I*."
      },
      {
       "t": "I can ski.",
       "c": 0,
       "why": "Утверждение → *So can I*."
      },
      {
       "t": "I've seen that film.",
       "c": 0,
       "why": "Утверждение → *So have I*."
      },
      {
       "t": "I don't eat meat.",
       "c": 1,
       "why": "don't — отрицание → *Neither do I*."
      },
      {
       "t": "I can't swim.",
       "c": 1,
       "why": "can't — отрицание → *Neither can I*."
      },
      {
       "t": "I've never flown.",
       "c": 1,
       "why": "never — тоже отрицание → *Neither have I*."
      }
     ],
     "retry": {
      "cols": [
       "So was / will / do I.",
       "Neither was / will / did I."
      ],
      "why": "К утверждению — So, к отрицанию — Neither.",
      "cards": [
       {
        "t": "I was late.",
        "c": 0,
        "why": "Утверждение → *So was I*."
       },
       {
        "t": "I'll come.",
        "c": 0,
        "why": "Утверждение → *So will I*."
       },
       {
        "t": "I like museums.",
        "c": 0,
        "why": "Утверждение → *So do I*."
       },
       {
        "t": "I wasn't hungry.",
        "c": 1,
        "why": "wasn't — отрицание → *Neither was I*."
       },
       {
        "t": "I won't go.",
        "c": 1,
        "why": "won't — отрицание → *Neither will I*."
       },
       {
        "t": "I didn't call.",
        "c": 1,
        "why": "didn't — отрицание → *Neither did I*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Перепиши, как сказано.",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "src": "Kate likes jazz. Her brother likes jazz too.",
     "task": "Соедини с so: Kate likes jazz, and so …",
     "answers": [
      "Kate likes jazz, and so does her brother."
     ],
     "why": "likes — просто глагол → and so *does her brother*.",
     "wrong": [
      {
       "a": [
        "Kate likes jazz, and so likes her brother."
       ],
       "why": "Смысловой глагол не повторяем — нужен помощник: so *does* her brother."
      },
      {
       "a": [
        "Kate likes jazz, and so her brother does."
       ],
       "why": "Порядок как в вопросе: сначала помощник, потом кто — so *does her brother*."
      },
      {
       "a": [
        "Kate likes jazz, and so do her brother."
       ],
       "why": "her brother — он → *does*."
      }
     ],
     "other": "Нужно: Kate likes jazz, and so does her brother.",
     "retry": {
      "src": "Ben can't drive. His sister can't drive either.",
      "task": "Соедини с neither: Ben can't drive, and neither …",
      "answers": [
       "Ben can't drive, and neither can his sister.",
       "Ben cannot drive, and neither can his sister."
      ],
      "why": "can't — отрицание → and neither *can his sister*.",
      "wrong": [
       {
        "a": [
         "Ben can't drive, and neither can't his sister.",
         "Ben cannot drive, and neither can't his sister."
        ],
        "why": "После neither помощник без not: neither *can*."
       },
       {
        "a": [
         "Ben can't drive, and neither his sister can.",
         "Ben cannot drive, and neither his sister can."
        ],
        "why": "Порядок как в вопросе: neither *can his sister*."
       }
      ],
      "other": "Нужно: Ben can't drive, and neither can his sister."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "task": "Нажми на слово после so / neither / nor везде, где оно неправильное.",
     "text": "My friend Ella and I are very similar. She loves the seaside, and so do I. She can't stand the cold, and neither can't I. Last year she went to Greece, and so went I. She has never been to Asia, and nor have I.",
     "ok": [
      23,
      33
     ],
     "notes": {
      "14": "so do I — верно: loves → do.",
      "43": "nor have I — верно: has never been → have."
     },
     "why": "Ошибки: neither can't I → neither *can* I (без not); so went I → so *did* I (вместо глагола — помощник).",
     "retry": {
      "task": "Нажми на слово после so / neither / nor везде, где оно неправильное.",
      "text": "Max and his brother are twins. Max is tall, and so are his brother. Max doesn't like football, and neither does his brother. Max has visited Japan, and so has his brother. Max will study in London, and so does his brother.",
      "ok": [
       11,
       39
      ],
      "notes": {
       "20": "neither does his brother — верно: doesn't → does.",
       "29": "so has his brother — верно: has visited → has."
      },
      "why": "Ошибки: so are his brother → so *is* (он); so does his brother → so *will* (в первой части will)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "ru": "Том не был в Шотландии, и я тоже.",
     "words": [
      "Tom",
      "hasn't",
      "been",
      "to",
      "Scotland",
      "and",
      "neither",
      "have",
      "I"
     ],
     "extra": [
      "haven't"
     ],
     "answer": "Tom hasn't been to Scotland, and neither have I.",
     "why": "Отрицание → neither + помощник + кто: *neither have I*.",
     "extraWhy": {
      "haven't": "После neither помощник без not: neither *have* I."
     },
     "wrong": [
      {
       "a": "Tom hasn't been to Scotland and neither I have.",
       "why": "После neither сначала помощник, потом кто: neither *have I*."
      }
     ],
     "other": "Tom hasn't been to Scotland, + and neither + have + I.",
     "retry": {
      "ru": "Моя сестра обожает сёрфинг, и я тоже.",
      "words": [
       "my",
       "sister",
       "loves",
       "surfing",
       "and",
       "so",
       "do",
       "I"
      ],
      "extra": [
       "am"
      ],
      "answer": "My sister loves surfing, and so do I.",
      "why": "loves — просто глагол → so + *do* + I.",
      "extraWhy": {
       "am": "В первой части нет am, просто глагол loves → so *do* I."
      },
      "wrong": [
       {
        "a": "My sister loves surfing and so I do.",
        "why": "so I do — это «и правда люблю». «И я тоже» — *so do I*: сначала помощник."
       }
      ],
      "other": "My sister loves surfing, + and so + do + I."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "s": "— I didn't enjoy the flight. — So did I.",
     "bad": 7,
     "fix": [
      "Neither",
      "Nor"
     ],
     "why": "didn't — отрицание → *Neither* did I.",
     "wrong": [],
     "pick": {
      "8": "*did* — верно: didn't → did. Ошибка в другом слове."
     },
     "retry": {
      "s": "— I'm not hungry. — Neither do I.",
      "bad": 6,
      "fix": [
       "am"
      ],
      "why": "I'm not = I am not → Neither *am* I.",
      "wrong": [
       {
        "a": [
         "don't",
         "am not"
        ],
        "why": "После Neither помощник без not: Neither *am* I."
       }
      ],
      "pick": {
       "5": "*Neither* — верно: I'm not — отрицание. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "К утверждению — So, к отрицанию — Neither / Nor. Дальше помощник, потом кто. Помощник — из первой фразы; если там просто глагол — do / does / did.",
   "items": [
    {
     "q": "Правильно ли составлен ответ?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "— I love sailing. — So do I.",
       "ok": true,
       "why": "love — просто глагол → *So do I*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "— I can't dance. — So can't I.",
       "ok": false,
       "why": "К отрицанию — *Neither can I*.",
       "brief": "Нужно Neither can I."
      },
      {
       "s": "— Mark isn't at home. — Neither is Sue.",
       "ok": true,
       "why": "isn't → *Neither is* Sue. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "He enjoyed the trip, as did his friends.",
       "ok": true,
       "why": "enjoyed → as *did* his friends. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "— I've finished my packing. — So did I.",
       "ok": false,
       "why": "I've = I have → *So have I*.",
       "brief": "Нужно So have I."
      }
     ],
     "why": "So — к утверждению, Neither / Nor — к отрицанию; помощник — из первой фразы (или do / does / did).",
     "retry": {
      "q": "Правильно ли составлен ответ?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "— I didn't hear the alarm. — Nor did I.",
        "ok": true,
        "why": "didn't → *Nor did I*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "— Lucy is going to Italy. — So am I.",
        "ok": true,
        "why": "is going — to be, а для I → *am*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "— I won't be late. — Neither will be I.",
        "ok": false,
        "why": "После помощника сразу кто: *Neither will I*.",
        "brief": "Нужно Neither will I."
       },
       {
        "s": "She speaks French, as does her mother.",
        "ok": true,
        "why": "speaks → as *does* her mother. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "— I don't like spiders. — Neither don't I.",
        "ok": false,
        "why": "После Neither помощник без not: *Neither do I*.",
        "brief": "Нужно Neither do I."
       }
      ],
      "why": "So — к утверждению, Neither / Nor — к отрицанию; помощник — из первой фразы (или do / does / did)."
     }
    }
   ]
  }
 ]
};
