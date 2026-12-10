/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-be-going-to-uses",
 "grade": 6,
 "group": "10+",
 "module": "Module 10 · Holiday time",
 "topic": "be going to",
 "title": "be going to: планы и предсказания",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*be going to* говорит о будущем в двух случаях: {g:план} — человек *уже решил*, и {p:предсказание} — мы *видим признак*, что сейчас что-то случится.",
  "table": {
   "title": "{g:План} — человек уже решил",
   "head": [
    "Пример",
    "Почему"
   ],
   "rows": [
    [
     "I{b:'m going to} visit my grandma this summer.\nЭтим летом я собираюсь навестить бабушку.",
     "уже *решил*"
    ],
    [
     "We{b:'re going to} go camping tomorrow.\nЗавтра мы идём в поход.",
     "палатка *куплена*"
    ]
   ]
  },
  "tables": [
   {
    "title": "{p:Предсказание} — видим признак",
    "head": [
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "Look at those clouds! It{b:'s going to} rain.\nСмотри, какие тучи! Сейчас пойдёт дождь.",
      "*вижу* тучи"
     ],
     [
      "Be careful! You{b:'re going to} fall!\nОсторожно! Ты сейчас упадёшь!",
      "*вижу*, что вот-вот упадёт"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look at the clouds! It rains.",
    "good": "Look at the clouds! It's going to rain.",
    "why": "Дождь ещё будет — *going to*."
   },
   {
    "bad": "It going to rain.",
    "good": "It's going to rain.",
    "why": "Без *is* нельзя."
   },
   {
    "bad": "We're going to visiting Scotland.",
    "good": "We're going to visit Scotland.",
    "why": "После going to — начальная форма."
   }
  ],
  "remember": "Как отличить? {g:План} — *человек решил* (this summer, tomorrow, next week). {p:Предсказание} — *видно сейчас* (Look! Be careful! тучи, мокрый пол).",
  "note": "По-русски план часто «собираюсь», а предсказание — просто будущее: «сейчас пойдёт», «упадёшь».",
  "examples": [
   {
    "en": "We're going to fly to Spain in July.",
    "ru": "В июле мы собираемся лететь в Испанию."
   },
   {
    "en": "My brother is going to learn to surf.",
    "ru": "Мой брат собирается научиться сёрфингу."
   },
   {
    "en": "Look at the sky! It's going to snow.",
    "ru": "Посмотри на небо! Сейчас пойдёт снег."
   },
   {
    "en": "Hurry up! We're going to be late.",
    "ru": "Поторопись! Мы опоздаем."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что сейчас случится?",
   "say": "Соедини признак и предсказание.",
   "hint": "Посмотри, что происходит, и подумай, чем это кончится.",
   "items": [
    {
     "pairs": [
      {
       "l": "Look at those dark clouds!",
       "r": "It's going to rain.",
       "why": "Тёмные тучи — признак: сейчас *пойдёт дождь*."
      },
      {
       "l": "Tom is running on the wet floor.",
       "r": "He's going to fall.",
       "why": "Мокрый пол и бег — сейчас *упадёт*."
      },
      {
       "l": "It's raining and Ann hasn't got an umbrella.",
       "r": "She's going to get wet.",
       "why": "Дождь, а зонта нет — она *промокнет*."
      },
      {
       "l": "Ben is very tired and his eyes are closing.",
       "r": "He's going to fall asleep.",
       "why": "Глаза закрываются — сейчас *уснёт*."
      },
      {
       "l": "The sky is blue and the sun is coming out.",
       "r": "It's going to be a sunny day.",
       "why": "Солнце выходит — день *будет солнечным*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The sky is grey and it's very cold.",
        "r": "It's going to snow.",
        "why": "Серое небо и мороз — сейчас *пойдёт снег*."
       },
       {
        "l": "Kate is standing on a chair, and the chair is moving!",
        "r": "She's going to fall.",
        "why": "Стул шатается — она сейчас *упадёт*."
       },
       {
        "l": "It's 8:55, and school starts at 9:00.",
        "r": "We're going to be late.",
        "why": "Осталось пять минут — мы *опоздаем*."
       },
       {
        "l": "The dog is looking at your sandwich.",
        "r": "It's going to eat it!",
        "why": "Собака смотрит на бутерброд — сейчас его *съест*."
       },
       {
        "l": "Look! The ball is flying at the window.",
        "r": "It's going to break the window.",
        "why": "Мяч летит в окно — сейчас его *разобьёт*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Что ты скажешь?",
   "hint": "План — то, что уже решено. Предсказание — то, что видно сейчас. И то и другое — с going to.",
   "items": [
    {
     "q": "Ты видишь: Том несёт гору тарелок и спотыкается. Что ты скажешь?",
     "opts": [
      {
       "t": "He's going to drop the plates!",
       "ok": true,
       "why": "Есть признак (спотыкается) — предсказание с *going to*."
      },
      {
       "t": "He drops the plates every day.",
       "why": "Это про привычку («роняет каждый день»), а ты видишь, что сейчас случится: He's *going to* drop the plates!"
      },
      {
       "t": "He's going to drop the plates next week.",
       "why": "Признак — прямо сейчас, значит и случится сейчас, а не через неделю."
      }
     ],
     "retry": {
      "q": "Ты видишь: Энн держит в руке мороженое, а на улице очень жарко. Что ты скажешь?",
      "opts": [
       {
        "t": "Your ice cream is going to melt!",
        "ok": true,
        "why": "Есть признак (жара) — предсказание с *going to*."
       },
       {
        "t": "Your ice cream melts every day.",
        "why": "Это про привычку, а ты видишь, что сейчас случится: Your ice cream is *going to* melt!"
       },
       {
        "t": "Your ice cream is going to melt next month.",
        "why": "Признак — прямо сейчас, значит и растает сейчас, а не через месяц."
       }
      ]
     }
    },
    {
     "q": "Ты уже решил: этим летом поедешь к бабушке. Как об этом сказать?",
     "opts": [
      {
       "t": "I'm going to visit my grandma this summer.",
       "ok": true,
       "why": "Решение уже принято — план, *going to*."
      },
      {
       "t": "I visited my grandma this summer.",
       "why": "Это прошедшее: «навестил». А поездка ещё впереди — I'm *going to* visit."
      },
      {
       "t": "I visit my grandma.",
       "why": "Это «я навещаю (обычно)». О плане на лето — I'm *going to* visit my grandma."
      }
     ],
     "retry": {
      "q": "Вы с семьёй уже купили палатку: в субботу едете в поход. Как об этом сказать?",
      "opts": [
       {
        "t": "We're going to go camping on Saturday.",
        "ok": true,
        "why": "Решение уже принято — план, *going to*."
       },
       {
        "t": "We went camping on Saturday.",
        "why": "Это прошедшее: «ходили». А поход ещё впереди — We're *going to* go camping."
       },
       {
        "t": "We go camping.",
        "why": "Это «мы ходим в походы (обычно)». О плане на субботу — We're *going to* go camping."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "hint": "Решённый план и то, что видно сейчас, — оба случая с am / is / are going to.",
   "items": [
    {
     "names": [
      "Ben",
      "Sophie"
     ],
     "scene": "Пятница. Бен спрашивает Софи о планах на выходные.",
     "lines": [
      {
       "who": 0,
       "t": "What are you going to do at the weekend?"
      },
      {
       "who": 1,
       "t": "___ visit my cousins in Brighton. We've got the train tickets!",
       "opts": [
        {
         "t": "I'm going to",
         "ok": true,
         "why": "Билеты уже куплены — это план: *I'm going to* visit."
        },
        {
         "t": "I going to",
         "why": "Без am нельзя: *I'm* going to."
        },
        {
         "t": "I visit",
         "why": "Это «навещаю обычно». О решённом плане — *I'm going to* visit."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! ___ swim in the sea?",
       "opts": [
        {
         "t": "Are you going to",
         "ok": true,
         "why": "Вопрос о плане: *Are you going to* swim?"
        },
        {
         "t": "Do you going to",
         "why": "*do* с going to не ставим: в вопросе вперёд выходит *Are*."
        },
        {
         "t": "You are going to",
         "why": "Это порядок утверждения. В вопросе *Are* выходит вперёд."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it's too cold. But we ___ go sightseeing.",
       "opts": [
        {
         "t": "are going to",
         "ok": true,
         "why": "We — *are* going to."
        },
        {
         "t": "is going to",
         "why": "*is* — для одного. We — *are*."
        },
        {
         "t": "going to",
         "why": "Без are нельзя: we *are* going to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sophie, look out of the window! Black clouds! ___",
       "opts": [
        {
         "t": "It's going to rain.",
         "ok": true,
         "why": "Видим тучи — признак, предсказание: *It's going to rain*."
        },
        {
         "t": "It rains every day.",
         "why": "Это про привычку. А тучи — признак того, что дождь *сейчас* пойдёт: It's going to rain."
        },
        {
         "t": "It rained yesterday.",
         "why": "Это про вчера. А тучи говорят о том, что будет: It's going to rain."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Where's my umbrella?"
      }
     ],
     "why": "going to — и о плане (We've got the tickets → I'm going to visit), и о том, что вот-вот случится (Black clouds → It's going to rain).",
     "retry": {
      "names": [
       "Max",
       "Ella"
      ],
      "scene": "Макс и Элла за столом в кафе говорят о летних каникулах.",
      "lines": [
       {
        "who": 0,
        "t": "What are your plans for the summer, Ella?"
       },
       {
        "who": 1,
        "t": "___ travel to Scotland with my family. Dad has got the plane tickets!",
        "opts": [
         {
          "t": "I'm going to",
          "ok": true,
          "why": "Билеты уже есть — это план: *I'm going to* travel."
         },
         {
          "t": "I going to",
          "why": "Без am нельзя: *I'm* going to."
         },
         {
          "t": "I travel",
          "why": "Это «путешествую обычно». О решённом плане — *I'm going to* travel."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! ___ stay at a hotel?",
        "opts": [
         {
          "t": "Are you going to",
          "ok": true,
          "why": "Вопрос о плане: *Are you going to* stay?"
         },
         {
          "t": "Do you going to",
          "why": "*do* с going to не ставим: в вопросе вперёд выходит *Are*."
         },
         {
          "t": "You are going to",
          "why": "Это порядок утверждения. В вопросе *Are* выходит вперёд."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___ go camping!",
        "opts": [
         {
          "t": "are going to",
          "ok": true,
          "why": "We — *are* going to."
         },
         {
          "t": "is going to",
          "why": "*is* — для одного. We — *are*."
         },
         {
          "t": "am going to",
          "why": "*am* — только с I. We — *are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ella, look! Your glass is on the edge of the table! ___",
        "opts": [
         {
          "t": "It's going to fall!",
          "ok": true,
          "why": "Стакан на краю — признак: *It's going to fall!*"
         },
         {
          "t": "It falls every day.",
          "why": "Это про привычку. А стакан на краю — значит, сейчас упадёт: It's going to fall!"
         },
         {
          "t": "It fell yesterday.",
          "why": "Это про вчера. А стакан на краю говорит о том, что будет: It's going to fall!"
         }
        ]
       },
       {
        "who": 1,
        "t": "Oops! Thanks, Max!"
       }
      ],
      "why": "going to — и о плане (Dad has got the tickets → I'm going to travel), и о том, что вот-вот случится (glass on the edge → It's going to fall)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши be going to",
   "hint": "am / is / are + going to. С I — am, с he/she/it — is, с we/you/they — are.",
   "items": [
    {
     "q": "Look at those black clouds! It ___ rain.",
     "answers": [
      "is going to",
      "'s going to"
     ],
     "why": "Тучи — признак: It *is going to* rain.",
     "wrong": [
      {
       "a": [
        "going to"
       ],
       "why": "Без is нельзя: It *is* going to rain."
      },
      {
       "a": [
        "are going to"
       ],
       "why": "It — оно, значит *is* going to."
      },
      {
       "a": [
        "is going to rains"
       ],
       "why": "Глагол rain уже стоит после пропуска."
      }
     ],
     "other": "Три слова: is + going + to.",
     "retry": {
      "q": "The sky is grey and it's very cold. It ___ snow.",
      "answers": [
       "is going to",
       "'s going to"
      ],
      "why": "Серое небо и мороз — признак: It *is going to* snow.",
      "wrong": [
       {
        "a": [
         "going to"
        ],
        "why": "Без is нельзя: It *is* going to snow."
       },
       {
        "a": [
         "are going to"
        ],
        "why": "It — оно, значит *is* going to."
       }
      ],
      "other": "Три слова: is + going + to."
     }
    },
    {
     "q": "We've got our tickets. We ___ fly to Spain on Monday.",
     "answers": [
      "are going to",
      "'re going to"
     ],
     "why": "Билеты куплены — план: We *are going to* fly.",
     "wrong": [
      {
       "a": [
        "is going to"
       ],
       "why": "*is* — для одного. We — *are* going to."
      },
      {
       "a": [
        "going to"
       ],
       "why": "Без are нельзя: We *are* going to fly."
      }
     ],
     "other": "Три слова: are + going + to.",
     "retry": {
      "q": "I've got a new bike. I ___ ride it to school tomorrow.",
      "answers": [
       "am going to",
       "'m going to"
      ],
      "why": "Решение уже есть — план: I *am going to* ride.",
      "wrong": [
       {
        "a": [
         "is going to",
         "are going to"
        ],
        "why": "С I — только *am*: I am going to."
       },
       {
        "a": [
         "going to"
        ],
        "why": "Без am нельзя: I *am* going to ride."
       }
      ],
      "other": "Три слова: am + going + to."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "План или предсказание?",
   "say": "Разложи фразы по столбикам.",
   "hint": "Человек что-то решил — план. Видно, что сейчас случится (Look! Be careful! Hurry!) — предсказание.",
   "items": [
    {
     "cols": [
      "*План*\nрешили заранее",
      "*Предсказание*\nвижу признак"
     ],
     "why": "План — человек решил (this summer, next week). Предсказание — есть признак прямо сейчас (Look! тучи, бежит по льду).",
     "cards": [
      {
       "t": "I'm going to learn to surf this summer.",
       "c": 0,
       "why": "Человек решил, чем займётся летом, — план."
      },
      {
       "t": "Look at the clouds! It's going to rain.",
       "c": 1,
       "why": "Тучи — признак, это предсказание."
      },
      {
       "t": "We're going to visit Edinburgh next week.",
       "c": 0,
       "why": "Поездка решена на следующую неделю — план."
      },
      {
       "t": "Watch out! That glass is going to fall.",
       "c": 1,
       "why": "Стакан вот-вот упадёт — видим признак, предсказание."
      },
      {
       "t": "My dad is going to buy a new tent.",
       "c": 0,
       "why": "Папа решил купить палатку — план."
      },
      {
       "t": "Run! The bus is going to leave!",
       "c": 1,
       "why": "Автобус сейчас уедет — видим признак, предсказание."
      }
     ],
     "retry": {
      "cols": [
       "*План*\nрешили заранее",
       "*Предсказание*\nвижу признак"
      ],
      "why": "План — человек решил (tomorrow, in July). Предсказание — есть признак прямо сейчас.",
      "cards": [
       {
        "t": "They're going to fly to Spain in July.",
        "c": 0,
        "why": "Поездка решена на июль — план."
       },
       {
        "t": "Be careful! You're going to fall!",
        "c": 1,
        "why": "Человек сейчас упадёт — видим признак, предсказание."
       },
       {
        "t": "I'm going to go fishing tomorrow.",
        "c": 0,
        "why": "Решил порыбачить завтра — план."
       },
       {
        "t": "Look at the sky! It's going to snow.",
        "c": 1,
        "why": "Небо подсказывает — это предсказание."
       },
       {
        "t": "Ann is going to stay at a hotel.",
        "c": 0,
        "why": "Анна решила, где жить, — план."
       },
       {
        "t": "Hurry up! We're going to be late!",
        "c": 1,
        "why": "Времени почти нет — признак, предсказание."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь фразу",
   "hint": "Кто + am / is / are + going to + глагол в начальной форме.",
   "items": [
    {
     "src": "Tom / visit his grandparents / this summer",
     "task": "Расскажи о плане с *be going to*.",
     "answers": [
      "Tom is going to visit his grandparents this summer.",
      "Tom's going to visit his grandparents this summer.",
      "This summer Tom is going to visit his grandparents."
     ],
     "why": "План — am / is / are + *going to* + глагол: Tom is going to visit his grandparents this summer.",
     "wrong": [
      {
       "a": [
        "Tom going to visit his grandparents this summer."
       ],
       "why": "Без is нельзя: Tom is going to visit his grandparents this summer."
      },
      {
       "a": [
        "Tom is going to visits his grandparents this summer."
       ],
       "why": "После going to — начальная форма глагола, без -s."
      }
     ],
     "other": "Начни с кто + is going to …",
     "retry": {
      "src": "my sister / learn to swim / this summer",
      "task": "Расскажи о плане с *be going to*.",
      "answers": [
       "My sister is going to learn to swim this summer.",
       "My sister's going to learn to swim this summer.",
       "This summer my sister is going to learn to swim."
      ],
      "why": "План — am / is / are + *going to* + глагол: My sister is going to learn to swim this summer.",
      "wrong": [
       {
        "a": [
         "My sister going to learn to swim this summer."
        ],
        "why": "Без is нельзя: My sister is going to learn to swim this summer."
       },
       {
        "a": [
         "My sister is going to learns to swim this summer."
        ],
        "why": "После going to — начальная форма глагола, без -s."
       }
      ],
      "other": "Начни с кто + is going to …"
     }
    },
    {
     "src": "Look at the clouds! (it / rain)",
     "task": "Скажи, что сейчас случится, с *be going to*.",
     "answers": [
      "It's going to rain.",
      "It is going to rain.",
      "Look at the clouds! It's going to rain.",
      "Look at the clouds! It is going to rain."
     ],
     "why": "Есть признак — предсказание с going to: It's going to rain.",
     "wrong": [
      {
       "a": [
        "It going to rain."
       ],
       "why": "Без is нельзя: *It's* going to rain."
      },
      {
       "a": [
        "It rains."
       ],
       "why": "Это «дождь идёт (обычно)». Тучи — признак будущего: It's *going to* rain."
      }
     ],
     "other": "Кто + am / is / are + going to + глагол.",
     "retry": {
      "src": "Be careful! (you / fall)",
      "task": "Скажи, что сейчас случится, с *be going to*.",
      "answers": [
       "You're going to fall!",
       "You are going to fall!",
       "Be careful! You're going to fall!",
       "Be careful! You are going to fall!"
      ],
      "why": "Есть признак — предсказание с going to: You're going to fall!",
      "wrong": [
       {
        "a": [
         "You going to fall!"
        ],
        "why": "Без are нельзя: *You're* going to fall!"
       },
       {
        "a": [
         "You is going to fall!"
        ],
        "why": "С you — *are*: You're going to fall!"
       }
      ],
      "other": "Кто + am / is / are + going to + глагол."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Подходит ли фраза?",
   "hint": "Предсказание — только если есть признак. План — только если уже решили.",
   "items": [
    {
     "q": "Подходит ли фраза к ситуации?",
     "labels": [
      "Подходит",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Небо чистое, светит солнце. — It's going to rain.",
       "ok": false,
       "why": "Признаков дождя нет — так не скажешь. Предсказание с going to — только когда *видишь признак*.",
       "brief": "Признака нет."
      },
      {
       "s": "Мальчик бежит по мокрому полу. — He's going to fall!",
       "ok": true,
       "why": "Мокрый пол — признак, предсказание подходит.",
       "brief": "Признак — мокрый пол."
      },
      {
       "s": "Мы уже купили билеты в Лондон. — We're going to travel to London.",
       "ok": true,
       "why": "Билеты куплены — решённый план.",
       "brief": "Это план."
      },
      {
       "s": "Кейт ещё не решила, что делать летом. — Kate is going to go to the seaside.",
       "ok": false,
       "why": "Плана ещё нет. *going to* говорит о том, что уже решено.",
       "brief": "Решения ещё нет."
      },
      {
       "s": "Стакан стоит на самом краю стола. — It's going to fall.",
       "ok": true,
       "why": "Стакан на краю — признак, предсказание подходит.",
       "brief": "Признак — край стола."
      }
     ],
     "why": "going to — план, который уже решён, или предсказание, когда видишь признак.",
     "retry": {
      "q": "Подходит ли фраза к ситуации?",
      "labels": [
       "Подходит",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Тучи чёрные, гремит гром. — It's going to rain.",
        "ok": true,
        "why": "Тучи и гром — признак, предсказание подходит.",
        "brief": "Признак — тучи."
       },
       {
        "s": "Собака спокойно спит в углу. — It's going to bite you!",
        "ok": false,
        "why": "Признака нет: собака спит. Так не скажешь.",
        "brief": "Признака нет."
       },
       {
        "s": "Папа уже купил палатку для похода. — We're going to go camping.",
        "ok": true,
        "why": "Палатка куплена — решённый план.",
        "brief": "Это план."
       },
       {
        "s": "Том ещё не знает, чем заняться завтра. — Tom is going to play football tomorrow.",
        "ok": false,
        "why": "Плана ещё нет. *going to* говорит о том, что уже решено.",
        "brief": "Решения ещё нет."
       },
       {
        "s": "Таня очень устала, глаза закрываются. — She's going to fall asleep.",
        "ok": true,
        "why": "Глаза закрываются — признак, предсказание подходит.",
        "brief": "Признак — глаза закрываются."
       }
      ],
      "why": "going to — план, который уже решён, или предсказание, когда видишь признак."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + am / is / are + going to + глагол, «когда» — в конце.",
   "items": [
    {
     "ru": "Этим летом мы собираемся посетить Шотландию.",
     "words": [
      "we",
      "are",
      "going",
      "to",
      "visit",
      "Scotland",
      "this",
      "summer"
     ],
     "extra": [
      "visits"
     ],
     "extraWhy": {
      "visits": "После going to — начальная форма: *visit*."
     },
     "answer": "We are going to visit Scotland this summer.",
     "alt": [
      "This summer we are going to visit Scotland."
     ],
     "why": "We + are going to + visit + что + когда.",
     "wrong": [
      {
       "a": "we are going to this summer visit Scotland",
       "why": "Глагол сразу после going to: going to *visit* Scotland, а «когда» — в конце."
      }
     ],
     "other": "Начни с We are going to …",
     "retry": {
      "ru": "Смотри! Сейчас пойдёт снег.",
      "words": [
       "look",
       "it",
       "is",
       "going",
       "to",
       "snow"
      ],
      "extra": [
       "snows"
      ],
      "extraWhy": {
       "snows": "После going to — начальная форма: *snow*."
      },
      "answer": "Look! It is going to snow.",
      "why": "Look! — признак, дальше It is going to snow.",
      "wrong": [
       {
        "a": "look is it going to snow",
        "why": "Это вопрос («Пойдёт ли?»). Нам нужно утверждение: It *is* going to snow."
       }
      ],
      "other": "Начни с Look! It is …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "План — решение человека. Предсказание — то, что видно прямо сейчас.",
   "items": [
    {
     "q": "Три фразы — предсказание по признаку, одна — план. Найди план.",
     "cards": [
      {
       "t": "Look at the sky! It's going to rain.",
       "why": "Небо — признак, предсказание."
      },
      {
       "t": "Be careful! You're going to fall!",
       "why": "Видно, что человек вот-вот упадёт, — предсказание."
      },
      {
       "t": "I'm going to visit my aunt next week.",
       "ok": true,
       "why": "Это решённый план на следующую неделю — поэтому лишнее."
      },
      {
       "t": "It's so hot! Your ice cream is going to melt.",
       "why": "Жара — признак, предсказание."
      }
     ],
     "why": "Предсказание опирается на то, что видно сейчас, а план — на решение человека.",
     "retry": {
      "q": "Три фразы — план, одна — предсказание по признаку. Найди предсказание.",
      "cards": [
       {
        "t": "We're going to fly to Spain in July.",
        "why": "Решённая поездка — план."
       },
       {
        "t": "My brother is going to learn French.",
        "why": "Брат решил учить французский — план."
       },
       {
        "t": "Look! The baby is going to cry.",
        "ok": true,
        "why": "Видно, что малыш сейчас заплачет, — это предсказание, поэтому лишнее."
       },
       {
        "t": "I'm going to buy a new tent tomorrow.",
        "why": "Решил купить палатку — план."
       }
      ],
      "why": "План — решение человека, предсказание — то, что видно сейчас."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь am / is / are и глагол после going to.",
   "items": [
    {
     "s": "Look at the clouds! It's going to rains.",
     "bad": 7,
     "fix": [
      "rain"
     ],
     "opts": [
      "rain",
      "raining",
      "rained"
     ],
     "why": "После *going to* — начальная форма: going to *rain*.",
     "wrong": [
      {
       "a": [
        "raining"
       ],
       "why": "После going to глагол без -ing: *rain*."
      },
      {
       "a": [
        "rained"
       ],
       "why": "Это прошедшее время. После going to — начальная форма: *rain*."
      }
     ],
     "retry": {
      "s": "Be careful! You're going to falling!",
      "bad": 5,
      "fix": [
       "fall"
      ],
      "opts": [
       "fall",
       "falls",
       "fell"
      ],
      "why": "После *going to* — начальная форма: going to *fall*.",
      "wrong": [
       {
        "a": [
         "falls"
        ],
        "why": "После going to окончание -s не нужно: *fall*."
       },
       {
        "a": [
         "fell"
        ],
        "why": "Это прошедшее время. После going to — начальная форма: *fall*."
       }
      ]
     }
    },
    {
     "s": "We is going to go camping next week.",
     "bad": 1,
     "fix": [
      "are"
     ],
     "opts": [
      "are",
      "am",
      "be"
     ],
     "why": "*We* — несколько человек, значит *are* going to.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I."
      },
      {
       "a": [
        "be"
       ],
       "why": "*be* в таком предложении не ставят: нужно *are*."
      }
     ],
     "pick": {
      "2": "*going* здесь на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "My parents is going to buy a new car.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "opts": [
       "are",
       "am",
       "be"
      ],
      "why": "*My parents* — несколько человек, значит *are* going to.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I."
       },
       {
        "a": [
         "be"
        ],
        "why": "*be* в таком предложении не ставят: нужно *are*."
       }
      ],
      "pick": {
       "3": "*going* здесь на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  }
 ]
};
