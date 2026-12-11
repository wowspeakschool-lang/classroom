/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reporting-verbs-to",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech (introductory verbs)",
 "title": "Reporting verbs + to: offered to help, reminded me to call",
 "memo": {
  "rule": "Вместо said можно взять глагол, который сразу говорит, *что сделал* человек: пообещал, отказался, напомнил… После таких глаголов второй глагол идёт с {g:to}.",
  "tables": [
   {
    "title": "Сам что-то сделает: глагол + to",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:agreed} — согласился\n{b:offered} — вызвался",
      "'OK, I'll help.' → She {b:agreed} {g:to help}.\nОна согласилась помочь."
     ],
     [
      "{b:promised} — пообещал",
      "'I'll call you.' → He {b:promised} {g:to call} me.\nОн пообещал мне позвонить."
     ],
     [
      "{b:refused} — отказался",
      "'No, I won't go!' → He {b:refused} {g:to go}.\nОн отказался идти."
     ],
     [
      "{b:threatened} — пригрозил",
      "'Stop, or I'll tell Mum!' → She {b:threatened} {g:to tell} Mum.\nОна пригрозила рассказать маме."
     ],
     [
      "{b:demanded} — потребовал",
      "'I want to see the manager!' → He {b:demanded} {g:to see} the manager.\nОн потребовал встречи с менеджером."
     ],
     [
      "{b:claimed} — утверждал",
      "'I saw a UFO!' → He {b:claimed} {g:to have seen} a UFO.\nОн утверждал, что видел НЛО."
     ]
    ]
   },
   {
    "title": "Другой должен что-то сделать: глагол + кому + to",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{o:advised} — посоветовал\n{o:urged} — настойчиво убеждал",
      "She {o:advised} *me* {g:to rest}.\nОна посоветовала мне отдохнуть."
     ],
     [
      "{o:allowed} — разрешил\n{o:forbade} — запретил",
      "Dad {o:allowed} *me* {g:to go}.\nПапа разрешил мне пойти."
     ],
     [
      "{o:asked} — попросил\n{o:begged} — умолял",
      "She {o:begged} *him* {g:to stay}.\nОна умоляла его остаться."
     ],
     [
      "{o:encouraged} — подбодрил\n{o:invited} — пригласил",
      "He {o:invited} *us* {g:to come}.\nОн пригласил нас прийти."
     ],
     [
      "{o:ordered} — приказал\n{o:reminded} — напомнил",
      "Mum {o:reminded} *me* {g:to call}.\nМама напомнила мне позвонить."
     ],
     [
      "{o:warned} — предупредил\n{o:wanted} — хотел",
      "He {o:warned} *us* {r:not to touch} it.\nОн предупредил нас не трогать это."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She advised to rest.",
    "good": "She advised me to rest.",
    "why": "После advise нужно «кому»: advised *me* to."
   },
   {
    "bad": "He refused helping me.",
    "good": "He refused to help me.",
    "why": "refuse + *to* + глагол."
   },
   {
    "bad": "He warned us don't touch it.",
    "good": "He warned us not to touch it.",
    "why": "«Не делай» при пересказе — *not to*."
   }
  ],
  "remember": "Сам сделает — глагол + {g:to}: agreed {g:to} help. Другой должен — глагол + *кому* + {g:to}: reminded *me* {g:to} call. «Не делай» — {r:not to}.",
  "note": "claimed о том, что *уже было*: {g:to have} + 3-я форма (to have seen). forbade = «запретил», not после него не нужен: forbade us to use.",
  "examples": [
   {
    "en": "'I'll help you with the project.' → Jack offered to help me with the project.",
    "ru": "Джек вызвался помочь мне с проектом."
   },
   {
    "en": "'Don't forget to charge your phone.' → Mum reminded me to charge my phone.",
    "ru": "Мама напомнила мне зарядить телефон."
   },
   {
    "en": "'You can stay up and watch the launch.' → Dad allowed us to stay up and watch the launch.",
    "ru": "Папа разрешил нам не ложиться и посмотреть запуск ракеты."
   },
   {
    "en": "'I spoke to a dolphin!' → The boy claimed to have spoken to a dolphin.",
    "ru": "Мальчик утверждал, что разговаривал с дельфином."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Каким глаголом пересказать?",
   "hint": "Сам что-то сделает — глагол + to (offered to…). Другой должен — глагол + кому + to (advised me to…).",
   "items": [
    {
     "q": "'I'll help you set up your new phone,' Jack said to Emma. → Jack ___ to help Emma set up her new phone.",
     "opts": [
      {
       "t": "offered",
       "ok": true,
       "why": "Джек сам вызвался помочь: *offered* + to."
      },
      {
       "t": "advised",
       "why": "advised — совет другому, и после него нужно «кому»: advised her to… А Джек сам вызвался: *offered*."
      },
      {
       "t": "reminded",
       "why": "reminded — напомнил кому-то: reminded her to… Здесь Джек сам предлагает помощь: *offered*."
      }
     ],
     "retry": {
      "q": "'No, I won't lend you my headphones!' Ben said to me. → Ben ___ to lend me his headphones.",
      "opts": [
       {
        "t": "refused",
        "ok": true,
        "why": "Бен сказал «нет» — отказался сам: *refused* + to."
       },
       {
        "t": "warned",
        "why": "warned — предупредил кого-то: warned me not to… А Бен сам отказался: *refused*."
       },
       {
        "t": "agreed",
        "why": "agreed — «согласился», а Бен сказал «нет»: *refused*."
       }
      ]
     }
    },
    {
     "q": "'You should switch off your phone in the cinema,' Mum said to me. → Mum ___ me to switch off my phone in the cinema.",
     "opts": [
      {
       "t": "advised",
       "ok": true,
       "why": "Мама даёт совет мне: *advised* + кому + to."
      },
      {
       "t": "promised",
       "why": "promised — пообещал сам что-то сделать. А мама советует мне: *advised* me to…"
      },
      {
       "t": "offered",
       "why": "offered — сам вызвался что-то сделать, «кому» после него не ставят. Здесь совет: *advised* me to…"
      }
     ],
     "retry": {
      "q": "'Don't forget to text me when you arrive,' Dad said to Lucy. → Dad ___ Lucy to text him when she arrived.",
      "opts": [
       {
        "t": "reminded",
        "ok": true,
        "why": "Папа напоминает Люси: *reminded* + кому + to."
       },
       {
        "t": "agreed",
        "why": "agreed — согласился сам, «кому» после него не ставят. Папа напоминает: *reminded* Lucy to…"
       },
       {
        "t": "refused",
        "why": "refused — отказался сам. А здесь напоминание: *reminded* Lucy to…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужно «кому» или нет?",
   "hint": "Сам что-то делает — + to. Кого-то просят, предупреждают, приглашают, разрешают — + кому + to.",
   "say": "Разложи глаголы по двум схемам.",
   "items": [
    {
     "cols": [
      "глагол + to",
      "глагол + кому + to"
     ],
     "cards": [
      {
       "t": "agreed",
       "c": 0,
       "why": "Сам согласился: agreed *to* help."
      },
      {
       "t": "refused",
       "c": 0,
       "why": "Сам отказался: refused *to* go."
      },
      {
       "t": "threatened",
       "c": 0,
       "why": "Сам пригрозил: threatened *to* tell."
      },
      {
       "t": "claimed",
       "c": 0,
       "why": "Сам утверждал: claimed *to* be."
      },
      {
       "t": "encouraged",
       "c": 1,
       "why": "Подбодрил кого-то: encouraged *me* to try."
      },
      {
       "t": "forbade",
       "c": 1,
       "why": "Запретил кому-то: forbade *us* to use."
      },
      {
       "t": "invited",
       "c": 1,
       "why": "Пригласил кого-то: invited *us* to come."
      },
      {
       "t": "urged",
       "c": 1,
       "why": "Убеждал кого-то: urged *me* to apply."
      }
     ],
     "why": "agreed, refused, threatened, claimed — сам: + to. encouraged, forbade, invited, urged — кого-то: + кому + to.",
     "retry": {
      "cols": [
       "глагол + to",
       "глагол + кому + to"
      ],
      "cards": [
       {
        "t": "offered",
        "c": 0,
        "why": "Сам вызвался: offered *to* help."
       },
       {
        "t": "promised",
        "c": 0,
        "why": "Сам пообещал: promised *to* call."
       },
       {
        "t": "demanded",
        "c": 0,
        "why": "Сам потребовал: demanded *to* see."
       },
       {
        "t": "refused",
        "c": 0,
        "why": "Сам отказался: refused *to* pay."
       },
       {
        "t": "advised",
        "c": 1,
        "why": "Посоветовал кому-то: advised *me* to rest."
       },
       {
        "t": "allowed",
        "c": 1,
        "why": "Разрешил кому-то: allowed *me* to go."
       },
       {
        "t": "begged",
        "c": 1,
        "why": "Умолял кого-то: begged *him* to stay."
       },
       {
        "t": "warned",
        "c": 1,
        "why": "Предупредил кого-то: warned *us* not to touch."
       }
      ],
      "why": "offered, promised, demanded, refused — сам: + to. advised, allowed, begged, warned — кого-то: + кому + to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с to",
   "hint": "Впиши to и глагол из скобок. «Не делай» — not to + глагол. О том, что уже было, после claimed — to have + 3-я форма.",
   "items": [
    {
     "q": "'Yes, OK, I'll give a talk about dolphins,' said Kate. → Kate agreed ___ (give) a talk about dolphins.",
     "answers": [
      "to give"
     ],
     "why": "agree + *to* + глагол: agreed to give.",
     "wrong": [
      {
       "a": [
        "giving"
       ],
       "why": "После agree -ing не ставят: *to give*."
      },
      {
       "a": [
        "give"
       ],
       "why": "Не хватает to: *to give*."
      },
      {
       "a": [
        "to gave"
       ],
       "why": "После to глагол без окончаний и без прошедшего времени: *to give*."
      }
     ],
     "other": "agree + to + глагол.",
     "retry": {
      "q": "'I'll answer every email by Friday,' said the manager. → The manager promised ___ (answer) every email by Friday.",
      "answers": [
       "to answer"
      ],
      "why": "promise + *to* + глагол: promised to answer.",
      "wrong": [
       {
        "a": [
         "answering"
        ],
        "why": "После promise -ing не ставят: *to answer*."
       },
       {
        "a": [
         "answer"
        ],
        "why": "Не хватает to: *to answer*."
       },
       {
        "a": [
         "to answered"
        ],
        "why": "После to глагол без окончаний: *to answer*."
       }
      ],
      "other": "promise + to + глагол."
     }
    },
    {
     "q": "'Don't post our photos online!' Sarah said to her brother. → Sarah warned her brother ___ (post) their photos online.",
     "answers": [
      "not to post"
     ],
     "why": "Сара просит НЕ выкладывать: warned + кому + *not to* + глагол.",
     "wrong": [
      {
       "a": [
        "to post"
       ],
       "why": "Пропал запрет: Сара сказала «не выкладывай» — *not to post*."
      },
      {
       "a": [
        "don't post"
       ],
       "why": "don't бывает только в прямой речи. При пересказе — *not to post*."
      },
      {
       "a": [
        "to not post"
       ],
       "why": "not ставим перед to: *not to post*."
      },
      {
       "a": [
        "not posting"
       ],
       "why": "После warned sb — to + глагол: *not to post*."
      }
     ],
     "other": "«Не делай» → not to + глагол.",
     "retry": {
      "q": "'Don't call me after ten,' Grandma said to us. → Grandma asked us ___ (call) her after ten.",
      "answers": [
       "not to call"
      ],
      "why": "Бабушка просит НЕ звонить: asked + кому + *not to* + глагол.",
      "wrong": [
       {
        "a": [
         "to call"
        ],
        "why": "Пропал запрет: бабушка сказала «не звоните» — *not to call*."
       },
       {
        "a": [
         "don't call"
        ],
        "why": "don't бывает только в прямой речи. При пересказе — *not to call*."
       },
       {
        "a": [
         "to not call"
        ],
        "why": "not ставим перед to: *not to call*."
       },
       {
        "a": [
         "not calling"
        ],
        "why": "После asked sb — to + глагол: *not to call*."
       }
      ],
      "other": "«Не делай» → not to + глагол."
     }
    },
    {
     "q": "'I saw a UFO over the lake!' said the farmer. → The farmer claimed ___ (see) a UFO over the lake.",
     "answers": [
      "to have seen"
     ],
     "why": "Фермер говорит о том, что *уже было*: claimed + *to have* + 3-я форма — to have seen.",
     "wrong": [
      {
       "a": [
        "to see"
       ],
       "why": "Он видел НЛО раньше, а не собирается увидеть. О прошлом — *to have seen*."
      },
      {
       "a": [
        "seeing"
       ],
       "why": "После claim -ing не ставят: *to have seen*."
      },
      {
       "a": [
        "to have saw"
       ],
       "why": "После to have — 3-я форма: see – saw – *seen*."
      },
      {
       "a": [
        "to saw"
       ],
       "why": "После to глагол не ставят в прошедшее. О прошлом — *to have seen*."
      }
     ],
     "other": "claimed + to have + 3-я форма.",
     "retry": {
      "q": "'I met an alien in the forest!' said Tom. → Tom claimed ___ (meet) an alien in the forest.",
      "answers": [
       "to have met"
      ],
      "why": "Том говорит о том, что *уже было*: claimed + *to have* + 3-я форма — to have met.",
      "wrong": [
       {
        "a": [
         "to meet"
        ],
        "why": "Встреча уже была, а не будет. О прошлом — *to have met*."
       },
       {
        "a": [
         "meeting"
        ],
        "why": "После claim -ing не ставят: *to have met*."
       },
       {
        "a": [
         "to have meet"
        ],
        "why": "После to have — 3-я форма: meet – met – *met*."
       },
       {
        "a": [
         "to met"
        ],
        "why": "После to глагол не ставят в прошедшее. О прошлом — *to have met*."
       }
      ],
      "other": "claimed + to have + 3-я форма."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Правила для нового телефона",
   "hint": "Сам что-то сделает — + to. Другой должен — + кому + to. «Не делай» — not to.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Эмме наконец купят смартфон. Джек спрашивает, что сказали родные.",
     "lines": [
      {
       "who": 0,
       "t": "So, are you getting a smartphone at last?"
      },
      {
       "who": 1,
       "t": "Yes! Dad ___ to buy me one for my birthday.",
       "opts": [
        {
         "t": "agreed",
         "why": "Папа сам согласился: *agreed* + to.",
         "ok": true
        },
        {
         "t": "allowed",
         "why": "После allowed нужно «кому»: allowed me to… А папа сам согласился купить: *agreed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Are there any rules?"
      },
      {
       "who": 1,
       "t": "Lots. Mum wants me ___ it in the kitchen at night.",
       "opts": [
        {
         "t": "to leave",
         "why": "want + кому + *to*: wants me to leave.",
         "ok": true
        },
        {
         "t": "leave",
         "why": "После wants me нужен to: *to leave*."
        },
        {
         "t": "leaving",
         "why": "После want sb — to + глагол: *to leave*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And she warned me ___ it at the table.",
       "opts": [
        {
         "t": "not to use",
         "why": "«Не делай» → warned me *not to* use.",
         "ok": true
        },
        {
         "t": "don't use",
         "why": "don't бывает только в прямой речи. При пересказе — *not to use*."
        },
        {
         "t": "not using",
         "why": "После warned sb — to + глагол: *not to use*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Strict! And what did your brother say?"
      },
      {
       "who": 1,
       "t": "He ___ to tell Mum if I break the rules!",
       "opts": [
        {
         "t": "threatened",
         "why": "Брат сам грозит: *threatened* + to.",
         "ok": true
        },
        {
         "t": "encouraged",
         "why": "encouraged — подбодрил кого-то, нужно «кому»: encouraged me to… И это не угроза. Брат грозит: *threatened*."
        }
       ]
      }
     ],
     "why": "agreed, threatened + to — сами. wants me, warned me + to — другой должен. «Не делай» — not to.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Макс едет в летний лагерь юных космонавтов. Лили спрашивает, как всё решилось.",
      "lines": [
       {
        "who": 0,
        "t": "Are you really going to Space Camp?"
       },
       {
        "who": 1,
        "t": "Yes! My teacher ___ me to apply, so I did.",
        "opts": [
         {
          "t": "encouraged",
          "why": "Учитель подбодрил меня: *encouraged* + кому + to.",
          "ok": true
         },
         {
          "t": "offered",
          "why": "offered — сам вызвался, «кому» после него не ставят. Учитель подбодрил меня: *encouraged* me to…"
         }
        ]
       },
       {
        "who": 0,
        "t": "And your parents?"
       },
       {
        "who": 1,
        "t": "At first Dad refused ___ for it.",
        "opts": [
         {
          "t": "to pay",
          "why": "refuse + *to* + глагол: refused to pay.",
          "ok": true
         },
         {
          "t": "paying",
          "why": "После refuse -ing не ставят: *to pay*."
         },
         {
          "t": "pay",
          "why": "Не хватает to: *to pay*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But Grandma ___ to pay half!",
        "opts": [
         {
          "t": "offered",
          "why": "Бабушка сама вызвалась: *offered* + to.",
          "ok": true
         },
         {
          "t": "advised",
          "why": "После advised нужно «кому»: advised me to… А бабушка сама вызвалась: *offered*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! Any rules at camp?"
       },
       {
        "who": 1,
        "t": "They warned us ___ the equipment without an instructor.",
        "opts": [
         {
          "t": "not to touch",
          "why": "«Не делай» → warned us *not to* touch.",
          "ok": true
         },
         {
          "t": "don't touch",
          "why": "don't бывает только в прямой речи. При пересказе — *not to touch*."
         },
         {
          "t": "not touching",
          "why": "После warned sb — to + глагол: *not to touch*."
         }
        ]
       }
      ],
      "why": "encouraged me, warned us + to — другой должен. refused, offered + to — сами. «Не делай» — not to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказал — что сделал",
   "hint": "Подумай, что человек сделал своими словами: пригласил, разрешил, потребовал…",
   "say": "Соедини прямую речь с пересказом.",
   "items": [
    {
     "pairs": [
      {
       "l": "'Go on, enter the competition — you'll be great!'",
       "r": "He encouraged me to enter the competition.",
       "why": "Подбадривает: *encouraged* me to…"
      },
      {
       "l": "'You can borrow my laptop.'",
       "r": "He allowed me to borrow his laptop.",
       "why": "Разрешает: *allowed* me to…"
      },
      {
       "l": "'Come to my party on Saturday!'",
       "r": "He invited me to come to his party.",
       "why": "Приглашает: *invited* me to…"
      },
      {
       "l": "'I want to see the manager now!'",
       "r": "He demanded to see the manager.",
       "why": "Требует сам: *demanded* to…"
      },
      {
       "l": "'You mustn't use your phones in the exam.'",
       "r": "The teacher forbade us to use our phones.",
       "why": "Запрещает: *forbade* us to…"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "'You should learn a second language.'",
        "r": "She advised me to learn a second language.",
        "why": "Совет: *advised* me to…"
       },
       {
        "l": "'Please, please help me with this essay!'",
        "r": "She begged me to help her with the essay.",
        "why": "Умоляет: *begged* me to…"
       },
       {
        "l": "'Stop talking and sit down!'",
        "r": "She ordered us to stop talking and sit down.",
        "why": "Приказ: *ordered* us to…"
       },
       {
        "l": "'I'll do the washing-up.'",
        "r": "She offered to do the washing-up.",
        "why": "Вызывается сама: *offered* to…"
       },
       {
        "l": "'You really must apply for the course!'",
        "r": "She urged me to apply for the course.",
        "why": "Настойчиво убеждает: *urged* me to…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "Начни с данных слов. Сам — глагол + to, другой — глагол + кому + to. Не забудь: you → me, your → his/her.",
   "items": [
    {
     "src": "'I'll send you the photos,' Lucy said to me.",
     "task": "Начни так: Lucy promised …",
     "answers": [
      "Lucy promised to send me the photos.",
      "Lucy promised to send the photos to me.",
      "Lucy promised that she would send me the photos.",
      "Lucy promised she would send me the photos."
     ],
     "why": "promise + *to* + глагол; you → me: Lucy promised to send me the photos.",
     "wrong": [
      {
       "a": [
        "Lucy promised sending me the photos."
       ],
       "why": "После promise — to + глагол: *to send*."
      },
      {
       "a": [
        "Lucy promised to send you the photos."
       ],
       "why": "Люси обещала прислать фото *мне*: you → me."
      },
      {
       "a": [
        "Lucy promised me to send the photos."
       ],
       "why": "promise — «сама пообещала»: promised *to send me* the photos."
      }
     ],
     "other": "promised + to + send + me…",
     "retry": {
      "src": "'I'll carry your bag,' Max said to Grandma.",
      "task": "Начни так: Max offered …",
      "answers": [
       "Max offered to carry Grandma's bag.",
       "Max offered to carry her bag."
      ],
      "why": "offer + *to* + глагол; your → her: Max offered to carry her bag.",
      "wrong": [
       {
        "a": [
         "Max offered carrying her bag."
        ],
        "why": "После offer — to + глагол: *to carry*."
       },
       {
        "a": [
         "Max offered to carry your bag."
        ],
        "why": "При пересказе your → *her* (сумка бабушки)."
       },
       {
        "a": [
         "Max offered her to carry her bag."
        ],
        "why": "offer — «сам вызвался», «кому» после него не ставят: offered *to carry* her bag."
       }
      ],
      "other": "offered + to + carry + her bag."
     }
    },
    {
     "src": "'Don't touch the satellite dish!' the engineer said to the boys.",
     "task": "Начни так: The engineer warned the boys …",
     "answers": [
      "The engineer warned the boys not to touch the satellite dish."
     ],
     "why": "warn + кому + *not to* + глагол: warned the boys not to touch.",
     "wrong": [
      {
       "a": [
        "The engineer warned the boys don't touch the satellite dish."
       ],
       "why": "don't бывает только в прямой речи. При пересказе — *not to touch*."
      },
      {
       "a": [
        "The engineer warned the boys to touch the satellite dish."
       ],
       "why": "Пропал запрет — смысл стал обратным: *not to touch*."
      },
      {
       "a": [
        "The engineer warned the boys not touching the satellite dish."
       ],
       "why": "После warned sb — to + глагол: *not to touch*."
      }
     ],
     "other": "warned the boys + not to + touch…",
     "retry": {
      "src": "'Don't forget your passport,' Mum said to Dad.",
      "task": "Начни так: Mum reminded Dad …",
      "answers": [
       "Mum reminded Dad not to forget his passport."
      ],
      "why": "remind + кому + *not to* + глагол; your → his.",
      "wrong": [
       {
        "a": [
         "Mum reminded Dad don't forget his passport."
        ],
        "why": "don't бывает только в прямой речи. При пересказе — *not to forget*."
       },
       {
        "a": [
         "Mum reminded Dad not to forget your passport."
        ],
        "why": "При пересказе your → *his* (паспорт папы)."
       },
       {
        "a": [
         "Mum reminded Dad to forget his passport."
        ],
        "why": "Пропало not — смысл стал обратным: *not to forget*."
       }
      ],
      "other": "reminded Dad + not to + forget + his passport."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кто что сделал сам?",
   "hint": "Сам что-то сделал — глагол + to сразу. Если после глагола стоит «кому» (me, us, him), это другая схема.",
   "items": [
    {
     "task": "Нажми на все глаголы, после которых *сразу* идёт to — человек *сам* что-то сделал.",
     "text": "My teacher encouraged me to apply for Space Camp. At first Dad refused to pay for it. Then Grandma offered to help. Mum reminded me to fill in the form. In the end Dad agreed to let me go.",
     "ok": [
      12,
      19,
      34
     ],
     "why": "refused, offered, agreed + to — сами что-то сделали. encouraged me, reminded me — после них «кому».",
     "notes": {
      "2": "encouraged *me* to apply — после глагола «кому», это другая схема.",
      "23": "reminded *me* to fill in — после глагола «кому», это другая схема."
     },
     "retry": {
      "task": "Нажми на все глаголы, после которых *сразу* идёт to — человек *сам* что-то сделал.",
      "text": "The coach promised to come to our match. He advised us to go to bed early. My friend threatened to leave the team. The captain begged him to stay. Then my friend agreed to play.",
      "ok": [
       2,
       18,
       32
      ],
      "why": "promised, threatened, agreed + to — сами. advised us, begged him — после них «кому».",
      "notes": {
       "9": "advised *us* to go — после глагола «кому», это другая схема.",
       "25": "begged *him* to stay — после глагола «кому», это другая схема."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное (можно два слова, например to go или not to).",
   "items": [
    {
     "s": "My parents allowed me go to the concert.",
     "bad": 4,
     "fix": [
      "to go"
     ],
     "why": "allow + кому + *to*: allowed me to go.",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "После allowed me — to + глагол: *to go*."
      }
     ],
     "pick": {
      "3": "*me* на месте: allowed me. Не хватает to перед следующим словом.",
      "2": "*allowed* на месте. Ошибка дальше — в форме глагола."
     },
     "retry": {
      "s": "The teacher reminded us bring our dictionaries.",
      "bad": 4,
      "fix": [
       "to bring"
      ],
      "why": "remind + кому + *to*: reminded us to bring.",
      "wrong": [
       {
        "a": [
         "bringing"
        ],
        "why": "После reminded us — to + глагол: *to bring*."
       }
      ],
      "pick": {
       "3": "*us* на месте: reminded us. Не хватает to перед следующим словом.",
       "2": "*reminded* на месте. Ошибка дальше — в форме глагола."
      }
     }
    },
    {
     "s": "Max refused helping his little sister with her homework.",
     "bad": 2,
     "fix": [
      "to help"
     ],
     "why": "refuse + *to* + глагол: refused to help.",
     "wrong": [
      {
       "a": [
        "help"
       ],
       "why": "Не хватает to: *to help*."
      }
     ],
     "pick": {
      "1": "*refused* на месте. Ошибка — в форме глагола после него."
     },
     "retry": {
      "s": "The scientists agreed sharing their data with NASA.",
      "bad": 3,
      "fix": [
       "to share"
      ],
      "why": "agree + *to* + глагол: agreed to share.",
      "wrong": [
       {
        "a": [
         "share"
        ],
        "why": "Не хватает to: *to share*."
       }
      ],
      "pick": {
       "2": "*agreed* на месте. Ошибка — в форме глагола после него."
      }
     }
    },
    {
     "s": "Dad warned me don't stay out late.",
     "bad": 3,
     "fix": [
      "not to"
     ],
     "why": "«Не делай» при пересказе — *not to*: warned me not to stay.",
     "wrong": [
      {
       "a": [
        "not"
       ],
       "why": "Не хватает to: *not to* stay."
      },
      {
       "a": [
        "to not"
       ],
       "why": "not ставим перед to: *not to*."
      }
     ],
     "pick": {
      "4": "*stay* на месте. Ошибка — в слове перед ним.",
      "1": "*warned* на месте: warned me…"
     },
     "retry": {
      "s": "The guide warned us don't feed the dolphins.",
      "bad": 4,
      "fix": [
       "not to"
      ],
      "why": "«Не делай» при пересказе — *not to*: warned us not to feed.",
      "wrong": [
       {
        "a": [
         "not"
        ],
        "why": "Не хватает to: *not to* feed."
       },
       {
        "a": [
         "to not"
        ],
        "why": "not ставим перед to: *not to*."
       }
      ],
      "pick": {
       "5": "*feed* на месте. Ошибка — в слове перед ним.",
       "2": "*warned* на месте: warned us…"
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Сам — глагол + to. Другой — глагол + кому + to. claimed о прошлом — to have + 3-я форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "demanded to, claimed to have seen, allow me to — верно. encourage *us* to, promised *to call*.",
     "rows": [
      {
       "s": "The man demanded to see the manager.",
       "ok": true,
       "why": "Верно: demand + to.",
       "brief": "Да: demanded to see."
      },
      {
       "s": "Our teacher encouraged to enter the essay competition.",
       "ok": false,
       "why": "После encourage нужно «кому»: encouraged *us* to enter.",
       "brief": "Нужно: encouraged us to enter."
      },
      {
       "s": "The woman claimed to have seen a ghost.",
       "ok": true,
       "why": "Верно: о прошлом — claimed to have seen.",
       "brief": "Да: claimed to have seen."
      },
      {
       "s": "Lisa promised calling me back.",
       "ok": false,
       "why": "После promise — to: promised *to call* me back.",
       "brief": "Нужно: promised to call."
      },
      {
       "s": "Dad didn't allow me to stay up late.",
       "ok": true,
       "why": "Верно: allow + кому + to.",
       "brief": "Да: allow me to stay."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "offered to, urged us to, begged him not to — верно. threatened *to tell*, invited *me* to.",
      "rows": [
       {
        "s": "She offered to translate the letter.",
        "ok": true,
        "why": "Верно: offer + to.",
        "brief": "Да: offered to translate."
       },
       {
        "s": "The coach urged us to keep trying.",
        "ok": true,
        "why": "Верно: urge + кому + to.",
        "brief": "Да: urged us to keep."
       },
       {
        "s": "He threatened telling the teacher.",
        "ok": false,
        "why": "После threaten — to: threatened *to tell*.",
        "brief": "Нужно: threatened to tell."
       },
       {
        "s": "My aunt invited to stay with her.",
        "ok": false,
        "why": "После invite нужно «кому»: invited *me* to stay.",
        "brief": "Нужно: invited me to stay."
       },
       {
        "s": "They begged him not to go.",
        "ok": true,
        "why": "Верно: beg + кому + not to.",
        "brief": "Да: begged him not to go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сам — agree, offer, promise, refuse, threaten, demand, claim. Кому-то — advise, allow, encourage, remind, warn…",
   "items": [
    {
     "q": "После какого глагола нужно «кому» (me, us, him)?",
     "cards": [
      {
       "t": "agree",
       "why": "agree — сам: agree *to* help."
      },
      {
       "t": "offer",
       "why": "offer — сам: offer *to* help."
      },
      {
       "t": "remind",
       "ok": true,
       "why": "Лишнее: remind — напоминают *кому-то*: remind *me* to call. Остальные — сам + to."
      },
      {
       "t": "refuse",
       "why": "refuse — сам: refuse *to* go."
      },
      {
       "t": "threaten",
       "why": "threaten — сам: threaten *to* tell."
      }
     ],
     "why": "remind me to… — с «кому». agree, offer, refuse, threaten — сам + to.",
     "retry": {
      "q": "После какого глагола нужно «кому» (me, us, him)?",
      "cards": [
       {
        "t": "promise",
        "why": "promise — сам: promise *to* call."
       },
       {
        "t": "claim",
        "why": "claim — сам: claim *to* be."
       },
       {
        "t": "demand",
        "why": "demand — сам: demand *to* see."
       },
       {
        "t": "warn",
        "ok": true,
        "why": "Лишнее: warn — предупреждают *кого-то*: warn *us* not to touch. Остальные — сам + to."
       },
       {
        "t": "offer",
        "why": "offer — сам: offer *to* help."
       }
      ],
      "why": "warn us not to… — с «кому». promise, claim, demand, offer — сам + to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее — оно не понадобится.",
   "items": [
    {
     "ru": "Она умоляла брата не читать её сообщения.",
     "words": [
      "She",
      "begged",
      "her",
      "brother",
      "not",
      "to",
      "read",
      "her",
      "messages"
     ],
     "answer": "She begged her brother not to read her messages.",
     "why": "beg + кому + *not to* + глагол.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "don't бывает только в прямой речи. При пересказе — not to."
     },
     "other": "begged her brother + not to + read…",
     "retry": {
      "ru": "Учитель посоветовал нам выучить второй язык.",
      "words": [
       "The",
       "teacher",
       "advised",
       "us",
       "to",
       "learn",
       "a",
       "second",
       "language"
      ],
      "answer": "The teacher advised us to learn a second language.",
      "why": "advise + кому + *to* + глагол.",
      "extra": [
       "learning"
      ],
      "extraWhy": {
       "learning": "После advised us — to + глагол: to learn."
      },
      "other": "advised us + to + learn…"
     }
    }
   ]
  }
 ]
};
