/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-simple-uses",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Simple",
 "title": "Present Simple: привычки и постоянные факты",
 "memo": {
  "rule": "Present Simple — про то, что бывает *регулярно* (привычки, распорядок дня, традиции) и про то, что верно *постоянно* (где живёшь, где работаешь, откуда ты).",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{g:Регулярно}",
     "привычки, распорядок, традиции — повторяется снова и снова",
     "We {b:decorate} the tree every December.\nМы наряжаем ёлку каждый декабрь."
    ],
    [
     "{p:Постоянно}",
     "дом, работа, страна, то, что умеешь",
     "My aunt {b:lives} in Rome.\nМоя тётя живёт в Риме.\nHe {b:teaches} Law.\nОн преподаёт право."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-сигналы регулярности",
    "head": [
     "Слова",
     "По-русски"
    ],
    "rows": [
     [
      "*every* day / week / year / summer",
      "каждый день / неделю / год / каждое лето"
     ],
     [
      "*every* morning / evening",
      "каждое утро / каждый вечер"
     ],
     [
      "*at* the weekend, *at* night",
      "в выходные, ночью"
     ],
     [
      "*on* Fridays, *on* Sundays",
      "по пятницам, по воскресеньям"
     ],
     [
      "always, usually, often, sometimes, never",
      "всегда, обычно, часто, иногда, никогда"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Every weekend I am go to my grandma's.",
    "good": "Every weekend I go to my grandma's.",
    "why": "В Present Simple перед глаголом нет am / is / are."
   },
   {
    "bad": "My aunt live in Rome.",
    "good": "My aunt lives in Rome.",
    "why": "Она (he / she / it) — глагол с *-s*."
   },
   {
    "bad": "We are having a big dinner every New Year's Eve.",
    "good": "We have a big dinner every New Year's Eve.",
    "why": "*every…* — регулярно: Present Simple."
   }
  ],
  "remember": "Видишь *every…, on Fridays, at the weekend, usually* — это {g:регулярно}. Дом, работа, страна — {p:постоянно}. В обоих случаях — Present Simple: V или V{o:-s}.",
  "examples": [
   {
    "en": "On Fridays my dad makes pizza for the whole family.",
    "ru": "По пятницам папа делает пиццу на всю семью."
   },
   {
    "en": "We visit our grandparents every Sunday.",
    "ru": "Мы навещаем бабушку и дедушку каждое воскресенье."
   },
   {
    "en": "My uncle works as a chef in a big hotel.",
    "ru": "Мой дядя работает поваром в большом отеле."
   },
   {
    "en": "My best friend comes from Italy.",
    "ru": "Мой лучший друг из Италии."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Привычка или постоянный факт?",
   "say": "Разложи предложения: что-то повторяется регулярно или это постоянный факт о человеке?",
   "hint": "Регулярно — то, что делают снова и снова (часто есть every…, on Sundays, usually). Постоянно — где человек живёт, где работает, откуда он, что умеет.",
   "items": [
    {
     "cols": [
      "Регулярно: привычка, распорядок",
      "Постоянно: факт о жизни"
     ],
     "why": "Привычки и распорядок повторяются (every…, on Sundays). Постоянные факты — дом, работа, страна, умения. И то, и другое — Present Simple.",
     "cards": [
      {
       "t": "We go to the bonfire every November.",
       "c": 0,
       "why": "*every November* — повторяется каждый год: регулярно."
      },
      {
       "t": "My uncle works as a chef in a hotel.",
       "c": 1,
       "why": "Работа человека — постоянный факт."
      },
      {
       "t": "Dad makes pancakes on Sundays.",
       "c": 0,
       "why": "*on Sundays* — каждое воскресенье: регулярно."
      },
      {
       "t": "My cousins live in Canada.",
       "c": 1,
       "why": "Где живут — постоянный факт."
      },
      {
       "t": "Lily practises the piano every evening.",
       "c": 0,
       "why": "*every evening* — каждый вечер: регулярно."
      },
      {
       "t": "Grandpa speaks three languages.",
       "c": 1,
       "why": "Что человек умеет — постоянный факт."
      }
     ],
     "retry": {
      "cols": [
       "Регулярно: привычка, распорядок",
       "Постоянно: факт о жизни"
      ],
      "why": "Привычки и распорядок повторяются (every…, at the weekend). Постоянные факты — дом, работа, страна, умения. И то, и другое — Present Simple.",
      "cards": [
       {
        "t": "Mum bakes a cake for every family birthday.",
        "c": 0,
        "why": "Каждый день рождения — повторяется: регулярно."
       },
       {
        "t": "Our school stands next to the river.",
        "c": 1,
        "why": "Где стоит здание — постоянный факт."
       },
       {
        "t": "I visit my grandparents at the weekend.",
        "c": 0,
        "why": "*at the weekend* — каждые выходные: регулярно."
       },
       {
        "t": "My aunt teaches Maths at a university.",
        "c": 1,
        "why": "Работа человека — постоянный факт."
       },
       {
        "t": "We usually watch the fireworks from the bridge.",
        "c": 0,
        "why": "*usually* — обычно, из года в год: регулярно."
       },
       {
        "t": "My best friend comes from Italy.",
        "c": 1,
        "why": "Откуда человек — постоянный факт."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Регулярное действие или постоянный факт — Present Simple: V или V-s. Перед глаголом не нужны am / is / are.",
   "items": [
    {
     "q": "My grandparents ___ in a small village near the sea.",
     "opts": [
      {
       "t": "live",
       "why": "Где живут — постоянный факт; *my grandparents* — они: *live*.",
       "ok": true
      },
      {
       "t": "lives",
       "why": "*my grandparents* — они: окончание не нужно — *live*."
      },
      {
       "t": "are live",
       "why": "В Present Simple перед глаголом не ставят *are*: *they live*."
      }
     ],
     "retry": {
      "q": "My uncle ___ in a big hotel in London.",
      "opts": [
       {
        "t": "works",
        "why": "Работа — постоянный факт; *my uncle* — он: *works*.",
        "ok": true
       },
       {
        "t": "work",
        "why": "*my uncle* — он: нужно окончание — *works*."
       },
       {
        "t": "is work",
        "why": "В Present Simple перед глаголом не ставят *is*: *he works*."
       }
      ]
     }
    },
    {
     "q": "Every New Year's Eve, we ___ a big family dinner.",
     "opts": [
      {
       "t": "have",
       "why": "*Every New Year's Eve* — каждый год: регулярно, Present Simple — *we have*.",
       "ok": true
      },
      {
       "t": "are having",
       "why": "*are having* — то, что происходит прямо сейчас. А *every New Year's Eve* — каждый год: *we have*."
      },
      {
       "t": "has",
       "why": "*we* — без окончания: *have*."
      }
     ],
     "retry": {
      "q": "On Fridays, my dad ___ pizza for the whole family.",
      "opts": [
       {
        "t": "makes",
        "why": "*On Fridays* — каждую пятницу: регулярно; *my dad* — он: *makes*.",
        "ok": true
       },
       {
        "t": "is making",
        "why": "*is making* — то, что происходит прямо сейчас. А *on Fridays* — каждую пятницу: *makes*."
       },
       {
        "t": "make",
        "why": "*my dad* — он: нужно окончание — *makes*."
       }
      ]
     }
    },
    {
     "q": "Mr Brown ___ History at our school.",
     "opts": [
      {
       "t": "teaches",
       "why": "Работа — постоянный факт; *teach* кончается на *-ch*: *teaches*.",
       "ok": true
      },
      {
       "t": "teachs",
       "why": "После *-ch* пишем *-es*: *teaches*."
      },
      {
       "t": "is teach",
       "why": "В Present Simple перед глаголом не ставят *is*: *he teaches*."
      }
     ],
     "retry": {
      "q": "My aunt ___ three languages.",
      "opts": [
       {
        "t": "speaks",
        "why": "Что человек умеет — постоянный факт; *my aunt* — она: *speaks*.",
        "ok": true
       },
       {
        "t": "speak",
        "why": "*my aunt* — она: нужно окончание — *speaks*."
       },
       {
        "t": "is speak",
        "why": "В Present Simple перед глаголом не ставят *is*: *she speaks*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в Present Simple.",
   "hint": "Present Simple: I / you / we / they — V, he / she / it — V-s (-es, -ies). Перед глаголом не нужны am / is / are.",
   "items": [
    {
     "q": "My little sister ___ to bed at 8 o'clock every evening. (go)",
     "answers": [
      "goes"
     ],
     "why": "*every evening* — распорядок дня; *my sister* — она: *goes*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "*my little sister* — она: нужно окончание — *goes*."
      },
      {
       "a": [
        "is going"
       ],
       "why": "*is going* — прямо сейчас. *every evening* — распорядок, Present Simple: *goes*."
      }
     ],
     "other": "Она + распорядок — goes.",
     "retry": {
      "q": "Our dog ___ in the garden every morning. (play)",
      "answers": [
       "plays"
      ],
      "why": "*every morning* — распорядок; *our dog* — it: *plays*.",
      "wrong": [
       {
        "a": [
         "play"
        ],
        "why": "*our dog* — it: нужно окончание — *plays*."
       },
       {
        "a": [
         "is playing"
        ],
        "why": "*is playing* — прямо сейчас. *every morning* — распорядок, Present Simple: *plays*."
       }
      ],
      "other": "It + распорядок — plays."
     }
    },
    {
     "q": "My best friend ___ in Moscow. (live)",
     "answers": [
      "lives"
     ],
     "why": "Где живёт — постоянный факт; *my best friend* — он / она: *lives*.",
     "wrong": [
      {
       "a": [
        "live"
       ],
       "why": "*my best friend* — один человек: нужно окончание — *lives*."
      },
      {
       "a": [
        "is live"
       ],
       "why": "В Present Simple перед глаголом не ставят *is*: *lives*."
      }
     ],
     "other": "Один человек — глагол с -s.",
     "retry": {
      "q": "Lisa's dad ___ for a big company. (work)",
      "answers": [
       "works"
      ],
      "why": "Работа — постоянный факт; *Lisa's dad* — он: *works*.",
      "wrong": [
       {
        "a": [
         "work"
        ],
        "why": "*Lisa's dad* — он: нужно окончание — *works*."
       },
       {
        "a": [
         "is work"
        ],
        "why": "В Present Simple перед глаголом не ставят *is*: *works*."
       }
      ],
      "other": "Один человек — глагол с -s."
     }
    },
    {
     "q": "We ___ our grandparents every Sunday. (visit)",
     "answers": [
      "visit"
     ],
     "why": "*every Sunday* — регулярно; *we* — без окончания: *visit*.",
     "wrong": [
      {
       "a": [
        "visits"
       ],
       "why": "*we* — окончание не нужно: *visit*."
      },
      {
       "a": [
        "are visit"
       ],
       "why": "В Present Simple перед глаголом не ставят *are*: *we visit*."
      }
     ],
     "other": "We — без окончания.",
     "retry": {
      "q": "My parents ___ coffee every morning. (drink)",
      "answers": [
       "drink"
      ],
      "why": "*every morning* — регулярно; *my parents* — они: *drink*.",
      "wrong": [
       {
        "a": [
         "drinks"
        ],
        "why": "*my parents* — они: окончание не нужно — *drink*."
       },
       {
        "a": [
         "are drink"
        ],
        "why": "В Present Simple перед глаголом не ставят *are*: *they drink*."
       }
      ],
      "other": "They — без окончания."
     }
    },
    {
     "q": "Ben's mum ___ English at a language school. (teach)",
     "answers": [
      "teaches"
     ],
     "why": "Работа — постоянный факт; после *-ch* — *-es*: *teaches*.",
     "wrong": [
      {
       "a": [
        "teachs"
       ],
       "why": "После *-ch* пишем *-es*: *teaches*."
      },
      {
       "a": [
        "teach"
       ],
       "why": "*Ben's mum* — она: нужно окончание — *teaches*."
      }
     ],
     "other": "Она — окончание; после -ch — -es.",
     "retry": {
      "q": "The bakery near my house ___ at 7 am every day. (open)",
      "answers": [
       "opens"
      ],
      "why": "*every day* — по расписанию каждый день; *the bakery* — it: *opens*.",
      "wrong": [
       {
        "a": [
         "open"
        ],
        "why": "*the bakery* — it: нужно окончание — *opens*."
       },
       {
        "a": [
         "openes"
        ],
        "why": "*-es* — только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *opens*."
       }
      ],
      "other": "It — окончание -s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Постоянные факты",
   "hint": "Постоянный факт — где человек живёт, работает, откуда он, что умеет, что любит. Привычка — то, что он делает регулярно: every Sunday, on Fridays, at the weekend.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят о постоянном факте (а не о привычке).",
     "text": "My aunt Maria lives in Rome. She works at a big museum. Every Sunday she walks along the river, and on Fridays she meets her friends for dinner. She speaks four languages!",
     "ok": [
      3,
      7,
      29
     ],
     "notes": {
      "15": "*walks* — каждое воскресенье: это привычка, а не постоянный факт.",
      "23": "*meets* — по пятницам: это привычка, а не постоянный факт."
     },
     "why": "Постоянные факты: *lives* (где живёт), *works* (где работает), *speaks* (что умеет). А *walks*, *meets* — привычки: every Sunday, on Fridays.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят о постоянном факте (а не о привычке).",
      "text": "My cousin Jack comes from Australia. He works at a hospital in Sydney. He goes surfing at the weekend and usually calls his mum on Sundays. He loves the sea.",
      "ok": [
       3,
       7,
       27
      ],
      "notes": {
       "14": "*goes surfing at the weekend* — каждые выходные: это привычка, а не постоянный факт.",
       "21": "*calls … on Sundays* — по воскресеньям: это привычка, а не постоянный факт."
      },
      "why": "Постоянные факты: *comes from* (откуда он), *works* (где работает), *loves* (что любит). А *goes*, *calls* — привычки: at the weekend, on Sundays."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение в Present Simple из слов. Слова не пропускай.",
   "hint": "Present Simple: he / she / it — V-s (-es, -ies), остальные — V. Перед глаголом не нужны am / is / are. Время (every…, on…, at the weekend) — в конце или в начале.",
   "items": [
    {
     "src": "Jenny / visit / her grandma / every Saturday",
     "task": "Составь предложение.",
     "answers": [
      "Jenny visits her grandma every Saturday.",
      "Every Saturday Jenny visits her grandma."
     ],
     "why": "*every Saturday* — регулярно; *Jenny* — она: *visits*.",
     "wrong": [
      {
       "a": [
        "Jenny visit her grandma every Saturday."
       ],
       "why": "*Jenny* — она: нужно окончание — *visits*."
      },
      {
       "a": [
        "Jenny is visiting her grandma every Saturday."
       ],
       "why": "*every Saturday* — регулярно: Present Simple — *visits*."
      }
     ],
     "other": "Начни так: Jenny visits …",
     "retry": {
      "src": "my brother / watch / cartoons / every morning",
      "task": "Составь предложение.",
      "answers": [
       "My brother watches cartoons every morning.",
       "Every morning my brother watches cartoons."
      ],
      "why": "*every morning* — регулярно; *my brother* — он: *watches* (после -ch — -es).",
      "wrong": [
       {
        "a": [
         "My brother watchs cartoons every morning."
        ],
        "why": "После *-ch* пишем *-es*: *watches*."
       },
       {
        "a": [
         "My brother watch cartoons every morning."
        ],
        "why": "*my brother* — он: нужно окончание — *watches*."
       },
       {
        "a": [
         "My brother is watching cartoons every morning."
        ],
        "why": "*every morning* — регулярно: Present Simple — *watches*."
       }
      ],
      "other": "Начни так: My brother watches …"
     }
    },
    {
     "src": "Mr Smith / teach / Law / at the university",
     "task": "Составь предложение.",
     "answers": [
      "Mr Smith teaches Law at the university."
     ],
     "why": "Работа — постоянный факт; *teach* → *teaches*.",
     "wrong": [
      {
       "a": [
        "Mr Smith teachs Law at the university."
       ],
       "why": "После *-ch* пишем *-es*: *teaches*."
      },
      {
       "a": [
        "Mr Smith teach Law at the university."
       ],
       "why": "*Mr Smith* — он: нужно окончание — *teaches*."
      },
      {
       "a": [
        "Mr Smith is teaching Law at the university."
       ],
       "why": "Работа — постоянный факт: Present Simple — *teaches*."
      }
     ],
     "other": "Начни так: Mr Smith teaches …",
     "retry": {
      "src": "my cousins / live / in Canada",
      "task": "Составь предложение.",
      "answers": [
       "My cousins live in Canada."
      ],
      "why": "Где живут — постоянный факт; *my cousins* — они: *live*.",
      "wrong": [
       {
        "a": [
         "My cousins lives in Canada."
        ],
        "why": "*my cousins* — они: окончание не нужно — *live*."
       },
       {
        "a": [
         "My cousins are living in Canada."
        ],
        "why": "Так говорят о временном («пока живут»). Постоянный факт — Present Simple: *live*."
       }
      ],
      "other": "Начни так: My cousins live …"
     }
    },
    {
     "src": "we / have / a picnic / on Sundays",
     "task": "Составь предложение.",
     "answers": [
      "We have a picnic on Sundays.",
      "On Sundays we have a picnic."
     ],
     "why": "*on Sundays* — регулярно; *we* — без окончания: *have*.",
     "wrong": [
      {
       "a": [
        "We has a picnic on Sundays."
       ],
       "why": "*has* — только для he / she / it. *we* — *have*."
      },
      {
       "a": [
        "We are have a picnic on Sundays."
       ],
       "why": "В Present Simple перед глаголом не ставят *are*: *we have*."
      }
     ],
     "other": "Начни так: We have …",
     "retry": {
      "src": "Grandma / bake / an apple pie / at the weekend",
      "task": "Составь предложение.",
      "answers": [
       "Grandma bakes an apple pie at the weekend.",
       "At the weekend Grandma bakes an apple pie."
      ],
      "why": "*at the weekend* — регулярно; *Grandma* — она: *bakes*.",
      "wrong": [
       {
        "a": [
         "Grandma bake an apple pie at the weekend."
        ],
        "why": "*Grandma* — она: нужно окончание — *bakes*."
       },
       {
        "a": [
         "Grandma is bake an apple pie at the weekend."
        ],
        "why": "В Present Simple перед глаголом не ставят *is*: *bakes*."
       }
      ],
      "other": "Начни так: Grandma bakes …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новый одноклассник",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Работа, дом, традиции и привычки — Present Simple. Один человек — V-s, много — V. Перед глаголом не нужны am / is / are.",
   "items": [
    {
     "names": [
      "Anna",
      "Pablo"
     ],
     "scene": "Анна расспрашивает нового одноклассника Пабло о его семье.",
     "lines": [
      {
       "who": 0,
       "t": "So, Pablo, tell me about your family."
      },
      {
       "who": 1,
       "t": "Well, my parents ___ in a restaurant in the city centre.",
       "opts": [
        {
         "t": "work",
         "why": "Работа — постоянный факт; *my parents* — они: *work*.",
         "ok": true
        },
        {
         "t": "works",
         "why": "*my parents* — они: окончание не нужно — *work*."
        },
        {
         "t": "are work",
         "why": "В Present Simple перед глаголом не ставят *are*: *they work*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And your sister?"
      },
      {
       "who": 1,
       "t": "She ___ at a dance school. She dances every day!",
       "opts": [
        {
         "t": "studies",
         "why": "*she* — окончание; согласная + y → *-ies*: *studies*.",
         "ok": true
        },
        {
         "t": "studys",
         "why": "Согласная *d* + *y* → *-ies*: *studies*."
        },
        {
         "t": "study",
         "why": "*she* — нужно окончание: *studies*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What do you do at the weekend?"
      },
      {
       "who": 1,
       "t": "On Saturdays we ___ to the market with Grandma.",
       "opts": [
        {
         "t": "go",
         "why": "*on Saturdays* — регулярно; *we* — без окончания: *go*.",
         "ok": true
        },
        {
         "t": "goes",
         "why": "*we* — окончание не нужно: *go*."
        },
        {
         "t": "are go",
         "why": "В Present Simple перед глаголом не ставят *are*: *we go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And on Sundays?"
      },
      {
       "who": 1,
       "t": "My grandma ___ paella for the whole family. It's a tradition!",
       "opts": [
        {
         "t": "cooks",
         "why": "Традиция, каждое воскресенье — Present Simple; *my grandma* — она: *cooks*.",
         "ok": true
        },
        {
         "t": "is cooking",
         "why": "*is cooking* — прямо сейчас. А это традиция, каждое воскресенье: *cooks*."
        },
        {
         "t": "cook",
         "why": "*my grandma* — она: нужно окончание — *cooks*."
        }
       ]
      }
     ],
     "why": "Работа, учёба, традиции и привычки — Present Simple: один человек — V-s, много — V.",
     "retry": {
      "names": [
       "Daisy",
       "Omar"
      ],
      "scene": "Дейзи расспрашивает нового одноклассника Омара о его семье.",
      "lines": [
       {
        "who": 0,
        "t": "Tell me about your family, Omar."
       },
       {
        "who": 1,
        "t": "My dad ___ at a hospital. He's a doctor.",
        "opts": [
         {
          "t": "works",
          "why": "Работа — постоянный факт; *my dad* — он: *works*.",
          "ok": true
         },
         {
          "t": "work",
          "why": "*my dad* — он: нужно окончание — *works*."
         },
         {
          "t": "is work",
          "why": "В Present Simple перед глаголом не ставят *is*: *he works*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your mum?"
       },
       {
        "who": 1,
        "t": "She ___ Maths at a college.",
        "opts": [
         {
          "t": "teaches",
          "why": "*she* — окончание; после *-ch* — *-es*: *teaches*.",
          "ok": true
         },
         {
          "t": "teachs",
          "why": "После *-ch* пишем *-es*: *teaches*."
         },
         {
          "t": "teach",
          "why": "*she* — нужно окончание: *teaches*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What do you do in the evenings?"
       },
       {
        "who": 1,
        "t": "My brother and I usually ___ computer games after dinner.",
        "opts": [
         {
          "t": "play",
          "why": "*usually* — привычка; *my brother and I* — мы: *play*.",
          "ok": true
         },
         {
          "t": "plays",
          "why": "*my brother and I* — мы: окончание не нужно — *play*."
         },
         {
          "t": "are play",
          "why": "В Present Simple перед глаголом не ставят *are*: *we play*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what about Eid?"
       },
       {
        "who": 1,
        "t": "Every year we ___ new clothes and visit all our relatives.",
        "opts": [
         {
          "t": "wear",
          "why": "*every year* — традиция; *we* — без окончания: *wear*.",
          "ok": true
         },
         {
          "t": "are wearing",
          "why": "*are wearing* — прямо сейчас. А *every year* — традиция: *wear*."
         },
         {
          "t": "wears",
          "why": "*we* — окончание не нужно: *wear*."
         }
        ]
       }
      ],
      "why": "Работа, традиции и привычки — Present Simple: один человек — V-s, много — V."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Слова-сигналы",
   "say": "Соедини выражение с переводом.",
   "hint": "every — «каждый», on + день недели во множественном числе — «по …», at the weekend — «в выходные».",
   "items": [
    {
     "pairs": [
      {
       "l": "every evening",
       "r": "каждый вечер",
       "why": "*every* — каждый: *every evening* — каждый вечер."
      },
      {
       "l": "at the weekend",
       "r": "в выходные",
       "why": "*at the weekend* — в выходные (британский вариант)."
      },
      {
       "l": "on Fridays",
       "r": "по пятницам",
       "why": "*on* + день недели с *-s* — «по пятницам», каждую пятницу."
      },
      {
       "l": "at night",
       "r": "ночью",
       "why": "*at night* — ночью."
      },
      {
       "l": "every summer",
       "r": "каждое лето",
       "why": "*every summer* — каждое лето."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "every morning",
        "r": "каждое утро",
        "why": "*every morning* — каждое утро."
       },
       {
        "l": "on Sundays",
        "r": "по воскресеньям",
        "why": "*on* + день недели с *-s* — «по воскресеньям»."
       },
       {
        "l": "every day",
        "r": "каждый день",
        "why": "*every day* — каждый день."
       },
       {
        "l": "every month",
        "r": "каждый месяц",
        "why": "*every month* — каждый месяц."
       },
       {
        "l": "every year",
        "r": "каждый год",
        "why": "*every year* — каждый год."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Найди её и исправь.",
   "hint": "Кто делает действие — один или много? Один — V-s (-es, -ies), много — V.",
   "items": [
    {
     "s": "My uncle work in a hotel in Paris.",
     "bad": 2,
     "fix": [
      "works"
     ],
     "why": "*my uncle* — он: *works*.",
     "pick": {
      "5": "*hotel* на месте. Ошибка в глаголе: дядя — он."
     },
     "wrong": [
      {
       "a": [
        "workes"
       ],
       "why": "*-es* — только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *works*."
      }
     ],
     "retry": {
      "s": "Sarah live in a flat near the school.",
      "bad": 1,
      "fix": [
       "lives"
      ],
      "why": "*Sarah* — она: *lives*.",
      "pick": {
       "4": "*flat* на месте. Ошибка в глаголе: Сара — она."
      },
      "wrong": [
       {
        "a": [
         "livs"
        ],
        "why": "К *live* просто добавляем *-s*: *lives*."
       }
      ]
     }
    },
    {
     "s": "Every Saturday we goes to the market.",
     "bad": 3,
     "fix": [
      "go"
     ],
     "why": "*we* — без окончания: *go*.",
     "pick": {
      "1": "*Every Saturday* — на месте. Ошибка в глаголе: we — без окончания."
     },
     "wrong": [
      {
       "a": [
        "gos"
       ],
       "why": "С *we* окончание не нужно совсем: *go*."
      }
     ],
     "retry": {
      "s": "On Sundays my parents sleeps until ten.",
      "bad": 4,
      "fix": [
       "sleep"
      ],
      "why": "*my parents* — они: без окончания — *sleep*.",
      "pick": {
       "1": "*On Sundays* — на месте. Ошибка в глаголе: родители — они."
      },
      "wrong": [
       {
        "a": [
         "sleepes"
        ],
        "why": "*my parents* — они: окончание не нужно совсем — *sleep*."
       }
      ]
     }
    },
    {
     "s": "My grandad teachs History at a college.",
     "bad": 2,
     "fix": [
      "teaches"
     ],
     "why": "После *-ch* пишем *-es*: *teaches*.",
     "pick": {
      "3": "*History* на месте. Ошибка в написании глагола."
     },
     "wrong": [
      {
       "a": [
        "teach"
       ],
       "why": "*my grandad* — он: нужно окончание, и после *-ch* — *-es*: *teaches*."
      }
     ],
     "retry": {
      "s": "Mum finishs work at six every day.",
      "bad": 1,
      "fix": [
       "finishes"
      ],
      "why": "После *-sh* пишем *-es*: *finishes*.",
      "pick": {
       "2": "*work* здесь — «работа», существительное, оно на месте. Ошибка в глаголе."
      },
      "wrong": [
       {
        "a": [
         "finish"
        ],
        "why": "*Mum* — она: нужно окончание, и после *-sh* — *-es*: *finishes*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Регулярно или постоянно?",
   "hint": "Регулярно — повторяется (every…, on Fridays, at the weekend, usually). Постоянно — дом, работа, страна, умения.",
   "items": [
    {
     "q": "О чём это предложение: о регулярном действии или о постоянном факте?",
     "labels": [
      "Регулярно",
      "Постоянно"
     ],
     "why": "Регулярно — привычки и распорядок (every…, on Fridays). Постоянно — где живёт, где работает, откуда, что умеет. И то, и другое — Present Simple.",
     "rows": [
      {
       "s": "My aunt lives in Rome.",
       "ok": false,
       "why": "Где человек живёт — постоянный факт.",
       "brief": "Где живёт — постоянно."
      },
      {
       "s": "We have pizza on Fridays.",
       "ok": true,
       "why": "*on Fridays* — каждую пятницу: это повторяется.",
       "brief": "on Fridays — регулярно."
      },
      {
       "s": "Dad works at a bank.",
       "ok": false,
       "why": "Работа — постоянный факт.",
       "brief": "Работа — постоянно."
      },
      {
       "s": "I walk the dog every morning.",
       "ok": true,
       "why": "*every morning* — каждое утро: распорядок дня.",
       "brief": "every morning — регулярно."
      },
      {
       "s": "Grandpa speaks French.",
       "ok": false,
       "why": "Что человек умеет — постоянный факт.",
       "brief": "Умение — постоянно."
      }
     ],
     "retry": {
      "q": "О чём это предложение: о регулярном действии или о постоянном факте?",
      "labels": [
       "Регулярно",
       "Постоянно"
      ],
      "why": "Регулярно — привычки и распорядок (every…, on Saturdays). Постоянно — где живёт, где работает, откуда, что умеет. И то, и другое — Present Simple.",
      "rows": [
       {
        "s": "My cousin comes from Spain.",
        "ok": false,
        "why": "Откуда человек — постоянный факт.",
        "brief": "Откуда — постоянно."
       },
       {
        "s": "We go skiing every winter.",
        "ok": true,
        "why": "*every winter* — каждую зиму: это повторяется.",
        "brief": "every winter — регулярно."
       },
       {
        "s": "Mr Lee teaches Art at our school.",
        "ok": false,
        "why": "Работа — постоянный факт.",
        "brief": "Работа — постоянно."
       },
       {
        "s": "My sister plays tennis on Tuesdays.",
        "ok": true,
        "why": "*on Tuesdays* — каждый вторник: это повторяется.",
        "brief": "on Tuesdays — регулярно."
       },
       {
        "s": "On Saturdays we clean the house.",
        "ok": true,
        "why": "*on Saturdays* — каждую субботу: это повторяется.",
        "brief": "on Saturdays — регулярно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Present Simple: кто + глагол (V или V-s). am / is / are перед глаголом не нужны. Время (every…, on…) — в начале или в конце.",
   "items": [
    {
     "ru": "По воскресеньям мы обедаем у бабушки.",
     "words": [
      "on",
      "Sundays",
      "we",
      "have",
      "lunch",
      "at",
      "Grandma's"
     ],
     "answer": "On Sundays we have lunch at Grandma's.",
     "why": "*on Sundays* — регулярно: Present Simple — *we have*.",
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "В Present Simple перед глаголом не ставят *are*."
     },
     "alt": [
      "We have lunch at Grandma's on Sundays."
     ],
     "retry": {
      "ru": "Каждое утро папа гуляет с собакой.",
      "words": [
       "every",
       "morning",
       "Dad",
       "walks",
       "the",
       "dog"
      ],
      "answer": "Every morning Dad walks the dog.",
      "why": "*every morning* — регулярно; *Dad* — он: *walks*.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "В Present Simple перед глаголом не ставят *is*."
      },
      "alt": [
       "Dad walks the dog every morning."
      ]
     }
    },
    {
     "ru": "Мой дядя работает в цирке.",
     "words": [
      "my",
      "uncle",
      "works",
      "in",
      "a",
      "circus"
     ],
     "answer": "My uncle works in a circus.",
     "why": "Работа — постоянный факт; *my uncle* — он: *works*.",
     "extra": [
      "work"
     ],
     "extraWhy": {
      "work": "*my uncle* — он: нужна форма с окончанием — *works*."
     },
     "retry": {
      "ru": "Наша учительница живёт рядом со школой.",
      "words": [
       "our",
       "teacher",
       "lives",
       "near",
       "the",
       "school"
      ],
      "answer": "Our teacher lives near the school.",
      "why": "Где живёт — постоянный факт; *our teacher* — она: *lives*.",
      "extra": [
       "live"
      ],
      "extraWhy": {
       "live": "*our teacher* — она: нужна форма с окончанием — *lives*."
      }
     }
    }
   ]
  }
 ]
};
