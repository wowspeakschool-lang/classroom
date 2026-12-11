/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-too-enough",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "too / enough",
 "title": "too / enough: too small, not big enough",
 "video": "10+/10+/13+/Too + Enough + clothes/video1787081155.mp4",
 "memo": {
  "rule": "{b:too} — «слишком» (больше, чем нужно, и это мешает). {o:enough} — «достаточно». {b:too} ставим *перед* прилагательным или наречием, {o:enough} — *после* него.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*слишком*",
     "{b:too} + прил./нареч.",
     "This flat is {b:too} *small*.\nЭта квартира слишком маленькая."
    ],
    [
     "*достаточно*",
     "прил./нареч. + {o:enough}",
     "The garden is *big* {o:enough}.\nСад достаточно большой."
    ],
    [
     "*не хватает*",
     "{r:not} … прил./нареч. + {o:enough}",
     "The street {r:isn't} *quiet* {o:enough}.\nУлица недостаточно тихая."
    ]
   ]
  },
  "tables": [
   {
    "title": "too или very?",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "{b:very}",
      "The house is {b:very} old, but it's cosy.\nДом очень старый, но уютный.",
      "{g:много, но это не мешает}"
     ],
     [
      "{b:too}",
      "The house is {b:too} old. We can't live in it.\nДом слишком старый. Жить в нём нельзя.",
      "{r:больше нормы — мешает}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The kitchen is enough big.",
    "good": "The kitchen is big enough.",
    "why": "*enough* стоит *после* прилагательного."
   },
   {
    "bad": "Our neighbours are to noisy.",
    "good": "Our neighbours are too noisy.",
    "why": "«Слишком» — *too* (две o). *to* — это «к, в»."
   },
   {
    "bad": "This cottage is too pretty! Let's buy it.",
    "good": "This cottage is very pretty! Let's buy it.",
    "why": "Если это хорошо — *very*. *too* — когда мешает."
   }
  ],
  "remember": "{b:too} — *перед* словом: {b:too} small. {o:enough} — *после* слова: big {o:enough}.",
  "note": "С наречиями так же: He drives {b:too} *fast*. You don't speak *loudly* {o:enough}.",
  "examples": [
   {
    "en": "This flat is too small for a family of five.",
    "ru": "Эта квартира слишком маленькая для семьи из пяти человек."
   },
   {
    "en": "Is your room warm enough in winter?",
    "ru": "У тебя в комнате зимой достаточно тепло?"
   },
   {
    "en": "The village isn't big enough for a cinema.",
    "ru": "Деревня недостаточно большая для кинотеатра."
   },
   {
    "en": "Our neighbour plays the piano too loudly.",
    "ru": "Наш сосед играет на пианино слишком громко."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "too, enough или very?",
   "hint": "*too* («слишком», мешает) — перед прилагательным. *enough* («достаточно») — после. *very* («очень») — перед, и это не мешает.",
   "items": [
    {
     "q": "Five people can't live in this flat. It's ___ small.",
     "opts": [
      {
       "t": "too",
       "ok": true,
       "why": "Жить впятером нельзя — квартира *слишком* маленькая: *too small*."
      },
      {
       "t": "enough",
       "why": "*enough* — «достаточно», и стоит оно *после* прилагательного. А здесь «слишком маленькая»: *too small*."
      },
      {
       "t": "very",
       "why": "*very small* — «очень маленькая», но жить можно. А здесь жить *нельзя* — значит, *too small*."
      }
     ],
     "retry": {
      "q": "I can't sleep in this room. The street outside is ___ noisy.",
      "opts": [
       {
        "t": "too",
        "ok": true,
        "why": "Спать нельзя — улица *слишком* шумная: *too noisy*."
       },
       {
        "t": "enough",
        "why": "*enough* — «достаточно», и стоит оно *после* прилагательного. А здесь «слишком шумная»: *too noisy*."
       },
       {
        "t": "very",
        "why": "*very noisy* — «очень шумная», но это может и не мешать. А здесь спать *нельзя* — значит, *too noisy*."
       }
      ]
     }
    },
    {
     "q": "Don't worry, the new sofa will fit. The living room is big ___.",
     "opts": [
      {
       "t": "enough",
       "ok": true,
       "why": "Диван поместится — комната *достаточно* большая: *big enough* (enough после прилагательного)."
      },
      {
       "t": "too",
       "why": "*too* ставят *перед* прилагательным, и значит оно «слишком». Здесь всё хорошо — «достаточно»: *big enough*."
      },
      {
       "t": "very",
       "why": "*very* ставят *перед* прилагательным (very big). После big подходит только *enough*."
      }
     ],
     "retry": {
      "q": "We can have the party in the garden. It's warm ___ today.",
      "opts": [
       {
        "t": "enough",
        "ok": true,
        "why": "Можно праздновать в саду — *достаточно* тепло: *warm enough*."
       },
       {
        "t": "too",
        "why": "*too* ставят *перед* прилагательным, и значит оно «слишком». Здесь всё хорошо — «достаточно»: *warm enough*."
       },
       {
        "t": "very",
        "why": "*very* ставят *перед* прилагательным (very warm). После warm подходит только *enough*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Ищем новый дом",
   "hint": "Проблема — это *too* + слово или *not* … слово + *enough*. *very* и *enough* без not — всё хорошо.",
   "items": [
    {
     "task": "Нажми на прилагательные, которые описывают *проблему* (с too или с not … enough). Сами too и enough не отмечай.",
     "text": "We want to move. Our flat is too small and the street is too noisy. The new house is very nice. The garden is big enough for a dog, but the kitchen isn't modern enough. And it's too far from my school!",
     "ok": [
      8,
      14,
      33,
      38
     ],
     "notes": {
      "20": "*very nice* — «очень милый»: это хорошо, не проблема.",
      "24": "*big enough* — «достаточно большой»: это хорошо, не проблема."
     },
     "why": "*too small*, *too noisy*, *isn't modern enough*, *too far* — проблемы. А *very nice* и *big enough* — всё хорошо.",
     "retry": {
      "task": "Нажми на прилагательные, которые описывают *проблему* (с too или с not … enough). Сами too и enough не отмечай.",
      "text": "Grandma's cottage is very old. In winter it isn't warm enough, and the windows are too small. The village shop is close enough. But the bus stop is too far, and the road isn't safe enough at night.",
      "ok": [
       9,
       16,
       29,
       34
      ],
      "notes": {
       "4": "*very old* — «очень старый»: так просто описывают дом, это не проблема.",
       "21": "*close enough* — «достаточно близко»: это хорошо, не проблема."
      },
      "why": "*isn't warm enough*, *too small*, *too far*, *isn't safe enough* — проблемы. А *very old* и *close enough* — не проблемы."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Скажи по-английски",
   "hint": "*слишком* — *too* + слово. *достаточно* — слово + *enough*. *недостаточно* — *not* … слово + *enough*.",
   "items": [
    {
     "q": "This bed isn't ___ (достаточно длинная) for my tall brother.",
     "answers": [
      "long enough"
     ],
     "why": "«Достаточно длинная» — *long enough*: enough после прилагательного.",
     "wrong": [
      {
       "a": [
        "enough long"
       ],
       "why": "*enough* ставится *после* прилагательного: *long enough*."
      },
      {
       "a": [
        "too long"
       ],
       "why": "*too long* — «слишком длинная». А нужно «недостаточно длинная»: isn't *long enough*."
      }
     ],
     "other": "«Достаточно» — enough, и оно стоит после прилагательного.",
     "retry": {
      "q": "Is your room ___ (достаточно большая) for a desk and a bed?",
      "answers": [
       "big enough"
      ],
      "why": "«Достаточно большая» — *big enough*: enough после прилагательного.",
      "wrong": [
       {
        "a": [
         "enough big"
        ],
        "why": "*enough* ставится *после* прилагательного: *big enough*."
       },
       {
        "a": [
         "too big"
        ],
        "why": "*too big* — «слишком большая». А спрашивают «достаточно большая?»: *big enough*."
       }
      ],
      "other": "«Достаточно» — enough, и оно стоит после прилагательного."
     }
    },
    {
     "q": "Turn the music down! It's ___ (слишком громкая).",
     "answers": [
      "too loud"
     ],
     "why": "«Слишком громкая» — *too loud*: too перед прилагательным.",
     "wrong": [
      {
       "a": [
        "to loud"
       ],
       "why": "«Слишком» пишется с двумя o: *too*. *to* — это «к, в»."
      },
      {
       "a": [
        "loud too"
       ],
       "why": "*too* ставится *перед* прилагательным: *too loud*."
      },
      {
       "a": [
        "very loud"
       ],
       "why": "*very loud* — «очень громкая». А нужно «слишком» — *too loud*."
      }
     ],
     "other": "«Слишком» — too, и оно стоит перед прилагательным.",
     "retry": {
      "q": "Grandad can't read the note. The letters are ___ (слишком маленькие).",
      "answers": [
       "too small"
      ],
      "why": "«Слишком маленькие» — *too small*: too перед прилагательным.",
      "wrong": [
       {
        "a": [
         "to small"
        ],
        "why": "«Слишком» пишется с двумя o: *too*. *to* — это «к, в»."
       },
       {
        "a": [
         "small too"
        ],
        "why": "*too* ставится *перед* прилагательным: *too small*."
       },
       {
        "a": [
         "very small"
        ],
        "why": "*very small* — «очень маленькие». А нужно «слишком» — *too small*."
       }
      ],
      "other": "«Слишком» — too, и оно стоит перед прилагательным."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Проблема или всё в порядке?",
   "hint": "*too* + слово и *not* … *enough* — проблема. Слово + *enough* без not и *very* + слово — всё в порядке.",
   "items": [
    {
     "cols": [
      "Проблема",
      "Всё в порядке"
     ],
     "cards": [
      {
       "t": "The rent is too expensive.",
       "c": 0,
       "why": "*too expensive* — слишком дорого: проблема."
      },
      {
       "t": "The flat is light enough.",
       "c": 1,
       "why": "*light enough* — достаточно светлая: всё хорошо."
      },
      {
       "t": "The bedroom isn't warm enough.",
       "c": 0,
       "why": "*isn't warm enough* — недостаточно тёплая: проблема."
      },
      {
       "t": "Our neighbours are very friendly.",
       "c": 1,
       "why": "*very friendly* — очень дружелюбные: всё хорошо."
      },
      {
       "t": "The bus goes too slowly.",
       "c": 0,
       "why": "*too slowly* — слишком медленно: проблема."
      },
      {
       "t": "The park is close enough.",
       "c": 1,
       "why": "*close enough* — достаточно близко: всё хорошо."
      }
     ],
     "why": "Проблема — too + слово, not … enough. Всё в порядке — слово + enough, very + слово.",
     "retry": {
      "cols": [
       "Проблема",
       "Всё в порядке"
      ],
      "cards": [
       {
        "t": "The kitchen is too small.",
        "c": 0,
        "why": "*too small* — слишком маленькая: проблема."
       },
       {
        "t": "The garden is big enough.",
        "c": 1,
        "why": "*big enough* — достаточно большой: всё хорошо."
       },
       {
        "t": "The street isn't safe enough.",
        "c": 0,
        "why": "*isn't safe enough* — недостаточно безопасная: проблема."
       },
       {
        "t": "The cottage is very cosy.",
        "c": 1,
        "why": "*very cosy* — очень уютный: всё хорошо."
       },
       {
        "t": "He drives too fast.",
        "c": 0,
        "why": "*too fast* — слишком быстро: проблема."
       },
       {
        "t": "She speaks clearly enough.",
        "c": 1,
        "why": "*clearly enough* — достаточно чётко: всё хорошо."
       }
      ],
      "why": "Проблема — too + слово, not … enough. Всё в порядке — слово + enough, very + слово."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Смотрим квартиру",
   "hint": "*too* — перед словом: слишком, мешает. *enough* — после слова: достаточно. *very* — очень, но не мешает.",
   "items": [
    {
     "names": [
      "Kate",
      "Mr Hall"
     ],
     "scene": "Кейт с мамой ищут квартиру. Мистер Холл, агент, показывает им вариант в центре.",
     "lines": [
      {
       "who": 1,
       "t": "Here's the living room. It's ___, isn't it?",
       "opts": [
        {
         "t": "very bright",
         "ok": true,
         "why": "Агент хвалит комнату — *very bright*, «очень светлая»."
        },
        {
         "t": "too bright",
         "why": "*too bright* — «слишком светлая», то есть это мешает. Агент так комнату хвалить не будет: *very bright*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, it's lovely. But the bedroom is ___ for my bed and my desk.",
       "opts": [
        {
         "t": "too small",
         "ok": true,
         "why": "Кровать и стол не помещаются — комната *слишком* маленькая: *too small*."
        },
        {
         "t": "small enough",
         "why": "*small enough* — «достаточно маленькая», будто это хорошо. А мебель не помещается: *too small*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the kitchen? Is it ___ for your family?",
       "opts": [
        {
         "t": "big enough",
         "ok": true,
         "why": "«Достаточно большая?» — *big enough*: enough после прилагательного."
        },
        {
         "t": "enough big",
         "why": "*enough* ставится *после* прилагательного: *big enough*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I think so. But the windows face the main road. It's ___ here.",
       "opts": [
        {
         "t": "too noisy",
         "ok": true,
         "why": "Окна на шумную дорогу — это мешает: *too noisy*, «слишком шумно»."
        },
        {
         "t": "noisy enough",
         "why": "*noisy enough* — «достаточно шумно», будто шум нужен. А здесь он мешает: *too noisy*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I see. Then you'll like the flat in Park Street. It's quiet, and the rent isn't ___.",
       "opts": [
        {
         "t": "too high",
         "ok": true,
         "why": "Плата за аренду *не слишком* высокая — это хорошо: *isn't too high*."
        },
        {
         "t": "high enough",
         "why": "*isn't high enough* — «недостаточно высокая», будто агент хочет, чтобы платили больше. Нужно *isn't too high*."
        }
       ]
      }
     ],
     "why": "*too* — слишком (мешает); слово + *enough* — достаточно; *very* — очень (не мешает).",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Бен с папой выбирают дом в деревне.",
      "lines": [
       {
        "who": 1,
        "t": "Look at this cottage, Ben! It's ___.",
        "opts": [
         {
          "t": "very pretty",
          "ok": true,
          "why": "Папа хвалит дом — *very pretty*, «очень красивый»."
         },
         {
          "t": "too pretty",
          "why": "*too pretty* — «слишком красивый», то есть это мешает. Папа так дом хвалить не будет: *very pretty*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, but the garden is ___ for football.",
        "opts": [
         {
          "t": "too small",
          "ok": true,
          "why": "В футбол не поиграть — сад *слишком* маленький: *too small*."
         },
         {
          "t": "small enough",
          "why": "*small enough* — «достаточно маленький», будто это хорошо. А играть негде: *too small*."
         }
        ]
       },
       {
        "who": 1,
        "t": "There's a big field behind it. Is that ___?",
        "opts": [
         {
          "t": "big enough",
          "ok": true,
          "why": "«Достаточно большое?» — *big enough*: enough после прилагательного."
         },
         {
          "t": "enough big",
          "why": "*enough* ставится *после* прилагательного: *big enough*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! But the school is ten miles away. That's ___.",
        "opts": [
         {
          "t": "too far",
          "ok": true,
          "why": "Десять миль до школы — это мешает: *too far*, «слишком далеко»."
         },
         {
          "t": "far enough",
          "why": "*far enough* — «достаточно далеко», будто так и надо. А это мешает: *too far*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. The school bus runs ___.",
        "opts": [
         {
          "t": "often enough",
          "ok": true,
          "why": "Автобус ходит *достаточно* часто — значит, всё хорошо: *often enough*."
         },
         {
          "t": "enough often",
          "why": "*enough* ставится *после* наречия: *often enough*."
         }
        ]
       }
      ],
      "why": "*too* — слишком (мешает); слово + *enough* — достаточно; *very* — очень (не мешает)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи то же с enough",
   "hint": "*too small* = *not big enough*. Возьми слово с противоположным смыслом и поставь *enough* после него.",
   "items": [
    {
     "src": "This room is too small.",
     "task": "Скажи то же самое с enough: This room isn't …",
     "answers": [
      "This room isn't big enough.",
      "This room is not big enough.",
      "This room isn't large enough.",
      "This room is not large enough."
     ],
     "why": "*too small* = *not big enough* — «недостаточно большая».",
     "wrong": [
      {
       "a": [
        "This room isn't enough big."
       ],
       "why": "*enough* ставится *после* прилагательного: *big enough*."
      },
      {
       "a": [
        "This room isn't small enough."
       ],
       "why": "*not small enough* — «недостаточно маленькая». А смысл — «слишком маленькая», то есть *not big enough*."
      }
     ],
     "other": "Начни так: This room isn't … — дальше прилагательное «большой» и enough.",
     "retry": {
      "src": "The flat is too dark.",
      "task": "Скажи то же самое с enough: The flat isn't …",
      "answers": [
       "The flat isn't light enough.",
       "The flat is not light enough.",
       "The flat isn't bright enough.",
       "The flat is not bright enough."
      ],
      "why": "*too dark* = *not light enough* — «недостаточно светлая».",
      "wrong": [
       {
        "a": [
         "The flat isn't enough light.",
         "The flat isn't enough bright."
        ],
        "why": "*enough* ставится *после* прилагательного: *light enough*."
       },
       {
        "a": [
         "The flat isn't dark enough."
        ],
        "why": "*not dark enough* — «недостаточно тёмная». А смысл — «слишком тёмная», то есть *not light enough*."
       }
      ],
      "other": "Начни так: The flat isn't … — дальше прилагательное «светлый» и enough."
     }
    },
    {
     "src": "You walk too slowly.",
     "task": "Скажи то же самое с enough: You don't walk …",
     "answers": [
      "You don't walk fast enough.",
      "You do not walk fast enough.",
      "You don't walk quickly enough.",
      "You do not walk quickly enough."
     ],
     "why": "*too slowly* = *not fast enough* — «недостаточно быстро».",
     "wrong": [
      {
       "a": [
        "You don't walk enough fast.",
        "You don't walk enough quickly."
       ],
       "why": "*enough* ставится *после* наречия: *fast enough*."
      },
      {
       "a": [
        "You don't walk slowly enough."
       ],
       "why": "*not slowly enough* — «недостаточно медленно». А смысл — «слишком медленно», то есть *not fast enough*."
      }
     ],
     "other": "Начни так: You don't walk … — дальше наречие «быстро» и enough.",
     "retry": {
      "src": "He speaks too quietly.",
      "task": "Скажи то же самое с enough: He doesn't speak …",
      "answers": [
       "He doesn't speak loudly enough.",
       "He does not speak loudly enough.",
       "He doesn't speak loud enough.",
       "He does not speak loud enough."
      ],
      "why": "*too quietly* = *not loudly enough* — «недостаточно громко».",
      "wrong": [
       {
        "a": [
         "He doesn't speak enough loudly."
        ],
        "why": "*enough* ставится *после* наречия: *loudly enough*."
       },
       {
        "a": [
         "He doesn't speak quietly enough."
        ],
        "why": "*not quietly enough* — «недостаточно тихо». А смысл — «слишком тихо», то есть *not loudly enough*."
       }
      ],
      "other": "Начни так: He doesn't speak … — дальше наречие «громко» и enough."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*too* + слово и *not* … *enough* — проблема. *very* + слово и слово + *enough* — всё хорошо.",
   "items": [
    {
     "q": "В четырёх фразах всё хорошо. Какая фраза лишняя?",
     "cards": [
      {
       "t": "too noisy",
       "ok": true,
       "why": "*too noisy* — «слишком шумно»: это проблема, поэтому лишняя."
      },
      {
       "t": "big enough",
       "why": "*big enough* — достаточно большой: хорошо."
      },
      {
       "t": "warm enough",
       "why": "*warm enough* — достаточно тёплый: хорошо."
      },
      {
       "t": "very cosy",
       "why": "*very cosy* — очень уютный: хорошо."
      },
      {
       "t": "light enough",
       "why": "*light enough* — достаточно светлый: хорошо."
      }
     ],
     "why": "Всё хорошо — *enough* без not и *very*. Проблема — *too*.",
     "retry": {
      "q": "В четырёх фразах есть проблема. Какая фраза лишняя?",
      "cards": [
       {
        "t": "very modern",
        "ok": true,
        "why": "*very modern* — «очень современный»: это не проблема, поэтому лишняя."
       },
       {
        "t": "too expensive",
        "why": "*too expensive* — слишком дорогой: проблема."
       },
       {
        "t": "too dark",
        "why": "*too dark* — слишком тёмный: проблема."
       },
       {
        "t": "not warm enough",
        "why": "*not warm enough* — недостаточно тёплый: проблема."
       },
       {
        "t": "too far",
        "why": "*too far* — слишком далеко: проблема."
       }
      ],
      "why": "Проблема — *too* и *not … enough*. *very* — просто «очень»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*too* — перед прилагательным или наречием, *enough* — после. Одно слово лишнее.",
   "items": [
    {
     "ru": "Этот дом недостаточно большой для нашей семьи.",
     "words": [
      "this",
      "house",
      "isn't",
      "big",
      "enough",
      "for",
      "our",
      "family"
     ],
     "extra": [
      "too"
     ],
     "answer": "This house isn't big enough for our family.",
     "why": "«Недостаточно большой» — *isn't big enough*: enough после прилагательного.",
     "extraWhy": {
      "too": "*too* — «слишком». А здесь «недостаточно» — *not … enough*."
     },
     "wrong": [
      {
       "a": "This house isn't enough big for our family.",
       "why": "*enough* ставится *после* прилагательного: *big enough*."
      }
     ],
     "other": "Начни с This house isn't, потом big enough, а в конце — for our family.",
     "retry": {
      "ru": "Эта улица недостаточно тихая для детей.",
      "words": [
       "this",
       "street",
       "isn't",
       "quiet",
       "enough",
       "for",
       "children"
      ],
      "extra": [
       "too"
      ],
      "answer": "This street isn't quiet enough for children.",
      "why": "«Недостаточно тихая» — *isn't quiet enough*: enough после прилагательного.",
      "extraWhy": {
       "too": "*too* — «слишком». А здесь «недостаточно» — *not … enough*."
      },
      "wrong": [
       {
        "a": "This street isn't enough quiet for children.",
        "why": "*enough* ставится *после* прилагательного: *quiet enough*."
       }
      ],
      "other": "Начни с This street isn't, потом quiet enough, а в конце — for children."
     }
    },
    {
     "ru": "Наш сосед водит машину слишком быстро.",
     "words": [
      "our",
      "neighbour",
      "drives",
      "his",
      "car",
      "too",
      "fast"
     ],
     "extra": [
      "enough"
     ],
     "answer": "Our neighbour drives his car too fast.",
     "why": "«Слишком быстро» — *too fast*: too перед наречием.",
     "extraWhy": {
      "enough": "*enough* — «достаточно». А здесь «слишком» — *too fast*."
     },
     "wrong": [
      {
       "a": "Our neighbour drives his car fast too.",
       "why": "*too* ставится *перед* наречием: *too fast*."
      }
     ],
     "other": "Начни с Our neighbour drives his car, в конце — too fast.",
     "retry": {
      "ru": "Мой брат говорит по телефону слишком громко.",
      "words": [
       "my",
       "brother",
       "talks",
       "on",
       "the",
       "phone",
       "too",
       "loudly"
      ],
      "extra": [
       "enough"
      ],
      "answer": "My brother talks on the phone too loudly.",
      "why": "«Слишком громко» — *too loudly*: too перед наречием.",
      "extraWhy": {
       "enough": "*enough* — «достаточно». А здесь «слишком» — *too loudly*."
      },
      "wrong": [
       {
        "a": "My brother talks on the phone loudly too.",
        "why": "*too* ставится *перед* наречием: *too loudly*."
       }
      ],
      "other": "Начни с My brother talks on the phone, в конце — too loudly.",
      "alt": [
       "My brother talks too loudly on the phone."
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "«Слишком» — *too* (две o). Если это хорошо и не мешает — *very*, а не too.",
   "items": [
    {
     "s": "Our neighbours are to noisy, so we can't sleep.",
     "bad": 3,
     "fix": [
      "too"
     ],
     "why": "«Слишком шумные» — *too noisy*. *to* — это «к, в».",
     "wrong": [
      {
       "a": [
        "very"
       ],
       "why": "*very noisy* — «очень шумные». Но спать нельзя — значит, *слишком*: *too*."
      }
     ],
     "pick": {
      "4": "*noisy* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "This flat is very small for five people, so we can't live here.",
      "bad": 3,
      "fix": [
       "too"
      ],
      "why": "Жить нельзя — квартира *слишком* маленькая: *too small*.",
      "wrong": [
       {
        "a": [
         "to"
        ],
        "why": "«Слишком» пишется с двумя o: *too*."
       }
      ],
      "pick": {
       "4": "*small* на месте. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "What a great house! The garden is too beautiful.",
     "bad": 7,
     "fix": [
      "very",
      "really",
      "so"
     ],
     "why": "Сад нравится — это хорошо, а не мешает: *very beautiful*. *too* — когда мешает.",
     "wrong": [
      {
       "a": [
        "enough"
       ],
       "why": "*enough* ставится *после* прилагательного. Здесь нужно «очень» — *very*."
      }
     ],
     "pick": {
      "8": "*beautiful* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "I love my room! It's too cosy.",
      "bad": 5,
      "fix": [
       "very",
       "really",
       "so"
      ],
      "why": "Комната нравится — это хорошо, а не мешает: *very cosy*. *too* — когда мешает.",
      "wrong": [
       {
        "a": [
         "enough"
        ],
        "why": "*enough* ставится *после* прилагательного. Здесь нужно «очень» — *very*."
       }
      ],
      "pick": {
       "6": "*cosy* на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь место: *too* — перед словом, *enough* — после. И смысл: *too* — когда мешает.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The bathroom is big enough for a bath.",
       "ok": true,
       "why": "Всё верно: enough после прилагательного — big enough.",
       "brief": "enough — после слова."
      },
      {
       "s": "This sofa is enough comfortable.",
       "ok": false,
       "why": "*enough* ставится *после* прилагательного: comfortable *enough*.",
       "brief": "enough — после: comfortable enough."
      },
      {
       "s": "The flat is too expensive. We can't rent it.",
       "ok": true,
       "why": "Всё верно: снять нельзя — слишком дорого, too expensive.",
       "brief": "Мешает — too."
      },
      {
       "s": "Our new house is too nice. We love it!",
       "ok": false,
       "why": "Дом нравится — это не мешает: *very* nice.",
       "brief": "Нравится — very nice."
      },
      {
       "s": "You don't clean your room carefully enough.",
       "ok": true,
       "why": "Всё верно: enough после наречия — carefully enough.",
       "brief": "enough — после наречия."
      },
      {
       "s": "Our street is too much noisy.",
       "ok": false,
       "why": "Перед прилагательным — просто *too*, без much: *too noisy*.",
       "brief": "Без much: too noisy."
      }
     ],
     "why": "*too* — перед словом, когда мешает; *enough* — после слова; *very* — очень, не мешает.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The rooms are light enough.",
        "ok": true,
        "why": "Всё верно: enough после прилагательного — light enough.",
        "brief": "enough — после слова."
       },
       {
        "s": "The garden isn't enough big for a pool.",
        "ok": false,
        "why": "*enough* ставится *после* прилагательного: big *enough*.",
        "brief": "enough — после: big enough."
       },
       {
        "s": "It's too cold in here. Close the window, please.",
        "ok": true,
        "why": "Всё верно: холодно так, что мешает, — too cold.",
        "brief": "Мешает — too."
       },
       {
        "s": "The view from our window is too beautiful. I love it!",
        "ok": false,
        "why": "Вид нравится — это не мешает: *very* beautiful.",
        "brief": "Нравится — very beautiful."
       },
       {
        "s": "He doesn't work hard enough.",
        "ok": true,
        "why": "Всё верно: enough после наречия — hard enough.",
        "brief": "enough — после наречия."
       },
       {
        "s": "We live to far from the city centre.",
        "ok": false,
        "why": "«Слишком» пишется с двумя o: *too* far.",
        "brief": "too — две o."
       }
      ],
      "why": "*too* — перед словом, когда мешает; *enough* — после слова; *very* — очень, не мешает."
     }
    }
   ]
  }
 ]
};
