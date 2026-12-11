/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-will-hopes",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Future Simple (will)",
 "title": "will: надежды, страхи, помощь, комментарии",
 "memo": {
  "rule": "С {b:will} говорят, на что *надеешься*, чего *боишься*, когда *предлагаешь помощь* и когда *комментируешь* то, что будет.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Надежда\n{p:I hope}",
     "{p:I hope} you{b:'ll} like my cousins.\nНадеюсь, тебе понравятся мои двоюродные братья."
    ],
    [
     "Страх\n{p:I'm afraid}\n{p:I'm worried}",
     "{p:I'm afraid} Dad {b:will} be angry.\nБоюсь, папа рассердится."
    ],
    [
     "Предлагаю\nпомощь",
     "{b:I'll} wash the dishes, Mum.\nМама, я помою посуду."
    ],
    [
     "Комментарий\n{p:That'll be…}\n{p:It'll be…}",
     "A family picnic? That{b:'ll} be fun!\nСемейный пикник? Будет весело!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I hope you will enjoys the party.",
    "good": "I hope you will enjoy the party.",
    "why": "После will — глагол без *-s*."
   },
   {
    "bad": "I'm afraid we miss the train.",
    "good": "I'm afraid we'll miss the train.",
    "why": "Боишься того, что будет, — нужен *will*."
   },
   {
    "bad": "Your bag is heavy. I carry it.",
    "good": "Your bag is heavy. I'll carry it.",
    "why": "Предлагаешь помощь — *I'll* + глагол."
   }
  ],
  "remember": "После {p:I hope}, {p:I'm afraid}, {p:I'm worried} о будущем — {b:will} + глагол: I hope she{b:'ll} call. I'm afraid it{b:'ll} rain.",
  "note": "That'll = That will, It'll = It will. После I hope можно сказать и без will (I hope you like it), но в этом уроке тренируем will.",
  "examples": [
   {
    "en": "I hope my brother will make up with his friend.",
    "ru": "Надеюсь, брат помирится со своим другом."
   },
   {
    "en": "I'm worried my parents will find out.",
    "ru": "Я боюсь, что родители узнают."
   },
   {
    "en": "I'll help you with the wedding invitations.",
    "ru": "Я помогу тебе с приглашениями на свадьбу."
   },
   {
    "en": "Grandad's 80th birthday? That'll be a big party!",
    "ru": "Дедушке исполняется 80? Это будет большой праздник!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что говорящий хочет сказать?",
   "say": "Подбери к каждой фразе, что она выражает.",
   "hint": "I hope — надежда; I'm afraid / I'm worried — страх; I'll + глагол для кого-то — помощь; That'll be / It'll be + оценка — комментарий.",
   "items": [
    {
     "pairs": [
      {
       "l": "I hope Gran will feel better soon.",
       "r": "надежда",
       "why": "*I hope* — надеешься, что бабушке станет лучше."
      },
      {
       "l": "I'm afraid we'll be late for the wedding.",
       "r": "страх",
       "why": "*I'm afraid* — боишься опоздать."
      },
      {
       "l": "Sit down, Mum. I'll make the tea.",
       "r": "предлагаю помощь",
       "why": "*I'll make* — предлагаешь маме помощь."
      },
      {
       "l": "Your cousins are coming? That'll be fun!",
       "r": "комментарий",
       "why": "*That'll be fun* — оцениваешь то, что будет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I hope my sister will get the job.",
        "r": "надежда",
        "why": "*I hope* — надеешься, что сестра получит работу."
       },
       {
        "l": "I'm worried the baby will wake up.",
        "r": "страх",
        "why": "*I'm worried* — боишься, что малыш проснётся."
       },
       {
        "l": "You're busy, Dad. I'll walk the dog.",
        "r": "предлагаю помощь",
        "why": "*I'll walk* — предлагаешь папе помощь."
       },
       {
        "l": "A barbecue at Gran's? It'll be great!",
        "r": "комментарий",
        "why": "*It'll be great* — оцениваешь то, что будет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши will + глагол из скобок. Короткую форму 'll тоже засчитаем.",
   "hint": "Боишься или оцениваешь то, что будет, — *will* + глагол в начальной форме.",
   "items": [
    {
     "q": "I'm worried my little sister ___ (feel) lonely at her new school.",
     "answers": [
      "will feel"
     ],
     "why": "Страх о будущем: *I'm worried… will feel*.",
     "wrong": [
      {
       "a": [
        "feels"
       ],
       "why": "*feels* — о том, что сейчас или обычно. Боишься того, что будет, — *will feel*."
      },
      {
       "a": [
        "will feels",
        "will to feel",
        "will feeling"
       ],
       "why": "После will — глагол без -s, без to и без -ing: *will feel*."
      },
      {
       "a": [
        "is feeling"
       ],
       "why": "*is feeling* — о том, что сейчас. Боишься того, что будет, — *will feel*."
      }
     ],
     "other": "Нужно will + feel.",
     "retry": {
      "q": "I'm afraid the guests ___ (arrive) before the cake is ready.",
      "answers": [
       "will arrive"
      ],
      "why": "Страх о будущем: *I'm afraid… will arrive*.",
      "wrong": [
       {
        "a": [
         "arrive"
        ],
        "why": "*arrive* без will — о том, что бывает обычно. Боишься того, что будет, — *will arrive*."
       },
       {
        "a": [
         "will arrives",
         "will to arrive",
         "will arriving"
        ],
        "why": "После will — глагол без -s, без to и без -ing: *will arrive*."
       },
       {
        "a": [
         "are arriving"
        ],
        "why": "*are arriving* — когда точно договорились о времени. Здесь страх — *will arrive*."
       }
      ],
      "other": "Нужно will + arrive."
     }
    },
    {
     "q": "Your aunt is coming from Australia? That ___ (be) amazing!",
     "answers": [
      "'ll be",
      "will be"
     ],
     "why": "Комментарий о том, что будет: *That'll be amazing!*",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — оценка того, что уже есть. Тётя ещё только приедет: *That'll be*."
      },
      {
       "a": [
        "'ll is",
        "will is",
        "'ll being",
        "will being",
        "'ll to be",
        "will to be"
       ],
       "why": "После will — начальная форма *be*: That'll be."
      }
     ],
     "other": "Нужно 'll (will) + be.",
     "retry": {
      "q": "A family barbecue on Sunday? It ___ (be) great!",
      "answers": [
       "'ll be",
       "will be"
      ],
      "why": "Комментарий о том, что будет: *It'll be great!*",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — оценка того, что уже есть. Барбекю будет в воскресенье: *It'll be*."
       },
       {
        "a": [
         "'ll is",
         "will is",
         "'ll being",
         "will being",
         "'ll to be",
         "will to be"
        ],
        "why": "После will — начальная форма *be*: It'll be."
       }
      ],
      "other": "Нужно 'll (will) + be."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Надежда, страх или помощь?",
   "say": "Разложи фразы по столбикам.",
   "hint": "I hope — надежда. I'm afraid / I'm worried — страх. I'll + глагол, чтобы кому-то помочь, — помощь.",
   "items": [
    {
     "cols": [
      "Надежда",
      "Страх",
      "Помощь"
     ],
     "why": "I hope + will — надежда; I'm afraid / I'm worried + will — страх; I'll + глагол для кого-то — предложение помощи.",
     "cards": [
      {
       "t": "I hope Dad will like his present.",
       "c": 0,
       "why": "*I hope* — надежда."
      },
      {
       "t": "I'm afraid I'll say the wrong thing to her parents.",
       "c": 1,
       "why": "*I'm afraid* — страх."
      },
      {
       "t": "Leave the shopping — I'll put it away.",
       "c": 2,
       "why": "*I'll put it away* — предлагаешь помощь."
      },
      {
       "t": "I hope we'll stay friends after school.",
       "c": 0,
       "why": "*I hope* — надежда."
      },
      {
       "t": "I'm worried Max will feel left out.",
       "c": 1,
       "why": "*I'm worried* — страх."
      },
      {
       "t": "You're busy. I'll walk the dog.",
       "c": 2,
       "why": "*I'll walk the dog* — предлагаешь помощь."
      }
     ],
     "retry": {
      "cols": [
       "Надежда",
       "Страх",
       "Помощь"
      ],
      "why": "I hope + will — надежда; I'm afraid / I'm worried + will — страх; I'll + глагол для кого-то — предложение помощи.",
      "cards": [
       {
        "t": "I hope my sister will visit us more often.",
        "c": 0,
        "why": "*I hope* — надежда."
       },
       {
        "t": "I'm afraid the baby will wake up.",
        "c": 1,
        "why": "*I'm afraid* — страх."
       },
       {
        "t": "Don't worry about the dishes. I'll do them.",
        "c": 2,
        "why": "*I'll do them* — предлагаешь помощь."
       },
       {
        "t": "I hope Grandad will tell us a story.",
        "c": 0,
        "why": "*I hope* — надежда."
       },
       {
        "t": "I'm worried they'll argue again.",
        "c": 1,
        "why": "*I'm worried* — страх."
       },
       {
        "t": "You look tired, Mum. I'll cook dinner.",
        "c": 2,
        "why": "*I'll cook* — предлагаешь помощь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Гости из Канады",
   "hint": "Надежда и страх — *I hope / I'm afraid* + will. Помощь — *I'll* + глагол. Оценка того, что будет, — *That'll be…*",
   "items": [
    {
     "names": [
      "Sophie",
      "Liam"
     ],
     "scene": "Софи рассказывает другу Лиаму, что к ним приезжают родственники из Канады.",
     "lines": [
      {
       "who": 0,
       "t": "Our relatives from Canada are arriving tomorrow!"
      },
      {
       "who": 1,
       "t": "Great! ___ fun!",
       "opts": [
        {
         "t": "That'll be",
         "ok": true,
         "why": "Оценка того, что будет: *That'll be fun!*"
        },
        {
         "t": "That be",
         "why": "Без will так не говорят: *That'll be*."
        },
        {
         "t": "That'll is",
         "why": "После 'll — начальная форма *be*: That'll be."
        }
       ]
      },
      {
       "who": 0,
       "t": "But I'm a bit nervous. I'm afraid ___ shy and quiet.",
       "opts": [
        {
         "t": "I'll be",
         "ok": true,
         "why": "Страх о будущем: *I'm afraid I'll be shy*."
        },
        {
         "t": "I am",
         "why": "*I am* — о том, что сейчас. Софи боится того, что будет завтра: *I'll be*."
        },
        {
         "t": "I'll being",
         "why": "После 'll — без -ing: *I'll be*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry. I hope ___ them.",
       "opts": [
        {
         "t": "you'll like",
         "ok": true,
         "why": "Надежда: *I hope you'll like them*."
        },
        {
         "t": "you'll likes",
         "why": "После 'll -s не ставят: *you'll like*."
        },
        {
         "t": "you'll liking",
         "why": "После 'll — без -ing: *you'll like*."
        }
       ]
      },
      {
       "who": 0,
       "t": "The house is a mess, though!"
      },
      {
       "who": 1,
       "t": "___ you tidy up after lunch.",
       "opts": [
        {
         "t": "I'll help",
         "ok": true,
         "why": "Лиам предлагает помощь: *I'll help you tidy up*."
        },
        {
         "t": "I help",
         "why": "*I help* — о том, что бывает обычно. Предлагаешь помощь — *I'll help*."
        },
        {
         "t": "I helped",
         "why": "*I helped* — о прошлом. Лиам только предлагает: *I'll help*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks, Liam! You're a real friend."
      }
     ],
     "why": "That'll be fun — комментарий; I'm afraid I'll be — страх; I hope you'll like — надежда; I'll help — предложение помощи.",
     "retry": {
      "names": [
       "Ella",
       "Noah"
      ],
      "scene": "Элла и её друг Ной собираются на юбилей дедушки Эллы.",
      "lines": [
       {
        "who": 0,
        "t": "It's Grandad's seventieth birthday on Saturday."
       },
       {
        "who": 1,
        "t": "A big family party? ___ brilliant!",
        "opts": [
         {
          "t": "That'll be",
          "ok": true,
          "why": "Оценка того, что будет: *That'll be brilliant!*"
         },
         {
          "t": "That be",
          "why": "Без will так не говорят: *That'll be*."
         },
         {
          "t": "That'll is",
          "why": "После 'll — начальная форма *be*: That'll be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, but I'm worried ___ late. The trains are always slow.",
        "opts": [
         {
          "t": "we'll be",
          "ok": true,
          "why": "Страх о будущем: *I'm worried we'll be late*."
         },
         {
          "t": "we are",
          "why": "*we are* — о том, что сейчас. Элла боится того, что будет в субботу: *we'll be*."
         },
         {
          "t": "we'll being",
          "why": "После 'll — без -ing: *we'll be*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Relax. I hope ___ a lovely day.",
        "opts": [
         {
          "t": "it'll be",
          "ok": true,
          "why": "Надежда: *I hope it'll be a lovely day*."
         },
         {
          "t": "it'll is",
          "why": "После 'll — начальная форма *be*: it'll be."
         },
         {
          "t": "it be",
          "why": "Без will так не говорят: *it'll be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no, I haven't wrapped his present yet!"
       },
       {
        "who": 1,
        "t": "Give it to me. ___ it now.",
        "opts": [
         {
          "t": "I'll wrap",
          "ok": true,
          "why": "Ной предлагает помощь: *I'll wrap it*."
         },
         {
          "t": "I wrap",
          "why": "*I wrap* — о том, что бывает обычно. Предлагаешь помощь — *I'll wrap*."
         },
         {
          "t": "I wrapped",
          "why": "*I wrapped* — о прошлом. Ной только предлагает: *I'll wrap*."
         }
        ]
       }
      ],
      "why": "That'll be brilliant — комментарий; I'm worried we'll be — страх; I hope it'll be — надежда; I'll wrap — предложение помощи."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После I hope / I'm afraid / I'm worried о будущем — *will* + глагол. Предлагаешь помощь — *I'll* + глагол.",
   "items": [
    {
     "q": "It's my first day at the new school tomorrow. — I hope ___ lots of friends!",
     "opts": [
      {
       "t": "you'll make",
       "ok": true,
       "why": "Надежда: *I hope you'll make lots of friends*."
      },
      {
       "t": "you'll makes",
       "why": "После 'll -s не ставят: *you'll make*."
      },
      {
       "t": "you'll making",
       "why": "После 'll — без -ing: *you'll make*."
      }
     ],
     "retry": {
      "q": "Grandma's in hospital. — Oh no! I hope ___ better soon.",
      "opts": [
       {
        "t": "she'll feel",
        "ok": true,
        "why": "Надежда: *I hope she'll feel better soon*."
       },
       {
        "t": "she'll feels",
        "why": "После 'll -s не ставят: *she'll feel*."
       },
       {
        "t": "she'll feeling",
        "why": "После 'll — без -ing: *she'll feel*."
       }
      ]
     }
    },
    {
     "q": "I'm worried ___ about the broken vase.",
     "opts": [
      {
       "t": "Mum will find out",
       "ok": true,
       "why": "Страх о будущем: *I'm worried Mum will find out*."
      },
      {
       "t": "Mum finds out",
       "why": "*finds out* — о том, что бывает обычно. Боишься того, что будет, — *will find out*."
      },
      {
       "t": "Mum will finds out",
       "why": "После will -s не ставят: *will find out*."
      }
     ],
     "retry": {
      "q": "Hurry up! I'm afraid ___ the last bus.",
      "opts": [
       {
        "t": "we'll miss",
        "ok": true,
        "why": "Страх о будущем: *I'm afraid we'll miss the last bus*."
       },
       {
        "t": "we miss",
        "why": "*we miss* — о том, что бывает обычно. Боишься того, что будет, — *we'll miss*."
       },
       {
        "t": "we'll missed",
        "why": "После 'll — начальная форма: *we'll miss*."
       }
      ]
     }
    },
    {
     "q": "Oh no, I've spilt my juice! — Don't worry, ___ it up.",
     "opts": [
      {
       "t": "I'll clean",
       "ok": true,
       "why": "Предлагаешь помощь: *I'll clean it up*."
      },
      {
       "t": "I clean",
       "why": "*I clean* — о том, что бывает обычно. Предлагаешь помощь — *I'll clean*."
      },
      {
       "t": "I cleaned",
       "why": "*I cleaned* — о прошлом. Ты только предлагаешь: *I'll clean*."
      }
     ],
     "retry": {
      "q": "I can't carry all these bags! — ___ you.",
      "opts": [
       {
        "t": "I'll help",
        "ok": true,
        "why": "Предлагаешь помощь: *I'll help you*."
       },
       {
        "t": "I help",
        "why": "*I help* — о том, что бывает обычно. Предлагаешь помощь — *I'll help*."
       },
       {
        "t": "I helped",
        "why": "*I helped* — о прошлом. Ты только предлагаешь: *I'll help*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Надежда или страх?",
   "hint": "Ищи слова, которые показывают чувства: *hope* — надежда, *afraid*, *worried* — страх. Само will отмечать не нужно.",
   "items": [
    {
     "task": "Нажми на слова, которые показывают надежду или страх.",
     "text": "Anna: My parents are going away for the weekend. I hope my brother will behave. I'm afraid he'll invite all his friends. I'm worried they'll break something!",
     "ok": [
      10,
      16,
      23
     ],
     "notes": {
      "10": "hope — «надеюсь»: надежда.",
      "16": "afraid — «боюсь»: страх.",
      "23": "worried — «переживаю»: страх.",
      "13": "will — сама форма будущего. Отметить нужно слово чувства.",
      "17": "he'll — сама форма будущего. Отметить нужно слово чувства.",
      "24": "they'll — сама форма будущего. Отметить нужно слово чувства.",
      "15": "I'm — часть фразы I'm afraid; отметить нужно afraid.",
      "22": "I'm — часть фразы I'm worried; отметить нужно worried."
     },
     "why": "*hope* — надежда, *afraid* и *worried* — страх. После них о будущем — will.",
     "retry": {
      "task": "Нажми на слова, которые показывают надежду или страх.",
      "text": "Max: My cousin is coming to stay with us. I hope we'll get on well. I'm worried he'll be bored here. I'm afraid our town will seem small to him.",
      "ok": [
       10,
       16,
       22
      ],
      "notes": {
       "10": "hope — «надеюсь»: надежда.",
       "16": "worried — «переживаю»: страх.",
       "22": "afraid — «боюсь»: страх.",
       "11": "we'll — сама форма будущего. Отметить нужно слово чувства.",
       "17": "he'll — сама форма будущего. Отметить нужно слово чувства.",
       "25": "will — сама форма будущего. Отметить нужно слово чувства.",
       "15": "I'm — часть фразы I'm worried; отметить нужно worried.",
       "21": "I'm — часть фразы I'm afraid; отметить нужно afraid."
      },
      "why": "*hope* — надежда, *worried* и *afraid* — страх. После них о будущем — will."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Сделай так, как сказано в задании.",
   "hint": "I'm afraid / I'm worried + кто + will + глагол. Предлагаешь помощь — *I'll* + глагол.",
   "items": [
    {
     "src": "My sister will read my diary.",
     "task": "Скажи, что ты этого боишься. Начни с *I'm worried*.",
     "answers": [
      "I'm worried my sister will read my diary.",
      "I am worried my sister will read my diary.",
      "I'm worried that my sister will read my diary.",
      "I am worried that my sister will read my diary.",
      "I'm worried my sister'll read my diary."
     ],
     "why": "Страх о будущем: *I'm worried my sister will read…*",
     "wrong": [
      {
       "a": [
        "I'm worried my sister reads my diary.",
        "I'm worried my sister read my diary."
       ],
       "why": "Без will это о том, что бывает обычно или было. Боишься того, что будет, — *will read*."
      },
      {
       "a": [
        "I'm worried my sister will reads my diary.",
        "I'm worried my sister will to read my diary."
       ],
       "why": "После will — глагол без -s и без to: *will read*."
      }
     ],
     "other": "Схема: I'm worried my sister will read my diary.",
     "retry": {
      "src": "Our neighbours will complain about the noise.",
      "task": "Скажи, что ты этого боишься. Начни с *I'm afraid*.",
      "answers": [
       "I'm afraid our neighbours will complain about the noise.",
       "I am afraid our neighbours will complain about the noise.",
       "I'm afraid that our neighbours will complain about the noise.",
       "I am afraid that our neighbours will complain about the noise."
      ],
      "why": "Страх о будущем: *I'm afraid our neighbours will complain…*",
      "wrong": [
       {
        "a": [
         "I'm afraid our neighbours complain about the noise."
        ],
        "why": "Без will это о том, что бывает обычно. Боишься того, что будет, — *will complain*."
       },
       {
        "a": [
         "I'm afraid our neighbours will complains about the noise.",
         "I'm afraid our neighbours will to complain about the noise."
        ],
        "why": "После will — глагол без -s и без to: *will complain*."
       }
      ],
      "other": "Схема: I'm afraid our neighbours will complain about the noise."
     }
    },
    {
     "src": "Mum: I haven't got time to walk the dog. (Предложи погулять с собакой.)",
     "task": "Ответь маме: *I'll* + walk the dog.",
     "answers": [
      "I'll walk the dog.",
      "I will walk the dog.",
      "I'll walk the dog, Mum.",
      "I will walk the dog, Mum.",
      "I'll walk it.",
      "I will walk it."
     ],
     "why": "Предлагаешь помощь: *I'll walk the dog*.",
     "wrong": [
      {
       "a": [
        "I walk the dog.",
        "I walk the dog, Mum."
       ],
       "why": "*I walk* — о том, что бывает обычно. Предлагаешь помощь — *I'll walk*."
      },
      {
       "a": [
        "I'm walking the dog.",
        "I'm walking the dog, Mum."
       ],
       "why": "*I'm walking* — ты уже гуляешь или договорился(-ась) заранее. Предлагаешь прямо сейчас — *I'll walk*."
      },
      {
       "a": [
        "I'll walks the dog.",
        "I'll to walk the dog."
       ],
       "why": "После 'll — глагол в начальной форме: *I'll walk*."
      }
     ],
     "other": "Схема: I'll walk the dog.",
     "retry": {
      "src": "Dad: These boxes are so heavy! (Предложи их отнести.)",
      "task": "Ответь папе: *I'll* + carry them.",
      "answers": [
       "I'll carry them.",
       "I will carry them.",
       "I'll carry them, Dad.",
       "I will carry them, Dad.",
       "I'll carry them for you.",
       "I will carry them for you."
      ],
      "why": "Предлагаешь помощь: *I'll carry them*.",
      "wrong": [
       {
        "a": [
         "I carry them.",
         "I carry them, Dad."
        ],
        "why": "*I carry* — о том, что бывает обычно. Предлагаешь помощь — *I'll carry*."
       },
       {
        "a": [
         "I'm carrying them.",
         "I'm carrying them, Dad."
        ],
        "why": "*I'm carrying* — ты уже несёшь. Предлагаешь прямо сейчас — *I'll carry*."
       },
       {
        "a": [
         "I'll carries them.",
         "I'll to carry them."
        ],
        "why": "После 'll — глагол в начальной форме: *I'll carry*."
       }
      ],
      "other": "Схема: I'll carry them."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "После I hope / I'm afraid / I'm worried о будущем — will + глагол без -s и без to. Предлагаешь помощь — I'll + глагол.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I hope you'll enjoy the party.",
       "ok": true,
       "why": "Верно: надежда — *I hope you'll enjoy*.",
       "brief": "Надежда — I hope + will."
      },
      {
       "s": "I'm afraid Gran will feels tired after the trip.",
       "ok": false,
       "why": "После will -s не ставят: *will feel*.",
       "brief": "Ошибка: will feel, без -s."
      },
      {
       "s": "Your bag looks heavy. I carry it.",
       "ok": false,
       "why": "Предлагаешь помощь — *I'll carry it*.",
       "brief": "Ошибка: нужно I'll carry."
      },
      {
       "s": "A trip to the zoo? That'll be fun!",
       "ok": true,
       "why": "Верно: комментарий о будущем — *That'll be fun*.",
       "brief": "Комментарий — That'll be."
      },
      {
       "s": "I'm worried the twins will argue all the time.",
       "ok": true,
       "why": "Верно: страх — *I'm worried… will argue*.",
       "brief": "Страх — I'm worried + will."
      }
     ],
     "why": "Надежда, страх, комментарий о будущем — will + глагол в начальной форме; предложение помощи — I'll + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I hope Dad will let us stay up late.",
        "ok": true,
        "why": "Верно: надежда — *I hope Dad will let*.",
        "brief": "Надежда — I hope + will."
       },
       {
        "s": "Sit down, Gran. I make the coffee.",
        "ok": false,
        "why": "Предлагаешь помощь — *I'll make the coffee*.",
        "brief": "Ошибка: нужно I'll make."
       },
       {
        "s": "I'm afraid I'll forget her name.",
        "ok": true,
        "why": "Верно: страх — *I'm afraid I'll forget*.",
        "brief": "Страх — I'm afraid + will."
       },
       {
        "s": "A party at Uncle Joe's? That's will be great!",
        "ok": false,
        "why": "That's = That is, лишнее. Нужно *That'll be great!*",
        "brief": "Ошибка: That'll be."
       },
       {
        "s": "I'm worried my parents will to be angry.",
        "ok": false,
        "why": "После will to не ставят: *will be angry*.",
        "brief": "Ошибка: will be, без to."
       }
      ],
      "why": "Надежда, страх, комментарий о будущем — will + глагол в начальной форме; предложение помощи — I'll + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Боишься или надеешься — will + глагол. Предлагаешь помощь — *I'll*, а не просто I.",
   "items": [
    {
     "s": "I'm afraid Tom is be angry with me.",
     "bad": 3,
     "fix": [
      "will"
     ],
     "why": "Страх о будущем: Tom *will* be angry.",
     "wrong": [
      {
       "a": [
        "are",
        "was",
        "be"
       ],
       "why": "Нужно слово будущего: *will* be."
      }
     ],
     "pick": {
      "1": "*afraid* на месте: это страх.",
      "4": "*be* на месте — перед ним нужен will, а не is."
     },
     "retry": {
      "s": "I hope my aunt is like my cake.",
      "bad": 4,
      "fix": [
       "will"
      ],
      "why": "Надежда о будущем: my aunt *will* like.",
      "wrong": [
       {
        "a": [
         "does",
         "are",
         "likes"
        ],
        "why": "Нужно слово будущего: *will* like."
       }
      ],
      "pick": {
       "1": "*hope* на месте: это надежда.",
       "5": "*like* на месте — перед ним нужен will, а не is."
      }
     }
    },
    {
     "s": "Leave the dishes, Mum. I do them later.",
     "bad": 4,
     "fix": [
      "I'll",
      "I will"
     ],
     "why": "Предлагаешь помощь: *I'll do* them later.",
     "wrong": [
      {
       "a": [
        "I'm"
       ],
       "why": "*I'm do* — так не говорят. Предлагаешь помощь — *I'll*."
      }
     ],
     "pick": {
      "5": "*do* на месте — не хватает will перед ним: I'll do.",
      "0": "*Leave* на месте: «оставь посуду»."
     },
     "retry": {
      "s": "You're tired, Dad. I cook dinner tonight.",
      "bad": 3,
      "fix": [
       "I'll",
       "I will"
      ],
      "why": "Предлагаешь помощь: *I'll cook* dinner.",
      "wrong": [
       {
        "a": [
         "I'm"
        ],
        "why": "*I'm cook* — так не говорят. Предлагаешь помощь — *I'll*."
       }
      ],
      "pick": {
       "4": "*cook* на месте — не хватает will перед ним: I'll cook.",
       "1": "*tired* на месте: папа устал сейчас."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "I hope / I'm afraid / I'm worried + кто + will + глагол.",
   "items": [
    {
     "ru": "Надеюсь, тебе понравится моя семья.",
     "words": [
      "I",
      "hope",
      "you'll",
      "like",
      "my",
      "family"
     ],
     "extra": [
      "likes"
     ],
     "answer": "I hope you'll like my family.",
     "why": "Надежда: *I hope you'll like…*",
     "extraWhy": {
      "likes": "После 'll -s не ставят: you'll *like*."
     },
     "wrong": [
      {
       "a": "You'll like my family I hope.",
       "why": "Так говорят редко. Начни с надежды: *I hope you'll like…*"
      }
     ],
     "other": "Начни с I hope you'll…",
     "retry": {
      "ru": "Надеюсь, мама скоро вернётся.",
      "words": [
       "I",
       "hope",
       "Mum",
       "will",
       "be",
       "back",
       "soon"
      ],
      "extra": [
       "to"
      ],
      "answer": "I hope Mum will be back soon.",
      "why": "Надежда: *I hope Mum will be back…*",
      "extraWhy": {
       "to": "После will — без to: will *be*."
      },
      "wrong": [
       {
        "a": "Mum will be back soon I hope.",
        "why": "Так говорят редко. Начни с надежды: *I hope Mum will…*"
       }
      ],
      "other": "Начни с I hope Mum will…"
     }
    },
    {
     "ru": "Боюсь, мы поссоримся.",
     "words": [
      "I'm",
      "afraid",
      "we'll",
      "fall",
      "out"
     ],
     "extra": [
      "are"
     ],
     "answer": "I'm afraid we'll fall out.",
     "why": "Страх: *I'm afraid we'll fall out*. fall out — «поссориться».",
     "extraWhy": {
      "are": "После 'll — сразу глагол: we'll *fall out*, are не нужен."
     },
     "wrong": [
      {
       "a": "We'll fall out I'm afraid.",
       "why": "Начни с того, что боишься: *I'm afraid we'll…*"
      }
     ],
     "other": "Схема: I'm afraid we'll fall out.",
     "retry": {
      "ru": "Я переживаю, что брат всё расскажет родителям.",
      "words": [
       "I'm",
       "worried",
       "my",
       "brother",
       "will",
       "tell",
       "our",
       "parents",
       "everything"
      ],
      "extra": [
       "tells"
      ],
      "answer": "I'm worried my brother will tell our parents everything.",
      "why": "Страх: *I'm worried my brother will tell…*",
      "extraWhy": {
       "tells": "После will -s не ставят: will *tell*."
      },
      "wrong": [
       {
        "a": "I'm worried my brother will tell everything our parents.",
        "why": "Сначала кому, потом что: tell *our parents everything*."
       }
      ],
      "other": "Схема: I'm worried my brother will tell our parents everything."
     }
    }
   ]
  }
 ]
};
