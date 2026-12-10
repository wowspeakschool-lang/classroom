/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-may-i",
 "grade": 4,
 "group": "7-9",
 "module": "Module 3 · Tasty treats",
 "topic": "may/might",
 "title": "May I…?",
 "video": "7+/May I+dinner table situations.mp4",
 "memo": {
  "rule": "*May I…?* — «Можно мне…?» Так очень вежливо *просят разрешения* у взрослых: у мамы за столом, у учителя в классе.",
  "table": {
   "head": [
    "",
    "Как сказать"
   ],
   "rows": [
    [
     "*Просим*",
     "{p:May I} + действие?\n{p:May I} have some juice, please?\nМожно мне сока, пожалуйста?"
    ],
    [
     "{g:Да +}",
     "{g:Certainly.}\nКонечно.\n{g:Of course you may.}\nКонечно, можно."
    ],
    [
     "{r:Нет −}",
     "{r:Sorry, no.}\nИзвини, нет.\n{r:No, you may not.}\nНет, нельзя."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "May I to go out?",
    "good": "May I go out?",
    "why": "После *May I* — сразу действие, без to."
   },
   {
    "bad": "I may have some cake?",
    "good": "May I have some cake?",
    "why": "В вопросе *May* стоит первым."
   },
   {
    "bad": "Of course I may.",
    "good": "Of course you may.",
    "why": "Тебе сказали *May I…?* — отвечаешь *you may*."
   }
  ],
  "remember": "Спрашиваем: {p:May I}… Отвечаем: Of course {g:you may} / No, {r:you may not}. Действие после May I — простое: may I *play*, may I *have* (без to и без -s).",
  "examples": [
   {
    "en": "May I have some chocolate, please? — Certainly.",
    "ru": "Можно мне шоколада, пожалуйста? — Конечно."
   },
   {
    "en": "May I come in? — Of course you may.",
    "ru": "Можно войти? — Конечно, можно."
   },
   {
    "en": "May I watch TV? — Sorry, no.",
    "ru": "Можно мне посмотреть телевизор? — Извини, нет."
   },
   {
    "en": "May I go to the park? — No, you may not.",
    "ru": "Можно мне пойти в парк? — Нет, нельзя."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "За обедом",
   "say": "Выбери слова для каждого пропуска.",
   "hint": "Просим: *May I* + действие (без to, без -s)? Отвечаем: *Certainly.* / *Of course you may.* или *Sorry, no.*",
   "items": [
    {
     "names": [
      "Larry",
      "Mum"
     ],
     "scene": "Ларри обедает с мамой и очень вежливо просит разрешения.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, ___ have some pizza, please?",
       "opts": [
        {
         "t": "may I",
         "why": "Просим разрешения — вопрос начинается с *May*: may I have…?",
         "ok": true
        },
        {
         "t": "I may",
         "why": "В вопросе *may* стоит первым: *may I* have…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "___ Here you are.",
       "opts": [
        {
         "t": "Certainly.",
         "why": "«Конечно» — *Certainly.* Мама разрешает и даёт пиццу.",
         "ok": true
        },
        {
         "t": "Yes, I may.",
         "why": "Ларри спрашивал про себя — мама отвечает ему *you may*. Здесь подходит просто *Certainly.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "May I ___ some lemonade too?",
       "opts": [
        {
         "t": "have",
         "why": "После *May I* — сразу действие: may I *have*.",
         "ok": true
        },
        {
         "t": "to have",
         "why": "После *May I* слово to не ставим: may I *have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course you ___.",
       "opts": [
        {
         "t": "may",
         "why": "Ларри спросил *May I…?* — отвечаем тем же словом: Of course you *may*.",
         "ok": true
        },
        {
         "t": "do",
         "why": "Ларри спросил *May I…?*, значит отвечаем тем же словом: Of course you *may*."
        }
       ]
      },
      {
       "who": 0,
       "t": "May I go out and play with Chuckles?"
      },
      {
       "who": 1,
       "t": "___ It's late. It's time for bed!",
       "opts": [
        {
         "t": "Sorry, no.",
         "why": "Уже поздно, пора спать — мама не разрешает: *Sorry, no.*",
         "ok": true
        },
        {
         "t": "Certainly.",
         "why": "*Certainly* — «конечно, можно». Но мама говорит, что поздно и пора спать, — значит *Sorry, no.*"
        }
       ]
      }
     ],
     "why": "Просим: *May I* + действие? Да — *Certainly.* / *Of course you may.* Нет — *Sorry, no.* / *No, you may not.*",
     "retry": {
      "names": [
       "Lulu",
       "Teacher"
      ],
      "scene": "Лулу пришла на урок и вежливо обращается к учительнице.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning! ___ come in, please?",
        "opts": [
         {
          "t": "May I",
          "why": "Просим разрешения — вопрос начинается с *May*: May I come in?",
          "ok": true
         },
         {
          "t": "I may",
          "why": "В вопросе *May* стоит первым: *May I* come in?"
         }
        ]
       },
       {
        "who": 1,
        "t": "___ Sit down, please.",
        "opts": [
         {
          "t": "Of course you may.",
          "why": "Лулу спросила *May I…?* — учительница отвечает ей: Of course *you* may.",
          "ok": true
         },
         {
          "t": "Of course I may.",
          "why": "Спрашивала Лулу, значит отвечаем ей: Of course *you* may."
         }
        ]
       },
       {
        "who": 0,
        "t": "May I ___ the window? It's very hot.",
        "opts": [
         {
          "t": "open",
          "why": "После *May I* — действие в простой форме: may I *open*.",
          "ok": true
         },
         {
          "t": "opens",
          "why": "После *May I* действие без -s: may I *open*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Certainly."
       },
       {
        "who": 0,
        "t": "May I play with my toy car now?"
       },
       {
        "who": 1,
        "t": "___ We've got an English lesson!",
        "opts": [
         {
          "t": "Sorry, no.",
          "why": "Сейчас урок — учительница не разрешает: *Sorry, no.*",
          "ok": true
         },
         {
          "t": "Certainly.",
          "why": "*Certainly* — «конечно, можно». Но сейчас урок английского — значит *Sorry, no.*"
         }
        ]
       }
      ],
      "why": "Просим: *May I* + действие? Да — *Certainly.* / *Of course you may.* Нет — *Sorry, no.* / *No, you may not.*"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Найди ответ на каждую просьбу.",
   "hint": "Читай ответ до конца: вторая фраза подскажет, к какой просьбе он подходит.",
   "items": [
    {
     "pairs": [
      {
       "l": "May I come in?",
       "r": "Of course you may. Come in!",
       "why": "«Можно войти?» — «Конечно, можно. Входи!» *Of course you may* — да."
      },
      {
       "l": "May I watch TV?",
       "r": "Sorry, no. No TV today.",
       "why": "«Можно посмотреть телевизор?» — «Извини, нет. Сегодня без телевизора». *Sorry, no* — нет."
      },
      {
       "l": "May I have some juice, please?",
       "r": "Certainly. Here you are.",
       "why": "«Можно мне сока?» — «Конечно. Вот, держи». *Certainly* — да."
      },
      {
       "l": "May I go to the park?",
       "r": "No, you may not. It's raining.",
       "why": "«Можно в парк?» — «Нет, нельзя. Идёт дождь». *No, you may not* — нет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "May I open the window?",
        "r": "Certainly. It's very hot!",
        "why": "«Можно открыть окно?» — «Конечно. Очень жарко!» *Certainly* — да."
       },
       {
        "l": "May I have some cake?",
        "r": "Of course you may. Here you are.",
        "why": "«Можно мне торта?» — «Конечно, можно. Вот, держи». *Of course you may* — да."
       },
       {
        "l": "May I play outside?",
        "r": "No, you may not. It's dark.",
        "why": "«Можно поиграть на улице?» — «Нет, нельзя. Темно». *No, you may not* — нет."
       },
       {
        "l": "May I leave the classroom?",
        "r": "Sorry, no. Sit down, please.",
        "why": "«Можно выйти из класса?» — «Извини, нет. Садись, пожалуйста». *Sorry, no* — нет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери просьбу",
   "say": "Одно слово лишнее.",
   "hint": "Просьба начинается с *May I*, дальше сразу действие — без to.",
   "items": [
    {
     "ru": "Можно мне торта, пожалуйста?",
     "words": [
      "May",
      "I",
      "have",
      "some",
      "cake",
      "please"
     ],
     "extra": [
      "to"
     ],
     "answer": "May I have some cake, please?",
     "why": "Начинаем с *May I*, дальше действие: *have* some cake, please?",
     "wrong": [
      {
       "a": "I may have some cake please",
       "why": "Так получилось не вопрос. В просьбе *May* стоит первым: *May I* have…?"
      }
     ],
     "extraWhy": {
      "to": "После *May I* слово to не нужно: May I *have* some cake?"
     },
     "retry": {
      "ru": "Можно мне сока, пожалуйста?",
      "words": [
       "May",
       "I",
       "have",
       "some",
       "juice",
       "please"
      ],
      "extra": [
       "to"
      ],
      "answer": "May I have some juice, please?",
      "why": "Начинаем с *May I*, дальше действие: *have* some juice, please?",
      "wrong": [
       {
        "a": "I may have some juice please",
        "why": "Так получилось не вопрос. В просьбе *May* стоит первым: *May I* have…?"
       }
      ],
      "extraWhy": {
       "to": "После *May I* слово to не нужно: May I *have* some juice?"
      }
     }
    },
    {
     "ru": "Можно мне выйти из класса?",
     "words": [
      "May",
      "I",
      "leave",
      "the",
      "classroom"
     ],
     "extra": [
      "Do"
     ],
     "answer": "May I leave the classroom?",
     "why": "Начинаем с *May I*, дальше действие: *leave* the classroom?",
     "wrong": [
      {
       "a": "I may leave the classroom",
       "why": "Так получилось не вопрос. В просьбе *May* стоит первым: *May I* leave…?"
      }
     ],
     "extraWhy": {
      "Do": "*Do* здесь не нужно: просьба и так начинается с *May*."
     },
     "retry": {
      "ru": "Можно мне открыть окно?",
      "words": [
       "May",
       "I",
       "open",
       "the",
       "window"
      ],
      "extra": [
       "Do"
      ],
      "answer": "May I open the window?",
      "why": "Начинаем с *May I*, дальше действие: *open* the window?",
      "wrong": [
       {
        "a": "I may open the window",
        "why": "Так получилось не вопрос. В просьбе *May* стоит первым: *May I* open…?"
       }
      ],
      "extraWhy": {
       "Do": "*Do* здесь не нужно: просьба и так начинается с *May*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Что здесь лишнее?",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "«Да» — *Certainly*, *Of course you may*. «Нет» — *Sorry, no*, *No, you may not*. В просьбе после May I — действие без to.",
   "items": [
    {
     "q": "Мама *разрешает*. Какой ответ сюда не подходит?",
     "cards": [
      {
       "t": "Certainly.",
       "why": "*Certainly.* — «Конечно». Это «да», подходит."
      },
      {
       "t": "Of course you may.",
       "why": "*Of course you may.* — «Конечно, можно». Это «да», подходит."
      },
      {
       "t": "Yes, you may.",
       "why": "*Yes, you may.* — «Да, можно». Подходит."
      },
      {
       "t": "No, you may not.",
       "why": "*No, you may not.* — «Нет, нельзя». А мама разрешает — это лишнее.",
       "ok": true
      }
     ],
     "why": "«Да»: *Certainly.* / *Of course you may.* / *Yes, you may.* «Нет»: *Sorry, no.* / *No, you may not.*",
     "retry": {
      "q": "Учитель *не разрешает*. Какой ответ сюда не подходит?",
      "cards": [
       {
        "t": "Sorry, no.",
        "why": "*Sorry, no.* — «Извини, нет». Это «нет», подходит."
       },
       {
        "t": "No, you may not.",
        "why": "*No, you may not.* — «Нет, нельзя». Подходит."
       },
       {
        "t": "No, sorry.",
        "why": "*No, sorry.* — «Нет, извини». Подходит."
       },
       {
        "t": "Certainly.",
        "why": "*Certainly.* — «Конечно, можно». А учитель не разрешает — это лишнее.",
        "ok": true
       }
      ],
      "why": "«Да»: *Certainly.* / *Of course you may.* «Нет»: *Sorry, no.* / *No, you may not.*"
     }
    },
    {
     "q": "Какая просьба составлена *неправильно*?",
     "cards": [
      {
       "t": "May I come in?",
       "why": "May I + действие *come in* — всё верно."
      },
      {
       "t": "May I sit here?",
       "why": "May I + действие *sit* — всё верно."
      },
      {
       "t": "May I have some water?",
       "why": "May I + действие *have* — всё верно."
      },
      {
       "t": "May I to go out?",
       "why": "После *May I* слово to не ставим: May I *go* out?",
       "ok": true
      }
     ],
     "why": "После *May I* — сразу действие, без to и без -s.",
     "retry": {
      "q": "Какая просьба составлена *неправильно*?",
      "cards": [
       {
        "t": "May I play now?",
        "why": "May I + действие *play* — всё верно."
       },
       {
        "t": "May I open the door?",
        "why": "May I + действие *open* — всё верно."
       },
       {
        "t": "May I watch TV?",
        "why": "May I + действие *watch* — всё верно."
       },
       {
        "t": "May I plays outside?",
        "why": "После *May I* действие без -s: May I *play* outside?",
        "ok": true
       }
      ],
      "why": "После *May I* — сразу действие, без to и без -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждой строчке одна ошибка.",
   "hint": "После *May I* — действие без -s. На *May I…?* отвечаем: … *you may*.",
   "items": [
    {
     "s": "Mum, may I plays with Chuckles?",
     "bad": 3,
     "fix": [
      "play"
     ],
     "opts": [
      "play",
      "to play"
     ],
     "why": "После *may I* — действие без -s: may I *play*.",
     "wrong": [
      {
       "a": [
        "to play"
       ],
       "why": "После *may I* слово to не нужно: may I *play*."
      }
     ],
     "pick": {
      "1": "*may* — верно: просьба начинается с may.",
      "2": "*I* — верно: просим разрешения для себя."
     },
     "retry": {
      "s": "Mum, may I watches TV?",
      "bad": 3,
      "fix": [
       "watch"
      ],
      "opts": [
       "watch",
       "to watch"
      ],
      "why": "После *may I* — действие без -s: may I *watch*.",
      "wrong": [
       {
        "a": [
         "to watch"
        ],
        "why": "После *may I* слово to не нужно: may I *watch*."
       }
      ],
      "pick": {
       "1": "*may* — верно: просьба начинается с may.",
       "2": "*I* — верно: просим разрешения для себя."
      }
     }
    },
    {
     "s": "May I come in? — Of course I may.",
     "bad": 7,
     "fix": [
      "you"
     ],
     "opts": [
      "you",
      "he"
     ],
     "why": "Отвечаем тому, кто спросил: Of course *you* may.",
     "wrong": [
      {
       "a": [
        "he"
       ],
       "why": "*he* — «он». А отвечаем тому, кто спросил: Of course *you* may."
      }
     ],
     "pick": {
      "0": "*May* — верно: просьба начинается с May.",
      "8": "*may* — верно: отвечаем тем же словом."
     },
     "retry": {
      "s": "May I sit here? — Yes, I may.",
      "bad": 6,
      "fix": [
       "you"
      ],
      "opts": [
       "you",
       "she"
      ],
      "why": "Отвечаем тому, кто спросил: Yes, *you* may.",
      "wrong": [
       {
        "a": [
         "she"
        ],
        "why": "*she* — «она». А отвечаем тому, кто спросил: Yes, *you* may."
       }
      ],
      "pick": {
       "0": "*May* — верно: просьба начинается с May.",
       "7": "*may* — верно: отвечаем тем же словом."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Просьба: *May I* + действие (без to)? Ответ: Of course *you may* / No, *you may not*.",
   "items": [
    {
     "q": "Правильно ли составлено?",
     "rows": [
      {
       "s": "May I have some milk, please?",
       "ok": true,
       "why": "May I + действие *have* — вежливая просьба. Всё верно.",
       "brief": "*May I* + действие — верно."
      },
      {
       "s": "May I to go to the park?",
       "ok": false,
       "why": "После *May I* слово to не нужно: May I *go* to the park?",
       "brief": "Без to: May I *go*…"
      },
      {
       "s": "I may open the window?",
       "ok": false,
       "why": "В просьбе *May* стоит первым: *May I* open the window?",
       "brief": "Просьба начинается с *May*."
      },
      {
       "s": "May I come in? — Certainly.",
       "ok": true,
       "why": "*Certainly* — «конечно». Подходящий ответ.",
       "brief": "*Certainly* — «конечно»."
      },
      {
       "s": "May I sit here? — Yes, I may.",
       "ok": false,
       "why": "Отвечаем тому, кто спросил: Yes, *you* may.",
       "brief": "Отвечаем: *you may*."
      },
      {
       "s": "May I watch TV? — No, you may not.",
       "ok": true,
       "why": "*No, you may not* — «нет, нельзя». Всё верно.",
       "brief": "*No, you may not* — «нет»."
      }
     ],
     "why": "Просьба: *May I* + действие? Да — *Certainly* / *Of course you may*. Нет — *Sorry, no* / *No, you may not*.",
     "retry": {
      "q": "Правильно ли составлено?",
      "rows": [
       {
        "s": "May I have some chocolate?",
        "ok": true,
        "why": "May I + действие *have* — вежливая просьба. Всё верно.",
        "brief": "*May I* + действие — верно."
       },
       {
        "s": "May I to leave the classroom?",
        "ok": false,
        "why": "После *May I* слово to не нужно: May I *leave* the classroom?",
        "brief": "Без to: May I *leave*…"
       },
       {
        "s": "I may have some cake?",
        "ok": false,
        "why": "В просьбе *May* стоит первым: *May I* have some cake?",
        "brief": "Просьба начинается с *May*."
       },
       {
        "s": "May I open the door? — Of course you may.",
        "ok": true,
        "why": "*Of course you may* — «конечно, можно». Всё верно.",
        "brief": "*Of course you may* — «да»."
       },
       {
        "s": "May I go out? — Sorry, no.",
        "ok": true,
        "why": "*Sorry, no* — «извини, нет». Подходящий ответ.",
        "brief": "*Sorry, no* — «нет»."
       },
       {
        "s": "May I play? — Of course I may.",
        "ok": false,
        "why": "Отвечаем тому, кто спросил: Of course *you* may.",
        "brief": "Отвечаем: *you may*."
       }
      ],
      "why": "Просьба: *May I* + действие? Да — *Certainly* / *Of course you may*. Нет — *Sorry, no* / *No, you may not*."
     }
    }
   ]
  }
 ]
};
