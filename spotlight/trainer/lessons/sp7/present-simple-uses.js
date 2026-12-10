/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-simple-uses",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Present Simple",
 "title": "Present Simple: every day, I live in…, законы природы",
 "memo": {
  "rule": "*Present Simple* — о том, что *бывает регулярно или всегда*: привычки и распорядок дня, то, что постоянно (где живём, где работаем), и законы природы. Не о том, что происходит прямо сейчас.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Привычка\nповторяется",
     "Steve {p:always} get{o:s} up at 7.\nСтив всегда встаёт в 7."
    ],
    [
     "Постоянно\nживёт, работает",
     "Mark live{o:s} in New Zealand.\nМарк живёт в Новой Зеландии."
    ],
    [
     "Закон природы\nтак всегда",
     "The Moon go{o:es} round the Earth.\nЛуна вращается вокруг Земли."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "",
     "Слова"
    ],
    "rows": [
     [
      "Как часто",
      "{p:always} всегда · {p:usually} обычно · {p:often} часто · {p:sometimes} иногда · {p:never} никогда"
     ],
     [
      "Когда",
      "{p:every day / week / year} · {p:in the morning} · {p:at night} · {p:at the weekend} · {p:on Fridays}"
     ]
    ]
   },
   {
    "title": "Окончание -s",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:he / she / it}\nTom, Mum, water",
      "She walk{o:s} to school.\nWater boil{o:s} at 100°C."
     ],
     [
      "I / you / we / they",
      "We walk to school.\nPlants need water."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The Earth go round the Sun.",
    "good": "The Earth goes round the Sun.",
    "why": "The Earth — «она» (it): нужно окончание *-es*."
   },
   {
    "bad": "Kate is usually walking to school.",
    "good": "Kate usually walks to school.",
    "why": "*usually* — привычка, значит Present Simple, а не -ing."
   },
   {
    "bad": "I usually walks to school.",
    "good": "I usually walk to school.",
    "why": "С *I* окончания -s нет."
   }
  ],
  "remember": "Видишь *always, usually, every day, on Fridays* или говоришь о том, что так *всегда*, — бери Present Simple. С he / she / it — окончание {o:-s}.",
  "note": "Слова always, usually, often, sometimes, never ставим *перед* глаголом: She *often* helps her dad. А после am / is / are: He is *always* late.",
  "examples": [
   {
    "en": "My cousin lives on a farm in Wales.",
    "ru": "Мой двоюродный брат живёт на ферме в Уэльсе."
   },
   {
    "en": "He usually feeds the animals before school.",
    "ru": "Обычно он кормит животных перед школой."
   },
   {
    "en": "We often go to the park at the weekend.",
    "ru": "По выходным мы часто ходим в парк."
   },
   {
    "en": "Water boils at 100°C.",
    "ru": "Вода кипит при 100 °C."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Привычка, распорядок, постоянное, закон природы — Present Simple. С he / she / it — окончание -s.",
   "items": [
    {
     "q": "Kate ___ the cows on her family's farm every morning.",
     "opts": [
      {
       "t": "feeds",
       "ok": true,
       "why": "*every morning* — распорядок дня. Kate — «она», поэтому *feeds* с -s."
      },
      {
       "t": "is feeding",
       "why": "*is feeding* — о том, что происходит прямо сейчас. А every morning — это привычка: *feeds*."
      },
      {
       "t": "feed",
       "why": "Kate — «она» (she): в Present Simple нужно окончание -s — *feeds*."
      }
     ],
     "retry": {
      "q": "My brother ___ his bike to school every day.",
      "opts": [
       {
        "t": "rides",
        "ok": true,
        "why": "*every day* — распорядок дня. My brother — «он», поэтому *rides* с -s."
       },
       {
        "t": "is riding",
        "why": "*is riding* — о том, что происходит прямо сейчас. А every day — это привычка: *rides*."
       },
       {
        "t": "ride",
        "why": "My brother — «он» (he): в Present Simple нужно окончание -s — *rides*."
       }
      ]
     }
    },
    {
     "q": "Water ___ at 0°C.",
     "opts": [
      {
       "t": "freezes",
       "ok": true,
       "why": "Это закон природы — так всегда. Present Simple: *freezes* (water — «она», it)."
      },
      {
       "t": "is freezing",
       "why": "*is freezing* — «замерзает прямо сейчас». А здесь закон природы — так всегда: *freezes*."
      },
      {
       "t": "freeze",
       "why": "Water — «она» (it): нужно окончание -s — *freezes*."
      }
     ],
     "retry": {
      "q": "The Sun ___ in the east.",
      "opts": [
       {
        "t": "rises",
        "ok": true,
        "why": "Это закон природы — так всегда. Present Simple: *rises* (the Sun — «оно», it)."
       },
       {
        "t": "is rising",
        "why": "*is rising* — «встаёт прямо сейчас». А здесь закон природы — так всегда: *rises*."
       },
       {
        "t": "rise",
        "why": "The Sun — «оно» (it): нужно окончание -s — *rises*."
       }
      ]
     }
    },
    {
     "q": "My uncle is a vet. He ___ in a small village in Scotland.",
     "opts": [
      {
       "t": "lives",
       "ok": true,
       "why": "Где человек живёт — это постоянно, надолго: *lives*."
      },
      {
       "t": "is living",
       "why": "*is living* — «живёт там сейчас, на время». А дядя живёт в деревне постоянно: *lives*."
      },
      {
       "t": "live",
       "why": "He — «он»: нужно окончание -s — *lives*."
      }
     ],
     "retry": {
      "q": "Mr Green ___ as a bus driver in London. He loves his job.",
      "opts": [
       {
        "t": "works",
        "ok": true,
        "why": "Где и кем человек работает — это постоянно: *works*."
       },
       {
        "t": "is working",
        "why": "*is working* — «работает сейчас, на время». А это его постоянная работа: *works*."
       },
       {
        "t": "work",
        "why": "Mr Green — «он»: нужно окончание -s — *works*."
       }
      ]
     }
    },
    {
     "q": "We never ___ the underground — it's too crowded.",
     "opts": [
      {
       "t": "take",
       "ok": true,
       "why": "*never* — слово-подсказка привычки. С we окончания нет: *take*."
      },
      {
       "t": "takes",
       "why": "Окончание -s бывает только с he / she / it. С *we* — *take*."
      },
      {
       "t": "are taking",
       "why": "*never* говорит о привычке, а не о том, что сейчас: *take*."
      }
     ],
     "retry": {
      "q": "I usually ___ my homework after dinner.",
      "opts": [
       {
        "t": "do",
        "ok": true,
        "why": "*usually* — слово-подсказка привычки. С I окончания нет: *do*."
       },
       {
        "t": "does",
        "why": "Окончание -s (-es) бывает только с he / she / it. С *I* — *do*."
       },
       {
        "t": "am doing",
        "why": "*usually* говорит о привычке, а не о том, что сейчас: *do*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Почему здесь Present Simple?",
   "say": "Разложи предложения по значениям.",
   "hint": "Это повторяется (каждый день, часто)? Это так надолго (живёт, работает)? Или это так всегда и везде в природе?",
   "items": [
    {
     "cols": [
      "Привычка, распорядок",
      "Постоянно",
      "Закон природы"
     ],
     "why": "Все три значения — Present Simple: то, что повторяется, то, что постоянно, и то, что верно всегда.",
     "cards": [
      {
       "t": "I get up at 7 o'clock on weekdays.",
       "c": 0,
       "why": "*on weekdays* — повторяется каждый будний день: распорядок."
      },
      {
       "t": "Steve lives in a flat in New York.",
       "c": 1,
       "why": "Где человек живёт — это постоянно, надолго."
      },
      {
       "t": "Plants need water and light.",
       "c": 2,
       "why": "Это так всегда для всех растений — закон природы."
      },
      {
       "t": "My mum works in a hospital.",
       "c": 1,
       "why": "Где человек работает — это постоянно, не на время."
      },
      {
       "t": "We often go to the park at the weekend.",
       "c": 0,
       "why": "*often, at the weekend* — повторяется: привычка."
      },
      {
       "t": "The Earth goes round the Sun.",
       "c": 2,
       "why": "Так всегда — закон природы."
      }
     ],
     "retry": {
      "cols": [
       "Привычка, распорядок",
       "Постоянно",
       "Закон природы"
      ],
      "why": "Все три значения — Present Simple: то, что повторяется, то, что постоянно, и то, что верно всегда.",
      "cards": [
       {
        "t": "Tom feeds the chickens every evening.",
        "c": 0,
        "why": "*every evening* — повторяется каждый вечер: распорядок."
       },
       {
        "t": "My grandparents live in a quiet village.",
        "c": 1,
        "why": "Где люди живут — это постоянно, надолго."
       },
       {
        "t": "Water boils at 100°C.",
        "c": 2,
        "why": "Так всегда — закон природы."
       },
       {
        "t": "Our neighbour teaches at the local school.",
        "c": 1,
        "why": "Где человек работает — это постоянно."
       },
       {
        "t": "Kelly always walks to school.",
        "c": 0,
        "why": "*always* — повторяется каждый день: привычка."
       },
       {
        "t": "The Moon goes round the Earth.",
        "c": 2,
        "why": "Так всегда — закон природы."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "С he / she / it — окончание -s (после ch, sh, s, x, o — -es). С I / you / we / they — без окончания.",
   "items": [
    {
     "q": "Snow ___ (melt) when it gets warm.",
     "answers": [
      "melts"
     ],
     "why": "Это закон природы, а snow — «он» (it): *melts*.",
     "wrong": [
      {
       "a": [
        "melt"
       ],
       "why": "Snow — «он» (it): нужно окончание -s — *melts*."
      },
      {
       "a": [
        "is melting"
       ],
       "why": "*is melting* — «тает прямо сейчас». Здесь закон природы — так всегда: *melts*."
      }
     ],
     "other": "Нужен Present Simple: snow — это it.",
     "retry": {
      "q": "Hot air ___ (rise).",
      "answers": [
       "rises"
      ],
      "why": "Это закон природы, а hot air — «он» (it): *rises*.",
      "wrong": [
       {
        "a": [
         "rise"
        ],
        "why": "Hot air — «он» (it): нужно окончание -s — *rises*."
       },
       {
        "a": [
         "is rising"
        ],
        "why": "*is rising* — «поднимается прямо сейчас». Здесь закон природы — так всегда: *rises*."
       }
      ],
      "other": "Нужен Present Simple: hot air — это it."
     }
    },
    {
     "q": "My cousins ___ (live) on a farm in Wales.",
     "answers": [
      "live"
     ],
     "why": "Где люди живут — постоянно. My cousins — «они»: *live* без -s.",
     "wrong": [
      {
       "a": [
        "lives"
       ],
       "why": "My cousins — много, «они» (they): без -s — *live*."
      },
      {
       "a": [
        "are living"
       ],
       "why": "*are living* — «живут там на время». А здесь их постоянный дом: *live*."
      }
     ],
     "other": "Нужен Present Simple: cousins — это they.",
     "retry": {
      "q": "Our grandparents ___ (have) a big house in the country.",
      "answers": [
       "have"
      ],
      "why": "Это постоянно, а grandparents — «они»: *have*.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "*has* — только с he / she / it. Grandparents — «они»: *have*."
       },
       {
        "a": [
         "are having"
        ],
        "why": "*have* в значении «иметь, владеть» в форме -ing не бывает. Это постоянно: *have*."
       }
      ],
      "other": "Нужен Present Simple: grandparents — это they."
     }
    },
    {
     "q": "Jack usually ___ (watch) TV after dinner.",
     "answers": [
      "watches"
     ],
     "why": "*usually* — привычка. Jack — «он», а после ch пишем *-es*: *watches*.",
     "wrong": [
      {
       "a": [
        "watchs"
       ],
       "why": "После *ch* пишем -es: *watches*."
      },
      {
       "a": [
        "watch"
       ],
       "why": "Jack — «он» (he): нужно окончание -es — *watches*."
      },
      {
       "a": [
        "is watching"
       ],
       "why": "*usually* — привычка, а не «сейчас»: *watches*."
      }
     ],
     "other": "Нужен Present Simple: Jack — это he.",
     "retry": {
      "q": "Emma often ___ (go) to the cinema at the weekend.",
      "answers": [
       "goes"
      ],
      "why": "*often* — привычка. Emma — «она», а после o пишем *-es*: *goes*.",
      "wrong": [
       {
        "a": [
         "gos"
        ],
        "why": "После *o* пишем -es: *goes*."
       },
       {
        "a": [
         "go"
        ],
        "why": "Emma — «она» (she): нужно окончание -es — *goes*."
       },
       {
        "a": [
         "is going"
        ],
        "why": "*often* — привычка, а не «сейчас»: *goes*."
       }
      ],
      "other": "Нужен Present Simple: Emma — это she."
     }
    },
    {
     "q": "I ___ (visit) my grandparents every summer.",
     "answers": [
      "visit"
     ],
     "why": "*every summer* — повторяется каждый год. С I окончания нет: *visit*.",
     "wrong": [
      {
       "a": [
        "visits"
       ],
       "why": "С *I* окончания -s нет: *visit*."
      },
      {
       "a": [
        "am visiting"
       ],
       "why": "*every summer* — повторяется, а не «сейчас»: *visit*."
      }
     ],
     "other": "Нужен Present Simple: с I — без окончания.",
     "retry": {
      "q": "They ___ (play) football on Saturdays.",
      "answers": [
       "play"
      ],
      "why": "*on Saturdays* — повторяется каждую субботу. С they окончания нет: *play*.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "С *they* окончания -s нет: *play*."
       },
       {
        "a": [
         "are playing"
        ],
        "why": "*on Saturdays* — повторяется, а не «сейчас»: *play*."
       }
      ],
      "other": "Нужен Present Simple: с they — без окончания."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Как часто?",
   "hint": "Ищи слова always, usually, often, sometimes, never. Они стоят перед глаголом.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, *как часто* это бывает.",
     "why": "always, usually, often, sometimes, never показывают, как часто что-то бывает. Рядом с ними — Present Simple.",
     "text": "Ben lives on a farm. He always gets up at six. He usually feeds the animals before school. He often helps his dad in the fields. He never feels bored in the country.",
     "ok": [
      6,
      12,
      19,
      27
     ],
     "notes": {
      "6": "*always* — «всегда».",
      "12": "*usually* — «обычно».",
      "19": "*often* — «часто».",
      "27": "*never* — «никогда».",
      "1": "*lives* — глагол, а не слово «как часто». Отмечай слова вроде always, often.",
      "10": "*at six* — «во сколько», а не «как часто»."
     },
     "retry": {
      "task": "Нажми на все слова, которые говорят, *как часто* это бывает.",
      "why": "always, usually, often, sometimes, never показывают, как часто что-то бывает. Рядом с ними — Present Simple.",
      "text": "Lucy lives in a big city. She usually takes the underground to school. She sometimes walks with her friends. She never goes by car. Her dad always says the traffic is terrible.",
      "ok": [
       7,
       14,
       20,
       26
      ],
      "notes": {
       "7": "*usually* — «обычно».",
       "14": "*sometimes* — «иногда».",
       "20": "*never* — «никогда».",
       "26": "*always* — «всегда».",
       "1": "*lives* — глагол, а не слово «как часто». Отмечай слова вроде always, often.",
       "31": "*terrible* — «ужасный», это не слово «как часто»."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Город или деревня?",
   "hint": "Говорят о том, что бывает каждый день и что так всегда, — Present Simple. С he / she / it — окончание -s.",
   "items": [
    {
     "names": [
      "Max",
      "Anna"
     ],
     "scene": "Макс живёт в Лондоне, а его двоюродная сестра Анна — на ферме. Они рассказывают друг другу, как живут.",
     "lines": [
      {
       "who": 0,
       "t": "So, Anna, what do you do every morning?"
      },
      {
       "who": 1,
       "t": "I ___ up at six and help Mum with the animals.",
       "opts": [
        {
         "t": "get",
         "ok": true,
         "why": "*every morning* — распорядок дня. С I — без -s: *get*."
        },
        {
         "t": "am getting",
         "why": "Анна рассказывает, что бывает каждое утро, а не что происходит сейчас: *get*."
        },
        {
         "t": "gets",
         "why": "Окончание -s — только с he / she / it. С *I* — *get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! In London I ___ the underground to school. It's always crowded!",
       "opts": [
        {
         "t": "take",
         "ok": true,
         "why": "Как Макс ездит в школу — это распорядок. С I — без -s: *take*."
        },
        {
         "t": "takes",
         "why": "Окончание -s — только с he / she / it. С *I* — *take*."
        },
        {
         "t": "am taking",
         "why": "Макс говорит о том, что бывает каждый день, а не прямо сейчас: *take*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's very quiet here. Our nearest neighbours ___ five kilometres away!",
       "opts": [
        {
         "t": "live",
         "ok": true,
         "why": "Где живут соседи — это постоянно. Neighbours — «они»: *live* без -s."
        },
        {
         "t": "lives",
         "why": "Neighbours — много, «они» (they): без -s — *live*."
        },
        {
         "t": "are living",
         "why": "Соседи живут там не на время, а постоянно: *live*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what do you do in the evenings?"
      },
      {
       "who": 1,
       "t": "In winter the sun ___ early, so we usually read or play board games.",
       "opts": [
        {
         "t": "sets",
         "ok": true,
         "why": "Зимой солнце садится рано — так всегда, это закон природы: *sets* (the sun — it)."
        },
        {
         "t": "is setting",
         "why": "*is setting* — «садится прямо сейчас». А Анна говорит, как бывает зимой всегда: *sets*."
        },
        {
         "t": "set",
         "why": "The sun — «оно» (it): нужно окончание -s — *sets*."
        }
       ]
      }
     ],
     "why": "Анна и Макс рассказывают о распорядке дня, о том, что постоянно, и о том, что бывает всегда, — это Present Simple.",
     "retry": {
      "names": [
       "Lily",
       "Sam"
      ],
      "scene": "Лили живёт в Нью-Йорке, а Сэм — в маленькой деревне. Они переписываются в чате.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, how do you get to school?"
       },
       {
        "who": 1,
        "t": "I usually ___ my bike. The school is near my house.",
        "opts": [
         {
          "t": "ride",
          "ok": true,
          "why": "*usually* — привычка. С I — без -s: *ride*."
         },
         {
          "t": "rides",
          "why": "Окончание -s — только с he / she / it. С *I* — *ride*."
         },
         {
          "t": "am riding",
          "why": "*usually* — привычка, а не «сейчас»: *ride*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! My dad ___ me to school every day, and we always get stuck in traffic.",
        "opts": [
         {
          "t": "drives",
          "ok": true,
          "why": "*every day* — распорядок. My dad — «он»: *drives*."
         },
         {
          "t": "drive",
          "why": "My dad — «он» (he): нужно окончание -s — *drives*."
         },
         {
          "t": "is driving",
          "why": "*every day* — повторяется, а не происходит прямо сейчас: *drives*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Here everybody ___ everybody. It's a very friendly village.",
        "opts": [
         {
          "t": "knows",
          "ok": true,
          "why": "Это так постоянно. *Everybody* — как he / she, поэтому *knows* с -s."
         },
         {
          "t": "know",
          "why": "*Everybody* («все») по-английски — как he / she: нужно -s — *knows*."
         },
         {
          "t": "is knowing",
          "why": "*know* («знать») в форме -ing не бывает. Это постоянно: *knows*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you go skating in winter?"
       },
       {
        "who": 1,
        "t": "Yes! Water ___ at zero degrees, so in January we skate on our pond.",
        "opts": [
         {
          "t": "freezes",
          "ok": true,
          "why": "Вода замерзает при нуле — закон природы: *freezes* (water — it)."
         },
         {
          "t": "freeze",
          "why": "Water — «она» (it): нужно окончание -es — *freezes*."
         },
         {
          "t": "is freezing",
          "why": "*is freezing* — «замерзает прямо сейчас». А это закон природы: *freezes*."
         }
        ]
       }
      ],
      "why": "Лили и Сэм рассказывают о распорядке дня, о том, что постоянно, и о законах природы — это Present Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Из «сейчас» — в привычку",
   "say": "Перепиши предложение так, чтобы оно было о привычке. Слово в скобках поставь в предложение, а now убери.",
   "hint": "Привычка — Present Simple: am / is / are и -ing уходят. С he / she / it — окончание -s. usually, always — перед глаголом.",
   "items": [
    {
     "src": "Tom is walking the dog now. (every evening)",
     "task": "Начни так: Tom …",
     "answers": [
      "Tom walks the dog every evening.",
      "Every evening Tom walks the dog."
     ],
     "why": "*every evening* — привычка: Present Simple. Tom — «он»: *walks*.",
     "wrong": [
      {
       "a": [
        "Tom is walking the dog every evening."
       ],
       "why": "*is walking* — о том, что сейчас. Для привычки нужен Present Simple: *walks*."
      },
      {
       "a": [
        "Tom walk the dog every evening."
       ],
       "why": "Tom — «он» (he): нужно окончание -s — *walks*."
      }
     ],
     "other": "Схема: Tom + глагол с -s + the dog every evening.",
     "retry": {
      "src": "Mum is making pancakes now. (on Sundays)",
      "task": "Начни так: Mum …",
      "answers": [
       "Mum makes pancakes on Sundays.",
       "On Sundays Mum makes pancakes."
      ],
      "why": "*on Sundays* — привычка: Present Simple. Mum — «она»: *makes*.",
      "wrong": [
       {
        "a": [
         "Mum is making pancakes on Sundays."
        ],
        "why": "*is making* — о том, что сейчас. Для привычки нужен Present Simple: *makes*."
       },
       {
        "a": [
         "Mum make pancakes on Sundays."
        ],
        "why": "Mum — «она» (she): нужно окончание -s — *makes*."
       }
      ],
      "other": "Схема: Mum + глагол с -s + pancakes on Sundays."
     }
    },
    {
     "src": "We are playing tennis now. (on Saturdays)",
     "task": "Начни так: We …",
     "answers": [
      "We play tennis on Saturdays.",
      "On Saturdays we play tennis."
     ],
     "why": "*on Saturdays* — привычка: Present Simple. С we окончания нет: *play*.",
     "wrong": [
      {
       "a": [
        "We plays tennis on Saturdays."
       ],
       "why": "С *we* окончания -s нет: *play*."
      },
      {
       "a": [
        "We are playing tennis on Saturdays."
       ],
       "why": "*are playing* — о том, что сейчас. Для привычки нужен Present Simple: *play*."
      }
     ],
     "other": "Схема: We + глагол без окончания + tennis on Saturdays.",
     "retry": {
      "src": "The children are swimming in the lake now. (every summer)",
      "task": "Начни так: The children …",
      "answers": [
       "The children swim in the lake every summer.",
       "Every summer the children swim in the lake."
      ],
      "why": "*every summer* — повторяется каждый год: Present Simple. Children — «они»: *swim*.",
      "wrong": [
       {
        "a": [
         "The children swims in the lake every summer."
        ],
        "why": "Children — много, «они»: без -s — *swim*."
       },
       {
        "a": [
         "The children are swimming in the lake every summer."
        ],
        "why": "*are swimming* — о том, что сейчас. Для привычки нужен Present Simple: *swim*."
       }
      ],
      "other": "Схема: The children + глагол без окончания + in the lake every summer."
     }
    },
    {
     "src": "Kate is cycling to school now. (usually)",
     "task": "Начни так: Kate …",
     "answers": [
      "Kate usually cycles to school.",
      "Usually Kate cycles to school."
     ],
     "why": "*usually* — привычка, ставим перед глаголом: Kate *usually cycles*.",
     "wrong": [
      {
       "a": [
        "Kate cycles usually to school."
       ],
       "why": "*usually* ставим перед глаголом: Kate *usually cycles* to school."
      },
      {
       "a": [
        "Kate is usually cycling to school."
       ],
       "why": "*usually* — привычка: Present Simple — *usually cycles*."
      },
      {
       "a": [
        "Kate usually cycle to school."
       ],
       "why": "Kate — «она»: нужно окончание -s — *cycles*."
      }
     ],
     "other": "Схема: Kate + usually + глагол с -s + to school.",
     "retry": {
      "src": "Dad is cooking dinner now. (always)",
      "task": "Начни так: Dad …",
      "answers": [
       "Dad always cooks dinner."
      ],
      "why": "*always* — привычка, ставим перед глаголом: Dad *always cooks*.",
      "wrong": [
       {
        "a": [
         "Dad cooks always dinner."
        ],
        "why": "*always* ставим перед глаголом: Dad *always cooks* dinner."
       },
       {
        "a": [
         "Dad is always cooking dinner."
        ],
        "why": "Здесь нужна просто привычка — Present Simple: *always cooks*."
       },
       {
        "a": [
         "Dad always cook dinner."
        ],
        "why": "Dad — «он»: нужно окончание -s — *cooks*."
       }
      ],
      "other": "Схема: Dad + always + глагол с -s + dinner."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли выбрано время?",
   "hint": "Привычка (usually, every…), постоянное и законы природы — Present Simple, а не -ing.",
   "items": [
    {
     "q": "Прочитай предложения. Правильно ли они составлены?",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "Water boils at 100°C.",
       "ok": true,
       "why": "Закон природы — Present Simple: *boils*. Всё верно.",
       "brief": "Закон природы — Present Simple."
      },
      {
       "s": "The Moon is going round the Earth.",
       "ok": false,
       "why": "Это закон природы, так всегда: The Moon *goes* round the Earth.",
       "brief": "Закон природы — goes."
      },
      {
       "s": "We usually have lunch at school.",
       "ok": true,
       "why": "*usually* — привычка, Present Simple: *have*. Всё верно.",
       "brief": "usually — Present Simple."
      },
      {
       "s": "My dad is usually working on Saturdays.",
       "ok": false,
       "why": "*usually* — привычка: My dad *usually works* on Saturdays.",
       "brief": "usually — works."
      },
      {
       "s": "Lucy lives in a small town near Oxford.",
       "ok": true,
       "why": "Где человек живёт — постоянно: *lives*. Всё верно.",
       "brief": "Постоянное — lives."
      },
      {
       "s": "Every winter the birds are flying south.",
       "ok": false,
       "why": "*every winter* — повторяется каждый год: the birds *fly* south.",
       "brief": "every winter — fly."
      }
     ],
     "why": "Привычки, постоянное и законы природы — Present Simple. Форма с -ing здесь не подходит.",
     "retry": {
      "q": "Прочитай предложения. Правильно ли они составлены?",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "The Sun rises in the east.",
        "ok": true,
        "why": "Закон природы — Present Simple: *rises*. Всё верно.",
        "brief": "Закон природы — Present Simple."
       },
       {
        "s": "Cows are giving us milk.",
        "ok": false,
        "why": "Это так всегда, общая истина: Cows *give* us milk.",
        "brief": "Так всегда — give."
       },
       {
        "s": "I often visit my grandma at the weekend.",
        "ok": true,
        "why": "*often* — привычка, Present Simple: *visit*. Всё верно.",
        "brief": "often — Present Simple."
       },
       {
        "s": "Kate is never eating meat.",
        "ok": false,
        "why": "*never* — привычка: Kate *never eats* meat.",
        "brief": "never — eats."
       },
       {
        "s": "My uncle works on a farm.",
        "ok": true,
        "why": "Где человек работает — постоянно: *works*. Всё верно.",
        "brief": "Постоянное — works."
       },
       {
        "s": "Every morning I am brushing my teeth.",
        "ok": false,
        "why": "*every morning* — распорядок дня: Every morning I *brush* my teeth.",
        "brief": "every morning — brush."
       }
      ],
      "why": "Привычки, постоянное и законы природы — Present Simple. Форма с -ing здесь не подходит."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь окончание: he / she / it — с -s, I / you / we / they — без -s.",
   "items": [
    {
     "s": "My sister always get up before me.",
     "bad": 3,
     "fix": [
      "gets"
     ],
     "why": "My sister — «она»: *gets*.",
     "wrong": [
      {
       "a": [
        "getting"
       ],
       "why": "Здесь нужна привычка (always) — Present Simple: *gets*."
      }
     ],
     "pick": {
      "2": "*always* стоит на месте — перед глаголом. Ошибка в другом слове."
     },
     "retry": {
      "s": "Our teacher often give us interesting projects.",
      "bad": 3,
      "fix": [
       "gives"
      ],
      "why": "Our teacher — «он» или «она»: *gives*.",
      "wrong": [
       {
        "a": [
         "giving"
        ],
        "why": "Здесь нужна привычка (often) — Present Simple: *gives*."
       }
      ],
      "pick": {
       "2": "*often* стоит на месте — перед глаголом. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "Plants needs water to grow.",
     "bad": 1,
     "fix": [
      "need"
     ],
     "why": "Plants — много, «они»: без -s — *need*.",
     "wrong": [
      {
       "a": [
        "needing"
       ],
       "why": "Это закон природы — Present Simple: *need*."
      }
     ],
     "retry": {
      "s": "Birds builds nests in spring.",
      "bad": 1,
      "fix": [
       "build"
      ],
      "why": "Birds — много, «они»: без -s — *build*.",
      "wrong": [
       {
        "a": [
         "building"
        ],
        "why": "Это бывает каждую весну — Present Simple: *build*."
       }
      ]
     }
    },
    {
     "s": "The Earth go round the Sun.",
     "bad": 2,
     "fix": [
      "goes"
     ],
     "why": "The Earth — «она» (it): *goes*.",
     "wrong": [
      {
       "a": [
        "gos"
       ],
       "why": "После *o* пишем -es: *goes*."
      }
     ],
     "retry": {
      "s": "The Volga flow into the Caspian Sea.",
      "bad": 2,
      "fix": [
       "flows"
      ],
      "why": "The Volga — «она» (it): *flows*.",
      "wrong": [
       {
        "a": [
         "flowing"
        ],
        "why": "Это так всегда — Present Simple: *flows*."
       }
      ]
     }
    },
    {
     "s": "I usually walks to school.",
     "bad": 2,
     "fix": [
      "walk"
     ],
     "why": "С *I* окончания -s нет: *walk*.",
     "wrong": [
      {
       "a": [
        "walking"
       ],
       "why": "*usually* — привычка, Present Simple: *walk*."
      }
     ],
     "pick": {
      "1": "*usually* стоит на месте — перед глаголом. Ошибка в другом слове."
     },
     "retry": {
      "s": "We often watches films on Friday evenings.",
      "bad": 2,
      "fix": [
       "watch"
      ],
      "why": "С *we* окончания нет: *watch*.",
      "wrong": [
       {
        "a": [
         "watching"
        ],
        "why": "*often* — привычка, Present Simple: *watch*."
       }
      ],
      "pick": {
       "1": "*often* стоит на месте — перед глаголом. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Закон природы — так всегда и у всех. Привычка — то, что повторяет конкретный человек.",
   "items": [
    {
     "q": "Четыре предложения — о законах природы и о том, что верно всегда. Одно — о привычке человека. Найди его.",
     "cards": [
      {
       "t": "Water boils at 100°C.",
       "why": "Подходит: так всегда — закон природы."
      },
      {
       "t": "The Sun rises in the east.",
       "why": "Подходит: так всегда — закон природы."
      },
      {
       "t": "My dad drinks coffee every morning.",
       "ok": true,
       "why": "Это привычка одного человека (every morning), а не закон природы."
      },
      {
       "t": "Ice melts in the sun.",
       "why": "Подходит: так всегда — закон природы."
      },
      {
       "t": "Cats see well in the dark.",
       "why": "Подходит: это верно для всех кошек — общая истина."
      }
     ],
     "why": "Все пять предложений — Present Simple, но значение разное: законы природы и привычка.",
     "retry": {
      "q": "Четыре предложения — о законах природы и о том, что верно всегда. Одно — о привычке человека. Найди его.",
      "cards": [
       {
        "t": "Snow melts when it gets warm.",
        "why": "Подходит: так всегда — закон природы."
       },
       {
        "t": "The Earth goes round the Sun.",
        "why": "Подходит: так всегда — закон природы."
       },
       {
        "t": "Kelly goes swimming on Fridays.",
        "ok": true,
        "why": "Это привычка одного человека (on Fridays), а не закон природы."
       },
       {
        "t": "Hot air rises.",
        "why": "Подходит: так всегда — закон природы."
       },
       {
        "t": "Plants need light.",
        "why": "Подходит: это верно для всех растений — закон природы."
       }
      ],
      "why": "Все пять предложений — Present Simple, но значение разное: законы природы и привычка."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Привычка и закон природы — Present Simple. often, always — перед глаголом. С he / she / it — окончание -s.",
   "items": [
    {
     "ru": "Мой папа часто работает по выходным.",
     "words": [
      "My",
      "dad",
      "often",
      "works",
      "at",
      "the",
      "weekend"
     ],
     "extra": [
      "working"
     ],
     "answer": "My dad often works at the weekend.",
     "alt": [
      "At the weekend my dad often works.",
      "Often my dad works at the weekend."
     ],
     "why": "Привычка (often) — Present Simple: *works*. often — перед глаголом.",
     "extraWhy": {
      "working": "*working* — для того, что происходит сейчас. Привычка — Present Simple: *works*."
     },
     "other": "Схема: кто + often + глагол с -s + когда.",
     "retry": {
      "ru": "Моя сестра всегда ходит в школу пешком.",
      "words": [
       "My",
       "sister",
       "always",
       "walks",
       "to",
       "school"
      ],
      "extra": [
       "walking"
      ],
      "answer": "My sister always walks to school.",
      "why": "Привычка (always) — Present Simple: *walks*. always — перед глаголом.",
      "extraWhy": {
       "walking": "*walking* — для того, что происходит сейчас. Привычка — Present Simple: *walks*."
      },
      "other": "Схема: кто + always + глагол с -s + куда."
     }
    },
    {
     "ru": "Луна вращается вокруг Земли.",
     "words": [
      "The",
      "Moon",
      "goes",
      "round",
      "the",
      "Earth"
     ],
     "extra": [
      "go"
     ],
     "answer": "The Moon goes round the Earth.",
     "why": "Закон природы — Present Simple. The Moon — «она» (it): *goes*.",
     "extraWhy": {
      "go": "The Moon — «она» (it): нужно окончание -es — *goes*."
     },
     "other": "Схема: The Moon + глагол с -es + round the Earth.",
     "retry": {
      "ru": "Солнце садится на западе.",
      "words": [
       "The",
       "Sun",
       "sets",
       "in",
       "the",
       "west"
      ],
      "extra": [
       "set"
      ],
      "answer": "The Sun sets in the west.",
      "why": "Закон природы — Present Simple. The Sun — «оно» (it): *sets*.",
      "extraWhy": {
       "set": "The Sun — «оно» (it): нужно окончание -s — *sets*."
      },
      "other": "Схема: The Sun + глагол с -s + in the west."
     }
    }
   ]
  }
 ]
};
