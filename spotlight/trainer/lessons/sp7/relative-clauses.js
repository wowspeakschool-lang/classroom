/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-relative-clauses",
 "grade": 7,
 "group": "10+",
 "module": "Module 3 · Profiles",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: who, which, that, whose, when, where, why",
 "video": "10+/Relative pronouns and adverbs.mp4",
 "memo": {
  "rule": "Хотим уточнить, *какой* человек, предмет или место? Ставим после него слово-связку — по-русски это «который», «чей», «где», «когда».",
  "table": {
   "head": [
    "Связка",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:who}\n{b:that}",
     "*который* — о людях",
     "a *friend* {b:who} lives in London\nдруг, {b:который} живёт в Лондоне"
    ],
    [
     "{b:which}\n{b:that}",
     "*который* — о предметах и животных",
     "the *camera* {b:which} I bought\nфотоаппарат, {b:который} я купил"
    ],
    [
     "{b:whose}",
     "*чей*",
     "the *boy* {b:whose} father is a writer\nмальчик, {b:чей} папа — писатель"
    ],
    [
     "{b:where}",
     "*где*",
     "the *town* {b:where} I was born\nгород, {b:где} я родился"
    ],
    [
     "{b:when}",
     "*когда*",
     "the *day* {b:when} we met\nдень, {b:когда} мы встретились"
    ],
    [
     "{b:why}",
     "*почему* — после the reason",
     "the *reason* {b:why} she left\nпричина, {b:почему} она ушла"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда связку можно не говорить",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{g:Можно}",
      "The book ({b:that}) *I* am reading is great.\nКнига, (которую) я читаю, — отличная.",
      "после связки идёт *кто-то другой* (I)"
     ],
     [
      "{r:Нельзя}",
      "The girl {b:who} *lives* next door is kind.\nДевочка, которая живёт рядом, — добрая.",
      "после связки сразу *глагол*"
     ],
     [
      "{r:Нельзя}",
      "the boy {b:whose} father…",
      "*whose* не убирается никогда"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the camera who I bought",
    "good": "the camera which I bought",
    "why": "*who* — только о людях."
   },
   {
    "bad": "the town which I was born",
    "good": "the town where I was born",
    "why": "О месте — *where* (или which … *in*)."
   }
  ],
  "note": "*whom* — книжный вариант who, когда это дополнение: the man whom we met. В разговоре чаще who или that.",
  "examples": [
   {
    "en": "A vet is a person who looks after sick animals.",
    "ru": "Ветеринар — это человек, который лечит больных животных."
   },
   {
    "en": "That's the boy whose father is a famous writer.",
    "ru": "Это тот мальчик, чей папа — известный писатель."
   },
   {
    "en": "This is the town where my grandparents live.",
    "ru": "Это город, где живут мои бабушка и дедушка."
   },
   {
    "en": "The film (that) we watched yesterday was funny.",
    "ru": "Фильм, который мы вчера смотрели, был смешной."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "who, which или whose?",
   "hint": "*who* — о людях, *which* — о предметах и животных, *whose* — «чей».",
   "items": [
    {
     "q": "A vet is a person ___ looks after sick animals.",
     "opts": [
      {
       "t": "who",
       "ok": true,
       "why": "Ветеринар — человек, поэтому *who* (можно и that)."
      },
      {
       "t": "which",
       "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
      },
      {
       "t": "whose",
       "why": "*whose* — «чей». А здесь нужно «который»."
      }
     ],
     "retry": {
      "q": "A pilot is a person ___ flies planes.",
      "opts": [
       {
        "t": "who",
        "ok": true,
        "why": "Пилот — человек, поэтому *who* (можно и that)."
       },
       {
        "t": "which",
        "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей». А здесь нужно «который»."
       }
      ]
     }
    },
    {
     "q": "This is the camera ___ my grandad gave me.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "Камера — предмет, поэтому *which* (можно и that)."
      },
      {
       "t": "who",
       "why": "*who* — только о людях, а камера — предмет."
      },
      {
       "t": "where",
       "why": "*where* — о месте («где»). Камера — не место."
      }
     ],
     "retry": {
      "q": "Where's the book ___ you lent me?",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "Книга — предмет, поэтому *which* (можно и that)."
       },
       {
        "t": "who",
        "why": "*who* — только о людях, а книга — предмет."
       },
       {
        "t": "where",
        "why": "*where* — о месте («где»). Книга — не место."
       }
      ]
     }
    },
    {
     "q": "That's the boy ___ father is a famous writer.",
     "opts": [
      {
       "t": "whose",
       "ok": true,
       "why": "«Мальчик, *чей* папа» — принадлежность, нужно *whose*."
      },
      {
       "t": "who",
       "why": "*who* — «который». А здесь «чей папа» — это *whose*."
      },
      {
       "t": "which",
       "why": "*which* — о предметах. А здесь «чей папа» — это *whose*."
      }
     ],
     "retry": {
      "q": "I have a friend ___ brother plays in a band.",
      "opts": [
       {
        "t": "whose",
        "ok": true,
        "why": "«Друг, *чей* брат» — принадлежность, нужно *whose*."
       },
       {
        "t": "who",
        "why": "*who* — «который». А здесь «чей брат» — это *whose*."
       },
       {
        "t": "which",
        "why": "*which* — о предметах. А здесь «чей брат» — это *whose*."
       }
      ]
     }
    },
    {
     "q": "I've got a friend ___ can speak three languages.",
     "opts": [
      {
       "t": "who",
       "ok": true,
       "why": "Друг — человек, поэтому *who* (можно и that)."
      },
      {
       "t": "which",
       "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
      },
      {
       "t": "whose",
       "why": "*whose* — «чей». А здесь «друг, *который* говорит»."
      }
     ],
     "retry": {
      "q": "Mrs Smith is a teacher ___ everyone loves.",
      "opts": [
       {
        "t": "who",
        "ok": true,
        "why": "Учительница — человек, поэтому *who* (можно that или whom)."
       },
       {
        "t": "which",
        "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей». А здесь «учительница, *которую* все любят»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "when, where или why?",
   "hint": "*when* — время, *where* — место, *why* — причина (после the reason).",
   "items": [
    {
     "q": "This is the house ___ I was born.",
     "opts": [
      {
       "t": "where",
       "ok": true,
       "why": "Дом — место, где я родился, — *where*."
      },
      {
       "t": "when",
       "why": "*when* — о времени. А дом — это место."
      },
      {
       "t": "why",
       "why": "*why* — о причине (обычно после the reason). А дом — это место."
      }
     ],
     "retry": {
      "q": "Let's go back to the café ___ we had pizza last week.",
      "opts": [
       {
        "t": "where",
        "ok": true,
        "why": "Кафе — место, где мы ели пиццу, — *where*."
       },
       {
        "t": "when",
        "why": "*when* — о времени. А кафе — это место."
       },
       {
        "t": "why",
        "why": "*why* — о причине (обычно после the reason). А кафе — это место."
       }
      ]
     }
    },
    {
     "q": "Summer is the season ___ we go to the seaside.",
     "opts": [
      {
       "t": "when",
       "ok": true,
       "why": "Лето — время, когда мы ездим на море, — *when*."
      },
      {
       "t": "where",
       "why": "*where* — о месте. А лето — это время."
      },
      {
       "t": "which",
       "why": "*which* — «который». Но «сезон, *когда* мы ездим» — о времени, нужно *when*."
      }
     ],
     "retry": {
      "q": "I remember the day ___ I first rode a bike.",
      "opts": [
       {
        "t": "when",
        "ok": true,
        "why": "День — время, когда я впервые поехал на велосипеде, — *when*."
       },
       {
        "t": "where",
        "why": "*where* — о месте. А день — это время."
       },
       {
        "t": "which",
        "why": "*which* — «который». Но «день, *когда* я поехал» — о времени, нужно *when*."
       }
      ]
     }
    },
    {
     "q": "Nobody knows the reason ___ the shop closed.",
     "opts": [
      {
       "t": "why",
       "ok": true,
       "why": "После *the reason* — *why*: причина, почему."
      },
      {
       "t": "when",
       "why": "*when* — о времени. А здесь причина (the reason) — *why*."
      },
      {
       "t": "where",
       "why": "*where* — о месте. А здесь причина (the reason) — *why*."
      }
     ],
     "retry": {
      "q": "Tell me the reason ___ you're upset.",
      "opts": [
       {
        "t": "why",
        "ok": true,
        "why": "После *the reason* — *why*: причина, почему."
       },
       {
        "t": "when",
        "why": "*when* — о времени. А здесь причина (the reason) — *why*."
       },
       {
        "t": "where",
        "why": "*where* — о месте. А здесь причина (the reason) — *why*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связующее слово",
   "say": "Если подходят два слова, засчитаем любое.",
   "hint": "who/that — люди, which/that — предметы, whose — чей, when — время, where — место.",
   "items": [
    {
     "q": "Sally is a girl ___ always tells the truth. She's really honest.",
     "answers": [
      "who",
      "that"
     ],
     "why": "О человеке — *who* (или that). Здесь его нельзя опустить: оно подлежащее (кто говорит правду?).",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
      },
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей». А здесь нужно «которая»."
      }
     ],
     "retry": {
      "q": "Jack is a boy ___ loves helping people. He's very caring.",
      "answers": [
       "who",
       "that"
      ],
      "why": "О человеке — *who* (или that). Здесь его нельзя опустить: оно подлежащее (кто любит помогать?).",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
       },
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей». А здесь нужно «который»."
       }
      ]
     }
    },
    {
     "q": "The house ___ roof is red belongs to my aunt.",
     "answers": [
      "whose"
     ],
     "why": "«Дом, *чья* крыша» — принадлежность, *whose*. Да, whose бывает и с предметами.",
     "wrong": [
      {
       "a": [
        "which",
        "that"
       ],
       "why": "«Дом, *чья* крыша» — это принадлежность, нужно *whose*."
      },
      {
       "a": [
        "who",
        "who's"
       ],
       "why": "*who* — «который», о людях (who's = who is). Здесь «чья крыша» — *whose*."
      }
     ],
     "retry": {
      "q": "I've got a cat ___ tail is very long.",
      "answers": [
       "whose"
      ],
      "why": "«Кошка, *чей* хвост» — принадлежность, *whose*. Да, whose бывает и с животными.",
      "wrong": [
       {
        "a": [
         "which",
         "that"
        ],
        "why": "«Кошка, *чей* хвост» — это принадлежность, нужно *whose*."
       },
       {
        "a": [
         "who",
         "who's"
        ],
        "why": "*who* — «который» (who's = who is). Здесь «чей хвост» — *whose*."
       }
      ]
     }
    },
    {
     "q": "Is this the café ___ you met your best friend?",
     "answers": [
      "where",
      "in which"
     ],
     "why": "О месте — *where*.",
     "wrong": [
      {
       "a": [
        "which",
        "that"
       ],
       "why": "*which/that* без предлога не заменяют «где». О месте — *where*."
      },
      {
       "a": [
        "when"
       ],
       "why": "*when* — о времени, а кафе — место."
      }
     ],
     "retry": {
      "q": "This is the park ___ we play football after school.",
      "answers": [
       "where",
       "in which"
      ],
      "why": "О месте — *where*.",
      "wrong": [
       {
        "a": [
         "which",
         "that"
        ],
        "why": "*which/that* без предлога не заменяют «где». О месте — *where*."
       },
       {
        "a": [
         "when"
        ],
        "why": "*when* — о времени, а парк — место."
       }
      ]
     }
    },
    {
     "q": "I'll never forget the day ___ I won the competition.",
     "answers": [
      "when",
      "that",
      "on which"
     ],
     "why": "О времени — *when* (можно that или вообще опустить: the day I won).",
     "wrong": [
      {
       "a": [
        "where"
       ],
       "why": "*where* — о месте, а день — это время."
      },
      {
       "a": [
        "which"
       ],
       "why": "«День, *когда*» — о времени говорим *when* (или that)."
      }
     ],
     "retry": {
      "q": "2020 was the year ___ my little sister was born.",
      "answers": [
       "when",
       "that",
       "in which"
      ],
      "why": "О времени — *when* (можно that или вообще опустить: the year my sister was born).",
      "wrong": [
       {
        "a": [
         "where"
        ],
        "why": "*where* — о месте, а год — это время."
       },
       {
        "a": [
         "which"
        ],
        "why": "«Год, *когда*» — о времени говорим *when* (или that)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно ли убрать выделенное слово?",
   "hint": "Посмотри, что идёт сразу после who/which/that. Новое подлежащее (I, we, you, Mum…) — слово можно убрать. Сразу глагол — нельзя.",
   "items": [
    {
     "cols": [
      "Можно убрать",
      "Нельзя убрать"
     ],
     "why": "who/which/that можно убрать, только если после них идёт новое подлежащее. whose не убирается никогда.",
     "cards": [
      {
       "t": "The film *that* we watched was funny.",
       "c": 0,
       "why": "После that идёт *we* — новое подлежащее. Можно сказать: The film we watched…"
      },
      {
       "t": "The girl *who* lives next door is very kind.",
       "c": 1,
       "why": "После who сразу глагол (lives): who — подлежащее (кто живёт?), убирать нельзя."
      },
      {
       "t": "The book *which* you gave me is great.",
       "c": 0,
       "why": "После which идёт *you* — новое подлежащее. Можно: The book you gave me…"
      },
      {
       "t": "The man *who* helped us was a doctor.",
       "c": 1,
       "why": "После who сразу глагол (helped): who — подлежащее, убирать нельзя."
      },
      {
       "t": "That's the boy *whose* dog won the prize.",
       "c": 1,
       "why": "*whose* не опускается никогда."
      },
      {
       "t": "The people *who* we met on holiday were friendly.",
       "c": 0,
       "why": "После who идёт *we* — новое подлежащее. Можно: The people we met…"
      }
     ],
     "retry": {
      "cols": [
       "Можно убрать",
       "Нельзя убрать"
      ],
      "why": "who/which/that можно убрать, только если после них идёт новое подлежащее. whose не убирается никогда.",
      "cards": [
       {
        "t": "The cake *that* Mum made was delicious.",
        "c": 0,
        "why": "После that идёт *Mum* — новое подлежащее. Можно: The cake Mum made…"
       },
       {
        "t": "The boy *who* sits next to me is from Spain.",
        "c": 1,
        "why": "После who сразу глагол (sits): who — подлежащее, убирать нельзя."
       },
       {
        "t": "The museum *which* we visited was huge.",
        "c": 0,
        "why": "После which идёт *we* — новое подлежащее. Можно: The museum we visited…"
       },
       {
        "t": "The dog *that* barks all night lives next door.",
        "c": 1,
        "why": "После that сразу глагол (barks): that — подлежащее, убирать нельзя."
       },
       {
        "t": "She's the singer *whose* songs I love.",
        "c": 1,
        "why": "*whose* не опускается никогда."
       },
       {
        "t": "The teacher *who* I like most is Mr Brown.",
        "c": 0,
        "why": "После who идёт *I* — новое подлежащее. Можно: The teacher I like most…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения в одно",
   "hint": "Второе предложение становится придаточным: he/she/it → *who/which*, his/her → *whose*, there → *where*.",
   "items": [
    {
     "src": "I have a friend. She lives in London.",
     "answers": [
      "I have a friend who lives in London.",
      "I have a friend that lives in London."
     ],
     "why": "*She* превращается в *who* (или that).",
     "wrong": [
      {
       "a": [
        "I have a friend who she lives in London.",
        "I have a friend that she lives in London."
       ],
       "why": "*who* уже заменяет she — второе подлежащее не нужно."
      },
      {
       "a": [
        "I have a friend which lives in London."
       ],
       "why": "*which* — о предметах и животных. О человеке говорим *who* (или that)."
      }
     ],
     "other": "Начни так: I have a friend … — и замени *she* связующим словом.",
     "retry": {
      "src": "Here's the photo. It won the competition.",
      "answers": [
       "Here's the photo which won the competition.",
       "Here's the photo that won the competition.",
       "Here is the photo which won the competition.",
       "Here is the photo that won the competition."
      ],
      "why": "*It* превращается в *which* (или that).",
      "wrong": [
       {
        "a": [
         "Here's the photo which it won the competition.",
         "Here's the photo that it won the competition."
        ],
        "why": "*which* уже заменяет it — it больше не нужно."
       },
       {
        "a": [
         "Here's the photo who won the competition."
        ],
        "why": "*who* — о людях, а фото — предмет."
       }
      ],
      "other": "Начни так: Here's the photo … — и замени *it* связующим словом."
     }
    },
    {
     "src": "That's the man. His son is a famous actor.",
     "answers": [
      "That's the man whose son is a famous actor.",
      "That is the man whose son is a famous actor."
     ],
     "why": "*His* превращается в *whose*: «чей сын».",
     "wrong": [
      {
       "a": [
        "That's the man who his son is a famous actor.",
        "That's the man who's son is a famous actor.",
        "That's the man whose his son is a famous actor."
       ],
       "why": "«Чей сын» — одно слово *whose* вместо his. А who's = who is — это другое."
      }
     ],
     "other": "Начни так: That's the man … — и замени *his* связующим словом.",
     "retry": {
      "src": "She's the girl. Her drawing won first prize.",
      "answers": [
       "She's the girl whose drawing won first prize.",
       "She is the girl whose drawing won first prize."
      ],
      "why": "*Her* превращается в *whose*: «чей рисунок».",
      "wrong": [
       {
        "a": [
         "She's the girl who her drawing won first prize.",
         "She's the girl who's drawing won first prize.",
         "She's the girl whose her drawing won first prize."
        ],
        "why": "«Чей рисунок» — одно слово *whose* вместо her. А who's = who is — это другое."
       }
      ],
      "other": "Начни так: She's the girl … — и замени *her* связующим словом."
     }
    },
    {
     "src": "I know a café. We can have lunch there.",
     "answers": [
      "I know a café where we can have lunch.",
      "I know a café we can have lunch in.",
      "I know a café that we can have lunch in.",
      "I know a café which we can have lunch in.",
      "I know a café in which we can have lunch."
     ],
     "why": "*There* превращается в *where*.",
     "wrong": [
      {
       "a": [
        "I know a café where we can have lunch there."
       ],
       "why": "*where* уже значит «там» — there не нужно."
      },
      {
       "a": [
        "I know a café which we can have lunch.",
        "I know a café that we can have lunch."
       ],
       "why": "*which/that* без предлога не заменяют «там». О месте — *where*."
      }
     ],
     "other": "Начни так: I know a café … — и замени *there* связующим словом.",
     "retry": {
      "src": "This is the beach. We went swimming there.",
      "answers": [
       "This is the beach where we went swimming."
      ],
      "why": "*There* превращается в *where*.",
      "wrong": [
       {
        "a": [
         "This is the beach where we went swimming there."
        ],
        "why": "*where* уже значит «там» — there не нужно."
       },
       {
        "a": [
         "This is the beach which we went swimming.",
         "This is the beach that we went swimming."
        ],
        "why": "*which/that* без предлога не заменяют «там». О месте — *where*."
       }
      ],
      "other": "Начни так: This is the beach … — и замени *there* связующим словом."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "who — люди, which — предметы, whose — чей, where — место, when — время, why — после the reason.",
   "items": [
    {
     "s": "She's the singer which won the competition.",
     "bad": 3,
     "fix": [
      "who",
      "that"
     ],
     "why": "Певица — человек: *who* (или that).",
     "wrong": [
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей». Здесь нужно «которая»."
      }
     ],
     "retry": {
      "s": "He's the boy which broke the window.",
      "bad": 3,
      "fix": [
       "who",
       "that"
      ],
      "why": "Мальчик — человек: *who* (или that).",
      "wrong": [
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей». Здесь нужно «который»."
       }
      ]
     }
    },
    {
     "s": "This is the girl who mother is a doctor.",
     "bad": 4,
     "fix": [
      "whose"
     ],
     "why": "«Девочка, *чья* мама» — *whose*.",
     "wrong": [
      {
       "a": [
        "who's"
       ],
       "why": "*who's* = who is. «Чья» — это *whose*."
      }
     ],
     "retry": {
      "s": "I met a man who car was stolen.",
      "bad": 4,
      "fix": [
       "whose"
      ],
      "why": "«Мужчина, *чью* машину украли» — *whose*.",
      "wrong": [
       {
        "a": [
         "who's"
        ],
        "why": "*who's* = who is. «Чья» — это *whose*."
       }
      ]
     }
    },
    {
     "s": "This is the town when my dad grew up.",
     "bad": 4,
     "fix": [
      "where"
     ],
     "why": "Город — место: *where*.",
     "wrong": [
      {
       "a": [
        "which",
        "that"
       ],
       "why": "*which/that* без предлога не заменяют «где». О месте — *where*."
      }
     ],
     "retry": {
      "s": "Do you remember the summer where we went to Italy?",
      "bad": 5,
      "fix": [
       "when",
       "that"
      ],
      "why": "Лето — время: *when* (или that).",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "«Лето, *когда*» — о времени говорим *when*."
       }
      ]
     }
    },
    {
     "s": "That's the reason which I'm late.",
     "bad": 3,
     "fix": [
      "why",
      "that"
     ],
     "why": "После *the reason* — *why*: «причина, почему».",
     "wrong": [
      {
       "a": [
        "when",
        "where"
       ],
       "why": "Здесь причина (the reason) — нужно *why*."
      }
     ],
     "retry": {
      "s": "Tell me the reason which you left early.",
      "bad": 4,
      "fix": [
       "why",
       "that"
      ],
      "why": "После *the reason* — *why*: «причина, почему».",
      "wrong": [
       {
        "a": [
         "when",
         "where"
        ],
        "why": "Здесь причина (the reason) — нужно *why*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какое предложение верное?",
   "hint": "Подлежащее придаточного (who lives, which barks) убирать нельзя. *what* не связывает предложения так, как which/that.",
   "items": [
    {
     "opts": [
      {
       "t": "The boy who lives next door is my friend.",
       "ok": true,
       "why": "*who* — подлежащее придаточного (кто живёт?), поэтому его нельзя убрать."
      },
      {
       "t": "The boy lives next door is my friend.",
       "why": "Здесь убрали *who*, а оно — подлежащее (кто живёт по соседству?). Без него предложение разваливается."
      },
      {
       "t": "The boy which lives next door is my friend.",
       "why": "*which* — о предметах. О мальчике — *who* (или that)."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "The woman who works in the library is my aunt.",
        "ok": true,
        "why": "*who* — подлежащее придаточного (кто работает?), поэтому его нельзя убрать."
       },
       {
        "t": "The woman works in the library is my aunt.",
        "why": "Здесь убрали *who*, а оно — подлежащее (кто работает в библиотеке?). Без него предложение разваливается."
       },
       {
        "t": "The woman which works in the library is my aunt.",
        "why": "*which* — о предметах. О женщине — *who* (или that)."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "The present you gave me is lovely.",
       "ok": true,
       "why": "Здесь опущено *which/that*: оно дополнение (после него шло бы новое подлежащее you), поэтому его можно не ставить."
      },
      {
       "t": "The present what you gave me is lovely.",
       "why": "*what* не связывает части предложения так. Нужно *which/that* — или ничего."
      },
      {
       "t": "The present who you gave me is lovely.",
       "why": "*who* — о людях, а подарок — предмет."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "The photos we took in Paris are amazing.",
        "ok": true,
        "why": "Здесь опущено *which/that*: оно дополнение (после него шло бы новое подлежащее we), поэтому его можно не ставить."
       },
       {
        "t": "The photos what we took in Paris are amazing.",
        "why": "*what* не связывает части предложения так. Нужно *which/that* — или ничего."
       },
       {
        "t": "The photos who we took in Paris are amazing.",
        "why": "*who* — о людях, а фотографии — предметы."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "That's the woman whose daughter is a famous singer.",
       "ok": true,
       "why": "«Женщина, *чья* дочь» — *whose*."
      },
      {
       "t": "That's the woman who daughter is a famous singer.",
       "why": "«Чья дочь» — это *whose*, а не who."
      },
      {
       "t": "That's the woman whose her daughter is a famous singer.",
       "why": "*whose* уже заменяет her («её») — второй раз her не нужно."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "He's the writer whose books are popular all over the world.",
        "ok": true,
        "why": "«Писатель, *чьи* книги» — *whose*."
       },
       {
        "t": "He's the writer who books are popular all over the world.",
        "why": "«Чьи книги» — это *whose*, а не who."
       },
       {
        "t": "He's the writer whose his books are popular all over the world.",
        "why": "*whose* уже заменяет his («его») — второй раз his не нужно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Убери who / which / that",
   "say": "Во всех этих предложениях связующее слово можно опустить. Перепиши без него.",
   "hint": "Убираем только связующее слово — остальное не меняется.",
   "items": [
    {
     "src": "The book which I'm reading is very exciting.",
     "answers": [
      "The book I'm reading is very exciting.",
      "The book I am reading is very exciting."
     ],
     "why": "После which идёт *I* — новое подлежащее, поэтому which можно убрать.",
     "other": "Убери только *which* — остальные слова оставь как есть.",
     "retry": {
      "src": "The jeans that I bought yesterday are too long.",
      "answers": [
       "The jeans I bought yesterday are too long."
      ],
      "why": "После that идёт *I* — новое подлежащее, поэтому that можно убрать.",
      "other": "Убери только *that* — остальные слова оставь как есть."
     }
    },
    {
     "src": "The girl who we met at the party is Kate's cousin.",
     "answers": [
      "The girl we met at the party is Kate's cousin."
     ],
     "why": "После who идёт *we* — новое подлежащее, поэтому who можно убрать.",
     "other": "Убери только *who* — остальные слова оставь как есть.",
     "retry": {
      "src": "The teacher who we like most is Mrs Brown.",
      "answers": [
       "The teacher we like most is Mrs Brown."
      ],
      "why": "После who идёт *we* — новое подлежащее, поэтому who можно убрать.",
      "other": "Убери только *who* — остальные слова оставь как есть."
     }
    },
    {
     "src": "Is this the song that you told me about?",
     "answers": [
      "Is this the song you told me about?"
     ],
     "why": "После that идёт *you* — новое подлежащее, поэтому that можно убрать.",
     "other": "Убери только *that* — остальные слова оставь как есть.",
     "retry": {
      "src": "Where's the map that Dad gave us?",
      "answers": [
       "Where's the map Dad gave us?",
       "Where is the map Dad gave us?"
      ],
      "why": "После that идёт *Dad* — новое подлежащее, поэтому that можно убрать.",
      "other": "Убери только *that* — остальные слова оставь как есть."
     }
    }
   ]
  }
 ]
};
