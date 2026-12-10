/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reporting-verbs",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reporting verbs",
 "title": "Reporting verbs: He refused to help. She warned me not to go.",
 "memo": {
  "rule": "Вместо скучного said можно взять глагол, который сразу говорит, *что* человек сделал: отказался, пообещал, предупредил. После одних глаголов сразу {g:to + глагол}, после других — *кому* + {g:to + глагол}.",
  "tables": [
   {
    "title": "Глагол + to + глагол",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:agree}\nсогласиться",
      "\"OK, I'll help.\" → He {b:agreed} {g:to help}.\nОн согласился помочь."
     ],
     [
      "{b:offer}\nпредложить",
      "\"I can drive you.\" → She {b:offered} {g:to drive} me.\nОна предложила меня подвезти."
     ],
     [
      "{b:promise}\nпообещать",
      "\"I'll call, I promise.\" → He {b:promised} {g:to call}.\nОн пообещал позвонить."
     ],
     [
      "{b:refuse}\nотказаться",
      "\"No, I won't go!\" → She {b:refused} {g:to go}.\nОна отказалась идти."
     ],
     [
      "{b:threaten}\nпригрозить",
      "\"…or I'll call the police!\" → He {b:threatened} {g:to call} the police.\nОн пригрозил вызвать полицию."
     ]
    ]
   },
   {
    "title": "Глагол + кому + to + глагол",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:remind}\nнапомнить",
      "\"Don't forget the map!\" → She {b:reminded} *me* {g:to take} the map.\nОна напомнила мне взять карту."
     ],
     [
      "{b:warn}\nпредупредить",
      "\"Don't swim here!\" → He {b:warned} *us* {r:not to} swim there.\nОн предупредил нас не плавать там."
     ],
     [
      "{b:invite}\nпригласить",
      "\"Come to my party!\" → She {b:invited} *me* {g:to come} to her party.\nОна пригласила меня на вечеринку."
     ],
     [
      "{b:encourage, allow}\nподбодрить, разрешить",
      "Dad {b:encouraged} *me* {g:to try}. Mum {b:allowed} *me* {g:to go}.\nПапа подбодрил меня попробовать. Мама разрешила мне пойти."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He refused helping us.",
    "good": "He refused to help us.",
    "why": "После *refuse* — *to + глагол*."
   },
   {
    "bad": "Mum reminded to take an umbrella.",
    "good": "Mum reminded me to take an umbrella.",
    "why": "*remind* — обязательно *кому*: reminded *me* to."
   },
   {
    "bad": "He warned us don't touch it.",
    "good": "He warned us not to touch it.",
    "why": "«Не делай» — *not to* + глагол."
   }
  ],
  "remember": "{b:agree, claim, demand, offer, promise, refuse, threaten} + {g:to}. {b:advise, allow, ask, encourage, forbid, invite, order, remind, warn, want} + *кому* + {g:to}.",
  "note": "Ещё: {b:claim} (утверждать) — He claimed {g:to be} a pilot. {b:demand} (требовать) — She demanded {g:to see} the manager. Отрицание — {r:not} перед to: He promised {r:not to} be late.",
  "examples": [
   {
    "en": "The climber refused to give up.",
    "ru": "Альпинист отказался сдаваться."
   },
   {
    "en": "The guide warned us not to go near the waterfall.",
    "ru": "Гид предупредил нас не подходить к водопаду."
   },
   {
    "en": "My cousin invited me to go camping.",
    "ru": "Двоюродный брат пригласил меня в поход с палатками."
   },
   {
    "en": "Leo promised to bring the map.",
    "ru": "Лео пообещал принести карту."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Какой глагол подходит?",
   "hint": "Согласился — agreed; пообещал — promised; отказался — refused; предложил помочь — offered; пригрозил — threatened.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"OK, I'll take you to the station.\"",
       "r": "He agreed to take me to the station.",
       "why": "«Хорошо, отвезу» — согласился: *agreed to*."
      },
      {
       "l": "\"I'll never tell anyone. I promise.\"",
       "r": "She promised never to tell anyone.",
       "why": "«Обещаю» — *promised to*."
      },
      {
       "l": "\"No, I won't say sorry!\"",
       "r": "He refused to say sorry.",
       "why": "«Нет, не буду» — отказался: *refused to*."
      },
      {
       "l": "\"I'll carry your bag if you like.\"",
       "r": "She offered to carry my bag.",
       "why": "«Понесу, если хочешь» — предложил: *offered to*."
      },
      {
       "l": "\"Give me my money back, or I'll call the police!\"",
       "r": "He threatened to call the police.",
       "why": "«…или вызову полицию!» — пригрозил: *threatened to*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"All right, I'll lend you my tent.\"",
        "r": "She agreed to lend me her tent.",
        "why": "«Ладно, одолжу» — согласилась: *agreed to*."
       },
       {
        "l": "\"I'll be home by ten, I promise.\"",
        "r": "He promised to be home by ten.",
        "why": "«Обещаю» — *promised to*."
       },
       {
        "l": "\"I'm not going to wear that hat!\"",
        "r": "She refused to wear the hat.",
        "why": "«Не буду» — отказалась: *refused to*."
       },
       {
        "l": "\"I can drive you to the airport if you like.\"",
        "r": "He offered to drive me to the airport.",
        "why": "«Могу подвезти» — предложил: *offered to*."
       },
       {
        "l": "\"Stop that noise, or I'll call your parents!\"",
        "r": "The neighbour threatened to call our parents.",
        "why": "«…или позвоню родителям!» — пригрозил: *threatened to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*refuse, agree* + to; *warn, remind* + кому + to. «Не делай» — *not to*.",
   "items": [
    {
     "q": "The climber ___ to give up, even in the storm.",
     "opts": [
      {
       "t": "refused",
       "ok": true,
       "why": "*refuse* + *to*: refused to give up — «отказался сдаваться»."
      },
      {
       "t": "warned",
       "why": "*warn* требует *кому*: warned *us* to … Здесь никого нет — нужно *refused*."
      },
      {
       "t": "suggested",
       "why": "После *suggest* не ставят *to* — только -ing или that. Нужно *refused*."
      }
     ],
     "retry": {
      "q": "My best friend ___ to help me with the tent.",
      "opts": [
       {
        "t": "agreed",
        "ok": true,
        "why": "*agree* + *to*: agreed to help — «согласился помочь»."
       },
       {
        "t": "reminded",
        "why": "*remind* требует *кому*: reminded *me* to … Нужно *agreed*."
       },
       {
        "t": "suggested",
        "why": "После *suggest* не ставят *to* — только -ing или that. Нужно *agreed*."
       }
      ]
     }
    },
    {
     "q": "The guide warned ___ near the waterfall.",
     "opts": [
      {
       "t": "us not to swim",
       "ok": true,
       "why": "*warn* + кому + *not to* + глагол."
      },
      {
       "t": "us don't swim",
       "why": "*don't* в пересказе не ставят: warned us *not to swim*."
      },
      {
       "t": "not to swim us",
       "why": "*кому* стоит сразу после warned: warned *us* not to swim."
      }
     ],
     "retry": {
      "q": "Mum reminded ___ a raincoat.",
      "opts": [
       {
        "t": "me to take",
        "ok": true,
        "why": "*remind* + кому + *to* + глагол."
       },
       {
        "t": "to take me",
        "why": "*кому* стоит сразу после reminded: reminded *me* to take."
       },
       {
        "t": "me taking",
        "why": "После *remind sb* — *to + глагол*: reminded me to take."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужен ли «кому»?",
   "hint": "agree, claim, demand, offer, promise, refuse, threaten — сразу *to*. advise, allow, encourage, invite, order, remind, warn — *кому* + to.",
   "items": [
    {
     "cols": [
      "глагол + to (refused to go)",
      "глагол + кому + to (warned me to)"
     ],
     "cards": [
      {
       "t": "agree",
       "c": 0,
       "why": "*agreed to help* — без «кому»."
      },
      {
       "t": "warn",
       "c": 1,
       "why": "*warned me not to go* — с «кому»."
      },
      {
       "t": "promise",
       "c": 0,
       "why": "*promised to call* — без «кому»."
      },
      {
       "t": "invite",
       "c": 1,
       "why": "*invited me to come* — с «кому»."
      },
      {
       "t": "refuse",
       "c": 0,
       "why": "*refused to go* — без «кому»."
      },
      {
       "t": "encourage",
       "c": 1,
       "why": "*encouraged me to try* — с «кому»."
      }
     ],
     "why": "agree, promise, refuse + to; warn, invite, encourage + кому + to.",
     "retry": {
      "cols": [
       "глагол + to (refused to go)",
       "глагол + кому + to (warned me to)"
      ],
      "cards": [
       {
        "t": "offer",
        "c": 0,
        "why": "*offered to help* — без «кому»."
       },
       {
        "t": "allow",
        "c": 1,
        "why": "*allowed me to go* — с «кому»."
       },
       {
        "t": "threaten",
        "c": 0,
        "why": "*threatened to leave* — без «кому»."
       },
       {
        "t": "remind",
        "c": 1,
        "why": "*reminded me to call* — с «кому»."
       },
       {
        "t": "claim",
        "c": 0,
        "why": "*claimed to be* a doctor — без «кому»."
       },
       {
        "t": "order",
        "c": 1,
        "why": "*ordered us to stop* — с «кому»."
       }
      ],
      "why": "offer, threaten, claim + to; allow, remind, order + кому + to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Прыжок с тарзанки",
   "hint": "*refuse, promise* + to; *encourage, warn* + кому + (not) to.",
   "items": [
    {
     "names": [
      "Olivia",
      "Jack"
     ],
     "scene": "Джек рассказывает Оливии, как прыгал с тарзанки (bungee jump).",
     "lines": [
      {
       "who": 0,
       "t": "Did your parents let you do the bungee jump?"
      },
      {
       "who": 1,
       "t": "Not at first. Mum ___ sign the form.",
       "opts": [
        {
         "t": "refused to",
         "ok": true,
         "why": "*refuse* + *to*: refused to sign."
        },
        {
         "t": "refused signing",
         "why": "После *refuse* — *to + глагол*: refused to sign."
        }
       ]
      },
      {
       "who": 1,
       "t": "But Dad ___ try it.",
       "opts": [
        {
         "t": "encouraged me to",
         "ok": true,
         "why": "*encourage* + кому + *to*: encouraged me to try."
        },
        {
         "t": "encouraged to",
         "why": "После *encourage* нужен *кому*: encouraged *me* to try."
        }
       ]
      },
      {
       "who": 0,
       "t": "Weren't you scared?"
      },
      {
       "who": 1,
       "t": "A bit! The instructor ___ look down.",
       "opts": [
        {
         "t": "warned me not to",
         "ok": true,
         "why": "Предупреждение «не делай» — warned me *not to* look."
        },
        {
         "t": "warned me don't",
         "why": "*don't* в пересказе не ставят: warned me *not to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And afterwards Dad ___ do it with me next year!",
       "opts": [
        {
         "t": "promised to",
         "ok": true,
         "why": "*promise* + *to*: promised to do."
        },
        {
         "t": "promised doing",
         "why": "После *promise* — *to + глагол*: promised to do."
        }
       ]
      }
     ],
     "why": "refuse / promise + to; encourage / warn + кому + (not) to.",
     "retry": {
      "names": [
       "Amy",
       "Tom"
      ],
      "scene": "Том рассказывает Эми, как ходил с дядей под парусом.",
      "lines": [
       {
        "who": 0,
        "t": "How did you end up on a sailing boat?"
       },
       {
        "who": 1,
        "t": "My uncle ___ sail with him to the island.",
        "opts": [
         {
          "t": "invited me to",
          "ok": true,
          "why": "*invite* + кому + *to*: invited me to sail."
         },
         {
          "t": "invited to",
          "why": "После *invite* нужен *кому*: invited *me* to sail."
         }
        ]
       },
       {
        "who": 1,
        "t": "Mum ___ let me go, so I went!",
        "opts": [
         {
          "t": "agreed to",
          "ok": true,
          "why": "*agree* + *to*: agreed to let."
         },
         {
          "t": "agreed me to",
          "why": "После *agree* не ставят «кому»: agreed *to* let."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was it safe?"
       },
       {
        "who": 1,
        "t": "Yes. Before we left, Mum ___ wear a life jacket all the time.",
        "opts": [
         {
          "t": "reminded me to",
          "ok": true,
          "why": "*remind* + кому + *to*: reminded me to wear."
         },
         {
          "t": "reminded to",
          "why": "После *remind* нужен *кому*: reminded *me* to wear."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my uncle ___ teach me to steer the boat.",
        "opts": [
         {
          "t": "offered to",
          "ok": true,
          "why": "*offer* + *to*: offered to teach."
         },
         {
          "t": "offered teaching",
          "why": "После *offer* — *to + глагол*: offered to teach."
         }
        ]
       }
      ],
      "why": "agree / offer + to; invite / remind + кому + to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "После *warn sb* — (not) to + глагол. После *refuse, offer* — to + глагол.",
   "items": [
    {
     "q": "\"Don't touch the snake!\" said the guide. → The guide warned us ___ (touch) the snake.",
     "answers": [
      "not to touch"
     ],
     "why": "Предупреждение «не делай» → *warned us not to touch*.",
     "wrong": [
      {
       "a": [
        "don't touch"
       ],
       "why": "*don't* в пересказе не ставят: *not to touch*."
      },
      {
       "a": [
        "to touch"
       ],
       "why": "Смысл наоборот: гид предупреждал *не* трогать — *not to touch*."
      },
      {
       "a": [
        "not touch"
       ],
       "why": "Не хватает *to*: *not to touch*."
      }
     ],
     "other": "«Не трогать» — not to + глагол.",
     "retry": {
      "q": "\"Don't stand too close to the fire!\" said Dad. → Dad warned me ___ (stand) too close to the fire.",
      "answers": [
       "not to stand"
      ],
      "why": "Предупреждение «не делай» → *warned me not to stand*.",
      "wrong": [
       {
        "a": [
         "don't stand"
        ],
        "why": "*don't* в пересказе не ставят: *not to stand*."
       },
       {
        "a": [
         "to stand"
        ],
        "why": "Смысл наоборот: папа предупреждал *не* стоять близко — *not to stand*."
       },
       {
        "a": [
         "not stand"
        ],
        "why": "Не хватает *to*: *not to stand*."
       }
      ],
      "other": "«Не стоять» — not to + глагол."
     }
    },
    {
     "q": "\"I won't lend you my bike!\" said Kevin. → Kevin refused ___ (lend) me his bike.",
     "answers": [
      "to lend"
     ],
     "why": "*refuse* + *to*: refused to lend.",
     "wrong": [
      {
       "a": [
        "lending"
       ],
       "why": "После *refuse* — *to + глагол*: to lend."
      },
      {
       "a": [
        "not to lend"
       ],
       "why": "*refuse* уже значит «отказался» — *not* не нужно: refused *to lend*."
      }
     ],
     "other": "Впиши to + глагол.",
     "retry": {
      "q": "\"I'll do the washing-up,\" said my brother. → My brother offered ___ (do) the washing-up.",
      "answers": [
       "to do"
      ],
      "why": "*offer* + *to*: offered to do.",
      "wrong": [
       {
        "a": [
         "doing"
        ],
        "why": "После *offer* — *to + глагол*: to do."
       },
       {
        "a": [
         "do"
        ],
        "why": "Не хватает *to*: offered *to do*."
       }
      ],
      "other": "Впиши to + глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После agree, offer, promise, refuse — сразу to (без «кому»). После advise, allow, invite, order, remind, warn — кому + to.",
   "items": [
    {
     "q": "Четыре глагола ставят перед «кому + to» (… me to go). Какой — нет?",
     "cards": [
      {
       "t": "refuse",
       "ok": true,
       "why": "После *refuse* «кому» не ставят: refused *to go*. Он лишний."
      },
      {
       "t": "advise",
       "why": "*advised me to go* — с «кому»."
      },
      {
       "t": "allow",
       "why": "*allowed me to go* — с «кому»."
      },
      {
       "t": "remind",
       "why": "*reminded me to go* — с «кому»."
      },
      {
       "t": "encourage",
       "why": "*encouraged me to go* — с «кому»."
      }
     ],
     "why": "refuse + to; advise, allow, remind, encourage + кому + to.",
     "retry": {
      "q": "Четыре глагола ставят перед «кому + to» (… me to go). Какой — нет?",
      "cards": [
       {
        "t": "agree",
        "ok": true,
        "why": "После *agree* «кому» не ставят: agreed *to go*. Он лишний."
       },
       {
        "t": "invite",
        "why": "*invited me to go* — с «кому»."
       },
       {
        "t": "order",
        "why": "*ordered me to go* — с «кому»."
       },
       {
        "t": "warn",
        "why": "*warned me not to go* — с «кому»."
       },
       {
        "t": "want",
        "why": "*wanted me to go* — с «кому»."
       }
      ],
      "why": "agree + to; invite, order, warn, want + кому + to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "*remind* + кому + to + глагол. *promise* + (not) to + глагол.",
   "items": [
    {
     "src": "\"Remember to lock the door,\" Mum said to me.",
     "task": "Перескажи с remind: Mum reminded me …",
     "answers": [
      "Mum reminded me to lock the door."
     ],
     "why": "*remind* + кому + *to*: reminded me to lock.",
     "wrong": [
      {
       "a": [
        "Mum reminded me lock the door."
       ],
       "why": "Не хватает *to*: reminded me *to lock*."
      },
      {
       "a": [
        "Mum reminded me locking the door."
       ],
       "why": "После *remind sb* — *to + глагол*: to lock."
      },
      {
       "a": [
        "Mum reminded me to remember to lock the door."
       ],
       "why": "*remind* уже значит «напомнить» — remember не нужно: reminded me *to lock*."
      }
     ],
     "other": "Начни: Mum reminded me to …",
     "retry": {
      "src": "\"Don't forget to feed the cat,\" Dad said to my sister.",
      "task": "Перескажи с remind: Dad reminded my sister …",
      "answers": [
       "Dad reminded my sister to feed the cat.",
       "Dad reminded her to feed the cat."
      ],
      "why": "*remind* + кому + *to*: reminded my sister to feed.",
      "wrong": [
       {
        "a": [
         "Dad reminded my sister feed the cat."
        ],
        "why": "Не хватает *to*: reminded my sister *to feed*."
       },
       {
        "a": [
         "Dad reminded my sister feeding the cat."
        ],
        "why": "После *remind sb* — *to + глагол*: to feed."
       },
       {
        "a": [
         "Dad reminded my sister not to forget to feed the cat."
        ],
        "why": "*remind* уже значит «напомнить, чтобы не забыл» — проще: reminded my sister *to feed* the cat."
       }
      ],
      "other": "Начни: Dad reminded my sister to …"
     }
    },
    {
     "src": "\"I'll bring the map, I promise,\" said Leo.",
     "task": "Перескажи с promise: Leo promised …",
     "answers": [
      "Leo promised to bring the map.",
      "Leo promised that he would bring the map.",
      "Leo promised that he 'd bring the map.",
      "Leo promised he would bring the map.",
      "Leo promised he 'd bring the map.",
      "Leo promised that he'd bring the map.",
      "Leo promised he'd bring the map."
     ],
     "why": "*promise* + *to*: promised to bring.",
     "wrong": [
      {
       "a": [
        "Leo promised bringing the map."
       ],
       "why": "После *promise* — *to + глагол*: promised to bring."
      },
      {
       "a": [
        "Leo promised that he will bring the map.",
        "Leo promised he will bring the map."
       ],
       "why": "После promised *will* → *would*. А проще: promised *to bring*."
      }
     ],
     "other": "Начни: Leo promised to …",
     "retry": {
      "src": "\"I won't be late again, I promise,\" said Ann.",
      "task": "Перескажи с promise: Ann promised …",
      "answers": [
       "Ann promised not to be late again.",
       "Ann promised that she wouldn't be late again.",
       "Ann promised that she would not be late again.",
       "Ann promised she wouldn't be late again.",
       "Ann promised she would not be late again."
      ],
      "why": "Обещание «не буду» → *promised not to be*.",
      "wrong": [
       {
        "a": [
         "Ann promised to not be late again."
        ],
        "why": "*not* ставим *перед* to: promised *not to be*."
       },
       {
        "a": [
         "Ann promised to be not late again."
        ],
        "why": "*not* ставим *перед* to: promised *not to be*."
       },
       {
        "a": [
         "Ann promised not being late again."
        ],
        "why": "После *promise* — *(not) to + глагол*: not to be."
       }
      ],
      "other": "Начни: Ann promised not …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сразу to или через «кому»?",
   "hint": "Смотри, что стоит сразу после глагола: *to* — или сначала кто-то (us, me, everyone).",
   "items": [
    {
     "task": "Нажми на все глаголы, после которых сразу идёт to — без «кому».",
     "text": "Before the race the coach encouraged us to do our best. Tim promised to win, and Kate agreed to run with the little ones. The coach reminded everyone to drink water. After the race Tim refused to talk to anyone.",
     "ok": [
      12,
      17,
      35
     ],
     "notes": {
      "5": "После *encouraged* сначала *us*, потом to.",
      "26": "После *reminded* сначала *everyone*, потом to."
     },
     "why": "*promised to, agreed to, refused to* — сразу to. *encouraged us to, reminded everyone to* — через «кому».",
     "retry": {
      "task": "Нажми на все глаголы, после которых сразу идёт to — без «кому».",
      "text": "My cousin invited me to go camping. I agreed to come, and Mum allowed me to stay for a week. My cousin offered to lend me his sleeping bag. His dad warned us not to swim in the lake, and we promised to be careful.",
      "ok": [
       8,
       22,
       41
      ],
      "notes": {
       "2": "После *invited* сначала *me*, потом to.",
       "13": "После *allowed* сначала *me*, потом to.",
       "31": "После *warned* сначала *us*, потом not to."
      },
      "why": "*agreed to, offered to, promised to* — сразу to. *invited me to, allowed me to, warned us not to* — через «кому»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*allow / order* + кому + (not) to + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мама разрешила мне пойти в поход с друзьями.",
     "words": [
      "Mum",
      "allowed",
      "me",
      "to",
      "go",
      "hiking",
      "with",
      "my",
      "friends"
     ],
     "extra": [
      "going"
     ],
     "answer": "Mum allowed me to go hiking with my friends.",
     "why": "*allow* + кому + *to*: allowed me to go.",
     "extraWhy": {
      "going": "После *allowed me* — *to + глагол*: to go, а не going."
     },
     "wrong": [],
     "other": "Начни: Mum allowed me …",
     "retry": {
      "ru": "Тренер приказал нам не останавливаться.",
      "words": [
       "the",
       "coach",
       "ordered",
       "us",
       "not",
       "to",
       "stop"
      ],
      "extra": [
       "don't"
      ],
      "answer": "The coach ordered us not to stop.",
      "why": "*order* + кому + *not to*: ordered us not to stop.",
      "extraWhy": {
       "don't": "*don't* в пересказе не ставят: ordered us *not to* stop."
      },
      "wrong": [],
      "other": "Начни: The coach ordered us …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *threaten, demand* — to + глагол. После *invite, advise sb* — тоже to + глагол.",
   "items": [
    {
     "s": "The farmer threatened calling the police.",
     "bad": 3,
     "fix": [
      "to call"
     ],
     "why": "*threaten* + *to*: threatened to call.",
     "wrong": [
      {
       "a": [
        "call"
       ],
       "why": "Не хватает *to*: threatened *to call*."
      }
     ],
     "pick": {
      "2": "*threatened* — верно. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "The angry man demanded seeing the manager.",
      "bad": 4,
      "fix": [
       "to see"
      ],
      "why": "*demand* + *to*: demanded to see.",
      "wrong": [
       {
        "a": [
         "see"
        ],
        "why": "Не хватает *to*: demanded *to see*."
       }
      ],
      "pick": {
       "3": "*demanded* — верно. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "The guide invited us visit his village.",
     "bad": 4,
     "fix": [
      "to visit"
     ],
     "why": "*invite* + кому + *to*: invited us to visit.",
     "wrong": [
      {
       "a": [
        "visiting"
       ],
       "why": "После *invited us* — *to + глагол*: to visit."
      }
     ],
     "pick": {
      "3": "*us* — верно: после invite нужен «кому». Ошибка дальше."
     },
     "retry": {
      "s": "The doctor advised Grandpa take more walks.",
      "bad": 4,
      "fix": [
       "to take"
      ],
      "why": "*advise* + кому + *to*: advised Grandpa to take.",
      "wrong": [
       {
        "a": [
         "taking"
        ],
        "why": "После *advised Grandpa* — *to + глагол*: to take."
       }
      ],
      "pick": {
       "3": "*Grandpa* — верно: после advise нужен «кому». Ошибка дальше."
      }
     }
    }
   ]
  }
 ]
};
