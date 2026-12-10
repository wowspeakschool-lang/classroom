/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-future-present-tenses",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "Future forms (comparison)",
 "title": "Будущее в настоящем: договорились или расписание",
 "memo": {
  "rule": "О будущем можно сказать и настоящим временем. *Договорились* о встрече или поездке — am / is / are + глагол-ing. *Расписание* (поезд, фильм, музей, уроки) — Present Simple.",
  "table": {
   "head": [
    "",
    "{g:Договорились}",
    "{p:Расписание}"
   ],
   "rows": [
    [
     "Когда",
     "мои планы: время и место *уже назначены*",
     "так написано в расписании, в программе"
    ],
    [
     "Форма",
     "{g:am / is / are}\n+ глагол-{g:ing}",
     "глагол, с he / she / it — {p:-s}"
    ],
    [
     "Пример",
     "I{g:'m meeting} Tom at 5.\nВ 5 я встречаюсь с Томом.",
     "The train {p:leaves} at 6.\nПоезд отходит в 6."
    ],
    [
     "Сигналы",
     "tonight, tomorrow, on Saturday, next week",
     "время по часам: at 6:30, at 8 pm"
    ]
   ]
  },
  "tables": [
   {
    "title": "Глаголы расписания",
    "head": [
     "Глаголы",
     "Пример"
    ],
    "rows": [
     [
      "leave, arrive, land",
      "The bus {p:arrives} at 9:10.\nАвтобус прибывает в 9:10."
     ],
     [
      "start, begin, finish",
      "The film {p:starts} at 8 pm.\nФильм начинается в 8 вечера."
     ],
     [
      "open, close",
      "The museum {p:opens} at 10.\nМузей открывается в 10."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I meet Tom at 5 tomorrow.",
    "good": "I'm meeting Tom at 5 tomorrow.",
    "why": "Договорились о встрече — *am / is / are + глагол-ing*."
   },
   {
    "bad": "The film start at 8.",
    "good": "The film starts at 8.",
    "why": "Расписание — Present Simple, с it — *-s*."
   },
   {
    "bad": "We going to the cinema on Friday.",
    "good": "We're going to the cinema on Friday.",
    "why": "Не забудь *am / is / are*."
   }
  ],
  "remember": "Договорились *мы* — {g:I'm meeting, we're flying}. Решило *расписание* — {p:it leaves, it starts}.",
  "note": "С am / is / are + глагол-ing о будущем почти всегда говорят, *когда* (tonight, on Saturday, next week) — иначе поймут как «прямо сейчас».",
  "examples": [
   {
    "en": "We're going on holiday next week.",
    "ru": "На следующей неделе мы едем в отпуск."
   },
   {
    "en": "My flight to London leaves at 6 o'clock.",
    "ru": "Мой рейс в Лондон вылетает в 6 часов."
   },
   {
    "en": "I'm having a party on Saturday.",
    "ru": "В субботу я устраиваю вечеринку."
   },
   {
    "en": "School starts at 8:30 tomorrow.",
    "ru": "Завтра уроки начинаются в 8:30."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Договорились или расписание?",
   "hint": "am / is / are + -ing — люди сами договорились. Present Simple — время поезда, фильма, музея по расписанию.",
   "items": [
    {
     "cols": [
      "Договорились",
      "Расписание"
     ],
     "why": "Свои планы, о которых договорились (встреча, поездка, вечеринка), — am / is / are + -ing. Поезда, фильмы, музеи, уроки по расписанию — Present Simple.",
     "cards": [
      {
       "t": "I'm meeting Lucy at the café at 4.",
       "c": 0,
       "why": "Встречу назначили сами — договорённость."
      },
      {
       "t": "The museum opens at 10 am.",
       "c": 1,
       "why": "Время работы музея — расписание."
      },
      {
       "t": "We're flying to Spain on Friday.",
       "c": 0,
       "why": "Поездка уже решена — договорённость."
      },
      {
       "t": "Our train leaves at 7:45.",
       "c": 1,
       "why": "Время поезда — расписание."
      },
      {
       "t": "My dad is taking me to the dentist tomorrow.",
       "c": 0,
       "why": "Визит к врачу назначен — договорённость."
      },
      {
       "t": "The concert starts at 7 pm.",
       "c": 1,
       "why": "Время концерта — по программе, расписание."
      }
     ],
     "retry": {
      "cols": [
       "Договорились",
       "Расписание"
      ],
      "why": "Свои планы, о которых договорились (встреча, поездка, вечеринка), — am / is / are + -ing. Поезда, фильмы, музеи, уроки по расписанию — Present Simple.",
      "cards": [
       {
        "t": "Kate is having a party on Saturday.",
        "c": 0,
        "why": "Вечеринку Кейт уже назначила — договорённость."
       },
       {
        "t": "The shop closes at 8 pm today.",
        "c": 1,
        "why": "Время работы магазина — расписание."
       },
       {
        "t": "We're visiting Grandma next weekend.",
        "c": 0,
        "why": "Поездку к бабушке уже решили — договорённость."
       },
       {
        "t": "The plane arrives in Moscow at 11:30.",
        "c": 1,
        "why": "Время прилёта — расписание."
       },
       {
        "t": "I'm playing tennis with Jack after school.",
        "c": 0,
        "why": "С Джеком договорились — договорённость."
       },
       {
        "t": "The lesson finishes at 2:45.",
        "c": 1,
        "why": "Время урока — расписание."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Договорились — am / is / are + -ing. Расписание — Present Simple: с he / she / it глагол на -s.",
   "items": [
    {
     "q": "I ___ my friends at the cinema tonight. We've got the tickets.",
     "opts": [
      {
       "t": "am meeting",
       "ok": true,
       "why": "Договорились, время назначено — *am / is / are + -ing*. Билеты уже есть: *am meeting*."
      },
      {
       "t": "meet",
       "why": "*I meet* — так говорят о том, что бывает обычно. Встреча назначена на сегодня: *am meeting*."
      },
      {
       "t": "meeting",
       "why": "Пропущено *am*: I am meeting."
      }
     ],
     "retry": {
      "q": "Tom ___ his cousins in Kazan next week.",
      "opts": [
       {
        "t": "is visiting",
        "ok": true,
        "why": "Договорились, время назначено — *am / is / are + -ing*. Поездка решена: *is visiting*."
       },
       {
        "t": "visits",
        "why": "*visits* — так говорят о том, что бывает обычно. Поездка на следующей неделе уже решена: *is visiting*."
       },
       {
        "t": "visiting",
        "why": "Пропущено *is*: Tom is visiting."
       }
      ]
     }
    },
    {
     "q": "Hurry up! The film ___ in ten minutes.",
     "opts": [
      {
       "t": "starts",
       "ok": true,
       "why": "По расписанию — *Present Simple*. С it (the film) — *starts*."
      },
      {
       "t": "start",
       "why": "С the film (it) в Present Simple нужно *-s*: starts."
      },
      {
       "t": "starting",
       "why": "Одного *-ing* мало. По расписанию — Present Simple: *starts*."
      }
     ],
     "retry": {
      "q": "The next bus to the city centre ___ at 9:15.",
      "opts": [
       {
        "t": "leaves",
        "ok": true,
        "why": "По расписанию — *Present Simple*. С it (the bus) — *leaves*."
       },
       {
        "t": "leave",
        "why": "С the bus (it) в Present Simple нужно *-s*: leaves."
       },
       {
        "t": "leaving",
        "why": "Одного *-ing* мало. По расписанию — Present Simple: *leaves*."
       }
      ]
     }
    },
    {
     "q": "We ___ a barbecue on Sunday. Do you want to come?",
     "opts": [
      {
       "t": "are having",
       "ok": true,
       "why": "Договорились, время назначено — *am / is / are + -ing*. Барбекю уже назначено: *are having*."
      },
      {
       "t": "have",
       "why": "*We have* — так говорят о том, что бывает обычно. Барбекю назначено на воскресенье: *are having*."
      },
      {
       "t": "having",
       "why": "Пропущено *are*: we are having."
      }
     ],
     "retry": {
      "q": "I ___ a new phone tomorrow. Dad is taking me to the shop.",
      "opts": [
       {
        "t": "am getting",
        "ok": true,
        "why": "Договорились, время назначено — *am / is / are + -ing*. Поход в магазин уже решён: *am getting*."
       },
       {
        "t": "get",
        "why": "*I get* — так говорят о том, что бывает обычно. Покупка назначена на завтра: *am getting*."
       },
       {
        "t": "getting",
        "why": "Пропущено *am*: I am getting."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поездка в Лондон",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "О чём договорились — am / is / are + -ing. Поезда, музеи, матчи по расписанию — Present Simple (с it — -s).",
   "items": [
    {
     "names": [
      "Jack",
      "Mia"
     ],
     "scene": "Завтра класс Джека едет на экскурсию в Лондон. Мия расспрашивает его о поездке.",
     "lines": [
      {
       "who": 1,
       "t": "Are you excited about tomorrow, Jack?"
      },
      {
       "who": 0,
       "t": "Yes! Our class ___ to London tomorrow.",
       "opts": [
        {
         "t": "is going",
         "ok": true,
         "why": "Договорились, время назначено — *am / is / are + -ing*. Поездка класса решена: *is going*."
        },
        {
         "t": "going",
         "why": "Пропущено *is*: our class is going."
        },
        {
         "t": "is go",
         "why": "После *is* — глагол с -ing: is going."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! What time does your train leave?"
      },
      {
       "who": 0,
       "t": "It ___ at 7:30, so I'm getting up at six!",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "По расписанию — *Present Simple*. С it (поезд) — *leaves*."
        },
        {
         "t": "leave",
         "why": "С it в Present Simple нужно *-s*: leaves."
        },
        {
         "t": "leaving",
         "why": "Одного *-ing* мало. По расписанию — Present Simple: *leaves*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's early! And I ___ to the dentist tomorrow, so I can't come to the station.",
       "opts": [
        {
         "t": "am going",
         "ok": true,
         "why": "Договорились, время назначено — *am / is / are + -ing*. Визит к врачу назначен: *am going*."
        },
        {
         "t": "go",
         "why": "*I go* — так говорят о том, что бывает обычно. Визит назначен на завтра: *am going*."
        },
        {
         "t": "going",
         "why": "Пропущено *am*: I am going."
        }
       ]
      },
      {
       "who": 0,
       "t": "No problem. The museum ___ at 10, and then we're having lunch in Hyde Park.",
       "opts": [
        {
         "t": "opens",
         "ok": true,
         "why": "По расписанию — *Present Simple*. С it (музей) — *opens*."
        },
        {
         "t": "open",
         "why": "С the museum (it) в Present Simple нужно *-s*: opens."
        },
        {
         "t": "opening",
         "why": "Одного *-ing* мало. По расписанию — Present Simple: *opens*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sounds great. Have fun!"
      }
     ],
     "why": "Поездка класса и визит к врачу — договорённости (am / is / are + -ing). Поезд и музей — расписание (Present Simple).",
     "retry": {
      "names": [
       "Anna",
       "Leo"
      ],
      "scene": "Пятница. Анна и Лео обсуждают выходные.",
      "lines": [
       {
        "who": 1,
        "t": "Any plans for tomorrow, Anna?"
       },
       {
        "who": 0,
        "t": "Yes, I ___ my cousin Kate at the station.",
        "opts": [
         {
          "t": "am meeting",
          "ok": true,
          "why": "Договорились, время назначено — *am / is / are + -ing*. Встреча назначена: *am meeting*."
         },
         {
          "t": "meet",
          "why": "*I meet* — так говорят о том, что бывает обычно. Встреча назначена на завтра: *am meeting*."
         },
         {
          "t": "meeting",
          "why": "Пропущено *am*: I am meeting."
         }
        ]
       },
       {
        "who": 1,
        "t": "When does her train arrive?"
       },
       {
        "who": 0,
        "t": "It ___ at 11:15.",
        "opts": [
         {
          "t": "arrives",
          "ok": true,
          "why": "По расписанию — *Present Simple*. С it (поезд) — *arrives*."
         },
         {
          "t": "arrive",
          "why": "С it в Present Simple нужно *-s*: arrives."
         },
         {
          "t": "arriving",
          "why": "Одного *-ing* мало. По расписанию — Present Simple: *arrives*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Nice. My brother and I ___ to a basketball match in the afternoon.",
        "opts": [
         {
          "t": "are going",
          "ok": true,
          "why": "Договорились, время назначено — *am / is / are + -ing*. Поход на матч решён: *are going*."
         },
         {
          "t": "go",
          "why": "*We go* — так говорят о том, что бывает обычно. Матч завтра, и всё решено: *are going*."
         },
         {
          "t": "going",
          "why": "Пропущено *are*: we are going."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! What time does it start?"
       },
       {
        "who": 1,
        "t": "It ___ at 3 o'clock.",
        "opts": [
         {
          "t": "starts",
          "ok": true,
          "why": "По расписанию — *Present Simple*. С it (матч) — *starts*."
         },
         {
          "t": "start",
          "why": "С it в Present Simple нужно *-s*: starts."
         },
         {
          "t": "starting",
          "why": "Одного *-ing* мало. По расписанию — Present Simple: *starts*."
         }
        ]
       }
      ],
      "why": "Встреча и поход на матч — договорённости (am / is / are + -ing). Поезд и матч по расписанию — Present Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме: am / is / are + -ing или Present Simple. Можно коротко: 'm, 's, 're.",
   "hint": "Свои планы, о которых договорились, — am / is / are + -ing. Расписание, программа — Present Simple (с he / she / it — -s).",
   "items": [
    {
     "q": "I ___ (play) tennis with Ben on Saturday morning. We've booked a court.",
     "answers": [
      "am playing",
      "'m playing"
     ],
     "why": "Корт забронирован — договорённость: *am playing*.",
     "wrong": [
      {
       "a": [
        "play"
       ],
       "why": "*I play* — так говорят о том, что бывает обычно. Игра назначена на субботу: *am playing*."
      },
      {
       "a": [
        "playing"
       ],
       "why": "Пропущено *am*: I am playing."
      },
      {
       "a": [
        "am play"
       ],
       "why": "После *am* — глагол с -ing: am playing."
      }
     ],
     "other": "Нужно am + глагол с -ing.",
     "retry": {
      "q": "My parents ___ (buy) a new car next week. They've already chosen it.",
      "answers": [
       "are buying",
       "'re buying"
      ],
      "why": "Машина уже выбрана, покупка решена — договорённость: *are buying*.",
      "wrong": [
       {
        "a": [
         "buy"
        ],
        "why": "*They buy* — так говорят о том, что бывает обычно. Покупка уже решена: *are buying*."
       },
       {
        "a": [
         "buying"
        ],
        "why": "Пропущено *are*: my parents are buying."
       },
       {
        "a": [
         "are buy"
        ],
        "why": "После *are* — глагол с -ing: are buying."
       }
      ],
      "other": "Нужно are + глагол с -ing."
     }
    },
    {
     "q": "Kate ___ (have) a birthday party on Sunday. She's invited ten friends.",
     "answers": [
      "is having",
      "'s having"
     ],
     "why": "Друзья уже приглашены — договорённость: *is having*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "*has* — «у неё есть» или «бывает обычно». Вечеринка назначена: *is having*."
      },
      {
       "a": [
        "having"
       ],
       "why": "Пропущено *is*: Kate is having."
      },
      {
       "a": [
        "is haveing",
        "'s haveing"
       ],
       "why": "У have перед -ing буква e выпадает: *having*."
      }
     ],
     "other": "Нужно is + глагол с -ing.",
     "retry": {
      "q": "We ___ (fly) to Sochi on Friday. Here are our tickets!",
      "answers": [
       "are flying",
       "'re flying"
      ],
      "why": "Билеты уже есть — договорённость: *are flying*.",
      "wrong": [
       {
        "a": [
         "fly"
        ],
        "why": "*We fly* — так говорят о том, что бывает обычно. Полёт назначен на пятницу: *are flying*."
       },
       {
        "a": [
         "flying"
        ],
        "why": "Пропущено *are*: we are flying."
       },
       {
        "a": [
         "are fly"
        ],
        "why": "После *are* — глагол с -ing: are flying."
       }
      ],
      "other": "Нужно are + глагол с -ing."
     }
    },
    {
     "q": "The school concert ___ (begin) at 6 pm on Thursday. Here's the programme.",
     "answers": [
      "begins"
     ],
     "why": "Время по программе концерта — Present Simple: *begins*.",
     "wrong": [
      {
       "a": [
        "begin"
       ],
       "why": "С the concert (it) в Present Simple нужно *-s*: begins."
      },
      {
       "a": [
        "is beginning",
        "'s beginning"
       ],
       "why": "Время концерта написано в программе — для этого берём Present Simple: *begins*."
      },
      {
       "a": [
        "begining"
       ],
       "why": "Одного -ing мало, и пишется оно с двумя n. Здесь нужен Present Simple: *begins*."
      }
     ],
     "other": "По программе — Present Simple: глагол + -s.",
     "retry": {
      "q": "Look at the timetable: the next train to Oxford ___ (leave) at 10:40.",
      "answers": [
       "leaves"
      ],
      "why": "Время по расписанию — Present Simple: *leaves*.",
      "wrong": [
       {
        "a": [
         "leave"
        ],
        "why": "С the train (it) в Present Simple нужно *-s*: leaves."
       },
       {
        "a": [
         "is leaving",
         "'s leaving"
        ],
        "why": "Время поезда взято из расписания (timetable) — для этого берём Present Simple: *leaves*."
       },
       {
        "a": [
         "leaving"
        ],
        "why": "Одного -ing мало. По расписанию — Present Simple: *leaves*."
       }
      ],
      "other": "По расписанию — Present Simple: глагол + -s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Письмо из поезда",
   "hint": "О будущем: am / is / are + -ing со словами tomorrow, tonight, on Sunday — и Present Simple по расписанию. Не о будущем: то, что происходит прямо сейчас, и то, что бывает всегда.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о будущем. У am / is / are + -ing нажимай на слово с -ing.",
     "text": "I'm writing this on the train. It arrives in York at six. Tomorrow I'm visiting my aunt, and on Sunday we're going to a football match. It starts at three. My aunt loves football!",
     "ok": [
      7,
      14,
      21,
      27
     ],
     "why": "О будущем: *arrives* (по расписанию), *visiting* (договорились на завтра), *going* (договорились на воскресенье), *starts* (по расписанию). А *writing* — прямо сейчас, *loves* — всегда.",
     "notes": {
      "1": "*I'm writing* — пишу прямо сейчас, в поезде. Это не о будущем.",
      "32": "*loves* — тётя любит футбол всегда. Это не о будущем."
     },
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о будущем. У am / is / are + -ing нажимай на слово с -ing.",
      "text": "Mum is cooking dinner at the moment. We're having guests tonight. Their plane lands at five, and Dad is meeting them at the airport. My little brother sleeps every afternoon, so the house is quiet now.",
      "ok": [
       8,
       13,
       19
      ],
      "why": "О будущем: *having* (договорились на вечер), *lands* (по расписанию), *meeting* (договорились). А *cooking* — прямо сейчас (at the moment), *sleeps* — бывает всегда (every afternoon).",
      "notes": {
       "2": "*is cooking* — готовит прямо сейчас (at the moment). Это не о будущем.",
       "27": "*sleeps every afternoon* — так бывает всегда. Это не о будущем."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Ежедневник и расписание",
   "hint": "Свои планы из ежедневника — am / is / are + -ing. Время из расписания или программы — Present Simple (с it — -s).",
   "items": [
    {
     "src": "Kate's diary, Saturday: meet Anna in the park",
     "task": "Скажи о договорённости. Используй am / is / are + -ing.",
     "answers": [
      "Kate is meeting Anna in the park on Saturday.",
      "Kate's meeting Anna in the park on Saturday.",
      "She is meeting Anna in the park on Saturday.",
      "She's meeting Anna in the park on Saturday.",
      "On Saturday Kate is meeting Anna in the park.",
      "On Saturday Kate's meeting Anna in the park.",
      "On Saturday she is meeting Anna in the park.",
      "On Saturday she's meeting Anna in the park."
     ],
     "why": "Кейт договорилась о встрече — *is meeting*.",
     "wrong": [
      {
       "a": [
        "Kate meets Anna in the park on Saturday.",
        "She meets Anna in the park on Saturday."
       ],
       "why": "*meets* — так говорят о том, что бывает обычно. Встреча назначена: *Kate is meeting*…"
      },
      {
       "a": [
        "Kate meeting Anna in the park on Saturday.",
        "She meeting Anna in the park on Saturday."
       ],
       "why": "Пропущено *is*: Kate is meeting…"
      }
     ],
     "other": "Начни с Kate is meeting…",
     "retry": {
      "src": "Tom's diary, Sunday: play football with his friends",
      "task": "Скажи о договорённости. Используй am / is / are + -ing.",
      "answers": [
       "Tom is playing football with his friends on Sunday.",
       "Tom's playing football with his friends on Sunday.",
       "He is playing football with his friends on Sunday.",
       "He's playing football with his friends on Sunday.",
       "On Sunday Tom is playing football with his friends.",
       "On Sunday Tom's playing football with his friends.",
       "On Sunday he is playing football with his friends.",
       "On Sunday he's playing football with his friends.",
       "The film begins at 7:30 pm.",
       "The film begins at 7:30.",
       "Space Kids begins at 7:30 pm.",
       "Space Kids begins at 7:30.",
       "It begins at 7:30 pm.",
       "It begins at 7:30."
      ],
      "why": "По программе кинотеатра — Present Simple: the film *starts* (или begins).",
      "wrong": [
       {
        "a": [
         "Tom plays football with his friends on Sunday.",
         "He plays football with his friends on Sunday."
        ],
        "why": "*plays* — так говорят о том, что бывает обычно. Игра назначена: *Tom is playing*…"
       },
       {
        "a": [
         "Tom playing football with his friends on Sunday.",
         "He playing football with his friends on Sunday."
        ],
        "why": "Пропущено *is*: Tom is playing…"
       }
      ],
      "other": "Начни с Tom is playing…"
     }
    },
    {
     "src": "Timetable — train to Manchester: departs 8:15",
     "task": "Скажи, когда это будет, — по расписанию.",
     "answers": [
      "The train to Manchester leaves at 8:15.",
      "The train leaves at 8:15.",
      "The train to Manchester departs at 8:15.",
      "The train departs at 8:15.",
      "It leaves at 8:15.",
      "It departs at 8:15."
     ],
     "why": "По расписанию — Present Simple: the train *leaves* (или departs).",
     "wrong": [
      {
       "a": [
        "The train to Manchester leave at 8:15.",
        "The train leave at 8:15.",
        "It leave at 8:15."
       ],
       "why": "С the train (it) в Present Simple нужно *-s*: leaves."
      },
      {
       "a": [
        "The train is leave at 8:15.",
        "The train to Manchester is leave at 8:15."
       ],
       "why": "В Present Simple *is* не нужно: The train leaves at 8:15."
      }
     ],
     "other": "Начни с The train to Manchester leaves…",
     "retry": {
      "src": "Cinema programme — «Space Kids»: starts 7:30 pm",
      "task": "Скажи, когда это будет, — по расписанию.",
      "answers": [
       "The film starts at 7:30 pm.",
       "The film starts at 7:30.",
       "Space Kids starts at 7:30 pm.",
       "Space Kids starts at 7:30.",
       "It starts at 7:30 pm.",
       "It starts at 7:30."
      ],
      "why": "По программе кинотеатра — Present Simple: the film *starts*.",
      "wrong": [
       {
        "a": [
         "The film start at 7:30 pm.",
         "The film start at 7:30.",
         "It start at 7:30 pm.",
         "It start at 7:30."
        ],
        "why": "С the film (it) в Present Simple нужно *-s*: starts."
       },
       {
        "a": [
         "The film is start at 7:30 pm.",
         "The film is start at 7:30."
        ],
        "why": "В Present Simple *is* не нужно: The film starts at 7:30 pm."
       }
      ],
      "other": "Начни с The film starts…"
     }
    },
    {
     "src": "Our family's plan: fly to Spain next Friday (the tickets are booked)",
     "task": "Скажи о договорённости. Используй am / is / are + -ing.",
     "answers": [
      "We are flying to Spain next Friday.",
      "We're flying to Spain next Friday.",
      "Next Friday we are flying to Spain.",
      "Next Friday we're flying to Spain.",
      "Our family is flying to Spain next Friday.",
      "Our family's flying to Spain next Friday.",
      "Next Friday our family is flying to Spain."
     ],
     "why": "Билеты забронированы — договорённость: *We're flying*.",
     "wrong": [
      {
       "a": [
        "We fly to Spain next Friday."
       ],
       "why": "*We fly* — так говорят о том, что бывает обычно. Полёт назначен: *We're flying*."
      },
      {
       "a": [
        "We flying to Spain next Friday."
       ],
       "why": "Пропущено *are*: We are flying…"
      }
     ],
     "other": "Начни с We're flying…",
     "retry": {
      "src": "My plan: have a sleepover at Sam's house tonight (Sam's mum said yes)",
      "task": "Скажи о договорённости. Используй am / is / are + -ing.",
      "answers": [
       "I am having a sleepover at Sam's house tonight.",
       "I'm having a sleepover at Sam's house tonight.",
       "Tonight I am having a sleepover at Sam's house.",
       "Tonight I'm having a sleepover at Sam's house."
      ],
      "why": "Мама Сэма разрешила — договорённость: *I'm having*.",
      "wrong": [
       {
        "a": [
         "I have a sleepover at Sam's house tonight."
        ],
        "why": "*I have* — так говорят о том, что бывает обычно. Ночёвка назначена: *I'm having*."
       },
       {
        "a": [
         "I having a sleepover at Sam's house tonight."
        ],
        "why": "Пропущено *am*: I am having…"
       }
      ],
      "other": "Начни с I'm having…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос и ответ.",
   "hint": "Смотри, о чём вопрос: о расписании (поезд, музей, самолёт) или о планах человека.",
   "items": [
    {
     "pairs": [
      {
       "l": "What time does your train leave?",
       "r": "At 7:15, from platform 3.",
       "why": "Время поезда по расписанию — с платформы 3."
      },
      {
       "l": "What are you doing tonight?",
       "r": "I'm going to a concert with my dad.",
       "why": "Планы на вечер — договорённость: I'm going."
      },
      {
       "l": "When does the museum open?",
       "r": "At 10 am, and it closes at 5.",
       "why": "Время работы музея — расписание: opens, closes."
      },
      {
       "l": "Who are you meeting at the airport?",
       "r": "My cousin Lily. Her plane lands at 4.",
       "why": "Встреча в аэропорту — договорённость; самолёт по расписанию — lands."
      },
      {
       "l": "Where are you going on holiday?",
       "r": "We're flying to Greece in July.",
       "why": "Куда едем — договорённость: we're flying."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What time does the match start?",
        "r": "At 3 pm. Don't be late!",
        "why": "Время матча по расписанию — starts."
       },
       {
        "l": "What are you doing this weekend?",
        "r": "I'm visiting my grandparents in the country.",
        "why": "Планы на выходные — договорённость: I'm visiting."
       },
       {
        "l": "When does the shop close today?",
        "r": "At 8 pm. It's open late today.",
        "why": "Время работы магазина — расписание: closes."
       },
       {
        "l": "Who are you meeting at the station?",
        "r": "My aunt. Her train arrives at 6.",
        "why": "Встреча на вокзале — договорённость; поезд по расписанию — arrives."
       },
       {
        "l": "Where are you going after school?",
        "r": "To the swimming pool. I've got a lesson at 4.",
        "why": "Куда идёшь — договорённость: занятие в бассейне назначено."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Договорились — am / is / are + -ing (не забудь am / is / are!). Расписание — Present Simple: с it — -s.",
   "items": [
    {
     "s": "I meet my friends at the cinema tonight. We've got tickets.",
     "bad": 1,
     "fix": [
      "am meeting",
      "'m meeting"
     ],
     "why": "Договорились, время назначено — *am / is / are + -ing*. Встреча назначена: I *am meeting*.",
     "wrong": [
      {
       "a": [
        "meeting"
       ],
       "why": "Пропущено *am*: I am meeting."
      }
     ],
     "retry": {
      "s": "We visit Grandma on Sunday. Mum has already phoned her.",
      "bad": 1,
      "fix": [
       "are visiting",
       "'re visiting"
      ],
      "why": "Договорились, время назначено — *am / is / are + -ing*. Мама уже позвонила: we *are visiting*.",
      "wrong": [
       {
        "a": [
         "visiting"
        ],
        "why": "Пропущено *are*: we are visiting."
       }
      ]
     }
    },
    {
     "s": "The film start at 8 pm.",
     "bad": 2,
     "fix": [
      "starts"
     ],
     "why": "Расписание — Present Simple, с it — *-s*: the film *starts*.",
     "wrong": [
      {
       "a": [
        "is start"
       ],
       "why": "В Present Simple *is* не нужно: the film starts."
      }
     ],
     "retry": {
      "s": "Our plane land at 10:30.",
      "bad": 2,
      "fix": [
       "lands"
      ],
      "why": "Расписание — Present Simple, с it — *-s*: our plane *lands*.",
      "wrong": [
       {
        "a": [
         "is land"
        ],
        "why": "В Present Simple *is* не нужно: our plane lands."
       }
      ]
     }
    },
    {
     "s": "Guess what? Tom having a party on Saturday!",
     "bad": 3,
     "fix": [
      "is having",
      "'s having"
     ],
     "why": "Пропущено *is*: Tom *is having* a party.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "*has* — «у него есть» или «бывает обычно». Вечеринка назначена: *is having*."
      }
     ],
     "retry": {
      "s": "My parents going to Paris next week.",
      "bad": 2,
      "fix": [
       "are going",
       "'re going"
      ],
      "why": "Пропущено *are*: my parents *are going* to Paris.",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "*go* — так говорят о том, что бывает обычно. Поездка решена: *are going*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "О будущем или нет?",
   "hint": "О будущем: am / is / are + -ing со словами tomorrow, next week… и Present Simple по расписанию. Не о будущем: now, at the moment, every day.",
   "items": [
    {
     "q": "Это предложение о будущем?",
     "labels": [
      "О будущем",
      "Не о будущем"
     ],
     "rows": [
      {
       "s": "I'm meeting Tom tomorrow.",
       "ok": true,
       "why": "*tomorrow* — встреча назначена на завтра: это будущее.",
       "brief": "Договорились на завтра — будущее."
      },
      {
       "s": "I'm reading a book now.",
       "ok": false,
       "why": "*now* — читаю прямо сейчас. Это не будущее.",
       "brief": "now — прямо сейчас."
      },
      {
       "s": "The train leaves at 6:30 tomorrow.",
       "ok": true,
       "why": "Поезд по расписанию, завтра — будущее.",
       "brief": "Расписание на завтра — будущее."
      },
      {
       "s": "My mum works in a hospital.",
       "ok": false,
       "why": "Мама работает в больнице всегда, обычно. Это не будущее.",
       "brief": "Бывает всегда — не будущее."
      },
      {
       "s": "We're flying to Spain next week.",
       "ok": true,
       "why": "*next week* — поездка назначена: это будущее.",
       "brief": "Договорились на следующую неделю — будущее."
      }
     ],
     "why": "am / is / are + -ing — о будущем, если есть «когда» (tomorrow, next week). Present Simple — о будущем, если это расписание.",
     "retry": {
      "q": "Это предложение о будущем?",
      "labels": [
       "О будущем",
       "Не о будущем"
      ],
      "rows": [
       {
        "s": "Kate is having a party on Saturday.",
        "ok": true,
        "why": "*on Saturday* — вечеринка назначена: это будущее.",
        "brief": "Договорились на субботу — будущее."
       },
       {
        "s": "Look! Kate is dancing.",
        "ok": false,
        "why": "*Look!* — Кейт танцует прямо сейчас. Это не будущее.",
        "brief": "Прямо сейчас — не будущее."
       },
       {
        "s": "The museum opens at 10 tomorrow.",
        "ok": true,
        "why": "Музей по расписанию, завтра — будущее.",
        "brief": "Расписание на завтра — будущее."
       },
       {
        "s": "I usually walk to school.",
        "ok": false,
        "why": "*usually* — так бывает обычно. Это не будущее.",
        "brief": "usually — бывает обычно."
       },
       {
        "s": "I'm visiting my cousin next month.",
        "ok": true,
        "why": "*next month* — поездка назначена: это будущее.",
        "brief": "Договорились на следующий месяц — будущее."
       }
      ],
      "why": "am / is / are + -ing — о будущем, если есть «когда» (on Saturday, next month). Present Simple — о будущем, если это расписание."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Договорились — am / is / are + -ing. Расписание — Present Simple (с it — -s).",
   "items": [
    {
     "q": "В трёх предложениях — договорённость, а в одном — расписание. Найди его.",
     "cards": [
      {
       "t": "The bus arrives at 9:10.",
       "ok": true,
       "why": "Это расписание автобуса (Present Simple), а не договорённость людей."
      },
      {
       "t": "I'm seeing the doctor at 4.",
       "why": "Приём у врача назначен — договорённость."
      },
      {
       "t": "We're having pizza tonight.",
       "why": "Договорились поесть пиццу вечером — договорённость."
      },
      {
       "t": "Dad is taking us to the zoo on Sunday.",
       "why": "Поход в зоопарк решён — договорённость."
      }
     ],
     "why": "Три предложения — договорённости (am / is / are + -ing). Лишнее — расписание (Present Simple).",
     "retry": {
      "q": "В трёх предложениях — расписание, а в одном — договорённость. Найди его.",
      "cards": [
       {
        "t": "I'm playing football with Jack after school.",
        "ok": true,
        "why": "Это договорённость с Джеком (am / is / are + -ing), а не расписание."
       },
       {
        "t": "The lesson starts at 8:30.",
        "why": "Время урока — расписание."
       },
       {
        "t": "The shop closes at 7 pm.",
        "why": "Время работы магазина — расписание."
       },
       {
        "t": "The plane lands at noon.",
        "why": "Время посадки самолёта — расписание."
       }
      ],
      "why": "Три предложения — расписание (Present Simple). Лишнее — договорённость (am / is / are + -ing)."
     }
    },
    {
     "q": "Три предложения построены верно, а в одном — ошибка. Найди его.",
     "cards": [
      {
       "t": "The match begin at 3 pm.",
       "ok": true,
       "why": "Ошибка: с the match (it) нужно *-s*. Правильно: The match begins at 3 pm."
      },
      {
       "t": "The film starts at 8.",
       "why": "Верно: расписание, starts."
      },
      {
       "t": "I'm meeting Sam at six.",
       "why": "Верно: договорённость, I'm meeting."
      },
      {
       "t": "We're going to the theatre tonight.",
       "why": "Верно: договорённость, we're going."
      }
     ],
     "why": "Расписание — Present Simple (с it — -s). Договорённость — am / is / are + -ing.",
     "retry": {
      "q": "Три предложения построены верно, а в одном — ошибка. Найди его.",
      "cards": [
       {
        "t": "We visiting our aunt on Sunday.",
        "ok": true,
        "why": "Ошибка: пропущено *are*. Правильно: We're visiting our aunt on Sunday."
       },
       {
        "t": "The train leaves at 9:45.",
        "why": "Верно: расписание, leaves."
       },
       {
        "t": "She's having a party on Friday.",
        "why": "Верно: договорённость, she's having."
       },
       {
        "t": "The museum opens at 10.",
        "why": "Верно: расписание, opens."
       }
      ],
      "why": "Расписание — Present Simple (с it — -s). Договорённость — am / is / are + -ing."
     }
    }
   ]
  }
 ]
};
