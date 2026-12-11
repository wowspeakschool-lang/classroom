/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-continuous-uses",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Continuous",
 "title": "Present Continuous: сейчас, в эти дни, временно",
 "video": "10+/10+/13+/Present tenses (review) + character and relationships/Present tenses (review) + character and relationships.mp4",
 "memo": {
  "rule": "*Present Continuous* ({b:am / is / are} + {o:-ing}) говорит о том, что происходит *сейчас* или *в этот период* — и скоро закончится.",
  "table": {
   "head": [
    "Когда",
    "Слова-сигналы",
    "Пример"
   ],
   "rows": [
    [
     "*Прямо сейчас*",
     "{p:now, right now,}\n{p:at the moment,}\n{p:Look! Listen! Shh!}",
     "Shh! The baby {b:is} sleep{o:ing}.\nТихо! Малыш спит."
    ],
    [
     "*В эти дни*\nне обязательно в эту минуту",
     "{p:these days, nowadays,}\n{p:at present, today}",
     "These days I{b:'m} learn{o:ing} to dance.\nСейчас я учусь танцевать."
    ],
    [
     "*Временно*\nненадолго",
     "{p:this week, this month,}\n{p:until Sunday}",
     "My aunt {b:is} stay{o:ing} with us this month.\nТётя гостит у нас в этом месяце."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Look! Grandpa dances with Grandma!",
    "good": "Look! Grandpa is dancing with Grandma!",
    "why": "*Look!* — это происходит прямо сейчас: is dancing."
   },
   {
    "bad": "These days I practise for the concert.",
    "good": "These days I'm practising for the concert.",
    "why": "*These days* — в этот период: am practising."
   },
   {
    "bad": "My cousin stays with us this week.",
    "good": "My cousin is staying with us this week.",
    "why": "Временно, на эту неделю: is staying."
   }
  ],
  "remember": "Видишь *now, at the moment, these days, this week* или *Look! Listen!* — бери {b:am / is / are} + {o:-ing}.",
  "note": "«В эти дни» не значит «в эту минуту»: These days Mia {b:is} organis{o:ing} a party — она занимается этим всю неделю, а сейчас, может, спит.",
  "examples": [
   {
    "en": "Listen! Someone is knocking at the door.",
    "ru": "Слушай! Кто-то стучит в дверь."
   },
   {
    "en": "We're having dinner at the moment. Can I call you back?",
    "ru": "Мы сейчас ужинаем. Можно я тебе перезвоню?"
   },
   {
    "en": "These days Tom is training for the town marathon.",
    "ru": "Сейчас Том готовится к городскому марафону."
   },
   {
    "en": "My grandparents are staying with us for the holidays.",
    "ru": "Бабушка с дедушкой гостят у нас на каникулах."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что происходит?",
   "hint": "*Look! Listen! Shh!*, *now, at the moment* — действие идёт прямо сейчас: *am / is / are* + *-ing*.",
   "items": [
    {
     "q": "Shh! The baby ___. Don't wake her up!",
     "opts": [
      {
       "t": "is sleeping",
       "ok": true,
       "why": "*Shh!* — малыш спит прямо сейчас: *is sleeping*."
      },
      {
       "t": "sleeps",
       "why": "*sleeps* — «вообще спит, обычно». А здесь — прямо сейчас: *is sleeping*."
      },
      {
       "t": "are sleeping",
       "why": "*are* — для многих. Малыш один (she): *is sleeping*."
      }
     ],
     "retry": {
      "q": "Can you call back later? We ___ dinner at the moment.",
      "opts": [
       {
        "t": "are having",
        "ok": true,
        "why": "*at the moment* — прямо сейчас: *are having*."
       },
       {
        "t": "have",
        "why": "*have dinner* — «обычно ужинаем». А *at the moment* — прямо сейчас: *are having*."
       },
       {
        "t": "is having",
        "why": "*We* — нас много: *are having*, а не is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в этот период?",
   "say": "Разложи предложения по столбикам.",
   "hint": "*Look! Listen! Shh! now* — в эту минуту. *These days, this week, this month, until…* — в этот период, временно.",
   "items": [
    {
     "cols": [
      "Прямо сейчас",
      "В этот период, временно"
     ],
     "why": "Прямо сейчас — то, что видим и слышим в момент речи (Look! Listen! now). В этот период — то, что длится какое-то время, но не обязательно в эту минуту (these days, this week, this month).",
     "cards": [
      {
       "t": "Look! Jack is dancing with Mia.",
       "c": 0,
       "why": "*Look!* — видим это прямо сейчас."
      },
      {
       "t": "Mum is working from home this week.",
       "c": 1,
       "why": "*this week* — временно, на эту неделю."
      },
      {
       "t": "Listen! Someone is knocking at the door.",
       "c": 0,
       "why": "*Listen!* — слышим это прямо сейчас."
      },
      {
       "t": "These days I'm learning to play the guitar.",
       "c": 1,
       "why": "*These days* — в этот период, не обязательно в эту минуту."
      },
      {
       "t": "Shh! The speeches are starting.",
       "c": 0,
       "why": "*Shh!* — это начинается прямо сейчас."
      },
      {
       "t": "My aunt is staying with us until the wedding.",
       "c": 1,
       "why": "*until the wedding* — временно, до свадьбы."
      }
     ],
     "retry": {
      "cols": [
       "Прямо сейчас",
       "В этот период, временно"
      ],
      "why": "Прямо сейчас — то, что видим и слышим в момент речи (Look! Listen! now). В этот период — то, что длится какое-то время, но не обязательно в эту минуту (these days, this week, this month).",
      "cards": [
       {
        "t": "Look! The fireworks are starting!",
        "c": 0,
        "why": "*Look!* — видим это прямо сейчас."
       },
       {
        "t": "My brother is living in a student flat this year.",
        "c": 1,
        "why": "*this year* — временно, на этот год."
       },
       {
        "t": "Shh! Grandpa is making a speech.",
        "c": 0,
        "why": "*Shh!* — это происходит прямо сейчас."
       },
       {
        "t": "Nowadays more people are celebrating Halloween.",
        "c": 1,
        "why": "*Nowadays* — в наше время, в этот период."
       },
       {
        "t": "Listen! The band is playing our song.",
        "c": 0,
        "why": "*Listen!* — слышим это прямо сейчас."
       },
       {
        "t": "We're rehearsing for the school play this month.",
        "c": 1,
        "why": "*this month* — временно, в этом месяце."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "*these days, at present, nowadays, at the moment* — сигналы Present Continuous: *am / is / are* + *-ing*.",
   "items": [
    {
     "q": "These days Tom ___ (train) hard for the town marathon.",
     "answers": [
      "is training",
      "'s training"
     ],
     "why": "*These days* — в этот период: Present Continuous, *is training*.",
     "wrong": [
      {
       "a": [
        "trains"
       ],
       "why": "*trains* — «тренируется вообще, обычно». *These days* — в этот период: *is training*."
      },
      {
       "a": [
        "are training"
       ],
       "why": "*Tom* — один (he): *is training*."
      },
      {
       "a": [
        "training"
       ],
       "why": "Пропущено *is*: is training."
      }
     ],
     "other": "Нужен Present Continuous: *is* + глагол с -ing.",
     "retry": {
      "q": "At present my parents ___ (plan) their silver wedding party.",
      "answers": [
       "are planning",
       "'re planning"
      ],
      "why": "*At present* — сейчас, в этот период: *are planning* (plan — n удваиваем).",
      "wrong": [
       {
        "a": [
         "plan"
        ],
        "why": "*plan* — «планируют вообще, обычно». *At present* — в этот период: *are planning*."
       },
       {
        "a": [
         "are planing"
        ],
        "why": "plan — один слог, гласная + согласная: n удваиваем, *planning*."
       },
       {
        "a": [
         "is planning"
        ],
        "why": "*My parents* — их двое (they): *are planning*."
       }
      ],
      "other": "Нужен Present Continuous: *are* + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Прямо сейчас",
   "hint": "Прямо сейчас — после *Right now, At the moment, Listen!*. *this month, this week* — это период, а не эта минута.",
   "items": [
    {
     "task": "Нажми только на глаголы (на слово с -ing), которые описывают действие прямо сейчас, в эту минуту (не в этот период).",
     "text": "My uncle is living with us this month because he is repairing his flat. Right now he is cooking dinner for everyone, and Dad is helping him. Listen! He is singing in the kitchen.",
     "ok": [
      18,
      25,
      30
     ],
     "notes": {
      "3": "*is living with us this month* — временно, в этом месяце, а не в эту минуту.",
      "11": "*is repairing his flat* — ремонт идёт весь этот период, а не в эту минуту: сейчас дядя готовит ужин."
     },
     "why": "Прямо сейчас: *is cooking*, *is helping* (Right now), *is singing* (Listen!). А *is living … this month* и *is repairing* — в этот период.",
     "retry": {
      "task": "Нажми только на глаголы (на слово с -ing), которые описывают действие прямо сейчас, в эту минуту (не в этот период).",
      "text": "This week my sister is practising hard for the school concert. At the moment she is playing the piano in her room. Listen! She is singing too, and our cat is sitting next to her.",
      "ok": [
       16,
       25,
       31
      ],
      "notes": {
       "5": "*This week … is practising* — в этот период, на этой неделе, а не в эту минуту."
      },
      "why": "Прямо сейчас: *is playing* (At the moment), *is singing* и *is sitting* (Listen!). А *This week … is practising* — в этот период."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Видеозвонок",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Происходит сейчас или временно, в этот период, — *am / is / are* + *-ing*. Обычно, всегда — Present Simple.",
   "items": [
    {
     "names": [
      "Dan",
      "Sophie"
     ],
     "scene": "Дэн звонит Софи по видеосвязи. Она отвечает шёпотом.",
     "lines": [
      {
       "who": 0,
       "t": "Hi Sophie! Why are you whispering?"
      },
      {
       "who": 1,
       "t": "Because my baby cousin ___ in the next room.",
       "opts": [
        {
         "t": "is sleeping",
         "ok": true,
         "why": "Малыш спит прямо сейчас — поэтому Софи шепчет: *is sleeping*."
        },
        {
         "t": "sleeps",
         "why": "*sleeps* — «спит вообще, обычно». А здесь — прямо сейчас: *is sleeping*."
        },
        {
         "t": "sleeping",
         "why": "Пропущено *is*: is sleeping."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, sorry! Is your aunt visiting you?"
      },
      {
       "who": 1,
       "t": "Yes, she ___ with us until Sunday. It's my grandma's birthday!",
       "opts": [
        {
         "t": "is staying",
         "ok": true,
         "why": "Временно, до воскресенья: *is staying*."
        },
        {
         "t": "stays",
         "why": "*stays* — «живёт у нас вообще, всегда». А здесь — временно, до воскресенья: *is staying*."
        },
        {
         "t": "are staying",
         "why": "*she* — одна: *is staying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And how is the school play going?"
      },
      {
       "who": 1,
       "t": "Great! These days we ___ every afternoon. The show is next Friday.",
       "opts": [
        {
         "t": "are rehearsing",
         "ok": true,
         "why": "*These days* — в этот период: *are rehearsing*."
        },
        {
         "t": "rehearse",
         "why": "*rehearse* — «репетируем вообще, всегда». *These days* — временно, в этот период: *are rehearsing*."
        },
        {
         "t": "are rehearseing",
         "why": "Немое -e перед -ing убираем: rehears*ing*."
        }
       ]
      }
     ],
     "why": "Прямо сейчас (малыш спит) и временно (тётя гостит до воскресенья, в эти дни репетируем) — Present Continuous.",
     "retry": {
      "names": [
       "Olivia",
       "Max"
      ],
      "scene": "Оливия пишет Максу в мессенджере.",
      "lines": [
       {
        "who": 0,
        "t": "Max, are you free? Let's go to the park!"
       },
       {
        "who": 1,
        "t": "Sorry, I can't. I ___ my little brother at the moment.",
        "opts": [
         {
          "t": "am looking after",
          "ok": true,
          "why": "*at the moment* — прямо сейчас: *am looking after*."
         },
         {
          "t": "look after",
          "why": "*look after* — «присматриваю вообще, всегда». *at the moment* — прямо сейчас: *am looking after*."
         },
         {
          "t": "looking after",
          "why": "Пропущено *am*: I am looking after."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where are your parents?"
       },
       {
        "who": 1,
        "t": "They ___ in Mum's café this week. Her cook is ill.",
        "opts": [
         {
          "t": "are working",
          "ok": true,
          "why": "Временно, на этой неделе: *are working*."
         },
         {
          "t": "work",
          "why": "*work* — «работают там всегда». А здесь — временно, *this week*: *are working*."
         },
         {
          "t": "is working",
          "why": "*They* — их двое: *are working*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! What about Saturday?"
       },
       {
        "who": 1,
        "t": "Saturday is fine. Nowadays I ___ to finish my homework early!",
        "opts": [
         {
          "t": "am trying",
          "ok": true,
          "why": "*Nowadays* — в этот период: *am trying*."
         },
         {
          "t": "try",
          "why": "*try* — «стараюсь вообще, всегда». *Nowadays* — в этот период: *am trying*."
         },
         {
          "t": "am try",
          "why": "После *am* нужен глагол с -ing: *am trying*."
         }
        ]
       }
      ],
      "why": "Прямо сейчас (at the moment) и временно (this week, nowadays) — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Не обычно, а сейчас",
   "hint": "Обычно, регулярно — Present Simple. Сейчас, в этот период — *am / is / are* + *-ing*. Глагол после *is* — без -s.",
   "items": [
    {
     "src": "My brother plays computer games every evening.",
     "task": "Замени every evening на now и перепиши предложение.",
     "answers": [
      "My brother is playing computer games now.",
      "My brother's playing computer games now.",
      "Now my brother is playing computer games.",
      "Now my brother's playing computer games."
     ],
     "why": "*now* — прямо сейчас: Present Continuous, *is playing*.",
     "wrong": [
      {
       "a": [
        "My brother plays computer games now."
       ],
       "why": "С *now* нужен Present Continuous: *is playing*."
      },
      {
       "a": [
        "My brother is plays computer games now."
       ],
       "why": "После *is* — глагол с -ing, без -s: *is playing*."
      },
      {
       "a": [
        "My brother playing computer games now."
       ],
       "why": "Пропущено *is*: is playing."
      }
     ],
     "other": "Начни так: My brother is … — глагол с -ing, в конце now.",
     "retry": {
      "src": "Grandma bakes cakes every weekend.",
      "task": "Замени every weekend на at the moment и перепиши предложение.",
      "answers": [
       "Grandma is baking cakes at the moment.",
       "Grandma's baking cakes at the moment.",
       "At the moment Grandma is baking cakes.",
       "At the moment Grandma's baking cakes."
      ],
      "why": "*at the moment* — прямо сейчас: Present Continuous, *is baking*.",
      "wrong": [
       {
        "a": [
         "Grandma bakes cakes at the moment."
        ],
        "why": "С *at the moment* нужен Present Continuous: *is baking*."
       },
       {
        "a": [
         "Grandma is bakeing cakes at the moment."
        ],
        "why": "Немое -e перед -ing убираем: *baking*."
       },
       {
        "a": [
         "Grandma is bakes cakes at the moment."
        ],
        "why": "После *is* — глагол с -ing: *is baking*."
       }
      ],
      "other": "Начни так: Grandma is … — глагол с -ing, в конце at the moment."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сигналы Present Continuous — *now, at the moment, these days, nowadays, at present, today, this week*. Слова «обычно, каждый день» — сигналы Present Simple.",
   "items": [
    {
     "q": "Какое выражение — НЕ сигнал Present Continuous?",
     "cards": [
      {
       "t": "every day",
       "ok": true,
       "why": "*every day* — «каждый день», регулярно. Это сигнал Present Simple, а не Present Continuous."
      },
      {
       "t": "now",
       "why": "*now* — прямо сейчас: сигнал Present Continuous."
      },
      {
       "t": "at the moment",
       "why": "*at the moment* — в данный момент: сигнал Present Continuous."
      },
      {
       "t": "these days",
       "why": "*these days* — в эти дни, в этот период: сигнал Present Continuous."
      },
      {
       "t": "at present",
       "why": "*at present* — сейчас, в настоящее время: сигнал Present Continuous."
      }
     ],
     "retry": {
      "q": "Какое выражение — НЕ сигнал Present Continuous?",
      "cards": [
       {
        "t": "usually",
        "ok": true,
        "why": "*usually* — «обычно», регулярно. Это сигнал Present Simple, а не Present Continuous."
       },
       {
        "t": "nowadays",
        "why": "*nowadays* — в наше время: сигнал Present Continuous."
       },
       {
        "t": "right now",
        "why": "*right now* — прямо сейчас: сигнал Present Continuous."
       },
       {
        "t": "this week",
        "why": "*this week* — на этой неделе, временно: сигнал Present Continuous."
       },
       {
        "t": "today",
        "why": "*today* — сегодня, в этот день: сигнал Present Continuous."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильную форму (можно двумя словами).",
   "hint": "*Look! Listen!* — значит, это происходит прямо сейчас. Какой глагол стоит не в той форме?",
   "items": [
    {
     "s": "Listen! Somebody knocks at the door.",
     "bad": 2,
     "fix": [
      "is knocking"
     ],
     "why": "*Listen!* — слышим это прямо сейчас: *is knocking*.",
     "wrong": [
      {
       "a": [
        "knocking"
       ],
       "why": "Пропущено *is*: is knocking."
      },
      {
       "a": [
        "are knocking"
       ],
       "why": "*Somebody* — один: *is knocking*."
      }
     ],
     "pick": {
      "0": "*Listen!* на месте — это и есть сигнал «прямо сейчас». Ошибка в глаголе."
     },
     "retry": {
      "s": "Look! The bride arrives at the church.",
      "bad": 3,
      "fix": [
       "is arriving"
      ],
      "why": "*Look!* — видим это прямо сейчас: *is arriving*.",
      "wrong": [
       {
        "a": [
         "is arriveing"
        ],
        "why": "Немое -e перед -ing убираем: *arriving*."
       },
       {
        "a": [
         "arriving"
        ],
        "why": "Пропущено *is*: is arriving."
       }
      ],
      "pick": {
       "0": "*Look!* на месте — это и есть сигнал «прямо сейчас». Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли выбрано время?",
   "hint": "Сейчас, в этот период, временно — *am / is / are* + *-ing*. Обычно, всегда — Present Simple.",
   "items": [
    {
     "q": "Правильно ли выбрана форма глагола?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Mum is cooking the turkey at the moment.",
       "ok": true,
       "why": "Всё верно: *at the moment* — Present Continuous.",
       "brief": "at the moment — is cooking."
      },
      {
       "s": "Look! It snows!",
       "ok": false,
       "why": "*Look!* — прямо сейчас: *It's snowing!*",
       "brief": "Нужно It's snowing."
      },
      {
       "s": "These days I'm reading a great book about festivals.",
       "ok": true,
       "why": "Всё верно: *These days* — в этот период, Present Continuous.",
       "brief": "These days — am reading."
      },
      {
       "s": "Shh! Grandpa sleeps.",
       "ok": false,
       "why": "*Shh!* — прямо сейчас: *Grandpa is sleeping*.",
       "brief": "Нужно is sleeping."
      },
      {
       "s": "My cousins are staying with us this week.",
       "ok": true,
       "why": "Всё верно: временно, *this week* — Present Continuous.",
       "brief": "this week — are staying."
      }
     ],
     "why": "Прямо сейчас (Look! Shh! at the moment), в этот период (these days) и временно (this week) — Present Continuous.",
     "retry": {
      "q": "Правильно ли выбрана форма глагола?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Listen! The choir is singing.",
        "ok": true,
        "why": "Всё верно: *Listen!* — прямо сейчас, Present Continuous.",
        "brief": "Listen! — is singing."
       },
       {
        "s": "At the moment my dad decorates the hall.",
        "ok": false,
        "why": "*At the moment* — прямо сейчас: *my dad is decorating*.",
        "brief": "Нужно is decorating."
       },
       {
        "s": "Nowadays my sister is learning Chinese.",
        "ok": true,
        "why": "Всё верно: *Nowadays* — в этот период, Present Continuous.",
        "brief": "Nowadays — is learning."
       },
       {
        "s": "This month we work on a project about festivals.",
        "ok": false,
        "why": "*This month* — временно: *we're working*.",
        "brief": "Нужно are working."
       },
       {
        "s": "Right now the guests are arriving.",
        "ok": true,
        "why": "Всё верно: *Right now* — Present Continuous.",
        "brief": "Right now — are arriving."
       }
      ],
      "why": "Прямо сейчас (Listen! at the moment, right now), в этот период (nowadays) и временно (this month) — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Временно, в этот период — *am / is / are* + *-ing*. Слова времени (*this month, at the moment*) — в начале или в конце.",
   "items": [
    {
     "ru": "Мой двоюродный брат живёт у нас в этом месяце.",
     "words": [
      "my",
      "cousin",
      "is",
      "staying",
      "with",
      "us",
      "this",
      "month"
     ],
     "extra": [
      "stays"
     ],
     "answer": "My cousin is staying with us this month.",
     "alt": [
      "This month my cousin is staying with us."
     ],
     "why": "Временно, в этом месяце — Present Continuous: *is staying*.",
     "extraWhy": {
      "stays": "*stays* — «живёт у нас всегда». А здесь — временно: *is staying*."
     },
     "wrong": [
      {
       "a": "My cousin staying is with us this month.",
       "why": "Сначала *is*, потом глагол с -ing: is staying."
      }
     ],
     "other": "Начни с My cousin is …, в конце this month.",
     "retry": {
      "ru": "Сейчас мы украшаем зал к школьному празднику.",
      "words": [
       "at",
       "the",
       "moment",
       "we",
       "are",
       "decorating",
       "the",
       "hall",
       "for",
       "the",
       "school",
       "party"
      ],
      "extra": [
       "decorate"
      ],
      "answer": "At the moment we are decorating the hall for the school party.",
      "alt": [
       "We are decorating the hall for the school party at the moment."
      ],
      "why": "*At the moment* — прямо сейчас: Present Continuous, *are decorating*.",
      "extraWhy": {
       "decorate": "*decorate* — «украшаем вообще, обычно». А сейчас — *are decorating*."
      },
      "wrong": [
       {
        "a": "At the moment we decorating are the hall for the school party.",
        "why": "Сначала *are*, потом глагол с -ing: are decorating."
       }
      ],
      "other": "Начни с At the moment, потом we are + глагол с -ing."
     }
    }
   ]
  }
 ]
};
