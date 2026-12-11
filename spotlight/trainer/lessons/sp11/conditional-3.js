/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-conditional-3",
 "grade": 11,
 "group": "10+",
 "module": "Module 7 · In days to come",
 "topic": "Conditionals (Type 3)",
 "title": "Conditionals Type 3: If I had known, I would have come",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы тогда…* — 3-й тип условных предложений. Говорим о прошлом, которое *уже не изменить*, и представляем, как всё могло быть иначе. Так выражают *сожаление* или *упрёк*.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы»",
     "{b:had} + V3\n(Past Perfect)",
     "If I {b:had studied} harder,\nЕсли бы я тогда занимался усерднее,"
    ],
    [
     "результат\n«…бы»",
     "{p:would have} + V3",
     "I {p:would have passed}.\nя бы сдал."
    ],
    [
     "«мог бы»",
     "{p:could have} + V3",
     "I {p:could have got} into university.\nя мог бы поступить в университет."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might have} + V3",
     "I {p:might have won} a prize.\nя, возможно, получил бы приз."
    ]
   ]
  },
  "tables": [
   {
    "title": "Зачем нужен 3-й тип",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "сожаление",
      "If I {b:hadn't stayed} up so late, I {p:wouldn't have overslept}.\nЕсли бы я не засиделся допоздна, я бы не проспал."
     ],
     [
      "упрёк",
      "If you {b:had listened} to me, we {p:wouldn't have got} lost!\nЕсли бы ты меня послушал, мы бы не заблудились!"
     ],
     [
      "а на самом деле",
      "She left late and missed the train.\nОна вышла поздно и опоздала на поезд.\n= If she {b:had left} earlier, she {p:wouldn't have missed} it."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I would have known, I would have come.",
    "good": "If I had known, I would have come.",
    "why": "После *if* — had + V3, would have — только во второй части."
   },
   {
    "bad": "If she had studied, she would pass.",
    "good": "If she had studied, she would have passed.",
    "why": "О прошлом — would *have* + V3."
   },
   {
    "bad": "If we had took a taxi, we wouldn't have been late.",
    "good": "If we had taken a taxi, we wouldn't have been late.",
    "why": "После had — третья форма: take — took — *taken*."
   }
  ],
  "remember": "Обе части — о прошлом: {b:had + V3} → {p:would have + V3}. А факты — наоборот: had studied = на самом деле *не* занимался.",
  "note": "'d после if = had (If I'd known…), во второй части 'd = would (I'd have come). wouldn't have = would not have.",
  "examples": [
   {
    "en": "If I had studied harder, I would have passed the exams.",
    "ru": "Если бы я занимался усерднее, я бы сдал экзамены."
   },
   {
    "en": "If you had told me about the job, I could have applied.",
    "ru": "Если бы ты рассказал мне об этой работе, я мог бы подать заявку."
   },
   {
    "en": "If we hadn't missed the bus, we wouldn't have been late for the interview.",
    "ru": "Если бы мы не опоздали на автобус, мы бы не опоздали на собеседование."
   },
   {
    "en": "If she had left earlier, she might have caught the train.",
    "ru": "Если бы она вышла раньше, она, возможно, успела бы на поезд."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "После *if* — had + V3. Во второй части — would / could / might *have* + V3.",
   "items": [
    {
     "q": "If I ___ about the party, I would have come.",
     "opts": [
      {
       "t": "had known",
       "ok": true,
       "why": "3-й тип: после *if* — had + V3: If I *had known*."
      },
      {
       "t": "knew",
       "why": "*knew* — 2-й тип, «если бы» сейчас. Во второй части would have — о прошлом: *had known*."
      },
      {
       "t": "would have known",
       "why": "would have после if не ставят — только во второй части. Нужно: If I *had known*."
      }
     ],
     "retry": {
      "q": "If we ___ the map, we wouldn't have got lost.",
      "opts": [
       {
        "t": "had taken",
        "ok": true,
        "why": "3-й тип: после *if* — had + V3: If we *had taken*."
       },
       {
        "t": "took",
        "why": "*took* — 2-й тип, «если бы» сейчас. Во второй части wouldn't have — о прошлом: *had taken*."
       },
       {
        "t": "would have taken",
        "why": "would have после if не ставят — только во второй части. Нужно: If we *had taken*."
       }
      ]
     }
    },
    {
     "q": "If she had trained harder, she ___ the race.",
     "opts": [
      {
       "t": "would have won",
       "ok": true,
       "why": "После If she had trained — о прошлом: *would have won*."
      },
      {
       "t": "would win",
       "why": "*would win* — 2-й тип, о сейчас. Гонка уже прошла — *would have won*."
      },
      {
       "t": "will win",
       "why": "*will* — реальное будущее. Гонка уже прошла — *would have won*."
      }
     ],
     "retry": {
      "q": "If you had told me earlier, I ___ you.",
      "opts": [
       {
        "t": "could have helped",
        "ok": true,
        "why": "После If you had told — о прошлом: *could have helped*."
       },
       {
        "t": "could help",
        "why": "*could help* — 2-й тип, о сейчас. Это уже в прошлом — *could have helped*."
       },
       {
        "t": "can help",
        "why": "*can* — реальное настоящее. Это уже в прошлом — *could have helped*."
       }
      ]
     }
    },
    {
     "q": "«If Tom had left home earlier, he wouldn't have missed the bus.» Что было на самом деле?",
     "opts": [
      {
       "t": "Tom left home late and missed the bus.",
       "ok": true,
       "why": "3-й тип — факты наоборот: had left earlier → вышел поздно; wouldn't have missed → опоздал."
      },
      {
       "t": "Tom left home early and caught the bus.",
       "why": "Наоборот: «если бы он вышел раньше» — значит, вышел *поздно* и автобус *пропустил*."
      },
      {
       "t": "Tom will leave home earlier tomorrow.",
       "why": "3-й тип — о прошлом, а не о завтрашнем дне. На самом деле Том вышел поздно и опоздал."
      }
     ],
     "retry": {
      "q": "«If I hadn't eaten so much cake, I wouldn't have felt sick.» Что было на самом деле?",
      "opts": [
       {
        "t": "I ate a lot of cake and felt sick.",
        "ok": true,
        "why": "3-й тип — факты наоборот: hadn't eaten so much → съел много; wouldn't have felt sick → стало плохо."
       },
       {
        "t": "I didn't eat much cake and felt fine.",
        "why": "Наоборот: «если бы я не съел столько» — значит, съел *много* и мне стало *плохо*."
       },
       {
        "t": "I'm going to eat less cake.",
        "why": "3-й тип — о прошлом, а не о планах. На самом деле я съел много торта и мне стало плохо."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Как было бы, если бы…",
   "hint": "Факты наоборот: didn't know → If I had known; missed → wouldn't have missed. Обе части — о прошлом.",
   "items": [
    {
     "src": "I didn't know about the test, so I didn't revise.",
     "task": "Начни так: If I had …",
     "answers": [
      "If I had known about the test, I would have revised.",
      "If I had known about the test, I'd have revised.",
      "If I'd known about the test, I would have revised.",
      "If I'd known about the test, I'd have revised."
     ],
     "why": "Не знал → *If I had known*; не повторил → *I would have revised*.",
     "wrong": [
      {
       "a": [
        "If I had known about the test, I would revise.",
        "If I had known about the test, I will revise.",
        "If I had known about the test, I revised."
       ],
       "why": "Это о прошлом — во второй части *would have* + V3: would have revised."
      },
      {
       "a": [
        "If I had knew about the test, I would have revised.",
        "If I had know about the test, I would have revised."
       ],
       "why": "После had — третья форма: know — knew — *known*."
      },
      {
       "a": [
        "If I hadn't known about the test, I wouldn't have revised."
       ],
       "why": "Факты наоборот: не знал → «если бы *знал*», не повторил → «*повторил* бы»."
      }
     ],
     "other": "If I had known about the test, I would have revised.",
     "retry": {
      "src": "She didn't set an alarm, so she overslept.",
      "task": "Начни так: If she had …",
      "answers": [
       "If she had set an alarm, she wouldn't have overslept.",
       "If she had set an alarm, she would not have overslept.",
       "If she'd set an alarm, she wouldn't have overslept.",
       "If she'd set an alarm, she would not have overslept."
      ],
      "why": "Не поставила будильник → *If she had set*; проспала → *she wouldn't have overslept*.",
      "wrong": [
       {
        "a": [
         "If she had set an alarm, she wouldn't oversleep.",
         "If she had set an alarm, she won't oversleep."
        ],
        "why": "Это о прошлом — во второй части *wouldn't have* + V3: wouldn't have overslept."
       },
       {
        "a": [
         "If she had set an alarm, she would have overslept."
        ],
        "why": "Факты наоборот: проспала → «*не* проспала бы»: wouldn't have overslept."
       },
       {
        "a": [
         "If she had setted an alarm, she wouldn't have overslept."
        ],
        "why": "set — set — *set*: третья форма не меняется."
       }
      ],
      "other": "If she had set an alarm, she wouldn't have overslept."
     }
    },
    {
     "src": "We left late, so we missed the train.",
     "task": "Начни так: If we hadn't …",
     "answers": [
      "If we hadn't left late, we wouldn't have missed the train.",
      "If we hadn't left late, we would not have missed the train.",
      "If we had not left late, we wouldn't have missed the train.",
      "If we had not left late, we would not have missed the train."
     ],
     "why": "Вышли поздно → *If we hadn't left late*; опоздали → *we wouldn't have missed*.",
     "wrong": [
      {
       "a": [
        "If we hadn't left late, we wouldn't miss the train.",
        "If we hadn't left late, we won't miss the train."
       ],
       "why": "Это о прошлом — *wouldn't have* + V3: wouldn't have missed."
      },
      {
       "a": [
        "If we hadn't left late, we would have missed the train."
       ],
       "why": "Факты наоборот: опоздали → «*не* опоздали бы»: wouldn't have missed."
      },
      {
       "a": [
        "If we hadn't leave late, we wouldn't have missed the train.",
        "If we hadn't leaved late, we wouldn't have missed the train."
       ],
       "why": "После hadn't — третья форма: leave — left — *left*."
      }
     ],
     "other": "If we hadn't left late, we wouldn't have missed the train.",
     "retry": {
      "src": "He forgot his passport, so he couldn't get on the plane.",
      "task": "Начни так: If he hadn't …",
      "answers": [
       "If he hadn't forgotten his passport, he could have got on the plane.",
       "If he had not forgotten his passport, he could have got on the plane.",
       "If he hadn't forgotten his passport, he would have got on the plane.",
       "If he had not forgotten his passport, he would have got on the plane."
      ],
      "why": "Забыл → *If he hadn't forgotten*; не смог → *he could have got on*.",
      "wrong": [
       {
        "a": [
         "If he hadn't forgotten his passport, he could get on the plane.",
         "If he hadn't forgotten his passport, he can get on the plane."
        ],
        "why": "Это о прошлом — *could have* + V3: could have got on."
       },
       {
        "a": [
         "If he hadn't forgot his passport, he could have got on the plane.",
         "If he hadn't forget his passport, he could have got on the plane."
        ],
        "why": "После hadn't — третья форма: forget — forgot — *forgotten*."
       },
       {
        "a": [
         "If he hadn't forgotten his passport, he couldn't have got on the plane."
        ],
        "why": "Факты наоборот: не смог → «*смог* бы»: could have got on."
       }
      ],
      "other": "If he hadn't forgotten his passport, he could have got on the plane."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини условие и результат",
   "hint": "Смотри на смысл и на того, о ком речь: I — I, we — we, she — she.",
   "items": [
    {
     "pairs": [
      {
       "l": "If I had set my alarm,",
       "r": "I wouldn't have been late for my interview.",
       "why": "Поставил бы будильник — не опоздал бы на собеседование."
      },
      {
       "l": "If we had booked the tickets earlier,",
       "r": "we would have got better seats.",
       "why": "Купили бы билеты раньше — сидели бы на лучших местах."
      },
      {
       "l": "If my brother hadn't broken his leg,",
       "r": "he could have played in the final.",
       "why": "Не сломал бы ногу — мог бы сыграть в финале."
      },
      {
       "l": "If you had read the instructions,",
       "r": "you wouldn't have broken the printer.",
       "why": "Прочитал бы инструкцию — не сломал бы принтер."
      },
      {
       "l": "If Kate had applied for the course,",
       "r": "she might have got a place.",
       "why": "Подала бы заявку — возможно, получила бы место."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If I had saved my pocket money,",
        "r": "I could have bought the concert tickets.",
        "why": "Копил бы деньги — мог бы купить билеты на концерт."
       },
       {
        "l": "If we had taken a taxi,",
        "r": "we wouldn't have missed the start of the film.",
        "why": "Взяли бы такси — не пропустили бы начало фильма."
       },
       {
        "l": "If Dad hadn't lost the map,",
        "r": "he would have found the hotel easily.",
        "why": "Не потерял бы карту — легко нашёл бы отель."
       },
       {
        "l": "If you had worn a coat,",
        "r": "you wouldn't have caught a cold.",
        "why": "Надел бы пальто — не простудился бы."
       },
       {
        "l": "If Sue had practised more,",
        "r": "she might have won the competition.",
        "why": "Больше тренировалась бы — возможно, выиграла бы конкурс."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "После *if* — had + V3. Во второй части — would have + V3. Отрицание после if — hadn't + V3.",
   "items": [
    {
     "q": "If you ___ (listen) to me, we wouldn't have got lost!",
     "answers": [
      "had listened",
      "'d listened"
     ],
     "why": "3-й тип, упрёк: после *if* — had + V3: If you *had listened*.",
     "wrong": [
      {
       "a": [
        "listened"
       ],
       "why": "*listened* без had — 2-й тип. Это о прошлом — *had listened*."
      },
      {
       "a": [
        "would have listened",
        "would listen"
       ],
       "why": "would после if не ставят: If you *had listened*."
      }
     ],
     "other": "If + had + V3.",
     "retry": {
      "q": "If they ___ (book) a table, they wouldn't have waited for an hour.",
      "answers": [
       "had booked",
       "'d booked"
      ],
      "why": "3-й тип: после *if* — had + V3: If they *had booked*.",
      "wrong": [
       {
        "a": [
         "booked"
        ],
        "why": "*booked* без had — 2-й тип. Это о прошлом — *had booked*."
       },
       {
        "a": [
         "would have booked",
         "would book"
        ],
        "why": "would после if не ставят: If they *had booked*."
       }
      ],
      "other": "If + had + V3."
     }
    },
    {
     "q": "If I had saved more money, I ___ (buy) that bike.",
     "answers": [
      "would have bought",
      "'d have bought",
      "could have bought",
      "might have bought"
     ],
     "why": "После If I had saved — о прошлом: *would have bought* (buy — bought — bought).",
     "wrong": [
      {
       "a": [
        "would buy",
        "'d buy"
       ],
       "why": "*would buy* — 2-й тип, о сейчас. Это о прошлом — *would have bought*."
      },
      {
       "a": [
        "would have buy",
        "would have buyed",
        "would have boughten"
       ],
       "why": "После would have — третья форма: buy — bought — *bought*."
      },
      {
       "a": [
        "had bought"
       ],
       "why": "had + V3 — для if-части. Во второй части — *would have bought*."
      }
     ],
     "other": "would have + V3.",
     "retry": {
      "q": "If she had asked for help, I ___ (help) her.",
      "answers": [
       "would have helped",
       "'d have helped",
       "could have helped",
       "might have helped"
      ],
      "why": "После If she had asked — о прошлом: *would have helped*.",
      "wrong": [
       {
        "a": [
         "would help",
         "'d help"
        ],
        "why": "*would help* — 2-й тип, о сейчас. Это о прошлом — *would have helped*."
       },
       {
        "a": [
         "would have help",
         "would helped"
        ],
        "why": "После would have — третья форма: *helped*."
       },
       {
        "a": [
         "had helped"
        ],
        "why": "had + V3 — для if-части. Во второй части — *would have helped*."
       }
      ],
      "other": "would have + V3."
     }
    },
    {
     "q": "If he ___ (not / forget) his ticket, he would have seen the concert.",
     "answers": [
      "hadn't forgotten",
      "had not forgotten"
     ],
     "why": "Отрицание после if — *hadn't* + V3: forget — forgot — *forgotten*.",
     "wrong": [
      {
       "a": [
        "didn't forget",
        "did not forget"
       ],
       "why": "*didn't forget* — 2-й тип. Это о прошлом — *hadn't forgotten*."
      },
      {
       "a": [
        "hadn't forgot",
        "hadn't forget",
        "had not forgot"
       ],
       "why": "После hadn't — третья форма: *forgotten*."
      },
      {
       "a": [
        "wouldn't have forgotten"
       ],
       "why": "would после if не ставят: If he *hadn't forgotten*."
      }
     ],
     "other": "If + hadn't + V3.",
     "retry": {
      "q": "If we ___ (not / miss) the bus, we would have been on time.",
      "answers": [
       "hadn't missed",
       "had not missed"
      ],
      "why": "Отрицание после if — *hadn't* + V3: If we *hadn't missed*.",
      "wrong": [
       {
        "a": [
         "didn't miss",
         "did not miss"
        ],
        "why": "*didn't miss* — 2-й тип. Это о прошлом — *hadn't missed*."
       },
       {
        "a": [
         "hadn't miss",
         "had not miss"
        ],
        "why": "После hadn't — третья форма: *missed*."
       },
       {
        "a": [
         "wouldn't have missed"
        ],
        "why": "would после if не ставят: If we *hadn't missed*."
       }
      ],
      "other": "If + hadn't + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Если бы я тогда…",
   "hint": "Сожаление и упрёк — о прошлом: If + had + V3 → would have + V3.",
   "items": [
    {
     "names": [
      "Mum",
      "Dan"
     ],
     "scene": "Дэн пришёл из школы расстроенный: он плохо написал контрольную по истории.",
     "lines": [
      {
       "who": 0,
       "t": "How was the history test?"
      },
      {
       "who": 1,
       "t": "Terrible. If I ___ harder, I would have passed.",
       "opts": [
        {
         "t": "had studied",
         "ok": true,
         "why": "Сожаление о прошлом — If I *had studied*."
        },
        {
         "t": "studied",
         "why": "*studied* без had — 2-й тип. Тест уже прошёл — *had studied*."
        },
        {
         "t": "would have studied",
         "why": "would have после if не ставят: If I *had studied*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Well, if you ___ up playing games until midnight, you wouldn't have been so tired.",
       "opts": [
        {
         "t": "hadn't stayed",
         "ok": true,
         "why": "Упрёк о прошлом — If you *hadn't stayed* up."
        },
        {
         "t": "didn't stay",
         "why": "*didn't stay* — 2-й тип. Это вчерашний вечер — *hadn't stayed*."
        },
        {
         "t": "wouldn't have stayed",
         "why": "would have после if не ставят: If you *hadn't stayed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. And if I had read the questions carefully, I ___ so many silly mistakes.",
       "opts": [
        {
         "t": "wouldn't have made",
         "ok": true,
         "why": "Результат о прошлом — *wouldn't have made*."
        },
        {
         "t": "wouldn't make",
         "why": "*wouldn't make* — 2-й тип, о сейчас. Тест уже прошёл — *wouldn't have made*."
        },
        {
         "t": "won't make",
         "why": "*won't* — реальное будущее. Это о прошлом — *wouldn't have made*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Never mind. Next time you'll do better."
      }
     ],
     "why": "О прошлом: If + had / hadn't + V3 → would / wouldn't have + V3.",
     "retry": {
      "names": [
       "Coach",
       "Jess"
      ],
      "scene": "Команда Джесс проиграла финал. Тренер и Джесс обсуждают игру.",
      "lines": [
       {
        "who": 0,
        "t": "Bad luck today, Jess."
       },
       {
        "who": 1,
        "t": "I know. If I ___ that penalty, we would have won.",
        "opts": [
         {
          "t": "had scored",
          "ok": true,
          "why": "Сожаление о прошлом — If I *had scored*."
         },
         {
          "t": "scored",
          "why": "*scored* без had — 2-й тип. Матч уже прошёл — *had scored*."
         },
         {
          "t": "would have scored",
          "why": "would have после if не ставят: If I *had scored*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, if the team ___ more last week, you would have been fitter.",
        "opts": [
         {
          "t": "had trained",
          "ok": true,
          "why": "Упрёк о прошлом — If the team *had trained*."
         },
         {
          "t": "trained",
          "why": "*trained* без had — 2-й тип. Это прошлая неделя — *had trained*."
         },
         {
          "t": "would have trained",
          "why": "would have после if не ставят: If the team *had trained*."
         }
        ]
       },
       {
        "who": 1,
        "t": "True. If we had been fitter, we ___ in the second half.",
        "opts": [
         {
          "t": "wouldn't have lost",
          "ok": true,
          "why": "Результат о прошлом — *wouldn't have lost*."
         },
         {
          "t": "wouldn't lose",
          "why": "*wouldn't lose* — 2-й тип, о сейчас. Матч уже прошёл — *wouldn't have lost*."
         },
         {
          "t": "won't lose",
          "why": "*won't* — реальное будущее. Это о прошлом — *wouldn't have lost*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Next season will be better!"
       }
      ],
      "why": "О прошлом: If + had + V3 → would / wouldn't have + V3."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "После *if* — had + V3, без would. Во второй части — would have + V3.",
   "items": [
    {
     "q": "Четыре предложения верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "If I had known, I would have helped.",
       "why": "Верно: had known → would have helped."
      },
      {
       "t": "If we would have left earlier, we would have caught the train.",
       "ok": true,
       "why": "Ошибка: would have после if не ставят. Нужно: If we *had left* earlier."
      },
      {
       "t": "If she hadn't been ill, she could have come.",
       "why": "Верно: hadn't been → could have come."
      },
      {
       "t": "If you had asked me, I might have said yes.",
       "why": "Верно: had asked → might have said."
      },
      {
       "t": "If they had won, they would have got a cup.",
       "why": "Верно: had won → would have got."
      }
     ],
     "why": "После if — had + V3; would / could / might have + V3 — только во второй части.",
     "retry": {
      "q": "Четыре предложения верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "If he had seen the sign, he would have stopped.",
        "why": "Верно: had seen → would have stopped."
       },
       {
        "t": "If we hadn't got lost, we could have arrived on time.",
        "why": "Верно: hadn't got → could have arrived."
       },
       {
        "t": "If I had studied, I would pass the exam last year.",
        "ok": true,
        "why": "Ошибка: это о прошлом (last year) — во второй части *would have passed*."
       },
       {
        "t": "If she had called me, I would have answered.",
        "why": "Верно: had called → would have answered."
       },
       {
        "t": "If you had worn a helmet, you might not have got hurt.",
        "why": "Верно: had worn → might not have got."
       }
      ],
      "why": "Обе части — о прошлом: had + V3 → would / could / might have + V3."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После if — had + V3, во второй части — would have + V3. В вопросе would — перед you. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы я знал, я бы тебе сказал.",
     "words": [
      "if",
      "I",
      "had",
      "known",
      "I",
      "would",
      "have",
      "told",
      "you"
     ],
     "answer": "If I had known, I would have told you.",
     "alt": [
      "I would have told you if I had known."
     ],
     "why": "*If I had known* → *I would have told* you.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "О прошлом — *would have*, а не will."
     },
     "other": "If I had known + I would have told you.",
     "retry": {
      "ru": "Если бы мы вышли раньше, мы бы успели на поезд.",
      "words": [
       "if",
       "we",
       "had",
       "left",
       "earlier",
       "we",
       "would",
       "have",
       "caught",
       "the",
       "train"
      ],
      "answer": "If we had left earlier, we would have caught the train.",
      "alt": [
       "We would have caught the train if we had left earlier."
      ],
      "why": "*If we had left* → *we would have caught*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "О прошлом — *would have*, а не will."
      },
      "other": "If we had left earlier + we would have caught the train."
     }
    },
    {
     "ru": "Что бы ты сделал, если бы потерял паспорт?",
     "words": [
      "what",
      "would",
      "you",
      "have",
      "done",
      "if",
      "you",
      "had",
      "lost",
      "your",
      "passport"
     ],
     "answer": "What would you have done if you had lost your passport?",
     "alt": [
      "If you had lost your passport what would you have done?"
     ],
     "why": "Вопрос о прошлом: *What would you have done* + if you *had lost*.",
     "extra": [
      "did"
     ],
     "extraWhy": {
      "did": "В вопросе 3-го типа — *would you have done*, did не нужен."
     },
     "wrong": [
      {
       "a": "what you would have done if you had lost your passport",
       "why": "В вопросе *would* стоит перед you: What *would you* have done…"
      }
     ],
     "other": "What would you have done + if you had lost your passport?",
     "retry": {
      "ru": "Что бы ты сказал, если бы она тебя спросила?",
      "words": [
       "what",
       "would",
       "you",
       "have",
       "said",
       "if",
       "she",
       "had",
       "asked",
       "you"
      ],
      "answer": "What would you have said if she had asked you?",
      "alt": [
       "If she had asked you what would you have said?"
      ],
      "why": "Вопрос о прошлом: *What would you have said* + if she *had asked*.",
      "extra": [
       "did"
      ],
      "extraWhy": {
       "did": "В вопросе 3-го типа — *would you have said*, did не нужен."
      },
      "wrong": [
       {
        "a": "what you would have said if she had asked you",
        "why": "В вопросе *would* стоит перед you: What *would you* have said…"
       }
      ],
      "other": "What would you have said + if she had asked you?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь пару: had + V3 → would / could / might have + V3. would после if не ставят.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If I had got up earlier, I wouldn't have missed the bus.",
       "ok": true,
       "why": "had got → wouldn't have missed. Всё верно.",
       "brief": "had + V3 → wouldn't have — верно."
      },
      {
       "s": "If she had took the job, she would have moved to Leeds.",
       "ok": false,
       "why": "После had — V3: had *taken*.",
       "brief": "Нужно had taken."
      },
      {
       "s": "If we had known, we could have helped.",
       "ok": true,
       "why": "had known → could have helped. Всё верно.",
       "brief": "had known → could have — верно."
      },
      {
       "s": "If you would have called me, I would have come.",
       "ok": false,
       "why": "would после if не ставят: If you *had called* me…",
       "brief": "Нужно If you had called."
      },
      {
       "s": "If he had worked harder, he would get the job.",
       "ok": false,
       "why": "Это о прошлом — *would have got* the job.",
       "brief": "Нужно would have got."
      },
      {
       "s": "If they hadn't argued, they might have won.",
       "ok": true,
       "why": "hadn't argued → might have won. Всё верно.",
       "brief": "hadn't + V3 → might have — верно."
      }
     ],
     "why": "3-й тип: if + had + V3 → would / could / might have + V3.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If I had seen you, I would have said hello.",
        "ok": true,
        "why": "had seen → would have said. Всё верно.",
        "brief": "had + V3 → would have — верно."
       },
       {
        "s": "If we had went by car, we would have arrived sooner.",
        "ok": false,
        "why": "После had — V3: had *gone*.",
        "brief": "Нужно had gone."
       },
       {
        "s": "If she would have asked, I would have helped.",
        "ok": false,
        "why": "would после if не ставят: If she *had asked*…",
        "brief": "Нужно If she had asked."
       },
       {
        "s": "If you had told me, I could have come with you.",
        "ok": true,
        "why": "had told → could have come. Всё верно.",
        "brief": "had told → could have — верно."
       },
       {
        "s": "If he had saved money, he would buy a car last year.",
        "ok": false,
        "why": "Это о прошлом (last year) — *would have bought*.",
        "brief": "Нужно would have bought."
       },
       {
        "s": "If I hadn't fallen, I might have won the race.",
        "ok": true,
        "why": "hadn't fallen → might have won. Всё верно.",
        "brief": "hadn't + V3 → might have — верно."
       }
      ],
      "why": "3-й тип: if + had + V3 → would / could / might have + V3."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После had и после would have — третья форма (V3). О прошлом — would, а не will.",
   "items": [
    {
     "s": "If I had knew the answer, I would have told you.",
     "bad": 3,
     "fix": [
      "known"
     ],
     "why": "После had — третья форма: know — knew — *known*.",
     "wrong": [
      {
       "a": [
        "know",
        "knowed"
       ],
       "why": "После had — третья форма: *known*."
      }
     ],
     "pick": {
      "0": "*If* — верно.",
      "7": "*would have told* — верно."
     },
     "retry": {
      "s": "If we had took a taxi, we wouldn't have been late.",
      "bad": 3,
      "fix": [
       "taken"
      ],
      "why": "После had — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take",
         "taked"
        ],
        "why": "После had — третья форма: *taken*."
       }
      ],
      "pick": {
       "0": "*If* — верно.",
       "7": "*wouldn't have been* — верно."
      }
     }
    },
    {
     "s": "If she had studied harder, she would have pass the exam.",
     "bad": 8,
     "fix": [
      "passed"
     ],
     "why": "После would have — третья форма: *passed*.",
     "wrong": [
      {
       "a": [
        "passing",
        "passes"
       ],
       "why": "После would have — третья форма: *passed*."
      }
     ],
     "pick": {
      "2": "*had studied* — верно, после if had + V3.",
      "6": "*would have* — верно."
     },
     "retry": {
      "s": "If you had asked me, I would have give you a lift.",
      "bad": 8,
      "fix": [
       "given"
      ],
      "why": "После would have — третья форма: give — gave — *given*.",
      "wrong": [
       {
        "a": [
         "gave",
         "gived"
        ],
        "why": "После would have — третья форма: *given*."
       }
      ],
      "pick": {
       "2": "*had asked* — верно, после if had + V3.",
       "6": "*would have* — верно."
      }
     }
    },
    {
     "s": "If we had left earlier, we will have caught the train.",
     "bad": 6,
     "fix": [
      "would",
      "could",
      "might"
     ],
     "why": "О прошлом — *would have* caught (можно could / might).",
     "wrong": [
      {
       "a": [
        "shall",
        "can"
       ],
       "why": "Это о прошлом — *would* (could, might) have + V3."
      }
     ],
     "pick": {
      "2": "*had left* — верно, после if had + V3.",
      "8": "*caught* — верно: catch — caught — caught."
     },
     "retry": {
      "s": "If he had seen the sign, he will have stopped.",
      "bad": 7,
      "fix": [
       "would",
       "could",
       "might"
      ],
      "why": "О прошлом — *would have* stopped (можно could / might).",
      "wrong": [
       {
        "a": [
         "shall",
         "can"
        ],
        "why": "Это о прошлом — *would* (could, might) have + V3."
       }
      ],
      "pick": {
       "2": "*had seen* — верно, после if had + V3.",
       "9": "*stopped* — верно, V3."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Какое had — «если бы»?",
   "hint": "*had* в условии «если бы» стоит после if и перед V3. А had + существительное — это «имел, было».",
   "items": [
    {
     "task": "Нажми на все *had*, которые входят в условие «если бы» (3-й тип).",
     "text": "Last month Jake had a job interview at a bank. He got up late and missed the bus. If he had set his alarm, he would have arrived on time. The manager said, \"If you had come on time, we might have given you the job.\"",
     "ok": [
      20,
      35
     ],
     "notes": {
      "3": "Это *had* — «у него было» (собеседование). Это не условие."
     },
     "why": "Условие «если бы»: If he *had set*, If you *had come* — had + V3 после if. had a job interview — «у него было собеседование».",
     "retry": {
      "task": "Нажми на все *had*, которые входят в условие «если бы» (3-й тип).",
      "text": "On Saturday Mia had a big party. Lots of people came, but her best friend Tom didn't. If he had known about it, he would have come. Mia said, \"If I had sent him a message, he wouldn't have missed it.\"",
      "ok": [
       19,
       31
      ],
      "notes": {
       "3": "Это *had* — «у неё была» (вечеринка). Это не условие."
      },
      "why": "Условие «если бы»: If he *had known*, If I *had sent* — had + V3 после if. had a big party — «у неё была вечеринка»."
     }
    }
   ]
  }
 ]
};
