/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-imperative",
 "grade": 5,
 "group": "10+",
 "module": "Module 1 · School days",
 "topic": "Imperative",
 "title": "Stand up! Don't run!",
 "video": "10+/10+/Road safety + imperatives/03.04 Webinar_10-12_Road safety + imperatives.mp4",
 "memo": {
  "rule": "Когда мы просим или велим что-то сделать, берём глагол *как в словаре* — без to и без you. Запрещаем — ставим впереди *Don't*.",
  "table": {
   "head": [
    "Делай!",
    "Не делай!"
   ],
   "rows": [
    [
     "{b:Stand} up!\nВстаньте!",
     "{r:Don't} {b:stand} up!\nНе вставайте!"
    ],
    [
     "{b:Open} your books.\nОткройте учебники.",
     "{r:Don't} {b:open} the window!\nНе открывай окно!"
    ],
    [
     "{b:Listen} to the teacher.\nСлушай учителя.",
     "{r:Don't} {b:talk} in class!\nНе разговаривай на уроке!"
    ],
    [
     "{b:Be} quiet!\nТише!",
     "{r:Don't} {b:be} late!\nНе опаздывай!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Don't to run!",
    "good": "Don't run!",
    "why": "После Don't — глагол *без to*."
   },
   {
    "bad": "Not talk in class!",
    "good": "Don't talk in class!",
    "why": "Запрет начинается с *Don't*, одного not мало."
   },
   {
    "bad": "Opens your books.",
    "good": "Open your books.",
    "why": "У глагола *нет окончания -s*."
   }
  ],
  "remember": "Команда = {b:глагол}. Запрет = {r:Don't} + {b:глагол}. Глагол всегда как в словаре.",
  "note": "*Don't* — краткая форма от *Do not*: Do not come in! Так пишут на табличках и в правилах. Команда одна и та же, говорим ли мы одному человеку или всему классу.",
  "examples": [
   {
    "en": "Open your books, everyone.",
    "ru": "Откройте учебники, все."
   },
   {
    "en": "Look at the board.",
    "ru": "Посмотрите на доску."
   },
   {
    "en": "Don't come in!",
    "ru": "Не входите!"
   },
   {
    "en": "Don't run in the corridor!",
    "ru": "Не бегай в коридоре!"
   },
   {
    "en": "Don't be late for school!",
    "ru": "Не опаздывай в школу!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери команду",
   "hint": "Команда — глагол как в словаре: без to, без -s. Запрет — *Don't* + глагол.",
   "items": [
    {
     "q": "Mrs Brown: «Good morning, class! ___ your books.»",
     "opts": [
      {
       "t": "Open",
       "ok": true,
       "why": "Команда — это глагол как в словаре: *Open your books.*"
      },
      {
       "t": "Opens",
       "why": "В команде у глагола нет окончания -s. Правильно: *Open your books.*"
      },
      {
       "t": "To open",
       "why": "В команде нет to — сразу глагол: *Open your books.*"
      },
      {
       "t": "Don't open",
       "why": "Учительница начинает урок и просит открыть учебники, а не запрещает. Правильно: *Open your books.*"
      }
     ],
     "retry": {
      "q": "Mrs Brown: «Sam, ___ at the board, please.»",
      "opts": [
       {
        "t": "look",
        "ok": true,
        "why": "Команда — глагол как в словаре: *look at the board.*"
       },
       {
        "t": "looks",
        "why": "В команде у глагола нет окончания -s. Правильно: *look at the board.*"
       },
       {
        "t": "to look",
        "why": "В команде нет to — сразу глагол: *look at the board.*"
       },
       {
        "t": "you look",
        "why": "В команде слово you не говорим, начинаем сразу с глагола: *look at the board.*"
       }
      ]
     }
    },
    {
     "q": "A school rule: «___ in the corridors!»",
     "opts": [
      {
       "t": "Don't run",
       "ok": true,
       "why": "Запрет — *Don't* + глагол: *Don't run!*"
      },
      {
       "t": "Not run",
       "why": "Одного not мало, запрет начинается с *Don't*: *Don't run!*"
      },
      {
       "t": "Doesn't run",
       "why": "В запрете всегда *Don't*, doesn't здесь не бывает: *Don't run!*"
      },
      {
       "t": "Don't runs",
       "why": "После Don't у глагола нет -s: *Don't run!*"
      }
     ],
     "retry": {
      "q": "A sign on the classroom door: «___ in! We are writing a test.»",
      "opts": [
       {
        "t": "Don't come",
        "ok": true,
        "why": "Запрет — *Don't* + глагол: *Don't come in!*"
       },
       {
        "t": "Not come",
        "why": "Одного not мало, запрет начинается с *Don't*: *Don't come in!*"
       },
       {
        "t": "Doesn't come",
        "why": "В запрете всегда *Don't*, doesn't здесь не бывает: *Don't come in!*"
       },
       {
        "t": "Don't to come",
        "why": "После Don't — глагол без to: *Don't come in!*"
       }
      ]
     }
    },
    {
     "q": "Mum: «It's eight o'clock! ___ late for school!»",
     "opts": [
      {
       "t": "Don't be",
       "ok": true,
       "why": "«Не опаздывай» — *Don't be late!* Глагол be тоже стоит как в словаре."
      },
      {
       "t": "Don't",
       "why": "Без глагола нельзя: после Don't нужен *be* — *Don't be late!*"
      },
      {
       "t": "Not be",
       "why": "Запрет начинается с *Don't*: *Don't be late!*"
      },
      {
       "t": "Don't are",
       "why": "В команде глагол как в словаре — *be*, а не are: *Don't be late!*"
      }
     ],
     "retry": {
      "q": "Mrs Brown: «Ben, Lucy, ___ quiet! The test starts now.»",
      "opts": [
       {
        "t": "be",
        "ok": true,
        "why": "«Тише!» — *Be quiet!* Глагол be — как в словаре."
       },
       {
        "t": "are",
        "why": "В команде глагол как в словаре — *be*, а не are: *be quiet!*"
       },
       {
        "t": "is",
        "why": "В команде глагол как в словаре — *be*, а не is: *be quiet!*"
       },
       {
        "t": "to be",
        "why": "В команде нет to: *be quiet!*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини команду с переводом",
   "hint": "Смотри, есть ли в начале *Don't*: с ним — «не делай», без него — «делай».",
   "items": [
    {
     "pairs": [
      {
       "l": "Встаньте!",
       "r": "Stand up!",
       "why": "Команда — глагол без Don't: *Stand up!*"
      },
      {
       "l": "Не вставайте!",
       "r": "Don't stand up!",
       "why": "Запрет — *Don't* + глагол."
      },
      {
       "l": "Откройте окно.",
       "r": "Open the window.",
       "why": "Команда — глагол без Don't: *Open the window.*"
      },
      {
       "l": "Не открывайте окно!",
       "r": "Don't open the window!",
       "why": "Запрет — *Don't* + глагол."
      },
      {
       "l": "Посмотрите на доску.",
       "r": "Look at the board.",
       "why": "Команда — глагол без Don't: *Look at the board.*"
      },
      {
       "l": "Не разговаривайте!",
       "r": "Don't talk!",
       "why": "Запрет — *Don't* + глагол."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Сядьте.",
        "r": "Sit down.",
        "why": "Команда — глагол без Don't: *Sit down.*"
       },
       {
        "l": "Не садитесь!",
        "r": "Don't sit down!",
        "why": "Запрет — *Don't* + глагол."
       },
       {
        "l": "Закрой дверь.",
        "r": "Close the door.",
        "why": "Команда — глагол без Don't: *Close the door.*"
       },
       {
        "l": "Не закрывай дверь!",
        "r": "Don't close the door!",
        "why": "Запрет — *Don't* + глагол."
       },
       {
        "l": "Слушайте учителя.",
        "r": "Listen to the teacher.",
        "why": "Команда — глагол без Don't: *Listen to the teacher.*"
       },
       {
        "l": "Не бегайте!",
        "r": "Don't run!",
        "why": "Запрет — *Don't* + глагол."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши команду",
   "hint": "Глагол — как в словаре, без to и -s. «Не …» — *Don't* + глагол.",
   "items": [
    {
     "q": "Kate, ___ my pencil case! (не трогай)",
     "answers": [
      "don't touch",
      "do not touch"
     ],
     "why": "«Не трогай» — запрет: *Don't touch* my pencil case!",
     "wrong": [
      {
       "a": [
        "not touch"
       ],
       "why": "Одного not мало, запрет начинается с *Don't*: *don't touch*."
      },
      {
       "a": [
        "doesn't touch"
       ],
       "why": "В запрете всегда *Don't*, doesn't здесь не бывает: *don't touch*."
      },
      {
       "a": [
        "don't touches"
       ],
       "why": "После Don't у глагола нет -s: *don't touch*."
      },
      {
       "a": [
        "don't to touch"
       ],
       "why": "После Don't — глагол без to: *don't touch*."
      },
      {
       "a": [
        "touch"
       ],
       "why": "Это «трогай», а нужно «не трогай»: *don't touch*."
      }
     ],
     "other": "«Не трогай» — это запрет: Don't + глагол touch.",
     "retry": {
      "q": "Sam, ___ on the desk! (не пиши)",
      "answers": [
       "don't write",
       "do not write"
      ],
      "why": "«Не пиши» — запрет: *Don't write* on the desk!",
      "wrong": [
       {
        "a": [
         "not write"
        ],
        "why": "Одного not мало, запрет начинается с *Don't*: *don't write*."
       },
       {
        "a": [
         "doesn't write"
        ],
        "why": "В запрете всегда *Don't*, doesn't здесь не бывает: *don't write*."
       },
       {
        "a": [
         "don't writes"
        ],
        "why": "После Don't у глагола нет -s: *don't write*."
       },
       {
        "a": [
         "don't to write"
        ],
        "why": "После Don't — глагол без to: *don't write*."
       },
       {
        "a": [
         "write"
        ],
        "why": "Это «пиши», а нужно «не пиши»: *don't write*."
       }
      ],
      "other": "«Не пиши» — это запрет: Don't + глагол write."
     }
    },
    {
     "q": "Ben, ___ the door, please. It's cold. (закрой)",
     "answers": [
      "close",
      "shut"
     ],
     "why": "«Закрой» — команда, глагол как в словаре: *Close the door.*",
     "wrong": [
      {
       "a": [
        "closes"
       ],
       "why": "В команде у глагола нет -s: *close*."
      },
      {
       "a": [
        "to close"
       ],
       "why": "В команде нет to: *close*."
      },
      {
       "a": [
        "you close"
       ],
       "why": "В команде you не говорим, сразу глагол: *close*."
      },
      {
       "a": [
        "don't close"
       ],
       "why": "Это «не закрывай», а нужно «закрой»: *close*."
      }
     ],
     "other": "Нужна команда «закрой» — один глагол close.",
     "retry": {
      "q": "Lucy, ___ your name on the test. (напиши)",
      "answers": [
       "write"
      ],
      "why": "«Напиши» — команда, глагол как в словаре: *Write your name.*",
      "wrong": [
       {
        "a": [
         "writes"
        ],
        "why": "В команде у глагола нет -s: *write*."
       },
       {
        "a": [
         "to write"
        ],
        "why": "В команде нет to: *write*."
       },
       {
        "a": [
         "you write"
        ],
        "why": "В команде you не говорим, сразу глагол: *write*."
       },
       {
        "a": [
         "don't write"
        ],
        "why": "Это «не пиши», а нужно «напиши»: *write*."
       }
      ],
      "other": "Нужна команда «напиши» — один глагол write."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первый день в школе",
   "hint": "Просим сделать — глагол как в словаре. Просим не делать — *Don't* + глагол.",
   "items": [
    {
     "names": [
      "Mrs Brown",
      "Sam"
     ],
     "scene": "Сэм впервые пришёл в 5 класс. Учительница миссис Браун встречает его у двери.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! You're Sam, right? ___ in!",
       "opts": [
        {
         "t": "Come",
         "ok": true,
         "why": "Приглашаем войти — команда *Come in!*"
        },
        {
         "t": "Comes",
         "why": "В команде у глагола нет -s: *Come in!*"
        },
        {
         "t": "Don't come",
         "why": "Учительница рада Сэму и зовёт его войти, а не запрещает: *Come in!*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you. Where can I sit?"
      },
      {
       "who": 0,
       "t": "___ next to Ben, by the window.",
       "opts": [
        {
         "t": "Sit",
         "ok": true,
         "why": "Команда — глагол как в словаре: *Sit next to Ben.*"
        },
        {
         "t": "To sit",
         "why": "В команде нет to: *Sit next to Ben.*"
        },
        {
         "t": "You sitting",
         "why": "В команде you не говорим, а глагол стоит как в словаре: *Sit next to Ben.*"
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Can I open the window? It's hot."
      },
      {
       "who": 0,
       "t": "No, ___ it, please. It's very windy today.",
       "opts": [
        {
         "t": "don't open",
         "ok": true,
         "why": "«Не открывай» — *Don't* + глагол: *don't open it.*"
        },
        {
         "t": "not open",
         "why": "Одного not мало, запрет начинается с *Don't*: *don't open it.*"
        },
        {
         "t": "open",
         "why": "Учительница говорит «нет» — значит, это запрет: *don't open it.*"
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, Mrs Brown."
      },
      {
       "who": 0,
       "t": "And ___ late tomorrow! Lessons start at half past eight.",
       "opts": [
        {
         "t": "don't be",
         "ok": true,
         "why": "«Не опаздывай» — *Don't be late!*"
        },
        {
         "t": "don't",
         "why": "После Don't нужен глагол *be*: *don't be late!*"
        },
        {
         "t": "not be",
         "why": "Запрет начинается с *Don't*: *don't be late!*"
        }
       ]
      }
     ],
     "why": "Команда — глагол как в словаре (Come in! Sit…). Запрет — Don't + глагол (Don't open… Don't be late!).",
     "retry": {
      "names": [
       "Mr Smith",
       "Kate"
      ],
      "scene": "Кейт пришла на первый урок рисования. Учитель — мистер Смит.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning, Kate! ___ your bag here.",
        "opts": [
         {
          "t": "Put",
          "ok": true,
          "why": "Команда — глагол как в словаре: *Put your bag here.*"
         },
         {
          "t": "Puts",
          "why": "В команде у глагола нет -s: *Put your bag here.*"
         },
         {
          "t": "Don't put",
          "why": "Учитель показывает, куда поставить сумку, а не запрещает: *Put your bag here.*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Thank you. What do we do today?"
       },
       {
        "who": 0,
        "t": "You can paint flowers today. ___ your brush and paints.",
        "opts": [
         {
          "t": "Take",
          "ok": true,
          "why": "Команда — глагол как в словаре: *Take your brush.*"
         },
         {
          "t": "To take",
          "why": "В команде нет to: *Take your brush.*"
         },
         {
          "t": "You taking",
          "why": "В команде you не говорим, а глагол стоит как в словаре: *Take your brush.*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Can I paint on the desk?"
       },
       {
        "who": 0,
        "t": "No, ___ on the desk! Paint on the paper.",
        "opts": [
         {
          "t": "don't paint",
          "ok": true,
          "why": "«Не рисуй» — *Don't* + глагол: *don't paint on the desk!*"
         },
         {
          "t": "not paint",
          "why": "Одного not мало, запрет начинается с *Don't*: *don't paint.*"
         },
         {
          "t": "paint",
          "why": "Учитель говорит «нет» — значит, это запрет: *don't paint on the desk!*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry, Mr Smith."
       },
       {
        "who": 0,
        "t": "That's OK. And ___ sad, Kate! Your picture is very nice.",
        "opts": [
         {
          "t": "don't be",
          "ok": true,
          "why": "«Не грусти» — *Don't be sad!*"
         },
         {
          "t": "don't",
          "why": "После Don't нужен глагол *be*: *don't be sad!*"
         },
         {
          "t": "not be",
          "why": "Запрет начинается с *Don't*: *don't be sad!*"
         }
        ]
       }
      ],
      "why": "Команда — глагол как в словаре (Put… Take…). Запрет — Don't + глагол (Don't paint… Don't be sad!)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правила класса",
   "hint": "Подумай, хорошо так делать на уроке или нет. Хорошо — просто глагол, плохо — *Don't* + глагол.",
   "items": [
    {
     "cols": [
      "Делай!",
      "Не делай! (Don't)"
     ],
     "why": "Хорошие дела — просто команда; плохие — Don't + глагол.",
     "cards": [
      {
       "t": "… listen to the teacher.",
       "c": 0,
       "why": "Это хорошо: *Listen to the teacher.*"
      },
      {
       "t": "… put up your hand.",
       "c": 0,
       "why": "Это хорошо: *Put up your hand.*"
      },
      {
       "t": "… do your homework.",
       "c": 0,
       "why": "Это хорошо: *Do your homework.*"
      },
      {
       "t": "… eat in class.",
       "c": 1,
       "why": "Есть на уроке нельзя: *Don't eat in class.*"
      },
      {
       "t": "… run in the corridor.",
       "c": 1,
       "why": "Бегать в коридоре нельзя: *Don't run in the corridor.*"
      },
      {
       "t": "… be late.",
       "c": 1,
       "why": "Опаздывать нельзя: *Don't be late.*"
      }
     ],
     "retry": {
      "cols": [
       "Делай!",
       "Не делай! (Don't)"
      ],
      "why": "Хорошие дела — просто команда; плохие — Don't + глагол.",
      "cards": [
       {
        "t": "… come to school on time.",
        "c": 0,
        "why": "Это хорошо: *Come to school on time.*"
       },
       {
        "t": "… bring your books.",
        "c": 0,
        "why": "Это хорошо: *Bring your books.*"
       },
       {
        "t": "… help your classmates.",
        "c": 0,
        "why": "Это хорошо: *Help your classmates.*"
       },
       {
        "t": "… shout in class.",
        "c": 1,
        "why": "Кричать на уроке нельзя: *Don't shout in class.*"
       },
       {
        "t": "… write on the desks.",
        "c": 1,
        "why": "Писать на партах нельзя: *Don't write on the desks.*"
       },
       {
        "t": "… talk during the test.",
        "c": 1,
        "why": "Разговаривать на контрольной нельзя: *Don't talk during the test.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди команды",
   "hint": "Команда начинается с глагола (или с Don't + глагол). Во фразах с is никто ничего не велит.",
   "items": [
    {
     "task": "Нажми на глагол в каждой команде или запрете. Не нажимай на Don't — только на сам глагол.",
     "text": "This is our classroom. Come in! Sit down at your desk. The board is new. Don't touch it!",
     "ok": [
      4,
      6,
      16
     ],
     "notes": {
      "1": "*is* — здесь просто рассказ («Это наш класс»), а не команда.",
      "13": "*is* — просто рассказ («Доска новая»), а не команда.",
      "15": "*Don't* — только начало запрета. Глагол здесь *touch*."
     },
     "why": "Команды: Come in! Sit down… Don't touch it! В остальных предложениях просто рассказывают.",
     "retry": {
      "task": "Нажми на глагол в каждой команде или запрете. Не нажимай на Don't — только на сам глагол.",
      "text": "Ben is in Class 5. Stand up, Ben! Our teacher is Mrs Brown. Don't talk now. Open your books.",
      "ok": [
       5,
       14,
       16
      ],
      "notes": {
       "1": "*is* — просто рассказ («Бен в 5 классе»), а не команда.",
       "10": "*is* — просто рассказ («Наша учительница — миссис Браун»), а не команда.",
       "13": "*Don't* — только начало запрета. Глагол здесь *talk*."
      },
      "why": "Команды: Stand up! Don't talk now. Open your books. В остальных предложениях просто рассказывают."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери команду",
   "hint": "Команда начинается с глагола. Запрет — с *Don't*, потом глагол.",
   "items": [
    {
     "ru": "Не бегайте в коридоре!",
     "words": [
      "don't",
      "run",
      "in",
      "the",
      "corridor"
     ],
     "extra": [
      "to"
     ],
     "answer": "Don't run in the corridor!",
     "why": "Запрет: *Don't* + глагол + где.",
     "wrong": [
      {
       "a": "run don't in the corridor",
       "why": "*Don't* стоит в самом начале, перед глаголом: *Don't run…*"
      }
     ],
     "extraWhy": {
      "to": "После Don't — глагол без to: *Don't run…*"
     },
     "retry": {
      "ru": "Не ешьте в классе!",
      "words": [
       "don't",
       "eat",
       "in",
       "the",
       "classroom"
      ],
      "extra": [
       "to"
      ],
      "answer": "Don't eat in the classroom!",
      "why": "Запрет: *Don't* + глагол + где.",
      "wrong": [
       {
        "a": "eat don't in the classroom",
        "why": "*Don't* стоит в самом начале, перед глаголом: *Don't eat…*"
       }
      ],
      "extraWhy": {
       "to": "После Don't — глагол без to: *Don't eat…*"
      }
     }
    },
    {
     "ru": "Откройте учебники на странице 10.",
     "words": [
      "open",
      "your",
      "books",
      "at",
      "page",
      "10"
     ],
     "extra": [
      "you"
     ],
     "answer": "Open your books at page 10.",
     "why": "Команда начинается сразу с глагола: *Open your books…*",
     "wrong": [
      {
       "a": "your books open at page 10",
       "why": "Команда начинается с глагола: *Open your books…*"
      }
     ],
     "extraWhy": {
      "you": "В команде you не говорим, начинаем сразу с глагола: *Open your books…*"
     },
     "retry": {
      "ru": "Посмотрите на картинку на странице 8.",
      "words": [
       "look",
       "at",
       "the",
       "picture",
       "on",
       "page",
       "8"
      ],
      "extra": [
       "you"
      ],
      "answer": "Look at the picture on page 8.",
      "why": "Команда начинается сразу с глагола: *Look at the picture…*",
      "wrong": [
       {
        "a": "at the picture look on page 8",
        "why": "Команда начинается с глагола: *Look at the picture…*"
       }
      ],
      "extraWhy": {
       "you": "В команде you не говорим, начинаем сразу с глагола: *Look at…*"
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: глагол как в словаре? Без to и -s? Запрет начинается с Don't?",
   "items": [
    {
     "q": "Правильно ли написана команда?",
     "rows": [
      {
       "s": "Don't talk in class!",
       "ok": true,
       "why": "Всё верно: *Don't* + глагол.",
       "brief": "Don't + talk."
      },
      {
       "s": "Not run in the corridor!",
       "ok": false,
       "why": "Запрет начинается с Don't: *Don't run in the corridor!*",
       "brief": "нужно Don't run."
      },
      {
       "s": "Opens the window, Sam.",
       "ok": false,
       "why": "У глагола в команде нет -s: *Open the window, Sam.*",
       "brief": "нужно Open."
      },
      {
       "s": "Be quiet, please!",
       "ok": true,
       "why": "Всё верно: глагол *be* как в словаре.",
       "brief": "Be — как в словаре."
      },
      {
       "s": "Don't to touch my ruler!",
       "ok": false,
       "why": "После Don't — глагол без to: *Don't touch my ruler!*",
       "brief": "без to."
      }
     ],
     "why": "Команда — глагол как в словаре; запрет — Don't + глагол.",
     "retry": {
      "q": "Правильно ли написана команда?",
      "rows": [
       {
        "s": "Close your notebooks.",
        "ok": true,
        "why": "Всё верно: глагол как в словаре.",
        "brief": "Close — как в словаре."
       },
       {
        "s": "Doesn't eat in class!",
        "ok": false,
        "why": "В запрете всегда Don't: *Don't eat in class!*",
        "brief": "нужно Don't."
       },
       {
        "s": "Don't be late!",
        "ok": true,
        "why": "Всё верно: *Don't* + be.",
        "brief": "Don't + be."
       },
       {
        "s": "To sit down, please.",
        "ok": false,
        "why": "В команде нет to: *Sit down, please.*",
        "brief": "без to."
       },
       {
        "s": "Don't shouts!",
        "ok": false,
        "why": "После Don't у глагола нет -s: *Don't shout!*",
        "brief": "нужно shout."
       }
      ],
      "why": "Команда — глагол как в словаре; запрет — Don't + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь первое слово и глагол: запрет — *Don't*, глагол — без to и без -s.",
   "items": [
    {
     "s": "Don't runs in the classroom!",
     "bad": 1,
     "fix": [
      "run"
     ],
     "opts": [
      "run",
      "to run",
      "running"
     ],
     "why": "После Don't глагол как в словаре — без -s.",
     "wrong": [
      {
       "a": [
        "to run"
       ],
       "why": "После Don't — без to: *Don't run.*"
      },
      {
       "a": [
        "running"
       ],
       "why": "Нужен глагол как в словаре: *Don't run.*"
      }
     ],
     "pick": {
      "0": "*Don't* — верно, запрет так и начинается. Ошибка в глаголе.",
      "3": "*the* — верно. Ошибка в глаголе после Don't."
     },
     "retry": {
      "s": "Don't eats in the library!",
      "bad": 1,
      "fix": [
       "eat"
      ],
      "opts": [
       "eat",
       "to eat",
       "eating"
      ],
      "why": "После Don't глагол как в словаре — без -s.",
      "wrong": [
       {
        "a": [
         "to eat"
        ],
        "why": "После Don't — без to: *Don't eat.*"
       },
       {
        "a": [
         "eating"
        ],
        "why": "Нужен глагол как в словаре: *Don't eat.*"
       }
      ],
      "pick": {
       "0": "*Don't* — верно, запрет так и начинается. Ошибка в глаголе.",
       "3": "*the* — верно. Ошибка в глаголе после Don't."
      }
     }
    },
    {
     "s": "Not shout, Ben! Mum is asleep.",
     "bad": 0,
     "fix": [
      "Don't",
      "Do not"
     ],
     "opts": [
      "Don't",
      "Doesn't",
      "No"
     ],
     "why": "Запрет начинается с *Don't*.",
     "wrong": [
      {
       "a": [
        "Doesn't"
       ],
       "why": "В запрете всегда *Don't*, doesn't не бывает."
      },
      {
       "a": [
        "No"
       ],
       "why": "No не делает запрет: *Don't shout!*"
      }
     ],
     "pick": {
      "1": "*shout* — верно, глагол как в словаре. Не хватает Don't перед ним.",
      "4": "*is* — верно: Mum is asleep."
     },
     "retry": {
      "s": "Not touch my paints, Kate!",
      "bad": 0,
      "fix": [
       "Don't",
       "Do not"
      ],
      "opts": [
       "Don't",
       "Doesn't",
       "No"
      ],
      "why": "Запрет начинается с *Don't*.",
      "wrong": [
       {
        "a": [
         "Doesn't"
        ],
        "why": "В запрете всегда *Don't*, doesn't не бывает."
       },
       {
        "a": [
         "No"
        ],
        "why": "No не делает запрет: *Don't touch!*"
       }
      ],
      "pick": {
       "1": "*touch* — верно, глагол как в словаре. Не хватает Don't перед ним.",
       "2": "*my* — верно. Ошибка в начале."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Запрети или разреши",
   "hint": "Запрет — поставь *Don't* перед глаголом. Команда — убери Don't. Остальное не меняй.",
   "items": [
    {
     "src": "Open the window.",
     "task": "Скажи «не открывай»: напиши всё предложение.",
     "answers": [
      "Don't open the window.",
      "Do not open the window."
     ],
     "why": "Запрет: *Don't* + глагол.",
     "wrong": [
      {
       "a": [
        "Not open the window."
       ],
       "why": "Запрет начинается с *Don't*: Don't open the window."
      },
      {
       "a": [
        "Doesn't open the window."
       ],
       "why": "В запрете всегда *Don't*: Don't open the window."
      },
      {
       "a": [
        "Don't opens the window.",
        "Don't to open the window."
       ],
       "why": "Глагол после Don't — как в словаре: Don't *open* the window."
      }
     ],
     "other": "Поставь Don't в начало: Don't open the window.",
     "retry": {
      "src": "Close the door.",
      "task": "Скажи «не закрывай»: напиши всё предложение.",
      "answers": [
       "Don't close the door.",
       "Do not close the door."
      ],
      "why": "Запрет: *Don't* + глагол.",
      "wrong": [
       {
        "a": [
         "Not close the door."
        ],
        "why": "Запрет начинается с *Don't*: Don't close the door."
       },
       {
        "a": [
         "Doesn't close the door."
        ],
        "why": "В запрете всегда *Don't*: Don't close the door."
       },
       {
        "a": [
         "Don't closes the door.",
         "Don't to close the door."
        ],
        "why": "Глагол после Don't — как в словаре: Don't *close* the door."
       }
      ],
      "other": "Поставь Don't в начало: Don't close the door."
     }
    },
    {
     "src": "Don't sit down.",
     "task": "Скажи наоборот — «садись»: напиши всё предложение.",
     "answers": [
      "Sit down."
     ],
     "why": "Убираем Don't — остаётся команда: *Sit down.*",
     "wrong": [
      {
       "a": [
        "Sits down."
       ],
       "why": "У глагола в команде нет -s: *Sit down.*"
      },
      {
       "a": [
        "To sit down."
       ],
       "why": "В команде нет to: *Sit down.*"
      },
      {
       "a": [
        "Don't sit down.",
        "Do not sit down."
       ],
       "why": "Это снова запрет, а нужно наоборот — команда: *Sit down.*"
      }
     ],
     "other": "Убери Don't: Sit down.",
     "retry": {
      "src": "Don't stand up.",
      "task": "Скажи наоборот — «встань»: напиши всё предложение.",
      "answers": [
       "Stand up."
      ],
      "why": "Убираем Don't — остаётся команда: *Stand up.*",
      "wrong": [
       {
        "a": [
         "Stands up."
        ],
        "why": "У глагола в команде нет -s: *Stand up.*"
       },
       {
        "a": [
         "To stand up."
        ],
        "why": "В команде нет to: *Stand up.*"
       },
       {
        "a": [
         "Don't stand up.",
         "Do not stand up."
        ],
        "why": "Это снова запрет, а нужно наоборот — команда: *Stand up.*"
       }
      ],
      "other": "Убери Don't: Stand up."
     }
    }
   ]
  }
 ]
};
