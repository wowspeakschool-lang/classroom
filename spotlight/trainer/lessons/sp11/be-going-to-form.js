/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-be-going-to-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "be going to",
 "title": "am / is / are going to: как построить",
 "video": "10+/10+/Plans for summer + Going to/29.05 Plans for summer + Going to.mp4",
 "memo": {
  "rule": "Сказать, что ты *собираешься* что-то сделать: {p:am} / {b:is} / {o:are} + *going to* + глагол в начальной форме.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "I\n→ {p:am}",
     "I{p:'m} going to visit my aunt.\n(= I {p:am} going to)\nЯ собираюсь навестить тётю."
    ],
    [
     "he / she / it\n→ {b:is}",
     "She{b:'s} going to call her gran.\n(= she {b:is} going to)\nОна собирается позвонить бабушке."
    ],
    [
     "we / you / they\n→ {o:are}",
     "They{o:'re} going to move house.\n(= they {o:are} going to)\nОни собираются переехать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не только местоимения",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Kate, my dad,\nour dog\n→ {b:is}",
      "My dad {b:is} going to cook.\nПапа собирается готовить."
     ],
     [
      "my parents,\nTom and I\n→ {o:are}",
      "Tom and I {o:are} going to paint the fence.\nМы с Томом собираемся покрасить забор."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to call Gran.",
    "good": "I'm going to call Gran.",
    "why": "Без *am / is / are* нельзя."
   },
   {
    "bad": "My parents is going to buy a car.",
    "good": "My parents are going to buy a car.",
    "why": "parents — их много: *are*."
   },
   {
    "bad": "She's going to visits us.",
    "good": "She's going to visit us.",
    "why": "После going to — глагол без *-s* и без *-ing*."
   }
  ],
  "remember": "*going to* никогда не стоит один: перед ним всегда {p:am} / {b:is} / {o:are}, после — глагол в начальной форме.",
  "note": "Короткие формы: I'm, he's, she's, it's, we're, you're, they're. Полные: I am going to, she is going to, they are going to.",
  "examples": [
   {
    "en": "I'm going to spend the summer with my grandparents.",
    "ru": "Я собираюсь провести лето у бабушки с дедушкой."
   },
   {
    "en": "My cousin is going to study in Edinburgh.",
    "ru": "Мой двоюродный брат собирается учиться в Эдинбурге."
   },
   {
    "en": "We're going to have a big family dinner on Sunday.",
    "ru": "В воскресенье мы собираемся устроить большой семейный ужин."
   },
   {
    "en": "Tom and Kate are going to get married in June.",
    "ru": "Том и Кейт собираются пожениться в июне."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "I — *am*; he, she, it, один человек — *is*; we, you, they, несколько людей — *are*. После going to — глагол в начальной форме.",
   "items": [
    {
     "q": "My grandparents ___ going to celebrate their golden wedding.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "grandparents — их двое: *are* going to."
      },
      {
       "t": "is",
       "why": "*is* — когда человек один. Бабушка и дедушка — это they: *are*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Здесь they: *are*."
      }
     ],
     "retry": {
      "q": "My little sister ___ going to start school in September.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "my sister — одна, это she: *is* going to."
       },
       {
        "t": "are",
        "why": "*are* — когда людей несколько. Сестра одна — she: *is*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Здесь she: *is*."
       }
      ]
     }
    },
    {
     "q": "Tom and I ___ going to make a cake for Mum.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "Tom and I = we: *are* going to."
      },
      {
       "t": "am",
       "why": "*am* — только когда I стоит одно. Tom and I = we: *are*."
      },
      {
       "t": "is",
       "why": "*is* — когда человек один. Tom and I — двое: *are*."
      }
     ],
     "retry": {
      "q": "I ___ going to tidy my room this afternoon.",
      "opts": [
       {
        "t": "am",
        "ok": true,
        "why": "С I — *am*: I am going to."
       },
       {
        "t": "is",
        "why": "*is* — с he, she, it. С I — *am*."
       },
       {
        "t": "are",
        "why": "*are* — с we, you, they. С I — *am*."
       }
      ]
     }
    },
    {
     "q": "Dad is going to ___ a new job next month.",
     "opts": [
      {
       "t": "start",
       "ok": true,
       "why": "После going to — глагол в начальной форме: going to *start*."
      },
      {
       "t": "starts",
       "why": "После going to -s не ставят: going to *start*."
      },
      {
       "t": "starting",
       "why": "После going to -ing не ставят: going to *start*."
      }
     ],
     "retry": {
      "q": "We're going to ___ our cousins in Spain.",
      "opts": [
       {
        "t": "visit",
        "ok": true,
        "why": "После going to — глагол в начальной форме: going to *visit*."
       },
       {
        "t": "visits",
        "why": "После going to -s не ставят: going to *visit*."
       },
       {
        "t": "visiting",
        "why": "После going to -ing не ставят: going to *visit*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "am, is или are?",
   "say": "Разложи слова по столбикам: какое слово нужно перед going to?",
   "hint": "I — am; один человек или предмет — is; несколько людей, we, you, they — are.",
   "items": [
    {
     "cols": [
      "am",
      "is",
      "are"
     ],
     "why": "I — am; он, она, оно, один человек — is; мы, вы, они и несколько людей — are.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С I — *am*: I am going to."
      },
      {
       "t": "my uncle",
       "c": 1,
       "why": "my uncle = he: *is*."
      },
      {
       "t": "Sarah and her sister",
       "c": 2,
       "why": "Сара и сестра — двое, they: *are*."
      },
      {
       "t": "our dog",
       "c": 1,
       "why": "our dog = it: *is*."
      },
      {
       "t": "you",
       "c": 2,
       "why": "С you — всегда *are*."
      },
      {
       "t": "my cousins",
       "c": 2,
       "why": "cousins — их несколько, they: *are*."
      }
     ],
     "retry": {
      "cols": [
       "am",
       "is",
       "are"
      ],
      "why": "I — am; он, она, оно, один человек — is; мы, вы, они и несколько людей — are.",
      "cards": [
       {
        "t": "Tom and I",
        "c": 2,
        "why": "Tom and I = we: *are*."
       },
       {
        "t": "the baby",
        "c": 1,
        "why": "the baby — один, he или she: *is*."
       },
       {
        "t": "I",
        "c": 0,
        "why": "С I — *am*: I am going to."
       },
       {
        "t": "they",
        "c": 2,
        "why": "С they — *are*."
       },
       {
        "t": "Grandma",
        "c": 1,
        "why": "Grandma = she: *is*."
       },
       {
        "t": "my aunt and uncle",
        "c": 2,
        "why": "Тётя и дядя — двое, they: *are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши am / is / are going to + глагол из скобок. Короткие формы ('m, 's, 're) тоже засчитаем.",
   "hint": "am / is / are + going to + глагол без изменений.",
   "items": [
    {
     "q": "My brother ___ (move) out next month.",
     "answers": [
      "is going to move",
      "'s going to move"
     ],
     "why": "my brother = he: *is going to move*.",
     "wrong": [
      {
       "a": [
        "going to move"
       ],
       "why": "Не хватает *is*: is going to move."
      },
      {
       "a": [
        "are going to move",
        "am going to move"
       ],
       "why": "Брат один — he: *is* going to."
      },
      {
       "a": [
        "is going to moves",
        "is going to moving",
        "is going move"
       ],
       "why": "После going to — глагол в начальной форме: is going to *move*."
      }
     ],
     "other": "Нужно is + going to + move.",
     "retry": {
      "q": "My parents ___ (paint) the living room.",
      "answers": [
       "are going to paint",
       "'re going to paint"
      ],
      "why": "my parents = they: *are going to paint*.",
      "wrong": [
       {
        "a": [
         "going to paint"
        ],
        "why": "Не хватает *are*: are going to paint."
       },
       {
        "a": [
         "is going to paint",
         "am going to paint"
        ],
        "why": "Родителей двое — they: *are* going to."
       },
       {
        "a": [
         "are going to paints",
         "are going to painting",
         "are going paint"
        ],
        "why": "После going to — глагол в начальной форме: are going to *paint*."
       }
      ],
      "other": "Нужно are + going to + paint."
     }
    },
    {
     "q": "I ___ (call) my best friend tonight.",
     "answers": [
      "am going to call",
      "'m going to call"
     ],
     "why": "С I — *am going to call*.",
     "wrong": [
      {
       "a": [
        "going to call"
       ],
       "why": "Не хватает *am*: I am going to call."
      },
      {
       "a": [
        "is going to call",
        "are going to call"
       ],
       "why": "С I — только *am*."
      },
      {
       "a": [
        "am going to calls",
        "am going to calling",
        "am going call"
       ],
       "why": "После going to — глагол в начальной форме: am going to *call*."
      }
     ],
     "other": "Нужно am + going to + call.",
     "retry": {
      "q": "We ___ (have) a party for Grandad.",
      "answers": [
       "are going to have",
       "'re going to have"
      ],
      "why": "С we — *are going to have*.",
      "wrong": [
       {
        "a": [
         "going to have"
        ],
        "why": "Не хватает *are*: we are going to have."
       },
       {
        "a": [
         "is going to have",
         "am going to have"
        ],
        "why": "С we — только *are*."
       },
       {
        "a": [
         "are going to has",
         "are going to having",
         "are going have"
        ],
        "why": "После going to — глагол в начальной форме: are going to *have*."
       }
      ],
      "other": "Нужно are + going to + have."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "hint": "I — am, один человек — is, несколько — are. После going to — глагол в начальной форме.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт и Бен рассказывают друг другу о планах на выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Any plans for the weekend, Ben?"
      },
      {
       "who": 1,
       "t": "Yes, I ___ going to help my uncle on his farm.",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "С I — *am*: I am going to help."
        },
        {
         "t": "is",
         "why": "*is* — с he, she, it. С I — *am*."
        },
        {
         "t": "are",
         "why": "*are* — с we, you, they. С I — *am*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! My sister and I ___ going to babysit our cousins.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "My sister and I = we: *are* going to."
        },
        {
         "t": "am",
         "why": "*am* — только когда I одно. My sister and I = we: *are*."
        },
        {
         "t": "is",
         "why": "*is* — когда человек один. Здесь двое: *are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "How old are they?"
      },
      {
       "who": 0,
       "t": "Three and five. They're going to ___ us crazy!",
       "opts": [
        {
         "t": "drive",
         "ok": true,
         "why": "После going to — начальная форма: going to *drive* us crazy."
        },
        {
         "t": "drives",
         "why": "После going to -s не ставят: going to *drive*."
        },
        {
         "t": "driving",
         "why": "После going to -ing не ставят: going to *drive*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good luck! And my mum ___ going to visit Gran on Sunday.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "my mum = she: *is* going to."
        },
        {
         "t": "are",
         "why": "*are* — когда людей несколько. Мама одна: *is*."
        },
        {
         "t": "am",
         "why": "*am* — только с I. Здесь she: *is*."
        }
       ]
      }
     ],
     "why": "I am, my sister and I are, my mum is + going to + глагол в начальной форме (drive).",
     "retry": {
      "names": [
       "Leo",
       "Mia"
      ],
      "scene": "Лео и Мия говорят о семейных планах на каникулы.",
      "lines": [
       {
        "who": 1,
        "t": "Any plans for the holidays, Leo?"
       },
       {
        "who": 0,
        "t": "Yes! My parents ___ going to rent a house by the sea.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "my parents = they: *are* going to."
         },
         {
          "t": "is",
          "why": "*is* — когда человек один. Родителей двое: *are*."
         },
         {
          "t": "am",
          "why": "*am* — только с I. Здесь they: *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you! I ___ going to stay at home.",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "С I — *am*: I am going to stay."
         },
         {
          "t": "are",
          "why": "*are* — с we, you, they. С I — *am*."
         },
         {
          "t": "is",
          "why": "*is* — с he, she, it. С I — *am*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, why?"
       },
       {
        "who": 1,
        "t": "My aunt ___ going to have a baby!",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "my aunt = she: *is* going to."
         },
         {
          "t": "are",
          "why": "*are* — когда людей несколько. Тётя одна: *is*."
         },
         {
          "t": "am",
          "why": "*am* — только с I. Здесь she: *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! So you're going to ___ a new cousin!",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "После going to — начальная форма: going to *have*."
         },
         {
          "t": "has",
          "why": "После going to — начальная форма *have*, не has."
         },
         {
          "t": "having",
          "why": "После going to -ing не ставят: going to *have*."
         }
        ]
       }
      ],
      "why": "my parents are, I am, my aunt is + going to + глагол в начальной форме (have)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Проверь: есть ли am / is / are перед going to и стоит ли после него глагол в начальной форме.",
   "items": [
    {
     "q": "Четыре предложения составлены верно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "I'm going to visit my gran.",
       "why": "Верно: I'm going to + visit."
      },
      {
       "t": "She's going to bake a cake.",
       "why": "Верно: She's going to + bake."
      },
      {
       "t": "They're going to get married.",
       "why": "Верно: They're going to + get married."
      },
      {
       "t": "He going to call you later.",
       "ok": true,
       "why": "Здесь ошибка: пропущено is. Нужно *He's going to call*."
      },
      {
       "t": "We're going to clean the house.",
       "why": "Верно: We're going to + clean."
      }
     ],
     "why": "Перед going to всегда am / is / are, после — глагол в начальной форме.",
     "retry": {
      "q": "Четыре предложения составлены верно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "My uncle is going to sell his car.",
        "why": "Верно: is going to + sell."
       },
       {
        "t": "Our neighbours are going to have a party.",
        "why": "Верно: are going to + have."
       },
       {
        "t": "I'm going to text my cousin.",
        "why": "Верно: I'm going to + text."
       },
       {
        "t": "Lisa is going to studies abroad.",
        "ok": true,
        "why": "Здесь ошибка: после going to -s не ставят. Нужно *going to study*."
       },
       {
        "t": "You're going to meet my parents tonight.",
        "why": "Верно: You're going to + meet."
       }
      ],
      "why": "Перед going to всегда am / is / are, после — глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Сделай так, как сказано в задании.",
   "hint": "am / is / are + going to + глагол в начальной форме. Меняешь, кто делает, — проверь am / is / are.",
   "items": [
    {
     "src": "I'm going to make dinner tonight. (my brothers)",
     "task": "Замени I на *my brothers*.",
     "answers": [
      "My brothers are going to make dinner tonight.",
      "Tonight my brothers are going to make dinner."
     ],
     "why": "my brothers = they: *are going to make*.",
     "wrong": [
      {
       "a": [
        "My brothers is going to make dinner tonight.",
        "My brothers am going to make dinner tonight."
       ],
       "why": "Братьев несколько — they: *are* going to."
      },
      {
       "a": [
        "My brothers going to make dinner tonight."
       ],
       "why": "Не хватает *are*: My brothers are going to…"
      }
     ],
     "other": "Схема: My brothers are going to make dinner tonight.",
     "retry": {
      "src": "We're going to decorate the house for Christmas. (Mum)",
      "task": "Замени we на *Mum*.",
      "answers": [
       "Mum is going to decorate the house for Christmas.",
       "Mum's going to decorate the house for Christmas."
      ],
      "why": "Mum = she: *is going to decorate*.",
      "wrong": [
       {
        "a": [
         "Mum are going to decorate the house for Christmas.",
         "Mum am going to decorate the house for Christmas."
        ],
        "why": "Мама одна — she: *is* going to."
       },
       {
        "a": [
         "Mum is going to decorates the house for Christmas.",
         "Mum is going to decorating the house for Christmas."
        ],
        "why": "После going to — глагол в начальной форме: *decorate*."
       }
      ],
      "other": "Схема: Mum is going to decorate the house for Christmas."
     }
    },
    {
     "src": "Tom / visit / his grandparents / on Saturday",
     "task": "Составь предложение с *going to*.",
     "answers": [
      "Tom is going to visit his grandparents on Saturday.",
      "Tom's going to visit his grandparents on Saturday.",
      "On Saturday Tom is going to visit his grandparents.",
      "On Saturday Tom's going to visit his grandparents."
     ],
     "why": "Tom = he: *is going to visit*.",
     "wrong": [
      {
       "a": [
        "Tom going to visit his grandparents on Saturday."
       ],
       "why": "Не хватает *is*: Tom is going to visit."
      },
      {
       "a": [
        "Tom are going to visit his grandparents on Saturday.",
        "Tom am going to visit his grandparents on Saturday."
       ],
       "why": "Том один — he: *is* going to."
      },
      {
       "a": [
        "Tom is going to visits his grandparents on Saturday.",
        "Tom is going to visiting his grandparents on Saturday."
       ],
       "why": "После going to — глагол в начальной форме: *visit*."
      }
     ],
     "other": "Схема: Tom is going to visit his grandparents on Saturday.",
     "retry": {
      "src": "my parents / buy / a new sofa",
      "task": "Составь предложение с *going to*.",
      "answers": [
       "My parents are going to buy a new sofa."
      ],
      "why": "my parents = they: *are going to buy*.",
      "wrong": [
       {
        "a": [
         "My parents going to buy a new sofa."
        ],
        "why": "Не хватает *are*: My parents are going to buy."
       },
       {
        "a": [
         "My parents is going to buy a new sofa.",
         "My parents am going to buy a new sofa."
        ],
        "why": "Родителей двое — they: *are* going to."
       },
       {
        "a": [
         "My parents are going to buys a new sofa.",
         "My parents are going to buying a new sofa."
        ],
        "why": "После going to — глагол в начальной форме: *buy*."
       }
      ],
      "other": "Схема: My parents are going to buy a new sofa."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где am / is / are для going to?",
   "hint": "Ищи am / is / are (или 'm, 's, 're) прямо перед going to. 's в aunt's или Tom's — это «чей», а не is.",
   "items": [
    {
     "task": "Нажми на слова, в которых есть am / is / are, нужные для going to.",
     "text": "My aunt's house is big. This summer we're going to stay there. My cousins are going to show us the beach. Their dog is very friendly.",
     "ok": [
      7,
      14
     ],
     "notes": {
      "7": "we're = we are — перед going to.",
      "14": "are — перед going to.",
      "1": "aunt's — «тётин» (чей дом), а не is.",
      "3": "is — «дом большой», going to тут нет.",
      "23": "is — «собака дружелюбная», going to тут нет."
     },
     "why": "Для going to нужны *we're* и *are*. Остальные is и 's к going to не относятся.",
     "retry": {
      "task": "Нажми на слова, в которых есть am / is / are, нужные для going to.",
      "text": "Tom's sister is a nurse. She's going to work in London. Her parents are going to visit her soon. Tom is very proud of her.",
      "ok": [
       5,
       13
      ],
      "notes": {
       "5": "She's = She is — перед going to.",
       "13": "are — перед going to.",
       "0": "Tom's — «сестра Тома» (чья сестра), а не is.",
       "2": "is — «она медсестра», going to тут нет.",
       "20": "is — «Том гордится», going to тут нет."
      },
      "why": "Для going to нужны *She's* и *are*. Остальные is и 's к going to не относятся."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Проверь три вещи: есть ли am / is / are, подходит ли оно к тому, кто делает, и нет ли -s или -ing после going to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My parents are going to buy a dog.",
       "ok": true,
       "why": "Верно: parents — *are* going to buy.",
       "brief": "parents — are."
      },
      {
       "s": "I is going to text Mum.",
       "ok": false,
       "why": "С I — *am*: I am going to text.",
       "brief": "Ошибка: I am."
      },
      {
       "s": "Gran is going to stay with us for a week.",
       "ok": true,
       "why": "Верно: Gran — *is* going to stay.",
       "brief": "Gran — is."
      },
      {
       "s": "We're going to having a barbecue.",
       "ok": false,
       "why": "После going to -ing не ставят: going to *have*.",
       "brief": "Ошибка: going to have."
      },
      {
       "s": "Jack's going to meet his girlfriend's parents.",
       "ok": true,
       "why": "Верно: Jack's = Jack is going to meet.",
       "brief": "Jack's = Jack is."
      }
     ],
     "why": "am / is / are + going to + глагол в начальной форме.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My sister is going to borrow my dress.",
        "ok": true,
        "why": "Верно: sister — *is* going to borrow.",
        "brief": "sister — is."
       },
       {
        "s": "Our neighbours is going to move.",
        "ok": false,
        "why": "neighbours — их несколько: *are* going to move.",
        "brief": "Ошибка: neighbours are."
       },
       {
        "s": "I'm going to invites all my friends.",
        "ok": false,
        "why": "После going to -s не ставят: going to *invite*.",
        "brief": "Ошибка: going to invite."
       },
       {
        "s": "They're going to celebrate at a restaurant.",
        "ok": true,
        "why": "Верно: They're going to celebrate.",
        "brief": "They're going to + celebrate."
       },
       {
        "s": "Dad going to fix my bike.",
        "ok": false,
        "why": "Не хватает *is*: Dad is going to fix.",
        "brief": "Ошибка: Dad is going to."
       }
      ],
      "why": "am / is / are + going to + глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь am / is / are и глагол после going to.",
   "items": [
    {
     "s": "My cousins is going to spend Christmas with us.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "cousins — их несколько: *are* going to.",
     "wrong": [
      {
       "a": [
        "am",
        "be"
       ],
       "why": "cousins = they: *are*."
      }
     ],
     "pick": {
      "1": "*cousins* на месте — ошибка в слове перед going to.",
      "5": "*spend* на месте: после going to — начальная форма."
     },
     "retry": {
      "s": "Emma and her mum is going to bake cookies.",
      "bad": 4,
      "fix": [
       "are"
      ],
      "why": "Эмма и мама — двое: *are* going to.",
      "wrong": [
       {
        "a": [
         "am",
         "be"
        ],
        "why": "Emma and her mum = they: *are*."
       }
      ],
      "pick": {
       "3": "*mum* на месте — ошибка в слове перед going to.",
       "7": "*bake* на месте: после going to — начальная форма."
      }
     }
    },
    {
     "s": "I'm going to helps Dad in the garden.",
     "bad": 3,
     "fix": [
      "help"
     ],
     "why": "После going to -s не ставят: going to *help*.",
     "wrong": [
      {
       "a": [
        "helping",
        "helped"
       ],
       "why": "После going to — начальная форма: *help*."
      }
     ],
     "pick": {
      "0": "*I'm* на месте: I am going to.",
      "1": "*going* на месте — ошибка в глаголе после going to."
     },
     "retry": {
      "s": "She's going to writing a letter to her gran.",
      "bad": 3,
      "fix": [
       "write"
      ],
      "why": "После going to -ing не ставят: going to *write*.",
      "wrong": [
       {
        "a": [
         "writes",
         "wrote"
        ],
        "why": "После going to — начальная форма: *write*."
       }
      ],
      "pick": {
       "0": "*She's* на месте: she is going to.",
       "1": "*going* на месте — ошибка в глаголе после going to."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + am / is / are + going to + глагол + остальное.",
   "items": [
    {
     "ru": "Я собираюсь помириться с сестрой.",
     "words": [
      "I'm",
      "going",
      "to",
      "make",
      "up",
      "with",
      "my",
      "sister"
     ],
     "extra": [
      "makes"
     ],
     "answer": "I'm going to make up with my sister.",
     "why": "I'm going to + make up (помириться).",
     "extraWhy": {
      "makes": "После going to -s не ставят: going to *make*."
     },
     "wrong": [
      {
       "a": "I'm going to make with my sister up.",
       "why": "make up — вместе: *make up with my sister*."
      }
     ],
     "other": "Схема: I'm going to make up with my sister.",
     "retry": {
      "ru": "Мы собираемся навестить двоюродных братьев.",
      "words": [
       "we're",
       "going",
       "to",
       "visit",
       "our",
       "cousins"
      ],
      "extra": [
       "visiting"
      ],
      "answer": "We're going to visit our cousins.",
      "why": "We're going to + visit.",
      "extraWhy": {
       "visiting": "После going to -ing не ставят: going to *visit*."
      },
      "wrong": [
       {
        "a": "We're going to our cousins visit.",
        "why": "Глагол сразу после going to: going to *visit* our cousins."
       }
      ],
      "other": "Схема: We're going to visit our cousins."
     }
    },
    {
     "ru": "Мой дедушка собирается купить новую машину.",
     "words": [
      "my",
      "grandad",
      "is",
      "going",
      "to",
      "buy",
      "a",
      "new",
      "car"
     ],
     "extra": [
      "are"
     ],
     "answer": "My grandad is going to buy a new car.",
     "why": "my grandad = he: *is going to buy*.",
     "extraWhy": {
      "are": "Дедушка один — he: *is*, а не are."
     },
     "wrong": [
      {
       "a": "My grandad going to is buy a new car.",
       "why": "is — перед going to: *is going to buy*."
      }
     ],
     "other": "Схема: My grandad is going to buy a new car.",
     "retry": {
      "ru": "Мои родители собираются отпраздновать годовщину свадьбы.",
      "words": [
       "my",
       "parents",
       "are",
       "going",
       "to",
       "celebrate",
       "their",
       "anniversary"
      ],
      "extra": [
       "is"
      ],
      "answer": "My parents are going to celebrate their anniversary.",
      "why": "my parents = they: *are going to celebrate*.",
      "extraWhy": {
       "is": "Родителей двое — they: *are*, а не is."
      },
      "wrong": [
       {
        "a": "My parents going to are celebrate their anniversary.",
        "why": "are — перед going to: *are going to celebrate*."
       }
      ],
      "other": "Схема: My parents are going to celebrate their anniversary."
     }
    }
   ]
  }
 ]
};
