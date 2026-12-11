/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-simple-narrative",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Simple",
 "title": "Present Simple: Here comes the bus! He shoots, he scores!",
 "memo": {
  "rule": "Present Simple делает рассказ живым: в *обзорах* книг и фильмов, в *спортивных комментариях*, в *ярком рассказе* — и в восклицаниях *Here comes …!*",
  "table": {
   "head": [
    "Где",
    "Пример"
   ],
   "rows": [
    [
     "Обзор книги, фильма",
     "In the play, Jack {b:invent}{o:s} a brother.\nВ пьесе Джек выдумывает себе брата."
    ],
    [
     "Спортивный комментарий",
     "Smith {b:pass}{o:es} to Brown… and he {b:score}{o:s}!\nСмит пасует Брауну… и тот забивает!"
    ],
    [
     "Яркий рассказ",
     "So I {b:open} the door, and who {b:do} I see?\nИ вот я открываю дверь — и кого я вижу?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Восклицание Here comes …!",
    "head": [
     "",
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "Имя, слово: {b:один}",
      "Here + {b:comes} + кто",
      "Here {b:comes} Elaine!\nА вот и Элейн!"
     ],
     [
      "Имя, слово: {o:много}",
      "Here + {o:come} + кто",
      "Here {o:come} the twins!\nА вот и близнецы!"
     ],
     [
      "{p:he / she / it / they}",
      "Here + {p:кто} + comes / come",
      "Here {p:she} comes!\nА вот и она!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Here comes she!",
    "good": "Here she comes!",
    "why": "he / she / it / they ставим *перед* глаголом."
   },
   {
    "bad": "Here come the bus!",
    "good": "Here comes the bus!",
    "why": "the bus — один: *comes*."
   },
   {
    "bad": "In the book, the girl find a secret door.",
    "good": "In the book, the girl finds a secret door.",
    "why": "the girl — она (she): нужен *-s*."
   }
  ],
  "remember": "Here comes {b:Elaine}! — но Here {p:she} comes! Местоимение — *перед* глаголом.",
  "examples": [
   {
    "en": "The film tells the story of two brothers who don't get on.",
    "ru": "Фильм рассказывает историю двух братьев, которые не ладят."
   },
   {
    "en": "Brown takes the ball, runs past two players and scores!",
    "ru": "Браун получает мяч, обходит двух игроков и забивает!"
   },
   {
    "en": "Here comes the bride!",
    "ru": "А вот и невеста!"
   },
   {
    "en": "Look, here they come at last!",
    "ru": "Смотри, вот наконец и они!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери вариант",
   "hint": "*Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come! В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s.",
   "items": [
    {
     "q": "Look, the bus is coming! Here ___!",
     "opts": [
      {
       "t": "it comes",
       "ok": true,
       "why": "it — местоимение: оно стоит перед глаголом, *Here it comes!*"
      },
      {
       "t": "comes it",
       "why": "it, he, she, they ставим *перед* глаголом: Here it comes!"
      },
      {
       "t": "it come",
       "why": "it — один: нужен -s, Here it *comes*!"
      }
     ],
     "retry": {
      "q": "Quick, hide the cake — Mum's back! Here ___!",
      "opts": [
       {
        "t": "she comes",
        "ok": true,
        "why": "she — местоимение: оно стоит перед глаголом, *Here she comes!*"
       },
       {
        "t": "comes she",
        "why": "he, she, they ставим *перед* глаголом: Here she comes!"
       },
       {
        "t": "she come",
        "why": "she — одна: нужен -s, Here she *comes*!"
       }
      ]
     }
    },
    {
     "q": "Everybody, stand up! Here ___ the bride!",
     "opts": [
      {
       "t": "comes",
       "ok": true,
       "why": "the bride — одна: *Here comes the bride!*"
      },
      {
       "t": "come",
       "why": "the bride — одна (she): нужен -s, *comes*."
      },
      {
       "t": "is coming",
       "why": "В восклицании Here … — просто *comes*: Here comes the bride!"
      }
     ],
     "retry": {
      "q": "Look! Here ___ the twins!",
      "opts": [
       {
        "t": "come",
        "ok": true,
        "why": "the twins — их двое: *Here come the twins!*"
       },
       {
        "t": "comes",
        "why": "the twins — двое (they): -s не нужен, *come*."
       },
       {
        "t": "coming",
        "why": "Одного -ing мало: Here *come* the twins!"
       }
      ]
     }
    },
    {
     "q": "In the novel, a young girl ___ a letter from her long-lost father.",
     "opts": [
      {
       "t": "receives",
       "ok": true,
       "why": "Обзор сюжета → Present Simple; a girl — she → *receives*."
      },
      {
       "t": "receive",
       "why": "a young girl — она (she): нужен -s, *receives*."
      },
      {
       "t": "received",
       "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас. She *receives*."
      }
     ],
     "retry": {
      "q": "In the film, two sisters ___ again after years of silence.",
      "opts": [
       {
        "t": "meet",
        "ok": true,
        "why": "Обзор сюжета → Present Simple; two sisters — they → *meet*."
       },
       {
        "t": "meets",
        "why": "two sisters — двое (they): -s не нужен, *meet*."
       },
       {
        "t": "met",
        "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас. They *meet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Составь предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "*Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come! В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s.",
   "items": [
    {
     "ru": "А вот и наш автобус!",
     "words": [
      "here",
      "comes",
      "our",
      "bus"
     ],
     "answer": "Here comes our bus!",
     "why": "our bus — один: *Here comes our bus!*",
     "extra": [
      "come"
     ],
     "extraWhy": {
      "come": "our bus — один: нужно *comes*."
     },
     "retry": {
      "ru": "Смотри, а вот и они!",
      "words": [
       "look",
       "here",
       "they",
       "come"
      ],
      "answer": "Look, here they come!",
      "why": "they — перед глаголом: *here they come*.",
      "extra": [
       "comes"
      ],
      "extraWhy": {
       "comes": "they — их много: *come* без -s."
      }
     }
    },
    {
     "ru": "Рамос пасует Кейну, и Кейн забивает!",
     "words": [
      "Ramos",
      "passes",
      "to",
      "Kane",
      "and",
      "Kane",
      "scores"
     ],
     "answer": "Ramos passes to Kane and Kane scores!",
     "why": "Живой комментарий → Present Simple: *passes*, *scores*.",
     "extra": [
      "passed"
     ],
     "extraWhy": {
      "passed": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
     },
     "retry": {
      "ru": "Мейсон бьёт, и мяч летит в сетку!",
      "words": [
       "Mason",
       "shoots",
       "and",
       "the",
       "ball",
       "flies",
       "into",
       "the",
       "net"
      ],
      "answer": "Mason shoots and the ball flies into the net!",
      "why": "Живой комментарий → Present Simple: *shoots*, *flies*.",
      "extra": [
       "flys"
      ],
      "extraWhy": {
       "flys": "Согласная + y → -ies: *flies*."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Расскажи, что было!",
   "hint": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
   "items": [
    {
     "names": [
      "Josh",
      "Chloe"
     ],
     "scene": "Хлоя пересказывает Джошу новый фильм о семье.",
     "lines": [
      {
       "who": 0,
       "t": "Have you seen the new film about the Bennett family?"
      },
      {
       "who": 1,
       "t": "Yes! It's brilliant. It ___ the story of two sisters who stop talking to each other.",
       "opts": [
        {
         "t": "tells",
         "ok": true,
         "why": "Обзор фильма → Present Simple; it → *tells*."
        },
        {
         "t": "tell",
         "why": "it — нужен -s: *tells*."
        },
        {
         "t": "told",
         "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас. It *tells*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Why do they stop talking?"
      },
      {
       "who": 1,
       "t": "The younger sister ___ her sister's boyfriend!",
       "opts": [
        {
         "t": "marries",
         "ok": true,
         "why": "she → согласная + y → *marries*."
        },
        {
         "t": "marrys",
         "why": "Перед y согласная (r) — y меняется на i: *marries*."
        },
        {
         "t": "marry",
         "why": "the younger sister — она (she): нужно окончание, *marries*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No way! What happens next?"
      },
      {
       "who": 1,
       "t": "Years later, their dad ___ ill, and they meet at the hospital.",
       "opts": [
        {
         "t": "falls",
         "ok": true,
         "why": "Пересказ сюжета → Present Simple; he → *falls*."
        },
        {
         "t": "fell",
         "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас. Their dad *falls* ill."
        },
        {
         "t": "fall",
         "why": "their dad — он (he): нужен -s, *falls*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And then?"
      },
      {
       "who": 1,
       "t": "And here ___ the best part — they make up!",
       "opts": [
        {
         "t": "comes",
         "ok": true,
         "why": "the best part — одно: *Here comes the best part!*"
        },
        {
         "t": "come",
         "why": "the best part — одно: нужен -s, *comes*."
        },
        {
         "t": "is coming",
         "why": "В восклицании Here … — просто *comes*."
        }
       ]
      }
     ],
     "why": "Пересказ фильма → Present Simple: tells, marries, falls; Here comes the best part!",
     "retry": {
      "names": [
       "Amy",
       "Dan"
      ],
      "scene": "Дэн рассказывает Эми, что случилось на свадьбе его двоюродного брата.",
      "lines": [
       {
        "who": 1,
        "t": "You won't believe it! So I ___ into the hall, and everyone is dancing.",
        "opts": [
         {
          "t": "walk",
          "ok": true,
          "why": "Яркий рассказ → Present Simple; I → *walk*."
         },
         {
          "t": "walks",
          "why": "I — без -s: *walk*."
         },
         {
          "t": "am walk",
          "why": "*am / is / are* не нужен: в Present Simple просто глагол. I *walk*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And?"
       },
       {
        "who": 1,
        "t": "Then my uncle ___ up to the microphone and starts singing!",
        "opts": [
         {
          "t": "goes",
          "ok": true,
          "why": "Яркий рассказ; he → после -o *goes*."
         },
         {
          "t": "go",
          "why": "my uncle — он (he): нужно окончание, *goes*."
         },
         {
          "t": "gos",
          "why": "После -o пишем -es: *goes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no!"
       },
       {
        "who": 1,
        "t": "Everyone ___ and claps.",
        "opts": [
         {
          "t": "laughs",
          "ok": true,
          "why": "everyone — «каждый», один → *laughs*."
         },
         {
          "t": "laugh",
          "why": "everyone — один (he / she): нужен -s, *laughs*."
         },
         {
          "t": "is laugh",
          "why": "*am / is / are* не нужен: в Present Simple просто глагол. Everyone *laughs*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha! And the bride?"
       },
       {
        "who": 1,
        "t": "Suddenly — here she ___, dancing with my grandad!",
        "opts": [
         {
          "t": "comes",
          "ok": true,
          "why": "she — перед глаголом, глагол с -s: *here she comes*."
         },
         {
          "t": "come",
          "why": "she — одна: нужен -s, *comes*."
         },
         {
          "t": "coming",
          "why": "Одного -ing мало: here she *comes*."
         }
        ]
       }
      ],
      "why": "Яркий рассказ → Present Simple: walk, goes, laughs; here she comes!"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
   "items": [
    {
     "q": "And now Jones ___ (pass) the ball to Taylor...",
     "answers": [
      "passes"
     ],
     "why": "Комментарий → Present Simple; Jones — he, после -ss → *passes*.",
     "wrong": [
      {
       "a": [
        "passs"
       ],
       "why": "После -ss пишем -es: *passes*."
      },
      {
       "a": [
        "pass"
       ],
       "why": "Jones — он (he): нужно окончание, *passes*."
      },
      {
       "a": [
        "passed"
       ],
       "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
      }
     ],
     "other": "Present Simple: для he / she / it — с -s (-es, -ies). Here comes + один, Here come + много.",
     "retry": {
      "q": "Taylor ___ (cross) the ball into the box...",
      "answers": [
       "crosses"
      ],
      "why": "Комментарий → Present Simple; Taylor — he, после -ss → *crosses*.",
      "wrong": [
       {
        "a": [
         "crosss"
        ],
        "why": "После -ss пишем -es: *crosses*."
       },
       {
        "a": [
         "cross"
        ],
        "why": "Taylor — он (he): нужно окончание, *crosses*."
       },
       {
        "a": [
         "crossed"
        ],
        "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
       }
      ],
      "other": "Present Simple: для he / she / it — с -s (-es, -ies). Here comes + один, Here come + много."
     }
    },
    {
     "q": "In the novel, Lizzy ___ (fall) in love with a proud young man.",
     "answers": [
      "falls"
     ],
     "why": "Обзор сюжета → Present Simple; Lizzy — she → *falls*.",
     "wrong": [
      {
       "a": [
        "fall"
       ],
       "why": "Lizzy — она (she): нужен -s, *falls*."
      },
      {
       "a": [
        "fell"
       ],
       "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
      }
     ],
     "other": "Present Simple: для he / she / it — с -s (-es, -ies). Here comes + один, Here come + много.",
     "retry": {
      "q": "In the play, Jack ___ (invent) a brother called Ernest.",
      "answers": [
       "invents"
      ],
      "why": "Обзор сюжета → Present Simple; Jack — he → *invents*.",
      "wrong": [
       {
        "a": [
         "invent"
        ],
        "why": "Jack — он (he): нужен -s, *invents*."
       },
       {
        "a": [
         "invented"
        ],
        "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
       }
      ],
      "other": "Present Simple: для he / she / it — с -s (-es, -ies). Here comes + один, Here come + много."
     }
    },
    {
     "q": "Here ___ (come) Grandma and Grandpa!",
     "answers": [
      "come"
     ],
     "why": "Grandma and Grandpa — двое: *Here come*.",
     "wrong": [
      {
       "a": [
        "comes"
       ],
       "why": "Grandma and Grandpa — двое (they): -s не нужен, *come*."
      },
      {
       "a": [
        "is coming",
        "are coming"
       ],
       "why": "В восклицании Here … — просто *come*."
      }
     ],
     "other": "Present Simple: для he / she / it — с -s (-es, -ies). Here comes + один, Here come + много.",
     "retry": {
      "q": "Here ___ (come) the winner of the race!",
      "answers": [
       "comes"
      ],
      "why": "the winner — один: *Here comes*.",
      "wrong": [
       {
        "a": [
         "come"
        ],
        "why": "the winner — один (he / she): нужен -s, *comes*."
       },
       {
        "a": [
         "is coming"
        ],
        "why": "В восклицании Here … — просто *comes*."
       }
      ],
      "other": "Present Simple: для he / she / it — с -s (-es, -ies). Here comes + один, Here come + много."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s.",
   "items": [
    {
     "task": "Нажми на все глаголы с ошибкой.",
     "text": "What a match! Rossi gets the ball and run down the wing. He pass it to Silva. Silva shoot... and he scores!",
     "ok": [
      8,
      13,
      18
     ],
     "notes": {
      "8": "Ошибка: Rossi — он (he): *runs*.",
      "13": "Ошибка: he → после -ss *passes*.",
      "18": "Ошибка: Silva — он (he): *shoots*.",
      "4": "Верно: Rossi — he, *gets*.",
      "21": "Верно: he → *scores*."
     },
     "why": "Комментарий → Present Simple, he → gets, runs, passes, shoots, scores.",
     "retry": {
      "task": "Нажми на все глаголы с ошибкой.",
      "text": "The film tell the story of a big family. The parents works long hours, and the children hardly ever see them. One day the youngest son disappear, and the family realises how much they love each other.",
      "ok": [
       2,
       11,
       26
      ],
      "notes": {
       "2": "Ошибка: the film — оно (it): *tells*.",
       "11": "Ошибка: the parents — они (they): *work* без -s.",
       "26": "Ошибка: the son — он (he): *disappears*.",
       "19": "Верно: the children — они (they), без -s.",
       "30": "Верно: the family — оно (it), *realises*.",
       "34": "Верно: they — без -s."
      },
      "why": "Обзор фильма → Present Simple: the film tells, the parents work, the son disappears, the family realises."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где так говорят?",
   "say": "Соедини предложение и ситуацию.",
   "hint": "Комментарий — о матче прямо сейчас; обзор — пересказ сюжета; яркий рассказ — о себе, как будто всё происходит сейчас; восклицание — Here comes …!",
   "items": [
    {
     "pairs": [
      {
       "l": "Kane shoots and scores!",
       "r": "Спортивный комментарий",
       "why": "Матч прямо сейчас: shoots, scores."
      },
      {
       "l": "The film follows a family on holiday.",
       "r": "Обзор фильма",
       "why": "Пересказ сюжета: the film follows."
      },
      {
       "l": "So I go into the kitchen, and what do I see?",
       "r": "Яркий рассказ",
       "why": "Рассказ о себе, как будто это происходит сейчас."
      },
      {
       "l": "Here comes the bride!",
       "r": "Восклицание",
       "why": "Here comes …! — «А вот и …!»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Smith takes the ball and runs!",
        "r": "Спортивный комментарий",
        "why": "Матч прямо сейчас: takes, runs."
       },
       {
        "l": "The book tells the story of a lonely boy.",
        "r": "Обзор книги",
        "why": "Пересказ сюжета: the book tells."
       },
       {
        "l": "So I open the door, and there's my cousin!",
        "r": "Яркий рассказ",
        "why": "Рассказ о себе, как будто это происходит сейчас."
       },
       {
        "l": "Here comes the bus!",
        "r": "Восклицание",
        "why": "Here comes …! — «А вот и …!»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи живее",
   "say": "Перепиши предложение так, как сказано в задании.",
   "hint": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
   "items": [
    {
     "src": "Brown took the ball and ran.",
     "task": "Перескажи как живой комментарий (Present Simple).",
     "answers": [
      "Brown takes the ball and runs."
     ],
     "why": "Комментарий → Present Simple; he → *takes*, *runs*.",
     "wrong": [
      {
       "a": [
        "Brown take the ball and run."
       ],
       "why": "Brown — он (he): нужен -s, *takes*, *runs*."
      },
      {
       "a": [
        "Brown takes the ball and run."
       ],
       "why": "Оба глагола с -s: *takes* … *runs*."
      }
     ],
     "other": "Present Simple: he / she / it — с -s. Here comes + один, Here come + много, Here + he / she / they + глагол.",
     "retry": {
      "src": "Wilson caught the ball and threw it.",
      "task": "Перескажи как живой комментарий (Present Simple).",
      "answers": [
       "Wilson catches the ball and throws it."
      ],
      "why": "Комментарий → Present Simple; he → *catches*, *throws*.",
      "wrong": [
       {
        "a": [
         "Wilson catch the ball and throw it."
        ],
        "why": "Wilson — он (he): нужен -s / -es, *catches*, *throws*."
       },
       {
        "a": [
         "Wilson catchs the ball and throws it."
        ],
        "why": "После -ch пишем -es: *catches*."
       }
      ],
      "other": "Present Simple: he / she / it — с -s. Here comes + один, Here come + много, Here + he / she / they + глагол."
     }
    },
    {
     "src": "The bus is coming.",
     "task": "Скажи восклицанием: Here …!",
     "answers": [
      "Here comes the bus!"
     ],
     "why": "the bus — один: *Here comes the bus!*",
     "wrong": [
      {
       "a": [
        "Here come the bus!"
       ],
       "why": "the bus — один: нужен -s, *comes*."
      },
      {
       "a": [
        "Here the bus comes!"
       ],
       "why": "С именем или словом порядок такой: *Here comes the bus!*"
      }
     ],
     "other": "Present Simple: he / she / it — с -s. Here comes + один, Here come + много, Here + he / she / they + глагол.",
     "retry": {
      "src": "She is coming.",
      "task": "Скажи восклицанием: Here …!",
      "answers": [
       "Here she comes!"
      ],
      "why": "she — перед глаголом: *Here she comes!*",
      "wrong": [
       {
        "a": [
         "Here comes she!"
        ],
        "why": "she ставим *перед* глаголом: Here she comes!"
       },
       {
        "a": [
         "Here she come!"
        ],
        "why": "she — одна: нужен -s, *comes*."
       }
      ],
      "other": "Present Simple: he / she / it — с -s. Here comes + один, Here come + много, Here + he / she / they + глагол."
     }
    },
    {
     "src": "They are coming.",
     "task": "Скажи восклицанием: Here …!",
     "answers": [
      "Here they come!"
     ],
     "why": "they — перед глаголом, без -s: *Here they come!*",
     "wrong": [
      {
       "a": [
        "Here come they!"
       ],
       "why": "they ставим *перед* глаголом: Here they come!"
      },
      {
       "a": [
        "Here they comes!"
       ],
       "why": "they — их много: -s не нужен, *come*."
      }
     ],
     "other": "Present Simple: he / she / it — с -s. Here comes + один, Here come + много, Here + he / she / they + глагол.",
     "retry": {
      "src": "Our cousins are coming.",
      "task": "Скажи восклицанием: Here …!",
      "answers": [
       "Here come our cousins!"
      ],
      "why": "our cousins — их много: *Here come our cousins!*",
      "wrong": [
       {
        "a": [
         "Here comes our cousins!"
        ],
        "why": "our cousins — их много: -s не нужен, *come*."
       },
       {
        "a": [
         "Here our cousins come!"
        ],
        "why": "С существительным порядок такой: *Here come our cousins!*"
       }
      ],
      "other": "Present Simple: he / she / it — с -s. Here comes + один, Here come + много, Here + he / she / they + глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
   "items": [
    {
     "q": "Четыре восклицания составлены правильно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "Here comes Elaine!",
       "why": "Верно: Elaine — одна, *comes*."
      },
      {
       "t": "Here she comes!",
       "why": "Верно: she перед глаголом."
      },
      {
       "t": "Here come the twins!",
       "why": "Верно: the twins — двое, *come*."
      },
      {
       "t": "Here they come!",
       "why": "Верно: they перед глаголом, без -s."
      },
      {
       "t": "Here comes he!",
       "why": "Ошибка: he ставим перед глаголом — *Here he comes!*",
       "ok": true
      }
     ],
     "why": "*Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
     "retry": {
      "q": "Четыре восклицания составлены правильно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "Here comes the taxi!",
        "why": "Верно: the taxi — одно, *comes*."
       },
       {
        "t": "Here it comes!",
        "why": "Верно: it перед глаголом."
       },
       {
        "t": "Here come my parents!",
        "why": "Верно: my parents — двое, *come*."
       },
       {
        "t": "Here we come!",
        "why": "Верно: we перед глаголом, без -s."
       },
       {
        "t": "Here come Dad!",
        "why": "Ошибка: Dad — один, нужно *Here comes Dad!*",
        "ok": true
       }
      ],
      "why": "*Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
   "items": [
    {
     "s": "Look, here come the bride!",
     "bad": 2,
     "fix": [
      "comes"
     ],
     "why": "the bride — одна: *Here comes the bride!*",
     "pick": {
      "4": "the bride — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "Here comes the players!",
      "bad": 1,
      "fix": [
       "come"
      ],
      "why": "the players — их много: *Here come the players!*",
      "pick": {
       "3": "the players — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "In the book, the hero find a secret door.",
     "bad": 5,
     "fix": [
      "finds"
     ],
     "why": "Обзор → Present Simple; the hero — he → *finds*.",
     "wrong": [
      {
       "a": [
        "found"
       ],
       "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
      }
     ],
     "pick": {
      "7": "a secret door — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "In the film, an old man teach a boy to play chess.",
      "bad": 6,
      "fix": [
       "teaches"
      ],
      "why": "Обзор → Present Simple; he → после -ch *teaches*.",
      "wrong": [
       {
        "a": [
         "teachs"
        ],
        "why": "После -ch пишем -es: *teaches*."
       },
       {
        "a": [
         "taught"
        ],
        "why": "В обзоре сюжета и в живом комментарии рассказываем в *Present Simple*, как будто всё происходит сейчас."
       }
      ],
      "pick": {
       "10": "to play — верно, ошибка в глаголе teach."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
   "items": [
    {
     "q": "Предложение составлено правильно?",
     "rows": [
      {
       "s": "Here comes the taxi!",
       "ok": true,
       "why": "the taxi — одно: *comes*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Here comes they!",
       "ok": false,
       "why": "they — перед глаголом и без -s: *Here they come!*",
       "brief": "Нужно: Here they come!"
      },
      {
       "s": "In the play, Algernon pretends to be Ernest.",
       "ok": true,
       "why": "Обзор пьесы, he → *pretends*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Smith shoot and scores!",
       "ok": false,
       "why": "Smith — он (he): *shoots*.",
       "brief": "Нужно: shoots."
      },
      {
       "s": "The novel tells the story of a poor family.",
       "ok": true,
       "why": "Обзор, it → *tells*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Here come Grandma!",
       "ok": false,
       "why": "Grandma — одна: *Here comes Grandma!*",
       "brief": "Нужно: comes."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!",
     "retry": {
      "q": "Предложение составлено правильно?",
      "rows": [
       {
        "s": "Here comes the winner!",
        "ok": true,
        "why": "the winner — один: *comes*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Here she come!",
        "ok": false,
        "why": "she — одна: *Here she comes!*",
        "brief": "Нужно: comes."
       },
       {
        "s": "In the film, a girl finds her real parents.",
        "ok": true,
        "why": "Обзор фильма, she → *finds*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Murphy passes to Jones.",
        "ok": true,
        "why": "Комментарий, he → после -ss *passes*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "Here comes my friends!",
        "ok": false,
        "why": "my friends — их много: *Here come my friends!*",
        "brief": "Нужно: come."
       },
       {
        "s": "The film show a family in crisis.",
        "ok": false,
        "why": "the film — оно (it): *shows*.",
        "brief": "Нужно: shows."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "В обзорах книг и фильмов, в спортивных комментариях и в ярком рассказе глагол в *Present Simple*: he scores, the film tells. Для he / she / it — с -s. *Here comes + кто*: Here comes Elaine! Много — *come*: Here come the twins! Но he / she / it / they — *перед* глаголом: Here she comes! Here they come!"
     }
    }
   ]
  }
 ]
};
