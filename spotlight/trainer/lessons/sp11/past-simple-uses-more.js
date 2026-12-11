/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-simple-uses-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Simple",
 "title": "Past Simple: давно, повторялось, одно за другим",
 "memo": {
  "rule": "Past Simple рассказывает о прошлом по-разному: о том, что *закончилось* и с сегодняшним днём не связано; о том, что *повторялось*; и о действиях *одно за другим*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Закончилось, давно\n(человека, эпохи уже нет)",
     "Henry James *wrote* many novels.\nГенри Джеймс написал много романов."
    ],
    [
     "Повторялось\n{p:often, always, every summer}",
     "As a child, I *spent* {p:every summer} at my gran's.\nВ детстве я каждое лето проводил у бабушки."
    ],
    [
     "Одно за другим\n{p:and, then, after that}",
     "She *woke up*, *put* some clothes on {p:and} *ran* out of the house.\nОна проснулась, оделась и выбежала из дома."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He got up, has a shower and left.",
    "good": "He got up, had a shower and left.",
    "why": "В цепочке *все* глаголы в прошлом."
   },
   {
    "bad": "When I was little, I visit my gran every Sunday.",
    "good": "When I was little, I visited my gran every Sunday.",
    "why": "Повторялось, но в прошлом — тоже *Past Simple*."
   },
   {
    "bad": "Oscar Wilde writes many plays.",
    "good": "Oscar Wilde wrote many plays.",
    "why": "Писателя давно нет, дело закончено — *wrote*."
   }
  ],
  "remember": "Действия одно за другим: *все* глаголы в Past Simple — got up, had, left, даже если между ними только запятая или and.",
  "note": "Время можно и не называть, если оно понятно: Генри Джеймс жил давно — значит, wrote.",
  "examples": [
   {
    "en": "Oscar Wilde wrote The Importance of Being Earnest.",
    "ru": "Оскар Уайльд написал «Как важно быть серьёзным»."
   },
   {
    "en": "When we were kids, my brother and I often argued.",
    "ru": "В детстве мы с братом часто ссорились."
   },
   {
    "en": "Dad read the letter, smiled and gave it to Mum.",
    "ru": "Папа прочитал письмо, улыбнулся и отдал его маме."
   },
   {
    "en": "Every summer we stayed with our grandparents.",
    "ru": "Каждое лето мы жили у бабушки с дедушкой."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "О чём рассказывает?",
   "say": "Разложи предложения: что в них — дело прошлого, повторялось или шло одно за другим?",
   "hint": "Человека или эпохи уже нет — закончилось. often, every, always — повторялось. Несколько действий подряд через запятую и and — одно за другим.",
   "items": [
    {
     "cols": [
      "Закончилось, давно",
      "Повторялось",
      "Одно за другим"
     ],
     "why": "Закончилось: Oscar Wilde, my great-grandad. Повторялось: often, every summer. Одно за другим: opened, smiled, came in; said sorry, gave a hug.",
     "cards": [
      {
       "t": "Oscar Wilde wrote plays.",
       "c": 0,
       "why": "Писателя давно нет — дело закончено."
      },
      {
       "t": "My great-grandad built this house.",
       "c": 0,
       "why": "Прадедушка построил дом давно — дело закончено."
      },
      {
       "t": "As kids, we often argued.",
       "c": 1,
       "why": "*often* — повторялось."
      },
      {
       "t": "Every summer we stayed with Gran.",
       "c": 1,
       "why": "*every summer* — повторялось."
      },
      {
       "t": "He opened the door, smiled and came in.",
       "c": 2,
       "why": "Три действия подряд."
      },
      {
       "t": "I said sorry and gave her a hug.",
       "c": 2,
       "why": "Два действия подряд."
      }
     ],
     "retry": {
      "cols": [
       "Закончилось, давно",
       "Повторялось",
       "Одно за другим"
      ],
      "why": "Закончилось: Henry James, the Romans. Повторялось: always, every August. Одно за другим: packed, called; got up, had, left.",
      "cards": [
       {
        "t": "Henry James wrote many novels.",
        "c": 0,
        "why": "Писателя давно нет — дело закончено."
       },
       {
        "t": "The Romans built roads in Britain.",
        "c": 0,
        "why": "Римляне — далёкое прошлое, дело закончено."
       },
       {
        "t": "Dad always walked me to school.",
        "c": 1,
        "why": "*always* — повторялось."
       },
       {
        "t": "We went camping every August.",
        "c": 1,
        "why": "*every August* — повторялось."
       },
       {
        "t": "She packed her bags and called a taxi.",
        "c": 2,
        "why": "Два действия подряд."
       },
       {
        "t": "Tom got up, had a shower and left.",
        "c": 2,
        "why": "Три действия подряд."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Всё это — прошлое: давно закончилось, повторялось или шло одно за другим. Значит, Past Simple.",
   "items": [
    {
     "q": "Henry James ___ many novels.",
     "opts": [
      {
       "t": "wrote",
       "ok": true,
       "why": "Писателя давно нет, дело закончено: *wrote*."
      },
      {
       "t": "writes",
       "why": "Present Simple — о том, что есть сейчас. Генри Джеймс жил давно: *wrote*."
      },
      {
       "t": "is writing",
       "why": "Он не пишет прямо сейчас — его давно нет: *wrote*."
      }
     ],
     "retry": {
      "q": "Agatha Christie ___ more than sixty detective novels.",
      "opts": [
       {
        "t": "wrote",
        "ok": true,
        "why": "Писательницы давно нет, дело закончено: *wrote*."
       },
       {
        "t": "writes",
        "why": "Present Simple — о том, что есть сейчас. Агата Кристи жила давно: *wrote*."
       },
       {
        "t": "is writing",
        "why": "Она не пишет прямо сейчас — её давно нет: *wrote*."
       }
      ]
     }
    },
    {
     "q": "When we were children, my sister and I ___ every Saturday at our grandparents'.",
     "opts": [
      {
       "t": "spent",
       "ok": true,
       "why": "Повторялось в детстве — Past Simple: *spent*."
      },
      {
       "t": "spend",
       "why": "every Saturday — повторялось, но *в детстве*, в прошлом: *spent*."
      },
      {
       "t": "are spending",
       "why": "Речь не о сейчас, а о детстве: *spent*."
      }
     ],
     "retry": {
      "q": "When I was at primary school, Mum ___ me a sandwich every morning.",
      "opts": [
       {
        "t": "made",
        "ok": true,
        "why": "Повторялось в прошлом — Past Simple: *made*."
       },
       {
        "t": "makes",
        "why": "every morning — повторялось, но в прошлом: *made*."
       },
       {
        "t": "is making",
        "why": "Речь не о сейчас, а о начальной школе: *made*."
       }
      ]
     }
    },
    {
     "q": "Kate came home, ___ off her shoes and fell asleep on the sofa.",
     "opts": [
      {
       "t": "took",
       "ok": true,
       "why": "Цепочка действий в прошлом — все в Past Simple: *took*."
      },
      {
       "t": "takes",
       "why": "came … fell — прошлое. В цепочке все глаголы в Past Simple: *took*."
      },
      {
       "t": "take",
       "why": "В цепочке все глаголы в Past Simple: *took*."
      }
     ],
     "retry": {
      "q": "Dad read the letter, ___ and gave it to Mum.",
      "opts": [
       {
        "t": "smiled",
        "ok": true,
        "why": "Цепочка действий в прошлом — все в Past Simple: *smiled*."
       },
       {
        "t": "smiles",
        "why": "read … gave — прошлое. В цепочке все глаголы в Past Simple: *smiled*."
       },
       {
        "t": "smile",
        "why": "В цепочке все глаголы в Past Simple: *smiled*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Все глаголы — в Past Simple.",
   "items": [
    {
     "ru": "Он встал, оделся и вышел из дома.",
     "words": [
      "He",
      "got",
      "up",
      "got",
      "dressed",
      "and",
      "left",
      "the",
      "house"
     ],
     "answer": "He got up, got dressed and left the house.",
     "alt": [],
     "why": "Цепочка действий — все глаголы в Past Simple: *got up, got dressed, left*.",
     "extra": [
      "leaves"
     ],
     "extraWhy": {
      "leaves": "В цепочке все глаголы в прошлом: *left*, а не leaves."
     },
     "other": "He got up, got dressed and left the house.",
     "retry": {
      "ru": "Она собрала вещи, вызвала такси и уехала в аэропорт.",
      "words": [
       "She",
       "packed",
       "her",
       "bags",
       "called",
       "a",
       "taxi",
       "and",
       "went",
       "to",
       "the",
       "airport"
      ],
      "answer": "She packed her bags, called a taxi and went to the airport.",
      "alt": [],
      "why": "Цепочка действий — все глаголы в Past Simple.",
      "extra": [
       "calls"
      ],
      "extraWhy": {
       "calls": "В цепочке все глаголы в прошлом: *called*."
      },
      "other": "She packed her bags, called a taxi and went to the airport."
     }
    },
    {
     "ru": "В детстве я каждое лето проводил у бабушки.",
     "words": [
      "As",
      "a",
      "child",
      "I",
      "spent",
      "every",
      "summer",
      "at",
      "my",
      "gran's"
     ],
     "answer": "As a child, I spent every summer at my gran's.",
     "alt": [
      "I spent every summer at my gran's as a child."
     ],
     "why": "Повторялось в прошлом — *spent*.",
     "extra": [
      "spend"
     ],
     "extraWhy": {
      "spend": "Речь о детстве, о прошлом: *spent*."
     },
     "other": "As a child, I spent every summer at my gran's.",
     "retry": {
      "ru": "Моя прабабушка написала три книги.",
      "words": [
       "My",
       "great-grandmother",
       "wrote",
       "three",
       "books"
      ],
      "answer": "My great-grandmother wrote three books.",
      "alt": [],
      "why": "Прабабушки уже нет, дело закончено: *wrote*.",
      "extra": [
       "writes"
      ],
      "extraWhy": {
       "writes": "Дело давно закончено: *wrote*."
      },
      "other": "My great-grandmother wrote three books."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple.",
   "hint": "Правильный глагол — + ed, неправильный — форма из таблицы.",
   "items": [
    {
     "q": "My great-grandad ___ this house with his own hands. (build)",
     "answers": [
      "built"
     ],
     "why": "Дело давно закончено; build — неправильный: *built*.",
     "wrong": [
      {
       "a": [
        "builded"
       ],
       "why": "build — неправильный: *built*."
      },
      {
       "a": [
        "build",
        "builds"
       ],
       "why": "Прадедушка строил дом давно: *built*."
      }
     ],
     "other": "build → built.",
     "retry": {
      "q": "Oscar Wilde ___ The Importance of Being Earnest. (write)",
      "answers": [
       "wrote"
      ],
      "why": "Писателя давно нет; write — неправильный: *wrote*.",
      "wrong": [
       {
        "a": [
         "writed"
        ],
        "why": "write — неправильный: *wrote*."
       },
       {
        "a": [
         "write",
         "writes"
        ],
        "why": "Уайльд жил давно, дело закончено: *wrote*."
       }
      ],
      "other": "write → wrote."
     }
    },
    {
     "q": "As a child, I ___ to my grandparents' farm every summer. (go)",
     "answers": [
      "went"
     ],
     "why": "Повторялось в детстве; go — неправильный: *went*.",
     "wrong": [
      {
       "a": [
        "goed"
       ],
       "why": "go — неправильный: *went*."
      },
      {
       "a": [
        "go",
        "goes"
       ],
       "why": "every summer — повторялось, но в прошлом: *went*."
      }
     ],
     "other": "go → went.",
     "retry": {
      "q": "When my brother was little, he ___ his teddy bear everywhere. (take)",
      "answers": [
       "took"
      ],
      "why": "Повторялось в прошлом; take — неправильный: *took*.",
      "wrong": [
       {
        "a": [
         "taked"
        ],
        "why": "take — неправильный: *took*."
       },
       {
        "a": [
         "take",
         "takes"
        ],
        "why": "Это было, когда брат был маленьким: *took*."
       }
      ],
      "other": "take → took."
     }
    },
    {
     "q": "Mia read Jack's message, ___ and phoned him at once. (smile)",
     "answers": [
      "smiled"
     ],
     "why": "Цепочка действий: read, smiled, phoned — все в Past Simple.",
     "wrong": [
      {
       "a": [
        "smile",
        "smiles"
       ],
       "why": "В цепочке все глаголы в прошлом: *smiled*."
      }
     ],
     "other": "smile + d.",
     "retry": {
      "q": "Ben ran to the station, ___ on the train and found a seat. (jump)",
      "answers": [
       "jumped"
      ],
      "why": "Цепочка действий: ran, jumped, found — все в Past Simple.",
      "wrong": [
       {
        "a": [
         "jump",
         "jumps"
        ],
        "why": "В цепочке все глаголы в прошлом: *jumped*."
       }
      ],
      "other": "jump + ed."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Прошлое или сейчас?",
   "hint": "Past Simple — о прошлом. Слова now, always в настоящем — о том, что сейчас.",
   "items": [
    {
     "task": "Нажми на все глаголы в *Past Simple*.",
     "text": "Last Saturday I woke up late, jumped out of bed and ran to the bus stop. I missed the bus! Now I always set two alarms.",
     "ok": [
      3,
      6,
      11,
      17
     ],
     "notes": {
      "23": "*set* — здесь Present Simple: «теперь я всегда ставлю». Форма та же, что в прошлом, но речь о сейчас (now)."
     },
     "why": "Past Simple: woke, jumped, ran, missed — действия одно за другим. set — Present Simple (now).",
     "retry": {
      "task": "Нажми на все глаголы в *Past Simple*.",
      "text": "In my childhood, my grandad told me stories every night. He made them up himself. Now I tell them to my little sister.",
      "ok": [
       5,
       11
      ],
      "notes": {
       "17": "*tell* — Present Simple: теперь я рассказываю."
      },
      "why": "Past Simple: told, made — повторялось в прошлом. tell — настоящее."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Истории из прошлого",
   "hint": "Давно закончилось, повторялось в прошлом, действия одно за другим — всё это Past Simple.",
   "items": [
    {
     "names": [
      "Lily",
      "Joe"
     ],
     "scene": "Лили показывает Джо портрет своей прабабушки.",
     "lines": [
      {
       "who": 1,
       "t": "Is this your great-grandmother?"
      },
      {
       "who": 0,
       "t": "Yes. She ___ a famous singer in the 1950s.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Её давно нет, это прошлое: *was*."
        },
        {
         "t": "is",
         "why": "Речь о 1950-х — прошлое: *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "She ___ all over Europe.",
       "opts": [
        {
         "t": "travelled",
         "ok": true,
         "why": "Дело прошлое: *travelled*."
        },
        {
         "t": "travels",
         "why": "Её давно нет: *travelled*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did she have children?"
      },
      {
       "who": 0,
       "t": "Four! Every Sunday she ___ songs to them.",
       "opts": [
        {
         "t": "sang",
         "ok": true,
         "why": "Повторялось в прошлом — Past Simple: *sang*."
        },
        {
         "t": "sings",
         "why": "every Sunday — повторялось, но давно: *sang*."
        },
        {
         "t": "singed",
         "why": "sing — неправильный: *sang*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then she ___ them all a big cake.",
       "opts": [
        {
         "t": "baked",
         "ok": true,
         "why": "Действие за действием в прошлом: *baked*."
        },
        {
         "t": "bakes",
         "why": "Цепочка в прошлом — Past Simple: *baked*."
        }
       ]
      }
     ],
     "why": "was, travelled — давно закончилось; sang — повторялось; baked — следующее действие.",
     "retry": {
      "names": [
       "Harry",
       "Zoe"
      ],
      "scene": "Зоя объясняет Гарри, почему опоздала.",
      "lines": [
       {
        "who": 0,
        "t": "Why were you late this morning?"
       },
       {
        "who": 1,
        "t": "I ___ up late.",
        "opts": [
         {
          "t": "woke",
          "ok": true,
          "why": "Это было сегодня утром и закончилось: *woke*."
         },
         {
          "t": "wake",
          "why": "Речь о прошлом: *woke*."
         },
         {
          "t": "waked",
          "why": "wake — неправильный: *woke*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then I ___ for my keys for ten minutes!",
        "opts": [
         {
          "t": "looked",
          "ok": true,
          "why": "Следующее действие в цепочке: *looked*."
         },
         {
          "t": "look",
          "why": "Цепочка в прошлом — Past Simple: *looked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you find them?"
       },
       {
        "who": 1,
        "t": "Yes, in my pocket! So I ___ out and ran to school.",
        "opts": [
         {
          "t": "rushed",
          "ok": true,
          "why": "Действие за действием: *rushed* … ran."
         },
         {
          "t": "rush",
          "why": "Цепочка в прошлом — Past Simple: *rushed*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor you! When I was younger, I ___ late all the time too.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Повторялось в прошлом: *was*."
         },
         {
          "t": "am",
          "why": "When I was younger — прошлое: *was*."
         }
        ]
       }
      ],
      "why": "woke, looked, rushed — цепочка действий; was — повторялось в прошлом."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение целиком, начиная с данных слов.",
   "hint": "Все глаголы — в Past Simple, даже в цепочке через запятую и and.",
   "items": [
    {
     "src": "Every morning Tom gets up, has a shower and goes to school.",
     "task": "Начни с *Yesterday morning*",
     "answers": [
      "Yesterday morning Tom got up, had a shower and went to school."
     ],
     "why": "Цепочка в прошлом: *got up, had, went*.",
     "wrong": [
      {
       "a": [
        "Yesterday morning Tom got up, has a shower and goes to school.",
        "Yesterday morning Tom got up, had a shower and goes to school."
       ],
       "why": "В цепочке *все* глаголы в прошлом: got up, had, went."
      }
     ],
     "other": "Yesterday morning Tom got up, had a shower and went to school.",
     "retry": {
      "src": "Every evening Gran makes tea, sits by the fire and reads.",
      "task": "Начни с *Last night*",
      "answers": [
       "Last night Gran made tea, sat by the fire and read."
      ],
      "why": "Цепочка в прошлом: *made, sat, read* (read в прошлом пишется так же, читается [red]).",
      "wrong": [
       {
        "a": [
         "Last night Gran made tea, sits by the fire and reads.",
         "Last night Gran made tea, sat by the fire and reads."
        ],
        "why": "В цепочке *все* глаголы в прошлом: made, sat, read."
       }
      ],
      "other": "Last night Gran made tea, sat by the fire and read."
     }
    },
    {
     "src": "I often play chess with my grandad.",
     "task": "Начни с *When I was ten,*",
     "answers": [
      "When I was ten, I often played chess with my grandad."
     ],
     "why": "Повторялось в прошлом: *played*.",
     "wrong": [
      {
       "a": [
        "When I was ten, I often play chess with my grandad."
       ],
       "why": "Речь о прошлом: *played*."
      }
     ],
     "other": "When I was ten, I often played chess with my grandad.",
     "retry": {
      "src": "We go to the seaside every summer.",
      "task": "Начни с *When I was little,*",
      "answers": [
       "When I was little, we went to the seaside every summer."
      ],
      "why": "Повторялось в прошлом: go → *went*.",
      "wrong": [
       {
        "a": [
         "When I was little, we go to the seaside every summer."
        ],
        "why": "Речь о прошлом: *went*."
       },
       {
        "a": [
         "When I was little, we goed to the seaside every summer."
        ],
        "why": "go — неправильный: *went*."
       }
      ],
      "other": "When I was little, we went to the seaside every summer."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Прочитай каждое предложение: действия подряд, повторялось или давно закончилось?",
   "items": [
    {
     "q": "В четырёх предложениях действия идут *одно за другим*. В каком — нет?",
     "cards": [
      {
       "t": "She got up, dressed and left.",
       "why": "Три действия подряд."
      },
      {
       "t": "I opened the box and screamed.",
       "why": "Два действия подряд."
      },
      {
       "t": "He paid and walked out.",
       "why": "Два действия подряд."
      },
      {
       "t": "We often went fishing with Dad.",
       "ok": true,
       "why": "Лишнее: тут одно действие, которое *повторялось* (often)."
      },
      {
       "t": "Mum read the note and smiled.",
       "why": "Два действия подряд."
      }
     ],
     "why": "Везде цепочка действий, кроме We often went fishing — там повторялось.",
     "retry": {
      "q": "В четырёх предложениях речь о том, что *повторялось*. В каком — нет?",
      "cards": [
       {
        "t": "I often visited my aunt.",
        "why": "*often* — повторялось."
       },
       {
        "t": "Every summer we went to the sea.",
        "why": "*every summer* — повторялось."
       },
       {
        "t": "Grandad always told us jokes.",
        "why": "*always* — повторялось."
       },
       {
        "t": "Henry James wrote many novels.",
        "ok": true,
        "why": "Лишнее: тут дело, которое давно *закончилось*, — писателя уже нет."
       },
       {
        "t": "We played chess every Sunday.",
        "why": "*every Sunday* — повторялось."
       }
      ],
      "why": "Везде повторялось, кроме Henry James wrote many novels — там давно закончилось."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши его правильно.",
   "hint": "Ищи глагол не в Past Simple.",
   "items": [
    {
     "s": "Yesterday I got up, have breakfast and went out.",
     "bad": 4,
     "fix": [
      "had"
     ],
     "why": "В цепочке все глаголы в прошлом: *had*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "В цепочке все глаголы в прошлом: *had*."
      }
     ],
     "pick": {
      "7": "went — верно: go → went."
     },
     "retry": {
      "s": "She came home, opens the fridge and took out some milk.",
      "bad": 3,
      "fix": [
       "opened"
      ],
      "why": "В цепочке все глаголы в прошлом: *opened*.",
      "wrong": [
       {
        "a": [
         "open"
        ],
        "why": "В цепочке все глаголы в прошлом: *opened*."
       }
      ],
      "pick": {
       "7": "took — верно: take → took."
      }
     }
    },
    {
     "s": "When I was a child, I visit my aunt every summer.",
     "bad": 6,
     "fix": [
      "visited"
     ],
     "why": "Повторялось в детстве — Past Simple: *visited*.",
     "wrong": [
      {
       "a": [
        "visits"
       ],
       "why": "Речь о детстве: *visited*."
      }
     ],
     "pick": {
      "2": "was — верно."
     },
     "retry": {
      "s": "Charles Dickens writes many famous novels.",
      "bad": 2,
      "fix": [
       "wrote"
      ],
      "why": "Писателя давно нет, дело закончено: *wrote*.",
      "wrong": [
       {
        "a": [
         "writed"
        ],
        "why": "write — неправильный: *wrote*."
       }
      ],
      "pick": {
       "4": "famous — верно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "Давно закончилось, повторялось в прошлом, цепочка действий — все глаголы в Past Simple.",
   "items": [
    {
     "q": "Верно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Oscar Wilde wrote plays.",
       "ok": true,
       "why": "Дело давно закончено — wrote. Верно.",
       "brief": "Верно."
      },
      {
       "s": "When I was five, I go to bed at eight.",
       "ok": false,
       "why": "Речь о прошлом: *went*.",
       "brief": "Нужно: went."
      },
      {
       "s": "He packed, called a taxi and leaves.",
       "ok": false,
       "why": "В цепочке все глаголы в прошлом: *left*.",
       "brief": "Нужно: left."
      },
      {
       "s": "We often played in the garden as kids.",
       "ok": true,
       "why": "Повторялось в прошлом — played. Верно.",
       "brief": "Верно."
      },
      {
       "s": "She read the letter and cried.",
       "ok": true,
       "why": "Цепочка в прошлом. Верно.",
       "brief": "Верно."
      }
     ],
     "why": "go → went (детство), leaves → left (цепочка).",
     "retry": {
      "q": "Верно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Henry James writes many novels.",
        "ok": false,
        "why": "Писателя давно нет: *wrote*.",
        "brief": "Нужно: wrote."
       },
       {
        "s": "As a child, Dad walked to school every day.",
        "ok": true,
        "why": "Повторялось в прошлом — walked. Верно.",
        "brief": "Верно."
       },
       {
        "s": "I opened the door, saw Gran and hug her.",
        "ok": false,
        "why": "В цепочке все глаголы в прошлом: *hugged*.",
        "brief": "Нужно: hugged."
       },
       {
        "s": "Every summer we stayed by the sea.",
        "ok": true,
        "why": "Повторялось в прошлом. Верно.",
        "brief": "Верно."
       },
       {
        "s": "She woke up, put her clothes on and ran out.",
        "ok": true,
        "why": "Цепочка в прошлом: woke, put, ran. Верно.",
        "brief": "Верно."
       }
      ],
      "why": "writes → wrote (давно закончилось), hug → hugged (цепочка)."
     }
    }
   ]
  }
 ]
};
