/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-bare-infinitive",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "Глагол без to: must obey, had better, would rather; help (to), dare; to go and have",
 "memo": {
  "rule": "После модальных глаголов, {p:had better} и {p:would rather} глагол идёт {r:без to}. После {p:help} — с to или без. У {p:dare} — по смыслу. Два глагола через {o:and / or}: второй to не повторяют.",
  "table": {
   "title": "Глагол без to",
   "head": [
    "",
    "После чего",
    "Пример"
   ],
   "rows": [
    [
     "*модальные*",
     "{p:must, can, should, may…}",
     "You {p:must} {b:obey} the law.\nТы обязан соблюдать закон."
    ],
    [
     "*совет*",
     "{p:had better}\n('d better)",
     "You{p:'d better} {b:tell} the police.\nТебе лучше сообщить в полицию."
    ],
    [
     "*выбор*",
     "{p:would rather}\n('d rather)",
     "I{p:'d rather} {b:stay} at home.\nЯ бы лучше остался дома."
    ],
    [
     "*помощь*",
     "{p:help} + кто\n+ {g:(to)} V",
     "Can you help me {g:(to)} {b:carry} it?\nПоможешь мне это донести?"
    ]
   ]
  },
  "tables": [
   {
    "title": "dare — с to или без?",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "*осмелиться*",
      "{g:с to или без}",
      "Nobody {p:dared} {g:(to)} {b:say} a word.\nНикто не осмелился сказать ни слова."
     ],
     [
      "*угроза, гнев*",
      "{r:без to}",
      "{p:Don't you dare} {b:lie} to me!\nНе смей мне врать!\n{p:How dare} you {b:say} that!\nКак ты смеешь так говорить!"
     ],
     [
      "*вызов «слабо?»*",
      "{g:с to}",
      "I {p:dare} you {g:to} {b:touch} the snake!\nСлабо потрогать змею?"
     ]
    ]
   },
   {
    "title": "Два глагола через and / or",
    "head": [
     "",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "*and*",
      "{b:to} V {o:and} V",
      "I want {b:to go} out {o:and} {b:have} fun.\nХочу пойти погулять и повеселиться."
     ],
     [
      "*or*",
      "{b:to} V {o:or} V",
      "Do you want {b:to stay} {o:or} {b:leave}?\nТы хочешь остаться или уйти?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to obey the law.",
    "good": "You must obey the law.",
    "why": "После модальных глаголов — без to."
   },
   {
    "bad": "You'd better to call the police.",
    "good": "You'd better call the police.",
    "why": "После *had better* — без to."
   },
   {
    "bad": "How dare you to read my messages!",
    "good": "How dare you read my messages!",
    "why": "Возмущение *How dare you* — без to."
   }
  ],
  "remember": "{p:must, can, should, may, might} — {r:без to}. А {p:ought} {b:to} и {p:have} {b:to} (= должен) — всегда с to.",
  "note": "«Лучше не…»: You'd better *not* go. I'd rather *not* say. После *and / or* второй глагол — в той же форме, что первый: to go … and *have*.",
  "examples": [
   {
    "en": "Everyone should respect other people's rights.",
    "ru": "Каждый должен уважать права других людей."
   },
   {
    "en": "You'd better not leave your bike outside.",
    "ru": "Лучше не оставляй велосипед на улице."
   },
   {
    "en": "I'd rather admit my mistake than lie.",
    "ru": "Я бы лучше признал ошибку, чем врал."
   },
   {
    "en": "The officer helped the old man (to) cross the road.",
    "ru": "Полицейский помог пожилому мужчине перейти дорогу."
   },
   {
    "en": "Do you want to stay here or go home?",
    "ru": "Ты хочешь остаться здесь или пойти домой?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Модальные — без to. После *and / or* второй глагол такой же, как первый. *dare* «осмелиться» — с to или без.",
   "items": [
    {
     "q": "Everyone ___ the law, even famous people.",
     "opts": [
      {
       "t": "must obey",
       "ok": true,
       "why": "После *must* — глагол без to: must *obey*."
      },
      {
       "t": "must to obey",
       "why": "После модальных глаголов to не ставят: must *obey*."
      },
      {
       "t": "must obeying",
       "why": "После *must* -ing не ставят: must *obey*."
      }
     ],
     "retry": {
      "q": "Witnesses ___ the truth in court.",
      "opts": [
       {
        "t": "should tell",
        "ok": true,
        "why": "После *should* — глагол без to: should *tell*."
       },
       {
        "t": "should to tell",
        "why": "После модальных глаголов to не ставят: should *tell*."
       },
       {
        "t": "should telling",
        "why": "После *should* -ing не ставят: should *tell*."
       }
      ]
     }
    },
    {
     "q": "I'm tired. I want to go home and ___ a rest.",
     "opts": [
      {
       "t": "have",
       "ok": true,
       "why": "После *and / or* второй глагол — в той же форме, что первый: to go … and *have*."
      },
      {
       "t": "having",
       "why": "После *and / or* второй глагол — в той же форме, что первый (go), не -ing: *have*."
      },
      {
       "t": "had",
       "why": "После *and / or* второй глагол — в той же форме, что первый (go), не прошедшее: *have*."
      }
     ],
     "retry": {
      "q": "Do you want to watch the film or ___ a game?",
      "opts": [
       {
        "t": "play",
        "ok": true,
        "why": "После *and / or* второй глагол — в той же форме, что первый: to watch … or *play*."
       },
       {
        "t": "playing",
        "why": "После *and / or* второй глагол — в той же форме, что первый (watch), не -ing: *play*."
       },
       {
        "t": "played",
        "why": "После *and / or* второй глагол — в той же форме, что первый (watch), не прошедшее: *play*."
       }
      ]
     }
    },
    {
     "q": "Nobody in the class dared ___ a word to the head teacher.",
     "opts": [
      {
       "t": "to say",
       "ok": true,
       "why": "*dare* «осмелиться» — с to или без: dared *(to) say*. Здесь с to — верно."
      },
      {
       "t": "saying",
       "why": "После *dare* -ing не ставят: dared *(to) say*."
      },
      {
       "t": "said",
       "why": "После *dared* — простая форма: *(to) say*."
      }
     ],
     "retry": {
      "q": "The little boy didn't dare ___ the police officer for help.",
      "opts": [
       {
        "t": "to ask",
        "ok": true,
        "why": "*dare* «осмелиться» — с to или без: didn't dare *(to) ask*. Здесь с to — верно."
       },
       {
        "t": "asking",
        "why": "После *dare* -ing не ставят: didn't dare *(to) ask*."
       },
       {
        "t": "asked",
        "why": "После *didn't dare* — простая форма: *(to) ask*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Без to, с to или можно и так, и так?",
   "hint": "Модальные, had better, угроза с dare — без to. Вызов I dare you, ought, have (= должен) — с to. help и dare «осмелиться» — как хочешь.",
   "items": [
    {
     "cols": [
      "Без to",
      "С to",
      "И так, и так"
     ],
     "why": "Без to — модальные, *had better*, угроза и гнев с *dare*. С to — вызов *I dare you*, *ought*. И так, и так — *help*, *dare* «осмелиться».",
     "cards": [
      {
       "t": "You must …",
       "c": 0,
       "why": "*must* — модальный: must obey, без to."
      },
      {
       "t": "You'd better …",
       "c": 0,
       "why": "*had better* — без to: you'd better go."
      },
      {
       "t": "How dare you …!",
       "c": 0,
       "why": "Гнев *How dare you* — без to: How dare you say that!"
      },
      {
       "t": "I dare you … (вызов)",
       "c": 1,
       "why": "Вызов — с to: I dare you *to* jump!"
      },
      {
       "t": "You ought …",
       "c": 1,
       "why": "*ought* — исключение: ought *to* help."
      },
      {
       "t": "Help me …",
       "c": 2,
       "why": "*help* — с to или без: help me (to) carry it."
      },
      {
       "t": "He didn't dare … (не осмелился)",
       "c": 2,
       "why": "*dare* «осмелиться» — с to или без: didn't dare (to) ask."
      }
     ],
     "retry": {
      "cols": [
       "Без to",
       "С to",
       "И так, и так"
      ],
      "why": "Без to — модальные, *would rather*, угроза с *dare*. С to — вызов *I dare you*, *have* (= должен). И так, и так — *help*, *dare* «осмелиться».",
      "cards": [
       {
        "t": "She might …",
        "c": 0,
        "why": "*might* — модальный: might come, без to."
       },
       {
        "t": "I'd rather …",
        "c": 0,
        "why": "*would rather* — без to: I'd rather stay."
       },
       {
        "t": "Don't you dare …!",
        "c": 0,
        "why": "Угроза *Don't you dare* — без to: Don't you dare lie!"
       },
       {
        "t": "We dare you … (вызов)",
        "c": 1,
        "why": "Вызов — с to: We dare you *to* try!"
       },
       {
        "t": "We have … (= должны)",
        "c": 1,
        "why": "*have to* = «должны»: have *to* go."
       },
       {
        "t": "Can you help us …?",
        "c": 2,
        "why": "*help* — с to или без: help us (to) find it."
       },
       {
        "t": "Nobody dared … (не осмелился)",
        "c": 2,
        "why": "*dare* «осмелиться» — с to или без: nobody dared (to) speak."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "*had better (not)*, *would rather* — без to. После *help* + кто — с to или без.",
   "items": [
    {
     "q": "You'd better ___ (not / leave) your bike outside — it might get stolen.",
     "answers": [
      "not leave"
     ],
     "why": "*had better not* + глагол без to: *not leave*.",
     "wrong": [
      {
       "a": [
        "not to leave"
       ],
       "why": "После *had better* to не ставят: *not leave*."
      },
      {
       "a": [
        "don't leave"
       ],
       "why": "После *had better* «не» — просто *not*: *not leave*."
      }
     ],
     "other": "Нужно: not + глагол без to.",
     "retry": {
      "q": "We'd better ___ (lock) the door before we go out.",
      "answers": [
       "lock"
      ],
      "why": "После *had better* — глагол без to: *lock*.",
      "wrong": [
       {
        "a": [
         "to lock"
        ],
        "why": "После *had better* to не ставят: *lock*."
       },
       {
        "a": [
         "locking"
        ],
        "why": "После *had better* -ing не ставят: *lock*."
       }
      ],
      "other": "Нужен глагол без to: lock."
     }
    },
    {
     "q": "Could you help me ___ (fill) in this form?",
     "answers": [
      "fill",
      "to fill"
     ],
     "why": "После *help* + кто — с to или без: help me *(to) fill*. Оба варианта верны.",
     "wrong": [
      {
       "a": [
        "filling"
       ],
       "why": "После *help* -ing не ставят: help me *(to) fill*."
      }
     ],
     "other": "Нужно: fill или to fill.",
     "retry": {
      "q": "The police officer helped the old lady ___ (cross) the road.",
      "answers": [
       "cross",
       "to cross"
      ],
      "why": "После *help* + кто — с to или без: helped her *(to) cross*. Оба варианта верны.",
      "wrong": [
       {
        "a": [
         "crossing"
        ],
        "why": "После *help* -ing не ставят: helped her *(to) cross*."
       }
      ],
      "other": "Нужно: cross или to cross."
     }
    },
    {
     "q": "I'd rather ___ (admit) my mistake than lie about it.",
     "answers": [
      "admit"
     ],
     "why": "После *would rather* — глагол без to: *admit*.",
     "wrong": [
      {
       "a": [
        "to admit"
       ],
       "why": "После *would rather* to не ставят: *admit*."
      },
      {
       "a": [
        "admitting"
       ],
       "why": "После *would rather* -ing не ставят: *admit*."
      }
     ],
     "other": "Нужен глагол без to: admit.",
     "retry": {
      "q": "Sam would rather ___ (work) at weekends than ask his parents for money.",
      "answers": [
       "work"
      ],
      "why": "После *would rather* — глагол без to: *work*.",
      "wrong": [
       {
        "a": [
         "to work"
        ],
        "why": "После *would rather* to не ставят: *work*."
       },
       {
        "a": [
         "working"
        ],
        "why": "После *would rather* -ing не ставят: *work*."
       }
      ],
      "other": "Нужен глагол без to: work."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Разбитое окно",
   "hint": "Угроза *Don't you dare* — без to. *dare* «осмелиться» — с to или без. *had better*, *would rather* — без to. *help* — как хочешь.",
   "items": [
    {
     "names": [
      "Sophie",
      "Harry"
     ],
     "scene": "Софи узнала, что её младший брат Гарри разбил мячом окно соседа.",
     "lines": [
      {
       "who": 0,
       "t": "Harry! Did you break Mr Brown's window? Don't you dare ___ to me!",
       "opts": [
        {
         "t": "lie",
         "ok": true,
         "why": "Угроза *Don't you dare* — без to: *lie*."
        },
        {
         "t": "to lie",
         "why": "В угрозе *Don't you dare* to не ставят: *lie*."
        },
        {
         "t": "lying",
         "why": "После *dare* -ing не ставят: *lie*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, it was me. But I didn't dare ___ him.",
       "opts": [
        {
         "t": "to tell",
         "ok": true,
         "why": "*dare* «осмелиться» — с to или без: didn't dare *(to) tell*. Здесь с to — верно."
        },
        {
         "t": "telling",
         "why": "После *dare* -ing не ставят: *(to) tell*."
        },
        {
         "t": "told",
         "why": "После *didn't dare* — простая форма: *(to) tell*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Well, you'd better ___ round and say sorry.",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После *had better* — без to: *go*."
        },
        {
         "t": "to go",
         "why": "После *had better* to не ставят: *go*."
        },
        {
         "t": "going",
         "why": "После *had better* -ing не ставят: *go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Will you help me ___ the money for a new window?",
       "opts": [
        {
         "t": "save",
         "ok": true,
         "why": "После *help* + кто — с to или без: help me *(to) save*. Здесь без to — верно."
        },
        {
         "t": "saving",
         "why": "После *help* -ing не ставят: *(to) save*."
        },
        {
         "t": "saved",
         "why": "После *help me* — простая форма: *(to) save*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course. I'd rather ___ you than see you in trouble.",
       "opts": [
        {
         "t": "help",
         "ok": true,
         "why": "После *would rather* — без to: *help*."
        },
        {
         "t": "to help",
         "why": "После *would rather* to не ставят: *help*."
        },
        {
         "t": "helping",
         "why": "После *would rather* -ing не ставят: *help*."
        }
       ]
      }
     ],
     "why": "Угроза *Don't you dare* — без to; «не осмелился» — *dare (to)*; *had better*, *would rather* — без to; *help* — с to или без.",
     "retry": {
      "names": [
       "Jack",
       "Amy"
      ],
      "scene": "Джек и Эми на школьной экскурсии в старом замке.",
      "lines": [
       {
        "who": 0,
        "t": "Amy, I dare you ___ into the dungeon alone!",
        "opts": [
         {
          "t": "to go",
          "ok": true,
          "why": "Вызов *I dare you* — с to: *to go*."
         },
         {
          "t": "go",
          "why": "В вызове *I dare you* нужен to: *to go*."
         },
         {
          "t": "going",
          "why": "После *dare* -ing не ставят: *to go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No way! I'd rather ___ here with the group.",
        "opts": [
         {
          "t": "stay",
          "ok": true,
          "why": "После *would rather* — без to: *stay*."
         },
         {
          "t": "to stay",
          "why": "После *would rather* to не ставят: *stay*."
         },
         {
          "t": "staying",
          "why": "После *would rather* -ing не ставят: *stay*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Come on! You must ___ it — it's just an old room.",
        "opts": [
         {
          "t": "see",
          "ok": true,
          "why": "После *must* — без to: *see*."
         },
         {
          "t": "to see",
          "why": "После модальных глаголов to не ставят: *see*."
         },
         {
          "t": "seeing",
          "why": "После *must* -ing не ставят: *see*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Fine. But help me ___ my torch first.",
        "opts": [
         {
          "t": "find",
          "ok": true,
          "why": "После *help* + кто — с to или без: help me *(to) find*. Здесь без to — верно."
         },
         {
          "t": "finding",
          "why": "После *help* -ing не ставят: *(to) find*."
         },
         {
          "t": "found",
          "why": "После *help me* — простая форма: *(to) find*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Here it is. Now go down and ___ me what's there!",
        "opts": [
         {
          "t": "tell",
          "ok": true,
          "why": "После *and / or* второй глагол — в той же форме, что первый (go): go down and *tell*."
         },
         {
          "t": "telling",
          "why": "После *and / or* второй глагол — в той же форме, что первый (go), не -ing: *tell*."
         },
         {
          "t": "told",
          "why": "После *and / or* второй глагол — в той же форме, что первый (go), не прошедшее: *tell*."
         }
        ]
       }
      ],
      "why": "Вызов *I dare you* — с to; модальные и *would rather* — без to; *help* — с to или без; после *and* — та же форма."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Совет — *You'd better* + глагол без to. Два глагола через *and / or* — второй to не повторяют. Сокращение 'd и полное had засчитаем.",
   "items": [
    {
     "src": "It's a good idea for you to report the crime.",
     "task": "Используй had better: You …",
     "answers": [
      "You'd better report the crime.",
      "You had better report the crime."
     ],
     "why": "Совет: *You'd better* + глагол без to: You'd better *report*.",
     "wrong": [
      {
       "a": [
        "You'd better to report the crime.",
        "You had better to report the crime."
       ],
       "why": "После *had better* to не ставят: You'd better *report*."
      },
      {
       "a": [
        "You'd better reporting the crime.",
        "You had better reporting the crime."
       ],
       "why": "После *had better* -ing не ставят: You'd better *report*."
      }
     ],
     "other": "Схема: You'd better + глагол …",
     "retry": {
      "src": "It's a good idea for you to call the police.",
      "task": "Используй had better: You …",
      "answers": [
       "You'd better call the police.",
       "You had better call the police."
      ],
      "why": "Совет: *You'd better* + глагол без to: You'd better *call*.",
      "wrong": [
       {
        "a": [
         "You'd better to call the police.",
         "You had better to call the police."
        ],
        "why": "После *had better* to не ставят: You'd better *call*."
       },
       {
        "a": [
         "You'd better calling the police.",
         "You had better calling the police."
        ],
        "why": "После *had better* -ing не ставят: You'd better *call*."
       }
      ],
      "other": "Схема: You'd better + глагол …"
     }
    },
    {
     "src": "I'd like to go to the park. I'd like to play football there.",
     "task": "Соедини через and: I'd like to go to the park …",
     "answers": [
      "I'd like to go to the park and play football there.",
      "I would like to go to the park and play football there."
     ],
     "why": "Два глагола через *and*: второй to не повторяют — to go … and *play*.",
     "wrong": [
      {
       "a": [
        "I'd like to go to the park and to play football there.",
        "I would like to go to the park and to play football there."
       ],
       "why": "Второй to после *and* по правилу не повторяют: and *play*."
      },
      {
       "a": [
        "I'd like to go to the park and playing football there.",
        "I would like to go to the park and playing football there."
       ],
       "why": "После *and / or* второй глагол — в той же форме, что первый (go), не -ing: and *play*."
      }
     ],
     "other": "Схема: I'd like to go … and play …",
     "retry": {
      "src": "Do you want to walk home? Or do you want to take the bus?",
      "task": "Одним вопросом с or: Do you want to walk home …",
      "answers": [
       "Do you want to walk home or take the bus?"
      ],
      "why": "Два глагола через *or*: второй to не повторяют — to walk … or *take*.",
      "wrong": [
       {
        "a": [
         "Do you want to walk home or to take the bus?"
        ],
        "why": "Второй to после *or* по правилу не повторяют: or *take*."
       },
       {
        "a": [
         "Do you want to walk home or taking the bus?"
        ],
        "why": "После *and / or* второй глагол — в той же форме, что первый (walk), не -ing: or *take*."
       }
      ],
      "other": "Схема: Do you want to walk home or take …?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы без to",
   "hint": "Ищи глагол в простой форме сразу после модального глагола, *would rather*, *than*, *help* + кто или после *and*. Прошедшее время (broke, found) не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы в простой форме без to: после модального глагола, had better, would rather, than, help + кто или and.",
     "text": "Two boys broke a shop window. Now they must pay for it. Their teacher says they'd better say sorry. One boy wants to find a job and earn the money himself.",
     "ok": [
      9,
      17,
      27
     ],
     "notes": {
      "23": "wants *to find* — здесь to есть, не отмечаем.",
      "2": "*broke* — прошедшее время, а не простая форма."
     },
     "why": "Без to: must *pay*, 'd better *say*, to find … and *earn*. А *to find* — с to после wants.",
     "retry": {
      "task": "Нажми на все глаголы в простой форме без to: после модального глагола, had better, would rather, than, help + кто или and.",
      "text": "Leo found a wallet in the street. He knew he should take it to the police. He'd rather lose his own money than keep someone else's. His mum helped him write a note and leave it at the police station.",
      "ok": [
       11,
       18,
       23,
       30,
       34
      ],
      "notes": {
       "1": "*found* — прошедшее время, а не простая форма.",
       "28": "*helped* — прошедшее время; отмечаем глагол после help him."
      },
      "why": "Без to: should *take*, 'd rather *lose*, than *keep*, helped him *write*, and *leave*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После модальных, *How dare you / Don't you dare* — простой глагол. После *and* — та же форма, что у первого глагола.",
   "items": [
    {
     "s": "You must wearing a seatbelt in the car.",
     "bad": 2,
     "fix": [
      "wear"
     ],
     "why": "После *must* — глагол без to: must *wear*.",
     "wrong": [
      {
       "a": [
        "to wear"
       ],
       "why": "После модальных глаголов to не ставят: *wear*."
      }
     ],
     "pick": {
      "1": "*must* стоит правильно — ошибка в глаголе после него.",
      "4": "*seatbelt* стоит правильно."
     },
     "retry": {
      "s": "Students should respecting their teachers.",
      "bad": 2,
      "fix": [
       "respect"
      ],
      "why": "После *should* — глагол без to: should *respect*.",
      "wrong": [
       {
        "a": [
         "to respect"
        ],
        "why": "После модальных глаголов to не ставят: *respect*."
       }
      ],
      "pick": {
       "1": "*should* стоит правильно — ошибка в глаголе после него.",
       "4": "*teachers* стоит правильно."
      }
     }
    },
    {
     "s": "How dare you speaking to me like that!",
     "bad": 3,
     "fix": [
      "speak"
     ],
     "why": "Гнев *How dare you* — глагол без to: *speak*.",
     "wrong": [
      {
       "a": [
        "to speak"
       ],
       "why": "После *How dare you* to не ставят: *speak*."
      }
     ],
     "pick": {
      "1": "*dare* стоит правильно — ошибка в глаголе после него.",
      "6": "*like* стоит правильно."
     },
     "retry": {
      "s": "Don't you dare telling Mum about this!",
      "bad": 3,
      "fix": [
       "tell"
      ],
      "why": "Угроза *Don't you dare* — глагол без to: *tell*.",
      "wrong": [
       {
        "a": [
         "to tell"
        ],
        "why": "В угрозе *Don't you dare* to не ставят: *tell*."
       }
      ],
      "pick": {
       "2": "*dare* стоит правильно — ошибка в глаголе после него.",
       "4": "*Mum* стоит правильно."
      }
     }
    },
    {
     "s": "I want to stay at home and watching a film.",
     "bad": 7,
     "fix": [
      "watch"
     ],
     "why": "После *and / or* второй глагол — в той же форме, что первый (stay): to stay … and *watch*.",
     "wrong": [
      {
       "a": [
        "watched"
       ],
       "why": "После *and / or* второй глагол — в той же форме, что первый (stay), не прошедшее: *watch*."
      }
     ],
     "pick": {
      "3": "*stay* стоит правильно — ошибка во втором глаголе.",
      "9": "*film* стоит правильно."
     },
     "retry": {
      "s": "Would you like to come over and playing chess?",
      "bad": 7,
      "fix": [
       "play"
      ],
      "why": "После *and / or* второй глагол — в той же форме, что первый (come): to come over … and *play*.",
      "wrong": [
       {
        "a": [
         "played"
        ],
        "why": "После *and / or* второй глагол — в той же форме, что первый (come), не прошедшее: *play*."
       }
      ],
      "pick": {
       "4": "*come* стоит правильно — ошибка во втором глаголе.",
       "8": "*chess* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Без to: модальные, had better, would rather, угроза с dare. С to: вызов I dare you. И так, и так: help, dare «осмелиться».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Модальные, *had better*, *would rather* — без to. *help* и *dare* «осмелиться» — как хочешь. Вызов — с to. После *and* — та же форма.",
     "rows": [
      {
       "s": "You'd better hurry or you'll miss the bus.",
       "ok": true,
       "why": "*had better* + глагол без to — верно.",
       "brief": "Верно."
      },
      {
       "s": "She helped me finding my keys.",
       "ok": false,
       "why": "После *help* -ing не ставят: helped me *(to) find*.",
       "brief": "Нужно (to) find."
      },
      {
       "s": "Nobody dared to complain.",
       "ok": true,
       "why": "*dare* «осмелиться» — с to или без, верно.",
       "brief": "Верно: dare (to)."
      },
      {
       "s": "We should to protect our rights.",
       "ok": false,
       "why": "После модальных глаголов to не ставят: We should *protect*…",
       "brief": "Нужно should protect."
      },
      {
       "s": "I want to go out and buy a pizza.",
       "ok": true,
       "why": "to go … and *buy* — второй to не повторяют, верно.",
       "brief": "Верно."
      },
      {
       "s": "I dare you to sing in front of the class!",
       "ok": true,
       "why": "Вызов *I dare you* — с to, верно.",
       "brief": "Верно: dare you to."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Модальные, *would rather*, угроза *How dare you* — без to. *help* — как хочешь. Вызов — с to. После *and* — та же форма.",
      "rows": [
       {
        "s": "You must show your ticket.",
        "ok": true,
        "why": "*must* + глагол без to — верно.",
        "brief": "Верно."
       },
       {
        "s": "He'd rather to stay at home.",
        "ok": false,
        "why": "После *would rather* to не ставят: He'd rather *stay*…",
        "brief": "Нужно rather stay."
       },
       {
        "s": "How dare you take my bike!",
        "ok": true,
        "why": "*How dare you* + глагол без to — верно.",
        "brief": "Верно."
       },
       {
        "s": "Can you help me to carry this box?",
        "ok": true,
        "why": "*help* + to + глагол — тоже верно (можно и без to).",
        "brief": "Верно: help (to)."
       },
       {
        "s": "I'd like to sit down and relaxing.",
        "ok": false,
        "why": "После *and / or* второй глагол — в той же форме, что первый: to sit down and *relax*.",
        "brief": "Нужно and relax."
       },
       {
        "s": "I dare you jump into the pool!",
        "ok": false,
        "why": "Вызов *I dare you* — с to: I dare you *to jump*…",
        "brief": "Нужно dare you to jump."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. После *had better* и *Don't you dare* — глагол без to.",
   "items": [
    {
     "ru": "Тебе лучше не нарушать правила.",
     "words": [
      "You'd",
      "better",
      "not",
      "break",
      "the",
      "rules"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *had better* to не ставят: better not *break*."
     },
     "answer": "You'd better not break the rules.",
     "why": "*had better not* + глагол без to: You'd better not *break*…",
     "other": "Начни с You'd better not …",
     "retry": {
      "ru": "Нам лучше позвонить в полицию.",
      "words": [
       "We'd",
       "better",
       "call",
       "the",
       "police"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После *had better* to не ставят: better *call*."
      },
      "answer": "We'd better call the police.",
      "why": "*had better* + глагол без to: We'd better *call*…",
      "other": "Начни с We'd better …"
     }
    },
    {
     "ru": "Как ты смеешь так со мной разговаривать!",
     "words": [
      "How",
      "dare",
      "you",
      "talk",
      "to",
      "me",
      "like",
      "that"
     ],
     "extra": [
      "talking"
     ],
     "extraWhy": {
      "talking": "После *How dare you* -ing не ставят: *talk*."
     },
     "answer": "How dare you talk to me like that!",
     "why": "Гнев *How dare you* + глагол без to: How dare you *talk*…",
     "other": "Начни с How dare you …",
     "retry": {
      "ru": "Не смей трогать мой телефон!",
      "words": [
       "Don't",
       "you",
       "dare",
       "touch",
       "my",
       "phone"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "В угрозе *Don't you dare* to не ставят: *touch*."
      },
      "answer": "Don't you dare touch my phone!",
      "why": "Угроза *Don't you dare* + глагол без to: Don't you dare *touch*…",
      "other": "Начни с Don't you dare …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вызов «слабо?» и *ought* — с to. Остальное здесь — без to.",
   "items": [
    {
     "q": "После четырёх фраз глагол идёт без to. После одной — обязательно с to. Найди её.",
     "why": "Вызов *I dare you* — с to: I dare you *to* jump! Остальные — без to.",
     "cards": [
      {
       "t": "I dare you … (вызов)",
       "ok": true,
       "why": "Лишнее: вызов — с to: I dare you *to* jump!"
      },
      {
       "t": "You'd better …",
       "why": "Подходит: You'd better go — без to."
      },
      {
       "t": "Don't you dare …!",
       "why": "Подходит: Don't you dare lie! — без to."
      },
      {
       "t": "We must …",
       "why": "Подходит: We must go — без to."
      },
      {
       "t": "I'd rather …",
       "why": "Подходит: I'd rather go — без to."
      }
     ],
     "retry": {
      "q": "После четырёх фраз глагол идёт без to. После одной — обязательно с to. Найди её.",
      "why": "*ought* — исключение: You ought *to* go. Остальные — без to.",
      "cards": [
       {
        "t": "You ought …",
        "ok": true,
        "why": "Лишнее: ought *to* go — с to."
       },
       {
        "t": "How dare you …!",
        "why": "Подходит: How dare you say that! — без to."
       },
       {
        "t": "She should …",
        "why": "Подходит: She should go — без to."
       },
       {
        "t": "They'd better …",
        "why": "Подходит: They'd better go — без to."
       },
       {
        "t": "He'd rather …",
        "why": "Подходит: He'd rather go — без to."
       }
      ]
     }
    }
   ]
  }
 ]
};
