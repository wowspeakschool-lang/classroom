/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-to-infinitive-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form",
 "title": "Инфинитив с to: would like, the first, a way to…",
 "memo": {
  "rule": "Инфинитив с {b:to} (to + глагол) нужен после *would like / love / prefer* (хочу сейчас, в конкретный раз), после *the first / next / last* и после многих существительных: *a way to…, time to…, an honour to…*",
  "table": {
   "head": [
    "",
    "Модель",
    "Пример"
   ],
   "rows": [
    [
     "Хочу сейчас",
     "would like / love / prefer\n+ {b:to} V",
     "I'd love {b:to come}!\nС удовольствием приду!"
    ],
    [
     "Первый, кто…",
     "the first / next / last\n+ {b:to} V",
     "She was the first {b:to arrive}.\nОна пришла первой."
    ],
    [
     "После сущ.",
     "a way / time / an honour\n+ {b:to} V",
     "a house {b:to rent}\nдом, который можно снять"
    ],
    [
     "Кому?",
     "for + {p:кто} + {b:to} V",
     "It's hard {p:for me} {b:to choose}.\nМне трудно выбрать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Нравится вообще или хочу сейчас?",
    "head": [
     "Модель",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "like / love / prefer\n+ V{o:-ing}",
      "вообще, всегда",
      "I love {o:cooking}.\nЯ люблю готовить."
     ],
     [
      "*would* like / love / prefer\n+ {b:to} V",
      "сейчас, в конкретный раз",
      "I'd love {b:to cook} tonight.\nСегодня я с удовольствием приготовлю ужин."
     ]
    ]
   },
   {
    "title": "Ещё две модели",
    "head": [
     "Модель",
     "Пример"
    ],
    "rows": [
     [
      "{p:so} + прил. + {p:as} {b:to} V\nочень вежливая просьба",
      "Would you be {p:so kind as} {b:to help} me?\nНе будете ли вы так добры помочь мне?"
     ],
     [
      "{p:only} {b:to} V\nнеприятный сюрприз",
      "We ran home {p:only} {b:to find} the door locked.\nМы прибежали домой, а дверь, оказывается, заперта."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'd like going to the party.",
    "good": "I'd like to go to the party.",
    "why": "*would like* — только с *to* + V."
   },
   {
    "bad": "He was the last leave.",
    "good": "He was the last to leave.",
    "why": "После *the first / last* — *to* + V."
   },
   {
    "bad": "It's time for we to go.",
    "good": "It's time for us to go.",
    "why": "После *for* — me, him, her, us, them."
   }
  ],
  "remember": "*I'd like* = I would like. Видишь *would* (или *'d*) перед like / love / prefer — дальше {b:to} V.",
  "note": "После *enjoy, can't stand, don't mind* — всегда V-ing. *a house to rent* — «дом, который сдаётся», *nothing to do* — «нечего делать».",
  "examples": [
   {
    "en": "Would you like to see our new flat?",
    "ru": "Хочешь посмотреть нашу новую квартиру?"
   },
   {
    "en": "Grandad is always the first to get up in our house.",
    "ru": "Дедушка у нас всегда встаёт раньше всех."
   },
   {
    "en": "It was an honour to meet the mayor of our town.",
    "ru": "Для нас было честью познакомиться с мэром нашего города."
   },
   {
    "en": "There's nothing for teenagers to do in this village.",
    "ru": "Подросткам в этой деревне нечем заняться."
   },
   {
    "en": "We hurried to the station only to find that the train had left.",
    "ru": "Мы поспешили на вокзал, но оказалось, что поезд уже ушёл."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "*would like / love / prefer* + to V. *the first / next / last* + to V. Неприятный сюрприз после *only* — тоже to V.",
   "items": [
    {
     "q": "We've just moved into our new flat. Would you like ___ round for dinner on Saturday?",
     "opts": [
      {
       "t": "to come",
       "ok": true,
       "why": "Конкретное приглашение на субботу — *would like + to V*: Would you like *to come*…?"
      },
      {
       "t": "coming",
       "why": "-ing ставим после *like* «вообще» (I like cooking). После *would like* — *to come*."
      },
      {
       "t": "come",
       "why": "После *would like* нужна частица *to*: *to come*."
      }
     ],
     "retry": {
      "q": "Our new house has got a big garden. Would you like ___ it?",
      "opts": [
       {
        "t": "to see",
        "ok": true,
        "why": "Конкретное предложение сейчас — *would like + to V*: Would you like *to see* it?"
       },
       {
        "t": "seeing",
        "why": "-ing ставим после *like* «вообще». После *would like* — *to see*."
       },
       {
        "t": "see",
        "why": "После *would like* нужна частица *to*: *to see*."
       }
      ]
     }
    },
    {
     "q": "Our neighbour Mrs Hill was the first ___ us when we moved in.",
     "opts": [
      {
       "t": "to welcome",
       "ok": true,
       "why": "После *the first* — *to + V*: the first *to welcome* — «первой поприветствовала»."
      },
      {
       "t": "welcoming",
       "why": "После *the first* -ing не ставим: нужно *to welcome*."
      },
      {
       "t": "welcomed",
       "why": "Хоть дело и в прошлом, после *the first* идёт не прошедшая форма, а *to + V*: the first *to welcome*."
      }
     ],
     "retry": {
      "q": "Grandad is always the last ___ the house in the morning.",
      "opts": [
       {
        "t": "to leave",
        "ok": true,
        "why": "После *the last* — *to + V*: the last *to leave* — «уходит последним»."
       },
       {
        "t": "leaving",
        "why": "После *the last* -ing не ставим: нужно *to leave*."
       },
       {
        "t": "leaves",
        "why": "После *the last* — не форма с -s, а *to + V*: the last *to leave*."
       }
      ]
     }
    },
    {
     "q": "We rushed to the shop ___ that it was closed.",
     "opts": [
      {
       "t": "only to find",
       "ok": true,
       "why": "*only + to V* — неприятный сюрприз: поспешили, «а оказалось», что закрыто."
      },
      {
       "t": "only finding",
       "why": "В этой модели после *only* — *to + V*: *only to find*."
      },
      {
       "t": "only find",
       "why": "Пропущена частица *to*: *only to find*."
      }
     ],
     "retry": {
      "q": "Kate ran all the way home ___ that she had left her keys at school.",
      "opts": [
       {
        "t": "only to discover",
        "ok": true,
        "why": "*only + to V* — неприятный сюрприз: бежала домой, «а оказалось», что ключи остались в школе."
       },
       {
        "t": "only discovering",
        "why": "В этой модели после *only* — *to + V*: *only to discover*."
       },
       {
        "t": "only discover",
        "why": "Пропущена частица *to*: *only to discover*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в правильную форму: to + V или V-ing.",
   "hint": "Хочу сейчас, в конкретный раз — *would like / love / prefer + to V*. «Нравится / не нравится вообще» — *enjoy, can't stand + V-ing*. После *the first / last* и после *way, time* — *to V*.",
   "items": [
    {
     "q": "I'd prefer ___ (stay) at home tonight — I'm really tired.",
     "answers": [
      "to stay"
     ],
     "why": "*would prefer* — конкретное желание на сегодня: *to stay*.",
     "wrong": [
      {
       "a": [
        "staying"
       ],
       "why": "-ing — после *prefer* «вообще». *I'd prefer* (= I would prefer) + *to stay*."
      },
      {
       "a": [
        "stay"
       ],
       "why": "После *would prefer* нужна частица *to*: *to stay*."
      }
     ],
     "other": "Нужна форма to + V.",
     "retry": {
      "q": "My sister would love ___ (live) in a cottage by the sea.",
      "answers": [
       "to live"
      ],
      "why": "*would love* — мечта о конкретном: *to live*.",
      "wrong": [
       {
        "a": [
         "living"
        ],
        "why": "-ing — после *love* «вообще». После *would love* — *to live*."
       },
       {
        "a": [
         "live"
        ],
        "why": "После *would love* нужна частица *to*: *to live*."
       }
      ],
      "other": "Нужна форма to + V."
     }
    },
    {
     "q": "My grandparents enjoy ___ (work) in their garden.",
     "answers": [
      "working"
     ],
     "why": "После *enjoy* — всегда V-ing: *enjoy working*.",
     "wrong": [
      {
       "a": [
        "to work"
       ],
       "why": "*to V* — после *would like / love / prefer*. После *enjoy* — только -ing: *working*."
      },
      {
       "a": [
        "work"
       ],
       "why": "После *enjoy* — V-ing: *working*."
      }
     ],
     "other": "После enjoy нужна форма -ing.",
     "retry": {
      "q": "Tim can't stand ___ (tidy) his room.",
      "answers": [
       "tidying"
      ],
      "why": "После *can't stand* — V-ing: *can't stand tidying*.",
      "wrong": [
       {
        "a": [
         "to tidy"
        ],
        "why": "*to V* — после *would like / love / prefer*. После *can't stand* — -ing: *tidying*."
       },
       {
        "a": [
         "tidy"
        ],
        "why": "После *can't stand* — V-ing: *tidying*."
       }
      ],
      "other": "После can't stand нужна форма -ing."
     }
    },
    {
     "q": "Is there a better way ___ (save) energy at home?",
     "answers": [
      "to save",
      "of saving"
     ],
     "why": "После *way* («способ») — *to V*: a better way *to save* energy.",
     "wrong": [
      {
       "a": [
        "saving"
       ],
       "why": "После *a way* одно -ing не ставим: *a way to save*."
      },
      {
       "a": [
        "save"
       ],
       "why": "Нужна частица *to*: *a way to save*."
      }
     ],
     "other": "После way нужна форма to + V.",
     "retry": {
      "q": "Come on, kids! It's time ___ (go) to bed.",
      "answers": [
       "to go"
      ],
      "why": "*It's time* + *to V*: It's time *to go* to bed.",
      "wrong": [
       {
        "a": [
         "going"
        ],
        "why": "После *It's time* -ing не ставим: *It's time to go*."
       },
       {
        "a": [
         "go"
        ],
        "why": "Нужна частица *to*: *It's time to go*."
       }
      ],
      "other": "После It's time нужна форма to + V."
     }
    },
    {
     "q": "Who was the last ___ (use) the bathroom? There's water everywhere!",
     "answers": [
      "to use"
     ],
     "why": "После *the last* — *to V*: the last *to use*.",
     "wrong": [
      {
       "a": [
        "using"
       ],
       "why": "После *the last* -ing не ставим: *the last to use*."
      },
      {
       "a": [
        "used"
       ],
       "why": "Хоть дело и в прошлом, после *the last* — *to V*: *to use*."
      },
      {
       "a": [
        "use"
       ],
       "why": "Нужна частица *to*: *the last to use*."
      }
     ],
     "other": "После the first / last нужна форма to + V.",
     "retry": {
      "q": "Lucy was the second ___ (finish) the test.",
      "answers": [
       "to finish"
      ],
      "why": "После *the second* — как после *the first* — *to V*: *to finish*.",
      "wrong": [
       {
        "a": [
         "finishing"
        ],
        "why": "После *the second* -ing не ставим: *the second to finish*."
       },
       {
        "a": [
         "finished"
        ],
        "why": "Хоть дело и в прошлом, после *the second* — *to V*: *to finish*."
       },
       {
        "a": [
         "finish"
        ],
        "why": "Нужна частица *to*: *the second to finish*."
       }
      ],
      "other": "После the first / second / last нужна форма to + V."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение из половинок",
   "say": "Соедини начало и конец.",
   "hint": "Все вторые половинки начинаются с *to*. Ищи, что подходит по смыслу: кому трудно, о чём вежливо просят, чем гордятся, какой неприятный сюрприз.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's hard for little kids",
       "r": "to reach the top shelf.",
       "why": "*for + кто + to V*: малышам трудно достать до верхней полки."
      },
      {
       "l": "Would you be so kind as",
       "r": "to turn your music down, please?",
       "why": "*so kind as to V* — очень вежливая просьба: не будете ли так добры сделать потише?"
      },
      {
       "l": "It's an honour",
       "r": "to welcome you to our school.",
       "why": "*an honour + to V* — «честь приветствовать вас в нашей школе»."
      },
      {
       "l": "We ran to the bus stop only",
       "r": "to see the bus drive away.",
       "why": "*only to V* — неприятный сюрприз: бежали, а автобус уехал."
      },
      {
       "l": "There's nothing for teenagers",
       "r": "to do in this village.",
       "why": "*nothing for + кто + to V* — «подросткам здесь нечем заняться»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's difficult for old people",
        "r": "to climb these stairs.",
        "why": "*for + кто + to V*: пожилым людям трудно подниматься по этой лестнице."
       },
       {
        "l": "Would you be so kind as",
        "r": "to help me with my bags?",
        "why": "*so kind as to V* — очень вежливая просьба помочь с сумками."
       },
       {
        "l": "It was a great honour",
        "r": "to play for the school team.",
        "why": "*an honour + to V* — «большая честь играть за школьную команду»."
       },
       {
        "l": "I got to the cinema only",
        "r": "to find that it was closed.",
        "why": "*only to V* — неприятный сюрприз: пришёл, а кинотеатр закрыт."
       },
       {
        "l": "There isn't anywhere for children",
        "r": "to play near our flat.",
        "why": "*for + кто + to V*: рядом с домом детям негде поиграть."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новоселье",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "*would like / love* + to V; *the first* + to V; *so kind as to* + V; *something / anything* + to V.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма с семьёй переехала в новый дом. Она звонит другу Джеку.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Jack! We've finally moved. Would you like ___ round and see the house?",
       "opts": [
        {
         "t": "to come",
         "ok": true,
         "why": "Конкретное приглашение — *would like + to V*: *to come*."
        },
        {
         "t": "coming",
         "why": "После *would like* -ing не ставим: *to come*."
        },
        {
         "t": "come",
         "why": "Пропущена частица *to*: *would like to come*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'd love to! Am I the first ___ it?",
       "opts": [
        {
         "t": "to see",
         "ok": true,
         "why": "После *the first* — *to V*: the first *to see* it."
        },
        {
         "t": "seeing",
         "why": "После *the first* -ing не ставим: *to see*."
        },
        {
         "t": "see",
         "why": "Пропущена частица *to*: the first *to see*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You are! But would you be so kind ___ me carry the boxes upstairs first?",
       "opts": [
        {
         "t": "as to help",
         "ok": true,
         "why": "Очень вежливая просьба — *so kind as to + V*: so kind *as to help*."
        },
        {
         "t": "to help",
         "why": "Пропущено *as*: so kind *as to* help."
        },
        {
         "t": "as helping",
         "why": "После *as* в этой модели — *to + V*: *as to help*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure. Is there anything else ___?",
       "opts": [
        {
         "t": "to carry",
         "ok": true,
         "why": "*anything + to V* — «что-нибудь, что нужно отнести»: anything else *to carry*."
        },
        {
         "t": "carrying",
         "why": "После *anything* в этом значении — *to V*: *to carry*."
        },
        {
         "t": "for carry",
         "why": "*for* + глагол так не говорят. Нужно *to carry*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Just the sofa. And then pizza is on me!"
      }
     ],
     "why": "*would like / love + to V*, *the first + to V*, *so kind as to + V*, *anything + to V* — везде инфинитив с to.",
     "retry": {
      "names": [
       "Sophie",
       "Ben"
      ],
      "scene": "Бен с родителями только что въехал в квартиру по соседству с Софи. Софи стучит к ним в дверь.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, I'm Sophie from next door. Would you like ___ some of my mum's cake?",
        "opts": [
         {
          "t": "to try",
          "ok": true,
          "why": "Конкретное предложение — *would like + to V*: *to try*."
         },
         {
          "t": "trying",
          "why": "После *would like* -ing не ставим: *to try*."
         },
         {
          "t": "try",
          "why": "Пропущена частица *to*: *would like to try*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow, thanks! You're the first neighbour ___ hello to us.",
        "opts": [
         {
          "t": "to say",
          "ok": true,
          "why": "После *the first (neighbour)* — *to V*: the first neighbour *to say* hello."
         },
         {
          "t": "saying",
          "why": "После *the first* -ing не ставим: *to say*."
         },
         {
          "t": "said",
          "why": "Хоть дело и в прошлом, после *the first* — *to V*: *to say*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Mum also asked: would you be so kind ___ your car a bit? It's blocking our gate.",
        "opts": [
         {
          "t": "as to move",
          "ok": true,
          "why": "Очень вежливая просьба — *so kind as to + V*: so kind *as to move*."
         },
         {
          "t": "to move",
          "why": "Пропущено *as*: so kind *as to* move."
         },
         {
          "t": "as moving",
          "why": "После *as* в этой модели — *to + V*: *as to move*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, sorry! I'll tell Dad. Would you like something ___? We've got lemonade.",
        "opts": [
         {
          "t": "to drink",
          "ok": true,
          "why": "*something + to V* — «что-нибудь попить»: something *to drink*."
         },
         {
          "t": "drinking",
          "why": "После *something* в этом значении — *to V*: *to drink*."
         },
         {
          "t": "for drink",
          "why": "*for* + глагол так не говорят. Нужно *to drink*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, thanks. Welcome to the street!"
       }
      ],
      "why": "*would like / love + to V*, *the first + to V*, *so kind as to + V*, *something + to V* — везде инфинитив с to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*the first / last* + to V; *so kind as to* + V — вежливая просьба; *It's* + прилагательное + *for* + me / him / them + *to* V.",
   "items": [
    {
     "src": "Everybody left the party before Tom.",
     "task": "Скажи по-другому, используй the last + to. Начни: Tom was the last…",
     "answers": [
      "Tom was the last to leave the party.",
      "Tom was the last to leave."
     ],
     "why": "Ушёл позже всех — *the last + to V*: Tom was the last *to leave*.",
     "wrong": [
      {
       "a": [
        "Tom was the last leaving the party.",
        "Tom was the last leaving."
       ],
       "why": "После *the last* — *to V*, а не -ing: *to leave*."
      },
      {
       "a": [
        "Tom was the last to left the party.",
        "Tom was the last to left."
       ],
       "why": "После *to* — начальная форма глагола: *to leave*, не to left."
      },
      {
       "a": [
        "Tom was the first to leave the party.",
        "Tom was the first to leave."
       ],
       "why": "Все ушли раньше Тома — значит, он ушёл последним: *the last*."
      }
     ],
     "other": "Начни так: Tom was the last to … — дальше глагол в начальной форме.",
     "retry": {
      "src": "Nobody arrived at school before Anna this morning.",
      "task": "Скажи по-другому, используй the first + to. Начни: Anna was the first…",
      "answers": [
       "Anna was the first to arrive at school this morning.",
       "Anna was the first to arrive this morning.",
       "Anna was the first to arrive at school.",
       "Anna was the first to arrive."
      ],
      "why": "Пришла раньше всех — *the first + to V*: Anna was the first *to arrive*.",
      "wrong": [
       {
        "a": [
         "Anna was the first arriving at school this morning.",
         "Anna was the first arriving."
        ],
        "why": "После *the first* — *to V*, а не -ing: *to arrive*."
       },
       {
        "a": [
         "Anna was the first to arrived at school this morning.",
         "Anna was the first to arrived."
        ],
        "why": "После *to* — начальная форма глагола: *to arrive*."
       },
       {
        "a": [
         "Anna was the last to arrive at school this morning.",
         "Anna was the last to arrive."
        ],
        "why": "Никто не пришёл раньше Анны — значит, она пришла первой: *the first*."
       }
      ],
      "other": "Начни так: Anna was the first to … — дальше глагол в начальной форме."
     }
    },
    {
     "src": "Please help me with my suitcase.",
     "task": "Сделай очень вежливую просьбу. Начни: Would you be so kind…",
     "answers": [
      "Would you be so kind as to help me with my suitcase?"
     ],
     "why": "Очень вежливая просьба — *Would you be so kind as to + V…?*",
     "wrong": [
      {
       "a": [
        "Would you be so kind to help me with my suitcase?"
       ],
       "why": "Пропущено *as*: so kind *as to* help."
      },
      {
       "a": [
        "Would you be so kind as helping me with my suitcase?"
       ],
       "why": "После *as* в этой модели — *to + V*: *as to help*."
      },
      {
       "a": [
        "Would you be so kind as help me with my suitcase?"
       ],
       "why": "Пропущена частица *to*: *as to help*."
      }
     ],
     "other": "Начни так: Would you be so kind as to … — дальше просьба без изменений.",
     "retry": {
      "src": "Please water my plants while I'm away.",
      "task": "Сделай очень вежливую просьбу. Начни: Would you be so kind…",
      "answers": [
       "Would you be so kind as to water my plants while I'm away?",
       "Would you be so kind as to water my plants while I am away?"
      ],
      "why": "Очень вежливая просьба — *Would you be so kind as to + V…?*",
      "wrong": [
       {
        "a": [
         "Would you be so kind to water my plants while I'm away?"
        ],
        "why": "Пропущено *as*: so kind *as to* water."
       },
       {
        "a": [
         "Would you be so kind as watering my plants while I'm away?"
        ],
        "why": "После *as* в этой модели — *to + V*: *as to water*."
       },
       {
        "a": [
         "Would you be so kind as water my plants while I'm away?"
        ],
        "why": "Пропущена частица *to*: *as to water*."
       }
      ],
      "other": "Начни так: Would you be so kind as to … — дальше просьба без изменений."
     }
    },
    {
     "src": "The children can't cross this busy road alone. It's dangerous.",
     "task": "Объедини в одно предложение. Начни: It's dangerous for…",
     "answers": [
      "It's dangerous for the children to cross this busy road alone.",
      "It is dangerous for the children to cross this busy road alone."
     ],
     "why": "*It's* + прилагательное + *for* + кто + *to V*: It's dangerous *for the children to cross*…",
     "wrong": [
      {
       "a": [
        "It's dangerous for the children cross this busy road alone.",
        "It is dangerous for the children cross this busy road alone."
       ],
       "why": "После *for the children* нужна частица *to*: *to cross*."
      },
      {
       "a": [
        "It's dangerous for the children crossing this busy road alone.",
        "It is dangerous for the children crossing this busy road alone."
       ],
       "why": "В этой модели после *for + кто* — *to V*: *to cross*."
      }
     ],
     "other": "Начни так: It's dangerous for the children to … — дальше без изменений.",
     "retry": {
      "src": "I can't understand this map. It's difficult.",
      "task": "Объедини в одно предложение. Начни: It's difficult for…",
      "answers": [
       "It's difficult for me to understand this map.",
       "It is difficult for me to understand this map."
      ],
      "why": "*It's* + прилагательное + *for* + кто + *to V*: It's difficult *for me to understand*… После for — *me*.",
      "wrong": [
       {
        "a": [
         "It's difficult for I to understand this map.",
         "It is difficult for I to understand this map."
        ],
        "why": "После *for* — *me*, а не I: *for me*."
       },
       {
        "a": [
         "It's difficult for me understand this map.",
         "It is difficult for me understand this map."
        ],
        "why": "После *for me* нужна частица *to*: *to understand*."
       },
       {
        "a": [
         "It's difficult for me understanding this map.",
         "It is difficult for me understanding this map."
        ],
        "why": "В этой модели после *for + кто* — *to V*: *to understand*."
       }
      ],
      "other": "Начни так: It's difficult for me to … — дальше без изменений."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*to V* нужно после *would like / love / prefer*, *the first / next / last*, *a way, time, an honour, nothing*. После *enjoy, can't stand, don't mind* — V-ing.",
   "items": [
    {
     "q": "После какого начала нужна НЕ to-форма, а V-ing?",
     "cards": [
      {
       "t": "We all enjoy …",
       "ok": true,
       "why": "После *enjoy* — только V-ing: We all enjoy *living* here. Поэтому лишнее."
      },
      {
       "t": "I'd prefer …",
       "why": "*would prefer* — конкретное желание + *to V*: I'd prefer *to stay*."
      },
      {
       "t": "She was the next …",
       "why": "После *the next* — *to V*: the next *to speak*."
      },
      {
       "t": "It's time …",
       "why": "*It's time* + *to V*: It's time *to go*."
      },
      {
       "t": "It's an honour …",
       "why": "*an honour* + *to V*: It's an honour *to meet* you."
      }
     ],
     "why": "После *enjoy* — V-ing; во всех остальных началах — *to V*.",
     "retry": {
      "q": "После какого начала нужна НЕ to-форма, а V-ing?",
      "cards": [
       {
        "t": "I don't mind …",
        "ok": true,
        "why": "После *don't mind* — только V-ing: I don't mind *sharing*. Поэтому лишнее."
       },
       {
        "t": "Would you like …",
        "why": "*would like* — конкретное желание + *to V*: Would you like *to come*?"
       },
       {
        "t": "He was the last …",
        "why": "После *the last* — *to V*: the last *to leave*."
       },
       {
        "t": "Is there a quick way …",
        "why": "После *a way* — *to V*: a quick way *to get* there."
       },
       {
        "t": "There's nothing …",
        "why": "*nothing* + *to V*: There's nothing *to do*."
       }
      ],
      "why": "После *don't mind* — V-ing; во всех остальных началах — *to V*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь глагол после *would like / love*, после *the first / last* и местоимение после *for*: for me, him, us, them.",
   "items": [
    {
     "s": "I'd like going to the new shopping centre on Saturday.",
     "bad": 2,
     "fix": [
      "to go"
     ],
     "why": "*would like* — конкретное желание на субботу: + *to V*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Без частицы нельзя: *would like to go*."
      }
     ],
     "pick": {
      "0": "*I'd* = I would — здесь всё верно. Ошибка в глаголе после like."
     },
     "retry": {
      "s": "My cousin would love visiting our new house next summer.",
      "bad": 4,
      "fix": [
       "to visit"
      ],
      "why": "*would love* — конкретное желание: + *to V*.",
      "wrong": [
       {
        "a": [
         "visit"
        ],
        "why": "Без частицы нельзя: *would love to visit*."
       }
      ],
      "pick": {
       "2": "*would love* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Dad was the first notice the crack in the kitchen wall.",
     "bad": 4,
     "fix": [
      "to notice"
     ],
     "why": "После *the first* — *to V*: the first *to notice*.",
     "wrong": [
      {
       "a": [
        "noticing"
       ],
       "why": "После *the first* -ing не ставим: *to notice*."
      },
      {
       "a": [
        "noticed"
       ],
       "why": "Хоть дело и в прошлом, после *the first* — *to V*: *to notice*."
      }
     ],
     "pick": {
      "3": "*the first* на месте — ошибка в глаголе после него."
     },
     "retry": {
      "s": "Sam is always the last get up in our family.",
      "bad": 5,
      "fix": [
       "to get"
      ],
      "why": "После *the last* — *to V*: the last *to get up*.",
      "wrong": [
       {
        "a": [
         "getting"
        ],
        "why": "После *the last* -ing не ставим: *to get up*."
       }
      ],
      "pick": {
       "4": "*the last* на месте — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "It's not easy for I to share a bedroom with my sister.",
     "bad": 4,
     "fix": [
      "me"
     ],
     "why": "После *for* — *me*: for *me* to share.",
     "wrong": [
      {
       "a": [
        "my"
       ],
       "why": "*my* — «мой», а нужно «для меня»: *for me*."
      }
     ],
     "retry": {
      "s": "Is there a quiet place for he to do his homework?",
      "bad": 6,
      "fix": [
       "him"
      ],
      "why": "После *for* — *him*: for *him* to do.",
      "wrong": [
       {
        "a": [
         "his"
        ],
        "why": "*his* — «его» (чей?), а нужно «для него»: *for him*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to + V или V-ing?",
   "say": "Какая форма глагола нужна в каждом предложении? Разложи по столбикам.",
   "hint": "*would like / love / prefer, the first / last, time, a way* + to V. *enjoy, can't stand, don't mind* + V-ing.",
   "items": [
    {
     "cols": [
      "to + V",
      "V-ing"
     ],
     "cards": [
      {
       "t": "I'd love … (visit) Scotland one day.",
       "c": 0,
       "why": "*would love* — конкретная мечта: *to visit*."
      },
      {
       "t": "We really enjoy … (live) in the country.",
       "c": 1,
       "why": "После *enjoy* — V-ing: *living*."
      },
      {
       "t": "Who was the last … (leave) the room?",
       "c": 0,
       "why": "После *the last* — *to leave*."
      },
      {
       "t": "My mum can't stand … (do) the ironing.",
       "c": 1,
       "why": "После *can't stand* — V-ing: *doing*."
      },
      {
       "t": "It's time … (decorate) the living room.",
       "c": 0,
       "why": "*It's time* + *to decorate*."
      },
      {
       "t": "Do you mind … (share) a desk with Ben?",
       "c": 1,
       "why": "После *mind* — V-ing: *sharing*."
      }
     ],
     "why": "to + V — после would like / love / prefer, the first / last, It's time, a way. V-ing — после enjoy, can't stand, don't mind.",
     "retry": {
      "cols": [
       "to + V",
       "V-ing"
      ],
      "cards": [
       {
        "t": "I'd prefer … (walk) to school today.",
        "c": 0,
        "why": "*would prefer* — конкретное желание на сегодня: *to walk*."
       },
       {
        "t": "My brother enjoys … (fix) old bikes.",
        "c": 1,
        "why": "После *enjoy* — V-ing: *fixing*."
       },
       {
        "t": "She was the first … (answer) the question.",
        "c": 0,
        "why": "После *the first* — *to answer*."
       },
       {
        "t": "I can't stand … (wait) for the bus in the rain.",
        "c": 1,
        "why": "После *can't stand* — V-ing: *waiting*."
       },
       {
        "t": "What's the best way … (heat) a big old house?",
        "c": 0,
        "why": "После *a way* — *to heat*."
       },
       {
        "t": "Our neighbours don't mind … (look) after our cat.",
        "c": 1,
        "why": "После *don't mind* — V-ing: *looking*."
       }
      ],
      "why": "to + V — после would like / love / prefer, the first / last, It's time, a way. V-ing — после enjoy, can't stand, don't mind."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*would like / love / prefer, the first / last, so kind as, only, for + кто, a way / time / nothing* — после всех этих слов *to* + V.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Would you like to see my new room?",
       "ok": true,
       "why": "Всё верно: *would like + to V*.",
       "brief": "would like + to V."
      },
      {
       "s": "She was the first leaving the party.",
       "ok": false,
       "why": "После *the first* — *to V*: She was the first *to leave* the party.",
       "brief": "Нужно the first to leave."
      },
      {
       "s": "There's a lot for kids to do in our town.",
       "ok": true,
       "why": "Всё верно: *for + кто + to V* — детям есть чем заняться.",
       "brief": "for kids + to V."
      },
      {
       "s": "Would you be so kind as open the door?",
       "ok": false,
       "why": "Пропущена частица *to*: so kind as *to open*.",
       "brief": "Нужно so kind as to open."
      },
      {
       "s": "We got to the park only to find that it was closed.",
       "ok": true,
       "why": "Всё верно: *only + to V* — неприятный сюрприз.",
       "brief": "only to find — неприятный сюрприз."
      }
     ],
     "why": "После would like, the first / last, so kind as, only, for + кто, nothing — инфинитив с to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'd love to live in a big house with a garden.",
        "ok": true,
        "why": "Всё верно: *would love + to V*.",
        "brief": "would love + to V."
       },
       {
        "s": "He was the last finish his dinner.",
        "ok": false,
        "why": "Пропущена частица *to*: the last *to finish*.",
        "brief": "Нужно the last to finish."
       },
       {
        "s": "It's hard for my gran climbing the stairs.",
        "ok": false,
        "why": "После *for + кто* — *to V*: It's hard for my gran *to climb* the stairs.",
        "brief": "Нужно for my gran to climb."
       },
       {
        "s": "Would you be so kind as to close the gate?",
        "ok": true,
        "why": "Всё верно: *so kind as to + V* — вежливая просьба.",
        "brief": "so kind as to + V."
       },
       {
        "s": "There's nothing to eat in the fridge!",
        "ok": true,
        "why": "Всё верно: *nothing + to V* — «нечего есть».",
        "brief": "nothing + to V."
       }
      ],
      "why": "После would like, the first / last, so kind as, only, for + кто, nothing — инфинитив с to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала *кто* и глагол, потом слова-«сигналы» (*would prefer*, *an honour*), сразу за ними — *to + V*.",
   "items": [
    {
     "ru": "Для меня большая честь получить эту награду.",
     "words": [
      "it's",
      "a",
      "great",
      "honour",
      "to",
      "receive",
      "this",
      "award"
     ],
     "extra": [
      "receiving"
     ],
     "answer": "It's a great honour to receive this award.",
     "why": "*an honour + to V*: a great honour *to receive*.",
     "extraWhy": {
      "receiving": "После *an honour* — *to V*: *to receive*, а не receiving."
     },
     "other": "Начни с It's a great honour, потом to + глагол.",
     "retry": {
      "ru": "Мне было очень приятно с вами познакомиться.",
      "words": [
       "it",
       "was",
       "a",
       "real",
       "pleasure",
       "to",
       "meet",
       "you"
      ],
      "extra": [
       "meeting"
      ],
      "answer": "It was a real pleasure to meet you.",
      "why": "*a pleasure + to V*: a real pleasure *to meet* you.",
      "extraWhy": {
       "meeting": "После *a pleasure* в этой модели — *to V*: *to meet*."
      },
      "other": "Начни с It was a real pleasure, потом to + глагол."
     }
    },
    {
     "ru": "Я бы предпочёл снять квартиру в центре города.",
     "words": [
      "I'd",
      "prefer",
      "to",
      "rent",
      "a",
      "flat",
      "in",
      "the",
      "city",
      "centre"
     ],
     "extra": [
      "renting"
     ],
     "answer": "I'd prefer to rent a flat in the city centre.",
     "why": "*would prefer* — конкретное желание: + *to V*: I'd prefer *to rent*.",
     "extraWhy": {
      "renting": "-ing — после *prefer* «вообще». После *I'd prefer* — *to rent*."
     },
     "other": "Начни с I'd prefer, потом to + глагол.",
     "retry": {
      "ru": "Мы бы с удовольствием переехали в деревню.",
      "words": [
       "we'd",
       "love",
       "to",
       "move",
       "to",
       "the",
       "country"
      ],
      "extra": [
       "moving"
      ],
      "answer": "We'd love to move to the country.",
      "why": "*would love* — мечта о конкретном: + *to V*: We'd love *to move*.",
      "extraWhy": {
       "moving": "-ing — после *love* «вообще». После *We'd love* — *to move*."
      },
      "other": "Начни с We'd love, потом to + глагол."
     }
    }
   ]
  }
 ]
};
