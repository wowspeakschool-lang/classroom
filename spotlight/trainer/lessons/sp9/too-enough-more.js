/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-too-enough-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "too / enough",
 "title": "too / enough: enough money, too young to drive",
 "memo": {
  "rule": "С существительным {o:enough} стоит *перед* ним: {o:enough} *money*. А после {b:too …} и {o:… enough} часто идёт {g:to + глагол} — «чтобы что-то сделать».",
  "table": {
   "head": [
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*хватает*\n{o:enough} + сущ.",
     "We've got {o:enough} *chairs*.\nСтульев нам хватает."
    ],
    [
     "*не хватает*\n{r:not} … {o:enough} + сущ.",
     "There {r:isn't} {o:enough} *time*.\nВремени не хватает."
    ],
    [
     "*слишком…, чтобы*\n{b:too} + прил. + {g:to} + глагол",
     "He's {b:too} young {g:to drive}.\nОн слишком мал, чтобы водить машину."
    ],
    [
     "*достаточно…, чтобы*\nприл. + {o:enough} + {g:to} + глагол",
     "She's old {o:enough} {g:to vote}.\nОна достаточно взрослая, чтобы голосовать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где стоит enough?",
    "head": [
     "Слово",
     "Место enough",
     "Пример"
    ],
    "rows": [
     [
      "*какой?*\nbig, old, warm",
      "{o:enough} *после*",
      "*big* {o:enough}\nдостаточно большой"
     ],
     [
      "*что?*\nmoney, rooms",
      "{o:enough} *перед*",
      "{o:enough} *rooms*\nдостаточно комнат"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We haven't got money enough.",
    "good": "We haven't got enough money.",
    "why": "С существительным *enough* — *перед* ним."
   },
   {
    "bad": "He's too young driving.",
    "good": "He's too young to drive.",
    "why": "После too / enough — *to + глагол*."
   },
   {
    "bad": "The garden isn't enough big to play football.",
    "good": "The garden isn't big enough to play football.",
    "why": "С прилагательным *enough* — *после* него."
   }
  ],
  "remember": "{o:enough} *после* прилагательного (big {o:enough}), но *перед* существительным ({o:enough} *money*). Дальше — {g:to + глагол}.",
  "note": "Можно и так: We haven't got {o:enough} money {g:to buy} a new car. — У нас не хватает денег, чтобы купить новую машину.",
  "examples": [
   {
    "en": "There aren't enough bedrooms in this house.",
    "ru": "В этом доме не хватает спален."
   },
   {
    "en": "My little sister is too young to stay at home alone.",
    "ru": "Моя младшая сестра слишком мала, чтобы оставаться дома одной."
   },
   {
    "en": "Is the kitchen big enough to have dinner in?",
    "ru": "Кухня достаточно большая, чтобы в ней обедать?"
   },
   {
    "en": "We haven't got enough money to move to the city.",
    "ru": "У нас не хватает денег, чтобы переехать в город."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "С существительным *enough* — перед ним: enough money. После *too …* / *… enough* — *to + глагол*.",
   "items": [
    {
     "q": "We can't have the party here. There aren't ___ chairs.",
     "opts": [
      {
       "t": "enough",
       "ok": true,
       "why": "Стульев *не хватает* — *not enough* + существительное: enough chairs."
      },
      {
       "t": "too",
       "why": "*too* ставят перед прилагательным или наречием, а не перед существительным. Нужно *enough chairs*."
      },
      {
       "t": "very",
       "why": "*very* не ставят перед существительным, и смысл другой. «Не хватает стульев» — *not enough chairs*."
      }
     ],
     "retry": {
      "q": "I can't buy this lamp. I haven't got ___ money.",
      "opts": [
       {
        "t": "enough",
        "ok": true,
        "why": "Денег *не хватает* — *not enough* + существительное: enough money."
       },
       {
        "t": "too",
        "why": "*too* ставят перед прилагательным или наречием, а не перед существительным. Нужно *enough money*."
       },
       {
        "t": "very",
        "why": "*very* не ставят перед существительным, и смысл другой. «Не хватает денег» — *not enough money*."
       }
      ]
     }
    },
    {
     "q": "My sister is only fifteen. She's too young ___ a car.",
     "opts": [
      {
       "t": "to drive",
       "ok": true,
       "why": "«Слишком молода, *чтобы* водить» — после too + прилагательное идёт *to + глагол*."
      },
      {
       "t": "driving",
       "why": "После *too young* не ставят -ing. Нужно *to drive*."
      },
      {
       "t": "drive",
       "why": "После *too young* нужен глагол с *to*: *to drive*."
      }
     ],
     "retry": {
      "q": "It's too cold ___ in the sea today.",
      "opts": [
       {
        "t": "to swim",
        "ok": true,
        "why": "«Слишком холодно, *чтобы* купаться» — после too + прилагательное идёт *to + глагол*."
       },
       {
        "t": "swimming",
        "why": "После *too cold* не ставят -ing. Нужно *to swim*."
       },
       {
        "t": "swim",
        "why": "После *too cold* нужен глагол с *to*: *to swim*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Перед словом или после?",
   "hint": "Существительное (кто? что?) — *enough* перед ним. Прилагательное или наречие (какой? как?) — *enough* после.",
   "items": [
    {
     "cols": [
      "enough + слово (enough money)",
      "слово + enough (big enough)"
     ],
     "cards": [
      {
       "t": "money",
       "c": 0,
       "why": "*money* — существительное: *enough money*."
      },
      {
       "t": "tall",
       "c": 1,
       "why": "*tall* — прилагательное: *tall enough*."
      },
      {
       "t": "time",
       "c": 0,
       "why": "*time* — существительное: *enough time*."
      },
      {
       "t": "warm",
       "c": 1,
       "why": "*warm* — прилагательное: *warm enough*."
      },
      {
       "t": "chairs",
       "c": 0,
       "why": "*chairs* — существительное: *enough chairs*."
      },
      {
       "t": "quickly",
       "c": 1,
       "why": "*quickly* — наречие: *quickly enough*."
      }
     ],
     "why": "С существительным — *enough* перед ним. С прилагательным и наречием — после.",
     "retry": {
      "cols": [
       "enough + слово (enough money)",
       "слово + enough (big enough)"
      ],
      "cards": [
       {
        "t": "rooms",
        "c": 0,
        "why": "*rooms* — существительное: *enough rooms*."
       },
       {
        "t": "old",
        "c": 1,
        "why": "*old* — прилагательное: *old enough*."
       },
       {
        "t": "food",
        "c": 0,
        "why": "*food* — существительное: *enough food*."
       },
       {
        "t": "bright",
        "c": 1,
        "why": "*bright* — прилагательное: *bright enough*."
       },
       {
        "t": "space",
        "c": 0,
        "why": "*space* — существительное: *enough space*."
       },
       {
        "t": "carefully",
        "c": 1,
        "why": "*carefully* — наречие: *carefully enough*."
       }
      ],
      "why": "С существительным — *enough* перед ним. С прилагательным и наречием — после."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши",
   "hint": "*enough* перед существительным. После *too …* и *… enough* — *to* + глагол.",
   "items": [
    {
     "q": "We haven't got ___ (room / enough) for a piano in our flat.",
     "answers": [
      "enough room"
     ],
     "why": "С существительным *enough* — перед ним: *enough room*.",
     "wrong": [
      {
       "a": [
        "room enough"
       ],
       "why": "*enough* ставится *перед* существительным: *enough room*."
      }
     ],
     "other": "Поставь слова в нужном порядке: enough + существительное.",
     "retry": {
      "q": "There isn't ___ (milk / enough) for everyone's tea.",
      "answers": [
       "enough milk"
      ],
      "why": "С существительным *enough* — перед ним: *enough milk*.",
      "wrong": [
       {
        "a": [
         "milk enough"
        ],
        "why": "*enough* ставится *перед* существительным: *enough milk*."
       }
      ],
      "other": "Поставь слова в нужном порядке: enough + существительное."
     }
    },
    {
     "q": "My brother is tall enough ___ (reach) the top shelf.",
     "answers": [
      "to reach"
     ],
     "why": "«Достаточно высокий, *чтобы* достать» — после enough идёт *to + глагол*.",
     "wrong": [
      {
       "a": [
        "reaching"
       ],
       "why": "После *tall enough* не ставят -ing: *to reach*."
      },
      {
       "a": [
        "reach"
       ],
       "why": "После *tall enough* нужен глагол с *to*: *to reach*."
      }
     ],
     "other": "После … enough — to + глагол.",
     "retry": {
      "q": "This box is too heavy ___ (lift).",
      "answers": [
       "to lift"
      ],
      "why": "«Слишком тяжёлая, *чтобы* поднять» — после too + прилагательное идёт *to + глагол*.",
      "wrong": [
       {
        "a": [
         "lifting"
        ],
        "why": "После *too heavy* не ставят -ing: *to lift*."
       },
       {
        "a": [
         "lift"
        ],
        "why": "После *too heavy* нужен глагол с *to*: *to lift*."
       }
      ],
      "other": "После too + прилагательное — to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Вечеринка у Мии",
   "hint": "С существительным — *enough* перед ним; с прилагательным — после. Дальше — *to + глагол*.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия хочет устроить вечеринку дома и советуется с другом.",
     "lines": [
      {
       "who": 1,
       "t": "Is your living room ___ twenty people?",
       "opts": [
        {
         "t": "big enough for",
         "ok": true,
         "why": "С прилагательным *enough* — после него: *big enough*."
        },
        {
         "t": "enough big for",
         "why": "С прилагательным *enough* ставится *после* него: *big enough*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, but we haven't got ___.",
       "opts": [
        {
         "t": "enough chairs",
         "ok": true,
         "why": "С существительным *enough* — перед ним: *enough chairs*."
        },
        {
         "t": "chairs enough",
         "why": "С существительным *enough* ставится *перед* ним: *enough chairs*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No problem. My brother is old enough ___. He can bring some in his car.",
       "opts": [
        {
         "t": "to drive",
         "ok": true,
         "why": "«Достаточно взрослый, *чтобы* водить» — после enough *to + глагол*."
        },
        {
         "t": "driving",
         "why": "После *old enough* не ставят -ing: *to drive*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! But it's too cold ___ the party in the garden.",
       "opts": [
        {
         "t": "to have",
         "ok": true,
         "why": "«Слишком холодно, *чтобы* устраивать» — после too + прилагательное *to + глагол*."
        },
        {
         "t": "having",
         "why": "После *too cold* не ставят -ing: *to have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And will you have ___ to cook for everyone?",
       "opts": [
        {
         "t": "enough time",
         "ok": true,
         "why": "С существительным *enough* — перед ним: *enough time*."
        },
        {
         "t": "time enough",
         "why": "С существительным *enough* ставится *перед* ним: *enough time*."
        }
       ]
      },
      {
       "who": 0,
       "t": "If we start early, yes!"
      }
     ],
     "why": "*enough* + существительное; прилагательное + *enough*; после too / enough — *to + глагол*.",
     "retry": {
      "names": [
       "Dan",
       "Mum"
      ],
      "scene": "Родители уезжают на выходные. Дэн уговаривает маму оставить его дома одного.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, I'm fourteen. I'm old enough ___ at home alone!",
        "opts": [
         {
          "t": "to stay",
          "ok": true,
          "why": "«Достаточно взрослый, *чтобы* остаться» — после enough *to + глагол*."
         },
         {
          "t": "staying",
          "why": "После *old enough* не ставят -ing: *to stay*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Are you sure? Last week you were too busy ___ your room.",
        "opts": [
         {
          "t": "to tidy",
          "ok": true,
          "why": "«Слишком занят, *чтобы* убраться» — после too + прилагательное *to + глагол*."
         },
         {
          "t": "tidying",
          "why": "*too busy tidying* значило бы «был занят уборкой». А мама говорит, что он не убрался: *too busy to tidy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I'll do it this time! And there's ___ in the fridge for two days.",
        "opts": [
         {
          "t": "enough food",
          "ok": true,
          "why": "С существительным *enough* — перед ним: *enough food*."
         },
         {
          "t": "food enough",
          "why": "С существительным *enough* ставится *перед* ним: *enough food*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Hmm. Have you got ___ for the bus?",
        "opts": [
         {
          "t": "enough money",
          "ok": true,
          "why": "С существительным *enough* — перед ним: *enough money*."
         },
         {
          "t": "money enough",
          "why": "С существительным *enough* ставится *перед* ним: *enough money*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And look, I'm tall ___ the top cupboard now!",
        "opts": [
         {
          "t": "enough to reach",
          "ok": true,
          "why": "Сначала *enough* (после прилагательного), потом *to + глагол*: tall *enough to reach*."
         },
         {
          "t": "to reach enough",
          "why": "*enough* стоит сразу после прилагательного, а *to + глагол* — после него: tall *enough to reach*."
         }
        ]
       }
      ],
      "why": "*enough* + существительное; прилагательное + *enough*; после too / enough — *to + глагол*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Наша новая квартира",
   "hint": "Существительное — это предмет (кто? что?): rooms, money. Прилагательное отвечает на вопрос «какой?»: big, quiet.",
   "items": [
    {
     "task": "Нажми на все существительные, перед которыми стоит enough.",
     "text": "Our new flat is great. There are enough rooms for everyone, and the kitchen is big enough for a table. We haven't got enough chairs yet, but Dad says there's enough money to buy some. The street is quiet enough to sleep with the window open.",
     "ok": [
      8,
      24,
      31
     ],
     "notes": {
      "15": "*big* — прилагательное («какая?»), *enough* стоит после него, а не перед.",
      "38": "*quiet* — прилагательное («какая?»), *enough* стоит после него, а не перед."
     },
     "why": "*enough rooms*, *enough chairs*, *enough money* — enough перед существительными. А *big enough*, *quiet enough* — после прилагательных.",
     "retry": {
      "task": "Нажми на все существительные, перед которыми стоит enough.",
      "text": "Gran's cottage is lovely. The garden is large enough for a pool, and there is enough space for a vegetable patch. But there isn't enough light in the living room. The village is too small to have a cinema, and there aren't enough buses to the town.",
      "ok": [
       16,
       25,
       43
      ],
      "notes": {
       "7": "*large* — прилагательное («какой?»), *enough* стоит после него, а не перед.",
       "34": "*too small* — здесь вообще нет enough."
      },
      "why": "*enough space*, *enough light*, *enough buses* — enough перед существительными. А *large enough* — после прилагательного."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "hint": "Не может, потому что «слишком» — *too + прилагательное + to + глагол*. Может, потому что «достаточно» — *прилагательное + enough + to + глагол*.",
   "items": [
    {
     "src": "Jack is very young. He can't drive.",
     "task": "Соедини с too: Jack is too …",
     "answers": [
      "Jack is too young to drive.",
      "Jack's too young to drive."
     ],
     "why": "Не может, потому что слишком молод: *too young to drive*.",
     "wrong": [
      {
       "a": [
        "Jack is too young driving."
       ],
       "why": "После *too young* — *to + глагол*: to drive."
      },
      {
       "a": [
        "Jack is too young drive."
       ],
       "why": "После *too young* нужен глагол с *to*: to drive."
      }
     ],
     "other": "Начни так: Jack is too young … — дальше to + глагол.",
     "retry": {
      "src": "The water is very cold. We can't swim in it.",
      "task": "Соедини с too: The water is too …",
      "answers": [
       "The water is too cold to swim in.",
       "The water is too cold to swim.",
       "The water's too cold to swim in.",
       "The water's too cold to swim."
      ],
      "why": "Не можем, потому что слишком холодно: *too cold to swim (in)*.",
      "wrong": [
       {
        "a": [
         "The water is too cold swimming in.",
         "The water is too cold swimming."
        ],
        "why": "После *too cold* — *to + глагол*: to swim."
       },
       {
        "a": [
         "The water is too cold to swim in it."
        ],
        "why": "*it* в конце не нужно: подлежащее — уже the water. Правильно: *too cold to swim in*."
       }
      ],
      "other": "Начни так: The water is too cold … — дальше to + глагол."
     }
    },
    {
     "src": "Kate is eighteen. She can vote.",
     "task": "Соедини с enough: Kate is old …",
     "answers": [
      "Kate is old enough to vote.",
      "Kate's old enough to vote."
     ],
     "why": "Может, потому что достаточно взрослая: *old enough to vote*.",
     "wrong": [
      {
       "a": [
        "Kate is enough old to vote."
       ],
       "why": "С прилагательным *enough* стоит *после* него: old enough."
      },
      {
       "a": [
        "Kate is old enough voting."
       ],
       "why": "После *old enough* — *to + глагол*: to vote."
      }
     ],
     "other": "Начни так: Kate is old enough … — дальше to + глагол.",
     "retry": {
      "src": "Tom is tall. He can reach the shelf.",
      "task": "Соедини с enough: Tom is tall …",
      "answers": [
       "Tom is tall enough to reach the shelf.",
       "Tom's tall enough to reach the shelf."
      ],
      "why": "Может, потому что достаточно высокий: *tall enough to reach*.",
      "wrong": [
       {
        "a": [
         "Tom is enough tall to reach the shelf."
        ],
        "why": "С прилагательным *enough* стоит *после* него: tall enough."
       },
       {
        "a": [
         "Tom is tall enough reaching the shelf."
        ],
        "why": "После *tall enough* — *to + глагол*: to reach."
       }
      ],
      "other": "Начни так: Tom is tall enough … — дальше to + глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*enough* + существительное (enough money); прилагательное + *enough* (warm enough).",
   "items": [
    {
     "q": "В четырёх фразах enough стоит правильно. Где ошибка?",
     "cards": [
      {
       "t": "enough tall",
       "ok": true,
       "why": "*tall* — прилагательное, *enough* ставится *после* него: tall enough. Здесь ошибка."
      },
      {
       "t": "enough money",
       "why": "*money* — существительное, enough перед ним: верно."
      },
      {
       "t": "warm enough",
       "why": "*warm* — прилагательное, enough после него: верно."
      },
      {
       "t": "enough rooms",
       "why": "*rooms* — существительное, enough перед ним: верно."
      },
      {
       "t": "old enough",
       "why": "*old* — прилагательное, enough после него: верно."
      }
     ],
     "why": "С существительным *enough* — перед, с прилагательным — после.",
     "retry": {
      "q": "В четырёх фразах enough стоит правильно. Где ошибка?",
      "cards": [
       {
        "t": "enough strong",
        "ok": true,
        "why": "*strong* — прилагательное, *enough* ставится *после* него: strong enough. Здесь ошибка."
       },
       {
        "t": "enough food",
        "why": "*food* — существительное, enough перед ним: верно."
       },
       {
        "t": "big enough",
        "why": "*big* — прилагательное, enough после него: верно."
       },
       {
        "t": "enough chairs",
        "why": "*chairs* — существительное, enough перед ним: верно."
       },
       {
        "t": "fast enough",
        "why": "*fast* — наречие, enough после него: верно."
       }
      ],
      "why": "С существительным *enough* — перед, с прилагательным и наречием — после."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*enough* + существительное; *too* + прилагательное; дальше — *to* + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "У нас не хватает денег, чтобы купить новый дом.",
     "words": [
      "we",
      "haven't",
      "got",
      "enough",
      "money",
      "to",
      "buy",
      "a",
      "new",
      "house"
     ],
     "extra": [
      "too"
     ],
     "answer": "We haven't got enough money to buy a new house.",
     "why": "«Не хватает денег» — *not enough money*, «чтобы купить» — *to buy*.",
     "extraWhy": {
      "too": "*too* не ставят перед существительным. «Не хватает денег» — *not enough money*."
     },
     "wrong": [
      {
       "a": "We haven't got money enough to buy a new house.",
       "why": "С существительным *enough* — *перед* ним: enough money."
      }
     ],
     "other": "Начни с We haven't got enough money, потом to buy a new house.",
     "retry": {
      "ru": "В доме не хватает спален для всех нас.",
      "words": [
       "there",
       "aren't",
       "enough",
       "bedrooms",
       "in",
       "the",
       "house",
       "for",
       "all",
       "of",
       "us"
      ],
      "extra": [
       "too"
      ],
      "answer": "There aren't enough bedrooms in the house for all of us.",
      "why": "«Не хватает спален» — *not enough bedrooms*: enough перед существительным.",
      "extraWhy": {
       "too": "*too* не ставят перед существительным. «Не хватает спален» — *not enough bedrooms*."
      },
      "wrong": [
       {
        "a": "There aren't bedrooms enough in the house for all of us.",
        "why": "С существительным *enough* — *перед* ним: enough bedrooms."
       }
      ],
      "other": "Начни с There aren't enough bedrooms, потом in the house for all of us.",
      "alt": [
       "There aren't enough bedrooms for all of us in the house."
      ]
     }
    },
    {
     "ru": "Ты слишком мал, чтобы смотреть этот фильм.",
     "words": [
      "you're",
      "too",
      "young",
      "to",
      "watch",
      "this",
      "film"
     ],
     "extra": [
      "enough"
     ],
     "answer": "You're too young to watch this film.",
     "why": "«Слишком мал, чтобы смотреть» — *too young to watch*.",
     "extraWhy": {
      "enough": "*enough* — «достаточно». А здесь «слишком» — *too young*."
     },
     "wrong": [
      {
       "a": "You're young too to watch this film.",
       "why": "*too* ставится *перед* прилагательным: too young."
      }
     ],
     "other": "Начни с You're too young, потом to watch this film.",
     "retry": {
      "ru": "Мой брат достаточно взрослый, чтобы ездить на автобусе одному.",
      "words": [
       "my",
       "brother",
       "is",
       "old",
       "enough",
       "to",
       "take",
       "the",
       "bus",
       "on",
       "his",
       "own"
      ],
      "extra": [
       "too"
      ],
      "answer": "My brother is old enough to take the bus on his own.",
      "why": "«Достаточно взрослый, чтобы ездить» — *old enough to take*.",
      "extraWhy": {
       "too": "*too* — «слишком». А здесь «достаточно» — *old enough*."
      },
      "wrong": [
       {
        "a": "My brother is enough old to take the bus on his own.",
        "why": "С прилагательным *enough* — *после* него: old enough."
       }
      ],
      "other": "Начни с My brother is old enough, потом to take the bus on his own."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *too …* и *… enough* — всегда *to* + глагол, не -ing.",
   "items": [
    {
     "s": "We don't have enough time doing the shopping today.",
     "bad": 5,
     "fix": [
      "to do"
     ],
     "why": "«Не хватает времени, *чтобы* сделать» — после enough + существительное *to + глагол*: to do.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Нужен глагол с *to*: to do."
      }
     ],
     "pick": {
      "3": "*enough time* — верно: enough перед существительным. Ошибка дальше."
     },
     "retry": {
      "s": "There isn't enough space putting a sofa in this room.",
      "bad": 4,
      "fix": [
       "to put"
      ],
      "why": "«Не хватает места, *чтобы* поставить» — после enough + существительное *to + глагол*: to put.",
      "wrong": [
       {
        "a": [
         "put"
        ],
        "why": "Нужен глагол с *to*: to put."
       }
      ],
      "pick": {
       "2": "*enough space* — верно: enough перед существительным. Ошибка дальше."
      }
     }
    },
    {
     "s": "My little brother is too young going to school.",
     "bad": 6,
     "fix": [
      "to go"
     ],
     "why": "«Слишком мал, *чтобы* ходить» — после too + прилагательное *to + глагол*: to go.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Нужен глагол с *to*: to go."
      }
     ],
     "pick": {
      "4": "*too young* — верно: too перед прилагательным. Ошибка дальше."
     },
     "retry": {
      "s": "Is the lake warm enough swimming in?",
      "bad": 5,
      "fix": [
       "to swim"
      ],
      "why": "«Достаточно тёплое, *чтобы* купаться» — после «прилагательное + enough» идёт *to + глагол*: to swim.",
      "wrong": [
       {
        "a": [
         "swim"
        ],
        "why": "Нужен глагол с *to*: to swim."
       }
      ],
      "pick": {
       "4": "*warm enough* — верно: enough после прилагательного. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь две вещи: где стоит *enough* (перед существительным, после прилагательного) и есть ли *to* перед глаголом.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "There isn't enough hot water for a bath.",
       "ok": true,
       "why": "Всё верно: enough перед существительным — enough hot water.",
       "brief": "enough + существительное."
      },
      {
       "s": "Our flat is too small to have a big party.",
       "ok": true,
       "why": "Всё верно: too + прилагательное + to + глагол.",
       "brief": "too small to have."
      },
      {
       "s": "We haven't got furniture enough for the new house.",
       "ok": false,
       "why": "С существительным *enough* — *перед* ним: *enough furniture*.",
       "brief": "enough furniture."
      },
      {
       "s": "She's old enough to walk to school alone.",
       "ok": true,
       "why": "Всё верно: прилагательное + enough + to + глагол.",
       "brief": "old enough to walk."
      },
      {
       "s": "The coffee is too hot drinking.",
       "ok": false,
       "why": "После too + прилагательное — *to + глагол*: too hot *to drink*.",
       "brief": "too hot to drink."
      },
      {
       "s": "The road is enough wide for two cars.",
       "ok": false,
       "why": "С прилагательным *enough* — *после* него: *wide enough*.",
       "brief": "wide enough."
      }
     ],
     "why": "*enough* + существительное; прилагательное + *enough*; после too / enough — *to + глагол*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Have we got enough plates for everyone?",
        "ok": true,
        "why": "Всё верно: enough перед существительным — enough plates.",
        "brief": "enough + существительное."
       },
       {
        "s": "It's too dark to read in here.",
        "ok": true,
        "why": "Всё верно: too + прилагательное + to + глагол.",
        "brief": "too dark to read."
       },
       {
        "s": "There aren't cupboards enough in the kitchen.",
        "ok": false,
        "why": "С существительным *enough* — *перед* ним: *enough cupboards*.",
        "brief": "enough cupboards."
       },
       {
        "s": "He's strong enough to carry the sofa.",
        "ok": true,
        "why": "Всё верно: прилагательное + enough + to + глагол.",
        "brief": "strong enough to carry."
       },
       {
        "s": "This bag is too heavy carry.",
        "ok": false,
        "why": "После too + прилагательное — *to + глагол*: too heavy *to carry*.",
        "brief": "too heavy to carry."
       },
       {
        "s": "Is your room enough big for two beds?",
        "ok": false,
        "why": "С прилагательным *enough* — *после* него: *big enough*.",
        "brief": "big enough."
       }
      ],
      "why": "*enough* + существительное; прилагательное + *enough*; после too / enough — *to + глагол*."
     }
    }
   ]
  }
 ]
};
