/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-relative-clauses",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: who, which, that, whose, when, where, why",
 "video": "10+/Relative pronouns and adverbs.mp4",
 "memo": {
  "rule": "Хотим уточнить, *какой именно* человек, предмет, место или день? Ставим после него слово-связку — по-русски это «который», «чей», «где», «когда», «почему».",
  "table": {
   "head": [
    "Связка",
    "О чём",
    "Пример"
   ],
   "rows": [
    [
     "{b:who}\n{b:that}",
     "люди",
     "the *guest* {b:who} arrived late\nгость, который опоздал"
    ],
    [
     "{b:which}\n{b:that}",
     "предметы и животные",
     "the *cake* {b:which} Mum made\nторт, который испекла мама"
    ],
    [
     "{b:whose}",
     "*чей* — о людях, животных и предметах",
     "the *girl* {b:whose} sister is the bride\nдевочка, чья сестра — невеста"
    ],
    [
     "{b:where}",
     "место",
     "the *hall* {b:where} we danced\nзал, где мы танцевали"
    ],
    [
     "{b:when}\n{b:that}",
     "время",
     "the *day* {b:when} they got married\nдень, когда они поженились"
    ],
    [
     "{b:why}",
     "причина — после the reason",
     "the *reason* {b:why} we celebrate\nпричина, по которой мы празднуем"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда связку можно убрать",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{g:Можно}",
      "The cake ({b:that}) *Mum* made was huge.\nТорт, (который) испекла мама, был огромный.",
      "после связки — *новое «кто»* (Mum)"
     ],
     [
      "{r:Нельзя}",
      "The girl {b:who} *sang* is my cousin.\nДевочка, которая пела, — моя двоюродная сестра.",
      "после связки сразу *глагол*"
     ],
     [
      "{r:Нельзя}",
      "the boy {b:whose} dad…",
      "*whose* не убирается никогда"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the cake who Grandma baked",
    "good": "the cake which Grandma baked",
    "why": "*who* — только о людях."
   },
   {
    "bad": "the hall which we danced",
    "good": "the hall where we danced",
    "why": "О месте — *where*."
   },
   {
    "bad": "the boy who his dad is a DJ",
    "good": "the boy whose dad is a DJ",
    "why": "«чей» — *whose*, и без his / her."
   }
  ],
  "remember": "Связку *who / which / that* можно убрать, только если после неё идёт {g:новое «кто»} (I, we, Mum…). Сразу глагол — {r:нельзя}.",
  "note": "*whom* — книжная форма who, когда о человеке можно спросить «кого? кому?»: the guests whom we invited. В разговоре чаще who, that или без связки.",
  "examples": [
   {
    "en": "The woman who made our wedding cake is a famous baker.",
    "ru": "Женщина, которая испекла наш свадебный торт, — известный кондитер."
   },
   {
    "en": "That's the boy whose sister sang at the concert.",
    "ru": "Это мальчик, чья сестра пела на концерте."
   },
   {
    "en": "This is the restaurant where we celebrated Grandpa's birthday.",
    "ru": "Это ресторан, где мы праздновали день рождения дедушки."
   },
   {
    "en": "The presents (that) we got were wonderful.",
    "ru": "Подарки, которые мы получили, были чудесные."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "who, which или whose?",
   "hint": "*who* — о людях, *which* — о предметах, животных, событиях, *whose* — «чей» (после него сразу то, что кому-то принадлежит).",
   "items": [
    {
     "q": "The woman ___ made our wedding cake is a famous baker.",
     "opts": [
      {
       "t": "who",
       "ok": true,
       "why": "The woman — человек, поэтому *who*: женщина, которая испекла торт."
      },
      {
       "t": "which",
       "why": "*which* — о предметах и животных. О человеке — *who*."
      },
      {
       "t": "whose",
       "why": "*whose* — «чей»: после него идёт то, что кому-то принадлежит (whose cake). А здесь «которая испекла» — *who*."
      }
     ],
     "retry": {
      "q": "The man ___ took the wedding photos was very funny.",
      "opts": [
       {
        "t": "who",
        "ok": true,
        "why": "The man — человек, поэтому *who*: мужчина, который фотографировал."
       },
       {
        "t": "which",
        "why": "*which* — о предметах и животных. О человеке — *who*."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей»: после него идёт то, что кому-то принадлежит. А здесь «который фотографировал» — *who*."
       }
      ]
     }
    },
    {
     "q": "Diwali is a festival ___ lasts five days.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "Festival — не человек, поэтому *which*: праздник, который длится пять дней."
      },
      {
       "t": "who",
       "why": "*who* — только о людях. О празднике — *which*."
      },
      {
       "t": "where",
       "why": "*where* — «где», о месте. А здесь «праздник, который длится» — *which*."
      }
     ],
     "retry": {
      "q": "This is the dress ___ my mum wore at her wedding.",
      "opts": [
       {
        "t": "which",
        "ok": true,
        "why": "Dress — предмет, поэтому *which*: платье, которое мама надевала."
       },
       {
        "t": "who",
        "why": "*who* — только о людях. О предмете — *which*."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей». А здесь «платье, которое мама надевала» — *which*."
       }
      ]
     }
    },
    {
     "q": "That's the boy ___ sister sang at the concert.",
     "opts": [
      {
       "t": "whose",
       "ok": true,
       "why": "«Мальчик, *чья* сестра пела» — *whose*."
      },
      {
       "t": "who",
       "why": "*who sister* не говорят. «Чья сестра» — *whose sister*."
      },
      {
       "t": "which",
       "why": "*which* — о предметах, а «чья сестра» — *whose*."
      }
     ],
     "retry": {
      "q": "Hogmanay is a festival ___ traditions are very old.",
      "opts": [
       {
        "t": "whose",
        "ok": true,
        "why": "«Праздник, *чьи* традиции очень старые» — *whose*. Whose бывает и о предметах, и о праздниках."
       },
       {
        "t": "which",
        "why": "*which traditions* — так не говорят. «Чьи традиции» — *whose traditions*."
       },
       {
        "t": "who",
        "why": "*who* — только о людях, и «чьи» — это *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "say": "Если подходят два слова, засчитаем любое.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason. Время — ещё и *that*.",
   "items": [
    {
     "q": "This is the hotel ___ my parents had their wedding reception.",
     "answers": [
      "where"
     ],
     "why": "The hotel — место: «отель, где» — *where*.",
     "wrong": [
      {
       "a": [
        "which",
        "that"
       ],
       "why": "После which / that здесь не хватает предлога в конце (at the hotel). О месте проще и правильнее — *where*."
      },
      {
       "a": [
        "when"
       ],
       "why": "*when* — о времени. Отель — место: *where*."
      }
     ],
     "other": "Место — where, время — when, люди — who.",
     "retry": {
      "q": "That's the restaurant ___ we celebrated Grandpa's 80th birthday.",
      "answers": [
       "where"
      ],
      "why": "The restaurant — место: «ресторан, где» — *where*.",
      "wrong": [
       {
        "a": [
         "which",
         "that"
        ],
        "why": "После which / that здесь не хватает предлога в конце (at the restaurant). О месте — *where*."
       },
       {
        "a": [
         "when"
        ],
        "why": "*when* — о времени. Ресторан — место: *where*."
       }
      ],
      "other": "Место — where, время — when, люди — who."
     }
    },
    {
     "q": "I'll never forget the day ___ my sister got married.",
     "answers": [
      "when",
      "that"
     ],
     "why": "The day — время: «день, когда» — *when* (можно и that).",
     "wrong": [
      {
       "a": [
        "where"
       ],
       "why": "*where* — о месте. День — время: *when*."
      },
      {
       "a": [
        "which"
       ],
       "why": "О времени — *when* (или that)."
      }
     ],
     "other": "Время — when или that.",
     "retry": {
      "q": "New Year's Eve is the night ___ everyone stays up late.",
      "answers": [
       "when",
       "that"
      ],
      "why": "The night — время: «ночь, когда» — *when* (можно и that).",
      "wrong": [
       {
        "a": [
         "where"
        ],
        "why": "*where* — о месте. Ночь — время: *when*."
       },
       {
        "a": [
         "which"
        ],
        "why": "О времени — *when* (или that)."
       }
      ],
      "other": "Время — when или that."
     }
    },
    {
     "q": "Do you know the reason ___ people give presents at Christmas?",
     "answers": [
      "why",
      "that"
     ],
     "why": "После *the reason* — *why*: «причина, почему».",
     "wrong": [
      {
       "a": [
        "because"
       ],
       "why": "*because* — «потому что», оно отвечает на вопрос. После the reason — *why*."
      },
      {
       "a": [
        "where"
       ],
       "why": "*where* — о месте. После the reason — *why*."
      }
     ],
     "other": "После the reason — why.",
     "retry": {
      "q": "That's the reason ___ I love Halloween — the costumes!",
      "answers": [
       "why",
       "that"
      ],
      "why": "После *the reason* — *why*: «причина, почему».",
      "wrong": [
       {
        "a": [
         "because"
        ],
        "why": "*because* — «потому что», оно отвечает на вопрос. После the reason — *why*."
       },
       {
        "a": [
         "where"
        ],
        "why": "*where* — о месте. После the reason — *why*."
       }
      ],
      "other": "После the reason — why."
     }
    },
    {
     "q": "The guests ___ we invited all came to the party.",
     "answers": [
      "who",
      "that",
      "whom"
     ],
     "why": "The guests — люди: *who* (или that, whom). Кстати, связку здесь можно и не ставить: после неё — новое «кто» (we).",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах. О людях — *who* или *that*."
      },
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей». А здесь «гости, которых мы пригласили» — *who*."
      }
     ],
     "other": "Люди — who / that.",
     "retry": {
      "q": "The present ___ Jack gave me was a big surprise.",
      "answers": [
       "which",
       "that"
      ],
      "why": "The present — предмет: *which* или *that*. Связку здесь можно и не ставить: после неё — новое «кто» (Jack).",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "*who* — о людях. Подарок — предмет: *which* / *that*."
       },
       {
        "a": [
         "what"
        ],
        "why": "*what* не ставят после слова, которое уточняем. Нужно *which* или *that*."
       }
      ],
      "other": "Предметы — which / that."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно ли убрать связку?",
   "say": "Можно ли выкинуть выделенное слово, не сломав предложение? Разложи по столбикам.",
   "hint": "Смотри, что идёт сразу после связки. Новое «кто» (we, I, Mum, they) — связку можно убрать. Сразу глагол — нельзя. *whose* не убирается никогда.",
   "items": [
    {
     "cols": [
      "Можно убрать",
      "Нельзя убрать"
     ],
     "cards": [
      {
       "t": "The cake *that* Mum baked was delicious.",
       "c": 0,
       "why": "После that — новое «кто» (Mum): можно сказать The cake Mum baked…"
      },
      {
       "t": "The song *which* we danced to was great.",
       "c": 0,
       "why": "После which — новое «кто» (we): можно сказать The song we danced to…"
      },
      {
       "t": "The guests *who* we invited arrived on time.",
       "c": 0,
       "why": "После who — новое «кто» (we): можно сказать The guests we invited…"
      },
      {
       "t": "The girl *who* sang at the party is my cousin.",
       "c": 1,
       "why": "После who сразу глагол (sang) — убрать нельзя."
      },
      {
       "t": "The man *whose* car broke down missed the wedding.",
       "c": 1,
       "why": "*whose* не убирается никогда."
      },
      {
       "t": "The festival *which* takes place in May is very popular.",
       "c": 1,
       "why": "После which сразу глагол (takes place) — убрать нельзя."
      }
     ],
     "why": "Можно убрать, если после связки новое «кто» (Mum, we). Нельзя, если сразу глагол, и никогда — whose.",
     "retry": {
      "cols": [
       "Можно убрать",
       "Нельзя убрать"
      ],
      "cards": [
       {
        "t": "The costume *that* I made won a prize.",
        "c": 0,
        "why": "После that — новое «кто» (I): можно сказать The costume I made…"
       },
       {
        "t": "The card *which* Grandma sent us was beautiful.",
        "c": 0,
        "why": "После which — новое «кто» (Grandma): можно сказать The card Grandma sent us…"
       },
       {
        "t": "The people *that* we met at the carnival were friendly.",
        "c": 0,
        "why": "После that — новое «кто» (we): можно сказать The people we met…"
       },
       {
        "t": "The boy *who* lives next door plays the drums.",
        "c": 1,
        "why": "После who сразу глагол (lives) — убрать нельзя."
       },
       {
        "t": "The bride *whose* dress was red looked amazing.",
        "c": 1,
        "why": "*whose* не убирается никогда."
       },
       {
        "t": "The band *that* played at the wedding was fantastic.",
        "c": 1,
        "why": "После that сразу глагол (played) — убрать нельзя."
       }
      ],
      "why": "Можно убрать, если после связки новое «кто» (I, Grandma, we). Нельзя, если сразу глагол, и никогда — whose."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свадебные фото",
   "say": "Выбери подходящую связку в каждой реплике.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason.",
   "items": [
    {
     "names": [
      "Emily",
      "Jack"
     ],
     "scene": "Эмили показывает Джеку фотографии со свадьбы своей тёти.",
     "lines": [
      {
       "who": 0,
       "t": "Look, this is the church ___ my aunt got married.",
       "opts": [
        {
         "t": "where",
         "ok": true,
         "why": "Church — место: «церковь, где» — *where*."
        },
        {
         "t": "which",
         "why": "После which здесь не хватает in. О месте — *where*."
        },
        {
         "t": "when",
         "why": "*when* — о времени. Церковь — место: *where*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! And who's the man ___ is standing next to her?",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "The man — человек: *who*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах. О человеке — *who*."
        },
        {
         "t": "whose",
         "why": "*whose* — «чей». А здесь «мужчина, который стоит» — *who*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's her husband, Tom. And this is the girl ___ dress I love!",
       "opts": [
        {
         "t": "whose",
         "ok": true,
         "why": "«Девочка, *чьё* платье мне нравится» — *whose*."
        },
        {
         "t": "who",
         "why": "*who dress* не говорят. «Чьё платье» — *whose dress*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах, а «чьё платье» — *whose*."
        }
       ]
      },
      {
       "who": 1,
       "t": "She looks great. When was it?"
      },
      {
       "who": 0,
       "t": "Last June. It was a day ___ it rained all morning, but everyone was happy!",
       "opts": [
        {
         "t": "when",
         "ok": true,
         "why": "Day — время: «день, когда» — *when*."
        },
        {
         "t": "where",
         "why": "*where* — о месте. День — время: *when*."
        },
        {
         "t": "which",
         "why": "О времени — *when*: which здесь не подходит."
        }
       ]
      },
      {
       "who": 1,
       "t": "So that's the reason ___ everyone has an umbrella in the photos!",
       "opts": [
        {
         "t": "why",
         "ok": true,
         "why": "После *the reason* — *why*."
        },
        {
         "t": "because",
         "why": "*because* — «потому что». После the reason — *why*."
        },
        {
         "t": "where",
         "why": "*where* — о месте. После the reason — *why*."
        }
       ]
      }
     ],
     "why": "Место — *where*, человек — *who*, «чьё» — *whose*, день — *when*, the reason — *why*.",
     "retry": {
      "names": [
       "Ben",
       "Olivia"
      ],
      "scene": "Бен расспрашивает Оливию о её дне рождения.",
      "lines": [
       {
        "who": 0,
        "t": "Where did you have your birthday party?"
       },
       {
        "who": 1,
        "t": "At the café ___ we had pizza last year.",
        "opts": [
         {
          "t": "where",
          "ok": true,
          "why": "Café — место: «кафе, где» — *where*."
         },
         {
          "t": "which",
          "why": "После which здесь не хватает at. О месте — *where*."
         },
         {
          "t": "who",
          "why": "*who* — о людях. Кафе — место: *where*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who came?"
       },
       {
        "who": 1,
        "t": "All the friends ___ I invited!",
        "opts": [
         {
          "t": "that",
          "ok": true,
          "why": "Friends — люди: *that* (или who)."
         },
         {
          "t": "which",
          "why": "*which* — о предметах. О людях — *who* или *that*."
         },
         {
          "t": "whose",
          "why": "*whose* — «чей». А здесь «друзья, которых я пригласила» — *that* / *who*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you get any nice presents?"
       },
       {
        "who": 1,
        "t": "Yes! The best was a book ___ my grandad wrote himself!",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "Book — предмет: *which*."
         },
         {
          "t": "who",
          "why": "*who* — о людях. Книга — предмет: *which*."
         },
         {
          "t": "where",
          "why": "*where* — о месте. Книга — предмет: *which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Is he the man ___ stories you told me about?",
        "opts": [
         {
          "t": "whose",
          "ok": true,
          "why": "«Человек, *чьи* истории ты мне рассказывала» — *whose*."
         },
         {
          "t": "who",
          "why": "*who stories* не говорят. «Чьи истории» — *whose stories*."
         },
         {
          "t": "which",
          "why": "*which* — о предметах, а «чьи истории» — *whose*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, that's him!"
       }
      ],
      "why": "Место — *where*, люди — *that / who*, предмет — *which*, «чьи» — *whose*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения в одно",
   "hint": "Второе предложение становится частью первого: he / she / it → *who / which*, his / her → *whose*. Если у второго предложения своё «кто» (Grandma, they), связку можно не ставить — но тогда убери it / them.",
   "items": [
    {
     "src": "This is the man. He made our wedding cake.",
     "task": "Соедини в одно предложение с who.",
     "answers": [
      "This is the man who made our wedding cake.",
      "This is the man that made our wedding cake."
     ],
     "why": "He → *who*: This is the man *who made* our wedding cake.",
     "wrong": [
      {
       "a": [
        "This is the man which made our wedding cake."
       ],
       "why": "*which* — о предметах. О человеке — *who*."
      },
      {
       "a": [
        "This is the man who he made our wedding cake."
       ],
       "why": "*who* уже заменяет he — второй раз he не нужно."
      }
     ],
     "other": "Начни так: This is the man who …",
     "retry": {
      "src": "That's the girl. She won the dance competition.",
      "task": "Соедини в одно предложение с who.",
      "answers": [
       "That's the girl who won the dance competition.",
       "That's the girl that won the dance competition."
      ],
      "why": "She → *who*: That's the girl *who won* the dance competition.",
      "wrong": [
       {
        "a": [
         "That's the girl which won the dance competition."
        ],
        "why": "*which* — о предметах. О человеке — *who*."
       },
       {
        "a": [
         "That's the girl who she won the dance competition."
        ],
        "why": "*who* уже заменяет she — второй раз she не нужно."
       }
      ],
      "other": "Начни так: That's the girl who …"
     }
    },
    {
     "src": "I know a boy. His mum is a famous chef.",
     "task": "Соедини в одно предложение с whose.",
     "answers": [
      "I know a boy whose mum is a famous chef."
     ],
     "why": "His → *whose*: a boy *whose mum* is a famous chef.",
     "wrong": [
      {
       "a": [
        "I know a boy whose his mum is a famous chef."
       ],
       "why": "*whose* уже значит «чей» — his не нужно."
      },
      {
       "a": [
        "I know a boy who his mum is a famous chef.",
        "I know a boy who mum is a famous chef."
       ],
       "why": "«Чья мама» — *whose mum*, а не who."
      }
     ],
     "other": "Начни так: I know a boy whose …",
     "retry": {
      "src": "That's the woman. Her daughter is the bride.",
      "task": "Соедини в одно предложение с whose.",
      "answers": [
       "That's the woman whose daughter is the bride."
      ],
      "why": "Her → *whose*: the woman *whose daughter* is the bride.",
      "wrong": [
       {
        "a": [
         "That's the woman whose her daughter is the bride."
        ],
        "why": "*whose* уже значит «чья» — her не нужно."
       },
       {
        "a": [
         "That's the woman who her daughter is the bride.",
         "That's the woman who daughter is the bride."
        ],
        "why": "«Чья дочь» — *whose daughter*, а не who."
       }
      ],
      "other": "Начни так: That's the woman whose …"
     }
    },
    {
     "src": "The cake was delicious. Grandma baked it.",
     "task": "Соедини в одно предложение БЕЗ связки (who / which / that).",
     "answers": [
      "The cake Grandma baked was delicious."
     ],
     "why": "После «торт» идёт новое «кто» (Grandma), поэтому связку можно убрать: *The cake Grandma baked was delicious*.",
     "wrong": [
      {
       "a": [
        "The cake Grandma baked it was delicious."
       ],
       "why": "it лишнее: «торт» уже назван в начале."
      },
      {
       "a": [
        "The cake which Grandma baked was delicious.",
        "The cake that Grandma baked was delicious."
       ],
       "why": "Так тоже правильно, но в задании просили без связки: *The cake Grandma baked…*"
      },
      {
       "a": [
        "The cake was delicious Grandma baked."
       ],
       "why": "Уточнение ставим сразу после the cake: *The cake Grandma baked was delicious*."
      }
     ],
     "other": "Начни так: The cake Grandma baked …",
     "retry": {
      "src": "The song was beautiful. They played it at the wedding.",
      "task": "Соедини в одно предложение БЕЗ связки (who / which / that).",
      "answers": [
       "The song they played at the wedding was beautiful."
      ],
      "why": "После «песня» идёт новое «кто» (they), поэтому связку можно убрать: *The song they played at the wedding was beautiful*.",
      "wrong": [
       {
        "a": [
         "The song they played it at the wedding was beautiful."
        ],
        "why": "it лишнее: «песня» уже названа в начале."
       },
       {
        "a": [
         "The song which they played at the wedding was beautiful.",
         "The song that they played at the wedding was beautiful."
        ],
        "why": "Так тоже правильно, но в задании просили без связки: *The song they played…*"
       },
       {
        "a": [
         "The song was beautiful they played at the wedding."
        ],
        "why": "Уточнение ставим сразу после the song: *The song they played at the wedding was beautiful*."
       }
      ],
      "other": "Начни так: The song they played …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Объясни слово",
   "say": "Соедини начало и конец определения.",
   "hint": "Человек → *who*, предмет → *which*, место → *where*, время → *when*, «чей» → *whose*.",
   "items": [
    {
     "pairs": [
      {
       "l": "A bride is a woman",
       "r": "who is getting married.",
       "why": "Woman — человек: *who*."
      },
      {
       "l": "A wedding ring is a ring",
       "r": "which married people wear.",
       "why": "Ring — предмет: *which*."
      },
      {
       "l": "A church is a place",
       "r": "where people often get married.",
       "why": "Place — место: *where*."
      },
      {
       "l": "An anniversary is a day",
       "r": "when people remember a special event.",
       "why": "Day — время: *when*."
      },
      {
       "l": "A best man is a friend",
       "r": "whose job is to help the groom.",
       "why": "«Чья работа — помогать жениху»: *whose*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A guest is a person",
        "r": "who comes to your party.",
        "why": "Person — человек: *who*."
       },
       {
        "l": "A birthday card is a card",
        "r": "which you send on someone's birthday.",
        "why": "Card — предмет: *which*."
       },
       {
        "l": "A ballroom is a big room",
        "r": "where people dance.",
        "why": "Room — место: *where*."
       },
       {
        "l": "New Year's Eve is the night",
        "r": "when people say goodbye to the old year.",
        "why": "Night — время: *when*."
       },
       {
        "l": "A twin is a person",
        "r": "whose brother or sister was born on the same day.",
        "why": "«Чей брат или сестра родились в тот же день»: *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Праздник для бабушки",
   "hint": "Смотри, что идёт сразу после связки. Новое «кто» (we, I, Mum, they) — связку можно убрать. Сразу глагол — нельзя. *whose* не убирается никогда.",
   "items": [
    {
     "task": "Нажми на связки, которые можно убрать.",
     "text": "The party that we organised for Grandma was a big success. The guests who came from Scotland brought lots of presents. The cake which Mum made was huge. A neighbour whose dog ate half of it was very sorry! Grandma loved the song that we sang for her.",
     "ok": [
      2,
      23,
      43
     ],
     "notes": {
      "13": "После who сразу глагол (came) — убрать нельзя.",
      "30": "*whose* не убирается никогда."
     },
     "why": "Можно убрать: *that* we organised, *which* Mum made, *that* we sang — после них новое «кто». Нельзя: who came (сразу глагол), whose dog.",
     "retry": {
      "task": "Нажми на связки, которые можно убрать.",
      "text": "The festival that we went to last summer was amazing. The people who organised it worked very hard. The food which they sold was delicious. The band that played on Saturday was the best. I still wear the T-shirt that I bought there.",
      "ok": [
       2,
       20,
       39
      ],
      "notes": {
       "12": "После who сразу глагол (organised) — убрать нельзя.",
       "27": "После that сразу глагол (played) — убрать нельзя."
      },
      "why": "Можно убрать: *that* we went to, *which* they sold, *that* I bought — после них новое «кто». Нельзя: who organised, that played (сразу глагол)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason.",
   "items": [
    {
     "s": "The cake who Grandma baked was delicious.",
     "bad": 2,
     "fix": [
      "which",
      "that"
     ],
     "why": "Cake — предмет: *which* или *that* (или вообще без связки).",
     "wrong": [
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей». А здесь «торт, который испекла» — *which*."
      }
     ],
     "retry": {
      "s": "I lost the ring who my mum gave me.",
      "bad": 4,
      "fix": [
       "which",
       "that"
      ],
      "why": "Ring — предмет: *which* или *that* (или вообще без связки).",
      "wrong": [
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей». А здесь «кольцо, которое мама подарила» — *which*."
       }
      ]
     }
    },
    {
     "s": "That's the hall which we had our school disco.",
     "bad": 3,
     "fix": [
      "where"
     ],
     "why": "Hall — место, и в конце нет in: «зал, где» — *where*.",
     "wrong": [
      {
       "a": [
        "when"
       ],
       "why": "*when* — о времени. Зал — место: *where*."
      }
     ],
     "retry": {
      "s": "This is the beach which we watched the fireworks.",
      "bad": 4,
      "fix": [
       "where"
      ],
      "why": "Beach — место, и в конце нет from / on: «пляж, где» — *where*.",
      "wrong": [
       {
        "a": [
         "when"
        ],
        "why": "*when* — о времени. Пляж — место: *where*."
       }
      ]
     }
    },
    {
     "s": "I have a friend who sister is a wedding planner.",
     "bad": 4,
     "fix": [
      "whose"
     ],
     "why": "«Друг, *чья* сестра» — *whose*.",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а «чья сестра» — *whose*."
      }
     ],
     "retry": {
      "s": "She's the girl which brother plays in the band.",
      "bad": 3,
      "fix": [
       "whose"
      ],
      "why": "«Девочка, *чей* брат» — *whose*.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "*who brother* не говорят. «Чей брат» — *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason. Связку перед глаголом не убираем.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The man who sang at the wedding was amazing.",
       "ok": true,
       "why": "Всё верно: man — человек, *who*.",
       "brief": "Человек → who."
      },
      {
       "s": "The present who I got from Kate was a book.",
       "ok": false,
       "why": "Present — предмет: *The present which / that I got…* (или без связки).",
       "brief": "Предмет → which / that."
      },
      {
       "s": "Christmas Eve is the night when children wait for Father Christmas.",
       "ok": true,
       "why": "Всё верно: night — время, *when*.",
       "brief": "Время → when."
      },
      {
       "s": "The girl lives next door is my best friend.",
       "ok": false,
       "why": "После связки сразу глагол (lives) — её нельзя убирать: *The girl who lives next door…*",
       "brief": "Перед глаголом → who нужно."
      },
      {
       "s": "That's the café where we had my birthday party.",
       "ok": true,
       "why": "Всё верно: café — место, *where*.",
       "brief": "Место → where."
      }
     ],
     "why": "who — люди, which — предметы, when — время, where — место; связку перед глаголом не убираем.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The cake we ordered was chocolate.",
        "ok": true,
        "why": "Всё верно: после «торт» новое «кто» (we) — связку можно убрать.",
        "brief": "Новое «кто» → можно без связки."
       },
       {
        "s": "The boy which won the race is my brother.",
        "ok": false,
        "why": "Boy — человек: *The boy who won the race…*",
        "brief": "Человек → who."
       },
       {
        "s": "This is the town where my grandparents got married.",
        "ok": true,
        "why": "Всё верно: town — место, *where*.",
        "brief": "Место → where."
       },
       {
        "s": "Do you know the reason why the parade was cancelled?",
        "ok": true,
        "why": "Всё верно: после *the reason* — *why*.",
        "brief": "the reason → why."
       },
       {
        "s": "Sam is the boy who his dad is a DJ.",
        "ok": false,
        "why": "«Чей папа» — *Sam is the boy whose dad is a DJ*.",
        "brief": "«Чей» → whose."
       }
      ],
      "why": "who — люди, which — предметы, whose — «чей», where — место, why — после the reason; связку можно убрать, если после неё новое «кто»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Место → *where*, «чей» → *whose*. Связка стоит сразу после слова, которое уточняет. Одно слово лишнее.",
   "items": [
    {
     "ru": "Это зал, где мы праздновали Новый год.",
     "words": [
      "this",
      "is",
      "the",
      "hall",
      "where",
      "we",
      "celebrated",
      "New",
      "Year"
     ],
     "extra": [
      "which"
     ],
     "answer": "This is the hall where we celebrated New Year.",
     "why": "Hall — место: «зал, где» — *where*.",
     "extraWhy": {
      "which": "После which здесь не хватало бы in. О месте — *where*."
     },
     "other": "Начни с This is the hall …",
     "retry": {
      "ru": "Это парк, где проходит фестиваль.",
      "words": [
       "this",
       "is",
       "the",
       "park",
       "where",
       "the",
       "festival",
       "takes",
       "place"
      ],
      "extra": [
       "which"
      ],
      "answer": "This is the park where the festival takes place.",
      "why": "Park — место: «парк, где» — *where*.",
      "extraWhy": {
       "which": "После which здесь не хватало бы in. О месте — *where*."
      },
      "other": "Начни с This is the park …"
     }
    },
    {
     "ru": "Это девочка, чья мама испекла торт.",
     "words": [
      "this",
      "is",
      "the",
      "girl",
      "whose",
      "mum",
      "baked",
      "the",
      "cake"
     ],
     "extra": [
      "who"
     ],
     "answer": "This is the girl whose mum baked the cake.",
     "why": "«Девочка, *чья* мама» — *whose*.",
     "extraWhy": {
      "who": "*who mum* не говорят. «Чья мама» — *whose mum*."
     },
     "other": "Начни с This is the girl …",
     "retry": {
      "ru": "Это мальчик, чей брат играет в группе.",
      "words": [
       "this",
       "is",
       "the",
       "boy",
       "whose",
       "brother",
       "plays",
       "in",
       "the",
       "band"
      ],
      "extra": [
       "who"
      ],
      "answer": "This is the boy whose brother plays in the band.",
      "why": "«Мальчик, *чей* брат» — *whose*.",
      "extraWhy": {
       "who": "*who brother* не говорят. «Чей брат» — *whose brother*."
      },
      "other": "Начни с This is the boy …"
     }
    }
   ]
  }
 ]
};
