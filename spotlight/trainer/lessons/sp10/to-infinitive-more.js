/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-to-infinitive-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "to + V после слов: the first to arrive, too cold to swim, enough money to buy",
 "memo": {
  "rule": "После некоторых слов второй глагол идёт с {b:to}: *the first* {b:to arrive}, *too* cold {b:to swim}, old *enough* {b:to drive}, *a book* {b:to read}.",
  "table": {
   "title": "Порядковые слова, too и enough",
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*первый, последний*",
     "the {p:first / second / next / last} + {b:to V}",
     "Kate was {p:the first} {b:to arrive}.\nКейт пришла первой."
    ],
    [
     "*слишком…, чтобы*",
     "{p:too} + прил. + {b:to V}",
     "It's {p:too} cold {b:to swim}.\nСлишком холодно, чтобы купаться."
    ],
    [
     "*достаточно…, чтобы*",
     "прил. + {p:enough} + {b:to V}",
     "Ben is old {p:enough} {b:to get} a job.\nБен достаточно взрослый, чтобы работать."
    ],
    [
     "*хватает чего-то*",
     "{p:enough} + сущ. + {b:to V}",
     "I've got {p:enough} money {b:to buy} it.\nМне хватает денег, чтобы это купить."
    ]
   ]
  },
  "tables": [
   {
    "title": "Ещё четыре случая",
    "head": [
     "",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "*после слова-предмета*",
      "сущ. + {b:to V}",
      "I need {p:a book} {b:to read} on the train.\nМне нужна книга, чтобы почитать в поезде."
     ],
     [
      "*для кого*",
      "{g:for} + кто + {b:to V}",
      "It's hard {g:for me} {b:to save} money.\nМне трудно копить деньги."
     ],
     [
      "*вежливая просьба*",
      "{p:so} + прил. + {p:as} {b:to V}",
      "Would you be {p:so kind as} {b:to help} me?\nНе будете ли вы так добры помочь мне?"
     ],
     [
      "*напрасно, неудача*",
      "…, {p:only} {b:to V}",
      "We ran to the shop, {p:only} {b:to find} it closed.\nМы побежали в магазин, но он оказался закрыт."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Kate was the first arriving.",
    "good": "Kate was the first to arrive.",
    "why": "После *the first / last / next* — to + глагол."
   },
   {
    "bad": "Ben is enough old to get a job.",
    "good": "Ben is old enough to get a job.",
    "why": "*enough* ставим после прилагательного."
   },
   {
    "bad": "It's hard for me save money.",
    "good": "It's hard for me to save money.",
    "why": "После for + кто нужно to."
   }
  ],
  "remember": "*enough* — {b:после} прилагательного (old {p:enough}), но {b:перед} существительным ({p:enough} money). А *too* — всегда {b:перед} прилагательным: {p:too} expensive.",
  "note": "*too* = «слишком» → делать *нельзя*: too expensive to buy (купить не получится). *enough* = «достаточно» → делать *можно*. not … enough → снова *нельзя*: not old enough to drive.",
  "examples": [
   {
    "en": "Amy was the last to leave the party.",
    "ru": "Эми ушла с вечеринки последней."
   },
   {
    "en": "These trainers are too expensive for me to buy.",
    "ru": "Эти кроссовки слишком дорогие, мне их не купить."
   },
   {
    "en": "Have you got enough time to help me?",
    "ru": "У тебя хватит времени мне помочь?"
   },
   {
    "en": "I've got a lot of homework to do tonight.",
    "ru": "Мне сегодня вечером надо сделать много домашки."
   },
   {
    "en": "He saved up for months, only to lose the money.",
    "ru": "Он копил несколько месяцев, а потом потерял деньги."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После *the first / last / next*, после *too* + прилагательное и прилагательное + *enough* — to + глагол.",
   "items": [
    {
     "q": "Jo was the first ___ the news about the concert.",
     "opts": [
      {
       "t": "to hear",
       "ok": true,
       "why": "После *the first* — to + глагол: the first *to hear*."
      },
      {
       "t": "hearing",
       "why": "После *the first* -ing не ставят. Нужно: the first *to hear*."
      },
      {
       "t": "hear",
       "why": "Пропущено to: the first *to hear*."
      }
     ],
     "retry": {
      "q": "Max was the last ___ the shop before it closed.",
      "opts": [
       {
        "t": "to leave",
        "ok": true,
        "why": "После *the last* — to + глагол: the last *to leave*."
       },
       {
        "t": "leaving",
        "why": "После *the last* -ing не ставят. Нужно: the last *to leave*."
       },
       {
        "t": "leave",
        "why": "Пропущено to: the last *to leave*."
       }
      ]
     }
    },
    {
     "q": "This jacket is ___ to buy with my pocket money.",
     "opts": [
      {
       "t": "too expensive",
       "ok": true,
       "why": "*too* + прилагательное + to V: «слишком дорогая, чтобы купить»."
      },
      {
       "t": "expensive enough",
       "why": "«Достаточно дорогая, чтобы купить» — бессмыслица: дорогую на карманные деньги как раз *не* купишь. Нужно *too expensive*."
      },
      {
       "t": "enough expensive",
       "why": "*enough* после прилагательного, а не перед ним. И по смыслу нужно *too expensive*: купить не получится."
      }
     ],
     "retry": {
      "q": "These boots are ___ to wear in winter.",
      "opts": [
       {
        "t": "warm enough",
        "ok": true,
        "why": "Прилагательное + *enough*: warm enough — «достаточно тёплые, чтобы носить зимой»."
       },
       {
        "t": "enough warm",
        "why": "*enough* ставят после прилагательного: *warm enough*."
       },
       {
        "t": "too warm",
        "why": "«Слишком тёплые, чтобы носить зимой» — нелогично: зимой тёплое как раз нужно. Нужно *warm enough*."
       }
      ]
     }
    },
    {
     "q": "Have you got ___ to buy a ticket?",
     "opts": [
      {
       "t": "enough money",
       "ok": true,
       "why": "Перед существительным *enough* стоит впереди: *enough money*."
      },
      {
       "t": "money enough",
       "why": "С существительным *enough* ставят перед ним: *enough money*."
      },
      {
       "t": "too money",
       "why": "*too* ставят перед прилагательным, не перед существительным. Нужно: *enough money*."
      }
     ],
     "retry": {
      "q": "We haven't got ___ to finish the project today.",
      "opts": [
       {
        "t": "enough time",
        "ok": true,
        "why": "Перед существительным — *enough time*."
       },
       {
        "t": "time enough",
        "why": "С существительным *enough* ставят перед ним: *enough time*."
       },
       {
        "t": "too time",
        "why": "*too* ставят перед прилагательным, не перед существительным. Нужно: *enough time*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Подумай, что логично: *too* — сделать нельзя, *enough* — можно.",
   "items": [
    {
     "pairs": [
      {
       "l": "Liz is old enough",
       "r": "to stay at home alone.",
       "why": "Достаточно взрослая — значит, может оставаться дома одна."
      },
      {
       "l": "The sofa is too big",
       "r": "to fit through the door.",
       "why": "Слишком большой — значит, в дверь не пройдёт."
      },
      {
       "l": "I haven't got enough money",
       "r": "to pay for the taxi.",
       "why": "Денег не хватает — за такси не заплатить."
      },
      {
       "l": "Tom was the first",
       "r": "to cross the finish line.",
       "why": "the first + to V: первым пересёк финишную черту."
      },
      {
       "l": "I need a magazine",
       "r": "to read on the plane.",
       "why": "Существительное + to V: журнал, чтобы почитать."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Sam is tall enough",
        "r": "to reach the top shelf.",
        "why": "Достаточно высокий — значит, дотянется."
       },
       {
        "l": "The tea is too hot",
        "r": "to drink right now.",
        "why": "Слишком горячий — пить пока нельзя."
       },
       {
        "l": "We've got enough time",
        "r": "to look round the market.",
        "why": "Времени хватает — можно погулять по рынку."
       },
       {
        "l": "Meg was the last",
        "r": "to get on the bus.",
        "why": "the last + to V: последней села в автобус."
       },
       {
        "l": "Have you got a pen",
        "r": "to write with?",
        "why": "Существительное + to V: ручка, чтобы писать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "После *the first / last*, *too / enough*, после существительного и после *for* + кто — *to* + глагол. Впиши оба слова: to + глагол.",
   "items": [
    {
     "q": "Amy was the second ___ (finish) the race.",
     "answers": [
      "to finish"
     ],
     "why": "После *the second* — to + глагол: *to finish*.",
     "wrong": [
      {
       "a": [
        "finishing"
       ],
       "why": "После *the second* -ing не ставят: *to finish*."
      },
      {
       "a": [
        "finish",
        "finished"
       ],
       "why": "Нужна форма с to: *to finish*."
      }
     ],
     "other": "Нужно to + глагол: to finish.",
     "retry": {
      "q": "Who was the last ___ (use) the computer?",
      "answers": [
       "to use"
      ],
      "why": "После *the last* — to + глагол: *to use*.",
      "wrong": [
       {
        "a": [
         "using"
        ],
        "why": "После *the last* -ing не ставят: *to use*."
       },
       {
        "a": [
         "use",
         "used"
        ],
        "why": "Нужна форма с to: *to use*."
       }
      ],
      "other": "Нужно to + глагол: to use."
     }
    },
    {
     "q": "It's important for teenagers ___ (learn) how to manage money.",
     "answers": [
      "to learn"
     ],
     "why": "*for* + кто + *to* + глагол: for teenagers *to learn*.",
     "wrong": [
      {
       "a": [
        "learn"
       ],
       "why": "После for teenagers нужно to: *to learn*."
      },
      {
       "a": [
        "learning"
       ],
       "why": "После for + кто ставят to + глагол, не -ing: *to learn*."
      }
     ],
     "other": "Нужно to + глагол: to learn.",
     "retry": {
      "q": "It's easy for me ___ (spend) all my pocket money in one day.",
      "answers": [
       "to spend"
      ],
      "why": "*for* + кто + *to* + глагол: for me *to spend*.",
      "wrong": [
       {
        "a": [
         "spend"
        ],
        "why": "После for me нужно to: *to spend*."
       },
       {
        "a": [
         "spending"
        ],
        "why": "После for + кто ставят to + глагол, не -ing: *to spend*."
       }
      ],
      "other": "Нужно to + глагол: to spend."
     }
    },
    {
     "q": "I've got a lot of homework ___ (do) this weekend.",
     "answers": [
      "to do"
     ],
     "why": "Существительное + to V: homework *to do* — домашка, которую надо сделать.",
     "wrong": [
      {
       "a": [
        "doing"
       ],
       "why": "После существительного здесь нужно to + глагол: *to do*."
      },
      {
       "a": [
        "do"
       ],
       "why": "Пропущено to: homework *to do*."
      }
     ],
     "other": "Нужно to + глагол: to do.",
     "retry": {
      "q": "She hasn't got anything ___ (wear) to the party.",
      "answers": [
       "to wear"
      ],
      "why": "anything + to V: нечего *надеть*.",
      "wrong": [
       {
        "a": [
         "wearing"
        ],
        "why": "После anything здесь нужно to + глагол: *to wear*."
       },
       {
        "a": [
         "wear"
        ],
        "why": "Пропущено to: anything *to wear*."
       }
      ],
      "other": "Нужно to + глагол: to wear."
     }
    },
    {
     "q": "We hurried to the sale, only ___ (find) that everything had gone.",
     "answers": [
      "to find"
     ],
     "why": "*only* + to V — напрасные усилия: поспешили, а всё уже распродали.",
     "wrong": [
      {
       "a": [
        "finding"
       ],
       "why": "После *only* в этом значении — to + глагол: *to find*."
      },
      {
       "a": [
        "find",
        "found"
       ],
       "why": "Нужно *only to find*: так говорят о неожиданном неприятном результате."
      }
     ],
     "other": "Нужно to + глагол: to find.",
     "retry": {
      "q": "Dan saved up for a new phone, only ___ (lose) it a week later.",
      "answers": [
       "to lose"
      ],
      "why": "*only* + to V — неудачный результат: копил, а потом потерял.",
      "wrong": [
       {
        "a": [
         "losing"
        ],
        "why": "После *only* в этом значении — to + глагол: *to lose*."
       },
       {
        "a": [
         "lose",
         "lost"
        ],
        "why": "Нужно *only to lose*: так говорят о неожиданном неприятном результате."
       }
      ],
      "other": "Нужно to + глагол: to lose."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В торговом центре",
   "hint": "*too* + прилагательное, прилагательное + *enough*, *enough* + существительное. Вежливо: so kind *as to*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Shop assistant"
     ],
     "scene": "Люси выбирает куртку в магазине одежды.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me, would you be so kind ___ me this jacket in a smaller size?",
       "opts": [
        {
         "t": "as to show",
         "ok": true,
         "why": "Вежливая просьба: so kind *as to* + глагол."
        },
        {
         "t": "to show",
         "why": "Пропущено *as*: so kind *as to show*."
        },
        {
         "t": "as showing",
         "why": "После *as* здесь нужно to + глагол: *as to show*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. Here you are. How does it fit?"
      },
      {
       "who": 0,
       "t": "It's nice, but the sleeves are ___ for me.",
       "opts": [
        {
         "t": "too long",
         "ok": true,
         "why": "*too* + прилагательное: рукава *слишком* длинные."
        },
        {
         "t": "long enough",
         "why": "«Достаточно длинные» — тогда бы проблемы не было. Люси жалуется: *too long*."
        },
        {
         "t": "enough long",
         "why": "*enough* ставят после прилагательного, и по смыслу нужно *too long*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We've got a blue one with shorter sleeves."
      },
      {
       "who": 0,
       "t": "Perfect! Hmm… £45. I'm afraid I haven't got ___ it today.",
       "opts": [
        {
         "t": "enough money to buy",
         "ok": true,
         "why": "*enough* + существительное + to V: *enough money to buy*."
        },
        {
         "t": "money enough to buy",
         "why": "С существительным *enough* стоит впереди: *enough money*."
        },
        {
         "t": "enough money buying",
         "why": "После enough money — to + глагол: *to buy*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No problem. The sale starts on Monday. Come early — the first ___ get a free bag!",
       "opts": [
        {
         "t": "customers to arrive",
         "ok": true,
         "why": "the first + (кто) + to V: the first customers *to arrive*."
        },
        {
         "t": "customers arriving",
         "why": "После *the first* — to + глагол: *to arrive*."
        },
        {
         "t": "customers arrive",
         "why": "Пропущено to: the first customers *to arrive*."
        }
       ]
      }
     ],
     "why": "too + прил. + to V; прил. + enough + to V; enough + сущ. + to V; Would you be so kind as to…?",
     "retry": {
      "names": [
       "Mark",
       "Gran"
      ],
      "scene": "Марк с бабушкой в торговом центре ищут подарок маме.",
      "lines": [
       {
        "who": 0,
        "t": "Gran, look at this watch. Do you think Mum will like it? It's ___ for us, though.",
        "opts": [
         {
          "t": "too expensive",
          "ok": true,
          "why": "*too* + прилагательное: *слишком* дорогие для нас."
         },
         {
          "t": "expensive enough",
          "why": "«Достаточно дорогие» — тогда бы не было «though». Нужно *too expensive*."
         },
         {
          "t": "enough expensive",
          "why": "*enough* ставят после прилагательного, и по смыслу нужно *too expensive*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I'm afraid we haven't got ___ it.",
        "opts": [
         {
          "t": "enough money to buy",
          "ok": true,
          "why": "*enough* + существительное + to V: *enough money to buy*."
         },
         {
          "t": "money enough to buy",
          "why": "С существительным *enough* стоит впереди: *enough money*."
         },
         {
          "t": "enough money for buy",
          "why": "После enough money — to + глагол, без for: *to buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about this scarf? It's soft and ___ for winter.",
        "opts": [
         {
          "t": "warm enough",
          "ok": true,
          "why": "Прилагательное + *enough*: *warm enough* — достаточно тёплый."
         },
         {
          "t": "enough warm",
          "why": "*enough* ставят после прилагательного: *warm enough*."
         },
         {
          "t": "too warm",
          "why": "Марк хвалит шарф — «слишком тёплый» здесь не подходит. Нужно *warm enough*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lovely! Excuse me, would you be so kind ___ it for us?",
        "opts": [
         {
          "t": "as to wrap",
          "ok": true,
          "why": "Вежливая просьба: so kind *as to* + глагол."
         },
         {
          "t": "to wrap",
          "why": "Пропущено *as*: so kind *as to wrap*."
         },
         {
          "t": "as wrapping",
          "why": "После *as* здесь нужно to + глагол: *as to wrap*."
         }
        ]
       }
      ],
      "why": "too + прил. + to V; прил. + enough + to V; enough + сущ. + to V; Would you be so kind as to…?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно или нельзя?",
   "hint": "*too* — «слишком» → нельзя. *enough* — «достаточно» → можно. *not … enough* → нельзя.",
   "items": [
    {
     "cols": [
      "Сделать можно",
      "Сделать нельзя"
     ],
     "why": "*enough* → можно; *too* и *not … enough* → нельзя.",
     "cards": [
      {
       "t": "Kate is old enough to stay at home alone.",
       "c": 0,
       "why": "old *enough* — достаточно взрослая: оставаться одной можно."
      },
      {
       "t": "The box is too heavy for me to carry.",
       "c": 1,
       "why": "*too* heavy — слишком тяжёлая: унести нельзя."
      },
      {
       "t": "I'm not tall enough to play basketball well.",
       "c": 1,
       "why": "*not* tall enough — недостаточно высокий: хорошо играть не получится."
      },
      {
       "t": "We've got enough money to buy the tickets.",
       "c": 0,
       "why": "*enough* money — денег хватает: купить можно."
      },
      {
       "t": "It's too late to go shopping now.",
       "c": 1,
       "why": "*too* late — слишком поздно: идти нельзя."
      },
      {
       "t": "The bike is cheap enough for me to buy.",
       "c": 0,
       "why": "cheap *enough* — достаточно дешёвый: купить можно."
      }
     ],
     "retry": {
      "cols": [
       "Сделать можно",
       "Сделать нельзя"
      ],
      "why": "*enough* → можно; *too* и *not … enough* → нельзя.",
      "cards": [
       {
        "t": "Sue is good enough to join the team.",
        "c": 0,
        "why": "good *enough* — достаточно хорошо играет: в команду можно."
       },
       {
        "t": "The water is too cold to swim in.",
        "c": 1,
        "why": "*too* cold — слишком холодная: купаться нельзя."
       },
       {
        "t": "He isn't fast enough to win the race.",
        "c": 1,
        "why": "*isn't* fast enough — недостаточно быстрый: не выиграет."
       },
       {
        "t": "I've got enough time to help you.",
        "c": 0,
        "why": "*enough* time — времени хватает: помочь можно."
       },
       {
        "t": "These jeans are too small for me to wear.",
        "c": 1,
        "why": "*too* small — слишком маленькие: носить нельзя."
       },
       {
        "t": "The room is big enough for a party.",
        "c": 0,
        "why": "big *enough* — достаточно большая: вечеринку устроить можно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "Слишком… → *too* + прил. + to V. Достаточно… → прил. + *enough* + to V. Сокращения (isn't, can't) засчитаем.",
   "items": [
    {
     "src": "The coffee is very hot. I can't drink it.",
     "task": "Используй *too*: The coffee is …",
     "answers": [
      "The coffee is too hot to drink.",
      "The coffee is too hot for me to drink."
     ],
     "why": "*too* + прилагательное + to V: too hot *to drink*. «it» в конце не нужно — кофе уже в начале предложения.",
     "wrong": [
      {
       "a": [
        "The coffee is too hot to drink it.",
        "The coffee is too hot for me to drink it."
       ],
       "why": "Лишнее *it*: кофе уже упомянут в начале. Правильно: too hot to drink."
      },
      {
       "a": [
        "The coffee is too hot for drink.",
        "The coffee is too hot drinking."
       ],
       "why": "После too hot — to + глагол: *to drink*."
      }
     ],
     "other": "Схема: The coffee is too + прилагательное + to + глагол.",
     "retry": {
      "src": "The bag is very heavy. I can't carry it.",
      "task": "Используй *too*: The bag is …",
      "answers": [
       "The bag is too heavy to carry.",
       "The bag is too heavy for me to carry."
      ],
      "why": "*too* + прилагательное + to V: too heavy *to carry*. «it» в конце не нужно — сумка уже в начале предложения.",
      "wrong": [
       {
        "a": [
         "The bag is too heavy to carry it.",
         "The bag is too heavy for me to carry it."
        ],
        "why": "Лишнее *it*: сумка уже упомянута в начале. Правильно: too heavy to carry."
       },
       {
        "a": [
         "The bag is too heavy for carry.",
         "The bag is too heavy carrying."
        ],
        "why": "После too heavy — to + глагол: *to carry*."
       }
      ],
      "other": "Схема: The bag is too + прилагательное + to + глагол."
     }
    },
    {
     "src": "Jack is 16. He can get a part-time job.",
     "task": "Используй *enough*: Jack is old …",
     "answers": [
      "Jack is old enough to get a part-time job."
     ],
     "why": "Прилагательное + *enough* + to V: old enough *to get*.",
     "wrong": [
      {
       "a": [
        "Jack is enough old to get a part-time job."
       ],
       "why": "*enough* ставят после прилагательного: *old enough*."
      },
      {
       "a": [
        "Jack is old enough for get a part-time job.",
        "Jack is old enough getting a part-time job."
       ],
       "why": "После old enough — to + глагол: *to get*."
      }
     ],
     "other": "Схема: Jack is old enough to + глагол …",
     "retry": {
      "src": "Ella is 18. She can vote.",
      "task": "Используй *enough*: Ella is old …",
      "answers": [
       "Ella is old enough to vote."
      ],
      "why": "Прилагательное + *enough* + to V: old enough *to vote*.",
      "wrong": [
       {
        "a": [
         "Ella is enough old to vote."
        ],
        "why": "*enough* ставят после прилагательного: *old enough*."
       },
       {
        "a": [
         "Ella is old enough for vote.",
         "Ella is old enough voting."
        ],
        "why": "После old enough — to + глагол: *to vote*."
       }
      ],
      "other": "Схема: Ella is old enough to + глагол."
     }
    },
    {
     "src": "I have only £5. I can't buy the T-shirt.",
     "task": "Используй *enough*: I haven't got …",
     "answers": [
      "I haven't got enough money to buy the T-shirt.",
      "I have not got enough money to buy the T-shirt."
     ],
     "why": "*enough* + существительное + to V: enough money *to buy*.",
     "wrong": [
      {
       "a": [
        "I haven't got money enough to buy the T-shirt.",
        "I have not got money enough to buy the T-shirt."
       ],
       "why": "С существительным *enough* стоит впереди: *enough money*."
      },
      {
       "a": [
        "I haven't got enough money for buy the T-shirt.",
        "I haven't got enough money buying the T-shirt."
       ],
       "why": "После enough money — to + глагол: *to buy*."
      }
     ],
     "other": "Схема: I haven't got enough money to buy …",
     "retry": {
      "src": "We have only ten minutes. We can't watch the whole film.",
      "task": "Используй *enough*: We haven't got …",
      "answers": [
       "We haven't got enough time to watch the whole film.",
       "We have not got enough time to watch the whole film."
      ],
      "why": "*enough* + существительное + to V: enough time *to watch*.",
      "wrong": [
       {
        "a": [
         "We haven't got time enough to watch the whole film.",
         "We have not got time enough to watch the whole film."
        ],
        "why": "С существительным *enough* стоит впереди: *enough time*."
       },
       {
        "a": [
         "We haven't got enough time for watch the whole film.",
         "We haven't got enough time watching the whole film."
        ],
        "why": "После enough time — to + глагол: *to watch*."
       }
      ],
      "other": "Схема: We haven't got enough time to watch …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глаголы с to",
   "hint": "Ищи глагол сразу после *to*. Если после to идёт место или человек (to the market, to her mum), это «куда / кому», а не глагол.",
   "items": [
    {
     "task": "Нажми на все глаголы, перед которыми стоит to (только сам глагол, без to).",
     "text": "On Saturday Lucy went to the market with her brother. She was the first to arrive at her favourite stall. The scarves there were cheap enough to buy two, so she gave one to her mum. Her brother was too tired to look round, so he went back to the car.",
     "ok": [
      15,
      27,
      42
     ],
     "notes": {
      "6": "to the market — «на рынок», это место, не глагол.",
      "35": "to her mum — «маме», это человек, не глагол.",
      "50": "to the car — «к машине», это место, не глагол."
     },
     "why": "to + глагол здесь стоит после *the first*, *cheap enough*, *too tired*. А *to the market*, *to her mum*, *to the car* — «куда / кому», глагола там нет.",
     "retry": {
      "task": "Нажми на все глаголы, перед которыми стоит to (только сам глагол, без to).",
      "text": "Last week Tom went to the shopping centre with Sam. Tom wanted a new game to play at the weekend, but it was too expensive to buy. Sam was the last to leave the cinema, and then the boys took the bus to the station.",
      "ok": [
       16,
       26,
       32
      ],
      "notes": {
       "6": "shopping centre — «торговый центр», это место, не глагол.",
       "7": "to the shopping centre — «в торговый центр», это место, не глагол.",
       "44": "to the station — «до станции», это место, не глагол."
      },
      "why": "to + глагол здесь стоит после существительного (*a game*), после *too expensive*, после *the last*. А *to the shopping centre*, *to the station* — «куда», глагола там нет."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь, что после *the first / last*, *too / enough* и *for* + кто стоит *to* + глагол.",
   "items": [
    {
     "s": "Kate was the first arriving at the party.",
     "bad": 4,
     "fix": [
      "to arrive"
     ],
     "why": "После *the first* — to + глагол: the first *to arrive*.",
     "wrong": [
      {
       "a": [
        "arrive",
        "arrived"
       ],
       "why": "Нужно to + глагол: *to arrive*."
      }
     ],
     "pick": {
      "3": "*the first* стоит правильно — ошибка в глаголе после него.",
      "1": "*was* стоит правильно."
     },
     "retry": {
      "s": "Who was the last leaving the classroom?",
      "bad": 4,
      "fix": [
       "to leave"
      ],
      "why": "После *the last* — to + глагол: the last *to leave*.",
      "wrong": [
       {
        "a": [
         "leave",
         "left"
        ],
        "why": "Нужно to + глагол: *to leave*."
       }
      ],
      "pick": {
       "3": "*the last* стоит правильно — ошибка в глаголе после него.",
       "1": "*was* стоит правильно."
      }
     }
    },
    {
     "s": "It's too cold for swim in the sea today.",
     "bad": 3,
     "fix": [
      "to"
     ],
     "why": "too + прилагательное + *to* + глагол: too cold *to swim*.",
     "wrong": [
      {
       "a": [
        "for to"
       ],
       "why": "*for to* так не говорят. Нужно просто *to*: too cold to swim."
      }
     ],
     "pick": {
      "1": "*too* стоит правильно: «слишком холодно».",
      "4": "*swim* стоит правильно — ошибка в слове перед ним."
     },
     "retry": {
      "s": "The film was too boring for watch till the end.",
      "bad": 5,
      "fix": [
       "to"
      ],
      "why": "too + прилагательное + *to* + глагол: too boring *to watch*.",
      "wrong": [
       {
        "a": [
         "for to"
        ],
        "why": "*for to* так не говорят. Нужно просто *to*: too boring to watch."
       }
      ],
      "pick": {
       "3": "*too* стоит правильно: «слишком скучный».",
       "6": "*watch* стоит правильно — ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "It's difficult for me save money.",
     "bad": 4,
     "fix": [
      "to save"
     ],
     "why": "for + кто + *to* + глагол: for me *to save*.",
     "wrong": [
      {
       "a": [
        "saving",
        "saved"
       ],
       "why": "После for me нужно to + глагол: *to save*."
      }
     ],
     "pick": {
      "2": "*for me* стоит правильно — после него не хватает to.",
      "1": "*difficult* стоит правильно."
     },
     "retry": {
      "s": "It's important for us learn about money.",
      "bad": 4,
      "fix": [
       "to learn"
      ],
      "why": "for + кто + *to* + глагол: for us *to learn*.",
      "wrong": [
       {
        "a": [
         "learning",
         "learnt",
         "learned"
        ],
        "why": "После for us нужно to + глагол: *to learn*."
       }
      ],
      "pick": {
       "2": "*for us* стоит правильно — после него не хватает to.",
       "1": "*important* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как всё было?",
   "hint": "*only to* + глагол — «но, оказалось…», планы сорвались. *too* — нельзя, *enough* — можно.",
   "items": [
    {
     "q": "*Mia:* «Last Saturday I went to the shopping centre to buy new trainers, only to find that the shop was closed. I was too tired to go anywhere else, so I went home. My brother was kind enough to lend me his old trainers.» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*only to find* — пошла, а магазин оказался закрыт. *too tired to go* — слишком устала, никуда не пошла. *kind enough to lend* — брат одолжил.",
     "rows": [
      {
       "s": "Mia bought new trainers on Saturday.",
       "ok": false,
       "why": "only to find that the shop was closed — магазин оказался закрыт, купить не получилось.",
       "brief": "Магазин был закрыт — не купила."
      },
      {
       "s": "The shop was closed when Mia got there.",
       "ok": true,
       "why": "only to find that the shop was closed — пришла и увидела, что закрыто.",
       "brief": "Да, оказалось закрыто."
      },
      {
       "s": "Mia went to another shop.",
       "ok": false,
       "why": "I was *too tired to go* anywhere else — слишком устала, никуда больше не пошла.",
       "brief": "too tired — не пошла."
      },
      {
       "s": "Mia's brother lent her his trainers.",
       "ok": true,
       "why": "kind *enough to lend* — брат был так добр, что одолжил.",
       "brief": "enough — одолжил."
      }
     ],
     "retry": {
      "q": "*Leo:* «I saved up for three months to buy a new skateboard. On the first day of the sale I was the first to arrive at the shop, only to discover that the skateboard I wanted had already been sold. The other skateboards were too expensive for me to buy.» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*the first to arrive* — пришёл первым. *only to discover* — а нужный скейт уже продали. *too expensive to buy* — другие купить не смог.",
      "rows": [
       {
        "s": "Leo was the first person at the shop.",
        "ok": true,
        "why": "I was *the first to arrive* — пришёл первым.",
        "brief": "Да, первым."
       },
       {
        "s": "Leo bought the skateboard he wanted.",
        "ok": false,
        "why": "only to discover that it had already been sold — его уже продали.",
        "brief": "Уже продали — не купил."
       },
       {
        "s": "Leo could afford one of the other skateboards.",
        "ok": false,
        "why": "*too expensive for me to buy* — слишком дорогие, купить не мог.",
        "brief": "too expensive — не мог."
       },
       {
        "s": "Leo saved money for the skateboard.",
        "ok": true,
        "why": "I saved up for three months — копил три месяца.",
        "brief": "Да, копил."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. После *the first / last* — to + глагол. Вежливо: so kind *as to*.",
   "items": [
    {
     "ru": "Он последним ушёл из магазина.",
     "words": [
      "He",
      "was",
      "the",
      "last",
      "to",
      "leave",
      "the",
      "shop"
     ],
     "extra": [
      "leaving"
     ],
     "extraWhy": {
      "leaving": "После *the last* -ing не ставят: *to leave*."
     },
     "answer": "He was the last to leave the shop.",
     "why": "*the last* + to + глагол: the last *to leave*.",
     "other": "Начни с He was the last …",
     "retry": {
      "ru": "Она первой заметила ошибку.",
      "words": [
       "She",
       "was",
       "the",
       "first",
       "to",
       "notice",
       "the",
       "mistake"
      ],
      "extra": [
       "noticing"
      ],
      "extraWhy": {
       "noticing": "После *the first* -ing не ставят: *to notice*."
      },
      "answer": "She was the first to notice the mistake.",
      "why": "*the first* + to + глагол: the first *to notice*.",
      "other": "Начни с She was the first …"
     }
    },
    {
     "ru": "Не будете ли вы так добры помочь мне с сумками?",
     "words": [
      "Would",
      "you",
      "be",
      "so",
      "kind",
      "as",
      "to",
      "help",
      "me",
      "with",
      "my",
      "bags"
     ],
     "extra": [
      "for"
     ],
     "extraWhy": {
      "for": "*for* здесь не нужен: so kind *as to help*."
     },
     "answer": "Would you be so kind as to help me with my bags?",
     "why": "Вежливая просьба: Would you be *so kind as to* + глагол?",
     "other": "Начни с Would you be so kind …",
     "retry": {
      "ru": "Не будете ли вы так любезны закрыть окно?",
      "words": [
       "Would",
       "you",
       "be",
       "so",
       "kind",
       "as",
       "to",
       "close",
       "the",
       "window"
      ],
      "extra": [
       "that"
      ],
      "extraWhy": {
       "that": "*that* здесь не нужен: so kind *as to close*."
      },
      "answer": "Would you be so kind as to close the window?",
      "why": "Вежливая просьба: Would you be *so kind as to* + глагол?",
      "other": "Начни с Would you be so kind …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Помни: прилагательное + *enough*, но *enough* + существительное; после too/enough/the first — to + глагол.",
   "items": [
    {
     "q": "Четыре предложения построены правильно. Одно — с ошибкой. Найди его.",
     "why": "*enough* стоит после прилагательного: hot *enough*. Перед существительным — наоборот: *enough* time.",
     "cards": [
      {
       "t": "The tea is enough hot to drink.",
       "ok": true,
       "why": "Ошибка: *enough* ставят после прилагательного — hot enough to drink."
      },
      {
       "t": "She's old enough to drive.",
       "why": "Верно: old enough to drive."
      },
      {
       "t": "It's too late to call him.",
       "why": "Верно: too late to call."
      },
      {
       "t": "He was the first to arrive.",
       "why": "Верно: the first to arrive."
      },
      {
       "t": "I've got enough time to help you.",
       "why": "Верно: enough + существительное — enough time."
      }
     ],
     "retry": {
      "q": "Четыре предложения построены правильно. Одно — с ошибкой. Найди его.",
      "why": "Перед существительным *enough* стоит впереди: *enough* money. После прилагательного — наоборот: warm *enough*.",
      "cards": [
       {
        "t": "I haven't got money enough to buy it.",
        "ok": true,
        "why": "Ошибка: с существительным *enough* ставят впереди — enough money."
       },
       {
        "t": "We were the last to leave.",
        "why": "Верно: the last to leave."
       },
       {
        "t": "It's too cold to go out.",
        "why": "Верно: too cold to go out."
       },
       {
        "t": "She's got a lot of work to do.",
        "why": "Верно: существительное + to V — work to do."
       },
       {
        "t": "Is it warm enough to swim?",
        "why": "Верно: warm enough to swim."
       }
      ]
     }
    }
   ]
  }
 ]
};
