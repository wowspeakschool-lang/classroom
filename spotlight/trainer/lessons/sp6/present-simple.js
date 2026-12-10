/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-simple",
 "grade": 6,
 "group": "10+",
 "module": "Module 4 · Day after day",
 "topic": "Present Simple",
 "title": "Present Simple: I get up, he gets up",
 "memo": {
  "rule": "*Present Simple* — то, что делаешь обычно, каждый день. Глагол берём как в словаре, а после *he, she, it* добавляем {o:-s} или {o:-es}.",
  "table": {
   "head": [
    "Кто",
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "*I, you, we, they*\nи много: my friends",
     "как в словаре:\n{b:get up}",
     "We {b:get up} at seven.\nМы встаём в семь."
    ],
    [
     "*he, she, it*\nи один: Tom, my mum",
     "+ {o:-s / -es}:\nget{o:s} up",
     "Tom get{o:s} up at seven.\nТом встаёт в семь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как добавить -s после he, she, it",
    "head": [
     "Глагол кончается на",
     "Что делаем",
     "Пример"
    ],
    "rows": [
     [
      "другие буквы\n(почти все глаголы)",
      "+ {o:s}",
      "work → work{o:s}\nработает"
     ],
     [
      "{p:-ss, -sh,}\n{p:-ch, -x, -o}",
      "+ {o:es}",
      "watch → watch{o:es}\nсмотрит\ngo → go{o:es}\nидёт"
     ],
     [
      "согласная + {p:y}",
      "y → {o:ies}",
      "study → stud{o:ies}\nучится"
     ],
     [
      "гласная + {p:y}",
      "+ {o:s}",
      "play → play{o:s}\nиграет"
     ],
     [
      "{p:have}",
      "особая форма",
      "he {p:has} lunch\nон обедает"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My brother get up at seven.",
    "good": "My brother gets up at seven.",
    "why": "Брат — это *he*, нужно {o:-s}."
   },
   {
    "bad": "We goes to school by bus.",
    "good": "We go to school by bus.",
    "why": "*We* — глагол как в словаре."
   },
   {
    "bad": "She studys English.",
    "good": "She studies English.",
    "why": "Согласная + y → *ies*."
   }
  ],
  "remember": "{o:-s} — только после *he, she, it*: одного человека, животного или предмета (Tom, my mum, the bus).",
  "note": "Ещё на {o:-es}: miss → miss{o:es}, wash → wash{o:es}, catch → catch{o:es}, fix → fix{o:es}, do → do{o:es}.",
  "examples": [
   {
    "en": "I have breakfast at half past seven.",
    "ru": "Я завтракаю в половине восьмого."
   },
   {
    "en": "My mum goes to work by bus.",
    "ru": "Мама ездит на работу на автобусе."
   },
   {
    "en": "Steve watches TV after dinner.",
    "ru": "Стив смотрит телевизор после ужина."
   },
   {
    "en": "My sister studies French and plays the piano.",
    "ru": "Моя сестра учит французский и играет на пианино."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как добавить -s?",
   "say": "Как будет глагол после *he / she*? Разложи карточки.",
   "hint": "Посмотри на конец глагола: -ss, -sh, -ch, -x, -o → es; согласная + y → ies; остальное → s.",
   "items": [
    {
     "cols": [
      "+ *s*",
      "+ *es*",
      "y → *ies*"
     ],
     "why": "Почти всегда + s. После -ss, -sh, -ch, -x, -o — + es. Согласная + y → ies, гласная + y → + s.",
     "cards": [
      {
       "t": "read",
       "c": 0,
       "why": "read → read*s*."
      },
      {
       "t": "play",
       "c": 0,
       "why": "Перед y гласная *a* — просто + s: play*s*."
      },
      {
       "t": "ride",
       "c": 0,
       "why": "ride → ride*s*."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "Кончается на -ch → + es: watch*es*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "Кончается на -o → + es: go*es*."
      },
      {
       "t": "wash",
       "c": 1,
       "why": "Кончается на -sh → + es: wash*es*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "Перед y согласная *d* → ies: stud*ies*."
      },
      {
       "t": "tidy",
       "c": 2,
       "why": "Перед y согласная *d* → ies: tid*ies*."
      }
     ],
     "retry": {
      "cols": [
       "+ *s*",
       "+ *es*",
       "y → *ies*"
      ],
      "why": "Почти всегда + s. После -ss, -sh, -ch, -x, -o — + es. Согласная + y → ies, гласная + y → + s.",
      "cards": [
       {
        "t": "listen",
        "c": 0,
        "why": "listen → listen*s*."
       },
       {
        "t": "stay",
        "c": 0,
        "why": "Перед y гласная *a* — просто + s: stay*s*."
       },
       {
        "t": "cook",
        "c": 0,
        "why": "cook → cook*s*."
       },
       {
        "t": "brush",
        "c": 1,
        "why": "Кончается на -sh → + es: brush*es*."
       },
       {
        "t": "do",
        "c": 1,
        "why": "Кончается на -o → + es: do*es*."
       },
       {
        "t": "catch",
        "c": 1,
        "why": "Кончается на -ch → + es: catch*es*."
       },
       {
        "t": "carry",
        "c": 2,
        "why": "Перед y согласная *r* → ies: carr*ies*."
       },
       {
        "t": "fly",
        "c": 2,
        "why": "Перед y согласная *l* → ies: fl*ies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "С -s или без?",
   "say": "Выбери правильную форму глагола.",
   "hint": "Один человек или предмет (he, she, it) — глагол с -s. Много (they), I, you, we — без -s.",
   "items": [
    {
     "q": "My mum ___ breakfast for the family every morning.",
     "opts": [
      {
       "t": "makes",
       "ok": true,
       "why": "Мама — это *she*: make → make*s*."
      },
      {
       "t": "make",
       "why": "Мама — одна, это *she*. Нужно -s: *makes*."
      },
      {
       "t": "makies",
       "why": "Такой формы нет. make кончается на -e, просто + s: *makes*."
      }
     ],
     "retry": {
      "q": "Our cat ___ on the sofa all afternoon.",
      "opts": [
       {
        "t": "sleeps",
        "ok": true,
        "why": "Кошка — это *it*: sleep → sleep*s*."
       },
       {
        "t": "sleep",
        "why": "Кошка — одна, это *it*. Нужно -s: *sleeps*."
       },
       {
        "t": "sleepes",
        "why": "После -p просто + s, без e: *sleeps*."
       }
      ]
     }
    },
    {
     "q": "Kevin and his sister ___ to school by bus.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "Кевин и сестра — это *they*: глагол как в словаре, *go*."
      },
      {
       "t": "goes",
       "why": "Их двое — это *they*, -es не нужно: *go*."
      },
      {
       "t": "gos",
       "why": "Такой формы нет. А тут их двое — *they*: *go*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ in a small house near the sea.",
      "opts": [
       {
        "t": "live",
        "ok": true,
        "why": "Бабушка и дедушка — это *they*: *live*."
       },
       {
        "t": "lives",
        "why": "Их двое — это *they*, -s не нужно: *live*."
       },
       {
        "t": "livies",
        "why": "Такой формы нет. А тут их двое — *they*: *live*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы с -s",
   "hint": "Не путай: у слов «много» (parents, brothers) тоже есть -s, но это не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы с окончанием -s или -es.",
     "text": "My cousin Sally lives in York. She gets up at seven. Her parents work in a bank. Sally walks to school, and her brothers take the bus.",
     "ok": [
      3,
      7,
      18
     ],
     "notes": {
      "12": "*parents* — не глагол. Здесь -s значит «много»: родители.",
      "23": "*brothers* — не глагол. Здесь -s значит «много»: братья.",
      "13": "*work* — глагол, но без -s: родители — это they."
     },
     "why": "С -s — глаголы после Sally / she: *lives, gets, walks*. У parents, brothers -s — это «много», а не глагол.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят в форме для he / she / it (has тоже считается).",
      "text": "My friend Tom has a dog. Every evening he takes it for a walk. His sisters play in the garden. Tom's dad watches the news, and the girls help their mum.",
      "ok": [
       3,
       9,
       22
      ],
      "notes": {
       "15": "*sisters* — не глагол. Здесь -s значит «много»: сёстры.",
       "27": "*girls* — не глагол. Здесь -s значит «много»: девочки.",
       "16": "*play* — глагол, но без -s: сёстры — это they."
      },
      "why": "После Tom / he / dad — *has, takes, watches*. У sisters, girls -s — это «много», а не глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "-ss, -sh, -ch, -x, -o → + es. Согласная + y → ies.",
   "items": [
    {
     "q": "Steve ___ TV after dinner. *(watch)*",
     "answers": [
      "watches"
     ],
     "why": "Steve — это *he*, watch кончается на -ch → *watches*.",
     "wrong": [
      {
       "a": [
        "watchs"
       ],
       "why": "После -ch добавляем *-es*: watches."
      },
      {
       "a": [
        "watch"
       ],
       "why": "Steve — это he, нужно окончание: *watches*."
      }
     ],
     "other": "После he / she / it: -ch → + es.",
     "retry": {
      "q": "My dad ___ the car on Sundays. *(wash)*",
      "answers": [
       "washes"
      ],
      "why": "Папа — это *he*, wash кончается на -sh → *washes*.",
      "wrong": [
       {
        "a": [
         "washs"
        ],
        "why": "После -sh добавляем *-es*: washes."
       },
       {
        "a": [
         "wash"
        ],
        "why": "Папа — это he, нужно окончание: *washes*."
       }
      ],
      "other": "После he / she / it: -sh → + es."
     }
    },
    {
     "q": "My little sister ___ when she is tired. *(cry)*",
     "answers": [
      "cries"
     ],
     "why": "Сестра — *she*, перед y согласная r → *cries*.",
     "wrong": [
      {
       "a": [
        "crys",
        "cryes"
       ],
       "why": "Согласная + y → *ies*: cries."
      },
      {
       "a": [
        "cry"
       ],
       "why": "Сестра — это she, нужно окончание: *cries*."
      }
     ],
     "other": "Согласная + y → ies.",
     "retry": {
      "q": "Mark ___ maths at university. *(study)*",
      "answers": [
       "studies"
      ],
      "why": "Марк — *he*, перед y согласная d → *studies*.",
      "wrong": [
       {
        "a": [
         "studys",
         "studyes"
        ],
        "why": "Согласная + y → *ies*: studies."
       },
       {
        "a": [
         "study"
        ],
        "why": "Марк — это he, нужно окончание: *studies*."
       }
      ],
      "other": "Согласная + y → ies."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто чем занимается?",
   "say": "Выбери правильную форму глагола.",
   "hint": "He / she / it — глагол с -s / -es. I, you, we, they — как в словаре.",
   "items": [
    {
     "names": [
      "Amy",
      "Jack"
     ],
     "scene": "Эми и Джек рассказывают, кто чем занимается в их семьях.",
     "lines": [
      {
       "who": 0,
       "t": "What does your dad do, Jack?"
      },
      {
       "who": 1,
       "t": "He's a pilot. He ___ all over the world.",
       "opts": [
        {
         "t": "flies",
         "ok": true,
         "why": "He + fly: согласная + y → *flies*."
        },
        {
         "t": "flys",
         "why": "Согласная + y → *ies*: flies."
        },
        {
         "t": "fly",
         "why": "Папа — he, нужно окончание: *flies*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! My dad ___ in a hospital. He's a doctor.",
       "opts": [
        {
         "t": "works",
         "ok": true,
         "why": "He + work → *works*."
        },
        {
         "t": "work",
         "why": "Папа — he, нужно -s: *works*."
        },
        {
         "t": "workes",
         "why": "После -k просто + s: *works*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And your mum?"
      },
      {
       "who": 0,
       "t": "She's a teacher. She ___ home at five every day.",
       "opts": [
        {
         "t": "goes",
         "ok": true,
         "why": "She + go: -o → + es, *goes*."
        },
        {
         "t": "gos",
         "why": "После -o добавляем *-es*: goes."
        },
        {
         "t": "go",
         "why": "Мама — she, нужно окончание: *goes*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My mum and I ___ dinner together in the evening.",
       "opts": [
        {
         "t": "cook",
         "ok": true,
         "why": "Мама и я — это *we*: глагол как в словаре, *cook*."
        },
        {
         "t": "cooks",
         "why": "Мама и я — это we, -s не нужно: *cook*."
        }
       ]
      }
     ],
     "why": "После he / she / it — глагол с -s / -es (works, goes, has). После I, you, we, they — как в словаре.",
     "retry": {
      "names": [
       "Lily",
       "Ben"
      ],
      "scene": "Лили и Бен рассказывают о своих старших братьях.",
      "lines": [
       {
        "who": 0,
        "t": "What does your brother do, Ben?"
       },
       {
        "who": 1,
        "t": "He's a student. He ___ history.",
        "opts": [
         {
          "t": "studies",
          "ok": true,
          "why": "He + study: согласная + y → *studies*."
         },
         {
          "t": "studys",
          "why": "Согласная + y → *ies*: studies."
         },
         {
          "t": "study",
          "why": "Брат — he, нужно окончание: *studies*."
         }
        ]
       },
       {
        "who": 0,
        "t": "My brother ___ cars. He's a mechanic.",
        "opts": [
         {
          "t": "fixes",
          "ok": true,
          "why": "He + fix: -x → + es, *fixes*."
         },
         {
          "t": "fixs",
          "why": "После -x добавляем *-es*: fixes."
         },
         {
          "t": "fix",
          "why": "Брат — he, нужно окончание: *fixes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Does he like it?"
       },
       {
        "who": 0,
        "t": "Yes, he loves it! He ___ to work at seven every morning.",
        "opts": [
         {
          "t": "goes",
          "ok": true,
          "why": "He + go: -o → + es, *goes*."
         },
         {
          "t": "gos",
          "why": "После -o добавляем *-es*: goes."
         },
         {
          "t": "go",
          "why": "Брат — he, нужно окончание: *goes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My brother and I ___ football at the weekend.",
        "opts": [
         {
          "t": "play",
          "ok": true,
          "why": "Брат и я — это *we*: глагол как в словаре, *play*."
         },
         {
          "t": "plays",
          "why": "Брат и я — это we, -s не нужно: *play*."
         }
        ]
       }
      ],
      "why": "После he / she / it — глагол с -s / -es (works, goes, has). После I, you, we, they — как в словаре."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о другом",
   "say": "Перепиши предложение про другого человека.",
   "hint": "Один человек — he / she: глагол с -s / -es. have → has.",
   "items": [
    {
     "src": "I go to bed at ten.",
     "task": "Начни с *Ann*: Ann …",
     "answers": [
      "Ann goes to bed at ten."
     ],
     "why": "Ann — это *she*: go → *goes*.",
     "wrong": [
      {
       "a": [
        "Ann go to bed at ten."
       ],
       "why": "Ann — she, нужно окончание: *goes*."
      },
      {
       "a": [
        "Ann gos to bed at ten."
       ],
       "why": "После -o добавляем *-es*: goes."
      }
     ],
     "other": "После she глагол с -s / -es: go → goes.",
     "retry": {
      "src": "I do my homework after school.",
      "task": "Начни с *Tom*: Tom … (my → his)",
      "answers": [
       "Tom does his homework after school."
      ],
      "why": "Tom — это *he*: do → *does*, my → his.",
      "wrong": [
       {
        "a": [
         "Tom does my homework after school."
        ],
        "why": "Получилось «Том делает *мои* уроки». Про его уроки — *his*: Tom does his homework."
       },
       {
        "a": [
         "Tom do his homework after school."
        ],
        "why": "Tom — he, нужно окончание: *does*."
       },
       {
        "a": [
         "Tom dos his homework after school."
        ],
        "why": "После -o добавляем *-es*: does."
       }
      ],
      "other": "После he глагол с -s / -es: do → does."
     }
    },
    {
     "src": "We have lunch at school.",
     "task": "Начни с *Max*: Max …",
     "answers": [
      "Max has lunch at school."
     ],
     "why": "Max — *he*: have → *has*.",
     "wrong": [
      {
       "a": [
        "Max haves lunch at school.",
        "Max have lunch at school."
       ],
       "why": "have — особый глагол: he / she / it *has*."
      }
     ],
     "other": "have после he / she / it — has.",
     "retry": {
      "src": "They have a shower in the morning.",
      "task": "Начни с *My sister*: My sister …",
      "answers": [
       "My sister has a shower in the morning."
      ],
      "why": "Сестра — *she*: have → *has*.",
      "wrong": [
       {
        "a": [
         "My sister haves a shower in the morning.",
         "My sister have a shower in the morning."
        ],
        "why": "have — особый глагол: he / she / it *has*."
       }
      ],
      "other": "have после he / she / it — has."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь окончание у каждой формы.",
   "items": [
    {
     "q": "Одна форма написана с ошибкой. Найди её.",
     "cards": [
      {
       "t": "he watches",
       "why": "Верно: -ch → + es."
      },
      {
       "t": "she plays",
       "why": "Верно: гласная + y → + s."
      },
      {
       "t": "it flies",
       "why": "Верно: согласная + y → ies."
      },
      {
       "t": "he gos",
       "why": "Лишнее, с ошибкой: после -o — *es*: *he goes*.",
       "ok": true
      },
      {
       "t": "she fixes",
       "why": "Верно: -x → + es."
      }
     ],
     "why": "-ss, -sh, -ch, -x, -o → es; согласная + y → ies; гласная + y → s.",
     "retry": {
      "q": "Одна форма написана с ошибкой. Найди её.",
      "cards": [
       {
        "t": "he misses",
        "why": "Верно: -ss → + es."
       },
       {
        "t": "she enjoys",
        "why": "Верно: гласная + y → + s."
       },
       {
        "t": "it carries",
        "why": "Верно: согласная + y → ies."
       },
       {
        "t": "he brushs",
        "why": "Лишнее, с ошибкой: после -sh — *es*: *he brushes*.",
        "ok": true
       },
       {
        "t": "she does",
        "why": "Верно: -o → + es."
       }
      ],
      "why": "-ss, -sh, -ch, -x, -o → es; согласная + y → ies; гласная + y → s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши правильное.",
   "hint": "Кто делает? Один человек (he / she) — глагол с -s.",
   "items": [
    {
     "s": "Every morning my dad drink a cup of coffee.",
     "bad": 4,
     "fix": [
      "drinks"
     ],
     "why": "Папа — *he*, нужно -s: *drinks*.",
     "wrong": [
      {
       "a": [
        "drinkes"
       ],
       "why": "После -k просто + s: *drinks*."
      }
     ],
     "pick": {
      "3": "*dad* — верно.",
      "6": "*cup* — верно: одна чашка."
     },
     "retry": {
      "s": "On Saturdays my brother clean his room.",
      "bad": 4,
      "fix": [
       "cleans"
      ],
      "why": "Брат — *he*, нужно -s: *cleans*.",
      "wrong": [
       {
        "a": [
         "cleanes"
        ],
        "why": "После -n просто + s: *cleans*."
       }
      ],
      "pick": {
       "3": "*brother* — верно.",
       "6": "*room* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "He / she / it — глагол с -s / -es. Посмотри и на написание окончания.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "She washs the dishes after dinner.",
       "ok": false,
       "why": "После -sh — *es*: *She washes the dishes.*",
       "brief": "washes."
      },
      {
       "s": "They play tennis on Sundays.",
       "ok": true,
       "why": "Верно: they — глагол без -s.",
       "brief": "they play."
      },
      {
       "s": "My uncle flies to London every month.",
       "ok": true,
       "why": "Верно: согласная + y → *flies*.",
       "brief": "flies."
      },
      {
       "s": "The children goes to bed at nine.",
       "ok": false,
       "why": "Children — это they: *The children go to bed at nine.*",
       "brief": "children go."
      },
      {
       "s": "Our teacher has a big dog.",
       "ok": true,
       "why": "Верно: have после he / she — *has*.",
       "brief": "has."
      }
     ],
     "why": "He / she / it — глагол с -s / -es (has). I, you, we, they и «много» — как в словаре.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "He catchs the bus at eight.",
        "ok": false,
        "why": "После -ch — *es*: *He catches the bus.*",
        "brief": "catches."
       },
       {
        "s": "We walk to school every day.",
        "ok": true,
        "why": "Верно: we — глагол без -s.",
        "brief": "we walk."
       },
       {
        "s": "My sister tidies her room on Fridays.",
        "ok": true,
        "why": "Верно: согласная + y → *tidies*.",
        "brief": "tidies."
       },
       {
        "s": "My friends watches cartoons after school.",
        "ok": false,
        "why": "Friends — это they: *My friends watch cartoons.*",
        "brief": "friends watch."
       },
       {
        "s": "Dad has a sandwich for lunch.",
        "ok": true,
        "why": "Верно: have после he — *has*.",
        "brief": "has."
       }
      ],
      "why": "He / she / it — глагол с -s / -es (has). I, you, we, they и «много» — как в словаре."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Один человек — глагол с -s / -es.",
   "items": [
    {
     "ru": "Моя сестра садится на автобус в восемь.",
     "words": [
      "my",
      "sister",
      "catches",
      "the",
      "bus",
      "at",
      "eight"
     ],
     "extra": [
      "catch"
     ],
     "extraWhy": {
      "catch": "Сестра — she, нужна форма с -es: *catches*."
     },
     "answer": "My sister catches the bus at eight.",
     "why": "Сестра — *she*: catch → *catches*.",
     "wrong": [],
     "other": "Сначала кто, потом глагол, потом остальное.",
     "retry": {
      "ru": "Наш учитель живёт рядом со школой.",
      "words": [
       "our",
       "teacher",
       "lives",
       "near",
       "the",
       "school"
      ],
      "extra": [
       "live"
      ],
      "extraWhy": {
       "live": "Учитель — he / she, нужна форма с -s: *lives*."
      },
      "answer": "Our teacher lives near the school.",
      "why": "Учитель — один человек: live → *lives*.",
      "wrong": [],
      "other": "Сначала кто, потом глагол, потом остальное."
     }
    }
   ]
  }
 ]
};
