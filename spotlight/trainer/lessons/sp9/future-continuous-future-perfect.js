/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-future-continuous-future-perfect",
 "grade": 9,
 "group": "10+",
 "module": "Module 4 · Technology",
 "topic": "Future Continuous",
 "title": "Future Continuous и Future Perfect",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "Два будущих времени. *Future Continuous* — в какой-то момент действие будет *идти*. *Future Perfect* — к какому-то моменту оно будет *уже сделано*.",
  "table": {
   "head": [
    "",
    "{b:Future Continuous}\nв процессе",
    "{p:Future Perfect}\nуже сделано"
   ],
   "rows": [
    [
     "Форма",
     "will {b:be} + V{b:-ing}",
     "will {p:have} + V3"
    ],
    [
     "Сигнал",
     "*at 5 pm tomorrow*\n*this time tomorrow*\nв 5 вечера, завтра в это время",
     "*by* Friday, *by then*,\n*by the time*, *before*\nк пятнице, к тому времени"
    ],
    [
     "{g:+}",
     "At 6 pm I'll {b:be playing} online.\nВ 6 вечера я буду играть онлайн.",
     "By 6 pm I'll {p:have finished}.\nК 6 вечера я уже закончу."
    ],
    [
     "{r:−}",
     "I {r:won't} {b:be using} it.\nЯ не буду им пользоваться.",
     "They {r:won't} {p:have repaired} it.\nОни ещё не успеют его починить."
    ],
    [
     "?",
     "*Will* you {b:be using} it?\nТебе он будет нужен?",
     "*Will* you {p:have finished}?\nТы уже закончишь?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Все способы сказать о будущем",
    "head": [
     "Форма",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "will + V",
      "решаю прямо сейчас",
      "Great! I'll buy it.\nКласс! Куплю его."
     ],
     [
      "be going to + V",
      "вижу, что сейчас случится",
      "Look! It's going to fall!\nСмотри! Сейчас упадёт!"
     ],
     [
      "will {b:be} + V{b:-ing}",
      "буду в процессе в момент",
      "This time tomorrow I'll {b:be sitting} my exam.\nЗавтра в это время я буду сдавать экзамен."
     ],
     [
      "will {p:have} + V3",
      "уже сделаю к моменту",
      "By the time you get back, I'll {p:have charged} your phone.\nК твоему возвращению я уже заряжу твой телефон."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This time tomorrow I will be install it.",
    "good": "This time tomorrow I will be installing it.",
    "why": "После *will be* — глагол с *-ing*."
   },
   {
    "bad": "By Monday Tom will has repaired it.",
    "good": "By Monday Tom will have repaired it.",
    "why": "После *will* — всегда *have*, даже с he / she / it."
   },
   {
    "bad": "By Friday I'll be fixing it.",
    "good": "By Friday I'll have fixed it.",
    "why": "*by* — «к»: уже сделано — *will have* + V3."
   }
  ],
  "remember": "Видишь *by* («к») — это {p:will have + V3}. Видишь точный момент (*at 5 pm*, *this time tomorrow*) — это {b:will be + V-ing}.",
  "note": "*Will you be using…?* — вежливо спросить о чужих планах: «Тебе не понадобится…? Можно взять?» После *by the time* и *before* — настоящее время: By the time you *get* home… -ing: chat → cha*tting*, use → u*sing*.",
  "examples": [
   {
    "en": "This time tomorrow we'll be testing our new robot.",
    "ru": "Завтра в это время мы будем испытывать нашего нового робота."
   },
   {
    "en": "At 8 pm I'll be chatting with my cousin on a video call.",
    "ru": "В 8 вечера я буду болтать с двоюродным братом по видеосвязи."
   },
   {
    "en": "By Friday the engineers will have repaired the school computers.",
    "ru": "К пятнице инженеры уже починят школьные компьютеры."
   },
   {
    "en": "I won't have finished my project until Sunday.",
    "ru": "Я не закончу проект раньше воскресенья."
   },
   {
    "en": "Will you be using the printer this afternoon?",
    "ru": "Тебе сегодня днём будет нужен принтер?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Future Continuous: *will be + V-ing* — процесс в момент будущего. Future Perfect: *will have + V3* — уже сделано к моменту будущего.",
   "items": [
    {
     "q": "Don't call me at 7 tonight. I ___ up my new games console and I won't hear the phone.",
     "opts": [
      {
       "t": "will be setting",
       "ok": true,
       "why": "В этот момент действие будет *идти* (в 7 вечера буду как раз настраивать) — Future Continuous: *will be + V-ing*."
      },
      {
       "t": "will setting",
       "why": "Пропущено *be*: Future Continuous — это *will be + V-ing*."
      },
      {
       "t": "will have set",
       "why": "Это Future Perfect — «уже закончу к этому моменту». А здесь человек в этот момент будет занят, действие в процессе: *will be + V-ing*."
      }
     ],
     "retry": {
      "q": "Don't text me at 4 tomorrow. I ___ my science project to the class, so my phone will be off.",
      "opts": [
       {
        "t": "will be presenting",
        "ok": true,
        "why": "В этот момент действие будет *идти* (в 4 буду как раз выступать) — Future Continuous: *will be + V-ing*."
       },
       {
        "t": "will presenting",
        "why": "Пропущено *be*: Future Continuous — это *will be + V-ing*."
       },
       {
        "t": "will have presented",
        "why": "Это Future Perfect — «уже закончу к этому моменту». А здесь человек в этот момент будет занят, действие в процессе: *will be + V-ing*."
       }
      ]
     }
    },
    {
     "q": "By Friday, our IT teacher ___ new software on all the school computers.",
     "opts": [
      {
       "t": "will have installed",
       "ok": true,
       "why": "«К пятнице уже установит» — результат к моменту в будущем: Future Perfect, *will have + V3*."
      },
      {
       "t": "will have install",
       "why": "После *have* нужна 3-я форма глагола (V3): *installed*."
      },
      {
       "t": "will be installing",
       "why": "*by* — «к»: важно, что к этому моменту всё будет *уже сделано*. Это Future Perfect: *will have installed*."
      }
     ],
     "retry": {
      "q": "By the end of the year, my brother ___ his first mobile app.",
      "opts": [
       {
        "t": "will have created",
        "ok": true,
        "why": "«К концу года уже создаст» — результат к моменту в будущем: Future Perfect, *will have + V3*."
       },
       {
        "t": "will have create",
        "why": "После *have* нужна 3-я форма глагола (V3): *created*."
       },
       {
        "t": "will be creating",
        "why": "*by* — «к»: важно, что к этому моменту всё будет *уже сделано*. Это Future Perfect: *will have created*."
       }
      ]
     }
    },
    {
     "q": "Don't worry, Dad ___ the printer before you need it tomorrow morning.",
     "opts": [
      {
       "t": "will have fixed",
       "ok": true,
       "why": "«Починит до того, как он тебе понадобится» — будет уже сделано — Future Perfect: *will have + V3*."
      },
      {
       "t": "will have fixing",
       "why": "После *have* не ставим -ing. Future Perfect — *will have + V3*: *will have fixed*."
      },
      {
       "t": "will fixed",
       "why": "Пропущено *have*: после will не бывает V3. Нужно *will have fixed*."
      }
     ],
     "retry": {
      "q": "Don't worry, the battery ___ by the time you leave.",
      "opts": [
       {
        "t": "will have charged",
        "ok": true,
        "why": "«Зарядится к тому времени, как ты уйдёшь» — будет уже сделано — Future Perfect: *will have + V3*."
       },
       {
        "t": "will have charging",
        "why": "После *have* не ставим -ing. Future Perfect — *will have + V3*: *will have charged*."
       },
       {
        "t": "will charged",
        "why": "Пропущено *have*: после will не бывает V3. Нужно *will have charged*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Future Continuous: впиши глагол",
   "say": "Поставь глагол из скобок в Future Continuous. Если в скобках есть not — сделай отрицание.",
   "hint": "Future Continuous: *will be + V-ing*, отрицание — *won't be + V-ing*, вопрос — *will* + подлежащее + *be + V-ing*. Помни правила -ing: write — writing, stop — stopping.",
   "items": [
    {
     "q": "This time next week, we ___ (test) our robot at the science fair.",
     "answers": [
      "will be testing",
      "'ll be testing"
     ],
     "why": "*This time next week* — момент в будущем, действие будет идти: *will be testing*.",
     "wrong": [
      {
       "a": [
        "will test"
       ],
       "why": "*will test* — просто «испытаем». А «в это время на следующей неделе» — процесс: *will be testing*."
      },
      {
       "a": [
        "will have tested"
       ],
       "why": "*will have tested* — «уже испытаем к…» (Future Perfect). Здесь «в это время будем испытывать» — процесс."
      },
      {
       "a": [
        "will be test"
       ],
       "why": "После *will be* — глагол с окончанием *-ing*."
      }
     ],
     "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*.",
     "retry": {
      "q": "This time tomorrow, Dad ___ (fly) to Berlin for a technology fair.",
      "answers": [
       "will be flying"
      ],
      "why": "*This time tomorrow* — момент в будущем, действие будет идти: *will be flying*.",
      "wrong": [
       {
        "a": [
         "will fly"
        ],
        "why": "*will fly* — просто «полетит». А «завтра в это время» — процесс: *will be flying*."
       },
       {
        "a": [
         "will have flown"
        ],
        "why": "*will have flown* — «уже долетит к…» (Future Perfect). Здесь «в это время будет лететь» — процесс."
       },
       {
        "a": [
         "will be fly"
        ],
        "why": "После *will be* — глагол с окончанием *-ing*."
       }
      ],
      "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*."
     }
    },
    {
     "q": "At 9 pm I ___ (chat) with my cousin in Canada on a video call.",
     "answers": [
      "will be chatting",
      "'ll be chatting"
     ],
     "why": "*At 9 pm* — момент, разговор будет идти: *will be chatting*. В chat согласная удваивается: chat — chatting.",
     "wrong": [
      {
       "a": [
        "will be chating"
       ],
       "why": "Короткий глагол на согласную после ударной гласной — согласная удваивается: chat — *chatting*."
      },
      {
       "a": [
        "will chat"
       ],
       "why": "*At 9 pm* — в этот момент разговор будет в процессе, значит *will be + V-ing*: *will be chatting*."
      },
      {
       "a": [
        "will be chat"
       ],
       "why": "После *will be* — глагол с окончанием *-ing*."
      }
     ],
     "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*.",
     "retry": {
      "q": "At 5 pm Kate ___ (shop) for a new laptop with her dad.",
      "answers": [
       "will be shopping"
      ],
      "why": "*At 5 pm* — момент, действие будет идти: *will be shopping*. В shop согласная удваивается: shop — shopping.",
      "wrong": [
       {
        "a": [
         "will be shoping"
        ],
        "why": "Короткий глагол на согласную после ударной гласной — согласная удваивается: shop — *shopping*."
       },
       {
        "a": [
         "will shop"
        ],
        "why": "*At 5 pm* — в этот момент действие будет в процессе, значит *will be + V-ing*: *will be shopping*."
       },
       {
        "a": [
         "will be shop"
        ],
        "why": "После *will be* — глагол с окончанием *-ing*."
       }
      ],
      "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*."
     }
    },
    {
     "q": "Take my laptop. I ___ (not / use) it tonight — I'm going to the cinema.",
     "answers": [
      "won't be using",
      "will not be using"
     ],
     "why": "Отрицание в Future Continuous: *won't be + V-ing*. Use теряет e: use — using.",
     "wrong": [
      {
       "a": [
        "won't use",
        "will not use"
       ],
       "why": "Это Future Simple. В задании нужно Future Continuous: *won't be using*."
      },
      {
       "a": [
        "won't be useing",
        "will not be useing"
       ],
       "why": "Немое *e* на конце перед -ing выпадает: use — *using*."
      },
      {
       "a": [
        "will be not using"
       ],
       "why": "*not* ставится сразу после will: *won't be* / *will not be*."
      }
     ],
     "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*.",
     "retry": {
      "q": "You can use the games console. I ___ (not / play) this evening — I've got a test tomorrow.",
      "answers": [
       "won't be playing",
       "will not be playing"
      ],
      "why": "Отрицание в Future Continuous: *won't be + V-ing*.",
      "wrong": [
       {
        "a": [
         "won't play",
         "will not play"
        ],
        "why": "Это Future Simple. В задании нужно Future Continuous: *won't be playing*."
       },
       {
        "a": [
         "won't be play",
         "will not be play"
        ],
        "why": "После *will be* — глагол с окончанием *-ing*."
       },
       {
        "a": [
         "will be not playing"
        ],
        "why": "*not* ставится сразу после will: *won't be* / *will not be*."
       }
      ],
      "other": "Нужна форма Future Continuous: *will be* + глагол с *-ing*."
     }
    },
    {
     "q": "What ___ (you / do) at 10 o'clock tomorrow morning?",
     "answers": [
      "will you be doing"
     ],
     "why": "Вопрос в Future Continuous: *will* + подлежащее + *be + V-ing*: What *will you be doing*…?",
     "wrong": [
      {
       "a": [
        "you will be doing"
       ],
       "why": "В вопросе *will* ставим перед подлежащим: *will you be doing*."
      },
      {
       "a": [
        "will be you doing"
       ],
       "why": "*be* остаётся после подлежащего: *will you be doing*."
      },
      {
       "a": [
        "will you do"
       ],
       "why": "Спрашиваем, чем человек будет занят в момент (at 10 o'clock) — процесс: *will you be doing*."
      }
     ],
     "other": "Вопрос: *will* + подлежащее + *be* + глагол с *-ing*.",
     "retry": {
      "q": "What ___ (your brother / do) this time tomorrow?",
      "answers": [
       "will your brother be doing"
      ],
      "why": "Вопрос в Future Continuous: *will* + подлежащее + *be + V-ing*: What *will your brother be doing*…?",
      "wrong": [
       {
        "a": [
         "your brother will be doing"
        ],
        "why": "В вопросе *will* ставим перед подлежащим: *will your brother be doing*."
       },
       {
        "a": [
         "will be your brother doing"
        ],
        "why": "*be* остаётся после подлежащего: *will your brother be doing*."
       },
       {
        "a": [
         "will your brother do"
        ],
        "why": "Спрашиваем, чем человек будет занят в момент (this time tomorrow) — процесс: *will your brother be doing*."
       }
      ],
      "other": "Вопрос: *will* + подлежащее + *be* + глагол с *-ing*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Future Perfect — «к какому-то моменту»: *by, by then, by the time, before*; форма *will have + V3*. Future Continuous — «в какой-то момент»: *this time tomorrow, at 5 pm*; форма *will be + V-ing*.",
   "items": [
    {
     "q": "Какое выражение времени — сигнал Future Continuous, а не Future Perfect?",
     "cards": [
      {
       "t": "this time tomorrow",
       "ok": true,
       "why": "«Завтра в это время» — момент, когда действие будет *идти*. Это сигнал Future Continuous: This time tomorrow I'll be flying."
      },
      {
       "t": "by Friday",
       "why": "*by* — «к»: к пятнице — сигнал Future Perfect: к этому моменту всё будет уже сделано."
      },
      {
       "t": "by the time you come home",
       "why": "*by the time* — «к тому времени, как» — сигнал Future Perfect: к этому моменту всё будет уже сделано."
      },
      {
       "t": "by then",
       "why": "*by then* — «к тому времени» — сигнал Future Perfect: к этому моменту всё будет уже сделано."
      },
      {
       "t": "before the end of the year",
       "why": "*before* — «до»: до конца года — сигнал Future Perfect: к этому моменту всё будет уже сделано."
      }
     ],
     "retry": {
      "q": "Какое выражение времени — сигнал Future Perfect, а не Future Continuous?",
      "cards": [
       {
        "t": "by Sunday",
        "ok": true,
        "why": "*by Sunday* — «к воскресенью»: важен результат. Это сигнал Future Perfect: By Sunday I'll have finished."
       },
       {
        "t": "this time next week",
        "why": "«На следующей неделе в это время» — момент, когда действие будет в процессе, — сигнал Future Continuous."
       },
       {
        "t": "at 8 pm tomorrow",
        "why": "«Завтра в 8 вечера» — момент, когда действие будет в процессе, — сигнал Future Continuous."
       },
       {
        "t": "at noon on Saturday",
        "why": "«В субботу в полдень» — момент, когда действие будет в процессе, — сигнал Future Continuous."
       },
       {
        "t": "this time tomorrow",
        "why": "«Завтра в это время» — момент, когда действие будет в процессе, — сигнал Future Continuous."
       }
      ]
     }
    },
    {
     "q": "Какая форма — НЕ Future Perfect?",
     "cards": [
      {
       "t": "will be charging",
       "ok": true,
       "why": "*will be + V-ing* — это Future Continuous (будет заряжаться). Future Perfect — *will have + V3*."
      },
      {
       "t": "will have sent",
       "why": "*will have + V3* (send — sent — sent) — Future Perfect."
      },
      {
       "t": "will have downloaded",
       "why": "*will have + V3* — Future Perfect."
      },
      {
       "t": "won't have finished",
       "why": "Отрицание Future Perfect: *won't have + V3*."
      },
      {
       "t": "will have broken",
       "why": "*will have + V3* (break — broke — broken) — Future Perfect."
      }
     ],
     "retry": {
      "q": "Какая форма — НЕ Future Continuous?",
      "cards": [
       {
        "t": "will have updated",
        "ok": true,
        "why": "*will have + V3* — это Future Perfect (уже обновит). Future Continuous — *will be + V-ing*."
       },
       {
        "t": "will be texting",
        "why": "*will be + V-ing* — Future Continuous."
       },
       {
        "t": "won't be working",
        "why": "Отрицание Future Continuous: *won't be + V-ing*."
       },
       {
        "t": "will be updating",
        "why": "*will be + V-ing* — Future Continuous."
       },
       {
        "t": "will be uploading",
        "why": "*will be + V-ing* — Future Continuous."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай отрицание или вопрос",
   "hint": "Отрицание: *won't have + V3*, *won't be + V-ing*. Вопрос: *Will* + подлежащее + *have + V3* / *be + V-ing*?",
   "items": [
    {
     "src": "The technicians will have repaired the school Wi-Fi by Monday.",
     "task": "Сделай отрицание.",
     "answers": [
      "The technicians won't have repaired the school Wi-Fi by Monday.",
      "The technicians will not have repaired the school Wi-Fi by Monday."
     ],
     "why": "Отрицание в Future Perfect: *won't have + V3*.",
     "wrong": [
      {
       "a": [
        "The technicians will have not repaired the school Wi-Fi by Monday."
       ],
       "why": "*not* ставится сразу после will: *won't have* / *will not have*."
      },
      {
       "a": [
        "The technicians won't have repair the school Wi-Fi by Monday.",
        "The technicians will not have repair the school Wi-Fi by Monday."
       ],
       "why": "После *have* — 3-я форма: *repaired*."
      }
     ],
     "other": "Начни так: The technicians won't have … — остальное не меняется.",
     "retry": {
      "src": "Sam will have downloaded the new game by tonight.",
      "task": "Сделай отрицание.",
      "answers": [
       "Sam won't have downloaded the new game by tonight.",
       "Sam will not have downloaded the new game by tonight."
      ],
      "why": "Отрицание в Future Perfect: *won't have + V3*.",
      "wrong": [
       {
        "a": [
         "Sam will have not downloaded the new game by tonight."
        ],
        "why": "*not* ставится сразу после will: *won't have* / *will not have*."
       },
       {
        "a": [
         "Sam won't have download the new game by tonight.",
         "Sam will not have download the new game by tonight."
        ],
        "why": "После *have* — 3-я форма: *downloaded*."
       }
      ],
      "other": "Начни так: Sam won't have … — остальное не меняется."
     }
    },
    {
     "src": "You will have finished your presentation by 3 o'clock.",
     "task": "Сделай вопрос.",
     "answers": [
      "Will you have finished your presentation by 3 o'clock?"
     ],
     "why": "Вопрос в Future Perfect: *Will* + подлежащее + *have + V3*?",
     "wrong": [
      {
       "a": [
        "Have you will finished your presentation by 3 o'clock?"
       ],
       "why": "На первое место выносим *will*, а *have* остаётся после подлежащего: Will you have finished…?"
      },
      {
       "a": [
        "Will have you finished your presentation by 3 o'clock?"
       ],
       "why": "*have* остаётся после подлежащего: Will *you have* finished…?"
      }
     ],
     "other": "Начни так: Will you have … ?",
     "retry": {
      "src": "Your parents will have bought a new computer by the weekend.",
      "task": "Сделай вопрос.",
      "answers": [
       "Will your parents have bought a new computer by the weekend?"
      ],
      "why": "Вопрос в Future Perfect: *Will* + подлежащее + *have + V3*?",
      "wrong": [
       {
        "a": [
         "Have your parents will bought a new computer by the weekend?"
        ],
        "why": "На первое место выносим *will*, а *have* остаётся после подлежащего: Will your parents have bought…?"
       },
       {
        "a": [
         "Will have your parents bought a new computer by the weekend?"
        ],
        "why": "*have* остаётся после подлежащего: Will *your parents have* bought…?"
       }
      ],
      "other": "Начни так: Will your parents have … ?"
     }
    },
    {
     "src": "Anna will be using the school printer at 2 pm.",
     "task": "Сделай вопрос.",
     "answers": [
      "Will Anna be using the school printer at 2 pm?"
     ],
     "why": "Вопрос в Future Continuous: *Will* + подлежащее + *be + V-ing*?",
     "wrong": [
      {
       "a": [
        "Will be Anna using the school printer at 2 pm?"
       ],
       "why": "*be* остаётся после подлежащего: Will *Anna be* using…?"
      },
      {
       "a": [
        "Will Anna using the school printer at 2 pm?"
       ],
       "why": "Пропущено *be*: Future Continuous — *will be + V-ing*."
      }
     ],
     "other": "Начни так: Will Anna be … ?",
     "retry": {
      "src": "The engineers will be testing the robot at noon.",
      "task": "Сделай вопрос.",
      "answers": [
       "Will the engineers be testing the robot at noon?"
      ],
      "why": "Вопрос в Future Continuous: *Will* + подлежащее + *be + V-ing*?",
      "wrong": [
       {
        "a": [
         "Will be the engineers testing the robot at noon?"
        ],
        "why": "*be* остаётся после подлежащего: Will *the engineers be* testing…?"
       },
       {
        "a": [
         "Will the engineers testing the robot at noon?"
        ],
        "why": "Пропущено *be*: Future Continuous — *will be + V-ing*."
       }
      ],
      "other": "Начни так: Will the engineers be … ?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Процесс или результат?",
   "say": "Какое время нужно в каждом предложении? Разложи по столбикам.",
   "hint": "Ищи слова-сигналы. Момент (*this time tomorrow, at 8 o'clock*) — процесс. «К» (*by, by the time, before*) — результат.",
   "items": [
    {
     "cols": [
      "Будет в процессе (will be + V-ing)",
      "Будет уже сделано (will have + V3)"
     ],
     "why": "Момент (this time tomorrow, at 8 o'clock) — процесс, Future Continuous. «К моменту» (by, before) — результат, Future Perfect.",
     "cards": [
      {
       "t": "This time tomorrow I … (sit) my IT exam.",
       "c": 0,
       "why": "*This time tomorrow* — момент в будущем, действие будет идти — Future Continuous: I'll be sitting."
      },
      {
       "t": "By 5 pm the battery … (charge) fully.",
       "c": 1,
       "why": "*By 5 pm* — «к» моменту будет уже сделано — Future Perfect: the battery will have charged."
      },
      {
       "t": "At 8 o'clock tonight Max … (stream) his game online.",
       "c": 0,
       "why": "*At 8 o'clock tonight* — момент в будущем, действие будет идти — Future Continuous: Max will be streaming."
      },
      {
       "t": "By the end of the month, the company … (launch) its new app.",
       "c": 1,
       "why": "*By the end of the month* — «к» моменту будет уже сделано — Future Perfect: will have launched."
      },
      {
       "t": "Don't phone at noon — we … (have) our robotics class.",
       "c": 0,
       "why": "В полдень урок будет идти — Future Continuous: we'll be having our robotics class."
      },
      {
       "t": "Our class … (design) the website before the summer holidays.",
       "c": 1,
       "why": "*before the summer holidays* — до каникул сайт будет уже готов, Future Perfect: will have designed."
      }
     ],
     "retry": {
      "cols": [
       "Будет в процессе (will be + V-ing)",
       "Будет уже сделано (will have + V3)"
      ],
      "why": "Момент (this time tomorrow, at 8 o'clock) — процесс, Future Continuous. «К моменту» (by, before) — результат, Future Perfect.",
      "cards": [
       {
        "t": "At 3 pm tomorrow we … (watch) a film about robots.",
        "c": 0,
        "why": "*At 3 pm tomorrow* — момент в будущем, действие будет идти — Future Continuous: we'll be watching."
       },
       {
        "t": "By Saturday I … (save) enough money for headphones.",
        "c": 1,
        "why": "*By Saturday* — «к» моменту будет уже сделано — Future Perfect: I'll have saved."
       },
       {
        "t": "This time next month my brother … (study) computer science in Kazan.",
        "c": 0,
        "why": "*This time next month* — момент в будущем, действие будет идти — Future Continuous: he'll be studying."
       },
       {
        "t": "By the time you wake up, Dad … (update) all the apps.",
        "c": 1,
        "why": "*By the time you wake up* — «к» моменту будет уже сделано — Future Perfect: Dad will have updated."
       },
       {
        "t": "Don't come at six — I … (have) a video call with my teacher.",
        "c": 0,
        "why": "В шесть разговор будет идти — Future Continuous: I'll be having a video call."
       },
       {
        "t": "The scientists … (build) a new robot before 2030.",
        "c": 1,
        "why": "*before 2030* — до 2030 года робот будет уже построен, Future Perfect: will have built."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Одолжишь гаджет?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "*Will you be + V-ing…?* — вежливый вопрос о планах. В какой-то момент занят — *will be + V-ing*. К какому-то времени уже сделаю — *will have + V3*.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "У Кейт сломался ноутбук, а завтра сдавать проект. Она пишет Лео.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, ___ your laptop this evening? Mine has crashed again!",
       "opts": [
        {
         "t": "will you be using",
         "ok": true,
         "why": "*Will you be + V-ing…?* — вежливый вопрос о чужих планах: «Тебе он не понадобится?»"
        },
        {
         "t": "will you have used",
         "why": "Это Future Perfect — «уже используешь к…». А спрашивают вежливо о планах: *will you be using*."
        },
        {
         "t": "will you using",
         "why": "Пропущено *be*: Future Continuous — *will you be using*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry, I will. At 7 o'clock I ___ with my grandma on a video call.",
       "opts": [
        {
         "t": "will be chatting",
         "ok": true,
         "why": "В это время действие будет идти — Future Continuous: *will be + V-ing*."
        },
        {
         "t": "will have chatted",
         "why": "Future Perfect — «уже закончу к…». А здесь в это время человек будет занят — процесс: *will be chatting*."
        },
        {
         "t": "will chatting",
         "why": "Пропущено *be*: *will be chatting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What about later?"
      },
      {
       "who": 1,
       "t": "Our calls are never long. By 8 I ___, so you can come and take it.",
       "opts": [
        {
         "t": "will have finished",
         "ok": true,
         "why": "*By …* — «к» этому времени уже закончу: Future Perfect, *will have + V3*."
        },
        {
         "t": "will be finishing",
         "why": "*will be finishing* — «буду как раз заканчивать». Но после этого можно забрать вещь — значит, к этому времени всё будет *уже сделано*: *will have finished*."
        },
        {
         "t": "will have finish",
         "why": "После *have* — 3-я форма: *finished*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great, thanks! I'll come round at half past eight."
      }
     ],
     "why": "*Will you be using…?* — вежливо спрашиваем о планах. «В это время буду занят» — процесс (Future Continuous). «К такому-то времени закончу» — результат (Future Perfect).",
     "retry": {
      "names": [
       "Mia",
       "Tom"
      ],
      "scene": "Мие нужен графический планшет Тома для проекта по рисованию.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, ___ your drawing tablet tomorrow afternoon? I need it for my art project.",
        "opts": [
         {
          "t": "will you be using",
          "ok": true,
          "why": "*Will you be + V-ing…?* — вежливый вопрос о чужих планах: «Тебе он не понадобится?»"
         },
         {
          "t": "will you have used",
          "why": "Это Future Perfect — «уже используешь к…». А спрашивают вежливо о планах: *will you be using*."
         },
         {
          "t": "will you using",
          "why": "Пропущено *be*: Future Continuous — *will you be using*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, sorry. From 2 to 4 I ___ a poster for our school website.",
        "opts": [
         {
          "t": "will be designing",
          "ok": true,
          "why": "В это время действие будет идти — Future Continuous: *will be + V-ing*."
         },
         {
          "t": "will have designed",
          "why": "Future Perfect — «уже закончу к…». А здесь в это время человек будет занят — процесс: *will be designing*."
         },
         {
          "t": "will designing",
          "why": "Пропущено *be*: *will be designing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! And after that?"
       },
       {
        "who": 1,
        "t": "By half past four I ___, so the tablet is all yours.",
        "opts": [
         {
          "t": "will have finished",
          "ok": true,
          "why": "*By …* — «к» этому времени уже закончу: Future Perfect, *will have + V3*."
         },
         {
          "t": "will be finishing",
          "why": "*will be finishing* — «буду как раз заканчивать». Но после этого можно забрать вещь — значит, к этому времени всё будет *уже сделано*: *will have finished*."
         },
         {
          "t": "will have finish",
          "why": "После *have* — 3-я форма: *finished*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Brilliant! I'll come at five then."
       }
      ],
      "why": "*Will you be using…?* — вежливо спрашиваем о планах. «В это время буду занят» — процесс (Future Continuous). «К такому-то времени закончу» — результат (Future Perfect)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Школа будущего",
   "hint": "Future Perfect — *will have + V3*. Ищи *will have* и нажимай на глагол сразу после него. *will be + V-ing* — другое время.",
   "items": [
    {
     "task": "Нажми на все глаголы в Future Perfect — только на сам глагол в 3-й форме (V3), без will и have.",
     "text": "By 2040, robots will have replaced the old blackboards in our school. Every student will be learning with a personal tablet. Teachers will have created thousands of online lessons. At 9 am we will be talking to AI helpers, and by lunchtime we will have finished all our tasks!",
     "ok": [
      5,
      24,
      45
     ],
     "notes": {
      "16": "*will be learning* — Future Continuous (будем учиться — процесс), а не Future Perfect.",
      "35": "*will be talking* — Future Continuous (будем разговаривать — процесс), а не Future Perfect."
     },
     "why": "Future Perfect = *will have + V3*: will have *replaced*, will have *created*, will have *finished*. А *will be learning*, *will be talking* — Future Continuous.",
     "retry": {
      "task": "Нажми на все глаголы в Future Perfect — только на сам глагол в 3-й форме (V3), без will и have.",
      "text": "By the end of this year, my dad will have bought a 3D printer. This time next year, he will be printing toys for the whole family. By then, he will have made a robot dog for me, and my sister will have designed her own phone case.",
      "ok": [
       10,
       32,
       43
      ],
      "notes": {
       "21": "*will be printing* — Future Continuous (будет печатать — процесс), а не Future Perfect."
      },
      "why": "Future Perfect = *will have + V3*: will have *bought* (buy — bought — bought), will have *made* (make — made — made), will have *designed*. А *will be printing* — Future Continuous."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь каждую часть формы. Future Continuous — *will be + V-ing*, Future Perfect — *will have + V3*. После will глагол всегда в начальной форме.",
   "items": [
    {
     "s": "This time tomorrow I will be install the new software.",
     "bad": 6,
     "fix": [
      "installing"
     ],
     "why": "Future Continuous: *will be + V-ing* — will be *installing*.",
     "wrong": [
      {
       "a": [
        "installed"
       ],
       "why": "*installed* — 3-я форма, она нужна после *will have*. После *will be* — -ing."
      }
     ],
     "pick": {
      "5": "*be* на месте: Future Continuous — will be + V-ing. Ошибка в глаголе после be."
     },
     "retry": {
      "s": "At 6 pm my brother will be repair his laptop.",
      "bad": 7,
      "fix": [
       "repairing"
      ],
      "why": "Future Continuous: *will be + V-ing* — will be *repairing*.",
      "wrong": [
       {
        "a": [
         "repaired"
        ],
        "why": "*repaired* — 3-я форма, она нужна после *will have*. После *will be* — -ing."
       }
      ],
      "pick": {
       "6": "*be* на месте: Future Continuous — will be + V-ing. Ошибка в глаголе после be."
      }
     }
    },
    {
     "s": "By Friday the engineers will have fix all the computers.",
     "bad": 6,
     "fix": [
      "fixed"
     ],
     "why": "Future Perfect: *will have + V3* — will have *fixed*.",
     "wrong": [
      {
       "a": [
        "fixing"
       ],
       "why": "После *have* -ing не ставим. Future Perfect — will have + V3: *fixed*."
      }
     ],
     "pick": {
      "5": "*have* на месте: Future Perfect — will have + V3. Ошибка в глаголе после have."
     },
     "retry": {
      "s": "By next week Lisa will have write her blog post about robots.",
      "bad": 6,
      "fix": [
       "written"
      ],
      "why": "Future Perfect: *will have + V3*. write — wrote — *written*.",
      "wrong": [
       {
        "a": [
         "wrote"
        ],
        "why": "*wrote* — 2-я форма (прошедшее время). После *have* нужна 3-я: *written*."
       },
       {
        "a": [
         "writing"
        ],
        "why": "После *have* -ing не ставим. Future Perfect — will have + V3: *written*."
       }
      ],
      "pick": {
       "5": "*have* на месте: Future Perfect — will have + V3. Ошибка в глаголе после have."
      }
     }
    },
    {
     "s": "By Monday Tom will has repaired the printer.",
     "bad": 4,
     "fix": [
      "have"
     ],
     "why": "После *will* — всегда начальная форма глагола: *will have*, даже с he/she/it.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "После *will* — начальная форма: *will have*, не will had."
      },
      {
       "a": [
        "be"
       ],
       "why": "*will be* + V3 здесь не подходит: «к понедельнику уже починит» — Future Perfect, *will have repaired*."
      }
     ],
     "pick": {
      "5": "*repaired* — верная 3-я форма. Ошибка в слове перед ней."
     },
     "retry": {
      "s": "By then my sister will has saved enough money for a new phone.",
      "bad": 5,
      "fix": [
       "have"
      ],
      "why": "После *will* — всегда начальная форма глагола: *will have*, даже с he/she/it.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После *will* — начальная форма: *will have*, не will had."
       },
       {
        "a": [
         "be"
        ],
        "why": "*will be* + V3 здесь не подходит: «к тому времени уже накопит» — Future Perfect, *will have saved*."
       }
      ],
      "pick": {
       "6": "*saved* — верная 3-я форма. Ошибка в слове перед ней."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Какое будущее?",
   "hint": "Процесс в момент будущего — *will be + V-ing*. Уже сделано к моменту — *will have + V3*. Решение прямо сейчас — *will + V*. Видим, что сейчас случится, — *be going to*.",
   "items": [
    {
     "q": "Правильно ли выбрано время? Вспомни все способы говорить о будущем.",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "This time tomorrow I'll be sitting my computer science exam.",
       "ok": true,
       "why": "Всё верно: *this time tomorrow* — момент, действие будет идти — Future Continuous.",
       "brief": "Момент в будущем + процесс — Future Continuous."
      },
      {
       "s": "By the end of the year I'll be saving enough money for a new tablet.",
       "ok": false,
       "why": "«К концу года накоплю» — результат к моменту: нужно Future Perfect — *I'll have saved*.",
       "brief": "*by* — результат к моменту: I'll have saved."
      },
      {
       "s": "This smartwatch is great! I'll have bought it.",
       "ok": false,
       "why": "Решение принято прямо сейчас — это Future Simple: *I'll buy it*. Future Perfect — про то, что будет сделано к моменту.",
       "brief": "Решение в момент речи — Future Simple: I'll buy it."
      },
      {
       "s": "Look! The printer is going to fall off the desk!",
       "ok": true,
       "why": "Всё верно: видим, что сейчас случится, — прогноз по признакам, *be going to*.",
       "brief": "Прогноз по тому, что видим, — be going to."
      },
      {
       "s": "By the time you get back, I'll have charged your phone.",
       "ok": true,
       "why": "Всё верно: *by the time* — к моменту всё будет уже сделано — Future Perfect.",
       "brief": "*by the time* — результат к моменту: Future Perfect."
      }
     ],
     "why": "Future Continuous — процесс в момент будущего; Future Perfect — уже сделано к моменту; *will* — решение в момент речи; *be going to* — прогноз по признакам.",
     "retry": {
      "q": "Правильно ли выбрано время? Вспомни все способы говорить о будущем.",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "At 9 o'clock tonight we'll be watching a documentary about robots.",
        "ok": true,
        "why": "Всё верно: *at 9 o'clock tonight* — момент, действие будет идти — Future Continuous.",
        "brief": "Момент в будущем + процесс — Future Continuous."
       },
       {
        "s": "By Sunday Dad will be repairing our old computer, so we can use it on Monday.",
        "ok": false,
        "why": "«К воскресенью починит, и в понедельник можно пользоваться» — результат к моменту: *will have repaired*.",
        "brief": "*by* — результат к моменту: will have repaired."
       },
       {
        "s": "The phone is ringing. — I'll have answered it!",
        "ok": false,
        "why": "Решение принято прямо сейчас — это Future Simple: *I'll answer it*.",
        "brief": "Решение в момент речи — Future Simple: I'll answer it."
       },
       {
        "s": "Be careful! You're going to drop your new phone!",
        "ok": true,
        "why": "Всё верно: видим, что сейчас случится, — прогноз по признакам, *be going to*.",
        "brief": "Прогноз по тому, что видим, — be going to."
       },
       {
        "s": "Ben will have uploaded the video before the lesson starts.",
        "ok": true,
        "why": "Всё верно: *before the lesson starts* — до начала урока видео будет уже загружено — Future Perfect.",
        "brief": "*before* — результат к моменту: Future Perfect."
       }
      ],
      "why": "Future Continuous — процесс в момент будущего; Future Perfect — уже сделано к моменту; *will* — решение в момент речи; *be going to* — прогноз по признакам."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Future Continuous: *will be + V-ing*. Future Perfect: *will have + V3*. Время (by…, at…, this time…) — в начале или в конце предложения.",
   "items": [
    {
     "ru": "К тому времени, как ты вернёшься, я уже починю твой ноутбук.",
     "words": [
      "by",
      "the",
      "time",
      "you",
      "get",
      "back,",
      "I",
      "will",
      "have",
      "fixed",
      "your",
      "laptop"
     ],
     "extra": [
      "be"
     ],
     "answer": "By the time you get back, I will have fixed your laptop.",
     "why": "*By the time* — «к тому времени, как»: результат к моменту — Future Perfect, *will have + V3*.",
     "extraWhy": {
      "be": "*be* нужно в Future Continuous. «Уже починю к…» — результат: *will have fixed*."
     },
     "other": "Начни с By the time you get back, потом — I will have + V3.",
     "alt": [
      "I will have fixed your laptop by the time you get back."
     ],
     "wrong": [
      {
       "a": "By the time you get back, I have will fixed your laptop.",
       "why": "Сначала *will*, потом *have*: will have fixed."
      }
     ],
     "retry": {
      "ru": "К концу недели Маша уже скачает все уроки.",
      "words": [
       "by",
       "the",
       "end",
       "of",
       "the",
       "week,",
       "Masha",
       "will",
       "have",
       "downloaded",
       "all",
       "the",
       "lessons"
      ],
      "extra": [
       "be"
      ],
      "answer": "By the end of the week, Masha will have downloaded all the lessons.",
      "why": "*By the end of the week* — «к концу недели»: результат к моменту — Future Perfect, *will have + V3*.",
      "extraWhy": {
       "be": "*be* нужно в Future Continuous. «Уже скачает к…» — результат: *will have downloaded*."
      },
      "other": "Начни с By the end of the week, потом — Masha will have + V3.",
      "alt": [
       "Masha will have downloaded all the lessons by the end of the week."
      ],
      "wrong": [
       {
        "a": "By the end of the week, Masha have will downloaded all the lessons.",
        "why": "Сначала *will*, потом *have*: will have downloaded."
       }
      ]
     }
    },
    {
     "ru": "В 8 вечера я буду играть в новую игру с друзьями.",
     "words": [
      "at",
      "8",
      "pm",
      "I",
      "will",
      "be",
      "playing",
      "the",
      "new",
      "game",
      "with",
      "my",
      "friends"
     ],
     "extra": [
      "have"
     ],
     "answer": "At 8 pm I will be playing the new game with my friends.",
     "why": "*At 8 pm* — момент, действие будет идти: Future Continuous, *will be + V-ing*.",
     "extraWhy": {
      "have": "*have* нужно в Future Perfect («уже сыграю к…»). Здесь в 8 вечера игра будет идти: *will be playing*."
     },
     "other": "Время — в начале или в конце, а в середине: I will be + V-ing.",
     "alt": [
      "I will be playing the new game with my friends at 8 pm."
     ],
     "wrong": [
      {
       "a": "At 8 pm I be will playing the new game with my friends.",
       "why": "Сначала *will*, потом *be*: will be playing."
      }
     ],
     "retry": {
      "ru": "Завтра в это время мы будем тестировать новое приложение.",
      "words": [
       "this",
       "time",
       "tomorrow",
       "we",
       "will",
       "be",
       "testing",
       "the",
       "new",
       "app"
      ],
      "extra": [
       "have"
      ],
      "answer": "This time tomorrow we will be testing the new app.",
      "why": "*This time tomorrow* — момент, действие будет идти: Future Continuous, *will be + V-ing*.",
      "extraWhy": {
       "have": "*have* нужно в Future Perfect («уже протестируем к…»). Здесь в это время работа будет идти: *will be testing*."
      },
      "other": "Время — в начале или в конце, а в середине: we will be + V-ing.",
      "alt": [
       "We will be testing the new app this time tomorrow."
      ],
      "wrong": [
       {
        "a": "This time tomorrow we be will testing the new app.",
        "why": "Сначала *will*, потом *be*: will be testing."
       }
      ]
     }
    },
    {
     "ru": "Ты будешь пользоваться принтером сегодня днём? (вежливо спрашиваем, можно ли взять)",
     "words": [
      "will",
      "you",
      "be",
      "using",
      "the",
      "printer",
      "this",
      "afternoon"
     ],
     "extra": [
      "are"
     ],
     "answer": "Will you be using the printer this afternoon?",
     "why": "*Will you be + V-ing…?* — вежливый вопрос о чужих планах.",
     "extraWhy": {
      "are": "*are* не нужно: вежливый вопрос в Future Continuous — *Will you be + V-ing…?*"
     },
     "other": "Начни с Will, потом you be + V-ing.",
     "wrong": [
      {
       "a": "Will be you using the printer this afternoon?",
       "why": "*be* стоит после подлежащего: Will *you be* using…?"
      }
     ],
     "retry": {
      "ru": "Твоя сестра будет пользоваться ноутбуком вечером? (вежливо спрашиваем, можно ли взять)",
      "words": [
       "will",
       "your",
       "sister",
       "be",
       "using",
       "the",
       "laptop",
       "this",
       "evening"
      ],
      "extra": [
       "is"
      ],
      "answer": "Will your sister be using the laptop this evening?",
      "why": "*Will … be + V-ing…?* — вежливый вопрос о чужих планах.",
      "extraWhy": {
       "is": "*is* не нужно: вежливый вопрос в Future Continuous — *Will your sister be + V-ing…?*"
      },
      "other": "Начни с Will, потом your sister be + V-ing.",
      "wrong": [
       {
        "a": "Will be your sister using the laptop this evening?",
        "why": "*be* стоит после подлежащего: Will *your sister be* using…?"
       }
      ]
     }
    }
   ]
  }
 ]
};
