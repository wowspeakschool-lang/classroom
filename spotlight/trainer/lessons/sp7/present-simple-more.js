/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-simple-more",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "Present Simple",
 "title": "Present Simple: расписание, чувства, репортаж",
 "memo": {
  "rule": "Present Simple — не только о привычках. Ещё три случая: *расписание* (даже если это завтра), *чувства* (love, like, hate) и *рассказ «в прямом эфире»*: спортивный репортаж, обзор или пересказ фильма и книги.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Расписание,\nпрограмма",
     "The train {b:leaves} at 6 am tomorrow.\nПоезд отправляется завтра в 6 утра."
    ],
    [
     "Чувства",
     "I {b:love} skiing. Ann {b:hates} spiders.\nЯ обожаю кататься на лыжах. Энн терпеть не может пауков."
    ],
    [
     "Репортаж,\nобзор, пересказ",
     "Smith {b:passes} to Jones… and he {b:scores}!\nСмит пасует Джонсу… и тот забивает!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как узнать",
    "head": [
     "",
     "Подсказка"
    ],
    "rows": [
     [
      "Расписание",
      "поезд, автобус, самолёт, урок, фильм, концерт + время: {p:at 7.40, at noon, on Monday}"
     ],
     [
      "Чувства",
      "{p:love} · {p:like} · {p:enjoy} · {p:hate} — сами эти глаголы без -ing"
     ],
     [
      "Репортаж, пересказ",
      "{p:In the film… In the book…} · комментатор на матче"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am liking my new school.",
    "good": "I like my new school.",
    "why": "Чувства (like, love, hate) — Present Simple, не -ing."
   },
   {
    "bad": "The concert start at 8 tonight.",
    "good": "The concert starts at 8 tonight.",
    "why": "The concert — «он» (it): нужно окончание *-s*."
   },
   {
    "bad": "Jones passed to Smith… and he scores!",
    "good": "Jones passes to Smith… and he scores!",
    "why": "Репортаж ведём в одном времени — Present Simple."
   }
  ],
  "remember": "Поезд, самолёт, урок или фильм *по расписанию* — Present Simple, даже если это будет завтра: The plane {b:takes off} at 9 tomorrow.",
  "note": "В репортаже и пересказе Present Simple делает рассказ живым — будто всё происходит у нас на глазах. С he / she / it, как всегда, окончание -s.",
  "examples": [
   {
    "en": "Hurry up! The bus leaves at 8.15.",
    "ru": "Поторопись! Автобус отходит в 8:15."
   },
   {
    "en": "My sister really enjoys cooking.",
    "ru": "Моя сестра очень любит готовить."
   },
   {
    "en": "Wilson gets the ball… he shoots… and it's a goal!",
    "ru": "Уилсон получает мяч… бьёт… и это гол!"
   },
   {
    "en": "In the book, Oliver runs away to London.",
    "ru": "В книге Оливер убегает в Лондон."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Расписание, чувства, репортаж и пересказ — Present Simple. С he / she / it — окончание -s.",
   "items": [
    {
     "q": "Hurry up! The bus ___ at 8.15.",
     "opts": [
      {
       "t": "leaves",
       "ok": true,
       "why": "Время отправления — по расписанию: Present Simple *leaves*."
      },
      {
       "t": "leave",
       "why": "The bus — «он» (it): нужно окончание -s — *leaves*."
      },
      {
       "t": "left",
       "why": "*left* — прошедшее время. А автобус ещё не ушёл, время — по расписанию: *leaves*."
      }
     ],
     "retry": {
      "q": "Our flight to Rome ___ at 6.30 tomorrow morning.",
      "opts": [
       {
        "t": "leaves",
        "ok": true,
        "why": "Время вылета — по расписанию: Present Simple *leaves*, хотя это завтра."
       },
       {
        "t": "leave",
        "why": "Our flight — «он» (it): нужно окончание -s — *leaves*."
       },
       {
        "t": "left",
        "why": "*left* — прошедшее время. А рейс будет завтра, время — по расписанию: *leaves*."
       }
      ]
     }
    },
    {
     "q": "I ___ skiing! It's my favourite sport.",
     "opts": [
      {
       "t": "love",
       "ok": true,
       "why": "Чувства — Present Simple: *love*."
      },
      {
       "t": "am loving",
       "why": "*love* — это чувство, его не ставят в форму с -ing: *love*."
      },
      {
       "t": "loves",
       "why": "С *I* окончания -s нет: *love*."
      }
     ],
     "retry": {
      "q": "My sister ___ spiders. She screams when she sees one!",
      "opts": [
       {
        "t": "hates",
        "ok": true,
        "why": "Чувства — Present Simple. My sister — «она»: *hates*."
       },
       {
        "t": "is hating",
        "why": "*hate* — это чувство, его не ставят в форму с -ing: *hates*."
       },
       {
        "t": "hate",
        "why": "My sister — «она» (she): нужно окончание -s — *hates*."
       }
      ]
     }
    },
    {
     "q": "And now Wilson ___ the ball… and it's a goal!",
     "opts": [
      {
       "t": "kicks",
       "ok": true,
       "why": "Комментатор описывает игру «в прямом эфире» — Present Simple: *kicks*."
      },
      {
       "t": "kicked",
       "why": "*kicked* — прошедшее время. Комментатор говорит о том, что происходит у нас на глазах: *kicks*."
      },
      {
       "t": "kick",
       "why": "Wilson — «он»: нужно окончание -s — *kicks*."
      }
     ],
     "retry": {
      "q": "Brown ___ past two players and shoots!",
      "opts": [
       {
        "t": "runs",
        "ok": true,
        "why": "Комментатор описывает игру «в прямом эфире» — Present Simple: *runs*."
       },
       {
        "t": "ran",
        "why": "*ran* — прошедшее время. А дальше shoots — репортаж идёт в Present Simple: *runs*."
       },
       {
        "t": "run",
        "why": "Brown — «он»: нужно окончание -s — *runs*."
       }
      ]
     }
    },
    {
     "q": "In the film, a young boy ___ a magic key and opens a secret door.",
     "opts": [
      {
       "t": "finds",
       "ok": true,
       "why": "Пересказ фильма — Present Simple: *finds*, как и opens дальше."
      },
      {
       "t": "found",
       "why": "Дальше в предложении *opens* — пересказ идёт в Present Simple. Значит, и здесь *finds*."
      },
      {
       "t": "find",
       "why": "A young boy — «он»: нужно окончание -s — *finds*."
      }
     ],
     "retry": {
      "q": "In the book, Oliver ___ away to London and meets a strange boy.",
      "opts": [
       {
        "t": "runs",
        "ok": true,
        "why": "Пересказ книги — Present Simple: *runs*, как и meets дальше."
       },
       {
        "t": "ran",
        "why": "Дальше в предложении *meets* — пересказ идёт в Present Simple. Значит, и здесь *runs*."
       },
       {
        "t": "run",
        "why": "Oliver — «он»: нужно окончание -s — *runs*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где это можно услышать?",
   "say": "Все предложения — в Present Simple. Подбери к каждой ситуации подходящую фразу.",
   "hint": "Время и транспорт — расписание. love, enjoy, hate — чувства. Короткие действия игроков — репортаж. In the film / In the book — пересказ.",
   "items": [
    {
     "pairs": [
      {
       "l": "Расписание поездов",
       "r": "The last train to Oxford leaves at 11.30 pm.",
       "why": "Время отправления по расписанию — Present Simple."
      },
      {
       "l": "Рассказ о том, что ты любишь",
       "r": "I really enjoy cooking with my dad.",
       "why": "Чувства (enjoy) — Present Simple."
      },
      {
       "l": "Футбольный комментатор",
       "r": "Brown shoots… and it's a goal!",
       "why": "Репортаж «в прямом эфире» — Present Simple."
      },
      {
       "l": "Пересказ фильма",
       "r": "At the end, the hero saves the town.",
       "why": "Пересказ фильма — Present Simple."
      },
      {
       "l": "Программа экскурсии",
       "r": "The tour starts at 10 am on Saturday.",
       "why": "Программа — как расписание: Present Simple, хотя это будущее."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Расписание автобусов",
        "r": "The first bus leaves at 6.15 am.",
        "why": "Время отправления по расписанию — Present Simple."
       },
       {
        "l": "Рассказ о том, что ты не любишь",
        "r": "I hate getting up early.",
        "why": "Чувства (hate) — Present Simple."
       },
       {
        "l": "Теннисный комментатор",
        "r": "Smith serves… and wins the game!",
        "why": "Репортаж «в прямом эфире» — Present Simple."
       },
       {
        "l": "Обзор книги",
        "r": "The story takes place in Victorian London.",
        "why": "Обзор книги — Present Simple."
       },
       {
        "l": "Программа концерта",
        "r": "The concert begins at 7 pm on Friday.",
        "why": "Программа — как расписание: Present Simple, хотя это будущее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "Расписание, чувства, репортаж и пересказ — Present Simple. С he / she / it — окончание -s (после ch, sh, s, x — -es).",
   "items": [
    {
     "q": "The museum ___ (open) at 10 am tomorrow, so let's meet at the entrance.",
     "answers": [
      "opens"
     ],
     "why": "Время работы музея — расписание: Present Simple *opens*, хотя это завтра.",
     "wrong": [
      {
       "a": [
        "open"
       ],
       "why": "The museum — «он» (it): нужно окончание -s — *opens*."
      },
      {
       "a": [
        "is opening"
       ],
       "why": "Время работы музея — это расписание: Present Simple *opens*."
      }
     ],
     "other": "Нужен Present Simple: the museum — это it.",
     "retry": {
      "q": "The match ___ (start) at 5 pm on Sunday.",
      "answers": [
       "starts"
      ],
      "why": "Начало матча — по расписанию: Present Simple *starts*, хотя это будущее.",
      "wrong": [
       {
        "a": [
         "start"
        ],
        "why": "The match — «он» (it): нужно окончание -s — *starts*."
       },
       {
        "a": [
         "is starting"
        ],
        "why": "Начало матча — это расписание: Present Simple *starts*."
       }
      ],
      "other": "Нужен Present Simple: the match — это it."
     }
    },
    {
     "q": "My grandma ___ (like) old black-and-white films.",
     "answers": [
      "likes"
     ],
     "why": "Чувства — Present Simple. My grandma — «она»: *likes*.",
     "wrong": [
      {
       "a": [
        "like"
       ],
       "why": "My grandma — «она» (she): нужно окончание -s — *likes*."
      },
      {
       "a": [
        "is liking"
       ],
       "why": "*like* — чувство, его не ставят в форму с -ing: *likes*."
      }
     ],
     "other": "Нужен Present Simple: my grandma — это she.",
     "retry": {
      "q": "Tom ___ (enjoy) playing chess with his grandad.",
      "answers": [
       "enjoys"
      ],
      "why": "Чувства — Present Simple. Tom — «он»: *enjoys*.",
      "wrong": [
       {
        "a": [
         "enjoies"
        ],
        "why": "Перед y стоит гласная o, поэтому просто -s: *enjoys*."
       },
       {
        "a": [
         "enjoy"
        ],
        "why": "Tom — «он» (he): нужно окончание -s — *enjoys*."
       },
       {
        "a": [
         "is enjoying"
        ],
        "why": "Здесь речь о том, что Том вообще любит, — Present Simple: *enjoys*."
       }
      ],
      "other": "Нужен Present Simple: Tom — это he."
     }
    },
    {
     "q": "Jones ___ (pass) to Smith… Smith shoots!",
     "answers": [
      "passes"
     ],
     "why": "Репортаж — Present Simple. Jones — «он», после ss пишем -es: *passes*.",
     "wrong": [
      {
       "a": [
        "pass"
       ],
       "why": "Jones — «он»: нужно окончание -es — *passes*."
      },
      {
       "a": [
        "passs"
       ],
       "why": "После *ss* пишем -es: *passes*."
      },
      {
       "a": [
        "passed"
       ],
       "why": "*passed* — прошедшее время. А дальше shoots — репортаж идёт в Present Simple: *passes*."
      }
     ],
     "other": "Нужен Present Simple: Jones — это he.",
     "retry": {
      "q": "The goalkeeper jumps and ___ (catch) the ball!",
      "answers": [
       "catches"
      ],
      "why": "Репортаж — Present Simple. The goalkeeper — «он», после ch пишем -es: *catches*.",
      "wrong": [
       {
        "a": [
         "catch"
        ],
        "why": "The goalkeeper — «он»: нужно окончание -es — *catches*."
       },
       {
        "a": [
         "catchs"
        ],
        "why": "После *ch* пишем -es: *catches*."
       },
       {
        "a": [
         "caught"
        ],
        "why": "*caught* — прошедшее время. А перед этим jumps — репортаж идёт в Present Simple: *catches*."
       }
      ],
      "other": "Нужен Present Simple: the goalkeeper — это he."
     }
    },
    {
     "q": "In the film, two friends ___ (travel) to Africa and find a lost city.",
     "answers": [
      "travel"
     ],
     "why": "Пересказ фильма — Present Simple. Two friends — «они»: *travel* без -s.",
     "wrong": [
      {
       "a": [
        "travels"
       ],
       "why": "Two friends — «они» (they): без -s — *travel*."
      },
      {
       "a": [
        "travelled",
        "traveled"
       ],
       "why": "Дальше в предложении *find* — пересказ идёт в Present Simple: *travel*."
      }
     ],
     "other": "Нужен Present Simple: two friends — это they.",
     "retry": {
      "q": "At the end of the book, the children ___ (go) home and tell their parents everything.",
      "answers": [
       "go"
      ],
      "why": "Пересказ книги — Present Simple. The children — «они»: *go* без -es.",
      "wrong": [
       {
        "a": [
         "goes"
        ],
        "why": "The children — «они» (they): без окончания — *go*."
       },
       {
        "a": [
         "went"
        ],
        "why": "Дальше в предложении *tell* — пересказ идёт в Present Simple: *go*."
       }
      ],
      "other": "Нужен Present Simple: the children — это they."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Репортаж с матча",
   "hint": "Ищи, что делают игроки: берут мяч, пасуют, бегут, бьют. С he / she — на конце -s.",
   "items": [
    {
     "task": "Нажми на все глаголы, которыми комментатор описывает действия игроков.",
     "why": "Комментатор описывает каждое действие игрока в Present Simple — коротко и «в прямом эфире».",
     "text": "What a final! Jones gets the ball. He passes to Smith. Smith runs down the left and shoots. It's a goal!",
     "ok": [
      4,
      8,
      12,
      17
     ],
     "notes": {
      "4": "*gets* — «получает».",
      "8": "*passes* — «пасует».",
      "12": "*runs* — «бежит».",
      "17": "*shoots* — «бьёт по воротам».",
      "18": "*It's a goal!* — «Гол!» Это возглас комментатора, а не действие игрока.",
      "6": "*ball* — «мяч», это не глагол.",
      "15": "*the left* — «левый край поля», это не глагол."
     },
     "retry": {
      "task": "Нажми на все глаголы, которыми комментатор описывает действия игроков.",
      "why": "Комментатор описывает каждое действие игрока в Present Simple — коротко и «в прямом эфире».",
      "text": "What a match! Wilson takes the ball. He beats two players and crosses to Brown. Brown jumps and heads the ball into the net!",
      "ok": [
       4,
       8,
       12,
       16,
       18
      ],
      "notes": {
       "4": "*takes* — «берёт».",
       "8": "*beats* — «обыгрывает».",
       "12": "*crosses* — «делает передачу».",
       "16": "*jumps* — «прыгает».",
       "18": "*heads* — «бьёт головой».",
       "0": "*What a match!* — возглас, а не действие игрока.",
       "23": "*net* — «сетка ворот», это не глагол."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поездка в Лондон",
   "hint": "Время по расписанию и чувства — Present Simple. С he / she / it — окончание -s.",
   "items": [
    {
     "names": [
      "Kate",
      "Dad"
     ],
     "scene": "Кейт с папой завтра едут в Лондон на поезде, а вечером идут на мюзикл. Они смотрят расписание.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, what time is our train tomorrow?"
      },
      {
       "who": 1,
       "t": "It ___ at 7.40, so we need to get up early.",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "Время по расписанию — Present Simple, даже если это завтра: *leaves*."
        },
        {
         "t": "leave",
         "why": "It — «он»: нужно окончание -s — *leaves*."
        },
        {
         "t": "left",
         "why": "*left* — прошедшее время. Поезд будет завтра, а время — по расписанию: *leaves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! I ___ train journeys. I can read all the way.",
       "opts": [
        {
         "t": "love",
         "ok": true,
         "why": "Чувства — Present Simple: *love*."
        },
        {
         "t": "am loving",
         "why": "*love* — это чувство, его не ставят в форму с -ing: *love*."
        },
        {
         "t": "loves",
         "why": "С *I* окончания -s нет: *love*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the musical ___ at 7 pm, so we have time for a walk.",
       "opts": [
        {
         "t": "starts",
         "ok": true,
         "why": "Начало спектакля — по программе: Present Simple *starts*."
        },
        {
         "t": "start",
         "why": "The musical — «он» (it): нужно окончание -s — *starts*."
        },
        {
         "t": "starting",
         "why": "Одного -ing мало, а время по программе — Present Simple: *starts*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When does the last train back leave?"
      },
      {
       "who": 1,
       "t": "At 10.15. It ___ in Oxford at midnight.",
       "opts": [
        {
         "t": "arrives",
         "ok": true,
         "why": "Время прибытия — по расписанию: *arrives*."
        },
        {
         "t": "arrive",
         "why": "It — «он»: нужно окончание -s — *arrives*."
        },
        {
         "t": "arrived",
         "why": "*arrived* — прошедшее время. А это расписание на завтра: *arrives*."
        }
       ]
      }
     ],
     "why": "Расписание поездов и программа мюзикла — Present Simple, хотя всё будет завтра. Чувства (love) — тоже Present Simple.",
     "retry": {
      "names": [
       "Ben",
       "Mum"
      ],
      "scene": "Бен с мамой в субботу летят на каникулы. Они читают билеты и программу поездки.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, when does our plane take off?"
       },
       {
        "who": 1,
        "t": "It ___ off at 9.20 on Saturday morning.",
        "opts": [
         {
          "t": "takes",
          "ok": true,
          "why": "Время вылета — по расписанию: Present Simple *takes off*."
         },
         {
          "t": "take",
          "why": "It — «он»: нужно окончание -s — *takes*."
         },
         {
          "t": "took",
          "why": "*took* — прошедшее время. Самолёт полетит в субботу, а время — по расписанию: *takes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no, I ___ getting up early!",
        "opts": [
         {
          "t": "hate",
          "ok": true,
          "why": "Чувства — Present Simple: *hate*."
         },
         {
          "t": "am hating",
          "why": "*hate* — это чувство, его не ставят в форму с -ing: *hate*."
         },
         {
          "t": "hates",
          "why": "С *I* окончания -s нет: *hate*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. The hotel bus ___ us at the airport at 2 pm.",
        "opts": [
         {
          "t": "meets",
          "ok": true,
          "why": "Автобус встречает по расписанию: *meets*."
         },
         {
          "t": "meet",
          "why": "The hotel bus — «он» (it): нужно окончание -s — *meets*."
         },
         {
          "t": "met",
          "why": "*met* — прошедшее время. А это расписание на субботу: *meets*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what about the boat trip?"
       },
       {
        "who": 1,
        "t": "It ___ on Monday at 10 am.",
        "opts": [
         {
          "t": "begins",
          "ok": true,
          "why": "Время по программе — Present Simple: *begins*."
         },
         {
          "t": "begin",
          "why": "It (the boat trip) — «она»: нужно окончание -s — *begins*."
         },
         {
          "t": "began",
          "why": "*began* — прошедшее время. А экскурсия будет в понедельник, по программе: *begins*."
         }
        ]
       }
      ],
      "why": "Расписание рейса и программа поездки — Present Simple, хотя всё будет в субботу и понедельник. Чувства (hate) — тоже Present Simple."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Почему здесь Present Simple?",
   "say": "Разложи предложения по значениям.",
   "hint": "Время и транспорт, начало концерта — расписание. love, like, hate, enjoy — чувства. Действия игроков, In the film… — репортаж и пересказ.",
   "items": [
    {
     "cols": [
      "Расписание, программа",
      "Чувства",
      "Репортаж, обзор, пересказ"
     ],
     "why": "Расписание, чувства, репортаж и пересказ — все три случая требуют Present Simple.",
     "cards": [
      {
       "t": "The concert starts at 7 pm.",
       "c": 0,
       "why": "Время начала по программе — расписание."
      },
      {
       "t": "I really like this song.",
       "c": 1,
       "why": "*like* — чувство."
      },
      {
       "t": "Ivan serves and wins the point!",
       "c": 2,
       "why": "Действия игрока «в прямом эфире» — репортаж."
      },
      {
       "t": "The ferry leaves at 9 tomorrow morning.",
       "c": 0,
       "why": "Время отправления — расписание, хотя это завтра."
      },
      {
       "t": "My brother hates horror films.",
       "c": 1,
       "why": "*hates* — чувство."
      },
      {
       "t": "In the film, a girl finds a magic book.",
       "c": 2,
       "why": "*In the film…* — пересказ фильма."
      }
     ],
     "retry": {
      "cols": [
       "Расписание, программа",
       "Чувства",
       "Репортаж, обзор, пересказ"
      ],
      "why": "Расписание, чувства, репортаж и пересказ — все три случая требуют Present Simple.",
      "cards": [
       {
        "t": "Our English lesson begins at 8.30 tomorrow.",
        "c": 0,
        "why": "Время урока — расписание, хотя это завтра."
       },
       {
        "t": "We love going to the seaside.",
        "c": 1,
        "why": "*love* — чувство."
       },
       {
        "t": "Smith gets the ball and shoots!",
        "c": 2,
        "why": "Действия игрока «в прямом эфире» — репортаж."
       },
       {
        "t": "The last bus leaves at 11 pm.",
        "c": 0,
        "why": "Время отправления — расписание."
       },
       {
        "t": "Lucy enjoys reading comics.",
        "c": 1,
        "why": "*enjoys* — чувство."
       },
       {
        "t": "The story takes place in a small village in Scotland.",
        "c": 2,
        "why": "Рассказ о книге — обзор."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Стань комментатором",
   "say": "Перепиши в Present Simple — как будто всё происходит прямо у нас на глазах.",
   "hint": "Прошедшее время меняем на Present Simple. С he / she / it — окончание -s (-es).",
   "items": [
    {
     "src": "Jones passed the ball to Smith.",
     "task": "Перескажи в Present Simple",
     "answers": [
      "Jones passes the ball to Smith."
     ],
     "why": "Репортаж — Present Simple: passed → *passes*.",
     "wrong": [
      {
       "a": [
        "Jones pass the ball to Smith."
       ],
       "why": "Jones — «он»: нужно окончание -es — *passes*."
      },
      {
       "a": [
        "Jones is passing the ball to Smith."
       ],
       "why": "Короткое действие в репортаже — Present Simple: *passes*."
      }
     ],
     "other": "Поменяй только глагол: passed → Present Simple.",
     "retry": {
      "src": "Brown caught the ball.",
      "task": "Перескажи в Present Simple",
      "answers": [
       "Brown catches the ball."
      ],
      "why": "Репортаж — Present Simple: caught → *catches*.",
      "wrong": [
       {
        "a": [
         "Brown catch the ball."
        ],
        "why": "Brown — «он»: нужно окончание -es — *catches*."
       },
       {
        "a": [
         "Brown catchs the ball."
        ],
        "why": "После *ch* пишем -es: *catches*."
       }
      ],
      "other": "Поменяй только глагол: caught → Present Simple."
     }
    },
    {
     "src": "In the film, the boy lost his dog.",
     "task": "Перескажи в Present Simple",
     "answers": [
      "In the film, the boy loses his dog."
     ],
     "why": "Пересказ фильма — Present Simple: lost → *loses*.",
     "wrong": [
      {
       "a": [
        "In the film, the boy lose his dog."
       ],
       "why": "The boy — «он»: нужно окончание -s — *loses*."
      }
     ],
     "other": "Поменяй только глагол: lost → Present Simple.",
     "retry": {
      "src": "In the book, Oliver walked to London.",
      "task": "Перескажи в Present Simple",
      "answers": [
       "In the book, Oliver walks to London."
      ],
      "why": "Пересказ книги — Present Simple: walked → *walks*.",
      "wrong": [
       {
        "a": [
         "In the book, Oliver walk to London."
        ],
        "why": "Oliver — «он»: нужно окончание -s — *walks*."
       }
      ],
      "other": "Поменяй только глагол: walked → Present Simple."
     }
    },
    {
     "src": "The goalkeeper jumped and saved the ball!",
     "task": "Перескажи в Present Simple",
     "answers": [
      "The goalkeeper jumps and saves the ball!"
     ],
     "why": "Оба глагола — в Present Simple: *jumps* и *saves*.",
     "wrong": [
      {
       "a": [
        "The goalkeeper jumps and saved the ball!",
        "The goalkeeper jumped and saves the ball!"
       ],
       "why": "Поменяй *оба* глагола: jumps и saves."
      },
      {
       "a": [
        "The goalkeeper jump and save the ball!"
       ],
       "why": "The goalkeeper — «он»: нужно окончание -s — *jumps*, *saves*."
      }
     ],
     "other": "Поменяй оба глагола на Present Simple.",
     "retry": {
      "src": "Wilson ran and scored!",
      "task": "Перескажи в Present Simple",
      "answers": [
       "Wilson runs and scores!"
      ],
      "why": "Оба глагола — в Present Simple: *runs* и *scores*.",
      "wrong": [
       {
        "a": [
         "Wilson runs and scored!",
         "Wilson ran and scores!"
        ],
        "why": "Поменяй *оба* глагола: runs и scores."
       },
       {
        "a": [
         "Wilson run and score!"
        ],
        "why": "Wilson — «он»: нужно окончание -s — *runs*, *scores*."
       }
      ],
      "other": "Поменяй оба глагола на Present Simple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Расписание и чувства — Present Simple без -ing. С he / she / it — окончание -s.",
   "items": [
    {
     "q": "Прочитай предложения. Правильно ли они составлены?",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "The train leaves at 6.30 tomorrow.",
       "ok": true,
       "why": "Расписание — Present Simple, даже о завтра. Всё верно.",
       "brief": "Расписание — leaves."
      },
      {
       "s": "I am liking my new school.",
       "ok": false,
       "why": "Чувства — без -ing: I *like* my new school.",
       "brief": "Чувства — like."
      },
      {
       "s": "In the film, the hero saves the city.",
       "ok": true,
       "why": "Пересказ фильма — Present Simple. Всё верно.",
       "brief": "Пересказ — saves."
      },
      {
       "s": "The concert start at 8 tonight.",
       "ok": false,
       "why": "The concert — «он» (it): The concert *starts* at 8 tonight.",
       "brief": "it — starts."
      },
      {
       "s": "Ann hates spiders.",
       "ok": true,
       "why": "Чувства — Present Simple, Ann — «она»: *hates*. Всё верно.",
       "brief": "Чувства — hates."
      },
      {
       "s": "Our plane take off at noon.",
       "ok": false,
       "why": "Our plane — «он» (it): Our plane *takes* off at noon.",
       "brief": "it — takes off."
      }
     ],
     "why": "Расписание, чувства, репортаж и пересказ — Present Simple. Не забывай -s с he / she / it.",
     "retry": {
      "q": "Прочитай предложения. Правильно ли они составлены?",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "The film starts at 7.15 this evening.",
        "ok": true,
        "why": "Время начала — по расписанию: Present Simple. Всё верно.",
        "brief": "Расписание — starts."
       },
       {
        "s": "My dad is loving old cars.",
        "ok": false,
        "why": "Чувства — без -ing: My dad *loves* old cars.",
        "brief": "Чувства — loves."
       },
       {
        "s": "Wilson gets the ball and shoots!",
        "ok": true,
        "why": "Репортаж — Present Simple. Всё верно.",
        "brief": "Репортаж — gets, shoots."
       },
       {
        "s": "Our lessons begins at 8.30.",
        "ok": false,
        "why": "Our lessons — «они»: Our lessons *begin* at 8.30.",
        "brief": "they — begin."
       },
       {
        "s": "We enjoy camping in summer.",
        "ok": true,
        "why": "Чувства — Present Simple, we — без -s. Всё верно.",
        "brief": "Чувства — enjoy."
       },
       {
        "s": "The museum close at 5 pm.",
        "ok": false,
        "why": "The museum — «он» (it): The museum *closes* at 5 pm.",
        "brief": "it — closes."
       }
      ],
      "why": "Расписание, чувства, репортаж и пересказ — Present Simple. Не забывай -s с he / she / it."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь глагол: нужен Present Simple, с he / she / it — окончание -s, с I / you / we / they — без него.",
   "items": [
    {
     "s": "The plane land at 3.15 tomorrow afternoon.",
     "bad": 2,
     "fix": [
      "lands"
     ],
     "why": "Расписание — Present Simple, the plane — «он» (it): *lands*.",
     "wrong": [
      {
       "a": [
        "landing",
        "landed"
       ],
       "why": "Время посадки — по расписанию: Present Simple *lands*."
      }
     ],
     "pick": {
      "5": "*tomorrow* здесь к месту: по расписанию Present Simple бывает и о будущем."
     },
     "retry": {
      "s": "The ferry arrive at 11 am on Friday.",
      "bad": 2,
      "fix": [
       "arrives"
      ],
      "why": "Расписание — Present Simple, the ferry — «он» (it): *arrives*.",
      "wrong": [
       {
        "a": [
         "arriving",
         "arrived"
        ],
        "why": "Время прибытия — по расписанию: Present Simple *arrives*."
       }
      ],
      "pick": {
       "7": "*on Friday* здесь к месту: по расписанию Present Simple бывает и о будущем."
      }
     }
    },
    {
     "s": "My sister love dancing.",
     "bad": 2,
     "fix": [
      "loves"
     ],
     "why": "Чувства — Present Simple, my sister — «она»: *loves*.",
     "wrong": [
      {
       "a": [
        "loving"
       ],
       "why": "*love* — чувство, без -ing: *loves*."
      }
     ],
     "pick": {
      "3": "*love dancing* — «любить танцевать»: dancing здесь стоит верно."
     },
     "retry": {
      "s": "We likes our new teacher.",
      "bad": 1,
      "fix": [
       "like"
      ],
      "why": "С *we* окончания -s нет: *like*.",
      "wrong": [
       {
        "a": [
         "liking"
        ],
        "why": "*like* — чувство, без -ing: *like*."
       }
      ]
     }
    },
    {
     "s": "Smith get the ball and shoots!",
     "bad": 1,
     "fix": [
      "gets"
     ],
     "why": "Репортаж — Present Simple, Smith — «он»: *gets*.",
     "wrong": [
      {
       "a": [
        "got"
       ],
       "why": "Дальше *shoots* — репортаж идёт в Present Simple: *gets*."
      }
     ],
     "pick": {
      "5": "*shoots* стоит верно. Ошибка в другом глаголе."
     },
     "retry": {
      "s": "Jones run down the left and crosses!",
      "bad": 1,
      "fix": [
       "runs"
      ],
      "why": "Репортаж — Present Simple, Jones — «он»: *runs*.",
      "wrong": [
       {
        "a": [
         "ran"
        ],
        "why": "Дальше *crosses* — репортаж идёт в Present Simple: *runs*."
       }
      ],
      "pick": {
       "6": "*crosses* стоит верно. Ошибка в другом глаголе."
      }
     }
    },
    {
     "s": "In the film, the girl find a secret door.",
     "bad": 5,
     "fix": [
      "finds"
     ],
     "why": "Пересказ фильма — Present Simple, the girl — «она»: *finds*.",
     "wrong": [
      {
       "a": [
        "found"
       ],
       "why": "Здесь пересказ ведём в Present Simple, как в обзоре: *finds*."
      }
     ],
     "retry": {
      "s": "In the book, the children discovers a secret island.",
      "bad": 5,
      "fix": [
       "discover"
      ],
      "why": "The children — «они»: без -s — *discover*.",
      "wrong": [
       {
        "a": [
         "discovered"
        ],
        "why": "Здесь пересказ ведём в Present Simple, как в обзоре: *discover*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Расписание — это время: поезд, концерт, музей. Чувства — love, like, hate, enjoy.",
   "items": [
    {
     "q": "Четыре предложения — о будущем по расписанию. Одно — о чувствах. Найди его.",
     "cards": [
      {
       "t": "The train leaves at 6 tomorrow.",
       "why": "Подходит: время отправления по расписанию."
      },
      {
       "t": "The concert starts at 8 tonight.",
       "why": "Подходит: время начала по программе."
      },
      {
       "t": "Our plane takes off at 10.15 on Monday.",
       "why": "Подходит: время вылета по расписанию."
      },
      {
       "t": "I love travelling by train.",
       "why": "Это о чувствах (love), а не о расписании.",
       "ok": true
      },
      {
       "t": "The museum opens at 9 tomorrow.",
       "why": "Подходит: время работы музея — расписание."
      }
     ],
     "why": "Все предложения — в Present Simple, но одно о чувствах, а остальные — о расписании.",
     "retry": {
      "q": "Четыре предложения — о будущем по расписанию. Одно — о чувствах. Найди его.",
      "cards": [
       {
        "t": "The bus leaves at 7.15 tomorrow.",
        "why": "Подходит: время отправления по расписанию."
       },
       {
        "t": "The match starts at 5 on Sunday.",
        "why": "Подходит: время начала по расписанию."
       },
       {
        "t": "The ferry arrives at noon tomorrow.",
        "why": "Подходит: время прибытия по расписанию."
       },
       {
        "t": "My mum hates flying.",
        "why": "Это о чувствах (hates), а не о расписании.",
        "ok": true
       },
       {
        "t": "Our tour begins at 10 am on Saturday.",
        "why": "Подходит: время по программе."
       }
      ],
      "why": "Все предложения — в Present Simple, но одно о чувствах, а остальные — о расписании."
     }
    }
   ]
  }
 ]
};
