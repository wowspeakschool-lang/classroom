/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-simple-timetables",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Simple",
 "title": "Present Simple: The train leaves at 6 — будущее по расписанию",
 "video": "10+/Present Simple for schedules and timetables.mp4",
 "memo": {
  "rule": "Если что-то будет *по расписанию или программе* — поезд, урок, фильм, концерт, — о будущем говорим в *Present Simple*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Транспорт",
     "The train {b:leaves} at 6:15 {o:tomorrow}.\nПоезд отправляется завтра в 6:15."
    ],
    [
     "Уроки, занятия",
     "Our English lesson {b:starts} at nine {o:on Monday}.\nНаш урок английского начинается в понедельник в девять."
    ],
    [
     "Кино, концерты",
     "The concert {b:begins} at eight {o:tonight}.\nКонцерт начинается сегодня в восемь вечера."
    ],
    [
     "Магазины, музеи",
     "The museum {b:opens} at ten {o:on Saturday}.\nМузей открывается в субботу в десять."
    ]
   ]
  },
  "tables": [
   {
    "title": "Глаголы расписания",
    "head": [
     "По-английски",
     "По-русски"
    ],
    "rows": [
     [
      "leave, depart",
      "отправляется"
     ],
     [
      "arrive",
      "прибывает"
     ],
     [
      "start, begin",
      "начинается"
     ],
     [
      "finish, end",
      "заканчивается"
     ],
     [
      "open / close",
      "открывается / закрывается"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The train leave at six tomorrow.",
    "good": "The train leaves at six tomorrow.",
    "why": "the train — it: глагол с *-s*."
   },
   {
    "bad": "The film is begin at seven.",
    "good": "The film begins at seven.",
    "why": "*is* не нужен — просто глагол."
   },
   {
    "bad": "Tomorrow the shop opened at nine.",
    "good": "Tomorrow the shop opens at nine.",
    "why": "О будущем по расписанию — Present Simple, а не прошедшее."
   }
  ],
  "remember": "Расписание → Present Simple, даже если речь о *завтра*: The bus {b:leaves} at 7 {o:tomorrow}.",
  "examples": [
   {
    "en": "Hurry up! The bus leaves in five minutes.",
    "ru": "Поторопись! Автобус отходит через пять минут."
   },
   {
    "en": "Our flight arrives in Rome at three o'clock.",
    "ru": "Наш рейс прибывает в Рим в три часа."
   },
   {
    "en": "The summer holidays start next Friday.",
    "ru": "Летние каникулы начинаются в следующую пятницу."
   },
   {
    "en": "The museum closes at six on Sundays.",
    "ru": "По воскресеньям музей закрывается в шесть."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Всё это будет по расписанию.",
   "hint": "По расписанию — Present Simple, даже о завтра: The bus *leaves* at 7 tomorrow. it / the train — с -s; they / the shops — без -s.",
   "items": [
    {
     "q": "Hurry up! The school bus ___ in ten minutes.",
     "opts": [
      {
       "t": "leaves",
       "ok": true,
       "why": "Автобус по расписанию — Present Simple. the bus — it: *leaves*."
      },
      {
       "t": "leave",
       "why": "the bus — it: нужен *-s*: leaves."
      },
      {
       "t": "is leave",
       "why": "*is* перед глаголом не нужен: в Present Simple просто глагол. The bus *leaves*."
      }
     ],
     "retry": {
      "q": "Quick! The film ___ in five minutes.",
      "opts": [
       {
        "t": "starts",
        "ok": true,
        "why": "Сеанс по расписанию — Present Simple. the film — it: *starts*."
       },
       {
        "t": "start",
        "why": "the film — it: нужен *-s*: starts."
       },
       {
        "t": "is start",
        "why": "*is* перед глаголом не нужен: в Present Simple просто глагол. The film *starts*."
       }
      ]
     }
    },
    {
     "q": "The museum ___ at ten o'clock tomorrow morning.",
     "opts": [
      {
       "t": "opens",
       "ok": true,
       "why": "Музей открывается по расписанию — Present Simple, даже о завтра: *opens*."
      },
      {
       "t": "opened",
       "why": "*opened* — прошедшее время. А речь о завтра: *opens*."
      },
      {
       "t": "open",
       "why": "the museum — it: нужен *-s*: opens."
      }
     ],
     "retry": {
      "q": "Our flight ___ in Rome at three o'clock tomorrow.",
      "opts": [
       {
        "t": "arrives",
        "ok": true,
        "why": "Рейс по расписанию — Present Simple, даже о завтра: *arrives*."
       },
       {
        "t": "arrived",
        "why": "*arrived* — прошедшее время. А речь о завтра: *arrives*."
       },
       {
        "t": "arrive",
        "why": "our flight — it: нужен *-s*: arrives."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Глаголы расписания",
   "say": "Соедини русское и английское слово.",
   "hint": "leave / depart — уезжать; arrive — приезжать; start / begin — начинаться; finish / end — заканчиваться.",
   "items": [
    {
     "pairs": [
      {
       "l": "отправляется",
       "r": "leaves",
       "why": "leave — уходить, отправляться."
      },
      {
       "l": "прибывает",
       "r": "arrives",
       "why": "arrive — прибывать."
      },
      {
       "l": "начинается",
       "r": "starts",
       "why": "start — начинаться."
      },
      {
       "l": "заканчивается",
       "r": "finishes",
       "why": "finish — заканчиваться."
      },
      {
       "l": "открывается",
       "r": "opens",
       "why": "open — открываться."
      },
      {
       "l": "закрывается",
       "r": "closes",
       "why": "close — закрываться."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "отправляется",
        "r": "departs",
        "why": "depart — отправляться (так пишут в расписаниях)."
       },
       {
        "l": "прибывает",
        "r": "arrives",
        "why": "arrive — прибывать."
       },
       {
        "l": "начинается",
        "r": "begins",
        "why": "begin — начинаться."
       },
       {
        "l": "заканчивается",
        "r": "ends",
        "why": "end — заканчиваться."
       },
       {
        "l": "открывается",
        "r": "opens",
        "why": "open — открываться."
       },
       {
        "l": "закрывается",
        "r": "closes",
        "why": "close — закрываться."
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
   "hint": "По расписанию — Present Simple, даже о завтра: The bus *leaves* at 7 tomorrow. it / the train — с -s; they / the shops — без -s.",
   "items": [
    {
     "q": "The next train to Oxford ___ (leave) at 6:45 tomorrow morning.",
     "answers": [
      "leaves"
     ],
     "why": "По расписанию — Present Simple. the train — it: *leaves*.",
     "wrong": [
      {
       "a": [
        "leave"
       ],
       "why": "the train — it: нужен *-s*: leaves."
      },
      {
       "a": [
        "left"
       ],
       "why": "*left* — прошедшее. А поезд уходит завтра: *leaves*."
      },
      {
       "a": [
        "is leaving"
       ],
       "why": "Так говорят о своих планах. О поезде по расписанию — Present Simple: *leaves*."
      }
     ],
     "other": "По расписанию — Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "Our maths exam ___ (begin) at nine on Friday.",
      "answers": [
       "begins"
      ],
      "why": "По расписанию — Present Simple. the exam — it: *begins*.",
      "wrong": [
       {
        "a": [
         "begin"
        ],
        "why": "our exam — it: нужен *-s*: begins."
       },
       {
        "a": [
         "began",
         "begun"
        ],
        "why": "Это прошедшее. А экзамен в пятницу: *begins*."
       },
       {
        "a": [
         "is beginning"
        ],
        "why": "Экзамен по расписанию — Present Simple: *begins*."
       }
      ],
      "other": "По расписанию — Present Simple: глагол или глагол + s/es."
     }
    },
    {
     "q": "The swimming lessons ___ (start) next Monday.",
     "answers": [
      "start"
     ],
     "why": "По расписанию — Present Simple. the lessons — they: *start*.",
     "wrong": [
      {
       "a": [
        "starts"
       ],
       "why": "the lessons — их несколько (they): без -s, *start*."
      },
      {
       "a": [
        "started"
       ],
       "why": "*started* — прошедшее. А это next Monday: *start*."
      }
     ],
     "other": "По расписанию — Present Simple: глагол или глагол + s/es.",
     "retry": {
      "q": "The holidays ___ (finish) next Wednesday.",
      "answers": [
       "finish"
      ],
      "why": "По расписанию — Present Simple. the holidays — they: *finish*.",
      "wrong": [
       {
        "a": [
         "finishes"
        ],
        "why": "the holidays — they: без окончания, *finish*."
       },
       {
        "a": [
         "finished"
        ],
        "why": "*finished* — прошедшее. А это next Wednesday: *finish*."
       }
      ],
      "other": "По расписанию — Present Simple: глагол или глагол + s/es."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Читаем расписание",
   "say": "Посмотри на расписание и проверь утверждения.",
   "hint": "Сверяй время в расписании и в предложении.",
   "items": [
    {
     "q": "*Экскурсия в Лондон, завтра:* 7:30 — автобус отправляется от школы · 10:00 — прибытие в Лондон · 10:30 — экскурсия по Тауэру · 13:00 — обед · 18:00 — автобус отправляется обратно.",
     "rows": [
      {
       "s": "The coach leaves the school at 7:30.",
       "ok": true,
       "why": "7:30 — автобус отправляется. Верно.",
       "brief": "Да, в 7:30."
      },
      {
       "s": "The coach arrives in London at 10:30.",
       "ok": false,
       "why": "В Лондон прибывают в *10:00*. В 10:30 начинается экскурсия.",
       "brief": "Нет, в 10:00."
      },
      {
       "s": "The tour of the Tower starts at 10:30.",
       "ok": true,
       "why": "10:30 — экскурсия по Тауэру. Верно.",
       "brief": "Да, в 10:30."
      },
      {
       "s": "Lunch begins at one o'clock.",
       "ok": true,
       "why": "13:00 — обед, это one o'clock. Верно.",
       "brief": "Да, в час."
      },
      {
       "s": "The coach leaves London at 8 pm.",
       "ok": false,
       "why": "Обратно автобус уходит в *18:00* — 6 pm.",
       "brief": "Нет, в 6 pm."
      }
     ],
     "why": "О будущем по расписанию — Present Simple: leaves, arrives, starts, begins.",
     "retry": {
      "q": "*Музыкальный фестиваль, суббота:* 11:00 — открытие ворот · 12:00 — первый концерт · 15:00 — мастер-класс по гитаре · 21:00 — фестиваль закрывается.",
      "rows": [
       {
        "s": "The gates open at eleven.",
        "ok": true,
        "why": "11:00 — открытие ворот. Верно.",
        "brief": "Да, в 11."
       },
       {
        "s": "The first concert starts at ten.",
        "ok": false,
        "why": "Первый концерт в *12:00*.",
        "brief": "Нет, в 12."
       },
       {
        "s": "The guitar workshop begins at three o'clock.",
        "ok": true,
        "why": "15:00 — мастер-класс, это three o'clock. Верно.",
        "brief": "Да, в три."
       },
       {
        "s": "The festival closes at nine in the evening.",
        "ok": true,
        "why": "21:00 — это nine in the evening. Верно.",
        "brief": "Да, в 21:00."
       },
       {
        "s": "The festival finishes at midnight.",
        "ok": false,
        "why": "Фестиваль закрывается в *21:00*, а не в полночь.",
        "brief": "Нет, в 21:00."
       }
      ],
      "why": "О будущем по программе — Present Simple: open, starts, begins, closes."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Успеть на поезд",
   "hint": "По расписанию — Present Simple, даже о завтра: The bus *leaves* at 7 tomorrow. it / the train — с -s; they / the shops — без -s.",
   "items": [
    {
     "names": [
      "Emma",
      "Dad"
     ],
     "scene": "Эмма и папа едут к бабушке на день рождения и торопятся на вокзал.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, hurry up! Our train ___ at 9:20!",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "Поезд по расписанию; the train — it: *leaves*."
        },
        {
         "t": "leave",
         "why": "our train — it: нужен *-s*: leaves."
        },
        {
         "t": "is leave",
         "why": "*is* перед глаголом не нужен: в Present Simple просто глагол. It *leaves*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry, we've got time. What time do we get to Edinburgh?"
      },
      {
       "who": 0,
       "t": "The train ___ at half past one.",
       "opts": [
        {
         "t": "arrives",
         "ok": true,
         "why": "По расписанию; it: *arrives*."
        },
        {
         "t": "arrived",
         "why": "*arrived* — прошедшее. Поезд ещё не уехал: *arrives*."
        },
        {
         "t": "arrive",
         "why": "the train — it: нужен *-s*: arrives."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Grandma's party?"
      },
      {
       "who": 0,
       "t": "It ___ at four, so we've got lots of time.",
       "opts": [
        {
         "t": "starts",
         "ok": true,
         "why": "По программе; it: *starts*."
        },
        {
         "t": "start",
         "why": "it — нужен *-s*: starts."
        },
        {
         "t": "started",
         "why": "*started* — прошедшее. Праздник ещё впереди: *starts*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good. I want to buy flowers. When do the shops close?"
      },
      {
       "who": 0,
       "t": "On Saturdays they ___ at six.",
       "opts": [
        {
         "t": "close",
         "ok": true,
         "why": "the shops — they: *close*."
        },
        {
         "t": "closes",
         "why": "they — без -s: close."
        },
        {
         "t": "are close",
         "why": "*are* перед глаголом не нужен. They *close*."
        }
       ]
      }
     ],
     "why": "Поезда, праздники, магазины по расписанию — Present Simple: leaves, arrives, starts, close.",
     "retry": {
      "names": [
       "Jack",
       "Lily"
      ],
      "scene": "Джек и Лили собираются вечером в кино.",
      "lines": [
       {
        "who": 0,
        "t": "Do you want to see the new superhero film tonight?"
       },
       {
        "who": 1,
        "t": "Sure! What time is it on?"
       },
       {
        "who": 0,
        "t": "It ___ at 7:45.",
        "opts": [
         {
          "t": "starts",
          "ok": true,
          "why": "Сеанс по расписанию; it: *starts*."
         },
         {
          "t": "start",
          "why": "it — нужен *-s*: starts."
         },
         {
          "t": "is start",
          "why": "*is* перед глаголом не нужен: в Present Simple просто глагол. It *starts*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And when does it finish?"
       },
       {
        "who": 0,
        "t": "It ___ at ten past ten.",
        "opts": [
         {
          "t": "finishes",
          "ok": true,
          "why": "После -sh → -es: *finishes*."
         },
         {
          "t": "finishs",
          "why": "После -sh пишем *-es*: finishes."
         },
         {
          "t": "finish",
          "why": "it — нужно окончание: finishes."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. How do we get there?"
       },
       {
        "who": 0,
        "t": "The number 12 bus ___ from the square at seven.",
        "opts": [
         {
          "t": "leaves",
          "ok": true,
          "why": "Автобус по расписанию; it: *leaves*."
         },
         {
          "t": "left",
          "why": "*left* — прошедшее. А автобус будет вечером: *leaves*."
         },
         {
          "t": "leave",
          "why": "the bus — it: нужен *-s*: leaves."
         }
        ]
       },
       {
        "who": 1,
        "t": "Perfect. And the café near the cinema ___ at eleven, so we can have a milkshake after the film!",
        "opts": [
         {
          "t": "closes",
          "ok": true,
          "why": "Кафе по расписанию; it: *closes*."
         },
         {
          "t": "close",
          "why": "the café — it: нужен *-s*: closes."
         },
         {
          "t": "closed",
          "why": "*closed* — прошедшее. А речь о сегодняшнем вечере: *closes*."
         }
        ]
       }
      ],
      "why": "Фильмы, автобусы, кафе по расписанию — Present Simple: starts, finishes, leaves, closes."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "По расписанию — Present Simple, даже о завтра: The bus *leaves* at 7 tomorrow. it / the train — с -s; they / the shops — без -s.",
   "items": [
    {
     "ru": "Завтра поезд прибывает в Манчестер в десять часов.",
     "words": [
      "the",
      "train",
      "arrives",
      "in",
      "Manchester",
      "at",
      "ten",
      "o'clock",
      "tomorrow"
     ],
     "extra": [
      "arrived"
     ],
     "answer": "The train arrives in Manchester at ten o'clock tomorrow.",
     "alt": [
      "Tomorrow the train arrives in Manchester at ten o'clock.",
      "The train arrives in Manchester tomorrow at ten o'clock."
     ],
     "why": "По расписанию, даже о завтра: *arrives*.",
     "extraWhy": {
      "arrived": "*arrived* — прошедшее. А это завтра: arrives."
     },
     "other": "The train + arrives + in где + at во сколько + tomorrow.",
     "retry": {
      "ru": "Выставка открывается в следующий понедельник.",
      "words": [
       "the",
       "exhibition",
       "opens",
       "next",
       "Monday"
      ],
      "extra": [
       "opened"
      ],
      "answer": "The exhibition opens next Monday.",
      "alt": [
       "Next Monday the exhibition opens."
      ],
      "why": "По программе, о будущем: *opens*.",
      "extraWhy": {
       "opened": "*opened* — прошедшее. А это next Monday: opens."
      },
      "other": "The exhibition + opens + next Monday."
     }
    },
    {
     "ru": "Наш урок биологии начинается в 8:30.",
     "words": [
      "our",
      "biology",
      "lesson",
      "starts",
      "at",
      "8:30"
     ],
     "extra": [
      "start"
     ],
     "answer": "Our biology lesson starts at 8:30.",
     "why": "Урок по расписанию; the lesson — it: *starts*.",
     "extraWhy": {
      "start": "our lesson — it: нужен *-s*: starts."
     },
     "other": "Our biology lesson + starts + at 8:30.",
     "retry": {
      "ru": "Концерт заканчивается в 11 вечера.",
      "words": [
       "the",
       "concert",
       "finishes",
       "at",
       "11",
       "pm"
      ],
      "extra": [
       "finish"
      ],
      "answer": "The concert finishes at 11 pm.",
      "why": "Концерт по программе; it: *finishes*.",
      "extraWhy": {
       "finish": "the concert — it: нужно окончание: finishes."
      },
      "other": "The concert + finishes + at 11 pm."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди расписание",
   "hint": "Расписание — это то, что назначено на время: отправляется, прибывает, начинается, закрывается.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о будущем по расписанию.",
     "text": "Hi Sam, I can't wait for our school trip! The coach leaves at eight tomorrow. We arrive at the zoo at ten, and the dolphin show starts at eleven. I love dolphins! The zoo closes at five.",
     "ok": [
      11,
      16,
      26,
      34
     ],
     "notes": {
      "11": "Верно: автобус по расписанию.",
      "16": "Верно: прибываем по расписанию поездки.",
      "26": "Верно: шоу по программе.",
      "34": "Верно: зоопарк закрывается по расписанию.",
      "4": "Это не расписание — это чувства (не могу дождаться).",
      "30": "love — «обожаю», это не расписание."
     },
     "why": "По расписанию: leaves, arrive, starts, closes. can't wait и love — чувства, а не расписание.",
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о будущем по расписанию.",
      "text": "Dear Grandma, our holiday starts on Saturday! Our plane takes off at six in the morning. It lands in Malaga at ten. I really like flying. We can't wait!",
      "ok": [
       4,
       9,
       17
      ],
      "notes": {
       "4": "Верно: отпуск начинается в субботу по плану поездки.",
       "9": "Верно: самолёт взлетает по расписанию.",
       "17": "Верно: приземляется по расписанию.",
       "24": "like — «нравится», это не расписание.",
       "28": "Это не расписание — это чувства."
      },
      "why": "По расписанию: starts, takes off, lands. like и can't wait — чувства, а не расписание."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Было — будет",
   "say": "Перепиши про будущее, начиная так, как указано.",
   "hint": "По расписанию — Present Simple, даже о завтра: The bus *leaves* at 7 tomorrow. it / the train — с -s; they / the shops — без -s.",
   "items": [
    {
     "src": "Yesterday the film started at 7.",
     "task": "Перепиши про завтра: Tomorrow the film …",
     "answers": [
      "Tomorrow the film starts at 7."
     ],
     "why": "Завтра по расписанию — Present Simple: *starts*.",
     "wrong": [
      {
       "a": [
        "Tomorrow the film started at 7."
       ],
       "why": "started — прошедшее. О завтрашнем сеансе: *starts*."
      },
      {
       "a": [
        "Tomorrow the film start at 7."
       ],
       "why": "the film — it: нужен *-s*: starts."
      }
     ],
     "other": "О будущем по расписанию — Present Simple.",
     "retry": {
      "src": "Last Friday the train left at 6:30.",
      "task": "Перепиши про следующую пятницу: Next Friday the train …",
      "answers": [
       "Next Friday the train leaves at 6:30."
      ],
      "why": "Будущее по расписанию — Present Simple: *leaves*.",
      "wrong": [
       {
        "a": [
         "Next Friday the train left at 6:30."
        ],
        "why": "left — прошедшее. О следующей пятнице: *leaves*."
       },
       {
        "a": [
         "Next Friday the train leave at 6:30."
        ],
        "why": "the train — it: нужен *-s*: leaves."
       }
      ],
      "other": "О будущем по расписанию — Present Simple."
     }
    },
    {
     "src": "Last year the summer camp began on 1st June.",
     "task": "Перепиши про следующий год: Next year the summer camp …",
     "answers": [
      "Next year the summer camp begins on 1st June."
     ],
     "why": "По программе — Present Simple: *begins*.",
     "wrong": [
      {
       "a": [
        "Next year the summer camp began on 1st June."
       ],
       "why": "began — прошедшее. О следующем годе: *begins*."
      },
      {
       "a": [
        "Next year the summer camp begin on 1st June."
       ],
       "why": "the camp — it: нужен *-s*: begins."
      }
     ],
     "other": "О будущем по расписанию — Present Simple.",
     "retry": {
      "src": "Yesterday the shops closed at five.",
      "task": "Перепиши про завтра: Tomorrow the shops …",
      "answers": [
       "Tomorrow the shops close at five."
      ],
      "why": "По расписанию — Present Simple; the shops — they: *close*.",
      "wrong": [
       {
        "a": [
         "Tomorrow the shops closed at five."
        ],
        "why": "closed — прошедшее. О завтра: *close*."
       },
       {
        "a": [
         "Tomorrow the shops closes at five."
        ],
        "why": "the shops — they: без -s, *close*."
       }
      ],
      "other": "О будущем по расписанию — Present Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "По расписанию — Present Simple, даже о завтра: The bus *leaves* at 7 tomorrow. it / the train — с -s; they / the shops — без -s.",
   "items": [
    {
     "s": "Hurry! The match start in ten minutes.",
     "bad": 3,
     "fix": [
      "starts"
     ],
     "why": "the match — it: *starts*.",
     "wrong": [
      {
       "a": [
        "started"
       ],
       "why": "started — прошедшее. Матч ещё впереди: *starts*."
      }
     ],
     "pick": {
      "6": "in ten minutes — «через десять минут», верно."
     },
     "retry": {
      "s": "Our plane land at midnight.",
      "bad": 2,
      "fix": [
       "lands"
      ],
      "why": "our plane — it: *lands*.",
      "wrong": [
       {
        "a": [
         "landed"
        ],
        "why": "landed — прошедшее. Самолёт ещё в пути: *lands*."
       }
      ],
      "pick": {
       "4": "at midnight — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "The trains to Brighton leaves every hour.",
     "bad": 4,
     "fix": [
      "leave"
     ],
     "why": "the trains — их много (they): без -s, *leave*.",
     "wrong": [
      {
       "a": [
        "left"
       ],
       "why": "Это расписание: Present Simple, *leave*."
      }
     ],
     "pick": {
      "5": "every hour — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "The shops opens at nine tomorrow.",
      "bad": 2,
      "fix": [
       "open"
      ],
      "why": "the shops — they: без -s, *open*.",
      "wrong": [
       {
        "a": [
         "opened"
        ],
        "why": "opened — прошедшее. А речь о завтра: *open*."
       }
      ],
      "pick": {
       "5": "tomorrow с Present Simple о расписании — верно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Расписание: поезда, фильмы, уроки, музеи — что назначено на время.",
   "items": [
    {
     "q": "Четыре предложения — о будущем по расписанию. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "The train leaves at 5:30 tomorrow.",
       "why": "Подходит: поезд по расписанию, завтра."
      },
      {
       "t": "The film starts at eight tonight.",
       "why": "Подходит: сеанс по расписанию, сегодня вечером."
      },
      {
       "t": "The museum opens at ten on Sunday.",
       "why": "Подходит: музей по расписанию, в воскресенье."
      },
      {
       "t": "My brother loves trains.",
       "ok": true,
       "why": "Лишнее: это не расписание и не будущее — брат любит поезда всегда."
      },
      {
       "t": "Our flight arrives at noon tomorrow.",
       "why": "Подходит: рейс по расписанию, завтра."
      }
     ],
     "why": "Будущее по расписанию: leaves, starts, opens, arrives. loves — постоянное, не расписание.",
     "retry": {
      "q": "Четыре предложения — о будущем по расписанию. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "The concert begins at 7 pm on Friday.",
        "why": "Подходит: концерт по программе, в пятницу."
       },
       {
        "t": "The bus departs in five minutes.",
        "why": "Подходит: автобус по расписанию, через пять минут."
       },
       {
        "t": "I live near the station.",
        "ok": true,
        "why": "Лишнее: это не расписание — где я живу постоянно."
       },
       {
        "t": "The lesson finishes at 10:15.",
        "why": "Подходит: урок по расписанию."
       },
       {
        "t": "The shop closes early tomorrow.",
        "why": "Подходит: магазин по расписанию, завтра."
       }
      ],
      "why": "Будущее по расписанию: begins, departs, finishes, closes. live — постоянное, не расписание."
     }
    }
   ]
  }
 ]
};
