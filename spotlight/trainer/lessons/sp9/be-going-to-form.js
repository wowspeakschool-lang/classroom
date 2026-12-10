/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-be-going-to-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "be going to",
 "title": "be going to: am / is / are going to + глагол",
 "video": "10+/10+/Plans for summer + Going to/29.05 Plans for summer + Going to.mp4",
 "memo": {
  "rule": "*be going to* — «собираюсь». Три части, все обязательны: {b:am / is / are} + *going to* + глагол в начальной форме.",
  "table": {
   "head": [
    "",
    "Полная форма",
    "Коротко"
   ],
   "rows": [
    [
     "I",
     "I {b:am} going to buy a tablet.\nЯ собираюсь купить планшет.",
     "I{b:'m} going to"
    ],
    [
     "he / she / it",
     "Tom {b:is} going to learn to code.\nТом собирается научиться программировать.",
     "he{b:'s}, she{b:'s}, it{b:'s} going to"
    ],
    [
     "you / we / they",
     "We {b:are} going to watch a film.\nМы собираемся посмотреть фильм.",
     "we{b:'re}, they{b:'re} going to"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что ставить после going to",
    "head": [
     "",
     "После going to"
    ],
    "rows": [
     [
      "{g:Так}",
      "глагол в начальной форме:\ngoing to {g:buy}, going to {g:be}, going to {g:go}"
     ],
     [
      "{r:Не так}",
      "going to {r:buying}, going to {r:buys}, going to {r:bought}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to buy a new phone.",
    "good": "I'm going to buy a new phone.",
    "why": "Без *am* нельзя: *I'm going to*."
   },
   {
    "bad": "She is going to buys a laptop.",
    "good": "She is going to buy a laptop.",
    "why": "После *to* — глагол без *-s*."
   },
   {
    "bad": "My parents is going to get a smart TV.",
    "good": "My parents are going to get a smart TV.",
    "why": "*my parents* — их двое (they): *are*."
   }
  ],
  "remember": "Меняется только {b:am / is / are}. *going to* + глагол — всегда одинаковые: I'm going to {g:buy}, she's going to {g:buy}, they're going to {g:buy}.",
  "note": "*is* — после одного (Tom, my sister, the robot, everybody), *are* — после многих (my parents, Tom and Kate, the students). *going to go* — так правильно: I'm going to go to the computer club.",
  "examples": [
   {
    "en": "I'm going to save up for a new laptop.",
    "ru": "Я собираюсь копить на новый ноутбук."
   },
   {
    "en": "My sister is going to start a blog about gadgets.",
    "ru": "Моя сестра собирается завести блог о гаджетах."
   },
   {
    "en": "Our class is going to visit a robotics exhibition.",
    "ru": "Наш класс собирается сходить на выставку роботов."
   },
   {
    "en": "Mum and Dad are going to buy a new printer.",
    "ru": "Мама с папой собираются купить новый принтер."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "am, is или are?",
   "hint": "*am* — с I; *is* — с одним (he, she, it, Tom, my brother); *are* — с you, we, they и с несколькими (my parents, Tom and Kate).",
   "items": [
    {
     "q": "My brother ___ going to fix my old laptop this weekend.",
     "opts": [
      {
       "t": "is",
       "why": "*my brother* — один (he): *is going to*.",
       "ok": true
      },
      {
       "t": "are",
       "why": "*are* — для многих (we, they). *my brother* — один: *is*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. *my brother* — он: *is*."
      }
     ],
     "retry": {
      "q": "My best friend ___ going to download the new game tonight.",
      "opts": [
       {
        "t": "is",
        "why": "*my best friend* — один человек (he / she): *is going to*.",
        "ok": true
       },
       {
        "t": "are",
        "why": "*are* — для многих. *my best friend* — один: *is*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Здесь *my best friend*: *is*."
       }
      ]
     }
    },
    {
     "q": "Kate and Ben ___ going to make a video for the school website.",
     "opts": [
      {
       "t": "are",
       "why": "*Kate and Ben* — двое (they): *are going to*.",
       "ok": true
      },
      {
       "t": "is",
       "why": "*is* — для одного. Kate and Ben — двое: *are*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Kate and Ben — они: *are*."
      }
     ],
     "retry": {
      "q": "The students ___ going to build a robot for the science fair.",
      "opts": [
       {
        "t": "are",
        "why": "*the students* — много (they): *are going to*.",
        "ok": true
       },
       {
        "t": "is",
        "why": "*is* — для одного. Студентов много: *are*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Студенты — они: *are*."
       }
      ]
     }
    },
    {
     "q": "I ___ going to buy a new phone case.",
     "opts": [
      {
       "t": "am",
       "why": "С *I* — только *am*: *I am going to* (I'm going to).",
       "ok": true
      },
      {
       "t": "is",
       "why": "*is* — с he / she / it. С I — *am*."
      },
      {
       "t": "are",
       "why": "*are* — с you / we / they. С I — *am*."
      }
     ],
     "retry": {
      "q": "I ___ going to learn how to make websites this summer.",
      "opts": [
       {
        "t": "am",
        "why": "С *I* — только *am*: *I am going to* (I'm going to).",
        "ok": true
       },
       {
        "t": "is",
        "why": "*is* — с he / she / it. С I — *am*."
       },
       {
        "t": "are",
        "why": "*are* — с you / we / they. С I — *am*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Какое слово нужно на месте пропуска: am, is или are?",
   "hint": "Спроси себя: это я, один (он / она / оно) или несколько (они, мы, ты)?",
   "items": [
    {
     "cols": [
      "am",
      "is",
      "are"
     ],
     "why": "am — с I; is — с одним человеком или предметом (он, она, оно); are — с you, we, they и с несколькими.",
     "cards": [
      {
       "t": "I ___ going to charge my phone.",
       "c": 0,
       "why": "С *I* — *am*."
      },
      {
       "t": "Our teacher ___ going to show us a new app.",
       "c": 1,
       "why": "*our teacher* — один (he / she): *is*."
      },
      {
       "t": "My cousins ___ going to visit a tech fair.",
       "c": 2,
       "why": "*my cousins* — несколько (they): *are*."
      },
      {
       "t": "The robot ___ going to clean the floor.",
       "c": 1,
       "why": "*the robot* — один (it): *is*."
      },
      {
       "t": "You ___ going to love this game!",
       "c": 2,
       "why": "С *you* — всегда *are*."
      },
      {
       "t": "Everybody ___ going to bring a laptop.",
       "c": 1,
       "why": "*everybody* — по-английски как he / she: *is*."
      }
     ],
     "retry": {
      "cols": [
       "am",
       "is",
       "are"
      ],
      "why": "am — с I; is — с одним человеком или предметом (он, она, оно); are — с you, we, they и с несколькими.",
      "cards": [
       {
        "t": "I ___ going to update my computer.",
        "c": 0,
        "why": "С *I* — *am*."
       },
       {
        "t": "Dad ___ going to buy a smart watch.",
        "c": 1,
        "why": "*Dad* — один (he): *is*."
       },
       {
        "t": "We ___ going to watch the match online.",
        "c": 2,
        "why": "С *we* — *are*."
       },
       {
        "t": "My little sister ___ going to get a tablet.",
        "c": 1,
        "why": "*my little sister* — одна (she): *is*."
       },
       {
        "t": "Tom and I ___ going to make a podcast.",
        "c": 2,
        "why": "*Tom and I* — двое (we): *are*."
       },
       {
        "t": "Nobody ___ going to use the old printer.",
        "c": 1,
        "why": "*nobody* — по-английски как he / she: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши be going to",
   "say": "Впиши am / is / are going to + глагол из скобок.",
   "hint": "Три части: *am / is / are* (по тому, кто) + *going to* + глагол в начальной форме.",
   "items": [
    {
     "q": "This summer my sister ___ (learn) to edit videos.",
     "answers": [
      "is going to learn",
      "'s going to learn"
     ],
     "why": "*my sister* — она: *is going to learn*.",
     "wrong": [
      {
       "a": [
        "are going to learn"
       ],
       "why": "*my sister* — одна: *is*, а не are."
      },
      {
       "a": [
        "is going to learning"
       ],
       "why": "После *to* — начальная форма без *-ing*: *learn*."
      },
      {
       "a": [
        "going to learn"
       ],
       "why": "Пропущено *is*: нужны все три части — *is going to learn*."
      }
     ],
     "other": "Нужно *is going to* + глагол в начальной форме.",
     "retry": {
      "q": "Next week my dad ___ (install) a new alarm system.",
      "answers": [
       "is going to install",
       "'s going to install"
      ],
      "why": "*my dad* — он: *is going to install*.",
      "wrong": [
       {
        "a": [
         "are going to install"
        ],
        "why": "*my dad* — один: *is*, а не are."
       },
       {
        "a": [
         "is going to installing"
        ],
        "why": "После *to* — начальная форма без *-ing*: *install*."
       },
       {
        "a": [
         "going to install"
        ],
        "why": "Пропущено *is*: нужны все три части — *is going to install*."
       }
      ],
      "other": "Нужно *is going to* + глагол в начальной форме."
     }
    },
    {
     "q": "My friends ___ (play) a new online game tonight.",
     "answers": [
      "are going to play",
      "'re going to play"
     ],
     "why": "*my friends* — они: *are going to play*.",
     "wrong": [
      {
       "a": [
        "is going to play"
       ],
       "why": "*my friends* — несколько: *are*, а не is."
      },
      {
       "a": [
        "are going to plays"
       ],
       "why": "После *to* — глагол без *-s*: *play*."
      },
      {
       "a": [
        "going to play"
       ],
       "why": "Пропущено *are*: нужны все три части — *are going to play*."
      }
     ],
     "other": "Нужно *are going to* + глагол в начальной форме.",
     "retry": {
      "q": "Ann and Lucy ___ (enter) a robotics competition.",
      "answers": [
       "are going to enter",
       "'re going to enter"
      ],
      "why": "*Ann and Lucy* — они: *are going to enter*.",
      "wrong": [
       {
        "a": [
         "is going to enter"
        ],
        "why": "*Ann and Lucy* — двое: *are*, а не is."
       },
       {
        "a": [
         "are going to enters"
        ],
        "why": "После *to* — глагол без *-s*: *enter*."
       },
       {
        "a": [
         "going to enter"
        ],
        "why": "Пропущено *are*: нужны все три части — *are going to enter*."
       }
      ],
      "other": "Нужно *are going to* + глагол в начальной форме."
     }
    },
    {
     "q": "I ___ (go) to the computer club after school.",
     "answers": [
      "am going to go",
      "'m going to go"
     ],
     "why": "С *I* — *am going to go*. *going to go* — так и нужно.",
     "wrong": [
      {
       "a": [
        "am going to"
       ],
       "why": "После *going to* нужен глагол из скобок: *am going to go*."
      },
      {
       "a": [
        "am going",
        "'m going"
       ],
       "why": "Так тоже можно сказать, но это другое время (Present Continuous). В задании нужно *be going to*: *am going to go*."
      },
      {
       "a": [
        "is going to go",
        "are going to go"
       ],
       "why": "С *I* — только *am*: *am going to go*."
      },
      {
       "a": [
        "am going to going"
       ],
       "why": "После *to* — начальная форма: *go*."
      }
     ],
     "other": "Нужно *am going to* + глагол в начальной форме.",
     "retry": {
      "q": "I ___ (be) a programmer when I grow up.",
      "answers": [
       "am going to be",
       "'m going to be"
      ],
      "why": "С *I* — *am going to be*. После *to* — начальная форма *be*.",
      "wrong": [
       {
        "a": [
         "am going to am",
         "am going to is"
        ],
        "why": "После *to* — начальная форма: *be*, а не am / is."
       },
       {
        "a": [
         "is going to be",
         "are going to be"
        ],
        "why": "С *I* — только *am*: *am going to be*."
       },
       {
        "a": [
         "going to be"
        ],
        "why": "Пропущено *am*: нужны все три части — *am going to be*."
       }
      ],
      "other": "Нужно *am going to* + глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на каникулы",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "am / is / are — по тому, кто; после *going to* — глагол в начальной форме.",
   "items": [
    {
     "names": [
      "Mia",
      "Jack"
     ],
     "scene": "Миа и Джек рассказывают друг другу о планах на летние каникулы.",
     "lines": [
      {
       "who": 0,
       "t": "So, what are your plans for the summer, Jack?"
      },
      {
       "who": 1,
       "t": "___ to a coding camp!",
       "opts": [
        {
         "t": "I'm going to go",
         "why": "С *I* — *am* ('m), после *going to* — начальная форма: *I'm going to go*.",
         "ok": true
        },
        {
         "t": "I is going to go",
         "why": "*is* — для he / she / it. С I — *am*: *I'm going to go*."
        },
        {
         "t": "I'm going to goes",
         "why": "После *to* — глагол без *-s*: *go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And your brother?"
      },
      {
       "who": 1,
       "t": "___ a job at a computer shop.",
       "opts": [
        {
         "t": "He's going to get",
         "why": "*he* — *is* ('s) + *going to get*.",
         "ok": true
        },
        {
         "t": "He are going to get",
         "why": "*are* — для you / we / they. С he — *is*: *He's going to get*."
        },
        {
         "t": "He's going to getting",
         "why": "После *to* — начальная форма без *-ing*: *get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Nice. My parents ___ to Spain, and I'm going with them.",
       "opts": [
        {
         "t": "are going to fly",
         "why": "*my parents* — они: *are going to fly*.",
         "ok": true
        },
        {
         "t": "is going to fly",
         "why": "*my parents* — двое: *are*, а не is."
        },
        {
         "t": "going to fly",
         "why": "Пропущено *are*: нужны все три части — *are going to fly*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! Send me some photos!"
      }
     ],
     "why": "am / is / are — по тому, кто (I'm, he's, they are). После *going to* — глагол в начальной форме.",
     "retry": {
      "names": [
       "Sam",
       "Ella"
      ],
      "scene": "Сэм и Элла обсуждают, как потратят деньги, подаренные на день рождения.",
      "lines": [
       {
        "who": 0,
        "t": "What are you going to do with your birthday money, Ella?"
       },
       {
        "who": 1,
        "t": "___ a new pair of headphones.",
        "opts": [
         {
          "t": "I'm going to buy",
          "why": "С *I* — *am* ('m) + *going to buy*.",
          "ok": true
         },
         {
          "t": "I'm going to bought",
          "why": "После *to* — начальная форма: *buy*, а не bought."
         },
         {
          "t": "I going to buy",
          "why": "Пропущено *am*: нужны все три части — *I'm going to buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. My sister ___ a camera for her blog.",
        "opts": [
         {
          "t": "is going to buy",
          "why": "*my sister* — она: *is going to buy*.",
          "ok": true
         },
         {
          "t": "are going to buy",
          "why": "*my sister* — одна: *is*, а не are."
         },
         {
          "t": "is going to buys",
          "why": "После *to* — глагол без *-s*: *buy*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Then she ___ amazing photos.",
        "opts": [
         {
          "t": "is going to take",
          "why": "*she* — *is going to take*.",
          "ok": true
         },
         {
          "t": "is going to taking",
          "why": "После *to* — начальная форма без *-ing*: *take*."
         },
         {
          "t": "are going to take",
          "why": "*she* — одна: *is*, а не are."
         }
        ]
       },
       {
        "who": 0,
        "t": "I hope so! She's really excited."
       }
      ],
      "why": "am / is / are — по тому, кто (you are, I'm, she is). После *going to* — глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о планах",
   "say": "Перепиши предложение с be going to.",
   "hint": "wants to / has decided to → *am / is / are going to* + тот же глагол.",
   "items": [
    {
     "src": "Sam wants to download the new app.",
     "task": "Перепиши: Sam is going to …",
     "answers": [
      "Sam is going to download the new app.",
      "Sam's going to download the new app."
     ],
     "why": "*Sam* — он: *is going to download*.",
     "wrong": [
      {
       "a": [
        "Sam is going to downloads the new app."
       ],
       "why": "После *to* — глагол без *-s*: *download*."
      },
      {
       "a": [
        "Sam going to download the new app."
       ],
       "why": "Пропущено *is*: *Sam is going to download*."
      },
      {
       "a": [
        "Sam are going to download the new app."
       ],
       "why": "*Sam* — один: *is*, а не are."
      }
     ],
     "other": "Sam + is going to + download the new app.",
     "retry": {
      "src": "Lily wants to buy a smart speaker.",
      "task": "Перепиши: Lily is going to …",
      "answers": [
       "Lily is going to buy a smart speaker.",
       "Lily's going to buy a smart speaker."
      ],
      "why": "*Lily* — она: *is going to buy*.",
      "wrong": [
       {
        "a": [
         "Lily is going to buys a smart speaker."
        ],
        "why": "После *to* — глагол без *-s*: *buy*."
       },
       {
        "a": [
         "Lily going to buy a smart speaker."
        ],
        "why": "Пропущено *is*: *Lily is going to buy*."
       },
       {
        "a": [
         "Lily are going to buy a smart speaker."
        ],
        "why": "*Lily* — одна: *is*, а не are."
       }
      ],
      "other": "Lily + is going to + buy a smart speaker."
     }
    },
    {
     "src": "We have decided to make a website for our class.",
     "task": "Перепиши: We are going to …",
     "answers": [
      "We are going to make a website for our class.",
      "We're going to make a website for our class."
     ],
     "why": "*we* — *are going to make*.",
     "wrong": [
      {
       "a": [
        "We are going to making a website for our class."
       ],
       "why": "После *to* — начальная форма без *-ing*: *make*."
      },
      {
       "a": [
        "We is going to make a website for our class."
       ],
       "why": "С *we* — *are*, а не is."
      },
      {
       "a": [
        "We going to make a website for our class."
       ],
       "why": "Пропущено *are*: *We are going to make*."
      }
     ],
     "other": "We + are going to + make a website for our class.",
     "retry": {
      "src": "My parents have decided to get a faster Internet connection.",
      "task": "Перепиши: My parents are going to …",
      "answers": [
       "My parents are going to get a faster Internet connection."
      ],
      "why": "*my parents* — они: *are going to get*.",
      "wrong": [
       {
        "a": [
         "My parents are going to getting a faster Internet connection."
        ],
        "why": "После *to* — начальная форма без *-ing*: *get*."
       },
       {
        "a": [
         "My parents is going to get a faster Internet connection."
        ],
        "why": "*my parents* — двое: *are*, а не is."
       }
      ],
      "other": "My parents + are going to + get a faster Internet connection."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Кто что собирается сделать?",
   "say": "Соедини начало и конец предложения.",
   "hint": "Подбирай по смыслу и по форме: кто — один или несколько — и подходит ли is / are.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ann loves taking photos, so she",
       "r": "is going to buy a new camera.",
       "why": "*she* — *is going to buy*: любит фотографировать — купит камеру."
      },
      {
       "l": "My grandparents want to see us more, so they",
       "r": "are going to learn to use video calls.",
       "why": "*they* — *are going to learn*: хотят видеть внуков — освоят видеосвязь."
      },
      {
       "l": "My phone screen is broken, so I",
       "r": "am going to take it to a repair shop.",
       "why": "*I* — *am going to take*: экран разбит — отнесу в ремонт."
      },
      {
       "l": "Our computer is very old, so Dad",
       "r": "is going to get a new one.",
       "why": "*Dad* — *is going to get*: компьютер старый — купит новый."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Kevin wants to be a game designer, so he",
        "r": "is going to study programming.",
        "why": "*he* — *is going to study*: хочет делать игры — будет учить программирование."
       },
       {
        "l": "Our printer has run out of ink, so we",
        "r": "are going to order a new cartridge.",
        "why": "*we* — *are going to order*: кончились чернила — закажем картридж."
       },
       {
        "l": "I can never find my keys, so I",
        "r": "am going to get a key finder.",
        "why": "*I* — *am going to get*: вечно теряю ключи — куплю брелок-искатель."
       },
       {
        "l": "My sister loves music, so she",
        "r": "is going to start a music blog.",
        "why": "*she* — *is going to start*: любит музыку — заведёт музыкальный блог."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди неправильные глаголы",
   "hint": "После *going to* — только начальная форма: без -ing, без -s, без -ed.",
   "items": [
    {
     "task": "Нажми на все глаголы после going to, которые стоят в неправильной форме.",
     "why": "Ошибки: *going to learning* → *going to learn*, *going to bought* → *going to buy*.",
     "text": "This summer I'm going to learning to code. My sister is going to visit Grandma, and my parents are going to bought a new car. We're going to have a great time!",
     "ok": [
      5,
      21
     ],
     "notes": {
      "13": "*visit* — верно: после going to глагол в начальной форме.",
      "28": "*have* — верно: после going to глагол в начальной форме."
     },
     "retry": {
      "task": "Нажми на все глаголы после going to, которые стоят в неправильной форме.",
      "why": "Ошибки: *going to fixes* → *going to fix*, *going to printing* → *going to print*.",
      "text": "Tomorrow Dad is going to fixes the printer. I'm going to help him, and then we're going to printing my project. Mum is going to be happy!",
      "ok": [
       5,
       18
      ],
      "notes": {
       "11": "*help* — верно: после going to глагол в начальной форме.",
       "25": "*be* — верно: после going to глагол в начальной форме."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь две вещи: подходит ли am / is / are и стоит ли после going to начальная форма глагола.",
   "items": [
    {
     "s": "My friends is going to make a video about our school.",
     "bad": 2,
     "pick": {
      "5": "*make* — верно: после going to начальная форма. Ошибка раньше."
     },
     "fix": [
      "are"
     ],
     "why": "*my friends* — несколько (they): *are going to*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. My friends — они: *are*."
      }
     ],
     "retry": {
      "s": "The twins is going to join the chess club.",
      "bad": 2,
      "pick": {
       "5": "*join* — верно: после going to начальная форма. Ошибка раньше."
      },
      "fix": [
       "are"
      ],
      "why": "*the twins* — близнецы, их двое (they): *are going to*.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. The twins — они: *are*."
       }
      ]
     }
    },
    {
     "s": "Kate is going to buys a new tablet.",
     "bad": 4,
     "pick": {
      "1": "*is* — верно: Kate одна. Ошибка в глаголе после going to."
     },
     "fix": [
      "buy"
     ],
     "why": "После *going to* — глагол без *-s*: *going to buy*.",
     "wrong": [
      {
       "a": [
        "buying"
       ],
       "why": "После *to* — начальная форма без *-ing*: *buy*."
      }
     ],
     "retry": {
      "s": "My uncle is going to opened a computer shop.",
      "bad": 5,
      "pick": {
       "2": "*is* — верно: uncle один. Ошибка в глаголе после going to."
      },
      "fix": [
       "open"
      ],
      "why": "После *going to* — начальная форма: *going to open*.",
      "wrong": [
       {
        "a": [
         "opening"
        ],
        "why": "После *to* — начальная форма без *-ing*: *open*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "am — с I, is — с одним, are — с you / we / they и несколькими. После going to — начальная форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "am / is / are — по тому, кто; после going to — глагол в начальной форме.",
     "rows": [
      {
       "s": "My brother is going to buy a games console.",
       "ok": true,
       "why": "Да: brother — один, *is going to buy*.",
       "brief": "is going to buy."
      },
      {
       "s": "We is going to visit the science museum.",
       "ok": false,
       "why": "С *we* — *are*: *We are going to visit*.",
       "brief": "Нужно are."
      },
      {
       "s": "I'm going to go to the IT club on Friday.",
       "ok": true,
       "why": "Да: *going to go* — так и нужно.",
       "brief": "going to go — верно."
      },
      {
       "s": "She's going to plays a new game.",
       "ok": false,
       "why": "После *to* — глагол без -s: *She's going to play*.",
       "brief": "Нужно play."
      },
      {
       "s": "My cousins going to come on Sunday.",
       "ok": false,
       "why": "Пропущено *are*: *My cousins are going to come*.",
       "brief": "Нужно are."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "am / is / are — по тому, кто; после going to — глагол в начальной форме.",
      "rows": [
       {
        "s": "They're going to watch a film about robots.",
        "ok": true,
        "why": "Да: they're = they are, *going to watch*.",
        "brief": "they're going to watch."
       },
       {
        "s": "I is going to fix my bike.",
        "ok": false,
        "why": "С *I* — только *am*: *I am going to fix*.",
        "brief": "Нужно am."
       },
       {
        "s": "My mum is going to working from home tomorrow.",
        "ok": false,
        "why": "После *to* — начальная форма: *is going to work*.",
        "brief": "Нужно work."
       },
       {
        "s": "Tom and Kate are going to make a short film.",
        "ok": true,
        "why": "Да: Tom and Kate — двое, *are going to make*.",
        "brief": "are going to make."
       },
       {
        "s": "Our school is going to open a new computer room.",
        "ok": true,
        "why": "Да: our school — одна (it), *is going to open*.",
        "brief": "is going to open."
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
   "hint": "кто + am / is / are + going to + глагол в начальной форме + остальное.",
   "items": [
    {
     "ru": "Сегодня вечером мы собираемся посмотреть новый фильм.",
     "words": [
      "we're",
      "going",
      "to",
      "watch",
      "the",
      "new",
      "film",
      "tonight"
     ],
     "answer": "We're going to watch the new film tonight.",
     "alt": [
      "Tonight we're going to watch the new film."
     ],
     "extra": [
      "watching"
     ],
     "extraWhy": {
      "watching": "После *going to* — начальная форма *watch*, без -ing."
     },
     "why": "*We're* (we are) + *going to watch* + что + когда.",
     "wrong": [
      {
       "a": "We're going to the new film watch tonight.",
       "why": "Глагол стоит сразу после *going to*: *going to watch the new film*."
      }
     ],
     "retry": {
      "ru": "Моя сестра собирается научиться программировать в этом году.",
      "words": [
       "my",
       "sister",
       "is",
       "going",
       "to",
       "learn",
       "to",
       "code",
       "this",
       "year"
      ],
      "answer": "My sister is going to learn to code this year.",
      "alt": [
       "This year my sister is going to learn to code."
      ],
      "extra": [
       "learns"
      ],
      "extraWhy": {
       "learns": "После *going to* — глагол без *-s*: *learn*."
      },
      "why": "*My sister* + *is going to learn* + *to code* + *this year*.",
      "wrong": [
       {
        "a": "My sister going is to learn to code this year.",
        "why": "Сначала *is*, потом *going to*: *is going to learn*."
       }
      ]
     }
    }
   ]
  }
 ]
};
