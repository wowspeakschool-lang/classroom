/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-perfect-continuous-form",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: have / has been + V-ing",
 "video": "10+/10+/Present Perfect vs Present Perfect Continuous/Present Perfect vs Present Perfect Continuous 06.11.mp4",
 "memo": {
  "rule": "Present Perfect Continuous — «делаю какое-то время и до сих пор». Форма из трёх частей: {g:have/has} + {b:been} + глагол с {o:-ing}.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I, you,\nwe, they",
     "{g:have} {b:been} V{o:‑ing}\n= {g:'ve} {b:been}",
     "We{g:'ve} {b:been} cook{o:ing} all morning.\nМы готовим всё утро."
    ],
    [
     "he, she, it",
     "{g:has} {b:been} V{o:‑ing}\n= {g:'s} {b:been}",
     "Mum {g:has} {b:been} bak{o:ing} since ten.\nМама печёт с десяти часов."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется -ing",
    "head": [
     "Глагол",
     "Правило",
     "С -ing"
    ],
    "rows": [
     [
      "cook, wait",
      "просто + ing",
      "cook{o:ing}, wait{o:ing}"
     ],
     [
      "make, bake",
      "*e* на конце убираем",
      "mak{o:ing}, bak{o:ing}"
     ],
     [
      "chop, shop,\nswim",
      "короткий, гласная + согласная → согласную *удваиваем*",
      "cho{o:pping}, sho{o:pping},\nswi{o:mming}"
     ],
     [
      "fry, study",
      "*y* остаётся",
      "fry{o:ing}, study{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have been cooking.",
    "good": "She has been cooking.",
    "why": "he / she / it → *has*."
   },
   {
    "bad": "I have cooking for an hour.",
    "good": "I have been cooking for an hour.",
    "why": "Без *been* нельзя."
   },
   {
    "bad": "They have been make pizza.",
    "good": "They have been making pizza.",
    "why": "После been — глагол с *-ing*."
   }
  ],
  "remember": "Три части, ни одну не пропускаем: {g:have/has} + {b:been} + V{o:‑ing}. {b:been} всегда одно и то же — его не меняем.",
  "note": "В разговоре сокращают: I've been = I have been, she's been = she has been.",
  "examples": [
   {
    "en": "I've been waiting for you for twenty minutes.",
    "ru": "Я жду тебя уже двадцать минут."
   },
   {
    "en": "Dad has been cooking since six o'clock.",
    "ru": "Папа готовит с шести часов."
   },
   {
    "en": "We've been shopping all day.",
    "ru": "Мы весь день ходим по магазинам."
   },
   {
    "en": "She's been chopping vegetables for ten minutes.",
    "ru": "Она режет овощи уже десять минут."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как добавить -ing?",
   "say": "Разложи глаголы по столбикам.",
   "hint": "e на конце убираем (make → making). Короткий глагол на гласную + согласную — согласную удваиваем (chop → chopping). Остальным просто + ing, y остаётся (fry → frying).",
   "items": [
    {
     "cols": [
      "просто + ing",
      "e убираем",
      "удваиваем букву"
     ],
     "why": "waiting, peeling, frying — просто + ing; making, baking, slicing — e убираем; chopping, shopping, stirring — удваиваем.",
     "cards": [
      {
       "t": "wait",
       "c": 0,
       "why": "wait + ing = *waiting*: две гласные ai перед t, не удваиваем."
      },
      {
       "t": "make",
       "c": 1,
       "why": "e на конце убираем: *making*."
      },
      {
       "t": "chop",
       "c": 2,
       "why": "Короткий глагол, o + p → удваиваем p: *chopping*."
      },
      {
       "t": "peel",
       "c": 0,
       "why": "peel + ing = *peeling*: две гласные ee, не удваиваем."
      },
      {
       "t": "bake",
       "c": 1,
       "why": "e на конце убираем: *baking*."
      },
      {
       "t": "shop",
       "c": 2,
       "why": "Короткий глагол, o + p → удваиваем p: *shopping*."
      },
      {
       "t": "fry",
       "c": 0,
       "why": "y остаётся: fry + ing = *frying*."
      },
      {
       "t": "slice",
       "c": 1,
       "why": "e на конце убираем: *slicing*."
      },
      {
       "t": "stir",
       "c": 2,
       "why": "Короткий глагол, i + r → удваиваем r: *stirring* (помешивать)."
      }
     ],
     "retry": {
      "cols": [
       "просто + ing",
       "e убираем",
       "удваиваем букву"
      ],
      "why": "boiling, buying, playing — просто + ing; tasting, serving, preparing — e убираем; swimming, sitting, planning — удваиваем.",
      "cards": [
       {
        "t": "boil",
        "c": 0,
        "why": "boil + ing = *boiling*: две гласные oi, не удваиваем."
       },
       {
        "t": "taste",
        "c": 1,
        "why": "e на конце убираем: *tasting*."
       },
       {
        "t": "swim",
        "c": 2,
        "why": "Короткий глагол, i + m → удваиваем m: *swimming*."
       },
       {
        "t": "buy",
        "c": 0,
        "why": "buy + ing = *buying*: y остаётся."
       },
       {
        "t": "serve",
        "c": 1,
        "why": "e на конце убираем: *serving*."
       },
       {
        "t": "sit",
        "c": 2,
        "why": "Короткий глагол, i + t → удваиваем t: *sitting*."
       },
       {
        "t": "play",
        "c": 0,
        "why": "play + ing = *playing*: y остаётся."
       },
       {
        "t": "prepare",
        "c": 1,
        "why": "e на конце убираем: *preparing*."
       },
       {
        "t": "plan",
        "c": 2,
        "why": "Короткий глагол, a + n → удваиваем n: *planning*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери недостающую часть",
   "hint": "Формула: have/has + been + V-ing. he / she / it и любой один человек или животное (Mum, the dog) → has; I / you / we / they и много людей (my friends) → have.",
   "items": [
    {
     "q": "Mum ___ been cooking since nine.",
     "opts": [
      {
       "t": "has",
       "ok": true,
       "why": "Mum — это she, значит *has been*."
      },
      {
       "t": "have",
       "why": "have — для I, you, we, they. Mum — это she: *has*."
      },
      {
       "t": "is",
       "why": "is + been не бывает. Формула: *has been* + V-ing."
      }
     ],
     "retry": {
      "q": "Our dog ___ been sleeping in the kitchen all morning.",
      "opts": [
       {
        "t": "has",
        "ok": true,
        "why": "Our dog — это it, значит *has been*."
       },
       {
        "t": "have",
        "why": "have — для I, you, we, they. Собака одна (it): *has*."
       },
       {
        "t": "is",
        "why": "is + been не бывает. Формула: *has been* + V-ing."
       }
      ]
     }
    },
    {
     "q": "We have ___ shopping for three hours.",
     "opts": [
      {
       "t": "been",
       "ok": true,
       "why": "Вторая часть формулы — всегда *been*."
      },
      {
       "t": "be",
       "why": "be — начальная форма. После have нужна форма *been*."
      },
      {
       "t": "being",
       "why": "being здесь не ставят. Формула: have + *been* + V-ing."
      }
     ],
     "retry": {
      "q": "My friends have ___ waiting for the bus for ages.",
      "opts": [
       {
        "t": "been",
        "ok": true,
        "why": "Вторая часть формулы — всегда *been*."
       },
       {
        "t": "be",
        "why": "be — начальная форма. После have нужна форма *been*."
       },
       {
        "t": "are",
        "why": "are после have не ставят. Формула: have + *been* + V-ing."
       }
      ]
     }
    },
    {
     "q": "I've been ___ potatoes for ten minutes.",
     "opts": [
      {
       "t": "peeling",
       "ok": true,
       "why": "После been — глагол с -ing: *peeling*."
      },
      {
       "t": "peel",
       "why": "После been нужна форма с -ing: *peeling*."
      },
      {
       "t": "peeled",
       "why": "peeled — третья форма (Present Perfect: I've peeled). После been — *peeling*."
      }
     ],
     "retry": {
      "q": "Grandma has been ___ biscuits since lunch.",
      "opts": [
       {
        "t": "baking",
        "ok": true,
        "why": "После been — глагол с -ing, e на конце убираем: *baking*."
       },
       {
        "t": "bakeing",
        "why": "Глагол кончается на e — e убираем: *baking*."
       },
       {
        "t": "baked",
        "why": "baked — третья форма. После been нужна форма с -ing: *baking*."
       }
      ]
     }
    },
    {
     "q": "They ___ been playing football all afternoon.",
     "opts": [
      {
       "t": "have",
       "ok": true,
       "why": "They → *have been*."
      },
      {
       "t": "has",
       "why": "has — для he, she, it. They → *have*."
      },
      {
       "t": "are",
       "why": "are + been не бывает. Формула: *have been* + V-ing."
      }
     ],
     "retry": {
      "q": "You ___ been talking on the phone for an hour!",
      "opts": [
       {
        "t": "have",
        "ok": true,
        "why": "You → *have been*."
       },
       {
        "t": "has",
        "why": "has — для he, she, it. You → *have*."
       },
       {
        "t": "are",
        "why": "are + been не бывает. Формула: *have been* + V-ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Present Perfect Continuous",
   "hint": "Нужны только глаголы с -ing, перед которыми стоит have/has been. Другие слова на -ing — не то.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после has been / have been (их 4).",
     "text": "Tom's family is having a party. His dad has been cooking since morning and his sisters have been making a cake. Tom loves baking, but today he has been cleaning the house. His grandparents have been driving for two hours to get here.",
     "ok": [
      10,
      18,
      29,
      36
     ],
     "notes": {
      "3": "*is having* — здесь нет been, это другое время (Present Continuous).",
      "23": "*loves baking* — «любит печь»: перед baking нет have/has been."
     },
     "why": "После have/has been: cooking, making, cleaning, driving. having (is having) и baking (loves baking) — без been.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после has been / have been (их 3).",
      "text": "Ella has been working at the café since June. She likes serving customers. Today she has been making sandwiches all morning, and her friend Lily has been washing the cups. They are going home at five.",
      "ok": [
       3,
       17,
       27
      ],
      "notes": {
       "11": "*likes serving* — «любит обслуживать»: перед serving нет have/has been.",
       "32": "*are going* — здесь нет been, это другое время (Present Continuous)."
      },
      "why": "После has been: working, making, washing. serving (likes serving) и going (are going) — без been."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Present Perfect Continuous",
   "say": "В скобках — глагол. Можно полностью (has been cooking) или сокращённо ('s been cooking).",
   "hint": "have/has + been + V-ing. Проверь, как пишется -ing: e убираем, короткий глагол — удваиваем согласную, y остаётся.",
   "items": [
    {
     "q": "Dad ___ (cook) since six o'clock.",
     "answers": [
      "has been cooking",
      "'s been cooking"
     ],
     "why": "Dad — he → *has been cooking*.",
     "wrong": [
      {
       "a": [
        "have been cooking"
       ],
       "why": "Dad — это he, значит *has*."
      },
      {
       "a": [
        "has cooking",
        "has been cook",
        "has cooked"
       ],
       "why": "Нужны все три части: has + *been* + cook*ing*."
      },
      {
       "a": [
        "is cooking"
       ],
       "why": "Это другое время — «готовит сейчас». С since «с шести и до сих пор» нужно *has been cooking*."
      }
     ],
     "other": "Формула: has + been + cook + ing.",
     "retry": {
      "q": "Anna ___ (wait) for the bus for twenty minutes.",
      "answers": [
       "has been waiting",
       "'s been waiting"
      ],
      "why": "Anna — she → *has been waiting*.",
      "wrong": [
       {
        "a": [
         "have been waiting"
        ],
        "why": "Anna — это she, значит *has*."
       },
       {
        "a": [
         "has waiting",
         "has been wait",
         "has waited"
        ],
        "why": "Нужны все три части: has + *been* + wait*ing*."
       },
       {
        "a": [
         "is waiting"
        ],
        "why": "Это другое время — «ждёт сейчас». С for «двадцать минут и до сих пор» нужно *has been waiting*."
       }
      ],
      "other": "Формула: has + been + wait + ing."
     }
    },
    {
     "q": "We ___ (shop) all morning.",
     "answers": [
      "have been shopping",
      "'ve been shopping"
     ],
     "why": "We → *have been*; shop — короткий, удваиваем p: *shopping*.",
     "wrong": [
      {
       "a": [
        "have been shoping"
       ],
       "why": "shop — короткий глагол на гласную + согласную: удваиваем p — *shopping*."
      },
      {
       "a": [
        "has been shopping"
       ],
       "why": "We → *have*, а не has."
      },
      {
       "a": [
        "have shopping",
        "have been shop"
       ],
       "why": "Нужны все три части: have + *been* + *shopping*."
      }
     ],
     "other": "Формула: have + been + shop + ing (p удваиваем).",
     "retry": {
      "q": "The boys ___ (swim) for an hour.",
      "answers": [
       "have been swimming",
       "'ve been swimming"
      ],
      "why": "The boys — they → *have been*; swim — короткий, удваиваем m: *swimming*.",
      "wrong": [
       {
        "a": [
         "have been swiming"
        ],
        "why": "swim — короткий глагол на гласную + согласную: удваиваем m — *swimming*."
       },
       {
        "a": [
         "has been swimming"
        ],
        "why": "The boys — это they, значит *have*."
       },
       {
        "a": [
         "have swimming",
         "have been swim"
        ],
        "why": "Нужны все три части: have + *been* + *swimming*."
       }
      ],
      "other": "Формула: have + been + swim + ing (m удваиваем)."
     }
    },
    {
     "q": "I ___ (make) sandwiches since breakfast.",
     "answers": [
      "have been making",
      "'ve been making"
     ],
     "why": "I → *have been*; make — e убираем: *making*.",
     "wrong": [
      {
       "a": [
        "have been makeing"
       ],
       "why": "Глагол кончается на e — e убираем: *making*."
      },
      {
       "a": [
        "has been making"
       ],
       "why": "I → *have*, а не has."
      },
      {
       "a": [
        "have making",
        "have been make"
       ],
       "why": "Нужны все три части: have + *been* + *making*."
      }
     ],
     "other": "Формула: have + been + making.",
     "retry": {
      "q": "My sister ___ (bake) cookies since lunch.",
      "answers": [
       "has been baking",
       "'s been baking"
      ],
      "why": "My sister — she → *has been*; bake — e убираем: *baking*.",
      "wrong": [
       {
        "a": [
         "has been bakeing"
        ],
        "why": "Глагол кончается на e — e убираем: *baking*."
       },
       {
        "a": [
         "have been baking"
        ],
        "why": "My sister — это she, значит *has*."
       },
       {
        "a": [
         "has baking",
         "has been bake"
        ],
        "why": "Нужны все три части: has + *been* + *baking*."
       }
      ],
      "other": "Формула: has + been + baking."
     }
    },
    {
     "q": "Nick ___ (study) for his test all evening.",
     "answers": [
      "has been studying",
      "'s been studying"
     ],
     "why": "Nick — he → *has been*; y остаётся: *studying*.",
     "wrong": [
      {
       "a": [
        "has been studing",
        "has been studiing"
       ],
       "why": "y перед -ing остаётся как есть: study → *studying*."
      },
      {
       "a": [
        "have been studying"
       ],
       "why": "Nick — это he, значит *has*."
      },
      {
       "a": [
        "has studying",
        "has been study"
       ],
       "why": "Нужны все три части: has + *been* + *studying*."
      }
     ],
     "other": "Формула: has + been + study + ing.",
     "retry": {
      "q": "They ___ (try) to find a parking space for ages.",
      "answers": [
       "have been trying",
       "'ve been trying"
      ],
      "why": "They → *have been*; y остаётся: *trying*.",
      "wrong": [
       {
        "a": [
         "have been triing",
         "have been tring"
        ],
        "why": "y перед -ing остаётся как есть: try → *trying*."
       },
       {
        "a": [
         "has been trying"
        ],
        "why": "They → *have*, а не has."
       },
       {
        "a": [
         "have trying",
         "have been try"
        ],
        "why": "Нужны все три части: have + *been* + *trying*."
       }
      ],
      "other": "Формула: have + been + try + ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что тут происходит?",
   "hint": "have/has + been + V-ing. I, you, we, they → have; he, she, it → has. Не забудь, как пишется -ing.",
   "items": [
    {
     "names": [
      "Sophie",
      "Max"
     ],
     "scene": "Софи приходит домой, а на кухне беспорядок. Её брат Макс объясняет.",
     "lines": [
      {
       "who": 0,
       "t": "Wow, what a mess! What have you been doing?"
      },
      {
       "who": 1,
       "t": "I ___ been cooking all afternoon. Pizza for everyone!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "I → *have been*."
        },
        {
         "t": "has",
         "why": "has — для he, she, it. I → *have*."
        },
        {
         "t": "am",
         "why": "am + been не бывает. Формула: *have been* + V-ing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And where is Dad?"
      },
      {
       "who": 1,
       "t": "He's in the garden. He has been ___ the grass for an hour.",
       "opts": [
        {
         "t": "cutting",
         "ok": true,
         "why": "cut — короткий глагол, удваиваем t: *cutting*."
        },
        {
         "t": "cuting",
         "why": "cut — короткий, на гласную + согласную: t удваиваем — *cutting*."
        },
        {
         "t": "cut",
         "why": "После been нужна форма с -ing: *cutting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the twins?"
      },
      {
       "who": 1,
       "t": "They ___ been playing computer games since lunch!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "They → *have been*."
        },
        {
         "t": "has",
         "why": "has — для he, she, it. They → *have*."
        },
        {
         "t": "are",
         "why": "are + been не бывает. Формула: *have been* + V-ing."
        }
       ]
      },
      {
       "who": 0,
       "t": "Typical! And I've ___ studying at the library since nine.",
       "opts": [
        {
         "t": "been",
         "ok": true,
         "why": "Вторая часть формулы — всегда *been*."
        },
        {
         "t": "be",
         "why": "be — начальная форма. После have — *been*."
        },
        {
         "t": "being",
         "why": "being здесь не ставят. Формула: have + *been* + V-ing."
        }
       ]
      }
     ],
     "why": "I have been cooking; he has been cutting; they have been playing; I've been studying.",
     "retry": {
      "names": [
       "Grace",
       "Leo"
      ],
      "scene": "Лео опаздывает в кафе, а Грейс давно его ждёт.",
      "lines": [
       {
        "who": 0,
        "t": "Leo! Finally! I ___ been waiting for forty minutes!",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "I → *have been*."
         },
         {
          "t": "has",
          "why": "has — для he, she, it. I → *have*."
         },
         {
          "t": "am",
          "why": "am + been не бывает. Формула: *have been* + V-ing."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry! The buses have been ___ late all day.",
        "opts": [
         {
          "t": "running",
          "ok": true,
          "why": "run — короткий глагол, удваиваем n: *running*."
         },
         {
          "t": "runing",
          "why": "run — короткий, на гласную + согласную: n удваиваем — *running*."
         },
         {
          "t": "run",
          "why": "После been нужна форма с -ing: *running*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The waiter ___ been asking me about our order.",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "The waiter — he → *has been*."
         },
         {
          "t": "have",
          "why": "have — для I, you, we, they. Официант один (he): *has*."
         },
         {
          "t": "is",
          "why": "is + been не бывает. Формула: *has been* + V-ing."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's order now. I'm hungry — I've been ___ for my exam all morning.",
        "opts": [
         {
          "t": "studying",
          "ok": true,
          "why": "y остаётся: *studying*."
         },
         {
          "t": "studing",
          "why": "y перед -ing не теряем: study → *studying*."
         },
         {
          "t": "study",
          "why": "После been нужна форма с -ing: *studying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor you! Let's get a pizza."
       }
      ],
      "why": "I have been waiting; the buses have been running; the waiter has been asking; I've been studying."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сколько это уже длится?",
   "say": "Перепиши в Present Perfect Continuous и добавь слова из скобок в конец.",
   "hint": "is / are + V-ing → has / have + been + V-ing. Глагол с -ing не меняется.",
   "items": [
    {
     "src": "She is chopping onions. (for ten minutes)",
     "task": "Present Perfect Continuous + слова из скобок.",
     "answers": [
      "She has been chopping onions for ten minutes.",
      "She's been chopping onions for ten minutes."
     ],
     "why": "is → *has been*: She has been chopping onions for ten minutes.",
     "wrong": [
      {
       "a": [
        "She have been chopping onions for ten minutes."
       ],
       "why": "She → *has*, а не have."
      },
      {
       "a": [
        "She is been chopping onions for ten minutes."
       ],
       "why": "is + been не бывает: *has been*."
      },
      {
       "a": [
        "She has chopping onions for ten minutes."
       ],
       "why": "Пропущено *been*: has been chopping."
      }
     ],
     "other": "Замени is на has been, остальное оставь.",
     "retry": {
      "src": "He is peeling apples. (for five minutes)",
      "task": "Present Perfect Continuous + слова из скобок.",
      "answers": [
       "He has been peeling apples for five minutes.",
       "He's been peeling apples for five minutes."
      ],
      "why": "is → *has been*: He has been peeling apples for five minutes.",
      "wrong": [
       {
        "a": [
         "He have been peeling apples for five minutes."
        ],
        "why": "He → *has*, а не have."
       },
       {
        "a": [
         "He is been peeling apples for five minutes."
        ],
        "why": "is + been не бывает: *has been*."
       },
       {
        "a": [
         "He has peeling apples for five minutes."
        ],
        "why": "Пропущено *been*: has been peeling."
       }
      ],
      "other": "Замени is на has been, остальное оставь."
     }
    },
    {
     "src": "We are making pizza. (since six o'clock)",
     "task": "Present Perfect Continuous + слова из скобок.",
     "answers": [
      "We have been making pizza since six o'clock.",
      "We've been making pizza since six o'clock."
     ],
     "why": "are → *have been*: We have been making pizza since six o'clock.",
     "wrong": [
      {
       "a": [
        "We has been making pizza since six o'clock."
       ],
       "why": "We → *have*, а не has."
      },
      {
       "a": [
        "We are been making pizza since six o'clock."
       ],
       "why": "are + been не бывает: *have been*."
      },
      {
       "a": [
        "We have making pizza since six o'clock."
       ],
       "why": "Пропущено *been*: have been making."
      }
     ],
     "other": "Замени are на have been, остальное оставь.",
     "retry": {
      "src": "They are shopping. (since ten o'clock)",
      "task": "Present Perfect Continuous + слова из скобок.",
      "answers": [
       "They have been shopping since ten o'clock.",
       "They've been shopping since ten o'clock."
      ],
      "why": "are → *have been*: They have been shopping since ten o'clock.",
      "wrong": [
       {
        "a": [
         "They has been shopping since ten o'clock."
        ],
        "why": "They → *have*, а не has."
       },
       {
        "a": [
         "They are been shopping since ten o'clock."
        ],
        "why": "are + been не бывает: *have been*."
       },
       {
        "a": [
         "They have shopping since ten o'clock."
        ],
        "why": "Пропущено *been*: have been shopping."
       }
      ],
      "other": "Замени are на have been, остальное оставь."
     }
    },
    {
     "src": "My brother is playing the guitar. (all evening)",
     "task": "Present Perfect Continuous + слова из скобок.",
     "answers": [
      "My brother has been playing the guitar all evening.",
      "My brother's been playing the guitar all evening."
     ],
     "why": "is → *has been*: My brother has been playing the guitar all evening.",
     "wrong": [
      {
       "a": [
        "My brother have been playing the guitar all evening."
       ],
       "why": "My brother — he → *has*."
      },
      {
       "a": [
        "My brother is been playing the guitar all evening."
       ],
       "why": "is + been не бывает: *has been*."
      },
      {
       "a": [
        "My brother has playing the guitar all evening."
       ],
       "why": "Пропущено *been*: has been playing."
      }
     ],
     "other": "Замени is на has been, остальное оставь.",
     "retry": {
      "src": "The cat is sleeping on the sofa. (all day)",
      "task": "Present Perfect Continuous + слова из скобок.",
      "answers": [
       "The cat has been sleeping on the sofa all day.",
       "The cat's been sleeping on the sofa all day."
      ],
      "why": "is → *has been*: The cat has been sleeping on the sofa all day.",
      "wrong": [
       {
        "a": [
         "The cat have been sleeping on the sofa all day."
        ],
        "why": "The cat — it → *has*."
       },
       {
        "a": [
         "The cat is been sleeping on the sofa all day."
        ],
        "why": "is + been не бывает: *has been*."
       },
       {
        "a": [
         "The cat has sleeping on the sofa all day."
        ],
        "why": "Пропущено *been*: has been sleeping."
       }
      ],
      "other": "Замени is на has been, остальное оставь."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "have/has + been + V-ing. he / she / it → has. Проверь и написание -ing.",
   "items": [
    {
     "q": "Три фразы составлены правильно, одна — с ошибкой. Какая лишняя?",
     "why": "he → has been shopping. Остальные — по формуле.",
     "cards": [
      {
       "t": "he have been shopping",
       "ok": true,
       "why": "Ошибка: he → *has been* shopping."
      },
      {
       "t": "she has been cooking",
       "why": "Верно: she → has been + V-ing."
      },
      {
       "t": "they have been eating",
       "why": "Верно: they → have been + V-ing."
      },
      {
       "t": "I have been waiting",
       "why": "Верно: I → have been + V-ing."
      }
     ],
     "retry": {
      "q": "Три фразы составлены правильно, одна — с ошибкой. Какая лишняя?",
      "why": "it → has been raining. Остальные — по формуле.",
      "cards": [
       {
        "t": "it have been raining",
        "ok": true,
        "why": "Ошибка: it → *has been* raining."
       },
       {
        "t": "we've been baking",
        "why": "Верно: we've = we have; have been + V-ing."
       },
       {
        "t": "she's been frying fish",
        "why": "Верно: she's = she has; has been + V-ing."
       },
       {
        "t": "you have been talking",
        "why": "Верно: you → have been + V-ing."
       }
      ]
     }
    },
    {
     "q": "Три слова с -ing написаны верно, одно — нет. Какое лишнее?",
     "why": "bake → baking (e убираем). Остальные написаны верно.",
     "cards": [
      {
       "t": "bakeing",
       "ok": true,
       "why": "Ошибка: e на конце убираем — *baking*."
      },
      {
       "t": "making",
       "why": "Верно: make → making, e убрали."
      },
      {
       "t": "chopping",
       "why": "Верно: chop → chopping, p удвоили."
      },
      {
       "t": "frying",
       "why": "Верно: fry → frying, y остаётся."
      }
     ],
     "retry": {
      "q": "Три слова с -ing написаны верно, одно — нет. Какое лишнее?",
      "why": "swim → swimming (m удваиваем). Остальные написаны верно.",
      "cards": [
       {
        "t": "swiming",
        "ok": true,
        "why": "Ошибка: swim — короткий, m удваиваем — *swimming*."
       },
       {
        "t": "running",
        "why": "Верно: run → running, n удвоили."
       },
       {
        "t": "tasting",
        "why": "Верно: taste → tasting, e убрали."
       },
       {
        "t": "studying",
        "why": "Верно: study → studying, y остаётся."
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
   "hint": "Проверь все три части: have/has (кто?), been (всегда been), глагол с -ing (как пишется?).",
   "items": [
    {
     "s": "Lisa have been baking bread since morning.",
     "bad": 1,
     "fix": [
      "has"
     ],
     "why": "Lisa — she → *has been*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "is + been не бывает. Lisa — she → *has been*."
      }
     ],
     "retry": {
      "s": "My dad have been washing the car for an hour.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "My dad — he → *has been*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "is + been не бывает. My dad — he → *has been*."
       }
      ]
     }
    },
    {
     "s": "We have been wait for the waiter for ages.",
     "bad": 3,
     "fix": [
      "waiting"
     ],
     "why": "После been — глагол с -ing: *waiting*.",
     "wrong": [
      {
       "a": [
        "waited"
       ],
       "why": "waited — третья форма. После been нужна форма с -ing: *waiting*."
      }
     ],
     "retry": {
      "s": "I have been cook dinner since five.",
      "bad": 3,
      "fix": [
       "cooking"
      ],
      "why": "После been — глагол с -ing: *cooking*.",
      "wrong": [
       {
        "a": [
         "cooked"
        ],
        "why": "cooked — третья форма. После been нужна форма с -ing: *cooking*."
       }
      ]
     }
    },
    {
     "s": "Mum has being cooking all morning.",
     "bad": 2,
     "fix": [
      "been"
     ],
     "why": "Вторая часть формулы — всегда *been*.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "be — начальная форма. После has — *been*."
      }
     ],
     "retry": {
      "s": "We have be shopping since ten.",
      "bad": 2,
      "fix": [
       "been"
      ],
      "why": "Вторая часть формулы — всегда *been*.",
      "wrong": [
       {
        "a": [
         "being"
        ],
        "why": "being здесь не ставят. После have — *been*."
       }
      ]
     }
    },
    {
     "s": "They have been swiming in the lake all afternoon.",
     "bad": 3,
     "fix": [
      "swimming"
     ],
     "why": "swim — короткий глагол, m удваиваем: *swimming*.",
     "wrong": [
      {
       "a": [
        "swimed",
        "swim"
       ],
       "why": "После been нужна форма с -ing, и m удваиваем: *swimming*."
      }
     ],
     "retry": {
      "s": "The kids have been runing around the garden for an hour.",
      "bad": 4,
      "fix": [
       "running"
      ],
      "why": "run — короткий глагол, n удваиваем: *running*.",
      "wrong": [
       {
        "a": [
         "runed",
         "run"
        ],
        "why": "После been нужна форма с -ing, и n удваиваем: *running*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Порядок: кто → have/has → been → V-ing → остальное. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мы ждём автобус уже двадцать минут.",
     "words": [
      "We",
      "have",
      "been",
      "waiting",
      "for",
      "the",
      "bus",
      "for",
      "twenty",
      "minutes"
     ],
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "are + been не бывает. Нужно *have been* waiting."
     },
     "answer": "We have been waiting for the bus for twenty minutes.",
     "alt": [
      "We have been waiting for twenty minutes for the bus."
     ],
     "why": "We + have been + waiting + for the bus + for twenty minutes.",
     "wrong": [
      {
       "a": "We been have waiting for the bus for twenty minutes",
       "why": "Порядок частей: *have* → *been* → waiting."
      }
     ],
     "other": "Начни с We have been waiting…",
     "retry": {
      "ru": "Моя сестра печёт торт с самого утра.",
      "words": [
       "My",
       "sister",
       "has",
       "been",
       "baking",
       "a",
       "cake",
       "since",
       "this",
       "morning"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "is + been не бывает. Нужно *has been* baking."
      },
      "answer": "My sister has been baking a cake since this morning.",
      "why": "My sister + has been + baking + a cake + since this morning.",
      "wrong": [
       {
        "a": "My sister has been baking since this morning a cake",
        "why": "Сначала что печёт (a cake), потом с какого времени (since this morning)."
       }
      ],
      "other": "Начни с My sister has been baking…"
     }
    },
    {
     "ru": "Они весь день ходят по магазинам.",
     "words": [
      "They",
      "have",
      "been",
      "shopping",
      "all",
      "day"
     ],
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "They → *have*, а не has."
     },
     "answer": "They have been shopping all day.",
     "why": "They + have been + shopping + all day.",
     "wrong": [
      {
       "a": "They been have shopping all day",
       "why": "Порядок частей: *have* → *been* → shopping."
      }
     ],
     "other": "Начни с They have been…",
     "retry": {
      "ru": "Мой папа готовит уже два часа.",
      "words": [
       "My",
       "dad",
       "has",
       "been",
       "cooking",
       "for",
       "two",
       "hours"
      ],
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "My dad — he → *has*, а не have."
      },
      "answer": "My dad has been cooking for two hours.",
      "why": "My dad + has been + cooking + for two hours.",
      "wrong": [
       {
        "a": "My dad been has cooking for two hours",
        "why": "Порядок частей: *has* → *been* → cooking."
       }
      ],
      "other": "Начни с My dad has been…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "have/has + been + V-ing: все три части на месте? has — для he/she/it. -ing написано верно?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Формула: have/has + been + V-ing; he/she/it → has.",
     "rows": [
      {
       "s": "Kate has been making salads all morning.",
       "ok": true,
       "why": "has + been + making — все три части на месте.",
       "brief": "has been making."
      },
      {
       "s": "The children has been eating ice cream.",
       "ok": false,
       "why": "The children — это они (they) → *have* been eating.",
       "brief": "Нужно have."
      },
      {
       "s": "I've been chopping carrots for ten minutes.",
       "ok": true,
       "why": "I've = I have; chop → chopping. Всё верно.",
       "brief": "I've been chopping."
      },
      {
       "s": "Dad has been fry fish for twenty minutes.",
       "ok": false,
       "why": "После been нужна форма с -ing: has been *frying*.",
       "brief": "Нужно frying."
      },
      {
       "s": "We have waiting for the pizza since seven.",
       "ok": false,
       "why": "Пропущено been: We have *been* waiting.",
       "brief": "Нужно have been."
      },
      {
       "s": "It's been raining all day.",
       "ok": true,
       "why": "It's = it has; has been raining. Всё верно.",
       "brief": "It's been = it has been."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Формула: have/has + been + V-ing; he/she/it → has.",
      "rows": [
       {
        "s": "My friends have been planning a picnic.",
        "ok": true,
        "why": "have + been + planning (n удвоили) — всё верно.",
        "brief": "have been planning."
       },
       {
        "s": "Lucy have been working at the shop since May.",
        "ok": false,
        "why": "Lucy — she → *has* been working.",
        "brief": "Нужно has."
       },
       {
        "s": "We have been stirring the soup for five minutes.",
        "ok": true,
        "why": "stir → stirring, r удвоили. Всё верно.",
        "brief": "have been stirring."
       },
       {
        "s": "He has be cleaning the kitchen since lunch.",
        "ok": false,
        "why": "Нужно *been*, а не be: has been cleaning.",
        "brief": "Нужно been."
       },
       {
        "s": "They have been slicing bread for the sandwiches.",
        "ok": true,
        "why": "slice → slicing, e убрали. Всё верно.",
        "brief": "have been slicing."
       },
       {
        "s": "Tom has been sitting in the café for an hour.",
        "ok": true,
        "why": "sit → sitting, t удвоили. Всё верно.",
        "brief": "has been sitting."
       }
      ]
     }
    }
   ]
  }
 ]
};
