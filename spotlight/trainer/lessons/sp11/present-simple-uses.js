/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-simple-uses",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Simple",
 "title": "Present Simple: routines, habits and facts",
 "memo": {
  "rule": "Present Simple говорит о том, что бывает *регулярно* (распорядок, привычки), и о том, что *всегда так* (постоянный факт).",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{g:Регулярно}",
     "распорядок, то, что повторяется",
     "I get up at 7 {g:every morning}.\nЯ встаю в 7 каждое утро."
    ],
    [
     "{g:Привычка}",
     "что обычно делает",
     "Dad {b:drinks} tea after dinner.\nПапа пьёт чай после ужина."
    ],
    [
     "{p:Всегда так}",
     "где живёт, откуда родом, что знает",
     "Richard {b:speaks} Polish.\nРичард говорит по-польски."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "every + …",
     "Перевод"
    ],
    "rows": [
     [
      "every {g:hour / day / week}",
      "каждый час / день, каждую неделю"
     ],
     [
      "every {g:month / year / summer}",
      "каждый месяц / год,\nкаждое лето"
     ],
     [
      "every {g:morning / evening}",
      "каждое утро / каждый вечер"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am get up at 7.",
    "good": "I get up at 7.",
    "why": "В Present Simple просто глагол, без *am / is / are*."
   },
   {
    "bad": "My sister go to the gym every week.",
    "good": "My sister goes to the gym every week.",
    "why": "my sister — она (she): нужен *-es*."
   },
   {
    "bad": "We visit Grandma every summers.",
    "good": "We visit Grandma every summer.",
    "why": "После *every* — единственное число."
   }
  ],
  "remember": "Каждый день, обычно, всегда так → *Present Simple*: I work, she works.",
  "examples": [
   {
    "en": "My parents go for a walk every evening.",
    "ru": "Родители гуляют каждый вечер."
   },
   {
    "en": "My brother bites his nails when he's nervous.",
    "ru": "Брат грызёт ногти, когда нервничает."
   },
   {
    "en": "My grandparents live in a cottage in Wales.",
    "ru": "Бабушка и дедушка живут в домике в Уэльсе."
   },
   {
    "en": "Our whole family meets for dinner every Sunday.",
    "ru": "Вся наша семья собирается на ужин каждое воскресенье."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери вариант",
   "say": "Выбери то, что подходит по смыслу и по форме.",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает). После *every* — единственное число: every morning, every summer. Для he / she / it глагол с -s.",
   "items": [
    {
     "q": "Lucy calls her grandmother every ___.",
     "opts": [
      {
       "t": "Sunday",
       "ok": true,
       "why": "После every — единственное число: *every Sunday*."
      },
      {
       "t": "Sundays",
       "why": "После *every* — единственное число: every Sunday."
      },
      {
       "t": "on Sunday",
       "why": "every и on вместе не ставятся: *every Sunday*."
      }
     ],
     "retry": {
      "q": "My parents go to the theatre every ___.",
      "opts": [
       {
        "t": "month",
        "ok": true,
        "why": "После every — единственное число: *every month*."
       },
       {
        "t": "months",
        "why": "После *every* — единственное число: every month."
       },
       {
        "t": "the month",
        "why": "Между every и словом артикль не нужен: *every month*."
       }
      ]
     }
    },
    {
     "q": "My uncle ___ in a bank. He's a manager.",
     "opts": [
      {
       "t": "works",
       "ok": true,
       "why": "Это постоянный факт о дяде — где он работает. Он (he) → *works*."
      },
      {
       "t": "is work",
       "why": "*is* / *are* не нужен: в Present Simple просто глагол. My uncle *works*."
      },
      {
       "t": "work",
       "why": "my uncle — он (he): нужен *-s*: works."
      }
     ],
     "retry": {
      "q": "Mr and Mrs Brown ___ next door to us.",
      "opts": [
       {
        "t": "live",
        "ok": true,
        "why": "Постоянный факт — где живут. Они (they) → *live*."
       },
       {
        "t": "lives",
        "why": "Mr and Mrs Brown — двое (they): -s не нужен, *live*."
       },
       {
        "t": "are live",
        "why": "*is* / *are* не нужен: в Present Simple просто глагол. They *live*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — о постоянном факте, а не о привычке?",
     "opts": [
      {
       "t": "My aunt comes from Ireland.",
       "ok": true,
       "why": "Откуда человек родом — это всегда так: постоянный факт."
      },
      {
       "t": "My aunt jogs every morning.",
       "why": "every morning — это то, что она делает регулярно, привычка."
      },
      {
       "t": "My aunt watches a film every Friday.",
       "why": "every Friday — это то, что повторяется каждую неделю, привычка."
      }
     ],
     "retry": {
      "q": "Какое предложение — о привычке, о том, что человек делает регулярно?",
      "opts": [
       {
        "t": "Max plays video games every evening.",
        "ok": true,
        "why": "every evening — повторяется каждый вечер: привычка."
       },
       {
        "t": "Max lives in Manchester.",
        "why": "Где человек живёт — постоянный факт, а не привычка."
       },
       {
        "t": "Max speaks German.",
        "why": "Какой язык человек знает — постоянный факт, а не привычка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Регулярно или всегда так?",
   "say": "Разложи предложения: о том, что повторяется, или о постоянном факте?",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает).",
   "items": [
    {
     "cols": [
      "Регулярно / привычка",
      "Всегда так (факт)"
     ],
     "cards": [
      {
       "t": "Ann gets up at six every morning.",
       "c": 0,
       "why": "every morning — повторяется каждый день."
      },
      {
       "t": "Dad goes jogging every evening.",
       "c": 0,
       "why": "every evening — повторяется каждый вечер."
      },
      {
       "t": "We visit Grandma every summer.",
       "c": 0,
       "why": "every summer — повторяется каждый год."
      },
      {
       "t": "Tom bites his nails when he's nervous.",
       "c": 0,
       "why": "Так он делает каждый раз — это привычка."
      },
      {
       "t": "My cousin speaks three languages.",
       "c": 1,
       "why": "Какие языки знает — постоянный факт."
      },
      {
       "t": "My grandparents live in Spain.",
       "c": 1,
       "why": "Где живут — постоянный факт."
      },
      {
       "t": "My sister has blue eyes.",
       "c": 1,
       "why": "Цвет глаз — всегда так."
      },
      {
       "t": "Mr Hill comes from Scotland.",
       "c": 1,
       "why": "Откуда родом — постоянный факт."
      }
     ],
     "why": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает).",
     "retry": {
      "cols": [
       "Регулярно / привычка",
       "Всегда так (факт)"
      ],
      "cards": [
       {
        "t": "Emma walks her dog every afternoon.",
        "c": 0,
        "why": "every afternoon — повторяется каждый день."
       },
       {
        "t": "My parents go to the cinema every month.",
        "c": 0,
        "why": "every month — повторяется."
       },
       {
        "t": "Grandad reads the paper after breakfast.",
        "c": 0,
        "why": "Так он делает каждый день — привычка."
       },
       {
        "t": "Liam phones his mum every week.",
        "c": 0,
        "why": "every week — повторяется."
       },
       {
        "t": "My best friend lives in Leeds.",
        "c": 1,
        "why": "Где живёт — постоянный факт."
       },
       {
        "t": "Kate knows a lot about animals.",
        "c": 1,
        "why": "Что человек знает — постоянное состояние."
       },
       {
        "t": "Our teacher comes from Canada.",
        "c": 1,
        "why": "Откуда родом — постоянный факт."
       },
       {
        "t": "My aunt speaks Italian.",
        "c": 1,
        "why": "Какой язык знает — постоянный факт."
       }
      ],
      "why": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выходные у бабушки",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает). Для he / she / it — глагол с -s.",
   "items": [
    {
     "names": [
      "Alice",
      "Tom"
     ],
     "scene": "Том спрашивает Алису, как она обычно проводит субботу.",
     "lines": [
      {
       "who": 1,
       "t": "What do you usually do on Saturdays?"
      },
      {
       "who": 0,
       "t": "I ___ my grandparents every Saturday morning.",
       "opts": [
        {
         "t": "visit",
         "ok": true,
         "why": "every Saturday — повторяется: Present Simple, I → *visit*."
        },
        {
         "t": "am visiting",
         "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
        },
        {
         "t": "visits",
         "why": "I — без -s: *visit*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Where do they live?"
      },
      {
       "who": 0,
       "t": "They ___ on a farm near Oxford.",
       "opts": [
        {
         "t": "live",
         "ok": true,
         "why": "Где живут — постоянный факт: they → *live*."
        },
        {
         "t": "are living",
         "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
        },
        {
         "t": "lives",
         "why": "they — без -s: *live*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! What do you do there?"
      },
      {
       "who": 0,
       "t": "Grandad ___ me fishing every time.",
       "opts": [
        {
         "t": "takes",
         "ok": true,
         "why": "every time — повторяется: he → *takes*."
        },
        {
         "t": "take",
         "why": "Grandad — он (he): нужен -s: *takes*."
        },
        {
         "t": "is taking",
         "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sounds great!"
      },
      {
       "who": 0,
       "t": "Yes, and Grandma ___ amazing apple pies!",
       "opts": [
        {
         "t": "makes",
         "ok": true,
         "why": "Это вообще про бабушку — так бывает всегда: she → *makes*."
        },
        {
         "t": "make",
         "why": "Grandma — она (she): нужен -s: *makes*."
        },
        {
         "t": "is making",
         "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
        }
       ]
      }
     ],
     "why": "Регулярно и всегда так → Present Simple: visit, live, takes, makes.",
     "retry": {
      "names": [
       "Sam",
       "Lily"
      ],
      "scene": "Сэм расспрашивает Лили о её старшем брате.",
      "lines": [
       {
        "who": 0,
        "t": "What does your brother do?"
       },
       {
        "who": 1,
        "t": "He ___ in a hotel. He's a chef.",
        "opts": [
         {
          "t": "works",
          "ok": true,
          "why": "Где работает — постоянный факт: he → *works*."
         },
         {
          "t": "is work",
          "why": "*is* / *are* не нужен: в Present Simple просто глагол. He *works*."
         },
         {
          "t": "work",
          "why": "he — нужен -s: *works*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Does he work long hours?"
       },
       {
        "who": 1,
        "t": "Yes, he ___ at five every morning.",
        "opts": [
         {
          "t": "starts",
          "ok": true,
          "why": "every morning — повторяется: he → *starts*."
         },
         {
          "t": "start",
          "why": "he — нужен -s: *starts*."
         },
         {
          "t": "is starting",
          "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! And at the weekend?"
       },
       {
        "who": 1,
        "t": "He ___ tennis with his friends every Sunday.",
        "opts": [
         {
          "t": "plays",
          "ok": true,
          "why": "every Sunday — повторяется: he → *plays*."
         },
         {
          "t": "play",
          "why": "he — нужен -s: *plays*."
         },
         {
          "t": "is playing",
          "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
         }
        ]
       },
       {
        "who": 0,
        "t": "He must be really fit!"
       },
       {
        "who": 1,
        "t": "He is! And he ___ three languages.",
        "opts": [
         {
          "t": "speaks",
          "ok": true,
          "why": "Какие языки знает — постоянный факт: he → *speaks*."
         },
         {
          "t": "speak",
          "why": "he — нужен -s: *speaks*."
         },
         {
          "t": "is speaking",
          "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
         }
        ]
       }
      ],
      "why": "Регулярно и всегда так → Present Simple: works, starts, plays, speaks."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает). Для he / she / it — глагол с -s.",
   "items": [
    {
     "q": "Every morning my dad ___ (make) breakfast for the whole family.",
     "answers": [
      "makes"
     ],
     "why": "Каждое утро — регулярно; my dad — он (he): *makes*.",
     "wrong": [
      {
       "a": [
        "make"
       ],
       "why": "my dad — он (he): нужен -s: *makes*."
      },
      {
       "a": [
        "is making"
       ],
       "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
      }
     ],
     "other": "Present Simple: просто глагол; для he / she / it — с -s (-es, -ies).",
     "retry": {
      "q": "Every evening my mum ___ (read) to my little sister.",
      "answers": [
       "reads"
      ],
      "why": "Каждый вечер — регулярно; my mum — она (she): *reads*.",
      "wrong": [
       {
        "a": [
         "read"
        ],
        "why": "my mum — она (she): нужен -s: *reads*."
       },
       {
        "a": [
         "is reading"
        ],
        "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
       }
      ],
      "other": "Present Simple: просто глагол; для he / she / it — с -s (-es, -ies)."
     }
    },
    {
     "q": "My grandparents ___ (come) from Scotland.",
     "answers": [
      "come"
     ],
     "why": "Откуда родом — постоянный факт; they → *come* без -s.",
     "wrong": [
      {
       "a": [
        "comes"
       ],
       "why": "my grandparents — они (they): -s не нужен, *come*."
      },
      {
       "a": [
        "are coming"
       ],
       "why": "*am / is / are + -ing* — это про то, что происходит прямо сейчас. Здесь речь о том, что бывает всегда или регулярно, — Present Simple."
      }
     ],
     "other": "Present Simple: просто глагол; для he / she / it — с -s (-es, -ies).",
     "retry": {
      "q": "Ryan's parents ___ (own) a small restaurant.",
      "answers": [
       "own"
      ],
      "why": "Постоянный факт; they → *own* без -s.",
      "wrong": [
       {
        "a": [
         "owns"
        ],
        "why": "Ryan's parents — они (they): -s не нужен, *own*."
       },
       {
        "a": [
         "are owning"
        ],
        "why": "own — «владеть», это состояние: просто *own*."
       }
      ],
      "other": "Present Simple: просто глагол; для he / she / it — с -s (-es, -ies)."
     }
    },
    {
     "q": "Our neighbour ___ (wash) his car every weekend.",
     "answers": [
      "washes"
     ],
     "why": "Каждые выходные — регулярно; he → после -sh *washes*.",
     "wrong": [
      {
       "a": [
        "washs"
       ],
       "why": "После -sh пишем -es: *washes*."
      },
      {
       "a": [
        "wash"
       ],
       "why": "our neighbour — он (he): нужно окончание — *washes*."
      }
     ],
     "other": "Present Simple: просто глагол; для he / she / it — с -s (-es, -ies).",
     "retry": {
      "q": "My sister ___ (study) law at university in Leeds.",
      "answers": [
       "studies"
      ],
      "why": "Постоянный факт; she → согласная + y → *studies*.",
      "wrong": [
       {
        "a": [
         "studys"
        ],
        "why": "Перед y согласная (d) — y меняется на i: *studies*."
       },
       {
        "a": [
         "study"
        ],
        "why": "my sister — она (she): нужно окончание — *studies*."
       }
      ],
      "other": "Present Simple: просто глагол; для he / she / it — с -s (-es, -ies)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Всегда так",
   "hint": "Повторяется — то, что делают каждое утро, каждую неделю. Всегда так — где живёт, откуда родом, что знает, что любит.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о постоянном факте (всегда так), а не о том, что повторяется.",
     "text": "My cousin Nina lives in Bristol. She gets up at six every morning and goes for a run. She speaks Spanish and German. She loves animals, and she visits a dog shelter every weekend.",
     "ok": [
      3,
      19,
      24
     ],
     "notes": {
      "3": "Где живёт — всегда так.",
      "19": "Какие языки знает — всегда так.",
      "24": "Любит животных — постоянное чувство.",
      "7": "every morning — повторяется, это не постоянный факт.",
      "14": "Бегает каждое утро — повторяется.",
      "28": "every weekend — повторяется."
     },
     "why": "Всегда так: lives, speaks, loves. Повторяется: gets up, goes, visits.",
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о постоянном факте (всегда так), а не о том, что повторяется.",
      "text": "My grandad comes from Wales. He walks his dog every morning and reads the paper after lunch. He knows the name of every bird in the park. He has a big garden, and he waters it every evening.",
      "ok": [
       2,
       18,
       28
      ],
      "notes": {
       "2": "Откуда родом — всегда так.",
       "18": "Что знает — постоянное состояние.",
       "28": "Что у него есть — постоянный факт.",
       "6": "every morning — повторяется.",
       "12": "Каждый день после обеда — привычка.",
       "34": "every evening — повторяется."
      },
      "why": "Всегда так: comes, knows, has. Повторяется: walks, reads, waters."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Составь предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "Порядок: кто + глагол + что + когда (every …). После *every* — единственное число: every morning, every summer. Для he / she / it глагол с -s.",
   "items": [
    {
     "ru": "Мой брат играет в футбол каждую субботу.",
     "words": [
      "my",
      "brother",
      "plays",
      "football",
      "every",
      "Saturday"
     ],
     "answer": "My brother plays football every Saturday.",
     "why": "my brother — он (he): *plays*; every + ед. ч.: *every Saturday*.",
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "*is* / *are* не нужен: в Present Simple просто глагол."
     },
     "alt": [
      "Every Saturday my brother plays football."
     ],
     "retry": {
      "ru": "Мои родители ездят в Испанию каждое лето.",
      "words": [
       "my",
       "parents",
       "go",
       "to",
       "Spain",
       "every",
       "summer"
      ],
      "answer": "My parents go to Spain every summer.",
      "why": "my parents — они (they): *go*; every + ед. ч.: *every summer*.",
      "extra": [
       "goes"
      ],
      "extraWhy": {
       "goes": "my parents — они (they): -es не нужен, *go*."
      },
      "alt": [
       "Every summer my parents go to Spain."
      ]
     }
    },
    {
     "ru": "Бабушка звонит нам каждый вечер.",
     "words": [
      "Grandma",
      "calls",
      "us",
      "every",
      "evening"
     ],
     "answer": "Grandma calls us every evening.",
     "why": "Grandma — она (she): *calls*; *every evening*.",
     "extra": [
      "evenings"
     ],
     "extraWhy": {
      "evenings": "После every — единственное число: *evening*."
     },
     "alt": [
      "Every evening Grandma calls us."
     ],
     "retry": {
      "ru": "Наша учительница говорит по-французски.",
      "words": [
       "our",
       "teacher",
       "speaks",
       "French"
      ],
      "answer": "Our teacher speaks French.",
      "why": "our teacher — она (she): *speaks*. Постоянный факт.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "*is* / *are* не нужен: в Present Simple просто глагол."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "every + …",
   "say": "Соедини английское выражение и перевод.",
   "hint": "После *every* — единственное число: every morning, every summer. Для he / she / it глагол с -s.",
   "items": [
    {
     "pairs": [
      {
       "l": "every hour",
       "r": "каждый час",
       "why": "hour — час."
      },
      {
       "l": "every week",
       "r": "каждую неделю",
       "why": "week — неделя."
      },
      {
       "l": "every month",
       "r": "каждый месяц",
       "why": "month — месяц."
      },
      {
       "l": "every summer",
       "r": "каждое лето",
       "why": "summer — лето."
      },
      {
       "l": "every year",
       "r": "каждый год",
       "why": "year — год."
      },
      {
       "l": "every evening",
       "r": "каждый вечер",
       "why": "evening — вечер."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "every day",
        "r": "каждый день",
        "why": "day — день."
       },
       {
        "l": "every morning",
        "r": "каждое утро",
        "why": "morning — утро."
       },
       {
        "l": "every weekend",
        "r": "каждые выходные",
        "why": "weekend — выходные."
       },
       {
        "l": "every winter",
        "r": "каждую зиму",
        "why": "winter — зима."
       },
       {
        "l": "every Monday",
        "r": "каждый понедельник",
        "why": "Monday — понедельник."
       },
       {
        "l": "every night",
        "r": "каждую ночь",
        "why": "night — ночь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Собери предложение",
   "say": "Составь предложение в Present Simple из этих частей.",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает). После *every* — единственное число: every morning, every summer. Для he / she / it глагол с -s.",
   "items": [
    {
     "src": "my brother / brush / his teeth / every evening",
     "task": "Напиши целое предложение.",
     "answers": [
      "My brother brushes his teeth every evening.",
      "Every evening my brother brushes his teeth."
     ],
     "why": "my brother — он (he); после -sh → *brushes*.",
     "wrong": [
      {
       "a": [
        "My brother brush his teeth every evening.",
        "Every evening my brother brush his teeth."
       ],
       "why": "my brother — он (he): нужно окончание — *brushes*."
      },
      {
       "a": [
        "My brother brushs his teeth every evening.",
        "Every evening my brother brushs his teeth."
       ],
       "why": "После -sh пишем -es: *brushes*."
      }
     ],
     "other": "Present Simple: глагол для he / she / it — с -s; every + единственное число.",
     "retry": {
      "src": "Mr Smith / teach / maths / at our school",
      "task": "Напиши целое предложение.",
      "answers": [
       "Mr Smith teaches maths at our school."
      ],
      "why": "Mr Smith — он (he); после -ch → *teaches*.",
      "wrong": [
       {
        "a": [
         "Mr Smith teach maths at our school."
        ],
        "why": "Mr Smith — он (he): нужно окончание — *teaches*."
       },
       {
        "a": [
         "Mr Smith teachs maths at our school."
        ],
        "why": "После -ch пишем -es: *teaches*."
       }
      ],
      "other": "Present Simple: глагол для he / she / it — с -s; every + единственное число."
     }
    },
    {
     "src": "my parents / visit / their friends / every month",
     "task": "Напиши целое предложение.",
     "answers": [
      "My parents visit their friends every month.",
      "Every month my parents visit their friends."
     ],
     "why": "my parents — они (they): *visit* без -s.",
     "wrong": [
      {
       "a": [
        "My parents visits their friends every month.",
        "Every month my parents visits their friends."
       ],
       "why": "my parents — они (they): -s не нужен, *visit*."
      }
     ],
     "other": "Present Simple: глагол для he / she / it — с -s; every + единственное число.",
     "retry": {
      "src": "Lucy / fly / to Paris / every year",
      "task": "Напиши целое предложение.",
      "answers": [
       "Lucy flies to Paris every year.",
       "Every year Lucy flies to Paris."
      ],
      "why": "Lucy — она (she); согласная + y → *flies*.",
      "wrong": [
       {
        "a": [
         "Lucy flys to Paris every year.",
         "Every year Lucy flys to Paris."
        ],
        "why": "Перед y согласная (l) — y меняется на i: *flies*."
       },
       {
        "a": [
         "Lucy fly to Paris every year.",
         "Every year Lucy fly to Paris."
        ],
        "why": "Lucy — она (she): нужно окончание — *flies*."
       }
      ],
      "other": "Present Simple: глагол для he / she / it — с -s; every + единственное число."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает). После *every* — единственное число: every morning, every summer. Для he / she / it глагол с -s.",
   "items": [
    {
     "s": "Tom go to the gym every week.",
     "bad": 1,
     "fix": [
      "goes"
     ],
     "why": "Tom — он (he); после -o → *goes*.",
     "wrong": [
      {
       "a": [
        "gos"
       ],
       "why": "После -o пишем -es: *goes*."
      }
     ],
     "pick": {
      "6": "every week — верно: после every единственное число."
     },
     "retry": {
      "s": "My aunt live in a flat in Dublin.",
      "bad": 2,
      "fix": [
       "lives"
      ],
      "why": "my aunt — она (she): *lives*.",
      "wrong": [
       {
        "a": [
         "lifes"
        ],
        "why": "Глагол live: просто +s — *lives*."
       }
      ],
      "pick": {
       "5": "a flat — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "We have a big family dinner every Sundays.",
     "bad": 7,
     "fix": [
      "Sunday"
     ],
     "why": "После every — единственное число: *every Sunday*.",
     "pick": {
      "1": "we — have без -s, верно."
     },
     "retry": {
      "s": "Grandma phones us every evenings.",
      "bad": 4,
      "fix": [
       "evening"
      ],
      "why": "После every — единственное число: *every evening*.",
      "pick": {
       "1": "Grandma — она (she): phones, верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает). После *every* — единственное число: every morning, every summer. Для he / she / it глагол с -s.",
   "items": [
    {
     "q": "Предложение составлено правильно?",
     "rows": [
      {
       "s": "My uncle lives in Australia.",
       "ok": true,
       "why": "Постоянный факт, he → *lives*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "We see our cousins every summers.",
       "ok": false,
       "why": "После every — единственное число: *every summer*.",
       "brief": "Нужно: every summer."
      },
      {
       "s": "Jane is walks to school every day.",
       "ok": false,
       "why": "В Present Simple без is: *Jane walks*.",
       "brief": "Нужно: Jane walks."
      },
      {
       "s": "Dad cooks dinner every evening.",
       "ok": true,
       "why": "Повторяется каждый вечер, he → *cooks*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "My friends play chess every week.",
       "ok": true,
       "why": "they → *play* без -s. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Mia speak four languages.",
       "ok": false,
       "why": "Mia — она (she): *speaks*.",
       "brief": "Нужно: speaks."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает).",
     "retry": {
      "q": "Предложение составлено правильно?",
      "rows": [
       {
        "s": "My grandparents come from Poland.",
        "ok": true,
        "why": "Постоянный факт, they → *come*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Leo play football every Saturday.",
        "ok": false,
        "why": "Leo — он (he): *plays*.",
        "brief": "Нужно: plays."
       },
       {
        "s": "My sister has long dark hair.",
        "ok": true,
        "why": "Постоянный факт, she → *has*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "We are visit our aunt every month.",
        "ok": false,
        "why": "В Present Simple без are: *We visit*.",
        "brief": "Нужно: We visit."
       },
       {
        "s": "Kate goes swimming every Tuesday.",
        "ok": true,
        "why": "Повторяется, she → *goes*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "My parents walk the dog every mornings.",
        "ok": false,
        "why": "После every — единственное число: *every morning*.",
        "brief": "Нужно: every morning."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Present Simple — то, что бывает *регулярно* (каждый день, каждую неделю, по привычке) или *всегда так* (где живёт, откуда родом, какой язык знает)."
     }
    }
   ]
  }
 ]
};
