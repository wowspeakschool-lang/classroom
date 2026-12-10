/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-simple-form",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Present Simple",
 "title": "Present Simple: I live — he lives, watches, studies, says",
 "memo": {
  "rule": "*Present Simple* — «как обычно, как всегда». После *I, you, we, they* глагол такой же, как в словаре, а после *he, she, it* к нему добавляется окончание {o:-s}.",
  "table": {
   "head": [
    "",
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "I, you\nwe, they",
     "как в словаре",
     "They *live* next door.\nОни живут по соседству."
    ],
    [
     "{b:he, she, it}\nTom, my mum",
     "+ {o:-s}",
     "She *live{o:s}* next door.\nОна живёт по соседству."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как пишется окончание",
    "head": [
     "Глагол кончается на",
     "Добавляем",
     "Пример"
    ],
    "rows": [
     [
      "почти все глаголы",
      "{o:-s}",
      "walk{o:s}, meet{o:s}"
     ],
     [
      "*-ss, -sh, -ch,\n-x, -o*",
      "{o:-es}",
      "pass{o:es}, push{o:es}\nwatch{o:es}, fix{o:es}\ngo{o:es}, do{o:es}"
     ],
     [
      "*согласная + y*",
      "y → {o:ies}",
      "stud{o:ies}, fl{o:ies}"
     ],
     [
      "*гласная + y*\n(ay, oy)",
      "{o:-s}",
      "say{o:s}, play{o:s}\nenjoy{o:s}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He watchs TV every evening.",
    "good": "He watches TV every evening.",
    "why": "После *-ch* пишем *-es*: watch{o:es}."
   },
   {
    "bad": "My sister studys French.",
    "good": "My sister studies French.",
    "why": "Согласная + y → *-ies*: stud{o:ies}."
   },
   {
    "bad": "My parents works in a bank.",
    "good": "My parents work in a bank.",
    "why": "*parents* — это «они», окончания -s нет."
   }
  ],
  "remember": "{o:-s} — только когда речь об *одном*: he, she, it, Tom, my best friend. Про многих (they, my friends) — без -s.",
  "note": "Особый глагол: have → {p:has} (She *has* two brothers).",
  "examples": [
   {
    "en": "My best friend lives next door.",
    "ru": "Мой лучший друг живёт по соседству."
   },
   {
    "en": "She watches films with her family on Fridays.",
    "ru": "По пятницам она смотрит фильмы с семьёй."
   },
   {
    "en": "Ben always says hello to his neighbours.",
    "ru": "Бен всегда здоровается с соседями."
   },
   {
    "en": "My cousin studies in London.",
    "ru": "Мой двоюродный брат учится в Лондоне."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-s, -es или -ies?",
   "say": "Какое окончание получит глагол после he / she / it? Разложи по столбикам.",
   "hint": "Смотри на конец глагола: -ss, -sh, -ch, -x, -o → *-es*; согласная + y → *-ies*; гласная + y (ay, oy) → просто *-s*; остальные → *-s*.",
   "items": [
    {
     "cols": [
      "+ s",
      "+ es",
      "y → ies"
     ],
     "cards": [
      {
       "t": "walk",
       "c": 0,
       "why": "walk → walk*s*: обычный глагол, просто -s."
      },
      {
       "t": "say",
       "c": 0,
       "why": "say → say*s*: перед y гласная a, поэтому просто -s."
      },
      {
       "t": "play",
       "c": 0,
       "why": "play → play*s*: перед y гласная a, поэтому просто -s."
      },
      {
       "t": "watch",
       "c": 1,
       "why": "watch → watch*es*: на конце -ch, нужен -es."
      },
      {
       "t": "fix",
       "c": 1,
       "why": "fix → fix*es*: на конце -x, нужен -es."
      },
      {
       "t": "go",
       "c": 1,
       "why": "go → go*es*: на конце -o, нужен -es."
      },
      {
       "t": "study",
       "c": 2,
       "why": "study → stud*ies*: перед y согласная d, поэтому y → ies."
      },
      {
       "t": "fly",
       "c": 2,
       "why": "fly → fl*ies*: перед y согласная l, поэтому y → ies."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "carry → carr*ies*: перед y согласная r, поэтому y → ies."
      }
     ],
     "why": "-ss, -sh, -ch, -x, -o → -es; согласная + y → -ies; гласная + y и все остальные → -s.",
     "retry": {
      "cols": [
       "+ s",
       "+ es",
       "y → ies"
      ],
      "cards": [
       {
        "t": "meet",
        "c": 0,
        "why": "meet → meet*s*: обычный глагол, просто -s."
       },
       {
        "t": "stay",
        "c": 0,
        "why": "stay → stay*s*: перед y гласная a, поэтому просто -s."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "enjoy → enjoy*s*: перед y гласная o, поэтому просто -s."
       },
       {
        "t": "push",
        "c": 1,
        "why": "push → push*es*: на конце -sh, нужен -es."
       },
       {
        "t": "pass",
        "c": 1,
        "why": "pass → pass*es*: на конце -ss, нужен -es."
       },
       {
        "t": "do",
        "c": 1,
        "why": "do → do*es*: на конце -o, нужен -es."
       },
       {
        "t": "try",
        "c": 2,
        "why": "try → tr*ies*: перед y согласная r, поэтому y → ies."
       },
       {
        "t": "worry",
        "c": 2,
        "why": "worry → worr*ies*: перед y согласная r, поэтому y → ies."
       }
      ],
      "why": "-ss, -sh, -ch, -x, -o → -es; согласная + y → -ies; гласная + y и все остальные → -s."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "С -s или без?",
   "hint": "*-s* — только когда речь об одном: he, she, it, Tom, my mum. После I, you, we, they (и «много»: my friends) — глагол без -s.",
   "items": [
    {
     "q": "My best friend Kate ___ next door.",
     "opts": [
      {
       "t": "lives",
       "ok": true,
       "why": "Kate — одна, «она» (she), поэтому глагол с -s: *lives*."
      },
      {
       "t": "live",
       "why": "Kate — «она» (she), а после she нужно окончание -s: *lives*."
      },
      {
       "t": "is live",
       "why": "*am / is / are* здесь не нужны: в Present Simple глагол стоит сам, без is. Правильно: Kate *lives*."
      }
     ],
     "retry": {
      "q": "Our neighbour Mr Brown ___ to work by bike.",
      "opts": [
       {
        "t": "rides",
        "ok": true,
        "why": "Mr Brown — один, «он» (he), поэтому глагол с -s: *rides*."
       },
       {
        "t": "ride",
        "why": "Mr Brown — «он» (he), а после he нужно окончание -s: *rides*."
       },
       {
        "t": "is ride",
        "why": "*am / is / are* здесь не нужны: в Present Simple глагол стоит сам, без is. Правильно: Mr Brown *rides*."
       }
      ]
     }
    },
    {
     "q": "Kate and her brother ___ to the same school.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "Kate and her brother — их двое, «они» (they): глагол без -s — *go*."
      },
      {
       "t": "goes",
       "why": "-es нужен, только когда речь об одном. Kate and her brother — «они»: *go*."
      },
      {
       "t": "are go",
       "why": "*am / is / are* здесь не нужны: в Present Simple глагол стоит сам, без are. Правильно: Kate and her brother *go*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ us every Sunday.",
      "opts": [
       {
        "t": "visit",
        "ok": true,
        "why": "grandparents — «они» (they): глагол без -s — *visit*."
       },
       {
        "t": "visits",
        "why": "-s нужен, только когда речь об одном. grandparents — «они»: *visit*."
       },
       {
        "t": "are visit",
        "why": "*am / is / are* здесь не нужны: в Present Simple глагол стоит сам, без are. Правильно: My grandparents *visit* us."
       }
      ]
     }
    },
    {
     "q": "I ___ with my friends online after school.",
     "opts": [
      {
       "t": "chat",
       "ok": true,
       "why": "После *I* глагол как в словаре: *chat*."
      },
      {
       "t": "chats",
       "why": "Окончание -s бывает только после he, she, it. После I — *chat*."
      },
      {
       "t": "am chat",
       "why": "*am / is / are* здесь не нужны: в Present Simple глагол стоит сам, без am. Правильно: I *chat*."
      }
     ],
     "retry": {
      "q": "We ___ our friends in the park on Saturdays.",
      "opts": [
       {
        "t": "meet",
        "ok": true,
        "why": "После *we* глагол как в словаре: *meet*."
       },
       {
        "t": "meets",
        "why": "Окончание -s бывает только после he, she, it. После we — *meet*."
       },
       {
        "t": "are meet",
        "why": "*am / is / are* здесь не нужны: в Present Simple глагол стоит сам, без are. Правильно: We *meet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы с окончанием",
   "hint": "Окончание -s / -es / -ies получает *глагол* после he, she, it. Но -s бывает и у существительных во множественном числе (friends — друзья) — это не то.",
   "items": [
    {
     "task": "Нажми на все глаголы с окончанием -s, -es или -ies.",
     "text": "My cousin Mark lives in Manchester. He plays the guitar and studies music. His friends often come round and they watch films together. Mark always says hello to the neighbours.",
     "ok": [
      3,
      7,
      11,
      25
     ],
     "why": "Глаголы с окончанием: lives, plays, studies, says — все про Марка (he). А friends, films, neighbours — существительные во множественном числе, это не глаголы.",
     "notes": {
      "14": "*friends* — «друзья», существительное, а не глагол. Глагол здесь — come, и он без -s: friends — «они».",
      "21": "*films* — «фильмы», существительное. Глагол здесь — watch, и он без -s: they watch.",
      "29": "*neighbours* — «соседи», существительное, а не глагол.",
      "24": "*always* — «всегда», это не глагол. Глагол — says.",
      "16": "*come* — глагол, но без окончания: his friends — «они».",
      "20": "*watch* — глагол, но без окончания: they watch."
     },
     "retry": {
      "task": "Нажми на все глаголы с окончанием -s, -es или -ies.",
      "text": "Our neighbour Emma works at a café. She washes the cups, fixes the coffee machine and chats with the customers. Her parents sometimes help her at weekends.",
      "ok": [
       3,
       8,
       11,
       16
      ],
      "why": "Глаголы с окончанием: works, washes, fixes, chats — все про Эмму (she). А cups, customers, parents, weekends — существительные во множественном числе.",
      "notes": {
       "10": "*cups* — «чашки», существительное, а не глагол.",
       "19": "*customers* — «посетители», существительное, а не глагол.",
       "21": "*parents* — «родители», существительное. Глагол здесь — help, и он без -s: parents — «они».",
       "26": "*weekends* — «выходные», существительное, а не глагол.",
       "22": "*sometimes* — «иногда», это не глагол.",
       "23": "*help* — глагол, но без окончания: her parents — «они»."
      }
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с he / she / it",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Смотри на конец глагола: -ss, -sh, -ch, -x, -o → *-es*; согласная + y → *-ies*; гласная + y (ay, oy) → просто *-s*; остальные → *-s*.",
   "items": [
    {
     "q": "Lucy ___ (watch) TV every evening.",
     "answers": [
      "watches"
     ],
     "why": "Lucy — «она»; watch кончается на -ch → *watches*.",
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
       "why": "Lucy — «она», нужно окончание: *watches*."
      }
     ],
     "retry": {
      "q": "My dad ___ (wash) the car on Sundays.",
      "answers": [
       "washes"
      ],
      "why": "My dad — «он»; wash кончается на -sh → *washes*.",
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
        "why": "My dad — «он», нужно окончание: *washes*."
       }
      ]
     }
    },
    {
     "q": "My little brother ___ (try) to help everyone.",
     "answers": [
      "tries"
     ],
     "why": "try: перед y согласная r → y меняем на ies: *tries*.",
     "wrong": [
      {
       "a": [
        "trys",
        "tryes"
       ],
       "why": "Перед y согласная r, поэтому y → ies: *tries*."
      },
      {
       "a": [
        "try"
       ],
       "why": "My little brother — «он», нужно окончание: *tries*."
      }
     ],
     "retry": {
      "q": "Our cat ___ (carry) its toys around the house.",
      "answers": [
       "carries"
      ],
      "why": "carry: перед y согласная r → y меняем на ies: *carries*.",
      "wrong": [
       {
        "a": [
         "carrys",
         "carryes"
        ],
        "why": "Перед y согласная r, поэтому y → ies: *carries*."
       },
       {
        "a": [
         "carry"
        ],
        "why": "Our cat — «оно» (it), нужно окончание: *carries*."
       }
      ]
     }
    },
    {
     "q": "Sam always ___ (say) hello to his classmates.",
     "answers": [
      "says"
     ],
     "why": "say: перед y гласная a → просто -s: *says*.",
     "wrong": [
      {
       "a": [
        "saies",
        "sayes"
       ],
       "why": "Перед y гласная a — y не меняем, просто -s: *says*."
      },
      {
       "a": [
        "say"
       ],
       "why": "Sam — «он», нужно окончание: *says*."
      }
     ],
     "retry": {
      "q": "Emma ___ (enjoy) parties with her friends.",
      "answers": [
       "enjoys"
      ],
      "why": "enjoy: перед y гласная o → просто -s: *enjoys*.",
      "wrong": [
       {
        "a": [
         "enjoies",
         "enjoyes"
        ],
        "why": "Перед y гласная o — y не меняем, просто -s: *enjoys*."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "Emma — «она», нужно окончание: *enjoys*."
       }
      ]
     }
    },
    {
     "q": "My mum ___ (do) yoga every morning.",
     "answers": [
      "does"
     ],
     "why": "do кончается на -o → *does*.",
     "wrong": [
      {
       "a": [
        "dos"
       ],
       "why": "После -o пишем *-es*: does."
      },
      {
       "a": [
        "do"
       ],
       "why": "My mum — «она», нужно окончание: *does*."
      }
     ],
     "retry": {
      "q": "Jack ___ (go) to bed at ten.",
      "answers": [
       "goes"
      ],
      "why": "go кончается на -o → *goes*.",
      "wrong": [
       {
        "a": [
         "gos"
        ],
        "why": "После -o пишем *-es*: goes."
       },
       {
        "a": [
         "go"
        ],
        "why": "Jack — «он», нужно окончание: *goes*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый сосед",
   "hint": "*-s* — только когда речь об одном: he, she, it, Tom, my mum. После I, you, we, they (и «много»: my friends) — глагол без -s. Не забудь про написание: согласная + y → -ies, гласная + y → просто -s.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт рассказывает Бену о новом соседе.",
     "lines": [
      {
       "who": 0,
       "t": "We've got a new neighbour. His name's Leo."
      },
      {
       "who": 1,
       "t": "What's he like?"
      },
      {
       "who": 0,
       "t": "He's really friendly. He ___ hello to everyone in our street.",
       "opts": [
        {
         "t": "says",
         "ok": true,
         "why": "Leo — «он», say + s = *says* (перед y гласная, поэтому просто -s)."
        },
        {
         "t": "say",
         "why": "Leo — «он», нужно окончание -s: *says*."
        },
        {
         "t": "saies",
         "why": "Перед y гласная a — y не меняем: *says*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Does he go to our school?"
      },
      {
       "who": 0,
       "t": "No, he ___ at a school near the park.",
       "opts": [
        {
         "t": "studies",
         "ok": true,
         "why": "he — нужно окончание; перед y согласная d → *studies*."
        },
        {
         "t": "studys",
         "why": "Перед y согласная d, поэтому y → ies: *studies*."
        },
        {
         "t": "study",
         "why": "he — «он», нужно окончание: *studies*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What does he do after school?"
      },
      {
       "who": 0,
       "t": "He ___ football with his brothers.",
       "opts": [
        {
         "t": "plays",
         "ok": true,
         "why": "he — нужно окончание; перед y гласная a → просто -s: *plays*."
        },
        {
         "t": "plaies",
         "why": "Перед y гласная a — y не меняем: *plays*."
        },
        {
         "t": "play",
         "why": "he — «он», нужно окончание: *plays*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! My friends and I ___ football in the park on Saturdays. Let's invite him!",
       "opts": [
        {
         "t": "play",
         "ok": true,
         "why": "My friends and I — это «мы» (we): глагол без -s — *play*."
        },
        {
         "t": "plays",
         "why": "-s нужен только об одном. My friends and I — «мы»: *play*."
        }
       ]
      }
     ],
     "why": "Про Лео (he) — says, studies, plays. Про «мы» (my friends and I) — play, без -s.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Мия рассказывает Сэму о новой однокласснице.",
      "lines": [
       {
        "who": 0,
        "t": "There's a new girl in our class. Her name's Anna."
       },
       {
        "who": 1,
        "t": "What's she like?"
       },
       {
        "who": 0,
        "t": "She's very sociable. She ___ with everyone at break.",
        "opts": [
         {
          "t": "chats",
          "ok": true,
          "why": "Anna — «она», chat + s = *chats*."
         },
         {
          "t": "chat",
          "why": "Anna — «она», нужно окончание -s: *chats*."
         },
         {
          "t": "chates",
          "why": "chat кончается на -t, а не на -ch: просто -s, *chats*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Where does she live?"
       },
       {
        "who": 0,
        "t": "She ___ with her aunt near the river.",
        "opts": [
         {
          "t": "lives",
          "ok": true,
          "why": "she — нужно окончание: *lives*."
         },
         {
          "t": "live",
          "why": "she — «она», нужно окончание: *lives*."
         },
         {
          "t": "is live",
          "why": "am / is / are здесь не нужны: She *lives*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What does she like doing?"
       },
       {
        "who": 0,
        "t": "She ___ photos of birds. She's really good at it!",
        "opts": [
         {
          "t": "takes",
          "ok": true,
          "why": "she — нужно окончание: *takes*."
         },
         {
          "t": "take",
          "why": "she — «она», нужно окончание: *takes*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My sister and I ___ birds too! Let's talk to her tomorrow.",
        "opts": [
         {
          "t": "love",
          "ok": true,
          "why": "My sister and I — это «мы» (we): глагол без -s — *love*."
         },
         {
          "t": "loves",
          "why": "-s нужен только об одном. My sister and I — «мы»: *love*."
         }
        ]
       }
      ],
      "why": "Про Анну (she) — chats, lives, takes. Про «мы» (my sister and I) — love, без -s."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи про другого",
   "say": "Остальные слова не меняются.",
   "hint": "Вместо I / we / they теперь один человек — к глаголу добавь окончание. Смотри на конец глагола: -ss, -sh, -ch, -x, -o → *-es*; согласная + y → *-ies*; гласная + y (ay, oy) → просто *-s*; остальные → *-s*.",
   "items": [
    {
     "src": "We get up at seven. (Sam)",
     "task": "Перепиши предложение про человека из скобок.",
     "answers": [
      "Sam gets up at seven."
     ],
     "why": "Sam — «он»: get → *gets*.",
     "wrong": [
      {
       "a": [
        "Sam get up at seven."
       ],
       "why": "Sam — «он», нужно окончание: Sam *gets* up."
      },
      {
       "a": [
        "Sam is get up at seven."
       ],
       "why": "is здесь не нужен: Sam *gets* up."
      }
     ],
     "retry": {
      "src": "They walk to school. (Lucy)",
      "task": "Перепиши предложение про человека из скобок.",
      "answers": [
       "Lucy walks to school."
      ],
      "why": "Lucy — «она»: walk → *walks*.",
      "wrong": [
       {
        "a": [
         "Lucy walk to school."
        ],
        "why": "Lucy — «она», нужно окончание: Lucy *walks*."
       },
       {
        "a": [
         "Lucy is walk to school."
        ],
        "why": "is здесь не нужен: Lucy *walks*."
       }
      ]
     }
    },
    {
     "src": "I watch a lot of cartoons. (My little sister)",
     "task": "Перепиши предложение про человека из скобок.",
     "answers": [
      "My little sister watches a lot of cartoons."
     ],
     "why": "sister — «она»; watch кончается на -ch → *watches*.",
     "wrong": [
      {
       "a": [
        "My little sister watchs a lot of cartoons."
       ],
       "why": "После -ch пишем *-es*: watches."
      },
      {
       "a": [
        "My little sister watch a lot of cartoons."
       ],
       "why": "sister — «она», нужно окончание: *watches*."
      }
     ],
     "retry": {
      "src": "We wash the dishes after dinner. (Dad)",
      "task": "Перепиши предложение про человека из скобок.",
      "answers": [
       "Dad washes the dishes after dinner."
      ],
      "why": "Dad — «он»; wash кончается на -sh → *washes*.",
      "wrong": [
       {
        "a": [
         "Dad washs the dishes after dinner."
        ],
        "why": "После -sh пишем *-es*: washes."
       },
       {
        "a": [
         "Dad wash the dishes after dinner."
        ],
        "why": "Dad — «он», нужно окончание: *washes*."
       }
      ]
     }
    },
    {
     "src": "My friends worry about tests. (Ben)",
     "task": "Перепиши предложение про человека из скобок.",
     "answers": [
      "Ben worries about tests."
     ],
     "why": "Ben — «он»; перед y согласная r → *worries*.",
     "wrong": [
      {
       "a": [
        "Ben worrys about tests.",
        "Ben worryes about tests."
       ],
       "why": "Перед y согласная r, поэтому y → ies: *worries*."
      },
      {
       "a": [
        "Ben worry about tests."
       ],
       "why": "Ben — «он», нужно окончание: *worries*."
      }
     ],
     "retry": {
      "src": "You study a lot. (Emma)",
      "task": "Перепиши предложение про человека из скобок.",
      "answers": [
       "Emma studies a lot."
      ],
      "why": "Emma — «она»; перед y согласная d → *studies*.",
      "wrong": [
       {
        "a": [
         "Emma studys a lot.",
         "Emma studyes a lot."
        ],
        "why": "Перед y согласная d, поэтому y → ies: *studies*."
       },
       {
        "a": [
         "Emma study a lot."
        ],
        "why": "Emma — «она», нужно окончание: *studies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Смотри на конец глагола: -ss, -sh, -ch, -x, -o → *-es*; согласная + y → *-ies*; гласная + y (ay, oy) → просто *-s*; остальные → *-s*.",
   "items": [
    {
     "q": "У трёх глаголов после he / she / it одинаковое окончание. У какого другое?",
     "why": "watches, fixes, goes — с -es; plays — просто с -s.",
     "cards": [
      {
       "t": "play",
       "ok": true,
       "why": "*play → plays*: перед y гласная, просто -s. А у остальных трёх — -es."
      },
      {
       "t": "watch",
       "why": "watch → watch*es*: на конце -ch."
      },
      {
       "t": "fix",
       "why": "fix → fix*es*: на конце -x."
      },
      {
       "t": "go",
       "why": "go → go*es*: на конце -o."
      }
     ],
     "retry": {
      "q": "У трёх глаголов после he / she / it одинаковое окончание. У какого другое?",
      "why": "studies, flies, carries — y → ies; says — просто -s.",
      "cards": [
       {
        "t": "say",
        "ok": true,
        "why": "*say → says*: перед y гласная a, просто -s. А у остальных трёх — y → ies."
       },
       {
        "t": "study",
        "why": "study → stud*ies*: перед y согласная."
       },
       {
        "t": "fly",
        "why": "fly → fl*ies*: перед y согласная."
       },
       {
        "t": "carry",
        "why": "carry → carr*ies*: перед y согласная."
       }
      ]
     }
    },
    {
     "q": "Три формы написаны правильно, одна — с ошибкой. Какая?",
     "why": "Правильно: goes, enjoys, studies. А washs — ошибка, нужно washes.",
     "cards": [
      {
       "t": "washs",
       "ok": true,
       "why": "Ошибка: после -sh пишем -es — *washes*."
      },
      {
       "t": "goes",
       "why": "Верно: go кончается на -o → goes."
      },
      {
       "t": "enjoys",
       "why": "Верно: перед y гласная o → просто -s."
      },
      {
       "t": "studies",
       "why": "Верно: перед y согласная d → ies."
      }
     ],
     "retry": {
      "q": "Три формы написаны правильно, одна — с ошибкой. Какая?",
      "why": "Правильно: does, plays, tries. А fixs — ошибка, нужно fixes.",
      "cards": [
       {
        "t": "fixs",
        "ok": true,
        "why": "Ошибка: после -x пишем -es — *fixes*."
       },
       {
        "t": "does",
        "why": "Верно: do кончается на -o → does."
       },
       {
        "t": "plays",
        "why": "Верно: перед y гласная a → просто -s."
       },
       {
        "t": "tries",
        "why": "Верно: перед y согласная r → ies."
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
   "hint": "*-s* — только когда речь об одном: he, she, it, Tom, my mum. После I, you, we, they (и «много»: my friends) — глагол без -s. Смотри на конец глагола: -ss, -sh, -ch, -x, -o → *-es*; согласная + y → *-ies*; гласная + y (ay, oy) → просто *-s*; остальные → *-s*.",
   "items": [
    {
     "s": "My grandmother lives in a village and grow vegetables.",
     "bad": 7,
     "fix": [
      "grows"
     ],
     "why": "grandmother — «она», и оба глагола с -s: lives и *grows*.",
     "wrong": [
      {
       "a": [
        "growes"
       ],
       "why": "grow кончается на -w, а не на -o: просто -s, *grows*."
      }
     ],
     "pick": {
      "2": "*lives* — верно: grandmother — «она». Ошибка во втором глаголе."
     },
     "retry": {
      "s": "Mark goes to the gym and play tennis on Fridays.",
      "bad": 6,
      "fix": [
       "plays"
      ],
      "why": "Mark — «он», и оба глагола с окончанием: goes и *plays*.",
      "wrong": [
       {
        "a": [
         "plaies"
        ],
        "why": "Перед y гласная a — y не меняем: *plays*."
       }
      ],
      "pick": {
       "1": "*goes* — верно: Mark — «он», go + es. Ошибка во втором глаголе."
      }
     }
    },
    {
     "s": "My friends always helps me with my homework.",
     "bad": 3,
     "fix": [
      "help"
     ],
     "why": "My friends — «они» (много), окончания -s нет: *help*.",
     "pick": {
      "1": "*friends* — верно: «друзья», много. Поэтому глагол как раз без -s."
     },
     "retry": {
      "s": "Ben and his sister watches TV after dinner.",
      "bad": 4,
      "fix": [
       "watch"
      ],
      "why": "Ben and his sister — их двое, «они»: окончания нет — *watch*.",
      "pick": {
       "3": "*sister* — верно. Но Ben and his sister — это «они», поэтому глагол без -es."
      }
     }
    },
    {
     "s": "Our teacher always say good morning to us.",
     "bad": 3,
     "fix": [
      "says"
     ],
     "why": "Our teacher — «он/она», нужно окончание: *says*.",
     "wrong": [
      {
       "a": [
        "saies",
        "sayes"
       ],
       "why": "Перед y гласная a — y не меняем, просто -s: *says*."
      }
     ],
     "retry": {
      "s": "Kate never studys at the weekend.",
      "bad": 2,
      "fix": [
       "studies"
      ],
      "why": "Перед y согласная d, поэтому y → ies: *studies*.",
      "wrong": [
       {
        "a": [
         "study"
        ],
        "why": "Kate — «она», окончание нужно: *studies*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*-s* — только когда речь об одном: he, she, it, Tom, my mum. После I, you, we, they (и «много»: my friends) — глагол без -s. Смотри на конец глагола: -ss, -sh, -ch, -x, -o → *-es*; согласная + y → *-ies*; гласная + y (ay, oy) → просто *-s*; остальные → *-s*.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "С he / she / it — окончание -s (-es, -ies); с I, you, we, they — без него.",
     "rows": [
      {
       "s": "Emma fixes bikes for her friends.",
       "ok": true,
       "why": "fix кончается на -x → fix*es*. Всё верно.",
       "brief": "fixes — с -es."
      },
      {
       "s": "My parents loves hiking.",
       "ok": false,
       "why": "parents — «они», окончание не нужно: My parents *love* hiking.",
       "brief": "Нужно love."
      },
      {
       "s": "He gos to the cinema on Fridays.",
       "ok": false,
       "why": "go кончается на -o → *goes*: He goes to the cinema.",
       "brief": "Нужно goes."
      },
      {
       "s": "The baby cries at night.",
       "ok": true,
       "why": "Перед y согласная r → cr*ies*. Всё верно.",
       "brief": "cries — y → ies."
      },
      {
       "s": "She plaies the piano.",
       "ok": false,
       "why": "Перед y гласная a — y не меняем: She *plays* the piano.",
       "brief": "Нужно plays."
      },
      {
       "s": "We meet our friends at the weekend.",
       "ok": true,
       "why": "После we — без окончания. Всё верно.",
       "brief": "we — без -s."
      }
     ],
     "retry": {
      "q": "Правильно ли написано предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "С he / she / it — окончание -s (-es, -ies); с I, you, we, they — без него.",
      "rows": [
       {
        "s": "Tom washes the dishes after dinner.",
        "ok": true,
        "why": "wash кончается на -sh → wash*es*. Всё верно.",
        "brief": "washes — с -es."
       },
       {
        "s": "My cousins lives in Spain.",
        "ok": false,
        "why": "cousins — «они», окончание не нужно: My cousins *live* in Spain.",
        "brief": "Нужно live."
       },
       {
        "s": "She dos her homework at five.",
        "ok": false,
        "why": "do кончается на -o → *does*: She does her homework.",
        "brief": "Нужно does."
       },
       {
        "s": "The bird flies to our window every morning.",
        "ok": true,
        "why": "Перед y согласная l → fl*ies*. Всё верно.",
        "brief": "flies — y → ies."
       },
       {
        "s": "Jack enjoies chatting online.",
        "ok": false,
        "why": "Перед y гласная o — y не меняем: Jack *enjoys* chatting online.",
        "brief": "Нужно enjoys."
       },
       {
        "s": "I call my granny every Sunday.",
        "ok": true,
        "why": "После I — без окончания. Всё верно.",
        "brief": "I — без -s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "*-s* — только когда речь об одном: he, she, it, Tom, my mum. После I, you, we, they (и «много»: my friends) — глагол без -s.",
   "items": [
    {
     "ru": "Бен всегда здоровается со своими соседями.",
     "words": [
      "Ben",
      "always",
      "says",
      "hello",
      "to",
      "his",
      "neighbours"
     ],
     "answer": "Ben always says hello to his neighbours.",
     "why": "Ben — «он»: *says* (say + s). always стоит перед глаголом.",
     "extra": [
      "say"
     ],
     "extraWhy": {
      "say": "Ben — «он», поэтому нужна форма с окончанием: *says*."
     },
     "wrong": [
      {
       "a": "Ben says always hello to his neighbours.",
       "why": "always ставим перед глаголом: Ben *always says* hello."
      }
     ],
     "retry": {
      "ru": "Моя сестра каждый день смотрит мультики.",
      "words": [
       "My",
       "sister",
       "watches",
       "cartoons",
       "every",
       "day"
      ],
      "answer": "My sister watches cartoons every day.",
      "why": "My sister — «она»: *watches* (watch + es).",
      "extra": [
       "watchs"
      ],
      "extraWhy": {
       "watchs": "После -ch пишем -es: *watches*."
      },
      "alt": [
       "Every day my sister watches cartoons."
      ]
     }
    },
    {
     "ru": "Мои друзья часто играют в волейбол.",
     "words": [
      "My",
      "friends",
      "often",
      "play",
      "volleyball"
     ],
     "answer": "My friends often play volleyball.",
     "alt": [
      "My friends play volleyball often."
     ],
     "why": "My friends — «они»: *play* без окончания. often стоит перед глаголом.",
     "extra": [
      "plays"
     ],
     "extraWhy": {
      "plays": "My friends — «они», окончание -s не нужно: *play*."
     },
     "wrong": [
      {
       "a": "My friends play often volleyball.",
       "why": "often ставим перед глаголом: My friends *often play*."
      }
     ],
     "retry": {
      "ru": "Мои родители иногда ходят в театр.",
      "words": [
       "My",
       "parents",
       "sometimes",
       "go",
       "to",
       "the",
       "theatre"
      ],
      "answer": "My parents sometimes go to the theatre.",
      "why": "My parents — «они»: *go* без окончания. sometimes стоит перед глаголом.",
      "extra": [
       "goes"
      ],
      "extraWhy": {
       "goes": "My parents — «они», окончание -es не нужно: *go*."
      },
      "alt": [
       "Sometimes my parents go to the theatre.",
       "My parents go to the theatre sometimes."
      ],
      "wrong": [
       {
        "a": "My parents go sometimes to the theatre.",
        "why": "sometimes ставим перед глаголом: My parents *sometimes go*."
       }
      ]
     }
    }
   ]
  }
 ]
};
