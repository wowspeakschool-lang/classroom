/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-simple-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Simple",
 "title": "Present Simple: he works, she watches, it flies",
 "memo": {
  "rule": "Present Simple — просто глагол. Если речь об *одном* человеке или предмете (he / she / it, Tom, my mum — но не I и не you), добавляем *-s*.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I / you / we / they",
     "{b:V}",
     "They {b:live} in Leeds.\nОни живут в Лидсе."
    ],
    [
     "he / she / it",
     "{b:V}{o:s}",
     "She {b:live}{o:s} in Leeds.\nОна живёт в Лидсе."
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
      "work{o:s}, read{o:s}"
     ],
     [
      "-ss, -sh, -ch, -x, -o\n+ {o:es}",
      "miss{o:es}, wash{o:es}, watch{o:es}, fix{o:es}, go{o:es}"
     ],
     [
      "согласная + y\ny → {o:ies}",
      "stud{o:ies} (study),\nfl{o:ies} (fly)"
     ],
     [
      "гласная + y\n+ {o:s}",
      "play{o:s}, enjoy{o:s}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My brother play the guitar.",
    "good": "My brother plays the guitar.",
    "why": "my brother — это he: нужен *-s*."
   },
   {
    "bad": "She watchs TV.",
    "good": "She watches TV.",
    "why": "После *-ch* — *-es*."
   },
   {
    "bad": "He studys hard.",
    "good": "He studies hard.",
    "why": "Согласная + y → *-ies*."
   }
  ],
  "remember": "Один (he, she, it, Tom, my dog) → глагол *с -s*. Несколько (they, my friends, Tom and Ann) → *без -s*.",
  "examples": [
   {
    "en": "My parents work in a hospital.",
    "ru": "Мои родители работают в больнице."
   },
   {
    "en": "My dad teaches maths at a local school.",
    "ru": "Мой папа преподаёт математику в местной школе."
   },
   {
    "en": "Our neighbour's baby cries every night.",
    "ru": "Ребёнок наших соседей плачет каждую ночь."
   },
   {
    "en": "Emma enjoys knitting and goes to a knitting club.",
    "ru": "Эмма любит вязать и ходит в кружок вязания."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "q": "My best friend ___ in a small village near Oxford.",
     "opts": [
      {
       "t": "lives",
       "ok": true,
       "why": "my best friend — один человек (he / she): *lives*."
      },
      {
       "t": "live",
       "why": "my best friend — один человек (he / she), нужен *-s*: lives."
      },
      {
       "t": "is live",
       "why": "*is* не нужен: в Present Simple просто глагол. My best friend *lives*."
      }
     ],
     "retry": {
      "q": "Our grandparents ___ in a cottage by the sea.",
      "opts": [
       {
        "t": "live",
        "ok": true,
        "why": "our grandparents — они (they): глагол без -s, *live*."
       },
       {
        "t": "lives",
        "why": "our grandparents — они (they): *-s* не нужен. Правильно: live."
       },
       {
        "t": "are live",
        "why": "*are* не нужен: в Present Simple просто глагол. Our grandparents *live*."
       }
      ]
     }
    },
    {
     "q": "Jake ___ his homework before dinner.",
     "opts": [
      {
       "t": "finishes",
       "ok": true,
       "why": "После *-sh* — *-es*: finish → finishes."
      },
      {
       "t": "finishs",
       "why": "После -sh пишем *-es*: finish*es*."
      },
      {
       "t": "finish",
       "why": "Jake — это he: нужно окончание. После -sh — *finishes*."
      }
     ],
     "retry": {
      "q": "My mum ___ the car on Sundays.",
      "opts": [
       {
        "t": "washes",
        "ok": true,
        "why": "После *-sh* — *-es*: wash → washes."
       },
       {
        "t": "washs",
        "why": "После -sh пишем *-es*: wash*es*."
       },
       {
        "t": "wash",
        "why": "my mum — это she: нужно окончание. После -sh — *washes*."
       }
      ]
     }
    },
    {
     "q": "The baby next door ___ at night.",
     "opts": [
      {
       "t": "cries",
       "ok": true,
       "why": "Согласная + y → *-ies*: cry → cries."
      },
      {
       "t": "crys",
       "why": "Перед y согласная (r) — y меняется: *cries*."
      },
      {
       "t": "cry",
       "why": "the baby — это it / he / she: нужно окончание — *cries*."
      }
     ],
     "retry": {
      "q": "Little Tommy ___ to bed at eight o'clock.",
      "opts": [
       {
        "t": "goes",
        "ok": true,
        "why": "После *-o* — *-es*: go → goes."
       },
       {
        "t": "gos",
        "why": "После -o пишем *-es*: go*es*."
       },
       {
        "t": "go",
        "why": "Tommy — это he: нужно окончание — *goes*."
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
   "hint": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "cols": [
      "+ s",
      "+ es",
      "y → ies"
     ],
     "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "Гласная + y → просто +s: *plays*."
      },
      {
       "t": "help",
       "c": 0,
       "why": "Обычный глагол: *helps*."
      },
      {
       "t": "enjoy",
       "c": 0,
       "why": "Гласная + y → просто +s: *enjoys*."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "После -ch → +es: *watches*."
      },
      {
       "t": "fix",
       "c": 1,
       "why": "После -x → +es: *fixes*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "После -o → +es: *goes*."
      },
      {
       "t": "study",
       "c": 2,
       "why": "Согласная + y → -ies: *studies*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "Согласная + y → -ies: *carries*."
      },
      {
       "t": "tidy",
       "c": 2,
       "why": "Согласная + y → -ies: *tidies*."
      }
     ],
     "retry": {
      "cols": [
       "+ s",
       "+ es",
       "y → ies"
      ],
      "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
      "cards": [
       {
        "t": "stay",
        "c": 0,
        "why": "Гласная + y → просто +s: *stays*."
       },
       {
        "t": "read",
        "c": 0,
        "why": "Обычный глагол: *reads*."
       },
       {
        "t": "buy",
        "c": 0,
        "why": "Гласная + y → просто +s: *buys*."
       },
       {
        "t": "kiss",
        "c": 1,
        "why": "После -ss → +es: *kisses*."
       },
       {
        "t": "push",
        "c": 1,
        "why": "После -sh → +es: *pushes*."
       },
       {
        "t": "do",
        "c": 1,
        "why": "После -o → +es: *does*."
       },
       {
        "t": "fly",
        "c": 2,
        "why": "Согласная + y → -ies: *flies*."
       },
       {
        "t": "worry",
        "c": 2,
        "why": "Согласная + y → -ies: *worries*."
       },
       {
        "t": "copy",
        "c": 2,
        "why": "Согласная + y → -ies: *copies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "q": "Emma ___ (tidy) her room every Saturday.",
     "answers": [
      "tidies"
     ],
     "why": "Emma — she; согласная + y → *tidies*.",
     "wrong": [
      {
       "a": [
        "tidys"
       ],
       "why": "Перед y согласная (d) — y меняется: *tidies*."
      },
      {
       "a": [
        "tidy"
       ],
       "why": "Emma — это she: нужно окончание — *tidies*."
      }
     ],
     "other": "Кто делает: один — с -s / -es / -ies, несколько — без окончания.",
     "retry": {
      "q": "My little brother ___ (cry) when he's tired.",
      "answers": [
       "cries"
      ],
      "why": "brother — he; согласная + y → *cries*.",
      "wrong": [
       {
        "a": [
         "crys"
        ],
        "why": "Перед y согласная (r) — y меняется: *cries*."
       },
       {
        "a": [
         "cry"
        ],
        "why": "my little brother — это he: нужно окончание — *cries*."
       }
      ],
      "other": "Кто делает: один — с -s / -es / -ies, несколько — без окончания."
     }
    },
    {
     "q": "Dad ___ (fix) our bikes when they break.",
     "answers": [
      "fixes"
     ],
     "why": "Dad — he; после -x → *fixes*.",
     "wrong": [
      {
       "a": [
        "fixs"
       ],
       "why": "После -x пишем *-es*: fixes."
      },
      {
       "a": [
        "fix"
       ],
       "why": "Dad — это he: нужно окончание — *fixes*."
      }
     ],
     "other": "Кто делает: один — с -s / -es / -ies, несколько — без окончания.",
     "retry": {
      "q": "Sam ___ (catch) the bus at half past seven.",
      "answers": [
       "catches"
      ],
      "why": "Sam — he; после -ch → *catches*.",
      "wrong": [
       {
        "a": [
         "catchs"
        ],
        "why": "После -ch пишем *-es*: catches."
       },
       {
        "a": [
         "catch"
        ],
        "why": "Sam — это he: нужно окончание — *catches*."
       }
      ],
      "other": "Кто делает: один — с -s / -es / -ies, несколько — без окончания."
     }
    },
    {
     "q": "My cousins ___ (play) tennis at the weekend.",
     "answers": [
      "play"
     ],
     "why": "my cousins — они (they): без окончания, *play*.",
     "wrong": [
      {
       "a": [
        "plays"
       ],
       "why": "my cousins — несколько человек (they): -s не нужен."
      },
      {
       "a": [
        "plaies",
        "playes"
       ],
       "why": "my cousins — they: окончание не нужно вообще. Правильно: *play*."
      }
     ],
     "other": "Кто делает: один — с -s / -es / -ies, несколько — без окончания.",
     "retry": {
      "q": "Kate and Ben ___ (enjoy) going to the cinema.",
      "answers": [
       "enjoy"
      ],
      "why": "Kate and Ben — они (they): без окончания, *enjoy*.",
      "wrong": [
       {
        "a": [
         "enjoys"
        ],
        "why": "Kate and Ben — двое (they): -s не нужен."
       },
       {
        "a": [
         "enjoies",
         "enjoyes"
        ],
        "why": "Kate and Ben — they: окончание не нужно вообще. Правильно: *enjoy*."
       }
      ],
      "other": "Кто делает: один — с -s / -es / -ies, несколько — без окончания."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Проверь и написание: Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "task": "Нажми на все глаголы с ошибкой (не хватает окончания или оно написано неправильно).",
     "text": "My sister Amy is fifteen. She go to school by bus. Her friends walk, but Amy hates walking. In the evening she watchs TV and her brothers play computer games. She studys a lot too.",
     "ok": [
      6,
      22,
      31
     ],
     "notes": {
      "6": "Ошибка: she → *goes* (после -o → -es).",
      "22": "Ошибка: после -ch → *watches*.",
      "31": "Ошибка: согласная + y → *studies*.",
      "13": "Верно: her friends — они (they), без -s.",
      "16": "Верно: Amy — she, *hates*.",
      "27": "Верно: her brothers — они (they), без -s."
     },
     "why": "she / Amy → goes, hates, watches, studies; friends / brothers → walk, play.",
     "retry": {
      "task": "Нажми на все глаголы с ошибкой (не хватает окончания или оно написано неправильно).",
      "text": "My grandad lives in a small village. He get up very early. His dogs follow him everywhere. He fixs old clocks and sells them. On Sundays he visit us.",
      "ok": [
       8,
       18,
       27
      ],
      "notes": {
       "8": "Ошибка: he → *gets*.",
       "18": "Ошибка: после -x → *fixes*.",
       "27": "Ошибка: he → *visits*.",
       "2": "Верно: my grandad — he, *lives*.",
       "14": "Верно: his dogs — они (they), без -s.",
       "22": "Верно: he → *sells*."
      },
      "why": "he / my grandad → lives, gets, fixes, sells, visits; his dogs → follow."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини глагол и форму",
   "say": "Слева — глагол, справа — как он пишется с he / she / it.",
   "hint": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "pairs": [
      {
       "l": "watch",
       "r": "watches",
       "why": "После -ch → +es."
      },
      {
       "l": "fly",
       "r": "flies",
       "why": "Согласная + y → -ies."
      },
      {
       "l": "play",
       "r": "plays",
       "why": "Гласная + y → просто +s."
      },
      {
       "l": "go",
       "r": "goes",
       "why": "После -o → +es."
      },
      {
       "l": "miss",
       "r": "misses",
       "why": "После -ss → +es."
      },
      {
       "l": "write",
       "r": "writes",
       "why": "Обычный глагол → +s."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "brush",
        "r": "brushes",
        "why": "После -sh → +es."
       },
       {
        "l": "try",
        "r": "tries",
        "why": "Согласная + y → -ies."
       },
       {
        "l": "buy",
        "r": "buys",
        "why": "Гласная + y → просто +s."
       },
       {
        "l": "do",
        "r": "does",
        "why": "После -o → +es."
       },
       {
        "l": "relax",
        "r": "relaxes",
        "why": "После -x → +es."
       },
       {
        "l": "swim",
        "r": "swims",
        "why": "Обычный глагол → +s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "s": "My dad work in a bank in the city centre.",
     "bad": 2,
     "fix": [
      "works"
     ],
     "why": "my dad — he: *works*.",
     "wrong": [
      {
       "a": [
        "workes"
       ],
       "why": "После k — просто *+s*: works."
      }
     ],
     "pick": {
      "1": "my dad — всё верно, ошибка в глаголе."
     },
     "retry": {
      "s": "Our teacher speak three languages.",
      "bad": 2,
      "fix": [
       "speaks"
      ],
      "why": "our teacher — he / she: *speaks*.",
      "wrong": [
       {
        "a": [
         "speakes"
        ],
        "why": "После k — просто *+s*: speaks."
       }
      ],
      "pick": {
       "1": "our teacher — всё верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "Jenny always carrys her phone in her bag.",
     "bad": 2,
     "fix": [
      "carries"
     ],
     "why": "Согласная + y → *-ies*: carries.",
     "wrong": [
      {
       "a": [
        "carry"
       ],
       "why": "Jenny — she: нужно окончание — *carries*."
      },
      {
       "a": [
        "carryes"
       ],
       "why": "Согласная + y → y меняется на i: *carries*."
      }
     ],
     "pick": {
      "1": "always стоит правильно — перед глаголом."
     },
     "retry": {
      "s": "Paul relaxs by listening to music.",
      "bad": 1,
      "fix": [
       "relaxes"
      ],
      "why": "После -x → *-es*: relaxes.",
      "wrong": [
       {
        "a": [
         "relax"
        ],
        "why": "Paul — he: нужно окончание — *relaxes*."
       }
      ],
      "pick": {
       "3": "listening здесь верно: by + -ing."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейный альбом",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси показывает Марку семейные фотографии.",
     "lines": [
      {
       "who": 0,
       "t": "This is my brother Josh. He ___ in London now.",
       "opts": [
        {
         "t": "lives",
         "ok": true,
         "why": "he — с -s: *lives*."
        },
        {
         "t": "live",
         "why": "he — нужен *-s*: lives."
        },
        {
         "t": "is live",
         "why": "*is* не нужен: в Present Simple просто глагол. He *lives*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! What does he do?"
      },
      {
       "who": 0,
       "t": "He's a chef. He ___ at a big hotel.",
       "opts": [
        {
         "t": "works",
         "ok": true,
         "why": "he — с -s: *works*."
        },
        {
         "t": "work",
         "why": "he — нужен *-s*: works."
        },
        {
         "t": "workes",
         "why": "После k — просто *+s*: works."
        }
       ]
      },
      {
       "who": 1,
       "t": "And who are these two?"
      },
      {
       "who": 0,
       "t": "My twin cousins. They ___ basketball for their school team.",
       "opts": [
        {
         "t": "play",
         "ok": true,
         "why": "they — без -s: *play*."
        },
        {
         "t": "plays",
         "why": "they — -s не нужен: play."
        },
        {
         "t": "plaies",
         "why": "they — окончание не нужно вообще: *play*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the little girl?"
      },
      {
       "who": 0,
       "t": "That's Molly, she's three. She ___ when she sees a dog!",
       "opts": [
        {
         "t": "cries",
         "ok": true,
         "why": "Согласная + y → -ies: *cries*."
        },
        {
         "t": "crys",
         "why": "Перед y согласная — y меняется: *cries*."
        },
        {
         "t": "cry",
         "why": "she — нужно окончание: *cries*."
        }
       ]
      }
     ],
     "why": "he / she → lives, works, cries; they → play.",
     "retry": {
      "names": [
       "Ella",
       "Nick"
      ],
      "scene": "Элла рассказывает Нику о своей лучшей подруге.",
      "lines": [
       {
        "who": 0,
        "t": "My best friend Sophie is really cool. She ___ the drums!",
        "opts": [
         {
          "t": "plays",
          "ok": true,
          "why": "Гласная + y → +s: *plays*."
         },
         {
          "t": "play",
          "why": "Sophie — she: нужен *-s*: plays."
         },
         {
          "t": "plaies",
          "why": "Перед y гласная (a) — y не меняется: *plays*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! Is she in a band?"
       },
       {
        "who": 0,
        "t": "Yes, and she ___ songs for the band too.",
        "opts": [
         {
          "t": "writes",
          "ok": true,
          "why": "she — с -s: *writes*."
         },
         {
          "t": "write",
          "why": "she — нужен *-s*: writes."
         },
         {
          "t": "is write",
          "why": "*is* не нужен: в Present Simple просто глагол. She *writes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Do you see her a lot?"
       },
       {
        "who": 0,
        "t": "Every day. We ___ to school together.",
        "opts": [
         {
          "t": "go",
          "ok": true,
          "why": "we — без окончания: *go*."
         },
         {
          "t": "goes",
          "why": "we — окончание не нужно: go."
         },
         {
          "t": "gos",
          "why": "we — окончание не нужно вообще: *go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What's she like?"
       },
       {
        "who": 0,
        "t": "She's very kind. She ___ me maths — she's brilliant at it!",
        "opts": [
         {
          "t": "teaches",
          "ok": true,
          "why": "После -ch → +es: *teaches*."
         },
         {
          "t": "teachs",
          "why": "После -ch пишем *-es*: teaches."
         },
         {
          "t": "teach",
          "why": "she — нужно окончание: *teaches*."
         }
        ]
       }
      ],
      "why": "she → plays, writes, teaches; we → go."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "q": "Четыре формы написаны правильно, одна — с ошибкой. Найди её.",
     "cards": [
      {
       "t": "teaches",
       "why": "Верно: после -ch → +es."
      },
      {
       "t": "flies",
       "why": "Верно: согласная + y → -ies."
      },
      {
       "t": "enjoys",
       "why": "Верно: гласная + y → +s."
      },
      {
       "t": "misses",
       "why": "Верно: после -ss → +es."
      },
      {
       "t": "studys",
       "ok": true,
       "why": "Ошибка: согласная + y → -ies, правильно *studies*."
      }
     ],
     "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
     "retry": {
      "q": "Четыре формы написаны правильно, одна — с ошибкой. Найди её.",
      "cards": [
       {
        "t": "goes",
        "why": "Верно: после -o → +es."
       },
       {
        "t": "carries",
        "why": "Верно: согласная + y → -ies."
       },
       {
        "t": "buys",
        "why": "Верно: гласная + y → +s."
       },
       {
        "t": "mixs",
        "ok": true,
        "why": "Ошибка: после -x → +es, правильно *mixes*."
       },
       {
        "t": "pushes",
        "why": "Верно: после -sh → +es."
       }
      ],
      "why": "Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Перепиши предложение про другого человека — начни так, как указано.",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "src": "I wash the dishes after dinner.",
     "task": "Начни так: My brother …",
     "answers": [
      "My brother washes the dishes after dinner."
     ],
     "why": "my brother — he; после -sh → *washes*.",
     "wrong": [
      {
       "a": [
        "My brother wash the dishes after dinner."
       ],
       "why": "my brother — he: нужно окончание — *washes*."
      },
      {
       "a": [
        "My brother washs the dishes after dinner."
       ],
       "why": "После -sh пишем *-es*: washes."
      }
     ],
     "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание.",
     "retry": {
      "src": "I study English at a language school.",
      "task": "Начни так: My sister …",
      "answers": [
       "My sister studies English at a language school."
      ],
      "why": "my sister — she; согласная + y → *studies*.",
      "wrong": [
       {
        "a": [
         "My sister study English at a language school."
        ],
        "why": "my sister — she: нужно окончание — *studies*."
       },
       {
        "a": [
         "My sister studys English at a language school."
        ],
        "why": "Согласная + y → *-ies*: studies."
       }
      ],
      "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание."
     }
    },
    {
     "src": "My friends go to the gym on Fridays.",
     "task": "Начни так: My friend …",
     "answers": [
      "My friend goes to the gym on Fridays."
     ],
     "why": "my friend — один человек; после -o → *goes*.",
     "wrong": [
      {
       "a": [
        "My friend go to the gym on Fridays."
       ],
       "why": "my friend — один человек: нужно окончание — *goes*."
      },
      {
       "a": [
        "My friend gos to the gym on Fridays."
       ],
       "why": "После -o пишем *-es*: goes."
      }
     ],
     "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание.",
     "retry": {
      "src": "We watch films at the weekend.",
      "task": "Начни так: Dad …",
      "answers": [
       "Dad watches films at the weekend."
      ],
      "why": "Dad — he; после -ch → *watches*.",
      "wrong": [
       {
        "a": [
         "Dad watch films at the weekend."
        ],
        "why": "Dad — he: нужно окончание — *watches*."
       },
       {
        "a": [
         "Dad watchs films at the weekend."
        ],
        "why": "После -ch пишем *-es*: watches."
       }
      ],
      "other": "Один человек — глагол с окончанием, несколько — без. Проверь написание."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь глагол в каждом предложении.",
   "hint": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s. Обычно *+s*. После -ss, -sh, -ch, -x, -o — *+es*. Согласная + y → *-ies*; гласная + y → *+s*.",
   "items": [
    {
     "q": "Глагол написан правильно?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My mum teaches music.",
       "ok": true,
       "why": "my mum — she, после -ch → *teaches*. Верно.",
       "brief": "teaches — верно."
      },
      {
       "s": "Our cat sleeps on my bed.",
       "ok": true,
       "why": "our cat — it: *sleeps*. Верно.",
       "brief": "sleeps — верно."
      },
      {
       "s": "Tom and Jerry lives next door.",
       "ok": false,
       "why": "Tom and Jerry — двое (they): *live* без -s.",
       "brief": "Нужно: live."
      },
      {
       "s": "The bus stops outside my house.",
       "ok": true,
       "why": "the bus — it: *stops*. Верно.",
       "brief": "stops — верно."
      },
      {
       "s": "My brother never tidys his room.",
       "ok": false,
       "why": "Согласная + y → -ies: *tidies*.",
       "brief": "Нужно: tidies."
      },
      {
       "s": "She goes to bed at ten.",
       "ok": true,
       "why": "she, после -o → *goes*. Верно.",
       "brief": "goes — верно."
      }
     ],
     "why": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s.",
     "retry": {
      "q": "Глагол написан правильно?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My uncle fixes cars.",
        "ok": true,
        "why": "my uncle — he, после -x → *fixes*. Верно.",
        "brief": "fixes — верно."
       },
       {
        "s": "Jack and I walks to school.",
        "ok": false,
        "why": "Jack and I — это we: *walk* без -s.",
        "brief": "Нужно: walk."
       },
       {
        "s": "The baby cries a lot.",
        "ok": true,
        "why": "согласная + y → *cries*. Верно.",
        "brief": "cries — верно."
       },
       {
        "s": "My best friend buys me a present every birthday.",
        "ok": true,
        "why": "гласная + y → просто +s: *buys*. Верно.",
        "brief": "buys — верно."
       },
       {
        "s": "Our teacher always finishs on time.",
        "ok": false,
        "why": "После -sh → -es: *finishes*.",
        "brief": "Нужно: finishes."
       },
       {
        "s": "My grandparents enjoy gardening.",
        "ok": true,
        "why": "my grandparents — they: *enjoy* без -s. Верно.",
        "brief": "enjoy — верно."
       }
      ],
      "why": "he / she / it, а также Tom, my mum, our dog — глагол с -s. I / you / we / they, Tom and Ann — без -s."
     }
    }
   ]
  }
 ]
};
