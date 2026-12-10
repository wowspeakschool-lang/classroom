/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-be-going-to",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "be going to",
 "title": "be going to: планы и «вот-вот случится»",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*be going to* + глагол — «собираюсь сделать» (план, решили *заранее*) или «вот-вот случится» — мы *видим* признаки прямо сейчас.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{g:План}",
     "решил заранее, собираюсь",
     "I{b:'m going to} learn Spanish next year.\nЯ собираюсь учить испанский в следующем году."
    ],
    [
     "{o:Признаки}",
     "вижу: вот-вот случится",
     "Look at those clouds! It{o:'s going to} rain.\nПосмотри на тучи! Сейчас пойдёт дождь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма: am / is / are + going to + глагол",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I",
      "I {b:am} going to buy a laptop.\nЯ собираюсь купить ноутбук."
     ],
     [
      "he / she / it",
      "She{b:'s} going to fall!\nОна сейчас упадёт!"
     ],
     [
      "you / we / they",
      "They{b:'re} going to visit Paris.\nОни собираются поехать в Париж."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to buy a new phone.",
    "good": "I'm going to buy a new phone.",
    "why": "Не забудь *am / is / are*."
   },
   {
    "bad": "She are going to visit her gran.",
    "good": "She is going to visit her gran.",
    "why": "he / she / it — *is*."
   },
   {
    "bad": "We're going to watching a film.",
    "good": "We're going to watch a film.",
    "why": "После *going to* — глагол без -ing."
   }
  ],
  "remember": "Собираюсь ({g:план}) или вижу, что вот-вот случится ({o:признаки}), — {b:am / is / are} going to + глагол.",
  "note": "Признаки — то, что видно или слышно прямо сейчас: тёмные тучи, мяч летит в окно, до урока одна минута.",
  "examples": [
   {
    "en": "We're going to visit our grandparents this summer.",
    "ru": "Этим летом мы собираемся навестить бабушку и дедушку."
   },
   {
    "en": "Mark is going to buy a new games console.",
    "ru": "Марк собирается купить новую игровую приставку."
   },
   {
    "en": "Look out! You're going to fall!",
    "ru": "Осторожно! Ты сейчас упадёшь!"
   },
   {
    "en": "It's very cloudy. It's going to rain tonight.",
    "ru": "Очень облачно. Вечером пойдёт дождь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "am, is или are?",
   "hint": "I — *am*; he / she / it — *is*; you / we / they — *are*. После going to — *to* + глагол.",
   "items": [
    {
     "q": "My sister ___ going to be a vet.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*My sister* — она (she): *is* going to."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Здесь my sister (she) — *is*."
      },
      {
       "t": "are",
       "why": "*are* — с you / we / they (и когда людей или предметов много). Здесь my sister (she) — *is*."
      }
     ],
     "retry": {
      "q": "Our teacher ___ going to give us a test on Friday.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "*Our teacher* — один человек (he / she): *is* going to."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Здесь our teacher (he или she) — *is*."
       },
       {
        "t": "are",
        "why": "*are* — с you / we / they (и когда людей или предметов много). Здесь our teacher (he или she) — *is*."
       }
      ]
     }
    },
    {
     "q": "My friends ___ going to start a computer club.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*My friends* — они (they): *are* going to."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Здесь my friends (they) — *are*."
      },
      {
       "t": "is",
       "why": "*is* — с he / she / it (и с одним человеком или предметом). Здесь my friends (they) — *are*."
      }
     ],
     "retry": {
      "q": "We ___ going to make a robot for the science fair.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "*We* — *are* going to."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Здесь we — *are*."
       },
       {
        "t": "is",
        "why": "*is* — с he / she / it (и с одним человеком или предметом). Здесь we — *are*."
       }
      ]
     }
    },
    {
     "q": "Tom is going ___ a new bike.",
     "opts": [
      {
       "t": "to buy",
       "ok": true,
       "why": "*going to* + глагол: going *to buy*."
      },
      {
       "t": "buy",
       "why": "Пропущено *to*: going to buy."
      },
      {
       "t": "to buying",
       "why": "После *going to* — глагол без -ing. going to buy."
      }
     ],
     "retry": {
      "q": "They're going ___ a party on Saturday.",
      "opts": [
       {
        "t": "to have",
        "ok": true,
        "why": "*going to* + глагол: going *to have*."
       },
       {
        "t": "have",
        "why": "Пропущено *to*: going to have."
       },
       {
        "t": "to having",
        "why": "После *going to* — глагол без -ing. going to have."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "План или признаки?",
   "hint": "План — человек заранее решил что-то сделать. Признаки — Look! Watch out! — мы видим, что сейчас произойдёт.",
   "items": [
    {
     "cols": [
      "План (собираюсь)",
      "Вот-вот случится (вижу признаки)"
     ],
     "why": "План — решили заранее. Признаки — видим прямо сейчас, что сейчас что-то случится.",
     "cards": [
      {
       "t": "I'm going to learn to play the guitar this year.",
       "c": 0,
       "why": "Человек заранее решил учиться — план."
      },
      {
       "t": "Look at that boy on the ladder! He's going to fall!",
       "c": 1,
       "why": "Видим, что мальчик вот-вот упадёт, — признаки."
      },
      {
       "t": "We're going to visit Scotland in the summer.",
       "c": 0,
       "why": "Поездку решили заранее — план."
      },
      {
       "t": "The sky is black. It's going to rain.",
       "c": 1,
       "why": "Чёрное небо — признак: сейчас пойдёт дождь."
      },
      {
       "t": "My dad is going to paint the kitchen at the weekend.",
       "c": 0,
       "why": "Папа заранее решил покрасить кухню — план."
      },
      {
       "t": "Look at the clock! We're going to be late!",
       "c": 1,
       "why": "Смотрим на часы и видим: опоздаем, — признаки."
      }
     ],
     "retry": {
      "cols": [
       "План (собираюсь)",
       "Вот-вот случится (вижу признаки)"
      ],
      "why": "План — решили заранее. Признаки — видим прямо сейчас, что сейчас что-то случится.",
      "cards": [
       {
        "t": "Kate is going to study Chinese next year.",
        "c": 0,
        "why": "Кейт заранее решила учить китайский — план."
       },
       {
        "t": "Watch out! That glass is going to fall off the table!",
        "c": 1,
        "why": "Видим, что стакан вот-вот упадёт, — признаки."
       },
       {
        "t": "I'm going to clean my room tomorrow.",
        "c": 0,
        "why": "Решил заранее — план."
       },
       {
        "t": "Look at the score! Our team is going to win!",
        "c": 1,
        "why": "Видим счёт — признак: команда выиграет."
       },
       {
        "t": "They're going to build a new sports centre in our town.",
        "c": 0,
        "why": "Строительство решено заранее — план."
       },
       {
        "t": "My phone's battery is at 1%. It's going to switch off.",
        "c": 1,
        "why": "1% заряда — признак: телефон вот-вот выключится."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши be going to",
   "say": "Впиши am / is / are going to и глагол из скобок. Можно коротко: 's, 're, 'm.",
   "hint": "I *am*, he / she / it *is*, you / we / they *are* + going to + глагол.",
   "items": [
    {
     "q": "Mike has saved £100. He ___ (buy) a new MP3 player.",
     "answers": [
      "is going to buy",
      "'s going to buy"
     ],
     "why": "Майк заранее копил деньги — план: he *is going to buy*.",
     "wrong": [
      {
       "a": [
        "going to buy"
       ],
       "why": "Пропущено *is*: is going to buy."
      },
      {
       "a": [
        "is going to buying",
        "is going to buying"
       ],
       "why": "После *going to* — глагол без -ing."
      },
      {
       "a": [
        "is going buy"
       ],
       "why": "Пропущено *to*: going to buy."
      }
     ],
     "other": "Впиши am / is / are going to и глагол из скобок.",
     "retry": {
      "q": "Anna loves animals. She ___ (be) a vet when she grows up.",
      "answers": [
       "is going to be",
       "'s going to be"
      ],
      "why": "Анна заранее решила, кем станет, — план: she *is going to be*.",
      "wrong": [
       {
        "a": [
         "going to be"
        ],
        "why": "Пропущено *is*: is going to be."
       },
       {
        "a": [
         "is going to being",
         "is going to bing"
        ],
        "why": "После *going to* — глагол без -ing."
       },
       {
        "a": [
         "is going be"
        ],
        "why": "Пропущено *to*: going to be."
       }
      ],
      "other": "Впиши am / is / are going to и глагол из скобок."
     }
    },
    {
     "q": "Look at those dark clouds! It ___ (rain).",
     "answers": [
      "is going to rain",
      "'s going to rain"
     ],
     "why": "Тёмные тучи — признак: it *is going to rain*.",
     "wrong": [
      {
       "a": [
        "going to rain"
       ],
       "why": "Пропущено *is*: is going to rain."
      },
      {
       "a": [
        "is going to raining",
        "is going to raining"
       ],
       "why": "После *going to* — глагол без -ing."
      },
      {
       "a": [
        "is going rain"
       ],
       "why": "Пропущено *to*: going to rain."
      },
      {
       "a": [
        "rains",
        "will rain"
       ],
       "why": "Мы видим тучи — это признак, поэтому *is going to rain*."
      }
     ],
     "other": "Впиши am / is / are going to и глагол из скобок.",
     "retry": {
      "q": "Watch out! The cat ___ (jump) on the table!",
      "answers": [
       "is going to jump",
       "'s going to jump"
      ],
      "why": "Видим, что кошка вот-вот прыгнет, — признак: *is going to jump*.",
      "wrong": [
       {
        "a": [
         "going to jump"
        ],
        "why": "Пропущено *is*: is going to jump."
       },
       {
        "a": [
         "is going to jumping",
         "is going to jumping"
        ],
        "why": "После *going to* — глагол без -ing."
       },
       {
        "a": [
         "is going jump"
        ],
        "why": "Пропущено *to*: going to jump."
       },
       {
        "a": [
         "jumps",
         "will jump"
        ],
        "why": "Мы видим, что сейчас случится, — это признак, поэтому *is going to jump*."
       }
      ],
      "other": "Впиши am / is / are going to и глагол из скобок."
     }
    },
    {
     "q": "I ___ (read) more books this year.",
     "answers": [
      "am going to read",
      "'m going to read"
     ],
     "why": "Решил заранее — план: I *am going to read*.",
     "wrong": [
      {
       "a": [
        "going to read"
       ],
       "why": "Пропущено *am*: am going to read."
      },
      {
       "a": [
        "am going to reading",
        "am going to reading"
       ],
       "why": "После *going to* — глагол без -ing."
      },
      {
       "a": [
        "am going read"
       ],
       "why": "Пропущено *to*: going to read."
      },
      {
       "a": [
        "is going to read",
        "are going to read"
       ],
       "why": "С I — *am*: I am going to read."
      }
     ],
     "other": "Впиши am / is / are going to и глагол из скобок.",
     "retry": {
      "q": "My parents ___ (get) a dog one day.",
      "answers": [
       "are going to get",
       "'re going to get"
      ],
      "why": "Родители собираются — план: they *are going to get*.",
      "wrong": [
       {
        "a": [
         "going to get"
        ],
        "why": "Пропущено *are*: are going to get."
       },
       {
        "a": [
         "are going to geting",
         "are going to geting"
        ],
        "why": "После *going to* — глагол без -ing."
       },
       {
        "a": [
         "are going get"
        ],
        "why": "Пропущено *to*: going to get."
       },
       {
        "a": [
         "is going to get"
        ],
        "why": "*My parents* — они (they): *are* going to get."
       }
      ],
      "other": "Впиши am / is / are going to и глагол из скобок."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сейчас случится?",
   "say": "Соедини ситуацию и то, что сейчас произойдёт.",
   "hint": "Смотри на признаки: что видно прямо сейчас и к чему это приведёт.",
   "items": [
    {
     "pairs": [
      {
       "l": "The sky is dark and cloudy.",
       "r": "It's going to rain.",
       "why": "Тучи — признак дождя."
      },
      {
       "l": "Tom is running too fast on the wet floor.",
       "r": "He's going to fall.",
       "why": "Мокрый пол и бег — признак: упадёт."
      },
      {
       "l": "The ball is flying towards the window.",
       "r": "It's going to hit the window.",
       "why": "Мяч летит в окно — сейчас попадёт."
      },
      {
       "l": "It's 8:59, and the lesson starts at 9.",
       "r": "We're going to be late.",
       "why": "Одна минута до урока — признак: опоздаем."
      },
      {
       "l": "My phone's battery is at 1%.",
       "r": "It's going to switch off.",
       "why": "1% заряда — телефон вот-вот выключится."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's very cold, and there are grey clouds.",
        "r": "It's going to snow.",
        "why": "Холод и серые тучи — признак снега."
       },
       {
        "l": "The baby is tired and rubbing his eyes.",
        "r": "He's going to fall asleep.",
        "why": "Малыш трёт глаза — вот-вот уснёт."
       },
       {
        "l": "It's 3–0 to our team, and there's one minute left.",
        "r": "We're going to win!",
        "why": "Счёт и одна минута — признак: выиграем."
       },
       {
        "l": "The bus is at the stop, and Jack is still at home.",
        "r": "He's going to miss it.",
        "why": "Автобус уже на остановке, а Джек дома — опоздает."
       },
       {
        "l": "Look! The dog is next to your sandwich!",
        "r": "It's going to eat it!",
        "why": "Собака рядом с бутербродом — сейчас съест."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на лето",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "am / is / are + going *to* + глагол без -ing. Видим признаки (Look!) — тоже going to.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Последний день учебного года. Кейт и Лео обсуждают планы на лето.",
     "lines": [
      {
       "who": 0,
       "t": "Any plans for the summer, Leo?"
      },
      {
       "who": 1,
       "t": "Yes! My parents and I ___ Italy.",
       "opts": [
        {
         "t": "are going to visit",
         "ok": true,
         "why": "*My parents and I* — мы (we): *are going to visit*."
        },
        {
         "t": "is going to visit",
         "why": "Здесь несколько человек (мы) — нужно *are*, а не is."
        },
        {
         "t": "are going visit",
         "why": "Пропущено *to*: are going to visit."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! And I ___ at a summer camp. I'm going to learn to sail!",
       "opts": [
        {
         "t": "am going to stay",
         "ok": true,
         "why": "План Кейт: I *am going to stay*."
        },
        {
         "t": "going to stay",
         "why": "Пропущено *am*: I am going to stay."
        },
        {
         "t": "am going to staying",
         "why": "После *going to* — глагол без -ing. am going to stay."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! What about your brother?"
      },
      {
       "who": 0,
       "t": "Max? He ___ a job at a café. He wants to buy a laptop.",
       "opts": [
        {
         "t": "is going to get",
         "ok": true,
         "why": "*He* — *is going to get*."
        },
        {
         "t": "are going to get",
         "why": "С he — *is*, а не are."
        },
        {
         "t": "is going get",
         "why": "Пропущено *to*: is going to get."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! Hey, look at that black cloud! ___!",
       "opts": [
        {
         "t": "It's going to rain",
         "ok": true,
         "why": "Видим чёрную тучу — признак: *It's going to rain*."
        },
        {
         "t": "It rains",
         "why": "*It rains* — «(обычно) идёт дождь». Видим тучу — сейчас пойдёт: *It's going to rain*."
        },
        {
         "t": "It's going rain",
         "why": "Пропущено *to*: It's going to rain."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no, and we haven't got an umbrella! Let's run!"
      }
     ],
     "why": "Планы на лето — am / is / are going to + глагол. Чёрная туча — признак: It's going to rain.",
     "retry": {
      "names": [
       "Sam",
       "Olivia"
      ],
      "scene": "Пятница, вечер. Сэм и Оливия идут домой из школы и обсуждают выходные.",
      "lines": [
       {
        "who": 0,
        "t": "Got any plans for the weekend, Olivia?"
       },
       {
        "who": 1,
        "t": "My cousins and I ___ a short film about robots.",
        "opts": [
         {
          "t": "are going to make",
          "ok": true,
          "why": "*My cousins and I* — мы (we): *are going to make*."
         },
         {
          "t": "is going to make",
          "why": "Здесь несколько человек (мы) — нужно *are*, а не is."
         },
         {
          "t": "are going to making",
          "why": "После *going to* — глагол без -ing. are going to make."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great idea! And I ___ my grandad in his garden.",
        "opts": [
         {
          "t": "am going to help",
          "ok": true,
          "why": "План Сэма: I *am going to help*."
         },
         {
          "t": "going to help",
          "why": "Пропущено *am*: I am going to help."
         },
         {
          "t": "am going help",
          "why": "Пропущено *to*: am going to help."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is your sister going to help too?"
       },
       {
        "who": 0,
        "t": "No, she ___ for her exams. She's got three next week.",
        "opts": [
         {
          "t": "is going to study",
          "ok": true,
          "why": "*She* — *is going to study*."
         },
         {
          "t": "are going to study",
          "why": "С she — *is*, а не are."
         },
         {
          "t": "is going to studies",
          "why": "После *going to* — глагол без -s: going to study."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hey, look out! That boy on the bike ___ into the tree!",
        "opts": [
         {
          "t": "is going to crash",
          "ok": true,
          "why": "Видим, что сейчас врежется, — признак: *is going to crash*."
         },
         {
          "t": "crashes",
          "why": "*crashes* — «(обычно) врезается». Видим, что сейчас врежется: *is going to crash*."
         },
         {
          "t": "is going crash",
          "why": "Пропущено *to*: is going to crash."
         }
        ]
       },
       {
        "who": 0,
        "t": "Phew! He stopped just in time."
       }
      ],
      "why": "Планы на выходные — am / is / are going to + глагол. Видим, что сейчас случится, — тоже going to."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что собираются сделать?",
   "hint": "Найди *going to* и нажми на глагол сразу после *to*. Другие глаголы не трогай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят сразу после going to.",
     "text": "My brother Sam loves space. Next year he is going to join a space club. He is going to build a model rocket, and I am going to help him. Oh, look at the sky! It's going to rain, so let's go inside.",
     "ok": [
      11,
      19,
      28,
      38
     ],
     "why": "После going to: *join*, *build*, *help*, *rain*. А *loves* — обычное настоящее время, *let's* — «давай».",
     "notes": {
      "3": "*loves* — настоящее время («любит»), а не после going to.",
      "40": "*let's* — «давай(те)», это не going to."
     },
     "retry": {
      "task": "Нажми на все глаголы, которые стоят сразу после going to.",
      "text": "Anna wants a new laptop. She is going to save her pocket money, and her parents are going to give her some money too. Look, she's got her bag and her money! She's going to buy it today. I'm going to ask her about it tomorrow.",
      "ok": [
       9,
       19,
       35,
       41
      ],
      "why": "После going to: *save*, *give*, *buy*, *ask*. А *wants* — обычное настоящее время.",
      "notes": {
       "1": "*wants* — настоящее время («хочет»), а не после going to."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о планах",
   "hint": "am / is / are + going to + глагол. План — решили заранее, признаки — видим прямо сейчас.",
   "items": [
    {
     "src": "Jack's plan: buy a new tablet",
     "task": "Скажи, что собирается сделать человек. Используй be going to.",
     "answers": [
      "Jack is going to buy a new tablet.",
      "Jack's going to buy a new tablet.",
      "He is going to buy a new tablet.",
      "He's going to buy a new tablet."
     ],
     "why": "Джек — он: *is going to buy*.",
     "wrong": [
      {
       "a": [
        "Jack going to buy a new tablet.",
        "He going to buy a new tablet."
       ],
       "why": "Пропущено *is*: Jack is going to buy…"
      },
      {
       "a": [
        "Jack are going to buy a new tablet.",
        "He are going to buy a new tablet."
       ],
       "why": "С одним человеком (he) — *is*, а не are."
      },
      {
       "a": [
        "Jack will buy a new tablet.",
        "He will buy a new tablet."
       ],
       "why": "Это заранее решённый план — нужно *is going to*."
      }
     ],
     "other": "Начни с Jack is going to…",
     "retry": {
      "src": "Sue and Tom's plan: visit the Science Museum",
      "task": "Скажи, что собирается сделать человек. Используй be going to.",
      "answers": [
       "Sue and Tom are going to visit the Science Museum.",
       "They are going to visit the Science Museum.",
       "They're going to visit the Science Museum."
      ],
      "why": "Сью и Том — они: *are going to visit*.",
      "wrong": [
       {
        "a": [
         "Sue and Tom going to visit the Science Museum.",
         "They going to visit the Science Museum."
        ],
        "why": "Пропущено *are*: Sue and Tom are going to visit…"
       },
       {
        "a": [
         "Sue and Tom is going to visit the Science Museum.",
         "They is going to visit the Science Museum."
        ],
        "why": "Двое — они (they): *are*, а не is."
       },
       {
        "a": [
         "Sue and Tom will visit the Science Museum.",
         "They will visit the Science Museum."
        ],
        "why": "Это заранее решённый план — нужно *are going to*."
       }
      ],
      "other": "Начни с Sue and Tom are going to…"
     }
    },
    {
     "src": "My plan: start a blog about computer games",
     "task": "Скажи о своём плане от первого лица (I…). Используй be going to.",
     "answers": [
      "I am going to start a blog about computer games.",
      "I'm going to start a blog about computer games."
     ],
     "why": "С I — *am going to start*.",
     "wrong": [
      {
       "a": [
        "I going to start a blog about computer games."
       ],
       "why": "Пропущено *am*: I am going to start…"
      },
      {
       "a": [
        "I is going to start a blog about computer games.",
        "I are going to start a blog about computer games."
       ],
       "why": "С I — только *am*."
      },
      {
       "a": [
        "I am going to starting a blog about computer games.",
        "I'm going to starting a blog about computer games."
       ],
       "why": "После *going to* — глагол без -ing."
      }
     ],
     "other": "Начни с I'm going to…",
     "retry": {
      "src": "Our plan: have a barbecue on Saturday",
      "task": "Скажи о вашем плане от лица we. Используй be going to.",
      "answers": [
       "We are going to have a barbecue on Saturday.",
       "We're going to have a barbecue on Saturday."
      ],
      "why": "С we — *are going to have*.",
      "wrong": [
       {
        "a": [
         "We going to have a barbecue on Saturday."
        ],
        "why": "Пропущено *are*: We are going to have…"
       },
       {
        "a": [
         "We is going to have a barbecue on Saturday.",
         "We am going to have a barbecue on Saturday."
        ],
        "why": "С we — только *are*."
       },
       {
        "a": [
         "We are going to having a barbecue on Saturday.",
         "We're going to having a barbecue on Saturday."
        ],
        "why": "После *going to* — глагол без -ing."
       }
      ],
      "other": "Начни с We're going to…"
     }
    },
    {
     "src": "The sky is black. (rain)",
     "task": "Что сейчас случится? Скажи с be going to.",
     "answers": [
      "It's going to rain.",
      "It is going to rain."
     ],
     "why": "Чёрное небо — признак: *It's going to rain*.",
     "wrong": [
      {
       "a": [
        "It rains.",
        "It's raining."
       ],
       "why": "Дождь ещё не начался, но вот-вот начнётся: *It's going to rain*."
      },
      {
       "a": [
        "It will rain."
       ],
       "why": "Мы видим признак (чёрное небо) — поэтому *going to*, а не will."
      },
      {
       "a": [
        "It going to rain.",
        "It's going rain."
       ],
       "why": "Нужно полностью: It *is going to* rain."
      }
     ],
     "other": "Начни с It's going to…",
     "retry": {
      "src": "That boy is running too fast on the ice. (fall)",
      "task": "Что сейчас случится? Скажи с be going to.",
      "answers": [
       "He's going to fall.",
       "He is going to fall.",
       "That boy is going to fall.",
       "The boy is going to fall."
      ],
      "why": "Бежит слишком быстро по льду — признак: *He's going to fall*.",
      "wrong": [
       {
        "a": [
         "He falls.",
         "He's falling.",
         "He is falling."
        ],
        "why": "Мальчик ещё не падает, но вот-вот упадёт: *He's going to fall*."
       },
       {
        "a": [
         "He will fall."
        ],
        "why": "Мы видим признак — поэтому *going to*, а не will."
       },
       {
        "a": [
         "He going to fall.",
         "He's going fall."
        ],
        "why": "Нужно полностью: He *is going to* fall."
       }
      ],
      "other": "Начни с He's going to…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь *am / is / are* и глагол после *going to* — он без -ing и без -s.",
   "items": [
    {
     "s": "My sister going to be a vet.",
     "bad": 2,
     "fix": [
      "is going"
     ],
     "why": "Пропущено *is*: My sister *is going* to be a vet.",
     "wrong": [
      {
       "a": [
        "are going"
       ],
       "why": "*My sister* — она: *is*, а не are."
      }
     ],
     "retry": {
      "s": "We going to watch a film tonight.",
      "bad": 1,
      "fix": [
       "are going"
      ],
      "why": "Пропущено *are*: We *are going* to watch…",
      "wrong": [
       {
        "a": [
         "is going"
        ],
        "why": "С we — *are*, а не is."
       }
      ]
     }
    },
    {
     "s": "They are going to playing football after school.",
     "bad": 4,
     "fix": [
      "play"
     ],
     "why": "После *going to* — глагол без -ing. going to *play*.",
     "wrong": [
      {
       "a": [
        "going to play"
       ],
       "why": "*going to* уже есть — исправь только слово с ошибкой. Нужно play."
      }
     ],
     "retry": {
      "s": "I'm going to buys a new mouse for my computer.",
      "bad": 3,
      "fix": [
       "buy"
      ],
      "why": "После *going to* глагол без -s: going to *buy*.",
      "wrong": [
       {
        "a": [
         "going to buy"
        ],
        "why": "*going to* уже есть — исправь только слово с ошибкой. Нужно buy."
       }
      ]
     }
    },
    {
     "s": "Tom are going to learn to sail.",
     "bad": 1,
     "fix": [
      "is"
     ],
     "why": "Tom — он: *is* going to.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Tom — *is*."
      }
     ],
     "retry": {
      "s": "I is going to clean my room.",
      "bad": 1,
      "fix": [
       "am"
      ],
      "why": "С I — *am* going to.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — с you / we / they. С I — *am*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "План — решили заранее. Признаки — Look! Watch out! Be careful! — видим, что сейчас случится. Форма: am / is / are + going to + глагол.",
   "items": [
    {
     "q": "Три предложения — о планах, а одно — о том, что вот-вот случится. Найди его.",
     "cards": [
      {
       "t": "Look out! You're going to hit the tree!",
       "ok": true,
       "why": "Это не план: мы видим, что человек сейчас врежется в дерево, — признаки."
      },
      {
       "t": "I'm going to learn to dance.",
       "why": "Человек решил заранее — план."
      },
      {
       "t": "We're going to visit Paris next year.",
       "why": "Поездку решили заранее — план."
      },
      {
       "t": "Dad is going to buy a new car.",
       "why": "Папа заранее решил — план."
      }
     ],
     "why": "Три предложения — планы. Лишнее — о том, что мы видим прямо сейчас.",
     "retry": {
      "q": "Три предложения — о том, что вот-вот случится, а одно — о плане. Найди его.",
      "cards": [
       {
        "t": "I'm going to be a doctor one day.",
        "ok": true,
        "why": "Это план, мечта на будущее, а не то, что мы видим прямо сейчас."
       },
       {
        "t": "Look at those clouds! It's going to snow.",
        "why": "Видим тучи — признаки."
       },
       {
        "t": "Be careful! You're going to drop the plates!",
        "why": "Видим, что тарелки вот-вот упадут, — признаки."
       },
       {
        "t": "Look at the clock! We're going to miss the train!",
        "why": "Видим время — признаки."
       }
      ],
      "why": "Три предложения — признаки (Look! Be careful!). Лишнее — план."
     }
    },
    {
     "q": "Три предложения построены верно, а в одном — ошибка. Найди его.",
     "cards": [
      {
       "t": "She are going to sing at the concert.",
       "ok": true,
       "why": "Ошибка: с she — *is*. Правильно: She is going to sing at the concert."
      },
      {
       "t": "He's going to fix my bike.",
       "why": "Верно: he's (he is) going to + глагол."
      },
      {
       "t": "We're going to paint the fence.",
       "why": "Верно: we're (we are) going to + глагол."
      },
      {
       "t": "I'm going to call Grandma.",
       "why": "Верно: I'm (I am) going to + глагол."
      }
     ],
     "why": "I am, he / she / it is, you / we / they are + going to + глагол.",
     "retry": {
      "q": "Три предложения построены верно, а в одном — ошибка. Найди его.",
      "cards": [
       {
        "t": "I'm going to sending an email.",
        "ok": true,
        "why": "Ошибка: после going to глагол без -ing. Правильно: I'm going to send an email."
       },
       {
        "t": "They're going to travel by train.",
        "why": "Верно: they're going to + глагол."
       },
       {
        "t": "It's going to be a sunny day.",
        "why": "Верно: it's going to be."
       },
       {
        "t": "My mum is going to make a cake.",
        "why": "Верно: is going to + глагол."
       }
      ],
      "why": "am / is / are + going to + глагол без -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Кто + am / is / are + going to + глагол + остальное.",
   "items": [
    {
     "ru": "Мы собираемся сделать сайт о нашей школе.",
     "words": [
      "We",
      "are",
      "going",
      "to",
      "make",
      "a",
      "website",
      "about",
      "our",
      "school."
     ],
     "extra": [
      "will"
     ],
     "answer": "We are going to make a website about our school.",
     "why": "План: We *are going to make*…",
     "extraWhy": {
      "will": "Это заранее решённый план — нужно *are going to*, will здесь лишнее."
     },
     "wrong": [
      {
       "a": "We going are to make a website about our school.",
       "why": "Порядок: we + *are going to* + глагол."
      }
     ],
     "other": "Начни с We are going to…",
     "retry": {
      "ru": "Мой брат собирается стать программистом.",
      "words": [
       "My",
       "brother",
       "is",
       "going",
       "to",
       "be",
       "a",
       "programmer."
      ],
      "extra": [
       "are"
      ],
      "answer": "My brother is going to be a programmer.",
      "why": "План: My brother *is going to be*…",
      "extraWhy": {
       "are": "*My brother* — он: *is*, а не are."
      },
      "wrong": [
       {
        "a": "My brother going is to be a programmer.",
        "why": "Порядок: my brother + *is going to* + глагол."
       }
      ],
      "other": "Начни с My brother is going to…"
     }
    },
    {
     "ru": "Посмотри на небо! Сейчас пойдёт снег.",
     "words": [
      "Look",
      "at",
      "the",
      "sky!",
      "It",
      "is",
      "going",
      "to",
      "snow."
     ],
     "extra": [
      "will"
     ],
     "answer": "Look at the sky! It is going to snow.",
     "why": "Видим признак (небо) — *It is going to snow*.",
     "extraWhy": {
      "will": "Мы видим признак — нужно *is going to*, will здесь лишнее."
     },
     "wrong": [
      {
       "a": "Look at the sky! It going is to snow.",
       "why": "Порядок: it + *is going to* + глагол."
      }
     ],
     "other": "Начни с Look at the sky! It is going to…",
     "retry": {
      "ru": "Осторожно! Ты сейчас уронишь телефон!",
      "words": [
       "Be",
       "careful!",
       "You",
       "are",
       "going",
       "to",
       "drop",
       "your",
       "phone!"
      ],
      "extra": [
       "will"
      ],
      "answer": "Be careful! You are going to drop your phone!",
      "why": "Видим, что сейчас случится, — *You are going to drop*…",
      "extraWhy": {
       "will": "Мы видим признак — нужно *are going to*, will здесь лишнее."
      },
      "wrong": [
       {
        "a": "Be careful! You going are to drop your phone!",
        "why": "Порядок: you + *are going to* + глагол."
       }
      ],
      "other": "Начни с Be careful! You are going to…"
     }
    }
   ]
  }
 ]
};
