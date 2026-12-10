/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-had-to-neednt",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "have to",
 "title": "had to, didn't have to, needn't: «пришлось» и «не нужно»",
 "memo": {
  "rule": "В прошлом «пришлось» — *had to* (и для must, и для have to). «Не нужно было» — *didn't have to*. «Не нужно» сейчас или потом — *needn't* или *don't need to*.",
  "table": {
   "head": [
    "",
    "Пример",
    "Когда"
   ],
   "rows": [
    [
     "{o:had to}",
     "I {o:had to} wait for the bus.\nМне пришлось ждать автобус.",
     "в прошлом: было нужно"
    ],
    [
     "{p:didn't have to}",
     "We {p:didn't have to} pay.\nНам не нужно было платить.",
     "в прошлом: не было нужно"
    ],
    [
     "{b:needn't}\n{b:don't need to}",
     "You {b:needn't} hurry.\nYou {b:don't need to} hurry.\nМожешь не торопиться.",
     "сейчас или потом: не нужно"
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма",
    "head": [
     "",
     "Пример",
     "Помни"
    ],
    "rows": [
     [
      "пришлось",
      "I / she / they {o:had to} go.",
      "*had* — для всех"
     ],
     [
      "не нужно было",
      "I / she / they {p:didn't have to} go.",
      "после didn't — *have*"
     ],
     [
      "не нужно",
      "You / she {b:needn't} go.",
      "без to,\nбез -s"
     ],
     [
      "не нужно",
      "You {b:don't need to} go.\nShe {b:doesn't need to} go.",
      "с *to*; she — doesn't"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We must go to the dentist yesterday.",
    "good": "We had to go to the dentist yesterday.",
    "why": "У must нет прошедшего — *had to*."
   },
   {
    "bad": "She didn't had to wait.",
    "good": "She didn't have to wait.",
    "why": "После didn't — *have*."
   },
   {
    "bad": "You needn't to worry.",
    "good": "You needn't worry.",
    "why": "После *needn't* — без to."
   }
  ],
  "remember": "Вчера, в прошлом — {o:had to} / {p:didn't have to}. Сейчас и потом «не нужно» — {b:needn't} = {b:don't need to} = don't have to.",
  "note": "*didn't have to* говорит только, что нужды не было. Сделал ли человек это — узнаём из продолжения: I didn't have to help, but I did.",
  "examples": [
   {
    "en": "Our car broke down, so we had to walk home.",
    "ru": "Наша машина сломалась, и нам пришлось идти домой пешком."
   },
   {
    "en": "I didn't have to revise much — the test was easy.",
    "ru": "Мне не нужно было много повторять — контрольная была лёгкой."
   },
   {
    "en": "You needn't bring your laptop tomorrow.",
    "ru": "Завтра можешь не приносить ноутбук."
   },
   {
    "en": "She doesn't need to take the exam again.",
    "ru": "Ей не нужно сдавать экзамен ещё раз."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как сказать по-английски?",
   "say": "Разложи русские фразы по столбикам.",
   "hint": "«Пришлось» — had to. «Не нужно было» (в прошлом) — didn't have to. «Не нужно» сейчас или потом — needn't.",
   "items": [
    {
     "cols": [
      "had to — пришлось",
      "didn't have to — не нужно было",
      "needn't — не нужно (сейчас, потом)"
     ],
     "why": "Прошлое: пришлось — had to, не нужно было — didn't have to. Сейчас или потом: не нужно — needn't.",
     "cards": [
      {
       "t": "Вчера мне пришлось ждать час.",
       "c": 0,
       "why": "«Пришлось», вчера — *had to*."
      },
      {
       "t": "Прошлым летом папе пришлось много работать.",
       "c": 0,
       "why": "«Пришлось», прошлым летом — *had to*."
      },
      {
       "t": "В субботу нам не нужно было идти в школу.",
       "c": 1,
       "why": "«Не нужно было» — прошлое: *didn't have to*."
      },
      {
       "t": "Ей не нужно было платить за билет.",
       "c": 1,
       "why": "«Не нужно было» — прошлое: *didn't have to*."
      },
      {
       "t": "Завтра можешь не приходить.",
       "c": 2,
       "why": "«Можно не», завтра — *needn't*."
      },
      {
       "t": "Тебе не нужно волноваться.",
       "c": 2,
       "why": "«Не нужно» сейчас — *needn't*."
      }
     ],
     "retry": {
      "cols": [
       "had to — пришлось",
       "didn't have to — не нужно было",
       "needn't — не нужно (сейчас, потом)"
      ],
      "why": "Прошлое: пришлось — had to, не нужно было — didn't have to. Сейчас или потом: не нужно — needn't.",
      "cards": [
       {
        "t": "Нам пришлось взять такси.",
        "c": 0,
        "why": "«Пришлось» — *had to*."
       },
       {
        "t": "В детстве бабушке приходилось рано вставать.",
        "c": 0,
        "why": "«Приходилось» в прошлом — *had to*."
       },
       {
        "t": "Нам не нужно было надевать форму на экскурсию.",
        "c": 1,
        "why": "«Не нужно было» — прошлое: *didn't have to*."
       },
       {
        "t": "Тому не нужно было повторять — тест был лёгкий.",
        "c": 1,
        "why": "«Не нужно было» — прошлое: *didn't have to*."
       },
       {
        "t": "Можешь не звонить мне вечером.",
        "c": 2,
        "why": "«Можно не», вечером (потом) — *needn't*."
       },
       {
        "t": "Тебе не нужно покупать словарь.",
        "c": 2,
        "why": "«Не нужно» сейчас — *needn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Прошлое — had to / didn't have to. Сейчас или потом — needn't (без to) или don't need to (с to).",
   "items": [
    {
     "q": "Yesterday the bus didn't come, so I ___ walk to school.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "Вчера — прошлое: «пришлось» — *had to*."
      },
      {
       "t": "must",
       "why": "У *must* нет прошедшего времени. О вчерашнем дне — *had to*."
      },
      {
       "t": "have to",
       "why": "*have to* — сейчас. А тут yesterday — нужно *had to*."
      }
     ],
     "retry": {
      "q": "Last night Dad's car broke down, so we ___ take a taxi.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "Last night — прошлое: «пришлось» — *had to*."
       },
       {
        "t": "must",
        "why": "У *must* нет прошедшего времени. О прошлом — *had to*."
       },
       {
        "t": "have to",
        "why": "*have to* — сейчас. А тут last night — нужно *had to*."
       }
      ]
     }
    },
    {
     "q": "The museum was free, so we ___ buy tickets.",
     "opts": [
      {
       "t": "didn't have to",
       "ok": true,
       "why": "Музей был бесплатный — «не нужно было» покупать: *didn't have to*."
      },
      {
       "t": "didn't had to",
       "why": "После didn't — всегда *have*: didn't have to."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно» сейчас или потом. А тут прошлое (was) — *didn't have to*."
      }
     ],
     "retry": {
      "q": "It was sunny yesterday, so Tom ___ take an umbrella.",
      "opts": [
       {
        "t": "didn't have to",
        "ok": true,
        "why": "Вчера было солнечно — «не нужно было» брать зонт: *didn't have to*."
       },
       {
        "t": "didn't had to",
        "why": "После didn't — всегда *have*: didn't have to."
       },
       {
        "t": "doesn't have to",
        "why": "*doesn't have to* — сейчас. А тут yesterday — *didn't have to*."
       }
      ]
     }
    },
    {
     "q": "You ___ come early tomorrow — the lesson starts at ten.",
     "opts": [
      {
       "t": "needn't",
       "ok": true,
       "why": "Завтра — «можно не приходить рано»: *needn't* + глагол без to."
      },
      {
       "t": "needn't to",
       "why": "После *needn't* to не ставят: needn't come."
      },
      {
       "t": "didn't have to",
       "why": "*didn't have to* — о прошлом. А тут tomorrow — *needn't*."
      }
     ],
     "retry": {
      "q": "We ___ buy a new dictionary — we can use an online one.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "«Не нужно» сейчас — *needn't* + глагол без to."
       },
       {
        "t": "needn't to",
        "why": "После *needn't* to не ставят: needn't buy."
       },
       {
        "t": "don't need",
        "why": "С don't нужно *to*: don't need to buy. Без to — ошибка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Почему тебя не было?",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "О прошлом — had to / didn't have to. О том, что сейчас или потом не нужно, — needn't (без to) или don't need to (с to).",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Понедельник. Мия спрашивает Лео, почему он пропустил тренировку в субботу.",
     "lines": [
      {
       "who": 0,
       "t": "Where were you on Saturday, Leo? You missed football practice!"
      },
      {
       "who": 1,
       "t": "Sorry! I ___ look after my little sister. Mum was at work.",
       "opts": [
        {
         "t": "had to",
         "ok": true,
         "why": "Суббота уже прошла: «пришлось» — *had to*."
        },
        {
         "t": "must",
         "why": "У *must* нет прошедшего времени — *had to*."
        },
        {
         "t": "have to",
         "why": "*have to* — сейчас. О субботе — *had to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, OK. In the end we ___ run ten laps — it started to rain and the coach let us go home.",
       "opts": [
        {
         "t": "didn't have to",
         "ok": true,
         "why": "Тренер отпустил — «не нужно было» бегать: *didn't have to*."
        },
        {
         "t": "didn't had to",
         "why": "После didn't — всегда *have*: didn't have to."
        },
        {
         "t": "needn't",
         "why": "*needn't* — о настоящем и будущем. О прошлой субботе — *didn't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! Is there practice on Wednesday?"
      },
      {
       "who": 0,
       "t": "No, you ___ come on Wednesday. The coach is away.",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "В среду (потом) «можно не приходить» — *needn't* + глагол без to."
        },
        {
         "t": "needn't to",
         "why": "После *needn't* to не ставят: needn't come."
        },
        {
         "t": "didn't have to",
         "why": "*didn't have to* — о прошлом. А среда ещё впереди — *needn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Then I ___ worry about my homework — I can do it on Wednesday.",
       "opts": [
        {
         "t": "don't need to",
         "ok": true,
         "why": "«Не нужно волноваться» сейчас — *don't need to* (с to)."
        },
        {
         "t": "don't need",
         "why": "С don't нужно *to*: don't need to worry."
        },
        {
         "t": "needn't to",
         "why": "После *needn't* to не ставят. Можно needn't worry или don't need to worry."
        }
       ]
      }
     ],
     "why": "Суббота прошла — had to, didn't have to. Среда впереди — needn't, don't need to.",
     "retry": {
      "names": [
       "Ann",
       "Max"
      ],
      "scene": "Энн расспрашивает Макса о вчерашней экскурсии в музей.",
      "lines": [
       {
        "who": 0,
        "t": "How was the school trip to the museum yesterday, Max?"
       },
       {
        "who": 1,
        "t": "Great, but we ___ get up at six to catch the coach.",
        "opts": [
         {
          "t": "had to",
          "ok": true,
          "why": "Вчера — прошлое: «пришлось» — *had to*."
         },
         {
          "t": "must",
          "why": "У *must* нет прошедшего времени — *had to*."
         },
         {
          "t": "have to",
          "why": "*have to* — сейчас. О вчерашнем дне — *had to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was it expensive?"
       },
       {
        "who": 1,
        "t": "No, we ___ pay for the tickets. The school paid for everything.",
        "opts": [
         {
          "t": "didn't have to",
          "ok": true,
          "why": "Школа за всё заплатила — «не нужно было» платить: *didn't have to*."
         },
         {
          "t": "didn't had to",
          "why": "После didn't — всегда *have*: didn't have to."
         },
         {
          "t": "needn't",
          "why": "*needn't* — о настоящем и будущем. О вчерашнем дне — *didn't have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "My class is going next week. What about money?"
       },
       {
        "who": 1,
        "t": "You ___ take much. Lunch is free.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Поездка впереди — «можно не брать» много: *needn't* + глагол без to."
         },
         {
          "t": "needn't to",
          "why": "После *needn't* to не ставят: needn't take."
         },
         {
          "t": "didn't have to",
          "why": "*didn't have to* — о прошлом. А поездка Энн ещё впереди — *needn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! So I ___ ask my parents for lots of money.",
        "opts": [
         {
          "t": "don't need to",
          "ok": true,
          "why": "«Не нужно просить» — *don't need to* (с to)."
         },
         {
          "t": "don't need",
          "why": "С don't нужно *to*: don't need to ask."
         },
         {
          "t": "needn't to",
          "why": "После *needn't* to не ставят. Можно needn't ask или don't need to ask."
         }
        ]
       }
      ],
      "why": "Вчера — had to, didn't have to. Следующая неделя — needn't, don't need to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Подсказка в скобках — по-русски.",
   "hint": "Пришлось — had to. Не нужно было — didn't have to. Не нужно (сейчас, потом) — needn't или don't / doesn't need to.",
   "items": [
    {
     "q": "Last summer my brother ___ (пришлось) work in a café.",
     "answers": [
      "had to"
     ],
     "why": "«Пришлось», прошлым летом — *had to*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "У must нет прошедшего времени — *had to*."
      },
      {
       "a": [
        "has to",
        "have to"
       ],
       "why": "Это настоящее время. О прошлом лете — *had to*."
      },
      {
       "a": [
        "had"
       ],
       "why": "Не хватает *to*: had to work."
      }
     ],
     "other": "Нужно «пришлось» — два слова.",
     "retry": {
      "q": "When she was a girl, Grandma ___ (приходилось) walk five kilometres to school.",
      "answers": [
       "had to"
      ],
      "why": "«Приходилось» в прошлом — *had to*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "У must нет прошедшего времени — *had to*."
       },
       {
        "a": [
         "has to",
         "have to"
        ],
        "why": "Это настоящее время. О детстве бабушки — *had to*."
       },
       {
        "a": [
         "had"
        ],
        "why": "Не хватает *to*: had to walk."
       }
      ],
      "other": "Нужно «приходилось» — два слова."
     }
    },
    {
     "q": "The test was easy, so I ___ (не нужно было) revise much.",
     "answers": [
      "didn't have to",
      "did not have to",
      "didn't need to",
      "did not need to"
     ],
     "why": "«Не нужно было» — прошлое: *didn't have to*.",
     "wrong": [
      {
       "a": [
        "didn't had to",
        "did not had to"
       ],
       "why": "После didn't — *have*: didn't have to."
      },
      {
       "a": [
        "needn't",
        "need not"
       ],
       "why": "*needn't* — о настоящем и будущем. О прошлом — *didn't have to*."
      },
      {
       "a": [
        "don't have to",
        "do not have to"
       ],
       "why": "Это настоящее время. Тест был (was) — *didn't have to*."
      }
     ],
     "other": "Нужно «не нужно было» — три слова, начинается с didn't.",
     "retry": {
      "q": "We ___ (не нужно было) wear our uniforms on the school trip.",
      "answers": [
       "didn't have to",
       "did not have to",
       "didn't need to",
       "did not need to"
      ],
      "why": "«Не нужно было» — прошлое: *didn't have to*.",
      "wrong": [
       {
        "a": [
         "didn't had to",
         "did not had to"
        ],
        "why": "После didn't — *have*: didn't have to."
       },
       {
        "a": [
         "needn't",
         "need not"
        ],
        "why": "*needn't* — о настоящем и будущем. О прошлом — *didn't have to*."
       },
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "Это настоящее время. Экскурсия уже была — *didn't have to*."
       }
      ],
      "other": "Нужно «не нужно было» — три слова, начинается с didn't."
     }
    },
    {
     "q": "You ___ (не нужно) bring any food tomorrow — there's a café at the museum.",
     "answers": [
      "needn't",
      "need not",
      "don't need to",
      "do not need to",
      "don't have to",
      "do not have to"
     ],
     "why": "«Не нужно» завтра — *needn't* (или don't need to).",
     "wrong": [
      {
       "a": [
        "needn't to"
       ],
       "why": "После needn't to не ставят — просто *needn't*."
      },
      {
       "a": [
        "don't need",
        "do not need"
       ],
       "why": "С don't нужно *to*: don't need to."
      },
      {
       "a": [
        "didn't have to",
        "did not have to"
       ],
       "why": "Это прошлое. А tomorrow — *needn't*."
      }
     ],
     "other": "Нужно «не нужно»: needn't или don't need to.",
     "retry": {
      "q": "Emma ___ (не нужно) take the exam again — she passed!",
      "answers": [
       "needn't",
       "need not",
       "doesn't need to",
       "does not need to",
       "doesn't have to",
       "does not have to"
      ],
      "why": "«Не нужно» сейчас — *needn't* (или doesn't need to).",
      "wrong": [
       {
        "a": [
         "needn't to"
        ],
        "why": "После needn't to не ставят — просто *needn't*."
       },
       {
        "a": [
         "don't need to",
         "do not need to"
        ],
        "why": "Emma — она (she): *doesn't* need to. Или просто needn't."
       },
       {
        "a": [
         "needs not"
        ],
        "why": "Так не говорят. «Не нужно» — *needn't* (без -s)."
       },
       {
        "a": [
         "didn't have to",
         "did not have to"
        ],
        "why": "Это прошлое. Пересдавать ей не нужно сейчас и потом — *needn't*."
       }
      ],
      "other": "Нужно «не нужно»: needn't или doesn't need to."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "У must нет прошедшего — had to. После had to и didn't have to глагол без -ed. После didn't — have. После needn't — без to.",
   "items": [
    {
     "task": "В рассказе Джека 4 ошибки. Нажми на каждое неправильное слово.",
     "text": "Last week was crazy. On Monday I must stay after school for an extra Maths lesson. On Tuesday my bike broke, so I had to walked to school. Luckily, on Friday we didn't had to go to school at all. Mum says I needn't to worry about the test next week.",
     "ok": [
      7,
      25,
      33,
      44
     ],
     "notes": {
      "7": "О прошлом понедельнике — *had to* stay, у must нет прошедшего.",
      "25": "После *had to* — глагол без -ed: had to *walk*.",
      "33": "После didn't — *have*: didn't have to go.",
      "44": "После *needn't* to не ставят: needn't worry."
     },
     "why": "Прошлое — had to (не must); после had to — walk; после didn't — have; после needn't — без to.",
     "retry": {
      "task": "В рассказе Кейт 4 ошибки. Нажми на каждое неправильное слово.",
      "text": "Yesterday was a terrible day. First, I must get up at five to finish my project. Then I had to ran to the bus stop. In the end we didn't had to hand in the project because the teacher was ill! Now she says we needn't to hurry.",
      "ok": [
       7,
       20,
       30,
       46
      ],
      "notes": {
       "7": "О вчерашнем дне — *had to* get up, у must нет прошедшего.",
       "20": "После *had to* — начальная форма: had to *run*.",
       "30": "После didn't — *have*: didn't have to hand in.",
       "46": "После *needn't* to не ставят: needn't hurry."
      },
      "why": "Прошлое — had to (не must); после had to — run; после didn't — have; после needn't — без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Напиши всё предложение целиком.",
   "hint": "О прошлом — had to + глагол без изменений. needn't — без to.",
   "items": [
    {
     "src": "I have to stay at home today.",
     "task": "Расскажи, что так было вчера: замени today на yesterday.",
     "answers": [
      "I had to stay at home yesterday.",
      "Yesterday I had to stay at home."
     ],
     "why": "Вчера — прошлое: *had to* stay.",
     "wrong": [
      {
       "a": [
        "I must stay at home yesterday."
       ],
       "why": "У must нет прошедшего — *had to*."
      },
      {
       "a": [
        "I had to stayed at home yesterday."
       ],
       "why": "После had to — глагол без -ed: had to *stay*."
      },
      {
       "a": [
        "I have to stay at home yesterday."
       ],
       "why": "Вчера — прошлое: *had to*, а не have to."
      }
     ],
     "other": "Начни так: I had to …",
     "retry": {
      "src": "She has to clean her room today.",
      "task": "Расскажи, что так было вчера: замени today на yesterday.",
      "answers": [
       "She had to clean her room yesterday.",
       "Yesterday she had to clean her room."
      ],
      "why": "Вчера — прошлое: *had to* clean.",
      "wrong": [
       {
        "a": [
         "She must clean her room yesterday."
        ],
        "why": "У must нет прошедшего — *had to*."
       },
       {
        "a": [
         "She had to cleaned her room yesterday."
        ],
        "why": "После had to — глагол без -ed: had to *clean*."
       },
       {
        "a": [
         "She has to clean her room yesterday."
        ],
        "why": "Вчера — прошлое: *had to*, а не has to."
       }
      ],
      "other": "Начни так: She had to …"
     }
    },
    {
     "src": "You don't have to hurry.",
     "task": "Скажи то же самое с needn't.",
     "answers": [
      "You needn't hurry.",
      "You need not hurry."
     ],
     "why": "*needn't* + глагол без to: You needn't hurry.",
     "wrong": [
      {
       "a": [
        "You needn't to hurry."
       ],
       "why": "После needn't to не ставят: needn't *hurry*."
      },
      {
       "a": [
        "You don't needn't hurry."
       ],
       "why": "*needn't* уже само значит «не нужно» — don't не нужен."
      }
     ],
     "other": "Начни так: You needn't …",
     "retry": {
      "src": "We don't have to print the tickets.",
      "task": "Скажи то же самое с needn't.",
      "answers": [
       "We needn't print the tickets.",
       "We need not print the tickets."
      ],
      "why": "*needn't* + глагол без to: We needn't print.",
      "wrong": [
       {
        "a": [
         "We needn't to print the tickets."
        ],
        "why": "После needn't to не ставят: needn't *print*."
       },
       {
        "a": [
         "We don't needn't print the tickets."
        ],
        "why": "*needn't* уже само значит «не нужно» — don't не нужен."
       }
      ],
      "other": "Начни так: We needn't …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит предложение?",
   "say": "Соедини предложение с переводом.",
   "hint": "had to — пришлось; didn't have to — не нужно было; needn't — можно не (сейчас, потом); have to — приходится (сейчас).",
   "items": [
    {
     "pairs": [
      {
       "l": "I had to wait for an hour.",
       "r": "Мне пришлось ждать час.",
       "why": "*had to* — «пришлось», прошлое."
      },
      {
       "l": "I didn't have to wait.",
       "r": "Мне не нужно было ждать.",
       "why": "*didn't have to* — «не нужно было», прошлое."
      },
      {
       "l": "You needn't wait.",
       "r": "Можешь не ждать.",
       "why": "*needn't* — «не нужно, можно не» сейчас или потом."
      },
      {
       "l": "I have to wait.",
       "r": "Мне приходится ждать.",
       "why": "*have to* — «приходится», настоящее."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We had to pay for the tickets.",
        "r": "Нам пришлось заплатить за билеты.",
        "why": "*had to* — «пришлось», прошлое."
       },
       {
        "l": "We didn't have to pay for the tickets.",
        "r": "Нам не нужно было платить за билеты.",
        "why": "*didn't have to* — «не нужно было», прошлое."
       },
       {
        "l": "You needn't pay for the tickets.",
        "r": "Можешь не платить за билеты.",
        "why": "*needn't* — «не нужно, можно не» сейчас или потом."
       },
       {
        "l": "We have to pay for the tickets.",
        "r": "Нам приходится платить за билеты.",
        "why": "*have to* — «приходится», настоящее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "О прошлом — had to, didn't have to (после didn't — have). needn't — без to. don't need — с to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Прошлое — had to / didn't have to; needn't — без to.",
     "rows": [
      {
       "s": "We had to wait for the bus yesterday.",
       "ok": true,
       "why": "Вчера — *had to* wait. Верно.",
       "brief": "had to — верно."
      },
      {
       "s": "I must finish my project last night.",
       "ok": false,
       "why": "О прошлом must не бывает: I *had to* finish my project last night.",
       "brief": "Нужно had to."
      },
      {
       "s": "She didn't have to pay for the trip.",
       "ok": true,
       "why": "«Не нужно было» — *didn't have to*. Верно.",
       "brief": "didn't have to — верно."
      },
      {
       "s": "They didn't had to stay late.",
       "ok": false,
       "why": "После didn't — *have*: They didn't have to stay late.",
       "brief": "Нужно didn't have."
      },
      {
       "s": "You needn't bring a dictionary.",
       "ok": true,
       "why": "*needn't* + глагол без to. Верно.",
       "brief": "needn't bring — верно."
      },
      {
       "s": "He needn't to come tomorrow.",
       "ok": false,
       "why": "После needn't to не ставят: He needn't *come* tomorrow.",
       "brief": "Нужно needn't come."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Прошлое — had to / didn't have to; needn't — без to; don't need — с to.",
      "rows": [
       {
        "s": "Tom had to take the test again.",
        "ok": true,
        "why": "*had to* + глагол без изменений. Верно.",
        "brief": "had to — верно."
       },
       {
        "s": "We must leave early yesterday.",
        "ok": false,
        "why": "О прошлом must не бывает: We *had to* leave early yesterday.",
        "brief": "Нужно had to."
       },
       {
        "s": "I didn't have to get up early on Sunday.",
        "ok": true,
        "why": "«Не нужно было» — *didn't have to*. Верно.",
        "brief": "didn't have to — верно."
       },
       {
        "s": "She didn't had to cook dinner.",
        "ok": false,
        "why": "После didn't — *have*: She didn't have to cook dinner.",
        "brief": "Нужно didn't have."
       },
       {
        "s": "You don't need to call me.",
        "ok": true,
        "why": "*don't need to* + глагол. Верно.",
        "brief": "don't need to — верно."
       },
       {
        "s": "We needn't to buy new books.",
        "ok": false,
        "why": "После needn't to не ставят: We needn't *buy* new books.",
        "brief": "Нужно needn't buy."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "had to и didn't have to — о прошлом. needn't — о настоящем или будущем.",
   "items": [
    {
     "q": "Три предложения — о прошлом, а одно — о настоящем или будущем. Какое лишнее?",
     "why": "had to и didn't have to — прошлое; needn't — сейчас или потом.",
     "cards": [
      {
       "t": "You needn't come tomorrow.",
       "ok": true,
       "why": "*needn't* и tomorrow — это о будущем. Остальные три — о прошлом."
      },
      {
       "t": "We had to come early.",
       "why": "*had to* — прошлое: «пришлось»."
      },
      {
       "t": "She didn't have to come.",
       "why": "*didn't have to* — прошлое: «не нужно было»."
      },
      {
       "t": "They had to come by bus.",
       "why": "*had to* — прошлое: «пришлось»."
      }
     ],
     "retry": {
      "q": "В трёх предложениях что-то пришлось сделать, а в одном — нет. Какое лишнее?",
      "why": "had to — «пришлось»; didn't have to — «не нужно было».",
      "cards": [
       {
        "t": "I didn't have to cook.",
        "ok": true,
        "why": "*didn't have to* — «не нужно было». В остальных — пришлось."
       },
       {
        "t": "I had to cook.",
        "why": "*had to* — «пришлось»."
       },
       {
        "t": "Mum had to cook.",
        "why": "*had to* — «пришлось»."
       },
       {
        "t": "We had to cook dinner.",
        "why": "*had to* — «пришлось»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши правильно.",
   "hint": "У must нет прошедшего времени. После didn't — have.",
   "items": [
    {
     "s": "Yesterday I must go to the dentist.",
     "bad": 2,
     "fix": [
      "had to"
     ],
     "why": "О прошлом must не бывает — *had to*.",
     "wrong": [
      {
       "a": [
        "have to",
        "has to"
       ],
       "why": "Это настоящее. О вчерашнем дне — *had to*."
      },
      {
       "a": [
        "musted",
        "had"
       ],
       "why": "Нужно *had to*: Yesterday I had to go."
      }
     ],
     "retry": {
      "s": "Last week we must write three essays.",
      "bad": 3,
      "fix": [
       "had to"
      ],
      "why": "О прошлом must не бывает — *had to*.",
      "wrong": [
       {
        "a": [
         "have to",
         "has to"
        ],
        "why": "Это настоящее. О прошлой неделе — *had to*."
       },
       {
        "a": [
         "musted",
         "had"
        ],
        "why": "Нужно *had to*: we had to write."
       }
      ]
     }
    },
    {
     "s": "She didn't had to wear a uniform at her old school.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После didn't — всегда *have*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После didn't — *have*, без -s."
      }
     ],
     "retry": {
      "s": "We didn't had to wait long for the doctor.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После didn't — всегда *have*.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "После didn't — *have*."
       }
      ]
     }
    }
   ]
  }
 ]
};
