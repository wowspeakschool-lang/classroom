/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-simple-schedules",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Simple",
 "title": "The train leaves at 6: расписания и программы",
 "video": "10+/Present Simple for schedules and timetables.mp4",
 "memo": {
  "rule": "Расписания и программы — Present Simple, даже когда речь о *будущем*: поезд отправляется завтра в 6, фильм начинается в 8. Время назначено заранее, и от нас оно не зависит.",
  "table": {
   "head": [
    "Что",
    "Пример"
   ],
   "rows": [
    [
     "транспорт",
     "The train leave{o:s} at 6.15 tomorrow.\nПоезд отправляется завтра в 6:15."
    ],
    [
     "кино, театр, концерт",
     "The play start{o:s} at 8 pm.\nСпектакль начинается в 8 вечера."
    ],
    [
     "музеи, магазины, уроки",
     "The museum open{o:s} at 10 on Saturday.\nМузей в субботу открывается в 10."
    ],
    [
     "программа праздника",
     "The parade begin{o:s} at noon, and the fireworks start at 9.\nПарад начинается в полдень, а салют — в 9."
    ]
   ]
  },
  "tables": [
   {
    "title": "Глаголы расписаний",
    "head": [
     "Глагол",
     "he / she / it",
     "По-русски"
    ],
    "rows": [
     [
      "leave / depart",
      "leave{o:s} / depart{o:s}",
      "отправляется"
     ],
     [
      "arrive / land",
      "arrive{o:s} / land{o:s}",
      "прибывает / садится"
     ],
     [
      "start / begin",
      "start{o:s} / begin{o:s}",
      "начинается"
     ],
     [
      "finish / end",
      "finish{o:es} / end{o:s}",
      "заканчивается"
     ],
     [
      "open / close",
      "open{o:s} / close{o:s}",
      "открывается / закрывается"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The train leave at 6.15.",
    "good": "The train leaves at 6.15.",
    "why": "*the train* — it: глагол с *-s*."
   },
   {
    "bad": "The concert is start at 8.",
    "good": "The concert starts at 8.",
    "why": "В Present Simple перед глаголом нет *is*."
   },
   {
    "bad": "The shops opens at 9.",
    "good": "The shops open at 9.",
    "why": "*the shops* — they: без *-s*."
   }
  ],
  "remember": "Поезд, самолёт, фильм, урок, магазин, программа праздника — у них *расписание*: Present Simple. Даже с *tomorrow* и *next Monday*: The bus leave{o:s} at 7 tomorrow.",
  "note": "Спросить о расписании: *What time does* the film *start*? *When does* the train *leave*?",
  "examples": [
   {
    "en": "The carnival parade starts at 11 am on Saturday.",
    "ru": "Карнавальное шествие начинается в субботу в 11 утра."
   },
   {
    "en": "Our flight takes off at 7.30 tomorrow morning.",
    "ru": "Наш самолёт вылетает завтра в 7:30 утра."
   },
   {
    "en": "The Christmas market closes at 9 pm.",
    "ru": "Рождественская ярмарка закрывается в 9 вечера."
   },
   {
    "en": "The buses to the festival run every twenty minutes.",
    "ru": "Автобусы на фестиваль ходят каждые двадцать минут."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "По расписанию",
   "hint": "Расписание — Present Simple, даже про будущее. Одна вещь (the train, the film) — V-s, много (the shops, the buses) — V. Перед глаголом не нужно is / are.",
   "items": [
    {
     "q": "Hurry up! The train to Brighton ___ in ten minutes.",
     "opts": [
      {
       "t": "leaves",
       "why": "Расписание поездов — Present Simple; *the train* — it: *leaves*.",
       "ok": true
      },
      {
       "t": "leave",
       "why": "*the train* — it: нужно окончание — *leaves*."
      },
      {
       "t": "is leave",
       "why": "В Present Simple перед глаголом не ставят *is*: *leaves*."
      }
     ],
     "retry": {
      "q": "Our flight to Rome ___ off at 7.30 tomorrow morning.",
      "opts": [
       {
        "t": "takes",
        "why": "Расписание рейсов — Present Simple; *our flight* — it: *takes off*.",
        "ok": true
       },
       {
        "t": "take",
        "why": "*our flight* — it: нужно окончание — *takes*."
       },
       {
        "t": "is take",
        "why": "В Present Simple перед глаголом не ставят *is*: *takes off*."
       }
      ]
     }
    },
    {
     "q": "The school concert ___ at 6 pm next Friday.",
     "opts": [
      {
       "t": "starts",
       "why": "Программа концерта — Present Simple, даже про следующую пятницу: *starts*.",
       "ok": true
      },
      {
       "t": "start",
       "why": "*the school concert* — it: нужно окончание — *starts*."
      },
      {
       "t": "starting",
       "why": "Одна *-ing* форма не может быть сказуемым. Расписание — Present Simple: *starts*."
      }
     ],
     "retry": {
      "q": "The New Year party at the club ___ at 9 pm.",
      "opts": [
       {
        "t": "begins",
        "why": "Программа вечера — Present Simple; *the party* — it: *begins*.",
        "ok": true
       },
       {
        "t": "begin",
        "why": "*the party* — it: нужно окончание — *begins*."
       },
       {
        "t": "beginning",
        "why": "Одна *-ing* форма не может быть сказуемым. Расписание — Present Simple: *begins*."
       }
      ]
     }
    },
    {
     "q": "The museum shops ___ at 5 pm on Sundays.",
     "opts": [
      {
       "t": "close",
       "why": "Часы работы — расписание; *the museum shops* — they: *close*.",
       "ok": true
      },
      {
       "t": "closes",
       "why": "*shops* — их много (they): окончание не нужно — *close*."
      },
      {
       "t": "are close",
       "why": "В Present Simple перед глаголом не ставят *are*: *close*."
      }
     ],
     "retry": {
      "q": "The buses to the festival ___ every twenty minutes.",
      "opts": [
       {
        "t": "run",
        "why": "Расписание автобусов — Present Simple; *the buses* — they: *run*.",
        "ok": true
       },
       {
        "t": "runs",
        "why": "*the buses* — их много (they): окончание не нужно — *run*."
       },
       {
        "t": "are run",
        "why": "В Present Simple перед глаголом не ставят *are*: *run*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в Present Simple.",
   "hint": "Расписание — Present Simple. Одна вещь — V-s (-es), много — V. Перед глаголом не нужно is / are.",
   "items": [
    {
     "q": "The carnival parade ___ at 11 am on Saturday. (start)",
     "answers": [
      "starts"
     ],
     "why": "Программа праздника — Present Simple; *the parade* — it: *starts*.",
     "wrong": [
      {
       "a": [
        "start"
       ],
       "why": "*the parade* — it: нужно окончание — *starts*."
      },
      {
       "a": [
        "is start",
        "is starting"
       ],
       "why": "Перед глаголом в Present Simple не ставят *is*, а *is …-ing* — другое время. Для программы праздника нужен Present Simple: *starts*."
      }
     ],
     "other": "Одна вещь — V-s.",
     "retry": {
      "q": "The fireworks show ___ at 10 pm tomorrow. (begin)",
      "answers": [
       "begins"
      ],
      "why": "Программа праздника — Present Simple, даже с *tomorrow*; *the show* — it: *begins*.",
      "wrong": [
       {
        "a": [
         "begin"
        ],
        "why": "*the fireworks show* — одно шоу (it): нужно окончание — *begins*."
       },
       {
        "a": [
         "is begin",
         "is beginning"
        ],
        "why": "Перед глаголом в Present Simple не ставят *is*, а *is …-ing* — другое время. Для программы праздника нужен Present Simple: *begins*."
       }
      ],
      "other": "Одна вещь — V-s."
     }
    },
    {
     "q": "The Christmas market ___ at 9 pm every day. (close)",
     "answers": [
      "closes"
     ],
     "why": "Часы работы — расписание; *the market* — it: *closes*.",
     "wrong": [
      {
       "a": [
        "close"
       ],
       "why": "*the Christmas market* — it: нужно окончание — *closes*."
      },
      {
       "a": [
        "closees"
       ],
       "why": "*close* уже кончается на *-e* — добавляем только *-s*: *closes*."
      }
     ],
     "other": "Одна вещь — V-s.",
     "retry": {
      "q": "The film ___ at 10.30, so we'll be home by 11. (finish)",
      "answers": [
       "finishes"
      ],
      "why": "Расписание сеансов — Present Simple; после *-sh* — *-es*: *finishes*.",
      "wrong": [
       {
        "a": [
         "finishs"
        ],
        "why": "После *-sh* пишем *-es*: *finishes*."
       },
       {
        "a": [
         "finish"
        ],
        "why": "*the film* — it: нужно окончание — *finishes*."
       }
      ],
      "other": "Одна вещь — V-es после -sh."
     }
    },
    {
     "q": "Our plane ___ in Paris at 3.15 pm. (arrive)",
     "answers": [
      "arrives"
     ],
     "why": "Расписание рейсов — Present Simple; *our plane* — it: *arrives*.",
     "wrong": [
      {
       "a": [
        "arrive"
       ],
       "why": "*our plane* — it: нужно окончание — *arrives*."
      },
      {
       "a": [
        "is arrive"
       ],
       "why": "В Present Simple перед глаголом не ставят *is*: *arrives*."
      }
     ],
     "other": "Одна вещь — V-s.",
     "retry": {
      "q": "The last bus ___ the city centre at midnight. (leave)",
      "answers": [
       "leaves"
      ],
      "why": "Расписание автобусов — Present Simple; *the last bus* — it: *leaves*.",
      "wrong": [
       {
        "a": [
         "leave"
        ],
        "why": "*the last bus* — it: нужно окончание — *leaves*."
       },
       {
        "a": [
         "is leave"
        ],
        "why": "В Present Simple перед глаголом не ставят *is*: *leaves*."
       }
      ],
      "other": "Одна вещь — V-s."
     }
    },
    {
     "q": "The boat trips ___ at 10 am and 2 pm. (depart)",
     "answers": [
      "depart"
     ],
     "why": "Расписание — Present Simple; *the boat trips* — they: *depart*.",
     "wrong": [
      {
       "a": [
        "departs"
       ],
       "why": "*the boat trips* — их много (they): окончание не нужно — *depart*."
      }
     ],
     "other": "Много — без окончания.",
     "retry": {
      "q": "Our English lessons ___ at 8.30 on Mondays. (start)",
      "answers": [
       "start"
      ],
      "why": "Школьное расписание — Present Simple; *our lessons* — they: *start*.",
      "wrong": [
       {
        "a": [
         "starts"
        ],
        "why": "*our English lessons* — их много (they): окончание не нужно — *start*."
       }
      ],
      "other": "Много — без окончания."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Завтра или каждый день?",
   "say": "Все предложения — Present Simple. Но о каком времени они? Разложи по столбикам.",
   "hint": "Ищи слова времени: tomorrow, tonight, next…, on Saturday — одно событие в будущем. every…, every day — так бывает всегда.",
   "items": [
    {
     "cols": [
      "Расписание на будущее: tomorrow, next…",
      "Расписание на каждый день: every…"
     ],
     "why": "Present Simple расписаний говорит и о будущем (tomorrow, next…, on Saturday), и о том, что повторяется всегда (every day).",
     "cards": [
      {
       "t": "The museum opens at 10 tomorrow.",
       "c": 0,
       "why": "*tomorrow* — одно событие в будущем."
      },
      {
       "t": "The museum opens at 10 every day.",
       "c": 1,
       "why": "*every day* — так каждый день."
      },
      {
       "t": "Our train leaves at 6 next Monday.",
       "c": 0,
       "why": "*next Monday* — одно событие в будущем."
      },
      {
       "t": "The bakery closes at 7 every evening.",
       "c": 1,
       "why": "*every evening* — так каждый вечер."
      },
      {
       "t": "The match starts at 3 pm on Saturday.",
       "c": 0,
       "why": "*on Saturday* (в эту субботу) — одно событие в будущем."
      },
      {
       "t": "School starts at 8.30 every morning.",
       "c": 1,
       "why": "*every morning* — так каждое утро."
      }
     ],
     "retry": {
      "cols": [
       "Расписание на будущее: tomorrow, next…",
       "Расписание на каждый день: every…"
      ],
      "why": "Present Simple расписаний говорит и о будущем (tonight, tomorrow, next…), и о том, что повторяется всегда (every day).",
      "cards": [
       {
        "t": "The concert begins at 7 tonight.",
        "c": 0,
        "why": "*tonight* — одно событие сегодня вечером."
       },
       {
        "t": "The shop opens at 8 every day.",
        "c": 1,
        "why": "*every day* — так каждый день."
       },
       {
        "t": "Our flight lands at 9.40 tomorrow.",
        "c": 0,
        "why": "*tomorrow* — одно событие в будущем."
       },
       {
        "t": "The last bus leaves at 11.30 every night.",
        "c": 1,
        "why": "*every night* — так каждый вечер."
       },
       {
        "t": "The festival ends next Sunday.",
        "c": 0,
        "why": "*next Sunday* — одно событие в будущем."
       },
       {
        "t": "Lessons finish at 3 pm every day.",
        "c": 1,
        "why": "*every day* — так каждый день."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фестиваль фонарей",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Программа и расписание — Present Simple. Одна вещь (it) — V-s, много (they) — V.",
   "items": [
    {
     "names": [
      "Chloe",
      "Josh"
     ],
     "scene": "Хлоя и Джош в субботу едут на фестиваль фонарей и смотрят программу.",
     "lines": [
      {
       "who": 0,
       "t": "Have you seen the programme for the Lantern Festival?"
      },
      {
       "who": 1,
       "t": "Yes! The lantern parade ___ at 7 pm on Saturday.",
       "opts": [
        {
         "t": "starts",
         "why": "Программа праздника — Present Simple; *the parade* — it: *starts*.",
         "ok": true
        },
        {
         "t": "start",
         "why": "*the parade* — it: нужно окончание — *starts*."
        },
        {
         "t": "is start",
         "why": "В Present Simple перед глаголом не ставят *is*: *starts*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What time does our bus leave?"
      },
      {
       "who": 1,
       "t": "It ___ at 6.15 from the station.",
       "opts": [
        {
         "t": "leaves",
         "why": "Расписание автобуса — Present Simple; *it* — *leaves*.",
         "ok": true
        },
        {
         "t": "leave",
         "why": "*it* — нужно окончание: *leaves*."
        },
        {
         "t": "leaving",
         "why": "Одна *-ing* форма не может быть сказуемым. Расписание — *leaves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And when do the fireworks start?"
      },
      {
       "who": 1,
       "t": "They ___ at 9.30.",
       "opts": [
        {
         "t": "start",
         "why": "*they* (the fireworks) — без окончания: *start*.",
         "ok": true
        },
        {
         "t": "starts",
         "why": "*they* — окончание не нужно: *start*."
        },
        {
         "t": "are start",
         "why": "В Present Simple перед глаголом не ставят *are*: *start*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. And the last bus home?"
      },
      {
       "who": 1,
       "t": "It ___ at 11. Don't be late!",
       "opts": [
        {
         "t": "goes",
         "why": "*it* — окончание; после *-o* — *-es*: *goes*.",
         "ok": true
        },
        {
         "t": "go",
         "why": "*it* — нужно окончание: *goes*."
        },
        {
         "t": "gos",
         "why": "После *-o* пишем *-es*: *goes*."
        }
       ]
      }
     ],
     "why": "Расписание автобусов и программа праздника — Present Simple: it — V-s, they — V.",
     "retry": {
      "names": [
       "Holly",
       "Nick"
      ],
      "scene": "Холли и Ник едут на концерт в другой город и смотрят расписание.",
      "lines": [
       {
        "who": 0,
        "t": "When does our train leave on Friday?"
       },
       {
        "who": 1,
        "t": "It ___ at 4.20.",
        "opts": [
         {
          "t": "leaves",
          "why": "Расписание поездов — Present Simple; *it* — *leaves*.",
          "ok": true
         },
         {
          "t": "leave",
          "why": "*it* — нужно окончание: *leaves*."
         },
         {
          "t": "is leave",
          "why": "В Present Simple перед глаголом не ставят *is*: *leaves*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And when does it get to Manchester?"
       },
       {
        "who": 1,
        "t": "It ___ at 6.05.",
        "opts": [
         {
          "t": "arrives",
          "why": "Расписание — Present Simple; *it* — *arrives*.",
          "ok": true
         },
         {
          "t": "arrive",
          "why": "*it* — нужно окончание: *arrives*."
         },
         {
          "t": "arriving",
          "why": "Одна *-ing* форма не может быть сказуемым. Расписание — *arrives*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Perfect. What time does the concert start?"
       },
       {
        "who": 1,
        "t": "The doors ___ at 7, and the band starts at 8.",
        "opts": [
         {
          "t": "open",
          "why": "*the doors* — they: без окончания — *open*.",
          "ok": true
         },
         {
          "t": "opens",
          "why": "*the doors* — их много (they): окончание не нужно — *open*."
         },
         {
          "t": "opening",
          "why": "Одна *-ing* форма не может быть сказуемым. Расписание — *open*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the trains back?"
       },
       {
        "who": 1,
        "t": "The last train ___ at 11.45.",
        "opts": [
         {
          "t": "departs",
          "why": "Расписание — Present Simple; *the last train* — it: *departs*.",
          "ok": true
         },
         {
          "t": "depart",
          "why": "*the last train* — it: нужно окончание — *departs*."
         },
         {
          "t": "departes",
          "why": "*-es* — только после -ss, -sh, -ch, -x, -o. Здесь просто + s: *departs*."
         }
        ]
       }
      ],
      "why": "Расписание поездов и концерта — Present Simple: it — V-s, they — V."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение из слов. Слова не пропускай.",
   "hint": "Расписание — Present Simple: одна вещь — V-s, много — V. Время (at 7.30, tomorrow, on Monday) — в конце или в начале.",
   "items": [
    {
     "src": "the film / start / at 7.30 / tomorrow",
     "task": "Составь предложение в Present Simple.",
     "answers": [
      "The film starts at 7.30 tomorrow.",
      "Tomorrow the film starts at 7.30."
     ],
     "why": "Сеанс по расписанию — Present Simple; *the film* — it: *starts*.",
     "wrong": [
      {
       "a": [
        "The film start at 7.30 tomorrow."
       ],
       "why": "*the film* — it: нужно окончание — *starts*."
      },
      {
       "a": [
        "The film is start at 7.30 tomorrow."
       ],
       "why": "В Present Simple перед глаголом не ставят *is*: *starts*."
      },
      {
       "a": [
        "The film will start at 7.30 tomorrow."
       ],
       "why": "Так тоже можно сказать по-английски, но задание — Present Simple: для расписаний это самый естественный вариант — *starts*."
      }
     ],
     "other": "Начни так: The film starts …",
     "retry": {
      "src": "the bus / leave / at 8.15 / on Monday",
      "task": "Составь предложение в Present Simple.",
      "answers": [
       "The bus leaves at 8.15 on Monday.",
       "On Monday the bus leaves at 8.15."
      ],
      "why": "Расписание автобуса — Present Simple; *the bus* — it: *leaves*.",
      "wrong": [
       {
        "a": [
         "The bus leave at 8.15 on Monday."
        ],
        "why": "*the bus* — it: нужно окончание — *leaves*."
       },
       {
        "a": [
         "The bus is leave at 8.15 on Monday."
        ],
        "why": "В Present Simple перед глаголом не ставят *is*: *leaves*."
       },
       {
        "a": [
         "The bus will leave at 8.15 on Monday."
        ],
        "why": "Так тоже можно сказать по-английски, но задание — Present Simple: для расписаний это самый естественный вариант — *leaves*."
       }
      ],
      "other": "Начни так: The bus leaves …"
     }
    },
    {
     "src": "the shops / open / at 10 / on Sunday",
     "task": "Составь предложение в Present Simple.",
     "answers": [
      "The shops open at 10 on Sunday.",
      "On Sunday the shops open at 10."
     ],
     "why": "Часы работы — Present Simple; *the shops* — they: *open*.",
     "wrong": [
      {
       "a": [
        "The shops opens at 10 on Sunday."
       ],
       "why": "*the shops* — they: окончание не нужно — *open*."
      },
      {
       "a": [
        "The shops will open at 10 on Sunday."
       ],
       "why": "Так тоже можно сказать по-английски, но задание — Present Simple: для расписаний это самый естественный вариант — *open*."
      }
     ],
     "other": "Начни так: The shops open …",
     "retry": {
      "src": "the trains / run / every half hour / at the weekend",
      "task": "Составь предложение в Present Simple.",
      "answers": [
       "The trains run every half hour at the weekend.",
       "At the weekend the trains run every half hour."
      ],
      "why": "Расписание поездов — Present Simple; *the trains* — they: *run*.",
      "wrong": [
       {
        "a": [
         "The trains runs every half hour at the weekend."
        ],
        "why": "*the trains* — they: окончание не нужно — *run*."
       }
      ],
      "other": "Начни так: The trains run …"
     }
    },
    {
     "src": "our plane / land / in Madrid / at 2.40 pm",
     "task": "Составь предложение в Present Simple.",
     "answers": [
      "Our plane lands in Madrid at 2.40 pm.",
      "At 2.40 pm our plane lands in Madrid."
     ],
     "why": "Расписание рейсов — Present Simple; *our plane* — it: *lands*.",
     "wrong": [
      {
       "a": [
        "Our plane land in Madrid at 2.40 pm."
       ],
       "why": "*our plane* — it: нужно окончание — *lands*."
      },
      {
       "a": [
        "Our plane will land in Madrid at 2.40 pm."
       ],
       "why": "Так тоже можно сказать по-английски, но задание — Present Simple: для расписаний это самый естественный вариант — *lands*."
      }
     ],
     "other": "Начни так: Our plane lands …",
     "retry": {
      "src": "the school trip / begin / at 8 am / next Tuesday",
      "task": "Составь предложение в Present Simple.",
      "answers": [
       "The school trip begins at 8 am next Tuesday.",
       "Next Tuesday the school trip begins at 8 am."
      ],
      "why": "Программа поездки — Present Simple; *the school trip* — it: *begins*.",
      "wrong": [
       {
        "a": [
         "The school trip begin at 8 am next Tuesday."
        ],
        "why": "*the school trip* — it: нужно окончание — *begins*."
       },
       {
        "a": [
         "The school trip will begin at 8 am next Tuesday."
        ],
        "why": "Так тоже можно сказать по-английски, но задание — Present Simple: для расписаний это самый естественный вариант — *begins*."
       }
      ],
      "other": "Начни так: The school trip begins …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди расписание",
   "hint": "Ищи глаголы, которые говорят, когда что-то отправляется, прибывает, открывается, начинается — по расписанию.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о расписании.",
     "text": "Hi Emma! Here's the plan for Saturday. Our train leaves at 9.15 and arrives in Edinburgh at 11. The festival opens at 12, and the street show starts at 2. I can't wait!",
     "ok": [
      9,
      13,
      20,
      27
     ],
     "notes": {
      "32": "*can't wait* — «жду не дождусь»: это чувство, а не расписание."
     },
     "why": "Расписание: the train *leaves*, *arrives*, the festival *opens*, the show *starts* — Present Simple.",
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о расписании.",
      "text": "Dear Grandma, here is our plan for next week. Our coach leaves London at 7 am on Monday and gets to Bath at 10. Your town's Christmas market opens that evening, and the carol concert begins at 6. See you soon!",
      "ok": [
       11,
       19,
       28,
       35
      ],
      "notes": {
       "38": "*See you soon!* — «До скорой встречи!»: прощание, а не расписание."
      },
      "why": "Расписание: the coach *leaves*, *gets to*, the market *opens*, the concert *begins* — Present Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Найди её и исправь.",
   "hint": "Расписание — Present Simple. Одна вещь — V-s (-es), много — V.",
   "items": [
    {
     "s": "The ferry to the island leave at 8.30 tomorrow.",
     "bad": 5,
     "fix": [
      "leaves"
     ],
     "why": "*the ferry* — it: *leaves*.",
     "pick": {
      "8": "*tomorrow* на месте: расписание бывает и на завтра. Ошибка в глаголе."
     },
     "wrong": [
      {
       "a": [
        "leaving"
       ],
       "why": "Одна *-ing* форма не может быть сказуемым. Расписание — *leaves*."
      }
     ],
     "retry": {
      "s": "The art exhibition open next Saturday.",
      "bad": 3,
      "fix": [
       "opens"
      ],
      "why": "*the exhibition* — it: *opens*.",
      "pick": {
       "5": "*next Saturday* на месте: расписание бывает и на будущее. Ошибка в глаголе."
      },
      "wrong": [
       {
        "a": [
         "opening"
        ],
        "why": "Одна *-ing* форма не может быть сказуемым. Расписание — *opens*."
       }
      ]
     }
    },
    {
     "s": "The swimming lessons starts at 5 pm on Wednesdays.",
     "bad": 3,
     "fix": [
      "start"
     ],
     "why": "*the lessons* — they: *start*.",
     "pick": {
      "1": "*swimming lessons* — «уроки плавания», здесь всё верно. Ошибка в глаголе."
     },
     "wrong": [
      {
       "a": [
        "startes"
       ],
       "why": "*the lessons* — they: окончание не нужно совсем — *start*."
      }
     ],
     "retry": {
      "s": "The trains to the airport runs every ten minutes.",
      "bad": 5,
      "fix": [
       "run"
      ],
      "why": "*the trains* — they: *run*.",
      "pick": {
       "4": "*airport* на месте. Ошибка в глаголе: поездов много."
      },
      "wrong": [
       {
        "a": [
         "runes"
        ],
        "why": "*the trains* — they: окончание не нужно совсем — *run*."
       }
      ]
     }
    },
    {
     "s": "Hurry up! The film beginning in five minutes.",
     "bad": 4,
     "fix": [
      "begins"
     ],
     "why": "Расписание сеансов — Present Simple: *begins*.",
     "pick": {
      "7": "*in five minutes* — «через пять минут», здесь всё верно. Ошибка в глаголе."
     },
     "wrong": [
      {
       "a": [
        "begin"
       ],
       "why": "*the film* — it: нужно окончание — *begins*."
      }
     ],
     "retry": {
      "s": "Our flight arrive in New York at noon.",
      "bad": 2,
      "fix": [
       "arrives"
      ],
      "why": "*our flight* — it: *arrives*.",
      "pick": {
       "7": "*at noon* — «в полдень», здесь всё верно. Ошибка в глаголе."
      },
      "wrong": [
       {
        "a": [
         "arriving"
        ],
        "why": "Одна *-ing* форма не может быть сказуемым. Расписание — *arrives*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Расписание — когда что-то отправляется, прибывает, открывается, начинается, заканчивается.",
   "items": [
    {
     "q": "Какое предложение НЕ о расписании?",
     "cards": [
      {
       "t": "My dad loves old trains.",
       "ok": true,
       "why": "Это о том, что папа любит, — постоянный факт, а не расписание."
      },
      {
       "t": "The train leaves at 6.",
       "why": "Время отправления поезда — расписание."
      },
      {
       "t": "The film starts at 8.",
       "why": "Начало сеанса — расписание."
      },
      {
       "t": "The museum opens at 10.",
       "why": "Часы работы музея — расписание."
      },
      {
       "t": "The bus arrives at 7.15.",
       "why": "Время прибытия автобуса — расписание."
      }
     ],
     "why": "Расписания — время транспорта, сеансов, часы работы. Всё это — Present Simple.",
     "retry": {
      "q": "Какое предложение НЕ о расписании?",
      "cards": [
       {
        "t": "My sister lives in Paris.",
        "ok": true,
        "why": "Это о том, где живёт сестра, — постоянный факт, а не расписание."
       },
       {
        "t": "The concert begins at 7.",
        "why": "Начало концерта — расписание."
       },
       {
        "t": "The shop closes at 9.",
        "why": "Часы работы магазина — расписание."
       },
       {
        "t": "Our lesson finishes at 2.30.",
        "why": "Конец урока — школьное расписание."
       },
       {
        "t": "The plane takes off at 11.",
        "why": "Время вылета — расписание."
       }
      ],
      "why": "Расписания — время транспорта, концертов, уроков, часы работы. Всё это — Present Simple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Расписание — Present Simple, даже про будущее. it — V-s, they — V, перед глаголом нет is / are.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Расписание — Present Simple: it — V-s, they — V, без is / are перед глаголом.",
     "rows": [
      {
       "s": "The parade starts at 10 tomorrow.",
       "ok": true,
       "why": "Да: программа праздника — Present Simple, даже с *tomorrow*.",
       "brief": "Расписание на завтра — Present Simple."
      },
      {
       "s": "The bus leave at 7.45.",
       "ok": false,
       "why": "*the bus* — it: *leaves*.",
       "brief": "Правильно: leaves."
      },
      {
       "s": "Our train is arrive at noon.",
       "ok": false,
       "why": "Перед глаголом не нужно *is*: *Our train arrives at noon.*",
       "brief": "Правильно: arrives."
      },
      {
       "s": "The shops open at 9 on Saturday.",
       "ok": true,
       "why": "Да: *the shops* — they, без окончания.",
       "brief": "they — open."
      },
      {
       "s": "The festival ends next Sunday.",
       "ok": true,
       "why": "Да: программа фестиваля — Present Simple, даже про будущее.",
       "brief": "Программа — Present Simple."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Расписание — Present Simple: it — V-s, they — V, без is / are перед глаголом.",
      "rows": [
       {
        "s": "The concert begin at 8 pm.",
        "ok": false,
        "why": "*the concert* — it: *begins*.",
        "brief": "Правильно: begins."
       },
       {
        "s": "The ferry departs at 6.30 tomorrow.",
        "ok": true,
        "why": "Да: расписание парома — Present Simple, даже с *tomorrow*.",
        "brief": "Расписание на завтра — Present Simple."
       },
       {
        "s": "The lessons starts at 9.",
        "ok": false,
        "why": "*the lessons* — they: *start*, без окончания.",
        "brief": "Правильно: start."
       },
       {
        "s": "The museum closes at 5 on Fridays.",
        "ok": true,
        "why": "Да: часы работы — Present Simple; *the museum* — it.",
        "brief": "it — closes."
       },
       {
        "s": "Our flight lands at 10.20.",
        "ok": true,
        "why": "Да: расписание рейса — Present Simple.",
        "brief": "it — lands."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Расписание — Present Simple: кто/что + V или V-s + время. Время (tomorrow, on Sunday) — в конце или в начале.",
   "items": [
    {
     "ru": "Завтра поезд отправляется в 6 утра.",
     "words": [
      "the",
      "train",
      "leaves",
      "at",
      "6",
      "am",
      "tomorrow"
     ],
     "answer": "The train leaves at 6 am tomorrow.",
     "why": "Расписание — Present Simple, даже с *tomorrow*; *the train* — it: *leaves*.",
     "extra": [
      "leave"
     ],
     "extraWhy": {
      "leave": "*the train* — it: нужна форма с окончанием — *leaves*."
     },
     "alt": [
      "Tomorrow the train leaves at 6 am."
     ],
     "retry": {
      "ru": "Фильм начинается в 8 вечера.",
      "words": [
       "the",
       "film",
       "starts",
       "at",
       "8",
       "pm"
      ],
      "answer": "The film starts at 8 pm.",
      "why": "Расписание сеансов — Present Simple; *the film* — it: *starts*.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "В Present Simple перед глаголом не ставят *is*."
      }
     }
    },
    {
     "ru": "В воскресенье магазины открываются в 10.",
     "words": [
      "the",
      "shops",
      "open",
      "at",
      "10",
      "on",
      "Sunday"
     ],
     "answer": "The shops open at 10 on Sunday.",
     "why": "Часы работы — Present Simple; *the shops* — they: *open*.",
     "extra": [
      "opens"
     ],
     "extraWhy": {
      "opens": "*the shops* — they: окончание не нужно — *open*."
     },
     "alt": [
      "On Sunday the shops open at 10."
     ],
     "retry": {
      "ru": "Автобусы на фестиваль ходят каждые полчаса.",
      "words": [
       "the",
       "buses",
       "to",
       "the",
       "festival",
       "run",
       "every",
       "half",
       "hour"
      ],
      "answer": "The buses to the festival run every half hour.",
      "why": "Расписание автобусов — Present Simple; *the buses* — they: *run*.",
      "extra": [
       "runs"
      ],
      "extraWhy": {
       "runs": "*the buses* — they: окончание не нужно — *run*."
      }
     }
    }
   ]
  }
 ]
};
