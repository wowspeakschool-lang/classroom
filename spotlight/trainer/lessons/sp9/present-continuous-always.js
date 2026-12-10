/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-continuous-always",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Continuous",
 "title": "Present Continuous: Prices are rising. He's always borrowing my things!",
 "memo": {
  "rule": "Ещё два особых случая *Present Continuous* ({b:am / is / are} + {o:-ing}): что-то *меняется* на наших глазах — и кто-то *постоянно* делает что-то, что нас *раздражает*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Меняется, растёт}\n*get, become, grow, rise, change*",
     "Prices {b:are} ris{o:ing}.\nЦены растут.\nThe days {b:are} gett{o:ing} shorter and shorter.\nДни становятся всё короче."
    ],
    [
     "{r:Раздражает}\n*always, constantly, continually*",
     "My brother {b:is} {p:always} borrow{o:ing} my things!\nБрат вечно берёт мои вещи!\nYou{b:'re} {p:constantly} interrupt{o:ing} me!\nТы постоянно меня перебиваешь!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Куда ставить always",
    "head": [
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "{b:am / is / are} + {p:always} + {o:-ing}",
      "She{b:'s} {p:always} los{o:ing} her keys!\nОна вечно теряет ключи!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My sister always is taking my phone!",
    "good": "My sister is always taking my phone!",
    "why": "*always* — между is и -ing."
   },
   {
    "bad": "You are constantly complain!",
    "good": "You are constantly complaining!",
    "why": "Глагол всё равно с *-ing*."
   },
   {
    "bad": "The town get bigger and bigger.",
    "good": "The town is getting bigger and bigger.",
    "why": "Меняется на наших глазах — *is getting*."
   }
  ],
  "remember": "*always* с Present Continuous — это не «всегда», а «вечно, опять!» — с раздражением: {b:is} {p:always} {o:-ing}.",
  "note": "*bigger and bigger, more and more expensive* — «всё больше и больше, всё дороже и дороже» — частые соседи Present Continuous, когда что-то меняется.",
  "examples": [
   {
    "en": "Our town festival is getting more popular every year.",
    "ru": "Наш городской фестиваль с каждым годом становится всё популярнее."
   },
   {
    "en": "Tickets for the carnival are becoming more and more expensive.",
    "ru": "Билеты на карнавал становятся всё дороже и дороже."
   },
   {
    "en": "You're always leaving your things everywhere!",
    "ru": "Ты вечно разбрасываешь свои вещи!"
   },
   {
    "en": "Our neighbours are constantly having noisy parties!",
    "ru": "Соседи постоянно устраивают шумные вечеринки!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Вечно ты так!",
   "hint": "Раздражение: *am / is / are* + *always / constantly* + глагол с *-ing*. Порядок слов важен.",
   "items": [
    {
     "q": "My little brother ___ my phone without asking! It's so annoying!",
     "opts": [
      {
       "t": "is always taking",
       "ok": true,
       "why": "Раздражение: *is* + *always* + tak*ing*."
      },
      {
       "t": "always is taking",
       "why": "*always* стоит между *is* и -ing: is always taking."
      },
      {
       "t": "is always take",
       "why": "Глагол всё равно с -ing: is always tak*ing*."
      }
     ],
     "retry": {
      "q": "You ___ about the weather! Please stop!",
      "opts": [
       {
        "t": "are constantly complaining",
        "ok": true,
        "why": "Раздражение: *are* + *constantly* + complain*ing*."
       },
       {
        "t": "constantly are complaining",
        "why": "*constantly* стоит между *are* и -ing: are constantly complaining."
       },
       {
        "t": "are constantly complain",
        "why": "Глагол всё равно с -ing: are constantly complain*ing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется или раздражает?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Есть *always, constantly, continually* — говорящий раздражён. Есть *get, become, grow, rise* — что-то меняется.",
   "items": [
    {
     "cols": [
      "Меняется, растёт",
      "Раздражает"
     ],
     "why": "Меняется — get, become, grow, rise, change (+ bigger and bigger). Раздражает — always / constantly / continually с Present Continuous.",
     "cards": [
      {
       "t": "The festival is getting more popular every year.",
       "c": 0,
       "why": "*is getting more popular* — фестиваль меняется, становится популярнее."
      },
      {
       "t": "My sister is always borrowing my clothes!",
       "c": 1,
       "why": "*is always borrowing* — вечно берёт, это раздражает."
      },
      {
       "t": "Tickets for the carnival are becoming more expensive.",
       "c": 0,
       "why": "*are becoming more expensive* — цены меняются."
      },
      {
       "t": "Our neighbours are constantly having noisy parties!",
       "c": 1,
       "why": "*are constantly having* — постоянно устраивают, это раздражает."
      },
      {
       "t": "More and more people are celebrating Halloween in Russia.",
       "c": 0,
       "why": "*More and more people* — таких людей становится всё больше."
      },
      {
       "t": "You're always losing your keys!",
       "c": 1,
       "why": "*always losing* — вечно теряешь, это раздражает."
      }
     ],
     "retry": {
      "cols": [
       "Меняется, растёт",
       "Раздражает"
      ],
      "why": "Меняется — get, become, grow, rise, change (+ bigger and bigger). Раздражает — always / constantly / continually с Present Continuous.",
      "cards": [
       {
        "t": "The weather is getting colder and colder.",
        "c": 0,
        "why": "*colder and colder* — погода меняется."
       },
       {
        "t": "Dad is constantly checking his phone at dinner!",
        "c": 1,
        "why": "*is constantly checking* — постоянно, это раздражает."
       },
       {
        "t": "Our little town is growing fast.",
        "c": 0,
        "why": "*is growing* — город растёт, меняется."
       },
       {
        "t": "You're always talking during the film!",
        "c": 1,
        "why": "*always talking* — вечно болтаешь, это раздражает."
       },
       {
        "t": "Prices for Christmas presents are rising.",
        "c": 0,
        "why": "*are rising* — цены растут."
       },
       {
        "t": "My cousin is continually asking silly questions!",
        "c": 1,
        "why": "*is continually asking* — без конца спрашивает, это раздражает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Всё больше и больше",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Что-то меняется на наших глазах — *am / is / are* + *-ing*. get — getting (t удваиваем), become — becoming (e убираем).",
   "items": [
    {
     "q": "It's November, and the days ___ (get) shorter and shorter.",
     "answers": [
      "are getting",
      "'re getting"
     ],
     "why": "Дни меняются, становятся короче — *are getting* (t удваиваем).",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "*get* — Present Simple. А здесь изменение идёт сейчас, *shorter and shorter*: *are getting*."
      },
      {
       "a": [
        "are geting"
       ],
       "why": "get — один слог, гласная + согласная: t удваиваем, *getting*."
      },
      {
       "a": [
        "is getting"
       ],
       "why": "*the days* — их много (they): *are getting*."
      }
     ],
     "other": "Нужен Present Continuous: *are* + глагол с -ing.",
     "retry": {
      "q": "My grandad's hair ___ (become) whiter and whiter.",
      "answers": [
       "is becoming",
       "'s becoming"
      ],
      "why": "Волосы меняются, становятся всё белее — *is becoming* (e убираем).",
      "wrong": [
       {
        "a": [
         "becomes"
        ],
        "why": "*becomes* — Present Simple. А здесь изменение идёт сейчас, *whiter and whiter*: *is becoming*."
       },
       {
        "a": [
         "is becomeing"
        ],
        "why": "Немое -e перед -ing убираем: *becoming*."
       },
       {
        "a": [
         "are becoming"
        ],
        "why": "*hair* — в английском одно, неисчисляемое (it): *is becoming*."
       }
      ],
      "other": "Нужен Present Continuous: *is* + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Брат и сестра",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Раздражение — *am / is / are* + *always* + *-ing*. Перемены — *am / is / are* + *-ing* (getting darker, longer and longer).",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "Кейт заходит к брату и видит у него свои наушники.",
     "lines": [
      {
       "who": 0,
       "t": "Sam! You ___ my headphones! Give them back!",
       "opts": [
        {
         "t": "are always taking",
         "ok": true,
         "why": "Раздражение: *are* + *always* + tak*ing*."
        },
        {
         "t": "always are taking",
         "why": "*always* стоит между *are* и -ing: are always taking."
        },
        {
         "t": "is always taking",
         "why": "*You* — с you всегда *are*: are always taking."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry! Mine are broken. Anyway, look outside — it ___ dark already.",
       "opts": [
        {
         "t": "is getting",
         "ok": true,
         "why": "Темнеет прямо на глазах — *is getting dark*."
        },
        {
         "t": "is geting",
         "why": "get — один слог, гласная + согласная: t удваиваем, *getting*."
        },
        {
         "t": "gets",
         "why": "*gets* — Present Simple. А здесь темнеет прямо сейчас: *is getting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, the nights ___ longer and longer. But I love autumn!",
       "opts": [
        {
         "t": "are getting",
         "ok": true,
         "why": "Ночи меняются, становятся длиннее — *are getting*."
        },
        {
         "t": "is getting",
         "why": "*the nights* — их много (they): *are getting*."
        },
        {
         "t": "are get",
         "why": "После *are* нужен глагол с -ing: *are getting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Me too! Bonfire Night is only two weeks away!"
      }
     ],
     "why": "Вечно берёшь — раздражение (are always taking). Темнеет, ночи всё длиннее — перемены (is getting, are getting).",
     "retry": {
      "names": [
       "Mia",
       "Dad"
      ],
      "scene": "Мия собирается на карнавал, а папа её торопит.",
      "lines": [
       {
        "who": 1,
        "t": "Mia, hurry up! You ___ late!",
        "opts": [
         {
          "t": "are always running",
          "ok": true,
          "why": "Раздражение: *are* + *always* + ru*nning* (n удваиваем)."
         },
         {
          "t": "are always runing",
          "why": "run — один слог, гласная + согласная: n удваиваем, *running*."
         },
         {
          "t": "always are running",
          "why": "*always* стоит между *are* и -ing: are always running."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sorry, Dad! I can't find my mask. And the crowds ___ bigger every minute!",
        "opts": [
         {
          "t": "are getting",
          "ok": true,
          "why": "Толпа растёт на глазах — *are getting bigger*."
         },
         {
          "t": "is getting",
          "why": "*the crowds* — их много (they): *are getting*."
         },
         {
          "t": "get",
          "why": "*get* — Present Simple. А толпа растёт прямо сейчас: *are getting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know. The carnival ___ more popular every year.",
        "opts": [
         {
          "t": "is becoming",
          "ok": true,
          "why": "Карнавал меняется, становится популярнее — *is becoming*."
         },
         {
          "t": "is becomeing",
          "why": "Немое -e перед -ing убираем: *becoming*."
         },
         {
          "t": "are becoming",
          "why": "*The carnival* — один (it): *is becoming*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Found it! Let's go!"
       }
      ],
      "why": "Вечно опаздываешь — раздражение (are always running). Толпа и популярность растут — перемены (are getting, is becoming)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Всё меняется",
   "hint": "Ищи *am / is / are* + *-ing* с глаголами изменения: *change, get, grow, become, disappear*.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают, что что-то меняется (только на слово с -ing).",
     "text": "Our town festival is changing. Every year it is getting bigger, and the crowds are growing. The food at the stalls is becoming more expensive. But we still go there every summer!",
     "ok": [
      4,
      9,
      15,
      22
     ],
     "notes": {
      "28": "*go every summer* — Present Simple, привычка: ходим каждое лето. Это не изменение."
     },
     "why": "Меняется: is *changing*, is *getting* bigger, are *growing*, is *becoming* more expensive. А *go* — привычка, Present Simple.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают, что что-то меняется (только на слово с -ing).",
      "text": "The climate is changing fast. Winters in our city are getting warmer, and summers are becoming hotter. Sadly, the snow for our New Year celebrations is disappearing. But we still celebrate in the park!",
      "ok": [
       3,
       10,
       15,
       26
      ],
      "notes": {
       "30": "*celebrate* — Present Simple, привычка: празднуем в парке. Это не изменение."
      },
      "why": "Меняется: is *changing*, are *getting* warmer, are *becoming* hotter, is *disappearing*. А *celebrate* — привычка, Present Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Пожалуйся!",
   "say": "Знак в конце (! или .) не важен.",
   "hint": "*always / constantly* ставим между *am / is / are* и глаголом с *-ing*.",
   "items": [
    {
     "src": "My brother interrupts me. (always)",
     "task": "Пожалуйся: перепиши в Present Continuous и добавь слово из скобок.",
     "answers": [
      "My brother is always interrupting me!",
      "My brother's always interrupting me!"
     ],
     "why": "Раздражение: *is* + *always* + interrupt*ing*.",
     "wrong": [
      {
       "a": [
        "My brother always is interrupting me!"
       ],
       "why": "*always* стоит между *is* и -ing: is always interrupting."
      },
      {
       "a": [
        "My brother is interrupting always me!"
       ],
       "why": "*always* — перед глаголом с -ing: is always interrupting."
      },
      {
       "a": [
        "My brother always interrupts me!"
       ],
       "why": "Нужен Present Continuous: *is always interrupting*."
      }
     ],
     "other": "Начни так: My brother is always … — дальше глагол с -ing.",
     "retry": {
      "src": "Our neighbour plays loud music at night. (constantly)",
      "task": "Пожалуйся: перепиши в Present Continuous и добавь слово из скобок.",
      "answers": [
       "Our neighbour is constantly playing loud music at night!",
       "Our neighbour's constantly playing loud music at night!"
      ],
      "why": "Раздражение: *is* + *constantly* + play*ing*.",
      "wrong": [
       {
        "a": [
         "Our neighbour constantly is playing loud music at night!"
        ],
        "why": "*constantly* стоит между *is* и -ing: is constantly playing."
       },
       {
        "a": [
         "Our neighbour is playing constantly loud music at night!"
        ],
        "why": "*constantly* — перед глаголом с -ing: is constantly playing."
       },
       {
        "a": [
         "Our neighbour constantly plays loud music at night!"
        ],
        "why": "Нужен Present Continuous: *is constantly playing*."
       }
      ],
      "other": "Начни так: Our neighbour is constantly … — дальше глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец предложения.",
   "hint": "Подбирай по смыслу: что может меняться, а что раздражает.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's November, and the days",
       "r": "are getting shorter.",
       "why": "Осенью дни становятся короче — перемены."
      },
      {
       "l": "Our town is growing: more and more people",
       "r": "are moving here.",
       "why": "Всё больше людей переезжает — город растёт."
      },
      {
       "l": "Stop it! You're always",
       "r": "interrupting me!",
       "why": "*always* + -ing — раздражение: вечно перебиваешь."
      },
      {
       "l": "Thanks to the internet, our festival",
       "r": "is becoming famous.",
       "why": "Фестиваль становится знаменитым — перемены."
      },
      {
       "l": "It's spring, and the ice on the river",
       "r": "is melting.",
       "why": "Лёд тает — перемены."
      }
     ],
     "why": "Перемены — get / become / grow / rise + -ing. Раздражение — always / constantly + -ing.",
     "retry": {
      "pairs": [
       {
        "l": "Look at the sky! It",
        "r": "is getting darker.",
        "why": "Небо темнеет на глазах — перемены."
       },
       {
        "l": "Every year, prices for fireworks",
        "r": "are rising.",
        "why": "Цены растут — перемены."
       },
       {
        "l": "Ugh! Dad is always",
        "r": "singing in the shower!",
        "why": "*always* + -ing — раздражение: вечно поёт в душе."
       },
       {
        "l": "Thanks to my new teacher, my English",
        "r": "is getting better and better.",
        "why": "*better and better* — английский улучшается."
       },
       {
        "l": "More and more tourists",
        "r": "are visiting our town.",
        "why": "Туристов становится всё больше — перемены."
       }
      ],
      "why": "Перемены — get / become / grow / rise + -ing. Раздражение — always / constantly + -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "И в переменах, и в жалобах с *always* — две части: *am / is / are* + глагол с *-ing*.",
   "items": [
    {
     "s": "Look, the sky is get darker and darker!",
     "bad": 4,
     "fix": [
      "getting"
     ],
     "why": "Небо меняется на глазах — Present Continuous: *is getting*.",
     "wrong": [
      {
       "a": [
        "geting"
       ],
       "why": "get — один слог, гласная + согласная: t удваиваем, *getting*."
      }
     ],
     "pick": {
      "3": "*is* на месте: the sky — is. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "You are always leave your socks on the floor!",
      "bad": 3,
      "fix": [
       "leaving"
      ],
      "why": "Раздражение: *are always* + глагол с -ing — *leaving*.",
      "wrong": [
       {
        "a": [
         "leaveing"
        ],
        "why": "Немое -e перед -ing убираем: *leaving*."
       }
      ],
      "pick": {
       "2": "*always* стоит на месте — между are и глаголом. Ошибка в самом глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*always / constantly* + *-ing* — жалоба. *get / become / grow / rise* + *-ing* — перемены.",
   "items": [
    {
     "q": "Четыре предложения — жалобы. Какое лишнее?",
     "cards": [
      {
       "t": "The weather is getting colder.",
       "ok": true,
       "why": "Это не жалоба на человека, а перемена: погода становится холоднее. Это предложение лишнее."
      },
      {
       "t": "You're always leaving your things everywhere!",
       "why": "*always* + -ing — жалоба: вечно разбрасываешь вещи."
      },
      {
       "t": "He's constantly talking in class!",
       "why": "*constantly* + -ing — жалоба: постоянно болтает на уроке."
      },
      {
       "t": "My brother is always eating my sweets!",
       "why": "*always* + -ing — жалоба: вечно съедает мои конфеты."
      },
      {
       "t": "They're continually making noise!",
       "why": "*continually* + -ing — жалоба: без конца шумят."
      }
     ],
     "retry": {
      "q": "Четыре предложения — о переменах. Какое лишнее?",
      "cards": [
       {
        "t": "You're always losing your gloves!",
        "ok": true,
        "why": "*always* + -ing — это жалоба, а не перемена. Это предложение лишнее."
       },
       {
        "t": "Prices are rising.",
        "why": "*are rising* — цены растут, это перемена."
       },
       {
        "t": "Our school is getting bigger.",
        "why": "*is getting bigger* — школа растёт, это перемена."
       },
       {
        "t": "The ice is melting.",
        "why": "*is melting* — лёд тает, это перемена."
       },
       {
        "t": "Life is becoming faster and faster.",
        "why": "*faster and faster* — жизнь становится всё быстрее, это перемена."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли?",
   "hint": "Порядок: *am / is / are* + *always* + глагол с *-ing*. Перемены — тоже *am / is / are* + *-ing*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Prices are rising every month.",
       "ok": true,
       "why": "Всё верно: цены меняются — *are rising*.",
       "brief": "Перемены — are rising."
      },
      {
       "s": "You always are losing your keys!",
       "ok": false,
       "why": "*always* — между are и -ing: *You are always losing your keys!*",
       "brief": "Нужно are always losing."
      },
      {
       "s": "It's getting warmer and warmer.",
       "ok": true,
       "why": "Всё верно: погода меняется — *is getting*.",
       "brief": "Перемены — is getting."
      },
      {
       "s": "My brother is constantly play video games!",
       "ok": false,
       "why": "После *is constantly* нужен глагол с -ing: *playing*.",
       "brief": "Нужно is constantly playing."
      },
      {
       "s": "Our town is becoming more beautiful.",
       "ok": true,
       "why": "Всё верно: город меняется — *is becoming*.",
       "brief": "Перемены — is becoming."
      }
     ],
     "why": "Перемены и жалобы с always — Present Continuous: am / is / are (+ always) + -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "She's always borrowing my pens!",
        "ok": true,
        "why": "Всё верно: жалоба — *is always borrowing*.",
        "brief": "Жалоба — is always borrowing."
       },
       {
        "s": "The days are geting longer.",
        "ok": false,
        "why": "get — t удваиваем: *getting*.",
        "brief": "Нужно getting."
       },
       {
        "s": "More and more tourists are coming to our festival.",
        "ok": true,
        "why": "Всё верно: туристов становится больше — *are coming*.",
        "brief": "Перемены — are coming."
       },
       {
        "s": "Dad constantly is checking his phone!",
        "ok": false,
        "why": "*constantly* — между is и -ing: *Dad is constantly checking his phone!*",
        "brief": "Нужно is constantly checking."
       },
       {
        "s": "The town is changing fast.",
        "ok": true,
        "why": "Всё верно: город меняется — *is changing*.",
        "brief": "Перемены — is changing."
       }
      ],
      "why": "Перемены и жалобы с always — Present Continuous: am / is / are (+ always) + -ing."
     }
    }
   ]
  }
 ]
};
