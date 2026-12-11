/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-modals-perfect",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "Modal verbs (deduction)",
 "title": "must have, could have, should have — о прошлом",
 "memo": {
  "rule": "Модальный глагол + {b:have} + {o:3-я форма (V3)} — это разговор о *прошлом*: догадываемся, что случилось; говорим, что могло случиться, но не случилось; упрекаем.",
  "table": {
   "title": "Догадка: что было?",
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:must have} + V3\nпочти наверняка было",
     "The lights are off. They {g:must have} {o:gone} out.\nСвет не горит. Они, должно быть, ушли."
    ],
    [
     "{b:may / might /\ncould have} + V3\nвозможно, было",
     "She {b:might have} {o:missed} the bus.\nВозможно, она опоздала на автобус."
    ],
    [
     "{r:can't / couldn't\nhave} + V3\nне может быть",
     "He {r:can't have} {o:painted} the graffiti. He was with me.\nНе может быть, чтобы он нарисовал граффити. Он был со мной."
    ]
   ]
  },
  "tables": [
   {
    "title": "Могло быть, но не случилось",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:could / might\nhave} + V3\nмогло случиться",
      "You {p:could have} {o:been} hurt!\nТы мог пораниться! (Но не поранился.)"
     ],
     [
      "{p:would have} + V3\nсделал бы, но…",
      "I {p:would have} {o:helped}, but nobody asked me.\nЯ бы помог, но никто не попросил."
     ]
    ]
   },
   {
    "title": "Упрёк: надо было, а ты не сделал",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:should have}\nили\n{r:ought to have}\n+ V3",
      "You {r:should have} {o:called} the police.\nНадо было позвонить в полицию."
     ],
     [
      "{r:could at least\nhave} + V3",
      "You {r:could} at least {r:have} {o:said} sorry!\nМог бы хотя бы извиниться!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She must have forgot her keys.",
    "good": "She must have forgotten her keys.",
    "why": "После *have* — 3-я форма: forgotten."
   },
   {
    "bad": "You should told me.",
    "good": "You should have told me.",
    "why": "О прошлом: should + *have* + 3-я форма."
   },
   {
    "bad": "He must have seen it. He was asleep.",
    "good": "He can't have seen it. He was asleep.",
    "why": "Уверены, что *не было*, — can't have."
   }
  ],
  "remember": "О прошлом после модального всегда {b:have} + {o:3-я форма}: must have {o:gone}, can't have {o:seen}, should have {o:told}.",
  "note": "*ought to have* = should have, только звучит книжнее. *could at least* + глагол — упрёк о сейчас: You could at least say thank you! (Мог бы хоть спасибо сказать!)",
  "examples": [
   {
    "en": "Something must have delayed him.",
    "ru": "Его, должно быть, что-то задержало."
   },
   {
    "en": "They could have been killed.",
    "ru": "Они могли погибнуть."
   },
   {
    "en": "Jim couldn't have cooked dinner. He's been at work since morning.",
    "ru": "Не может быть, чтобы Джим приготовил ужин. Он с утра на работе."
   },
   {
    "en": "You could at least have called to cancel it yesterday.",
    "ru": "Мог бы хотя бы позвонить вчера и всё отменить."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что случилось?",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "q": "The window is broken and there's a football on the kitchen floor. The kids next door ___ it.",
     "opts": [
      {
       "t": "must have broken",
       "ok": true,
       "why": "Мяч на полу — почти наверняка это они: *must have broken*."
      },
      {
       "t": "must broke",
       "why": "После must — *have* + 3-я форма: must *have broken*."
      },
      {
       "t": "can't have broken",
       "why": "*can't have* — «не может быть». Но мяч прямо на полу — почти наверняка разбили они: *must have broken*."
      }
     ],
     "retry": {
      "q": "There's mud all over the hall. Somebody ___ in with dirty boots.",
      "opts": [
       {
        "t": "must have come",
        "ok": true,
        "why": "Грязь в прихожей — почти наверняка кто-то вошёл: *must have come*."
       },
       {
        "t": "must came",
        "why": "После must — *have* + 3-я форма: must *have come*."
       },
       {
        "t": "can't have come",
        "why": "*can't have* — «не может быть». Но грязь прямо в прихожей — почти наверняка кто-то вошёл: *must have come*."
       }
      ]
     }
    },
    {
     "q": "Mr Brown ___ the graffiti on the wall. He was in hospital all last week.",
     "opts": [
      {
       "t": "can't have painted",
       "ok": true,
       "why": "Он был в больнице — не может быть, чтобы это он: *can't have painted*."
      },
      {
       "t": "must have painted",
       "why": "*must have* — «почти наверняка да». Но он был в больнице, значит, точно не он: *can't have painted*."
      },
      {
       "t": "can't painted",
       "why": "После can't — *have* + 3-я форма: can't *have painted*."
      }
     ],
     "retry": {
      "q": "Anna ___ all that noise last night. She was staying at her gran's.",
      "opts": [
       {
        "t": "can't have made",
        "ok": true,
        "why": "Анна ночевала у бабушки — не может быть, чтобы шумела она: *can't have made*."
       },
       {
        "t": "must have made",
        "why": "*must have* — «почти наверняка да». Но Анны не было дома, значит, точно не она: *can't have made*."
       },
       {
        "t": "can't made",
        "why": "После can't — *have* + 3-я форма: can't *have made*."
       }
      ]
     }
    },
    {
     "q": "I don't know why Tom is late. He ___ the bus.",
     "opts": [
      {
       "t": "might have missed",
       "ok": true,
       "why": "Мы не уверены, только предполагаем — *might have missed*."
      },
      {
       "t": "must have missed",
       "why": "*must have* — «почти наверняка». А мы не знаем, почему он опоздал, только гадаем: *might have missed*."
      },
      {
       "t": "might have miss",
       "why": "После have — 3-я форма: might have *missed*."
      }
     ],
     "retry": {
      "q": "Sue isn't answering. I'm not sure why — she ___ her phone at home.",
      "opts": [
       {
        "t": "may have left",
        "ok": true,
        "why": "Мы не уверены, только предполагаем — *may have left*."
       },
       {
        "t": "must have left",
        "why": "*must have* — «почти наверняка». А мы не уверены (I'm not sure): *may have left*."
       },
       {
        "t": "may have leave",
        "why": "После have — 3-я форма: may have *left*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Было или не было?",
   "say": "Разложи предложения: это случилось или нет?",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "cols": [
      "Это было (почти наверняка)",
      "Этого не было"
     ],
     "cards": [
      {
       "t": "The thieves must have used a ladder.",
       "c": 0,
       "why": "*must have* — почти наверняка воры воспользовались лестницей. Было."
      },
      {
       "t": "You could have been hurt!",
       "c": 1,
       "why": "*could have been hurt* — мог пораниться, но не поранился. Не было."
      },
      {
       "t": "She can't have seen us.",
       "c": 1,
       "why": "*can't have seen* — не может быть, чтобы она нас видела. Не было."
      },
      {
       "t": "You should have locked the door.",
       "c": 1,
       "why": "*should have locked* — надо было запереть, но ты не запер. Не было."
      },
      {
       "t": "Someone must have taken my bike.",
       "c": 0,
       "why": "*must have taken* — почти наверняка кто-то взял. Было."
      },
      {
       "t": "They must have moved to another flat.",
       "c": 0,
       "why": "*must have moved* — почти наверняка переехали. Было."
      }
     ],
     "why": "*must have* — почти наверняка было. *can't have* — не может быть. *could have been hurt* — могло случиться, но не случилось. *should have* — надо было, а не сделали.",
     "retry": {
      "cols": [
       "Это было (почти наверняка)",
       "Этого не было"
      ],
      "cards": [
       {
        "t": "Our neighbours must have gone on holiday.",
        "c": 0,
        "why": "*must have gone* — почти наверняка уехали. Было."
       },
       {
        "t": "He can't have written this letter.",
        "c": 1,
        "why": "*can't have written* — не может быть, чтобы он это написал. Не было."
       },
       {
        "t": "You ought to have asked me first.",
        "c": 1,
        "why": "*ought to have asked* — надо было спросить, а ты не спросил. Не было."
       },
       {
        "t": "The fire could have destroyed the whole block.",
        "c": 1,
        "why": "*could have destroyed* — мог уничтожить весь дом, но не уничтожил. Не было."
       },
       {
        "t": "The dog must have dug this hole.",
        "c": 0,
        "why": "*must have dug* — почти наверняка эту яму выкопала собака. Было."
       },
       {
        "t": "Somebody must have called the fire brigade.",
        "c": 0,
        "why": "*must have called* — почти наверняка кто-то вызвал пожарных. Было."
       }
      ],
      "why": "*must have* — почти наверняка было. *can't have* — не может быть. *could have destroyed* — могло случиться, но не случилось. *ought to have* — надо было, а не сделали."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши модальный глагол из скобок + have + 3-я форма глагола.",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "q": "The street is wet. It ___ (must / rain) in the night.",
     "answers": [
      "must have rained",
      "must've rained"
     ],
     "why": "Улица мокрая — почти наверняка ночью шёл дождь: *must have rained*.",
     "wrong": [
      {
       "a": [
        "must rained",
        "must rain"
       ],
       "why": "О прошлом после must — *have* + 3-я форма: *must have rained*."
      },
      {
       "a": [
        "must have rain"
       ],
       "why": "После have — 3-я форма: must have *rained*."
      }
     ],
     "other": "Модальный + have + 3-я форма глагола.",
     "retry": {
      "q": "Lucy's bike isn't in the garage. She ___ (must / ride) it to school.",
      "answers": [
       "must have ridden",
       "must've ridden"
      ],
      "why": "Велосипеда нет — почти наверняка она уехала на нём: *must have ridden*.",
      "wrong": [
       {
        "a": [
         "must have rode",
         "must have rided"
        ],
        "why": "3-я форма ride — *ridden*: must have *ridden*."
       },
       {
        "a": [
         "must ride",
         "must rode"
        ],
        "why": "О прошлом после must — *have* + 3-я форма: *must have ridden*."
       }
      ],
      "other": "Модальный + have + 3-я форма глагола."
     }
    },
    {
     "q": "You ___ (should / ask) me before you borrowed my bike!",
     "answers": [
      "should have asked",
      "should've asked"
     ],
     "why": "Надо было спросить, а ты не спросил — *should have asked*.",
     "wrong": [
      {
       "a": [
        "should asked",
        "should ask"
       ],
       "why": "Упрёк о прошлом: should + *have* + 3-я форма — *should have asked*."
      },
      {
       "a": [
        "should have ask"
       ],
       "why": "После have — 3-я форма: should have *asked*."
      }
     ],
     "other": "Модальный + have + 3-я форма глагола.",
     "retry": {
      "q": "Our neighbours ___ (should / tell) us about their party. The noise kept us awake all night.",
      "answers": [
       "should have told",
       "should've told"
      ],
      "why": "Надо было предупредить, а они не предупредили — *should have told*.",
      "wrong": [
       {
        "a": [
         "should told",
         "should tell"
        ],
        "why": "Упрёк о прошлом: should + *have* + 3-я форма — *should have told*."
       },
       {
        "a": [
         "should have tell",
         "should have telled"
        ],
        "why": "3-я форма tell — *told*: should have *told*."
       }
      ],
      "other": "Модальный + have + 3-я форма глагола."
     }
    },
    {
     "q": "Why did you climb onto the roof? You ___ (could / fall)!",
     "answers": [
      "could have fallen",
      "could've fallen"
     ],
     "why": "Мог упасть, но не упал — *could have fallen*.",
     "wrong": [
      {
       "a": [
        "could fall"
       ],
       "why": "*could fall* — о том, что может случиться потом. А тут речь о прошлом: мог упасть, но не упал — *could have fallen*."
      },
      {
       "a": [
        "could have fell",
        "could have falled"
       ],
       "why": "3-я форма fall — *fallen*: could have *fallen*."
      }
     ],
     "other": "Модальный + have + 3-я форма глагола.",
     "retry": {
      "q": "Why did you cross the road without looking? You ___ (could / be) killed!",
      "answers": [
       "could have been",
       "could've been"
      ],
      "why": "Мог погибнуть, но, к счастью, нет — *could have been* killed.",
      "wrong": [
       {
        "a": [
         "could be"
        ],
        "why": "*could be* — о том, что может случиться потом. А тут о прошлом: мог погибнуть, но не погиб — *could have been*."
       },
       {
        "a": [
         "could have be",
         "could have was"
        ],
        "why": "3-я форма be — *been*: could have *been*."
       }
      ],
      "other": "Модальный + have + 3-я форма глагола."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где посылка?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма не может найти посылку, которую курьер вчера оставил у двери.",
     "lines": [
      {
       "who": 0,
       "t": "My parcel isn't here. The courier says he left it by the door yesterday."
      },
      {
       "who": 1,
       "t": "Oh no! Someone ___ it.",
       "opts": [
        {
         "t": "must have taken",
         "ok": true,
         "why": "Посылки нет — почти наверняка кто-то взял: *must have taken*."
        },
        {
         "t": "must take",
         "why": "*must take* — «должен взять» сейчас. О прошлом — *must have taken*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But Mrs Green was at home all day, and she ___ anything. She would have told me.",
       "opts": [
        {
         "t": "can't have seen",
         "ok": true,
         "why": "Она бы сказала — значит, не может быть, что видела: *can't have seen*."
        },
        {
         "t": "must have seen",
         "why": "*must have seen* — «почти наверняка видела». Но тогда она бы сказала. Значит, *can't have seen*."
        }
       ]
      },
      {
       "who": 1,
       "t": "True. Or maybe the courier ___ it with another neighbour.",
       "opts": [
        {
         "t": "might have left",
         "ok": true,
         "why": "Не знаем точно, предполагаем — *might have left*."
        },
        {
         "t": "might left",
         "why": "После might — *have* + 3-я форма: might *have left*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Maybe. I ___ him to ring the bell!",
       "opts": [
        {
         "t": "should have asked",
         "ok": true,
         "why": "Надо было попросить, а она не попросила — *should have asked*."
        },
        {
         "t": "should ask",
         "why": "*should ask* — совет на будущее. А тут сожаление о прошлом: *should have asked*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Come on, let's ask next door."
      }
     ],
     "why": "Почти наверняка — *must have*; не может быть — *can't have*; возможно — *might have*; надо было — *should have*.",
     "retry": {
      "names": [
       "Ben",
       "Lily"
      ],
      "scene": "Бен и Лили видят, что на стене их дома ночью кто-то нарисовал граффити.",
      "lines": [
       {
        "who": 0,
        "t": "Look at the wall! It was clean yesterday."
       },
       {
        "who": 1,
        "t": "Somebody ___ it in the night.",
        "opts": [
         {
          "t": "must have painted",
          "ok": true,
          "why": "Вчера было чисто — почти наверняка нарисовали ночью: *must have painted*."
         },
         {
          "t": "must paint",
          "why": "*must paint* — «должен нарисовать». О прошлом — *must have painted*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The boys from the next street? They ___ it. They were away on a school trip.",
        "opts": [
         {
          "t": "can't have done",
          "ok": true,
          "why": "Их не было в городе — не может быть, что это они: *can't have done*."
         },
         {
          "t": "must have done",
          "why": "*must have done* — «почти наверняка они». Но их не было в городе — *can't have done*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then it ___ somebody from the park.",
        "opts": [
         {
          "t": "may have been",
          "ok": true,
          "why": "Не знаем точно, только предполагаем — *may have been*."
         },
         {
          "t": "may have be",
          "why": "После have — 3-я форма: may have *been*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The council ___ cameras here years ago!",
        "opts": [
         {
          "t": "should have put",
          "ok": true,
          "why": "Надо было поставить камеры, а их не поставили — *should have put*."
         },
         {
          "t": "should put",
          "why": "*should put* — совет на будущее. А тут упрёк о прошлом (years ago): *should have put*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's write to them about it."
       }
      ],
      "why": "Почти наверняка — *must have*; не может быть — *can't have*; возможно — *may have*; надо было — *should have*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным глаголом",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "src": "I'm sure he forgot about the meeting.",
     "task": "Начни так: He must …",
     "answers": [
      "He must have forgotten about the meeting.",
      "He must've forgotten about the meeting."
     ],
     "why": "«Я уверен, что он забыл» — *He must have forgotten* about the meeting.",
     "wrong": [
      {
       "a": [
        "He must forget about the meeting."
       ],
       "why": "*must forget* — «должен забыть», это не догадка. Догадка о прошлом — *must have forgotten*."
      },
      {
       "a": [
        "He must have forgot about the meeting."
       ],
       "why": "3-я форма forget — *forgotten*."
      }
     ],
     "other": "Модальный + have + 3-я форма глагола.",
     "retry": {
      "src": "I'm sure they heard the noise.",
      "task": "Начни так: They must …",
      "answers": [
       "They must have heard the noise.",
       "They must've heard the noise."
      ],
      "why": "«Я уверен, что они слышали» — *They must have heard* the noise.",
      "wrong": [
       {
        "a": [
         "They must hear the noise."
        ],
        "why": "*must hear* — «должны слышать», это не догадка. Догадка о прошлом — *must have heard*."
       },
       {
        "a": [
         "They must have hear the noise.",
         "They must have heared the noise."
        ],
        "why": "3-я форма hear — *heard*."
       }
      ],
      "other": "Модальный + have + 3-я форма глагола."
     }
    },
    {
     "src": "It's impossible that she saw us. It was too dark.",
     "task": "Начни так: She can't …",
     "answers": [
      "She can't have seen us.",
      "She cannot have seen us.",
      "She can't have seen us. It was too dark."
     ],
     "why": "«Не может быть, что она видела» — *She can't have seen* us.",
     "wrong": [
      {
       "a": [
        "She can't see us."
       ],
       "why": "*can't see* — «не может видеть» сейчас. О прошлом — *can't have seen*."
      },
      {
       "a": [
        "She can't have saw us."
       ],
       "why": "3-я форма see — *seen*."
      }
     ],
     "other": "Модальный + have + 3-я форма глагола.",
     "retry": {
      "src": "It's impossible that Jim cooked dinner. He's been at work all day.",
      "task": "Начни так: Jim couldn't …",
      "answers": [
       "Jim couldn't have cooked dinner.",
       "Jim could not have cooked dinner.",
       "Jim couldn't have cooked dinner. He's been at work all day."
      ],
      "why": "«Не может быть, что Джим приготовил ужин» — *Jim couldn't have cooked* dinner.",
      "wrong": [
       {
        "a": [
         "Jim couldn't cook dinner."
        ],
        "why": "*couldn't cook* — «не умел / не смог приготовить». А нам нужна догадка «не может быть» — *couldn't have cooked*."
       },
       {
        "a": [
         "Jim couldn't have cook dinner."
        ],
        "why": "После have — 3-я форма: *cooked*."
       }
      ],
      "other": "Модальный + have + 3-я форма глагола."
     }
    },
    {
     "src": "You didn't call the police. That was a mistake.",
     "task": "Начни так: You should …",
     "answers": [
      "You should have called the police.",
      "You should've called the police."
     ],
     "why": "Надо было позвонить, а ты не позвонил — *You should have called* the police.",
     "wrong": [
      {
       "a": [
        "You should call the police."
       ],
       "why": "*should call* — совет на будущее. Упрёк о прошлом — *should have called*."
      },
      {
       "a": [
        "You should have call the police."
       ],
       "why": "После have — 3-я форма: *called*."
      }
     ],
     "other": "Модальный + have + 3-я форма глагола.",
     "retry": {
      "src": "You didn't lock the car. That was a mistake.",
      "task": "Начни так: You should …",
      "answers": [
       "You should have locked the car.",
       "You should've locked the car."
      ],
      "why": "Надо было запереть, а ты не запер — *You should have locked* the car.",
      "wrong": [
       {
        "a": [
         "You should lock the car."
        ],
        "why": "*should lock* — совет на будущее. Упрёк о прошлом — *should have locked*."
       },
       {
        "a": [
         "You should have lock the car."
        ],
        "why": "После have — 3-я форма: *locked*."
       }
      ],
      "other": "Модальный + have + 3-я форма глагола."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "s": "She must have forgot her keys again.",
     "bad": 3,
     "fix": [
      "forgotten"
     ],
     "why": "После have — 3-я форма: forget → *forgotten*.",
     "wrong": [
      {
       "a": [
        "forget"
       ],
       "why": "После have — 3-я форма, а не начальная: *forgotten*."
      }
     ],
     "pick": {
      "1": "must have — верно: почти наверняка забыла. Ошибка в форме глагола."
     },
     "retry": {
      "s": "They must have went home early.",
      "bad": 3,
      "fix": [
       "gone"
      ],
      "why": "После have — 3-я форма: go → *gone*.",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "После have — 3-я форма, а не начальная: *gone*."
       }
      ],
      "pick": {
       "1": "must have — верно: почти наверняка ушли. Ошибка в форме глагола."
      }
     }
    },
    {
     "s": "He must have stolen the bike. He was in London that day.",
     "bad": 1,
     "fix": [
      "can't",
      "couldn't",
      "cannot"
     ],
     "why": "Он был в Лондоне — не может быть, что украл он: *can't* have stolen.",
     "wrong": [
      {
       "a": [
        "might",
        "may",
        "could"
       ],
       "why": "might — «возможно, украл». Но он был в Лондоне — значит, точно нет: *can't*."
      }
     ],
     "pick": {
      "3": "stolen — верная 3-я форма. Ошибка в модальном глаголе: он был в Лондоне, значит, «не может быть».",
      "9": "Факт «он был в Лондоне» менять не нужно. Ошибка в модальном глаголе: раз он был в Лондоне, украсть он не мог — can't."
     },
     "retry": {
      "s": "She must have seen the accident. She was asleep at the time.",
      "bad": 1,
      "fix": [
       "can't",
       "couldn't",
       "cannot"
      ],
      "why": "Она спала — не может быть, что видела: *can't* have seen.",
      "wrong": [
       {
        "a": [
         "might",
         "may",
         "could"
        ],
        "why": "might — «возможно, видела». Но она спала — значит, точно нет: *can't*."
       }
      ],
      "pick": {
       "3": "seen — верная 3-я форма. Ошибка в модальном глаголе: она спала, значит, «не может быть».",
       "8": "Факт «она спала» менять не нужно. Ошибка в модальном глаголе: раз она спала, видеть она не могла — can't."
      }
     }
    },
    {
     "s": "You could at least have call me!",
     "bad": 5,
     "fix": [
      "called"
     ],
     "why": "После have — 3-я форма: *called*.",
     "wrong": [
      {
       "a": [
        "calling"
       ],
       "why": "После have — 3-я форма, без -ing: *called*."
      }
     ],
     "pick": {
      "1": "could at least have — верно: «мог бы хотя бы». Ошибка в форме глагола."
     },
     "retry": {
      "s": "Our neighbours could at least have say sorry.",
      "bad": 6,
      "fix": [
       "said"
      ],
      "why": "После have — 3-я форма: say → *said*.",
      "wrong": [
       {
        "a": [
         "sayed"
        ],
        "why": "say — неправильный глагол: *said*."
       }
      ],
      "pick": {
       "2": "could at least have — верно: «могли бы хотя бы». Ошибка в форме глагола."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Было или нет?",
   "say": "Реши, правильно ли переведено каждое предложение.",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "q": "Правильно ли понят смысл?",
     "rows": [
      {
       "s": "You could have been hurt! — Ты поранился.",
       "ok": false,
       "why": "*could have been hurt* — мог пораниться, но *не поранился*.",
       "brief": "could have — могло быть, но не было."
      },
      {
       "s": "He must have left early. — Почти наверняка он ушёл рано.",
       "ok": true,
       "why": "Верно: *must have* — почти наверняка было.",
       "brief": "must have — почти наверняка."
      },
      {
       "s": "You should have called. — Ты позвонил, и правильно сделал.",
       "ok": false,
       "why": "*should have called* — надо было позвонить, а ты *не позвонил*.",
       "brief": "should have — а не сделал."
      },
      {
       "s": "She can't have taken the money. — Не может быть, что она взяла деньги.",
       "ok": true,
       "why": "Верно: *can't have* — не может быть.",
       "brief": "can't have — не может быть."
      },
      {
       "s": "They might have moved. — Они точно переехали.",
       "ok": false,
       "why": "*might have moved* — *возможно*, переехали. Точно — must have.",
       "brief": "might have — возможно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*must have* — почти наверняка; *might / may have* — возможно; *can't have* — не может быть; *could have* — могло, но не случилось; *should have* — надо было, а не сделал.",
     "retry": {
      "q": "Правильно ли понят смысл?",
      "rows": [
       {
        "s": "The fire could have destroyed the house. — Пожар уничтожил дом.",
        "ok": false,
        "why": "*could have destroyed* — мог уничтожить, но *не уничтожил*.",
        "brief": "could have — могло быть, но не было."
       },
       {
        "s": "You ought to have told me. — Тебе надо было мне сказать, а ты не сказал.",
        "ok": true,
        "why": "Верно: *ought to have* = should have — надо было, а не сделал.",
        "brief": "ought to have — упрёк."
       },
       {
        "s": "He may have lost his phone. — Он точно потерял телефон.",
        "ok": false,
        "why": "*may have lost* — *возможно*, потерял. Точно — must have.",
        "brief": "may have — возможно."
       },
       {
        "s": "They can't have heard us. — Не может быть, что они нас слышали.",
        "ok": true,
        "why": "Верно: *can't have* — не может быть.",
        "brief": "can't have — не может быть."
       },
       {
        "s": "Somebody must have opened the window. — Почти наверняка кто-то открыл окно.",
        "ok": true,
        "why": "Верно: *must have* — почти наверняка было.",
        "brief": "must have — почти наверняка."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*must have* — почти наверняка; *might / may have* — возможно; *can't have* — не может быть; *could have* — могло, но не случилось; *ought to have* — надо было, а не сделал."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кто кого упрекает?",
   "say": "Нажми на модальные глаголы, которыми кого-то упрекают: «надо было…», «мог бы хотя бы…».",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "task": "Нажми на модальные глаголы, которыми кого-то упрекают.",
     "text": "When I got home, the door was open. Someone must have broken in! My brother said I should have locked it. He could at least have helped me look for my things, but he just watched TV. The thief can't have taken much, because we haven't got anything valuable.",
     "ok": [
      17,
      22
     ],
     "notes": {
      "9": "must have — догадка «почти наверняка», а не упрёк.",
      "39": "can't have — догадка «не может быть», а не упрёк."
     },
     "why": "*should have locked* — «надо было запереть», *could at least have helped* — «мог бы хотя бы помочь»: это упрёки. must have и can't have — догадки.",
     "retry": {
      "task": "Нажми на модальные глаголы, которыми кого-то упрекают.",
      "text": "Our holiday started badly. We should have checked the train times. Dad said the train must have left early, but it was our fault. Mum could at least have reminded us! Luckily the next train came soon, or we might have waited all day.",
      "ok": [
       5,
       25
      ],
      "notes": {
       "15": "must have — догадка «почти наверняка», а не упрёк.",
       "39": "might have waited — «могли бы прождать весь день, но не прождали», а не упрёк."
      },
      "why": "*should have checked* — «надо было проверить», *could at least have reminded* — «могла бы хотя бы напомнить»: это упрёки. must have — догадка, might have waited — могло случиться, но не случилось."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "ru": "Ты мог бы хотя бы извиниться!",
     "words": [
      "you",
      "could",
      "at",
      "least",
      "have",
      "said",
      "sorry"
     ],
     "answer": "You could at least have said sorry!",
     "why": "Упрёк «мог бы хотя бы» — *could at least have* + 3-я форма.",
     "extra": [
      "say"
     ],
     "extraWhy": {
      "say": "После have — 3-я форма: *said*, а не say."
     },
     "retry": {
      "ru": "Тебе надо было мне сказать!",
      "words": [
       "you",
       "should",
       "have",
       "told",
       "me"
      ],
      "answer": "You should have told me!",
      "why": "Надо было, а не сделал — *should have* + 3-я форма.",
      "extra": [
       "tell"
      ],
      "extraWhy": {
       "tell": "После have — 3-я форма: *told*, а не tell."
      }
     },
     "alt": [
      "You could have at least said sorry!"
     ]
    },
    {
     "ru": "Они, должно быть, переехали в другую квартиру.",
     "words": [
      "they",
      "must",
      "have",
      "moved",
      "to",
      "another",
      "flat"
     ],
     "answer": "They must have moved to another flat.",
     "why": "Почти наверняка — *must have* + 3-я форма.",
     "extra": [
      "had"
     ],
     "extraWhy": {
      "had": "После модального глагола — *have*, а не had: must have moved."
     },
     "retry": {
      "ru": "Он, должно быть, потерял ключи.",
      "words": [
       "he",
       "must",
       "have",
       "lost",
       "his",
       "keys"
      ],
      "answer": "He must have lost his keys.",
      "why": "Почти наверняка — *must have* + 3-я форма.",
      "extra": [
       "had"
      ],
      "extraWhy": {
       "had": "После модального глагола — *have*, а не had: must have lost."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "О прошлом: модальный + *have* + 3-я форма. Почти наверняка было — *must have*; возможно — *may / might / could have*; не может быть — *can't / couldn't have*. Надо было, а не сделал — *should have*; мог бы хотя бы — *could at least have*.",
   "items": [
    {
     "q": "Четыре предложения — догадки о прошлом. Одно — упрёк. Найди его.",
     "cards": [
      {
       "t": "She must have left early.",
       "why": "Подходит: догадка — почти наверняка ушла."
      },
      {
       "t": "They might have missed the train.",
       "why": "Подходит: догадка — возможно, опоздали."
      },
      {
       "t": "He can't have heard us.",
       "why": "Подходит: догадка — не может быть, что слышал."
      },
      {
       "t": "You should have asked first.",
       "why": "Лишнее: «Надо было сначала спросить» — это упрёк, а не догадка.",
       "ok": true
      },
      {
       "t": "Tom may have lost his phone.",
       "why": "Подходит: догадка — возможно, потерял."
      }
     ],
     "why": "Догадки — *must / may / might / can't have*. Упрёк — *should have*.",
     "retry": {
      "q": "Четыре предложения — догадки о прошлом. Одно — упрёк. Найди его.",
      "cards": [
       {
        "t": "The thieves must have used a ladder.",
        "why": "Подходит: догадка — почти наверняка воспользовались лестницей."
       },
       {
        "t": "You could at least have phoned me!",
        "why": "Лишнее: «Мог бы хотя бы позвонить!» — это упрёк, а не догадка.",
        "ok": true
       },
       {
        "t": "She might have forgotten.",
        "why": "Подходит: догадка — возможно, забыла."
       },
       {
        "t": "Jim can't have cooked dinner.",
        "why": "Подходит: догадка — не может быть, что приготовил."
       },
       {
        "t": "They may have gone on holiday.",
        "why": "Подходит: догадка — возможно, уехали в отпуск."
       }
      ],
      "why": "Догадки — *must / may / might / can't have*. Упрёк — *could at least have*."
     }
    }
   ]
  }
 ]
};
