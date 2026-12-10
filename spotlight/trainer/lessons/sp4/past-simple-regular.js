/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-past-simple-regular",
 "grade": 4,
 "group": "7-9",
 "module": "Module 6 · Tell the tale!",
 "topic": "Past Simple",
 "title": "Past Simple: played, visited",
 "video": "7+/Past Simple regular+a funny story.mp4",
 "memo": {
  "rule": "Рассказываем, что *уже было* (вчера, давно)? Прибавляем к глаголу {o:-ed}. Для всех — I, he, she, they — одинаково.",
  "table": {
   "head": [
    "",
    "Обычно",
    "Уже было"
   ],
   "rows": [
    [
     "*I, you,\nwe, they*",
     "I {b:play} football.\nЯ играю в футбол.",
     "I play{o:ed} football.\nЯ играл в футбол."
    ],
    [
     "*he, she, it*",
     "Lulu {b:help}*s* Mum.\nЛулу помогает маме.",
     "Lulu help{o:ed} Mum.\nЛулу помогала маме."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки: это уже было",
    "head": [
     "Слово",
     "По-русски"
    ],
    "rows": [
     [
      "{p:yesterday}",
      "вчера"
     ],
     [
      "{p:last} week\n{p:last} month\n{p:last} year",
      "на прошлой неделе\nв прошлом месяце\nв прошлом году"
     ],
     [
      "two days {p:ago}",
      "два дня *назад*"
     ],
     [
      "{p:in} 1975",
      "в 1975 году"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Yesterday I play football.",
    "good": "Yesterday I played football.",
    "why": "Вчера — уже было: нужно *-ed*."
   },
   {
    "bad": "Lulu helpeds Mum.",
    "good": "Lulu helped Mum.",
    "why": "В прошлом *-s* не нужно — только *-ed*."
   },
   {
    "bad": "Larry was played football.",
    "good": "Larry played football.",
    "why": "*was* здесь не нужно — просто *played*."
   }
  ],
  "remember": "Обычно: I {b:play}, he {b:play}*s*. Уже было: I play{o:ed}, he play{o:ed} — для всех одинаково!",
  "note": "Слово-подсказку можно поставить в начало или в конец: *Yesterday* I played. = I played *yesterday*.",
  "examples": [
   {
    "en": "The hare laughed at the tortoise.",
    "ru": "Заяц посмеялся над черепахой."
   },
   {
    "en": "Larry and Chuckles played in the garden yesterday.",
    "ru": "Вчера Ларри и Чаклз играли в саду."
   },
   {
    "en": "Lulu visited her granny two days ago.",
    "ru": "Лулу навестила бабушку два дня назад."
   },
   {
    "en": "Grandpa painted this picture in 1975.",
    "ru": "Дедушка нарисовал эту картину в 1975 году."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Подумай, какие слова говорят «это *уже было*», а какое — нет.",
   "items": [
    {
     "q": "Какие слова говорят, что это уже было? Найди лишнее.",
     "cards": [
      {
       "t": "yesterday",
       "why": "*yesterday* — «вчера», это уже было."
      },
      {
       "t": "last week",
       "why": "*last week* — «на прошлой неделе», это уже было."
      },
      {
       "t": "two days ago",
       "why": "*two days ago* — «два дня назад», это уже было."
      },
      {
       "t": "every day",
       "ok": true,
       "why": "*every day* — «каждый день», это обычно, а не «уже было». Поэтому лишнее."
      }
     ],
     "why": "*yesterday*, *last …*, *… ago*, *in 1975* — подсказки «уже было». *every day* — «каждый день», так бывает обычно.",
     "retry": {
      "q": "Какие слова говорят, что это уже было? Найди лишнее.",
      "cards": [
       {
        "t": "last year",
        "why": "*last year* — «в прошлом году», это уже было."
       },
       {
        "t": "three days ago",
        "why": "*three days ago* — «три дня назад», это уже было."
       },
       {
        "t": "in 1975",
        "why": "*in 1975* — «в 1975 году», это уже было."
       },
       {
        "t": "every Sunday",
        "ok": true,
        "why": "*every Sunday* — «каждое воскресенье», это обычно, а не «уже было». Поэтому лишнее."
       }
      ],
      "why": "*yesterday*, *last …*, *… ago*, *in 1975* — подсказки «уже было». *every Sunday* — «каждое воскресенье», так бывает обычно."
     }
    },
    {
     "q": "Три слова рассказывают про то, что уже было. Найди лишнее.",
     "cards": [
      {
       "t": "played",
       "why": "*played* — с *-ed*, это уже было."
      },
      {
       "t": "watched",
       "why": "*watched* — с *-ed*, это уже было."
      },
      {
       "t": "walked",
       "why": "*walked* — с *-ed*, это уже было."
      },
      {
       "t": "helps",
       "ok": true,
       "why": "*helps* — с *-s*, так говорят про то, что бывает обычно. Уже было — *helped*. Поэтому лишнее."
      }
     ],
     "why": "Уже было — глагол с *-ed*: played, watched, walked. *helps* — это обычно.",
     "retry": {
      "q": "Три слова рассказывают про то, что уже было. Найди лишнее.",
      "cards": [
       {
        "t": "jumped",
        "why": "*jumped* — с *-ed*, это уже было."
       },
       {
        "t": "visited",
        "why": "*visited* — с *-ed*, это уже было."
       },
       {
        "t": "painted",
        "why": "*painted* — с *-ed*, это уже было."
       },
       {
        "t": "cooks",
        "ok": true,
        "why": "*cooks* — с *-s*, так говорят про то, что бывает обычно. Уже было — *cooked*. Поэтому лишнее."
       }
      ],
      "why": "Уже было — глагол с *-ed*: jumped, visited, painted. *cooks* — это обычно."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Обычно или уже было?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Смотри на глагол: с *-ed* — уже было. Без *-ed* (или с *-s*) — так бывает обычно.",
   "items": [
    {
     "cols": [
      "{b:Обычно}",
      "{o:Уже было}"
     ],
     "why": "Глагол с *-ed* — это уже было. Глагол без -ed (или с -s) — так бывает обычно.",
     "cards": [
      {
       "t": "I help Mum.",
       "c": 0,
       "why": "*help* без -ed — я помогаю обычно."
      },
      {
       "t": "I helped Mum.",
       "c": 1,
       "why": "*helped* с -ed — я уже помог(ла)."
      },
      {
       "t": "Granny cooks pancakes.",
       "c": 0,
       "why": "*cooks* с -s — бабушка печёт обычно."
      },
      {
       "t": "Granny cooked pancakes.",
       "c": 1,
       "why": "*cooked* с -ed — бабушка уже испекла."
      },
      {
       "t": "Chuckles jumps on the bed.",
       "c": 0,
       "why": "*jumps* с -s — Чаклз прыгает обычно."
      },
      {
       "t": "Chuckles jumped on the bed.",
       "c": 1,
       "why": "*jumped* с -ed — Чаклз уже прыгал."
      },
      {
       "t": "We play in the park.",
       "c": 0,
       "why": "*play* без -ed — мы играем обычно."
      },
      {
       "t": "We played in the park.",
       "c": 1,
       "why": "*played* с -ed — мы уже поиграли."
      }
     ],
     "retry": {
      "cols": [
       "{b:Обычно}",
       "{o:Уже было}"
      ],
      "why": "Глагол с *-ed* — это уже было. Глагол без -ed (или с -s) — так бывает обычно.",
      "cards": [
       {
        "t": "They watch cartoons.",
        "c": 0,
        "why": "*watch* без -ed — они смотрят обычно."
       },
       {
        "t": "They watched cartoons.",
        "c": 1,
        "why": "*watched* с -ed — они уже посмотрели."
       },
       {
        "t": "Larry cleans his room.",
        "c": 0,
        "why": "*cleans* с -s — Ларри убирает обычно."
       },
       {
        "t": "Larry cleaned his room.",
        "c": 1,
        "why": "*cleaned* с -ed — Ларри уже убрал."
       },
       {
        "t": "Lulu paints pictures.",
        "c": 0,
        "why": "*paints* с -s — Лулу рисует обычно."
       },
       {
        "t": "Lulu painted a picture.",
        "c": 1,
        "why": "*painted* с -ed — Лулу уже нарисовала."
       },
       {
        "t": "I walk to school.",
        "c": 0,
        "why": "*walk* без -ed — я хожу обычно."
       },
       {
        "t": "I walked to school.",
        "c": 1,
        "why": "*walked* с -ed — я уже сходил(а)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошёл вчерашний день?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Ребята рассказывают про то, что *уже было*. Какое окончание нужно глаголу?",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Утром Лулу и Ларри рассказывают друг другу, что делали вчера.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, tell me about yesterday!"
      },
      {
       "who": 1,
       "t": "I ___ football with Chuckles in the morning.",
       "opts": [
        {
         "t": "played",
         "ok": true,
         "why": "Это уже было — нужно *-ed*: *played*."
        },
        {
         "t": "play",
         "why": "*play* — так бывает обычно. А вчера это уже было — нужно *played*."
        },
        {
         "t": "plays",
         "why": "*plays* — с -s, так бывает обычно. Уже было — просто *played*, без -s."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I ___ Granny.",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "Это уже было — нужно *-ed*: *visited*."
        },
        {
         "t": "visit",
         "why": "*visit* — так бывает обычно. А вчера это уже было — нужно *visited*."
        },
        {
         "t": "visits",
         "why": "*visits* — с -s, так бывает обычно. Уже было — просто *visited*, без -s."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then I ___ Mum in the kitchen.",
       "opts": [
        {
         "t": "helped",
         "ok": true,
         "why": "Это уже было — нужно *-ed*: *helped*."
        },
        {
         "t": "help",
         "why": "*help* — так бывает обычно. А вчера это уже было — нужно *helped*."
        },
        {
         "t": "helps",
         "why": "*helps* — с -s, так бывает обычно. Уже было — просто *helped*, без -s."
        }
       ]
      },
      {
       "who": 0,
       "t": "In the evening we ___ a funny cartoon.",
       "opts": [
        {
         "t": "watched",
         "ok": true,
         "why": "Это уже было — нужно *-ed*: *watched*."
        },
        {
         "t": "watch",
         "why": "*watch* — так бывает обычно. А вчера это уже было — нужно *watched*."
        },
        {
         "t": "watches",
         "why": "*watches* — с -s, так бывает обычно. Уже было — просто *watched*, без -s."
        }
       ]
      },
      {
       "who": 1,
       "t": "Chuckles ___ on my bed all evening!",
       "opts": [
        {
         "t": "jumped",
         "ok": true,
         "why": "Это уже было — нужно *-ed*: *jumped*."
        },
        {
         "t": "jump",
         "why": "*jump* — так бывает обычно. А вчера это уже было — нужно *jumped*."
        },
        {
         "t": "jumps",
         "why": "*jumps* — с -s, так бывает обычно. Уже было — просто *jumped*, без -s."
        }
       ]
      }
     ],
     "why": "Рассказываем про вчера — к глаголу прибавляем *-ed*: played, visited, helped, watched, jumped.",
     "retry": {
      "names": [
       "Granny",
       "Lulu"
      ],
      "scene": "Лулу и бабушка рассказывают друг другу про прошлое воскресенье.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Lulu! Tell me about last Sunday."
       },
       {
        "who": 1,
        "t": "I ___ in the garden with Larry.",
        "opts": [
         {
          "t": "played",
          "ok": true,
          "why": "Это уже было — нужно *-ed*: *played*."
         },
         {
          "t": "play",
          "why": "*play* — так бывает обычно. А в прошлое воскресенье это уже было — нужно *played*."
         },
         {
          "t": "plays",
          "why": "*plays* — с -s, так бывает обычно. Уже было — просто *played*, без -s."
         }
        ]
       },
       {
        "who": 0,
        "t": "Grandpa and I ___ to the park.",
        "opts": [
         {
          "t": "walked",
          "ok": true,
          "why": "Это уже было — нужно *-ed*: *walked*."
         },
         {
          "t": "walk",
          "why": "*walk* — так бывает обычно. А в прошлое воскресенье это уже было — нужно *walked*."
         },
         {
          "t": "walks",
          "why": "*walks* — с -s, так бывает обычно. Уже было — просто *walked*, без -s."
         }
        ]
       },
       {
        "who": 1,
        "t": "Larry ___ a cake for Chuckles!",
        "opts": [
         {
          "t": "cooked",
          "ok": true,
          "why": "Это уже было — нужно *-ed*: *cooked*."
         },
         {
          "t": "cook",
          "why": "*cook* — так бывает обычно. А в прошлое воскресенье это уже было — нужно *cooked*."
         },
         {
          "t": "cooks",
          "why": "*cooks* — с -s, так бывает обычно. Уже было — просто *cooked*, без -s."
         }
        ]
       },
       {
        "who": 0,
        "t": "A cake for a monkey? That's funny!"
       },
       {
        "who": 1,
        "t": "Chuckles ___ on the table with the cake!",
        "opts": [
         {
          "t": "jumped",
          "ok": true,
          "why": "Это уже было — нужно *-ed*: *jumped*."
         },
         {
          "t": "jump",
          "why": "*jump* — так бывает обычно. А в прошлое воскресенье это уже было — нужно *jumped*."
         },
         {
          "t": "jumps",
          "why": "*jumps* — с -s, так бывает обычно. Уже было — просто *jumped*, без -s."
         }
        ]
       }
      ],
      "why": "Рассказываем про прошлое воскресенье — к глаголу прибавляем *-ed*: played, walked, cooked, jumped."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Это уже было — какой глагол из двух подходит?",
   "items": [
    {
     "ru": "Заяц посмеялся над черепахой.",
     "words": [
      "The",
      "hare",
      "laughed",
      "at",
      "the",
      "tortoise"
     ],
     "extra": [
      "laughs"
     ],
     "answer": "The hare laughed at the tortoise.",
     "why": "Это уже было — *laughed*, с -ed.",
     "wrong": [
      {
       "a": "The tortoise laughed at the hare",
       "why": "Так получилось, что черепаха посмеялась над зайцем. А смеялся заяц: *The hare* laughed at the tortoise."
      }
     ],
     "extraWhy": {
      "laughs": "*laughs* — так бывает обычно. Это уже было — *laughed*."
     },
     "retry": {
      "ru": "Черепаха шла и шла.",
      "words": [
       "The",
       "tortoise",
       "walked",
       "and",
       "walked"
      ],
      "extra": [
       "walks"
      ],
      "answer": "The tortoise walked and walked.",
      "why": "Это уже было — *walked*, с -ed.",
      "extraWhy": {
       "walks": "*walks* — так бывает обычно. Это уже было — *walked*."
      }
     }
    },
    {
     "ru": "Вчера Лулу помогала бабушке.",
     "words": [
      "Lulu",
      "helped",
      "Granny",
      "yesterday"
     ],
     "extra": [
      "help"
     ],
     "answer": "Lulu helped Granny yesterday.",
     "alt": [
      "Yesterday Lulu helped Granny."
     ],
     "why": "*yesterday* — уже было, значит *helped*.",
     "wrong": [
      {
       "a": "Granny helped Lulu yesterday",
       "why": "Так получилось, что бабушка помогала Лулу. А помогала Лулу: *Lulu* helped Granny."
      }
     ],
     "extraWhy": {
      "help": "*help* — так бывает обычно. Вчера — уже было: *helped*."
     },
     "retry": {
      "ru": "Два дня назад мы смотрели мультфильм.",
      "words": [
       "We",
       "watched",
       "a",
       "cartoon",
       "two",
       "days",
       "ago"
      ],
      "extra": [
       "watch"
      ],
      "answer": "We watched a cartoon two days ago.",
      "alt": [
       "Two days ago we watched a cartoon."
      ],
      "why": "*two days ago* — уже было, значит *watched*.",
      "extraWhy": {
       "watch": "*watch* — так бывает обычно. Два дня назад — уже было: *watched*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Всё это уже было. Посмотри на каждый глагол: есть ли у него *-ed*?",
   "items": [
    {
     "task": "Всё это было вчера. Нажми на глаголы, которые *забыли* поставить в прошлое.",
     "text": "Yesterday Larry played football in the park. Then he help Mum in the kitchen. In the evening Larry and Lulu watch a cartoon. Chuckles laughed and laughed!",
     "ok": [
      9,
      20
     ],
     "notes": {
      "2": "*played* — с -ed, всё верно.",
      "9": "Это было вчера — нужно *helped*.",
      "20": "Это было вчера — нужно *watched*.",
      "24": "*laughed* — с -ed, всё верно.",
      "26": "*laughed* — с -ed, всё верно."
     },
     "why": "Рассказываем про вчера — у каждого глагола *-ed*: played, helped, watched, laughed.",
     "retry": {
      "task": "Всё это было на прошлой неделе. Нажми на глаголы, которые *забыли* поставить в прошлое.",
      "text": "Last week the tortoise visited the hare. The hare cook a cake. They talk and played all day. Then the tortoise walked home.",
      "ok": [
       9,
       13
      ],
      "notes": {
       "4": "*visited* — с -ed, всё верно.",
       "9": "Это было на прошлой неделе — нужно *cooked*.",
       "13": "Это было на прошлой неделе — нужно *talked*.",
       "15": "*played* — с -ed, всё верно.",
       "21": "*walked* — с -ed, всё верно."
      },
      "why": "Рассказываем про прошлую неделю — у каждого глагола *-ed*: visited, cooked, talked, played, walked."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Уже было — глагол с *-ed*. Без *-s* и без *was*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Lulu visited Granny yesterday.",
       "ok": true,
       "why": "Вчера — уже было, и у глагола есть *-ed*: visited. Всё верно.",
       "brief": "Вчера — *visited*."
      },
      {
       "s": "Last week we play in the park.",
       "ok": false,
       "why": "*Last week* — уже было, нужно *-ed*: we played.",
       "brief": "Нужно *played*."
      },
      {
       "s": "Larry was watched TV.",
       "ok": false,
       "why": "*was* здесь не нужно — просто *Larry watched TV.*",
       "brief": "Без was: *watched*."
      },
      {
       "s": "The tortoise walked to the river.",
       "ok": true,
       "why": "Это уже было, и у глагола есть *-ed*: walked. Всё верно.",
       "brief": "Уже было — *walked*."
      },
      {
       "s": "Grandpa painted a picture in 1975.",
       "ok": true,
       "why": "*in 1975* — уже было, *painted* с -ed. Всё верно.",
       "brief": "В 1975 году — *painted*."
      },
      {
       "s": "Yesterday Chuckles jumps on the bed.",
       "ok": false,
       "why": "*Yesterday* — уже было, нужно *-ed*, а не -s: Chuckles jumped.",
       "brief": "Нужно *jumped*."
      }
     ],
     "why": "Уже было — к глаголу прибавляем *-ed*, для всех одинаково. Без -s и без was.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We watched a cartoon last week.",
        "ok": true,
        "why": "На прошлой неделе — уже было, *watched* с -ed. Всё верно.",
        "brief": "Уже было — *watched*."
       },
       {
        "s": "Yesterday Larry jump on the bed.",
        "ok": false,
        "why": "*Yesterday* — уже было, нужно *-ed*: Larry jumped.",
        "brief": "Нужно *jumped*."
       },
       {
        "s": "Lulu was helped Mum.",
        "ok": false,
        "why": "*was* здесь не нужно — просто *Lulu helped Mum.*",
        "brief": "Без was: *helped*."
       },
       {
        "s": "The hare laughed at the tortoise.",
        "ok": true,
        "why": "Это уже было, и у глагола есть *-ed*: laughed. Всё верно.",
        "brief": "Уже было — *laughed*."
       },
       {
        "s": "Granny cleaned the house two days ago.",
        "ok": true,
        "why": "*two days ago* — уже было, *cleaned* с -ed. Всё верно.",
        "brief": "Два дня назад — *cleaned*."
       },
       {
        "s": "Last year they visits London.",
        "ok": false,
        "why": "*Last year* — уже было, нужно *-ed*, а не -s: they visited.",
        "brief": "Нужно *visited*."
       }
      ],
      "why": "Уже было — к глаголу прибавляем *-ed*, для всех одинаково. Без -s и без was."
     }
    }
   ]
  }
 ]
};
