/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-past-simple-regular",
 "grade": 3,
 "group": "7-9",
 "module": "Module 4 · Come in and play!",
 "topic": "Past Simple",
 "title": "Past Simple: played, worked",
 "video": "7+/Past Simple regular+a funny story.mp4",
 "memo": {
  "rule": "Рассказываем, что было *в прошлом* (вчера, давно)? Прибавляем к глаголу {o:-ed}. Для всех — I, he, they — одинаково.",
  "table": {
   "head": [
    "",
    "Что делали {p:вчера}"
   ],
   "rows": [
    [
     "*I*\nя",
     "I play{o:ed} football.\nЯ играл в футбол."
    ],
    [
     "*he, she, it*\nон, она, оно",
     "Lulu watch{o:ed} TV.\nЛулу смотрела телевизор."
    ],
    [
     "*we, you, they*\nмы, вы, они",
     "They help{o:ed} Mum.\nОни помогали маме."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки: это было в прошлом",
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
    "why": "Вчера — это прошлое: нужно *-ed*."
   },
   {
    "bad": "Lulu helpeds Mum.",
    "good": "Lulu helped Mum.",
    "why": "В прошлом *-s* не нужно — только *-ed*."
   }
  ],
  "remember": "Сейчас: I {b:play}, he {b:play}{o:s}. Вчера: I play{o:ed}, he play{o:ed} — для всех одинаково!",
  "examples": [
   {
    "en": "Yesterday Larry played with his toy soldiers.",
    "ru": "Вчера Ларри играл со своими солдатиками."
   },
   {
    "en": "Lulu visited her granny two days ago.",
    "ru": "Лулу навещала бабушку два дня назад."
   },
   {
    "en": "We watched a cartoon last week.",
    "ru": "На прошлой неделе мы смотрели мультфильм."
   },
   {
    "en": "Granny painted this picture in 1975.",
    "ru": "Бабушка нарисовала эту картину в 1975 году."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Когда это было?",
   "say": "Найди перевод для каждого предложения.",
   "hint": "Смотри на слова в конце: *yesterday*, *last …*, *… ago*, *in …*. Загляни в таблицу «Слова-подсказки».",
   "items": [
    {
     "pairs": [
      {
       "l": "Larry played football yesterday.",
       "r": "Ларри играл в футбол вчера.",
       "why": "*yesterday* — «вчера»."
      },
      {
       "l": "Larry played football last week.",
       "r": "Ларри играл в футбол на прошлой неделе.",
       "why": "*last week* — «на прошлой неделе»."
      },
      {
       "l": "Larry played football two days ago.",
       "r": "Ларри играл в футбол два дня назад.",
       "why": "*two days ago* — «два дня назад»."
      },
      {
       "l": "Larry played football last year.",
       "r": "Ларри играл в футбол в прошлом году.",
       "why": "*last year* — «в прошлом году»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Granny painted a picture yesterday.",
        "r": "Бабушка нарисовала картину вчера.",
        "why": "*yesterday* — «вчера»."
       },
       {
        "l": "Granny painted a picture last month.",
        "r": "Бабушка нарисовала картину в прошлом месяце.",
        "why": "*last month* — «в прошлом месяце»."
       },
       {
        "l": "Granny painted a picture three days ago.",
        "r": "Бабушка нарисовала картину три дня назад.",
        "why": "*three days ago* — «три дня назад»."
       },
       {
        "l": "Granny painted a picture in 1975.",
        "r": "Бабушка нарисовала картину в 1975 году.",
        "why": "*in 1975* — «в 1975 году»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Посмотри на конец глагола. Какое окончание говорит «это было в прошлом»?",
   "items": [
    {
     "cols": [
      "Сейчас, обычно",
      "{p:В прошлом}"
     ],
     "why": "В прошлом у глагола окончание *-ed*: played, watched, helped. Без *-ed* — это «сейчас, обычно».",
     "cards": [
      {
       "t": "Lulu plays",
       "c": 0,
       "why": "*plays* — без *-ed*: Лулу играет (обычно)."
      },
      {
       "t": "Lulu played",
       "c": 1,
       "why": "*played* — есть *-ed*: Лулу играла (в прошлом)."
      },
      {
       "t": "I watch",
       "c": 0,
       "why": "*watch* — без *-ed*: я смотрю (обычно)."
      },
      {
       "t": "I watched",
       "c": 1,
       "why": "*watched* — есть *-ed*: я смотрел (в прошлом)."
      },
      {
       "t": "they help",
       "c": 0,
       "why": "*help* — без *-ed*: они помогают (обычно)."
      },
      {
       "t": "they helped",
       "c": 1,
       "why": "*helped* — есть *-ed*: они помогали (в прошлом)."
      }
     ],
     "retry": {
      "cols": [
       "Сейчас, обычно",
       "{p:В прошлом}"
      ],
      "why": "В прошлом у глагола окончание *-ed*: cleaned, walked, painted. Без *-ed* — это «сейчас, обычно».",
      "cards": [
       {
        "t": "he cleans",
        "c": 0,
        "why": "*cleans* — без *-ed*: он убирает (обычно)."
       },
       {
        "t": "he cleaned",
        "c": 1,
        "why": "*cleaned* — есть *-ed*: он убирал (в прошлом)."
       },
       {
        "t": "we walk",
        "c": 0,
        "why": "*walk* — без *-ed*: мы гуляем (обычно)."
       },
       {
        "t": "we walked",
        "c": 1,
        "why": "*walked* — есть *-ed*: мы гуляли (в прошлом)."
       },
       {
        "t": "I paint",
        "c": 0,
        "why": "*paint* — без *-ed*: я рисую (обычно)."
       },
       {
        "t": "I painted",
        "c": 1,
        "why": "*painted* — есть *-ed*: я рисовал (в прошлом)."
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
   "hint": "Ищи слова-подсказки: *yesterday*, *ago*, *last week*. Это было в прошлом — какое окончание нужно глаголу?",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу и Ларри рассказывают друг другу, что было вчера и раньше.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Larry! Were you at home yesterday?"
      },
      {
       "who": 1,
       "t": "Yes, I was. I ___ with my toy soldiers.",
       "opts": [
        {
         "t": "played",
         "ok": true,
         "why": "Это было вчера — прошлое: play + *-ed* = *played*."
        },
        {
         "t": "play",
         "why": "*play* — так говорят про «сейчас, обычно». А Ларри рассказывает про вчера — нужно *played*."
        },
        {
         "t": "plays",
         "why": "*plays* — это «сейчас, обычно», и с *I* окончание *-s* не ставят. Вчера — *played*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Chuckles?"
      },
      {
       "who": 1,
       "t": "He ___ TV with Nanny Shine.",
       "opts": [
        {
         "t": "watched",
         "ok": true,
         "why": "Тоже вчера — прошлое: watch + *-ed* = *watched*."
        },
        {
         "t": "watches",
         "why": "*watches* — «смотрит обычно». А это было вчера — нужно *watched*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I ___ my granny two days ago!",
       "opts": [
        {
         "t": "visited",
         "ok": true,
         "why": "*two days ago* — «два дня назад», прошлое: visit + *-ed* = *visited*."
        },
        {
         "t": "visit",
         "why": "*two days ago* — это прошлое, а *visit* без *-ed* — «сейчас, обычно». Нужно *visited*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And last week we ___ Mum in the garden.",
       "opts": [
        {
         "t": "helped",
         "ok": true,
         "why": "*last week* — «на прошлой неделе», прошлое: help + *-ed* = *helped*."
        },
        {
         "t": "help",
         "why": "*last week* — это прошлое. Без *-ed* не получится: нужно *helped*."
        }
       ]
      }
     ],
     "why": "Про прошлое (yesterday, two days ago, last week) — глагол с *-ed*: played, watched, visited, helped.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Лулу рассказывает Нэнни Шайн про прошлую неделю.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, you look happy!"
       },
       {
        "who": 1,
        "t": "Yes! Last week I ___ my granny.",
        "opts": [
         {
          "t": "visited",
          "ok": true,
          "why": "*last week* — прошлое: visit + *-ed* = *visited*."
         },
         {
          "t": "visit",
          "why": "*visit* — «навещаю сейчас, обычно». А это было на прошлой неделе — нужно *visited*."
         },
         {
          "t": "visits",
          "why": "*visits* — «навещает обычно», и с *I* *-s* не ставят. Прошлое — *visited*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How nice!"
       },
       {
        "who": 1,
        "t": "We ___ a big picture.",
        "opts": [
         {
          "t": "painted",
          "ok": true,
          "why": "Это было тогда же, на прошлой неделе: paint + *-ed* = *painted*."
         },
         {
          "t": "paint",
          "why": "*paint* — «рисуем сейчас, обычно». А Лулу рассказывает о прошлом — *painted*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Larry?"
       },
       {
        "who": 1,
        "t": "He ___ football with his friends.",
        "opts": [
         {
          "t": "played",
          "ok": true,
          "why": "Прошлое: play + *-ed* = *played*."
         },
         {
          "t": "plays",
          "why": "*plays* — «играет обычно». Лулу рассказывает про прошлую неделю — *played*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great!"
       },
       {
        "who": 1,
        "t": "And two days ago we ___ in the park with Chuckles.",
        "opts": [
         {
          "t": "walked",
          "ok": true,
          "why": "*two days ago* — прошлое: walk + *-ed* = *walked*."
         },
         {
          "t": "walk",
          "why": "*two days ago* — «два дня назад», это прошлое. Нужно *walked*."
         }
        ]
       }
      ],
      "why": "Про прошлое (last week, two days ago) — глагол с *-ed*: visited, painted, played, walked."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Про прошлое у глагола одно окончание — *-ed*. Других окончаний к нему не добавляем.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Yesterday I played with my doll.",
       "ok": true,
       "why": "*Yesterday* — прошлое, *played* с *-ed*. Всё верно.",
       "brief": "yesterday → played."
      },
      {
       "s": "Last week Larry clean his room.",
       "ok": false,
       "why": "*Last week* — прошлое, а у *clean* нет *-ed*. Правильно: Larry *cleaned* his room.",
       "brief": "Нужно cleaned."
      },
      {
       "s": "Two days ago we visited Granny.",
       "ok": true,
       "why": "*Two days ago* — прошлое, *visited* с *-ed*. Всё верно.",
       "brief": "ago → visited."
      },
      {
       "s": "Lulu helpeds Nanny Shine.",
       "ok": false,
       "why": "В прошлом *-s* не добавляют, только *-ed*. Правильно: Lulu *helped* Nanny Shine.",
       "brief": "Нужно helped, без -s."
      },
      {
       "s": "We painted a picture yesterday.",
       "ok": true,
       "why": "*yesterday* — прошлое, *painted* с *-ed*. Всё верно.",
       "brief": "yesterday → painted."
      }
     ],
     "why": "Про прошлое — глагол + *-ed*, для всех одинаково: I played, Larry cleaned, Lulu helped.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Yesterday Larry walked to school.",
        "ok": true,
        "why": "*Yesterday* — прошлое, *walked* с *-ed*. Всё верно.",
        "brief": "yesterday → walked."
       },
       {
        "s": "Two days ago I play football.",
        "ok": false,
        "why": "*Two days ago* — прошлое, а у *play* нет *-ed*. Правильно: I *played* football.",
        "brief": "Нужно played."
       },
       {
        "s": "Nanny Shine cooked dinner yesterday.",
        "ok": true,
        "why": "*yesterday* — прошлое, *cooked* с *-ed*. Всё верно.",
        "brief": "yesterday → cooked."
       },
       {
        "s": "We watcheds TV yesterday.",
        "ok": false,
        "why": "В прошлом *-s* не добавляют, только *-ed*. Правильно: We *watched* TV.",
        "brief": "Нужно watched, без -s."
       },
       {
        "s": "Last year Lulu visited London.",
        "ok": true,
        "why": "*Last year* — прошлое, *visited* с *-ed*. Всё верно.",
        "brief": "last year → visited."
       }
      ],
      "why": "Про прошлое — глагол + *-ed*, для всех одинаково: I played, we watched, Lulu visited."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди прошлое",
   "hint": "Глагол про прошлое кончается на *-ed*. Слова-подсказки вроде *yesterday* — не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые рассказывают о прошлом.",
     "text": "Lulu likes cartoons. Yesterday she watched a cartoon with Larry. They laughed and jumped! Every day they play with Chuckles.",
     "ok": [
      5,
      11,
      13
     ],
     "notes": {
      "1": "*likes* — «любит» вообще, всегда. Это не прошлое: нет *-ed*.",
      "3": "*Yesterday* — подсказка «вчера», но это не глагол.",
      "5": "*watched* — смотрела (вчера): есть *-ed*.",
      "11": "*laughed* — смеялись: есть *-ed*.",
      "13": "*jumped* — прыгали: есть *-ed*.",
      "17": "*play* — «каждый день» (every day). Это не прошлое: нет *-ed*."
     },
     "why": "О прошлом рассказывают глаголы с *-ed*: watched, laughed, jumped. *likes* и *play* — про «всегда, каждый день».",
     "retry": {
      "task": "Нажми на все глаголы, которые рассказывают о прошлом.",
      "text": "Larry likes football. Last week he played football with his dad. They walked to the park and kicked the ball. Now Larry wants a new ball.",
      "ok": [
       6,
       12,
       17
      ],
      "notes": {
       "1": "*likes* — «любит» вообще, всегда. Это не прошлое: нет *-ed*.",
       "3": "*Last* — часть подсказки «на прошлой неделе», но это не глагол.",
       "6": "*played* — играл (на прошлой неделе): есть *-ed*.",
       "12": "*walked* — шли: есть *-ed*.",
       "17": "*kicked* — пинали: есть *-ed*.",
       "22": "*wants* — «хочет» сейчас (Now). Это не прошлое: нет *-ed*."
      },
      "why": "О прошлом рассказывают глаголы с *-ed*: played, walked, kicked. *likes* и *wants* — про «всегда, сейчас»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Это было в прошлом. Выбери глагол с нужным окончанием.",
   "items": [
    {
     "ru": "Вчера Лулу помогала Нэнни Шайн.",
     "words": [
      "yesterday",
      "Lulu",
      "helped",
      "Nanny Shine"
     ],
     "extra": [
      "helps"
     ],
     "answer": "Yesterday Lulu helped Nanny Shine.",
     "alt": [
      "Lulu helped Nanny Shine yesterday."
     ],
     "why": "Вчера — прошлое: *helped*.",
     "extraWhy": {
      "helps": "*helps* — «помогает обычно». А это было вчера — *helped*."
     },
     "retry": {
      "ru": "На прошлой неделе мы гуляли в парке.",
      "words": [
       "last",
       "week",
       "we",
       "walked",
       "in",
       "the",
       "park"
      ],
      "extra": [
       "walk"
      ],
      "answer": "Last week we walked in the park.",
      "alt": [
       "We walked in the park last week."
      ],
      "why": "На прошлой неделе — прошлое: *walked*.",
      "extraWhy": {
       "walk": "*walk* — «гуляем обычно». А это было на прошлой неделе — *walked*."
      }
     }
    },
    {
     "ru": "Ларри играл с Чаклзом два дня назад.",
     "words": [
      "Larry",
      "played",
      "with",
      "Chuckles",
      "two",
      "days",
      "ago"
     ],
     "extra": [
      "plays"
     ],
     "answer": "Larry played with Chuckles two days ago.",
     "alt": [
      "Two days ago Larry played with Chuckles."
     ],
     "why": "Два дня назад — прошлое: *played*. *ago* стоит после *two days*.",
     "extraWhy": {
      "plays": "*plays* — «играет обычно». А это было два дня назад — *played*."
     },
     "wrong": [
      {
       "a": "Larry played with Chuckles ago two days",
       "why": "*ago* («назад») ставим в конце: *two days ago*."
      }
     ],
     "retry": {
      "ru": "Вчера они смотрели мультфильм.",
      "words": [
       "yesterday",
       "they",
       "watched",
       "a",
       "cartoon"
      ],
      "extra": [
       "watch"
      ],
      "answer": "Yesterday they watched a cartoon.",
      "alt": [
       "They watched a cartoon yesterday."
      ],
      "why": "Вчера — прошлое: *watched*.",
      "extraWhy": {
       "watch": "*watch* — «смотрят обычно». А это было вчера — *watched*."
      }
     }
    }
   ]
  }
 ]
};
