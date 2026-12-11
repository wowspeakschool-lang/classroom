/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-continuous-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Continuous",
 "title": "Present Continuous: I'm writing, she's sitting, we're beginning",
 "memo": {
  "rule": "Present Continuous — *am / is / are + глагол с -ing*. Так говорим о том, что происходит сейчас.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I",
     "{b:am} ('m) + V{o:ing}",
     "I{b:'m} writ{o:ing} a letter.\nЯ пишу письмо."
    ],
    [
     "he / she / it",
     "{b:is} ('s) + V{o:ing}",
     "My sister{b:'s} bak{o:ing} a cake.\nСестра печёт торт."
    ],
    [
     "you / we / they",
     "{b:are} ('re) + V{o:ing}",
     "We{b:'re} sitt{o:ing} in the garden.\nМы сидим в саду."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется -ing",
    "head": [
     "Глагол",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "почти все",
      "+ {o:ing}",
      "build → build{o:ing}\nsmell → smell{o:ing}"
     ],
     [
      "на -e",
      "e {r:выпадает}",
      "bake → bak{o:ing}\nsunbathe → sunbath{o:ing}"
     ],
     [
      "короткий: гласная + согласная",
      "согласная {o:удваивается}",
      "sit → si{o:tting}\nstop → sto{o:pping}"
     ],
     [
      "ударение на последнем слоге",
      "согласная {o:удваивается}",
      "begin → begi{o:nning}\noccur → occu{o:rring}"
     ],
     [
      "{p:но} ударение не на конце",
      "без удвоения",
      "discover → discover{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She making dinner.",
    "good": "She's making dinner.",
    "why": "Без *is* нельзя: нужны и is, и -ing."
   },
   {
    "bad": "I'm writeing an email.",
    "good": "I'm writing an email.",
    "why": "На -e: e *выпадает*."
   },
   {
    "bad": "We're siting on the sofa.",
    "good": "We're sitting on the sofa.",
    "why": "sit — короткий: t *удваивается*."
   }
  ],
  "remember": "*am / is / are* + глагол с *-ing* — нужны оба: She {b:is} bak{o:ing}.",
  "examples": [
   {
    "en": "My parents are building a new house.",
    "ru": "Родители строят новый дом."
   },
   {
    "en": "Grandma's baking cookies for the whole family.",
    "ru": "Бабушка печёт печенье для всей семьи."
   },
   {
    "en": "The twins are sitting next to each other.",
    "ru": "Близнецы сидят рядом друг с другом."
   },
   {
    "en": "We're getting ready for my sister's wedding.",
    "ru": "Мы готовимся к свадьбе сестры."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется -ing?",
   "say": "Разложи глаголы по тому, как к ним добавляется -ing.",
   "hint": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "cols": [
      "+ ing",
      "e выпадает",
      "удвоение"
     ],
     "cards": [
      {
       "t": "build",
       "c": 0,
       "why": "Обычный глагол: *building*."
      },
      {
       "t": "smell",
       "c": 0,
       "why": "Обычный глагол: *smelling*."
      },
      {
       "t": "discover",
       "c": 0,
       "why": "Ударение не на конце — без удвоения: *discovering*."
      },
      {
       "t": "bake",
       "c": 1,
       "why": "На -e: *baking*."
      },
      {
       "t": "sunbathe",
       "c": 1,
       "why": "На -e: *sunbathing*."
      },
      {
       "t": "write",
       "c": 1,
       "why": "На -e: *writing*."
      },
      {
       "t": "sit",
       "c": 2,
       "why": "Короткий, гласная + согласная: *sitting*."
      },
      {
       "t": "stop",
       "c": 2,
       "why": "Короткий, гласная + согласная: *stopping*."
      },
      {
       "t": "begin",
       "c": 2,
       "why": "Ударение на конце: *beginning*."
      }
     ],
     "why": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
     "retry": {
      "cols": [
       "+ ing",
       "e выпадает",
       "удвоение"
      ],
      "cards": [
       {
        "t": "listen",
        "c": 0,
        "why": "Ударение не на конце — без удвоения: *listening*."
       },
       {
        "t": "help",
        "c": 0,
        "why": "Обычный глагол: *helping*."
       },
       {
        "t": "visit",
        "c": 0,
        "why": "Ударение не на конце — без удвоения: *visiting*."
       },
       {
        "t": "make",
        "c": 1,
        "why": "На -e: *making*."
       },
       {
        "t": "smile",
        "c": 1,
        "why": "На -e: *smiling*."
       },
       {
        "t": "come",
        "c": 1,
        "why": "На -e: *coming*."
       },
       {
        "t": "swim",
        "c": 2,
        "why": "Короткий, гласная + согласная: *swimming*."
       },
       {
        "t": "get",
        "c": 2,
        "why": "Короткий, гласная + согласная: *getting*."
       },
       {
        "t": "occur",
        "c": 2,
        "why": "Ударение на конце: *occurring*."
       }
      ],
      "why": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "q": "Look! Dad ___ a cake for Mum's birthday.",
     "opts": [
      {
       "t": "is baking",
       "ok": true,
       "why": "Dad — he → *is*; bake: e выпадает → *baking*."
      },
      {
       "t": "is bakeing",
       "why": "На -e: e выпадает — *baking*."
      },
      {
       "t": "baking",
       "why": "Одного -ing мало: нужен *is* — Dad *is baking*."
      }
     ],
     "retry": {
      "q": "Shh! Grandad ___ in his armchair with his eyes closed.",
      "opts": [
       {
        "t": "is sitting",
        "ok": true,
        "why": "Grandad — he → *is*; sit: t удваивается → *sitting*."
       },
       {
        "t": "is siting",
        "why": "sit — короткий: t удваивается, *sitting*."
       },
       {
        "t": "sitting",
        "why": "Одного -ing мало: нужен *is* — Grandad *is sitting*."
       }
      ]
     }
    },
    {
     "q": "My cousins ___ a treehouse in the garden.",
     "opts": [
      {
       "t": "are building",
       "ok": true,
       "why": "my cousins — они (they) → *are building*."
      },
      {
       "t": "is building",
       "why": "my cousins — их много (they): нужно *are*."
      },
      {
       "t": "are buildding",
       "why": "build кончается на две согласные — просто +ing: *building*."
      }
     ],
     "retry": {
      "q": "My parents ___ a film in the living room.",
      "opts": [
       {
        "t": "are watching",
        "ok": true,
        "why": "my parents — они (they) → *are watching*."
       },
       {
        "t": "is watching",
        "why": "my parents — их много (they): нужно *are*."
       },
       {
        "t": "watching",
        "why": "Одного -ing мало: нужно *are watching*."
       }
      ]
     }
    },
    {
     "q": "We ___ to plan a surprise party for Mum.",
     "opts": [
      {
       "t": "are beginning",
       "ok": true,
       "why": "we → *are*; begin: ударение на конце → *beginning*."
      },
      {
       "t": "are begining",
       "why": "В begin ударение на конце (be-GIN): n удваивается, *beginning*."
      },
      {
       "t": "is beginning",
       "why": "we — нужно *are*: we are beginning."
      }
     ],
     "retry": {
      "q": "I ___ for a present for my sister.",
      "opts": [
       {
        "t": "'m looking",
        "ok": true,
        "why": "I → *am* ('m) → *I'm looking*."
       },
       {
        "t": "'s looking",
        "why": "С I нужно *am* ('m), не is: I'm looking."
       },
       {
        "t": "looking",
        "why": "Одного -ing мало: нужно *I'm looking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что все делают?",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "names": [
      "Mum",
      "Leo"
     ],
     "scene": "Мама звонит Лео с работы.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Leo! What's everyone doing?"
      },
      {
       "who": 1,
       "t": "Dad ___ dinner.",
       "opts": [
        {
         "t": "is making",
         "ok": true,
         "why": "Dad — he → *is*; make: e выпадает → *making*."
        },
        {
         "t": "is makeing",
         "why": "На -e: e выпадает — *making*."
        },
        {
         "t": "making",
         "why": "Одного -ing мало: Dad *is making*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your sister?"
      },
      {
       "who": 1,
       "t": "She ___ on the phone with her friend, as usual.",
       "opts": [
        {
         "t": "'s chatting",
         "ok": true,
         "why": "she → *'s*; chat: короткий → t удваивается, *chatting*."
        },
        {
         "t": "'s chating",
         "why": "chat — короткий, гласная + согласная: t удваивается, *chatting*."
        },
        {
         "t": "chatting",
         "why": "Одного -ing мало: She*'s chatting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the twins?"
      },
      {
       "who": 1,
       "t": "They ___ around the garden.",
       "opts": [
        {
         "t": "are running",
         "ok": true,
         "why": "they → *are*; run: n удваивается → *running*."
        },
        {
         "t": "are runing",
         "why": "run — короткий: n удваивается, *running*."
        },
        {
         "t": "is running",
         "why": "they — нужно *are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about you?"
      },
      {
       "who": 1,
       "t": "I ___ for you to come home!",
       "opts": [
        {
         "t": "'m waiting",
         "ok": true,
         "why": "I → *'m*; wait: две гласные (ai) — не удваиваем, *waiting*."
        },
        {
         "t": "'m waitting",
         "why": "Перед t две гласные (ai) — t не удваивается: *waiting*."
        },
        {
         "t": "waiting",
         "why": "Одного -ing мало: I*'m waiting*."
        }
       ]
      }
     ],
     "why": "is making, 's chatting, are running, 'm waiting.",
     "retry": {
      "names": [
       "Olly",
       "Kim"
      ],
      "scene": "Олли впервые на семейном празднике у Ким.",
      "lines": [
       {
        "who": 0,
        "t": "What a party! Who's that man at the microphone?"
       },
       {
        "who": 1,
        "t": "My uncle. He ___ a speech.",
        "opts": [
         {
          "t": "is giving",
          "ok": true,
          "why": "he → *is*; give: e выпадает → *giving*."
         },
         {
          "t": "is giveing",
          "why": "На -e: e выпадает — *giving*."
         },
         {
          "t": "giving",
          "why": "Одного -ing мало: He *is giving*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the people by the table?"
       },
       {
        "who": 1,
        "t": "My aunts. They ___ the cake.",
        "opts": [
         {
          "t": "are cutting",
          "ok": true,
          "why": "they → *are*; cut: t удваивается → *cutting*."
         },
         {
          "t": "are cuting",
          "why": "cut — короткий: t удваивается, *cutting*."
         },
         {
          "t": "is cutting",
          "why": "they — нужно *are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your grandma?"
       },
       {
        "who": 1,
        "t": "She ___ in the corner and smiling.",
        "opts": [
         {
          "t": "is sitting",
          "ok": true,
          "why": "she → *is*; sit → *sitting*."
         },
         {
          "t": "is siting",
          "why": "sit — короткий: t удваивается, *sitting*."
         },
         {
          "t": "sits",
          "why": "Это происходит прямо сейчас — нужен Present Continuous: am / is / are + -ing."
         }
        ]
       },
       {
        "who": 0,
        "t": "And you?"
       },
       {
        "who": 1,
        "t": "I ___ every minute of it!",
        "opts": [
         {
          "t": "'m enjoying",
          "ok": true,
          "why": "I → *'m*; enjoy — просто +ing: *enjoying*."
         },
         {
          "t": "'m enjoing",
          "why": "y не выпадает: *enjoying*."
         },
         {
          "t": "enjoying",
          "why": "Одного -ing мало: I*'m enjoying*."
         }
        ]
       }
      ],
      "why": "is giving, are cutting, is sitting, 'm enjoying."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Continuous (am / is / are + -ing).",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "q": "My brother ___ (write) a song for his girlfriend.",
     "answers": [
      "is writing",
      "'s writing"
     ],
     "why": "my brother — he → *is*; write: e выпадает → *writing*.",
     "wrong": [
      {
       "a": [
        "is writeing",
        "'s writeing"
       ],
       "why": "На -e: e выпадает — *writing*."
      },
      {
       "a": [
        "writing"
       ],
       "why": "Одного -ing мало: нужно *is writing*."
      },
      {
       "a": [
        "are writing"
       ],
       "why": "my brother — он (he): нужно *is*."
      }
     ],
     "other": "am / is / are + глагол с -ing. Проверь написание -ing.",
     "retry": {
      "q": "Mum ___ (smile) at the baby.",
      "answers": [
       "is smiling",
       "'s smiling"
      ],
      "why": "Mum — she → *is*; smile: e выпадает → *smiling*.",
      "wrong": [
       {
        "a": [
         "is smileing",
         "'s smileing"
        ],
        "why": "На -e: e выпадает — *smiling*."
       },
       {
        "a": [
         "smiling"
        ],
        "why": "Одного -ing мало: нужно *is smiling*."
       }
      ],
      "other": "am / is / are + глагол с -ing. Проверь написание -ing."
     }
    },
    {
     "q": "We ___ (get) ready for the party.",
     "answers": [
      "are getting",
      "'re getting"
     ],
     "why": "we → *are*; get: t удваивается → *getting*.",
     "wrong": [
      {
       "a": [
        "are geting",
        "'re geting"
       ],
       "why": "get — короткий: t удваивается, *getting*."
      },
      {
       "a": [
        "getting"
       ],
       "why": "Одного -ing мало: нужно *are getting*."
      },
      {
       "a": [
        "is getting"
       ],
       "why": "we — нужно *are*."
      }
     ],
     "other": "am / is / are + глагол с -ing. Проверь написание -ing.",
     "retry": {
      "q": "They ___ (stop) at a café on the way.",
      "answers": [
       "are stopping",
       "'re stopping"
      ],
      "why": "they → *are*; stop: p удваивается → *stopping*.",
      "wrong": [
       {
        "a": [
         "are stoping",
         "'re stoping"
        ],
        "why": "stop — короткий: p удваивается, *stopping*."
       },
       {
        "a": [
         "stopping"
        ],
        "why": "Одного -ing мало: нужно *are stopping*."
       }
      ],
      "other": "am / is / are + глагол с -ing. Проверь написание -ing."
     }
    },
    {
     "q": "The film ___ (begin)! Come and sit down.",
     "answers": [
      "is beginning",
      "'s beginning"
     ],
     "why": "the film — it → *is*; begin: ударение на конце → *beginning*.",
     "wrong": [
      {
       "a": [
        "is begining",
        "'s begining"
       ],
       "why": "В begin ударение на конце: n удваивается, *beginning*."
      },
      {
       "a": [
        "beginning"
       ],
       "why": "Одного -ing мало: нужно *is beginning*."
      }
     ],
     "other": "am / is / are + глагол с -ing. Проверь написание -ing.",
     "retry": {
      "q": "Look, Dad ___ (discover) all the funny things his new phone can do!",
      "answers": [
       "is discovering",
       "'s discovering"
      ],
      "why": "Dad — he → *is*; discover: ударение не на конце → *discovering*.",
      "wrong": [
       {
        "a": [
         "is discoverring",
         "'s discoverring"
        ],
        "why": "В discover ударение не на конце (dis-CO-ver): r не удваивается, *discovering*."
       },
       {
        "a": [
         "discovering"
        ],
        "why": "Одного -ing мало: нужно *is discovering*."
       }
      ],
      "other": "am / is / are + глагол с -ing. Проверь написание -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини глагол и -ing",
   "say": "Слева — глагол, справа — его форма с -ing.",
   "hint": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "pairs": [
      {
       "l": "build",
       "r": "building",
       "why": "Обычный глагол: +ing."
      },
      {
       "l": "bake",
       "r": "baking",
       "why": "На -e: e выпадает."
      },
      {
       "l": "sit",
       "r": "sitting",
       "why": "Короткий: t удваивается."
      },
      {
       "l": "begin",
       "r": "beginning",
       "why": "Ударение на конце: n удваивается."
      },
      {
       "l": "discover",
       "r": "discovering",
       "why": "Ударение не на конце: без удвоения."
      },
      {
       "l": "occur",
       "r": "occurring",
       "why": "Ударение на конце: r удваивается."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "smell",
        "r": "smelling",
        "why": "Обычный глагол: +ing."
       },
       {
        "l": "sunbathe",
        "r": "sunbathing",
        "why": "На -e: e выпадает."
       },
       {
        "l": "stop",
        "r": "stopping",
        "why": "Короткий: p удваивается."
       },
       {
        "l": "swim",
        "r": "swimming",
        "why": "Короткий: m удваивается."
       },
       {
        "l": "listen",
        "r": "listening",
        "why": "Ударение не на конце: без удвоения."
       },
       {
        "l": "come",
        "r": "coming",
        "why": "На -e: e выпадает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой: неправильно написано -ing или нет / не то am, is, are.",
     "text": "It's Saturday morning at our house. Mum is makeing pancakes and Dad reading the newspaper. My little sister is siting on the floor and playing with the cat. I'm listening to music.",
     "ok": [
      8,
      12,
      19
     ],
     "notes": {
      "8": "Ошибка: на -e — *making*.",
      "12": "Ошибка: не хватает is — *Dad is reading*.",
      "19": "Ошибка: sit — короткий, *sitting*.",
      "24": "Верно: is sitting … and playing — is один на два глагола.",
      "29": "Верно: ударение не на конце — *listening*."
     },
     "why": "Mum is making, Dad is reading, my sister is sitting; I'm listening.",
     "retry": {
      "task": "Нажми на все слова с ошибкой: неправильно написано -ing или нет / не то am, is, are.",
      "text": "Our whole family is at the beach today. Grandad is sunbatheing and Grandma is reading a book. My cousins are swiming in the sea. Their dad are watching them, and I'm writing this postcard!",
      "ok": [
       10,
       20,
       26
      ],
      "notes": {
       "10": "Ошибка: на -e — *sunbathing*.",
       "20": "Ошибка: swim — короткий, *swimming*.",
       "19": "Ошибка: their dad — он (he): *is* watching.",
       "26": "Ошибка: their dad — он (he): *is* watching.",
       "14": "Верно: Grandma is reading.",
       "31": "Верно: на -e — *writing*."
      },
      "why": "Grandad is sunbathing, my cousins are swimming, their dad is watching; I'm writing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "q": "Четыре формы написаны правильно, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "baking",
       "why": "Верно: на -e, e выпадает."
      },
      {
       "t": "sitting",
       "why": "Верно: короткий, t удваивается."
      },
      {
       "t": "beginning",
       "why": "Верно: ударение на конце, n удваивается."
      },
      {
       "t": "discovering",
       "why": "Верно: ударение не на конце, без удвоения."
      },
      {
       "t": "comeing",
       "why": "Ошибка: на -e, e выпадает — *coming*.",
       "ok": true
      }
     ],
     "why": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
     "retry": {
      "q": "Четыре формы написаны правильно, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "smelling",
        "why": "Верно: обычный глагол + ing."
       },
       {
        "t": "stopping",
        "why": "Верно: короткий, p удваивается."
       },
       {
        "t": "occurring",
        "why": "Верно: ударение на конце, r удваивается."
       },
       {
        "t": "sunbathing",
        "why": "Верно: на -e, e выпадает."
       },
       {
        "t": "swiming",
        "why": "Ошибка: swim — короткий, m удваивается: *swimming*.",
        "ok": true
       }
      ],
      "why": "Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это происходит сейчас",
   "say": "Перепиши предложение в Present Continuous — как будто это происходит прямо сейчас.",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "src": "Grandma bakes bread.",
     "task": "Начни так: Grandma …",
     "answers": [
      "Grandma is baking bread.",
      "Grandma's baking bread."
     ],
     "why": "Grandma — she → *is baking*.",
     "wrong": [
      {
       "a": [
        "Grandma is bakeing bread.",
        "Grandma's bakeing bread."
       ],
       "why": "На -e: e выпадает — *baking*."
      },
      {
       "a": [
        "Grandma baking bread."
       ],
       "why": "Одного -ing мало: *Grandma is baking*."
      }
     ],
     "other": "am / is / are + глагол с -ing. Проверь написание.",
     "retry": {
      "src": "My cousin writes a blog.",
      "task": "Начни так: My cousin …",
      "answers": [
       "My cousin is writing a blog.",
       "My cousin's writing a blog."
      ],
      "why": "my cousin — he / she → *is writing*.",
      "wrong": [
       {
        "a": [
         "My cousin is writeing a blog."
        ],
        "why": "На -e: e выпадает — *writing*."
       },
       {
        "a": [
         "My cousin writing a blog."
        ],
        "why": "Одного -ing мало: *is writing*."
       }
      ],
      "other": "am / is / are + глагол с -ing. Проверь написание."
     }
    },
    {
     "src": "We sit in the garden.",
     "task": "Начни так: We …",
     "answers": [
      "We are sitting in the garden.",
      "We're sitting in the garden."
     ],
     "why": "we → *are sitting*.",
     "wrong": [
      {
       "a": [
        "We are siting in the garden.",
        "We're siting in the garden."
       ],
       "why": "sit — короткий: t удваивается, *sitting*."
      },
      {
       "a": [
        "We is sitting in the garden."
       ],
       "why": "we — нужно *are*."
      }
     ],
     "other": "am / is / are + глагол с -ing. Проверь написание.",
     "retry": {
      "src": "They swim in the lake.",
      "task": "Начни так: They …",
      "answers": [
       "They are swimming in the lake.",
       "They're swimming in the lake."
      ],
      "why": "they → *are swimming*.",
      "wrong": [
       {
        "a": [
         "They are swiming in the lake.",
         "They're swiming in the lake."
        ],
        "why": "swim — короткий: m удваивается, *swimming*."
       },
       {
        "a": [
         "They swimming in the lake."
        ],
        "why": "Одного -ing мало: *are swimming*."
       }
      ],
      "other": "am / is / are + глагол с -ing. Проверь написание."
     }
    },
    {
     "src": "I begin a new book.",
     "task": "Начни так: I …",
     "answers": [
      "I am beginning a new book.",
      "I'm beginning a new book."
     ],
     "why": "I → *am beginning*.",
     "wrong": [
      {
       "a": [
        "I am begining a new book.",
        "I'm begining a new book."
       ],
       "why": "В begin ударение на конце: n удваивается, *beginning*."
      },
      {
       "a": [
        "I is beginning a new book."
       ],
       "why": "С I нужно *am*."
      }
     ],
     "other": "am / is / are + глагол с -ing. Проверь написание.",
     "retry": {
      "src": "The children run in the park.",
      "task": "Начни так: The children …",
      "answers": [
       "The children are running in the park.",
       "The children're running in the park."
      ],
      "why": "the children — they → *are running*.",
      "wrong": [
       {
        "a": [
         "The children are runing in the park."
        ],
        "why": "run — короткий: n удваивается, *running*."
       },
       {
        "a": [
         "The children is running in the park."
        ],
        "why": "children — их много: нужно *are*."
       }
      ],
      "other": "am / is / are + глагол с -ing. Проверь написание."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "s": "Look, Grandad is diging in the garden.",
     "bad": 3,
     "fix": [
      "digging"
     ],
     "why": "dig — короткий: g удваивается, *digging*.",
     "pick": {
      "2": "is — верно: Grandad — он (he)."
     },
     "retry": {
      "s": "My sister is puting on her new dress.",
      "bad": 3,
      "fix": [
       "putting"
      ],
      "why": "put — короткий: t удваивается, *putting*.",
      "pick": {
       "2": "is — верно: my sister — она (she)."
      }
     }
    },
    {
     "s": "The kids is building a sandcastle.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "the kids — их много (they): *are building*.",
     "pick": {
      "3": "building — верно: обычный глагол + ing."
     },
     "retry": {
      "s": "I is smelling the roses in Grandma's garden.",
      "bad": 1,
      "fix": [
       "am"
      ],
      "why": "С I нужно *am*: I am smelling.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "С I нужно *am*, не are."
       }
      ],
      "pick": {
       "2": "smelling — верно: обычный глагол + ing."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба. Обычно *+ing* (build – building). На -e: e выпадает (bake – baking). Короткий глагол «гласная + согласная» и глагол с ударением на конце — согласная удваивается (sit – sitting, begin – beginning). Но discover – discovering.",
   "items": [
    {
     "q": "Предложение составлено правильно?",
     "rows": [
      {
       "s": "My dad is fixing the car.",
       "ok": true,
       "why": "he → is; fix + ing. Верно.",
       "brief": "Верно."
      },
      {
       "s": "We're haveing lunch.",
       "ok": false,
       "why": "На -e: e выпадает — *having*.",
       "brief": "Нужно: having."
      },
      {
       "s": "The bus is stopping outside our house.",
       "ok": true,
       "why": "stop — короткий: *stopping*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "The twins is playing chess.",
       "ok": false,
       "why": "the twins — их двое: *are playing*.",
       "brief": "Нужно: are."
      },
      {
       "s": "I'm visiting my aunt in Leeds.",
       "ok": true,
       "why": "Ударение не на конце: *visiting*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "My brother planning a trip.",
       "ok": false,
       "why": "Не хватает is: *My brother is planning*.",
       "brief": "Нужно: is planning."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба.",
     "retry": {
      "q": "Предложение составлено правильно?",
      "rows": [
       {
        "s": "Mum is making tea.",
        "ok": true,
        "why": "she → is; make → *making*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "They're siting on the bench.",
        "ok": false,
        "why": "sit — короткий: *sitting*.",
        "brief": "Нужно: sitting."
       },
       {
        "s": "Grandad is discovering new music.",
        "ok": true,
        "why": "Ударение не на конце: *discovering*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "I'm writeing to my cousin.",
        "ok": false,
        "why": "На -e: e выпадает — *writing*.",
        "brief": "Нужно: writing."
       },
       {
        "s": "The dog's running after the ball.",
        "ok": true,
        "why": "run — короткий: *running*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "We are getting ready.",
        "ok": true,
        "why": "we → are; get → *getting*. Верно.",
        "brief": "Верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "I → *am* ('m); he / she / it → *is* ('s); you / we / they → *are* ('re). Плюс глагол с *-ing* — нужны оба."
     }
    }
   ]
  }
 ]
};
