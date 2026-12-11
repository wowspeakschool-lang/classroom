/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-simple-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Simple",
 "title": "Present Simple: I talk, she talks; fries, pays",
 "memo": {
  "rule": "Present Simple — просто глагол. Если речь об *одном* человеке или предмете (he / she / it, my sister, our dog) — добавляем к глаголу *-s*.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I / you / we / they\nmy parents",
     "{b:V}",
     "My parents {b:trust} me.\nРодители мне доверяют."
    ],
    [
     "he / she / it\nmy sister",
     "{b:V}{o:s}",
     "My sister {b:trust}{o:s} me.\nСестра мне доверяет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется окончание",
    "head": [
     "Глагол кончается на",
     "С he / she / it"
    ],
    "rows": [
     [
      "почти все глаголы\n+ {o:s}",
      "talk{o:s}, help{o:s}"
     ],
     [
      "-ss, -sh, -ch, -x, -o\n+ {o:es}",
      "miss{o:es}, fish{o:es}, match{o:es}, mix{o:es}, go{o:es}"
     ],
     [
      "согласная + y\ny → {o:ies}",
      "fr{o:ies} (fry),\nworr{o:ies} (worry)"
     ],
     [
      "{p:гласная} + y\n+ {o:s}",
      "pay{o:s}, stay{o:s}, enjoy{o:s}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My cousin live in Canada.",
    "good": "My cousin lives in Canada.",
    "why": "my cousin — один человек (he / she): нужен *-s*."
   },
   {
    "bad": "Dad watchs the news every evening.",
    "good": "Dad watches the news every evening.",
    "why": "После *-ch* — *-es*."
   },
   {
    "bad": "Mum paies for everything.",
    "good": "Mum pays for everything.",
    "why": "Перед y гласная (a) — просто *+s*."
   }
  ],
  "remember": "Один (he, she, it, my sister, everyone) → глагол *с -s*. Несколько (they, my parents, Tom and Ann) → *без -s*.",
  "examples": [
   {
    "en": "My grandparents live in a small village.",
    "ru": "Мои бабушка и дедушка живут в маленькой деревне."
   },
   {
    "en": "My older brother helps me with my homework.",
    "ru": "Старший брат помогает мне с домашним заданием."
   },
   {
    "en": "Mum worries when I come home late.",
    "ru": "Мама волнуется, когда я поздно прихожу домой."
   },
   {
    "en": "Every Friday Grandad fries fish for the whole family.",
    "ru": "Каждую пятницу дедушка жарит рыбу для всей семьи."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Речь об одном человеке или о нескольких? Как пишется окончание?",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "q": "My cousin Megan ___ in Canada with her parents.",
     "opts": [
      {
       "t": "lives",
       "ok": true,
       "why": "my cousin Megan — она (she): глагол с -s, *lives*."
      },
      {
       "t": "live",
       "why": "Megan — один человек (she), нужен *-s*: lives."
      },
      {
       "t": "is live",
       "why": "*is* / *are* не нужен: в Present Simple просто глагол. Megan *lives*."
      }
     ],
     "retry": {
      "q": "My aunt and uncle ___ near the sea.",
      "opts": [
       {
        "t": "live",
        "ok": true,
        "why": "my aunt and uncle — двое (they): глагол без -s, *live*."
       },
       {
        "t": "lives",
        "why": "aunt and uncle — двое (they): *-s* не нужен. Правильно: live."
       },
       {
        "t": "are live",
        "why": "*is* / *are* не нужен: в Present Simple просто глагол. My aunt and uncle *live*."
       }
      ]
     }
    },
    {
     "q": "Grandad ___ fish for dinner every Friday.",
     "opts": [
      {
       "t": "fries",
       "ok": true,
       "why": "Согласная + y → *-ies*: fry → fries."
      },
      {
       "t": "frys",
       "why": "Перед y согласная (r) — y меняется на i: *fries*."
      },
      {
       "t": "fry",
       "why": "Grandad — он (he): нужно окончание — *fries*."
      }
     ],
     "retry": {
      "q": "Mum ___ when I come home late.",
      "opts": [
       {
        "t": "worries",
        "ok": true,
        "why": "Согласная + y → *-ies*: worry → worries."
       },
       {
        "t": "worrys",
        "why": "Перед y согласная (r) — y меняется на i: *worries*."
       },
       {
        "t": "worry",
        "why": "Mum — она (she): нужно окончание — *worries*."
       }
      ]
     }
    },
    {
     "q": "Dad ___ his train if he gets up late.",
     "opts": [
      {
       "t": "misses",
       "ok": true,
       "why": "После *-ss* — *-es*: miss → misses."
      },
      {
       "t": "misss",
       "why": "После -ss пишем *-es*: miss*es*."
      },
      {
       "t": "miss",
       "why": "Dad — он (he): нужно окончание — *misses*."
      }
     ],
     "retry": {
      "q": "At every party Josh ___ the drinks.",
      "opts": [
       {
        "t": "mixes",
        "ok": true,
        "why": "После *-x* — *-es*: mix → mixes."
       },
       {
        "t": "mixs",
        "why": "После -x пишем *-es*: mix*es*."
       },
       {
        "t": "mix",
        "why": "Josh — он (he): нужно окончание — *mixes*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое окончание?",
   "say": "Разложи глаголы: как они пишутся с he / she / it?",
   "hint": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "cols": [
      "+ s",
      "+ es",
      "y → ies"
     ],
     "cards": [
      {
       "t": "talk",
       "c": 0,
       "why": "Обычный глагол: *talks*."
      },
      {
       "t": "pay",
       "c": 0,
       "why": "Гласная + y → просто +s: *pays*."
      },
      {
       "t": "trust",
       "c": 0,
       "why": "Обычный глагол: *trusts*."
      },
      {
       "t": "match",
       "c": 1,
       "why": "После -ch → +es: *matches*."
      },
      {
       "t": "fish",
       "c": 1,
       "why": "После -sh → +es: *fishes*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "После -o → +es: *goes*."
      },
      {
       "t": "fry",
       "c": 2,
       "why": "Согласная + y → -ies: *fries*."
      },
      {
       "t": "worry",
       "c": 2,
       "why": "Согласная + y → -ies: *worries*."
      },
      {
       "t": "marry",
       "c": 2,
       "why": "Согласная + y → -ies: *marries*."
      }
     ],
     "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
     "retry": {
      "cols": [
       "+ s",
       "+ es",
       "y → ies"
      ],
      "cards": [
       {
        "t": "share",
        "c": 0,
        "why": "Обычный глагол: *shares*."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "Гласная + y → просто +s: *enjoys*."
       },
       {
        "t": "call",
        "c": 0,
        "why": "Обычный глагол: *calls*."
       },
       {
        "t": "miss",
        "c": 1,
        "why": "После -ss → +es: *misses*."
       },
       {
        "t": "wash",
        "c": 1,
        "why": "После -sh → +es: *washes*."
       },
       {
        "t": "do",
        "c": 1,
        "why": "После -o → +es: *does*."
       },
       {
        "t": "cry",
        "c": 2,
        "why": "Согласная + y → -ies: *cries*."
       },
       {
        "t": "carry",
        "c": 2,
        "why": "Согласная + y → -ies: *carries*."
       },
       {
        "t": "reply",
        "c": 2,
        "why": "Согласная + y → -ies: *replies*."
       }
      ],
      "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейный праздник",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "names": [
      "Emily",
      "Ryan"
     ],
     "scene": "На семейном празднике Эмили рассказывает Райану, кто есть кто.",
     "lines": [
      {
       "who": 0,
       "t": "That's my uncle Pete. He ___ a café in Brighton.",
       "opts": [
        {
         "t": "runs",
         "ok": true,
         "why": "he — с -s: *runs*."
        },
        {
         "t": "run",
         "why": "uncle Pete — он (he): нужен *-s*: runs."
        },
        {
         "t": "is run",
         "why": "*is* / *are* не нужен: в Present Simple просто глагол. He *runs*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nice! Do you see him often?"
      },
      {
       "who": 0,
       "t": "Not really, but he ___ me every week.",
       "opts": [
        {
         "t": "calls",
         "ok": true,
         "why": "he — с -s: *calls*."
        },
        {
         "t": "call",
         "why": "he — нужен *-s*: calls."
        },
        {
         "t": "calles",
         "why": "После l — просто *+s*: calls."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the two boys?"
      },
      {
       "who": 0,
       "t": "My twin cousins. They ___ a lot, but they're best friends.",
       "opts": [
        {
         "t": "argue",
         "ok": true,
         "why": "they — без -s: *argue*."
        },
        {
         "t": "argues",
         "why": "they — двое: -s не нужен, *argue*."
        },
        {
         "t": "are argue",
         "why": "*is* / *are* не нужен: в Present Simple просто глагол. They *argue*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who's the lady in the red hat?"
      },
      {
       "who": 0,
       "t": "Aunt Liz. She always ___ for everyone's ice cream!",
       "opts": [
        {
         "t": "pays",
         "ok": true,
         "why": "Гласная + y → просто +s: *pays*."
        },
        {
         "t": "paies",
         "why": "Перед y гласная (a) — y не меняется: *pays*."
        },
        {
         "t": "pay",
         "why": "Aunt Liz — она (she): нужно окончание — *pays*."
        }
       ]
      }
     ],
     "why": "he / she → runs, calls, pays; they → argue.",
     "retry": {
      "names": [
       "Max",
       "Zoe"
      ],
      "scene": "Макс расспрашивает Зои о её семье.",
      "lines": [
       {
        "who": 1,
        "t": "My sister Holly ___ in a hospital.",
        "opts": [
         {
          "t": "works",
          "ok": true,
          "why": "she — с -s: *works*."
         },
         {
          "t": "work",
          "why": "Holly — она (she): нужен *-s*: works."
         },
         {
          "t": "workes",
          "why": "После k — просто *+s*: works."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you two get on well?"
       },
       {
        "who": 1,
        "t": "Yes! She ___ to all my problems.",
        "opts": [
         {
          "t": "listens",
          "ok": true,
          "why": "she — с -s: *listens*."
         },
         {
          "t": "listen",
          "why": "she — нужен *-s*: listens."
         },
         {
          "t": "is listen",
          "why": "*is* / *are* не нужен: в Present Simple просто глагол. She *listens*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your parents?"
       },
       {
        "who": 1,
        "t": "They ___ us in everything we do.",
        "opts": [
         {
          "t": "support",
          "ok": true,
          "why": "they — без -s: *support*."
         },
         {
          "t": "supports",
          "why": "they — несколько человек: -s не нужен."
         },
         {
          "t": "supportes",
          "why": "they — окончание не нужно вообще: *support*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about your grandpa?"
       },
       {
        "who": 1,
        "t": "He ___ sausages at every family barbecue!",
        "opts": [
         {
          "t": "fries",
          "ok": true,
          "why": "Согласная + y → -ies: *fries*."
         },
         {
          "t": "frys",
          "why": "Перед y согласная (r) — y меняется на i: *fries*."
         },
         {
          "t": "fry",
          "why": "he — нужно окончание: *fries*."
         }
        ]
       }
      ],
      "why": "she → works, listens; he → fries; they → support."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "q": "My grandma ___ (worry) about everyone in the family.",
     "answers": [
      "worries"
     ],
     "why": "grandma — она (she); согласная + y → *worries*.",
     "wrong": [
      {
       "a": [
        "worrys"
       ],
       "why": "Перед y согласная (r) — y меняется на i: *worries*."
      },
      {
       "a": [
        "worry"
       ],
       "why": "my grandma — она (she): нужно окончание — *worries*."
      }
     ],
     "other": "Кто делает: один — глагол с -s / -es / -ies, несколько — без окончания.",
     "retry": {
      "q": "My little sister ___ (cry) when she loses a game.",
      "answers": [
       "cries"
      ],
      "why": "sister — она (she); согласная + y → *cries*.",
      "wrong": [
       {
        "a": [
         "crys"
        ],
        "why": "Перед y согласная (r) — y меняется на i: *cries*."
       },
       {
        "a": [
         "cry"
        ],
        "why": "my little sister — она (she): нужно окончание — *cries*."
       }
      ],
      "other": "Кто делает: один — глагол с -s / -es / -ies, несколько — без окончания."
     }
    },
    {
     "q": "Dad ___ (wash) the car with my brother on Sundays.",
     "answers": [
      "washes"
     ],
     "why": "Dad — он (he); после -sh → *washes*.",
     "wrong": [
      {
       "a": [
        "washs"
       ],
       "why": "После -sh пишем *-es*: washes."
      },
      {
       "a": [
        "wash"
       ],
       "why": "Dad — он (he): нужно окончание — *washes*."
      }
     ],
     "other": "Кто делает: один — глагол с -s / -es / -ies, несколько — без окончания.",
     "retry": {
      "q": "Ben ___ (watch) every football match with his dad.",
      "answers": [
       "watches"
      ],
      "why": "Ben — он (he); после -ch → *watches*.",
      "wrong": [
       {
        "a": [
         "watchs"
        ],
        "why": "После -ch пишем *-es*: watches."
       },
       {
        "a": [
         "watch"
        ],
        "why": "Ben — он (he): нужно окончание — *watches*."
       }
      ],
      "other": "Кто делает: один — глагол с -s / -es / -ies, несколько — без окончания."
     }
    },
    {
     "q": "Mum ___ (stay) calm when we argue.",
     "answers": [
      "stays"
     ],
     "why": "Mum — она (she); перед y гласная (a) → просто *+s*: stays.",
     "wrong": [
      {
       "a": [
        "staies",
        "stayes"
       ],
       "why": "Перед y гласная (a) — y не меняется, просто *+s*: stays."
      },
      {
       "a": [
        "stay"
       ],
       "why": "Mum — она (she): нужно окончание — *stays*."
      }
     ],
     "other": "Кто делает: один — глагол с -s / -es / -ies, несколько — без окончания.",
     "retry": {
      "q": "My uncle ___ (enjoy) big family barbecues.",
      "answers": [
       "enjoys"
      ],
      "why": "uncle — он (he); перед y гласная (o) → просто *+s*: enjoys.",
      "wrong": [
       {
        "a": [
         "enjoies",
         "enjoyes"
        ],
        "why": "Перед y гласная (o) — y не меняется, просто *+s*: enjoys."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "my uncle — он (he): нужно окончание — *enjoys*."
       }
      ],
      "other": "Кто делает: один — глагол с -s / -es / -ies, несколько — без окончания."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "q": "У четырёх глаголов с he / she окончание *-es*. У какого — нет?",
     "cards": [
      {
       "t": "wash",
       "why": "Подходит: после -sh → washes."
      },
      {
       "t": "go",
       "why": "Подходит: после -o → goes."
      },
      {
       "t": "match",
       "why": "Подходит: после -ch → matches."
      },
      {
       "t": "fix",
       "why": "Подходит: после -x → fixes."
      },
      {
       "t": "play",
       "why": "Лишнее: перед y гласная (a) — просто +s: *plays*, никакого -es.",
       "ok": true
      }
     ],
     "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
     "retry": {
      "q": "У четырёх глаголов с he / she окончание *-es*. У какого — нет?",
      "cards": [
       {
        "t": "miss",
        "why": "Подходит: после -ss → misses."
       },
       {
        "t": "teach",
        "why": "Подходит: после -ch → teaches."
       },
       {
        "t": "do",
        "why": "Подходит: после -o → does."
       },
       {
        "t": "relax",
        "why": "Подходит: после -x → relaxes."
       },
       {
        "t": "enjoy",
        "why": "Лишнее: перед y гласная (o) — просто +s: *enjoys*, никакого -es.",
        "ok": true
       }
      ],
      "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Перепиши предложение — начни так, как указано. Остальное не меняй.",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "src": "I teach the twins to swim.",
     "task": "Начни так: Grandad …",
     "answers": [
      "Grandad teaches the twins to swim."
     ],
     "why": "Grandad — он (he); после -ch → *teaches*.",
     "wrong": [
      {
       "a": [
        "Grandad teach the twins to swim."
       ],
       "why": "Grandad — он (he): нужно окончание — *teaches*."
      },
      {
       "a": [
        "Grandad teachs the twins to swim."
       ],
       "why": "После -ch пишем *-es*: teaches."
      }
     ],
     "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание.",
     "retry": {
      "src": "I carry the shopping for Grandma.",
      "task": "Начни так: Dad …",
      "answers": [
       "Dad carries the shopping for Grandma."
      ],
      "why": "Dad — он (he); согласная + y → *carries*.",
      "wrong": [
       {
        "a": [
         "Dad carry the shopping for Grandma."
        ],
        "why": "Dad — он (he): нужно окончание — *carries*."
       },
       {
        "a": [
         "Dad carrys the shopping for Grandma."
        ],
        "why": "Перед y согласная (r) — y меняется на i: *carries*."
       }
      ],
      "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание."
     }
    },
    {
     "src": "We go to the cinema on Friday evenings.",
     "task": "Начни так: Josh …",
     "answers": [
      "Josh goes to the cinema on Friday evenings."
     ],
     "why": "Josh — он (he); после -o → *goes*.",
     "wrong": [
      {
       "a": [
        "Josh go to the cinema on Friday evenings."
       ],
       "why": "Josh — он (he): нужно окончание — *goes*."
      },
      {
       "a": [
        "Josh gos to the cinema on Friday evenings."
       ],
       "why": "После -o пишем *-es*: goes."
      }
     ],
     "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание.",
     "retry": {
      "src": "They wash the dishes after lunch.",
      "task": "Начни так: Kate …",
      "answers": [
       "Kate washes the dishes after lunch."
      ],
      "why": "Kate — она (she); после -sh → *washes*.",
      "wrong": [
       {
        "a": [
         "Kate wash the dishes after lunch."
        ],
        "why": "Kate — она (she): нужно окончание — *washes*."
       },
       {
        "a": [
         "Kate washs the dishes after lunch."
        ],
        "why": "После -sh пишем *-es*: washes."
       }
      ],
      "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание."
     }
    },
    {
     "src": "Mum pays for the tickets.",
     "task": "Начни так: My parents …",
     "answers": [
      "My parents pay for the tickets."
     ],
     "why": "my parents — они (they): окончание убираем, *pay*.",
     "wrong": [
      {
       "a": [
        "My parents pays for the tickets."
       ],
       "why": "my parents — двое (they): -s не нужен, *pay*."
      }
     ],
     "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание.",
     "retry": {
      "src": "Dad worries about my exams.",
      "task": "Начни так: My parents …",
      "answers": [
       "My parents worry about my exams."
      ],
      "why": "my parents — они (they): окончание убираем, *worry*.",
      "wrong": [
       {
        "a": [
         "My parents worries about my exams."
        ],
        "why": "my parents — двое (they): окончание не нужно, *worry*."
       },
       {
        "a": [
         "My parents worrys about my exams."
        ],
        "why": "they — окончания нет вообще: *worry*."
       }
      ],
      "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Проверь и написание: Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "task": "Нажми на все глаголы с ошибкой: не хватает окончания, оно лишнее или написано неправильно.",
     "text": "My aunt Rose and her husband live in York. She work in a bank and he teach history. Their daughter Lily washs the dishes every evening, and the twins tidy their rooms. Everyone enjoys Sunday lunch together.",
     "ok": [
      10,
      16,
      21
     ],
     "notes": {
      "10": "Ошибка: she → *works*.",
      "16": "Ошибка: he → *teaches* (после -ch → -es).",
      "21": "Ошибка: после -sh → *washes*.",
      "6": "Верно: aunt Rose and her husband — двое (they), без -s.",
      "29": "Верно: the twins — они (they), без -s.",
      "33": "Верно: everyone — это «каждый», один (he / she): *enjoys*."
     },
     "why": "she → works, he → teaches, Lily → washes, everyone → enjoys; they / the twins → live, tidy.",
     "retry": {
      "task": "Нажми на все глаголы с ошибкой: не хватает окончания, оно лишнее или написано неправильно.",
      "text": "My best friend Ella lives next door. Her parents runs a small shop, and Ella helps them after school. Her dad paies her a little money for it. She buys books with it and she never miss a football match on TV.",
      "ok": [
       9,
       21,
       36
      ],
      "notes": {
       "9": "Ошибка: her parents — они (they): *run* без -s.",
       "21": "Ошибка: перед y гласная (a) — просто +s: *pays*.",
       "36": "Ошибка: she → *misses*.",
       "4": "Верно: Ella — she, *lives*.",
       "15": "Верно: Ella — she, *helps*.",
       "29": "Верно: she, гласная + y → *buys*."
      },
      "why": "Ella / she → lives, helps, buys, misses; her dad → pays; her parents → run."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини глагол и форму",
   "say": "Слева — глагол, справа — как он пишется с he / she / it.",
   "hint": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "pairs": [
      {
       "l": "fry",
       "r": "fries",
       "why": "Согласная + y → -ies."
      },
      {
       "l": "pay",
       "r": "pays",
       "why": "Гласная + y → просто +s."
      },
      {
       "l": "fish",
       "r": "fishes",
       "why": "После -sh → +es."
      },
      {
       "l": "talk",
       "r": "talks",
       "why": "Обычный глагол → +s."
      },
      {
       "l": "mix",
       "r": "mixes",
       "why": "После -x → +es."
      },
      {
       "l": "go",
       "r": "goes",
       "why": "После -o → +es."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "cry",
        "r": "cries",
        "why": "Согласная + y → -ies."
       },
       {
        "l": "enjoy",
        "r": "enjoys",
        "why": "Гласная + y → просто +s."
       },
       {
        "l": "match",
        "r": "matches",
        "why": "После -ch → +es."
       },
       {
        "l": "trust",
        "r": "trusts",
        "why": "Обычный глагол → +s."
       },
       {
        "l": "miss",
        "r": "misses",
        "why": "После -ss → +es."
       },
       {
        "l": "do",
        "r": "does",
        "why": "После -o → +es."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "s": "My grandparents lives in a cottage by the sea.",
     "bad": 2,
     "fix": [
      "live"
     ],
     "why": "my grandparents — они (they): *live* без -s.",
     "pick": {
      "1": "my grandparents — всё верно, ошибка в глаголе."
     },
     "retry": {
      "s": "My twin brothers shares a bedroom.",
      "bad": 3,
      "fix": [
       "share"
      ],
      "why": "my twin brothers — они (they): *share* без -s.",
      "pick": {
       "2": "my twin brothers — всё верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "My cousin Amy staies with us every summer.",
     "bad": 3,
     "fix": [
      "stays"
     ],
     "why": "Перед y гласная (a) — просто +s: *stays*.",
     "wrong": [
      {
       "a": [
        "stay"
       ],
       "why": "Amy — она (she): нужно окончание — *stays*."
      }
     ],
     "pick": {
      "5": "us здесь верно — ошибка в глаголе."
     },
     "retry": {
      "s": "Uncle Tom fixs our car when it breaks down.",
      "bad": 2,
      "fix": [
       "fixes"
      ],
      "why": "После -x → -es: *fixes*.",
      "wrong": [
       {
        "a": [
         "fix"
        ],
        "why": "Uncle Tom — он (he): нужно окончание — *fixes*."
       }
      ],
      "pick": {
       "7": "breaks — верно: it (our car) → breaks."
      }
     }
    },
    {
     "s": "Our family dog follow me everywhere.",
     "bad": 3,
     "fix": [
      "follows"
     ],
     "why": "our dog — оно (it): *follows*.",
     "wrong": [
      {
       "a": [
        "followes"
       ],
       "why": "После w — просто *+s*: follows."
      }
     ],
     "pick": {
      "4": "me здесь верно — ошибка в глаголе."
     },
     "retry": {
      "s": "Jake's mum teachs at my school.",
      "bad": 2,
      "fix": [
       "teaches"
      ],
      "why": "После -ch → -es: *teaches*.",
      "wrong": [
       {
        "a": [
         "teach"
        ],
        "why": "Jake's mum — она (she): нужно окончание — *teaches*."
       }
      ],
      "pick": {
       "5": "school — верно, ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь глагол в каждом предложении.",
   "hint": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies* (fry – fries); гласная + y → просто *+s* (pay – pays).",
   "items": [
    {
     "q": "Глагол написан правильно?",
     "rows": [
      {
       "s": "My sister talks on the phone for hours.",
       "ok": true,
       "why": "my sister — she: *talks*. Верно.",
       "brief": "talks — верно."
      },
      {
       "s": "Our grandparents visits us every Sunday.",
       "ok": false,
       "why": "our grandparents — они (they): *visit* без -s.",
       "brief": "Нужно: visit."
      },
      {
       "s": "Dad fries pancakes on Saturday mornings.",
       "ok": true,
       "why": "Согласная + y → -ies: *fries*. Верно.",
       "brief": "fries — верно."
      },
      {
       "s": "My best friend always pays for the popcorn.",
       "ok": true,
       "why": "Гласная + y → просто +s: *pays*. Верно.",
       "brief": "pays — верно."
      },
      {
       "s": "Josh never tidys his room.",
       "ok": false,
       "why": "Согласная + y → -ies: *tidies*.",
       "brief": "Нужно: tidies."
      },
      {
       "s": "My aunt and I go shopping together.",
       "ok": true,
       "why": "my aunt and I — это we: *go* без окончания. Верно.",
       "brief": "go — верно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s.",
     "retry": {
      "q": "Глагол написан правильно?",
      "rows": [
       {
        "s": "My mum trusts me.",
        "ok": true,
        "why": "my mum — she: *trusts*. Верно.",
        "brief": "trusts — верно."
       },
       {
        "s": "Emma's brother watchs too much TV.",
        "ok": false,
        "why": "После -ch → -es: *watches*.",
        "brief": "Нужно: watches."
       },
       {
        "s": "Our neighbours' baby cries every night.",
        "ok": true,
        "why": "Согласная + y → -ies: *cries*. Верно.",
        "brief": "cries — верно."
       },
       {
        "s": "My uncle enjoies cooking.",
        "ok": false,
        "why": "Перед y гласная (o) — просто +s: *enjoys*.",
        "brief": "Нужно: enjoys."
       },
       {
        "s": "The twins share everything.",
        "ok": true,
        "why": "the twins — они (they): *share* без -s. Верно.",
        "brief": "share — верно."
       },
       {
        "s": "Everyone in my family loves pizza.",
        "ok": true,
        "why": "everyone — «каждый», один: *loves*. Верно.",
        "brief": "loves — верно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "he / she / it, а также my sister, our dog, everyone — глагол с -s. I / you / we / they, my parents, Tom and Ann — без -s."
     }
    }
   ]
  }
 ]
};
