/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-simple-uses",
 "grade": 5,
 "group": "10+",
 "module": "Module 5 · World animals",
 "topic": "Present Simple",
 "title": "Present Simple: привычки, постоянное, законы природы",
 "memo": {
  "rule": "*Present Simple* — не про «прямо сейчас», а про то, что бывает *регулярно*, что *так есть постоянно* и что *правда для всех*.",
  "table": {
   "head": [
    "Когда",
    "Как узнать",
    "Пример"
   ],
   "rows": [
    [
     "*Привычки, распорядок дня* — делаем регулярно",
     "{p:every day}, {p:on Sundays}, {p:at night}; always, usually, often, sometimes, never",
     "I {b:get up} at seven {p:every day}.\nЯ встаю в семь каждый день."
    ],
    [
     "*Постоянное* — так есть, не на день-два",
     "где живёт, где работает, что любит",
     "My uncle {b:lives} in London.\nМой дядя живёт в Лондоне."
    ],
    [
     "*Законы природы* — правда для всех и всегда",
     "солнце, вода, растения, животные",
     "The sun {b:rises} in the east.\nСолнце встаёт на востоке."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Every day I am go to school.",
    "good": "Every day I go to school.",
    "why": "В Present Simple *am / is / are* перед глаголом не ставим."
   },
   {
    "bad": "Water boil at 100 degrees.",
    "good": "Water boils at 100 degrees.",
    "why": "Вода — это *it*, нужно {o:-s}."
   },
   {
    "bad": "Bees makes honey.",
    "good": "Bees make honey.",
    "why": "Пчёл много — *they*, без -s."
   }
  ],
  "remember": "Во всех трёх случаях форма одна: глагол как в словаре, а после *he, she, it* — с {o:-s / -es}.",
  "note": "Слова-подсказки *always, usually, often, sometimes, never* («всегда, обычно, часто, иногда, никогда») и *every day, at night, on Sundays* часто стоят рядом с Present Simple.",
  "examples": [
   {
    "en": "Tom plays football every Saturday.",
    "ru": "Том играет в футбол каждую субботу."
   },
   {
    "en": "My aunt works in a hospital.",
    "ru": "Моя тётя работает в больнице."
   },
   {
    "en": "Bats sleep in the day and hunt at night.",
    "ru": "Летучие мыши спят днём и охотятся ночью."
   },
   {
    "en": "Water boils at 100 degrees.",
    "ru": "Вода кипит при 100 градусах."
   },
   {
    "en": "The Earth goes round the Sun.",
    "ru": "Земля вращается вокруг Солнца."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что это значит?",
   "say": "Прочитай предложение и выбери, что оно значит.",
   "hint": "Present Simple — это привычка, постоянное состояние или закон природы. «Прямо сейчас» или «только сегодня» он не значит.",
   "items": [
    {
     "q": "*My uncle lives in Spain.*",
     "opts": [
      {
       "t": "Дядя живёт в Испании постоянно, там его дом.",
       "ok": true,
       "why": "*lives* в Present Simple — постоянное: дядя там живёт, это не на день-два."
      },
      {
       "t": "Дядя сейчас ненадолго приехал в Испанию.",
       "why": "«Сейчас, ненадолго» Present Simple не значит. *lives* — живёт там постоянно."
      },
      {
       "t": "Дядя каждый день ездит в Испанию.",
       "why": "*lives* — «живёт», а не «ездит». Это постоянное: там его дом."
      }
     ],
     "retry": {
      "q": "*Kate's mum works at a school.*",
      "opts": [
       {
        "t": "Мама Кейт работает в школе — это её постоянная работа.",
        "ok": true,
        "why": "*works* в Present Simple — постоянное: это её работа."
       },
       {
        "t": "Мама Кейт пришла в школу только сегодня.",
        "why": "«Только сегодня» Present Simple не значит. *works* — это её постоянная работа."
       },
       {
        "t": "Мама Кейт будет работать в школе.",
        "why": "Это не про будущее. *works* — она работает там сейчас и вообще, постоянно."
       }
      ]
     }
    },
    {
     "q": "*Bees make honey.*",
     "opts": [
      {
       "t": "Пчёлы делают мёд — так всегда, это закон природы.",
       "ok": true,
       "why": "Present Simple — правда о пчёлах вообще, всегда и везде."
      },
      {
       "t": "Пчёлы делают мёд прямо сейчас.",
       "why": "«Прямо сейчас» Present Simple не значит. Это правда о пчёлах вообще."
      },
      {
       "t": "Пчёлы делали мёд раньше.",
       "why": "Это не про прошлое. *make* — правда о пчёлах всегда."
      }
     ],
     "retry": {
      "q": "*The sun sets in the west.*",
      "opts": [
       {
        "t": "Солнце всегда садится на западе — это закон природы.",
        "ok": true,
        "why": "Present Simple — правда для всех и всегда."
       },
       {
        "t": "Солнце садится на западе только сегодня.",
        "why": "«Только сегодня» Present Simple не значит. Солнце садится на западе всегда."
       },
       {
        "t": "Солнце садилось на западе давным-давно.",
        "why": "Это не про прошлое. *sets* — так бывает всегда."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Зачем здесь Present Simple?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Делают регулярно (every day, on Saturdays, always) — привычка. Где живут, работают, что любят — постоянное. Правда для всех — закон природы.",
   "items": [
    {
     "cols": [
      "Привычка, распорядок дня",
      "Постоянное: живёт, работает, любит",
      "Закон природы"
     ],
     "why": "Привычки — регулярные действия; постоянное — где живут и работают, что любят; законы природы — правда для всех.",
     "cards": [
      {
       "t": "Tom gets up at seven every day.",
       "c": 0,
       "why": "*every day* — Том делает это регулярно."
      },
      {
       "t": "We go swimming on Saturdays.",
       "c": 0,
       "why": "*on Saturdays* — каждую субботу, это привычка."
      },
      {
       "t": "Grandma always drinks tea after lunch.",
       "c": 0,
       "why": "*always* — бабушка делает это всегда, это привычка."
      },
      {
       "t": "My aunt works in a hospital.",
       "c": 1,
       "why": "Это её работа — постоянное."
      },
      {
       "t": "Kate lives in Moscow.",
       "c": 1,
       "why": "Где Кейт живёт — постоянное."
      },
      {
       "t": "My dad likes rock music.",
       "c": 1,
       "why": "Что папа любит — постоянное."
      },
      {
       "t": "Water freezes at zero degrees.",
       "c": 2,
       "why": "Вода замерзает при нуле градусов всегда — закон природы."
      },
      {
       "t": "The Moon goes round the Earth.",
       "c": 2,
       "why": "Луна всегда вращается вокруг Земли — закон природы."
      }
     ],
     "retry": {
      "cols": [
       "Привычка, распорядок дня",
       "Постоянное: живёт, работает, любит",
       "Закон природы"
      ],
      "why": "Привычки — регулярные действия; постоянное — где живут и работают, что любят; законы природы — правда для всех.",
      "cards": [
       {
        "t": "I brush my teeth twice a day.",
        "c": 0,
        "why": "*twice a day* — два раза в день, регулярно."
       },
       {
        "t": "My brother plays chess on Fridays.",
        "c": 0,
        "why": "*on Fridays* — каждую пятницу, это привычка."
       },
       {
        "t": "Sam usually walks to school.",
        "c": 0,
        "why": "*usually* — обычно, это привычка."
       },
       {
        "t": "My cousins live in Canada.",
        "c": 1,
        "why": "Где живут двоюродные братья и сёстры — постоянное."
       },
       {
        "t": "Mr Smith teaches English at our school.",
        "c": 1,
        "why": "Это его работа — постоянное."
       },
       {
        "t": "Ann loves cats.",
        "c": 1,
        "why": "Что Энн любит — постоянное."
       },
       {
        "t": "The sun rises in the east.",
        "c": 2,
        "why": "Солнце всегда встаёт на востоке — закон природы."
       },
       {
        "t": "Plants need water.",
        "c": 2,
        "why": "Растениям всегда нужна вода — закон природы."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Напиши глагол",
   "say": "Напиши глагол из скобок в Present Simple.",
   "hint": "Форма одна для привычек, постоянного и законов природы: he, she, it — с -s / -es, много — без окончания.",
   "items": [
    {
     "q": "Water ___ (boil) at 100 degrees.",
     "answers": [
      "boils"
     ],
     "why": "Закон природы — Present Simple. Вода — *it*: *boils*.",
     "wrong": [
      {
       "a": [
        "boil"
       ],
       "why": "Вода — это *it*, нужно -s: *boils*."
      },
      {
       "a": [
        "is boil"
       ],
       "why": "Это закон природы, а не «прямо сейчас». Просто *boils*, без is."
      }
     ],
     "other": "Вода — *it*. Закон природы → Present Simple.",
     "retry": {
      "q": "Ice ___ (melt) in the sun.",
      "answers": [
       "melts"
      ],
      "why": "Закон природы — Present Simple. Лёд — *it*: *melts*.",
      "wrong": [
       {
        "a": [
         "melt"
        ],
        "why": "Лёд — это *it*, нужно -s: *melts*."
       },
       {
        "a": [
         "is melt"
        ],
        "why": "Это закон природы, а не «прямо сейчас». Просто *melts*, без is."
       }
      ],
      "other": "Лёд — *it*. Закон природы → Present Simple."
     }
    },
    {
     "q": "My parents ___ (work) in a hospital.",
     "answers": [
      "work"
     ],
     "why": "Постоянное — Present Simple. Родителей двое — *they*: *work*.",
     "wrong": [
      {
       "a": [
        "works"
       ],
       "why": "Родителей двое — *they*, без -s: *work*."
      },
      {
       "a": [
        "are work"
       ],
       "why": "Это их постоянная работа — просто *work*, без are."
      }
     ],
     "other": "Родителей двое — *they*. Постоянное → Present Simple.",
     "retry": {
      "q": "My cousins ___ (live) in Canada.",
      "answers": [
       "live"
      ],
      "why": "Постоянное — Present Simple. Двоюродных братьев и сестёр несколько — *they*: *live*.",
      "wrong": [
       {
        "a": [
         "lives"
        ],
        "why": "Их много — *they*, без -s: *live*."
       },
       {
        "a": [
         "are live"
        ],
        "why": "Там их дом, это постоянное — просто *live*, без are."
       }
      ],
      "other": "Их много — *they*. Постоянное → Present Simple."
     }
    },
    {
     "q": "Tom ___ (brush) his teeth twice a day.",
     "answers": [
      "brushes"
     ],
     "why": "Привычка — Present Simple. Том — *he*; *brush* кончается на -sh → *brushes*.",
     "wrong": [
      {
       "a": [
        "brushs"
       ],
       "why": "После -sh пишем -es: *brushes*."
      },
      {
       "a": [
        "brush"
       ],
       "why": "Том — *he*, нужно окончание: *brushes*."
      }
     ],
     "other": "Том — *he*. *brush* кончается на -sh.",
     "retry": {
      "q": "My sister ___ (watch) TV at night.",
      "answers": [
       "watches"
      ],
      "why": "Привычка — Present Simple. Сестра — *she*; *watch* кончается на -ch → *watches*.",
      "wrong": [
       {
        "a": [
         "watchs"
        ],
        "why": "После -ch пишем -es: *watches*."
       },
       {
        "a": [
         "watch"
        ],
        "why": "Сестра — *she*, нужно окончание: *watches*."
       }
      ],
      "other": "Сестра — *she*. *watch* кончается на -ch."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Как часто?",
   "hint": "Ищи пять слов: «всегда, обычно, часто, иногда, никогда» по-английски.",
   "items": [
    {
     "task": "Нажми на все слова, которые говорят, *как часто* это бывает.",
     "text": "My cat Lucky always sleeps on my bed. In the morning she usually wakes me up. She often plays in the garden, but she never goes into the street. Sometimes she catches a mouse!",
     "ok": [
      3,
      12,
      17,
      24,
      29
     ],
     "notes": {
      "4": "*sleeps* — это действие («спит»), а не «как часто».",
      "10": "*in the morning* — «утром», это когда, а не как часто.",
      "18": "*plays* — это действие («играет»), а не «как часто»."
     },
     "why": "always — всегда, usually — обычно, often — часто, never — никогда, sometimes — иногда. Это подсказки: перед нами привычка.",
     "retry": {
      "task": "Нажми на все слова, которые говорят, *как часто* это бывает.",
      "text": "Our teacher Mr Smith always comes to school early. He usually drinks coffee in the morning. He often tells us funny stories. He never shouts at us. We sometimes play games in class.",
      "ok": [
       4,
       10,
       17,
       23,
       28
      ],
      "notes": {
       "8": "*early* — «рано», это когда, а не как часто.",
       "15": "*in the morning* — «утром», это когда, а не как часто.",
       "11": "*drinks* — это действие («пьёт»), а не «как часто»."
      },
      "why": "always — всегда, usually — обычно, often — часто, never — никогда, sometimes — иногда. Это подсказки: перед нами привычка."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Законы природы",
   "say": "Соедини начало и конец.",
   "hint": "Смотри и на смысл, и на глагол: один (the sun, water) — с -s, много (bees, cows) — без -s.",
   "items": [
    {
     "pairs": [
      {
       "l": "The sun",
       "r": "rises in the east.",
       "why": "Солнце встаёт на востоке. Солнце одно — *rises*."
      },
      {
       "l": "Water",
       "r": "boils at 100 degrees.",
       "why": "Вода кипит при 100 градусах. Вода — *it*: *boils*."
      },
      {
       "l": "The Earth",
       "r": "goes round the Sun.",
       "why": "Земля вращается вокруг Солнца: *goes*."
      },
      {
       "l": "Bees",
       "r": "make honey.",
       "why": "Пчёлы делают мёд. Пчёл много — *make*."
      },
      {
       "l": "Cows",
       "r": "eat grass.",
       "why": "Коровы едят траву. Коров много — *eat*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The Moon",
        "r": "goes round the Earth.",
        "why": "Луна вращается вокруг Земли: *goes*."
       },
       {
        "l": "Water",
        "r": "freezes at zero degrees.",
        "why": "Вода замерзает при нуле градусов: *freezes*."
       },
       {
        "l": "The sun",
        "r": "sets in the west.",
        "why": "Солнце садится на западе: *sets*."
       },
       {
        "l": "Birds",
        "r": "build nests.",
        "why": "Птицы вьют гнёзда. Птиц много — *build*."
       },
       {
        "l": "Fish",
        "r": "live in water.",
        "why": "Рыбы живут в воде: *live*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Один день в зоопарке",
   "say": "Выбери глагол в каждой реплике с пропуском.",
   "hint": "О привычках и постоянном — Present Simple: без am / is / are, после he, she, it — с -s.",
   "items": [
    {
     "names": [
      "Emma",
      "Mr Brown"
     ],
     "scene": "Эмма делает репортаж для школьной газеты. Мистер Браун работает в зоопарке.",
     "lines": [
      {
       "who": 0,
       "t": "Mr Brown, you work at the zoo. Tell us about your day!"
      },
      {
       "who": 1,
       "t": "Well, I ___ at six o'clock every morning.",
       "opts": [
        {
         "t": "get up",
         "ok": true,
         "why": "Распорядок дня, *I* — глагол как в словаре."
        },
        {
         "t": "gets up",
         "why": "-s нужно только после he, she, it. С *I* — *get up*."
        },
        {
         "t": "am get up",
         "why": "В Present Simple am перед глаголом не ставим: *I get up*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's early!"
      },
      {
       "who": 1,
       "t": "Then I feed the animals. An elephant ___ about 150 kilos of food a day!",
       "opts": [
        {
         "t": "eats",
         "ok": true,
         "why": "Слон один — *it*: *eats*."
        },
        {
         "t": "eat",
         "why": "Слон один — *it*, нужно -s: *eats*."
        },
        {
         "t": "is eat",
         "why": "is перед глаголом не ставим: *eats*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Your job is so interesting."
      },
      {
       "who": 1,
       "t": "It is! And I ___ near the zoo, so I walk to work.",
       "opts": [
        {
         "t": "live",
         "ok": true,
         "why": "Где он живёт — постоянное; *I* — *live*."
        },
        {
         "t": "lives",
         "why": "С *I* окончание не нужно: *live*."
        },
        {
         "t": "am live",
         "why": "am перед глаголом не ставим: *I live*."
        }
       ]
      }
     ],
     "why": "Распорядок дня и постоянное — Present Simple: I get up, I live; an elephant eats.",
     "retry": {
      "names": [
       "Lucy",
       "Granny"
      ],
      "scene": "Люси расспрашивает бабушку о её дне.",
      "lines": [
       {
        "who": 0,
        "t": "Granny, tell me about your day."
       },
       {
        "who": 1,
        "t": "Well, I always ___ a cup of tea in the morning.",
        "opts": [
         {
          "t": "drink",
          "ok": true,
          "why": "Привычка, *I* — глагол как в словаре."
         },
         {
          "t": "drinks",
          "why": "-s нужно только после he, she, it. С *I* — *drink*."
         },
         {
          "t": "am drink",
          "why": "am перед глаголом не ставим: *I drink*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Grandad?"
       },
       {
        "who": 1,
        "t": "He ___ the newspaper every morning.",
        "opts": [
         {
          "t": "reads",
          "ok": true,
          "why": "Дедушка — *he*, привычка: *reads*."
         },
         {
          "t": "read",
          "why": "Дедушка — *he*, нужно -s: *reads*."
         },
         {
          "t": "is read",
          "why": "is перед глаголом не ставим: *reads*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Your garden is so beautiful!"
       },
       {
        "who": 1,
        "t": "Thank you! Flowers ___ a lot of water, so I water them every evening.",
        "opts": [
         {
          "t": "need",
          "ok": true,
          "why": "Цветов много — *they*: *need*. Это правда о цветах вообще."
         },
         {
          "t": "needs",
          "why": "Цветов много — *they*, без -s: *need*."
         },
         {
          "t": "are need",
          "why": "are перед глаголом не ставим: *Flowers need*."
         }
        ]
       }
      ],
      "why": "Привычки и законы природы — Present Simple: I drink, he reads, flowers need."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение в Present Simple из данных слов.",
   "hint": "Поставь глагол в нужную форму: he, she, it — с -s / -es, много — без. Порядок: кто — что делает — остальное.",
   "items": [
    {
     "src": "Tom / play / football / every Saturday",
     "task": "Напиши предложение целиком.",
     "answers": [
      "Tom plays football every Saturday.",
      "Every Saturday Tom plays football."
     ],
     "why": "Привычка, Том — *he*: *plays*.",
     "wrong": [
      {
       "a": [
        "Tom play football every Saturday.",
        "Every Saturday Tom play football."
       ],
       "why": "Том — *he*, нужно -s: *plays*."
      },
      {
       "a": [
        "Tom is play football every Saturday."
       ],
       "why": "Это привычка — Present Simple без is: *Tom plays*."
      }
     ],
     "other": "Начни с Tom и поставь глагол в форму для *he*.",
     "retry": {
      "src": "my mum / go / to work / every day",
      "task": "Напиши предложение целиком.",
      "answers": [
       "My mum goes to work every day.",
       "Every day my mum goes to work."
      ],
      "why": "Привычка, мама — *she*; *go* → *goes*.",
      "wrong": [
       {
        "a": [
         "My mum go to work every day.",
         "Every day my mum go to work."
        ],
        "why": "Мама — *she*, нужно окончание: *goes*."
       },
       {
        "a": [
         "My mum gos to work every day."
        ],
        "why": "После -o пишем -es: *goes*."
       }
      ],
      "other": "Начни с My mum и поставь глагол в форму для *she*."
     }
    },
    {
     "src": "the sun / set / in the west",
     "task": "Напиши предложение целиком.",
     "answers": [
      "The sun sets in the west."
     ],
     "why": "Закон природы, солнце — *it*: *sets*.",
     "wrong": [
      {
       "a": [
        "The sun set in the west."
       ],
       "why": "Солнце — *it*, нужно -s: *sets*."
      },
      {
       "a": [
        "The sun is set in the west."
       ],
       "why": "Это закон природы — Present Simple без is: *sets*."
      }
     ],
     "other": "Солнце — *it*. Закон природы → Present Simple.",
     "retry": {
      "src": "bees / make / honey",
      "task": "Напиши предложение целиком.",
      "answers": [
       "Bees make honey."
      ],
      "why": "Закон природы, пчёл много — *they*: *make*.",
      "wrong": [
       {
        "a": [
         "Bees makes honey."
        ],
        "why": "Пчёл много — *they*, без -s: *make*."
       },
       {
        "a": [
         "Bees are make honey."
        ],
        "why": "Это правда о пчёлах вообще — Present Simple без are: *make*."
       }
      ],
      "other": "Пчёл много — *they*. Закон природы → Present Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Привычка — то, что человек делает регулярно. Закон природы — правда для всех.",
   "items": [
    {
     "q": "Три предложения — о привычках. Какое лишнее?",
     "cards": [
      {
       "t": "I brush my teeth every morning.",
       "why": "*every morning* — привычка. Подходит."
      },
      {
       "t": "We visit Granny on Sundays.",
       "why": "*on Sundays* — каждое воскресенье, привычка. Подходит."
      },
      {
       "t": "Tom always walks to school.",
       "why": "*always* — привычка. Подходит."
      },
      {
       "t": "Water boils at 100 degrees.",
       "ok": true,
       "why": "Это не привычка, а закон природы: так бывает всегда и для всех."
      }
     ],
     "why": "Привычки — то, что люди делают регулярно; кипение воды — закон природы.",
     "retry": {
      "q": "Три предложения — о привычках. Какое лишнее?",
      "cards": [
       {
        "t": "Paul reads comics at night.",
        "why": "*at night* — каждую ночь, привычка. Подходит."
       },
       {
        "t": "My sister often plays the piano.",
        "why": "*often* — часто, привычка. Подходит."
       },
       {
        "t": "I go to the gym on Mondays.",
        "why": "*on Mondays* — каждый понедельник, привычка. Подходит."
       },
       {
        "t": "The Earth goes round the Sun.",
        "ok": true,
        "why": "Это не привычка, а закон природы: так бывает всегда."
       }
      ],
      "why": "Привычки — то, что люди делают регулярно; вращение Земли — закон природы."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Проверь глагол: один (he, she, it) — с -s / -es, много (they) — без.",
   "items": [
    {
     "s": "The Earth go round the Sun.",
     "bad": 2,
     "fix": [
      "goes"
     ],
     "why": "Земля одна — *it*; *go* → *goes*.",
     "wrong": [
      {
       "a": [
        "gos"
       ],
       "why": "После -o пишем -es: *goes*."
      }
     ],
     "pick": {
      "1": "*Earth* — верно: Земля.",
      "5": "*Sun* — верно: Солнце."
     },
     "retry": {
      "s": "The sun rise in the east.",
      "bad": 2,
      "fix": [
       "rises"
      ],
      "why": "Солнце одно — *it*: *rises*.",
      "wrong": [
       {
        "a": [
         "risees"
        ],
        "why": "*rise* кончается на e — просто + s: *rises*."
       }
      ],
      "pick": {
       "1": "*sun* — верно: солнце.",
       "5": "*east* — верно: восток."
      }
     }
    },
    {
     "s": "My grandparents lives in a small village.",
     "bad": 2,
     "fix": [
      "live"
     ],
     "why": "Бабушка и дедушка — это *they*: *live*.",
     "wrong": [
      {
       "a": [
        "lifes",
        "livs"
       ],
       "why": "После they окончание не нужно: *live*."
      }
     ],
     "pick": {
      "1": "*grandparents* — верно: бабушка и дедушка.",
      "6": "*village* — верно: деревня."
     },
     "retry": {
      "s": "My cousins works on a farm.",
      "bad": 2,
      "fix": [
       "work"
      ],
      "why": "Двоюродных братьев и сестёр несколько — *they*: *work*.",
      "wrong": [
       {
        "a": [
         "workes"
        ],
        "why": "После they окончание не нужно: *work*."
       }
      ],
      "pick": {
       "1": "*cousins* — верно: двоюродные братья и сёстры.",
       "5": "*farm* — верно: ферма."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "В Present Simple нет am / is / are перед глаголом. he, she, it — с -s, they — без.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Every morning I am drink milk.",
       "ok": false,
       "why": "am перед глаголом не ставим: Every morning I *drink* milk.",
       "brief": "без am: I drink."
      },
      {
       "s": "My uncle lives in Spain.",
       "ok": true,
       "why": "Здесь всё верно: дядя — *he*, *lives*.",
       "brief": "he → lives."
      },
      {
       "s": "The Moon go round the Earth.",
       "ok": false,
       "why": "Луна — *it*: The Moon *goes* round the Earth.",
       "brief": "it → goes."
      },
      {
       "s": "We often go to the cinema on Fridays.",
       "ok": true,
       "why": "Здесь всё верно: *we* — *go*, без окончания.",
       "brief": "we → go."
      },
      {
       "s": "Water freeze at zero degrees.",
       "ok": false,
       "why": "Вода — *it*: Water *freezes* at zero degrees.",
       "brief": "it → freezes."
      },
      {
       "s": "Kate's dad works at a bank.",
       "ok": true,
       "why": "Здесь всё верно: папа — *he*, *works*.",
       "brief": "he → works."
      }
     ],
     "why": "Present Simple: I / we / they + глагол; he / she / it + глагол с -s. Без am / is / are.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My brother is play tennis every Sunday.",
        "ok": false,
        "why": "is перед глаголом не ставим: My brother *plays* tennis every Sunday.",
        "brief": "без is: he plays."
       },
       {
        "s": "Bats sleep in the day.",
        "ok": true,
        "why": "Здесь всё верно: летучих мышей много — *sleep*.",
        "brief": "they → sleep."
       },
       {
        "s": "The sun rise in the east.",
        "ok": false,
        "why": "Солнце — *it*: The sun *rises* in the east.",
        "brief": "it → rises."
       },
       {
        "s": "I usually walk to school.",
        "ok": true,
        "why": "Здесь всё верно: *I* — *walk*.",
        "brief": "I → walk."
       },
       {
        "s": "Mr Smith teach English at our school.",
        "ok": false,
        "why": "Мистер Смит — *he*: Mr Smith *teaches* English.",
        "brief": "he → teaches."
       },
       {
        "s": "Plants need water.",
        "ok": true,
        "why": "Здесь всё верно: растений много — *need*.",
        "brief": "they → need."
       }
      ],
      "why": "Present Simple: I / we / they + глагол; he / she / it + глагол с -s. Без am / is / are."
     }
    }
   ]
  }
 ]
};
