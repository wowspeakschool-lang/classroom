/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-was-were",
 "grade": 6,
 "group": "10+",
 "module": "Module 7 · Now and then",
 "topic": "to be (Past: was/were)",
 "title": "was / were: был, была, были",
 "memo": {
  "rule": "*was / were* — это am / is / are в прошлом: «был, была, было, были». Один человек или предмет — {b:was}, много (и you) — {o:were}.",
  "table": {
   "head": [
    "",
    "*Один (I, he, she, it)*",
    "*Много (we, you, they)*"
   ],
   "rows": [
    [
     "{g:Да}",
     "I {b:was} at home.\nЯ был дома.\nThe toy {b:was} old.\nИгрушка была старой.",
     "We {o:were} at school.\nМы были в школе.\nYou {o:were} late.\nТы опоздал."
    ],
    [
     "{r:Нет}",
     "She {r:wasn't} happy.\nОна не была рада.",
     "They {r:weren't} at home.\nИх не было дома."
    ],
    [
     "{p:Вопрос}",
     "{p:Was} he at the park?\nОн был в парке?",
     "{p:Were} you tired?\nТы устал?"
    ],
    [
     "Ответ",
     "{g:Yes, he was.}\n{r:No, he wasn't.}",
     "{g:Yes, I was.}\n{r:No, I wasn't.}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You was very funny.",
    "good": "You were very funny.",
    "why": "С *you* — всегда *were*, даже если ты один."
   },
   {
    "bad": "The toys was in a box.",
    "good": "The toys were in a box.",
    "why": "Игрушек много → *were*."
   },
   {
    "bad": "Was you at the museum?",
    "good": "Were you at the museum?",
    "why": "В вопросе тоже: you → *Were*."
   }
  ],
  "remember": "Один → {b:was}, много → {o:were}. И запомни: *you* — всегда {o:were}. am / is → was, are → were.",
  "note": "wasn't = was not, weren't = were not. Слова прошлого: yesterday, last week, in 1990, fifty years ago.",
  "examples": [
   {
    "en": "My grandpa's toys were made of wood.",
    "ru": "Игрушки моего дедушки были из дерева."
   },
   {
    "en": "The town was very small fifty years ago.",
    "ru": "Пятьдесят лет назад город был очень маленьким."
   },
   {
    "en": "We weren't at home yesterday.",
    "ru": "Нас вчера не было дома."
   },
   {
    "en": "Were you at the museum last Sunday? — Yes, I was.",
    "ru": "Ты был в музее в прошлое воскресенье? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "was или were?",
   "say": "С какими словами was, а с какими — were?",
   "hint": "Один человек или предмет (I, he, she, it) — was. Много (we, they) и you — were.",
   "items": [
    {
     "cols": [
      "was",
      "were"
     ],
     "why": "I, he, she, it и один предмет — was; we, you, they и много предметов — were.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I was* — я был(а)."
      },
      {
       "t": "you",
       "c": 1,
       "why": "*you were* — даже если «ты» один, всегда were."
      },
      {
       "t": "my grandma",
       "c": 0,
       "why": "Бабушка — одна, она → *was*."
      },
      {
       "t": "the old toys",
       "c": 1,
       "why": "Игрушек много, они → *were*."
      },
      {
       "t": "it",
       "c": 0,
       "why": "*it was* — оно было."
      },
      {
       "t": "Tom and Ann",
       "c": 1,
       "why": "Двое, они → *were*."
      }
     ],
     "retry": {
      "cols": [
       "was",
       "were"
      ],
      "why": "I, he, she, it и один предмет — was; we, you, they и много предметов — were.",
      "cards": [
       {
        "t": "she",
        "c": 0,
        "why": "*she was* — она была."
       },
       {
        "t": "we",
        "c": 1,
        "why": "*we were* — мы были."
       },
       {
        "t": "the town",
        "c": 0,
        "why": "Город — один, it → *was*."
       },
       {
        "t": "my parents",
        "c": 1,
        "why": "Родителей двое, они → *were*."
       },
       {
        "t": "he",
        "c": 0,
        "why": "*he was* — он был."
       },
       {
        "t": "they",
        "c": 1,
        "why": "*they were* — они были."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Один — was, много и you — were. Нет — wasn't / weren't. В прошлом — не is / are.",
   "items": [
    {
     "q": "Fifty years ago this street ___ very quiet.",
     "opts": [
      {
       "t": "was",
       "why": "Улица — одна, и это прошлое (fifty years ago) → *was*.",
       "ok": true
      },
      {
       "t": "were",
       "why": "Улица одна → *was*. were — для многих и для you."
      },
      {
       "t": "is",
       "why": "*fifty years ago* — прошлое → *was*, а не is."
      }
     ],
     "retry": {
      "q": "My grandpa's first bike ___ red. That was in 1960.",
      "opts": [
       {
        "t": "was",
        "why": "Велосипед — один, и это было давно → *was*.",
        "ok": true
       },
       {
        "t": "were",
        "why": "Велосипед один → *was*."
       },
       {
        "t": "is",
        "why": "*in 1960* — прошлое → *was*."
       }
      ]
     }
    },
    {
     "q": "Grandpa's toys ___ very simple. There were no computer games then.",
     "opts": [
      {
       "t": "were",
       "why": "Игрушек много → *were*.",
       "ok": true
      },
      {
       "t": "was",
       "why": "Игрушек много → *were*."
      },
      {
       "t": "wasn't",
       "why": "Игрушек много → *were*, и по смыслу нужно «да»: игрушки были простые."
      }
     ],
     "retry": {
      "q": "Fifty years ago there ___ no computers in my granny's school.",
      "opts": [
       {
        "t": "were",
        "why": "computers — их много → There *were*.",
        "ok": true
       },
       {
        "t": "was",
        "why": "computers — много → *were*."
       },
       {
        "t": "are",
        "why": "*Fifty years ago* — прошлое → *were*."
       }
      ]
     }
    },
    {
     "q": "Sorry, I ___ at the party yesterday. I was ill.",
     "opts": [
      {
       "t": "wasn't",
       "why": "I → *wasn't* (was not).",
       "ok": true
      },
      {
       "t": "weren't",
       "why": "С I — *wasn't*. weren't — для we, you, they."
      },
      {
       "t": "didn't",
       "why": "С to be «не был» — это *wasn't*, без did."
      }
     ],
     "retry": {
      "q": "We ___ at school last Monday. It was a holiday.",
      "opts": [
       {
        "t": "weren't",
        "why": "We → *weren't* (were not).",
        "ok": true
       },
       {
        "t": "wasn't",
        "why": "С we — *weren't*. wasn't — для I, he, she, it."
       },
       {
        "t": "didn't",
        "why": "С to be «не были» — это *weren't*, без did."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши was, were, wasn't или weren't",
   "hint": "Один — was / wasn't, много и you — were / weren't. Смотри, «да» или «нет».",
   "items": [
    {
     "q": "My great-grandparents ___ farmers. They had a lot of cows.",
     "answers": [
      "were"
     ],
     "why": "Прадедушка и прабабушка — они → *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Их двое, они → *were*."
      },
      {
       "a": [
        "are"
       ],
       "why": "Речь о прошлом → *were*."
      }
     ],
     "other": "Они → were.",
     "retry": {
      "q": "In 1995 Mr and Mrs Brown ___ teachers at my dad's school.",
      "answers": [
       "were"
      ],
      "why": "Мистер и миссис Браун — они → *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "Их двое, они → *were*."
       },
       {
        "a": [
         "are"
        ],
        "why": "*In 1995* — прошлое → *were*."
       }
      ],
      "other": "Они → were."
     }
    },
    {
     "q": "Hi, Ben! You ___ at school today. Are you OK?",
     "answers": [
      "weren't",
      "were not"
     ],
     "why": "You → *weren't*: «тебя не было».",
     "wrong": [
      {
       "a": [
        "wasn't",
        "was not"
       ],
       "why": "С you — всегда *weren't*."
      },
      {
       "a": [
        "were"
       ],
       "why": "По смыслу «тебя не было» → *weren't*."
      }
     ],
     "other": "You → weren't.",
     "retry": {
      "q": "You ___ at the cinema last night. Where were you?",
      "answers": [
       "weren't",
       "were not"
      ],
      "why": "You → *weren't*: «тебя не было».",
      "wrong": [
       {
        "a": [
         "wasn't",
         "was not"
        ],
        "why": "С you — всегда *weren't*."
       },
       {
        "a": [
         "were"
        ],
        "why": "По смыслу «тебя не было» → *weren't*."
       }
      ],
      "other": "You → weren't."
     }
    },
    {
     "q": "When my granny was little, this doll ___ her favourite toy.",
     "answers": [
      "was"
     ],
     "why": "Кукла — одна → *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "Кукла одна → *was*."
      },
      {
       "a": [
        "is"
       ],
       "why": "*When my granny was little* — в детстве, прошлое → *was*."
      }
     ],
     "other": "Один предмет → was.",
     "retry": {
      "q": "In 1950 a ticket for the cinema ___ very cheap.",
      "answers": [
       "was"
      ],
      "why": "Билет — один, и это 1950 год → *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Билет один → *was*."
       },
       {
        "a": [
         "is"
        ],
        "why": "*In 1950* — прошлое → *was*."
       }
      ],
      "other": "Один предмет → was."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был?",
   "hint": "Was …? — Yes, … was / No, … wasn't. Were …? — Yes, … were / No, … weren't. С you — were.",
   "items": [
    {
     "names": [
      "Amy",
      "Jack"
     ],
     "scene": "В понедельник Эми спрашивает Джека, где он был в выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! ___ you at home on Saturday? I called you.",
       "opts": [
        {
         "t": "Were",
         "why": "you → *Were* you…?",
         "ok": true
        },
        {
         "t": "Was",
         "why": "С you — всегда *Were*."
        },
        {
         "t": "Did",
         "why": "С to be вопрос без did: *Were* you…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. I was at the toy museum with my grandpa.",
       "opts": [
        {
         "t": "wasn't",
         "why": "I → *No, I wasn't*.",
         "ok": true
        },
        {
         "t": "weren't",
         "why": "С I — *wasn't*."
        },
        {
         "t": "didn't",
         "why": "Спрашивали Were you…? — отвечаем *No, I wasn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! ___ it interesting?",
       "opts": [
        {
         "t": "Was",
         "why": "it → *Was* it…?",
         "ok": true
        },
        {
         "t": "Were",
         "why": "it — одно → *Was*."
        },
        {
         "t": "Is",
         "why": "Музей был в субботу — прошлое → *Was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it was! There ___ lots of old teddy bears and trains.",
       "opts": [
        {
         "t": "were",
         "why": "lots of teddy bears — много → There *were*.",
         "ok": true
        },
        {
         "t": "was",
         "why": "Медведей и поездов много → *were*."
        },
        {
         "t": "are",
         "why": "Это было в субботу → *were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ your sister with you?",
       "opts": [
        {
         "t": "Was",
         "why": "your sister — одна → *Was*.",
         "ok": true
        },
        {
         "t": "Were",
         "why": "Сестра одна → *Was*."
        },
        {
         "t": "Did",
         "why": "С to be вопрос без did: *Was* your sister…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, she wasn't. She was at a party."
      }
     ],
     "why": "you → were, I → wasn't, it / sister → was, много игрушек → were.",
     "retry": {
      "names": [
       "Kate",
       "Mum"
      ],
      "scene": "Кейт вернулась из школьной поездки в старый город. Мама расспрашивает.",
      "lines": [
       {
        "who": 1,
        "t": "Hi, Kate! How ___ the trip?",
        "opts": [
         {
          "t": "was",
          "why": "the trip — одна поездка → How *was*…?",
          "ok": true
         },
         {
          "t": "were",
          "why": "Поездка одна → *was*."
         },
         {
          "t": "is",
          "why": "Поездка уже прошла → *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It ___ great! The old town was beautiful.",
        "opts": [
         {
          "t": "was",
          "why": "It → *was*.",
          "ok": true
         },
         {
          "t": "were",
          "why": "It — одно → *was*."
         },
         {
          "t": "is",
          "why": "Поездка уже прошла → *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ your friends with you?",
        "opts": [
         {
          "t": "Were",
          "why": "your friends — много → *Were*.",
          "ok": true
         },
         {
          "t": "Was",
          "why": "Друзей много → *Were*."
         },
         {
          "t": "Did",
          "why": "С to be вопрос без did: *Were* your friends…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, they ___. But Mr Smith wasn't happy. We were late for the bus!",
        "opts": [
         {
          "t": "were",
          "why": "they → *Yes, they were*.",
          "ok": true
         },
         {
          "t": "was",
          "why": "they — много → *were*."
         },
         {
          "t": "did",
          "why": "Спрашивали Were…? — отвечаем *Yes, they were*."
         }
        ]
       }
      ],
      "why": "trip / it → was; friends / they → were."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди прошлое",
   "hint": "Прошлое: was, were, wasn't, weren't. Настоящее: am, is, are — их не отмечай.",
   "items": [
    {
     "text": "This is my grandpa's old school. Now it is a museum, but sixty years ago it was a small village school. There were only twelve pupils. Grandpa wasn't a good pupil, but his teachers were very kind.",
     "ok": [
      16,
      22,
      27,
      34
     ],
     "notes": {
      "1": "*is* — настоящее: «это». Не отмечаем.",
      "8": "*is* — настоящее: «сейчас это музей». Не отмечаем.",
      "16": "*was* — «было» (школа одна).",
      "22": "*were* — «было» (учеников много).",
      "27": "*wasn't* — «не был».",
      "34": "*were* — «были» (учителей много)."
     },
     "task": "Нажми на все формы *was / were* (и wasn't / weren't) — то, что было в прошлом.",
     "why": "Прошлое: was, were, wasn't, were. Настоящее: is.",
     "retry": {
      "text": "Look at this old photo. The girl in the red dress was my granny. Her brothers were very naughty, and their dog wasn't friendly. Today my granny is eighty, and her brothers are in Canada.",
      "ok": [
       11,
       16,
       22
      ],
      "notes": {
       "11": "*was* — «была» (о бабушке в детстве).",
       "16": "*were* — «были» (братьев много).",
       "22": "*wasn't* — «не была».",
       "27": "*is* — настоящее: «сегодня бабушке восемьдесят». Не отмечаем.",
       "32": "*are* — настоящее: «сейчас в Канаде». Не отмечаем."
      },
      "task": "Нажми на все формы *was / were* (и wasn't / weren't) — то, что было в прошлом.",
      "why": "Прошлое: was, were, wasn't. Настоящее: is, are."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "hint": "Нет: was → wasn't, were → weren't. Вопрос: Was / Were — в начало, перед тем, о ком говорим.",
   "items": [
    {
     "src": "The film was boring.",
     "task": "Сделай отрицание.",
     "answers": [
      "The film wasn't boring.",
      "The film was not boring."
     ],
     "why": "was → *wasn't*.",
     "wrong": [
      {
       "a": [
        "The film didn't boring.",
        "The film didn't be boring."
       ],
       "why": "С was — просто *wasn't*, без did."
      },
      {
       "a": [
        "The film weren't boring."
       ],
       "why": "Фильм один → *wasn't*."
      }
     ],
     "other": "was → wasn't.",
     "retry": {
      "src": "The shops were open on Sunday.",
      "task": "Сделай отрицание.",
      "answers": [
       "The shops weren't open on Sunday.",
       "The shops were not open on Sunday."
      ],
      "why": "were → *weren't*.",
      "wrong": [
       {
        "a": [
         "The shops didn't open on Sunday."
        ],
        "why": "didn't open — это «не открылись», другой смысл. Здесь просто ставим *not* после were: *weren't open*."
       },
       {
        "a": [
         "The shops wasn't open on Sunday."
        ],
        "why": "Магазинов много → *weren't*."
       }
      ],
      "other": "were → weren't."
     }
    },
    {
     "src": "Your grandparents were at the concert.",
     "task": "Задай вопрос.",
     "answers": [
      "Were your grandparents at the concert?"
     ],
     "why": "*Were* — в начало: Were your grandparents…?",
     "wrong": [
      {
       "a": [
        "Did your grandparents be at the concert?",
        "Did your grandparents at the concert?"
       ],
       "why": "С to be вопрос без did: *Were* your grandparents…?"
      },
      {
       "a": [
        "Was your grandparents at the concert?"
       ],
       "why": "Бабушка и дедушка — они → *Were*."
      },
      {
       "a": [
        "Your grandparents were at the concert?"
       ],
       "why": "*Were* нужно поставить в начало."
      }
     ],
     "other": "Were + your grandparents + at the concert?",
     "retry": {
      "src": "The old castle was cold and dark.",
      "task": "Задай вопрос.",
      "answers": [
       "Was the old castle cold and dark?"
      ],
      "why": "*Was* — в начало: Was the old castle…?",
      "wrong": [
       {
        "a": [
         "Did the old castle be cold and dark?"
        ],
        "why": "С to be вопрос без did: *Was* the old castle…?"
       },
       {
        "a": [
         "Were the old castle cold and dark?"
        ],
        "why": "Замок один → *Was*."
       },
       {
        "a": [
         "The old castle was cold and dark?"
        ],
        "why": "*Was* нужно поставить в начало."
       }
      ],
      "other": "Was + the old castle + cold and dark?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — краткий ответ",
   "hint": "Краткий ответ повторяет was или were из вопроса: Was he…? — Yes, he was. Were you…? — No, I wasn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Were you at the park yesterday?",
       "r": "Yes, I was.",
       "why": "*Were you…?* — про себя отвечаем *I was*."
      },
      {
       "l": "Was your grandpa a pilot?",
       "r": "No, he wasn't.",
       "why": "*Was your grandpa…?* — he → *No, he wasn't*."
      },
      {
       "l": "Were the tickets expensive?",
       "r": "No, they weren't.",
       "why": "*Were the tickets…?* — they → *No, they weren't*."
      },
      {
       "l": "Was the museum open?",
       "r": "Yes, it was.",
       "why": "*Was the museum…?* — it → *Yes, it was*."
      },
      {
       "l": "Was Granny a teacher?",
       "r": "Yes, she was.",
       "why": "*Was Granny…?* — she → *Yes, she was*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Were you tired after the trip?",
        "r": "No, I wasn't.",
        "why": "*Were you…?* — про себя отвечаем *I wasn't*."
       },
       {
        "l": "Was the old town beautiful?",
        "r": "Yes, it was.",
        "why": "*Was the old town…?* — it → *Yes, it was*."
       },
       {
        "l": "Were your friends at the party?",
        "r": "Yes, they were.",
        "why": "*Were your friends…?* — they → *Yes, they were*."
       },
       {
        "l": "Was your dad at work on Saturday?",
        "r": "No, he wasn't.",
        "why": "*Was your dad…?* — he → *No, he wasn't*."
       },
       {
        "l": "Was your mum a good pupil?",
        "r": "Yes, she was.",
        "why": "*Was your mum…?* — she → *Yes, she was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь, кто это: один — was, много и you — were. И нет ли тут лишнего did.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My first teddy bear was brown.",
       "ok": true,
       "why": "Всё верно: медведь один → was.",
       "brief": "was — верно."
      },
      {
       "s": "You was right!",
       "ok": false,
       "why": "С you — всегда *were*: You *were* right!",
       "brief": "нужно You were."
      },
      {
       "s": "There were lots of people at the festival.",
       "ok": true,
       "why": "Всё верно: людей много → were.",
       "brief": "were — верно."
      },
      {
       "s": "Did you be at home yesterday?",
       "ok": false,
       "why": "С to be вопрос без did: *Were you* at home yesterday?",
       "brief": "нужно Were you."
      },
      {
       "s": "The children wasn't hungry.",
       "ok": false,
       "why": "Детей много → The children *weren't* hungry.",
       "brief": "нужно weren't."
      },
      {
       "s": "Was it cold yesterday? — No, it wasn't.",
       "ok": true,
       "why": "Всё верно: Was it…? — No, it wasn't.",
       "brief": "it wasn't — верно."
      }
     ],
     "why": "Один — was, много и you — were; вопрос и «нет» — без did.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We were at the zoo last Sunday.",
        "ok": true,
        "why": "Всё верно: we → were.",
        "brief": "we were — верно."
       },
       {
        "s": "My grandma were a nurse.",
        "ok": false,
        "why": "Бабушка одна → My grandma *was* a nurse.",
        "brief": "нужно was."
       },
       {
        "s": "Were your parents at home? — Yes, they were.",
        "ok": true,
        "why": "Всё верно: Were…? — Yes, they were.",
        "brief": "they were — верно."
       },
       {
        "s": "The film didn't interesting.",
        "ok": false,
        "why": "С to be — без did: The film *wasn't* interesting.",
        "brief": "нужно wasn't."
       },
       {
        "s": "Was you at the concert?",
        "ok": false,
        "why": "С you — *Were*: *Were* you at the concert?",
        "brief": "нужно Were you."
       },
       {
        "s": "It wasn't very warm in the old house.",
        "ok": true,
        "why": "Всё верно: it → wasn't.",
        "brief": "it wasn't — верно."
       }
      ],
      "why": "Один — was, много и you — were; вопрос и «нет» — без did."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Найди was / were и проверь, кто это: один — was, много и you — were.",
   "items": [
    {
     "s": "Grandpa's toy cars was made of metal.",
     "bad": 3,
     "fix": [
      "were"
     ],
     "opts": [
      "were",
      "is",
      "be"
     ],
     "why": "Машинок много → *were* made.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Речь о прошлом, и машинок много → *were*."
      },
      {
       "a": [
        "be"
       ],
       "why": "Нужна форма прошлого для «они» → *were*."
      }
     ],
     "pick": {
      "0": "*Grandpa's* — на месте.",
      "4": "*made* — на месте: were made of — «были сделаны из»."
     },
     "retry": {
      "s": "The streets in the old town was very narrow.",
      "bad": 6,
      "fix": [
       "were"
      ],
      "opts": [
       "were",
       "is",
       "be"
      ],
      "why": "Улиц много → *were*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Речь о прошлом, и улиц много → *were*."
       },
       {
        "a": [
         "be"
        ],
        "why": "Нужна форма прошлого для «они» → *were*."
       }
      ],
      "pick": {
       "5": "*town* — на месте. Но was / were зависит не от town, а от streets: улиц много → were."
      }
     }
    },
    {
     "s": "Were Kate at school yesterday?",
     "bad": 0,
     "fix": [
      "Was"
     ],
     "opts": [
      "Was",
      "Is",
      "Did"
     ],
     "why": "Kate — одна → *Was* Kate…?",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "*yesterday* — прошлое → *Was*."
      },
      {
       "a": [
        "Did"
       ],
       "why": "С to be вопрос без did: *Was* Kate…?"
      }
     ],
     "retry": {
      "s": "Was the twins at the party?",
      "bad": 0,
      "fix": [
       "Were"
      ],
      "opts": [
       "Were",
       "Are",
       "Did"
      ],
      "why": "Близнецов двое → *Were* the twins…?",
      "wrong": [
       {
        "a": [
         "Are"
        ],
        "why": "Вечеринка уже была → прошлое: *Were*."
       },
       {
        "a": [
         "Did"
        ],
        "why": "С to be вопрос без did: *Were* the twins…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: Was / Were + кто + где / какой? «Нет»: кто + wasn't / weren't + …",
   "items": [
    {
     "ru": "Ты был в музее в прошлую субботу?",
     "words": [
      "were",
      "you",
      "at",
      "the",
      "museum",
      "last",
      "Saturday"
     ],
     "answer": "Were you at the museum last Saturday?",
     "extra": [
      "did"
     ],
     "extraWhy": {
      "did": "С to be вопрос без did: *Were* you…?"
     },
     "why": "*Were* + you + at the museum + last Saturday?",
     "other": "Порядок: Were + you + at the museum + last Saturday?",
     "retry": {
      "ru": "Твоя бабушка была учительницей?",
      "words": [
       "was",
       "your",
       "granny",
       "a",
       "teacher"
      ],
      "answer": "Was your granny a teacher?",
      "extra": [
       "did"
      ],
      "extraWhy": {
       "did": "С to be вопрос без did: *Was* your granny…?"
      },
      "why": "*Was* + your granny + a teacher?",
      "other": "Порядок: Was + your granny + a teacher?"
     }
    },
    {
     "ru": "Сто лет назад здесь не было машин.",
     "words": [
      "there",
      "weren't",
      "any",
      "cars",
      "here",
      "a",
      "hundred",
      "years",
      "ago"
     ],
     "answer": "There weren't any cars here a hundred years ago.",
     "alt": [
      "A hundred years ago there weren't any cars here."
     ],
     "extra": [
      "wasn't"
     ],
     "extraWhy": {
      "wasn't": "cars — много → *weren't*."
     },
     "why": "There *weren't* any cars — машин много → weren't.",
     "other": "Порядок: There + weren't + any cars + here + a hundred years ago.",
     "retry": {
      "ru": "Вчера погода была не очень хорошая.",
      "words": [
       "the",
       "weather",
       "wasn't",
       "very",
       "good",
       "yesterday"
      ],
      "answer": "The weather wasn't very good yesterday.",
      "alt": [
       "Yesterday the weather wasn't very good."
      ],
      "extra": [
       "weren't"
      ],
      "extraWhy": {
       "weren't": "weather — одно (it) → *wasn't*."
      },
      "why": "The weather *wasn't* very good — погода одна (it) → wasn't.",
      "other": "Порядок: The weather + wasn't + very good + yesterday."
     }
    }
   ]
  }
 ]
};
