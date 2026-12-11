/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-simple-timetables",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Simple",
 "title": "Present Simple: the play starts at 8:00",
 "video": "10+/Present Simple for schedules and timetables.mp4",
 "memo": {
  "rule": "Если будущее событие идёт *по расписанию или программе* (поезд, фильм, уроки, концерт), используем *Present Simple* — как и по-русски: «Поезд уходит завтра в 6».",
  "table": {
   "head": [
    "Что",
    "Пример"
   ],
   "rows": [
    [
     "Транспорт",
     "The train {b:leave}{o:s} at 6:15 {g:tomorrow}.\nПоезд отходит завтра в 6:15."
    ],
    [
     "Фильм, спектакль, концерт",
     "The play {b:start}{o:s} at 8:00.\nСпектакль начинается в 8:00."
    ],
    [
     "Уроки, программа",
     "Our classes {b:begin} on 1st September.\nЗанятия начинаются 1 сентября."
    ],
    [
     "Магазин, музей",
     "The museum {b:open}{o:s} at 10 {g:on Sunday}.\nВ воскресенье музей открывается в 10."
    ]
   ]
  },
  "tables": [
   {
    "title": "Глаголы расписаний",
    "head": [
     "Глагол",
     "Перевод"
    ],
    "rows": [
     [
      "start / begin",
      "начинаться"
     ],
     [
      "finish / end",
      "заканчиваться"
     ],
     [
      "leave",
      "отправляться, уходить"
     ],
     [
      "arrive",
      "прибывать"
     ],
     [
      "open / close",
      "открываться / закрываться"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The film is start at 7.",
    "good": "The film starts at 7.",
    "why": "Present Simple — просто глагол, без *is*."
   },
   {
    "bad": "The bus leave at 8:30.",
    "good": "The bus leaves at 8:30.",
    "why": "the bus — оно (it): нужен *-s*."
   },
   {
    "bad": "Our lessons finishes at 2.",
    "good": "Our lessons finish at 2.",
    "why": "lessons — их много (they): *без -s*."
   }
  ],
  "remember": "Расписание, программа, билет → *Present Simple*, даже если это завтра: The train {b:leave}{o:s} tomorrow at 6.",
  "examples": [
   {
    "en": "The play starts at 8:00.",
    "ru": "Спектакль начинается в 8:00."
   },
   {
    "en": "Our flight to Rome leaves at 7:40 tomorrow morning.",
    "ru": "Наш рейс в Рим вылетает завтра в 7:40 утра."
   },
   {
    "en": "The wedding ceremony begins at two o'clock on Saturday.",
    "ru": "Свадебная церемония начинается в субботу в два часа."
   },
   {
    "en": "The school reunion finishes at midnight.",
    "ru": "Встреча выпускников заканчивается в полночь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери вариант",
   "say": "Всё это — по расписанию.",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6». the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "q": "Hurry up! Our train ___ in ten minutes.",
     "opts": [
      {
       "t": "leaves",
       "ok": true,
       "why": "По расписанию → Present Simple; the train — оно (it): *leaves*."
      },
      {
       "t": "leave",
       "why": "the train — оно (it): нужен *-s*: leaves."
      },
      {
       "t": "is leave",
       "why": "*is / are* не нужен: в Present Simple просто глагол. The train *leaves*."
      }
     ],
     "retry": {
      "q": "Quick! The film ___ at 7:30.",
      "opts": [
       {
        "t": "starts",
        "ok": true,
        "why": "По расписанию → Present Simple; the film — оно (it): *starts*."
       },
       {
        "t": "start",
        "why": "the film — оно (it): нужен *-s*: starts."
       },
       {
        "t": "is start",
        "why": "*is / are* не нужен: в Present Simple просто глагол. The film *starts*."
       }
      ]
     }
    },
    {
     "q": "The shops in our town ___ at 6 pm on Saturdays.",
     "opts": [
      {
       "t": "close",
       "ok": true,
       "why": "the shops — их много (they): *close* без -s."
      },
      {
       "t": "closes",
       "why": "the shops — их много (they): -s не нужен, *close*."
      },
      {
       "t": "are close",
       "why": "*is / are* не нужен: в Present Simple просто глагол. The shops *close*."
      }
     ],
     "retry": {
      "q": "The school holidays ___ on 20th December.",
      "opts": [
       {
        "t": "begin",
        "ok": true,
        "why": "the holidays — их много (they): *begin* без -s."
       },
       {
        "t": "begins",
        "why": "the holidays — мн. ч. (they): -s не нужен, *begin*."
       },
       {
        "t": "are begin",
        "why": "*is / are* не нужен: в Present Simple просто глагол. The holidays *begin*."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — о будущем по расписанию?",
     "opts": [
      {
       "t": "The bus to the airport leaves at 5 tomorrow.",
       "ok": true,
       "why": "Автобус по расписанию, tomorrow — будущее по расписанию."
      },
      {
       "t": "My uncle drives a bus.",
       "why": "Это постоянный факт — кем работает дядя, а не расписание."
      },
      {
       "t": "Grandma goes to the market every Friday.",
       "why": "every Friday — повторяется, это привычка, а не расписание на будущее."
      }
     ],
     "retry": {
      "q": "Какое предложение — о программе на будущее?",
      "opts": [
       {
        "t": "The concert begins at 7 on Saturday.",
        "ok": true,
        "why": "Концерт по программе в субботу — будущее по программе."
       },
       {
        "t": "My sister sings in a band.",
        "why": "Это постоянный факт о сестре, а не программа."
       },
       {
        "t": "We go to concerts every month.",
        "why": "every month — повторяется, это привычка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Расписание или привычка?",
   "say": "Разложи предложения: о событии по расписанию или о том, что бывает всегда / регулярно?",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6».",
   "items": [
    {
     "cols": [
      "Будущее по расписанию",
      "Регулярно / всегда так"
     ],
     "cards": [
      {
       "t": "The ferry leaves at 9 tomorrow.",
       "c": 0,
       "why": "Паром по расписанию, tomorrow."
      },
      {
       "t": "The exhibition opens next Monday.",
       "c": 0,
       "why": "Выставка по программе, next Monday."
      },
      {
       "t": "Our flight lands at 11:20 tonight.",
       "c": 0,
       "why": "Рейс по расписанию, tonight."
      },
      {
       "t": "The party starts at 8 on Friday.",
       "c": 0,
       "why": "Праздник по программе, в пятницу."
      },
      {
       "t": "My cousin works in a museum.",
       "c": 1,
       "why": "Где работает — постоянный факт."
      },
      {
       "t": "We have pizza every Friday.",
       "c": 1,
       "why": "every Friday — привычка."
      },
      {
       "t": "Dad leaves for work at 7 every day.",
       "c": 1,
       "why": "every day — повторяется, привычка."
      },
      {
       "t": "My grandparents live by the sea.",
       "c": 1,
       "why": "Где живут — постоянный факт."
      }
     ],
     "why": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6».",
     "retry": {
      "cols": [
       "Будущее по расписанию",
       "Регулярно / всегда так"
      ],
      "cards": [
       {
        "t": "The coach arrives at noon tomorrow.",
        "c": 0,
        "why": "Автобус по расписанию, tomorrow."
       },
       {
        "t": "The film starts at 6 this evening.",
        "c": 0,
        "why": "Сеанс по расписанию."
       },
       {
        "t": "The museum closes early on Sunday.",
        "c": 0,
        "why": "Часы работы музея — расписание."
       },
       {
        "t": "The match begins at three o'clock.",
        "c": 0,
        "why": "Матч по программе."
       },
       {
        "t": "My brother plays in a band.",
        "c": 1,
        "why": "Постоянный факт о брате."
       },
       {
        "t": "Mum reads before bed every night.",
        "c": 1,
        "why": "every night — привычка."
       },
       {
        "t": "Our neighbours come from India.",
        "c": 1,
        "why": "Откуда родом — постоянный факт."
       },
       {
        "t": "I phone my gran every Sunday.",
        "c": 1,
        "why": "every Sunday — привычка."
       }
      ],
      "why": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Едем на свадьбу",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6». the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "names": [
      "Kate",
      "Dad"
     ],
     "scene": "Кейт и папа завтра едут на свадьбу двоюродного брата.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, what time does our train leave tomorrow?"
      },
      {
       "who": 1,
       "t": "It ___ at 9:15, so we need to get up early.",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "По расписанию; it → *leaves*."
        },
        {
         "t": "leave",
         "why": "it — нужен -s: *leaves*."
        },
        {
         "t": "is leave",
         "why": "*is / are* не нужен: в Present Simple просто глагол. It *leaves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And when do we get to York?"
      },
      {
       "who": 1,
       "t": "We ___ at 11:40.",
       "opts": [
        {
         "t": "arrive",
         "ok": true,
         "why": "По расписанию; we → *arrive* без -s."
        },
        {
         "t": "arrives",
         "why": "we — без -s: *arrive*."
        },
        {
         "t": "are arrive",
         "why": "*is / are* не нужен: в Present Simple просто глагол. We *arrive*."
        }
       ]
      },
      {
       "who": 0,
       "t": "When does the wedding start?"
      },
      {
       "who": 1,
       "t": "The ceremony ___ at one o'clock, and the party starts at six.",
       "opts": [
        {
         "t": "begins",
         "ok": true,
         "why": "По программе; the ceremony — it → *begins*."
        },
        {
         "t": "begin",
         "why": "the ceremony — оно (it): нужен -s: *begins*."
        },
        {
         "t": "is begin",
         "why": "*is / are* не нужен: в Present Simple просто глагол. The ceremony *begins*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the last train home ___ at midnight, right?",
       "opts": [
        {
         "t": "leaves",
         "ok": true,
         "why": "По расписанию; the train — it → *leaves*."
        },
        {
         "t": "leave",
         "why": "the train — оно (it): нужен -s: *leaves*."
        },
        {
         "t": "leaving",
         "why": "Одного -ing мало: здесь Present Simple — *leaves*."
        }
       ]
      }
     ],
     "why": "По расписанию и программе → Present Simple: leaves, arrive, begins.",
     "retry": {
      "names": [
       "Ben",
       "Mia"
      ],
      "scene": "Бен и Миа вечером идут в театр.",
      "lines": [
       {
        "who": 0,
        "t": "Have you got the tickets for tonight?"
       },
       {
        "who": 1,
        "t": "Yes! The play ___ at 7:30.",
        "opts": [
         {
          "t": "starts",
          "ok": true,
          "why": "По программе; the play — it → *starts*."
         },
         {
          "t": "start",
          "why": "the play — оно (it): нужен -s: *starts*."
         },
         {
          "t": "is start",
          "why": "*is / are* не нужен: в Present Simple просто глагол. The play *starts*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the bus?"
       },
       {
        "who": 1,
        "t": "The number 12 ___ at ten to seven.",
        "opts": [
         {
          "t": "leaves",
          "ok": true,
          "why": "По расписанию; the bus — it → *leaves*."
         },
         {
          "t": "leave",
          "why": "the number 12 (автобус) — оно (it): нужен -s: *leaves*."
         },
         {
          "t": "leaving",
          "why": "Одного -ing мало: здесь Present Simple — *leaves*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. When does the play finish?"
       },
       {
        "who": 1,
        "t": "It ___ at about ten.",
        "opts": [
         {
          "t": "ends",
          "ok": true,
          "why": "По программе; it → *ends*."
         },
         {
          "t": "end",
          "why": "it — нужен -s: *ends*."
         },
         {
          "t": "ending",
          "why": "Одного -ing мало: здесь Present Simple — *ends*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the café next to the theatre ___ at nine, so let's eat before.",
        "opts": [
         {
          "t": "closes",
          "ok": true,
          "why": "Часы работы — расписание; the café — it → *closes*."
         },
         {
          "t": "close",
          "why": "the café — оно (it): нужен -s: *closes*."
         },
         {
          "t": "is close",
          "why": "*is / are* не нужен: в Present Simple просто глагол. The café *closes*."
         }
        ]
       }
      ],
      "why": "По расписанию и программе → Present Simple: starts, leaves, ends, closes."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Present Simple.",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6». the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "q": "The school trip to London ___ (start) on Monday morning.",
     "answers": [
      "starts"
     ],
     "why": "По программе; the trip — it → *starts*.",
     "wrong": [
      {
       "a": [
        "start"
       ],
       "why": "the trip — оно (it): нужен -s: *starts*."
      },
      {
       "a": [
        "is starting",
        "will start"
       ],
       "why": "Поездка по программе — здесь нужен Present Simple: *starts*."
      }
     ],
     "other": "По расписанию → Present Simple: it — с -s, they — без -s.",
     "retry": {
      "q": "The match ___ (begin) at three o'clock tomorrow.",
      "answers": [
       "begins"
      ],
      "why": "По программе; the match — it → *begins*.",
      "wrong": [
       {
        "a": [
         "begin"
        ],
        "why": "the match — оно (it): нужен -s: *begins*."
       },
       {
        "a": [
         "is beginning",
         "will begin"
        ],
        "why": "Матч по программе — здесь нужен Present Simple: *begins*."
       }
      ],
      "other": "По расписанию → Present Simple: it — с -s, they — без -s."
     }
    },
    {
     "q": "Next term our classes ___ (finish) at four.",
     "answers": [
      "finish"
     ],
     "why": "По расписанию; our classes — их много (they) → *finish* без -s.",
     "wrong": [
      {
       "a": [
        "finishes"
       ],
       "why": "classes — их много (they): -es не нужен, *finish*."
      },
      {
       "a": [
        "finishs"
       ],
       "why": "classes — they: окончание не нужно вообще, *finish*."
      }
     ],
     "other": "По расписанию → Present Simple: it — с -s, they — без -s.",
     "retry": {
      "q": "Tomorrow the shops ___ (open) at nine.",
      "answers": [
       "open"
      ],
      "why": "Часы работы — расписание; the shops — they → *open* без -s.",
      "wrong": [
       {
        "a": [
         "opens"
        ],
        "why": "the shops — их много (they): -s не нужен, *open*."
       },
       {
        "a": [
         "are open"
        ],
        "why": "Здесь нужен глагол «открываются»: просто *open*."
       }
      ],
      "other": "По расписанию → Present Simple: it — с -s, they — без -s."
     }
    },
    {
     "q": "The coach ___ (arrive) in Edinburgh at 6 pm.",
     "answers": [
      "arrives"
     ],
     "why": "По расписанию; the coach — it → *arrives*.",
     "wrong": [
      {
       "a": [
        "arrive"
       ],
       "why": "the coach — оно (it): нужен -s: *arrives*."
      },
      {
       "a": [
        "arrivs"
       ],
       "why": "arrive кончается на -e: просто +s — *arrives*."
      }
     ],
     "other": "По расписанию → Present Simple: it — с -s, they — без -s.",
     "retry": {
      "q": "The ferry ___ (reach) Calais at noon.",
      "answers": [
       "reaches"
      ],
      "why": "По расписанию; the ferry — it, после -ch → *reaches*.",
      "wrong": [
       {
        "a": [
         "reachs"
        ],
        "why": "После -ch пишем -es: *reaches*."
       },
       {
        "a": [
         "reach"
        ],
        "why": "the ferry — оно (it): нужно окончание — *reaches*."
       }
      ],
      "other": "По расписанию → Present Simple: it — с -s, they — без -s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что по расписанию?",
   "hint": "Расписание: транспорт, фильмы, концерты, часы работы, программа праздника. Привычки и постоянные факты сюда не входят.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о будущем по расписанию или программе.",
     "text": "Hi Grandma! Our plane lands in Moscow at 3 pm on Friday. Mum worries about flights, but I love them. The family party starts at seven, and the restaurant closes at midnight.",
     "ok": [
      4,
      23,
      29
     ],
     "notes": {
      "4": "Рейс по расписанию — будущее.",
      "23": "Праздник по программе.",
      "29": "Часы работы ресторана — расписание.",
      "13": "Мама волнуется всегда — это не расписание.",
      "18": "«Люблю» — постоянное чувство, не расписание."
     },
     "why": "По расписанию: lands, starts, closes. worries, love — о том, что всегда так.",
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о будущем по расписанию или программе.",
      "text": "Our school reunion begins at 6 pm on Saturday. My brother teaches at that school, so he knows everyone. The disco finishes at eleven, and the last bus leaves at 11:20.",
      "ok": [
       3,
       21,
       28
      ],
      "notes": {
       "3": "Встреча по программе.",
       "21": "Дискотека по программе.",
       "28": "Автобус по расписанию.",
       "11": "Где брат работает — постоянный факт.",
       "17": "Знает всех — постоянное состояние."
      },
      "why": "По расписанию: begins, finishes, leaves. teaches, knows — о том, что всегда так."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Составь предложение",
   "say": "Собери предложение из слов. Одно слово лишнее.",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6». the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "ru": "Поезд отправляется завтра в семь.",
     "words": [
      "the",
      "train",
      "leaves",
      "at",
      "seven",
      "tomorrow"
     ],
     "answer": "The train leaves at seven tomorrow.",
     "why": "По расписанию; the train — it → *leaves*.",
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "*is / are* не нужен: в Present Simple просто глагол."
     },
     "alt": [
      "Tomorrow the train leaves at seven."
     ],
     "retry": {
      "ru": "Фильм начинается в восемь часов.",
      "words": [
       "the",
       "film",
       "starts",
       "at",
       "eight",
       "o'clock"
      ],
      "answer": "The film starts at eight o'clock.",
      "why": "По расписанию; the film — it → *starts*.",
      "extra": [
       "start"
      ],
      "extraWhy": {
       "start": "the film — оно (it): нужна форма с -s, *starts*."
      }
     }
    },
    {
     "ru": "Выставка открывается в следующий понедельник.",
     "words": [
      "the",
      "exhibition",
      "opens",
      "next",
      "Monday"
     ],
     "answer": "The exhibition opens next Monday.",
     "why": "По программе; the exhibition — it → *opens*.",
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "*is / are* не нужен: в Present Simple просто глагол."
     },
     "retry": {
      "ru": "Курс заканчивается в пятницу.",
      "words": [
       "the",
       "course",
       "finishes",
       "on",
       "Friday"
      ],
      "answer": "The course finishes on Friday.",
      "why": "По программе; the course — it → *finishes*.",
      "extra": [
       "finish"
      ],
      "extraWhy": {
       "finish": "the course — оно (it): нужна форма с -es, *finishes*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6».",
   "items": [
    {
     "q": "Четыре предложения — о будущем по расписанию. Какое — нет?",
     "cards": [
      {
       "t": "The bus leaves at 7 tomorrow.",
       "why": "Подходит: автобус по расписанию."
      },
      {
       "t": "The museum opens at 10 on Sunday.",
       "why": "Подходит: часы работы музея."
      },
      {
       "t": "Our flight lands at noon.",
       "why": "Подходит: рейс по расписанию."
      },
      {
       "t": "The play begins at eight tonight.",
       "why": "Подходит: спектакль по программе."
      },
      {
       "t": "My aunt plays the piano.",
       "why": "Лишнее: это постоянный факт о тёте, а не расписание.",
       "ok": true
      }
     ],
     "why": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6».",
     "retry": {
      "q": "Четыре предложения — о будущем по расписанию. Какое — нет?",
      "cards": [
       {
        "t": "The train arrives at 5 pm.",
        "why": "Подходит: поезд по расписанию."
       },
       {
        "t": "The film starts at 6 tomorrow.",
        "why": "Подходит: сеанс по расписанию."
       },
       {
        "t": "The shop closes early on Saturday.",
        "why": "Подходит: часы работы магазина."
       },
       {
        "t": "The concert ends at ten.",
        "why": "Подходит: концерт по программе."
       },
       {
        "t": "Grandad visits us every week.",
        "why": "Лишнее: every week — привычка, а не расписание.",
        "ok": true
       }
      ],
      "why": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расписание словами",
   "say": "Перескажи строчку расписания целым предложением в Present Simple. Глагол дан в скобках.",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6». the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "src": "Train to Oxford — 8:20 (leave)",
     "task": "Начни так: The train to Oxford …",
     "answers": [
      "The train to Oxford leaves at 8:20."
     ],
     "why": "the train — it → *leaves*.",
     "wrong": [
      {
       "a": [
        "The train to Oxford leave at 8:20."
       ],
       "why": "the train — оно (it): нужен -s: *leaves*."
      },
      {
       "a": [
        "The train to Oxford is leaving at 8:20.",
        "The train to Oxford will leave at 8:20."
       ],
       "why": "Это расписание — нужен Present Simple: *leaves*."
      }
     ],
     "other": "По расписанию → Present Simple: it — с -s, they — без -s.",
     "retry": {
      "src": "Film — 7:30 (start)",
      "task": "Начни так: The film …",
      "answers": [
       "The film starts at 7:30."
      ],
      "why": "the film — it → *starts*.",
      "wrong": [
       {
        "a": [
         "The film start at 7:30."
        ],
        "why": "the film — оно (it): нужен -s: *starts*."
       },
       {
        "a": [
         "The film is starting at 7:30.",
         "The film will start at 7:30."
        ],
        "why": "Это расписание — нужен Present Simple: *starts*."
       }
      ],
      "other": "По расписанию → Present Simple: it — с -s, they — без -s."
     }
    },
    {
     "src": "Wedding ceremony — 2 o'clock (begin)",
     "task": "Начни так: The ceremony …",
     "answers": [
      "The ceremony begins at 2 o'clock.",
      "The ceremony begins at two o'clock.",
      "The ceremony begins at 2."
     ],
     "why": "the ceremony — it → *begins*.",
     "wrong": [
      {
       "a": [
        "The ceremony begin at 2 o'clock.",
        "The ceremony begin at two o'clock."
       ],
       "why": "the ceremony — оно (it): нужен -s: *begins*."
      },
      {
       "a": [
        "The ceremony is begin at 2 o'clock."
       ],
       "why": "*is / are* не нужен: в Present Simple просто глагол."
      }
     ],
     "other": "По расписанию → Present Simple: it — с -s, they — без -s.",
     "retry": {
      "src": "Museum — 10 o'clock (open)",
      "task": "Начни так: The museum …",
      "answers": [
       "The museum opens at 10 o'clock.",
       "The museum opens at ten o'clock.",
       "The museum opens at 10."
      ],
      "why": "the museum — it → *opens*.",
      "wrong": [
       {
        "a": [
         "The museum open at 10 o'clock.",
         "The museum open at ten o'clock."
        ],
        "why": "the museum — оно (it): нужен -s: *opens*."
       },
       {
        "a": [
         "The museum is open at 10 o'clock."
        ],
        "why": "Нужен глагол «открывается»: *opens*."
       }
      ],
      "other": "По расписанию → Present Simple: it — с -s, they — без -s."
     }
    },
    {
     "src": "Classes — 3:15 (finish)",
     "task": "Начни так: Our classes …",
     "answers": [
      "Our classes finish at 3:15."
     ],
     "why": "our classes — их много (they) → *finish* без -s.",
     "wrong": [
      {
       "a": [
        "Our classes finishes at 3:15."
       ],
       "why": "classes — их много (they): -es не нужен, *finish*."
      }
     ],
     "other": "По расписанию → Present Simple: it — с -s, they — без -s.",
     "retry": {
      "src": "Lessons — 8:30 (begin)",
      "task": "Начни так: Our lessons …",
      "answers": [
       "Our lessons begin at 8:30."
      ],
      "why": "our lessons — их много (they) → *begin* без -s.",
      "wrong": [
       {
        "a": [
         "Our lessons begins at 8:30."
        ],
        "why": "lessons — их много (they): -s не нужен, *begin*."
       }
      ],
      "other": "По расписанию → Present Simple: it — с -s, they — без -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "s": "The concert start at eight tomorrow.",
     "bad": 2,
     "fix": [
      "starts"
     ],
     "why": "the concert — it → *starts*.",
     "pick": {
      "5": "tomorrow — верно: по расписанию Present Simple можно и с будущим временем."
     },
     "retry": {
      "s": "The last bus leave at 11:45.",
      "bad": 3,
      "fix": [
       "leaves"
      ],
      "why": "the bus — it → *leaves*.",
      "wrong": [
       {
        "a": [
         "leavs"
        ],
        "why": "leave кончается на -e: просто +s — *leaves*."
       }
      ],
      "pick": {
       "1": "the last bus — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "The holidays starts on Friday.",
     "bad": 2,
     "fix": [
      "start"
     ],
     "why": "the holidays — их много (they) → *start* без -s.",
     "pick": {
      "4": "on Friday — верно."
     },
     "retry": {
      "s": "The shops closes early on Christmas Eve.",
      "bad": 2,
      "fix": [
       "close"
      ],
      "why": "the shops — их много (they) → *close* без -s.",
      "pick": {
       "3": "early — верно, ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь каждое предложение.",
   "hint": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6». the train / the film / the bus — оно (it): глагол с -s. the shops / our classes — их много: без -s. *is / are* не нужен.",
   "items": [
    {
     "q": "Предложение составлено правильно?",
     "rows": [
      {
       "s": "The train to Bristol leaves at 9:10.",
       "ok": true,
       "why": "По расписанию, it → *leaves*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "The film start at 6 tomorrow.",
       "ok": false,
       "why": "the film — it: *starts*.",
       "brief": "Нужно: starts."
      },
      {
       "s": "The lessons begin at half past eight.",
       "ok": true,
       "why": "they → *begin* без -s. Верно.",
       "brief": "Верно."
      },
      {
       "s": "Our plane arrive at midnight.",
       "ok": false,
       "why": "our plane — it: *arrives*.",
       "brief": "Нужно: arrives."
      },
      {
       "s": "The party starts at seven on Saturday.",
       "ok": true,
       "why": "По программе, it → *starts*. Верно.",
       "brief": "Верно."
      },
      {
       "s": "The match is begin at four.",
       "ok": false,
       "why": "Без is: *The match begins*.",
       "brief": "Нужно: begins."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6».",
     "retry": {
      "q": "Предложение составлено правильно?",
      "rows": [
       {
        "s": "The ferry leaves at noon tomorrow.",
        "ok": true,
        "why": "По расписанию, it → *leaves*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "The festival begin next Friday.",
        "ok": false,
        "why": "the festival — it: *begins*.",
        "brief": "Нужно: begins."
       },
       {
        "s": "The shops close at six on Sundays.",
        "ok": true,
        "why": "they → *close* без -s. Верно.",
        "brief": "Верно."
       },
       {
        "s": "The coach arrives in Leeds at 4 pm.",
        "ok": true,
        "why": "По расписанию, it → *arrives*. Верно.",
        "brief": "Верно."
       },
       {
        "s": "The show is start at 7:30.",
        "ok": false,
        "why": "Без is: *The show starts*.",
        "brief": "Нужно: starts."
       },
       {
        "s": "The concert finishs at ten.",
        "ok": false,
        "why": "После -sh → -es: *finishes*.",
        "brief": "Нужно: finishes."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Будущее *по расписанию или программе* (поезд, фильм, уроки, музей) → Present Simple, даже если это завтра. По-русски так же: «Поезд уходит завтра в 6»."
     }
    }
   ]
  }
 ]
};
