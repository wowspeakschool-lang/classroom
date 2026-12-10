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
  "rule": "Хотим уточнить, *какой* человек, предмет или место? Ставим после него слово-связку — по-русски это «который», «чей», «где», «когда», «почему».",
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
   "type": "dialogue",
   "title": "Фотографии с каникул",
   "hint": "*when* — время, *where* — место, *why* — причина (после the reason); *who* — люди, *whose* — «чей».",
   "items": [
    {
     "names": [
      "Mark",
      "Lisa"
     ],
     "scene": "Лиза показывает Марку фотографии с летних каникул у бабушки.",
     "lines": [
      {
       "who": 0,
       "t": "Is that your grandma's house?"
      },
      {
       "who": 1,
       "t": "Yes, it's the house ___ my mum was born.",
       "opts": [
        {
         "t": "where",
         "ok": true,
         "why": "Дом — место, *где* родилась мама: *where*."
        },
        {
         "t": "which",
         "why": "*which* — «который». «Дом, *где* родилась» — о месте, нужно *where*."
        },
        {
         "t": "when",
         "why": "*when* — о времени. А дом — это место: *where*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Who's the man in the red hat?"
      },
      {
       "who": 1,
       "t": "That's Uncle Bob. He's the person ___ taught me to swim.",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Дядя Боб — человек, поэтому *who* (можно и that)."
        },
        {
         "t": "which",
         "why": "*which* — о предметах и животных. О человеке — *who*."
        },
        {
         "t": "whose",
         "why": "*whose* — «чей». А здесь «человек, *который* научил»: *who*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And this is Rex, the dog ___ ball fell into the river!",
       "opts": [
        {
         "t": "whose",
         "ok": true,
         "why": "«Собака, *чей* мяч» — принадлежность: *whose*."
        },
        {
         "t": "which",
         "why": "*which* — «который». А здесь «*чей* мяч» — это *whose*."
        },
        {
         "t": "who",
         "why": "*who* — «который», а нужно «*чей* мяч»: *whose*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! When was that?"
      },
      {
       "who": 1,
       "t": "Last August. It was the week ___ it rained every day.",
       "opts": [
        {
         "t": "when",
         "ok": true,
         "why": "Неделя — время, *когда* шёл дождь: *when* (можно и that)."
        },
        {
         "t": "where",
         "why": "*where* — о месте. А неделя — это время: *when*."
        },
        {
         "t": "why",
         "why": "*why* — о причине, после the reason. А неделя — это время: *when*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So that's the reason ___ you look so wet in all the photos!",
       "opts": [
        {
         "t": "why",
         "ok": true,
         "why": "После *the reason* — *why*: «причина, *почему*»."
        },
        {
         "t": "which",
         "why": "После the reason «почему» — это *why*, а не which."
        },
        {
         "t": "where",
         "why": "*where* — о месте. После the reason — *why*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Exactly!"
      }
     ],
     "why": "the house where (место), the person who (человек), the dog whose ball (чей), the week when (время), the reason why (причина).",
     "retry": {
      "names": [
       "Ann",
       "Mike"
      ],
      "scene": "Майк показывает Анне свою новую школу.",
      "lines": [
       {
        "who": 1,
        "t": "This is the classroom ___ we have English.",
        "opts": [
         {
          "t": "where",
          "ok": true,
          "why": "Класс — место, *где* у нас английский: *where*."
         },
         {
          "t": "which",
          "why": "*which* — «который». «Класс, *где* у нас урок» — о месте, нужно *where*."
         },
         {
          "t": "when",
          "why": "*when* — о времени. А класс — это место: *where*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who's that woman?"
       },
       {
        "who": 1,
        "t": "That's Mrs Lee. She's the teacher ___ helps us with our projects.",
        "opts": [
         {
          "t": "who",
          "ok": true,
          "why": "Учительница — человек, поэтому *who* (можно и that)."
         },
         {
          "t": "which",
          "why": "*which* — о предметах и животных. О человеке — *who*."
         },
         {
          "t": "whose",
          "why": "*whose* — «чей». А здесь «учительница, *которая* помогает»: *who*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And that's Jake, the boy ___ sister is in your class.",
        "opts": [
         {
          "t": "whose",
          "ok": true,
          "why": "«Мальчик, *чья* сестра» — принадлежность: *whose*."
         },
         {
          "t": "who",
          "why": "*who* — «который», а нужно «*чья* сестра»: *whose*."
         },
         {
          "t": "which",
          "why": "*which* — о предметах. А здесь «*чья* сестра» — это *whose*."
         }
        ]
       },
       {
        "who": 0,
        "t": "When is your school concert?"
       },
       {
        "who": 1,
        "t": "In May. That's the month ___ we have lots of school events.",
        "opts": [
         {
          "t": "when",
          "ok": true,
          "why": "Май — время, *когда* много событий: *when* (можно и that)."
         },
         {
          "t": "where",
          "why": "*where* — о месте. А месяц — это время: *when*."
         },
         {
          "t": "why",
          "why": "*why* — о причине, после the reason. А месяц — это время: *when*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is that the reason ___ you're always so busy?",
        "opts": [
         {
          "t": "why",
          "ok": true,
          "why": "После *the reason* — *why*: «причина, *почему*»."
         },
         {
          "t": "which",
          "why": "После the reason «почему» — это *why*, а не which."
         },
         {
          "t": "where",
          "why": "*where* — о месте. После the reason — *why*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is!"
       }
      ],
      "why": "the classroom where (место), the teacher who (человек), the boy whose sister (чей), the month when (время), the reason why (причина)."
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
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "Смотри на начало: человек → who, предмет → which, место → where, время → when, the reason → why, «чей» → whose.",
   "items": [
    {
     "pairs": [
      {
       "l": "A vet is a person",
       "r": "who looks after sick animals.",
       "why": "О человеке — *who*."
      },
      {
       "l": "A camera is a thing",
       "r": "which takes photos.",
       "why": "О предмете — *which*."
      },
      {
       "l": "A library is a place",
       "r": "where you can borrow books.",
       "why": "О месте — *where*."
      },
      {
       "l": "Summer is the season",
       "r": "when we go to the seaside.",
       "why": "О времени — *when*."
      },
      {
       "l": "Nobody knows the reason",
       "r": "why the shop closed.",
       "why": "После the reason — *why*."
      },
      {
       "l": "I've got a cat",
       "r": "whose tail is very long.",
       "why": "«Кошка, *чей* хвост» — *whose*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A pilot is a person",
        "r": "who flies planes.",
        "why": "О человеке — *who*."
       },
       {
        "l": "A fridge is a thing",
        "r": "which keeps food cold.",
        "why": "О предмете — *which*."
       },
       {
        "l": "A museum is a place",
        "r": "where you can see old things.",
        "why": "О месте — *where*."
       },
       {
        "l": "Monday is the day",
        "r": "when I have swimming lessons.",
        "why": "О времени — *when*."
       },
       {
        "l": "Tell me the reason",
        "r": "why you're upset.",
        "why": "После the reason — *why*."
       },
       {
        "l": "Tom has got a dog",
        "r": "whose ears are very long.",
        "why": "«Собака, *чьи* уши» — *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Какую связку можно убрать?",
   "hint": "Смотри, что идёт сразу после связки. Новое «кто» (we, I, Dad, he) — связку можно убрать. Сразу глагол — нельзя.",
   "items": [
    {
     "task": "Нажми на все связки (who, which, that), которые можно *убрать*.",
     "text": "The film that we watched on Saturday was great. The girl who sat next to me laughed all the time. The popcorn which Dad bought was delicious, and the friends who we met there were nice.",
     "ok": [
      2,
      22,
      30
     ],
     "notes": {
      "11": "После *who* сразу глагол *sat* (кто сидел?) — убрать нельзя."
     },
     "why": "Можно убрать: that (we watched), which (Dad bought), who (we met). Нельзя: who sat — после него сразу глагол.",
     "retry": {
      "task": "Нажми на все связки (who, which, that), которые можно *убрать*.",
      "text": "The book that I'm reading is about a famous explorer. The man who wrote it lives in our town. The photos which he took are amazing, and the places that he visited are beautiful.",
      "ok": [
       2,
       21,
       29
      ],
      "notes": {
       "12": "После *who* сразу глагол *wrote* (кто написал?) — убрать нельзя."
      },
      "why": "Можно убрать: that (I'm reading), which (he took), that (he visited). Нельзя: who wrote — после него сразу глагол."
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
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "who — люди, which — предметы, whose — «чей» (без his / her), where — место, when — время, why — после the reason. Связку перед глаголом не убираем.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "That's the woman whose her daughter is a singer.",
       "ok": false,
       "why": "*whose* уже значит «её» — her лишнее: *whose daughter*.",
       "brief": "her лишнее."
      },
      {
       "s": "The present you gave me is lovely.",
       "ok": true,
       "why": "Верно: после места связки идёт *you*, поэтому which/that можно не ставить.",
       "brief": "связку можно убрать."
      },
      {
       "s": "The boy lives next door is my friend.",
       "ok": false,
       "why": "После связки сразу глагол *lives* — убирать нельзя: *The boy who lives next door…*",
       "brief": "нужен who."
      },
      {
       "s": "This is the town where I was born.",
       "ok": true,
       "why": "Верно: город — место, *where*.",
       "brief": "место → where."
      },
      {
       "s": "The camera who I bought is new.",
       "ok": false,
       "why": "*who* — только о людях. О камере — *which / that*.",
       "brief": "нужно which."
      },
      {
       "s": "I remember the day when we met.",
       "ok": true,
       "why": "Верно: день — время, *when*.",
       "brief": "время → when."
      }
     ],
     "why": "who — люди, which — предметы, whose — «чей» (без his / her), where — место, when — время, why — после the reason. Связку перед глаголом не убираем.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "He's the writer whose books are popular.",
        "ok": true,
        "why": "Верно: «писатель, *чьи* книги» — *whose*.",
        "brief": "чей → whose."
       },
       {
        "s": "The woman works in the library is my aunt.",
        "ok": false,
        "why": "После связки сразу глагол *works* — убирать нельзя: *The woman who works…*",
        "brief": "нужен who."
       },
       {
        "s": "The photos we took in Paris are amazing.",
        "ok": true,
        "why": "Верно: после места связки идёт *we*, поэтому which/that можно не ставить.",
        "brief": "связку можно убрать."
       },
       {
        "s": "That's the reason which I'm late.",
        "ok": false,
        "why": "После *the reason* — *why*: That's the reason why I'm late.",
        "brief": "нужно why."
       },
       {
        "s": "She's the girl who drawing won the prize.",
        "ok": false,
        "why": "«Девочка, *чей* рисунок» — *whose drawing*.",
        "brief": "нужно whose."
       },
       {
        "s": "The park where we play is near my house.",
        "ok": true,
        "why": "Верно: парк — место, *where*.",
        "brief": "место → where."
       }
      ],
      "why": "who — люди, which — предметы, whose — «чей» (без his / her), where — место, when — время, why — после the reason. Связку перед глаголом не убираем."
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
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Место → where, «чей» → whose. Если после связки идёт новое «кто» (we, Mum), связку можно не ставить.",
   "items": [
    {
     "ru": "Это город, где живут мои бабушка и дедушка.",
     "words": [
      "this",
      "is",
      "the",
      "town",
      "where",
      "my",
      "grandparents",
      "live"
     ],
     "extra": [
      "which"
     ],
     "answer": "This is the town where my grandparents live.",
     "why": "Город — место, «*где* живут» — *where*.",
     "wrong": [
      {
       "a": "this is the town my grandparents live where",
       "why": "*where* стоит сразу после слова town: *the town where my grandparents live*."
      }
     ],
     "extraWhy": {
      "which": "*which* — «который». «Город, *где* живут» — *where*."
     },
     "other": "This is the town + where + кто живёт.",
     "retry": {
      "ru": "Это мальчик, чей папа — известный писатель.",
      "words": [
       "that's",
       "the",
       "boy",
       "whose",
       "father",
       "is",
       "a",
       "famous",
       "writer"
      ],
      "extra": [
       "who"
      ],
      "answer": "That's the boy whose father is a famous writer.",
      "why": "«Мальчик, *чей* папа» — *whose father*.",
      "wrong": [
       {
        "a": "that's the boy father whose is a famous writer",
        "why": "*whose* стоит перед тем, чьё: *whose father*."
       }
      ],
      "extraWhy": {
       "who": "*who* — «который». «*Чей* папа» — *whose*."
      },
      "other": "That's the boy + whose father + is a famous writer."
     }
    },
    {
     "ru": "Фильм, который мы вчера смотрели, был смешной. (Собери без связки.)",
     "words": [
      "the",
      "film",
      "we",
      "watched",
      "yesterday",
      "was",
      "funny"
     ],
     "extra": [
      "what"
     ],
     "answer": "The film we watched yesterday was funny.",
     "why": "После места связки идёт *we*, поэтому which/that можно не ставить.",
     "wrong": [
      {
       "a": "the film was funny we watched yesterday",
       "why": "Уточнение «который мы смотрели» стоит сразу после слова film."
      }
     ],
     "extraWhy": {
      "what": "*what* так предложения не связывает. Можно which / that — или ничего."
     },
     "other": "The film + we watched yesterday + was funny.",
     "retry": {
      "ru": "Торт, который испекла мама, был очень вкусный. (Собери без связки.)",
      "words": [
       "the",
       "cake",
       "Mum",
       "made",
       "was",
       "delicious"
      ],
      "extra": [
       "what"
      ],
      "answer": "The cake Mum made was delicious.",
      "why": "После места связки идёт *Mum*, поэтому which/that можно не ставить.",
      "wrong": [
       {
        "a": "the cake was delicious Mum made",
        "why": "Уточнение «который испекла мама» стоит сразу после слова cake."
       }
      ],
      "extraWhy": {
       "what": "*what* так предложения не связывает. Можно which / that — или ничего."
      },
      "other": "The cake + Mum made + was delicious."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Связку можно убрать, если после неё идёт новое «кто» (Mum, we, I, you). Если сразу глагол — нельзя.",
   "items": [
    {
     "q": "В трёх фразах связку можно убрать. В какой — нельзя?",
     "cards": [
      {
       "t": "the cake *that* Mum made",
       "why": "После that идёт *Mum* — можно убрать. Подходит."
      },
      {
       "t": "the song *which* we heard",
       "why": "После which идёт *we* — можно убрать. Подходит."
      },
      {
       "t": "the boy *who* lives next door",
       "ok": true,
       "why": "После who сразу глагол *lives* (кто живёт?) — убрать нельзя."
      },
      {
       "t": "the people *who* we met",
       "why": "После who идёт *we* — можно убрать. Подходит."
      }
     ],
     "why": "the cake Mum made, the song we heard, the people we met — но the boy *who* lives next door.",
     "retry": {
      "q": "В трёх фразах связку можно убрать. В какой — нельзя?",
      "cards": [
       {
        "t": "the book *which* I'm reading",
        "why": "После which идёт *I* — можно убрать. Подходит."
       },
       {
        "t": "the man *who* helped us",
        "ok": true,
        "why": "После who сразу глагол *helped* (кто помог?) — убрать нельзя."
       },
       {
        "t": "the photo *that* you took",
        "why": "После that идёт *you* — можно убрать. Подходит."
       },
       {
        "t": "the friend *who* I called",
        "why": "После who идёт *I* — можно убрать. Подходит."
       }
      ],
      "why": "the book I'm reading, the photo you took, the friend I called — но the man *who* helped us."
     }
    }
   ]
  }
 ]
};
