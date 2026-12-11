/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-vs-past-simple-period",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect vs Past Simple",
 "title": "Present Perfect или Past Simple: закончилось или длится?",
 "memo": {
  "rule": "{b:Past Simple} — действие *закончилось*, его больше нет. {p:Present Perfect} — действие *началось в прошлом и длится до сих пор*. С *for* бывают оба — смотри, продолжается ли оно.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}\nзакончилось",
    "{p:Present Perfect}\nдлится до сих пор"
   ],
   "rows": [
    [
     "*for*",
     "He {b:lived} in Rome *for* five years.\nОн жил в Риме пять лет (теперь не живёт).",
     "He{p:'s lived} in Rome *for* five years.\nОн живёт в Риме пять лет (и сейчас)."
    ],
    [
     "*since*",
     "с since не бывает",
     "We{p:'ve been} friends *since* 2020.\nМы дружим с 2020 года."
    ],
    [
     "?",
     "How long {b:did} you {b:live} there?\nСколько ты там прожил? (уже не живёшь)",
     "How long {p:have} you {p:lived} here?\nСколько ты здесь живёшь?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I know Kate since 2019.",
    "good": "I have known Kate since 2019.",
    "why": "Длится до сих пор (since) → Present Perfect."
   },
   {
    "bad": "Grandad has worked as a pilot for 30 years. Now he's retired.",
    "good": "Grandad worked as a pilot for 30 years. Now he's retired.",
    "why": "Уже не работает — закончилось → Past Simple."
   },
   {
    "bad": "We lived here since 2015.",
    "good": "We have lived here since 2015.",
    "why": "*since* — «с тех пор и до сих пор» → Present Perfect."
   }
  ],
  "remember": "Спроси себя: *это ещё продолжается?* Да → {p:have / has + V3}. Нет, закончилось → {b:вторая форма (V2 / -ed)}.",
  "note": "По-русски то, что длится до сих пор, — настоящее время («Я знаю её три года»), а по-английски — Present Perfect: I've known her for three years.",
  "examples": [
   {
    "en": "Max has played in the school band for two years.",
    "ru": "Макс играет в школьной группе два года (и сейчас)."
   },
   {
    "en": "Max played in the school band for two years.",
    "ru": "Макс играл в школьной группе два года (теперь уже нет)."
   },
   {
    "en": "I've known my best friend since I was five.",
    "ru": "Я знаю свою лучшую подругу с пяти лет."
   },
   {
    "en": "My mum lived in Kazan for ten years, and then she moved to Moscow.",
    "ru": "Мама десять лет жила в Казани, а потом переехала в Москву."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Длится до сих пор — have / has + V3. Закончилось — Past Simple.",
   "items": [
    {
     "q": "Anna ___ in this town since she was born.",
     "opts": [
      {
       "t": "has lived",
       "ok": true,
       "why": "Живёт здесь с рождения и до сих пор → *has lived*."
      },
      {
       "t": "lived",
       "why": "since — до сих пор, а Past Simple — когда всё закончилось. Нужно *has lived*."
      },
      {
       "t": "lives",
       "why": "По-русски «живёт с рождения», а по-английски с since — *has lived*."
      }
     ],
     "retry": {
      "q": "___ this dog for six years. He's part of the family!",
      "opts": [
       {
        "t": "We've had",
        "ok": true,
        "why": "Собака у нас уже шесть лет и сейчас → *We've had*."
       },
       {
        "t": "We had",
        "why": "Собака до сих пор с нами (He's part of the family) → *We've had*."
       },
       {
        "t": "We have",
        "why": "По-русски «у нас шесть лет», а по-английски с for до сих пор — *We've had*."
       }
      ]
     }
    },
    {
     "q": "My grandma ___ a teacher for 40 years. She retired in 2015.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "Ушла на пенсию — это закончилось → Past Simple: *was*."
      },
      {
       "t": "has been",
       "why": "She retired — уже не работает. Закончилось → *was*."
      }
     ],
     "retry": {
      "q": "Tom ___ in Spain for a year when he was a child. Now he lives in London.",
      "opts": [
       {
        "t": "lived",
        "ok": true,
        "why": "Теперь живёт в Лондоне — в Испании закончилось → *lived*."
       },
       {
        "t": "has lived",
        "why": "Now he lives in London — в Испании уже не живёт → *lived*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Закончилось или длится?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Есть подсказка в конце: then we moved, now he's… — значит, закончилось.",
   "items": [
    {
     "cols": [
      "закончилось",
      "длится до сих пор"
     ],
     "cards": [
      {
       "t": "I lived in Sochi for three years, but then we moved.",
       "c": 0,
       "why": "then we moved — уже не живу там → *lived*."
      },
      {
       "t": "She was my best friend at primary school.",
       "c": 0,
       "why": "at primary school — то время прошло → *was*."
      },
      {
       "t": "Dad worked at a bank for ten years. Now he's a teacher.",
       "c": 0,
       "why": "Now he's a teacher — в банке уже не работает → *worked*."
      },
      {
       "t": "I've lived in Sochi for three years — I love it here.",
       "c": 1,
       "why": "I love it here — живу до сих пор → *have lived*."
      },
      {
       "t": "She's been my best friend since primary school.",
       "c": 1,
       "why": "since — до сих пор лучшая подруга → *has been*."
      },
      {
       "t": "Dad has worked at the bank for ten years.",
       "c": 1,
       "why": "Работает до сих пор → *has worked*."
      }
     ],
     "why": "Закончилось — Past Simple (lived, was, worked). Длится до сих пор — Present Perfect (have lived, has been, has worked).",
     "retry": {
      "cols": [
       "закончилось",
       "длится до сих пор"
      ],
      "cards": [
       {
        "t": "Kate had a hamster for two years. Then she gave it to her cousin.",
        "c": 0,
        "why": "Then she gave it — хомяка уже нет → *had*."
       },
       {
        "t": "We were in the choir for a year, and then we left.",
        "c": 0,
        "why": "then we left — уже не поём в хоре → *were*."
       },
       {
        "t": "Grandad played chess for 50 years. He stopped last year.",
        "c": 0,
        "why": "He stopped — уже не играет → *played*."
       },
       {
        "t": "Kate has had her dog for five years.",
        "c": 1,
        "why": "Собака у Кейт до сих пор → *has had*."
       },
       {
        "t": "We've been in the choir since September.",
        "c": 1,
        "why": "since — поём до сих пор → *have been*."
       },
       {
        "t": "Grandad has played chess since he was ten.",
        "c": 1,
        "why": "since — играет до сих пор → *has played*."
       }
      ],
      "why": "Закончилось — Past Simple (had, were, played). Длится до сих пор — Present Perfect (has had, have been, has played)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенький",
   "hint": "Ещё продолжается — have / has + V3. Закончилось — Past Simple. since — только с Present Perfect.",
   "items": [
    {
     "names": [
      "Sophie",
      "Dan"
     ],
     "scene": "Софи знакомится с новеньким в классе — Дэном.",
     "lines": [
      {
       "who": 0,
       "t": "How long ___ in this town, Dan?",
       "opts": [
        {
         "t": "have you lived",
         "ok": true,
         "why": "Дэн живёт здесь сейчас → *have you lived*?"
        },
        {
         "t": "did you live",
         "why": "Дэн живёт здесь до сих пор, а did — когда уже закончилось. Нужно *have you lived*?"
        },
        {
         "t": "do you live",
         "why": "How long до сих пор — не do, а *have you lived*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Only since August. Before that, we ___ in Kazan for six years.",
       "opts": [
        {
         "t": "lived",
         "ok": true,
         "why": "В Казани уже не живут — закончилось → *lived*."
        },
        {
         "t": "have lived",
         "why": "Before that — в Казани уже не живут → Past Simple: *lived*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And how long ___ Max? You two look like old friends!",
       "opts": [
        {
         "t": "have you known",
         "ok": true,
         "why": "Знакомы до сих пор → *have you known*?"
        },
        {
         "t": "do you know",
         "why": "How long до сих пор — не do, а *have you known*?"
        },
        {
         "t": "did you know",
         "why": "Они знакомы и сейчас → *have you known*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "___ friends since we were five. He's my cousin!",
       "opts": [
        {
         "t": "We've been",
         "ok": true,
         "why": "since — дружим до сих пор → *We've been* friends."
        },
        {
         "t": "We were",
         "why": "since и дружба до сих пор → *We've been*, а не were."
        }
       ]
      }
     ],
     "why": "have you lived, have you known, we've been since… — до сих пор; lived in Kazan — закончилось.",
     "retry": {
      "names": [
       "Ella",
       "Ben"
      ],
      "scene": "Элла расспрашивает Бена о его хобби.",
      "lines": [
       {
        "who": 0,
        "t": "How long ___ the drums, Ben?",
        "opts": [
         {
          "t": "have you played",
          "ok": true,
          "why": "Бен играет до сих пор → *have you played*?"
         },
         {
          "t": "did you play",
          "why": "Бен играет до сих пор, а did — когда закончилось. Нужно *have you played*?"
         },
         {
          "t": "do you play",
          "why": "How long до сих пор — не do, а *have you played*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "For three years. Before that I ___ the piano for a year, but I hated it.",
        "opts": [
         {
          "t": "played",
          "ok": true,
          "why": "На пианино уже не играет — закончилось → *played*."
         },
         {
          "t": "have played",
          "why": "Before that — пианино в прошлом → Past Simple: *played*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha! And how long ___ your band?",
        "opts": [
         {
          "t": "have you had",
          "ok": true,
          "why": "Группа есть до сих пор → *have you had*?"
         },
         {
          "t": "do you have",
          "why": "How long до сих пор — не do, а *have you had*?"
         },
         {
          "t": "did you have",
          "why": "Группа есть и сейчас → *have you had*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "___ together since last spring.",
        "opts": [
         {
          "t": "We've been",
          "ok": true,
          "why": "since — вместе до сих пор → *We've been* together."
         },
         {
          "t": "We were",
          "why": "since и до сих пор вместе → *We've been*, а не were."
         }
        ]
       }
      ],
      "why": "have you played, have you had, we've been since… — до сих пор; played the piano — закончилось."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в Past Simple или Present Perfect. Сокращения тоже засчитаем.",
   "hint": "Ещё продолжается — have / has + V3. Закончилось — вторая форма.",
   "items": [
    {
     "q": "I ___ (know) Lily since we were six.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "Знаю с шести лет и до сих пор → *have known*. know → knew → known.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "По-русски «знаю с шести лет», а по-английски с since — *have known*."
      },
      {
       "a": [
        "knew"
       ],
       "why": "since — до сих пор, а knew — когда закончилось. Нужно *have known*."
      },
      {
       "a": [
        "have knew"
       ],
       "why": "После have — третья форма: *known*."
      }
     ],
     "other": "Нужно: have known.",
     "retry": {
      "q": "My parents ___ (be) married for twenty years.",
      "answers": [
       "have been",
       "'ve been"
      ],
      "why": "Женаты двадцать лет и сейчас → *have been* married.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Они женаты до сих пор, а were — когда закончилось. Нужно *have been*."
       },
       {
        "a": [
         "are"
        ],
        "why": "По-русски «женаты двадцать лет», а по-английски с for до сих пор — *have been*."
       },
       {
        "a": [
         "has been"
        ],
        "why": "parents — они → *have*."
       }
      ],
      "other": "Нужно: have been."
     }
    },
    {
     "q": "My grandad ___ (work) as a pilot for 35 years. He stopped in 2020.",
     "answers": [
      "worked"
     ],
     "why": "He stopped — уже не работает, закончилось → *worked*.",
     "wrong": [
      {
       "a": [
        "has worked",
        "'s worked"
       ],
       "why": "He stopped in 2020 — закончилось → Past Simple: *worked*."
      }
     ],
     "other": "Нужно: worked.",
     "retry": {
      "q": "Before I came here, I ___ (study) at a school in Omsk for five years.",
      "answers": [
       "studied"
      ],
      "why": "Before I came here — там уже не учусь, закончилось → *studied*.",
      "wrong": [
       {
        "a": [
         "have studied",
         "'ve studied"
        ],
        "why": "Та школа в прошлом — закончилось → Past Simple: *studied*."
       },
       {
        "a": [
         "studyed"
        ],
        "why": "study → stud*ied*: y меняется на i."
       }
      ],
      "other": "Нужно: studied."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "До сих пор",
   "hint": "До сих пор — have / has + V3. Нажимай на третью форму после have / has.",
   "items": [
    {
     "task": "Нажми на действия, которые длятся *до сих пор* (третья форма после have / has).",
     "text": "My aunt lived in Paris for ten years. She has worked at a big hospital in Moscow since 2021. She has had her cat Bella for six years.",
     "ok": [
      10,
      21
     ],
     "notes": {
      "2": "*lived* — в Париже тётя уже не живёт: это закончилось.",
      "9": "*has* — первая часть. Нажимать нужно на третью форму после него."
     },
     "why": "has worked, has had — длятся до сих пор. lived in Paris — закончилось.",
     "retry": {
      "task": "Нажми на действия, которые длятся *до сих пор* (третья форма после have / has).",
      "text": "My cousin played football for five years, but then he stopped. He has been in the school chess club since September. He has known his chess coach for ages.",
      "ok": [
       13,
       23
      ],
      "notes": {
       "2": "*played* — в футбол кузен уже не играет: это закончилось.",
       "10": "*stopped* — бросил футбол: это было и закончилось.",
       "12": "*has* — первая часть. Нажимать нужно на третью форму после него."
      },
      "why": "has been, has known — длятся до сих пор. played, stopped — закончилось."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Одним предложением",
   "say": "Перескажи одним предложением, как сказано. Сокращения тоже засчитаем.",
   "hint": "Ещё продолжается — have / has + V3 с for / since. Уже закончилось — вторая форма.",
   "items": [
    {
     "src": "Mark moved to London in 2020. He still lives there.",
     "task": "С since: Mark … in London since 2020.",
     "answers": [
      "Mark has lived in London since 2020.",
      "Mark's lived in London since 2020."
     ],
     "why": "Живёт там до сих пор → *Mark has lived* in London since 2020.",
     "wrong": [
      {
       "a": [
        "Mark lived in London since 2020."
       ],
       "why": "since — до сих пор, а lived — закончилось. Нужно *has lived*."
      },
      {
       "a": [
        "Mark lives in London since 2020."
       ],
       "why": "С since — не lives, а *has lived*."
      },
      {
       "a": [
        "Mark have lived in London since 2020."
       ],
       "why": "Mark — он (he) → *has*."
      }
     ],
     "other": "Нужно: Mark has lived in London since 2020.",
     "retry": {
      "src": "I got my bike three years ago. I still have it.",
      "task": "С for: I … my bike for three years.",
      "answers": [
       "I have had my bike for three years.",
       "I've had my bike for three years."
      ],
      "why": "Велосипед у меня до сих пор → *I've had* my bike for three years.",
      "wrong": [
       {
        "a": [
         "I had my bike for three years."
        ],
        "why": "Велосипед до сих пор у меня, а had — когда закончилось. Нужно *have had*."
       },
       {
        "a": [
         "I have my bike for three years."
        ],
        "why": "С for (до сих пор) — не have, а *have had*."
       }
      ],
      "other": "Нужно: I've had my bike for three years."
     }
    },
    {
     "src": "Kate has been in the drama club for two years. (Но в прошлом месяце она ушла.)",
     "task": "Она уже ушла: Kate … in the drama club for two years.",
     "answers": [
      "Kate was in the drama club for two years."
     ],
     "why": "Кейт ушла — это закончилось → Past Simple: *Kate was* in the drama club for two years.",
     "wrong": [
      {
       "a": [
        "Kate has been in the drama club for two years.",
        "Kate's been in the drama club for two years."
       ],
       "why": "Кейт уже ушла — закончилось → *was*."
      },
      {
       "a": [
        "Kate were in the drama club for two years."
       ],
       "why": "Kate — она (she) → *was*."
      }
     ],
     "other": "Нужно: Kate was in the drama club for two years.",
     "retry": {
      "src": "We have lived in a village for five years. (Но потом мы переехали в город.)",
      "task": "Уже переехали: We … in a village for five years.",
      "answers": [
       "We lived in a village for five years."
      ],
      "why": "Уже переехали — закончилось → Past Simple: *We lived* in a village for five years.",
      "wrong": [
       {
        "a": [
         "We have lived in a village for five years.",
         "We've lived in a village for five years."
        ],
        "why": "Мы уже переехали — закончилось → *lived*."
       }
      ],
      "other": "Нужно: We lived in a village for five years."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "since — только Present Perfect. for — оба: смотри, закончилось ли.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I have known Max since primary school.",
       "ok": true,
       "why": "Знаю до сих пор → *have known* + since. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "We live in this flat since 2018.",
       "ok": false,
       "why": "since → *have lived*: We have lived in this flat since 2018.",
       "brief": "Нужно have lived."
      },
      {
       "s": "My grandma was a nurse for 30 years, and then she retired.",
       "ok": true,
       "why": "Ушла на пенсию — закончилось → *was*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Tom has played for our team for two years, but he left last month.",
       "ok": false,
       "why": "Он уже ушёл — закончилось → *played*: Tom played for our team for two years.",
       "brief": "Нужно played."
      },
      {
       "s": "How long have you had your phone?",
       "ok": true,
       "why": "Телефон у тебя до сих пор → *have you had*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "Длится до сих пор — have / has + V3; закончилось — Past Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "She has been my friend for ages.",
        "ok": true,
        "why": "Дружим до сих пор → *has been*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I am here since nine o'clock.",
        "ok": false,
        "why": "since → *have been*: I have been here since nine o'clock.",
        "brief": "Нужно have been."
       },
       {
        "s": "Dad lived in Canada for a year when he was a student.",
        "ok": true,
        "why": "when he was a student — закончилось → *lived*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "They knew each other since 2015.",
        "ok": false,
        "why": "since — до сих пор → *have known*: They have known each other since 2015.",
        "brief": "Нужно have known."
       },
       {
        "s": "How long did you live in Spain before you moved here?",
        "ok": true,
        "why": "В Испании уже не живёшь → *did you live*. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "Длится до сих пор — have / has + V3; закончилось — Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно двумя словами).",
   "hint": "since — значит, длится до сих пор: нужно have / has + V3.",
   "items": [
    {
     "s": "We lived in this house since 2010.",
     "bad": 1,
     "fix": [
      "have lived",
      "'ve lived"
     ],
     "why": "since — живём до сих пор → *have lived*.",
     "wrong": [
      {
       "a": [
        "live"
       ],
       "why": "По-русски «живём с 2010 года», а по-английски с since — *have lived*."
      }
     ],
     "pick": {
      "5": "*since* — на месте. Из-за него и нужен Present Perfect: have lived."
     },
     "retry": {
      "s": "I know Max since we were six.",
      "bad": 1,
      "fix": [
       "have known",
       "'ve known"
      ],
      "why": "since — знаю до сих пор → *have known*.",
      "wrong": [
       {
        "a": [
         "knew"
        ],
        "why": "since — до сих пор, а knew — когда закончилось. Нужно *have known*."
       }
      ],
      "pick": {
       "3": "*since* — на месте. Из-за него и нужен Present Perfect: have known."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини предложение с тем, что оно значит.",
   "hint": "have / has + V3 — до сих пор. Past Simple — уже закончилось.",
   "items": [
    {
     "pairs": [
      {
       "l": "Tom has played the violin for five years.",
       "r": "He still plays it.",
       "why": "has played — играет до сих пор."
      },
      {
       "l": "Tom played the violin for five years.",
       "r": "He doesn't play it any more.",
       "why": "played — закончилось, больше не играет."
      },
      {
       "l": "Ann has lived in Paris for two years.",
       "r": "She still lives there.",
       "why": "has lived — живёт там до сих пор."
      },
      {
       "l": "Ann lived in Paris for two years.",
       "r": "She doesn't live there now.",
       "why": "lived — закончилось, там больше не живёт."
      },
      {
       "l": "We've had this car since 2019.",
       "r": "We still drive it.",
       "why": "have had — машина у нас до сих пор."
      },
      {
       "l": "We had this car for ten years.",
       "r": "We sold it last year.",
       "why": "had — закончилось: машину продали."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mia has worked at the café since June.",
        "r": "She still works there.",
        "why": "has worked — работает до сих пор."
       },
       {
        "l": "Mia worked at the café for a year.",
        "r": "She works somewhere else now.",
        "why": "worked — закончилось, теперь работает в другом месте."
       },
       {
        "l": "I've known Sam for years.",
        "r": "We're still friends.",
        "why": "have known — знакомы и дружим до сих пор."
       },
       {
        "l": "I knew Sam at primary school.",
        "r": "We lost touch later.",
        "why": "knew — закончилось: потом перестали общаться."
       },
       {
        "l": "Dad has been in the band for ages.",
        "r": "He still plays with them.",
        "why": "has been — до сих пор в группе."
       },
       {
        "l": "Dad was in a band when he was young.",
        "r": "He isn't in a band now.",
        "why": "was — закончилось: сейчас не в группе."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "have / has + V3 с for / since — длится до сих пор. Past Simple — закончилось.",
   "items": [
    {
     "q": "В трёх фразах действие длится до сих пор. Где оно закончилось?",
     "cards": [
      {
       "t": "We lived in Rome for a year.",
       "ok": true,
       "why": "Лишнее: *lived* — Past Simple, в Риме уже не живём: закончилось."
      },
      {
       "t": "I've lived here for years.",
       "why": "Подходит: живу здесь до сих пор."
      },
      {
       "t": "She's been my friend since 2020.",
       "why": "Подходит: дружим до сих пор."
      },
      {
       "t": "He's had a dog for ages.",
       "why": "Подходит: собака у него до сих пор."
      }
     ],
     "why": "have lived, has been, has had — до сих пор. lived in Rome — закончилось.",
     "retry": {
      "q": "В трёх фразах действие длится до сих пор. Где оно закончилось?",
      "cards": [
       {
        "t": "He was a pilot for 20 years.",
        "ok": true,
        "why": "Лишнее: *was* — Past Simple, уже не пилот: закончилось."
       },
       {
        "t": "They've known each other since school.",
        "why": "Подходит: знакомы до сих пор."
       },
       {
        "t": "I've been in the club for months.",
        "why": "Подходит: до сих пор в клубе."
       },
       {
        "t": "She has worked here since May.",
        "why": "Подходит: работает здесь до сих пор."
       }
      ],
      "why": "have known, have been, has worked — до сих пор. was a pilot — закончилось."
     }
    }
   ]
  }
 ]
};
