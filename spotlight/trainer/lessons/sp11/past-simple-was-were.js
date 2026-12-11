/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-simple-was-were",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Simple",
 "title": "Past Simple: одна форма для всех; was / were",
 "video": "10+/Movies+Irregular verbs.mp4",
 "memo": {
  "rule": "В Past Simple у глагола *одна форма для всех*: I met, she met, they met — никакого -s. Исключение — только be: {b:was} или {o:were}.",
  "table": {
   "head": [
    "Кто",
    "Любой глагол",
    "be"
   ],
   "rows": [
    [
     "I",
     "I {p:met}\nя познакомился",
     "I {b:was}\nя был"
    ],
    [
     "he / she / it",
     "she {p:met}\nона познакомилась",
     "she {b:was}\nона была"
    ],
    [
     "you / we / they",
     "they {p:met}\nони познакомились",
     "they {o:were}\nони были"
    ]
   ]
  },
  "tables": [
   {
    "title": "was или were?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:was}\nодин",
      "My granny {b:was} a teacher.\nМоя бабушка была учительницей.\nEveryone {b:was} happy.\nВсе были счастливы."
     ],
     [
      "{o:were}\nмного\n+ you",
      "My parents {o:were} at work.\nРодители были на работе.\nYou {o:were} right, Mum.\nТы была права, мама."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My cousins was at the party.",
    "good": "My cousins were at the party.",
    "why": "cousins — их много: *were*."
   },
   {
    "bad": "You was right.",
    "good": "You were right.",
    "why": "С you — всегда *were*, даже об одном человеке."
   },
   {
    "bad": "Last weekend Tom visits his gran.",
    "good": "Last weekend Tom visited his gran.",
    "why": "В прошлом -s нет: he, she — тоже *visited*."
   }
  ],
  "remember": "{o:you} — всегда *were*, даже если говоришь одному человеку: You {o:were} so kind to me.",
  "note": "everyone, everybody, nobody — как he: Everyone {b:was} there. Nobody {b:was} at home.",
  "examples": [
   {
    "en": "My grandparents met at a dance in 1970.",
    "ru": "Бабушка с дедушкой познакомились на танцах в 1970 году."
   },
   {
    "en": "She went to university in Leeds, and her brothers went too.",
    "ru": "Она поступила в университет в Лидсе, и её братья тоже."
   },
   {
    "en": "Dad was the youngest of five children.",
    "ru": "Папа был младшим из пятерых детей."
   },
   {
    "en": "We were very close when we were kids.",
    "ru": "В детстве мы были очень близки."
   }
  ]
 },
 "exercises": [
  {
   "type": "gap",
   "title": "was или were?",
   "say": "Впиши was или were.",
   "hint": "Один (I, he, she, it) — was. Много (we, they) и you — were. everyone, nobody — как he.",
   "items": [
    {
     "q": "My grandparents ___ very strict when Dad was a boy.",
     "answers": [
      "were"
     ],
     "why": "grandparents — их двое, много: *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "grandparents — мн. ч.: *were*."
      }
     ],
     "other": "Много → were.",
     "retry": {
      "q": "Our first family car ___ bright red.",
      "answers": [
       "was"
      ],
      "why": "car — одна: *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "car — одна машина: *was*."
       }
      ],
      "other": "Один → was."
     }
    },
    {
     "q": "You ___ right about Jake, Mum — he's a real friend.",
     "answers": [
      "were"
     ],
     "why": "С you — всегда *were*, даже когда говорим одному человеку.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "Мама одна, но с you всегда *were*."
      }
     ],
     "other": "you → were.",
     "retry": {
      "q": "You ___ so kind to my little sister yesterday, Tom. Thank you!",
      "answers": [
       "were"
      ],
      "why": "С you — всегда *were*, даже когда говорим одному человеку.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "Том один, но с you всегда *were*."
       }
      ],
      "other": "you → were."
     }
    },
    {
     "q": "Everyone in my class ___ at Lily's birthday party.",
     "answers": [
      "was"
     ],
     "why": "everyone — как he: *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "По-русски «все были», но everyone в английском — как he: *was*."
      }
     ],
     "other": "everyone → was.",
     "retry": {
      "q": "Nobody ___ at home when I came back.",
      "answers": [
       "was"
      ],
      "why": "nobody — как he: *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "nobody в английском — как he: *was*."
       }
      ],
      "other": "nobody → was."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "С чем нужно was, а с чем — were?",
   "hint": "Один — was. Много и you — were. everyone, nobody — was.",
   "items": [
    {
     "cols": [
      "was",
      "were"
     ],
     "why": "was: my uncle, I, our dog, everyone. were: the twins, you, my parents, Kate and I.",
     "cards": [
      {
       "t": "my uncle",
       "c": 0,
       "why": "Один: *was*."
      },
      {
       "t": "the twins",
       "c": 1,
       "why": "Двое: *were*."
      },
      {
       "t": "you",
       "c": 1,
       "why": "you — всегда *were*."
      },
      {
       "t": "I",
       "c": 0,
       "why": "I — *was*."
      },
      {
       "t": "my parents",
       "c": 1,
       "why": "Двое: *were*."
      },
      {
       "t": "our dog",
       "c": 0,
       "why": "Одна собака: *was*."
      },
      {
       "t": "everyone",
       "c": 0,
       "why": "everyone — как he: *was*."
      },
      {
       "t": "Kate and I",
       "c": 1,
       "why": "Кейт и я = we: *were*."
      }
     ],
     "retry": {
      "cols": [
       "was",
       "were"
      ],
      "why": "was: she, my best friend, it, nobody. were: we, the neighbours, you and your sister, my cousins.",
      "cards": [
       {
        "t": "she",
        "c": 0,
        "why": "she — *was*."
       },
       {
        "t": "we",
        "c": 1,
        "why": "we — *were*."
       },
       {
        "t": "my best friend",
        "c": 0,
        "why": "Один друг: *was*."
       },
       {
        "t": "the neighbours",
        "c": 1,
        "why": "Много: *were*."
       },
       {
        "t": "you and your sister",
        "c": 1,
        "why": "Двое (= you): *were*."
       },
       {
        "t": "it",
        "c": 0,
        "why": "it — *was*."
       },
       {
        "t": "nobody",
        "c": 0,
        "why": "nobody — как he: *was*."
       },
       {
        "t": "my cousins",
        "c": 1,
        "why": "Много: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Старые фотографии",
   "hint": "Один — was, много и you — were. Остальные глаголы в прошлом одинаковы для всех, без -s.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Элла показывает Сэму старые семейные фотографии.",
     "lines": [
      {
       "who": 1,
       "t": "Who's this little girl?"
      },
      {
       "who": 0,
       "t": "That's my mum! She ___ five in this photo.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "she — *was*."
        },
        {
         "t": "were",
         "why": "she — одна: *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And these ___ her brothers.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "these (brothers) — много: *were*."
        },
        {
         "t": "was",
         "why": "Братьев несколько: *were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "They look so happy together!"
      },
      {
       "who": 0,
       "t": "They ___ very close.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "they — *were*."
        },
        {
         "t": "was",
         "why": "they — много: *were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Mum was the youngest, so her brothers always ___ after her.",
       "opts": [
        {
         "t": "looked",
         "ok": true,
         "why": "В прошлом форма одна для всех: *looked*."
        },
        {
         "t": "lookeds",
         "why": "В Past Simple -s не добавляют: *looked*."
        },
        {
         "t": "looks",
         "why": "Речь о прошлом: *looked*."
        }
       ]
      }
     ],
     "why": "was (she), were (brothers, they); looked — одна форма для всех.",
     "retry": {
      "names": [
       "Jack",
       "Mia"
      ],
      "scene": "Миа рассказывает Джеку о встрече бывших одноклассников.",
      "lines": [
       {
        "who": 0,
        "t": "How was the class reunion?"
       },
       {
        "who": 1,
        "t": "Fun! Almost everyone ___ there.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "everyone — как he: *was*."
         },
         {
          "t": "were",
          "why": "По-русски «все были», но everyone — как he: *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Our old teachers ___ there too.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "teachers — много: *were*."
         },
         {
          "t": "was",
          "why": "Учителей несколько: *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about Leo?"
       },
       {
        "who": 1,
        "t": "He ___ me straight away!",
        "opts": [
         {
          "t": "recognised",
          "ok": true,
          "why": "В прошлом форма одна для всех: *recognised*."
         },
         {
          "t": "recognises",
          "why": "Это было на встрече, в прошлом: *recognised*."
         }
        ]
       },
       {
        "who": 1,
        "t": "We ___ best friends at primary school, you know.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "we — *were*."
         },
         {
          "t": "was",
          "why": "we — много: *were*."
         }
        ]
       }
      ],
      "why": "was (everyone), were (teachers, we); recognised — одна форма для всех."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Одна форма для всех",
   "say": "Выбери верную форму.",
   "hint": "В Past Simple у глагола нет -s, и was / were к нему не добавляем.",
   "items": [
    {
     "q": "Last year my sister ___ to university in Leeds.",
     "opts": [
      {
       "t": "went",
       "ok": true,
       "why": "go → *went* — одна форма для всех, и для she тоже."
      },
      {
       "t": "wents",
       "why": "В Past Simple -s не бывает: she *went*."
      },
      {
       "t": "goes",
       "why": "Это было в прошлом году: *went*."
      }
     ],
     "retry": {
      "q": "My grandad ___ my grandma at a dance in 1970.",
      "opts": [
       {
        "t": "met",
        "ok": true,
        "why": "meet → *met* — одна форма для всех, и для he тоже."
       },
       {
        "t": "mets",
        "why": "В Past Simple -s не бывает: he *met*."
       },
       {
        "t": "meets",
        "why": "Это было в 1970 году: *met*."
       }
      ]
     }
    },
    {
     "q": "Jake and his dad ___ a lot about football.",
     "opts": [
      {
       "t": "argued",
       "ok": true,
       "why": "Просто *argued* — одна форма для всех."
      },
      {
       "t": "were argue",
       "why": "was / were с другим глаголом так не соединяют. Нужно просто *argued*."
      },
      {
       "t": "argueds",
       "why": "В Past Simple -s не бывает: *argued*."
      }
     ],
     "retry": {
      "q": "My aunt ___ three children on her own.",
      "opts": [
       {
        "t": "brought up",
        "ok": true,
        "why": "bring up → *brought up* — одна форма для всех."
       },
       {
        "t": "was bring up",
        "why": "was с другим глаголом так не соединяют. Нужно просто *brought up*."
       },
       {
        "t": "broughts up",
        "why": "В Past Simple -s не бывает: *brought up*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое was и were: кто это — один, много или you?",
   "items": [
    {
     "task": "Нажми на все *неверные* was / were.",
     "text": "Last summer my cousins was at our house for a month. We was together all the time. My aunt was worried at first, but the boys were really helpful. You was right, Mum — it was the best summer ever!",
     "ok": [
      4,
      12,
      30
     ],
     "notes": {
      "19": "*My aunt was* — верно: тётя одна.",
      "26": "*the boys were* — верно: мальчиков много.",
      "35": "*it was* — верно."
     },
     "why": "Ошибки: my cousins was → were, We was → were, You was → were. My aunt was, the boys were, it was — верно.",
     "retry": {
      "task": "Нажми на все *неверные* was / were.",
      "text": "My best friend and I was in the same class for ten years. Our teachers was often angry with us because we talked too much. But I was a good student, and Lily was brilliant at maths. Our parents was very proud of us.",
      "ok": [
       5,
       15,
       39
      ],
      "notes": {
       "27": "*I was* — верно.",
       "33": "*Lily was* — верно: Лили одна."
      },
      "why": "Ошибки: My best friend and I was → were (нас двое), Our teachers was → were, Our parents was → were. I was, Lily was — верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Тогда и сейчас",
   "say": "Перепиши предложение о прошлом целиком, начиная с данных слов.",
   "hint": "am / is → was, are → were. Остальные глаголы — в Past Simple, без -s.",
   "items": [
    {
     "src": "My brothers are at university.",
     "task": "Начни с *Last year*",
     "answers": [
      "Last year my brothers were at university."
     ],
     "why": "brothers — много: are → *were*.",
     "wrong": [
      {
       "a": [
        "Last year my brothers was at university."
       ],
       "why": "brothers — мн. ч.: *were*."
      },
      {
       "a": [
        "Last year my brothers are at university."
       ],
       "why": "Last year — прошлое: *were*."
      }
     ],
     "other": "Last year + my brothers + were + at university.",
     "retry": {
      "src": "You are my best friend.",
      "task": "Начни с *At primary school*",
      "answers": [
       "At primary school you were my best friend."
      ],
      "why": "you — всегда *were*.",
      "wrong": [
       {
        "a": [
         "At primary school you was my best friend."
        ],
        "why": "С you — всегда *were*."
       },
       {
        "a": [
         "At primary school you are my best friend."
        ],
        "why": "Речь о начальной школе, о прошлом: *were*."
       }
      ],
      "other": "At primary school + you + were + my best friend."
     }
    },
    {
     "src": "Uncle Bob is a pilot and travels a lot.",
     "task": "Начни с *In those days*",
     "answers": [
      "In those days Uncle Bob was a pilot and travelled a lot."
     ],
     "why": "is → *was*; travels → *travelled* (без -s, l удваиваем).",
     "wrong": [
      {
       "a": [
        "In those days Uncle Bob was a pilot and travels a lot."
       ],
       "why": "Второй глагол тоже о прошлом: *travelled*."
      },
      {
       "a": [
        "In those days Uncle Bob was a pilot and traveled a lot.",
        "In those days Uncle Bob was a pilot and travelleds a lot."
       ],
       "why": "В британском — *travelled*, и без -s."
      },
      {
       "a": [
        "In those days Uncle Bob were a pilot and travelled a lot."
       ],
       "why": "Боб один: *was*."
      }
     ],
     "other": "In those days + Uncle Bob + was + a pilot + and travelled a lot.",
     "retry": {
      "src": "My sister is a nurse and works nights.",
      "task": "Начни с *Ten years ago*",
      "answers": [
       "Ten years ago my sister was a nurse and worked nights."
      ],
      "why": "is → *was*; works → *worked* (в прошлом без -s).",
      "wrong": [
       {
        "a": [
         "Ten years ago my sister was a nurse and works nights."
        ],
        "why": "Второй глагол тоже о прошлом: *worked*."
       },
       {
        "a": [
         "Ten years ago my sister was a nurse and workeds nights."
        ],
        "why": "В Past Simple -s нет: *worked*."
       },
       {
        "a": [
         "Ten years ago my sister were a nurse and worked nights."
        ],
        "why": "Сестра одна: *was*."
       }
      ],
      "other": "Ten years ago + my sister + was + a nurse + and worked nights."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Подставь was или were после каждого слова.",
   "items": [
    {
     "q": "С четырьмя словами нужно were, с одним — was. Найди его.",
     "cards": [
      {
       "t": "my parents",
       "why": "Двое: were."
      },
      {
       "t": "the twins",
       "why": "Двое: were."
      },
      {
       "t": "you",
       "why": "you — всегда were."
      },
      {
       "t": "my grandma",
       "ok": true,
       "why": "Лишнее: бабушка одна — *was*."
      },
      {
       "t": "we",
       "why": "we — were."
      }
     ],
     "why": "my parents, the twins, you, we — were. my grandma — was.",
     "retry": {
      "q": "С четырьмя словами нужно was, с одним — were. Найди его.",
      "cards": [
       {
        "t": "I",
        "why": "I — was."
       },
       {
        "t": "my uncle",
        "why": "Один: was."
       },
       {
        "t": "everyone",
        "why": "everyone — как he: was."
       },
       {
        "t": "my cousins",
        "ok": true,
        "why": "Лишнее: двоюродных братьев и сестёр много — *were*."
       },
       {
        "t": "it",
        "why": "it — was."
       }
      ],
      "why": "I, my uncle, everyone, it — was. my cousins — were."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши его правильно.",
   "hint": "Проверь was / were и окончание глагола: в прошлом -s нет.",
   "items": [
    {
     "s": "My parents was so proud of me.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "parents — их двое: *were*.",
     "pick": {
      "4": "proud — верно: «гордый»."
     },
     "retry": {
      "s": "You was a great help yesterday, Ben.",
      "bad": 1,
      "fix": [
       "were"
      ],
      "why": "С you — всегда *were*.",
      "pick": {
       "4": "help — верно: «помощь»."
      }
     }
    },
    {
     "s": "Last weekend Tom visits his grandparents.",
     "bad": 3,
     "fix": [
      "visited"
     ],
     "why": "Было в прошлые выходные — Past Simple, без -s: *visited*.",
     "wrong": [
      {
       "a": [
        "visiteds",
        "visit"
       ],
       "why": "Нужна прошедшая форма без -s: *visited*."
      }
     ],
     "pick": {
      "5": "grandparents — верно."
     },
     "retry": {
      "s": "Yesterday my sister helps me with my homework.",
      "bad": 3,
      "fix": [
       "helped"
      ],
      "why": "Было вчера — Past Simple, без -s: *helped*.",
      "wrong": [
       {
        "a": [
         "helpeds",
         "help"
        ],
        "why": "Нужна прошедшая форма без -s: *helped*."
       }
      ],
      "pick": {
       "7": "homework — верно."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложения",
   "say": "Соедини начало и конец предложения.",
   "hint": "Смотри на was / were и на смысл.",
   "items": [
    {
     "pairs": [
      {
       "l": "My parents",
       "r": "were married in 2005.",
       "why": "Двое — *were*."
      },
      {
       "l": "The twins",
       "r": "were born on the same day, of course.",
       "why": "Близнецы — двое: *were*; родились в один день."
      },
      {
       "l": "You",
       "r": "were right about Jake, Mum.",
       "why": "you — *were*; обращаемся к маме."
      },
      {
       "l": "Our old house",
       "r": "was near the sea.",
       "why": "Дом один — *was*."
      },
      {
       "l": "Grandad",
       "r": "was a teacher for forty years.",
       "why": "Дедушка один — *was*."
      },
      {
       "l": "The weather",
       "r": "was wet and windy all week.",
       "why": "Погода — *was*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My cousins",
        "r": "were born in Canada.",
        "why": "Много — *were*."
       },
       {
        "l": "Mum's roses",
        "r": "were red and white.",
        "why": "Розы — много: *were*."
       },
       {
        "l": "You",
        "r": "were late again, Tom!",
        "why": "you — *were*; обращаемся к Тому."
       },
       {
        "l": "Our first flat",
        "r": "was very small, with just one room.",
        "why": "Квартира одна — *was*."
       },
       {
        "l": "Granny",
        "r": "was a nurse in a big hospital.",
        "why": "Бабушка одна — *was*."
       },
       {
        "l": "The party",
        "r": "was a big success.",
        "why": "Праздник — *was*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "Один — was, много и you — were. У других глаголов в прошлом нет -s.",
   "items": [
    {
     "q": "Верно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We was at the cinema.",
       "ok": false,
       "why": "we — *were*.",
       "brief": "Нужно: We were."
      },
      {
       "s": "My sister went to Italy last year.",
       "ok": true,
       "why": "went — одна форма для всех. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Everyone was really friendly.",
       "ok": true,
       "why": "everyone — как he: was. Верно.",
       "brief": "Верно."
      },
      {
       "s": "You was right.",
       "ok": false,
       "why": "С you — всегда *were*.",
       "brief": "Нужно: You were."
      },
      {
       "s": "My grandparents lived in a village.",
       "ok": true,
       "why": "lived — одна форма для всех. Верно.",
       "brief": "Верно."
      }
     ],
     "why": "were — с we и you; was — с everyone; went, lived — одна форма для всех.",
     "retry": {
      "q": "Верно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My parents was at work.",
        "ok": false,
        "why": "parents — много: *were*.",
        "brief": "Нужно: were."
       },
       {
        "s": "He liveds in Bath.",
        "ok": false,
        "why": "В Past Simple -s нет: He *lived*.",
        "brief": "Нужно: lived."
       },
       {
        "s": "I was really tired.",
        "ok": true,
        "why": "I — was. Верно.",
        "brief": "Верно."
       },
       {
        "s": "The children were in the garden.",
        "ok": true,
        "why": "children — много: were. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Nobody was at home.",
        "ok": true,
        "why": "nobody — как he: was. Верно.",
        "brief": "Верно."
       }
      ],
      "why": "were — с parents, children; was — с I, nobody; lived — без -s."
     }
    }
   ]
  }
 ]
};
