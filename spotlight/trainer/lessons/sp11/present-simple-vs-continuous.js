/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-simple-vs-continuous",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple vs Continuous: He lives here / He's staying here this week",
 "memo": {
  "rule": "Present Simple — то, что *всегда так* или *бывает регулярно*. Present Continuous — то, что *временно* или происходит *в эти дни*.",
  "table": {
   "head": [
    "",
    "{b:Present Simple}\nвсегда, регулярно",
    "{o:Present Continuous}\nвременно, в эти дни"
   ],
   "rows": [
    [
     "Состояние",
     "My aunt {b:lives} in Leeds.\nМоя тётя живёт в Лидсе.\n(постоянно)",
     "She{o:'s staying} with us this month.\nВ этом месяце она живёт у нас.\n(временно)"
    ],
    [
     "Действия",
     "Dad {b:gets} up at six every morning.\nПапа встаёт в шесть каждое утро.\n(регулярно)",
     "He{o:'s working} really hard these days.\nВ эти дни он очень много работает.\n(в эти дни)"
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "{b:Present Simple}",
     "{o:Present Continuous}"
    ],
    "rows": [
     [
      "{b:usually, always, often, every day, on Mondays}",
      "{o:now, these days, this week, at the moment, at present}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My cousin is living in Canada — he was born there.",
    "good": "My cousin lives in Canada — he was born there.",
    "why": "Живёт там постоянно — {b:Simple}."
   },
   {
    "bad": "We are visiting Gran every Sunday.",
    "good": "We visit Gran every Sunday.",
    "why": "every Sunday — регулярно: {b:Simple}."
   },
   {
    "bad": "This week I walk to school because my bike is broken.",
    "good": "This week I'm walking to school because my bike is broken.",
    "why": "this week — временно: {o:Continuous}."
   }
  ],
  "remember": "Спроси себя: *всегда / регулярно* → {b:Present Simple}; *временно / в эти дни* → {o:Present Continuous}. Часто оба в одном предложении: Mum usually {b:drives} to work, but this week she{o:'s cycling}.",
  "examples": [
   {
    "en": "My grandparents live in a small village near the sea.",
    "ru": "Мои бабушка и дедушка живут в маленькой деревне у моря. (постоянно)"
   },
   {
    "en": "My brother is studying for his exams these days.",
    "ru": "В эти дни мой брат готовится к экзаменам."
   },
   {
    "en": "We usually have lunch at school, but today we're having a picnic.",
    "ru": "Обычно мы обедаем в школе, а сегодня у нас пикник."
   },
   {
    "en": "My uncle works in a bank, but this year he's working in Hong Kong.",
    "ru": "Мой дядя работает в банке, но в этом году он работает в Гонконге."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Всегда или временно?",
   "say": "Разложи предложения: так всегда (регулярно) или временно (в эти дни)?",
   "hint": "every summer, every morning, работает кем-то — всегда, регулярно. this month, these days, until Friday — временно.",
   "items": [
    {
     "cols": [
      "всегда / регулярно",
      "временно / в эти дни"
     ],
     "cards": [
      {
       "t": "My aunt works as a nurse.",
       "c": 0,
       "why": "Это её профессия — постоянно: works."
      },
      {
       "t": "We visit our cousins every summer.",
       "c": 0,
       "why": "every summer — регулярно: visit."
      },
      {
       "t": "Grandpa reads the newspaper every morning.",
       "c": 0,
       "why": "every morning — регулярно: reads."
      },
      {
       "t": "Mum is working nights this month.",
       "c": 1,
       "why": "this month — временно: is working."
      },
      {
       "t": "These days I'm spending more time with my dad.",
       "c": 1,
       "why": "these days — в эти дни: am spending."
      },
      {
       "t": "My cousin is staying with us until Friday.",
       "c": 1,
       "why": "until Friday — до пятницы, временно: is staying."
      }
     ],
     "why": "Всегда, регулярно — Present Simple; временно, в эти дни — Present Continuous.",
     "retry": {
      "cols": [
       "всегда / регулярно",
       "временно / в эти дни"
      ],
      "cards": [
       {
        "t": "My best friend lives next door.",
        "c": 0,
        "why": "Живёт там постоянно: lives."
       },
       {
        "t": "Dad always cooks on Sundays.",
        "c": 0,
        "why": "always, on Sundays — регулярно: cooks."
       },
       {
        "t": "Grandma speaks Welsh.",
        "c": 0,
        "why": "Умеет говорить — это всегда: speaks."
       },
       {
        "t": "We're living in a rented flat for now.",
        "c": 1,
        "why": "for now — пока что, временно: are living."
       },
       {
        "t": "My brother is doing a lot of sport these days.",
        "c": 1,
        "why": "these days — в эти дни: is doing."
       },
       {
        "t": "I'm sharing a room with my sister this week.",
        "c": 1,
        "why": "this week — временно: am sharing."
       }
      ],
      "why": "Всегда, регулярно — Present Simple; временно, в эти дни — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Постоянно или регулярно (usually, every week, три раза в неделю) — Present Simple. Временно, сегодня, на этой неделе — Present Continuous.",
   "items": [
    {
     "q": "My grandparents ___ in a small village near Oxford. It's their home.",
     "opts": [
      {
       "t": "live",
       "why": "It's their home — это постоянно: *live*.",
       "ok": true
      },
      {
       "t": "are living",
       "why": "Деревня — их дом, это не временно: *live*."
      },
      {
       "t": "lives",
       "why": "My grandparents — двое (они): без -s, *live*."
      }
     ],
     "retry": {
      "q": "My uncle ___ three languages: English, French and Italian.",
      "opts": [
       {
        "t": "speaks",
        "why": "Умеет говорить — это всегда: *speaks*.",
        "ok": true
       },
       {
        "t": "is speaking",
        "why": "Он знает языки всегда, а не только сейчас: *speaks*."
       },
       {
        "t": "speak",
        "why": "My uncle — он: нужно -s, *speaks*."
       }
      ]
     }
    },
    {
     "q": "Mum usually works in an office, but this week she ___ from home.",
     "opts": [
      {
       "t": "is working",
       "why": "this week — временно: *is working*.",
       "ok": true
      },
      {
       "t": "works",
       "why": "Обычно — в офисе, а на этой неделе — временно из дома: *is working*."
      },
      {
       "t": "working",
       "why": "Без is нельзя: *is working*."
      }
     ],
     "retry": {
      "q": "Ben usually sits next to Tom, but today he ___ next to me.",
      "opts": [
       {
        "t": "is sitting",
        "why": "today — только сегодня, временно: *is sitting*.",
        "ok": true
       },
       {
        "t": "sits",
        "why": "Обычно сидит с Томом, а сегодня — временно со мной: *is sitting*."
       },
       {
        "t": "is siting",
        "why": "sit: t удваивается — *sitting*."
       }
      ]
     }
    },
    {
     "q": "My sister ___ to the gym three times a week.",
     "opts": [
      {
       "t": "goes",
       "why": "три раза в неделю — регулярно: *goes*.",
       "ok": true
      },
      {
       "t": "is going",
       "why": "three times a week — это регулярно, привычка: *goes*."
      },
      {
       "t": "go",
       "why": "My sister — она: нужно -es, *goes*."
      }
     ],
     "retry": {
      "q": "We ___ dinner together every evening — it's a family tradition.",
      "opts": [
       {
        "t": "have",
        "why": "every evening, традиция — регулярно: *have*.",
        "ok": true
       },
       {
        "t": "are having",
        "why": "every evening — это регулярно, а не временно: *have*."
       },
       {
        "t": "has",
        "why": "С we — без -s: *have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Временно!",
   "hint": "this month, these days, this week — временно: is / am / are + -ing. usually, always, every… — регулярно: Present Simple.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят о временном — о том, что происходит в эти дни.",
     "text": "My mum works in a hospital, but this month she is working in a school. My dad usually cooks dinner, but these days he is learning Chinese in the evenings, so I am cooking! We always eat together on Sundays.",
     "ok": [
      11,
      25,
      33
     ],
     "notes": {
      "2": "works — её постоянная работа (Present Simple).",
      "18": "usually cooks — обычно, регулярно.",
      "36": "always eat — всегда, регулярно."
     },
     "why": "Временно, в эти дни: *working* (this month), *learning* (these days), *cooking* (пока папа учит китайский). works, cooks, eat — постоянно или регулярно.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят о временном — о том, что происходит сейчас или в эти дни.",
      "text": "My cousin Jake lives in Manchester. This week he is staying with us because his parents are travelling in Italy. He usually plays football on Saturdays, but at the moment he is helping my dad in the garden.",
      "ok": [
       10,
       17,
       32
      ],
      "notes": {
       "3": "lives — живёт там постоянно.",
       "22": "usually plays — обычно, регулярно."
      },
      "why": "Временно: *staying* (this week), *travelling* (родители уехали на время), *helping* (at the moment). lives и plays — постоянно или регулярно."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Simple или Continuous?",
   "say": "Впиши глагол в Present Simple или Present Continuous.",
   "hint": "Обычно, всегда, постоянно → Present Simple (он — с -s, «не» — don't / doesn't). Сейчас, временно, в эти дни → am / is / are + V-ing.",
   "items": [
    {
     "q": "Tom usually ___ (walk) to school, but this week his dad is driving him.",
     "answers": [
      "walks"
     ],
     "why": "usually — обычно: *walks*. Tom — он, поэтому -s.",
     "wrong": [
      {
       "a": [
        "is walking"
       ],
       "why": "usually — регулярно: Present Simple, *walks*."
      },
      {
       "a": [
        "walk"
       ],
       "why": "Tom — он: нужно -s, *walks*."
      }
     ],
     "other": "Нужно walks.",
     "retry": {
      "q": "My parents ___ (not / eat) meat — they're vegetarians.",
      "answers": [
       "don't eat",
       "do not eat"
      ],
      "why": "Вегетарианцы — это постоянно: *don't eat*.",
      "wrong": [
       {
        "a": [
         "aren't eating",
         "are not eating"
        ],
        "why": "Они вегетарианцы всегда, а не временно: *don't eat*."
       },
       {
        "a": [
         "doesn't eat",
         "does not eat"
        ],
        "why": "My parents — они: *don't eat*."
       }
      ],
      "other": "Нужно don't eat."
     }
    },
    {
     "q": "Look! Grandma ___ (dance) with Grandpa!",
     "answers": [
      "is dancing",
      "'s dancing"
     ],
     "why": "Look! — прямо сейчас: *is dancing*. Немое -e выпадает.",
     "wrong": [
      {
       "a": [
        "dances"
       ],
       "why": "Look! — танцует прямо сейчас: *is dancing*."
      },
      {
       "a": [
        "is danceing"
       ],
       "why": "Немое -e выпадает: *dancing*."
      },
      {
       "a": [
        "dancing"
       ],
       "why": "Не хватает is: *is dancing*."
      }
     ],
     "other": "Нужно is dancing.",
     "retry": {
      "q": "My brother ___ (prepare) for his exams these days, so he's very busy.",
      "answers": [
       "is preparing",
       "'s preparing"
      ],
      "why": "these days — в эти дни: *is preparing*.",
      "wrong": [
       {
        "a": [
         "prepares"
        ],
        "why": "these days — процесс в эти дни: *is preparing*."
       },
       {
        "a": [
         "is prepareing"
        ],
        "why": "Немое -e выпадает: *preparing*."
       },
       {
        "a": [
         "preparing"
        ],
        "why": "Не хватает is: *is preparing*."
       }
      ],
      "other": "Нужно is preparing."
     }
    },
    {
     "q": "Kate ___ (stay) with her aunt this month, but she usually lives with her mum.",
     "answers": [
      "is staying",
      "'s staying"
     ],
     "why": "this month — временно: *is staying*.",
     "wrong": [
      {
       "a": [
        "stays"
       ],
       "why": "this month — временно, а обычно она живёт с мамой: *is staying*."
      },
      {
       "a": [
        "staying"
       ],
       "why": "Не хватает is: *is staying*."
      }
     ],
     "other": "Нужно is staying.",
     "retry": {
      "q": "My aunt ___ (teach) English at a university. She loves her job.",
      "answers": [
       "teaches"
      ],
      "why": "Это её постоянная работа: *teaches*. -ch → -es.",
      "wrong": [
       {
        "a": [
         "is teaching"
        ],
        "why": "Работа постоянная, не временная: *teaches*."
       },
       {
        "a": [
         "teachs"
        ],
        "why": "После -ch пишем -es: *teaches*."
       },
       {
        "a": [
         "teach"
        ],
        "why": "My aunt — она: нужно -es, *teaches*."
       }
      ],
      "other": "Нужно teaches."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На остановке",
   "hint": "usually, every Saturday, постоянно — Present Simple. this week, right now, пока мама в отъезде — Present Continuous.",
   "items": [
    {
     "names": [
      "Ryan",
      "Olivia"
     ],
     "scene": "Райан и Оливия встретились на автобусной остановке.",
     "lines": [
      {
       "who": 0,
       "t": "Olivia! You don't usually take this bus!"
      },
      {
       "who": 1,
       "t": "I know! I usually ___ to school, but my bike is broken.",
       "opts": [
        {
         "t": "cycle",
         "ok": true,
         "why": "usually — обычно: *cycle*."
        },
        {
         "t": "am cycling",
         "why": "usually — регулярно: Present Simple, *cycle*."
        },
        {
         "t": "cycles",
         "why": "С I — без -s: *cycle*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! So how are you getting to school?"
      },
      {
       "who": 1,
       "t": "This week I ___ the bus with my brother.",
       "opts": [
        {
         "t": "am taking",
         "ok": true,
         "why": "This week — временно: *am taking*."
        },
        {
         "t": "take",
         "why": "This week — временно, пока велосипед сломан: *am taking*."
        },
        {
         "t": "is taking",
         "why": "С I — *am*: am taking."
        }
       ]
      },
      {
       "who": 0,
       "t": "And how's your brother? Is he still in the band?"
      },
      {
       "who": 1,
       "t": "Yes, he ___ the guitar every Saturday at the youth club.",
       "opts": [
        {
         "t": "plays",
         "ok": true,
         "why": "every Saturday — регулярно: *plays*."
        },
        {
         "t": "is playing",
         "why": "every Saturday — регулярно: Present Simple, *plays*."
        },
        {
         "t": "play",
         "why": "He — он: нужно -s, *plays*."
        }
       ]
      }
     ],
     "why": "Обычно, каждую субботу — Present Simple; на этой неделе (временно) — Present Continuous.",
     "retry": {
      "names": [
       "Josh",
       "Amy"
      ],
      "scene": "Джош звонит Эми.",
      "lines": [
       {
        "who": 0,
        "t": "Hi Amy! Where are you?"
       },
       {
        "who": 1,
        "t": "At my gran's. I ___ here this week while Mum is in Spain.",
        "opts": [
         {
          "t": "am staying",
          "ok": true,
          "why": "this week, пока мама в Испании — временно: *am staying*."
         },
         {
          "t": "stay",
          "why": "this week — временно: *am staying*."
         },
         {
          "t": "staying",
          "why": "Без am нельзя: *am staying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it boring?"
       },
       {
        "who": 1,
        "t": "No! Gran ___ in a lovely old house near the sea.",
        "opts": [
         {
          "t": "lives",
          "ok": true,
          "why": "Это её дом — постоянно: *lives*."
         },
         {
          "t": "is living",
          "why": "Бабушка живёт там постоянно, а не временно: *lives*."
         },
         {
          "t": "live",
          "why": "Gran — она: нужно -s, *lives*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sounds great! And what are you two doing now?"
       },
       {
        "who": 1,
        "t": "Right now we ___ a jigsaw puzzle together.",
        "opts": [
         {
          "t": "are doing",
          "ok": true,
          "why": "Right now — прямо сейчас: *are doing*."
         },
         {
          "t": "do",
          "why": "Right now — действие идёт в эту минуту: *are doing*."
         },
         {
          "t": "is doing",
          "why": "С we — *are*: are doing."
         }
        ]
       }
      ],
      "why": "Постоянно — Present Simple (lives); временно и прямо сейчас — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Подбери к каждому предложению объяснение.",
   "hint": "Present Simple — всегда, регулярно, постоянно. Present Continuous — прямо сейчас или временно.",
   "items": [
    {
     "pairs": [
      {
       "l": "My uncle lives in Rome.",
       "r": "It's his home.",
       "why": "lives — постоянно: это его дом."
      },
      {
       "l": "My uncle is living in Rome.",
       "r": "He's there for a year, for work.",
       "why": "is living — временно: он там на год."
      },
      {
       "l": "Dad cooks dinner.",
       "r": "It's his job at home every day.",
       "why": "cooks — регулярно, каждый день."
      },
      {
       "l": "Dad is cooking dinner.",
       "r": "He's in the kitchen right now.",
       "why": "is cooking — прямо сейчас."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Sarah drives to work.",
        "r": "She does it every day.",
        "why": "drives — регулярно."
       },
       {
        "l": "Sarah is driving to work.",
        "r": "She's in her car at the moment.",
        "why": "is driving — прямо сейчас."
       },
       {
        "l": "My cousins speak French.",
        "r": "They grew up in Paris.",
        "why": "speak — умеют всегда."
       },
       {
        "l": "My cousins are speaking French.",
        "r": "Listen — they're talking to the waiter.",
        "why": "are speaking — прямо сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Перепиши предложение по подсказке в скобках. Сокращения (I'm, he's) тоже засчитаем.",
   "hint": "Временно, в эти дни → am / is / are + V-ing. Обычно, каждую неделю → Present Simple (он — с -s).",
   "items": [
    {
     "src": "I usually walk to school. (this week — take the bus)",
     "task": "Начни так: This week I …",
     "answers": [
      "This week I am taking the bus.",
      "This week I'm taking the bus.",
      "This week I am taking the bus to school.",
      "This week I'm taking the bus to school."
     ],
     "why": "this week — временно: *This week I am taking the bus.*",
     "wrong": [
      {
       "a": [
        "This week I take the bus.",
        "This week I take the bus to school."
       ],
       "why": "this week — временно: *am taking*."
      },
      {
       "a": [
        "This week I taking the bus.",
        "This week I taking the bus to school."
       ],
       "why": "Не хватает am: *I am taking*."
      }
     ],
     "other": "This week + I + am + taking + the bus.",
     "retry": {
      "src": "Dad usually works in the office. (these days — work from home)",
      "task": "Начни так: These days Dad …",
      "answers": [
       "These days Dad is working from home.",
       "These days Dad's working from home."
      ],
      "why": "these days — в эти дни: *is working*.",
      "wrong": [
       {
        "a": [
         "These days Dad works from home."
        ],
        "why": "these days — процесс в эти дни: *is working*."
       },
       {
        "a": [
         "These days Dad working from home."
        ],
        "why": "Не хватает is: *Dad is working*."
       }
      ],
      "other": "These days + Dad + is + working + from home."
     }
    },
    {
     "src": "Kate is staying at her aunt's this week. (usually — live with her parents)",
     "task": "Начни так: Kate usually …",
     "answers": [
      "Kate usually lives with her parents."
     ],
     "why": "usually — обычно, постоянно: *lives*.",
     "wrong": [
      {
       "a": [
        "Kate usually is living with her parents.",
        "Kate is usually living with her parents."
       ],
       "why": "usually — постоянно, обычно: Present Simple, *lives*."
      },
      {
       "a": [
        "Kate usually live with her parents."
       ],
       "why": "Kate — она: нужно -s, *lives*."
      }
     ],
     "other": "Kate + usually + lives + with her parents.",
     "retry": {
      "src": "Tom is playing tennis today. (every Saturday — play football)",
      "task": "Начни так: Tom …",
      "answers": [
       "Tom plays football every Saturday."
      ],
      "why": "every Saturday — регулярно: *plays*.",
      "wrong": [
       {
        "a": [
         "Tom is playing football every Saturday."
        ],
        "why": "every Saturday — регулярно: Present Simple, *plays*."
       },
       {
        "a": [
         "Tom play football every Saturday."
        ],
        "why": "Tom — он: нужно -s, *plays*."
       }
      ],
      "other": "Tom + plays + football + every Saturday."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Семья Лео",
   "say": "Прочитай сообщение и реши, верно ли утверждение.",
   "hint": "Present Simple (usually lives, works, always call) — постоянно, регулярно. Present Continuous (this year we're living, these days) — временно.",
   "items": [
    {
     "q": "*Leo:* «My family usually lives in Bristol, but this year we're living in Madrid because of Dad's job. Dad works for a big company. I'm going to a Spanish school and I'm making lots of new friends. On Sundays we always call my grandparents.» Верно ли это?",
     "rows": [
      {
       "s": "Leo's family's home is in Bristol.",
       "ok": true,
       "why": "usually lives in Bristol — их постоянный дом в Бристоле.",
       "brief": "Да: usually lives."
      },
      {
       "s": "The family is in Madrid only for some time.",
       "ok": true,
       "why": "this year we're living — временно, на этот год.",
       "brief": "Да: на год."
      },
      {
       "s": "Leo's dad works for a big company only this year.",
       "ok": false,
       "why": "*works* — Present Simple: это его постоянная работа.",
       "brief": "Нет: постоянно."
      },
      {
       "s": "These days Leo is making new friends.",
       "ok": true,
       "why": "I'm making lots of new friends — в эти дни.",
       "brief": "Да: в эти дни."
      },
      {
       "s": "The family calls the grandparents only this week.",
       "ok": false,
       "why": "*always call … on Sundays* — регулярно, каждое воскресенье.",
       "brief": "Нет: каждое воскресенье."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Present Simple — постоянно и регулярно; Present Continuous — временно, в эти дни.",
     "retry": {
      "q": "*Anna:* «My mum is a doctor — she works at the city hospital. This month she's working nights, so she's sleeping in the daytime. My older brother usually helps me with homework, but these days he's studying for his own exams.» Верно ли это?",
      "rows": [
       {
        "s": "Anna's mum is a doctor.",
        "ok": true,
        "why": "My mum is a doctor.",
        "brief": "Да: врач."
       },
       {
        "s": "Anna's mum always works at night.",
        "ok": false,
        "why": "Только *this month* — временно.",
        "brief": "Нет: только в этом месяце."
       },
       {
        "s": "This month Anna's mum is sleeping in the daytime.",
        "ok": true,
        "why": "she's sleeping in the daytime — пока работает ночью.",
        "brief": "Да: временно."
       },
       {
        "s": "Anna's brother never helps her.",
        "ok": false,
        "why": "*usually helps* — обычно помогает.",
        "brief": "Нет: обычно помогает."
       },
       {
        "s": "At present Anna's brother is busy with his exams.",
        "ok": true,
        "why": "these days he's studying for his own exams.",
        "brief": "Да: в эти дни."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Present Simple — постоянно и регулярно; Present Continuous — временно, в эти дни."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Исправление может состоять из двух слов.",
   "hint": "Временно, сейчас → am / is / are + V-ing. Регулярно, постоянно → Present Simple (он, она — с -s).",
   "items": [
    {
     "s": "This month my dad works in Germany, so we miss him a lot.",
     "bad": 4,
     "fix": [
      "is working"
     ],
     "why": "This month — временно: *is working*.",
     "wrong": [
      {
       "a": [
        "working"
       ],
       "why": "Нужны обе части: *is working*."
      }
     ],
     "pick": {
      "0": "*This month* — подсказка: временно."
     },
     "retry": {
      "s": "Look! Our cat plays with Grandma's wool.",
      "bad": 3,
      "fix": [
       "is playing"
      ],
      "why": "Look! — прямо сейчас: *is playing*.",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "Нужны обе части: *is playing*."
       }
      ],
      "pick": {
       "0": "*Look!* — подсказка: прямо сейчас."
      }
     }
    },
    {
     "s": "My aunt usually walk to work.",
     "bad": 3,
     "fix": [
      "walks"
     ],
     "why": "usually — регулярно, Present Simple; my aunt — она: *walks*.",
     "wrong": [
      {
       "a": [
        "is walking"
       ],
       "why": "usually — регулярно: Present Simple, *walks*."
      }
     ],
     "pick": {
      "2": "*usually* стоит верно — подсказка: регулярно."
     },
     "retry": {
      "s": "My cousin speak four languages.",
      "bad": 2,
      "fix": [
       "speaks"
      ],
      "why": "Умеет говорить — всегда, Present Simple; my cousin — он: *speaks*.",
      "wrong": [
       {
        "a": [
         "is speaking"
        ],
        "why": "Знает языки всегда, а не временно: *speaks*."
       }
      ],
      "pick": {
       "3": "*four languages* — верно: четыре языка."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Simple — всегда, регулярно. Present Continuous — временно, в эти дни.",
   "items": [
    {
     "q": "Четыре предложения — о том, что бывает всегда или регулярно. Одно — о временном. Найди его.",
     "cards": [
      {
       "t": "My aunt works in a bank.",
       "why": "Подходит: постоянная работа — works."
      },
      {
       "t": "We go skiing every winter.",
       "why": "Подходит: every winter — регулярно."
      },
      {
       "t": "Grandpa grows vegetables.",
       "why": "Подходит: это его привычное занятие — grows."
      },
      {
       "t": "Dad usually picks me up after school.",
       "why": "Подходит: usually — обычно."
      },
      {
       "t": "This week my uncle is driving me to school.",
       "why": "Лишнее: this week — временно, Present Continuous.",
       "ok": true
      }
     ],
     "why": "Всегда, регулярно — Present Simple. Временно (this week) — Present Continuous.",
     "retry": {
      "q": "Четыре предложения — о временном или о том, что происходит в эти дни. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "These days I'm reading a lot.",
        "why": "Подходит: these days — в эти дни."
       },
       {
        "t": "My sister is working in a shop this summer.",
        "why": "Подходит: this summer — временно."
       },
       {
        "t": "We're living with Gran for now.",
        "why": "Подходит: for now — пока что, временно."
       },
       {
        "t": "Kate is learning to drive at the moment.",
        "why": "Подходит: at the moment — в этот период."
       },
       {
        "t": "My brother plays the drums.",
        "why": "Лишнее: умеет и играет всегда — Present Simple, plays.",
        "ok": true
       }
      ],
      "why": "Временно, в эти дни — Present Continuous. Всегда (plays the drums) — Present Simple."
     }
    }
   ]
  }
 ]
};
