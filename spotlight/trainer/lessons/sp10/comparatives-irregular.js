/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-comparatives-irregular",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Comparatives & Superlatives",
 "title": "Irregular comparatives: better, worse, further, eldest",
 "memo": {
  "rule": "Несколько очень частых слов при сравнении *меняются целиком* — им не добавляют -er/-est и не ставят more/most. Их надо просто запомнить.",
  "table": {
   "head": [
    "Слово",
    "Сравнение с одним",
    "Лучший из всех"
   ],
   "rows": [
    [
     "good\nхороший",
     "{b:better}\nлучше",
     "the {o:best}\nсамый лучший"
    ],
    [
     "bad\nплохой",
     "{b:worse}\nхуже",
     "the {o:worst}\nсамый плохой"
    ],
    [
     "many / much\nмного",
     "{b:more}\nбольше",
     "the {o:most}\nбольше всех"
    ],
    [
     "little\nмало",
     "{b:less}\nменьше",
     "the {o:least}\nменьше всех"
    ],
    [
     "far\nдалёкий",
     "{b:farther} / {b:further}\nдальше",
     "the {o:farthest} / {o:furthest}\nсамый дальний"
    ],
    [
     "old\nстарый",
     "{b:older} / {p:elder}\nстарше",
     "the {o:oldest} / {p:eldest}\nсамый старший"
    ]
   ]
  },
  "tables": [
   {
    "title": "far и old: когда какой вариант",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "farther / further",
      "о расстоянии — оба",
      "Our new school is {b:further} from home.\nНовая школа дальше от дома."
     ],
     [
      "further",
      "«дальнейший,\nдополнительный» — *только* further",
      "{p:further} education\nдальнейшее образование"
     ],
     [
      "older / oldest",
      "о ком и о чём угодно; *с than*",
      "Tom is {b:older than} me.\nТом старше меня."
     ],
     [
      "elder / eldest",
      "*только о членах семьи*, перед словом; *без than*",
      "my {p:elder} sister, their {p:eldest} son\nмоя старшая сестра, их старший сын"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My marks are gooder than Tom's.",
    "good": "My marks are better than Tom's.",
    "why": "good — неправильное слово: *better*, а не gooder."
   },
   {
    "bad": "Jake is elder than his sister.",
    "good": "Jake is older than his sister.",
    "why": "После elder не ставят than — с than только *older*."
   },
   {
    "bad": "It was the most bad day of my life.",
    "good": "It was the worst day of my life.",
    "why": "bad — неправильное: *the worst*, без most."
   }
  ],
  "remember": "Сравниваем с одним — {b:better / worse / more / less} + *than*. Лучший из всех — *the* + {o:best / worst / most / least} + in (место) / of (группа).",
  "note": "a lot of / lots of тоже сравниваются через more — the most: I've got lots of homework — more than you.",
  "examples": [
   {
    "en": "Kate got the best mark in the class.",
    "ru": "Кейт получила лучшую оценку в классе."
   },
   {
    "en": "My English is worse than my Maths.",
    "ru": "Английский у меня хуже, чем математика."
   },
   {
    "en": "Students in their final year have less free time than younger students.",
    "ru": "У выпускников меньше свободного времени, чем у младших школьников."
   },
   {
    "en": "My elder brother wants to go on to further education.",
    "ru": "Мой старший брат хочет учиться дальше (после школы)."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Сравниваем с одним (есть *than*) — better, worse, more, less. Лучший из всех (есть *the*) — best, worst, most, least.",
   "items": [
    {
     "q": "Kate is the ___ student in our class — she always gets top marks.",
     "opts": [
      {
       "t": "best",
       "ok": true,
       "why": "Кейт лучше *всех* в классе: the + превосходная — *the best*."
      },
      {
       "t": "better",
       "why": "*better* — сравнение с одним (better than…). Здесь Кейт сравнивают со всем классом: *the best*."
      },
      {
       "t": "most good",
       "why": "good — неправильное слово, most с ним не ставят: *the best*."
      }
     ],
     "retry": {
      "q": "Our group gave the ___ presentation of all.",
      "opts": [
       {
        "t": "best",
        "ok": true,
        "why": "Лучше *всех*: the + превосходная — *the best*."
       },
       {
        "t": "better",
        "why": "*better* — сравнение с одним (better than…). Здесь сравнивают со всеми группами: *the best*."
       },
       {
        "t": "goodest",
        "why": "good — неправильное слово, -est к нему не добавляют: *the best*."
       }
      ]
     }
    },
    {
     "q": "My marks in Maths are ___ than last term — I need to work harder.",
     "opts": [
      {
       "t": "worse",
       "ok": true,
       "why": "Сравниваем с прошлой четвертью, есть *than*: bad → *worse*."
      },
      {
       "t": "worst",
       "why": "*worst* — «хуже всех», с the. Здесь сравнение с одним (than): *worse*."
      },
      {
       "t": "badder",
       "why": "bad — неправильное слово, -er к нему не добавляют: *worse*."
      }
     ],
     "retry": {
      "q": "The weather on the day of our school trip was ___ than we expected.",
      "opts": [
       {
        "t": "worse",
        "ok": true,
        "why": "Сравниваем с ожиданиями, есть *than*: bad → *worse*."
       },
       {
        "t": "worst",
        "why": "*worst* — «хуже всех», с the. Здесь сравнение с одним (than): *worse*."
       },
       {
        "t": "more bad",
        "why": "bad — неправильное слово, more с ним не ставят: *worse*."
       }
      ]
     }
    },
    {
     "q": "Students in their final year have ___ free time than younger students because of their exams.",
     "opts": [
      {
       "t": "less",
       "ok": true,
       "why": "«Меньше, чем»: little → *less* + than."
      },
      {
       "t": "least",
       "why": "*least* — «меньше всех», с the. Здесь сравнение с одним (than): *less*."
      },
      {
       "t": "littler",
       "why": "little (мало) — неправильное слово: *less*, а не littler."
      }
     ],
     "retry": {
      "q": "I spend ___ time on homework at weekends than on weekdays.",
      "opts": [
       {
        "t": "less",
        "ok": true,
        "why": "«Меньше, чем»: little → *less* + than."
       },
       {
        "t": "least",
        "why": "*least* — «меньше всех», с the. Здесь сравнение с одним (than): *less*."
       },
       {
        "t": "more little",
        "why": "little — неправильное слово, more с ним не ставят: *less*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "older или elder?",
   "say": "Куда можно поставить elder / eldest, а куда — только older / oldest?",
   "hint": "elder / eldest — только о членах семьи и только перед словом (my elder sister). После than и не о семье — older / oldest.",
   "items": [
    {
     "cols": [
      "Только older / oldest",
      "Можно и elder / eldest"
     ],
     "why": "elder / eldest — о старших в семье, перед существительным. С than и не о родственниках — только older / oldest.",
     "cards": [
      {
       "t": "Ben is two years ___ than his cousin.",
       "c": 0,
       "why": "После пропуска идёт *than* — elder с than не ставят: *older than*."
      },
      {
       "t": "my ___ brother, who works as a vet",
       "c": 1,
       "why": "Член семьи, перед словом brother — можно *elder* (и older)."
      },
      {
       "t": "the ___ school in our city",
       "c": 0,
       "why": "Школа — не член семьи: только *the oldest*."
      },
      {
       "t": "Mr and Mrs Smith's ___ daughter is a lawyer.",
       "c": 1,
       "why": "Дочь — член семьи, слово стоит перед daughter: *eldest* (или oldest)."
      },
      {
       "t": "Our History teacher is ___ than our Maths teacher.",
       "c": 0,
       "why": "Учителя — не родственники, и есть *than*: только *older*."
      },
      {
       "t": "their ___ son, Jim",
       "c": 1,
       "why": "Сын — член семьи, перед словом son: *eldest* или *elder* (или oldest)."
      }
     ],
     "retry": {
      "cols": [
       "Только older / oldest",
       "Можно и elder / eldest"
      ],
      "why": "elder / eldest — о старших в семье, перед существительным. С than и не о родственниках — только older / oldest.",
      "cards": [
       {
        "t": "My grandad is ___ than my grandma.",
        "c": 0,
        "why": "Хоть это и семья, но дальше *than* — значит, только *older*."
       },
       {
        "t": "her ___ son, who has just started university",
        "c": 1,
        "why": "Сын — член семьи, перед словом son: *eldest* (или oldest)."
       },
       {
        "t": "the ___ building in our street",
        "c": 0,
        "why": "Здание — не член семьи: только *the oldest*."
       },
       {
        "t": "Is Jane your ___ sister?",
        "c": 1,
        "why": "Сестра — член семьи, перед словом sister: *elder* (или older)."
       },
       {
        "t": "This computer is ___ than the one in the library.",
        "c": 0,
        "why": "Вещь, и есть *than*: только *older*."
       },
       {
        "t": "my ___ cousin, Alex",
        "c": 1,
        "why": "Двоюродный брат — член семьи, перед словом cousin: *elder* (или older)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши слово в нужной форме.",
   "hint": "Есть *than* — сравнение с одним. Есть *the* — «самый». Эти слова меняются целиком: good, bad, many/much, little, far.",
   "items": [
    {
     "q": "That was the ___ (bad) mark I've ever got!",
     "answers": [
      "worst"
     ],
     "why": "Есть *the* и «за всё время» — превосходная: bad → *the worst*.",
     "wrong": [
      {
       "a": [
        "worse"
       ],
       "why": "*worse* — сравнение с одним (than). С the и «ever» нужна превосходная: *worst*."
      },
      {
       "a": [
        "baddest",
        "most bad",
        "badest"
       ],
       "why": "bad — неправильное слово: worse — *worst*."
      }
     ],
     "other": "Нужна превосходная степень от bad.",
     "retry": {
      "q": "It was the ___ (bad) interview of my life!",
      "answers": [
       "worst"
      ],
      "why": "Есть *the* и «в моей жизни» — превосходная: bad → *the worst*.",
      "wrong": [
       {
        "a": [
         "worse"
        ],
        "why": "*worse* — сравнение с одним (than). Здесь «худшее за всю жизнь»: *worst*."
       },
       {
        "a": [
         "baddest",
         "most bad",
         "badest"
        ],
        "why": "bad — неправильное слово: worse — *worst*."
       }
      ],
      "other": "Нужна превосходная степень от bad."
     }
    },
    {
     "q": "Our new school is ___ (far) from my house than the old one.",
     "answers": [
      "further",
      "farther"
     ],
     "why": "Есть *than* — сравнительная: far → *further* или *farther* (о расстоянии подходят оба).",
     "wrong": [
      {
       "a": [
        "farer",
        "more far",
        "farrer"
       ],
       "why": "far — неправильное слово: *farther / further*."
      },
      {
       "a": [
        "furthest",
        "farthest"
       ],
       "why": "Это «самый дальний». А здесь сравнение с одной школой (than): *further / farther*."
      }
     ],
     "other": "Нужна сравнительная степень от far.",
     "retry": {
      "q": "The sports centre is ___ (far) from the station than the library.",
      "answers": [
       "further",
       "farther"
      ],
      "why": "Есть *than* — сравнительная: far → *further* или *farther*.",
      "wrong": [
       {
        "a": [
         "farer",
         "more far",
         "farrer"
        ],
        "why": "far — неправильное слово: *farther / further*."
       },
       {
        "a": [
         "furthest",
         "farthest"
        ],
        "why": "Это «самый дальний». А здесь сравнение с одним местом (than): *further / farther*."
       }
      ],
      "other": "Нужна сравнительная степень от far."
     }
    },
    {
     "q": "Who got the ___ (many) points in the quiz?",
     "answers": [
      "most"
     ],
     "why": "Есть *the* — «больше всех»: many → *the most*.",
     "wrong": [
      {
       "a": [
        "more"
       ],
       "why": "*more* — «больше, чем» (с than). Здесь «больше всех»: *the most*."
      },
      {
       "a": [
        "manyest",
        "mostest",
        "much"
       ],
       "why": "many — неправильное слово: more — *most*."
      }
     ],
     "other": "Нужна превосходная степень от many.",
     "retry": {
      "q": "Which subject do you spend the ___ (much) time on?",
      "answers": [
       "most"
      ],
      "why": "Есть *the* — «больше всего»: much → *the most*.",
      "wrong": [
       {
        "a": [
         "more"
        ],
        "why": "*more* — «больше, чем» (с than). Здесь «больше всего»: *the most*."
       },
       {
        "a": [
         "muchest",
         "mostest",
         "many"
        ],
        "why": "much — неправильное слово: more — *most*."
       }
      ],
      "other": "Нужна превосходная степень от much."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Разговор о будущей профессии",
   "hint": "С than — better, worse, less, older. «Самый» — the best. further — ещё и «дальнейший».",
   "items": [
    {
     "names": [
      "Ms Green",
      "Olly"
     ],
     "scene": "Олли обсуждает с консультантом по профориентации, кем стать после школы.",
     "lines": [
      {
       "who": 0,
       "t": "So, Olly, which subjects are you good at?"
      },
      {
       "who": 1,
       "t": "Well, my marks in Biology are ___ than in Chemistry.",
       "opts": [
        {
         "t": "better",
         "ok": true,
         "why": "Сравнение двух предметов, есть *than*: good → *better*."
        },
        {
         "t": "best",
         "why": "*best* — «лучше всех», с the. Здесь сравниваем два предмета (than): *better*."
        },
        {
         "t": "more good",
         "why": "good — неправильное слово, more с ним не ставят: *better*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's great! Are you planning to go on to ___ education?",
       "opts": [
        {
         "t": "further",
         "ok": true,
         "why": "«Дальнейшее» образование — в этом значении только *further*."
        },
        {
         "t": "farther",
         "why": "*farther* — только о расстоянии. «Дальнейшее образование» — *further education*."
        },
        {
         "t": "more far",
         "why": "far — неправильное слово: farther / further. «Дальнейшее» — только *further*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! I'd like to be a vet, like my sister. She's three years ___ than me.",
       "opts": [
        {
         "t": "older",
         "ok": true,
         "why": "Есть *than* — только *older*."
        },
        {
         "t": "elder",
         "why": "*elder* с than не ставят. «Старше, чем я» — *older than me*."
        },
        {
         "t": "more old",
         "why": "old — короткое слово: *older*, а не more old."
        }
       ]
      },
      {
       "who": 0,
       "t": "Vets usually have ___ free time than office workers, you know.",
       "opts": [
        {
         "t": "less",
         "ok": true,
         "why": "«Меньше, чем»: little → *less* + than."
        },
        {
         "t": "least",
         "why": "*least* — «меньше всех», с the. Здесь сравнение с офисными работниками (than): *less*."
        },
        {
         "t": "littler",
         "why": "little — неправильное слово: *less*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I don't mind. For me it's the ___ job in the world!",
       "opts": [
        {
         "t": "best",
         "ok": true,
         "why": "«Лучшая в мире» — the + *best*."
        },
        {
         "t": "better",
         "why": "*better* — сравнение с одним (than). «Лучшая в мире» — *the best*."
        },
        {
         "t": "goodest",
         "why": "good — неправильное слово: better — *best*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then go for it, Olly!"
      }
     ],
     "why": "good — better — the best; little — less — the least; old — older (с than); further — ещё и «дальнейший».",
     "retry": {
      "names": [
       "Mr Hall",
       "Daisy"
      ],
      "scene": "Дейзи рассказывает учителю, как прошла неделя экзаменов.",
      "lines": [
       {
        "who": 0,
        "t": "How were your exams, Daisy?"
       },
       {
        "who": 1,
        "t": "Not great. My Physics exam was ___ than my History one.",
        "opts": [
         {
          "t": "worse",
          "ok": true,
          "why": "Сравнение двух экзаменов, есть *than*: bad → *worse*."
         },
         {
          "t": "worst",
          "why": "*worst* — «хуже всех», с the. Здесь сравнение двух экзаменов (than): *worse*."
         },
         {
          "t": "badder",
          "why": "bad — неправильное слово: *worse*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry. Ask me if you need ___ help with Physics.",
        "opts": [
         {
          "t": "further",
          "ok": true,
          "why": "«Дополнительная» помощь — в этом значении только *further*."
         },
         {
          "t": "farther",
          "why": "*farther* — только о расстоянии. «Дополнительная помощь» — *further help*."
         },
         {
          "t": "furthest",
          "why": "*furthest* — «самый дальний». Здесь «дополнительная»: *further*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! My brother can help too. He's five years ___ than me.",
        "opts": [
         {
          "t": "older",
          "ok": true,
          "why": "Есть *than* — только *older*."
         },
         {
          "t": "elder",
          "why": "*elder* с than не ставят: *older than me*."
         },
         {
          "t": "oldest",
          "why": "*oldest* — «самый старший», с the. Здесь есть than: *older*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. And try to spend ___ time on your phone and more on revision!",
        "opts": [
         {
          "t": "less",
          "ok": true,
          "why": "«Меньше времени» — little → *less*."
         },
         {
          "t": "least",
          "why": "*least* — «меньше всего», с the. Здесь просто «меньше»: *less*."
         },
         {
          "t": "littler",
          "why": "little — неправильное слово: *less*, а не littler."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK! I want to get the ___ mark in the class next time.",
        "opts": [
         {
          "t": "best",
          "ok": true,
          "why": "«Лучшая в классе» — the + *best*."
         },
         {
          "t": "better",
          "why": "*better* — сравнение с одним (than). «Лучшая в классе» — *the best*."
         },
         {
          "t": "most good",
          "why": "good — неправильное слово: *the best*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's the spirit!"
       }
      ],
      "why": "bad — worse; little — less; old — older (с than); further — «дополнительный»; good — the best."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь неправильные формы: good — better — best, bad — worse — worst, little — less — least. elder — без than; «дальнейший» — further.",
   "items": [
    {
     "s": "Jake is two years elder than his sister.",
     "bad": 4,
     "fix": [
      "older"
     ],
     "why": "С than — только *older*.",
     "wrong": [
      {
       "a": [
        "eldest",
        "oldest"
       ],
       "why": "Это «самый старший». Здесь сравнение с сестрой (than): *older*."
      },
      {
       "a": [
        "more old"
       ],
       "why": "old — короткое слово: *older*."
      }
     ],
     "pick": {
      "5": "*than* стоит правильно — после сравнения с одним.",
      "3": "two years — «на два года», здесь всё верно."
     },
     "retry": {
      "s": "Our Maths teacher is elder than our English teacher.",
      "bad": 4,
      "fix": [
       "older"
      ],
      "why": "С than и не о родственниках — только *older*.",
      "wrong": [
       {
        "a": [
         "eldest",
         "oldest"
        ],
        "why": "Это «самый старший». Здесь сравнение с одним учителем (than): *older*."
       },
       {
        "a": [
         "more old"
        ],
        "why": "old — короткое слово: *older*."
       }
      ],
      "pick": {
       "5": "*than* стоит правильно — после сравнения с одним."
      }
     }
    },
    {
     "s": "Students who want to go on to farther education can apply to college.",
     "bad": 7,
     "fix": [
      "further"
     ],
     "why": "«Дальнейшее образование» — *further education*; farther — только о расстоянии.",
     "wrong": [
      {
       "a": [
        "furthest",
        "farthest"
       ],
       "why": "Это «самый дальний». Нужно «дальнейшее»: *further*."
      }
     ],
     "pick": {
      "8": "education — верно, ошибка в слове перед ним.",
      "12": "college — верно."
     },
     "retry": {
      "s": "For farther information, please contact the school office.",
      "bad": 1,
      "fix": [
       "further"
      ],
      "why": "«Дополнительная информация» — *further information*; farther — только о расстоянии.",
      "wrong": [
       {
        "a": [
         "furthest",
         "farthest"
        ],
        "why": "Это «самый дальний». Нужно «дополнительная»: *further*."
       }
      ],
      "pick": {
       "2": "information — верно, ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "This is the baddest day of my school life!",
     "bad": 3,
     "fix": [
      "worst"
     ],
     "why": "bad — неправильное слово: the *worst*.",
     "wrong": [
      {
       "a": [
        "worse"
       ],
       "why": "*worse* — сравнение с одним (than). С the нужна превосходная: *worst*."
      },
      {
       "a": [
        "badest"
       ],
       "why": "bad — неправильное слово: *worst*."
      }
     ],
     "pick": {
      "2": "*the* стоит правильно — перед «самым».",
      "5": "*of* — верно: the worst day of my life."
     },
     "retry": {
      "s": "Friday is the baddest day of the week for me — six lessons!",
      "bad": 3,
      "fix": [
       "worst"
      ],
      "why": "bad — неправильное слово: the *worst*.",
      "wrong": [
       {
        "a": [
         "worse"
        ],
        "why": "*worse* — сравнение с одним (than). С the нужна превосходная: *worst*."
       },
       {
        "a": [
         "badest"
        ],
        "why": "bad — неправильное слово: *worst*."
       }
      ],
      "pick": {
       "2": "*the* стоит правильно — перед «самым»."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди неправильные формы",
   "hint": "Ищи формы от good, bad, many/much, little, far, old (elder/eldest). Слова с обычным -er/-est не отмечай.",
   "items": [
    {
     "task": "Нажми на все формы сравнения от *неправильных* слов: good, bad, many/much, little, far, old (elder/eldest).",
     "text": "Emma is the eldest of three sisters, and she has the best job in the family — she is a doctor. Her sister Lily is a teacher. Lily earns less money than Emma, but she has more free time. Lily thinks teaching is better than any office job. The youngest sister, Mia, lives the furthest from their parents — in Australia!",
     "ok": [
      3,
      11,
      29,
      36,
      43,
      54
     ],
     "notes": {
      "49": "young — younger — youngest: обычная форма с -est, не неправильная.",
      "3": "eldest — от old, о старшей в семье.",
      "11": "best — от good.",
      "29": "less — от little.",
      "36": "more — от much: «больше свободного времени».",
      "43": "better — от good.",
      "54": "furthest — от far."
     },
     "why": "Неправильные формы: good — better — best, little — less — least, much — more — most, far — further — furthest, old — elder — eldest. youngest — обычная форма.",
     "retry": {
      "task": "Нажми на все формы сравнения от *неправильных* слов: good, bad, many/much, little, far, old (elder/eldest).",
      "text": "My elder brother Tom has the worst handwriting in his class, but he is better at Maths than me. I do more homework than Tom, but I get worse marks! Our cousin Ann is the cleverest student in her school.",
      "ok": [
       1,
       6,
       14,
       21,
       28
      ],
      "notes": {
       "35": "clever — cleverer — cleverest: обычная форма с -est, не неправильная.",
       "1": "elder — от old, о старшем в семье.",
       "6": "worst — от bad.",
       "14": "better — от good.",
       "21": "more — от much: «больше домашней работы».",
       "28": "worse — от bad."
      },
      "why": "Неправильные формы: old — elder, bad — worse — worst, good — better, much — more. cleverest — обычная форма."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи наоборот",
   "say": "Перепиши предложение так, чтобы смысл остался тем же, но начало было другим.",
   "hint": "Противоположные пары: better ↔ worse, more ↔ less. than остаётся на месте.",
   "items": [
    {
     "src": "Ann's marks are worse than Kate's.",
     "task": "Начни так: Kate's marks are …",
     "answers": [
      "Kate's marks are better than Ann's.",
      "Kate's marks are better than Ann's marks."
     ],
     "why": "Если у Анны хуже, то у Кейт *лучше*: worse ↔ *better*.",
     "wrong": [
      {
       "a": [
        "Kate's marks are gooder than Ann's.",
        "Kate's marks are more good than Ann's."
       ],
       "why": "good — неправильное слово: *better*."
      },
      {
       "a": [
        "Kate's marks are best than Ann's.",
        "Kate's marks are the best than Ann's."
       ],
       "why": "С than нужна сравнительная: *better*, а не best."
      }
     ],
     "other": "Нужна сравнительная степень от good + than.",
     "retry": {
      "src": "Tim's presentation was better than Jack's.",
      "task": "Начни так: Jack's presentation was …",
      "answers": [
       "Jack's presentation was worse than Tim's.",
       "Jack's presentation was worse than Tim's presentation."
      ],
      "why": "Если у Тима лучше, то у Джека *хуже*: better ↔ *worse*.",
      "wrong": [
       {
        "a": [
         "Jack's presentation was badder than Tim's.",
         "Jack's presentation was more bad than Tim's."
        ],
        "why": "bad — неправильное слово: *worse*."
       },
       {
        "a": [
         "Jack's presentation was worst than Tim's.",
         "Jack's presentation was the worst than Tim's."
        ],
        "why": "С than нужна сравнительная: *worse*, а не worst."
       }
      ],
      "other": "Нужна сравнительная степень от bad + than."
     }
    },
    {
     "src": "Our school gives less homework than yours.",
     "task": "Начни так: Your school gives …",
     "answers": [
      "Your school gives more homework than ours.",
      "Your school gives more homework than our school."
     ],
     "why": "Если у нас меньше, то у вас *больше*: less ↔ *more*.",
     "wrong": [
      {
       "a": [
        "Your school gives much homework than ours.",
        "Your school gives many homework than ours.",
        "Your school gives more much homework than ours."
       ],
       "why": "much — неправильное слово: сравнительная *more*."
      },
      {
       "a": [
        "Your school gives most homework than ours.",
        "Your school gives the most homework than ours."
       ],
       "why": "С than нужна сравнительная: *more*, а не most."
      }
     ],
     "other": "Нужна сравнительная степень от much + than.",
     "retry": {
      "src": "I have more free time than my brother.",
      "task": "Начни так: My brother has …",
      "answers": [
       "My brother has less free time than me.",
       "My brother has less free time than I do.",
       "My brother has less free time than I."
      ],
      "why": "Если у меня больше, то у брата *меньше*: more ↔ *less*.",
      "wrong": [
       {
        "a": [
         "My brother has littler free time than me.",
         "My brother has more little free time than me."
        ],
        "why": "little — неправильное слово: *less*."
       },
       {
        "a": [
         "My brother has least free time than me.",
         "My brother has the least free time than me."
        ],
        "why": "С than нужна сравнительная: *less*, а не least."
       }
      ],
      "other": "Нужна сравнительная степень от little + than."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Без ошибок?",
   "hint": "Проверь: нет ли gooder / more bad; elder не стоит перед than; с than — сравнительная, с the — превосходная.",
   "items": [
    {
     "q": "Ребята пишут о своей школе. Правильно ли составлено каждое предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "good — better — the best; bad — worse — the worst; little — less; far — further; elder — только перед словом, без than.",
     "rows": [
      {
       "s": "Our school library is the best in the town.",
       "ok": true,
       "why": "the + best + in (место) — всё верно.",
       "brief": "the best in — верно."
      },
      {
       "s": "Mike is elder than his brother.",
       "ok": false,
       "why": "После elder than не ставят. Правильно: Mike is *older* than his brother.",
       "brief": "С than — older."
      },
      {
       "s": "The bus stop is further from school than the metro station.",
       "ok": true,
       "why": "О расстоянии можно и further, и farther — верно.",
       "brief": "further — о расстоянии, верно."
      },
      {
       "s": "This is the most bad canteen food I've ever eaten.",
       "ok": false,
       "why": "bad — неправильное слово: the *worst* canteen food.",
       "brief": "the worst, а не the most bad."
      },
      {
       "s": "I've got less homework today than yesterday.",
       "ok": true,
       "why": "little → less + than — верно.",
       "brief": "less than — верно."
      }
     ],
     "retry": {
      "q": "Ещё несколько предложений о школе. Правильно ли составлено каждое?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "good — better; bad — worse; old — older (с than); further — «дополнительный».",
      "rows": [
       {
        "s": "Our new classroom is better than the old one.",
        "ok": true,
        "why": "good → better + than — верно.",
        "brief": "better than — верно."
       },
       {
        "s": "My eldest brother is an engineer.",
        "ok": true,
        "why": "eldest — о брате, перед словом brother — верно.",
        "brief": "eldest brother — верно."
       },
       {
        "s": "Sue's test was badder than mine.",
        "ok": false,
        "why": "bad — неправильное слово: *worse* than mine.",
        "brief": "worse, а не badder."
       },
       {
        "s": "Kate is elder than all her friends.",
        "ok": false,
        "why": "С than — только *older*: Kate is older than all her friends.",
        "brief": "С than — older."
       },
       {
        "s": "We need further information about the exam.",
        "ok": true,
        "why": "«Дополнительная информация» — further information, верно.",
        "brief": "further information — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "«Самый» — the + best / worst. «…, чем» — сравнительная + than.",
   "items": [
    {
     "ru": "Это лучшая школа в нашем городе.",
     "words": [
      "This",
      "is",
      "the",
      "best",
      "school",
      "in",
      "our",
      "town"
     ],
     "extra": [
      "better"
     ],
     "answer": "This is the best school in our town.",
     "alt": [],
     "why": "«Самая лучшая» — the *best* + in (место).",
     "extraWhy": {
      "better": "*better* — сравнение с одним (than). «Лучшая в городе» — *the best*."
     },
     "other": "Начни с This is the …",
     "retry": {
      "ru": "Это худший день в моей жизни.",
      "words": [
       "This",
       "is",
       "the",
       "worst",
       "day",
       "of",
       "my",
       "life"
      ],
      "extra": [
       "worse"
      ],
      "answer": "This is the worst day of my life.",
      "alt": [],
      "why": "«Самый плохой» — the *worst* + of my life.",
      "extraWhy": {
       "worse": "*worse* — сравнение с одним (than). «Худший в жизни» — *the worst*."
      },
      "other": "Начни с This is the …"
     }
    },
    {
     "ru": "Моя старшая сестра живёт дальше от школы, чем я.",
     "words": [
      "My",
      "elder",
      "sister",
      "lives",
      "further",
      "from",
      "school",
      "than",
      "me"
     ],
     "extra": [
      "more"
     ],
     "answer": "My elder sister lives further from school than me.",
     "alt": [
      "My elder sister lives further than me from school."
     ],
     "why": "elder — о сестре, перед словом sister; far → *further* + than.",
     "extraWhy": {
      "more": "*further* — уже сравнительная форма, more к ней не добавляют."
     },
     "other": "Начни с My elder sister …",
     "retry": {
      "ru": "Мой старший брат тратит меньше времени на домашние задания, чем я.",
      "words": [
       "My",
       "elder",
       "brother",
       "spends",
       "less",
       "time",
       "on",
       "homework",
       "than",
       "me"
      ],
      "extra": [
       "least"
      ],
      "answer": "My elder brother spends less time on homework than me.",
      "alt": [
       "My elder brother spends less time than me on homework."
      ],
      "why": "elder — о брате, перед словом brother; little → *less* + than.",
      "extraWhy": {
       "least": "*least* — «меньше всех», с the. Здесь «меньше, чем я»: *less*."
      },
      "other": "Начни с My elder brother …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Неправильные формы не похожи на исходное слово: good → better. Обычные получают -er/-est.",
   "items": [
    {
     "q": "Четыре слова — неправильные формы сравнения. Одно образуется по обычному правилу. Найди его.",
     "cards": [
      {
       "t": "better",
       "why": "Подходит: good — *better* — best, неправильная форма."
      },
      {
       "t": "worse",
       "why": "Подходит: bad — *worse* — worst, неправильная форма."
      },
      {
       "t": "further",
       "why": "Подходит: far — *further* — furthest, неправильная форма."
      },
      {
       "t": "least",
       "why": "Подходит: little — less — *least*, неправильная форма."
      },
      {
       "t": "happier",
       "why": "Лишнее: happy — *happier* — обычное правило (y → i + -er).",
       "ok": true
      }
     ],
     "why": "better, worse, further, least — от неправильных слов. happier — по обычному правилу.",
     "retry": {
      "q": "Четыре слова — неправильные формы сравнения. Одно образуется по обычному правилу. Найди его.",
      "cards": [
       {
        "t": "elder",
        "why": "Подходит: old — *elder* — eldest, особая форма для членов семьи."
       },
       {
        "t": "more",
        "why": "Подходит: many / much — *more* — most, неправильная форма."
       },
       {
        "t": "worst",
        "why": "Подходит: bad — worse — *worst*, неправильная форма."
       },
       {
        "t": "best",
        "why": "Подходит: good — better — *best*, неправильная форма."
       },
       {
        "t": "bigger",
        "why": "Лишнее: big — *bigger* — обычное правило (удвоение g + -er).",
        "ok": true
       }
      ],
      "why": "elder, more, worst, best — от неправильных слов. bigger — по обычному правилу."
     }
    }
   ]
  }
 ]
};
