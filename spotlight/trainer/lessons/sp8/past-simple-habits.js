/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple-habits",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple",
 "title": "Past Simple: привычки в прошлом и цепочка действий",
 "memo": {
  "rule": "Past Simple рассказывает не только про одно событие. Им же говорим, что в прошлом что-то *повторялось* (привычка), и перечисляем действия *одно за другим*.",
  "table": {
   "head": [
    "",
    "Что это",
    "Пример"
   ],
   "rows": [
    [
     "*Привычка*\nв прошлом",
     "делал много раз:\n{p:every} summer, {p:always}, {p:often}",
     "Every summer we {o:went} to the seaside.\nКаждое лето мы ездили на море."
    ],
    [
     "*Цепочка*\nдействий",
     "сделал одно, потом другое:\nглаголы через запятую и {p:and}",
     "Chris {o:came} home, {o:changed} and {o:went} out.\nКрис пришёл домой, переоделся и ушёл."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма — одна для всех: I, you, he, she, we, they",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "*Правильный*\nглагол",
      "+ {o:-ed}",
      "play → play{o:ed}\nstop → stop{o:ped}\nchange → change{o:d}"
     ],
     [
      "*Неправильный*\nглагол",
      "особая форма — учим наизусть",
      "go → {o:went}\nget → {o:got}\nhave → {o:had}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "When I was seven, I walk to school every day.",
    "good": "When I was seven, I walked to school every day.",
    "why": "Это было в прошлом — Past Simple, хоть и каждый день."
   },
   {
    "bad": "He got up, had breakfast and leaves.",
    "good": "He got up, had breakfast and left.",
    "why": "В цепочке все глаголы — в одном времени."
   },
   {
    "bad": "We goed to the park.",
    "good": "We went to the park.",
    "why": "go — неправильный глагол: *went*."
   }
  ],
  "remember": "Слова {p:every day}, {p:always}, {p:often} не делают время настоящим! Если речь о прошлом — Past Simple: Last year I {o:went} swimming every Saturday.",
  "note": "Русское «ездили, играли, бывало» (много раз) по-английски — тоже Past Simple: we went, I played.",
  "examples": [
   {
    "en": "When I was little, we went to the seaside every summer.",
    "ru": "Когда я был маленьким, мы каждое лето ездили на море."
   },
   {
    "en": "My granny always made pancakes on Sundays.",
    "ru": "Бабушка всегда пекла блины по воскресеньям."
   },
   {
    "en": "Chris came home, changed his clothes and went out again.",
    "ru": "Крис пришёл домой, переоделся и снова ушёл."
   },
   {
    "en": "Kate opened the card, read it and smiled.",
    "ru": "Кейт открыла открытку, прочитала её и улыбнулась."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Привычка или цепочка действий? Разложи по столбикам",
   "hint": "Ищи слова every…, always, often — это привычка. Если глаголы идут друг за другом через запятую и and — это цепочка.",
   "items": [
    {
     "cols": [
      "Повторялось много раз (привычка)",
      "Одно за другим (цепочка)"
     ],
     "why": "Привычка — есть слова every…, always, often: так было много раз. Цепочка — несколько глаголов подряд через запятую и and: сначала одно, потом другое.",
     "cards": [
      {
       "t": "Every Sunday we *visited* our grandparents.",
       "c": 0,
       "why": "*Every Sunday* — каждое воскресенье, много раз: привычка в прошлом."
      },
      {
       "t": "When I was six, I *walked* to school with my mum every day.",
       "c": 0,
       "why": "*every day* — каждый день: повторялось."
      },
      {
       "t": "My dad *often* took me fishing.",
       "c": 0,
       "why": "*often* — часто: повторялось много раз."
      },
      {
       "t": "Ben *got* up, *had* a shower and *went* out.",
       "c": 1,
       "why": "Три действия по порядку: встал → принял душ → ушёл."
      },
      {
       "t": "Mia *opened* the present, *saw* the book and *laughed*.",
       "c": 1,
       "why": "Открыла → увидела → засмеялась: одно за другим."
      },
      {
       "t": "The guests *arrived*, *took* off their coats and *sat* down.",
       "c": 1,
       "why": "Пришли → сняли пальто → сели: цепочка действий."
      }
     ],
     "retry": {
      "cols": [
       "Повторялось много раз (привычка)",
       "Одно за другим (цепочка)"
      ],
      "why": "Привычка — есть слова every…, always, often: так было много раз. Цепочка — несколько глаголов подряд через запятую и and: сначала одно, потом другое.",
      "cards": [
       {
        "t": "Every winter my uncle *took* us skating.",
        "c": 0,
        "why": "*Every winter* — каждую зиму: привычка в прошлом."
       },
       {
        "t": "At primary school I *always* sat next to Emma.",
        "c": 0,
        "why": "*always* — всегда, много раз: привычка."
       },
       {
        "t": "We *often* had picnics in the park.",
        "c": 0,
        "why": "*often* — часто: повторялось."
       },
       {
        "t": "Kate *came* home, *changed* her clothes and *phoned* her friend.",
        "c": 1,
        "why": "Пришла → переоделась → позвонила: по порядку."
       },
       {
        "t": "Dad *parked* the car, *locked* it and *went* into the shop.",
        "c": 1,
        "why": "Припарковал → запер → пошёл: цепочка."
       },
       {
        "t": "Leo *read* the message, *smiled* and *wrote* back.",
        "c": 1,
        "why": "Прочитал → улыбнулся → ответил: одно за другим."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Past Simple",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "Речь о прошлом — значит Past Simple, даже со словами every day, always, often. Правильный глагол + -ed, неправильный — особая форма.",
   "items": [
    {
     "q": "When we were kids, we ___ (spend) every summer at our granny's house.",
     "answers": [
      "spent"
     ],
     "why": "*spend* — неправильный глагол: spend → *spent*. Это было в детстве (when we were kids), хоть и каждое лето.",
     "wrong": [
      {
       "a": [
        "spend",
        "spends"
       ],
       "why": "Речь о детстве, о прошлом — нужен Past Simple: *spent*."
      },
      {
       "a": [
        "spended"
       ],
       "why": "*spend* — неправильный глагол, -ed не добавляем: *spent*."
      }
     ],
     "other": "Нужна форма Past Simple от spend.",
     "retry": {
      "q": "When I was little, my grandad ___ (tell) me a story every night.",
      "answers": [
       "told"
      ],
      "why": "*tell* — неправильный глагол: tell → *told*. Это было в детстве, хоть и каждый вечер.",
      "wrong": [
       {
        "a": [
         "tell",
         "tells"
        ],
        "why": "Речь о детстве, о прошлом — нужен Past Simple: *told*."
       },
       {
        "a": [
         "telled"
        ],
        "why": "*tell* — неправильный глагол, -ed не добавляем: *told*."
       }
      ],
      "other": "Нужна форма Past Simple от tell."
     }
    },
    {
     "q": "Last year Kate ___ (get) up at six every morning.",
     "answers": [
      "got"
     ],
     "why": "*Last year* — в прошлом году: Past Simple. get → *got*.",
     "wrong": [
      {
       "a": [
        "get",
        "gets"
       ],
       "why": "every morning не мешает: это было в прошлом году — *got*."
      },
      {
       "a": [
        "getted"
       ],
       "why": "*get* — неправильный глагол: *got*."
      }
     ],
     "other": "Нужна форма Past Simple от get.",
     "retry": {
      "q": "In the summer holidays I ___ (swim) in the lake every day.",
      "answers": [
       "swam"
      ],
      "why": "Каникулы уже прошли — Past Simple. swim → *swam*.",
      "wrong": [
       {
        "a": [
         "swim",
         "swims"
        ],
        "why": "every day не мешает: каникулы были в прошлом — *swam*."
       },
       {
        "a": [
         "swimmed"
        ],
        "why": "*swim* — неправильный глагол: *swam*."
       },
       {
        "a": [
         "swum"
        ],
        "why": "*swum* — третья форма (для have swum). В Past Simple — *swam*."
       }
      ],
      "other": "Нужна форма Past Simple от swim."
     }
    },
    {
     "q": "Tom came home, ___ (change) his clothes and went out again.",
     "answers": [
      "changed"
     ],
     "why": "Цепочка: came → *changed* → went. Все глаголы — в Past Simple; change + -d.",
     "wrong": [
      {
       "a": [
        "change",
        "changes"
       ],
       "why": "Соседние глаголы came и went — в прошлом, значит и этот: *changed*."
      },
      {
       "a": [
        "changeed"
       ],
       "why": "change уже кончается на -e — добавляем только -d: *changed*."
      }
     ],
     "other": "Поставь change в Past Simple, как came и went.",
     "retry": {
      "q": "The bus ___ (stop), the doors opened and we got on.",
      "answers": [
       "stopped"
      ],
      "why": "Цепочка: *stopped* → opened → got on. stop: гласная между согласными — p удваивается.",
      "wrong": [
       {
        "a": [
         "stop",
         "stops"
        ],
        "why": "Соседние глаголы opened и got — в прошлом, значит и этот: *stopped*."
       },
       {
        "a": [
         "stoped"
        ],
        "why": "В stop буква p удваивается: *stopped*."
       }
      ],
      "other": "Поставь stop в Past Simple, как opened и got."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как учились раньше",
   "hint": "Рассказ о прошлом — Past Simple: и то, что повторялось (every day, always), и то, что шло одно за другим.",
   "items": [
    {
     "names": [
      "Lucy",
      "Granny"
     ],
     "scene": "Люси расспрашивает бабушку о её школьных годах.",
     "lines": [
      {
       "who": 0,
       "t": "Granny, what was school like when you were my age?"
      },
      {
       "who": 1,
       "t": "Oh, it was very different! I ___ to school every day — three kilometres!",
       "opts": [
        {
         "t": "walked",
         "ok": true,
         "why": "Это повторялось каждый день в прошлом — Past Simple: *walked*."
        },
        {
         "t": "walk",
         "why": "Бабушка говорит о прошлом (when you were my age) — нужен Past Simple: *walked*."
        },
        {
         "t": "was walk",
         "why": "Так не говорят: Past Simple — одно слово, *walked*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And what did you do after school?"
      },
      {
       "who": 1,
       "t": "I came home, ___ my homework and helped my mum in the garden.",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Цепочка: came → *did* → helped, все в Past Simple. do → *did*."
        },
        {
         "t": "do",
         "why": "Соседние глаголы came и helped — в прошлом, значит и этот: *did*."
        },
        {
         "t": "doed",
         "why": "*do* — неправильный глагол: *did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you have any free time?"
      },
      {
       "who": 1,
       "t": "Yes, at the weekend. Every Saturday my friends and I ___ to the cinema.",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "Every Saturday — привычка в прошлом: go → *went*."
        },
        {
         "t": "go",
         "why": "Every Saturday не делает время настоящим: это было давно — *went*."
        },
        {
         "t": "goes",
         "why": "goes — настоящее время, да ещё для he/she. Нужно *went*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That sounds fun!"
      },
      {
       "who": 1,
       "t": "It was! After the film we always ___ ice cream in the park.",
       "opts": [
        {
         "t": "bought",
         "ok": true,
         "why": "always — привычка в прошлом: buy → *bought*."
        },
        {
         "t": "buyed",
         "why": "*buy* — неправильный глагол: *bought*."
        },
        {
         "t": "buy",
         "why": "Бабушка рассказывает о прошлом — нужен Past Simple: *bought*."
        }
       ]
      }
     ],
     "why": "Бабушка рассказывает о прошлом: и привычки (every day, every Saturday, always), и цепочки действий — всё в Past Simple.",
     "retry": {
      "names": [
       "Sam",
       "Dad"
      ],
      "scene": "Сэм спрашивает папу, как тот проводил лето в детстве.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, what did you do in the summer when you were a boy?"
       },
       {
        "who": 1,
        "t": "We ___ to my grandparents' village every summer.",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "every summer — привычка в прошлом: *went*."
         },
         {
          "t": "go",
          "why": "Папа говорит о детстве — нужен Past Simple: *went*."
         },
         {
          "t": "were go",
          "why": "Так не говорят: Past Simple — одно слово, *went*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What was it like?"
       },
       {
        "who": 1,
        "t": "Great! Every morning I ___ up early and ran to the river.",
        "opts": [
         {
          "t": "got",
          "ok": true,
          "why": "Every morning — привычка в прошлом: get → *got*."
         },
         {
          "t": "getted",
          "why": "*get* — неправильный глагол: *got*."
         },
         {
          "t": "get",
          "why": "Это было в детстве — Past Simple: *got*, как и ran."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you swim there?"
       },
       {
        "who": 1,
        "t": "Yes! We swam, ___ fish and played football all day.",
        "opts": [
         {
          "t": "caught",
          "ok": true,
          "why": "Цепочка: swam → *caught* → played. catch → *caught*."
         },
         {
          "t": "catched",
          "why": "*catch* — неправильный глагол: *caught*."
         },
         {
          "t": "catch",
          "why": "Соседние глаголы swam и played — в прошлом, значит и этот: *caught*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! And in the evening?"
       },
       {
        "who": 1,
        "t": "In the evening Grandma always ___ us a big dinner.",
        "opts": [
         {
          "t": "made",
          "ok": true,
          "why": "always — привычка в прошлом: make → *made*."
         },
         {
          "t": "makes",
          "why": "makes — настоящее время. Это было в детстве: *made*."
         },
         {
          "t": "maked",
          "why": "*make* — неправильный глагол: *made*."
         }
        ]
       }
      ],
      "why": "Папа рассказывает о детстве: привычки (every summer, every morning, always) и цепочка действий — в Past Simple."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди все глаголы в Past Simple",
   "hint": "Глагол в Past Simple — правильный с -ed (stayed) или неправильный в особой форме (went, got). Слова every, always, often — не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple в рассказе Эммы о лете.",
     "text": "Last summer I stayed with my cousins in the country. Every morning we got up early and went to the river. We swam, played games and had lunch on the grass. In the evening we always sat outside and told funny stories.",
     "ok": [
      3,
      13,
      17,
      22,
      23,
      26,
      36,
      39
     ],
     "notes": {
      "15": "*early* — «рано», это не глагол.",
      "35": "*always* — «всегда», слово-подсказка: привычка. Глагол после него — sat.",
      "1": "*summer* — «лето», это не глагол.",
      "41": "*stories* — «истории», это не глагол. Глагол здесь — told."
     },
     "why": "Past Simple: stayed, played — правильные (+ -ed); got, went, swam, had, sat, told — неправильные. Every morning, always — привычки; swam, played, had — цепочка действий.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple в рассказе Лео.",
      "text": "Years ago my family lived by the sea. Every weekend my dad took me fishing. We left home at five, caught some fish and cooked them on a fire. My mum often joined us later.",
      "ok": [
       4,
       12,
       16,
       20,
       24,
       32
      ],
      "notes": {
       "31": "*often* — «часто», слово-подсказка, а не глагол.",
       "22": "*fish* здесь — «рыба», существительное. Глагол — caught.",
       "14": "*fishing* — «на рыбалку»: took me fishing. Глагол здесь — took."
      },
      "why": "Past Simple: lived, cooked, joined — правильные (+ -ed); took, left, caught — неправильные. Every weekend, often — привычки; left, caught, cooked — цепочка."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "hint": "Меняй только глаголы: настоящее → Past Simple. Все глаголы цепочки — в одном времени, слова every…, always остаются.",
   "items": [
    {
     "src": "My brother gets up, has a shower and goes out.",
     "task": "Это было вчера: начни с *Yesterday*.",
     "answers": [
      "Yesterday my brother got up, had a shower and went out."
     ],
     "why": "Три действия по порядку — все в Past Simple: got, had, went.",
     "wrong": [
      {
       "a": [
        "Yesterday my brother got up, has a shower and goes out."
       ],
       "why": "Поменять нужно *все* глаголы цепочки: got, *had*, *went*."
      },
      {
       "a": [
        "Yesterday my brother getted up, haved a shower and goed out."
       ],
       "why": "get, have, go — неправильные глаголы: got, had, went."
      }
     ],
     "other": "Начни с Yesterday my brother … и поставь все три глагола в Past Simple.",
     "retry": {
      "src": "Kate comes home, changes her clothes and phones Lucy.",
      "task": "Это было вчера: начни с *Yesterday*.",
      "answers": [
       "Yesterday Kate came home, changed her clothes and phoned Lucy."
      ],
      "why": "Три действия по порядку — все в Past Simple: came, changed, phoned.",
      "wrong": [
       {
        "a": [
         "Yesterday Kate came home, changes her clothes and phones Lucy."
        ],
        "why": "Поменять нужно *все* глаголы цепочки: came, *changed*, *phoned*."
       },
       {
        "a": [
         "Yesterday Kate comed home, changed her clothes and phoned Lucy."
        ],
        "why": "come — неправильный глагол: *came*."
       }
      ],
      "other": "Начни с Yesterday Kate … и поставь все три глагола в Past Simple."
     }
    },
    {
     "src": "Every summer we go camping in the mountains.",
     "task": "Так было раньше, в детстве: поменяй глагол, остальное оставь.",
     "answers": [
      "Every summer we went camping in the mountains."
     ],
     "why": "*Every summer* не мешает прошедшему времени: привычка в прошлом — Past Simple *went*.",
     "wrong": [
      {
       "a": [
        "Every summer we goed camping in the mountains."
       ],
       "why": "go — неправильный глагол: *went*."
      },
      {
       "a": [
        "Every summer we go camping in the mountains."
       ],
       "why": "Это было в прошлом — глагол меняем: *went*."
      }
     ],
     "other": "Оставь Every summer we … camping in the mountains, а go поставь в Past Simple.",
     "retry": {
      "src": "My sister always gives me a card on my birthday.",
      "task": "Так было раньше, в детстве: поменяй глагол, остальное оставь.",
      "answers": [
       "My sister always gave me a card on my birthday."
      ],
      "why": "*always* не мешает прошедшему времени: привычка в прошлом — Past Simple *gave*.",
      "wrong": [
       {
        "a": [
         "My sister always gived me a card on my birthday."
        ],
        "why": "give — неправильный глагол: *gave*."
       },
       {
        "a": [
         "My sister always gives me a card on my birthday."
        ],
        "why": "Это было в прошлом — глагол меняем: *gave*."
       }
      ],
      "other": "Оставь My sister always … me a card on my birthday, а gives поставь в Past Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Привычку в прошлом выдают слова every…, always, often. Одно событие — yesterday, last night, at five.",
   "items": [
    {
     "q": "Три предложения — о привычке в прошлом (так было много раз), одно — нет. Какое лишнее?",
     "cards": [
      {
       "t": "Every Sunday we visited Granny.",
       "why": "*Every Sunday* — много раз: привычка."
      },
      {
       "t": "She always wore a red scarf.",
       "why": "*always* — всегда так делала: привычка."
      },
      {
       "t": "I often walked to school with Tom.",
       "why": "*often* — часто: привычка."
      },
      {
       "t": "I met Tom at the station yesterday.",
       "ok": true,
       "why": "Это случилось *один раз* — вчера. Остальные — о том, что повторялось."
      }
     ],
     "why": "Все четыре — в Past Simple, но о привычке говорят только три: every Sunday, always, often.",
     "retry": {
      "q": "Три предложения — о привычке в прошлом (так было много раз), одно — нет. Какое лишнее?",
      "cards": [
       {
        "t": "My grandad often told us stories.",
        "why": "*often* — часто: привычка."
       },
       {
        "t": "We played football every afternoon.",
        "why": "*every afternoon* — каждый день после обеда: привычка."
       },
       {
        "t": "Mum always sang in the kitchen.",
        "why": "*always* — всегда: привычка."
       },
       {
        "t": "Kate phoned me last night.",
        "ok": true,
        "why": "Это случилось *один раз* — вчера вечером. Остальные — о том, что повторялось."
       }
      ],
      "why": "Все четыре — в Past Simple, но о привычке говорят только три: often, every afternoon, always."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Неправильные глаголы: найди пару",
   "hint": "У неправильных глаголов особая форма прошедшего времени — -ed не добавляем.",
   "items": [
    {
     "pairs": [
      {
       "l": "get",
       "r": "got",
       "why": "We *got* up early."
      },
      {
       "l": "make",
       "r": "made",
       "why": "Granny *made* pancakes."
      },
      {
       "l": "wear",
       "r": "wore",
       "why": "She always *wore* a red scarf."
      },
      {
       "l": "meet",
       "r": "met",
       "why": "We *met* every Friday."
      },
      {
       "l": "give",
       "r": "gave",
       "why": "He *gave* me a card."
      },
      {
       "l": "take",
       "r": "took",
       "why": "Dad *took* us skating."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "buy",
        "r": "bought",
        "why": "We always *bought* ice cream."
       },
       {
        "l": "sit",
        "r": "sat",
        "why": "I *sat* next to Emma."
       },
       {
        "l": "catch",
        "r": "caught",
        "why": "We *caught* some fish."
       },
       {
        "l": "write",
        "r": "wrote",
        "why": "Leo *wrote* back."
       },
       {
        "l": "leave",
        "r": "left",
        "why": "We *left* home at five."
       },
       {
        "l": "tell",
        "r": "told",
        "why": "Grandad *told* us stories."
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
   "hint": "О прошлом — Past Simple, даже с every day, always, often. В цепочке все глаголы — в одном времени.",
   "items": [
    {
     "s": "When I was little, I play with my dog every evening.",
     "bad": 5,
     "fix": [
      "played"
     ],
     "why": "Это было в детстве (when I was little) — Past Simple: *played*, хоть и каждый вечер.",
     "wrong": [
      {
       "a": [
        "plaied",
        "plaid"
       ],
       "why": "play оканчивается на гласную + y: просто + -ed — *played*."
      }
     ],
     "pick": {
      "2": "*was* — верно: when I was little — «когда я был маленьким»."
     },
     "retry": {
      "s": "Last year we visit our cousins every weekend.",
      "bad": 3,
      "fix": [
       "visited"
      ],
      "why": "*Last year* — прошлый год: Past Simple *visited*, хоть и каждые выходные.",
      "wrong": [
       {
        "a": [
         "visitted"
        ],
        "why": "В visit ударение на первом слоге — t не удваиваем: *visited*."
       }
      ],
      "pick": {
       "6": "*every* — верно: every weekend — так было каждые выходные."
      }
     }
    },
    {
     "s": "Ann got up, washed her face and goes downstairs.",
     "bad": 7,
     "fix": [
      "went"
     ],
     "why": "Цепочка: got → washed → *went*. Все глаголы — в Past Simple.",
     "wrong": [
      {
       "a": [
        "goed"
       ],
       "why": "go — неправильный глагол: *went*."
      },
      {
       "a": [
        "go"
       ],
       "why": "Нужно прошедшее время, как у got и washed: *went*."
      }
     ],
     "pick": {
      "1": "*got* — верно: Past Simple от get.",
      "3": "*washed* — верно: Past Simple от wash."
     },
     "retry": {
      "s": "Tom came in, sat down and opens his book.",
      "bad": 6,
      "fix": [
       "opened"
      ],
      "why": "Цепочка: came → sat → *opened*. Все глаголы — в Past Simple.",
      "wrong": [
       {
        "a": [
         "open"
        ],
        "why": "Нужно прошедшее время, как у came и sat: *opened*."
       },
       {
        "a": [
         "opend"
        ],
        "why": "Добавляем -ed полностью: *opened*."
       }
      ],
      "pick": {
       "1": "*came* — верно: Past Simple от come.",
       "3": "*sat* — верно: Past Simple от sit."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "О прошлом — Past Simple, даже со словами every, always, often. В цепочке все глаголы в одном времени. Неправильные глаголы — особая форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Привычки и цепочки действий в прошлом — Past Simple; все глаголы цепочки — в одном времени.",
     "rows": [
      {
       "s": "Every summer we went to the seaside.",
       "ok": true,
       "why": "Привычка в прошлом — Past Simple *went*. Всё верно.",
       "brief": "Привычка в прошлом — went."
      },
      {
       "s": "When I was ten, I get up at seven every day.",
       "ok": false,
       "why": "Это было в прошлом: I *got* up at seven every day.",
       "brief": "Нужно got."
      },
      {
       "s": "She came home, made a sandwich and watched TV.",
       "ok": true,
       "why": "Цепочка — все глаголы в Past Simple: came, made, watched.",
       "brief": "Цепочка в Past Simple."
      },
      {
       "s": "He opened the box, looks inside and laughed.",
       "ok": false,
       "why": "В цепочке все глаголы в одном времени: opened, *looked*, laughed.",
       "brief": "Нужно looked."
      },
      {
       "s": "My grandad always telled us funny stories.",
       "ok": false,
       "why": "*tell* — неправильный глагол: My grandad always *told* us funny stories.",
       "brief": "Нужно told."
      },
      {
       "s": "We often had picnics by the river.",
       "ok": true,
       "why": "*often* + Past Simple *had* — привычка в прошлом. Всё верно.",
       "brief": "Привычка в прошлом — had."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Привычки и цепочки действий в прошлом — Past Simple; все глаголы цепочки — в одном времени.",
      "rows": [
       {
        "s": "Every Saturday I played tennis with my dad.",
        "ok": true,
        "why": "Привычка в прошлом — Past Simple *played*. Всё верно.",
        "brief": "Привычка в прошлом — played."
       },
       {
        "s": "When we were kids, we swim in the lake every day.",
        "ok": false,
        "why": "Это было в детстве: we *swam* in the lake every day.",
        "brief": "Нужно swam."
       },
       {
        "s": "Mia read the letter, smiled and put it in her bag.",
        "ok": true,
        "why": "Цепочка — все глаголы в Past Simple: read, smiled, put.",
        "brief": "Цепочка в Past Simple."
       },
       {
        "s": "The children ran to the door, opened it and shout.",
        "ok": false,
        "why": "В цепочке все глаголы в одном времени: ran, opened, *shouted*.",
        "brief": "Нужно shouted."
       },
       {
        "s": "My mum often maked pancakes for breakfast.",
        "ok": false,
        "why": "*make* — неправильный глагол: My mum often *made* pancakes.",
        "brief": "Нужно made."
       },
       {
        "s": "Last winter we went skiing every weekend.",
        "ok": true,
        "why": "Привычка в прошлом — Past Simple *went*. Всё верно.",
        "brief": "Привычка в прошлом — went."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала кто, потом глагол в Past Simple. Слова every Sunday, every summer можно поставить в начало или в конец.",
   "items": [
    {
     "ru": "Каждое воскресенье мы ходили в бассейн.",
     "words": [
      "Every",
      "Sunday",
      "we",
      "went",
      "to",
      "the",
      "swimming",
      "pool"
     ],
     "extra": [
      "go"
     ],
     "extraWhy": {
      "go": "Это было в прошлом, много раз — нужен Past Simple: *went*, а не go."
     },
     "answer": "Every Sunday we went to the swimming pool.",
     "alt": [
      "We went to the swimming pool every Sunday."
     ],
     "why": "Привычка в прошлом — Past Simple *went*; every Sunday — в начале или в конце.",
     "wrong": [
      {
       "a": "Every Sunday went we to the swimming pool",
       "why": "Сначала кто (we), потом глагол (went)."
      }
     ],
     "other": "Начни с Every Sunday we …",
     "retry": {
      "ru": "Каждое лето мы навещали дедушку.",
      "words": [
       "Every",
       "summer",
       "we",
       "visited",
       "our",
       "grandad"
      ],
      "extra": [
       "visit"
      ],
      "extraWhy": {
       "visit": "Это было в прошлом, много раз — нужен Past Simple: *visited*, а не visit."
      },
      "answer": "Every summer we visited our grandad.",
      "alt": [
       "We visited our grandad every summer."
      ],
      "why": "Привычка в прошлом — Past Simple *visited*; every summer — в начале или в конце.",
      "wrong": [
       {
        "a": "Every summer visited we our grandad",
        "why": "Сначала кто (we), потом глагол (visited)."
       }
      ],
      "other": "Начни с Every summer we …"
     }
    },
    {
     "ru": "Кейт открыла открытку, прочитала её и улыбнулась.",
     "words": [
      "Kate",
      "opened",
      "the",
      "card",
      "read",
      "it",
      "and",
      "smiled"
     ],
     "extra": [
      "reads"
     ],
     "extraWhy": {
      "reads": "*reads* — настоящее время. В цепочке о прошлом: opened, *read*, smiled."
     },
     "answer": "Kate opened the card, read it and smiled.",
     "why": "Три действия по порядку — все в Past Simple: opened → read → smiled.",
     "wrong": [
      {
       "a": "Kate read it opened the card and smiled",
       "why": "Сначала открыла, потом прочитала — как в жизни: opened the card, read it…"
      }
     ],
     "other": "Действия — по порядку: открыла → прочитала → улыбнулась.",
     "retry": {
      "ru": "Папа припарковал машину, запер её и пошёл в магазин.",
      "words": [
       "Dad",
       "parked",
       "the",
       "car",
       "locked",
       "it",
       "and",
       "went",
       "into",
       "the",
       "shop"
      ],
      "extra": [
       "goes"
      ],
      "extraWhy": {
       "goes": "*goes* — настоящее время. В цепочке о прошлом: parked, locked, *went*."
      },
      "answer": "Dad parked the car, locked it and went into the shop.",
      "why": "Три действия по порядку — все в Past Simple: parked → locked → went.",
      "wrong": [
       {
        "a": "Dad locked it parked the car and went into the shop",
        "why": "Сначала припарковал, потом запер — как в жизни: parked the car, locked it…"
       }
      ],
      "other": "Действия — по порядку: припарковал → запер → пошёл."
     }
    }
   ]
  }
 ]
};
