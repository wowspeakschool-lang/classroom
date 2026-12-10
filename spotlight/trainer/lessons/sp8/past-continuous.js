/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-continuous",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Continuous",
 "title": "Past Continuous: I was reading when…, while…",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Continuous — «был в процессе»: что-то *шло, делалось* в какой-то момент прошлого. Форма: {b:was} / {o:were} + глагол с {o:-ing}.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*I, he, she, it*",
     "{b:was} + глагол{o:-ing}",
     "I {b:was} read{o:ing}.\nЯ читал."
    ],
    [
     "*you, we, they*",
     "{o:were} + глагол{o:-ing}",
     "They {o:were} danc{o:ing}.\nОни танцевали."
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда так говорим",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*В какой-то момент*\nat 8 pm, all day",
      "At 8 pm I {b:was} watch{o:ing} TV.\nВ 8 вечера я смотрел телевизор."
     ],
     [
      "*Прервали*\n{p:when} + короткое действие",
      "I {b:was} hav{o:ing} a bath {p:when} the phone rang.\nЯ принимал ванну, когда зазвонил телефон."
     ],
     [
      "*Одновременно*\n{p:while} — двое, каждый своё",
      "Mum {b:was} cook{o:ing} {p:while} Dad {b:was} read{o:ing}.\nМама готовила, а папа читал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "They was playing.",
    "good": "They were playing.",
    "why": "you, we, they — *were*."
   },
   {
    "bad": "I was read a book.",
    "good": "I was reading a book.",
    "why": "Без -ing нельзя."
   },
   {
    "bad": "She were sleeping.",
    "good": "She was sleeping.",
    "why": "I, he, she, it — *was*."
   }
  ],
  "remember": "{b:was} — I, he, she, it; {o:were} — you, we, they. И всегда глагол + {o:-ing}.",
  "note": "-ing: danc*e* → danc*ing* (e уходит), sw*im* → swi*mming* (согласная удваивается). Вместо when или while часто говорят *as* («когда, пока»): As I was walking home, I met Tom.",
  "examples": [
   {
    "en": "At nine o'clock last night I was chatting with my cousin online.",
    "ru": "Вчера в девять вечера я переписывался с двоюродным братом."
   },
   {
    "en": "She was reading a book when the lights went out.",
    "ru": "Она читала книгу, когда погас свет."
   },
   {
    "en": "Mum was cooking while Dad was laying the table.",
    "ru": "Мама готовила, а папа накрывал на стол."
   },
   {
    "en": "We were dancing all evening.",
    "ru": "Мы танцевали весь вечер."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "was или were?",
   "hint": "{b:was} — I, he, she, it и один человек; {o:were} — you, we, they и несколько человек.",
   "items": [
    {
     "q": "At six o'clock yesterday the twins ___ playing football in the park.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "*the twins* — их двое (they) → *were*."
      },
      {
       "t": "was",
       "why": "*was* — для одного (he, she, it). Близнецов двое — *were*."
      },
      {
       "t": "are",
       "why": "*are* — настоящее время, а речь о вчера: *were*."
      }
     ],
     "retry": {
      "q": "Yesterday at noon my parents ___ painting the kitchen.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "*my parents* — их двое (they) → *were*."
       },
       {
        "t": "was",
        "why": "*was* — для одного. Родителей двое — *were*."
       },
       {
        "t": "are",
        "why": "*are* — настоящее время, а речь о вчера: *were*."
       }
      ]
     }
    },
    {
     "q": "I ___ having a shower when you called.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "С *I* — *was*: I was having a shower."
      },
      {
       "t": "were",
       "why": "*were* — для you, we, they. С I — *was*."
      },
      {
       "t": "am",
       "why": "*am* — настоящее время, а звонок был в прошлом: *was*."
      }
     ],
     "retry": {
      "q": "My sister ___ doing her homework when I came in.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "*my sister* — она одна (she) → *was*."
       },
       {
        "t": "were",
        "why": "*were* — для нескольких. Сестра одна — *was*."
       },
       {
        "t": "is",
        "why": "*is* — настоящее время, а это было в прошлом: *was*."
       }
      ]
     }
    },
    {
     "q": "We ___ waiting for the bus when it started to snow.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "С *we* — *were*: we were waiting."
      },
      {
       "t": "was",
       "why": "*was* — для одного. We — это мы: *were*."
      },
      {
       "t": "did",
       "why": "*did* не ставят перед -ing. Шло действие — *were* waiting."
      }
     ],
     "retry": {
      "q": "You ___ talking on the phone when I knocked.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "С *you* — всегда *were*."
       },
       {
        "t": "was",
        "why": "С *you* — всегда *were*, даже если это один человек."
       },
       {
        "t": "are",
        "why": "*are* — настоящее время, а это было в прошлом: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прервали или одновременно? Разложи по столбикам",
   "hint": "Если во второй части короткое действие (rang, came, ran) — его прервали. Если в обеих частях was/were + -ing — шло одновременно.",
   "items": [
    {
     "cols": [
      "Действие прервали",
      "Шли одновременно"
     ],
     "why": "*when* — длинное действие прервали чем-то коротким. *while* (или *as*) — двое делают каждый своё в одно и то же время.",
     "cards": [
      {
       "t": "I was sleeping when the alarm went off.",
       "c": 0,
       "why": "Сон шёл, будильник *прервал* его: was sleeping … when … went off."
      },
      {
       "t": "Dad was driving when a cat ran across the road.",
       "c": 0,
       "why": "Папа ехал, и тут *выбежала* кошка: короткое действие прервало длинное."
      },
      {
       "t": "We were having lunch when Tom arrived.",
       "c": 0,
       "why": "Обед шёл, и тут *пришёл* Том."
      },
      {
       "t": "Mum was reading while Dad was cooking.",
       "c": 1,
       "why": "Двое, каждый своё, в одно время: was reading while … was cooking."
      },
      {
       "t": "The boys were playing chess while the girls were dancing.",
       "c": 1,
       "why": "Мальчики и девочки делали каждый своё одновременно."
      },
      {
       "t": "As I was washing up, my brother was drying the plates.",
       "c": 1,
       "why": "*As* = while: я мыл, а брат вытирал — в одно время."
      }
     ],
     "retry": {
      "cols": [
       "Действие прервали",
       "Шли одновременно"
      ],
      "why": "*when* — длинное действие прервали чем-то коротким. *while* (или *as*) — двое делают каждый своё в одно и то же время.",
      "cards": [
       {
        "t": "Kate was having a bath when the doorbell rang.",
        "c": 0,
        "why": "Ванна шла, звонок в дверь *прервал* её."
       },
       {
        "t": "I was walking home when I saw a fox.",
        "c": 0,
        "why": "Я шёл, и тут *увидел* лису: короткое действие."
       },
       {
        "t": "The kids were playing outside when it started to rain.",
        "c": 0,
        "why": "Игра шла, и тут *начался* дождь."
       },
       {
        "t": "Ben was singing while his sister was playing the guitar.",
        "c": 1,
        "why": "Бен пел, а сестра играла — в одно время."
       },
       {
        "t": "My parents were talking while we were watching TV.",
        "c": 1,
        "why": "Родители разговаривали, а мы смотрели телевизор — одновременно."
       },
       {
        "t": "As Mum was cutting the cake, Dad was taking photos.",
        "c": 1,
        "why": "*As* = while: мама резала торт, а папа фотографировал — в одно время."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Past Continuous",
   "say": "Впиши was или were и глагол из скобок с -ing.",
   "hint": "was/were + глагол с -ing. dance → dancing (e уходит), chat → chatting (согласная удваивается).",
   "items": [
    {
     "q": "At nine o'clock last night I ___ (chat) with my cousin online.",
     "answers": [
      "was chatting"
     ],
     "why": "I → *was*; chat → *chatting* (t удваивается). В 9 вечера разговор шёл.",
     "wrong": [
      {
       "a": [
        "chatted"
       ],
       "why": "*chatted* — просто «поболтал». А в 9 вечера разговор *шёл*: *was chatting*."
      },
      {
       "a": [
        "was chating"
       ],
       "why": "chat — короткое слово, гласная между согласными: t удваивается — chat*ting*."
      },
      {
       "a": [
        "were chatting"
       ],
       "why": "С I — *was*."
      }
     ],
     "other": "Нужно was + chat + -ing.",
     "retry": {
      "q": "At seven this morning my dad ___ (jog) in the park.",
      "answers": [
       "was jogging"
      ],
      "why": "my dad → *was*; jog → *jogging* (g удваивается). В 7 утра пробежка шла.",
      "wrong": [
       {
        "a": [
         "jogged"
        ],
        "why": "*jogged* — просто «пробежался». А в 7 утра пробежка *шла*: *was jogging*."
       },
       {
        "a": [
         "was joging"
        ],
        "why": "jog — короткое слово: g удваивается — jog*ging*."
       },
       {
        "a": [
         "were jogging"
        ],
        "why": "Папа один — *was*."
       }
      ],
      "other": "Нужно was + jog + -ing."
     }
    },
    {
     "q": "The guests ___ (dance) when the music suddenly stopped.",
     "answers": [
      "were dancing"
     ],
     "why": "the guests → они → *were*; dance → *dancing* (e уходит).",
     "wrong": [
      {
       "a": [
        "was dancing"
       ],
       "why": "Гостей много (they) — *were*."
      },
      {
       "a": [
        "were danceing"
       ],
       "why": "e на конце уходит: danc*ing*."
      },
      {
       "a": [
        "danced"
       ],
       "why": "Танцы *шли*, когда музыка остановилась: *were dancing*."
      }
     ],
     "other": "Нужно were + dance + -ing.",
     "retry": {
      "q": "The children ___ (make) a snowman when it got dark.",
      "answers": [
       "were making"
      ],
      "why": "the children → они → *were*; make → *making* (e уходит).",
      "wrong": [
       {
        "a": [
         "was making"
        ],
        "why": "Детей много (they) — *were*."
       },
       {
        "a": [
         "were makeing"
        ],
        "why": "e на конце уходит: mak*ing*."
       },
       {
        "a": [
         "made"
        ],
        "why": "Лепили *ещё*, когда стемнело: *were making*."
       }
      ],
      "other": "Нужно were + make + -ing."
     }
    },
    {
     "q": "Kate ___ (write) a birthday card while her brother was wrapping the present.",
     "answers": [
      "was writing"
     ],
     "why": "Kate → она → *was*; write → *writing* (e уходит). Оба дела шли одновременно.",
     "wrong": [
      {
       "a": [
        "were writing"
       ],
       "why": "Кейт одна — *was*."
      },
      {
       "a": [
        "was writeing"
       ],
       "why": "e на конце уходит: writ*ing*."
      },
      {
       "a": [
        "wrote"
       ],
       "why": "При while оба действия *шли*: was writing … was wrapping."
      }
     ],
     "other": "Нужно was + write + -ing.",
     "retry": {
      "q": "Ben ___ (sit) in the garden while his friends were playing football.",
      "answers": [
       "was sitting"
      ],
      "why": "Ben → он → *was*; sit → *sitting* (t удваивается). Оба дела шли одновременно.",
      "wrong": [
       {
        "a": [
         "were sitting"
        ],
        "why": "Бен один — *was*."
       },
       {
        "a": [
         "was siting"
        ],
        "why": "sit — короткое слово: t удваивается — sit*ting*."
       },
       {
        "a": [
         "sat"
        ],
        "why": "При while оба действия *шли*: was sitting … were playing."
       }
      ],
      "other": "Нужно was + sit + -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был вчера?",
   "hint": "Что шло в какой-то момент прошлого — was/were + -ing. С I, he, she — was, с you, we, they — were.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия весь вечер не могла дозвониться до Лео.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, I called you three times last night! Where were you?"
      },
      {
       "who": 1,
       "t": "Sorry! At seven I ___ my bike in the park.",
       "opts": [
        {
         "t": "was riding",
         "ok": true,
         "why": "В 7 часов поездка *шла* — was riding."
        },
        {
         "t": "were riding",
         "why": "С I — *was*: I was riding."
        },
        {
         "t": "was ride",
         "why": "После was нужен глагол с -ing: *riding*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And at eight?"
      },
      {
       "who": 1,
       "t": "At eight my parents and I ___ dinner at Granny's.",
       "opts": [
        {
         "t": "were having",
         "ok": true,
         "why": "my parents and I — это мы (we) → *were having*."
        },
        {
         "t": "was having",
         "why": "my parents and I — это мы, а с we — *were*."
        },
        {
         "t": "were have",
         "why": "Нужен глагол с -ing: were *having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, but I called again at ten!"
      },
      {
       "who": 1,
       "t": "Oh, at ten I ___. I was really tired.",
       "opts": [
        {
         "t": "was sleeping",
         "ok": true,
         "why": "В 10 сон *шёл* — was sleeping."
        },
        {
         "t": "slept",
         "why": "*slept* — «поспал» как целое событие. Нужно: в 10 я *спал* — was sleeping."
        },
        {
         "t": "were sleeping",
         "why": "С I — *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I ___ my maths homework while you were sleeping!",
       "opts": [
        {
         "t": "was doing",
         "ok": true,
         "why": "Двое, каждый своё, в одно время: I was doing … while you were sleeping."
        },
        {
         "t": "were doing",
         "why": "С I — *was*."
        },
        {
         "t": "was do",
         "why": "После was нужен глагол с -ing: *doing*."
        }
       ]
      }
     ],
     "why": "Что шло в какой-то момент прошлого (at seven, at ten) или одновременно с другим (while) — was/were + -ing.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Вчера вечером на улице Сэма погас свет. Кейт расспрашивает его.",
      "lines": [
       {
        "who": 0,
        "t": "Is it true the lights went out in your street last night?"
       },
       {
        "who": 1,
        "t": "Yes! I ___ a film when suddenly everything went dark.",
        "opts": [
         {
          "t": "was watching",
          "ok": true,
          "why": "Фильм *шёл*, когда погас свет: was watching."
         },
         {
          "t": "watched",
          "why": "*watched* — «посмотрел» целиком. А свет погас *во время* фильма: was watching."
         },
         {
          "t": "were watching",
          "why": "С I — *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! What about your sister?"
       },
       {
        "who": 1,
        "t": "She ___ a shower! She was really angry.",
        "opts": [
         {
          "t": "was having",
          "ok": true,
          "why": "she → *was*, have → *having*: душ шёл в этот момент."
         },
         {
          "t": "were having",
          "why": "she — одна: *was*."
         },
         {
          "t": "was haveing",
          "why": "e на конце уходит: hav*ing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your parents?"
       },
       {
        "who": 1,
        "t": "They ___ dinner in the kitchen. Dad couldn't see anything!",
        "opts": [
         {
          "t": "were cooking",
          "ok": true,
          "why": "they → *were cooking*: готовка шла в этот момент."
         },
         {
          "t": "was cooking",
          "why": "they — несколько человек: *were*."
         },
         {
          "t": "cooking",
          "why": "Без were нельзя: they *were* cooking."
         }
        ]
       }
      ],
      "why": "Что шло в тот момент, когда погас свет, — was/were + -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Continuous",
   "hint": "Past Continuous — два слова: was или were + глагол с -ing. was без -ing и слова на -ing, которые не глаголы (evening, morning), не считаются.",
   "items": [
    {
     "task": "Нажми на все слова, из которых состоит Past Continuous: was/were и глагол с -ing.",
     "text": "It was a lovely evening at Kate's birthday party. Some guests were dancing in the living room. Kate's dad was taking photos while her mum was cutting the cake. Suddenly the lights went out!",
     "ok": [
      11,
      12,
      19,
      20,
      25,
      26
     ],
     "notes": {
      "1": "Здесь *was* без глагола на -ing: «был (прекрасный вечер)». Это не Past Continuous.",
      "4": "*evening* — «вечер». Окончание похоже, но это не глагол с -ing.",
      "15": "*living room* — «гостиная», название комнаты. Past Continuous здесь — were dancing.",
      "32": "*went out* — Past Simple: свет погас разом, это короткое действие."
     },
     "why": "Past Continuous: were dancing, was taking, was cutting — это шло, когда погас свет (went out).",
     "retry": {
      "task": "Нажми на все слова, из которых состоит Past Continuous: was/were и глагол с -ing.",
      "text": "It was a cold morning in December. Tom was walking to school and his sister was singing a song. Their friends were waiting at the bus stop. Then it started to snow!",
      "ok": [
       8,
       9,
       15,
       16,
       21,
       22
      ],
      "notes": {
       "1": "Здесь *was* без глагола на -ing: «было (холодное утро)». Это не Past Continuous.",
       "4": "*morning* — «утро». Окончание похоже, но это не глагол с -ing.",
       "29": "*started* — Past Simple: снег начался — короткое действие."
      },
      "why": "Past Continuous: was walking, was singing, were waiting — это шло, когда начался снег (started)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, что действие шло",
   "hint": "was/were + глагол с -ing. Одновременно — соединяем через while, и в обеих частях Past Continuous.",
   "items": [
    {
     "src": "At eight o'clock last night Ben did his homework.",
     "task": "В 8 вечера Бен был *в процессе*: поставь глагол в Past Continuous.",
     "answers": [
      "At eight o'clock last night Ben was doing his homework.",
      "Ben was doing his homework at eight o'clock last night."
     ],
     "why": "В конкретный момент прошлого действие шло: Ben *was doing*.",
     "wrong": [
      {
       "a": [
        "At eight o'clock last night Ben were doing his homework."
       ],
       "why": "Бен один — *was*."
      },
      {
       "a": [
        "At eight o'clock last night Ben was do his homework."
       ],
       "why": "После was — глагол с -ing: *doing*."
      }
     ],
     "other": "Замени did на was + do + -ing.",
     "retry": {
      "src": "At ten o'clock yesterday morning the girls played tennis.",
      "task": "В 10 утра девочки были *в процессе*: поставь глагол в Past Continuous.",
      "answers": [
       "At ten o'clock yesterday morning the girls were playing tennis.",
       "The girls were playing tennis at ten o'clock yesterday morning."
      ],
      "why": "В конкретный момент прошлого действие шло: the girls *were playing*.",
      "wrong": [
       {
        "a": [
         "At ten o'clock yesterday morning the girls was playing tennis."
        ],
        "why": "Девочек несколько (they) — *were*."
       },
       {
        "a": [
         "At ten o'clock yesterday morning the girls were play tennis."
        ],
        "why": "После were — глагол с -ing: *playing*."
       }
      ],
      "other": "Замени played на were + play + -ing."
     }
    },
    {
     "src": "Dad washed the car. My brothers played football.",
     "task": "Это шло *одновременно*. Соедини через *while*, оба глагола — в Past Continuous.",
     "answers": [
      "Dad was washing the car while my brothers were playing football.",
      "While Dad was washing the car, my brothers were playing football.",
      "My brothers were playing football while Dad was washing the car.",
      "While my brothers were playing football, Dad was washing the car."
     ],
     "why": "Двое, каждый своё, в одно время: was washing … while … were playing.",
     "wrong": [
      {
       "a": [
        "Dad washed the car while my brothers played football."
       ],
       "why": "Нужно показать, что оба действия *шли*: was washing, were playing."
      },
      {
       "a": [
        "Dad was washing the car while my brothers was playing football."
       ],
       "why": "my brothers — они: *were* playing."
      },
      {
       "a": [
        "Dad were washing the car while my brothers were playing football."
       ],
       "why": "Папа один: *was* washing."
      }
     ],
     "other": "Dad was washing the car while … — и вторая часть тоже в Past Continuous.",
     "retry": {
      "src": "Kate tidied her room. Her sister walked the dog.",
      "task": "Это шло *одновременно*. Соедини через *while*, оба глагола — в Past Continuous.",
      "answers": [
       "Kate was tidying her room while her sister was walking the dog.",
       "While Kate was tidying her room, her sister was walking the dog.",
       "Her sister was walking the dog while Kate was tidying her room.",
       "While her sister was walking the dog, Kate was tidying her room."
      ],
      "why": "Двое, каждая своё, в одно время: was tidying … while … was walking. tidy → tidying (y остаётся).",
      "wrong": [
       {
        "a": [
         "Kate tidied her room while her sister walked the dog."
        ],
        "why": "Нужно показать, что оба действия *шли*: was tidying, was walking."
       },
       {
        "a": [
         "Kate was tidiing her room while her sister was walking the dog."
        ],
        "why": "tidy + ing → *tidying*: y остаётся."
       },
       {
        "a": [
         "Kate were tidying her room while her sister were walking the dog."
        ],
        "why": "Кейт одна и сестра одна — *was*."
       }
      ],
      "other": "Kate was tidying her room while … — и вторая часть тоже в Past Continuous."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "{b:was} — I, he, she, it и один человек; {o:were} — you, we, they и несколько человек. После was/were — глагол с -ing.",
   "items": [
    {
     "q": "Где ошибка в форме? Найди лишнее.",
     "cards": [
      {
       "t": "I was sleeping",
       "why": "I → was, + -ing — верно."
      },
      {
       "t": "They were swimming",
       "why": "they → were, swim → swimming — верно."
      },
      {
       "t": "We was waiting",
       "ok": true,
       "why": "we → *were*: We were waiting. Остальные — без ошибок."
      },
      {
       "t": "She was writing",
       "why": "she → was, write → writing — верно."
      },
      {
       "t": "You were running",
       "why": "you → were, run → running — верно."
      }
     ],
     "why": "was — I, he, she, it; were — you, we, they.",
     "retry": {
      "q": "Где ошибка в форме? Найди лишнее.",
      "cards": [
       {
        "t": "He was laughing",
        "why": "he → was, + -ing — верно."
       },
       {
        "t": "The kids were shouting",
        "why": "the kids → they → were — верно."
       },
       {
        "t": "My dad were driving",
        "ok": true,
        "why": "my dad — он один → *was*: My dad was driving. Остальные — без ошибок."
       },
       {
        "t": "I was dreaming",
        "why": "I → was, + -ing — верно."
       },
       {
        "t": "We were singing",
        "why": "we → were, sing → singing — верно."
       }
      ],
      "why": "was — I, he, she, it; were — you, we, they."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "{b:was} — I, he, she, it и один человек; {o:were} — you, we, they и несколько человек. После was/were — глагол с -ing.",
   "items": [
    {
     "s": "The children was playing in the garden when it started to rain.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "*the children* — они: *were* playing.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Это было в прошлом: *were*."
      }
     ],
     "pick": {
      "9": "*started* — верно: дождь начался, это короткое действие (Past Simple).",
      "3": "*playing* — верно, глагол с -ing на месте. Ошибка перед ним."
     },
     "retry": {
      "s": "My parents was watching a film when I got home.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "*my parents* — они: *were* watching.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Это было в прошлом: *were*."
       }
      ],
      "pick": {
       "8": "*got* — верно: я пришёл, это короткое действие (Past Simple).",
       "3": "*watching* — верно, глагол с -ing на месте. Ошибка перед ним."
      }
     }
    },
    {
     "s": "I was walk home when I saw Tom.",
     "bad": 2,
     "fix": [
      "walking"
     ],
     "why": "После was — глагол с -ing: was *walking*.",
     "wrong": [
      {
       "a": [
        "walked"
       ],
       "why": "Действие шло — после was нужен глагол с -ing: was walk*ing*."
      }
     ],
     "pick": {
      "6": "*saw* — верно: увидел — короткое действие (Past Simple)."
     },
     "retry": {
      "s": "We were swim in the sea when it started to rain.",
      "bad": 2,
      "fix": [
       "swimming"
      ],
      "why": "После were — глагол с -ing: were *swimming*.",
      "wrong": [
       {
        "a": [
         "swiming"
        ],
        "why": "swim: m удваивается — swim*ming*."
       },
       {
        "a": [
         "swam"
        ],
        "why": "После were — глагол с -ing: *swimming*."
       }
      ],
      "pick": {
       "8": "*started* — верно: дождь начался, это короткое действие (Past Simple)."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "hint": "was/were + -ing — действие *шло* (было в процессе) в тот момент. when + короткое действие — его прервали; while — двое делали каждый своё в одно время.",
   "items": [
    {
     "q": "Прочитай предложение. Верно ли объяснение после стрелки?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Past Continuous — действие шло, было в процессе: в какой-то момент, когда его прервали, или одновременно с другим.",
     "rows": [
      {
       "s": "Kate was having a shower when the phone rang. → Звонок раздался, когда Кейт была в душе.",
       "ok": true,
       "why": "was having — душ уже шёл, звонок его прервал.",
       "brief": "Душ шёл, звонок его прервал."
      },
      {
       "s": "Mum was cooking while Dad was reading. → Мама и папа делали это в одно время.",
       "ok": true,
       "why": "while + Past Continuous в обеих частях — одновременно.",
       "brief": "while — одновременно."
      },
      {
       "s": "At ten o'clock I was sleeping. → Я лёг спать ровно в десять.",
       "ok": false,
       "why": "was sleeping — в 10 сон уже *шёл*: «в десять я спал». Лёг раньше.",
       "brief": "В 10 я уже спал."
      },
      {
       "s": "We were playing chess all evening. → Мы сыграли одну быструю партию.",
       "ok": false,
       "why": "all evening + were playing — игра шла весь вечер.",
       "brief": "Играли весь вечер."
      },
      {
       "s": "Tom was riding his bike when he saw a fox. → Том увидел лису ещё до того, как сел на велосипед.",
       "ok": false,
       "why": "was riding — он уже ехал, когда увидел лису.",
       "brief": "Увидел лису, когда уже ехал."
      }
     ],
     "retry": {
      "q": "Прочитай предложение. Верно ли объяснение после стрелки?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Past Continuous — действие шло, было в процессе: в какой-то момент, когда его прервали, или одновременно с другим.",
      "rows": [
       {
        "s": "I was reading when the lights went out. → Свет погас, пока я читал.",
        "ok": true,
        "why": "was reading — чтение шло, свет погас посреди него.",
        "brief": "Чтение шло, свет погас."
       },
       {
        "s": "The boys were swimming while the girls were playing volleyball. → Мальчики и девочки были заняты каждый своим в одно и то же время.",
        "ok": true,
        "why": "while + Past Continuous в обеих частях — одновременно.",
        "brief": "while — одновременно."
       },
       {
        "s": "At six o'clock Dad was driving home. → В шесть папа только сел в машину.",
        "ok": false,
        "why": "was driving — в 6 он уже ехал, был в пути.",
        "brief": "В 6 папа уже ехал."
       },
       {
        "s": "It was raining all day. → Дождь шёл весь день.",
        "ok": true,
        "why": "all day + was raining — дождь шёл весь день.",
        "brief": "Шёл весь день."
       },
       {
        "s": "Anna was painting when she spilt the water. → Анна сначала пролила воду, а потом начала рисовать.",
        "ok": false,
        "why": "was painting — она уже рисовала, когда пролила воду.",
        "brief": "Пролила воду, когда уже рисовала."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Длинное действие — was/were + -ing; короткое после when — в Past Simple. while соединяет два длинных действия.",
   "items": [
    {
     "ru": "Я делал уроки, когда пришёл папа.",
     "words": [
      "I",
      "was",
      "doing",
      "my",
      "homework",
      "when",
      "Dad",
      "came",
      "home"
     ],
     "extra": [
      "did"
     ],
     "extraWhy": {
      "did": "*did* — «сделал» целиком. А уроки *шли*, когда пришёл папа: was doing."
     },
     "answer": "I was doing my homework when Dad came home.",
     "alt": [
      "When Dad came home, I was doing my homework.",
      "Dad came home when I was doing my homework."
     ],
     "why": "Уроки шли (was doing), их прервал приход папы (came home).",
     "wrong": [
      {
       "a": "I was doing my homework when came Dad home",
       "why": "После when — сначала кто (Dad), потом глагол (came)."
      }
     ],
     "other": "Начни с I was doing my homework …",
     "retry": {
      "ru": "Мы обедали, когда позвонила Кейт.",
      "words": [
       "We",
       "were",
       "having",
       "lunch",
       "when",
       "Kate",
       "phoned"
      ],
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "С we — *were*, не was."
      },
      "answer": "We were having lunch when Kate phoned.",
      "alt": [
       "When Kate phoned, we were having lunch.",
       "Kate phoned when we were having lunch."
      ],
      "why": "Обед шёл (were having), его прервал звонок Кейт (phoned).",
      "wrong": [
       {
        "a": "We were having lunch when phoned Kate",
        "why": "После when — сначала кто (Kate), потом глагол (phoned)."
       }
      ],
      "other": "Начни с We were having lunch …"
     }
    },
    {
     "ru": "Анна мыла посуду, а её брат смотрел мультфильмы.",
     "words": [
      "Anna",
      "was",
      "washing",
      "the",
      "dishes",
      "while",
      "her",
      "brother",
      "was",
      "watching",
      "cartoons"
     ],
     "extra": [
      "were"
     ],
     "extraWhy": {
      "were": "Анна одна и брат один — *was*, не were."
     },
     "answer": "Anna was washing the dishes while her brother was watching cartoons.",
     "alt": [
      "While her brother was watching cartoons, Anna was washing the dishes.",
      "Her brother was watching cartoons while Anna was washing the dishes.",
      "While Anna was washing the dishes, her brother was watching cartoons."
     ],
     "why": "Двое, каждый своё, в одно время: was washing … while … was watching.",
     "other": "Начни с Anna was washing the dishes while …",
     "retry": {
      "ru": "Папа читал газету, а мама работала в саду.",
      "words": [
       "Dad",
       "was",
       "reading",
       "a",
       "newspaper",
       "while",
       "Mum",
       "was",
       "working",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "were"
      ],
      "extraWhy": {
       "were": "Папа один и мама одна — *was*, не were."
      },
      "answer": "Dad was reading a newspaper while Mum was working in the garden.",
      "alt": [
       "While Mum was working in the garden, Dad was reading a newspaper.",
       "Mum was working in the garden while Dad was reading a newspaper.",
       "While Dad was reading a newspaper, Mum was working in the garden."
      ],
      "why": "Двое, каждый своё, в одно время: was reading … while … was working.",
      "other": "Начни с Dad was reading a newspaper while …"
     }
    }
   ]
  }
 ]
};
