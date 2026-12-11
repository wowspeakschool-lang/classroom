/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-simple-vs-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple vs Continuous: He usually walks, but this week he's cycling",
 "memo": {
  "rule": "Present Simple — то, что *всегда так* или *бывает регулярно*. Present Continuous — то, что *временно* или происходит *в эти дни*.",
  "table": {
   "head": [
    "",
    "Present Simple\nвсегда, обычно",
    "Present Continuous\nвременно, в эти дни"
   ],
   "rows": [
    [
     "Состояние",
     "Richard {b:speaks} Polish.\nРичард говорит по-польски.\n(умеет — всегда)",
     "Richard {o:is staying} in Warsaw this month.\nРичард в этом месяце живёт в Варшаве.\n(временно)"
    ],
    [
     "Действия",
     "Dad {b:drives} to work every day.\nПапа каждый день ездит на работу на машине.\n(регулярно)",
     "Dad {o:is working} really hard these days.\nПапа в эти дни много работает.\n(в эти дни)"
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "Present Simple",
     "Present Continuous"
    ],
    "rows": [
     [
      "{b:usually, always, often, every day, every summer, on Mondays}",
      "{o:these days, this week, this month, at the moment, at present}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tom lives with his aunt this month.",
    "good": "Tom is living with his aunt this month.",
    "why": "this month — временно: Continuous."
   },
   {
    "bad": "My cousin is speaking three languages.",
    "good": "My cousin speaks three languages.",
    "why": "Умеет всегда — Simple."
   },
   {
    "bad": "I am usually walking to school.",
    "good": "I usually walk to school.",
    "why": "usually — регулярно: Simple."
   }
  ],
  "remember": "Спроси себя: *всегда / регулярно* → {b:Present Simple}; *временно / в эти дни* → {o:Present Continuous}. Часто оба в одном предложении: Dad usually {b:drives}, but this week he{o:'s cycling}.",
  "examples": [
   {
    "en": "Richard speaks Polish.",
    "ru": "Ричард говорит по-польски. (всегда)"
   },
   {
    "en": "He's working really hard these days.",
    "ru": "В эти дни он очень много работает."
   },
   {
    "en": "We usually live in London, but this year we're living in Rome.",
    "ru": "Обычно мы живём в Лондоне, но в этом году живём в Риме."
   },
   {
    "en": "Kate often helps her mum, but today she's helping her friend.",
    "ru": "Кейт часто помогает маме, а сегодня помогает подруге."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Всегда или временно?",
   "hint": "Всегда / регулярно (usually, every day) — Present Simple. Временно / в эти дни (this week, these days) — Present Continuous.",
   "items": [
    {
     "q": "My uncle is a pilot. He ___ all over the world.",
     "opts": [
      {
       "t": "flies",
       "ok": true,
       "why": "Это его работа, всегда так — Present Simple: *flies*."
      },
      {
       "t": "is flying",
       "why": "Он пилот — это постоянно, а не временно. Нужен Present Simple: *flies*."
      },
      {
       "t": "fly",
       "why": "He — нужно окончание: fly → *flies*."
      }
     ],
     "retry": {
      "q": "My aunt is a teacher. She ___ maths at a big school.",
      "opts": [
       {
        "t": "teaches",
        "ok": true,
        "why": "Это её работа, всегда так — Present Simple: *teaches*."
       },
       {
        "t": "is teaching",
        "why": "Она учитель — это постоянно. Нужен Present Simple: *teaches*."
       },
       {
        "t": "teachs",
        "why": "После -ch окончание -es: *teaches*."
       }
      ]
     }
    },
    {
     "q": "Workers are repairing our house, so this month we ___ with my grandparents.",
     "opts": [
      {
       "t": "are living",
       "ok": true,
       "why": "this month — временно: *are living*."
      },
      {
       "t": "live",
       "why": "Мы живём у бабушки с дедушкой не всегда, а только в этом месяце: *are living*."
      },
      {
       "t": "are liveing",
       "why": "Немое -e выпадает: *living*."
      }
     ],
     "retry": {
      "q": "Mum's car is broken, so this week she ___ to work.",
      "opts": [
       {
        "t": "is walking",
        "ok": true,
        "why": "this week — временно: *is walking*."
       },
       {
        "t": "walks",
        "why": "Мама ходит пешком не всегда, а только на этой неделе: *is walking*."
       },
       {
        "t": "walking",
        "why": "Без is нельзя: *is walking*."
       }
      ]
     }
    },
    {
     "q": "Sam ___ to the gym every Saturday.",
     "opts": [
      {
       "t": "goes",
       "ok": true,
       "why": "every Saturday — регулярно: *goes*."
      },
      {
       "t": "is going",
       "why": "every Saturday — это регулярное действие, привычка: Present Simple *goes*."
      },
      {
       "t": "go",
       "why": "Sam = he: после -o окончание -es: *goes*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ a walk in the park every evening.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "every evening — регулярно: *take*."
       },
       {
        "t": "are taking",
        "why": "every evening — это привычка: Present Simple *take*."
       },
       {
        "t": "takes",
        "why": "My grandparents — они (they), без -s: *take*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по смыслу",
   "say": "Это постоянно / регулярно — или временно / в эти дни?",
   "hint": "Смотри на слова-подсказки: usually, every day — регулярно; this week, these days — временно.",
   "items": [
    {
     "cols": [
      "постоянно, регулярно",
      "временно, в эти дни"
     ],
     "cards": [
      {
       "t": "Emma speaks French and German.",
       "c": 0,
       "why": "Умеет — это постоянно: Present Simple."
      },
      {
       "t": "We have English on Mondays.",
       "c": 0,
       "why": "on Mondays — каждый понедельник: регулярно."
      },
      {
       "t": "My dad works in a bank.",
       "c": 0,
       "why": "Его работа — постоянно."
      },
      {
       "t": "Jack is staying at a hotel this week.",
       "c": 1,
       "why": "this week — временно."
      },
      {
       "t": "I'm reading a lot of books these days.",
       "c": 1,
       "why": "these days — в последнее время."
      },
      {
       "t": "Ann is working in a café this summer.",
       "c": 1,
       "why": "this summer — временно, только летом."
      }
     ],
     "why": "Постоянное и регулярное — Present Simple; временное и «в эти дни» — Present Continuous.",
     "retry": {
      "cols": [
       "постоянно, регулярно",
       "временно, в эти дни"
      ],
      "cards": [
       {
        "t": "My grandma lives in a village.",
        "c": 0,
        "why": "Живёт там всегда — постоянно."
       },
       {
        "t": "Tom plays the guitar every evening.",
        "c": 0,
        "why": "every evening — регулярно."
       },
       {
        "t": "Cats sleep a lot.",
        "c": 0,
        "why": "Так всегда — факт."
       },
       {
        "t": "My brother is sleeping on the sofa this week.",
        "c": 1,
        "why": "this week — временно."
       },
       {
        "t": "We're eating a lot of fruit these days.",
        "c": 1,
        "why": "these days — в последнее время."
       },
       {
        "t": "Dad is driving Mum's car this month.",
        "c": 1,
        "why": "this month — временно."
       }
      ],
      "why": "Постоянное и регулярное — Present Simple; временное и «в эти дни» — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как дела в школе?",
   "hint": "Обычно, каждый день — Present Simple. В эти дни, на этой неделе — Present Continuous.",
   "items": [
    {
     "names": [
      "Amy",
      "Daniel"
     ],
     "scene": "Эми встретила одноклассника Дэниела в парке.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Daniel! You look tired."
      },
      {
       "who": 1,
       "t": "I am! I ___ for a big exam these days.",
       "opts": [
        {
         "t": "am studying",
         "ok": true,
         "why": "these days — в эти дни: *am studying*."
        },
        {
         "t": "study",
         "why": "these days — процесс в последнее время: *am studying*."
        },
        {
         "t": "studies",
         "why": "С I — без -s. И нужно Continuous: *am studying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Do you still go swimming after school?"
      },
      {
       "who": 1,
       "t": "Yes, I usually ___ on Tuesdays and Thursdays. But not this month.",
       "opts": [
        {
         "t": "swim",
         "ok": true,
         "why": "usually — регулярно: *swim*."
        },
        {
         "t": "am swimming",
         "why": "usually, on Tuesdays and Thursdays — привычка: *swim*."
        },
        {
         "t": "swims",
         "why": "С I — без -s: *swim*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your sister? She ___ Spanish, doesn't she?",
       "opts": [
        {
         "t": "speaks",
         "ok": true,
         "why": "Умеет говорить — это постоянно: *speaks*."
        },
        {
         "t": "is speaking",
         "why": "Умение говорить на языке — постоянное: *speaks*."
        },
        {
         "t": "speak",
         "why": "She — нужно окончание: *speaks*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and right now she ___ in Spain for the summer!",
       "opts": [
        {
         "t": "is working",
         "ok": true,
         "why": "for the summer — временно: *is working*."
        },
        {
         "t": "works",
         "why": "Она в Испании только на лето — временно: *is working*."
        },
        {
         "t": "working",
         "why": "Без is нельзя: *is working*."
        }
       ]
      }
     ],
     "why": "Постоянное и регулярное — Present Simple; в эти дни и временно — Present Continuous.",
     "retry": {
      "names": [
       "Leo",
       "Grace"
      ],
      "scene": "Лео и Грейс болтают в школьном коридоре.",
      "lines": [
       {
        "who": 0,
        "t": "Grace, why are you taking the bus? You always cycle to school."
       },
       {
        "who": 1,
        "t": "My bike is broken, so this week I ___ the bus.",
        "opts": [
         {
          "t": "am taking",
          "ok": true,
          "why": "this week — временно: *am taking*."
         },
         {
          "t": "take",
          "why": "this week — временно: *am taking*."
         },
         {
          "t": "am takeing",
          "why": "Немое -e выпадает: *taking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Is your brother still in Canada?"
       },
       {
        "who": 1,
        "t": "Yes, he ___ at a university there this year.",
        "opts": [
         {
          "t": "is studying",
          "ok": true,
          "why": "this year — временно: *is studying*."
         },
         {
          "t": "studies",
          "why": "Он в Канаде только в этом году — временно: *is studying*."
         },
         {
          "t": "is studing",
          "why": "y перед -ing сохраняется: *studying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Does he like the food there?"
       },
       {
        "who": 1,
        "t": "Not really! But he ___ us every Sunday to tell us about it.",
        "opts": [
         {
          "t": "calls",
          "ok": true,
          "why": "every Sunday — регулярно: *calls*."
         },
         {
          "t": "is calling",
          "why": "every Sunday — регулярное действие: Present Simple *calls*."
         },
         {
          "t": "call",
          "why": "He — нужно окончание: *calls*."
         }
        ]
       }
      ],
      "why": "Временное — Present Continuous; постоянное и регулярное — Present Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple или Present Continuous.",
   "hint": "Ищи подсказки: usually, every… — Present Simple; this week, these days, at the moment — Present Continuous.",
   "items": [
    {
     "q": "Richard ___ (speak) Polish because his mother is from Poland.",
     "answers": [
      "speaks"
     ],
     "why": "Умеет — постоянно: *speaks*.",
     "wrong": [
      {
       "a": [
        "is speaking"
       ],
       "why": "Знание языка — постоянное: *speaks*."
      },
      {
       "a": [
        "speak"
       ],
       "why": "Richard = he: *speaks*."
      }
     ],
     "other": "Постоянно / регулярно — Present Simple; временно / в эти дни — am/is/are + V-ing.",
     "retry": {
      "q": "My best friend ___ (speak) Spanish because her dad is from Madrid.",
      "answers": [
       "speaks"
      ],
      "why": "Умеет — постоянно: *speaks*.",
      "wrong": [
       {
        "a": [
         "is speaking"
        ],
        "why": "Знание языка — постоянное: *speaks*."
       },
       {
        "a": [
         "speak"
        ],
        "why": "My best friend = she: *speaks*."
       }
      ],
      "other": "Постоянно / регулярно — Present Simple; временно / в эти дни — am/is/are + V-ing."
     }
    },
    {
     "q": "Richard ___ (work) really hard these days.",
     "answers": [
      "is working"
     ],
     "why": "these days — в эти дни: *is working*.",
     "wrong": [
      {
       "a": [
        "works"
       ],
       "why": "these days — процесс в последнее время: *is working*."
      },
      {
       "a": [
        "working"
       ],
       "why": "Не хватает is: *is working*."
      }
     ],
     "other": "Постоянно / регулярно — Present Simple; временно / в эти дни — am/is/are + V-ing.",
     "retry": {
      "q": "My sister ___ (revise) for her exams these days.",
      "answers": [
       "is revising"
      ],
      "why": "these days — в эти дни: *is revising* (e выпадает).",
      "wrong": [
       {
        "a": [
         "revises"
        ],
        "why": "these days — процесс в последнее время: *is revising*."
       },
       {
        "a": [
         "is reviseing"
        ],
        "why": "Немое -e выпадает: *revising*."
       },
       {
        "a": [
         "revising"
        ],
        "why": "Не хватает is: *is revising*."
       }
      ],
      "other": "Постоянно / регулярно — Present Simple; временно / в эти дни — am/is/are + V-ing."
     }
    },
    {
     "q": "We usually ___ (spend) our holidays at the seaside, but this year we're staying at home.",
     "answers": [
      "spend"
     ],
     "why": "usually — регулярно: *spend*.",
     "wrong": [
      {
       "a": [
        "are spending"
       ],
       "why": "usually — регулярно: Present Simple *spend*. Continuous — во второй части (this year)."
      },
      {
       "a": [
        "spends"
       ],
       "why": "We — без -s: *spend*."
      }
     ],
     "other": "Постоянно / регулярно — Present Simple; временно / в эти дни — am/is/are + V-ing.",
     "retry": {
      "q": "Mum usually ___ (cook) dinner, but this week Dad is cooking.",
      "answers": [
       "cooks"
      ],
      "why": "usually — регулярно: *cooks*.",
      "wrong": [
       {
        "a": [
         "is cooking"
        ],
        "why": "usually — регулярно: *cooks*. Continuous — во второй части (this week)."
       },
       {
        "a": [
         "cook"
        ],
        "why": "Mum = she: *cooks*."
       }
      ],
      "other": "Постоянно / регулярно — Present Simple; временно / в эти дни — am/is/are + V-ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что временно?",
   "hint": "Временно — то, что скоро изменится: this month, these days, while… Постоянно — работа, где живёт, что умеет.",
   "items": [
    {
     "task": "Нажми на глаголы, которые описывают временную ситуацию.",
     "text": "My cousin Max lives in Manchester and works as a cook. He speaks three languages. This month he is working in a hotel in Spain, and he is learning to cook Spanish dishes. He is staying with friends there.",
     "ok": [
      19,
      28,
      35
     ],
     "notes": {
      "3": "lives — Present Simple: живёт там постоянно.",
      "7": "works — Present Simple: его постоянная работа.",
      "12": "speaks — умеет всегда, постоянно."
     },
     "why": "Временно, только в этом месяце: *working*, *learning*, *staying*. lives, works, speaks — постоянно, Present Simple.",
     "retry": {
      "task": "Нажми на глаголы, которые описывают временную ситуацию.",
      "text": "Lucy's family lives in a big house near the sea. Her dad teaches history. These days they are repairing the roof, so they are sleeping in the living room, and Lucy is doing her homework in the kitchen.",
      "ok": [
       18,
       24,
       32
      ],
      "notes": {
       "2": "lives — Present Simple: живут там постоянно.",
       "12": "teaches — Present Simple: его постоянная работа."
      },
      "why": "Временно, пока чинят крышу: *repairing*, *sleeping*, *doing*. lives, teaches — постоянно, Present Simple."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Обычно — но сейчас…",
   "say": "Соедини начало и конец.",
   "hint": "Первая часть — как обычно (Present Simple), вторая — что сейчас по-другому (Present Continuous). Смотри на he / she / we.",
   "items": [
    {
     "pairs": [
      {
       "l": "Dad usually drives to work,",
       "r": "but this week he's cycling.",
       "why": "Обычно — машина, временно — велосипед."
      },
      {
       "l": "My sister usually wears jeans,",
       "r": "but today she's wearing a dress.",
       "why": "she — сестра: обычно джинсы, сегодня платье."
      },
      {
       "l": "We normally live in London,",
       "r": "but this year we're living in Paris.",
       "why": "we — обычно Лондон, в этом году Париж."
      },
      {
       "l": "I usually go to bed at ten,",
       "r": "but these days I'm staying up late.",
       "why": "I — обычно в десять, в эти дни поздно."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mum usually works in the office,",
        "r": "but this month she's working from home.",
        "why": "she — мама: обычно в офисе, в этом месяце дома."
       },
       {
        "l": "My brother usually plays football,",
        "r": "but this week he's playing basketball.",
        "why": "he — брат: обычно футбол, на этой неделе баскетбол."
       },
       {
        "l": "We usually have lunch at school,",
        "r": "but today we're having a picnic.",
        "why": "we — обычно в школе, сегодня пикник."
       },
       {
        "l": "I usually read comics,",
        "r": "but at the moment I'm reading a novel.",
        "why": "I — обычно комиксы, сейчас роман."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Что изменилось?",
   "say": "Скажи, что происходит по-другому. Сокращения (she's, he's) тоже засчитаем.",
   "hint": "Временная ситуация — am/is/are + V-ing + this week / this month.",
   "items": [
    {
     "src": "Kate usually walks to school. (this week — cycle)",
     "task": "Начни так: This week Kate …",
     "answers": [
      "This week Kate is cycling to school.",
      "This week Kate's cycling to school."
     ],
     "why": "Временно, на этой неделе: *Kate is cycling*.",
     "wrong": [
      {
       "a": [
        "This week Kate cycles to school."
       ],
       "why": "this week — временно: *is cycling*."
      },
      {
       "a": [
        "This week Kate is cycleing to school."
       ],
       "why": "Немое -e выпадает: *cycling*."
      }
     ],
     "other": "This week + Kate + is cycling + to school.",
     "retry": {
      "src": "Ben usually sits next to Tom. (this week — sit next to Jack)",
      "task": "Начни так: This week Ben …",
      "answers": [
       "This week Ben is sitting next to Jack.",
       "This week Ben's sitting next to Jack."
      ],
      "why": "Временно, на этой неделе: *Ben is sitting* (t удваивается).",
      "wrong": [
       {
        "a": [
         "This week Ben sits next to Jack."
        ],
        "why": "this week — временно: *is sitting*."
       },
       {
        "a": [
         "This week Ben is siting next to Jack."
        ],
        "why": "sit: t удваивается — *sitting*."
       }
      ],
      "other": "This week + Ben + is sitting + next to Jack."
     }
    },
    {
     "src": "My parents usually work in London. (this month — work in Paris)",
     "task": "Начни так: This month my parents …",
     "answers": [
      "This month my parents are working in Paris."
     ],
     "why": "Временно, в этом месяце: *are working*.",
     "wrong": [
      {
       "a": [
        "This month my parents work in Paris."
       ],
       "why": "this month — временно: *are working*."
      },
      {
       "a": [
        "This month my parents is working in Paris."
       ],
       "why": "my parents — они: *are working*."
      }
     ],
     "other": "This month + my parents + are working + in Paris.",
     "retry": {
      "src": "Grandma usually stays at home in winter. (this winter — stay with us)",
      "task": "Начни так: This winter Grandma …",
      "answers": [
       "This winter Grandma is staying with us.",
       "This winter Grandma's staying with us."
      ],
      "why": "Временно, этой зимой: *is staying*.",
      "wrong": [
       {
        "a": [
         "This winter Grandma stays with us."
        ],
        "why": "this winter — временно: *is staying*."
       },
       {
        "a": [
         "This winter Grandma staying with us."
        ],
        "why": "Не хватает is: *is staying*."
       }
      ],
      "other": "This winter + Grandma + is staying + with us."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "Постоянно / регулярно — Present Simple; временно / в эти дни — Present Continuous.",
   "items": [
    {
     "s": "Tom lives with his aunt this month because his parents are abroad.",
     "bad": 1,
     "fix": [
      "is living",
      "'s living"
     ],
     "why": "this month — временно: *is living*.",
     "wrong": [
      {
       "a": [
        "living",
        "is liveing"
       ],
       "why": "Нужно *is living* (e выпадает)."
      }
     ],
     "pick": {
      "10": "*are* — верно: his parents are abroad."
     },
     "retry": {
      "s": "Jane works in a shop this summer to earn some money.",
      "bad": 1,
      "fix": [
       "is working",
       "'s working"
      ],
      "why": "this summer — временно: *is working*.",
      "wrong": [
       {
        "a": [
         "working",
         "are working"
        ],
        "why": "Jane = she: *is working*."
       }
      ],
      "pick": {
       "8": "*to earn* — верно: «чтобы заработать»."
      }
     }
    },
    {
     "s": "I go to the gym a lot these days.",
     "bad": 1,
     "fix": [
      "am going",
      "'m going"
     ],
     "why": "these days — в последнее время: *am going*.",
     "wrong": [
      {
       "a": [
        "going",
        "is going",
        "are going"
       ],
       "why": "С I — *am going*."
      }
     ],
     "pick": {
      "8": "*these days* — подсказка: «в эти дни»."
     },
     "retry": {
      "s": "We eat a lot of fruit these days.",
      "bad": 1,
      "fix": [
       "are eating",
       "'re eating"
      ],
      "why": "these days — в последнее время: *are eating*.",
      "wrong": [
       {
        "a": [
         "eating",
         "is eating",
         "am eating"
        ],
        "why": "We — *are eating*."
       }
      ],
      "pick": {
       "7": "*these days* — подсказка: «в эти дни»."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Постоянно / регулярно — Present Simple; временно / в эти дни — Present Continuous.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "rows": [
      {
       "s": "My cousin is speaking three languages.",
       "ok": false,
       "why": "Умеет — постоянно: *My cousin speaks three languages.*",
       "brief": "Нужно speaks."
      },
      {
       "s": "We usually go to the seaside in summer.",
       "ok": true,
       "why": "usually — регулярно: Present Simple. Верно.",
       "brief": "Верно: usually — Simple."
      },
      {
       "s": "Ann is staying with her grandma this week.",
       "ok": true,
       "why": "this week — временно: Continuous. Верно.",
       "brief": "Верно: this week — Continuous."
      },
      {
       "s": "I learn to drive these days.",
       "ok": false,
       "why": "these days — в эти дни: *I am learning to drive these days.*",
       "brief": "Нужно am learning."
      },
      {
       "s": "My dad works in a hospital.",
       "ok": true,
       "why": "Его работа — постоянно: Present Simple. Верно.",
       "brief": "Верно: постоянная работа."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Постоянное и регулярное — Present Simple; временное и «в эти дни» — Present Continuous.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "rows": [
       {
        "s": "Dad is going to the gym every Friday.",
        "ok": false,
        "why": "every Friday — регулярно: *Dad goes to the gym every Friday.*",
        "brief": "Нужно goes."
       },
       {
        "s": "My aunt lives in Scotland.",
        "ok": true,
        "why": "Живёт там постоянно — Present Simple. Верно.",
        "brief": "Верно: постоянно."
       },
       {
        "s": "We're using my uncle's car this month.",
        "ok": true,
        "why": "this month — временно: Continuous. Верно.",
        "brief": "Верно: this month — Continuous."
       },
       {
        "s": "My brother trains very hard these days.",
        "ok": false,
        "why": "these days — в эти дни: *My brother is training very hard these days.*",
        "brief": "Нужно is training."
       },
       {
        "s": "Lucy plays the violin very well.",
        "ok": true,
        "why": "Умеет — постоянно: Present Simple. Верно.",
        "brief": "Верно: умение — Simple."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Постоянное и регулярное — Present Simple; временное и «в эти дни» — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Что из этого навсегда (или регулярно), а что — временно?",
   "items": [
    {
     "q": "Четыре предложения описывают временную ситуацию. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "Tom is staying at a hotel this week.",
       "why": "Подходит: this week — временно."
      },
      {
       "t": "I'm reading a great book these days.",
       "why": "Подходит: these days — в эти дни."
      },
      {
       "t": "Mum is working from home this month.",
       "why": "Подходит: this month — временно."
      },
      {
       "t": "My uncle lives in Canada.",
       "why": "Лишнее: живёт там постоянно — Present Simple.",
       "ok": true
      },
      {
       "t": "We're using Grandpa's car while ours is at the garage.",
       "why": "Подходит: пока наша машина в ремонте — временно."
      }
     ],
     "why": "Временное — Present Continuous; постоянное — Present Simple.",
     "retry": {
      "q": "Четыре предложения описывают временную ситуацию. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "Sam is helping in his dad's shop this summer.",
        "why": "Подходит: this summer — временно."
       },
       {
        "t": "My sister is learning to cook these days.",
        "why": "Подходит: these days — в эти дни."
       },
       {
        "t": "We're sleeping in the living room this week.",
        "why": "Подходит: this week — временно."
       },
       {
        "t": "My grandma speaks Italian.",
        "why": "Лишнее: умеет — постоянно, Present Simple.",
        "ok": true
       },
       {
        "t": "Dad is taking the bus while his car is broken.",
        "why": "Подходит: пока машина сломана — временно."
       }
      ],
      "why": "Временное — Present Continuous; постоянное — Present Simple."
     }
    }
   ]
  }
 ]
};
