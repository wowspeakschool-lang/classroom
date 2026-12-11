/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditionals-type-2-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I were you…; If it wasn't raining…",
 "memo": {
  "rule": "Ещё о 2-м типе (*если бы…* сейчас): *were* вместо was, совет *If I were you…* и Past Continuous в части с if — когда воображаем, что *прямо сейчас* всё иначе.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "{b:were}\n{b:was}",
     "с I, he, she, it: *were* (так правильнее) или *was* (в разговоре)",
     "If I {b:were} taller, I would play basketball.\nЕсли бы я был выше, я бы играл в баскетбол."
    ],
    [
     "совет",
     "{b:If I were you}, I'd…\n«на твоём месте я бы…» — только *were*",
     "{b:If I were you}, I'd {p:see} a doctor.\nНа твоём месте я бы сходил к врачу."
    ],
    [
     "{o:Past Continuous}",
     "was / were + V-ing — то, что идёт *прямо сейчас*",
     "If it {o:wasn't raining}, we {p:would go} out.\nЕсли бы не шёл дождь, мы бы пошли гулять."
    ]
   ]
  },
  "tables": [
   {
    "title": "Past Continuous: на самом деле — наоборот",
    "head": [
     "Если бы…",
     "Что сейчас на самом деле"
    ],
    "rows": [
     [
      "If I {g:weren't feeling} ill,\nЕсли бы я не болел,",
      "I {r:am feeling} ill.\nЯ сейчас болею."
     ],
     [
      "If Tom {g:were wearing} a coat,\nЕсли бы Том был в пальто,",
      "Tom {r:isn't wearing} a coat.\nТом сейчас без пальто."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I was you, I'd go to bed.",
    "good": "If I were you, I'd go to bed.",
    "why": "В совете — только *were*."
   },
   {
    "bad": "If it didn't rain now, we would go out.",
    "good": "If it wasn't raining now, we would go out.",
    "why": "Дождь идёт *прямо сейчас* — Past Continuous: wasn't + V-ing."
   },
   {
    "bad": "If I were you, I will take an umbrella.",
    "good": "If I were you, I would take an umbrella.",
    "why": "После *If I were you* — *would* (I'd)."
   }
  ],
  "remember": "Совет «на твоём месте я бы…» — всегда *If I {b:were} you, I'd* (I would) + глагол.",
  "note": "*were* подходит ко всем: If I / he / she / it were… *was* с I, he, she, it тоже говорят, но в официальной речи и в совете If I were you — только *were*. С you, we, they — только *were*.",
  "examples": [
   {
    "en": "If I were you, I'd drink some warm tea with honey.",
    "ru": "На твоём месте я бы выпил тёплого чаю с мёдом."
   },
   {
    "en": "If my sister weren't so busy, she would cook more often.",
    "ru": "Если бы моя сестра не была так занята, она бы чаще готовила."
   },
   {
    "en": "If it wasn't snowing, we could play football.",
    "ru": "Если бы не шёл снег, мы могли бы поиграть в футбол."
   },
   {
    "en": "If Dad weren't working now, he would help me with my project.",
    "ru": "Если бы папа сейчас не работал, он бы помог мне с проектом."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Совет — только *If I were you*. Был бы / не был бы — *were (was)*. То, что идёт прямо сейчас, — *was / were + V-ing*.",
   "items": [
    {
     "q": "If I ___ you, I'd drink some warm milk before bed.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "Совет «на твоём месте» — *If I were you*."
      },
      {
       "t": "was",
       "why": "В совете «на твоём месте» — только *were*: If I *were* you."
      },
      {
       "t": "am",
       "why": "*am* — настоящее. Совет «на твоём месте» — If I *were* you."
      }
     ],
     "retry": {
      "q": "If I ___ you, I wouldn't eat that old yoghurt.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Совет «на твоём месте» — *If I were you*."
       },
       {
        "t": "was",
        "why": "В совете «на твоём месте» — только *were*: If I *were* you."
       },
       {
        "t": "am",
        "why": "*am* — настоящее. Совет «на твоём месте» — If I *were* you."
       }
      ]
     }
    },
    {
     "q": "If my brother ___ so lazy, he would help with the cooking.",
     "opts": [
      {
       "t": "weren't",
       "ok": true,
       "why": "2-й тип: в части с if — прошедшее от be: *weren't* (в разговоре можно и wasn't)."
      },
      {
       "t": "isn't",
       "why": "*isn't* — настоящее, так строят 1-й тип. Во второй части *would* — значит *weren't*."
      },
      {
       "t": "wouldn't be",
       "why": "*would* в часть с if не ставят. Нужно *weren't*."
      }
     ],
     "retry": {
      "q": "If Emma ___ so busy, she would come to the party.",
      "opts": [
       {
        "t": "weren't",
        "ok": true,
        "why": "2-й тип: в части с if — прошедшее от be: *weren't* (в разговоре можно и wasn't)."
       },
       {
        "t": "isn't",
        "why": "*isn't* — настоящее, так строят 1-й тип. Во второй части *would* — значит *weren't*."
       },
       {
        "t": "wouldn't be",
        "why": "*would* в часть с if не ставят. Нужно *weren't*."
       }
      ]
     }
    },
    {
     "q": "We would go to the park if it ___ right now.",
     "opts": [
      {
       "t": "wasn't raining",
       "ok": true,
       "why": "Дождь идёт *прямо сейчас* — воображаем, что нет: Past Continuous *wasn't raining*."
      },
      {
       "t": "didn't rain",
       "why": "*didn't rain* — просто «не шёл бы вообще». А дождь идёт *прямо сейчас* — нужно *wasn't raining*."
      },
      {
       "t": "isn't raining",
       "why": "*isn't raining* — настоящее (1-й тип). Во второй части *would* — значит *wasn't raining*."
      }
     ],
     "retry": {
      "q": "If Dad ___ dinner right now, he would help you with your homework.",
      "opts": [
       {
        "t": "weren't cooking",
        "ok": true,
        "why": "Папа готовит *прямо сейчас* — воображаем, что нет: Past Continuous *weren't cooking*."
       },
       {
        "t": "didn't cook",
        "why": "*didn't cook* — «не готовил бы вообще». А папа готовит *прямо сейчас* — нужно *weren't cooking*."
       },
       {
        "t": "isn't cooking",
        "why": "*isn't cooking* — настоящее (1-й тип). Во второй части *would* — значит *weren't cooking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На твоём месте я бы…",
   "hint": "Совет: *If I were you, I'd* (I would) + глагол. Воображаемое условие — Past Simple.",
   "items": [
    {
     "names": [
      "Olivia",
      "Ben"
     ],
     "scene": "У Бена болит голова, а завтра контрольная. Оливия даёт советы.",
     "lines": [
      {
       "who": 1,
       "t": "I've got a terrible headache, and I've got a maths test tomorrow."
      },
      {
       "who": 0,
       "t": "Poor you! If I ___ you, I'd go to bed early tonight.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Совет — *If I were you*."
        },
        {
         "t": "was",
         "why": "В совете «на твоём месте» — только *were*: If I *were* you."
        },
        {
         "t": "am",
         "why": "*am* — настоящее. Совет «на твоём месте» — If I *were* you."
        }
       ]
      },
      {
       "who": 1,
       "t": "But I need to revise!"
      },
      {
       "who": 0,
       "t": "If I were you, I ___ for an hour and then stop.",
       "opts": [
        {
         "t": "would revise",
         "ok": true,
         "why": "После *If I were you* — *would* + глагол."
        },
        {
         "t": "will revise",
         "why": "*will* — реальное будущее. В совете «на твоём месте я бы…» — *would revise*."
        },
        {
         "t": "revised",
         "why": "*revised* — Past Simple. В совете нужно *would* + глагол: *would revise*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what about my headache?"
      },
      {
       "who": 0,
       "t": "You aren't drinking enough water. If you ___ more water, your head wouldn't hurt so much.",
       "opts": [
        {
         "t": "drank",
         "ok": true,
         "why": "Воображаемое условие — Past Simple: *drank*."
        },
        {
         "t": "drink",
         "why": "*drink* — настоящее (1-й тип). Во второй части *wouldn't* — значит *drank*."
        },
        {
         "t": "would drink",
         "why": "*would* в часть с if не ставят. Нужно *drank*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks, Olivia. You sound like my mum!"
      }
     ],
     "why": "Совет — *If I were you, I'd…* (только were). Во второй части — *would* + глагол.",
     "retry": {
      "names": [
       "Mia",
       "Jake"
      ],
      "scene": "У Джейка болят глаза, но он хочет доиграть в видеоигру. Мия даёт советы.",
      "lines": [
       {
        "who": 1,
        "t": "My eyes hurt, but I want to finish this game."
       },
       {
        "who": 0,
        "t": "If I ___ you, I'd stop now.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Совет — *If I were you*."
         },
         {
          "t": "was",
          "why": "В совете «на твоём месте» — только *were*: If I *were* you."
         },
         {
          "t": "am",
          "why": "*am* — настоящее. Совет «на твоём месте» — If I *were* you."
         }
        ]
       },
       {
        "who": 1,
        "t": "Just one more level!"
       },
       {
        "who": 0,
        "t": "Seriously, if I were you, I ___ a break.",
        "opts": [
         {
          "t": "would take",
          "ok": true,
          "why": "После *If I were you* — *would* + глагол."
         },
         {
          "t": "will take",
          "why": "*will* — реальное будущее. В совете «на твоём месте я бы…» — *would take*."
         },
         {
          "t": "took",
          "why": "*took* — Past Simple. В совете нужно *would* + глагол: *would take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, OK."
       },
       {
        "who": 0,
        "t": "And you're always eating crisps! If you ___ fruit instead, you'd feel better.",
        "opts": [
         {
          "t": "ate",
          "ok": true,
          "why": "Воображаемое условие — Past Simple: *ate*."
         },
         {
          "t": "eat",
          "why": "*eat* — настоящее (1-й тип). Во второй части *you'd* (would) — значит *ate*."
         },
         {
          "t": "would eat",
          "why": "*would* в часть с if не ставят. Нужно *ate*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Fine, pass me an apple."
       }
      ],
      "why": "Совет — *If I were you, I'd…* (только were). Во второй части — *would* + глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "be → *were* (с I, he, she, it можно was). То, что идёт прямо сейчас, — *was / were (not)* + V-ing. Сокращения тоже засчитаем.",
   "items": [
    {
     "q": "If I ___ (be) taller, I would join the basketball team.",
     "answers": [
      "were",
      "was"
     ],
     "why": "2-й тип, в части с if — прошедшее от be: с I — *were* (так правильнее) или *was*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — настоящее. Во второй части *would* — значит *were* (или was)."
      },
      {
       "a": [
        "would be"
       ],
       "why": "*would* в часть с if не ставят. Нужно *were* (или was)."
      },
      {
       "a": [
        "been",
        "be"
       ],
       "why": "В части с if нужно прошедшее от be: *were* (или was)."
      }
     ],
     "other": "be в части с if → were (was).",
     "retry": {
      "q": "If Lucy ___ (be) older, she could join the gym.",
      "answers": [
       "were",
       "was"
      ],
      "why": "2-й тип, в части с if — прошедшее от be: с she — *were* (так правильнее) или *was*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — настоящее. Во второй части *could* — значит *were* (или was)."
       },
       {
        "a": [
         "would be"
        ],
        "why": "*would* в часть с if не ставят. Нужно *were* (или was)."
       },
       {
        "a": [
         "been",
         "be"
        ],
        "why": "В части с if нужно прошедшее от be: *were* (или was)."
       }
      ],
      "other": "be в части с if → were (was)."
     }
    },
    {
     "q": "If you ___ (not / watch) TV right now, you could help me in the kitchen.",
     "answers": [
      "weren't watching",
      "were not watching"
     ],
     "why": "Ты смотришь ТВ *прямо сейчас* — воображаем, что нет: Past Continuous *weren't watching*.",
     "wrong": [
      {
       "a": [
        "didn't watch",
        "did not watch"
       ],
       "why": "*didn't watch* — «не смотрел бы вообще». А ты смотришь *прямо сейчас* — процесс: *weren't watching*."
      },
      {
       "a": [
        "aren't watching",
        "are not watching"
       ],
       "why": "Это настоящее (1-й тип). Во второй части *could* — значит *weren't watching*."
      },
      {
       "a": [
        "wasn't watching",
        "was not watching"
       ],
       "why": "С *you* — только *were*: *weren't watching*."
      }
     ],
     "other": "Прямо сейчас → were(n't) + V-ing.",
     "retry": {
      "q": "If the baby ___ (not / sleep) now, we could listen to music.",
      "answers": [
       "wasn't sleeping",
       "weren't sleeping",
       "was not sleeping",
       "were not sleeping"
      ],
      "why": "Малыш спит *прямо сейчас* — воображаем, что нет: Past Continuous *wasn't sleeping*.",
      "wrong": [
       {
        "a": [
         "didn't sleep",
         "did not sleep"
        ],
        "why": "*didn't sleep* — «не спал бы вообще». А малыш спит *прямо сейчас* — процесс: *wasn't sleeping*."
       },
       {
        "a": [
         "isn't sleeping",
         "is not sleeping"
        ],
        "why": "Это настоящее (1-й тип). Во второй части *could* — значит *wasn't sleeping*."
       }
      ],
      "other": "Прямо сейчас → wasn't / weren't + V-ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Проблема и совет",
   "hint": "Подбери к каждой проблеме подходящий совет «на твоём месте я бы…».",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a sore throat.",
       "r": "If I were you, I'd drink some tea with honey.",
       "why": "Болит горло — чай с мёдом."
      },
      {
       "l": "I'm always tired in the mornings.",
       "r": "If I were you, I'd go to bed earlier.",
       "why": "Утром уставший — ложись раньше."
      },
      {
       "l": "I want to lose weight.",
       "r": "If I were you, I'd stop eating junk food.",
       "why": "Хочешь похудеть — откажись от фастфуда."
      },
      {
       "l": "My tooth hurts.",
       "r": "If I were you, I'd see a dentist.",
       "why": "Болит зуб — к стоматологу."
      },
      {
       "l": "I've cut my finger.",
       "r": "If I were you, I'd put a plaster on it.",
       "why": "Порезал палец — наклей пластырь."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I feel stressed before exams.",
        "r": "If I were you, I'd try some yoga.",
        "why": "Нервничаешь перед экзаменами — попробуй йогу."
       },
       {
        "l": "I've got a high temperature.",
        "r": "If I were you, I'd stay in bed.",
        "why": "Высокая температура — лежи в постели."
       },
       {
        "l": "I never have time for breakfast.",
        "r": "If I were you, I'd get up ten minutes earlier.",
        "why": "Не успеваешь позавтракать — вставай на 10 минут раньше."
       },
       {
        "l": "My eyes hurt after computer games.",
        "r": "If I were you, I'd take a break from the screen.",
        "why": "Болят глаза от игр — отдохни от экрана."
       },
       {
        "l": "I'm allergic to cats.",
        "r": "If I were you, I wouldn't visit Aunt Kate — she's got three cats.",
        "why": "Аллергия на кошек — не ходи к тёте, у которой три кошки."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по образцу",
   "hint": "Совет: *If I were you, I'd* + глагол. То, что идёт прямо сейчас: *If it wasn't (weren't)* + V-ing. Сокращения тоже засчитаем.",
   "items": [
    {
     "src": "*Coach:* «You should drink more water during training.»",
     "task": "Дай тот же совет. Начни так: If I were you, …",
     "answers": [
      "If I were you, I would drink more water during training.",
      "If I were you, I'd drink more water during training."
     ],
     "why": "Совет «на твоём месте я бы…» — *If I were you, I'd (I would) drink*…",
     "wrong": [
      {
       "a": [
        "If I was you, I would drink more water during training.",
        "If I was you, I'd drink more water during training."
       ],
       "why": "В совете «на твоём месте» — только *were*: If I *were* you."
      },
      {
       "a": [
        "If I were you, I will drink more water during training.",
        "If I were you, I'll drink more water during training."
       ],
       "why": "После *If I were you* — *would* (I'd), не will."
      },
      {
       "a": [
        "If I were you, I would to drink more water during training.",
        "If I were you, I'd to drink more water during training."
       ],
       "why": "После *would* — без to: I'd *drink*."
      }
     ],
     "other": "If I were you, I'd + глагол из совета.",
     "retry": {
      "src": "*Nurse:* «You should eat more fruit and vegetables.»",
      "task": "Дай тот же совет. Начни так: If I were you, …",
      "answers": [
       "If I were you, I would eat more fruit and vegetables.",
       "If I were you, I'd eat more fruit and vegetables."
      ],
      "why": "Совет «на твоём месте я бы…» — *If I were you, I'd (I would) eat*…",
      "wrong": [
       {
        "a": [
         "If I was you, I would eat more fruit and vegetables.",
         "If I was you, I'd eat more fruit and vegetables."
        ],
        "why": "В совете «на твоём месте» — только *were*: If I *were* you."
       },
       {
        "a": [
         "If I were you, I will eat more fruit and vegetables.",
         "If I were you, I'll eat more fruit and vegetables."
        ],
        "why": "После *If I were you* — *would* (I'd), не will."
       },
       {
        "a": [
         "If I were you, I would to eat more fruit and vegetables.",
         "If I were you, I'd to eat more fruit and vegetables."
        ],
        "why": "После *would* — без to: I'd *eat*."
       }
      ],
      "other": "If I were you, I'd + глагол из совета."
     }
    },
    {
     "src": "It's snowing, so we can't play football.",
     "task": "Начни так: If it …",
     "answers": [
      "If it wasn't snowing, we could play football.",
      "If it was not snowing, we could play football.",
      "If it weren't snowing, we could play football.",
      "If it were not snowing, we could play football.",
      "If it wasn't snowing, we would play football.",
      "If it was not snowing, we would play football.",
      "If it was not snowing, we'd play football.",
      "If it wasn't snowing, we'd play football.",
      "If it weren't snowing, we would play football.",
      "If it were not snowing, we would play football.",
      "If it were not snowing, we'd play football.",
      "If it weren't snowing, we'd play football."
     ],
     "why": "Снег идёт *прямо сейчас* → If it *wasn't snowing*; не можем → we *could play*.",
     "wrong": [
      {
       "a": [
        "If it didn't snow, we could play football.",
        "If it did not snow, we could play football.",
        "If it didn't snow, we would play football.",
        "If it did not snow, we would play football.",
        "If it did not snow, we'd play football.",
        "If it didn't snow, we'd play football."
       ],
       "why": "Снег идёт *прямо сейчас* — процесс: If it *wasn't snowing*…"
      },
      {
       "a": [
        "If it isn't snowing, we can play football.",
        "If it is not snowing, we can play football.",
        "If it's not snowing, we can play football.",
        "If it isn't snowing, we will play football.",
        "If it is not snowing, we will play football.",
        "If it is not snowing, we'll play football.",
        "If it's not snowing, we will play football.",
        "If it's not snowing, we'll play football.",
        "If it isn't snowing, we'll play football.",
        "If it isn't snowing, we could play football.",
        "If it is not snowing, we could play football.",
        "If it's not snowing, we could play football."
       ],
       "why": "Это настоящее (1-й тип). Воображаем: If it *wasn't snowing*, we *could* play…"
      },
      {
       "a": [
        "If it wasn't snowing, we can play football.",
        "If it was not snowing, we can play football.",
        "If it wasn't snowing, we will play football.",
        "If it was not snowing, we will play football.",
        "If it was not snowing, we'll play football.",
        "If it wasn't snowing, we'll play football."
       ],
       "why": "Во второй части 2-го типа — *could / would*: we *could* play football."
      }
     ],
     "other": "Условие: If it wasn't snowing, результат: we could play football.",
     "retry": {
      "src": "Dad is working, so he can't take us to the cinema.",
      "task": "Начни так: If Dad …",
      "answers": [
       "If Dad wasn't working, he could take us to the cinema.",
       "If Dad was not working, he could take us to the cinema.",
       "If Dad weren't working, he could take us to the cinema.",
       "If Dad were not working, he could take us to the cinema.",
       "If Dad wasn't working, he would take us to the cinema.",
       "If Dad was not working, he would take us to the cinema.",
       "If Dad was not working, he'd take us to the cinema.",
       "If Dad wasn't working, he'd take us to the cinema.",
       "If Dad weren't working, he would take us to the cinema.",
       "If Dad were not working, he would take us to the cinema.",
       "If Dad were not working, he'd take us to the cinema.",
       "If Dad weren't working, he'd take us to the cinema."
      ],
      "why": "Папа работает *прямо сейчас* → If Dad *wasn't working*; не может → he *could take*.",
      "wrong": [
       {
        "a": [
         "If Dad didn't work, he could take us to the cinema.",
         "If Dad did not work, he could take us to the cinema.",
         "If Dad didn't work, he would take us to the cinema.",
         "If Dad did not work, he would take us to the cinema.",
         "If Dad did not work, he'd take us to the cinema.",
         "If Dad didn't work, he'd take us to the cinema."
        ],
        "why": "Папа работает *прямо сейчас* — процесс: If Dad *wasn't working*…"
       },
       {
        "a": [
         "If Dad isn't working, he can take us to the cinema.",
         "If Dad is not working, he can take us to the cinema.",
         "If Dad isn't working, he will take us to the cinema.",
         "If Dad is not working, he will take us to the cinema.",
         "If Dad is not working, he'll take us to the cinema.",
         "If Dad isn't working, he'll take us to the cinema.",
         "If Dad isn't working, he could take us to the cinema.",
         "If Dad is not working, he could take us to the cinema."
        ],
        "why": "Это настоящее (1-й тип). Воображаем: If Dad *wasn't working*, he *could* take…"
       },
       {
        "a": [
         "If Dad wasn't working, he can take us to the cinema.",
         "If Dad was not working, he can take us to the cinema.",
         "If Dad wasn't working, he will take us to the cinema.",
         "If Dad was not working, he will take us to the cinema.",
         "If Dad was not working, he'll take us to the cinema.",
         "If Dad wasn't working, he'll take us to the cinema."
        ],
        "why": "Во второй части 2-го типа — *could / would*: he *could* take us…"
       }
      ],
      "other": "Условие: If Dad wasn't working, результат: he could take us to the cinema."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Continuous после if",
   "hint": "Ищи глаголы на -ing, перед которыми стоит *was / were (not)* в части с *if*. То, что происходит на самом деле, — Present Continuous (is / are + -ing).",
   "items": [
    {
     "task": "Нажми на глаголы с -ing в частях с *if* — это Past Continuous: воображаем, что сейчас всё иначе.",
     "text": "I'm so bored! It's raining and Mum is working. If it wasn't raining, I would go to the park. If Mum wasn't working, she could take me to the pool. And if my best friend wasn't staying with her grandma, we would play together.",
     "ok": [
      12,
      22,
      36
     ],
     "notes": {
      "4": "*It's raining* — Present Continuous: дождь идёт *на самом деле*. Отмечать нужно -ing после *wasn't* в части с if.",
      "8": "*Mum is working* — Present Continuous: мама *на самом деле* работает. Отмечать нужно -ing в части с if.",
      "12": "Верно: if it *wasn't raining* — Past Continuous, воображаемое «сейчас».",
      "22": "Верно: if Mum *wasn't working* — Past Continuous, воображаемое «сейчас».",
      "36": "Верно: if my best friend *wasn't staying* — Past Continuous, воображаемое «сейчас».",
      "2": "*bored* — «скучно», это не Past Continuous."
     },
     "why": "Past Continuous в части с *if* — *wasn't raining, wasn't working, wasn't staying*: так представляют, что *прямо сейчас* всё иначе. *It's raining*, *Mum is working* — Present Continuous: то, что происходит на самом деле.",
     "retry": {
      "task": "Нажми на глаголы с -ing в частях с *if* — это Past Continuous: воображаем, что сейчас всё иначе.",
      "text": "I'm so tired! My brother is playing the drums and the neighbours are shouting. If he wasn't playing the drums, I could sleep. If the neighbours weren't shouting, I would feel better. And if my phone wasn't ringing all the time, I might finally relax.",
      "ok": [
       17,
       27,
       37
      ],
      "notes": {
       "6": "*My brother is playing* — Present Continuous: брат *на самом деле* играет. Отмечать нужно -ing после *wasn't* в части с if.",
       "13": "*the neighbours are shouting* — Present Continuous: соседи *на самом деле* кричат. Отмечать нужно -ing в части с if.",
       "17": "Верно: if he *wasn't playing* — Past Continuous, воображаемое «сейчас».",
       "27": "Верно: if the neighbours *weren't shouting* — Past Continuous, воображаемое «сейчас».",
       "37": "Верно: if my phone *wasn't ringing* — Past Continuous, воображаемое «сейчас».",
       "2": "*tired* — «уставший», это не Past Continuous."
      },
      "why": "Past Continuous в части с *if* — *wasn't playing, weren't shouting, wasn't ringing*: так представляют, что *прямо сейчас* всё иначе. *is playing*, *are shouting* — Present Continuous: то, что происходит на самом деле."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Совет — только *If I were you, I'd…*. С I, he, she, it в остальных случаях можно *were* и *was*. Прямо сейчас — *was / were + V-ing*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If I were you, I'd see a doctor.",
       "ok": true,
       "why": "Совет: *If I were you, I'd* + глагол. Всё верно.",
       "brief": "Верный совет."
      },
      {
       "s": "If I was you, I'd take an umbrella.",
       "ok": false,
       "why": "В совете «на твоём месте» — только *were*: If I *were* you…",
       "brief": "В совете — только were."
      },
      {
       "s": "If she was a bit older, she could get a part-time job.",
       "ok": true,
       "why": "С *she* в части с if можно и *was* (в разговоре), и *were*. Всё верно.",
       "brief": "С she можно was."
      },
      {
       "s": "If it didn't rain now, we would go for a walk.",
       "ok": false,
       "why": "Дождь идёт *прямо сейчас* — Past Continuous: If it *wasn't raining* now…",
       "brief": "Нужно wasn't raining."
      },
      {
       "s": "If he weren't feeling ill, he would come to the match.",
       "ok": true,
       "why": "Он болеет *сейчас* — Past Continuous *weren't feeling*. Всё верно.",
       "brief": "Past Continuous — верно."
      },
      {
       "s": "If I were you, I will drink some hot tea.",
       "ok": false,
       "why": "После *If I were you* — *would*: I'*d* drink some hot tea.",
       "brief": "Нужно I'd (I would)."
      }
     ],
     "why": "*If I were you* — только were. *was / were* в остальных случаях с I, he, she, it — оба верны. Прямо сейчас — was / were + V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If I were you, I wouldn't eat so much sugar.",
        "ok": true,
        "why": "Совет: *If I were you, I wouldn't* + глагол. Всё верно.",
        "brief": "Верный совет."
       },
       {
        "s": "If I was you, I'd go to bed.",
        "ok": false,
        "why": "В совете «на твоём месте» — только *were*: If I *were* you…",
        "brief": "В совете — только were."
       },
       {
        "s": "If my dad wasn't so busy, he would cook more often.",
        "ok": true,
        "why": "С *he (my dad)* в части с if можно и *was* (в разговоре), и *were*. Всё верно.",
        "brief": "С he можно was."
       },
       {
        "s": "If you didn't talk on the phone right now, you could help me.",
        "ok": false,
        "why": "Ты говоришь по телефону *прямо сейчас* — Past Continuous: If you *weren't talking*…",
        "brief": "Нужно weren't talking."
       },
       {
        "s": "If they weren't playing outside, they would hear the phone.",
        "ok": true,
        "why": "Они играют на улице *сейчас* — Past Continuous *weren't playing*. Всё верно.",
        "brief": "Past Continuous — верно."
       },
       {
        "s": "If I were you, I'd to ask the teacher.",
        "ok": false,
        "why": "После *I'd (I would)* — без to: I'd *ask* the teacher.",
        "brief": "Лишнее to."
       }
      ],
      "why": "*If I were you* — только were. *was / were* в остальных случаях с I, he, she, it — оба верны. Прямо сейчас — was / were + V-ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Совет: If I were you, I'd… То, что сейчас: If + wasn't / weren't + V-ing. Одно слово лишнее.",
   "items": [
    {
     "ru": "На твоём месте я бы не ел этот торт.",
     "words": [
      "if",
      "I",
      "were",
      "you",
      "I",
      "wouldn't",
      "eat",
      "this",
      "cake"
     ],
     "answer": "If I were you, I wouldn't eat this cake.",
     "why": "Совет: *If I were you, I wouldn't* + глагол.",
     "extra": [
      "was"
     ],
     "extraWhy": {
      "was": "В совете «на твоём месте» — только *were*: If I *were* you."
     },
     "alt": [
      "I wouldn't eat this cake if I were you."
     ],
     "other": "Начни с If I were you, потом: I wouldn't eat this cake.",
     "retry": {
      "ru": "На твоём месте я бы надел тёплый шарф.",
      "words": [
       "if",
       "I",
       "were",
       "you",
       "I'd",
       "wear",
       "a",
       "warm",
       "scarf"
      ],
      "answer": "If I were you, I'd wear a warm scarf.",
      "why": "Совет: *If I were you, I'd* + глагол.",
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "В совете «на твоём месте» — только *were*: If I *were* you."
      },
      "alt": [
       "I'd wear a warm scarf if I were you."
      ],
      "other": "Начни с If I were you, потом: I'd wear a warm scarf."
     }
    },
    {
     "ru": "Если бы сейчас не шёл снег, мы могли бы покататься на велосипедах.",
     "words": [
      "if",
      "it",
      "wasn't",
      "snowing",
      "now",
      "we",
      "could",
      "ride",
      "our",
      "bikes"
     ],
     "answer": "If it wasn't snowing now, we could ride our bikes.",
     "why": "Снег идёт прямо сейчас — Past Continuous: *wasn't snowing*. «могли бы» — *could ride*.",
     "extra": [
      "didn't"
     ],
     "extraWhy": {
      "didn't": "Снег идёт *прямо сейчас* — Past Continuous: *wasn't snowing*. didn't не нужен."
     },
     "alt": [
      "We could ride our bikes if it wasn't snowing now."
     ],
     "other": "Начни с If it wasn't snowing now, потом: we could ride our bikes.",
     "retry": {
      "ru": "Если бы Кейт сейчас не делала уроки, она пошла бы с нами.",
      "words": [
       "if",
       "Kate",
       "wasn't",
       "doing",
       "her",
       "homework",
       "now",
       "she",
       "would",
       "come",
       "with",
       "us"
      ],
      "answer": "If Kate wasn't doing her homework now, she would come with us.",
      "why": "Кейт делает уроки прямо сейчас — Past Continuous: *wasn't doing*. Результат — *would come*.",
      "extra": [
       "didn't"
      ],
      "extraWhy": {
       "didn't": "Кейт делает уроки *прямо сейчас* — Past Continuous: *wasn't doing*. didn't не нужен."
      },
      "alt": [
       "Kate would come with us if she wasn't doing her homework now."
      ],
      "other": "Начни с If Kate wasn't doing her homework now, потом: she would come with us."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: в совете — *were*; то, что идёт сейчас, — *wasn't / weren't* + V-ing; во второй части — *would*.",
   "items": [
    {
     "s": "If I was you, I'd go to the dentist today.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "Совет «на твоём месте» — только *were*: If I *were* you.",
     "wrong": [
      {
       "a": [
        "am",
        "be",
        "would be"
       ],
       "why": "Совет «на твоём месте» — If I *were* you."
      }
     ],
     "pick": {
      "4": "*I'd* (I would) во второй части — верно.",
      "5": "*go* — начальная форма после I'd, верно."
     },
     "retry": {
      "s": "If I am you, I'd buy some cough sweets.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "Совет «на твоём месте» — только *were*: If I *were* you.",
      "wrong": [
       {
        "a": [
         "was",
         "be",
         "would be"
        ],
        "why": "Совет «на твоём месте» — только *were*."
       }
      ],
      "pick": {
       "4": "*I'd* (I would) во второй части — верно.",
       "5": "*buy* — начальная форма после I'd, верно."
      }
     }
    },
    {
     "s": "If Jane isn't wearing headphones right now, she would hear us.",
     "bad": 2,
     "fix": [
      "wasn't",
      "weren't"
     ],
     "why": "Во второй части *would* — значит 2-й тип: в части с if *wasn't* (weren't) wearing.",
     "wrong": [
      {
       "a": [
        "didn't",
        "doesn't",
        "wouldn't"
       ],
       "why": "Джейн в наушниках *прямо сейчас* — Past Continuous: *wasn't* wearing."
      }
     ],
     "pick": {
      "3": "*wearing* — верно: процесс прямо сейчас, -ing.",
      "8": "*would hear* — верно: результат во 2-м типе."
     },
     "retry": {
      "s": "If the kids aren't making so much noise, I could hear the TV.",
      "bad": 3,
      "fix": [
       "weren't"
      ],
      "why": "Во второй части *could* — значит 2-й тип: в части с if *weren't* making.",
      "wrong": [
       {
        "a": [
         "wasn't"
        ],
        "why": "*the kids* — их много, поэтому *weren't*."
       },
       {
        "a": [
         "didn't",
         "don't",
         "wouldn't"
        ],
        "why": "Дети шумят *прямо сейчас* — Past Continuous: *weren't* making."
       }
      ],
      "pick": {
       "4": "*making* — верно: процесс прямо сейчас, -ing.",
       "9": "*could hear* — верно: результат во 2-м типе."
      }
     }
    },
    {
     "s": "If I were you, I will call the doctor.",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "После *If I were you* — *would*: I *would* call the doctor.",
     "wrong": [
      {
       "a": [
        "can",
        "shall",
        "won't"
       ],
       "why": "После *If I were you* — *would*."
      }
     ],
     "pick": {
      "2": "*were* в совете — верно.",
      "6": "*call* — начальная форма, верно."
     },
     "retry": {
      "s": "If I were you, I won't drink so much coffee.",
      "bad": 5,
      "fix": [
       "wouldn't"
      ],
      "why": "После *If I were you* — *would*: I *wouldn't* drink so much coffee.",
      "wrong": [
       {
        "a": [
         "don't",
         "didn't",
         "can't"
        ],
        "why": "После *If I were you* — *would (not)*: *wouldn't*."
       }
      ],
      "pick": {
       "2": "*were* в совете — верно.",
       "6": "*drink* — начальная форма, верно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Совет начинается с *If I were you* — «на твоём месте». Если человек мечтает о себе, это не совет.",
   "items": [
    {
     "q": "Четыре предложения — советы другу. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "If I were you, I'd take a break.",
       "why": "Подходит: «на твоём месте я бы отдохнул» — совет."
      },
      {
       "t": "If I were you, I wouldn't skip breakfast.",
       "why": "Подходит: «на твоём месте я бы не пропускал завтрак» — совет."
      },
      {
       "t": "If I were taller, I would play basketball.",
       "ok": true,
       "why": "Это не совет: говорящий мечтает *о себе* — «если бы я был выше». Советы начинаются с If I were *you*."
      },
      {
       "t": "If I were you, I'd wear a helmet.",
       "why": "Подходит: «на твоём месте я бы надел шлем» — совет."
      },
      {
       "t": "If I were you, I'd ask the school nurse.",
       "why": "Подходит: «на твоём месте я бы спросил школьную медсестру» — совет."
      }
     ],
     "why": "Совет — *If I were you, I'd…* Остальное с were — воображаемая ситуация, а не совет.",
     "retry": {
      "q": "Четыре предложения — советы другу. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "If I were you, I'd drink some water.",
        "why": "Подходит: «на твоём месте я бы попил воды» — совет."
       },
       {
        "t": "If I were a bird, I would fly to Africa.",
        "ok": true,
        "why": "Это не совет: говорящий мечтает *о себе* — «если бы я был птицей». Советы начинаются с If I were *you*."
       },
       {
        "t": "If I were you, I wouldn't eat that.",
        "why": "Подходит: «на твоём месте я бы это не ел» — совет."
       },
       {
        "t": "If I were you, I'd call your grandma.",
        "why": "Подходит: «на твоём месте я бы позвонил бабушке» — совет."
       },
       {
        "t": "If I were you, I'd see a doctor.",
        "why": "Подходит: «на твоём месте я бы сходил к врачу» — совет."
       }
      ],
      "why": "Совет — *If I were you, I'd…* Остальное с were — воображаемая ситуация, а не совет."
     }
    }
   ]
  }
 ]
};
