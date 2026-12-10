/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-a-few-a-little",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "a few/a little",
 "title": "a few и a little: несколько, немного",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "*a few* и *a little* — «несколько, немного». Можно посчитать (мн. ч.) — {o:a few}. Нельзя посчитать — {b:a little}.",
  "table": {
   "head": [
    "",
    "{o:a few}",
    "{b:a little}"
   ],
   "rows": [
    [
     "Значит",
     "несколько",
     "немного"
    ],
    [
     "С чем",
     "можно посчитать,\nмн. ч.:\nmatche{o:s}, day{o:s}, people",
     "нельзя посчитать:\nwater, time, money, advice"
    ],
    [
     "Пример",
     "Take {o:a few} matches.\nВозьми несколько спичек.",
     "We need {b:a little} water.\nНам нужно немного воды."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "a few water",
    "good": "a little water",
    "why": "water не посчитать — *a little*."
   },
   {
    "bad": "a little plasters",
    "good": "a few plasters",
    "why": "plasters можно посчитать — *a few*."
   },
   {
    "bad": "a few question",
    "good": "a few questions",
    "why": "После *a few* — мн. ч.: question*s*."
   }
  ],
  "remember": "Можно сказать «один, два, три…»? Тогда {o:a few} + мн. ч. Нельзя — {b:a little}.",
  "note": "Не посчитать (в английском): advice, information, help, money, food, time — с ними *a little*. people, children — мн. ч.: *a few* people.",
  "examples": [
   {
    "en": "Put a few plasters in your first-aid kit.",
    "ru": "Положи несколько пластырей в аптечку."
   },
   {
    "en": "Can I have a little water, please?",
    "ru": "Можно мне немного воды?"
   },
   {
    "en": "We stayed in the mountains for a few days.",
    "ru": "Мы провели в горах несколько дней."
   },
   {
    "en": "My dad gave me a little advice about camping.",
    "ru": "Папа дал мне небольшой совет о походе."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "a few или a little?",
   "hint": "Можно посчитать (мн. ч.) — *a few*. Нельзя посчитать — *a little*.",
   "items": [
    {
     "q": "We need ___ matches to light a fire.",
     "opts": [
      {
       "t": "a few",
       "ok": true,
       "why": "matches можно посчитать (мн. ч.): *a few matches*."
      },
      {
       "t": "a little",
       "why": "a little — с тем, что нельзя посчитать. matches можно посчитать: *a few matches*."
      }
     ],
     "retry": {
      "q": "Put ___ plasters in your first-aid kit.",
      "opts": [
       {
        "t": "a few",
        "ok": true,
        "why": "plasters можно посчитать (мн. ч.): *a few plasters*."
       },
       {
        "t": "a little",
        "why": "a little — с тем, что нельзя посчитать. plasters можно посчитать: *a few plasters*."
       }
      ]
     }
    },
    {
     "q": "Can I have ___ water, please? I'm so thirsty.",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "water не посчитать: *a little water*."
      },
      {
       "t": "a few",
       "why": "a few — с тем, что можно посчитать. water не посчитать: *a little water*."
      }
     ],
     "retry": {
      "q": "Let's take ___ food for the journey.",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "food не посчитать: *a little food*."
       },
       {
        "t": "a few",
        "why": "a few — с тем, что можно посчитать. food не посчитать: *a little food*."
       }
      ]
     }
    },
    {
     "q": "Could you give me ___ advice about the trip?",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "advice в английском не посчитать: *a little advice*."
      },
      {
       "t": "a few",
       "why": "По-русски «советы» можно посчитать, а advice в английском — нет: *a little advice*."
      }
     ],
     "retry": {
      "q": "We found ___ information about the island online.",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "information в английском не посчитать: *a little information*."
       },
       {
        "t": "a few",
        "why": "information в английском не посчитать (без -s): *a little information*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Что нужно перед каждым словом?",
   "hint": "Можно посчитать (мн. ч.) — *a few*. Нельзя посчитать (water, time, advice) — *a little*.",
   "items": [
    {
     "cols": [
      "a few",
      "a little"
     ],
     "why": "a few — с тем, что можно посчитать (мн. ч.); a little — с тем, что нельзя посчитать.",
     "cards": [
      {
       "t": "… matches",
       "c": 0,
       "why": "matches можно посчитать (мн. ч.): *a few matches*."
      },
      {
       "t": "… batteries",
       "c": 0,
       "why": "batteries можно посчитать (мн. ч.): *a few batteries*."
      },
      {
       "t": "… people",
       "c": 0,
       "why": "people — «люди», это мн. ч.: *a few people*."
      },
      {
       "t": "… minutes",
       "c": 0,
       "why": "minutes можно посчитать (мн. ч.): *a few minutes*."
      },
      {
       "t": "… water",
       "c": 1,
       "why": "water не посчитать: *a little water*."
      },
      {
       "t": "… time",
       "c": 1,
       "why": "time не посчитать: *a little time*."
      },
      {
       "t": "… advice",
       "c": 1,
       "why": "advice в английском не посчитать: *a little advice*."
      },
      {
       "t": "… money",
       "c": 1,
       "why": "money — «деньги» вообще, не посчитать: *a little money*."
      }
     ],
     "retry": {
      "cols": [
       "a few",
       "a little"
      ],
      "why": "a few — с тем, что можно посчитать (мн. ч.); a little — с тем, что нельзя посчитать.",
      "cards": [
       {
        "t": "… plasters",
        "c": 0,
        "why": "plasters можно посчитать (мн. ч.): *a few plasters*."
       },
       {
        "t": "… questions",
        "c": 0,
        "why": "questions можно посчитать (мн. ч.): *a few questions*."
       },
       {
        "t": "… children",
        "c": 0,
        "why": "children — мн. ч. от child: *a few children*."
       },
       {
        "t": "… hours",
        "c": 0,
        "why": "hours можно посчитать (мн. ч.): *a few hours*."
       },
       {
        "t": "… sugar",
        "c": 1,
        "why": "sugar не посчитать: *a little sugar*."
       },
       {
        "t": "… information",
        "c": 1,
        "why": "information в английском не посчитать: *a little information*."
       },
       {
        "t": "… help",
        "c": 1,
        "why": "help не посчитать: *a little help*."
       },
       {
        "t": "… food",
        "c": 1,
        "why": "food не посчитать: *a little food*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a few или a little",
   "say": "Впиши два слова.",
   "hint": "Можно посчитать (мн. ч.) — *a few*. Нельзя посчитать — *a little*.",
   "items": [
    {
     "q": "There are ___ biscuits left in the box.",
     "answers": [
      "a few"
     ],
     "why": "biscuits можно посчитать (мн. ч.): *a few biscuits*.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "a little — с тем, что нельзя посчитать. biscuits можно посчитать: *a few biscuits*."
      },
      {
       "a": [
        "few"
       ],
       "why": "Нужно два слова: *a few* — «несколько»."
      }
     ],
     "other": "biscuits можно посчитать — нужно a few.",
     "retry": {
      "q": "I've got ___ questions about the trip.",
      "answers": [
       "a few"
      ],
      "why": "questions можно посчитать (мн. ч.): *a few questions*.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "a little — с тем, что нельзя посчитать. questions можно посчитать: *a few questions*."
       },
       {
        "a": [
         "few"
        ],
        "why": "Нужно два слова: *a few* — «несколько»."
       }
      ],
      "other": "questions можно посчитать — нужно a few."
     }
    },
    {
     "q": "Add ___ salt to the soup.",
     "answers": [
      "a little"
     ],
     "why": "salt не посчитать: *a little salt*.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "a few — с тем, что можно посчитать. salt не посчитать: *a little salt*."
      },
      {
       "a": [
        "little"
       ],
       "why": "Нужно два слова: *a little* — «немного»."
      }
     ],
     "other": "salt не посчитать — нужно a little.",
     "retry": {
      "q": "Put ___ sugar in my tea, please.",
      "answers": [
       "a little"
      ],
      "why": "sugar не посчитать: *a little sugar*.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "a few — с тем, что можно посчитать. sugar не посчитать: *a little sugar*."
       },
       {
        "a": [
         "little"
        ],
        "why": "Нужно два слова: *a little* — «немного»."
       }
      ],
      "other": "sugar не посчитать — нужно a little."
     }
    },
    {
     "q": "We waited for ___ hours, and then the rescue team arrived.",
     "answers": [
      "a few"
     ],
     "why": "hours можно посчитать (мн. ч.): *a few hours*.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "a little — с тем, что нельзя посчитать. hours можно посчитать: *a few hours*."
      },
      {
       "a": [
        "few"
       ],
       "why": "Нужно два слова: *a few* — «несколько»."
      }
     ],
     "other": "hours можно посчитать — нужно a few.",
     "retry": {
      "q": "She stayed at the camp for ___ weeks.",
      "answers": [
       "a few"
      ],
      "why": "weeks можно посчитать (мн. ч.): *a few weeks*.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "a little — с тем, что нельзя посчитать. weeks можно посчитать: *a few weeks*."
       },
       {
        "a": [
         "few"
        ],
        "why": "Нужно два слова: *a few* — «несколько»."
       }
      ],
      "other": "weeks можно посчитать — нужно a few."
     }
    },
    {
     "q": "I need ___ help with my rucksack. It's so heavy!",
     "answers": [
      "a little"
     ],
     "why": "help не посчитать: *a little help*.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "a few — с тем, что можно посчитать. help не посчитать: *a little help*."
      },
      {
       "a": [
        "little"
       ],
       "why": "Нужно два слова: *a little* — «немного»."
      }
     ],
     "other": "help не посчитать — нужно a little.",
     "retry": {
      "q": "We've got ___ time before the bus leaves.",
      "answers": [
       "a little"
      ],
      "why": "time не посчитать: *a little time*.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "a few — с тем, что можно посчитать. time не посчитать: *a little time*."
       },
       {
        "a": [
         "little"
        ],
        "why": "Нужно два слова: *a little* — «немного»."
       }
      ],
      "other": "time не посчитать — нужно a little."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Набор для выживания",
   "say": "Выбери a few или a little в каждой реплике.",
   "hint": "Можно посчитать (мн. ч.) — *a few*. Нельзя посчитать — *a little*.",
   "items": [
    {
     "names": [
      "Dan",
      "Emma"
     ],
     "scene": "Дэн и Эмма собирают набор для выживания перед походом.",
     "lines": [
      {
       "who": 0,
       "t": "Have we got everything? I've packed ___ matches.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "matches можно посчитать (мн. ч.): *a few matches*."
        },
        {
         "t": "a little",
         "why": "a little — с тем, что нельзя посчитать. matches можно посчитать: *a few matches*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good. Let's take ___ chocolate too. It gives you energy.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "chocolate не посчитать: *a little chocolate*."
        },
        {
         "t": "a few",
         "why": "a few — с тем, что можно посчитать. chocolate не посчитать: *a little chocolate*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And ___ plasters, in case we cut ourselves.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "plasters можно посчитать (мн. ч.): *a few plasters*."
        },
        {
         "t": "a little",
         "why": "a little — с тем, что нельзя посчитать. plasters можно посчитать: *a few plasters*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. And ___ money for the bus home.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "money не посчитать: *a little money*."
        },
        {
         "t": "a few",
         "why": "a few — с тем, что можно посчитать. money не посчитать: *a little money*."
        }
       ]
      }
     ],
     "why": "a few matches, a few plasters — можно посчитать; a little chocolate, a little money — нельзя посчитать.",
     "retry": {
      "names": [
       "Leo",
       "Mia"
      ],
      "scene": "Лео и Мия готовят ужин в лагере.",
      "lines": [
       {
        "who": 0,
        "t": "The soup needs ___ salt.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "salt не посчитать: *a little salt*."
         },
         {
          "t": "a few",
          "why": "a few — с тем, что можно посчитать. salt не посчитать: *a little salt*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Shall I cut ___ potatoes?",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "potatoes можно посчитать (мн. ч.): *a few potatoes*."
         },
         {
          "t": "a little",
          "why": "a little — с тем, что нельзя посчитать. potatoes можно посчитать: *a few potatoes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, please. And add ___ water. It's too thick.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "water не посчитать: *a little water*."
         },
         {
          "t": "a few",
          "why": "a few — с тем, что можно посчитать. water не посчитать: *a little water*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Done! Dinner's ready in ___ minutes!",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "minutes можно посчитать (мн. ч.): *a few minutes*."
         },
         {
          "t": "a little",
          "why": "a little — с тем, что нельзя посчитать. minutes можно посчитать: *a few minutes*."
         }
        ]
       }
      ],
      "why": "a little salt, a little water — нельзя посчитать; a few potatoes, a few minutes — можно посчитать."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки Мии",
   "say": "Нажми на неправильные слова.",
   "hint": "Посмотри на слово после few / little: можно посчитать (мн. ч.) — *a few*, нельзя — *a little*.",
   "items": [
    {
     "task": "В заметке Мии три ошибки. Нажми на few или little, которые стоят не на месте.",
     "text": "For our hike I packed a few sandwiches and a little water. I also took a little apples and a few bread. Dad gave me a few advice about the route. I hope we have a little time for a swim!",
     "ok": [
      16,
      20,
      26
     ],
     "notes": {
      "6": "*a few sandwiches* — верно: бутерброды можно посчитать.",
      "10": "*a little water* — верно: воду не посчитать.",
      "36": "*a little time* — верно: время не посчитать."
     },
     "why": "Нужно: *a few apples* (можно посчитать), *a little bread* и *a little advice* (не посчитать).",
     "retry": {
      "task": "В заметке Мии две ошибки. Нажми на few или little, которые стоят не на месте.",
      "text": "Before the trip we had a few days to get ready. We bought a little food and a few batteries for our torches. I found a few information about the island online. We asked a little questions at the tourist office.",
      "ok": [
       26,
       35
      ],
      "notes": {
       "6": "*a few days* — верно: дни можно посчитать.",
       "14": "*a little food* — верно: еду не посчитать.",
       "18": "*a few batteries* — верно: батарейки можно посчитать."
      },
      "why": "Нужно: *a little information* (не посчитать), *a few questions* (можно посчитать)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "say": "Соедини русскую фразу с английской.",
   "hint": "«Несколько» + то, что можно посчитать — *a few*. «Немного» + то, что не посчитать — *a little*.",
   "items": [
    {
     "pairs": [
      {
       "l": "несколько минут",
       "r": "a few minutes",
       "why": "минуты можно посчитать: *a few minutes*."
      },
      {
       "l": "немного времени",
       "r": "a little time",
       "why": "время не посчитать: *a little time*."
      },
      {
       "l": "несколько монет",
       "r": "a few coins",
       "why": "монеты можно посчитать: *a few coins*."
      },
      {
       "l": "немного денег",
       "r": "a little money",
       "why": "деньги вообще не посчитать: *a little money*."
      },
      {
       "l": "несколько фактов",
       "r": "a few facts",
       "why": "факты можно посчитать: *a few facts*."
      },
      {
       "l": "немного информации",
       "r": "a little information",
       "why": "information не посчитать: *a little information*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "несколько бутылок",
        "r": "a few bottles",
        "why": "бутылки можно посчитать: *a few bottles*."
       },
       {
        "l": "немного воды",
        "r": "a little water",
        "why": "воду не посчитать: *a little water*."
       },
       {
        "l": "несколько бутербродов",
        "r": "a few sandwiches",
        "why": "бутерброды можно посчитать: *a few sandwiches*."
       },
       {
        "l": "немного еды",
        "r": "a little food",
        "why": "еду не посчитать: *a little food*."
       },
       {
        "l": "несколько вопросов",
        "r": "a few questions",
        "why": "вопросы можно посчитать: *a few questions*."
       },
       {
        "l": "немного помощи",
        "r": "a little help",
        "why": "помощь не посчитать: *a little help*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Можно посчитать (мн. ч.) — *a few*, нельзя — *a little*. После a few — мн. ч.",
   "items": [
    {
     "s": "There's a few water in my bottle.",
     "bad": 2,
     "fix": [
      "little"
     ],
     "why": "water не посчитать: a *little* water.",
     "wrong": [
      {
       "a": [
        "many",
        "lot"
       ],
       "why": "Здесь нужно «немного»: a *little* water."
      }
     ],
     "pick": {
      "3": "*water* — верно. Ошибка рядом: с water нужно a little, а не a few."
     },
     "retry": {
      "s": "Can you give me a few help with this map?",
      "bad": 5,
      "fix": [
       "little"
      ],
      "why": "help не посчитать: a *little* help.",
      "wrong": [
       {
        "a": [
         "many",
         "lot"
        ],
        "why": "Здесь нужно «немного»: a *little* help."
       }
      ],
      "pick": {
       "6": "*help* — верно. Ошибка рядом: с help нужно a little, а не a few."
      }
     }
    },
    {
     "s": "Take a little plasters with you.",
     "bad": 2,
     "fix": [
      "few"
     ],
     "why": "plasters можно посчитать: a *few* plasters.",
     "wrong": [
      {
       "a": [
        "lot",
        "many"
       ],
       "why": "Здесь нужно «несколько»: a *few* plasters."
      }
     ],
     "pick": {
      "3": "*plasters* — верно (мн. ч.). Ошибка рядом: с ним нужно a few."
     },
     "retry": {
      "s": "I waited for a little minutes.",
      "bad": 4,
      "fix": [
       "few"
      ],
      "why": "minutes можно посчитать: a *few* minutes.",
      "wrong": [
       {
        "a": [
         "lot",
         "many"
        ],
        "why": "Здесь нужно «несколько»: a *few* minutes."
       }
      ],
      "pick": {
       "5": "*minutes* — верно (мн. ч.). Ошибка рядом: с ним нужно a few."
      }
     }
    },
    {
     "s": "I've got a few question about the trip.",
     "bad": 4,
     "fix": [
      "questions"
     ],
     "why": "После *a few* — мн. ч.: a few question*s*.",
     "wrong": [
      {
       "a": [
        "question's"
       ],
       "why": "Нужно просто мн. ч. с -s, без апострофа: questions."
      }
     ],
     "pick": {
      "3": "*few* — верно: вопросы можно посчитать. Но после a few нужно мн. ч."
     },
     "retry": {
      "s": "We stayed there for a few day.",
      "bad": 6,
      "fix": [
       "days"
      ],
      "why": "После *a few* — мн. ч.: a few day*s*.",
      "wrong": [
       {
        "a": [
         "day's"
        ],
        "why": "Нужно просто мн. ч. с -s, без апострофа: days."
       }
      ],
      "pick": {
       "5": "*few* — верно: дни можно посчитать. Но после a few нужно мн. ч."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Можно посчитать (мн. ч.) — a few. Нельзя посчитать — a little.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We need a few batteries for the torch.",
       "ok": true,
       "why": "Всё верно: батарейки можно посчитать — a few.",
       "brief": "a few batteries."
      },
      {
       "s": "Can I have a few milk in my tea?",
       "ok": false,
       "why": "milk не посчитать: *a little milk*.",
       "brief": "a little milk."
      },
      {
       "s": "She gave me a little advice.",
       "ok": true,
       "why": "Всё верно: advice не посчитать — a little.",
       "brief": "a little advice."
      },
      {
       "s": "There are a little people in the queue.",
       "ok": false,
       "why": "people — мн. ч.: *a few people*.",
       "brief": "a few people."
      },
      {
       "s": "We've got a few minutes before the bus.",
       "ok": true,
       "why": "Всё верно: минуты можно посчитать — a few.",
       "brief": "a few minutes."
      }
     ],
     "why": "a few — с тем, что можно посчитать (мн. ч.); a little — с тем, что нельзя посчитать.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'll take a little bread.",
        "ok": true,
        "why": "Всё верно: хлеб не посчитать — a little.",
        "brief": "a little bread."
       },
       {
        "s": "He told us a few funny stories.",
        "ok": true,
        "why": "Всё верно: истории можно посчитать — a few.",
        "brief": "a few stories."
       },
       {
        "s": "We need a few information.",
        "ok": false,
        "why": "information не посчитать: *a little information*.",
        "brief": "a little information."
       },
       {
        "s": "Add a few sugar, please.",
        "ok": false,
        "why": "sugar не посчитать: *a little sugar*.",
        "brief": "a little sugar."
       },
       {
        "s": "There are a few eggs in the fridge.",
        "ok": true,
        "why": "Всё верно: яйца можно посчитать — a few.",
        "brief": "a few eggs."
       }
      ],
      "why": "a few — с тем, что можно посчитать (мн. ч.); a little — с тем, что нельзя посчитать."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Можно посчитать (мн. ч.) — *a few*. Нельзя посчитать — *a little*.",
   "items": [
    {
     "q": "Перед каким словом нужно a little, а не a few?",
     "cards": [
      {
       "t": "… matches",
       "why": "matches можно посчитать (мн. ч.): *a few matches*."
      },
      {
       "t": "… days",
       "why": "days можно посчитать (мн. ч.): *a few days*."
      },
      {
       "t": "… people",
       "why": "people — мн. ч.: *a few people*."
      },
      {
       "t": "… money",
       "ok": true,
       "why": "money не посчитать: *a little money*."
      },
      {
       "t": "… sandwiches",
       "why": "sandwiches можно посчитать (мн. ч.): *a few sandwiches*."
      }
     ],
     "why": "money не посчитать — a little. Остальное можно посчитать — a few.",
     "retry": {
      "q": "Перед каким словом нужно a few, а не a little?",
      "cards": [
       {
        "t": "… water",
        "why": "water не посчитать: *a little water*."
       },
       {
        "t": "… time",
        "why": "time не посчитать: *a little time*."
       },
       {
        "t": "… advice",
        "why": "advice в английском не посчитать: *a little advice*."
       },
       {
        "t": "… coins",
        "ok": true,
        "why": "coins можно посчитать: *a few coins*."
       },
       {
        "t": "… food",
        "why": "food не посчитать: *a little food*."
       }
      ],
      "why": "coins можно посчитать — a few. Остальное не посчитать — a little."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Можно посчитать (мн. ч.) — *a few*. Нельзя посчитать — *a little*.",
   "items": [
    {
     "ru": "Нам нужно немного воды.",
     "words": [
      "we",
      "need",
      "a",
      "little",
      "water."
     ],
     "extra": [
      "few"
     ],
     "answer": "We need a little water.",
     "why": "water не посчитать: *a little water*.",
     "extraWhy": {
      "few": "a few — с тем, что можно посчитать. water не посчитать: *a little water*."
     },
     "other": "Начни с We need…",
     "retry": {
      "ru": "Дай мне немного времени.",
      "words": [
       "give",
       "me",
       "a",
       "little",
       "time."
      ],
      "extra": [
       "few"
      ],
      "answer": "Give me a little time.",
      "why": "time не посчитать: *a little time*.",
      "extraWhy": {
       "few": "a few — с тем, что можно посчитать. time не посчитать: *a little time*."
      },
      "other": "Начни с Give me…"
     }
    },
    {
     "ru": "Через несколько дней мы вернулись домой.",
     "words": [
      "we",
      "came",
      "back",
      "home",
      "after",
      "a",
      "few",
      "days."
     ],
     "extra": [
      "little"
     ],
     "answer": "We came back home after a few days.",
     "alt": [
      "After a few days we came back home."
     ],
     "why": "days можно посчитать: *a few days*.",
     "extraWhy": {
      "little": "a little — с тем, что нельзя посчитать. days можно посчитать: *a few days*."
     },
     "other": "Начни с We came back home…",
     "retry": {
      "ru": "У меня есть несколько вопросов.",
      "words": [
       "I've",
       "got",
       "a",
       "few",
       "questions."
      ],
      "extra": [
       "little"
      ],
      "answer": "I've got a few questions.",
      "why": "questions можно посчитать: *a few questions*.",
      "extraWhy": {
       "little": "a little — с тем, что нельзя посчитать. questions можно посчитать: *a few questions*."
      },
      "other": "Начни с I've got…"
     }
    }
   ]
  }
 ]
};
